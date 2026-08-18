const $=s=>document.querySelector(s);
const quotes=["Small progress is still progress.","Consistency beats intensity.","Focus on the next step.","Your future self will thank you.","One focused hour can change your day.","75+ is built one session at a time."];
function tick(){let d=new Date();$("#clock").textContent=d.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});$("#date").textContent=d.toLocaleDateString([], {weekday:"long",year:"numeric",month:"long",day:"numeric"});$("#greeting").textContent=d.getHours()<12?"Good morning":d.getHours()<18?"Good afternoon":"Good evening"}setInterval(tick,1000);tick();$("#quote").textContent="“"+quotes[new Date().getDate()%quotes.length]+"”";

const links=[["Google","https://google.com","G"],["YouTube","https://youtube.com","▶"],["GitHub","https://github.com","GH"],["ChatGPT","https://chatgpt.com","AI"],["Gmail","https://mail.google.com","✉"],["Drive","https://drive.google.com","D"],["LinkedIn","https://linkedin.com","in"],["VS Code","https://vscode.dev","⌘"],["Canva","https://canva.com","C"],["Notion","https://notion.so","N"],["LeetCode","https://leetcode.com","LC"],["Spotify","https://open.spotify.com","♫"]];
function renderLinks(){$("#launch").innerHTML=links.map(x=>`<a href="${x[1]}" target="_blank"><b>${x[2]}</b><br>${x[0]}</a>`).join("")}renderLinks();

$("#searchForm").onsubmit=e=>{e.preventDefault();let q=$("#searchInput").value.trim();if(!q)return;if(/^(https?:\/\/)/i.test(q)||(/^[\w-]+\.[\w]/.test(q)&&!q.includes(" ")))location.href=q.startsWith("http")?q:"https://"+q;else{let b={google:"https://www.google.com/search?q=",youtube:"https://www.youtube.com/results?search_query=",github:"https://github.com/search?q="}[$("#engine").value];location.href=b+encodeURIComponent(q)}};

function buildCalendar(){let d=new Date(),y=d.getFullYear(),m=d.getMonth(),first=new Date(y,m,1).getDay(),last=new Date(y,m+1,0).getDate();$("#month").textContent=d.toLocaleDateString([],{month:"short",year:"numeric"});let h=["S","M","T","W","T","F","S"].map(x=>`<b>${x}</b>`).join("");let cells="";for(let i=0;i<first;i++)cells+="<span></span>";for(let n=1;n<=last;n++)cells+=`<span class="${n===d.getDate()?"today":""}">${n}</span>`;$("#calendar").innerHTML=h+cells}buildCalendar();

let subjects=JSON.parse(localStorage.getItem("subjects")||'{"Programming":80,"DSA":75,"Maths":70,"TOC":85,"COA":80,"OS":60,"DBMS":50,"CN":40,"DMS":35,"Digital Logic":30,"Compiler":75,"Aptitude":45}');
function renderSubjects(){$("#subjects").innerHTML=Object.entries(subjects).map(([n,p])=>`<div class="sub"><div class="row"><span>${n}</span><b>${p}%</b></div><div class="track"><i style="width:${p}%"></i></div></div>`).join("");localStorage.setItem("subjects",JSON.stringify(subjects))}renderSubjects();

let gate=JSON.parse(localStorage.getItem("gate")||'{"p":0,"h":0,"q":0}');
function gateRender(){let exam=new Date("2027-02-06"),days=Math.max(0,Math.ceil((exam-Date.now())/86400000));$("#gatePct").textContent=gate.p+"%";$("#gateBar").style.width=gate.p+"%";$("#hours").textContent=gate.h;$("#pyqs").textContent=gate.q;$("#days").textContent=days;localStorage.setItem("gate",JSON.stringify(gate))}gateRender();
$("#gateEdit").onclick=()=>{$("#pIn").value=gate.p;$("#hIn").value=gate.h;$("#qIn").value=gate.q;$("#gateModal").classList.remove("hidden")};
$("#saveGate").onclick=()=>{gate={p:Math.max(0,Math.min(100,+$("#pIn").value||0)),h:Math.max(0,+$("#hIn").value||0),q:Math.max(0,+$("#qIn").value||0)};gateRender();$("#gateModal").classList.add("hidden")};

let tasks=JSON.parse(localStorage.getItem("tasks")||"[]");function safe(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}function taskRender(){$("#tasks").innerHTML=tasks.map((t,i)=>`<li class="${t.done?"done":""}"><input type="checkbox" ${t.done?"checked":""} onchange="toggleTask(${i})"><span>${safe(t.text)}</span><button onclick="removeTask(${i})">×</button></li>`).join("");$("#taskCount").textContent=tasks.filter(x=>x.done).length+"/"+tasks.length;localStorage.setItem("tasks",JSON.stringify(tasks))}window.toggleTask=i=>{tasks[i].done=!tasks[i].done;taskRender();if(tasks[i].done)streakUpdate()};window.removeTask=i=>{tasks.splice(i,1);taskRender()};$("#taskForm").onsubmit=e=>{e.preventDefault();let v=$("#taskInput").value.trim();if(v){tasks.push({text:v,done:false});$("#taskInput").value="";taskRender()}};taskRender();

let seconds=1500,running=false,interval;function timerDraw(){let m=String(Math.floor(seconds/60)).padStart(2,"0"),s=String(seconds%60).padStart(2,"0");$("#timer").textContent=m+":"+s;$("#start").textContent=running?"Pause":"Start"}$("#start").onclick=()=>{running=!running;if(running)interval=setInterval(()=>{if(seconds){seconds--;timerDraw()}else{running=false;clearInterval(interval);alert("Focus session complete!");streakUpdate();timerDraw()}},1000);else clearInterval(interval);timerDraw()};$("#reset").onclick=()=>{running=false;clearInterval(interval);seconds=1500;timerDraw()};timerDraw();

function streakUpdate(){let today=new Date().toISOString().slice(0,10),s=JSON.parse(localStorage.getItem("streak")||'{"n":0,"last":""}');if(s.last!==today){let yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);s.n=s.last===yesterday?s.n+1:1;s.last=today;localStorage.setItem("streak",JSON.stringify(s))}$("#streak").textContent=s.n}streakUpdate();

$("#themeBtn").onclick=()=>{document.body.classList.toggle("light");localStorage.setItem("theme",document.body.classList.contains("light")?"light":"dark")};if(localStorage.getItem("theme")==="light")document.body.classList.add("light");

$("#network").textContent=navigator.onLine?"Online":"Offline";$("#screen").textContent=screen.width+"×"+screen.height;addEventListener("online",()=>$("#network").textContent="Online");addEventListener("offline",()=>$("#network").textContent="Offline");if(navigator.getBattery)navigator.getBattery().then(b=>{let u=()=>$("#battery").textContent=Math.round(b.level*100)+"%"+(b.charging?" ⚡":"");u();b.onlevelchange=u;b.onchargingchange=u});else $("#battery").textContent="Unavailable";$("#year").textContent=new Date().getFullYear();

$("#weatherBtn").onclick=()=>{if(!navigator.geolocation){$("#weatherText").textContent="Geolocation unavailable";return}$("#weatherText").textContent="Loading...";navigator.geolocation.getCurrentPosition(async p=>{try{let r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.coords.latitude}&longitude=${p.coords.longitude}&current=temperature_2m,weather_code&timezone=auto`),d=await r.json();$("#temp").textContent=Math.round(d.current.temperature_2m)+"°C";let map={0:"☀️",1:"🌤️",2:"⛅",3:"☁️",45:"🌫️",48:"🌫️",51:"🌦️",61:"🌧️",71:"🌨️",80:"🌦️",95:"⛈️"};$("#weatherIcon").textContent=map[d.current.weather_code]||"🌤️";$("#weatherText").textContent="Current local weather"}catch{$("#weatherText").textContent="Weather unavailable"}},()=>$("#weatherText").textContent="Location permission denied")};

document.querySelectorAll("[data-close]").forEach(x=>x.onclick=()=>x.closest(".modal").classList.add("hidden"));
$("#wallBtn").onclick=()=>$("#wallModal").classList.remove("hidden");
$("#wallInput").onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{document.body.style.backgroundImage=`url("${r.result}")`;document.body.classList.add("custom");localStorage.setItem("wallpaper",r.result)};r.readAsDataURL(f)};
$("#clearWall").onclick=()=>{document.body.style.backgroundImage="";document.body.classList.remove("custom");localStorage.removeItem("wallpaper")};
let wall=localStorage.getItem("wallpaper");if(wall){document.body.style.backgroundImage=`url("${wall}")`;document.body.classList.add("custom")}

const c=$("#stars"),ctx=c.getContext("2d");let pts=[];function resize(){c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;pts=Array.from({length:Math.min(130,innerWidth/8)},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*1.5+0.2,v:Math.random()*.25+.05}))}function animate(){ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle="rgba(255,255,255,.65)";pts.forEach(p=>{p.y+=p.v;if(p.y>c.height)p.y=0;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()});requestAnimationFrame(animate)}addEventListener("resize",resize);resize();animate();

// V3 micro-interactions
document.querySelectorAll(".card").forEach(card=>{
  card.addEventListener("pointermove",e=>{
    const r=card.getBoundingClientRect();
    card.style.setProperty("--mx",`${((e.clientX-r.left)/r.width)*100}%`);
    card.style.setProperty("--my",`${((e.clientY-r.top)/r.height)*100}%`);
  });
  card.addEventListener("pointerleave",()=>{card.style.setProperty("--mx","50%");card.style.setProperty("--my","0%")});
});
document.querySelectorAll(".launch a").forEach((a,i)=>{
  a.style.animationDelay=(i*35)+"ms";
});
