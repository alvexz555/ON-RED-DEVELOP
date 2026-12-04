/* ON RED · CUTSCENE FINAL DO BOSS · PRÉVIA DE TESTE
 * Cena visual isolada. Não inicia o segundo estágio nem altera a campanha.
 */
(() => {
  "use strict";
  let overlay = null, canvas = null, ctx = null, raf = 0, startedAt = 0, lastAt = 0;
  let width = 0, height = 0, dpr = 1, finished = false;
  const duration = 13200;
  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
  const ease = t => { t=clamp(t,0,1); return t*t*(3-2*t); };
  const mix = (a,b,t) => a+(b-a)*t;
  function resize(){
    if(!canvas)return;
    dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));
    width=window.innerWidth;height=window.innerHeight;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    canvas.style.width=width+"px";canvas.style.height=height+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function polygon(x,y,r,sides,rotation,fill,stroke,line=2){
    ctx.beginPath();
    for(let i=0;i<sides;i++){const a=rotation+i*Math.PI*2/sides,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}
    ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke();}
  }
  function line(x1,y1,x2,y2,color,w=2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();}
  function draw(t){
    const cx=width/2,cy=height/2,scale=Math.min(width,height)/390;
    ctx.clearRect(0,0,width,height);
    const bg=ctx.createRadialGradient(cx,cy,5,cx,cy,Math.max(width,height)*.72);
    bg.addColorStop(0,"#111b2a");bg.addColorStop(.58,"#080b12");bg.addColorStop(1,"#020307");
    ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
    ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);
    // Arena discreta.
    ctx.strokeStyle="rgba(88,191,255,.09)";ctx.lineWidth=1;
    for(let r=85;r<260;r+=35){ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();}
    for(let i=0;i<12;i++){const a=i*Math.PI/6;line(Math.cos(a)*75,Math.sin(a)*75,Math.cos(a)*255,Math.sin(a)*255,"rgba(88,191,255,.055)",1);}
    const cracks=ease(t/1900);
    const retreat=ease((t-1500)/1400);
    const attackProgress=clamp((t-2900)/4800,0,1);
    const coreProgress=ease((t-7600)/900);
    const reveal=ease((t-10100)/1600);
    // Boss: hexágono, perdendo suas seis pontas conforme as investidas avançam.
    const broken=Math.min(6,Math.floor(attackProgress*6.7));
    const radius=mix(94,78,coreProgress);
    ctx.save();ctx.rotate(t*.00012);
    ctx.shadowColor="#58bfff";ctx.shadowBlur=22*(1-coreProgress);
    polygon(0,0,radius,6,Math.PI/6,"rgba(28,111,166,.18)","#58BFFF",4);
    ctx.shadowBlur=0;
    for(let i=0;i<6;i++){
      const a=Math.PI/6+i*Math.PI/3;
      if(i>=broken && coreProgress<.95){
        const x=Math.cos(a)*radius,y=Math.sin(a)*radius;
        line(Math.cos(a)*(radius-15),Math.sin(a)*(radius-15),x,y,"#8bdcff",7);
        polygon(x,y,12,3,a,"#58BFFF","#d9f5ff",1.5);
      }
      if(cracks>.05){
        const x1=Math.cos(a)*radius*.25,y1=Math.sin(a)*radius*.25;
        const x2=Math.cos(a+.12)*radius*.56,y2=Math.sin(a+.12)*radius*.56;
        const x3=Math.cos(a-.08)*radius*.82,y3=Math.sin(a-.08)*radius*.82;
        line(x1,y1,x2,y2,"rgba(220,248,255,"+(cracks*.9)+")",2);
        line(x2,y2,x3,y3,"rgba(220,248,255,"+(cracks*.8)+")",1.5);
      }
    }
    ctx.restore();
    // Minions: aproximam-se do Boss e fazem investidas sequenciais.
    for(let i=0;i<5;i++){
      const base=i*Math.PI*2/5-.4;
      let dist=mix(175,118,retreat),ang=base;
      if(t>2900){
        const cycle=(t-2900)/820;
        const hitIndex=Math.floor(cycle);
        const hit=clamp(cycle-hitIndex,0,1);
        if(i===hitIndex%5){dist=mix(118,28,ease(hit));ang=base+Math.sin(hit*Math.PI)*.08;}
        else dist=130+Math.sin(t*.001+i)*7;
      }
      if(t>7600)dist=130+Math.sin(t*.001+i)*8;
      const x=Math.cos(ang)*dist,y=Math.sin(ang)*dist;
      ctx.save();ctx.translate(x,y);ctx.rotate(t*.001*(i%2?1:-1));
      ctx.shadowColor="#58BFFF";ctx.shadowBlur=12;
      ctx.fillStyle="#d9f5ff";ctx.fillRect(-9,-9,18,18);
      ctx.strokeStyle="#168BFF";ctx.lineWidth=2;ctx.strokeRect(-9,-9,18,18);
      ctx.restore();
      if(t>2900&&t<7900&&dist<100){
        const a=base;line(Math.cos(a)*110,Math.sin(a)*110,Math.cos(a)*radius,Math.sin(a)*radius,"rgba(180,235,255,.8)",3);
      }
    }
    // Núcleo vermelho após a quebra de todas as pontas.
    if(coreProgress>0){
      const pulse=1+Math.sin(t*.009)*.06;
      ctx.save();ctx.globalAlpha=coreProgress;
      const g=ctx.createRadialGradient(0,0,3,0,0,60*pulse);
      g.addColorStop(0,"#fff0f0");g.addColorStop(.18,"#ff7777");g.addColorStop(.5,"#e00020");g.addColorStop(1,"rgba(110,0,12,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,60*pulse,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#e00020";ctx.beginPath();ctx.arc(0,0,28*pulse,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }
    // Nova forma: massa vermelha líquida, escorrendo do núcleo.
    if(reveal>0){
      ctx.save();ctx.globalAlpha=reveal;
      const pulse=1+Math.sin(t*.006)*.035;
      const g=ctx.createRadialGradient(-12,-18,5,0,0,76*pulse);
      g.addColorStop(0,"#ffb0b0");g.addColorStop(.2,"#ff343f");g.addColorStop(.65,"#a50018");g.addColorStop(1,"#31000a");
      ctx.shadowColor="#ff001e";ctx.shadowBlur=32;
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,58*pulse,0,Math.PI*2);ctx.fill();
      ctx.shadowBlur=12;
      for(let i=0;i<9;i++){
        const a=i*Math.PI*2/9+Math.sin(t*.001+i)*.08;
        const len=18+((i*13)%29);
        const x=Math.cos(a)*43,y=Math.sin(a)*43;
        ctx.strokeStyle=i%2?"#9e0017":"#ed102d";ctx.lineWidth=8+(i%3)*2;ctx.lineCap="round";
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(a+1)*7,y+Math.sin(a+1)*7,x+Math.cos(a)*len,y+Math.sin(a)*len);ctx.stroke();
        ctx.beginPath();ctx.arc(x+Math.cos(a)*len,y+Math.sin(a)*len,4+(i%3),0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
    // Vinheta e textos cinematográficos.
    const vignette=ctx.createRadialGradient(cx,cy,Math.min(width,height)*.18,cx,cy,Math.max(width,height)*.7);
    vignette.addColorStop(0,"rgba(0,0,0,0)");vignette.addColorStop(1,"rgba(0,0,0,.78)");
    ctx.fillStyle=vignette;ctx.fillRect(0,0,width,height);
    ctx.textAlign="center";ctx.textBaseline="middle";
    if(t<2500){ctx.fillStyle="rgba(220,240,255,.8)";ctx.font="800 11px Arial";ctx.fillText("ESTRUTURA INSTÁVEL",cx,cy+150*scale);}
    else if(t>7900&&t<10000){ctx.fillStyle="#ff3948";ctx.font="900 "+Math.max(17,22*scale)+"px Arial";ctx.fillText("VOCÊ ACHOU QUE ACABOU?",cx,cy+150*scale);}
    else if(t>=10000){ctx.fillStyle="#ff3948";ctx.font="900 "+Math.max(18,24*scale)+"px Arial";ctx.fillText("VOCÊS ME DERAM UMA NOVA FORMA.",cx,cy+150*scale);}
  }
  function close(){
    if(finished)return;finished=true;cancelAnimationFrame(raf);
    window.removeEventListener("resize",resize);
    if(overlay)overlay.remove();
    overlay=null;canvas=null;ctx=null;
    if(window.ONREDMenu)window.ONREDMenu.openCutscenesPanel?.();
  }
  function frame(now){
    if(!overlay)return;
    if(!startedAt)startedAt=now;
    const elapsed=now-startedAt;
    draw(elapsed);
    if(elapsed>=duration){close();return;}
    raf=requestAnimationFrame(frame);
  }
  function play(){
    if(overlay)return;
    finished=false;startedAt=0;
    overlay=document.createElement("div");
    overlay.id="onRedFinalBossCutscene";
    overlay.style.cssText="position:fixed;inset:0;z-index:500;background:#020307;overflow:hidden;display:block;";
    canvas=document.createElement("canvas");canvas.style.cssText="display:block;width:100%;height:100%;";
    ctx=canvas.getContext("2d");
    const skip=document.createElement("button");
    skip.type="button";skip.textContent="PULAR CENA";
    skip.style.cssText="position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));padding:13px 18px;border:1px solid rgba(255,255,255,.35);border-radius:7px;background:rgba(8,11,18,.8);color:#fff;font:800 11px Arial;letter-spacing:1.5px;";
    skip.addEventListener("click",close);
    overlay.append(canvas,skip);document.body.appendChild(overlay);
    resize();window.addEventListener("resize",resize);
    raf=requestAnimationFrame(frame);
  }
  window.ONREDBossCutscenePreview={play,close};
})();