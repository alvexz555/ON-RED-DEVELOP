/* ON RED · CUTSCENE FINAL DO BOSS · PRÉVIA DE TESTE
 * Reconstituição visual da Fase 3. Isolada: não altera a luta nem inicia outro estágio.
 */
(() => {
  "use strict";
  let overlay=null,canvas=null,ctx=null,raf=0,startedAt=0;
  let width=0,height=0,dpr=1;
  const DURATION=13200;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
  const mix=(a,b,t)=>a+(b-a)*t;
  function resize(){
    if(!canvas)return;
    dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));
    width=window.innerWidth;height=window.innerHeight;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    canvas.style.width=width+"px";canvas.style.height=height+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function polygon(x,y,r,sides,rotation,fill,stroke,lineWidth=2){
    ctx.beginPath();
    for(let i=0;i<sides;i++){
      const a=rotation+i*Math.PI*2/sides,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;
      if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py);
    }
    ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lineWidth;ctx.stroke();}
  }
  function segment(x1,y1,x2,y2,color,w=2){
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
  }
  function square(x,y,size,angle,fill,stroke){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    ctx.fillStyle=fill;ctx.fillRect(-size/2,-size/2,size,size);
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.strokeRect(-size/2,-size/2,size,size);}
    ctx.restore();
  }
  function draw(t){
    const cx=width/2,cy=height*.46,scale=Math.min(width,height)/430;
    ctx.clearRect(0,0,width,height);
    const bg=ctx.createRadialGradient(cx,cy,4,cx,cy,Math.max(width,height)*.75);
    bg.addColorStop(0,"#142337");bg.addColorStop(.58,"#080d16");bg.addColorStop(1,"#020307");
    ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
    ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);

    // Grade e arena da batalha.
    ctx.strokeStyle="rgba(88,191,255,.075)";ctx.lineWidth=1;
    for(let r=100;r<=260;r+=40){ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();}
    for(let i=0;i<12;i++){const a=i*Math.PI/6;segment(Math.cos(a)*95,Math.sin(a)*95,Math.cos(a)*255,Math.sin(a)*255,"rgba(88,191,255,.045)",1);}

    const bossR=82;
    const orbitStart=t*.00145;
    const orbitalAttackStart=2600;
    const orbitalAttackDuration=4700;
    const cracks=smooth((t-1000)/1600);
    const bossFade=smooth((t-7200)/650);
    const redCore=smooth((t-7350)/700);
    const newForm=smooth((t-9700)/1300);

    // Boss copiado do renderizador real da Fase 3: mesma chamada polygon(),
    // mesma cor, raio, rotação e contorno. Sem pontas, setas ou facetas extras.
    const brokenCount=Math.min(6,Math.floor(clamp((t-orbitalAttackStart)/orbitalAttackDuration,0,1)*6.2));
    ctx.save();
    ctx.rotate(-.08+Math.sin(t*.0005)*.025);
    ctx.shadowColor="#168BFF";ctx.shadowBlur=24*(1-bossFade);
    polygon(0,0,bossR,6,Math.PI/6,"#168BFF","#8CCBFF",2);
    ctx.shadowBlur=0;
    // Rachaduras aparecem sobre o mesmo corpo, sem alterar sua silhueta.
    if(cracks>.02){
      ctx.strokeStyle="rgba(230,249,255,"+(cracks*.9)+")";
      ctx.lineWidth=2;
      const crackPaths=[
        [[-8,-8],[-24,-18],[-30,-34]],
        [[8,-7],[23,-20],[30,-31]],
        [[-5,10],[-18,24],[-23,39]],
        [[10,9],[25,20],[31,34]],
        [[-2,-2],[8,-16],[5,-29]],
        [[2,5],[-7,20],[-3,34]]
      ];
      for(const path of crackPaths){
        ctx.beginPath();ctx.moveTo(path[0][0],path[0][1]);
        for(let j=1;j<path.length;j++)ctx.lineTo(path[j][0],path[j][1]);
        ctx.stroke();
      }
    }
    // Os impactos removem visualmente a área atingida por rachaduras e fragmentos,
    // sem desenhar triângulos ou espinhos que não existem no Boss original.
    for(let i=0;i<brokenCount;i++){
      const a=Math.PI/6+i*Math.PI/3;
      const fx=Math.cos(a)*bossR,fy=Math.sin(a)*bossR;
      const f=clamp((t-orbitalAttackStart)/orbitalAttackDuration*6-i,0,1);
      if(f>0){
        ctx.save();ctx.globalAlpha=f;
        segment(fx*.72,fy*.72,fx*1.22,fy*1.22,"#B8E9FF",2.5);
        ctx.restore();
      }
    }
    ctx.restore();

    // Quatro quadrados orbitais reais: pequenos, azul-claro, colados à órbita do Boss.
    // Cada um recua, alinha com uma ponta e retorna em uma investida.
    const impacts=[];
    for(let i=0;i<4;i++){
      const a=orbitStart+i*Math.PI/2;
      const baseR=bossR+20;
      let x=Math.cos(a)*baseR,y=Math.sin(a)*baseR,rot=-a;
      const launchAt=orbitalAttackStart+i*1080;
      const phase=clamp((t-launchAt)/850,0,1);
      if(t>=launchAt && t<launchAt+850){
        const retreat=smooth(phase/.42);
        const charge=smooth((phase-.42)/.58);
        const vertexAngle=Math.PI/6+((i*2)%6)*Math.PI/3;
        const farR=mix(baseR,190,retreat);
        const targetX=Math.cos(vertexAngle)*(bossR+9);
        const targetY=Math.sin(vertexAngle)*(bossR+9);
        x=mix(Math.cos(a)*farR,targetX,charge);
        y=mix(Math.sin(a)*farR,targetY,charge);
        rot=mix(-a,vertexAngle,charge);
        if(phase>=.96)impacts.push({x:targetX,y:targetY,a:vertexAngle});
      }else if(t>=launchAt+850){
        const vertexAngle=Math.PI/6+((i*2)%6)*Math.PI/3;
        const orbitAfter=bossR+20;
        const angle=orbitStart+i*Math.PI/2;
        x=Math.cos(angle)*orbitAfter;y=Math.sin(angle)*orbitAfter;rot=-angle;
        // Um pequeno clarão permanece no ponto atingido.
        if(t<launchAt+1250)impacts.push({x:Math.cos(vertexAngle)*(bossR+5),y:Math.sin(vertexAngle)*(bossR+5),a:vertexAngle});
      }
      ctx.save();ctx.shadowColor="#58BFFF";ctx.shadowBlur=13;
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle="#58BFFF";ctx.fillRect(-8,-8,16,16);ctx.restore();
      ctx.restore();
    }
    for(const hit of impacts){
      ctx.save();ctx.globalAlpha=.7;ctx.strokeStyle="#DDF5FF";ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(hit.x,hit.y,13+(t%180)/12,0,Math.PI*2);ctx.stroke();
      for(let k=0;k<4;k++){const a=hit.a+k*Math.PI/2;segment(hit.x,hit.y,hit.x+Math.cos(a)*20,hit.y+Math.sin(a)*20,"#B8E9FF",2);}
      ctx.restore();
    }

    // Cinco Minions são inimigos separados. Interrompem a perseguição,
    // se reposicionam e avançam juntos contra o corpo do Boss.
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5-.4;
      let dist=190,ang=a;
      if(t>1350&&t<2500)dist=mix(190,145,smooth((t-1350)/1150));
      if(t>=2500&&t<6900){
        const wave=smooth((t-2500)/700);
        const returnWave=smooth((t-5900)/700);
        dist=mix(145,112,wave);
        if(t>5100)dist=mix(112,36,returnWave);
      }
      if(t>=6900)dist=112+Math.sin(t*.002+i)*5;
      const x=Math.cos(ang)*dist,y=Math.sin(ang)*dist;
      ctx.save();ctx.shadowColor="#58BFFF";ctx.shadowBlur=10;
      polygon(x,y,11,4,Math.PI/4,"#58BFFF","#FFFFFF",2);
      ctx.restore();
      if(t>=5100&&t<6900){
        const f=smooth((t-5100)/1800);
        segment(x*.72,y*.72,Math.cos(a)*bossR*.82*f,Math.sin(a)*bossR*.82*f,"rgba(190,235,255,.72)",2);
      }
    }

    // O núcleo vermelho usa o jogador real da Fase 1: círculo vermelho
    // com reflexo branco pequeno. O brilho externo é sombrio, nunca branco.
    if(redCore>0){
      const pulse=1+Math.sin(t*.009)*.045;
      ctx.save();ctx.globalAlpha=redCore;
      ctx.shadowColor="#270008";ctx.shadowBlur=30;
      ctx.beginPath();ctx.arc(0,0,13*pulse,0,Math.PI*2);
      ctx.fillStyle="#ff2525";ctx.fill();
      ctx.shadowBlur=0;
      ctx.beginPath();ctx.arc(-4*pulse,-4*pulse,13*pulse*.3,0,Math.PI*2);
      ctx.fillStyle="rgba(255,255,255,0.65)";ctx.fill();
      // Aura escura avermelhada em volta do jogador.
      ctx.strokeStyle="rgba(65,0,12,.9)";ctx.lineWidth=4;
      ctx.beginPath();ctx.arc(0,0,20*pulse,0,Math.PI*2);ctx.stroke();
      ctx.restore();
    }

    // Nova forma: massa vermelha líquida, irregular e escorrendo, sem iniciar combate.
    if(newForm>0){
      ctx.save();ctx.globalAlpha=newForm;
      const pulse=1+Math.sin(t*.006)*.035;
      const g=ctx.createRadialGradient(-13,-19,4,0,0,82*pulse);
      g.addColorStop(0,"#FFB0B0");g.addColorStop(.2,"#FF343F");g.addColorStop(.65,"#A50018");g.addColorStop(1,"#31000A");
      ctx.shadowColor="#FF001E";ctx.shadowBlur=34;
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,61*pulse,0,Math.PI*2);ctx.fill();
      // Protuberâncias e gotas assimétricas, mantendo a linguagem geométrica.
      for(let i=0;i<11;i++){
        const a=i*Math.PI*2/11+Math.sin(t*.001+i)*.08;
        const len=18+((i*17)%34),x=Math.cos(a)*43,y=Math.sin(a)*43;
        ctx.strokeStyle=i%2?"#9E0017":"#ED102D";ctx.lineWidth=8+(i%3)*2;ctx.lineCap="round";
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(a+1)*8,y+Math.sin(a+1)*8,x+Math.cos(a)*len,y+Math.sin(a)*len);ctx.stroke();
        ctx.fillStyle="#C90020";ctx.beginPath();ctx.arc(x+Math.cos(a)*len,y+Math.sin(a)*len,4+(i%3),0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();

    const vignette=ctx.createRadialGradient(cx,cy,Math.min(width,height)*.18,cx,cy,Math.max(width,height)*.72);
    vignette.addColorStop(0,"rgba(0,0,0,0)");vignette.addColorStop(1,"rgba(0,0,0,.8)");
    ctx.fillStyle=vignette;ctx.fillRect(0,0,width,height);
    ctx.textAlign="center";ctx.textBaseline="middle";
    const labelY=cy+165*scale;
    if(t<2450){ctx.fillStyle="rgba(220,240,255,.82)";ctx.font="800 "+Math.max(11,12*scale)+"px Arial";ctx.fillText("OS MINIONS SE VOLTAM CONTRA O BOSS",cx,labelY);}
    else if(t>=7600&&t<9600){ctx.fillStyle="#FF3948";ctx.font="900 "+Math.max(17,22*scale)+"px Arial";ctx.fillText("VOCÊ ACHOU QUE ACABOU?",cx,labelY);}
    else if(t>=9600){ctx.fillStyle="#FF3948";ctx.font="900 "+Math.max(16,20*scale)+"px Arial";ctx.fillText("VOCÊS ME DERAM UMA NOVA FORMA.",cx,labelY);}
  }
  function close(){
    if(!overlay)return;
    cancelAnimationFrame(raf);window.removeEventListener("resize",resize);
    overlay.remove();overlay=null;canvas=null;ctx=null;
    if(window.ONREDMenu)window.ONREDMenu.openCutscenesPanel?.();
  }
  function frame(now){
    if(!overlay)return;
    if(!startedAt)startedAt=now;
    const elapsed=now-startedAt;draw(elapsed);
    if(elapsed>=DURATION){close();return;}
    raf=requestAnimationFrame(frame);
  }
  function play(){
    if(overlay)return;
    startedAt=0;
    overlay=document.createElement("div");overlay.id="onRedFinalBossCutscene";
    overlay.style.cssText="position:fixed;inset:0;z-index:500;background:#020307;overflow:hidden;display:block;";
    canvas=document.createElement("canvas");canvas.style.cssText="display:block;width:100%;height:100%;";
    ctx=canvas.getContext("2d");
    const skip=document.createElement("button");skip.type="button";skip.textContent="PULAR CENA";
    skip.style.cssText="position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));padding:13px 18px;border:1px solid rgba(255,255,255,.35);border-radius:7px;background:rgba(8,11,18,.8);color:#fff;font:800 11px Arial;letter-spacing:1.5px;";
    skip.addEventListener("click",close);
    overlay.append(canvas,skip);document.body.appendChild(overlay);
    resize();window.addEventListener("resize",resize);raf=requestAnimationFrame(frame);
  }
  window.ONREDBossCutscenePreview={play,close};
})();