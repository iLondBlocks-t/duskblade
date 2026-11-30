(function(){
  const cfg=window.DUSKBLADE_CONFIG||{};
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  const wide=()=>innerWidth>860;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- loader ---------- */
  const lnum=$('#lnum'),lbar=$('#lbar');
  const counter={v:0};
  const media=[$('.hero-video'),...$$('.hero img')];
  let loaded=0;
  const total=media.length;
  const bump=()=>{loaded++};
  media.forEach(m=>{
    if(m.tagName==='IMG'){m.complete?bump():(m.onload=m.onerror=bump)}
    else{m.readyState>=2?bump():(m.addEventListener('loadeddata',bump,{once:true}),m.addEventListener('error',bump,{once:true}))}
  });
  gsap.to('.loader-word span',{y:0,duration:.9,stagger:.05,ease:'power4.out'});
  let started=false;
  const tick=()=>{
    const target=Math.min(100,Math.round(loaded/total*100));
    if(counter.v<target)counter.v+=Math.max(2,(target-counter.v)*.2);
    counter.v=Math.min(counter.v,target);
    lnum.textContent=Math.round(counter.v);lbar.style.transform='scaleX('+counter.v/100+')';
    if(counter.v>=99.5&&!started){started=true;intro();return}
    requestAnimationFrame(tick);
  };
  tick();
  setTimeout(()=>{if(!started){started=true;intro()}},3500);

  /* ---------- smooth scroll ---------- */
  let lenis=null,velocity=0;
  if(!reduce){
    lenis=new Lenis({lerp:.085,wheelMultiplier:1,smoothTouch:false});
    lenis.on('scroll',e=>{velocity=e.velocity;ScrollTrigger.update()});
    gsap.ticker.add(t=>lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
      const id=a.getAttribute('href');if(id.length<2)return;
      const el=$(id);if(!el)return;e.preventDefault();lenis.scrollTo(el,{duration:1.6,easing:t=>1-Math.pow(1-t,4)});
    }));
  }

  /* ---------- intro ---------- */
  function intro(){
    const tl=gsap.timeline();
    tl.to('.loader',{yPercent:-100,duration:1,ease:'power4.inOut',delay:.15})
      .add(()=>{document.body.classList.remove('loading')},'-=.4')
      .from('.hero-title .w',{yPercent:110,duration:1.4,stagger:.12,ease:'power4.out'},'-=.5')
      .from('.hero-fighter',{y:120,opacity:0,duration:1.5,ease:'power3.out'},'-=1.1')
      .from('.hero-bottom > *,.hero-meta',{y:30,opacity:0,duration:1,stagger:.1,ease:'power3.out'},'-=.9')
      .from('.nav',{y:-40,opacity:0,duration:.8,clearProps:'transform,opacity'},'-=.8')
      .set('.loader',{display:'none'});
    setupScroll();
  }

  /* ---------- scroll scenes ---------- */
  function setupScroll(){
    // progress + nav
    const prog=$('#prog'),nav=$('#nav');
    let lastY=0;
    ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{
      prog.style.transform='scaleX('+s.progress+')';
      const y=s.scroll();nav.classList.toggle('solid',y>40);
      nav.classList.toggle('hide',y>lastY&&y>400);lastY=y;
    }});
    // hero parallax
    gsap.to('.hero-video',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    gsap.to('.hero-title',{yPercent:-12,scale:1.08,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    gsap.to('.hero-fighter',{yPercent:-9,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    gsap.to('.hero-bottom',{opacity:0,y:-60,ease:'none',scrollTrigger:{trigger:'.hero',start:'45% top',end:'bottom top',scrub:true}});
    // marquee
    const track=$('#track');
    gsap.to(track,{x:()=>-(track.scrollWidth/2),ease:'none',scrollTrigger:{trigger:'.marquee',start:'top bottom',end:'bottom top',scrub:.6}});
    // film grows
    gsap.timeline({scrollTrigger:{trigger:'.film',start:'top top',end:'+=160%',pin:'.film-pin',scrub:.7}})
      .to('#filmFrame',{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'power2.inOut',duration:1})
      .to('.film-title span:first-child',{xPercent:-30,duration:1},0)
      .to('.film-title span:last-child',{xPercent:30,duration:1},0)
      .to('.film-title',{opacity:0,duration:.4},.7);
    // combat horizontal
    const ct=$('#ctrack');
    ScrollTrigger.matchMedia({
      '(min-width:861px)':()=>{
        gsap.to(ct,{x:()=>-(ct.scrollWidth-innerWidth+parseFloat(getComputedStyle(ct).paddingLeft)),ease:'none',
          scrollTrigger:{trigger:'.combat',start:'top top',end:()=>'+='+(ct.scrollWidth-innerWidth),pin:'.combat-pin',scrub:.6,invalidateOnRefresh:true}});
      },
      '(max-width:860px)':()=>{
        $$('.panel').forEach(p=>gsap.from(p,{y:60,opacity:0,scrollTrigger:{trigger:p,start:'top 90%'}}));
      }
    });
    // shade
    gsap.to('.shade-bg-word',{xPercent:-12,ease:'none',scrollTrigger:{trigger:'.shade',start:'top bottom',end:'bottom top',scrub:true}});
    gsap.from('.shade-copy > *',{y:50,opacity:0,stagger:.1,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.shade',start:'top 65%'}});
    gsap.from('.stage',{scale:.85,opacity:0,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:'.shade',start:'top 60%'}});
    // ladder
    gsap.from('.ladder-head > *',{y:50,opacity:0,stagger:.1,duration:1,scrollTrigger:{trigger:'.ladder',start:'top 70%'}});
    gsap.from('.rung',{y:80,opacity:0,stagger:.06,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.rungs',start:'top 85%'}});
    $$('.menushots img').forEach((im,i)=>gsap.fromTo(im,{yPercent:i?12:-6},{yPercent:i?-6:6,ease:'none',scrollTrigger:{trigger:'.menushots',start:'top bottom',end:'bottom top',scrub:true}}));
    // download
    gsap.to('.dl-word',{scale:1.25,ease:'none',scrollTrigger:{trigger:'.download',start:'top bottom',end:'bottom bottom',scrub:true}});
    gsap.from('.dl-inner > *',{y:60,opacity:0,stagger:.1,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.download',start:'top 60%'}});
    // velocity motion blur + skew
    if(!reduce){
      const mb=$$('h2,.panel,.menushots img,.track,.film-title,.hero-title');
      const setters=mb.map(el=>({el,blur:gsap.quickSetter(el,'filter'),skew:gsap.quickSetter(el,'skewY','deg')}));
      let cur=0;
      gsap.ticker.add(()=>{
        cur+=(velocity-cur)*.12;
        const v=Math.min(Math.abs(cur),40);
        const b=(v/40)*5, sk=Math.max(-3,Math.min(3,cur*.09));
        if(v<.15){if(cur!==0){setters.forEach(s=>{s.blur('none');s.skew(0)});cur=0}return}
        setters.forEach(s=>{s.blur('blur('+b.toFixed(2)+'px)');s.skew(sk)});
      });
    }
    ScrollTrigger.refresh();
  }

  /* ---------- cursor ---------- */
  if(fine){
    const c=$('#cursor'),d=$('#cursorDot'),lab=$('#cursorLabel');
    const cx=gsap.quickTo(c,'x',{duration:.45,ease:'power3'}),cy=gsap.quickTo(c,'y',{duration:.45,ease:'power3'});
    const dx=gsap.quickTo(d,'x',{duration:.08}),dy=gsap.quickTo(d,'y',{duration:.08});
    addEventListener('mousemove',e=>{cx(e.clientX);cy(e.clientY);dx(e.clientX);dy(e.clientY)});
    const labels={hover:'',play:'Play',light:'Light'};
    document.addEventListener('mouseover',e=>{
      const t=e.target.closest('[data-cursor]');
      c.classList.remove('hover','play','light');
      if(t){const k=t.dataset.cursor;c.classList.add(k);lab.textContent=labels[k]||''}
    });
    // magnetic buttons
    $$('[data-magnetic]').forEach(b=>{
      const qx=gsap.quickTo(b,'x',{duration:.6,ease:'elastic.out(1,.5)'}),qy=gsap.quickTo(b,'y',{duration:.6,ease:'elastic.out(1,.5)'});
      b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.35);qy((e.clientY-r.top-r.height/2)*.5)});
      b.addEventListener('mouseleave',()=>{qx(0);qy(0)});
    });
    // hero fighter mouse parallax
    const hf=$('#heroFighter'),ht=$('.hero-title');
    const fx=gsap.quickTo(hf,'x',{duration:1.2,ease:'power3'}),tx=gsap.quickTo(ht,'x',{duration:1.4,ease:'power3'});
    $('#hero').addEventListener('mousemove',e=>{const n=e.clientX/innerWidth-.5;fx(-n*50);tx(n*30)});
  }
  // card spotlight
  $$('.panel.card').forEach(p=>p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect();p.style.setProperty('--px',(e.clientX-r.left)+'px');p.style.setProperty('--py',(e.clientY-r.top)+'px')}));

  /* ---------- film ---------- */
  const fv=$('#filmVideo'),ff=$('#filmFrame'),fs=$('#filmState');
  ff.addEventListener('click',()=>{
    if(fv.muted||fv.paused){fv.muted=false;fv.currentTime=0;fv.play();fs.textContent='Tap to mute'}
    else{fv.muted=true;fs.textContent='Tap to play with sound'}
  });
  new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?fv.play().catch(()=>{}):fv.pause()}),{threshold:.2}).observe(ff);

  /* ---------- shade interaction ---------- */
  const stage=$('#stage');
  const setLight=(x,y,r)=>{
    stage.style.setProperty('--mx',x+'px');stage.style.setProperty('--my',y+'px');
    const nx=x/r.width-.5,ny=y/r.height-.5;
    gsap.to(stage,{rotationY:nx*14,rotationX:-ny*10,duration:.6,ease:'power3',overwrite:'auto'});
  };
  const move=e=>{const r=stage.getBoundingClientRect();setLight(e.clientX-r.left,e.clientY-r.top,r)};
  stage.addEventListener('pointermove',move);
  stage.addEventListener('pointerdown',move);
  stage.addEventListener('pointerleave',()=>gsap.to(stage,{rotationY:0,rotationX:0,duration:1,ease:'power3'}));
  $$('.stat').forEach(s=>{
    const bar=s.querySelector('i');
    s.addEventListener('click',()=>{$$('.stat').forEach(x=>x.classList.remove('on'));s.classList.add('on');gsap.fromTo(bar,{scaleX:0},{scaleX:s.dataset.v/100,duration:1,ease:'power3.out'})});
    gsap.set(bar,{scaleX:0});
  });
  ScrollTrigger.create({trigger:'#stats',start:'top 85%',once:true,onEnter:()=>$$('.stat').forEach((s,i)=>gsap.to(s.querySelector('i'),{scaleX:s.dataset.v/100,duration:1.2,delay:i*.12,ease:'power3.out'}))});

  /* ---------- ladder ---------- */
  const duels=[['Grave Minion','Round one. Best of three. Learn the guard.']];
  for(let i=1;i<10;i++)duels.push([[3,7,9].includes(i)?'Boss duel':'Next challenger','Revealed in the game. Win the best of three to climb.']);
  const bosses=[3,7,9];
  const rungs=$('#rungs');
  duels.forEach((d,i)=>{
    const b=document.createElement('button');b.className='rung'+(bosses.includes(i)?' boss':'')+(i===0?' on':'');b.style.setProperty('--i',i);
    b.dataset.cursor='hover';b.innerHTML='<small>'+(bosses.includes(i)?'Boss':'Duel')+'</small><b>'+String(i+1).padStart(2,'0')+'</b>';
    const show=()=>{
      $$('.rung').forEach(x=>x.classList.remove('on'));b.classList.add('on');
      $('#riNo').textContent=String(i+1).padStart(2,'0');$('#riName').textContent=d[0];$('#riText').textContent=d[1];
    };
    b.addEventListener('mouseenter',show);b.addEventListener('click',show);rungs.append(b);
  });

  /* ---------- download ---------- */
  if(cfg.APK_URL){
    const b=$('#dlBtn');b.href=cfg.APK_URL;b.firstElementChild.textContent='Download APK';b.classList.remove('disabled');b.removeAttribute('aria-disabled');
    $('#dlNote').textContent='Latest build for Android.';
  }
  if(cfg.RELEASES_URL)$('#relBtn').href=cfg.RELEASES_URL;

  /* ---------- google auth ---------- */
  const KEY='duskblade_user',modal=$('#modal');
  function render(){
    const u=JSON.parse(localStorage.getItem(KEY)||'null'),box=$('#auth');box.innerHTML='';
    if(u){
      const d=document.createElement('div');d.className='user';
      const img=document.createElement('img');img.src=u.picture||'';img.alt='';img.referrerPolicy='no-referrer';
      const n=document.createElement('span');n.textContent=u.name||u.email;
      const o=document.createElement('button');o.textContent='Sign out';o.dataset.cursor='hover';
      o.onclick=()=>{localStorage.removeItem(KEY);if(window.google&&google.accounts)google.accounts.id.disableAutoSelect();render()};
      d.append(img,n,o);box.append(d);
    }else{
      const b=document.createElement('a');b.className='mbtn ghost';b.href='#';b.dataset.cursor='hover';b.dataset.magnetic='';
      b.innerHTML='<span style="padding:11px 24px;font-size:12px">Sign in</span>';
      b.onclick=e=>{e.preventDefault();modal.hidden=false;lenis&&lenis.stop();initGoogle()};box.append(b);
    }
  }
  const closeM=()=>{modal.hidden=true;lenis&&lenis.start()};
  function parseJwt(t){const p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(atob(p).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join('')))}
  let inited=false;
  function initGoogle(n){
    n=n||0;
    if(!cfg.GOOGLE_CLIENT_ID){$('#gwarn').hidden=false;return}
    if(!(window.google&&google.accounts)){if(n<30)setTimeout(()=>initGoogle(n+1),200);return}
    if(inited)return;inited=true;
    google.accounts.id.initialize({client_id:cfg.GOOGLE_CLIENT_ID,callback:r=>{try{const p=parseJwt(r.credential);localStorage.setItem(KEY,JSON.stringify({name:p.name,email:p.email,picture:p.picture}));closeM();render()}catch(e){console.error(e)}}});
    google.accounts.id.renderButton($('#gbtn'),{theme:'filled_black',size:'large',shape:'pill',text:'continue_with',width:280});
  }
  $('#closeLogin').onclick=closeM;
  modal.addEventListener('click',e=>{if(e.target===modal)closeM()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeM()});
  render();
})();
