{
const top_=document.getElementById('top'),burger=document.getElementById('burger');
const has=[...document.querySelectorAll('.has')],hover=matchMedia('(hover:hover) and (min-width:861px)');
const set=(li,on)=>{li.classList.toggle('show',on);li.firstElementChild.setAttribute('aria-expanded',on)};
const closeAll=x=>has.forEach(li=>li!==x&&set(li,false));
const drawer=on=>{top_.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);document.body.style.overflow=on?'hidden':'';if(!on)closeAll()};
has.forEach(li=>{
  let t;
  li.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&hover.matches){clearTimeout(t);closeAll(li);set(li,true)}});
  li.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&hover.matches)t=setTimeout(()=>set(li,false),160)});
  // a mouse click keeps a hovered menu open; keyboard and touch toggle it
  li.firstElementChild.addEventListener('click',e=>{const on=hover.matches&&e.detail>0&&e.pointerType==='mouse'?true:!li.classList.contains('show');closeAll(li);set(li,on)});
  li.addEventListener('focusout',e=>{if(hover.matches&&!li.contains(e.relatedTarget)&&!li.matches(':hover'))set(li,false)});
});
burger.addEventListener('click',()=>drawer(!top_.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const o=has.find(l=>l.classList.contains('show'));if(o){const f=o.contains(document.activeElement);set(o,false);if(f)o.firstElementChild.focus()}else if(top_.classList.contains('open')){drawer(false);burger.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.has'))closeAll()});
const solid=()=>top_.classList.toggle('solid',scrollY>40);addEventListener('scroll',solid,{passive:true});solid();
// a menu link to a section of this same page: close the menu so the section shows
document.querySelectorAll('.sub a').forEach(a=>a.addEventListener('click',()=>{drawer(false);a.blur()}));
}

// Contact and waitlist forms: sent by Web3Forms to Nora's inbox
document.querySelectorAll('form[data-done]').forEach(form=>{
  const err=form.querySelector('.err'),btn=form.querySelector('button'),label=btn.textContent;
  form.addEventListener('submit',async e=>{
    e.preventDefault();err.textContent='';
    if(!/(^|\.)(accessableco|reforaco)\.com$/.test(location.hostname)){err.textContent='This is a preview. The form starts sending once the site is live.';return}
    btn.disabled=true;btn.textContent='Sending…';
    try{
      const r=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
      const d=await r.json();if(!d.success)throw 0;
      const h=document.createElement('h2');h.textContent=form.dataset.done;h.tabIndex=-1;h.style.outline='none';
      form.parentNode.replaceChildren(h);h.focus();
    }catch(_){err.textContent='That didn\u2019t send. Check your connection and try again.';btn.disabled=false;btn.textContent=label}
  });
});
