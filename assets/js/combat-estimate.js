/* Indice de préparation, jamais une promesse de victoire ni un tirage de combat.
   Entrée : copies des statistiques et techniques réellement débloquées. */
(() => {
    function estimate(team, enemy) {
        if(!team.length)return {label:'Choisis une équipe',tone:'unknown',margin:0,turns:0};
        let hp=0,damage=0;
        for(const r of team){
            const skills=r.skills||[],power=Math.max(1,r.power);
            const hit=Math.max(power*.85+3.5,...skills.map(t=>t.kind==='heal'?power*.45+(t.bonus||0):power*t.mult+(t.bonus||0)+(t.kind==='damage'?4:0)));
            const guard=Math.max(0,...skills.filter(t=>t.kind==='guard').map(t=>Math.min(.75,.55+(t.level||0)*.04)));
            const heal=skills.some(t=>t.kind==='heal')?.15:0;
            const charge=Math.max(1,Math.ceil(100/r.critical.chargePerTurn));
            const ultimate=power*r.critical.multiplier+6;
            damage+=(hit*charge+ultimate)/(charge+1);
            // Bénéfices bornés : une protection ou un soin exige aussi une action.
            hp+=r.maxHp*(1+Math.min(.35,guard*.25+heal+(r.mode==='heal'?.1:r.mode==='support'?.08:0)))/(1-Math.min(.5,Math.max(0,r.resistance||0)));
        }
        damage/=team.length; // Une seule action de lapin par tour, pas trois attaques.
        const charge=Math.max(1,Math.ceil(100/enemy.critical.chargePerTurn));
        const raw=enemy.attackBase+enemy.attackSpread/2;
        let incoming=raw*(charge+enemy.critical.multiplier)/(charge+1);
        const pressure=enemy.ability?1.18:1;
        const reinforcements=enemy.canCall&&!team.some(r=>r.blocksBossCall)?1.12:1;
        incoming*=pressure*reinforcements;
        const turns=Math.max(1,Math.ceil(enemy.maxHp/Math.max(1,damage)));
        const margin=(hp/Math.max(1,incoming))/turns;
        return {label:margin>=1.8?'🙂 Avantage estimé':margin>=1?'⚠️ Combat disputé':'💀 Risque élevé',tone:margin>=1.8?'advantage':margin>=1?'close':'danger',margin,turns};
    }
    window.LapinousCombatEstimate={estimate};
})();
