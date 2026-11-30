(function(){
  const cfg=window.DUSKBLADE_CONFIG||{};
  const $=s=>document.querySelector(s);
  const nav=$('#nav');
  addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>40),{passive:true});
  // reveal on scroll
  const els=document.querySelectorAll('.sec .head,.copy,.shot,.rcard,.dlbox,.player');
  els.forEach(e=>e.classList.add('reveal'));
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
  els.forEach(e=>io.observe(e));
  // trailer
  const clip=$('#clip'),player=$('#player');
  $('#playBtn').onclick=()=>{clip.muted=false;clip.controls=true;clip.play();player.classList.add('playing')};
  clip.addEventListener('ended',()=>player.classList.remove('playing'));
  // download button
  if(cfg.APK_URL){
    const b=$('#dlBtn');b.href=cfg.APK_URL;b.textContent='Download APK';b.classList.remove('disabled');b.removeAttribute('aria-disabled');
    $('#dlNote').textContent='Latest build for Android 8 and up.';
  }
  if(cfg.RELEASES_URL)$('#relBtn').href=cfg.RELEASES_URL;
  // auth (Google Identity Services, client side only)
  const KEY='duskblade_user';
  const modal=$('#modal');
  function render(){
    const u=JSON.parse(localStorage.getItem(KEY)||'null');
    const box=$('#auth');
    box.innerHTML='';
    if(u){
      const d=document.createElement('div');d.className='user';
      const img=document.createElement('img');img.src=u.picture||'';img.alt='';img.referrerPolicy='no-referrer';
      const n=document.createElement('span');n.textContent=u.name||u.email;
      const o=document.createElement('button');o.textContent='Sign out';
      o.onclick=()=>{localStorage.removeItem(KEY);if(window.google&&google.accounts)google.accounts.id.disableAutoSelect();render()};
      d.append(img,n,o);box.append(d);
    }else{
      const b=document.createElement('button');b.className='btn ghost sm';b.textContent='Sign in';
      b.onclick=()=>{modal.hidden=false;initGoogle()};box.append(b);
    }
  }
  function parseJwt(t){
    const p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
    return JSON.parse(decodeURIComponent(atob(p).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join('')));
  }
  let inited=false;
  function initGoogle(tries){
    tries=tries||0;
    if(!cfg.GOOGLE_CLIENT_ID){$('#gwarn').hidden=false;return}
    if(!(window.google&&google.accounts)){if(tries<30)setTimeout(()=>initGoogle(tries+1),200);return}
    if(inited)return;inited=true;
    google.accounts.id.initialize({client_id:cfg.GOOGLE_CLIENT_ID,callback:r=>{
      try{const p=parseJwt(r.credential);
        localStorage.setItem(KEY,JSON.stringify({name:p.name,email:p.email,picture:p.picture}));
        modal.hidden=true;render();
      }catch(e){console.error(e)}
    }});
    google.accounts.id.renderButton($('#gbtn'),{theme:'filled_black',size:'large',shape:'pill',text:'continue_with',width:280});
  }
  $('#closeLogin').onclick=()=>modal.hidden=true;
  modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});
  addEventListener('keydown',e=>{if(e.key==='Escape')modal.hidden=true});
  render();
})();
