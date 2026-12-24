const translations = {
 home:["Inicio","Home"],expertise:["Stack","Stack"],experience:["Experiencia","Experience"],education:["Educación","Education"],contact:["Contacto","Contact"],
 heroTag:["INGENIERÍA · LIDERAZGO · DOCENCIA","ENGINEERING · LEADERSHIP · EDUCATION"],
 intro:["Construyo experiencias web escalables y lidero equipos que convierten ideas complejas en software sólido. Más de una década creando, enseñando y conectando tecnología con personas.","I build scalable web experiences and lead teams that turn complex ideas into reliable software. Over a decade of building, teaching and connecting technology with people."],
 explore:["Explorar trayectoria","Explore experience"],write:["Escríbeme","Get in touch"],focus:["Full Stack · Liderazgo técnico","Full Stack · Technical Lead"],scroll:["Desliza para descubrir ↓","Scroll to discover ↓"],
 years:["Años en desarrollo","Years in development"],teaching:["Años enseñando","Years teaching"],websites:["Sitios corporativos","Corporate websites"],team:["Desarrolladores liderados","Developers led"],
 stackTitle:["Tecnología que domino","Technology toolkit"],stackDesc:["De la interfaz a la infraestructura, un repertorio construido en proyectos reales.","From interface to infrastructure, a toolkit built through real projects."],
 expTitle:["Trayectoria profesional","Professional experience"],expDesc:["Una línea de tiempo de ingeniería, liderazgo y formación.","A timeline of engineering, leadership and teaching."],
 all:["Todo","All"],development:["Desarrollo","Development"],teachingLabel:["Docencia","Teaching"],eduTitle:["Formación y certificaciones","Education & credentials"],
 languages:["Idiomas","Languages"],native:["Nativo","Native"],englishLevel:["Lectura, escucha, escritura y conversación","Reading, listening, writing and speaking"],portLevel:["Lectura, escucha, escritura y conversación","Reading, listening, writing and speaking"],
 contactTitle:["Construyamos algo juntos.","Let's build something together."],back:["Volver arriba ↑","Back to top ↑"]
};
let lang=0, filter="all";
try { lang=localStorage.getItem("portfolio-language")==="en"?1:0; } catch {}
const byId=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const chips=items=>items.map(t=>'<span class="chip">'+esc(t)+'</span>').join("");
function renderStack(){
 byId("stack-grid").innerHTML=stack.map(([name,tags],i)=>'<article class="stack-card"><div class="stack-index">'+String(i+1).padStart(2,"0")+' / STACK</div><h3>'+esc(name[lang])+'</h3><div class="chips">'+chips(tags)+'</div></article>').join("");
}
function renderExperience(){
 byId("timeline").innerHTML=experience.filter(e=>filter==="all"||e.type===filter).map((e,i)=>'<details class="entry" '+(i===0?'open':'')+'><summary><div class="entry-main"><div class="date">'+esc(e.date[lang])+'</div><h3>'+esc(e.role[lang])+'</h3><div class="company">'+esc(e.company)+'</div></div><span class="badge">'+(e.type==="dev"?(lang?"Development":"Desarrollo"):(lang?"Teaching":"Docencia"))+'</span></summary><div class="entry-body"><p>'+esc(e.desc[lang])+'</p><div class="chips">'+chips(e.tags)+'</div>'+(e.tools?'<p style="margin:12px 0 0">'+(lang?"Tools":"Herramientas")+' · '+esc(e.tools)+'</p>':'')+(e.url?'<p style="margin:12px 0 0"><a class="email" href="'+esc(e.url)+'" target="_blank" rel="noopener noreferrer">'+esc(e.url)+' ↗</a></p>':'')+'</div></details>').join("");
}
function renderEducation(){
 byId("education-grid").innerHTML=education.map(([name,school,date])=>'<article class="edu-card"><div class="date">'+esc(date[lang])+'</div><h3>'+esc(name[lang])+'</h3><p>'+esc(school)+'</p></article>').join("");
}
function applyLanguage(){
 document.documentElement.lang=lang?"en":"es";
 document.querySelectorAll("[data-i]").forEach(el=>{const t=translations[el.dataset.i];if(t)el.textContent=t[lang]});
 byId("language").textContent=lang?"ES":"EN";
 byId("language").setAttribute("aria-label",lang?"Cambiar a español":"Switch to English");
 renderStack();renderExperience();renderEducation();
}
byId("language").addEventListener("click",()=>{lang=1-lang;try{localStorage.setItem("portfolio-language",lang?"en":"es")}catch{} applyLanguage()});
byId("filters").addEventListener("click",e=>{
 const btn=e.target.closest("button[data-filter]");if(!btn)return;
 filter=btn.dataset.filter;
 document.querySelectorAll("[data-filter]").forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn))});
 renderExperience();
});
const menu=byId("menu"),nav=byId("nav");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
byId("year").textContent=new Date().getFullYear();
applyLanguage();

// Rotating projected latitude and longitude mesh.
const canvas=byId("sphere"),ctx=canvas.getContext("2d");
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
let w=0,h=0,angle=.3,tilt=-.22,mouseX=0,mouseY=0,frame=0,previous=0;
function resize(){
 const box=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
 w=box.width;h=box.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);draw();
}
const rows=22,cols=42,points=[];
for(let i=0;i<=rows;i++){
 const lat=-Math.PI/2+Math.PI*i/rows;
 for(let j=0;j<cols;j++){
  const lon=2*Math.PI*j/cols;
  const r=1+.035*Math.sin(5*lon+3*lat)*Math.cos(4*lat);
  points.push([r*Math.cos(lat)*Math.cos(lon),r*Math.sin(lat),r*Math.cos(lat)*Math.sin(lon)]);
 }
}
function draw(){
 if(!w||!h||!ctx)return;
 ctx.clearRect(0,0,w,h);
 const radius=Math.min(w,h)*.345,cx=w*.5,cy=h*.49;
 const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,radius*1.55);
 glow.addColorStop(0,"#174a8438");glow.addColorStop(.65,"#207ee21f");glow.addColorStop(1,"#0a122000");
 ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 const a=angle+mouseX*.35,b=tilt+mouseY*.25,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
 const p=points.map(([x,y,z])=>{
  const xx=x*ca+z*sa,zz=-x*sa+z*ca,yy=y*cb-zz*sb,z2=y*sb+zz*cb;
  const perspective=3.8/(3.8-z2);
  return [cx+xx*radius*perspective,cy+yy*radius*perspective,z2];
 });
 function line(i,j){
  const u=p[i],v=p[j],z=(u[2]+v[2])/2,alpha=.12+(z+1)*.23;
  ctx.strokeStyle='rgba('+(z>.4?'100,190,255':'53,133,245')+','+alpha+')';
  ctx.lineWidth=z>.4?1.05:.65;ctx.beginPath();ctx.moveTo(u[0],u[1]);ctx.lineTo(v[0],v[1]);ctx.stroke();
 }
 for(let i=0;i<=rows;i++)for(let j=0;j<cols;j++){
  const n=i*cols+j;line(n,i*cols+(j+1)%cols);
  if(i<rows)line(n,n+cols);
  if(i>2&&i<rows-2&&i%3===0&&j%3===0&&p[n][2]>0){
   ctx.fillStyle="#b8e5ff";ctx.shadowColor="#40aaff";ctx.shadowBlur=9;
   ctx.beginPath();ctx.arc(p[n][0],p[n][1],1.7,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  }
 }
}
function tick(t){
 if(!previous)previous=t;
 const dt=Math.min(t-previous,50);previous=t;
 if(!document.hidden&&!reduced.matches){angle+=dt*.00019;draw()}
 frame=requestAnimationFrame(tick);
}
new ResizeObserver(resize).observe(canvas);
byId("visual").addEventListener("pointermove",e=>{const r=canvas.getBoundingClientRect();mouseX=(e.clientX-r.left)/r.width*2-1;mouseY=(e.clientY-r.top)/r.height*2-1;if(reduced.matches)draw()});
byId("visual").addEventListener("pointerleave",()=>{mouseX=0;mouseY=0;if(reduced.matches)draw()});
document.addEventListener("visibilitychange",()=>{previous=0});
resize();frame=requestAnimationFrame(tick);
