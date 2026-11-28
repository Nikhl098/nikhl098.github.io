(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var small=innerWidth<900,dpr=Math.min(window.devicePixelRatio||1,2);
  var mx=.5,my=.5;
  /* 1. constellation background */
  var cv=document.getElementById('fx'),cx=cv.getContext('2d'),W,H,P=[],N=small?42:80;
  function rs(){W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr;}
  rs();addEventListener('resize',rs);
  for(var i=0;i<N;i++)P.push({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00022,vy:(Math.random()-.5)*.00022,r:Math.random()*1.4+.5,v:Math.random()<.35});
  var run=true;document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)bg();});
  var sy=0;addEventListener('scroll',function(){sy=scrollY;},{passive:true});
  function bg(){
    if(!run)return;cx.clearRect(0,0,W,H);
    var L=(small?110:150)*dpr;
    for(var i=0;i<N;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>1)p.vx*=-1;if(p.y<0||p.y>1)p.vy*=-1;
      p.px=p.x*W+(mx-.5)*-30*dpr;p.py=((p.y*H-sy*.15*dpr)%H+H)%H+(my-.5)*-20*dpr;}
    for(i=0;i<N;i++){var a=P[i];
      for(var j=i+1;j<N;j++){var b=P[j],dx=a.px-b.px,dy=a.py-b.py,d=Math.sqrt(dx*dx+dy*dy);
        if(d<L){cx.strokeStyle='rgba('+(a.v?'124,107,255':'77,225,255')+','+(.22*(1-d/L))+')';cx.lineWidth=dpr*.8;cx.beginPath();cx.moveTo(a.px,a.py);cx.lineTo(b.px,b.py);cx.stroke();}}
      cx.fillStyle=a.v?'rgba(169,157,255,.9)':'rgba(120,230,255,.9)';cx.beginPath();cx.arc(a.px,a.py,a.r*dpr,0,6.283);cx.fill();}
    requestAnimationFrame(bg);
  }
  bg();
  /* 2. rotating wire globe behind the portrait */
  var g=document.getElementById('globe');
  if(g){
    var gx=g.getContext('2d'),S,rot=0,tilt=.35,tt=.35;
    function gs(){var r=g.getBoundingClientRect();S=g.width=g.height=Math.max(200,r.width*dpr);}
    gs();addEventListener('resize',gs);
    var pts=[];for(var k=0;k<170;k++){var u=Math.random()*2-1,t=Math.random()*6.283,s=Math.sqrt(1-u*u);pts.push([s*Math.cos(t),u,s*Math.sin(t)]);}
    (function gl(){
      if(!run){requestAnimationFrame(gl);return;}
      rot+=.0032;tilt+=(tt-tilt)*.05;gx.clearRect(0,0,S,S);
      var R=S*.38,c=S/2,ct=Math.cos(tilt),st=Math.sin(tilt);
      function proj(x,y,z){var x1=x*Math.cos(rot)+z*Math.sin(rot),z1=-x*Math.sin(rot)+z*Math.cos(rot),y1=y*ct-z1*st,z2=y*st+z1*ct;return[c+x1*R,c+y1*R,z2];}
      gx.lineWidth=dpr;
      for(var la=-60;la<=60;la+=30){var y=Math.sin(la*Math.PI/180),rr=Math.cos(la*Math.PI/180);gx.beginPath();
        for(var a=0;a<=64;a++){var th=a/64*6.283,p=proj(rr*Math.cos(th),y,rr*Math.sin(th));a?gx.lineTo(p[0],p[1]):gx.moveTo(p[0],p[1]);}
        gx.strokeStyle='rgba(77,225,255,.22)';gx.stroke();}
      for(var lo=0;lo<6;lo++){var ph=lo/6*Math.PI;gx.beginPath();
        for(a=0;a<=64;a++){th=a/64*6.283;var p2=proj(Math.cos(th)*Math.cos(ph),Math.sin(th),Math.cos(th)*Math.sin(ph));a?gx.lineTo(p2[0],p2[1]):gx.moveTo(p2[0],p2[1]);}
        gx.strokeStyle='rgba(124,107,255,.2)';gx.stroke();}
      pts.forEach(function(q){var p=proj(q[0],q[1],q[2]),al=.25+.6*(p[2]+1)/2;gx.fillStyle='rgba(170,240,255,'+al+')';gx.beginPath();gx.arc(p[0],p[1],(1+p[2]*.5+.6)*dpr,0,6.283);gx.fill();});
      requestAnimationFrame(gl);
    })();
    g._set=function(v){tt=.35+v*.35;};
  }
  /* 3. portrait 3D tilt */
  var vis=document.getElementById('vis'),stage=document.getElementById('stage'),sheen=document.getElementById('sheen'),chips=[].slice.call(document.querySelectorAll('.nv-chip'));
  var cur={x:0,y:0},tg={x:0,y:0};
  function setT(x,y){tg.x=x;tg.y=y;}
  if(vis&&stage){
    if(fine){
      addEventListener('pointermove',function(e){var r=vis.getBoundingClientRect();
        var x=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2)),y=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));setT(x,y);});
    }
    var t0=performance.now();
    (function tl(t){
      if(!fine){setT(Math.sin(t/1800)*.7,Math.cos(t/2400)*.4);}
      else if(Math.abs(tg.x)<.001&&Math.abs(tg.y)<.001){setT(Math.sin(t/2200)*.25,Math.cos(t/2800)*.15);}
      cur.x+=(tg.x-cur.x)*.08;cur.y+=(tg.y-cur.y)*.08;
      stage.style.setProperty('--ry',(cur.x*16)+'deg');stage.style.setProperty('--rx',(-cur.y*12)+'deg');
      if(sheen){sheen.style.setProperty('--sx',(50+cur.x*45)+'%');sheen.style.setProperty('--sy',(40+cur.y*45)+'%');}
      chips.forEach(function(c,i){var z=[90,120,100,80][i]||90;c.style.translate=(cur.x*-z*.18)+'px '+(cur.y*-z*.14)+'px';});
      if(g&&g._set)g._set(cur.y);
      requestAnimationFrame(tl);
    })(t0);
  }
  /* 4. cursor glow + click ripple */
  mx=.5;my=.5;
  if(fine){
    var cg=document.createElement('div');cg.className='nv-cur';cg.setAttribute('aria-hidden','true');document.body.appendChild(cg);
    var cxp=0,cyp=0,tx=innerWidth/2,ty=innerHeight/2;
    addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;mx=e.clientX/innerWidth;my=e.clientY/innerHeight;});
    (function f(){cxp+=(tx-cxp)*.12;cyp+=(ty-cyp)*.12;cg.style.transform='translate('+cxp+'px,'+cyp+'px)';requestAnimationFrame(f);})();
  }
  addEventListener('pointerdown',function(e){
    if(e.target.closest&&e.target.closest('input,textarea,select'))return;
    var d=document.createElement('i');d.className='ripple';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.body.appendChild(d);
    d.animate([{transform:'scale(1)',opacity:.9},{transform:'scale(11)',opacity:0}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=function(){d.remove();};
  },{passive:true});
  /* 5. gentle scroll depth on sections */
  var secs=[].slice.call(document.querySelectorAll('.sec>.wrap,.numbers>.wrap')),tk=false;
  function sc(){var vh=innerHeight;secs.forEach(function(w){var r=w.getBoundingClientRect(),c=(r.top+Math.min(r.height,vh)/2-vh/2)/vh,a=Math.max(-1,Math.min(1,c));
      w.style.transform='perspective(1400px) rotateX('+(a*2.4)+'deg) translateZ('+(-Math.abs(a)*30)+'px)';});tk=false;}
  addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(sc);}},{passive:true});sc();
  /* chip index for float offsets */
  [].slice.call(document.querySelectorAll('.chips')).forEach(function(c){[].slice.call(c.children).forEach(function(ch,i){ch.style.setProperty('--i',i);});});
  var mq=document.querySelector('.marquee');
  if(mq){mq.classList.add('m3');var t2=mq.querySelector('.mq-track').cloneNode(true);t2.classList.add('rev');t2.style.display='flex';mq.appendChild(t2);mq.style.whiteSpace='normal';mq.style.padding='10px 0';}
})();
