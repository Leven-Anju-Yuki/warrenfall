/* Bruitages d'atelier synthétisés : aucun média externe ni changement de partie.
   Chaque animation reçoit sa fonction d'arrêt, en plus de l'arrêt global. */
(() => {
  let context,noise,enabled=()=>false;
  const runs=new Set();
  const supported=new Set(['walk','cutting','cooking','forge']);
  function allowed(){return !document.hidden&&enabled();}
  function unlock(){
    if(!allowed())return;
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(!AudioCtx)return;
    try{
      if(!context||context.state==='closed'){
        context=new AudioCtx();noise=context.createBuffer(1,Math.ceil(context.sampleRate*.3),context.sampleRate);
        const samples=noise.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
      }
      if(context.state==='suspended')context.resume().catch(()=>{});
    }catch{/* Un refus audio ne doit jamais interrompre un achat ou une recette. */}
  }
  function stopAll(){for(const run of [...runs])run.stop();}
  function start(kind,valid=()=>true){
    if(!supported.has(kind)||!allowed()||!valid())return ()=>{};
    unlock();if(!context||context.state==='closed')return ()=>{};
    const ctx=context,voices=new Set();let timer,stopped=false,pulses=0;
    const stop=()=>{
      if(stopped)return;stopped=true;clearInterval(timer);runs.delete(run);
      for(const voice of [...voices]){try{voice.source.stop();}catch{}voice.release();}
    };
    const run={stop};runs.add(run);
    function voice(source,seconds,volume,filter){
      const gain=ctx.createGain(),now=ctx.currentTime;
      gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.004);gain.gain.exponentialRampToValueAtTime(.0001,now+seconds);
      if(filter){source.connect(filter);filter.connect(gain);}else source.connect(gain);
      gain.connect(ctx.destination);
      const entry={source,release(){voices.delete(entry);source.disconnect();gain.disconnect();filter?.disconnect();}};
      voices.add(entry);source.onended=()=>entry.release();source.start(now);source.stop(now+seconds);
    }
    function hiss(seconds,frequency,volume,type='lowpass'){
      const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter();source.buffer=noise;
      filter.type=type;filter.frequency.value=frequency;voice(source,seconds,volume,filter);
    }
    function tone(frequency,seconds,volume,type='sine'){
      const source=ctx.createOscillator();source.type=type;source.frequency.value=frequency;voice(source,seconds,volume);
    }
    function pulse(){
      try{
        if(stopped)return;
        if(!allowed()||!valid()||context!==ctx||ctx.state==='closed'){stop();return;}
        if(ctx.state!=='running')return; // Aucune note accumulée avant autorisation.
        // Un impact médium reste audible sur les petits haut-parleurs de téléphone.
        if(kind==='walk'){hiss(.12,1100,.22);tone(pulses%2?185:220,.09,.09,'triangle');}
        if(kind==='cutting'){hiss(.055,1400,.09,'highpass');tone(350,.055,.035,'triangle');}
        if(kind==='cooking'){hiss(.24,2300,.035,'highpass');if(pulses%9===0)tone(1180,.08,.018);}
        if(kind==='forge'){hiss(.065,1700,.055,'bandpass');tone(1560,.22,.045);tone(2470,.15,.025);}
        pulses++;
      }catch{stop();}
    }
    pulse();if(!stopped)timer=setInterval(pulse,{walk:340,cutting:270,cooking:180,forge:560}[kind]);
    return stop;
  }
  document.addEventListener('pointerdown',unlock,{passive:true});
  document.addEventListener('keydown',unlock,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAll();});
  window.addEventListener('pagehide',stopAll);
  document.addEventListener('freeze',stopAll);
  window.LapinousActionAudio={init:getEnabled=>{enabled=getEnabled;},start,stopAll};
})();
