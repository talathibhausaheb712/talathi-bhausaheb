/* तलाठी भाऊसाहेब — मुख्य प्रोग्राम (index.html मधून वेगळा काढला : मोबाईल ही फाईल जतन ठेवतो, त्यामुळे वेबसाईट पटकन उघडते) */
{
const CERTS=[
 ["तलाठी उत्पन्नाचा दाखला / स्वयंघोषणापत्र","शेतकऱ्यांसाठी — तलाठी भाऊसाहेबांकडून",1,"#income","अर्ज करा →"],
 ["तहसीलदार उत्पन्न दाखला","आपले सरकार वेबसाईटवरून — नोंदणी व अर्ज",1,"#tahsil","अर्ज करा →"],
 ["नॉन क्रीमी लेयर दाखला","आपले सरकार वेबसाईटवरून — नोंदणी व अर्ज",1,"#ncl","अर्ज करा →"],
 ["७/१२ उतारा व फेरफार नक्कल","७/१२, ८-अ, मालमत्ता पत्रक व डिजिटल फेरफार नक्कल — याच वेबसाईटवर पहा",1,"#satbara","७/१२ पहा →"],
 ["फेरफार व मोजणी नोटीस पहा","७/१२, मालमत्ता पत्रक व मोजणीच्या नोटीसा",1,"#ferfar","नोटीस पहा →"],
 ["दुष्काळ मदत 2026-27","",1,"#panchname","माहिती भरा →"],
 ["फार्मर आयडी / आयुष्मान कार्ड (आभा कार्ड) काढा","शासनाच्या अधिकृत वेबसाईटवरून — मोफत",1,"#idcard","कार्ड काढा →"],
 ["पीक पाहणी पहा","गावातील पीक पाहणीची माहिती — आपली चावडीवर",1,"#pikpahani","पीक पाहणी पहा →"],
 ["इतर दाखले","अधिवास, रहिवासी, जात, जन्म-मृत्यू, रेशन कार्ड व इतर सेवा",1,"#rahiwasi","दाखले पहा →"],
 ["हयातीचा दाखला","पेन्शन / योजनांसाठी हयात दाखला",-1]];
const mr=n=>String(n).replace(/\d/g,d=>"०१२३४५६७८९"[d]);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.getElementById("certs").innerHTML=CERTS.filter(c=>c[2]!==-1).map((c,i)=>c[2]===1
 ?`<a class="cert live" href="${c[3]}"><div class="cH"><span class="n">${mr(i+1)}</span><h3>${c[0]}</h3></div>${c[1]?`<p>${c[1]}</p>`:""}<span class="st">${c[4]}</span></a>`
 :`<div class="cert soon"><div class="cH"><span class="n">${mr(i+1)}</span><h3>${c[0]}</h3></div>${c[1]?`<p>${c[1]}</p>`:""}<span class="st">लवकरच सुरू</span></div>`).join("");
/* "पीक पाहणी पहा" कार्ड : थेट शासकीय आपली चावडी — पीक पाहणी (फेरफार नोटीस पानावरील पीक पाहणीचे बटणच वापरले जाते) */
document.getElementById("certs").addEventListener("click",e=>{const a=e.target.closest('a[href="#pikpahani"]');if(!a)return;e.preventDefault();const b=document.querySelector('[data-fnt="pp"]');if(b)b.click();setTimeout(()=>{const m=document.getElementById("chMsg");if(m)m.hidden=true},150)});

let VILLAGES=["हिरडगाव","घोडेगाव","इतर (स्वतः लिहा)"];
function refreshV(){if(role==="farmer"&&sess.farmer&&typeof FV!=="undefined"){VILLAGES=FV.list.map(x=>x.vil).concat(FV_O);return}
 const c=typeof myTS==="function"&&sess.talathi?myTS():null;const v=c?c.vils.slice():[...new Set(master.map(r=>r.v).filter(Boolean))];VILLAGES=v.concat("इतर (स्वतः लिहा)")}
/* सही-शिक्का */
const SGKEY="tb-sign-v1";let SG={img:"",auto:0};try{Object.assign(SG,JSON.parse(localStorage.getItem(SGKEY)||"{}"))}catch(e){}
const saveSG=()=>{try{localStorage.setItem(SGKEY,JSON.stringify(SG));return true}catch(e){return false}};
const okImg=u=>typeof u==="string"&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(u);
const KEY="tb-apps-v2",SKEY="tb-saja-v1";
let apps=[]; /* अर्ज आता Firebase सर्व्हरवरून येतात */
let saja={saja:"हिरडगाव",ta:"श्रीगोंदा",ji:"अहिल्यानगर",mouje:"हिरडगाव/घोडेगाव"};
try{Object.assign(saja,JSON.parse(localStorage.getItem(SKEY)||"{}"))}catch(e){}
/* शेतकरी यादी (master) आता संदर्भानुसार : तलाठी → फक्त आपल्या सजातील गावे; शेतकरी → फक्त निवडलेले गाव; लॉग इन नसल्यास रिकामी.
   legacy = या मोबाईलमध्ये आधी (सर्व्हरपूर्वी) अपलोड केलेली जुनी यादी — "सर्व्हरवर पाठवा" साठीच ठेवली आहे. */
let master=[],builtin=[],custom=false,legacy=[];try{legacy=JSON.parse(localStorage.getItem("tb-master-v1")||"[]");if(!Array.isArray(legacy))legacy=[]}catch(e){legacy=[]}
/* हिरडगाव/घोडेगावची मूळ यादी (farmers.json) आता सार्वजनिक नाही — ती तलाठींनी सर्व्हरवर अपलोड करायची (फक्त त्या गावांसाठी) */
const builtReady=Promise.resolve();
const saveM=()=>{try{legacy.length?localStorage.setItem("tb-master-v1",JSON.stringify(legacy)):localStorage.removeItem("tb-master-v1")}catch(e){}};
/* ===== गावनिहाय शेतकरी यादी (Firebase : vlist + vdata) ===== */
const BUILT_LOC={ji:"अहिल्यानगर",ta:"श्रीगोंदा"};
const FLKEY="tb-floc-v1";let FLOC={ji:"",ta:"",v:""};try{Object.assign(FLOC,JSON.parse(localStorage.getItem(FLKEY)||"{}"))}catch(e){}
const saveFLOC=()=>{try{localStorage.setItem(FLKEY,JSON.stringify(FLOC))}catch(e){}};
window.tbFloc=()=>FLOC;window.tbSetFloc=o=>{const ch=norm(o.ji)!==norm(FLOC.ji)||norm(o.ta)!==norm(FLOC.ta);FLOC={ji:norm(o.ji),ta:norm(o.ta),v:ch?"":norm(o.v!==undefined?o.v:FLOC.v)};saveFLOC();vdSync(true)};
const VD={lists:{},rows:{},err:""};
const vk=(ji,ta,v)=>[ji,ta,v].map(norm).join("|");
/* एका शेतकऱ्याची नोंद : [फार्मर आयडी, नाव, इंग्रजी नाव, गट, क्षेत्र, जुळणी, खाते क्र, सामाईक, फार्मर आयडी नाही] */
const vdUnpack=(v,R)=>R.map(r=>({v,fid:String(r[0]||""),nm:String(r[1]||""),en:String(r[2]||r[1]||""),gat:String(r[3]||""),area:String(r[4]||""),q:r[5]??2,khate:String(r[6]||""),joint:!!r[7],noid:r[8]?1:0}));
const vdPack=L=>L.filter(r=>norm(r.nm)).map(r=>[norm(r.fid),norm(r.nm),r.en&&norm(r.en)!==norm(r.nm)?norm(r.en):"",norm(r.gat),norm(r.area),r.q??2,norm(r.khate),r.joint?1:0,!norm(r.fid)?1:0]);
const isBuiltLoc=(ji,ta)=>norm(ji)===BUILT_LOC.ji&&norm(ta)===BUILT_LOC.ta;
async function vdVillages(ji,ta,fresh){ji=norm(ji);ta=norm(ta);const k=ji+"|"+ta;if(!ji||!ta)return[];if(VD.lists[k]&&!fresh)return VD.lists[k];
 let L=[];VD.err="";if(window.FB&&FBU){try{L=(await FB.vdList(ji,ta)).map(x=>({...x,src:"s",m0:x.src}))}catch(e){VD.err=e&&e.code||"net";console.error(e)}}
 if(isBuiltLoc(ji,ta)){await builtReady;[...new Set(builtin.map(r=>r.v).filter(Boolean))].forEach(v=>{if(!L.some(x=>norm(x.vil)===v))L.push({vil:v,n:builtin.filter(r=>r.v===v).length,src:"b"})})}
 L.sort((a,b)=>String(a.vil).localeCompare(String(b.vil),"mr"));if(!VD.err&&window.FB&&FBU)VD.lists[k]=L;return L}
async function vdEntryRows(e){const k=e.src+"|"+(e.id||e.vil)+"|"+(e.at||"");if(VD.rows[k])return VD.rows[k];
 const R=e.src==="s"?vdUnpack(e.vil,await FB.vdRows(e.id,e.parts)):(await builtReady,builtin.filter(r=>r.v===e.vil));return VD.rows[k]=R}
/* ===== शेतकऱ्यासाठी सुरक्षित शोध (Firebase : vs) =====
   शेतकऱ्याच्या फोनवर गावाची पूर्ण यादी किंवा पूर्ण फार्मर आयडी कधीही पाठवला जात नाही.
   यादी नावाच्या उच्चारानुसार छोट्या भागांत असते (पहिले नाव + "0x" : नावातील कोणताही शब्द); शेतकरी नाव टाकतो तेव्हा फक्त तो भाग येतो (आयडीचे शेवटचे ४ अंक).
   पूर्ण आयडी तलाठ्याच्या पडताळणीत आपोआप भरला जातो. */
let VQ={on:0};
const fidMask=f=>{f=String(f||"");return f.length>4?"X".repeat(f.length-4)+f.slice(-4):f};
const fidMk=f=>/^X+.{4}$/.test(String(f||""));
const fidEq=(a,b)=>{a=String(a||"");b=String(b||"");return a===b||((fidMk(a)||fidMk(b))&&a.length===b.length&&a.slice(-4)===b.slice(-4))};
const vqWord=n=>norm(n).replace(/^(श्रीमती|श्री|सौ|कै|चि|कु|डॉ|shri|smt|mr|mrs)(\.\s*|\s+)/i,"").split(/[\s.]+/)[0]||"";
/* "0x" भाग : नावातील कोणताही शब्द (पहिले / वडिलांचे / आडनाव) ज्या व्यंजनाने सुरू होतो त्यानुसार */
const vqAll0=sk=>/(^|,)0[a-z0](,|$)/.test(String(sk||""));window.vqAll0=vqAll0;
const vqDev=w=>devSk(String(w).replace(/[ंँ़]/g,"").replace(/[ङञणनम]्(?=[क-यर-ह])(?!य)/g,"")).slice(0,2)||"0";
function vqKeys(w){if(!/[a-z]/i.test(w))return[vqDev(w)];
 const l=String(w).toLowerCase().replace(/[^a-z]/g,"").replace(/^hr/,"r"),K=[latSk(l).slice(0,2),latSk(l.replace(/[nm](?=[bcdfghjklmnpqrstvwxz])/g,"")).slice(0,2)];
 try{if(window.toMr)K.push(vqDev(toMr(l)))}catch(e){}
 return[...new Set(K.map(k=>k||"0"))]}
/* ===== नावाचा शोध : पहिले नाव, वडिलांचे नाव, आडनाव — कोणताही शब्द, कोणत्याही क्रमाने, मराठी किंवा इंग्रजी अक्षरांत =====
   nmRom : नावाचे सोपे उच्चार-रूप (भाऊसाहेब → bausaheb ; bhau → bau), म्हणजे "bhau" टाकले की भाऊ व भाऊसाहेब दोन्ही जुळतात */
const DRC={"क":"k","ख":"k","ग":"g","घ":"g","ङ":"n","च":"c","छ":"c","ज":"j","झ":"j","ञ":"n","ट":"t","ठ":"t","ड":"d","ढ":"d","ण":"n","त":"t","थ":"t","द":"d","ध":"d","न":"n","प":"p","फ":"p","ब":"b","भ":"b","म":"m","य":"y","र":"r","ऱ":"r","ल":"l","ळ":"l","व":"v","श":"s","ष":"s","स":"s","ह":"h"},
 DRV={"अ":"a","आ":"a","ा":"a","इ":"i","ई":"i","ि":"i","ी":"i","उ":"u","ऊ":"u","ु":"u","ू":"u","ए":"e","े":"e","ऐ":"ai","ै":"ai","ओ":"o","ो":"o","औ":"au","ौ":"au","ऋ":"ri","ृ":"ri","ॲ":"a","ॅ":"a","ऑ":"o","ॉ":"o"};
const NRC=new Map();
function nmRom(w){w=String(w||"");let c=NRC.get(w);if(c!==undefined)return c;let o="";
 if(/[ऀ-ॿ]/.test(w)){let p=0;for(const ch of w.replace(/ज्ञ/g,"\u0001")){
   if(ch==="\u0001"||DRC[ch]){if(p)o+="a";o+=DRC[ch]||"dny";p=1}else if(ch==="्")p=0;else if(DRV[ch]){o+=DRV[ch];p=0}else if(ch==="ं"){if(p)o+="a";o+="n";p=0}else if(ch==="ः"||ch==="ँ"||ch==="़");else{if(p)o+="a";p=0}}}
 else o=w.toLowerCase().replace(/[^a-z]/g,"").replace(/gny|^gy/g,"dny").replace(/ksh|x/g,"ks").replace(/kru(?=s)/g,"kri").replace(/ck|q/g,"k").replace(/z/g,"j").replace(/w/g,"v").replace(/f/g,"p").replace(/sh/g,"s").replace(/([kgcjtdpb])h+/g,"$1").replace(/ee|ii/g,"i").replace(/oo|uu/g,"u").replace(/a+/g,"a");
 o=o.replace(/a+/g,"a").replace(/m(?=[pb])/g,"n").replace(/([bcdfghjklmnprstvy])\1+/g,"$1");
 if(NRC.size>60000)NRC.clear();NRC.set(w,o);return o}
const nmDv=w=>w.replace(/ी/g,"ि").replace(/ू/g,"ु").replace(/ई/g,"इ").replace(/ऊ/g,"उ").replace(/ण/g,"न").replace(/ळ/g,"ल").replace(/[शष]/g,"स").replace(/[ँ़]/g,"");
const nmSplit=s=>String(s||"").toLowerCase().split(/[\s.,()\/\-]+/).filter(Boolean);
/* एका शब्दाची जुळणी : ४ = तसाच, ३ = उच्चार, २ = मधला "अ" सोडून, १ = नावाच्या मध्ये, ०.५ = अंदाजे (फक्त दुसरे काही न मिळाल्यास), ० = नाही */
function nmWord(q,n){if(n.startsWith(q))return 4;const D=/[ऀ-ॿ]/,qd=D.test(q),nd=D.test(n);
 if(qd&&nd){if(nmDv(n).startsWith(nmDv(q)))return 3}
 else{const a=nmRom(q),b=nmRom(n);if(a&&q.length>1&&b.startsWith(a))return 3;const na=z=>z.replace(/a/g,"").replace(/m(?=[pb])/g,"n"),x=na(a),y=na(b);if(x.length>2&&y.startsWith(x))return 2}
 if(!VQ.on&&q.length>1&&(n.includes(q)||(q.length>2&&qd===nd?false:q.length>2&&nmRom(n).includes(nmRom(q)))))return 1;
 const k=qd?devSk(q):latSk(q),s=nd?devSk(n):latSk(n);
 return k.length>1&&(s.startsWith(k)||(k.length>=4&&s.length>=4&&lev1(s.slice(0,k.length+1),k)))?(k.length>2&&!qd?2:.5):0}
/* नाव (r.nm / r.en) शोधाशी जुळते का : ० = नाही ; जास्त अंक = जास्त जवळचे. पहिल्या शब्दापासून जुळल्यास थोडे वर */
function nmScore(W,r){if(!W.length)return 0;const c=r._nw&&r._nw[0]===r.nm?r._nw:(r._nw=[r.nm,nmSplit(r.nm),r.en&&r.en!==r.nm?nmSplit(r.en):null]);let best=0;
 for(let i=1;i<3;i++){const N=c[i];if(!N)continue;let lo=9,sum=0;for(let j=0;j<W.length&&lo;j++){let b=0;for(let m=0;m<N.length;m++){const s=nmWord(W[j],N[m]);if(s){const t=s+(m===j?.2:0)+(N[m].length===W[j].length&&s>2?.1:0);if(t>b)b=t}}if(b<lo)lo=b;sum+=b}
  if(lo){const t=lo*10+sum/W.length;if(t>best)best=t}}return best}
function nmFind(raw,L){const W=nmSplit(norm(raw)),R=[];L.forEach((r,i)=>{const s=nmScore(W,r);if(s)R.push([s,i,r])});
 const X=R.some(x=>x[0]>=10)?R.filter(x=>x[0]>=10):R;return X.sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(x=>x[2])}
/* 🔍 शेतकरी शोध : नाव / आडनाव / गट नंबर / फार्मर आयडी — ७/१२, तहसीलदार अर्ज, पंचनामा व उत्पन्न दाखला सर्वांसाठी हाच */
const fmFind=raw=>{const t=en(raw).toLowerCase();return/\d/.test(t)&&/^[0-9\/\-अबकड]+$/.test(t)?master.filter(r=>String(r.gat||"").split(",").some(k=>{k=en(k).toLowerCase().trim();return k===t||k.startsWith(t+"/")})||(t.length>=4&&String(r.fid).includes(t))):nmFind(raw,master)};
function fmBox(q,out,pick,more){let tm=0;q.placeholder="🔍 नाव, आडनाव किंवा गट नंबर";q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{const raw=norm(q.value);if(!raw){out.innerHTML="";return}const w=vqAsk(raw,()=>{if(norm(q.value)===raw)q.oninput()});if(w){out.innerHTML=`<p style="margin:8px 0 0">${w}</p>`;return}
  const r=fmFind(raw).slice(0,20),m=more?more(raw):null;out.innerHTML=(r.length?r.map((x,i)=>`<div class="hit"><div><b>${esc(x.nm)}</b></div><div class="m">${esc(x.v||"")} · गट ${esc(x.gat||"-")} · क्षेत्र ${esc(x.area||"-")} हे.आर.</div><button type="button" class="btn g sm" data-fm="${i}">निवडा</button></div>`).join(""):m&&m.h?"":`<p style="margin:8px 0 0">${master.length||VQ.on?"सापडले नाही.":noListMsg()}</p>`)+(m?m.h:"");
  if(m&&m.b)m.b();out.querySelectorAll("[data-fm]").forEach(b=>b.onclick=()=>{const h=pick(r[+b.dataset.fm]);if(h!==undefined)out.innerHTML=h})},200)}}
window.nmNames=(raw,L)=>nmFind(raw,L.map(nm=>({nm}))).map(r=>r.nm);
/* packed rows → {भागाचे नाव : [[नाव, इंग्रजी नाव, आयडीचे शेवटचे ४ अंक (झाकलेला), गट, क्षेत्र, जुळणी]]} */
window.vqShards=rows=>{const G=new Map();vdUnpack("",rows).forEach(r=>{const k=r.nm+"|"+r.fid;let g=G.get(k);if(!g)G.set(k,g={nm:r.nm,en:r.en!==r.nm?r.en:"",fid:r.fid,q:r.q,gat:[],ar:[]});if(r.gat&&!g.gat.includes(r.gat))g.gat.push(r.gat);if(norm(r.area))g.ar.push(r.area)});
 const S={};G.forEach(g=>{const N=g.ar.map(x=>parseFloat(en(x))),area=N.length&&N.every(x=>!isNaN(x))?String(+N.reduce((a,b)=>a+b,0).toFixed(4)):g.ar.join(" + "),row=[g.nm,g.en,fidMask(g.fid),g.gat.join(", "),area,g.q];
  new Set([g.nm,g.en].filter(Boolean).flatMap(n=>{const w=vqWord(n);return /[a-z]/i.test(w)?vqKeys(w).slice(0,2):vqKeys(w)})).forEach(k=>(S[k]=S[k]||[]).push(row));
  new Set([g.nm,g.en].filter(Boolean).flatMap(n=>nmSplit(n).filter(w=>w.length>1).flatMap(w=>/[a-z]/i.test(w)?vqKeys(w).slice(0,2):vqKeys(w))).map(k=>"0"+k[0])).forEach(k=>(S[k]=S[k]||[]).push(row))});
 /* सर्व्हरची मर्यादा (१ MB) ओलांडणारा भाग वगळणे */
 Object.keys(S).forEach(k=>{if(/^0./.test(k)&&new Blob([JSON.stringify(S[k])]).size>950000)delete S[k]});return S};
/* शोधासाठी लागणारा भाग आणणे. परत : दाखवायचा संदेश (अजून तयार नाही) किंवा "" (master तयार आहे) */
function vqAsk(raw,cb){const Q=VQ;if(!Q.on)return"";raw=norm(raw);const t=en(raw);
 if(/\d/.test(t))return"सुरक्षेसाठी येथे फार्मर आयडी किंवा गट क्रमांकाने शोध होत नाही — आपले <b>नाव किंवा आडनाव</b> टाका (उदा. रामेश्वर).";
 const w=nmSplit(raw).find(x=>x.length>1&&!/^(श्रीमती|श्री|सौ|कै|चि|कु|डॉ|shri|smt|mr|mrs)$/.test(x))||"";if(w.length<2)return"नावाची किंवा आडनावाची किमान २ अक्षरे टाका.";
 /* नवीन याद्या : कोणत्याही शब्दासाठी एकच भाग. जुन्या (अजून न बदललेल्या) याद्या : फक्त पहिले नाव */
 const K=[...new Set(Q.all?vqKeys(w).map(k=>"0"+k[0]):vqKeys(w).flatMap(k=>k.length>1||k==="0"?[k]:[...Q.sk].filter(x=>x[0]===k)))];
 const need=K.filter(k=>Q.sk.has(k)&&Q.got[k]!==1);if(!need.length)return"";
 if(need.some(k=>Q.got[k]==="x")){need.forEach(k=>{if(Q.got[k]==="x")delete Q.got[k]});return"यादी आली नाही — इंटरनेट तपासून पुन्हा टाइप करा."}
 Promise.all(need.map(k=>Q.got[k]||(Q.got[k]=FB.vqGet(Q.id,k).then(R=>{if(VQ!==Q)return;Q.got[k]=1;
   const have=new Set(master.map(r=>r.nm+"|"+r.fid)),add=R.map(r=>({v:Q.vil,nm:String(r[0]||""),en:String(r[1]||r[0]||""),fid:String(r[2]||""),gat:String(r[3]||""),area:String(r[4]||""),q:r[5]??2,khate:"",joint:false,noid:r[2]?0:1})).filter(r=>!have.has(r.nm+"|"+r.fid));if(add.length)master=master.concat(add)})
   .catch(e=>{console.warn("vq",e);Q.got[k]="x"})))).then(()=>{if(VQ===Q&&cb)cb()});
 return"⏳ शोधत आहे…"}
/* शेतकऱ्याच्या गावाची नोंद : थेट एकच नोंद वाचणे (पूर्वी तालुक्यातील सर्व गावांच्या नोंदी वाचल्या जात) */
async function vdOne(ji,ta,v){if(!window.FB||!FBU)return null;VD.err="";try{const x=await FB.vdOne(ji,ta,v);if(x)return{...x,src:"s"}}catch(e){VD.err=e&&e.code||"net";return null}
 const L=await vdVillages(ji,ta),k=MATCH.devSkel(norm(v));let b=null,bs=0;L.forEach(x=>{const s=norm(x.vil)===norm(v)?2:MATCH.sim(k,MATCH.devSkel(norm(x.vil)));if(s>bs){bs=s;b=x}});return bs>=0.85?b:null}
/* जुन्या याद्या एकदाच नवीन पद्धतीत बदलणे (अपलोड करणारे तलाठी लॉग इन करतील तेव्हा आपोआप) */
const VQC=new Set();
async function vqUp(E){for(const e of E){if(!e.id||!FBU||e.by!==FBU.uid||vqAll0(e.sk)||!e.n||VQC.has(e.id))continue;VQC.add(e.id);
 try{await FB.vqPut(e.id,vqShards(vdPack(await vdEntryRows(e))),e.sk||"",1)}catch(x){console.warn("vqUp",e.vil,x&&x.code)}}}
/* तलाठी पडताळणी : झाकलेल्या आयडीवरून यादीतील पूर्ण आयडी (नाव व शेवटचे ४ अंक जुळले तरच) */
function fidFull(a){const f=String(a&&a.fid||"");if(!fidMk(f))return f;
 const C=master.filter(r=>r.fid&&!fidMk(r.fid)&&fidEq(r.fid,f)),n=norm(a.nm).toLowerCase(),u=L=>[...new Set(L.map(r=>r.fid))];
 const e=u(C.filter(r=>[r.nm,r.en].some(x=>norm(x).toLowerCase()===n)));if(e.length===1)return e[0];
 const w=u(C.filter(r=>norm(r.v)===norm(a.v)&&vqDev(vqWord(r.nm))===vqDev(vqWord(a.nm))));return w.length===1&&!e.length?w[0]:f}
/* आत्ताच्या लॉग इननुसार यादी कोणती हवी */
function ctxNow(){const ts=typeof myTS==="function"?myTS():null;
 if(sess.talathi)return{k:"t",key:"t|"+sess.talathi+"|"+(FBU&&FBU.uid||"")+"|"+(ts?[ts.ji,ts.ta,ts.vils.join(",")].join("|"):"")};
 if(sess.farmer)return{k:"f",key:"f|"+(FLOC.v&&FLOC.v!=="__o"?vk(FLOC.ji,FLOC.ta,FLOC.v):"")};return{k:"",key:""}}
let CTX="",CTXW="",VDT={vils:[],mine:[]};
async function vdLoad(c){if(c.k==="f"){if(!FLOC.v||FLOC.v==="__o")return[];const e=await vdOne(FLOC.ji,FLOC.ta,FLOC.v);if(!e||!e.n)return[];
  if(typeof e.sk==="string"&&FB.vqGet){const R=[];R.vq={on:1,id:e.id,vil:e.vil,n:e.n,sk:new Set(e.sk.split(",").filter(Boolean)),all:vqAll0(e.sk),got:{}};return R}
  /* अजून न बदललेली जुनी यादी : नवीन सर्व्हर-नियम लागू होईपर्यंतच चालते; स्क्रीनवर आयडी झाकलेला */
  {const R=(await vdEntryRows(e)).map(r=>({...r,fid:fidMask(r.fid)}));R.vq={on:0,vil:e.vil};return R}}
 if(c.k==="t"){const ts=myTS();let mine=[];if(window.FB&&FBU&&FBU.kind==="staff"){try{mine=(await FB.vdMine()).filter(x=>x.src!=="m").map(x=>({...x,src:"s",m0:x.src}))}catch(e){VD.err=e&&e.code||"net"}}
  let E=mine.slice();if(ts){const L=await vdVillages(ts.ji,ts.ta,true);if(!VD.err&&FBU&&FBU.kind==="staff"&&FB.vxFix)setTimeout(()=>FB.vxFix(ts.ji,ts.ta,L.filter(x=>x.id)).catch(e=>console.warn("vxFix",e&&e.code)),4000);const vs=ts.vils.map(norm),sk=vs.map(v=>MATCH.devSkel(v)),same=v=>vs.includes(norm(v))||sk.some(k=>MATCH.sim(k,MATCH.devSkel(norm(v)))>=0.9);L.forEach(x=>{if(same(x.vil)&&!E.some(y=>(y.id&&y.id===x.id)||(norm(y.vil)===norm(x.vil)&&norm(y.dist||ts.ji)===norm(x.dist||ts.ji))))E.push(x)})}
  VDT.mine=mine;VDT.vils=E;const R=await Promise.all(E.map(e=>vdEntryRows(e).catch(()=>[])));setTimeout(()=>vqUp(mine),3000);return R.flat()}
 return[]}
/* संदर्भ बदलला असेल तर यादी पुन्हा आणणे; आल्यावर पान ताजे करणे */
function vdSync(force){const c=ctxNow();if(!force&&(c.key===CTX||c.key===CTXW))return;if(force){Object.keys(VD.rows).forEach(k=>{if(k.startsWith("s|"))delete VD.rows[k]});VD.lists={};if(typeof FV!=="undefined")FV.key=""}
 CTXW=c.key;if(c.key!==CTX){master=[];VQ={on:0};VDT={vils:[],mine:[]}}
 vdLoad(c).then(R=>{if(CTXW!==c.key)return;CTX=c.key;CTXW="";master=R;VQ=R.vq||{on:0};vdAfter()}).catch(e=>{console.error(e);if(CTXW!==c.key)return;CTX=c.key;CTXW="";master=[];VQ={on:0};vdAfter()})}
window.vdSync=vdSync;
function vdAfter(){const pg=(location.hash||"#home").slice(1);
 if(pg==="income"){if(!window._dirty)render();else{const dl=document.getElementById("dlN");if(dl)dl.innerHTML=nameOpts();vdPick()}}
 if(pg==="panchname"&&window.pnPrep)try{pnPrep()}catch(e){}
 const vd=document.querySelector("[data-vdfold]");if(vd&&window.vdMount)vdMount(vd)}
const vdLoading=()=>!!CTXW;
const nameOpts=()=>[...new Set(master.flatMap(r=>r.en&&r.en!==r.nm?[r.nm,r.en]:[r.nm]))].slice(0,4000).map(n=>`<option value="${esc(n)}">`).join("");
const noListMsg=()=>vdLoading()?"⏳ शेतकरी यादी सर्व्हरवरून येत आहे…":sess.talathi?"आपल्या सजातील गावांची शेतकरी यादी अजून अपलोड केलेली नाही — “📁 संपूर्ण गावाची माहिती” टॅबमध्ये अपलोड करा."
 :sess.farmer?(FLOC.v?"आपल्या गावाची शेतकरी यादी तलाठी भाऊसाहेबांनी अजून अपलोड केलेली नाही — माहिती स्वतः भरा.":"आधी वरती आपले गाव निवडा — मग त्या गावातील शेतकरी शोधता येतील."):"शेतकरी यादी पाहण्यासाठी आधी लॉग इन करा.";
/* जिल्हा → तालुके (राज्यातील सर्व) */
const allDist=()=>(window._DIST||[]).slice();
const talsOfD=d=>{const T=(window._TALS||{})[norm(d)]||[];const M=(typeof MHT!=="undefined"&&MHT[norm(d)])||[];return[...new Set(T.concat(M))]};
const distOpts=(cur,ph)=>`<option value="">${ph||"— जिल्हा निवडा —"}</option>`+[...new Set(allDist().concat(cur&&!allDist().includes(cur)?[cur]:[]))].map(d=>`<option ${d===cur?"selected":""}>${esc(d)}</option>`).join("");
const talOpts=(d,cur)=>{const T=talsOfD(d);return `<option value="">${d?"— तालुका निवडा —":"आधी जिल्हा निवडा"}</option>`+T.concat(cur&&!T.includes(cur)?[cur]:[]).map(t=>`<option ${t===cur?"selected":""}>${esc(t)}</option>`).join("")};
window.tbDistOpts=distOpts;window.tbTalOpts=talOpts;
/* जिल्हा + तालुका : सर्व फॉर्ममध्ये हेच. to = जिल्हा बदलल्यावर आपोआप बदलणाऱ्या तालुक्याचा id */
const jiBox=(id,cur,to,dis)=>`<select id="${id}" data-kh="ji" ${to?"data-to=1":""} ${dis?"disabled":""}>${distOpts(cur||"")}</select>`,
 taBox=(id,ji,cur,dis,more)=>`<select id="${id}" data-kh="ta" ${ji&&!dis?"":"disabled"}>${talOpts(ji||"",cur||"")}${more||""}</select>`,
 locRow=(D,T,ji,ta,o={})=>`<div class="row lr"><div><label for="${D}" style="margin-top:0">${o.a||""}जिल्हा</label>${jiBox(D,ji,o.own?"":T,o.dis)}</div><div><label for="${T}" style="margin-top:0">${o.b||""}तालुका</label>${taBox(T,ji,ta,o.dis)}</div></div>`;
document.addEventListener("change",e=>{const d=e.target,T=d&&d.dataset&&d.dataset.to&&d.closest(".row").querySelector("[data-kh=ta]");if(T){T.innerHTML=talOpts(d.value,"");T.disabled=!d.value}},true);
/* ===== शेतकरी : आपले गाव निवडा (जिल्हा → तालुका → गाव → यादीतून नाव) ===== */
let FV={key:"",list:[],loading:0,err:""};
/* महाराष्ट्रातील सर्व महसुली गावे — LGD (lgdirectory.gov.in) यादी, villages-mh.json (तालुका निवडल्यावरच एकदा येते) */
/* वेगासाठी : संपूर्ण राज्याची यादी (१.८ MB) एकदम न आणता फक्त निवडलेल्या जिल्ह्याची छोटी फाईल (vil-क्रमांक.json) आणली जाते */
const LGDN=["अहिल्यानगर","अकोला","अमरावती","बीड","भंडारा","बुलढाणा","चंद्रपूर","छत्रपती संभाजीनगर","धाराशिव","धुळे","गडचिरोली","गोंदिया","हिंगोली","जळगाव","जालना","कोल्हापूर","लातूर","मुंबई उपनगर","नागपूर","नांदेड","नंदुरबार","नाशिक","पालघर","परभणी","पुणे","रायगड","रत्नागिरी","सांगली","सातारा","सिंधुदुर्ग","सोलापूर","ठाणे","वर्धा","वाशिम","यवतमाळ"],LGDX={},LGDP={},LGDT={};
const lgdOK=ji=>!!LGDT[norm(ji)];
const lgdLoad=ji=>{const k=norm(ji);if(LGDT[k])return Promise.resolve(LGDX);const i=LGDN.indexOf(k);if(i<0){LGDT[k]=1;return Promise.resolve(LGDX)}
 return LGDP[k]||(LGDP[k]=fetch("vil-"+i+".json?v=20261214").then(r=>r.ok?r.json():null).then(j=>{if(j&&j[k])LGDX[k]=j[k];LGDT[k]=1;return LGDX}).catch(()=>{LGDT[k]=1;delete LGDP[k];return LGDX}))};
/* ===== गावांच्या नावांची आपोआप दुरुस्ती =====
   तलाठींनी आपल्या सजातील गावाचे नाव बरोबर लिहिले आणि ते LGD यादीतील गावाशी (उच्चारानुसार) जुळले, तर तेच बरोबर नाव
   सर्व्हरवर (vname/{LGD कोड}) जतन होते — मग त्या तालुक्यातील सर्वांना यादीत दुरुस्त नाव दिसते. */
const VNC={},VNP={},vnKey=(ji,ta)=>norm(ji)+"|"+norm(ta);
const vnFetch=(ji,ta)=>{const k=vnKey(ji,ta);if(VNC[k])return Promise.resolve(VNC[k]);if(VNP[k])return VNP[k];if(!window.FB||!FB.vnList)return Promise.resolve({});
 return VNP[k]=FB.vnList(norm(ji),norm(ta)).then(L=>{const o={};L.forEach(x=>{if(x.mr)o[x.id]=x.mr});VNC[k]=o;delete VNP[k];return o}).catch(()=>{delete VNP[k];return{}})};
const vnGet=(ji,ta,cb)=>{const k=vnKey(ji,ta);if(VNC[k])return VNC[k];vnFetch(ji,ta).then(o=>{if(cb&&Object.keys(o).length)cb()});return{}};
window.tbVnReset=()=>{Object.keys(VNC).forEach(k=>delete VNC[k])};
/* नावे LGD गावांशी जुळवून दुरुस्ती जतन करणे (फक्त तलाठी / तहसीलदार / master) */
/* LGD यादीतील सर्वात जवळचे गाव : उच्चार-सांगाडा (अनुस्वार दुर्लक्षित) + बरोबरी झाल्यास मूळ अक्षरांची तुलना ; संशय असल्यास null */
const vnStrip=x=>norm(x).replace(/[ंँ]/g,"");
/* "वडगाव २", "नवीन वडगाव" हे नवीन गाव आहे — जुन्या "वडगाव" चे नाव बदलायचे नाही */
const vnNew=x=>(String(x||"").match(/[0-9०-९]+|नवीन|नवे|नवी|जुने|जुनी/g)||[]).map(en).sort().join();
function vnBest(L,name){const t=vnStrip(name),k=MATCH.devSkel(t),C=[],nw=vnNew(t);
 L.forEach(x=>{if(vnNew(x.mr)!==nw&&vnNew(x.mr0)!==nw)return;const sk=Math.max(x.mr?MATCH.sim(k,MATCH.devSkel(vnStrip(x.mr))):0,x.mr0?MATCH.sim(k,MATCH.devSkel(vnStrip(x.mr0))):0,x.en?MATCH.sim(k,MATCH.engSkel(x.en)):0);
  if(sk>=0.85)C.push({x,sk,rw:Math.max(x.mr?MATCH.sim(t,vnStrip(x.mr)):0,x.mr0?MATCH.sim(t,vnStrip(x.mr0)):0)})});
 if(!C.length)return null;C.sort((a,b)=>b.sk-a.sk||b.rw-a.rw);const a=C[0],b=C[1];
 if(b&&a.sk-b.sk<0.05&&a.rw-b.rw<0.15)return null;return a.x}
async function vnAuto(ji,ta,names){if(!window.FB||!FBU||FBU.kind!=="staff")return[];LGDD=await lgdLoad(ji);
 const L=lgdSync(ji,ta)||[],C=await vnFetch(ji,ta),out=[];
 for(const raw of names){const t=norm(raw);if(!t||!/[ऀ-ॿ]/.test(t))continue;if(L.some(x=>norm(x.mr)===t))continue;
  const best=vnBest(L,t);if(!best)continue;if(C[best.code]===t)continue;
  try{await FB.vnSet(best.code,{mr:t,en:best.en,dist:norm(ji),tal:norm(ta)});C[best.code]=t;out.push({from:best.mr0||best.mr,to:t})}catch(e){console.error(e)}}
 return out}
window.tbVnAuto=vnAuto;
let LGDD=null;const lgdSync=(ji,ta,cb)=>{if(!LGDD||!lgdOK(ji)){lgdLoad(ji).then(d=>{LGDD=d;cb&&cb()});return null}
 const C=vnGet(ji,ta,cb);
 const t=LGDD[norm(ji)]&&LGDD[norm(ji)][norm(ta)];return t?t.split(";").map(x=>{let[c,mr,en]=x.split("|");const mr0=mr||"";if(C[c])mr=C[c];return{code:+c,mr:mr||"",mr0,en:en||"",v:mr||en,l:mr&&en?`${mr} (${en})`:(mr||en)}}).sort((a,b)=>a.l.localeCompare(b.l,"mr")):[]};
window.tbLgdSync=lgdSync;
/* गावांची निवड-यादी (select) : LGD गावे + "इतर" ; निवडलेले नाव यादीत नसल्यास ते वर दाखवले जाते */
const LGD_O="__o";
window.tbVilSelect=(id,ji,ta,cur,ph,skip,cb)=>{const L=lgdSync(ji,ta,cb);if(L===null)return `<select id="${id}" data-kh="v" disabled><option value="">⏳ गावांची यादी येत आहे…</option></select>`;
 const sk=(skip||[]).map(norm),inL=cur&&L.some(x=>norm(x.v)===norm(cur));
 return `<select id="${id}" data-kh="v" ${ji&&ta?"":"disabled"}><option value="">${ji&&ta?(ph||"— गाव निवडा —"):"आधी जिल्हा व तालुका निवडा"}</option>${cur&&!inL?`<option value="${esc(cur)}" selected>${esc(cur)}</option>`:""}${L.filter(x=>!sk.includes(norm(x.v))).map(x=>`<option value="${esc(x.v)}" ${inL&&norm(x.v)===norm(cur)?"selected":""}>${esc(x.l)}</option>`).join("")}<option value="${LGD_O}">इतर (यादीत नाही — स्वतः लिहा)</option></select>`};
/* आधी जतन केलेले जुने/चुकीचे गावाचे नाव (उदा. कोलगाव) → यादीतील दुरुस्त नाव (कोळगांव). दुरुस्त्या (vname) आल्यानंतरच — नाहीतर तलाठींनी बरोबर लिहिलेले नाव LGD च्या चुकीच्या नावात बदलू नये */
window.tbVilFix=(ji,ta,name)=>{if(!name||!ji||!ta||!VNC[vnKey(ji,ta)])return name;const L=lgdSync(ji,ta);if(!L||!L.length)return name;const t=norm(name);
 if(L.some(x=>norm(x.v)===t)||!/[ऀ-ॿ]/.test(t))return name;const best=vnBest(L,t);return best?best.v:name};
window.tbVilFixReady=(ji,ta,cb)=>{if(!ji||!ta)return true;const ok=!!VNC[vnKey(ji,ta)]&&LGDD&&lgdOK(ji);if(!ok){lgdLoad(ji).then(d=>{LGDD=d;return vnFetch(ji,ta)}).then(()=>{if(VNC[vnKey(ji,ta)]&&cb)cb()})}return ok};
async function lgdVils(ji,ta){const[D,C]=await Promise.all([lgdLoad(ji),vnFetch(ji,ta)]),t=D&&D[norm(ji)]&&D[norm(ji)][norm(ta)];if(!t)return[];
 return t.split(";").map(x=>{const[c,mr,en]=x.split("|");return{code:+c,mr:C[c]||mr||"",en:en||""}})}
/* तलाठींनी अपलोड केलेली गावे (U) + LGD ची सर्व गावे (G) एकत्र : एकाच गावाची दोन नावे असल्यास एकच नोंद (तलाठींचे नाव) */
function fvMerge(U,G){const out=[],used=new Set(),us=U.map(u=>MATCH.devSkel(norm(u.vil)));
 /* आधी तंतोतंत नाव ; उच्चारानुसार जुळणी फक्त उरलेल्यांसाठी (सारख्या नावांच्या गावांची अदलाबदल होऊ नये) */
 const ex=new Map();G.forEach(g=>{const i=U.findIndex((u,i)=>!used.has(i)&&norm(u.vil)===norm(g.mr));if(i>=0){used.add(i);ex.set(g,i)}});
 G.forEach(g=>{if(ex.has(g)){const u=U[ex.get(g)];out.push({...u,label:`${u.vil}${g.en?` (${g.en})`:""}`,code:g.code});return}const ks=[g.mr?MATCH.devSkel(g.mr):"",g.en?MATCH.engSkel(g.en):""].filter(Boolean);let bi=-1,bs=0;
  us.forEach((x,i)=>{if(used.has(i))return;ks.forEach(k=>{const sc=MATCH.sim(k,x);if(sc>bs){bs=sc;bi=i}})});
  if(bi>=0&&bs>=0.85){used.add(bi);out.push({...U[bi],label:`${U[bi].vil}${g.en?` (${g.en})`:""}`,code:g.code})}
  else out.push({vil:g.mr||g.en,label:g.mr&&g.en?`${g.mr} (${g.en})`:(g.mr||g.en),src:"l",n:0,code:g.code})});
 U.forEach((u,i)=>{if(!used.has(i))out.push({...u,label:u.vil})});
 return out.sort((a,b)=>String(a.label).localeCompare(String(b.label),"mr"))}
function fvEnsure(){const k=norm(FLOC.ji)+"|"+norm(FLOC.ta);if(!FLOC.ji||!FLOC.ta){FV={key:"",list:[],loading:0,err:""};return}
 if(FV.key===k&&(FV.loading||FV.list.length||FV.done))return;FV={key:k,list:[],loading:1,err:""};
 let XT=[];lgdVils(FLOC.ji,FLOC.ta).catch(()=>[]).then(async G=>{let X=null;if(window.FB&&FBU&&FB.vxGet)try{X=await FB.vxGet(FLOC.ji,FLOC.ta);if(FV.key===k)fmSet(FLOC.ji,FLOC.ta,X)}catch(e){console.warn("vx",e&&e.code)}
  if(X)XT=X.filter(x=>x.t&&!x.n).map(x=>norm(x.vil)).filter(Boolean);
  return[X?X.filter(x=>x.n).map(x=>({...x,src:"s"})):await vdVillages(FLOC.ji,FLOC.ta),G]}).then(([L,G])=>{if(FV.key!==k)return;
  FV.list=fvMerge(L.filter(x=>!(x.src==="s"&&!x.n)),G);/* तलाठींनी टाइप केलेले नवीन सजे / गावे (LGD यादीत नसलेली) शेतकऱ्यांनाही */
  if(XT.length){const ns=FV.list.map(x=>[norm(x.vil),vnNew(x.vil),MATCH.devSkel(norm(x.vil))]),add=XT.filter(v=>{const k=MATCH.devSkel(v),w=vnNew(v);return!ns.some(n=>n[0]===v||n[1]===w&&MATCH.sim(k,n[2])>=0.85)});if(add.length){FV.list=FV.list.concat([...new Set(add)].map(v=>({vil:v,label:v,src:"l",n:0}))).sort((a,b)=>String(a.label).localeCompare(String(b.label),"mr"))}}if(FLOC.v&&FLOC.v!=="__o"&&!FV.list.some(x=>norm(x.vil)===norm(FLOC.v)))FV.list.unshift({vil:FLOC.v,label:FLOC.v,src:"l",n:0});FV.loading=0;FV.done=1;FV.err=VD.err;refreshV();vdPick()}).catch(()=>{if(FV.key!==k)return;FV.loading=0;FV.done=1;vdPick()})}
const FV_O="इतर (यादीत नाही — स्वतः लिहा)";
function fvHTML(){fvEnsure();const has=FLOC.ji&&FLOC.ta,L=FV.list,cur=FLOC.v==="__o"?FV_O:FLOC.v;
 const inList=cur&&L.some(x=>norm(x.vil)===norm(cur));
 const info=!has?"":FV.loading?`<p style="font-size:14px;color:var(--mute);margin:6px 0 0">⏳ ता. ${esc(FLOC.ta)} मधील गावांची यादी येत आहे…</p>`
  :!L.length?`<p class="note" style="font-size:14px;margin:8px 0 0">ता. ${esc(FLOC.ta)} मधील गावांची यादी उपलब्ध नाही. “${FV_O}” निवडून गावाचे नाव लिहा व माहिती स्वतः भरा.</p>`
  :!cur||cur===FV_O?""
  :vdLoading()?`<p style="font-size:14px;color:var(--mute);margin:4px 0 0">⏳</p>`
  :master.length||VQ.on?`<p style="font-size:15px;color:var(--g);margin:4px 0 0;font-weight:700">✓ यादी उपलब्ध</p>`:"";
 return `<div class="card" id="fvCard" style="border:2px solid var(--p);margin:8px 0 6px;padding:8px 12px 10px">
  <h4 style="margin:0 0 2px"><span class="step">१</span>गाव निवडा</h4>
  ${has?`<p style="font-size:15px;margin:0 0 4px">जिल्हा : <b>${esc(FLOC.ji)}</b> · तालुका : <b>${esc(FLOC.ta)}</b> <button type="button" class="btn o sm" id="fvCh" style="margin-left:6px;min-height:32px;padding:0 12px">बदला</button></p>`:""}
  <div id="fvLoc" ${has?"hidden":""}>${locRow("fvD","fvT",FLOC.ji,FLOC.ta)}
   <div class="err" id="fvE"></div><button type="button" class="btn g sm" id="fvS" style="margin-top:8px">जतन करा</button></div>
  ${has?`<select id="v" data-kh="v" aria-label="गाव" ${FV.loading?"disabled":""}><option value="">— गाव निवडा —</option>${L.map(x=>`<option value="${esc(x.vil)}" ${inList&&norm(x.vil)===norm(cur)?"selected":""}>${esc(x.label||x.vil)}${x.src!=="l"&&x.n?" ✓ यादी उपलब्ध":""}</option>`).join("")}<option ${cur===FV_O?"selected":""}>${FV_O}</option></select>
  <input id="vOther" placeholder="गावाचे नाव लिहा" ${cur===FV_O?"":"hidden"} style="margin-top:8px">`:`<select id="v" hidden><option value=""></option></select><input id="vOther" hidden>`}
  <div id="fvInfo">${info}</div></div>`}
function vdPick(){const c=document.getElementById("fvCard");if(!c)return;const vo=document.getElementById("vOther"),keep=vo?vo.value:"";
 const t=document.createElement("div");t.innerHTML=fvHTML();c.replaceWith(t.firstElementChild);const n=document.getElementById("vOther");if(n&&keep)n.value=keep;fvBind();minSync()}
/* 🔍 शोध-बॉक्स (जिल्हा, तालुका, गाव, मंडळ, शेतकरी) : khoj.js मध्ये — सर्व ठिकाणी तोच */
/* ⌨️ मोबाईल कीबोर्ड (Gboard) उघडल्यावर : सर्व शोध-बॉक्स (गाव, शेतकरी, ७/१२ नाव शोध, पंचनामे, बाजार, संघटना…) लगेच वर सरकतात
   म्हणजे खाली येणारी नावांची यादी कीबोर्डखाली लपत नाही; Back दाबून कीबोर्ड बंद केला की पान लगेच पूर्वीच्या जागी.
   वेग : वाट न पाहता बॉक्सवर दाबताच एका झटक्यात (smooth नाही) सरकते; कीबोर्ड उघडल्यानंतर फक्त यादीची उंची जुळवली जाते. */
(()=>{const vv=window.visualViewport,H=()=>vv?vv.height:innerHeight;let base=H(),open=false,savedY=null,blurT=0,raf=0;
 const css=document.createElement("style");css.textContent=`body.kbOpen #nav{display:none!important}body.kbOpen{padding-bottom:100vh!important}`;document.head.appendChild(css);
 const typ=el=>el&&(el.tagName==="TEXTAREA"||(el.tagName==="INPUT"&&!/^(checkbox|radio|file|button|submit|range|color|hidden)$/.test(el.type)));
 const isSrch=el=>!!(el.closest(".tbc")||el.type==="search"||el.dataset.kbtop);
 let barH=-1;const topBar=()=>{if(barH<0){const h=document.querySelector("header,.top"),cs=h&&getComputedStyle(h);barH=cs&&(cs.position==="fixed"||cs.position==="sticky")?h.offsetHeight:0}return barH+8};
 const go=d=>{if(Math.abs(d)>3)scrollTo(0,scrollY+d)};
 const place=()=>{raf=0;const el=document.activeElement;if(!typ(el))return;const r=el.getBoundingClientRect(),vh=H(),want=topBar();
  if(isSrch(el)){go(r.top-want);const c=el.closest(".tbc"),L=c&&c.querySelector(".tbcL");
   if(L){const kbH=open?0:Math.round(vh*0.42);L.style.maxHeight=Math.max(150,Math.min(320,vh-kbH-want-r.height-16))+"px"}}
  else if(r.top<want||r.bottom>vh-12)go(r.top-Math.max(want,(vh-r.height)/2-40))};
 const soon=()=>{if(!raf)raf=requestAnimationFrame(place)};
 const kbOff=()=>{open=false;document.body.classList.remove("kbOpen");document.querySelectorAll(".tbcL").forEach(L=>L.style.maxHeight="");
  if(savedY!==null){const y=savedY;savedY=null;scrollTo(0,y)}};
 document.addEventListener("focusin",e=>{const el=e.target;if(!typ(el)||!matchMedia("(pointer:coarse)").matches)return;clearTimeout(blurT);if(savedY===null)savedY=scrollY;
  if(isSrch(el)){document.body.classList.add("kbOpen");place()}else soon()});
 document.addEventListener("focusout",()=>{clearTimeout(blurT);blurT=setTimeout(()=>{if(!typ(document.activeElement))kbOff()},120)});
 const onR=()=>{const h=H();if(h>base)base=h;if(h<base*0.8){if(!open){open=true;document.body.classList.add("kbOpen")}soon()}
  else if(open){const el=document.activeElement;kbOff();if(typ(el)&&isSrch(el))el.blur()}};
 (vv||window).addEventListener("resize",onR,{passive:true});addEventListener("orientationchange",()=>{base=0;barH=-1;setTimeout(()=>{base=H()},500)})})();
function fvBind(){const $=id=>document.getElementById(id);if(!$("fvCard"))return;
 const ch=$("fvCh");if(ch)ch.onclick=()=>{$("fvLoc").hidden=!$("fvLoc").hidden};
 $("fvS").onclick=()=>{const ji=$("fvD").value,ta=$("fvT").value;if(!ji)return $("fvE").textContent="जिल्हा निवडा.";if(!ta)return $("fvE").textContent="तालुका निवडा.";
  window.tbSetFloc({ji,ta});if(window.FB&&FBU&&FBU.kind==="farmer")FB.fprofSave(FBU.mob,FLOC).catch(()=>{});vdPick()};
 /* "इतर" मध्ये लिहिलेले नाव यादीतील गावाशी (उच्चारानुसार) जुळले तर तेच गाव आपोआप निवडणे */
 {const vo=$("vOther");if(vo)vo.addEventListener("change",()=>{const t=norm(vo.value);if(!t||!FV.list.length)return;const k=/[ऀ-ॿ]/.test(t)?MATCH.devSkel(t):MATCH.engSkel(t);let best=null,bs=0,sec=0;
  FV.list.forEach(x=>{if(vnNew(x.vil)!==vnNew(t))return;const lab=String(x.label||x.vil),m=lab.match(/\(([^()]*)\)\s*$/),sc=Math.max(MATCH.sim(k,MATCH.devSkel(norm(x.vil))),m?MATCH.sim(k,MATCH.engSkel(m[1])):0);if(sc>bs){sec=bs;bs=sc;best=x}else if(sc>sec)sec=sc});
  if(best&&bs>=0.85&&bs-sec>=0.05){FLOC.v=best.vil;saveFLOC();vdSync();vdPick();const i=document.getElementById("fvInfo");if(i)i.insertAdjacentHTML("afterbegin",`<p class="ok" style="font-size:14px;margin:8px 0 0">आपण लिहिलेले “${esc(t)}” हे यादीतील <b>${esc(best.label||best.vil)}</b> हे गाव आहे — ते निवडले.</p>`)}})}
 const v=$("v");if(v&&(!v.hidden||v.dataset.combo))v.addEventListener("change",()=>{const o=v.value===FV_O;$("vOther").hidden=!o;if(o&&v.dataset.kq)$("vOther").value=v.dataset.kq;FLOC.v=o?"__o":v.value;saveFLOC();
  if(window.FB&&FBU&&FBU.kind==="farmer")FB.fprofSave(FBU.mob,{...FLOC,v:o?"":FLOC.v}).catch(()=>{});
  const q=$("q");if(q){q.value="";const r=$("qres");if(r)r.innerHTML=""}vdSync();vdPick()})}
const norm=x=>String(x??"").replace(/\s+/g," ").trim();
/* वेग : यादीचा निर्देशांक (फार्मर आयडी / नावानुसार) एकदाच बनवणे — प्रत्येक शोधाला ३००० ओळी पुन्हा पुन्हा तपासाव्या लागत नाहीत */
let GIX=null;function gIndex(){if(GIX&&GIX.m===master&&GIX.n===master.length)return GIX;const ix={m:master,n:master.length,fid:new Map(),nm:new Map()},add=(M,k,r)=>{if(!k)return;let a=M.get(k);if(!a)M.set(k,a=[]);if(!a.includes(r))a.push(r)};
 master.forEach(r=>{add(ix.fid,norm(r.fid).toLowerCase(),r);add(ix.nm,norm(r.nm).toLowerCase(),r);add(ix.nm,norm(r.en).toLowerCase(),r)});return GIX=ix}
function groupsBy(key,val){const t=norm(val).toLowerCase(),IX=gIndex();
 const rows=key==="fid"||key==="nm"?(IX[key].get(t)||[]):master.filter(r=>norm(r[key]).toLowerCase()===t);const g={};
 rows.forEach(r=>{const k=r.nm+"|"+r.fid;(g[k]=g[k]||{nm:r.nm,en:r.en,fid:r.fid,v:r.v,q:r.q??2,gat:[],area:[]});g[k].gat.push(r.gat);g[k].area.push(r.area)});
 return Object.values(g).map(x=>{const a=x.area.filter(z=>norm(z));const nums=a.map(z=>parseFloat(en(z)));const ok=a.length&&nums.every(n=>!isNaN(n));
  return{nm:x.nm,en:x.en,fid:x.fid,v:x.v,q:x.q,gat:x.gat.filter(Boolean).join(", "),land:ok?String(+(nums.reduce((p,q)=>p+q,0)).toFixed(4)):a.join(" + ")}})}
function loadSheet(rows){ /* rows = array of arrays; पहिली ओळ शीर्षक */
 if(!rows.length)return 0;const h=rows[0].map(c=>norm(c).toLowerCase());
 const find=(re,d)=>{const i=h.findIndex(c=>re.test(c));return i<0?d:i};
 const iF=find(/फार्मर|farmer|आय\s*डी|id/,0),iN=find(/नाव|name/,1),iG=find(/गट|gat|सर्वे|survey/,2),iA=find(/क्षेत्र|area|हेक्टर/,3);
 const looksHead=h.some(c=>/नाव|name|गट|farmer|फार्मर/.test(c));
 master=rows.slice(looksHead?1:0).map(r=>({fid:norm(r[iF]),nm:norm(r[iN]),gat:norm(r[iG]),area:norm(r[iA])})).filter(r=>r.nm);custom=true;saveM();return master.length}
function loadXLSX(){return window.XLSX?Promise.resolve():new Promise((ok,no)=>{const t=document.createElement("script");t.src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";t.onload=ok;t.onerror=no;document.body.appendChild(t)})}
const save=()=>{try{localStorage.setItem(SKEY,JSON.stringify(saja))}catch(e){};if(fbOn())fbPush()};
const SVK="tb-savpin-v1",SVT="tb-savtal-v1";
let _mailU=null;
const MAILIN='type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="100" placeholder="उदा. name@gmail.com"';
let ML={};/* पान ताजे झाले तरी उघडलेला फोल्डर व टाइप केलेला ईमेल तसाच राहावा */
const MOK="tb-mailok-v1",MSKIP="tb-mailskip-v1";
let role="farmer",sess=(()=>{let o={farmer:null,talathi:null};try{Object.assign(o,JSON.parse(localStorage.getItem("tb-sess-v1")||"{}"))}catch(e){}
 return new Proxy(o,{set(t,k,v){t[k]=v;try{localStorage.setItem("tb-sess-v1",JSON.stringify(t))}catch(e){}if(v==null&&window.fbLocalOut)fbLocalOut(k);return true}})})(),otp=null,otpMob="",view=null,tmode="reg";
const isOther=()=>role==="talathi"&&tmode==="other";
const box=document.getElementById("box");
const en=s=>String(s??"").replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)).replace(/[,\s]/g,"");
/* रक्कम → मराठी अक्षरी */
const W="शून्य एक दोन तीन चार पाच सहा सात आठ नऊ दहा अकरा बारा तेरा चौदा पंधरा सोळा सतरा अठरा एकोणीस वीस एकवीस बावीस तेवीस चोवीस पंचवीस सव्वीस सत्तावीस अठ्ठावीस एकोणतीस तीस एकतीस बत्तीस तेहेतीस चौतीस पस्तीस छत्तीस सदतीस अडतीस एकोणचाळीस चाळीस एक्केचाळीस बेचाळीस त्रेचाळीस चव्वेचाळीस पंचेचाळीस सेहेचाळीस सत्तेचाळीस अठ्ठेचाळीस एकोणपन्नास पन्नास एक्कावन्न बावन्न त्रेपन्न चोपन्न पंचावन्न छप्पन्न सत्तावन्न अठ्ठावन्न एकोणसाठ साठ एकसष्ट बासष्ट त्रेसष्ट चौसष्ट पासष्ट सहासष्ट सदुसष्ट अडुसष्ट एकोणसत्तर सत्तर एकाहत्तर बाहत्तर त्र्याहत्तर चौऱ्याहत्तर पंचाहत्तर शहात्तर सत्याहत्तर अठ्ठ्याहत्तर एकोणऐंशी ऐंशी एक्याऐंशी ब्याऐंशी त्र्याऐंशी चौऱ्याऐंशी पंच्याऐंशी शहाऐंशी सत्त्याऐंशी अठ्ठ्याऐंशी एकोणनव्वद नव्वद एक्याण्णव ब्याण्णव त्र्याण्णव चौऱ्याण्णव पंच्याण्णव शहाण्णव सत्त्याण्णव अठ्ठ्याण्णव नव्व्याण्णव".split(" ");
function words(n){n=Math.floor(+n);if(!(n>=0))return"";if(n===0)return"शून्य रुपये फक्त";const p=[];
 const cr=Math.floor(n/1e7);n%=1e7;const l=Math.floor(n/1e5);n%=1e5;const h=Math.floor(n/1e3);n%=1e3;const s=Math.floor(n/100);n%=100;
 if(cr)p.push((cr<100?W[cr]:words(cr).replace(" रुपये फक्त",""))+" कोटी");if(l)p.push(W[l]+" लाख");if(h)p.push(W[h]+" हजार");
 if(s)p.push((s===1?"एक":W[s])+"शे");if(n)p.push(W[n]);return p.join(" ")+" रुपये फक्त"}
function years(){const d=new Date(),y=d.getMonth()>=3?d.getFullYear():d.getFullYear()-1;return[y-3,y-2,y-1].map(x=>mr(x)+"/"+mr(x+1))}

/* चाचणीसाठी OTP बंद — अ‍ॅप्लिकेशन पूर्ण झाल्यावर true करा */
const OTP_ON=false;
const TEST_MOB=""; // लॉगिन बॉक्स रिकामा — प्रत्येकजण आपला नंबर टाकतो
function loginHTML(){
 if(role==="farmer")return fqHTML();
 const t=role==="farmer"?"शेतकरी":"तलाठी";
 return `<h3>${t} लॉग इन</h3>`+fbLoginHTML("staff","lg");
}
/* उत्पन्नाचा नियम: १ एकरपर्यंत किंवा जमीन नसल्यास ₹६०,०००; त्यापुढे प्रत्येक एकराला ₹१०,००० वाढ (प्रमाणात, हजारात पूर्णांक) */
const HA2AC=2.47105,FKEY="tb-formula-v1";
const FDEF={min:60000,upto:1,per:10000,prop:1,round:1000,dec:10,step:1};
let F={...FDEF};try{Object.assign(F,JSON.parse(localStorage.getItem(FKEY)||"{}"))}catch(e){}
const saveF=()=>{try{localStorage.setItem(FKEY,JSON.stringify(F))}catch(e){}};
/* सूत्र तलाठींच्या मोबाईलमध्ये + सर्व्हरवर (तालुका अनुक्रमणिकेत गावासमोर). शेतकऱ्याला त्याने निवडलेल्या गावाच्या तलाठींचे सूत्र लागते ; तलाठींनी जतन केले नसल्यास मूळ सूत्र */
const fmOk=f=>f&&+f.min>0&&+f.upto>=0&&+f.per>=0&&+f.dec>=0&&+f.dec<100;
let VXF={key:"",L:[]};
function farF(){const v=norm(FLOC.v);if(!v||v==="__o"||VXF.key!==norm(FLOC.ji)+"|"+norm(FLOC.ta))return FDEF;let e=VXF.L.find(x=>norm(x.vil)===v);
 if(!e){const k=MATCH.devSkel(v);e=VXF.L.find(x=>MATCH.devSkel(norm(x.vil))===k)}return e?{...FDEF,...e.f}:FDEF}
const Fx=()=>role==="farmer"?farF():F;
const fmSet=(ji,ta,X)=>{VXF={key:norm(ji)+"|"+norm(ta),L:(X||[]).filter(x=>fmOk(x.f))}};
/* तलाठी लॉग इन : सर्व्हरवरील सूत्र घेणे ; सर्व्हरवर नसल्यास या मोबाईलमध्ये आधी जतन केलेले पाठवणे */
async function fmPull(){const c=myTS();if(!c||tPend()||!window.FB||!FB.fmSave||!FBU)return;const u=FBU.uid;try{const X=await FB.vxGet(c.ji,c.ta)||[];if(!FBU||FBU.uid!==u)return;
  if(FB.tlSet){const nt=c.vils.map(norm).filter(v=>v&&!X.some(x=>x.t&&norm(x.vil)===v)).map(v=>({id:(X.find(x=>norm(x.vil)===v)||{}).id,vil:v,t:1}));if(nt.length)FB.tlSet(c.ji,c.ta,nt).catch(e=>console.warn("tlSet",e&&e.code))}
  const e=X.find(x=>fmOk(x.f)&&norm(x.vil)===norm(c.saja))||X.find(x=>fmOk(x.f)&&c.vils.some(v=>norm(v)===norm(x.vil)));
  if(e){const n={...FDEF,...e.f};if(JSON.stringify(n)!==JSON.stringify({...FDEF,...F})){F=n;saveF();if(role==="talathi"&&tmode==="formula"&&!view&&!window._dirty)render()}
   /* नंतर जोडलेल्या गावांनाही तेच सूत्र */const no=c.vils.filter(v=>!X.some(x=>x.f&&norm(x.vil)===norm(v)));if(no.length)await FB.fmSave(c.ji,c.ta,no,n)}
  else{let own=null;try{own=localStorage.getItem(FKEY)}catch(z){}if(own&&fmOk(F))await FB.fmSave(c.ji,c.ta,c.vils,F)}}catch(e){console.warn("fmPull",e&&e.code)}}
const rnd=v=>{const F=Fx();return F.round?Math.round(v/F.round)*F.round:Math.round(v)};
function acres(land){const h=parseFloat(en(land));return isNaN(h)?0:h*HA2AC}
function ruleIncome(land){const F=Fx(),ac=acres(land);if(ac<=F.upto)return F.min;const x=F.prop?ac-F.upto:Math.floor(ac-F.upto);return rnd(F.min+F.per*x)}
/* मागील वर्षांचे उत्पन्न: i=0 (२ वर्षांपूर्वी), i=1 (मागील वर्ष), i=2 (चालू वर्ष) */
function yearIncome(cur,i){if(i===2)return cur;const F=Fx(),k=1-F.dec/100,back=2-i;return rnd(cur*(F.step?Math.pow(k,back):k))}
const rs=n=>"₹"+mr(Number(n).toLocaleString("en-IN"));
function incRows(a,other){const far=role==="farmer"&&!a,mode=a?.mode||1,rah=a&&a.rah===false?0:1;
 return `<div id="incBox" data-mode="${mode}" data-rah="${rah}"${far?' data-far="1"':""}><div class="tabs" role="tablist" style="margin:18px 0 4px"><button type="button" class="tab ${mode===1?"on":""}" data-ym="1">१ वर्षाचा उत्पन्नाचा दाखला</button><button type="button" class="tab ${mode===3?"on":""}" data-ym="3">३ वर्षांचा उत्पन्नाचा दाखला</button></div>`+
 /* अहवालाचा प्रकार : रहिवासी अहवालासह उत्पन्न अहवाल (दोन सही-शिक्के) किंवा फक्त उत्पन्न अहवाल (एक सही-शिक्का) */
 `<div${far&&isSelf()?" hidden":""}><div style="font-weight:700;font-size:15px;margin:12px 0 4px">अहवालाचा प्रकार</div><div class="tabs repT" role="tablist" style="margin:0 0 4px"><button type="button" class="tab ${rah?"on":""}" data-rh="1">रहिवाशी अहवालासह<br>उत्पन्न अहवाल</button><button type="button" class="tab ${rah?"":"on"}" data-rh="0">उत्पन्न अहवाल<br>रहिवाशी अहवालाशिवाय</button></div></div>`+
 (far?`<p id="rule" hidden></p>`:other?`<p class="note" style="margin:10px 0 0;font-size:15px">इतर कामासाठीचा दाखला: उत्पन्न आपोआप भरत नाही, किमान मर्यादाही नाही — तुम्हाला द्यायचे ते उत्पन्न लिहा.</p>`:`<p id="rule" class="note" style="margin:10px 0 0;font-size:15px"></p>`)+
 years().map((y,i)=>far?`<div class="incUp incF${i<2?" prev":""}" ${i<2&&mode===1?"hidden":""}><b class="yh">सन ${y} <small>${i===2?"(चालू वर्ष)":"(मागील वर्ष)"}</small></b><div><label for="i${i}">उत्पन्न ₹</label><input id="i${i}" inputmode="numeric" data-auto="${isSelf()?0:1}"${isSelf()?' placeholder="रक्कम"':""}></div><div><label for="s${i}">उत्पन्न स्रोत</label><input id="s${i}" value="शेती"></div><div><label>अक्षरी</label><p id="w${i}" class="wb"></p></div></div>`:`<div class="row3 incUp${i<2?" prev":""}" ${i<2&&mode===1?"hidden":""}><div><label for="i${i}">सन ${y} — उत्पन्न ₹ ${i===2?(other||far?"<small>(चालू वर्ष)</small>":`<small>(चालू वर्ष, किमान ${rs(F.min)})</small>`):`<small>(मागील वर्ष${other?"":`, ${mr(F.dec)}% कमी`})</small>`}</label><input id="i${i}" inputmode="numeric" placeholder="${other?"उत्पन्न लिहा":""}" value="${esc(a?.inc?.[i]?.amt)}" data-auto="${far?1:(other||a?.inc?.[i]?.amt?0:1)}" ></div>
 <div><label for="s${i}">उत्पन्न स्रोत</label><input id="s${i}" value="${esc(a?.inc?.[i]?.src??"शेती")}"></div><div><label>अक्षरी</label><p id="w${i}" style="margin:12px 0 0;font-size:15px;color:var(--mute)"></p></div></div>`).join("")+(a&&!far&&!other?ovrHTML(a,mode):"")+(far&&!isSelf()?`<p id="minL" style="color:var(--r);font-weight:700;font-size:15px;line-height:1.4;margin:8px 0 0">${minTxt()}</p>`:"")+`</div>`}
/* किमान उत्पन्न : चालू वर्षाला सूत्रातील किमान, मागील वर्षांना त्याच किमानावर सूत्राची घट. (नोकरदार व स्वयंघोषणापत्राला लागू नाही) */
const minTxt=()=>`सर्व शेतकऱ्यांसाठी किमान उत्पन्न ${rs(farF().min)} आहे. यापेक्षा कमी उत्पन्नाचा दाखला तलाठी कार्यालयात जाऊन घ्यावा.`;
const minOn=()=>role==="farmer"&&!!document.getElementById("minL"),minOf=i=>yearIncome(+farF().min,i);
function minSync(){const p=document.getElementById("minL");if(p){p.innerHTML=minTxt();autoInc()}}
function minFix(f,i){if(!minOn())return;const v=en(f.value).replace(/[,\s]/g,""),m=minOf(i);if(v!==""&&+v>=m){f.value=String(+v);f._u&&f._u();return}
 if(v===""){f.dataset.auto="1";autoInc();return}f.value=m;f._u&&f._u();const p=document.getElementById("minL");p.animate&&p.animate([{background:"#ffd9d9"},{background:"transparent"}],1500)}
/* तलाठी पडताळणी : सूत्राऐवजी वेगळे उत्पन्न (इतर कामासाठीच्या दाखल्यासारखे) — येथे टाकले की वरचे आपोआप आलेले उत्पन्न लपते व हेच दाखल्यावर येते */
function ovrHTML(a,mode){const on=!!a.ovr;return `<details id="ovrBox" class="card" style="margin:16px 0 4px;border:2px dashed var(--p);padding:10px 12px" ${on?"open":""}>
 <summary style="cursor:pointer;font-weight:800;font-size:16px;list-style:none;display:flex;gap:8px;align-items:flex-start"><span style="font-size:24px;line-height:1">📁</span><span>किंवा आपण ठरवलेल्या उत्पन्नापेक्षा वेगळे उत्पन्न — इतर कामासाठीच्या उत्पन्न दाखल्यासाठीचे उत्पन्न टाका</span></summary>
 <p class="note" style="font-size:14px;margin:10px 0 6px">येथे टाकलेल्या उत्पन्नाला <b>कोणतेही सूत्र लागू होत नाही</b> (किमान मर्यादा, एकरानुसार वाढ, मागील वर्षे १०% कमी — काहीही नाही). येथे रक्कम टाकताच वरचे आपोआप आलेले उत्पन्न लपते आणि <b>अंतिम दाखल्यावर व स्वयंघोषणापत्रात हेच उत्पन्न येते</b>. अर्जदाराची जुनी सही निघते; त्याने “माझे दाखले” मध्ये नवीन सही केल्यावरच त्याला दाखला मिळतो. येथील रक्कम पुसली की वरचे उत्पन्न परत येते.</p>
 ${years().map((y,i)=>`<div class="row3${i<2?" prev":""}" ${i<2&&mode===1?"hidden":""}><div><label for="o${i}">सन ${y} — उत्पन्न ₹</label><input id="o${i}" inputmode="numeric" placeholder="उत्पन्न लिहा" value="${on?esc(a.inc?.[i]?.amt):""}"></div>
 <div><label for="os${i}">उत्पन्न स्रोत</label><input id="os${i}" value="${esc((on&&a.inc?.[i]?.src)||"शेती")}"></div><div><label>अक्षरी</label><p id="ow${i}" style="margin:12px 0 0;font-size:15px;color:var(--mute)"></p></div></div>`).join("")}</details>`}
function ovrOn(){const b=document.getElementById("ovrBox");if(!b)return false;return [0,1,2].some(i=>{const o=document.getElementById("o"+i);return o&&!o.closest("[hidden]")&&en(o.value).trim()})}
function ovrSync(){const ib=document.getElementById("incBox");if(ib)ib.classList.toggle("ovrOn",ovrOn())}
const readMode=()=>+(document.getElementById("incBox")?.dataset.mode||1);
const readRah=()=>(document.getElementById("incBox")?.dataset.rah||"1")!=="0";
function bindWords(){if(!document.getElementById("i0"))return;
 const ib=document.getElementById("incBox");ib.querySelectorAll("[data-ym]").forEach(b=>b.onclick=()=>{ib.dataset.mode=b.dataset.ym;
  ib.querySelectorAll("[data-ym]").forEach(x=>x.classList.toggle("on",x===b));ib.querySelectorAll(".prev").forEach(r=>r.hidden=b.dataset.ym==="1")});
 [0,1,2].forEach(i=>{const f=document.getElementById("i"+i),o=document.getElementById("w"+i);const u=()=>o.textContent=en(f.value)?words(en(f.value)):"";f.oninput=()=>{f.dataset.auto="0";u()};f._u=u;u();f.addEventListener("change",()=>minFix(f,i))});
 if(document.getElementById("ovrBox"))[0,1,2].forEach(i=>{const f=document.getElementById("o"+i),o=document.getElementById("ow"+i);const u=()=>{o.textContent=en(f.value)?words(en(f.value)):"";ovrSync()};f.oninput=u;u()});
 ib.querySelectorAll("[data-ym]").forEach(b=>b.addEventListener("click",ovrSync));
 ib.querySelectorAll("[data-rh]").forEach(b=>b.onclick=()=>{ib.dataset.rah=b.dataset.rh;ib.querySelectorAll("[data-rh]").forEach(x=>x.classList.toggle("on",x===b))});
 const L=document.getElementById("land");if(L){L.addEventListener("input",autoInc);autoInc()}}
function autoInc(){const L=document.getElementById("land"),r=document.getElementById("rule");if(!L||!r)return;
 const F=Fx(),land=L.value.trim(),ac=acres(land),amt=ruleIncome(land);
 [0,1,2].forEach(i=>{const f=document.getElementById("i"+i);if(f.dataset.auto!=="0"){f.value=yearIncome(amt,i);f._u&&f._u()}});
 const far=role==="farmer";if(r.hidden){r.innerHTML="";return}
 r.innerHTML=land?`जमीन ${esc(mr(land))} हे.आर. = सुमारे <b>${mr(ac.toFixed(2))} एकर</b> → चालू वर्षाचे उत्पन्न <b>${rs(amt)}</b>${ac<=F.upto?` (${mr(F.upto)} एकरपर्यंत किमान रक्कम)`:` (${rs(F.min)} + ${mr(F.upto)} एकरपुढील ${mr((ac-F.upto).toFixed(2))} एकर × ${rs(F.per)})`}. ३ वर्षांच्या दाखल्यात मागील वर्षे ${F.step?"दरवर्षी":"प्रत्येकी"} ${mr(F.dec)}% कमी.${far?" <b>उत्पन्न सूत्रानुसार ठरते, बदलता येत नाही.</b>":" गरज असल्यास रक्कम बदलता येते."}`
  :`जमीन नसल्यास किंवा ${mr(F.upto)} एकरपर्यंत असल्यास उत्पन्न <b>${rs(F.min)}</b>. जमीन टाकली की उत्पन्न आपोआप भरेल.${far?" <b>उत्पन्न सूत्रानुसार ठरते, बदलता येत नाही.</b>":""}`}
function readInc(){if(ovrOn())return years().map((y,i)=>{const amt=en(document.getElementById("o"+i).value).trim();return{y,amt,src:document.getElementById("os"+i).value.trim(),w:amt?words(amt):""}});
 return years().map((y,i)=>{const amt=en(document.getElementById("i"+i).value);return{y,amt,src:document.getElementById("s"+i).value.trim(),w:amt?words(amt):""}})}
let fmode="";/* "" = अजून प्रकार निवडलेला नाही — खालील अर्ज बंद */
/* ===== 📁 अर्ज करा उत्पन्न दाखल्यासाठी : ३ उपप्रकार — शेतकरी / नोकरदार / स्वयंघोषणापत्र ===== */
const KINDS=[["new","🌾","शेतकऱ्यांसाठी उत्पन्नाचा दाखला","तलाठी भाऊसाहेब पडताळणी करून दाखला देतात"],["job","💼","नोकरदारांसाठी उत्पन्नाचा दाखला","नोकरदार / पगारदार व्यक्तींसाठी"],["self","✍️","उत्पन्न दाखल्यासाठी स्वयं घोषणापत्र","(तलाठी उत्पन्न अहवालाची गरज नाही, फक्त काही जिल्ह्यांसाठी)"]];
const isSelf=()=>role==="farmer"&&fmode==="self";
const kindGo=()=>{const b=document.getElementById("box");if(b)b.scrollIntoView({behavior:"smooth",block:"start"})};
function kindRender(){const b=document.getElementById("incKind");if(!b)return;b.hidden=role!=="farmer"||!!view;if(b.hidden){b.innerHTML="";return}
 const cur=KINDS.find(k=>k[0]===fmode);
 b.innerHTML=`<div class="ikF"><div class="ikH"><span class="ikI">📁</span><span class="ikT"><b>अर्ज करा उत्पन्न दाखल्यासाठी</b></span></div>
  <div id="ikL">${KINDS.map((k,i)=>`<button type="button" class="ikR${k===cur?" on":""}" data-ik="${k[0]}" aria-pressed="${k===cur}"><span class="step">${mr(i+1)}</span><span class="ikT"><b>${k[1]} ${k[2]}</b><small>${k[3]}</small></span><span class="ikA">${k===cur?"✓":"›"}</span></button>`).join("")}</div></div>`;
 b.querySelectorAll("[data-ik]").forEach(x=>x.onclick=()=>{const k=x.dataset.ik;if(k!==fmode){fmode=k;view=null;render()}kindGo()})}
/* स्वयंघोषणापत्रे : फक्त याच मोबाईलमध्ये जतन — तलाठ्याकडे किंवा सर्व्हरवर जात नाहीत */
const SDK="tb-selfdecl-v1";
/* पासपोर्ट फोटो : ३५×४५ मि.मी. प्रमाणात कापून ५० KB पेक्षा लहान */
const passFit=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onerror=()=>{URL.revokeObjectURL(u);no()};im.onload=()=>{URL.revokeObjectURL(u);try{const W=im.width,H=im.height,a=35/45;let w=W,h=W/a;if(h>H){h=H;w=H*a}
 const c=document.createElement("canvas");c.width=350;c.height=450;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,350,450);x.imageSmoothingQuality="high";x.drawImage(im,(W-w)/2,(H-h)*.3,w,h,0,0,350,450);
 let r="";for(const q of [.9,.8,.7,.6,.5]){r=c.toDataURL("image/jpeg",q);if(r.length<66000)break}ok(r)}catch(e){no(e)}};im.src=u});
const sdAll=()=>{try{const L=JSON.parse(localStorage.getItem(SDK)||"[]");return Array.isArray(L)?L:[]}catch(e){return[]}};
const sdSet=L=>{try{localStorage.setItem(SDK,JSON.stringify(L.slice(-15)));return true}catch(e){return false}};
function sdListHTML(){const L=sdAll().filter(a=>a.by===sess.farmer);return L.length?`<details class="card" style="margin:20px 0 6px;border:2px solid var(--p)" open><summary style="cursor:pointer;font-weight:800;font-size:18px;list-style:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:26px">📁</span>माझी स्वयंघोषणापत्रे <span class="pill p" style="font-size:14px">एकूण ${mr(L.length)}</span></summary>${L.slice().reverse().map(a=>`<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;border-top:1px dashed var(--line);padding:10px 0;margin-top:8px"><span><b>${esc(a.nm)}</b><br><small>${esc(a.v)} · दि. ${esc(String(a.ad).split(" ")[0])} · ${a.mode===3?"३ वर्षे":"१ वर्ष"}</small></span><span style="display:flex;gap:6px;flex:none"><button type="button" class="btn g sm" data-sds="${esc(a.no)}">पहा / PDF</button><button type="button" class="btn o sm" data-sdx="${esc(a.no)}" aria-label="हटवा">✕</button></span></div>`).join("")}<p style="font-size:14px;color:var(--mute);margin:8px 0 0">ही स्वयंघोषणापत्रे फक्त याच मोबाईलमध्ये जतन आहेत.</p></details>`:""}
function sdBind(){box.querySelectorAll("[data-sds]").forEach(b=>b.onclick=()=>{const a=sdAll().find(x=>x.no===b.dataset.sds);if(a){view={k:"sd",a};render();scrollTo(0,0)}});
 box.querySelectorAll("[data-sdx]").forEach(b=>b.onclick=()=>{if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent="हटवायचे?";return}sdSet(sdAll().filter(x=>x.no!==b.dataset.sdx));render()})}
function sdView(a){
 box.innerHTML=`<div class="who"><span>✍️ स्वयंघोषणापत्र — ${esc(a.nm)}</span><button class="btn o sm" id="back">← मागे</button></div>
  ${view.fresh?`<div class="ok noprint" style="margin:0 0 10px"><b>✓ स्वयंघोषणापत्र तयार झाले.</b> ${view.mem?"हे या मोबाईलमध्ये जतन झाले नाही — आत्ताच PDF डाउनलोड करून ठेवा.":""}</div>`:""}
  <div class="a4wrap" id="doc"><div class="a4"><div class="a4in">${declBody(a)}</div></div></div>
  <button type="button" class="btn g" id="sdUse" style="width:100%;margin-top:12px">तहसीलदार उत्पन्न दाखल्याच्या अर्जात जोडा →</button>
  <button type="button" class="btn o" id="sdPdf" style="width:100%;margin-top:10px">PDF डाउनलोड करा</button><div class="err" id="sdE"></div>`;
 scaleA4();fitA4(box.querySelector(".a4")).then(scaleA4);
 document.getElementById("back").onclick=()=>{view=null;render()};
 const run=(id,busy,fn)=>{document.getElementById(id).onclick=async e=>{const b=e.currentTarget,t=b.textContent,E=document.getElementById("sdE");E.textContent="";b.disabled=true;b.textContent=busy;
  try{await fn()}catch(x){console.error(x);E.textContent="काम पूर्ण झाले नाही. इंटरनेट चालू आहे का ते तपासा व पुन्हा प्रयत्न करा."}b.disabled=false;b.textContent=t}};
 run("sdPdf","तयार होत आहे…",async()=>saveFile(await declPdf(a),`स्वयंघोषणापत्र_${String(a.nm).replace(/\s+/g,"_")}.pdf`));
 run("sdUse","जोडत आहे…",async()=>{await window.asPut(await declPdf(a));view=null;location.hash="tahsil"})}
/* ===== 💼 नोकरदारांसाठी उत्पन्नाचा दाखला : अर्ज = परिशिष्ट-ब फॉर्म क-१ (२ पाने), दाखला = फॉर्म ख-१ (वर स्वयंघोषणापत्र) =====
   अर्जातील जास्तीची माहिती a.jb मध्ये ; a.jb.x = १० साधने × ३ वर्षे (३० रकमा, एकाच यादीत) */
const isJob=()=>role==="farmer"&&fmode==="job";
const JSRC=[["शेती","शेती"],["शेती पुरक व्यवसाय","शेती पूरक व्यवसाय"],["दुग्ध व्यवसाय","दुग्ध व्यवसाय"],["शेत मजुरी","शेत मजुरी"],["इतर मजुरी","इतर मजुरी"],["इतर व्यवसाय / उद्योग / धंदा / व्यापार","व्यवसाय"],["शेतीशिवाय इतर स्थावर मिळकतीपासूनचे उत्पन्न","स्थावर मिळकत"],["नोकरीतील वेतन / सेवा निवृत्ती वेतन / मानधन / अनुदान इत्यादी","नोकरी"],["गुंतवणुकीवरील व्याज / लाभांश व तत्सम उत्पन्न","व्याज"],["वर नमूद साधनाशिवाय इतर उत्पन्नाचे साधन असल्यास त्यापासूनचे उत्पन्न","इतर"]];
const JX=(j,r,y)=>+en(String(j&&j.x&&j.x[r*3+y]||""))||0;
/* ख-१ साठी ३ गट : शेती, नोकरी, इतर सर्व */
const jobGrp=(j,g,y)=>g===0?JX(j,0,y):g===1?JX(j,7,y):JSRC.reduce((t,_,r)=>r===0||r===7?t:t+JX(j,r,y),0);
const jobIncOf=(j,ys)=>ys.map((y,i)=>{const amt=JSRC.reduce((t,_,r)=>t+JX(j,r,i),0);return{y,amt:String(amt),src:JSRC.filter((_,r)=>JX(j,r,i)).map(s=>s[1]).join("/"),w:words(amt)}});
const jobAmt=n=>n?esc(mr(Number(n).toLocaleString("en-IN"))):"निरंक";
function jobFields(j){j=j||{who:"child",sex:"मुलगा",rel:"वडील",f:{},m:{}};const S=(v,L)=>L.map(o=>`<option ${o===v?"selected":""}>${o}</option>`).join("");
 const P=(k,t,o)=>`<div class="jbP"><b>${t}</b><div class="nmx"><label for="j${k}n">पूर्ण नाव</label><input id="j${k}n" value="${esc(o.nm||"")}" autocomplete="off"></div><div><label for="j${k}a">वय</label><input id="j${k}a" inputmode="numeric" maxlength="3" value="${esc(o.age||"")}"></div><div><label for="j${k}j">व्यवसाय / नोकरी</label><input id="j${k}j" value="${esc(o.job||"")}" placeholder="उदा. शिक्षक, शेती"></div></div>`;
 return `<div id="jbBox" data-who="${j.who}"><h3 style="margin-top:26px">लाभधारक व आई-वडिलांची माहिती</h3>
  <div class="tabs" role="tablist" style="margin:0 0 4px"><button type="button" class="tab ${j.who==="child"?"on":""}" data-jw="child">मुलगा / मुलीसाठी<br><small>(अर्जदार आई किंवा वडील)</small></button><button type="button" class="tab ${j.who==="self"?"on":""}" data-jw="self">स्वतःसाठी<br><small>(अर्जदार स्वतः लाभधारक)</small></button></div>
  <div class="jb2"><div><label for="jage">अर्जदाराचे वय</label><input id="jage" inputmode="numeric" maxlength="3" value="${esc(j.age||"")}"></div><div><label for="jsex">लाभधारक</label><select id="jsex">${S(j.sex,["मुलगा","मुलगी"])}</select></div></div>
  <div data-jch ${j.who==="self"?"hidden":""}><div class="jb2 w"><div><label for="jben">लाभधारक मुलाचे / मुलीचे पूर्ण नाव</label><input id="jben" value="${esc(j.who==="child"&&j.ben||"")}" autocomplete="off"></div><div><label for="jbage">वय</label><input id="jbage" inputmode="numeric" maxlength="3" value="${esc(j.who==="child"&&j.bage||"")}"></div></div>
   <label for="jrel">अर्जदार लाभधारकाचे कोण?</label><select id="jrel">${S(j.rel,["वडील","आई"])}</select></div>
  ${P("f","वडील",j.f||{})}${P("m","आई",j.m||{})}
  <h3 style="margin-top:26px">३ वर्षांचे वार्षिक उत्पन्न (₹)</h3>
  <div class="jbI" id="jbI"><span class="hd">${years().map(y=>`<b>${y}</b>`).join("")}</span>${[0,7].map(r=>jobRow(j,r)).join("")}
   <details ${JSRC.some((_,r)=>r!==0&&r!==7&&[0,1,2].some(y=>JX(j,r,y)))?"open":""}><summary>➕ इतर उत्पन्न असल्यास येथे टाका</summary>${JSRC.map((_,r)=>r===0||r===7?"":jobRow(j,r)).join("")}</details>
   <span class="lb"><b>एकूण</b></span><span class="tt">${[0,1,2].map(y=>`<b id="jt${y}"></b>`).join("")}</span></div></div>`}
const jobRow=(j,r)=>`<span class="lb">${JSRC[r][0]}</span><span class="in">${[0,1,2].map(y=>`<input id="jx${r}_${y}" inputmode="numeric" maxlength="12" value="${esc(j.x&&j.x[r*3+y]||"")}" placeholder="रक्कम" aria-label="${JSRC[r][1]} ${years()[y]}">`).join("")}</span>`;
function jobRead(nm){const g=id=>{const e=document.getElementById(id);return e?e.value.trim():""},n=id=>en(g(id)),who=document.getElementById("jbBox").dataset.who;
 const j={who,age:n("jage"),sex:g("jsex"),rel:who==="child"?g("jrel"):"",ben:who==="self"?nm:g("jben"),bage:who==="self"?n("jage"):n("jbage"),f:{nm:g("jfn"),age:n("jfa"),job:g("jfj")},m:{nm:g("jmn"),age:n("jma"),job:g("jmj")},x:JSRC.flatMap((_,r)=>[0,1,2].map(y=>n(`jx${r}_${y}`)))};
 if(who==="child"){const p=j.rel==="आई"?j.m:j.f;if(!p.nm)p.nm=nm;if(!p.age)p.age=j.age}return j}
function jobErr(j){const ag=a=>/^\d{1,3}$/.test(a)&&+a>0&&+a<120;
 if(!ag(j.age))return"अर्जदाराचे वय आकड्यात टाका.";if(!j.ben)return"लाभधारक मुलाचे / मुलीचे नाव टाका.";if(!ag(j.bage))return"लाभधारकाचे वय आकड्यात टाका.";
 if(!j.f.nm&&!j.m.nm)return"वडील किंवा आई यांपैकी किमान एकाचे नाव टाका.";
 for(const[p,t]of[[j.f,"वडिलांचे"],[j.m,"आईचे"]])if(p.nm&&!ag(p.age))return t+" वय आकड्यात टाका.";
 if(j.x.some(v=>v&&!/^\d+$/.test(v)))return"उत्पन्न फक्त आकड्यात टाका.";
 const e=[0,1,2].find(y=>!JSRC.some((_,r)=>j.x[r*3+y]));if(e!==undefined)return`सन ${years()[e]} चे उत्पन्न टाका (नसल्यास ० लिहा).`;return""}
function jobBind(){const b=document.getElementById("jbBox");if(!b)return;const $=id=>document.getElementById(id);
 const sum=()=>[0,1,2].forEach(y=>{const t=JSRC.reduce((s,_,r)=>s+(+en($(`jx${r}_${y}`).value)||0),0);$("jt"+y).textContent=t?rs(t):"—"});
 b.querySelectorAll('[id^="jx"]').forEach(i=>i.oninput=sum);sum();
 /* अर्जदार आई / वडील असल्यास त्यांचे नाव व वय पुन्हा लिहावे लागत नाही */
 const nmE=$("nm");["jfn","jfa","jmn","jma"].forEach(i=>$(i).addEventListener("input",()=>{$(i).dataset.au=""}));
 const sync=()=>{if(!nmE)return;const ch=b.dataset.who==="child",me=$("jrel").value==="आई"?"m":"f";["f","m"].forEach(k=>[["n",nmE.value.trim()],["a",$("jage").value.trim()]].forEach(([s,v])=>{const e=$("j"+k+s);if(ch&&k===me){if(!e.value||e.dataset.au==="1"){e.value=v;e.dataset.au="1"}}else if(e.dataset.au==="1"){e.value="";e.dataset.au=""}}))};
 b.querySelectorAll("[data-jw]").forEach(t=>t.onclick=()=>{b.dataset.who=t.dataset.jw;b.querySelectorAll("[data-jw]").forEach(x=>x.classList.toggle("on",x===t));b.querySelector("[data-jch]").hidden=t.dataset.jw==="self";sync()});
 $("jrel").onchange=sync;const f=b.closest("form");f.addEventListener("focusin",sync);f.addEventListener("change",sync)}
/* अंतिम दाखला : परिशिष्ट-ब फॉर्म ख-१ */
function jobCertBody(a,noSign){const j=a.jb,S=a.saja||saja,loc=`ता. ${esc(S.ta)} जि. ${esc(S.ji)}`,mz=esc(S.mouje),signed=!noSign&&a.useSign!==false&&a.sign&&okImg(a.sign),Y=a.inc.map(r=>esc(r.y));
 const B="border:1px solid #333;padding:.25em .45em;vertical-align:middle",TH=B+";background:#f3f3f3;font-weight:700;text-align:center",C=B+";text-align:center";
 const pr=(o,t,s)=>o&&o.nm?`${t} ${s} <b>${esc(o.nm)}</b> वय <b>${esc(mr(o.age))}</b> वर्षे`:"",pp=[pr(j.f,"वडील","श्री."),pr(j.m,"आई","श्रीमती")].filter(Boolean).join(" आणि ");
 const G=["शेती","नोकरीतील वेतन / सेवा निवृत्ती वेतन / मानधन / अनुदान इत्यादी","वरील अनुक्रमांक १ व २ व्यतिरिक्त इतर मार्गाने प्राप्त उत्पन्न"];
 return `<div class="cb" style="display:flex;flex-direction:column;flex:1;min-height:0">
 ${certDecl(a,3)}
 <p style="text-align:center;margin:0"><b>परिशिष्ट – ब</b><br><b>Form ख – १</b></p>
 <p style="text-align:right;margin:0 0 .2em">जा.क्र. कावि / <b>${a.jk?mr(a.jk):"—"}</b> / ${a.jy?mr(a.jy):""}<br>दिनांक : ${esc(a.dt||"")}</p>
 <p style="margin:0"><b>वाचा :</b> १) शासन परिपत्रक, सामाजिक न्याय व विशेष सहाय्य विभाग, क्र. सीबीसी-२०१२/प्र.क्र.१८२/विजाभज-१, दिनांक २५/३/२०१३</p>
 <p style="margin:0 0 .4em 2.6em">२) अर्जदार श्री./श्रीमती <b>${esc(a.nm)}</b> वय <b>${esc(mr(j.age))}</b> रा. ${esc(a.v)} यांचा दिनांक ${esc(String(a.ad||"").split(" ")[0])} रोजीचा अर्ज.</p>
 <p style="text-align:center;margin:0 0 .4em"><b style="font-size:1.1em;text-decoration:underline">नॉन क्रिमिलेअर प्रमाणपत्रासाठी तलाठी सजा ${esc(S.saja)} यांचा उत्पन्नाचा दाखला / अहवाल</b></p>
 <p style="text-align:justify;margin:0 0 .45em">मी ग्राम महसूल अधिकारी (तलाठी) सजा ${esc(S.saja)}, ${loc} दाखला / अहवाल देतो की, अर्जदार श्री./श्रीमती <b>${esc(a.nm)}</b> यांनी अर्जामध्ये नमूद केलेली माहिती बरोबर असून त्यांनी अर्जामध्ये नमूद केलेल्या उत्पन्नाच्या साधनापासून लाभधारक ${esc(j.sex)} ${j.sex==="मुलगी"?"कु./श्रीमती":"श्री."} <b>${esc(j.ben)}</b> वय <b>${esc(mr(j.bage))}</b> वर्षे, रा. ${esc(a.v)} ${j.f&&j.f.nm?"यांचे":"यांची"} ${pp}, रा. ${esc(a.v)} ${loc} यांचे शेतीपासून, वेतनापासून आणि शेती व वेतन याव्यतिरिक्त अन्य स्त्रोतापासूनचे सन ${Y[0]}, सन ${Y[1]} आणि सन ${Y[2]} या तीन वर्षांचे उत्पन्न खालीलप्रमाणे आहे :-</p>
 <table style="width:100%;border-collapse:collapse;margin:0 auto .4em;font-size:.95em;line-height:1.3" border="1" cellpadding="3">
  <tr><th style="${TH}" rowspan="2">अ.क्र.</th><th style="${TH}" rowspan="2">उत्पन्नाचे साधन</th><th style="${TH}" colspan="3">वार्षिक उत्पन्न (रुपये)</th></tr><tr>${Y.map(y=>`<th style="${TH};white-space:nowrap">सन ${y}</th>`).join("")}</tr>
  ${G.map((t,g)=>`<tr><td style="${C}">${mr(g+1)}</td><td style="${B}">${t}</td>${[0,1,2].map(y=>`<td style="${C}">${jobAmt(jobGrp(j,g,y))}</td>`).join("")}</tr>`).join("")}
  <tr><td style="${C}"></td><td style="${B}"><b>एकूण</b></td>${[0,1,2].map(y=>`<td style="${C}"><b>${jobAmt(+a.inc[y].amt)}</b></td>`).join("")}</tr></table>
 <p style="text-align:justify;margin:0 0 .3em">सदर उत्पन्नाचा दाखला / अहवाल नॉन क्रिमिलेअर प्रमाणपत्राच्या प्रयोजनासाठी देण्यात येत आहे.</p>
 <table style="width:100%;margin:.6em 0 0;border:0;border-collapse:collapse;font-size:1em"><tr><td style="border:0;vertical-align:bottom;padding:0">दिनांक : ${esc(a.dt||"")}<br>ठिकाण : ${mz}<br>अर्ज क्र. : ${esc(mr(a.no))}</td>
 <td style="border:0;text-align:center;vertical-align:bottom;padding:0;width:45%">${signed?`<img src="${a.sign}" alt="सही-शिक्का" style="height:5.4em;max-width:16em;object-fit:contain;display:block;margin:0 auto">`:`<br><br>तलाठी<br>(नाव, स्वाक्षरी व शिक्का)`}</td></tr></table><div style="margin-top:auto">${certNote}</div></div>`}
/* अर्ज : परिशिष्ट-ब फॉर्म क-१ (२ पाने) — अर्जाच्या वेळची मूळ माहिती व सही */
function jobAppPages(a0){const a=declOrig(a0),j=a.jb,S=a.saja||{ta:a.ta||saja.ta,ji:a.ji||saja.ji},Y=a.inc.map(r=>esc(r.y)),slf=j.who==="self",own=slf?"माझ्या आई-वडिलांच्या":"आम्हा आई-वडिलांच्या";
 const B="border:1px solid #333;padding:.3em .45em;vertical-align:middle",TH=B+";background:#f3f3f3;font-weight:700;text-align:center",C=B+";text-align:center",T='style="width:100%;border-collapse:collapse;margin:0 0 .7em;font-size:.95em;line-height:1.35" border="1" cellpadding="3"';
 const head=`<tr><th style="${TH}" rowspan="2">अ.क्र.</th><th style="${TH}" rowspan="2">उत्पन्नाचे साधन</th><th style="${TH}" colspan="3">वार्षिक उत्पन्न (रुपये)</th></tr><tr>${Y.map(y=>`<th style="${TH};white-space:nowrap">सन ${y}</th>`).join("")}</tr>`;
 const row=r=>`<tr><td style="${C}">${mr(r+1)}</td><td style="${B}">${JSRC[r][0]}</td>${[0,1,2].map(y=>`<td style="${C}">${jobAmt(JX(j,r,y))}</td>`).join("")}</tr>`;
 const has=+en(String(a.land||""))>0,own1=j.rel==="आई"?j.m:j.f,sg=a.sg&&okImg(a.sg)?`<img src="${a.sg}" alt="सही" style="height:3.6em;max-width:13em;object-fit:contain;display:block;margin:0 auto">`:"<br><br>";
 return[`<div class="cb" style="display:flex;flex-direction:column;flex:1;min-height:0"><p style="text-align:center;margin:0 0 .4em"><b>परिशिष्ट – ब<br>Form क – १<br>विनंती अर्ज</b></p>
 <p style="text-align:right;margin:0">अर्ज क्र. : <b>${esc(mr(a.no))}</b><br>दिनांक : ${esc(String(a.ad||"").split(" ")[0])}</p>
 <p style="margin:0 0 .5em"><b>प्रति,</b><br>तलाठी${a.saja&&a.saja.saja?`, सजा ${esc(a.saja.saja)}`:""}, ता. ${esc(S.ta)} जि. ${esc(S.ji)}</p>
 <p style="margin:0 0 .5em"><b>अर्जदार :</b> श्री./श्रीमती <b>${esc(a.nm)}</b> वय <b>${esc(mr(j.age))}</b> वर्षे, रा. <b>${esc(a.v)}</b> ता. ${esc(S.ta)}${a.fm?`, मोबाईल ${esc(mr(a.fm))}`:""}</p>
 <p style="margin:0"><b>विषय :</b> नॉन क्रिमिलेअर प्रमाणपत्रासाठी आई-वडिलांचे उत्पन्नाचे प्रमाणपत्र मिळण्याबाबत.</p>
 <p style="margin:0 0 .5em"><b>वाचा :</b> शासन परिपत्रक, सामाजिक न्याय व विशेष सहाय्य विभाग, क्र. सीबीसी-२०१२/प्र.क्र.१८२/विजाभज-१, दिनांक २५/३/२०१३.</p>
 <p style="margin:0 0 .3em"><b>महोदय,</b></p>
 <p style="text-align:justify;margin:0 0 .4em">${slf?"मला स्वतःकरिता नॉन क्रिमिलेअर प्रमाणपत्रासाठी आई-वडील यांच्या उत्पन्नाचे दाखल्याची आवश्यकता आहे. माझ्या आई-वडिलांची माहिती पुढीलप्रमाणे आहे :-":`${j.sex==="मुलगी"?"माझी मुलगी":"माझा मुलगा"} <b>${esc(j.ben)}</b> (वय ${esc(mr(j.bage))} वर्षे) यांच्याकरिता नॉन क्रिमिलेअर प्रमाणपत्रासाठी ${j.sex==="मुलगी"?"मुलीच्या":"मुलाच्या"} आई-वडील यांच्या उत्पन्नाचे दाखल्याची आवश्यकता आहे. लाभधारक ${j.sex==="मुलगी"?"मुलीच्या":"मुलाच्या"} आई-वडिलांची माहिती पुढीलप्रमाणे आहे :-`}</p>
 <p style="text-align:justify;margin:0 0 .5em;font-size:.92em">स्पष्टीकरण :- “कुटुंब” या शब्दप्रयोगामध्ये लाभधारक व्यक्तीचे आई-वडील (लाभधारक व्यक्तीवर अवलंबून असल्यास), पती/पत्नी, अविवाहित मुली आणि १८ वर्षांखालील मुले यांचा समावेश होतो.</p>
 <table ${T}><tr>${["अ.क्र.","आई-वडिलांचे नाव","वय","नाते","व्यवसाय/नोकरी"].map(h=>`<th style="${TH}">${h}</th>`).join("")}</tr>${[[j.f,"वडील"],[j.m,"आई"]].map(([o,t],i)=>`<tr><td style="${C}">${mr(i+1)}</td><td style="${B}">${esc(o.nm||"—")}</td><td style="${C}">${o.nm?esc(mr(o.age)):"—"}</td><td style="${C}">${t}</td><td style="${B}">${esc(o.job||"—")}</td></tr>`).join("")}</table>
 <p style="margin:0 0 .3em">अ) ${own} शेतीच्या मिळकतीचा तपशील खालीलप्रमाणे आहे :-</p>
 <table ${T}><tr>${["गावाचे नाव","खातेदाराचे नाव","एकूण शेती (हेक्टर/आर)","शेतीची माहिती जिरायत/बागायत"].map(h=>`<th style="${TH}">${h}</th>`).join("")}</tr><tr>${has?`<td style="${B}">${esc(a.v)}</td><td style="${B}">${esc(slf?(j.f.nm||j.m.nm):(own1.nm||a.nm))}${a.gat?` (गट क्र. ${esc(mr(a.gat))})`:""}</td><td style="${C}">${esc(mr(a.land))}</td><td style="${C}">${esc(j.irr||"—")}</td>`:`<td style="${C}" colspan="4">निरंक (शेती नाही)</td>`}</tr></table>
 <p style="margin:0 0 .3em">ब) ${own} सन ${Y[0]}, सन ${Y[1]} आणि सन ${Y[2]} या तीन वर्षांचे उत्पन्न व उत्पन्नाचे स्त्रोत खालीलप्रमाणे आहे :-</p>
 <table ${T}>${head}${[0,1,2].map(row).join("")}</table></div>`,
 `<div class="cb" style="display:flex;flex-direction:column;flex:1;min-height:0"><table ${T}>${head}${[3,4,5,6,7,8,9].map(row).join("")}<tr><td style="${C}"></td><td style="${B}"><b>एकूण (१ ते १०)</b></td>${a.inc.map(r=>`<td style="${C}"><b>${jobAmt(+r.amt)}</b></td>`).join("")}</tr></table>
 <p style="text-align:justify;margin:0 0 .8em">२. वरीलप्रमाणे ${own} उत्पन्नाची माहिती असून सदरची माहिती अचूक व बरोबर आहे. त्यानुषंगाने मी सोबत जोडलेल्या पुराव्याच्या कागदपत्रांच्या आधारे वरील तीन वर्षांचा सोबत जोडलेल्या विहित नमुन्यातील उत्पन्नाचा दाखला मिळावा, अशी विनंती आहे.</p>
 <table style="width:100%;border:0;border-collapse:collapse;margin:0 0 .8em;font-size:1em"><tr><td style="border:0;padding:0"></td><td style="border:0;text-align:center;padding:0;width:45%">आपला / आपली विश्वासू,${sg}<b>${esc(a.nm)}</b><br>अर्जदाराची स्वाक्षरी / अंगठा</td></tr></table>
 <div><p style="margin:0 0 .3em"><b>अर्जासोबत जोडलेली पुराव्याची कागदपत्रे :-</b></p><ol style="margin:0 0 0 1.4em;padding:0">${(j.docs||[]).map(d=>`<li>${esc(d)}</li>`).join("")||"<li>—</li>"}</ol></div></div>`]}
let JLAST=null;const jobA4=h=>`<div class="a4"><div class="a4in">${h}</div></div>`;
async function jobAppPdf(a){await loadLib("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");await loadLib("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
 const pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"}),P=jobAppPages(a);
 for(let i=0;i<P.length;i++){const h=document.createElement("div");h.style.cssText="position:fixed;left:-12000px;top:0";h.innerHTML=jobA4(P[i]);document.body.appendChild(h);
  try{await fitA4(h.firstElementChild);const c=await html2canvas(h.firstElementChild,{scale:2,backgroundColor:"#ffffff",logging:false,width:794,height:1123});if(i)pdf.addPage();pdf.addImage(c.toDataURL("image/jpeg",.85),"JPEG",0,0,595.28,841.89)}finally{h.remove()}}
 pdf.setProperties({title:`नोकरदार उत्पन्न दाखला अर्ज ${a.no}`});return pdf.output("blob")}
const jobAppBtn=a=>`<button type="button" class="btn o sm" data-japp="${esc(a.no)}">📄 अर्ज (फॉर्म क-१) PDF</button>`;
box.addEventListener("click",async e=>{const b=e.target.closest("[data-japp]");if(!b)return;const a=apps.find(x=>x.no===b.dataset.japp)||(JLAST&&JLAST.no===b.dataset.japp?JLAST:null);if(!a||!a.jb)return;const t=b.textContent;b.disabled=true;b.textContent="तयार होत आहे…";
 try{await saveFile(await jobAppPdf(a),`नोकरदार_अर्ज_${String(a.nm).replace(/\s+/g,"_")}_${fnNo(a.no)}.pdf`);b.textContent=t}catch(x){console.error(x);b.textContent="PDF झाली नाही — पुन्हा दाबा"}b.disabled=false});
/* कागदपत्रे : आधार (आवश्यक) ; आयकर विवरण / फॉर्म १६ / बँक प्रमाणपत्र (यापैकी एक) ; इतर */
function jobDocsHTML(){const cam=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>`;
 const R=(i,t)=>`<div class="asR"><b>${t}</b><span class="asU"><label class="btn g">${cam}कॅमेरा<input type="file" accept="image/*" capture="environment" data-di="${i}" data-add="1" aria-label="${esc(FDOCS[i].t)} — कॅमेरा"></label><label class="btn o">अपलोड<input type="file" accept="image/*,application/pdf" multiple data-di="${i}" data-add="1" aria-label="${esc(FDOCS[i].t)} — अपलोड"></label></span><span class="asP"><span class="ds asF" data-ds="${i}" data-g=""></span><button type="button" class="btn o sm asC" data-clr="${i}" hidden>काढा</button></span></div>`;
 return docsRows(FDOCS.slice(0,2),"")+`<p class="jbD">खालीलपैकी एक आवश्यक</p>`+R(4,"आयकर विवरण पत्र (ITR)")+R(5,"फॉर्म नं. १६")+R(6,"निवृत्तीवेतन धारक <small>(बँकेचे वार्षिक प्रमाणपत्र)</small>")+`<p class="jbD o">इतरांसाठी (ऐच्छिक)</p>`+R(7,"इतर प्रमाणपत्रे")}
function pnTalHTML(){const L=window.pnList?pnList():[];return `<h3 style="margin-top:10px">पंचनामे — एक्सेल शीट</h3>
 <p style="margin:0 0 10px">या मोबाईल / कॉम्प्युटरवर <b>${mr(L.length)}</b> पंचनामे नोंदवलेले आहेत.</p>
 ${L.length?`<button class="btn g" id="pnXlT" type="button">पंचनाम्यांची एक्सेल शीट डाउनलोड करा</button>`:`<p style="color:var(--mute)">अजून एकही पंचनामा नोंदवलेला नाही. <a href="#panchname">पंचनामे भरा →</a></p>`}
 <div class="err" id="pnXlE"></div><p class="note" style="font-size:14px">ही एक्सेल शीट फक्त तलाठी लॉग इनमधूनच डाउनलोड करता येते. एक्सेलमध्ये आधार व बँक खाते क्रमांक पूर्ण असतात — फाईल सुरक्षित ठेवा.</p>`}
function formHTML(){
 return `<form id="fApp" novalidate>
  ${role==="farmer"?"":`<label for="v">तलाठी सजेचे गाव (मौजे)</label>
  <select id="v" data-kh="v">${VILLAGES.map(v=>`<option>${esc(v)}</option>`).join("")}</select>
  <input id="vOther" placeholder="गावाचे नाव लिहा" hidden style="margin-top:8px">`}
  <label for="nm">${isJob()?"अर्जदाराचे":"शेतकऱ्याचे"} पूर्ण नाव <small>${master.length||VQ.on?"(नाव टाइप करा — यादीतून निवडा)":""}</small></label><input id="nm" list="dlN" autocomplete="off" placeholder="उदा. रामेश्वर भागवत गोरे">
  <datalist id="dlN">${nameOpts()}</datalist>
  <div id="pick"></div>
  <div class="row">
   <div><label for="fid">फार्मर आय.डी.</label><input id="fid" placeholder="ॲग्रीस्टॅक फार्मर आय.डी."></div>
   <div><label for="gat">किंवा गट क्रमांक</label><input id="gat" placeholder="उदा. १२३/२"></div>
  </div>
  ${isSelf()?`<label for="adn">आधार कार्ड क्रमांक <small style="color:var(--mute)">(ऐच्छिक)</small></label><input id="adn" inputmode="numeric" maxlength="14" autocomplete="off" placeholder="१२ अंकी आधार क्रमांक">`:""}
  <div class="row">
   <div><label for="rc">रेशन कार्ड क्रमांक <small style="color:var(--mute)">${isSelf()?"(ऐच्छिक)":"(नसल्यास रिकामे ठेवा)"}</small></label><input id="rc" inputmode="numeric" maxlength="20"></div>
   <div><label for="rct">रेशन कार्ड प्रकार</label><select id="rct"><option>पिवळी</option><option selected>केशरी</option><option>शुभ्र</option></select></div>
  </div>
  <label for="fm">मोबाईल नंबर</label><input id="fm" type="tel" inputmode="numeric" maxlength="20" value="${role==="farmer"?esc(sess.farmer):""}">
  <h3 style="margin-top:26px">स्वयंघोषणा <small style="font:400 15px Mukta;color:var(--mute)">— ${isSelf()?"स्वयंघोषणापत्रात":"दाखल्यात"} ही माहिती छापली जाते</small></h3>
  <div class="row">
   <div><label for="fam">कुटुंबातील व्यक्तींची संख्या <small style="color:var(--mute)">(माहित नसल्यास रिकामे ठेवा)</small></label><input id="fam" inputmode="numeric" maxlength="2" placeholder="उदा. ४"></div>
   <div><label for="land">एकूण क्षेत्र (हेक्टर आर)${isJob()?' <small style="color:var(--mute)">(शेती नसल्यास रिकामे ठेवा)</small>':""}</label><input id="land" placeholder="उदा. ०.८०"></div>
  </div>
  ${isJob()?`<label for="jirr">शेतीची माहिती</label><select id="jirr"><option>जिरायत</option><option>बागायत</option><option>जिरायत व बागायत</option></select>`+jobFields():incRows(null,isOther())}
  ${isSelf()?`<details class="phF" id="phF" open><summary>📁 पासपोर्ट फोटो <small>(ऐच्छिक)</small></summary><div class="asR"><b>फोटो टाका</b><span class="asU"><label class="btn g"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>कॅमेरा<input type="file" accept="image/*" capture="user" id="phC" aria-label="पासपोर्ट फोटो — कॅमेरा"></label><span class="or2">किंवा</span><label class="btn o">अपलोड करा<input type="file" accept="image/*" id="phU" aria-label="पासपोर्ट फोटो — अपलोड"></label></span><span class="asP phP"><span class="ds" id="phS"></span><button type="button" class="btn o sm" id="phX" hidden>काढा</button></span></div></details>`:""}
  <div class="asR sgR"><b>सही किंवा अंगठा</b><span class="asU"><label class="btn g"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>कॅमेरा<input type="file" accept="image/*" capture="environment" id="fsgC" aria-label="सही किंवा अंगठा — कॅमेरा"></label><span class="or2">किंवा</span><label class="btn o">अपलोड करा<input type="file" accept="image/*" id="fsgU" aria-label="सही किंवा अंगठा — अपलोड"></label></span><small class="sgN">(कोऱ्या कागदावर सही किंवा अंगठा करून फोटो काढा)</small><span class="asP sgP"><span class="ds" id="fsgS"></span><button type="button" class="btn o sm" id="fsgX" hidden>काढा</button></span></div>
  ${role==="farmer"&&!isSelf()?`<h3 style="margin-top:26px">कागदपत्रे अपलोड करा <small class="asN">(कागदपत्रे अपलोड केल्याशिवाय अर्ज करता येणार नाही)</small></h3><div id="fdocs"></div>`:""}
  <label style="font-weight:400;display:flex;gap:10px;align-items:flex-start"><input type="checkbox" id="dec" style="width:22px;min-height:22px;margin-top:4px"> वरील माहिती खरी असून ती खोटी आढळल्यास कायदेशीर कारवाईस मी पात्र राहीन.</label>
  <div class="err" id="aErr"></div>
  <button class="btn g" style="width:100%">${isSelf()?"स्वयंघोषणापत्र तयार करा":role==="farmer"?"अर्ज सादर करा":isOther()?"दाखला तयार करा":"अर्ज नोंदवा"}</button>
  ${isSelf()?`<p class="note" style="margin:14px 0 0;font-size:15px">वरील उत्पन्न आपण स्वतः भरले आहे व ते आपल्या सहीच्या <b>स्वयंघोषणापत्रात छापले जाईल</b>. त्याच्या खरेपणाची जबाबदारी आपली राहील.</p>`:isJob()?`<p class="note" style="margin:14px 0 0;font-size:15px">वरील उत्पन्न आपण स्वतः भरले आहे व ते आपल्या सहीच्या <b>स्वयंघोषणापत्रात छापले जाईल</b>. तलाठी भाऊसाहेब कागदपत्रांवरून पडताळणी करून दाखला देतील.</p>`:role==="farmer"?`<p class="note" style="margin:14px 0 0;font-size:15px">वरील उत्पन्न आपल्या जमिनीवरून आपोआप आले आहे व ते आपल्या सहीच्या <b>स्वयंघोषणापत्रात छापले जाईल</b>. आपले खरे उत्पन्न वेगळे असल्यास रक्कम बदला. तलाठी भाऊसाहेब पडताळणी करून अंतिम उत्पन्न ठरवतील.</p>`:""}
 </form>`;
}
/* ===== दाखले / अर्ज वेबसाईटवर ११ महिने ठेवणे — नंतर आपोआप हटवणे; शेवटच्या महिन्यात सूचना ===== */
const KEEPM=11;
function recBase(a){const t=String((a.st==="d"&&a.dt)||a.ad||a.dt||"").replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)),m=t.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);return m?new Date(+m[3],+m[2]-1,+m[1]):null}
function recExp(a){if(a.exp)return new Date(+a.exp);const b=recBase(a);if(!b)return null;const e=new Date(b);e.setMonth(e.getMonth()+KEEPM);return e}
function recLeft(a){const e=recExp(a);return e?Math.ceil((e-Date.now())/864e5):null}
/* एका आर्थिक वर्षात (१ एप्रिल ते ३१ मार्च) शेतकऱ्याला एकच उत्पन्नाचा दाखला */
const fyOf=d=>d.getMonth()>=3?d.getFullYear():d.getFullYear()-1,fyLbl=y=>mr(`${y}-${String(y+1).slice(-2)}`);
const fyId=x=>en(String(x||"")).replace(/\s+/g,"").toLowerCase(),fyNm=x=>norm(String(x||"")).replace(/\s+/g,"").toLowerCase();
function fySame(a,w){if(!!a.jb!==!!w.jb)return false;const f1=fyId(a.fid),f2=fyId(w.fid);if(f1&&f2&&!/^x+.{4}$/.test(f1)&&!/^x+.{4}$/.test(f2))return f1===f2;const n=fyNm(w.nm);if(f1&&f2)return f1.slice(-4)===f2.slice(-4)&&(fyNm(a.nm)===n||vqDev(vqWord(a.nm))===vqDev(vqWord(w.nm)));return !!n&&fyNm(a.nm)===n}
function fyCert(me,w){if(!me||!w||(!fyId(w.fid)&&!fyNm(w.nm)))return null;const cur=fyOf(new Date());
 return apps.filter(a=>(a.by===me||a.mob===me)&&a.st==="d"&&!a.other&&fySame(a,w)).map(a=>({a,b:recBase(a)})).filter(x=>x.b&&fyOf(x.b)===cur).sort((x,y)=>y.b-x.b).map(x=>x.a)[0]||null}
function fyNote(a){const y=fyOf(new Date());return `<div class="ok noprint" style="margin:0 0 10px"><b>✓ शेतकरी ${esc(a.nm||"")} यांना चालू आर्थिक वर्षात (${fyLbl(y)}) उत्पन्नाचा दाखला${a.inc&&a.inc[2]&&a.inc[2].y?` (सन ${esc(String(a.inc[2].y).replace("/","-"))} चे उत्पन्न)`:""} आधीच मिळाला आहे.</b><br>अर्ज क्र. ${esc(a.no||"")}${a.dt?`, दाखला दिनांक ${esc(a.dt)}`:""}. एका आर्थिक वर्षात एकच दाखला मिळतो — त्यामुळे नवीन अर्ज करता येणार नाही. या शेतकऱ्याचा पुढचा अर्ज <b>१ एप्रिल ${mr(y+1)}</b> पासून करता येईल.</div>`}
function fyBlockHTML(a){return `<div class="card" style="margin:10px 0 4px;border:2px solid var(--p);text-align:center;padding:14px 12px">${fyNote(a)}<button type="button" class="btn g" id="fySee" style="min-height:46px">🔒 माझे दाखले — पासवर्ड टाकून मिळालेला दाखला पहा</button><p style="font-size:14px;color:var(--mute);margin:8px 0 0">याच मोबाईलवरून दुसऱ्या शेतकऱ्याचा अर्ज करायचा असल्यास वर दुसरे नाव निवडा.</p></div>`}
const isGone=a=>{const l=recLeft(a);return l!==null&&l<=0},isSoon=a=>{const l=recLeft(a);return l!==null&&l>0&&l<=31};
const dmyM=d=>{const p=x=>String(x).padStart(2,"0");return mr(`${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()}`)};
const expExp=()=>{const e=new Date();e.setHours(0,0,0,0);e.setMonth(e.getMonth()+KEEPM);return e.getTime()};
function soonNote(a){if(!isSoon(a))return"";return `<br><small style="color:#b91c1c;font-weight:700">⚠ दि. ${dmyM(recExp(a))} रोजी वेबसाईटवरून हटवला जाईल (${mr(recLeft(a))} दिवस बाकी)</small>`}
function soonBanner(L,what){const n=L.filter(isSoon).length;return n?`<div class="err" style="display:block;background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:10px 12px;margin:0 0 10px;color:#991b1b;font-size:15px">⚠ खालील <b>${mr(n)}</b> ${what} वेबसाईटवर ${mr(KEEPM)} महिने पूर्ण होत असल्याने <b>एका महिन्याच्या आत आपोआप हटवले जातील</b>. हवे असल्यास आधीच PDF डाउनलोड करून ठेवा.</div>`:""}
/* मुदत संपलेले अर्ज सर्व्हरवरून हटवणे (तलाठी / तहसीलदार / master लॉग इन असताना आपोआप) */
const PURGED=new Set();
function purgeOld(){if(!window.FB||!FBU||FBU.kind!=="staff"||!FB.delApp)return;
 apps.filter(a=>a._id&&isGone(a)&&!PURGED.has(a._id)).forEach(a=>{PURGED.add(a._id);const e=recExp(a);FB.delApp(a._id,e?e.getTime():0).catch(x=>console.warn("purge",a._id,x&&x.code))})}
/* अर्जदाराचे मूळ स्वयंघोषणापत्र — पडताळणीत तलाठींनी केलेल्या दुरुस्तीपूर्वीची माहिती */
const declRec=a=>({...a,...(a.d0||{})});
/* तलाठींनी उत्पन्न बदलल्यास : स्वयंघोषणापत्रातही नवीन रक्कम, जुनी सही रिकामी. rs=1 → अर्जदाराची नवीन सही बाकी, rs=2 → नवीन सही झाली */
const incDiff=(x,y,mode)=>{const f=L=>(L||[]).slice(mode===1?2:0).map(r=>(+en(String(r.amt||""))||0)+"|"+norm(String(r.src||""))).join("~");return f(x)!==f(y)};
const askSign=a=>{if(a.d0&&a.d0.sg===undefined)a.d0.sg=a.sg||"";a.sg="";a.sgAt="";a.rs=1;a.sgC=0;a.sgBad=0};
/* साठवलेले स्वयंघोषणापत्र : सध्याचे (नवीन रक्कम) किंवा अर्जाच्या वेळचे मूळ */
const declNow=a=>a.rs?{...a,ad:a.rs===2&&a.sgAt?a.sgAt:" "}:a.sgC?{...declRec(a),sg:a.sg}:declRec(a),declOrig=a=>({...declRec(a),rs:0});
const needSig=a=>a.st==="d"&&a.rs===1;
const oldDiff=a=>a.st==="d"&&!a.other&&!!a.d0&&!a.rs&&incDiff(a.d0.inc,a.inc,a.mode||1);
function declFoldHTML(L){L=L.filter(a=>!a.other);const soon=L.filter(isSoon).length;
 return `<details id="declFold" class="card tkF" ${window._declFoldOpen?"open":""}><summary><span class="ic">📄</span><b>शेतकऱ्यांची स्वयंघोषणापत्रे</b><span class="pill p">एकूण ${mr(L.length)}</span>${soon?`<span class="pill" style="background:#fecaca;color:#991b1b">लवकरच हटणार ${mr(soon)}</span>`:""}<small>${window._declFoldOpen?"▲":"▼"}</small></summary>
 <div style="margin-top:10px">${soonBanner(L,"स्वयंघोषणापत्रे")}
 ${L.length?`<div class="scroll"><table class="stack"><thead><tr><th>अर्ज क्र.</th><th>नाव</th><th>गाव</th><th>अर्जाचा दिनांक</th><th>दाखला</th><th></th></tr></thead><tbody>${L.slice().reverse().map(a=>`<tr><td>${esc(a.no)}</td><td>${esc(a.nm)}</td><td>${esc(a.v)}</td><td>${esc(String(a.ad||"").split(" ")[0])}</td>
 <td>${a.st==="d"?`<span class="pill d">दाखला दिला</span>${a.jk?`<br><small>जावक क्र. ${mr(a.jk)} / ${mr(a.jy)}<br>दि. ${esc(a.dt||"")}</small>`:""}`:a.st==="r"?'<span class="pill" style="background:#fef3c7;color:#92400e">↩ माघारी पाठवला</span>':'<span class="pill p">पडताळणी प्रलंबित</span>'}${soonNote(a)}</td>
 <td><button type="button" class="btn o sm" data-dcv="${esc(a.no)}">👁 स्वयंघोषणापत्र पहा</button></td></tr>`).join("")}</tbody></table></div>`:`<p style="color:var(--mute)">अजून एकही स्वयंघोषणापत्र नाही.</p>`}<div class="err" id="dclE"></div></div></details>`}
/* तलाठींनी डिजिटल सहीने दिलेले दाखले — फक्त हेच तहसीलदार अर्जाला जोडता येतात */
function tahOK(a){return a.st==="d"&&isCert(a)&&!needSig(a)&&!isGone(a)}
/* "माझे दाखले" : तलाठी दाखल्याखाली — एका दाबात दाखला जोडून थेट तहसीलदार उत्पन्न दाखल्याच्या पानावर */
function tahLinks(L){L=L.filter(tahOK).slice().reverse().slice(0,10);return L.length?`<div style="margin:10px 0 0">${L.map(a=>`<button type="button" class="btn y" data-tahg="${esc(a.no)}" style="width:100%;min-height:52px;margin:0 0 8px;line-height:1.3;font-size:16px;white-space:normal">🏛️ तहसीलदार उत्पन्न दाखला काढायचा असल्यास येथे क्लिक करा${L.length>1?`<br><small>${esc(a.nm)} — अर्ज क्र. ${esc(mr(a.no))}</small>`:""}</button>`).join("")}<div class="err" data-tahe></div></div>`:""}
function tahBind(b){b.querySelectorAll("[data-tahg]").forEach(x=>x.onclick=async()=>{const a=apps.find(y=>y.no===x.dataset.tahg),E=b.querySelector("[data-tahe]"),t=x.innerHTML;if(!a)return;if(E)E.textContent="";x.disabled=true;x.textContent="दाखला जोडत आहे… थोडे थांबा";
  try{const go=await window.tahSend(a);if(go){/* ॲपची दुसरी खिडकी आपोआप न उघडल्यास */x.disabled=false;x.textContent="✓ दाखला तयार — पुढे जाण्यासाठी येथे दाबा";x.onclick=go;return}}catch(e){console.warn("tah",e);if(E)E.textContent="दाखला जोडता आला नाही. इंटरनेट तपासून पुन्हा दाबा."}x.disabled=false;x.innerHTML=t})}
function rowsHTML(list,talathi){
 list=list.filter(a=>!isGone(a));
 if(!list.length)return `<p style="color:var(--mute)">अजून एकही अर्ज नाही.</p>`;
 return `${soonBanner(list,"दाखले / अर्ज")}<div class="scroll"><table class="stack"><thead><tr><th>अर्ज क्र.</th><th>नाव</th><th>गाव</th><th>फार्मर आय.डी. / गट</th><th>स्थिती</th><th></th></tr></thead><tbody>${
 list.map(a=>`<tr><td>${esc(a.no)}${a.jb?'<br><span class="tag y" style="margin:0">💼 नोकरदार</span>':""}${a.other?'<br><span class="tag y" style="margin:0">इतर काम</span>':""}</td><td>${esc(a.nm)}</td><td>${esc(a.v)}</td><td>${esc(a.fid||(a.gat?"गट "+a.gat:"—"))}</td>
 <td>${needSig(a)?`<span class="pill" style="background:#fef3c7;color:#92400e">✍️ ${role==="farmer"?"आपली":"अर्जदाराची"} नवीन सही बाकी</span>`:isCert(a)?'<span class="pill d">✓ प्रमाणित (डिजिटल सही)</span>':a.st==="d"?'<span class="pill p">दाखला तयार — सहीशिवाय</span>':a.st==="r"?`<span class="pill" style="background:#fef3c7;color:#92400e">↩ माघारी पाठवला</span>${a.rr?`<br><small>कारण : ${esc(a.rr)}${a.rd?` (दि. ${esc(a.rd)})`:""}</small>`:""}`:'<span class="pill p">पडताळणी प्रलंबित</span>'}${soonNote(a)}</td>
 <td>${a.st==="d"?`<button class="btn o sm" data-see="${esc(a.no)}">दाखला पहा</button>`:(talathi?`<button class="btn g sm" data-ok="${esc(a.no)}">पडताळणी करा</button>`:"")}${a.jb&&a.st!=="d"?" "+jobAppBtn(a):""}</td></tr>`).join("")}</tbody></table></div>`;
}
/* नावाचा "उच्चार सांगाडा" : स्वर काढून फक्त व्यंजने — मराठी व इंग्रजी दोन्हीसाठी सारखा */
const DSK={"क":"k","ख":"k","ग":"g","घ":"g","ङ":"n","च":"c","छ":"c","ज":"j","झ":"j","ञ":"n","ट":"t","ठ":"t","ड":"d","ढ":"d","ण":"n","त":"t","थ":"t","द":"d","ध":"d","न":"n","प":"p","फ":"p","ब":"b","भ":"b","म":"m","य":"y","र":"r","ऱ":"r","ल":"l","ळ":"l","व":"v","श":"s","ष":"s","स":"s","ह":"h","ं":"n","ऋ":"r","ृ":"r"};
function devSk(w){let o="",pv="";for(const ch of String(w||"").replace(/ज्ञ/g,"\u0001")){if(ch==="\u0001")o+="dny";else if(ch==="ह"&&pv==="्"){}else if(DSK[ch])o+=DSK[ch];pv=ch}return o.replace(/([a-z])\1+/g,"$1")}
function latSk(w){w=String(w||"").toLowerCase().replace(/[^a-z]/g,"");if(!w)return"";
 w=w.replace(/gny/g,"dny").replace(/^gy/,"dny").replace(/x/g,"ks").replace(/q/g,"k").replace(/z/g,"j").replace(/w/g,"v").replace(/f/g,"p").replace(/ck/g,"k").replace(/ch/g,"c").replace(/sh/g,"s").replace(/([kgcjtdpbsr])h/g,"$1").replace(/c(?!$)/g,"c").replace(/m(?=[bp])/g,"n");
 return w.replace(/[aeiou]/g,"").replace(/([a-z])\1+/g,"$1")}
function lev1(a,b){if(a===b)return true;if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
/* दाखला — वर्ड फॉरमॅटनुसार (परिशिष्ट ब - फॉर्म क) */
/* जावक क्रमांक — वर्ष १ ऑगस्ट ते ३१ जुलै; प्रत्येक नवीन वर्षात १ पासून */
/* जावक / अर्ज क्रमांकाचे वर्ष : आर्थिक वर्ष — १ एप्रिल ते ३१ मार्च */
function jawakYear(d=new Date()){const y=d.getFullYear(),s=d.getMonth()>=3?y:y-1;return `${s}-${String(s+1).slice(-2)}`}
function nextAppNo(){const ay=jawakYear();const mx=apps.reduce((m,x)=>x.ay===ay&&+x.an>m?+x.an:m,0);return{an:mx+1,ay}}
const fnNo=n=>String(n).replace(/[\/\\]/g,"-");
function nextJawak(){const jy=jawakYear();const mx=apps.reduce((m,x)=>x.jy===jy&&+x.jk>m?+x.jk:m,0);return{jk:mx+1,jy}}
/* सर्व उत्पन्न अहवालांच्या (नवीन व पूर्वीच्या) सर्वात खाली येणारी सूचना */
const certNote=`<p style="border:1.5px solid #333;padding:.3em .55em;margin:.4em 0 0;font-size:.86em;line-height:1.4;text-align:justify"><b>महत्त्वाची सूचना :</b> हा उत्पन्न अहवाल देण्याचा अधिकार फक्त संबंधित ग्राम महसूल अधिकारी (तलाठी) यांना आहे. बनावट सही किंवा शिक्का वापरून खोटा अहवाल तयार करणे, या अहवालातील मजकुरात बदल करणे किंवा असा अहवाल खरा म्हणून वापरणे हा गंभीर गुन्हा आहे. असे करणाऱ्याविरुद्ध भारतीय न्याय संहिता, २०२३ चे कलम ३३६(२), ३३६(३), ३३७, ३४०(२) व ३४१ अन्वये गुन्हा दाखल करण्यात येईल.</p>`;
function certBody(a,mode,noSign){if(a.jb)return jobCertBody(a,noSign);const rows=mode===1?a.inc.slice(2):a.inc,n=rows.length;
 const S=a.saja,mz=esc(S.mouje),loc=`ता. ${esc(S.ta)} जि. ${esc(S.ji)}`,signed=!noSign&&a.useSign!==false&&a.sign&&okImg(a.sign);
 /* रहिवासी अहवाल : जुन्या दाखल्यांत असायचाच — म्हणून rah:false असेल तरच वगळला जातो */
 const rah=a.rah!==false;
 const sgn=h=>signed?`<img src="${a.sign}" alt="सही-शिक्का" style="height:${h}em;max-width:16em;object-fit:contain;display:block;margin:0 auto">`:`(सही व शिक्का)<br>ग्रा.म.अधिकारी ${mz}<br>${loc.replace(" जि.","<br>जि.")}`;
 const B="border:1px solid #333;padding:.3em .45em;vertical-align:middle",TH=B+";background:#f3f3f3;font-weight:700;text-align:center",C=B+";text-align:center";
 return `<div class="cb" style="display:flex;flex-direction:column;flex:1;min-height:0">
 ${certDecl(a,mode)}
 ${a.fid||a.jk?`<p style="text-align:right;margin:0 0 2px">${a.fid?`फार्मर आयडी : <b>${esc(a.fid)}</b>`:""}${a.fid&&a.jk?"<br>":""}${a.jk?`जावक क्रमांक : <b>${mr(a.jk)}</b> / ${mr(a.jy)}`:""}</p>`:""}
 <p style="text-align:center;margin:0"><b style="font-size:1.45em">-: उत्पन्नाचा अहवाल :-</b></p>${rah?`<p style="text-align:center;margin:0;font-size:.9em">(रहिवासी चौकशी अहवालासह)</p>`:""}
 <p style="text-align:center;margin:0 0 .3em"><b>(परीशिष्ट ब -फॉर्म क)</b></p>
 <p style="margin:0"><b>वाचले-</b> १. शासन निर्णय महसूल व वनविभाग संकीर्ण २०११/प्र.क्र/१-ई/८३/ दि २१/०२/२०११</p>
 <p style="margin:0 0 0 3.2em">२. शासन निर्णय महसूल व वनविभाग संकीर्ण २०१२/प्र.क्र.१८ई-१/ दि ३१/०३/२०१२</p>
 <p style="margin:0 0 0 3.2em">३. शासन परीपत्रक महसूल व वनविभाग संकीर्ण २०१७/प्र.क्र. ७४/ई-१अ दि १८/१०/२०१७</p>
 <p style="margin:0 0 .3em 3.2em">४. शासन शुध्दीपत्रक महसूल व वनविभाग संकीर्ण २०१७/प्र.क्र. ७४/ई-१अ दि ०३/११/२०१७</p>
 <p style="font-size:.88em;margin:0 0 .35em">(महाराष्ट्र शासन परीपत्रक दि १८/१०/२०१७ अन्वये ग्राम महसूल अधिकारी उत्पन्न अहवाला आधारे लाभार्थ्याला कोणताही लाभ देणे अपेक्षीत नाही, तथापी मा. तहसिलदार सो. यांचेकडून देणेत येणारे उत्पन्न प्रमाणपत्र हे अंतिम/वैध राहिल.)</p>
 <p style="text-align:justify;margin:0 0 .35em">ग्राम महसूल अधिकारी सजा -- ${esc(S.saja)} ${loc} यांजकडून अहवाल देण्यात येतो की, <b>${esc(a.nm)}</b> हे/ह्या राहणार मौजे - ${esc(a.v)} ${loc} यांनी त्यांचे अर्ज व स्वयंघोषणापत्रा मध्ये दिलेल्या माहितीनुसार त्यांच्या कुटुंबात ${a.fam?`<b>${esc(mr(a.fam))}</b>`:blankBox(2.6)} व्यक्ती असून एकूण कुटुंबात <b>${esc(mr(a.land))}</b> हे. आर. ${a.gat?`(गट क्र. <b>${esc(mr(a.gat))}</b>) `:""}जमीन आहे असे नमूद केलेले आहे. अर्ज व स्वयंघोषणापत्रा नुसार सर्व मार्गांनी मिळून एकत्रित कुटुंबातील उत्पन्न खालील प्रमाणे आहे.</p>
 <table style="width:100%;border-collapse:collapse;margin:0 auto .35em;font-size:.9em;line-height:1.3" border="1" cellpadding="2">
  <tr><th style="${TH}">सन</th><th style="${TH}">उत्पन्न रक्कम रुपये</th><th style="${TH}">उत्पन्न रक्कम रुपये (अक्षरी)</th><th style="${TH}">उत्पन्न स्रोत</th></tr>
  ${rows.map(r=>`<tr><td style="${C};white-space:nowrap">${esc(r.y)}</td><td style="${C}">${r.amt?esc(mr(r.amt)):""}</td><td style="${C}">${esc(r.w)}</td><td style="${C}">${r.amt?esc(r.src):""}</td></tr>`).join("")}
 </table>
 <p style="text-align:justify;margin:0 0 .35em">मी अर्जदार <b>${esc(a.nm)}</b>, स्वयंघोषणापत्र व अर्जामध्ये खरी माहिती देत आहे. जर मी दिलेली माहिती खोटी आढळून आल्यास भारतीय न्याय संहिता, २०२३ चे कलम २३६ व २३७ अन्वये संबंधित कायद्यानुसार माझ्यावर खटला भरला जाईल व कलम २२९(२) नुसार मी शिक्षेस पात्र राहीन. स्वयंघोषणापत्रा मधील माहितीबाबत अर्जदाराची सर्वस्वी जबाबदारी राहील. हा उत्पन्न अहवाल अर्जदार यांचे अर्ज व स्वयंघोषणापत्र यावरून दिला आहे.</p>
 ${rah?`<table style="width:100%;border:0;border-collapse:collapse;margin:0 0 .2em"><tr><td style="border:0;vertical-align:bottom;padding:0">ठिकाण :- ${mz}<br>दिनांक :- ${esc(a.dt)}</td><td style="border:0;text-align:center;vertical-align:bottom;padding:0;width:45%">${sgn(4.6)}</td></tr></table>
 <div style="border-top:1.5px dashed #555;margin:.15em 0 .2em"></div>
 <p style="text-align:center;margin:.2em 0 .1em"><b style="font-size:1.15em">रहिवाशी चौकशी अहवाल</b></p>
 <p style="text-align:justify;margin:0">ग्राम महसूल अधिकारी सजा - ${esc(S.saja)} ${loc} यांचे कडून स्थानिक चौकशी अहवाल देण्यात येतो कि, <b>${esc(a.nm)}</b> हे मौजे ${esc(a.v)} ${loc} येथिल रहिवासी आहेत. हा रहिवासी अहवाल स्थानिक चौकशी व ${a.rc?`<b>${esc(a.rct)}</b> शिधा पत्रिका क्र. <b>${esc(a.rc)}</b>`:`<span style="white-space:nowrap">शिधा पत्रिका क्र. ${blankBox(10)}</span>`} वरुन दिला असे.</p>`:""}
 <table style="width:100%;margin:0;border:0;border-collapse:collapse"><tr><td style="border:0;vertical-align:top;padding:.25em 0 0">ठिकाण :- ${mz}<br>दिनांक :- ${esc(a.dt)}<br>अर्ज क्र. :- ${esc(mr(a.no))}${a.fm?`<br>मोबाईल :- ${esc(mr(a.fm))}`:""}</td>
 <td style="border:0;text-align:center;vertical-align:top;padding:.1em 0 0;width:45%">${sgn(rah?4.6:6)}</td></tr></table><div style="margin-top:auto">${certNote}</div></div>`;
}
/* रेशन कार्ड क्रमांक / कुटुंबातील व्यक्ती दिल्या नसल्यास दाखल्यात हाताने लिहिण्यासाठी कंसातील मोकळी जागा */
const blankBox=w=>`<span style="white-space:nowrap">(<span style="display:inline-block;width:${w}em"></span>)</span>`;
/* अंतिम दाखल्याच्या वर — अर्जदाराचे स्वयं घोषणापत्र (तलाठी कार्यालयाच्या छापील नमुन्याप्रमाणे) + अर्जदाराची सही / अंगठा */
function certDecl(a,mode){const d=a.rs?a:declRec(a),S=a.saja||saja,rows=(d.inc||a.inc||[]).slice(mode===1?2:0);
 const B="border:1px solid #333;padding:.12em .4em;vertical-align:middle",TH=B+";background:#f3f3f3;font-weight:700;text-align:center",C=B+";text-align:center";
 const srcs=[...new Set(rows.filter(r=>r.amt&&r.src).flatMap(r=>String(r.src).split(/\s*(?:[\/,]|\sव\s|\sआणि\s)\s*/)).map(x=>x.trim()).filter(Boolean))].join("/")||"शेती";
 const dt=a.rs===1?"":a.rs===2&&a.sgAt?String(a.sgAt).split(" ")[0]:a.ad?String(a.ad).split(" ")[0]:(a.dt||"");
 const sg=a.sg&&okImg(a.sg)?`<img src="${a.sg}" alt="अर्जदाराची सही / अंगठा" style="height:3.2em;max-width:11em;object-fit:contain;display:block;margin:0 auto">`:`<div style="height:2.4em"></div>`;
 return `<div class="dcl" style="border-bottom:1.5px solid #222;padding-bottom:.35em;margin-bottom:.45em">
 <p style="text-align:center;margin:0"><b style="font-size:1.15em">स्वयं घोषणापत्र</b></p>
 <p style="text-align:justify;margin:0 0 .25em">मी श्रीमती/श्री. <b>${esc(a.nm)}</b> रा. ${esc(a.v)} ता. ${esc(S.ta)} जि. ${esc(S.ji)}${a.age?` वय- <b>${esc(mr(a.age))}</b>`:""} धंदा- <b>${esc(srcs)}</b> सत्य प्रतिज्ञेवर घोषित करितो/करिते कि मी वरील गावाचा/ची रहिवासी असून माझे कुटुंबात <b>${esc(mr(d.land||"—"))}</b> हे. आर. जमीन आहे. माझे <b>${esc(srcs)}</b> पासून मिळणारे उत्पन्न खालील प्रमाणे आहे.</p>
 <table style="width:100%;border-collapse:collapse;margin:0 auto .25em;font-size:.9em;line-height:1.3" border="1" cellpadding="2">
  <tr><th style="${TH}">सन</th><th style="${TH}">उत्पन्न रक्कम रुपये</th><th style="${TH}">उत्पन्न रक्कम रुपये (अक्षरी)</th><th style="${TH}">उत्पन्न स्रोत</th></tr>
  ${rows.map(r=>`<tr><td style="${C};white-space:nowrap">${esc(r.y)}</td><td style="${C}">${r.amt?esc(mr(r.amt)):""}</td><td style="${C}">${esc(r.w||"")}</td><td style="${C}">${r.amt?esc(r.src||""):""}</td></tr>`).join("")}
 </table>
 <p style="text-align:justify;margin:0">वरील प्रमाणे उत्पन्न असून वरील माहिती खोटी आढळून आलेस भारतीय न्याय संहिता, २०२३ चे कलम २३६ व २३७ अन्वये संबंधित कायद्यानुसार माझ्यावर खटला भरला जाईल व कलम २२९(२) नुसार मी शिक्षेस पात्र राहीन.</p>
 <table style="width:100%;border:0;border-collapse:collapse;margin:0"><tr><td style="border:0;vertical-align:bottom;padding:0">दिनांक :- ${esc(dt)}</td>
 <td style="border:0;text-align:center;vertical-align:bottom;padding:0;width:42%">${sg}स्वयंघोषणापत्र करणाऱ्याची सही / अंगठा</td></tr></table></div>`}
function pageHTML(a,mode){return `<div class="a4" style="padding:22px"><div class="a4in" style="padding:20px 30px 22px">${certBody(a,mode)}</div></div>`}
/* अक्षरांचा आकार: पान भरेल इतका मोठा, पण एका A4 मध्ये मावेल इतकाच */
async function fitA4(a4){const inn=a4.querySelector(".a4in");if(window.tbPrintFonts)await tbPrintFonts();
 try{if(document.fonts){await Promise.all(['400 20px "Noto Serif Devanagari"','700 20px "Noto Serif Devanagari"'].map(f=>document.fonts.load(f).catch(()=>0)));await document.fonts.ready}}catch(e){}
 await Promise.all([...a4.querySelectorAll("img")].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));
 const over=()=>inn.scrollHeight>inn.clientHeight+1;let f=12;inn.style.fontSize=f+"px";
 while(f<26){inn.style.fontSize=(f+.5)+"px";if(over())break;f+=.5}inn.style.fontSize=f+"px";
 while(f>10&&over()){f-=.5;inn.style.fontSize=f+"px"}
 f=Math.max(10,f-1);inn.style.fontSize=f+"px"; /* PDF साठी थोडी सुरक्षित जागा */
 /* उरलेली मोकळी जागा ओळींमधील अंतर वाढवून भरणे — सहीवर जास्त रिकामी जागा राहू नये */
 const cb=inn.querySelector(".cb"),sig=cb.lastElementChild,gap=()=>{const p=sig.previousElementSibling;return sig.offsetTop-(p.offsetTop+p.offsetHeight)};
 let lh=1.55;inn.style.lineHeight=lh;while(lh<2.6){inn.style.lineHeight=(lh+.02).toFixed(2);if(over()||gap()<f*1.2)break;lh+=.02}inn.style.lineHeight=lh.toFixed(2);
 return f}
function scaleA4(){const w=document.querySelector(".a4wrap");if(!w)return;const a4=w.firstElementChild,s=w.clientWidth/794;a4.style.transform=`scale(${s})`;w.style.height=1123*s+"px"}
addEventListener("resize",scaleA4);
const isSigned=a=>a.useSign!==false&&!!a.sign&&okImg(a.sign);
const isCert=a=>a.st==="d"&&!!(a.cert||a.inst)&&isSigned(a);
/* जुन्या दाखल्यावरील सही-शिक्का नवीन करणे : फक्त तलाठी, फक्त स्वतःच्या सजाचा दाखला; बदलाची नोंद (sgLog) दाखल्यासोबत राहते */
const sgMine=a=>!a.saja||a.saja.saja===saja.saja||a.saja.mouje===saja.mouje;
const sgSwapHTML=a=>{const L=Array.isArray(a.sgLog)?a.sgLog:[],log=L.length?`<p style="margin:8px 0 0;font-size:14px;color:var(--mute)">सही-शिक्का बदलला : ${esc(L[L.length-1].at)}</p>`:"";
 if(!isSigned(a)||!okImg(SG.img)||SG.img===a.sign)return log;
 const im=(u,t)=>`<div style="text-align:center"><img src="${u}" alt="${t}" style="height:84px;max-width:100%;object-fit:contain;background:#fff;border:1px solid #ccc;border-radius:8px;padding:4px"><div style="font-size:14px">${t}</div></div>`;
 return `<div style="margin-top:12px;border-top:1px dashed #ccc;padding-top:10px"><b>या दाखल्यावर जुना सही-शिक्का आहे</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0">${im(a.sign,"दाखल्यावरील जुना")}${im(SG.img,"अपलोड केलेला नवीन")}</div>
  <button type="button" class="btn g" id="sgSwap">🔄 या दाखल्यावर नवीन सही-शिक्का लावा</button></div>${log}`};
const stamp=()=>{const d=new Date(),p2=x=>String(x).padStart(2,"0");return mr(`${p2(d.getDate())}/${p2(d.getMonth()+1)}/${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}`)};
/* तलाठी (ऐच्छिक) : शेतकऱ्याच्या WhatsApp वर तयार संदेश — पाठवायचा की नाही ते तलाठी ठरवतात */
const waCert=a=>{const m=en(String(a.mob||a.by||"")).replace(/\D/g,"");if(role!=="talathi"||!/^[6-9]\d{9}$/.test(m)||!(needSig(a)||isCert(a)))return"";
 const L="https://talathibhausaheb.com/#mycerts",t=needSig(a)?`नमस्कार, ${a.nm} यांच्या उत्पन्नाच्या दाखल्यासाठी (अर्ज क्र. ${a.no}) आपली नवीन सही बाकी आहे. “माझे दाखले” उघडा, याच मोबाईल नंबरने लॉग इन करा व सही करा : ${L}`:`नमस्कार, ${a.nm} यांचा उत्पन्नाचा दाखला (अर्ज क्र. ${a.no}) तयार झाला आहे. “माझे दाखले” उघडा, याच मोबाईल नंबरने लॉग इन करा व दाखला डाऊनलोड करा : ${L}`;
 return `<a class="btn noprint" id="waCert" target="_blank" rel="noopener" href="https://wa.me/91${m}?text=${encodeURIComponent(t)}" style="display:flex;justify-content:center;margin:10px 0;background:#128C4B;color:#fff;text-decoration:none">💬 शेतकऱ्याला WhatsApp वर कळवा (ऐच्छिक)</a>`};
function certHTML(a,mode){
 return (role==="talathi"?needSig(a)?`<div class="note noprint" style="margin:0 0 10px;border:2px solid #f59e0b"><b>✍️ अर्जदाराची नवीन सही बाकी आहे.</b> ${a.sgBad?"आधीची सही स्पष्ट नसल्याने आपण पुन्हा सही मागवली आहे.":"आपण उत्पन्न बदलल्याने स्वयंघोषणापत्रातही नवीन रक्कम घेतली व जुनी सही काढली."} शेतकऱ्याने “माझे दाखले” मध्ये सही केल्यावरच त्याला दाखला मिळेल. (शेतकरी समोर असल्यास प्रिंट काढून त्यावर हाताने सही / अंगठा घेता येईल.)${waCert(a)}</div>`
  :oldDiff(a)?`<div class="note noprint" style="margin:0 0 10px;border:2px solid #f59e0b"><b>स्वयंघोषणापत्र व अहवालातील उत्पन्न वेगळे आहे.</b> स्वयंघोषणापत्रातही अहवालाचे उत्पन्न घ्यायचे असल्यास अर्जदाराची नवीन सही लागेल.<br><button type="button" class="btn g sm" id="rsAsk" style="margin-top:8px">नवीन रक्कम घ्या व अर्जदाराची सही मागवा</button></div>`:"":"")+`<div class="tabs noprint" role="tablist" style="margin:4px 0 10px" ${a.jb?"hidden":""}><button class="tab ${mode===1?"on":""}" data-m="1">१ वर्षाचा उत्पन्न दाखला</button><button class="tab ${mode===3?"on":""}" data-m="3">३ वर्षांचा उत्पन्न दाखला</button></div>
 <p class="noprint" style="margin:0 0 8px;font-size:14px;color:var(--mute)">${mode===1?`फक्त चालू वर्ष (${esc(a.inc[2].y)}) चे उत्पन्न`:`चालू वर्ष व मागील २ वर्षे (${esc(a.inc[0].y)} ते ${esc(a.inc[2].y)})`}</p>
 ${isCert(a)?`<div class="ok noprint" style="margin:6px 0 0"><b>✓ हा दाखला प्रमाणित आहे</b> — तलाठींनी डिजिटल सही-शिक्क्याने प्रमाणित केला (${esc(a.certAt||a.dt)}). ${role==="farmer"?"खालील बटणाने PDF डाऊनलोड करता येईल.":"शेतकऱ्याला तो त्याच्या लॉग इनमध्ये लगेच दिसेल."}</div>${waCert(a)}`:a.st==="d"&&role==="farmer"?`<div class="note noprint" style="margin:6px 0 0">हा दाखला डिजिटल सहीने प्रमाणित केलेला नाही — प्रत तलाठी कार्यालयातून सही-शिक्का करून घ्या.</div>`:""}
 ${role==="talathi"&&!a.jb?`<div class="tabs noprint" role="tablist" style="margin:0 0 10px"><button type="button" class="tab ${a.rah!==false?"on":""}" data-rh2="1">🏠 रहिवासी अहवालासह (२ सही-शिक्के)</button><button type="button" class="tab ${a.rah===false?"on":""}" data-rh2="0">📄 फक्त उत्पन्न अहवाल (१ सही-शिक्का)</button></div>`:""}
 <div class="a4wrap" id="doc">${pageHTML(a,mode)}</div>
  ${role==="talathi"?`<div class="card noprint" style="margin:16px 0 0"><h4 style="margin:0 0 4px">डिजिटल सहीचा दाखला द्यायचा आहे का?</h4><p style="margin:0 0 8px;font-size:14px;color:var(--mute)">“होय” दाबताच दाखला प्रमाणित होतो${a.jb?"":" (१ व ३ वर्षांचे दोन्ही)"}. डाऊनलोड करणे आवश्यक नाही.</p>
   <div class="tabs" role="radiogroup" style="margin:0"><button type="button" class="tab ${isSigned(a)?"on":""}" data-ds="1" role="radio" aria-checked="${isSigned(a)}">होय — सही-शिक्क्यासह</button><button type="button" class="tab ${isSigned(a)?"":"on"}" data-ds="0" role="radio" aria-checked="${!isSigned(a)}">नाही — सहीशिवाय</button></div>
   <p style="margin:8px 0 0;font-size:14px;color:var(--mute)">${isCert(a)?`<b style="color:var(--g)">✓ प्रमाणित — ${esc(a.certAt||a.dt)}</b>. दाखल्यावर डिजिटल सही-शिक्का आहे.`:"दाखल्यावर “(सही व शिक्का) ग्रा.म.अधिकारी…” अशी जागा राहील — प्रिंट काढून हाताने सही-शिक्का करा."}</p>
   ${sgSwapHTML(a)}
   <div class="err" id="dsErr"></div></div>`:""}
  <div class="noprint" style="margin-top:16px;font-weight:700">डाऊनलोड / प्रिंट <span style="font-weight:400;color:var(--mute);font-size:14px">(ऐच्छिक)</span></div>
  <div class="noprint" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">
   <button class="btn ${role==="talathi"?"o":"g"}" id="pdf">${mode===1?"१ वर्षाचा":"३ वर्षांचा"} दाखला PDF डाऊनलोड करा${isSigned(a)?" (डिजिटल सहीसह)":" (सहीशिवाय)"}</button>
   ${role==="talathi"?`<button class="btn o" id="dl" hidden>वर्ड फाईल (संपादनासाठी, सहीशिवाय)</button>`:""}
   <button class="btn y" id="pr" hidden>प्रिंट करा</button>
   ${a.jb?jobAppBtn(a).replace("btn o sm","btn o"):""}<button class="btn o" id="back">← मागे</button></div>
  <button type="button" class="btn noprint" id="pdfWa" style="width:100%;justify-content:center;margin:10px 0 0;background:#128c4b;color:#fff;white-space:normal;line-height:1.25">WhatsApp वर दाखला (PDF) पाठवा</button>
  <div class="err" id="dErr"></div>`;
}
/* तलाठी : जुन्या अर्जातील सही अस्पष्ट असल्यास सूचना — फक्त सही कापून घ्या किंवा अर्जदारास पुन्हा सही मागा. मूळ सही a.d0.sg मध्ये राहते */
const sigKeep=a=>{if(!a.d0)a.d0=JSON.parse(JSON.stringify({inc:a.inc||[],fam:a.fam||"",land:a.land||"",mode:a.mode||1,fid:a.fid||"",gat:a.gat||"",sg:a.sg||"",...(a.jb?{jb:a.jb}:{})}));else if(a.d0.sg===undefined)a.d0.sg=a.sg||""};
async function sigAsk(a,root){if(role!=="talathi"||!a||a.other||a.self||a.st!=="d"||a.rs===1||!okImg(a.sg)||!window.sigOld||!sgMine(a))return;const u=a.sg,r=await sigOld(u);
 if(!r.bad||!view||view.a!==a||a.sg!==u||document.getElementById("sigBad"))return;
 root.insertAdjacentHTML("afterbegin",`<div class="note noprint" id="sigBad" style="margin:0 0 10px;border:2px solid #f59e0b"><b>⚠️ अर्जदाराची सही स्पष्ट दिसत नाही.</b><div style="display:flex;gap:10px;flex-wrap:wrap;margin:8px 0"><div><img src="${u}" alt="सध्याची सही" style="max-height:120px;max-width:140px;background:#fff;border:1px solid #ccc"><br><small>सध्याची</small></div>${r.cut?`<div><img src="${r.cut}" alt="कापलेली सही" style="max-height:120px;max-width:180px;background:#fff;border:2px solid var(--g)"><br><small>फक्त सही</small></div>`:""}</div>
  ${r.cut?`<button type="button" class="btn g sm" id="sigCut" style="margin:0 6px 6px 0">✂️ फक्त सही घ्या</button>`:""}<button type="button" class="btn o sm" id="sigNew">✍️ अर्जदारास पुन्हा सही मागा</button></div>`);
 const c=document.getElementById("sigCut");if(c)c.onclick=()=>{sigKeep(a);a.sg=r.cut;a.sgC=1;save();render()};
 document.getElementById("sigNew").onclick=()=>{if(!confirm("अर्जदाराची आधीची सही काढून नवीन सही मागायची?\n\nअर्जदाराने “माझे दाखले” मध्ये पुन्हा सही करेपर्यंत त्याला हा दाखला डाऊनलोड करता येणार नाही."))return;sigKeep(a);askSign(a);a.sgBad=1;save();render()}}
/* ===== ✍️ शेतकरी : तलाठींनी ठरवलेले उत्पन्न पाहून नवीन सही → मगच दाखला ===== */
const RSG={};
const sigOkHTML=u=>`<span style="display:block"><img src="${u}" alt="सही" style="display:block;height:auto;max-height:110px;width:auto;max-width:100%;background:#fff;border:2px solid var(--g);border-radius:8px;padding:4px"><b style="display:block;margin-top:4px;font-size:15px">✓ दाखल्यावर अशी सही येईल. स्पष्ट दिसत नसल्यास पुन्हा फोटो काढा.</b></span>`;
function resignHTML(a){const m=a.mode||1,sl=L=>(L||[]).slice(m===1?2:0),N=sl(a.inc),O=sl(a.d0&&a.d0.inc),t=RSG[a.no]||{};
 const cam=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="margin-right:4px"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>`;
 return `<details class="card" data-rsf="${esc(a.no)}" open style="margin:0 0 12px;border:3px solid #f59e0b"><summary style="cursor:pointer;font-weight:800;font-size:18px;list-style:none;display:flex;align-items:center;gap:10px"><span style="font-size:28px">📁</span><span style="flex:1">✍️ सही करा व दाखला मिळवा<br><small style="font-weight:400">अर्ज क्र. ${esc(mr(a.no))} — ${esc(a.nm)}</small></span></summary>
 <p style="margin:12px 0 6px;font-size:16px">${a.sgBad?"आपली आधीची सही स्पष्ट दिसत नाही. कृपया पुन्हा सही करून जवळून स्पष्ट फोटो काढा. दाखल्यातील उत्पन्न :":"तलाठी भाऊसाहेबांनी आपल्या दाखल्यातील उत्पन्न बदलले आहे. स्वयंघोषणापत्रात आता हे उत्पन्न येईल :"}</p>
 ${N.map((r,i)=>`<div style="border:2px solid var(--p);border-radius:12px;padding:10px 12px;margin:0 0 8px"><small>सन ${esc(r.y)} · ${esc(r.src||"")}</small><div style="font-size:26px;font-weight:800">${rs(+en(String(r.amt||0))||0)}</div><div style="font-size:15px">${esc(r.w||"")}</div>${a.jb?`<div style="font-size:15px">शेती ${rs(jobGrp(a.jb,0,i))} · नोकरी ${rs(jobGrp(a.jb,1,i))} · इतर ${rs(jobGrp(a.jb,2,i))}</div>`:""}${O[i]&&O[i].amt&&O[i].amt!==r.amt?`<small style="color:var(--mute)">अर्जातील आधीचे उत्पन्न : ${rs(+en(String(O[i].amt))||0)}</small>`:""}</div>`).join("")}
 <p style="margin:0 0 4px;font-size:15px;color:var(--r);font-weight:700">हे उत्पन्न बरोबर नसल्यास सही करू नका — तलाठी कार्यालयाशी संपर्क साधा.</p>
 <div class="drow"><span class="dn">खातेदाराची सही / अंगठा<br><small>कोऱ्या कागदावर सही किंवा अंगठा करून फोटो काढा</small></span><span class="ds">${t.img?sigOkHTML(t.img):""}</span><span class="ups"><label class="btn o sm">${cam}कॅमेरा<input type="file" accept="image/*" capture="environment" data-rsi hidden></label><span class="or2">किंवा</span><label class="btn o sm">अपलोड करा<input type="file" accept="image/*" data-rsi hidden></label></span></div>
 <label style="font-weight:400;display:flex;gap:10px;align-items:flex-start;margin-top:12px"><input type="checkbox" data-rsc ${t.ok?"checked":""} style="width:22px;min-height:22px;margin-top:4px;flex:none"> वरील उत्पन्न मी वाचले असून ते खरे आहे. ते खोटे आढळल्यास कायदेशीर कारवाईस मी पात्र राहीन.</label>
 <div class="err" data-rse>${esc(t.er||"")}</div>
 <button type="button" class="btn g" data-rsk style="width:100%" ${t.busy?"disabled":""}>${t.busy?"सही पाठवत आहे…":"सही सादर करा व दाखला मिळवा"}</button></details>`}
function resignBind(root,again){root.querySelectorAll("[data-rsf]").forEach(f=>{const no=f.dataset.rsf,t=RSG[no]=RSG[no]||{},e=x=>{t.er=x;again()};
 f.querySelectorAll("[data-rsi]").forEach(i=>i.onchange=async()=>{const x=i.files[0];i.value="";if(!x)return;f.querySelector(".ds").textContent="वाचत आहे…";
  try{const u=await window.procImg(x,"sg");if(!okImg(u))throw 0;t.img=u;t.er="";again()}catch(z){t.img="";e(z&&z.m||"फोटो उघडता आला नाही — JPG किंवा PNG फोटो द्या.")}});
 const c=f.querySelector("[data-rsc]");c.onchange=()=>{t.ok=c.checked};
 f.querySelector("[data-rsk]").onclick=async()=>{const a=apps.find(y=>y.no===no);if(!a||t.busy)return;
  if(!t.img)return e("आधी सही किंवा अंगठ्याचा फोटो टाका.");if(!t.ok)return e("“वरील उत्पन्न मी वाचले” यावर खूण करा.");
  if(!fbOn()||!a._id||!FB.signApp)return e("सर्व्हरशी जोडणी नाही — इंटरनेट तपासा व पुन्हा प्रयत्न करा.");
  t.busy=1;t.er="";again();const at=stamp(),img=t.img;
  try{await FB.signApp(a._id,img,at);const b=apps.find(y=>y.no===no)||a;Object.assign(b,{sg:img,sgAt:at,rs:2});delete RSG[no];role="farmer";view={k:"see",a:b};if(location.hash!=="#income")location.hash="income";render();scrollTo(0,0)}
  catch(z){console.error(z);t.busy=0;e("सही सर्व्हरवर जतन झाली नाही — "+fbErr(z&&z.code||"net"))}}})}
function docBlob(a,mode){const body=certBody(a,mode,true);
 const html=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>@page WordSection1{size:595.3pt 841.9pt;margin:36pt;border:double windowtext 4.5pt;padding:18pt;mso-page-border-surround-header:no;mso-page-border-surround-footer:no}div.WordSection1{page:WordSection1}body{font-family:Kokila,Mangal,"Nirmala UI",serif;font-size:16pt;line-height:1.35}table{font-size:15pt}</style></head><body><div class="WordSection1">${body}</div></body></html>`;
 return new Blob(["﻿"+html],{type:"application/msword"})}
const libs={};function loadLib(src){return libs[src]||(libs[src]=new Promise((ok,no)=>{const t=document.createElement("script");t.src=src;t.onload=ok;t.onerror=()=>{delete libs[src];no()};document.body.appendChild(t)}))}
/* उत्पन्न दाखल्याची PDF नेहमी ८०–१०० KB : या मर्यादेत बसणारी सर्वात स्पष्ट प्रत आपोआप निवडली जाते */
const PDFKB=[84*1024,98*1000];
function pdfFit(c,build){const mk=(s,q)=>{let k=c;if(s<1){k=document.createElement("canvas");k.width=Math.round(c.width*s);k.height=Math.round(c.height*s);const x=k.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(c,0,0,k.width,k.height)}return build(k.toDataURL("image/jpeg",q))};
 let small=null;
 for(const[s,qm]of[[1,.4],[.88,.38],[.8,.34],[.72,.3],[.64,.2],[.56,.1],[.45,.05]]){let lo=qm,hi=.95,best=null,b=mk(s,lo);if(b.size>PDFKB[1])continue;best=b;
  for(let i=0;i<7;i++){const q=(lo+hi)/2;b=mk(s,q);if(b.size<=PDFKB[1]){best=b;lo=q}else hi=q}
  small=best;break}
 if(!small)small=mk(.4,.05);
 /* किमान ८० KB : कमी पडल्यास PDF च्या शेवटी टिप्पणी (मजकूर बदलत नाही) */
 return small.size<PDFKB[0]?new Blob([small,"\n%"+" ".repeat(PDFKB[0]-small.size)+"\n%%EOF\n"],{type:"application/pdf"}):small}
/* स्पष्ट प्रत : मूळ रिझोल्यूशन, मोजक्या छटा (करड्या + सही-शिक्क्याचे रंग) — JPEG पेक्षा अक्षरे जास्त ठळक */
async function pdfSharp(c,title){
 if(typeof CompressionStream==="undefined")return null;
 const zip=async u=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
 const hex=t=>"FEFF"+[...Array(t.length).keys()].map(i=>t.charCodeAt(i).toString(16).padStart(4,"0")).join("").toUpperCase();
 const one=async(k,lv)=>{const W=k.width,H=k.height,d=k.getContext("2d").getImageData(0,0,W,H).data,sat=i=>Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])>36;
  /* रंगीत भागाचे (सही-शिक्का) मुख्य रंग शोधणे */
  let S=[];for(let i=0;i<d.length;i+=4)if(sat(i))S.push(i);const col=[],nc=S.length>40?Math.min(6,16-lv):0;
  if(nc){const st=Math.max(1,Math.floor(S.length/4000)),P=S.filter((_,i)=>i%st===0).map(i=>[d[i],d[i+1],d[i+2]]).sort((a,b)=>a[0]+a[1]+a[2]-b[0]-b[1]-b[2]);
   for(let j=0;j<nc;j++)col.push(P[Math.floor((j+.5)*P.length/nc)].slice());
   for(let t=0;t<6;t++){const A=col.map(()=>[0,0,0,0]);for(const q of P){let b=0,bd=1e9;col.forEach((m,j)=>{const e=(q[0]-m[0])**2+(q[1]-m[1])**2+(q[2]-m[2])**2;if(e<bd){bd=e;b=j}});const x=A[b];x[0]+=q[0];x[1]+=q[1];x[2]+=q[2];x[3]++}
    A.forEach((x,j)=>{if(x[3])col[j]=[x[0]/x[3],x[1]/x[3],x[2]/x[3]]})}}
  const pal=[];for(let j=0;j<lv;j++){const v=Math.round(j*255/(lv-1));pal.push([v,v,v])}col.forEach(m=>pal.push(m.map(Math.round)));
  const rb=Math.ceil(W/2),o=new Uint8Array(rb*H);
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){let n;if(nc&&sat(i)){let bd=1e9;col.forEach((m,j)=>{const e=(d[i]-m[0])**2+(d[i+1]-m[1])**2+(d[i+2]-m[2])**2;if(e<bd){bd=e;n=lv+j}})}else n=Math.round((d[i]*.299+d[i+1]*.587+d[i+2]*.114)/255*(lv-1));
   o[y*rb+(x>>1)]|=x&1?n:n<<4}
  const z=await zip(o),en=new TextEncoder(),parts=[],off=[];let len=0;const add=v=>{const b=typeof v==="string"?en.encode(v):v;parts.push(b);len+=b.length},obj=(n,v)=>{off[n]=len;add(n+" 0 obj\n"+v)};
  const cs="q 595.28 0 0 841.89 0 0 cm /I Do Q";
  add("%PDF-1.4\n");obj(1,"<</Type/Catalog/Pages 2 0 R>>\nendobj\n");obj(2,"<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n");
  obj(3,"<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R>>\nendobj\n");obj(4,`<</Length ${cs.length}>>\nstream\n${cs}\nendstream\nendobj\n`);
  obj(5,`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/BitsPerComponent 4/ColorSpace[/Indexed/DeviceRGB ${pal.length-1}<${pal.flat().map(v=>v.toString(16).padStart(2,"0")).join("")}>]/Filter/FlateDecode/Length ${z.length}>>\nstream\n`);add(z);add("\nendstream\nendobj\n");
  obj(6,`<</Title<${hex(title)}>>>\nendobj\n`);
  if(len<PDFKB[0])add("%"+" ".repeat(PDFKB[0]-len)+"\n");
  const xr=len;add("xref\n0 7\n0000000000 65535 f \n"+[1,2,3,4,5,6].map(n=>String(off[n]).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<</Size 7/Root 1 0 R/Info 6 0 R>>\nstartxref\n${xr}\n%%EOF\n`);
  return new Blob(parts,{type:"application/pdf"})};
 for(const[sc,lv]of[[1,6],[1,5],[1,4],[.92,4],[.84,4],[.76,4]]){let k=c;if(sc<1){k=document.createElement("canvas");k.width=Math.round(c.width*sc);k.height=Math.round(c.height*sc);const x=k.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(c,0,0,k.width,k.height)}
  const b=await one(k,lv);if(b.size<=PDFKB[1])return b}
 return null}
async function pdfBlob(a,mode){
 if(role==="farmer"&&needSig(a))throw new Error("sign");
 await loadLib("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
 await loadLib("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
 const host=document.createElement("div");host.style.cssText="position:fixed;left:-12000px;top:0";host.innerHTML=pageHTML(a,mode);document.body.appendChild(host);
 try{const pg=host.firstElementChild;await fitA4(pg);
  const c=await html2canvas(pg,{scale:2,backgroundColor:"#ffffff",logging:false,width:794,height:1123});
  let sh=null;try{sh=await pdfSharp(c,`उत्पन्नाचा अहवाल ${a.no}`)}catch(e){}if(sh)return sh;
  return pdfFit(c,u=>{const pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"});
   pdf.addImage(u,"JPEG",0,0,595.28,841.89);pdf.setProperties({title:`उत्पन्नाचा अहवाल ${a.no}`});return pdf.output("blob")})}
 finally{host.remove()}}
async function saveFile(blob,fn){if(DL===null){try{DL=window.claude?await claude.use("downloads"):"plain"}catch(e){DL="plain"}}
 if(!DL)throw new Error("no downloads");
 if(DL==="plain"){const u=URL.createObjectURL(blob),l=document.createElement("a");l.href=u;l.download=fn;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
 else await DL.save({filename:fn,data:blob})}
/* फोनच्या "शेअर" खिडकीतून फाईल WhatsApp वर : "ok" = पाठवली / बंद केली ; "again" = पुन्हा दाबावे लागेल ; "no" = या फोनवर / या प्रकारच्या फाईलला चालत नाही */
async function waSend(F){const d={files:[F]};if(!navigator.share||!navigator.canShare||!navigator.canShare(d))return"no";const act=!navigator.userActivation||navigator.userActivation.isActive;
 try{await navigator.share(d);return"ok"}catch(e){const n=e&&e.name;return n==="AbortError"?"ok":n==="NotAllowedError"&&!act?"again":"no"}}
let DL=null;const inClaude=!!window.claude||window.top!==window;
async function bindDl(a,mode){
 const pb=document.getElementById("pdf");if(pb)pb.onclick=async()=>{const t=pb.textContent,er=document.getElementById("dErr");pb.disabled=true;pb.textContent="PDF तयार होत आहे…";er.textContent="";
  try{await saveFile(await pdfBlob(a,mode),`उत्पन्न_अहवाल_${mode}_वर्ष_${fnNo(a.no)}.pdf`)}catch(e){er.textContent="PDF तयार झाली नाही. इंटरनेट चालू आहे का ते तपासून पुन्हा प्रयत्न करा."}
  pb.disabled=false;pb.textContent=t};
 const wb=document.getElementById("pdfWa");let wF=null;if(wb)wb.onclick=async()=>{const t=wb.textContent,er=document.getElementById("dErr"),fn=`उत्पन्न_अहवाल_${mode}_वर्ष_${fnNo(a.no)}.pdf`;wb.disabled=true;er.textContent="";
  try{if(!wF){wb.textContent="दाखला तयार होत आहे…";wF=new File([await pdfBlob(a,mode)],fn,{type:"application/pdf"})}const z=await waSend(wF);
   if(z==="again")er.textContent="दाखला तयार आहे. “WhatsApp वर दाखला (PDF) पाठवा” पुन्हा एकदा दाबा.";else if(z==="no"){await saveFile(wF,fn);er.textContent="या ठिकाणाहून PDF थेट पाठवता येत नाही. ती डाउनलोड केली आहे, WhatsApp मध्ये 📎 ने जोडून पाठवा."}}
  catch(e){console.error(e);er.textContent="PDF तयार झाली नाही. इंटरनेट चालू आहे का ते तपासून पुन्हा प्रयत्न करा."}
  wb.disabled=false;wb.textContent=t};
 const b=document.getElementById("dl");const p=document.getElementById("pr");if(p&&!inClaude){p.hidden=false;p.onclick=()=>window.print()}
 if(DL===null){try{DL=window.claude?await claude.use("downloads"):"plain"}catch(e){DL="plain"}}
 if(!DL){const e=document.getElementById("dErr");if(e)e.textContent="या ठिकाणी डाऊनलोड उपलब्ध नाही.";return}
 if(!b)return;b.hidden=false;b.onclick=async()=>{
  const fn=`उत्पन्न_अहवाल_${mode}_वर्ष_${a.no}.doc`;
  try{await saveFile(docBlob(a,mode),fn)}
  catch(e){document.getElementById("dErr").textContent="डाऊनलोड झाले नाही. पुन्हा प्रयत्न करा."}}}
/* ===== शेतकऱ्याच्या अर्जावरून स्वयंघोषणापत्र (तलाठींना पडताळणीवेळी पाहण्यासाठी — ऐच्छिक) ===== */
function declBody(a){const S=a.saja||saja,loc=`ता. ${esc(S.ta)} जि. ${esc(S.ji)}`,mode=a.mode||1,rows=(a.inc||[]).slice(mode===1?2:0);
 const B="border:1px solid #333;padding:.3em .45em;vertical-align:middle",TH=B+";background:#f3f3f3;font-weight:700;text-align:center",C=B+";text-align:center";
 const dt=a.ad?String(a.ad).split(" ")[0]:(a.dt||"");
 return `<div class="cb" style="display:flex;flex-direction:column;flex:1;min-height:0">
 ${a.self?`<div style="position:relative;min-height:158px;margin:0 0 .5em"><div style="padding:34px 130px 0;text-align:center"><b style="font-size:1.45em">-: स्वयंघोषणापत्र :-</b><br><b>(उत्पन्नाचा दाखला मिळण्यासाठी)</b></div><div style="position:absolute;right:0;top:0;width:120px;height:154px;border:1px solid #333;box-sizing:border-box;overflow:hidden;text-align:center;font-size:13px;line-height:1.4;color:#555">${a.ph&&okImg(a.ph)?`<img src="${a.ph}" alt="अर्जदाराचा फोटो" style="width:118px;height:152px;display:block">`:`<div style="padding-top:52px">पासपोर्ट<br>फोटो</div>`}</div></div>`:`<p style="text-align:right;margin:0 0 2px">${a.self?"":`अर्ज क्र. : <b>${esc(mr(a.no))}</b>`}${a.fid?`${a.self?"":"<br>"}फार्मर आयडी : <b>${esc(a.fid)}</b>`:""}</p>
 <p style="text-align:center;margin:0"><b style="font-size:1.45em">-: स्वयंघोषणापत्र :-</b></p>
 <p style="text-align:center;margin:0 0 .8em"><b>(उत्पन्नाचा दाखला मिळण्यासाठी)</b></p>`}
 <p style="margin:0 0 .6em">प्रति,<br>${a.self?`मा. तहसीलदार साहेब,<br>तहसील कार्यालय, ${loc}`:`ग्राम महसूल अधिकारी (तलाठी),<br>सजा - ${esc(S.saja)}, ${loc}`}</p>
 <p style="text-align:justify;margin:0 0 .6em">मी, <b>${esc(a.nm)}</b>, राहणार मौजे <b>${esc(a.v)}</b>, ${loc}${a.fm?`, मोबाईल क्रमांक <b>${esc(mr(a.fm))}</b>`:""}, याद्वारे स्वयंघोषणा करतो / करते की —</p>
 <ol style="margin:0 0 .6em 1.2em;padding:0;text-align:justify">
  <li>माझ्या कुटुंबात एकूण ${a.fam?`<b>${esc(mr(a.fam))}</b>`:blankBox(2.6)} व्यक्ती आहेत.</li>
  <li>माझ्या नावे एकूण <b>${esc(mr(a.land||"—"))}</b> हेक्टर आर शेतजमीन आहे${a.gat?` (गट क्र. <b>${esc(a.gat)}</b>)`:""}${a.fid?`; माझा ॲग्रीस्टॅक फार्मर आयडी <b>${esc(a.fid)}</b> आहे`:""}.</li>
  ${a.self?`<li>माझा आधार क्रमांक ${a.adn?`<b>${esc(mr(a.adn.replace(/(\d{4})(?=\d)/g,"$1 ")))}</b>`:blankBox(10)} आहे.</li>`:""}
  ${a.rc?`<li>माझ्याकडे <b>${esc(a.rct||"")}</b> शिधापत्रिका (रेशन कार्ड) असून तिचा क्रमांक <b>${esc(a.rc)}</b> आहे.</li>`:`<li>माझ्या शिधापत्रिकेचा (रेशन कार्ड) क्रमांक ${blankBox(10)} आहे.</li>`}
  <li>माझ्या कुटुंबाचे सर्व मार्गांनी मिळणारे ${mode===1?"चालू वर्षाचे":"मागील तीन वर्षांचे"} वार्षिक उत्पन्न खालीलप्रमाणे आहे :</li>
 </ol>
 <table style="width:100%;border-collapse:collapse;margin:.1em auto .8em;font-size:.95em;line-height:1.4" border="1" cellpadding="4">
  <tr><th style="${TH}">सन</th><th style="${TH}">उत्पन्न रक्कम रुपये</th><th style="${TH}">उत्पन्न रक्कम रुपये (अक्षरी)</th><th style="${TH}">उत्पन्न स्रोत</th></tr>
  ${rows.map(r=>`<tr><td style="${C};white-space:nowrap">${esc(r.y)}</td><td style="${C}">${r.amt?esc(mr(r.amt)):""}</td><td style="${C}">${esc(r.w||"")}</td><td style="${C}">${r.amt?esc(r.src||""):""}</td></tr>`).join("")}
 </table>
 <p style="text-align:justify;margin:0 0 .6em">वरील सर्व माहिती माझ्या माहितीप्रमाणे खरी व बरोबर आहे. ही माहिती खोटी आढळून आल्यास भारतीय न्याय संहिता, २०२३ चे कलम २३६ व २३७ अन्वये संबंधित कायद्यानुसार माझ्यावर खटला भरला जाईल व कलम २२९(२) नुसार मी शिक्षेस पात्र राहीन, याची मला पूर्ण जाणीव आहे. या स्वयंघोषणापत्रातील माहितीबाबत सर्वस्वी जबाबदारी माझी राहील.</p>
 <table style="width:100%;margin-top:auto;padding-top:1.2em;border:0;border-collapse:collapse;font-size:1em"><tr><td style="border:0;vertical-align:bottom;padding:0">ठिकाण :- ${esc(a.v)}<br>दिनांक :- ${esc(dt)}${a.fm?`<br>मोबाईल :- ${esc(mr(a.fm))}`:""}</td>
 <td style="border:0;text-align:center;vertical-align:bottom;padding:0;width:45%">${a.sg&&okImg(a.sg)?`<img src="${a.sg}" alt="सही" style="height:3.6em;max-width:13em;object-fit:contain;display:block;margin:0 auto">`:"<br><br>"}(अर्जदाराची सही / अंगठा)<br><b>${esc(a.nm)}</b></td></tr></table>
 <p style="font-size:.8em;color:#555;margin:.8em 0 0;text-align:center">${a.rs?`तलाठी पडताळणीत बदललेले उत्पन्न दाखवून अर्जदाराची नवीन सही ${a.rs===2?"घेतली आहे":"मागवली आहे"}`:a.self?"हे स्वयंघोषणापत्र अर्जदाराने स्वतः भरलेल्या माहितीवरून तयार केले आहे":"हे स्वयंघोषणापत्र अर्जदाराने ऑनलाईन अर्जात भरलेल्या माहितीवरून आपोआप तयार केले आहे"}${a.by&&!a.self?` — अर्ज मोबाईल ${esc(mr(a.by))} वरून सादर`:""}.</p></div>`}
async function declPdf(a){await loadLib("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
 await loadLib("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
 const host=document.createElement("div");host.style.cssText="position:fixed;left:-12000px;top:0";host.innerHTML=`<div class="a4"><div class="a4in">${declBody(a)}</div></div>`;document.body.appendChild(host);
 try{const pg=host.firstElementChild;await fitA4(pg);const c=await html2canvas(pg,{scale:2,backgroundColor:"#ffffff",logging:false,width:794,height:1123});
  const pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"});pdf.addImage(c.toDataURL("image/jpeg",0.93),"JPEG",0,0,595.28,841.89);pdf.setProperties({title:`स्वयंघोषणापत्र ${a.no}`});return pdf.output("blob")}
 finally{host.remove()}}
function declSection(a){return `<details id="declD" class="card" style="margin:12px 0"><summary style="cursor:pointer;font-weight:700">📄 शेतकऱ्याचे स्वयंघोषणापत्र पहा <small style="font-weight:400;color:var(--mute)">(ऐच्छिक — अर्जातील माहितीवरून आपोआप तयार)</small></summary>
 <div class="a4wrap" id="declW"><div class="a4"><div class="a4in">${declBody(a)}</div></div></div>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn o sm" id="declDl">स्वयंघोषणापत्र PDF डाउनलोड करा</button></div><div class="err" id="declE"></div></details>`}
function bindDecl(a){const d=document.getElementById("declD");if(!d)return;const w=document.getElementById("declW");
 const sc=async()=>{if(!d.open)return;const pg=w.firstElementChild;const s=w.clientWidth/794;pg.style.transform=`scale(${s})`;w.style.height=1123*s+"px";try{await fitA4(pg)}catch(e){}};
 d.addEventListener("toggle",sc);addEventListener("resize",sc);
 document.getElementById("declDl").onclick=async e=>{const b=e.currentTarget,t=b.textContent;b.disabled=true;b.textContent="तयार होत आहे…";
  try{await saveFile(await declPdf(a),`स्वयंघोषणापत्र_${String(a.nm).replace(/\s+/g,"_")}_${fnNo(a.no)}.pdf`)}catch(x){document.getElementById("declE").textContent="PDF तयार झाली नाही. इंटरनेट चालू आहे का ते तपासा."}
  b.disabled=false;b.textContent=t}}
function verifyHTML(a){
 return `<h3>अर्ज पडताळणी — ${esc(a.no)}</h3>
 <p style="margin:0">${esc(a.nm)}, मौजे ${esc(a.v)} — ${a.fid?"फार्मर आय.डी. "+esc(a.fid):"गट "+esc(a.gat)}, ${a.rc?`${esc(a.rct)} रेशन कार्ड ${esc(a.rc)}`:"रेशन कार्ड क्रमांक दिलेला नाही (दाखल्यात मोकळी जागा राहील)"}${a.fam?"":" · कुटुंबातील व्यक्ती दिलेल्या नाहीत"}</p>
 <p class="note">शेतकऱ्याने भरलेली स्वयंघोषणा खाली आहे. ७/१२ व स्थानिक चौकशीनुसार गरज असल्यास दुरुस्त करा.</p>
 ${a.jb?`<p style="margin:8px 0"><span class="tag y" style="margin:0 6px 0 0">💼 नोकरदार</span>${jobAppBtn(a)}</p>`:""}
 <div id="docsV">${window.docsView?docsView(a.no):""}</div>
 ${declSection(a)}
 <form id="fVer" novalidate>
  <div class="row"><div><label for="vfid">फार्मर आय.डी.</label><input id="vfid" value="${esc(fidFull(a))}">${fidMk(fidFull(a))?`<small style="color:var(--r)">पूर्ण आयडी यादीत सापडला नाही — तपासून लिहा</small>`:""}</div><div><label for="vgat">गट क्र.</label><input id="vgat" value="${esc(a.gat)}"></div></div>
  <div class="row"><div><label for="fam">कुटुंबातील व्यक्ती</label><input id="fam" value="${esc(a.fam)}"></div>
  <div><label for="land">एकूण जमीन (हे. आर.)</label><input id="land" value="${esc(a.land)}"></div></div>
  ${a.jb?jobFields(a.jb):incRows(a)}
  <div class="err" id="vErr"></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn g">पडताळणी पूर्ण — दाखला द्या</button><button type="button" class="btn o" id="back">रद्द</button></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn sm" id="vRet" style="background:#f59e0b;color:#fff;border:0">↩ माघारी पाठवा</button><button type="button" class="btn sm" id="vDel" style="background:#dc2626;color:#fff;border:0">🗑 अर्ज डिलीट करा</button></div>
  <div id="vRetP" class="card" hidden style="margin:10px 0 0;border:2px solid #f59e0b;background:#fffbeb">
   <b>↩ अर्ज शेतकऱ्याकडे माघारी पाठवा</b>
   <p style="margin:4px 0 6px;font-size:14px;color:var(--mute)">शेतकऱ्याला त्याच्या "माझे दाखले" मध्ये हे कारण दिसेल. तो दुरुस्ती करून नवीन अर्ज करू शकतो.</p>
   <label for="vRetW" style="margin-top:0">माघारी पाठवण्याचे कारण</label>
   <textarea id="vRetW" rows="3" style="width:100%;box-sizing:border-box" placeholder="उदा. आधार कार्डचा फोटो स्पष्ट नाही / ७/१२ जोडलेला नाही / सही नाही">${esc(a.rr||"")}</textarea>
   <div class="err" id="vRetE"></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn g sm" id="vRetOk">माघारी पाठवा</button><button type="button" class="btn o sm" id="vRetNo">रद्द</button></div></div>
  <div id="vDelP" class="card" hidden style="margin:10px 0 0;border:2px solid #dc2626;background:#fef2f2">
   <b style="color:#991b1b">🗑 हा अर्ज कायमचा डिलीट करायचा?</b>
   <p style="margin:4px 0 8px;font-size:14px">अर्ज क्र. ${esc(a.no)} — ${esc(a.nm)}. अर्ज व त्यासोबतची सर्व कागदपत्रे सर्व्हरवरून कायमची हटवली जातील. ही क्रिया परत घेता येत नाही.</p>
   <div class="err" id="vDelE"></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn sm" id="vDelOk" style="background:#dc2626;color:#fff;border:0">होय, कायमचा डिलीट करा</button><button type="button" class="btn o sm" id="vDelNo">नाही</button></div></div>
 </form>`;
}
function masterHTML(){return `<details style="margin:6px 0 4px" ><summary style="cursor:pointer;font-weight:700">शेतकरी यादी — ${custom?"तुम्ही अपलोड केलेली, "+mr(master.length)+" नोंदी":"हिरडगाव व घोडेगाव, "+mr(master.length)+" शेतकरी"}</summary>
 <p style="font-size:15px;margin:8px 0">एक्सेलमध्ये ४ कॉलम ठेवा: <b>फार्मर आयडी · शेतकऱ्याचे नाव · गट क्र · एकूण क्षेत्र (हेक्टर आर)</b>. एका शेतकऱ्याचे अनेक गट असल्यास प्रत्येक गटासाठी वेगळी ओळ ठेवा — क्षेत्राची बेरीज आपोआप होईल.</p>
 <input type="file" id="xl" accept=".xlsx,.xls,.csv"><div class="err" id="xlErr"></div>
 ${custom?`<button class="btn o sm" id="xlClr" type="button">मूळ हिरडगाव/घोडेगाव यादी वापरा</button>`:""}</details>`}
function bindMaster(){return;const f=document.getElementById("xl");if(!f)return;const er=document.getElementById("xlErr");
 f.onchange=async()=>{const file=f.files[0];if(!file)return;er.textContent="वाचत आहे…";
  try{await loadXLSX();const wb=XLSX.read(await file.arrayBuffer(),{type:"array"});
   const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:false,defval:""});
   const n=loadSheet(rows);render();document.getElementById("msg").innerHTML=`<div class="ok">${mr(n)} ओळी (नोंदी) लोड झाल्या. आता अर्जात शेतकऱ्याचे नाव टाकताच बाकी माहिती आपोआप भरेल.</div>`}
  catch(e){er.textContent="एक्सेल वाचता आली नाही. फाईल तपासा."}};
 const c=document.getElementById("xlClr");if(c)c.onclick=()=>{custom=false;master=builtin;saveM();render()}}
function formulaHTML(){const ex=[0,0.5,1,1.5,2,3,5,10];
 return `<form id="fF" novalidate>
  <div class="fG"><div><label for="fmin">किमान उत्पन्न (₹)</label><input id="fmin" inputmode="numeric" value="${F.min}"></div>
  <div><label for="fupto">किती एकरपर्यंत</label><input id="fupto" inputmode="decimal" value="${F.upto}"></div>
  <div><label for="fper">पुढे प्रति एकर वाढ (₹)</label><input id="fper" inputmode="numeric" value="${F.per}"></div>
  <div><label for="fprop">एकराचा भाग असल्यास</label><select id="fprop"><option value="1" ${F.prop?"selected":""}>प्रमाणात वाढ</option><option value="0" ${F.prop?"":"selected"}>फक्त पूर्ण एकर</option></select></div>
  <div><label for="fround">रक्कम पूर्णांक</label><select id="fround">${[[1000,"₹१,००० पटीत"],[500,"₹५०० पटीत"],[100,"₹१०० पटीत"],[0,"करू नका"]].map(([v,t])=>`<option value="${v}" ${F.round==v?"selected":""}>${t}</option>`).join("")}</select></div>
  <div><label for="fdec">मागील वर्षी घट (%)</label><input id="fdec" inputmode="decimal" value="${F.dec}"></div>
  <div class="w"><label for="fstep">घट कशी मोजायची</label><select id="fstep"><option value="1" ${F.step?"selected":""}>दरवर्षी कमी (१०० → ९० → ८१%)</option><option value="0" ${F.step?"":"selected"}>दोन्ही वर्षे सारखी (१०० → ९० → ९०%)</option></select></div></div>
  <div class="err" id="fErr"></div>
  <div class="tfBt"><button class="btn g sm">सूत्र जतन करा</button><button type="button" class="btn o sm" id="fReset">मूळ सूत्र लावा</button></div>
 </form>
 ${tfF("fx","🧮","या सूत्राने येणारे उत्पन्न","",`<div class="scroll"><table class="fT"><thead><tr><th>एकर</th><th>चालू वर्ष</th><th>मागील वर्ष</th><th>२ वर्षांपूर्वी</th></tr></thead><tbody>${ex.map(ac=>{const c=ruleIncome(ac/HA2AC);return `<tr><td>${mr(ac)}</td><td>${rs(c)}</td><td>${rs(yearIncome(c,1))}</td><td>${rs(yearIncome(c,0))}</td></tr>`}).join("")}</tbody></table></div>`)}`}
/* एका ओळीचा फोल्डर — दाबल्यावर उघडतो; उघडा/बंद स्थिती लक्षात ठेवली जाते */
function tfF(k,ic,t,pill,body){return `<details class="card tkF tfF" data-tf="${k}" ${(window._tf||{})[k]?"open":""}><summary><span class="ic">${ic}</span><b>${t}</b>${pill||""}<small></small></summary><div class="tfB">${body}</div></details>`}
document.addEventListener("toggle",e=>{const k=e.target.dataset&&e.target.dataset.tf;if(k)(window._tf=window._tf||{})[k]=e.target.open},true);
function bindFormula(){const f=document.getElementById("fF");if(!f)return;const g=id=>document.getElementById(id).value;
 f.onsubmit=e=>{e.preventDefault();const n={min:+en(g("fmin")),upto:parseFloat(en(g("fupto"))),per:+en(g("fper")),prop:+g("fprop"),round:+g("fround"),dec:parseFloat(en(g("fdec"))),step:+g("fstep")};
  if(!(n.min>0)||!(n.upto>=0)||!(n.per>=0)||!(n.dec>=0&&n.dec<100)){document.getElementById("fErr").textContent="सर्व आकडे योग्य भरा (घट ० ते ९९% दरम्यान).";return}
  F=n;fmDone("नवीन सूत्र")};
 document.getElementById("fReset").onclick=()=>{F={...FDEF};fmDone("मूळ सूत्र")}}
async function fmDone(t){saveF();window._dirty=0;render();const say=(c,m)=>{const x=document.getElementById("msg");if(x){x.innerHTML=`<div class="${c}" role="status">${m}</div>`;x.scrollIntoView({block:"center",behavior:"smooth"})}},c=myTS();
 say("ok",`⏳ ${t} जतन होत आहे…`);try{if(!c||!window.FB||!FBU)throw{code:"net"};await FB.fmSave(c.ji,c.ta,c.vils,F);say("ok",`✓ ${t} जतन झाले. ${c.vils.map(esc).join(", ")} येथील शेतकऱ्यांच्या अर्जात किमान उत्पन्न ${rs(F.min)} लागू झाले.`)}
 catch(e){console.warn("fmSave",e);say("err",`${t} फक्त याच मोबाईलमध्ये जतन झाले. शेतकऱ्यांच्या अर्जात लागू झाले नाही : ${tPend()?"आपल्या खात्याला अजून मंजुरी मिळालेली नाही.":esc(fbErr(e&&e.code||"net"))}`)}}
/* अपलोड केलेल्या फाईली गावनिहाय : UP[गाव]={l:८अ, i:फार्मर आयडी यादी, res:जुळवलेली यादी}. याच मोबाईलमध्ये (IndexedDB) राहतात — पान बंद झाले तरी जात नाहीत */
let UP={},UPM="";
const upDb=(mode,fn)=>new Promise((ok,no)=>{const q=indexedDB.open("tb-talathi-up",1);q.onupgradeneeded=()=>q.result.createObjectStore("u");q.onerror=()=>no(q.error);
 q.onsuccess=()=>{const db=q.result,t=db.transaction("u",mode),x=fn(t.objectStore("u"));t.oncomplete=()=>{db.close();ok(x&&x.result)};t.onerror=t.onabort=()=>{db.close();no(t.error)}}});
const upKey=()=>{const t=myTS();return t?[sess.talathi,t.ji,t.ta].join("|"):""};
const upSave=()=>{const k=upKey(),c={};for(const v in UP){c[v]={...UP[v]};delete c[v].run}if(k)upDb("readwrite",st=>st.put(c,k)).catch(()=>{})};
/* लॉग इन बदलले की त्या तलाठींच्याच फाईली */
function upLoad(done){const k=upKey();if(k===UPM)return;UPM=k;UP={};if(!k)return;upDb("readonly",st=>st.get(k)).then(o=>{if(o&&UPM===k){for(const v in o)UP[v]=Object.assign(o[v],UP[v]);done()}}).catch(()=>{})}
function curInfo(){const v={};master.forEach(r=>{v[r.v||"-"]=(v[r.v||"-"]||0)+1});return Object.entries(v).map(([k,n])=>`${esc(k)} ${mr(n)}`).join(", ")}
/* ===== 📁 संपूर्ण गावाची माहिती (उत्पन्नाचा दाखला) : १. गावाचा ८अ  २. फार्मर आयडी यादी  ३. जुळविलेली यादी ===== */
function dataHTML(){return `<div data-dmfold="t"></div><div data-vdfold></div>`}
const vdOwnerTxt=e=>e.src==="b"?"मूळ यादी (वेबसाईटसोबत)":e.by&&FBU&&e.by===FBU.uid?"आपण अपलोड केलेली":`तलाठी (मोबाईल ${esc(e.mob||"-")})`;
const vdDt=t=>{if(!t)return"";const d=new Date(+t),z=n=>String(n).padStart(2,"0");return mr(`${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()}`)};
/* यादी हटवण्याचे बटण : सर्व्हरवरील यादी (अपलोड करणारे / तहसीलदार / master) किंवा वेबसाईटसोबतची मूळ यादी */
function vdAct(e){if(!e)return"";return (e.n?`<button type="button" class="btn o sm" data-vdl="${esc(e.vil)}" >⬇️ एक्सेल</button>`:"")+vdAct2(e)}
function vdAct2(e){const boss=["admin","master"].includes(FBU&&FBU.role),mine=e.by&&FBU&&e.by===FBU.uid,da=`data-vdt="${esc(e.tal||"")}" data-vdd="${esc(e.dist||"")}"`;
 if(e.src==="b")return `<button type="button" class="btn o sm" style="color:var(--r);border-color:var(--r)" data-vdb="${esc(e.vil)}">🗑️ हटवा</button>`;
 if(!(mine||boss))return `<small style="color:var(--mute)">मोबाईल ${esc(e.mob||"-")} चे तलाठी हटवू शकतात</small>`;
 if(!e.n)return `<button type="button" class="btn o sm" data-vdx="${esc(e.vil)}" data-vdr="1" ${da}>मूळ यादी परत आणा</button>`;
 return `<button type="button" class="btn o sm" style="color:var(--r);border-color:var(--r)" data-vdx="${esc(e.vil)}" ${da}>🗑️ हटवा</button>`}
function vdFolderHTML(){const ts=sess.talathi?myTS():null,E=VDT.vils||[];
 const T=["१. संपूर्ण गावाचा ८अ ची एक्सेल फाईल येथे अपलोड करा","२. फार्मर आयडी यादीची एक्सेल फाईल येथे अपलोड करा","३. वरील दोन्ही याद्यांची जुळविलेली यादी"];
 if(!ts)return tfF("l","📁",T[0],"",`<p class="note" style="margin:0">आधी <a href="#income">तलाठी लॉग इन</a> मध्ये आपला सजा व गावे निवडा.</p>`);
 const pill=n=>`<span class="pill p">${mr(n)}/${mr(ts.vils.length)}</span>`,ent=v=>E.find(x=>norm(x.vil)===norm(v));
 const own=e=>e.src==="s"&&!e.n?`<span style="color:var(--r)">यादी हटवलेली</span>`:`${mr(e.n||0)} नोंदी${e.by&&FBU&&e.by===FBU.uid?"":" · "+vdOwnerTxt(e)}${e.at?" · "+vdDt(e.at):""}`;
 /* फोल्डर १ व २ : प्रत्येक गावासमोर त्याची फाईल */
 const up=(t,unit)=>ts.vils.map(v=>{const x=(UP[v]||{})[t],ks=x&&x.bk?Object.keys(x.bk):[];
  return `<div class="tfV"><div><b>${esc(v)}</b> <small>${x&&x.bk?`${x.sh?`<span style="color:var(--g);font-weight:700">✓ ${mr(x.bk[x.sh].length)} ${unit}</span> · `:""}${esc(x.name)} · ${vdDt(x.at)}`:`<span style="color:var(--r)">अजून अपलोड नाही</span>`}</small></div>
   ${ks.length>1?`<select data-upsh="${t}" data-v="${esc(v)}" aria-label="${esc(v)} ची शीट निवडा" style="margin-top:6px"><option value="">— ${esc(v)} ची शीट निवडा —</option>${ks.map(k=>`<option value="${esc(k)}" ${k===x.sh?"selected":""}>${esc(k)} (${mr(x.bk[k].length)} ${unit})</option>`).join("")}</select>`:""}
   ${x&&x.err?`<div class="err" role="alert" style="min-height:0;margin-top:4px">${esc(x.err)}</div>`:""}
   <div class="tfBt"><label class="btn g sm">${x&&x.busy?"वाचत आहे…":x&&x.bk?"⬆️ फाईल बदला":"⬆️ एक्सेल अपलोड करा"}<input type="file" data-upf="${t}" data-v="${esc(v)}" accept=".xlsx,.xls,.csv" hidden></label>${x&&x.bk?`<button type="button" class="btn o sm" data-upd="${t}" data-v="${esc(v)}">काढा</button>`:""}</div></div>`}).join("");
 const got=t=>ts.vils.filter(v=>{const x=(UP[v]||{})[t];return x&&x.bk&&x.sh}).length;
 /* फोल्डर ३ : जुळवणी, एक्सेल व सर्व्हरवरील यादी */
 const m3=v=>{const e=ent(v),u=UP[v]||{},L=u.l&&u.l.bk&&u.l.sh,I=u.i&&u.i.bk&&u.i.sh;
  return `<div class="tfV"><div><b>${esc(v)}</b> <small>${e?own(e):`<span style="color:var(--r)">अजून यादी नाही</span>`}</small></div>
   ${u.res?resHTML(v):""}
   ${u.run?`<p class="tfN" role="status" style="font-size:15px;font-weight:700;color:var(--p)">⏳ ${esc(u.run)}</p>`:u.res&&!(u.sent&&e&&e.n)?`<div class="tfBt"><button type="button" class="btn g sm" data-upgo="${esc(v)}">ही यादी सर्व्हरवर जतन करा</button></div>`:!u.res&&!!L!==!!I?`<p class="tfN">${L?"फोल्डर २ मध्ये फार्मर आयडी यादी":"फोल्डर १ मध्ये ८अ"} अपलोड करा — यादी आपोआप जुळेल.</p>`:""}
   <div class="tfBt">${u.res&&u.sent&&e?vdAct2(e):vdAct(e)}<label class="btn o sm">⬆️ दुरुस्त यादी<input type="file" data-up4="${esc(v)}" accept=".xlsx,.xls,.csv" hidden></label></div>
   <div class="err" data-uper="${esc(v)}" role="alert" style="min-height:0;margin:0"></div></div>`};
 return tfF("l","📁",T[0],pill(got("l")),up("l","खाती"))+tfF("i","📁",T[1],pill(got("i")),up("i","शेतकरी"))
 +tfF("m","📁",T[2],vdLoading()?"":pill(ts.vils.filter(v=>{const e=ent(v);return e&&e.n}).length),`
  <div id="vdMsg" style="font-size:15px">${window._vdMsg||""}</div>
  ${vdLoading()?`<p style="color:var(--mute);margin:0">⏳ यादी येत आहे…</p>`:ts.vils.map(m3).join("")+E.filter(e=>!ts.vils.some(v=>norm(v)===norm(e.vil))).map(e=>`<div class="tfV"><div><b>${esc(e.vil)}</b> <small>(ता. ${esc(e.tal||"")}) ${own(e)}</small></div><div class="tfBt">${vdAct(e)}</div></div>`).join("")}
  ${VD.err==="permission-denied"?`<p class="err">${fbErr(VD.err)}</p>`:""}
  ${legacy.length?`<div class="note" style="margin:8px 0 0">या मोबाईलमध्ये <b>${mr(legacy.length)}</b> नोंदींची जुनी यादी आहे (${esc([...new Set(legacy.map(r=>r.v||"-"))].join(", "))}).
   <div class="tfBt"><button type="button" class="btn g sm" id="vdLg">सर्व्हरवर पाठवा</button><button type="button" class="btn o sm" id="vdLx">काढून टाका</button></div></div>`:""}`)}
/* फाईलमधील शीट : एकच असल्यास तीच; अनेक असल्यास त्या गावाच्या नावाची; न सापडल्यास तलाठी निवडतात */
function upPick(book,vil){const ks=Object.keys(book||{});if(!ks.length)return"";if(ks.length===1)return ks[0];
 return ks.find(k=>norm(k)===norm(vil))||ks.find(k=>MATCH.guessVillage(k,[vil]))||""}
function resHTML(v){const r=UP[v].res,c=f=>mr(r.filter(f).length);
 return `<div class="ok" style="margin:6px 0 0;padding:6px 10px;font-size:15px;line-height:1.45"><b>जुळवलेली यादी : एकूण ${mr(r.length)} नोंदी</b><br>फार्मर आयडी जुळले ${c(x=>!x.noid&&x.q===2)} · नाव तपासा ${c(x=>x.q===1)} · ८अ मध्ये नाव नाही ${c(x=>x.q===0)} · फार्मर आयडी नाही ${c(x=>x.noid)}
  <div class="tfBt"><button type="button" class="btn g sm" data-uprx="${esc(v)}">⬇️ जुळवलेली एक्सेल डाउनलोड करा</button></div></div>`}
async function readBook(file){await loadXLSX();const wb=XLSX.read(await file.arrayBuffer(),{type:"array"});const o={};
 wb.SheetNames.forEach(n=>{o[n]=XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:false,defval:""})});return o}
/* गावनिहाय यादी सर्व्हरवर पाठवणे */
async function vdPush(rows,msg){const ts=myTS();if(!ts)throw{code:"nots"};if(!window.FB||!FBU||FBU.kind!=="staff")throw{code:"auth"};
 const by={};rows.forEach(r=>{const v=norm(r.v);if(v)(by[v]=by[v]||[]).push(r)});const ok=[],bad=[];
 for(const[v,L]of Object.entries(by)){if(msg)msg.innerHTML=`⏳ ${esc(v)} — ${mr(L.length)} नोंदी सर्व्हरवर पाठवत आहे…`;
  try{await FB.vdSave(ts.ji,ts.ta,v,vdPack(L));ok.push(`${esc(v)} (${mr(L.length)})`)}
  catch(e){bad.push(`${esc(v)} : ${e&&e.code==="owner"?`हे गाव आधीच मोबाईल ${esc(e.mob)} च्या तलाठींनी अपलोड केले आहे — बदल त्यांना किंवा तहसीलदार (admin) यांनाच करता येतो`:fbErr(e&&e.code||"net")}`)}}
 vdSync(true);return{ok,bad}}
const vdRes=(r,msg)=>{msg.innerHTML=window._vdMsg=(r.ok.length?`<div class="ok" style="margin:6px 0 0">✓ सर्व्हरवर जतन झाले : ${r.ok.join(", ")}. आता या गावांचे शेतकरी आपले गाव निवडल्यावर ही यादी पाहू शकतील.</div>`:"")+(r.bad.length?`<div class="err" style="margin:6px 0 0">${r.bad.join("<br>")}</div>`:"")};
/* ४-कॉलम यादी वाचणे */
function parseSheet4(rows,v){if(!rows.length)return[];const h=rows[0].map(c=>norm(c).toLowerCase());
 const find=(re,d)=>{const i=h.findIndex(c=>re.test(c));return i<0?d:i};
 const iF=find(/फार्मर\s*आय|farmer\s*id|^फार्मर|^farmer|आय\s*डी/,0),iN=find(/नाव \(७|शेतकऱ्याचे नाव|नाव|name/,1),iG=find(/गट|gat|सर्वे|survey/,2),iA=find(/क्षेत्र|area|हेक्टर/,3);
 const iE=find(/फार्मर आयडी यादी/,-1),iK=find(/खाते/,-1),iJ=find(/सामाईक/,-1),iQ=find(/जुळणी/,-1);
 const looksHead=h.some(c=>/नाव|name|गट|farmer|फार्मर/.test(c));
 const Q={"सापडले नाही":0,"तपासा":1,"खात्रीशीर":2};
 return rows.slice(looksHead?1:0).map(r=>{const fid=norm(r[iF]).replace(/\.0+$/,""),q0=iQ>=0?Q[norm(r[iQ])]:undefined;
   return{v,fid,nm:norm(r[iN]),en:iE>=0?norm(r[iE]):"",gat:norm(r[iG]),area:norm(r[iA]),khate:iK>=0?norm(r[iK]):"",joint:iJ>=0&&/होय|yes/i.test(norm(r[iJ])),q:fid?(q0===undefined?2:q0):2}})
  .filter(r=>r.nm&&!/^—/.test(r.nm))}
/* जुळवलेली यादी एक्सेलमध्ये : प्रत्येक गावासाठी एक शीट.
   वर : फार्मर आयडी जुळलेले शेतकरी; मग : फार्मर आयडी आहे पण ७/१२ मध्ये नाव नाही;
   खाली : सामाईक खात्यातील व फार्मर आयडी नसलेले शेतकरी — फार्मर आयडी नंतर टाइप करून ही एक्सेल पुन्हा अपलोड करता येते */
const VDH=["अ.क्र.","फार्मर आयडी","शेतकऱ्याचे नाव (८अ)","गट क्र","एकूण क्षेत्र (हेक्टर आर)","नाव (फार्मर आयडी यादी)","खाते क्रमांक","सामाईक खाते","जुळणी"];
const vdQtxt=x=>!norm(x.fid)?"फार्मर आयडी नाही":["सापडले नाही","तपासा","खात्रीशीर"][x.q??2]||"खात्रीशीर";
async function vdXlsx(byV,fname){await loadXLSX();const wb=XLSX.utils.book_new();
 Object.entries(byV).forEach(([v,R])=>{const A=R.filter(x=>norm(x.fid)&&x.q!==0&&!x.joint),B=R.filter(x=>norm(x.fid)&&x.q===0),C=R.filter(x=>norm(x.fid)&&x.q!==0&&x.joint),D=R.filter(x=>!norm(x.fid));
  const aoa=[VDH];let n=0;const row=x=>[++n,norm(x.fid),x.nm,x.gat,x.area,x.en&&x.en!==x.nm?x.en:"",x.khate||"",x.joint?"होय":"",vdQtxt(x)];
  A.forEach(x=>aoa.push(row(x)));
  if(B.length){aoa.push([]);aoa.push(["— फार्मर आयडी आहे, पण ८अ यादीत नाव सापडले नाही (गट व क्षेत्र हाताने भरा) —"]);B.forEach(x=>aoa.push(row(x)))}
  if(C.length||D.length){aoa.push([]);aoa.push(["— सामाईक खाते असलेले व फार्मर आयडी नसलेले शेतकरी (फार्मर आयडी असल्यास “फार्मर आयडी” कॉलममध्ये टाइप करा) —"]);C.forEach(x=>aoa.push(row(x)));D.forEach(x=>aoa.push(row(x)))}
  const ws=XLSX.utils.aoa_to_sheet(aoa);ws["!cols"]=[6,16,30,16,12,26,14,10,16].map(w=>({wch:w}));
  for(let i=2;i<=aoa.length;i++){const c=ws["B"+i];if(c){c.t="s";c.v=String(c.v)}}
  XLSX.utils.book_append_sheet(wb,ws,String(v).replace(/[\\/?*\[\]:]/g," ").slice(0,30)||"गाव")});
 await saveFile(new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),fname)}
function vdBind(root,rr){const $=id=>root.querySelector("#"+id);const msg=$("vdMsg");if(!msg)return;const ts=myTS();
 root.querySelectorAll("[data-vdx]").forEach(b=>b.onclick=async()=>{const v=b.dataset.vdx,ji=b.dataset.vdd||ts.ji,ta=b.dataset.vdt||ts.ta,re=b.dataset.vdr==="1";
  if(!confirm(re?`“${v}” गावाची वेबसाईटसोबतची मूळ यादी परत वापरायची?`:`“${v}” गावाची शेतकरी यादी सर्व्हरवरून हटवायची?\n\nहटवल्यानंतर त्या गावाच्या शेतकऱ्यांना यादी दिसणार नाही. नंतर दोन्ही फाईली पुन्हा अपलोड करून नवीन यादी बनवता येईल.`))return;
  const isB=isBuiltLoc(ji,ta)&&builtin.some(r=>r.v===v);
  b.disabled=true;try{if(!re&&isB)await FB.vdSave(ji,ta,v,[]);else await FB.vdDel(ji,ta,v);msg.innerHTML=`<div class="ok">${re?`✓ “${esc(v)}” ची मूळ यादी परत आली.`:`✓ “${esc(v)}” ची यादी हटवली. आता नवीन यादी अपलोड करू शकता.`}</div>`;vdSync(true)}catch(e){b.disabled=false;msg.innerHTML=`<div class="err">${esc(fbErr(e&&e.code||"net"))}</div>`}});
 /* वेबसाईटसोबतची मूळ यादी : सर्व्हरवर "रिकामी यादी" ठेवून ती लपवली जाते */
 root.querySelectorAll("[data-vdb]").forEach(b=>b.onclick=async()=>{const v=b.dataset.vdb;
  if(!confirm(`“${v}” गावाची वेबसाईटसोबत आलेली मूळ यादी हटवायची?\n\nहटवल्यानंतर ती शेतकऱ्यांना व शोधात दिसणार नाही. नंतर नवीन यादी अपलोड करता येईल.`))return;
  b.disabled=true;try{await FB.vdSave(ts.ji,ts.ta,v,[]);msg.innerHTML=`<div class="ok">✓ “${esc(v)}” ची मूळ यादी हटवली. आता नवीन यादी अपलोड करू शकता.</div>`;vdSync(true)}
  catch(e){b.disabled=false;msg.innerHTML=`<div class="err">${e&&e.code==="owner"?"हे गाव दुसऱ्या तलाठींच्या नावावर आहे.":esc(fbErr(e&&e.code||"net"))}</div>`}});
 const lg=$("vdLg");if(lg)lg.onclick=async()=>{lg.disabled=true;const vs=ts.vils;
  const rows=legacy.map(r=>({...r,v:(r.v&&(MATCH.guessVillage(r.v,vs)||r.v))||(vs.length===1?vs[0]:"")}));
  if(rows.some(r=>!r.v)){lg.disabled=false;msg.innerHTML=`<div class="err">जुन्या यादीत गावाचे नाव नाही — कृपया फोल्डर १ व २ मध्ये एक्सेल पुन्हा अपलोड करा.</div>`;return}
  try{const r=await vdPush(rows,msg);vdRes(r,msg);if(!r.bad.length){legacy=[];saveM()}}catch(e){lg.disabled=false;msg.innerHTML=`<div class="err">${esc(fbErr(e&&e.code||"net"))}</div>`}};
 const lx=$("vdLx");if(lx)lx.onclick=()=>{if(!confirm("या मोबाईलमधील जुनी यादी काढायची?"))return;legacy=[];saveM();rr()};
 /* ===== फोल्डर १ व २ : फाईल वाचणे ===== */
 const U=(v,t)=>{const u=UP[v]=UP[v]||{};return u[t]=u[t]||{}},redo=v=>{delete UP[v].res;window._vdMsg="";upSave();rr()};
 root.querySelectorAll("[data-upf]").forEach(x=>x.onchange=async()=>{const f=x.files[0],t=x.dataset.upf,v=x.dataset.v;if(!f)return;const o=U(v,t);o.busy=1;o.err="";rr();
  try{const b=await readBook(f),bk={};for(const[n,rows]of Object.entries(b)){const p=t==="l"?MATCH.parseLand(rows):MATCH.parseIds(rows);if(p&&p.length)bk[n.trim()||"Sheet"]=p}
   if(!Object.keys(bk).length)throw{m:t==="l"?"ही ८अ ची फाईल वाटत नाही. “खाते क्रमांक, खातेदाराचे नाव, क्षेत्र, सर्व्हे/गट क्रमांक” हे कॉलम असलेली फाईल द्या.":"ही फार्मर आयडी यादी वाटत नाही. “Farmer Id” व “Farmer Name” हे कॉलम असलेली फाईल द्या."};
   Object.assign(o,{bk,sh:upPick(bk,v),name:f.name,at:Date.now()});delete o.busy;
   /* दोन्ही याद्या आल्या की आपोआप जुळवणी */
   redo(v);join(v)}
  catch(e){delete o.busy;o.err=e&&e.m||"एक्सेल वाचता आली नाही. इंटरनेट चालू आहे का व फाईल .xlsx आहे का ते तपासा.";rr()}});
 root.querySelectorAll("[data-upsh]").forEach(x=>x.onchange=()=>{const v=x.dataset.v;U(v,x.dataset.upsh).sh=x.value;x.blur();redo(v);join(v)});
 root.querySelectorAll("[data-upd]").forEach(x=>x.onclick=()=>{const v=x.dataset.v;if(!confirm(`“${v}” ची ही फाईल काढायची?`))return;delete UP[v][x.dataset.upd];redo(v)});
 /* ===== फोल्डर ३ : दोन्ही याद्या आल्या की आपोआप जुळवणे व सर्व्हरवर जतन करणे (बटण दाबावे लागत नाही) ===== */
 const er=v=>[...document.querySelectorAll("[data-uper]")].find(x=>x.dataset.uper===v)||{},show=()=>{const el=document.querySelector("[data-vdfold]:not(:empty)");if(el)window.vdMount(el)};
 const send=async v=>{const u=UP[v];if(!u||!u.res||u.run)return;const e0=(VDT.vils||[]).find(x=>norm(x.vil)===norm(v));
  /* आधीची यादी शेतकरी वापरत असतात — ती बदलण्यापूर्वी एकदाच विचारा */
  if(e0&&e0.n&&!confirm(`“${v}” ची नवीन यादी जुळली : ${mr(u.res.length)} नोंदी.\n\nसर्व्हरवर आधीची ${mr(e0.n)} नोंदींची यादी आहे. तिच्या जागी ही नवीन यादी ठेवायची?`))return show();
  u.run="सर्व्हरवर जतन होत आहे…";show();let bad="";
  try{const r=await vdPush(u.res,{});window._vdMsg="";if(r.ok.length)u.sent=1;vdRes(r,{})}catch(e){bad="यादी तयार झाली, पण सर्व्हरवर जतन झाली नाही : "+fbErr(e&&e.code||"net")}
  delete u.run;upSave();show();if(bad)er(v).textContent=bad};
 const join=v=>{const u=UP[v];if(!u||!u.l||!u.l.sh||!u.i||!u.i.sh||u.run)return;(window._tf=window._tf||{}).m=true;u.run="दोन्ही याद्या जुळवत आहे…";show();
  {const f=document.querySelector('.tfF[data-tf="m"]');if(f){f.open=true;f.style.scrollMarginTop="70px";f.scrollIntoView({behavior:"smooth",block:"start"})}}
  setTimeout(()=>{try{const land=u.l.bk[u.l.sh],r=MATCH.village(v,land,u.i.bk[u.i.sh]),used=new Set(r.filter(x=>x.q).map(x=>x.key));
    u.res=r.map(x=>({v,fid:x.fid,nm:x.nm||x.en,en:x.en,gat:x.gat,area:x.area,q:x.q,joint:x.joint,khate:x.khate})).concat(MATCH.landOnly(v,land,used).map(x=>({...x,v})));u.sent=0;delete u.run}
   catch(e){console.error(e);delete u.run;show();er(v).textContent="जुळवताना अडचण आली. दोन्ही फाईली तपासा.";return}
   upSave();show();setTimeout(()=>send(v),60)},80)};
 root.querySelectorAll("[data-upgo]").forEach(b=>b.onclick=()=>send(b.dataset.upgo));
 root.querySelectorAll("[data-uprx]").forEach(b=>b.onclick=async()=>{const v=b.dataset.uprx;b.disabled=true;try{await vdXlsx({[v]:UP[v].res},`julavleli_yadi_${v.replace(/\s+/g,"_")}.xlsx`)}catch(e){er(v).textContent="एक्सेल डाउनलोड झाली नाही. इंटरनेट तपासा."}b.disabled=false});
 root.querySelectorAll("[data-vdl]").forEach(b=>b.onclick=async()=>{const v=b.dataset.vdl,e=(VDT.vils||[]).find(x=>norm(x.vil)===norm(v));if(!e)return;b.disabled=true;
  try{const R=await vdEntryRows(e);await vdXlsx({[v]:R},`shetkari_yadi_${String(v).replace(/\s+/g,"_")}.xlsx`)}catch(z){msg.innerHTML=`<div class="err">एक्सेल डाउनलोड झाली नाही.</div>`}b.disabled=false});
 /* हाताने दुरुस्त केलेली (फार्मर आयडी टाइप केलेली) यादी पुन्हा अपलोड */
 root.querySelectorAll("[data-up4]").forEach(x4=>x4.onchange=async()=>{const v=x4.dataset.up4,file=x4.files[0];if(!file)return;const say=t=>{er(v).textContent=t};say("वाचत आहे…");
  try{await loadXLSX();const wb=XLSX.read(await file.arrayBuffer(),{type:"array"}),bk={};
   wb.SheetNames.forEach(sn=>{const R=parseSheet4(XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:false,defval:""}),v);if(R.length)bk[sn]=R});
   if(wb.SheetNames.includes("रेफरन्स शीट")&&wb.SheetNames.includes("रक्कम मिळाली नाही"))return say("ही दुष्काळ मदतीची अंतिम एक्सेल शीट आहे. ती येथे अपलोड करू नका; वरच्या “📁 अंतिम एक्सेल शीट” फोल्डरमधील “शेतकऱ्यांना उपलब्ध करा” बटण वापरा.");
   if(!Object.keys(bk).length)throw 0;const sh=upPick(bk,v);
   if(!sh)return say(`या फाईलमध्ये “${v}” नावाची शीट सापडली नाही (शीट : ${Object.keys(bk).join(", ")}).`);
   say("");const r=await vdPush(bk[sh],$("vdMsg"));if(UP[v]){delete UP[v].res;upSave()}window._vdMsg="";vdRes(r,{});rr()}
  catch(e){say(e&&e.code?fbErr(e.code):"एक्सेल वाचता आली नाही. फाईल तपासा.")}})}
/* फोल्डर कोणत्याही पानात लावणे (उत्पन्नाचा दाखला / पंचनामे) — एका वेळी एकाच ठिकाणी */
window.vdMount=el=>{if(!el)return;document.querySelectorAll("[data-vdfold]").forEach(x=>{if(x!==el)x.innerHTML=""});
 const ae=document.activeElement;if(ae&&el.contains(ae)&&ae.tagName==="SELECT")return;
 const op=[...el.querySelectorAll("details")].map(d=>d.open);upLoad(()=>window.vdMount(el));el.innerHTML=vdFolderHTML();[...el.querySelectorAll("details")].forEach((d,i)=>{if(op[i])d.open=true});vdBind(el,()=>window.vdMount(el))};
function bindData(){if(window.dmFolds)dmFolds();const a=box.querySelector("[data-vdfold]");if(a)vdMount(a);const b=box.querySelector("[data-pnfold]");if(b&&window.pnFoldersMount)pnFoldersMount(b)}
function signHTML(){return `<div class="signbox sgB">${SG.img&&okImg(SG.img)?`<img src="${SG.img}" alt="सही-शिक्का">`:`<span style="color:#888">अजून सही-शिक्का अपलोड केलेला नाही</span>`}</div>
 ${SG.img?`<button class="btn" id="sgDel" type="button" style="width:100%;margin-top:10px;background:#b91c1c;color:#fff">🗑 हा सही-शिक्का डिलीट करा</button>`:""}
 ${SG.img&&!SG.by&&FBU&&FBU.kind==="staff"?`<button class="btn g" id="sgMine" type="button" style="width:100%;margin-top:10px">✓ हा माझाच आहे — माझ्या सर्व मोबाईलवर दाखवा</button>`:""}
 ${SG.img&&SG.srv?`<p style="margin:8px 0 0;font-size:15px;color:var(--mute)">✓ लॉग इन केलेल्या सर्व मोबाईल व कॉम्प्युटरवर दिसेल</p>`:""}
 <div class="pick sgP2"><b>${SG.img?"नवीन फोटो":"सही-शिक्क्याचा फोटो"}</b><label class="btn o sm"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="margin-right:4px"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>कॅमेरा<input type="file" id="sgC" accept="image/*" capture="environment" hidden></label><label class="btn o sm">अपलोड करा<input type="file" id="sgF" accept="image/*" hidden></label></div>
 <label style="font-weight:400;display:flex;gap:10px;align-items:flex-start;margin:10px 0 0;line-height:1.35"><input type="checkbox" id="sgI" style="width:22px;min-height:22px;margin:0;flex:none" ${SG.auto?"checked":""}><span><b>अर्ज करताच तात्काळ दाखला द्या</b> (तलाठी पडताळणीशिवाय)</span></label>
 <div class="err" id="sgErr">${esc(sgErrMsg)}</div>
 <p style="font-size:13px;line-height:1.35;color:var(--mute);margin:2px 0 8px">फोटोतील सही ही “डिजिटल स्वाक्षरी (DSC)” नाही.</p>`}
function bindSign(){const f=document.getElementById("sgF");if(!f)return;const er=document.getElementById("sgErr");
 document.getElementById("sgI").onchange=e=>{SG.auto=e.target.checked?1:0;saveSG()};
 const mn=document.getElementById("sgMine");if(mn)mn.onclick=()=>{mn.disabled=true;sgSet(SG.img)};
 const d=document.getElementById("sgDel");if(d)d.onclick=()=>{if(!confirm("हा सही-शिक्का डिलीट करायचा?\n\nआधी दिलेल्या दाखल्यांवरील सही-शिक्का तसाच राहील."))return;sgSet("");render();
  document.getElementById("msg").innerHTML=`<div class="ok">सही-शिक्का डिलीट झाला. खाली नवीन सही-शिक्का अपलोड करा.</div>`;const s=document.getElementById("sgF");if(s)s.closest(".pick").scrollIntoView({block:"center"})};
 const onF=inp=>()=>{const file=inp.files[0];if(!file)return;er.textContent="प्रक्रिया करत आहे…";const url=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{const W=Math.min(600,im.width),H=Math.round(im.height*W/im.width),cv=document.createElement("canvas");cv.width=W;cv.height=H;const cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,W,H);cx.drawImage(im,0,0,W,H);
   URL.revokeObjectURL(url);const cs=cleanSign(cv);if(!sgSet(fitSign(cs,20*1024)))er.textContent="जतन झाले नाही — मोबाईलमध्ये जागा कमी आहे.";else er.textContent="";render();
   document.getElementById("msg").innerHTML=`<div class="ok">सही-शिक्का जतन झाला. आता नवीन दाखल्यांवर तो छापला जाईल.</div>`};
  im.onerror=()=>{er.textContent="हा फोटो उघडता आला नाही. JPG किंवा PNG फोटो द्या."};im.src=url};
 f.onchange=onF(f);const fc=document.getElementById("sgC");if(fc)fc.onchange=onF(fc)}
/* ===== इंग्रजी अक्षरांत लिहिलेले नाव मराठीत (सजा / तालुका / जिल्हा / गावे) ===== */
const MHD={"mumbai city":"मुंबई शहर","mumbai suburban":"मुंबई उपनगर","thane":"ठाणे","palghar":"पालघर","raigad":"रायगड","ratnagiri":"रत्नागिरी","sindhudurg":"सिंधुदुर्ग","nashik":"नाशिक","dhule":"धुळे","nandurbar":"नंदुरबार","jalgaon":"जळगाव","ahilyanagar":"अहिल्यानगर","ahmednagar":"अहिल्यानगर","ahmadnagar":"अहिल्यानगर","nagar":"अहिल्यानगर","pune":"पुणे","satara":"सातारा","sangli":"सांगली","solapur":"सोलापूर","kolhapur":"कोल्हापूर","chhatrapati sambhajinagar":"छत्रपती संभाजीनगर","sambhajinagar":"छत्रपती संभाजीनगर","aurangabad":"छत्रपती संभाजीनगर","jalna":"जालना","beed":"बीड","bid":"बीड","dharashiv":"धाराशिव","osmanabad":"धाराशिव","latur":"लातूर","nanded":"नांदेड","parbhani":"परभणी","hingoli":"हिंगोली","buldhana":"बुलढाणा","buldana":"बुलढाणा","akola":"अकोला","washim":"वाशिम","amravati":"अमरावती","yavatmal":"यवतमाळ","nagpur":"नागपूर","wardha":"वर्धा","bhandara":"भंडारा","gondia":"गोंदिया","chandrapur":"चंद्रपूर","gadchiroli":"गडचिरोली"};
const MHT={"अहिल्यानगर":["अहिल्यानगर","अकोले","जामखेड","कर्जत","कोपरगाव","नेवासा","पारनेर","पाथर्डी","राहाता","राहुरी","संगमनेर","शेवगाव","श्रीगोंदा","श्रीरामपूर"],
 "बीड":["बीड","आष्टी","पाटोदा","शिरूर (कासार)","गेवराई","माजलगाव","वडवणी","धारूर","केज","अंबाजोगाई","परळी"],
 "पुणे":["पुणे शहर","हवेली","मुळशी","मावळ","भोर","वेल्हे","पुरंदर","बारामती","इंदापूर","दौंड","शिरूर","खेड","आंबेगाव","जुन्नर"]};
const PLW={"shrigonda":"श्रीगोंदा","akole":"अकोले","jamkhed":"जामखेड","karjat":"कर्जत","kopargaon":"कोपरगाव","newasa":"नेवासा","nevasa":"नेवासा","parner":"पारनेर","pathardi":"पाथर्डी","rahata":"राहाता","rahuri":"राहुरी","sangamner":"संगमनेर","shevgaon":"शेवगाव","shrirampur":"श्रीरामपूर","hiradgaon":"हिरडगाव","ghodegaon":"घोडेगाव","ashti":"आष्टी","patoda":"पाटोदा","shirur":"शिरूर","kasar":"कासार","georai":"गेवराई","majalgaon":"माजलगाव","wadwani":"वडवणी","dharur":"धारूर","kaij":"केज","ambajogai":"अंबाजोगाई","parli":"परळी","matori":"मातोरी","haveli":"हवेली","mulshi":"मुळशी","maval":"मावळ","bhor":"भोर","velhe":"वेल्हे","purandar":"पुरंदर","baramati":"बारामती","indapur":"इंदापूर","daund":"दौंड","khed":"खेड","ambegaon":"आंबेगाव","junnar":"जुन्नर","kolgaon":"कोळगाव","shriram":"श्रीराम"};
const R2D=(()=>{const V=[["aa","आ","ा"],["ai","ऐ","ै"],["au","औ","ौ"],["ee","ई","ी"],["ii","ई","ी"],["oo","ऊ","ू"],["uu","ऊ","ू"],["a","अ",""],["i","इ","ि"],["u","उ","ु"],["e","ए","े"],["o","ओ","ो"]];
 const C=[["ksh","क्ष"],["dny","ज्ञ"],["gny","ज्ञ"],["chh","छ"],["kh","ख"],["gh","घ"],["ch","च"],["jh","झ"],["th","थ"],["dh","ध"],["ph","फ"],["bh","भ"],["sh","श"],["k","क"],["g","ग"],["c","क"],["j","ज"],["t","त"],["d","द"],["n","न"],["p","प"],["f","फ"],["b","ब"],["m","म"],["y","य"],["r","र"],["l","ल"],["v","व"],["w","व"],["s","स"],["h","ह"],["z","झ"],["q","क"],["x","क्स"]];
 const word=w=>{if(PLW[w])return PLW[w];let suf="";for(const[k,v]of[["gaon","गाव"],["wadi","वाडी"],["nagar","नगर"],["pur","पूर"],["wad","वाड"]])if(w.length>k.length+2&&w.endsWith(k)){suf=v;w=w.slice(0,-k.length);break}
  let o="",i=0,prevC=false,start=true;const isV=j=>!!V.find(([k])=>w.startsWith(k,j)),cAt=j=>C.find(([k])=>w.startsWith(k,j));
  while(i<w.length){
   if((w[i]==="n"||w[i]==="m")&&!start&&!prevC&&i+1<w.length&&cAt(i+1)&&!isV(i+1)&&!/^(n|m|y|h)/.test(w.slice(i+1))){o+="ं";if(w[i]==="n"&&w[i+1]==="d"&&w[i+2]!=="h"){o+="ड";i+=2;prevC=true;continue}i++;continue}
   const c=cAt(i);if(c){i+=c[0].length;const nc=!isV(i)&&cAt(i)?cAt(i)[0]:"";o+=c[1];
     if(nc&&(start||/^(r|y)$/.test(nc)))o+="्";prevC=true;start=false;continue}
   const v=V.find(([k])=>w.startsWith(k,i));if(v){i+=v[0].length;const end=i>=w.length;let m=prevC?v[2]:v[1];
     if(end&&prevC&&v[0]==="i")m="ी";else if(end&&prevC&&v[0]==="u")m="ू";else if(end&&prevC&&v[0]==="a"&&o.length>1)m="ा";
     o+=m;prevC=false;start=false;continue}
   o+=w[i];i++;prevC=false}
  return o+suf};
 return s=>{s=String(s||"").trim();if(!s||/[ऀ-ॿ]/.test(s)||!/[a-z]/i.test(s))return s;const k=s.toLowerCase().replace(/\s+/g," ");if(MHD[k])return MHD[k];return k.split(/(\s+|[,()\/.\-])/).map(x=>/^[a-z]+$/.test(x)?word(x):x).join("")}})();
window.toMr=R2D;
/* ===== ॲडमिनने अपलोड केलेली सर्व तलाठी सजा व गावांची यादी ===== */
const SMKEY="tb-sajamaster-v1";let SM=[];try{SM=JSON.parse(localStorage.getItem(SMKEY)||"[]")}catch(e){SM=[]}
const saveSM=()=>{try{localStorage.setItem(SMKEY,JSON.stringify(SM));return true}catch(e){return false}};
const smDists=()=>[...new Set(SM.map(r=>r.ji))];
const smSajas=(ji,ta)=>SM.filter(r=>(!ji||r.ji===ji)&&(!ta||r.ta===ta));
const smFind=(saja,ta,ji)=>SM.find(r=>r.saja===saja&&(!ta||r.ta===ta)&&(!ji||r.ji===ji))||SM.find(r=>r.saja===saja);
/* लॉग इन मोबाईल यादीत असल्यास सजा आपोआप */
function smAuto(m){if(!m||(TS[m]&&TS[m].vils&&TS[m].vils.length))return false;const r=SM.find(x=>x.mob&&x.mob.includes(m));if(!r)return false;TS[m]={saja:r.saja,ta:r.ta,ji:r.ji,vils:r.vils.slice()};saveTS();return true}
async function smParse(file){await loadXLSX();const wb=XLSX.read(await file.arrayBuffer(),{type:"array"});const out=new Map();let bad=0;
 wb.SheetNames.forEach(sn=>{const rows=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:false,defval:""});let hi=-1,M=null;
  for(let i=0;i<Math.min(rows.length,10);i++){const h=rows[i].map(c=>String(c).toLowerCase().trim());const f=re=>h.findIndex(c=>re.test(c));
   const m={ji:f(/जिल्हा|district/),ta:f(/तालुका|taluka|tahsil/),sj:f(/सजा|saja|sajja/),v:f(/गाव|मौजे|village|mouje/),mob:f(/मोबाईल|मोबाइल|mobile|phone/)};if(m.sj>=0&&m.v>=0){hi=i;M=m;break}}
  if(hi<0)return;let last={ji:"",ta:"",sj:"",mob:""};
  rows.slice(hi+1).forEach(r=>{const g=k=>M[k]>=0?norm(r[M[k]]):"";let ji=toMr(g("ji"))||last.ji,ta=toMr(g("ta"))||last.ta,sj=toMr(g("sj"))||last.sj,mob=en(g("mob")).replace(/\D/g,"").slice(-10)||(g("sj")?"":last.mob);
   const vs=String(g("v")).split(/[,;\/]+/).map(x=>norm(toMr(x))).filter(Boolean);if(!sj||!vs.length){if(r.some(c=>String(c).trim()))bad++;return}
   last={ji,ta,sj,mob};const k=ji+"|"+ta+"|"+sj;if(!out.has(k))out.set(k,{ji,ta,saja:sj,vils:[],mob:[]});const o=out.get(k);vs.forEach(v=>{if(!o.vils.includes(v))o.vils.push(v)});if(mob&&!o.mob.includes(mob))o.mob.push(mob)})});
 return{list:[...out.values()],bad}}
/* ===== तलाठी — माझी कागदपत्रे (कामाच्या प्रकारानुसार) ===== */
const MD={open:()=>new Promise((ok,no)=>{try{const q=indexedDB.open("tb-mydocs",1);q.onupgradeneeded=()=>{const db=q.result;if(!db.objectStoreNames.contains("d"))db.createObjectStore("d",{keyPath:"id",autoIncrement:true})};q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}catch(e){no(e)}}),
 tx:async(mode,fn)=>{const db=await MD.open();return new Promise((ok,no)=>{const t=db.transaction("d",mode),st=t.objectStore("d");let out;const r=fn(st);if(r)r.onsuccess=()=>{out=r.result};t.oncomplete=()=>ok(out);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})}};
const MDCATS=["उत्पन्न दाखला","पंचनामे / नुकसान भरपाई","फेरफार / ७/१२","शासन निर्णय (GR) / परिपत्रके","वरिष्ठांचे आदेश / पत्रव्यवहार","जमीन महसूल / कर वसुली","निवडणूक / जनगणना","आपत्ती व्यवस्थापन","इतर"];
const mdCats=()=>{let x=[];try{x=JSON.parse(localStorage.getItem("tb-mydocs-cats-"+sess.talathi)||"[]")}catch(e){}return MDCATS.slice(0,-1).concat(x,["इतर"])};
let mdCat="",mdQ="";
async function talDocs(b){const me=sess.talathi;let A=[];let err="";try{A=(await MD.tx("readonly",st=>st.getAll())).filter(x=>x.by===me)}catch(e){err="या ब्राउझरमध्ये फाईली जतन करण्याची सोय उपलब्ध नाही (Private / Incognito मोड बंद करून पहा)."}
 const cats=mdCats(),cnt=c=>A.filter(x=>x.cat===c).length,q=mdQ.toLowerCase();
 const L=A.filter(x=>(!mdCat||x.cat===mdCat)&&(!q||(x.name+" "+(x.note||"")).toLowerCase().includes(q))).sort((a,b)=>b.id-a.id);
 const fsz=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
 b.innerHTML=`<div class="who"><span>लॉग इन : तलाठी — ${esc(me)}</span><button class="btn o sm" id="mdBack">← सर्व फोल्डर</button></div>
 <h3 style="margin:6px 0 4px">📁 माझी कागदपत्रे</h3><p style="font-size:15px;color:var(--mute);margin:0 0 10px">कामाच्या प्रकारानुसार आपल्याकडील कागदपत्रे (GR, आदेश, नमुने, फोटो, PDF, एक्सेल, Word) येथे जतन करा — भविष्यात कामासाठी लगेच मिळतील.</p>
 ${err?`<p class="err">${err}</p>`:""}
 <div class="card" style="margin:0 0 12px"><h4 style="margin:0 0 6px">नवीन कागदपत्र जतन करा</h4>
  <label for="mdC" style="margin-top:0">कामाचा प्रकार</label><div style="display:flex;gap:8px"><select id="mdC" style="flex:1">${cats.map(c=>`<option ${c===(mdCat||cats[0])?"selected":""}>${esc(c)}</option>`).join("")}</select><button type="button" class="btn o sm" id="mdNewC">+ नवीन प्रकार</button></div>
  <label for="mdN">थोडक्यात माहिती <small>(ऐच्छिक — उदा. “अतिवृष्टी अनुदान GR २०२५”)</small></label><input id="mdN">
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px"><label class="btn g" style="cursor:pointer;margin:0">📎 फाईल अपलोड करा<input type="file" id="mdU" multiple hidden></label><span class="or2">किंवा</span><label class="btn o" style="cursor:pointer;margin:0">📷 फोटो काढा<input type="file" id="mdK" accept="image/*" capture="environment" hidden></label></div>
  <div id="mdM" style="font-size:14px;margin-top:8px"></div></div>
 <div class="tabs many" role="tablist" style="margin:0 0 8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><button type="button" class="tab ${mdCat?"":"on"}" data-mc="">सर्व (${mr(A.length)})</button>${cats.map(c=>`<button type="button" class="tab ${mdCat===c?"on":""}" data-mc="${esc(c)}">${esc(c)} (${mr(cnt(c))})</button>`).join("")}</div>
 <input id="mdS" type="search" placeholder="🔍 फाईलचे नाव किंवा माहिती शोधा" value="${esc(mdQ)}" style="margin-bottom:8px">
 ${L.length?`<div class="scroll"><table class="stack"><thead><tr><th>फाईल</th><th>कामाचा प्रकार</th><th>आकार</th><th>दिनांक</th><th></th></tr></thead><tbody>${L.map(x=>`<tr><td><b>${esc(x.name)}</b>${x.note?`<br><small>${esc(x.note)}</small>`:""}</td><td>${esc(x.cat)}</td><td>${fsz(x.size)}</td><td>${esc(x.dt)}</td><td style="white-space:nowrap"><button type="button" class="btn o sm" data-mv="${x.id}">उघडा</button> <button type="button" class="btn o sm" data-md="${x.id}">डाउनलोड</button> <button type="button" class="btn o sm" data-mx="${x.id}">काढा</button></td></tr>`).join("")}</tbody></table></div>`:`<p style="color:var(--mute)">${A.length?"या प्रकारात / शोधात एकही कागदपत्र नाही.":"अजून एकही कागदपत्र जतन केलेले नाही."}</p>`}
 <p style="font-size:13px;color:var(--mute)">सूचना : कागदपत्रे फक्त याच मोबाईल / कॉम्प्युटरमध्ये, या तलाठी लॉग इनसाठी जतन होतात.</p>`;
 const $=id=>document.getElementById(id),again=()=>talDocs(b);
 $("mdBack").onclick=()=>{window._hubView="";talHub()};
 b.querySelectorAll("[data-mc]").forEach(x=>x.onclick=()=>{mdCat=x.dataset.mc;again()});
 let st;$("mdS").oninput=e=>{clearTimeout(st);st=setTimeout(()=>{mdQ=e.target.value;again().then(()=>{const s=$("mdS");s.focus();s.setSelectionRange(s.value.length,s.value.length)})},300)};
 $("mdNewC").onclick=()=>{const n=norm(prompt("नवीन कामाच्या प्रकाराचे नाव लिहा (उदा. शिधापत्रिका, संजय गांधी योजना):")||"");if(!n)return;let x=[];try{x=JSON.parse(localStorage.getItem("tb-mydocs-cats-"+me)||"[]")}catch(e){}if(!mdCats().includes(n)){x.push(n);localStorage.setItem("tb-mydocs-cats-"+me,JSON.stringify(x))}mdCat=n;again()};
 const save=async inp=>{const fs=[...inp.files];inp.value="";if(!fs.length)return;const cat=$("mdC").value,note=norm($("mdN").value);let n=0;
  for(const f of fs){try{await MD.tx("readwrite",st=>st.add({by:me,cat,note,name:f.name||("photo_"+Date.now()+".jpg"),type:f.type,size:f.size,dt:stamp(),blob:f}));n++}catch(e){$("mdM").innerHTML=`<span class="err">“${esc(f.name)}” जतन झाली नाही (जागा कमी असेल).</span>`}}
  if(n){mdCat=cat;await again();$("mdM").innerHTML=`<span style="color:var(--g);font-weight:700">✓ ${mr(n)} कागदपत्र “${esc(cat)}” मध्ये जतन झाले.</span>`}};
 $("mdU").onchange=e=>save(e.target);$("mdK").onchange=e=>save(e.target);
 const get=id=>MD.tx("readonly",st=>st.get(id));
 b.querySelectorAll("[data-md]").forEach(x=>x.onclick=async()=>{const r=await get(+x.dataset.md);if(r)await saveFile(r.blob,r.name)});
 b.querySelectorAll("[data-mv]").forEach(x=>x.onclick=async()=>{const r=await get(+x.dataset.mv);if(!r)return;const u=URL.createObjectURL(r.blob);const w=window.open(u,"_blank");if(!w)await saveFile(r.blob,r.name);setTimeout(()=>URL.revokeObjectURL(u),60000)});
 b.querySelectorAll("[data-mx]").forEach(x=>x.onclick=async()=>{const r=A.find(y=>y.id===+x.dataset.mx);if(!confirm(`“${r?r.name:""}” हे कागदपत्र काढायचे?`))return;await MD.tx("readwrite",st=>st.delete(+x.dataset.mx));again()})}
/* ===== 🔑 शेतकरी पासवर्ड विसरल्यास : ६ अंकी कोड (तलाठी लॉग इन व उत्पन्नाचा दाखला — दोन्हीकडे हाच फॉर्म) ===== */
const prFormHTML=p=>`<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input id="${p}M" type="tel" inputmode="numeric" maxlength="20" placeholder="मोबाईल नंबर" aria-label="शेतकऱ्याचा मोबाईल नंबर" style="flex:1;min-width:130px"><button type="button" class="btn g" id="${p}B" style="padding-left:12px;padding-right:12px">कोड तयार करा</button></div>
   <div id="${p}E" style="font-size:15px;margin-top:6px">${window._prMsg||""}</div>`;
function prBind(p){const pb=document.getElementById(p+"B");if(pb)pb.onclick=async()=>{const m=en(document.getElementById(p+"M").value),E=document.getElementById(p+"E");E.style.color="var(--r)";
  if(!okMob(m))return E.textContent="योग्य १० अंकी मोबाईल नंबर टाका.";if(!fbOn())return E.textContent="सर्व्हरशी जोडणी नाही — पुन्हा लॉग इन करा.";
  pb.disabled=true;window._hubBusy=1;let h;
  try{const r=await FB.staffPinCode(m);h=r.err?`<span style="color:var(--r)">${esc(fbErr(r.err))}</span>`:`<div class="ok" style="margin:6px 0 0">मोबाईल ${esc(m)} साठी कोड : <b style="font-size:26px;letter-spacing:3px">${r.code}</b><br>हा कोड दुसऱ्या कोणालाही देऊ नका.</div><a class="btn g" style="width:100%;margin-top:8px;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/91${m}?text=${encodeURIComponent(`तलाठी भाऊसाहेब ॲप : आपला पासवर्ड कोड ${r.code} आहे. ॲपमध्ये "पासवर्ड विसरलात?" दाबून हा कोड टाका व स्वतःचा नवीन ४ अंकी पासवर्ड ठेवा. कोड ४८ तास चालेल. हा कोड कोणालाही सांगू नका.`)}">💬 याच नंबरच्या WhatsApp वर पाठवा</a>`}
  catch(x){h=`<span style="color:var(--r)">${esc(fbErr(x&&x.code||"net"))}</span>`}
  window._hubBusy=0;const e2=document.getElementById(p+"E"),b2=document.getElementById(p+"B");window._prMsg=h;/* पान ताजे झाले तरी कोड दिसत राहावा */setTimeout(()=>{if(window._prMsg===h)window._prMsg=""},6e5);if(e2){e2.style.color="";e2.innerHTML=h}if(b2)b2.disabled=false;const m2=document.getElementById(p+"M");if(m2)m2.value=""}}
const pinFoldHTML=()=>`<details id="pinFold" class="card tkF" ${window._pinFoldOpen?"open":""}><summary><span class="ic">🔑</span><b style="flex:1;min-width:0">शेतकरी पासवर्ड कोड (६ अंकी)</b><small>${window._pinFoldOpen?"▲":"▼"}</small></summary><div style="margin-top:8px">${prFormHTML("pk")}
 <p style="margin:8px 0 0;font-size:14px;color:var(--mute)">कोड फक्त त्याच नंबरच्या WhatsApp वर पाठवा. तो ४८ तास व एकदाच चालतो.</p></div></details>`;
function pinFoldBind(){const f=document.getElementById("pinFold");if(!f)return;prBind("pk");
 f.addEventListener("toggle",()=>{window._pinFoldOpen=f.open;const sm=f.querySelector("summary small");if(sm)sm.textContent=f.open?"▲":"▼"})}
/* ===== तलाठी लॉगिन — सर्व फोल्डर एका ठिकाणी ===== */
window.talHub=()=>{const b=document.getElementById("talBox");if(!b)return;
 if(!sess.talathi){b.innerHTML=`<div class="card"><p style="margin:0 0 8px;color:var(--mute)">तलाठी भाऊसाहेबांसाठी — उत्पन्न अहवाल, पंचनामे व “संपूर्ण गावाची माहिती” मधील सर्व माहिती येथून पाहता येते.</p>
   ${fbLoginHTML("staff","th")}</div>`;
  fbBindLogin("th","staff",()=>talHub());if(window._dmGo&&window.dmGate)dmGate(b);return}
 if(window._hubView==="docs")return talDocs(b);
 smAuto(sess.talathi);const c=myTS(),me=sess.talathi;
 if(c&&tPend()){b.innerHTML=mtFoldHTML(me,"mtH")+`<div class="who"><span>लॉग इन : तलाठी — ${esc(me)}</span><button class="btn o sm" id="thOut">लॉग आउट</button></div>`+(mailHas()?"":mailFoldHTML("mh"))+tPendHTML();mtFoldBind("mtH");mailFoldBind("mh");document.getElementById("thOut").onclick=()=>{sess.talathi=null;window._hubView="";talHub()};return tPendBind(b)}
 const A=apps,pend=A.filter(a=>a.st!=="d"&&a.st!=="r").length,done=A.filter(a=>a.st==="d").length;
 let P=[];try{P=JSON.parse(localStorage.getItem("tb-panchname-v1")||"[]")}catch(e){}
 let PV={rows:[],files:[]};try{PV=Object.assign(PV,JSON.parse(localStorage.getItem("tb-pn-prev-v1")||"{}"))}catch(e){}
 const card=(ic,t,sub,btn,k)=>`<div class="card" style="margin:0;display:flex;flex-direction:column;gap:6px"><h3 style="margin:0;font-size:19px"><span style="font-size:24px">${ic}</span> ${t}</h3><p style="margin:0;font-size:15px;color:var(--mute);flex:1">${sub}</p><button type="button" class="btn g" data-hub="${k}" style="width:100%">${btn} →</button></div>`;
 b.innerHTML=`${mtFoldHTML(me,"mtH")}<div class="who"><span>लॉग इन : तलाठी — ${esc(me)}</span><button class="btn o sm" id="thOut">लॉग आउट</button></div>${mailHas()?"":mailFoldHTML("mh")}
  <div class="card" style="margin:0 0 14px;padding:10px 14px">${c?`<b>माझा सजा : ${esc(c.saja)}</b> <span style="color:var(--mute)">(ता. ${esc(c.ta)}, जि. ${esc(c.ji)})</span><br><span style="font-size:15px">गावे : ${c.vils.map(esc).join(", ")}</span>`:`<span class="err" style="margin:0">अजून सजा व गावे निवडलेली नाहीत.</span>`} <button type="button" class="btn o sm" data-hub="saja" style="margin-left:6px">${c?"सजा / गावे बदला":"सजा निवडा"}</button></div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px">
   ${card("📁","उत्पन्न अहवाल",`शेतकऱ्यांकडून आलेले अर्ज — एकूण <b>${mr(A.length)}</b>, पडताळणी प्रलंबित <b>${mr(pend)}</b>, दिलेले दाखले <b>${mr(done)}</b>. पडताळणी, दाखला देणे, शेतकऱ्यातर्फे अर्ज, सूत्र, सही-शिक्का.`,"उत्पन्न अहवाल उघडा","inc")}
   ${card("📁","पंचनामे",`नोंदवलेले पंचनामे — <b>${mr(P.length)}</b>. पंचनामे भरणे, अनुदान दर व एक्सेल शीट (सर्व नोंदी, शेतकरीनिहाय, पिकाच्या प्रकारानुसार).`,"पंचनामे उघडा","pn")}
   ${card("📁","संपूर्ण गावाची माहिती",`शेतकऱ्यांची पूर्वीची माहिती — <b>${mr(PV.rows.length)}</b> शेतकरी, <b>${mr(PV.files.length)}</b> फाईल्स; व इतर माहिती (GR, आदेश, फोटो, PDF).`,"फोल्डर उघडा","fold")}
   ${card("📁","माझी कागदपत्रे","कामाच्या प्रकारानुसार आपल्याकडील कागदपत्रे (GR, आदेश, नमुने, फोटो, PDF) जतन करा व भविष्यात लगेच शोधा.","कागदपत्रे उघडा","docs")}
  </div>
  <div class="card" style="margin:14px 0 0"><h3 style="margin:0 0 4px;font-size:19px"><span style="font-size:22px">🔑</span> शेतकऱ्याला पासवर्डसाठी कोड द्या</h3>
   <p style="margin:0 0 8px;font-size:15px;color:var(--mute)">शेतकरी पासवर्ड विसरला आणि आधारच्या अंकांनीही उघडत नसेल, तर त्याचा मोबाईल नंबर टाका. ६ अंकी कोड तयार होईल. तो <b>त्याच नंबरच्या WhatsApp वर</b> पाठवा. शेतकरी तो कोड टाकून स्वतःचा नवीन पासवर्ड ठेवेल. कोड ४८ तास व एकदाच चालतो. फक्त आपल्या तालुक्यातील शेतकऱ्यांसाठी.</p>
   ${prFormHTML("pr")}</div>${mailHas()?mailFoldHTML("mh"):""}`;
 prBind("pr");mtFoldBind("mtH");mailFoldBind("mh");
 document.getElementById("thOut").onclick=()=>{sess.talathi=null;window._hubView="";talHub()};
 b.querySelectorAll("[data-hub]").forEach(x=>x.onclick=()=>{const k=x.dataset.hub;
  if(k==="docs"){window._hubView="docs";return talHub()}
  if(k==="inc"||k==="saja"){role="talathi";view=k==="saja"&&c?{k:"tsEdit"}:null;tsDraft=null;location.hash="income";return}
  window._openPnTal=k==="fold"?"fold":k==="pn"?"pn":"";location.hash="panchname"})};
/* ===== प्रत्येक तलाठींचा स्वतःचा सजा व गावे (लॉग इन मोबाईलनुसार जतन) ===== */
const TSKEY="tb-talsaja-v1";let TS={};try{TS=JSON.parse(localStorage.getItem(TSKEY)||"{}")}catch(e){TS={}}
const saveTSl=()=>{try{localStorage.setItem(TSKEY,JSON.stringify(TS))}catch(e){}};
/* सजा व गावे : या मोबाईलमध्ये + सर्व्हरवर (तलाठींच्या खात्यात) — कुठल्याही मोबाईल / कॉम्प्युटरवर लॉग इन केल्यावर तेच दिसतात */
const saveTS=()=>{saveTSl();tsPush()};
/* मास्टरने डिलीट केलेले खाते : या मोबाईलमधील जुना सजा आपोआप पुन्हा पाठवू नये */
window.tsDrop=m=>{if(TS[m]){delete TS[m];saveTSl()}};
function tsPush(){if(typeof FBU==="undefined"||!FBU||FBU.kind!=="staff"||!window.FB||!FB.tsSave||window._tsPull!==FBU.uid)return;const m=FBU.mob,c=TS[m]&&TS[m].vils&&TS[m].vils.length?TS[m]:null;
 FB.tsSave(c?{saja:c.saja||"",ta:c.ta||"",ji:c.ji||"",vils:c.vils.slice()}:null).catch(e=>{try{fbToast("सजा व गावे सर्व्हरवर जतन झाली नाहीत: "+fbErr(e&&e.code||"net"))}catch(x){}})}
/* सही-शिक्का : या मोबाईलमध्ये + सर्व्हरवर (stamp/<uid> — फक्त त्याच तलाठींना वाचता येतो). एकदा अपलोड / डिलीट केला की सर्व मोबाईल व कॉम्प्युटरवर तेच.
   SG.by = कोणत्या लॉग इनचा, SG.at = कधी बदलला, SG.srv = सर्व्हरवर पोहोचला. by नसलेला = जुना, फक्त या मोबाईलमधला */
const sgRe=()=>{if(role==="talathi"&&tmode==="sign"&&!view&&document.getElementById("sgF"))render()};
function sgClear(){SG.img="";delete SG.by;delete SG.at;delete SG.srv;saveSG()}
/* लॉग आउट केल्यावर, किंवा त्याच मोबाईलवर दुसरे तलाठी लॉग इन झाल्यास आधीच्यांचा सही-शिक्का राहू नये */
/* सर्व्हरवर न पोहोचलेला शिक्का पुसायचा नाही : त्याच तलाठींच्या नावाने बाजूला ठेवणे व ते पुन्हा लॉग इन झाल्यावर परत आणणे (दुसऱ्यांना दिसत नाही) */
const SGP="tb-sign-p1",sgParked=()=>{try{return JSON.parse(localStorage.getItem(SGP)||"{}")||{}}catch(e){return{}}};
function sgOwner(){const me=FBU&&FBU.kind==="staff"?FBU.mob:"";
 if(SG.by&&me!==SG.by&&(me||SG.srv)){if(!SG.srv&&SG.img){const P=sgParked();P[SG.by]={img:SG.img,at:SG.at};try{localStorage.setItem(SGP,JSON.stringify(P))}catch(e){}}sgClear()}
 if(me){const P=sgParked(),x=P[me];if(x){if(!SG.img&&okImg(x.img)){SG.img=x.img;SG.by=me;SG.at=x.at;SG.srv=0;saveSG()}delete P[me];try{localStorage.setItem(SGP,JSON.stringify(P))}catch(e){}}}}
let sgT="",sgErrMsg="";
function sgPush(){if(!FBU||FBU.kind!=="staff"||!window.FB||!FB.sgSave||SG.by!==FBU.mob)return Promise.resolve(false);const at=SG.at,uid=FBU.uid;
 return FB.sgSave({img:SG.img||"",at}).then(()=>{if(SG.at===at&&FBU&&FBU.uid===uid){SG.srv=1;saveSG()}sgErrMsg="";sgRe();return true})
  .catch(e=>{console.warn("stamp",e);sgErrMsg="सही-शिक्का या मोबाईलमध्ये जतन आहे, पण सर्व्हरवर गेला नाही ("+(e&&e.code==="permission-denied"?"रिफ्रेश करा व पुन्हा प्रयत्न करा":"इंटरनेट तपासा व रिफ्रेश करा")+"). म्हणून तो दुसऱ्या मोबाईलवर दिसणार नाही.";sgRe();tbRef(e&&e.code);return false})}
const sgSet=img=>{SG.img=img;SG.by=FBU&&FBU.kind==="staff"?FBU.mob:String(sess.talathi||"");SG.at=Date.now();SG.srv=0;const ok=saveSG();sgPush();return ok};
function sgPull(){if(!FBU||FBU.kind!=="staff"||!window.FB||!FB.sgGet)return;const uid=FBU.uid,m=FBU.mob;if(sgT===uid)return;sgT=uid;
 Promise.resolve(FB.sgGet()).then(o=>{sgT="";if(!FBU||FBU.uid!==uid)return;const mine=SG.by===m;
   if(mine&&SG.at&&(!o||SG.at>o.at)){sgPush();return}
   if(!o||typeof o.at!=="number"||(mine&&SG.at===o.at&&SG.srv))return;
   if(!o.img&&!mine)return;if(o.img&&!okImg(o.img))return;
   SG.img=o.img||"";SG.by=m;SG.at=o.at;SG.srv=1;saveSG();sgErrMsg="";sgRe()}).catch(e=>{sgT="";console.warn("stamp",e)})}
/* लॉग इन होताच सर्व्हरवरून सजा व गावे आणणे */
function tsPull(){if(!FBU||FBU.kind!=="staff"||!window.FB||!FB.tsGet)return;const uid=FBU.uid,m=FBU.mob;window._tsPull="";window._tsT0=Date.now();
 setTimeout(()=>{if(FBU&&FBU.uid===uid&&window._tsPull!==uid)render()},12500);
 FB.tsGet().then(ts=>{if(!FBU||FBU.uid!==uid)return;window._tsPull=uid;
   if(ts&&Array.isArray(ts.vils)&&ts.vils.length){const n={saja:ts.saja||"",ta:ts.ta||"",ji:ts.ji||"",vils:ts.vils.slice()};
    if(JSON.stringify(n)!==JSON.stringify(TS[m]||null)){TS[m]=n;saveTSl();tsDraft=null;if(view&&view.k==="tsEdit")view=null}}
   else if(TS[m]&&TS[m].vils&&TS[m].vils.length)tsPush(); /* आधी फक्त या मोबाईलमध्ये होते — आता सर्व्हरवरही */
   applyTS();fbWatch();fbRefresh(true);fmPull();window.dmRep&&dmRep();window.byAuth&&byAuth()})
  .catch(e=>{console.error(e);if(FBU&&FBU.uid===uid){window._tsPull=uid;render()}})}
/* सर्व्हरवरून सजा येईपर्यंत "पहिल्यांदा निवडा" फॉर्म दाखवू नये */
function tsWait(){if(window.FB_FAIL)return false;if(!window.FB||typeof FBU==="undefined"||!FBU)return Date.now()-(window._tsBoot||(window._tsBoot=Date.now()))<15000;
 return FBU.kind==="staff"&&window._tsPull!==FBU.uid&&Date.now()-(window._tsT0||0)<12000}
const myTS=()=>sess.talathi&&TS[sess.talathi]&&TS[sess.talathi].vils&&TS[sess.talathi].vils.length?TS[sess.talathi]:null;
function applyTS(){const c=myTS();if(!c)return;const n={saja:c.saja,mouje:c.vils.join("/"),ta:c.ta,ji:c.ji};if(JSON.stringify(n)!==JSON.stringify({saja:saja.saja,mouje:saja.mouje,ta:saja.ta,ji:saja.ji})){saja={...saja,...n};save()}}
let tsDraft=null;
/* जिल्हा → तालुका → सजा व सजा अंतर्गत गावे : एकच भाग (नवीन नोंदणी व "सजा / गावे बदला" दोन्हीकडे).
   गाव निवडताच यादीत येते ; पहिले गाव = सजा ; दुसरे गाव दाबून सजा बदलता येतो. c = {ji,ta,saja,vils} */
function stp(n){return `<span class="step stN">${mr(n)}</span>`}
function sjMount(el,c,p){const again=()=>{if(el.isConnected)paint()},$=i=>el.querySelector("#"+p+i);
 const add=v=>{v=norm(toMr(v));if(!v)return;const F=!c.vils.length&&smFind(v,c.ta,c.ji);
  if(F&&F.ta===c.ta&&F.ji===c.ji&&F.vils&&F.vils.length){c.vils=F.vils.slice();c.saja=F.saja}else{if(!c.vils.includes(v))c.vils.push(v);if(!c.saja)c.saja=v}window._dirty=1;paint()};
 function paint(){const L=c.vils;
  el.innerHTML=`${locRow(p+"Rd",p+"Rt",c.ji,c.ta,{own:1,a:stp(1),b:stp(2)})}
   <label for="${p}Rv">${stp(3)}सजा व सजा अंतर्गत गावे</label>${tbVilSelect(p+"Rv",c.ji,c.ta,"",c.vils.length?"— आणखी गाव निवडा —":"— गाव निवडा —",c.vils,again)}
   <div id="${p}Ro" hidden style="display:flex;gap:8px;margin-top:6px"><input id="${p}Ri" lang="mr" placeholder="सजा / गावाचे नाव लिहा" style="flex:1;min-width:0"><button type="button" class="btn g sm" id="${p}Ra">जोडा</button></div>
   ${L.length?`<div class="sjC">${L.map((v,k)=>`<span class="${v===c.saja?"on":""}"><button type="button" data-sjs="${k}" title="हे गाव सजा म्हणून ठेवा">${v===c.saja?"सजा : ":""}${esc(v)}</button><button type="button" data-sjx="${k}" aria-label="${esc(v)} काढा">✕</button></span>`).join("")}</div>`:""}${c.saja&&!c.vils.includes(c.saja)?`<p class="tfN">सजा : <b>${esc(c.saja)}</b></p>`:""}`;
  $("Rd").onchange=e=>{c.ji=e.target.value;c.ta="";c.saja="";c.vils=[];paint()};$("Rt").onchange=e=>{c.ta=e.target.value;c.saja="";c.vils=[];paint()};
  const V=$("Rv"),I=$("Ri");V.onchange=()=>{if(V.value===LGD_O){$("Ro").hidden=false;I.value=V.dataset.kq||"";setTimeout(()=>I.focus(),0)}else add(V.value)};
  $("Ra").onclick=()=>add(I.value);I.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();add(I.value)}};if(window.mrIME)mrIME(I);
  el.querySelectorAll("[data-sjs]").forEach(b=>b.onclick=()=>{c.saja=c.vils[+b.dataset.sjs];paint()});
  el.querySelectorAll("[data-sjx]").forEach(b=>b.onclick=()=>{const v=c.vils.splice(+b.dataset.sjx,1)[0];if(c.saja===v)c.saja=c.vils[0]||"";paint()})}
 paint()}
const sjBad=c=>!c.ji?"जिल्हा निवडा.":!c.ta?"तालुका निवडा.":!c.vils.length?"सजातील किमान एक गाव निवडा.":"";
const sjFix=c=>vnAuto(c.ji,c.ta,[c.saja,...c.vils]).then(ch=>{if(ch.length){const m=document.getElementById("msg");if(m)m.innerHTML=`<div class="ok">✓ गावांची नावे यादीत आपोआप दुरुस्त झाली : ${ch.map(x=>esc(x.from)+" → <b>"+esc(x.to)+"</b>").join(", ")}. आता या तालुक्यातील सर्वांना हीच नावे दिसतील.</div>`}}).catch(()=>{});
/* नाव न टाकता आधी तयार झालेली खाती : सजा जतन करण्यापूर्वी नाव घेणे */
const tsNoNm=()=>!!(window.FB&&typeof FBU!=="undefined"&&FBU&&FBU.kind==="staff"&&FBU.role==="talathi"&&!FB.nm);
const tsNoSv=()=>!!(window.FB&&typeof FBU!=="undefined"&&FBU&&FBU.kind==="staff"&&FBU.role==="talathi"&&!okRev(FB.sv||""));
function tsHTML(first){return `<div class="card" style="border:2px solid var(--p)"><h3 style="margin:0 0 6px">${first?"माहिती पूर्ण करा":"माझा सजा व गावे — बदला"}</h3>${first?`<p style="margin:0 0 6px;color:#92400e;font-weight:700">⚠️ आपली नोंदणी अपूर्ण आहे. राहिलेली माहिती भरल्यावरच ती मंजुरीसाठी जाईल.</p>`:""}
 <form id="fTS" novalidate>${first&&tsNoNm()?`<label for="tsNm">पूर्ण नाव</label><input id="tsNm" autocomplete="off" placeholder="उदा. रामेश्वर भागवत गोरे">`:""}${first&&tsNoSv()?`<label for="tsSv">सेवार्थ ID</label><input id="tsSv" autocomplete="off" autocapitalize="characters" maxlength="24">`:""}<div id="tsL"></div><div class="err" id="tsErr"></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><button class="btn g">जतन करा</button>${first?"":`<button type="button" class="btn o" id="tsCancel">रद्द</button><button type="button" class="btn o" id="tsDel" style="color:var(--r);border-color:var(--r)">सजा व सर्व गावे हटवा</button>`}</div>
 </form></div>`}
function bindTS(first){const $=id=>document.getElementById(id);sjMount($("tsL"),tsDraft,"ts");
 const N=$("tsNm"),Sv=$("tsSv");revBind(Sv);if(N&&window.mrIME){mrIME(N);mrPick(N)}
 $("fTS").onsubmit=async e=>{e.preventDefault();const L=misL([["पूर्ण नाव",N&&!okNm(N.value)],["योग्य सेवार्थ ID",Sv&&!okRev(revN(Sv.value))],["जिल्हा",!tsDraft.ji],["तालुका",!tsDraft.ta],["सजा व गावे",!tsDraft.vils.length]]);$("tsErr").textContent=L.length?`माहिती अपूर्ण आहे. हे पूर्ण करा : ${L.join(", ")}.`:"";if(L.length)return;
  if(Sv){const v=revN(Sv.value);mtkSet(FBU.mob,{sid:v});if(FB.svSave)await FB.svSave(v)}
  if(N){const B=$("fTS").querySelector(".btn.g:not([type])");B.disabled=true;try{if(window.mrInto)await mrInto(N);const v=norm(N.value);await FB.staffNm(FBU.uid,v);FB.nm=v}catch(z){B.disabled=false;$("tsErr").textContent=fbErr(z&&z.code||"net");return}}
  const nv=TS[sess.talathi]={saja:tsDraft.saja||tsDraft.vils[0],ta:tsDraft.ta,ji:tsDraft.ji,vils:tsDraft.vils.slice()};saveTS();tsDraft=null;view=null;applyTS();if(window.fbRewatch)fbRewatch();render();sjFix(nv)};
 const cc=$("tsCancel");if(cc)cc.onclick=()=>{tsDraft=null;view=null;render()};
 const dd=$("tsDel");if(dd)dd.onclick=()=>{if(!confirm("आपला सजा व सर्व गावे हटवायची? पुन्हा लॉग इनमध्ये नव्याने निवडावे लागतील."))return;delete TS[sess.talathi];saveTS();tsDraft=null;view=null;if(window.fbRewatch)fbRewatch();render()}}
function tsCardHTML(){const c=myTS();return `<div class="card" style="margin:6px 0 4px;padding:8px 12px"><div><b>माझा सजा : ${esc(c.saja)}</b> <span style="color:var(--mute);font-size:15px">(ता. ${esc(c.ta)}, जि. ${esc(c.ji)})</span></div><div style="display:flex;gap:10px;align-items:center;margin-top:6px"><button type="button" class="btn o sm" id="tsEdit" style="flex:none">सजा / गावे बदला</button><span style="font-size:15px;line-height:1.3">गावे : ${c.vils.map(esc).join(", ")}</span></div></div>`}
function sajaHTML(){return `<details style="margin:6px 0 4px"><summary style="cursor:pointer;font-weight:700">तलाठी सजा माहिती (दाखल्यावर छापली जाते) — सजा ${esc(saja.saja)}, ता. ${esc(saja.ta)}</summary>
 <form id="fSaja" class="row" style="margin-top:6px"><div><label for="sj">सजा</label><input id="sj" value="${esc(saja.saja)}"></div>
 <div><label for="sm">मौजे (ठिकाण)</label><input id="sm" value="${esc(saja.mouje)}"></div>
 <div><label for="st">तालुका</label><input id="st" value="${esc(saja.ta)}"></div><div><label for="sd">जिल्हा</label><input id="sd" value="${esc(saja.ji)}"></div>
 <div><button class="btn o sm" style="margin-top:12px">जतन करा</button></div></form></details>`}
/* सर्वात वर उजवीकडे : तलाठी संघटना. सेवार्थ ID माहीत असल्यास एका दाबात थेट संघटनेत */
function mtSid(m){return window.MT&&MT.sid||mtkGet(m).sid||window.FB&&FB.sv||""}
function mtFoldHTML(m,p){const s=mtSid(m),o=window._mtFo;return(s?`<div class="mtF"><button type="button" class="mtFs" id="${p}g" data-s="${esc(s)}">📁 तलाठी संघटना ›</button></div>`
 :`<div class="mtF"><button type="button" class="mtFs" id="${p}t" aria-expanded="${!!o}">📁 तलाठी संघटनेमध्ये नोंदणी करा <small>${o?"▲":"▼"}</small></button><form id="${p}f" class="mtFf" novalidate ${o?"":"hidden"}><div style="display:flex;gap:8px"><input id="${p}i" aria-label="सेवार्थ ID" placeholder="सेवार्थ ID टाका" autocomplete="off" autocapitalize="characters" value="${esc(window._mtFv||"")}" style="flex:1;min-width:0"><button class="btn g">लॉग इन करा</button></div><div class="err" id="${p}e"></div></form></div>`)+svAskHTML(p)}
function mtFoldBind(p){svAskBind(p);const $=i=>document.getElementById(p+i),g=$("g"),t=$("t"),go=v=>window.mtGoSid?mtGoSid(v):"थोडे थांबा…";if(g)g.onclick=()=>go(g.dataset.s);if(!t)return;
 t.onclick=()=>{const f=$("f"),o=window._mtFo=f.hidden;f.hidden=!o;t.setAttribute("aria-expanded",o);t.querySelector("small").textContent=o?"▲":"▼";if(o)$("i").focus()};
 $("i").oninput=()=>{window._mtFv=$("i").value};$("f").onsubmit=e=>{e.preventDefault();const x=go($("i").value);$("e").textContent=x;if(!x){window._mtFo=0;window._mtFv=""}}}
function render(){vdSync();refreshV();window._dirty=0;kindRender();
 document.querySelectorAll(".tab[data-r]").forEach(t=>t.classList.toggle("on",t.dataset.r===role));
 const me=sess[role];
 /* वर ३ पैकी प्रकार निवडल्याशिवाय खालील अर्ज उघडत नाही */
 if(role==="farmer"&&!fmode&&!view&&!(window._fWant&&me&&fOK(me))){box.innerHTML=me?`<div class="who"><span>📱 मोबाईल : ${esc(me)}</span><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn g sm" id="mine">${fOK(me)?"":"🔒 "}माझे दाखले</button><button class="btn o sm" id="out">लॉग आउट</button></span></div>`:"";
  if(me){document.getElementById("mine").onclick=()=>{view={k:"mine"};render()};document.getElementById("out").onclick=()=>{fOkSet("");sess[role]=null;otp=null;otpMob="";render()}}return}
 if(!me){box.innerHTML=loginHTML();return bindLogin()}
 if(role==="talathi"){smAuto(me);if(!myTS()&&tsWait()){box.innerHTML=`<div class="who"><span>लॉग इन : तलाठी — ${esc(me)}</span></div><div class="card" id="tsWaitBox" style="text-align:center;padding:26px 14px"><b>आपला सजा व गावे सर्व्हरवरून येत आहेत… थोडे थांबा.</b></div>`;setTimeout(()=>{if(document.getElementById("tsWaitBox"))render()},1500);return}if(!myTS()){if(!tsDraft)tsDraft={saja:"",ta:"",ji:"",vils:[]};box.innerHTML=`<div class="who"><span>लॉग इन : तलाठी — ${esc(me)}</span><button class="btn o sm" id="out">लॉग आउट</button></div>`+tsHTML(true);document.getElementById("out").onclick=()=>{sess[role]=null;tsDraft=null;render()};return bindTS(true)}
  {const c=myTS();if(c&&tbVilFixReady(c.ji,c.ta,()=>render())){const F=x=>tbVilFix(c.ji,c.ta,x),s2=F(c.saja),v2=[...new Set(c.vils.map(F))];
   if(s2!==c.saja||v2.join("|")!==c.vils.join("|")){TS[sess.talathi]={...c,saja:s2,vils:v2};saveTS();if(tsDraft&&view&&view.k==="tsEdit")tsDraft=null;if(window.fbRewatch)fbRewatch()}}}
  applyTS();if(view&&view.k==="tsEdit"){if(!tsDraft){const c=myTS();tsDraft={saja:c.saja,ta:c.ta,ji:c.ji,vils:c.vils.slice()}}box.innerHTML=tsHTML(false);return bindTS(false)}
  if(tPend()){box.innerHTML=mtFoldHTML(me,"mtF")+`<div class="who"><span>लॉग इन : तलाठी — ${esc(me)}</span><button class="btn o sm" id="out">लॉग आउट</button></div>`+(mailHas()?"":mailFoldHTML("mt"))+tPendHTML();mtFoldBind("mtF");mailFoldBind("mt");document.getElementById("out").onclick=()=>{sess[role]=null;render()};return tPendBind(box)}}
 if(role==="farmer"&&view&&view.k==="sd")return sdView(view.a);
 if(role==="farmer"&&view&&view.k==="done"){const v=view;
  box.innerHTML=`<div class="card" style="text-align:center;padding:22px 16px;border:2px solid var(--g)">
   <div style="font-size:46px;line-height:1">✅</div>
   <h2 style="margin:8px 0 4px;color:var(--g)">अर्ज सादर झाला</h2>
   <p style="margin:0 0 14px;font-size:16px;color:var(--mute)">अर्ज क्रमांक <b>${esc(mr(v.no))}</b>${v.a4?` · आधार XXXX-XXXX-${esc(v.a4)}`:""}</p>
   ${v.noT?tlBoxHTML(v):""}
   <p style="font-size:${v.noT?18:24}px;font-weight:800;line-height:1.5;margin:0 0 18px">खाली दिलेले <span style="color:var(--p)">“माझे दाखले”</span> फोल्डर ${v.noT?"नंतर":"थोड्या वेळाने"} चेक करा. तलाठी भाऊसाहेब यांनी दाखल्यावर सही केली की तुम्हाला या फोल्डरमध्ये दाखला मिळेल.</p>
   ${v.dOk?"":`<p class="err" style="font-size:16px">काही कागदपत्रे सर्व्हरवर पोहोचली नाहीत — ती तलाठी कार्यालयात प्रत्यक्ष द्या.</p>`}
   ${v.jb?`<p style="margin:0 0 14px">${jobAppBtn(v)}</p>`:""}
   ${window.tbFpCard?tbFpCard():""}${mailHas()?"":mailCardHTML("md")}
   <button type="button" class="btn g" id="doneOk" style="width:100%;min-height:54px;font-size:22px">ठीक आहे</button>
   <button type="button" id="doneMine" style="margin:18px auto 0;display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:2px dashed var(--p);border-radius:16px;padding:14px 28px;cursor:pointer;color:var(--p);font:800 19px Mukta,sans-serif"><span style="font-size:58px;line-height:1">📁</span>🔒 माझे दाखले</button>
  </div>`;
  mailFoldBind("md");document.getElementById("doneOk").onclick=()=>{view=null;render();scrollTo(0,0)};
  document.getElementById("doneMine").onclick=()=>{view={k:"mine"};render();scrollTo(0,0)};return}
 if(role==="farmer"&&!view&&window._fWant&&fOK(me)){view={k:"mine"};window._fWant=""}
 if(role==="farmer"&&view&&(view.k==="see"||view.k==="mine")&&!fOK(me)){box.innerHTML=`<div class="who"><span>📱 मोबाईल : ${esc(me)}</span><button class="btn o sm" id="gback">← मागे</button></div>`+(view.k==="see"&&view.fy?fyNote(view.a):"")+fGateHTML("fg",me);
  document.getElementById("gback").onclick=()=>{window._fWant="";window._fWantNo="";view=null;render()};window._fWantNo=view.k==="see"&&view.fy?view.a.no:"";fGateBind("fg",me,()=>render());return}
 if(view&&view.k==="dcl"){const a=view.a,D=view.old?declOrig(a):declNow(a);
  box.innerHTML=`<div class="who"><span>📄 स्वयंघोषणापत्र — ${esc(a.nm)}</span><button class="btn o sm" id="back">← मागे</button></div>
   ${a.rs?`<div class="tabs" role="tablist" style="margin:0 0 10px"><button type="button" class="tab ${view.old?"":"on"}" data-dv="0">${a.rs===2?"नवीन सहीचे":"नवीन (सही बाकी)"}</button><button type="button" class="tab ${view.old?"on":""}" data-dv="1">अर्जाच्या वेळचे मूळ</button></div>`:""}
   <div class="a4wrap" id="doc"><div class="a4"><div class="a4in">${declBody(D)}</div></div></div>
   <button type="button" class="btn g" id="dvPdf" style="width:100%;margin-top:12px">PDF डाउनलोड करा</button><div class="err" id="dvE"></div>`;
  scaleA4();fitA4(box.querySelector(".a4")).then(scaleA4);
  document.getElementById("back").onclick=()=>{view=null;window._declFoldOpen=true;render();const f=document.getElementById("declFold");if(f)f.scrollIntoView({block:"start"})};
  sigAsk(a,box);
  box.querySelectorAll("[data-dv]").forEach(b=>b.onclick=()=>{view.old=b.dataset.dv==="1";render()});
  document.getElementById("dvPdf").onclick=async e=>{const b=e.currentTarget,t=b.textContent;b.disabled=true;b.textContent="तयार होत आहे…";
   try{await saveFile(await declPdf(D),`स्वयंघोषणापत्र_${String(a.nm).replace(/\s+/g,"_")}_${fnNo(a.no)}.pdf`)}catch(x){console.error(x);const q=document.getElementById("dvE");if(q)q.textContent="PDF तयार झाली नाही. इंटरनेट चालू आहे का ते तपासा."}
   b.disabled=false;b.textContent=t};return}
 if(view&&view.k==="see"&&role==="farmer"&&needSig(view.a)){box.innerHTML=`<div class="who"><span>✍️ दाखला मिळण्यासाठी सही करा</span><button class="btn o sm" id="back">← मागे</button></div>${resignHTML(view.a)}`;
  document.getElementById("back").onclick=()=>{window._fWant="";window._fWantNo="";view=null;render()};resignBind(box,()=>render());return}
 if(view&&view.k==="see"){const m=view.a.jb?3:view.mode||view.a.mode||1;box.innerHTML=certHTML(view.a,m);{const q=document.getElementById("rsAsk");if(q)q.onclick=()=>{askSign(view.a);save();render()}}sigAsk(view.a,box);if(view.fy&&role==="farmer")box.insertAdjacentHTML("afterbegin",fyNote(view.a));scaleA4();fitA4(box.querySelector(".a4")).then(scaleA4);document.getElementById("back").onclick=()=>{window._fWant="";window._fWantNo="";view=null;render()};
  box.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{view.mode=+b.dataset.m;render()});
   box.querySelectorAll("[data-rh2]").forEach(b=>b.onclick=()=>{const v=b.dataset.rh2==="1";if((view.a.rah!==false)===v)return;view.a.rah=v;save();render()});
  {const q=document.getElementById("sgSwap");if(q)q.onclick=()=>{const a=view.a,E=document.getElementById("dsErr");
   if(!sgMine(a)){E.textContent=`हा दाखला सजा “${a.saja.saja}” चा आहे. फक्त त्याच सजाच्या तलाठींना त्यावरील सही-शिक्का बदलता येतो.`;return}
   if(!confirm(`अर्ज क्र. ${a.no} — ${a.nm}\n\nया दाखल्यावरील सही-शिक्का नवीन करायचा?\n\nउत्पन्न, जावक क्रमांक व दिनांक बदलणार नाहीत. शेतकऱ्याने आधी डाऊनलोड केलेली PDF जुन्या शिक्क्याचीच राहील.`))return;
   a.sgLog=(Array.isArray(a.sgLog)?a.sgLog:[]).concat({at:stamp(),by:String(sess.talathi||"")}).slice(-10);a.sign=SG.img;save();render();
   box.insertAdjacentHTML("afterbegin",`<div class="ok noprint"><b>✓ नवीन सही-शिक्का लावला</b> (अर्ज क्र. ${esc(a.no)}). शेतकऱ्याने पुन्हा डाऊनलोड केल्यास नवीन शिक्क्याचा दाखला मिळेल.</div>`);scrollTo(0,0)}}
  box.querySelectorAll("[data-ds]").forEach(b=>b.onclick=()=>{const a=view.a;
   if(b.dataset.ds==="1"){const img=okImg(SG.img)&&!isSigned(a)&&sgMine(a)?SG.img:okImg(a.sign)?a.sign:SG.img;if(!okImg(img)){document.getElementById("dsErr").textContent="आधी “सही-शिक्का अपलोड” टॅबमध्ये सही-शिक्का अपलोड करा.";return}a.sign=img;a.useSign=true;a.cert=1;a.certAt=stamp()}
   else{a.useSign=false;a.cert=0;a.certAt=""}save();render();
   box.insertAdjacentHTML("afterbegin",b.dataset.ds==="1"?`<div class="ok noprint"><b>✓ दाखला प्रमाणित झाला</b> (अर्ज क्र. ${esc(a.no)}). शेतकऱ्याला तो त्याच्या लॉग इनमध्ये मिळेल — PDF / वर्ड डाऊनलोड ऐच्छिक आहे.</div>`:`<div class="note noprint">डिजिटल सही काढली — दाखला आता सहीशिवाय आहे (प्रमाणित नाही).</div>`)});bindDl(view.a,m);return}
 if(view&&view.k==="mine"&&window._fWantNo){const a=apps.find(x=>x.no===window._fWantNo);if(a){window._fWantNo="";view={k:"see",a,fy:1};return render()}}
 if(view&&view.k==="mine"){const my=apps.filter(a=>a.by===me);let oth=[];try{oth=JSON.parse(localStorage.getItem("tb-myapps-v1")||"[]").filter(r=>r.by===me)}catch(e){}
  box.innerHTML=`<div class="who"><span>🔓 माझे दाखले — मोबाईल ${esc(me)}</span><button class="btn o sm" id="mback">← मागे</button></div>
   <h3 style="margin-top:10px">माझे दाखले</h3>
   <h4 style="margin:14px 0 6px">तलाठी उत्पन्नाचे दाखले</h4>${rowsHTML(my.slice().reverse(),false)}${tahLinks(my)}
   <h4 style="margin:22px 0 6px">तयार केलेले अर्ज</h4>${oth.length?`<div class="scroll"><table class="stack"><thead><tr><th>अर्ज</th><th>नाव</th><th>दिनांक</th><th></th></tr></thead><tbody>${oth.map((r,i)=>[r,i]).reverse().map(([r,i])=>`<tr><td>${esc(r.title)}</td><td>${esc(r.d.nm)}</td><td>${esc(r.d.dt)}</td><td><button class="btn o sm" data-mp="${i}">PDF डाऊनलोड करा</button></td></tr>`).join("")}</tbody></table></div>`:`<p style="color:var(--mute)">अजून एकही अर्ज तयार केलेला नाही.</p>`}
   <div class="err" id="mErr"></div>${mailFoldHTML("ml")}`;
  mailFoldBind("ml");tahBind(box);document.getElementById("mback").onclick=()=>{window._fWant="";window._fWantNo="";view=null;render()};
  box.querySelectorAll("[data-see]").forEach(b=>b.onclick=()=>{view={k:"see",a:apps.find(a=>a.no===b.dataset.see)};render()});
  box.querySelectorAll("[data-mp]").forEach(b=>b.onclick=async()=>{const r=oth[+b.dataset.mp],t=b.textContent;b.disabled=true;b.textContent="तयार होत आहे…";
   try{const blob=r.k==="tahsil"?await tPdfD(r.d):await gPdf(r.k,r.d);await saveFile(blob,`${r.title.replace(/\s+/g,"_")}_${r.d.nm.replace(/\s+/g,"_")}.pdf`)}catch(e){document.getElementById("mErr").textContent="PDF तयार झाली नाही. इंटरनेट चालू आहे का ते तपासा."}
   b.disabled=false;b.textContent=t});return}
 if(view&&view.k==="ver"){box.innerHTML=verifyHTML(view.a);bindWords();jobBind();bindDecl(view.a);bindVer(view.a);return fbLoadDocs(view.a)}
 const mine=(role==="farmer"?apps.filter(a=>a.by===me):apps).filter(a=>!isGone(a));
 const pend=mine.filter(a=>a.st!=="d"&&a.st!=="r").length;
 const LIST=role==="farmer"?(mine.length?`<details class="card" style="margin:20px 0 6px;border:2px solid var(--p)"><summary style="cursor:pointer;font-weight:800;font-size:18px;list-style:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:26px">📁</span>माझे अर्ज <span class="pill p" style="font-size:14px">एकूण ${mr(mine.length)}</span>${pend?`<span class="pill" style="font-size:14px;background:#fde68a;color:#7c2d12">प्रलंबित ${mr(pend)}</span>`:""}</summary><div style="margin-top:10px;overflow-x:auto">${rowsHTML(mine.slice().reverse(),false)}</div></details>`:""):
  `<details id="appFold" class="card tkF" ${window._appFoldOpen?"open":""}><summary><span class="ic">📁</span><b>शेतकऱ्यांकडून आलेले अर्ज</b><span class="pill p">एकूण ${mr(mine.length)}</span>${pend?`<span class="pill" style="background:#fde68a;color:#7c2d12">प्रलंबित ${mr(pend)}</span>`:""}<small>${window._appFoldOpen?"▲":"▼"}</small></summary><div style="margin-top:10px">${rowsHTML(mine.slice().reverse(),true)}</div></details>${declFoldHTML(mine)}${pinFoldHTML()}`;
 box.innerHTML=`${role==="talathi"?mtFoldHTML(me,"mtF"):""}<div class="who"><span>${role==="farmer"?"📱 मोबाईल : "+esc(me):"लॉग इन : तलाठी — "+esc(me)}</span><span style="display:flex;gap:8px;flex-wrap:wrap">${role==="farmer"?`<button class="btn g sm" id="mine">${fOK(me)?"":"🔒 "}माझे दाखले</button>`:""}<button class="btn o sm" id="out">लॉग आउट</button></span></div>
  ${mailHas()?"":mailFoldHTML("mt")}${role==="farmer"?fvHTML():""}
  <div class="srch" ${(role==="talathi"&&["formula","data","sign","pn"].includes(tmode))?"hidden":""}><label for="q" style="margin-top:0">${role==="farmer"?`<span class="step" style="width:26px;height:26px;font-size:13px;display:inline-grid;margin-right:6px">२</span>`:""}शेतकरी शोधा</label>
   <input id="q" type="search" autocomplete="off" placeholder="🔍 ${role==="farmer"?"नाव किंवा आडनाव":"नाव, आडनाव किंवा गट नंबर"}">
   <div id="qinfo" style="font-size:14px;color:var(--mute);margin-top:6px;${role==="talathi"?"display:none":""}">${role==="farmer"?"पहिले नाव, वडिलांचे नाव किंवा आडनाव — काहीही टाका, मराठी किंवा इंग्रजीत. उदा. “दरेकर”, “शांतीलाल दरेकर” किंवा “Shantilal”":"उदा. “दरेकर”, “Shantilal”, “4619” (फार्मर आयडीचा भाग) किंवा “235” (गट क्र.)"}</div>
   <div class="res" id="qres"></div></div>
  <div id="msg"></div>
  ${role==="talathi"?`<div class="tabs many" role="tablist" style="margin:14px 0 6px">${[["reg","उत्पन्नाचा दाखला"],["formula","उत्पन्नाचे सूत्र"],["data","📁 संपूर्ण गावाची माहिती"],["sign","सही-शिक्का अपलोड"]].map(([k,t])=>`<button type="button" class="tab ${tmode===k?"on":""}" data-tm="${k}">${t}</button>`).join("")}</div>`:""}
  ${role==="talathi"&&tmode==="formula"?formulaHTML():role==="talathi"&&tmode==="data"?dataHTML():role==="talathi"&&tmode==="sign"?signHTML():(`${role==="talathi"?LIST+tsCardHTML():""}<h3 style="margin-top:${role==="talathi"?"30px":"10px"}">${isSelf()?"स्वयंघोषणापत्र तयार करा":isJob()?"नोकरदारांसाठी नवीन अर्ज":role==="farmer"?"नवीन अर्ज":isOther()?"इतर कामासाठी उत्पन्नाचा दाखला":"शेतकऱ्यातर्फे अर्ज नोंदवा"}</h3>${formHTML()}`)}
  ${role==="talathi"?(["formula","data","sign","pn"].includes(tmode)?tsCardHTML():"")+(mailHas()?mailFoldHTML("mt"):""):isSelf()?sdListHTML():LIST}`;mailFoldBind("mt");mtFoldBind("mtF");
 if(role==="talathi"){const sr=box.querySelector(".srch"),nl=box.querySelector('#fApp label[for="nm"]');if(sr&&nl&&!sr.hidden){sr.style.margin="14px 0 6px";nl.before(sr)}}
 document.getElementById("out").onclick=()=>{if(role==="farmer")fOkSet("");sess[role]=null;otp=null;otpMob="";render()};
 {const af=document.getElementById("appFold");if(af)af.addEventListener("toggle",()=>{window._appFoldOpen=af.open;if(af.open&&BADGE>0)badgeSeen(x=>!/^staff-/.test(x.g),1);const sm=af.querySelector("summary small");if(sm)sm.textContent=af.open?"▲":"▼"})}
 {const df=document.getElementById("declFold");if(df)df.addEventListener("toggle",()=>{window._declFoldOpen=df.open;const sm=df.querySelector("summary small");if(sm)sm.textContent=df.open?"▲":"▼"})}
 pinFoldBind();
 box.querySelectorAll("[data-dcv]").forEach(b=>b.onclick=()=>{const a=apps.find(x=>x.no===b.dataset.dcv);if(!a)return;view={k:"dcl",a};render();scrollTo(0,Math.max(0,box.getBoundingClientRect().top+scrollY-90))});
 sdBind();fvBind();
 const mb=document.getElementById("mine");if(mb)mb.onclick=()=>{view={k:"mine"};render()};
 const tse=document.getElementById("tsEdit");if(tse)tse.onclick=()=>{view={k:"tsEdit"};tsDraft=null;render()};
 const fs=document.getElementById("fSaja");if(fs)fs.onsubmit=e=>{e.preventDefault();const g=id=>document.getElementById(id).value.trim();
  saja={saja:g("sj")||saja.saja,mouje:g("sm")||saja.mouje,ta:g("st")||saja.ta,ji:g("sd")||saja.ji};save();render()};
 box.querySelectorAll("[data-tm]").forEach(b=>b.onclick=()=>{tmode=b.dataset.tm;render();if(tmode==="sign")sgPull()});
 bindForm();bindWords();jobBind();bindMaster();bindFormula();bindData();bindSign();
 const px=document.getElementById("pnXlT");if(px)px.onclick=async()=>{px.disabled=true;const ok=window.pnExcel?await pnExcel():false;px.disabled=false;document.getElementById("pnXlE").textContent=ok?"":"एक्सेल डाउनलोड झाली नाही. इंटरनेट चालू आहे का ते तपासा."};
 box.querySelectorAll("[data-see]").forEach(b=>b.onclick=()=>{view={k:"see",a:apps.find(a=>a.no===b.dataset.see)};render()});
 box.querySelectorAll("[data-ok]").forEach(b=>b.onclick=()=>{view={k:"ver",a:apps.find(a=>a.no===b.dataset.ok)};render()});
}
/* पूर्ण नाव : किमान दोन अक्षरे (रिकामे, "." किंवा नुसते अंक चालत नाहीत) */
const okNm=v=>/[\p{L}\p{M}]{2}/u.test(norm(v));
/* सेवार्थ ID : दोन्ही नोंदणींत (तलाठी कामकाज व संघटना) आवश्यक, आणि REV ने सुरू होणाराच. DEMO ID आता स्वीकारला जात नाही ; आधी दिलेल्यांना खरा ID विचारला जातो */
const revN=v=>String(v||"").toUpperCase().replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)).replace(/[^A-Z0-9]/g,""),/* REV… किंवा दुसऱ्या विभागातून महसूलमध्ये आलेल्यांचा तसाच ID : विभागाची ३ अक्षरे + नावाची २ ते ५ अक्षरे + ४ अंक (उदा. HSGRBGM9101) */
 okOth=v=>/^(?!REV|DEMO)[A-Z]{5,8}[0-9]{4}[A-Z0-9]?$/.test(v||""),okRev=v=>/^[A-Z0-9]{6,20}$/.test(v)&&/^REV.*[0-9]/.test(v)||okOth(v),noDemo=v=>/^DEMO/.test(v||"")?"":v||"";
const REVE="योग्य सेवार्थ ID टाका.";
/* मास्टरने सेवार्थ ID विना संघटनेत नोंदणी केल्यास खात्याचे नाव DEMO+मोबाईल (tmpSid) असते व तेच कायम राहते.
   तलाठ्याने नंतर दिलेला खरा ID फक्त staff.sv मध्ये जातो — त्यामुळे सदस्यत्व, पद, फोटो काहीही बदलावे लागत नाही. */
const tmpSid=m=>"DEMO"+en(m||""),okReal=v=>okRev(v||"");
const svNeed=()=>!!(window.FB&&typeof FBU!=="undefined"&&FBU&&FBU.kind==="staff"&&FBU.role==="talathi"&&!tPend()&&!okReal(FB.sv)&&!window._svSkip);
const svAskHTML=p=>svNeed()?`<form id="${p}sa" class="card" novalidate style="border:2px solid #d97706;margin:0 0 12px;padding:12px 14px"><label for="${p}si" style="margin-top:0">⚠️ आपला सेवार्थ ID टाका</label><div style="display:flex;gap:8px"><input id="${p}si" name="sv-new" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="characters" maxlength="24" value="${esc(window._svV||"")}" style="flex:1;min-width:0"><button class="btn g">सेव्ह करा</button></div><div class="err" id="${p}se" role="alert"></div></form>`:"";
const svAskBind=p=>{const f=document.getElementById(p+"sa");if(!f)return;const i=document.getElementById(p+"si"),E=document.getElementById(p+"se"),B=f.querySelector("button");revBind(i);i.addEventListener("input",()=>{window._svV=i.value});
 f.onsubmit=async e=>{e.preventDefault();const v=revN(i.value);E.textContent="";if(!okReal(v))return E.textContent=REVE;if(!window.MT)return E.textContent="थोडे थांबा — सर्व्हरशी जोडणी होत आहे…";B.disabled=true;
  try{if(await MT.ver(v)!==null&&await MT.ver(tmpSid(FBU.mob))!==null){B.disabled=false;return E.textContent="हा सेवार्थ ID आधीच दुसऱ्या खात्यावर आहे. ID तपासा."}
   /* स्वतः बनवलेल्या DEMO ID ने संघटनेचे खाते असल्यास ते तुटू नये */
   if(/^DEMO/.test(FB.sv||"")&&FB.sv!==tmpSid(FBU.mob)&&await MT.ver(FB.sv)!==null){window._svSkip=1;return E.textContent=`आपले संघटना खाते ${FB.sv} या ID ने आहे. तो बदलण्यासाठी ८६००२०२२३७ वर कळवा.`}
   await FB.staffMk(FBU.uid,{sv:v});FB.sv=v;window._svV="";f.innerHTML=`<b style="color:#15803d">✓ सेवार्थ ID ${esc(v)} सेव्ह झाला.</b>`}catch(x){console.warn("sv",x&&x.code);B.disabled=false;E.textContent=fbErr(x&&x.code||"net")}}};
/* ब्राउझरने सेवार्थ ID च्या रकान्यात स्वतःहून मोबाईल नंबर भरल्यास लगेच रिकामा (स्वतः टाइप केलेले तसेच राहते) */
document.addEventListener("input",e=>{const i=e.target;if(!e.inputType&&i&&i.matches&&i.matches('input[name="sv-new"],#tsSv,#lgSv,#thSv,#pnTSv,[data-tps],[data-drs]')&&okMob(i.value.trim()))i.value=""},true);
/* अपूर्ण माहिती : काय काय राहिले ते एकदाच सांगणे ; सर्व भरल्याशिवाय नोंदणी सर्व्हरवर जात नाही. L = [नाव, अपूर्ण आहे का] */
const misL=L=>L.filter(x=>x[1]).map(x=>x[0]),misT=L=>`माहिती अपूर्ण आहे, म्हणून नोंदणी सादर झाली नाही. हे पूर्ण करा : ${L.join(", ")}.`;
const misE=(E,L)=>{E.textContent=misT(L);E.scrollIntoView({block:"center",behavior:"smooth"})};
const svPill=v=>/^DEMO/.test(v||"")?` <span class="pill p" style="font-size:12px">सेवार्थ ID बाकी</span>`:"";
const revBind=i=>{if(i)i.addEventListener("input",()=>{const p=i.selectionStart,v=revN(i.value);if(v!==i.value){i.value=v;try{i.setSelectionRange(p,p)}catch(e){}}})};
const okMob=m=>/^[6-9]\d{9}$/.test(en(m));
function bindLogin(){if(role==="farmer")return fqBind();fbBindLogin("lg","staff")}
function bindForm(){if(!document.getElementById("fApp"))return;
 const v=document.getElementById("v"),vo=document.getElementById("vOther");
 v.onchange=()=>{vo.hidden=v.value!==VILLAGES[VILLAGES.length-1]};
 const pick=document.getElementById("pick"),$=id=>document.getElementById(id);
 let FSG="";{const S=$("fsgS"),X=$("fsgX"),put=async inp=>{const f=inp.files[0];inp.value="";if(!f)return;S.style.color="var(--mute)";S.textContent="वाचत आहे…";
   try{const u=await window.procImg(f,"sg");if(!okImg(u))throw 0;FSG=u;S.style.color="var(--g)";S.innerHTML=sigOkHTML(u);X.hidden=false}
   catch(e){FSG="";S.style.color="var(--r)";S.textContent=e&&e.m||"फोटो उघडता आला नाही — JPG किंवा PNG फोटो द्या";X.hidden=true;S.scrollIntoView({block:"center",behavior:"smooth"})}};
  if(S){$("fsgC").onchange=e=>put(e.target);$("fsgU").onchange=e=>put(e.target);X.onclick=()=>{FSG="";S.textContent="";X.hidden=true}}}
 let FPH="";if($("phC")){const S=$("phS"),X=$("phX"),put=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;S.style.color="var(--mute)";S.textContent="वाचत आहे…";
   try{const u=await passFit(f);if(!okImg(u))throw 0;FPH=u;S.style.color="var(--g)";S.innerHTML=`✓ <img src="${u}" alt="पासपोर्ट फोटो">`;X.hidden=false}catch(z){FPH="";X.hidden=true;S.style.color="var(--r)";S.textContent="फोटो उघडता आला नाही — JPG किंवा PNG फोटो द्या"}};
  $("phC").onchange=put;$("phU").onchange=put;X.onclick=()=>{FPH="";S.textContent="";X.hidden=true}}
 const FD={};if(window.docsHTML&&$("fdocs")){$("fdocs").innerHTML=isJob()?jobDocsHTML():docsRows(FDOCS.slice(0,4),"");bindRows($("fdocs"),FD)}
 if(pick&&role==="farmer"&&!$("fyBox"))pick.insertAdjacentHTML("afterend",`<div id="fyBox"></div>`);
 const fyChk=()=>{const b=$("fyBox");if(!b||role!=="farmer"||isSelf())return;const a=fyCert(sess.farmer,{nm:$("nm").value,fid:$("fid").value,jb:isJob()});
  if(!a){b.innerHTML="";return}b.innerHTML=fyBlockHTML(a);$("fySee").onclick=()=>{view={k:"see",a,fy:1};render()};b.scrollIntoView({behavior:"smooth",block:"center"})};
 const fill0=(g,sure)=>{if(g.v&&VILLAGES.includes(g.v)){const vE=document.getElementById("v"),voE=document.getElementById("vOther");if(vE)vE.value=g.v;if(voE)voE.hidden=true}
  if(g.q===1&&!sure){$("nm").value=g.en||g.nm;$("fid").value=g.fid;$("gat").value="";$("land").value="";
   pick.innerHTML=`<div class="note" style="margin:8px 0 0;font-size:15px">फार्मर आय.डी. ${esc(g.fid)} मिळाला. ७/१२ मध्ये जवळचे नाव: <b>${esc(g.nm)}</b> — गट ${esc(g.gat||"-")}, क्षेत्र ${esc(g.land||"-")} हे.आर. हीच व्यक्ती असल्याची खात्री असेल तरच भरा.<div style="margin-top:8px"><button type="button" class="btn o sm" id="sure">होय, हीच व्यक्ती — माहिती भरा</button></div></div>`;
   $("sure").onclick=()=>fill(g,true);return}
  $("nm").value=g.nm;$("fid").value=g.fid;$("gat").value=g.gat;$("land").value=g.land;autoInc();
  const msg=g.q===0?`फार्मर आय.डी. ${esc(g.fid)} मिळाला, पण ७/१२ यादीत हे नाव सापडले नाही — गट क्र. व क्षेत्र हाताने भरा.`
   :`यादीतून माहिती घेतली — फार्मर आय.डी. ${esc(g.fid||"-")}, गट ${esc(g.gat||"-")}, क्षेत्र ${esc(g.land||"-")} हे.आर.${g.q===1?" (तुम्ही खात्री केलेली)":""}`;
  pick.innerHTML=`<div class="${g.q===2?"ok":"note"}" style="margin:8px 0 0;font-size:15px">${msg}${fidMk(g.fid)?`<br><small>सुरक्षेसाठी फार्मर आयडीचे फक्त शेवटचे ४ अंक दिसतात — ${isSelf()?"हवे असल्यास आपला पूर्ण आयडी स्वतः लिहा":"पूर्ण आयडी तलाठी पडताळणीत आपोआप भरला जाईल"}.</small>`:""}</div>`};
 const fill=(g,sure)=>{fill0(g,sure);fyChk()};
 ["nm","fid"].forEach(k=>{const x=$(k);if(x)x.addEventListener("change",()=>setTimeout(fyChk,50))});
 const look=(key,val)=>{if(!norm(val))return;if(VQ.on){if(key!=="nm"||/\d/.test(en(val)))return;if(vqAsk(val,()=>{const x=$("nm");if(x&&x.value===val)look(key,val)}))return}else if(!master.length)return;const gs=groupsBy(key,val);
  if(gs.length===1)fill(gs[0]);
  else if(gs.length>1){pick.innerHTML=`<div class="note" style="margin:8px 0 0">या नावाचे ${mr(gs.length)} शेतकरी यादीत आहेत — योग्य निवडा:<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${gs.map((g,i)=>`<button type="button" class="btn o sm" data-g="${i}">${esc(g.v||"")} · ${esc(g.fid||"आय.डी. नाही")} · गट ${esc(g.gat||"-")}</button>`).join("")}</div></div>`;
   pick.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>fill(gs[+b.dataset.g]))}
  else if(key==="nm")pick.innerHTML=`<p style="font-size:14px;color:var(--mute);margin:6px 0 0">हे नाव एक्सेल यादीत सापडले नाही — माहिती हाताने भरा.</p>`};
 $("nm").addEventListener("change",()=>look("nm",$("nm").value));
 {let t0=0;$("nm").addEventListener("input",()=>{if(!VQ.on)return;clearTimeout(t0);t0=setTimeout(()=>{const f=()=>{const dl=document.getElementById("dlN");if(dl){dl.innerHTML=nameOpts();const x=$("nm");if(x)x.dispatchEvent(new Event("tbshow"))}};if(!vqAsk($("nm")?$("nm").value:"",f))f()},250)})}
 const q=$("q"),qres=$("qres"),qinfo=$("qinfo");let tm=0,found=[];
 const hl=(txt,w)=>{let h=esc(txt);w.forEach(x=>{if(x)h=h.replace(new RegExp(esc(x).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),m=>`<mark>${m}</mark>`)});return h};
 function search(){const raw=norm(q.value);if(!raw){qres.innerHTML="";qinfo.hidden=false;return}qinfo.hidden=true;
  {const w=vqAsk(raw,()=>{if(norm(q.value)===raw)search()});if(w){qres.innerHTML=`<p style="margin:0">${w}</p>`;return}}
  if(!master.length&&!VQ.on){qres.innerHTML=`<p style="margin:0">${noListMsg()}</p>`;return}
  const t=en(raw).toLowerCase(),num=/\d/.test(t)&&/^[0-9\/\-अबकड]+$/.test(t),words=raw.toLowerCase().split(" ");
  const rows=fmFind(raw);
  const g={};rows.forEach(r=>{const k=r.nm+"|"+r.fid;(g[k]=g[k]||[]).push(r)});
  /* वेग : एकूण संख्या सर्व गटांची, पण तपशील (गट क्र., क्षेत्र) फक्त दाखवायच्या पहिल्या ४० चा */
  const GL=Object.values(g),total=GL.length;
  found=GL.slice(0,40).map(list=>groupsBy("fid",list[0].fid).find(x=>x.nm===list[0].nm)||groupsBy("nm",list[0].nm)[0]).filter(Boolean);
  if(!found.length){qres.innerHTML=`<p style="margin:0">“${esc(raw)}” साठी शेतकरी सापडला नाही.${VQ.on?(VQ.all?" नाव वेगळ्या पद्धतीने लिहून पाहा (मराठी किंवा इंग्रजी).":" <b>पहिल्या नावानेही</b> शोधून पाहा.")+" तरीही न सापडल्यास माहिती खाली स्वतः भरा.":""}</p>`;return}
  const show=found.slice(0,40),mk=num?[t]:words;
  qres.innerHTML=`<p style="margin:0;font-size:14px;color:var(--mute)">${mr(total)} शेतकरी सापडले${total>40?" — पहिले ४० दाखवले, शोध अधिक नेमका करा":""}</p>`+
   show.map((x,i)=>`<div class="hit"><div><b>${hl(x.nm,mk)}</b>${x.q===1?'<span class="tag y">नाव तपासा</span>':x.q===0?'<span class="tag r">७/१२ मध्ये नाही</span>':""}${x.en&&x.en!==x.nm?` <small>${hl(x.en,mk)}</small>`:""}</div>
    <div class="m">${esc(x.v||"")}${x.v?" · ":""}फार्मर आयडी ${num?hl(x.fid,mk):esc(x.fid||"-")}</div>
    <div class="m">गट ${num?hl(x.gat||"-",mk):esc(x.gat||"-")} · क्षेत्र ${esc(x.land||"-")} हे.आर.</div>
    <button type="button" class="btn g sm" data-h="${i}">हा शेतकरी निवडा</button></div>`).join("");
  qres.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{fill(show[+b.dataset.h]);q.value="";qres.innerHTML="";qinfo.hidden=false;
   $("nm").scrollIntoView({behavior:"smooth",block:"center"})})}
 q.oninput=()=>{clearTimeout(tm);tm=setTimeout(search,150)};
 $("fid").addEventListener("change",()=>{if(!norm($("nm").value))look("fid",$("fid").value)});
 document.getElementById("fApp").onsubmit=e=>{e.preventDefault();
  const g=id=>document.getElementById(id).value.trim(),er=document.getElementById("aErr");
  if(role==="farmer"&&!isSelf()){const fy=fyCert(sess.farmer,{nm:g("nm"),fid:g("fid"),jb:isJob()});if(fy){view={k:"see",a:fy,fy:1};render();return}}
  /* गाव : पान पुन्हा काढले गेले तरी नेहमी ताजा बॉक्स वाचणे; शेतकऱ्यासाठी वर निवडलेले गाव (FLOC.v) राखीव */
  const vE=document.getElementById("v"),voE=document.getElementById("vOther");
  let vil=norm(!voE||voE.hidden?(vE?vE.value:""):voE.value);
  if(vil===FV_O)vil="";
  if(!vil&&role==="farmer"&&FLOC.v&&FLOC.v!=="__o")vil=FLOC.v;
  /* गावाचे नाव तलाठींच्या यादीत थोडे वेगळे लिहिले असल्यास अर्जात तलाठींचेच नाव (अर्ज त्यांच्याकडे पोहोचावा) */
  if(role==="farmer"&&VQ.vil&&norm(vil)===norm(FLOC.v))vil=VQ.vil;
  const jb=isJob()?jobRead(g("nm")):null,inc=jb?jobIncOf(jb,years()):readInc();
  if(!vil){if(role==="farmer"){er.textContent="आधी वर “१ गाव निवडा” मध्ये आपले गाव निवडा.";const c=document.getElementById("fvCard");if(c)c.scrollIntoView({behavior:"smooth",block:"center"});return}return er.textContent="सजेचे गाव लिहा."}
  if(!g("nm"))return er.textContent=(jb?"अर्जदाराचे":"शेतकऱ्याचे")+" नाव टाका.";
  const land=jb&&!g("land")?"0":g("land");
  if(!(jb&&!(+en(land)>0))&&!g("fid")&&!g("gat"))return er.textContent="फार्मर आय.डी. किंवा गट क्रमांक यापैकी एक टाका.";
  if(!okMob(g("fm")))return er.textContent="योग्य मोबाईल नंबर टाका.";
  if(g("fam")&&!/^\d{1,2}$/.test(en(g("fam"))))return er.textContent="कुटुंबातील व्यक्तींची संख्या आकड्यात (१ ते २ अंकी) लिहा, किंवा रिकामे ठेवा.";
  if(!land)return er.textContent="एकूण जमीन (हे. आर.) टाका.";
  const adn=isSelf()?en(g("adn")).replace(/\D/g,""):"";
  if(isSelf()){if(g("adn")&&adn.length!==12)return er.textContent="आधार क्रमांक १२ अंकी टाका, किंवा रिकामे ठेवा.";
   const bad=inc.slice(readMode()===1?2:0).find(r=>!/^\d+$/.test(r.amt));if(bad)return er.textContent=`सन ${bad.y} चे उत्पन्न आकड्यात टाका.`}
  if(jb){const e2=jobErr(jb);if(e2)return er.textContent=e2;jb.irr=+en(land)>0?g("jirr"):""}
  if(!inc[2].amt)return er.textContent=`सन ${inc[2].y} चे उत्पन्न टाका.`;
  if(!jb&&minOn()){const k=inc.findIndex((r,i)=>(i===2||readMode()===3)&&!(+String(r.amt).replace(/,/g,"")>=minOf(i)));
   if(k>=0){document.getElementById("i"+k).scrollIntoView({block:"center",behavior:"smooth"});return er.textContent=`सन ${inc[k].y} चे उत्पन्न किमान ${rs(minOf(k))} असावे. यापेक्षा कमी उत्पन्नाचा दाखला तलाठी कार्यालयात जाऊन घ्यावा.`}}
  if(role!=="farmer"&&!isOther()&&+inc[2].amt<F.min)return er.textContent=`चालू वर्षाचे (सन ${inc[2].y}) उत्पन्न किमान ${rs(F.min)} असावे.`;
  if(!FSG){er.textContent="खातेदाराची सही किंवा अंगठा टाकल्याशिवाय अर्ज पुढे जाणार नाही. कोऱ्या कागदावर सही किंवा अंगठा करून त्याचा फोटो काढा.";const z=document.getElementById("fsgS");if(z)z.scrollIntoView({block:"center",behavior:"smooth"});return}
  /* आधार व रेशन कार्ड — प्रत्येकाची किमान एक बाजू / PDF असल्याशिवाय शेतकऱ्याचा अर्ज जात नाही */
  if(role==="farmer"&&!isSelf()&&$("fdocs")&&window.FDOCS){const has=i=>FD[i]&&FD[i].items&&FD[i].items.length,stop=t=>{er.textContent=t;$("fdocs").scrollIntoView({block:"center",behavior:"smooth"})};
   if(isJob()&&(has(0)||has(1))&&![4,5,6].some(has))return stop("आयकर विवरण पत्र, फॉर्म नं. १६ किंवा बँकेचे वार्षिक प्रमाणपत्र — यापैकी एक अपलोड करा.");
   const g=[...new Set(FDOCS.slice(0,isJob()?2:4).map(x=>x.g))].filter(n=>!FDOCS.some((x,i)=>x.g===n&&FD[i]&&FD[i].items&&FD[i].items.length));
   if(g.length){er.textContent=g.join(" व ")+" अपलोड केल्याशिवाय अर्ज करता येणार नाही.";$("fdocs").scrollIntoView({block:"center",behavior:"smooth"});return}}
  if(!document.getElementById("dec").checked)return er.textContent="स्वयंघोषणेवर खूण करा.";
  /* स्वयंघोषणापत्र : तलाठ्याकडे अर्ज / नोटिफिकेशन जात नाही — पत्र लगेच तयार */
  if(isSelf()){const a={self:1,no:"SD"+Date.now(),v:vil,saja:{saja:"",ta:norm(FLOC.ta),ji:norm(FLOC.ji)},nm:g("nm"),fid:g("fid"),gat:g("gat"),adn,rc:g("rc"),rct:g("rct"),fm:en(g("fm")),fam:g("fam"),land:g("land"),inc,mode:readMode(),by:sess.farmer,ad:stamp(),sg:FSG,ph:FPH};
   const ok=sdSet(sdAll().concat(a));view={k:"sd",a,fresh:1,mem:!ok};render();scrollTo(0,0);return}
  if(!fbOn())return er.textContent="सर्व्हरशी जोडणी नाही — इंटरनेट तपासा व पुन्हा लॉग इन करा.";
  const rec={v:vil,...(()=>{const t=role==="farmer"?FLOC:(myTS()||{});return t.ji&&t.ta?{ji:norm(t.ji),ta:norm(t.ta)}:{}})(),nm:g("nm"),fid:g("fid"),gat:g("gat"),rc:g("rc"),rct:g("rct"),fm:en(g("fm")),fam:g("fam"),land,inc,mode:jb?3:readMode(),rah:jb?false:readRah(),by:role==="farmer"?sess.farmer:en(g("fm")),st:"p",ad:stamp(),sg:FSG,ay:jawakYear()};rec.mob=rec.by;
  if(jb){jb.docs=[[0,1],[4],[5],[6],[7]].filter(L=>L.some(i=>FD[i]&&FD[i].items&&FD[i].items.length)).map(L=>L[0]===0?"आधार कार्ड":FDOCS[L[0]].t);rec.jb=jb;rec.age=jb.age}
  const B=document.querySelector("#fApp > button.btn.g"),bt=B.textContent,oth=isOther();B.disabled=true;er.textContent="";
  (async()=>{try{let f4="";
   if(role==="farmer"){const im=[0,1].flatMap(k=>FD[k]&&FD[k].items?FD[k].items.filter(x=>x.jpg).map(x=>x.jpg):[]);
    if(im.length){B.textContent="आधार क्रमांक वाचत आहे… (३०–४० सेकंद)";const ad=await aadhaarRead(im);if(ad){rec.aadhaar4=ad.slice(-4);f4=ad.slice(0,4)}}}
   if(oth){const d=new Date(),p2=x=>String(x).padStart(2,"0");Object.assign(rec,{st:"d",...nextJawak(),exp:expExp(),other:true,saja:{...saja},sign:SG.img||"",useSign:false,cert:0,dt:mr(`${p2(d.getDate())}/${p2(d.getMonth()+1)}/${d.getFullYear()}`)})}
   B.textContent="अर्ज पाठवत आहे…";const r=await FB.createApp(rec);/* नोटिफिकेशन आता Firebase Cloud Function (newApp) आपोआप पाठवते */
   const L=window.flatDocs?flatDocs(FD):[];let dOk=true;
   if(L.length){B.textContent="कागदपत्रे पाठवत आहे…";dOk=await FB.addDocs(r.id,rec.mob,r.no,L.map(x=>({i:x.i,m:x.m||0,img:x.jpg||"",pdf:x.pdf?b64ab(x.pdf):""})))}
   if(f4){try{await FB.setPinKey(rec.mob,f4)}catch(x){}}
   if(oth){view={k:"see",a:apps.find(y=>y._id===r.id)||{...rec,_id:r.id,no:r.no,an:r.an}};render();return}
   if(jb)JLAST={...rec,no:r.no};
   if(role==="farmer"){const noT=await tlNone(rec.ji,rec.ta,rec.v);window._dirty=0;view={k:"done",no:r.no,a4:rec.aadhaar4||"",dOk,jb:!!jb,noT,v:rec.v,ta:rec.ta||""};render();scrollTo(0,0);return}
   render();document.getElementById("msg").innerHTML=`<div class="ok">अर्ज क्रमांक <b>${esc(r.no)}</b> नोंदवला. तलाठी भाऊसाहेबांच्या पडताळणीनंतर दाखला येथेच मिळेल.${rec.aadhaar4?`<br>आधार क्रमांक : XXXX-XXXX-${esc(rec.aadhaar4)}`:""}${dOk?"":"<br><b>काही कागदपत्रे सर्व्हरवर पोहोचली नाहीत — ती तलाठी कार्यालयात प्रत्यक्ष द्या.</b>"}</div>`}
  catch(x){console.error(x);B.disabled=false;B.textContent=bt;er.textContent="अर्ज सर्व्हरवर पोहोचला नाही — "+fbErr(x&&x.code||"net")}})()};
}
function bindVer(a){
 document.getElementById("back").onclick=()=>{view=null;render()};
 {const $=id=>document.getElementById(id),rp=$("vRetP"),dp=$("vDelP");
  $("vRet").onclick=()=>{dp.hidden=true;rp.hidden=false;$("vRetW").focus();rp.scrollIntoView({block:"center"})};
  $("vRetNo").onclick=()=>{rp.hidden=true};
  $("vRetOk").onclick=()=>{const w=$("vRetW").value.trim();if(!w){$("vRetE").textContent="माघारी पाठवण्याचे कारण लिहा.";return}
   const d=new Date(),p=x=>String(x).padStart(2,"0");Object.assign(a,{st:"r",rr:w,rd:mr(`${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()}`)});save();view=null;render();
   setTimeout(()=>{const m=document.getElementById("msg");if(m)m.innerHTML=`<div class="ok">↩ अर्ज क्र. ${esc(a.no)} (${esc(a.nm)}) शेतकऱ्याकडे माघारी पाठवला.</div>`},0)};
  $("vDel").onclick=()=>{rp.hidden=true;dp.hidden=false;dp.scrollIntoView({block:"center"})};
  $("vDelNo").onclick=()=>{dp.hidden=true};
  $("vDelOk").onclick=async()=>{const b=$("vDelOk");b.disabled=true;b.textContent="डिलीट होत आहे…";
   try{if(a._id&&fbOn()&&FB.delApp){PURGED.add(a._id);await FB.delApp(a._id,Date.now()-1000)}}
   catch(e){PURGED.delete(a._id);b.disabled=false;b.textContent="होय, कायमचा डिलीट करा";$("vDelE").textContent="अर्ज सर्व्हरवरून डिलीट झाला नाही: "+fbErr(e&&e.code||"net");return}
   const i=apps.indexOf(a);if(i>=0)apps.splice(i,1);if(a._id)delete SYNC[a._id];if(!a._id)save();view=null;render();
   setTimeout(()=>{const m=document.getElementById("msg");if(m)m.innerHTML=`<div class="ok">🗑 अर्ज क्र. ${esc(a.no)} (${esc(a.nm)}) डिलीट केला.</div>`},0)};}
 bindDpdf(a);
 document.getElementById("fVer").onsubmit=e=>{e.preventDefault();
  const jb=a.jb?jobRead(a.nm):null,inc=jb?jobIncOf(jb,a.inc.map(r=>r.y)):readInc(),fam=document.getElementById("fam").value.trim(),land=document.getElementById("land").value.trim();
  /* कुटुंबातील व्यक्ती ऐच्छिक — नसल्यास दाखल्यात कंसातील मोकळी जागा राहते */
  if(!inc[2].amt){document.getElementById("vErr").textContent="चालू वर्षाचे उत्पन्न आवश्यक आहे.";return}
  if(jb){const e2=jobErr(jb);if(e2){document.getElementById("vErr").textContent=e2;return}jb.irr=a.jb.irr||"";jb.docs=a.jb.docs||[]}
  const ovr=ovrOn(),decl=+en(String(a.inc&&a.inc[2]&&a.inc[2].amt||""))||0;if(!jb&&!ovr&&+inc[2].amt<F.min&&+inc[2].amt!==decl){document.getElementById("vErr").textContent=`चालू वर्षाचे उत्पन्न किमान ${rs(F.min)} असावे.`;return}
  const d=new Date(),p=x=>String(x).padStart(2,"0");
  if(!a.d0)a.d0=JSON.parse(JSON.stringify({inc:a.inc||[],fam:a.fam||"",land:a.land||"",mode:a.mode||1,fid:a.fid||"",gat:a.gat||"",sg:a.sg||"",...(a.jb?{jb:a.jb}:{})}));
  const chg=jb?[...Array(30).keys()].some(i=>(+en(String(a.d0.jb.x[i]||""))||0)!==(+jb.x[i]||0)):incDiff(a.d0.inc,inc,readMode());
  Object.assign(a,{ovr:ovr,st:"d",...nextJawak(),exp:expExp(),sign:SG.img||"",useSign:false,cert:0,inc,fam,land,...(jb?{jb,age:jb.age}:{}),mode:jb?3:readMode(),rah:jb?false:readRah(),fid:document.getElementById("vfid").value.trim(),gat:document.getElementById("vgat").value.trim(),saja:{...saja},dt:mr(`${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()}`)});if(chg)askSign(a);save();view={k:"see",a};render()};
}
document.querySelectorAll(".tab[data-r]").forEach(t=>t.onclick=()=>{if(t.dataset.r==="farmer"){if(role==="farmer"&&!view)return;if(role!=="farmer")fmode=""}role=t.dataset.r;view=null;otp=null;otpMob="";render()});

const PAGES=["home","income","tahsil","about","contact","satbara","ferfar","idcard","suvidha","sahitya","bhakti","ncl","rahiwasi","panchname","admin","talathi","master","mycerts","bazar","mitalathi","vatap","dainandini","chat","mandal","login"];
/* ===== नमुना अर्ज: नॉन क्रीमी लेयर व रहिवासी दाखला ===== */
{const Y=years(),S=()=>saja,LOC=()=>`ता. ${esc(S().ta)}, जि. ${esc(S().ji)}`;
 const today=()=>{const d=new Date(),p=x=>String(x).padStart(2,"0");return mr(`${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()}`)};
 const B="border:1px solid #333;padding:.3em .45em;vertical-align:middle",TH=B+";background:#f3f3f3;font-weight:700;text-align:center",C=B+";text-align:center";
 const sh=d=>d.g==="f"?"श्रीमती":"श्री.",kr=d=>d.g==="f"?"करते":"करतो";
 const P=t=>`<p style="text-align:justify;margin:0 0 .6em">${t}</p>`;
 const head=(t,to,d)=>`<p style="text-align:center;margin:0 0 .5em"><b style="font-size:1.35em">${t}</b></p>
  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1em"><div><p style="margin:0">प्रति,</p><p style="margin:0 0 0 1.5em">${to}</p></div>
  ${phBox(d)}</div>`;
 const subj=t=>`<p style="margin:.6em 0"><b>विषय :</b> ${t}</p><p style="margin:0 0 .4em">महोदय,</p>`;
 const att=a=>`<p style="margin:0"><b>सोबत जोडलेली कागदपत्रे :</b></p><p style="margin:0 0 .6em 1.5em">${a.map((x,i)=>`${mr(i+1)}. ${x}`).join("<br>")}</p>`;
 const decl=t=>`<p style="text-align:center;margin:.4em 0 .3em"><b style="font-size:1.15em">स्वयंघोषणापत्र</b></p>`+P(t);
 const sig=d=>`<table style="width:100%;margin-top:auto;padding-top:1.2em;border:0;border-collapse:collapse"><tr><td style="border:0;vertical-align:bottom;padding:0">ठिकाण :- ${esc(d.v)}<br>दिनांक :- ${esc(d.dt)}${d.mob?`<br>मोबाईल :- ${esc(mr(d.mob))}`:""}</td><td style="border:0;text-align:center;vertical-align:bottom;padding:0;width:45%">${sgImg(d)}(अर्जदाराची सही)<br><b>${esc(d.nm)}</b></td></tr></table>`;
 const FALSE="वरील अर्जातील माहिती माझ्या माहितीप्रमाणे खरी व बरोबर आहे. ती खोटी आढळल्यास कायद्यानुसार होणाऱ्या कारवाईस मी पात्र राहीन व दिलेले प्रमाणपत्र रद्द होण्यास माझी हरकत राहणार नाही.";
 const L=(lab,inner)=>`<div><label>${lab}</label>${inner}</div>`;
 const CFG={
  ncl:{title:"नॉन क्रीमी लेयर दाखल्यासाठी अर्ज",file:"नॉन_क्रीमी_लेयर_अर्ज",
   intro:"माहिती भरून नॉन क्रीमी लेयर दाखल्यासाठी अर्ज व स्वयंघोषणापत्र तयार करा. PDF डाऊनलोड करून सही करा व कागदपत्रांसह द्या.",
   docs:["जात प्रमाणपत्र","तहसीलदारांचा मागील ३ वर्षांचा उत्पन्नाचा दाखला","रहिवासी दाखला किंवा आधार कार्ड","शाळा सोडल्याचा दाखला किंवा बोनाफाईड सर्टिफिकेट","आधार कार्ड","रेशन कार्ड",{t:"७/१२ किंवा ८-अ उतारा <small>(उपलब्ध नसल्यास आम्ही डाउनलोड करून अपलोड करू)</small>",opt:1},"पासपोर्ट आकाराचा फोटो"],
   purph:"उदा. शैक्षणिक प्रवेश / नोकरी",
   fields:()=>`<div class="row">${L("वडिलांचे / पालकाचे नाव",'<input name="pa">')}${L("पालकांचा व्यवसाय",'<input name="pocc" value="शेती">')}</div>
    <div class="row">${L("जात",'<input name="jat" placeholder="उदा. माळी">')}${L("प्रवर्ग",'<select name="prv"><option>इतर मागास वर्ग (ओबीसी)</option><option>विमुक्त जाती (अ)</option><option>भटक्या जमाती (ब)</option><option>भटक्या जमाती (क)</option><option>भटक्या जमाती (ड)</option><option>विशेष मागास प्रवर्ग</option><option>सामाजिक व शैक्षणिक मागास वर्ग (एसईबीसी)</option></select>')}</div>
    <div class="row">${L("जात प्रमाणपत्र क्र. <small>(असल्यास)</small>",'<input name="jno">')}${L("कुटुंबातील व्यक्ती",'<input name="fam" inputmode="numeric">')}</div>
    <div class="row">${L("अर्ज कोणाला",'<select name="to"><option value="s">मा. उपविभागीय अधिकारी साहेब</option><option value="t">मा. तहसीलदार साहेब</option></select>')}${L("कार्यालयाचे ठिकाण",`<input name="ofc" value="${esc(S().ta)}">`)}</div>
    ${Y.map((y,i)=>`<div class="row">${L(`सन ${y} — कुटुंबाचे उत्पन्न ₹`,`<input name="i${i}" inputmode="numeric">`)}${L("अक्षरी",`<p data-w="i${i}" style="margin:12px 0 0;font-size:15px;color:var(--mute)"></p>`)}</div>`).join("")}
    <label>उत्पन्नाचा स्रोत</label><input name="src" value="शेती">`,
   req:[["pa","वडिलांचे / पालकाचे नाव टाका."],["jat","जात लिहा."],["fam","कुटुंबातील व्यक्तींची संख्या टाका."],["i0","तिन्ही वर्षांचे उत्पन्न टाका."],["i1","तिन्ही वर्षांचे उत्पन्न टाका."],["i2","तिन्ही वर्षांचे उत्पन्न टाका."]],
   body:d=>{const st=S(),to=d.to==="t"?`मा. तहसीलदार साहेब,<br>तहसील कार्यालय, ${esc(d.ofc||st.ta)},<br>जि. ${esc(st.ji)}`:`मा. उपविभागीय अधिकारी साहेब,<br>${esc(d.ofc||st.ta)},<br>जि. ${esc(st.ji)}`;
    return head("नॉन क्रीमी लेयर प्रमाणपत्र मिळणेबाबत अर्ज",to,d)+subj("उन्नत व प्रगत गटात (क्रीमी लेयर) मोडत नसल्याबाबतचे प्रमाणपत्र मिळणेबाबत.")+
     P(`मी खाली सही करणार ${sh(d)} <b>${esc(d.nm)}</b>, वय <b>${esc(mr(d.age))}</b> वर्षे, व्यवसाय <b>${esc(d.occ)}</b>, राहणार मौजे <b>${esc(d.v)}</b>, ${LOC()} विनंतीपूर्वक अर्ज ${kr(d)} की, मी <b>${esc(d.jat)}</b> ${d.g==="f"?"जातीची":"जातीचा"} असून ही जात <b>${esc(d.prv)}</b> या प्रवर्गात मोडते.${d.jno?` माझे जात प्रमाणपत्र क्र. <b>${esc(d.jno)}</b> आहे.`:""} मला <b>${esc(d.pur)}</b> या कामासाठी नॉन क्रीमी लेयर प्रमाणपत्र आवश्यक आहे.`)+
     P(`माझे वडील / पालक <b>${esc(d.pa)}</b> यांचा व्यवसाय <b>${esc(d.pocc||"शेती")}</b> असून कुटुंबात <b>${esc(mr(d.fam))}</b> व्यक्ती आहेत. कुटुंबाचे मागील तीन आर्थिक वर्षांचे सर्व मार्गांनी मिळून उत्पन्न खालीलप्रमाणे आहे.`)+
     `<table style="width:100%;border-collapse:collapse;margin:.2em auto .7em;font-size:.95em;line-height:1.4" border="1" cellpadding="4"><tr><th style="${TH}">सन</th><th style="${TH}">उत्पन्न रक्कम रुपये</th><th style="${TH}">अक्षरी</th><th style="${TH}">उत्पन्न स्रोत</th></tr>${Y.map((y,i)=>{const a=en(d["i"+i]);return `<tr><td style="${C};white-space:nowrap">${esc(y)}</td><td style="${C}">${esc(mr(a))}</td><td style="${C}">${a?esc(words(a)):""}</td><td style="${C}">${esc(d.src||"शेती")}</td></tr>`}).join("")}</table>`+
     P("तरी मला नॉन क्रीमी लेयर प्रमाणपत्र देण्यात यावे, ही नम्र विनंती.")+sgRight(d)+
     att(["जात प्रमाणपत्राची प्रत","तहसीलदारांचा मागील ३ वर्षांचा उत्पन्नाचा दाखला","रहिवासी दाखला किंवा आधार कार्ड","शाळा सोडल्याचा दाखला किंवा बोनाफाईड सर्टिफिकेट","आधार कार्डाची प्रत","रेशन कार्डाची प्रत","७/१२ किंवा ८-अ उतारा (उपलब्ध असल्यास)"])+
     decl(`मी ${sh(d)} <b>${esc(d.nm)}</b>${d.mob?`, मोबाईल क्रमांक <b>${esc(mr(d.mob))}</b>,`:""} याद्वारे घोषित ${kr(d)} की, माझे आई-वडील / पालक हे शासनाने ठरवलेल्या उन्नत व प्रगत गटातील (क्रीमी लेयर) कोणत्याही संवर्गात मोडत नाहीत. ${FALSE}`)+sig(d)}},
  rahiwasi:{title:"रहिवासी दाखल्यासाठी अर्ज",file:"रहिवासी_दाखला_अर्ज",
   intro:"माहिती भरून रहिवासी दाखल्यासाठी अर्ज व स्वयंघोषणापत्र तयार करा. दाखला तहसीलदार साहेब देतात.",
   docs:["तलाठी रहिवासी अहवाल किंवा ग्रामपंचायत रहिवासी दाखला (ऐच्छिक)","रेशन कार्ड","आधार कार्ड","वीज बिल / घरपट्टी पावती","शाळा सोडल्याचा दाखला / जन्म दाखला","पासपोर्ट आकाराचा फोटो"],
   purph:"उदा. शैक्षणिक प्रवेश / नोकरी",
   fields:()=>`<div class="row">${L("किती वर्षांपासून गावात राहता",'<input name="yrs" inputmode="numeric" placeholder="उदा. निरंतर / ३०">')}${L("घर / पत्ता <small>(गल्ली, वस्ती, घर क्र.)</small>",'<input name="addr">')}</div>`,
   req:[["yrs","किती वर्षांपासून राहता ते लिहा."]],
   body:d=>{const st=S(),y=/^\d+$/.test(en(d.yrs))?`<b>${esc(mr(en(d.yrs)))}</b> वर्षांपासून`:`<b>${esc(d.yrs)}</b>`;
    return head("रहिवासी प्रमाणपत्र मिळणेबाबत अर्ज",`मा. तहसीलदार साहेब,<br>तहसील कार्यालय, ${esc(st.ta)},<br>जि. ${esc(st.ji)}`,d)+subj("रहिवासी प्रमाणपत्र मिळणेबाबत.")+
     P(`मी खाली सही करणार ${sh(d)} <b>${esc(d.nm)}</b>, वय <b>${esc(mr(d.age))}</b> वर्षे, व्यवसाय <b>${esc(d.occ)}</b> विनंतीपूर्वक अर्ज ${kr(d)} की, मी मौजे <b>${esc(d.v)}</b>, ${LOC()} येथे ${y} कायमस्वरूपी राहत आहे.${d.addr?` माझा पत्ता : <b>${esc(d.addr)}</b>, मौजे ${esc(d.v)}.`:""} मला <b>${esc(d.pur)}</b> या कामासाठी रहिवासी प्रमाणपत्र आवश्यक आहे.`)+
     P("तरी मला रहिवासी प्रमाणपत्र देण्यात यावे, ही नम्र विनंती.")+sgRight(d)+
     att(["तलाठी रहिवासी अहवाल किंवा ग्रामपंचायत रहिवासी दाखला (ऐच्छिक)","रेशन कार्डाची प्रत","आधार कार्डाची प्रत","वीज बिल / घरपट्टी पावती","शाळा सोडल्याचा दाखला / जन्म दाखला"])+
     decl(`मी ${sh(d)} <b>${esc(d.nm)}</b>${d.mob?`, मोबाईल क्रमांक <b>${esc(mr(d.mob))}</b>,`:""} याद्वारे घोषित ${kr(d)} की, मी मौजे ${esc(d.v)}, ${LOC()} येथे ${y} राहत आहे. ${FALSE}`)+sig(d)}}};
 const sc=w=>{if(!w)return;const a4=w.firstElementChild,s=w.clientWidth/794;a4.style.transform=`scale(${s})`;w.style.height=1123*s+"px"};
 addEventListener("resize",()=>Object.keys(CFG).forEach(k=>sc(document.getElementById("ad-"+k))));
 const page=inner=>`<div class="a4"><div class="a4in"><div class="cb" style="display:flex;flex-direction:column;flex:1;min-height:0">${inner}</div></div></div>`;
 async function pdfOf(inner,title){await loadLib("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
  await loadLib("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
  const host=document.createElement("div");host.style.cssText="position:fixed;left:-12000px;top:0";host.innerHTML=page(inner);document.body.appendChild(host);
  try{const pg=host.firstElementChild;await fitA4(pg);const c=await html2canvas(pg,{scale:2,backgroundColor:"#ffffff",logging:false,width:794,height:1123});
   const pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"});pdf.addImage(c.toDataURL("image/jpeg",0.93),"JPEG",0,0,595.28,841.89);pdf.setProperties({title});return pdf.output("blob")}finally{host.remove()}}
 function build(k){const c=CFG[k],s=document.getElementById("p-"+k);
  s.innerHTML=`<div class="band"><div class="wrap" style="max-width:820px">
  <h1 class="noprint">${c.title}</h1><p class="noprint" style="color:var(--mute);margin-top:-4px">${c.intro}</p>
  <div class="card noprint"><h4><span class="step">१</span>नमुना अर्ज भरा</h4><form novalidate id="af-${k}">
   <div class="srch" style="margin:4px 0 6px"><label style="margin-top:0">तलाठी उत्पन्नाच्या दाखल्यातील माहिती आणा</label><select data-rep></select>
    <p data-none style="margin:6px 0 0;font-size:14px" hidden>या मोबाईल / कॉम्प्युटरवर अजून तलाठी उत्पन्नाचा दाखला तयार केलेला नाही. <a href="#income">आधी तो तयार करा →</a></p>
    <div data-got></div></div>
   <label>अर्जदाराचे पूर्ण नाव</label><input name="nm" placeholder="उदा. रामेश्वर भागवत गोरे">
   <div class="row">${L("लिंग",'<select name="g"><option value="m">पुरुष</option><option value="f">स्त्री</option></select>')}${L("वय (वर्षे)",'<input name="age" inputmode="numeric">')}</div>
   <div class="row">${L("गाव (मौजे)",`<input name="v" list="dl-${k}" autocomplete="off"><datalist id="dl-${k}"></datalist>`)}${L("अर्जदाराचा व्यवसाय",'<input name="occ" value="शेती">')}</div>
   ${c.fields()}
   <label>दाखला कशासाठी हवा</label><input name="pur" placeholder="${c.purph}">
   <label>मोबाईल नंबर <small>(लॉग इन केलेला — स्वयंघोषणापत्रात छापला जातो)</small></label><input name="mob" type="tel" inputmode="numeric" maxlength="20">
   <div data-ps></div><div class="err"></div><button class="btn g" style="width:100%">नमुना अर्ज तयार करा</button></form></div>
  <div class="card noprint"><h4><span class="step">२</span>कागदपत्रे अपलोड करा</h4><div data-docs></div></div>
  <div id="ao-${k}"></div>
  </div></div>`;
  const f=document.getElementById("af-"+k),er=f.querySelector(".err");
  const PS={ph:"",sg:""},pw=f.querySelector("[data-ps]");pw.innerHTML=psHTML();bindPS(pw,PS);
  const DOCS={},dw=s.querySelector("[data-docs]");dw.innerHTML=docsHTML(c.docs.filter(x=>!/फोटो/.test(typeof x==="string"?x:x.t)));bindDocs(dw,DOCS);
  f.querySelectorAll("[data-w]").forEach(p=>{const i=f.elements[p.dataset.w];i.oninput=()=>{p.textContent=en(i.value)?words(en(i.value)):""}});
  f.querySelector("[data-rep]").onchange=e=>{const a=visApps().find(x=>x.no===e.target.value);if(!a)return;
   const set=(n,v)=>{const el=f.elements[n];if(el&&v!=null&&v!==""){el.value=v;el.dispatchEvent(new Event("input"))}};
   set("nm",a.nm);set("v",a.v);set("mob",a.fm);set("fam",a.fam);
   (a.inc||[]).forEach((r,i)=>set("i"+i,r.amt));if(a.inc&&a.inc[2])set("src",a.inc[2].src);
   f.querySelector("[data-got]").innerHTML=`<div class="ok" style="margin:8px 0 0;font-size:15px">माहिती आणली: <b>${esc(a.nm)}</b>, मौजे ${esc(a.v)}${a.fam?`, कुटुंब ${esc(mr(a.fam))} व्यक्ती`:""}${a.inc&&a.inc[2]&&a.inc[2].amt?`, उत्पन्न ${esc(rs(a.inc[2].amt))}`:""}. बाकी माहिती (वय, लिंग इ.) भरा.</div>`};
  f.onsubmit=e=>{e.preventDefault();er.textContent="";const d=Object.fromEntries([...new FormData(f)].map(([a,b])=>[a,String(b).trim()]));
   if(!d.nm)return er.textContent="अर्जदाराचे नाव टाका.";if(!d.age)return er.textContent="वय टाका.";if(!d.v)return er.textContent="गावाचे नाव टाका.";
   for(const[n,m]of c.req)if(!d[n])return er.textContent=m;
   if(!d.pur)return er.textContent="दाखला कशासाठी हवा ते लिहा.";
   if(!okMob(d.mob))return er.textContent="योग्य १० अंकी मोबाईल नंबर टाका (लॉग इन केलेला).";
   d.mob=en(d.mob);d.dt=today();d.ph=PS.ph;d.sg=PS.sg;saveMyApp(k,c.title,d);const inner=c.body(d),out=document.getElementById("ao-"+k);
   out.innerHTML=`<div class="ok noprint">नमुना अर्ज तयार आहे. PDF डाऊनलोड करा, प्रिंट काढा, फोटो चिकटवून सही करा.</div><div class="a4wrap" id="ad-${k}">${page(inner)}</div>
    <div class="noprint" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn g" type="button" data-pdf>अर्ज PDF डाऊनलोड करा</button>${inClaude?"":`<button class="btn y" type="button" data-pr>प्रिंट करा</button>`}<button class="btn o" type="button" data-ed>← माहिती बदला</button></div><div class="err noprint"></div>`;
   const w=document.getElementById("ad-"+k);sc(w);fitA4(w.firstElementChild).then(()=>sc(w));out.scrollIntoView({behavior:"smooth",block:"start"});
   const pb=out.querySelector("[data-pdf]"),oe=out.querySelector(".err.noprint:last-child");
   pb.onclick=async()=>{const t=pb.textContent;pb.disabled=true;pb.textContent="PDF तयार होत आहे…";oe.textContent="";
    try{await saveFile(await withDocs(await pdfOf(inner,c.title+" "+d.nm),DOCS),`${c.file}_${d.nm.replace(/\s+/g,"_")}.pdf`)}catch(err){oe.textContent="PDF तयार झाली नाही. इंटरनेट चालू आहे का ते तपासून पुन्हा प्रयत्न करा."}pb.disabled=false;pb.textContent=t};
   const pr=out.querySelector("[data-pr]");if(pr)pr.onclick=()=>window.print();
   out.querySelector("[data-ed]").onclick=()=>f.scrollIntoView({behavior:"smooth",block:"start"})}}
 window.gPdf=(k,d)=>pdfOf(CFG[k].body(d),CFG[k].title+" "+d.nm);
 window.buildApps=()=>Object.keys(CFG).forEach(k=>{try{build(k)}catch(e){console.error(e)}});
 window.aPrep=k=>{refreshV();const dl=document.getElementById("dl-"+k);if(dl)dl.innerHTML=VILLAGES.slice(0,-1).map(v=>`<option value="${esc(v)}">`).join("");
  const f=document.getElementById("af-"+k);if(!f)return;const sel=f.querySelector("[data-rep]"),cur=sel.value;if(f.elements.mob&&!f.elements.mob.value&&sess.farmer)f.elements.mob.value=sess.farmer;
  const VA=visApps();f.querySelector("[data-none]").hidden=VA.length>0;sel.hidden=!VA.length;f.querySelector("[data-none]").innerHTML=sess.farmer||sess.talathi?"तुमचा एकही तलाठी उत्पन्नाचा दाखला अजून नाही. <a href=\"#income\">आधी तो तयार करा →</a>":"तुमचे दाखले आणण्यासाठी आधी <a href=\"#income\">“उत्पन्नाचा दाखला” पानावर शेतकरी लॉग इन करा →</a>";
  sel.innerHTML=`<option value="">— तलाठी दाखला निवडा (नाव / अर्ज क्र.) —</option>`+VA.slice().reverse().map(a=>`<option value="${esc(a.no)}">${esc(a.nm)} — ${esc(a.v)} — ${esc(a.no)}${a.st==="d"?"":" (प्रलंबित)"}</option>`).join("");sel.value=cur};
}
/* ===== तहसीलदार उत्पन्नाचा दाखला — अर्ज व स्वयंघोषणापत्र ===== */
{const $t=id=>document.getElementById(id),Y=years();let tmode=1,tno="",tlast=null;
 const incBox=$t("tincs");
 /* अर्जदाराचा फोटो व सही — सर्व अर्जांसाठी */
 /* सही / सही-शिक्का: कागदाचा रंग, सावली, टेबल कसेही असले तरी पार्श्वभूमी पांढरी करणे व जास्तीची जागा कापणे */
 window.cleanSign=src=>{const W=src.width,H=src.height,cx=src.getContext("2d"),img=cx.getImageData(0,0,W,H),d=img.data,N=W*H,r=Math.max(6,Math.round(Math.max(W,H)/40));
  const mx=(a,h)=>{const o=new Float32Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let m=0;if(h){const s=Math.max(0,x-r),e=Math.min(W-1,x+r),b=y*W;for(let k=s;k<=e;k++){const v=a[b+k];if(v>m)m=v}}else{const s=Math.max(0,y-r),e=Math.min(H-1,y+r);for(let k=s;k<=e;k++){const v=a[k*W+x];if(v>m)m=v}}o[y*W+x]=m}return o};
  const bl=(a,h)=>{const o=new Float32Array(N);if(h){const p=new Float32Array(W+1);for(let y=0;y<H;y++){const b=y*W;for(let x=0;x<W;x++)p[x+1]=p[x]+a[b+x];for(let x=0;x<W;x++){const s=Math.max(0,x-r),e=Math.min(W-1,x+r);o[b+x]=(p[e+1]-p[s])/(e-s+1)}}}
   else{const p=new Float32Array(H+1);for(let x=0;x<W;x++){for(let y=0;y<H;y++)p[y+1]=p[y]+a[y*W+x];for(let y=0;y<H;y++){const s=Math.max(0,y-r),e=Math.min(H-1,y+r);o[y*W+x]=(p[e+1]-p[s])/(e-s+1)}}}return o};
  const bg=[0,1,2].map(c=>{const a=new Float32Array(N);for(let i=0;i<N;i++)a[i]=d[i*4+c];return bl(bl(mx(mx(a,1),0),1),0)}),B0=bg[0],B1=bg[1],B2=bg[2];
  let x0=W,x1=-1,y0=H,y1=-1;
  for(let i=0;i<N;i++){const j=i*4;let r0=d[j]/Math.max(1,B0[i]),r1=d[j+1]/Math.max(1,B1[i]),r2=d[j+2]/Math.max(1,B2[i]);if(r0>1)r0=1;if(r1>1)r1=1;if(r2>1)r2=1;
   const m=Math.min(r0,r1,r2);let a=(0.9-m)/0.3;a=a<0?0:a>1?1:a;
   d[j]=Math.round(255*(1-a)+r0*217*a);d[j+1]=Math.round(255*(1-a)+r1*217*a);d[j+2]=Math.round(255*(1-a)+r2*217*a);d[j+3]=255;
   if(a>0.5){const x=i%W,y=(i/W)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  cx.putImageData(img,0,0);if(x1<0)return src;
  const p=Math.round(r*.6);x0=Math.max(0,x0-p);y0=Math.max(0,y0-p);x1=Math.min(W-1,x1+p);y1=Math.min(H-1,y1+p);
  const o=document.createElement("canvas");o.width=x1-x0+1;o.height=y1-y0+1;const oc=o.getContext("2d");oc.fillStyle="#fff";oc.fillRect(0,0,o.width,o.height);oc.drawImage(src,x0,y0,o.width,o.height,0,0,o.width,o.height);return o};
 /* सही वाचता येण्याजोगी आहे का : नसल्यास कारण (पुन्हा फोटो काढण्यासाठी) */
 const SIGE={none:"फोटोत सही किंवा अंगठा सापडला नाही.",dark:"फोटो खूप अंधारात काढला आहे.",blur:"फोटो हलला किंवा अस्पष्ट आहे.",far:"सही खूप लांबून काढली आहे — मोबाईल सहीच्या जवळ न्या.",faint:"सही फिकट किंवा अस्पष्ट आहे — फोटो हलू देऊ नका व गडद निळ्या / काळ्या पेनने सही करा.",page:"हा सहीचा फोटो नाही — फोटोत बरेच लिखाण दिसते."};
 const sigErr=k=>({k,m:"❌ "+SIGE[k]+" पुन्हा फोटो काढा : कोऱ्या पांढऱ्या कागदावर सही करा, उजेडात मोबाईल सहीच्या जवळ धरा व स्थिर ठेवा."});
 const sigTest=c=>{/* c = कापलेली सही */const q=window.__sq||{},W=c.width,H=c.height,d=c.getContext("2d").getImageData(0,0,W,H).data,g=new Float32Array(W*H);
  for(let i=0;i<g.length;i++){const j=i*4;g[i]=Math.min(d[j],d[j+1],d[j+2])}
  const s=Float32Array.from(g).sort(),hi=s[Math.floor(s.length*.8)],lo=s[Math.floor(s.length*.01)],con=(hi-lo)/Math.max(1,hi);q.con=+con.toFixed(2);
  /* कडा किती तीक्ष्ण : मूळ फोटोतील रेषेच्या कडेची जाडी (पिक्सेल) / सहीची रुंदी */
  const gr=[];for(let y=2;y<H-2;y+=1)for(let x=2;x<W-2;x+=1){const a=Math.abs(g[y*W+x+2]-g[y*W+x-2]),b=Math.abs(g[(y+2)*W+x]-g[(y-2)*W+x]);const m=Math.max(a,b);if(m>6)gr.push(m)}
  gr.sort((a,b)=>a-b);const ed=gr.length?4*(hi-lo)/Math.max(1,gr[Math.floor(gr.length*.97)]):99;q.edge=+(ed/Math.max(W,H)*100).toFixed(2);
  let ink=0,rows=0,pr=0;const th=(hi+lo)/2;for(let y=0;y<H;y++){let n=0;for(let x=0;x<W;x++)if(g[y*W+x]<th){n++;ink++}const on=n>W*.08?1:0;if(on&&!pr)rows++;pr=on}q.ink=+(ink/(W*H)).toFixed(2);q.rows=rows;
  if(q.light<60)return"dark";if(q.w<90&&q.h<90)return"far";if(con<.42)return"faint";if(q.edge>4)return"blur";if(rows>=8&&q.page>.2&&q.ink<.4)return"page";return""};
 window.sigCheck=im=>{let r=findSign(im);const q=window.__sq||{};if(q.light<60)return{k:"dark"};
  if(!r&&q.page>.8){/* सहीने जवळजवळ पूर्ण फोटो भरला आहे (जवळून काढलेला) */const IW=im.naturalWidth||im.width,IH=im.naturalHeight||im.height,z=Math.min(1,1200/Math.max(IW,IH));r=document.createElement("canvas");r.width=Math.round(IW*z);r.height=Math.round(IH*z);const x=r.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,r.width,r.height);x.drawImage(im,0,0,r.width,r.height)}
  if(!r)return{k:"none"};const k=sigTest(r);return k?{k}:{c:r}};
 /* आधी जतन झालेली सही तपासणे : bad = वाचता येत नाही; cut = संपूर्ण पानातून फक्त सही कापता येते */
 window.sigOld=u=>new Promise(ok=>{const im=new Image();im.onerror=()=>ok({bad:1});im.onload=()=>{try{const r=sigCheck(im),q=window.__sq||{};const tiny=q.page!==undefined&&q.page<.3&&(q.w<im.width*.6);
   if(r.k)return ok({bad:1,k:r.k==="far"&&q.w>=45?"far":r.k,cut:r.k==="far"&&q.w>=45?fitSign(cleanSign(findSign(im)),20*1024):""});ok(tiny?{bad:1,k:"far",cut:fitSign(cleanSign(r.c),20*1024)}:{bad:0})}catch(e){ok({bad:0})}};im.src=u});
 const procImg=(file,k)=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const W=Math.min(k==="ph"?360:600,im.width),H=Math.round(im.height*W/im.width),cv=document.createElement("canvas");cv.width=W;cv.height=H;const cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,W,H);cx.drawImage(im,0,0,W,H);URL.revokeObjectURL(u);
  if(k==="sg"){let r;try{r=sigCheck(im)}catch(e){console.warn("sign",e);r={c:cv}}if(r.k)return no(sigErr(r.k));ok(fitSign(cleanSign(r.c),20*1024))}else ok(fitJpg(cv,360,50*1024))};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u});
 window.procImg=procImg;
 /* सही शोधणे : शेतकरी संपूर्ण पानाचा फोटो काढतो, सही त्यात छोटी असते.
    १) फोटो छोटा करून कागदाचा प्रकाश (सावली धरून) काढला जातो व शाईचे ठिपके शोधले जातात
    २) कडेच्या सावल्या / पानाच्या कडा सोडून, जवळजवळचे शाईचे ठिपके एकत्र करून सर्वात मोठा "शाईचा गट" = सही
    ३) तोच भाग मूळ (पूर्ण दर्जाच्या) फोटोतून कापला जातो — त्यामुळे सही मोठी व स्पष्ट दिसते */
 window.findSign=im=>{const IW=im.naturalWidth||im.width,IH=im.naturalHeight||im.height;if(!IW||!IH)return null;
  const W=Math.min(800,IW),H=Math.round(IH*W/IW),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);x.drawImage(im,0,0,W,H);
  const info=window.__sq={};const d=x.getImageData(0,0,W,H).data,N=W*H,g=new Float32Array(N);for(let i=0;i<N;i++){const j=i*4;g[i]=Math.min(d[j],d[j+1],d[j+2])*.6+(d[j]+d[j+1]+d[j+2])/3*.4}
  /* कागदाचा स्थानिक प्रकाश : मोठ्या चौकटीची सरासरी (integral image) */
  const S=new Float64Array((W+1)*(H+1));for(let y=0;y<H;y++){let r=0;for(let xx=0;xx<W;xx++){r+=g[y*W+xx];S[(y+1)*(W+1)+xx+1]=S[y*(W+1)+xx+1]+r}}
  const R=Math.max(8,Math.round(Math.max(W,H)/25)),bgAt=(xx,y)=>{const x0=Math.max(0,xx-R),x1=Math.min(W,xx+R+1),y0=Math.max(0,y-R),y1=Math.min(H,y+R+1);return(S[y1*(W+1)+x1]-S[y0*(W+1)+x1]-S[y1*(W+1)+x0]+S[y0*(W+1)+x0])/((x1-x0)*(y1-y0))};
  /* कागद शोधणे : उजळ चौकटींचा सर्वात मोठा गट = कागद; टेबल, हात, कडा यातील "शाई" मोजायची नाही */
  const pb=Math.max(8,Math.round(W/50)),PW=Math.ceil(W/pb),PH=Math.ceil(H/pb),br=new Float32Array(PW*PH);
  for(let y=0;y<PH;y++)for(let q=0;q<PW;q++){let m=0;for(let yy=y*pb;yy<Math.min(H,(y+1)*pb);yy+=2)for(let xx=q*pb;xx<Math.min(W,(q+1)*pb);xx+=2){const v=g[yy*W+xx];if(v>m)m=v}br[y*PW+q]=m}
  const bs=Float32Array.from(br).sort(),top=bs[Math.floor(bs.length*.9)]||1;info.light=top;
  const grow=lim=>{const L=new Int32Array(PW*PH).fill(-1);let best=null,id=0;for(let i=0;i<br.length;i++){if(L[i]>=0||br[i]<lim)continue;const st=[i];L[i]=id;let n=0;while(st.length){const k=st.pop(),q=k%PW,y=(k/PW)|0;n++;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=q+dx,b=y+dy;if(a<0||b<0||a>=PW||b>=PH)continue;const m=b*PW+a;if(L[m]<0&&br[m]>=lim&&Math.abs(br[m]-br[k])<top*.16){L[m]=id;st.push(m)}}}if(!best||n>best.n)best={n,id};id++}return best&&{L,...best}};
  const G=grow(top*.4),onP=new Uint8Array(PW*PH);
  if(G&&G.n>PW*PH*.1){/* आतील छिद्रे (सही / अंगठा) भरणे : ओळ व स्तंभ दोन्हींत कागदाच्या मध्ये असल्यास */
   const rx=Array.from({length:PH},()=>[PW,-1]),cy=Array.from({length:PW},()=>[PH,-1]);
   for(let i=0;i<G.L.length;i++)if(G.L[i]===G.id){const q=i%PW,y=(i/PW)|0;rx[y][0]=Math.min(rx[y][0],q);rx[y][1]=Math.max(rx[y][1],q);cy[q][0]=Math.min(cy[q][0],y);cy[q][1]=Math.max(cy[q][1],y)}
   const isP=(q,y)=>q>=0&&y>=0&&q<PW&&y<PH?q>=rx[y][0]&&q<=rx[y][1]&&y>=cy[q][0]&&y<=cy[q][1]:true;
   for(let y=0;y<PH;y++)for(let q=0;q<PW;q++)onP[y*PW+q]=isP(q,y)&&isP(q-1,y)&&isP(q+1,y)&&isP(q,y-1)&&isP(q,y+1)?1:0}
  else onP.fill(1);
  const mX=Math.round(W*.035),mY=Math.round(H*.035),cs=Math.max(4,Math.round(W/110)),GW=Math.ceil(W/cs),GH=Math.ceil(H/cs),cnt=new Int32Array(GW*GH);
  for(let y=mY;y<H-mY;y++)for(let xx=mX;xx<W-mX;xx++){if(!onP[((y/pb)|0)*PW+((xx/pb)|0)])continue;const v=g[y*W+xx],b=bgAt(xx,y);if(v<b*.72&&b-v>Math.max(12,Math.min(28,top*.16)))cnt[((y/cs)|0)*GW+((xx/cs)|0)]++}
  const ink=new Uint8Array(GW*GH),th=Math.max(2,Math.round(cs*cs*.04));for(let i=0;i<cnt.length;i++)ink[i]=cnt[i]>=th?1:0;
  /* जवळचे ठिपके जोडणे (सहीतील अक्षरांमधील अंतर) */
  const gap=2,lab=new Int32Array(GW*GH).fill(-1),comps=[];
  for(let i=0;i<ink.length;i++){if(!ink[i]||lab[i]>=0)continue;const st=[i];lab[i]=comps.length;const C={x0:GW,x1:-1,y0:GH,y1:-1,sum:0,cells:0};
   while(st.length){const k=st.pop(),cx=k%GW,cy=(k/GW)|0;C.sum+=cnt[k];C.cells++;if(cx<C.x0)C.x0=cx;if(cx>C.x1)C.x1=cx;if(cy<C.y0)C.y0=cy;if(cy>C.y1)C.y1=cy;
    for(let dy=-gap;dy<=gap;dy++)for(let dx=-gap;dx<=gap;dx++){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const n=ny*GW+nx;if(ink[n]&&lab[n]<0){lab[n]=comps.length;st.push(n)}}}
   comps.push(C)}
  /* पानाची चौकट : शाई फक्त कडेला, मध्ये काहीच नाही */
  const mid=C=>{const id=comps.indexOf(C),qx=(C.x1-C.x0)/5,qy=(C.y1-C.y0)/5;let n=0;for(let y=Math.ceil(C.y0+qy);y<=C.y1-qy;y++)for(let q=Math.ceil(C.x0+qx);q<=C.x1-qx;q++)if(lab[y*GW+q]===id)n++;return n/Math.max(1,C.cells)};
  /* आडव्या रेषा (वहीच्या ओळी) / पानाच्या कडा वगळणे; सर्वात जास्त शाई असलेला गट निवडणे */
  const ok=comps.filter(C=>{const w=C.x1-C.x0+1,h=C.y1-C.y0+1;if(C.cells<3)return false;if(w>GW*.85&&h<GH*.06)return false;if(h>GH*.85&&w<GW*.06)return false;if(w>GW*.7&&h>GH*.6&&mid(C)<.04)return false;return true}).sort((a,b)=>b.sum-a.sum);
  if(!ok.length)return null;let B=ok[0];
  /* सहीचे तुकडे (उदा. आडनाव वेगळे) जवळ असल्यास तेही घेणे */
  const near=C=>C!==B&&C.sum>=B.sum*.15&&C.x0<=B.x1+8&&C.x1>=B.x0-8&&C.y0<=B.y1+5&&C.y1>=B.y0-5;let grew=true;B={...B};
  while(grew){grew=false;for(const C of ok)if(!C._in&&near(C)){C._in=1;B.x0=Math.min(B.x0,C.x0);B.x1=Math.max(B.x1,C.x1);B.y0=Math.min(B.y0,C.y0);B.y1=Math.max(B.y1,C.y1);B.sum+=C.sum;grew=true}}
  const f=IW/W;let x0=B.x0*cs*f,y0=B.y0*cs*f,x1=(B.x1+1)*cs*f,y1=(B.y1+1)*cs*f;const pw=(x1-x0)*.08+8*f,ph=(y1-y0)*.15+8*f;
  x0=Math.max(0,x0-pw);y0=Math.max(0,y0-ph);x1=Math.min(IW,x1+pw);y1=Math.min(IH,y1+ph);const cw=x1-x0,chh=y1-y0;
  info.page=cw*chh/(IW*IH);info.w=Math.round((B.x1-B.x0+1)*cs*f);info.h=Math.round((B.y1-B.y0+1)*cs*f);
  if(cw*chh>IW*IH*.8)return null;/* जवळजवळ संपूर्ण पान — सही वेगळी सापडली नाही */
  const sc=Math.min(1200/Math.max(cw,chh),Math.max(1,500/Math.max(cw,chh))),o=document.createElement("canvas");o.width=Math.max(1,Math.round(cw*sc));o.height=Math.max(1,Math.round(chh*sc));
  const ox=o.getContext("2d");ox.imageSmoothingQuality="high";ox.fillStyle="#fff";ox.fillRect(0,0,o.width,o.height);ox.drawImage(im,x0,y0,cw,chh,0,0,o.width,o.height);return o};
 window.psHTML=()=>`<div class="card" style="margin:18px 0 6px"><h4 style="margin:0 0 4px">अर्जदाराचा फोटो व सही / अंगठा</h4><p style="font-size:14px;color:var(--mute);margin:0 0 6px">पासपोर्ट फोटो व कोऱ्या कागदावर केलेली सही किंवा अंगठा — दोन्ही अर्ज व स्वयंघोषणापत्रावर आपोआप छापले जातील. सही / अंगठ्याच्या फोटोची पार्श्वभूमी आपोआप पांढरी केली जाते.</p>
  <div class="row"><div><label>पासपोर्ट आकाराचा फोटो</label><div class="pick"><label class="btn o sm"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="margin-right:4px"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>कॅमेरा (सेल्फी)<input type="file" accept="image/*" capture="user" data-k="ph" hidden></label><span class="or2">किंवा</span><label class="btn o sm">अपलोड करा<input type="file" accept="image/*" data-k="ph" hidden></label></div><div class="note" style="margin:8px 0 0;font-size:14px;padding:8px 10px">📸 <b>पासपोर्ट आकाराचा फोटो नसल्यास :</b> साध्या (पांढऱ्या किंवा फिक्या रंगाच्या) भिंतीसमोर उभे राहा, चेहरा सरळ कॅमेऱ्याकडे ठेवा, चांगल्या उजेडात <b>“कॅमेरा (सेल्फी)”</b> दाबून सेल्फी घ्या. टोपी / गॉगल काढा; डोके व खांदे फोटोत येतील असे ठेवा.</div><div class="signbox" style="min-height:120px;margin-top:8px" data-pv="ph"><span style="color:#888">फोटो अपलोड केलेला नाही</span></div></div>
  <div><label>कोऱ्या कागदावरील सही किंवा अंगठा</label><div class="pick"><label class="btn o sm"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="margin-right:4px"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>कॅमेरा<input type="file" accept="image/*" capture="environment" data-k="sg" hidden></label><span class="or2">किंवा</span><label class="btn o sm">अपलोड करा<input type="file" accept="image/*" data-k="sg" hidden></label></div><div class="signbox" style="min-height:120px;margin-top:8px" data-pv="sg"><span style="color:#888">सही / अंगठा अपलोड केलेला नाही</span></div></div></div></div>`;
 /* एकाच फोटोतून वरचा पासपोर्ट फोटो व खालची सही वेगळी करणे */
 const splitPS=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onerror=()=>{URL.revokeObjectURL(u);no()};
  im.onload=()=>{URL.revokeObjectURL(u);try{const W=Math.min(900,im.width),H=Math.round(im.height*W/im.width),cv=document.createElement("canvas");cv.width=W;cv.height=H;const cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,W,H);cx.drawImage(im,0,0,W,H);
   const D=cx.getImageData(0,0,W,H).data,mn=(x,y)=>{const i=(y*W+x)*4;return Math.min(D[i],D[i+1],D[i+2])};
   const rf=[];for(let y=0;y<H;y++){let c=0;for(let x=0;x<W;x+=2)if(mn(x,y)<200)c++;rf.push(c/(W/2))}
   let best=[0,-1],s=-1,last=-1;for(let y=0;y<H;y++){if(rf[y]>0.2){if(s<0)s=y;last=y}else if(s>=0&&y-last>4){if(last-s>best[1]-best[0])best=[s,last];s=-1}}
   if(s>=0&&last-s>best[1]-best[0])best=[s,last];const[y0,y1]=best;if(y1-y0<H*0.12)return no();
   let x0=W,x1=-1;const n=Math.floor((y1-y0)/2)+1;for(let x=0;x<W;x++){let c=0;for(let y=y0;y<=y1;y+=2)if(mn(x,y)<200)c++;if(c/n>0.3){if(x<x0)x0=x;x1=x}}
   if(x1-x0<W*0.08)return no();
   const pw=Math.min(360,x1-x0+1),ph=Math.round((y1-y0+1)*pw/(x1-x0+1)),pc=document.createElement("canvas");pc.width=pw;pc.height=ph;pc.getContext("2d").drawImage(cv,x0,y0,x1-x0+1,y1-y0+1,0,0,pw,ph);
   const e=Math.round(W*.03),ys=Math.min(H-1,y1+Math.round(H*.02));let sx0=W,sx1=-1,sy0=H,sy1=-1;
   for(let y=ys;y<H-e;y++)for(let x=e;x<W-e;x++)if(mn(x,y)<150){if(x<sx0)sx0=x;if(x>sx1)sx1=x;if(y<sy0)sy0=y;if(y>sy1)sy1=y}
   if(sx1<0||sx1-sx0<W*.05)return no();
   const p=10;sx0=Math.max(0,sx0-p);sy0=Math.max(0,sy0-p);sx1=Math.min(W-1,sx1+p);sy1=Math.min(H-1,sy1+p);
   const sw=sx1-sx0+1,shh=sy1-sy0+1,sc=document.createElement("canvas");sc.width=sw;sc.height=shh;const scx=sc.getContext("2d");scx.drawImage(cv,sx0,sy0,sw,shh,0,0,sw,shh);
   ok({ph:fitJpg(pc,360,50*1024),sg:fitSign(cleanSign(sc),20*1024)})}catch(err){no()}};im.src=u});
 window.bindPS=(root,st)=>root.querySelectorAll("input[type=file]").forEach(inp=>inp.onchange=async()=>{const k=inp.dataset.k,file=inp.files[0];if(!file)return;
  const pv=n=>root.querySelector(`[data-pv="${n}"]`),busy=n=>{pv(n).innerHTML='<span style="color:#888">प्रक्रिया करत आहे…</span>'},
   show=n=>{pv(n).innerHTML=okImg(st[n])?`<img src="${st[n]}" alt="">`:`<span style="color:#888">${n==="ph"?"फोटो अपलोड केलेला नाही":"सही / अंगठा अपलोड केलेला नाही"}</span>`},msg=root.querySelector("[data-psm]");
  if(msg){msg.textContent="";msg.style.color="var(--g)"}
  if(k==="both"){busy("ph");busy("sg");
   try{const r=await splitPS(file);if(!okImg(r.ph)||!okImg(r.sg))throw 0;st.ph=r.ph;st.sg=r.sg;show("ph");show("sg");if(msg)msg.textContent="फोटो व सही वेगळे केले — खाली तपासा. चुकीचे कापले गेले असल्यास दोन्ही वेगवेगळे अपलोड करा."}
   catch(e){show("ph");show("sg");if(msg){msg.style.color="var(--r)";msg.textContent="फोटो व सही वेगळे करता आले नाहीत. पांढऱ्या कागदावर वर फोटो व खाली सही स्पष्ट दिसेल असा फोटो द्या, किंवा दोन्ही वेगवेगळे अपलोड करा."}}return}
  busy(k);try{const u=await procImg(file,k);if(!okImg(u))throw 0;st[k]=u;show(k)}catch(e){st[k]="";pv(k).innerHTML='<span style="color:#b00">'+esc(e&&e.m||"फोटो उघडता आला नाही — JPG किंवा PNG फोटो द्या")+'</span>'}});
 window.phBox=d=>okImg(d.ph)?`<img src="${d.ph}" alt="फोटो" style="width:6.5em;height:8em;object-fit:cover;border:1px solid #333;flex:none">`:`<div style="width:6.5em;height:8em;border:1px solid #333;display:grid;place-items:center;font-size:.8em;text-align:center;flex:none">अर्जदाराचा<br>फोटो</div>`;
 window.sgImg=d=>okImg(d.sg)?`<img src="${d.sg}" alt="सही" style="height:3.2em;max-width:12em;object-fit:contain;display:block;margin:0 auto">`:"<br><br>";
 window.sgRight=d=>`<div style="display:flex;justify-content:flex-end;margin:-.2em 0 .5em"><div style="text-align:center;min-width:12em">${sgImg(d)}<span style="font-size:.9em">(अर्जदाराची सही)</span></div></div>`;
 /* कागदपत्रे अपलोड — मूळ रंगात (पार्श्वभूमी बदलत नाही), अर्जाच्या PDF मध्ये पुढील पानांवर */
 /* फोटो १०० KB पेक्षा लहान करणे — आधी गुणवत्ता कमी, गरज पडल्यास आकार कमी (अक्षरे वाचता येतील इतका) */
 const KB100=100*1024,dBytes=u=>Math.floor((u.length-u.indexOf(",")-1)*3/4);
 window.fitJpg=(src,maxDim,lim)=>{lim=lim||KB100;let s=Math.min(1,(maxDim||1400)/Math.max(src.width,src.height));for(let t=0;t<14;t++){const cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(src.width*s));cv.height=Math.max(1,Math.round(src.height*s));const cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(src,0,0,cv.width,cv.height);
   for(const q of [.8,.7,.6,.5,.42]){const u=cv.toDataURL("image/jpeg",q);if(dBytes(u)<lim)return u}s*=.85}
  const cv=document.createElement("canvas");cv.width=Math.round(src.width*s);cv.height=Math.round(src.height*s);cv.getContext("2d").drawImage(src,0,0,cv.width,cv.height);return cv.toDataURL("image/jpeg",.4)};
 /* सही-शिक्का (पांढरी पार्श्वभूमी) : २० KB पेक्षा कमी — आधी PNG (स्वच्छ रेषा), न बसल्यास JPEG, गरज पडल्यास आकार कमी */
 window.fitSign=(src,lim)=>{lim=lim||20*1024;let s=Math.min(1,600/Math.max(src.width,src.height)),u="";for(let t=0;t<16;t++){const cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(src.width*s));cv.height=Math.max(1,Math.round(src.height*s));const cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(src,0,0,cv.width,cv.height);
   u=cv.toDataURL("image/png");if(dBytes(u)<lim)return u;for(const q of [.9,.8,.7,.6]){u=cv.toDataURL("image/jpeg",q);if(dBytes(u)<lim)return u}s*=.88}return u};
 /* फाईलमधून फोटो उघडून ठराविक KB पेक्षा लहान करणे */
 window.fileFit=(file,maxDim,lim)=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);try{ok(fitJpg(im,maxDim,lim))}catch(e){no(e)}};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u});
 const ldImg=u=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=u});
 const docImg=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);try{ok(fitJpg(im,1400))}catch(e){no(e)}};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u});
 /* दोन फोटो (पुढील + मागील बाजू) एकाखाली एक जोडून एकच फोटो — १०० KB पेक्षा कमी */
 window.joinJpg=async(a,b)=>{const[A,B]=await Promise.all([ldImg(a),ldImg(b)]);const W=Math.max(A.width,B.width),g=Math.round(W*.02),hA=Math.round(A.height*W/A.width),hB=Math.round(B.height*W/B.width);
  const cv=document.createElement("canvas");cv.width=W;cv.height=hA+g+hB;const cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,W,cv.height);cx.drawImage(A,0,0,W,hA);cx.fillStyle="#999";cx.fillRect(0,hA+g/2-1,W,2);cx.drawImage(B,0,hA+g,W,hB);return fitJpg(cv,1600)};
 /* कोणत्या ओळी एकत्र करायच्या ते ठरवणे : आधार/रेशन कार्डच्या पुढील + मागील बाजू, किंवा एकाच ओळीत नेमके २ फोटो */
 window.packDocs=async(root,st)=>{const G={};root.querySelectorAll("[data-ds]").forEach(e=>{const g=e.dataset.g;if(g)(G[g]=G[g]||[]).push(+e.dataset.ds)});
  Object.keys(st).forEach(k=>{if(st[k]&&st[k].items){delete st[k].mj;delete st[k].mjOf;delete st[k].mk}});
  const fj=k=>st[k]&&st[k].items?st[k].items.find(x=>x.jpg):null;
  for(const g in G){const[f,b]=G[g];if(b==null)continue;const A=fj(f),B=fj(b);if(A&&B){try{st[f].mj=await joinJpg(A.jpg,B.jpg);st[f].mk=1;st[b].mjOf=f}catch(e){}}}
  for(const k in st){const x=st[k];if(!x||!x.items||x.mj||x.mjOf!=null)continue;const J=x.items.filter(y=>y.jpg);if(J.length===2&&x.items.length===2){try{x.mj=await joinJpg(J[0].jpg,J[1].jpg);x.mk=2}catch(e){}}}};
 /* जतन / PDF साठी अंतिम यादी : एकत्रित फोटो एकदाच, बाकी फाईल्स जशाच्या तशा */
 window.flatDocs=st=>Object.keys(st).sort((a,b)=>a-b).flatMap(k=>{const x=st[k];if(!x||!x.items)return[];let it=x.items.map(y=>({...y,i:+k}));
  if(x.mjOf!=null){const j=it.findIndex(y=>y.jpg);if(j>=0)it.splice(j,1)}
  if(x.mj){if(x.mk===2)it=it.filter(y=>!y.jpg);else{const j=it.findIndex(y=>y.jpg);if(j>=0)it.splice(j,1)}it.unshift({i:+k,jpg:x.mj,m:x.mk})}
  return it});
 /* शेतकरी उत्पन्न अर्ज : आधार / रेशन कार्डला एकच ओळ — पहिला फोटो पुढील बाजू, दुसरा मागील बाजू (आतील नोंदी पूर्वीसारख्याच) */
 window.docsRows=(list,note)=>{const cam=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>`;
  const G=new Map();list.forEach((o,i)=>{if(!G.has(o.g))G.set(o.g,[]);G.get(o.g).push(i)});
  return[...G].map(([g,I])=>`<div class="asR" data-pair="${I.join(",")}"><b class="asL">${g} <small>(दोन्ही बाजू टाका)</small></b><span class="asU"><label class="btn g">${cam}कॅमेरा<input type="file" accept="image/*" capture="environment" data-pf aria-label="${g} — कॅमेरा"></label><label class="btn o">अपलोड<input type="file" accept="image/*,application/pdf" multiple data-pf aria-label="${g} — अपलोड"></label></span>${I.map(i=>`<span class="asP"><small>${list[i].s}</small><span class="ds asF" data-ds="${i}" data-g="${esc(g)}"></span><button type="button" class="btn o sm asC" data-clr="${i}" hidden>काढा</button><input type="file" data-di="${i}" hidden></span>`).join("")}<span class="asE" data-pe hidden></span></div>`).join("")+(note?`<p style="font-size:14px;color:var(--mute);margin:6px 0 0">${note}</p>`:"")};
 window.bindRows=(root,st)=>{bindDocs(root,st);root.querySelectorAll("[data-pair]").forEach(R=>{const I=R.dataset.pair.split(","),er=R.querySelector("[data-pe]");
  R.querySelectorAll("[data-pf]").forEach(inp=>inp.onchange=async()=>{const fs=[...inp.files];inp.value="";er.hidden=true;
   for(const f of fs){const i=I.find(k=>!(st[k]&&st[k].items&&st[k].items.length));if(i==null){er.textContent="दोन्ही बाजू झाल्या आहेत — बदलण्यासाठी “काढा” दाबा";er.hidden=false;break}
    await R.querySelector(`[data-di="${i}"]`).onchange.call(null,f)}})})};
 window.docsHTML=(list,note)=>{let gn=0,lastG="";const NO=list.map(x=>{const o=typeof x==="string"?{t:x}:x;if(o.g){if(o.g!==lastG){gn++;lastG=o.g}}else{gn++;lastG=""}return gn});return `<div>${list.map((x,i)=>{const o=typeof x==="string"?{t:x}:x;const gh=o.g&&(i===0||(typeof list[i-1]==="string"||list[i-1].g!==o.g))?`<div class="dgh" style="font-weight:700;padding:10px 0 0">${mr(NO[i])}. ${o.g} <small style="font-weight:400;color:var(--mute)">(दोन्ही बाजू)</small></div>`:"";
  const up=`<span class="ups" data-ups="${i}" ${o.opt?"hidden":""}><label class="btn o sm"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="margin-right:4px"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>कॅमेरा<input type="file" accept="image/*" capture="environment" data-di="${i}" data-add="1" hidden></label><span class="or2">किंवा</span><label class="btn o sm">अपलोड करा<input type="file" accept="image/*,application/pdf" multiple data-di="${i}" hidden></label><button type="button" class="btn o sm" data-clr="${i}" hidden>काढा</button></span>`;
  return gh+`<div class="drow"${o.g?' style="padding-left:18px"':""}><span class="dn">${o.g?"↳ "+o.s:mr(NO[i])+". "+o.t}</span><span class="ds" data-ds="${i}" data-g="${o.g?esc(o.g):""}"></span>${o.imp?`<button type="button" class="btn g sm" data-imp="${i}">तलाठी उत्पन्न अहवाल कन्फर्म करा</button>`:o.opt?`<span class="avl"><button type="button" class="btn o sm" data-av="1" data-i="${i}">उपलब्ध आहे</button><button type="button" class="btn o sm" data-av="0" data-i="${i}">उपलब्ध नाही</button></span>${up}`:up}</div>`}).join("")}</div><p style="font-size:14px;color:var(--mute);margin:8px 0 0">${note||"“कॅमेरा” दाबून थेट फोटो काढा किंवा फोटो (JPG/PNG) / PDF अपलोड करा. एका कागदपत्राचे अनेक पान / फाईल्स देता येतात. कागदपत्रे मूळ रंगातच राहतात व अर्जाच्या PDF मध्ये पुढील पानांवर जोडली जातात."}</p>`};
 const b64=ab=>{let s="";const u=new Uint8Array(ab);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};window.b64ab=b64;
 window.saveDocs=(no,st)=>{const ks=Object.keys(st);if(!ks.length)return true;try{localStorage.setItem("tb-docs-"+no,JSON.stringify(flatDocs(st).map(x=>({i:x.i,jpg:x.jpg||"",pdf:x.pdf?b64(x.pdf):"",...(x.m?{m:x.m}:{})}))));return true}catch(e){return false}};
 window.loadDocs=no=>{try{return JSON.parse(localStorage.getItem("tb-docs-"+no)||"[]")}catch(e){return[]}};
 window.FDOCS=[{t:"आधार कार्ड — पुढील बाजू",g:"आधार कार्ड",s:"पुढील बाजू"},{t:"आधार कार्ड — मागील बाजू",g:"आधार कार्ड",s:"मागील बाजू"},{t:"रेशन कार्ड — पुढील बाजू",g:"रेशन कार्ड",s:"पुढील बाजू"},{t:"रेशन कार्ड — मागील बाजू",g:"रेशन कार्ड",s:"मागील बाजू"},{t:"आयकर विवरण पत्र (ITR)"},{t:"फॉर्म नं. १६"},{t:"निवृत्तीवेतन धारक — बँकेचे वार्षिक प्रमाणपत्र"},{t:"इतर प्रमाणपत्र"}];
 window.docName=(i,m)=>{const x=FDOCS[i];if(m===1&&x&&x.g)return x.g+" — पुढील व मागील बाजू (एकत्र)";const n=x?(typeof x==="string"?x:x.t):"कागदपत्र";return m===2?n+" (२ फोटो एकत्र)":n};
 window.docsView=no=>{const D=loadDocs(no);if(!D.length)return `<p style="font-size:15px;color:var(--mute)">शेतकऱ्याने कागदपत्रे अपलोड केलेली नाहीत.</p>`;
  return `<div class="card"><h4 style="margin:0 0 6px">शेतकऱ्याने अपलोड केलेली कागदपत्रे</h4>${D.map((x,j)=>`<details style="padding:6px 0;border-bottom:1px dashed var(--line)"><summary style="cursor:pointer;font-weight:700">${esc(docName(x.i,x.m))}${x.pdf?" (PDF)":""}</summary>${x.jpg&&okImg(x.jpg)?`<img src="${x.jpg}" alt="" style="max-width:100%;margin-top:8px;border:1px solid var(--line)">`:x.pdf?`<button type="button" class="btn o sm" data-dpdf="${j}" style="margin-top:8px">PDF डाऊनलोड करा</button>`:""}</details>`).join("")}</div>`};
 window.bindDocs=(root,st,imp)=>{const show=i=>{const s=root.querySelector(`[data-ds="${i}"]`),it=st[i]&&st[i].items,c=root.querySelector(`[data-clr="${i}"]`);if(c)c.hidden=!(it&&it.length);if(!it)return;s.style.color="var(--g)";
   s.innerHTML=`✓ ${it.length>1?mr(it.length)+" फाईल्स ":""}`+it.map(x=>x.jpg?`<img src="${x.jpg}" alt="">`:"PDF ").join("")+(st[i].mj?` <small style="font-weight:400">(${st[i].mk===1?"दोन्ही बाजू":"२ फोटो"} एकत्र — ${mr(Math.round(dBytes(st[i].mj)/1024))} KB)</small>`:st[i].mjOf!=null?` <small style="font-weight:400">(पुढील बाजूसोबत एकत्र केले)</small>`:"")};
  root.querySelectorAll("[data-di]").forEach(inp=>inp.onchange=async one=>{const i=inp.dataset.di,fs=one instanceof File?[one]:[...inp.files],s=root.querySelector(`[data-ds="${i}"]`);if(!fs.length)return;s.style.color="var(--mute)";s.textContent="वाचत आहे…";
  try{const got=[];for(const f of fs){if(f.type==="application/pdf"||/\.pdf$/i.test(f.name)){if(f.size>15e6)throw 1;/* सर्व्हरची मर्यादा ~७०० KB : मोठ्या PDF ची पाने फोटो म्हणून */if(f.size>7e5&&window.pdfToJpg)got.push(...await pdfToJpg(f,12));else got.push({pdf:await f.arrayBuffer()})}else{const j=await docImg(f);if(!okImg(j))throw 0;got.push({jpg:j})}}
   const prev=st[i]&&st[i].items&&inp.dataset.add?st[i].items:[];st[i]={items:prev.concat(got)};inp.value="";
   s.textContent="फोटो लहान व एकत्र करत आहे…";await packDocs(root,st);root.querySelectorAll("[data-ds]").forEach(e=>show(+e.dataset.ds))}
  catch(e){s.style.color="var(--r)";s.textContent=e===1?"फाईल खूप मोठी आहे (१५ MB पेक्षा कमी द्या)":"फाईल उघडता आली नाही";inp.value=""}});
  root.querySelectorAll("[data-clr]").forEach(b=>b.onclick=async()=>{const i=b.dataset.clr;delete st[i];b.hidden=true;root.querySelector(`[data-ds="${i}"]`).textContent="";await packDocs(root,st);root.querySelectorAll("[data-ds]").forEach(e=>{if(st[e.dataset.ds])show(+e.dataset.ds)})});
  root.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{const i=b.dataset.i,yes=b.dataset.av==="1",s=root.querySelector(`[data-ds="${i}"]`);
   root.querySelectorAll(`[data-av][data-i="${i}"]`).forEach(x=>x.classList.toggle("on",x===b));root.querySelector(`[data-ups="${i}"]`).hidden=!yes;
   if(yes){if(st[i]&&st[i].na)delete st[i];if(!st[i]){s.style.color="var(--mute)";s.textContent="अपलोड करा"}}else{st[i]={na:1};s.style.color="var(--mute)";s.textContent="उपलब्ध नाही — सेतू केंद्र डाउनलोड करून जोडेल"}});
  root.querySelectorAll("[data-imp]").forEach(b=>b.onclick=()=>{const i=b.dataset.imp,s=root.querySelector(`[data-ds="${i}"]`),r=imp?imp():{err:"दाखला निवडलेला नाही"};
   if(r.err){delete st[i];s.style.color="var(--r)";s.textContent=r.err;return}st[i]={app:r.no};s.style.color="var(--g)";s.textContent=`✓ प्रमाणित दाखला जोडला (अर्ज क्र. ${r.no})`});
  Object.keys(st).forEach(show)};
 window.withDocs=async(blob,st,mode)=>{const items=Object.keys(st).sort((a,b)=>a-b).flatMap(k=>{const x=st[k];return !x?[]:x.app?[x]:flatDocs({[k]:x})});if(!items.length)return blob;
  await loadLib("https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js");const PL=window.PDFLib,out=await PL.PDFDocument.load(await blob.arrayBuffer());
  for(const it of items){try{if(it.app){const ap=apps.find(x=>x.no===it.app);if(ap){const src=await PL.PDFDocument.load(await (await pdfBlob(ap,mode||ap.mode||1)).arrayBuffer());(await out.copyPages(src,src.getPageIndices())).forEach(p=>out.addPage(p))}}
   else if(it.pdf){const src=await PL.PDFDocument.load(it.pdf.slice(0),{ignoreEncryption:true});(await out.copyPages(src,src.getPageIndices())).forEach(p=>out.addPage(p))}
   else{const img=await out.embedJpg(it.jpg),pg=out.addPage([595.28,841.89]),m=28,s=Math.min((595.28-2*m)/img.width,(841.89-2*m)/img.height),w=img.width*s,h=img.height*s;pg.drawImage(img,{x:(595.28-w)/2,y:(841.89-h)/2,width:w,height:h})}}catch(e){}}
  return new Blob([await out.save()],{type:"application/pdf"})};
 window.visApps=()=>sess.talathi?apps:sess.farmer?apps.filter(a=>a.by===sess.farmer):[];
 window.saveMyApp=(k,title,d)=>{d={...d};const by=sess.farmer||d.mob;if(!by)return;let L=[];try{L=JSON.parse(localStorage.getItem("tb-myapps-v1")||"[]")}catch(e){}
  L=L.filter(r=>!(r.k===k&&r.d.nm===d.nm&&r.d.dt===d.dt&&r.by===by));L.push({k,title,by,d});
  try{localStorage.setItem("tb-myapps-v1",JSON.stringify(L))}catch(e){L[L.length-1].d={...d,ph:"",sg:""};try{localStorage.setItem("tb-myapps-v1",JSON.stringify(L))}catch(e2){}}};
 const TPS={ph:"",sg:""};$t("tps").innerHTML=psHTML();bindPS($t("tps"),TPS);
 const TDOCS={};$t("tdocs").innerHTML=docsHTML([{t:"तलाठी उत्पन्न अहवाल <small>(तलाठींनी प्रमाणित केलेला दाखला आपोआप जोडला जातो)</small>",imp:1},"ओळखीचा पुरावा — आधार कार्ड / मतदान ओळखपत्र / पॅन कार्ड","पत्त्याचा पुरावा — रेशन कार्ड / वीज बिल",{t:"७/१२ किंवा ८-अ उतारा <small>(उपलब्ध नसल्यास आम्ही डाउनलोड करून अपलोड करू)</small>",opt:1},{t:"फॉर्म १६ / पगार दाखला किंवा ITR <small>(पगारदार असल्यास — मागील ३ वर्षांचे दाखले लागतील)</small>",opt:1}],"“कॅमेरा” दाबून थेट फोटो काढा किंवा फोटो (JPG/PNG) / PDF अपलोड करा. <b>सूचना : पगारदार / नोकरदार असल्यास मागील ३ वर्षांचे फॉर्म १६ किंवा ITR (तिन्ही वर्षांचे) अपलोड करा</b> — एकाच ओळीत अनेक फाईल्स देता येतात.");
 bindDocs($t("tdocs"),TDOCS,()=>{const a=visApps().find(x=>x.no===tno);if(!a)return{err:"आधी वर “तलाठी उत्पन्नाच्या दाखल्यातील माहिती आणा” मधून दाखला निवडा."};if(a.st!=="d")return{err:"हा दाखला अजून तलाठींनी प्रमाणित केलेला नाही."};return{no:a.no}});
 /* ===== तहसीलदार अर्ज — "अर्ज सादर करा" ===== */
 const SUBK="tb-tahsil-sub-v1";const subList=()=>{try{return JSON.parse(localStorage.getItem(SUBK)||"[]")}catch(e){return[]}};
 const b2ab=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer};
 window.subDocsSt=r=>{const st={};loadDocs(r.key).forEach(x=>{(st[x.i]=st[x.i]||{items:[]}).items.push(x.jpg?{jpg:x.jpg}:{pdf:b2ab(x.pdf)})});if(r.app)st[0]={app:r.app};return st};
 window.subPdf=async r=>withDocs(await tPdf(r.d),subDocsSt(r),r.d.mode);
 window.subFoldHTML=()=>{const L=subList().slice().reverse();return `<details id="subFold" class="card" style="margin:10px 0 6px;border:2px solid var(--p)" ${(window._subFoldOpen===undefined?L.length>0:window._subFoldOpen)?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px;list-style:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:26px">📁</span>तहसीलदार उत्पन्न दाखल्यासाठी आलेले अर्ज <span class="pill p" style="font-size:14px">एकूण ${mr(L.length)}</span></summary>
  <div style="margin-top:10px">${L.length?`<div class="scroll"><table class="stack"><thead><tr><th>अर्ज क्र.</th><th>नाव</th><th>गाव</th><th>दिनांक</th><th>दाखला</th><th></th></tr></thead><tbody>${L.map((r,i)=>`<tr><td>${esc(mr(r.no))}</td><td>${esc(r.d.nm)}</td><td>${esc(r.d.v)}</td><td>${esc(r.at)}</td><td>${r.d.mode===3?"३ वर्षे":"१ वर्ष"}</td><td><button type="button" class="btn g sm" data-sp="${esc(r.key)}">अर्ज + कागदपत्रे PDF</button></td></tr>`).join("")}</tbody></table></div>`:`<p style="color:var(--mute);margin:0">अजून एकही अर्ज सादर झालेला नाही.</p>`}<div class="err" id="subE"></div></div></details>`};
 window.bindSubFold=()=>{const f=document.getElementById("subFold");if(!f)return;f.addEventListener("toggle",()=>{window._subFoldOpen=f.open});
  f.querySelectorAll("[data-sp]").forEach(b=>b.onclick=async()=>{const r=subList().find(x=>x.key===b.dataset.sp);if(!r)return;const t=b.textContent;b.disabled=true;b.textContent="PDF तयार होत आहे…";
   try{await saveFile(await subPdf(r),`तहसीलदार_अर्ज_${fnNo(r.no)}_${String(r.d.nm).replace(/\s+/g,"_")}.pdf`)}catch(e){document.getElementById("subE").textContent="PDF तयार झाली नाही. इंटरनेट चालू आहे का ते तपासा."}b.disabled=false;b.textContent=t})};
 window.smFoldHTML=()=>`<details id="smFold" class="card" style="margin:14px 0 6px;border:2px dashed var(--p)" ${window._smOpen?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px;list-style:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:26px">📁</span>तलाठी सजा व गावांची माहिती <span class="pill p" style="font-size:14px">${mr(SM.length)} सजे · ${mr(SM.reduce((n,r)=>n+r.vils.length,0))} गावे</span></summary>
  <p style="font-size:14px;color:var(--mute);margin:10px 0 8px">सर्व तलाठी सजे व त्या अंतर्गत गावांची एक्सेल / CSV येथे अपलोड करा. कॉलम : <b>जिल्हा · तालुका · सजा · गाव</b> (एका गावासाठी एक ओळ, किंवा एका ओळीत गावे कॉमा देऊन) व ऐच्छिक <b>तलाठी मोबाईल</b>. तलाठींनी लॉग इन करताच ही माहिती त्यांच्या सजा निवडीत आपोआप येते; ज्या सजासमोर तलाठींचा मोबाईल दिला असेल, त्या मोबाईलने लॉग इन करताच सजा व गावे थेट भरली जातात.</p>
  <label class="btn g" style="display:inline-block;cursor:pointer;margin:0">एक्सेल / CSV अपलोड करा<input type="file" id="smU" accept=".xlsx,.xls,.csv,.ods" hidden></label>
  <button type="button" class="btn o sm" id="smT" style="margin-left:6px">नमुना एक्सेल डाउनलोड करा</button>${SM.length?`<button type="button" class="btn o sm" id="smX" style="margin-left:6px;color:var(--r);border-color:var(--r)">सर्व माहिती काढा</button>`:""}
  <div id="smM" style="font-size:14px;margin-top:8px"></div>
  ${SM.length?`<div class="scroll" style="margin-top:8px"><table><thead><tr><th>जिल्हा</th><th>तालुका</th><th>सजा</th><th>गावे</th><th>तलाठी मोबाईल</th></tr></thead><tbody>${SM.map(r=>`<tr><td>${esc(r.ji)}</td><td>${esc(r.ta)}</td><td><b>${esc(r.saja)}</b></td><td>${r.vils.map(esc).join(", ")}</td><td>${esc((r.mob||[]).join(", "))}</td></tr>`).join("")}</tbody></table></div>`:`<p style="color:var(--mute);margin:8px 0 0">अजून माहिती अपलोड केलेली नाही.</p>`}</details>`;
 window.bindSmFold=()=>{const f=document.getElementById("smFold");if(!f)return;f.addEventListener("toggle",()=>{window._smOpen=f.open});const m=document.getElementById("smM");
  document.getElementById("smU").onchange=async e=>{const fl=e.target.files[0];e.target.value="";if(!fl)return;m.textContent="वाचत आहे…";
   try{const r=await smParse(fl);if(!r.list.length){m.innerHTML=`<span class="err">“सजा” व “गाव” हे कॉलम सापडले नाहीत. नमुना एक्सेल पहा.</span>`;return}
    const M=new Map(SM.map(x=>[x.ji+"|"+x.ta+"|"+x.saja,x]));let nw=0;r.list.forEach(x=>{const k=x.ji+"|"+x.ta+"|"+x.saja,o=M.get(k);if(o){x.vils.forEach(v=>{if(!o.vils.includes(v))o.vils.push(v)});(x.mob||[]).forEach(v=>{o.mob=o.mob||[];if(!o.mob.includes(v))o.mob.push(v)})}else{M.set(k,x);nw++}});
    SM=[...M.values()];if(!saveSM()){m.innerHTML='<span class="err">जागा कमी असल्याने जतन झाले नाही.</span>';return}window._smOpen=true;admRender();
    document.getElementById("smM").innerHTML=`<span style="color:var(--g);font-weight:700">“${esc(fl.name)}” — ${mr(r.list.length)} सजे वाचले (${mr(nw)} नवीन, बाकी अद्ययावत).${r.bad?` ${mr(r.bad)} ओळी अपूर्ण असल्याने सोडल्या.`:""}</span>`}
   catch(x){m.innerHTML='<span class="err">फाईल वाचता आली नाही — एक्सेल (.xlsx) / CSV आहे का ते तपासा; इंटरनेट चालू ठेवा.</span>'}};
  document.getElementById("smT").onclick=async()=>{try{await loadXLSX();const wb=XLSX.utils.book_new();const ws=XLSX.utils.aoa_to_sheet([["जिल्हा","तालुका","सजा","गाव","तलाठी मोबाईल"],["अहिल्यानगर","श्रीगोंदा","हिरडगाव","हिरडगाव","8600202237"],["अहिल्यानगर","श्रीगोंदा","हिरडगाव","घोडेगाव","8600202237"],["अहिल्यानगर","श्रीगोंदा","कोळगाव","कोळगाव, सुरेगाव",""]]);ws["!cols"]=[16,14,14,26,14].map(w=>({wch:w}));XLSX.utils.book_append_sheet(wb,ws,"Saja");
   await saveFile(new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),"saja_gave_namuna.xlsx")}catch(e){m.innerHTML='<span class="err">नमुना डाउनलोड झाला नाही — इंटरनेट तपासा.</span>'}};
  const x=document.getElementById("smX");if(x)x.onclick=()=>{if(!confirm("सर्व सजा व गावांची अपलोड केलेली माहिती काढायची?"))return;SM=[];saveSM();admRender()}};
 /* ===== ॲडमिन लॉगिन (तहसीलदार) ===== */
 window.admRender=()=>{const b=document.getElementById("admBox");if(!b)return;{const mb=document.getElementById("mstBox");if(mb)mb.innerHTML=""}
  if(!sess.admin&&FBU&&FBU.kind==="staff"&&["admin","master"].includes(FBU.role)){window._fbSync=1;sess.admin=FBU.mob;window._fbSync=0}
  if(!sess.admin&&location.hash==="#admin"){b.innerHTML="";setTimeout(()=>{if(location.hash==="#admin"&&!sess.admin)location.replace("#master")},0);return}
  if(!sess.admin){b.innerHTML=`<div class="card"><p style="margin:0 0 8px;color:var(--mute)">तहसीलदार साहेबांसाठी — गावनिहाय पंचनाम्याची माहिती, तलाठी सजा व गावांची माहिती व इतर फोल्डर येथे पाहता येतात.</p>
    ${fbGateHTML("adm","तहसीलदार (ॲडमिन)")}</div>`;
   fbGateBind("adm",r=>{if(["admin","master"].includes(r.role)){sess.admin=r.mob;admRender()}else{admRender()}});return}
  const who=`<div class="who"><span>लॉग इन : ॲडमिन — ${esc(sess.admin)}</span><button class="btn o sm" id="admOut">लॉग आउट</button></div>`;
  const av=window._admView||"";
  let P=[];try{P=JSON.parse(localStorage.getItem("tb-panchname-v1")||"[]")}catch(e){}
  const nV=new Set(P.map(r=>norm(r.vil)).filter(Boolean)).size;
  const FOLD=[
   ["pn","📁","पंचनाम्याची माहिती — गावनिहाय",`तलाठ्यांनी नोंदवलेले पंचनामे गावानुसार — <b>${mr(nV)}</b> गावे, <b>${mr(P.length)}</b> नोंदी. गावनिहाय क्षेत्र, अनुदान व एक्सेल.`,"पंचनामे उघडा"],
   ["sm","📁","तलाठी सजा व गावांची माहिती",`सर्व सजे व त्यांतील गावे — <b>${mr(SM.length)}</b> सजे, <b>${mr(SM.reduce((n,r)=>n+r.vils.length,0))}</b> गावे. एक्सेलमधून अपलोड / अद्ययावत.`,"सजा माहिती उघडा"]];
  if(!av){b.innerHTML=who+`<p style="margin:6px 0 12px;color:var(--mute)">खालीलपैकी फोल्डर निवडा.</p>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px">
    ${FOLD.map(([k,ic,t,sub,btn])=>`<div class="card" style="margin:0;display:flex;flex-direction:column;gap:6px"><h3 style="margin:0;font-size:19px"><span style="font-size:24px">${ic}</span> ${t}</h3><p style="margin:0;font-size:15px;color:var(--mute);flex:1">${sub}</p><button type="button" class="btn g" data-adm="${k}" style="width:100%">${btn} →</button></div>`).join("")}
    <div class="card" style="margin:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;border:2px dashed var(--line);color:var(--mute);text-align:center;min-height:150px"><span style="font-size:28px">➕</span><span style="font-size:15px">आणखी पर्याय येथे जोडले जातील</span></div>
   </div>`;
   b.querySelectorAll("[data-adm]").forEach(x=>x.onclick=()=>{window._admView=x.dataset.adm;admRender();scrollTo(0,0)})}
  else{const f=FOLD.find(x=>x[0]===av)||FOLD[0];
   if(av==="pn")window._pnVOpen=true;else window._smOpen=true;
   b.innerHTML=who+`<button type="button" class="btn o sm" id="admBack" style="margin:6px 0 4px">← सर्व फोल्डर</button>
    ${av==="pn"?(window.pnVilHTML?pnVilHTML():""):smFoldHTML()}`;
   document.getElementById("admBack").onclick=()=>{window._admView="";admRender();scrollTo(0,0)};
   if(av==="pn"){if(window.bindPnVil)bindPnVil()}else bindSmFold()}
  document.getElementById("admOut").onclick=()=>{sess.admin=null;window._admView="";admRender()}};
 $t("tSub").onclick=()=>{const er=$t("tSubE"),ok=$t("tSubM");er.textContent="";ok.innerHTML="";
  setTimeout(()=>{if(!$t("tErr").textContent&&(er.textContent||ok.textContent))$t("tSubC").scrollIntoView({behavior:"smooth",block:"center"})},400);
  $t("tForm").onsubmit({preventDefault(){}});if($t("tErr").textContent){er.textContent="वरील अर्जातील माहिती अपूर्ण आहे — "+$t("tErr").textContent;$t("tForm").scrollIntoView({behavior:"smooth",block:"start"});return}
  const d=tlast;if(!d)return er.textContent="वरील अर्जाची माहिती पूर्ण भरा.";
  if(!okImg(d.ph))return er.textContent="अर्जदाराचा फोटो अपलोड करा (पासपोर्ट फोटो नसल्यास सेल्फी घ्या).";
  if(!okImg(d.sg))return er.textContent="अर्जदाराची सही किंवा अंगठा अपलोड करा.";
  const has=i=>TDOCS[i]&&(TDOCS[i].app||(TDOCS[i].items&&TDOCS[i].items.length));
  if(!(TDOCS[0]&&TDOCS[0].app))return er.textContent="कागदपत्र १ : “तलाठी उत्पन्न अहवाल कन्फर्म करा” दाबून तलाठींचा प्रमाणित दाखला जोडा.";
  if(!has(1))return er.textContent="कागदपत्र २ : ओळखीचा पुरावा अपलोड करा.";
  if(!has(2))return er.textContent="कागदपत्र ३ : पत्त्याचा पुरावा अपलोड करा.";
  if(!has(3)&&!(TDOCS[3]&&TDOCS[3].na))return er.textContent="कागदपत्र ४ : ७/१२ किंवा ८-अ — “उपलब्ध आहे” (व अपलोड करा) किंवा “उपलब्ध नाही” निवडा.";
  const L=subList(),ay=jawakYear(),sn=L.reduce((m,x)=>x.ay===ay&&+x.sn>m?+x.sn:m,0)+1,no=`त-${sn}/${ay}`,key="TH-"+sn+"-"+ay;
  if(L.some(x=>x.sig===JSON.stringify([d.nm,d.v,d.mob,d.inc.map(z=>z.amt),d.mode])))return er.textContent="हा अर्ज आधीच सादर झाला आहे.";
  if(!saveDocs(key,TDOCS))return er.textContent="कागदपत्रे जतन झाली नाहीत — मोबाईलमध्ये जागा कमी आहे. फोटो कमी आकाराचे द्या.";
  const r={no,sn,ay,key,app:TDOCS[0].app,na7:!!(TDOCS[3]&&TDOCS[3].na),by:sess.farmer||d.mob,at:stamp(),st:"सादर",d,sig:JSON.stringify([d.nm,d.v,d.mob,d.inc.map(z=>z.amt),d.mode])};
  L.push(r);try{localStorage.setItem(SUBK,JSON.stringify(L))}catch(e){try{localStorage.removeItem("tb-docs-"+key)}catch(x){}return er.textContent="अर्ज जतन झाला नाही — मोबाईलमध्ये जागा कमी आहे."}
  saveMyApp("tahsil",`तहसीलदार उत्पन्न दाखल्याचा अर्ज — सादर (क्र. ${no})`,{...d,sub:no});
  ok.innerHTML=`<div class="ok" style="margin-top:10px">✅ अर्ज सादर झाला — <b>अर्ज क्रमांक ${esc(mr(no))}</b>, दिनांक ${esc(r.at)}. अर्ज व सर्व कागदपत्रे जमा झाली आहेत. “माझे दाखले” मध्ये हा अर्ज पाहता येईल.</div>${FBU&&FBU.kind==="farmer"&&!mailHas()?`<div style="margin-top:10px">${mailCardHTML("mu")}</div>`:""}`;mailFoldBind("mu");
  $t("tSub").disabled=true;$t("tSub").textContent="✓ अर्ज सादर झाला";setTimeout(()=>{$t("tSub").disabled=false;$t("tSub").textContent="अर्ज सादर करा"},4000)};
 incBox.innerHTML=Y.map((y,i)=>`<div class="row tprev" data-i="${i}" ${i<2?"hidden":""}><div><label for="ti${i}">सन ${y} — उत्पन्न ₹ ${i===2?"<small>(मागील आर्थिक वर्ष)</small>":""}</label><input id="ti${i}" inputmode="numeric"></div><div><label>अक्षरी</label><p id="tw${i}" style="margin:12px 0 0;font-size:15px;color:var(--mute)"></p></div></div>`).join("");
 const upW=i=>{const f=$t("ti"+i);$t("tw"+i).textContent=en(f.value)?words(en(f.value)):""};
 [0,1,2].forEach(i=>$t("ti"+i).oninput=()=>upW(i));
 const setMode=m=>{tmode=m;document.querySelectorAll("[data-tym]").forEach(b=>b.classList.toggle("on",+b.dataset.tym===m));incBox.querySelectorAll(".tprev").forEach(r=>r.hidden=m===1&&+r.dataset.i<2)};
 document.querySelectorAll("[data-tym]").forEach(b=>b.onclick=()=>setMode(+b.dataset.tym));
 $t("tpur").onchange=()=>{$t("tpo").hidden=$t("tpur").value!==""};
 window.tPrep=()=>{refreshV();if(!$t("tmob").value&&sess.farmer)$t("tmob").value=sess.farmer;$t("dlTv").innerHTML=VILLAGES.slice(0,-1).map(v=>`<option value="${esc(v)}">`).join("");
  const r=visApps();$t("trepW").hidden=false;
  $t("trep").innerHTML=r.length?`<option value="">— तलाठी दाखला निवडा (नाव / अर्ज क्र.) —</option>`+r.slice().reverse().map(a=>`<option value="${esc(a.no)}">${esc(a.nm)} — ${esc(a.v)} — ${esc(a.no)}${a.st==="d"?"":" (प्रलंबित)"}</option>`).join(""):`<option value="">${sess.farmer||sess.talathi?"तुमचा एकही तलाठी उत्पन्नाचा दाखला नाही":"तुमचे दाखले आणण्यासाठी आधी “उत्पन्नाचा दाखला” पानावर शेतकरी लॉग इन करा"}</option>`};
 $t("trep").onchange=()=>{const a=visApps().find(x=>x.no===$t("trep").value);if(!a)return;tno=a.no;if(TDOCS[0]){delete TDOCS[0];const s0=document.querySelector('#tdocs [data-ds="0"]');if(s0)s0.textContent="";}
  $t("tnm").value=a.nm;$t("tv").value=a.v;$t("tfam").value=a.fam||"";$t("tland").value=a.land||"";$t("trc").value=a.rc||"";$t("tmob").value=a.fm||"";
  (a.inc||[]).forEach((r,i)=>{$t("ti"+i).value=r.amt||"";upW(i)});if(a.inc&&a.inc[2])$t("tsrc").value=a.inc[2].src||"शेती"};
 /* शेतकरी शोध */
 {const q=$t("tq");fmBox(q,$t("tres"),x=>{const gs=groupsBy("nm",x.nm).find(g=>g.fid===x.fid)||{land:x.area};$t("tnm").value=x.nm;$t("tv").value=x.v||"";$t("tland").value=gs.land||x.area||"";tno="";$t("trep").value="";q.value="";
    return `<div class="ok" style="margin:8px 0 0">निवडले: <b>${esc(x.nm)}</b> — ${esc(x.v||"")}, क्षेत्र ${esc(gs.land||x.area||"-")} हे.आर.</div>`})}
 /* अर्जाचा मजकूर (A4) */
 function tBody(d){const rows=d.mode===1?d.inc.slice(2):d.inc,S=saja,loc=`ता. ${esc(S.ta)}, जि. ${esc(S.ji)}`,F=d.g==="f",Sh=F?"श्रीमती":"श्री.",K=F?"करते":"करतो";
  const B="border:1px solid #333;padding:.3em .45em;vertical-align:middle",TH=B+";background:#f3f3f3;font-weight:700;text-align:center",C=B+";text-align:center";
  const att=["ग्राम महसूल अधिकारी (तलाठी) यांचा उत्पन्न अहवाल"+(d.no?` (अर्ज क्र. ${esc(d.no)})`:""),"७/१२ किंवा ८-अ उतारा (उपलब्ध असल्यास)","रेशन कार्डाची प्रत"+(d.rc?` (क्र. ${esc(d.rc)})`:""),"आधार कार्डाची प्रत","पासपोर्ट आकाराचा फोटो"];
  return `<div class="cb" style="display:flex;flex-direction:column;flex:1;min-height:0">
  <p style="text-align:center;margin:0 0 .5em"><b style="font-size:1.35em">उत्पन्न प्रमाणपत्र मिळणेबाबत अर्ज</b></p>
  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1em">
   <div><p style="margin:0">प्रति,</p><p style="margin:0 0 0 1.5em">मा. तहसीलदार साहेब,<br>तहसील कार्यालय, ${esc(S.ta)},<br>जि. ${esc(S.ji)}</p></div>
   ${phBox(d)}</div>
  <p style="margin:.6em 0"><b>विषय :</b> ${d.mode===3?"मागील तीन आर्थिक वर्षांचे":"मागील आर्थिक वर्षाचे"} उत्पन्न प्रमाणपत्र मिळणेबाबत.</p>
  <p style="margin:0 0 .4em">महोदय,</p>
  <p style="text-align:justify;margin:0 0 .6em">मी खाली सही करणार ${Sh} <b>${esc(d.nm)}</b>, वय <b>${esc(mr(d.age))}</b> वर्षे, व्यवसाय <b>${esc(d.occ)}</b>, राहणार मौजे <b>${esc(d.v)}</b>, ${loc} विनंतीपूर्वक अर्ज ${K} की, मला <b>${esc(d.pur)}</b> या कामासाठी उत्पन्नाचे प्रमाणपत्र आवश्यक आहे. माझ्या कुटुंबात <b>${esc(mr(d.fam))}</b> व्यक्ती असून कुटुंबाकडे एकूण <b>${esc(mr(d.land||"०"))}</b> हे. आर. जमीन आहे. माझ्या कुटुंबाचे सर्व मार्गांनी मिळून वार्षिक उत्पन्न खालीलप्रमाणे आहे.</p>
  <table style="width:100%;border-collapse:collapse;margin:.2em auto .7em;font-size:.95em;line-height:1.4" border="1" cellpadding="4">
   <tr><th style="${TH}">सन</th><th style="${TH}">उत्पन्न रक्कम रुपये</th><th style="${TH}">उत्पन्न रक्कम रुपये (अक्षरी)</th><th style="${TH}">उत्पन्न स्रोत</th></tr>
   ${rows.map(r=>`<tr><td style="${C};white-space:nowrap">${esc(r.y)}</td><td style="${C}">${r.amt?esc(mr(r.amt)):""}</td><td style="${C}">${esc(r.w)}</td><td style="${C}">${r.amt?esc(r.src):""}</td></tr>`).join("")}
  </table>
  <p style="text-align:justify;margin:0 0 .4em">तरी वरील माहिती विचारात घेऊन मला उत्पन्नाचे प्रमाणपत्र देण्यात यावे, ही नम्र विनंती.</p>
  ${sgRight(d)}
  <p style="margin:0"><b>सोबत जोडलेली कागदपत्रे :</b></p>
  <p style="margin:0 0 .6em 1.5em">${att.map((x,i)=>`${mr(i+1)}. ${x}`).join("<br>")}</p>
  <p style="text-align:center;margin:.4em 0 .3em"><b style="font-size:1.15em">स्वयंघोषणापत्र</b></p>
  <p style="text-align:justify;margin:0 0 .6em">मी ${Sh} <b>${esc(d.nm)}</b>, राहणार मौजे ${esc(d.v)}, ${loc}${d.mob?`, मोबाईल क्रमांक <b>${esc(mr(d.mob))}</b>,`:""} याद्वारे घोषित ${K} की, वरील अर्जात दिलेली माहिती माझ्या माहितीप्रमाणे खरी व बरोबर आहे. ही माहिती खोटी आढळल्यास कायद्यानुसार होणाऱ्या कारवाईस मी पात्र राहीन व दिलेले प्रमाणपत्र रद्द होण्यास माझी हरकत राहणार नाही.</p>
  <table style="width:100%;margin-top:auto;padding-top:1.2em;border:0;border-collapse:collapse"><tr><td style="border:0;vertical-align:bottom;padding:0">ठिकाण :- ${esc(d.v)}<br>दिनांक :- ${esc(d.dt)}${d.mob?`<br>मोबाईल :- ${esc(mr(d.mob))}`:""}</td>
  <td style="border:0;text-align:center;vertical-align:bottom;padding:0;width:45%">${sgImg(d)}(अर्जदाराची सही)<br><b>${esc(d.nm)}</b></td></tr></table></div>`}
 const tPage=d=>`<div class="a4"><div class="a4in">${tBody(d)}</div></div>`;
 window.tPdfD=d=>tPdf(d);
 function tScale(){const w=$t("tdoc");if(!w)return;const a4=w.firstElementChild,s=w.clientWidth/794;a4.style.transform=`scale(${s})`;w.style.height=1123*s+"px"}
 addEventListener("resize",tScale);
 async function tPdf(d){await loadLib("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
  await loadLib("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
  const host=document.createElement("div");host.style.cssText="position:fixed;left:-12000px;top:0";host.innerHTML=tPage(d);document.body.appendChild(host);
  try{const pg=host.firstElementChild;await fitA4(pg);
   const c=await html2canvas(pg,{scale:2,backgroundColor:"#ffffff",logging:false,width:794,height:1123});
   const pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"});pdf.addImage(c.toDataURL("image/jpeg",0.93),"JPEG",0,0,595.28,841.89);
   pdf.setProperties({title:`उत्पन्न प्रमाणपत्र अर्ज ${d.nm}`});return pdf.output("blob")}finally{host.remove()}}
 $t("tForm").onsubmit=e=>{e.preventDefault();const g=id=>$t(id).value.trim(),er=$t("tErr");er.textContent="";
  const pur=g("tpur")||g("tpo"),inc=Y.map((y,i)=>{const amt=en(g("ti"+i));return{y,amt,src:g("tsrc")||"शेती",w:amt?words(amt):""}});
  if(!g("tnm"))return er.textContent="अर्जदाराचे नाव टाका.";
  if(!g("tage"))return er.textContent="वय टाका.";
  if(!g("tv"))return er.textContent="गावाचे नाव टाका.";
  if(!pur)return er.textContent="दाखला कशासाठी हवा ते लिहा.";
  if(!g("tfam"))return er.textContent="कुटुंबातील व्यक्तींची संख्या टाका.";
  if(!inc[2].amt)return er.textContent=`सन ${Y[2]} चे उत्पन्न टाका.`;
  if(tmode===3&&(!inc[0].amt||!inc[1].amt))return er.textContent="३ वर्षांच्या दाखल्यासाठी तिन्ही वर्षांचे उत्पन्न टाका.";
  if(!okMob(g("tmob")))return er.textContent="योग्य १० अंकी मोबाईल नंबर टाका (लॉग इन केलेला).";
  const d0=new Date(),p2=x=>String(x).padStart(2,"0");
  const d={nm:g("tnm"),g:g("tg"),age:g("tage"),v:g("tv"),occ:g("tocc")||"शेती",pur,fam:g("tfam"),land:g("tland"),rc:g("trc"),mob:en(g("tmob")),inc,mode:tmode,no:tno,dt:mr(`${p2(d0.getDate())}/${p2(d0.getMonth()+1)}/${d0.getFullYear()}`),ph:TPS.ph,sg:TPS.sg};tlast=d;saveMyApp("tahsil","तहसीलदार उत्पन्न दाखल्याचा अर्ज",d);
  $t("tOut").innerHTML=`<div class="ok noprint">आपला अर्ज व स्वयंघोषणापत्र खालीलप्रमाणे आहे. हवे असल्यास PDF डाउनलोड करून ठेवा.</div>
   <div class="a4wrap" id="tdoc">${tPage(d)}</div>
   <div class="noprint" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn g" id="tpdf" type="button">अर्ज PDF डाऊनलोड करा</button>${inClaude?"":`<button class="btn y" id="tpr" type="button">प्रिंट करा</button>`}<button class="btn o" id="tedit" type="button">← माहिती बदला</button></div>
   <div class="err noprint" id="tdErr"></div>`;
  tScale();fitA4($t("tdoc").firstElementChild).then(tScale);$t("tOut").scrollIntoView({behavior:"smooth",block:"start"});
  const pb=$t("tpdf");pb.onclick=async()=>{const t=pb.textContent;pb.disabled=true;pb.textContent="PDF तयार होत आहे…";$t("tdErr").textContent="";
   try{await saveFile(await withDocs(await tPdf(tlast),TDOCS,tlast.mode),`उत्पन्न_प्रमाणपत्र_अर्ज_${tlast.nm.replace(/\s+/g,"_")}.pdf`)}catch(err){$t("tdErr").textContent="PDF तयार झाली नाही. इंटरनेट चालू आहे का ते तपासून पुन्हा प्रयत्न करा."}
   pb.disabled=false;pb.textContent=t};
  const pr=$t("tpr");if(pr)pr.onclick=()=>window.print();
  $t("tedit").onclick=()=>$t("tForm").scrollIntoView({behavior:"smooth",block:"start"})};
}
/* ७/१२ पानावरील शोध */
{const q=document.getElementById("sq"),out=document.getElementById("sres");let cur=null;
 const pick=x=>{cur=x;document.getElementById("sv").textContent=x.v||"हिरडगाव / घोडेगाव";document.getElementById("sg").textContent=x.gat||"—";document.getElementById("sgc").hidden=!x.gat;
  out.innerHTML=`<div class="ok" style="margin:8px 0 0">निवडले: <b>${esc(x.nm)}</b> — ${esc(x.v||"")}, गट ${esc(x.gat||"-")}</div>`};
 document.getElementById("sgc").onclick=async e=>{try{await navigator.clipboard.writeText(cur.gat.split(",")[0].trim());e.target.textContent="कॉपी झाले ✓"}catch(err){e.target.textContent="कॉपी झाले नाही"}};
 fmBox(q,out,x=>{pick(x)})}
/* ===== पंचनाम्याची माहिती — गावनिहाय (ॲडमिन / तहसीलदार) ===== */
{const n2=v=>{const x=parseFloat(String(v??"").replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)));return isNaN(x)?0:x};
 const crops=r=>r.pmode==="multi"&&r.crops?r.crops.map(x=>x.crop).filter(Boolean).join(", "):(r.crop||"");
 const grp=()=>{const L=window.pnList?pnList():[];const G=new Map();L.forEach(r=>{const v=norm(r.vil)||"(गाव नमूद नाही)";if(!G.has(v))G.set(v,[]);G.get(v).push(r)});
  return[...G.entries()].map(([v,R])=>({v,R:R.slice().sort((a,b)=>a.sr-b.sr),f:new Set(R.map(r=>norm(r.nm).toLowerCase()+"|"+(r.adh||r.fid||""))).size,
   ar:+R.reduce((s,r)=>s+n2(r.area),0).toFixed(4),amt:Math.round(R.reduce((s,r)=>s+n2(r.amt),0)),loss:[...new Set(R.map(r=>r.loss).filter(Boolean))].join(", ")})).sort((a,b)=>a.v.localeCompare(b.v,"mr"))};
 window.pnVilHTML=()=>{const V=grp(),T={n:V.reduce((s,x)=>s+x.R.length,0),f:V.reduce((s,x)=>s+x.f,0),ar:+V.reduce((s,x)=>s+x.ar,0).toFixed(4),amt:V.reduce((s,x)=>s+x.amt,0)};
  return `<details id="pnVFold" class="card" style="margin:14px 0 6px;border:2px solid var(--p)" ${(window._pnVOpen===undefined?V.length>0:window._pnVOpen)?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px;list-style:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:26px">📁</span>पंचनाम्याची माहिती — गावनिहाय <span class="pill p" style="font-size:14px">${mr(V.length)} गावे · ${mr(T.n)} नोंदी</span></summary>
  <div style="margin-top:10px">${V.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;font-size:14px"><span class="pill p">एकूण ${mr(T.n)} नोंदी</span><span class="pill p">${mr(T.f)} शेतकरी</span><span class="pill p">${mr(T.ar)} हे.</span><span class="pill p">अनुदान ₹${T.amt?mr(T.amt.toLocaleString("en-IN")):"—"}</span></div>
   ${V.map((x,i)=>`<div style="border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:0 0 10px">
    <div style="font-weight:800;font-size:18px">📍 ${esc(x.v)}</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:4px 12px;font-size:15px;margin:6px 0 8px">
     <div>नोंदी : <b>${mr(x.R.length)}</b></div><div>शेतकरी : <b>${mr(x.f)}</b></div><div>बाधित क्षेत्र : <b>${mr(x.ar)} हे.</b></div><div>अनुदान : <b>${x.amt?"₹"+mr(x.amt.toLocaleString("en-IN")):"—"}</b></div><div style="grid-column:1/-1">नुकसान : <b>${esc(x.loss||"—")}</b></div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn o sm" data-pvs="${i}">नोंदी पहा</button><button type="button" class="btn g sm" data-pvx="${i}">एक्सेल डाउनलोड</button></div>
    <div data-pvr="${i}" hidden style="margin-top:8px">${x.R.map((r,j)=>`<div style="background:var(--g2);border-radius:10px;padding:8px 10px;margin:6px 0;font-size:15px"><b>${mr(j+1)}. ${esc(r.nm||"")}</b><br>गट ${esc(r.gat||"-")} · ${esc(crops(r)||"-")} · ${esc(mr(r.area||"-"))} हे. · अनुदान ${r.amt?"₹"+esc(mr(r.amt)):"—"}${r.mob?` · 📞 ${esc(r.mob)}`:""}</div>`).join("")}</div></div>`).join("")}
   <p class="note" style="font-size:14px;margin:10px 0 0">“एक्सेल” मध्ये त्या गावाच्या सर्व नोंदी (All entries) व शेतकरीनिहाय यादी (Farmer wise) — तलाठी लॉग इनमधील एक्सेलप्रमाणेच इंग्रजीत येते. अनुदान रक्कम तलाठींनी भरली असल्यासच दिसते.</p>`
   :`<p style="color:var(--mute);margin:0">अजून एकही पंचनामा नोंदलेला नाही. तलाठी “दुष्काळ मदत 2026-27” पानावर नोंदी भरतील, त्या येथे गावनिहाय दिसतील.</p>`}<div class="err" id="pnVE"></div></div></details>`};
 window.bindPnVil=()=>{const f=document.getElementById("pnVFold");if(!f)return;f.addEventListener("toggle",()=>{window._pnVOpen=f.open});const V=grp();
  f.querySelectorAll("[data-pvs]").forEach(b=>b.onclick=()=>{const r=f.querySelector(`[data-pvr="${b.dataset.pvs}"]`);r.hidden=!r.hidden;b.textContent=r.hidden?"नोंदी पहा":"लपवा"});
  f.querySelectorAll("[data-pvx]").forEach(b=>b.onclick=async()=>{const x=V[+b.dataset.pvx];const t=b.textContent;b.disabled=true;b.textContent="तयार होत आहे…";
   try{await pnVilExcel(x.v)}catch(e){document.getElementById("pnVE").textContent="एक्सेल तयार झाली नाही — इंटरनेट चालू आहे का ते तपासा."}b.disabled=false;b.textContent=t})}}
/* ===== क्र. २, ३, ४ (तहसीलदार उत्पन्न दाखला अर्ज, नॉन क्रीमी लेयर, रहिवासी) : जुनी प्रक्रिया काढली — नवीन प्रक्रिया नंतर येथे येईल.
   जुना कोड (tPrep / aPrep) फक्त बंद ठेवला आहे, म्हणजे बाकी वेबसाईटला धक्का लागत नाही. */
window.newProc=(()=>{
 /* ===== क्र. २, ३, ४ : महाराष्ट्र शासनाच्या "आपले सरकार" वेबसाईटवरून दाखले =====
    ॲपमध्ये : आपले सरकार वेबसाईट ॲपच्या आत (७/१२ प्रमाणे) — रंग, लोगो तसाच; फक्त नोंदणीचा भाग दिसतो.
    जुन्या ॲपमध्ये / वेबसाईटवर : तीच शासकीय वेबसाईट नवीन टॅबमध्ये. (जुना tPrep / aPrep कोड बंद ठेवला आहे.) */
 const AS="https://aaplesarkar.mahaonline.gov.in",REG=AS+"/mr/Registration/Register";
 const inApp=()=>{try{if(/[?&](src=twa|app=android)/.test(location.search))sessionStorage.setItem("tbApp","1");return sessionStorage.getItem("tbApp")==="1"||document.referrer.indexOf("android-app://com.talathibhausaheb.app")===0}catch(x){return false}};
 inApp();
 /* "tbaaple" फक्त नवीन ॲपला (१.१० पासून) समजते; जुने ॲप असल्यास तीच वेबसाईट आपोआप ब्राउझरमध्ये उघडते */
 /* ॲपमधील शासकीय पानातून "बाहेर पडा" / Back ने परत आल्यावर थेट मुख्य पान */
 window.tbHome=()=>{let gone=0;const f=()=>{if(document.hidden){gone=1;return}if(!gone)return;document.removeEventListener("visibilitychange",f);location.hash="#home";scrollTo(0,0)};document.addEventListener("visibilitychange",f);setTimeout(()=>{if(!gone)document.removeEventListener("visibilitychange",f)},8000)};
 const openAS=(u,k,doc)=>{if(window.TB&&window.TB.asOpen){window.TB.asOpen(u);return}if(inApp()){window.tbHome&&tbHome();location.href="intent://open?k="+(k||"reg")+"&u="+encodeURIComponent(u)+"#Intent;scheme=tbaaple;package=com.talathibhausaheb.app;S.browser_fallback_url="+encodeURIComponent(u)+(doc?";S.tbinc="+encodeURIComponent(doc):"")+";end";return}
  const w=window.open(u,"aaplesarkar");if(w){try{w.focus()}catch(x){}}else location.href=u};
 window.tbOpenAS=openAS;
 /* ===== ॲप १.१४ : "तहसीलदार उत्पन्न दाखला" ॲपच्या स्वतःच्या खिडकीत (WV). कागदपत्रे फक्त याच फोनमध्ये ॲपला दिली जातात;
    लॉग इन नंतर ॲप शासकीय फॉर्म भरते व तीच कागदपत्रे जोडते. वेबसाईटवर (ब्राउझरमध्ये) काही बदल नाही. ===== */
 const WV=!!(window.TB&&window.TB.docPut);window.tbInApp=()=>inApp()||WV;
 if(WV)document.documentElement.classList.add("tbWV");
 else document.addEventListener("click",e=>{const l=e.target.closest&&e.target.closest('a[href="#tahsil"],a[href="#ncl"]');if(!l||!inApp())return;e.preventDefault();e.stopPropagation();openAS(AS+"/mr",l.getAttribute("href")==="#ncl"?"ncl":"inc")},true);
 const b64=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(",")[1]);r.onerror=no;r.readAsDataURL(b)});
 const give=async k=>{if(!WV)return;try{const o=[];for(const x of D[k]||[])o.push(x.pdf?{t:"application/pdf",b:await b64(x.pdf)}:{t:"image/jpeg",b:x.jpg.split(",")[1]});window.TB.docPut(k,JSON.stringify(o))}catch(e){}};
 const NEED={tahsil:[["adh","आधार कार्ड"],["pan","पॅन कार्ड"],["income","उत्पन्न अहवाल"]],ncl:[["adh","आधार कार्ड"],["inc3","तहसीलदार उत्पन्न दाखला (३ वर्षांचा)"],["caste","जातीचा दाखला"]]};
 /* २२ डिसें. २०२६ : "लवकरच सुरू होईल" चे फोल्डर तात्पुरते काढले. परत दाखवण्यासाठी OTHER_ON=true करा */
 const OTHER_ON=false,OTHER=!OTHER_ON?[]:[["🏠","वय, राष्ट्रीयत्व व अधिवास दाखला"],["🏡","रहिवासी दाखला (तात्पुरता)"],["📜","जातीचा दाखला"],["🍚","नवीन रेशन कार्ड"],["➕","रेशन कार्डमध्ये नाव वाढवणे"],["➖","रेशन कार्डमधून नाव कमी करणे"],["✏️","रेशन कार्डमधील नाव दुरुस्ती"],["📍","रेशन कार्डवरील पत्ता बदल"],["🗂️","दुय्यम (डुप्लिकेट) रेशन कार्ड"],["👴","ज्येष्ठ नागरिक दाखला"],["🌾","शेतकरी असल्याचा दाखला"],["🌱","अल्पभूधारक शेतकरी दाखला"],["🚫","भूमिहीन दाखला"],["💰","ऐपत (पत) दाखला"],["📄","सत्यप्रत (प्रमाणित प्रत)"],["✍️","सर्वसाधारण प्रतिज्ञापत्र"],["⛰️","डोंगरी भागातील रहिवासी दाखला"],["🎭","सांस्कृतिक कार्यक्रम परवानगी"],["👶","जन्म दाखला"],["🕯️","मृत्यू दाखला"],["💍","विवाह नोंदणी दाखला"],["🏷️","दारिद्र्य रेषेखालील (BPL) दाखला"],["🧾","ग्रामपंचायत थकबाकी नसल्याचा दाखला"],["🧓","निराधार वृद्धापकाळ दाखला"],["🏘️","कर आकारणी (असेसमेंट) दाखला"]];
 const SRC=`<p class="note" style="font-size:14px;margin:12px 0 0">ℹ️ हे दाखले <b>महाराष्ट्र शासनाच्या “आपले सरकार” वेबसाईटवरून</b> (<b>aaplesarkar.mahaonline.gov.in</b>) मिळतात — नोंदणी, अर्ज, शुल्क व दाखला सर्व याच शासकीय वेबसाईटवर होतात. तलाठी भाऊसाहेब हे खासगी ॲप आहे, शासकीय नाही; ते फक्त ही शासकीय वेबसाईट सोप्या पद्धतीने उघडून देते. दाखला शासकीय अधिकाऱ्यांच्या डिजिटल स्वाक्षरीनेच मिळतो.</p>`;
 /* नोंदणी व लॉग इन : फक्त क्रमांक व बटण (सूचना काढल्या — २२ डिसें. २०२६) */
 const STEP=(n,at,t)=>`<div class="card asS"><span class="step">${n}</span><button type="button" class="btn g" ${at}>${t}</button></div>`;
 const STEPS=(a,b)=>STEP(a,"data-asreg","📝 नवीन नोंदणी करा (OTP द्वारे)")+STEP(b,"data-aslogin","🔑 आधीच नोंदणी केली आहे? लॉग इन करा");
 /* १. कागदपत्रे अपलोड करा : फक्त याच मोबाईलमध्ये (IndexedDB) जतन — सर्व्हरवर जात नाहीत. दोन्ही दाखल्यांसाठी एकदाच. */
 const DOCS=[{k:"selfie",t:"स्वतःचा सेल्फी",cam:"user",one:1,img:1},{k:"income",t:"तलाठी उत्पन्न अहवाल किंवा स्वयंघोषणापत्र",only:"tahsil"},{k:"inc3",t:"तहसीलदार उत्पन्न दाखला (३ वर्षांचा)",only:"ncl"},{k:"caste",t:"जातीचा दाखला",only:"ncl"},{k:"adh",t:"आधार कार्ड",s:"पुढील बाजू, त्यानंतर मागील बाजूचा फोटो काढा",max:2},{k:"pan",t:"पॅन कार्ड",one:1},{k:"ration",t:"रेशन कार्ड किंवा ७/१२",s:"पुढील बाजू, त्यानंतर मागील बाजूचा फोटो काढा"}];
 const FLAT=DOCS;
 const DB={open:()=>new Promise((ok,no)=>{try{const q=indexedDB.open("tb-asdocs",1);q.onupgradeneeded=()=>q.result.createObjectStore("d");q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}catch(e){no(e)}}),
  run:async(m,fn)=>{const db=await DB.open();try{return await new Promise((ok,no)=>{const t=db.transaction("d",m),r=fn(t.objectStore("d"));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{db.close()}}};
 let D={},loaded=false,errs={};
 /* ===== ऑटोमॅटिक रिसायझर : सेल्फी १६०×२०० पिक्सेल, ६–१९ KB; कागदपत्रांचे फोटो ८०–४९० KB (JPEG) ===== */
 const KB=1024,SELF=[6*KB,19*KB],DOC=[80*KB,490*KB],jb=u=>{const b=u.length-u.indexOf(",")-1;return b*3/4-(u.endsWith("==")?2:u.endsWith("=")?1:0)};
 const inR=(n,R)=>n>=R[0]&&n<=R[1];
 const draw=(src,w,h,sx,sy,sw,sh)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality="high";x.drawImage(src,sx,sy,sw,sh,0,0,c.width,c.height);return c};
 /* फोटो साधा असल्याने किमान KB पेक्षा लहान राहिला तर JPEG मधील टिप्पणी-भागात रिकामी जागा भरणे (चित्र बदलत नाही) */
 const pad=(u,min)=>{let n=min-jb(u);if(n<=0)return u;const b=atob(u.slice(u.indexOf(",")+1));let seg="";n+=16;while(n>0){const k=Math.min(n,60000);seg+="\xff\xfe"+String.fromCharCode((k+2)>>8,(k+2)&255)+" ".repeat(k);n-=k+4}return "data:image/jpeg;base64,"+btoa(b.slice(0,2)+seg+b.slice(2))};
 /* मोठा फोटो टप्प्याटप्प्याने लहान केला की चेहरा स्पष्ट राहतो */
 const selfieFit=im=>{const W=im.width,H=im.height,a=160/200;let sw=W,sh=W/a;if(sh>H){sh=H;sw=H*a}let c=draw(im,Math.min(sw,1280),Math.min(sw,1280)/a,(W-sw)/2,(H-sh)*.35,sw,sh);
  while(c.width>320)c=draw(c,c.width/2,c.height/2,0,0,c.width,c.height);c=draw(c,160,200,0,0,c.width,c.height);
  let u="";for(const q of [.97,.94,.9,.85,.8,.7,.6,.5,.4,.3,.2]){u=c.toDataURL("image/jpeg",q);if(jb(u)<=SELF[1])break}return pad(u,SELF[0])};
 const docFit=im=>{const W=im.width,H=im.height,M=Math.max(W,H);let side=Math.min(M,2200),u="";
  for(let t=0;t<12;t++){const c=draw(im,W*side/M,H*side/M,0,0,W,H);for(const q of [.92,.85,.78,.7,.62,.55]){u=c.toDataURL("image/jpeg",q);if(jb(u)<=DOC[1])break}if(jb(u)<=DOC[1])break;side*=.85}
  for(let t=0;t<4&&jb(u)<DOC[0]&&side<2000;t++){side=Math.min(2000,side*1.35);const v=draw(im,W*side/M,H*side/M,0,0,W,H).toDataURL("image/jpeg",.95);if(jb(v)>DOC[1])break;u=v}
  return pad(u,DOC[0])};
 const imgOf=u=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=u});
 const fitFile=async(f,k)=>{const u=URL.createObjectURL(f);try{const im=await imgOf(u);return k==="selfie"?selfieFit(im):docFit(im)}finally{URL.revokeObjectURL(u)}};
 /* PDF ८०–४९० KB बाहेर असल्यास त्याच्या पानांचे फोटो करून त्याच साईजमध्ये आणणे */
 const PJ="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
 const pdfPages=async(f,max)=>{try{await loadLib(PJ+"pdf.min.js");pdfjsLib.GlobalWorkerOptions.workerSrc=PJ+"pdf.worker.min.js"}catch(e){throw 3}
  let doc;try{doc=await pdfjsLib.getDocument({data:await f.arrayBuffer(),cMapUrl:"https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/",cMapPacked:true}).promise}catch(e){throw e&&e.name==="PasswordException"?4:0}
  const out=[];try{for(let i=1;i<=Math.min(max,doc.numPages);i++){const pg=await doc.getPage(i),v=pg.getViewport({scale:1}),vp=pg.getViewport({scale:2000/Math.max(v.width,v.height)}),c=document.createElement("canvas");c.width=Math.round(vp.width);c.height=Math.round(vp.height);await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;out.push({jpg:docFit(c)})}}finally{doc.destroy()}return out};
 window.pdfToJpg=(f,n)=>pdfPages(f,n);
 const load=async()=>{for(const d of FLAT){try{const v=await DB.run("readonly",st=>st.get(d.k));if(v&&v.length&&!D[d.k]){D[d.k]=v;let ch=false;for(const x of v)if(x.jpg&&!inR(jb(x.jpg),d.k==="selfie"?SELF:DOC)){const im=await imgOf(x.jpg);x.jpg=d.k==="selfie"?selfieFit(im):docFit(im);ch=true}if(ch)await keep(d.k)}}catch(e){}}loaded=true;if(WV)for(const d of FLAT)await give(d.k)};
 const keep=k=>DB.run("readwrite",st=>D[k]&&D[k].length?st.put(D[k],k):st.delete(k));
 window.asDocs=()=>D;
 /* स्वयंघोषणापत्र (PDF) तहसीलदार अर्जाच्या फोल्डरमध्ये */
 window.asPut=async(pdf,name)=>{name=name||"स्वयंघोषणापत्र.pdf";if(!loaded)await load();
  const conv=async(f,max)=>inR(f.size,DOC)?[{pdf:f,name}]:(await pdfPages(f,max)).map(x=>({...x,name})),set=async(k,L)=>{if(!L.length)return;const old=D[k];D[k]=L;delete errs[k];try{await keep(k)}catch(e){D[k]=old;throw e}await give(k)};
  await set("income",await conv(pdf,1));};
 /* तलाठी यांनी दिलेला दाखला (PDF) या फोल्डरमध्ये */
 const TN="तलाठी उत्पन्न दाखला.pdf";
 const tahPut=async a=>{const b=await pdfBlob(a,a.mode||1);await window.asPut(b,TN);return b};
 /* माझे दाखले → तहसीलदार पान. ॲपच्या मुख्य भागातून : ॲपची दाखल्याची खिडकी वेगळी साठवण वापरते, म्हणून PDF सोबत दिली जाते (ॲप १.२३+) */
 window.tahSend=async a=>{const b=await tahPut(a);window._tahMsg=1;if(WV||!inApp()){if(location.hash==="#tahsil")render("tahsil");else location.hash="tahsil";scrollTo(0,0);return null}
  const d=await b64(b),go=()=>openAS(AS+"/mr","inc",d);go();await new Promise(k=>setTimeout(k,1800));return document.hidden?null:go};
 const CAM=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>`;
 const ups=d=>`<span class="asU"><label class="btn g">${CAM}कॅमेरा<input type="file" accept="image/*" capture="${d.cam||"environment"}" data-asf="${d.k}" aria-label="${d.t} — कॅमेरा"></label><label class="btn o">अपलोड<input type="file" accept="image/*${d.img?"":",application/pdf"}" ${d.one?"":"multiple"} data-asf="${d.k}" aria-label="${d.t} — अपलोड"></label></span>`;
 /* डाउनलोड होणाऱ्या फाईलचे नाव = कागदपत्राचे नाव */
 const FN={selfie:"स्वतःचा सेल्फी",income:"तलाठी उत्पन्न अहवाल",inc3:"तहसीलदार उत्पन्न दाखला ३ वर्षे",caste:"जातीचा दाखला",adh:"आधार कार्ड",pan:"पॅन कार्ड",ration:"रेशन कार्ड"};
 const dlName=(d,i)=>{const L=D[d.k]||[],x=L[i]||{},b=["स्वयंघोषणापत्र.pdf",TN].includes(x.name)?x.name.slice(0,-4):FN[d.k]||d.t;return b+(L.length<2?"":d.s&&L.length===2?(i?" मागील बाजू":" पुढील बाजू"):" "+mr(i+1))};
 const dl=async(d,i)=>{const x=D[d.k][i],b=x.pdf||await(await fetch(x.jpg)).blob(),n=dlName(d,i)+(x.pdf?".pdf":".jpg");
  if(window.TB&&TB.saveFile){TB.saveFile(await b64(b),n,x.pdf?"application/pdf":"image/jpeg");return}await saveFile(b,n)};
 const got=d=>{const L=D[d.k]||[];return (L.length?`<span class="asG">${L.map((x,i)=>`<span class="asT"><button type="button" class="v" data-asv="${d.k}|${i}" aria-label="${d.t} पहा">${x.pdf?"PDF":`<img src="${x.jpg}" alt="">`}</button><button type="button" class="x" data-asx="${d.k}|${i}" aria-label="${d.t} काढा">✕</button><small>${mr(Math.round((x.pdf?x.pdf.size:jb(x.jpg))/KB))} KB</small><button type="button" class="dl" data-asd="${d.k}|${i}" aria-label="${dlName(d,i)} डाउनलोड करा">📥 डाउनलोड</button></span>`).join("")}</span>`:"")+(errs[d.k]?`<span class="asE">${errs[d.k]}</span>`:"")};
 const ok=d=>D[d.k]&&D[d.k].length?" asOk":"";
 /* इम्पोर्ट : तलाठी यांनी दिलेला उत्पन्न दाखला (शेतकऱ्याचे लॉग इन ; तलाठी लॉग इन असल्यास त्यांनी दिलेले दाखले) */
 let IM=0,imT=0,imN=0;const imL=()=>(sess.talathi?apps:apps.filter(a=>a.by===sess.farmer)).filter(tahOK).slice().reverse().slice(0,15);
 const impHTML=()=>{let h="";if(IM){if(!sess.farmer&&!sess.talathi)h=`<p style="margin:0 0 6px;font-weight:700">ज्या मोबाईल नंबरने तलाठी दाखल्याचा अर्ज केला, त्या नंबरने लॉग इन करा.</p>${fLoginHTML("ti")}`;else if(sess.farmer&&!fOK(sess.farmer))h=fGateHTML("tg",sess.farmer);
   else{const L=imL();h=L.length?L.map(a=>`<button type="button" class="btn g" data-asi="${esc(a.no)}" style="width:100%;margin:0 0 6px;min-height:46px;line-height:1.3;white-space:normal">${esc(a.nm)} — अर्ज क्र. ${esc(mr(a.no))} जोडा</button>`).join(""):imN<8?`<p style="margin:0">⏳ दाखले शोधत आहे…</p>`:`<p style="margin:0 0 6px">या मोबाईल नंबरवर तलाठी यांनी डिजिटल सहीने दिलेला दाखला अजून नाही.</p><a class="btn o" href="#income" style="width:100%">तलाठी उत्पन्न दाखल्यासाठी अर्ज करा</a>`}}
  return `<div style="flex:1 0 100%"><button type="button" class="btn y" id="asI" aria-expanded="${!!IM}" style="width:100%;min-height:44px;margin:4px 0 0;font-size:15px;line-height:1.25;white-space:normal;padding:4px 10px">📥 तलाठी यांनी दिलेला उत्पन्न दाखला इम्पोर्ट करा</button>${IM?`<div id="asIb" style="border:2px solid var(--line);border-radius:12px;padding:10px;margin:6px 0 0">${h}<div class="err" id="asIe"></div></div>`:""}${window._tahMsg&&(D.income||[]).some(x=>x.name===TN)?`<div class="ok" style="margin:6px 0 0;padding:6px 10px">✓ तलाठी दाखला जोडला. आता बाकीची कागदपत्रे जोडा.</div>`:""}</div>`};
 const impBind=(box,p)=>{const B=document.getElementById("asI");if(!B)return;clearTimeout(imT);const again=()=>{if(document.getElementById("asI"))render(p)};
  const put=async a=>{const E=document.getElementById("asIe"),O=D.income||[];if(O.length&&!confirm("आधी जोडलेले कागदपत्र काढून त्या जागी हा तलाठी दाखला ठेवायचा?"))return;box.querySelectorAll("[data-asi]").forEach(b=>{b.disabled=true;if(b.dataset.asi===a.no)b.textContent="दाखला जोडत आहे… थोडे थांबा"});
   try{await tahPut(a);IM=0;window._tahMsg=1;render(p)}catch(e){console.warn("imp",e);render(p);const e2=document.getElementById("asIe");if(e2)e2.textContent="दाखला जोडता आला नाही. इंटरनेट तपासून पुन्हा दाबा."}};
  B.onclick=()=>{IM=IM?0:1;imN=0;render(p)};if(!IM)return;
  fLoginBind("ti",m=>{fOkSet(m);imN=0;again()});if(sess.farmer&&!fOK(sess.farmer))fGateBind("tg",sess.farmer,()=>{imN=0;again()});
  box.querySelectorAll("[data-asi]").forEach(b=>b.onclick=()=>{const a=apps.find(y=>y.no===b.dataset.asi);if(a)put(a)});
  /* लॉग इन नंतर यादी सर्व्हरवरून यायला १–४ सेकंद लागतात */
  if((sess.talathi||sess.farmer&&fOK(sess.farmer))&&!imL().length&&imN<8)imT=setTimeout(()=>{imN++;again()},600)};
 const docsCard=p=>`<div class="card asD"><h3><span class="step">१</span>कागदपत्रे अपलोड करा <small class="asN">(कागदपत्रे अपलोड केल्याशिवाय अर्ज करता येणार नाही)</small></h3>${DOCS.filter(d=>!d.only||d.only===p).map(d=>`<div class="asR${ok(d)}"><b${d.s?` class="asL"`:""}>${d.t}${d.s?" "+d.s:""}</b>${ups(d)}${d.k==="income"?impHTML():""}${got(d)}</div>`).join("")}</div>`;
 const bindDocs2=(box,p)=>{
  box.querySelectorAll("[data-asf]").forEach(inp=>inp.onchange=async()=>{const k=inp.dataset.asf,d=FLAT.find(x=>x.k===k),fs=[...inp.files];if(!fs.length)return;delete errs[k];inp.closest("label").style.opacity=.5;
   const add=[];try{for(const f of fs){if(!d.img&&(f.type==="application/pdf"||/\.pdf$/i.test(f.name))){if(f.size>20e6)throw 1;if(inR(f.size,DOC)&&!(await f.text()).includes("/Encrypt"))add.push({pdf:f.slice(0,f.size,"application/pdf"),name:f.name});else add.push(...await pdfPages(f,d.one?1:d.max||10))}
     else{const j=await fitFile(f,k);if(!okImg(j))throw 0;add.push({jpg:j})}}
    const old=D[k];D[k]=d.one?add.slice(0,1):(old||[]).concat(add);if(d.max&&D[k].length>d.max){D[k]=D[k].slice(0,d.max);errs[k]="दोन्ही बाजू झाल्या आहेत — बदलण्यासाठी ✕ दाबा"}
    try{await keep(k)}catch(e){D[k]=old;throw 2}await give(k)}
   catch(e){errs[k]=e===1?"फाईल २० MB पेक्षा मोठी आहे":e===3?"इंटरनेट तपासा":e===4?"PDF ला पासवर्ड आहे — फोटो काढा":e===2?"मोबाईलमध्ये जतन झाले नाही":"फाईल उघडता आली नाही"}
   render(p)});
  box.querySelectorAll("[data-asx]").forEach(b=>b.onclick=async()=>{const[k,i]=b.dataset.asx.split("|");D[k].splice(+i,1);try{await keep(k)}catch(e){}await give(k);render(p)});
  box.querySelectorAll("[data-asd]").forEach(b=>b.onclick=async()=>{const[k,i]=b.dataset.asd.split("|"),t=b.textContent;b.disabled=true;b.textContent="थांबा…";try{await dl(FLAT.find(x=>x.k===k),+i);b.textContent="✓ झाले"}catch(e){b.textContent="पुन्हा दाबा"}setTimeout(()=>{b.disabled=false;b.textContent=t},2500)});
  box.querySelectorAll("[data-asv]").forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.asv.split("|"),x=D[k][+i];
   if(x.pdf){const u=URL.createObjectURL(x.pdf),a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";a.click();setTimeout(()=>URL.revokeObjectURL(u),60000);return}
   const o=document.createElement("div");o.className="asZ";o.innerHTML=`<img src="${x.jpg}" alt=""><button type="button" class="btn y">बंद करा</button>`;o.onclick=()=>o.remove();document.body.appendChild(o)})};
 /* ===== तयार झालेला तहसीलदार उत्पन्न दाखला : ॲप (१.२३+) शासकीय पानावरून आपोआप आणून येथे ठेवते ; ब्राउझरमध्ये डाउनलोड केलेली PDF जोडता येते. फक्त याच फोनमध्ये ===== */
 let CT=[];const NAT=()=>!!(window.TB&&TB.certList),b2b=(b,t)=>{const x=atob(b),u=new Uint8Array(x.length);for(let i=0;i<x.length;i++)u[i]=x.charCodeAt(i);return new Blob([u],{type:t})};
 const certLoad=async()=>{try{CT=NAT()?JSON.parse(TB.certList()||"[]"):(await DB.run("readonly",st=>st.get("cert")))||[]}catch(e){CT=[]}};
 window.tahCerts=()=>CT;window.tahCertLoad=()=>certLoad().then(()=>CT.length);window.tahCertSave=async i=>{const x=CT[i],b=certBlob(x);if(window.TB&&TB.saveFile)TB.saveFile(await b64(b),certName(x),"application/pdf");else await saveFile(b,certName(x))};
 const certBlob=x=>x.pdf||b2b(TB.certGet(x.id),"application/pdf"),certName=x=>"तहसीलदार उत्पन्न दाखला"+(x.id?" "+x.id:"")+".pdf";
 const certCard=()=>`<div class="card asD" id="asC"><h3>📁 तहसीलदारांचा तयार झालेला उत्पन्न दाखला${CT.length?` <span class="pill p">${mr(CT.length)}</span>`:""}</h3>
  ${CT.map((x,i)=>`<div class="asR"><b>उत्पन्न दाखला${x.at?`<br><small style="font-weight:400;color:var(--mute)">${esc(x.at)}</small>`:""}</b><span class="asU"><button type="button" class="btn o" data-cv="${i}">पहा</button><button type="button" class="btn g" data-cd="${i}">📥 डाउनलोड</button><button type="button" class="btn o" data-cx="${i}" aria-label="दाखला काढा">✕</button></span></div>`).join("")||`<p style="margin:4px 0 6px;font-size:15px;line-height:1.4">${NAT()?"दाखला तयार झाल्यावर वरील “लॉग इन करा” मधून लॉग इन करा. दाखला आपोआप डाउनलोड होऊन येथे येईल.":"अजून दाखला नाही."}</p>`}
  ${NAT()?"":`<label class="btn o" style="width:100%;position:relative;margin:4px 0 6px;cursor:pointer">📎 डाउनलोड केलेला दाखला (PDF) येथे ठेवा<input type="file" accept="application/pdf" id="asCf" style="position:absolute;width:1px;height:1px;opacity:0"></label>`}<div class="err" id="asCe"></div></div>`;
 const bindCert=(box,p)=>{const E=t=>{const e=document.getElementById("asCe");if(e)e.textContent=t},on=(k,f)=>box.querySelectorAll("[data-"+k+"]").forEach(b=>b.onclick=()=>f(CT[+b.dataset[k]],+b.dataset[k]).catch(()=>E("दाखला उघडता आला नाही — पुन्हा प्रयत्न करा.")));
  const save=async x=>{const b=certBlob(x);if(window.TB&&TB.saveFile)TB.saveFile(await b64(b),certName(x),"application/pdf");else await saveFile(b,certName(x))};
  on("cd",save);on("cv",async x=>{if(window.TB&&TB.saveFile)return save(x);const u=URL.createObjectURL(certBlob(x)),a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";a.click();setTimeout(()=>URL.revokeObjectURL(u),60000)});
  on("cx",async(x,i)=>{if(!confirm("हा दाखला या फोनमधील फोल्डरमधून काढायचा?"))return;if(NAT())TB.certDel(x.id);else{CT.splice(i,1);await DB.run("readwrite",st=>st.put(CT,"cert"))}await certLoad();render(p)});
  const f=document.getElementById("asCf");if(f)f.onchange=async()=>{const x=f.files[0];if(!x)return;if(!/pdf$/i.test(x.type||x.name)||x.size>10e6)return E("फक्त PDF फाईल (१० MB पर्यंत) निवडा.");const d=new Date(),z=n=>String(n).padStart(2,"0"),m=x.name.match(/\d{12,}/);
   const L=[{id:m?m[0]:"",at:mr(`${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()}`),pdf:x.slice(0,x.size,"application/pdf")},...CT.filter(c=>!m||c.id!==m[0])].slice(0,10);try{await DB.run("readwrite",st=>st.put(L,"cert"));CT=L;render(p)}catch(e){E("जतन झाले नाही — फोनमध्ये जागा कमी आहे.")}}};
 /* शासकीय पानावरून परत आल्यावर फोल्डर ताजा करणे */
 const certBack=()=>{if(document.hidden||location.hash!=="#tahsil"||!NAT())return;const n=CT.length;certLoad().then(()=>{if(CT.length!==n)render("tahsil")})};document.addEventListener("visibilitychange",certBack);addEventListener("pageshow",certBack);
 const SOON=t=>`<div class="card" style="border:2px dashed var(--p);margin:0 0 12px;text-align:center;padding:18px 12px"><div style="font-size:40px">🛠️</div><p style="font-size:18px;font-weight:800;margin:6px 0 4px">${t||"लवकरच सुरू होईल"}</p><p style="font-size:14px;color:var(--mute);margin:0">ही सेवा लवकरच याच ठिकाणी सुरू होईल.</p></div>`;
 const T={tahsil:"तहसीलदार उत्पन्न दाखला",ncl:"नॉन क्रीमी लेयर दाखला",rahiwasi:"इतर दाखले"};
 let open=-1;
 const html=p=>{const head=`<h1 style="color:#fff;margin-bottom:10px">${T[p]}</h1>`;
  if(p!=="rahiwasi")return head+docsCard(p)+STEPS("२","३")+(p==="tahsil"?certCard():"")+SRC;
  return head+STEPS("१","२")+
   (OTHER.length?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px">${OTHER.map((x,i)=>`<div class="card" style="margin:0;padding:0;overflow:hidden"><button type="button" data-oth="${i}" style="all:unset;box-sizing:border-box;width:100%;display:flex;gap:10px;align-items:center;padding:14px;cursor:pointer;font-size:17px;font-weight:700"><span style="font-size:28px">📁</span><span style="flex:1">${x[0]} ${x[1]}</span><span style="color:var(--mute)">${open===i?"▴":"▾"}</span></button>${open===i?`<div style="padding:0 12px 12px">${SOON()}</div>`:""}</div>`).join("")}</div><p style="color:#fff;margin:12px 0 0;font-size:15px">वरील प्रत्येक दाखला महाराष्ट्र शासनाच्या आपले सरकार वेबसाईटवरून मिळेल. सर्व दाखल्यांसाठी एकच नोंदणी पुरते.</p>`:"")+SRC};
 const render=p=>{const sec=document.getElementById("p-"+p);if(!sec)return;
  [...sec.children].forEach(x=>{if(x.id!=="np-"+p)x.hidden=true});
  let box=document.getElementById("np-"+p);if(!box){sec.insertAdjacentHTML("afterbegin",`<div id="np-${p}" class="band"><div class="wrap" style="max-width:900px"></div></div>`);box=document.getElementById("np-"+p)}
  box.firstElementChild.innerHTML=html(p);
  if(p!=="rahiwasi"){bindDocs2(box,p);impBind(box,p);if(p==="tahsil")bindCert(box,p);if(!loaded)Promise.all([load(),certLoad()]).then(async()=>{if(WV&&TB.incTake)try{const x=TB.incTake();if(x){await window.asPut(b2b(x,"application/pdf"),TN);window._tahMsg=1}}catch(e){}render(p)})}
  box.querySelectorAll("[data-asreg]").forEach(b=>b.onclick=()=>openAS(REG,p==="ncl"?"ncl":"reg"));
  box.querySelectorAll("[data-aslogin]").forEach(b=>b.onclick=()=>{if(WV&&NEED[p]){const m=NEED[p].filter(x=>!(D[x[0]]&&D[x[0]].length)).map(x=>x[1]);if(m.length&&!confirm("अजून अपलोड केले नाही : "+m.join(", ")+".\n\nही कागदपत्रे नसल्यास फॉर्म आपोआप भरणार नाही. तरीही पुढे जायचे?"))return}openAS(AS+"/mr",p==="ncl"?"ncl":"login")});
  box.querySelectorAll("[data-oth]").forEach(b=>b.onclick=()=>{const i=+b.dataset.oth;open=open===i?-1:i;render(p)})};
 return render})();
/* ===== 🛒 शेतकरी बाजार ===== */
{const BK="tb-bazar-v1";const today=()=>{const d=new Date(),z=n=>String(n).padStart(2,"0");return mr(`${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()}`)};let B=[];try{B=JSON.parse(localStorage.getItem(BK)||"[]")}catch(e){B=[]}
 const saveB=()=>{try{localStorage.setItem(BK,JSON.stringify(B));return true}catch(e){return false}};
 const CAT=[
  ["dhanya","🌾","धान्य व कडधान्य",["गहू","ज्वारी","बाजरी","मका","हरभरा","तूर","मूग","उडीद","सोयाबीन","भात","कापूस","भुईमूग","इतर"],["क्विंटल","किलो","पोते"],["विक्री"]],
  ["bhaji","🥬","भाजीपाला",["कांदा","टोमॅटो","बटाटा","मिरची","वांगी","कोबी","फ्लॉवर","भेंडी","लसूण","आले","कोथिंबीर","मेथी","पालक","काकडी","गवार","इतर"],["किलो","क्विंटल","क्रेट","नग"],["विक्री"]],
  ["phal","🍇","फळे",["डाळिंब","द्राक्ष","केळी","आंबा","पेरू","सीताफळ","पपई","संत्रा","मोसंबी","लिंबू","चिकू","बोर","टरबूज","खरबूज","इतर"],["किलो","क्विंटल","क्रेट","डझन","टन"],["विक्री"]],
  ["dudh","🥛","दूध व दुग्धजन्य",["गाईचे दूध","म्हशीचे दूध","तूप","दही","ताक","पनीर","खवा","इतर"],["लिटर","किलो"],["विक्री","रोज पुरवठा"]],
  ["jana","🐄","जनावरे, चिकन व मटण",["गाय","म्हैस","बैल","वासरू","शेळी","बोकड (मटण)","मेंढी (मटण)","ब्रॉयलर कोंबडी (चिकन)","गावरान कोंबडी","अंडी","इतर"],["नग","किलो","शेकडा"],["विक्री"]],
  ["avjar","🚜","अवजारे / ट्रॅक्टर",["ट्रॅक्टर","रोटाव्हेटर","नांगर","कल्टीव्हेटर","पेरणी यंत्र","फवारणी पंप","थ्रेशर","हार्वेस्टर","ट्रॉली","पाईप / ठिबक संच","इतर"],["तास","एकर","दिवस","नग"],["भाड्याने","विक्री"]],
  ["biyane","🌱","बियाणे / रोपे",["कांद्याचे रोप","कांदा बी","भाजीपाला रोपे","फळझाड रोपे","ऊस बेणे","सोयाबीन बियाणे","हरभरा बियाणे","इतर"],["किलो","नग","टन"],["विक्री"]],
  ["chara","🌿","चारा / कडबा / ऊस",["कडबा","मका चारा","घास (लसूणघास)","हिरवा चारा","भुसा","मुरघास","ऊस","इतर"],["टन","पेंढी","किलो","गुंठा"],["विक्री"]],
  ["majur","👷","शेतमजूर / कामे",["काढणी","खुरपणी","फवारणी","ऊसतोड","कांदा लागवड","पेरणी","सर्व शेतीकामे","इतर"],["दिवस","एकर","तास"],["मजूर उपलब्ध","मजूर हवे"]],
  ["itar","🧺","इतर",["शेणखत","गांडूळ खत","ठिबक संच","पाण्याची मोटर","रोपे व कलमे","वाहने","गूळ","इतर"],["नग","किलो","क्विंटल","टन","ट्रॉली","दिवस"],["विक्री","भाड्याने"]]];
 const C=k=>CAT.find(c=>c[0]===k)||CAT[0];
 let st={pick:false,all:false,cat:"",tab:"sell",item:"",q:"",vil:"",sort:"new",sold:false,mine:"",form:null,vform:null,open:""};
 const verified=r=>!!(r.fid&&typeof master!=="undefined"&&master.some(x=>x.fid&&(String(x.fid)===String(r.fid)||(fidMk(x.fid)&&fidEq(x.fid,r.fid)&&norm(x.nm)===norm(r.nm)))));
 const rs=n=>"₹"+mr(Number(n).toLocaleString("en-IN"));
 const shrinkTo=(f,m,q)=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);{const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height)};URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",q))};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u});
 const shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const m=960,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);{const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height)};URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.6))};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u});
 const vils=()=>[...new Set(B.map(r=>r.vil).filter(Boolean).concat(typeof VILLAGES!=="undefined"?VILLAGES.slice(0,-1):[]))];
 const DIST=["अहिल्यानगर","अकोला","अमरावती","बीड","भंडारा","बुलढाणा","चंद्रपूर","छत्रपती संभाजीनगर","धाराशिव","धुळे","गडचिरोली","गोंदिया","हिंगोली","जळगाव","जालना","कोल्हापूर","लातूर","मुंबई शहर","मुंबई उपनगर","नागपूर","नांदेड","नंदुरबार","नाशिक","पालघर","परभणी","पुणे","रायगड","रत्नागिरी","सांगली","सातारा","सिंधुदुर्ग","सोलापूर","ठाणे","वर्धा","वाशिम","यवतमाळ"];
 const TALS={"अहिल्यानगर": ["अहिल्यानगर", "अकोले", "जामखेड", "कर्जत", "कोपरगाव", "नेवासा", "पारनेर", "पाथर्डी", "राहाता", "राहुरी", "संगमनेर", "शेवगाव", "श्रीगोंदा", "श्रीरामपूर"], "अकोला": ["अकोला", "अकोट", "तेल्हारा", "बाळापूर", "पातूर", "मूर्तिजापूर", "बार्शीटाकळी"], "अमरावती": ["अमरावती", "भातकुली", "नांदगाव खंडेश्वर", "धारणी", "चिखलदरा", "अचलपूर", "चांदूर बाजार", "मोर्शी", "वरूड", "दर्यापूर", "अंजनगाव सुर्जी", "चांदूर रेल्वे", "धामणगाव रेल्वे", "तिवसा"], "बीड": ["बीड", "आष्टी", "पाटोदा", "शिरूर (कासार)", "गेवराई", "माजलगाव", "वडवणी", "धारूर", "केज", "अंबाजोगाई", "परळी"], "भंडारा": ["भंडारा", "तुमसर", "मोहाडी", "साकोली", "लाखनी", "लाखांदूर", "पवनी"], "बुलढाणा": ["बुलढाणा", "चिखली", "देऊळगाव राजा", "मेहकर", "सिंदखेड राजा", "लोणार", "खामगाव", "शेगाव", "मलकापूर", "मोताळा", "नांदुरा", "जळगाव (जामोद)", "संग्रामपूर"], "चंद्रपूर": ["चंद्रपूर", "बल्लारपूर", "भद्रावती", "वरोरा", "चिमूर", "नागभीड", "ब्रह्मपुरी", "सिंदेवाही", "मूल", "सावली", "पोंभुर्णा", "गोंडपिपरी", "राजुरा", "कोरपना", "जिवती"], "छत्रपती संभाजीनगर": ["छत्रपती संभाजीनगर", "कन्नड", "सोयगाव", "सिल्लोड", "फुलंब्री", "खुलताबाद", "वैजापूर", "गंगापूर", "पैठण"], "धाराशिव": ["धाराशिव", "तुळजापूर", "उमरगा", "लोहारा", "कळंब", "भूम", "परंडा", "वाशी"], "धुळे": ["धुळे", "साक्री", "शिंदखेडा", "शिरपूर"], "गडचिरोली": ["गडचिरोली", "धानोरा", "चामोर्शी", "मुलचेरा", "देसाईगंज (वडसा)", "आरमोरी", "कुरखेडा", "कोरची", "अहेरी", "एटापल्ली", "भामरागड", "सिरोंचा"], "गोंदिया": ["गोंदिया", "तिरोडा", "गोरेगाव", "आमगाव", "सालेकसा", "देवरी", "अर्जुनी मोरगाव", "सडक अर्जुनी"], "हिंगोली": ["हिंगोली", "सेनगाव", "कळमनुरी", "औंढा नागनाथ", "वसमत"], "जळगाव": ["जळगाव", "जामनेर", "एरंडोल", "धरणगाव", "भुसावळ", "यावल", "रावेर", "मुक्ताईनगर", "बोदवड", "पाचोरा", "भडगाव", "चाळीसगाव", "अमळनेर", "पारोळा", "चोपडा"], "जालना": ["जालना", "बदनापूर", "भोकरदन", "जाफराबाद", "परतूर", "मंठा", "अंबड", "घनसावंगी"], "कोल्हापूर": ["करवीर", "कागल", "हातकणंगले", "शिरोळ", "पन्हाळा", "शाहूवाडी", "गगनबावडा", "राधानगरी", "भुदरगड", "आजरा", "गडहिंग्लज", "चंदगड"], "लातूर": ["लातूर", "औसा", "रेणापूर", "निलंगा", "शिरूर अनंतपाळ", "देवणी", "उदगीर", "जळकोट", "अहमदपूर", "चाकूर"], "मुंबई शहर": ["मुंबई शहर"], "मुंबई उपनगर": ["अंधेरी", "बोरिवली", "कुर्ला"], "नागपूर": ["नागपूर (शहर)", "नागपूर (ग्रामीण)", "हिंगणा", "कामठी", "मौदा", "पारशिवनी", "रामटेक", "सावनेर", "कळमेश्वर", "काटोल", "नरखेड", "उमरेड", "कुही", "भिवापूर"], "नांदेड": ["नांदेड", "अर्धापूर", "मुदखेड", "भोकर", "उमरी", "हदगाव", "हिमायतनगर", "किनवट", "माहूर", "कंधार", "लोहा", "मुखेड", "देगलूर", "बिलोली", "नायगाव (खैरगाव)", "धर्माबाद"], "नंदुरबार": ["नंदुरबार", "नवापूर", "शहादा", "तळोदा", "अक्कलकुवा", "अक्राणी (धडगाव)"], "नाशिक": ["नाशिक", "इगतपुरी", "त्र्यंबकेश्वर", "दिंडोरी", "पेठ", "सुरगाणा", "कळवण", "देवळा", "बागलाण (सटाणा)", "मालेगाव", "नांदगाव", "चांदवड", "निफाड", "सिन्नर", "येवला"], "पालघर": ["पालघर", "वसई", "डहाणू", "तलासरी", "जव्हार", "मोखाडा", "विक्रमगड", "वाडा"], "परभणी": ["परभणी", "गंगाखेड", "पाथरी", "जिंतूर", "पूर्णा", "पालम", "सेलू", "सोनपेठ", "मानवत"], "पुणे": ["हवेली", "पुणे शहर", "पिंपरी-चिंचवड", "बारामती", "दौंड", "इंदापूर", "शिरूर", "खेड", "आंबेगाव", "जुन्नर", "मावळ", "मुळशी", "भोर", "राजगड (वेल्हे)", "पुरंदर"], "रायगड": ["अलिबाग", "पेण", "पनवेल", "उरण", "कर्जत", "खालापूर", "सुधागड (पाली)", "रोहा", "माणगाव", "तळा", "श्रीवर्धन", "म्हसळा", "महाड", "पोलादपूर", "मुरुड"], "रत्नागिरी": ["रत्नागिरी", "राजापूर", "लांजा", "संगमेश्वर", "चिपळूण", "खेड", "दापोली", "मंडणगड", "गुहागर"], "सांगली": ["मिरज", "तासगाव", "कवठेमहांकाळ", "जत", "खानापूर (विटा)", "आटपाडी", "कडेगाव", "पलूस", "वाळवा (इस्लामपूर)", "शिराळा"], "सातारा": ["सातारा", "कराड", "पाटण", "वाई", "महाबळेश्वर", "खंडाळा", "फलटण", "माण", "खटाव", "कोरेगाव", "जावळी"], "सिंधुदुर्ग": ["कणकवली", "मालवण", "देवगड", "वैभववाडी", "कुडाळ", "सावंतवाडी", "वेंगुर्ला", "दोडामार्ग"], "सोलापूर": ["उत्तर सोलापूर", "दक्षिण सोलापूर", "अक्कलकोट", "बार्शी", "करमाळा", "माढा", "मोहोळ", "माळशिरस", "सांगोला", "पंढरपूर", "मंगळवेढा"], "ठाणे": ["ठाणे", "कल्याण", "भिवंडी", "उल्हासनगर", "अंबरनाथ", "मुरबाड", "शहापूर"], "वर्धा": ["वर्धा", "सेलू", "देवळी", "आर्वी", "आष्टी", "कारंजा", "हिंगणघाट", "समुद्रपूर"], "वाशिम": ["वाशिम", "मालेगाव", "रिसोड", "मंगरूळपीर", "मानोरा", "कारंजा"], "यवतमाळ": ["यवतमाळ", "बाभूळगाव", "कळंब", "दारव्हा", "दिग्रस", "नेर", "पुसद", "उमरखेड", "महागाव", "आर्णी", "घाटंजी", "केळापूर (पांढरकवडा)", "राळेगाव", "मारेगाव", "झरी जामणी", "वणी"]};
 window._DIST=DIST;window._TALS=TALS;

 /* जिल्हा → तालुका → गाव (LGD यादीतून, टाइप करून शोधा) */
 const lgdVil=(id,ji,ta,cur,cb)=>{const L=ji&&ta&&window.tbLgdSync?tbLgdSync(ji,ta,cb):[];
  return `<input id="${id}" list="${id}L" value="${esc(cur||"")}" autocomplete="off" placeholder="${!ji||!ta?"आधी जिल्हा व तालुका निवडा":(L===null?"⏳ गावांची यादी येत आहे…":"🔍 गाव निवडा")}"><datalist id="${id}L">${(L||[]).map(x=>`<option value="${esc(x.v)}">${x.en&&x.mr?esc(x.en):""}</option>`).join("")}</datalist>`};
 const placeHTML=(p,f,who)=>`${locRow(p+"D",p+"Ta",f.dist,f.tal,{own:1})}<div>
    <div><label for="${p}V">गाव</label>${lgdVil(p+"V",f.dist,f.tal,f.vil,()=>{const o=document.getElementById(p+"V");if(o&&document.getElementById(p+"D").value===f.dist){(p==="bf"?readF:readV)();bzRender()}})}</div></div>
   <div style="background:var(--g2);border-radius:12px;padding:10px;margin-top:10px">
    <b style="font-size:15px">Google Map लोकेशन</b> <small style="color:var(--mute)">(ऐच्छिक — ${who} नकाशावरून थेट पोहोचता येते)</small>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn g sm" id="${p}Gps">📍 माझे सध्याचे ठिकाण घ्या</button><a class="btn o sm" href="https://www.google.com/maps" target="_blank" rel="noopener" style="text-decoration:none">Google Maps उघडा</a></div>
    <div id="${p}Loc" style="font-size:14px;margin-top:6px">${f.lat?`✅ ठिकाण घेतले (${(+f.lat).toFixed(5)}, ${(+f.lng).toFixed(5)}) — <a href="https://www.google.com/maps?q=${f.lat},${f.lng}" target="_blank" rel="noopener">नकाशावर पहा</a> · <a href="#" id="${p}LocX">काढा</a>`:""}</div>
    <label style="margin-top:6px">किंवा Google Maps मधील लोकेशनची लिंक येथे पेस्ट करा</label><input id="${p}M" value="${esc(f.map||"")}" placeholder="https://maps.app.goo.gl/..." inputmode="url">
    <p style="font-size:12px;color:var(--mute);margin:4px 0 0">लोकेशन न दिल्यास गावाच्या नावाने नकाशा उघडेल.</p></div>`;
 /* Google Maps लिंक तपासणी : https:// नसेल तर आपोआप जोडणे; GPS ठिकाण घेतले असेल तर चुकीची लिंक दुर्लक्षित करणे */
 const fixMap=f=>{let m=String(f.map||"").trim();if(!m){f.map="";return true}
  if(!/^https?:\/\//i.test(m)&&/^(www\.)?(maps\.app\.goo\.gl|goo\.gl|maps\.google\.|google\.)/i.test(m))m="https://"+m;
  if(/^https?:\/\/\S+\.\S+/i.test(m)){f.map=m;return true}
  if(f.lat){f.map="";return true}return false};
 const bindPlace=(p,f,read)=>{const g=id=>document.getElementById(p+id);
  g("D").onchange=()=>{read();f.dist=g("D").value;f.tal="";f.vil="";bzRender()};
  g("Ta").onchange=()=>{read();f.tal=g("Ta").value;f.vil="";bzRender()};
  g("Gps").onclick=()=>{read();const L=g("Loc");if(!navigator.geolocation){L.innerHTML='<span class="err">या मोबाईल / ब्राउझरमध्ये लोकेशन मिळत नाही — Google Maps ची लिंक पेस्ट करा.</span>';return}
   L.textContent="लोकेशन घेत आहे…";navigator.geolocation.getCurrentPosition(q=>{f.lat=+q.coords.latitude.toFixed(6);f.lng=+q.coords.longitude.toFixed(6);bzRender()},e=>{L.innerHTML=`<span class="err">लोकेशन मिळाले नाही${e&&e.code===1?" — लोकेशनची परवानगी द्या":""}. मोबाईलचे GPS चालू करा किंवा Google Maps ची लिंक पेस्ट करा.</span>`},{enableHighAccuracy:true,timeout:15000})};
  const lx=g("LocX");if(lx)lx.onclick=e=>{e.preventDefault();read();f.lat=null;f.lng=null;bzRender()}};
 /* नोंद काढताना : लॉग इन असलेली व्यक्ती मालक असेल तर थेट, नाहीतर नोंद टाकताना दिलेला मोबाईल नंबर विचारा */
 const ownerOk=by=>{if(sess.farmer===by||sess.vy===by)return true;const m=prompt("ही नोंद टाकताना दिलेला १० अंकी मोबाईल नंबर टाका :");if(m==null)return false;
  if(en(m).slice(-10)===String(by)){return true}alert("मोबाईल नंबर जुळला नाही — फक्त नोंद टाकणारी व्यक्तीच ती काढू शकते.");return false};
 const mapUrl=r=>r.lat?`https://www.google.com/maps?q=${r.lat},${r.lng}`:(r.map||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([r.vil,r.tal,r.dist||"",'महाराष्ट्र'].filter(Boolean).join(", "))}`);
 const locTxt=r=>`${esc(r.vil)}${r.tal?`, ता. ${esc(r.tal)}`:""}${r.dist?`, जि. ${esc(r.dist)}`:""}`;
 const contact=(r,wa)=>`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px">
    <a class="btn g sm" href="tel:+91${esc(r.by)}" style="justify-content:center;text-decoration:none;white-space:nowrap;padding-inline:4px">📞 कॉल</a><a class="btn sm" href="${wa}" target="_blank" rel="noopener" style="justify-content:center;text-decoration:none;background:#1f9d55;color:#fff;white-space:nowrap;padding-inline:2px;font-size:14.5px">💬 WhatsApp</a><a class="btn o sm" href="${mapUrl(r)}" target="_blank" rel="noopener" style="justify-content:center;text-decoration:none;white-space:nowrap;padding-inline:4px">📍 नकाशा</a></div>`;
 const card=r=>{const c=C(r.cat),me=sess.farmer&&r.by===sess.farmer,op=st.open===r.id;
  const wa=`https://wa.me/91${r.by}?text=${encodeURIComponent(`नमस्कार, “तलाठी भाऊसाहेब — शेतकरी” वरील आपली जाहिरात पाहिली: ${r.item}${r.qty?` (${r.qty} ${r.unit})`:""}. अधिक माहिती हवी आहे.`)}`;
  /* OLX प्रमाणे : मालाचा मोठा फोटो (स्क्रीनच्या सुमारे अर्ध्या उंचीचा), एकापेक्षा जास्त फोटो असल्यास बाजूला सरकवून पाहता येतात; खाली भाव, माल, ठिकाण, मग कॉल / WhatsApp */
  const P=(r.ph||[]).filter(Boolean),H="height:50vh;min-height:240px;max-height:520px";
  const imgs=P.length?`<div class="bzPh" style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory;${H};border-radius:14px;background:#f1eef6">${P.map(p=>`<img src="${p}" alt="${esc(r.item)}" loading="lazy" style="flex:0 0 100%;width:100%;height:100%;object-fit:cover;scroll-snap-align:start;display:block">`).join("")}</div>`
   :`<div style="${H};border-radius:14px;background:var(--g2);display:grid;place-items:center;font-size:96px">${c[1]}</div>`;
  return `<div style="padding:14px 0 16px;border-bottom:1px solid var(--line);${r.sold?"opacity:.6":""}">
   <div style="position:relative;cursor:pointer" data-bzo="${r.id}">${imgs}${P.length>1?`<span style="position:absolute;bottom:10px;right:10px;background:rgba(0,0,0,.65);color:#fff;border-radius:8px;font-size:14px;padding:3px 9px">📷 ${mr(P.length)} फोटो — बाजूला सरकवा</span>`:""}${r.sold?`<span style="position:absolute;top:10px;left:10px;background:#7a1f3c;color:#fff;border-radius:8px;font-size:15px;font-weight:700;padding:3px 10px">${r.cat==="majur"?"पूर्ण":"विकले"} ✅</span>`:""}</div>
   <div style="cursor:pointer;margin-top:10px" data-bzo="${r.id}">
    <div style="font-size:26px;font-weight:800;line-height:1.2">${r.rate?`${rs(r.rate)} <small style="font-size:16px;font-weight:600;color:var(--mute)">/ ${esc(r.unit)}</small>`:`<span style="font-size:19px">किंमत : बोलून ठरवू</span>`}</div>
    <div style="font-size:19px;font-weight:700;margin-top:3px">${esc(r.item)}${r.qty?` — ${esc(mr(r.qty))} ${esc(r.unit)}`:""}</div>
    <div style="font-size:15px;color:var(--mute);margin-top:4px">📍 ${locTxt(r)}</div>
    <div style="display:flex;align-items:center;gap:8px;margin-top:6px;font-size:14px;color:var(--mute)">${r.sp?`<img src="${r.sp}" alt="" style="width:34px;height:34px;border-radius:50%;object-fit:cover">`:""}<span>${r.nm?`👤 ${esc(r.nm)} · `:""}${esc(r.at)}${r.demo?` · <span class="pill d" style="font-size:11px">नमुना</span>`:""}${verified(r)?` · <span style="color:var(--g);font-weight:700">✅ पडताळलेला शेतकरी</span>`:""}</span></div>
   </div>
   ${op?`<div style="font-size:15px;background:var(--g2);border-radius:10px;padding:10px;margin-top:8px">👤 ${esc(r.nm)} · 📞 ${esc(mr(r.by))}<br>${esc(r.type||"")}${r.avail?` · उपलब्ध : <b>${esc(r.avail)}</b>`:""}${r.note?`<br>${esc(r.note)}`:""}</div>`:""}
   ${contact(r,wa)}
   <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">
    ${me?`<button type="button" class="btn o sm" style="flex:1" data-bze="${r.id}">बदला</button><button type="button" class="btn g sm" style="flex:1.4" data-bzs="${r.id}">${r.sold?"पुन्हा उपलब्ध":(r.cat==="majur"?"पूर्ण झाले ✅":"विकले गेले ✅")}</button>`:""}
    ${me||(window.BZS&&BZS.mine(r))?`<button type="button" class="btn o sm" style="flex:1;color:#BD395C;border-color:#BD395C" data-bzd="${r.id}">🗑 काढा</button>`:""}</div>${safeRow("sell",r)}</div>`};
 const formHTML=()=>{const f=st.form,c=C(f.cat);const sel=(id,arr,v,ex="")=>`<select id="${id}" ${ex}>${arr.map(x=>`<option ${x===v?"selected":""}>${esc(x)}</option>`).join("")}</select>`;
  const tl=TALS[f.dist]||[];
  return `<div class="card" style="border:2px solid var(--p)"><h3 style="margin:0 0 4px">${f.id?"माहिती बदला":"🌾 माल विक्रीसाठी टाका"}</h3><p style="font-size:14px;color:var(--mute);margin:0 0 8px">फक्त थोडी माहिती भरा — माल, प्रमाण, किंमत, फोटो व ठिकाण.</p>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 10px">
    <div><label style="margin-top:0">प्रकार</label><select id="bfC">${CAT.map(x=>`<option value="${x[0]}" ${x[0]===f.cat?"selected":""}>${x[1]} ${esc(x[2])}</option>`).join("")}</select></div>
    <div><label style="margin-top:0">माल</label><select id="bfI">${c[3].map(x=>`<option ${x===f.item||(!c[3].includes(f.item)&&x==="इतर"&&f.item)?"selected":""}>${esc(x)}</option>`).join("")}</select></div>
   </div><input id="bfIo" placeholder="मालाचे नाव लिहा" value="${esc(c[3].includes(f.item)?"":f.item||"")}" ${c[3].includes(f.item)||!f.item?"hidden":""} style="margin-top:6px">
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 10px">
    <div><label>किती माल?</label><input id="bfQ" inputmode="decimal" value="${esc(f.qty||"")}" placeholder="उदा. ४०"></div>
    <div><label>एकक</label>${sel("bfU",c[4],f.unit)}</div></div>
   <label>किंमत ₹ <small>(प्रति एकक — रिकामे = बोलून ठरवू)</small></label><input id="bfR" inputmode="numeric" value="${esc(f.rate||"")}" placeholder="उदा. ४८००">
   <label>मालाचे फोटो <small>(३ पर्यंत — पहिला फोटो जाहिरातीत मोठा दिसेल)</small></label>
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px"><label class="btn g" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin:0">📷 कॅमेऱ्याने फोटो काढा<input id="bfPc" type="file" accept="image/*" capture="environment" hidden></label><label class="btn o" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin:0">🖼️ गॅलरीतून निवडा<input id="bfP" type="file" accept="image/*" multiple hidden></label></div>
   <div id="bfPv" style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">${(f.ph||[]).map((p,i)=>`<span style="position:relative"><img src="${p}" alt="" style="height:70px;border-radius:8px"><button type="button" data-bfx="${i}" style="position:absolute;top:-6px;right:-6px;border:0;border-radius:50%;width:22px;height:22px;background:#7a1f3c;color:#fff;cursor:pointer">×</button></span>`).join("")}</div>
   <h4 style="margin:16px 0 0">📍 माल कुठे आहे?</h4>
   ${placeHTML("bf",f,"खरेदीदाराला शेतापर्यंत")}
   <label>आपले नाव</label><input id="bfN" value="${esc(f.nm||"")}" placeholder="उदा. रामेश्वर गोरे">
   <label>आपला फोटो <small>(ऐच्छिक — जाहिरातीत नावाजवळ छोटा गोल फोटो दिसेल)</small></label>
   <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${f.sp?`<img src="${f.sp}" alt="" style="width:58px;height:58px;border-radius:50%;object-fit:cover"><button type="button" class="btn o sm" id="bfSx">फोटो काढून टाका</button>`:`<label class="btn g sm" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin:0">🤳 सेल्फी काढा<input id="bfSc" type="file" accept="image/*" capture="user" hidden></label><label class="btn o sm" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin:0">🖼️ गॅलरीतून<input id="bfSg" type="file" accept="image/*" hidden></label>`}</div>
   <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">अधिक माहिती (ऐच्छिक)</summary>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0 10px">
     <div><label>जाहिरातीचा प्रकार</label>${sel("bfT",c[5],f.type)}</div>
     <div><label>केव्हापासून उपलब्ध</label><input id="bfA" value="${esc(f.avail||"")}" placeholder="उदा. लगेच"></div>
     <div><label>फार्मर आयडी <small>(“पडताळलेला शेतकरी” बॅजसाठी)</small></label><input id="bfF" value="${esc(f.fid||"")}"></div></div>
    <label>मालाबद्दल माहिती</label><textarea id="bfNo" rows="2" style="width:100%;box-sizing:border-box" placeholder="उदा. माल वाळलेला व स्वच्छ">${esc(f.note||"")}</textarea></details>
   <p style="font-size:13px;color:var(--mute);margin:12px 0 0">📞 खरेदीदार आपल्याला थेट कॉल / WhatsApp करू शकतील — मोबाईल : <b>${esc(sess.farmer)}</b></p>
   ${termsHTML()}<div class="err" id="bfE"></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn g" id="bfSave">${f.id?"बदल जतन करा":"माल विक्रीसाठी टाका"}</button><button type="button" class="btn o" id="bfCancel">रद्द करा</button></div></div>`};
 const readF=()=>{const f=st.form,g=id=>(document.getElementById(id)||{}).value||"";const it=g("bfI");
  Object.assign(f,{cat:g("bfC")||f.cat,type:g("bfT")||f.type,item:it==="इतर"?(g("bfIo").trim()||""):it,qty:en(g("bfQ")).trim(),unit:g("bfU"),rate:en(g("bfR")).replace(/[^\d.]/g,""),avail:g("bfA").trim(),dist:g("bfD"),vil:g("bfV").trim(),tal:g("bfTa"),map:g("bfM").trim(),nm:g("bfN").trim(),fid:en(g("bfF")).trim(),note:g("bfNo").trim()})};
 /* ---------- व्यापारी / खरेदीदार ---------- */
 const VK="tb-bazar-vyapari-v1";let V=[];try{V=JSON.parse(localStorage.getItem(VK)||"[]")}catch(e){V=[]}
 const saveV=()=>{try{localStorage.setItem(VK,JSON.stringify(V));return true}catch(e){return false}};
 /* ===== ☁️ सर्व्हरशी जोडणी : जाहिराती (bzsell) व व्यापारी (bzvy) आता Firebase वर — सर्व मोबाईलवर सर्वांना दिसतात.
    फोनमधील प्रत (B, V) फक्त पटकन दाखवण्यासाठी. नोंद फक्त ती टाकणाऱ्या मोबाईलवरूनच (किंवा ॲडमिन / मास्टर) बदलता / काढता येते. */
 const BZC={sell:"bzsell",vy:"bzvy"};let bzOn=0,bzErr="";const bzGot={sell:0,vy:0};
 const bzRe=()=>{const pg=(location.hash||"").slice(1),ae=document.activeElement,typing=ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName);
  if(pg==="bazar"&&!st.form&&!st.vform&&!typing&&document.getElementById("bzBox"))bzRender();
  const mf=document.getElementById("bzMF");if(mf&&mf.open&&!typing&&window.mstRender)mstRender()};
 /* या मोबाईलमध्ये आधी (सर्व्हरपूर्वी) टाकलेल्या नोंदी एकदाच सर्व्हरवर पाठवणे */
 const bzMig=(k,L,local)=>{const MK="tb-bz-mig-"+k;try{if(localStorage.getItem(MK))return;localStorage.setItem(MK,"1")}catch(e){return}
  local.filter(r=>!r.demo&&!r.uid&&/^\d{10}$/.test(String(r.by||""))&&!L.some(x=>x.id===r.id)).forEach(r=>BZS.put(BZC[k],r).catch(e=>console.warn("bz mig",e)))};
 const bzStart=()=>{if(bzOn)return;if(!window.BZS){bzOn=-1;setTimeout(()=>{if(bzOn===-1){bzOn=0;bzStart()}},600);return}bzOn=1;const oB=B.slice(),oV=V.slice();
  const er=e=>{bzErr=(e&&e.code)||"net";console.warn("bazar",e);bzRe()};
  BZS.watch(BZC.sell,L=>{bzErr="";if(!bzGot.sell){bzGot.sell=1;bzMig("sell",L,oB)}BR=L;bzFilt();bzRe()},er);
  BZS.watch(BZC.vy,L=>{bzErr="";if(!bzGot.vy){bzGot.vy=1;bzMig("vy",L,oV)}VR=L;bzFilt();bzRe()},er);
  if(BZS.bans)BZS.bans(L=>{BAN={};L.forEach(x=>{BAN[x.id]=x});bzFilt();bzRe()},e=>console.warn("bans",e&&e.code))};
 /* ===== 🚩 तक्रार, 🚫 ब्लॉक व वापराच्या अटी (२२ डिसें. २०२६ — Google Play च्या नियमांनुसार) =====
    ब्लॉक / लपवलेले : फक्त याच मोबाईलमध्ये. तक्रारी (bzrep) : फक्त ॲडमिन / मास्टरला दिसतात. बंद केलेल्या व्यक्ती (bzban) : त्यांच्या जाहिराती कोणालाच दिसत नाहीत. */
 const LSG=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},LSS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const TERMV=1;let BR=null,VR=null,BAN={},REP=[],repOn=0,repErr="",BLK=LSG("tb-bz-blk",[]),HID=LSG("tb-bz-hid",[]),RPD=LSG("tb-bz-rep",[]);
 const bzAdm=()=>!!(typeof FBU!=="undefined"&&FBU&&FBU.kind==="staff"&&["admin","master"].includes(FBU.role));
 const isMe=r=>!!((sess.farmer&&r.by===sess.farmer)||(sess.vy&&r.by===sess.vy));
 const blkd=r=>BLK.some(x=>(x.u&&x.u===r.uid)||x.m===r.by);
 const seeOk=r=>isMe(r)||(!blkd(r)&&!HID.includes(r.id)&&!(r.uid&&BAN[r.uid]));
 const bzFilt=()=>{if(BR){B=bzAdm()?BR.slice():BR.filter(seeOk);saveB()}if(VR){V=bzAdm()?VR.slice():VR.filter(seeOk);saveV()}};
 const termsOk=()=>LSG("tb-bz-terms",{}).v===TERMV;
 const TLINK=`<a href="/terms.html" target="_blank" rel="noopener" style="font-weight:700;text-decoration:underline">वापराच्या अटी</a>`;
 const termsHTML=()=>termsOk()?`<p style="font-size:14px;color:var(--mute);margin:12px 0 0">✅ आपण ${TLINK} मान्य केल्या आहेत.</p>`:`<label style="display:flex;gap:10px;align-items:flex-start;margin:14px 0 0;padding:10px;background:var(--g2);border-radius:10px;font-weight:600;font-size:15px;line-height:1.4"><input type="checkbox" id="bzTc" ${st.tc?"checked":""} style="width:24px;height:24px;flex:none;margin:0"><span>मला ${TLINK} मान्य आहेत. खोटी, फसवी, अश्लील किंवा कायद्याने बंदी असलेली जाहिरात टाकणार नाही.</span></label>`;
 const termsBind=()=>{const x=document.getElementById("bzTc");if(x)x.onchange=()=>{st.tc=x.checked}};
 const termsGo=E=>{if(termsOk())return true;if(!st.tc){E.textContent="जाहिरात टाकण्यापूर्वी वापराच्या अटी मान्य करा (✓ करा).";return false}LSS("tb-bz-terms",{v:TERMV,at:Date.now()});return true};
 const safeRow=(k,r)=>isMe(r)?"":`<div style="display:flex;gap:4px 18px;flex-wrap:wrap;margin-top:4px">${RPD.includes(r.id)?`<span style="font-size:14px;color:var(--mute);padding:9px 0">🚩 तक्रार नोंदवली</span>`:`<button type="button" data-rp="${k}|${esc(r.id)}" style="all:unset;cursor:pointer;font-size:14px;color:var(--mute);padding:9px 0;text-decoration:underline">🚩 तक्रार करा</button>`}<button type="button" data-bk="${k}|${esc(r.id)}" style="all:unset;cursor:pointer;font-size:14px;color:var(--mute);padding:9px 0;text-decoration:underline">🚫 ब्लॉक करा</button></div>`;
 const recOf=x=>{const[k,...i]=x.split("|"),id=i.join("|");return[k,(k==="sell"?B:V).find(r=>r.id===id)]};
 const ttl=(k,r)=>k==="sell"?r.item:r.firm;
 const sheet=h=>{const o=document.createElement("div");o.id="bzSh";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center";
  o.innerHTML=`<div style="background:var(--card,#fff);width:100%;max-width:560px;max-height:90vh;overflow:auto;border-radius:18px 18px 0 0;padding:16px 16px 22px;box-sizing:border-box">${h}</div>`;const old=document.getElementById("bzSh");if(old)old.remove();document.body.appendChild(o);o.onclick=e=>{if(e.target===o)o.remove()};return o};
 const WHY=["फसवणूक / खोटी माहिती","कायद्याने बंदी असलेला माल","अश्लील किंवा आक्षेपार्ह फोटो / मजकूर","चुकीचा मोबाईल नंबर / दुसऱ्याचा फोटो","पुन्हा पुन्हा तीच जाहिरात (स्पॅम)","इतर"];
 const askRep=(k,r)=>{const o=sheet(`<h3 style="margin:0 0 2px">🚩 तक्रार करा</h3><p style="margin:0 0 8px;color:var(--mute);font-size:15px">“${esc(ttl(k,r))}” — ${esc(r.nm||"")}</p><div role="radiogroup" aria-label="तक्रारीचे कारण">${WHY.map((w,i)=>`<label style="display:flex;gap:10px;align-items:center;min-height:44px;margin:0;font-weight:500;font-size:16px;border-bottom:1px solid var(--line)"><input type="radio" name="bzW" value="${i}" style="width:22px;height:22px;margin:0;flex:none"><span>${w}</span></label>`).join("")}</div>
   <label for="bzRt">अधिक माहिती <small>(ऐच्छिक)</small></label><textarea id="bzRt" rows="2" maxlength="300" style="width:100%;box-sizing:border-box"></textarea><p style="font-size:13px;color:var(--mute);margin:6px 0 0">आपले नाव जाहिरातदाराला कळत नाही. तक्रार केल्यावर ही जाहिरात आपल्याला दिसणार नाही.</p><div class="err" id="bzRe"></div>
   <div style="display:flex;gap:10px;margin-top:10px"><button type="button" class="btn g" id="bzRs" style="flex:1">तक्रार पाठवा</button><button type="button" class="btn o" id="bzRc">रद्द करा</button></div>`);
  const q=i=>o.querySelector(i);q("#bzRc").onclick=()=>o.remove();
  q("#bzRs").onclick=()=>{const w=q("[name=bzW]:checked"),E=q("#bzRe");if(!w){E.textContent="तक्रारीचे कारण निवडा.";return}E.textContent="";bzBusy("bzRs","⏳ पाठवत आहे…");
   (window.BZS&&BZS.report?BZS.report({c:BZC[k],rid:String(r.id),why:WHY[+w.value],txt:q("#bzRt").value.trim().slice(0,300),ow:String(r.uid||""),t:String(ttl(k,r)||"").slice(0,120),nm:String(r.nm||"").slice(0,80)}):Promise.reject({code:"noserver"}))
   .then(()=>{RPD.push(r.id);HID.push(r.id);LSS("tb-bz-rep",RPD.slice(-500));LSS("tb-bz-hid",HID.slice(-500));if(!BR)BR=B.slice();if(!VR)VR=V.slice();bzFilt();
     const z=sheet(`<h3 style="margin:0 0 6px">✅ तक्रार नोंदवली</h3><p style="margin:0 0 12px">आम्ही ती पाहून योग्य कारवाई करू. ही जाहिरात आता आपल्याला दिसणार नाही.</p><button type="button" class="btn g" id="bzRo" style="width:100%">ठीक आहे</button><button type="button" class="btn o" id="bzRb" style="width:100%;margin-top:8px">🚫 या व्यक्तीला ब्लॉकही करा</button>`);
     z.querySelector("#bzRo").onclick=()=>z.remove();z.querySelector("#bzRb").onclick=()=>{z.remove();doBlk(k,r)};bzRender()})
   .catch(e=>{console.warn("rep",e);bzBusy("bzRs");E.innerHTML=`तक्रार पाठवता आली नाही. इंटरनेट तपासून पुन्हा प्रयत्न करा, किंवा <a href="tel:+918600202237">८६००२०२२३७</a> वर कळवा.`})}};
 const doBlk=(k,r)=>{if(!blkd(r))BLK.push({u:r.uid||"",m:r.by,n:(k==="sell"?r.nm:r.firm)||"",at:today()});LSS("tb-bz-blk",BLK);if(!BR)BR=B.slice();if(!VR)VR=V.slice();bzFilt();st.open="";bzRender()};
 const askBlk=(k,r)=>{const o=sheet(`<h3 style="margin:0 0 6px">🚫 ब्लॉक करायचे?</h3><p style="margin:0 0 12px">“${esc((k==="sell"?r.nm:r.firm)||"")}” यांच्या कोणत्याही जाहिराती आपल्याला दिसणार नाहीत. नंतर खालच्या “ब्लॉक केलेल्या व्यक्ती” मधून परत सुरू करता येईल.</p><div style="display:flex;gap:10px"><button type="button" class="btn g" id="bzBy" style="flex:1">ब्लॉक करा</button><button type="button" class="btn o" id="bzBn">रद्द करा</button></div>`);
  o.querySelector("#bzBn").onclick=()=>o.remove();o.querySelector("#bzBy").onclick=()=>{o.remove();doBlk(k,r)}};
 const showBlk=()=>{const o=sheet(`<h3 style="margin:0 0 8px">🚫 ब्लॉक केलेल्या व्यक्ती</h3>${BLK.length?BLK.map((x,i)=>`<div style="display:flex;gap:10px;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);padding:8px 0"><span><b>${esc(x.n||"नाव नाही")}</b><br><small style="color:var(--mute)">${esc(x.at||"")}</small></span><button type="button" class="btn o sm" data-ub="${i}">ब्लॉक काढा</button></div>`).join(""):`<p style="color:var(--mute);margin:0">कोणालाही ब्लॉक केलेले नाही.</p>`}<button type="button" class="btn g" id="bzBc" style="width:100%;margin-top:12px">बंद करा</button>`);
  o.querySelector("#bzBc").onclick=()=>o.remove();o.querySelectorAll("[data-ub]").forEach(b=>b.onclick=()=>{BLK.splice(+b.dataset.ub,1);LSS("tb-bz-blk",BLK);bzFilt();bzRender();showBlk()})};
 const safeBind=b=>{b.querySelectorAll("[data-rp]").forEach(x=>x.onclick=()=>{const[k,r]=recOf(x.dataset.rp);if(r)askRep(k,r)});b.querySelectorAll("[data-bk]").forEach(x=>x.onclick=()=>{const[k,r]=recOf(x.dataset.bk);if(r)askBlk(k,r)});
  const i=document.getElementById("bzInfo");if(i&&!document.getElementById("bzSafe")){const d=document.createElement("div");d.id="bzSafe";d.style.cssText="margin-top:6px;display:flex;gap:4px 18px;flex-wrap:wrap";d.innerHTML=`<span style="padding:8px 0">${TLINK}</span><button type="button" id="bzBl" style="all:unset;cursor:pointer;font-weight:700;text-decoration:underline;padding:8px 0">ब्लॉक केलेल्या व्यक्ती (${mr(BLK.length)})</button>`;i.appendChild(d);d.querySelector("#bzBl").onclick=showBlk}};
 /* ॲडमिन / मास्टर : तक्रारींची यादी */
 const repStart=()=>{if(repOn||!window.BZS||!BZS.reps)return;repOn=1;let un=null;const red=()=>{const ae=document.activeElement;if(document.getElementById("bzMF")&&window.mstRender&&!(ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)))mstRender()};
  un=BZS.reps(L=>{repErr="";REP=L.sort((a,b)=>(b.ts||0)-(a.ts||0));red()},e=>{console.warn("reps",e);repErr=(e&&e.code)||"net";repOn=0;const x=document.getElementById("bzRepE");if(x)x.hidden=false})};
 const repHTML=()=>{repStart();const g={};REP.forEach(x=>{(g[x.rid]=g[x.rid]||[]).push(x)});const K=Object.keys(g),bn=Object.keys(BAN);
  return `<h4 style="margin:0 0 4px">🚩 तक्रारी (${mr(K.length)})</h4><p id="bzRepE" class="err" ${repErr?"":"hidden"} style="display:block;margin:0 0 6px">तक्रारी वाचता आल्या नाहीत — Firebase मध्ये नवीन नियम Publish केले आहेत का ते तपासा, मग पान पुन्हा उघडा.</p>${K.length?K.map(i=>{const L=g[i],x=L[0],k=x.c==="bzvy"?"vy":"sell",r=((k==="sell"?BR||B:VR||V)).find(y=>y.id===i),w=[...new Set(L.map(z=>z.why))];
   return `<div style="border:1.5px solid #BD395C;border-radius:12px;padding:10px;margin:0 0 8px;font-size:15px"><b>${k==="vy"?"🏪":"🌾"} ${esc(x.t||"")}</b> — ${esc(x.nm||"")}${r?` · 📞 ${esc(mr(r.by))}`:` · <i>जाहिरात आधीच काढली आहे</i>`} <span class="pill d" style="font-size:12px">${mr(L.length)} तक्रार</span><div style="margin-top:3px">${w.map(esc).join(", ")}</div>${L.filter(z=>z.txt).slice(0,5).map(z=>`<div style="color:var(--mute);font-size:14px">“${esc(z.txt)}”</div>`).join("")}${r&&r.ph&&r.ph[0]?`<img src="${r.ph[0]}" alt="" style="height:90px;border-radius:8px;margin-top:6px">`:""}
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${r?`<button type="button" class="btn g sm" data-rdel="${esc(i)}">जाहिरात काढा</button>`:""}${x.ow&&!BAN[x.ow]?`<button type="button" class="btn o sm" style="color:#BD395C;border-color:#BD395C" data-rban="${esc(i)}">व्यक्तीला बंद करा</button>`:""}<button type="button" class="btn o sm" data-rok="${esc(i)}">तक्रार निकाली काढा</button></div></div>`}).join(""):repErr?"":`<p style="color:var(--mute);margin:0 0 8px">एकही तक्रार नाही.</p>`}
   ${bn.length?`<details style="margin:0 0 8px"><summary style="cursor:pointer;font-weight:700">⛔ बंद केलेल्या व्यक्ती (${mr(bn.length)})</summary>${bn.map(u=>`<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;border-bottom:1px dashed var(--line);padding:6px 0"><span>${esc(BAN[u].nm||"नाव नाही")}</span><button type="button" class="btn o sm" data-runb="${esc(u)}">पुन्हा सुरू करा</button></div>`).join("")}</details>`:""}`};
 const repBind=f=>{const of=i=>REP.filter(x=>x.rid===i),clr=i=>Promise.all(of(i).map(x=>BZS.repDel(x.id))),er=e=>{console.warn(e);alert(bzMsg(e))};
  const rec=i=>{const x=of(i)[0];if(!x)return[];const k=x.c==="bzvy"?"vy":"sell";return[k,((k==="sell"?BR||B:VR||V)).find(y=>y.id===i),x]};
  f.querySelectorAll("[data-rdel]").forEach(b=>b.onclick=()=>{const i=b.dataset.rdel,[k,r]=rec(i);if(!r||!confirm(`“${ttl(k,r)}” ही जाहिरात सर्वांसाठी काढायची?`))return;b.disabled=true;bzDelS(k,r).then(()=>clr(i)).catch(e=>{b.disabled=false;er(e)})});
  f.querySelectorAll("[data-rok]").forEach(b=>b.onclick=()=>{if(!confirm("तक्रार पाहिली, जाहिरात योग्य आहे — तक्रार निकाली काढायची?"))return;b.disabled=true;clr(b.dataset.rok).catch(e=>{b.disabled=false;er(e)})});
  f.querySelectorAll("[data-rban]").forEach(b=>b.onclick=()=>{const x=rec(b.dataset.rban)[2];if(!x||!confirm(`“${x.nm}” यांना बंद करायचे? त्यांच्या सर्व जाहिराती कोणालाही दिसणार नाहीत.`))return;b.disabled=true;BZS.ban(x.ow,x.nm||"").catch(e=>{b.disabled=false;er(e)})});
  f.querySelectorAll("[data-runb]").forEach(b=>b.onclick=()=>{b.disabled=true;BZS.unban(b.dataset.runb).catch(e=>{b.disabled=false;er(e)})})};
 const bzPut=(k,r)=>window.BZS?BZS.put(BZC[k],r).then(o=>{if(o&&o.uid)r.uid=o.uid;return o}):Promise.reject({code:"noserver"});
 const bzDelS=(k,r)=>window.BZS?BZS.del(BZC[k],r):Promise.reject({code:"noserver"});
 const bzMsg=e=>{const c=String((e&&e.code)||""),m=String((e&&e.message)||"");
  return c==="permission-denied"?"ही नोंद दुसऱ्या मोबाईलवरून टाकली आहे — ती त्याच मोबाईलवरून बदलता / काढता येईल."
  :/operation-not-allowed|admin-restricted/.test(c)?"सर्व्हरवर बाजाराचे लॉगिन अजून चालू केलेले नाही — ॲडमिनला कळवा."
  :c==="noserver"?"सर्व्हरशी जोडणी होत आहे — थोड्या वेळाने पुन्हा प्रयत्न करा."
  :/invalid-argument|resource-exhausted/.test(c)||/too large|maximum|bytes/i.test(m)?"फोटो खूप मोठे आहेत — एखादा फोटो काढून पुन्हा प्रयत्न करा."
  :"जतन झाले नाही — इंटरनेट चालू आहे का ते तपासा व पुन्हा प्रयत्न करा."};
 const bzBusy=(id,t)=>{const x=document.getElementById(id);if(x){x.disabled=!!t;if(t){x.dataset.t=x.textContent;x.textContent=t}else if(x.dataset.t)x.textContent=x.dataset.t}};
 const VTYPE=["होलसेल व्यापारी","किरकोळ व्यापारी","APMC आडते / कमिशन एजंट","प्रक्रिया उद्योग / कंपनी","दूध संकलन केंद्र / डेअरी","निर्यातदार","जनावरांचे व्यापारी","इतर"];
 const PICK=["शेतावर येऊन माल उचलतो","आमच्या दुकानात / बाजारात माल आणावा","दोन्ही चालेल"];
 const PAY=["लगेच — रोख / ऑनलाइन","८ दिवसांत","१५ दिवसांत","बोलून ठरवू"];
 const rcat=(x,r)=>x.cat||r.cat;const vHas=(r,k)=>!k||(r.rows||[]).some(x=>rcat(x,r)===k);
 const vmax=(r,k)=>Math.max(0,...(r.rows||[]).filter(x=>!k||rcat(x,r)===k).map(x=>+x.rate||0));
 const irate=r=>{if(st.item){const z=(r.rows||[]).find(x=>x.item===st.item);return z?+z.rate||0:0}return vmax(r,st.cat)};
 const vcard=(r,idx)=>{const me=sess.vy&&r.by===sess.vy,op=st.open===r.id;
  const wa=`https://wa.me/91${r.by}?text=${encodeURIComponent(`नमस्कार, “तलाठी भाऊसाहेब — शेतकरी” वर आपले खरेदी दर पाहिले (${(r.rows||[]).map(x=>x.item).join(", ")}). माझ्याकडे माल आहे.`)}`;
  const rows=(r.rows||[]).slice().sort((a,b)=>(st.item?(b.item===st.item)-(a.item===st.item):0)||(st.cat?(rcat(b,r)===st.cat)-(rcat(a,r)===st.cat):0)||(+b.rate||0)-(+a.rate||0));
  const top=idx===0&&!st.mine&&irate(r)>0,m=rows[0];
  const av=r.pic?`<img src="${r.pic}" alt="" style="width:84px;height:84px;border-radius:50%;object-fit:cover;display:block">`:`<span style="width:84px;height:84px;border-radius:50%;background:var(--grad);color:#fff;display:grid;place-items:center;font-size:34px;font-weight:800">${esc((r.nm||r.firm||"?").trim().charAt(0))}</span>`;
  const more=rows.slice(1,3).map(x=>`${esc(x.item)} ${x.rate?rs(x.rate):"बोलून"}`).join(" · ");
  return `<div style="padding:12px 0;border-bottom:1px solid var(--line);${r.off?"opacity:.6":""}"><div style="display:flex;gap:12px;align-items:flex-start">
   <div style="flex:0 0 84px;position:relative;cursor:pointer" data-bzo="${r.id}">${av}${top?`<span style="position:absolute;bottom:-2px;right:-2px;font-size:24px">🥇</span>`:""}</div>
   <div style="flex:1;min-width:0">
    <div style="display:flex;justify-content:space-between;gap:6px;align-items:flex-start"><b style="font-size:17px;line-height:1.25;cursor:pointer" data-bzo="${r.id}">${esc(r.firm)}</b>${r.demo?`<span class="pill d" style="font-size:11px">नमुना</span>`:""}</div>
    ${m?`<div style="font-size:15px;margin-top:1px">${esc(m.item)} : <b style="color:${top?"#1f9d55":"var(--g)"}">${m.rate?`${rs(m.rate)} / ${esc(m.unit)}`:"भाव बोलून ठरवू"}</b>${top?` <span style="font-size:12px;color:#1f9d55;font-weight:700">सर्वाधिक भाव</span>`:""}</div>`:""}
    ${more?`<div style="font-size:13px;color:var(--mute)">${more}${rows.length>3?" …":""}</div>`:""}
    <div style="font-size:13px;color:var(--mute)">👤 ${esc(r.nm)} · 📞 ${esc(mr(r.by))} · 📍 ${locTxt(r)}${r.off?` · <b style="color:#7a1f3c">खरेदी बंद</b>`:""}</div>
    ${op?`<div style="font-size:14px;background:var(--g2);border-radius:10px;padding:8px;margin-top:6px">${esc(r.vt)}<br>${rows.map(x=>`${esc(x.item)} — <b>${x.rate?`${rs(x.rate)} / ${esc(x.unit)}`:"बोलून ठरवू"}</b>`).join("<br>")}<br>🚚 ${esc(r.pick)}<br>पैसे : <b>${esc(r.pay)}</b>${r.minq?`<br>किमान प्रमाण : <b>${esc(r.minq)}</b>`:""}${r.addr?`<br>पत्ता : ${esc(r.addr)}`:""}${r.tal?`, ता. ${esc(r.tal)}`:""}${r.lic?`<br>परवाना / GST : ${esc(r.lic)}`:""}${r.note?`<br>${esc(r.note)}`:""}<br><span style="font-size:12px;color:var(--mute)">दर अद्ययावत : ${esc(r.at)}</span></div>`:""}
   </div></div>
    ${contact(r,wa)}
    ${me?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px"><button type="button" class="btn g sm" data-vyt="${r.id}">दर आज अद्ययावत</button><button type="button" class="btn o sm" data-vye="${r.id}">बदला</button><button type="button" class="btn o sm" data-vyf="${r.id}">${r.off?"खरेदी पुन्हा सुरू":"खरेदी बंद"}</button><button type="button" class="btn o sm" style="color:#BD395C;border-color:#BD395C" data-vyd="${r.id}">🗑 काढा</button></div>`:""}${safeRow("vy",r)}
</div>`};
 const vformHTML=()=>{const f=st.vform,c=C(f.cat);const sel=(id,arr,v,extra="")=>`<select id="${id}" ${extra}>${arr.map(x=>`<option ${x===v?"selected":""}>${esc(x)}</option>`).join("")}</select>`;
  return `<div class="card" style="border:2px solid var(--g)"><h3 style="margin:0 0 8px">${f.id?"व्यापारी माहिती / दर बदला":"🏪 व्यापारी — खरेदी दर व माहिती टाका"}</h3>
   <p style="font-size:14px;color:var(--mute);margin:0 0 6px">किरकोळ / होलसेल व्यापारी, आडते, कंपन्या, डेअरी — आपण कोणता माल कोणत्या दराने घेता ते शेतकऱ्यांना येथे थेट कळवा.</p>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0 12px">
    <div><label>व्यापाराचा प्रकार</label>${sel("vfT",VTYPE,f.vt)}</div>
    <div><label>दुकान / फर्मचे नाव</label><input id="vfFi" value="${esc(f.firm||"")}" placeholder="उदा. गोरे ट्रेडर्स"></div>
    <div><label>संपर्क व्यक्तीचे नाव</label><input id="vfN" value="${esc(f.nm||"")}"></div>
    <div><label>माल उचलण्याची सोय</label>${sel("vfPi",PICK,f.pick)}</div>
    <div><label>पैसे केव्हा देता?</label>${sel("vfPa",PAY,f.pay)}</div>
    <div><label>किमान प्रमाण <small>(ऐच्छिक)</small></label><input id="vfMq" value="${esc(f.minq||"")}" placeholder="उदा. किमान ५ क्विंटल"></div>
   </div>
   <h4 style="margin:16px 0 0">📍 दुकान / खरेदी केंद्र कुठे आहे?</h4>
   ${placeHTML("vf",f,"शेतकऱ्यांना आपल्या दुकानापर्यंत")}
   <label>व्यापाऱ्याचा फोटो <small>(ऐच्छिक — प्रोफाईलवर छोटा गोल फोटो दिसेल)</small></label>
   <div style="display:flex;gap:10px;align-items:center">${f.pic?`<img src="${f.pic}" alt="" style="width:58px;height:58px;border-radius:50%;object-fit:cover"><button type="button" class="btn o sm" id="vfPx">फोटो काढून टाका</button>`:`<label class="btn g sm" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin:0">🤳 सेल्फी काढा<input id="vfPs" type="file" accept="image/*" capture="user" hidden></label><label class="btn o sm" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin:0">🖼️ गॅलरीतून निवडा<input id="vfP" type="file" accept="image/*" hidden></label>`}</div>
   <label>आपण कोणता माल घेता व किती भाव देता? <small>(एकापेक्षा जास्त माल निवडा — १२ पर्यंत; भाव रिकामा = बोलून ठरवू)</small></label>
   <p style="font-size:13px;color:var(--mute);margin:2px 0 8px">जो जो माल येथे निवडाल, त्या प्रत्येक मालाच्या “व्यापाऱ्यांची यादी” मध्ये आपले प्रोफाइल दिसेल — उदा. कांदा, मका व लिंबू निवडल्यास तिन्ही ठिकाणी.</p>
   <div id="vfRows">${f.rows.map((x,i)=>{const rc=C(x.cat||f.cat);return `<div style="border:1px solid var(--line);border-radius:10px;padding:8px;margin:0 0 8px">
     <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><select data-vrc="${i}" aria-label="प्रकार">${CAT.map(o=>`<option value="${o[0]}" ${o[0]===rc[0]?"selected":""}>${o[1]} ${esc(o[2])}</option>`).join("")}</select><select data-vri="${i}" aria-label="माल">${rc[3].concat(rc[3].includes(x.item)||!x.item?[]:[x.item]).map(o=>`<option ${o===x.item?"selected":""}>${esc(o)}</option>`).join("")}</select></div>
     <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:6px;margin-top:6px"><input data-vrr="${i}" inputmode="numeric" placeholder="भाव ₹" value="${esc(x.rate||"")}"><select data-vru="${i}" aria-label="एकक">${rc[4].map(o=>`<option ${o===x.unit?"selected":""}>${esc(o)}</option>`).join("")}</select><button type="button" class="btn o sm" data-vrx="${i}" aria-label="काढा">×</button></div></div>`}).join("")}</div>
   ${f.rows.length<12?`<button type="button" class="btn o sm" id="vfAdd">+ आणखी माल / भाव जोडा</button>`:""}
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0 12px">
    <div><label>पत्ता <small>(ऐच्छिक)</small></label><input id="vfA" value="${esc(f.addr||"")}"></div>
    <div><label>परवाना / GST क्र. <small>(ऐच्छिक)</small></label><input id="vfL" value="${esc(f.lic||"")}"></div></div>
   <label>अधिक माहिती <small>(ऐच्छिक)</small></label><textarea id="vfNo" rows="2" style="width:100%;box-sizing:border-box" placeholder="उदा. वजन आमच्या काट्यावर; माल कोरडा हवा">${esc(f.note||"")}</textarea>
   <p style="font-size:13px;color:var(--mute);margin:12px 0 0">📞 शेतकरी आपल्याला थेट कॉल / WhatsApp करू शकतील — मोबाईल : <b>${esc(sess.vy)}</b>. दिलेले दर माहितीसाठी आहेत; प्रत्यक्ष व्यवहार व्यापारी व शेतकरी यांच्या जबाबदारीवर आहे.</p>
   ${termsHTML()}<div class="err" id="vfE"></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn g" id="vfSave">${f.id?"बदल जतन करा":"माहिती प्रसिद्ध करा"}</button><button type="button" class="btn o" id="vfCancel">रद्द करा</button></div></div>`};
 const readV=()=>{const f=st.vform,g=id=>(document.getElementById(id)||{}).value||"";
  f.rows=f.rows.map((x,i)=>({cat:(document.querySelector(`[data-vrc="${i}"]`)||{}).value||x.cat||f.cat,item:(document.querySelector(`[data-vri="${i}"]`)||{}).value||x.item,rate:en((document.querySelector(`[data-vrr="${i}"]`)||{}).value||"").replace(/[^\d.]/g,""),unit:(document.querySelector(`[data-vru="${i}"]`)||{}).value||x.unit}));
  Object.assign(f,{vt:g("vfT"),firm:g("vfFi").trim(),nm:g("vfN").trim(),dist:g("vfD"),vil:g("vfV").trim(),tal:g("vfTa"),map:g("vfM").trim(),pick:g("vfPi"),pay:g("vfPa"),minq:g("vfMq").trim(),addr:g("vfA").trim(),lic:g("vfL").trim(),note:g("vfNo").trim()})};
 const login=(b,key,title,back)=>{b.innerHTML=`<div class="card"><h3 style="margin:0 0 6px">${title}</h3><form id="bzL" novalidate><label for="bzM" style="margin-top:0">मोबाईल नंबर</label><input id="bzM" type="tel" inputmode="numeric" maxlength="20" value="${esc(TEST_MOB)}"><div class="err" id="bzE"></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn g">लॉग इन करा</button><button type="button" class="btn o" id="bzLc">रद्द करा</button></div></form></div>`;
  document.getElementById("bzL").onsubmit=e=>{e.preventDefault();const m=en(document.getElementById("bzM").value);if(!okMob(m))return document.getElementById("bzE").textContent="कृपया योग्य १० अंकी मोबाईल नंबर टाका.";if(key==="farmer"&&OTP_ON){role="farmer";location.hash="income";return}sess[key]=m;bzRender()};
  document.getElementById("bzLc").onclick=back};
 const newSell=()=>{const c=CAT.find(x=>x[0]===st.cat)||CAT[0];const DEFU={"कांदा":"क्विंटल","मका":"क्विंटल","लिंबू":"किलो","द्राक्ष":"किलो","पेरू":"किलो","कांद्याचे रोप":"किलो"},it0=st.cat&&st.item?st.item:c[3][0];st.form={cat:c[0],type:c[5][0],unit:c[4].includes(DEFU[it0])?DEFU[it0]:c[4][0],item:it0,ph:[],dist:"अहिल्यानगर",tal:"श्रीगोंदा",ok:false}};
 const newBuy=()=>{const c=CAT.find(x=>x[0]===st.cat)||CAT[0];st.vform={cat:c[0],vt:VTYPE[0],pick:PICK[0],pay:PAY[0],dist:"अहिल्यानगर",tal:"श्रीगोंदा",rows:[{cat:c[0],item:st.cat&&st.item?st.item:c[3][0],rate:"",unit:c[4][0]}],ok:false}};
 const GEN={"कांदा":"कांद्याची","मका":"मक्याची","लिंबू":"लिंबाची","द्राक्ष":"द्राक्षाची","पेरू":"पेरूची","कांद्याचे रोप":"कांद्याच्या रोपाची","सोयाबीन":"सोयाबीनची","गहू":"गव्हाची","डाळिंब":"डाळिंबाची","टोमॅटो":"टोमॅटोची","केळी":"केळीची","हरभरा":"हरभऱ्याची","तूर":"तुरीची","ज्वारी":"ज्वारीची","बाजरी":"बाजरीची","कापूस":"कापसाची","ऊस":"उसाची","कडबा":"कडब्याची","आंबा":"आंब्याची","बटाटा":"बटाट्याची","मिरची":"मिरचीची","लसूण":"लसणाची"};
 const CGEN={chara:"चाऱ्याची",jana:"जनावरांची",dudh:"दुधाची",avjar:"अवजारांची",majur:"कामाची",biyane:"बियाण्यांची / रोपांची",phal:"फळांची",bhaji:"भाजीपाल्याची",dhanya:"धान्याची"};
 const adTxt=it=>it?(GEN[it]?`आपल्या ${GEN[it]} जाहिरात करा`:`आपल्या मालाची (${it}) जाहिरात करा`):(CGEN[st.cat]?`आपल्या ${CGEN[st.cat]} जाहिरात करा`:"आपल्या मालाची जाहिरात करा");
 window.bzBackStep=()=>{if(st.form){st.form=null;bzRender();return true}if(st.vform){st.vform=null;bzRender();return true}if(st.mine){st.mine="";bzRender();return true}if(st.all){st.all=false;st.q="";st.vil="";st.open="";bzRender();return true}if(st.cat){st.cat="";st.item="";st.q="";st.vil="";st.open="";bzRender();return true}if(st.pick){st.pick=false;bzRender();return true}return false};
 window.bzVyProfile=()=>{st.form=null;st.retAll=st.all;st.all=false;if(sess.vy&&V.some(r=>r.by===sess.vy)){st.vform=null;st.mine="buy"}else{st.mine="";newBuy()}bzRender();scrollTo(0,0)};
 /* 🐂 पाखऱ्या : मुख्य पानावरचे मोठे फोल्डर — आत “जनावरे” हाच विभाग उघडतो (जाहिराती व व्यापारी तेच) */
 let vyQ=(location.search.match(/[?&]vy=([a-z]+)/)||[])[1]||"";
 /* पाखऱ्याखालील ६ फोल्डर : [बाजार, नाव, ओळ] — पान एकच (pakharya.html?m=...), फोटो bajar-folder.webp */
 const FOLD=[["kanda","कांदा, मका व कांद्याचे रोप","चारा, बियाणे, धान्य, भाजीपाला"],["phal","फळांची खरेदी विक्री","लिंबू, द्राक्ष, पेरू, केळी, संत्रा"],["dudh","पनीर व दूध","दही, तूप, ताक, लोणी, खवा"],["avjar","ट्रॅक्टर व शेती अवजारे","ट्रॉली, नांगर, टिपण, रोटर"],["itar","शेती संबंधी इतर खरेदी विक्री","जे विकायचे असेल ते टाका"],["gadi","ड्रायव्हर / गाडी भाड्याने मिळवा","टेम्पो, पिकअप, कार, ट्रक, JCB"]];
 const BULL=`<img class="pkB" src="/pakharya.webp?v=1" width="373" height="280" alt="">`;
 window.bzRender=()=>{const b=document.getElementById("bzBox");if(!b)return;if(st.retAll&&!st.vform&&!st.mine){st.all=true;st.retAll=false}const go=()=>bzRender();
  /* फोल्डरच्या पानावरील "व्यापारी नोंदणी करा" (/?vy=प्रकार#bazar) : थेट नोंदणी उघडणे */
  if(vyQ){const k=vyQ;vyQ="";b.innerHTML=`<p style="color:#fff">⏳ उघडत आहे…</p>`;history.replaceState(history.state,"",location.pathname+location.hash);bzStart();let n=0;const g=()=>{if(sess.vy&&!bzGot.vy&&!V.some(r=>r.by===sess.vy)&&n++<20)return setTimeout(g,250);st.cat=CAT.some(c=>c[0]===k)?k:"";bzVyProfile();st.cat=""};return g()}
  /* मुख्य पानावर फक्त ७ फोल्डर : जाहिराती तिथे लागत नाहीत, त्यामुळे सर्व्हरवरून मागवत नाही (पान लवकर उघडते) */
  if(st.form||st.vform||st.cat||st.pick||st.all||st.mine)bzStart();const note=(bzErr&&!st.form&&!st.vform?`<div class="note" style="font-size:14px;margin:0 0 10px;border-color:#BD395C">⚠️ सर्व्हरशी जोडणी झाली नाही — दिसणारी माहिती जुनी असू शकते. इंटरनेट चालू करून रिफ्रेश करा.</div>`:"")+(!bzErr&&!(bzGot.sell&&bzGot.vy)&&!st.form&&!st.vform?`<div style="font-size:14px;color:#fff;margin:0 0 8px">⏳ जाहिराती व व्यापारी सर्व्हरवरून येत आहेत…</div>`:"")+`<div class="note" id="bzInfo" style="font-size:14px;margin:0 0 12px">ℹ️ ही <b>खासगी सेवा</b> आहे — शासकीय बाजार नाही. व्यवहार शेतकरी व व्यापारी / खरेदीदार यांच्यात थेट होतो; पैसे देण्यापूर्वी माल व दर प्रत्यक्ष तपासा. ही वेबसाईट पैसे घेत नाही.</div>`;
  /* --- शेतकरी: विक्री फॉर्म --- */
  if(st.form){if(!sess.farmer){b.innerHTML=note;const d=document.createElement("div");b.appendChild(d);return login(d,"farmer","माल विक्रीला टाकण्यासाठी शेतकरी लॉग इन",()=>{st.form=null;go()})}
   b.innerHTML=note+formHTML();termsBind();const f=st.form;
   document.getElementById("bfC").onchange=()=>{const k=document.getElementById("bfC").value;readF();const c=C(k);Object.assign(f,{cat:c[0],type:c[5][0],unit:c[4][0],item:c[3][0]});go()};
   bindPlace("bf",f,readF);
   const I=document.getElementById("bfI");I.onchange=()=>{document.getElementById("bfIo").hidden=I.value!=="इतर"};
   b.querySelectorAll("[data-bfx]").forEach(x=>x.onclick=()=>{readF();f.ph.splice(+x.dataset.bfx,1);go()});
   {const sf=async e=>{readF();const fl=e.target.files[0];if(!fl)return;try{f.sp=await shrinkTo(fl,240,.7)}catch(x){document.getElementById("bfE").textContent="फोटो वाचता आला नाही."}go()};
    ["bfSc","bfSg"].forEach(id=>{const x=document.getElementById(id);if(x)x.onchange=sf});const sx=document.getElementById("bfSx");if(sx)sx.onclick=()=>{readF();f.sp="";go()}}
   document.getElementById("bfPc").onchange=e=>document.getElementById("bfP").onchange(e);
   document.getElementById("bfP").onchange=async e=>{readF();const E=document.getElementById("bfE");for(const fl of [...e.target.files]){if((f.ph||[]).length>=3){E.textContent="३ पेक्षा जास्त फोटो टाकता येत नाहीत.";break}try{f.ph=(f.ph||[]).concat(await shrink(fl))}catch(x){E.textContent="फोटो वाचता आला नाही."}}go()};
   document.getElementById("bfCancel").onclick=()=>{st.form=null;go()};
   document.getElementById("bfSave").onclick=()=>{readF();const E=document.getElementById("bfE");
    if(!f.item)return E.textContent="माल / सेवेचे नाव लिहा.";if(!f.dist||!f.tal)return E.textContent="जिल्हा व तालुका निवडा.";if(!f.vil)return E.textContent="गाव निवडा / लिहा.";if(!f.nm)return E.textContent="आपले नाव लिहा.";
    if(f.qty&&isNaN(parseFloat(f.qty)))return E.textContent="प्रमाण अंकात लिहा.";    if(!fixMap(f))return E.textContent="Google Maps ची लिंक https:// ने सुरू होणारी असावी (किंवा “📍 माझे सध्याचे ठिकाण घ्या” दाबा / लिंकचा बॉक्स रिकामा ठेवा).";
    const r={uid:f.uid||undefined,id:f.id||("b"+Date.now()+Math.random().toString(36).slice(2,6)),cat:f.cat,type:f.type,item:f.item,qty:f.qty,unit:f.unit,rate:f.rate,avail:f.avail,dist:f.dist,lat:f.lat||null,lng:f.lng||null,map:f.map||"",vil:f.vil,tal:f.tal,nm:f.nm,fid:f.fid,note:f.note,ph:f.ph||[],sp:f.sp||"",by:sess.farmer,at:f.at||today(),sold:!!f.sold,ts:f.ts||Date.now()};if(f.x&&f.cat==="jana")r.x=f.x;else{const o=f.id&&B.find(y=>y.id===f.id);if(o&&o.x&&o.cat===r.cat&&o.item===r.item)r.x=o.x}
    if(!termsGo(E))return;
    if(JSON.stringify(r).length>900000)return E.textContent="फोटो खूप मोठे आहेत — एखादा फोटो काढून पुन्हा प्रयत्न करा.";
    E.textContent="";bzBusy("bfSave","⏳ जतन होत आहे…");
    bzPut("sell",r).then(()=>{const i=B.findIndex(x=>x.id===r.id);if(i>=0)B[i]=r;else B.push(r);saveB();
     st.form=null;st.mine="";st.pick=false;st.cat="";st.item="";go();scrollTo(0,0)}).catch(e=>{console.warn(e);bzBusy("bfSave");E.textContent=bzMsg(e)})};return}
  /* --- व्यापारी फॉर्म --- */
  if(st.vform){if(!sess.vy){b.innerHTML=note;const d=document.createElement("div");b.appendChild(d);return login(d,"vy","व्यापारी लॉग इन — खरेदी दर टाकण्यासाठी",()=>{st.vform=null;go()})}
   b.innerHTML=note+vformHTML();termsBind();const f=st.vform;
   b.querySelectorAll("[data-vrc]").forEach(x=>x.onchange=()=>{readV();const i=+x.dataset.vrc,c=C(x.value);f.rows[i]={cat:c[0],item:c[3][0],rate:f.rows[i].rate,unit:c[4][0]};go()});
   const ad=document.getElementById("vfAdd");if(ad)ad.onclick=()=>{readV();const last=f.rows[f.rows.length-1],c=C(last?last.cat||f.cat:f.cat),used=f.rows.map(z=>z.item);f.rows.push({cat:c[0],item:c[3].find(z=>!used.includes(z))||c[3][0],rate:"",unit:c[4][0]});go()};
   b.querySelectorAll("[data-vrx]").forEach(x=>x.onclick=()=>{readV();if(f.rows.length>1)f.rows.splice(+x.dataset.vrx,1);go()});
   {const vp=async e=>{readV();const fl=e.target.files[0];if(!fl)return;try{f.pic=await shrinkTo(fl,240,.7)}catch(x){document.getElementById("vfE").textContent="फोटो वाचता आला नाही."}go()};
    ["vfP","vfPs"].forEach(id=>{const x=document.getElementById(id);if(x)x.onchange=vp})}
   bindPlace("vf",f,readV);
   const px=document.getElementById("vfPx");if(px)px.onclick=()=>{readV();f.pic="";go()};
   document.getElementById("vfCancel").onclick=()=>{st.vform=null;go()};
   document.getElementById("vfSave").onclick=()=>{readV();const E=document.getElementById("vfE");
    if(!f.firm)return E.textContent="दुकान / फर्मचे नाव लिहा.";if(!f.nm)return E.textContent="संपर्क व्यक्तीचे नाव लिहा.";if(!f.dist||!f.tal)return E.textContent="जिल्हा व तालुका निवडा.";if(!f.vil)return E.textContent="गाव / शहर निवडा / लिहा.";
    if(!fixMap(f))return E.textContent="Google Maps ची लिंक https:// ने सुरू होणारी असावी (किंवा “📍 माझे सध्याचे ठिकाण घ्या” दाबा / लिंकचा बॉक्स रिकामा ठेवा).";
    const r={uid:f.uid||undefined,id:f.id||("v"+Date.now()+Math.random().toString(36).slice(2,6)),pic:f.pic||"",cat:(f.rows[0]&&f.rows[0].cat)||f.cat,vt:f.vt,firm:f.firm,nm:f.nm,dist:f.dist,vil:f.vil,tal:f.tal,lat:f.lat||null,lng:f.lng||null,map:f.map||"",pick:f.pick,pay:f.pay,minq:f.minq,addr:f.addr,lic:f.lic,note:f.note,rows:f.rows.filter(x=>x.item).map(x=>({cat:x.cat||f.cat,item:x.item,rate:x.rate,unit:x.unit})),by:sess.vy,at:today(),off:!!f.off,ts:Date.now()};
    if(!termsGo(E))return;
    E.textContent="";bzBusy("vfSave","⏳ जतन होत आहे…");
    bzPut("vy",r).then(()=>{const i=V.findIndex(x=>x.id===r.id);if(i>=0)V[i]=r;else V.push(r);saveV();
     st.vform=null;st.mine="buy";go();scrollTo(0,0)}).catch(e=>{console.warn(e);bzBusy("vfSave");E.textContent=bzMsg(e)})};return}
  const nS=k=>B.filter(r=>(!k||r.cat===k)&&!r.sold).length,nB=k=>V.filter(r=>vHas(r,k)&&!r.off).length;
  const myS=sess.farmer?B.filter(r=>r.by===sess.farmer).length:0,myB=sess.vy?V.filter(r=>r.by===sess.vy).length:0;
  const mineBar=myS?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px;font-size:14px"><button type="button" class="btn o sm" data-mine="sell">माझ्या जाहिराती (${mr(myS)})</button></div>`:"";
  const bind=()=>{document.querySelectorAll("#bzNew").forEach(x=>x.onclick=()=>{newSell();go();scrollTo(0,0)});document.querySelectorAll("#vyNew").forEach(x=>x.onclick=()=>{newBuy();go();scrollTo(0,0)});
   b.querySelectorAll("[data-mine]").forEach(x=>x.onclick=()=>{st.mine=x.dataset.mine;go();scrollTo(0,0)});
   b.querySelectorAll("[data-bzo]").forEach(x=>x.onclick=()=>{st.open=st.open===x.dataset.bzo?"":x.dataset.bzo;go()});
   b.querySelectorAll("[data-bze]").forEach(x=>x.onclick=()=>{const r=B.find(y=>y.id===x.dataset.bze);st.form=Object.assign({},r,{ph:(r.ph||[]).slice(),ok:true});go();scrollTo(0,0)});
   b.querySelectorAll("[data-bzs]").forEach(x=>x.onclick=()=>{const r=B.find(y=>y.id===x.dataset.bzs);r.sold=!r.sold;saveB();go();bzPut("sell",r).catch(e=>{r.sold=!r.sold;saveB();go();alert(bzMsg(e))})});
   b.querySelectorAll("[data-bzd]").forEach(x=>x.onclick=()=>{const r=B.find(y=>y.id===x.dataset.bzd);if(!(window.BZS&&BZS.mine(r))&&!ownerOk(r.by))return;if(!confirm(`“${r.item}” ही जाहिरात काढायची?`))return;bzDelS("sell",r).then(()=>{B=B.filter(y=>y.id!==r.id);saveB();go()}).catch(e=>alert(bzMsg(e)))});
   b.querySelectorAll("[data-vye]").forEach(x=>x.onclick=()=>{const r=V.find(y=>y.id===x.dataset.vye);st.vform=Object.assign({dist:"अहिल्यानगर"},r,{rows:r.rows.map(z=>({cat:z.cat||r.cat,...z})),ok:true});go();scrollTo(0,0)});
   b.querySelectorAll("[data-vyt]").forEach(x=>x.onclick=()=>{const r=V.find(y=>y.id===x.dataset.vyt),o={at:r.at,ts:r.ts};r.at=today();r.ts=Date.now();saveV();go();bzPut("vy",r).catch(e=>{Object.assign(r,o);saveV();go();alert(bzMsg(e))})});
   b.querySelectorAll("[data-vyf]").forEach(x=>x.onclick=()=>{const r=V.find(y=>y.id===x.dataset.vyf);r.off=!r.off;saveV();go();bzPut("vy",r).catch(e=>{r.off=!r.off;saveV();go();alert(bzMsg(e))})});
   b.querySelectorAll("[data-vyd]").forEach(x=>x.onclick=()=>{const r=V.find(y=>y.id===x.dataset.vyd);if(!(window.BZS&&BZS.mine(r))&&!ownerOk(r.by))return;if(!confirm(`“${r.firm}” ची माहिती काढायची?`))return;bzDelS("vy",r).then(()=>{V=V.filter(y=>y.id!==r.id);saveV();go()}).catch(e=>alert(bzMsg(e)))})};
  /* --- माझ्या नोंदी --- */
  if(st.mine){const sell=st.mine==="sell",L=sell?B.filter(r=>r.by===sess.farmer):V.filter(r=>r.by===sess.vy);
   b.innerHTML=note+`<button type="button" class="btn o sm" id="bzBack" style="margin:0 0 10px">← शेतकरी उत्पादने</button><h3 style="margin:0 0 4px">${sell?"माझ्या जाहिराती (शेतकरी)":"माझे खरेदी दर (व्यापारी)"}</h3><p style="font-size:14px;color:var(--mute);margin:0 0 10px">लॉग इन : ${esc(sell?sess.farmer:sess.vy)} — येथून बदल करा${sell?", “विकले गेले” करा":", दर रोज अद्ययावत करा"} किंवा काढा.</p>
    ${L.length?(sell?`<div class="card" style="padding:0 14px;max-width:680px">${L.slice().sort((a,b)=>b.ts-a.ts).map(r=>card(r)).join("")}</div>`:`<div class="card" style="padding:4px 14px;max-width:640px">${L.slice().sort((a,b)=>b.ts-a.ts).map(r=>vcard(r,-1)).join("")}</div>`):`<div class="card" style="text-align:center;color:var(--mute)">अजून एकही नोंद नाही.</div>`}
    <div style="margin-top:12px"><button type="button" class="btn g" id="${sell?"bzNew":"vyNew"}">${sell?"+ नवीन जाहिरात":"+ नवीन व्यापारी नोंदणी"}</button></div>`;
   document.getElementById("bzBack").onclick=()=>{st.mine="";go()};bind();return}
  /* --- सर्व व्यापाऱ्यांची यादी --- */
  if(st.all){let L=V.filter(r=>st.sold||!r.off);if(st.vil)L=L.filter(r=>r.vil===st.vil);
   if(st.q){const w=st.q.toLowerCase().split(/\s+/).filter(Boolean);L=L.filter(r=>w.every(x=>(r.firm+" "+r.vt+" "+r.vil+" "+r.nm+" "+(r.rows||[]).map(z=>z.item).join(" ")).toLowerCase().includes(x)))}
   L.sort((a,b)=>b.ts-a.ts);const vl=[...new Set(V.map(r=>r.vil).filter(Boolean))];
   b.innerHTML=note+`<button type="button" class="btn o sm" id="bzBack" style="margin:0 0 10px">← शेतकरी उत्पादने</button>
    <button type="button" id="vyProf" style="width:100%;display:flex;align-items:center;gap:12px;border:2px solid #1f6f3a;border-radius:14px;background:var(--card);color:#1f6f3a;cursor:pointer;font:inherit;padding:10px 14px;margin:0 0 14px;text-align:left;box-shadow:0 4px 12px rgba(0,0,0,.06)"><span style="font-size:32px;line-height:1">🏪</span><span style="flex:1"><b style="font-size:17px;display:block">व्यापारी यांनी येथे नोंदणी करा</b><small style="color:var(--mute)">${sess.vy&&V.some(r=>r.by===sess.vy)?"आपले प्रोफाइल पाहा, भाव अद्ययावत करा":"व्यापाऱ्यांनी आपले नाव, फोटो व खरेदी भाव येथे टाका"}</small></span><span style="font-size:20px">›</span></button>
    <h2 style="margin:0 0 4px">🏪 व्यापाऱ्यांची यादी <small style="font:400 16px Mukta;color:var(--mute)">(${mr(L.length)})</small></h2>
    <p style="font-size:14px;color:var(--mute);margin:0 0 10px">सर्व उपलब्ध व्यापारी — त्यांचे भाव पाहा व थेट कॉल / WhatsApp करा. एखाद्या पिकाचे सर्वाधिक भाव पाहायचे असल्यास मागील पानावरील “मुख्य पिके” मधून पीक निवडा.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 6px"><input id="bzQ" style="grid-column:1/-1" type="search" placeholder="शोधा — व्यापारी, माल (उदा. कांदा), गाव" value="${esc(st.q)}"><select id="bzV" data-kh="v" style="grid-column:1/-1"><option value="">सर्व गावे</option>${vl.map(v=>`<option ${v===st.vil?"selected":""}>${esc(v)}</option>`).join("")}</select></div>
    <label style="display:flex;gap:6px;align-items:center;font-weight:400;font-size:14px;margin:0 0 12px"><input type="checkbox" id="bzSo" ${st.sold?"checked":""} style="width:auto"> सध्या खरेदी बंद असलेलेही दाखवा</label>
    ${L.length?`<div class="card" style="padding:4px 14px;max-width:640px">${L.map(r=>vcard(r,-1)).join("")}<p style="font-size:12px;color:var(--mute);margin:8px 0">फोटो किंवा नावावर टॅप केल्यास पूर्ण माहिती दिसते.</p></div>`:`<div class="card" style="text-align:center;color:var(--mute)"><div style="font-size:40px">🏪</div>${V.length?"या शोधात एकही व्यापारी नाही.":"अजून एकही व्यापारी नोंदलेला नाही."}</div>`}
`;
   document.getElementById("bzBack").onclick=()=>{st.all=false;st.q="";st.vil="";st.open="";go();scrollTo(0,0)};
   document.getElementById("vyProf").onclick=()=>bzVyProfile();
   const q=document.getElementById("bzQ");let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{st.q=q.value.trim();go();const n=document.getElementById("bzQ");n.focus();n.setSelectionRange(n.value.length,n.value.length)},350)};
   document.getElementById("bzV").onchange=e=>{st.vil=e.target.value;go()};document.getElementById("bzSo").onchange=e=>{st.sold=e.target.checked;go()};
   bind();return}
  /* --- मुख्य बाजार: फक्त ९ प्रकार --- */
  const MAIN=[["🌽","मका","dhanya","मका"],["🧅","कांदा","bhaji","कांदा"],["🍋","लिंबू","phal","लिंबू"],["🌿","चारा","chara",""],["🐄","जनावरे","jana",""],["🌱","कांद्याचे रोप","biyane","कांद्याचे रोप"],["🍇","द्राक्ष","phal","द्राक्ष"],["🍐","पेरू","phal","पेरू"]];
  const mS=(k,it)=>B.filter(r=>r.cat===k&&(!it||r.item===it)&&!r.sold).length,mB=(k,it)=>V.filter(r=>!r.off&&(r.rows||[]).some(z=>(!it||z.item===it)&&rcat(z,r)===k)).length;
  /* --- मुख्य पान: दोन फोल्डर + OLX प्रमाणे शेतकऱ्यांचा माल --- */
  if(!st.cat&&!st.pick){
   b.innerHTML=`<button type="button" id="bzPk">${BULL}<span><b>पाखऱ्या</b><small>जनावरे खरेदी विक्री</small></span></button>`+FOLD.map((x,i)=>`<button type="button" class="bzFo" data-bzm="${x[0]}"><i style="background-position:0 ${i*20}%"></i><span><b>${x[1]}</b><small>${x[2]}</small></span></button>`).join("")+`<div class="note" id="bzInfo" style="font-size:14px;margin:14px 0 12px">ℹ️ ही <b>खासगी सेवा</b> आहे — शासकीय बाजार नाही. व्यवहार शेतकरी व व्यापारी / खरेदीदार यांच्यात थेट होतो; पैसे देण्यापूर्वी माल व दर प्रत्यक्ष तपासा. ही वेबसाईट पैसे घेत नाही.</div>`;
   document.getElementById("bzPk").onclick=()=>{location.href="pakharya.html"};b.querySelectorAll("[data-bzm]").forEach(x=>x.onclick=()=>{location.href="pakharya.html?m="+x.dataset.bzm});
   bind();return}
  /* --- जाहिरात करा: मुख्य पिके व सर्व प्रकार --- */
  if(!st.cat){b.innerHTML=note+`<button type="button" class="btn o sm" id="bzBack" style="margin:0 0 10px">← शेतकरी उत्पादने</button>
    <h2 style="margin:0 0 4px">📢 आपल्या मालाची जाहिरात करा</h2><p style="font-size:14px;color:var(--mute);margin:0 0 12px">आपला माल कोणत्या पिकाचा / प्रकारचा आहे ते निवडा.</p>
    <h3 style="margin:0 0 8px">⭐ मुख्य पिके</h3>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 18px">
     ${MAIN.map((m,i)=>`<button type="button" class="card" data-bzm="${i}" style="margin:0;cursor:pointer;text-align:center;padding:12px 6px;font:inherit;color:inherit;display:flex;flex-direction:column;align-items:center;gap:3px;border:2px solid var(--p)"><span style="font-size:34px;line-height:1">${m[0]}</span><b style="font-size:16px;line-height:1.2">${m[1]}</b><span style="font-size:12px;color:var(--mute)">🌾 ${mr(mS(m[2],m[3]))} · 🏪 ${mr(mB(m[2],m[3]))}</span></button>`).join("")}</div>
    <h3 style="margin:0 0 8px">सर्व प्रकार</h3>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">
     ${CAT.map(c=>`<button type="button" class="card" data-bzc="${c[0]}" style="margin:0;cursor:pointer;text-align:center;padding:14px 8px;font:inherit;color:inherit;display:flex;flex-direction:column;align-items:center;gap:4px"><span style="font-size:38px;line-height:1">${c[1]}</span><b style="font-size:16px;line-height:1.25">${c[2]}</b><span style="font-size:13px;color:var(--mute)">🌾 ${mr(nS(c[0]))} विक्रीसाठी · 🏪 ${mr(nB(c[0]))} व्यापारी</span></button>`).join("")}</div>`;
   document.getElementById("bzBack").onclick=()=>{st.pick=false;st.open="";go();scrollTo(0,0)};
   b.querySelectorAll("[data-bzm]").forEach(x=>x.onclick=()=>{const m=MAIN[+x.dataset.bzm];st.cat=m[2];st.item=m[3];st.tab="sell";st.q="";st.vil="";st.open="";go();scrollTo(0,0)});
   b.querySelectorAll("[data-bzc]").forEach(x=>x.onclick=()=>{st.cat=x.dataset.bzc;st.item="";st.q="";st.vil="";st.open="";go();scrollTo(0,0)});bind();return}
  /* --- एक प्रकार: विक्रीसाठी माल / व्यापाऱ्यांची यादी --- */
  const c=C(st.cat),buy=st.tab==="buy";let L=buy?V.filter(r=>vHas(r,st.cat)):B.filter(r=>r.cat===st.cat);
  if(!st.sold)L=L.filter(r=>buy?!r.off:!r.sold);if(st.vil)L=L.filter(r=>r.vil===st.vil);if(st.item)L=L.filter(r=>buy?(r.rows||[]).some(z=>z.item===st.item&&rcat(z,r)===st.cat):r.item===st.item);
  if(st.q){const w=st.q.toLowerCase().split(/\s+/).filter(Boolean);L=L.filter(r=>w.every(x=>(buy?(r.firm+" "+r.vt+" "+r.vil+" "+r.nm+" "+(r.rows||[]).map(z=>z.item).join(" ")):(r.item+" "+r.vil+" "+r.nm+" "+r.note+" "+r.type)).toLowerCase().includes(x)))}
  const rate=r=>buy?irate(r):(+r.rate||0);const srt=buy&&st.sort==="new"&&!st.sortSet?"hi":st.sort;
  L.sort(srt==="lo"?(a,b)=>(rate(a)||1e12)-(rate(b)||1e12):srt==="hi"?(a,b)=>rate(b)-rate(a)||b.ts-a.ts:(a,b)=>b.ts-a.ts);
  const vl=[...new Set((buy?V.filter(r=>vHas(r,st.cat)):B.filter(r=>r.cat===st.cat)).map(r=>r.vil).filter(Boolean))];
  const used=new Set((buy?V.flatMap(r=>(r.rows||[]).filter(z=>rcat(z,r)===st.cat).map(z=>z.item)):B.filter(r=>r.cat===st.cat).map(r=>r.item)));
  const IT=c[3].filter(x=>x!=="इतर"&&used.has(x)).concat([...used].filter(x=>!c[3].includes(x)));if(st.item&&!IT.includes(st.item))IT.unshift(st.item);
  const cntI=x=>(buy?V.filter(r=>!r.off&&(r.rows||[]).some(z=>z.item===x&&rcat(z,r)===st.cat)):B.filter(r=>r.cat===st.cat&&!r.sold&&r.item===x)).length;
  b.innerHTML=note+`<button type="button" class="btn o sm" id="bzBack" style="margin:0 0 10px">← ${st.pick?"सर्व प्रकार":"शेतकरी उत्पादने"}</button>
   <h2 style="margin:0 0 10px">${!st.pick&&st.cat==="jana"?"🐂 पाखऱ्या — ":c[1]+" "}${c[2]}</h2>
   <div class="tabs" role="tablist" style="margin:0 0 10px"><button type="button" class="tab ${buy?"":"on"}" data-bzt="sell">🌾 विक्रीसाठी माल (${mr(nS(st.cat))})</button><button type="button" class="tab ${buy?"on":""}" data-bzt="buy">🏪 व्यापाऱ्यांची यादी (${mr(nB(st.cat))})</button></div>
   ${IT.length?`<div style="display:flex;gap:6px;overflow-x:auto;padding:0 0 8px;margin:0 0 6px">${[["","सर्व"]].concat(IT.map(x=>[x,x])).map(([k,t])=>`<button type="button" class="btn ${st.item===k?"g":"o"} sm" data-bzi="${esc(k)}" style="white-space:nowrap;flex:0 0 auto">${esc(t)}${k?` (${mr(cntI(k))})`:""}</button>`).join("")}</div>`:""}
   ${buy?"":`<button type="button" class="btn g" id="bzNew" style="width:100%;min-height:52px;margin:0 0 12px;font-size:17px">📢 ${esc(adTxt(st.item))}</button>`}
   ${st.item?`<h3 style="margin:0 0 6px">${buy?`🏪 ${esc(st.item)} — व्यापाऱ्यांची यादी`:`🌾 ${esc(st.item)} — विक्रीसाठी उपलब्ध`}</h3>`:""}
   <p style="font-size:14px;color:var(--mute);margin:0 0 8px">${buy?"हे व्यापारी हा माल विकत घेतात — जास्त भाव देणारे व्यापारी सर्वात वर दिसतात. थेट कॉल करा.":"शेतकऱ्यांनी विक्रीसाठी टाकलेला माल — थेट शेतकऱ्याला कॉल करा."}</p>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 6px"><input id="bzQ" style="grid-column:1/-1" type="search" placeholder="${buy?"शोधा — व्यापारी, माल, गाव":"शोधा — माल, गाव, नाव"}" value="${esc(st.q)}"><select id="bzV" data-kh="v"><option value="">सर्व गावे</option>${vl.map(v=>`<option ${v===st.vil?"selected":""}>${esc(v)}</option>`).join("")}</select><select id="bzS"><option value="hi" ${srt==="hi"?"selected":""}>जास्त ${buy?"भाव":"दर"} आधी</option><option value="new" ${srt==="new"?"selected":""}>नवीन आधी</option><option value="lo" ${srt==="lo"?"selected":""}>कमी ${buy?"भाव":"दर"} आधी</option></select></div>
   <label style="display:flex;gap:6px;align-items:center;font-weight:400;font-size:14px;margin:0 0 12px"><input type="checkbox" id="bzSo" ${st.sold?"checked":""} style="width:auto"> ${buy?"सध्या खरेदी बंद असलेलेही दाखवा":"विकले गेलेले / पूर्ण झालेलेही दाखवा"}</label>
   ${L.length?(buy?`<div class="card" style="padding:4px 14px;max-width:640px">${L.map((r,i)=>vcard(r,srt==="hi"?i:-1)).join("")}<p style="font-size:12px;color:var(--mute);margin:8px 0">फोटो किंवा नावावर टॅप केल्यास पूर्ण माहिती दिसते.</p></div>`:`<div class="card" style="padding:0 14px;max-width:680px">${L.map(card).join("")}</div>`)
    :`<div class="card" style="text-align:center;color:var(--mute)"><div style="font-size:40px">${buy?"🏪":c[1]}</div>${buy?"या प्रकारात अजून एकही व्यापारी नाही.":"या प्रकारात अजून एकही जाहिरात नाही."}</div>`}
   <div style="margin-top:14px">${buy?`<button type="button" class="btn" id="vyNew" style="background:#1f6f3a;color:#fff">🏪 + मी व्यापारी आहे — खरेदी दर टाका</button>`:""}</div>`;
  document.getElementById("bzBack").onclick=()=>{st.cat="";st.item="";st.open="";go();scrollTo(0,0)};
  b.querySelectorAll("[data-bzt]").forEach(x=>x.onclick=()=>{st.tab=x.dataset.bzt;st.open="";st.vil="";go()});
  b.querySelectorAll("[data-bzi]").forEach(x=>x.onclick=()=>{st.item=x.dataset.bzi;st.open="";go()});
  const q=document.getElementById("bzQ");let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{st.q=q.value.trim();go();const n=document.getElementById("bzQ");n.focus();n.setSelectionRange(n.value.length,n.value.length)},350)};
  document.getElementById("bzV").onchange=e=>{st.vil=e.target.value;go()};document.getElementById("bzS").onchange=e=>{st.sort=e.target.value;st.sortSet=true;go()};document.getElementById("bzSo").onchange=e=>{st.sold=e.target.checked;go()};
  bind()};
 /* मास्टर लॉगिनसाठी — जाहिरातींवर नियंत्रण */
 const DEMO=[["dhanya","विक्री","सोयाबीन","40","क्विंटल","4800","हिरडगाव","लगेच","माल वाळलेला व स्वच्छ"],["bhaji","विक्री","कांदा","25","क्विंटल","1800","घोडेगाव","लगेच","लाल कांदा, गोणीत भरून"],["phal","विक्री","डाळिंब","2","टन","90","हिरडगाव","२० डिसेंबरपासून","भगवा जात"],["dudh","रोज पुरवठा","गाईचे दूध","20","लिटर","40","घोडेगाव","रोज सकाळी",""],["jana","विक्री","म्हैस","1","नग","","हिरडगाव","लगेच","मुऱ्हा, दुसरे वेत"],["avjar","भाड्याने","ट्रॅक्टर","","एकर","1200","हिरडगाव","लगेच","रोटाव्हेटरसह नांगरट"],["chara","विक्री","कडबा","500","पेंढी","25","घोडेगाव","लगेच","ज्वारीचा कडबा"],["majur","मजूर उपलब्ध","ऊसतोड","","दिवस","500","हिरडगाव","लगेच","१० जणांची टोळी"]];
 const VDEMO=[["dhanya","होलसेल व्यापारी","श्री समर्थ ट्रेडर्स","श्रीगोंदा","श्रीगोंदा","शेतावर येऊन माल उचलतो","लगेच — रोख / ऑनलाइन",[["सोयाबीन","4900","क्विंटल"],["हरभरा","5600","क्विंटल"],["तूर","7200","क्विंटल"]]],
  ["bhaji","APMC आडते / कमिशन एजंट","जय किसान आडत","श्रीगोंदा","श्रीगोंदा","आमच्या दुकानात / बाजारात माल आणावा","८ दिवसांत",[["कांदा","1900","क्विंटल"],["बटाटा","1500","क्विंटल"]]],
  ["phal","निर्यातदार","सह्याद्री फ्रूट्स","काष्टी","श्रीगोंदा","शेतावर येऊन माल उचलतो","१५ दिवसांत",[["डाळिंब","95","किलो"],["द्राक्ष","60","किलो"]]],
  ["dudh","दूध संकलन केंद्र / डेअरी","गोकुळ दूध संकलन केंद्र","हिरडगाव","श्रीगोंदा","आमच्या दुकानात / बाजारात माल आणावा","१५ दिवसांत",[["गाईचे दूध","35","लिटर"],["म्हशीचे दूध","52","लिटर"]]],
  ["chara","किरकोळ व्यापारी","भैरवनाथ चारा डेपो","घोडेगाव","श्रीगोंदा","शेतावर येऊन माल उचलतो","लगेच — रोख / ऑनलाइन",[["कडबा","22","पेंढी"],["मुरघास","4500","टन"]]],
  ["jana","जनावरांचे व्यापारी","पाटील पशुधन","बेलवंडी","श्रीगोंदा","शेतावर येऊन माल उचलतो","बोलून ठरवू",[["म्हैस","","नग"],["गाय","","नग"]]],
  ["jana","किरकोळ व्यापारी","न्यू चिकन सेंटर","श्रीगोंदा","श्रीगोंदा","शेतावर येऊन माल उचलतो","लगेच — रोख / ऑनलाइन",[["ब्रॉयलर कोंबडी (चिकन)","95","किलो"],["गावरान कोंबडी","350","नग"]]],
  ["jana","किरकोळ व्यापारी","हिंदवी मटण शॉप","काष्टी","श्रीगोंदा","शेतावर येऊन माल उचलतो","लगेच — रोख / ऑनलाइन",[["बोकड (मटण)","","नग"],["मेंढी (मटण)","","नग"]]],
  ["dhanya","होलसेल व्यापारी","महालक्ष्मी मका खरेदी केंद्र","बेलवंडी","श्रीगोंदा","आमच्या दुकानात / बाजारात माल आणावा","लगेच — रोख / ऑनलाइन",[["मका","2150","क्विंटल"],["गहू","2700","क्विंटल"]]],
  ["dhanya","होलसेल व्यापारी","किसान मल्टी ट्रेडर्स (कांदा, मका, लिंबू)","काष्टी","श्रीगोंदा","शेतावर येऊन माल उचलतो","लगेच — रोख / ऑनलाइन",[["मका","2200","क्विंटल","dhanya"],["कांदा","2000","क्विंटल","bhaji"],["लिंबू","42","किलो","phal"],["पेरू","30","किलो","phal"]]],
  ["phal","होलसेल व्यापारी","साई लिंबू मार्केट","श्रीगोंदा","श्रीगोंदा","आमच्या दुकानात / बाजारात माल आणावा","लगेच — रोख / ऑनलाइन",[["लिंबू","40","किलो"]]]];
 /* माहितीची सूचना (खासगी सेवा…) पानाच्या सर्वात खाली — वरती "जाहिरात करा / व्यापाऱ्यांशी संपर्क" बटणे */
 {const _r=window.bzRender;window.bzRender=()=>{_r();const b=document.getElementById("bzBox"),i=document.getElementById("bzInfo");if(b&&i){i.style.margin="18px 0 0";b.appendChild(i)}if(b)safeBind(b)}}
 window.bzMasterHTML=()=>{bzStart();bzFilt();const n=B.length,s=B.filter(r=>r.sold).length,d=B.filter(r=>r.demo).length+V.filter(r=>r.demo).length;
  return `<details id="bzMF" class="card" style="margin:14px 0 6px;border:2px solid var(--p)" ${window._bzMOpen?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px;list-style:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:26px">🛒</span>शेतकरी उत्पादने — जाहिरातींवर नियंत्रण <span class="pill p" style="font-size:14px">${mr(n)} जाहिराती · ${mr(V.length)} व्यापारी</span>${REP.length?`<span class="pill" style="font-size:14px;background:#BD395C;color:#fff">🚩 ${mr(new Set(REP.map(x=>x.rid)).size)}</span>`:""}</summary>
   <div style="margin-top:10px">${repHTML()}<div style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 10px"><button type="button" class="btn g sm" id="bzDemo">नमुना जाहिराती व व्यापारी टाका (डेमो)</button>${d?`<button type="button" class="btn o sm" id="bzDemoX">नमुना जाहिराती काढा (${mr(d)})</button>`:""}<a class="btn o sm" href="#bazar" style="text-decoration:none">बाजार उघडा →</a></div>
   ${n?B.slice().sort((a,b)=>b.ts-a.ts).map(r=>`<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;border-bottom:1px dashed var(--line);padding:6px 0;font-size:15px"><span>${C(r.cat)[1]} <b>${esc(r.item)}</b> — ${esc(r.vil)} · ${esc(r.nm)} (${esc(r.by)})${r.sold?" · ✅ विकले":""}${r.demo?" · नमुना":""}</span><button type="button" class="btn o sm" data-bzmx="${r.id}">काढा</button></div>`).join(""):`<p style="color:var(--mute);margin:0">अजून एकही जाहिरात नाही.</p>`}
   <h4 style="margin:14px 0 4px">🏪 व्यापारी / खरेदीदार (${mr(V.length)})</h4>${V.length?V.slice().sort((a,b)=>b.ts-a.ts).map(r=>`<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;border-bottom:1px dashed var(--line);padding:6px 0;font-size:15px"><span>${[...new Set((r.rows||[]).map(x=>C(rcat(x,r))[1]))].join("")} <b>${esc(r.firm)}</b> — ${esc(r.vt)} · ${esc(r.vil)} (${esc(r.by)})${r.demo?" · नमुना":""}</span><button type="button" class="btn o sm" data-vymx="${r.id}">काढा</button></div>`).join(""):`<p style="color:var(--mute);margin:0">अजून एकही व्यापारी नाही.</p>`}</div></details>`};
 window.bindBzMaster=()=>{const f=document.getElementById("bzMF");if(!f)return;repBind(f);f.addEventListener("toggle",()=>{window._bzMOpen=f.open});const re=()=>{window._bzMOpen=true;mstRender()};
  document.getElementById("bzDemo").onclick=()=>{V=V.filter(r=>!r.demo);VDEMO.forEach((x,i)=>V.push({id:"vdemo"+i,demo:1,cat:x[0],vt:x[1],firm:x[2],nm:"नमुना व्यापारी",vil:x[3],tal:x[4],pick:x[5],pay:x[6],minq:"",addr:"",lic:"",note:"",rows:x[7].map(z=>({cat:z[3]||x[0],item:z[0],rate:z[1],unit:z[2]})),by:"9000000001",at:today(),off:false,ts:Date.now()-i*60000}));B=B.filter(r=>!r.demo);const t=Date.now();DEMO.forEach((x,i)=>B.push({id:"demo"+i,demo:1,cat:x[0],type:x[1],item:x[2],qty:x[3],unit:x[4],rate:x[5],vil:x[6],tal:"श्रीगोंदा",dist:"अहिल्यानगर",avail:x[7],note:x[8],nm:"नमुना शेतकरी",fid:"",ph:[],by:"9000000000",at:today(),sold:false,ts:t-i*60000}));saveB();saveV();re();
   Promise.all(B.filter(r=>r.demo).map(r=>bzPut("sell",r)).concat(V.filter(r=>r.demo).map(r=>bzPut("vy",r)))).catch(e=>alert(bzMsg(e)))};
  const dx=document.getElementById("bzDemoX");if(dx)dx.onclick=()=>{const L=B.filter(r=>r.demo).map(r=>bzDelS("sell",r)).concat(V.filter(r=>r.demo).map(r=>bzDelS("vy",r)));
   B=B.filter(r=>!r.demo);V=V.filter(r=>!r.demo);saveB();saveV();re();Promise.all(L).catch(e=>alert(bzMsg(e)))};
  f.querySelectorAll("[data-vymx]").forEach(x=>x.onclick=()=>{const r=V.find(y=>y.id===x.dataset.vymx);if(!confirm(`“${r.firm}” ही व्यापारी नोंद काढायची?`))return;bzDelS("vy",r).then(()=>{V=V.filter(y=>y.id!==r.id);saveV();re()}).catch(e=>alert(bzMsg(e)))});
  f.querySelectorAll("[data-bzmx]").forEach(x=>x.onclick=()=>{const r=B.find(y=>y.id===x.dataset.bzmx);if(!confirm(`“${r.item}” (${r.nm}) ही जाहिरात बाजारातून काढायची?`))return;bzDelS("sell",r).then(()=>{B=B.filter(y=>y.id!==r.id);saveB();re()}).catch(e=>alert(bzMsg(e)))})};
 window.bzCount=()=>B.length+V.length}
/* ===== माझे दाखले — शेतकऱ्यांना मिळालेले अंतिम दाखले ===== */
{const myOth=me=>{try{return JSON.parse(localStorage.getItem("tb-myapps-v1")||"[]").filter(r=>r.by===me)}catch(e){return[]}};
 /* फोल्डर : चिन्ह, नाव, संख्या, ▾ — सर्व एकसारखे ; दाखला असल्यास उघडा, नसल्यास बंद */
 const OP={};const sec=(k,ic,t,inner,n,wait,back)=>{const op=k in OP?OP[k]:!!(n||back);return `<details class="card mcF${n?" has":""}" data-mcf="${k}" ${op?"open":""}><summary><span class="ic">${ic}</span><b>${t}</b>${back?`<span class="pill" style="background:#fef3c7;color:#92400e">↩ ${mr(back)}</span>`:""}${wait&&!n?`<span class="pill" style="background:#fde68a;color:#7c2d12">⏳ ${mr(wait)}</span>`:""}<span class="pill ${n?"d":""}">${n?mr(n)+" तयार":wait||back?"":"अजून नाही"}</span><i>▾</i></summary><div class="mcI">${inner}</div></details>`};
 const item=(t,sub,st,btn)=>`<div class="mcC"><div class="t"><b>${t}</b><small>${sub}</small></div>${st?`<div class="s">${st}</div>`:""}${btn}</div>`;
 const none=t=>`<p class="mcN">${t}</p>`;
 window.mcRender=()=>{const b=document.getElementById("mcBox");if(!b)return;
  if(!sess.farmer){b.innerHTML=`<div class="card"><p style="margin:0 0 8px;color:var(--mute)">आपले दाखले पाहण्यासाठी अर्ज करताना दिलेल्या मोबाईल नंबरने लॉग इन करा.</p>
    ${fLoginHTML("mc")}</div>`;
   fLoginBind("mc",m=>{fOkSet(m);mcRender()});return}
  if(!fOK(sess.farmer)){b.innerHTML=fGateHTML("mg",sess.farmer);fGateBind("mg",sess.farmer,()=>mcRender());return}
  const me=sess.farmer,A=apps.filter(a=>a.by===me),D=A.filter(a=>a.st==="d"),R=A.filter(a=>a.st==="r"),P=A.filter(a=>a.st!=="d"&&a.st!=="r"),O=myOth(me);
  const tah=O.filter(r=>r.k==="tahsil"),ncl=O.filter(r=>r.k==="ncl"),rah=O.filter(r=>r.k==="rahiwasi");
  const wt=(L,t)=>L.map(x=>`<div class="mcC w"><div class="t"><b>⏳ ${x.nm}</b><small>${x.sub}</small></div><div class="s">${t}</div></div>`).join("");
  const incHTML=D.filter(needSig).map(resignHTML).join("")+D.slice().reverse().map(a=>item(esc(a.nm),`अर्ज क्र. ${esc(mr(a.no))} · ${esc(a.v)} · ${a.mode===3?"३ वर्षे":"१ वर्ष"}`,needSig(a)?`<span style="color:#b45309">✍️ आपली सही बाकी</span>`:isCert(a)?"✅ डिजिटल सहीने प्रमाणित":"✅ मंजूर",`<button type="button" class="btn g" data-mcs="${esc(a.no)}">${needSig(a)?"✍️ सही करा":"दाखला पहा / PDF"}</button>${tahOK(a)?`<button type="button" class="btn y" data-tahg="${esc(a.no)}">🏛️ तहसीलदार उत्पन्न दाखला काढायचा असल्यास येथे क्लिक करा</button>`:""}`)).join("")+`<div class="err" data-tahe></div>`
   +R.slice().reverse().map(a=>`<div class="mcC b"><div class="t"><b>↩ ${esc(a.nm)}</b><small>अर्ज क्र. ${esc(mr(a.no))}${a.rd?` · दि. ${esc(a.rd)}`:""}</small></div><div class="s">माघारी पाठवला. कारण : ${esc(a.rr||"—")}</div><a class="btn o" href="#income">दुरुस्ती करून नवीन अर्ज करा</a></div>`).join("")
   +wt(P.map(a=>({nm:esc(a.nm),sub:`अर्ज क्र. ${esc(mr(a.no))} · ${esc(a.v)}`})),"तलाठी भाऊसाहेबांची पडताळणी बाकी आहे.")
   +(A.length?"":none("अजून एकही अर्ज केलेला नाही."));
  const oth=(L,t)=>wt(L.map(x=>({nm:esc(x.d&&x.d.nm||"अर्ज"),sub:esc(x.d&&x.d.dt||"")})),t);
  const C=window.tahCerts?tahCerts():[],cert=C.map((c,i)=>item("तहसीलदार उत्पन्न दाखला",[c.id?"क्र. "+esc(c.id):"",esc(c.at||"")].filter(Boolean).join(" · "),"✅ तयार",`<button type="button" class="btn g" data-mct="${i}">📥 दाखला डाउनलोड करा</button>`)).join("");
  b.innerHTML=`<div class="who"><span>लॉग इन : शेतकरी — ${esc(me)}</span><button class="btn o sm" id="mcOut">लॉग आउट</button></div>${P.length&&window.tbFpCard?tbFpCard():""}
   ${sec("inc","💰","तलाठी उत्पन्नाचा दाखला",incHTML,D.length,P.length,R.length)}
   ${sec("tah","🏛️","तहसीलदार उत्पन्नाचा दाखला",cert+oth(tah,"अर्ज तयार केलेला आहे.")+`${cert?"":none("तयार झालेला दाखला येथे दिसेल.")}<a class="btn o" href="#tahsil">तहसीलदार उत्पन्न दाखला उघडा</a>`,C.length,tah.length)}
   ${sec("ncl","📜","नॉन क्रीमी लेयर दाखला",oth(ncl,"अर्ज तयार केलेला आहे.")+`${none("आपले सरकार वेबसाईटवरून मिळतो.")}<a class="btn o" href="#ncl">नॉन क्रीमी लेयर दाखला उघडा</a>`,0,ncl.length)}
   ${sec("rah","🏠","रहिवासी दाखला",oth(rah,"अर्ज तयार केलेला आहे.")+`${none("आपले सरकार वेबसाईटवरून मिळतो.")}<a class="btn o" href="#rahiwasi">रहिवासी व इतर दाखले उघडा</a>`,0,rah.length)}
   <div class="mcB"><a class="btn g" href="#income" style="text-decoration:none">+ नवीन उत्पन्न दाखल्यासाठी अर्ज</a><a class="btn o" href="#home" style="text-decoration:none">सर्व दाखले व सेवा</a></div>${mailFoldHTML("mk")}`;
  window.tbSeenCert&&tbSeenCert();mailFoldBind("mk");b.querySelectorAll("[data-mcf]").forEach(x=>x.addEventListener("toggle",()=>{OP[x.dataset.mcf]=x.open}));
  b.querySelectorAll("[data-mct]").forEach(x=>x.onclick=()=>tahCertSave(+x.dataset.mct).catch(()=>{}));
  if(window.tahCertLoad&&!window._mcC){window._mcC=1;tahCertLoad().then(n=>{if(n)mcRender()})}
  document.getElementById("mcOut").onclick=()=>{fOkSet("");sess.farmer=null;mcRender()};
  tahBind(b);resignBind(b,()=>mcRender());
  b.querySelectorAll("[data-mcs]").forEach(x=>x.onclick=()=>{const a=apps.find(y=>y.no===x.dataset.mcs);if(!a)return;role="farmer";view={k:"see",a};location.hash="income"})}}
/* ===== 👤 मी तलाठी — राज्यातील तलाठी संघटना (संघटन रचना) ===== */
{/* ===== मी तलाठी — संघटना (Firebase सर्व्हरवर) ===== */
 const ORG0=["महाराष्ट्र राज्य तलाठी संघ","विदर्भ पटवारी मंडळाधिकारी महासंघ","रत्नागिरी सिंधुदुर्ग कोकण तलाठी संघ","विदर्भ मंडळाधिकारी संघटना"];
 const D={orgs:ORG0.slice(),orgsOk:0,mem:{},news:[],cnt:null,me:undefined,ok:false,pics:{},distOk:""};
 const SP=["राज्याध्यक्ष","कार्याध्यक्ष","उपाध्यक्ष","उपाध्यक्ष (२)","सरचिटणीस","सचिव","सहसचिव","कोषाध्यक्ष","संघटक","प्रसिद्धीप्रमुख"];
 const DP=["जिल्हाध्यक्ष","उपाध्यक्ष","सरचिटणीस","सचिव","कोषाध्यक्ष","संघटक"],TP=["तालुकाध्यक्ष","उपाध्यक्ष","सचिव","कोषाध्यक्ष","संघटक"];
 const PRES={state:"राज्याध्यक्ष",dist:"जिल्हाध्यक्ष",tal:"तालुकाध्यक्ष"},LVLN={state:"राज्य",dist:"जिल्हा",tal:"तालुका"};
 const DIST=window._DIST||[],TALS=window._TALS||{};
 const today=()=>{const d=new Date(),z=n=>String(n).padStart(2,"0");return mr(`${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()}`)};
 let st={org:null,dist:"",tal:"",tab:"तलाठी",form:null,assign:null,q:"",loaded:"",loading:"",err:"",bk:"",newsEdit:null,draft:"",att:[]};
 const sidN=v=>String(v||"").toUpperCase().replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)).replace(/[^A-Z0-9]/g,"");
 const okSid=v=>/^[A-Z0-9]{6,20}$/.test(v);
 const MTok=()=>!!window.MT;
 const mySid=()=>MTok()?MT.sid:null;
 const isMaster=()=>MTok()&&MT.master();
 const me=()=>D.me||null;
 const orgN=i=>D.orgs[+i]||`संघटना ${+i+1}`;
 const memList=()=>Object.values(D.mem);
 const mySv=s=>{const u=talU();return u&&s===tmpSid(u.mob)?okReal(FB.sv)?FB.sv:"बाकी":s};
 /* मास्टर : सदस्याने नंतर दिलेला खरा सेवार्थ ID तलाठी यादीतून */
 const svOf=x=>{if(!/^DEMO/.test(x.sid))return x.sid;const t=(window.tbApOk&&tbApOk()||[]).find(y=>y.mob===x.mob);return t&&okReal(t.sv)?t.sv:x.sid};
 const postNm=(l,p)=>p===PRES[l]?p:LVLN[l]+" "+p,roleName=r=>r&&r.lvl?postNm(r.lvl,r.post):"";
 const lvlOf=x=>x&&x.role?x.role.lvl:"";
 /* मान्य पदाधिकारी आधी, नाहीतर मंजुरी बाकी असलेले ; माघारी / रद्द नोंदणी धरत नाही */
 const holder=(lvl,post,dist,tal,org=st.org)=>{const L=memList().filter(m=>!mRj(m)&&m.org===org&&m.role&&m.role.lvl===lvl&&m.role.post===post&&(lvl==="state"||m.dist===dist)&&(lvl!=="tal"||m.tal===tal));return L.find(m=>!m.role.self)||L[0]};
 /* परवानग्या — सर्व्हरच्या नियमांप्रमाणेच (firestore.rules) */
 const isPres=(a,l)=>!!(a&&a.role&&!a.role.self&&a.role.lvl===l&&a.role.post===PRES[l]);
 const canRole=(a,t,r)=>!!a&&!!t&&a.org===t.org&&(isPres(a,"state")
   ||(isPres(a,"dist")&&t.dist===a.dist&&(!r||!r.lvl||r.lvl==="tal"||r.lvl==="dist"))
   ||(isPres(a,"tal")&&t.dist===a.dist&&t.tal===a.tal&&(!r||!r.lvl||r.lvl==="tal")));
 /* पदाला मान्यता / नेमणूक : राज्याध्यक्ष → राज्य कार्यकारिणी व जिल्हाध्यक्ष; जिल्हाध्यक्ष → जिल्हा कार्यकारिणी व तालुकाध्यक्ष;
    तालुकाध्यक्ष → तालुका कार्यकारिणी; राज्याध्यक्ष → master. साधे सदस्य (पद नसलेले) आपोआप मान्य. */
 const canSetRole=(a,t,r)=>!!a&&!!t&&!!r&&a.org===t.org&&(
   (r.lvl==="state"&&isPres(a,"state"))
   ||(r.lvl==="dist"&&r.post===PRES.dist&&isPres(a,"state"))
   ||(r.lvl==="dist"&&isPres(a,"dist")&&t.dist===a.dist)
   ||(r.lvl==="tal"&&r.post===PRES.tal&&isPres(a,"dist")&&t.dist===a.dist)
   ||(r.lvl==="tal"&&isPres(a,"tal")&&t.dist===a.dist&&t.tal===a.tal));
 const canEdit=t=>isMaster()||(!!mySid()&&t.sid===mySid())||canRole(me(),t,t.role);
 const canAssign=(lvl,post,dist,tal)=>isMaster()||canSetRole(me(),{org:st.org,dist,tal},{lvl,post});
 const canApprove=x=>!!(x&&x.role&&x.role.self&&x.sid!==mySid()&&(isMaster()||canSetRole(me(),x,x.role)));
 const approverOf=r=>r.lvl==="state"?(r.post===PRES.state?"मास्टर":"राज्याध्यक्ष"):r.lvl==="dist"?(r.post===PRES.dist?"राज्याध्यक्ष":"जिल्हाध्यक्ष"):(r.post===PRES.tal?"जिल्हाध्यक्ष":"तालुकाध्यक्ष");
 const canResetPw=t=>t.sid!==mySid()&&(isMaster()||(!!me()&&me().org===t.org&&((isPres(me(),"tal")&&me().dist===t.dist&&me().tal===t.tal)||(isPres(me(),"dist")&&me().dist===t.dist))));
 const canRename=i=>isMaster()||(isPres(me(),"state")&&me().org===+i);
 /* संदेश फलक */
 const BP={state:["राज्याध्यक्ष"],dist:["जिल्हाध्यक्ष","सरचिटणीस"],tal:["तालुकाध्यक्ष"]};
 const canPostAt=(lvl,dist,tal)=>{if(isMaster())return true;const m=me();if(!m||!m.role||m.role.self||m.role.lvl!==lvl||!BP[lvl].includes(m.role.post))return false;
  if(lvl==="state")return true;if(m.org!==st.org||m.dist!==dist)return false;return lvl==="dist"||m.tal===tal};
 const whyNoPost=(lvl,dist,tal)=>{const m=me();if(isMaster()||!m||!m.role||m.role.lvl!==lvl||!BP[lvl].includes(m.role.post))return "";
  const box=t=>`<div class="note" style="font-size:14px;margin:12px 0 0;background:light-dark(#fff1cc,#3a2e0c);color:light-dark(#7a5300,#ffd27a);border-radius:10px;padding:10px 12px">${t}</div>`;
  const pn=lvl==="dist"&&m.role.post==="सरचिटणीस"?"जिल्हा सरचिटणीस":m.role.post;
  if(m.role.self)return box(`⏳ आपण स्वतः “${esc(pn)}” हे पद निवडले आहे, पण त्याला अजून <b>मान्यता मिळालेली नाही</b>. ${esc(approverOf(m.role))} यांनी आपल्याला मंजुरी दिल्यावर संदेश लिहिता येईल.`);
  if(lvl==="state")return "";
  if(m.org!==st.org)return box(`आपण “${esc(orgN(m.org))}” चे ${esc(pn)} आहात — संदेश फक्त आपल्या संघटनेच्या फलकावर लिहिता येतो.`);
  if(m.dist!==dist)return box(`आपण <b>${esc(m.dist)}</b> जिल्ह्याचे ${esc(pn)} आहात — संदेश फक्त आपल्या जिल्ह्याच्या फोल्डरमध्ये लिहिता येतो. <button type="button" class="btn o sm" data-mtgo="${esc(m.dist)}|${lvl==="tal"?esc(m.tal):""}">${esc(m.dist)} फोल्डर उघडा →</button>`);
  if(lvl==="tal"&&m.tal!==tal)return box(`आपण ता. <b>${esc(m.tal)}</b> चे ${esc(pn)} आहात — संदेश फक्त आपल्या तालुक्याच्या फोल्डरमध्ये लिहिता येतो. <button type="button" class="btn o sm" data-mtgo="${esc(m.dist)}|${esc(m.tal)}">ता. ${esc(m.tal)} फोल्डर उघडा →</button>`);
  return ""};
 const canMod=n=>{if(isMaster())return true;const m=me();if(!m)return false;if(n.by&&n.by===mySid())return true;
  return n.lvl!=="state"&&m.org===n.org&&(isPres(m,"state")||(isPres(m,"dist")&&m.dist===n.dist))};
 /* फोटो (वेगळ्या collection मध्ये — लागेल तेव्हाच आणले जातात) */
 const avIn=(x,s)=>{const p=x&&D.pics[x.sid];return p?`<img src="${p}" alt="" style="width:${s}px;height:${s}px;border-radius:50%;object-fit:cover;display:block">`
   :x?`<span style="width:${s}px;height:${s}px;border-radius:50%;background:var(--grad);color:#fff;display:grid;place-items:center;font-size:${Math.round(s/2.3)}px;font-weight:800">${esc((x.nm||"?").trim().charAt(0))}</span>`
   :`<span style="width:${s}px;height:${s}px;border-radius:50%;background:var(--g2);border:2px dashed var(--line);display:grid;place-items:center;font-size:${Math.round(s/2)}px;opacity:.7">👤</span>`};
 const av=(x,s=56)=>`<span data-pic="${x&&x.sid?esc(x.sid):""}" data-ps="${s}" style="display:block">${avIn(x,s)}</span>`;
 const avF=(f,s)=>f&&f.pic?`<img src="${f.pic}" alt="" style="width:${s}px;height:${s}px;border-radius:50%;object-fit:cover;display:block">`:avIn(f&&f.nm?{nm:f.nm}:null,s);
 /* फोटो आणणे : चालू असलेली मागणी पुन्हा होत नाही ; अपयश आल्यास "फोटो नाही" असे धरत नाही, पुढच्या वेळी पुन्हा आणतो */
 let picP={};
 const picGet=s=>{if(D.pics[s]!==undefined)return Promise.resolve(D.pics[s]);const M=picP;
  return M[s]||(M[s]=MT.get("mtpic",s).then(r=>{if(M!==picP)return"";if(D.pics[s]===undefined)D.pics[s]=r&&r.p||"";return D.pics[s]}).catch(()=>"").then(p=>{delete M[s];return p}))};
 async function fillPics(b){const want=[...new Set([...b.querySelectorAll("[data-pic]")].map(e=>e.dataset.pic).filter(s=>s&&D.pics[s]===undefined))].slice(0,60);
  if(!want.length)return;await Promise.all(want.map(picGet));
  b.querySelectorAll("[data-pic]").forEach(e=>{const s=e.dataset.pic;if(want.includes(s)&&D.pics[s]){const x=D.mem[s]||(D.me&&D.me.sid===s?D.me:{sid:s,nm:"?"});e.innerHTML=avIn(x,+e.dataset.ps)}})}
 /* फोटो मोबाईलमधून उघडणे : नेहमीच्या पद्धतीने न उघडल्यास (फार मोठा फोटो) दुसरी पद्धत */
 const picFit=async fl=>{try{return await fileFit(fl,240,50*1024)}catch(e){const bm=await createImageBitmap(fl,{resizeWidth:480,resizeQuality:"medium"});try{return fitJpg(bm,240,50*1024)}finally{bm.close&&bm.close()}}};
 /* इंटरनेट बंद असल्यास "जतन होत आहे" वर अडकू नये */
 const picSrv=(sid,p)=>Promise.race([p?MT.set("mtpic",sid,{p}):MT.del("mtpic",sid),new Promise((o,n)=>setTimeout(()=>n({code:"slow"}),30000))]);
 const picEr=e=>{const c=e&&e.code;tbRef(c==="slow"?"net":c);return c==="slow"||c==="unavailable"?"फोटो जतन झाला नाही. इंटरनेट तपासा व रिफ्रेश करा.":c==="permission-denied"?"फोटो जतन झाला नाही. रिफ्रेश करा किंवा पुन्हा प्रयत्न करा.":"फोटो जतन झाला नाही ("+(c||"चूक")+").";};
 const picUI=f=>{if(st.form!==f)return;const a=document.getElementById("mtPhA"),m=document.getElementById("mtPm"),x=document.getElementById("mtPx");if(!a)return;a.innerHTML=avF(f,44);if(x)x.hidden=!f.pic;const[k,t]=f.pm||["",""];m.className="mtPm "+k;m.textContent=t;
  if(k==="bad"&&f.picCh&&f.edit){const r=document.createElement("button");r.type="button";r.className="btn o sm";r.textContent="पुन्हा प्रयत्न करा";r.onclick=()=>picSave(f);m.append(" ",r)}};
 /* आधीची नोंद असल्यास फोटो निवडताच लगेच सर्व्हरवर जतन — खालचे "बदल जतन करा" दाबण्याची वाट पाहत नाही */
 const picSave=async f=>{const p=f.pic||"";f.pm=["","⏳ फोटो जतन होत आहे…"];picUI(f);
  try{await picSrv(f.sid,p);D.pics[f.sid]=p;if((f.pic||"")===p)f.picCh=0;f.pm=["good",p?"✓ फोटो जतन झाला":"✓ फोटो काढला"]}catch(e){console.warn("mtpic",e);f.pm=["bad",picEr(e)]}picUI(f)};
 const postCard=(lvl,post,dist,tal,big)=>{const x=holder(lvl,post,dist,tal),ca=canAssign(lvl,post,dist,tal);
  return `<div class="card mtPc${big?" big":""}"><div class="mtPi">${av(x,big?46:38)}<div><span class="pill p">${esc(post)}</span>
   ${x?`<b>${esc(x.nm)}</b>`:`<span class="mtPe">रिक्त पद</span>`}</div></div>
   ${x?`<div class="mtPd"><a href="tel:+91${esc(x.mob)}">📞 ${esc(mr(x.mob))}</a><small>${esc(x.type||"")}${x.saja?` · ${esc(x.saja)}`:""}</small></div>`:""}
   ${x&&x.role.self?`<span class="pill" style="font-size:11px;background:light-dark(#fff1cc,#3a2e0c);color:light-dark(#7a5300,#ffd27a)">⏳ मंजुरी बाकी</span><small style="font-size:11px;color:var(--mute)">मंजुरी देणार: ${esc(approverOf(x.role))}</small>`:""}
   ${canApprove(x)?`<button type="button" class="btn g sm" data-mtok="${esc(x.sid)}">✓ मंजूर करा</button>`:""}
   ${ca?`<button type="button" class="btn o sm" data-mta="${lvl}|${esc(post)}|${esc(dist||"")}|${esc(tal||"")}">${x?"बदला":"नेमणूक करा"}</button>`:""}</div>`};
 /* पद बदलण्याचा अधिकार : मास्टर, किंवा सध्याचे व नवे दोन्ही पद देऊ शकणारे अध्यक्ष (सर्व्हरच्या नियमांप्रमाणे) */
 const psCan=x=>!mRj(x)&&x.sid!==mySid()&&(isMaster()||(canRole(me(),x,x.role)&&(!(x.role&&x.role.lvl)||canSetRole(me(),x,x.role))));
 const psOne=x=>{if(!psCan(x))return"";if(st.psx!==x.sid)return`<button type="button" class="btn g sm" data-mtps="${esc(x.sid)}">${x.role&&x.role.lvl?"पद बदला":"पद द्या"}</button>`;psIdx(memList());return`<div>${psHTML(x.sid,x,isMaster()?null:r=>canSetRole(me(),x,r))}<div style="display:flex;gap:8px;margin-top:6px"><button type="button" class="btn g sm" data-mtpj="${esc(x.sid)}">✓ पद जतन करा</button><button type="button" class="btn o sm" data-mtps="">रद्द</button></div></div>`};
 const psOneBind=b=>{psBind(b);b.querySelectorAll("[data-mtps]").forEach(t=>t.onclick=()=>{if(st.psx)delete PSL[st.psx];st.psx=t.dataset.mtps;mtRender()});
  b.querySelectorAll("[data-mtpj]").forEach(t=>t.onclick=async()=>{const x=D.mem[t.dataset.mtpj];if(!x||!psCan(x))return;const v=psWant(x.sid,x);if(v===rkey(x.role)&&!(x.role&&x.role.self)){st.psx="";return mtRender()}t.disabled=true;
   try{const r=v?psR(v):null,H=v?(await MT.q("mtm",[["role.lvl",r.lvl],["org",+x.org]])).find(y=>y.sid!==x.sid&&y.role&&!y.role.self&&!mRj(y)&&y.role.post===r.post&&(r.lvl==="state"||y.dist===x.dist)&&(r.lvl!=="tal"||y.tal===x.tal)):null;
    if(!confirm(`${x.nm}\n\n${v?`नवीन पद : ${roleName(r)}${H?`\n${H.sid===mySid()?"आपण स्वतः त्या पदावरून दूर व्हाल.":H.nm+" हे त्या पदावरून दूर होतील."}`:""}`:`“${roleName(x.role)}” हे पद काढून साधे सदस्य करायचे.`}\n\nजतन करायचे?`)){t.disabled=false;return}
    if(!S_ok.has(x.sid))await maSet(x).catch(e=>console.warn("mtok",e&&e.code));
    if(v)await mtAppoint({...x,role:r},H);else await MT.set("mtm",x.sid,memData({...x,role:null}));delete PSL[x.sid];st.psx="";MA=null;st.flash=`✓ ${x.nm} : ${v?roleName(r):"सदस्य"}`;reload()}catch(e){t.disabled=false;alert(mtErr(e))}})};
 const memRow=x=>{const ce=canEdit(x),rp=canResetPw(x);return `<div class="mtR"><div class="mtRi">${av(x,42)}<div>
    <b>${esc(x.nm)}</b>${x.role&&x.role.lvl?` <span class="pill p" style="font-size:11px">${esc(roleName(x.role))}${x.role.self?" ⏳":""}</span>`:""}
    <div>${esc(x.post||x.type)} · ${x.type==="मंडळ अधिकारी"?"मंडळ":"सजा"} : <b>${esc(x.saja||"-")}</b></div>
    <small>📍 ${esc(x.place||"")}${x.tal?`, ता. ${esc(x.tal)}`:""}${x.dist?`, जि. ${esc(x.dist)}`:""} · ${esc(orgN(x.org))}</small></div></div>
    <div class="mtRb"><a class="btn g sm" href="tel:+91${esc(x.mob)}">📞 ${esc(mr(x.mob))}</a>${ce?`<button type="button" class="btn o sm" data-mte="${esc(x.sid)}">बदला</button><button type="button" class="btn o sm" data-mtd="${esc(x.sid)}">काढा</button>`:""}${rp?`<button type="button" class="btn o sm" data-mtpw="${esc(x.sid)}">🔑 पासवर्ड रीसेट</button>`:""}</div>${(h=>h?`<div style="margin:6px 0 0">${h}</div>`:"")(psOne(x))}</div>`};
 const okAttImg=u=>typeof u==="string"&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(u);
 const okAttPdf=u=>typeof u==="string"&&/^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/.test(u);
 const ATT_MAX=880000,IMG_MAX=5;const attLen=L=>(L||[]).reduce((s,a)=>s+(a.u||"").length,0);
 const attHTML=(n,list)=>{const L=list||[],ni=L.filter(a=>a.t==="img"&&okAttImg(a.u)).length;if(ni<2)return attHTML1(n,L);
   /* अनेक फोटो : दोन-तीन रांगांत छोटे फोटो, दाबल्यावर मोठा */
   return `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:6px;margin:6px 0">${L.map((a,i)=>a.t==="img"&&okAttImg(a.u)?`<button type="button" data-mna="${esc(n)}|${i}" title="मोठा फोटो पहा" style="border:0;padding:0;background:none;cursor:zoom-in;display:block"><img src="${a.u}" alt="${esc(a.n)}" style="width:100%;height:130px;object-fit:cover;border-radius:8px;border:1px solid var(--line);display:block"></button>`:"").join("")}</div>`+attHTML1(n,L.map(a=>a.t==="img"?{t:"x"}:a))};
  const attHTML1=(n,list)=>(list||[]).map((a,i)=>a.t==="img"&&okAttImg(a.u)?`<button type="button" data-mna="${esc(n)}|${i}" title="मोठा फोटो पहा" style="border:0;padding:0;background:none;cursor:zoom-in;display:block;margin:6px 0"><img src="${a.u}" alt="${esc(a.n)}" style="max-width:100%;max-height:280px;border-radius:8px;border:1px solid var(--line);display:block"></button>`
  :a.t==="pdf"&&okAttPdf(a.u)?`<button type="button" class="btn o sm" data-mna="${esc(n)}|${i}" style="margin:6px 6px 0 0">📄 ${esc(a.n)} <small style="margin-left:6px;color:var(--mute)">उघडा / डाउनलोड</small></button>`:"").join("");
 const boardTitle=(lvl,dist,tal)=>lvl==="state"?"राज्याध्यक्षांचे संदेश (सर्व संघटना)":lvl==="dist"?`${esc(dist)} जिल्हा — ${esc(orgN(st.org))}`:`ता. ${esc(tal)} — ${esc(orgN(st.org))}`;
 const boardWho=lvl=>lvl==="state"?"चारही संघटनांचे राज्याध्यक्ष":lvl==="dist"?"त्या संघटनेचे जिल्हाध्यक्ष व जिल्हा सरचिटणीस":"त्या संघटनेचे तालुकाध्यक्ष";
 const newsHTML=(lvl="state",dist="",tal="")=>{const key=lvl+"|"+dist+"|"+tal+"|"+st.org;if(st.bk!==key){st.bk=key;st.newsEdit=null;st.draft="";st.att=[]}
  const N=D.news.slice().sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||b.ts-a.ts),cp=canPostAt(lvl,dist,tal);
  const pend=(st.att||[]).map((a,i)=>`<span class="pill d" style="font-size:13px;display:inline-flex;align-items:center;gap:6px;margin:4px 6px 0 0">${a.t==="pdf"?"📄":"🖼️"} ${esc(a.n)} <button type="button" data-mnx="${i}" aria-label="काढा" style="border:0;background:none;color:var(--r);font-weight:800;cursor:pointer;font-size:15px;padding:0 2px">✕</button></span>`).join("");
  return `<details class="card mtNw" style="border:2px solid var(--p);margin:0 0 14px" open><summary style="cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:24px">📂</span><b style="font-size:18px">📢 ${boardTitle(lvl,dist,tal)}</b><span class="pill p" style="font-size:12px">${mr(N.length)} संदेश</span><span style="margin-left:auto">▾</span></summary>
   <div style="margin-top:8px">${N.length?N.map(n=>`<div style="padding:10px 0;border-bottom:1px dashed var(--line)">${n.pin?`<span class="pill p" style="font-size:11px">📌 महत्त्वाचे</span> `:""}${lvl==="state"&&n.org!=null&&n.org!==""?`<span class="pill d" style="font-size:11px">🤝 ${esc(orgN(n.org))}</span>`:""}${n.txt?`<div style="white-space:pre-wrap;font-size:15px">${esc(n.txt)}</div>`:""}${attHTML(n.id,n.att)}<div style="font-size:12px;color:var(--mute);margin-top:4px">— ${esc(n.nm)} (${esc(n.post)}) · ${esc(n.at)}</div>${canMod(n)?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn o sm" data-mnp="${esc(n.id)}">${n.pin?"सामान्य करा":"📌 वर ठेवा"}</button><button type="button" class="btn o sm" data-mne="${esc(n.id)}">बदला</button><button type="button" class="btn o sm" data-mnd="${esc(n.id)}">काढा</button></div>`:""}</div>`).join(""):`<p style="color:var(--mute);margin:0">अजून एकही संदेश नाही.</p>`}
   ${cp?`<div class="card mtNB" style="margin:8px 0 0;background:var(--g2)"><div style="display:flex;align-items:center;justify-content:space-between"><b>${st.newsEdit?"✏️ संदेश बदला":"✍️ नवीन संदेश"}</b>${st.newsEdit?`<button type="button" class="btn o sm" id="mtNC">रद्द</button>`:""}</div>
    <textarea id="mtNT" rows="1" style="width:100%;box-sizing:border-box;margin-top:6px;resize:none;overflow:hidden;min-height:0;line-height:24px;display:block;font:16px Mukta;padding:8px 10px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)" placeholder="${lvl==="state"?"राज्यातील सर्व सदस्यांसाठी संदेश टाइप करा":lvl==="dist"?"जिल्ह्यातील सदस्यांसाठी संदेश टाइप करा":"तालुक्यातील सदस्यांसाठी संदेश टाइप करा"}">${esc(st.draft||"")}</textarea>
    <div>${pend}</div><div class="err" id="mtNE"></div>
    <div class="mtN3"><label class="btn o sm">📄 PDF जोडा<input type="file" id="mtNF" accept="application/pdf,.pdf" hidden></label><label class="btn o sm">🖼️ फोटो जोडा<input type="file" id="mtNI" accept="image/*" multiple hidden></label><button type="button" class="btn g sm" id="mtNS">${st.newsEdit?"बदल जतन करा":"संदेश प्रसिद्ध करा"}</button></div></div>`:whyNoPost(lvl,dist,tal)}</div></details>`};
 const bindBoard=(b,lvl="state",dist="",tal="")=>{const go=()=>mtRender(),E=()=>document.getElementById("mtNE");
  const ta=document.getElementById("mtNT");/* रिकामा / एका ओळीचा संदेश : एकच ओळ ; मोठा झाला की वाढतो, आधीच्या उंचीपर्यंत (१२५px), मग आत सरकतो */const fit=()=>{if(!ta.value){ta.style.height="46px";ta.style.overflowY="hidden";return}ta.style.height="0";const h=ta.scrollHeight+3;ta.style.height=Math.min(125,Math.max(44,h))+"px";ta.style.overflowY=h>125?"auto":"hidden"};if(ta){ta.oninput=()=>{st.draft=ta.value;fit()};fit()}
  const keep=()=>{const t=document.getElementById("mtNT");if(t)st.draft=t.value};
  const nf=document.getElementById("mtNF");if(nf)nf.onchange=()=>{const fl=nf.files[0];if(!fl)return;keep();
   if(!/pdf$/i.test(fl.type)&&!/\.pdf$/i.test(fl.name)){E().textContent="फक्त PDF फाईल जोडता येते.";return}
   if(fl.size>600*1024){E().textContent="PDF फाईल ६०० KB पेक्षा मोठी आहे — लहान (compress केलेली) फाईल निवडा.";return}
   const r=new FileReader();r.onload=()=>{const u=String(r.result).replace(/^data:[^;]*;/,"data:application/pdf;");if(!okAttPdf(u)){E().textContent="ही PDF फाईल वाचता आली नाही.";return}
    if(attLen(st.att)+u.length>ATT_MAX){E().textContent="एका संदेशातील फाईल्स खूप मोठ्या होत आहेत — एखादी फाईल काढा.";return}st.att.push({t:"pdf",n:fl.name,u});go()};r.readAsDataURL(fl)};
  const ni=document.getElementById("mtNI");if(ni)ni.onchange=async()=>{keep();/* एका संदेशात जास्तीत जास्त ५ फोटो — प्रत्येक सुमारे १२० KB पर्यंत लहान, म्हणजे पाचही बसतात */for(const fl of ni.files){if((st.att||[]).filter(x=>x.t==="img").length>=IMG_MAX){st.err="att5";break}try{const u=await fileFit(fl,1200,120*1024);if(attLen(st.att)+u.length>ATT_MAX){st.err="att";break}st.att.push({t:"img",n:fl.name||"फोटो",u})}catch(x){}}ni.value="";
   go();if(st.err==="att"||st.err==="att5"){const m=st.err==="att5"?"एका संदेशात जास्तीत जास्त ५ फोटो जोडता येतात — बाकी फोटो दुसऱ्या संदेशात टाका.":"एका संदेशात इतकेच फोटो बसतात — बाकी फोटो दुसऱ्या संदेशात टाका.";st.err="";const e=E();if(e)e.textContent=m}};
  b.querySelectorAll("[data-mnx]").forEach(x=>x.onclick=()=>{keep();st.att.splice(+x.dataset.mnx,1);go()});
  const ns=document.getElementById("mtNS");if(ns)ns.onclick=async()=>{keep();const t=(st.draft||"").trim(),att=(st.att||[]).slice();
   if(!t&&!att.length){E().textContent="संदेश टाइप करा किंवा PDF / फोटो जोडा.";return}
   ns.disabled=true;ns.textContent="पाठवत आहे…";
   try{if(st.newsEdit){const n=D.news.find(x=>x.id===st.newsEdit);if(n){const {id,...d}=n;await MT.set("mtn",id,{...d,txt:t,att,at:today()+" (बदलले)"})}}
    else{const mm=me();await MT.add("mtn",{lvl,org:lvl==="state"?(mm?mm.org:null):st.org,dist:lvl==="state"?"":dist,tal:lvl==="tal"?tal:"",txt:t,att,by:mm?mm.sid:"MASTER",nm:mm?mm.nm:"मास्टर",
     post:mm&&mm.role?(lvl==="dist"&&mm.role.post==="सरचिटणीस"?"जिल्हा सरचिटणीस":mm.role.post):"प्रशासक",at:today(),ts:Date.now(),pin:false})}
    st.newsEdit=null;st.draft="";st.att=[];reload()}
   catch(e){ns.disabled=false;ns.textContent="पुन्हा पाठवा";E().textContent=mtErr(e)}};
  b.querySelectorAll("[data-mtgo]").forEach(x=>x.onclick=()=>{const[d,t]=x.dataset.mtgo.split("|");st.dist=d;st.tal=t||"";if(me())st.org=me().org;go();scrollTo(0,0)});
  const nc=document.getElementById("mtNC");if(nc)nc.onclick=()=>{st.newsEdit=null;st.draft="";st.att=[];go()};
  b.querySelectorAll("[data-mne]").forEach(x=>x.onclick=()=>{const n=D.news.find(y=>y.id===x.dataset.mne);if(!n||!canMod(n))return;st.newsEdit=n.id;st.draft=n.txt||"";st.att=(n.att||[]).slice();go();setTimeout(()=>{const t=document.getElementById("mtNT");if(t){t.focus();t.scrollIntoView({block:"center"})}},0)});
  b.querySelectorAll("[data-mnp]").forEach(x=>x.onclick=async()=>{const n=D.news.find(y=>y.id===x.dataset.mnp);if(!n||!canMod(n))return;const {id,...d}=n;try{await MT.set("mtn",id,{...d,pin:!n.pin});reload()}catch(e){alert(mtErr(e))}});
  b.querySelectorAll("[data-mnd]").forEach(x=>x.onclick=async()=>{const n=D.news.find(y=>y.id===x.dataset.mnd);if(!n||!canMod(n))return;if(!confirm("हा संदेश काढायचा?"))return;try{await MT.del("mtn",n.id);reload()}catch(e){alert(mtErr(e))}});
  b.querySelectorAll("[data-mna]").forEach(x=>x.onclick=async()=>{const[id,i]=x.dataset.mna.split("|"),n=D.news.find(y=>y.id===id),a=n&&n.att&&n.att[+i];if(!a)return;
   try{const bl=await (await fetch(a.u)).blob(),u=URL.createObjectURL(bl);const w=window.open(u,"_blank");if(!w)await saveFile(bl,a.n||(a.t==="pdf"?"संदेश.pdf":"फोटो.jpg"))}catch(e){alert("फाईल उघडता आली नाही.")}})};
 const talsOf=d=>[...new Set((TALS[d]||[]).concat(memList().filter(m=>m.dist===d).map(m=>m.tal).filter(Boolean)))];
 function mtErr(e){const c=e&&e.code||e||"net";if(c==="permission-denied")tbRef(c);return c==="permission-denied"?"हे काम झाले नाही. रिफ्रेश करा. तरीही न झाल्यास हे काम आपल्या पदाला करता येत नाही.":c==="invalid-argument"?"माहिती खूप मोठी आहे — फोटो / PDF लहान करा.":(window.fbErr?fbErr(c):"काहीतरी चुकले ("+c+")")}
 /* ===== इंग्रजीत टाइप केलेले आपोआप मराठीत (सदस्य नोंदणी — वैयक्तिक माहिती) ===== */
 const MRK="tb-mr-type-v1";const mrOn=()=>{try{return localStorage.getItem(MRK)!=="0"}catch(e){return true}};
 const MR_C=[["ksh","क्ष"],["dny","ज्ञ"],["gny","ज्ञ"],["chh","छ"],["Sh","ष"],["sh","श"],["ch","च"],["Th","ठ"],["th","थ"],["Dh","ढ"],["dh","ध"],["kh","ख"],["gh","घ"],["jh","झ"],["ph","फ"],["bh","भ"],["T","ट"],["D","ड"],["N","ण"],["L","ळ"],["k","क"],["g","ग"],["c","क"],["q","क"],["j","ज"],["z","झ"],["t","त"],["d","द"],["n","न"],["p","प"],["f","फ"],["b","ब"],["m","म"],["y","य"],["r","र"],["l","ल"],["v","व"],["w","व"],["s","स"],["h","ह"],["x","क्स"]];
 const MR_V=[["aa","आ","ा"],["ai","ऐ","ै"],["au","औ","ौ"],["ou","औ","ौ"],["ee","ई","ी"],["ii","ई","ी"],["oo","ऊ","ू"],["uu","ऊ","ू"],["A","आ","ा"],["I","ई","ी"],["U","ऊ","ू"],["a","अ",""],["i","इ","ि"],["u","उ","ु"],["e","ए","े"],["o","ओ","ो"]];
 const mrFind=(A,w,k)=>{for(const x of A)if(w.startsWith(x[0],k))return x;const lw=w.toLowerCase();for(const x of A)if(x[0]===x[0].toLowerCase()&&lw.startsWith(x[0],k))return x;return null};
 const mrWord=w0=>{let w=w0.charAt(0).toLowerCase()+w0.slice(1);w=w.replace(/aon$/i,"aav").replace(/sht/g,"ShT").replace(/^shri/,"shree");let o="",i=0;const L=w.length;
  while(i<L){const ch=w[i];if(/[0-9]/.test(ch)){o+="०१२३४५६७८९"[+ch];i++;continue}
   if(ch==="M"){o+="ं";i++;continue}
   if(i>0&&(ch==="n"||ch==="m")&&i+1<L){const nx=mrFind(MR_C,w,i+1);const ok=ch==="n"?nx&&!/^[nyhm]$/i.test(nx[0])&&nx[0]!=="dny":nx&&/^(p|ph|b|bh)$/.test(nx[0]);if(ok&&/[aeiouAIU]/.test(w[i-1]||"")){o+="ं";i++;continue}}
   const c=mrFind(MR_C,w,i);if(c){o+=c[1];i+=c[0].length;const v=mrFind(MR_V,w,i);
    if(v){const end=i+v[0].length>=L;let m=v[2];if(end&&L>2){if(v[0]==="a")m="ा";else if(v[0]==="i")m="ी";else if(v[0]==="u")m="ू"}o+=m;i+=v[0].length}
    else if(i<L&&mrFind(MR_C,w,i))o+="्";continue}
   const v=mrFind(MR_V,w,i);if(v){o+=v[1];i+=v[0].length;continue}
   o+=ch;i++}
  return o};
 const mrLocal=t=>String(t).replace(/[A-Za-z0-9]+/g,w=>/[A-Za-z]/.test(w)?mrWord(w):w.replace(/[0-9]/g,d=>"०१२३४५६७८९"[+d]));
 const mrAll=()=>{}; /* आता शब्द टाइप करतानाच पर्याय यादीतून निवडला जातो */
 const mrCache={};
 async function mrGoogle(w){if(mrCache[w])return mrCache[w];try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),1500);
   const r=await fetch("https://inputtools.google.com/request?text="+encodeURIComponent(w)+"&itc=mr-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8",{signal:ac.signal});clearTimeout(tm);
   const j=await r.json();const v=j&&j[0]==="SUCCESS"&&j[1]&&j[1][0]&&j[1][0][1]&&j[1][0][1][0];if(v&&/^[ऀ-ॿ]+$/.test(v))return mrCache[w]=v}catch(e){}return null}
 const mrBind=el=>{if(!el||el.dataset.mr)return;el.dataset.mr="1";
  el.addEventListener("input",()=>{if(!mrOn())return;const v=el.value,p=el.selectionStart;if(p==null||p<2)return;if(!/[\s,.\-/()]/.test(v.charAt(p-1)))return;
   const m=v.slice(0,p-1).match(/([A-Za-z][A-Za-z0-9]*)$/);if(!m)return;const w=m[1],s0=p-1-w.length,loc=mrLocal(w);
   el.value=v.slice(0,s0)+loc+v.slice(p-1);const np=s0+loc.length+1;try{el.setSelectionRange(np,np)}catch(x){}
   mrGoogle(w.toLowerCase()).then(g=>{if(!g||g===loc)return;const cur=el.value,ix=cur.lastIndexOf(loc);if(ix<0)return;const cp=el.selectionStart,d=g.length-loc.length;el.value=cur.slice(0,ix)+g+cur.slice(ix+loc.length);if(document.activeElement===el&&cp!=null){const q=cp>ix?cp+d:cp;try{el.setSelectionRange(q,q)}catch(x){}}})});
  el.addEventListener("blur",()=>{if(mrOn()&&/[A-Za-z0-9]/.test(el.value))el.value=mrLocal(el.value)})};
 const mrBar=()=>`<label class="mrB"><input type="checkbox" id="mtMr" ${mrOn()?"checked":""}><span>इंग्रजीत टाइप करा → मराठी पर्याय</span></label>`;
 const roleOpts=f=>{const cur=f.rsel!==undefined?f.rsel:(f.role&&f.role.lvl?f.role.lvl+"|"+f.role.post:"");const o=(lvl,list,lab)=>`<optgroup label="${lab}">${list.map(p=>{const v=lvl+"|"+p;return `<option value="${esc(v)}" ${v===cur?"selected":""}>${esc(postNm(lvl,p))}</option>`}).join("")}</optgroup>`;
  return `<option value="">सदस्य (कोणतेही पद नाही)</option>`+o("tal",TP,"तालुका कार्यकारिणी (आपला तालुका)")+o("dist",DP,"जिल्हा कार्यकारिणी (आपला जिल्हा)")+o("state",SP,"राज्य कार्यकारिणी")};
 /* सजा व सजा अंतर्गत गावे : गावे place मध्ये "गाव१, गाव२" अशी ; जुन्या नोंदीत फक्त सजा असल्यास तलाठी लॉग इनमधील गावे */
 const plVils=(pl,sj)=>{const L=[...new Set(String(pl||"").split(/[,/]/).map(x=>x.trim()).filter(Boolean))];return L.includes(sj)?L:sj?[sj]:[]};
 const formVils=f=>{if(f.vils)return;f.vils=plVils(f.place,f.saja);const u=talU(),c=u&&f.sid===mySid()?TS[u.mob]:null;
  if(c&&c.vils&&c.vils.length&&f.vils.length<2&&(!f.saja||(c.ta===f.tal&&c.ji===f.dist&&c.vils.includes(f.saja)))&&(!f.dist||c.ji===f.dist)&&(!f.tal||c.ta===f.tal)){f.vils=c.vils.slice();f.saja=f.saja||c.saja||c.vils[0];f.dist=c.ji;f.tal=c.ta}};
 const vilAdd=(f,v)=>{v=norm(toMr(v));if(!v)return;const F=!f.vils.length&&smFind(v,f.tal,f.dist);
  if(F&&F.ta===f.tal&&F.ji===f.dist&&F.vils&&F.vils.length){f.vils=F.vils.slice();f.saja=F.vils.includes(F.saja)?F.saja:F.vils[0]}else{if(!f.vils.includes(v))f.vils.push(v);if(!f.saja)f.saja=v}};
 const sajaHTMLm=f=>`<div style="grid-column:1/-1"><label for="mtSs">सजा व सजा अंतर्गत गावे</label>${tbVilSelect("mtSs",f.dist,f.tal,"",f.vils.length?"— आणखी गाव निवडा —":"— गाव निवडा —",f.vils,()=>window.mtRender&&mtRender())}
   <div id="mtSo" hidden style="display:flex;gap:8px;margin-top:6px"><input id="mtSi" lang="mr" placeholder="सजा / गावाचे नाव लिहा" style="flex:1;min-width:0"><button type="button" class="btn g sm" id="mtSa">जोडा</button></div>
   ${f.vils.length?`<div class="sjC">${f.vils.map((v,k)=>`<span class="${v===f.saja?"on":""}"><button type="button" data-mvs="${k}" title="हे गाव सजा म्हणून ठेवा">${v===f.saja?"सजा : ":""}${esc(v)}</button><button type="button" data-mvx="${k}" aria-label="${esc(v)} काढा">✕</button></span>`).join("")}</div>`:""}</div>`;
 /* महसूल मंडळे (mandal-mh.json) : फक्त मंडळ अधिकारी नोंदणीत लागते, म्हणून तेव्हाच आणली जाते. null = येत आहे, [] = यादी नाही → स्वतः लिहा */
 let MND=null,mndB=0,mndE=0;
 const mndL=(d,t)=>{if(!d||!t)return[];if(MND)return String((MND[norm(d)]||{})[norm(t)]||"").split(";").filter(Boolean);if(mndE)return[];
  if(!mndB){mndB=1;const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);fetch("mandal-mh.json?v=1",{signal:ac.signal}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{MND=j}).catch(()=>{mndE=1}).then(()=>{clearTimeout(tm);mndB=0;if(st.form&&document.getElementById("mtSave")){readF();mtRender()}else if(window._auMo)_auMo()})}
  return null};
 const mndNm=s=>norm(s).replace(/\s*(महसूल\s*)?मंडळ$/,"");
 const mndHTML=f=>{const d=f.dist,t=f.tal,no=!d||!t,L=no?[]:mndL(d,t),cur=norm(f.saja||"");
  if(L===null)return`<select id="mtMs" data-kh="mn" disabled><option value="">⏳ मंडळांची यादी येत आहे…</option></select><input id="mtS" value="${esc(cur)}" hidden>`;
  if(!no&&!L.length)return`<input id="mtS" value="${esc(cur)}" placeholder="मंडळाचे नाव लिहा">`;
  const hit=cur?L.find(x=>norm(x)===mndNm(cur)):"";
  return`<select id="mtMs" data-kh="mn" ${no?"disabled":""}><option value="">${no?"आधी जिल्हा व तालुका निवडा":"— मंडळ निवडा —"}</option>${cur&&!hit?`<option value="${esc(cur)}" selected>${esc(cur)}</option>`:""}${L.map(x=>`<option value="${esc(x)}" ${x===hit?"selected":""}>${esc(x)}</option>`).join("")}<option value="__o">इतर (यादीत नाही — स्वतः लिहा)</option></select><input id="mtS" value="${esc(hit||cur)}" placeholder="मंडळाचे नाव लिहा" hidden style="margin-top:6px">`};
 const formHTML=()=>{const f=st.form,mo=f.type==="मंडळ अधिकारी";if(!mo){formVils(f);if(f.saja&&tbVilFixReady(f.dist,f.tal,()=>window.mtRender&&mtRender())){const F=x=>tbVilFix(f.dist,f.tal,x);f.saja=F(f.saja);f.vils=[...new Set(f.vils.map(F))]}}
  return `<div class="card" style="border:2px solid var(--p)"><h3 style="margin:0 0 4px">${f.edit?"माहिती बदला":`📝 ${esc(f.type)} नोंदणी`}</h3><p style="font-size:14px;color:var(--mute);margin:0 0 8px">सेवार्थ ID : <b>${esc(mySv(f.sid))}</b>${f.edit?"":" — आपली माहिती भरा. ती आपल्या संघटनेच्या जिल्हा व तालुक्याच्या फोल्डरमध्ये सदस्यांना दिसेल."}</p>${mrBar()}
   <div class="mtPh"><span class="mtPhW"><span id="mtPhA">${avF(f,44)}</span><button type="button" id="mtPx" aria-label="फोटो काढा" title="फोटो काढा" ${f.pic?"":"hidden"}>✕</button></span><label class="btn g">📷 कॅमेरा<input id="mtPb" type="file" accept="image/*" capture="environment" hidden></label><label class="btn g">🤳 सेल्फी<input id="mtPc" type="file" accept="image/*" capture="user" hidden></label><label class="btn g">📁 अपलोड<input id="mtP" type="file" accept="image/*" hidden></label></div><div class="mtPm" id="mtPm" role="status"></div>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0 10px">
    <div><label>पूर्ण नाव</label><input id="mtN" value="${esc(f.nm||"")}" placeholder="उदा. रामेश्वर भागवत गोरे"></div>
    <div><label>मोबाईल नंबर</label><input id="mtM" type="tel" inputmode="numeric" maxlength="20" value="${esc(f.mob||"")}"></div>
    <div><label>सध्या कार्यरत पद</label><select id="mtPo">${(mo?["मंडळ अधिकारी","अतिरिक्त कार्यभार — मंडळ अधिकारी","निवृत्त"]:["तलाठी (ग्राम महसूल अधिकारी)","अतिरिक्त कार्यभार — तलाठी","निवृत्त"]).map(x=>`<option ${x===f.post?"selected":""}>${x}</option>`).join("")}</select></div>
    <div><label for="mtD">जिल्हा</label>${jiBox("mtD",f.dist)}</div>
    <div><label for="mtT">तालुका</label>${(()=>{const T=talsOf(f.dist),oth=f.talO||(f.tal&&!T.includes(f.tal));
     return `${taBox("mtT",f.dist,oth?"":f.tal,0,f.dist?`<option value="__o" ${oth?"selected":""}>इतर (यादीत नाही — स्वतः लिहा)</option>`:"")}${oth?`<input id="mtTo" value="${esc(T.includes(f.tal)?"":f.tal||"")}" placeholder="तालुक्याचे नाव लिहा" style="margin-top:6px">`:""}`})()}</div>
    ${mo?`<div><label for="mtMs">महसूल मंडळ</label>${mndHTML(f)}</div>`:sajaHTMLm(f)}
    <div><label>संघटना</label><select id="mtO">${f.org==null||f.org===""?`<option value="" selected>— निवडा —</option>`:""}${D.orgs.map((o,i)=>`<option value="${i}" ${+f.org===i&&f.org!==""&&f.org!=null?"selected":""}>${esc(o)}</option>`).join("")}</select></div>
    <div><label>📁 संघटनेतील आपले पद</label><select id="mtR">${roleOpts(f)}</select></div>
   </div>
   <p style="font-size:14px;color:var(--mute);margin:6px 0 0">एकाच मंजुरीत सदस्यत्व आणि निवडलेले पद दोन्ही मिळतात. पद निवडले नाही, तर आपण साधे सदस्य राहाल. अध्यक्ष नंतर आपले पद बदलू शकतात.</p>
   <div class="err" id="mtE"></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn g" id="mtSave">${f.edit?"बदल जतन करा":"नोंदणी करा"}</button><button type="button" class="btn o" id="mtCancel">रद्द करा</button></div></div>`};
 const readF=()=>{const f=st.form,g=id=>(document.getElementById(id)||{}).value||"";Object.assign(f,{nm:g("mtN").trim(),mob:en(g("mtM")).trim(),post:g("mtPo"),dist:g("mtD"),talO:g("mtT")==="__o",tal:(g("mtT")==="__o"?g("mtTo"):g("mtT")).trim(),org:g("mtO")===""?"":+g("mtO"),rsel:g("mtR")});if(f.type==="मंडळ अधिकारी")f.place=f.saja=g("mtS").trim();else f.place=(f.vils||[]).join(", ")};
 /* सर्व्हरच्या नियमांप्रमाणे (okMem) : प्रत्येक क्षेत्र योग्य प्रकारात; पदात फक्त lvl, post, self */
 const memRole=r=>{if(!r||!r.lvl)return null;const o={lvl:r.lvl,post:String(r.post||"")};if(r.self!==undefined)o.self=r.self?1:0;return o};
 const memData=f=>({sid:f.sid,type:["तलाठी","मंडळ अधिकारी"].includes(f.type)?f.type:"तलाठी",nm:String(f.nm||""),mob:String(f.mob||""),post:f.post,place:f.place,dist:String(f.dist||""),tal:String(f.tal||""),saja:f.saja,org:+f.org,addr:String(f.addr||""),role:memRole(f.role),ts:f.ts||Date.now()});
 window.mtReset=()=>{st.dist="";st.tal="";st.form=null;st.assign=null;st.q=""};
 document.querySelectorAll('#nav a[href="#mitalathi"]').forEach(a=>a.addEventListener("click",()=>window.mtReset()));
 window.mtBackStep=()=>{if(st.form){st.form=null;mtRender();return true}if(st.assign){st.assign=null;mtRender();return true}if(st.tal){st.tal="";mtRender();return true}if(st.dist){st.dist="";mtRender();return true}return false};
 /* ===== लॉग इन : सेवार्थ ID + पासवर्ड (Firebase) ===== */
 let au={tab:"in",sid:""};
 const AUV='<div class="pinC"><label><input type="checkbox" id="auV" checked> पासवर्ड सेव्ह करा</label></div>';
 const pwRow=(id,lab,ph,show)=>`<label for="${id}">${lab}</label><div style="display:flex;gap:6px"><input id="${id}" type="${show?"text":"password"}" autocomplete="${id==="auP"&&!show?"current-password":"new-password"}" autocapitalize="off" spellcheck="false" placeholder="${ph||""}" style="flex:1"><button type="button" class="btn o sm" data-eye="${id}" aria-label="पासवर्ड दाखवा" style="margin:0">👁</button></div>`;
 const talU=()=>typeof FBU!=="undefined"&&FBU&&FBU.kind==="staff"&&FBU.role==="talathi"?FBU:null;
 /* संघटनेचा अंदाज : रत्नागिरी-सिंधुदुर्ग, विदर्भ, उर्वरित महाराष्ट्र (बदलता येतो) */
 const orgOf=d=>["रत्नागिरी","सिंधुदुर्ग"].includes(d)?2:["नागपूर","वर्धा","भंडारा","गोंदिया","चंद्रपूर","गडचिरोली","अमरावती","अकोला","यवतमाळ","वाशिम","बुलढाणा"].includes(d)?1:0;
 /* संघटनेचे जिल्हे : क्र. ४ (विदर्भ मंडळाधिकारी) साठीही विदर्भाचेच ११ जिल्हे */
 const orgDs=o=>DIST.filter(d=>orgOf(d)===(+o===3?1:+o));
 /* संघटना खात्यात लॉग इन ; मास्टरने थेट नोंदणी केलेले खाते गुप्त पासवर्डने उघडून तलाठी लॉग इनचाच पासवर्ड बसवणे */
 async function mtIn(id,k){let r=await MT.login(id,k);if(r.err==="pw"){const mk=await FB.mkGet().catch(()=>"");if(mk){const r2=await MT.login(id,mk);if(!r2.err){r=r2;await MT.setPw(k).then(()=>FB.mkClr()).catch(x=>console.warn("setPw",x&&x.code))}}}return r}
 /* लॉग इन झाल्यावर : सदस्याची नोंद नसल्यास तलाठी लॉग इनमधील माहितीवरूनच बनवणे */
 async function mtJoin(sid,f){let m=null;m=await MT.get("mtm",sid);if(!m)await MT.set("mtm",sid,memData({sid,type:f.type||"तलाठी",nm:f.nm,mob:f.mob,post:f.post||"तलाठी (ग्राम महसूल अधिकारी)",place:f.place||f.saja,dist:f.ji,tal:f.ta,saja:f.saja,org:f.org,addr:"",role:f.role||null})).then(()=>{window.TBST&&TBST.inc("members")});
  /* आधीच सदस्य, पण पद नाही : आता निवडलेले पद मंजुरीसाठी पाठवणे */else if(f.role&&!(m.role&&m.role.lvl)&&!mRj(m))await MT.set("mtm",sid,memData({...m,role:f.role})).catch(e=>console.warn("role",e&&e.code));
  if(f.type==="मंडळ अधिकारी")return;
  mtkSet(f.mob,{sid});try{sessionStorage.removeItem("tbMtOut")}catch(e){}/* तात्पुरत्या खात्याने आत आल्यास खरा सेवार्थ ID पुसू नये */{const s=f.sv||(sid===tmpSid(f.mob)&&FB.sv?"":sid);if(s&&s!==FB.sv&&FB.svSave)FB.svSave(s)}mailCall({a:"link"},1).then(r=>{if(r.m)mailSet()}).catch(()=>{})}
 /* तलाठी पानावरील वरचा फोल्डर : सेवार्थ ID टाकताच संघटनेत थेट लॉग इन */
 window.mtGoSid=v=>{if(!mySid()){const id=sidN(v||"");if(!okSid(id)||!/[A-Z]/.test(id))return"योग्य सेवार्थ ID टाका.";try{sessionStorage.removeItem("tbMtOut")}catch(e){}au={tab:"in",sid:id,go:1}}
  if(location.hash==="#mitalathi")mtRender();else location.hash="mitalathi";return""};
 /* तलाठी लॉग इन असल्यास : फक्त सेवार्थ ID */
 function mtQuick(b,u){const c=myTS();
  if(!c){if(tsWait()){b.innerHTML=`<div class="card"><p style="margin:0;color:var(--mute)">⏳ माहिती सर्व्हरवरून येत आहे…</p></div>`;setTimeout(()=>{if(location.hash==="#mitalathi"&&!mySid())mtRender()},700);return}
   b.innerHTML=`<div class="card"><p style="margin:0 0 8px">आधी तलाठी लॉग इनमध्ये आपला सजा व गावे निवडा.</p><a class="btn g" href="#income" style="width:100%">सजा व गावे निवडा</a></div>`;return}
  const K=mtkGet(u.mob),nm=(window.FB&&FB.nm)||"",sid=au.sid||K.sid||(window.FB&&FB.sv)||"";let out="";try{out=sessionStorage.getItem("tbMtOut")}catch(e){}
  const auto=(K.k||au.go&&svGet(u.mob,SVT))&&okSid(sid)&&!out&&!au.tried;
  b.innerHTML=`<div class="card" style="max-width:520px;margin:0 auto"><h3 style="margin:0 0 6px">🔐 तलाठी संघटना — लॉग इन</h3>
   <div class="ok" style="margin:0 0 10px;padding:8px 12px;line-height:1.4">${nm?`<b>${esc(nm)}</b><br>`:""}सजा ${esc(c.saja)}, ता. ${esc(c.ta)}, जि. ${esc(c.ji)}<br>मोबाईल ${esc(u.mob)}</div>
   <form id="auF" novalidate><div id="auSd" ${sid===tmpSid(u.mob)?"hidden":""}><label for="auS" style="margin-top:0">सेवार्थ ID</label><input id="auS" autocomplete="off" autocapitalize="characters" value="${esc(sid)}" ></div>
    ${nm?"":`<label for="auN">पूर्ण नाव</label><input id="auN" autocomplete="off" placeholder="उदा. रामेश्वर भागवत गोरे">`}
    <label for="auO">संघटना</label><select id="auO">${D.orgs.map((o,i)=>`<option value="${i}" ${i===orgOf(c.ji)?"selected":""}>${esc(o)}</option>`).join("")}</select>
    <label for="auR">संघटनेतील आपले पद</label><select id="auR">${roleOpts({rsel:au.rs||""})}</select>
    ${K.k?"":`<input type="text" autocomplete="username" value="${esc(u.mob)}" readonly tabindex="-1" aria-hidden="true" style="position:absolute;width:1px;height:1px;opacity:0;padding:0;border:0;pointer-events:none">`+pwRow("auP","तलाठी लॉग इनचा पासवर्ड")+AUV}
    <div id="auOld" hidden>${pwRow("auQ","या सेवार्थ ID चा जुना पासवर्ड")}</div>
    <div class="err" id="auE"></div><button class="btn g" style="width:100%" id="auB">लॉग इन करा</button></form>
   <p style="margin:10px 0 0;font-size:15px"><a href="#" id="auFull">मंडळ अधिकारी / दुसरे खाते</a></p></div>`;
  const $=id=>document.getElementById(id),E=m=>{const e=$("auE");if(e)e.textContent=m},S=$("auS");
  if(!K.k)$("auP").value=svGet(u.mob,SVT);if(!nm&&window.mrIME)mrIME($("auN"));S.oninput=()=>{const p=S.selectionStart,v=sidN(S.value);if(v!==S.value){S.value=v;try{S.setSelectionRange(p,p)}catch(e){}}au.sid=v};
  $("auFull").onclick=e=>{e.preventDefault();au.full=1;mtAuth(b)};
  b.querySelectorAll("[data-eye]").forEach(x=>x.onclick=()=>{const i=$(x.dataset.eye);i.type=i.type==="password"?"text":"password"});
  $("auF").onsubmit=async e=>{if(e)e.preventDefault();let id=sidN(S.value),real="";const B=$("auB"),old=!$("auOld").hidden&&$("auQ").value,name=nm||norm(toMr($("auN").value)),org=+$("auO").value,rs=$("auR").value;E("");au.sid=id;au.rs=rs;
   if(!okSid(id)||!/[A-Z]/.test(id))return E("योग्य सेवार्थ ID टाका.");if(!okNm(name))return E("पूर्ण नाव लिहा.");if(!$("auOld").hidden&&!old)return E("जुना पासवर्ड टाका.");
   if(!K.k&&$("auP").value.length<6)return E("तलाठी लॉग इनचा पासवर्ड टाका.");
   const t="लॉग इन करा";B.disabled=true;B.textContent="थांबा…";const stop=m=>{st.busy=0;B.disabled=false;B.textContent=t;E(m)};
   try{let k=K.k;if(!k){const pw=$("auP").value,r=await FB.staffLogin(u.mob,pw);if(r.err)return stop(r.err==="pw"?"तलाठी लॉग इनचा पासवर्ड चुकीचा आहे.":mtErr(r.err));k=await mtKey(pw);mtkSet(u.mob,{k});K.k=k;svPut(u.mob,pw,svKeep("au"),SVT)}
    st.busy=1;let nv=await MT.ver(id)===null;
    if(nv&&id!==tmpSid(u.mob)&&await MT.ver(tmpSid(u.mob))!==null){/* मास्टरने ID विना नोंदणी केलेली आहे : तेच खाते, नवीन नाही */if(okReal(id))real=id;id=tmpSid(u.mob);nv=false}
    if(nv&&!okRev(id)){if(/^DEMO/.test(id)){au.sid="";S.value="";$("auSd").hidden=false;return stop("आपला सेवार्थ ID टाका.")}return stop(REVE)}let r=nv?await MT.register(id,k):await mtIn(id,k);
    if(["pw","exists"].includes(r.err)){if(!old){stop("या सेवार्थ ID चे खाते आधीच आहे. त्याचा जुना पासवर्ड एकदाच टाका ; पुढे तलाठी लॉग इनचाच पासवर्ड चालेल.");$("auOld").hidden=false;$("auQ").focus();return}
     r=await MT.login(id,old);if(!r.err)await MT.setPw(k).catch(x=>console.warn("setPw",x&&x.code))}
    if(r.err)return stop(r.err==="pw"?"जुना पासवर्ड चुकीचा आहे.":mtErr(r.err));
    await mtJoin(id,{nm:name,mob:u.mob,saja:c.saja,ta:c.ta,ji:c.ji,org,sv:real,role:rs?{lvl:rs.split("|")[0],post:rs.split("|")[1],self:1}:null});au={tab:"in",sid:""};st.busy=0;mtAuthChanged();scrollTo(0,0)}
   catch(x){if(mySid()){au.sid="";st.busy=0;mtAuthChanged()}else stop(mtErr(x))}};
  if(auto){au.tried=1;$("auF").onsubmit()}}
 /* नवीन खाते : सर्व माहिती एकाच पानावर, एकदाच सादर — अर्धवट नोंद कुठेही राहत नाही.
    तलाठी : संघटना व तलाठी कामकाज, दोन्ही खाती. मंडळ अधिकारी : फक्त संघटनेचे (कामकाजाचे खाते नको, म्हणून मास्टरच्या तलाठी मंजुरीत येत नाही).
    o = {sid,mob,pw,keep,nm,mo,L:{ji,ta,saja,vils},org,role} */
 async function newAcc(o,fail){const{sid,mob,pw,keep,mo,L}=o;let nm=o.nm,key=sid;if(!window.FB)return fail("थोडे थांबा — सर्व्हरशी जोडणी होत आहे…");st.busy=1;const stop=m=>{st.busy=0;fail(m)};
  try{const k=await mtKey(pw),has=await MT.ver(sid)!==null;let r,ts={saja:L.saja||L.vils[0],ta:L.ta,ji:L.ji,vils:L.vils.slice()};
   if(has){r=await MT.login(sid,k);if(r.err)return stop(r.err==="pw"?"या सेवार्थ ID चे खाते आधीच आहे. “🔐 लॉग इन” मध्ये आपला मोबाईल नंबर व तलाठी लॉग इनचा पासवर्ड टाकून लॉग इन करा.":mtErr(r.err))}
   if(!mo){/* तलाठी कामकाजाचे खाते : आधीच असल्यास त्याचाच पासवर्ड लागतो */
    r=await FB.staffRegister(mob,pw,nm,{sv:sid,ts});const old=r.err==="exists";if(old)r=await FB.staffLogin(mob,pw);
    if(r.err){if(has)await MT.out();return stop(r.err==="pw"?"या मोबाईल क्रमांकाचे तलाठी कामकाज खाते आधीच आहे. त्याचाच पासवर्ड येथे टाका.":fbErr(r.err))}
    /* आधीच्या खात्यात नाव / सजा नसल्यास तेही भरणे ; असल्यास आधीचाच सजा */
    if(old){nm=await FB.nmFix(nm);const c=await FB.tsGet();if(c&&c.vils&&c.vils.length)ts=c;else await FB.tsSave(ts);await FB.svSave(sid)}
    mtkSet(mob,{k,sid});svPut(mob,pw,keep,SVT)}
   if(!has&&!mo&&sid!==tmpSid(mob)&&await MT.ver(tmpSid(mob))!==null)key=tmpSid(mob);
   if(!has){r=key!==sid?await mtIn(key,k):await MT.register(sid,k);if(r.err)return stop(mtErr(r.err))}
   if(key===sid)svPut(sid,pw,keep,SVT);try{sessionStorage.removeItem("tbMtOut")}catch(e){}
   const f={nm,mob,saja:ts.saja||ts.vils[0],ta:ts.ta,ji:ts.ji,org:o.org,role:o.role,sv:mo?"":sid,...(mo?{type:"मंडळ अधिकारी",post:"मंडळ अधिकारी",place:ts.saja}:{place:ts.vils.join(", ")})};
   try{await mtJoin(key,f)}catch(e){console.warn("join",e&&e.code);await new Promise(z=>setTimeout(z,1200));await mtJoin(key,f)}
   if(!mo)setTimeout(()=>sjFix(ts),2500);
   st.flash=mo?"✓ नोंदणी झाली. पुढे लॉग इन करताना सेवार्थ ID व पासवर्ड टाका.":"✓ नोंदणी झाली";
   au={tab:"in",sid:""};st.busy=0;mtAuthChanged();scrollTo(0,0)}
  catch(x){if(mySid()){st.busy=0;mtAuthChanged()}else stop(mtErr(x))}}
 /* तलाठी नोंदणीच्या पानावरून : त्याच माहितीने संघटनेचेही खाते व (मंजुरी बाकी) सदस्य नोंद. o = {sid,mob,pw,nm,ts,org,role} ; परत : चूक किंवा "" */
 window.mtNewOpts=()=>roleOpts({rsel:""});window.mtOrgL=()=>D.orgs;window.mtOrgOf=orgOf;
 window.mtNew=async o=>{if(!window.MT||!MT._ready)return"net";st.busy=1;try{const k=await mtKey(o.pw),T=tmpSid(o.mob),has=await MT.ver(o.sid)!==null;let key=o.sid;if(!has&&await MT.ver(T)!==null)key=T;
   const r=has||key!==o.sid?await mtIn(key,k):await MT.register(key,k);if(r.err)return r.err;try{sessionStorage.removeItem("tbMtOut")}catch(e){}mtkSet(o.mob,{k,sid:key});
   await mtJoin(key,{nm:o.nm,mob:o.mob,saja:o.ts.saja||o.ts.vils[0],ta:o.ts.ta,ji:o.ts.ji,place:o.ts.vils.join(", "),org:o.org,role:o.role,sv:o.sid});return""}
  catch(e){console.warn("mtNew",e);return e&&e.code||"net"}finally{st.busy=0;mtAuthChanged()}};
 /* संघटनेत भरलेली माहिती तलाठी कामकाजातही : नाव, सजा व गाव पुन्हा विचारू नये */
 function toWork(r){const u=talU();if(!u||r.type!=="तलाठी"||r.mob!==u.mob)return;if(!FB.nm){FB.nm=r.nm;FB.staffNm(u.uid,r.nm).catch(e=>console.warn("nm",e&&e.code))}
  if(!(TS[u.mob]&&TS[u.mob].vils&&TS[u.mob].vils.length)){TS[u.mob]={saja:r.saja,ta:r.tal,ji:r.dist,vils:plVils(r.place,r.saja)};saveTS();applyTS()}}
 /* MO : #mandal (मंडळाधिकारी लॉगिन) पान. तोच फॉर्म, पदनाम "मंडळ अधिकारी" ठरलेले */
 function mtAuth(b){const MO=b.id==="mdlBox",tu=MO?null:talU();if(tu&&!au.full)return mtQuick(b,tu);const go=()=>mtAuth(b),t=au.tab;if(MO)au.ty="मंडळ अधिकारी";
  const tabs=`<div class="tabs" role="tablist" style="grid-template-columns:repeat(3,minmax(0,1fr));margin:0 0 14px">${[["reg",MO?"📝 नवीन नोंदणी":"📝 नवीन खाते"],["in","🔐 लॉग इन"],["fp","🔑 पासवर्ड विसरलात?"]].map(([k,l])=>`<button type="button" class="tab ${t===k?"on":""}" data-au="${k}" style="font-size:15px;line-height:1.2;padding:4px 6px">${l}</button>`).join("")}</div>`;
  let body="";
  if(t==="in")body=`<form id="auF" novalidate><label for="auS" style="margin-top:0">${MO?"सेवार्थ ID":"मोबाईल नंबर किंवा सेवार्थ ID"}</label><input id="auS" autocomplete="username" autocapitalize="characters" value="${esc(au.sid)}" ${MO?"":`placeholder="तलाठी लॉग इनचा मोबाईल नंबर"`}>${pwRow("auP","पासवर्ड")}${AUV}<div class="err" id="auE"></div><button class="btn g" style="width:100%;margin-top:6px" id="auB">लॉग इन करा</button></form>
   ${MO?"":`<p style="font-size:15px;margin:10px 0 0"><a href="#income" data-tnew>नवीन तलाठी नोंदणी</a></p>`}`;
  else if(t==="reg")body=`<form id="auF" class="rgF" novalidate><label for="auN">पूर्ण नाव</label><input id="auN" autocomplete="off" value="${esc(au.nm||"")}" placeholder="उदा. रामेश्वर भागवत गोरे">
   <label for="auM">मोबाईल क्रमांक</label><input id="auM" type="tel" inputmode="numeric" maxlength="20" autocomplete="tel" value="${esc(au.mob||(tu&&tu.mob)||"")}" placeholder="१० अंकी मोबाईल नंबर">
   <label for="auS">सेवार्थ ID</label><input id="auS" name="sv-new" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="characters" value="${esc(au.rsv||"")}">
   <label for="auT" ${MO?"hidden":""}>आपले पदनाम (तलाठी / मंडळाधिकारी)</label><select id="auT" ${MO?"hidden":""}>${(MO?["मंडळ अधिकारी"]:["तलाठी","मंडळ अधिकारी"]).map(x=>`<option ${x===au.ty?"selected":""}>${x}</option>`).join("")}</select>
   <div id="auL" style="margin-top:10px"></div>
   <label for="auO">संघटना</label><select id="auO">${D.orgs.map((o,i)=>`<option value="${i}">${esc(o)}</option>`).join("")}</select>
   <label for="auR">संघटनेतील आपले पद</label><select id="auR">${roleOpts({rsel:au.rs||""})}</select>
   ${pwRow("auP","पासवर्ड सेट करा <small>(किमान ६ अक्षरे)</small>","",true)}${AUV}
   <div class="err" id="auE" role="alert"></div><button class="btn g" style="width:100%;margin-top:6px" id="auB">नोंदणी सादर करा</button></form>`;
  else body=`<div id="auX"></div><div class="note" id="auH" hidden style="font-size:15px;margin:0">ईमेल नोंदवलेला नसल्यास आपल्या संघटनेच्या <b>तालुकाध्यक्ष</b> किंवा <b>जिल्हाध्यक्षांना</b> (किंवा मास्टर लॉगिनला) “🔑 पासवर्ड रीसेट” करण्यास सांगा. ते आपल्या नावासमोरील बटण दाबतील.<br><br>त्यानंतर <a href="#" data-au="in">“लॉग इन”</a> मध्ये आपला सेवार्थ ID व <b>नवीन पासवर्ड</b> टाका — तोच आपला नवीन पासवर्ड होईल. आपली सर्व माहिती व पद तसेच राहील.</div>`;
  b.innerHTML=`<div class="card" style="max-width:520px;margin:0 auto;border:2px solid var(--p)"><h3 style="margin:0 0 4px">${MO?(t==="reg"?"📝 मंडळाधिकारी नोंदणी":"🔐 मंडळाधिकारी लॉग इन"):t==="reg"?"📝 तलाठी संघटना — नवीन खाते":"🔐 तलाठी संघटना — लॉग इन"}</h3>${tabs}${body}</div><p style="text-align:center;margin:16px 0 0"><a class="btn o sm" href="#talathi" style="text-decoration:none">🔐 तलाठी कामकाज लॉगिन</a></p>`;
  const E=m=>{const e=document.getElementById("auE");if(e)e.textContent=m},V=id=>(document.getElementById(id)||{}).value||"";
  b.querySelectorAll("[data-au]").forEach(x=>x.onclick=e=>{e.preventDefault();const s=document.getElementById("auS"),q=document.getElementById("auM"),n=document.getElementById("auN");/* लॉग इनच्या रकान्यातील (सेव्ह केलेला) मोबाईल नंबर नोंदणीच्या सेवार्थ ID मध्ये जाऊ नये */if(s){const v=sidN(s.value);if(!n)au.sid=v;else{au.rsv=v;if(okRev(v))au.sid=v}}if(q)au.mob=q.value;if(n){au.nm=n.value;au.ty=document.getElementById("auT").value;au.rs=document.getElementById("auR").value}au.tab=x.dataset.au;go()});
  b.querySelectorAll("[data-eye]").forEach(x=>x.onclick=()=>{const i=document.getElementById(x.dataset.eye);i.type=i.type==="password"?"text":"password"});
  const sI=document.getElementById("auS");if(sI)sI.addEventListener("input",()=>{const p=sI.selectionStart,v=sidN(sI.value);if(v!==sI.value){sI.value=v;try{sI.setSelectionRange(p,p)}catch(e){}}});
  if(t==="fp"){const X=document.getElementById("auX"),H=document.getElementById("auH");mailUrl().then(u=>{if(!X.isConnected)return;if(!u){H.hidden=false;return}
   mailRst(X,"s",{id:au.sid,back(){au.tab="in";go()},alt:["ईमेल नोंदवलेला नाही?",()=>{H.hidden=!H.hidden}],done:async r=>{const x=await mailIn(r);if(x)return x;au={tab:"in",sid:""};(MO?mdlRender:mtRender)();return""}})})}
  const N=document.getElementById("auN");let nOk="";if(N&&window.mrIME){mrIME(N);mrPick(N);N.addEventListener("blur",()=>setTimeout(()=>{if(document.activeElement!==N)mrInto(N)},60))}
  /* नवीन खाते : जिल्हा, तालुका व सजा (मंडळ अधिकाऱ्यांना महसूल मंडळ) */
  const lc=au.lc=au.lc||{ji:"",ta:"",saja:"",vils:[]};window._auMo=null;
  if(t==="reg"){const Lb=document.getElementById("auL"),T=document.getElementById("auT"),O=document.getElementById("auO"),setO=()=>{O.value=au.org!=null?au.org:orgOf(lc.ji)};
   const paintL=()=>{if(!Lb.isConnected||mySid())return;if(T.value==="तलाठी"){window._auMo=null;return sjMount(Lb,lc,"auz")}
     window._auMo=paintL;Lb.innerHTML=locRow("auzRd","auzRt",lc.ji,lc.ta,{own:1})+`<label for="mtMs">महसूल मंडळ</label>`+mndHTML({dist:lc.ji,tal:lc.ta,saja:lc.saja});
     const q=i=>document.getElementById(i),ms=q("mtMs"),i=q("mtS");q("auzRd").onchange=e=>{lc.ji=e.target.value;lc.ta=lc.saja="";paintL()};q("auzRt").onchange=e=>{lc.ta=e.target.value;lc.saja="";paintL()};
     if(window.mrIME)mrIME(i);i.oninput=()=>{lc.saja=i.value.trim()};if(ms)ms.onchange=()=>{const o=ms.value==="__o";i.hidden=!o;lc.saja=i.value=o?"":ms.value;if(o)i.focus()}};
   T.onchange=()=>{lc.saja="";lc.vils=[];paintL()};O.onchange=()=>{au.org=+O.value};Lb.addEventListener("change",()=>setTimeout(setO,0));paintL();setO()}
  const F=document.getElementById("auF");if(!F)return;if(t==="in")svFill(sI,document.getElementById("auP"),SVT,MO?v=>!okMob(v):undefined);
  F.onsubmit=async e=>{e.preventDefault();mailAgain();const sid=sidN(V("auS")),pw=V("auP"),B=document.getElementById("auB"),bt=B.textContent,keep=svKeep("au");if(t==="reg")au.rsv=sid;else au.sid=sid;
   if(MO&&t==="in"&&okMob(sid))return E("मोबाईल नंबर नाही, सेवार्थ ID टाका.");
   if(t==="in"&&okMob(sid)){if(pw.length<6)return E("पासवर्ड किमान ६ अक्षरांचा असतो.");if(!window.FB)return E("थोडे थांबा — सर्व्हरशी जोडणी होत आहे…");B.disabled=true;B.textContent="थांबा…";
    /* मोबाईल : तलाठी लॉग इन → मग संघटना आपोआप */
    const k=await mtKey(pw).catch(()=>""),r=await FB.staffLogin(sid,pw);if(r.err){B.disabled=false;B.textContent=bt;return E(r.err==="pw"?"मोबाईल नंबर किंवा तलाठी लॉग इनचा पासवर्ड चुकीचा आहे.":mtErr(r.err))}
    try{sessionStorage.removeItem("tbMtOut")}catch(z){}svPut(sid,pw,keep,SVT);au={tab:"in",sid:""};if(k)mtkSet(sid,{k});if(talU())mtRender();return}
   /* नवीन खाते : सर्व माहिती भरल्याशिवाय काहीही सेव्ह होत नाही */
   const mo=t==="reg"&&V("auT")==="मंडळ अधिकारी";
   if(t==="reg"){const L=misL([["पूर्ण नाव",!okNm(V("auN"))],["योग्य १० अंकी मोबाईल क्रमांक",!okMob(en(V("auM")).trim())],["योग्य सेवार्थ ID",!okRev(sid)],["जिल्हा",!lc.ji],["तालुका",!lc.ta],mo?["महसूल मंडळ",!okNm(lc.saja)]:["सजा व गावे",!lc.vils.length],["पासवर्ड (किमान ६ अक्षरे)",pw.length<6]]);if(L.length)return misE(document.getElementById("auE"),L)}
   if(!okSid(sid))return E("योग्य मोबाईल नंबर किंवा सेवार्थ ID टाका.");
   if(pw.length<6)return E("पासवर्ड किमान ६ अक्षरांचा ठेवा.");
   if(!window.MT)return E(window.FB_FAIL?"सर्व्हरशी जोडणी झाली नाही. इंटरनेट तपासून रिफ्रेश करा.":"थोडे थांबा — सर्व्हरशी जोडणी होत आहे…");
   if(t==="reg"&&window.mrInto){await mrInto(N);const v=norm(N.value);if(N._w&&N._w.length&&nOk!==v){nOk=v;E(`आपले नाव असे नोंदले जाईल : “${v}”. काना, मात्रा, उकार तपासा. बरोबर असल्यास बटण पुन्हा दाबा ; नसल्यास वर दुसरा पर्याय निवडा.`);N.scrollIntoView({block:"center",behavior:"smooth"});return}}
   B.disabled=true;B.textContent="थांबा…";
   if(t==="reg")return newAcc({sid,mob:en(V("auM")).trim(),pw,keep,nm:norm(V("auN")),mo,L:mo?{...lc,vils:[lc.saja]}:lc,org:+V("auO"),role:(x=>x?{lvl:x.split("|")[0],post:x.split("|")[1],self:1}:null)(V("auR"))},m=>{B.disabled=false;B.textContent=bt;E(m)});
   try{let r=await MT.login(sid,pw);
    /* तलाठी लॉग इनशी जोडलेले खाते : सेवार्थ ID + तलाठी पासवर्ड */
    if(r.err==="pw"){const r2=await MT.login(sid,await mtKey(pw));if(!r2.err)r=r2}
    B.disabled=false;B.textContent=bt;
    if(r.err)return E(r.err==="exists"?"या सेवार्थ ID चे खाते आधीच आहे — “लॉग इन” करा. पासवर्ड विसरला असल्यास अध्यक्षांकडून रीसेट करून घ्या.":r.err==="noacc"?MO?"या सेवार्थ ID चे खाते नाही. “नवीन नोंदणी” करा.":"या सेवार्थ ID चे खाते नाही. तलाठी असल्यास आपला मोबाईल नंबर टाकून पहा ; नोंदणी नसल्यास “नवीन खाते” तयार करा.":r.err==="pw"?MO?"पासवर्ड चुकीचा आहे. पुन्हा तपासा.":"पासवर्ड चुकीचा आहे. तलाठी असल्यास सेवार्थ ID ऐवजी आपला मोबाईल नंबर टाकून पहा.":mtErr(r.err));
    svPut(sid,pw,keep,SVT);au={tab:"in",sid:""};if(r.newpw)st.flash="✓ नवीन पासवर्ड सेट झाला.";scrollTo(0,0)}
   catch(x){B.disabled=false;B.textContent=bt;E(mtErr(x))}};
  b.querySelectorAll("[data-tnew]").forEach(x=>x.addEventListener("click",()=>{window._tlGo=1;setTimeout(()=>{const a=document.getElementById("lgRg");if(a&&/नवीन/.test(a.textContent))a.click()},500)}));
  const f0=N||document.getElementById("auS");if(f0&&!f0.value)try{f0.focus({preventScroll:true})}catch(e){}}
 /* ===== सर्व्हरवरून माहिती आणणे ===== */
 const viewKey=()=>`${mySid()||"M"}|${st.org}|${st.dist}|${st.tal}`;
 /* सदस्यसंख्या : सर्व जिल्हे, एकूण व संघटनेची संख्या एकाच वेळी सर्व्हरवरून मोजायची, म्हणजे बेरीज नेहमी जुळते. मोजणी अडली तर ० धरायचे नाही.
    सदस्य वाढला / बदलला / काढला की लगेच पुन्हा मोजणी ; नाहीतर ५ मिनिटे (मास्टर : १ मिनिट) लक्षात */
 const CK="tb-mtcnt-v3";let cntT=0,cntV=0;
 window.mtCntDrop=()=>{cntV++;D.cntAt=0;try{localStorage.removeItem(CK);localStorage.removeItem("tb-mtcnta-v1")}catch(e){}
  if(isMaster()&&window.TBST){clearTimeout(cntT);cntT=setTimeout(()=>TBST.recount().then(()=>window.tbStatsLoad&&tbStatsLoad()).catch(()=>{}),4000)}};
 /* D.cnt = {v, N:{संघटना:{n,at}}, by:{संघटना:{c:{जिल्हा:संख्या},t,m,n,at}}} — चारही संघटनांची एकूण संख्या, आणि जिल्हानिहाय संख्या फक्त उघडलेल्या संघटनेची.
    आधी संघटनेचे स्वतःचे जिल्हे ; बेरीज एकूणपेक्षा कमी आली तरच बाकीचे जिल्हे मोजायचे (दुसऱ्या भागातील सदस्य) */
 const cntOf=o=>D.cnt&&D.cnt.by[o]||null,cntN=o=>D.cnt&&D.cnt.N?D.cnt.N[o]:null;
 const cntGo=()=>{if(!D.ok||D.cntBusy)return;const o=+st.org,op=!!st.od,TTL=isMaster()?60000:300000,ok=x=>x&&Date.now()-x.at<TTL;
  if(D.cntAt===undefined){D.cntAt=0;try{const j=JSON.parse(localStorage.getItem(CK)||"null");if(j&&j.N&&j.by&&ok(j)){D.cnt=j;D.cntAt=j.at}}catch(e){}}
  const hasN=D.cntAt&&ok(D.cnt),B=hasN?cntOf(o):null,needT=!B,needC=op&&!(B&&B.c);
  if(hasN&&!needT&&!needC||D.cntEr&&Date.now()-D.cntEr<15000)return;
  D.cntBusy=1;const v=cntV,me0=mySid(),T=q=>MT.cnt("mtm",q).catch(()=>MT.cnt("mtm",q)),dq=L=>Promise.all(L.map(d=>T([["org",o],["dist",d]])));
  Promise.all([hasN?D.cnt.N:Promise.all([0,1,2,3].map(i=>T([["org",i]]))),needT?Promise.all([T([["org",o],["type","तलाठी"]]),T([["org",o],["type","मंडळ अधिकारी"]])]):[B.t,B.m],needC?dq(orgDs(o)):null]).then(async([N,[t,m],C])=>{
    let c=B&&B.c||null;if(C){c={};const own=orgDs(o);own.forEach((d,i)=>c[d]=C[i]);
     if(C.reduce((x,y)=>x+y,0)<N[o]){const R=DIST.filter(d=>!own.includes(d)),X=await dq(R);R.forEach((d,i)=>{if(X[i])c[d]=X[i]})}}
    if(me0!==mySid()||!D.ok)return;
    D.cnt={N,by:{...(hasN?D.cnt.by:{}),[o]:{t,m,c}},at:hasN?D.cnt.at:Date.now()};D.cntEr=0;D.cntAt=v===cntV?D.cnt.at:0;if(D.cntAt)try{localStorage.setItem(CK,JSON.stringify(D.cnt))}catch(e){}})
   .catch(()=>{D.cntEr=Date.now();setTimeout(()=>{if(location.hash==="#mitalathi"&&!st.dist&&!st.form&&!st.assign&&!(document.activeElement&&document.activeElement.id==="mtNT"))mtRender()},16000)}).finally(()=>{D.cntBusy=0;if(location.hash==="#mitalathi"&&!st.dist&&!st.form&&!st.assign&&!(document.activeElement&&document.activeElement.id==="mtNT"))window.mtRender&&mtRender()})};
 /* मुख्य पानावरील सर्व ३६ जिल्हे : सर्व संघटना मिळून. D.ca = {c:{जिल्हा:संख्या},all,v,at} */
 const CKA="tb-mtcnta-v1";
 const cntAllGo=()=>{if(!D.ok||D.caB)return;const TTL=isMaster()?60000:300000,ok=x=>x&&Date.now()-x.at<TTL;
  if(D.ca===undefined){D.ca=null;try{const j=JSON.parse(localStorage.getItem(CKA)||"null");if(j&&j.c&&ok(j))D.ca={...j,v:cntV}}catch(e){}}
  if(D.ca&&D.ca.v===cntV&&ok(D.ca)||D.caE&&Date.now()-D.caE<15000)return;
  D.caB=1;const v=cntV,me0=mySid(),T=q=>MT.cnt("mtm",q).catch(()=>MT.cnt("mtm",q));
  Promise.all([Promise.all(DIST.map(d=>T([["dist",d]]))),T([]).catch(()=>null)]).then(([C,all])=>{if(me0!==mySid()||!D.ok)return;const c={};DIST.forEach((d,i)=>c[d]=C[i]);D.ca={c,all,v,at:Date.now()};D.caE=0;if(v===cntV)try{localStorage.setItem(CKA,JSON.stringify(D.ca))}catch(e){}})
   .catch(()=>{D.caE=Date.now();setTimeout(allPaint,16000)}).finally(()=>{D.caB=0;allPaint()})};
 /* फक्त ही यादीच ताजी करायची : वरचे पान (टाइप केलेला संदेश) तसेच राहते */
 const allPaint=()=>{const e=document.getElementById("mtAll");if(!e)return;cntAllGo();e.innerHTML=allHTML();allBind(e);fgFit()};
 const allHTML=()=>{const A=D.ca,n=d=>A&&A.c[d]||0,S=x=>A?mr(x):D.caE?"—":"…",sum=DIST.reduce((x,d)=>x+n(d),0),tot=A&&A.all!=null?A.all:sum;
  return `<h3 style="margin:0 0 8px">📁 सर्व जिल्हे <small style="font:400 14px Mukta;color:var(--mute)">(सर्व संघटना मिळून एकूण ${S(tot)} सदस्य)</small></h3>
   <div class="mtFG">${DIST.slice().sort((a,b)=>n(b)-n(a)||a.localeCompare(b,"mr")).map(d=>`<button type="button" class="card" data-mtda="${esc(d)}"><i>📁</i><b>${esc(d)}</b><small>${S(n(d))} सदस्य</small></button>`).join("")}</div>${A&&tot>sum?`<p style="font-size:14px;margin:8px 0 0">⚠️ ${mr(tot-sum)} सदस्यांचा जिल्हा नोंदवलेला नाही, म्हणून ते जिल्ह्यांच्या फोल्डरमध्ये दिसत नाहीत.</p>`:""}`};
 const allBind=e=>e.querySelectorAll("[data-mtda]").forEach(x=>x.onclick=()=>{st.all=1;st.dist=x.dataset.mtda;mtRender();scrollTo(0,0)});
 const inO=x=>!!st.all||+x.org===+st.org;
 const reload=()=>{st.loaded="";mtCntDrop();mtRender()};
 async function load(key){st.loading=key;st.err="";
  try{/* वेगासाठी : संघटनांची नावे, आपली माहिती व राज्य पातळीची माहिती — तिन्ही एकाच वेळी मागवा (आधी एकामागून एक येत होती) */
   const pO=D.orgsOk?null:Promise.all([0,1,2,3].map(i=>MT.get("mto",String(i)).catch(()=>null))),
    needMe=!!(mySid()&&(D.me===undefined||!st.loaded)),pM=needMe?MT.get("mtm",mySid()):null,
    qS=()=>st.dist?null:Promise.all([MT.q("mtm",[["role.lvl","state"]]),MT.q("mtn",[["lvl","state"]])]);let pS=isMaster()||(D.ok&&!needMe)?qS():null;
   if(pM)pM.catch(()=>{});if(pS)pS.catch(()=>{});
   if(pO){const R=await pO;R.forEach((r,i)=>{if(r&&r.nm)D.orgs[i]=r.nm});D.orgsOk=1}
   if(needMe){D.me=await pM;if(D.me){D.mem[D.me.sid]=D.me}}
   /* मंजुरी : मान्य पदाधिकारी, किंवा अध्यक्ष / मास्टरने मंजूर केलेला सदस्य. बाकीच्यांना फक्त स्वतःची माहिती. */
   if(isMaster())D.ok=true;else if(needMe){const r=D.me&&D.me.role;D.ok=!!(D.me&&((r&&r.lvl&&!r.self)||await MT.get("mtok",mySid()).catch(()=>null)))}
   if(st.org==null)st.org=D.me?D.me.org:0;
   if(!D.ok){await 0;D.mem=D.me?{[D.me.sid]:D.me}:{};D.news=[];D.pend=[];D.cnt=null;D.cntAt=undefined;if(st.loading===key)st.loaded=key;st.loading="";mtRender();return}
   if(!pS)pS=qS();
   if(!st.dist){const [L,N]=await pS;
    Object.values(D.mem).forEach(m=>{if(m.role&&m.role.lvl==="state")delete D.mem[m.sid]});L.forEach(m=>D.mem[m.sid]=m);if(D.me)D.mem[D.me.sid]=D.me;D.news=N;
    /* मान्यता प्रलंबित पदे — फक्त मान्यता देऊ शकणाऱ्यांसाठी */
    D.pend=[];const a=me(),c=[["role.self",1]];
    if(isMaster()||isPres(a,"state")||isPres(a,"dist")||isPres(a,"tal")){if(!isMaster()){c.push(["org",a.org]);if(!isPres(a,"state")){c.push(["dist",a.dist]);if(!isPres(a,"dist"))c.push(["tal",a.tal])}}
     const P=await MT.q("mtm",c);P.forEach(x=>{if(!D.mem[x.sid]||D.mem[x.sid].dist!==x.dist||!st.dist)D.mem[x.sid]=x});D.pend=P.filter(x=>canApprove(x))}}
   else{const L=await MT.q("mtm",[["dist",st.dist]]);Object.values(D.mem).forEach(m=>{if(m.dist===st.dist)delete D.mem[m.sid]});L.forEach(m=>D.mem[m.sid]=m);if(D.me&&D.mem[D.me.sid])D.me=D.mem[D.me.sid];
    if(D.ca&&D.ca.v===cntV&&(D.ca.c[st.dist]||0)!==L.length)mtCntDrop();else{const B=cntOf(st.org);if(B&&B.c&&(B.c[st.dist]||0)!==L.filter(x=>+x.org===+st.org).length)mtCntDrop()}/* जिल्ह्यात फरक दिसला : राज्य पानावर सर्व पुन्हा मोजायचे */
    D.news=st.tal?await MT.q("mtn",[["lvl","tal"],["dist",st.dist],["tal",st.tal],["org",st.org]]):await MT.q("mtn",[["lvl","dist"],["dist",st.dist],["org",st.org]])}
   if(st.loading===key)st.loaded=key}
  catch(e){console.error(e);st.err=mtErr(e)}
  st.loading="";mtRender()}
 window.mtAuthChanged=()=>{D.me=undefined;D.ok=false;D.cntAt=undefined;D.cntEr=0;MA=null;D.mem={};D.news=[];D.cnt=null;try{localStorage.removeItem("tb-mtocnt-v1");localStorage.removeItem("tb-mtcnt-v1");localStorage.removeItem("tb-mtcnt-v2");localStorage.removeItem(CK);localStorage.removeItem(CKA)}catch(e){}D.pics={};picP={};st.loaded="";st.err="";st.org=null;st.od=0;st.all=0;D.ca=undefined;D.caE=0;st.form=null;st.assign=null;st.dist="";st.tal="";st.q="";if(location.hash==="#mitalathi")mtRender();else if(location.hash==="#mandal")mdlRender();setTimeout(mailAsk,1500)};
 /* फोल्डरवरील नावे : जितकी मोठी बसतील तितकी. फोल्डरच्या वरखालची 6px मोकळी जागा नावाला (4px) व सदस्यसंख्येला (2px) दिली ; ओळी वाढल्या नाहीत तरच आकार वाढतो — म्हणून फोल्डरचा आकार बदलत नाही */
 const fgFit=()=>{let L=[...document.querySelectorAll("#mtBox .mtFG b")];if(!L.length||!L[0].offsetWidth)return;L.forEach(e=>{e.style.cssText="font-size:15px;line-height:18px"});
  const K=L.map(e=>Math.max(1,Math.round(e.offsetHeight/18)));L=L.map((e,i)=>[e,K[i]*18+4,K[i]]);L.forEach(([e,h,k])=>{e.style.lineHeight=h/k+"px";const c=e.parentNode,s=c.querySelector("small");c.style.paddingTop=c.style.paddingBottom="3px";if(s)s.style.cssText="font-size:15px;line-height:17.6px"});
  for(let z=18;z>15&&L.length;z--){L.forEach(([e,h,k])=>{e.style.fontSize=(k>1?Math.min(z,17):z)+"px"});const bad=L.map(([e,h])=>e.offsetHeight>h+1||e.scrollWidth>e.clientWidth);L=L.filter((x,i)=>bad[i])}
  L.forEach(([e])=>{e.style.fontSize="15px"})};
 window.addEventListener("resize",()=>{clearTimeout(window._fgT);window._fgT=setTimeout(fgFit,150)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fgFit());
 /* ===== मुख्य दृश्य ===== */
 /* मंडळाधिकारी लॉगिन (#mandal) : लॉग इन / नोंदणी ; झाल्यावर दैनंदिनी व आवक जावक. फॉर्मचे id संघटनेच्या फॉर्मसारखेच, म्हणून दुसऱ्या पानावरील फॉर्म काढून टाकणे */
 window.mdlRender=()=>{const b=document.getElementById("mdlBox");if(!b)return;const w=(h)=>{b.innerHTML=`<div class="card">${h}</div>`},mb=document.getElementById("mtBox");if(mb)mb.innerHTML="";
  if(!window.MT||!MT._ready||!(window.FB&&FB._ready)){if(!window.FB_FAIL){clearTimeout(window._mdlT);window._mdlT=setTimeout(()=>location.hash==="#mandal"&&mdlRender(),400)}return w(`<p style="margin:0;color:var(--mute)">${window.FB_FAIL?"सर्व्हरशी जोडणी झाली नाही. इंटरनेट चालू करून रिफ्रेश करा.":"⏳ माहिती सर्व्हरवरून येत आहे…"}</p>`);}
  if(st.busy)return;const sid=mySid();if(!sid)return mtAuth(b);
  const draw=m=>{const mo=m&&m.type==="मंडळ अधिकारी",go=(i,t)=>`<a class="btn g" href="#dainandini" data-dno="${i}" style="width:100%;justify-content:center;margin:0 0 8px">${t}</a>`;
   b.innerHTML=`<div class="card" style="max-width:520px;margin:0 auto;border:2px solid var(--p)">${st.flash?`<div class="ok" style="margin:0 0 10px;padding:7px 12px;font-size:15px;font-weight:700">${esc(st.flash)}</div>`:""}<div style="margin:0 0 10px;line-height:1.4">${m?`<b style="font-size:18px">${esc(m.nm)}</b><br>${esc(m.type)} · ${mo?"मंडळ":"सजा"} ${esc(m.saja||"-")}, ता. ${esc(m.tal||"-")}, जि. ${esc(m.dist||"-")}<br>`:""}सेवार्थ ID ${esc(mySv(sid))}</div>
    ${m===null?`<div class="note" style="margin:0 0 8px;font-size:15px">आपली माहिती भरायची बाकी आहे. “तलाठी संघटना” मध्ये ती भरा.</div>`:m&&!mo?`<div class="note" style="margin:0 0 8px;font-size:15px">आपली नोंदणी “तलाठी” म्हणून आहे. मंडळ अधिकारी असल्यास पदनाम बदलून घेण्यासाठी संपर्क करा : 8600202237</div>`:""}
    ${go("dn3","📖 मंडळाधिकारी दैनंदिनी")}${go("dn4","📮 मंडळाधिकारी आवक जावक")}<a class="btn o" href="#mitalathi" style="width:100%;justify-content:center;margin:0 0 8px">👥 तलाठी संघटना</a><button type="button" class="btn o sm" id="mdlOut">लॉग आउट</button></div>`;
   st.flash="";b.querySelectorAll("[data-dno]").forEach(x=>x.onclick=()=>{window._dnOpen=x.dataset.dno});document.getElementById("mdlOut").onclick=()=>{MT.out();scrollTo(0,0)}};
  w(`<p style="margin:0;color:var(--mute)">⏳ माहिती सर्व्हरवरून येत आहे…</p>`);MT.get("mtm",sid).catch(()=>undefined).then(m=>{if(mySid()===sid&&location.hash==="#mandal")draw(m)})};
 window.mtRender=()=>{const b=document.getElementById("mtBox");if(!b)return;{const o=document.getElementById("mdlBox");if(o)o.innerHTML=""}
  /* दोन्ही लॉगिन (संघटना व तलाठी/मास्टर) तपासून होईपर्यंत एकच संदेश — मध्येच लॉग इन फॉर्म किंवा दुसरा संदेश दिसू नये */
  if(!window.MT||!MT._ready||!(window.FB&&FB._ready)){b.innerHTML=window.FB_FAIL?`<div class="card"><p style="margin:0">सर्व्हरशी जोडणी झाली नाही. इंटरनेट चालू करून रिफ्रेश करा.</p></div>`:`<div class="card"><p style="margin:0;color:var(--mute)">⏳ माहिती सर्व्हरवरून येत आहे…</p></div>`;return}
  if(st.busy)return;/* लॉग इन व सदस्य नोंद पूर्ण होईपर्यंत पान बदलू नये */
  if(!mySid()&&!isMaster()){mtAuth(b);return}
  const go=()=>mtRender();
  const key=viewKey();
  if(st.loaded!==key){if(st.err&&!st.loading){b.innerHTML=`<div class="card"><p class="err" style="margin:0 0 8px">माहिती सर्व्हरवरून आली नाही — ${esc(st.err)}</p><button type="button" class="btn g sm" id="mtRe">पुन्हा प्रयत्न करा</button> <button type="button" class="btn o sm" id="mtOut">लॉग आउट</button></div>`;
    document.getElementById("mtRe").onclick=()=>{st.err="";go()};document.getElementById("mtOut").onclick=()=>{MT.out()};return}
   if(st.loading!==key)load(key);b.innerHTML=`<div class="card"><p style="margin:0;color:var(--mute)">⏳ माहिती सर्व्हरवरून येत आहे…</p></div>`;return}
  const m=me();
  const top=svAskHTML("mtA")+`${st.flash?`<div class="ok" style="margin:0 0 8px;padding:7px 12px;font-size:15px;font-weight:700;background:#e8f7ee;color:#156c3b">${esc(st.flash)}</div>`:""}`+(m&&!D.ok&&mRj(m)?`<div class="card" style="border:2px solid ${mRj(m).k==="r"?"#f59e0b":"#dc2626"};margin:0 0 14px"><b>${mRj(m).k==="r"?"↩ आपली नोंदणी दुरुस्तीसाठी माघारी आली आहे":"✖ आपली नोंदणी रद्द केली आहे"}</b>${mRj(m).w?`<p style="font-size:16px;margin:4px 0 8px"><b>कारण :</b> ${esc(mRj(m).w)}</p>`:""}${mRj(m).k==="r"?`<button type="button" class="btn g sm" data-mte="${esc(m.sid)}">माहिती दुरुस्त करा व पुन्हा पाठवा</button>`:""}</div>`:m&&!D.ok?`<div class="card" style="border:2px solid #d97706;margin:0 0 14px"><b>✅ नोंदणी झाली. मंजुरी बाकी आहे</b><p style="margin:6px 0;padding:7px 10px;border-radius:9px;background:#fff3c4;color:#5b4a13;font-weight:700;font-size:17px">🔄 रिफ्रेश करा. मंजुरी मिळाली नसेल तर ५ मिनिटांनी पुन्हा रिफ्रेश करा.</p><p style="font-size:15px;margin:4px 0 8px">आपले तालुकाध्यक्ष, जिल्हाध्यक्ष, राज्याध्यक्ष किंवा मास्टर यांनी मंजुरी दिल्यावर इतर सदस्य, पदाधिकारी व संदेश दिसतील. तोपर्यंत येथे फक्त आपलीच माहिती दिसते.</p><button type="button" class="btn g sm" id="mtOkCk">🔄 रिफ्रेश करा</button></div>`:"");st.flash="";
  /* लॉग इन माहिती व लॉग आउट — सर्वात खाली (क्वचित लागते) */
  const bot=`${mySid()&&!talU()&&!isMaster()?mailFoldHTML("mq"):""}<div class="who" style="margin:22px 0 0"><span>${mySid()?`लॉग इन : सेवार्थ ID ${esc(mySv(mySid()))}${m?` — ${esc(m.nm)}${m.role&&m.role.lvl?` (${esc(m.role.post)}${m.role.self?" ⏳":""})`:""}`:" — अजून आपली माहिती भरलेली नाही (वर नोंदणी करा)"}`:"👑 मास्टर लॉगिन"}</span>${mySid()?`<button class="btn o sm" id="mtOut">लॉग आउट</button>`:""}</div>`;
  const orgTabs=`<div style="margin:0 0 12px"><div style="font-size:13px;color:var(--mute);margin:0 0 4px">संघटना निवडा — प्रत्येक संघटनेची स्वतंत्र कार्यकारिणी व संदेश फलक</div><div class="tabs many" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin:0">${D.orgs.map((o,i)=>`<button type="button" class="tab ${st.org===i?"on":""}" data-mto="${i}" style="font-size:14px;line-height:1.2;padding:4px 6px">🤝 ${esc(o)}${!st.dist?(D.ok?` (${cntN(i)!=null?mr(cntN(i)):D.cntEr?"—":"…"})`:"")+` ${st.od&&st.org===i?"▴":"▾"}`:""}${st.dist?` (${mr(memList().filter(x=>x.org===i&&x.dist===st.dist&&(!st.tal||x.tal===st.tal)).length)})`:""}</button>`).join("")}</div><!--DIST-->${canRename(st.org)?`<button type="button" class="btn o sm" id="mtRen" style="margin-top:6px">✏️ “${esc(orgN(st.org))}” चे नाव बदला</button>`:""}</div>`;
  /* नोंदणी / बदल फॉर्म */
  if(st.form){b.innerHTML=formHTML();const f=st.form;
   window.mrIME&&mrIME(...["mtN","mtPl","mtS","mtTo"].map(id=>document.getElementById(id)));
   {const k=document.getElementById("mtMr");if(k)k.onchange=()=>{try{localStorage.setItem(MRK,k.checked?"1":"0")}catch(e){}}}
   document.getElementById("mtD").onchange=()=>{mrAll();readF();f.tal="";if(f.vils){f.vils=[];f.saja=""}go()};
   document.getElementById("mtT").onchange=()=>{const o=document.getElementById("mtT").value==="__o";mrAll();readF();f.saja="";if(f.vils)f.vils=[];go();if(o)setTimeout(()=>{const i=document.getElementById("mtTo");if(i)i.focus()},0)};
   {const ms=document.getElementById("mtMs");if(ms)ms.onchange=()=>{const o=ms.value==="__o",i=document.getElementById("mtS");i.hidden=!o;i.value=o?"":ms.value;if(o)i.focus()}}
   {const ss=document.getElementById("mtSs"),O=document.getElementById("mtSo"),I=document.getElementById("mtSi");if(ss){window.mrIME&&mrIME(I);O.style.display="none";
     ss.onchange=()=>{const o=ss.value==="__o";O.style.display=o?"flex":"none";O.hidden=!o;if(o){I.value=ss.dataset.kq||"";setTimeout(()=>I.focus(),0);return}if(ss.value){readF();vilAdd(f,ss.value);go()}};
     document.getElementById("mtSa").onclick=()=>{if(!I.value.trim())return;readF();vilAdd(f,I.value);go()};
     b.querySelectorAll("[data-mvs]").forEach(x=>x.onclick=()=>{readF();f.saja=f.vils[+x.dataset.mvs];go()});
     b.querySelectorAll("[data-mvx]").forEach(x=>x.onclick=()=>{readF();const v=f.vils.splice(+x.dataset.mvx,1)[0];if(f.saja===v)f.saja=f.vils[0]||"";go()})}}
   picUI(f);
   const onPic=e=>{const i=e.target,fl=i.files[0];if(!fl)return;f.pm=["","⏳ फोटो तयार होत आहे…"];picUI(f);
    f.picW=(async()=>{let u;try{u=await picFit(fl)}catch(x){console.warn("pic",x);f.pm=["bad","हा फोटो उघडता आला नाही. दुसरा फोटो निवडा किंवा कॅमेरा वापरा."];return picUI(f)}finally{try{i.value=""}catch(x){}}
     f.pic=u;f.picCh=1;if(f.edit)await picSave(f);else{f.pm=["good","✓ फोटो घेतला — “नोंदणी करा” दाबल्यावर जतन होईल"];picUI(f)}})()};
   ["mtPb","mtPc","mtP"].forEach(k=>document.getElementById(k).onchange=onPic);
   document.getElementById("mtPx").onclick=()=>{if(!confirm("फोटो काढायचा?"))return;f.pic="";f.picCh=1;if(f.edit)f.picW=picSave(f);else{f.pm=["",""];picUI(f)}};
   document.getElementById("mtCancel").onclick=()=>{st.form=null;go();scrollTo(0,0)};
   document.getElementById("mtSave").onclick=async()=>{mrAll();{const I=document.getElementById("mtSi"),O=document.getElementById("mtSo");if(I&&!O.hidden&&I.value.trim())vilAdd(f,I.value)}readF();const E=document.getElementById("mtE"),B=document.getElementById("mtSave");
    {const L=misL([["पूर्ण नाव",!okNm(f.nm)],["योग्य १० अंकी मोबाईल नंबर",!okMob(f.mob)],["जिल्हा",!f.dist],["तालुका",!f.tal],[f.type==="मंडळ अधिकारी"?"महसूल मंडळ":"सजा व गावे",!f.saja],["संघटना",f.org===""||f.org==null]]);if(L.length){if(f.edit)return E.textContent=`माहिती अपूर्ण आहे. हे पूर्ण करा : ${L.join(", ")}.`;return misE(E,L)}}
    const self=f.sid===mySid(),old=f.edit?(D.mem[f.sid]||(D.me&&D.me.sid===f.sid?D.me:null)):null,prevR=old&&old.role&&old.role.lvl?old.role.lvl+"|"+old.role.post:"";
    const sameScope=old&&old.org===f.org&&old.dist===f.dist&&old.tal===f.tal;
    let role=null,oldH=null;
    if(f.rsel){const[lvl,post]=f.rsel.split("|");const keep=f.rsel===prevR&&sameScope;
     if(keep)role=old.role;
     else{const saveOrg=st.org;st.org=f.org;const may=!self&&canAssign(lvl,post,f.dist,f.tal),h=holder(lvl,post,f.dist,f.tal,f.org);st.org=saveOrg;
      if(h&&h.sid!==f.sid){if(!may)return E.textContent=`“${roleName({lvl,post})}” हे पद “${orgN(f.org)}” मध्ये आधीच ${h.nm} यांच्याकडे आहे. दुसरे पद निवडा (चूक असल्यास अध्यक्ष दुरुस्त करतील).`;oldH=h}
      if(!self&&!may&&!isMaster())return E.textContent=`“${roleName({lvl,post})}” हे पद देण्याचा अधिकार आपल्याला नाही. ते त्या पातळीचे अध्यक्ष देतात.`;
      role={lvl,post,self:may||(isMaster()&&!self)?0:1}}}
    if(!self&&!isMaster()&&old&&old.role&&old.role.lvl&&JSON.stringify(role)!==JSON.stringify(old.role)&&!canSetRole(me(),old,old.role))return E.textContent=`${old.nm} यांचे सध्याचे पद (${roleName(old.role)}) बदलण्याचा अधिकार आपल्याला नाही.`;
    const jr=mRj(f),r=memData({...f,role,addr:jr&&self&&jr.k==="r"?jr.o:f.addr});B.disabled=true;B.textContent="जतन होत आहे…";
    try{if(f.picW)await f.picW;if(oldH){const {...oh}=oldH;await MT.set("mtm",oh.sid,memData({...oh,role:null}))}
     await MT.set("mtm",r.sid,r);if(!f.edit&&!isMaster())window.TBST&&TBST.inc("members");
     let pe="";if(f.picCh)try{await picSrv(r.sid,f.pic||"");D.pics[r.sid]=f.pic||"";f.picCh=0}catch(e){console.warn("mtpic",e);pe=picEr(e)}
     st.flash=pe?"✓ माहिती जतन झाली. ⚠️ "+pe+" “बदला” उघडून फोटो पुन्हा निवडा.":f.edit?"✓ बदल जतन झाले":"✓ नोंदणी झाली";
     if(self){D.me=r;if(!f.edit)toWork(r)}D.mem[r.sid]=r;st.form=null;st.dist=r.dist;st.tal=r.tal;st.org=r.org;st.tab=r.type;reload();scrollTo(0,0)}
    catch(e){B.disabled=false;B.textContent="पुन्हा प्रयत्न करा";E.textContent=mtErr(e)}};return}
  /* पद नेमणूक */
  if(st.assign){const a=st.assign;let L=memList().filter(x=>x.org===st.org&&(a.lvl==="state"||(x.dist===a.dist&&(a.lvl!=="tal"||x.tal===a.tal))));
   if(st.q){const w=st.q.toLowerCase();L=L.filter(x=>(x.nm+" "+x.mob+" "+x.saja+" "+x.tal+" "+x.dist+" "+x.sid).toLowerCase().includes(w))}
   const cur=holder(a.lvl,a.post,a.dist,a.tal);
   b.innerHTML=`<button type="button" class="btn o sm" id="mtBk" style="margin:0 0 10px">← मागे</button><h3 style="margin:0 0 4px">पद नेमणूक : ${esc(a.post)}</h3><p style="font-size:14px;color:var(--mute);margin:0 0 8px">${esc(orgN(st.org))} — ${a.lvl==="state"?"राज्य कार्यकारिणी":a.lvl==="dist"?`जिल्हा : ${esc(a.dist)}`:`तालुका : ${esc(a.tal)}, जि. ${esc(a.dist)}`}. याच संघटनेच्या नोंदणी केलेल्या सदस्यांमधून निवडा.</p>
    ${a.lvl==="state"?`<p class="note" style="font-size:13px">राज्य पदासाठी सदस्य शोधायचा असल्यास आधी त्याच्या जिल्ह्याचे फोल्डर उघडा — त्या जिल्ह्याचे सदस्य येथे यादीत येतील. (सध्या ${mr(L.length)} सदस्य यादीत.)</p>`:""}
    ${cur?`<div class="note" style="font-size:14px">सध्या : <b>${esc(cur.nm)}</b> <button type="button" class="btn o sm" id="mtRm">पदावरून काढा</button></div>`:""}
    <input id="mtQ" type="search" placeholder="🔍 नाव, मोबाईल, सजा, सेवार्थ ID" value="${esc(st.q)}" style="margin:8px 0">
    <div class="err" id="mtAE"></div>
    <div class="card" style="padding:0 12px">${L.length?L.map(x=>`<div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)">${av(x,44)}<div style="flex:1;min-width:0"><b>${esc(x.nm)}</b><div style="font-size:13px;color:var(--mute)">${esc(x.type)} · ${esc(x.saja)} · ता. ${esc(x.tal)}, जि. ${esc(x.dist)}${x.role&&x.role.lvl?` · ${esc(roleName(x.role))}`:""}</div></div><button type="button" class="btn g sm" data-mtp="${esc(x.sid)}">निवडा</button></div>`).join(""):`<p style="color:var(--mute)">${a.lvl==="state"?"यादीत अजून एकही सदस्य नाही.":"या भागात याच संघटनेचा अजून एकही सदस्य नाही — आधी सदस्यांनी नोंदणी करावी."}</p>`}</div>`;
   const AE=t=>{document.getElementById("mtAE").textContent=t};
   document.getElementById("mtBk").onclick=()=>{st.assign=null;st.q="";go()};
   const q=document.getElementById("mtQ");let tq;q.oninput=()=>{clearTimeout(tq);tq=setTimeout(()=>{st.q=q.value.trim();go();const n=document.getElementById("mtQ");n.focus();n.setSelectionRange(n.value.length,n.value.length)},350)};
   const rm=document.getElementById("mtRm");if(rm)rm.onclick=async()=>{if(!confirm(`${cur.nm} यांना “${a.post}” पदावरून काढायचे?`))return;try{await MT.set("mtm",cur.sid,memData({...cur,role:null}));st.assign=null;reload()}catch(e){AE(mtErr(e))}};
   b.querySelectorAll("[data-mtp]").forEach(x=>x.onclick=async()=>{const p=D.mem[x.dataset.mtp];if(!p)return;
    if(p.role&&p.role.lvl){if(!isMaster()&&!canSetRole(me(),p,p.role))return AE(`${p.nm} यांचे सध्याचे पद (${roleName(p.role)}) बदलण्याचा अधिकार आपल्याला नाही.`);if(!confirm(`${p.nm} सध्या “${roleName(p.role)}” पदावर आहेत. नवीन पदावर नेमायचे?`))return}
    const mine=cur&&cur.sid===mySid()&&cur.sid!==p.sid;
    if(mine&&!confirm(`आपण स्वतः “${a.post}” आहात. हे पद ${p.nm} यांना दिल्यावर आपण या पदावरून दूर व्हाल (साधे सदस्य राहाल). पुढे जायचे?`))return;
    try{if(cur&&cur.sid!==p.sid&&!mine)await MT.set("mtm",cur.sid,memData({...cur,role:null}));
     await MT.set("mtm",p.sid,memData({...p,role:{lvl:a.lvl,post:a.post,self:0}}));
     if(mine){await MT.set("mtm",cur.sid,memData({...cur,role:null}));D.me=null;st.flash=`✓ “${a.post}” पद ${p.nm} यांना दिले. आपण आता साधे सदस्य आहात.`}
     st.assign=null;st.q="";reload();scrollTo(0,0)}catch(e){AE(mtErr(e))}});
   fillPics(b);return}
  /* तालुका */
  if(st.dist&&st.tal){const inT=x=>inO(x)&&x.dist===st.dist&&x.tal===st.tal,L=memList().filter(x=>inT(x)&&x.type===st.tab).sort((a,b)=>(b.org===st.org?1:0)-(a.org===st.org?1:0)||a.org-b.org||(lvlOf(b)?1:0)-(lvlOf(a)?1:0)||a.nm.localeCompare(b.nm,"mr"));
   const nT=memList().filter(x=>inT(x)&&x.type==="तलाठी").length,nM=memList().filter(x=>inT(x)&&x.type==="मंडळ अधिकारी").length;
   b.innerHTML=top+`<div class="mtHd"><button type="button" class="btn o sm" id="mtBk">← ${esc(st.dist)}</button><h2>📁 ता. ${esc(st.tal)}</h2></div>${orgTabs}
    ${newsHTML("tal",st.dist,st.tal)}<h3 style="margin:0 0 8px">तालुका कार्यकारिणी — ${esc(orgN(st.org))}</h3><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 16px">${TP.map((p,i)=>postCard("tal",p,st.dist,st.tal,i===0)).join("")}</div>
    <h3 style="margin:0 0 8px">तालुक्यातील सदस्य${st.all?` <small style="font:400 14px Mukta;color:var(--mute)">(सर्व संघटना)</small>`:""}</h3>
    <div class="tabs" style="margin:0 0 10px"><button type="button" class="tab ${st.tab==="तलाठी"?"on":""}" data-mtt="तलाठी">तलाठी (${mr(nT)})</button><button type="button" class="tab ${st.tab==="मंडळ अधिकारी"?"on":""}" data-mtt="मंडळ अधिकारी">मंडळ अधिकारी (${mr(nM)})</button></div>
    <div class="card" style="padding:0 14px">${L.length?L.map(memRow).join(""):`<p style="color:var(--mute)">अजून एकही नोंदणी नाही.</p>`}</div>`+bot;
   document.getElementById("mtBk").onclick=()=>{st.tal="";go();scrollTo(0,0)};
   b.querySelectorAll("[data-mtt]").forEach(x=>x.onclick=()=>{st.tab=x.dataset.mtt;go()});bindBoard(b,"tal",st.dist,st.tal);bindCommon(b);return}
  /* जिल्हा */
  if(st.dist){const T=talsOf(st.dist),cnt=t=>memList().filter(x=>inO(x)&&x.dist===st.dist&&x.tal===t).length,/* जिल्ह्याच्या संख्येप्रमाणेच : "सर्व जिल्हे" मधून आल्यास सर्व संघटना, नाहीतर निवडलेली */
   NT=memList().filter(x=>inO(x)&&x.dist===st.dist&&!x.tal);
   b.innerHTML=top+`<div class="mtHd"><button type="button" class="btn o sm" id="mtBk">← राज्य</button><h2>📁 ${esc(st.dist)} जिल्हा</h2></div>${orgTabs}
    ${newsHTML("dist",st.dist,"")}<h3 style="margin:0 0 8px">जिल्हा कार्यकारिणी — ${esc(orgN(st.org))}</h3><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 16px">${DP.map((p,i)=>postCard("dist",p,st.dist,"",i===0)).join("")}</div>
    <h3 style="margin:0 0 8px">📁 तालुके <small style="font:400 14px Mukta;color:var(--mute)">(${st.all?"सर्व संघटना मिळून ":""}एकूण ${mr(memList().filter(x=>inO(x)&&x.dist===st.dist).length)} सदस्य)</small></h3>${T.length?`<div class="mtFG">${T.map(t=>`<button type="button" class="card" data-mtl="${esc(t)}"><i>📁</i><b>${esc(t)}</b><small>${mr(cnt(t))} सदस्य</small></button>`).join("")}</div>`:`<p style="color:var(--mute)">या जिल्ह्यात अजून नोंदणी नाही.</p>`}${NT.length?`<h3 style="margin:14px 0 8px">⚠️ तालुका न नोंदवलेले सदस्य (${mr(NT.length)})</h3><div class="card" style="padding:0 14px">${NT.map(memRow).join("")}</div>`:""}`+bot;
   document.getElementById("mtBk").onclick=()=>{st.dist="";go();scrollTo(0,0)};
   b.querySelectorAll("[data-mtl]").forEach(x=>x.onclick=()=>{st.tal=x.dataset.mtl;const L=memList().filter(m=>inO(m)&&m.dist===st.dist&&m.tal===st.tal);if(L.length&&!L.some(m=>m.type===st.tab))st.tab=L[0].type;go();scrollTo(0,0)});bindBoard(b,"dist",st.dist,"");bindCommon(b);return}
  /* राज्य — मुख्य पान */
  /* निवडलेल्या संघटनेचे एकूण नोंदणीकृत सदस्य (तलाठी + मंडळ अधिकारी) — सर्व्हरवरून मोजणी, १० मिनिटे या मोबाईलमध्ये लक्षात */
  cntGo();cntAllGo();const CN=cntOf(st.org);
  const orgTotHTML=()=>{const r=CN&&cntN(st.org)!=null?{n:cntN(st.org),t:CN.t,m:CN.m}:D.cntEr?null:undefined,big=r===undefined?"…":r===null?"—":mr(r.n),
    sub=r&&r.t!=null&&r.m!=null?`तलाठी ${mr(r.t)} · मं.अ. ${mr(r.m)}`:r===undefined?"मोजत आहे…":"तलाठी व मंडळ अधिकारी";
   return `<div class="card" title="या संघटनेत नोंदणी झालेले एकूण तलाठी व मंडळ अधिकारी" style="margin:0;flex:0 0 auto;max-width:132px;text-align:center;padding:4px 8px;border:1.5px solid var(--p);border-radius:10px;background:linear-gradient(180deg,#fff7e0,#fff);line-height:1.15"><div style="font-size:12px;font-weight:800;color:var(--p)">📁 एकूण <span style="font-size:17px;color:#3b1450">${big}</span></div><div style="font-size:10.5px;color:var(--mute)">${sub}</div></div>`};
  const CC=CN&&CN.c,cntD=d=>CC&&CC[d]||0,cntS=n=>CC?mr(n):D.cntEr?"—":"…",own=orgDs(st.org),Ds=own.concat(DIST.filter(d=>!own.includes(d)&&cntD(d))).sort((a,b)=>cntD(b)-cntD(a)||a.localeCompare(b,"mr")),
   miss=CC&&cntN(st.org)!=null?cntN(st.org)-Ds.reduce((x,d)=>x+cntD(d),0):0;
  /* संघटनेवर दाबल्यावर तिचेच जिल्हे लगेच खाली उघडतात ; पुन्हा दाबल्यावर बंद */
  const distHTML=st.od?`<div id="mtOD" style="margin:10px 0 0"><h3 style="margin:0 0 8px">📁 ${esc(orgN(st.org))} — जिल्हे (${mr(own.length)})</h3><div class="mtFG">${Ds.map(d=>`<button type="button" class="card" data-mtdi="${esc(d)}"><i>📁</i><b>${esc(d)}</b><small>${cntS(cntD(d))} सदस्य</small></button>`).join("")}</div>${miss>0?`<p style="font-size:14px;margin:8px 0 0">⚠️ ${mr(miss)} सदस्यांचा जिल्हा नोंदवलेला नाही.</p>`:""}</div>`:"";
  b.innerHTML=newsHTML("state","","")+top+maHTML()+`
   ${mySid()&&!m?`<div class="card" style="border:2px solid var(--g);margin:0 0 14px"><b style="color:#92400e">⚠️ आपली नोंदणी अपूर्ण आहे. माहिती पूर्ण करा</b><p style="font-size:14px;color:var(--mute);margin:4px 0 8px">नाव, जिल्हा, तालुका, सजा व संघटना भरल्यावरच नोंदणी मंजुरीसाठी जाईल.</p>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
    <button type="button" class="btn g" data-mtr="तलाठी" style="min-height:60px;flex-direction:column;gap:2px;line-height:1.2"><span style="font-size:22px">📝</span>तलाठी नोंदणी</button>
    <button type="button" class="btn" data-mtr="मंडळ अधिकारी" style="min-height:60px;flex-direction:column;gap:2px;line-height:1.2;background:#1f6f3a;color:#fff"><span style="font-size:22px">📝</span>मंडळ अधिकारी नोंदणी</button></div></div>`:""}
   ${m?`<div class="mtTop"><button type="button" class="card mtMe" data-mte="${esc(m.sid)}" title="माझी माहिती पहा / बदला">${av(m,26)}<b>माझी माहिती</b></button></div>`:""}
   ${orgTabs.replace("<!--DIST-->",()=>distHTML)}
   <div style="display:flex;align-items:center;gap:8px;margin:0 0 8px"><h3 style="margin:0;flex:1 1 auto;min-width:0">🏛️ राज्य कार्यकारिणी — ${esc(orgN(st.org))}</h3>${orgTotHTML()}</div>
   <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 18px">${SP.map((p,i)=>postCard("state",p,"","",i===0)).join("")}</div>
   <div id="mtAll">${allHTML()}</div>
   <details class="card" style="margin:14px 0 0;padding:8px 14px"><summary style="cursor:pointer;font-weight:800;font-size:17px">📋 सदस्यांसाठी नियम</summary><ol style="list-style:devanagari;margin:8px 0 4px;padding-left:28px;font-size:16px;line-height:1.5"><li style="margin:0 0 5px">तलाठी म्हणून किंवा संघटनेचे सदस्य म्हणून, मास्टरने कुठेही एकदा मंजुरी दिली की ती दोन्हीकडे लागू होते.</li><li style="margin:0 0 5px">मंजुरी मिळताच सदस्याची त्याने निवडलेल्या पदावर नेमणूक होते. पद निवडलेले नसल्यास तो साधा सदस्य राहतो.</li><li style="margin:0 0 5px">अध्यक्षांनी दिलेली मंजुरी फक्त संघटनेसाठी असते. तलाठी कामकाजाची मंजुरी मास्टर देतात.</li><li style="margin:0 0 5px">मंडळ अधिकाऱ्यांना फक्त संघटनेची मंजुरी लागते.</li><li style="margin:0 0 5px">तालुकाध्यक्ष आपल्या तालुका कार्यकारिणीतील पदे बदलू शकतात.</li><li style="margin:0 0 5px">जिल्हाध्यक्ष आपल्या जिल्हा कार्यकारिणीतील पदे आणि जिल्ह्यातील तालुकाध्यक्ष बदलू शकतात.</li><li style="margin:0 0 5px">राज्याध्यक्ष राज्य कार्यकारिणीतील पदे आणि जिल्हाध्यक्ष बदलू शकतात.</li><li style="margin:0 0 5px">मास्टर सर्व पदे बदलू शकतात. राज्याध्यक्षांना मंजुरीही मास्टरच देतात.</li><li style="margin:0 0 5px">नवीन अध्यक्षाची निवड झाल्यावर सध्याचे अध्यक्ष आपले पद त्यांना देऊ शकतात.</li><li style="margin:0 0 5px">एका पदावर एकच व्यक्ती राहते. नवीन नेमणूक झाल्यावर आधीचे पदाधिकारी साधे सदस्य होतात.</li><li style="margin:0 0 5px">इतर सदस्यांची माहिती आणि संदेश फक्त मंजूर सदस्यांनाच दिसतात.</li></ol></details>`+bot;
  b.querySelectorAll("[data-mtdi]").forEach(x=>x.onclick=()=>{st.all=0;st.dist=x.dataset.mtdi;go();scrollTo(0,0)});
  b.querySelectorAll("[data-mtr]").forEach(x=>x.onclick=()=>{const ty=x.dataset.mtr;st.form={sid:mySid(),type:ty,post:ty==="मंडळ अधिकारी"?"मंडळ अधिकारी":"तलाठी (ग्राम महसूल अधिकारी)",dist:"",tal:"",org:"",mob:(talU()||{}).mob||"",nm:(talU()&&FB.nm)||""};go();scrollTo(0,0)});
  allBind(b);bindBoard(b,"state","","");bindCommon(b)};
 /* मान्यता नाकारली गेल्यास : सर्व्हरच्या नियमांप्रमाणे नेमकी कोणती अट अडते ते शोधणे */
 async function mtDiag(sid,nd){const L=[],ok=(c,t)=>L.push((c?"✓ ":"✗ ")+t);
  const sP=(a,l)=>{const r=a&&a.role;return !!r&&(r.self===undefined?0:+r.self)===0&&r.lvl===l&&r.post===PRES[l]};
  L.push("लॉगिन : "+(MT.master()?"मास्टर (कर्मचारी लॉगिन)":"सेवार्थ ID "+(MT.sid||"-")));
  let a=null,t=null;try{a=await MT.get("mtm",mySid()||"-")}catch(e){L.push("✗ स्वतःची नोंद वाचता आली नाही ("+(e.code||e)+")")}
  try{t=await MT.get("mtm",sid)}catch(e){L.push("✗ सदस्याची नोंद वाचता आली नाही ("+(e.code||e)+")")}
  if(!MT.master()){ok(!!a,"मान्यता देणाऱ्याची नोंद सर्व्हरवर आहे");if(!a||!t)return L.join("\n");
   const ar=a.role||{},tr=t.role||{};
   L.push("देणारे : "+a.sid+" · org "+JSON.stringify(a.org)+" · "+a.dist+" / "+a.tal+" · पद "+JSON.stringify(ar));
   L.push("सदस्य : "+t.sid+" · org "+JSON.stringify(t.org)+" · "+t.dist+" / "+t.tal+" · पद "+JSON.stringify(tr));
   ok(a.org===t.org,"संघटना सारखी (org)");ok(a.dist===t.dist,"जिल्हा अक्षरशः सारखा");ok(a.tal===t.tal,"तालुका अक्षरशः सारखा");
   ok(sP(a,"tal")||sP(a,"dist")||sP(a,"state"),"देणारे मान्यताप्राप्त अध्यक्ष आहेत");}
  const K=["sid","type","nm","mob","post","place","dist","tal","saja","org","addr","role","ts"],d=JSON.parse(JSON.stringify(nd));
  ok(Object.keys(d).every(k=>K.includes(k)),"नवीन नोंदीत फक्त परवानगी असलेली क्षेत्रे ("+Object.keys(d).join(",")+")");
  ok(d.sid===sid&&[0,1,2,3].includes(d.org)&&["तलाठी","मंडळ अधिकारी"].includes(d.type),"sid / org / type योग्य");
  ok(typeof d.nm==="string"&&d.nm.length>0&&typeof d.dist==="string"&&typeof d.tal==="string"&&typeof d.mob==="string"&&typeof d.addr==="string","नाव, जिल्हा, तालुका, मोबाईल, पत्ता मजकूर स्वरूपात");
  ok(!d.role||(Object.keys(d.role).every(k=>["lvl","post","self"].includes(k))&&["state","dist","tal"].includes(d.role.lvl)),"पदाचे स्वरूप योग्य");
  return L.join("\n")}
 /* सदस्य मंजुरी : मास्टर → सर्व; अध्यक्ष → आपल्या भागातील, आपल्या संघटनेचे */
 let MA=null,maErr="",maBusy=0,MP=[],S_ok=new Set(),maAt=0;
 const maCan=()=>isMaster()||(D.ok&&["state","dist","tal"].some(l=>isPres(me(),l)));
 const maC=()=>{const a=me();if(isMaster())return[];const c=[["org",a.org]];if(!isPres(a,"state")){c.push(["dist",a.dist]);if(!isPres(a,"dist"))c.push(["tal",a.tal])}return c};
 const maDemo=x=>/^DEMO/.test(x.sid);
 /* मंजुरी एकच : सदस्यत्व + नोंदणीत निवडलेले पद. वेगळी मान्यता / नेमणूक लागत नाही.
    पद देण्याचा थेट अधिकार नसलेल्या अध्यक्षांनी मंजूर केल्यास साधे पद maAuto मध्ये आपोआप मान्य होते ;
    अध्यक्षपदासारख्या (maPow) पदासाठी मात्र ते पद देऊ शकणाऱ्यांनाच "मंजूर करा" दिसते. */
 /* संदेश / पासवर्ड रीसेट यांचे अधिकार असलेली पदे : ही आपोआप मान्य होत नाहीत, एकदा मंजुरी लागते */
 const maPow=r=>r.post===PRES[r.lvl]||BP[r.lvl].includes(r.post);
 /* आधीच मंजूर सदस्यांनी निवडलेली बाकी पदे (रिक्त असल्यास) आपोआप मान्य */
 const maAuto=async L=>{let n=0;for(const x of L){if(!S_ok.has(x.sid)||mRj(x)||!maPost(x)||!canApprove(x)||maPow(x.role)||maHold(x))continue;try{await mtAppoint(x,null);n++}catch(e){console.warn("maAuto",e&&e.code)}}return n};
 /* सदस्याची नोंदणी माघारी / रद्द : नोंदीतील addr (आता न वापरला जाणारा पत्ता) मध्ये "↩r|कारण|जुना पत्ता" */
 const mRj=m=>{const x=/^↩([rx])\|([^|]*)\|([\s\S]*)$/.exec(m&&m.addr||"");return x?{k:x[1],w:x[2],o:x[3]}:null};
 const mOld=m=>{const j=mRj(m);return j?j.o:m.addr||""};
 const maPost=x=>!!(x.role&&x.role.lvl&&x.role.self);
 /* त्या पदावर सध्या असलेले (मान्य) पदाधिकारी */
 const maHold=x=>MP.find(y=>y.sid!==x.sid&&+y.org===+x.org&&y.role&&!y.role.self&&y.role.lvl===x.role.lvl&&y.role.post===x.role.post&&(x.role.lvl==="state"||y.dist===x.dist)&&(x.role.lvl!=="tal"||y.tal===x.tal));
 /* मास्टर : मंजुरी / थेट नोंदणी करतानाच कार्यकारिणीतील पद देणे. PSL = निवडलेले पद, PSO = पद बदलण्यासाठी उघडलेला सदस्य */
 const PSL={};let PSO="",PSH=null,psM="";
 const rkey=r=>r&&r.lvl?r.lvl+"|"+r.post:"",psK=(x,l,p)=>[+x.org,l,p,l==="state"?"":x.dist,l==="tal"?x.tal:""].join("|");
 const psIdx=L=>{PSH=new Map();(L||MP).forEach(y=>{if(y.role&&y.role.lvl&&!y.role.self)PSH.set(psK(y,y.role.lvl,y.role.post),y)})};
 const psWant=(id,x)=>PSL[id]!==undefined?PSL[id]:rkey(x&&x.role);
 const psHTML=(id,x,can)=>{const cur=psWant(id,x),o=(l,A0,t)=>{const A=can?A0.filter(p=>can({lvl:l,post:p})):A0;return A.length?`<optgroup label="${t}">${A.map(p=>{const v=l+"|"+p,H=PSH&&PSH.get(psK(x,l,p));return`<option value="${esc(v)}" ${v===cur?"selected":""}>${esc(postNm(l,p))}${H&&H.sid!==x.sid?" (सध्या "+esc(H.nm)+")":""}</option>`}).join("")}</optgroup>`:""};
  return`<select data-mps="${esc(id)}" aria-label="कार्यकारिणीतील पद" style="margin:6px 0 0"><option value="">सदस्य (पद नाही)</option>${o("tal",TP,"तालुका कार्यकारिणी")}${o("dist",DP,"जिल्हा कार्यकारिणी")}${o("state",SP,"राज्य कार्यकारिणी")}</select>`};
 const psBind=b=>b.querySelectorAll("[data-mps]").forEach(i=>i.onchange=()=>{PSL[i.dataset.mps]=i.value;document.querySelectorAll("[data-mps]").forEach(z=>{if(z!==i&&z.dataset.mps===i.dataset.mps)z.value=i.value})});
 const psR=v=>{const[l,p]=v.split("|");return{lvl:l,post:p}},psHold=(x,v)=>v?maHold({...x,role:psR(v)}):null;
 const psAsk=(x,v)=>{const H=psHold(x,v);return v?`\n\nकार्यकारिणीतील पद : ${roleName(psR(v))}${H?`\n${H.nm} हे त्या पदावरून दूर होतील.`:""}`:"\n\nपद निवडलेले नाही, म्हणून ते साधे सदस्य राहतील व कार्यकारिणीत दिसणार नाहीत."};
 /* x ला पद देणे ("" = पद काढणे) ; नोंद सर्व्हरवर बदलल्यावरच फोनमधील नोंद बदलते */
 async function psGive(x,v){if(!v){if(x.role&&x.role.lvl){await MT.set("mtm",x.sid,memData({...x,role:null}));x.role=null}return}
  if(rkey(x.role)===v&&!x.role.self)return;const y={...x,role:psR(v)};await mtAppoint(y,psHold(x,v));x.role=y.role}
 const maIn=()=>{psIdx();if(maErr)return `<p class="err">${esc(maErr)}</p><button type="button" class="btn o sm" data-mare>पुन्हा प्रयत्न करा</button>`;if(!MA)return `<p style="color:var(--mute)">⏳ यादी सर्व्हरवरून येत आहे…</p>`;
  const J=MA.filter(mRj),MA0=MA.filter(x=>!mRj(x)),n=MA0.filter(x=>!maDemo(x)).length,Y=isMaster()?MP.filter(x=>x.sid!==mySid()&&(S_ok.has(x.sid)||x.role&&x.role.lvl&&!x.role.self)&&!MA.includes(x)).sort((p,q)=>p.dist.localeCompare(q.dist,"mr")):[];
  const row=x=>{const p=maPost(x),c=p&&canApprove(x),H=c?maHold(x):null,j=mRj(x),ok=S_ok.has(x.sid);return `<div style="border-bottom:1px solid var(--line);padding:9px 0"><b>${esc(x.nm)}</b>${svPill(svOf(x))}<div style="font-size:14px;color:var(--mute)">${esc(x.type)} · ${esc(x.saja||"-")} · ता. ${esc(x.tal)}, जि. ${esc(x.dist)} · ${esc(orgN(x.org))}<br>सेवार्थ ID ${esc(svOf(x))} · <a href="tel:+91${esc(x.mob)}">📞 ${esc(mr(x.mob))}</a></div>
    ${p?`<div style="font-size:15px;margin-top:3px">पद : <b>${esc(roleName(x.role))}</b>${c?H?`<br><small style="color:#92400e">सध्या या पदावर : ${esc(H.nm)}</small>`:"":!maPow(x.role)?"":`<br><small style="color:var(--mute)">सदस्यत्व व पदाची एकच मंजुरी ${esc(approverOf(x.role))}${approverOf(x.role)==="मास्टर"?"":" किंवा मास्टर"} देतात</small>`}${ok?`<br><small style="color:var(--mute)">सदस्यत्व आधीच मंजूर आहे</small>`:""}</div>`:""}
    ${isMaster()?psHTML(x.sid,x):""}${p&&!c&&maPow(x.role)?"":`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn g sm" data-may="${esc(x.sid)}">✓ मंजूर करा</button>${c&&!isMaster()?`<button type="button" class="btn o sm" data-man="${esc(x.sid)}">पद नको, फक्त सदस्य</button>`:""}</div>`}${j?rjNote(j.k,j.w,x.mob):""}${S_ok.has(x.sid)||!canEdit(x)?"":rjBtns(x.sid,"marj",j&&j.k)}</div>`};
  const SY=maSy();return `${SY.length?`<button type="button" class="btn g" data-masy style="width:100%;margin:0 0 8px;white-space:normal">संघटनेत मंजूर, तलाठी मंजुरी बाकी (${mr(SY.length)}) : सर्वांना मंजूर करा</button>`:""}${MA0.length?MA0.map(row).join("")
    +(isMaster()&&n>1?`<button type="button" class="btn o" data-maall style="margin-top:10px">वरील सर्व ${mr(n)} सदस्यांना मंजूर करा</button>`:""):`<p style="color:var(--mute)">कोणाचीही मंजुरी बाकी नाही.</p>`}
   ${J.length?`<details data-mad="_maJ" style="margin-top:10px" ${window._maJ?"open":""}><summary style="cursor:pointer;font-weight:700">↩ माघारी / रद्द केलेले (${mr(J.length)})</summary>${J.map(row).join("")}</details>`:""}
   ${Y.length?`<details data-mad="_maY" style="margin-top:10px" ${window._maY?"open":""}><summary style="cursor:pointer;font-weight:700">✅ मंजूर सदस्य (${mr(Y.length)}) : पद द्या / बदला</summary>${okQH("mt",Y.length)}${psM?`<div class="ok" style="margin:8px 0 0;padding:7px 12px;font-size:15px">${esc(psM)}</div>`:""}${Y.map(x=>`<div data-okr="mt" data-okt="${okQT(x.nm,x.mob,x.sid,svOf(x),x.saja,x.place,x.tal,x.dist,x.type,roleName(x.role))}" style="border-bottom:1px solid var(--line);padding:9px 0"><b>${esc(x.nm)}</b>${x.role&&x.role.lvl?` <span class="pill p" style="font-size:12px">${esc(roleName(x.role))}</span>`:""}${svPill(svOf(x))}<div style="font-size:14px;color:var(--mute)">${esc(x.type)} · ता. ${esc(x.tal)}, जि. ${esc(x.dist)} · 📞 ${esc(mr(x.mob))}</div>${PSO===x.sid?psHTML(x.sid,x)+`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn g sm" data-pss="${esc(x.sid)}">✓ पद जतन करा</button><button type="button" class="btn o sm" data-pso="">रद्द</button></div>`:`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn g sm" data-pso="${esc(x.sid)}">${x.role&&x.role.lvl?"पद बदला":"पद द्या"}</button><button type="button" class="btn o sm" data-marj="n|${esc(x.sid)}">मंजुरी रद्द करा</button></div>`}</div>`).join("")}</details>`:""}`};
 const maHTML=()=>maCan()&&!isMaster()?`<details id="maF" class="card" style="border:2px solid #d97706;margin:0 0 14px" ${window._maOpen||window._maOpen===undefined&&D.pend&&D.pend.length?"open":""}><summary style="cursor:pointer;font-weight:800">🛡️ नवीन सदस्यांना मंजुरी${MA?` (${mr(MA.filter(x=>!mRj(x)).length)})`:""}</summary><div class="maB" style="margin-top:10px">${maIn()}</div></details>`:"";
 const maSet=x=>MT.set("mtok",x.sid,{org:+x.org,dist:x.dist,tal:x.tal,by:isMaster()?"master":mySid(),at:Date.now()});
 /* पदावर नेमणूक ; hs = सध्याचे पदाधिकारी (साधे सदस्य राहतात). स्वतःचे अध्यक्षपद देताना स्वतःची नोंद शेवटी. */
 async function mtAppoint(x,hs){const mine=hs&&hs.sid===mySid(),off=()=>MT.set("mtm",hs.sid,memData({...hs,role:null})),R={...x.role,self:0};
  if(hs&&!mine){await maSet(hs).catch(e=>console.warn("mtok",e&&e.code));await off()}
  await MT.set("mtm",x.sid,memData({...x,role:R}));if(mine){await off();D.me=null}
  if(hs)hs.role=null;x.role=R}
 /* post=0 : फक्त सदस्य. परत : पद दिले गेले नाही तर त्याचे कारण */
 async function maOk(x,post,bulk){const ps=isMaster()?psWant(x.sid,x):null;if(mRj(x)){const n={...x,addr:mOld(x)};await MT.set("mtm",x.sid,memData(n));x.addr=n.addr}if(!S_ok.has(x.sid)){await maSet(x);S_ok.add(x.sid)}if(ps!==null){const H=psHold(x,ps);if(H&&bulk)return`${x.nm} : “${roleName(psR(ps))}” पदावर ${H.nm} आधीच आहेत`;await psGive(x,ps);delete PSL[x.sid];return""}if(!maPost(x)||!canApprove(x))return"";
  if(!post){await MT.set("mtm",x.sid,memData({...x,role:null}));x.role=null;return""}
  const hs=maHold(x);if(hs&&bulk)return`${x.nm} : “${roleName(x.role)}” पदावर ${hs.nm} आधीच आहेत`;await mtAppoint(x,hs);return""}
 /* ===== एका ठिकाणी मंजुरी = दोन्हीकडे मंजुरी (फक्त मास्टर) =====
    अ) संघटना सदस्य मंजूर → त्याच मोबाईलच्या तलाठी कामकाजाच्या खात्यालाही मंजुरी. माघारी / रद्द केलेली नोंदणी आपोआप मंजूर होत नाही. */
 const WKN="त्यांना या तालुक्यातील अर्ज व आधार कागदपत्रे दिसतील. फोन करून ओळख पटवली आहे याची खात्री करा.";
 const maWk=x=>{if(!isMaster()||x.type===MOT||!window.tbApSt)return{s:"no"};const w=pdWork(x);if(!w)return{s:"none"};const s=tbApSt(w);if(s==="ok"||s==="rj")return{s,w};
  const V=plVils(x.place,x.saja),t=s==="reg"?w.ts:x.dist&&x.tal&&V.length?{saja:x.saja||V[0],ta:x.tal,ji:x.dist,vils:V}:null;return t?{s:"go",w,t}:{s:"bad",w}};
 const maWkQ=x=>{const k=maWk(x);return k.s==="go"?`\n\nतलाठी कामकाजाचीही मंजुरी मिळेल : सजा ${k.t.saja||k.t.vils[0]}, ता. ${k.t.ta}, जि. ${k.t.ji}. ${WKN}`:k.s==="rj"?"\n\nत्यांची तलाठी कामकाजाची नोंदणी आधी माघारी पाठवली / रद्द केली आहे, म्हणून ती मंजूर होणार नाही.":k.s==="none"?"\n\nत्यांचे तलाठी कामकाजाचे खाते अजून नाही.":""};
 const maWkGo=async x=>{const k=maWk(x);if(k.s!=="go")return"";try{await tbApWork(k.w,k.t);if(!okNm(k.w.nm||"")&&okNm(x.nm)){await FB.staffNm(k.w.id,x.nm);k.w.nm=x.nm}if(!okRev(k.w.sv||"")&&okReal(x.sid)){await FB.staffMk(k.w.id,{sv:x.sid});k.w.sv=x.sid}return""}
  catch(e){console.warn("maWk",e&&e.code);return`${x.nm} : संघटनेत मंजुरी दिली, पण तलाठी कामकाजाची मंजुरी झाली नाही. ती “तलाठी मंजुरी” मध्ये द्या.`}};
 /* आधी फक्त संघटनेत मंजूर झालेले (उदा. अध्यक्षांनी), तलाठी मंजुरी बाकी */
 const maSy=()=>isMaster()?MP.filter(x=>S_ok.has(x.sid)&&!mRj(x)&&maWk(x).s==="go"):[];
 /* ब) तलाठी मंजूर → संघटनेतही सदस्य, मंजुरी व निवडलेले पद */
 const mbPrep=async y=>{if(!isMaster()||y.role!=="talathi")return null;for(let i=0;i<60&&maBusy;i++)await new Promise(r=>setTimeout(r,250));if(!MA)await maLoad();if(!MA)throw{m:"संघटनेची यादी सर्व्हरवरून आली नाही."};
  const F=await MT.q("mtm",[["mob",y.mob]]);let m=null;for(const f of F){const o=MP.find(z=>z.sid===f.sid);if(o)Object.assign(o,f);else MP.push(f);const c=o||f;if(!S_ok.has(c.sid)&&await MT.get("mtok",c.sid))S_ok.add(c.sid);if(!m||mRj(m))m=c}
  const v=m?psWant(m.sid,m):PSL[drK(y)]||"";if(v){const r=psR(v),H=await MT.q("mtm",[["role.lvl",r.lvl],["org",m?+m.org:+drOrg(y)]]);H.forEach(f=>{const o=MP.find(z=>z.sid===f.sid);if(o)o.role=f.role;else MP.push(f)})}
  return{m,v,x:m||drX(y)}};
 window.mtBothQ=async y=>{try{const p=await mbPrep(y);if(!p)return"";if(p.m&&mRj(p.m))return"\n\nसंघटनेतील त्यांची नोंदणी आधी माघारी पाठवली / रद्द केली आहे, म्हणून ती मंजूर होणार नाही.";return`\n\nसंघटनेतही ${p.m?"मंजुरी":"नोंदणी व मंजुरी"} होईल : ${orgN(p.x.org)}.${psAsk(p.x,p.v)}`}catch(e){console.warn("mbq",e);return""}};
 window.mtBoth=async(y,bulk)=>{const bad=t=>`${y.nm||y.mob} : तलाठी मंजुरी दिली, पण संघटनेत नोंदणी झाली नाही. ${t} “संघटनेत नोंदणी नसलेले तलाठी” मधून पुन्हा करा.`;
  try{const p=await mbPrep(y);if(!p)return"";let w="";if(p.m){if(mRj(p.m))return"";w=await maOk(p.m,1,bulk);if(!w)MA=MA.filter(z=>z!==p.m&&z.sid!==p.m.sid)}else{if(!okNm(drNm(y)))return bad("पूर्ण नाव नाही.");w=await drAdd(y,bulk)}maDone();return w}
  catch(e){console.warn("mtBoth",e);return bad(drErr(e))}};
 /* तलाठी मंजुरीच्या यादीत प्रत्येकासमोर संघटनेतील पद */
 const apmFill=()=>{if(!MA||!isMaster()||!window.tbApAll)return;const L=document.querySelectorAll("[data-apm]");if(!L.length)return;psIdx();const T=tbApAll()||[];L.forEach(e=>{const y=T.find(z=>z.id===e.dataset.apm);if(!y)return;const m=MP.find(z=>z.mob===y.mob);e.innerHTML=m&&mRj(m)?"":psHTML(m?m.sid:drK(y),m||drX(y));psBind(e)})};
 const maDone=()=>{st.loaded="";if(location.hash==="#mitalathi"&&!st.form&&!st.assign)reload();maPaint()};
 const maPaint=()=>{drPaint();apmFill();if(!PD&&document.getElementById("pdF")&&document.getElementById("pdF").open)pdPaint();document.querySelectorAll(".maB").forEach(b=>{b.innerHTML=maIn();
   const one=(t,post)=>async()=>{const x=MA&&MA.find(y=>y.sid===(t.dataset.may||t.dataset.man));if(!x)return;const p=maPost(x)&&canApprove(x),hs=p&&post?maHold(x):null;
    if(!confirm(isMaster()?`${x.nm} (सेवार्थ ID ${x.sid}) यांना मंजुरी द्यायची?${psAsk(x,psWant(x.sid,x))}${maWkQ(x)}`:`${x.nm} (सेवार्थ ID ${x.sid}) यांना मंजुरी द्यायची?${!p?maPost(x)?`\n\n“${roleName(x.role)}” हे त्यांचे पदही आपोआप मान्य होईल.`:"":post?`\n\n“${roleName(x.role)}” हे त्यांचे पदही याच मंजुरीने मान्य होईल.`:"\n\nत्यांना पद मिळणार नाही, ते साधे सदस्य राहतील."}${hs?`\n${hs.sid===mySid()?"आपण स्वतः":hs.nm+" हे"} त्या पदावरून दूर ${hs.sid===mySid()?"व्हाल":"होतील"}.`:""}`))return;
    t.disabled=true;try{await maOk(x,post);const wk=await maWkGo(x);MA=MA.filter(y=>y!==x);maDone();if(wk)alert(wk)}catch(e){t.disabled=false;alert(mtErr(e))}};
   b.querySelectorAll("[data-may]").forEach(t=>t.onclick=one(t,1));b.querySelectorAll("[data-man]").forEach(t=>t.onclick=one(t,0));
   b.querySelectorAll("[data-mad]").forEach(t=>t.ontoggle=()=>{window[t.dataset.mad]=t.open});
   b.querySelectorAll("[data-marj]").forEach(t=>t.onclick=async()=>{const[k,sid]=t.dataset.marj.split("|"),x=(k==="n"?MP:MA).find(y=>y.sid===sid);if(!x)return;let w="";
    if(k==="d"){if(!rjDelQ(x.nm))return}else if(k==="n"){if(!confirm(`${x.nm} यांची मंजुरी रद्द करायची?${x.role&&x.role.lvl?`\nत्यांचे “${roleName(x.role)}” पदही जाईल.`:""}\n\nत्यांना इतर सदस्यांची माहिती व संदेश दिसणे बंद होईल.`))return}else if((w=rjAsk(k,x.nm))===null)return;
    t.disabled=true;try{if(k==="d"){await MT.del("mtok",sid).catch(()=>{});await MT.del("mtpic",sid).catch(()=>{});await MT.del("mtm",sid);MA=MA.filter(y=>y!==x);MP=MP.filter(y=>y!==x);delete D.mem[sid]}
     else if(k==="n"){await MT.del("mtok",sid);S_ok.delete(sid);if(x.role&&x.role.lvl){await MT.set("mtm",sid,memData({...x,role:null}));x.role=null}MA=[x].concat(MA)}
     else{const n=`↩${k}|${w.replace(/\|/g,"/")}|${mOld(x)}`;await MT.set("mtm",sid,memData({...x,addr:n}));x.addr=n;window._maJ=true}maDone()}catch(e){t.disabled=false;alert(mtErr(e))}});
   psBind(b);okQB(b,"mt");b.querySelectorAll("[data-pso]").forEach(t=>t.onclick=()=>{if(PSO)delete PSL[PSO];PSO=t.dataset.pso;psM="";window._maY=true;maPaint()});
   b.querySelectorAll("[data-pss]").forEach(t=>t.onclick=async()=>{const x=MP.find(y=>y.sid===t.dataset.pss);if(!x)return;const v=psWant(x.sid,x);if(!confirm(x.nm+psAsk(x,v)+"\n\nजतन करायचे?"))return;
    t.disabled=true;t.textContent="जतन होत आहे…";try{await psGive(x,v);delete PSL[x.sid];PSO="";psM=`✓ ${x.nm} : ${v?roleName(x.role):"सदस्य"}`;maDone()}catch(e){t.disabled=false;t.textContent="✓ पद जतन करा";alert(mtErr(e))}});
   {const t=b.querySelector("[data-masy]");if(t)t.onclick=async()=>{const L=maSy();if(!confirm(`${mr(L.length)} ${L.length>1?"जणांना":"जणाला"} तलाठी कामकाजाची मंजुरी द्यायची?\n\n${L.slice(0,15).map(x=>{const k=maWk(x);return`${x.nm} : सजा ${k.t.saja||k.t.vils[0]}, ता. ${k.t.ta}`}).join("\n")}${L.length>15?`\n… आणखी ${mr(L.length-15)}`:""}\n\n${WKN}`))return;t.disabled=true;t.textContent="मंजूर होत आहे…";const B=[];for(const x of L){const w=await maWkGo(x);if(w)B.push(w)}maPaint();if(B.length)alert(B.join("\n"))}}
   {const t=b.querySelector("[data-mare]");if(t)t.onclick=()=>maLoad()}
   const al=b.querySelector("[data-maall]");if(al)al.onclick=async()=>{const L=MA.filter(x=>!maDemo(x)&&!mRj(x)),k=L.filter(x=>psWant(x.sid,x)).length;if(!confirm(`${L.length} सदस्यांना एकदम मंजुरी द्यायची?${k?` त्यातील ${k} जणांना निवडलेले पदही मिळेल.`:""} यादीतील सर्व नावे ओळखीची आहेत याची खात्री करा.${(n=>n?`\n\n${mr(n)} जणांना तलाठी कामकाजाचीही मंजुरी मिळेल. त्यांना आपल्या तालुक्यातील अर्ज व आधार कागदपत्रे दिसतील.`:"")(L.filter(x=>maWk(x).s==="go").length)}`))return;al.disabled=true;const bad=[];
    try{for(const x of L){al.textContent=`मंजूर होत आहे… ${x.nm}`;const w=await maOk(x,1,1),k=await maWkGo(x);if(k)bad.push(k);if(w)bad.push(w);else MA=MA.filter(y=>y!==x)}}catch(e){alert(mtErr(e))}maDone();if(bad.length)alert("हे तपासा :\n\n"+bad.join("\n"))}});
  const n=document.getElementById("maN");if(n)n.innerHTML=MA&&MA.some(x=>!mRj(x))?` <span style="background:#dc2626;color:#fff;border-radius:12px;padding:1px 10px;font-size:15px">${mr(MA.filter(x=>!mRj(x)).length)} बाकी</span>`:""};
 const maLoad=async()=>{if(maBusy)return;maBusy=1;MA=null;maErr="";maAt=Date.now();maPaint();try{const c=maC(),[P,O]=await Promise.all([MT.q("mtm",c),MT.q("mtok",c)]);S_ok=new Set(O.map(x=>x.id));MP=P;const au=await maAuto(P);
   /* सदस्यत्व बाकी, किंवा आधीच मंजूर सदस्याचे अध्यक्षपद / भरलेले पद बाकी */
   MA=P.filter(x=>x.sid!==mySid()&&(S_ok.has(x.sid)?canApprove(x):!(x.role&&x.role.lvl&&!x.role.self))).sort((a,b)=>(maDemo(a)?1:0)-(maDemo(b)?1:0)||a.dist.localeCompare(b.dist,"mr"));if(au){maBusy=0;return maDone()}}catch(e){maErr=mtErr(e)}maBusy=0;maPaint()};
 /* ===== मास्टर : तलाठी म्हणून मंजूर, पण संघटनेत नसलेले → थेट सदस्य (मंजुरीसह) ===== */
 const DRO={},DRS={},DRN={};let drB=0,drM="";
 const drL=()=>{const T=MA&&window.tbApOk?tbApOk():null;if(!T)return null;const M=new Set(MP.map(x=>x.mob));return T.filter(x=>!M.has(x.mob)).sort((p,q)=>p.ts.ji.localeCompare(q.ts.ji,"mr")||p.ts.ta.localeCompare(q.ts.ta,"mr"))};
 /* सेवार्थ ID ऐच्छिक : मास्टरने लिहिलेला, नाहीतर तलाठ्याने दिलेला योग्य ID, नाहीतर रिकामा (= ID विना नोंदणी) */
 const drUsed=s=>s&&MP.find(y=>y.sid===s),drOld=x=>{const s=sidN(x.sv);return okRev(s)&&!drUsed(s)?s:""};
 const drSid=x=>DRS[x.id]!==undefined?sidN(DRS[x.id]):drOld(x),drOrg=x=>DRO[x.id]!==undefined?DRO[x.id]:orgOf(x.ts.ji),drNm=x=>norm(x.nm||DRN[x.id]||""),drOk=x=>{const s=drSid(x);return okNm(drNm(x))&&(!s||okRev(s)&&!drUsed(s))};
 const drX=x=>({sid:"",org:+drOrg(x),dist:x.ts.ji,tal:x.ts.ta,role:null}),drK=x=>"dr:"+x.id;
 async function drAdd(x,bulk){const v=drSid(x),sid=v||tmpSid(x.mob),t=x.ts;let nm=drNm(x);if(!okNm(nm))throw{m:"आधी पूर्ण नाव लिहा."};if(v&&!okRev(v))throw{m:REVE+" ID माहीत नसल्यास रकाना रिकामा ठेवा."};
  const o=await MT.get("mtm",sid);if(o)throw{m:`हा सेवार्थ ID आधीच ${o.nm} (${o.mob}) यांच्या नावावर संघटनेत आहे.`};
  if(!okNm(x.nm||"")){nm=norm(toMr(nm));await FB.staffNm(x.id,nm);x.nm=nm}
  const mk=x.mk||[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,"0")).join("");const ks=!v&&sidN(x.sv)&&!drUsed(sidN(x.sv));/* योग्य नसलेला जुना ID पुसायचा नाही */await FB.staffMk(x.id,{...(ks?{}:{sv:sid}),mk});if(!ks)x.sv=sid;x.mk=mk;await MT.mkAcc(sid,mk);
  const m=memData({sid,type:"तलाठी",nm:x.nm,mob:x.mob,post:"तलाठी (ग्राम महसूल अधिकारी)",place:t.vils.join(", "),dist:t.ji,tal:t.ta,saja:t.saja||t.vils[0],org:drOrg(x),addr:"",role:null});
  await MT.set("mtm",sid,m);MP.push(m);try{await maSet(m);S_ok.add(sid)}catch(e){MA.push(m);throw e}
  const pv=PSL[drK(x)]||"";if(!pv)return"";const H=psHold(m,pv),pn=roleName(psR(pv));if(H&&bulk)return`${x.nm} : नोंदणी झाली, पण “${pn}” पदावर ${H.nm} आधीच आहेत`;
  try{await psGive(m,pv);delete PSL[drK(x)];return""}catch(e){return`${x.nm} : नोंदणी झाली, पण “${pn}” पद जतन झाले नाही. “मंजूर सदस्य” मध्ये पुन्हा द्या.`}}
 const drErr=e=>e&&e.m||(e&&e.code==="auth/too-many-requests"?"Google ने एका तासातील नवीन खात्यांची मर्यादा गाठल्याचे सांगितले. उरलेल्यांची नोंदणी एक तासाने करा.":mtErr(e));
 const drPaint=()=>{const b=document.getElementById("drB"),n=document.getElementById("drN");if(!b||drB)return;const L=drL();
  if(n)n.innerHTML=L&&L.length?` <span style="background:#d97706;color:#fff;border-radius:12px;padding:1px 10px;font-size:15px">${mr(L.length)}</span>`:"";
  if(!L){b.innerHTML=maErr?`<p class="err">${esc(maErr)}</p>`:`<p style="color:var(--mute)">⏳ यादी सर्व्हरवरून येत आहे…</p>`;return}
  const k=L.filter(drOk).length;psIdx();
  b.innerHTML=(drM?`<p class="note" style="font-size:15px;margin:0 0 8px;white-space:pre-line">${esc(drM)}</p>`:"")+(L.length?`${k>1?`<button type="button" class="btn g" id="drA" style="width:100%;margin:0 0 6px">सर्व ${mr(k)} तलाठ्यांची संघटनेत नोंदणी करा</button>`:""}${L.slice(0,100).map(x=>`<div style="border-bottom:1px solid var(--line);padding:9px 0"><b>${esc(x.nm||"नाव दिलेले नाही")}</b> · <a href="tel:+91${esc(x.mob)}">📞 ${esc(mr(x.mob))}</a><div style="font-size:14px;color:var(--mute)">सजा ${esc(x.ts.saja||"-")} · ता. ${esc(x.ts.ta)}, जि. ${esc(x.ts.ji)}${drOld(x)?`<br>सेवार्थ ID ${esc(x.sv)}`:x.sv&&!/^DEMO/.test(x.sv)?`<br><span style="color:#92400e">${(d=>d?`दिलेला ID ${esc(x.sv)} संघटनेत ${esc(d.nm)} (${esc(mr(d.mob))}) यांच्या नावावर आहे`:`दिलेला ID ${esc(x.sv)} योग्य नाही`)(drUsed(sidN(x.sv)))}</span>`:""}</div>
   ${okNm(x.nm||"")?"":`<input data-drn="${esc(x.id)}" value="${esc(DRN[x.id]||"")}" placeholder="पूर्ण नाव लिहा" aria-label="पूर्ण नाव" autocomplete="off" style="margin:6px 0 0">`}
   ${drOld(x)?"":`<input data-drs="${esc(x.id)}" value="${esc(DRS[x.id]||"")}" placeholder="सेवार्थ ID (नसल्यास रिकामा ठेवा)" aria-label="सेवार्थ ID, ऐच्छिक" autocomplete="off" autocapitalize="characters" style="margin:6px 0 0">`}
   <select data-dro="${esc(x.id)}" aria-label="संघटना" style="margin:6px 0">${D.orgs.map((o,i)=>`<option value="${i}" ${i===drOrg(x)?"selected":""}>${esc(o)}</option>`).join("")}</select>
   ${psHTML(drK(x),drX(x)).replace("margin:6px 0 0","margin:0 0 6px")}
   <button type="button" class="btn g sm" data-dry="${esc(x.id)}">✓ संघटनेत नोंदणी करा</button></div>`).join("")}${L.length>100?`<p style="color:var(--mute)">येथे पहिले १०० दिसत आहेत.</p>`:""}`:`<p style="color:var(--mute);margin:0">सर्व मंजूर तलाठी संघटनेत आहेत.</p>`);
  const by=id=>L.find(x=>x.id===id),end=()=>{drB=0;maDone()};
  b.querySelectorAll("[data-drs]").forEach(i=>{i.oninput=()=>{DRS[i.dataset.drs]=i.value};i.onchange=()=>setTimeout(drPaint,250)});
  b.querySelectorAll("[data-drn]").forEach(i=>{if(window.mrIME)mrIME(i);i.addEventListener("input",()=>{DRN[i.dataset.drn]=i.value});i.addEventListener("change",()=>{DRN[i.dataset.drn]=i.value;setTimeout(drPaint,400)})});
  b.querySelectorAll("[data-dro]").forEach(i=>i.onchange=()=>{DRO[i.dataset.dro]=+i.value;drPaint()});psBind(b);
  b.querySelectorAll("[data-dry]").forEach(t=>t.onclick=async()=>{const x=by(t.dataset.dry);{const n=b.querySelector(`[data-drn="${x&&x.id}"]`);if(n)DRN[x.id]=n.value}if(!x||drB)return;const v=drSid(x);if(!okNm(drNm(x)))return alert("आधी पूर्ण नाव लिहा.");if(v&&!okRev(v))return alert(REVE+" ID माहीत नसल्यास रकाना रिकामा ठेवा.");if(!confirm(`${drNm(x)} (${x.mob}) यांची “${orgN(drOrg(x))}” मध्ये ${v?"":"सेवार्थ ID विना "}नोंदणी करायची?\n\nवेगळी मंजुरी लागणार नाही.${psAsk({...drX(x)},PSL[drK(x)]||"")}${v?"":"\n\nसेवार्थ ID त्यांना लॉग इन केल्यावर विचारला जाईल."}`))return;
   drB=1;drM="";t.disabled=true;t.textContent="नोंदणी होत आहे…";try{const pv=PSL[drK(x)]||"",w=await drAdd(x);drM=w||`✓ ${x.nm} यांची संघटनेत नोंदणी झाली.${pv?` पद : ${roleName(psR(pv))}`:""}`}catch(e){console.warn("dr",e);drM=`${x.nm} : ${drErr(e)}`}end()});
  const A=b.querySelector("#drA");if(A)A.onclick=async()=>{const K=L.filter(drOk);if(drB||!confirm(`${K.length} तलाठ्यांची संघटनेत एकदम नोंदणी करायची?\n\nप्रत्येकाची संघटना त्यांच्या नावाखाली निवडलेली आहे ती राहील. वेगळी मंजुरी लागणार नाही.${(n=>n?`\n\n${n} जणांचा सेवार्थ ID नाही ; त्यांना लॉग इन केल्यावर तो विचारला जाईल.`:"")(K.filter(x=>!drSid(x)).length)}`))return;
   drB=1;A.disabled=true;let n=0;const bad=[];for(const x of K){A.textContent=`नोंदणी होत आहे… ${mr(K.indexOf(x)+1)} / ${mr(K.length)}`;try{const w=await drAdd(x,1);n++;if(w)bad.push(w)}catch(e){console.warn("dr",e);bad.push(`${x.nm} : ${drErr(e)}`);if(e&&["auth/too-many-requests","auth/network-request-failed","unavailable","permission-denied"].includes(e.code))break}}
   drM=`✓ ${mr(n)} तलाठ्यांची नोंदणी झाली.${bad.length?"\n"+bad.join("\n"):""}`;end()}};
 const maBind=()=>{const f=document.getElementById("maF");if(!f)return;f.addEventListener("toggle",()=>{window._maOpen=f.open;if(f.open&&!MA)maLoad()});if(f.open&&!MA)maLoad();else maPaint()};
 /* ===== मास्टर : चुकून निवडलेले पदनाम बदलणे. तलाठी ⇄ मंडळ अधिकारी, सोबत सजा ⇄ महसूल मंडळ ===== */
 const MOT="मंडळ अधिकारी";let PD=null,pdQ="",pdM="",pdBusy=0;
 const pdF=()=>`<details id="pdF" class="card" style="margin:12px 0 0;border:2px solid #d97706" ${window._pdO?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:17px">🔄 पदनाम बदला : तलाठी ⇄ मंडळ अधिकारी</summary><div style="margin-top:8px"><input id="pdQ" type="search" value="${esc(pdQ)}" placeholder="नाव, मोबाईल, सेवार्थ ID, सजा किंवा तालुका" aria-label="सदस्य शोधा" autocomplete="off" style="margin:0 0 6px"><div id="pdB"></div></div></details>`;
 const pdWork=x=>{const L=window.tbApAll?tbApAll():null;return L?L.find(y=>y.role==="talathi"&&y.mob===x.mob)||null:null};
 const pdRow=x=>{const mo=x.type===MOT;return`<div style="border-bottom:1px solid var(--line);padding:9px 0"><b>${esc(x.nm)}</b> <span class="pill p" style="font-size:12px">${esc(x.type)}</span>${svPill(svOf(x))}<div style="font-size:14px;color:var(--mute)">${mo?"मंडळ":"सजा"} : <b>${esc(x.saja||"-")}</b> · ता. ${esc(x.tal)}, जि. ${esc(x.dist)} · <a href="tel:+91${esc(x.mob)}">📞 ${esc(mr(x.mob))}</a></div>
   ${PD&&PD.x.sid===x.sid?`<div style="border:2px solid var(--p);border-radius:12px;padding:8px 10px;margin-top:6px"><b>${mo?"मंडळ अधिकारी → तलाठी":"तलाठी → मंडळ अधिकारी"}</b><div id="pdL"></div>${pdChk(x,mo)}<div class="err" id="pdE" role="alert"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn g sm" id="pdS">✓ बदल जतन करा</button><button type="button" class="btn o sm" id="pdX">रद्द</button></div></div>`:`<button type="button" class="btn o sm" data-pd="${esc(x.sid)}" style="margin-top:6px">${mo?"तलाठी करा (मंडळाचा सजा)":"मंडळ अधिकारी करा (सजाचे मंडळ)"}</button>`}</div>`};
 /* तलाठी कामकाजाचे खाते असल्यास तेही जुळवणे */
 const pdChk=(x,mo)=>{const w=pdWork(x);if(!w)return"";return mo?`<label style="display:flex;gap:8px;align-items:center;margin:8px 0 0"><input type="checkbox" id="pdC" checked style="width:20px;height:20px;min-height:0;flex:none"> तलाठी कामकाजासाठीही हाच सजा ठेवून मंजुरी द्या</label>`:w.ok?`<label style="display:flex;gap:8px;align-items:center;margin:8px 0 0"><input type="checkbox" id="pdC" checked style="width:20px;height:20px;min-height:0;flex:none"> तलाठी कामकाजाची मंजुरी रद्द करा (शेतकऱ्यांचे अर्ज दिसणे बंद होईल)</label>`:""};
 const pdPaint=()=>{const b=document.getElementById("pdB");if(!b)return;if(!MA&&!PD){b.innerHTML=maErr?`<p class="err">${esc(maErr)}</p>`:`<p style="color:var(--mute);margin:0">⏳ यादी सर्व्हरवरून येत आहे…</p>`;return}
  if(PD&&!MP.some(y=>y.sid===PD.x.sid))PD=null;
  const q=norm(en(pdQ)).toLowerCase(),L=MP.filter(x=>PD&&PD.x.sid===x.sid||!q||[x.nm,x.mob,x.sid,svOf(x),x.saja,x.tal,x.dist,x.type].some(v=>norm(v||"").toLowerCase().includes(q))).sort((p,s)=>(PD?(s.sid===PD.x.sid)-(p.sid===PD.x.sid):0)||p.dist.localeCompare(s.dist,"mr")||p.tal.localeCompare(s.tal,"mr")||p.nm.localeCompare(s.nm,"mr"));
  b.innerHTML=(pdM?`<div class="ok" style="margin:0 0 6px;padding:7px 12px;font-size:15px">${pdM}</div>`:"")+`<p style="font-size:14px;color:var(--mute);margin:0">तलाठी ${mr(MP.filter(x=>x.type!==MOT).length)} · मंडळ अधिकारी ${mr(MP.filter(x=>x.type===MOT).length)}</p>`+(L.slice(0,q||PD?60:20).map(pdRow).join("")||`<p>सापडले नाही.</p>`)+(L.length>(q||PD?60:20)?`<p style="color:var(--mute);margin:6px 0 0">एकूण ${mr(L.length)}. वर नाव टाकून शोधा.</p>`:"");
  b.querySelectorAll("[data-pd]").forEach(t=>t.onclick=()=>{const x=MP.find(y=>y.sid===t.dataset.pd);if(!x||pdBusy)return;pdM="";PD={x,lc:{ji:x.dist,ta:x.tal,saja:"",vils:[]}};if(x.type!==MOT){const h=mndL(x.dist,x.tal);if(h&&h.find(y=>norm(y)===mndNm(x.saja||"")))PD.lc.saja=h.find(y=>norm(y)===mndNm(x.saja||""))}pdPaint();const s=document.getElementById("pdL");if(s)s.scrollIntoView({block:"center",behavior:"smooth"})});
  if(PD)pdForm()};
 const pdForm=()=>{const Lb=document.getElementById("pdL"),lc=PD.lc,$=i=>document.getElementById(i);if(!Lb)return;const mo=PD.x.type===MOT;
  const paint=()=>{if(!Lb.isConnected)return;if(mo)return sjMount(Lb,lc,"pdz");window._auMo=paint;
   Lb.innerHTML=locRow("pdD","pdT",lc.ji,lc.ta,{own:1})+`<label for="mtMs">महसूल मंडळ</label>`+mndHTML({dist:lc.ji,tal:lc.ta,saja:lc.saja});
   const ms=Lb.querySelector("#mtMs"),i=Lb.querySelector("#mtS");$("pdD").onchange=e=>{lc.ji=e.target.value;lc.ta=lc.saja="";paint()};$("pdT").onchange=e=>{lc.ta=e.target.value;lc.saja="";paint()};if(window.mrIME)mrIME(i);i.oninput=()=>{lc.saja=i.value.trim()};if(ms)ms.onchange=()=>{const o=ms.value==="__o";i.hidden=!o;lc.saja=i.value=o?"":ms.value;if(o)i.focus()}};
  paint();$("pdX").onclick=()=>{PD=null;window._dirty=0;pdPaint()};
  $("pdS").onclick=async()=>{const x=PD.x,E=$("pdE"),B=$("pdS"),c=$("pdC")&&$("pdC").checked,w=pdWork(x),i=Lb.querySelector("#mtS");if(!mo&&i&&!i.hidden)lc.saja=norm(window.toMr?toMr(i.value):i.value);
   const bad=mo?sjBad(lc):!lc.ji?"जिल्हा निवडा.":!lc.ta?"तालुका निवडा.":!norm(lc.saja)?"महसूल मंडळ निवडा.":"";E.textContent=bad;if(bad)return;
   const n={...x,type:mo?"तलाठी":MOT,post:mo?"तलाठी (ग्राम महसूल अधिकारी)":MOT,dist:lc.ji,tal:lc.ta,saja:mo?lc.saja||lc.vils[0]:norm(lc.saja)};n.place=mo?lc.vils.join(", "):n.saja;
   const mv=n.dist!==x.dist||n.tal!==x.tal,rl=mv&&x.role&&x.role.lvl&&x.role.lvl!=="state";
   if(!confirm(`${x.nm} (${x.mob})\n\n${x.type} → ${n.type}\n${mo?"मंडळ":"सजा"} : ${x.saja||"-"}\n${mo?"नवीन सजा":"नवीन मंडळ"} : ${n.saja}${mo?`\nगावे : ${n.place}`:""}\nता. ${n.tal}, जि. ${n.dist}${rl?`\n\nतालुका बदलल्यामुळे “${roleName(x.role)}” हे संघटनेतील पद जाईल.`:""}${c&&w?mo?`\n\nतलाठी कामकाजाची मंजुरीही दिली जाईल. त्यांना या तालुक्यातील अर्ज व आधार कागदपत्रे दिसतील.`:`\n\nतलाठी कामकाजाची मंजुरी रद्द होईल.`:""}\n\nहा बदल करायचा?`))return;
   if(rl)n.role=null;pdBusy=1;B.disabled=true;B.textContent="जतन होत आहे…";
   try{await MT.set("mtm",x.sid,memData(n));Object.assign(x,n);window._dirty=0;const wn=[];
    if(mv&&S_ok.has(x.sid))await maSet(x).catch(e=>{console.warn("mtok",e&&e.code);wn.push("सदस्यत्वाची मंजुरी पुन्हा द्या")});
    if(w&&c)await tbApWork(w,mo?{saja:n.saja,ta:n.tal,ji:n.dist,vils:lc.vils.slice()}:null).catch(e=>{console.warn("work",e&&e.code);wn.push("तलाठी कामकाजाची मंजुरी बदलली नाही, “तलाठी मंजुरी” मध्ये बदला")});
    pdM=`✓ ${esc(x.nm)} : ${esc(n.type)}, ${mo?"सजा":"मंडळ"} ${esc(n.saja)}${wn.length?`<br><span style="color:#92400e">⚠️ ${wn.join(" ; ")}</span>`:""}${mo&&!w?`<br>तलाठी कामासाठी त्यांनी एकदा “नवीन तलाठी नोंदणी” करावी, पासवर्ड तोच ठेवावा. <a target="_blank" rel="noopener" href="https://wa.me/91${esc(x.mob)}?text=${encodeURIComponent(`नमस्कार ${x.nm},\n“तलाठी भाऊसाहेब” वर आपले पदनाम तलाठी (सजा ${n.saja}) असे दुरुस्त केले आहे.\n\nशेतकऱ्यांचे अर्ज पाहण्यासाठी एकदा नोंदणी करा :\n१) ${TLURL} उघडून “तलाठी, मंडळ लॉग इन” → “तलाठी लॉग इन” दाबा\n२) “नवीन तलाठी नोंदणी” मध्ये हाच मोबाईल नंबर व सेवार्थ ID टाका\n३) पासवर्ड संघटनेच्या लॉग इनचाच ठेवा`)}">WhatsApp वर कळवा</a>`:!mo?`<br><a target="_blank" rel="noopener" href="https://wa.me/91${esc(x.mob)}?text=${encodeURIComponent(`नमस्कार ${x.nm},\n“तलाठी भाऊसाहेब” वर आपले पदनाम मंडळ अधिकारी (मंडळ ${n.saja}) असे दुरुस्त केले आहे.\nतलाठी संघटनेत नेहमीप्रमाणेच लॉग इन करा. पासवर्ड बदललेला नाही.`)}">WhatsApp वर कळवा</a>`:""}`;
    PD=null;pdBusy=0;pdQ="";const Q=$("pdQ");if(Q)Q.value="";maDone()}
   catch(e){pdBusy=0;B.disabled=false;B.textContent="✓ बदल जतन करा";E.textContent=mtErr(e)}}};
 const pdBind=()=>{const f=document.getElementById("pdF"),q=document.getElementById("pdQ");if(!f)return;f.ontoggle=()=>{window._pdO=f.open;if(f.open&&!PD)pdPaint()};q.oninput=()=>{pdQ=q.value;pdM="";if(PD){PD=null}pdPaint()};if(f.open)pdPaint()};
 /* मास्टर लॉगिनमधील “तलाठी मंजुरी” फोल्डरमध्ये तीच यादी */
 window.mtMaHTML=()=>`<details id="maMF" class="card" style="margin:12px 0 0;border:2px solid #d97706" ${window._maMO===false?"":"open"}><summary style="cursor:pointer;font-weight:800;font-size:17px">📁 तलाठी संघटना सदस्यांची मंजुरी<span id="maN"></span></summary><div class="maB" style="margin-top:8px"></div></details>
  ${pdF()}<details id="drF" class="card" style="margin:12px 0 0;border:2px solid #d97706" ${window._drO!==false?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:17px">📁 संघटनेत नोंदणी नसलेले तलाठी<span id="drN"></span></summary><div id="drB" style="margin-top:8px"></div></details>`;
 window.mtMaShow=()=>{if(!isMaster())return;{const f=document.getElementById("maMF");if(f)f.ontoggle=()=>{window._maMO=f.open};const g=document.getElementById("drF");if(g)g.ontoggle=()=>{window._drO=g.open};pdBind()}if(!maBusy&&(!MA&&!maErr||Date.now()-maAt>300000)){if(!D.orgsOk)Promise.all([0,1,2,3].map(i=>MT.get("mto",String(i)).catch(()=>null))).then(R=>{R.forEach((r,i)=>{if(r&&r.nm)D.orgs[i]=r.nm});D.orgsOk=1;maPaint()});maLoad()}else maPaint()};
 const bindCommon=b=>{const go=()=>mtRender();psOneBind(b);fgFit();svAskBind("mtA");mailFoldBind("mq");
  const o=document.getElementById("mtOut");if(o)o.onclick=()=>{MT.out();scrollTo(0,0)};
  const ck=document.getElementById("mtOkCk");if(ck)ck.onclick=()=>{ck.disabled=true;reload()};maBind();
  b.querySelectorAll("[data-mto]").forEach(x=>x.onclick=()=>{const o=+x.dataset.mto;st.all=0;if(!st.dist)st.od=st.org===o&&st.od?0:1;st.org=o;go()});
  const rn=document.getElementById("mtRen");if(rn)rn.onclick=async()=>{const i=st.org,v=prompt(`संघटनेचे नवीन नाव लिहा (सध्या : ${orgN(i)})`,orgN(i));if(v==null)return;const n=v.trim();if(n.length<2||n.length>80){alert("नाव २ ते ८० अक्षरांचे असावे.");return}
   try{await MT.set("mto",String(i),{nm:n});D.orgs[i]=n;go()}catch(e){alert(mtErr(e))}};
  b.querySelectorAll("[data-mtok]").forEach(x=>x.onclick=async()=>{const r=D.mem[x.dataset.mtok];if(!r||!canApprove(r))return;x.disabled=true;const nd=memData({...r,role:{...r.role,self:0}});const h=holder(r.role.lvl,r.role.post,r.dist,r.tal,r.org),hs=h&&h.sid!==r.sid?h:null,mine=hs&&hs.sid===mySid();
   if(hs&&!confirm(mine?`आपण स्वतः “${r.role.post}” आहात. ${r.nm} यांना हे पद दिल्यावर आपण या पदावरून दूर व्हाल. पुढे जायचे?`:`“${roleName(r.role)}” हे पद सध्या ${hs.nm} यांच्याकडे आहे. ${r.nm} यांना मान्यता दिल्यास ${hs.nm} त्या पदावरून दूर होतील. पुढे जायचे?`)){x.disabled=false;return}
   try{await maSet(r).catch(z=>console.warn("mtok",z&&z.code));await mtAppoint(r,hs);MA=null;reload()}catch(e){x.disabled=false;let dg="";try{dg=await mtDiag(r.sid,nd)}catch(z){dg="तपासणी झाली नाही"}
   /* तपशील पानावरच मोठ्या खिडकीत (alert मध्ये लांब मजकूर कापला जातो) */
   const L0=dg.split("\n"),srv=L0.filter(l=>/^[✓✗] \(/.test(l)),bad=srv.filter(l=>l.startsWith("✗"));
   const ov=document.createElement("div");ov.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:12px";
   ov.innerHTML=`<div style="background:var(--bg,#fff);color:var(--ink,#111);max-width:640px;width:100%;max-height:90vh;overflow:auto;border-radius:14px;padding:16px;font-size:15px"><h3 style="margin:0 0 6px;color:#b91c1c">परवानगी नाही — मान्यता देता आली नाही</h3>
    <p style="margin:0 0 8px">${bad.length?`<b>सर्व्हरने नाकारलेल्या अटी : ${bad.length}</b>`:"<b>सर्व्हरच्या सर्व चाचणी-अटी ✓ आहेत</b>"} — या खिडकीचा स्क्रीनशॉट पाठवा.</p>
    <pre style="white-space:pre-wrap;font:14px/1.5 Mukta,system-ui,sans-serif;background:var(--g2,#f3f4f6);padding:10px;border-radius:8px;margin:0">${esc(dg)}</pre>
    <button type="button" class="btn g" style="margin-top:10px;width:100%">बंद करा</button></div>`;
   ov.querySelector("button").onclick=()=>ov.remove();document.body.appendChild(ov)}});
  b.querySelectorAll("[data-mta]").forEach(x=>x.onclick=()=>{const[lvl,post,dist,tal]=x.dataset.mta.split("|");st.assign={lvl,post,dist,tal};st.q="";go();scrollTo(0,0)});
  b.querySelectorAll("[data-mte]").forEach(x=>x.onclick=async()=>{const r=D.mem[x.dataset.mte]||(D.me&&D.me.sid===x.dataset.mte?D.me:null);if(!r||!canEdit(r))return;
   const f=st.form=Object.assign({},r,{edit:1,pic:D.pics[r.sid]||""});go();scrollTo(0,0);
   if(!f.pic)picGet(r.sid).then(p=>{if(p&&st.form===f&&!f.picCh&&!f.pic&&!f.picW){f.pic=p;picUI(f)}})});
  b.querySelectorAll("[data-mtd]").forEach(x=>x.onclick=async()=>{const r=D.mem[x.dataset.mtd];if(!r||!canEdit(r))return;if(!confirm(`${r.nm} यांची नोंदणी काढायची? (त्यांचे खाते राहील, पण सदस्य यादीतून नाव जाईल.)`))return;
   try{await MT.del("mtm",r.sid);await MT.del("mtpic",r.sid).catch(()=>{});await MT.del("mtok",r.sid).catch(()=>{});delete D.mem[r.sid];if(r.sid===mySid())D.me=null;reload()}catch(e){alert(mtErr(e))}});
  b.querySelectorAll("[data-mtpw]").forEach(x=>x.onclick=async()=>{const r=D.mem[x.dataset.mtpw];if(!r||!canResetPw(r))return;
   if(!confirm(`${r.nm} (सेवार्थ ID ${r.sid}) यांचा पासवर्ड रीसेट करायचा? त्यानंतर त्यांनी लॉग इनमध्ये सेवार्थ ID व नवीन पासवर्ड टाकावा — तोच त्यांचा नवीन पासवर्ड होईल.`))return;
   x.disabled=true;try{const res=await MT.resetPw(r.sid);alert(res.err?"खाते सापडले नाही.":`✓ पासवर्ड रीसेट झाला. ${r.nm} यांना कळवा : “लॉग इन मध्ये सेवार्थ ID ${r.sid} व नवीन पासवर्ड टाका.”`)}catch(e){alert(mtErr(e))}x.disabled=false});
  fillPics(b)};
 /* मास्टर लॉगिनसाठी */
 window.mtMasterHTML=()=>`<details id="mtMF" class="card" style="margin:14px 0 6px;border:2px solid var(--p)" ${window._mtMOpen?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px;list-style:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:26px">👤</span>तलाठी संघटना — संघटना</summary>
   <div style="margin-top:10px"><p style="margin:0 0 6px;font-size:15px">मास्टर लॉगिन चालू असताना “तलाठी संघटना” पानावर आपल्याला सर्व संघटनांची माहिती दिसते. तेथे चारही संघटनांच्या <b>कोणाचेही पद</b>, सदस्यांचे पासवर्ड रीसेट व संघटनांची नावे बदलता येतात.</p>
   <label>चार संघटनांची नावे</label>${D.orgs.map((o,i)=>`<input data-mtoi="${i}" value="${esc(o)}" style="margin:0 0 6px">`).join("")}<div class="err" id="mtOE"></div>
   <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn g sm" id="mtOS">नावे जतन करा</button><a class="btn o sm" href="#mitalathi" style="text-decoration:none">तलाठी संघटना उघडा →</a></div></div></details>`;
 window.bindMtMaster=()=>{const f=document.getElementById("mtMF");if(!f)return;f.addEventListener("toggle",()=>{window._mtMOpen=f.open});
  if(!D.orgsOk&&window.MT&&MT.master())Promise.all([0,1,2,3].map(i=>MT.get("mto",String(i)).catch(()=>null))).then(R=>{let ch=0;R.forEach((r,i)=>{if(r&&r.nm&&D.orgs[i]!==r.nm){D.orgs[i]=r.nm;ch=1}});D.orgsOk=1;if(ch){window._mtMOpen=f.open;mstRender()}});
  document.getElementById("mtOS").onclick=async()=>{const V=[...f.querySelectorAll("[data-mtoi]")].map((x,i)=>x.value.trim()||ORG0[i]);
   try{for(let i=0;i<4;i++)if(V[i]!==D.orgs[i])await MT.set("mto",String(i),{nm:V[i]});V.forEach((v,i)=>D.orgs[i]=v);window._mtMOpen=true;mstRender()}catch(e){document.getElementById("mtOE").textContent=mtErr(e)}}};
}
/* नोंदणी माघारी / रद्द / डिलीट : तलाठी मंजुरी व संघटना सदस्य मंजुरी, दोन्हीकडे हीच बटणे. k = r माघारी, x रद्द */
const rjBtns=(id,p,k)=>`<div class="rjB">${k!=="r"?`<button type="button" class="btn sm" data-${p}="r|${esc(id)}" style="background:#f59e0b;color:#fff;border:0">↩ माघारी पाठवा</button>`:""}${k!=="x"?`<button type="button" class="btn o sm" data-${p}="x|${esc(id)}" style="color:#b91c1c;border-color:#b91c1c">✖ रद्द करा</button>`:""}<button type="button" class="btn sm" data-${p}="d|${esc(id)}" style="background:#dc2626;color:#fff;border:0">🗑 डिलीट</button></div>`;
const rjNote=(k,w,mob)=>`<div style="font-size:15px;color:#92400e;margin-top:3px"><b>${k==="r"?"↩ माघारी पाठवले":"✖ रद्द केले"}</b>${w?` : ${esc(w)}`:""}${mob?`<br><a target="_blank" rel="noopener" href="https://wa.me/91${esc(mob)}?text=${encodeURIComponent(`नमस्कार,\n“तलाठी भाऊसाहेब” वरील आपली नोंदणी ${k==="r"?"दुरुस्तीसाठी माघारी पाठवली आहे":"रद्द केली आहे"}.${w?`\nकारण : ${w}`:""}${k==="r"?`\nलॉग इन करून माहिती दुरुस्त करा व पुन्हा पाठवा : ${TLURL}`:""}`)}">WhatsApp वर कळवा</a>`:""}</div>`;
document.head.insertAdjacentHTML("beforeend","<style>.rjB{display:flex;gap:6px;margin-top:6px;max-width:420px}.rjB .btn{flex:1 1 auto;min-width:0;padding:0 6px;font-size:14px;white-space:nowrap}</style>");
/* परत : null = थांबवले, नाहीतर कारण */
const rjAsk=(k,nm)=>{for(;;){const v=prompt(k==="r"?`${nm} यांची नोंदणी माघारी पाठवायची.\nकाय दुरुस्त करायचे ते लिहा :`:`${nm} यांची नोंदणी रद्द करायची.\nकारण लिहा (ऐच्छिक) :`,"");if(v===null)return null;const w=norm(v).slice(0,200);if(w||k==="x")return w;alert("माघारी पाठवण्याचे कारण लिहा.")}};
/* मंजूर यादीतील शोध : ओळी लपवणे / दाखवणे (यादी पुन्हा बनत नाही, म्हणून टाइप करताना अडत नाही). k = कोणती यादी */
const okQ={};
const okQH=(k,n)=>n?`<div class="okQ" style="margin:8px 0 2px"><input type="search" data-okq="${k}" value="${esc(okQ[k]||"")}" placeholder="🔍 सदस्य शोधा" aria-label="नाव, मोबाईल, सेवार्थ ID, गाव, तालुका किंवा पदाने शोधा" autocomplete="off" style="margin:0"><small data-okn="${k}" style="display:block;color:var(--mute);margin-top:3px"></small></div>`:"";
const okQN=s=>norm(String(s||"").replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)).replace(/,/g," ")).toLowerCase(),okQT=(...A)=>esc(okQN(A.filter(Boolean).join(" ")));
const okQGo=(b,k)=>{const q=okQN(okQ[k]),f=s=>s.replace(/ी/g,"ि").replace(/ू/g,"ु").replace(/ण/g,"न").replace(/ळ/g,"ल"),L=[...b.querySelectorAll(`[data-okr="${k}"]`)].map(r=>({r,t:r.dataset.okt,z:f(r.dataset.okt)}));
 /* प्रत्येक शब्द जुळला पाहिजे ; मराठी किंवा इंग्रजी — khoj.js मधील नेहमीचाच शोध */
 const A=q.split(" ").filter(Boolean).map(w=>{const s=new Set(window.tbKhoj&&!/\d/.test(w)?tbKhoj(L,w):[]),v=f(w);L.forEach(o=>{if(o.z.includes(v))s.add(o)});return s});let n=0;
 L.forEach(o=>{const h=A.every(s=>s.has(o));o.r.hidden=!h;if(h)n++});const c=b.querySelector(`[data-okn="${k}"]`);if(c)c.textContent=q?n?`${mr(n)} सापडले`:"सापडले नाही":""};
const okQB=(b,k)=>{const i=b.querySelector(`[data-okq="${k}"]`);if(!i)return;i.oninput=()=>{okQ[k]=i.value;okQGo(b,k)};okQGo(b,k)};
const rjDelQ=nm=>confirm(`${nm} यांची नोंदणी कायमची डिलीट करायची?\n\nती परत आणता येणार नाही. त्या व्यक्तीला हवे असल्यास पुन्हा नोंदणी करता येईल.`);
/* ===== ✅ व्हेरिफाईड युजर मंजुरी (फक्त मास्टर) ===== */
const K85V=0;/* 1 केल्यावर संपूर्ण फॉर्मॅट, नोंदणी व मास्टर मंजुरी सुरू */
let VUL=null,vuE="",vuB=0;
const vuIn=()=>{if(vuE)return `<p class="err">${esc(vuE)}</p><button type="button" class="btn o sm" data-vur>पुन्हा प्रयत्न करा</button>`;if(!VUL)return `<p style="color:var(--mute)">⏳ यादी येत आहे…</p>`;
 const row=x=>`<div style="border-bottom:1px solid var(--line);padding:9px 0"><b>${esc(x.nm)}</b> · <a href="tel:+91${esc(x.mob)}">📞 ${esc(mr(x.mob))}</a><div style="font-size:14px;color:var(--mute)">${esc(x.ty)} : ${esc(x.cn)}<br>ता. ${esc(x.ta)}, जि. ${esc(x.ji)}</div><div class="rjB">${x.ok?`<button type="button" class="btn o sm" data-vu="n|${esc(x.id)}">मंजुरी रद्द करा</button>`:`<button type="button" class="btn g sm" data-vu="y|${esc(x.id)}">✓ मंजूर करा</button>${x.rj?"":`<button type="button" class="btn o sm" data-vu="n|${esc(x.id)}">✖ नाकारा</button>`}`}<button type="button" class="btn sm" data-vu="d|${esc(x.id)}" style="background:#dc2626;color:#fff;border:0">🗑 डिलीट</button></div></div>`,
  W=VUL.filter(x=>!x.ok&&!x.rj),Y=VUL.filter(x=>x.ok),N=VUL.filter(x=>!x.ok&&x.rj),f=(t,L)=>`<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">${t} (${mr(L.length)})</summary>${L.map(row).join("")}</details>`;
 return `<h4 style="margin:0">⏳ मंजुरी बाकी (${mr(W.length)})</h4>${W.map(row).join("")||`<p style="color:var(--mute);margin:4px 0 0">कोणीही बाकी नाही.</p>`}${f("✅ मंजूर",Y)}${N.length?f("✖ नाकारलेले",N):""}`};
const vuLoad=async()=>{if(vuB||!window.VU)return;vuB=1;vuE="";try{VUL=(await VU.all()).sort((a,b)=>b.at-a.at)}catch(e){vuE=e&&e.code==="permission-denied"?"Firebase मध्ये नवीन नियम (vuser) अजून टाकलेला नाही.":"यादी आली नाही. इंटरनेट तपासा."}vuB=0;vuPaint()};
const vuPaint=()=>{const b=document.getElementById("vuB");if(!b)return;b.innerHTML=vuIn();const n=VUL?VUL.filter(x=>!x.ok&&!x.rj).length:0;document.getElementById("vuN").innerHTML=n?` <span style="background:#dc2626;color:#fff;border-radius:12px;padding:1px 10px;font-size:15px">${mr(n)} बाकी</span>`:"";
 const r=b.querySelector("[data-vur]");if(r)r.onclick=vuLoad;
 b.querySelectorAll("[data-vu]").forEach(t=>t.onclick=async()=>{const[k,id]=t.dataset.vu.split("|"),x=VUL.find(y=>y.id===id);if(!x||k==="d"&&!rjDelQ(x.nm)||k==="n"&&!confirm(`${x.nm} : ${x.ok?"मंजुरी रद्द":"नोंदणी नाकारायची"}?`))return;t.disabled=true;
  try{if(k==="d"){await VU.del(id);VUL=VUL.filter(y=>y!==x)}else{const o=k==="y"?{ok:1,rj:0}:{ok:0,rj:1};await VU.set(id,o);Object.assign(x,o)}vuPaint()}catch(e){alert("झाले नाही. पुन्हा प्रयत्न करा.");t.disabled=false}})};
const vuMstHTML=()=>!K85V?"":`<details id="vuF" class="card" style="margin:6px 0;border:2px solid #d97706" ${window._vuO?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px">✅ व्हेरिफाईड युजर मंजुरी<span id="vuN"></span></summary><div id="vuB" style="margin-top:10px"></div></details>`;
const vuMstBind=()=>{const f=document.getElementById("vuF");if(!f)return;f.ontoggle=()=>{window._vuO=f.open};vuPaint();if(!VUL&&!vuE)vuLoad()};
/* ===== मास्टर लॉगिन — सर्व लॉगिनवर नियंत्रण ===== */
{const MK="tb-master-mob-v1";const getM=()=>{try{return localStorage.getItem(MK)||""}catch(e){return""}};const setM=v=>{try{v?localStorage.setItem(MK,v):localStorage.removeItem(MK)}catch(e){}};
 const cnt=k=>{try{const v=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(v)?v.length:Object.keys(v||{}).length}catch(e){return 0}};
 const tile=(ic,t,n)=>`<div class="card" style="margin:0;text-align:center"><div style="font-size:26px">${ic}</div><div style="font-size:28px;font-weight:800;color:var(--p)">${mr(n)}</div><div style="font-size:14px;color:var(--mute)">${t}</div></div>`;
 const st=(on,who)=>on?`<span style="color:var(--g);font-weight:700">✅ चालू (${esc(on)})</span>`:`<span style="color:var(--mute)">— बंद</span>`;
 /* तलाठी मंजुरी (फक्त मास्टर) */
 let AP=null,apErr="",apBusy=0,apNew=1,apAt=0;
 const apReg=x=>x.ts&&Array.isArray(x.ts.vils)&&x.ts.vils.length&&x.ts.ji&&x.ts.ta,apOk=x=>!!(x.ok&&apReg(x)&&norm(x.ok.ji)===norm(x.ts.ji)&&norm(x.ok.ta)===norm(x.ts.ta));
 /* अपूर्ण नोंदणी : काय राहिले */
 const apMis=x=>misL([["पूर्ण नाव",!okNm(x.nm||"")],["सेवार्थ ID",!okRev(x.sv||"")],["जिल्हा, तालुका, सजा व गावे",!apReg(x)]]);
 const apMisB=x=>{const L=apMis(x);return L.length?`<div style="font-size:15px;color:#92400e;margin-top:3px"><b>⚠️ राहिलेली माहिती :</b> ${L.join(" ; ")}</div>${x.mob?`<a class="btn g sm" target="_blank" rel="noopener" style="margin-top:6px;text-decoration:none" href="https://wa.me/91${esc(x.mob)}?text=${encodeURIComponent(`नमस्कार${x.nm?" "+x.nm:""},\n“तलाठी भाऊसाहेब” वरील आपली नोंदणी अपूर्ण आहे, म्हणून मंजुरी देता येत नाही.\nराहिलेली माहिती : ${L.join(" ; ")}\n\nकृपया माहिती पूर्ण करा :\n१) ${TLURL}/#talathi उघडा\n२) मोबाईल नंबर व पासवर्ड टाकून तलाठी लॉग इन करा\n३) राहिलेली माहिती भरून “जतन करा” दाबा`)}">WhatsApp : माहिती पूर्ण करा</a>`:""}`:""};
 const apLat=x=>/[A-Za-z]/.test(x.nm||"");
 /* इंग्रजीत नोंदलेली नावे : मराठी पर्याय आपोआप सुचवला जातो ; मास्टरने तपासून जतन केल्यावरच बदलतो */
 const apNm=x=>x._ed||apLat(x)?`<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:4px"><input data-apv="${esc(x.id)}" value="${esc(x._mr!==undefined?x._mr:x.nm||"")}" aria-label="मराठी नाव" style="flex:1 1 220px;min-width:0"><button type="button" class="btn g sm" data-aps="${esc(x.id)}">नाव जतन करा</button></div>${apLat(x)?`<small style="color:var(--mute)">नोंदणीतील नाव : ${esc(x.nm)}</small><br>`:""}`:`<b>${esc(x.nm||"नाव दिलेले नाही")}</b> <button type="button" class="btn o sm" data-ape="${esc(x.id)}" aria-label="नाव दुरुस्त करा" title="नाव दुरुस्त करा" style="min-height:30px;padding:0 9px">✏️</button> · `;
 const apSug=async()=>{if(!AP||!window.mrWords)return;let ch=0;for(const x of AP){if(apLat(x)&&x._mr===undefined){const r=await mrWords(x.nm);if(x._mr===undefined){x._mr=r.t;x._w=r.W;ch=1}}}if(ch)apPaint()};
 const apKeep=()=>{{const y=AP&&AP.find(z=>z._sd),n=document.getElementById("apFn"),s=document.getElementById("apFs");if(y){if(n)y._sd.nm=n.value;if(s)y._sd.sv=s.value}}document.querySelectorAll("[data-apv]").forEach(i=>{const y=AP&&AP.find(z=>z.id===i.dataset.apv);if(y){if(i.value!==i.defaultValue)y._mr=i.value;if(i._w&&i._w.length)y._w=i._w}})};
 const apSave=async y=>{const v=norm(y._mr!==undefined?y._mr:y.nm);if(!v||v.length>100)return 0;await FB.staffNm(y.id,v);y.nm=v;delete y._mr;delete y._ed;delete y._w;return 1};
 const apOkO=t=>({ji:norm(t.ji),ta:norm(t.ta),vils:[...new Set(t.vils.concat(t.vils.map(norm)))].slice(0,60),at:Date.now()});
 /* अपूर्ण नोंदणी मास्टरने स्वतः पूर्ण करणे (एका वेळी एकच उघडे) : y._sd = {ji,ta,saja,vils,nm,sv,o}. o = मंजूर, फक्त सेवार्थ ID बाकी.
    सजा काढला गेला असल्यास आधी मंजूर असलेली (ok) गावे आपोआप भरली जातात */
 const apBase=x=>{const s=apReg(x)?x.ts:x.ok&&Array.isArray(x.ok.vils)&&x.ok.ji&&x.ok.ta?x.ok:null;if(!s)return{ji:"",ta:"",saja:"",vils:[]};const V=[];s.vils.forEach(v=>{if(!V.some(u=>norm(u)===norm(v)))V.push(v)});return{ji:s.ji,ta:s.ta,saja:s.saja||V[0]||"",vils:V,p:s===x.ok}};
 const apSj=x=>x._sd?`<div style="border:2px solid var(--p);border-radius:12px;padding:10px;margin-top:8px">${x._sd.o||okNm(x.nm||"")?"":`<label for="apFn" style="margin-top:0">पूर्ण नाव</label><input id="apFn" autocomplete="off" value="${esc(x._sd.nm||"")}">`}${okRev(x.sv||"")?"":`<label for="apFs" style="margin-top:0">सेवार्थ ID${x._sd.o?"":" (माहीत नसल्यास रिकामा ठेवा)"}</label><input id="apFs" name="sv-new" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="characters" maxlength="24" value="${esc(x._sd.sv||"")}">`}${x._sd.o?"":`${x._sd.p?`<p style="margin:8px 0 0;font-size:15px;color:#15803d;font-weight:700">आधी मंजूर असलेला सजा व गावे भरली आहेत. तपासा.</p>`:""}<div id="apSL"></div>`}<div class="err" id="apSE" role="alert"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn g sm" data-apgo="${esc(x.id)}">${x._sd.o?"सेव्ह करा":"✓ जतन करून मंजूर करा"}</button><button type="button" class="btn o sm" data-apx="${esc(x.id)}">बंद करा</button></div></div>`:`<button type="button" class="btn g sm" data-apz="${esc(x.id)}" style="margin-top:6px">${apOk(x)?"सेवार्थ ID भरा":"माहिती भरून मंजूर करा"}</button>`;
 /* मास्टरने टाकलेला सेवार्थ ID दुसऱ्या कोणाचा नाही ना ; परत : चुकीचे कारण किंवा "" */
 const apSvBad=async(y,v)=>{if(!okReal(v))return REVE;const t=AP.find(z=>z!==y&&z.sv===v);if(t)return `हा सेवार्थ ID आधीच ${t.nm||t.mob} (${t.mob}) यांच्या नावावर आहे.`;if(!window.MT)return "थोडे थांबा — सर्व्हरशी जोडणी होत आहे…";
  const m=await MT.get("mtm",v);if(m&&en(m.mob||"")!==en(y.mob||""))return `हा सेवार्थ ID संघटनेत ${m.nm} (${m.mob}) यांच्या नावावर आहे.`;const T=tmpSid(y.mob);
  if(await MT.ver(v)!==null&&await MT.ver(T)!==null)return "हा सेवार्थ ID आधीच दुसऱ्या खात्यावर आहे. ID तपासा.";
  /* स्वतः बनवलेल्या DEMO ID ने संघटनेचे खाते असल्यास ते तुटू नये */
  return /^DEMO/.test(y.sv||"")&&y.sv!==T&&await MT.ver(y.sv)!==null?`यांचे संघटना खाते ${y.sv} या ID ने आहे, म्हणून येथून ID बदलता येत नाही.`:""};
 const apRj=x=>!apOk(x)&&x.rj&&["r","x"].includes(x.rj.k)?x.rj.k:"";
 /* मंजूर, पण सेवार्थ ID बाकी : WhatsApp वरून मागणे */
 const svWa=x=>`<a class="btn g sm" target="_blank" rel="noopener" style="text-decoration:none" href="https://wa.me/91${esc(x.mob)}?text=${encodeURIComponent(`नमस्कार${x.nm?" "+x.nm:""},\n“तलाठी भाऊसाहेब” वरील आपल्या नोंदणीत सेवार्थ ID बाकी आहे.\n\nकृपया आपला सेवार्थ ID टाका :\n१) ${TLURL}/#talathi उघडा\n२) मोबाईल नंबर व पासवर्ड टाकून तलाठी लॉग इन करा\n३) “आपला सेवार्थ ID टाका” येथे ID भरून “सेव्ह करा” दाबा`)}">सेवार्थ ID मागा</a>`;
 const apRow=(x,ok)=>`<div style="border-bottom:1px solid var(--line);padding:9px 0">${apNm(x)}<a href="tel:+91${esc(x.mob||"")}">📞 ${esc(mr(x.mob||""))}</a>
   <div style="font-size:14px;color:var(--mute)">${okRev(x.sv||"")?`सेवार्थ ID ${esc(x.sv)}${okOth(x.sv)?` <b style="color:#92400e">(इतर विभागातून)</b>`:""}<br>`:`${svPill("DEMO")}<br>`}${apReg(x)?`सजा : ${esc(x.ts.saja||"-")} · ता. ${esc(x.ts.ta)}, जि. ${esc(x.ts.ji)}<br>गावे : ${x.ts.vils.map(esc).join(", ")}`:"अजून सजा निवडलेला नाही"}${x.ok&&!ok?`<br><span style="color:#92400e">आधी मंजूर : ता. ${esc(x.ok.ta)}, जि. ${esc(x.ok.ji)} — ${apReg(x)?"आता तालुका बदलला आहे":"आता सजा काढलेला आहे"}</span>`:""}</div>
   ${!ok&&apReg(x)&&!apRj(x)?`<div data-apm="${esc(x.id)}"></div>`:""}<div style="display:flex;gap:8px;margin-top:6px">${!ok&&apReg(x)?`<button type="button" class="btn g sm" data-apy="${esc(x.id)}">✓ मंजूर करा</button>`:""}${x.ok?`<button type="button" class="btn o sm" data-apn="${esc(x.id)}">मंजुरी रद्द करा</button>`:""}${ok&&!okRev(x.sv||"")&&x.mob?svWa(x):""}</div>${apMis(x).length?apSj(x):""}${ok?"":(apRj(x)?rjNote(x.rj.k,x.rj.w,x.mob):x.rj&&x.rj.k==="s"?`<div style="font-size:15px;color:#15803d;margin-top:3px">दुरुस्ती करून पुन्हा पाठवले${x.rj.w?`. आधीचे कारण : ${esc(x.rj.w)}`:""}</div>`:"")+(apRj(x)?"":apMisB(x))+rjBtns(x.id,"aprj",apRj(x))}</div>`;
 const apIn=()=>{if(apErr)return `<p class="err">${esc(apErr)}</p><button type="button" class="btn o sm" data-apr>पुन्हा प्रयत्न करा</button>`;if(!AP)return `<p style="color:var(--mute)">⏳ यादी सर्व्हरवरून येत आहे…</p>`;
  const T=AP.filter(x=>x.role==="talathi"),Y=T.filter(apOk),J=T.filter(apRj),W=T.filter(x=>!apOk(x)&&!apRj(x)),P=W.filter(x=>!apMis(x).length),Q=W.filter(x=>apMis(x).length);
  return `${T.some(apLat)?`<button type="button" class="btn g sm" data-apall style="margin:0 0 8px">इंग्रजीतील ${mr(T.filter(apLat).length)} नावे मराठीत जतन करा</button>`:""}
   <h4 style="margin:0">⏳ मंजुरी बाकी (${mr(P.length)})</h4>${P.map(x=>apRow(x,0)).join("")||`<p style="color:var(--mute)">कोणीही बाकी नाही.</p>`}
   ${Q.length?`<h4 style="margin:12px 0 0;color:#92400e">⚠️ माहिती अपूर्ण (${mr(Q.length)})</h4>${Q.map(x=>apRow(x,0)).join("")}`:""}
   <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">✅ मंजूर तलाठी (${mr(Y.length)})</summary>${okQH("ap",Y.length)}${Y.map(x=>`<div data-okr="ap" data-okt="${okQT(x.nm,x.mob,x.sv,x.ts.saja,x.ts.vils.join(" "),x.ts.ta,x.ts.ji)}">${apRow(x,1)}</div>`).join("")}</details>${J.length?`<details id="apJ" style="margin-top:10px" ${window._apJ?"open":""}><summary style="cursor:pointer;font-weight:700">↩ माघारी / रद्द केलेले (${mr(J.length)})</summary>${J.map(x=>apRow(x,0)).join("")}</details>`:""}
   ${window.mtMaHTML?mtMaHTML():""}`};
 window.tbApAll=()=>AP;window.tbApSt=x=>apOk(x)?"ok":apRj(x)?"rj":apReg(x)?"reg":"none";
 /* पदनाम बदलल्यावर तलाठी कामकाजाचे खाते : t = सजा → जतन करून मंजूर ; null → कारणासह मंजुरी रद्द (नोंद डिलीट होत नाही, परत देता येते) */
 window.tbApWork=async(y,t)=>{if(t){const o=apOkO(t);await FB.staffWork(y.id,t,o);y.ts=t;y.ok=o;y.rj=null;sjFix(t)}else{const o={k:"x",w:"पदनाम मंडळ अधिकारी असे बदलले",at:Date.now()};await FB.staffRj(y.id,o);y.ok=null;y.rj=o}tlSync(AP);setTimeout(apPaint,0)};
 window.tbApOk=()=>AP?AP.filter(x=>x.role==="talathi"&&apOk(x)):null;
 const apHTML=()=>`<details id="apF" class="card" style="margin:14px 0 6px;border:2px solid #d97706" ${window._apOpen!==false?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px">🛡️ तलाठी मंजुरी<span id="apN"></span></summary><div id="apB" style="margin-top:10px">${apIn()}</div></details>`;
 /* मंजुरी बाकी असलेल्यांची संख्या फोल्डरच्या नावापुढे */
 const apCnt=()=>AP?AP.filter(x=>x.role==="talathi"&&!apMis(x).length&&!apOk(x)&&!apRj(x)).length:0;
 const apBadge=()=>{const s=document.getElementById("apN"),n=apCnt();if(s)s.innerHTML=n?` <span style="background:#dc2626;color:#fff;border-radius:12px;padding:1px 10px;font-size:15px">${mr(n)} बाकी</span>`:""};
 /* ===== 📭 तलाठी नसलेल्या गावांतील अर्ज (गावनिहाय) ===== */
 const nvData=()=>{if(!AP)return null;const has=AP.filter(x=>x.ts&&Array.isArray(x.ts.vils)&&x.ts.vils.length),G=new Map();
  apps.filter(a=>a.st!=="d"&&a.st!=="r"&&!a.other&&!isGone(a)).forEach(a=>{const j=norm(a.ji),t=norm(a.ta),v=norm(a.v);
   const M=has.filter(x=>(!j||!t||(norm(x.ts.ji)===j&&norm(x.ts.ta)===t))&&fbInVils({vils:x.ts.vils},v));
   if(M.some(x=>x.role!=="talathi"||apOk(x)))return;
   const k=j+"|"+t+"|"+v,g=G.get(k)||{j,t,v,L:[],W:M};g.L.push(a);G.set(k,g)});
  const old=g=>Math.min(...g.L.map(a=>{const d=recBase(a);return d?d.getTime():Infinity}));
  const L=[...G.values()].map(g=>({...g,o:old(g)})).sort((a,b)=>b.L.length-a.L.length||a.o-b.o);
  return{N:L.filter(g=>!g.W.length),W:L.filter(g=>g.W.length)}};
 const nvSum=L=>L.reduce((n,g)=>n+g.L.length,0);
 const nvTxt=g=>`नमस्कार,\n“तलाठी भाऊसाहेब” ॲपवर आपल्या गावातील शेतकऱ्यांनी उत्पन्नाच्या दाखल्यासाठी अर्ज केले आहेत.\nगाव : ${g.v}${g.t?`, ता. ${g.t}`:""}${g.j?`, जि. ${g.j}`:""}\nप्रलंबित अर्ज : ${mr(g.L.length)}\nआपण ॲपवर नोंदणी केल्यावर हे सर्व अर्ज आपल्याला दिसतील व निकाली काढता येतील.\n${tlHow}`;
 const nvRow=g=>{const dd=g.o<Infinity?Math.max(0,Math.floor((Date.now()-g.o)/864e5)):-1;return `<details class="nvR" data-nv="${esc(g.j+"|"+g.t+"|"+g.v)}" style="border:1px solid var(--line,#ddd);border-radius:12px;padding:8px 10px;margin:6px 0"><summary style="cursor:pointer;font-size:17px"><b>${esc(g.v||"गाव लिहिलेले नाही")}</b> <span style="background:#d97706;color:#fff;border-radius:12px;padding:1px 10px;font-size:15px;white-space:nowrap">${mr(g.L.length)} अर्ज</span>${dd>=0?` <small style="color:var(--mute)">सर्वात जुना : ${dd?mr(dd)+" दिवसांपूर्वी":"आज"}</small>`:""}</summary>
   <div class="scroll" style="margin-top:8px"><table><thead><tr><th>क्रमांक</th><th>शेतकरी</th><th>तारीख</th></tr></thead><tbody>${g.L.map(a=>`<tr><td>${esc(mr(a.no||""))}</td><td>${esc(a.nm||"")}</td><td>${esc(mr(String(a.ad||"").split(/[ ,]/)[0]))}</td></tr>`).join("")}</tbody></table></div></details>
   ${g.W.length?`<p style="margin:0 0 10px;font-size:15px">⏳ नोंदणी झाली, मंजुरी बाकी : ${g.W.map(x=>`<b>${esc(x.nm||x.mob||"")}</b>${x.mob?` (${esc(x.mob)})`:""}`).join(", ")}</p>`:`<a class="btn g sm" target="_blank" rel="noopener" href="${esc(tlWa(nvTxt(g)))}" style="text-decoration:none;margin:0 0 10px">WhatsApp वर तलाठ्यांना कळवा</a>`}`};
 const nvGrp=L=>{const T=new Map();L.forEach(g=>{const k=g.t?`ता. ${g.t}, जि. ${g.j}`:"तालुका नोंदलेला नाही (जुने अर्ज)";T.set(k,(T.get(k)||[]).concat(g))});
  return[...T].sort((a,b)=>nvSum(b[1])-nvSum(a[1])).map(([k,x])=>`<h4 style="margin:12px 0 2px">${esc(k)} <small style="color:var(--mute)">${mr(x.length)} ${x.length===1?"गाव":"गावे"}, ${mr(nvSum(x))} अर्ज</small></h4>${x.map(nvRow).join("")}`).join("")};
 const nvIn=()=>{if(apErr)return `<p class="err">${esc(apErr)}</p>`;const D=nvData();if(!D)return `<p style="color:var(--mute)">⏳ यादी सर्व्हरवरून येत आहे…</p>`;
  return `${D.N.length?nvGrp(D.N):`<p style="color:var(--mute);margin:0">तलाठी नसलेल्या गावांतून एकही प्रलंबित अर्ज नाही.</p>`}${D.W.length?`<h4 style="margin:16px 0 0;border-top:2px dashed #d97706;padding-top:10px">🛡️ तलाठ्यांनी नोंदणी केली आहे, आपली मंजुरी बाकी</h4>${nvGrp(D.W)}`:""}`};
 const nvHTML=()=>`<details id="nvF" class="card" style="margin:6px 0;border:2px solid #d97706" ${window._nvOpen?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px">📭 तलाठी नसलेल्या गावांतील अर्ज<span id="nvN"></span></summary><div id="nvB" style="margin-top:10px">${nvIn()}</div></details>`;
 window.nvPaint=()=>{const f=document.getElementById("nvF");if(!f)return;const b=f.querySelector("#nvB"),op=new Set([...b.querySelectorAll(".nvR[open]")].map(x=>x.dataset.nv));b.innerHTML=nvIn();b.querySelectorAll(".nvR").forEach(x=>{if(op.has(x.dataset.nv))x.open=true});
  const D=nvData(),n=D?nvSum(D.N):0;f.querySelector("#nvN").innerHTML=n?` <span style="background:#dc2626;color:#fff;border-radius:12px;padding:1px 10px;font-size:15px;white-space:nowrap">${mr(D.N.length)} ${D.N.length===1?"गाव":"गावे"} · ${mr(n)} अर्ज</span>`:"";
  f.ontoggle=()=>{window._nvOpen=f.open;if(f.open&&!AP&&!apErr)apLoad()}};
 /* ===== 📊 अंतिम एक्सेल शीट अहवाल (फोल्डर उघडल्यावरच सर्व्हरवरून येतो) ===== */
 let RP=null,rpErr="",rpB=0;const rpD=t=>t?new Date(t).toLocaleDateString("en-GB"):"-";
 const rpLoad=async()=>{if(rpB||!window.FB||!FB.dmGet)return;rpB=1;RP=null;rpErr="";rpPaint();
  try{const W=AP||await FB.staffAll(),T=new Set();W.forEach(x=>[x.ok,x.ts].forEach(t=>{if(t&&t.ji&&t.ta)T.add(norm(t.ji)+"|"+norm(t.ta))}));const K=[...T],L=[];
   for(let i=0;i<K.length;i+=12)(await Promise.all(K.slice(i,i+12).map(k=>FB.dmGet(...k.split("|"))))).forEach(r=>L.push(...r));
   const by=new Map(W.map(x=>[x.id,x]));RP=L.map(r=>({...r,nm:(by.get(r.u)||{}).nm||"—",mob:(by.get(r.u)||{}).mob||""})).sort((a,b)=>b.a-a.a)}catch(e){console.warn("rp",e);rpErr=fbErr(e&&e.code||"net")}rpB=0;rpPaint()};
 const rpIn=()=>{if(rpErr)return `<p class="err">${esc(rpErr)}</p><button type="button" class="btn o sm" id="rpR">पुन्हा प्रयत्न करा</button>`;if(!RP)return `<p style="color:var(--mute);margin:0">⏳ अहवाल सर्व्हरवरून येत आहे…</p>`;
  if(!RP.length)return `<p style="margin:0 0 8px">अजून एकही नोंद आलेली नाही. तलाठ्यांनी नवीन आवृत्ती उघडल्यावर नोंदी येऊ लागतील.</p><button type="button" class="btn o sm" id="rpR">🔄 ताजा करा</button>`;
  const V=new Set(RP.map(r=>[r.ji,r.ta,r.v].join("|"))),P=new Set(RP.filter(r=>r.p).map(r=>[r.ji,r.ta,r.v].join("|"))),G=new Map();RP.forEach(r=>{const k=`ता. ${r.ta}, जि. ${r.ji}`;G.set(k,(G.get(k)||[]).concat(r))});
  const bx=(n,t)=>`<div style="flex:1 1 0;text-align:center;background:var(--g2);border-radius:10px;padding:6px 4px"><b style="display:block;font-size:24px;line-height:1.2;color:#4a148c">${mr(n)}</b><small style="font-size:13px">${t}</small></div>`;
  return `<div style="display:flex;gap:6px;margin:0 0 8px">${bx(new Set(RP.map(r=>r.u)).size,"तलाठी")}${bx(V.size,"गावे")}${bx(P.size,"शेतकऱ्यांना उपलब्ध")}</div>
   ${[...G].map(([k,L])=>`<h4 style="margin:10px 0 4px">${esc(k)} <small style="color:var(--mute)">${mr(L.length)} शीट</small></h4><div class="scroll"><table><thead><tr><th>गाव</th><th>तलाठी</th><th>तारीख</th><th>शेतकरी</th><th>उपलब्ध</th></tr></thead><tbody>${L.map(r=>`<tr><td>${esc(r.v)}</td><td>${esc(r.nm)}${r.mob?`<br><a href="tel:+91${esc(r.mob)}" style="font-size:13px;white-space:nowrap">📞 ${esc(mr(r.mob))}</a>`:""}</td><td style="white-space:nowrap">${mr(rpD(r.a))}</td><td>${r.c?mr(r.c):`${mr(r.n)} ओळी`}</td><td>${r.p?"✅":"नाही"}</td></tr>`).join("")}</tbody></table></div>`).join("")}
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn g sm" id="rpX">⬇️ एक्सेल डाउनलोड करा</button><button type="button" class="btn o sm" id="rpR">🔄 ताजा करा</button></div><div class="err" id="rpE"></div>`};
 const rpHTML=()=>`<details id="rpF" class="card" style="margin:6px 0;border:2px solid #d97706" ${window._rpOpen?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px">📊 अंतिम एक्सेल शीट अहवाल<span id="rpN"></span></summary><div id="rpB" style="margin-top:10px"></div></details>`;
 const rpPaint=()=>{const f=document.getElementById("rpF");if(!f)return;const b=f.querySelector("#rpB");b.innerHTML=rpIn();f.querySelector("#rpN").innerHTML=RP&&RP.length?` <span style="background:#d97706;color:#fff;border-radius:12px;padding:1px 10px;font-size:15px;white-space:nowrap">${mr(new Set(RP.map(r=>r.u)).size)} तलाठी</span>`:"";
  const r=b.querySelector("#rpR"),x=b.querySelector("#rpX");if(r)r.onclick=rpLoad;
  if(x)x.onclick=async()=>{x.disabled=true;try{await loadXLSX();const w=XLSX.utils.book_new(),s=XLSX.utils.aoa_to_sheet([["अ.क्र.","जिल्हा","तालुका","गाव","तलाठी","मोबाईल","तारीख","ओळी","शेतकरी","शेतकऱ्यांना उपलब्ध"],...RP.map((r,i)=>[i+1,r.ji,r.ta,r.v,r.nm,r.mob,rpD(r.a),r.n,r.c||"",r.p?"हो":"नाही"])]);s["!cols"]=[6,14,14,18,28,13,12,8,9,18].map(wch=>({wch}));XLSX.utils.book_append_sheet(w,s,"अहवाल");
   await saveFile(new Blob([XLSX.write(w,{type:"array",bookType:"xlsx"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),"Antim_Excel_Sheet_Ahwal.xlsx")}catch(e){console.warn(e);b.querySelector("#rpE").textContent="एक्सेल बनवता आली नाही. इंटरनेट तपासून पुन्हा दाबा."}x.disabled=false};
  f.ontoggle=()=>{window._rpOpen=f.open;if(f.open&&!RP&&!rpErr)rpLoad()}};
 /* ===== 📂 तलाठ्यांच्या पंचनामा शीट : फक्त वेबसाईटवर, ॲपमध्ये नाही. यादी फोल्डर उघडल्यावर ; शीट "पहा" दाबल्यावरच येते ===== */
 let PX=null,pxE="",pxB=0,pxO="",pxQ="";const PXD={},pxOn=()=>!(window.tbInApp&&tbInApp()),pxBtn=(a,t,c="o")=>`<button type="button" class="btn ${c} sm" ${a}>${t}</button>`;
 const pxLoad=async()=>{if(pxB||!window.FB||!FB.pxList)return;pxB=1;PX=null;pxE="";pxPaint();try{const[L,W]=await Promise.all([FB.pxList(),AP||FB.staffAll()]),by=new Map(W.map(x=>[x.id,x]));PX=L.map(r=>({...r,nm:(by.get(r.by)||{}).nm||"—",mob:(by.get(r.by)||{}).mob||""})).sort((a,b)=>b.a-a.a)}
  catch(e){console.warn("px",e);pxE=e&&e.code==="permission-denied"?"Firebase मध्ये नवीन नियम (Rules) अजून Publish केलेले नाहीत. ते Publish करून पुन्हा दाबा.":fbErr(e&&e.code||"net")}pxB=0;pxPaint()};
 const pxTab=id=>{const S=PXD[id];if(!S)return `<p style="margin:6px 0">⏳ शीट येत आहे…</p>`;return S.map(([n,R])=>{const w=Math.max(...R.map(r=>r.length));return `<p style="margin:8px 0 4px"><b>${esc(n)}</b> · ${mr(R.length)} ओळी${R.length>100?" · येथे पहिल्या १०० ; पूर्ण शीट एक्सेलमध्ये":""}</p><div class="scroll" style="max-height:420px;overflow:auto"><table style="font-size:14px"><tbody>${R.slice(0,100).map(r=>`<tr>${Array.from({length:w},(_,j)=>`<td style="padding:3px 6px;white-space:nowrap;max-width:240px;overflow:hidden;text-overflow:ellipsis">${esc(r[j]??"")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}).join("")};
 const pxCols=()=>{const M=new Map();PX.forEach(r=>new Set((r.h||[]).map(x=>norm(x).toLowerCase())).forEach(k=>{const o=M.get(k)||{t:(r.h.find(x=>norm(x).toLowerCase()===k)),n:0};o.n++;M.set(k,o)}));return[...M.values()].sort((a,b)=>b.n-a.n)};
 const pxIn=()=>{if(pxE)return `<p class="err">${esc(pxE)}</p>${pxBtn('id="pxR"',"पुन्हा प्रयत्न करा")}`;if(!PX)return `<p style="color:var(--mute);margin:0">⏳ यादी सर्व्हरवरून येत आहे…</p>`;if(!PX.length)return `<p style="margin:0 0 8px">अजून एकही पंचनामा शीट आलेली नाही.</p>${pxBtn('id="pxR"',"🔄 ताजा करा")}`;
  const t=norm(pxQ).toLowerCase(),L=PX.filter(r=>!t||[r.v,r.ta,r.ji,r.nm,r.f].some(x=>norm(x).toLowerCase().includes(t))),C=pxCols();
  return `<input id="pxQ" type="search" value="${esc(pxQ)}" placeholder="गाव, तालुका किंवा तलाठी शोधा" aria-label="पंचनामा शीट शोधा" style="min-height:42px;margin:0 0 8px"><details style="margin:0 0 8px"><summary style="cursor:pointer;font-weight:700">कोणते कॉलम किती शीटमध्ये आहेत (${mr(C.length)})</summary><div class="scroll" style="max-height:360px;overflow:auto"><table><tbody>${C.slice(0,150).map(c=>`<tr><td>${esc(c.t)}</td><td style="text-align:right">${mr(c.n)}</td></tr>`).join("")}</tbody></table></div></details>
   ${L.map(r=>`<div style="border-top:1px solid var(--p);padding:8px 0"><b>${esc(r.v||"—")}</b> <span style="color:var(--mute)">ता. ${esc(r.ta)}, जि. ${esc(r.ji)}</span><br>${esc(r.nm)}${r.mob?` · <a href="tel:+91${esc(r.mob)}">${esc(mr(r.mob))}</a>`:""} · ${mr(rpD(r.a))} · ${mr(r.n)} ओळी<br><small style="overflow-wrap:anywhere">📄 ${esc(r.f||"")}</small><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">${pxBtn(`data-pxv="${esc(r.id)}"`,pxO===r.id?"बंद करा":"👁 पहा","g")}${pxBtn(`data-pxd="${esc(r.id)}"`,"⬇️ एक्सेल")}${pxBtn(`data-pxx="${esc(r.id)}"`,"काढा")}</div>${pxO===r.id?pxTab(r.id):""}</div>`).join("")||`<p>सापडले नाही.</p>`}
   ${pxBtn('id="pxR"',"🔄 ताजा करा")}<div class="err" id="pxErr" role="alert"></div>`};
 const pxHTML=()=>pxOn()?`<details id="pxF" class="card" style="margin:6px 0;border:2px solid #d97706" ${window._pxOpen?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:18px">📂 तलाठ्यांच्या पंचनामा शीट<span id="pxN"></span></summary><div id="pxB" style="margin-top:10px"></div></details>`:"";
 const pxGet=async id=>PXD[id]||(PXD[id]=await pxUnzip(await FB.pxGet(id)));
 const pxPaint=()=>{const f=document.getElementById("pxF");if(!f)return;const b=f.querySelector("#pxB"),op=b.querySelector("details"),was=op&&op.open;b.innerHTML=pxIn();if(was&&b.querySelector("details"))b.querySelector("details").open=true;f.querySelector("#pxN").innerHTML=PX&&PX.length?` <span style="background:#d97706;color:#fff;border-radius:12px;padding:1px 10px;font-size:15px;white-space:nowrap">${mr(PX.length)} शीट</span>`:"";
  const R=b.querySelector("#pxR"),Q=b.querySelector("#pxQ"),E=m=>{const e=b.querySelector("#pxErr");if(e)e.textContent=m};if(R)R.onclick=pxLoad;if(Q)Q.oninput=()=>{pxQ=Q.value;const c=Q.selectionStart;pxPaint();const n=document.getElementById("pxQ");n.focus();try{n.setSelectionRange(c,c)}catch(e){}};
  b.querySelectorAll("[data-pxv]").forEach(x=>x.onclick=async()=>{const id=x.dataset.pxv;if(pxO===id){pxO="";return pxPaint()}pxO=id;pxPaint();try{await pxGet(id);if(pxO===id)pxPaint()}catch(e){pxO="";pxPaint();const z=document.getElementById("pxErr");if(z)z.textContent="शीट उघडता आली नाही. पुन्हा दाबा."}});
  b.querySelectorAll("[data-pxd]").forEach(x=>x.onclick=async()=>{x.disabled=true;try{const id=x.dataset.pxd,r=PX.find(y=>y.id===id),S=await pxGet(id);await loadXLSX();const w=XLSX.utils.book_new(),U=new Set();S.forEach(([n,R],i)=>{let k=String(n).replace(/[\[\]:*?\/\\]/g," ").trim().slice(0,28)||"Sheet"+(i+1);while(U.has(k))k=k.slice(0,26)+"_"+i;U.add(k);XLSX.utils.book_append_sheet(w,XLSX.utils.aoa_to_sheet(R),k)});
   await saveFile(new Blob([XLSX.write(w,{type:"array",bookType:"xlsx"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),`Panchnama_Sheet_${id.split("_").slice(1).join("_")||"gav"}.xlsx`)}catch(e){console.warn(e);E("एक्सेल बनवता आली नाही. इंटरनेट तपासून पुन्हा दाबा.")}x.disabled=false});
  b.querySelectorAll("[data-pxx]").forEach(x=>x.onclick=async()=>{const id=x.dataset.pxx,r=PX.find(y=>y.id===id);if(!confirm(`${r.v||"या गावाची"} पंचनामा शीट सर्व्हरवरून कायमची काढायची?`))return;try{await FB.pxDel(id);PX=PX.filter(y=>y.id!==id);delete PXD[id];pxPaint()}catch(e){E(fbErr(e&&e.code||"net"))}});
  f.ontoggle=e=>{if(e.target!==f)return;window._pxOpen=f.open;if(f.open&&!PX&&!pxE)pxLoad()}};
 const apPaint=()=>{nvPaint();apBadge();const x=document.getElementById("apB");if(!x)return;apKeep();const op=x.querySelector("details");const was=op&&op.open;x.innerHTML=apIn();const mf=document.getElementById("apF");if(window.mtMaShow&&AP&&mf&&mf.open)mtMaShow();if(was){const d2=x.querySelector("details");if(d2)d2.open=true}
  okQB(x,"ap");const by=id=>AP.find(z=>z.id===id);if(window.mrIME)x.querySelectorAll("[data-apv]").forEach(i=>{const y=by(i.dataset.apv);mrIME(i);i._pa=i.parentElement;mrPick(i,y&&y._w||[],1)});
  x.querySelectorAll("[data-ape]").forEach(b=>b.onclick=()=>{const y=by(b.dataset.ape);if(y){y._ed=1;y._mr=y.nm||"";apPaint();const i=x.querySelector(`[data-apv="${y.id}"]`);if(i)i.focus()}});
  x.querySelectorAll("[data-aps]").forEach(b=>b.onclick=async()=>{const y=by(b.dataset.aps),i=x.querySelector(`[data-apv="${b.dataset.aps}"]`);if(!y||!i)return;if(window.mrInto)await mrInto(i);y._mr=i.value;b.disabled=true;try{await apSave(y);apPaint()}catch(e){b.disabled=false;alert(fbErr(e&&e.code||"net"))}});
  {const b=x.querySelector("[data-apall]");if(b)b.onclick=async()=>{apKeep();const L=AP.filter(z=>z.role==="talathi"&&apLat(z)&&z._mr&&!/[A-Za-z]/.test(z._mr));if(!L.length)return alert("मराठी पर्याय अजून तयार नाहीत — इंटरनेट तपासून थोड्या वेळाने पुन्हा दाबा.");if(!confirm(`${L.length} नावे मराठीत जतन करायची?\n\n${L.slice(0,20).map(z=>z.nm+" → "+z._mr).join("\n")}`))return;b.disabled=true;let bad=0;for(const y of L){try{await apSave(y)}catch(e){bad++}}apPaint();if(bad)alert(`${bad} नावे जतन झाली नाहीत — पुन्हा प्रयत्न करा.`)}}
  x.querySelectorAll("[data-apr]").forEach(b=>b.onclick=()=>{apErr="";apLoad()});
  const set=async(b,o,q)=>{const id=b.dataset.apy||b.dataset.apn;b.disabled=true;if(o&&window.mtBothQ)q+=await mtBothQ(AP.find(z=>z.id===id));if(!confirm(q)){b.disabled=false;return}try{await FB.staffOk(id,o);const y=AP.find(z=>z.id===id);if(y){y.ok=o;if(o)y.rj=null}const w=o&&y&&window.mtBoth?await mtBoth(y):"";tlSync(AP);apPaint();if(w)alert(w)}catch(e){b.disabled=false;alert(fbErr(e&&e.code||"net"))}};
  x.querySelectorAll("[data-apy]").forEach(b=>b.onclick=()=>{const y=AP.find(z=>z.id===b.dataset.apy);if(y)set(b,apOkO(y.ts),`${y.nm||y.mob} (${y.mob}) यांना ता. ${y.ts.ta}, जि. ${y.ts.ji} साठी मंजुरी द्यायची?\nत्यांना या तालुक्यातील अर्ज व आधार कागदपत्रे दिसतील. फोन करून ओळख पटवली आहे याची खात्री करा.`)});
  {const j=x.querySelector("#apJ");if(j)j.ontoggle=()=>{window._apJ=j.open}}
  x.querySelectorAll("[data-aprj]").forEach(b=>b.onclick=async()=>{const[k,id]=b.dataset.aprj.split("|"),y=by(id);if(!y)return;const n=y.nm||y.mob||"";let w="";if(k==="d"){if(!rjDelQ(n))return}else if((w=rjAsk(k,n))===null)return;
   b.disabled=true;try{if(k==="d"){await FB.staffDel(id);AP=AP.filter(z=>z!==y)}else{const o={k,w,at:Date.now()};await FB.staffRj(id,o);y.rj=o;y.ok=null;window._apJ=true}tlSync(AP);apPaint()}catch(e){b.disabled=false;alert(fbErr(e&&e.code||"net"))}});
  x.querySelectorAll("[data-apz]").forEach(b=>b.onclick=()=>{AP.forEach(z=>delete z._sd);const y=by(b.dataset.apz);["apFn","apFs"].forEach(k=>{const e=document.getElementById(k);if(e)e.remove()});if(y){y._sd={...apBase(y),o:apOk(y)?1:0};apPaint()}});
  x.querySelectorAll("[data-apx]").forEach(b=>b.onclick=()=>{const y=by(b.dataset.apx);if(y)delete y._sd;window._dirty=0;apPaint()});
  x.querySelectorAll("[data-apgo]").forEach(b=>{const y=by(b.dataset.apgo),E=x.querySelector("#apSE"),N=x.querySelector("#apFn"),S=x.querySelector("#apFs"),c=y&&y._sd;if(!c)return;if(!c.o)sjMount(x.querySelector("#apSL"),c,"apS");revBind(S);if(N&&window.mrIME){mrIME(N);mrPick(N)}
   b.onclick=async()=>{E.textContent="";const v=S?revN(S.value):"";if(c.o&&!v)return E.textContent=REVE;if(N&&window.mrInto)await mrInto(N);const nm=N?norm(N.value):"",m=N&&!okNm(nm)?"पूर्ण नाव लिहा.":c.o?"":sjBad(c);if(m)return E.textContent=m;
    b.disabled=true;try{if(v){const w=await apSvBad(y,v);if(w){b.disabled=false;return E.textContent=w}}
     const t=c.o?null:{saja:c.saja||c.vils[0],ta:c.ta,ji:c.ji,vils:c.vils.slice()};
     if(t&&!confirm(`${nm||y.nm||y.mob} (${y.mob})\n\n${S?`सेवार्थ ID : ${v||"बाकी (नंतर भरता येईल)"}\n`:""}सजा : ${t.saja}\nगावे : ${t.vils.join(", ")}\nता. ${t.ta}, जि. ${t.ji}\n\nही माहिती जतन करून मंजुरी द्यायची? त्यांना या तालुक्यातील अर्ज व आधार कागदपत्रे दिसतील. फोन करून ओळख पटवली आहे याची खात्री करा.`)){b.disabled=false;return}
     const o=t&&apOkO(t),u={...(nm?{nm}:{}),...(v?{sv:v}:{}),...(t?{ts:t,ok:o,rj:null}:{})},r=await FB.staffFill(y.id,u,y.ts||null);delete y._sd;window._dirty=0;
     if(r.own){y.ts=r.own;y.ok=r.ok;apPaint();alert(`${y.nm||y.mob} यांनी स्वतःच सजा निवडला आहे : ${r.own.saja}, ता. ${r.own.ta}. तो तपासून “मंजूर करा” दाबा.`)}else{Object.assign(y,u);apPaint();if(t){sjFix(t);tlSync(AP);const w=window.mtBoth?await mtBoth(y,1):"";alert(`✓ ${y.nm||y.mob} यांना मंजुरी दिली.${w?"\n\n"+w:" संघटनेतही मंजुरी झाली."}`)}}}catch(e){b.disabled=false;E.textContent=fbErr(e&&e.code||"net")}}});
  x.querySelectorAll("[data-apn]").forEach(b=>b.onclick=()=>{const y=AP.find(z=>z.id===b.dataset.apn);if(y)set(b,null,`${y.nm||y.mob} यांची मंजुरी रद्द करायची? त्यांना अर्ज दिसणे बंद होईल.`)})};
 const apLoad=async()=>{if(apBusy||!window.FB||!FB.staffAll)return;apBusy=1;apAt=Date.now();AP=null;apPaint();try{AP=await FB.staffAll();apErr="";tlSync(AP);setTimeout(apSug,50);if(location.hash==="#master"&&window.tbSeenStaff)tbSeenStaff()}catch(e){apErr=fbErr(e&&e.code||"net")}apBusy=0;apPaint();const f=document.getElementById("apF");if(f&&!f.open&&apNew&&apCnt()){f.open=true;f.scrollIntoView({block:"start"})}apNew=0};
 /* घंटेतील सूचनेपुढे आत्ताची स्थिती दाखवण्यासाठी */
 window.apStat=async()=>{const L=AP||await FB.staffAll();return id=>{const x=L.find(z=>z.id===id);return!x?"":apOk(x)?"ok":apReg(x)?"wait":"none"}};
 const apBind=()=>{const f=document.getElementById("apF");if(!f)return;f.addEventListener("toggle",()=>{window._apOpen=f.open;if(f.open&&!AP&&!apErr)apLoad();else if(f.open&&AP&&window.mtMaShow)mtMaShow()});apPaint();rpPaint();pxPaint();if(!AP&&!apErr&&location.hash==="#master")apLoad()};
 /* मंजुरीची सूचना आली किंवा मास्टर पान पुन्हा उघडले : यादी ताजी */
 window.apFresh=now=>{if(!pushMst())return;if(now)apNew=1;if(now||Date.now()-apAt>60000){apErr="";if(document.getElementById("apF")&&location.hash==="#master")apLoad();else AP=null}};
 addEventListener("hashchange",()=>{if(location.hash==="#master")setTimeout(()=>{const n=!AP;apFresh(0);if(n&&!apBusy&&document.getElementById("apF"))apLoad()},200)});
 /* ===== 📚 सर्व गावांच्या शेतकरी याद्या एकदम अपलोड (फक्त मास्टर) =====
    ZIP, अनेक एक्सेल किंवा एकत्रित एक्सेल (गावाच्या कॉलमसह). गाव LGD कोड / इंग्रजी नाव / मराठी नावावरून ओळखले जाते.
    ज्या गावाची यादी तलाठ्यांनी आधीच टाकली आहे ती कधीही बदलली जात नाही. */
 const MU={ji:BUILT_LOC.ji,ta:BUILT_LOC.ta,G:null,msg:"",err:[],busy:0,stop:0,open:false};
 const muTick=()=>new Promise(r=>setTimeout(r,0));
 const muSay=t=>{MU.msg=t;const e=document.getElementById("muM");if(e)e.innerHTML=t};
 function muTable(){if(!MU.G)return"";const L=MU.G,todo=L.filter(x=>x.st==="new"||x.st==="err").length,T={new:"⏺ अपलोड करायची",keep:"🔒 तलाठींची यादी आधीच आहे — तशीच ठेवली",done:"✓ अपलोड झाली",run:"⏳ चालू आहे…",err:"✗ झाली नाही"};
  return `<p style="margin:10px 0 6px;font-weight:700">एकूण गावे : ${mr(L.length)} · अपलोड करायची : ${mr(todo)} · आधीपासून आहेत : ${mr(L.filter(x=>x.st==="keep"||x.st==="done").length)}</p>
   ${MU.busy?`<button type="button" class="btn o" id="muStop">थांबवा</button>`:todo?`<button type="button" class="btn g" id="muGo">${mr(todo)} गावांच्या याद्या अपलोड करा</button>`:""}
   <div class="scroll" style="max-height:340px;overflow:auto;margin-top:8px"><table><thead><tr><th>गाव</th><th>नोंदी</th><th>स्थिती</th></tr></thead><tbody>${L.map((x,i)=>`<tr><td>${esc(x.v)}</td><td>${mr(x.R.length)}</td><td data-mu="${i}">${T[x.st]}${x.e?` — ${esc(x.e)}`:""}</td></tr>`).join("")}</tbody></table></div>`}
 function muIn(){return `<p style="font-size:15px;margin:8px 0">पोर्टलवरील गावनिहाय एक्सेल फाईलींची <b>ZIP</b>, एकाच वेळी अनेक <b>एक्सेल</b>, किंवा सर्व गावांची <b>एकत्रित एक्सेल</b> (गाव, शेतकऱ्याचे नाव, फार्मर आयडी, सर्व्हे नं., क्षेत्र) निवडा.</p>
   <p class="note" style="font-size:14px">ज्या गावाची यादी तलाठींनी आधीच टाकली आहे ती बदलली जात नाही. येथून टाकलेली यादी त्या गावाचे मंजूर तलाठी नंतर स्वतःच्या यादीने बदलू शकतात.</p>
   ${locRow("muD","muT",MU.ji,MU.ta,{own:1,dis:MU.busy})}
   <label for="muF">फाईल निवडा (ZIP / एक्सेल)</label><input type="file" id="muF" accept=".zip,.xlsx,.xls" multiple ${MU.busy?"disabled":""}>
   <div id="muM" style="margin-top:8px;font-size:15px">${MU.msg}</div>
   ${MU.err.length?`<div class="err" style="margin-top:6px">${MU.err.map(esc).join("<br>")}</div>`:""}${muTable()}`}
 const muHTML=()=>`<details class="card" id="muC" ${MU.open?"open":""} style="margin:14px 0 0"><summary style="cursor:pointer;font-size:18px;font-weight:800">📚 सर्व गावांच्या शेतकरी याद्या अपलोड करा</summary><div id="muB">${muIn()}</div></details>`;
 const muPaint=()=>{const b=document.getElementById("muB");if(b){b.innerHTML=muIn();muBind()}};
 async function muRead(files){MU.err=[];MU.G=null;MU.busy=1;MU.msg="⏳ तयारी चालू आहे…";muPaint();
  try{await loadXLSX();const LG=await lgdVils(MU.ji,MU.ta);if(!LG.length)throw"गावांची यादी आली नाही — जिल्हा / तालुका व इंटरनेट तपासा.";
   const key=x=>norm(x).toLowerCase(),byC=new Map(LG.map(g=>[String(g.code),g])),byN=new Map();LG.forEach(g=>{if(g.en)byN.set(key(g.en),g);byN.set(key(g.mr),g)});
   const Q=[];for(const f of files){const u=new Uint8Array(await f.arrayBuffer());
    if(/\.zip$/i.test(f.name)){const z=XLSX.CFB.read(u,{type:"array"});z.FullPaths.forEach((p,i)=>{if(/\.xlsx?$/i.test(p)&&!/__MACOSX|\/~\$/.test(p))Q.push([p.split("/").pop(),new Uint8Array(z.FileIndex[i].content)])})}else Q.push([f.name,u])}
   if(!Q.length)throw"फाईलमध्ये एक्सेल सापडली नाही.";
   const M=new Map(),bad=new Map();let i=0;
   for(const[nm,u]of Q){i++;muSay(`⏳ फाईल वाचत आहे : ${mr(i)} / ${mr(Q.length)}`);await muTick();
    try{const wb=XLSX.read(u,{type:"array"});let hit=0;const F=new Map();
     for(const sn of wb.SheetNames){const rows=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:false,defval:""});if(!rows.length)continue;
      const h=rows[0].map(c=>key(c)),iv=h.findIndex(c=>/^(village|village name|गाव|गावाचे नाव)$/.test(c)),il=h.findIndex(c=>/lgd/.test(c));if(iv<0&&il<0)continue;hit=1;
      const g=new Map();rows.slice(1).forEach(r=>{const c=il>=0?norm(r[il]):"",n=iv>=0?norm(r[iv]):"",V=byC.get(c)||(!c&&byN.get(key(n)));if(!V){if(n||c)bad.set(n||c,(bad.get(n||c)||0)+1);return}let a=g.get(V);if(!a)g.set(V,a=[rows[0]]);a.push(r)});
      g.forEach((a,V)=>{const R=parseSheet4(a,V.mr||V.en);if(R.length)F.set(V,(F.get(V)||[]).concat(R))})}
     if(!hit)MU.err.push(`${nm} : या फाईलमध्ये गावाचा कॉलम नाही, त्यामुळे शेतकरी कोणत्या गावाचा ते कळत नाही.`);
     F.forEach((R,V)=>{const o=M.get(V);if(!o)M.set(V,R);else if(JSON.stringify(o)!==JSON.stringify(R))MU.err.push(`${V.mr} : दोन फाईलींमध्ये वेगळी माहिती — पहिली घेतली, “${nm}” सोडली.`)})}
    catch(e){console.error(nm,e);MU.err.push(`${nm} : फाईल वाचता आली नाही.`)}}
   bad.forEach((n,k)=>MU.err.push(`“${k}” हे गाव ता. ${MU.ta} च्या यादीत सापडले नाही (${mr(n)} नोंदी सोडल्या).`));
   const L=await FB.vdList(norm(MU.ji),norm(MU.ta)),me=FB.user&&FB.user.uid,fm=new Map(fvMerge(L.filter(x=>x.n),LG).filter(x=>x.id).map(x=>[String(x.code),x]));
   MU.G=[...M].map(([V,R])=>{const o=fm.get(String(V.code)),v=o?o.vil:V.mr||V.en;return{v,R,st:!o?"new":!(o.src==="m"&&o.by===me)?"keep":(o.n===R.length&&typeof o.sk==="string")?"done":"new"}}).sort((a,b)=>a.v.localeCompare(b.v,"mr"));
   if(!MU.G.length)MU.G=null;
   MU.msg=MU.G?"✓ फाईल वाचून झाली. खालील यादी तपासा व अपलोड करा.":""}
  catch(e){console.error(e);MU.msg="";MU.err.push(typeof e==="string"?e:"फाईल वाचता आली नाही — "+fbErr(e&&e.code||"net"))}
  MU.busy=0;muPaint()}
 async function muRun(){const T=MU.G.filter(x=>x.st==="new"||x.st==="err");MU.busy=1;MU.stop=0;let n=0,f=0;const t0=Date.now();muPaint();
  for(const x of T){if(MU.stop)break;x.st="run";x.e="";const c=document.querySelector(`[data-mu="${MU.G.indexOf(x)}"]`);if(c)c.textContent="⏳ चालू आहे…";
   muSay(`⏳ ${mr(n+f+1)} / ${mr(T.length)} : <b>${esc(x.v)}</b> अपलोड होत आहे… हे पान बंद करू नका.`);
   try{const r=await FB.vdSave(norm(MU.ji),norm(MU.ta),norm(x.v),vdPack(x.R),{src:"m"});if(!r.vq)throw{code:"permission-denied"};x.st="done";n++}catch(e){x.st="err";f++;x.e=e&&e.code==="permission-denied"?"सर्व्हरने परवानगी नाकारली (Firebase Rules आवृत्ती १७ लावा)":fbErr(e&&e.code||"net")}
   const c2=document.querySelector(`[data-mu="${MU.G.indexOf(x)}"]`);if(c2)c2.textContent=x.st==="done"?"✓ अपलोड झाली":"✗ झाली नाही — "+x.e;
   if(f>=3&&!n)break}
  VD.lists={};MU.busy=0;MU.msg=`<div class="${f?"err":"ok"}">✓ ${mr(n)} गावांच्या याद्या अपलोड झाल्या.${f?` ${mr(f)} झाल्या नाहीत — पुन्हा बटण दाबा.`:""}${MU.stop?" मध्येच थांबवले — पुन्हा बटण दाबल्यास उरलेली गावे अपलोड होतील.":""}</div>`;muPaint()}
 function muBind(){const $=i=>document.getElementById(i),c=$("muC");if(c)c.ontoggle=()=>{MU.open=c.open};
  if($("muD"))$("muD").onchange=e=>{MU.ji=e.target.value;MU.ta="";MU.G=null;MU.msg="";MU.err=[];muPaint()};if($("muT"))$("muT").onchange=e=>{MU.ta=e.target.value;MU.G=null;MU.msg="";MU.err=[];muPaint()};
  if($("muF"))$("muF").onchange=e=>{const f=[...e.target.files];if(!f.length)return;if(!MU.ji||!MU.ta){MU.err=["आधी जिल्हा व तालुका निवडा."];return muPaint()}muRead(f)};
  if($("muGo"))$("muGo").onclick=()=>{if(confirm(`${MU.G.filter(x=>x.st==="new"||x.st==="err").length} गावांच्या याद्या अपलोड करायच्या? यास काही मिनिटे लागतील.`))muRun()};if($("muStop"))$("muStop").onclick=()=>{MU.stop=1;muSay("थांबवत आहे…")}}
 addEventListener("beforeunload",e=>{if(MU.busy&&MU.G)e.preventDefault()});
 window.mstRender=()=>{const b=document.getElementById("mstBox");if(!b)return;const reg=getM();
  if(!sess.mst&&FBU&&FBU.kind==="staff"&&FBU.role==="master"){window._fbSync=1;sess.mst=FBU.mob;window._fbSync=0}
  if(!sess.mst){b.innerHTML=`<div class="card"><p style="margin:0 0 8px;color:var(--mute)">मास्टर लॉगिनमधून तलाठी व शेतकरी — सर्व लॉगिन, सर्व फोल्डर व सर्व माहिती एकाच ठिकाणी पाहता येते.</p>
    ${fbGateHTML("mst","मास्टर")}</div>`;
   fbGateBind("mst",r=>{if(r.role==="master")sess.mst=r.mob;mstRender()});return}
  const me=sess.mst;{const ab=document.getElementById("admBox");if(ab)ab.innerHTML=""}
  b.innerHTML=`<div class="who"><span>लॉग इन : मास्टर — ${esc(me)}</span><button class="btn o sm" id="mstOut">लॉग आउट</button></div><a class="btn o" href="#suvidha" style="width:100%;justify-content:center;margin:0 0 10px">📁 पुस्तके व शासन निर्णय : फोल्डर व PDF जोडा</a><div style="display:flex;gap:8px;margin:0 0 10px"><a class="btn o" href="#sahitya" style="flex:1;justify-content:center;margin:0">✍️ आमचे साहित्य</a><a class="btn o" href="#bhakti" style="flex:1;justify-content:center;margin:0">🪔 भक्तिसागर</a></div>
   ${window.subFoldHTML?subFoldHTML():""}
   <p class="note" style="font-size:14px">“अर्ज + कागदपत्रे PDF” मध्ये अर्ज, स्वयंघोषणापत्र, तलाठींचा प्रमाणित उत्पन्न अहवाल व शेतकऱ्याने अपलोड केलेली सर्व कागदपत्रे एकाच PDF मध्ये येतात.</p>
   ${apHTML()}
   ${vuMstHTML()}
   ${nvHTML()}
   ${rpHTML()}${pxHTML()}
   ${muHTML()}
   ${window.pnVilHTML?pnVilHTML():""}
   ${window.bzMasterHTML?bzMasterHTML():""}
   ${window.mtMasterHTML?mtMasterHTML():""}
   <h3 style="margin:14px 0 8px">📊 एकूण माहिती (या उपकरणावर)</h3>
   <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">
    ${tile("🌾","शेतकरी यादीतील नोंदी",typeof master!=="undefined"?master.length:0)}
    ${tile("📄","तलाठी उत्पन्न दाखला अर्ज",typeof apps!=="undefined"?apps.length:0)}
    ${tile("🏛️","तहसीलदार दाखला अर्ज",cnt("tb-tahsil-sub-v1"))}
    ${tile("📝","पंचनामे नोंदी",cnt("tb-panchname-v1"))}
    ${tile("🗂️","सजा (ॲडमिन यादी)",typeof SM!=="undefined"?SM.length:0)}
    ${tile("👤","नोंदलेले तलाठी (सजा)",typeof TS!=="undefined"?Object.keys(TS).length:0)}
   </div>
   <h3 style="margin:18px 0 8px">🔑 सर्व लॉगिन</h3>
   <div class="card" style="margin:0"><div class="scroll"><table><thead><tr><th>लॉगिन</th><th>सध्याची स्थिती</th><th>उघडा</th></tr></thead><tbody>
    <tr><td>🗂️ सजा, गावे व पंचनामे</td><td>${st(sess.admin)}</td><td><button class="btn g sm" data-go="admin">पॅनल उघडा</button></td></tr>
    <tr><td>🔐 तलाठी</td><td>${st(sess.talathi)}</td><td><button class="btn g sm" data-go="talathi">तलाठी पॅनल उघडा</button></td></tr>
    <tr><td>🌾 शेतकरी (उत्पन्न दाखला)</td><td>${st(sess.farmer)}</td><td><button class="btn g sm" data-go="farmer">शेतकरी पान उघडा</button></td></tr>
   </tbody></table></div>
   <p class="note" style="font-size:14px;margin:10px 0 0">“पॅनल उघडा” दाबल्यावर ते पॅनल मास्टर नंबरने (${esc(me)}) आपोआप लॉग इन होऊन उघडेल — वेगळा नंबर टाकावा लागत नाही.</p>
   <button class="btn o" id="mstAll" style="margin-top:10px">सर्व लॉगिन बंद करा (ॲडमिन, तलाठी, शेतकरी)</button></div>
   ${!/[?&]pw=1\b/.test(location.search)?"":`<details class="card" id="mpF" open style="margin:16px 0 0;border:2px solid var(--p)"><summary style="cursor:pointer;font-weight:800;font-size:18px">🔑 पासवर्ड बदला</summary>
    <form id="mpG" novalidate style="margin-top:8px"><input type="text" autocomplete="username" value="${esc(me)}" readonly tabindex="-1" aria-hidden="true" style="position:absolute;width:1px;height:1px;opacity:0;padding:0;border:0;pointer-events:none">
    <label for="mpO">सध्याचा पासवर्ड</label><input id="mpO" type="password" autocomplete="current-password">
    <label for="mpN">नवीन पासवर्ड <small>(किमान १२ अक्षरे ; अक्षरे व अंक दोन्ही)</small></label><input id="mpN" type="password" autocomplete="new-password">
    <label for="mpR">नवीन पासवर्ड पुन्हा टाका</label><input id="mpR" type="password" autocomplete="new-password">
    <div class="pinC"><label><input type="checkbox" id="mpV"> पासवर्ड दाखवा</label></div>
    <div class="err" id="mpE" role="alert"></div><button class="btn g" id="mpB" style="margin-top:4px">पासवर्ड बदला</button><div class="ok" id="mpK" role="status" hidden style="margin-top:8px"></div></form></details>`}
   <details class="card" style="margin:16px 0 0"><summary style="cursor:pointer;font-weight:700">⚙️ मास्टर नंबर बदला</summary>
    <label for="mstN">नवीन मास्टर मोबाईल नंबर</label><input id="mstN" type="tel" inputmode="numeric" maxlength="20"><div class="err" id="mstNE"></div>
    <button class="btn g" id="mstNB" style="margin-top:8px">नंबर बदला</button></details>`;
  vuMstBind();document.getElementById("mstOut").onclick=()=>{sess.mst=null;mstRender()};apBind();muBind();if(window.bindSubFold)bindSubFold();if(window.bindPnVil)bindPnVil();if(window.bindBzMaster)bindBzMaster();if(window.bindMtMaster)bindMtMaster();
  b.querySelectorAll("[data-go]").forEach(x=>x.onclick=()=>{const g=x.dataset.go;
   if(g==="admin"){if(!sess.admin)sess.admin=me;location.hash="admin"}
   else if(g==="talathi"){if(!sess.talathi)sess.talathi=me;location.hash="talathi"}
   else{role="farmer";location.hash="income"}});
  document.getElementById("mstAll").onclick=()=>{if(!confirm("ॲडमिन, तलाठी व शेतकरी — सर्व लॉगिन बंद करायचे? (मास्टर लॉगिन चालू राहील)"))return;sess.admin=null;sess.talathi=null;sess.farmer=null;mstRender()};
  /* पासवर्ड बदलण्याचा भाग : फक्त /?pw=1#master या पत्त्यावर, मास्टर लॉग इन केल्यावर. एरवी पानावर दिसत नाही */
  if(document.getElementById("mpF")){const q=i=>document.getElementById("mp"+i),E=q("E"),K=q("K"),B=q("B");q("V").onchange=()=>["O","N","R"].forEach(i=>q(i).type=q("V").checked?"text":"password");
   q("G").onsubmit=async e=>{e.preventDefault();if(B.disabled)return;K.hidden=true;const o=q("O").value,n=q("N").value;
    const bad=!o?"सध्याचा पासवर्ड टाका.":n.length<12?"नवीन पासवर्ड किमान १२ अक्षरांचा ठेवा.":!/\d|[०-९]/.test(n)||!/[^\d०-९\s]/.test(n)?"नवीन पासवर्डमध्ये अक्षरे व अंक दोन्ही हवेत.":n.includes(me)?"पासवर्डमध्ये मोबाईल नंबर वापरू नका.":n===o?"नवीन पासवर्ड जुन्यापेक्षा वेगळा ठेवा.":n!==q("R").value?"दोन्ही नवीन पासवर्ड सारखे नाहीत.":"";
    E.textContent=bad;if(bad)return;if(!FBU||FBU.role!=="master"||FBU.mob!==me||!window.FB||!FB.chPw)return E.textContent="मास्टर लॉग इन पुन्हा करून प्रयत्न करा.";
    B.disabled=true;B.textContent="थांबा…";const r=await FB.chPw(o,n).catch(x=>({err:x&&x.code||"net"}));B.disabled=false;B.textContent="पासवर्ड बदला";
    if(r.err)return E.textContent=r.err==="old"?"सध्याचा पासवर्ड चुकीचा आहे.":r.err==="auth/too-many-requests"?"खूप वेळा प्रयत्न झाले. थोड्या वेळाने पुन्हा करा.":fbErr(r.err);
    /* या उपकरणावर सेव्ह असलेला जुना पासवर्ड काढणे */try{localStorage.setItem(SVT,JSON.stringify(svAll(SVT).filter(x=>x[0]!==me)))}catch(x){}
    ["O","N","R"].forEach(i=>q(i).value="");K.hidden=false;K.textContent="✅ पासवर्ड बदलला. पुढच्या वेळी नवीन पासवर्डने लॉग इन करा."};setTimeout(()=>{const f=q("F");if(f&&!window._mpS){window._mpS=1;f.scrollIntoView({block:"center"})}},400)}
  document.getElementById("mstNB").onclick=()=>{const n=en(document.getElementById("mstN").value),E=document.getElementById("mstNE");
   if(!okMob(n))return E.textContent="कृपया योग्य १० अंकी मोबाईल नंबर टाका.";
   if(!confirm(`मास्टर नंबर ${n} करायचा? यापुढे फक्त याच नंबरने मास्टर लॉगिन उघडेल.`))return;setM(n);sess.mst=n;mstRender()}}}
/* ===== “मागे जा” बटण — प्रत्येक पानावर वरच्या उजव्या कोपऱ्यात ===== */
const HST=[];let backing=false;
window.goBack=()=>{const p=HST[HST.length-1]||"home";
 const inner={chat:()=>window.ctBack&&ctBack(),bazar:()=>window.bzBackStep&&bzBackStep(),
  admin:()=>{if(window._admView){window._admView="";admRender();return true}},
  mitalathi:()=>window.mtBackStep&&mtBackStep(),
  talathi:()=>{if(window._hubView){window._hubView="";talHub();return true}},
  income:()=>{if(typeof view!=="undefined"&&view){view=null;render();return true}}}[p];
 if(inner&&inner()){scrollTo(0,0);return}
 HST.pop();const prev=HST[HST.length-1]||"home";backing=true;if(location.hash==="#"+prev)route();else location.hash=prev};
/* मुख्य पानावरील "तलाठी लॉगिन" शॉर्टकट → थेट तलाठी लॉग इन ; बाकी सर्व "अर्ज करा" लिंक → शेतकरी अर्ज */
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest(':is(#p-home,#p-login) a[href="#income"]');if(a)window._tlGo=a.hasAttribute("data-tl")?1:0},true);
/* कलम ८५ : पान उघडल्यावरच त्याचा प्रोग्राम आणणे */
/* K85V : व्हेरिफाईड युजर व तलाठी यांचा संपूर्ण फॉर्मॅट. 0 = कुलूप (“८ जानेवारीपासून उपलब्ध होईल”), 1 = सुरू */
window.k85X={on:K85V,esc,mr,en,norm,loadLib,saveFile,waSend,fbGateHTML,fbGateBind,tPend,fbu:()=>FBU};
function k85Open(){if(window.k85Render)return k85Render();const b=document.getElementById("k85Box");if(b&&!b.children.length)b.textContent="⏳";loadLib("kalam85.js?v=3").catch(()=>{tbRef("net");if(b)b.innerHTML=`<div class="card">इंटरनेट तपासा व रिफ्रेश करा.</div>`})}
/* तलाठी दैनंदिनी व आवक-जावक : पान उघडल्यावरच त्याचा प्रोग्राम आणणे */
window.dnX={esc,mr,en,norm,loadLib,saveFile,waSend,locRow,ts:()=>myTS(),who:()=>String(sess.talathi||"")};
/* तलाठी चॅट */
window.ctX={esc,mr,en,xl:()=>loadXLSX(),tPend,wait:()=>tsWait(),fbu:()=>FBU};
/* चॅटमधील न वाचलेल्या संदेशांचा आकडा (मुख्य पानावरील "चॅट" बटण व चॅटमधील प्रत्येक खिडकी). मोजलेला आकडा फोनमध्ये जतन राहतो,
   म्हणून प्रत्येक संदेश एकदाच मोजला जातो व पुढच्या वेळी सर्व्हरवरून फक्त नवीन संदेश येतात. ९९ नंतर "९९+" */
window.ctN=(()=>{let W="",G=0,Z={},mem=null,tw=0;const LG=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},id=()=>FBU?FBU.uid||"":"",rk=()=>"tb-ct-v1|"+id(),nk=()=>"tb-ct-n|"+id(),rd=k=>((LG(rk())||{}).r||{})[k]||0;
 const num=k=>{const z=Z[k];if(!z)return 0;const r=rd(k),me=id(),H=(LG(rk())||{}).h||[];let n=z.bt>r?z.b:0;z.S.forEach(x=>{if(x.t>r&&x.u!==me&&!H.includes(x.u))n++});return n};
 const txt=n=>n>99?mr(99)+"+":mr(n);
 const paint=()=>{let n=0;Object.keys(Z).forEach(k=>n+=num(k));document.querySelectorAll(".ctNb").forEach(e=>{e.hidden=!n;e.textContent=n?txt(n):"";const a=e.closest("a");if(a)a.setAttribute("aria-label","तलाठी संवाद"+(n?`, ${txt(n)} नवीन संदेश`:""))});window.ctNList&&ctNList()};
 const keep=()=>{const o={};Object.keys(Z).forEach(k=>{const z=Z[k];if(z.sv)o[k]={n:num(k),t:z.t}});try{localStorage.setItem(nk(),JSON.stringify({...(LG(nk())||{}),...o}))}catch(e){}};
 const stop=()=>{G++;Object.values(Z).forEach(z=>z.un&&z.un());Z={}};
 const go=(k,g)=>{const p=(LG(nk())||{})[k]||{},z=Z[k]={b:+p.n||0,bt:+p.t||0,t:+p.t||0,S:new Map(),pg:0,sv:0,un:null},from=Math.max(z.t,rd(k))+1;
  const add=L=>L.forEach(x=>{if(x.w)return;z.S.set(x.id,{t:x.t,u:x.u});if(x.t>z.t)z.t=x.t});
  z.un=FB.chNew(k,from,async(L,rm,full,cache)=>{if(g!==G)return;const lo=full&&L.length?L[L.length-1].t:0;rm.forEach(i=>{const o=z.S.get(i);if(o&&o.t>=lo)z.S.delete(i)});
   if(full&&!cache&&!z.pg){z.pg=1;let b=lo;try{for(let i=0;i<3&&num(k)<100;i++){const O=await FB.chNewOld(k,from,b);if(g!==G)return;add(O);if(O.length<30)break;b=O[O.length-1].t}}catch(e){console.warn("ctN",e&&e.code)}}
   add(L);if(!cache)z.sv=1;if(z.sv)keep();paint()},e=>{console.warn("ctN",k,e&&e.code);if(g===G){delete Z[k];paint()}})};
 const run=()=>{if(!window.FB||!FB._ready||!FB.chNew)return;const f=FBU,st=!!(f&&f.kind==="staff"),ms=st&&f.role==="master",ad=st&&["master","admin"].includes(f.role);let ok=ad;
  if(st&&!ad){if(tsWait()){clearTimeout(tw);tw=setTimeout(run,1500);return}ok=!tPend();
   if(!ok){if(!mem||mem.u!==id()){const u=id();mem={u,x:null};if(FB.cmMe)FB.cmMe().then(x=>{if(mem.u===u&&x&&x.m&&!x.b){mem.x=x;run()}}).catch(()=>{})}ok=!!mem.x}}
  const R=ok?["g","q","f","pq",...(ms?["pg","pf","r"]:[])]:["pq","pg","pf"],w=id()+"|"+R.join();if(w===W)return paint();W=w;stop();paint();R.forEach(k=>go(k,G))};
 return{run,num,txt,t:k=>Z[k]?Z[k].t:0,read:()=>{keep();paint()}}})();
function ctOpen(){if(window.ctRender)return ctRender();loadLib("chat.js?v=7").catch(()=>{tbRef("net");const b=document.getElementById("ctBox");if(b)b.innerHTML=`<div class="card">इंटरनेट तपासा व रिफ्रेश करा.</div>`})}
window.svX={esc,mr,fbu:()=>FBU,saveFile};
function svOpen(){const q=document.getElementById("svGr"),Q=q&&q.closest("details");if(Q&&!Q._o){Q._o=1;Q.open=true}/* पहिला फोल्डर (शासन निर्णय) पान उघडल्यावरच उघडतो */if(window.svRender)return svRender();loadLib("suvidha.js?v=7").catch(()=>tbRef("net"))}
function dnOpen(){if(window.dnRender)return dnRender();loadLib("dainandini.js?v=10").catch(()=>{tbRef("net");const b=document.getElementById("dnBox");if(b)b.innerHTML=`<div class="card">इंटरनेट तपासा व रिफ्रेश करा.</div>`})}
function route(){const h=location.hash.slice(1),p=PAGES.includes(h)?h:"home";if(backing)backing=false;else if(HST[HST.length-1]!==p)HST.push(p);if(HST.length>50)HST.shift();{const bb=document.getElementById("backBtn");if(bb)bb.hidden=p==="home"}
 document.querySelectorAll(".page").forEach(s=>s.classList.toggle("on",s.id==="p-"+p));
 document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+p));if(p==="tahsil"||p==="ncl"||p==="rahiwasi")newProc(p);if(p==="panchname"&&window.pnPrep){pnPrep();if(window.pnTalBox)pnTalBox()}if(p==="admin"&&window.admRender)admRender();if(p==="talathi"&&window.talHub)talHub();if(p==="master"&&window.mstRender)mstRender();if(p==="mycerts"&&window.mcRender)mcRender();if(p==="bazar"&&window.bzRender)bzRender();if(["suvidha","sahitya","bhakti"].includes(p))svOpen();if(p==="mitalathi"&&window.mtRender)mtRender();if(p==="mandal"&&window.mdlRender)mdlRender();if(p==="vatap")k85Open();if(p==="dainandini")dnOpen();if(p==="chat")ctOpen();if(p==="contact")document.querySelectorAll('#nav a[href="#about"]').forEach(a=>a.classList.add("on"));if(p==="income"&&window._tlGo!==undefined){const w=window._tlGo;window._tlGo=undefined;if(w&&role!=="talathi"){role="talathi";view=null;otp=null;otpMob=""}else if(!w&&role==="talathi"&&!sess.talathi){role="farmer";view=null;fmode=""}}if(p==="income"&&typeof render==="function")render();scrollTo(0,0);if(p==="panchname"&&window._openPnTal){const o=window._openPnTal;window._openPnTal="";setTimeout(()=>{const tc=document.getElementById("pnTalCard");if(tc&&tc.hidden)document.getElementById("pnTalBtn").click();setTimeout(()=>{const t=o==="fold"?document.getElementById("pnPrevU"):tc;const el=t&&(t.closest(".card")||t);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})},150)},50)}}

/* ===== दुष्काळ मदत 2026-27 : तहसीलची शीट + गावाचा ८-अ + पंचनामा शीट → अंतिम एक्सेल =====
   सर्व काम याच मोबाईल / कॉम्प्युटरमध्ये होते. तलाठ्याने खूण ठेवल्यास फक्त पंचनामा शीटची प्रत (खाजगी अंक लपवून) मास्टर लॉगिनला जाते. */
const DMAD=(()=>{
const D={};[..."कखगघचछजझटठडढतथदधनपफबभमयरलवशषसहळणङञ"].forEach((c,i)=>D[c]="kkggccjjttddttddnpfbbmyrlvssshlnnn"[i]);
const SP=s=>String(s??"").replace(/[\u200c\u200d]/g,"").replace(/\s+/g," ").trim();
const memo=f=>{const M=new Map();return(a,b)=>{const k=b===undefined?a:a+"\u0001"+b;let v=M.get(k);if(v===undefined){v=f(a,b);M.set(k,v)}return v}};
const uniq=a=>[...new Set(a)],dbl=s=>s.replace(/(.)\1+/g,"$1"),r2=x=>Math.round(+x*100+1e-6)/100,/* क्षेत्र नेहमी २ दशांश ; ०.०१ हे. पेक्षा लहान असेल तरच पूर्ण आकडा */R2=x=>r2(x)||+(+x).toFixed(4),R=x=>String(R2(x));
/* दोन शब्दांतील साम्य (Ratcliff–Obershelp) */
function ratio(a,b){if(!a.length&&!b.length)return 1;const J={};for(let j=0;j<b.length;j++)(J[b[j]]=J[b[j]]||[]).push(j);
 let m=0;const Q=[[0,a.length,0,b.length]];while(Q.length){const[al,ah,bl,bh]=Q.pop();let bi=al,bj=bl,bk=0,L={};
  for(let i=al;i<ah;i++){const N={};for(const j of J[a[i]]||[]){if(j<bl)continue;if(j>=bh)break;const k=N[j]=(L[j-1]||0)+1;if(k>bk){bi=i-k+1;bj=j-k+1;bk=k}}L=N}
  if(bk){m+=bk;if(al<bi&&bl<bj)Q.push([al,bi,bl,bj]);if(bi+bk<ah&&bj+bk<bh)Q.push([bi+bk,ah,bj+bk,bh])}}
 return 2*m/(a.length+b.length)}
const nas=w=>w.replace(/[नणञङ]्(?=[क-मर-स])|म्(?=[पफबभ])/g,"ं");
const dsk=memo(w=>{w=w.replace(/क़/g,"क").replace(/फ़/g,"फ").replace(/ज्ञ/g,"द्न्य").replace(/ङ/g,"ड").replace(/\u093c/g,"");w=nas(w).replace(/ऋ/g,"र").replace(/ृ/g,"्र");return dbl([...w].map(c=>D[c]||"").join(""))});
const lsk=w=>{w=w.toLowerCase().replace(/[^a-z]/g,"");for(const[a,b]of[["dny","d#y"],["gny","d#y"],["dnya","d#ya"],["x","ks"],["chh","c"],["ch","c"],["ph","f"],["sh","s"],["q","k"],["z","j"],["w","v"]])w=w.split(a).join(b);
 return dbl(w.replace(/([kgcjtdpb])h/g,"$1").replace(/[aeiou]/g,"")).replace(/#/g,"n")};
const lvar=memo(w=>{w=w.toLowerCase().replace(/[^a-z]/g,"").replace(/thh/g,"tth").replace(/([ae])o$/,"$1v").replace(/^deo/,"dev");
 const mb=s=>s.replace(/m(?=[bp])/g,""),n1=w.replace(/n(?=[bcdfgjkpqstvzmrl])(?!y)/g,"");const c=new Set([w,n1,mb(w),mb(n1)].map(lsk));for(const x of[...c])if(x.endsWith("y"))c.add(x.slice(0,-1));return c});
const dvar=memo(w=>{const a=dsk(w),c=new Set([a]);if(a.endsWith("y"))c.add(a.slice(0,-1));return c});
const meet=(A,B)=>{for(const x of A)if(B.has(x))return true;return false};
const dstem=w=>{const x=w.replace(/(साहेब|राव|सो|बाई|बाइ|ताई|जी|बा)$/,"");return /[अ-ह]/.test(x)?x:w};
const lstem=w=>{const x=w.toLowerCase().replace(/(saheb|sahab|sahib|rao|rav|bai|tai|ji|ba|so)$/,"");return x.length>=3?x:w.toLowerCase()};
const HON=new Set(["श्री","श्रीमती","सौ","कै","चि","कु"]);
const dt=memo(n=>{n=SP(String(n).replace(/\(.*?\)/g," ")).split(/(?:^|\s)(?:व इतर|कर[िी]ता(?=\s)|अ\s*\.?\s*पा\s*\.?\s*क|अपाक|अज्ञान)/)[0];return n.split(/[\s.\-,]+/).filter(t=>t&&!HON.has(t))});
const lt=memo(n=>String(n).split(/[^A-Za-z]+/).filter(Boolean));
const VN={"ी":"ि","ू":"ु","ँ":"ं","श":"स","ष":"स","ण":"न","ॅ":"े","ई":"इ","ऊ":"उ","ऑ":"ओ","ॉ":"ो"};
const vn=memo(w=>{w=nas(w.replace(/ऱ/g,"र").replace(/\u093c/g,"").replace(/ज्ञ/g,"द्न्य").replace(/ङ/g,"ड"));return[...w].map(c=>VN[c]||c).join("").replace(/^आ/,"अ").replace(/(.)्?\1/g,"$1")});
const mt=memo((p,q)=>{const a=vn(p),b=vn(q);if(a===b)return 2;const x=vn(dstem(a)),y=vn(dstem(b));if(x.length>1&&(x===y||x===b||y===a))return 1;
 return dsk(a)===dsk(b)&&dsk(a).length>=2||a[0]===b[0]&&ratio(a,b)>=.8?1:0});
const URF=new Set(["उर्फ","ऊर्फ"]);
/* मराठी–मराठी नाव : 2 तंतोतंत, 1 थोडा फरक, 0 नाही */
const mm=memo((p,q)=>{const A=dt(p),B=dt(q);let i=A.findIndex(x=>URF.has(x));
 if(i>=0)return Math.max(mm(A.slice(0,i).concat(A.slice(i+2)).join(" "),q),mm(A.slice(i+1).join(" "),q));
 if(B.some(x=>URF.has(x)))return mm(q,p);if(A.length<2||B.length<2)return 0;
 if(A.length===B.length){let m=2;for(let k=0;k<A.length&&m;k++)m=Math.min(m,mt(A[k],B[k]));return m}
 if(Math.abs(A.length-B.length)===1){const[s,l]=A.length<B.length?[A,B]:[B,A];let j=0;for(const x of l)if(j<s.length&&mt(s[j],x))j++;return j===s.length&&s.length>=2&&mt(s[0],l[0])&&mt(s[s.length-1],l[l.length-1])?1:0}
 return 0});
const CR={};[..."कखगघचछजझटठडढतथदधनपफबभमयरलवशषसहळणङञ"].forEach((c,i)=>CR[c]="kkggccjjttddttddnpfbbmyrlvssshlnnn"[i]);
const VR={"ा":"a","ि":"i","ी":"i","ु":"u","ू":"u","े":"e","ै":"ai","ो":"o","ौ":"au","ॅ":"a","ॉ":"o","ृ":"ri"},IR={"अ":"a","आ":"a","इ":"i","ई":"i","उ":"u","ऊ":"u","ए":"e","ऐ":"ai","ओ":"o","औ":"au","ऋ":"ri","ऑ":"o"};
const rom=memo(w=>{const C=[...w.replace(/ऱ/g,"र").replace(/\u093c/g,"").replace(/ज्ञ/g,"द्न्य")];let o="";C.forEach((c,i)=>{const n=C[i+1]||"";if(CR[c])o+=CR[c]+(VR[n]||n==="्"||n===""?"":"a");else if(VR[c])o+=VR[c];else if(IR[c])o+=IR[c];else if(c==="ं"||c==="ँ")o+="n"});return dbl(o)});
const eng=memo(w=>{w=w.toLowerCase().replace(/[^a-z]/g,"");for(const[a,b]of[["gny","dny"],["chh","c"],["ch","c"],["sh","s"],["x","ks"],["ph","f"],["ee","i"],["oo","u"],["aa","a"],["q","k"],["z","j"],["w","v"]])w=w.split(a).join(b);return dbl(w.replace(/([kgcjtdpb])h/g,"$1").replace(/([ae])o$/,"$1v").replace(/^deo/,"dev"))});
const fmb=x=>x.replace(/mb/g,"nb").replace(/mp/g,"np"),noA=x=>x.replace(/a(?=.)/g,"");
const sim=memo((l,d)=>{const a=fmb(eng(l)),b=fmb(rom(d));return Math.max(ratio(a,b),ratio(noA(a),noA(b))-.05)});
const HD=x=>/^[aeiou]/.test(x)?"V":x.slice(0,1);
const hdq=memo((l,d)=>{const a=eng(l),b=rom(d);return !!a&&!!b&&HD(a)===HD(b)});
const tk=memo((l,d)=>{const a=eng(l),b=rom(d);if(!a||!b)return[0,0];const s=sim(l,d);if(HD(a)!==HD(b))return[0,s];const sk=meet(lvar(l),dvar(d));
 if(sk&&s>=.78||s>=.93)return[2,s];if(sk&&s>=.66)return[1,s];const p=lstem(l),q=dstem(d),ss=Math.max(sim(p,q),sim(p,d),sim(l,q));
 if(ss>=.84||s>=.78)return[1,Math.max(s,ss*.95)];if(Math.min(a.length,b.length)>=4&&(a.startsWith(b)||b.startsWith(a)))return[1,.8];return[0,s]});
const gt=(a,b)=>a[0]!==b[0]?a[0]>b[0]:a[1]>b[1],Z0=[0,0];
/* इंग्रजी (किंवा मराठी) नाव – मराठी नाव */
function em(en,mr){if(/[\u0900-\u097f]/.test(en)){const k=mm(en,mr);return k===2?[2,1]:k?[1,.85]:Z0}
 const L=lt(en),V=dt(mr),u=V.findIndex(x=>URF.has(x));
 if(u>=0){const x=em(en,V.slice(0,u).concat(V.slice(u+2)).join(" ")),y=em(en,V.slice(u+1).join(" "));return gt(x,y)?x:y}
 if(L.length<2||V.length<2)return Z0;
 if(L.length===V.length){let bad=0;const lim=L.length>=3?1:0;for(let i=0;i<L.length;i++)if(!hdq(L[i],V[i])&&++bad>lim)return Z0;
  const S=L.map((l,i)=>tk(l,V[i])),m=S.filter(x=>x[0]>0).length,av=S.reduce((s,x)=>s+x[1],0)/S.length;
  if(m===S.length)return[S.every(x=>x[0]===2)?2:1,av];return S.length>=3&&m===S.length-1?[.5,av]:Z0}
 if(!hdq(L[0],V[0])||!hdq(L[L.length-1],V[V.length-1]))return Z0;
 const fl=L.length>=V.length,s=fl?V:L,l=fl?L:V;let j=0,t=0;for(const x of l)if(j<s.length){const k=fl?tk(x,s[j]):tk(s[j],x);if(k[0]){j++;t+=k[1]}}
 return j===s.length&&tk(L[0],V[0])[0]&&tk(L[L.length-1],V[V.length-1])[0]?[.6,t/s.length]:Z0}
/* आडनाव आधी लिहिलेले नाव (SHINDE SHIVAJI DHONDIBA) : फिरवून पाहणे */
const em2=(en,mr)=>{const q=em(en,mr);if(q[0]>0)return q;const L=lt(en);if(L.length<3)return q;const z=em(L.slice(1).concat(L[0]).join(" "),mr);return z[0]>=1?[1,z[1]*.95]:q};
/* आयडी व गट दोन्ही जुळत असतील, तर आडनाव व प्रत्येक नावाचे पहिले अक्षर पुरेसे (BALASAHEB – बाळू) */
const weak=(en,mr)=>{const L=lt(en),V=dt(mr);return L.length>=3&&L.length===V.length&&L.every((l,i)=>hdq(l,V[i]))&&tk(L[L.length-1],V[V.length-1])[0]>0};
const base=x=>{const m=/^\s*(\d+)/.exec(dgt(x));return m?m[1]:null};
const dgt=s=>String(s??"").replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d));
const num=v=>typeof v==="number"?v:parseFloat(dgt(v).replace(/,/g,""))||0;
/* ----- ८-अ ----- */
const JT=new Set(["सामाईक खाते","संयुक्त खाते"]),PT=new Set(["व्यक्तिगत खातेदार","अ.पा.क."]);
const INS=/शुगर|शूगर|इंडस्ट्री|लिमिटेड|लिमीटेड|प्रा\.? ?लि|(?:^| )लि(?: |$|\.|,)|कंपनी|बँक|बॅंक|परिषद|परीषद|पंचायत|जि\.? ?प|अधिकारी|अधि |ग्रामसेव|शासन|शासकीय|सरकार|मंदिर|मंदीर|संस्था|शाळा|विद्यालय|ट्रस्ट|सोसायटी|राखीव|तलाव|विभाग|मस्जिद|मज्जिद|देवस्थान|डिस्टी|डीस्टी|डायरेक्टर|चेरमण|चेअरमन|एनर्जी|सोलर|प्रकल्प|सहकारी|मुख्या|कार्यालय|करीता|करिता|तर्फे|मंडळ|कार्पोरेशन|मर्यादित|मारुती देव|देव ट्र|स्मशान|गायरान|मा\.? ?मु/;
const surv=s=>dgt(s).trim().replace(/\.+$/,"").split(",").map(x=>x.trim()).filter(Boolean);
function holders(raw){const U=[],note=[];let ex=0;
 for(let p of SP(raw).replace(/[. ]+$/,"").split(",")){p=p.replace(/^[ .]+|[ .]+$/g,"");if(!p||/^अ\s*\.?\s*पा\s*\.?\s*क/.test(p))continue;
  const m=/व इतर\s*(\d+)/.exec(dgt(p));if(m){ex+=+m[1];note.push(`“व इतर ${m[1]}” धरले`)}if(p.includes("अपाक"))p=p.replace(/अपाक.*$/,"");
  const k=vn(dt(p).join(" "));if(U.some(u=>u[0]===k)){note.push("एकच नाव दोनदा — एकदाच मोजले");continue}U.push([k,p])}
 for(let i=0;i<U.length;i++)for(let j=0;j<i;j++){const a=U[i][0].split(" "),b=U[j][0].split(" ");
  if(a.length===b.length&&a.length>=2&&a[a.length-1][0]===b[b.length-1][0]&&a.every((x,k)=>ratio(x,b[k])>=.8)&&ratio(U[i][0],U[j][0])>=.93)note.push(`“${SP(U[j][1])}” व “${SP(U[i][1])}” एकच व्यक्ती असू शकते`)}
 return[U.length+ex,uniq(note)]}
function khate(rows){const K=[];for(const r of rows){if(!JT.has(r.t)&&!PT.has(r.t))continue;const raw=SP(r.nm).replace(/[. ]+$/,"");
  const ps=PT.has(r.t)&&(INS.test(raw)||raw.includes("पा.क"))?[raw]:raw.split(",").map(p=>p.replace(/^[ .]+|[ .]+$/g,"")),N=ps.filter(p=>!(INS.test(p)&&!/अ\.? ?पा\.? ?क/.test(p))&&dt(p).length>=2);
  if(N.length){const S=surv(r.s);K.push({k:r.k,t:r.t,E:r.C+r.P,C:r.C,P:r.P,N,S,B:new Set(S.map(base)),J:JT.has(r.t),h:JT.has(r.t)?holders(r.nm):null})}}return K}
/* ----- शीट ओळखणे ----- */
const low=s=>SP(s).toLowerCase();
/* पंचनाम्यातील शीर्षके : मराठी शब्द इंग्रजी अक्षरांत (falpik, jirayat, shetkaryache nav) किंवा वेगळ्या स्पेलिंगने लिहिले तरी अंदाजे ओळखून प्रमाण शब्दात बदलणे */
const HDL=`फळपीक|falpik falpike falpika falpeek phalpik phalpike phalpeek falapik phalapik falpikh fhalpik falpiq fruitcrop fruitcrops falbag falbaag falbagh phalbag phalbaag falabag phalabag falzad falzade phalzad फळपीक फळपिक फळपिके फळबाग फळबागा फळझाडे
बहुवार्षिक|bahuvarshik bahuwarshik bahuvarshik bahuvarshic बहुवार्षिक बहुवर्षिक
जिरायत|jirayat jirayati jirayt jirait jiraiti jiraet jirayit jirayath jeerayat jirayet zirayat koradvahu koradwahu जिरायत जिरायती जिराईत जीरायत
बागायत|bagayat bagayati bagayt bagait bagaiti bagaet bagayit bagayath bagaayat bagayet bagyat baghayat बागायत बागायती बागाईत बागयत
क्षेत्र|kshetra shetra kshetr shetr khsetra ksetra kshetara xetra क्षेत्र शेत्र
लागवड|lagvad lagwad lagavad lagawad lagvadi lagwadi लागवड लागवडी
बाधित|badhit badhith badheet badhit बाधित बाधीत
एकूण|ekun ekoon ekunn एकूण एकुण
हेक्टर|hektar hectar hecter hektor hactor hactar हेक्टर हेक्टार
नुकसान|nuksan nukasan nuksaan नुकसान
पीक|pik peek pike पीक पिक पिके
पिकाचे|pikache pikanche pikachi पिकाचे पिकांचे
नाव|nav naav naw naam nao नाव नांव
शेतकऱ्याचे|shetkaryache shetkaryanche shetkryache shetakaryache shetkaryche shetkarache शेतकऱ्याचे शेतकर्याचे शेतकरयाचे
शेतकरी|shetkari shetkri shetakari शेतकरी
खातेदाराचे|khatedarache khatedaranche khatedarche खातेदाराचे
गट|gat gatt gatno गट
गाव|gaon gav gaav gaw गाव गांव
मोबाईल|mobail mobil moble मोबाईल मोबाइल`.split("\n").map(l=>l.split("|")),HDM=new Map();
const hdN=memo(x=>{if(!x)return x;if(!HDM.size)HDL.forEach(([k,v])=>v.split(" ").forEach(w=>HDM.set(w,k)));
 return x.replace(/_+/g," ").replace(/\b(ph?h?al|fal|fhal)[\s.-]+(pik|pike|peek|bag|baag|zad|zade)\b/g,"$1$2").replace(/फळ[\s.-]+(?=(पीक|पिक|बाग|झाड))/g,"फळ").replace(/\bfruit\s+crops?\b/g,"fruitcrop").replace(/[a-z]+|[\u0900-\u097f]+/g,w=>{const e=HDM.get(w);if(e)return e;if([...w].length<5||FRM.has(nk(w))||OCM.has(nk(w)))return w;
  let b=0,t="";const l=/[a-z]/.test(w);for(const[z,k]of HDM){if([...z].length<6||l!==/[a-z]/.test(z)||z[0]!==w[0])continue;const q=ratio(w,z);if(q>b){b=q;t=k}}return b>=.8?t:w})});
function headAt(rows,tests,max=12){for(let i=0;i<Math.min(rows.length,max);i++){const h=(rows[i]||[]).map(tests===T3?x=>hdN(low(x)):low),o={};let ok=true;for(const[k,re,req]of tests){const j=h.findIndex(x=>re.test(x));if(j<0&&req){ok=false;break}o[k]=j}if(ok)return{i,o,h}}return null}
const T1=[["pid",/^panchnama id/],["vil",/^village$/],["fid",/^farmer id/,1],["farm",/^farm id/,1],["gat",/^survey no/,1],["nm",/^farmer name/,1],["ar",/^farm area/,1],["adv",/^advance payment/,1],["amt",/^advance disbursed/,1],["dmg",/^parcel damaged/,1]];
const T2=[["k",/^खाते क्रमांक/,1],["t",/^खाते प्रकार/],["C",/^कृषिक क्षेत्र|^लागवडी/,1],["P",/^पोटखराब/],["nm",/^खातेदाराचे नाव|^शेतकरी(चे)? नाव|^शेतकऱ्याचे नाव/,1],["s",/^सर्व्हे क्रमांक|^गट क्रमांक/,1]];
const T3=[["sr",/^sr\.? ?no|^अ\.? ?क्र|^अनु/],["vil",/village|^गाव/],["gat",/^(gat|gut|group|survey)\b|^s\.? ?no|^(गट|सर्व्हे|स\.? ?नं)/,1],["loss",/loss|नुकसानीचा/],["crop",/^crop name|^crop$|^पीक|^पिक/],["nm",/name of (the )?farmer|farmer'?s? ?'?s? name|^name$|शेतकऱ्या(चे|ंचे) .*नाव|^नाव|^farmer name|^शेतकरी ?(चे)? नाव|^खातेदाराचे नाव|^(पूर्ण|संपूर्ण) नाव/,1],["mob",/mobile|मोबाईल|मोबाइल/],["fid",/farmer'?s? ?'?s? id|फार्मर ?आय|शेतकरी ओळख/]];
/* क्षेत्र : "बाधित" किंवा "एकूण बाधित" — कोणत्याही क्रमाने, दोन्हीपैकी एक असले तरी चालते */
const areaCols=h=>{const a=[];h.forEach((x,j)=>{if(!/area|hectare|क्षेत्र|हेक्टर/.test(x)||/amount|रक्कम|rate|दर/.test(x))return;const af=/affect|damage|loss|बाधित|नुकसान/.test(x),to=/total|एकूण/.test(x);a.push([af&&!to?0:af?1:to?2:3,j])});return a.sort((p,q)=>p[0]-q[0]||p[1]-q[1]).map(x=>x[1])};
const PRIV=/adh?ar|aadhaar|आधार|bank|बँक|a ?\/? ?c no|account|खाते क्र|ifsc/i;
function read1(shs){for(const[n,rows]of shs){const H=headAt(rows,T1);if(!H)continue;if(H.h.some(x=>x.includes("मूळ गट क्रमांक (8अ)")))throw{m:"ही आधीच तयार झालेली अंतिम शीट आहे. तहसीलकडून मिळालेली मूळ एक्सेल शीट द्या."};
  const o=H.o,out=[];for(let i=H.i+1;i<rows.length;i++){const r=rows[i]||[];if(!SP(r[o.nm])&&!SP(r[o.fid]))continue;
   out.push({row:i+1,pid:SP(r[o.pid]),vil:SP(r[o.vil]),fid:SP(r[o.fid]),farm:SP(r[o.farm]),gat:base(r[o.gat])||SP(r[o.gat]),gatT:SP(r[o.gat]),nm:SP(r[o.nm]),ar:num(r[o.ar]),adv:SP(r[o.adv]),amt:r[o.amt],dmg:SP(r[o.dmg])})}
  const FC=(p,q)=>H.h.findIndex(x=>p.test(x)&&q.test(x)),so=/sown|लागवड|पेर/,af=/affected|बाधित/,ac={j:/जिरायत|rainfed/,b:/बागायत|irrigated/,f:/बहुवार्षिक|फळपिके|perennial|fruit/};for(const k in ac)ac[k]=[FC(ac[k],so),FC(ac[k],af)];
  const aj=Object.values(ac).flat();out.forEach(x=>{const r=rows[x.row-1]||[];x.ex=aj.some(j=>j>=0&&num(r[j])>0)?1:0});
  if(out.length)return{ac:aj.every(j=>j>=0)?ac:null,sheet:n,rows:out,head:H.i+1,o,last:H.h.length-[...H.h].reverse().findIndex(Boolean),vil:out[0].vil}}return null}
/* "खाते प्रकार" कॉलम नसलेला ८-अ : एकापेक्षा जास्त नावे = सामाईक, एकच = व्यक्तिगत */
const typ8=n=>holders(n)[0]>1?"सामाईक खाते":"व्यक्तिगत खातेदार";
function read2(shs){for(const[,rows]of shs){const H=headAt(rows,T2);if(!H)continue;const o=H.o,out=[];let vil="";for(let i=0;i<H.i;i++)for(const c of rows[i]||[]){const m=/गाव\s*[:：-]\s*(.+)/.exec(SP(c));if(m)vil=SP(m[1])}
  for(let i=H.i+1;i<rows.length;i++){const r=rows[i]||[];if(r[o.k]==null||SP(r[o.k])==="")continue;out.push({k:SP(r[o.k]),t:o.t<0?typ8(r[o.nm]):SP(r[o.t]),C:num(r[o.C]),P:o.P<0?0:num(r[o.P]),nm:r[o.nm]??"",s:r[o.s]??""})}
  if(out.length)return{rows:out,vil}}return null}
/* पंचनाम्यात पिके / प्रकार वेगवेगळ्या कॉलममध्ये असतील तर : प्रत्येक कॉलम कशाचा आहे ते शीर्षकावरून.
   जिरायत | बागायत | फळबाग क्षेत्र ; मका | कांदा | ... ; पीक १, क्षेत्र १, पीक २, क्षेत्र २ ; दोन ओळींचे शीर्षक ; "जिरायत/बागायत" असा प्रकाराचा कॉलम */
const catH=x=>{x=hdN(x);const j=/जिराय|जिराईत|कोरडवाहू|jira[iy]a?t|jirait|rain ?fed|(un|non)[- ]?irrig/.test(x),b=/बागाय|बागाईत|baga[iy]a?t|irrigat/.test(x.replace(/(un|non)[- ]?irrigat\w*/g,"")),f=/फळ|बहुवार्षिक|fruit|orchard|horticult|perennial|fal ?ba|phal/.test(x);return j+b+f===1?j?"j":b?"b":"f":""};
const hCrop=x=>{const K=new Set();for(const w of dgt(x).replace(TWO,m=>m.replace(/\s+/g,"")).match(/[a-z]+|[\u0900-\u097f]+/gi)||[]){const k=nk(w),n=FRM.get(k)||OCM.get(k)||([...k].length>=4&&!/area|hect|total|affect|sown|crop|name|loss|damage|क्षेत्र|हेक्टर|लागवड|बाधित|एकूण|नुकसान/.test(k)&&(z=>FRS.has(z)||OCL.some(x=>x[0]===z)?z:"")(cK(w)));if(n&&!/\(/.test(n))K.add(n)}return K.size===1?[...K][0]:""};
const known=v=>cropK(v).some(c=>FRS.has(c.k)||OCL.some(x=>x[0]===c.k));
function wide(h,B,o){const W=Math.max(h.length,...B.slice(0,400).map(r=>(r||[]).length)),us=new Set([o.sr,o.vil,o.gat,o.nm,o.mob,o.fid]),C=[],N=[],UK=[];let ty=-1;
 for(let j=0;j<W;j++){const x=h[j]||"";if(us.has(j)||/amount|रक्कम|rate|दर(?=\s|$)|bank|बँक|adh?ar|आधार|account|खाते|mobile|मोबा|\bid\b|आयडी|टक्के|percent|%|आकारणी|पोटखराब/.test(x))continue;let n=0,c=0,u=0,t=0;for(const r of B){const v=r&&r[j],s=SP(v);if(!s)continue;n++;if(typeof v==="number"||/^[\d०-९.,\s-]+$/.test(s))u++;else{if(catH(s.toLowerCase())&&s.length<25)t++;else if(known(s))c++}}
  if(n&&u/n>=.8)N.push(j);else if(n&&t/n>=.8&&c/n<.5)ty=j;else if(n&&c/n>=.4)C.push(j)}
 const isA=x=>/area|hectare|क्षेत्र|हेक्टर|sown|affect|लागवड|बाधित|\bहे\b/.test(x),bad=x=>/affect|damage|loss|बाधित|नुकसान/.test(x)&&!/sown|लागवड/.test(x),G=new Map(),add=(k,c,n,t,j)=>{/* एकाच पिकाचे दोन कॉलम (COTTON, COTTAN) : दोन्ही धरणे */if(n&&!bad(h[j]||"")&&G.has(k)&&G.get(k).s>=0)k+="#"+j;const g=G.get(k)||G.set(k,{c,n,t,s:-1,b:-1}).get(k);if(bad(h[j]||"")){if(g.b<0)g.b=j}else if(g.s<0)g.s=j};
 for(const j of N){const x=h[j]||"",c=catH(x),n=hCrop(x);if(n||c){const t=n?-1:C.find(q=>catH(h[q]||"")===c);add(n||c,c,n,t===undefined?-1:t,j);continue}
  if(C.length>1&&!/total|एकूण/.test(x)&&(isA(x)||!x)){const q=[...C].reverse().find(q=>q<j);if(q!==undefined)add("p"+q,catH(h[q]||""),"",q,j)}else if(x&&!isA(x)&&!/total|एकूण|बेरीज/.test(x))UK.push(x)}
 const L=[...G.values()],pr=L.filter(g=>g.t>=0).length;
 /* पीक १, पीक २ असून प्रत्येकासमोर क्षेत्र नसेल तर तो वेगळा फॉर्मॅट नाही : सर्व नावे एकत्र */
 const seg=L.length&&(L.some(g=>g.n||g.c)||pr>1)?L:null;return seg||ty>=0||C.length>1||C.length&&o.crop<0&&o.loss<0?{seg,ty,C,UK:seg?UK:[],uf:j=>j<0?1:unit(h[j]||"")}:null}
function read3(shs){if(shs.some(([,r])=>headAt(r,T1)||headAt(r,T2)))return null;for(const[,rows]of shs){const H=headAt(rows,T3);if(!H)continue;const o=H.o;let S0=H.i+1;
  /* दोन ओळींचे शीर्षक (वर "जिरायत", खाली "लागवड / बाधित") */
  {const n2=(rows[S0]||[]).map(x=>hdN(low(x)));if(n2.filter(Boolean).length&&!n2[o.nm]&&!n2[o.gat]&&!n2.some(x=>/^[\d०-९.]+$/.test(x))&&n2.some(x=>/area|क्षेत्र|sown|लागवड|affect|बाधित|crop|पीक|पिक/.test(x))){let up="";for(let j=0;j<Math.max(H.h.length,n2.length);j++){up=H.h[j]||(n2[j]?up:"");if(n2[j])H.h[j]=(up+" "+n2[j]).trim()}S0++}}
  const WD=wide(H.h,rows.slice(S0),o);if(WD&&WD.UK.length)shs.uk=WD.UK;const g=(r,k)=>o[k]<0?null:r[o[k]],AC=areaCols(H.h),TC=H.h.map((x,j)=>/area|क्षेत्र|hectare|हेक्टर/.test(x)&&/total|एकूण|लागवड|sown/.test(x)&&!/amount|रक्कम/.test(x)?j:-1).filter(j=>j>=0),out=[];let p=null;
  for(let i=S0;i<rows.length;i++){const r=rows[i]||[];let nm=SP(g(r,"nm"));const gt=g(r,"gat"),ar=AC.map(j=>r[j]).find(v=>typeof v==="number"?v>0:num(v)>0);
   /* नाव रिकामे पण गट आहे : वरच्याच शेतकऱ्याचा पुढचा गट */
   const more=!nm&&p&&base(gt);if(!nm&&!more||!base(gt)&&/^(grand |sub )?total|^एकूण|^बेरीज/i.test(nm)||!/[A-Za-z\u0900-\u097f]/.test(nm||"x"))continue;const fv=g(r,"fid"),f=/\d{8,}/.exec(dgt(typeof fv==="number"?Math.round(fv):fv).replace(/(\d)[ -](?=\d)/g,"$1"));
   const x={sr:SP(g(r,"sr"))||String(out.length+1),vil:SP(g(r,"vil")),gat:gt,loss:SP(g(r,"crop"))||SP(g(r,"loss")),ar:ar===undefined?null:ar,tot:TC.map(j=>r[j]).find(v=>num(v)>0)??null,one:AC.filter(j=>num(r[j])>0).length<2,nm,mob:SP(g(r,"mob")),fid:f?f[0]:null};
   if(WD){const nx=a=>[...new Set(a)].join(", "),tx=WD.C.map(j=>SP(r[j])).filter(Boolean);
    if(WD.seg){const q=[];for(const g of WD.seg){const s=arN(g.s<0?null:r[g.s],WD.uf(g.s)),b=arN(g.b<0?null:r[g.b],WD.uf(g.b));if(!s&&!b)continue;const t=g.t<0?"":SP(r[g.t]);q.push({c:g.c,k:g.n?[g.n]:cropK(t).map(z=>z.k),t:g.n||t,a:s||b,b:s&&b?Math.min(s,b):null})}
     if(q.length){const sm=k=>+q.reduce((v,z)=>v+(k?z.b===null?z.a:z.b:z.a),0).toFixed(4);x.seg=q;x.one=!q.some(z=>z.b!==null);const T0=arN(x.tot)||arN(x.ar);if(T0&&T0>sm(0)+.0051)x.df=[sm(0),T0];x.tot=sm(0);x.ar=sm(1);x.loss=nx(q.map(z=>z.t).filter(Boolean))||nx(tx)||nx(q.map(z=>CN[z.c]).filter(Boolean))}
     else if(tx.length)x.loss=nx(tx)}
    else if(tx.length>1||tx.length&&!x.loss)x.loss=nx(tx);
    if(!x.seg&&WD.ty>=0){const c=catH(low(r[WD.ty])),S=arN(x.tot)||arN(x.ar),b=arN(x.ar);if(c&&S)x.seg=[{c,k:cropK(x.loss).map(z=>z.k),t:x.loss,a:S,b:b&&b<S?b:null}]}}
   if(more){x.nm=p.nm;x.fid=x.fid||p.fid;x.mob=x.mob||p.mob;x.vil=x.vil||p.vil}else p=x;out.push(x)}
  if(out.length)return{uk:shs.uk||[],rows:out,vil:out[0].vil,priv:H.h.some(x=>PRIV.test(x)),noId:out.filter(x=>!x.fid).length,noAr:!out.some(x=>x.ar!==null)}}return null}
function gats(v){if(v==null||v==="")return[[],""];
 /* 7/1 असा गट लिहिल्यावर एक्सेलने तारखेचा आकडा (46204) केला असेल : दिवस व महिना दोन्ही शक्यता */
 if(typeof v==="number"&&v%1===0&&v>20000&&v<60000){const d=new Date(Date.UTC(1899,11,30)+v*864e5),a=d.getUTCDate(),b=d.getUTCMonth()+1;return[uniq([String(b),String(a)]),a===b?`${a}/${b}`:`${b}/${a} किंवा ${a}/${b}`]}if(typeof v==="number"&&v%1){for(let d=2;d<16;d++)if(Math.abs(v*d-Math.round(v*d))<1e-6){const n=Math.round(v*d);return[[String(n)],n+"/"+d]}v=Math.trunc(v)}
 const s=SP(v);return[s.split(/[,&;]|\s+व\s+/).map(base).filter(Boolean),s]}
const near=(a,b)=>Math.abs(a-b)<=.0051;
/* ----- ८-अ जुळणी (प्रत्येक ओळ) ----- */
async function match8(rr,K,tick){const by=new Map();K.forEach(k=>k.B.forEach(b=>{if(b)(by.get(b)||by.set(b,[]).get(b)).push(k)}));
 const GA=new Map();rr.forEach(r=>{const k=r.gat+"|"+r.ar.toFixed(4);(GA.get(k)||GA.set(k,new Set()).get(k)).add(r.nm)});const out=[];
 for(let i=0;i<rr.length;i++){if(i%60===0)await tick(i/rr.length);const r=rr[i],a=r.ar;let L=[];const seen=new Set();
  for(const k of by.get(r.gat)||[]){if(seen.has(k))continue;seen.add(k);let q=0;for(const n of k.N)q=Math.max(q,mm(r.nm,n));if(q)L.push([q,k])}
  if(!L.length){out.push({st:"none",L:[]});continue}const b=Math.max(...L.map(x=>x[0]));L=L.filter(x=>x[0]===b).map(x=>x[1]);
  if(L.length>1){const M=L.filter(k=>k.E>=a-.02);if(M.length)L=M}
  if(L.length>1){const pe=[...GA.get(r.gat+"|"+a.toFixed(4))].filter(p=>p!==r.nm),co=new Set(L.filter(k=>k.J&&k.N.some(n=>!mm(r.nm,n)&&pe.some(p=>mm(p,n))))),eq=new Set(L.filter(k=>k.S.length===1&&near(k.E,a)));
   const be=[...co].filter(x=>eq.has(x)),S=be.length?new Set(be):eq.size?eq:co;if(S.size)L=L.filter(k=>S.has(k))}
  out.push({st:L.every(k=>k.J===L[0].J)?"ok":"mixed",L})}
 const G=new Map();rr.forEach((r,i)=>{const k=r.fid+"|"+r.gat;(G.get(k)||G.set(k,[]).get(k)).push(i)});
 for(const I of G.values()){const mx=I.filter(i=>out[i].st==="mixed");if(mx.length!==1)continue;const used=new Set(I.filter(i=>i!==mx[0]&&out[i].st==="ok"&&out[i].L.length===1).map(i=>out[i].L[0])),L=out[mx[0]].L.filter(k=>!used.has(k));
  if(L.length&&used.size&&L.every(k=>k.J===L[0].J))out[mx[0]]={st:"ok",L}}
 return out}
/* पंचनाम्यातील एका रकान्यात स्वल्पविराम देऊन लिहिलेली अनेक सहखातेदारांची नावे : प्रत्येक नाव वेगळे. जोडून लिहिलेले आडनाव (AshokDumbare) सुटे, "pk ai" (अ.पा.क. आई) काढून.
   फार्मर आयडी त्या नोंदीतील ज्या नावाशी जुळतो त्यालाच ; बाकी सहखातेदार नाव व गट दोन्ही जुळले तरच धरले जातात */
const nmFix=n=>{n=SP(n);if(/[\u0900-\u097f]/.test(n))return n;n=n.replace(/^(?:apa?k\s+|pk\s*|p\s+k\s+)(?:ai\s+)?/i,"").replace(/\s+(?:apa?k|pk|p\s+k)(?:\s|[A-Za-z]).*$/i,"");const c=n.replace(/([a-z])([A-Z])/g,"$1 $2");return lt(n).length<3&&lt(c).length>=3?c:n};
function split1(tt,F){const out=[];for(const t of tt){const P=uniq(String(t.nm).split(",").map(nmFix).filter(p=>(/[\u0900-\u097f]/.test(p)?dt(p):lt(p)).length>=2));
  if(P.length<2){out.push(P.length&&!/,/.test(t.nm)&&P[0]!==SP(t.nm)?{...t,nm:P[0],src:t}:t);continue}
  const x=t.fid&&F.get(t.fid);let bi=-1,bz=Z0;if(x)P.forEach((p,i)=>x.n.forEach(m=>{let z=em2(p,m);if(z[0]<=0&&weak(p,m))z=[.4,.4];if(gt(z,bz)){bz=z;bi=i}}));
  P.forEach((p,i)=>out.push({...t,nm:p,fid:i===bi?t.fid:null,jt:P.length,src:t}))}return out}
/* ----- पंचनामा यादी जुळणी (प्रत्येक शेतकरी) ----- */
async function matchP(rr,tt,tick){const F=new Map();rr.forEach(r=>{let f=F.get(r.fid);if(!f)F.set(r.fid,f={n:[],g:new Set(),gn:new Map()});f.g.add(r.gat);const k=vn(dt(r.nm).join(" "));(f.gn.get(k)||f.gn.set(k,new Set()).get(k)).add(r.gat);if(!f.n.includes(r.nm))f.n.push(r.nm)});tt=split1(tt,F);
 const res=[];const cmp=(a,b)=>{for(let i=0;i<5;i++)if(a[i]!==b[i])return a[i]>b[i]?-1:1;return 0};
 for(let ti=0;ti<tt.length;ti++){if(ti%8===0)await tick(ti/tt.length);const t=tt[ti],[G,gs]=gats(t.gat),GS=uniq(G),C=[];
  for(const[f,x]of F){let q=Z0,n="";for(const m of x.n){let z=em2(t.nm,m);if(z[0]<=0&&f===t.fid&&GS.some(g=>x.g.has(g))&&weak(t.nm,m))z=[.5,.5];if(!n||gt(z,q)||z[0]===q[0]&&z[1]===q[1]&&m>n){q=z;n=m}}if(q[0]<=0)continue;
   const ov=GS.some(g=>x.g.has(g)),gn=x.gn.get(vn(dt(n).join(" "))),no=GS.filter(g=>gn.has(g)).length,id=f===t.fid;
   C.push([q[0]*10+(ov?4:0)+Math.min(no,8)*.1+q[1]*2+(no>=3&&q[0]<1&&t.fid?3:0)+(id&&q[0]>=1?12:id?4:0),q[0],ov?1:0,id?1:0,f,n,no])}
  C.sort(cmp);
  if(C.length&&C[0][3]&&!C[0][2]){const alt=C.slice(1).filter(c=>c[1]===2&&c[2]);if(alt.length===1){C.splice(C.indexOf(alt[0]),1);C.unshift([99].concat(alt[0].slice(1)))}}
  /* नाव फक्त थोडे जुळते, पण दिलेला आयडी, गट व बहुतेक नाव दुसऱ्याशी जुळते : आयडीला प्राधान्य */
  if(C.length&&C[0][1]<2&&!C[0][3]){const k=C.findIndex(c=>c[3]&&c[2]);if(k>0){const w=C.splice(k,1)[0];C.unshift([99].concat(w.slice(1)))}}
  const d={t,g:gs,G,f:null,lv:0,st:"रेफरन्स यादीत नाव सापडले नाही",nr:C.slice(0,2).map(c=>[c[4],c[5]])};
  if(C.length){const[sc,q,ov,id,f,n,no]=C[0],tie=C.length>1&&sc-C[1][0]<.05;Object.assign(d,{ov,id,n,q});
   const f1=m=>{const l=lt(t.nm)[0],v=dt(m)[0];return l&&v?tk(l,v)[0]:0},amb=q===1&&!id&&f1(n)===1&&C.slice(1).some(c=>c[2]&&f1(c[5])===2);
   if(amb)d.st="त्याच गटावर मिळत्याजुळत्या नावाचे दोन शेतकरी";else if(tie&&q>=1)d.st="सारख्या नावाचे एकापेक्षा जास्त शेतकरी";else if(q>=1&&(id||ov||q===2&&!t.jt)){d.f=f;d.lv=q===2&&(id||ov)?2:1}
   else if(tie);else if(q<1&&(id&&ov||no>=3&&t.fid)){d.f=f;d.lv=1}else if(q<1&&id)d.st="आयडी जुळतो, पण नाव अर्धवट व गट वेगळा";else if(q>=1)d.st="नाव थोडेसे जुळते, पण गट जुळत नाही"}
  res.push(d)}
 /* एकाच नावाचे दोन शेतकरी एकाच आयडीवर गेले असतील, तर ज्याचे गट दुसऱ्या मोकळ्या आयडीशी जुळतात तो तिकडे */
 const by=new Map();res.forEach(d=>{if(d.f)(by.get(d.f)||by.set(d.f,[]).get(d.f)).push(d)});
 for(const[f,A]of by){if(A.length<2)continue;for(const d of A){if(d.lv!==2)continue;const x=F.get(f),own=d.G.filter(g=>x.g.has(g)).length;
   const alt=[...F].filter(([k,y])=>k!==f&&!by.has(k)&&y.n.some(m=>em(d.t.nm,m)[0]===2)&&(d.G.filter(g=>y.g.has(g)).length>own||d.G.length&&d.G.every(g=>y.g.has(g))&&A.some(e=>e!==d&&e.G.some(g=>x.g.has(g)&&!y.g.has(g)))));
   if(alt.length===1){d.f=alt[0][0];d.n=alt[0][1].n[0];d.ov=1;d.id=d.f===d.t.fid?1:0;by.set(d.f,[d])}}}
 return res}
/* ----- पिकांची नावे : एकसारख्या स्वल्पविरामाने वेगळी. जागा सोडून लिहिलेली नावे सर्व शब्द ओळखीची पिके असतील तरच सुटी होतात (SWEET CORN एकच राहते) ----- */
const PK2=new Set(["sweet corn","baby corn","sugar cane","green gram","black gram","red gram","bengal gram","horse gram","ground nut","soya bean","soya been","soy bean","custard apple","dragon fruit","water melon","musk melon","sun flower","pigeon pea","lady finger","bitter gourd","bottle gourd","ridge gourd","spring onion","chara pik","kanda rop","onion seed","lasun ghas","lasoon ghas","methi ghas","maka ghas","napier ghas","napier grass","लसूण घास","लसुण घास","मेथी घास","नेपियर घास","kharif jowar","rabi jowar","खरीप ज्वारी","रब्बी ज्वारी","कांदा रोप","ड्रॅगन फ्रूट","चारा पीक","चारा पिके"]);
const PK=new Set("maize maiz maze maka makka corn tur toor tuar udid udad urad urid mug moong mung matki math soyabean soybean soyabeen soybeen soyabin soybin soya cotton kapus kapas kapashi bajari bajri bajra jowar jawar jvari jwari sorghum wheat gahu gahoo gram harbhara harbara chana onion kanda kande sugarcane us uas oos groundnut bhuimug bhuimung sunflower suryaful suryafool til sesame karadai kardai safflower hulga kulith chavali chawali chavli rajma ghevda ghevada ghas grass gavat lucern lucerne lasun garlic napier chara fodder keli banana limoni limbu limbuni lemon lime dalimb pomegranate draksh draksha grapes grape amba mango peru guava chiku sapota santra orange mosambi mosambe sitafal sitaphal papai papaya papaiya bor chinch tamarind jambhul narali naral coconut anjir fig awala amla shevga drumstick tomato tomoto vangi brinjal bhendi okra mirchi mirachi chilli chili batata potato kobi cabbage flower cauliflower kakdi cucumber karli karle dodka dudhi bhopla gajar carrot beet mula methi kothimbir kothambir palak gavar gawar vatana kalingad tarbuj kharbuj watermelon zendu marigold gulab rose shevanti halad turmeric ale ginger bhat paddy rice nachani ragi varai vegetables vegetable bhajipala मका तूर तुर उडीद उडिद मूग मुग मटकी सोयाबीन सोयाबिन कापूस कापुस कपाशी बाजरी ज्वारी गहू गहु हरभरा कांदा ऊस उस भुईमूग भुईमुग सूर्यफूल सुर्यफुल तीळ तिळ करडई हुलगा कुळीथ चवळी राजमा घेवडा घास गवत लसूण चारा केळी लिंबू लिंबोणी लिंबुणी डाळिंब द्राक्ष द्राक्षे आंबा पेरू चिकू संत्रा संत्री मोसंबी सिताफळ सीताफळ पपई बोर चिंच नारळ शेवगा टोमॅटो वांगी भेंडी मिरची बटाटा कोबी फ्लॉवर काकडी कारली दोडका दुधी भोपळा गाजर मेथी कोथिंबीर पालक गवार वाटाणा कलिंगड टरबूज खरबूज झेंडू हळद आले भात नाचणी वरई मकवान भाजीपाला".split(" "));
/* "नुकसानीचा प्रकार" (दुष्काळ, अतिवृष्टी...) हे पीक नाही : ते इतर माहितीत राहते */
const NOPIK=/दुष्काळ|अतिवृष्टी|गारपीट|अवकाळी|पाऊस|पूर$|वादळ|^आग$|^इतर$|dushkal|drought|flood|rain|hail|storm|^fire$|^other|loss|damage/i;
function piks(v){const out=[];for(const g of SP(v).split(/\s*[,;\/&+|،]\s*|\s+(?:व|आणि|and)\s+/i)){const t=g.replace(/^[ .\-]+|[ .\-]+$/g,"");if(!t)continue;const W=t.split(/ +/),o=[];let ok=W.length>1;
  for(let i=0;i<W.length&&ok;i++){const two=(W[i]+" "+(W[i+1]||"")).toLowerCase();if(W[i+1]&&PK2.has(two)){o.push(W[i]+" "+W[++i])}else if(PK.has(W[i].toLowerCase()))o.push(W[i]);else ok=false}
  (ok?o:[t]).forEach(x=>{if(!out.some(y=>y.toLowerCase()===x.toLowerCase()))out.push(x)})}return out}
/* ----- सर्व नियम एकत्र ----- */
async function build(A,B,Cc,tick){const rr=A.rows,K=khate(B.rows);
 const o8=await match8(rr,K,x=>tick(x*.25)),res=await matchP(rr,Cc.rows,x=>tick(.25+x*.7));
 const by=new Map();res.forEach(d=>{if(d.f)(by.get(d.f)||by.set(d.f,[]).get(d.f)).push(d)});
 const FN=new Map();rr.forEach(r=>(FN.get(r.farm)||FN.set(r.farm,new Set()).get(r.farm)).add(r.nm));
 const c={g:0,l:0,n:0,P:0,J:0,mix:0,no8:0,sh:0,many:0,y2n:0,n2y:0,nog:0},rows=rr.map((r,i)=>{const D=by.get(r.fid),col=D?(D.some(d=>d.lv===2&&em(d.t.nm,r.nm)[0]===2)?2:1):0,v=o8[i],T=[],x={r,col,yes:col>0,share:null,h:0};c[col===2?"g":col?"l":"n"]++;let L=v.L;
  x.gat=uniq(L.flatMap(k=>k.S.filter(s=>base(s)===r.gat))).join(", ");x.typ=uniq(L.map(k=>k.t)).join(", ");
  if(v.st==="none"){c.no8++;T.push("तपासा: 8अ मध्ये नाव व गट एकत्र सापडले नाही")}
  else if(v.st==="mixed"){c.mix++;T.push("तपासा: या गटावर व्यक्तिगत व सामाईक दोन्ही खाती — "+L.map(k=>`खाते ${k.k} (${k.t}, लागवडीयोग्य ${R(k.C)} हे.${k.J?`, ${k.h[0]} खातेदार`:""})`).join("; "))}
  else if(!L[0].J)c.P++;
  else{c.J++;if(L.length>1){const pe=[...FN.get(r.farm)].filter(p=>p!==r.nm&&!mm(p,r.nm)),M=L.filter(k=>pe.length&&pe.every(p=>k.N.some(n=>mm(p,n))));if(M.length===1)L=M}
   const ns=uniq(L.map(k=>k.h[0]));
   if(ns.length>1){c.many++;T.push("तपासा: या गटावर एकापेक्षा जास्त सामाईक खाती — "+L.map(k=>`खाते ${k.k}: ${R(r.ar)} ÷ ${k.h[0]} = ${R(r.ar/k.h[0])} हे.`).join("; "))}
   else{x.h=ns[0];x.share=+(r.ar/x.h+1e-9).toFixed(4);c.sh++;T.push(`गटाचे ${R(r.ar)} हे. ÷ ${x.h} सहखातेदार`);
    if(L.length===1){const k=L[0];if(k.P>0)T.push(`खात्यातील पोटखराब ${R(k.P)} हे. धरले नाही`);if(r.ar>k.C+.0101)T.push(`तपासा: गटाचे क्षेत्र 8अ खात्याच्या लागवडीयोग्य क्षेत्रापेक्षा (${R(k.C)} हे.) जास्त आहे`)}
    const nt=uniq(L.flatMap(k=>k.h[1]));if(nt.length)T.push("तपासा: "+nt.join("; "))}}
  {const u=uniq(L.map(k=>k.k));x.kno=u.length===1&&/^\d{1,15}$/.test(dgt(u[0]))?+dgt(u[0]):u.join(", ")}
  /* पिकाचे नाव : ओळीचा गट पंचनाम्यात नसेल तर पीक कोणत्या गटाचे आहे ते कंसात */
  x.pik="";
  if(D){const hit=D.filter(d=>d.G.includes(r.gat)),pk=d=>d.t.loss&&!NOPIK.test(d.t.loss)?piks(d.t.loss):[];
   if(hit.length)x.pik=[...new Map(hit.flatMap(pk).map(p=>[p.toLowerCase(),p])).values()].join(", ");else x.pik=uniq(D.map(d=>{const p=pk(d).join(", ");return p&&(d.g?`${p} (गट ${d.g})`:p)}).filter(Boolean)).join("; ");
   (hit.length?hit:D).slice(0,3).forEach(d=>T.push(`पंचनामा: गट ${d.g}, ${typeof d.t.ar==="number"?R(d.t.ar)+" हे.":SP(d.t.ar)?SP(d.t.ar)+" हे.":"क्षेत्र दिलेले नाही"}${d.t.loss&&NOPIK.test(d.t.loss)?", "+d.t.loss:""}${d.t.jt?` (सामाईक नोंद, ${d.t.jt} नावे)`:""}`));if(!hit.length){c.nog++;T.push("हा गट पंचनाम्यात नाही")}}
  const nw=col?"Yes":"No";if(r.dmg&&r.dmg!==nw){T.push(`कॉलम ${A.o.dmg+1} मूळ फाइलमध्ये ${r.dmg} होते`);c[nw==="No"?"y2n":"n2y"]++}
  x.note=T.join(". ").replace(/\.\./g,".");x.mob=D?uniq(D.map(d=>d.t.mob).filter(Boolean)).join(", "):"";return x});
 const zero=v=>v===0||SP(v)==="0",pend=s=>rows.filter(x=>x.r.adv===s&&zero(x.r.amt)),zr=pend("Pending").concat(pend("Approved"));
 /* उत्पन्न दाखल्यासाठी गावाची यादी : आयडी, नाव, गट, क्षेत्र (सामाईक असेल तर हिस्सा). मोबाईल नंबर घेतला जात नाही */
 const NC=new Map();rr.forEach(r=>{const m=NC.get(r.fid)||NC.set(r.fid,new Map()).get(r.fid);m.set(r.nm,(m.get(r.nm)||0)+1)});
 const KG=new Map();rows.forEach((x,i)=>{const L=o8[i].L;x.kh=o8[i].st==="ok"&&L.length===1?L[0]:null;if(x.kh){const k=x.r.fid+"|"+x.kh.k;KG.set(k,(KG.get(k)||0)+x.r.ar)}});const seen=new Set(),list=[];
 rows.forEach(x=>{const r=x.r;if(!r.fid||!r.nm)return;const k=[r.fid,r.gatT,r.ar].join("|");
  /* तोच गट व तेच क्षेत्र दोनदा आले आणि बेरीज 8अ पेक्षा जास्त होत असेल, तर एकदाच मोजणे */
  if(seen.has(k)&&x.kh&&KG.get(r.fid+"|"+x.kh.k)>x.kh.C+.03)return;seen.add(k);
  const N=[...NC.get(r.fid)].sort((a,b)=>b[1]-a[1]).map(z=>z[0]);list.push({fid:r.fid,nm:N[0],en:N[1]||"",gat:r.gatT,area:R(x.share===null?r.ar:x.share),q:2,khate:x.kh?x.kh.k:"",joint:x.h>0})});
 /* पंचनाम्याची एक नोंद = एक मोजणी (सामाईक नोंदीत एक जरी नाव जुळले तरी जुळली) */
 const EN=new Map();res.forEach(d=>{const k=d.t.src||d.t;EN.set(k,Math.max(EN.get(k)||0,d.f?d.lv:0))});const ent=[0,0,0];EN.forEach(v=>ent[v]++);
 await tick(.97);return{A,rows,res,o8,ent,c,zr,list,nP:pend("Pending").length,nA:pend("Approved").length}}
/* ----- अंतिम एक्सेल : मूळ फाईलचे XML तसेच ठेवून फक्त आवश्यक बदल ----- */
const X=s=>String(s??"").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const colL=n=>{let s="";while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=(n-m-1)/26}return s},colN=s=>[...s].reduce((a,c)=>a*26+c.charCodeAt(0)-64,0);
const at=(s,k)=>{const m=new RegExp("(?:^|\\s)"+k+'="([^"]*)"').exec(s);return m?m[1]:null};
const setA=(s,k,v)=>{const re=new RegExp("(^|\\s)"+k+'="[^"]*"');return re.test(s)?s.replace(re,`$1${k}="${v}"`):s.replace(/\/?$/,m=>` ${k}="${v}"`+m)};
const inS=(ref,s,v)=>v===null||v===undefined||v===""?`<c r="${ref}" s="${s}"/>`:typeof v==="number"?`<c r="${ref}" s="${s}"><v>${v}</v></c>`:`<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`;
/* काही प्रोग्राम <x:row> असे नाव वापरतात किंवा सेलचा पत्ता (r="A1") लिहीत नाहीत : ते एक्सेलच्या नेहमीच्या पद्धतीत आणणे */
const plain=s=>{const m=/<([A-Za-z_][\w.-]*):(workbook|worksheet|styleSheet|Types|Relationships)[\s>]/.exec(s);if(m)s=s.replace(new RegExp(`(</?)${m[1]}:`,"g"),"$1").replace(new RegExp(`xmlns:${m[1]}=`),"xmlns=");
 if(/<worksheet[\s>]/.test(s)){s=s.replace(/<sheetData\s[^>]*[^\/]>/,"<sheetData>");if(/<c(?![^>]*\sr=)[\s>\/]/.test(s)||/<row(?![^>]*\sr=)[\s>\/]/.test(s)){let R=0;s=s.replace(/<row(\s[^>]*?)?(\/?)>((?:(?!<row[\s>\/])[\s\S])*?<\/row>)?/g,(m,a,e,b)=>{a=a||"";R=+at(a,"r")||R+1;if(!at(a,"r"))a=` r="${R}"`+a;if(e||!b)return`<row${a}${e}>${b||""}`;let C=0;return`<row${a}>`+b.replace(/<c(\s[^>]*?)?(\/?)>/g,(k,h,z)=>{h=h||"";const f=at(h,"r");C=f?colN(f.replace(/\d+/,"")):C+1;return f?k:`<c r="${colL(C)}${R}"${h}${z}>`})})}}return s};
/* बाहेरच्या दुसऱ्या फाईलवर अवलंबून असलेली सूत्रे : त्यांचा सध्याचा आकडा कायम ठेवणे. नाहीतर एक्सेलने पुन्हा गणित केल्यास बाधित क्षेत्र ० होऊ शकते */
const still=xml=>{const EX=/\[\d+\]/,SI=new Set();let n=0;for(const m of xml.matchAll(/<f\s([^>]*[^\/])>([^<]*)<\/f>/g))if(EX.test(m[2])&&at(m[1],"t")==="shared"&&at(m[1],"si"))SI.add(at(m[1],"si"));
 xml=xml.replace(/<f(\s[^>]*?)?(?:\/>|>([^<]*)<\/f>)/g,(m,a,t)=>{const x=EX.test(t||"")||SI.size&&SI.has(at(a||"","si"));if(x)n++;return x?"":m});return[xml,n]};
async function write(zip,O){const get=async p=>plain(await zip.file(p).async("string")),W="xl/workbook.xml",bad={m:"या एक्सेल फाईलची रचना वाचता आली नाही. फाईल कॉम्प्युटरवर Excel मध्ये उघडून “Save As → Excel Workbook (.xlsx)” करून पुन्हा द्या."};
 if(!zip.file(W)||!zip.file("xl/styles.xml"))throw bad;
 let wb=await get(W),rel=await get("xl/_rels/workbook.xml.rels"),ct=await get("[Content_Types].xml"),st=await get("xl/styles.xml");const A=O.A;
 const dec=s=>s.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,"&");
 const sh=[...wb.matchAll(/<sheet\s([^>]*?)\/?>/g)].find(m=>dec(at(m[1],"name")||"")===A.sheet);if(!sh)throw bad;
 const rl=[...rel.matchAll(/<Relationship\s([^>]*?)\/?>/g)].find(m=>at(m[1],"Id")===at(sh[1],"r:id"));if(!rl)throw bad;
 const tg=at(rl[1],"Target"),path=tg[0]==="/"?tg.slice(1):"xl/"+tg;let xml=await get(path);if(!/<sheetData>/.test(xml)||!/<cellXfs/.test(st))throw bad;
 /* शैली */
 st=st.replace(/<numFmts[^>]*\/>/,"");
 const addTo=(tag,items)=>{const m=new RegExp(`<${tag}([^>]*)>([\\s\\S]*?)</${tag}>`).exec(st);if(!m)throw bad;const ch=tag==="cellXfs"?"xf":tag.slice(0,-1),n=(m[2].match(new RegExp(`<${ch}[\\s/>]`,"g"))||[]).length;
  st=st.replace(m[0],()=>`<${tag}${m[1].replace(/count="\d+"/,`count="${n+items.length}"`)}>${m[2]}${items.join("")}</${tag}>`);return n};
 const fl=c=>`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor indexed="64"/></patternFill></fill>`,f0=addTo("fills",[fl("92D050"),fl("CCFFCC"),fl("D9E1F2")]);
 const n0=addTo("fonts",['<font><sz val="10"/><name val="Arial"/></font>','<font><b/><sz val="10"/><name val="Arial"/></font>','<font><b/><sz val="13"/><name val="Arial"/></font>']);
 const sd=s=>`<${s} style="thin"><color rgb="FFBFBFBF"/></${s}>`,b0=addTo("borders",[`<border>${["left","right","top","bottom"].map(sd).join("")}<diagonal/></border>`]);
 st=st.replace(/<dxf>[\s\S]*?<\/dxf>/g,d=>d.replace(/<fgColor rgb="([0-9A-Fa-f]{8})"\/>\s*<\/patternFill>/,'<fgColor rgb="$1"/><bgColor rgb="$1"/></patternFill>'));
 const cx=/<cellXfs[^>]*>([\s\S]*?)<\/cellXfs>/.exec(st)[1].match(/<xf\s[^>]*?\/>|<xf\s[^>]*?>[\s\S]*?<\/xf>/g),NX=[],nid=x=>{let i=NX.indexOf(x);if(i<0)i=NX.push(x)-1;return cx.length+i};
 let nf=/<numFmt [^>]*formatCode="0\.0000"[^>]*>/.exec(st);nf=nf?at(nf[0],"numFmtId"):null;
 if(!nf){nf="190";const it='<numFmt numFmtId="190" formatCode="0.0000"/>';if(/<numFmts/.test(st))addTo("numFmts",[it]);else st=st.replace("<fonts",`<numFmts count="1">${it}</numFmts><fonts`)}
 const mk=(font,fill,num,al)=>nid(`<xf numFmtId="${num}" fontId="${font}" fillId="${fill}" borderId="${b0}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment ${al}/></xf>`);
 const tc=new Map(),tint=(s,col)=>{const k=s+"|"+col;if(tc.has(k))return tc.get(k);let x=cx[+s]||cx[0],h=/^<xf\s([^>]*?)(\/?)>/.exec(x),a=setA(setA(h[1].trim(),"fillId",f0+(col===2?0:1)),"applyFill","1");const v=nid(`<xf ${a}${h[2]}>`+x.slice(h[0].length));tc.set(k,v);return v};
 const VT='vertical="top"',HC='horizontal="center" vertical="center" wrapText="1"',sH=mk(n0+1,f0+2,0,HC),sT=mk(n0,0,49,VT),sW=mk(n0,0,0,'vertical="top" wrapText="1"'),sN=mk(n0,0,2,VT),sN4=mk(n0,0,nf,VT),sG=mk(n0,0,0,VT),sK=mk(n0,0,0,'horizontal="left" vertical="top"'),sB=mk(n0+1,0,0,VT),s1=mk(n0,f0,0,VT),s2=mk(n0,f0+1,0,VT),sTi=nid(`<xf numFmtId="0" fontId="${n0+2}" fillId="0" borderId="0" xfId="0" applyFont="1"/>`);
 /* मुख्य शीट */
 const KF=O.kf,q=A.last,q2=q+(KF?1:0),cL=[1,2,3,4,5,6].map(i=>colL(q2+i)),dm=colL(A.o.dmg+1),ar=colL(A.o.ar+1),M=new Map(O.rows.map(x=>[x.r.row,x]));let done=0,hd=0;const[xv,ext]=still(xml);xml=xv;
 const HT=["8अ खाते क्रमांक","मूळ गट क्रमांक (8अ)","खाते प्रकार (8अ)","(त्या गटाचे लागवडीयोग्य क्षेत्र) / (एकूण सहखातेदार) = खातेदाराच्या हिश्श्याचे क्षेत्र (हे.)","पिकाचे नाव","इतर माहिती"];
 xml=xml.replace(/<row\s([^>]*?)>([\s\S]*?)<\/row>/g,(m,a,body)=>{const r=+at(a,"r");if(!r||a.endsWith("/"))return m;
  if(r===A.head){hd=1;a=setA(setA(a.replace(/\s?spans="[^"]*"/,""),"ht","115"),"customHeight","1");const s=at((/<c\s([^>]*)>/.exec(body)||["",""])[1],"s")||sH;return `<row ${a}>${body}${KF?inS(colL(q+1)+r,s,"शेरा"):""}${HT.map((t,i)=>inS(cL[i]+r,s,t)).join("")}</row>`}
  const x=M.get(r);if(!x)return m;done++;a=a.replace(/\s?spans="[^"]*"/,"");if(at(a,"customHeight")!=="1")a=a.replace(/\sht="[^"]*"/,"");let sawD=0;
  body=body.replace(/<c\s([^>]*?)(\/>|>[\s\S]*?<\/c>)/g,(cm,ca,rest)=>{const ref=at(ca,"r"),L=ref?ref.replace(/\d+/,""):"";let s=at(ca,"s")||"0";if(colN(L)>q)return"";if(x.col)s=tint(s,x.col);
   if(L===dm){sawD=1;return inS(ref,s,x.yes?"Yes":"No")}return x.col?`<c ${setA(ca,"s",s)}${rest}`:cm});
  /* रकाना मूळ फाईलमध्ये रिकामा (सेलच नसलेला) असेल तर योग्य जागी तो तयार करणे */
  const put=(L,v,S0)=>{const D=colN(L);let p=0,s="0",hit=0;const nb=body.replace(/<c\s([^>]*?)(\/>|>[\s\S]*?<\/c>)/g,(cm,ca,_,o)=>{const C=colN((at(ca,"r")||"").replace(/\d+/,""));if(C===D){hit=1;return inS(L+r,at(ca,"s")||"0",v)}if(C<D){p=o+cm.length;s=at(ca,"s")||"0"}return cm});body=hit?nb:body.slice(0,p)+inS(L+r,S0||s,v)+body.slice(p)};
  if(!sawD)put(dm,x.yes?"Yes":"No");
  if(KF&&x.fl)for(const k in x.fl){put(colL(A.ac[k][0]+1),x.fl[k][0],sN);put(colL(A.ac[k][1]+1),x.fl[k][1],sN)}
  const sh=x.share===null?inS(cL[3]+r,sN,null):(z=>`<c r="${cL[3]+r}" s="${z?sN:sN4}"><f>ROUND(${ar+r}/${x.h},${z?2:4})</f><v>${z||x.share}</v></c>`)(r2(x.r.ar/x.h));
  return `<row ${a}>${body}${KF?inS(colL(q+1)+r,sW,x.rm):""}${inS(cL[0]+r,typeof x.kno==="number"?sK:sW,x.kno)}${inS(cL[1]+r,sT,x.gat)}${inS(cL[2]+r,sW,x.typ)}${sh}${inS(cL[4]+r,sW,x.pik)}${inS(cL[5]+r,sW,x.note)}</row>`});
 if(done!==O.rows.length||!hd)throw bad;
 const lastR=Math.max(...O.rows.map(x=>x.r.row));xml=xml.replace(/<dimension ref="[^"]*"\/>/,`<dimension ref="A1:${cL[5]}${lastR}"/>`);
 const cw=(KF?[46]:[]).concat([11,10,18,18,26,60]).map((w,i)=>`<col min="${q+1+i}" max="${q+1+i}" width="${w}" customWidth="1"/>`).join("");
 const cm=/<cols>([\s\S]*?)<\/cols>/.exec(xml);if(cm){const ks=(cm[1].match(/<col\s[^>]*?\/>/g)||[]).map(x=>+at(x,"min")>q?"":+at(x,"max")>q?setA(x.slice(5,-2),"max",q).replace(/^/,"<col ")+"/>":x).join("");xml=xml.replace(cm[0],()=>`<cols>${ks}${cw}</cols>`)}else xml=xml.replace("<sheetData>",`<cols>${cw}</cols><sheetData>`);
 zip.file(path,xml);
 /* इतर दोन शीट */
 const NS='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
 const c=O.c,S=[],RN="रेफरन्स शीट",ZN="रक्कम मिळाली नाही",sec=(t,u,L)=>{S.push([[t,sH],[u,sH]]);L.forEach(l=>S.push([[l[0],l[2]||sG],[l[1],l[2]||sG]]));S.push([])};
 const lv=k=>O.ent[k];S.push([["रंगांचा अर्थ व आकडे",sTi]]);
 sec(RN+" — रंग","ओळी",[["हिरवा — पंचनामा यादीतील नाव तंतोतंत जुळले",c.g,s1],["फिकट हिरवा — नाव थोड्या फरकाने जुळले",c.l,s2],["मूळ रंग — पंचनामा यादीत जुळले नाही",c.n],["एकूण",O.rows.length,sB]]);
 sec(RN+` — कॉलम ${q2+3} खाते प्रकार (8अ)`,"ओळी",[["व्यक्तिगत / अज्ञान पालक (अ.पा.क.) खाते",c.P],["सामाईक / संयुक्त खाते",c.J],["गटावर दोन्ही प्रकारची खाती, ठरवता आले नाही",c.mix],["8अ मध्ये नाव व गट एकत्र सापडले नाही",c.no8],["एकूण",O.rows.length,sB]]);
 sec("पंचनामा यादी जुळणी","नोंदी",[["तंतोतंत जुळले",lv(2),s1],["थोड्या फरकाने जुळले",lv(1),s2],["जुळले नाही",lv(0)],["एकूण",O.ent[0]+O.ent[1]+O.ent[2],sB]]);
 sec(RN+` — कॉलम ${A.o.dmg+1} Parcel Damaged`,"ओळी",[["Yes — हिरवी किंवा फिकट हिरवी ओळ",c.g+c.l],...(KF?[["Yes — पंचनामा यादीत नाव नाही, सामाईक खात्यात ₹5,000 जमा",KF.y5]]:[]),["No — रंग न बदललेली ओळ",c.n-(KF?KF.y5:0)]]);
 if(KF)KF.sum.forEach(x=>sec(x[0],x[1],x[2]));
 sec(RN+` — कॉलम ${q2+4} खातेदाराचा हिस्सा`,"ओळी",[["हिस्सा काढलेल्या ओळी",c.sh],[`सामाईक, पण एकापेक्षा जास्त खाती असल्याने रिकाम्या ओळी (कॉलम ${q2+6} पहा)`,c.many]]);
 sec(ZN,"ओळी",[["Pending, रक्कम 0",O.nP],["Approved, रक्कम 0",O.nA]]);
 if(KF)KF.txt.forEach(t=>S.push([[t,sW]]));S.push([[`कॉलम ${q2+4} = त्या गटाचे लागवडीयोग्य क्षेत्र (कॉलम ${A.o.ar+1}) ÷ 8अ खात्यातील एकूण सहखातेदार. सर्वांचा हिस्सा समान धरला आहे.`,sW]],[["पोटखराब क्षेत्र आणि खात्यातील इतर गटांचे क्षेत्र धरलेले नाही.",sW]]);
 const rowsX=S2=>S2.map((r,i)=>r.length?`<row r="${i+1}">${r.map((v,j)=>inS(colL(j+1)+(i+1),v[1],v[0])).join("")}</row>`:"").join("");
 const sum=`${NS}<cols><col min="1" max="1" width="66" customWidth="1"/><col min="2" max="2" width="14" customWidth="1"/></cols><sheetData>${rowsX(S)}</sheetData></worksheet>`;
 const zh=["अ.क्र.","Farmer ID","Farmer Name","Survey No.","मूळ गट क्रमांक (8अ)","Farm Area (Ha)","Advance Payment","Advance Disbursed (₹)","खाते प्रकार (8अ)","पंचनामा यादीत आहे का","मोबाईल (पंचनामा यादीतून)","Panchnama ID","Farm ID"];
 const zs=[zh.map(h=>[h,sH])].concat(O.zr.map((x,i)=>[[i+1,sG],[x.r.fid,sT],[x.r.nm,sG],[x.r.gatT,sT],[x.gat,sT],[x.r.ar,sN],[x.r.adv,sG],[0,sG],[x.typ,sG],[x.col?"होय":"नाही",sG],[x.mob,sT],[x.r.pid,sT],[x.r.farm,sT]]));
 const zx=`${NS}<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${[7,15,34,10,18,11,13,13,24,13,24,14,18].map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${rowsX(zs)}</sheetData><autoFilter ref="A1:M${zs.length}"/></worksheet>`;
 zip.file("xl/worksheets/tbdm1.xml",sum);zip.file("xl/worksheets/tbdm2.xml",zx);
 /* ४थी शीट : फळपिके (रेफरन्स शीटमध्ये बदल नाही) */
 const FT=O.fr=fruitF(O),fh=["अ.क्र.","Farmer ID","Farmer Name (तहसील शीट)","Survey No. (तहसील शीट)","पंचनामा Sr No","शेतकऱ्याचे नाव (पंचनामा)","Gat Number (पंचनामा)","पंचनाम्यातील सर्व पिके","फळपीक","फळपिके लागवड क्षेत्र Sown Area (हे.)","फळपिके बाधित क्षेत्र Affected Area (हे.)","पंचनाम्यातील सर्व पिकांचे क्षेत्र (हे.)","शेरा"],fs=[fh.map(h=>[h,sH])].concat(FT.L.map(r=>r.map((v,j)=>[v,j===0?sG:j>=9&&j<=11?sN:j===1||j===3||j===6?sT:sW]))),fe=fs.length;if(!FT.L.length)fs.push([["पंचनामा यादीत फळपिके आढळली नाहीत",sG]]);
 let fr=rowsX(fs);if(FT.L.length){const q=fe+1,sm=j=>+FT.L.reduce((s,r)=>s+(+r[j]||0),0).toFixed(4);fr+=`<row r="${q}">${inS("A"+q,sB,"एकूण")}${["J","K","L"].map((c,i)=>`<c r="${c}${q}" s="${sN}"><f>SUM(${c}2:${c}${fe})</f><v>${sm(9+i)}</v></c>`).join("")}</row>`}
 zip.file("xl/worksheets/tbdm3.xml",`${NS}<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${[7,15,30,14,10,34,18,28,28,14,14,14,46].map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${fr}</sheetData>${FT.L.length?`<autoFilter ref="A1:M${fe}"/>`:""}</worksheet>`);
 const ov=n=>`<Override PartName="/xl/worksheets/${n}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`;ct=ct.replace("</Types>",ov("tbdm1")+ov("tbdm2")+ov("tbdm3")+"</Types>");
 const rr=n=>`<Relationship Id="rIdTb${n}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/tbdm${n}.xml"/>`;rel=rel.replace("</Relationships>",rr(1)+rr(2)+rr(3)+"</Relationships>");
 const ids=[...wb.matchAll(/sheetId="(\d+)"/g)].map(m=>+m[1]),mx=Math.max(...ids),old=at(sh[1],"name");
 wb=wb.replace(sh[0],()=>sh[0].replace(`name="${old}"`,`name="${RN}"`)).replace("</sheets>",`<sheet name="सारांश" sheetId="${mx+1}" r:id="rIdTb1"/><sheet name="${ZN}" sheetId="${mx+2}" r:id="rIdTb2"/><sheet name="फळपिके" sheetId="${mx+3}" r:id="rIdTb3"/></sheets>`)
  .replace(/<definedName\b[^>]*>[^<]*<\/definedName>/g,m=>m.split(`'${old}'!`).join(`'${RN}'!`).split(`>${old}!`).join(`>'${RN}'!`));
 st=st.replace(/<cellXfs([^>]*)>([\s\S]*?)<\/cellXfs>/,(m,a,b)=>`<cellXfs${a.replace(/count="\d+"/,`count="${cx.length+NX.length}"`)}>${b}${NX.join("")}</cellXfs>`);
 if(ext){const drop=re=>{for(const m of [...rel.matchAll(/<Relationship\s([^>]*?)\/?>/g)])if(re.test(at(m[1],"Type")||"")){const t=at(m[1],"Target"),p=t[0]==="/"?t.slice(1):"xl/"+t;rel=rel.replace(m[0],"");zip.remove(p);zip.remove(p.replace(/([^/]+)$/,"_rels/$1.rels"));ct=ct.replace(new RegExp(`<Override[^>]*PartName="/${p.replace(/[.\\/]/g,"\\$&")}"[^>]*/>`),"")}};
  drop(/\/calcChain$/);let left=/<definedName\b[^>]*>[^<]*\[\d+\]/.test(wb);for(const p of Object.keys(zip.files))if(!left&&/^xl\/(worksheets|charts)\/[^/]+\.xml$/.test(p)&&p!==path)left=/\[\d+\]/.test(await get(p));
  if(!left&&!/<dataValidations|<conditionalFormatting/.test(xml)){wb=wb.replace(/<externalReferences>[\s\S]*?<\/externalReferences>/,"");drop(/\/externalLink$/)}}
  if(!/<workbook[^>]*xmlns:r=/.test(wb))wb=wb.replace(/<workbook(?=[\s>])/,'<workbook xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"');
 zip.file(W,wb);zip.file("xl/_rels/workbook.xml.rels",rel);zip.file("[Content_Types].xml",ct);zip.file("xl/styles.xml",st);
 return zip}
const sameVil=(a,b)=>{a=SP(a);b=SP(b);if(!a||!b)return true;const da=/[\u0900-\u097f]/.test(a),db=/[\u0900-\u097f]/.test(b);if(da&&db)return mt(a.replace(/\s/g,""),b.replace(/\s/g,""))>0;if(da)[a,b]=[b,a];a=a.replace(/\s/g,"");b=b.replace(/\s/g,"");return da||db?tk(a,b)[0]>0||sim(a,b)>.7:ratio(a.toLowerCase(),b.toLowerCase())>=.75};
/* आधीची यादी + नवीन यादी : नवीन यादीत नसलेले (उदा. फार्मर आयडी नसलेले) शेतकरी तसेच राहतात */
function merge(old,nw){const F=new Set(nw.map(r=>r.fid)),G=new Map(),EN=new Map();nw.forEach(r=>(G.get(r.gat)||G.set(r.gat,new Set()).get(r.gat)).add(r.nm));
 old.forEach(r=>{const f=SP(r.fid);if(f&&F.has(f)&&r.en&&r.en!==r.nm&&!EN.has(f))EN.set(f,r.en)});
 const keep=old.filter(r=>{const f=SP(r.fid);if(f)return !F.has(f);return !uniq(dgt(r.gat).split(/[,\s]+/).map(base).filter(Boolean)).some(g=>[...(G.get(g)||[])].some(n=>mm(n,SP(r.nm))===2))});
 return{rows:nw.map(r=>r.en||!EN.has(r.fid)?r:{...r,en:EN.get(r.fid)}).concat(keep),keep:keep.length}}
/* ===== 📁 पंचनामा यादी → फळपीक यादी : पिकांची ओळख (इंग्रजी / मराठी, वेगवेगळे स्पेलिंग) ===== */
const FRL=[["लिंबू","LEMON","lemon lime limbu limboo nimbu limbuni limboni limoni kagdi kagadi कागदी लिंबू लिंबोणी लिंबुणी निंबू निंबोणी"],["डाळिंब","POMEGRANATE","pomegranate dalimb dalinb salinb dalimba anar डाळिंब दाळिंब डाळींब अनार"],["द्राक्षे","GRAPES","grape grapes grapse grips draksh draksha drakshe द्राक्ष द्राक्षे द्राक्षबाग"],["पेरू","GUAVA","peru guava guva amrud पेरू पेरु"],["केळी","BANANA","keli kele kela banana केळी केळ केली"],["सीताफळ","CUSTARD APPLE","sitafal sitaphal sitafhal seetafal seetaphal shitafal custardapple सीताफळ सिताफळ"],["संत्रा","ORANGE","santra santri santre orange संत्रा संत्री संत्रे"],["मोसंबी","SWEET LIME","mosambi mosambe mosmbi musambi sweetlime मोसंबी मोसंबि"],["आंबा","MANGO","amba aamba mango आंबा आंबे अंबा"],["बोर","BER","bor ber बोर बोरे"],["जांभूळ","JAMUN","jambhul jambul jamun जांभूळ जांभळ"],["चिकू","SAPOTA","chiku chikoo chikku sapota चिकू चिक्कू"],["पपई","PAPAYA","papai papaya papaiya पपई पपया"],["आवळा","AMLA","awala avala avla amla aonla आवळा आवळे"],["नारळ","COCONUT","naral coconut नारळ"],["अंजीर","FIG","anjir anjeer fig अंजीर"],["ड्रॅगन फ्रूट","DRAGON FRUIT","dragon dragonfruit dragonfrut ड्रॅगन ड्रॅगनफ्रूट ड्रॅगनफ्रुट"],["चिंच","TAMARIND","chinch chincha tamarind चिंच"],["फणस","JACKFRUIT","fanas phanas jackfruit फणस"],["काजू","CASHEW","kaju cashew काजू"],["सुपारी","ARECANUT","supari arecanut सुपारी"],["शेवगा","DRUMSTICK","shevga shevaga drumstick शेवगा"],["सफरचंद","APPLE","apple safarchand सफरचंद"],["स्ट्रॉबेरी","STRAWBERRY","strawberry स्ट्रॉबेरी"],["फळबाग (नाव नाही)","FRUIT","falbag phalbag falbaug phalbaug falpik falpike phalpike fruit fruits orchard फळबाग फळपीक फळपिके फळझाडे फळे"]];
const FRM=new Map(),FRF=new Map(FRL.map(x=>[x[0],x[0].includes("(")?x[0]:`${x[0]} (${x[1]})`]));FRL.forEach(x=>x[2].split(" ").forEach(w=>FRM.set(/[a-z]/.test(w)?w:vn(w),x[0])));
const OTM=new Set([...PK].filter(w=>!/\s/.test(w)).map(w=>/[a-z]/i.test(w)?w:vn(w)).concat("suryphul suryaphul suryafhul shugar shugarcan cotta coton kotton cottan turr maze mazie kapashi mahogany mohgani mohogani sagwan sagvan teak nilgiri bamboo bambu cane redgram greengram horsegram kothmir paddy til kardi javas linseed erandi jute tag shimla dhobli kakadi salgam ratale suran pumpkin turmeric dhan pik crop crops kharif rabbi rabi pike".split(" "),"महोगनी सागवान निलगिरी बांबू पीक पिके पिक खरीप रब्बी".split(" ").map(w=>vn(w))));
const SKW=/^(व|आणि|and|हे|हेक्टर|आर|ha|hec|hect|hectare|hectares|are|r|इतर|other|बाग|bag|baug|क्षेत्र|area|na|nil|no|none)$/i;
const crK=memo(w=>{const e=/[a-z]/i.test(w),k=e?w.toLowerCase():vn(w);if(FRM.has(k))return["f",FRM.get(k)];if(OTM.has(k))return["o",w];if(NOPIK.test(w)||SKW.test(w)||[...k].length<2)return["",""];
 /* थोडे चुकलेले स्पेलिंग : पहिले अक्षर तेच व जवळचे नाव */
 if(k.length>=4){let b=0,t=null;const go=(m,f)=>{for(const x of m){const a=f?x[0]:x;if(a.length<4||a[0]!==k[0]||e!==/[a-z]/.test(a))continue;const q=ratio(k,a);if(q>b){b=q;t=f?["f",x[1],1]:["o",w,1]}}};go(FRM,1);go(OTM,0);if(t&&b>=(k.length>=5?.8:.85))return t}
 return["u",w]});
/* पिकांचा मजकूर → फळपिके, इतर पिके, न ओळखलेली ; प्रत्येक पिकाचे क्षेत्र मजकुरात लिहिले असेल (लिंबू 0.40, मका 0.60) तर तेही */
function crops(v){const s=dgt(SP(v)).replace(/custard\s+apple/gi,"custardapple").replace(/sweet\s+lime/gi,"sweetlime").replace(/dragon\s+fr\w+/gi,"dragonfruit").replace(/sugar\s+can(e?)/gi,"sugarcane").replace(/ड्रॅगन\s+\S+/g,"ड्रॅगन").replace(/कागदी\s+(?=लिं)/g,"").replace(/kag[a]?di\s+(?=l)/gi,"");
 const F=[],O=[],U=[],G=[],Q=[],N=[];for(const m of s.matchAll(/(\d*\.\d+|\d+(?=\s*(?:हे|ha\b|hec|आर|r\b)))\s*(आर|r\b|are\b)?|[A-Za-z]+|[\u0900-\u097f]+/gi)){if(m[1]!==undefined){N.push(+m[1]/(m[2]?100:1));continue}
  const w=m[0],[k,n,g]=crK(w);if(!k)continue;Q.push([k,n]);const L=k==="f"?F:k==="o"?O:U,z=k==="f"?n:w.toUpperCase();if(!L.includes(z))L.push(z);if(g&&k==="f")G.push(`${w.toUpperCase()} = ${n}`)}
 let fa=null;if(N.length&&N.length===Q.length&&F.length){fa=0;Q.forEach((x,i)=>{if(x[0]==="f")fa+=N[i]});fa=+fa.toFixed(4)}
 return{F,O,U,G,fa,mix:F.length>0&&O.length+U.length>0,ft:F.map(x=>FRF.get(x)).join(", ")}}
/* क्षेत्र : 0.80, "0.80 हे.", 1-20 (हे-आर) ; रकाना आर / गुंठे / एकर मध्ये असेल तर हेक्टर */
const arN=(v,u)=>{if(v==null||v==="")return null;let n=typeof v==="number"?v:NaN;if(isNaN(n)){const t=dgt(SP(v)),m=/^(\d+)\s*[-–:]\s*(\d{1,2})$/.exec(t);n=m?+m[1]+ +m[2]/100:parseFloat((/\d*\.?\d+/.exec(t.replace(/,/g,""))||[])[0])}return n>0?+(n*(u||1)).toFixed(4):null};
const unit=h=>/हेक्टर|hect|\bha\b|हे\.? ?आर|हे\./.test(h)?1:/\bacres?\b|एकर/.test(h)?.4047:/गुंठे|गुंठा|guntha/.test(h)?.0101:/(^|[\s(])(आर|are|r)($|[\s).])/.test(h)?.01:1;
const PH={nm:/farmer.*name|name.*farmer|holder.*name|beneficiary|^name\b|शेतक(ऱ्या|री|र्‍या|र्या).*नाव|खातेदार.*नाव|लाभार्थी|^(पूर्ण |संपूर्ण )?नाव/,gat:/\b(gat|gut|gata|group|survey|khasra)\b|^s\.? ?no\.?$|गट|सर्व्हे|सर्वे|स\.? ?नं/,vil:/village|^गाव|गावाचे|मौजे/,tal:/taluka|tahsil|tehsil|तालुका/,sr:/^(sr|s)\.? ?(no|number)|^serial|^अ\.? ?(क्र|नं)|^अनु|क्रमांक$/,crop:/crop|loss|पीक|पिक|फळ|नुकसानीचा/};
/* पंचनामा यादी : कोणताही फॉर्मॅट. कॉलम नावावरून, आणि पिकांचा कॉलम त्यातील मजकुरावरूनही ओळखला जातो */
function readP(shs,fn){const out=[];let no="";for(const[sn,rows]of shs){if(!rows.length)continue;if(headAt(rows,T1)){no=no||"ही तहसीलची शीट आहे. पंचनामा यादी द्या.";continue}if(headAt(rows,T2)&&!headAt(rows,T3)){no=no||"हा गावाचा ८-अ आहे. पंचनामा यादी द्या.";continue}
  let hi=-1,H=[],bs=0;for(let i=0;i<Math.min(rows.length,20);i++){const h=(rows[i]||[]).map(low),s=(h.some(x=>x.length<90&&PH.nm.test(x))?3:0)+["gat","vil","tal","sr","crop"].filter(k=>h.some(x=>x.length<90&&PH[k].test(x))).length+(h.some(x=>/area|क्षेत्र/.test(x))?1:0);if(h.filter(Boolean).length>=3&&s>bs){bs=s;hi=i;H=h}}
  if(bs<4||!H.some(x=>PH.nm.test(x))){no=no||"या फाईलमध्ये “शेतकऱ्याचे नाव” व “पीक” हे कॉलम सापडले नाहीत.";continue}
  const jn=(()=>{const a=H.map((x,j)=>PH.nm.test(x)&&!/bank|बँक|village|गाव|father|crop/.test(x)?j:-1).filter(j=>j>=0);return a.length?a[0]:H.findIndex(x=>PH.nm.test(x))})();
  /* दोन ओळींचे शीर्षक (वर "क्षेत्र", खाली "लागवड / बाधित") */
  let st=hi+1;const n2=(rows[st]||[]).map(low);if(n2.filter(Boolean).length&&!n2[jn]&&!n2.some(x=>/^[\d०-९]{1,4}$/.test(x))){let up="";const W=Math.max(H.length,n2.length);for(let j=0;j<W;j++){up=H[j]||(n2[j]?up:"");if(n2[j])H[j]=(up+" "+n2[j]).trim()}st++}
  const col=k=>H.findIndex((x,j)=>j!==jn&&x&&PH[k].test(x)),jg=H.findIndex((x,j)=>j!==jn&&PH.gat.test(x)&&!/area|क्षेत्र/.test(x)),jv=col("vil"),jt=col("tal"),js=H.findIndex(x=>PH.sr.test(x)&&!PH.gat.test(x)),B=rows.slice(st),W=Math.max(...B.slice(0,400).map(r=>(r||[]).length),H.length);
  const isA=j=>/area|hectare|क्षेत्र|हेक्टर/.test(H[j]||"")&&!/amount|रक्कम|rate|दर\b/.test(H[j]),C=[],K=[];
  for(let j=0;j<W;j++){if([jn,jg,jv,jt,js].includes(j)||/bank|बँक|address|पत्ता/.test(H[j]||""))continue;let n=0,c=0,nu=0;for(const r of B){const v=r&&r[j];if(v==null||SP(v)==="")continue;n++;if(typeof v==="number"||/^[\d०-९.\s]+$/.test(v))nu++;else{const q=crops(v);if(q.F.length||q.O.length)c++}}
   const hc=crops(H[j]||"");
   if(n&&c/n>=.5||n&&PH.crop.test(H[j]||"")&&c/n>=.2)C.push(j);else if(n&&nu/n>=.8&&hc.F.length+hc.O.length===1&&!isA(j)&&!PH.crop.test((H[j]||"").replace(/फळ/g,"")))K.push([j,H[j]]);else if(n&&nu/n>=.8&&isA(j)&&hc.F.length===1&&!C.length)K.push([j,H[j]])}
  if(!C.length&&!K.length){no=no||"या फाईलमध्ये पिकांच्या नावांचा कॉलम सापडला नाही.";continue}
  const kj=new Set(K.map(x=>x[0])),AJ=[];H.forEach((x,j)=>{if(!isA(j)||kj.has(j)||C.includes(j))return;AJ.push([j,/affect|damage|loss|बाधित|नुकसान/.test(x)?1:0,unit(x),/total|एकूण|लागवड|sown/.test(x)?1:0])});
  /* पीक १, क्षेत्र १, पीक २, क्षेत्र २ */
  const pr=C.length>1?C.map((j,i)=>AJ.find(a=>a[0]>j&&(i===C.length-1||a[0]<C[i+1]))):[],pair=pr.length>1&&pr.every(Boolean);
  let vh="",th="";const hs=rows.slice(0,hi).flat().map(SP).filter(Boolean).concat(SP(sn));for(const x of hs){let m=/(?:मौजे|गाव|village)\s*[:：-]?\s*([\u0900-\u097fA-Za-z]+)/i.exec(x);if(m&&!vh&&!/^(चे|यादी|निहाय)/.test(m[1]))vh=m[1];m=/(?:ता\.?|तालुका|taluka|tal\.?)\s*[:：-]?\s*([\u0900-\u097f]{3,}|[A-Za-z]{4,})/i.exec(x);if(m&&!th)th=m[1]}
  const mx=j=>{const M=new Map();if(j>=0)B.forEach(r=>{const v=SP(r&&r[j]);if(v)M.set(v,(M.get(v)||0)+1)});return([...M].sort((a,b)=>b[1]-a[1])[0]||[""])[0]};vh=mx(jv)||vh;th=mx(jt)||th;let p=null,cnt=0;const R0=[];
  B.forEach(r=>{r=r||[];let nm=SP(r[jn]);const txt=C.map(j=>SP(r[j])).filter(Boolean).join(", ");if(/^(grand |sub )?total|^एकूण|^बेरीज/i.test(nm)||r.slice(0,3).some(x=>/^(एकूण|total)/i.test(SP(x)))&&!txt)return;
   if(nm&&(PH.nm.test(low(nm))||!/[A-Za-z\u0900-\u097f]/.test(nm)))return;const more=!nm;if(more&&!(p&&(txt||K.some(k=>arN(r[k[0]])))))return;
   const A=t=>{for(const a of AJ)if(a[1]===t){const v=arN(r[a[0]],a[2]);if(v)return v}return null};
   const x={sr:more?p.sr:js>=0&&SP(r[js])!==""?r[js]:String(++cnt),nm:more?p.nm:nm,vil:SP(r[jv])||more&&p.vil||vh,tal:SP(r[jt])||th,gat:jg<0?"":SP(gTx(r[jg]))||(more?p.gat:""),txt,af:A(1),to:A(0)};if(!more)p=x;let q;
   if(K.length){const y=K.map(k=>[k[1],arN(r[k[0]],unit(k[1]))]).filter(k=>k[1]);x.txt=[txt].concat(y.map(k=>`${SP(crops(k[0]).F[0]||crops(k[0]).O[0]||k[0])} ${k[1]}`)).filter(Boolean).join(", ");q=crops(x.txt);if(!txt&&q.F.length)q.fa=+y.reduce((s,k)=>s+(crops(k[0]).F.length?k[1]:0),0).toFixed(4)}
   else q=crops(txt);
   if(pair){let f=0,ok=1,has=0;C.forEach((j,i)=>{const z=crops(r[j]),v=arN(r[pr[i][0]],pr[i][2]);if(z.F.length){has=1;if(v&&!z.mix)f+=v;else ok=0}});if(has&&ok)q={...q,fa:+f.toFixed(4)};x.af=x.to=null;const s=pr.reduce((t,a)=>t+(arN(r[a[0]],a[2])||0),0);if(s)x[pr[0][1]?"af":"to"]=+s.toFixed(4)}
   if(q.fa)q={...q,fa:R2(q.fa)};if(x.af)x.af=R2(x.af);if(x.to)x.to=R2(x.to);x.q=q;x.ar=x.af||x.to;R0.push(x)});
  if(R0.length)out.push({rows:R0,af:R0.some(x=>x.af),fn})}
 if(!out.length)throw{m:no||"या फाईलमध्ये पंचनामा यादी सापडली नाही."};return out}
/* गावाप्रमाणे : फळपीक असलेल्याच नोंदी ; + मिश्र पिके ; + न ओळखलेली नावे */
function fruitBook(parts,mrV){const V=new Map(),U=new Map(),G=new Set();let all=0;for(const P of parts)for(const x of P.rows){all++;x.q.U.forEach(w=>(U.get(w)||U.set(w,[]).get(w)).push(x));if(!x.q.F.length)continue;x.q.G.forEach(g=>G.add(g));const k=x.vil.toLowerCase().replace(/\s+/g,"");let v=V.get(k);if(!v)V.set(k,v={v:mrV(x.vil,P.fn)||x.vil||"",ta:x.tal?mrV(x.tal,P.fn,1)||x.tal:"",L:[],af:0,to:0});v.L.push(x);if(x.af)v.af++;else if(x.to)v.to++}
 const S=[],used=new Set(),nmS=n=>{let k=n.replace(/[\[\]:*?\/\\']/g," ").trim().slice(0,28)||"गाव",i=2;while(used.has(k))k=n.slice(0,25)+" "+i++;used.add(k);return k};used.add("मिश्र पिके");const MX=[];
 for(const v of V.values()){v.mix=v.L.filter(x=>x.q.mix).length;v.L.forEach(x=>{if(x.q.mix)MX.push([v,x])});
  S.push({n:nmS(v.v||"फळपीक यादी"),t:`${v.v?`मौजे ${v.v}${v.ta?`, ता. ${v.ta}`:""} — `:""}फळबाग पिके असलेले शेतकरी`,h:["अ.क्र.","मूळ यादीतील Sr No","Farmers Taluka","Farmers Village","Name Of The Farmer","Gat Number","फळबाग पीक",v.af&&v.to?"Affected / Total Area Hectares":v.af||!v.to?"Affected Area Hectares":"Total Area Hectares"],w:[7,11,13,14,36,20,32,13],l:[4,6],g:6,sum:7,r:v.L.map((x,i)=>[i+1,srN(x.sr),x.tal,x.vil,x.nm,x.gat,x.q.ft,x.q.fa||x.ar])})}
 S.push({n:"मिश्र पिके",t:"फळबागेसोबत इतर पिके असलेले (मिश्र पीक) शेतकरी",h:["अ.क्र.","गाव","मूळ यादीतील Sr No","Name Of The Farmer","Gat Number","मूळ यादीतील पिके","फळबाग पीक","इतर पिके","सर्व पिकांचे क्षेत्र (हे.)","त्यापैकी फळबाग क्षेत्र (हे.)"],w:[7,14,11,36,20,30,32,26,13,13],l:[3,5,6,7],g:6,sum:8,nt:"“त्यापैकी फळबाग क्षेत्र” रिकामे : मूळ पंचनामा यादीत फळबागेचे वेगळे क्षेत्र लिहिलेले नाही.",r:MX.map(([v,x],i)=>[i+1,v.v,srN(x.sr),x.nm,x.gat,x.q.F.length&&x.txt,x.q.ft,x.q.O.concat(x.q.U).join(", "),x.ar,x.q.fa])});
 return{S,V:[...V.values()].map(v=>({v:v.v||"गावाचे नाव नाही",n:v.L.length,mix:v.mix})),U:[...U].map(([w,L])=>[w,L.length]).sort((a,b)=>b[1]-a[1]),G:[...G],all,n:[...V.values()].reduce((s,v)=>s+v.L.length,0),mix:MX.length}}
const gTx=v=>typeof v==="number"&&v%1?String(v):gats(v)[1];
const srN=v=>/^\d+$/.test(SP(v))?+SP(v):SP(v);
/* नवीन एक्सेल : शीर्षक, हिरवे मथळे, चौकटी, बेरीज, प्रिंट आडवी */
async function bookX(S){const z=new JSZip(),NS='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"',H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',RT="http://schemas.openxmlformats.org/officeDocument/2006/relationships",fo=(b,s,c)=>`<font>${b?"<b/>":""}<sz val="${s}"/><color rgb="FF${c}"/><name val="Nirmala UI"/></font>`,fi=c=>`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor indexed="64"/></patternFill></fill>`,bd=["left","right","top","bottom"].map(s=>`<${s} style="thin"><color rgb="FF999999"/></${s}>`).join("");
 const xf=(f,l,b,n,h)=>`<xf numFmtId="${n}" fontId="${f}" fillId="${l}" borderId="${b}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${h}" vertical="center" wrapText="1"/></xf>`;
 /* 0 मूळ 1 शीर्षक 2 मथळा 3 मध्य 4 डावीकडे 5 फळपीक 6 क्षेत्र 7 बेरीज 8 बेरीज-क्षेत्र 9 टीप */
 z.file("xl/styles.xml",`${H}<styleSheet ${NS}><fonts count="4">${fo(0,10,"000000")}${fo(1,14,"000000")}${fo(1,10,"FFFFFF")}${fo(1,10,"000000")}</fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${fi("1F5C3A")}${fi("E2EFDA")}</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border>${bd}<diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="10"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>${xf(1,0,0,0,"center")}${xf(2,2,1,0,"center")}${xf(0,0,1,0,"center")}${xf(0,0,1,0,"left")}${xf(0,3,1,0,"left")}${xf(0,0,1,2,"center")}${xf(3,3,1,0,"center")}${xf(3,3,1,2,"center")}${xf(0,0,0,0,"left")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`);
 S.forEach((s,k)=>{const n=s.h.length,L=colL(n),e=s.r.length+2,ln=(v,w)=>Math.ceil([...String(v??"")].length*1.15/w)||1,sc=colL(s.sum+1),ac=s.h.map((h,j)=>/Area|क्षेत्र/.test(h)?j:-1);let b=`<row r="1" ht="30" customHeight="1">${inS("A1",1,s.t)}</row><row r="2" ht="52" customHeight="1">${s.h.map((h,j)=>inS(colL(j+1)+2,2,h)).join("")}</row>`;
  s.r.forEach((r,i)=>{const q=i+3,ht=Math.max(...r.map((v,j)=>ln(v,s.w[j]-1)))*15+4;b+=`<row r="${q}" ht="${ht}" customHeight="1">${r.map((v,j)=>inS(colL(j+1)+q,ac.includes(j)?6:j===s.g?5:s.l.includes(j)?4:3,v)).join("")}</row>`});
  const q=e+1,tot=+s.r.reduce((t,r)=>t+(+r[s.sum]||0),0).toFixed(4);if(s.r.length)b+=`<row r="${q}" ht="20" customHeight="1">${s.h.map((_,j)=>j===s.sum?`<c r="${sc+q}" s="8"><f>SUM(${sc}3:${sc}${e})</f><v>${tot}</v></c>`:inS(colL(j+1)+q,7,j?null:"एकूण क्षेत्र (हेक्टर)")).join("")}</row>`;else b+=`<row r="3">${inS("A3",9,"अशी नोंद नाही")}</row>`;
  const nt=s.nt&&s.r.length?q+1:0;if(nt)b+=`<row r="${nt}" ht="22" customHeight="1">${inS("A"+nt,9,s.nt)}</row>`;const mg=[`A1:${L}1`].concat(s.r.length?[`A${q}:${colL(s.sum)}${q}`]:[`A3:${L}3`],nt?[`A${nt}:${L}${nt}`]:[]);
  z.file(`xl/worksheets/sheet${k+1}.xml`,`${H}<worksheet ${NS}><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0"${k?"":' tabSelected="1"'}><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${s.w.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${b}</sheetData>${s.r.length?`<autoFilter ref="A2:${L}${e}"/>`:""}<mergeCells count="${mg.length}">${mg.map(m=>`<mergeCell ref="${m}"/>`).join("")}</mergeCells><pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`)});
 const dn=S.map((s,i)=>(s.r.length?`<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${X(s.n)}'!$A$2:$${colL(s.h.length)}$${s.r.length+2}</definedName>`:"")+`<definedName name="_xlnm.Print_Titles" localSheetId="${i}">'${X(s.n)}'!$1:$2</definedName>`).join("");
 z.file("xl/workbook.xml",`${H}<workbook ${NS} xmlns:r="${RT}"><sheets>${S.map((s,i)=>`<sheet name="${X(s.n)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets><definedNames>${dn}</definedNames></workbook>`);
 z.file("xl/_rels/workbook.xml.rels",`${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${S.map((s,i)=>`<Relationship Id="rId${i+1}" Type="${RT}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")}<Relationship Id="rId${S.length+1}" Type="${RT}/styles" Target="styles.xml"/></Relationships>`);
 z.file("_rels/.rels",`${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RT}/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
 const CT="application/vnd.openxmlformats-officedocument.spreadsheetml.";z.file("[Content_Types].xml",`${H}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${CT}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${CT}styles+xml"/>${S.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="${CT}worksheet+xml"/>`).join("")}</Types>`);
 return z.generateAsync({type:"blob",compression:"DEFLATE",mimeType:CT+"sheet"})}
/* अंतिम एक्सेलमधील "फळपिके" शीट : पंचनाम्याची एक नोंद = एक ओळ. मिश्र पिकात फळबागेचे वेगळे क्षेत्र माहीत नसेल तर ते रिकामे (एकूण क्षेत्र पुढच्या रकान्यात) */
function fruitF(O){const M=new Map();O.res.forEach(d=>{const t=d.t.src||d.t;(M.get(t)||M.set(t,[]).get(t)).push(d)});const L=[];for(const[t,D]of M){const q=crops(t.loss);if(!q.F.length)continue;const J=D.filter(d=>d.f),un=a=>[...new Set(a)].join(", ");
  const sv=un(J.flatMap(d=>O.rows.filter(x=>x.r.fid===d.f&&d.G.includes(x.r.gat)).map(x=>x.r.gatT))),af=arN(t.ar),to=arN(t.tot),N=[];let s=null,a=null;
  const sf=t.seg&&t.seg.filter(g=>g.c?g.c==="f":g.k.length&&g.k.every(k=>FRS.has(k)));if(sf&&sf.length){s=+sf.reduce((v,g)=>v+g.a,0).toFixed(4);a=+sf.reduce((v,g)=>v+(g.b===null?g.a:g.b),0).toFixed(4)}else if(q.fa){s=a=q.fa}else if(!q.mix){a=af||to;s=to&&to>=(a||0)?to:a;if(!a)N.push("पंचनामा यादीत क्षेत्र नाही");else if(t.one)N.push("पंचनाम्यात एकच क्षेत्र आहे, लागवड व बाधित दोन्हीकडे तेच धरले")}else N.push("मिश्र पीक : फळपिकाचे वेगळे क्षेत्र पंचनाम्यात नाही, तपासून भरा");
  if(!J.length)N.push("तहसील शीटमध्ये नाव जुळले नाही");L.push([L.length+1,un(J.map(d=>d.f)),un(J.map(d=>d.n)),sv,t.sr,t.nm,gTx(t.gat),t.loss,q.ft,...[s,a,af||to].map(v=>v?R2(v):null),N.join(". ")])}
 return{L,mix:L.filter(x=>x[9]===null).length}}
/* ----- बहुवार्षिक / फळपिके : कॉलम W, X व शेवटी शेरा ----- */
function readB(shs){let cut=0;
 /* आधी तयार केलेली अंतिम शीटही चालते : तिच्यात शेवटी जोडलेले कॉलम (नवीन रचनेत ६, जुन्या शीटमध्ये ४) सोडून */
 shs=shs.map(([n,R])=>{const i=R.slice(0,12).findIndex(x=>(x||[]).some(c=>low(c).includes("मूळ गट क्रमांक (8अ)"))&&(x||[]).some(c=>/^farm id/.test(low(c))));if(i<0)return[n,R];let j=R[i].findIndex(c=>low(c).includes("मूळ गट क्रमांक (8अ)"));if(j>0&&low(R[i][j-1])==="8अ खाते क्रमांक")j--;cut=cut||j;return[n,R.map(x=>(x||[]).slice(0,j))]});
 const A=read1(shs);if(!A)return null;const rows=shs.find(([n])=>n===A.sheet)[1],h=(rows[A.head-1]||[]).map(low),ix=(a,b)=>h.findIndex(x=>a.test(x)&&b.test(x)),BP=/बहुवार्षिक|फळपिके|perennial|fruit/,cw=ix(BP,/sown/),cx=ix(BP,/affected/),q=ix(/जिरायत|rainfed/,/sown/),t=ix(/बागायत|irrigated/,/sown/),lg=h.findIndex(x=>/^village lgd/.test(x));
 if(cw<0||cx<0)throw{m:"या शीटमध्ये “बहुवार्षिक/ फळपिके Sown Area” व “Affected Area” हे कॉलम सापडले नाहीत. तहसीलकडून आलेली मूळ शीट द्या."};const g=(r,j)=>j<0?0:num((rows[r.row-1]||[])[j]),y=h.findIndex(x=>/^शेरा/.test(x));
 const uv=uniq(A.rows.map(r=>r.vil).filter(Boolean)),ul=lg<0?[]:uniq(A.rows.map(r=>SP((rows[r.row-1]||[])[lg])).filter(Boolean)).sort();
 return{cut,sheet:A.sheet,head:A.head,last:A.last,vil:uv.join(", "),lgd:ul.join("_"),cw:cw+1,cx:cx+1,cy:y<0?A.last+1:y+1,rows:A.rows.map(r=>({row:r.row,pid:r.pid,fid:r.fid,farm:r.farm,gatT:r.gatT,nm:r.nm,ar:r.ar,dmg:r.dmg,qs:g(r,q),ts:g(r,t),wx:g(r,cw)||g(r,cx)?1:0}))}}
async function writeB(zip,A,M){const get=async p=>plain(await zip.file(p).async("string")),bad={m:"या एक्सेल फाईलची रचना वाचता आली नाही. फाईल कॉम्प्युटरवर Excel मध्ये उघडून “Save As → Excel Workbook (.xlsx)” करून पुन्हा द्या."};if(!zip.file("xl/workbook.xml"))throw bad;
 const wb=await get("xl/workbook.xml"),rel=await get("xl/_rels/workbook.xml.rels"),dec=s=>s.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,"&");
 const sh=[...wb.matchAll(/<sheet\s([^>]*?)\/?>/g)].find(m=>dec(at(m[1],"name")||"")===A.sheet),rl=sh&&[...rel.matchAll(/<Relationship\s([^>]*?)\/?>/g)].find(m=>at(m[1],"Id")===at(sh[1],"r:id"));if(!rl)throw bad;
 const tg=at(rl[1],"Target"),path=tg[0]==="/"?tg.slice(1):"xl/"+tg;let xml=await get(path),done=0,hd=0;const Wc=colL(A.cw),Xc=colL(A.cx),Yc=colL(A.cy);
 xml=xml.replace(/<row\s([^>]*?)>([\s\S]*?)<\/row>/g,(m,a,body)=>{const r=+at(a,"r"),v=M.get(r);if(!r||a.endsWith("/")||r!==A.head&&!v&&!A.cut)return m;
  const L=new Map();body.replace(/<c\s([^>]*?)(\/>|>[\s\S]*?<\/c>)/g,(cm,ca)=>{L.set(colN((at(ca,"r")||"A1").replace(/\d+/,"")),[cm,at(ca,"s")||"0"]);return cm});if(A.cut)for(const k of[...L.keys()])if(k>A.cut)L.delete(k);const st=k=>(L.get(k)||[0,"0"])[1],put=(k,l,s,t)=>L.set(k,[inS(l+r,s,t)]);
  if(r===A.head){hd=1;if(!L.has(A.cy)||/\/>$/.test(L.get(A.cy)[0])&&!/<v>|<t/.test(L.get(A.cy)[0]))put(A.cy,Yc,st(A.cx),"शेरा")}
  else if(v){done++;put(A.cw,Wc,st(A.cw),v.w);put(A.cx,Xc,st(A.cx),v.x);put(A.cy,Yc,st(A.cy)==="0"?st(1):st(A.cy),v.y)}
  return `<row ${a.replace(/\s?spans="[^"]*"/,"")}>${[...L].sort((p,q)=>p[0]-q[0]).map(z=>z[1][0]).join("")}</row>`});
 if(!hd||done!==M.size)throw bad;
 xml=xml.replace(/<dimension ref="A1:([A-Z]+)(\d+)"\/>/,(m,c,n)=>colN(c)<A.cy?`<dimension ref="A1:${Yc}${n}"/>`:m);
 const cw=`<col min="${A.cy}" max="${A.cy}" width="60" customWidth="1"/>`,cm=/<cols>([\s\S]*?)<\/cols>/.exec(xml);
 if(cm){const ks=(cm[1].match(/<col\s[^>]*?\/>/g)||[]).filter(x=>+at(x,"min")<A.cy).map(x=>+at(x,"max")>=A.cy?"<col "+setA(x.slice(5,-2),"max",A.cy-1)+"/>":x).join(""),af=(cm[1].match(/<col\s[^>]*?\/>/g)||[]).filter(x=>+at(x,"min")>A.cy).join("");xml=xml.replace(cm[0],()=>`<cols>${ks}${cw}${A.cut?"":af}</cols>`)}else xml=xml.replace("<sheetData>",`<cols>${cw}</cols><sheetData>`);
 zip.file(path,xml);return zip}
/* ===== जिरायत / बागायत / फळबाग क्षेत्र आपोआप भरणे ===== */
const OCL=`मका|maize maiz maze mazie maizze maka makka corn sweetcorn babycorn makwan makaghas मका मकवान
तूर|tur toor tuar turr redgram pigeonpea तूर
कांदा|onion oinion onian kanda kande kandarop springonion onionseed कांदा कांदे कांदारोप
कापूस|cotton cotta coton kotton cottan kapus kapas kapashi कापूस कपाशी
बाजरी|bajari bajri bajra बाजरी
ज्वारी|jowar jawar jvari jwari sorghum kharifjowar rabijowar ज्वारी
गहू|wheat gahu gahoo गहू
हरभरा|gram harbhara harbara chana bengalgram हरभरा
मूग|mug moong mung greengram मूग
उडीद|udid udad urad urid blackgram उडीद
मटकी|matki math मटकी
सोयाबीन|soyabean soybean soyabeen soybeen soyabeans soyabin soybin soya सोयाबीन
भुईमूग|groundnut bhuimug bhuimung भुईमूग
सूर्यफूल|sunflower suryaful suryafool suryphul suryaphul suryafhul सूर्यफूल
तीळ|til sesame तीळ
करडई|karadai kardai kardi safflower करडई
जवस|javas linseed जवस
एरंडी|erandi castor एरंडी
हुलगा / कुळीथ|hulga kulith horsegram हुलगा कुळीथ
चवळी|chavali chawali chavli चवळी
राजमा|rajma राजमा
घेवडा|ghevda ghevada घेवडा
ऊस|sugarcane us uas oos cane shugarcan shugarcane ऊस
लसूण|lasun lasoon garlic लसूण
घास / गवत|ghas grass gavat lucern lucerne napier lasunghas lasoonghas methighas napierghas napiergrass घास गवत लसूणघास मेथीघास नेपियरघास
चारा|chara fodder charapik चारा चारापीक चारापिके
टोमॅटो|tomato tomoto टोमॅटो
वांगी|vangi brinjal वांगी
भेंडी|bhendi okra ladyfinger भेंडी
मिरची|mirchi mirachi chilli chili मिरची
ढोबळी मिरची|shimla dhobli capsicum ढोबळी
बटाटा|batata potato बटाटा
रताळे|ratale रताळे
कोबी|kobi cabbage कोबी
फ्लॉवर|flower cauliflower फ्लॉवर
काकडी|kakdi kakadi cucumber काकडी
कारली|karli karle bittergourd कारली
दोडका|dodka ridgegourd दोडका
दुधी भोपळा|dudhi bottlegourd दुधी
भोपळा|bhopla pumpkin भोपळा
गाजर|gajar carrot गाजर
बीट|beet बीट
मुळा|mula मुळा
मेथी|methi मेथी
कोथिंबीर|kothimbir kothambir kothmir कोथिंबीर
पालक|palak पालक
गवार|gavar gawar गवार
वाटाणा|vatana वाटाणा
कलिंगड|kalingad tarbuj watermelon कलिंगड टरबूज
खरबूज|kharbuj muskmelon खरबूज
भाजीपाला|vegetables vegetable bhajipala भाजीपाला
झेंडू|zendu marigold झेंडू
गुलाब|gulab rose गुलाब
शेवंती|shevanti शेवंती
हळद|halad turmeric हळद
आले|ale ginger आले
भात|bhat paddy paddy dhan rice भात
नाचणी|nachani ragi नाचणी
वरई|varai वरई
महोगनी|mahogany mohgani mohogani महोगनी
साग|sagwan sagvan teak सागवान साग
निलगिरी|nilgiri निलगिरी
बांबू|bamboo bambu बांबू`.split("\n").map(l=>l.split("|"));
const OCM=new Map(),nk=w=>/[a-z]/i.test(w)?w.toLowerCase():vn(w);OCL.forEach(x=>x[1].split(" ").forEach(w=>OCM.set(nk(w),x[0])));
const XT=new Set("pik pike crop crops kharif rabbi rabi tag salgam पीक पिके पिक खरीप रब्बी".split(" ").map(nk));
/* दोन शब्दांची नावे (SWEET CORN, LASUN GHAS) एकत्र */
const TWO=/\b(sweet|baby)\s+(corn)\b|\b(soya|soy)\s+(bean|been|bin)\b|\b(ground)\s+(nut)\b|\b(sun)\s+(flower)\b|\b(red|green|black|bengal|horse)\s+(gram)\b|\b(pigeon)\s+(pea)\b|\b(lasun|lasoon|methi|maka|napier)\s+(ghas|grass)\b|\b(lady)\s+(finger)\b|\b(bitter|bottle|ridge)\s+(gourd)\b|\b(water|musk)\s+(melon)\b|\b(kanda)\s+(rop)\b|\b(spring)\s+(onion)\b|\b(onion)\s+(seed)\b/gi;
const cK=memo(w=>{const k=nk(w);if(FRM.has(k))return FRM.get(k);if(OCM.has(k))return OCM.get(k);if(XT.has(k)||NOPIK.test(w)||SKW.test(w)||[...k].length<2)return"";
 if(k.length>=4){const e=/[a-z]/.test(k);let b=0,t="";for(const M of[FRM,OCM])for(const[x,n]of M){if(x.length<4||x[0]!==k[0]||e!==/[a-z]/.test(x))continue;const q=ratio(k,x);if(q>b){b=q;t=n}}if(b>=(k.length>=5?.8:.85))return t}
 return w.toUpperCase()});
const FRS=new Set(FRL.map(x=>x[0]));
/* पिकांचा मजकूर → [{k:पीक, a:क्षेत्र (लिहिले असल्यास)}] */
const cropK=memo(v=>{const s=dgt(SP(v)).replace(/custard\s+apple/gi,"custardapple").replace(/sweet\s+lime/gi,"sweetlime").replace(/dragon\s+fr\w+/gi,"dragonfruit").replace(/sugar\s+can(e?)/gi,"sugarcane").replace(/ड्रॅगन\s+\S+/g,"ड्रॅगन").replace(/कागदी\s+(?=लिं)/g,"").replace(/kag[a]?di\s+(?=l)/gi,"").replace(TWO,m=>m.replace(/\s+/g,"")).replace(/(लसूण|लसुण|मेथी|नेपियर)\s+घास/g,"घास").replace(/ढोबळी\s+मिरची/g,"ढोबळी").replace(/दुधी\s+भोपळा/g,"दुधी"),Q=[],N=[];
 for(const m of s.matchAll(/(\d*\.\d+|\d+(?=\s*(?:हे|ha\b|hec|आर|r\b)))\s*(आर|r\b|are\b)?|[A-Za-z]+|[\u0900-\u097f]+/gi)){if(m[1]!==undefined){N.push(+m[1]/(m[2]?100:1));continue}const k=cK(m[0]);if(k)Q.push(k)}
 const ok=N.length&&N.length===Q.length,M=new Map();Q.forEach((k,i)=>M.set(k,(M.get(k)||0)+(ok?N[i]:0)));return[...M].map(([k,x])=>({k,a:ok?x:null}))});
const cropList=rows=>{const M=new Map();rows.forEach(t=>(t.seg?uniq(t.seg.filter(z=>!z.c).flatMap(z=>z.k)).map(k=>({k})):cropK(t.loss)).forEach(c=>M.set(c.k,(M.get(c.k)||0)+1)));return[...M].sort((p,q)=>q[1]-p[1])};
const CN={j:"जिरायत",b:"बागायत",f:"फळबाग"},f4=x=>+(+x).toFixed(4);
/* O = build() चा निकाल, sel = {j:[पिके],b:[...],f:[...]} */
function area(O,sel){const X0=O.rows,ct=k=>["j","b","f"].filter(c=>sel[c].includes(k)),c={fill:0,cut:0,bl:0,jt:0,y5:0,i5:0,low:0,div:0},seen=new Set(),KG=new Map();
 X0.forEach((x,i)=>{const v=O.o8[i];x.kd=v.st==="none"?"n":v.st==="mixed"?"m":v.L[0].J?"j":"p";x.RM=[];x.fl=null;x.ac={};x.stop=0;if(x.kh){const k=x.r.fid+"|"+x.kh.k;KG.set(k,(KG.get(k)||0)+x.r.ar)}});
 X0.forEach(x=>{const k=[x.r.fid,x.r.gatT,x.r.ar].join("|");x.dup=seen.has(k)&&x.kh&&KG.get(x.r.fid+"|"+x.kh.k)>x.kh.C+.03?1:0;seen.add(k)});
 /* ₹5,000 : पंचनामा नसलेल्या सहखातेदाराला मिळाले असतील तर त्या संपूर्ण सामाईक खात्याला Yes */
 const paid=x=>num(x.r.amt)>0,PK5=new Set(),set5=(x,t)=>{x.yes=true;x.y5=1;c.y5++;x.RM.push(t+" क्षेत्र भरलेले नाही");x.note=x.note.replace(/(?:\. )?कॉलम \d+ मूळ फाइलमध्ये (?:Yes|No) होते/,"");if(x.r.dmg==="No")x.note+=(x.note?". ":"")+`कॉलम ${O.A.o.dmg+1} मूळ फाइलमध्ये No होते`};
 X0.forEach(x=>{if(!x.col&&x.kd==="j"&&x.kh&&paid(x))PK5.add(x.kh)});
 X0.forEach(x=>{if(x.col)return;if(x.kd==="j"&&(x.kh&&PK5.has(x.kh)||paid(x)))set5(x,paid(x)?`पंचनामा यादीत नाव नाही. ₹${num(x.r.amt).toLocaleString("en-IN")} जमा असल्याने सामाईक खात्याला Yes.`:"पंचनामा यादीत नाव नाही. सहखातेदाराला रक्कम जमा असल्याने सामाईक खात्याला Yes.");
  else if(paid(x)){c.i5++;x.RM.push(`₹${num(x.r.amt).toLocaleString("en-IN")} जमा, पण पंचनामा यादीत नाव नाही : ${x.kd==="p"?"व्यक्तिगत खाते":"खाते प्रकार ठरला नाही"}, No ठेवले. तपासा`)}});
 const BF=new Map(),BD=new Map();X0.forEach(x=>(BF.get(x.r.fid)||BF.set(x.r.fid,[]).get(x.r.fid)).push(x));O.res.forEach(d=>{if(d.f)(BD.get(d.f)||BD.set(d.f,[]).get(d.f)).push(d)});
 for(const[f,D]of BD){const R0=BF.get(f)||[];for(const x of R0)x.inP=D.some(d=>d.G.includes(x.r.gat));
  for(const d of D){const t=d.t;let G=uniq(d.G);const RG=R0.filter(x=>G.includes(x.r.gat)&&!x.dup),P=RG.filter(x=>x.kd==="p");if(!P.length)continue;const no=m=>P.forEach(x=>{x.stop=1;x.RM.push(m)});
   if(/किंवा/.test(d.g)){G=G.filter(g=>RG.some(x=>x.r.gat===g));if(G.length>1){no(`पंचनाम्यातील गट ${d.g} स्पष्ट नाही : क्षेत्र तपासून भरा`);continue}}
   if(t.jt){no(`पंचनाम्यात ${t.jt} नावांची एकत्र नोंद आहे : क्षेत्र तपासून भरा`);continue}
   const af=arN(t.ar),to=arN(t.tot),S=Math.max(af||0,to||0);if(!S){no("पंचनाम्यात क्षेत्र नाही : तपासून भरा");continue}
   const K=t.seg?t.seg.filter(z=>!z.c).flatMap(z=>z.k.map(k=>({k,a:null}))):cropK(t.loss);if(!K.length&&!(t.seg&&t.seg.every(z=>z.c))||t.seg&&t.seg.some(z=>!z.c&&!z.k.length)){no("पंचनाम्यात पिकाचे नाव नाही : क्षेत्र तपासून भरा");continue}
   const u=K.filter(k=>!ct(k.k).length),tw=K.filter(k=>ct(k.k).length>1);if(u.length){no(`${u.map(k=>k.k).join(", ")} : पिकाचा प्रकार निवडलेला नाही, क्षेत्र तपासून भरा`);continue}
   if(tw.length){no(tw.map(k=>`${k.k} हे पीक ${ct(k.k).map(z=>CN[z]).join(" व ")} दोन्हीत निवडले आहे`).join(", ")+" : क्षेत्र तपासून भरा");continue}
   const C={};K.forEach(k=>{const z=ct(k.k)[0];(C[z]=C[z]||[]).push(k)});const cs=Object.keys(C),sh={},fz={};let mx=null;
   if(t.seg){for(const g of t.seg){const z=g.c?[g.c]:uniq(g.k.map(q=>ct(q)[0]));if(z.length>1){mx=g;break}sh[z[0]]=(sh[z[0]]||0)+g.a;fz[z[0]]=(fz[z[0]]||0)+(g.b!==null?Math.min(g.b,g.a*.9):g.a*.9)}if(mx){no(`${mx.k.join(", ")} मिळून ${R(mx.a)} हे., प्रत्येकाचे वेगळे क्षेत्र पंचनाम्यात नाही : तपासून भरा`);continue}}else
   if(cs.length===1)sh[cs[0]]=S;else if(K.every(k=>k.a>0))cs.forEach(z=>sh[z]=C[z].reduce((s,k)=>s+k.a,0));else{no(cs.map(z=>`${CN[z]} (${C[z].map(k=>k.k).join(", ")})`).join(" व ")+` मिळून ${R(S)} हे., प्रत्येकाचे वेगळे क्षेत्र पंचनाम्यात नाही : तपासून भरा`);continue}
   const T=Object.values(sh).reduce((s,v)=>s+v,0),low=t.seg?t.seg.some(g=>g.b!==null&&g.b<g.a*.9-1e-6):af&&to&&af<to*.9-1e-6,fa=low?af/to:.9;let W=new Map([[P[0],T]]),m="";
   if(G.length>1||RG.length>1){const ms=G.filter(g=>!R0.some(x=>x.r.gat===g));if(ms.length){no(`पंचनाम्यात गट ${d.g} मिळून ${R(S)} हे., त्यापैकी गट ${ms.join(", ")} या शेतकऱ्याच्या नावावर शीटमध्ये नाही : क्षेत्र तपासून भरा`);continue}
    const wt=x=>x.kd==="p"?x.r.ar:x.kd==="j"&&x.share!==null?x.share:null;if(RG.some(x=>wt(x)===null)){no(`पंचनाम्यात गट ${d.g} मिळून ${R(S)} हे., त्यातील एका गटाचे खाते ठरले नाही : क्षेत्र तपासून भरा`);continue}
    const sw=RG.reduce((s,x)=>s+wt(x),0);if(!(sw>0)){no("Farm Area नाही : क्षेत्र तपासून भरा");continue}W=new Map(P.map(x=>[x,T>=sw?wt(x):T*wt(x)/sw]));
    if(T>sw+.0051)m=`पंचनाम्यात गट ${d.g} मिळून ${R(T)} हे., गटांचे क्षेत्र ${R(sw)} हे. : जास्तीचे कमी केले`;else if(T<sw-.0051)m=`पंचनाम्यातील गट ${d.g} चे एकत्र ${R(T)} हे. गटांच्या क्षेत्रानुसार विभागले`}
   for(const[x,v]of W){if(t.df)x.RM.push(`पंचनाम्यात पिकांच्या क्षेत्राची बेरीज ${R(t.df[0])} हे., पण एकूण ${R(t.df[1])} हे. लिहिले आहे : तपासा`);if(m){x.RM.push(m);if(T>v&&/जास्तीचे/.test(m))x.cu=1;else x.dv=1}if(low){x.lw=1;x.RM.push(`पंचनाम्यात बाधित क्षेत्र 90% पेक्षा कमी${t.seg?"":` (${R(af)} हे.)`} असल्याने तेवढेच घेतले`)}for(const z in sh){const e=x.ac[z]=x.ac[z]||[0,0],y=sh[z]*v/T;e[0]+=y;e[1]+=y*(t.seg?fz[z]/sh[z]:fa)}}}
  for(const x of R0){if(!x.col)continue;if(x.kd==="j"){c.jt++;x.RM=["सामाईक खाते : क्षेत्र भरलेले नाही"];continue}
   if(x.kd==="n"){c.bl++;x.RM=["8अ मध्ये नाव व गट सापडले नाही : खाते प्रकार तपासून क्षेत्र भरा"];continue}if(x.kd==="m"){c.bl++;x.RM=["या गटावर व्यक्तिगत व सामाईक दोन्ही खाती : तपासून क्षेत्र भरा"];continue}
   if(x.dup){c.bl++;x.RM=["हाच गट व क्षेत्र वरच्या ओळीत आहे : क्षेत्र एकदाच भरले"];continue}if(!x.inP){c.bl++;x.RM=["हा गट पंचनाम्यात नाही : क्षेत्र भरलेले नाही"];continue}
   const Z=Object.keys(x.ac),s=Z.reduce((q,z)=>q+x.ac[z][0],0);if(x.stop||!s){c.bl++;if(!x.RM.length)x.RM.push("क्षेत्र तपासून भरा");if(x.stop)x.RM=x.RM.filter(m=>!/विभागले$|कमी केले$|तेवढेच घेतले$/.test(m));continue}
   if(x.r.ex){c.bl++;x.RM=["मूळ शीटमध्ये क्षेत्र आधीच भरलेले आहे : ते बदललेले नाही"];continue}
   if(!(x.r.ar>0)){c.bl++;x.RM=["Farm Area नाही : क्षेत्र तपासून भरा"];continue}
   /* क्षेत्र २ दशांशांपर्यंतच ; बेरीज गटाच्या क्षेत्रापेक्षा कधीही जास्त नाही */
   const cap=Math.floor(x.r.ar*100+1e-6)/100;if(!(cap>0)){c.bl++;x.RM=[`गटाचे क्षेत्र ${x.r.ar} हे., म्हणजे 0.01 पेक्षा कमी : तपासून भरा`];continue}
   let k=1;if(s>x.r.ar){k=x.r.ar/s;if(s>x.r.ar+.0051){x.cu=1;x.RM.push(`पंचनाम्यात ${R(s)} हे., गटाचे क्षेत्र ${R(x.r.ar)} हे. : जास्तीचे कमी केले`)}}
   const Q=Z.map(z=>[z,r2(x.ac[z][0]*k),x.ac[z][1]/x.ac[z][0]]);for(let o;(o=r2(Q.reduce((q,z)=>q+z[1],0)-cap))>0;){const b=Q.reduce((m,z)=>z[1]>m[1]?z:m);b[1]=r2(b[1]-Math.min(o,b[1]))}
   x.fl={};for(const[z,v,p]of Q)if(v>0)x.fl[z]=[v,Math.min(v,r2(v*p))];
   if(!Object.keys(x.fl).length){x.fl=null;c.bl++;x.RM.push("क्षेत्र 0.01 हे. पेक्षा कमी येते : तपासून भरा");continue}
   c.fill++;if(x.cu)c.cut++;if(x.dv)c.div++;if(x.lw)c.low++}}
 X0.forEach(x=>x.rm=uniq(x.RM).join(". "));
 const tot=z=>[0,1].map(i=>f4(X0.reduce((s,x)=>s+(x.fl&&x.fl[z]?x.fl[z][i]:0),0)));O.kf={...c,sum:[["जिरायत / बागायत / फळबाग क्षेत्र आपोआप भरणे","ओळी",[["व्यक्तिगत खाते : क्षेत्र भरले",c.fill],["त्यापैकी पंचनाम्यातील जास्तीचे क्षेत्र गटाइतके कमी केले",c.cut],["त्यापैकी अनेक गटांचे एकत्र क्षेत्र विभागले",c.div],["सामाईक खाते : क्षेत्र भरलेले नाही",c.jt],["क्षेत्र रिकामे ठेवले, “शेरा” पहा व तपासून भरा",c.bl],["पंचनामा नाही, रक्कम जमा, सामाईक नाही : No ठेवले, तपासा",c.i5]]],
   ["भरलेले क्षेत्र : लागवड (Sown)","हेक्टर",["j","b","f"].map(z=>[CN[z],tot(z)[0]])],["भरलेले क्षेत्र : बाधित (Affected)","हेक्टर",["j","b","f"].map(z=>[CN[z],tot(z)[1]])]],
  txt:[...["j","b","f"].map(z=>`${CN[z]} पिके (तलाठी यांनी निवडलेली) : ${cropList(O.res.map(d=>d.t)).map(k=>k[0]).filter(k=>sel[z].includes(k)).join(", ")||"—"}`),"बाधित क्षेत्र = लागवड क्षेत्राच्या 90%. हे सूत्राने काढलेले आहे. पोर्टलवर भरण्यापूर्वी प्रत्यक्ष पंचनाम्याशी तपासा."]};return O}
return{R2,area,cropK,cropList,OCL,FRS,readB,writeB,merge,SP,mm,em,tk,holders,khate,read1,read2,read3,build,write,sameVil,match8,matchP,crops,readP,fruitBook,bookX,fruitF}})();
/* ===== पंचनामे — १५ मुद्द्यांची माहिती ===== */
{const KEYP="tb-panchname-v1",s=document.getElementById("p-panchname");let L=[];try{L=JSON.parse(localStorage.getItem(KEYP)||"[]")}catch(e){L=[]}
 const saveP=()=>{try{localStorage.setItem(KEYP,JSON.stringify(L));return true}catch(e){return false}};
 const F=[["dist","DISTrict","जिल्हा","text","अहिल्यानगर"],["tal","Taluka","तालुका","text","श्रीगोंदा"],["vil","Village","गाव","vil",""],["gat","Gat Number","गट नंबर","text",""],
  ["loss","TYPE OF LOSS","नुकसानीचा प्रकार","loss",""],["area","Affected Area Hectares","बाधित क्षेत्र (हेक्टर)","dec",""],["amt","grant amount","अनुदान रक्कम (₹)","num",""],
  ["nm","Name Of The Farmer","शेतकऱ्याचे नाव","text",""],["adh","Farmers Adhar No","आधार क्रमांक *","num12",""],["bank","Bank Name","बँकेचे नाव","text",""],
  ["acc","Savings A C No","बचत खाते क्रमांक","numtxt",""],["ifsc","Branch IFSC Code","शाखा IFSC कोड","ifsc",""],["mob","Mobile No","मोबाईल नंबर","mob",""],["fid","Farmer id","फार्मर आय.डी. *","text",""]];
 const LOSS=["अतिवृष्टी","पूर","गारपीट","अवकाळी पाऊस","दुष्काळ","वादळ","आग","इतर"];
 const CROPS={"जिरायत":["सोयाबीन","कापूस","तूर","मूग","उडीद","बाजरी","खरीप ज्वारी","रब्बी ज्वारी","मका","भुईमूग","हरभरा","गहू (जिरायत)","सूर्यफूल","करडई","तीळ","कारळे","मटकी","कुळीथ (हुलगा)","चवळी","राजमा","भात","नाचणी","वरई","जवस"],
  "बागायत":["ऊस","गहू","कापूस (बागायत)","मका (बागायत)","उन्हाळी भुईमूग","उन्हाळी बाजरी","हळद","आले","टरबूज","खरबूज","झेंडू","गुलाब","शेवंती","मका चारा","कडवळ","घास (लसूणघास)"],
  "फळपिके":["डाळिंब","द्राक्ष","केळी","आंबा","संत्रा","मोसंबी","लिंबू","पेरू","सीताफळ","चिकू","बोर","आवळा","पपई","नारळ","काजू","अंजीर","ड्रॅगन फ्रूट","जांभूळ","चिंच","फणस","कागदी लिंबू","सुपारी","स्ट्रॉबेरी"],
  "भाजीपाला पिके":["कांदा","टोमॅटो","मिरची","ढोबळी मिरची","वांगी","कोबी","फ्लॉवर","भेंडी","बटाटा","लसूण","कोथिंबीर","मेथी","पालक","काकडी","दोडका","कारले","दुधी भोपळा","लाल भोपळा","गवार","घेवडा","वाटाणा","शेवगा","गाजर","मुळा","बीट","इतर भाजीपाला"]};
 /* ===== एक्सेलसाठी इंग्रजी (फॉर्म मराठीतच) ===== */
 const dg=s=>String(s??"").replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d));
 const TC={"क":"k","ख":"kh","ग":"g","घ":"gh","ङ":"n","च":"ch","छ":"chh","ज":"j","झ":"jh","ञ":"n","ट":"t","ठ":"th","ड":"d","ढ":"dh","ण":"n","त":"t","थ":"th","द":"d","ध":"dh","न":"n","ऩ":"n","प":"p","फ":"ph","ब":"b","भ":"bh","म":"m","य":"y","र":"r","ऱ":"r","ल":"l","ळ":"l","व":"v","श":"sh","ष":"sh","स":"s","ह":"h","क़":"q","ख़":"kh","ग़":"g","ज़":"z","ड़":"d","ढ़":"dh","फ़":"f"};
 const TV={"अ":"a","आ":"a","इ":"i","ई":"i","उ":"u","ऊ":"u","ऋ":"ru","ए":"e","ऐ":"ai","ओ":"o","औ":"au","ऑ":"o","ॲ":"a","ऍ":"e"};
 const TM={"ा":"a","ि":"i","ी":"i","ु":"u","ू":"u","ृ":"ru","े":"e","ै":"ai","ो":"o","ौ":"au","ॉ":"o","ॅ":"a"};
 const hasDev=s=>/[ऀ-ॿ]/.test(String(s||""));
 const WORDEN={"बँक":"bank","बॅंक":"bank","बॅक":"bank","ऑफ":"of","इंडिया":"india","महाराष्ट्र":"maharashtra","स्टेट":"state","युनियन":"union","सेंट्रल":"central","कॅनरा":"canara","बडोदा":"baroda","एचडीएफसी":"hdfc","आयसीआयसीआय":"icici","ॲक्सिस":"axis","अ‍ॅक्सिस":"axis","अॅक्सिस":"axis","ग्रामीण":"gramin","पंजाब":"punjab","नॅशनल":"national","इंडियन":"indian","ओव्हरसीज":"overseas","आयडीबीआय":"idbi","पोस्ट":"post","पेमेंट्स":"payments","कोटक":"kotak","महिंद्रा":"mahindra","येस":"yes","को-ऑप":"co-op","लिमिटेड":"limited","लि":"ltd","अहमदनगर":"ahmednagar","अहिल्यानगर":"ahilyanagar","श्रीगोंदा":"shrigonda"};
 const tlWord=w0=>{const w=w0.normalize("NFC").replace(/‍|‌/g,"");if(WORDEN[w])return WORDEN[w];const c=[...w];const U=[];let i=0;
  while(i<c.length){let ch=c[i];if(c[i+1]==="़"&&TC[ch+"़"]){ch+="़";i++}
   if(TC[ch]!==undefined){let cons="",n=0;for(;;){if(ch==="ज"&&c[i+1]==="्"&&c[i+2]==="ञ"){cons+="dny";n+=2;i+=2}else{cons+=(ch==="व"&&n>0)?"w":TC[ch];n++}
     if(c[i+1]==="्"&&TC[c[i+2]]!==undefined){i+=2;ch=c[i];if(c[i+1]==="़"&&TC[ch+"़"]){ch+="़";i++}continue}break}
    const nx=c[i+1];let u={cons,n,vow:"a",schwa:true,nas:""};
    if(TM[nx]){u.vow=TM[nx];u.schwa=false;i++}else if(nx==="्"){u.vow="";u.schwa=false;i++}
    i++;if(c[i]==="ं"||c[i]==="ँ"){u.nas="n";i++}else if(c[i]==="ः"){u.nas="h";i++}U.push(u);continue}
   if(TV[ch]!==undefined){const u={cons:"",n:0,vow:TV[ch],schwa:false,nas:""};i++;if(c[i]==="ं"||c[i]==="ँ"){u.nas="n";i++}U.push(u);continue}
   U.push({raw:/[०-९]/.test(ch)?dg(ch):(ch==="्"||ch==="़"?"":ch)});i++}
  const L2=U.filter(u=>u.raw===undefined);
  if(L2.length>1){const z=L2[L2.length-1];if(z.schwa&&!z.nas&&z.n===1)z.vow=""}
  for(let k=L2.length-2;k>=1;k--){const a=L2[k],p=L2[k-1],q=L2[k+1];
   if(a.schwa&&!a.nas&&a.n===1&&p.vow&&q.n===1&&q.vow&&!(k-1===0&&p.schwa&&p.n===1&&L2.length<=3))a.vow=""}
  return U.map((u,k)=>{if(u.raw!==undefined)return u.raw;let nas=u.nas;if(nas==="n"){const q=U[k+1];if(q&&/^[pbm]/.test(q.cons||""))nas="m"}return u.cons+u.vow+nas}).join("")};
 const tl=s=>String(s??"").split(/(\s+|[,()\/.\-])/).map(w=>hasDev(w)?tlWord(w):w).join("");
 const tCase=s=>s.replace(/\b([a-z])/g,m=>m.toUpperCase());
 const PLACE={"अहिल्यानगर":"Ahilyanagar","अहमदनगर":"Ahmednagar","श्रीगोंदा":"Shrigonda","हिरडगाव":"Hiradgaon","हिरडगांव":"Hiradgaon","घोडेगाव":"Ghodegaon","घोडेगांव":"Ghodegaon","पुणे":"Pune","बीड":"Beed","शिरूर":"Shirur","कर्जत":"Karjat","पारनेर":"Parner","जामखेड":"Jamkhed","दौंड":"Daund","महाराष्ट्र":"Maharashtra"};
 const LOSSEN={"अतिवृष्टी":"Heavy Rainfall","पूर":"Flood","गारपीट":"Hailstorm","अवकाळी पाऊस":"Unseasonal Rain","दुष्काळ":"Drought","वादळ":"Cyclone / Storm","आग":"Fire","इतर":"Other"};
 const CATEN={"जिरायत":"Jirayat (Rainfed)","बागायत":"Bagayat (Irrigated)","फळपिके":"Fruit Crops","भाजीपाला पिके":"Vegetable Crops"};
 const CROPEN={"सोयाबीन":"Soybean","कापूस":"Cotton","तूर":"Tur (Pigeon Pea)","मूग":"Moong (Green Gram)","उडीद":"Urad (Black Gram)","बाजरी":"Bajra (Pearl Millet)","खरीप ज्वारी":"Kharif Jowar","रब्बी ज्वारी":"Rabi Jowar","मका":"Maize","भुईमूग":"Groundnut","हरभरा":"Gram (Chana)","गहू (जिरायत)":"Wheat (Rainfed)","सूर्यफूल":"Sunflower","करडई":"Safflower","तीळ":"Sesame","कारळे":"Niger","मटकी":"Moth Bean","कुळीथ (हुलगा)":"Horse Gram","चवळी":"Cowpea","राजमा":"Rajma (Kidney Bean)","भात":"Paddy (Rice)","नाचणी":"Ragi (Finger Millet)","वरई":"Varai (Little Millet)","जवस":"Linseed",
  "ऊस":"Sugarcane","गहू":"Wheat","कापूस (बागायत)":"Cotton (Irrigated)","मका (बागायत)":"Maize (Irrigated)","उन्हाळी भुईमूग":"Summer Groundnut","उन्हाळी बाजरी":"Summer Bajra","हळद":"Turmeric","आले":"Ginger","टरबूज":"Watermelon","खरबूज":"Muskmelon","झेंडू":"Marigold","गुलाब":"Rose","शेवंती":"Chrysanthemum","मका चारा":"Fodder Maize","कडवळ":"Fodder Jowar (Kadval)","घास (लसूणघास)":"Lucerne (Alfalfa)",
  "डाळिंब":"Pomegranate","द्राक्ष":"Grapes","केळी":"Banana","आंबा":"Mango","संत्रा":"Orange","मोसंबी":"Sweet Lime (Mosambi)","लिंबू":"Lemon","पेरू":"Guava","सीताफळ":"Custard Apple","चिकू":"Sapota (Chikoo)","बोर":"Ber (Jujube)","आवळा":"Amla","पपई":"Papaya","नारळ":"Coconut","काजू":"Cashew","अंजीर":"Fig","ड्रॅगन फ्रूट":"Dragon Fruit","जांभूळ":"Jamun","चिंच":"Tamarind","फणस":"Jackfruit","कागदी लिंबू":"Kagzi Lime","सुपारी":"Areca Nut","स्ट्रॉबेरी":"Strawberry",
  "कांदा":"Onion","टोमॅटो":"Tomato","मिरची":"Chilli","ढोबळी मिरची":"Capsicum","वांगी":"Brinjal","कोबी":"Cabbage","फ्लॉवर":"Cauliflower","भेंडी":"Okra (Bhendi)","बटाटा":"Potato","लसूण":"Garlic","कोथिंबीर":"Coriander","मेथी":"Fenugreek (Methi)","पालक":"Spinach","काकडी":"Cucumber","दोडका":"Ridge Gourd","कारले":"Bitter Gourd","दुधी भोपळा":"Bottle Gourd","लाल भोपळा":"Pumpkin","गवार":"Cluster Bean (Gavar)","घेवडा":"Field Bean (Ghevda)","वाटाणा":"Green Peas","शेवगा":"Drumstick","गाजर":"Carrot","मुळा":"Radish","बीट":"Beetroot","इतर भाजीपाला":"Other Vegetables"};
 const list1=(s,fn)=>String(s??"").split(/\s*,\s*/).filter(x=>x!=="").map(fn).join(", ");
 const plEn=s=>list1(s,x=>PLACE[norm(x)]||(hasDev(x)?tCase(tl(norm(x))):x));
 const cropEn1=x=>{x=norm(x);const m=x.match(/^(.*?)\s*\(([\d.०-९]+)\s*हे\.?\)$/);if(m)return cropEn1(m[1])+` (${dg(m[2])} ha)`;return CROPEN[x]||(hasDev(x)?tCase(tl(x)):x)};
 const NAMEEN=()=>{const M=new Map();(master||[]).forEach(r=>{if(r.nm&&r.en)M.set(norm(r.nm),r.en)});return M};
 const nameEn=s=>{s=norm(s);if(!hasDev(s))return s;const m=NAMEEN().get(s);return m||tl(s).toUpperCase()};
 window.pnEn={tl,plEn,cropEn1,nameEn};
 const toEnF=(k,v)=>{v=String(v??"");if(!hasDev(v))return k==="nm"||k==="bank"||k==="ifsc"?v.toUpperCase():v;if(k==="nm")return nameEn(v);if(k==="adh"||k==="acc"||k==="mob")return dg(v).replace(/\D/g,"");return dg(tl(v)).toUpperCase()};
 const exV=(k,v)=>{if(v===""||v==null)return v;if(typeof v==="number")return v;
  if(k==="dist"||k==="tal"||k==="vil")return plEn(v);
  if(k==="loss")return list1(v,x=>LOSSEN[norm(x)]||(hasDev(x)?tCase(tl(x)):x));
  if(k==="cat")return list1(v,x=>CATEN[norm(x)]||(hasDev(x)?tCase(tl(x)):x));
  if(k==="crop")return String(v).split(/,\s*(?![^()]*\))/).filter(Boolean).map(cropEn1).join(", ");
  if(k==="nm")return list1(v,nameEn);
  return hasDev(v)?dg(tl(v)).toUpperCase():dg(v)};
 const inp=f=>{const[k,,mlab,t,def]=f;const v=`name="${k}" value="${esc(def)}"`;
  if(k==="dist"||k==="tal")return `<input ${v} list="pn_${k}" autocomplete="off"><datalist id="pn_${k}"></datalist>`;
  if(k==="nm")return `<input ${v} autocomplete="off" lang="en" placeholder="इंग्रजीमध्ये — उदा. RAMESHWAR BHAGWAT GORE" style="text-transform:uppercase">`;
  if(k==="bank")return `<input ${v} lang="en" placeholder="इंग्रजीमध्ये — उदा. STATE BANK OF INDIA" style="text-transform:uppercase">`;
  if(k==="fid")return `<input ${v} lang="en" placeholder="इंग्रजी अक्षरे / अंक" style="text-transform:uppercase">`;
  if(k==="amt")return `<input type="hidden" name="amt"><input value="*" disabled aria-label="अनुदान रक्कम — तलाठी ठरवतील" style="text-align:center;font-weight:800;font-size:20px;background:var(--g2)">`;
  return t==="vil"?`<input ${v} list="pnV" autocomplete="off"><datalist id="pnV"></datalist>`:t==="loss"?`<select name="${k}"><option value="">— नुकसानीचा प्रकार निवडा —</option>${LOSS.map(x=>`<option>${x}</option>`).join("")}</select><input name="losso" placeholder="इतर — नुकसानीचा प्रकार येथे लिहा (उदा. वीज पडणे)" hidden style="margin-top:8px">`:
   t==="num12"?`<input ${v} inputmode="numeric" maxlength="14" placeholder="१२ अंकी आधार क्रमांक">`:t==="mob"?`<input ${v} type="tel" inputmode="numeric" maxlength="20">`:t==="ifsc"?`<input ${v} maxlength="11" placeholder="उदा. SBIN0001234" style="text-transform:uppercase">`:
   t==="num"||t==="numtxt"?`<input ${v} inputmode="numeric">`:t==="dec"?`<input ${v} inputmode="decimal" placeholder="उदा. ०.८०">`:`<input ${v}>`};
  const cropHTML=()=>`<div class="pnf" style="grid-column:1/-1;background:var(--g2);border-radius:12px;padding:8px 12px;margin:6px 0"><label><span class="step" style="width:34px;height:26px;border-radius:13px;font-size:13px">६-अ</span>पिकांची नावे निवडा <small>(Crop)</small></label>
  <input type="hidden" name="pmode" value="one"><div class="tabs many" role="tablist" style="margin:6px 0 10px"><button type="button" class="tab on" data-pm="one">गटातील संपूर्ण क्षेत्रासाठी एकच पीक निवडा</button><button type="button" class="tab" data-pm="multi">एकाच गटातील अनेक पिके निवडा</button></div>
  <div data-one><label style="margin-top:0">पिकाचा प्रकार <small>(Crop Type)</small></label>
   <div class="tabs" role="tablist" style="margin:6px 0 8px;grid-template-columns:repeat(auto-fit,minmax(120px,1fr))">${Object.keys(CROPS).map(k=>`<button type="button" class="tab" data-ct="${k}">${k}</button>`).join("")}</div><input type="hidden" name="cat">
   <label>पीक <small>(Crop Name)</small></label><select name="crop" disabled><option value="">— आधी वरील पिकाचा प्रकार निवडा —</option></select><input name="cropo" placeholder="पिकाचे नाव लिहा" hidden style="margin-top:8px"></div>
  <div data-multi hidden><p style="font-size:14px;color:var(--mute);margin:0 0 6px">प्रत्येक पिकासाठी प्रकार, पीक व त्या पिकाखालील बाधित क्षेत्र (हेक्टर) भरा. क्षेत्राची बेरीज मुद्दा ७ “बाधित क्षेत्र” मध्ये आपोआप येते.</p>
   <div data-rows></div><button type="button" class="btn o sm" data-addrow style="margin-top:8px">+ आणखी पीक जोडा</button></div></div>`;
 const tile=(f,i)=>`<div class="pnf"><label><span class="step" style="width:26px;height:26px;font-size:13px">${mr(i+2)}</span>${f[2]} <small>(${f[1]})</small></label>${inp(f)}</div>`;
 s.innerHTML=`<div class="band"><div class="wrap" style="max-width:900px">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h1 style="margin:0;color:#fff">दुष्काळ मदत 2026-27</h1><button type="button" class="btn" id="pnTalBtn" style="background:var(--grad);color:#fff">तलाठी लॉग इन</button></div>
  <div id="dmBox"></div>
  <div id="dkBox"></div>
  <div class="card" id="pnTalCard" hidden style="margin:0 0 16px;border:2px solid var(--p)"><h3 style="margin:0 0 6px">तलाठी लॉग इन <small style="font:400 15px Mukta;color:var(--mute)">— पंचनाम्यांची एक्सेल शीट</small></h3><div id="pnTal"></div></div>
  <div id="fpBox"></div>
  <div id="byBox"></div>
  <details class="card tbF" id="pnAll"><summary><span aria-hidden="true">📁</span><span style="flex:1">सर्व प्रकारचे पंचनामे (इथे करता येतील)</span><span aria-hidden="true">▾</span></summary>
  <p class="note" style="font-size:16px"><b>पंचनाम्याची माहिती खालीलप्रमाणे लिहा.</b> खालील १५ मुद्दे भरा व “जतन करा” दाबा. सर्व नोंदी खालील यादीत दिसतात व त्याच क्रमाने एक्सेल शीट तलाठी लॉग इनमधून डाउनलोड करता येते.</p>
  <div class="card"><h4 style="margin:0 0 6px">शेतकरी शोधा <small style="font-weight:400;color:var(--mute)">(नाव, फार्मर आयडी किंवा गट क्र. — गट, क्षेत्र, फार्मर आय.डी. आपोआप भरतात)</small></h4>
   <input id="pnq" type="search" autocomplete="off"><div class="res" id="pnres"></div><div id="pnPrevS" style="font-size:14px;margin-top:8px"></div></div>
  <div id="pnMsg2"></div>
  <form id="pnF" novalidate class="card"><input type="hidden" name="id">
   <div class="pnf"><label><span class="step" style="width:26px;height:26px;font-size:13px">१</span>अनुक्रमांक <small>(Sr No)</small></label><input id="pnSr" disabled></div>
   <div class="pngrid">${F.map((x,i)=>tile(x,i)+(x[0]==="loss"?cropHTML():"")).join("")}</div>
   <div class="err" id="pnErr"></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><button class="btn g" id="pnSave">जतन करा</button><button type="button" class="btn" id="pnSame" style="background:var(--grad);color:#fff">याच शेतकऱ्याचा दुसऱ्या गटातील पंचनामा</button><button type="button" class="btn o" id="pnClr">नवीन / रिकामे करा</button></div>
  </form>
  <div id="pnMsg"></div>
  <h2 style="margin-top:26px">पंचनाम्यांची यादी <small id="pnCnt" style="font:400 16px Mukta;color:var(--mute)"></small></h2>
  <div class="scroll" id="pnList"></div>
  <p class="note" style="font-size:14px">सूचना : आधार क्रमांक व बँक खाते क्रमांक ही संवेदनशील माहिती आहे. नोंदी फक्त या मोबाईल / कॉम्प्युटरमध्ये जतन होतात. यादीत आधार क्रमांकाचे फक्त शेवटचे ४ अंक दिसतात; पंचनाम्यांची एक्सेल शीट फक्त तलाठी लॉग इनमधूनच डाउनलोड करता येते.</p></details>
 </div></div>`;
 const f=document.getElementById("pnF"),er=document.getElementById("pnErr"),E=n=>f.elements[n];
 {const ls=f.elements.loss,lo=f.elements.losso,D=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value");
  const sync=()=>{const o=D.get.call(ls)==="इतर";lo.hidden=!o;if(!o)lo.value=""};
  Object.defineProperty(ls,"value",{configurable:true,get(){const v=D.get.call(ls);return v==="इतर"&&lo.value.trim()?lo.value.trim():v},
   set(v){v=String(v??"");if(!v||LOSS.includes(v)){D.set.call(ls,v);if(v!=="इतर")lo.value=""}else{D.set.call(ls,"इतर");lo.value=v}sync()}});
  ls.addEventListener("change",()=>{sync();if(!lo.hidden)setTimeout(()=>lo.focus(),50)});f.addEventListener("reset",()=>setTimeout(sync,0))}
 const setCat=(k,crop)=>{E("cat").value=k||"";document.querySelectorAll("[data-ct]").forEach(b=>b.classList.toggle("on",b.dataset.ct===k));const sel=E("crop");
  sel.disabled=!k;sel.innerHTML=k?`<option value="">— पिकांची नावे निवडा —</option>`+CROPS[k].map(c=>`<option>${c}</option>`).join("")+`<option value="__o">इतर (स्वतः लिहा)</option>`:`<option value="">— आधी वरील पिकाचा प्रकार निवडा —</option>`;
  E("cropo").hidden=true;E("cropo").value="";if(crop){if(k&&CROPS[k].includes(crop))sel.value=crop;else{sel.value="__o";E("cropo").hidden=false;E("cropo").value=crop}}};
 const mOpts=c=>`<option value="">— पीक —</option>`+(c?CROPS[c].map(x=>`<option>${x}</option>`).join("")+`<option value="__o">इतर (स्वतः लिहा)</option>`:"");
 const rowHTML=()=>`<div class="mrow" style="display:grid;grid-template-columns:1fr 1.3fr .8fr auto;gap:6px;align-items:center;margin-top:6px"><select data-mc><option value="">— प्रकार —</option>${Object.keys(CROPS).map(k=>`<option>${k}</option>`).join("")}</select><select data-mn disabled>${mOpts("")}</select><input data-ma inputmode="decimal" placeholder="क्षेत्र (हे.)"><button type="button" class="btn o sm" data-mx title="काढा">✕</button><input data-mo placeholder="पिकाचे नाव लिहा" hidden style="grid-column:1/-1"></div>`;
 const rowsBox=()=>f.querySelector("[data-rows]");
 const sumArea=()=>{const t=[...rowsBox().querySelectorAll("[data-ma]")].reduce((s,i)=>s+(parseFloat(en(i.value))||0),0);if(E("pmode").value==="multi"&&t>0)E("area").value=String(+t.toFixed(4))};
 const bindRow=rw=>{const c=rw.querySelector("[data-mc]"),n=rw.querySelector("[data-mn]"),o=rw.querySelector("[data-mo]");
  c.onchange=()=>{n.innerHTML=mOpts(c.value);n.disabled=!c.value;o.hidden=true};n.onchange=()=>{o.hidden=n.value!=="__o"};rw.querySelector("[data-ma]").oninput=sumArea;
  rw.querySelector("[data-mx]").onclick=()=>{if(rowsBox().children.length>1)rw.remove();else{c.value="";c.onchange();rw.querySelector("[data-ma]").value=""}sumArea()}};
 const addRow=(v)=>{rowsBox().insertAdjacentHTML("beforeend",rowHTML());const rw=rowsBox().lastElementChild;bindRow(rw);
  if(v){const c=rw.querySelector("[data-mc]"),n=rw.querySelector("[data-mn]");c.value=v.cat||"";c.onchange();if(v.cat&&CROPS[v.cat].includes(v.crop))n.value=v.crop;else if(v.crop){n.value="__o";rw.querySelector("[data-mo]").hidden=false;rw.querySelector("[data-mo]").value=v.crop}rw.querySelector("[data-ma]").value=v.area||""}};
 const setPM=m=>{E("pmode").value=m;f.querySelectorAll("[data-pm]").forEach(b=>b.classList.toggle("on",b.dataset.pm===m));f.querySelector("[data-one]").hidden=m!=="one";f.querySelector("[data-multi]").hidden=m!=="multi";
  if(m==="multi"&&!rowsBox().children.length){addRow();addRow()}};
 const readRows=()=>[...rowsBox().children].map(rw=>{const c=rw.querySelector("[data-mc]").value,n=rw.querySelector("[data-mn]").value;return{cat:c,crop:n==="__o"?rw.querySelector("[data-mo]").value.trim():n,area:String(rw.querySelector("[data-ma]").value).replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)).trim()}}).filter(x=>x.cat||x.crop||x.area);
 const srNext=()=>L.length?Math.max(...L.map(r=>r.sr||0))+1:1;
 const clr=()=>{f.reset();E("id").value="";F.forEach(x=>{E(x[0]).value=x[4]});setCat("");rowsBox().innerHTML="";setPM("one");try{const K=JSON.parse(localStorage.getItem("tb-pn-keep")||"{}"),lv=localStorage.getItem("tb-pn-loss");if(lv&&!K.loss)K.loss=lv;Object.entries(K).forEach(([k,v])=>{if(v&&E(k))E(k).value=v})}catch(e){}if(typeof calcAmt==="function")calcAmt();document.getElementById("pnSr").value=mr(srNext());er.textContent=""};
 const mask=a=>{a=String(a||"");return a.length>4?"XXXX XXXX "+a.slice(-4):a};
 function list(){document.getElementById("pnCnt").textContent=L.length?`— ${mr(L.length)} नोंदी`:"";
  document.getElementById("pnList").innerHTML=L.length?`<table class="stack"><thead><tr><th>Sr</th><th>गाव</th><th>गट</th><th>नुकसान</th><th>पीक</th><th>क्षेत्र (हे.)</th><th>रक्कम ₹</th><th>शेतकरी</th><th>आधार</th><th>मोबाईल</th><th></th></tr></thead><tbody>${
   L.map((r,i)=>`<tr><td>${mr(r.sr)}</td><td>${esc(r.vil)}</td><td>${esc(r.gat)}</td><td>${esc(r.loss)}</td><td>${esc(r.crop||"")}${r.cat?` <small>(${esc(r.cat)})</small>`:""}</td><td>${esc(mr(r.area))}</td><td>${sess.talathi?esc(mr(r.amt)):"*"}</td><td>${esc(r.nm)}</td><td>${esc(mask(r.adh))}</td><td>${esc(r.mob)}</td><td style="white-space:nowrap"><button type="button" class="btn o sm" data-pe="${i}">बदला</button> <button type="button" class="btn o sm" data-pd="${i}">काढा</button></td></tr>`).join("")}</tbody></table>`:`<p style="color:var(--mute)">अजून एकही पंचनामा नोंदवलेला नाही.</p>`;
  document.querySelectorAll("[data-pe]").forEach(b=>b.onclick=()=>{const r=L[+b.dataset.pe];E("id").value=r.sr;F.forEach(x=>{E(x[0]).value=r[x[0]]??""});rowsBox().innerHTML="";if(r.pmode==="multi"&&r.crops){setCat("");setPM("multi");rowsBox().innerHTML="";r.crops.forEach(addRow)}else{setPM("one");setCat(r.cat,r.crop)}document.getElementById("pnSr").value=mr(r.sr);f.scrollIntoView({behavior:"smooth",block:"start"})});
  document.querySelectorAll("[data-pd]").forEach(b=>b.onclick=()=>{const r=L[+b.dataset.pd];if(!confirm(`अनुक्रमांक ${r.sr} — ${r.nm} ही नोंद काढायची?`))return;L.splice(+b.dataset.pd,1);saveP();list();clr()})}
 let same=false;
 /* पिकाच्या प्रकारानुसार प्रति हेक्टरी अनुदान दर */
 const RKEY="tb-pn-rates-v1";let RATE={};try{RATE=JSON.parse(localStorage.getItem(RKEY)||"{}")}catch(e){RATE={}}
 E("amt").insertAdjacentHTML("afterend",'<p id="pnAmtH" hidden style="font-size:13px;color:var(--mute);margin:4px 0 0"></p>');
 const num=v=>parseFloat(String(v??"").replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)));
 const amtOf=r=>{const parts=r.pmode==="multi"&&r.crops?r.crops.map(x=>({cat:x.cat,area:num(x.area)})):[{cat:r.cat,area:num(r.area)}];
  if(!parts.length||parts.some(x=>!x.cat||!(RATE[x.cat]>0)||isNaN(x.area)))return null;
  return{amt:Math.round(parts.reduce((s,x)=>s+x.area*RATE[x.cat],0)),txt:parts.map(x=>`${mr(x.area)} हे. × ₹${mr(RATE[x.cat])} (${x.cat})`).join(" + ")}};
 const calcAmt=()=>{const pm=E("pmode").value,r=pm==="multi"?{pmode:"multi",crops:readRows()}:{pmode:"one",cat:E("cat").value,area:E("area").value},a=amtOf(r),hint=document.getElementById("pnAmtH"),el=E("amt");
  if(a){el.value=a.amt;el.readOnly=true;el.style.background="var(--g2)";hint.innerHTML=`दरानुसार आपोआप : ${a.txt} = <b>₹${mr(a.amt)}</b>`}
  else{el.readOnly=false;el.style.background="";hint.textContent=Object.keys(RATE).length?"या पिकाच्या प्रकारासाठी प्रति हेक्टरी दर भरलेला नाही — रक्कम हाताने लिहा.":"प्रति हेक्टरी दर “तलाठी लॉग इन” मध्ये भरल्यास रक्कम आपोआप येईल."}};
 f.addEventListener("input",e=>{if(e.target!==E("amt"))calcAmt()});f.addEventListener("change",calcAmt);f.addEventListener("click",()=>setTimeout(calcAmt,0));
 const fillSame=r=>{F.forEach(x=>{if(x[0]!=="gat"&&x[0]!=="area")E(x[0]).value=r[x[0]]??""});rowsBox().innerHTML="";
  if(r.pmode==="multi"&&r.crops){setCat("");setPM("multi");rowsBox().innerHTML="";r.crops.forEach(x=>addRow({cat:x.cat,crop:x.crop,area:""}))}else{setPM("one");setCat(r.cat,r.crop)}
  E("gat").value="";E("area").value="";E("amt").value="";calcAmt();f.scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>{try{E("gat").focus()}catch(e){}},300)};
 f.onsubmit=e=>{e.preventDefault();calcAmt();const isSame=same;same=false;er.textContent="";if(!f.elements.losso.hidden&&!f.elements.losso.value.trim()){er.textContent="नुकसानीचा प्रकार “इतर” निवडला आहे — खालील रिकाम्या चौकटीत नुकसानीचा प्रकार लिहा.";f.elements.losso.focus();return}const r={};F.forEach(x=>{r[x[0]]=String(E(x[0]).value||"").trim()});
  ["nm","bank","fid"].forEach(k=>{r[k]=toEnF(k,r[k]);E(k).value=r[k]});
  r.adh=en(r.adh);r.mob=en(r.mob);r.acc=en(r.acc);r.amt=en(r.amt);r.area=String(r.area).replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d));r.ifsc=r.ifsc.toUpperCase();
  r.pmode=E("pmode").value;
  if(r.pmode==="multi"){const rows=readRows();if(rows.length<1)return er.textContent="किमान एक पीक भरा.";
   for(const x of rows){if(!x.cat||!x.crop)return er.textContent="प्रत्येक ओळीत पिकाचा प्रकार व पीक निवडा.";if(isNaN(parseFloat(x.area)))return er.textContent=`${x.crop} — या पिकाखालील क्षेत्र (हेक्टर) भरा.`}
   r.crops=rows;r.cat=[...new Set(rows.map(x=>x.cat))].join(", ");r.crop=rows.map(x=>`${x.crop} (${x.area} हे.)`).join(", ");if(!r.area)r.area=String(+rows.reduce((s,x)=>s+parseFloat(x.area),0).toFixed(4))}
  else{r.cat=E("cat").value;r.crop=E("crop").value==="__o"?String(E("cropo").value).trim():E("crop").value}
  const need=[["vil","गाव"],["gat","गट नंबर"],["loss","नुकसानीचा प्रकार"],["cat","पिकाचा प्रकार (जिरायत / बागायत / फळपिके / भाजीपाला पिके)"],["crop","पिकाचे नाव"],["area","बाधित क्षेत्र"],["nm","शेतकऱ्याचे नाव"]];for(const[k,t]of need)if(!r[k])return er.textContent=`${t} भरा.`;
  if(isNaN(parseFloat(r.area)))return er.textContent="बाधित क्षेत्र आकड्यात लिहा (हेक्टर).";
  if(!r.adh)return er.textContent="आधार क्रमांक भरा — प्रत्येक शेतकऱ्याचा आधार क्रमांक वेगळा असतो, तो भरायलाच हवा.";
  if(!/^\d{12}$/.test(r.adh))return er.textContent="आधार क्रमांक १२ अंकी असावा.";
  r.fid=norm(r.fid);if(!r.fid)return er.textContent="फार्मर आय.डी. भरा — प्रत्येक शेतकऱ्याचा फार्मर आय.डी. वेगळा असतो, तो भरायलाच हवा.";
  {const me=+E("id").value,nn=norm(r.nm).toLowerCase(),fl=x=>String(x||"").trim().toLowerCase(),oth=L.filter(x=>x.sr!==me);
   const ca=oth.find(x=>x.adh===r.adh&&(norm(x.nm).toLowerCase()!==nn||(x.fid&&fl(x.fid)!==fl(r.fid))));
   if(ca)return er.innerHTML=`हा आधार क्रमांक आधीच अनुक्रमांक ${mr(ca.sr)} — <b>${esc(ca.nm)}</b>${ca.fid?` (फार्मर आय.डी. ${esc(ca.fid)})`:""} यांच्या नोंदीत आहे. प्रत्येक शेतकऱ्याचा आधार क्रमांक वेगळा असतो — या शेतकऱ्याचा स्वतःचा आधार क्रमांक भरा.`;
   const cf=oth.find(x=>fl(x.fid)===fl(r.fid)&&(norm(x.nm).toLowerCase()!==nn||(x.adh&&x.adh!==r.adh)));
   if(cf)return er.innerHTML=`हा फार्मर आय.डी. आधीच अनुक्रमांक ${mr(cf.sr)} — <b>${esc(cf.nm)}</b>${cf.adh?` (आधार ${esc(mask(cf.adh))})`:""} यांच्या नोंदीत आहे. प्रत्येक शेतकऱ्याचा फार्मर आय.डी. वेगळा असतो — या शेतकऱ्याचा स्वतःचा फार्मर आय.डी. भरा.`}
  if(r.mob&&!okMob(r.mob))return er.textContent="योग्य १० अंकी मोबाईल नंबर टाका.";
  if(r.ifsc&&!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(r.ifsc))return er.textContent="IFSC कोड चुकीचा वाटतो (उदा. SBIN0001234 — ११ अक्षरे).";
  const id=+E("id").value;if(id){r.sr=id;const i=L.findIndex(x=>x.sr===id);if(i>=0)L[i]=r;else L.push(r)}else{r.sr=srNext();L.push(r)}
  const ok=saveP();keepSave();list();if(isSame){clr();fillSame(r);document.getElementById("pnMsg2").innerHTML=ok?`<div class="ok">अनुक्रमांक ${mr(r.sr)} — ${esc(r.nm)} (गट ${esc(r.gat)}) यांचा पंचनामा जतन झाला. <b>आता याच शेतकऱ्याचा दुसऱ्या गटातील पंचनामा भरा — अनुक्रमांक ${mr(srNext())}.</b> बाकी सर्व माहिती तशीच आहे; फक्त गट नंबर, क्षेत्र (व पिके) भरा.</div>`:`<div class="note">जतन झाले नाही — मोबाईलमध्ये जागा कमी आहे.</div>`;return}
  const keep={dist:r.dist,tal:r.tal,vil:r.vil,loss:r.loss};clr();Object.entries(keep).forEach(([k,v])=>{E(k).value=v});if(r.pmode==="multi"){setPM("multi");rowsBox().innerHTML="";r.crops.forEach(x=>addRow({cat:x.cat,crop:x.crop,area:""}))}else setCat(r.cat,r.crop);
  f.scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>{try{document.getElementById("pnq").focus()}catch(e){}},300);document.getElementById("pnMsg2").innerHTML=ok?`<div class="ok">अनुक्रमांक ${mr(r.sr)} — ${esc(r.nm)} यांचा पंचनामा जतन झाला. आता पुढील खातेदाराची माहिती भरा — अनुक्रमांक ${mr(srNext())} (गाव, नुकसानीचा प्रकार व पीक तसेच ठेवले आहे).</div>`:`<div class="note">जतन झाले नाही — मोबाईलमध्ये जागा कमी आहे.</div>`};
 document.getElementById("pnClr").onclick=clr;
 const keepSave=()=>{try{const K={};["dist","tal","vil","loss"].forEach(k=>{K[k]=String(E(k).value||"").trim()});localStorage.setItem("tb-pn-keep",JSON.stringify(K))}catch(e){}};
 ["dist","tal","vil","loss"].forEach(k=>{E(k).addEventListener("change",keepSave);E(k).addEventListener("input",keepSave)});
 document.getElementById("pnSame").onclick=()=>{if(String(E("nm").value).trim()){same=true;f.onsubmit({preventDefault(){}});return}
  const last=L.length?L.reduce((a,b)=>b.sr>a.sr?b:a):null;if(!last){er.textContent="आधी एका शेतकऱ्याचा पंचनामा भरा.";return}
  clr();fillSame(last);document.getElementById("pnMsg2").innerHTML=`<div class="ok">${esc(last.nm)} यांची माहिती पुन्हा भरली आहे — <b>दुसऱ्या गटाचा पंचनामा, अनुक्रमांक ${mr(srNext())}.</b> फक्त गट नंबर, क्षेत्र (व पिके) भरा.</div>`};
 window.pnList=()=>L;
 const uniq=a=>[...new Set(a.flatMap(x=>String(x||"").split(/\s*,\s*/)).map(x=>x.trim()).filter(Boolean))].join(", ");
 const cropNames=r=>r.pmode==="multi"&&r.crops?r.crops.map(x=>x.crop):[r.crop];
 const farmerRows=(SRC=L)=>{const G=new Map();[...SRC].sort((a,b)=>a.sr-b.sr).forEach(r=>{const k=norm(r.nm).replace(/\s+/g," ").toLowerCase()+"|"+(r.adh||r.fid||r.mob||"");
   if(!G.has(k))G.set(k,[]);G.get(k).push(r)});
  return[...G.values()].map((g,i)=>{const f0=g[0],sum=k=>+g.reduce((s,r)=>s+(parseFloat(r[k])||0),0).toFixed(4);
   return{sr:i+1,dist:uniq(g.map(r=>r.dist)),tal:uniq(g.map(r=>r.tal)),vil:uniq(g.map(r=>r.vil)),gat:uniq(g.map(r=>r.gat)),loss:uniq(g.map(r=>r.loss)),cat:uniq(g.map(r=>r.cat)),
    crop:uniq(g.flatMap(cropNames)),area:sum("area"),amt:sum("amt"),nm:f0.nm,adh:f0.adh,bank:f0.bank,acc:f0.acc,ifsc:f0.ifsc,mob:f0.mob,fid:uniq(g.map(r=>r.fid)),n:g.length}})};
 const CATFILE={"जिरायत":"jirayat","बागायत":"bagayat","फळपिके":"phalpike","भाजीपाला पिके":"bhajipala"};
 /* एका पिकाच्या प्रकारातील नोंदी — अनेक पिकांच्या नोंदीतून फक्त त्या प्रकाराची पिके, क्षेत्र व रक्कम */
 const catRows=cat=>{const out=[];[...L].sort((a,b)=>a.sr-b.sr).forEach(r=>{
   if(r.pmode==="multi"&&r.crops){const P=r.crops.filter(x=>x.cat===cat);if(!P.length)return;
    const tot=r.crops.reduce((s,x)=>s+(num(x.area)||0),0),ar=+P.reduce((s,x)=>s+(num(x.area)||0),0).toFixed(4);
    let amt="";if(RATE[cat]>0)amt=String(Math.round(ar*RATE[cat]));else if(r.amt!==""&&!isNaN(num(r.amt))&&tot>0)amt=String(Math.round(num(r.amt)*ar/tot));
    out.push(Object.assign({},r,{pmode:"one",crops:null,cat,crop:P.length>1?P.map(x=>`${x.crop} (${x.area} हे.)`).join(", "):P[0].crop,area:String(ar),amt}))}
   else if(r.cat===cat)out.push(r)});return out.map((r,i)=>Object.assign({},r,{osr:r.sr,sr:i+1}))};
 window.pnCatCount=cat=>catRows(cat).length;
 const mkSheet=(rows,one)=>{const COLS=[];F.forEach(x=>{COLS.push(x);if(x[0]==="loss"){COLS.push(["cat","Crop Type"]);COLS.push(["crop","Crop Name"])}});
  const head=["Sr No"].concat(COLS.map(x=>x[1])).concat(one?["No Of Entries"]:[]);
  const aoa=[head].concat(rows.map(r=>[r.sr].concat(COLS.map(x=>{const v=r[x[0]]??"";return x[3]==="num"||x[3]==="dec"?(v===""?"":+dg(v)):exV(x[0],v)})).concat(one?[r.n]:[])));
  const ws=XLSX.utils.aoa_to_sheet(aoa);ws["!cols"]=[6,14,12,14,14,16,14,26,12,12,26,16,20,18,14,13,16,10].map(w=>({wch:w}));
  const tc=["adh","acc"].map(k=>XLSX.utils.encode_col(COLS.findIndex(x=>x[0]===k)+1));rows.forEach((r,i)=>{tc.forEach(c=>{const cell=ws[c+(i+2)];if(cell){cell.t="s";cell.v=String(cell.v)}})});return ws};
 window.pnVilExcel=async vil=>{const rows=[...L].filter(r=>norm(r.vil)===vil).sort((a,b)=>a.sr-b.sr).map((r,i)=>Object.assign({},r,{sr:i+1}));if(!rows.length)return false;await loadXLSX();
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,mkSheet(rows,false),"All entries");XLSX.utils.book_append_sheet(wb,mkSheet(farmerRows(rows),true),"Farmer wise");
  await saveFile(new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),`panchname_${String(pnEn.tl?pnEn.tl(vil):vil).replace(/[^\w\-]+/g,"_")||"gav"}.xlsx`);return true};
 const XT="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
 window.pnExcel=async(kind)=>{if(!L.length)return false;try{await loadXLSX();
  if(kind&&kind.startsWith("cat:")){const cat=kind.slice(4),rows=catRows(cat);if(!rows.length)return false;
   const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,mkSheet(rows,false),"All entries");XLSX.utils.book_append_sheet(wb,mkSheet(farmerRows(rows),true),"Farmer wise");
   await saveFile(new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:XT}),`panchname_${CATFILE[cat]||"crop"}.xlsx`);return true}
  const one=kind==="farmer",rows=one?farmerRows():[...L].sort((a,b)=>a.sr-b.sr);
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,mkSheet(rows,one),one?"Farmer wise":"All entries");
  await saveFile(new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:XT}),one?"panchname_shetkari_nihay.xlsx":"panchname_sarv_nondi.xlsx");return true}
  catch(e){return false}};
 window.pnFarmerCount=()=>farmerRows().length;
 window.pnFarmerPreview=()=>{const R=farmerRows();const dupA={};L.forEach(r=>{if(r.adh){(dupA[r.adh]=dupA[r.adh]||new Set()).add(norm(r.nm))}});
  const bad=Object.entries(dupA).filter(([a,s])=>s.size>1);
  return (bad.length?`<div class="note" style="margin:10px 0 0"><b>तपासा :</b> एकच आधार क्रमांक वेगवेगळ्या नावांसाठी भरला आहे — ${bad.map(([a,s])=>`XXXX ${esc(a.slice(-4))} : ${[...s].map(esc).join(", ")}`).join("; ")}. ही नावे वेगवेगळ्या नोंदी म्हणून धरली आहेत.</div>`:"")+
  `<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700">शेतकरीनिहाय यादी येथे पहा (${mr(R.length)} शेतकरी)</summary><div class="scroll"><table><thead><tr><th>Sr</th><th>शेतकरी</th><th>गट</th><th>पिके</th><th>क्षेत्र (हे.)</th><th>अनुदान ₹</th><th>नोंदी</th></tr></thead><tbody>${R.map(r=>`<tr><td>${mr(r.sr)}</td><td>${esc(r.nm)}</td><td>${esc(r.gat)}</td><td>${esc(r.crop)}</td><td>${esc(mr(r.area))}</td><td>${esc(mr(r.amt))}</td><td>${mr(r.n)}</td></tr>`).join("")}</tbody></table></div></details>`};
 {const q=document.getElementById("pnq"),out=document.getElementById("pnres");
  fmBox(q,out,x=>{E("nm").value=x.en||pnEn.nameEn(x.nm);if(x.v)E("vil").value=x.v;E("gat").value=x.gat||"";E("fid").value=fidMk(x.fid)?"":x.fid||"";q.value="";if(window.pnPrevHint)setTimeout(pnPrevHint,0);
    return `<div class="ok" style="margin:8px 0 0">निवडले: <b>${esc(x.nm)}</b> — गट ${esc(x.gat||"-")}. बाधित क्षेत्र, नुकसान व बँक माहिती भरा.</div>`},
   raw=>{const pv=window.pnPrevSearch?pnPrevSearch(raw):[];return{h:pv.length?`<p style="margin:10px 0 2px;font-weight:700;color:var(--p)">📁 “संपूर्ण गावाची माहिती” मधील पूर्वीची माहिती</p>`+pv.map((x,i)=>`<div class="hit"><div><b>${esc(x.nm)}</b></div><div class="m">${esc(x.vil||"")}${x.gat?` · गट ${esc(x.gat)}`:""}${x.bank?` · ${esc(x.bank)}`:""}${x.adh?` · आधार ${esc(mask(x.adh))}`:""}</div><button type="button" class="btn g sm" data-pvx="${i}">निवडा</button></div>`).join(""):"",
    b:()=>out.querySelectorAll("[data-pvx]").forEach(b=>b.onclick=()=>{const x=pv[+b.dataset.pvx];pnFillPrev(x);if(x.gat&&!String(E("gat").value).trim())E("gat").value=x.gat;q.value="";out.innerHTML=`<div class="ok" style="margin:8px 0 0">निवडले: <b>${esc(x.nm)}</b> — बँक व इतर माहिती पूर्वीच्या माहितीतून भरली. गट, क्षेत्र व नुकसान तपासा.</div>`})}})}
 /* जिल्हा → तालुका → गाव : यादी इतर फॉर्मसारखीच ; गावांत आधी आपल्या सजातील गावे */
 const pnLoc=()=>{const o=(i,L)=>{document.getElementById(i).innerHTML=[...new Set(L.filter(Boolean))].map(v=>`<option value="${esc(v)}">`).join("")},j=norm(E("dist").value),t=norm(E("tal").value);o("pn_dist",allDist());o("pn_tal",talsOfD(j));o("pnV",VILLAGES.slice(0,-1).concat((lgdSync(j,t,pnLoc)||[]).map(x=>x.v)))};
 E("dist").addEventListener("change",()=>{E("tal").value=E("vil").value="";pnLoc()});E("tal").addEventListener("change",()=>{E("vil").value="";pnLoc()});
 window.pnPrep=()=>{refreshV();pnLoc();if(!E("id").value)document.getElementById("pnSr").value=mr(srNext())};
 document.querySelectorAll("[data-ct]").forEach(b=>b.onclick=()=>setCat(b.dataset.ct));f.querySelectorAll("[data-pm]").forEach(b=>b.onclick=()=>setPM(b.dataset.pm));f.querySelector("[data-addrow]").onclick=()=>addRow();E("crop").onchange=()=>{E("cropo").hidden=E("crop").value!=="__o"};
 /* ===== संपूर्ण गावाची माहिती : शेतकऱ्यांची पूर्वीची माहिती व इतर माहिती ===== */
 const PKEY="tb-pn-prev-v1";let PREV={files:[],rows:[]};try{PREV=Object.assign({files:[],rows:[]},JSON.parse(localStorage.getItem(PKEY)||"{}"))}catch(e){}
 const savePrev=()=>{try{localStorage.setItem(PKEY,JSON.stringify(PREV));return true}catch(e){return false}};
 const fsz=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
 const today=()=>{const d=new Date(),z=n=>String(n).padStart(2,"0");return mr(`${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()}`)};
 /* मोठ्या फाईली IndexedDB मध्ये (फक्त याच मोबाईल / कॉम्प्युटरमध्ये) */
 const idb=()=>new Promise((ok,no)=>{try{if(!window.indexedDB)return no(new Error("no idb"));const q=indexedDB.open("tb-talathi-files",1);
  q.onupgradeneeded=()=>{const db=q.result;if(!db.objectStoreNames.contains("f"))db.createObjectStore("f",{keyPath:"id",autoIncrement:true})};q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}catch(e){no(e)}});
 const tx=async(mode,fn)=>{const db=await idb();return new Promise((ok,no)=>{const t=db.transaction("f",mode),st=t.objectStore("f");let out;const r=fn(st);if(r)r.onsuccess=()=>{out=r.result};t.oncomplete=()=>ok(out);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})};
 const fAdd=o=>tx("readwrite",st=>st.add(o)),fAll=()=>tx("readonly",st=>st.getAll()),fGet=id=>tx("readonly",st=>st.get(id)),fDel=id=>tx("readwrite",st=>st.delete(id));
 /* एक्सेल शीर्षकांवरून कॉलम ओळखणे (इंग्रजी / मराठी) */
 const HK=[["ifsc",["ifsc"]],["adh",["adhar","aadhar","aadhaar","adhaar","uid","आधार"]],["acc",["a c no","ac no","a/c","account","acc no","खाते क्र","खाते नं","खाते नंबर","खाते क्रमांक","बचत खाते"]],
  ["mob",["mobile","mob no","phone","contact","मोबाईल","मोबाइल","भ्रमणध्वनी"]],["fid",["farmer id","farmerid","farmer i d","agristack","फार्मर","शेतकरी ओळख"]],["bank",["bank","बँक","बॅंक"]],
  ["gat",["gat","survey","s no","सर्वे","गट"]],["vil",["village","गाव"]],["dist",["district","जिल्हा"]],["tal",["taluka","tahsil","तालुका"]],["nm",["name","नाव","लाभार्थी","खातेदार"]]];
 const hNorm=h=>String(h??"").toLowerCase().replace(/[._\-\/()]+/g," ").replace(/\s+/g," ").trim();
 const mapHead=row=>{const m={};row.forEach((h,i)=>{const t=hNorm(h);if(!t||/crop|पीक|पिक/.test(t))return;for(const[k,ws]of HK){if(m[k]===undefined&&ws.some(w=>t.includes(w))){m[k]=i;break}}});return m};
 const cell=v=>{if(typeof v==="number")return Number.isInteger(v)?String(v):String(v);return norm(v)};
 const digits=v=>en(String(v||"")).replace(/\D/g,"");
 const nKey=s=>norm(s).toLowerCase();
 /* नाव मराठीत असो वा इंग्रजीत — दोन्ही एकाच प्रकारे जुळवण्यासाठी */
 const looseN=s=>{s=norm(s);if(!s)return"";let e=hasDev(s)?nameEn(s):s;e=e.toLowerCase().replace(/[^a-z ]/g,"").replace(/w/g,"v").replace(/ph/g,"f").replace(/z/g,"j").replace(/ee/g,"i").replace(/oo/g,"u").replace(/sh/g,"s").replace(/h/g,"").replace(/y/g,"i");
  return e.split(" ").filter(Boolean).map(w=>w[0]+w.slice(1).replace(/[aeiou]/g,"")).join(" ").replace(/(.)\1+/g,"$1")};
 async function parsePrev(file,fileId){await loadXLSX();const wb=XLSX.read(await file.arrayBuffer(),{type:"array"});const out=[];
  wb.SheetNames.forEach(sn=>{const rows=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:true,defval:""});let best=-1,bm=null,bc=0;
   for(let i=0;i<Math.min(rows.length,15);i++){const m=mapHead(rows[i]),c=Object.keys(m).length;if(m.nm!==undefined&&c>bc){bc=c;best=i;bm=m}}
   if(best<0||bc<2)return;rows.slice(best+1).forEach(r=>{const o={src:fileId};Object.entries(bm).forEach(([k,i])=>{o[k]=cell(r[i])});
    if(!o.nm)return;o.adh=digits(o.adh);if(o.adh.length!==12)o.adh=o.adh.length?o.adh:"";o.mob=digits(o.mob).slice(-10);o.acc=digits(o.acc)||norm(o.acc);if(o.ifsc)o.ifsc=String(o.ifsc).toUpperCase().replace(/\s/g,"");out.push(o)})});
  return out}
 const prevKey=o=>o.adh&&o.adh.length===12?"a"+o.adh:"n"+nKey(o.nm)+"|"+(o.mob||o.fid||o.acc||"");
 const mergePrev=rows=>{const M=new Map(PREV.rows.map(r=>[prevKey(r),r]));rows.forEach(r=>{const k=prevKey(r),o=M.get(k);M.set(k,o?Object.assign({},o,Object.fromEntries(Object.entries(r).filter(([,v])=>v!==""&&v!=null))):r)});PREV.rows=[...M.values()]};
 /* पंचनाम्यात पूर्वीची माहिती शोधणे */
 window.pnPrevFind=(q)=>{if(!PREV.rows.length)return[];const a=digits(q.adh),m=digits(q.mob),fi=norm(q.fid).toLowerCase(),n=nKey(q.nm);
  if(a.length===12){const r=PREV.rows.filter(x=>x.adh===a);if(r.length)return r}
  if(fi){const r=PREV.rows.filter(x=>norm(x.fid).toLowerCase()===fi);if(r.length)return r}
  if(m.length===10){const r=PREV.rows.filter(x=>x.mob===m);if(r.length)return r}
  if(n){const k=looseN(q.nm);if(k.length>=4){const r=PREV.rows.filter(x=>looseN(x.nm)===k);if(r.length)return r}}return[]};
 const PF=["nm","adh","bank","acc","ifsc","mob","fid"];
 const fillPrev=(x,force)=>{PF.forEach(k=>{if(x[k]&&(force||!String(E(k).value).trim()))E(k).value=toEnF(k,x[k])});if(x.vil&&!String(E("vil").value).trim())E("vil").value=x.vil;
  document.getElementById("pnPrevH").innerHTML=`<div class="ok" style="margin:6px 0 0">पूर्वीची माहिती भरली — <b>${esc(x.nm)}</b>. एकदा तपासून घ्या.</div>`};
 const prevLine=x=>`<b>${esc(x.nm)}</b>${x.vil?` · ${esc(x.vil)}`:""}${x.adh?` · आधार ${esc(mask(x.adh))}`:""}${x.bank?` · ${esc(x.bank)}`:""}${x.acc?` · खाते …${esc(String(x.acc).slice(-4))}`:""}${x.mob?` · ${esc(x.mob)}`:""}`;
 const prevStat=()=>{const b=document.getElementById("pnPrevS");if(!b)return;const n=PREV.rows.length;
  b.innerHTML=n?`<span style="color:var(--g);font-weight:700">📁 “संपूर्ण गावाची माहिती” मधील ${mr(n)} शेतकऱ्यांची पूर्वीची माहिती शोधात व फॉर्ममध्ये आपोआप वापरली जात आहे.</span>`:""};
 const prevHint=()=>{const h=document.getElementById("pnPrevH");if(!h)return;prevStat();if(!PREV.rows.length){h.innerHTML="";return}
  const ta=digits(E("adh").value),tf=norm(E("fid").value).toLowerCase();
  const r=pnPrevFind({adh:E("adh").value,mob:E("mob").value,fid:E("fid").value,nm:E("nm").value}).filter(x=>(ta.length!==12||!x.adh||x.adh===ta)&&(!tf||!x.fid||norm(x.fid).toLowerCase()===tf)).slice(0,5);
  if(!r.length){h.innerHTML="";return}
  const same=r.length===1&&PF.every(k=>!r[0][k]||String(E(k).value).trim()===String(r[0][k]));if(same){h.innerHTML="";return}
  h.innerHTML=`<div class="note" style="margin:6px 0 0;font-size:15px"><b>“संपूर्ण गावाची माहिती” मध्ये या शेतकऱ्याची पूर्वीची माहिती सापडली :</b>${r.map((x,i)=>`<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:6px"><span>${prevLine(x)}</span><button type="button" class="btn g sm" data-pf="${i}">ही माहिती भरा</button></div>`).join("")}</div>`;
  h.querySelectorAll("[data-pf]").forEach(b=>b.onclick=()=>fillPrev(r[+b.dataset.pf],true))};
 E("nm").closest(".pnf").insertAdjacentHTML("beforeend",'<div id="pnPrevH"></div>');
 E("nm").closest(".pnf").querySelector("label").insertAdjacentHTML("afterend",'<p style="font-size:13px;color:var(--p);margin:0 0 4px;font-weight:700">मुद्दा ९ ते १५ (नावापासून पुढील सर्व माहिती) इंग्रजीमध्ये भरा. मराठीत लिहिल्यास ती आपोआप इंग्रजीत बदलते — एकदा तपासा.</p>');
 ["nm","bank","fid","ifsc"].forEach(k=>E(k).addEventListener("change",()=>{const v=E(k).value;const n=toEnF(k,v);if(n!==v)E(k).value=n;else if(k!=="fid"||/[a-z]/.test(v))E(k).value=String(v).toUpperCase()}));
 ["nm","adh","mob","fid"].forEach(k=>{E(k).addEventListener("change",prevHint);E(k).addEventListener("input",()=>{const d=digits(E(k).value);if((k==="adh"&&d.length===12)||(k==="mob"&&d.length===10))prevHint()})});
 window.pnPrevHint=prevHint;window.pnPrevSearch=(raw)=>{if(!PREV.rows.length)return[];const t=en(raw).toLowerCase(),d=digits(raw),w=raw.toLowerCase().split(" ").filter(Boolean);
  return PREV.rows.filter(x=>(d.length>=4&&(String(x.adh).includes(d)||String(x.mob).includes(d)||String(x.fid).includes(d)||String(x.gat||"").includes(t)))||(!/\d/.test(t)&&(w.every(y=>String(x.nm).toLowerCase().includes(y))||(()=>{const xe=looseN(x.nm);return raw.split(" ").filter(Boolean).every(y=>xe.includes(looseN(y)))})()))).slice(0,10)};
 window.pnFillPrev=x=>fillPrev(x,true);
 /* फोल्डर HTML */
 /* फोल्डर २ व ३ : गावनिहाय — आधी गाव निवडा, मग त्या गावाची माहिती अपलोड */
 const pnVils=()=>{const c=typeof myTS==="function"&&sess.talathi?myTS():null;return c?c.vils.slice():VILLAGES.filter(v=>!/इतर/.test(v))};
 const pnSel=()=>{const v=pnVils();return window._pnFV||(v.length===1?v[0]:"")};
 const vSel=k=>`<select class="pnFV" data-kh="v" id="pnFV${k}" aria-label="गाव निवडा"><option value="">— गाव निवडा —</option>${pnVils().map(v=>`<option ${v===pnSel()?"selected":""}>${esc(v)}</option>`).join("")}${PREV.files.some(m=>!m.vil)||window._pnOld?`<option value="__none" ${pnSel()==="__none"?"selected":""}>जुन्या फाईली (गाव ठरवलेले नाही)</option>`:""}</select>`;
 const HERE='<p class="tfN">फक्त याच मोबाईल / कॉम्प्युटरमध्ये जतन होते.</p>';
 const folderHTML=()=>tfF("p","📁","४. शेतकऱ्यांची पूर्वीची माहिती",'<span class="pill p" id="pnPrevN" hidden></span>',`${vSel("p")}
   <div class="tfBt"><label class="btn g sm">⬆️ एक्सेल / CSV<input type="file" id="pnPrevU" accept=".xlsx,.xls,.csv,.ods" multiple hidden></label><button type="button" class="btn o sm" id="pnPrevT">⬇️ नमुना एक्सेल</button></div>
   <div id="pnPrevM" style="font-size:14px"></div><div id="pnPrevL"></div>${HERE}`)
  +tfF("o","📁","५. इतर माहिती",'<span class="pill p" id="pnOthN" hidden></span>',`${vSel("o")}
   <div class="tfBt"><label class="btn g sm">⬆️ फाईल अपलोड<input type="file" id="pnOthU" multiple hidden></label><label class="btn o sm">📷 फोटो काढा<input type="file" id="pnOthC" accept="image/*" capture="environment" hidden></label></div>
   <div id="pnOthM" style="font-size:14px"></div><div id="pnOthL"></div>${HERE}`);
 const pillN=(id,n,t)=>{const p=document.getElementById(id);if(p){p.hidden=!n;p.textContent=mr(n)+" "+t}};
 async function fileList(kind,boxId){const box=document.getElementById(boxId);if(!box)return;let A=[];try{A=(await fAll());if(A.some(x=>x.kind==="oth"&&!x.vil))window._pnOld=1;if(kind==="oth")pillN("pnOthN",A.filter(x=>x.kind==="oth").length,"फाईली");A=A.filter(x=>x.kind===kind&&(kind==="prev"||(x.vil||"__none")===pnSel())).sort((a,b)=>b.id-a.id)}catch(e){A=null}
  if(kind==="prev")pillN("pnPrevN",PREV.rows.length,"शेतकरी");const sv=pnSel();if(!sv){box.innerHTML="";return}
  if(kind==="prev"){const meta=PREV.files.filter(m=>(m.vil||"__none")===sv).slice().reverse();box.innerHTML=meta.length?meta.map(m=>`<div class="tfV"><div><b>${esc(m.name)}</b> <small>${mr(m.n)} शेतकरी · ${esc(m.dt)}</small></div><div class="tfBt">${A&&A.some(x=>x.id===m.fid)?`<button type="button" class="btn o sm" data-fo="${m.fid}">डाउनलोड</button>`:""}<button type="button" class="btn o sm" data-pdel="${esc(m.key)}">काढा</button></div></div>`).join(""):`<p class="tfN">अजून फाईल नाही.</p>`}
  else{if(A===null){box.innerHTML=`<p class="err">या ब्राउझरमध्ये फाईली जतन करण्याची सोय उपलब्ध नाही (Private / Incognito मोड बंद करून पहा).</p>`;return}
   box.innerHTML=A.length?A.map(x=>`<div class="tfV"><div><b>${esc(x.name)}</b> <small>${fsz(x.size)} · ${esc(x.dt)}</small></div><div class="tfBt"><button type="button" class="btn o sm" data-fv="${x.id}">उघडा</button><button type="button" class="btn o sm" data-fo="${x.id}">डाउनलोड</button><button type="button" class="btn o sm" data-fx="${x.id}">काढा</button></div></div>`).join(""):`<p class="tfN">अजून फाईल नाही.</p>`}
  box.querySelectorAll("[data-fo]").forEach(b=>b.onclick=async()=>{const x=await fGet(+b.dataset.fo);if(x)await saveFile(x.blob,x.name)});
  box.querySelectorAll("[data-fv]").forEach(b=>b.onclick=async()=>{const x=await fGet(+b.dataset.fv);if(!x)return;const u=URL.createObjectURL(x.blob);const w=window.open(u,"_blank");if(!w)await saveFile(x.blob,x.name);setTimeout(()=>URL.revokeObjectURL(u),60000)});
  box.querySelectorAll("[data-fx]").forEach(b=>b.onclick=async()=>{const x=A.find(y=>y.id===+b.dataset.fx);if(!confirm(`“${x?x.name:""}” ही फाईल काढायची?`))return;await fDel(+b.dataset.fx);fileList(kind,boxId)});
  box.querySelectorAll("[data-pdel]").forEach(b=>b.onclick=async()=>{const m=PREV.files.find(y=>y.key===b.dataset.pdel);if(!m||!confirm(`“${m.name}” ही फाईल व तिच्यातील शेतकऱ्यांची माहिती काढायची?`))return;
   PREV.files=PREV.files.filter(y=>y!==m);PREV.rows=PREV.rows.filter(r=>r.src!==m.key);savePrev();try{if(m.fid)await fDel(m.fid)}catch(e){}fileList("prev",boxId);prevHint()})}
 function bindFolders(){const pu=document.getElementById("pnPrevU"),pm=document.getElementById("pnPrevM");if(!pu)return;fileList("prev","pnPrevL");fileList("oth","pnOthL");
  document.querySelectorAll(".pnFV").forEach(fv=>fv.onchange=()=>{window._pnFV=fv.value;const h=fv.closest("[data-pnfold]");setTimeout(()=>pnFoldersMount(h),0)});
  const needV=el=>{if(pnSel()&&pnSel()!=="__none")return false;el.innerHTML=`<span class="err">आधी गाव निवडा.</span>`;const fv=el.closest(".tfF").querySelector(".pnFV");if(fv){fv.focus();fv.scrollIntoView({behavior:"smooth",block:"center"})}return true};
  pu.onchange=async()=>{const fs=[...pu.files];pu.value="";if(needV(pm))return;const sv=pnSel();for(const fl of fs){pm.innerHTML=`“${esc(fl.name)}” वाचत आहे…`;
    const key="f"+Date.now()+Math.random().toString(36).slice(2,6);let rows=[];try{rows=await parsePrev(fl,key)}catch(e){pm.innerHTML=`<span class="err">“${esc(fl.name)}” वाचता आली नाही. फाईल एक्सेल (.xlsx) किंवा CSV आहे का ते तपासा; इंटरनेट चालू ठेवा.</span>`;continue}
    if(!rows.length){pm.innerHTML=`<span class="err">“${esc(fl.name)}” मध्ये शेतकऱ्याच्या नावाचा कॉलम सापडला नाही. पहिल्या ओळीत “Name Of The Farmer” / “शेतकऱ्याचे नाव” असे शीर्षक असावे — नमुना एक्सेल पहा.</span>`;continue}
    rows.forEach(r=>{r.vil=sv});
    let fid=null;try{fid=await fAdd({kind:"prev",name:fl.name,type:fl.type,size:fl.size,dt:today(),blob:fl,vil:sv})}catch(e){}
    const before=PREV.rows.length;mergePrev(rows);PREV.files.push({key,name:fl.name,dt:today(),n:rows.length,fid,vil:sv});
    if(!savePrev()){PREV.rows=PREV.rows.filter(r=>r.src!==key);PREV.files.pop();pm.innerHTML=`<span class="err">जागा कमी असल्याने जतन झाले नाही.</span>`;continue}
    pm.innerHTML=`<span style="color:var(--g);font-weight:700">“${esc(fl.name)}” — ${mr(rows.length)} नोंदी वाचल्या (${mr(PREV.rows.length-before)} नवीन शेतकरी, बाकी आधीच्या माहितीत अद्ययावत).</span>`}
   fileList("prev","pnPrevL");prevHint()};
  document.getElementById("pnPrevT").onclick=async()=>{try{await loadXLSX();const wb=XLSX.utils.book_new();const ws=XLSX.utils.aoa_to_sheet([["Name Of The Farmer","Farmers Adhar No","Bank Name","Savings A C No","Branch IFSC Code","Mobile No","Farmer id","Village","Gat Number"],["रामेश्वर भागवत गोरे","123412341234","State Bank of India","12345678901","SBIN0001234","9876543210","","हिरडगाव","125"]]);
   ws["!cols"]=[26,16,20,18,14,13,16,14,12].map(w=>({wch:w}));XLSX.utils.book_append_sheet(wb,ws,"Farmers");await saveFile(new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),"shetkari_purvichi_mahiti_namuna.xlsx")}catch(e){pm.innerHTML=`<span class="err">नमुना डाउनलोड झाला नाही — इंटरनेट तपासा.</span>`}};
  const om=document.getElementById("pnOthM"),up=async inp=>{const fs=[...inp.files];inp.value="";if(needV(om))return;let n=0;for(const fl of fs){try{await fAdd({kind:"oth",name:fl.name||("photo_"+Date.now()+".jpg"),type:fl.type,size:fl.size,dt:today(),blob:fl,vil:pnSel()});n++}catch(e){om.innerHTML=`<span class="err">“${esc(fl.name)}” जतन झाली नाही (जागा कमी असेल).</span>`}}
   if(n)om.innerHTML=`<span style="color:var(--g);font-weight:700">${mr(n)} फाईल “${esc(pnSel())}” च्या फोल्डरमध्ये जतन झाली.</span>`;fileList("oth","pnOthL")};
  document.getElementById("pnOthU").onchange=e=>up(e.target);document.getElementById("pnOthC").onchange=e=>up(e.target)}
 /* फोल्डर २ व ३ कोणत्याही पानात लावणे — एका वेळी एकाच ठिकाणी (id सारखे असल्याने) */
 window.pnFoldersMount=el=>{if(!el)return;document.querySelectorAll("[data-pnfold]").forEach(x=>{if(x!==el)x.innerHTML=""});el.innerHTML=folderHTML();bindFolders()};
 let pOtp=null,pMob="";
 function talBox(){const b=document.getElementById("pnTal");
  if(sess.talathi){b.innerHTML=`<div class="who" style="margin:0 0 10px"><span>लॉग इन : तलाठी — ${esc(sess.talathi)}</span><button type="button" class="btn o sm" id="pnOut">लॉग आउट</button></div>
    <div class="card" style="margin:0 0 14px;background:var(--g2)"><h4 style="margin:0 0 4px">पिकांच्या प्रकारानुसार प्रति हेक्टरी अनुदान</h4>
     <p style="font-size:14px;color:var(--mute);margin:0 0 6px">प्रत्येक प्रकारासाठी प्रति हेक्टर दर (₹) लिहा. पंचनाम्यात अनुदान रक्कम = बाधित क्षेत्र × हा दर, आपोआप येईल.</p>
     <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:4px 12px">${Object.keys(CROPS).map(k=>`<div><label style="margin-top:6px">${k} <small>(₹ / हेक्टर)</small></label><input data-rate="${k}" inputmode="numeric" value="${RATE[k]?esc(RATE[k]):""}" placeholder="उदा. 13600"></div>`).join("")}</div>
     <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn g" id="pnRateS">दर जतन करा</button>${L.length?`<button type="button" class="btn o" id="pnRateA">सर्व नोंदींची अनुदान रक्कम या दराने पुन्हा मोजा</button>`:""}</div><div id="pnRateM" style="font-size:14px;margin-top:6px"></div></div>
    <p style="margin:0 0 10px">एकूण <b>${mr(L.length)}</b> पंचनामे नोंदवलेले आहेत.</p>
    ${L.length?`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">
     <div class="card" style="margin:0"><h4 style="margin:0 0 4px">१. सर्व नोंदी</h4><p style="font-size:14px;color:var(--mute);margin:0 0 8px">प्रत्येक गटाची स्वतंत्र नोंद — एकूण ${mr(L.length)} नोंदी.</p><button type="button" class="btn g" data-xk="all" style="width:100%">एक्सेल डाउनलोड करा</button></div>
     <div class="card" style="margin:0"><h4 style="margin:0 0 4px">२. शेतकरीनिहाय एकत्रित</h4><p style="font-size:14px;color:var(--mute);margin:0 0 8px">प्रत्येक शेतकऱ्यासाठी एक स्वतंत्र नोंद — त्या शेतकऱ्याचे सर्व गट व पिके कॉमा देऊन, त्याच्याच गटांचे बाधित क्षेत्र व अनुदान रकमेची बेरीज — एकूण ${mr(pnFarmerCount())} शेतकरी.</p><button type="button" class="btn g" data-xk="farmer" style="width:100%">एक्सेल डाउनलोड करा</button></div></div>
     <div class="card" style="margin:10px 0 0"><h4 style="margin:0 0 4px">३. पिकाच्या प्रकारानुसार स्वतंत्र एक्सेल (४ प्रकार)</h4><p style="font-size:14px;color:var(--mute);margin:0 0 8px">प्रत्येक प्रकारासाठी वेगळी एक्सेल फाईल — त्यात फक्त त्याच प्रकाराच्या नोंदी. एका फाईलमध्ये २ शीट : “All entries” (गटनिहाय) व “Farmer wise” (शेतकरीनिहाय). एकाच गटात वेगवेगळ्या प्रकारांची पिके असल्यास प्रत्येक पीक त्याच्या प्रकाराच्या फाईलमध्ये, त्याच्याच क्षेत्र व अनुदानासह जाते.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px">${Object.keys(CROPS).map(k=>{const n=pnCatCount(k);return `<button type="button" class="btn ${n?"g":"o"}" data-xk="cat:${k}" ${n?"":"disabled"} style="width:100%">${k}<br><small style="font-weight:400">${n?mr(n)+" नोंदी — एक्सेल":"नोंद नाही"}</small></button>`}).join("")}</div></div>${pnFarmerPreview()}`:`<p style="color:var(--mute);margin:0">अजून एकही पंचनामा नोंदवलेला नाही.</p>`}<div class="err" id="pnXlE2"></div>
    <p style="font-size:14px;color:var(--mute);margin:8px 0 0">एक्सेलमध्ये आधार व बँक खाते क्रमांक पूर्ण असतात — फाईल सुरक्षित ठेवा.</p><h3 style="margin:14px 0 0">📁 संपूर्ण गावाची माहिती</h3><div data-vdfold></div><div data-pnfold></div>`;
 const rd=()=>{const o={};document.querySelectorAll("#pnTal [data-rate]").forEach(i=>{const v=num(i.value);if(v>0)o[i.dataset.rate]=v});return o};
   document.getElementById("pnRateS").onclick=()=>{RATE=rd();try{localStorage.setItem(RKEY,JSON.stringify(RATE))}catch(e){}calcAmt();document.getElementById("pnRateM").innerHTML=`<span style="color:var(--g);font-weight:700">दर जतन झाले. आता नवीन पंचनाम्यांमध्ये अनुदान रक्कम आपोआप मोजली जाईल.</span>`};
   const ra=document.getElementById("pnRateA");if(ra)ra.onclick=()=>{RATE=rd();try{localStorage.setItem(RKEY,JSON.stringify(RATE))}catch(e){}let n=0,skip=0;L.forEach(r=>{const a=amtOf(r);if(a){r.amt=String(a.amt);n++}else skip++});saveP();list();calcAmt();
    document.getElementById("pnRateM").innerHTML=`<span style="color:var(--g);font-weight:700">${mr(n)} नोंदींची अनुदान रक्कम पुन्हा मोजली.</span>${skip?` ${mr(skip)} नोंदींसाठी दर नसल्याने बदल केला नाही.`:""}`};
   document.getElementById("pnOut").onclick=()=>{sess.talathi=null;list()};
   document.querySelectorAll("#pnTal [data-xk]").forEach(x=>x.onclick=async()=>{x.disabled=true;const ok=await pnExcel(x.dataset.xk);x.disabled=false;document.getElementById("pnXlE2").textContent=ok?"":"एक्सेल डाउनलोड झाली नाही. इंटरनेट चालू आहे का ते तपासा."});
   {const a=b.querySelector("[data-vdfold]");if(a&&window.vdMount)vdMount(a);pnFoldersMount(b.querySelector("[data-pnfold]"))}prevHint();return}
  prevHint();
  b.innerHTML=`<p style="font-size:15px;color:var(--mute);margin:0 0 6px">एक्सेल शीट फक्त तलाठी भाऊसाहेबांनाच डाउनलोड करता येते.</p>
   ${fbLoginHTML("staff","pnT")}`;
  fbBindLogin("pnT","staff",()=>list())}
 window.pnTalBox=talBox;
 const tb=document.getElementById("pnTalBtn"),tc=document.getElementById("pnTalCard");
 const tbTxt=()=>{tb.textContent=(tc.hidden?"":"✕ ")+(sess.talathi?"तलाठी लॉग इन ✓":"तलाठी लॉग इन")};
 tb.onclick=()=>{tc.hidden=!tc.hidden;talBox();tbTxt();if(!tc.hidden)tc.scrollIntoView({behavior:"smooth",block:"start"})};
 const _tb=talBox;talBox=function(){_tb();tbTxt()};
 const _list=list;list=function(){_list();talBox()};
 clr();list();
}
/* शीट लहान करून (gzip) पाठवणे व पुन्हा उघडणे */
async function pxZip(o){const u=new Uint8Array(await new Response(new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());let t="";for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(t)}
async function pxUnzip(z){const b=atob(z),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text())}
/* पंचनामे → 📁 दुष्काळ मदत 2026-27 */
{const box=document.getElementById("dmBox"),box2=document.getElementById("dkBox"),ST=[null,null,null];let OUT=null,busy=false,FL=[],GOT="",CON=true,SHR=true,MS={},PB="";
 /* तयार झालेल्या अंतिम शीट : याच मोबाईल / कॉम्प्युटरमध्ये (IndexedDB); तशी सोय नसेल तर पान उघडे असेपर्यंत */
 const db=(mode,fn)=>new Promise((ok,no)=>{let q;try{q=indexedDB.open("tb-dushkal",1)}catch(e){return no(e)}q.onupgradeneeded=()=>q.result.createObjectStore("f",{keyPath:"name"});q.onerror=()=>no(q.error);
  q.onsuccess=()=>{const t=q.result.transaction("f",mode),r=fn(t.objectStore("f"));t.oncomplete=()=>{q.result.close();ok(r&&r.result)};t.onerror=t.onabort=()=>{q.result.close();no(t.error)}}});
 const sortF=()=>FL.sort((a,b)=>b.at-a.at);
 const NM=[["तहसीलकडून मिळालेली एक्सेल शीट","","ही तहसीलकडून मिळालेली शीट दिसत नाही. “Farmer ID, Survey No., Farmer Name, Parcel Damaged” हे कॉलम असलेली मूळ फाईल द्या."],
  ["संपूर्ण गावाचा ८-अ नमुना","संपूर्ण गावाचा ८-अ नमुना ई-फेरफारमधून : अहवाल → खातेदार संबंधी अहवाल → खातेदार अहवाल. यामध्ये संपूर्ण गावाचा ८-अ मिळतो.","हा गावाचा ८-अ दिसत नाही. “खाते क्रमांक, कृषिक क्षेत्र, खातेदाराचे (शेतकरी) नाव, सर्व्हे क्रमांक” हे कॉलम असलेली फाईल द्या."],
  ["तुम्ही बनविलेली पंचनामा एक्सेल शीट","आधार नंबर, बँकेचा खाते नंबर, IFSC कोड, बँकेचे नाव हे ४ कॉलम डिलीट करून उर्वरित राहिलेली एक्सेल","ही पंचनामा शीट दिसत नाही. “Gat Number” (गट नंबर) आणि “Name Of The Farmer” (शेतकऱ्याचे नाव) हे कॉलम असलेली फाईल द्या."]];
 const UN=["ओळी","खाती","शेतकरी"],SM='font-size:15px;color:var(--mute);margin:2px 0 0';
 const zipLib=()=>window.JSZip?Promise.resolve():new Promise((ok,no)=>{const t=document.createElement("script");t.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";t.onload=ok;t.onerror=()=>no({m:"इंटरनेट जोडणी तपासा व पुन्हा दाबा."});document.body.appendChild(t)});
 const sheets=buf=>{const w=XLSX.read(buf,{type:"array",cellNF:true});return w.SheetNames.map(n=>{const s=w.Sheets[n],ref=s["!ref"];if(!ref)return[n,[]];const g=XLSX.utils.decode_range(ref),o=[];
   for(let r=0;r<=g.e.r;r++){const a=[];for(let c=0;c<=Math.min(g.e.c,80);c++){const x=s[XLSX.utils.encode_cell({r,c})];let v=x&&x.t!=="e"&&x.v!==undefined?x.v:null;
     /* एक्सेलने 14/6 या गटाची तारीख केली असेल तर पुन्हा 14/6 */
     if(typeof v==="number"&&x.z&&XLSX.SSF.is_date(x.z)){const d=XLSX.SSF.parse_date_code(v);if(d)v=d.d+"/"+d.m}a.push(v)}o.push(a)}return[n,o]})};
 /* पंचनामा शीटची प्रत : आधार, बँक, IFSC, मोबाईल, फार्मर आयडी लपवून (शेवटचे ४ अंक) ; कॉलमची नावे व रचना तशीच */
 const PXC=/adh?ar|aadhaar|आधार|bank|बँक|a ?\/ ?c\b|acc?ount n|खाते क्र|ifsc|mobile|phone|मोबा|फोन/i,p4=v=>{const t=en(String(v)).replace(/\D/g,"");return t.length>=8?"XXXX"+t.slice(-4):"•••"};
 const pxMask=shs=>{let hd=[];const S=shs.map(([n,R])=>[n,R.slice(0,6000).map(r=>{const a=r.slice(0,60);while(a.length&&(a[a.length-1]===null||a[a.length-1]===""))a.pop();return a})]).filter(([,R])=>R.some(r=>r.length)).slice(0,5).map(([n,R])=>{
   let hi=-1,best=0;R.slice(0,12).forEach((r,i)=>{const c=r.filter(v=>typeof v==="string"&&v.trim()&&v.length<80).length;if(c>best&&r.some(v=>/name|नाव/i.test(v||""))){best=c;hi=i}});const C=new Set();
   if(hi>=0){for(let i=Math.max(0,hi-1);i<=Math.min(hi+1,R.length-1);i++){if(i!==hi&&R[i].filter(v=>v!==null&&v!=="").length<3)continue;R[i].forEach((v,j)=>{if(typeof v==="string"&&v.length<80&&PXC.test(v))C.add(j)})}if(!hd.length)hd=R[hi].map(v=>norm(v).slice(0,60)).filter(Boolean).slice(0,40)}
   return[String(n).slice(0,40),R.map((r,i)=>r.map((v,j)=>{if(v===null||v==="")return null;if(C.has(j)&&i>hi)return p4(v);
    if(typeof v==="number")return v>=1e8?p4(Math.round(v)):v;return String(v).slice(0,500).replace(/[0-9०-९]{9,}|[0-9०-९]{4}[ -][0-9०-९]{4}[ -][0-9०-९]{4}|[0-9०-९]{5}[ -][0-9०-९]{5}/g,p4).replace(/\b[A-Z]{4}0[A-Z0-9]{6}\b/gi,"•••")}))]});return{S,hd,n:S.reduce((t,x)=>t+x[1].length,0)}};
 const slot=(i,k2)=>{const s=ST[i],n=NM[i];return `<div class="dmS" style="border:2px solid ${s&&s.ok?"#138808":"#f2c200"};border-radius:12px;padding:12px;margin:0 0 12px;background:var(--card,#fff)">
   <h4 style="margin:0">${s&&s.ok?"✅":"📄"} ${mr(i+1)}. ${n[0]}</h4>${n[1]?`<p style="${SM}">(${n[1]})</p>`:""}
   ${s?s.ok?`<p style="margin:8px 0 0;font-size:16px;overflow-wrap:anywhere"><b>${esc(s.name)}</b><br>${mr(s.d.rows.length)} ${UN[i]}${s.d.vil?` · गाव : ${esc(s.d.vil)}`:""}</p>${s.d.noId?`<p style="margin:4px 0 0;font-size:15px">${mr(s.d.noId)} ठिकाणी फार्मर आयडी नाही. ते नाव व गटावरून जुळवले जातील.</p>`:""}${s.d.noAr?`<p style="margin:4px 0 0;font-size:15px">बाधित क्षेत्र सापडले नाही. जुळणी होईल, पण अंतिम शीटमध्ये पंचनाम्याचे क्षेत्र दिसणार नाही.</p>`:""}${s.d.uk&&s.d.uk.length?`<p style="margin:6px 0 0;font-size:15px;color:var(--r)">हे कॉलम ओळखता आले नाहीत, त्यातील क्षेत्र धरलेले नाही : <b>${s.d.uk.map(esc).join(", ")}</b></p>`:""}${s.d.priv?`<p style="margin:6px 0 0;font-size:15px;color:var(--r)">या फाईलमध्ये आधार / बँकेचे कॉलम अजून आहेत. ते वापरले जाणार नाहीत, पण डिलीट करून फाईल देणे जास्त सुरक्षित आहे.</p>`:""}${s.px&&!k2?`<label style="display:flex;gap:8px;align-items:flex-start;margin:4px 0 0;font-size:14px;font-weight:600;line-height:1.25;cursor:pointer"><input type="checkbox" id="dmSh" ${SHR?"checked":""} style="width:22px;height:22px;min-height:22px;flex:0 0 22px;margin:0"><span>ही पंचनामा शीट मास्टर लॉगिनला पाहण्यास उपलब्ध होईल. (आधार, बँक, मोबाईल व फार्मर आयडी लपवून)</span></label>`:""}`:`<p style="margin:8px 0 0;font-size:16px${s.err?";color:var(--r)":""}">${esc(s.err||"वाचत आहे…")}</p>`:""}
   <label class="btn ${s&&s.ok?"o":"g"}" style="display:inline-flex;align-items:center;justify-content:center;cursor:pointer;margin:10px 0 0">${s&&s.ok?"दुसरी फाईल द्या":"एक्सेल शीट अपलोड करा"}<input type="file" data-dm="${i}" accept="${i?".xlsx,.xls,.csv,.ods":".xlsx"},application/vnd.openxmlformats-officedocument.spreadsheetml.sheet${i?",application/vnd.ms-excel,text/csv":""}" hidden></label></div>`};
 const warn=()=>{const v=ST.map(s=>s&&s.ok?s.d.vil:"");for(const[a,b]of[[0,1],[0,2],[1,2]])if(v[a]&&v[b]&&!DMAD.sameVil(v[a],v[b]))return `<div class="err" style="margin:0 0 10px">⚠ फाईल ${mr(a+1)} मध्ये गाव “${esc(v[a])}” आणि फाईल ${mr(b+1)} मध्ये “${esc(v[b])}” आहे. तिन्ही फाईली एकाच गावाच्या आहेत का ते तपासा.</div>`;return""};
 const row=(a,b,c)=>`<tr${c?` style="background:${c};color:#111"`:""}><td>${a}</td><td style="text-align:right"><b>${mr(b)}</b></td></tr>`;
 const fin=()=>{const all=ST.every(s=>s&&s.ok),O=OUT,un=O?O.ent[0]:0;
  return `<div class="dmS4" style="border:2px solid var(--p);border-radius:12px;padding:12px;margin:0 0 12px;background:var(--g2)"><h4 style="margin:0 0 4px">⚙️ ${mr(4)}. अंतिम एक्सेल शीट तयार करा</h4>${warn()}
   <p style="${SM}">${all?"तिन्ही फाईली मिळाल्या. खालील बटण दाबा.":"वरील तिन्ही एक्सेल शीट अपलोड केल्यावर हे बटण चालू होईल."}</p>
   ${all?`<label style="display:flex;gap:10px;align-items:flex-start;margin:10px 0 0;padding:12px;border:2px solid var(--p);border-radius:10px;background:var(--card,#fff);font-size:16px;font-weight:600;cursor:pointer"><input type="checkbox" id="dmC" ${CON?"checked":""} ${busy?"disabled":""} style="width:26px;height:26px;min-height:26px;flex:0 0 26px;margin:0"><span>अंतिम यादी उत्पन्न दाखला व फळपिकांच्या माहितीसाठी शेतकऱ्यांना उपलब्ध होईल करिता संमती आहे.<small style="display:block;font-weight:400;color:var(--mute);font-size:14px;margin-top:4px">उपलब्ध करायची नसेल तर ही खूण काढा. एक्सेल शीट तरीही तयार होईल.</small></span></label>
    ${CON&&!sess.talathi?`<p class="note" style="margin:8px 0 0;font-size:15px">यादी शेतकऱ्यांना उपलब्ध करण्यासाठी तलाठी लॉग इन आवश्यक आहे. शीट आधी तयार करता येईल व लॉग इन केल्यावर उपलब्ध करता येईल.</p>`:""}`:""}
   <button type="button" class="btn g" id="dmGo" ${all&&!busy?"":"disabled"} style="width:100%;margin-top:10px">${O?"अंतिम एक्सेल शीट पुन्हा तयार करा":"अंतिम एक्सेल शीट तयार करा"}</button><div class="err" id="dmE" role="alert"></div>
   ${O?`<div class="ok" id="dmOk" role="status" style="margin:10px 0"><b>✅ अंतिम एक्सेल शीट डाउनलोडसाठी तयार झाली आहे.</b><br>खालील ५ क्रमांकाच्या “अंतिम एक्सेल शीट” फोल्डरमध्ये ती ठेवली आहे.</div>
    <div class="scroll" style="margin:12px 0"><table><thead><tr><th>माहिती</th><th style="text-align:right">संख्या</th></tr></thead><tbody>${row("Yes : नाव तंतोतंत जुळले (हिरवा), ओळी",O.c.g,"#92D050")}${row("Yes : नाव थोड्या फरकाने जुळले (फिकट हिरवा), ओळी",O.c.l,"#CCFFCC")}${row("No : पंचनामा यादीत जुळले नाही, ओळी",O.c.n)}${row("मूळ फाईलमध्ये Yes होते, आता No, ओळी",O.c.y2n)}${row("सामाईक खात्यात हिस्सा काढला, ओळी",O.c.sh)}${row("८-अ मध्ये नाव व गट सापडले नाही, ओळी",O.c.no8)}${row("रक्कम मिळाली नाही, ओळी",O.zr.length)}${row("पंचनाम्यातील जुळल्या नाहीत अशा नोंदी",un)}${O.fr?row("“फळपिके” शीट : फळपीक असलेल्या नोंदी",O.fr.L.length)+row("त्यात मिश्र पीक : फळपिकाचे क्षेत्र तपासून भरा",O.fr.mix):""}</tbody></table></div>
    <p style="margin:0;font-size:15px"><b>पोर्टलवर भरण्यापूर्वी तपासा :</b> अंतिम शीटच्या कॉलम ${O.A.last+6} (इतर माहिती) मध्ये “तपासा” शोधा. पोर्टलवर ही रंगीत शीट नाही, तहसीलची मूळ शीटच भरा.</p>`:""}</div>
   <div data-dmfold="5"></div>`};
 /* 📁 अंतिम एक्सेल शीट : पंचनामे पानावर (५) व उत्पन्नाचा दाखला → “संपूर्ण गावाची माहिती” मध्ये, दोन्हीकडे तेच */
 /* WhatsApp : फोनने एक्सेल थेट पाठवू दिली तर शेअर खिडकी ; नाहीतर फाईल जतन करून WhatsApp उघडणे */
 let WG="",WB="",WM="";const waIc=`<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`,
  waBt=k=>`<button type="button" class="btn dmW" data-dmw="${esc(k)}" aria-label="WhatsApp वर शीट पाठवा" title="WhatsApp वर शीट पाठवा" ${WB?"disabled":""}>${WB===k?"…":waIc}</button>`,
  waMs=k=>`${WG===k?`<div class="${WM==="s"?"ok":"note"}" role="status" style="margin:8px 0 0;font-size:16px">${WM==="s"?`✅ शीट फोनच्या Downloads मध्ये जतन झाली.<br>WhatsApp उघडा, व्यक्ती निवडा, मग 📎 → Document मधून सर्वात वरची फाईल जोडा.<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("दुष्काळ मदत 2026-27 : अंतिम एक्सेल शीट")}" style="display:flex;justify-content:center;margin:8px 0 0;background:#128c4b;color:#fff;text-decoration:none">WhatsApp उघडा</a>`:"शीट पाठवता आली नाही. इंटरनेट तपासून पुन्हा दाबा."}</div>`:""}`,
  /* एकच ओळ : गाव · एक्सेल डाउनलोड · काढा · WhatsApp */
  vNm=v=>{const T=sess.talathi&&myTS();return T&&T.vils&&T.vils.find(g=>DMAD.sameVil(v,g))||v||""},
  rowH=(v,at,tx,dis,k,x)=>`<div class="dmR"><b>${esc(v)}</b><button type="button" class="btn g" ${at}="${esc(k)}" ${dis?"disabled":""}>${tx}</button>${x?`<button type="button" class="btn o" data-dmx="${esc(k)}">काढा</button>`:""}${waBt(k)}</div>${waMs(k)}`;
 async function wa5(k){if(WB)return;const FL=ALL();if(!sess.talathi){window._dmGo=k;location.hash="talathi";return}WB=k;WG="";folds();try{const x=FL.find(y=>y.name===k),y=x?null:SV5.find(z=>z.id===k);if(!x&&!y)throw 0;const F=new File([x?x.blob:await blob5(y)],x?x.name:y.f,{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
   if(await waSend(F)!=="ok"){await saveFile(F,F.name);WG=k;WM="s"}}catch(e){console.warn(e);WG=k;WM="e"}WB="";folds()}
 /* यादी शेतकऱ्यांना आपोआप उपलब्ध होते. न झाल्यासच कारण व बटण : पंचनामे पानावर शीट तयार केल्यावर लगेच, “संपूर्ण गावाची माहिती” मध्ये उपलब्ध होईपर्यंत */
 const item=(x,t)=>{const m=MS[x.name];return rowH(x.pub?x.pub.v:vNm(x.vil),"data-dmd",GOT===x.name?"✅ डाउनलोड झाले":`${sess.talathi?"⬇️":"🔒"} एक्सेल डाउनलोड`,0,x.name,1)
   +(x.list&&(t?!x.pub||m:m&&!m.ok)?`<div style="font-size:15px;margin:0 0 8px">${m&&m.ask?`<label style="margin-top:4px">ही यादी आपल्या कोणत्या गावाची आहे?</label><select data-dmv="${esc(x.name)}"><option value="">— गाव निवडा —</option>${m.ask.map(v=>`<option>${esc(v)}</option>`).join("")}</select>`:""}
      ${m&&m.t?`<div class="${m.ok?"ok":m.wait?"note":"err"}" role="status" style="margin:4px 0 0">${m.t}</div>`:""}
      ${m&&(m.wait||m.ok)?"":`<button type="button" class="btn g" data-dmp="${esc(x.name)}" style="width:100%;margin-top:6px">शेतकऱ्यांना उपलब्ध करा</button>`}</div>`:"")};
 /* ☁️ सर्व्हरवरील अंतिम शीट : तलाठी लॉग इन केल्यावर कोणत्याही मोबाईल / कॉम्प्युटरवर दिसते. SV5 = सर्व्हरवर असलेल्या ; MT5 = तयार केल्याची नोंद आहे पण शीट अजून त्याच जुन्या मोबाईल / कॉम्प्युटरमध्ये आहे */
 let SV5=[],MT5=[],SVu="",SVb=0,SVd="",SVe="";const isAF=f=>/^antim[ _]?excel/i.test(String(f||"")),fdt=t=>{const d=new Date(+t||0),p=n=>String(n).padStart(2,"0");return mr(`${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()}`)},
  onDev=v=>FL.some(x=>x.vil&&DMAD.sameVil(x.vil,v)),svS=()=>SV5.filter(y=>!onDev(y.v)),mtS=()=>MT5.filter(y=>!onDev(y.v)&&!SV5.some(z=>norm(z.v)===norm(y.v)));
 window.dmSrv=async f=>{if(!window.FB||!FB.bhList||typeof FBU==="undefined"||!FBU||FBU.kind!=="staff"||FBU.role!=="talathi"||tPend()){if(SVu){SVu="";SV5=[];MT5=[];folds()}return}
  const ts=myTS();if(!ts||!ts.vils||!ts.vils.length)return;const u=FBU.uid+"|"+ts.ji+"|"+ts.ta+"|"+ts.vils.join();if(SVb||!f&&SVu===u)return;SVb=1;
  try{const[L,M]=await Promise.all([FB.bhList(norm(ts.ji),norm(ts.ta)),FB.dmGet(ts.ji,ts.ta).catch(()=>[])]);if(!FBU||!u.startsWith(FBU.uid+"|"))return;
   const my=v=>ts.vils.find(g=>norm(g)===norm(v))||"";SV5=L.filter(y=>isAF(y.f)&&my(y.v)).sort((a,b)=>b.at-a.at);
   const Q=new Map();M.filter(y=>y.u===FBU.uid).forEach(y=>{const v=my(y.v)||ts.vils.find(g=>DMAD.sameVil(y.v,g))||"";if(v&&!(Q.has(v)&&Q.get(v).a>=y.a))Q.set(v,{v,a:y.a})});MT5=[...Q.values()];SVu=u}
  catch(e){console.warn("dmSrv",e&&e.code||e)}finally{SVb=0;folds();window.byMt&&byMt()}};
 window.dmMiss=v=>{const y=mtS().find(z=>norm(z.v)===norm(v));return y?fdt(y.a):""};
 const item5=y=>rowH(y.v,"data-dms",SVd===y.id?"डाउनलोड होत आहे…":"⬇️ एक्सेल डाउनलोड",SVd,y.id,0),
  miss5=()=>{const L=mtS();return L.length?`<div class="note" style="margin:10px 0 0;font-size:16px">${L.map(y=>`<b>${esc(y.v)}</b> : अंतिम शीट ${fdt(y.a)} रोजी <b>दुसऱ्या मोबाईल / कॉम्प्युटर / ब्राउझरवर</b> तयार केली आहे.`).join("<br>")}<br>ती येथे आणण्यासाठी त्या वेळी डाउनलोड केलेली <b>Antim_Excel_Sheet…</b> फाईल (Downloads फोल्डरमधून) एकदाच द्या. नंतर ती सर्व मोबाईलवर दिसेल.<label class="btn g" style="display:flex;align-items:center;justify-content:center;cursor:pointer;margin:10px 0 0">तयार असलेली अंतिम शीट द्या<input type="file" data-dmu multiple accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden></label></div>`:""};
 async function blob5(y){const t=await FB.bhSheet(y),L=t.match(/.{1,10920}/g).map(z=>Uint8Array.from(atob(z),c=>c.charCodeAt(0)));return new Blob(L,{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}
 async function down5(id){const y=SV5.find(z=>z.id===id);if(!y||SVd)return;SVd=id;SVe="";folds();try{await saveFile(await blob5(y),y.f)}catch(e){console.warn(e);SVe="डाउनलोड झाले नाही. इंटरनेट तपासून बटण पुन्हा दाबा."}SVd="";folds()}
 const folds=()=>{list2();return folds1()},folds1=()=>document.querySelectorAll("[data-dmfold]").forEach(el=>{const t=el.dataset.dmfold==="t",S5=svS(),N5=FL.length+S5.length;
  const none=t?`<p class="tfN">अजून तयार नाही — <a href="#panchname">दुष्काळ मदत 2026-27</a> मध्ये तयार करा.</p>`:`<p style="${SM}">अजून अंतिम एक्सेल शीट तयार केलेली नाही. तयार झाल्यावर ती येथे दिसेल.</p>`;
  const body=(N5?FL.map(x=>item(x,t)).join("")+S5.map(item5).join(""):mtS().length?"":none)+miss5()+`<div class="err" data-dme role="alert" style="min-height:0;margin:0">${SVe}</div>`;
  el.innerHTML=t?tfF("x","📁","अंतिम एक्सेल शीट — दुष्काळ मदत",N5?`<span class="pill p">${mr(N5)}</span>`:"",body)
   :`<div class="dmS5" style="border:2px solid ${N5?"#138808":"#f2c200"};border-radius:12px;padding:12px;background:var(--card,#fff)"><h4 style="margin:0">📁 ${mr(5)}. अंतिम एक्सेल शीट</h4>${body}</div>`;
  el.querySelectorAll("[data-dmd]").forEach(b=>b.onclick=()=>down(b.dataset.dmd));el.querySelectorAll("[data-dmx]").forEach(b=>b.onclick=()=>del(b.dataset.dmx));
  el.querySelectorAll("[data-dms]").forEach(b=>b.onclick=()=>down5(b.dataset.dms));el.querySelectorAll("[data-dmw]").forEach(b=>b.onclick=()=>wa5(b.dataset.dmw));el.querySelectorAll("[data-dmu]").forEach(i=>i.onchange=()=>{const L=[...i.files];if(L.length&&window.byTake)byTake(L)});
  el.querySelectorAll("[data-dmp]").forEach(b=>b.onclick=()=>{const x=FL.find(y=>y.name===b.dataset.dmp);if(!x)return;const s=el.querySelector("[data-dmv]");
   if(s&&s.dataset.dmv===x.name&&!s.value){s.focus();return}
   if(!x.con&&!confirm("अंतिम यादी उत्पन्न दाखला व फळपिकांच्या माहितीसाठी शेतकऱ्यांना उपलब्ध होईल करिता संमती आहे."))return;x.con=1;pub(x,s&&s.dataset.dmv===x.name?s.value:"")})});
 window.dmFolds=()=>{folds();dmSrv()};
 /* संमतीनंतर : यादी सर्व्हरवर गावाच्या फोल्डरमध्ये (उत्पन्नाचा दाखला → संपूर्ण गावाची माहिती → ३. जुळविलेली यादी) */
 async function pub(x,pick){const say=(t,o)=>{MS[x.name]={t,...o};folds()};if(PB)return;const keepF=()=>db("readwrite",s=>s.put(x)).catch(()=>{});
  if(!sess.talathi){keepF();return say(`आधी तलाठी लॉग इन करा : <a href="#income">उत्पन्नाचा दाखला → तलाठी लॉग इन</a>. मग तेथील “संपूर्ण गावाची माहिती” मध्ये हेच बटण दाबा.`)}
  const ts=myTS();if(!ts){keepF();return say(`आधी <a href="#income">उत्पन्नाचा दाखला → तलाठी लॉग इन</a> मध्ये आपला जिल्हा, तालुका, सजा व गावे निवडा.`)}
  let v=pick;if(!v){const c=ts.vils.filter(g=>DMAD.sameVil(x.vil,g));if(x.vil&&c.length===1)v=c[0];else{keepF();return say(`फाईलमधील गाव “${esc(x.vil||"—")}” आपल्या सजातील गावांशी आपोआप जुळले नाही. खाली गाव निवडून पुन्हा दाबा.`,{ask:ts.vils.slice()})}}
  PB=x.name;say(`⏳ “${esc(v)}” ची यादी पाठवत आहे… पान बंद करू नका.`,{wait:1});
  try{const L=await vdVillages(ts.ji,ts.ta,true);if(VD.err)throw{code:VD.err};const sk=MATCH.devSkel(norm(v)),e=L.find(y=>norm(y.vil)===norm(v))||L.map(y=>[MATCH.sim(sk,MATCH.devSkel(norm(y.vil))),y]).filter(z=>z[0]>=.9&&DMAD.sameVil(v,z[1].vil)&&!ts.vils.some(g=>norm(g)===norm(z[1].vil))).sort((a,b)=>b[0]-a[0]).map(z=>z[1])[0];
   /* त्याच गावाची यादी थोड्या वेगळ्या स्पेलिंगने असेल (हिरडगाव / हिराडगाव) तर तीच अद्ययावत करणे */
   if(e)v=e.vil;
   /* आधीची यादी वाचता आली नाही तर काहीही बदलायचे नाही */
   const old=e&&e.n?await vdEntryRows(e):[];if(e&&e.n&&!old.length)throw{code:"net"};
   const M=DMAD.merge(old,x.list),r=await vdPush(M.rows.map(y=>({...y,v})));PB="";
   if(r.bad.length){folds();return say(r.bad.join("<br>"))}
   x.pub={v,dt:now()};await keepF();say(`“${esc(v)}” गावाची यादी उपलब्ध झाली. एकूण ${mr(M.rows.length)} नोंदी${dmRep(),M.keep?`, त्यात आधीच्या यादीतील या शीटमध्ये नसलेल्या ${mr(M.keep)} नोंदी तशाच ठेवल्या`:""}.`,{ok:1})}
  catch(e){console.error(e);PB="";say(esc(e&&e.code?fbErr(e.code):"यादी पाठवता आली नाही. इंटरनेट तपासून पुन्हा दाबा."))}}
 /* 📊 शीट तयार केल्याची नोंद मास्टरच्या अहवालासाठी : फक्त गाव, तारीख, संख्या. लॉग इन / मंजुरी नसेल तर ती मिळाल्यावर ; या मोबाईलमधील जुन्या शीटचीही */
 let rB=0;window.dmRep=async()=>{if(rB||!window.FB||!FB.dmPut||typeof FBU==="undefined"||!FBU||FBU.kind!=="staff"||FBU.role!=="talathi"||tPend())return;const ts=myTS();if(!ts||!ts.vils||!ts.vils.length)return;const u=FBU.uid;rB=1;
  try{for(const x of FL.slice()){const g=x.pub?1:0,sig=u+"|"+x.at+"|"+g;if(x.rp===sig)continue;if(!FBU||FBU.uid!==u)break;
   const c=x.vil?ts.vils.filter(z=>DMAD.sameVil(x.vil,z)):[],v=x.rv&&ts.vils.includes(x.rv)?x.rv:c.length===1?c[0]:ts.saja||ts.vils[0];
   const fr=new Set((x.list||[]).map(r=>r.fid||r.nm)).size;
   await FB.dmPut(ts.ji,ts.ta,v,"s_"+x.name.replace(/^Antim_Excel_Sheet_|_Dushkal_Madat.*$/g,"").replace(/[^A-Za-z0-9]+/g,"_"),{a:x.at,n:x.n,...(fr?{c:fr}:{}),...(g?{p:1}:{}),s:norm(x.pub?x.pub.v:c.length===1?c[0]:x.vil||v)});
   x.rv=v;x.rp=sig;await db("readwrite",s=>s.put(x)).catch(()=>{})}}catch(e){console.warn("dmRep",e&&e.code||e)}
  /* संमती दिलेल्या पंचनामा शीट मास्टरकडे ; न गेल्यास पुढच्या वेळी पुन्हा */
  try{if(FB.pxPut)for(const x of FL.slice()){const px=x.px;if(!px||!FBU||FBU.uid!==u)continue;const z=await pxZip(px.S);if(z.length>9e5){delete x.px;await db("readwrite",s=>s.put(x)).catch(()=>{});continue}
    const c=x.vil?ts.vils.filter(z=>DMAD.sameVil(x.vil,z)):[];await FB.pxPut(x.name.replace(/^Antim_Excel_Sheet_|_Dushkal_Madat.*$/g,"").replace(/[^A-Za-z0-9]+/g,"_").slice(0,60),{v:norm(c.length===1?c[0]:x.vil||x.rv||ts.saja||"").slice(0,80),ta:ts.ta,ji:ts.ji,a:x.at,n:px.n,f:px.f,h:px.hd},z);
    if(x.px===px){delete x.px;await db("readwrite",s=>s.put(x)).catch(()=>{})}}}catch(e){console.warn("dmPx",e&&e.code||e)}rB=0};
 const now=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()}, ${p(d.getHours())}:${p(d.getMinutes())}`};
 const vname=()=>{const v=(ST[0]&&ST[0].ok&&ST[0].d.vil||"").replace(/[^A-Za-z0-9]+/g,"_");return v||"gav"};
 const draw=()=>{const o=box.querySelector("details"),op=!!(o&&o.open);/* सुरुवातीला बंद : फक्त फोल्डरचे नाव दिसते */
  box.innerHTML=`<details class="card" style="margin:12px 0 16px;border:2px solid #f2c200" ${op?"open":""}><summary style="cursor:pointer;font-weight:800;font-size:20px;min-height:44px;display:flex;align-items:center;gap:10px;list-style:none"><span aria-hidden="true">📁</span><span style="flex:1">दुष्काळ मदत 2026-27 (एक्सेल शीट इथे तयार करून मिळेल)</span><span aria-hidden="true">▾</span></summary>
   <p style="font-size:15px;margin:8px 0 12px">खालील 3 एक्सेल शीट द्या व चौथे बटण दाबून 5 वी अंतिम एक्सेल शीट तयार करा.</p><a class="dmPdf" href="mahiti-excel-format.pdf" target="_blank" rel="noopener"><span class="dmPi" aria-hidden="true">📁</span><span class="dmPt"><b>या फॉर्मॅटमध्ये एक्सेल शीट अपलोड करा</b><small>PDF आधी बघा</small></span><span class="dmPb">PDF पहा</span></a>${[0,1,2].map(slot).join("")}${fin()}</details>`;
  box.querySelectorAll("[data-dm]").forEach(x=>x.onchange=()=>{const f=x.files[0];if(f)take(+x.dataset.dm,f)});
  box.querySelector("#dmGo").onclick=go;const k=box.querySelector("#dmC");if(k)k.onchange=()=>{CON=k.checked;draw()};const sk=box.querySelector("#dmSh");if(sk)sk.onchange=()=>{SHR=sk.checked};draw2();folds()};
 async function take(i,f){if(busy)return;if(OUT)CON=true;OUT=K2=null;ST[i]={name:f.name};draw();
  try{await loadXLSX();const buf=await f.arrayBuffer(),u=new Uint8Array(buf);if(!i&&!(u[0]===80&&u[1]===75))throw{m:"ही जुन्या प्रकारची (.xls) किंवा पासवर्ड असलेली फाईल आहे. कॉम्प्युटरवर Excel मध्ये उघडून “Save As → Excel Workbook (.xlsx)” करून द्या."};
   const sh=sheets(u),d=[DMAD.read1,DMAD.read2,DMAD.read3][i](sh);
   if(!d){const o=[DMAD.read1,DMAD.read2,DMAD.read3].findIndex((g,k)=>{try{return k!==i&&g(sh)}catch(e){return false}});throw{m:o>=0?`ही “${NM[o][0]}” आहे. ती ${mr(o+1)} क्रमांकावर अपलोड करा.`:NM[i][2]}}
   ST[i]={name:f.name,ok:1,d,buf:i?null:u};if(i===2){SHR=true;try{ST[i].px=pxMask(sh)}catch(e){console.warn("px",e)}}}
  catch(e){ST[i]={name:f.name,err:e&&e.m||(window.XLSX?"एक्सेल वाचता आली नाही. फाईल तपासा.":"इंटरनेट जोडणी तपासा व पुन्हा प्रयत्न करा.")}}draw()}
 async function go(){if(busy||!ST.every(s=>s&&s.ok))return;busy=true;OUT=null;draw();const b=()=>box.querySelector("#dmGo");box.querySelectorAll("[data-dm]").forEach(x=>x.disabled=true);let last=0,er="",NEW=null;
  const tick=async p=>{const n=performance.now();if(n-last<40)return;b().textContent=`तयार होत आहे… ${mr(Math.round(p*100))}%`;await new Promise(r=>setTimeout(r,0));last=performance.now()};
  try{b().textContent="तयार होत आहे…";await zipLib();const O=await DMAD.build(ST[0].d,ST[1].d,ST[2].d,tick);b().textContent="एक्सेल बनत आहे…";await new Promise(r=>setTimeout(r,20));
   const z=await DMAD.write(await JSZip.loadAsync(ST[0].buf),O);const blob=await z.generateAsync({type:"blob",compression:"DEFLATE",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),
    x={name:`Antim_Excel_Sheet_${vname().replace(/_+$/,"")}_Dushkal_Madat_2026-27.xlsx`,vil:ST[0].d.vil,n:O.rows.length,at:Date.now(),dt:now(),con:CON?1:0,list:O.list,blob,...(SHR&&ST[2].px?{px:{...ST[2].px,f:String(ST[2].name).slice(0,120)}}:{})};
   GOT="";delete MS[x.name];NEW=x;OUT=O;FL=FL.filter(y=>y.name!==x.name).concat(x);sortF();try{await db("readwrite",s=>s.put(x))}catch(e){console.warn(e)}}
  catch(e){console.error(e);er=e&&e.m||"अंतिम शीट तयार करताना अडचण आली. तिन्ही फाईली तपासून पुन्हा प्रयत्न करा."}
  busy=false;draw();if(er)box.querySelector("#dmE").textContent=er;else{box.querySelector("#dmOk").scrollIntoView({behavior:"smooth",block:"center"});if(NEW&&NEW.con)await pub(NEW,"");dmRep()}}
 /* ===== 📁 २. जिरायत, बागायत, फळबाग क्षेत्र आपोआप भरलेली यादी : तीच ३ एक्सेल शीट, पिकांचा प्रकार तलाठी निवडतात ===== */
 let FK=[],K2=null,KT="",KE="";const ALL=()=>FL.concat(FK),SKY="tb-dk-pik1",KN={j:"जिरायत पिके",b:"बागायत पिके",f:"फळबाग पिके"};
 let SEL={j:[],b:[],f:[...DMAD.FRS]};try{const s=JSON.parse(localStorage.getItem(SKY)||"null");if(s&&["j","b","f"].every(z=>Array.isArray(s[z])))SEL=s}catch(e){}
 const has3=()=>ST[2]&&ST[2].ok,crp=()=>has3()?ST[2].cl||(ST[2].cl=DMAD.cropList(ST[2].d.rows)):null;
 const kList=z=>{const c=crp(),F=DMAD.FRS;if(c)return c.filter(([k])=>z==="f"?F.has(k)||!DMAD.OCL.some(x=>x[0]===k):!F.has(k));return(z==="f"?[...F]:DMAD.OCL.slice(0,24).map(x=>x[0])).map(k=>[k,0])};
 const kWarn=()=>{const c=crp();if(!c)return"";const n=k=>["j","b","f"].filter(z=>SEL[z].includes(k)).length,u=c.filter(x=>!n(x[0])),t=c.filter(x=>n(x[0])>1);
  return(u.length?`<div class="err" style="margin:6px 0 0;min-height:0">प्रकार निवडणे बाकी : ${u.map(x=>`${esc(x[0])} (${mr(x[1])})`).join(", ")}</div>`:"")+(t.length?`<div class="note" style="margin:6px 0 0;font-size:14px">दोन प्रकारांत निवडलेली पिके : ${t.map(x=>esc(x[0])).join(", ")}. यांचे क्षेत्र रिकामे राहील.</div>`:"")};
 const list2=()=>{const e=box2.querySelector("#dkL");if(!e)return;e.innerHTML=FK.length?`<div class="dmS5" style="border:2px solid #138808;border-radius:12px;background:var(--card,#fff)"><h4 style="margin:0">📁 ${mr(5)}. तयार झालेली यादी</h4>${FK.map(x=>rowH(vNm(x.vil),"data-dmd",GOT===x.name?"✅ डाउनलोड झाले":`${sess.talathi?"⬇️":"🔒"} एक्सेल डाउनलोड`,0,x.name,1)).join("")}</div>`:"";
  e.querySelectorAll("[data-dmd]").forEach(b=>b.onclick=()=>down(b.dataset.dmd));e.querySelectorAll("[data-dmx]").forEach(b=>b.onclick=()=>del(b.dataset.dmx));e.querySelectorAll("[data-dmw]").forEach(b=>b.onclick=()=>wa5(b.dataset.dmw))};
 function draw2(){const o=box2.querySelector("details"),op=!!(o&&o.open),all=ST.every(s=>s&&s.ok),any=["j","b","f"].some(z=>SEL[z].length),nt=z=>!nn(z)&&has3()&&ST[2].d.rows.some(x=>x.seg&&x.seg.some(g=>g.c===z))?"✅ शीटमधून घेतले":mr(nn(z))+" निवडली",nn=z=>{const c=crp();return c?c.filter(x=>SEL[z].includes(x[0])).length:SEL[z].length},k=K2&&K2.kf;
  box2.innerHTML=`<details class="card" style="margin:12px 0 16px;border:2px solid #f2c200" ${op?"open":""}><summary style="cursor:pointer;font-weight:800;display:flex;align-items:center;list-style:none"><span aria-hidden="true">📁</span><span style="flex:1">दुष्काळ मदत 2026-27 (जिरायत, बागायत, फळबाग क्षेत्र आपोआप भरलेली यादी बनवा)</span><span aria-hidden="true">▾</span></summary>
   <div class="dkT" role="group" aria-label="पिकांचा प्रकार">${["j","b","f"].map(z=>`<button type="button" data-dkt="${z}" aria-expanded="${KT===z}" class="${KT===z?"on":""}">📁 ${KN[z]}<small>${nt(z)}</small></button>`).join("")}</div>
   ${KT?`<div class="dkP"><b>${KN[KT]} निवडा</b><div>${kList(KT).map(([c,n])=>`<label><input type="checkbox" data-dkc="${esc(c)}" ${SEL[KT].includes(c)?"checked":""}><span>${esc(c)}${n?` <small>(${mr(n)})</small>`:""}</span></label>`).join("")||"या यादीत अशी पिके नाहीत."}</div></div>`:""}<div id="dkW">${kWarn()}</div>
   <div style="height:8px"></div>${[0,1,2].map(i=>slot(i,1)).join("")}
   <div class="dmS4" style="border:2px solid var(--p);border-radius:12px;background:var(--g2)"><h4 style="margin:0">⚙️ ${mr(4)}. क्षेत्र भरलेली यादी तयार करा</h4>${warn()}<button type="button" class="btn g" id="dkGo" ${all&&any&&!busy?"":"disabled"} style="width:100%">${K2?"यादी पुन्हा तयार करा":"यादी तयार करा"}</button><div class="err" id="dkE" role="alert">${esc(KE)}</div>
   ${k?`<div class="scroll" id="dkOk" style="margin:6px 0"><table><tbody>${row("✅ क्षेत्र भरलेल्या ओळी (व्यक्तिगत खाते)",k.fill,"#92D050")}${row("त्यात जास्तीचे क्षेत्र कमी केले",k.cut)}${row("सामाईक खाते : क्षेत्र भरलेले नाही",k.jt)}${row("₹५,००० जमा : No ऐवजी Yes केले",k.y5)}${row("रिकामे ठेवले : “शेरा” पाहून भरा",k.bl,"#FFE699")}</tbody></table></div>`:""}</div><div id="dkL"></div></details>`;
  box2.querySelectorAll("[data-dkt]").forEach(b=>b.onclick=()=>{KT=KT===b.dataset.dkt?"":b.dataset.dkt;draw2();const f=box2.querySelector(`[data-dkt="${b.dataset.dkt}"]`);f&&f.focus({preventScroll:true})});
  box2.querySelectorAll("[data-dkc]").forEach(b=>b.onchange=()=>{const c=b.dataset.dkc;SEL[KT]=SEL[KT].filter(x=>x!==c).concat(b.checked?c:[]);try{localStorage.setItem(SKY,JSON.stringify(SEL))}catch(e){}
   if(K2){K2=null;draw2();return}box2.querySelector("#dkW").innerHTML=kWarn();box2.querySelector(`[data-dkt="${KT}"] small`).textContent=nt(KT);box2.querySelector("#dkGo").disabled=!(all&&!busy&&["j","b","f"].some(z=>SEL[z].length))});
  box2.querySelectorAll("[data-dm]").forEach(x=>{x.disabled=busy;x.onchange=()=>{const f=x.files[0];if(f)take(+x.dataset.dm,f)}});box2.querySelector("#dkGo").onclick=go2;list2()}
 async function go2(){if(busy||!ST.every(s=>s&&s.ok))return;busy=true;K2=null;KE="";draw();const b=()=>box2.querySelector("#dkGo");box.querySelectorAll("[data-dm]").forEach(x=>x.disabled=true);let last=0;
  const tick=async p=>{const n=performance.now();if(n-last<40)return;b().textContent=`तयार होत आहे… ${mr(Math.round(p*100))}%`;await new Promise(r=>setTimeout(r,0));last=performance.now()};
  try{if(!ST[0].d.ac)throw{m:"तहसीलच्या शीटमध्ये जिरायत, बागायत व फळपिके यांचे “Sown Area” आणि “Affected Area” हे ६ कॉलम सापडले नाहीत. तहसीलकडून आलेली मूळ शीट द्या."};b().textContent="तयार होत आहे…";await zipLib();
   const O=DMAD.area(await DMAD.build(ST[0].d,ST[1].d,ST[2].d,tick),SEL);b().textContent="एक्सेल बनत आहे…";await new Promise(r=>setTimeout(r,20));const z=await DMAD.write(await JSZip.loadAsync(ST[0].buf),O),blob=await z.generateAsync({type:"blob",compression:"DEFLATE",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),
    x={name:`Kshetra_Bharleli_Yadi_${vname().replace(/_+$/,"")}_Dushkal_Madat_2026-27.xlsx`,k2:1,vil:ST[0].d.vil,n:O.rows.length,at:Date.now(),dt:now(),blob};K2=O;GOT="";FK=[x].concat(FK.filter(y=>y.name!==x.name));try{await db("readwrite",s=>s.put(x))}catch(e){console.warn(e)}}
  catch(e){console.error(e);KE=e&&e.m||"यादी तयार करताना अडचण आली. तिन्ही फाईली तपासून पुन्हा प्रयत्न करा."}
  busy=false;draw();const k=box2.querySelector("#dkOk");if(k)k.scrollIntoView({behavior:"smooth",block:"center"})}
 /* डाउनलोडसाठी तलाठी नोंदणी / लॉग इन : नसल्यास नोंदणी पानावर ; झाल्यावर पुन्हा याच फोल्डरमध्ये */
 window.dmGate=b=>{const f=document.getElementById("thF");if(!f||!window._dmGo)return;const q=f.previousElementSibling;if(q)q.remove();
  f.insertAdjacentHTML("beforebegin",`<div class="note" style="margin:0 0 10px;font-size:16px"><b>${window._dmGo.startsWith("by:")?"बहुवार्षिक पिकांच्या एक्सेल शीटसाठी तलाठी लॉग इन करा.":"एक्सेल शीट डाउनलोड करण्यासाठी तलाठी नोंदणी करा."}</b> त्यानंतर शीटचा फोल्डर उघडेल.<button type="button" class="btn o" id="dmHave" style="width:100%;margin-top:8px"></button></div><h3 style="margin:0 0 8px">तलाठी लॉग इन</h3>`);
  const g=document.getElementById("thRg"),k=document.getElementById("dmHave"),t=()=>{k.textContent=g.textContent};g.addEventListener("click",t);k.onclick=()=>g.click();
  let sv=0;try{sv=Object.keys(JSON.parse(localStorage.getItem(SVT)||"{}")).length}catch(e){}if(sv||window._dmGo.startsWith("by:"))t();else g.click()};
 window.dmAuth=()=>{if(!busy)draw();window.byAuth&&byAuth();window.fpAuth&&fpAuth();dmSrv();const n=window._dmGo;if(!n||!sess.talathi||location.hash!=="#talathi")return;window._dmGo="";const by=n.startsWith("by:");
  setTimeout(()=>{if(HST[HST.length-1]==="talathi")HST.pop();backing=HST[HST.length-1]==="panchname";location.hash="panchname";
   setTimeout(()=>{const d=box.querySelector("details");if(by){byAuth(n);return}if(n==="fp:1"){fpAuth(1);return}if(FK.some(y=>y.name===n)){box2.querySelector("details").open=true;folds();const e=box2.querySelector("#dkL");e.style.scrollMarginTop="62px";e.scrollIntoView({block:"start"});return}if(d)d.open=true;folds();const e=box.querySelector(".dmS5");if(e){e.style.scrollMarginTop="62px";e.scrollIntoView({block:"start"})}},200)},60)};
 addEventListener("hashchange",()=>{if(location.hash!=="#talathi")window._dmGo=""});
 async function down(n){const x=ALL().find(y=>y.name===n);if(!x)return;if(!sess.talathi){window._dmGo=n;location.hash="talathi";return}try{await saveFile(x.blob,x.name);GOT=n;folds();setTimeout(()=>{if(GOT===n){GOT="";folds()}},5000)}catch(e){document.querySelectorAll("[data-dme]").forEach(z=>z.textContent="डाउनलोड झाले नाही. बटण पुन्हा दाबा.")}}
 async function del(n){const k2=FK.some(y=>y.name===n);if(!confirm(k2?"ही एक्सेल शीट या फोल्डरमधून काढायची?":"ही अंतिम एक्सेल शीट या फोल्डरमधून काढायची?\n\nशेतकऱ्यांना उपलब्ध केलेली यादी तशीच राहील."))return;try{await db("readwrite",s=>s.delete(n))}catch(e){}FL=FL.filter(y=>y.name!==n);FK=FK.filter(y=>y.name!==n);delete MS[n];folds()}
/* ===== 📁 पंचनामा यादी अपलोड करून फळपीक यादी बनवा ("सर्व प्रकारचे पंचनामे" च्या वर) ===== */
 const fpB=document.getElementById("fpBox");if(fpB){let FP=null,fpE="",fpW=0,fpG="",fpM="";
 const BLK=()=>[...new Set([...(myTS()?[...myTS().vils,myTS().ta]:[]),"श्रीगोंदा"])];
 /* गावाचे मराठी नाव : फाईलच्या नावातून किंवा तलाठ्याच्या गावांतून ; जुळले नाही तर यादीत आहे तसेच */
 const mrV=(v,fn)=>{if(!v||/[\u0900-\u097f]/.test(v))return v;const c=(String(fn).match(/[\u0900-\u097f]{3,}/g)||[]).concat(BLK()).filter(x=>DMAD.sameVil(v,x));return c[0]||""};
 const fpD=()=>{const o=fpB.querySelector("details"),op=o&&o.open,O=FP,T=sess.talathi;
  fpB.innerHTML=`<details class="card tbF" id="fpF" ${op?"open":""}><summary><span aria-hidden="true">📁</span><span style="flex:1;font-size:15px">पंचनामा यादी अपलोड करून फळपीक यादी बनवा</span><span aria-hidden="true">▾</span></summary>
   <label class="btn ${O?"o":"g"}" style="display:flex;align-items:center;justify-content:center;cursor:pointer;margin:0">${fpW?"तयार होत आहे…":O?"दुसरी पंचनामा यादी द्या":"पंचनामा यादी अपलोड करा"}<input type="file" id="fpI" multiple accept=".xlsx,.xls,.csv,.ods,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv" ${fpW?"disabled":""} hidden></label>
   ${fpE?`<div class="err" role="alert" style="margin:8px 0 0">${esc(fpE)}</div>`:""}
   ${O?`<div id="fpR" style="margin-top:8px"><div class="scroll"><table><thead><tr><th>गाव</th><th style="text-align:right">फळपीक शेतकरी</th><th style="text-align:right">त्यात मिश्र पीक</th></tr></thead><tbody>${O.V.map(v=>`<tr><td>${esc(v.v)}</td><td style="text-align:right"><b>${mr(v.n)}</b></td><td style="text-align:right"><b>${mr(v.mix)}</b></td></tr>`).join("")}</tbody></table></div>
    ${O.n?`<button type="button" class="btn g" id="fpDl" style="width:100%;margin-top:8px">${T?"⬇️":"🔒"} फळपीक यादी डाउनलोड करा</button>${T?`<button type="button" class="btn" id="fpWa" style="width:100%;justify-content:center;margin-top:8px;background:#128c4b;color:#fff">WhatsApp वर यादी पाठवा</button>`:`<p style="margin:6px 0 0;font-size:15px">डाउनलोड करण्यासाठी तलाठी नोंदणी आवश्यक आहे.</p>`}`:`<p class="note" style="margin:8px 0 0">या यादीत फळपिके आढळली नाहीत.</p>`}
    ${fpM?`<div class="ok" role="status" style="margin:8px 0 0">${esc(fpM)}</div>`:""}
    ${O.U.length?`<div class="note" style="margin:8px 0 0;font-size:15px"><b>ही नावे ओळखता आली नाहीत, तपासा :</b> ${O.U.slice(0,20).map(u=>`${esc(u[0])} (${mr(u[1])})`).join(", ")}${O.U.length>20?" …":""}</div>`:""}
    ${O.G.length?`<div class="note" style="margin:8px 0 0;font-size:15px"><b>स्पेलिंग दुरुस्त समजून घेतली :</b> ${esc(O.G.slice(0,20).join(", "))}</div>`:""}</div>`:""}</details>`;
  const $=i=>fpB.querySelector("#"+i);$("fpI").onchange=e=>{const L=[...e.target.files];if(L.length)fpT(L)};
  const d=$("fpDl"),w=$("fpWa");if(d)d.onclick=async()=>{if(!sess.talathi){window._dmGo="fp:1";location.hash="talathi";return}try{await saveFile(FP.blob,FP.name);fpM=`फाईल “Downloads” फोल्डरमध्ये ${FP.name} या नावाने जतन झाली.`}catch(e){fpE="डाउनलोड झाले नाही. बटण पुन्हा दाबा."}fpD()};
  if(w)w.onclick=async()=>{const F=new File([FP.blob],FP.name,{type:FP.blob.type}),r=await waSend(F);if(r!=="ok"){try{await saveFile(F,F.name);fpM="शीट “Downloads” मध्ये जतन झाली. WhatsApp उघडून 📎 → Document मधून जोडा."}catch(e){fpE="शीट पाठवता आली नाही. पुन्हा दाबा."}fpD()}}};
 async function fpT(L){if(fpW)return;fpW=1;fpE=fpM="";FP=null;fpD();let nm="";
  try{await Promise.all([zipLib(),loadXLSX()]);const P=[];for(const f of L){nm=f.name;P.push(...DMAD.readP(sheets(new Uint8Array(await f.arrayBuffer())),f.name));await new Promise(r=>setTimeout(r,0))}nm="";
   const O=DMAD.fruitBook(P,mrV);O.blob=await DMAD.bookX(O.S);O.name=`Falpik_Yadi_${[...new Set(P.map(p=>p.rows[0].vil))].map(v=>String(v).replace(/[^A-Za-z0-9\u0900-\u097f]+/g,"_")).filter(Boolean).slice(0,3).join("_")||"gav"}_2026-27.xlsx`;FP=O}
  catch(e){console.warn(e);fpE=(nm&&L.length>1?nm+" : ":"")+(e&&e.m||(window.XLSX&&window.JSZip?"एक्सेल वाचता आली नाही. फाईल तपासा.":"इंटरनेट जोडणी तपासा व पुन्हा प्रयत्न करा."))}fpW=0;fpD()}
 window.fpAuth=go=>{if(!fpW)fpD();if(go){const d=fpB.querySelector("details");d.open=true;d.style.scrollMarginTop="62px";d.scrollIntoView({block:"start"})}};fpD()}
 /* ===== 📁 बहुवार्षिक / फळपिके =====
    तलाठी (लॉग इन) : सर्व गावांच्या तहसील शीट अपलोड → सर्व्हर ; शेतकऱ्यांनी भरलेली माहिती पाहणे व भरलेली शीट डाउनलोड
    शेतकरी (मोबाईल + ४ अंकी पासवर्ड) : गाव → नाव → गट → फळपिके → सबमिट. संपूर्ण यादी शेतकऱ्याच्या मोबाईलवर जात नाही, शोधाचा भागच जातो */
 const byB=document.getElementById("byBox");if(byB){
 const CR=[["डाळिंब","dalimb pomegranate anar"],["द्राक्ष","draksh drakshe grapes"],["केळी","keli banana"],["आंबा","amba aamba mango"],["संत्रा","santra orange"],["मोसंबी","mosambi"],["लिंबू","limbu nimbu lemon"],["कागदी लिंबू","kagdi limbu"],["पेरू","peru guava"],["सीताफळ","sitafal sitaphal"],["चिकू","chiku chikoo sapota"],["बोर","bor ber"],["आवळा","awala avla amla"],["पपई","papai papaya"],["नारळ","naral coconut"],["काजू","kaju cashew"],["अंजीर","anjir fig"],["ड्रॅगन फ्रूट","dragon fruit"],["जांभूळ","jambhul jamun"],["चिंच","chinch tamarind"],["फणस","fanas phanas jackfruit"],["सुपारी","supari"],["शेवगा","shevga drumstick"]];
 let who="",VL=null,vE="",vB=0,cur="",loc=0,vq="",busy=false,busyT="",upE="",ASK=[],SD={},q="",qB="",F=null,R=null,C=[],agree=false,msg="",okM="",MINE=null,ENT=null,enE="",got=0,LG=[],XL=[],MV=null,TY=false,PK=null,T0={nm:"",g:"",ar:""},aB=0;
 /* MV = शीट नसलेले गाव (शेतकरी सर्व माहिती टाइप करतो), TY = शीट असूनही स्वतः टाइप करणे ; अशा नोंदींचा क्रमांक "m-मोबाईल-…" */
 /* XL = उत्पन्न दाखल्यासाठी सर्व्हरवर आधीच असलेल्या गावांच्या याद्या ; PK = त्या यादीतून निवडलेला शेतकरी (नोंद "m-मोबाईल-y…") ; hasL = गावाची यादी आहे */
 const isY=p=>/^m-\d+-y/.test(String(p||"")),hasL=x=>!x.man||!!x.sk,isM=p=>/^m-/.test(String(p||"")),gt=g=>en(norm(g)).replace(/\s+/g,"").toLowerCase();
 const r4=n=>Math.round((n+Number.EPSILON)*1e4)/1e4,f4=n=>mr(String(r4(+n||0))),V=()=>(VL||[]).find(x=>x.id===cur)||(MV&&MV.id===cur?MV:null),$b=i=>byB.querySelector("#"+i),errT=e=>e&&e.m||fbErr(e&&e.code||"net");
 const nv=v=>{const t=en(String(v??"")).trim();return/^(\d+\.?\d*|\.\d+)$/.test(t)?+t:t?NaN:0};
 const key=r=>String(r.pid||r.farm+"-"+r.gatT).replace(/[^A-Za-z0-9-]/g,"-").slice(0,80),avail=r=>Math.max(0,r4(r.ar-(r.qs||0)-(r.ts||0))),sown=()=>r4(C.reduce((s,c)=>s+(nv(c.s)||0),0)),aff=()=>r4(C.reduce((s,c)=>s+(nv(c.a)||0),0)),left=()=>r4(R.av-sown());
 /* सर्व्हरवरून आलेली नोंद : आकडे व नावे तपासून, बेरीज पुन्हा काढून */
 const cl=e=>{const c=(Array.isArray(e.c)?e.c:[]).slice(0,15).map(x=>({n:norm(x&&x.n).slice(0,60),a:r4(+(x&&x.a)||0),s:r4(+(x&&x.s)||0)})).filter(x=>x.n&&x.a>0&&x.s>=x.a);return{...e,c,w:r4(c.reduce((s,x)=>s+x.s,0)),x:r4(c.reduce((s,x)=>s+x.a,0))}};
 const remark=e=>{const L=e.c,one=c=>c.s===c.a?`${c.a} हे.`:`पिकाखालील ${c.s} हे., बाधित ${c.a} हे.`;return L.length===1?L[0].n+(L[0].s===L[0].a?"":` (${one(L[0])})`):`एकूण ${L.length} फळपिके : `+L.map(c=>`${c.n} (${one(c)})`).join(", ")};
 const people=rows=>{const M=new Map();rows.forEach(r=>{const k=r.fid||r.nm,p=M.get(k)||M.set(k,{nm:r.nm,alt:[],fid:r.fid,rows:[]}).get(k);if(r.nm&&r.nm!==p.nm&&!p.alt.includes(r.nm))p.alt.push(r.nm);p.rows.push(r)});return[...M.values()]};
 const gN=g=>"g"+((parseInt(en(g),10)||0)%40),wK=w=>[...new Set((/[a-z]/i.test(w)?vqKeys(w):vqKeys(w).slice(0,1)).map(k=>"0"+k[0]))];
 const shards=P=>{const S={};P.forEach(p=>{const row=[p.nm,p.alt,fidMask(p.fid),p.rows.map(r=>[key(r),String(r.farm).slice(-4),r.gatT,r.ar,avail(r)])];
  new Set([p.nm,...p.alt].flatMap(n=>nmSplit(n).filter(w=>w.length>1).flatMap(wK)).concat(p.rows.flatMap(r=>en(r.gatT).split(/[,\s]+/).filter(Boolean).map(gN)))).forEach(k=>(S[k]=S[k]||[]).push(row))});return S};
 const kind=()=>FBU?FBU.kind==="farmer"?"f":"t":(sess.farmer||sess.talathi)&&!window.FB_FAIL?"w":"";
 const stp4=(n,t,h,on)=>`<div class="dmS" style="border:2px solid ${on?"#138808":"#f2c200"};border-radius:12px;padding:8px 10px;margin:0 0 8px;background:var(--card,#fff)"><h4 style="margin:0">${n?mr(n)+". ":""}${t}</h4>${h}</div>`;
 const wait=t=>`<p style="margin:6px 0 0">⏳ ${t}</p>`;
 const vBtn=(v,sub)=>`<button type="button" class="btn ${v.id===cur?"g":"o"}" data-byv="${esc(v.id)}" aria-pressed="${v.id===cur}" style="display:block;line-height:1.25;padding:6px 8px;text-align:center;overflow-wrap:anywhere">${v.id===cur?"✅ ":""}${esc(v.v)}${sub?`<br><small style="font-weight:400">${sub}</small>`:""}</button>`,vGrid=h=>`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px;margin-top:6px">${h}</div>`;
 const errH=(m,id)=>`<p class="err" role="alert" style="margin:6px 0 0;white-space:pre-line;overflow-wrap:anywhere">${esc(m)}</p>${id?`<button type="button" class="btn o sm" id="${id}" style="margin-top:4px">पुन्हा प्रयत्न करा</button>`:""}`;
 /* ----- लॉग इन ----- */
 const loginH=()=>stp4(0,"शेतकरी लॉग इन",`<form id="bfF" novalidate style="margin-top:6px">${locMobHTML("bf")}<label for="bfP">४ अंकी पासवर्ड <small>(नवीन असल्यास तयार करा)</small></label>${pinInp("bfP")}${PINW}${pinChk("bf")}<div class="err" id="bfE"></div><button class="btn g" style="width:100%" id="bfB">माहिती भरा →</button><p style="margin:8px 0 0"><a href="#" id="bfFg">पासवर्ड विसरलात?</a></p></form>${fResetHTML("bf")}`)
   +stp4(0,"तलाठी",`<button type="button" class="btn o" id="byTl" style="width:100%;margin-top:6px">🔐 तलाठी लॉग इन : एक्सेल शीट अपलोड व डाउनलोड</button>`);
 function loginBind(){const $=i=>$b("bf"+i),f=$("F");$b("byTl").onclick=()=>{window._dmGo="by:1";location.hash="talathi"};if(!f)return;pinShow("bf","P");svFill($("M"),$("P"));
  const fin=m=>{fOkSet(m);try{FB.fprofSave(m,tbFloc()).catch(()=>{})}catch(z){}},reset=fResetBind("bf",f,()=>en($("M").value),fin);$("Fg").onclick=e=>{e.preventDefault();reset()};
  f.onsubmit=async e=>{e.preventDefault();const E=$("E"),B=$("B"),m=en($("M").value).trim(),p=en($("P").value),kp=svKeep("bf");E.textContent=locBad("bf",m)||(/^\d{4}$/.test(p)?"":"पासवर्ड ४ अंकी असावा.");if(E.textContent||!fbUp(E))return;
   locSave("bf");const t=B.textContent;B.disabled=true;B.textContent="थांबा…";let r,old=true;
   try{old=await FB.pinVer(m)!==null;const x=old?"":pinBad(m,p);if(x){B.disabled=false;B.textContent=t;return E.textContent=x}r=await FB.farmerLogin(m,p,!old)}catch(x){r={err:x&&x.code||"net"}}
   if(r.ok){svPut(m,p,kp);return fin(m)}B.disabled=false;B.textContent=t;if(r.err==="setpin")return reset(1);E.textContent=old&&r.err==="pin"?"या मोबाईल नंबरचा पासवर्ड आधीच तयार केलेला आहे. तोच पासवर्ड टाका.":fbErr(r.err||"net")}}
 /* ----- तलाठी ----- */
 const myV=()=>{const t=myTS();return t?t.vils:[]};
 const talH=()=>{const ts=myTS();if(!ts)return stp4(0,"सजा व गावे",`<p style="margin:6px 0 0">आधी <a href="#talathi">तलाठी लॉगिन</a> मध्ये आपला सजा व गावे निवडा.</p>`);
  if(tPend())return stp4(0,"⏳ मंजुरी प्रलंबित",`<p style="margin:6px 0 0">मास्टरची मंजुरी मिळाल्यावर एक्सेल शीट अपलोड करता येईल.</p>`);
  const x=V(),miss=VL?VL.filter(v=>v.man).map(v=>v.v):[],shn=VL?VL.filter(v=>!v.man).length:0,E=ENT;
  return stp4(1,"गावांची एक्सेल शीट",`<p style="margin:4px 0 0">अंतिम एक्सेल शीट तयार केलेली असेल, तर पुन्हा अपलोड करण्याची गरज नाही. नसेल तर तहसीलची शीट अपलोड करा (ऐच्छिक).</p>${aB?wait("तयार केलेली अंतिम शीट उपलब्ध करत आहे…"):locF().map(x=>`<button type="button" class="btn g" data-byf2="${esc(x.name)}" ${busy?"disabled":""} style="width:100%;margin-top:6px;overflow-wrap:anywhere">${esc(x.vil||x.name)} : तयार केलेली अंतिम शीट उपलब्ध करा</button>`).join("")}
    <label class="btn ${shn?"o":"g"}" style="display:inline-flex;align-items:center;cursor:pointer;margin:6px 0 0">${busy?esc(busyT):shn?"+ आणखी / नवीन शीट अपलोड करा":"सर्व एक्सेल शीट अपलोड करा"}<input type="file" id="byUp" multiple accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ${busy?"disabled":""} hidden></label>
    ${upE?errH(upE):""}${ASK.map((a,i)=>`<label for="byA_${i}" style="margin-top:8px">“${esc(a.name)}” (${esc(a.d.vil||"—")}) ही शीट कोणत्या गावाची आहे?</label><select id="byA_${i}" data-bya="${i}" ${busy?"disabled":""}><option value="">— गाव निवडा —</option>${ts.vils.map(v=>`<option>${esc(v)}</option>`).join("")}</select>`).join("")}
    ${miss.filter(v=>dmMiss(v)).map(v=>`<p class="note" style="margin:8px 0 0;font-size:16px"><b>${esc(v)}</b> : अंतिम शीट ${dmMiss(v)} रोजी दुसऱ्या मोबाईल / कॉम्प्युटर / ब्राउझरवर तयार केली आहे. तेव्हा डाउनलोड केलेली <b>Antim_Excel_Sheet…</b> फाईल वरील बटणाने एकदाच द्या.</p>`).join("")}${miss.length?`<p style="margin:6px 0 0">शीट नसलेली गावे : <b>${miss.map(esc).join(", ")}</b><br>या गावांतील शेतकरी सर्व माहिती स्वतः टाइप करतील.</p>`:""}`,shn)
   +(okM?`<div class="ok" role="status" id="byOk" style="margin:0 0 8px">${okM}</div>`:"")
   +(vE?errH(vE,"byVr"):!VL?wait("गावे येत आहेत…"):VL.length?stp4(2,"गाव निवडा",`<p style="margin:4px 0 0">निवडलेल्या गावाच्या शेतकऱ्यांनी भरलेली माहिती व एक्सेल शीट खाली मिळेल.</p>`+vGrid(VL.map(v=>vBtn(v,v.man?"शीट नाही":`${mr(v.n)} शेतकरी`)).join("")),x):"")
   +(x?stp4(3,`${esc(x.v)} : शेतकऱ्यांनी भरलेली माहिती${E?` <span class="pill p">${mr(E.length)}</span>`:""}`,enE?errH(enE,"byEr"):!E?wait("माहिती येत आहे…"):`${E.length||!x.man?`<button type="button" class="btn g" id="byDl" style="width:100%;margin-top:6px">⬇️ ${E.length?"भरलेली एक्सेल शीट डाउनलोड करा":"एक्सेल शीट डाउनलोड करा"}</button>`:""}${E.length?`<p style="margin:4px 0 0">तहसीलच्या शीटसारखीच शीट : फळपिकांचे क्षेत्र W व X मध्ये, पिकांची नावे Y (शेरा) मध्ये.</p><button type="button" class="btn o" id="byDs" style="width:100%;margin-top:6px">⬇️ सर्व शेतकऱ्यांची माहिती (एक्सेल यादी)</button>${got?`<div class="ok" role="status" style="margin:6px 0 0">${got}</div>`:""}`:`<p style="margin:4px 0 0">अजून एकाही शेतकऱ्याने माहिती भरलेली नाही. ${x.man?"पहिल्या शेतकऱ्याने माहिती भरताच एक्सेल शीट येथे मिळेल.":"माहिती आल्यावर ती याच शीटमध्ये भरून मिळेल."}</p>`}<div class="err" id="byDE" role="alert"></div>${E.slice(0,300).map(e=>entH(e,1)).join("")}<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn o sm" id="byRe">🔄 ताजी माहिती</button>${x.man?"":`<button type="button" class="btn o sm" id="byDel">ही शीट काढा</button>`}</div>`,E&&E.length):"")};
 const entH=(e,t)=>`<div style="border-top:1px solid var(--p);padding:8px 0 0;margin-top:8px;font-size:16px"><b>${esc(e.nm)}</b> · ${t?"":esc(e.v)+" · "}गट ${esc(mr(e.gat))}${t&&isM(e.pid)&&!isY(e.pid)?` · <small>(टाइप केलेली माहिती)</small>`:""}${t?` · <a href="tel:+91${esc(e.mob)}">${esc(mr(e.mob))}</a>`:""}<br>${esc(mr(remark(e)))}<br>पिकाखालील <b>${f4(e.w)}</b> हे. · बाधित <b>${f4(e.x)}</b> हे.<div style="display:flex;gap:8px;margin-top:4px">${t?"":`<button type="button" class="btn o sm" data-bye="${esc(e.id)}">✏️ बदला</button>`}<button type="button" class="btn o sm" data-byr="${esc(e.id)}">काढा</button></div></div>`;
 /* ----- शेतकरी ----- */
 const sumH=()=>{if(!R)return"";const l=left(),L=C.filter(c=>c.n||nv(c.a));return `<div class="scroll"><table><thead><tr><th>फळपीक</th><th style="text-align:right">पिकाखालील</th><th style="text-align:right">बाधित</th></tr></thead><tbody>${L.map(c=>`<tr><td>${esc(c.n||"—")}</td><td style="text-align:right">${f4(nv(c.s)||0)}</td><td style="text-align:right">${f4(nv(c.a)||0)}</td></tr>`).join("")}<tr><td><b>एकूण (हे.)</b></td><td style="text-align:right"><b>${f4(sown())}</b></td><td style="text-align:right"><b>${f4(aff())}</b></td></tr></tbody></table></div>
   <p style="margin:6px 0 0;font-size:16px;font-weight:700;color:${l<0?"var(--r)":"#138808"}">${l<0?`क्षेत्र ${f4(-l)} हे. ने जास्त झाले. वरील क्षेत्र कमी करा.`:`शिल्लक क्षेत्र : ${f4(l)} हे.`}</p>`};
 const cropH=(c,i)=>`<div data-byc="${i}" style="border:1px solid var(--p);border-radius:10px;padding:8px 10px;margin:8px 0 0;background:var(--g2)"><div style="display:flex;justify-content:space-between;align-items:center"><b>पीक ${mr(i+1)}</b>${C.length>1?`<button type="button" class="btn o sm" data-byx="${i}" aria-label="पीक ${mr(i+1)} काढा">✕ काढा</button>`:""}</div>
   <label for="byN${i}" style="margin-top:4px">बहुवार्षिक / फळपिकाचे नाव</label><input id="byN${i}" value="${esc(c.n)}" maxlength="60" autocomplete="off" placeholder="उदा. डाळिंब"><div data-bys="${i}" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px"></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:end"><div><label for="byA${i}">बाधित क्षेत्र (हे.)</label><input id="byA${i}" inputmode="decimal" value="${esc(c.a)}" placeholder="उदा. 0.40"></div><div><label for="byS${i}">पिकाखालील क्षेत्र (हे.)</label><input id="byS${i}" inputmode="decimal" value="${esc(c.s)}" placeholder="उदा. 0.40"></div></div>
   <button type="button" class="btn o sm" data-byf="${i}" style="margin-top:6px">संपूर्ण शिल्लक क्षेत्र भरा</button></div>`;
 const eid=r=>cur+"_"+r.key,mineOf=r=>(MINE||[]).find(e=>e.id===eid(r));
 /* गावे : शीट असलेली (VL) + तालुक्यातील सर्व महसुली गावे (LGD) */
 let AVk=null,AV=[];const allV=()=>{if(AVk&&AVk[0]===VL&&AVk[1]===LG&&AVk[2]===XL)return AV;AVk=[VL,LG,XL];const K=(VL||[]).map(v=>MATCH.devSkel(norm(v.v))),nx=XL.filter(x=>{const k=MATCH.devSkel(norm(x.vil));return!K.some(z=>MATCH.sim(k,z)>=.9)});
  /* नाव LGD यादीतील (दुरुस्त) : तलाठ्यांच्या नोंदणीतही तेच असते */
  return AV=fvMerge((VL||[]).map(v=>({vil:v.v,id:v.id})).concat(nx.map(x=>({vil:x.vil,xn:x.vil}))),LG).map(x=>{const g=!x.id&&x.code&&LG.find(z=>z.code===x.code);return{v:g?g.mr||g.en:x.vil,id:x.id||"",xn:x.xn||"",en:(/\(([^)]*)\)$/.exec(x.label)||[])[1]||""}}).sort((p,q)=>(q.id||q.xn?1:0)-(p.id||p.xn?1:0))};
 const vBox=()=>`<select id="byVs" data-kh="v" aria-label="गाव"><option value="">— गाव निवडा —</option>${allV().map(v=>`<option value="${esc(v.id||"m:"+v.v)}">${esc(v.v)}${v.en?` (${esc(v.en)})`:""}${v.id||v.xn?" ✓ यादी उपलब्ध":""}</option>`).join("")}</select>`;
 const typH=()=>`${PK?`<p style="margin:6px 0 0;font-size:17px"><b>${esc(PK.nm)}</b>${PK.alt.length?`<br><small>(${PK.alt.map(esc).join(", ")})</small>`:""}</p><button type="button" class="btn o sm" id="byFx" style="margin:6px 0 0">दुसरा शेतकरी निवडा</button>${PK.gl.length>1?`<p style="margin:8px 0 0"><b>आपला गट निवडा</b></p><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">${PK.gl.map(z=>`<button type="button" class="btn ${z===T0.g?"g":"o"} sm" data-bypg="${esc(z)}">${(MINE||[]).some(e=>e.k===cur&&norm(e.nm)===norm(PK.nm)&&gt(e.gat)===gt(z))?"✅ ":""}गट ${esc(mr(z))}</button>`).join("")}</div>`:""}`:`<label for="byTn" style="margin-top:4px">शेतकऱ्याचे पूर्ण नाव</label><input id="byTn" maxlength="150" autocomplete="off" value="${esc(T0.nm)}" placeholder="नाव, वडिलांचे / पतीचे नाव, आडनाव">`}
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:end"><div><label for="byTg">गट नंबर</label><input id="byTg" maxlength="60" autocomplete="off" value="${esc(T0.g)}" placeholder="उदा. 125/2"></div><div><label for="byTr">गटाचे क्षेत्र (हे.)</label><input id="byTr" inputmode="decimal" autocomplete="off" value="${esc(T0.ar)}" placeholder="उदा. 0.80"></div></div>${PK&&PK.gl.length>1&&PK.ar?`<p style="margin:4px 0 0">सर्व गटांचे एकूण क्षेत्र : <b>${esc(mr(PK.ar))}</b> हे.</p>`:""}
   <div class="err" id="byTE" role="alert"></div><button type="button" class="btn g" id="byTo" style="width:100%;margin-top:4px">पुढे →</button>${TY&&!PK?`<button type="button" class="btn o sm" id="byTx" style="margin-top:8px">यादीतून नाव शोधा</button>`:""}`;
 const farH=()=>{const L=FLOC,x=V(),G=F?F.rows:[];
  return `<div class="who" style="margin:0 0 8px"><span>📱 ${esc(mr(FBU.mob))}</span><button type="button" class="btn o sm" id="byOut">लॉग आउट</button></div>`
   +stp4(1,x?"आपले गाव":"आपले गाव निवडा",loc||!L.ji||!L.ta?`<div style="margin-top:6px">${locRow("byLd","byLt",L.ji,L.ta)}</div>`
     :x?`<p style="margin:4px 0 0;font-size:17px">✅ <b>${esc(x.v)}</b><br><small>ता. ${esc(x.ta)}, जि. ${esc(x.ji)}</small></p><button type="button" class="btn o sm" id="byVx" style="margin-top:6px">दुसरे गाव निवडा</button>`
     :`<p style="margin:4px 0 0">ता. ${esc(L.ta)}, जि. ${esc(L.ji)} <a href="#" id="byLc">बदला</a></p>${vE?errH(vE,"byVr"):!VL?wait("गावे येत आहेत…"):!allV().length?errH("गावांची यादी आली नाही. इंटरनेट तपासा.","byVr"):`<div style="margin-top:6px">${vBox()}</div>`}`,x)
   +(okM?`<div class="ok" role="status" id="byOk" style="margin:0 0 8px">${okM}</div>`:"")
   +(!x?"":F?stp4(2,F.ty?"शेतकरी व गट":"शेतकरी निवडा",`<p style="margin:6px 0 0;font-size:17px"><b>${esc(F.nm)}</b>${F.alt.length?`<br><small>(${F.alt.map(esc).join(", ")})</small>`:""}${F.ty?`<br>गट <b>${esc(mr(R.gatT))}</b> · गटाचे क्षेत्र <b>${f4(R.ar)}</b> हे.`:""}</p><button type="button" class="btn o sm" id="${F.ty?"byTb":"byFx"}" style="margin-top:6px">${F.ty?"✏️ बदला":"दुसरा शेतकरी निवडा"}</button>`,F)
     :PK||!hasL(x)||TY?stp4(2,PK?"गट व क्षेत्र":"शेतकरी व गटाची माहिती भरा",typH())
     :stp4(2,"शेतकरी निवडा",`<input id="byQ" type="search" autocomplete="off" value="${esc(q)}" placeholder="🔍 ${x.man?"नाव किंवा आडनाव":"नाव, आडनाव किंवा गट नंबर"}" aria-label="शेतकरी शोधा" style="margin-top:6px"><div class="res" id="byRes"></div><button type="button" class="btn o sm" id="byTm" style="margin-top:8px">यादीत नाव नाही? स्वतः टाइप करा</button>`))
   +(F&&!F.ty?stp4(3,"गट नंबर निवडा",`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px;margin-top:6px">${G.map((r,i)=>{const du=G.some((z,j)=>j!==i&&z.gatT===r.gatT);return `<button type="button" class="btn ${R===r?"g":"o"}" data-byg="${i}" aria-pressed="${R===r}" style="display:block;line-height:1.25;padding:6px 8px;text-align:center">${mineOf(r)?"✅ ":""}गट ${esc(mr(r.gatT))}<br><small style="font-weight:400">${f4(r.ar)} हे.${du?`<br>Farm ID …${esc(r.farm)}`:""}</small></button>`}).join("")}</div>
     ${R?`<p style="margin:8px 0 0;font-size:17px">निवडलेला गट : <b>${esc(mr(R.gatT))}</b><br>गटाचे क्षेत्र : <b>${f4(R.ar)} हे.</b>${R.av<R.ar?`<br>जिरायत / बागायत क्षेत्र वजा जाता : <b>${f4(R.av)} हे.</b>`:""}</p>`:""}`,R):"")
   +(R?stp4(F.ty?3:4,"फळपिके व बाधित क्षेत्र",`<p style="margin:4px 0 0">33% किंवा त्यापेक्षा जास्त नुकसान झालेले क्षेत्र लिहा.</p>${C.map(cropH).join("")}<button type="button" class="btn g" id="byAdd" style="width:100%;margin-top:8px">+ याच गटातील दुसरे पीक नोंदवा</button><div class="err" id="byAE" role="alert"></div>
     <h4 style="margin:8px 0 4px">भरलेली माहिती</h4><div id="bySum">${sumH()}</div>
     <label style="display:flex;gap:10px;align-items:center;margin:10px 0 0;padding:10px;border:2px solid var(--p);border-radius:10px;font-size:16px;font-weight:600;cursor:pointer"><input type="checkbox" id="byC" ${agree?"checked":""} style="width:26px;height:26px;min-height:26px;flex:0 0 26px;margin:0"><span>वर भरलेली सर्व माहिती खरी आहे.</span></label>
     <div class="err" id="byE" role="alert">${esc(msg)}</div><button type="button" class="btn g" id="byGo" style="width:100%;margin-top:6px">सबमिट करा</button>`):"")
   +(MINE&&MINE.length?stp4(0,`मी भरलेली माहिती <span class="pill p">${mr(MINE.length)}</span>`,`${MINE.map(e=>entH(e,0)).join("")}<div class="err" id="byME" role="alert"></div>`,1):"")};
 /* ----- पान ----- */
 /* शेतकरी लॉग इन असताना एक्सेल शीटचा (तलाठ्यांचा) फोल्डर दिसत नाही */
 function render(){const o=byB.querySelector("details"),op=!!(o&&o.open),k=kind();if(box)box.hidden=box2.hidden=k==="f";
  byB.innerHTML=`<details class="card tbF" ${op?"open":""}><summary><span aria-hidden="true">📁</span><span style="flex:1">शेतकऱ्यांकडून बहुवार्षिक फळपिकांची माहिती घ्या</span><span aria-hidden="true">▾</span></summary>${k==="w"?wait("लॉग इन तपासत आहे…"):k==="f"?farH():k==="t"?talH():loginH()}</details>`;
  byB.querySelector("details").ontoggle=e=>{if(e.target.open)load()};if(op)load();if(k==="f")farB();else if(k==="t")talB();else if(!k)loginBind()}
 const noSh=async(T,g)=>({id:await FB.vdKey(norm(T.ji),norm(T.ta),norm(g)),ji:norm(T.ji),ta:norm(T.ta),v:norm(g),n:0,man:1});
 /* शीट नसलेले गाव : सर्व्हरवरील आधीची गावाची यादी असल्यास तिचे भाग (sk) सोबत */
 const mkMV=async n=>{const m=await noSh(FLOC,n),a=allV().find(v=>norm(v.v)===norm(n));if(a&&a.xn)try{const o=await FB.vdOne(FLOC.ji,FLOC.ta,a.xn);if(o&&vqAll0(o.sk)){m.sk=o.sk;m.xid=o.id}}catch(e){console.warn("vdOne",e&&e.code)}return m};
 /* गावांची यादी व स्वतःच्या नोंदी : फोल्डर उघडल्यावरच */
 async function load(){const k=kind();if(!window.FB||!FB.bhList||vB||vE)return;const T=k==="t"?!tPend()&&myTS():k==="f"&&!loc&&FLOC.ji&&FLOC.ta?FLOC:null;if(!T||VL&&(k==="t"||MINE))return;const u=FBU.uid,tk=T.ji+"|"+T.ta;vB=1;
  try{const[L,M,G]=await Promise.all([VL||FB.bhList(norm(T.ji),norm(T.ta)),k==="f"&&!MINE?FB.bhMine():MINE,k==="f"?Promise.all([lgdVils(T.ji,T.ta).catch(()=>[]),FB.vxGet(T.ji,T.ta).catch(e=>{console.warn("vx",e&&e.code);return null})]):[[],null]]),N=k==="t"&&!VL?await Promise.all(T.vils.map(async g=>L.find(v=>norm(v.v)===norm(g))||noSh(T,g))):null;if(!FBU||FBU.uid!==u)return;const now=k==="t"?myTS():FLOC;if(now.ji+"|"+now.ta===tk){LG=G[0];XL=(G[1]||[]).filter(x=>x.n&&x.vil);VL=(N||L.slice()).sort((a,b)=>a.v.localeCompare(b.v,"mr"));if(M)MINE=M.map(cl).sort((a,b)=>b.at-a.at);if(k==="t"&&VL.length&&!cur){cur=(VL.find(v=>!v.man)||VL[0]).id;entL()}}}
  catch(e){console.warn("bh",e);vE=errT(e)}finally{vB=0;render()}}
 const go4=(id,b="center")=>setTimeout(()=>{const e=id?$b(id):byB;if(e){e.style.scrollMarginTop="62px";e.scrollIntoView({block:b,behavior:"smooth"})}},30);
 const on=(i,f)=>{const e=$b(i);if(e)e.onclick=f};
 const clrF=()=>{TY=false;PK=null;T0={nm:"",g:"",ar:""};F=R=null;C=[];q="";msg="";agree=false};
 /* ----- तलाठी : क्रिया ----- */
 async function entL(){const v=V();if(!v)return;const id=v.id;ENT=null;enE="";got=0;try{const L=(await FB.bhEnt(v)).map(cl).filter(e=>e.c.length).sort((a,b)=>b.at-a.at);if(cur!==id)return;ENT=L}catch(e){console.warn("bhEnt",e);if(cur!==id)return;enE=errT(e)}render()}
 function talB(){const x=V(),U=$b("byUp");if(U)U.onchange=e=>{const L=[...e.target.files];if(L.length)takeB(L)};on("byVr",()=>{vE="";VL=null;render()});
  byB.querySelectorAll("[data-byv]").forEach(b=>b.onclick=()=>{if(b.dataset.byv===cur)return;cur=b.dataset.byv;okM="";ENT=null;render();entL()});
  byB.querySelectorAll("[data-bya]").forEach(s=>s.onchange=async()=>{const a=ASK[+s.dataset.bya];if(!a||!s.value||busy)return;busy=true;busyT="अपलोड होत आहे…";upE="";ASK=ASK.filter(z=>z!==a);render();try{await pubB(a,s.value);okM=`✅ ${esc(s.value)} गावाची शीट अपलोड झाली.`}catch(e){console.warn(e);upE=errT(e);ASK.push(a)}busy=false;render()});
  on("byRe",()=>{ENT=null;render();entL()});on("byEr",()=>{ENT=null;enE="";render();entL()});on("byDl",dlB);on("byDs",dlS);byB.querySelectorAll("[data-byf2]").forEach(b=>b.onclick=()=>useF(b.dataset.byf2));
  on("byDel",async()=>{if(!confirm(`${x.v} ची शीट काढायची?\n\nया गावातील शेतकऱ्यांना सर्व माहिती स्वतः टाइप करावी लागेल. त्यांनी आधी भरलेली माहिती राहील.`))return;try{await FB.bhDel(x);const n=await noSh(x,x.v);VL=VL.map(v=>v===x?n:v);okM="";render();dmSrv(1)}catch(e){const d=$b("byDE");if(d)d.textContent=errT(e)}});
  byB.querySelectorAll("[data-byr]").forEach(b=>b.onclick=async()=>{const e=ENT.find(z=>z.id===b.dataset.byr);if(!confirm(`${e.nm}, गट ${e.gat} : शेतकऱ्याने भरलेली माहिती काढायची?`))return;try{await FB.bhRm(e.id);ENT=ENT.filter(z=>z!==e);got=0;render()}catch(z){$b("byDE").textContent=errT(z)}})}
 const readB=async f=>{await loadXLSX();const u=new Uint8Array(await f.arrayBuffer());if(!(u[0]===80&&u[1]===75))throw{m:"ही जुन्या प्रकारची (.xls) किंवा पासवर्ड असलेली फाईल आहे. Excel मध्ये उघडून “Save As → Excel Workbook (.xlsx)” करून द्या."};const d=DMAD.readB(sheets(u));if(!d)throw{m:NM[0][2]};return{d,u,name:f.name}};
 /* एक किंवा अनेक फाईली : एका फाईलमध्ये चूक असली तरी बाकीच्या घेतल्या जातात */
 async function takeB(L){if(busy)return;busy=true;upE="";okM="";const bad=[],ok=[];
  for(let i=0;i<L.length;i++){busyT=L.length>1?`अपलोड होत आहे… ${mr(i+1)} / ${mr(L.length)}`:"अपलोड होत आहे…";render();try{const a=await readB(L[i]),c=myV().filter(g=>a.d.vil&&!a.d.vil.includes(",")&&DMAD.sameVil(a.d.vil,g));if(a.d.vil.includes(","))throw{m:"या फाईलमध्ये एकापेक्षा जास्त गावे आहेत. प्रत्येक गावाची वेगळी शीट द्या."};if(c.length===1){await pubB(a,c[0]);if(!ok.includes(c[0]))ok.push(c[0])}else ASK.push(a)}catch(e){console.warn(e);bad.push(`“${L[i].name}” : ${e&&(e.m||e.code)?errT(e):window.XLSX?"एक्सेल वाचता आली नाही. फाईल तपासा.":"इंटरनेट जोडणी तपासा व पुन्हा प्रयत्न करा."}`)}}
  busy=false;if(ok.length)okM=`✅ अपलोड झालेली गावे : ${ok.map(esc).join(", ")}. आता शेतकरी स्वतःच्या मोबाईलवरून माहिती भरू शकतील.`;upE=bad.join("\n");render()}
 async function saveB(a,v){const ts=myTS(),P=people(a.d.rows),S=shards(P);for(const k in S)if(new Blob([JSON.stringify(S[k])]).size>950000)throw{m:"या गावाची यादी खूप मोठी आहे. मास्टर ॲडमिनशी संपर्क करा."};
  let t="";for(let i=0;i<a.u.length;i+=8190)t+=btoa(String.fromCharCode(...a.u.subarray(i,i+8190)));const X=t.match(/.{1,900000}/g);if(X.length>12)throw{m:"फाईल खूप मोठी आहे (८ MB पेक्षा जास्त)."};
  let n;try{n=await FB.bhSave(norm(ts.ji),norm(ts.ta),norm(v),{n:P.length,f:a.d.cut&&!/^antim[ _]?excel/i.test(a.name)?`Antim_Excel_Sheet_${String(a.d.vil||"").replace(/[^A-Za-z0-9]+/g,"_")||"gav"}_Dushkal_Madat_2026-27.xlsx`:String(a.name).slice(0,120)},S,X)}catch(e){throw e&&e.code==="permission-denied"?{m:`${v} : जतन झाले नाही. रिफ्रेश करा किंवा पुन्हा प्रयत्न करा. तरीही न झाल्यास या गावासाठी मास्टरची मंजुरी आहे का ते तपासा.`}:e}return n}
 async function pubB(a,v){const n=await saveB(a,v);VL=(VL||[]).filter(z=>z.id!==n.id).concat(n).sort((p,r)=>p.v.localeCompare(r.v,"mr"));if(cur===n.id||VL.length===1){cur=n.id;entL()}dmSrv(1)}
 /* ----- तयार केलेली अंतिम शीट : पुन्हा अपलोड न करता, याच मोबाईल / कॉम्प्युटरमधून ----- */
 const fV=x=>{const t=myTS();return t&&x.vil?t.vils.filter(g=>DMAD.sameVil(x.vil,g)):[]},fRd=x=>readB({name:x.name,arrayBuffer:()=>x.blob.arrayBuffer()}),fKeep=x=>{x.bh=x.bs=x.at;return db("readwrite",z=>z.put(x)).catch(()=>{})};
 const locF=()=>VL?FL.filter(x=>{if(!x.blob)return false;const c=fV(x);return!(c.length===1&&VL.some(v=>!v.man&&norm(v.v)===norm(c[0])))}):[];
 async function useF(n){const x=FL.find(z=>z.name===n);if(!x||busy||aB)return;busy=true;busyT="उपलब्ध होत आहे…";upE=okM="";render();try{const a=await fRd(x),c=fV(x);if(c.length===1){await pubB(a,c[0]);await fKeep(x);okM=`✅ ${esc(c[0])} गावाची यादी शेतकऱ्यांना उपलब्ध झाली.`}else ASK=ASK.filter(z=>z.name!==a.name).concat(a)}catch(e){console.warn(e);upE=e&&(e.m||e.code)?errT(e):"शीट वाचता आली नाही. इंटरनेट तपासून पुन्हा दाबा."}busy=false;render()}
 /* संमती असलेल्या शीट लॉग इन होताच आपोआप ; तहसीलची शीट आधीच दिलेली असेल तर ती बदलली जात नाही */
 window.byTake=L=>{const o=byB.querySelector("details");if(o&&!o.open)o.open=true;takeB(L);go4("","start")};
 window.byMt=()=>{if(kind()==="t"&&!busy)render()};
 window.bhAuto=async()=>{if(aB||busy||!window.FB||!FB.bhList||!FBU||FBU.kind!=="staff"||FBU.role!=="talathi"||tPend())return;const ts=myTS();if(!ts)return;const u=FBU.uid,T=FL.filter(x=>x.blob&&x.con&&!x.bs&&fV(x).length===1),ok=[];if(!T.length)return;aB=1;if(kind()==="t")render();
  try{const L=await FB.bhList(norm(ts.ji),norm(ts.ta));for(const x of T){if(!FBU||FBU.uid!==u)break;const v=fV(x)[0],y=L.find(z=>norm(z.v)===norm(v));/* सर्व्हरवरील शीट यापेक्षा नवीन असेल तर ती बदलायची नाही */if(y&&(+y.at||0)>=(+x.at||0)){await fKeep(x);continue}
    try{const a=await fRd(x);if(a.d.vil.includes(","))continue;if(!FBU||FBU.uid!==u)break;await saveB(a,v);await fKeep(x);ok.push(v)}catch(e){console.warn("bhAuto",e)}}}catch(e){console.warn("bhAuto",e&&e.code||e)}
  aB=0;if(!FBU||FBU.uid!==u)return;if(ok.length){okM=`✅ तयार केलेल्या अंतिम शीटमधून यादी उपलब्ध झाली : ${ok.map(esc).join(", ")}. पुन्हा अपलोड करण्याची गरज नाही.`;VL=null;dmSrv(1)}render()};
 {const q0=window.dmRep;window.dmRep=()=>{bhAuto();return q0()}}
 /* भरलेल्या सर्व माहितीची साधी एक्सेल यादी (शीट नसलेल्या गावांसाठीही) */
 async function dlS(){const x=V(),B=$b("byDs");B.disabled=true;B.textContent="तयार होत आहे…";try{await loadXLSX();const E=(await FB.bhEnt(x)).map(cl).filter(e=>e.c.length);ENT=E.sort((a,b)=>b.at-a.at);if(!E.length)throw{m:"अजून माहिती आलेली नाही."};
   const w=[6,16,34,12,14,34,18,14,14,18],H=["अ.क्र.","गाव","शेतकऱ्याचे नाव","गट नंबर","गटाचे क्षेत्र (हे.)","फळपिके (शेरा)","पिकाखालील क्षेत्र (हे.)","बाधित क्षेत्र (हे.)","मोबाईल","माहितीचा प्रकार"],S=XLSX.utils.aoa_to_sheet([H].concat(E.slice().sort((a,b)=>a.nm.localeCompare(b.nm,"mr")).map((e,i)=>[i+1,e.v,e.nm,String(e.gat),+e.ar||0,remark(e),e.w,e.x,String(e.mob||""),isY(e.pid)?"गावाच्या यादीतून निवडलेली":isM(e.pid)?"शेतकऱ्याने टाइप केलेली":"शीटमधून निवडलेली"])));S["!cols"]=w.map(z=>({wch:z}));
   const W=XLSX.utils.book_new();XLSX.utils.book_append_sheet(W,S,"फळपिके");const nm=`Falpike_Yadi_${norm(x.v).replace(/\s+/g,"_")}_2026-27.xlsx`;await saveFile(new Blob([XLSX.write(W,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),nm);got=`फाईल डाउनलोड केली : ${mr(E.length)} गटांची माहिती. “Downloads” फोल्डरमध्ये पहा.`;render()}
  catch(e){console.warn(e);render();const D=$b("byDE");if(D)D.textContent=e&&(e.m||e.code)?errT(e):"डाउनलोड झाले नाही. इंटरनेट तपासून पुन्हा दाबा."}}
 /* शीट नसलेले गाव : तहसीलच्या शीटचेच कॉलम (A ते X) व Y शेरा ; माहीत नसलेले रकाने रिकामे */
 async function dlT(){const x=V(),B=$b("byDl");B.disabled=true;B.textContent="तयार होत आहे…";try{await loadXLSX();const E=(await FB.bhEnt(x)).map(cl).filter(e=>e.c.length);ENT=E.sort((a,b)=>b.at-a.at);if(!E.length)throw{m:"अजून माहिती आलेली नाही."};
   const H=["Panchnama ID","Template Version","Row Checksum","District","Taluka","Village","Village LGD","Farmer ID","Farm ID","Survey No.","Farmer Name","Farm Area (Ha)","Advance Payment (Approved / Rejected / Pending)","Advance Disbursed (₹)","Parcel Damaged","Crop 1 Category","जिरायत Sown Area (Ha)","जिरायत Affected Area (Ha)","Crop 2 Category","बागायत Sown Area (Ha)","बागायत Affected Area (Ha)","Crop 3 Category","बहुवार्षिक/ फळपिके Sown Area (Ha)","बहुवार्षिक/ फळपिके Affected Area (Ha)","शेरा"],
    S=XLSX.utils.aoa_to_sheet([H].concat(E.slice().sort((a,b)=>a.nm.localeCompare(b.nm,"mr")).map(e=>[null,null,null,e.ji,e.ta,e.v,null,null,null,String(e.gat),e.nm,+e.ar||0,null,null,null,"जिरायत",null,null,"बागायत",null,null,"बहुवार्षिक/ फळपिके",e.w,e.x,remark(e)])));S["!cols"]=H.map((h,i)=>({wch:[13,10,10,14,12,14,10,14,14,12,34,12,16,14,12,12,14,14,12,14,14,18,20,20,44][i]}));
   const W=XLSX.utils.book_new();XLSX.utils.book_append_sheet(W,S,"Sheet1");await saveFile(new Blob([XLSX.write(W,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),`Bahuvarshik_Falpike_${norm(x.v).replace(/\s+/g,"_")}_2026-27.xlsx`);got=`फाईल डाउनलोड केली : ${mr(E.length)} गटांची माहिती. “Downloads” फोल्डरमध्ये पहा.`;render()}
  catch(e){console.warn(e);render();const D=$b("byDE");if(D)D.textContent=e&&(e.m||e.code)?errT(e):"डाउनलोड झाले नाही. इंटरनेट तपासून पुन्हा दाबा."}}
 async function dlB(){const x=V();if(x.man)return dlT();const B=$b("byDl");B.disabled=true;B.textContent="तयार होत आहे…";
  try{await Promise.all([zipLib(),loadXLSX()]);const E=(await FB.bhEnt(x)).map(cl).filter(e=>e.c.length),s=await FB.bhSheet(x);ENT=E.sort((a,b)=>b.at-a.at);const L=s.match(/.{1,10920}/g).map(t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0))),u=new Uint8Array(L.reduce((n,z)=>n+z.length,0));let o=0;L.forEach(z=>{u.set(z,o);o+=z.length});
   const d=DMAD.readB(sheets(u)),by=new Map(d.rows.map(r=>[key(r),r])),M=new Map();let no=0;
   E.slice().sort((a,b)=>isM(a.pid)-isM(b.pid)).forEach(e=>{let r=by.get(e.pid);const N=[];
    /* टाइप केलेली नोंद : तोच गट व तेच नाव असलेली एकच ओळ सापडली तरच शीटमध्ये */
    if(isM(e.pid)){const c=d.rows.filter(z=>(gt(z.gatT)===gt(e.gat)||en(z.gatT).split(/[,\s]+/).includes(gt(e.gat)))&&DMAD.em(z.nm,e.nm)[0]>0);r=c.length===1&&!M.has(c[0].row)?c[0]:null;if(r&&!isY(e.pid))N.push("शेतकऱ्याने टाइप केलेली माहिती")}
    if(!r){no++;return}if(!/^yes$/i.test(r.dmg))N.push(`Parcel Damaged “${r.dmg||"रिकामे"}” आहे`);if(e.w>avail(r)+1e-9)N.push(`पिकाखालील क्षेत्र गटाच्या क्षेत्रापेक्षा जास्त आहे`);const w2=DMAD.R2(Math.min(DMAD.R2(e.w),Math.floor(avail(r)*100+1e-6)/100||e.w));M.set(r.row,{w:w2,x:Math.min(w2,DMAD.R2(e.x)),y:remark(e)+(N.length?` | तपासा : ${N.join(", ")}`:"")})});
   if(!E.length){await saveFile(new Blob([u],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),x.f||"sheet.xlsx");got="शीट डाउनलोड केली. यात अजून शेतकऱ्यांनी भरलेली माहिती नाही.";return render()}
   if(!M.size)throw{m:"भरलेली माहिती या शीटमधील गटांशी जुळत नाही. “सर्व शेतकऱ्यांची माहिती” यादी डाउनलोड करा."};const z=await DMAD.writeB(await JSZip.loadAsync(u),d,M),b=await z.generateAsync({type:"blob",compression:"DEFLATE",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
   await saveFile(b,`Bahuvarshik_Falpike_${String(d.vil||"").replace(/[^A-Za-z0-9]+/g,"_")||"gav"}_2026-27.xlsx`);got=`फाईल डाउनलोड केली : ${mr(M.size)} गटांची माहिती. “Downloads” फोल्डरमध्ये पहा.${no?` ${mr(no)} गट या शीटशी जुळले नाहीत ; ते खालील “सर्व शेतकऱ्यांची माहिती” यादीत आहेत.`:""}`;render()}catch(e){console.warn(e);render();const D=$b("byDE");if(D)D.textContent=e&&(e.m||e.code)?errT(e):"डाउनलोड झाले नाही. इंटरनेट तपासून पुन्हा दाबा."}}
 /* ----- शेतकरी : क्रिया ----- */
 const pick=r=>{const e=mineOf(r);R=r;msg="";agree=false;C=e?e.c.map(c=>({n:c.n,a:String(c.a),s:String(c.s),m:c.a!==c.s})):[{n:"",a:"",s:""}]},dirty=()=>R&&!mineOf(R)&&C.some(c=>c.n||c.a);
 const paintS=()=>{const e=$b("bySum");if(e)e.innerHTML=sumH();const a=$b("byAE");if(a)a.textContent="";const z=$b("byE");if(z)z.textContent="";msg=""};
 async function hits(){const out=$b("byRes"),v=V();if(!out||!v)return;const raw=norm(q),t=en(raw).toLowerCase(),show=h=>{const o=$b("byRes");if(o&&norm(q)===raw)o.innerHTML=h};if(!raw)return show("");const num=/^\d[\d\/]*$/.test(t);if(num&&v.man)return show(`<p style="margin:4px 0 0">आपले नाव किंवा आडनाव टाका.</p>`);const w=nmSplit(raw).find(x=>x.length>1)||"";if(!num&&!w)return show(`<p style="margin:4px 0 0">किमान २ अक्षरे टाका.</p>`);
  const has=new Set(String(v.sk||"").split(",")),K=(num?[gN(t)]:wK(w)).filter(k=>has.has(k)),D=SD[v.id]=SD[v.id]||{},need=K.filter(k=>!D[k]);if(need.length){show(`<p style="margin:4px 0 0">⏳ शोधत आहे…</p>`);try{await Promise.all(need.map(async k=>{D[k]=v.man?(await FB.vqGet(v.xid,k)).map(z=>({nm:String(z[0]||""),alt:z[1]&&z[1]!==z[0]?[String(z[1])]:[],fid:String(z[2]||""),gl:String(z[3]||"").split(/\s*,\s*/).filter(Boolean),ar:String(z[4]||""),rows:[]})):(await FB.bhShard(v.id,k)).map(z=>({nm:String(z[0]),alt:(z[1]||[]).map(String),fid:String(z[2]||""),rows:(z[3]||[]).map(y=>({key:String(y[0]),farm:String(y[1]),gatT:String(y[2]),ar:+y[3]||0,av:+y[4]||0}))}))}))}catch(e){console.warn(e);return show(`<p class="err" style="margin:4px 0 0">यादी आली नाही. इंटरनेट तपासून पुन्हा टाइप करा.</p>`)}}
  if(norm(q)!==raw||cur!==v.id)return;const A=[],sn=new Set();K.forEach(k=>D[k].forEach(p=>{const i=p.nm+"|"+p.fid+"|"+(p.gl||p.rows.map(r=>r.key)).join();if(!sn.has(i)){sn.add(i);A.push(p)}}));
  let L;if(num)L=A.filter(p=>p.rows.some(r=>en(r.gatT).split(/[,\s]+/).some(g=>g===t||g.startsWith(t+"/"))));else{const N=[];A.forEach(p=>[p.nm,...p.alt].forEach(nm=>N.push({nm,p})));L=[...new Set(nmFind(raw,N).map(z=>z.p))]}L=L.slice(0,30);
  show(L.length?L.map((p,i)=>`<div class="hit"><div><b>${esc(p.nm)}</b></div><div class="m">गट ${esc(mr([...new Set(p.gl||p.rows.map(r=>r.gatT))].slice(0,8).join(", ")))}${p.fid?` · आयडी …${esc(p.fid.slice(-4))}`:""}</div><button type="button" class="btn g sm" data-byp="${i}">निवडा</button></div>`).join(""):`<p style="margin:4px 0 0">सापडले नाही. आडनाव किंवा गट नंबर टाकून पहा.</p>`);
  byB.querySelectorAll("[data-byp]").forEach(b=>b.onclick=()=>{const p=L[+b.dataset.byp];if(p.gl){PK=p;okM="";const o=p.gl.length===1;T0={nm:p.nm,g:o?p.gl[0]:"",ar:o&&nv(p.ar)>0?String(r4(nv(p.ar))):""};render();return go4("byFx")}F=p;R=null;C=[];okM="";if(F.rows.length===1)pick(F.rows[0]);render();go4(R?"byN0":"byFx")})}
 function sug(i){const el=byB.querySelector(`[data-bys="${i}"]`),t=norm($b("byN"+i).value).toLowerCase();const L=(t?CR.filter(([m,e])=>m!==t&&(m.includes(t)||e.split(" ").some(w=>w.startsWith(t)))):CR).slice(0,t?6:8);
  el.innerHTML=L.map(([m])=>`<button type="button" class="btn o sm" data-m="${m}">${m}</button>`).join("");el.querySelectorAll("[data-m]").forEach(b=>{b.onpointerdown=e=>e.preventDefault();b.onclick=()=>{C[i].n=b.dataset.m;$b("byN"+i).value=b.dataset.m;el.innerHTML="";paintS();if(!C[i].a)$b("byA"+i).focus()}})}
 function farB(){const rst=()=>{VL=null;MV=null;vE="";cur="";vq="";clrF();okM=""};
  on("byOut",()=>{if(dirty()&&!confirm("भरलेली माहिती अजून सबमिट केलेली नाही. लॉग आउट करायचे?"))return;sess.farmer=null});on("byVr",()=>{vE="";VL=null;MINE=null;render()});on("byLc",e=>{e.preventDefault();loc=1;render()});
  const Ld=$b("byLd"),Lt=$b("byLt");if(Ld){Lt.onchange=()=>{if(!Lt.value)return;tbSetFloc({ji:Ld.value,ta:Lt.value});loc=0;rst();render()}}
  {const Vs=$b("byVs");if(Vs)Vs.onchange=async()=>{const y=Vs.value;if(!y)return;if(!y.startsWith("m:"))return goV(y);Vs.disabled=true;const m=await mkMV(y.slice(2));if(!Vs.isConnected)return;MV=m;goV(m.id)}}
  const goV=id=>{cur=id;clrF();okM="";render();go4(V()&&!hasL(V())?"byTn":"byQ")};
  /* टाइप करून भरणे */
  on("byTm",()=>{TY=true;okM="";PK=null;T0={nm:/^\d/.test(en(q))?"":q,g:/^\d/.test(en(q))?q:"",ar:""};render();go4("byTn")});on("byTx",()=>{TY=false;render();go4("byQ")});
  on("byTb",()=>{if(dirty()&&!confirm("या गटाची फळपिके अजून सबमिट केलेली नाहीत. नाव किंवा गट बदलायचा?"))return;const t={nm:F.nm,g:R.gatT,ar:String(R.ar)},p=PK;clrF();T0=t;PK=p;TY=hasL(V())&&!p;okM="";render();go4("byTg")});
  byB.querySelectorAll("[data-bypg]").forEach(b=>b.onclick=()=>{T0.g=b.dataset.bypg;T0.ar="";render();$b("byTr").focus()});
  const Tn=$b("byTn"),Tg=$b("byTg");if(Tg){const Tr=$b("byTr");if(Tn&&window.mrIME){mrIME(Tn);mrPick(Tn)}if(Tn)Tn.oninput=()=>{T0.nm=Tn.value};Tg.oninput=()=>{T0.g=Tg.value};Tr.oninput=()=>{T0.ar=Tr.value};
   on("byTo",async()=>{const v=V(),B=$b("byTo"),bad=(m,e)=>{B.disabled=false;$b("byTE").textContent=m;e.focus()};B.disabled=true;if(Tn&&window.mrInto&&/[A-Za-z]/.test(Tn.value))try{await Promise.race([mrInto(Tn),new Promise(z=>setTimeout(z,3000))])}catch(e){}if(!B.isConnected)return;
    const nm=norm(Tn?Tn.value:PK.nm),g=norm(Tg.value),a=nv(Tr.value);T0={nm,g,ar:Tr.value};if(Tn&&nmSplit(nm).length<2)return bad("शेतकऱ्याचे पूर्ण नाव लिहा.",Tn);if(!/[0-9०-९]/.test(g))return bad("गट नंबर लिहा.",Tg);if(!(a>0)||r4(a)!==a)return bad("गटाचे क्षेत्र हेक्टरमध्ये लिहा. उदा. 0.80",Tr);if(a>100)return bad("गटाचे क्षेत्र तपासा. ते हेक्टरमध्ये लिहा.",Tr);
    const o=(MINE||[]).find(e=>e.k===v.id&&isM(e.pid)&&norm(e.nm)===nm&&gt(e.gat)===gt(g)),w={key:o?o.pid:"m-"+FBU.mob+"-"+(PK?"y":"")+Date.now().toString(36),farm:"",gatT:g,ar:a,av:a};F={nm,alt:PK?PK.alt:[],rows:[w],ty:1};okM="";pick(w);render();go4("byN0")})}
  on("byVx",()=>{if(dirty()&&!confirm("या गटाची माहिती अजून सबमिट केलेली नाही. दुसरे गाव निवडायचे?"))return;cur="";MV=null;vq="";clrF();okM="";render()});
  on("byFx",()=>{if(dirty()&&!confirm("या गटाची माहिती अजून सबमिट केलेली नाही. दुसरा शेतकरी निवडायचा?"))return;clrF();okM="";render();$b("byQ").focus()});const Q=$b("byQ");if(Q){let tm=0;Q.oninput=()=>{q=Q.value;clearTimeout(tm);tm=setTimeout(hits,250)};if(q)hits()}
  byB.querySelectorAll("[data-byg]").forEach(b=>b.onclick=()=>{const r=F.rows[+b.dataset.byg];if(r===R)return;if(dirty()&&!confirm("या गटाची माहिती अजून सबमिट केलेली नाही. दुसरा गट निवडायचा?"))return;okM="";pick(r);render();go4("byN0")});
  C.forEach((c,i)=>{const N=$b("byN"+i),A=$b("byA"+i),W=$b("byS"+i);if(!N)return;N.oninput=()=>{c.n=N.value;sug(i);paintS()};N.onfocus=()=>sug(i);N.onblur=()=>{const t=norm(N.value).toLowerCase(),m=CR.find(([,e])=>e.split(" ").includes(t)||e===t);if(m){c.n=N.value=m[0];paintS()}const s=byB.querySelector(`[data-bys="${i}"]`);if(s)s.innerHTML=""};
   A.oninput=()=>{c.a=A.value;if(!c.m){c.s=c.a;W.value=c.s}paintS()};W.oninput=()=>{c.s=W.value;c.m=!!norm(c.s);paintS()}});
  byB.querySelectorAll("[data-byf]").forEach(b=>b.onclick=()=>{const c=C[+b.dataset.byf],l=r4(left()+(nv(c.s)||0));if(l<=0)return full(+b.dataset.byf);c.a=c.s=String(l);c.m=false;render()});
  byB.querySelectorAll("[data-byx]").forEach(b=>b.onclick=()=>{C.splice(+b.dataset.byx,1);render()});
  on("byAdd",()=>{const i=C.findIndex(c=>!norm(c.n)||!(nv(c.a)>0));if(i>=0){$b("byAE").textContent=`आधी पीक ${mr(i+1)} चे नाव व बाधित क्षेत्र भरा.`;$b((norm(C[i].n)?"byA":"byN")+i).focus();return}if(C.length>=15)return;if(left()<=0)return full(-1);C.push({n:"",a:"",s:""});render();$b("byN"+(C.length-1)).focus()});
  const k=$b("byC");if(k)k.onchange=()=>{agree=k.checked};on("byGo",submit);
  byB.querySelectorAll("[data-bye]").forEach(b=>b.onclick=async()=>{const e=MINE.find(z=>z.id===b.dataset.bye);if(dirty()&&!confirm("या गटाची माहिती अजून सबमिट केलेली नाही. दुसरी माहिती उघडायची?"))return;const sh=(VL||[]).some(v=>v.id===e.k),ty=isM(e.pid);if(!sh&&!ty){$b("byME").textContent=`${e.v} गावाची शीट सध्या उपलब्ध नाही, म्हणून बदल करता येत नाही.`;return}
   const mv=sh?null:norm(FLOC.ta)===e.ta&&norm(FLOC.ji)===e.ji?{...await mkMV(e.v),id:e.k}:{id:e.k,ji:e.ji,ta:e.ta,v:e.v,n:0,man:1};if(!b.isConnected)return;cur=e.k;MV=mv;clrF();loc=0;okM="";const r={key:e.pid,farm:"",gatT:String(e.gat),ar:+e.ar||0,av:+e.av||0};F={nm:e.nm,alt:[],rows:[r],ty:ty?1:0};pick(r);render();go4("byN0")});
  byB.querySelectorAll("[data-byr]").forEach(b=>b.onclick=async()=>{const e=MINE.find(z=>z.id===b.dataset.byr);if(!confirm(`गट ${e.gat} ची भरलेली माहिती काढायची?`))return;try{await FB.bhRm(e.id);MINE=MINE.filter(z=>z!==e);if(R&&eid(R)===e.id)pick(R);okM="";render()}catch(z){$b("byME").textContent=errT(z)}})}
 /* क्षेत्र शिल्लक नाही : आधी भरलेले क्षेत्र कमी करण्याची संधी */
 function full(skip){const j=C.reduce((b,c,i)=>i!==skip&&(b<0||(nv(c.s)||0)>(nv(C[b].s)||0))?i:b,-1);if(j<0){$b("byAE").textContent="या गटात फळपिकांसाठी क्षेत्र शिल्लक नाही.";return}$b("byAE").textContent=`या गटात क्षेत्र शिल्लक नाही. दुसऱ्या पिकासाठी पीक ${mr(j+1)} चे क्षेत्र कमी करा.`;const e=$b("byA"+j);if(e){e.focus();e.select()}}
 async function submit(){const v=V(),E=(m,id)=>{const z=$b("byE");if(z)z.textContent=msg=m;const e=id&&$b(id);if(e)e.focus()};
  for(let i=0;i<C.length;i++){const c=C[i],a=nv(c.a),s=nv(c.s);if(!norm(c.n))return E(`पीक ${mr(i+1)} चे नाव लिहा.`,"byN"+i);if(!(a>0)||r4(a)!==a)return E(`पीक ${mr(i+1)} चे बाधित क्षेत्र तपासा. उदा. 0.40`,"byA"+i);if(!(s>0)||r4(s)!==s)return E(`पीक ${mr(i+1)} चे पिकाखालील क्षेत्र तपासा. उदा. 0.40`,"byS"+i);if(a>s)return E(`पीक ${mr(i+1)} : बाधित क्षेत्र पिकाखालील क्षेत्रापेक्षा जास्त आहे.`,"byA"+i)}
  if(left()<0)return E(`एकूण क्षेत्र गटाच्या क्षेत्रापेक्षा ${mr(String(-left()))} हे. ने जास्त आहे. क्षेत्र कमी करा.`,"byS"+(C.length-1));if(!$b("byC").checked)return E("“वर भरलेली सर्व माहिती खरी आहे” यावर खूण करा.","byC");
  const B=$b("byGo"),r=R,f=F;B.disabled=true;B.textContent="पाठवत आहे…";if(window.mrInto)for(let i=0;i<C.length;i++)if(!/[\u0900-\u097f]/.test(C[i].n)){try{const n=$b("byN"+i);await Promise.race([mrInto(n),new Promise(z=>setTimeout(z,3000))]);C[i].n=n.value}catch(e){}}
  const e={k:v.id,pid:r.key,ji:v.ji,ta:v.ta,v:v.v,nm:f.nm.slice(0,150),gat:r.gatT.slice(0,60),ar:r.ar,av:r.av,c:C.map(c=>({n:norm(c.n).slice(0,60),a:nv(c.a),s:nv(c.s)})),w:sown(),x:aff(),at:Date.now()};
  try{await FB.bhPut(e)}catch(z){console.warn("bhPut",z);B.disabled=false;B.textContent="सबमिट करा";return E(z&&z.code==="permission-denied"?isM(r.key)?"माहिती जतन झाली नाही. रिफ्रेश करा किंवा पुन्हा प्रयत्न करा.":mineOf(r)?"बदल जतन झाला नाही. रिफ्रेश करा किंवा पुन्हा प्रयत्न करा.":"या गटाची माहिती आधीच दुसऱ्या मोबाईल नंबरवरून भरलेली आहे. बदल हवा असल्यास आपल्या तलाठी भाऊसाहेबांशी संपर्क करा.":errT(z))}
  const n=cl({...e,id:eid(r)});MINE=[n].concat((MINE||[]).filter(z=>z.id!==n.id));okM=`✅ <b>${esc(f.nm)}</b> · गट ${esc(mr(r.gatT))} ची माहिती ${v.man?"जतन झाली. गावाच्या तलाठी भाऊसाहेबांना ती त्यांच्या लॉग इनमध्ये दिसेल.":"तलाठी भाऊसाहेबांकडे गेली."}<br>${esc(mr(remark(n)))}<br>${f.ty&&!(PK&&PK.gl.length<2)?"दुसरा गट असल्यास खाली भरा.":f.rows.length>1?"आपला दुसरा गट खाली निवडा.":"दुरुस्ती करायची असल्यास खाली “✏️ बदला” दाबा."}`;
  R=null;C=[];agree=false;if(f.rows.length<2){const p=PK;clrF();if(f.ty&&!(p&&p.gl.length<2)){T0.nm=f.nm;PK=p;TY=hasL(v)&&!p}}render();go4("byOk")}
 window.byAuth=n=>{dmSrv();const u=FBU?FBU.uid+"|"+(tPend()?1:0)+"|"+(FBU.kind==="staff"&&myTS()?myTS().vils.join():""):"",ch=u!==who;if(ch){who=u;VL=MINE=ENT=MV=null;LG=[];XL=[];vE=enE=upE=okM=vq="";cur="";ASK=[];SD={};loc=0;vB=0;clrF()}
  const w=kind(),stale=byB._k!==w;byB._k=w;if(ch||stale||n)render();if(n)byB.querySelector("details").open=true;if(location.hash==="#panchname"&&byB.querySelector("details").open&&(ch&&u||n))go4("","start")};
 setTimeout(()=>{byB._k=kind();render()},0)}
 if(box){draw();db("readonly",s=>s.getAll()).then(a=>{if(a&&a.length){FK=a.filter(x=>x.k2&&!FK.some(y=>y.name===x.name)).concat(FK).sort((p,q)=>q.at-p.at);a=a.filter(x=>!x.k2);FL=a.filter(x=>!FL.some(y=>y.name===x.name)).concat(FL);sortF();folds();dmRep()}}).catch(()=>{})}}
/* ===== Firebase : लॉगिन व अर्ज सर्व्हरवर ===== */
var FBU=null,fbUnsub=null,SYNC={},RDOCS={};
function fbOn(){return !!(window.FB&&FBU)}
const canon=v=>Array.isArray(v)?"["+v.map(canon).join(",")+"]":v&&typeof v==="object"?"{"+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+":"+canon(v[k])).join(",")+"}":JSON.stringify(v===undefined?null:v);
/* ===== 🔄 सर्व्हर / इंटरनेटची कोणतीही अडचण : "रिफ्रेश करा" बटण असलेला एकच संदेश =====
   रिफ्रेश करूनही ५ मिनिटांत तीच अडचण आल्यास पुढचा उपाय. मास्टरला तांत्रिक कारणही दिसते. पासवर्ड चुकला, माहिती अपूर्ण अशा संदेशांना हे लागत नाही */
const RFK="tb-rf-t",rfMst=()=>!!(typeof FBU!=="undefined"&&FBU&&FBU.role==="master"),NETC=/^(net|unavailable|deadline-exceeded|auth\/network-request-failed)$/;
const rfAgain=()=>{try{return Date.now()-(+sessionStorage.getItem(RFK)||0)<300000}catch(e){return false}};
window.tbReload=async()=>{const V=[...document.querySelectorAll("main input,main textarea")].some(i=>!/^(password|search|checkbox|radio|file|hidden|button|submit|date)$/.test(i.type)&&!i.readOnly&&i.offsetParent&&i.value.trim()&&i.value!==i.defaultValue&&!(i.form&&i.form.querySelector('[type=password]')));
 if((V||window._dirty)&&!confirm("लिहिलेली पण जतन न झालेली माहिती पुसली जाईल. रिफ्रेश करायचे?"))return;
 try{sessionStorage.setItem(RFK,Date.now())}catch(e){}
 try{const r=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(r)await Promise.race([r.update(),new Promise(z=>setTimeout(z,1500))])}catch(e){}location.reload()};
let rfOff={};
window.tbRef=(c,t)=>{c=String(c||"net");const k=NETC.test(c)?"net":c;if(Date.now()-(rfOff[k]||0)<20000)return;let m=t||"";
 if(!m)m=k==="net"?"इंटरनेट तपासा. मग रिफ्रेश करा किंवा पुन्हा प्रयत्न करा.":rfAgain()?"रिफ्रेश करूनही अडचण आली. ५ मिनिटांनी पुन्हा रिफ्रेश करा. तरीही न झाल्यास लॉग आउट करून पुन्हा लॉग इन करा.":"अडचण आली. रिफ्रेश करा किंवा पुन्हा प्रयत्न करा.";
 if(rfMst()&&k!=="net")m+=` (मास्टरसाठी कारण : ${k}${k==="permission-denied"?", Firebase Rules किंवा मंजुरी तपासा":""})`;
 let e=document.getElementById("tbRf");if(!e){e=document.createElement("div");e.id="tbRf";e.setAttribute("role","alert");e.style.cssText="position:fixed;left:10px;right:10px;bottom:84px;z-index:990;max-width:480px;margin:0 auto;background:#fff;color:#1c1535;border:2px solid #d97706;border-radius:14px;padding:10px 12px;box-shadow:0 8px 28px rgba(0,0,0,.4);font-size:16px;line-height:1.4";
  e.innerHTML=`<div style="display:flex;gap:8px;align-items:flex-start"><div class="rfT" style="flex:1;font-weight:600"></div><button type="button" aria-label="बंद करा" style="border:0;background:none;color:inherit;font-size:20px;line-height:1;min-width:40px;min-height:36px;cursor:pointer">✕</button></div><button type="button" class="btn g" style="width:100%;margin:6px 0 0">🔄 रिफ्रेश करा</button>`;document.body.appendChild(e);const[x,r]=e.querySelectorAll("button");x.onclick=()=>{e.hidden=true;e.style.display="none";rfOff[e._k]=Date.now()};r.onclick=()=>tbReload()}
 e._k=k;e.querySelector(".rfT").textContent=m;e.hidden=false;e.style.display=""};
function fbToast(t){if(/रिफ्रेश करा/.test(t)){const e=document.getElementById("tbRf");if(e&&!e.hidden&&!/^⏳/.test(t)){e.querySelector(".rfT").textContent=t;return}}let el=document.getElementById("fbToast");if(!el){el=document.createElement("div");el.id="fbToast";el.setAttribute("role","alert");el.style.cssText="position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:999;max-width:92vw;background:#7f1d1d;color:#fff;padding:10px 16px;border-radius:10px;font-size:15px;box-shadow:0 4px 18px rgba(0,0,0,.25)";document.body.appendChild(el)}
 el.textContent=t;el.hidden=false;clearTimeout(el._t);el._t=setTimeout(()=>el.hidden=true,7000)}
function fbErr(c){const m=fbErrT(c);if(m)return m;const k=NETC.test(c);tbRef(c);return k?"सर्व्हरशी जोडणी झाली नाही. इंटरनेट तपासा व रिफ्रेश करा.":"हे काम झाले नाही. रिफ्रेश करा किंवा पुन्हा प्रयत्न करा."+(rfMst()?` (कारण : ${c})`:"")}
function fbErrT(c){return({pin:"पासवर्ड चुकीचा आहे. पुन्हा तपासा.",pw:"मोबाईल नंबर किंवा पासवर्ड चुकीचा आहे.",exists:"या मोबाईल नंबरची तलाठी नोंदणी आधीच झाली आहे — लॉग इन करा.",nouser:"या मोबाईल नंबरची नोंदणी झालेली नाही.",noreg:"या मोबाईल नंबरची तलाठी नोंदणी सापडली नाही. “नवीन तलाठी नोंदणी” मधून सर्व माहिती भरून नोंदणी करा.",
 mailbad:"ईमेल ID बरोबर नाही. पुन्हा तपासा.",mailno:"हा ईमेल ID या खात्यासोबत नोंदवलेला नाही. स्पेलिंग तपासा.",mailcode:"६ अंकी पासवर्ड चुकीचा आहे. ईमेल पुन्हा पहा.",mailold:"या ६ अंकी पासवर्डची मुदत संपली. “← मागे” दाबून नवीन मागवा.",mailpw:"हा पासवर्ड चालत नाही. दुसरा पासवर्ड ठेवा.",mailtal:"हा ईमेल तलाठी कामकाज लॉग इनमधून बदला.",mailrole:"या खात्यासाठी ईमेलची सोय नाही.",mailmax:"आजचे प्रयत्न संपले. २४ तासांनी पुन्हा प्रयत्न करा.",mailfull:"आज ईमेल पाठवण्याची मर्यादा संपली. उद्या प्रयत्न करा.",mailbusy:"थोडे थांबून पुन्हा दाबा.",mailsrv:"ईमेल पाठवता आला नाही. थोड्या वेळाने पुन्हा प्रयत्न करा.",auth:"पुन्हा लॉग इन करून प्रयत्न करा.",
 a4:"हे अंक जुळले नाहीत. पुन्हा तपासा. अर्जात आधार कार्डचा फोटो दिलेला नसेल, तर तलाठी भाऊसाहेबांकडून ६ अंकी कोड घ्या.",
 tries:"५ वेळा प्रयत्न झाले. २४ तासांनी पुन्हा प्रयत्न करा, किंवा तलाठी भाऊसाहेबांकडून नवीन ६ अंकी कोड घ्या.",
 pintal:"हा शेतकरी आपल्या तालुक्यातील नाही (किंवा त्याने अजून तालुका निवडलेला नाही). मास्टर ॲडमिनशी संपर्क करा.",
 "auth/too-many-requests":"अनेक वेळा चुकीचा प्रयत्न झाला. १५–२० मिनिटांनी पुन्हा प्रयत्न करा.",
 "resource-exhausted":"आजची सर्व्हरची मर्यादा संपली आहे. थोड्या वेळाने पुन्हा प्रयत्न करा.",
 "auth/operation-not-allowed":"Firebase मध्ये Email/Password लॉगिन चालू केलेले नाही (Authentication → Sign-in method).","auth/unauthorized-domain":"ही वेबसाईट Firebase च्या Authorized domains मध्ये जोडलेली नाही."})[c]||""}
/* ===== शेतकरी : मोबाईल नंबर + स्वतः ठेवलेला ४ अंकी पासवर्ड =====
   एकाच पानावर : जिल्हा, तालुका, मोबाईल, ४ अंकी पासवर्ड. नवीन नंबर → तोच पासवर्ड तयार होतो. आधीचा नंबर → तोच पासवर्ड तपासला जातो.
   जुना पासवर्ड (मोबाईलचे शेवटचे ४ अंक) आता चालत नाही : आधारचे पहिले ४ अंक किंवा तलाठ्याचा ६ अंकी कोड टाकून स्वतःचा पासवर्ड ठेवावा लागतो. */
const FOKK="tb-fok-v1";
try{localStorage.removeItem("tb-qpin-v1");localStorage.removeItem("tb-pins-v1")}catch(e){}/* फोनमध्ये आधी साठवलेले पासवर्ड पुसणे */
const L4=m=>String(m||"").replace(/\D/g,"").slice(-4);
/* सहज ओळखता येणारा पासवर्ड नको */
const pinBad=(m,p)=>!/^\d{4}$/.test(p)?"पासवर्ड ४ अंकी असावा.":p===L4(m)||p===String(m).slice(0,4)?"मोबाईल नंबरचे अंक पासवर्ड म्हणून चालणार नाहीत. वेगळे ४ अंक निवडा.":/^(\d)\1{3}$/.test(p)||["1234","4321","0123","3210"].includes(p)?"हा पासवर्ड सहज ओळखता येतो. वेगळे ४ अंक निवडा.":"";
const PINA='inputmode="numeric" maxlength="4" pattern="[0-9]*"';
/* पासवर्डचा रकाना + "दाखवा" व "सेव्ह करा" (आधीच टिक केलेला). सेव्ह केलेला पासवर्ड फक्त याच मोबाईलमध्ये राहतो */
const pinInp=id=>`<input id="${id}" type="password" ${PINA} autocomplete="current-password" placeholder="४ अंकी पासवर्ड">`;
const pinChk=p=>`<div class="pinC"><label><input type="checkbox" id="${p}S"> पासवर्ड दाखवा</label><label><input type="checkbox" id="${p}V" checked> पासवर्ड सेव्ह करा</label></div>`;
const PINW='<p style="font-size:15px;font-weight:700;color:var(--r);margin:4px 0 0">⚠ 1234 किंवा मोबाईलचे शेवटचे ४ आकडे टाकू नका.</p>';
const pinNewHTML=p=>`<label for="${p}1">४ अंकी पासवर्ड तयार करा</label>${pinInp(p+"1")}${PINW}${pinChk(p)}`;
function pinShow(p,i="1"){const x=document.getElementById(p+"S");if(x)x.onchange=()=>{document.getElementById(p+i).type=x.checked?"text":"password"}}
/* SVK = शेतकरी पासवर्ड ; SVT = तलाठी कामकाज व तलाठी संघटना (ID = मोबाईल किंवा सेवार्थ ID) */
function svAll(K){try{const L=JSON.parse(localStorage.getItem(K||SVK)||"[]");return Array.isArray(L)?L:[]}catch(e){return[]}}
function svGet(m,K){return(svAll(K).find(x=>x[0]===m)||[])[1]||""}
/* keep=false : टिक काढली असल्यास आधी सेव्ह केलेलाही पुसणे */
function svPut(m,pin,keep,K){const L=svAll(K).filter(x=>x[0]!==m);if(keep)L.unshift([m,pin]);try{localStorage.setItem(K||SVK,JSON.stringify(L.slice(0,5)))}catch(e){}}
function svKeep(p){const x=document.getElementById(p+"V");return !x||x.checked}
/* ID टाकताच त्याचा सेव्ह केलेला पासवर्ड आपोआप भरणे ; ID रिकामा असल्यास शेवटचा सेव्ह केलेला (ok ने मान्य केलेला) */
function svFill(M,P,K,ok){let auto=0,idA=0;const f=()=>{const v=svGet(en(M.value).trim().toUpperCase(),K);if(v){P.value=v;auto=1}else if(auto){P.value="";auto=0}};P.addEventListener("input",()=>{auto=0});M.addEventListener("input",()=>{idA=0;f()});
 const fill=()=>{if(!M.value){const l=svAll(K).find(x=>!ok||ok(x[0]));if(l){M.value=l[0];idA=1}}f()};fill();
 return{fill,clear(){if(auto){P.value="";auto=0}if(idA){M.value="";idA=0}}}}
const fbUp=E=>{if(window.FB)return true;E.textContent=window.FB_FAIL?"सर्व्हरशी जोडणी झाली नाही. इंटरनेट चालू करून रिफ्रेश करा.":"थोडे थांबा — सर्व्हरशी जोडणी होत आहे… पुन्हा दाबा.";return false};
function fOK(m){if(!m)return false;try{return sessionStorage.getItem(FOKK)===m}catch(e){return window._fok===m}}
function fOkSet(m){window._fok=m||"";try{if(m)sessionStorage.setItem(FOKK,m);else sessionStorage.removeItem(FOKK)}catch(e){}}
const SETPIN_NOTE='<div class="note" style="font-size:16px;margin:0 0 10px">🔐 <b>सुरक्षेसाठी बदल :</b> मोबाईल नंबरचे शेवटचे ४ अंक हा पासवर्ड आता बंद केला आहे. एकदाच स्वतःचा नवीन पासवर्ड ठेवा. आपले जुने अर्ज व दाखले तसेच आहेत.</div>';
/* जिल्हा, तालुका, मोबाईल — याच क्रमाने (अर्ज व "माझे दाखले" दोन्हीकडे) */
const locMobHTML=p=>{const L=window.tbFloc?tbFloc():{ji:"",ta:""};return `${locRow(p+"D",p+"T",L.ji,L.ta)}
  <label for="${p}M">मोबाईल क्रमांक</label><input id="${p}M" type="tel" inputmode="numeric" maxlength="20" placeholder="१० अंकी मोबाईल नंबर" value="${esc(window.FB_SETPIN||TEST_MOB)}" autocomplete="username">`};
const locBad=(p,m)=>{const v=i=>document.getElementById(p+i).value;return !v("D")?"आपला जिल्हा निवडा.":!v("T")?"आपला तालुका निवडा.":!okMob(m)?"कृपया योग्य १० अंकी मोबाईल नंबर टाका.":""};
const locSave=p=>{const v=i=>document.getElementById(p+i).value;if(window.tbSetFloc){const L=tbFloc();if(L.ji!==v("D")||L.ta!==v("T"))tbSetFloc({ji:v("D"),ta:v("T")})}};
function fqHTML(){return `<h3 style="margin-bottom:6px">उत्पन्नाच्या दाखल्यासाठी अर्ज</h3>
 <form id="fqF" novalidate>${locMobHTML("fq")}
  <label for="fqP">४ अंकी पासवर्ड तयार करा</label>${pinInp("fqP")}${PINW}${pinChk("fq")}
  <div class="err" id="fqE"></div>
  <button class="btn g" style="width:100%" id="fqB">पुढे अर्ज करा</button>
  <p style="margin:12px 0 0;font-size:15px;display:flex;justify-content:space-between;gap:6px 14px;flex-wrap:wrap"><a href="#mycerts">🔒 माझे दाखले पहा</a><a href="#" id="fqFg">पासवर्ड विसरलात?</a></p>
 </form>${fResetHTML("fq")}`}
function fqBind(){const $=id=>document.getElementById(id),f=$("fqF");if(!f)return;pinShow("fq","P");svFill($("fqM"),$("fqP"));
 const fin=m=>{fOkSet(m);try{FB.fprofSave(m,tbFloc()).catch(()=>{})}catch(z){}};
 const reset=fResetBind("fq",f,()=>en($("fqM").value),fin);$("fqFg").onclick=e=>{e.preventDefault();reset()};
 f.onsubmit=async e=>{e.preventDefault();const E=$("fqE"),B=$("fqB"),m=en($("fqM").value).trim(),p=en($("fqP").value),keep=svKeep("fq");
  E.textContent=locBad("fq",m)||(/^\d{4}$/.test(p)?"":"पासवर्ड ४ अंकी असावा.");if(E.textContent||!fbUp(E))return;
  locSave("fq");const t=B.textContent;B.disabled=true;B.textContent="थांबा…";let r,old=true;
  try{old=await FB.pinVer(m)!==null;const x=old?"":pinBad(m,p);if(x){B.disabled=false;B.textContent=t;return E.textContent=x}
   r=await FB.farmerLogin(m,p,!old)}catch(x){r={err:x&&x.code||"net"}}
  if(r.ok){svPut(m,p,keep);return fin(m)}
  B.disabled=false;B.textContent=t;if(r.err==="setpin")return reset(1);
  E.textContent=old&&r.err==="pin"?"या मोबाईल नंबरचा पासवर्ड आधीच तयार केलेला आहे. तोच पासवर्ड टाका.":fbErr(r.err||"net")}}
/* ===== 📧 पासवर्ड ईमेलवर =====
   mail.txt या फाईलमध्ये Google Apps Script चा पत्ता असेल तरच ही सोय दिसते. पासवर्ड फक्त आधी (लॉग इन असताना) नोंदवलेल्या ईमेलवर जातो. */
function mailUrl(){if(!_mailU)_mailU=fetch("mail.txt",{cache:"no-cache"}).then(r=>r.ok?r.text():"").then(t=>{t=t.trim();return/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(t)?t:""}).catch(()=>{_mailU=null;return""});return _mailU}
const mailOk=e=>/^[a-z0-9._%+\-]+@[a-z0-9\-]+(\.[a-z0-9\-]+)*\.[a-z]{2,}$/i.test(e);
/* auth : लॉग इनचा पुरावा. शेतकरी / तलाठी → FB ; फक्त संघटनेचे लॉग इन असल्यास → MT. दोन्ही असल्यास दोन्ही खाती जोडली जातात */
async function mailCall(o,auth){const u=await mailUrl();if(!u)return{err:"mailsrv"};
 try{if(auth){const t=await FB.idTok().catch(()=>null),k=window.MT&&MT.idTok&&MT.sid?await MT.idTok().catch(()=>null):null;if(t&&FBU&&FBU.kind==="staff"&&k)o.t2=k;o.t=t||k;if(!o.t)return{err:"auth"}}const r=await fetch(u,{method:"POST",body:JSON.stringify(o)});return await r.json()}catch(e){console.warn("mail",e);return{err:"mailsrv"}}}
/* ईमेलची सोय चालू असेल तरच लपवलेला भाग दाखवणे */
function mailShow(id){const el=document.getElementById(id);if(el)mailUrl().then(u=>{if(u)el.hidden=false})}
/* ईमेल जोडला आहे का : जोडला असेल तर वरचा फोल्डर दिसत नाही */
function mailWho(){return FBU?FBU.kind[0]+FBU.mob:window.MT&&MT.sid?"m"+MT.sid:""}
function mailHas(){try{return JSON.parse(localStorage.getItem(MOK)||"[]").includes(mailWho())}catch(e){return false}}
function mailSet(){try{const a=JSON.parse(localStorage.getItem(MOK)||"[]"),w=mailWho();if(w&&!a.includes(w)){a.push(w);localStorage.setItem(MOK,JSON.stringify(a.slice(-20)))}}catch(e){}}
function mailFoldHTML(p){return FBU&&["admin","master"].includes(FBU.role)?"":`<details id="${p}Fold" class="card tkF" hidden ${ML.op?"open":""}><summary><span class="ic">📧</span><b>पासवर्डसाठी ईमेल ID जोडा</b><small>${ML.op?"▲":"▼"}</small></summary><div style="margin-top:8px">
 <p style="margin:0 0 6px;font-size:15px">पासवर्ड विसरल्यास याच ईमेल ID वर रीसेट पासवर्ड येईल.</p><div id="${p}Now" style="font-size:15px;font-weight:700;margin-bottom:6px">${ML.now?"✓ सध्याचा ईमेल : "+esc(ML.now):""}</div>
 <div style="display:flex;gap:8px;align-items:center"><input id="${p}E" ${MAILIN} value="${esc(ML.v||"")}" aria-label="ईमेल ID" style="flex:1;min-width:0"><button type="button" class="btn g" id="${p}B" style="padding-left:14px;padding-right:14px">जतन करा</button></div><div class="err" id="${p}M"></div></div></details>`}
/* शेतकरी : अर्ज सादर झाल्यावर ईमेल ID (ऐच्छिक) */
function mailCardHTML(p){return `<div id="${p}Fold" hidden style="text-align:left;border:2px solid var(--p);border-radius:14px;padding:12px;margin:0 0 18px"><label for="${p}E" style="margin:0 0 4px;font-size:18px">📧 आपला ईमेल ID टाका <small>(ऐच्छिक)</small></label>
 <p style="margin:0 0 8px;font-size:16px;line-height:1.4">पासवर्ड विसरल्यास याच ईमेल ID वर पासवर्ड रीसेट होईल.</p>
 <div style="display:flex;gap:8px;align-items:center"><input id="${p}E" ${MAILIN} value="${esc(ML.v||"")}" style="flex:1;min-width:0"><button type="button" class="btn g" id="${p}B" style="padding-left:14px;padding-right:14px">जतन करा</button></div><div class="err" id="${p}M"></div><div id="${p}Now" role="status" style="font-size:16px;font-weight:700;color:var(--g)">${ML.now?"✓ सध्याचा ईमेल : "+esc(ML.now):""}</div></div>`}
/* तलाठी / संघटना सदस्य : ईमेल नोंदवलेला नसल्यास लॉग इन होताच विचारणे. “नंतर” दाबल्यास २४ तासांनी किंवा पुढच्या लॉग इनला पुन्हा */
async function mailAsk(){if(!(window.FB&&FB._ready)||!await mailUrl())return;const w=mailWho();
 if(!w||w[0]==="f"||FBU&&FBU.role!=="talathi"||mailHas()||window._mlAsk===w||document.getElementById("maD"))return;window._mlAsk=w;let v="";
 if(window._mlNew){v=window._mlNew;window._mlNew="";const r=await mailCall({a:"save",e:v},1);if(w!==mailWho())return;if(r.ok){ML.now=r.m;mailSet();return}}
 else{try{const o=JSON.parse(localStorage.getItem(MSKIP)||"{}");if(o.w===w&&Date.now()-o.t<864e5)return}catch(e){}
  const r=await mailCall({a:"mask"},1);if(w!==mailWho())return;if(!r.ok)return;if(r.m){ML.now=r.m;mailSet();return}}
 const D=document.createElement("div");D.id="maD";D.setAttribute("role","dialog");D.setAttribute("aria-modal","true");D.setAttribute("aria-labelledby","maH");D.style.cssText="position:fixed;inset:0;z-index:9000;background:rgba(20,10,40,.62);display:flex;align-items:center;justify-content:center;padding:16px";
 D.innerHTML=`<form class="card" novalidate style="width:100%;max-width:420px;margin:0;padding:18px 16px"><h3 id="maH" style="margin:0 0 4px">📧 आपला ईमेल ID टाका</h3><p style="margin:0 0 10px;font-size:16px;line-height:1.4">पासवर्ड विसरल्यास याच ईमेल ID वर रीसेट पासवर्ड येईल.</p>
  <input id="maE" ${MAILIN} aria-label="ईमेल ID" value="${esc(v)}"><div class="err" id="maM"></div><button class="btn g" id="maB" style="width:100%">जतन करा</button><p style="margin:12px 0 0;text-align:center"><a href="#" id="maS">नंतर टाकतो</a></p></form>`;
 document.body.appendChild(D);const $=i=>D.querySelector("#ma"+i);
 $("S").onclick=e=>{e.preventDefault();try{localStorage.setItem(MSKIP,JSON.stringify({w,t:Date.now()}))}catch(x){}D.remove()};
 D.querySelector("form").onsubmit=async e=>{e.preventDefault();const B=$("B"),m=$("E").value.trim();$("M").textContent="";if(!mailOk(m))return $("M").textContent=fbErr("mailbad");if(B.disabled)return;
  B.disabled=true;B.textContent="थांबा…";const r=await mailCall({a:"save",e:m},1);if(!r.ok){B.disabled=false;B.textContent="जतन करा";return $("M").textContent=fbErr(r.err)}
  mailSet();ML.now=r.m;D.firstElementChild.innerHTML=`<p style="margin:0;font-size:18px;font-weight:700;color:var(--g);text-align:center">✓ ईमेल ID जतन झाला<br>${esc(r.m)}</p>`;setTimeout(()=>D.remove(),1500);document.querySelectorAll("#mtFold,#mhFold,#mqFold").forEach(x=>x.remove())};
}
/* लॉग इन बटण दाबल्यावर : आधी “नंतर” दाबले असले तरी पुन्हा विचारणे */
function mailAgain(){window._mlAsk="";try{localStorage.removeItem(MSKIP)}catch(e){}}
function mailFoldBind(p){const $=i=>document.getElementById(p+i),f=$("Fold");if(!f)return;mailShow(p+"Fold");
 const now=m=>{ML.now=m;if(m)mailSet();const n=$("Now");if(n)n.textContent=m?"✓ सध्याचा ईमेल : "+m:""};
 f.addEventListener("toggle",()=>{ML.op=f.open;f.querySelector("small").textContent=f.open?"▲":"▼";if(f.open&&!ML.got){ML.got=1;const L=ML;mailCall({a:"mask"},1).then(r=>{if(r.ok&&L===ML&&!ML.now)now(r.m)})}});
 $("E").oninput=()=>{ML.v=$("E").value;ML.op=true};
 $("B").onclick=async()=>{const B=$("B"),e=$("E").value.trim();$("M").textContent="";if(!mailOk(e))return $("M").textContent=fbErr("mailbad");
  B.disabled=true;B.textContent="थांबा…";const L=ML,r=await mailCall({a:"save",e},1);if(L!==ML)return;const b2=$("B");if(b2){b2.disabled=false;b2.textContent="जतन करा"}
  if(r.ok){ML.v="";now(r.m);if($("E"))$("E").value=""}else if($("M"))$("M").textContent=fbErr(r.err)}}
/* पासवर्ड विसरल्यास (तिन्ही लॉग इन) : नोंदवलेला ईमेल → ६ अंकी कोड → नवीन पासवर्ड एकदाच.
   k : "f" शेतकरी, "s" तलाठी / संघटना ; o = {id, back, alt:[मजकूर, कृती], done({id,mob,sid,pw,mk,keep}) → चूक असल्यास मजकूर} */
function mailRst(el,k,o){const far=k==="f",q=i=>el.querySelector("#rs"+i),pl=far?"४ अंकी":"किमान ६ अक्षरे";let id="";
 el.innerHTML=`<form id="rsF" novalidate><h4 style="margin:0 0 4px">🔑 पासवर्ड विसरलात?</h4>
  <div id="rs1"><label for="rsI">${far?"मोबाईल नंबर":"मोबाईल नंबर किंवा सेवार्थ ID"}</label><input id="rsI" ${far?'type="tel" inputmode="numeric"':'autocapitalize="characters"'} maxlength="20" autocomplete="username" value="${esc(o.id||"")}">
   <label for="rsE">नोंदवलेला ईमेल ID</label><input id="rsE" ${MAILIN}></div>
  <div id="rs2" hidden><div class="ok" id="rsO" style="margin:0 0 6px;padding:8px 12px;line-height:1.4"></div>
   <label for="rsC">ईमेलवर आलेला ६ अंकी पासवर्ड</label><input id="rsC" inputmode="numeric" maxlength="6" pattern="[0-9]*" autocomplete="one-time-code">
   <label for="rsP">नवीन पासवर्ड <small>(${pl})</small></label><input id="rsP" type="password" ${far?PINA:'minlength="6"'} autocomplete="new-password">${pinChk("rs")}</div>
  <div class="err" id="rsX"></div><button class="btn g" style="width:100%" id="rsB">ईमेलवर ६ अंकी पासवर्ड पाठवा</button>
  <p style="margin:12px 0 0;font-size:15px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><a href="#" id="rsK">← मागे</a><a href="#" id="rsA" ${o.alt?"":"hidden"}>${o.alt?o.alt[0]:""}</a></p></form>`;
 pinShow("rs","P");const X=q("X"),B=q("B");
 q("K").onclick=e=>{e.preventDefault();if(id){id="";q("1").hidden=false;q("2").hidden=true;X.textContent="";B.textContent="ईमेलवर ६ अंकी पासवर्ड पाठवा";return}o.back()};
 q("A").onclick=e=>{e.preventDefault();o.alt[1]()};
 q("F").onsubmit=async e=>{e.preventDefault();if(B.disabled)return;X.textContent="";const t=B.textContent,end=m=>{B.disabled=false;B.textContent=t;X.textContent=m;if(m&&!X.isConnected)fbToast(m)};
  if(!id){const v=en(q("I").value).replace(/\s/g,"").toUpperCase(),m=q("E").value.trim();
   if(!(okMob(v)||!far&&/^[A-Z0-9]{6,20}$/.test(v)&&/[A-Z]/.test(v)))return X.textContent=far?"योग्य १० अंकी मोबाईल नंबर टाका.":"योग्य मोबाईल नंबर किंवा सेवार्थ ID टाका.";
   if(!mailOk(m))return X.textContent=fbErr("mailbad");
   B.disabled=true;B.textContent="पाठवत आहे…";const r=await mailCall({a:"code",k,id:v,e:m});if(!r.ok)return end(fbErr(r.err));
   id=v;B.disabled=false;B.textContent="पासवर्ड बदला व लॉग इन करा";q("O").textContent=`✓ ${r.m} वर ६ अंकी पासवर्ड पाठवला. Inbox मध्ये नसेल तर Spam पहा.`;q("1").hidden=true;q("2").hidden=false;q("C").value="";q("C").focus();return}
  const c=en(q("C").value).trim(),pw=far?en(q("P").value):q("P").value,keep=svKeep("rs");
  if(!/^\d{6}$/.test(c))return X.textContent="ईमेलवर आलेला ६ अंकी पासवर्ड टाका.";
  {const x=far?pinBad(id,pw):pw.length<6?"नवीन पासवर्ड किमान ६ अक्षरी असावा.":"";if(x)return X.textContent=x}
  B.disabled=true;B.textContent="थांबा…";
  try{const mk=far?"":await mtKey(pw),r=await mailCall({a:"set",k,id,c,pw,mk});if(!r.ok)return end(fbErr(r.err));
   const S=far?undefined:SVT;[r.mob,r.sid].forEach(x=>{if(x)svPut(x,pw,keep,S)});
   const x=await o.done({mob:r.mob,sid:r.sid,pw,mk});if(x)end("पासवर्ड बदलला. "+x)}catch(x){end(fbErr(x&&x.code||"net"))}}}
/* तलाठी / संघटना : नवीन पासवर्डने लगेच लॉग इन */
async function mailIn(r){try{sessionStorage.removeItem("tbMtOut")}catch(e){}
 if(r.mob){const q=await FB.staffLogin(r.mob,r.pw);if(q.err)return fbErr(q.err);mtkSet(r.mob,r.sid?{k:r.mk,sid:r.sid}:{k:r.mk});return""}
 const q=await MT.login(r.sid,r.mk);return q.err?fbErr(q.err):""}
/* पासवर्ड रीसेट फॉर्म (शेतकरी स्वतः) */
const fResetHTML=(p,m)=>`<form id="${p}R" novalidate hidden>
  <h4 style="margin:0 0 4px">🔑 नवीन ४ अंकी पासवर्ड तयार करा</h4><div id="${p}RI"></div>
  <label for="${p}RM">मोबाईल नंबर</label><input id="${p}RM" type="tel" inputmode="numeric" maxlength="20" value="${esc(m||"")}" ${m?"readonly":""}>
  <label for="${p}RA">आधारचे पहिले ४ अंक <small>किंवा तलाठी भाऊसाहेबांनी दिलेला ६ अंकी कोड</small></label><input id="${p}RA" inputmode="numeric" maxlength="6" pattern="[0-9]*" autocomplete="off">
  <p style="font-size:14px;color:var(--mute);margin:4px 0 0">अर्जासोबत आधार कार्डचा फोटो दिला असेल तरच आधारचे अंक चालतात. नसेल तर तलाठी भाऊसाहेबांकडून WhatsApp वर ६ अंकी कोड मागवा.</p>
  ${pinNewHTML(p+"N")}
  <div class="err" id="${p}RE"></div><button class="btn g" style="width:100%" id="${p}RB">पासवर्ड तयार करा व पुढे चला</button>
  <p style="margin:12px 0 0;font-size:15px"><a href="#" id="${p}Bk">← मागे</a></p></form><div id="${p}X" hidden></div>`;
/* f = पासवर्ड चा फॉर्म ; परत मिळते : open(जुना पासवर्ड बंद झाल्याची सूचना दाखवायची का) */
function fResetBind(p,f,mob,done){const $=i=>document.getElementById(p+i),R=$("R");pinShow(p+"N");mailUrl();
 $("Bk").onclick=e=>{e.preventDefault();R.hidden=true;f.hidden=false};
 R.onsubmit=async e=>{e.preventDefault();const E=$("RE"),B=$("RB"),m=en($("RM").value),a=en($("RA").value),pin=en($("N1").value);E.textContent="";
  if(!okMob(m))return E.textContent="कृपया योग्य १० अंकी मोबाईल नंबर टाका.";
  if(!/^([2-9]\d{3}|\d{6})$/.test(a))return E.textContent="आधारचे पहिले ४ अंक किंवा ६ अंकी कोड टाका.";
  const x=pinBad(m,pin),keep=svKeep(p+"N");if(x)return E.textContent=x;if(!fbUp(E))return;
  const t=B.textContent;B.disabled=true;B.textContent="तपासत आहे…";const r=await FB.farmerReset(m,a,pin);
  if(r.ok){window.FB_SETPIN="";svPut(m,pin,keep);return done(m)}B.disabled=false;B.textContent=t;E.textContent=fbErr(r.err||"net");if(!E.isConnected)fbToast(E.textContent)};
 const old=n=>{f.hidden=true;$("X").hidden=true;R.hidden=false;$("RI").innerHTML=n?SETPIN_NOTE:"";if(!$("RM").readOnly)$("RM").value=mob();$("RA").focus()};
 /* ईमेलची सोय चालू असल्यास आधी ईमेल ; ईमेल नोंदवलेला नसल्यास तलाठ्याचा कोड */
 return async n=>{if(n||!await mailUrl()||!$("X"))return old(n);f.hidden=true;R.hidden=true;$("X").hidden=false;
  mailRst($("X"),"f",{id:mob(),back(){$("X").hidden=true;$("X").innerHTML="";f.hidden=false},alt:["ईमेल नोंदवलेला नाही?",()=>old()],
   done:async r=>{const q=await FB.farmerLogin(r.mob,r.pw);if(!q.ok)return fbErr(q.err||"net");window.FB_SETPIN="";done(r.mob);return""}})}}
/* "माझे दाखले" चे कुलूप : शेतकऱ्याचा स्वतःचा पासवर्ड */
function fGateHTML(p,m){
 return `<div class="card" style="border:2px solid var(--p)"><h3 style="margin:0 0 4px">🔒 माझे दाखले</h3>
 <form id="${p}F" novalidate><p style="font-size:16px;margin:0 0 8px">मोबाईल : <b>${esc(m)}</b></p><label for="${p}P" style="margin-top:0">आपला ४ अंकी पासवर्ड</label>
  ${pinInp(p+"P")}${pinChk(p)}
  <div class="err" id="${p}E"></div><button class="btn g" style="width:100%" id="${p}B">दाखले उघडा</button>
  <p style="margin:12px 0 0;font-size:16px"><a href="#" id="${p}Fg">पासवर्ड विसरलात?</a></p></form>${fResetHTML(p,m)}</div>`}
function fGateBind(p,m,done){const $=id=>document.getElementById(p+id);if(!$("F"))return;
 pinShow(p,"P");$("P").value=svGet(m);
 const ok=()=>{fOkSet(m);window._dirty=0;/* पासवर्ड नंतर सर्व्हर-लॉग इन बदलल्याने पान रिकामे झाले तरी "माझे दाखले" (व आधीचा दाखला) आपोआप उघडा */window._fWant="mine";setTimeout(()=>{window._fWant="";window._fWantNo=""},10000);done&&done()};
 const reset=fResetBind(p,$("F"),()=>m,ok);$("Fg").onclick=e=>{e.preventDefault();reset()};
 $("F").onsubmit=async e=>{e.preventDefault();const E=$("E"),B=$("B"),pin=en($("P").value),keep=svKeep(p);E.textContent="";
  if(!/^\d{4}$/.test(pin))return E.textContent="पासवर्ड ४ अंकी असावा.";if(!fbUp(E))return;
  const t=B.textContent;B.disabled=true;B.textContent="तपासत आहे…";const r=await FB.farmerLogin(m,pin,false);if(r.ok){svPut(m,pin,keep);return ok()}
  B.disabled=false;B.textContent=t;if(r.err==="setpin")return reset(1);E.textContent=fbErr(r.need?"nouser":r.err||"net")}}
/* "माझे दाखले" पानावरील शेतकरी लॉगिन */
function fLoginHTML(p){return `<form id="${p}F" novalidate>${locMobHTML(p)}
  <label for="${p}P">आपला ४ अंकी पासवर्ड</label>${pinInp(p+"P")}${pinChk(p)}
  <div class="err" id="${p}E"></div>
  <button class="btn g" style="width:100%" id="${p}B">लॉग इन करा</button>
  <p style="margin:12px 0 0;font-size:16px"><a href="#" id="${p}Fg">पासवर्ड विसरलात?</a></p>
 </form>${fResetHTML(p)}`}
function fLoginBind(p,done){const $=id=>document.getElementById(p+id),f=$("F");if(!f)return;pinShow(p,"P");svFill($("M"),$("P"));
 const fin=m=>{try{FB.fprofSave(m,tbFloc()).catch(()=>{})}catch(x){}done&&done(m)};
 const reset=fResetBind(p,f,()=>en($("M").value),fin);$("Fg").onclick=e=>{e.preventDefault();reset()};
 if(window.FB_SETPIN&&en($("M").value)===window.FB_SETPIN)reset(1);
 f.onsubmit=async e=>{e.preventDefault();const E=$("E"),B=$("B"),m=en($("M").value).trim(),pin=en($("P").value),keep=svKeep(p);
  E.textContent=locBad(p,m)||(/^\d{4}$/.test(pin)?"":"पासवर्ड ४ अंकी असावा.");if(E.textContent||!fbUp(E))return;
  locSave(p);const t=B.textContent;B.disabled=true;B.textContent="थांबा…";const r=await FB.farmerLogin(m,pin,false);if(r.ok){svPut(m,pin,keep);return fin(m)}
  B.disabled=false;B.textContent=t;if(r.err==="setpin")return reset(1);
  if(r.need){E.innerHTML='या मोबाईल नंबरने अजून अर्ज केलेला नाही. <a href="#income">आधी अर्ज करा →</a>';return}
  E.textContent=fbErr(r.err||"net")}}
/* लॉगिन फॉर्म — कर्मचारी (मोबाईल + पासवर्ड) */
/* ===== एकच लॉग इन : तलाठी लॉग इनचा मोबाईल + पासवर्ड तलाठी संघटनेतही चालतो =====
   पासवर्ड साठवला जात नाही — त्यापासून बनवलेली किल्ली (PBKDF2) फक्त लॉग इन असेपर्यंत याच मोबाईलमध्ये राहते व तीच संघटना खात्याचा पासवर्ड असते. */
const MTK="tb-mtk-v1";
async function mtKey(pw){const e=new TextEncoder(),k=await crypto.subtle.importKey("raw",e.encode(pw),"PBKDF2",false,["deriveBits"]),b=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:e.encode("talathi-sanghatana"),iterations:100000},k,192);
 return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
function mtkGet(m){try{const o=JSON.parse(localStorage.getItem(MTK)||"{}");return o.m===m?o:{}}catch(e){return{}}}
function mtkSet(m,o){try{localStorage.setItem(MTK,JSON.stringify({...mtkGet(m),...o,m}))}catch(e){}}
/* नवीन तलाठी नोंदणी : १ जिल्हा, २ तालुका, ३ सजा व गावे, ४ मोबाईल, ५ नाव, ६ पासवर्ड — एकाच पानावर. रोजचे लॉग इन : फक्त मोबाईल व पासवर्ड */
function fbLoginHTML(kind,p){
 return `<form id="${p}F" class="rgF" novalidate>
  <div id="${p}L" hidden></div>
  <label for="${p}M">${stp(4)}मोबाईल नंबर</label><input id="${p}M" type="tel" inputmode="numeric" maxlength="20" placeholder="१० अंकी मोबाईल नंबर" value="${esc(TEST_MOB)}" autocomplete="username">
  <div id="${p}Nm" hidden><label for="${p}N">${stp(5)}पूर्ण नाव</label><input id="${p}N" autocomplete="off" placeholder="उदा. रामेश्वर भागवत गोरे">
   <label for="${p}Sv">${stp(6)}सेवार्थ ID</label><input id="${p}Sv" autocomplete="off" autocapitalize="characters" maxlength="24">
   <div id="${p}OgB" hidden><label for="${p}OgO">${stp(7)}संघटना</label><select id="${p}OgO"></select><label for="${p}OgP">${stp(8)}संघटनेतील आपले पद</label><select id="${p}OgP"></select></div></div>
  <label for="${p}P">${stp(9)}पासवर्ड <small>(किमान ६ अक्षरे)</small></label><input id="${p}P" type="password" minlength="6" autocomplete="current-password">
  <div class="pinC"><label><input type="checkbox" id="${p}S"> पासवर्ड दाखवा</label>${["lg","th","pnT"].includes(p)?`<label><input type="checkbox" id="${p}V" checked> पासवर्ड सेव्ह करा</label>`:""}</div>
  <div id="${p}Em" hidden><label for="${p}Ei">${stp(10)}ईमेल ID <small>(पासवर्ड विसरल्यास याच ईमेल ID वर रीसेट पासवर्ड येईल)</small></label><input id="${p}Ei" ${MAILIN}></div>
  <div class="err" id="${p}E"></div>
  <button class="btn g" style="width:100%" id="${p}B">लॉग इन करा</button>
  <p style="margin:12px 0 0;font-size:15px"><a href="#" id="${p}Rg">नवीन तलाठी नोंदणी</a><a href="#" id="${p}Fg" hidden style="float:right">पासवर्ड विसरलात?</a></p>
 </form><div id="${p}X" hidden></div>${p==="lg"||p==="th"?`<a class="btn g mdlL" href="#mandal">🔐 मंडळाधिकारी लॉगिन →</a>`:""}`}
function fbBindLogin(p,kind,done){const $=id=>document.getElementById(p+id),f=$("F");if(!f)return;let mode="in";pinShow(p,"P");revBind($("Sv"));
 const LC={ji:"",ta:"",saja:"",vils:[]},loc=["lg","th","pnT"].includes(p),SV=loc?svFill($("M"),$("P"),SVT,okMob):null;
 /* नाव नेहमी मराठीत : टाइप करताना पर्याय ; पेस्ट / ऑटोफिल झालेले इंग्रजी नाव रकान्याबाहेर जाताच बदलते */
 const N=$("N");if(N&&window.mrIME){mrIME(N);mrPick(N);N.addEventListener("blur",()=>setTimeout(()=>{if(document.activeElement!==N)mrInto(N)},60))}let nOk="";
 /* पासवर्ड विसरल्यास ईमेलवर कोड (ईमेलची सोय चालू असेल तरच) */
 const fg=()=>{if(loc)mailUrl().then(u=>{const a=$("Fg");if(a)a.hidden=!u||mode==="new";const q=$("Em");if(q)q.hidden=!u||mode!=="new"})};fg();
 $("Fg").onclick=e=>{e.preventDefault();const X=$("X");f.hidden=true;X.hidden=false;mailRst(X,"s",{id:en($("M").value),back(){X.hidden=true;X.innerHTML="";f.hidden=false},
  done:async r=>{const x=await mailIn(r);if(x)return x;if(!r.mob){location.hash="mitalathi";return""}done&&done({ok:1,mob:r.mob});return""}})};
 /* संघटना : जिल्ह्यावरून आपोआप, हवी तर बदलता येते */
 let ogT=0;const ogSet=()=>{const O=$("OgO");if(O&&!ogT&&LC.ji&&window.mtOrgOf)O.value=mtOrgOf(LC.ji)},og=()=>{const G=$("OgB");if(!G)return;G.hidden=!(mode==="new"&&loc&&window.mtOrgL);if(G.hidden||$("OgO").options.length)return;
  $("OgO").innerHTML=mtOrgL().map((o,i)=>`<option value="${i}">${esc(o)}</option>`).join("");$("OgP").innerHTML=mtNewOpts();$("OgO").onchange=()=>{ogT=1};$("L").addEventListener("change",()=>setTimeout(ogSet,0));$("OgP").onfocus=ogSet};
 const setMode=m=>{mode=m;og();if(SV){if(m==="new")SV.clear();else SV.fill()}$("P").autocomplete=m==="new"?"new-password":"current-password";$("Nm").hidden=m!=="new";$("L").hidden=m!=="new"||!loc;f.classList.toggle("new",m==="new"&&loc);if(m==="new"&&loc)sjMount($("L"),LC,p);fg();$("B").textContent=m==="new"?"तलाठी नोंदणी करा":"लॉग इन करा";
  {const h=f.previousElementSibling;if(h&&h.tagName==="H3"&&/तलाठी/.test(h.textContent))h.textContent=m==="new"?"नवीन तलाठी नोंदणी":"तलाठी लॉग इन"}
  $("Rg").textContent=m==="new"?"आधीच नोंदणी केली आहे? लॉग इन करा":"नवीन तलाठी नोंदणी";$("E").textContent=""};
 f.onsubmit=async e=>{e.preventDefault();const E=$("E"),B=$("B"),m=en($("M").value),pw=$("P").value;E.textContent="";
  const sv=mode==="new"?revN($("Sv").value):"";
  if(mode==="new"){const M=$("Em").hidden?"":$("Ei").value.trim(),L=misL([["जिल्हा",!LC.ji],["तालुका",!LC.ta],["सजा व गावे",!LC.vils.length],["योग्य १० अंकी मोबाईल नंबर",!okMob(m)],["पूर्ण नाव",!okNm($("N").value)],["योग्य सेवार्थ ID",!okRev(sv)],["पासवर्ड (किमान ६ अक्षरे)",pw.length<6],["योग्य ईमेल ID",!$("Em").hidden&&!mailOk(M)]]);if(L.length)return misE(E,L)}
  if(!okMob(m))return E.textContent="कृपया योग्य १० अंकी मोबाईल नंबर टाका.";
  if(pw.length<6)return E.textContent="पासवर्ड किमान ६ अक्षरी असावा.";
  const em=mode==="new"&&!$("Em").hidden?$("Ei").value.trim():"";if(mode==="new"&&!$("Em").hidden&&!mailOk(em))return E.textContent=em?fbErr("mailbad"):"आपला ईमेल ID टाका.";
  if(mode==="new"){
   if(window.mrInto){await mrInto(N);const v=norm(N.value);if(N._w&&N._w.length&&nOk!==v){nOk=v;E.textContent=`आपले नाव असे नोंदले जाईल : “${v}”. काना, मात्रा, उकार तपासा. बरोबर असल्यास बटण पुन्हा दाबा ; नसल्यास वर दुसरा पर्याय निवडा.`;N.scrollIntoView({block:"center",behavior:"smooth"});return}}}
  if(!fbUp(E))return;const keep=svKeep(p),t=B.textContent;B.disabled=true;B.textContent="थांबा…";
  /* सजा व गावे आधीच या मोबाईलमध्ये ठेवणे — खाते तयार होताच tsPull ती सर्व्हरवर पाठवतो */
  const nw=mode==="new"&&loc?{saja:LC.saja||LC.vils[0],ta:LC.ta,ji:LC.ji,vils:LC.vils.slice()}:null,was=TS[m],undo=()=>{if(nw){if(was)TS[m]=was;else delete TS[m];saveTSl()}};if(nw){TS[m]=nw;saveTSl()}
  if(loc){mailAgain();window._mlNew=em}
  try{const r=mode==="new"?await FB.staffRegister(m,pw,norm($("N").value),{sv,ts:nw}):await FB.staffLogin(m,pw);
   B.disabled=false;B.textContent=t;if(r.err){undo();window._mlNew="";return E.textContent=fbErr(r.err)}if(sv){mtkSet(m,{sid:sv});if(FB.svSave)await FB.svSave(sv)}if(nw)setTimeout(()=>sjFix(nw),2500);if(loc)svPut(m,pw,keep,SVT);mtKey(pw).then(k=>mtkSet(m,{k})).catch(()=>{});
   if(nw&&sv&&window.mtNew&&!$("OgB").hidden){ogSet();const ro=$("OgP").value,bt=B.textContent;B.disabled=true;B.textContent="थांबा…";await Promise.race([mtNew({sid:sv,mob:m,pw,nm:FB.nm||norm(N.value),ts:nw,org:+$("OgO").value,role:ro?{lvl:ro.split("|")[0],post:ro.split("|")[1],self:1}:null}),new Promise(z=>setTimeout(z,15000))]);B.disabled=false;B.textContent=bt}
   done&&done(r)}catch(x){undo();window._mlNew="";B.disabled=false;B.textContent=t;E.textContent=fbErr(x&&x.code||"net")}};
 $("Rg").onclick=e=>{e.preventDefault();
  /* तहसीलदार / मास्टर पानावर सजा विचारत नाही : तेथून अपूर्ण नोंदणी होऊ नये म्हणून तलाठी नोंदणीच्या पानावर */
  if(!loc){location.hash="talathi";setTimeout(()=>{const a=document.getElementById("thRg");if(a&&/नवीन/.test(a.textContent))a.click()},500);return}
  setMode(mode==="new"?"in":"new")}}
/* ॲडमिन / मास्टर पान : योग्य भूमिका असलेल्या कर्मचाऱ्यालाच प्रवेश */
function fbGateHTML(p,label){if(FBU&&FBU.kind==="farmer")return `<p class="note" style="font-size:15px">आपण शेतकरी म्हणून लॉग इन आहात. ${label} लॉगिनसाठी आधी लॉग आउट करा.</p><button type="button" class="btn o" id="${p}GOut">लॉग आउट</button>`;
 if(FBU&&FBU.kind==="staff")return `<p class="note" style="font-size:15px">आपण तलाठी म्हणून लॉग इन आहात (मोबाईल ${esc(FBU.mob)}). या खात्याला <b>${label}</b> परवानगी नाही. परवानगी Firebase मधून master देऊ शकतात.</p><button type="button" class="btn o" id="${p}GOut">लॉग आउट करून दुसऱ्या नंबरने लॉग इन करा</button>`;
 return fbLoginHTML("staff",p)}
function fbGateBind(p,done){const o=document.getElementById(p+"GOut");if(o)o.onclick=()=>{window.FB&&FB.out()};fbBindLogin(p,"staff",done)}
/* लॉग आउट दाबल्यावर Firebase मधूनही बाहेर */
window.fbLocalOut=k=>{if(window._fbSync||!FBU||!window.FB)return;if(!["farmer","talathi","admin","mst"].includes(k))return;if((FBU.kind==="farmer")===(k==="farmer"))FB.out()};
/* लॉगिन बदलल्यावर */
window.fbAuth=fb=>{const u=fb&&fb.user;if(fb&&(!u||fb.kind!=="staff"))try{localStorage.removeItem(MTK)}catch(e){}const was=FBU?FBU.kind+"|"+FBU.mob:"";FBU=u?{kind:fb.kind,mob:fb.mob,role:fb.role,uid:u.uid}:null;
 window._fbSync=1;try{
  if(!FBU){["farmer","talathi","admin","mst"].forEach(k=>{if(sess[k])sess[k]=null})}
  else if(FBU.kind==="farmer"){["talathi","admin","mst"].forEach(k=>{if(sess[k])sess[k]=null});if(sess.farmer!==FBU.mob)sess.farmer=FBU.mob;role="farmer"}
  else{if(sess.farmer)sess.farmer=null;if(sess.talathi!==FBU.mob)sess.talathi=FBU.mob;const ad=["admin","master"].includes(FBU.role);
   if(sess.admin)sess.admin=ad?FBU.mob:null;if(sess.mst)sess.mst=FBU.role==="master"?FBU.mob:null;role="talathi"}}finally{window._fbSync=0}
 if(fbUnsub){try{fbUnsub()}catch(e){}fbUnsub=null}
 apps.splice(0);Object.keys(SYNC).forEach(k=>delete SYNC[k]);Object.keys(RDOCS).forEach(k=>delete RDOCS[k]);view=null;
 /* नवीन लॉग इन (किंवा पान उघडताच आधीचे लॉग इन) : नेहमी मुख्य पानावर, सर्वात वर — मागील टॅब / उघडलेली यादी / स्क्रोल नाही */
 const now=FBU?FBU.kind+"|"+FBU.mob:"";if(now!==was){window._prMsg="";ML={};window._mtFo=0;window._mtFv="";window._pinFoldOpen=window._declFoldOpen=false;tmode="reg";if(!FBU||FBU.kind!=="farmer")fmode="";window._appFoldOpen=false;window._dirty=0;window._hubView="";UP={};UPM="";window._vdMsg="";
  setTimeout(()=>{if(now)scrollTo(0,0)},0);CTX="";CTXW="";master=[];VQ={on:0};
  /* प्रत्येक लॉग इनला गावाचा बॉक्स रिकामा ("गाव निवडा") — आधीच्या शेतकऱ्याचे / आधीच्या भेटीचे गाव आपोआप दिसू नये */
  if(FLOC.v){FLOC.v="";saveFLOC()}vdSync(true)}
 /* संघटना पान : फक्त मास्टर लॉगिन बदलले तरच माहिती पुन्हा आणा (नाहीतर तीच माहिती दोनदा येत होती) */
 if(FBU&&FBU.kind==="staff"&&now!==was){window._tsPull="";window._tsT0=Date.now()}
  try{const mNow=!!(window.MT&&MT.master());if(mNow!==!!window._mtM){window._mtM=mNow;window.mtAuthChanged&&mtAuthChanged()}else if(location.hash==="#mitalathi"&&window.mtRender)mtRender()}catch(e){}
 /* लॉग आउट / दुसरे खाते : आधीच्या व्यक्तीच्या सूचना (नावे) दिसू नयेत */
 if(was&&now!==was){nlPut([]);badgeClear();const p=document.getElementById("ntP");if(p)p.remove()}
 sgOwner();if(FBU&&FBU.kind==="staff"){tsPull();sgPull()}
 fbWatch();
 fbRefresh(true);window.dmAuth&&dmAuth();window.k85Auth&&k85Auth();if(!FBU||now!==was)setTimeout(mailAsk,1200)};
/* अर्जांची यादी : शेतकरी → स्वतःचे; तहसीलदार / master → सर्व; तलाठी → फक्त आपल्या सजातील गावांचे (तालुक्यानुसार सर्व्हरवरून, गावानुसार येथे) */
/* ===== 📭 तलाठी नसलेली गावे ===== */
/* गाव → नोंदणीकृत तलाठी आहे का. खात्री नसेल (जुळवणी झालेली नाही / इंटरनेट नाही) तर false — चुकीचा संदेश जाऊ नये */
async function tlNone(ji,ta,v){if(!ji||!ta||!v||!window.FB||!FB.tlMark)return false;
 try{return await Promise.race([(async()=>{const[m,X]=await Promise.all([FB.tlMark(),FB.vxGet(ji,ta)]);if(!m||!m.at)return false;
  return!fbInVils({vils:(X||[]).filter(x=>x.t||x.f).map(x=>x.vil)},v)})(),new Promise(r=>setTimeout(()=>r(false),6000))])}catch(e){console.warn("tlNone",e&&e.code);return false}}
const TLURL="https://talathibhausaheb.com";
const tlWa=t=>"https://wa.me/?text="+encodeURIComponent(t);
const tlHow=`नोंदणी : ${TLURL} उघडा → “तलाठी, मंडळ लॉग इन” → “तलाठी लॉग इन” → “नवीन तलाठी नोंदणी”`;
const tlFarTxt=v=>`नमस्कार तलाठी भाऊसाहेब,\nमी “तलाठी भाऊसाहेब” ॲपवर उत्पन्नाच्या दाखल्यासाठी अर्ज केला आहे.\nगाव : ${v.v}${v.ta?`, ता. ${v.ta}`:""}\nअर्ज क्रमांक : ${v.no}\nआपण ॲपवर नोंदणी केल्यावर माझा अर्ज आपल्याला दिसेल व निकाली काढता येईल.\n${tlHow}`;
const tlBoxHTML=v=>`<div id="tlBox" style="border:3px solid #d97706;background:#fff7e6;border-radius:14px;padding:14px;margin:0 0 16px;color:#7c2d12">
   <p style="font-size:22px;font-weight:800;line-height:1.45;margin:0 0 10px">आपल्या गावचे (${esc(v.v)}) तलाठी अजून “तलाठी भाऊसाहेब” ॲपवर रजिस्टर नाहीत.</p>
   <p style="font-size:20px;font-weight:700;line-height:1.5;margin:0 0 12px">त्यांना ॲपवर रजिस्टर व्हायला सांगा, म्हणजे तुमचा अर्ज निकाली निघेल. तुमचा अर्ज जतन झाला आहे, पुन्हा अर्ज करू नका.</p>
   <a class="btn g" id="tlWa" target="_blank" rel="noopener" href="${esc(tlWa(tlFarTxt(v)))}" style="width:100%;min-height:52px;font-size:19px;text-decoration:none">WhatsApp वर तलाठ्यांना कळवा</a></div>`;
/* मास्टर : सर्व तलाठ्यांच्या गावांच्या खुणा सर्व्हरवर ; फक्त बदललेल्या खुणाच लिहिल्या जातात */
let tlBusy=0;
async function tlSync(all){if(!pushMst()||!FB.tlSet)return;if(tlBusy){tlBusy=2;return}tlBusy=1;
 try{const T=new Map(),add=(j,t)=>{const k=norm(j)+"|"+norm(t);if(!T.has(k))T.set(k,new Set());return T.get(k)};
  all.forEach(x=>{const t=x.ts;if(t&&t.ji&&t.ta&&Array.isArray(t.vils)){const S=add(t.ji,t.ta);t.vils.map(norm).filter(Boolean).forEach(v=>S.add(v))}});
  const now=[...T.keys()],old=await FB.tlMark();(old&&old.L||[]).forEach(k=>{if(!T.has(k))T.set(k,new Set())});
  let bad=0;for(const[k,S]of T){const[j,t]=k.split("|");try{const X=await FB.vxGet(j,t)||[],ch=[];
    S.forEach(v=>{if(!X.some(x=>x.t&&norm(x.vil)===v)){const e=X.find(x=>norm(x.vil)===v);ch.push({id:e&&e.id,vil:v,t:1})}});
    X.forEach(x=>{if(x.t&&!S.has(norm(x.vil)))ch.push({id:x.id,vil:x.vil,t:0})});
    if(ch.length)await FB.tlSet(j,t,ch)}catch(e){bad++;console.warn("tlSync",k,e&&e.code)}}
  if(!bad)await FB.tlDone(now)}catch(e){console.warn("tlSync",e&&e.code)}const re=tlBusy===2;tlBusy=0;if(re)tlSync(all)}
function fbWOpts(){if(!FBU||FBU.kind!=="staff"||["admin","master"].includes(FBU.role))return null;const t=sess.talathi?myTS():null;
 return t&&!tPend()?{ji:FB.ok.ji,ta:FB.ok.ta,vils:t.vils.slice(),okv:FB.ok.vils||[]}:{ji:"",ta:"",vils:[]}}
/* ===== तलाठी मंजुरी : मास्टरने मंजूर करेपर्यंत अर्ज दिसत नाहीत (सर्व्हरचे नियमही हेच तपासतात) ===== */
function tPend(){if(typeof FBU==="undefined"||!FBU||FBU.kind!=="staff"||["admin","master"].includes(FBU.role))return false;const t=myTS(),o=window.FB&&FB.ok;
 return !t||!o||norm(o.ji)!==norm(t.ji)||norm(o.ta)!==norm(t.ta)}
function tPendHTML(){const c=myTS(),j=window.FB&&FB.rj,z=window._tpz=(window._tpz||0)+1;
 if(j&&j.k==="x")return `<div class="card" style="border:2px solid #dc2626;margin:10px 0"><h3 style="margin:0 0 6px;color:#b91c1c">✖ आपली नोंदणी रद्द केली आहे</h3>${j.w?`<p style="margin:0 0 8px"><b>कारण :</b> ${esc(j.w)}</p>`:""}<p style="margin:0">चौकशीसाठी संपर्क : <a href="tel:+918600202237"><b>८६००२०२२३७</b></a></p><div class="err" data-tper></div></div>`;
 if(j&&j.k==="r")return `<div class="card" style="border:2px solid #f59e0b;margin:10px 0"><h3 style="margin:0 0 6px;color:#92400e">↩ नोंदणी दुरुस्तीसाठी माघारी आली आहे</h3><p style="margin:0 0 8px"><b>कारण :</b> ${esc(j.w||"")}</p>
 <label for="tpNm${z}">पूर्ण नाव</label><input id="tpNm${z}" data-tpn autocomplete="off" value="${esc(FB.nm||"")}"><label for="tpSv${z}">सेवार्थ ID</label><input id="tpSv${z}" data-tps autocomplete="off" autocapitalize="characters" maxlength="24" value="${esc(noDemo(FB.sv))}">${c?`<p style="margin:8px 0"><b>सजा : ${esc(c.saja)}</b> (ता. ${esc(c.ta)}, जि. ${esc(c.ji)})<br><small>गावे : ${c.vils.map(esc).join(", ")}</small></p>`:""}
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn o" data-tped>सजा / गावे बदला</button><button type="button" class="btn g" data-tpre>✓ दुरुस्त केले, पुन्हा पाठवा</button></div><div class="err" data-tper></div></div>`;
 if(tsNoNm()||tsNoSv())return `<div class="card" style="border:2px solid #d97706;margin:10px 0"><h3 style="margin:0 0 6px;color:#92400e">⚠️ माहिती पूर्ण करा</h3><p style="margin:0 0 8px">आपली नोंदणी अपूर्ण आहे. राहिलेली माहिती भरल्यावरच मंजुरी मिळेल.</p>
 <label for="tpNm${z}">पूर्ण नाव</label><input id="tpNm${z}" data-tpn autocomplete="off" value="${esc(FB.nm||"")}"><label for="tpSv${z}">सेवार्थ ID</label><input id="tpSv${z}" data-tps autocomplete="off" autocapitalize="characters" maxlength="24" value="${esc(noDemo(FB.sv))}">
 <button type="button" class="btn g" data-tpfl style="width:100%;margin-top:8px">माहिती जतन करा</button><div class="err" data-tper></div></div>`;
 return `<div class="card" style="border:2px solid #d97706;margin:10px 0"><h3 style="margin:0 0 6px">✅ नोंदणी झाली. मंजुरी बाकी आहे</h3>
 <p style="margin:0 0 8px;padding:7px 10px;border-radius:9px;background:#fff3c4;color:#5b4a13;font-weight:700;font-size:17px">🔄 रिफ्रेश करा. मंजुरी मिळाली नसेल तर ५ मिनिटांनी पुन्हा रिफ्रेश करा.</p>
 <p style="margin:0 0 8px">शेतकऱ्यांची माहिती सुरक्षित राहावी म्हणून प्रत्येक तलाठी खाते आधी तपासले जाते. मंजुरी मिळाल्यावर आपल्या तालुक्यातील अर्ज येथे दिसतील.</p>
 ${c?`<p style="margin:0 0 8px"><b>सजा : ${esc(c.saja)}</b> (ता. ${esc(c.ta)}, जि. ${esc(c.ji)})</p>`:""}
 <p style="margin:0 0 10px">मंजुरीसाठी कळवा : <a href="tel:+918600202237"><b>८६००२०२२३७</b></a></p>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn g" data-tpck>🔄 रिफ्रेश करा</button><button type="button" class="btn o" data-tped>सजा / गावे बदला</button></div><div class="err" data-tper></div></div>`}
function tPendBind(b){const k=b.querySelector("[data-tpck]"),e=b.querySelector("[data-tped]"),E=b.querySelector("[data-tper]"),R=b.querySelector("[data-tpre]"),N=b.querySelector("[data-tpn]");
 if(N&&window.mrIME){mrIME(N);mrPick(N)}revBind(b.querySelector("[data-tps]"));
 if(R)R.onclick=async()=>{if(!okNm(N.value))return E.textContent="पूर्ण नाव लिहा.";const v=revN(b.querySelector("[data-tps]").value);if(!okRev(v))return E.textContent=REVE;R.disabled=true;E.textContent="";try{if(v!==FB.sv){mtkSet(FBU.mob,{sid:v});await FB.svSave(v)}if(window.mrInto)await mrInto(N);await FB.staffRe(norm(N.value));fbRefresh(true)}catch(x){R.disabled=false;E.textContent=fbErr(x&&x.code||"net")}};
 {const F=b.querySelector("[data-tpfl]");if(F)F.onclick=async()=>{const v=revN(b.querySelector("[data-tps]").value),L=misL([["पूर्ण नाव",!okNm(N.value)],["योग्य सेवार्थ ID",!okRev(v)]]);if(L.length)return E.textContent=`माहिती अपूर्ण आहे. हे पूर्ण करा : ${L.join(", ")}.`;
  F.disabled=true;E.textContent="";try{if(window.mrInto)await mrInto(N);const n=norm(N.value);await FB.staffNm(FBU.uid,n);FB.nm=n;mtkSet(FBU.mob,{sid:v});await FB.svSave(v);window._dirty=0;fbRefresh(true)}catch(x){F.disabled=false;E.textContent=fbErr(x&&x.code||"net")}}}
 if(k)k.onclick=async()=>{k.disabled=true;E.textContent="";try{await FB.okGet();if(!tPend()){fbWatch();fbRefresh(true);return}if(FB.rj&&["r","x"].includes(FB.rj.k)){fbRefresh(true);return}E.textContent="अजून मंजुरी मिळालेली नाही. ५ मिनिटांनी पुन्हा रिफ्रेश करा."}catch(x){E.textContent=fbErr(x&&x.code||"net")}k.disabled=false};
 if(e)e.onclick=()=>{role="talathi";view={k:"tsEdit"};tsDraft=null;if(location.hash==="#income")render();else location.hash="income"}}
/* मंजुरी बाकी : पान उघडे असेल तर दर ५ मिनिटांनी आपोआप तपासणे ; मंजुरी मिळताच पान बदलते */
setInterval(async()=>{if(document.hidden||!tPend()||!navigator.onLine||window._dirty||view)return;try{await FB.okGet();if(!tPend()){fbWatch();fbRefresh(true)}}catch(e){}},300000);
function fbInVils(o,v){if(!o)return true;v=norm(v);if(!v)return false;if(o.vils.some(x=>norm(x)===v))return true;
 const k=MATCH.devSkel(v);return o.vils.some(x=>MATCH.sim(MATCH.devSkel(norm(x)),k)>=0.85)}
function fbWatch(){if(fbUnsub){try{fbUnsub()}catch(e){}fbUnsub=null}apps.splice(0);if(!FBU)return;if(tPend())return;const o=fbWOpts();
 fbUnsub=FB.watchApps(list=>{
   apps.splice(0,apps.length,...list.filter(x=>fbInVils(o,x.data.v)).map(x=>{SYNC[x.id]=canon(x.data);return{...x.data,_id:x.id}}).sort((a,b)=>String(a.ay||"").localeCompare(String(b.ay||""))||(+a.an||0)-(+b.an||0)));
   if(view&&view.a&&view.a._id){const n=apps.find(y=>y._id===view.a._id);if(n&&!(view.k==="see"&&view.a.saja&&!n.saja))view.a=n}
   fbRefresh(false);try{purgeOld()}catch(x){}},e=>{console.error(e);fbToast("अर्जांची यादी सर्व्हरवरून आली नाही: "+fbErr(e&&e.code||"net"))},o)}
window.fbRewatch=()=>{if(FBU&&FBU.kind==="staff")fbWatch()};
window._dirty=0;box.addEventListener("input",()=>window._dirty=1);
function fbRefresh(force){try{ctN.run()}catch(e){console.warn("ctN",e)}if(location.hash==="#chat"&&window.ctRender)ctRender();if(/^#(suvidha|sahitya|bhakti)$/.test(location.hash))svOpen();const pg=(location.hash||"#home").slice(1),call=f=>{try{typeof window[f]==="function"&&window[f]()}catch(e){console.error(e)}};
 if(force||!window._dirty){/* "अर्ज माघारी पाठवला / डिलीट केला" अशी सूचना सर्व्हरचे उत्तर येताच पुसली जाऊ नये */const m0=force?null:document.getElementById("msg"),h0=m0&&!view?m0.innerHTML:"";render();if(h0){const m1=document.getElementById("msg");if(m1&&!view&&!m1.innerHTML)m1.innerHTML=h0}}else if(pg==="income"&&!document.getElementById("fbNew")){box.insertAdjacentHTML("afterbegin",`<div class="note noprint" id="fbNew" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">सर्व्हरवर नवीन माहिती आली आहे. <button type="button" class="btn o sm" id="fbNewB">यादी ताजी करा</button></div>`);document.getElementById("fbNewB").onclick=()=>render()}
 {const pm=document.getElementById("prM");if(force||!(window._hubBusy||(pm&&pm.value)))call("talHub")}call("mcRender");call("nvPaint");if(force){call("admRender");call("mstRender");call("pnTalBox")}}
/* तलाठी / ॲडमिनने केलेले बदल सर्व्हरवर */
function fbPush(){if(!FBU||FBU.kind!=="staff")return;apps.forEach(a=>{if(!a._id)return;const{_id,...dd}=a,c=canon(dd);if(SYNC[_id]===c)return;SYNC[_id]=c;
 FB.saveApp(_id,dd).catch(e=>{delete SYNC[_id];fbToast("बदल सर्व्हरवर जतन झाला नाही: "+fbErr(e&&e.code||"net"))})})}
/* पडताळणीच्या वेळी कागदपत्रे सर्व्हरवरून आणणे */
function bindDpdf(a){box.querySelectorAll("[data-dpdf]").forEach(b=>b.onclick=async()=>{const x=loadDocs(a.no)[+b.dataset.dpdf];if(!x||!x.pdf)return;
 try{const bin=atob(x.pdf),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);await saveFile(new Blob([u],{type:"application/pdf"}),`कागदपत्र_${fnNo(a.no)}_${+x.i+1}.pdf`)}catch(e){}})}
function fbLoadDocs(a){if(!fbOn()||!a||!a._id)return;const k=a.no,show=()=>{const el=document.getElementById("docsV");if(el&&view&&view.a&&view.a.no===k){el.innerHTML=docsView(k);bindDpdf(a)}};
 if(RDOCS[k]!==undefined){if(RDOCS[k])show();return}
 RDOCS[k]=null;const el=document.getElementById("docsV");if(el)el.innerHTML=`<p style="font-size:15px;color:var(--mute)">कागदपत्रे सर्व्हरवरून येत आहेत…</p>`;
 FB.getDocs(a._id).then(L=>{RDOCS[k]=L.map(x=>({i:x.i,jpg:x.img||"",pdf:x.pdf||"",...(x.m?{m:x.m}:{})}));show()})
  .catch(e=>{delete RDOCS[k];const el=document.getElementById("docsV");if(el)el.innerHTML=`<p class="err">कागदपत्रे सर्व्हरवरून आली नाहीत — ${esc(fbErr(e&&e.code||"net"))}</p>`})}
{const _ld=window.loadDocs;window.loadDocs=no=>RDOCS[no]||_ld(no)}
/* आधार कार्डच्या फोटोतून १२ अंकी आधार क्रमांक वाचणे (फोनमध्येच, Tesseract OCR) — पूर्ण क्रमांक कुठेही साठवला जात नाही */
window.aadhaarFind=t=>{const D=[[0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],[3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],[5,9,8,7,6,0,4,3,2,1],[6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],[9,8,7,6,5,4,3,2,1,0]],
  P=[[0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],[8,9,1,6,0,4,3,5,2,7],[9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],[2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]],
  ok=s=>{let c=0;[...s].reverse().forEach((x,i)=>c=D[c][P[i%8][+x]]);return c===0};
 const re=/(?<!\d)([2-9]\d{3})[ \t]?(\d{4})[ \t]?(\d{4})(?![ \t]?\d)/g;let m;t=String(t||"");while(m=re.exec(t)){const s=m[1]+m[2]+m[3];if(ok(s))return s}return null};
window.aadhaarRead=async imgs=>{try{if(!imgs.length)return null;
  if(!window.Tesseract)await new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js";s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  let w=null;const run=(async()=>{w=await Tesseract.createWorker("eng");await w.setParameters({tessedit_char_whitelist:"0123456789 "});
   for(const im of imgs){const r=await w.recognize(im),f=aadhaarFind(r.data&&r.data.text);if(f)return f}return null})();
  const res=await Promise.race([run,new Promise(ok=>setTimeout(()=>ok(null),45000))]);try{w&&w.terminate()}catch(e){}return res}catch(e){console.error(e);return null}};
try{window.buildApps&&buildApps()}catch(e){console.error(e)}
try{history.scrollRestoration="manual"}catch(e){}
/* पुढच्या भेटीत वेबसाईट जलद उघडण्यासाठी (फॉन्ट, Firebase, गावांची यादी मोबाईलमध्ये जतन) */
if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
/* ===== 🔔 नवीन अर्जाचे नोटिफिकेशन (ॲप बंद असतानाही) =====
   शेतकरी : अर्ज सादर झाल्यावर Cloudflare Worker ला अर्ज क्रमांक कळवला जातो — Worker त्या गावाच्या तलाठ्याला नोटिफिकेशन पाठवतो
   तलाठी : "🔔 नोटिफिकेशन चालू करा" बटण → परवानगी → फोनची नोंद आपल्या जिल्हा / तालुका / सजेतील गावांसह (push/{uid}) */
const PUSHW="https://red-lab-82a8.talathibhausaheb712.workers.dev";
function pushPing(id){try{fetch(PUSHW+"/new",{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({id}),keepalive:true}).catch(()=>{})}catch(e){}}
const pushCan=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window&&location.protocol==="https:";
const pushMst=()=>!!(FBU&&FBU.kind==="staff"&&FBU.role==="master");
function pushCtx(){if(FBU&&FBU.kind==="farmer")return{f:FBU.mob,ji:"",ta:"",vils:[]};if(!FBU||FBU.kind!=="staff"||(!sess.talathi&&!pushMst())||typeof myTS!=="function")return null;const t=myTS();if(tPend())return null;
 /* मास्टर : सजा नसली तरी घंटा — नवीन तलाठ्याच्या मंजुरीची सूचना येण्यासाठी */
 if(pushMst()&&!(t&&t.ji&&t.ta))return{ji:"",ta:"",vils:[]};
 return t&&t.ji&&t.ta?{ji:norm(t.ji),ta:norm(t.ta),vils:t.vils.map(norm).filter(Boolean)}:null}
let pushDone="",pushBusy=0;
async function pushReg(ask){const o=pushCtx();if(!o||!window.FB||!FB.pushToken)return{err:"ctx"};
 if(!pushCan())return{err:"nosup"};
 if(Notification.permission==="denied")return{err:"denied"};
 if(Notification.permission!=="granted"){if(!ask)return{err:"ask"};const p=await Notification.requestPermission();if(p!=="granted")return{err:p==="denied"?"denied":"ask"}}
 const reg=await navigator.serviceWorker.register("sw.js");await navigator.serviceWorker.ready;
 const tok=await FB.pushToken(reg);if(!tok)return{err:"nosup"};window.pushTok=tok;
 const key=tok+"|"+JSON.stringify(o);if(key!==pushDone){await FB.pushSave(o,tok);pushDone=key}try{localStorage.setItem("tb-push-ok",JSON.stringify(o))}catch(e){}return{ok:1}}
let BADGE=0,pushBoot=0;
/* शेतकरी : दाखला तयार झाल्यावर या मोबाईलवर सूचना (fpush/<मोबाईल>) */
const pushFar=()=>!!(FBU&&FBU.kind==="farmer");
const fpCard=()=>pushFar()&&pushCan()?`<div data-fp style="margin:0 0 14px">${fpIn()}</div>`:"";
const fpIn=()=>Notification.permission==="granted"&&pushSt.s==="ok"?`<div class="ok" style="margin:0;font-size:16px">🔔 दाखला तयार झाल्यावर या मोबाईलवर सूचना येईल.</div>`:`<button type="button" class="btn y" data-fpb style="width:100%;min-height:50px;font-size:18px">🔔 दाखला तयार झाल्यावर मला कळवा</button>`;
const fpPaint=()=>document.querySelectorAll("[data-fp]").forEach(x=>{const h=fpIn(),k=h.includes("data-fpb")?"b":"o";if(x.dataset.fp!==k){x.dataset.fp=k;x.innerHTML=h}});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-fpb]");if(b)pushClick()});
window.tbSeenCert=()=>{if(BADGE>0&&pushFar())badgeSeen(x=>/^cert-/.test(x.g))};window.tbFpCard=fpCard;
/* घंटेवरील नंबर : sw.js नोटिफिकेशन आले की मोजतो; इथे वाचून दाखवणे / शून्य करणे */
function badgeRead(){try{caches.open("tb-badge").then(c=>c.match("/__badge")).then(r=>r?r.text():"0").then(t=>{const n=+t||0;if(n!==BADGE){BADGE=n;pushUI()}}).catch(()=>{})}catch(e){}}
function badgeClear(){BADGE=0;try{caches.open("tb-badge").then(c=>c.put("/__badge",new Response("0"))).catch(()=>{})}catch(e){}
 try{navigator.clearAppBadge&&navigator.clearAppBadge().catch(()=>{})}catch(e){}
 try{navigator.serviceWorker&&navigator.serviceWorker.controller&&navigator.serviceWorker.controller.postMessage({tb:"badge0"})}catch(e){}pushUI()}
try{navigator.serviceWorker&&navigator.serviceWorker.addEventListener("message",e=>{if(e.data&&e.data.tb==="badge"){BADGE=+e.data.n||0;pushUI()}else if(e.data&&e.data.tb==="push"&&/^staff-/.test(e.data.tag||"")&&window.apFresh)apFresh(1)})}catch(e){}
addEventListener("focus",badgeRead);document.addEventListener("visibilitychange",()=>{if(!document.hidden)badgeRead()});
/* ===== 🔔 सूचनांची यादी : कोणती सूचना, कधी आली, आत्ताची स्थिती. दाबल्यावर संबंधित पान उघडते ===== */
const nlGet=()=>caches.open("tb-badge").then(c=>c.match("/__list")).then(r=>r?r.json():[]).then(L=>Array.isArray(L)?L:[]).catch(()=>[]);
const nlPut=L=>caches.open("tb-badge").then(c=>c.put("/__list",new Response(JSON.stringify(L.slice(0,30))))).catch(()=>{});
/* पाहिलेल्या सूचना आकड्यातून कमी करणे. leg = तपशील नसलेल्या जुन्या सूचनाही */
/* एकाच वेळी नवीन सूचना येत असेल तर यादी / आकडा चुकू नये म्हणून कुलूप */
const nlLock=f=>navigator.locks?navigator.locks.request("tb-badge",f):f();
const badgeSeen=(f,leg)=>nlLock(()=>badgeSeen1(f,leg)).catch(()=>{});
async function badgeSeen1(f,leg){try{BADGE=await caches.open("tb-badge").then(c=>c.match("/__badge")).then(r=>r?r.text():"0").then(t=>+t||0);const L=await nlGet(),U=L.filter(x=>!x.r),old=leg?0:Math.max(0,BADGE-U.length);U.forEach(x=>{if(f(x))x.r=1});await nlPut(L);
  const n=U.filter(x=>!x.r).length+old;if(n>=BADGE)return pushUI();if(!n)return badgeClear();BADGE=n;await caches.open("tb-badge").then(c=>c.put("/__badge",new Response(String(n))));try{navigator.setAppBadge&&navigator.setAppBadge(n).catch(()=>{})}catch(e){}pushUI()}catch(e){console.warn("badge",e)}}
window.tbSeenStaff=()=>{if(BADGE>0)badgeSeen(x=>/^staff-/.test(x.g))};
const ntWhen=t=>{const d=new Date(t),n=new Date(),y=new Date(n-864e5),h=d.getHours(),D=d.toDateString();return `${D===n.toDateString()?"आज":D===y.toDateString()?"काल":mr(d.getDate())+"/"+mr(d.getMonth()+1)} ${h<12?"सकाळी":h<16?"दुपारी":h<20?"सायंकाळी":"रात्री"} ${mr(h%12||12)}:${mr(String(d.getMinutes()).padStart(2,"0"))}`};
async function ntOpen(){let L=await nlGet();
 /* फोनच्या वरच्या पट्टीत अजून असलेल्या जुन्या सूचना (तपशील जतन होण्यापूर्वीच्या) */
 try{const reg=await navigator.serviceWorker.getRegistration(),N=reg?await reg.getNotifications():[];let ch=0;N.forEach(x=>{if(/^tb-/.test(x.tag||"")||L.some(y=>y.t===x.title&&y.b===x.body))return;L.push({t:x.title,b:x.body||"",u:x.data&&x.data.url||"/#income",g:x.tag||"",at:x.timestamp||Date.now()});ch=1});if(ch){L.sort((a,b)=>b.at-a.at);await nlPut(L)}N.forEach(x=>x.close())}catch(e){}
 const lost=Math.max(0,BADGE-L.filter(x=>!x.r).length);let S=null;
 let o=document.getElementById("ntP");if(o)o.remove();o=document.createElement("div");o.id="ntP";o.setAttribute("role","dialog");o.setAttribute("aria-label","सूचना");o.style.cssText="position:fixed;inset:0;z-index:998;background:rgba(20,10,40,.55);display:flex;align-items:flex-start;justify-content:center;padding:64px 12px 12px";document.body.appendChild(o);
 const shut=()=>o.remove(),pill=x=>{const m=/^staff-(.+)$/.exec(x.g),s=m&&S?S(m[1]):"";return s==="ok"?`<br><b style="color:#15803d;font-size:14px">✅ मंजुरी दिली आहे</b>`:s==="wait"?`<br><b style="color:#b45309;font-size:14px">⏳ मंजुरी बाकी</b>`:""};
 const paint=()=>{o.innerHTML=`<div style="background:#fff;border-radius:16px;width:100%;max-width:520px;max-height:80vh;display:flex;flex-direction:column;overflow:hidden"><div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid var(--line)"><b style="font-size:19px">🔔 सूचना</b><button type="button" class="btn o sm" data-ntc aria-label="बंद करा">✕</button></div>
  <div style="overflow:auto;padding:0 14px">${L.map((x,i)=>`<button type="button" data-nt="${i}" style="display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;padding:10px 0;font:inherit;color:var(--ink);cursor:pointer"><b>${x.r?"":`<span style="color:#dc2626">● </span>`}${esc(x.t)}</b><br><span style="font-size:15px">${esc(x.b)}</span>${pill(x)}<br><small style="color:var(--mute)">${ntWhen(x.at)}</small></button>`).join("")}
  ${lost?`<p style="font-size:15px;color:var(--mute);margin:10px 0">${mr(lost)} जुन्या सूचनांचा तपशील जतन झालेला नव्हता. यापुढील प्रत्येक सूचना येथे दिसेल.</p>`:L.length?"":`<p style="color:var(--mute);margin:14px 0">नवीन सूचना नाही.</p>`}</div>
  <div style="display:flex;gap:8px;padding:10px 14px;border-top:1px solid var(--line)"><button type="button" class="btn o sm" data-ntt>चाचणी सूचना पाठवा</button>${L.length?`<button type="button" class="btn o sm" data-ntd>यादी साफ करा</button>`:""}</div></div>`;
  o.querySelector("[data-ntc]").onclick=shut;o.querySelector("[data-ntt]").onclick=()=>{shut();pushClick(1)};
  const d=o.querySelector("[data-ntd]");if(d)d.onclick=async()=>{await nlPut([]);shut()};
  o.querySelectorAll("[data-nt]").forEach(b=>b.onclick=()=>{const u=L[+b.dataset.nt].u,h=u.includes("#")?u.slice(u.indexOf("#")):"#home";shut();
   if(h==="#master"){window._apOpen=true;const f=document.getElementById("apF");if(location.hash===h&&f){f.open=true;f.scrollIntoView({block:"start"});window.apFresh&&apFresh(1);return}}
   if(h==="#income"){role="talathi";tmode="reg";view=null;window._appFoldOpen=true;if(location.hash===h)return render()}
   location.hash=h})};
 o.onclick=e=>{if(e.target===o)shut()};paint();const SV=L.map(x=>x.r);badgeSeen(()=>1,1);L.forEach((x,i)=>x.r=SV[i]);
 if(pushMst()&&L.some(x=>/^staff-/.test(x.g))&&window.apStat)try{S=await apStat();if(o.isConnected)paint()}catch(e){console.warn("apStat",e)}}
let pushSt={s:"",e:""};
function pushUI(){let b=document.getElementById("pushBtn");const o=pushCtx();fpPaint();
 const can=!!o&&pushCan(),perm=can?Notification.permission:"nosup";
 /* वेग : आधी नोंदणी झालेली असेल तर घंटा लगेच हिरवी; खात्री मागून शांतपणे */
 if(can&&perm==="granted"&&!pushBoot){pushBoot=1;let prev="";try{prev=localStorage.getItem("tb-push-ok")||""}catch(e){}
  if(prev===JSON.stringify(o)){pushSt={s:"ok",e:""};pushBusy=1;pushReg(false).then(r=>{if(!(r&&r.ok))pushSt={s:"err",e:r&&r.err||"?"}}).catch(e=>{pushSt={s:"err",e:e&&(e.code||e.message)||"net"}}).finally(()=>{pushBusy=0;pushUI()})}}
 if(can&&perm==="granted"&&!pushBusy&&pushSt.s!=="ok"&&pushSt.s!=="err"){pushBusy=1;pushSt={s:"wait",e:""};
  pushReg(false).then(r=>{pushSt=r&&r.ok?{s:"ok",e:""}:{s:"err",e:r&&r.err||"?"}}).catch(e=>{console.error(e);pushSt={s:"err",e:e&&(e.code||e.message)||"net"}}).finally(()=>{pushBusy=0;pushUI()})}
 if(can&&perm==="granted"&&pushSt.s==="ok"&&pushDone&&!pushDone.endsWith("|"+JSON.stringify(o)))pushSt={s:"",e:""};
 if(!b){b=document.createElement("button");b.id="pushBtn";b.type="button";b.onclick=()=>pushCtx()?pushClick():ntGuest()}
 /* 🔔 घंटी : वरच्या पट्टीत, "तलाठी भाऊसाहेब" नावाच्या शेजारी — पिवळी पार्श्वभूमी, निळी-जांभळी-गुलाबी घंटा.
    स्थिती लहान ठिपक्याने — हिरवा = चालू, लाल = बंद / अडचण, राखाडी = नोंदणी होत आहे, ठिपका नाही = चालू करा */
 {const logo=document.querySelector("header .logo");if(logo&&b.previousElementSibling!==logo)logo.after(b);else if(!logo&&!b.isConnected)document.body.appendChild(b)}
 const st=(dot,off,lbl)=>{b.style.cssText="position:relative;flex:none;width:40px;height:40px;padding:0;margin:0 auto 0 -8px;border:2px solid #fff;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#ffd166;box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer";
  const BG=o?BADGE:0;if(BG>0)lbl+=" — नवीन "+BG;const want=dot+"|"+off+"|"+BG;
  if(b.dataset.k!==want){b.dataset.k=want;
   b.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="tbBellG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1565c0"/><stop offset=".5" stop-color="#8B2990"/><stop offset="1" stop-color="#c2185b"/></linearGradient></defs><path d="M12 2.5a1.6 1.6 0 0 1 1.6 1.6v.6A6.2 6.2 0 0 1 18.2 10.8v3.6l1.7 2.6a.9.9 0 0 1-.75 1.4H4.85a.9.9 0 0 1-.75-1.4l1.7-2.6v-3.6A6.2 6.2 0 0 1 10.4 4.7v-.6A1.6 1.6 0 0 1 12 2.5z" fill="url(#tbBellG)"/><path d="M9.6 19.6a2.4 2.4 0 0 0 4.8 0z" fill="url(#tbBellG)"/>${off?'<path d="M4 3.5l16 17" stroke="#b91c1c" stroke-width="2.4" stroke-linecap="round"/>':""}</svg>`
    +(dot?`<span style="position:absolute;right:-2px;bottom:-2px;width:12px;height:12px;border-radius:50%;background:${dot};border:2px solid #fff"></span>`:"")
    +(BG>0?`<span style="position:absolute;top:-8px;right:-9px;min-width:22px;height:22px;padding:0 5px;border-radius:11px;background:#dc2626;color:#fff;font:800 13px/18px sans-serif;border:2px solid #fff;box-sizing:border-box;text-align:center">${BG>99?"९९+":mr(BG)}</span>`:"")}
  b.title=lbl;b.setAttribute("aria-label",lbl)};
 if(!o)st("",0,"सूचना");
 else if(perm==="granted"){if(pushSt.s==="ok")st("#16a34a",0,"नोटिफिकेशन चालू आहे");else if(pushSt.s==="err")st("#dc2626",0,"नोटिफिकेशन नोंदणी झाली नाही — दाबा");else st("#9ca3af",0,"नोटिफिकेशन नोंदणी होत आहे")}
 else if(perm==="denied")st("#dc2626",1,"नोटिफिकेशन बंद आहेत — दाबा");
 else st("",0,pushFar()?"दाखला तयार झाल्याचे नोटिफिकेशन चालू करा":pushMst()?"मंजुरीच्या विनंतीचे नोटिफिकेशन चालू करा":"नवीन अर्जाचे नोटिफिकेशन चालू करा")}
/* 🔔 लॉगिन नसताना / नोंदणी अपूर्ण असताना घंटी दाबली तर : कोठे लॉग इन करायचे ते */
function ntGuest(){const old=document.getElementById("ntP");if(old)old.remove();const sf=!!(FBU&&FBU.kind==="staff"&&sess.talathi),wait=!window.FB&&!window.FB_FAIL;
 const o=document.createElement("div");o.id="ntP";o.setAttribute("role","dialog");o.setAttribute("aria-label","सूचना");o.style.cssText="position:fixed;inset:0;z-index:998;background:rgba(20,10,40,.55);display:flex;align-items:flex-start;justify-content:center;padding:64px 12px 12px";
 const B=(u,t)=>`<a class="btn y" href="${u}" data-ntg style="display:flex;justify-content:center;width:100%;min-height:50px;margin:10px 0 0;font-size:18px">${t}</a>`;
 o.innerHTML=`<div style="background:#fff;border-radius:16px;width:100%;max-width:520px;overflow:hidden"><div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid var(--line)"><b style="font-size:19px">🔔 सूचना</b><button type="button" class="btn o sm" data-ntc aria-label="बंद करा">✕</button></div><div style="padding:12px 14px 16px"><p style="margin:0;font-size:17px">${wait?"लॉगिन तपासत आहे. थोड्या वेळाने घंटी पुन्हा दाबा.":sf?"नोंदणीची माहिती पूर्ण होऊन मंजुरी मिळाल्यावर सूचना सुरू होतील.":"सूचना पाहण्यासाठी लॉग इन करा."}</p>${wait?"":sf?B("#login","माझी नोंदणी पहा →"):B("#mycerts","शेतकरी लॉग इन →")+B("#login","तलाठी, मंडळ लॉग इन →")}</div></div>`;
 o.onclick=e=>{if(e.target===o||e.target.closest("[data-ntc],[data-ntg]"))o.remove()};document.body.appendChild(o)}
async function pushClick(tst){const b=document.getElementById("pushBtn");const ios=/iPhone|iPad|iPod/.test(navigator.userAgent),inst=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
 if(!pushCan()){alert(ios&&!inst?"iPhone वर नोटिफिकेशनसाठी : आधी Safari मध्ये Share ⬆️ → \"Add to Home Screen\" करा, मग होम स्क्रीनवरील तलाठी भाऊसाहेब ॲप उघडून हे बटण दाबा. (iOS 16.4 किंवा नवीन लागते)":"या ब्राउझरमध्ये नोटिफिकेशन चालत नाहीत. Android वर Chrome मधून वेबसाईट उघडा.");return}
 if(Notification.permission==="denied"){alert("नोटिफिकेशन बंद (Block) केलेले आहेत.\nचालू करण्यासाठी : Chrome मध्ये पत्त्याजवळील 🔒/⚙️ चिन्ह → Permissions / Notifications → Allow.\nॲप म्हणून इंस्टॉल असल्यास : फोन Settings → Apps → तलाठी भाऊसाहेब → Notifications → चालू करा.");return}
 if(!tst&&(pushSt.s==="ok"||BADGE>0))return ntOpen();
 if(pushSt.s==="ok"){if(confirm("✅ या फोनवर नोटिफिकेशन चालू आहे."+(pushFar()?"\nदाखला तयार झाल्यावर सूचना येईल.":pushMst()?"\n🛡️ नवीन तलाठ्याने मंजुरी मागितली की सूचना येईल.":"")+((pushCtx()||{vils:[]}).vils.length?"\nगावे : "+pushCtx().vils.join(", ")+"\nया गावांचा नवीन अर्ज आला की ॲप बंद असतानाही सूचना येईल.":"")+"\n\nचाचणी नोटिफिकेशन पाठवून पाहायचे का? (OK दाबा)")){
   try{pushDone="";await pushReg(false)}catch(e){}
   try{const reg=await navigator.serviceWorker.ready,L=[],ok=x=>x?"✅":"❌",tail=t=>t?"…"+t.slice(-8):"नाही";
    fbToast&&fbToast("⏳ तपासणी चालू आहे — ३० सेकंद ॲप उघडे ठेवा, बंद करू नका…");
    /* १) फोन स्वतः नोटिफिकेशन दाखवू शकतो का */
    let shown=true;try{await reg.showNotification("🔔 चाचणी नोटिफिकेशन",{body:"हे दिसले तर या फोनवर नोटिफिकेशन दिसतात ✅",icon:"icon-192.png",badge:"badge-96.png",tag:"tb-test",renotify:true,vibrate:[200,100,200]})}catch(x){shown=false}
    /* फोनने सूचना नाकारली तर Chrome परवानगी लगेच काढून घेते व नोंदणीही रद्द होते (ॲपमधील सूचनांचा "General" प्रकार किंवा ॲपच्या सूचना बंद असल्यास) */
    for(let k=0;k<8&&Notification.permission==="granted";k++)await new Promise(r=>setTimeout(r,300));
    if(Notification.permission!=="granted"){try{localStorage.removeItem("tb-push-ok");await FB.pushDrop(window.pushTok)}catch(x){}window.pushTok="";pushDone="";pushSt={s:"",e:""};pushUI();
     const ap=/[?&]src=twa/.test(location.search)||(()=>{try{return sessionStorage.getItem("tbApp")==="1"}catch(x){return false}})();
     return alert("❌ फोनने सूचना अडवली, त्यामुळे परवानगी रद्द झाली.\n\nहे करा :\n१) होम स्क्रीनवरील तलाठी भाऊसाहेब चिन्ह दाबून धरा → App info → Notifications\n२) \"Allow notifications\" चालू करा\n३) त्याच पानावर खाली \"General\" / \"सामान्य\" नावाचा प्रकार असेल तर तोही चालू करा\n४) ॲप पूर्ण बंद करून उघडा व घंटा दाबा\n\n(उघडले : "+(ap?"Android ॲप":matchMedia("(display-mode: standalone)").matches?"Chrome मधून बसवलेले ॲप":"Chrome")+")\n(या संदेशाचा फोटो पाठवा)")}
    L.push(ok(Notification.permission==="granted")+" परवानगी : "+Notification.permission);
    L.push(ok(shown)+" फोनमधील चाचणी नोटिफिकेशन दाखवले (वरच्या पट्टीत \"🔔 चाचणी नोटिफिकेशन\" दिसले का ते पाहा)");
    /* २) नोटिफिकेशन दाखवणारा भाग (sw.js) नवीन आहे का */
    const swv=await new Promise(r=>{try{const ch=new MessageChannel();ch.port1.onmessage=e=>r(e.data&&e.data.v||"?");(navigator.serviceWorker.controller||reg.active).postMessage({tb:"ver"},[ch.port2])}catch(x){r("उत्तर नाही")}setTimeout(()=>r("जुनी आवृत्ती"),3000)});
    L.push(ok(swv==="sw-8")+" नोटिफिकेशनचा भाग (sw.js) : "+swv+(swv==="sw-8"?"":" → ॲप पूर्ण बंद करून पुन्हा उघडा"));
    /* ३) या फोनची नोंद सर्व्हरवर आहे का */
    const sub=await reg.pushManager.getSubscription().catch(()=>null);
    L.push(ok(!!sub)+" फोनची नोंदणी (subscription) : "+(sub?new URL(sub.endpoint).host:"नाही"));
    let saved=null;try{const p=FB.pushGet?await FB.pushGet():null;saved=!!(p&&Array.isArray(p.tokens)&&window.pushTok&&p.tokens.includes(window.pushTok));
     L.push(ok(saved)+" सर्व्हरवर या फोनची चावी ("+tail(window.pushTok)+") : "+(saved?"जतन आहे":"नाही")+(p&&p.tokens?" — एकूण नोंदी "+p.tokens.length:""))}catch(x){L.push("❌ सर्व्हरवरील नोंद वाचता आली नाही : "+(x&&(x.code||x.message)))}
    /* ४) Google मार्गे याच फोनला संदेश — आणि तो खरोखर पोहोचतो का */
    let got=false;const lis=e=>{if(e.data&&e.data.tb==="push"&&e.data.tag==="tb-ping")got=true};navigator.serviceWorker.addEventListener("message",lis);
    let gok=false,gerr="";
    if(window.pushTok){try{const r=await fetch(PUSHW+"/ping",{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({token:window.pushTok})});const j=await r.json();gok=!!j.ok;gerr=j.err||""}catch(x){gerr=x&&x.message||"net"}}else gerr="फोनची चावी नाही";
    L.push(ok(gok)+" Google ने संदेश स्वीकारला"+(gok?"":" : "+gerr));
    if(gok){for(let k=0;k<25&&!got;k++)await new Promise(r=>setTimeout(r,1000))}
    navigator.serviceWorker.removeEventListener("message",lis);
    L.push(ok(got)+" Google चा संदेश या फोनपर्यंत पोहोचला"+(got?" (\"🛰️ सर्व्हर चाचणी\" दिसले पाहिजे)":" — २५ सेकंदांत आला नाही"));
    const why=!shown||Notification.permission!=="granted"?"➡ फोन नोटिफिकेशन दाखवत नाही : Settings → Apps → Chrome / तलाठी भाऊसाहेब → Notifications चालू करा.":
     swv!=="sw-8"?"➡ फोनवर जुनी आवृत्ती आहे : ॲप पूर्ण बंद करून दोनदा उघडा, मग पुन्हा चाचणी करा.":
     saved===false?"➡ या फोनची चावी सर्व्हरवर नव्हती — आत्ता जतन केली. पुन्हा चाचणी करा.":
     !gok?"➡ Google ने संदेश नाकारला — हा फोटो पाठवा.":
     !got?"➡ Google ने पाठवले, पण फोनला मिळाले नाही : फोन Google चे संदेश घेऊ देत नाही (Chrome ची बॅटरी / डेटा मर्यादा, Google Play services).":
     "➡ सर्व ठीक ✅ — ॲप उघडे असताना नोटिफिकेशन येतात. ॲप बंद असताना येत नसतील तर फक्त फोनची बॅटरी-सेटिंग (Chrome : Allow background activity / Auto launch) बाकी.";
    alert("🔎 नोटिफिकेशन तपासणी\n\n"+L.join("\n")+"\n\n"+why+"\n\n(या संदेशाचा फोटो पाठवा)")}
   catch(e){alert("चाचणी नोटिफिकेशन दाखवता आले नाही : "+(e&&e.message||e))}}
  return}
 if(pushSt.s==="err"&&pushSt.e&&!pushFar())alert("मागील प्रयत्नातील अडचण : "+pushSt.e+"\nआता पुन्हा प्रयत्न करत आहे.");
 if(!b)return;b.disabled=true;b.textContent="⏳";b.dataset.k="";
 try{const r=await pushReg(true);pushSt=r.ok?{s:"ok",e:""}:{s:r.err==="ask"?"":"err",e:r.err};
  if(r.ok)fbToast&&fbToast(pushFar()?"✅ दाखला तयार झाल्यावर या मोबाईलवर सूचना येईल.":pushMst()?"✅ नोटिफिकेशन चालू झाले — नवीन तलाठ्याने मंजुरी मागितली की या फोनवर सूचना येईल.":"✅ नोटिफिकेशन चालू झाले — आपल्या सजेत नवीन अर्ज आला की या फोनवर सूचना येईल.");
  else if(r.err==="ctx")alert("आधी आपली सजा व गावे निवडा (तलाठी माहिती), मग पुन्हा हे बटण दाबा.")}
 catch(e){console.error(e);pushSt={s:"err",e:e&&(e.code||e.message)||"net"};alert(pushFar()&&pushSt.e==="permission-denied"?"सूचनांची सोय अजून सुरू झालेली नाही. दाखला “माझे दाखले” मध्ये नेहमीप्रमाणे मिळेल.":"नोटिफिकेशन चालू झाले नाही : "+pushSt.e)}
 b.disabled=false;pushUI()}
setInterval(pushUI,1000);setInterval(badgeRead,5000);badgeRead();addEventListener("hashchange",()=>setTimeout(pushUI,300));
/* ===== WhatsApp वरील सुविधा : माहितीपत्रक थेट WhatsApp वर ; तलाठी पुस्तके : Google Drive फोल्डर ===== */
{const C={};document.querySelectorAll("[data-svf]").forEach(b=>b.onclick=async()=>{const u=b.dataset.svf,n=b.dataset.svn,t=b.textContent,E=b.closest(".svR").querySelector(".err");b.disabled=true;E.textContent="";
  try{if(!C[u]){b.textContent="तयार होत आहे…";const r=await fetch(u);if(!r.ok)throw r.status;C[u]=new File([await r.blob()],n,{type:/pdf$/.test(u)?"application/pdf":"image/jpeg"})}
   const z=await waSend(C[u]);if(z==="again")E.textContent="तयार आहे. “WhatsApp वर पाठवा” पुन्हा एकदा दाबा.";else if(z==="no"){await saveFile(C[u],n);E.textContent="येथून थेट पाठवता येत नाही. फाईल डाउनलोड केली आहे, WhatsApp मध्ये 📎 ने जोडून पाठवा."}}
  catch(e){console.warn("sv",e);E.textContent="फाईल उघडली नाही. इंटरनेट तपासून पुन्हा दाबा."}
  b.disabled=false;b.textContent=t});
 /* 📚 तलाठी पुस्तके : PDF Google Drive वरच राहतात. येथे फक्त यादी (pustake.json), तीही फोल्डर उघडल्यावरच येते — म्हणून वेबसाईटच्या वेगावर व जागेवर भार नाही.
    pustake.json = {g:[[गटाचे नाव,[[पुस्तक, Drive ID, किल्ली?],...]],...]} */
 const k=document.getElementById("svBk"),K=k&&k.closest("details");let bk=0;
 const bkRow=b=>{const w=/^\d{18}$/.test(b[1])?"https://gr.maharashtra.gov.in/gr/"+b[1]+"/mr":/^https:/.test(b[1])?b[1]:"";if(w)return `<div class="svB"><b>${esc(b[0])}</b><a class="btn o sm" target="_blank" rel="noopener" href="${esc(w)}">पहा / डाउनलोड</a></div>`;const id=encodeURIComponent(b[1]),q=b[2]?"resourcekey="+encodeURIComponent(b[2]):"";return `<div class="svB"><b>${esc(b[0])}</b><a class="btn o sm" target="_blank" rel="noopener" href="https://drive.google.com/file/d/${id}/view${q?"?"+q:""}">पहा</a><a class="btn g sm" target="_blank" rel="noopener" href="https://drive.google.com/uc?export=download&id=${id}${q?"&"+q:""}">डाउनलोड</a></div>`};
 const bkLoad=async()=>{if(!K.open||bk)return;bk=1;k.innerHTML=`<p style="margin:8px 0 0;color:var(--mute)">⏳ यादी येत आहे…</p>`;
  try{const r=await fetch("pustake.json");if(!r.ok)throw r.status;const G=(await r.json()).g;
   k.innerHTML=G.map(([n,L],i)=>`<details class="svG" data-i="${i}"><summary>📁 ${esc(n)} (${mr(L.length)})</summary><div></div></details>`).join("");
   k.querySelectorAll(".svG").forEach(d=>d.ontoggle=()=>{const x=d.lastElementChild;if(d.open&&!x.firstChild)x.innerHTML=G[d.dataset.i][1].map(bkRow).join("")})}
  catch(e){console.warn("bk",e);bk=0;k.innerHTML=`<p class="err" style="margin:8px 0">यादी आली नाही. इंटरनेट तपासा.</p><button type="button" class="btn o sm">पुन्हा प्रयत्न करा</button>`;k.querySelector("button").onclick=bkLoad}};
 if(K){K.ontoggle=bkLoad;bkLoad()}
 /* 📜 शासन निर्णय व परिपत्रके : PDF Google Drive वर. यादी shasan-nirnay.json = {t:[[प्रकार,[[विषय,[[नाव, Drive ID],...]],...]],...]} फोल्डर उघडल्यावरच येते */
 const q=document.getElementById("svGr"),Q=q&&q.closest("details");let gr=0;
 const fold=(n,c,i)=>`<details class="svG" data-i="${i}"><summary>📁 ${esc(n)} (${mr(c)})</summary><div></div></details>`;
 const wire=(el,f)=>el.querySelectorAll(":scope>.svG").forEach(d=>d.ontoggle=()=>{const x=d.lastElementChild;if(d.open&&!x.firstChild)f(x,+d.dataset.i)});
 const grLoad=async()=>{if(!Q.open||gr)return;gr=1;q.innerHTML=`<p style="margin:8px 0 0;color:var(--mute)">⏳ यादी येत आहे…</p>`;
  try{const r=await fetch("shasan-nirnay.json");if(!r.ok)throw r.status;const T=(await r.json()).t;
   q.innerHTML=T.map(([n,S],i)=>fold(n,S.reduce((s,g)=>s+g[1].length,0),i)).join("");
   wire(q,(x,i)=>{const S=T[i][1];x.innerHTML=S.map(([n,L],j)=>fold(n,L.length,j)).join("")+`<div style="height:10px"></div>`;wire(x,(y,j)=>{y.innerHTML=S[j][1].map(bkRow).join("")})})}
  catch(e){console.warn("gr",e);gr=0;q.innerHTML=`<p class="err" style="margin:8px 0">यादी आली नाही. इंटरनेट तपासा.</p><button type="button" class="btn o sm">पुन्हा प्रयत्न करा</button>`;q.querySelector("button").onclick=grLoad}};
 if(Q){Q.ontoggle=grLoad;grLoad()}}
addEventListener("hashchange",route);route();render();
/* ===== फेरफार नोटीसवर सही-शिक्का व WhatsApp : जतन केलेली नोटीसची PDF निवडली की तलाठींचा सही-शिक्का "तलाठी (सही व शिक्का)" च्या वर लावून नवीन PDF.
   शिक्का फक्त मंजूर तलाठी ; PDF फोनमध्येच राहते, सर्व्हरवर जात नाही ; मूळ मजकूर बदलत नाही ===== */
(()=>{const CD="https://cdnjs.cloudflare.com/ajax/libs/",PJS=CD+"pdf.js/3.11.174/",$=i=>document.getElementById(i);let S=null,key="";
 const can=()=>!!(typeof FBU!=="undefined"&&FBU&&FBU.kind==="staff"&&FBU.role==="talathi"&&!tPend()&&myTS());
 const stampOf=()=>SG.img&&okImg(SG.img)&&(!SG.by||SG.by===FBU.mob)?SG.img:"";
 /* PDF मधील मराठीचे काना-मात्रा पुढे-मागे होतात : म्हणून फक्त मूळ अक्षरे जुळवणे */
 const sk=t=>String(t||"").replace(/\(.*?\)/g,"").replace(/[^अ-ह]/g,"");
 const sub=(a,b)=>{let i=0;for(const c of b)if(c===a[i])i++;return i===a.length};
 const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]};
 const sameV=(a,b)=>a===b||(a.length*2>=b.length&&a.length>1&&sub(a,b))||(Math.min(a.length,b.length)>3&&lev(a,b)<2);
 /* मजकुराच्या ओळी : [{y, items}] वरून खाली */
 const lines=I=>{const L=[];I.filter(x=>x.str.trim()).forEach(x=>{const y=x.transform[5],o={s:x.str,x:x.transform[4],r:x.transform[4]+x.width,h:Math.abs(x.transform[3])||8},l=L.find(z=>Math.abs(z.y-y)<3);l?l.a.push(o):L.push({y,a:[o]})});L.forEach(l=>l.a.sort((p,q)=>p.x-q.x));return L.sort((p,q)=>q.y-p.y)};
 /* "तलाठी ( सही व शिक्का )" : उजवीकडची जागा व तिच्या वर किती मोकळी जागा आहे */
 const spot=(L,W)=>{for(const l of L){const t=l.a.map(o=>o.s).join("|"),k=t.lastIndexOf("(");if(k<0)continue;const n=t.slice(0,k).split("|").length-1,A=l.a.slice(n),B=l.a.slice(0,n+1);
   if(!/^सहव?श/.test(sk(A.map(o=>o.s).join("").replace(/[()]/g,"")))||!/तल?ठ?$/.test(sk(B.map(o=>o.s).join("").replace(/[()]/g,""))))continue;
   const r=A[A.length-1].r,lx=Math.max(W/2,r-95),top=l.y+l.a[0].h;
   const up=L.filter(z=>z.y>l.y+3&&z.a.some(o=>o.r>lx-10&&o.x<r)).map(z=>z.y).sort((a,b)=>a-b)[0];return{cx:(lx+r)/2,y:top,r,gap:up?up-top-5:60}}return null};
 const vilOf=L=>{for(const l of L.slice(0,14)){const t=l.a.map(o=>o.s).join(""),i=t.search(/[:：]/);if(i<0)continue;const m=t.match(/ग.{0,3}व[^:]*:\s*-*\s*(.+)$/);if(m&&sk(m[1]).length>1)return sk(m[1])}return""};
 const say=(t,bad)=>{const e=$("fnMsg");if(e){e.className=bad?"err":"";e.textContent=t||""}};
 const draw=()=>{const g=$("fnSt"),c=$("fnPg");if(!g||!S)return;const k=100/S.W;g.style.width=S.w*k+"%";g.style.left=S.x*k+"%";g.style.top=(S.H-S.y-S.w*S.ar)*100/S.H+"%"};
 const clamp=()=>{S.x=Math.max(4,Math.min(S.W-S.w-4,S.x));S.y=Math.max(4,Math.min(S.H-S.w*S.ar-4,S.y))};
 async function open(f){S=null;const V=$("fnV");V.innerHTML="";say("नोटीस उघडत आहे…");
  if(f.size>15e6){say("ही फाईल खूप मोठी आहे. फेरफार नोटीसची PDF निवडा.",1);return}
  let buf,doc;try{await loadLib(PJS+"pdf.min.js");pdfjsLib.GlobalWorkerOptions.workerSrc=PJS+"pdf.worker.min.js"}catch(e){say("इंटरनेट चालू आहे का ते तपासून पुन्हा प्रयत्न करा.",1);return}
  try{buf=await f.arrayBuffer();doc=await pdfjsLib.getDocument({data:buf.slice(0)}).promise}catch(e){say("ही PDF उघडता आली नाही. फेरफार नोटीसची PDF निवडा.",1);return}
  let at=null,pn=doc.numPages,vil="",no="";
  for(let i=1;i<=Math.min(doc.numPages,10);i++){const p=await doc.getPage(i),L=lines((await p.getTextContent()).items);if(i===1){vil=vilOf(L);const W=p.view[2];for(const l of L){const o=l.a.find(o=>o.x<W*.2&&/^\d{2,6}$/.test(o.s.trim()));if(o){no=o.s.trim();break}}}const s=spot(L,p.view[2]);if(s){at=s;pn=i}}
  const p=await doc.getPage(pn),W=p.view[2]-p.view[0],H=p.view[3]-p.view[1];
  S={buf,pn,W,H,at,vil,no,on:0,img:"",w:0,x:0,y:0,ar:.5};pdfReady();
  const vp=p.getViewport({scale:1240/W}),c=document.createElement("canvas");c.id="fnPg";c.width=vp.width;c.height=vp.height;c.style.cssText="display:block;width:100%;height:auto";
  await p.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;if(!$("fnV"))return;
  V.innerHTML=`<div id="fnW" style="position:relative;border:1px solid #999;background:#fff;margin:8px 0;overflow:hidden"><img id="fnSt" alt="सही-शिक्का" hidden style="position:absolute;height:auto;mix-blend-mode:multiply;pointer-events:none"></div>
   <div id="fnZ" hidden><div style="display:flex;gap:8px;margin:0 0 8px"><button type="button" class="btn o sm" id="fnMi" style="flex:1;justify-content:center">➖ शिक्का लहान</button><button type="button" class="btn o sm" id="fnPl" style="flex:1;justify-content:center">➕ शिक्का मोठा</button></div></div>
   <button type="button" class="btn g" id="fnDl" style="width:100%;justify-content:center;white-space:normal;line-height:1.25"></button>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 0"><button type="button" class="btn o" id="fnOn" style="justify-content:center;white-space:normal;line-height:1.25;padding-left:6px;padding-right:6px"></button><button type="button" class="btn" id="fnWa" style="justify-content:center;white-space:normal;line-height:1.25;padding-left:6px;padding-right:6px;background:#128c4b;color:#fff">WhatsApp वर पाठवा</button></div>`;
  $("fnW").prepend(c);ui();say("");
  $("fnW").onclick=e=>{if(!S.on)return;const b=c.getBoundingClientRect();S.x=(e.clientX-b.left)/b.width*S.W-S.w/2;S.y=S.H-(e.clientY-b.top)/b.height*S.H-S.w*S.ar/2;clamp();ui()};
  const z=k=>()=>{const w0=S.w;S.w=Math.max(50,Math.min(230,S.w*k));S.x+=(w0-S.w)/2;clamp();ui()};$("fnMi").onclick=z(1/1.15);$("fnPl").onclick=z(1.15);
  $("fnOn").onclick=()=>S.on?(S.on=0,ui(),say("")):stamp();
  $("fnDl").onclick=async()=>{const B=$("fnDl");B.disabled=true;try{const F=await file();await saveFile(F,F.name);say("PDF डाउनलोड झाली.")}catch(e){console.error(e);say(BAD,1)}B.disabled=false};
  $("fnWa").onclick=async()=>{const B=$("fnWa");B.disabled=true;try{const F=await file(),d={files:[F]};
    if(navigator.canShare&&navigator.canShare(d)){say("");try{await navigator.share(d)}catch(e){if(e&&e.name==="NotAllowedError")say("PDF तयार आहे. “WhatsApp वर पाठवा” पुन्हा एकदा दाबा.");else if(!e||e.name!=="AbortError")throw e}}
    else{await saveFile(F,F.name);say("या ठिकाणाहून PDF थेट पाठवता येत नाही. ती डाउनलोड केली आहे, WhatsApp मध्ये 📎 ने जोडून पाठवा.")}}catch(e){console.error(e);say(BAD,1)}B.disabled=false}}
 const BAD="PDF तयार झाली नाही. इंटरनेट चालू आहे का ते तपासून पुन्हा प्रयत्न करा.",pdfReady=()=>loadLib(CD+"pdf-lib/1.17.1/pdf-lib.min.js").catch(()=>{});
 /* बटणे : शिक्का नसताना / असताना. PDF आधीच तयार ठेवणे, म्हणजे WhatsApp ची खिडकी एकाच दाबण्यात उघडते */
 const ui=()=>{const g=$("fnSt");if(!g||!S)return;if(S.on)draw();g.hidden=!S.on;$("fnZ").hidden=!S.on;$("fnDl").textContent=S.on?"⤓ सही-शिक्क्यासह PDF डाउनलोड करा":"⤓ सही-शिक्क्याशिवाय PDF डाउनलोड करा";$("fnOn").textContent=S.on?"✕ सही-शिक्का काढा":"🖋 सही-शिक्का करा";S.f=null;clearTimeout(S.t);S.t=setTimeout(()=>{if(S)file().catch(()=>{})},250)};
 async function stamp(){const img=stampOf(),my=myTS()?myTS().vils:[];if(!can()){say("सही-शिक्का करण्यासाठी मंजूर तलाठी लॉग इन आवश्यक आहे. ",1);const l=document.createElement("a");l.href="#talathi";l.textContent="तलाठी लॉग इन करा →";l.style.cssText="font-weight:700;white-space:nowrap";$("fnMsg").append(l);return}
  if(!img){say("आधी तलाठी लॉग इनमध्ये “सही-शिक्का अपलोड” येथे आपला सही-शिक्का अपलोड करा.",1);return}
  if(S.vil&&!my.some(v=>sameV(S.vil,sk(v)))){say("ही नोटीस आपल्या सजातील गावाची दिसत नाही, म्हणून सही-शिक्का लावला नाही. आपली गावे : "+my.join(", "),1);return}
  if(S.img!==img){const im=new Image(),at=S.at;im.src=img;try{await im.decode()}catch(e){}S.ar=(im.naturalHeight||1)/(im.naturalWidth||2);S.img=img;$("fnSt").src=img;
   /* वरच्या ओळीवर शिक्का चढू नये एवढाच आकार */
   let h=at?Math.max(30,Math.min(62,at.gap)):56;S.w=Math.min(170,h/S.ar);S.x=at?at.r-S.w:S.W-S.w-40;S.y=at?at.y+1:S.H*.25;clamp()}
  S.on=1;ui();say(S.at?"सही-शिक्का लावला. जागा बदलायची असल्यास नोटीसवर तेथे दाबा.":"सही-शिक्क्याची जागा आपोआप ओळखता आली नाही. ही आपल्या गावाचीच फेरफार नोटीस आहे का ते तपासा, मग जेथे शिक्का हवा तेथे दाबा.")}
 /* आत्ता पडद्यावर दिसते तीच PDF (शिक्का नसल्यास मूळ फाईल जशीच्या तशी) */
 function file(){const s=S;if(s.f)return s.f;const q=(async()=>new File([s.on?await make(s):s.buf],"फेरफार_नोटीस"+(s.no?"_"+s.no:"")+(s.on?"_सही-शिक्का":"")+".pdf",{type:"application/pdf"}))();s.f=q;q.catch(()=>{if(s.f===q)s.f=null});return q}
 async function make(S){if(!can())throw 0;const img=S.img;await loadLib(CD+"pdf-lib/1.17.1/pdf-lib.min.js");const P=window.PDFLib,d=await P.PDFDocument.load(S.buf.slice(0),{ignoreEncryption:true}),im=/^data:image\/png/.test(img)?await d.embedPng(img):await d.embedJpg(img),g=d.getPage(S.pn-1),m=g.getMediaBox();
  g.drawImage(im,{x:m.x+S.x,y:m.y+S.y,width:S.w,height:S.w*S.ar,blendMode:P.BlendMode.Multiply});return await d.save()}
 /* फोल्डर सर्वांना कायम दिसतो : नोटीस WhatsApp वर पाठवणे लॉग इन शिवाय ; सही-शिक्का मात्र फक्त मंजूर तलाठींना. लॉग इन बदलल्यास आधीचा शिक्का काढला जातो */
 window.fnMount=()=>{const b=$("fnBox");if(!b)return;const k=can()?FBU.uid:"";if(k!==key){key=k;if(S&&S.on){S.on=0;ui()}if($("fnMsg"))say("")}if(b.firstChild)return;
  b.innerHTML=`<details class="card" open style="margin:12px 0"><summary style="cursor:pointer;font-weight:700">🖋 सही-शिक्का व WhatsApp वर पाठवा</summary>
   <label class="btn g" style="width:100%;justify-content:center;margin:10px 0 6px">📄 नोटीसची PDF निवडा<input type="file" id="fnF" accept="application/pdf,.pdf" hidden></label><div id="fnMsg" role="status" style="font-size:15px"></div><div id="fnV"></div></details>`;
  const f=$("fnF");f.onchange=()=>{const x=f.files[0];f.value="";if(x)open(x).catch(e=>{console.error(e);say("ही PDF उघडता आली नाही. फेरफार नोटीसची PDF निवडा.",1)})}};
 const by=window.byAuth;window.byAuth=function(){try{fnMount()}catch(e){console.warn("fn",e)}return by&&by.apply(this,arguments)};
 addEventListener("hashchange",()=>{try{fnMount()}catch(e){}});try{fnMount()}catch(e){}window._fnT={sk,sameV,open}})();
}
