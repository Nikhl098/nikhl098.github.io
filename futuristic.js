(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var doc=document.documentElement,body=document.body;
  doc.classList.add('fut-on');
  var MONO='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&/<>';
  /* boot screen */
  var boot=document.createElement('div');boot.className='boot';boot.setAttribute('aria-hidden','true');
  boot.innerHTML='<div class="boot-box"><pre id="bt"></pre><div class="boot-bar"><i></i></div></div>';
  body.appendChild(boot);
  var lines=['> BOOT QA.SYSTEM ........ OK','> LOAD test_cases ......... OK','> LOAD api_collections .... OK','> ENV READY. WELCOME.'],bt=boot.querySelector('#bt'),li=0;
  requestAnimationFrame(function(){boot.querySelector('i').style.width='100%';});
  (function typeLn(){if(li>=lines.length)return;bt.textContent+=(li?'\n':'')+lines[li++];setTimeout(typeLn,300);})();
  setTimeout(function(){boot.classList.add('out');setTimeout(function(){boot.remove();},800);},1750);
  /* grid floor, HUD, rail, cursor */
  var gf=document.createElement('div');gf.className='gridfloor';gf.setAttribute('aria-hidden','true');gf.innerHTML='<i></i>';body.insertBefore(gf,body.firstChild);
  var hero=document.getElementById('home');
  ['a','b','c','d'].forEach(function(k){var d=document.createElement('i');d.className='hud-c '+k;d.setAttribute('aria-hidden','true');hero.appendChild(d);});
  var t1=document.createElement('div');t1.className='hud-tag t1';t1.setAttribute('aria-hidden','true');t1.innerHTML='<i></i>Available / Immediate joiner';hero.appendChild(t1);
  var t2=document.createElement('div');t2.className='hud-tag t2';t2.setAttribute('aria-hidden','true');t2.id='hudclock';t2.textContent='QA.ENV // ONLINE';hero.appendChild(t2);
  var rail=document.createElement('nav');rail.className='rail';rail.setAttribute('aria-hidden','true');
  [['home','Home'],['about','About'],['projects','Projects'],['skills','Skills'],['contact','Contact']].forEach(function(a){var l=document.createElement('a');l.href='#'+a[0];l.textContent=a[1];l.setAttribute('data-s',a[0]);rail.appendChild(l);});
  body.appendChild(rail);
  var rl=[].slice.call(rail.children);
  function spy(){var y=scrollY+innerHeight*.4,cur='home';['home','about','projects','skills','contact'].forEach(function(id){var e=document.getElementById(id);if(e&&e.offsetTop<=y)cur=id;});rl.forEach(function(a){a.classList.toggle('on',a.getAttribute('data-s')===cur);});}
  addEventListener('scroll',spy,{passive:true});spy();
  /* holo scan layer inside cards */
  [].slice.call(document.querySelectorAll('.p-card,.sk-card,.h-card,.t-item')).forEach(function(c){var s=document.createElement('i');s.className='holo-scan';c.appendChild(s);});
  /* scramble decode on section kickers */
  function scramble(el){
    if(el.__s)return;el.__s=1;var fin=el.getAttribute('data-t'),n=0;
    var iv=setInterval(function(){n++;var out='';for(var i=0;i<fin.length;i++){out+=(i<n/1.2||fin[i]===' ')?fin[i]:MONO[Math.floor(Math.random()*MONO.length)];}el.textContent=out;if(n>fin.length*1.2+2){el.textContent=fin;clearInterval(iv);}},34);
  }
  var ks=[].slice.call(document.querySelectorAll('.s-kick'));
  ks.forEach(function(k){var t='// '+k.textContent;k.setAttribute('data-t',t);k.setAttribute('aria-label',k.textContent);k.textContent=t;});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);scramble(e.target);}});},{threshold:.5});ks.forEach(function(k){k.textContent=k.getAttribute('data-t').replace(/[^ \/]/g,'\u00a0');io.observe(k);});}
  else ks.forEach(function(k){k.textContent=k.getAttribute('data-t');});
  /* cursor */
  if(fine){
    var ring=document.createElement('div'),dot=document.createElement('div');ring.className='cur-ring';dot.className='cur-dot';body.appendChild(ring);body.appendChild(dot);
    var mx=-100,my=-100,rx=-100,ry=-100;
    addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;dot.style.transform='translate('+mx+'px,'+my+'px)';var t=e.target;ring.classList.toggle('big',!!(t.closest&&t.closest('a,button,input,select,textarea,[data-tilt]')));},{passive:true});
    (function f(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(f);})();
  }
  /* hologram canvas in hero */
  var cv=document.createElement('canvas');cv.id='holo';cv.setAttribute('aria-hidden','true');
  hero.insertBefore(cv,hero.querySelector('.hero-spot')||null);
  var cx=cv.getContext('2d'),W=0,H=0,dpr=Math.min(devicePixelRatio||1,2),vis=true,pmx=0,pmy=0,smx=0,smy=0;
  function rs(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);}
  rs();addEventListener('resize',rs);
  var g=(1+Math.sqrt(5))/2,V=[[-1,g,0],[1,g,0],[-1,-g,0],[1,-g,0],[0,-1,g],[0,1,g],[0,-1,-g],[0,1,-g],[g,0,-1],[g,0,1],[-g,0,-1],[-g,0,1]].map(function(v){var l=Math.hypot(v[0],v[1],v[2]);return[v[0]/l,v[1]/l,v[2]/l];});
  var E=[];for(var a=0;a<12;a++)for(var b=a+1;b<12;b++){var d=Math.hypot(V[a][0]-V[b][0],V[a][1]-V[b][1],V[a][2]-V[b][2]);if(d<1.12)E.push([a,b]);}
  var tags=['TEST CASES','BUG REPORTS','API TESTS','SELENIUM'];
  function rot(p,ax,ay,az){var x=p[0],y=p[1],z=p[2],c,s,t;c=Math.cos(ax);s=Math.sin(ax);t=y*c-z*s;z=y*s+z*c;y=t;c=Math.cos(ay);s=Math.sin(ay);t=x*c+z*s;z=-x*s+z*c;x=t;c=Math.cos(az);s=Math.sin(az);t=x*c-y*s;y=x*s+y*c;x=t;return[x,y,z];}
  addEventListener('pointermove',function(e){pmx=(e.clientX/innerWidth-.5)*2;pmy=(e.clientY/innerHeight-.5)*2;},{passive:true});
  var t0=performance.now(),small=false;
  var hio=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)loop();});hio.observe(hero);
  function loop(){
    if(!vis)return;requestAnimationFrame(loop);
    var t=(performance.now()-t0)/1000;smx+=(pmx-smx)*.06;smy+=(pmy-smy)*.06;
    small=W<900;
    var R=small?Math.min(W*.13,60):Math.min(W*.14,H*.24,190);
    var X=small?W*.74:W*.8,Y=small?96+R*.9:Math.max(R*1.5+70,Math.min(H*.5,H-R*1.6));
    cx.clearRect(0,0,W,H);cx.globalAlpha=small?1:.62;
    var ay=t*.5+smx*.7,ax=t*.23+smy*.5,pulse=1+Math.sin(t*2)*.03;
    function P(p,s){var f=3.2/(3.2-p[2]);return[X+p[0]*s*f,Y+p[1]*s*f,f];}
    /* glow */
    var gr=cx.createRadialGradient(X,Y,0,X,Y,R*2.1);gr.addColorStop(0,'rgba(34,230,255,.16)');gr.addColorStop(.5,'rgba(162,77,255,.06)');gr.addColorStop(1,'transparent');cx.fillStyle=gr;cx.fillRect(X-R*2.2,Y-R*2.2,R*4.4,R*4.4);
    cx.lineCap='round';
    /* outer icosahedron */
    var pts=V.map(function(v){return rot(v,ax,ay,0.2);});
    cx.shadowColor='rgba(34,230,255,.9)';cx.shadowBlur=10;
    E.forEach(function(e){var A=pts[e[0]],B=pts[e[1]],a=P(A,R*pulse),b=P(B,R*pulse),z=(A[2]+B[2])/2,al=.35+(z+1)*.3;cx.strokeStyle='rgba(34,230,255,'+al+')';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke();});
    pts.forEach(function(p){var a=P(p,R*pulse);cx.fillStyle='rgba(220,255,255,'+(.5+(p[2]+1)*.25)+')';cx.beginPath();cx.arc(a[0],a[1],1.8+(p[2]+1)*.9,0,6.283);cx.fill();});
    /* inner orange icosahedron, counter-rotating */
    var q=V.map(function(v){return rot(v,-ax*1.6,-ay*1.4,t*.3);});
    cx.shadowColor='rgba(255,106,0,.9)';
    E.forEach(function(e){var A=q[e[0]],B=q[e[1]],a=P(A,R*.5),b=P(B,R*.5),z=(A[2]+B[2])/2;cx.strokeStyle='rgba(255,130,40,'+(.45+(z+1)*.28)+')';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke();});
    /* rings with orbiting nodes + tags */
    cx.shadowBlur=8;
    for(var r=0;r<3;r++){
      var rr=R*(1.35+r*.28),tx=1.15+r*.5,tz=r*1.1+t*(.12+r*.05)*(r%2?-1:1),col=r===1?'255,106,0':(r===2?'162,77,255':'34,230,255');
      cx.strokeStyle='rgba('+col+',.55)';cx.shadowColor='rgba('+col+',.9)';cx.lineWidth=1.1;cx.setLineDash(r===2?[2,7]:(r===1?[18,10]:[]));cx.beginPath();
      for(var i=0;i<=72;i++){var th=i/72*6.283,p=rot([Math.cos(th),Math.sin(th),0],tx+smy*.2,smx*.3,tz),a=P(p,rr);if(i)cx.lineTo(a[0],a[1]);else cx.moveTo(a[0],a[1]);}
      cx.stroke();cx.setLineDash([]);
      var th2=t*(.5+r*.22)*(r%2?-1:1)+r*2,p2=rot([Math.cos(th2),Math.sin(th2),0],tx+smy*.2,smx*.3,tz),a2=P(p2,rr);
      cx.fillStyle='rgb('+col+')';cx.beginPath();cx.arc(a2[0],a2[1],3.4,0,6.283);cx.fill();
      if(!small&&r<2){cx.shadowBlur=0;cx.font='600 11px ui-monospace,Menlo,Consolas,monospace';cx.fillStyle='rgba('+col+','+(.55+p2[2]*.25)+')';cx.fillText(tags[r*2+((Math.floor(t/6)+r)%2)],a2[0]+10,a2[1]-8);cx.shadowBlur=8;}
    }
    cx.shadowBlur=0;
    /* scanning crosshair brackets */
    cx.strokeStyle='rgba(34,230,255,.55)';cx.lineWidth=1.5;var L=R*2.05,k=14;
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){var x=X+s[0]*L,y=Y+s[1]*L;cx.beginPath();cx.moveTo(x-s[0]*k,y);cx.lineTo(x,y);cx.lineTo(x,y-s[1]*k);cx.stroke();});
    if(!small){cx.font='600 10px ui-monospace,Menlo,Consolas,monospace';cx.fillStyle='rgba(34,230,255,.7)';cx.fillText('QA.CORE  ROT '+(((ay*57.3)%360+360)%360).toFixed(0).padStart(3,'0')+'\u00b0',X-L,Y+L+22);}
  }
  loop();
  /* 3D drift on hero text box with scroll: recede like a hologram */
  var hs=document.querySelector('.hero-stats-row');
  /* click shockwave rings */
  addEventListener('pointerdown',function(e){
    if(e.target.closest&&e.target.closest('input,textarea,select'))return;
    var r=document.createElement('i');r.style.cssText='position:fixed;z-index:150;pointer-events:none;left:'+e.clientX+'px;top:'+e.clientY+'px;width:10px;height:10px;margin:-5px;border-radius:50%;border:2px solid #22e6ff;box-shadow:0 0 16px #22e6ff';body.appendChild(r);
    r.animate([{transform:'scale(1)',opacity:1},{transform:'scale(9)',opacity:0}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=function(){r.remove();};
  },{passive:true});
})();
