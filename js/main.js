const acts=[
["Grade Computation","methods","getAverage, getRemarks and getEquiv working together to grade a student.","methods"],
["Space Expedition Supplies","methods","A method with no parameters and no return that computes food and oxygen.","methods"],
["Production Yield Tracker","methods","Return-value methods with a shared Scanner and Math.max.","methods"],
["Compound Savings Planner","methods","A void method with four parameters using Math.pow.","methods"],
["Highest Temperature","methods","Finding the highest of three readings, with ties handled.","methods"],
["Parcel Weights","arrays","Loop through an array to find the heaviest parcel.","arrays"],
["Price Tracker","arrays","Average price, highest price and the day it happened.","arrays"],
["Equilibrium Index","arrays","Prefix and suffix sums to balance the left and right sides.","arrays"],
["Crop Yield Varieties","2D arrays","Column-wise sums to find the best crop variety.","arrays-2d"],
["Aisle Totals","2D arrays","Warehouse shelf grid with a total for each aisle.","arrays-2d"],
["Station Temperature Data","2D arrays","Lowest temperature per station and the day it occurred.","arrays-2d"],
["Combined Sales Analyst","2D arrays","Adding two grids and counting cells over a threshold.","arrays-2d"],
["Student Grade Management","3D arrays","Midterm lab: sections, students and subjects with averages.","arrays-3d"]];
const topics=["All",...new Set(acts.map(a=>a[1]))];
const grid=document.getElementById("grid"),fl=document.querySelector(".filters");
function show(t){
  fl.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.textContent===t));
  grid.innerHTML=acts.filter(a=>t==="All"||a[1]===t).map(a=>
   `<a class="card" href="activities/${a[3]}/"><h3>${a[0]}</h3><p>${a[2]}</p><small>${a[1]}</small></a>`).join("");
}
topics.forEach(t=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>show(t);fl.append(b)});
show("All");
document.getElementById("yr").textContent=new Date().getFullYear();

// hero: typed Java method, then its "output"
const src=`<span class="k">public static</span> String whoAmI() {
    String name = <span class="s">"Krisser John"</span>;
    String course = <span class="s">"BSIT, 1st year"</span>;
    <span class="k">return</span> name + <span class="s">" | "</span> + course;
}`;
const code=document.getElementById("code"),out=document.getElementById("out");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
function finish(){out.textContent="> Krisser John | BSIT, 1st year";out.classList.add("show")}
if(still){code.innerHTML=src;finish()}else{
  let i=0;(function t(){
    if(i>=src.length)return finish();
    if(src[i]==="<"){i=src.indexOf(">",i)+1;}else i++;
    code.innerHTML=src.slice(0,i);setTimeout(t,28);
  })();
}

// count-up stats and journey path fill, triggered once visible
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;io.unobserve(e.target);
  const el=e.target;
  if(el.dataset.n){const n=+el.dataset.n;let c=0;const s=setInterval(()=>{el.textContent=++c;if(c>=n)clearInterval(s)},still?0:90)}
  else{el.classList.add("on");const li=[...document.querySelectorAll(".path li")];
    document.querySelector(".path").style.setProperty("--fill",(li.indexOf(el)+1)/li.length*100+"%")}
}),{threshold:.6});
document.querySelectorAll("[data-n],.path li").forEach(e=>io.observe(e));

// ocean background: waves drift on their own, slide sideways as you scroll, and the water rises toward the bottom of the page
(function(){
  const cols=["#BFD9FF","#9CC7FF","#6FA8F5","#4A8DEB"],ops=[.45,.4,.32,.28],wd=[1500,1100,1900,800],dir=[1,-1,1,-1],drift=[14,22,9,30];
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
    if(!still)requestAnimationFrame(f);
  }
  f(t0);
})();
