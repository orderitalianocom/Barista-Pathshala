// Dark / light mode toggle. Dark is the default; the choice is remembered in this browser.
(()=>{
 const root=document.documentElement,L='html[data-theme="light"]';
 const style=document.createElement("style");
 style.textContent=`
.theme-btn{width:46px;height:46px;margin-left:20px;border-radius:50%;background:var(--panel);border:1px solid var(--line);display:grid;place-items:center;font-size:20px;cursor:pointer}
@media(max-width:800px){.theme-btn{position:fixed;top:12px;right:70px;z-index:30;margin:0;box-shadow:0 6px 20px #0004}}
${L}{--bg:#faf8fc;--panel:#ffffff;--panel2:#f4f1fa;--purple2:#5a36d6;--pink:#d91e63;--text:#19151f;--muted:#5f5a69;--line:#e2dcea;color-scheme:light}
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

 let theme="dark";
 try{if(localStorage.getItem("theme")==="light")theme="light"}catch(e){}
 let btn;
 const apply=()=>{
  root.dataset.theme=theme;
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=theme==="light"?"#faf8fc":"#070609";
  if(btn){
   btn.textContent=theme==="light"?"☀️":"🌙";
   btn.setAttribute("aria-label",theme==="light"?"Switch to dark mode":"Switch to light mode");
  }
 };
 apply();

 document.addEventListener("DOMContentLoaded",()=>{
  const menu=document.getElementById("menuBtn");
  if(!menu)return;
  btn=document.createElement("button");
  btn.type="button";btn.className="theme-btn";
  btn.addEventListener("click",()=>{
   theme=theme==="dark"?"light":"dark";
   try{localStorage.setItem("theme",theme)}catch(e){}
   apply();
  });
  menu.before(btn);
  apply();
 });
})();
