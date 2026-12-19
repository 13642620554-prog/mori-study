const KEY="mori-study-v1";
const today=()=>new Date().toISOString().slice(0,10);
const initial={courses:[{id:1,name:"英语",exam:"2027-01-05",goal:"词汇、阅读、翻译、写作"},{id:2,name:"专业课",exam:"2027-01-08",goal:"理论知识、设计基础、重点章节"},{id:3,name:"公共课",exam:"2027-01-12",goal:"课堂笔记、知识点、考点"}],tasks:[{id:1,name:"背诵四级核心词汇",course:"英语",date:today(),mins:30,done:false},{id:2,name:"英语阅读理解训练",course:"英语",date:today(),mins:40,done:false},{id:3,name:"复习专业课第一章",course:"专业课",date:today(),mins:45,done:true},{id:4,name:"整理专业课课堂笔记",course:"专业课",date:today(),mins:30,done:false},{id:5,name:"公共课知识点复习",course:"公共课",date:today(),mins:30,done:false}],notes:[],focusCount:0,focusSeconds:0,timer:null};
let data=load(),filter="全部",timerInterval=null;
function load(){try{return {...structuredClone(initial),...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return structuredClone(initial)}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function id(){return Date.now()+Math.floor(Math.random()*1000)}
function el(id){return document.getElementById(id)}
function toast(s){let t=el("toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function days(date){return Math.ceil((new Date(date+"T00:00:00")-new Date(today()+"T00:00:00"))/86400000)}
function switchPage(p){document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id===p));document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("active",x.dataset.page===p));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-page]").forEach(b=>b.onclick=()=>switchPage(b.dataset.page));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>switchPage(b.dataset.go));
el("todayLabel").textContent=new Date().toLocaleDateString("zh-CN",{month:"long",day:"numeric",weekday:"short"});
function render(){
 const tasks=data.tasks,done=tasks.filter(t=>t.done).length,td=tasks.filter(t=>t.date===today()),tdone=td.filter(t=>t.done).length;
 el("todayDone").textContent=`${tdone}/${td.length}`;el("completion").textContent=(tasks.length?Math.round(done/tasks.length*100):0)+"%";
 el("countdowns").innerHTML=data.courses.map(c=>`<div class="course"><div class="course-top"><b>${esc(c.name)}</b><b style="color:#52785a">${days(c.exam)} 天</b></div><small class="muted">${esc(c.exam)} · ${esc(c.goal||"尚未设置目标")}</small></div>`).join("")||'<p class="muted">还没有课程，先添加一门吧。</p>';
 el("todayTasks").innerHTML=td.map(taskHTML).join("")||'<p class="muted">今天还没有安排任务。</p>';
 el("courseList").innerHTML=data.courses.map(c=>{let a=tasks.filter(t=>t.course===c.name),d=a.filter(t=>t.done).length,p=a.length?Math.round(d/a.length*100):0;return `<article class="card"><div class="course-top"><div><h3>${esc(c.name)}</h3><small class="muted">${esc(c.goal||"暂无复习目标")}</small></div><button class="delete" data-del-course="${c.id}">删除</button></div><div class="progress"><span style="width:${p}%"></span></div><div class="row"><small class="muted">考试：${esc(c.exam)} · 剩余 ${days(c.exam)} 天</small><small>${d}/${a.length} 完成</small></div></article>`}).join("");
 const selectOpts=data.courses.map(c=>`<option>${esc(c.name)}</option>`).join("");el("taskCourse").innerHTML=selectOpts;el("noteCourse").innerHTML=selectOpts;
 let visible=tasks.filter(t=>filter==="全部"||t.course===filter).sort((a,b)=>a.date.localeCompare(b.date));
 el("taskList").innerHTML=[...new Set(visible.map(t=>t.date))].map(date=>`<article class="card"><div class="row"><h3>${date}</h3><small class="muted">${visible.filter(t=>t.date===date&&t.done).length}/${visible.filter(t=>t.date===date).length} 完成</small></div>${visible.filter(t=>t.date===date).map(taskHTML).join("")}</article>`).join("")||'<article class="card muted">没有符合条件的任务。</article>';
 el("statTotal").textContent=tasks.length;el("statDone").textContent=done;el("statFocus").textContent=data.focusCount+" 次";el("focusCount").textContent=data.focusCount;
 el("subjectStats").innerHTML=data.courses.map(c=>{let a=tasks.filter(t=>t.course===c.name),d=a.filter(t=>t.done).length,p=a.length?Math.round(d/a.length*100):0;return `<div style="margin:14px 0"><div class="row"><b>${esc(c.name)}</b><small>${d}/${a.length} · ${p}%</small></div><div class="progress"><span style="width:${p}%"></span></div></div>`}).join("");
 el("noteList").innerHTML=data.notes.map(n=>`<article class="card"><div class="row"><h3>${esc(n.title)}</h3><button class="delete" data-del-note="${n.id}">删除</button></div><small class="muted">${esc(n.course)} · ${esc(n.date)}</small><p style="white-space:pre-wrap;font-size:13px;line-height:1.6">${esc(n.body)}</p></article>`).join("")||'<p class="muted">还没有笔记，记录第一个知识点吧。</p>';
 document.querySelectorAll("[data-check]").forEach(x=>x.onchange=()=>{let t=data.tasks.find(t=>t.id==x.dataset.check);if(t){t.done=x.checked;save()}});
 document.querySelectorAll("[data-delete-task]").forEach(x=>x.onclick=()=>{data.tasks=data.tasks.filter(t=>t.id!=x.dataset.deleteTask);save()});
 document.querySelectorAll("[data-del-course]").forEach(x=>x.onclick=()=>{let c=data.courses.find(c=>c.id==x.dataset.delCourse);if(c&&confirm(`删除课程“${c.name}”？关联任务不会删除。`)){data.courses=data.courses.filter(y=>y.id!==c.id);save()}});
 document.querySelectorAll("[data-del-note]").forEach(x=>x.onclick=()=>{data.notes=data.notes.filter(n=>n.id!=x.dataset.delNote);save()});
}
function taskHTML(t){return `<div class="task"><input type="checkbox" data-check="${t.id}" ${t.done?"checked":""} aria-label="完成任务"><div class="task-main"><b class="${t.done?"done":""}">${esc(t.name)}</b><small>${esc(t.course)} · ${t.mins} 分钟</small></div><button class="delete" data-delete-task="${t.id}" aria-label="删除任务">×</button></div>`}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("selected",x===b));render()});
el("addCourseOpen").onclick=()=>el("courseForm").classList.toggle("hidden");el("courseCancel").onclick=()=>el("courseForm").classList.add("hidden");
el("courseForm").onsubmit=e=>{e.preventDefault();data.courses.push({id:id(),name:el("courseName").value.trim(),exam:el("courseExam").value,goal:el("courseGoal").value.trim()});e.target.reset();e.target.classList.add("hidden");save();toast("课程已添加")};
el("addTaskOpen").onclick=()=>{el("taskForm").classList.toggle("hidden");el("taskDate").value=today()};
el("taskCancel").onclick=()=>el("taskForm").classList.add("hidden");
el("taskForm").onsubmit=e=>{e.preventDefault();data.tasks.push({id:id(),name:el("taskName").value.trim(),course:el("taskCourse").value,date:el("taskDate").value,mins:Number(el("taskMinutes").value),done:false});e.target.reset();el("taskDate").value=today();e.target.classList.add("hidden");save();toast("任务已添加")};
el("noteForm").onsubmit=e=>{e.preventDefault();data.notes.unshift({id:id(),title:el("noteTitle").value.trim(),course:el("noteCourse").value,body:el("noteBody").value.trim(),date:today()});e.target.reset();save();toast("笔记已保存")};
let duration=25*60,remaining=duration;
function showTimer(){el("timerDisplay").textContent=`${String(Math.floor(remaining/60)).padStart(2,"0")}:${String(remaining%60).padStart(2,"0")}`}
document.querySelectorAll("[data-duration]").forEach(b=>b.onclick=()=>{if(data.timer?.endAt)return;duration=Number(b.dataset.duration)*60;remaining=duration;document.querySelectorAll("[data-duration]").forEach(x=>x.classList.toggle("selected",x===b));showTimer()});
function stopTimer(completed=false){clearInterval(timerInterval);timerInterval=null;data.timer=null;if(completed){data.focusCount++;data.focusSeconds+=duration;toast("太棒了！本轮专注完成");}save();el("timerStart").textContent="开始专注";el("timerStatus").textContent=completed?"本轮完成，休息一下吧。":"计时已结束。"}
function tick(){if(!data.timer)return;remaining=Math.max(0,Math.ceil((data.timer.endAt-Date.now())/1000));showTimer();if(remaining<=0)stopTimer(true)}
el("timerStart").onclick=()=>{if(data.timer){clearInterval(timerInterval);data.timer=null;el("timerStart").textContent="继续专注";save();return}if(remaining<=0)remaining=duration;data.timer={endAt:Date.now()+remaining*1000,duration};el("timerStart").textContent="暂停";el("timerStatus").textContent="专注进行中，保持节奏。";save();timerInterval=setInterval(tick,500)};
el("timerReset").onclick=()=>{clearInterval(timerInterval);timerInterval=null;data.timer=null;remaining=duration;showTimer();el("timerStart").textContent="开始专注";el("timerStatus").textContent="给自己一段安静的学习时间。";save()};
if(data.timer){duration=data.timer.duration;tick();timerInterval=setInterval(tick,500)}showTimer();
el("exportData").onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mori-study-backup-"+today()+".json";a.click();URL.revokeObjectURL(a.href);toast("备份文件已导出")};
el("importData").onchange=async e=>{try{let f=e.target.files[0];if(!f)return;let x=JSON.parse(await f.text());if(!Array.isArray(x.courses)||!Array.isArray(x.tasks)||!Array.isArray(x.notes))throw Error();if(!confirm("导入将覆盖当前本机数据，确定继续吗？"))return;data={...structuredClone(initial),...x};save();toast("备份恢复成功")}catch{alert("文件格式不正确，无法导入")}e.target.value=""};
el("clearData").onclick=()=>{if(confirm("确定清空本机全部课程、任务和笔记吗？建议先导出备份。")){clearInterval(timerInterval);data=structuredClone(initial);save();toast("本机数据已清空")}};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
render();