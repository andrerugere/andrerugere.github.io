const $=selector=>document.querySelector(selector);
const root=document.documentElement;
function themeLabel(){
  const light=root.dataset.theme==='light';
  $('#theme').setAttribute('aria-label',light?'Use dark theme':'Use light theme');
  $('#theme').title=$('#theme').getAttribute('aria-label');
  $('#theme use').setAttribute('href',light?'#moon':'#sun');
}
themeLabel();
$('#theme').onclick=()=>{
  root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
  try{localStorage.setItem('portfolio-theme',root.dataset.theme)}catch{}
  themeLabel();
};
