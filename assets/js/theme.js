(() => {
  const key = 'meowcraft.theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  let selected;
  function readTheme(){
    try { selected = localStorage.getItem(key) } catch {}
    apply();
  }
  function apply(){
    const dark = selected === 'dark' || selected !== 'light' && system.matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#191923' : '#fff9e9';
    const button = document.getElementById('theme');
    if(button){
      button.title = dark ? 'Включить светлую тему' : 'Включить тёмную тему';
      button.setAttribute('aria-label', button.title);
    }
  }
  readTheme();
  system.addEventListener('change',apply);
  window.addEventListener('storage',readTheme);
  window.addEventListener('pageshow',readTheme);
  document.addEventListener('DOMContentLoaded',()=>{
    apply();
    document.getElementById('theme').onclick = () => {
      selected = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key,selected) } catch {}
      apply();
    };
  });
})();
