(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var doc=document.documentElement,body=document.body;
  doc.classList.add('fut-on');
  var MONO='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&/<>';
  /* boot screen */
  var boot=document.createElement('div');boot.className='boot';boot.setAttribute('aria-hidden','true');
  boot.innerHTML='<div class="boot-box"><div class="boot-ring"></div><pre id="bt"></pre><div class="boot-bar"><i></i></div></div>';
  body.appendChild(boot);
  var lines=['> STARK-GRADE QA PROTOCOL ... ONLINE','> ARC REACTOR ........ 100%','> LOAD test_cases ........ OK','> WELCOME, RECRUITER.'],bt=boot.querySelector('#bt'),li=0;
  requestAnimationFrame(function(){boot.querySelector('i').style.width='100%';});
  (function typeLn(){if(li>=lines.length)return;bt.textContent+=(li?'\n':'')+lines[li++];setTimeout(typeLn,300);})();
  setTimeout(function(){boot.classList.add('out');setTimeout(function(){boot.remove();},800);},1750);
  /* grid floor, HUD, rail, cursor */
  var gf=document.createElement('div');gf.className='gridfloor';gf.setAttribute('aria-hidden','true');gf.innerHTML='<i></i>';body.insertBefore(gf,body.firstChild);
  var hero=document.getElementById('home');
  ['a','b','c','d'].forEach(function(k){var d=document.createElement('i');d.className='hud-c '+k;d.setAttribute('aria-hidden','true');hero.appendChild(d);});
  var t1=document.createElement('div');t1.className='hud-tag t1';t1.setAttribute('aria-hidden','true');t1.innerHTML='<i></i>Available / Immediate joiner';hero.appendChild(t1);
  var t2=document.createElement('div');t2.className='hud-tag t2';t2.setAttribute('aria-hidden','true');t2.id='hudclock';t2.textContent='AVENGERS-GRADE QA // ONLINE';hero.appendChild(t2);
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
  /* arc reactor + avengers-style HUD canvas in hero */
  var cv=document.createElement('canvas');cv.id='reactor';cv.setAttribute('aria-hidden','true');
  hero.insertBefore(cv,hero.querySelector('.hero-spot')||null);
  var cx=cv.getContext('2d'),W=0,H=0,dpr=Math.min(devicePixelRatio||1,2),vis=true,pmx=0,pmy=0,smx=0,smy=0;
  function rs(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);}
  rs();addEventListener('resize',rs);
  addEventListener('pointermove',function(e){pmx=(e.clientX/innerWidth-.5)*2;pmy=(e.clientY/innerHeight-.5)*2;},{passive:true});
  var STONES=['#3cc8ff','#ffd23d','#e62429','#a24dff','#3dff8a','#ff8a2a'];
  var t0=performance.now();
  var hio=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)loop();});hio.observe(hero);
  function ring(X,Y,r,w,col,dash,rotA,sx){cx.save();cx.translate(X,Y);cx.scale(1,sx||1);cx.rotate(rotA);cx.strokeStyle=col;cx.lineWidth=w;cx.setLineDash(dash||[]);cx.beginPath();cx.arc(0,0,r,0,6.2832);cx.stroke();cx.restore();cx.setLineDash([]);}
  function loop(){
    if(!vis)return;requestAnimationFrame(loop);
    var t=(performance.now()-t0)/1000;smx+=(pmx-smx)*.06;smy+=(pmy-smy)*.06;
    var small=W<900;
    var R=small?Math.min(W*.13,58):Math.min(W*.1,H*.19,130);
    var X=(small?W*.74:W*.86)+smx*10,Y=(small?96+R*1.1:Math.max(R*1.6+70,Math.min(H*.5,H-R*1.8)))+smy*8;
    cx.clearRect(0,0,W,H);cx.globalAlpha=small?1:.85;
    var pulse=1+Math.sin(t*2.4)*.04,tilt=.82+smy*.05;
    /* outer glow */
    var gr=cx.createRadialGradient(X,Y,0,X,Y,R*2.6);gr.addColorStop(0,'rgba(60,200,255,.38)');gr.addColorStop(.35,'rgba(60,200,255,.12)');gr.addColorStop(.7,'rgba(230,36,41,.08)');gr.addColorStop(1,'transparent');cx.fillStyle=gr;cx.fillRect(X-R*2.8,Y-R*2.8,R*5.6,R*5.6);
    cx.shadowColor='#3cc8ff';cx.shadowBlur=14;cx.lineCap='round';
    /* arc reactor body */
    ring(X,Y,R*pulse,3,'rgba(127,220,255,.95)');
    ring(X,Y,R*.84,2,'rgba(255,196,61,.8)',[R*.18,R*.07],t*.6);
    ring(X,Y,R*.62,2.5,'rgba(60,200,255,.9)');
    /* 10 coil segments */
    for(var i=0;i<10;i++){var a=i/10*6.2832+t*.35;cx.save();cx.translate(X,Y);cx.rotate(a);cx.fillStyle='rgba(127,220,255,'+(.55+.35*Math.sin(t*3+i))+')';cx.fillRect(R*.66,-R*.07,R*.18,R*.14);cx.restore();}
    /* triangle core */
    cx.save();cx.translate(X,Y);cx.rotate(-t*.5);cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();for(var k=0;k<3;k++){var ang=k/3*6.2832-1.5708;cx.lineTo(Math.cos(ang)*R*.4,Math.sin(ang)*R*.4);}cx.closePath();cx.stroke();cx.restore();
    var cg=cx.createRadialGradient(X,Y,0,X,Y,R*.38);cg.addColorStop(0,'rgba(255,255,255,1)');cg.addColorStop(.45,'rgba(150,230,255,.9)');cg.addColorStop(1,'rgba(60,200,255,0)');cx.fillStyle=cg;cx.beginPath();cx.arc(X,Y,R*.38*pulse,0,6.2832);cx.fill();
    /* HUD rings: tick dial, gold dashed, shield star ring */
    ring(X,Y,R*1.25,1.5,'rgba(255,196,61,.75)',[2,9],t*.25);
    ring(X,Y,R*1.4,1.2,'rgba(230,36,41,.85)',[26,12],-t*.4);
    ring(X,Y,R*1.55,1,'rgba(127,220,255,.6)',[4,6],t*.15);
    /* orbiting tilted rings with infinity stones */
    for(var r=0;r<3;r++){
      var rr=R*(1.75+r*.3),rot=t*(.3+r*.12)*(r%2?-1:1)+r*1.2;
      cx.save();cx.translate(X,Y);cx.rotate(.5+r*1.05+smx*.2);cx.scale(1,tilt*(.42+r*.1));cx.rotate(rot*.0);
      cx.strokeStyle='rgba(255,196,61,.4)';cx.lineWidth=1;cx.setLineDash(r===1?[14,8]:[]);cx.beginPath();cx.arc(0,0,rr,0,6.2832);cx.stroke();cx.setLineDash([]);
      for(var s=0;s<2;s++){var sa=rot*2+s*3.1416+r,sx=Math.cos(sa)*rr,sy=Math.sin(sa)*rr,col=STONES[(r*2+s)%6];cx.shadowColor=col;cx.shadowBlur=18;cx.fillStyle=col;cx.beginPath();cx.moveTo(sx,sy-8);cx.lineTo(sx+7,sy-2);cx.lineTo(sx+4,sy+8);cx.lineTo(sx-4,sy+8);cx.lineTo(sx-7,sy-2);cx.closePath();cx.fill();}
      cx.restore();
    }
    cx.shadowBlur=0;
    /* energy rays */
    for(var q=0;q<12;q++){var qa=q/12*6.2832+t*.2,l1=R*1.1,l2=R*(1.2+.25*Math.abs(Math.sin(t*2+q*1.7)));cx.strokeStyle='rgba(127,220,255,'+(.15+.2*Math.abs(Math.sin(t*2+q)))+')';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(X+Math.cos(qa)*l1,Y+Math.sin(qa)*l1);cx.lineTo(X+Math.cos(qa)*l2,Y+Math.sin(qa)*l2);cx.stroke();}
  }
  loop();
  /* embers + sparks layer */
  var em=document.createElement('canvas');em.id='embers';em.setAttribute('aria-hidden','true');body.insertBefore(em,body.firstChild);
  var ec=em.getContext('2d'),P=[],EW=0,EH=0;
  function ers(){EW=em.width=innerWidth;EH=em.height=innerHeight;}ers();addEventListener('resize',ers);
  var NP=innerWidth<700?32:70;
  function mk(init){return{x:Math.random()*EW,y:init?Math.random()*EH:EH+10,v:.4+Math.random()*1.4,r:.8+Math.random()*2,c:['255,196,61','230,36,41','127,220,255'][Math.floor(Math.random()*3)],ph:Math.random()*6};}
  for(var n=0;n<NP;n++)P.push(mk(1));
  (function ef(){requestAnimationFrame(ef);ec.clearRect(0,0,EW,EH);var sv=Math.min(Math.abs(window.__sv||0),20);P.forEach(function(p,i){p.y-=p.v+sv*.15;p.x+=Math.sin(p.ph+=0.02)*.6;if(p.y<-10)P[i]=mk(0);ec.fillStyle='rgba('+p.c+',.75)';ec.shadowColor='rgba('+p.c+',1)';ec.shadowBlur=8;ec.beginPath();ec.arc(p.x,p.y,p.r,0,6.2832);ec.fill();});})();
  var lsy=scrollY;addEventListener('scroll',function(){window.__sv=scrollY-lsy;lsy=scrollY;},{passive:true});
  setInterval(function(){window.__sv*=.6;},100);
  /* thunder flash now and then */
  var bolt=document.createElement('div');bolt.className='bolt';bolt.setAttribute('aria-hidden','true');body.appendChild(bolt);
  (function th(){setTimeout(function(){bolt.classList.remove('go');void bolt.offsetWidth;bolt.classList.add('go');th();},7000+Math.random()*6000);})();
  /* edition badge + six stones */
  var eb=document.createElement('div');eb.className='ed-badge';eb.setAttribute('aria-hidden','true');eb.textContent='MARVEL EDITION';hero.appendChild(eb);
  var nums=document.querySelector('.numbers');
  if(nums){var st=document.createElement('section');st.className='stones';var items=[['#3cc8ff','Manual Testing','Test cases'],['#ffd23d','API Testing','Postman'],['#e62429','Bug Reporting','Defects'],['#a24dff','Selenium','Automation'],['#3dff8a','SQL','Queries'],['#ff8a2a','Java','Basics']];
    st.innerHTML='<h3>// The Six Stones of QA</h3><div class="stone-row">'+items.map(function(s,i){return '<div class="stone" style="--c:'+s[0]+';--d:-'+(i*.7)+'s"><div class="gem"></div><b>'+s[1]+'</b><span>'+s[2]+'</span></div>';}).join('')+'</div>';
    nums.parentNode.insertBefore(st,nums.nextSibling);}

  /* avengers assemble section */
  var stn=document.querySelector('.stones');
  if(stn){
    var as=document.createElement('section');as.className='assemble';
    var ironEm='<svg class="em" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#7fdcff" stroke-width="4"/><circle cx="50" cy="50" r="30" fill="none" stroke="#ffc43d" stroke-width="3" stroke-dasharray="8 5"/><polygon points="50,30 68,62 32,62" fill="none" stroke="#fff" stroke-width="3"/><circle cx="50" cy="50" r="9" fill="#fff"/></svg>';
    var thorEm='<svg class="em" viewBox="0 0 100 100"><polygon points="58,4 22,56 46,56 38,96 80,40 55,40" fill="#7fdcff" stroke="#fff" stroke-width="3"/></svg>';
    var hulkEm='<svg class="em" viewBox="0 0 100 100"><path d="M24 62 L24 34 Q24 26 32 26 Q34 14 44 18 Q50 8 58 18 Q68 14 70 26 Q80 26 78 40 L78 62 Q78 86 52 88 Q26 86 24 62Z" fill="#3dff8a" stroke="#0b3d1c" stroke-width="4"/><path d="M36 46h34M36 58h34" stroke="#0b3d1c" stroke-width="4"/></svg>';
    var cards=[['#ffc43d','Iron Man','Automation','Selenium and Postman checks. Builds the suit, then lets it run the repeat tests.',ironEm,-1.2],['#4d8bff','Captain','Manual Testing','Disciplined test cases, step by step, with clear expected results.','<div class="em shield"></div>',1],['#7fdcff','Thor','API Testing','Fast requests, status codes and responses checked with Postman.',thorEm,-1],['#3dff8a','Hulk','Regression','Smash through repeat checks and find what broke after a change.',hulkEm,1.4]];
    as.innerHTML='<h2>Avengers, Assemble</h2><p class="sub">// the QA squad behind every release</p><div class="hero-row">'+cards.map(function(c){return '<div class="hcard" style="--hc:'+c[0]+';--r:'+c[5]+'deg">'+c[4]+'<h4>'+c[1]+'</h4><small>'+c[2]+'</small><p>'+c[3]+'</p></div>';}).join('')+'</div>';
    stn.parentNode.insertBefore(as,stn.nextSibling);
    if(fine)[].slice.call(as.querySelectorAll('.hcard')).forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='rotateY('+x*22+'deg) rotateX('+(-y*22)+'deg) scale(1.05)';});c.addEventListener('pointerleave',function(){c.style.transform='';});});
  }
  /* comic POW bursts on click */
  var WORDS=['POW!','BAM!','ZAP!','SMASH!','BOOM!','WHAM!'];
  addEventListener('pointerdown',function(e){
    if(e.target.closest&&e.target.closest('input,textarea,select'))return;
    var p=document.createElement('div');p.className='pow';p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';p.innerHTML='<span>'+WORDS[Math.floor(Math.random()*WORDS.length)]+'</span>';body.appendChild(p);
    p.animate([{transform:'translate(-50%,-50%) scale(.2) rotate(-12deg)',opacity:1},{transform:'translate(-50%,-50%) scale(1.15) rotate(4deg)',opacity:1,offset:.25},{transform:'translate(-50%,-60%) scale(1) rotate(2deg)',opacity:0}],{duration:800,easing:'ease-out'}).onfinish=function(){p.remove();};
  },{passive:true});
  /* marquee: marvel-flavoured words */
  [].slice.call(document.querySelectorAll('.mq-track')).forEach(function(tr){['Avengers Assemble','Stark-Grade QA','Wakanda Forever','I Am Iron Man'].forEach(function(w){var s=document.createElement('span');s.className='mv';s.textContent=w;tr.appendChild(s);});});
  /* 3D drift on hero text box with scroll: recede like a hologram */
  var hs=document.querySelector('.hero-stats-row');
  /* click shockwave rings */
  addEventListener('pointerdown',function(e){
    if(e.target.closest&&e.target.closest('input,textarea,select'))return;
    var r=document.createElement('i');r.style.cssText='position:fixed;z-index:150;pointer-events:none;left:'+e.clientX+'px;top:'+e.clientY+'px;width:10px;height:10px;margin:-5px;border-radius:50%;border:2px solid #ffc43d;box-shadow:0 0 16px #3cc8ff,inset 0 0 10px #e62429';body.appendChild(r);
    r.animate([{transform:'scale(1)',opacity:1},{transform:'scale(9)',opacity:0}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=function(){r.remove();};
  },{passive:true});
})();
