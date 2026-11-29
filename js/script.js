document.addEventListener('DOMContentLoaded',()=>{
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene=document.querySelector('[data-orbit-scene]');
  const stage=document.querySelector('.hero-stage');
  if(scene&&stage&&!reduceMotion){
    stage.addEventListener('pointermove',event=>{
      const rect=stage.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      scene.style.transform='translate(-50%,-50%) rotateX('+(-y*13)+'deg) rotateY('+(x*17)+'deg)';
    });
    stage.addEventListener('pointerleave',()=>{scene.style.transform='translate(-50%,-50%) rotateX(0) rotateY(0)'});
  }
  const workspace=document.querySelector('[data-workspace-scene]');
  const desk=workspace?.querySelector('.desk-object');
  if(workspace&&desk&&!reduceMotion){
    workspace.addEventListener('pointermove',event=>{
      const rect=workspace.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      desk.style.transform='translate(-50%,-40%) rotateX('+(9-y*8)+'deg) rotateY('+(-7+x*13)+'deg)';
    });
    workspace.addEventListener('pointerleave',()=>{desk.style.transform='translate(-50%,-40%) rotateX(9deg) rotateY(-7deg)'});
  }
  const cards=document.querySelectorAll('.project-card,.visual-grid article');
  if(!reduceMotion&&window.matchMedia('(pointer:fine)').matches){
    cards.forEach(card=>{
      card.addEventListener('pointermove',event=>{
        const rect=card.getBoundingClientRect();
        const x=(event.clientX-rect.left)/rect.width-.5;
        const y=(event.clientY-rect.top)/rect.height-.5;
        card.style.transform='perspective(900px) rotateX('+(-y*3.5)+'deg) rotateY('+(x*4)+'deg) translateY(-5px)';
      });
      card.addEventListener('pointerleave',()=>{card.style.transform=''});
    });
  }
  const reveal=document.querySelectorAll('.section-block,.stats,.visual-grid,.achievement');
  if('IntersectionObserver' in window&&!reduceMotion){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
    }),{threshold:.08});
    reveal.forEach(el=>{el.classList.add('reveal');observer.observe(el)});
  }
});
