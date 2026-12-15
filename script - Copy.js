const C=[
{n:"Water supply cut or low pressure",c:412,g:18,k:["paani","pani","water","pressure","pipeline","नल","पानी"],
cause:"Pipeline repairs are delayed because the vendor is not scheduled after the first complaint. Each closure only restores supply for a few days.",
w:[12,7,3],cat:"Delayed vendor",acts:["Schedule a preventive pipeline check for Wards 12 and 7","Add a vendor deadline to the work order, with auto-escalation after 48 hours","Send an SMS to affected households with the repair time"],drop:"about 38%",
ex:["Ward 12 mein 5 din se paani nahi aa raha","Low water pressure since the pipe repair last week"]},
{n:"Garbage not collected",c:356,g:6,k:["garbage","kachra","कचरा","waste","dustbin","collection","safai"],
cause:"Collection routes are skipped when a vehicle is out of service, and no backup vehicle is assigned.",
w:[4,9,1],cat:"Staff or vehicle shortage",acts:["Assign a backup vehicle to routes in Wards 4 and 9","Add a route-completion check at 2 pm each day","Notify residents when a pickup is missed"],drop:"about 30%",
ex:["Kachra 3 din se nahi uthaya gaya","Garbage pile near the school gate is not cleared"]},
{n:"Streetlight not working",c:298,g:27,k:["light","streetlight","batti","बत्ती","lamp","andhera","dark"],
cause:"Complaints are closed when a technician visits, but the fault is logged against the wrong pole, so the actual light stays off.",
w:[8,11,2],cat:"Closed without fixing",acts:["Require a pole ID and a photo at closure","Verify 1 in 5 closures with a night-time check","Replace ageing fixtures in Ward 8 in one batch"],drop:"about 45%",
ex:["Gali ki batti kharab hai, 2 baar complaint kar chuka hoon","Streetlight on Station Road still off after closure"]},
{n:"Pension payment delayed",c:241,g:4,k:["pension","पेंशन","payment","paisa","installment","बुढ़ापा"],
cause:"Applications are routed between two departments, and verification stalls when neither claims the next step.",
w:[5,10,6],cat:"Wrong routing",acts:["Merge verification into one department queue","Auto-route applications by scheme code","Show the applicant their current stage by SMS"],drop:"about 35%",
ex:["Pension 3 mahine se nahi mili","Pension payment pending, told to visit another office"]},
{n:"Potholes after road repair",c:187,g:9,k:["road","sadak","सड़क","pothole","gaddha","gadda","patch"],
cause:"Patch work is accepted without inspection, and the surface fails after the first rain.",
w:[1,6,12],cat:"Poor workmanship",acts:["Inspect every patch within 7 days","Hold contractor payment for 30 days after completion","Prioritise roads with 2 or more repeat complaints"],drop:"about 28%",
ex:["Sadak ka gaddha repair hua par phir se ban gaya","Pothole patched last month has opened again"]},
{n:"Sewer overflow",c:164,g:31,k:["sewer","naali","nali","drain","overflow","गटर","sewage","nala"],
cause:"Drains are not desilted before the monsoon, so overflow repeats at the same points.",
w:[3,9,7],cat:"No preventive maintenance",acts:["Desilt Wards 3 and 9 before June each year","Map the 15 repeat overflow points","Set a sensor or inspection alert after heavy rain"],drop:"about 40%",
ex:["Naali ka paani sadak par aa gaya hai","Sewer overflow near the market again"]}
];
let causeTot={};
let total=C.reduce((a,x)=>a+x.c,0);
const O=[["Water Works, Zone A",34],["Sanitation, Zone B",12],["Electrical, Zone C",41],["Social Welfare",16],["Public Works",23]];
const $=id=>document.getElementById(id);
let sel=0,L="en",src="sample";
const H=[
{n:"पानी की आपूर्ति बंद या कम दबाव",cat:"वेंडर में देरी",cause:"पहली शिकायत के बाद वेंडर का काम तय नहीं होता, इसलिए पाइपलाइन की मरम्मत में देरी होती है। हर बार शिकायत बंद करने पर आपूर्ति कुछ ही दिन चलती है।",acts:["वार्ड 12 और 7 में पाइपलाइन की निवारक जाँच तय करें","वर्क ऑर्डर में वेंडर की समय-सीमा जोड़ें, 48 घंटे बाद अपने-आप एस्केलेशन","प्रभावित परिवारों को मरम्मत के समय का SMS भेजें"]},
{n:"कचरा नहीं उठाया गया",cat:"स्टाफ या वाहन की कमी",cause:"वाहन खराब होने पर रूट छूट जाता है और कोई बैकअप वाहन नहीं दिया जाता।",acts:["वार्ड 4 और 9 के रूट के लिए बैकअप वाहन तय करें","रोज़ दोपहर 2 बजे रूट पूरा होने की जाँच जोड़ें","पिकअप छूटने पर निवासियों को सूचना दें"]},
{n:"स्ट्रीटलाइट खराब",cat:"बिना ठीक किए बंद",cause:"तकनीशियन के आने पर शिकायत बंद हो जाती है, पर खराबी गलत खंभे पर दर्ज होती है, इसलिए असली लाइट बंद ही रहती है।",acts:["बंद करते समय खंभा नंबर और फोटो अनिवार्य करें","हर 5 में से 1 बंद शिकायत की रात में जाँच करें","वार्ड 8 की पुरानी फिटिंग एक साथ बदलें"]},
{n:"पेंशन भुगतान में देरी",cat:"गलत रूटिंग",cause:"आवेदन दो विभागों के बीच घूमते हैं, और अगला कदम कोई विभाग अपना न मानने पर सत्यापन रुक जाता है।",acts:["सत्यापन को एक विभाग की कतार में मिलाएँ","योजना कोड से आवेदन अपने-आप भेजें","आवेदक को SMS से मौजूदा चरण बताएँ"]},
{n:"मरम्मत के बाद सड़क पर गड्ढे",cat:"खराब कार्य-गुणवत्ता",cause:"पैच का काम बिना निरीक्षण के स्वीकार हो जाता है और पहली बारिश में सतह उखड़ जाती है।",acts:["हर पैच का 7 दिन के भीतर निरीक्षण करें","काम पूरा होने के 30 दिन बाद तक ठेकेदार का भुगतान रोकें","2 या अधिक बार शिकायत वाली सड़कों को प्राथमिकता दें"]},
{n:"सीवर का ओवरफ्लो",cat:"निवारक रखरखाव नहीं",cause:"मानसून से पहले नालों की सफाई नहीं होती, इसलिए ओवरफ्लो उन्हीं जगहों पर बार-बार होता है।",acts:["हर साल जून से पहले वार्ड 3 और 9 के नाले साफ करें","बार-बार ओवरफ्लो वाले 15 स्थानों का नक्शा बनाएँ","भारी बारिश के बाद निरीक्षण अलर्ट लगाएँ"]}
];
const g=(i,f)=>L=="hi"?H[i][f]:C[i][f];

function drawKpis(){const top3=[...C].sort((a,b)=>b.c-a.c).slice(0,3).reduce((a,x)=>a+x.c,0),lab=L=="hi"?["कुल शिकायतें","शीर्ष तीन क्लस्टर से","बंद होकर दोबारा खुलीं","तेज़ी से बढ़ते क्लस्टर"]:["complaints analysed","from the top three clusters","reopened after closure","clusters growing fast"];
$("kpis").innerHTML=[
[total.toLocaleString(),lab[0],""],[Math.round(100*top3/total)+"%",lab[1],""],
["27%",lab[2],"bad"],[C.filter(x=>x.g>=20).length,lab[3],"bad"]
].map(k=>`<div class="kpi ${k[2]}"><b>${k[0]}</b><span>${k[1]}</span></div>`).join("");}

function drawClusters(){
const m=Math.max(...C.map(x=>x.c));
$("clusters").innerHTML=C.map((x,i)=>`<div class="bar ${i==sel?"on":""}" data-i="${i}" tabindex="0" role="button"><span>${g(i,"n")}</span><div class="track"><div class="fill" style="width:${100*x.c/m}%"></div></div><span class="num">${x.c}</span></div>`).join("");
document.querySelectorAll(".bar").forEach(b=>{const f=()=>{sel=+b.dataset.i;show()};b.onclick=f;b.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();f()}}});
}
function heat(x){
const seed=x.c;let h='<div class="h"></div>'+[1,2,3,4,5,6,7,8].map(w=>`<div class="h" style="justify-content:center">W${w}</div>`).join("");
for(let w=1;w<=12;w++){h+=`<div class="h">${L=="hi"?"वार्ड":"Ward"} ${w}</div>`;
for(let t=0;t<8;t++){let base=((seed*(w+3)*(t+7))%7);if(x.w.includes(w))base+=6+(t>4?3:0);
const a=Math.min(1,base/14);
h+=`<div style="background:rgba(15,76,92,${(0.08+a*0.85).toFixed(2)});color:${a>.5?"#fff":"var(--mute)"}">${Math.round(base)}</div>`}}
$("heat").innerHTML=h}
function show(){
const x=C[sel],hi=L=="hi";drawClusters();drawKpis();drawStatic();
$("dTitle").textContent=g(sel,"n");
$("dSub").textContent=hi?x.c+" शिकायतें। कारण श्रेणी: "+g(sel,"cat")+"।":x.c+" complaints. Cause category: "+x.cat+".";
$("dCause").textContent=g(sel,"cause");
$("dWards").innerHTML=x.w.map((w,i)=>`<span class="chip ${i==0?"r":"a"}">${hi?"वार्ड":"Ward"} ${w}</span>`).join("");
$("dActs").innerHTML=g(sel,"acts").map(a=>`<li>${a}</li>`).join("");
$("dDrop").textContent=hi?"लगभग "+x.drop.replace(/\D/g,"")+"%":x.drop;heat(x)}

function drawStatic(){causeTot={};C.forEach((x,i)=>{const k=g(i,"cat");causeTot[k]=(causeTot[k]||0)+x.c});const mc=Math.max(...Object.values(causeTot));
$("causes").innerHTML=Object.entries(causeTot).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="bar" style="cursor:default;grid-template-columns:minmax(110px,1.3fr) 2fr 44px"><span>${k}</span><div class="track"><div class="fill" style="width:${100*v/mc}%;background:var(--amber)"></div></div><span class="num">${Math.round(100*v/total)}%</span></div>`).join("");
$("warn").innerHTML=C.map((x,i)=>[x,i]).filter(p=>p[0].g>=20).map(([x,i])=>`<div class="res"><h3>${g(i,"n")}</h3><span class="warn">+${x.g}% ${L=="hi"?"पिछले 4 हफ्तों के औसत से":"vs. 4-week average"}</span><br><span class="sub">${L=="hi"?"संभावित कारण: ":"Likely cause: "}${g(i,"cat").toLowerCase()}</span></div>`).join("");
$("offices").innerHTML=(L=="hi"?"<tr><th>कार्यालय</th><th>दोबारा खुली</th><th>गुणवत्ता</th></tr>":"<tr><th>Office</th><th>Reopened</th><th>Quality</th></tr>")+O.map(o=>{const s=100-o[1]*2;const c=o[1]>30?"var(--red)":o[1]>18?"var(--amber)":"var(--green)";
return `<tr><td>${o[0]}</td><td>${o[1]}%</td><td><span class="chip" style="background:${c};color:#fff">${L=="hi"?(o[1]>30?"कमज़ोर":o[1]>18?"ठीक":"अच्छी"):(o[1]>30?"Poor":o[1]>18?"Fair":"Good")}</span></td></tr>`}).join("");

}
$("ex").innerHTML=C.slice(0,4).map(x=>`<button class="ghost" data-t="${x.ex[0]}">${x.ex[0].slice(0,34)}…</button>`).join("");
document.querySelectorAll("#ex button").forEach(b=>b.onclick=()=>{$("inp").value=b.dataset.t;analyse()});
function analyse(){
const t=$("inp").value.toLowerCase().trim();const out=$("out");out.style.display="block";
if(!t){out.innerHTML='<p>Enter a complaint to analyse.</p>';return}
let best=-1,sc=0;C.forEach((x,i)=>{const s=x.k.filter(k=>t.includes(k)).length;if(s>sc){sc=s;best=i}});
if(best<0){out.innerHTML='<div class="res"><h3>No matching cluster</h3><p class="sub">This looks like a new type of complaint. It would be queued for manual review and may start a new cluster.</p></div>';return}
const x=C[best],hi=L=="hi";const rep=/baar|again|phir|still|fir|dobara|repeat|reopen/.test(t);
const conf=Math.min(95,62+sc*12);
out.innerHTML=`<div class="res"><h3>${hi?"क्लस्टर: ":"Cluster: "}${g(best,"n")}</h3><p class="sub">${hi?"मिलान का भरोसा "+conf+"%। "+(rep?'<span class="warn">दोहराई गई शिकायत।</span> ':'')+"प्राथमिकता: "+(rep||x.g>20?"उच्च":"सामान्य"):"Match confidence "+conf+"%. "+(rep?'<span class="warn">Repeat complaint detected.</span> ':'')+"Priority: "+(rep||x.g>20?"High":"Normal")+"."}</p></div>
<div class="res"><h3>${hi?"संभावित मूल कारण: ":"Likely root cause: "}${g(best,"cat")}</h3><p>${g(best,"cause")}</p></div>
<div class="res"><h3>${hi?"मिलती-जुलती पुरानी शिकायतें":"Similar past cases"}</h3><ul><li>${x.ex[0]} (Ward ${x.w[0]}, closed, reopened in 9 days)</li><li>${x.ex[1]} (Ward ${x.w[1]}, closed, reopened in 14 days)</li></ul></div>
<div class="res"><h3>${hi?"सुझाई गई रोकथाम":"Suggested prevention"}</h3><ul class="act">${g(best,"acts").map(a=>`<li>${a}</li>`).join("")}</ul></div>`}
$("go").onclick=analyse;

const TX={
en:{btn:"हिंदी",h1:"Fix the cause, not the complaint",intro:()=>src=="csv"?`Your file: ${total} complaints matched to cause clusters. Early warnings and reopen rates still show sample figures.`:"Sample data for 1,658 grievances across 12 wards. It groups complaints by underlying cause, shows where they repeat, and suggests what to change so they stop coming back.",
h2:["Use your own data","Top recurring clusters","Root-cause breakdown","Early warnings","Hotspot map by ward","Closure quality by office","Try a new complaint"],
sub:["Upload a CSV with a column of complaint text. A ward column (1 to 12) is optional. The file stays in your browser.","Tap a cluster to see its root cause and the recommended fix.","Share of all complaints by cause category.","Clusters growing faster than their normal weekly rate.","Complaints per week for the selected cluster. Darker means more.","Share of complaints closed and then reopened within 30 days. A high reopen rate suggests the fix did not hold.","Type or paste a complaint in Hindi, English, or Hinglish."],
h3:["Likely root cause","Where it concentrates","Recommended actions"],drop:"Expected drop in repeats:",go:"Analyse complaint",ai:"Analyse with Claude",ph:"e.g. Ward 12 mein 5 din se paani nahi aa raha"},
hi:{btn:"English",h1:"शिकायत नहीं, उसका कारण ठीक करें",intro:()=>src=="csv"?`आपकी फ़ाइल: ${total} शिकायतें कारण-क्लस्टर से मिलाई गईं। शुरुआती चेतावनी और दोबारा खुलने की दरें अभी नमूना आँकड़े हैं।`:"12 वार्डों की 1,658 शिकायतों का नमूना डेटा। यह शिकायतों को मूल कारण के आधार पर समूहित करता है, दिखाता है कि वे कहाँ दोहराई जाती हैं, और सुझाव देता है कि क्या बदला जाए ताकि वे लौटकर न आएँ।",
h2:["अपना डेटा इस्तेमाल करें","बार-बार आने वाले मुख्य क्लस्टर","मूल कारणों का विभाजन","शुरुआती चेतावनी","वार्ड के अनुसार हॉटस्पॉट","कार्यालय के अनुसार समाधान की गुणवत्ता","नई शिकायत आज़माएँ"],
sub:["शिकायत के टेक्स्ट वाले कॉलम की CSV अपलोड करें। वार्ड कॉलम (1 से 12) वैकल्पिक है। फ़ाइल आपके ब्राउज़र में ही रहती है।","किसी क्लस्टर पर टैप करके उसका मूल कारण और सुझाया गया समाधान देखें।","कारण श्रेणी के अनुसार कुल शिकायतों का हिस्सा।","वे क्लस्टर जो अपनी सामान्य साप्ताहिक दर से तेज़ बढ़ रहे हैं।","चुने गए क्लस्टर की प्रति सप्ताह शिकायतें। गहरा रंग यानी ज़्यादा।","बंद होकर 30 दिन के भीतर दोबारा खुली शिकायतों का हिस्सा। ऊँची दर का मतलब है कि समाधान टिका नहीं।","हिंदी, अंग्रेज़ी या हिंग्लिश में शिकायत लिखें या चिपकाएँ।"],
h3:["संभावित मूल कारण","कहाँ केंद्रित है","सुझाए गए कदम"],drop:"दोहराव में अपेक्षित कमी:",go:"शिकायत का विश्लेषण करें",ai:"Claude से विश्लेषण कराएँ",ph:"जैसे: वार्ड 12 में 5 दिन से पानी नहीं आ रहा"}};
function applyLang(){const x=TX[L];document.documentElement.lang=L;$("lang").textContent=x.btn;
document.querySelector("header h1").textContent=x.h1;$("intro").textContent=x.intro();
document.querySelectorAll("section h2:not(#dTitle)").forEach((e,i)=>e.textContent=x.h2[i]);
document.querySelectorAll("section > .sub:not(#dSub)").forEach((e,i)=>e.textContent=x.sub[i]);
document.querySelectorAll("#detail h3").forEach((e,i)=>e.textContent=x.h3[i]);
$("dropL").textContent=x.drop;$("go").textContent=x.go;$("ai").textContent=x.ai;$("inp").placeholder=x.ph;show()}
$("lang").onclick=()=>{L=L=="en"?"hi":"en";applyLang()};

function parseCSV(s){const r=[];let row=[],f="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c=='"'){if(s[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){row.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&s[i+1]=="\n")i++;row.push(f);f="";r.push(row);row=[]}else f+=c}if(f||row.length){row.push(f);r.push(row)}return r.filter(x=>x.some(y=>y.trim()))}
$("csv").onchange=async e=>{const file=e.target.files[0];if(!file)return;const msg=$("csvMsg"),hi=L=="hi";
const rows=parseCSV(await file.text());
if(rows.length<2){msg.textContent=hi?"फ़ाइल में पर्याप्त पंक्तियाँ नहीं हैं।":"The file needs a header row and at least one complaint.";return}
const head=rows[0].map(h=>h.trim().toLowerCase());
let ti=head.findIndex(h=>/complaint|text|description|grievance|details|शिकायत/.test(h));
if(ti<0){let len=0;ti=0;head.forEach((h,i)=>{const l=rows.slice(1,50).reduce((a,r)=>a+(r[i]||"").length,0);if(l>len){len=l;ti=i}})}
const wi=head.findIndex(h=>/ward|वार्ड/.test(h));
const cnt=C.map(()=>0),wc=C.map(()=>({}));let un=0;
rows.slice(1).forEach(r=>{const t=(r[ti]||"").toLowerCase();let b=-1,sc=0;C.forEach((x,i)=>{const s=x.k.filter(k=>t.includes(k)).length;if(s>sc){sc=s;b=i}});
if(b<0){un++;return}cnt[b]++;if(wi>=0){const w=parseInt((r[wi]||"").replace(/\D/g,""));if(w>=1&&w<=12)wc[b][w]=(wc[b][w]||0)+1}});
const sum=cnt.reduce((a,b)=>a+b,0);
if(!sum){msg.textContent=hi?"कोई शिकायत किसी क्लस्टर से मेल नहीं खाई। शिकायत के टेक्स्ट वाला कॉलम जाँचें।":"No complaint matched a known cluster. Check the complaint text column.";return}
C.forEach((x,i)=>{x.c=cnt[i];const top=Object.entries(wc[i]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(p=>+p[0]);if(top.length)x.w=top});
total=sum;src="csv";sel=cnt.indexOf(Math.max(...cnt));
msg.textContent=hi?`${rows.length-1} पंक्तियाँ पढ़ीं, ${sum} क्लस्टर से मिलीं, ${un} अवर्गीकृत।`:`${rows.length-1} rows read, ${sum} matched a cluster, ${un} unclassified.`;
applyLang()};

(async()=>{try{const s=await window.claude?.use("sample");if(!s)return;const b=$("ai");b.style.display="";
b.onclick=async()=>{const t=$("inp").value.trim(),out=$("out"),hi=L=="hi";out.style.display="block";
if(!t){out.textContent=hi?"पहले शिकायत लिखें।":"Enter a complaint first.";return}
out.textContent=hi?"Claude विश्लेषण कर रहा है…":"Claude is analysing…";
try{const r=await s.json(`You analyse citizen grievances for a city administration. Known clusters: ${C.map(x=>x.n+" (cause: "+x.cat+")").join("; ")}.\nComplaint: """${t}"""\nReply with only JSON: {"cluster":string,"symptom":string,"root_cause":string,"reasoning":string,"repeat_risk":"low"|"medium"|"high","actions":[string,string,string]}. symptom is what the citizen sees; root_cause is the service-delivery failure behind it. Write all values in ${hi?"Hindi (Devanagari)":"English"}. If no known cluster fits, set cluster to a new short name.`);
out.textContent="";
const add=(h,p,pre)=>{const d=document.createElement("div");d.className="res";const e=document.createElement("h3");e.textContent=h;const q=document.createElement("p");q.textContent=p;if(pre)q.style.whiteSpace="pre-line";d.append(e,q);out.append(d)};
add(hi?"क्लस्टर":"Cluster",r.cluster);add(hi?"लक्षण (जो नागरिक देखता है)":"Symptom (what the citizen sees)",r.symptom);add(hi?"मूल कारण":"Root cause",r.root_cause+" "+r.reasoning);add(hi?"दोहराव का जोखिम":"Repeat risk",r.repeat_risk);add(hi?"सुझाए गए कदम":"Suggested actions",(r.actions||[]).map((a,i)=>(i+1)+". "+a).join("\n"),true)
}catch(e){out.textContent=hi?"विश्लेषण नहीं हो सका। दोबारा कोशिश करें।":"Could not analyse. Try again."}}}catch(e){}})();

applyLang();
