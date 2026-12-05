const acts=[
["2-Dimensional Arrays","Aisle Totals, Crop Yield, Station Temperatures and Combined Sales: nested loops, row and column sums.","arrays-2d"],
["3-Dimensional Arrays","Midterm Lab: a student grade system for 2 sections, 3 students and 3 subjects, with student and section averages.","arrays-3d"],
["Methods","Grade computation, savings planner and supply calculators using parameters and return values.","methods"],
["Recursion","Practice with base cases and recursive calls, such as factorial and sum.","recursion"]];
document.getElementById("grid").innerHTML=acts.map((a,i)=>
 `<a class="card" href="activities/${a[2]}/"><span class="num">0${i+1}</span><h3>${a[0]}</h3><p>${a[1]}</p><small>Open folder &rarr;</small></a>`).join("");
document.getElementById("yr").textContent=new Date().getFullYear();

// hero: typed Java method, then its "output"
const src=`<span class="k">public static</span> String whoAmI() {
    String name = <span class="s">"Krisser John"</span>;
    String course = <span class="s">"BSIT, NU Clark"</span>;
    <span class="k">return</span> name + <span class="s">" | "</span> + course;
}`;
const code=document.getElementById("code"),out=document.getElementById("out");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
function finish(){out.textContent="> Krisser John | BSIT, NU Clark";out.classList.add("show")}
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
