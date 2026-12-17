"use strict";
const FACTS=[
{t:{en:"Bangladesh's only coral island",bn:"বাংলাদেশের একমাত্র প্রবাল দ্বীপ"},b:{en:"Saint Martin's Island (Narikel Jinjira), at the southern tip of Bangladesh, is the only island in the country where coral communities are found.",bn:"বাংলাদেশের দক্ষিণ প্রান্তের সেন্ট মার্টিন দ্বীপ (নারিকেল জিনজিরা) দেশের একমাত্র দ্বীপ যেখানে প্রবাল সম্প্রদায় পাওয়া যায়।"},s:"Habib & Islam 2021, Bangladesh J. Zool. 49(1)"},
{t:{en:"98 hard-coral species reported",bn:"৯৮ প্রজাতির শক্ত প্রবাল নথিভুক্ত"},b:{en:"A total of 98 species of hard (scleractinian) corals in 18 families and 37 genera have been reported from Saint Martin's Island. Acropora, Favites, Goniopora, Montipora and Turbinaria are among the most abundant genera.",bn:"সেন্ট মার্টিন দ্বীপ থেকে ১৮ পরিবার ও ৩৭ গণের মোট ৯৮ প্রজাতির শক্ত (স্ক্লেরাক্টিনিয়ান) প্রবাল নথিভুক্ত হয়েছে। Acropora, Favites, Goniopora, Montipora ও Turbinaria সবচেয়ে বেশি পাওয়া গণগুলোর মধ্যে।"},s:"Habib & Islam 2021; Marine Biodiversity Portal of Bangladesh"},
{t:{en:"Communities, not a classic reef",bn:"ধ্রুপদি রিফ নয়, প্রবাল সম্প্রদায়"},b:{en:"The island's base rock is sandstone, not coral, and there is no true coral reef around it in the technical sense — flourishing coral communities grow on the rocky substrate in shallow water.",bn:"দ্বীপের ভিত্তিশিলা বেলেপাথর, প্রবাল নয়, এবং প্রযুক্তিগত অর্থে এর চারপাশে সত্যিকারের প্রবাল রিফ নেই — অগভীর পানিতে পাথুরে তলে সমৃদ্ধ প্রবাল সম্প্রদায় জন্মে।"},s:"Marine Biodiversity Portal of Bangladesh"},
{t:{en:"An animal, not a plant or rock",bn:"প্রাণী, উদ্ভিদ বা পাথর নয়"},b:{en:"A coral colony is made of many tiny animals called polyps, relatives of jellyfish and sea anemones (phylum Cnidaria). Each polyp secretes a calcium-carbonate skeleton beneath itself.",bn:"একটি প্রবাল কলোনি পলিপ নামের অসংখ্য ক্ষুদ্র প্রাণী দিয়ে গঠিত, যারা জেলিফিশ ও সি অ্যানিমোনের আত্মীয় (পর্ব Cnidaria)। প্রতিটি পলিপ নিজের নিচে ক্যালসিয়াম কার্বনেটের কঙ্কাল তৈরি করে।"},s:"General cnidarian biology"},
{t:{en:"Solar-powered partnership",bn:"সৌরশক্তিচালিত অংশীদারিত্ব"},b:{en:"Microscopic algae called zooxanthellae live inside coral tissue, photosynthesise, and can supply up to 90% of the polyp's energy. In return they get shelter and nutrients.",bn:"জুক্সানথেলি নামের আণুবীক্ষণিক শৈবাল প্রবালের কলার ভেতরে থাকে, সালোকসংশ্লেষণ করে এবং পলিপের শক্তির ৯০% পর্যন্ত জোগাতে পারে। বিনিময়ে তারা আশ্রয় ও পুষ্টি পায়।"},s:"General coral biology (NOAA/WWF summaries)"},
{t:{en:"Bleaching: white, not always dead",bn:"ব্লিচিং: সাদা মানেই মৃত নয়"},b:{en:"When water stays about 1–2 °C above the usual summer maximum, corals expel their zooxanthellae and turn white. A bleached coral is alive but starving; it can recover if conditions cool in time. Reefs cover under 1% of the ocean floor yet support roughly 25% of marine species.",bn:"পানি স্বাভাবিক গ্রীষ্মের সর্বোচ্চ তাপমাত্রার চেয়ে প্রায় ১–২ °C বেশি থাকলে প্রবাল জুক্সানথেলি বের করে দিয়ে সাদা হয়ে যায়। ব্লিচ হওয়া প্রবাল জীবিত কিন্তু ক্ষুধার্ত; সময়মতো ঠান্ডা হলে সেরে উঠতে পারে। রিফ সমুদ্রতলের ১%-এর কম জুড়ে থাকলেও প্রায় ২৫% সামুদ্রিক প্রজাতিকে আশ্রয় দেয়।"},s:"NOAA Coral Reef Watch; WWF"}
];
const GENERA=[
{name:"Acropora",shape:"branching",en:"Staghorn / table coral — fast-growing branches or flat tables; among the most abundant genera at Saint Martin's.",bn:"শিং-আকৃতির / টেবিল প্রবাল — দ্রুত বর্ধনশীল শাখা বা চ্যাপ্টা টেবিল; সেন্ট মার্টিনে সবচেয়ে বেশি পাওয়া গণের একটি।"},
{name:"Favites",shape:"massive",en:"Honeycomb / moon coral — massive boulder colonies with shared walls between corallites.",bn:"মৌচাক / চাঁদ প্রবাল — করালাইটগুলোর মধ্যে যৌথ দেয়ালসহ বিশাল পাথুরে কলোনি।"},
{name:"Goniopora",shape:"flowerpot",en:"Flowerpot coral — long, daisy-like polyps extend far from the skeleton by day.",bn:"ফুলদানি প্রবাল — লম্বা, ডেইজি-সদৃশ পলিপ দিনে কঙ্কাল থেকে অনেক দূরে বেরিয়ে থাকে।"},
{name:"Montipora",shape:"plate",en:"Plate / encrusting coral — plates, sheets or crusts over rock, often with tiny polyps.",bn:"প্লেট / আবরণী প্রবাল — পাথরের ওপর প্লেট, চাদর বা আস্তরণ, প্রায়ই ক্ষুদ্র পলিপসহ।"},
{name:"Turbinaria",shape:"vase",en:"Vase / scroll coral — upright plates or vase-like whorls with large corallites.",bn:"ফুলদানি / প্যাঁচানো প্রবাল — খাড়া প্লেট বা ফুলদানি-আকৃতির প্যাঁচ, বড় করালাইটসহ।"},
{name:"Porites",shape:"massive",en:"Finger / boulder coral — dense, slow-growing mounds or fingers; a major reef-building genus in the region.",bn:"আঙুল / পাথুরে প্রবাল — ঘন, ধীরে বর্ধনশীল ঢিবি বা আঙুল; অঞ্চলের প্রধান রিফ-গঠনকারী গণ।"},
{name:"Pavona",shape:"plate",en:"Leaf / cactus coral — thin upright fronds or leafy plates with meandering valleys.",bn:"পাতা / ক্যাকটাস প্রবাল — পাতলা খাড়া পাতা বা পাতার মতো প্লেট, আঁকাবাঁকা উপত্যকাসহ।"},
{name:"Psammocora",shape:"encrusting",en:"Encrusting coral — crusts or small columns with a grainy, sand-like surface texture.",bn:"আবরণী প্রবাল — আস্তরণ বা ছোট স্তম্ভ, দানাদার বালির মতো পৃষ্ঠসহ।"}
];
const FIRST12=["Dipsastraea lizardensis","Dipsastraea maritima","Dipsastraea veroni","Favites acuticollis","Favites melicerum","Favites pentagona","Goniastrea stelligera","Goniopora albiconus","Goniopora norfolkensis","Pavona clavus","Plesiastrea versipora","Psammocora exesa"];
const QUIZ=[
{q:{en:"Where are Bangladesh's coral communities found?",bn:"বাংলাদেশের প্রবাল সম্প্রদায় কোথায় পাওয়া যায়?"},o:[{en:"Saint Martin's Island",bn:"সেন্ট মার্টিন দ্বীপ"},{en:"Cox's Bazar beach",bn:"কক্সবাজার সৈকত"},{en:"The Sundarbans rivers",bn:"সুন্দরবনের নদী"}],a:0,e:{en:"Saint Martin's is the only island in Bangladesh where coral communities are found.",bn:"সেন্ট মার্টিনই বাংলাদেশের একমাত্র দ্বীপ যেখানে প্রবাল সম্প্রদায় পাওয়া যায়।"}},
{q:{en:"How many hard-coral species have been reported there?",bn:"সেখানে কত প্রজাতির শক্ত প্রবাল নথিভুক্ত হয়েছে?"},o:[{en:"25",bn:"২৫"},{en:"98",bn:"৯৮"},{en:"250",bn:"২৫০"}],a:1,e:{en:"98 species in 18 families and 37 genera (Habib & Islam 2021).",bn:"১৮ পরিবার ও ৩৭ গণে ৯৮ প্রজাতি (Habib ও Islam ২০২১)।"}},
{q:{en:"A coral polyp is…",bn:"প্রবাল পলিপ হলো…"},o:[{en:"A plant",bn:"একটি উদ্ভিদ"},{en:"A rock",bn:"একটি পাথর"},{en:"An animal related to jellyfish",bn:"জেলিফিশের আত্মীয় একটি প্রাণী"}],a:2,e:{en:"Polyps are cnidarian animals, relatives of jellyfish and anemones.",bn:"পলিপ Cnidaria পর্বের প্রাণী, জেলিফিশ ও অ্যানিমোনের আত্মীয়।"}},
{q:{en:"What do zooxanthellae give the coral?",bn:"জুক্সানথেলি প্রবালকে কী দেয়?"},o:[{en:"Up to 90% of its energy",bn:"শক্তির ৯০% পর্যন্ত"},{en:"A hard shell only",bn:"শুধু শক্ত খোলস"},{en:"Nothing",bn:"কিছুই না"}],a:0,e:{en:"Their photosynthesis can supply up to 90% of the polyp's energy.",bn:"তাদের সালোকসংশ্লেষণ পলিপের শক্তির ৯০% পর্যন্ত জোগাতে পারে।"}},
{q:{en:"Bleached coral is…",bn:"ব্লিচ হওয়া প্রবাল হলো…"},o:[{en:"Always dead",bn:"সবসময় মৃত"},{en:"Alive but starving, may recover",bn:"জীবিত কিন্তু ক্ষুধার্ত, সেরে উঠতে পারে"},{en:"A new species",bn:"নতুন প্রজাতি"}],a:1,e:{en:"It has expelled its algae; if water cools in time it can recover.",bn:"সে শৈবাল বের করে দিয়েছে; সময়মতো পানি ঠান্ডা হলে সেরে উঠতে পারে।"}},
{q:{en:"Saint Martin's base rock is…",bn:"সেন্ট মার্টিনের ভিত্তিশিলা হলো…"},o:[{en:"Coral limestone",bn:"প্রবাল চুনাপাথর"},{en:"Sandstone",bn:"বেলেপাথর"},{en:"Granite",bn:"গ্রানাইট"}],a:1,e:{en:"Sandstone — corals grow on it; there is no true reef in the technical sense.",bn:"বেলেপাথর — এর ওপর প্রবাল জন্মে; প্রযুক্তিগত অর্থে সত্যিকারের রিফ নেই।"}},
{q:{en:"Which genus looks like a flowerpot with long polyps?",bn:"লম্বা পলিপসহ ফুলদানির মতো দেখতে কোন গণ?"},o:[{en:"Goniopora",bn:"Goniopora"},{en:"Acropora",bn:"Acropora"},{en:"Turbinaria",bn:"Turbinaria"}],a:0,e:{en:"Goniopora's daisy-like polyps extend far by day.",bn:"Goniopora-র ডেইজি-সদৃশ পলিপ দিনে অনেক দূরে বেরিয়ে থাকে।"}},
{q:{en:"Reefs cover under 1% of the ocean floor but support about…",bn:"রিফ সমুদ্রতলের ১%-এর কম জুড়ে থাকলেও আশ্রয় দেয় প্রায়…"},o:[{en:"2% of marine species",bn:"২% সামুদ্রিক প্রজাতিকে"},{en:"25% of marine species",bn:"২৫% সামুদ্রিক প্রজাতিকে"},{en:"90% of marine species",bn:"৯০% সামুদ্রিক প্রজাতিকে"}],a:1,e:{en:"Roughly a quarter of marine species (WWF).",bn:"প্রায় এক-চতুর্থাংশ সামুদ্রিক প্রজাতি (WWF)।"}}
];
function bnDigits(v){return String(v).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function num(v,lang){return lang==="bn"?bnDigits(v):String(v);}
function searchGenera(q,shape){q=(q||"").trim().toLowerCase();return GENERA.filter(g=>(!shape||shape==="all"||g.shape===shape)&&(!q||g.name.toLowerCase().includes(q)||g.en.toLowerCase().includes(q)||g.bn.includes(q)));}
function identify(shape){const hits=GENERA.filter(g=>g.shape===shape);return hits.map(g=>({name:g.name,grade:"possible",note:g.en}));}
function bleachingRisk(anomaly,weeks){
  anomaly=Number(anomaly);weeks=Number(weeks);
  if(!isFinite(anomaly)||!isFinite(weeks))return{ok:false,error:"Enter numbers for both fields."};
  if(anomaly<0||anomaly>5)return{ok:false,error:"Temperature anomaly must be 0–5 °C."};
  if(weeks<0||weeks>20||Math.floor(weeks)!==weeks)return{ok:false,error:"Weeks must be a whole number 0–20."};
  const dhw=Math.round(anomaly*weeks*10)/10;
  let level="low",msg="Below the usual bleaching threshold (about 4 degree-heating-weeks). Keep watching.";
  if(dhw>=8){level="severe";msg="Severe: at 8+ degree-heating-weeks, widespread bleaching and mortality are expected.";}
  else if(dhw>=4){level="bleaching likely";msg="Bleaching likely: around 4 degree-heating-weeks bleaching typically occurs.";}
  else if(dhw>=1){level="watch";msg="Watch: heat stress is building but below the typical bleaching threshold.";}
  return{ok:true,dhw,level,msg};
}
function validateLog(e,today){
  if(!e||typeof e!=="object")return"Invalid entry.";
  if(!e.place||!String(e.place).trim())return"Place is required.";
  if(String(e.place).length>80)return"Place is too long (max 80).";
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))return"Date must be YYYY-MM-DD.";
  if(e.date>today)return"Date cannot be in the future.";
  const n=Number(e.count);if(!Number.isInteger(n)||n<1||n>999)return"Count must be a whole number 1–999.";
  if(e.note&&String(e.note).length>200)return"Note is too long (max 200).";
  return null;
}
function parseImport(text,today){
  let data;try{data=JSON.parse(text);}catch(_){return{ok:false,error:"Not valid JSON."};}
  if(!Array.isArray(data))return{ok:false,error:"Import must be a JSON array."};
  if(data.length>500)return{ok:false,error:"Too many entries (max 500)."};
  for(const e of data){const err=validateLog(e,today);if(err)return{ok:false,error:err};}
  return{ok:true,entries:data.map(e=>({place:String(e.place).trim(),date:e.date,count:Number(e.count),note:String(e.note||"")}))};
}
function scoreQuiz(answers){let s=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)s++;});return s;}
if(typeof module!=="undefined")module.exports={FACTS,GENERA,FIRST12,QUIZ,bnDigits,num,searchGenera,identify,bleachingRisk,validateLog,parseImport,scoreQuiz};
