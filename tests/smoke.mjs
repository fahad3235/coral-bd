import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9900+width%90;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu","--no-proxy-server",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  await ev(`localStorage.clear();location.reload()`);await new Promise(r=>setTimeout(r,600));
  check(`${width} title`,await ev(`document.title.includes("Coral BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("#tabs button").length===6`));
  check(`${width} 6 fact cards`,await ev(`document.querySelectorAll("#main .card").length===6`));
  check(`${width} 98 fact`,await ev(`document.body.textContent.includes("98 species")`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} 8 genera`,await ev(`document.querySelectorAll("#list .card").length===8`));
  await ev(`document.getElementById("q").value="goniopora";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search=1`,await ev(`document.querySelectorAll("#list .card").length===1`));
  await ev(`document.querySelectorAll("#tabs button")[2].click();document.getElementById("go").click()`);
  check(`${width} identify`,await ev(`document.getElementById("out").textContent.includes("Acropora")`));
  await ev(`document.querySelectorAll("#tabs button")[3].click();document.getElementById("go").click()`);
  check(`${width} bleaching lab`,await ev(`document.getElementById("out").textContent.includes("DHW")`));
  await ev(`document.querySelectorAll("#tabs button")[4].click();document.getElementById("add").click()`);
  check(`${width} empty log rejected`,await ev(`document.getElementById("e").textContent.length>0`));
  await ev(`document.getElementById("d").value="2026-12-17";document.getElementById("p").value="Saint Martin";document.getElementById("n").value="3";document.getElementById("add").click()`);
  check(`${width} log added`,await ev(`document.body.textContent.includes("Saint Martin")`));
  await ev(`document.querySelectorAll("#tabs button")[5].click()`);
  check(`${width} quiz options`,await ev(`document.querySelectorAll("input[type=radio]").length===24`));
  await ev(`document.getElementById("lang").click()`);
  check(`${width} BN toggle`,await ev(`document.body.textContent.includes("প্রবাল")`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 network`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);process.exit(fail?1:0);
