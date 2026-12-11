const acts=[["2-Dimensional Arrays","arrays-2d"],["3-Dimensional Arrays","arrays-3d"],["Methods","methods"]];
document.getElementById("grid").innerHTML=acts.map((a,i)=>
 `<a class="card" href="activities/${a[1]}/"><span class="num">0${i+1}</span><h3>${a[0]}</h3><small>View project &rarr;</small></a>`).join("");
document.getElementById("yr").textContent=new Date().getFullYear();

// hero: typed Java method, then its "output"
const src=`<span class="k">public static</span> String whoAmI() {
    String name = <span class="s">"Krisser John Bondoc"</span>;
    String course = <span class="s">"BSIT, NU Clark"</span>;
    <span class="k">return</span> name + <span class="s">" | "</span> + course;
}`;
const code=document.getElementById("code"),out=document.getElementById("out");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
function finish(){out.textContent="> Krisser John Bondoc | BSIT, NU Clark";out.classList.add("show")}
if(still){code.innerHTML=src;finish()}else{
  let i=0;setTimeout(function t(){
    if(i>=src.length)return finish();
    if(src[i]==="<"){i=src.indexOf(">",i)+1;}else i++;
    code.innerHTML=src.slice(0,i);setTimeout(t,28);
  },2900);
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


document.getElementById("intro").addEventListener("click",e=>e.currentTarget.classList.add("skip"));
