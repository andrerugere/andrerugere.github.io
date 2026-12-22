// The agent view is an optional, public representation of the same profile.
const agent=$('#agent'), source=$('#agent code'), main=$('#portfolio');
const copyProfile=$('#copy-profile'),save=$('#save-profile');
const mime={md:'text/markdown',json:'application/json'};
let format='md',copiedTimer;
if(location.protocol==='file:'){
  const anchor=$('.switch-view');
  if(anchor?.getAttribute('href')==='agent/')anchor.href='agent/index.html';
  if(!main)for(const a of document.querySelectorAll('.brand,.return'))a.href='../index.html';
}
const altURLs={};
for(const ext of ['md','json']){
  const name='profile.'+ext;
  altURLs[ext]=URL.createObjectURL(new Blob([files[ext]],{type:mime[ext]+';charset=utf-8'}));
  if(location.protocol==='file:'){
    const link=$('.raw-links [type="'+mime[ext]+'"]');
    if(!link)continue;
    link.href=altURLs[ext];
    link.download=name;
  }
}
function paintSource(text){
  const tokens=format==='md'?/^(?:#{1,4} .+|Email:|LinkedIn:|Technologies:)|^[-] /gm:/"(?:[^"\\]|\\.)*"(?=:)|\bnull\b/g;
  const result=document.createDocumentFragment();
  let offset=0;
  for(const token of text.matchAll(tokens)){
    result.append(text.slice(offset,token.index));
    const mark=document.createElement('span');
    mark.textContent=token[0];
    result.append(mark);
    offset=token.index+token[0].length;
  }
  result.append(text.slice(offset));
  source.replaceChildren(result);
}
function changeFormat(ext){
  clearTimeout(copiedTimer);
  copyProfile.querySelector('span').textContent='Copy';
  format=ext;
  for(const button of document.querySelectorAll('[data-format]'))button.setAttribute('aria-pressed',String(button.dataset.format===format));
  const name='profile.'+format;
  $('#filename').textContent=name;
  $('#size').textContent=(new Blob([files[format]]).size/1024).toFixed(1)+' KB';
  save.download=name;
  save.href=location.protocol==='file:'?altURLs[format]:((main?'':'../')+name);
  save.setAttribute('aria-label','Download '+name);
  copyProfile.setAttribute('aria-label','Copy '+name);
  paintSource(files[format]);
  $('#agent pre').scrollTop=0;
}
for(const b of document.querySelectorAll('[data-format]'))b.onclick=()=>{
  changeFormat(b.dataset.format);
  history.replaceState(null,'',format==='md'?'#agent':'#agent-json');
};
copyProfile.onclick=async()=>{
  const selected=format;
  let success=false;
  try{await navigator.clipboard.writeText(files[selected]);success=true}
  catch{
    const selection=window.getSelection();
    selection.selectAllChildren(source);
    try{success=document.execCommand('copy')}catch{}
    if(success)selection.removeAllRanges();
    else source.parentElement.focus({preventScroll:true});
  }
  if(selected!==format)return;
  clearTimeout(copiedTimer);
  const label=copyProfile.querySelector('span');
  label.textContent=success?'Copied':'Select & copy';
  copiedTimer=setTimeout(()=>label.textContent='Copy',2200);
};
const title=document.title;
function route(){
  if(!main){
    changeFormat(location.hash==='#agent-json'?'json':'md');
    return;
  }
  const on=location.hash==='#agent'||location.hash==='#agent-json';
  const changed=on===agent.hidden;
  root.classList.toggle('agent-mode',on);
  agent.hidden=!on;
  main.hidden=on;
  document.title=on?'Agent view — '+profile.name:title;
  $('.skip').href=on?'#agent':'#about';
  if(on){
    changeFormat(location.hash==='#agent-json'?'json':'md');
    window.scrollTo(0,0);
    agent.focus({preventScroll:true});
  }else if(changed){
    const target=document.getElementById(location.hash.slice(1));
    if(target?.matches('.project,.job'))reveal();
    else if(target)target.scrollIntoView({block:'start'});
    else window.scrollTo(0,0);
    $('.switch-view').focus({preventScroll:true});
    active();
  }
}
window.addEventListener('hashchange',route);
route();
