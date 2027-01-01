// Dark / light mode toggle. Light is the default; the choice is remembered in this browser.
(()=>{
 const root=document.documentElement,L='html[data-theme="light"]';
 const style=document.createElement("style");
 style.textContent=`
main>section[id],#list>section[id]{scroll-margin-top:48px}
.theme-btn{width:46px;height:46px;margin-left:20px;border-radius:50%;background:var(--panel);border:1px solid var(--line);display:grid;place-items:center;font-size:20px;cursor:pointer}
.theme-btn.floating{position:fixed;top:12px;right:14px;z-index:30;margin:0;box-shadow:0 6px 20px #0004}
@media(max-width:800px){.theme-btn{position:fixed;top:12px;right:70px;z-index:30;margin:0;box-shadow:0 6px 20px #0004}}
${L}{--bg:#faf8fc;--panel:#ffffff;--panel2:#f4f1fa;--purple2:#5a36d6;--pink:#d91e63;--text:#19151f;--muted:#5f5a69;--line:#e2dcea;color-scheme:light}
${L} body{color:#2d2836}
${L} main>section,${L} #list>section{background:#fff}
${L} .formula{background:#f4f1fa}
${L} header{background:#faf8fce8}
${L} .nav-links a{color:#453f50}
${L} .nav-links a:hover{color:#19151f}
${L} .hero h1 span{background-image:linear-gradient(100deg,#19151f,var(--purple2),var(--pink))}
${L} .btn.primary{color:#fff}
${L} .module-num{color:#fff}
${L} .about-card,${L} .module,${L} .approach-copy,${L} .approach-card,${L} .stat{background:#fff}
${L} .chapter,${L} .topics li>a,${L} .topics li>span{color:#2d2836}
${L} .chapter:hover .chapter-name,${L} .chapter-item.open .chapter-name{color:#19151f}
${L} .chapter-item{border-color:var(--line)}
${L} .chapter-no,${L} .topics li>a,${L} .topics li>span{background:#f4f1fa;border-color:var(--line)}
${L} .chapter-no{color:var(--purple2)}
@media(max-width:800px){${L} header{background:none}${L} .menu-btn,${L} .nav-links{background:#fff}}
`;
 document.head.appendChild(style);

 // English titles with Bangla underneath, on every page. Order matters.
 ["js/bangla.js?v=1","js/titles.js?v=1"].forEach(src=>{
  const s=document.createElement("script");
  s.src=src;s.async=false;
  document.head.appendChild(s);
 });

 // Drop an added Bangla line when the page already shows the same one next to the heading.
 window.addEventListener("load",()=>{
  document.querySelectorAll(".bn-sub").forEach(s=>{
   const h=s.closest("h1,h2,h3");
   if(h&&[...h.parentElement.children].some(c=>c!==h&&c.textContent.trim()===s.textContent.trim()))s.remove();
  });
 });

 let theme="light",btn;
 const read=()=>{try{theme=localStorage.getItem("theme")==="dark"?"dark":"light"}catch(e){}};
 const apply=()=>{
  root.dataset.theme=theme;
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=theme==="light"?"#faf8fc":"#070609";
  if(btn){
   btn.textContent=theme==="light"?"☀️":"🌙";
   btn.setAttribute("aria-label",theme==="light"?"Switch to dark mode":"Switch to light mode");
  }
 };
 read();apply();
 // Pages restored with the back button pick up the latest choice.
 window.addEventListener("pageshow",()=>{read();apply()});

 // Topic links (#t1, #t2...) should open at the top of the card (number + photo),
 // so move an id that sits on a heading up to its section.
 document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("section>h2[id]").forEach(h=>{
   const card=h.parentElement;
   if(card.id)return;
   card.id=h.id;
   h.removeAttribute("id");
  });
  const nav=performance.getEntriesByType("navigation")[0];
  if(location.hash&&(!nav||nav.type==="navigate")){
   const target=document.getElementById(location.hash.slice(1));
   if(target)target.scrollIntoView({behavior:"instant"});
  }
 });

 document.addEventListener("DOMContentLoaded",()=>{
  const menu=document.getElementById("menuBtn");
  btn=document.createElement("button");
  btn.type="button";btn.className=menu?"theme-btn":"theme-btn floating";
  btn.addEventListener("click",()=>{
   theme=theme==="dark"?"light":"dark";
   try{localStorage.setItem("theme",theme)}catch(e){}
   apply();
  });
  if(menu)menu.before(btn);else document.body.appendChild(btn);
  apply();
 });
})();
