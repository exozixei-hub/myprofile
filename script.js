(function(){
  const body = document.body;
  const themeBtn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');

  function setTheme(theme){
    body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  if(saved){
    setTheme(saved);
  } else {
    setTheme('dark');
  }

  themeBtn.addEventListener('click', ()=>{
    const isDark = body.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
  });
})();
