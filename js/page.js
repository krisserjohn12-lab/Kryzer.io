document.getElementById("yr").textContent=new Date().getFullYear();
document.querySelectorAll(".copy").forEach(b=>b.addEventListener("click",()=>{
  const t=b.closest(".codebox").querySelector("code").innerText;
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent="Copied"},()=>{b.textContent="Press Ctrl+C"});
  setTimeout(()=>b.textContent="Copy",1600);
}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
