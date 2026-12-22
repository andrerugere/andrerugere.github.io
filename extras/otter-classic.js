// Pixel art rendered on a small, orthographic 3D stage. One unit = one pixel.
// Each horizontal section is an ellipse. Store the nearest surface at every pixel.
(()=>{
  const canvas=document.querySelector('#otter canvas'),button=canvas.parentElement;
  const ctx=canvas.getContext('2d'),width=canvas.width;
  const line=0x46271f,fur=0x9b7054,shade=0x7e503c,cream=0xf4dfc6,
        chest=0xc39f80,nose=0x4d291f,eye=0x291919,rim=0x322124,glint=0xfff2de;
  function render(angle,left,right,sweep,lift){
    const c=Math.cos(angle),s=Math.sin(angle);
    const pixels=ctx.createImageData(width,width),parts=new Uint8Array(width*width);
    const zbuf=new Float32Array(parts.length).fill(-100);
    const paint=(i,color)=>{
      pixels.data[i*4]=color>>16;
      pixels.data[i*4+1]=(color>>8)&255;
      pixels.data[i*4+2]=color&255;
      pixels.data[i*4+3]=255;
    };
    function slice(part,x,y,z,rx,rz,material){
      const row=Math.round(y)+7;
      const X=width/2+x*c+z*s, Z=z*c-x*s;
      const a=c*c*rx*rx+s*s*rz*rz,r=Math.sqrt(a);
      for(let u=Math.ceil(X-r);u<=X+r;u++){
        if(u<1||u>=width-1)continue;
        const v=u-X,i=row*width+u;
        const h=Math.sqrt(Math.max(0,1-v*v/a));
        const d=v*c*s*(rz*rz-rx*rx)/a+rx*rz*h/r;
        if(Z+d<=zbuf[i])continue;
        const color=typeof material==='function'?material(v*c-d*s,v*s+d*c,h,v/r):material;
        if(!color)continue;
        zbuf[i]=Z+d;parts[i]=part;paint(i,color);
      }
    }
    function oval(id,x,y,z,rx,ry,rz,col){
      for(let j=Math.ceil(y-ry);j<=y+ry;j++){
        const f=Math.sqrt(Math.max(.01,1-((j-y)/ry)**2));
        slice(id,x,j,z,rx*f,rz*f,col);
      }
    }
    function body(id,profile,color){
      for(let k=1;k<profile.length;k++){
        const [a,r,x,z]=profile[k-1], [b,R,X,Z]=profile[k];
        for(let y=a;y<b;y++){
          const t=(y-a)/(b-a),w=r+(R-r)*t;
          slice(id,x+(X-x)*t,y,z+(Z-z)*t,w,w*.88,(u,d,h,v)=>color(y,u,d,h,v));
        }
      }
    }
    // Tapered tail follows the hips, with the tip lagging behind their turn.
    for(let k=0;k<=40;k++){
      const t=k/40,bend=sweep*t,r=5-3.7*t*t;
      oval(2,2+t*32*Math.cos(bend),46+3*t-lift*.67*t**4,-7-6*Math.sin(t*3)-19*t*Math.sin(bend),
        r,r*.86,r,(u,d,h,v)=>v>.66||h<.47?shade:fur);
    }
    body(1,[[15,13,0,0],[25,13.4,0,-1],[32,15,.7,-1],[40,16.4,1.8,-2],[47,16,1.9,-2],[51,13,1.8,-2],[54,6,1,-2]],
      (y,x,z,h,v)=>{
        if(z>0 && y<37-Math.abs(x)*.65 && Math.abs(x)<10)return chest;
        if(h<.45||v>.76||y>50||y<25)return shade;
        return fur;
      });
    for(const side of [-1,1]){
      oval(3,side*8,53,6,4.7,1.9,6,(x,z,h)=>h<.5||z>4&&Math.round(x)%3===0?shade:fur);
      // Forelegs bend inward as they settle against the chest.
      const a=side<0?left:right;
      for(let k=0;k<=18;k++){
        const t=k/18,curve=2.1*Math.sin(Math.PI*t), reach=13*Math.sin(a)*t;
        const x=side*(10+reach+curve), y=28+13*Math.cos(a)*t;
        const z=5.6+7.6*t-4*Math.sin(a)*t;
        oval(4,x,y,z,3.1-t*.8,3.8-t*1.7,3.1,(u,d,h,v)=>t>.88&&h<.8||v>.77?shade:fur);
      }
      oval(5,side*14,8,.4,2.5,2.2,2.6,(u,d)=>d>1.7?shade:fur);
    }
    body(6,[[0,6,0,0],[1,9,0,0],[3,12,0,0],[6,14.4,0,0],[9,15.2,0,0],[15,15.1,0,0],[18,14,0,0],[22,10,0,0],[24,6,0,0],[25,2,0,0]],
      (y,x,z,h,v)=>{
        const cheek=Math.abs(x);
        if(z>0&&y>=Math.round(12.6+3.4*Math.exp(-((cheek-8)**2)/6)+.65*Math.cos(cheek*.5)))return cream;
        if(z>0&&y>=11&&cheek<4)return chest;
        return v>.8||y>20?shade:fur;
      });
    for(const a of [-1,1]){
      oval(6,a*2.5,16.7,12,4,3.5,3,cream);
      oval(6,a*7,10.5,11.8,1.7,2.25,1.3,eye);
      oval(6,a*7-.4,10,13.2,.61,.61,.55,glint);
      // Fine round spectacle rims with a straight bridge and folding temples.
      for(let j=-5;j<=5;j++){
        const half=[5,5,5,4,3,2][Math.abs(j)];
        const inside=[4,4,4,3,2,-1][Math.abs(j)];
        for(let k=-half;k<=half;k++){
          if(Math.abs(k)<=inside)continue;
          slice(6,a*7+k,10+j,14,.64,.8,j===-4&&k===-3?0x72514b:rim);
        }
      }
      for(let t=0;t<=16;t++)slice(6,a*(15-3*t/16),10,14*t/16,.74,.84,rim);
      for(let x=1;x<=4;x++)slice(6,x*a,x===4?17:x===1?17:18,15.2,.6,.61,line);
    }
    slice(6,0,10,14,2.5,.75,rim);
    for(let y=13;y<=17;y++)slice(6,0,y,15.7,[2.5,3,2,1,.55][y-13],1.3,(x,z)=>y===13?shade:nose);
    // Ink only the outer contour and the seams that separate limbs from the body.
    for(let i=width;i<parts.length-width;i++){
      for(const n of [i-1,i+1,i-width,i+width]){
        if(!parts[n]||parts[i]===parts[n])continue;
        if(!parts[i]||(parts[n]===4&&parts[i]===1&&i/width>38)||
           (parts[i]===2&&parts[n]!==2)||(parts[i]===1&&parts[n]===3)){
          paint(i,line);break;
        }
      }
    }
    return pixels;
  }
  // Angle, left and right shoulders (radians), tail sweep, tip height, hop, hold (ms).
  // Each pose is an actual 3D render. The gaps between poses stay unfilled.
  const poses=[
    [0,-.31,-.31,0,6,0,90],
    [-12,-.5,.1,.5,3,-4,95],
    [8,.35,1.9,.7,4,4,80],
    [34,1.1,2.45,.48,8,12,80],
    [65,1.6,2.1,.1,12,16,80],
    [100,2,1.3,-.23,14,20,80],
    [140,2.45,.85,-.5,10,20,75],
    [180,2.2,1.7,-.33,6,20,85],
    [220,1.6,2.35,.5,4,16,80],
    [263,.65,2.12,1,7,12,80],
    [298,.3,1.65,1.2,12,8,80],
    [333,1.6,.52,.72,11,4,80],
    [364,2.1,.22,.22,9,-4,105],
    [360,1.35,-.31,-.23,5,0,90],
    [360,2.35,-.31,.05,7,0,130],
    [360,.45,-.31,.02,6,0,80]
  ];
  const frames=[];
  function draw(i){
    const [deg,l,r,sweep,lift,hop]=poses[i];
    frames[i]??=render(-.06-deg*Math.PI/180,l,r,sweep,lift);
    ctx.putImageData(frames[i],0,0);
    button.style.setProperty('--hop',-hop+'px');
  }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let timer;
  function rest(){
    clearTimeout(timer);
    timer=undefined;
    draw(0);
    button.classList.remove('turning');
  }
  function spin(){
    if(timer)return;
    if(reduce.matches){
      draw(14);
      timer=setTimeout(rest,420);
      return;
    }
    button.classList.add('turning');
    let i=1;
    function next(){
      if(i===poses.length){rest();return}
      draw(i);
      timer=setTimeout(next,poses[i++][6]);
    }
    next();
  }
  draw(0);
  reduce.addEventListener('change',rest);
  button.addEventListener('click',spin);
})();
