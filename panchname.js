/* दुष्काळ मदत 2026-27 व पंचनामे — app.js मधून वेगळा काढलेला प्रोग्राम (वेगासाठी). पान उघडल्यावर किंवा तलाठी लॉग इन असल्यासच येतो : app.js मधील pnLoad().
   या फाईलमध्ये बदल केल्यास app.js मधील "panchname.js?v=…" चा क्रमांक वाढवा.
   app.js मधील सामाईक गोष्टी pnX मधून येतात ; बदलणाऱ्या किमती (FLOC, VILLAGES, backing, master, sess) नेहमी pnX.नाव अशाच वापरा. */
{const{HST,PINW,SVT,VD,allDist,en,esc,fOkSet,fResetBind,fResetHTML,fbBindLogin,fbErr,fbLoginHTML,fbUp,fidMask,fidMk,fmBox,fvMerge,lgdSync,lgdVils,loadXLSX,locBad,locMobHTML,locRow,locSave,mr,myTS,nmFind,nmSplit,norm,okMob,pinBad,pinChk,pinInp,pinShow,pxZip,refreshV,saveFile,svFill,svKeep,svPut,tPend,talsOfD,tfF,vdEntryRows,vdPush,vdVillages,vqAll0,vqKeys,waSend}=window.pnX;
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
 const NAMEEN=()=>{const M=new Map();(pnX.master||[]).forEach(r=>{if(r.nm&&r.en)M.set(norm(r.nm),r.en)});return M};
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
   L.map((r,i)=>`<tr><td>${mr(r.sr)}</td><td>${esc(r.vil)}</td><td>${esc(r.gat)}</td><td>${esc(r.loss)}</td><td>${esc(r.crop||"")}${r.cat?` <small>(${esc(r.cat)})</small>`:""}</td><td>${esc(mr(r.area))}</td><td>${pnX.sess.talathi?esc(mr(r.amt)):"*"}</td><td>${esc(r.nm)}</td><td>${esc(mask(r.adh))}</td><td>${esc(r.mob)}</td><td style="white-space:nowrap"><button type="button" class="btn o sm" data-pe="${i}">बदला</button> <button type="button" class="btn o sm" data-pd="${i}">काढा</button></td></tr>`).join("")}</tbody></table>`:`<p style="color:var(--mute)">अजून एकही पंचनामा नोंदवलेला नाही.</p>`;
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
 const pnLoc=()=>{const o=(i,L)=>{document.getElementById(i).innerHTML=[...new Set(L.filter(Boolean))].map(v=>`<option value="${esc(v)}">`).join("")},j=norm(E("dist").value),t=norm(E("tal").value);o("pn_dist",allDist());o("pn_tal",talsOfD(j));o("pnV",pnX.VILLAGES.slice(0,-1).concat((lgdSync(j,t,pnLoc)||[]).map(x=>x.v)))};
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
 const pnVils=()=>{const c=typeof myTS==="function"&&pnX.sess.talathi?myTS():null;return c?c.vils.slice():pnX.VILLAGES.filter(v=>!/इतर/.test(v))};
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
  if(pnX.sess.talathi){b.innerHTML=`<div class="who" style="margin:0 0 10px"><span>लॉग इन : तलाठी — ${esc(pnX.sess.talathi)}</span><button type="button" class="btn o sm" id="pnOut">लॉग आउट</button></div>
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
   document.getElementById("pnOut").onclick=()=>{pnX.sess.talathi=null;list()};
   document.querySelectorAll("#pnTal [data-xk]").forEach(x=>x.onclick=async()=>{x.disabled=true;const ok=await pnExcel(x.dataset.xk);x.disabled=false;document.getElementById("pnXlE2").textContent=ok?"":"एक्सेल डाउनलोड झाली नाही. इंटरनेट चालू आहे का ते तपासा."});
   {const a=b.querySelector("[data-vdfold]");if(a&&window.vdMount)vdMount(a);pnFoldersMount(b.querySelector("[data-pnfold]"))}prevHint();return}
  prevHint();
  b.innerHTML=`<p style="font-size:15px;color:var(--mute);margin:0 0 6px">एक्सेल शीट फक्त तलाठी भाऊसाहेबांनाच डाउनलोड करता येते.</p>
   ${fbLoginHTML("staff","pnT")}`;
  fbBindLogin("pnT","staff",()=>list())}
 window.pnTalBox=()=>talBox();
 const tb=document.getElementById("pnTalBtn"),tc=document.getElementById("pnTalCard");
 const tbTxt=()=>{tb.textContent=(tc.hidden?"":"✕ ")+(pnX.sess.talathi?"तलाठी लॉग इन ✓":"तलाठी लॉग इन")};
 tb.onclick=()=>{tc.hidden=!tc.hidden;talBox();tbTxt();if(!tc.hidden)tc.scrollIntoView({behavior:"smooth",block:"start"})};
 const _tb=talBox;talBox=function(){_tb();tbTxt()};
 const _list=list;list=function(){_list();talBox()};
 clr();list();
}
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
    ${CON&&!pnX.sess.talathi?`<p class="note" style="margin:8px 0 0;font-size:15px">यादी शेतकऱ्यांना उपलब्ध करण्यासाठी तलाठी लॉग इन आवश्यक आहे. शीट आधी तयार करता येईल व लॉग इन केल्यावर उपलब्ध करता येईल.</p>`:""}`:""}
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
  vNm=v=>{const T=pnX.sess.talathi&&myTS();return T&&T.vils&&T.vils.find(g=>DMAD.sameVil(v,g))||v||""},
  rowH=(v,at,tx,dis,k,x)=>`<div class="dmR"><b>${esc(v)}</b><button type="button" class="btn g" ${at}="${esc(k)}" ${dis?"disabled":""}>${tx}</button>${x?`<button type="button" class="btn o" data-dmx="${esc(k)}">काढा</button>`:""}${waBt(k)}</div>${waMs(k)}`;
 async function wa5(k){if(WB)return;const FL=ALL();if(!pnX.sess.talathi){window._dmGo=k;location.hash="talathi";return}WB=k;WG="";folds();try{const x=FL.find(y=>y.name===k),y=x?null:SV5.find(z=>z.id===k);if(!x&&!y)throw 0;const F=new File([x?x.blob:await blob5(y)],x?x.name:y.f,{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
   if(await waSend(F)!=="ok"){await saveFile(F,F.name);WG=k;WM="s"}}catch(e){console.warn(e);WG=k;WM="e"}WB="";folds()}
 /* यादी शेतकऱ्यांना आपोआप उपलब्ध होते. न झाल्यासच कारण व बटण : पंचनामे पानावर शीट तयार केल्यावर लगेच, “संपूर्ण गावाची माहिती” मध्ये उपलब्ध होईपर्यंत */
 const item=(x,t)=>{const m=MS[x.name];return rowH(x.pub?x.pub.v:vNm(x.vil),"data-dmd",GOT===x.name?"✅ डाउनलोड झाले":`${pnX.sess.talathi?"⬇️":"🔒"} एक्सेल डाउनलोड`,0,x.name,1)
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
  if(!pnX.sess.talathi){keepF();return say(`आधी तलाठी लॉग इन करा : <a href="#income">उत्पन्नाचा दाखला → तलाठी लॉग इन</a>. मग तेथील “संपूर्ण गावाची माहिती” मध्ये हेच बटण दाबा.`)}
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
 const list2=()=>{const e=box2.querySelector("#dkL");if(!e)return;e.innerHTML=FK.length?`<div class="dmS5" style="border:2px solid #138808;border-radius:12px;background:var(--card,#fff)"><h4 style="margin:0">📁 ${mr(5)}. तयार झालेली यादी</h4>${FK.map(x=>rowH(vNm(x.vil),"data-dmd",GOT===x.name?"✅ डाउनलोड झाले":`${pnX.sess.talathi?"⬇️":"🔒"} एक्सेल डाउनलोड`,0,x.name,1)).join("")}</div>`:"";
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
 window.dmAuth0=()=>{if(!busy)draw();window.byAuth&&byAuth();window.fpAuth&&fpAuth();dmSrv();const n=window._dmGo;if(!n||!pnX.sess.talathi||location.hash!=="#talathi")return;window._dmGo="";const by=n.startsWith("by:");
  setTimeout(()=>{if(HST[HST.length-1]==="talathi")HST.pop();pnX.backing=HST[HST.length-1]==="panchname";location.hash="panchname";
   setTimeout(()=>{const d=box.querySelector("details");if(by){byAuth(n);return}if(n==="fp:1"){fpAuth(1);return}if(FK.some(y=>y.name===n)){box2.querySelector("details").open=true;folds();const e=box2.querySelector("#dkL");e.style.scrollMarginTop="62px";e.scrollIntoView({block:"start"});return}if(d)d.open=true;folds();const e=box.querySelector(".dmS5");if(e){e.style.scrollMarginTop="62px";e.scrollIntoView({block:"start"})}},200)},60)};
 addEventListener("hashchange",()=>{if(location.hash!=="#talathi")window._dmGo=""});
 async function down(n){const x=ALL().find(y=>y.name===n);if(!x)return;if(!pnX.sess.talathi){window._dmGo=n;location.hash="talathi";return}try{await saveFile(x.blob,x.name);GOT=n;folds();setTimeout(()=>{if(GOT===n){GOT="";folds()}},5000)}catch(e){document.querySelectorAll("[data-dme]").forEach(z=>z.textContent="डाउनलोड झाले नाही. बटण पुन्हा दाबा.")}}
 async function del(n){const k2=FK.some(y=>y.name===n);if(!confirm(k2?"ही एक्सेल शीट या फोल्डरमधून काढायची?":"ही अंतिम एक्सेल शीट या फोल्डरमधून काढायची?\n\nशेतकऱ्यांना उपलब्ध केलेली यादी तशीच राहील."))return;try{await db("readwrite",s=>s.delete(n))}catch(e){}FL=FL.filter(y=>y.name!==n);FK=FK.filter(y=>y.name!==n);delete MS[n];folds()}
/* ===== 📁 पंचनामा यादी अपलोड करून फळपीक यादी बनवा ("सर्व प्रकारचे पंचनामे" च्या वर) ===== */
 const fpB=document.getElementById("fpBox");if(fpB){let FP=null,fpE="",fpW=0,fpG="",fpM="";
 const BLK=()=>[...new Set([...(myTS()?[...myTS().vils,myTS().ta]:[]),"श्रीगोंदा"])];
 /* गावाचे मराठी नाव : फाईलच्या नावातून किंवा तलाठ्याच्या गावांतून ; जुळले नाही तर यादीत आहे तसेच */
 const mrV=(v,fn)=>{if(!v||/[\u0900-\u097f]/.test(v))return v;const c=(String(fn).match(/[\u0900-\u097f]{3,}/g)||[]).concat(BLK()).filter(x=>DMAD.sameVil(v,x));return c[0]||""};
 const fpD=()=>{const o=fpB.querySelector("details"),op=o&&o.open,O=FP,T=pnX.sess.talathi;
  fpB.innerHTML=`<details class="card tbF" id="fpF" ${op?"open":""}><summary><span aria-hidden="true">📁</span><span style="flex:1;font-size:15px">पंचनामा यादी अपलोड करून फळपीक यादी बनवा</span><span aria-hidden="true">▾</span></summary>
   <label class="btn ${O?"o":"g"}" style="display:flex;align-items:center;justify-content:center;cursor:pointer;margin:0">${fpW?"तयार होत आहे…":O?"दुसरी पंचनामा यादी द्या":"पंचनामा यादी अपलोड करा"}<input type="file" id="fpI" multiple accept=".xlsx,.xls,.csv,.ods,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv" ${fpW?"disabled":""} hidden></label>
   ${fpE?`<div class="err" role="alert" style="margin:8px 0 0">${esc(fpE)}</div>`:""}
   ${O?`<div id="fpR" style="margin-top:8px"><div class="scroll"><table><thead><tr><th>गाव</th><th style="text-align:right">फळपीक शेतकरी</th><th style="text-align:right">त्यात मिश्र पीक</th></tr></thead><tbody>${O.V.map(v=>`<tr><td>${esc(v.v)}</td><td style="text-align:right"><b>${mr(v.n)}</b></td><td style="text-align:right"><b>${mr(v.mix)}</b></td></tr>`).join("")}</tbody></table></div>
    ${O.n?`<button type="button" class="btn g" id="fpDl" style="width:100%;margin-top:8px">${T?"⬇️":"🔒"} फळपीक यादी डाउनलोड करा</button>${T?`<button type="button" class="btn" id="fpWa" style="width:100%;justify-content:center;margin-top:8px;background:#128c4b;color:#fff">WhatsApp वर यादी पाठवा</button>`:`<p style="margin:6px 0 0;font-size:15px">डाउनलोड करण्यासाठी तलाठी नोंदणी आवश्यक आहे.</p>`}`:`<p class="note" style="margin:8px 0 0">या यादीत फळपिके आढळली नाहीत.</p>`}
    ${fpM?`<div class="ok" role="status" style="margin:8px 0 0">${esc(fpM)}</div>`:""}
    ${O.U.length?`<div class="note" style="margin:8px 0 0;font-size:15px"><b>ही नावे ओळखता आली नाहीत, तपासा :</b> ${O.U.slice(0,20).map(u=>`${esc(u[0])} (${mr(u[1])})`).join(", ")}${O.U.length>20?" …":""}</div>`:""}
    ${O.G.length?`<div class="note" style="margin:8px 0 0;font-size:15px"><b>स्पेलिंग दुरुस्त समजून घेतली :</b> ${esc(O.G.slice(0,20).join(", "))}</div>`:""}</div>`:""}</details>`;
  const $=i=>fpB.querySelector("#"+i);$("fpI").onchange=e=>{const L=[...e.target.files];if(L.length)fpT(L)};
  const d=$("fpDl"),w=$("fpWa");if(d)d.onclick=async()=>{if(!pnX.sess.talathi){window._dmGo="fp:1";location.hash="talathi";return}try{await saveFile(FP.blob,FP.name);fpM=`फाईल “Downloads” फोल्डरमध्ये ${FP.name} या नावाने जतन झाली.`}catch(e){fpE="डाउनलोड झाले नाही. बटण पुन्हा दाबा."}fpD()};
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
 const kind=()=>FBU?FBU.kind==="farmer"?"f":"t":(pnX.sess.farmer||pnX.sess.talathi)&&!window.FB_FAIL?"w":"";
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
 const farH=()=>{const L=pnX.FLOC,x=V(),G=F?F.rows:[];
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
 const mkMV=async n=>{const m=await noSh(pnX.FLOC,n),a=allV().find(v=>norm(v.v)===norm(n));if(a&&a.xn)try{const o=await FB.vdOne(pnX.FLOC.ji,pnX.FLOC.ta,a.xn);if(o&&vqAll0(o.sk)){m.sk=o.sk;m.xid=o.id}}catch(e){console.warn("vdOne",e&&e.code)}return m};
 /* गावांची यादी व स्वतःच्या नोंदी : फोल्डर उघडल्यावरच */
 async function load(){const k=kind();if(!window.FB||!FB.bhList||vB||vE)return;const T=k==="t"?!tPend()&&myTS():k==="f"&&!loc&&pnX.FLOC.ji&&pnX.FLOC.ta?pnX.FLOC:null;if(!T||VL&&(k==="t"||MINE))return;const u=FBU.uid,tk=T.ji+"|"+T.ta;vB=1;
  try{const[L,M,G]=await Promise.all([VL||FB.bhList(norm(T.ji),norm(T.ta)),k==="f"&&!MINE?FB.bhMine():MINE,k==="f"?Promise.all([lgdVils(T.ji,T.ta).catch(()=>[]),FB.vxGet(T.ji,T.ta).catch(e=>{console.warn("vx",e&&e.code);return null})]):[[],null]]),N=k==="t"&&!VL?await Promise.all(T.vils.map(async g=>L.find(v=>norm(v.v)===norm(g))||noSh(T,g))):null;if(!FBU||FBU.uid!==u)return;const now=k==="t"?myTS():pnX.FLOC;if(now.ji+"|"+now.ta===tk){LG=G[0];XL=(G[1]||[]).filter(x=>x.n&&x.vil);VL=(N||L.slice()).sort((a,b)=>a.v.localeCompare(b.v,"mr"));if(M)MINE=M.map(cl).sort((a,b)=>b.at-a.at);if(k==="t"&&VL.length&&!cur){cur=(VL.find(v=>!v.man)||VL[0]).id;entL()}}}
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
  on("byOut",()=>{if(dirty()&&!confirm("भरलेली माहिती अजून सबमिट केलेली नाही. लॉग आउट करायचे?"))return;pnX.sess.farmer=null});on("byVr",()=>{vE="";VL=null;MINE=null;render()});on("byLc",e=>{e.preventDefault();loc=1;render()});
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
   const mv=sh?null:norm(pnX.FLOC.ta)===e.ta&&norm(pnX.FLOC.ji)===e.ji?{...await mkMV(e.v),id:e.k}:{id:e.k,ji:e.ji,ta:e.ta,v:e.v,n:0,man:1};if(!b.isConnected)return;cur=e.k;MV=mv;clrF();loc=0;okM="";const r={key:e.pid,farm:"",gatT:String(e.gat),ar:+e.ar||0,av:+e.av||0};F={nm:e.nm,alt:[],rows:[r],ty:ty?1:0};pick(r);render();go4("byN0")});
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
 window.byAuth0=n=>{dmSrv();const u=FBU?FBU.uid+"|"+(tPend()?1:0)+"|"+(FBU.kind==="staff"&&myTS()?myTS().vils.join():""):"",ch=u!==who;if(ch){who=u;VL=MINE=ENT=MV=null;LG=[];XL=[];vE=enE=upE=okM=vq="";cur="";ASK=[];SD={};loc=0;vB=0;clrF()}
  const w=kind(),stale=byB._k!==w;byB._k=w;if(ch||stale||n)render();if(n)byB.querySelector("details").open=true;if(location.hash==="#panchname"&&byB.querySelector("details").open&&(ch&&u||n))go4("","start")};
 setTimeout(()=>{byB._k=kind();render()},0)}
 if(box){draw();db("readonly",s=>s.getAll()).then(a=>{if(a&&a.length){FK=a.filter(x=>x.k2&&!FK.some(y=>y.name===x.name)).concat(FK).sort((p,q)=>q.at-p.at);a=a.filter(x=>!x.k2);FL=a.filter(x=>!FL.some(y=>y.name===x.name)).concat(FL);sortF();folds();dmRep()}}).catch(()=>{})}}
}
