/* Lightweight reveal-on-scroll motion. Content remains visible if JS is unavailable. */
(function(){
  const selectors = [
    '.srv-card','.service-card','.value-card','.step-card','.tool-card',
    '.contact-card','.story-card','.svc-card','.feature-card','.testimonial-card',
    '.client-card','.stat-card','.career-card','.product-card',
    '.section-head','.srv-head','.page-hero .container > *',
    '.story-sec .container > *','.why-sec .container > *',
    '.contact-main .container > *','.svc-section .container > *',
    '.svc-feat-card','.svc-benefit','.svc-faq details','.svc-related-card'
  ];
  const items = [...new Set(selectors.flatMap(s => Array.from(document.querySelectorAll(s))))];
  if(!items.length) return;
  items.forEach((el,i)=>{
    el.setAttribute('data-reveal','');
    el.style.transitionDelay = (Math.min(i%6,5)*65)+'ms';
  });
  if(!('IntersectionObserver' in window)){
    items.forEach(el=>el.classList.add('is-visible')); return;
  }
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  items.forEach(el=>observer.observe(el));
})();