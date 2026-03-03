document.addEventListener('DOMContentLoaded',function(){
  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('visible');
    });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Mobile nav toggle
  document.querySelectorAll('.nav-toggle').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const nav = btn.closest('.nav');
      const links = nav.querySelector('.nav-links');
      if(links.style.display==='flex'){links.style.display='none'}else{links.style.display='flex';links.style.flexDirection='column'}
    });
  });

  // Counter animation when visible
  const counters = document.querySelectorAll('.ach-number[data-target]');
  function animateCount(el, target, duration){
    const start = performance.now();
    const from = 0;
    const fmt = v=>v.toLocaleString('zh-CN');
    function easeOutCubic(t){return 1 - Math.pow(1 - t, 3)}
    function frame(now){
      const progress = Math.min(1, (now - start) / duration);
      const eased = easeOutCubic(progress);
      const value = Math.floor(from + (target - from) * eased);
      el.textContent = fmt(value);
      if(progress < 1){
        requestAnimationFrame(frame);
      } else {
        el.textContent = fmt(target);
      }
    }
    requestAnimationFrame(frame);
  }
  const counterObserver = new IntersectionObserver((entries, obs)=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'),10) || 0;
      animateCount(el, target, 1400 + Math.min(2000, target*6));
      obs.unobserve(el);
    });
  },{threshold:0.25});
  counters.forEach(c=>counterObserver.observe(c));

  // Smooth in-page link scrolling (offset optional)
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      // default behavior is fine because CSS smooth scroll is enabled
    });
  });
});
