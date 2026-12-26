
function go(id){document.querySelectorAll('section').forEach(s=>s.hidden=s.id!==id);scrollTo(0,0);let h=document.querySelector('#'+id+' :is(h1,h2)');h.tabIndex=-1;h.focus({preventScroll:true});if(id==='letter')for(let n=0;n<24;n++){let i=document.createElement('i');i.textContent=n%2?'♥':'✦';i.setAttribute('aria-hidden','true');i.style.left=Math.random()*94+'vw';i.style.animationDelay=Math.random()+'s';document.body.append(i);setTimeout(()=>i.remove(),4000)}}

const colors = {
  blue: ['#94ccff','#e0efff'],
  purple: ['#b79bf7','#f0e7ff'],
  pink: ['#ff98be','#ffebf2'],
  orange: ['#ffac65','#fff0df'],
  green: ['#91d693','#e4f7dc']
};
const palette = document.querySelector('.colors');
for(const [name,[accent,paper]] of Object.entries(colors)){
  const btn=document.createElement('button');
  btn.setAttribute('aria-label',name+' theme');
  btn.title=name;
  btn.style.background=accent;
  btn.onclick=()=>{
    document.documentElement.style.setProperty('--accent',accent);
    document.documentElement.style.setProperty('--paper',paper);
    for(const b of palette.children) b.setAttribute('aria-pressed',String(b===btn));
    try{localStorage.setItem('madi-theme',name)}catch{}
  };
  btn.dataset.color=name;
  palette.append(btn);
}
let theme='blue';
try{theme=localStorage.getItem('madi-theme')||theme}catch{}
const choice=Array.from(palette.children).find(b=>b.dataset.color===theme);
(choice||palette.firstChild).click();
