"use strict";
let lang=localStorage.getItem("coral-lang")||"en";let tab=0;
const T={en:{tabs:["Guide","Genera","Identify","Bleaching Lab","Sighting Log","Quiz"],tag:"Offline field guide to the corals of Saint Martin's Island, Bangladesh",search:"Search genera…",all:"All shapes",shapes:{branching:"Branching / table",massive:"Massive / boulder",plate:"Plate / leaf",flowerpot:"Flowerpot (long polyps)",vase:"Vase / scroll",encrusting:"Encrusting"},first:"12 species first recorded in Bangladeshi waters (2017–18 survey)",identify:"Pick the colony shape you saw — matches are possibilities, not a certain ID. Never touch or collect coral.",check:"Check",anomaly:"°C above usual summer maximum (0–5)",weeks:"Weeks at that level (0–20)",calc:"Estimate risk",labNote:"Educational approximation: degree-heating-weeks ≈ anomaly × weeks. Real NOAA DHW uses daily HotSpots ≥1 °C over 12 weeks.",place:"Place (general area only)",date:"Date",count:"Colonies seen (1–999)",note:"Note (optional)",add:"Add sighting",exp:"Export JSON",imp:"Import JSON",erase:"Erase all",empty:"No sightings yet. Add your first above.",submit:"Score quiz",best:"Best score",src:"Source"},
bn:{tabs:["গাইড","গণ","শনাক্তকরণ","ব্লিচিং ল্যাব","দেখার লগ","কুইজ"],tag:"বাংলাদেশের সেন্ট মার্টিন দ্বীপের প্রবালের অফলাইন ফিল্ড গাইড",search:"গণ খুঁজুন…",all:"সব আকৃতি",shapes:{branching:"শাখা / টেবিল",massive:"বিশাল / পাথুরে",plate:"প্লেট / পাতা",flowerpot:"ফুলদানি (লম্বা পলিপ)",vase:"ফুলদানি / প্যাঁচানো",encrusting:"আবরণী"},first:"বাংলাদেশের পানিতে প্রথম নথিভুক্ত ১২ প্রজাতি (২০১৭–১৮ জরিপ)",identify:"দেখা কলোনির আকৃতি বেছে নিন — মিলগুলো সম্ভাবনা মাত্র, নিশ্চিত শনাক্তকরণ নয়। প্রবাল কখনো ছোঁবেন বা সংগ্রহ করবেন না।",check:"দেখুন",anomaly:"স্বাভাবিক গ্রীষ্মের সর্বোচ্চের চেয়ে °C বেশি (০–৫)",weeks:"ওই মাত্রায় সপ্তাহ (০–২০)",calc:"ঝুঁকি হিসাব করুন",labNote:"শিক্ষামূলক আনুমানিক হিসাব: ডিগ্রি-হিটিং-সপ্তাহ ≈ তাপমাত্রা-বৃদ্ধি × সপ্তাহ। প্রকৃত NOAA DHW ১২ সপ্তাহে দৈনিক HotSpot ≥১ °C ব্যবহার করে।",place:"স্থান (শুধু সাধারণ এলাকা)",date:"তারিখ",count:"দেখা কলোনি (১–৯৯৯)",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",empty:"এখনো কোনো দেখা নেই। ওপরে প্রথমটি যোগ করুন।",submit:"কুইজের স্কোর",best:"সেরা স্কোর",src:"সূত্র"}};
const $=id=>document.getElementById(id);const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function today(){return new Date().toISOString().slice(0,10);}
function log(){try{return JSON.parse(localStorage.getItem("coral-log")||"[]");}catch(_){return[];}}
function render(){
 const t=T[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("tag").textContent=t.tag;$("lang").textContent=lang==="bn"?"English":"বাংলা";
 $("tabs").innerHTML=t.tabs.map((x,i)=>`<button class="${i===tab?"on":""}" data-i="${i}">${x}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.i;render();});
 const m=$("main");
 if(tab===0){m.innerHTML=FACTS.map(f=>`<article class="card"><h2>${esc(f.t[lang])}</h2><p>${esc(f.b[lang])}</p><p class="src">${t.src}: ${esc(f.s)}</p></article>`).join("");}
 else if(tab===1){
  m.innerHTML=`<div class="row"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}"><select id="shape"><option value="all">${t.all}</option>${Object.keys(t.shapes).map(k=>`<option value="${k}">${t.shapes[k]}</option>`).join("")}</select></div><div id="list"></div><article class="card"><h2>${t.first}</h2><p>${FIRST12.map(esc).join(" · ")}</p><p class="src">${t.src}: Habib &amp; Islam 2021</p></article>`;
  const draw=()=>{const hits=searchGenera($("q").value,$("shape").value);$("list").innerHTML=hits.length?hits.map(g=>`<article class="card"><h2><i>${esc(g.name)}</i></h2><p class="chip">${t.shapes[g.shape]}</p><p>${esc(g[lang])}</p></article>`).join(""):`<p class="card">—</p>`;};
  $("q").oninput=draw;$("shape").onchange=draw;draw();
 }
 else if(tab===2){
  m.innerHTML=`<article class="card"><p>${t.identify}</p><div class="row"><select id="shape">${Object.keys(t.shapes).map(k=>`<option value="${k}">${t.shapes[k]}</option>`).join("")}</select><button id="go" class="btn">${t.check}</button></div><div id="out"></div></article>`;
  $("go").onclick=()=>{const hits=identify($("shape").value);$("out").innerHTML=hits.length?hits.map(h=>`<p><b><i>${esc(h.name)}</i></b> — ${esc(h.note)}</p>`).join(""):"<p>—</p>";};
 }
 else if(tab===3){
  m.innerHTML=`<article class="card"><label>${t.anomaly}<input id="an" type="number" step="0.1" min="0" max="5" value="1.5"></label><label>${t.weeks}<input id="wk" type="number" step="1" min="0" max="20" value="6"></label><button id="go" class="btn">${t.calc}</button><p id="out" role="status"></p><p class="src">${t.labNote}</p></article>`;
  $("go").onclick=()=>{const r=bleachingRisk($("an").value,$("wk").value);$("out").textContent=r.ok?`${num(r.dhw,lang)} DHW — ${r.level}. ${r.msg}`:r.error;$("out").className=r.ok?"ok":"err";};
 }
 else if(tab===4){
  const entries=log();
  m.innerHTML=`<article class="card"><label>${t.place}<input id="p" maxlength="80"></label><label>${t.date}<input id="d" type="date" max="${today()}"></label><label>${t.count}<input id="n" type="number" min="1" max="999"></label><label>${t.note}<input id="note" maxlength="200"></label><button id="add" class="btn">${t.add}</button><p id="e" class="err" role="alert"></p>
  <div class="row"><button id="exp" class="btn ghost">${t.exp}</button><label class="btn ghost">${t.imp}<input id="imp" type="file" accept=".json,application/json" hidden></label><button id="erase" class="btn ghost">${t.erase}</button></div></article>
  <div id="entries">${entries.length?entries.map(e=>`<article class="card"><b>${esc(e.place)}</b> · ${num(e.date,lang)} · ${num(e.count,lang)}${e.note?`<p>${esc(e.note)}</p>`:""}</article>`).join(""):`<p class="card">${t.empty}</p>`}</div>`;
  $("add").onclick=()=>{const e={place:$("p").value.trim(),date:$("d").value,count:Number($("n").value),note:$("note").value.trim()};const err=validateLog(e,today());if(err){$("e").textContent=err;return;}const all=log();all.unshift(e);localStorage.setItem("coral-log",JSON.stringify(all));render();};
  $("exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(log(),null,2)],{type:"application/json"}));a.download="coral-sightings.json";a.click();URL.revokeObjectURL(a.href);};
  $("imp").onchange=async ev=>{const f=ev.target.files[0];if(!f)return;const r=parseImport(await f.text(),today());if(!r.ok){$("e").textContent=r.error;return;}localStorage.setItem("coral-log",JSON.stringify(r.entries));render();};
  $("erase").onclick=()=>{localStorage.removeItem("coral-log");render();};
 }
 else{
  const best=localStorage.getItem("coral-best");
  m.innerHTML=QUIZ.map((q,i)=>`<article class="card"><h2>${num(i+1,lang)}. ${esc(q.q[lang])}</h2>${q.o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o[lang])}</label>`).join("")}<p class="exp" id="x${i}"></p></article>`).join("")+`<button id="score" class="btn">${t.submit}</button><p id="out" role="status">${best!==null?`${t.best}: ${num(best,lang)}/${num(QUIZ.length,lang)}`:""}</p>`;
  $("score").onclick=()=>{const ans=QUIZ.map((_,i)=>{const s=document.querySelector(`input[name=q${i}]:checked`);return s?+s.value:-1;});const s=scoreQuiz(ans);QUIZ.forEach((q,i)=>{$("x"+i).textContent=(ans[i]===q.a?"✓ ":"✗ ")+q.e[lang];});const prev=+(localStorage.getItem("coral-best")||0);if(s>prev)localStorage.setItem("coral-best",String(s));$("out").textContent=`${num(s,lang)}/${num(QUIZ.length,lang)} · ${t.best}: ${num(Math.max(s,prev),lang)}/${num(QUIZ.length,lang)}`;};
 }
}
$("lang").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("coral-lang",lang);render();};
render();
