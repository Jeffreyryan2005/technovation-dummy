(function(){
  const els=document.querySelectorAll('[data-tilt]'); if(!els.length) return;
  const clamp=(n,min,max)=>Math.min(Math.max(n,min),max);
  els.forEach(el=>{
    const s=parseFloat(el.getAttribute('data-tilt'))||8;
    el.addEventListener('mousemove',e=>{
      const r=el.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
      const dx=(e.clientX-cx)/r.width, dy=(e.clientY-cy)/r.height;
      el.style.transform=`rotateX(${clamp(-dy*s,-s,s)}deg) rotateY(${clamp(dx*s,-s,s)}deg)`;
    },{passive:true});
    el.addEventListener('mouseleave',()=>{el.style.transform='rotateX(0) rotateY(0)'});
  });
})();
(function(){
  const targets=document.querySelectorAll('button,.slider-prev,.slider-next,.enquiry-button,.search-button');
  targets.forEach(el=>{
    if(getComputedStyle(el).position==='static'){el.style.position='relative'}
    if(getComputedStyle(el).overflow==='visible'){el.style.overflow='hidden'}
    el.addEventListener('click',e=>{
      const r=document.createElement('span'); r.className='rippler';
      const rect=el.getBoundingClientRect(), size=Math.max(rect.width,rect.height);
      r.style.cssText=`position:absolute;border-radius:50%;background:rgba(0,0,0,.15);transform:scale(0);animation:ripple .6s ease-out;pointer-events:none;width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
      el.appendChild(r); setTimeout(()=>r.remove(),620);
    });
  });
  const s=document.createElement('style'); s.textContent='@keyframes ripple{to{transform:scale(2.4);opacity:0}}'; document.head.appendChild(s);
})();
(function(){
  const nodes=[...document.querySelectorAll('.product-card,.video-slide,.spec-item,.category-list li,section,article')];
  nodes.forEach(n=>n.classList.add('reveal-init'));
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal-in'); io.unobserve(e.target);}});
  },{rootMargin:'160px'});
  nodes.forEach(n=>io.observe(n));
})();
(function(){
  const ifr=[...document.querySelectorAll('iframe[loading="lazy"]')];
  if(!('IntersectionObserver' in window)) return;
  const io=new IntersectionObserver(es=>{
    es.forEach(ent=>{
      if(ent.isIntersecting){
        const el=ent.target; const ds=el.getAttribute('data-src'); if(ds){el.src=ds; el.removeAttribute('data-src');}
        io.unobserve(el);
      }
    });
  },{rootMargin:'300px'});
  ifr.forEach(el=>{ if(el.src){ el.dataset.src=el.src; el.removeAttribute('src'); } io.observe(el); });
})();
(function(){
  const comet=document.createElement('div'); comet.className='cursor-comet';
  document.body.appendChild(comet);
  let x=0,y=0,tx=0,ty=0; const ease=.18;
  const loop=()=>{ x+= (tx-x)*ease; y+=(ty-y)*ease; comet.style.transform=`translate(${x}px,${y}px)`; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  window.addEventListener('mousemove',e=>{ tx=e.clientX; ty=e.clientY; },{passive:true});
})();