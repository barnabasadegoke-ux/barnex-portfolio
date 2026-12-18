const themeButton=document.getElementById("themeToggle");
function setTheme(t){document.body.classList.toggle("light",t==="light");themeButton.textContent=t==="light"?"☾":"☼";document.querySelector('meta[name="theme-color"]').content=t==="light"?"#eae9e5":"#090909"}
setTheme(localStorage.getItem("barnex-theme")||"dark");
themeButton.addEventListener("click",()=>{const t=document.body.classList.contains("light")?"dark":"light";localStorage.setItem("barnex-theme",t);setTheme(t)});
const menuButton=document.getElementById("menuToggle"),mobile=document.getElementById("mobileMenu");
menuButton.addEventListener("click",()=>mobile.classList.toggle("open"));
mobile.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>mobile.classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const progress=document.getElementById("progress");
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%"});
document.getElementById("year").textContent=new Date().getFullYear();
const form=document.getElementById("contactForm");
if(form)form.addEventListener("submit",e=>{e.preventDefault();const n=document.getElementById("name").value.trim(),em=document.getElementById("email").value.trim(),m=document.getElementById("message").value.trim();const subject=encodeURIComponent("Portfolio enquiry from "+n),body=encodeURIComponent("Name: "+n+"\\nEmail: "+em+"\\n\\n"+m);location.href="mailto:your-email@example.com?subject="+subject+"&body="+body;document.getElementById("formNote").textContent="Opening your email application..."});
