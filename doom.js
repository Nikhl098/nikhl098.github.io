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
  var lines=['> DOOM PROTOCOL ... ONLINE','> LATVERIA GRID ....... 100%','> LOAD test_cases ........ OK','> BOW BEFORE BUGS.'],bt=boot.querySelector('#bt'),li=0;
  requestAnimationFrame(function(){boot.querySelector('i').style.width='100%';});
  (function typeLn(){if(li>=lines.length)return;bt.textContent+=(li?'\n':'')+lines[li++];setTimeout(typeLn,300);})();
  setTimeout(function(){boot.classList.add('out');setTimeout(function(){boot.remove();},800);},1750);
  /* grid floor, HUD, rail, cursor */
  var gf=document.createElement('div');gf.className='gridfloor';gf.setAttribute('aria-hidden','true');gf.innerHTML='<i></i>';body.insertBefore(gf,body.firstChild);
  var hero=document.getElementById('home');
  ['a','b','c','d'].forEach(function(k){var d=document.createElement('i');d.className='hud-c '+k;d.setAttribute('aria-hidden','true');hero.appendChild(d);});
  var t1=document.createElement('div');t1.className='hud-tag t1';t1.setAttribute('aria-hidden','true');t1.innerHTML='<i></i>Available / Immediate joiner';hero.appendChild(t1);
  var t2=document.createElement('div');t2.className='hud-tag t2';t2.setAttribute('aria-hidden','true');t2.id='hudclock';t2.textContent='DOOMSDAY-GRADE QA // ONLINE';hero.appendChild(t2);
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
  var face=document.createElement('div');face.className='doom-face';face.setAttribute('aria-hidden','true');face.innerHTML='<img src="doom-portrait.jpg" alt="">';hero.insertBefore(face,cv.nextSibling);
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
    var R=small?Math.min(W*.13,58):Math.min(W*.06,H*.11,78);
    var X=(small?W*.74:W*.125)+smx*8,Y=(small?185+R*1.1:H*.42)+smy*6;
    cx.clearRect(0,0,W,H);cx.globalAlpha=small?1:.85;
    var pulse=1+Math.sin(t*2.4)*.05,G='57,255,122';
    var gr=cx.createRadialGradient(X,Y,0,X,Y,R*2.8);gr.addColorStop(0,'rgba(57,255,122,.34)');gr.addColorStop(.4,'rgba(57,255,122,.1)');gr.addColorStop(1,'transparent');cx.fillStyle=gr;cx.fillRect(X-R*3,Y-R*3,R*6,R*6);
    cx.lineCap='round';cx.shadowColor='#39ff7a';cx.shadowBlur=14;
    ring(X,Y,R*1.55,1.5,'rgba('+G+',.75)',[26,12],t*.3);
    ring(X,Y,R*1.8,1,'rgba(190,255,215,.55)',[3,9],-t*.2);
    ring(X,Y,R*2.05,1.2,'rgba('+G+',.45)',[60,20],t*.15);
    /* hex ring with nodes */
    cx.save();cx.translate(X,Y);cx.rotate(t*.25);cx.strokeStyle='rgba('+G+',.7)';cx.lineWidth=2;cx.beginPath();for(var h=0;h<6;h++){var ha=h/6*6.2832;cx.lineTo(Math.cos(ha)*R*1.3,Math.sin(ha)*R*1.3);}cx.closePath();cx.stroke();
    for(var h2=0;h2<6;h2++){var hb=h2/6*6.2832;cx.fillStyle='#d8ffe4';cx.fillRect(Math.cos(hb)*R*1.3-3,Math.sin(hb)*R*1.3-3,6,6);}cx.restore();
    /* rune ticks */
    for(var q=0;q<24;q++){var qa=q/24*6.2832-t*.2,l1=R*1.62,l2=R*(1.7+.12*Math.abs(Math.sin(t*2+q*1.7)));cx.strokeStyle='rgba('+G+','+(.2+.35*Math.abs(Math.sin(t*2+q)))+')';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(X+Math.cos(qa)*l1,Y+Math.sin(qa)*l1);cx.lineTo(X+Math.cos(qa)*l2,Y+Math.sin(qa)*l2);cx.stroke();}
    face.style.transform='translate('+(X-R*1.05+smx*5)+'px,'+(Y-R*1.05+smy*4)+'px)';
    face.style.width=face.style.height=(R*2.1)+'px';
  }
  loop();
  /* embers + sparks layer */
  var em=document.createElement('canvas');em.id='embers';em.setAttribute('aria-hidden','true');body.insertBefore(em,body.firstChild);
  var ec=em.getContext('2d'),P=[],EW=0,EH=0;
  function ers(){EW=em.width=innerWidth;EH=em.height=innerHeight;}ers();addEventListener('resize',ers);
  var NP=innerWidth<700?32:70;
  function mk(init){return{x:Math.random()*EW,y:init?Math.random()*EH:EH+10,v:.4+Math.random()*1.4,r:.8+Math.random()*2,c:['57,255,122','16,160,84','190,255,215'][Math.floor(Math.random()*3)],ph:Math.random()*6};}
  for(var n=0;n<NP;n++)P.push(mk(1));
  (function ef(){requestAnimationFrame(ef);ec.clearRect(0,0,EW,EH);var sv=Math.min(Math.abs(window.__sv||0),20);P.forEach(function(p,i){p.y-=p.v+sv*.15;p.x+=Math.sin(p.ph+=0.02)*.6;if(p.y<-10)P[i]=mk(0);ec.fillStyle='rgba('+p.c+',.75)';ec.shadowColor='rgba('+p.c+',1)';ec.shadowBlur=8;ec.beginPath();ec.arc(p.x,p.y,p.r,0,6.2832);ec.fill();});})();
  var lsy=scrollY;addEventListener('scroll',function(){window.__sv=scrollY-lsy;lsy=scrollY;},{passive:true});
  setInterval(function(){window.__sv*=.6;},100);
  /* thunder flash now and then */
  var lt=document.createElement('div');lt.className='lt';lt.setAttribute('aria-hidden','true');body.appendChild(lt);
  (function th(){setTimeout(function(){lt.classList.remove('go');void lt.offsetWidth;lt.classList.add('go');th();},7000+Math.random()*6000);})();
  /* edition badge + six stones */
  var dt=document.createElement('div');dt.className='doomtop';dt.setAttribute('aria-hidden','true');dt.innerHTML='<div>'+'DOOMSDAY'.split('').map(function(c){return '<span>'+c+'</span>';}).join('')+'</div><small>QA EDITION // VICTORY IS IN THE DETAILS</small>';hero.appendChild(dt);
  var fg2=document.createElement('div');fg2.className='fog';fg2.setAttribute('aria-hidden','true');body.insertBefore(fg2,body.firstChild);
  var eb=document.createElement('div');eb.className='ed-badge';eb.setAttribute('aria-hidden','true');eb.textContent='DOOMSDAY EDITION';hero.appendChild(eb);
  var nums=document.querySelector('.numbers');
  if(nums){var st=document.createElement('section');st.className='stones';var items=[['#39ff7a','Manual Testing','Test cases'],['#b8ffd0','API Testing','Postman'],['#12a857','Bug Reporting','Defects'],['#7fffd4','Selenium','Automation'],['#9be86a','SQL','Queries'],['#d8ffe4','Java','Basics']];
    st.innerHTML='<h3>// Arsenal of Doom</h3><div class="stone-row">'+items.map(function(s,i){return '<div class="stone" style="--c:'+s[0]+';--d:-'+(i*.7)+'s"><div class="gem"></div><b>'+s[1]+'</b><span>'+s[2]+'</span></div>';}).join('')+'</div>';
    nums.parentNode.insertBefore(st,nums.nextSibling);}

  /* doomsday cinematic section */
  var stn=document.querySelector('.stones');
  if(stn){
    var as=document.createElement('section');as.className='assemble';
    var rune=function(n){return '<svg class="em" viewBox="0 0 100 100"><polygon points="50,6 90,28 90,72 50,94 10,72 10,28" fill="rgba(57,255,122,.08)" stroke="#39ff7a" stroke-width="3"/><polygon points="50,24 74,38 74,62 50,76 26,62 26,38" fill="none" stroke="#b8ffd0" stroke-width="2" stroke-dasharray="6 4"/><text x="50" y="62" text-anchor="middle" font-size="34" font-family="Impact,Arial Black,sans-serif" fill="#e8fff0">'+n+'</text></svg>';};
    var cards=[['#39ff7a','Decree I','Manual Testing','Disciplined test cases, step by step, each with a clear expected result.',rune('I'),-1.2],['#b8ffd0','Decree II','API Testing','Requests, status codes and responses checked with Postman.',rune('II'),1],['#12a857','Decree III','Bug Reporting','Defects written up with steps, evidence and severity, so developers can act at once.',rune('III'),-1],['#7fffd4','Decree IV','Automation','Selenium checks that run the repeat tests, so nothing slips past.',rune('IV'),1.4]];
    as.innerHTML='<div class="dm-bg"></div><div class="dm-in"><div class="dm-ph"><img src="doom-portrait.jpg" alt=""></div><div class="dm-tx"><small>// the final phase of testing</small><h2>Doomsday</h2><p class="sub">No bug survives the final regression.</p></div><p class="dm-credit">Doctor Doom cosplay photo by <a href="https://commons.wikimedia.org/wiki/File:LBCC_2013_-_Doctor_Doom_(11027746756)_(cropped).jpg" target="_blank" rel="noopener">Pat Loika</a>, CC BY 2.0, via Wikimedia Commons. Doctor Doom is a Marvel character; fan tribute.</p></div><div class="hero-row">'+cards.map(function(c){return '<div class="hcard" style="--hc:'+c[0]+';--r:'+c[5]+'deg">'+c[4]+'<h4>'+c[1]+'</h4><small>'+c[2]+'</small><p>'+c[3]+'</p></div>';}).join('')+'</div>';
    stn.parentNode.insertBefore(as,stn.nextSibling);
    var bg=as.querySelector('.dm-bg');
    function par(){var r=as.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;bg.style.transform='translateY('+(r.top*-.12)+'px) scale(1.15)';}
    addEventListener('scroll',par,{passive:true});par();
    if(fine)[].slice.call(as.querySelectorAll('.hcard')).forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='rotateY('+x*22+'deg) rotateX('+(-y*22)+'deg) scale(1.05)';});c.addEventListener('pointerleave',function(){c.style.transform='';});});
  }
  /* comic POW bursts on click */
  var WORDS=['DOOM!','BOW!','SUBMIT!','LATVERIA!','FEAR!','DOOMSDAY!'];
  addEventListener('pointerdown',function(e){
    if(e.target.closest&&e.target.closest('input,textarea,select'))return;
    var p=document.createElement('div');p.className='pow';p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';p.innerHTML='<span>'+WORDS[Math.floor(Math.random()*WORDS.length)]+'</span>';body.appendChild(p);
    p.animate([{transform:'translate(-50%,-50%) scale(.2) rotate(-12deg)',opacity:1},{transform:'translate(-50%,-50%) scale(1.15) rotate(4deg)',opacity:1,offset:.25},{transform:'translate(-50%,-60%) scale(1) rotate(2deg)',opacity:0}],{duration:800,easing:'ease-out'}).onfinish=function(){p.remove();};
  },{passive:true});
  /* marquee: marvel-flavoured words */
  [].slice.call(document.querySelectorAll('.mq-track')).forEach(function(tr){['Doomsday','Latveria QA','Doom Protocol','Bow Before Bugs'].forEach(function(w){var s=document.createElement('span');s.className='mv';s.textContent=w;tr.appendChild(s);});});
  /* 3D drift on hero text box with scroll: recede like a hologram */
  var hs=document.querySelector('.hero-stats-row');
  /* click shockwave rings */
  addEventListener('pointerdown',function(e){
    if(e.target.closest&&e.target.closest('input,textarea,select'))return;
    var r=document.createElement('i');r.style.cssText='position:fixed;z-index:150;pointer-events:none;left:'+e.clientX+'px;top:'+e.clientY+'px;width:10px;height:10px;margin:-5px;border-radius:50%;border:2px solid #39ff7a;box-shadow:0 0 16px #39ff7a,inset 0 0 10px #12a857';body.appendChild(r);
    r.animate([{transform:'scale(1)',opacity:1},{transform:'scale(9)',opacity:0}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=function(){r.remove();};
  },{passive:true});
})();
