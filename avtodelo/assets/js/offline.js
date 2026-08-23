/* Tiny local replacement for the Bootstrap behaviours used in this demo. */
(function(){
  const instances=new WeakMap();
  class Modal{
    constructor(el){this.el=el}
    show(){this.el.classList.add('show');this.el.style.display='block';this.el.setAttribute('aria-hidden','false');if(!document.querySelector('.modal-backdrop')){const b=document.createElement('div');b.className='modal-backdrop show';b.onclick=()=>this.hide();document.body.appendChild(b)}}
    hide(){this.el.classList.remove('show');this.el.style.display='none';this.el.setAttribute('aria-hidden','true');document.querySelector('.modal-backdrop')?.remove();this.el.dispatchEvent(new Event('hidden.bs.modal'))}
    static getInstance(el){return instances.get(el)} static getOrCreateInstance(el){if(!instances.has(el))instances.set(el,new Modal(el));return instances.get(el)}
  }
  window.bootstrap={Modal};
  document.addEventListener('click',e=>{
    const trigger=e.target.closest('[data-bs-dismiss="modal"]');if(trigger){Modal.getOrCreateInstance(trigger.closest('.modal'))?.hide();return}
    const t=e.target.closest('[data-bs-toggle]');if(!t)return;
    if(t.dataset.bsToggle==='modal'){Modal.getOrCreateInstance(document.querySelector(t.dataset.bsTarget))?.show()}
    if(t.dataset.bsToggle==='pill'){document.querySelectorAll('.nav-link').forEach(x=>x.classList.remove('active'));t.classList.add('active');document.querySelectorAll('.tab-pane').forEach(x=>x.classList.remove('active'));document.querySelector(t.dataset.bsTarget)?.classList.add('active')}
  });
})();