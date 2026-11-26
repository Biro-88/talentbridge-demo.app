const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let LS;try{localStorage.setItem("tb_t","1");LS=localStorage}catch{LS={getItem:()=>null,setItem(){},removeItem(){}}}
const demoJobs = [
 {id:1,title:"Digital Operations Assistant",org:"BridgeWorks Initiative",logo:"BW",category:"Operations",type:"Full-time",location:"Nairobi · Hybrid",match:96,tags:["Administration","Digital tools","Coordination"],desc:"Support daily operations, coordinate digital workflows and help a growing social-impact team deliver projects.",details:"This sample role demonstrates how a skills-based opportunity listing can communicate responsibilities and relevant experience. A real listing would include a verified employer, contract details, compensation, eligibility criteria and application contact."},
 {id:2,title:"Junior Web Developer",org:"Open Path Labs",logo:"OP",category:"Technology",type:"Remote",location:"Remote · East Africa",match:91,tags:["HTML & CSS","JavaScript","Problem solving"],desc:"Contribute to accessible web experiences while learning from an experienced product team.",details:"A sample remote role for candidates with foundational frontend development skills. Before applying to a real remote role, confirm location eligibility, payment arrangements, contract terms and any work authorization requirements."},
 {id:3,title:"Community Programme Fellow",org:"Future Communities Network",logo:"FC",category:"Community",type:"Fellowship",location:"Nairobi · On-site",match:88,tags:["Community engagement","Reporting","Communication"],desc:"Help coordinate community activities, document outcomes and support local partnerships.",details:"This illustrative fellowship highlights the value of local experience and structured pathways into work. Real fellowship opportunities should clearly state duration, stipend, supervision and selection criteria."},
 {id:4,title:"Graphic Design Intern",org:"Creative Bridge Studio",logo:"CB",category:"Design",type:"Internship",location:"Nairobi · Hybrid",match:84,tags:["Figma","Visual design","Portfolio"],desc:"Create visual assets for digital campaigns and build a portfolio with feedback from designers.",details:"A sample internship designed to show how practical portfolios can complement formal qualifications. A real employer should provide clear learning objectives, supervision and fair conditions."},
 {id:5,title:"Customer Support Associate",org:"Inclusive Digital Services",logo:"ID",category:"Operations",type:"Full-time",location:"Nairobi · Hybrid",match:82,tags:["Customer service","English","Documentation"],desc:"Help customers resolve issues and make digital services easier to use.",details:"A demonstration listing for a customer-facing position. Candidates should be able to review the employer, work schedule, compensation, contract and required language skills before applying."},
 {id:6,title:"Digital Skills Peer Mentor",org:"Skills for Tomorrow",logo:"ST",category:"Technology",type:"Remote",location:"Remote · Flexible",match:79,tags:["Mentoring","Digital literacy","Facilitation"],desc:"Support learners as they build confidence with everyday digital tools and online work.",details:"This sample opportunity illustrates peer-to-peer learning and community-based experience. It is not a real vacancy or a confirmed paid position."}
];
const mentors=[
 {name:"Nadia K.",role:"Product Designer",org:"Digital product teams",initials:"NK",focus:["Portfolio reviews","Career planning"],bio:"Supports early-career designers to communicate their strengths and build practical portfolios."},
 {name:"David O.",role:"Software Engineer",org:"Technology sector",initials:"DO",focus:["Web development","Technical interviews"],bio:"Enjoys helping aspiring developers build projects, prepare for interviews and grow their networks."},
 {name:"Grace A.",role:"People & Culture Lead",org:"Social impact sector",initials:"GA",focus:["CV feedback","Workplace readiness"],bio:"Shares practical guidance on recruitment processes, workplace expectations and professional confidence."},
 {name:"Samir H.",role:"Operations Manager",org:"Programme delivery",initials:"SH",focus:["Operations","Project coordination"],bio:"Helps professionals translate coordination and administrative experience into new opportunities."},
 {name:"Lydia M.",role:"Community Partnerships",org:"Community development",initials:"LM",focus:["Networking","Community work"],bio:"Supports people building local professional connections and exploring community-focused careers."},
 {name:"Peter W.",role:"Data Analyst",org:"Research & analytics",initials:"PW",focus:["Data skills","Learning paths"],bio:"Offers advice on building analytical skills and presenting practical evidence of your work."}
];
const defaultSkills=[["Project coordination","Advanced"],["Digital communication","Advanced"],["Microsoft Office","Advanced"],["Customer support","Intermediate"],["Team collaboration","Advanced"],["Data entry","Advanced"],["Report writing","Intermediate"],["Basic HTML & CSS","Beginner"]];
const readinessTasks=[
 ["Understand your current work authorization","Check your individual status and conditions using official guidance or a qualified adviser."],
 ["Prepare identity and qualification records","Keep important documents secure and share them only when necessary and with consent."],
 ["Review employer and contract information","Check the organization, role, responsibilities, contract terms and payment arrangements."],
 ["Explore banking and payment requirements","Ask regulated financial providers about their current eligibility and documentation requirements."],
 ["Know where to get trusted support","Identify official services, legal aid and worker-support organizations you can contact."]
];
const state={
 skills:JSON.parse(LS.getItem("tb_skills")||"null")||defaultSkills.map(x=>({name:x[0],level:x[1]})),
 evidence:JSON.parse(LS.getItem("tb_evidence")||"[]"),
 saved:JSON.parse(LS.getItem("tb_saved")||"[]"),
 applied:JSON.parse(LS.getItem("tb_applied")||"[]"),
 requested:JSON.parse(LS.getItem("tb_requested")||"[]"),
 readiness:JSON.parse(LS.getItem("tb_readiness")||"[false,false,false,false,false]"),
 profile:JSON.parse(LS.getItem("tb_profile")||"null")||{name:"Amara Mensah",headline:"Digital Operations Specialist",location:"Nairobi, Kenya",summary:"Organized and adaptable operations professional with 5 years of experience supporting digital projects, coordinating teams and improving administrative workflows."}
};
const KEYS=["skills","evidence","saved","applied","requested","readiness","profile","seen","size","courses"];
const rd=(k,d)=>{try{const v=LS.getItem("tb_"+k);return v==null?d:JSON.parse(v)}catch{return d}};
const courses=[
 {name:"Professional communication",tag:"CAREER FOUNDATIONS",art:"course-blue",icon:"▣",desc:"Build confidence in workplace communication, collaboration and interviews.",mods:["Introduce yourself clearly","Write professional messages","Prepare for an interview"]},
 {name:"Digital workplace essentials",tag:"DIGITAL SKILLS",art:"course-orange",icon:"⌘",desc:"Practice the digital tools and habits used in modern teams.",mods:["Email and calendars","Online meetings","Shared documents","Staying safe online"]},
 {name:"CV and portfolio workshop",tag:"CAREER GROWTH",art:"course-green",icon:"↗",desc:"Present your experience clearly and create a portfolio of practical work.",mods:["Structure your CV","Show results with examples"]}];
state.profile=Object.assign({languages:"English, French",years:5},state.profile);
state.seen=rd("seen",false);state.size=rd("size","normal");state.courses=rd("courses",null);
if(!Array.isArray(state.courses)||courses.some((c,i)=>!Array.isArray(state.courses[i])||state.courses[i].length!==c.mods.length))state.courses=courses.map(c=>c.mods.map(()=>false));
const persist=()=>{try{KEYS.forEach(k=>LS.setItem("tb_"+k,JSON.stringify(state[k])))}catch{}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const initials=n=>n.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase()||"?";
const shortName=n=>{const p=n.trim().split(/\s+/);return p.length>1?p[0]+" "+p[p.length-1][0]+".":p[0]};
const views=["overview","passport","credentials","readiness","opportunities","mentors","learning","impact"];
let toastTimer,curJob=null,ti=0,ip=null;
function toast(m){const el=$("#toast");el.textContent=m;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),3200)}
const pct=()=>{const p=state.profile;return Math.min(100,(p.name&&p.headline&&p.location?25:0)+(p.summary.length>40?15:0)+Math.min(5,state.skills.length)*4+(state.evidence.length?20:0)+(state.requested.length?10:0)+(state.readiness.filter(Boolean).length>=3?10:0))};
const steps=()=>[
 {done:state.skills.length>defaultSkills.length,t:"Add a skill of your own",d:"Include something you can do that is not listed yet.",v:"credentials"},
 {done:state.evidence.length>0,t:"Add evidence",d:"List a certificate or work sample (file name only).",v:"credentials"},
 {done:state.readiness.filter(Boolean).length>=3,t:"Work through the readiness checklist",d:"Tick at least 3 items as you complete them.",v:"readiness"},
 {done:state.saved.length>0,t:"Save a role you like",d:"Tap the heart on any opportunity.",v:"opportunities"},
 {done:state.requested.length>0,t:"Ask a mentor to connect",d:"Pick one mentor who fits your goals.",v:"mentors"}];
const tips={overview:["Start with “Getting started” on this page. Each step opens the right page.","Your progress updates by itself as you add skills, save roles and more.","Use the menu on the left (the ☰ button on phones) to move around."],passport:["Press “Edit profile” to change your name, headline and summary.","Skills you add on the Skills page appear here.","Use “Print / save PDF” to share your passport as a file."],credentials:["Press “Add a skill”, then type it or pick a quick suggestion.","Choose a file to list it as evidence. Only the file name is kept on this device.","Use Remove if you add something by mistake."],readiness:["Tick each item when you have done it. Your progress is saved.","Open the official links on the right for trusted information.","This is general guidance. It is not legal advice."],opportunities:["Type in the search box or use the filters to narrow the list.","Tap the heart to save a role. Tick “Saved only” to see just those.","Open “View details” to read more and record a demo application."],mentors:["Read each mentor’s focus areas and pick one that fits your goal.","Press “Request a connection”. Press it again to cancel.","These are sample mentors for the demo."],learning:["Press “Start” or “Continue” on a pathway.","Tick modules as you finish them. Progress shows on the Overview.","These are sample outlines for the demo."],impact:["This page explains how the platform supports the Sustainable Development Goals.","All figures are illustrative, not measured results."]};
const tour=[
 {t:"Welcome to TalentBridge",b:"TalentBridge helps you show your skills, prepare for work and find opportunities. This one-minute tour shows you where everything is."},
 {t:"1. Build your Talent Passport",b:"Your passport is a one-page profile. Edit your details, then print it or save it as a PDF to share.",v:"passport",l:"Open Talent Passport"},
 {t:"2. Add skills and evidence",b:"List what you can do and the files that support it. You decide what to add.",v:"credentials",l:"Open Skills & credentials"},
 {t:"3. Check work readiness",b:"A simple checklist and trusted links to help you prepare. It is guidance, not legal advice.",v:"readiness",l:"Open Work readiness"},
 {t:"4. Explore, connect and learn",b:"Search sample roles, ask a mentor to connect and follow learning pathways. Your progress shows on the Overview.",v:"opportunities",l:"Open opportunities"}];
function show(v){if(!views.includes(v))v="overview";$$(".view").forEach(x=>x.classList.toggle("active",x.id==="view-"+v));$$(".nav-link").forEach(b=>{const on=b.dataset.view===v;b.classList.toggle("active",on);on?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current")});const l=$(`.nav-link[data-view="${v}"]`).textContent.replace(/^\S+\s/,"").trim();$("#crumb").textContent=l;document.title=l+" · TalentBridge";menu(false);window.scrollTo(0,0);$("#main").focus({preventScroll:true});polish(v)}
const nav=v=>location.hash.slice(1)===v?show(v):(location.hash=v);
function menu(o){$("#sidebar").classList.toggle("open",o);$("#scrim").classList.toggle("show",o);$("#mobileMenu").setAttribute("aria-expanded",o)}
function renderProfile(){const p=state.profile,f=p.name.trim().split(/\s+/)[0],h=new Date().getHours(),v=pct();
 $$(".u-ini").forEach(e=>e.textContent=initials(p.name));$$(".u-short").forEach(e=>e.textContent=shortName(p.name));
 $("#pName").textContent=p.name;$("#pLine").textContent=p.headline+" · "+p.location;$("#pSummary").textContent=p.summary;$("#pLoc").textContent=p.location;$("#pLang").textContent=p.languages;$("#pYears").textContent=p.years+(+p.years===1?" year":" years");
 $("#greeting").textContent=(h<12?"Good morning":h<18?"Good afternoon":"Good evening")+", "+f;$("#todayLabel").textContent=new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).toUpperCase();
 $("#donut").style.background=`conic-gradient(#25a782 0 ${v}%,#e9f0ee ${v}% 100%)`;$("#passportScore").textContent=v+"%";
 $("#passportChecks").innerHTML=[["Personal details",p.name&&p.headline&&p.location],["Professional summary",p.summary.length>40],["At least 5 skills",state.skills.length>=5],["Evidence or work sample",state.evidence.length>0],["Mentor connection requested",state.requested.length>0]].map(([t,o])=>`<div class="checkline"><span class="${o?"check-ok":"check-pending"}">${o?"✓":"○"}</span> ${t}</div>`).join("")}
function renderStats(){const m=state.courses.flat(),lp=Math.round(m.filter(Boolean).length/m.length*100),v=pct();
 const c=(t,i,k,n,s,b)=>`<article class="stat-card"><div class="stat-top"><span>${t}</span><span class="stat-icon ${k}">${i}</span></div><strong>${n}</strong>${b==null?"":`<div class="progress-track"><span style="width:${b}%"></span></div>`}<small>${s}</small></article>`;
 $("#statsGrid").innerHTML=c("Profile completion","◈","purple",v+"%","Finish the steps below",v)+c("Skills documented","✧","blue",state.skills.length,"In your Talent Passport")+c("Roles saved","⌕","orange",state.saved.length,state.applied.length+" demo applications")+c("Learning progress","▧","green",lp+"%","Modules completed",lp)}
function renderSteps(){const s=steps(),n=s.filter(x=>x.done).length;
 $("#nextSteps").innerHTML=`<div class="panel-heading"><div><h3>Getting started</h3><p>${n===s.length?"All done. Keep exploring at your own pace.":"Do these in any order. Each opens the right page."}</p></div><span class="tiny-count">${n} OF ${s.length} DONE</span></div><div class="progress-track"><span style="width:${n/s.length*100}%"></span></div>`+s.map(x=>`<button class="task-row ${x.done?"done":""}" data-go="${x.v}"><span class="task-check">${x.done?"✓":""}</span><span><strong>${x.t}</strong><small>${x.d}</small></span><b>→</b></button>`).join("")+`<button class="outline-button full" type="button" data-act="tour" style="margin-top:14px">Take the quick tour</button>`}
function renderSkills(){$("#skillList").innerHTML=state.skills.map((s,i)=>`<div class="skill-row"><span class="skill-symbol">✧</span><div class="skill-info"><strong>${esc(s.name)}</strong><small>In your Talent Passport</small></div><span class="level-pill">${esc(s.level)}</span><button class="rm" type="button" data-rm="${i}" aria-label="Remove ${esc(s.name)}">Remove</button></div>`).join("")||`<p class="hint">No skills yet. Press “Add a skill”.</p>`;
 $("#skillTotal").textContent=state.skills.length+(state.skills.length===1?" SKILL":" SKILLS");$("#passportSkills").innerHTML=state.skills.map(s=>`<span class="chip">${esc(s.name)}</span>`).join("")}
function renderEvidence(){$("#evidenceList").innerHTML=state.evidence.map((f,i)=>`<div class="evidence-item"><span>▤</span><strong>${esc(f)}</strong><small>Not verified</small><button class="rm" type="button" data-rmev="${i}" aria-label="Remove ${esc(f)}">Remove</button></div>`).join("")||`<p class="hint">No evidence added yet.</p>`}
function renderReadiness(){const d=state.readiness.filter(Boolean).length,box=$("#readinessItems");$("#readinessCount").textContent=`${d} OF 5 DONE`;$("#readinessBar").style.width=d*20+"%";
 if(!box.children.length)box.innerHTML=readinessTasks.map((t,i)=>`<label class="readiness-item"><input type="checkbox" data-ready="${i}"><span><strong>${t[0]}</strong><small>${t[1]}</small></span></label>`).join("");$$("[data-ready]").forEach((c,i)=>c.checked=!!state.readiness[i])}
function jobCard(j){const s=state.saved.includes(j.id);return `<article class="job-card"><div class="job-top"><div class="org-logo">${j.logo}</div><div class="job-title-wrap"><h3>${j.title}</h3><small>${j.org}</small></div><button class="save-button ${s?"saved":""}" data-save="${j.id}" aria-pressed="${s}" aria-label="${s?"Remove from saved":"Save"}: ${j.title}">${s?"♥":"♡"}</button></div><div class="job-tags"><span>${j.type}</span><span>${j.category}</span><span>${j.location}</span>${state.applied.includes(j.id)?`<span class="badge-applied">Demo application recorded</span>`:""}</div><p class="job-description">${j.desc}</p><div class="job-bottom"><span class="match-score">${j.match}% sample match</span><button data-job="${j.id}">View details →</button></div></article>`}
function renderJobs(){const q=$("#jobSearch").value.toLowerCase().trim(),ty=$("#jobType").value,ca=$("#jobCategory").value,so=$("#savedOnly").checked;
 const f=demoJobs.filter(j=>(j.title+" "+j.org+" "+j.location+" "+j.tags.join(" ")).toLowerCase().includes(q)&&(ty==="all"||j.type===ty)&&(ca==="all"||j.category===ca)&&(!so||state.saved.includes(j.id))).sort((a,b)=>b.match-a.match);
 $("#jobResultCount").textContent=f.length+(f.length===1?" opportunity":" opportunities");
 $("#jobsGrid").innerHTML=f.map(jobCard).join("")||`<div class="empty-state">${so&&!state.saved.length?"You have not saved any roles yet. Tap the heart on a role to save it.":"No sample roles match. Try fewer words or choose “All”."}<br><button class="outline-button" type="button" data-act="clear">Clear filters</button></div>`}
const renderOverview=()=>{$("#overviewJobs").innerHTML=demoJobs.slice(0,3).map(j=>`<button class="compact-job" data-job="${j.id}"><div class="org-logo">${j.logo}</div><div class="compact-job-info"><strong>${j.title}</strong><small>${j.org} · ${j.type}</small></div><span class="match-score">${j.match}%</span></button>`).join("")};
function renderMentors(){$("#mentorGrid").innerHTML=mentors.map((m,i)=>{const r=state.requested.includes(i);return `<article class="mentor-card"><div class="mentor-head"><div class="mentor-avatar">${m.initials}</div><div><h3>${m.name}</h3><small>${m.role} · ${m.org}</small></div></div><p>${m.bio}</p><div class="mentor-tags">${m.focus.map(t=>`<span>${t}</span>`).join("")}</div><button class="${r?"requested":""}" data-mentor="${i}">${r?"✓ Request sent (tap to cancel)":"Request a connection →"}</button></article>`}).join("")}
function renderLearning(){$("#learningGrid").innerHTML=courses.map((c,i)=>{const d=state.courses[i].filter(Boolean).length,n=c.mods.length,p=Math.round(d/n*100);return `<article class="learning-card"><div class="course-art ${c.art}">${c.icon}</div><div class="course-content"><span class="course-tag">${c.tag} · ${n} MODULES</span><h3>${c.name}</h3><p>${c.desc}</p><div class="course-progress"><span style="width:${p}%"></span></div><small>${d} of ${n} modules done</small><button class="text-button course-btn" data-course="${i}">${d===0?"Start":d===n?"Review":"Continue"} →</button></div></article>`}).join("")}
function renderAll(){renderProfile();renderSkills();renderEvidence();renderReadiness();renderJobs();renderOverview();renderMentors();renderLearning();renderStats();renderSteps()}
const act=()=>{persist();renderAll()};
function showJob(id,keep){const j=demoJobs.find(x=>x.id===id),s=state.saved.includes(id),a=state.applied.includes(id),d=$("#jobDialog");curJob=id;
 $("#jobDialogContent").innerHTML=`<div class="modal-head"><div><span class="eyebrow">SAMPLE OPPORTUNITY · NOT A LIVE VACANCY</span><h2 class="job-modal-title">${j.title}</h2><div class="job-modal-meta">${j.org} · ${j.location}</div></div><button type="button" class="close-modal" aria-label="Close">×</button></div><div class="job-tags">${j.tags.map(t=>`<span>${t}</span>`).join("")}<span>${j.type}</span></div><p class="job-modal-copy">${j.details}</p><p class="job-modal-copy"><strong>Sample match ${j.match}%.</strong> This is an illustrative indicator, not a hiring decision.</p><div class="job-modal-foot"><button type="button" class="outline-button" data-save="${id}">${s?"♥ Saved (tap to remove)":"♡ Save role"}</button><button type="button" class="primary-button" data-act="apply">${a?"✓ Recorded (tap to undo)":"Record demo application"}</button></div>`;if(!keep)d.showModal()}
function openCourse(i){const c=courses[i],d=$("#courseDialog");d.innerHTML=`<div class="modal-head"><div><span class="eyebrow">${c.tag}</span><h2>${c.name}</h2></div><button type="button" class="close-modal" aria-label="Close">×</button></div><p class="hint">Tick each module when you finish it. This is a sample outline: add real course content before launch.</p>`+c.mods.map((m,j)=>`<label class="readiness-item"><input type="checkbox" data-mod="${i}-${j}" ${state.courses[i][j]?"checked":""}><span><strong>${m}</strong></span></label>`).join("")+`<div class="modal-actions"><button type="button" class="primary-button" data-act="closeDlg">Done</button></div>`;d.showModal()}
function drawTour(){const s=tour[ti],last=ti===tour.length-1;$("#tourDialog").innerHTML=`<div class="modal-head"><div><span class="eyebrow">QUICK TOUR · ${ti+1} OF ${tour.length}</span><h2>${s.t}</h2></div><button type="button" class="close-modal" aria-label="Close tour">×</button></div><p class="job-modal-copy">${s.b}</p>${s.v?`<button class="outline-button" type="button" data-go="${s.v}">${s.l}</button>`:""}<div class="modal-actions"><button class="outline-button" type="button" data-act="tback" ${ti?"":"disabled"}>Back</button><button class="primary-button" type="button" data-act="${last?"closeDlg":"tnext"}">${last?"Finish":"Next"}</button></div>`}
function openTour(){ti=0;drawTour();if(!$("#tourDialog").open)$("#tourDialog").showModal()}
function openSettings(){const b=state.size==="large",o=(k,t)=>`<button type="button" class="${(k==="large")===b?"primary-button":"outline-button"}" data-size="${k}">${t}</button>`;
 $("#settingsDialog").innerHTML=`<div class="modal-head"><div><span class="eyebrow">THIS DEVICE</span><h2>Settings</h2></div><button type="button" class="close-modal" aria-label="Close">×</button></div><h3>Text size</h3><div class="btn-row">${o("normal","Normal")}${o("large","Larger")}</div><h3 style="margin-top:20px">Your data</h3><p class="hint">Everything you add is saved only in this browser. Nothing is sent to a server.</p><div class="btn-row"><button type="button" class="outline-button" data-act="export">Download my data</button><button type="button" class="outline-button" data-act="reset">Reset to sample data</button></div><div class="btn-row" style="margin-top:20px"><button type="button" class="outline-button" data-act="tour">Replay the quick tour</button>${ip?`<button type="button" class="outline-button" data-act="install">Install as an app</button>`:""}</div>`;$("#settingsDialog").showModal()}
function openSkill(){const have=state.skills.map(s=>s.name.toLowerCase());$("#skillSuggest").innerHTML=["Data analysis","Communication","Teaching","Translation","Graphic design","Bookkeeping","Social media","Customer service"].filter(x=>!have.includes(x.toLowerCase())).slice(0,6).map(x=>`<button type="button" class="chip" data-sug="${x}">${x}</button>`).join("");$("#skillDialog").showModal();$("#skillForm").elements.skill.focus()}
function addTips(){for(const [v,l] of Object.entries(tips)){const el=$(`#view-${v} .page-heading, #view-${v} .welcome-row`);if(el)el.insertAdjacentHTML("afterend",`<details class="tip"><summary>How to use this page</summary><ol>${l.map(x=>`<li>${x}</li>`).join("")}</ol></details>`)}}
const applySize=()=>document.documentElement.dataset.size=state.size;
const summaryText=()=>{const p=state.profile;return `${p.name}\n${p.headline} · ${p.location}\n${p.years} years experience · ${p.languages}\n\n${p.summary}\n\nSkills: ${state.skills.map(s=>s.name+" ("+s.level+")").join(", ")}`};
function doAct(a,t){const dlg=t.closest("dialog");
 if(a==="closeDlg")dlg&&dlg.close();
 else if(a==="tnext"){ti++;drawTour()}else if(a==="tback"){ti--;drawTour()}
 else if(a==="tour"){dlg&&dlg.close();openTour()}
 else if(a==="clear"){$("#jobSearch").value="";$("#jobType").value="all";$("#jobCategory").value="all";$("#savedOnly").checked=false;renderJobs()}
 else if(a==="apply"){const i=state.applied.indexOf(curJob);i<0?state.applied.push(curJob):state.applied.splice(i,1);act();showJob(curJob,true);toast(i<0?"Demo application recorded on this device. No employer was contacted.":"Demo application removed.")}
 else if(a==="export"){const u=URL.createObjectURL(new Blob([JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,state[k]])),null,2)],{type:"application/json"})),l=document.createElement("a");l.href=u;l.download="talentbridge-data.json";l.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
 else if(a==="reset"){if(confirm("Remove everything you added on this device and restore the sample data?")){KEYS.forEach(k=>LS.removeItem("tb_"+k));location.reload()}}
 else if(a==="install"&&ip){ip.prompt();ip=null;dlg&&dlg.close()}}
document.addEventListener("click",e=>{const t=e.target.closest("[data-go],[data-save],[data-job],[data-mentor],[data-rm],[data-rmev],[data-course],[data-act],[data-size],[data-sug],.close-modal");if(!t)return;const d=t.dataset;
 if(t.classList.contains("close-modal"))t.closest("dialog").close();
 else if(d.go){const g=t.closest("dialog");g&&g.close();nav(d.go)}
 else if(d.save!==undefined){const id=+d.save,i=state.saved.indexOf(id);i<0?state.saved.push(id):state.saved.splice(i,1);act();{const b=$(`.save-button[data-save="${id}"]`);if(b&&i<0)b.classList.add("pop")}if($("#jobDialog").open)showJob(id,true);toast(i<0?"Role saved.":"Role removed from saved.")}
 else if(d.job)showJob(+d.job);
 else if(d.mentor!==undefined){const id=+d.mentor,i=state.requested.indexOf(id);i<0?state.requested.push(id):state.requested.splice(i,1);act();toast(i<0?"Demo request recorded on this device. No message was sent.":"Request cancelled.")}
 else if(d.rm!==undefined){const s=state.skills.splice(+d.rm,1)[0];act();toast(`Removed “${s.name}”.`)}
 else if(d.rmev!==undefined){state.evidence.splice(+d.rmev,1);act();toast("Evidence removed.")}
 else if(d.course!==undefined)openCourse(+d.course);
 else if(d.size){state.size=d.size;persist();applySize();$$("[data-size]").forEach(b=>b.className=b.dataset.size===state.size?"primary-button":"outline-button")}
 else if(d.sug){const i=$("#skillForm").elements.skill;i.value=d.sug;i.focus()}
 else if(d.act)doAct(d.act,t)});
document.addEventListener("change",e=>{const t=e.target;
 if(t.dataset.ready!==undefined){state.readiness[+t.dataset.ready]=t.checked;act();toast(t.checked?"Marked as done.":"Marked as not done.")}
 else if(t.dataset.mod){const [i,j]=t.dataset.mod.split("-").map(Number);state.courses[i][j]=t.checked;act()}});
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>nav(b.dataset.view)));
$("#mobileMenu").addEventListener("click",()=>menu(!$("#sidebar").classList.contains("open")));
$("#scrim").addEventListener("click",()=>menu(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
addEventListener("hashchange",()=>show(location.hash.slice(1)));
$("#helpBtn").addEventListener("click",openTour);$("#settingsBtn").addEventListener("click",openSettings);
$("#tourDialog").addEventListener("close",()=>{state.seen=true;persist()});
["jobSearch"].forEach(i=>$("#"+i).addEventListener("input",renderJobs));["jobType","jobCategory","savedOnly"].forEach(i=>$("#"+i).addEventListener("change",renderJobs));
$("#addSkillBtn").addEventListener("click",openSkill);$("#cancelSkill").addEventListener("click",()=>$("#skillDialog").close());
$("#skillForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target),n=d.get("skill").trim();if(!n)return;if(state.skills.some(s=>s.name.toLowerCase()===n.toLowerCase()))return toast("That skill is already in your list.");state.skills.push({name:n,level:d.get("level")});act();$("#skillDialog").close();e.target.reset();toast("Skill added to your Talent Passport.")});
$("#evidenceInput").addEventListener("change",e=>{const f=[...e.target.files].map(x=>x.name).filter(n=>!state.evidence.includes(n));e.target.value="";if(!f.length)return;state.evidence.push(...f);act();toast("File name added. The file stays on your device and is not uploaded.")});
$("#editProfileBtn").addEventListener("click",()=>{const f=$("#profileForm");for(const [k,v] of Object.entries(state.profile))if(f.elements[k])f.elements[k].value=v;$("#profileDialog").showModal()});
$("#cancelProfile").addEventListener("click",()=>$("#profileDialog").close());
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);state.profile=Object.fromEntries(["name","headline","location","languages","years","summary"].map(k=>[k,String(d.get(k)).trim()]));act();$("#profileDialog").close();toast("Profile saved on this device.")});
$("#printBtn").addEventListener("click",()=>print());
$("#copyBtn").addEventListener("click",()=>navigator.clipboard?navigator.clipboard.writeText(summaryText()).then(()=>toast("Summary copied. You can paste it into an email or message."),()=>toast("Could not copy. Use Print / save PDF instead.")):toast("Copy is not available here. Use Print / save PDF instead."));
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ip=e});
addEventListener("offline",()=>toast("You are offline. TalentBridge still works and saves on this device."));
addEventListener("online",()=>toast("You are back online."));
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
function countUp(el){const m=el.textContent.match(/^(\d+)(.*)$/);if(!m)return;const n=+m[1],s=m[2],t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/700);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(f)})(t0)}
function polish(v){const el=$("#view-"+v);if(!el)return;$$(".bn").forEach(b=>b.classList.toggle("active",b.dataset.go===v));
 $$(".stats-grid,.jobs-grid,.mentor-grid,.learning-grid,.sdg-grid,.impact-stats,.compact-list",el).forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty("--i",Math.min(i,8))));
 el.classList.remove("enter");void el.offsetWidth;el.classList.add("enter");setTimeout(()=>el.classList.remove("enter"),1500);
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 $$(".progress-track span,.course-progress span,.readiness-progress span",el).forEach(s=>{const w=s.style.width;s.style.width="0";requestAnimationFrame(()=>requestAnimationFrame(()=>s.style.width=w))});
 $$(".stat-card>strong,#passportScore,.impact-stats strong",el).forEach(countUp)}
$("#bnMore").addEventListener("click",()=>menu(true));
applySize();renderAll();addTips();show(location.hash.slice(1));if(!state.seen)setTimeout(openTour,500);
