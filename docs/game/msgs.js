function handle(m){
  if(Mode.msg(m)){}
    else if(m.t==='hello'){if(m.lost)Banner.say('Your saved wallet was not found. Open Options > Account to restore it with your recovery code.');token=m.token;wallet=m;Banner.setWallet(m);Recovery.set(m.code);if(m.recovered)Recovery.restored();try{localStorage.setItem('gridToken',token)}catch(e){}}
    else if(m.t==='badcode')Recovery.error(m.why==='locked'?'Too many wrong tries. Reload the page and try again.':m.why==='busy'?'Try again after your match.':'That code was not found. Check it and try again.');
    else if(m.t==='wallet'){wallet={...wallet,...m};Banner.setWallet(m);if(window.onSquad)window.onSquad()}
    else if(m.t==='lobby'){state='lobby';time=m.secs;humans=m.humans}
    else if(m.t==='tick')time=m.secs;
    else if(m.t==='plan'){Muster.show(m.muster,m.team);const rival=m.muster?.[1-m.team]?.players||[],real=rival.filter(p=>!p.bot),bots=rival.filter(p=>p.bot);opponents=(real.map(p=>p.name).join(', ')||'No human players')+' · '+real.length+' HUMAN / '+bots.length+' BOTS';document.querySelector('dialog.synergy')?.close();Sound.plan();state='plan';time=m.secs;side=m.team;me=m.you;team=m.bots;battle=null;battleMarch=null;fogs={};mySquad=m.squad;land=m.terrain||[];sendCmd();log=[m.hint];strokes=[];allies={};tool='atk';pen=null;ghost=null}
    else if(m.t==='fog')fogs[m.id]=m.blots;
    else if(m.t==='stroke'){const t=m.pts;t.k=m.k;t.skin=m.skin|0;allies[m.name+m.k]=t}
    else if(m.t==='march'){Muster.hide();battleMarch={...m,start:performance.now()};state='radio';pen=null}
    else if(m.t==='battle'){Muster.hide();Sound.battle(m,side);battleMarch=null;battle={...m,start:performance.now()};state='radio';pen=null}
    else if(m.t==='radio'){Muster.hide();Sound.radio();state='radio';pen=null;log.push(m.line)}
    else if(m.t==='end'){Muster.hide();Sound.result(m.title);state='done';gain=m;offerCmd();synergyCard(m.found);nudge=flag('inkSaved')?'Invite a friend: Options > '+(document.getElementById('invite')?'Copy invite link':'Play > 5v5 with friends'):'Save your recovery code: Options > Account';setFlag('inkSaved');wallet={...wallet,...m};Banner.setWallet(m)}
}
