"""Reprise sur preuve d'arrêt, jamais sur ancienneté seule. Aucun effacement métier."""
import contextlib
import json
import os
from pathlib import Path
import uuid
import hashlib
import socket
from state_store import StateError


def terminal_action(store, lock):
    """GitHub garantit qu'un run completed ne peut plus exécuter son ancien runner."""
    owner = lock.get('owner', '')
    repository = lock.get('repository')
    if not owner.startswith('actions:') or not owner[8:].isdigit() or repository != os.getenv('GITHUB_REPOSITORY'):
        return False
    # L'API du dépôt de code utilise le même transport authentifié, sans nouvelle clé.
    from state_store import GitHubStore
    code = GitHubStore(repository, os.environ.get('WARRENFALL_STATE_TOKEN', ''))
    try:
        run = code.request('GET', '/actions/runs/' + owner[8:])
        return run.get('id') == int(owner[8:]) and run.get('status') == 'completed'
    except StateError:
        return False


@contextlib.contextmanager
def local_relay_guard(root):
    """Verrou noyau : libéré même si Windows tue Python. Le reçu identifie ce PC.

    Le processus garde ce verrou pendant toute la synchronisation ET la publication.
    Un autre PC ne dispose pas de ce reçu ; un relais actif ne peut pas être repris.
    """
    folder = Path(root) / '.cloudinary-local'
    folder.mkdir(exist_ok=True)
    path = folder / 'relay-owner.json'
    with (folder / 'relay-process.lock').open('a+b') as handle:
        handle.seek(0);handle.write(b'0');handle.flush();handle.seek(0)
        try:
            if os.name == 'nt':
                import msvcrt
                msvcrt.locking(handle.fileno(), msvcrt.LK_NBLCK, 1)
            else:
                import fcntl
                fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError:
            raise StateError('Un relais local est encore actif ; aucune reprise concurrente.') from None
        try:
            machine = hashlib.sha256((socket.gethostname() + '\n' + str(Path.home())).encode()).hexdigest()
            try:
                receipt = json.loads(path.read_text(encoding='utf-8'))
            except FileNotFoundError:
                receipt = {'machine': machine, 'owner': None}
            same_machine = receipt.get('machine') == machine
            previous_owners = set(receipt.get('owners', [])) if same_machine else set()
            if same_machine and receipt.get('owner'):
                previous_owners.add(receipt['owner'])
            previous_phases = dict(receipt.get('phases', {}))
            previous_exits = dict(receipt.get('exits', {}))
            def remember(owner, phase='acquiring', exit_code=None):
                receipt['machine'] = machine
                receipt['owner'] = owner
                receipt['owners'] = sorted(previous_owners | {owner})
                receipt.setdefault('phases', {})[owner] = phase
                if exit_code is not None:
                    receipt.setdefault('exits', {})[owner] = exit_code
                pending = path.with_suffix('.tmp')
                pending.write_text(json.dumps(receipt), encoding='utf-8');pending.replace(path)
            def recover(lock):
                return (lock.get('owner') in previous_owners
                        and previous_phases.get(lock.get('owner')) in ('acquiring', 'publishing')
                        and lock.get('owner', '').startswith('windows:'))
            recover.phase = lambda owner: previous_phases.get(owner)
            recover.exit_code = lambda owner: previous_exits.get(owner)
            yield remember, recover
        finally:
            if os.name == 'nt':
                handle.seek(0);msvcrt.locking(handle.fileno(), msvcrt.LK_UNLCK, 1)
            else:
                fcntl.flock(handle, fcntl.LOCK_UN)
