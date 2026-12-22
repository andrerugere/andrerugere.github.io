// Decorative speech stays out of the accessible name and the agent profile.
(()=>{
  const otter=document.getElementById('otter'),bubble=document.getElementById('quip');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const lines=[
    'Broken pipeline?', 'Leaky joins?', 'Works on my sink!', 'Clogged DAG?',
    'Flush the cache!', 'I blame upstream.', 'Lake overflow?', 'Backfill time!',
    'Pipe dreams?', 'I fix streams.', 'Logs in the sink?', 'Null pressure!'
  ];
  let interval,paused=false,last=0;
  function tick(){
    // Update only the text, with no consecutive repeats.
    last=(last+1+Math.floor(Math.random()*(lines.length-1)))%lines.length;
    bubble.textContent=lines[last];
  }
  function sync(){
    clearInterval(interval);
    bubble.hidden=paused||document.hidden||otter.classList.contains('turning')||
      document.documentElement.classList.contains('agent-mode');
    if(!bubble.hidden&&!reduced.matches)interval=setInterval(tick,5000);
  }
  bubble.textContent=lines[last];
  function dismiss(){
    paused=true;
    sync();
  }
  otter.addEventListener('click',event=>{
    if(event.target===bubble){
      event.stopImmediatePropagation();
      dismiss();
    }else{
      paused=false;
      sync();
    }
  },true);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!document.querySelector('.project:not([hidden])'))dismiss();
  });
  const observer=new MutationObserver(sync);
  for(const node of [otter,document.documentElement])observer.observe(node,{attributeFilter:['class']});
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  sync();
})();
