(() => {
  const root=document.documentElement;
  const key='kfh-theme';
  let pref=null;try{pref=localStorage.getItem(key)}catch{}
  const media=matchMedia('(prefers-color-scheme: dark)');
  const update=()=>{root.dataset.theme=pref==='dark'||pref==='light'?pref:media.matches?'dark':'light';
    const dark=root.dataset.theme==='dark';
    root.style.colorScheme=dark?'dark':'light';
    document.querySelectorAll('[data-theme-toggle]').forEach(b=>{
      b.setAttribute('aria-pressed',String(dark));
      b.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
      b.title=dark?'Light mode':'Dark mode';
    });
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#111d2d':'#f7f8fa');
  };
  update();
  document.addEventListener('DOMContentLoaded',()=>{
    update();
    document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{
      pref=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(key,pref)}catch{}update();
    }));
  });
  media.addEventListener?.('change',()=>{if(!pref)update()});
})();