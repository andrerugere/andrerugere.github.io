function showFile(panel,show,focus=false){
  const job=panel.closest('.job');
  job.open=true;
  let trigger;
  for(const button of job.querySelectorAll('.file')){
    const view=document.getElementById(button.getAttribute('aria-controls'));
    if(view===panel)trigger=button;
    const selected=view===panel && show;
    view.hidden=!selected;
    button.setAttribute('aria-expanded',String(selected));
  }
  if(!focus)return;
  if(show){
    panel.focus({preventScroll:true});
    return;
  }
  trigger.focus({preventScroll:true});
  const top=document.querySelector('header').getBoundingClientRect().bottom+12;
  const rect=trigger.getBoundingClientRect();
  if(rect.top<top||rect.bottom>innerHeight-20){
    trigger.scrollIntoView({block:'center'});
  }
}
$('#jobs').addEventListener('keydown',event=>{
  const panel=event.target.closest('.project');
  if(event.key==='Escape'&&panel)showFile(panel,false,true);
});
function expandLabel(){
  const expanded=!$('.job:not([open])');
  $('#expand').textContent=expanded?'Collapse all':'Expand all';
}
$('#jobs').innerHTML=jobsHTML();
$('#skills dl').innerHTML=skillsHTML();
$('.bio').textContent=profile.summary;
$('.intro h1').textContent=profile.name;
$('.role').textContent=profile.role;
const emailLink=$('#contact a[href^="mailto:"]');
emailLink.href='mailto:'+profile.contact.email;
emailLink.firstChild.textContent=profile.contact.email+' ';
for (const link of document.querySelectorAll('a[href*="linkedin.com/in/"]'))link.href=profile.contact.linkedin;

document.querySelectorAll('.job').forEach(job=>job.addEventListener('toggle',expandLabel));
expandLabel();
$('#expand').onclick=()=>{
  const open=!!$('.job:not([open])');
  for(const job of document.querySelectorAll('.job'))job.open=open;
  expandLabel();
};
$('#jobs').addEventListener('click',async event=>{
  const header=event.target.closest('summary');
  if(header){
    const job=header.closest('.job');
    requestAnimationFrame(()=>{
      if(job.open&&job.getBoundingClientRect().bottom>innerHeight-12){
        job.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      }
    });
    return;
  }
  const button=event.target.closest('.file');
  if(button){
    const project=document.getElementById(button.getAttribute('aria-controls'));
    showFile(project,project.hidden,true);
    return;
  }
  const close=event.target.closest('.close');
  if(close){showFile(close.closest('.project'),false,true);return}
  const copy=event.target.closest('.copy');
  if(!copy)return;
  const url=new URL(location.href);
  url.hash=copy.closest('.project').id;
  const label=copy.querySelector('span');
  try{
    await navigator.clipboard.writeText(url.href);
    label.textContent='Link copied';
    setTimeout(()=>label.textContent='Copy project link',2200);
  }catch{
    window.prompt('Copy this link',url.href);
  }
});
// Deep links open the relevant employer and project on arrival.
function reveal(){
  const target=document.getElementById(location.hash.slice(1));
  if(!target?.matches('.job,.project'))return;
  if(target.matches('.project'))showFile(target,true);
  else target.open=true;
  (target.querySelector('summary')||target).focus({preventScroll:true});
  requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant',block:'start'}));
}
window.addEventListener('hashchange',reveal);
document.fonts.ready.then(reveal);
const links=[...document.querySelectorAll('nav a')];
function active(){
  if($('#portfolio').hidden)return;
  let selected=null;
  for(const a of links)if($(a.hash).getBoundingClientRect().top<Math.min(innerHeight*.34,210))selected=a;
  if(scrollY+innerHeight>=root.scrollHeight-3){
    const anchored=links.find(a=>a.hash===location.hash && $(a.hash).getBoundingClientRect().top>=65);
    selected=anchored||links.at(-1);
  }
  for(const a of links)if(a===selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
}
window.addEventListener('scroll',active,{passive:true});
window.addEventListener('resize',active);
window.addEventListener('hashchange',active);
active();
if(location.protocol==='file:'){
  document.documentElement.classList.add('offline');
}


// Restore expanded files when a visitor comes back from the static agent page.
$('.switch-view').addEventListener('click',()=>{
  try{
    sessionStorage.setItem('return-to-portfolio',JSON.stringify(
      [...document.querySelectorAll('.job[open]')].map(job=>job.querySelector('.project:not([hidden])')?.id||job.id)
    ));
  }catch{}
});
try{
  const ids=JSON.parse(sessionStorage.getItem('return-to-portfolio')||'[]');
  sessionStorage.removeItem('return-to-portfolio');
  for(const id of ids){
    const node=document.getElementById(id);
    if(node?.matches('.job'))node.open=true;
    if(node?.matches('.project'))showFile(node,true);
  }
}catch{}
