"""Régression production : relais mort, attente 600 s, reprise CAS sans perte."""
import copy
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch, Mock
from state_store import LockedState, StateError, StateBusy, StateTransient, wait_for_state
from test_hybrid import Store, fixture
from lock_recovery import local_relay_guard, terminal_action
import local_bridge
import report_fallback


class LockRecovery(unittest.TestCase):
    def test_each_fallback_report_explains_the_precise_blocking_owner(self):
        with tempfile.TemporaryDirectory() as temp:
            folder=Path(temp);state=fixture()
            (folder/'run-state.json').write_text(json.dumps(state),encoding='utf-8')
            (folder/'failure.json').write_text(json.dumps({'type':'StateBusy','message':'État verrouillé par windows:stuck ; mutations interdites.'}),encoding='utf-8')
            with patch('remote.trello',return_value=(0,'Trello lu sans modification')):
                reports=report_fallback.recover_reports(folder)
            self.assertEqual(set(reports),{'images','trello','bilan'})
            for text in reports.values():self.assertIn('windows:stuck',text)
            self.assertEqual(json.loads((folder/'run-state.json').read_text(encoding='utf-8')),state)

    def test_production_legacy_windows_lock_exhausts_600_seconds_without_mutations(self):
        state=fixture();state['lock']={'owner':'windows:d3d2d6a1-7484-40e4-be19-262a2a823234'}
        state['last_report']='x'*8_000_000
        store=Store(state)
        with patch('state_store.time.monotonic',side_effect=[0,0,600]), patch('state_store.time.sleep'):
            with self.assertRaisesRegex(StateBusy,'windows:d3d2.*600'):
                wait_for_state(store,'actions:123')
        self.assertEqual(store.rev,0);self.assertEqual(store.data,state)

    def test_failed_release_can_be_retried_without_losing_owner(self):
        store=Store(fixture());locked=LockedState(store,'windows:test');before=copy.deepcopy(locked.data)
        write=store.write;store.write=Mock(side_effect=StateTransient('503'))
        with self.assertRaises(StateTransient):locked.close()
        self.assertEqual(locked.data,before)
        store.write=write;locked.close();self.assertIsNone(store.data['lock'])

    def test_local_crash_receipt_recovers_only_same_machine_under_kernel_guard(self):
        with tempfile.TemporaryDirectory() as folder:
            root=Path(folder)
            with local_relay_guard(root) as (remember,recover):
                remember('windows:crashed','publishing')
                with self.assertRaises(StateError):
                    with local_relay_guard(root):pass
            with local_relay_guard(root) as (remember,recover):
                remember('windows:new')
                self.assertTrue(recover({'owner':'windows:crashed'}))
                self.assertFalse(recover({'owner':'windows:another-pc'}))
                self.assertFalse(recover({'owner':'actions:123'}))
                state=fixture();state['lock']={'owner':'windows:crashed'};store=Store(state)
                locked=LockedState(store,'windows:new',recover=recover)
                self.assertEqual(locked.data['quarantine'],state['quarantine'])
                self.assertEqual(locked.data['operations'],state['operations'])
                self.assertEqual(locked.data['attestations'],state['attestations'])
                self.assertEqual(locked.data['lock_recoveries'][0]['previous'],state['lock'])
                locked.close()

    def test_interrupted_child_is_not_assumed_stopped(self):
        with tempfile.TemporaryDirectory() as folder:
            with local_relay_guard(folder) as (remember,recover):remember('windows:child','synchronizing')
            with local_relay_guard(folder) as (remember,recover):
                self.assertFalse(recover({'owner':'windows:child'}))

    def test_receipt_copied_from_another_computer_cannot_recover(self):
        with tempfile.TemporaryDirectory() as folder:
            with local_relay_guard(folder) as (remember,recover):remember('windows:copied','publishing',0)
            path=Path(folder)/'.cloudinary-local/relay-owner.json'
            data=json.loads(path.read_text());data['machine']='another-computer'
            path.write_text(json.dumps(data))
            with local_relay_guard(folder) as (remember,recover):
                self.assertFalse(recover({'owner':'windows:copied'}))

    def test_terminal_actions_require_authenticated_completed_run(self):
        lock={'owner':'actions:123','repository':'owner/game'}
        with patch.dict(os.environ,{'GITHUB_REPOSITORY':'owner/game','WARRENFALL_STATE_TOKEN':'fake'}),patch('state_store.GitHubStore') as cls:
            cls.return_value.request.return_value={'id':123,'status':'in_progress'}
            self.assertFalse(terminal_action(None,lock))
            cls.return_value.request.return_value={'id':123,'status':'completed'}
            self.assertTrue(terminal_action(None,lock))
            cls.return_value.request.side_effect=StateError('403')
            self.assertFalse(terminal_action(None,lock))
            self.assertFalse(terminal_action(None,{'owner':'actions:123'}))
            self.assertFalse(terminal_action(None,{'owner':'windows:123'}))

    def test_recovery_cannot_overwrite_concurrent_state(self):
        store=Store({**fixture(),'lock':{'owner':'actions:old'}})
        def proof(lock):store.rev+=1;return True
        with self.assertRaises(StateError):LockedState(store,'actions:new',recover=proof)
        self.assertEqual(store.data['lock']['owner'],'actions:old')

    def test_real_bridge_release_failure_next_run_resumes_without_second_sync(self):
        with tempfile.TemporaryDirectory() as temp:
            root=Path(temp)/'project';backup=Path(temp)/'permanent'
            (root/'tools/automation').mkdir(parents=True);(root/'.cloudinary-local').mkdir();backup.mkdir()
            store=Store(fixture());package=fixture();package['local_sync']={'syncStatus':'success','finishedAt':'2026-12-01T19:00:32Z'}
            write=store.write;calls=0
            def fail_release(value,revision):
                nonlocal calls
                calls+=1
                if calls==3:raise StateTransient('Stockage GitHub HTTP 503')
                return write(value,revision)
            with patch.object(local_bridge,'ROOT',root),patch.object(local_bridge,'load_dotenv'), \
                 patch.object(local_bridge,'read',return_value={'enabled':True,'state_branch':'main','state_file':'warrenfall-state.json'}), \
                 patch.object(local_bridge,'GitHubStore',return_value=store),patch.object(local_bridge,'export',return_value=package), \
                 patch.object(local_bridge.subprocess,'run') as node, \
                 patch('sys.argv',['bridge','run','--backup-dir',str(backup)]):
                node.return_value.returncode=0;store.write=fail_release
                with self.assertRaises(StateTransient):local_bridge.main()
                self.assertIsNotNone(store.data['lock']);self.assertEqual(store.data['local_sync'],package['local_sync'])
                store.write=write
                self.assertEqual(local_bridge.main(),0)
                self.assertEqual(node.call_count,1,'Confirmed sync must not repeat after publication failure')
                self.assertIsNone(store.data['lock'])
                self.assertEqual(store.data['attestations'],package['attestations'])
                self.assertEqual(store.data['quarantine'],package['quarantine'])


if __name__=='__main__':unittest.main()
