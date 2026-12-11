// ocean background: waves drift on their own, slide sideways as you scroll, and the water rises toward the bottom of the page
(function(){
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cols=["#B86E34","#27457A","#1D3A6B","#142B54"],ops=[.3,.45,.4,.35],wd=[1500,1100,1900,800],dir=[1,-1,1,-1],drift=[14,22,9,30];
  const box=document.createElement("div");box.className="ocean";box.setAttribute("aria-hidden","true");
  const ls=cols.map((c,i)=>{
    const d=document.createElement("div");d.className="wv";
    const svg=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 200' preserveAspectRatio='none'><path d='M0 100Q300 20 600 100T1200 100V200H0Z' fill='${c}'/></svg>`;
    d.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    d.style.backgroundSize=wd[i]+"px 100%";d.style.opacity=ops[i];box.append(d);return d;
  });
  document.body.prepend(box);
  let cur=0;const t0=performance.now();
  function f(now){
    const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
    cur+=(scrollY-cur)*.08;                       // eased scroll for a fluid feel
    const p=Math.min(1,cur/max),s=(now-t0)/1000;
    ls.forEach((d,i)=>{
      d.style.backgroundPositionX=dir[i]*(cur*(.35+i*.18)+s*drift[i])+"px";
      d.style.transform=`translateY(${(1-p)*18+i*3+Math.sin(s*.8+i)*1.2}vh)`;
    });
    if(!reduce)requestAnimationFrame(f);
  }
  f(t0);
})();

