/* 🔍 शोध-बॉक्स : जिल्हा, तालुका, गाव, मंडळ व शेतकरी — संपूर्ण वेबसाईट व ॲपसाठी हा एकच.
   app.js (मुख्य वेबसाईट) व pakharya.js (खरेदी-विक्री) दोन्ही हीच फाईल वापरतात. बदल फक्त इथेच करायचा.
   वापर : <select data-kh> … </select>  किंवा  <input list="…"> लिहिले की तो आपोआप शोध-बॉक्स होतो.
   मूळ select लपलेला राहतो ; निवडल्यावर त्याचे value बदलून change घडते. मराठी किंवा इंग्रजी — दोन्हीत शोधता येते. */
(()=>{"use strict";
const css=document.createElement("style");css.textContent=`.row.lr{grid-template-columns:1fr 1fr;gap:0 10px}.tbc{position:relative}.tbc input{width:100%;box-sizing:border-box}
.tbcL{position:absolute;left:0;right:0;top:100%;z-index:60;background:var(--bg,#fff);color:var(--ink,#111);border:1.5px solid var(--p,#8B2990);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.18);max-height:320px;overflow:auto;margin-top:4px}
.tbcL button{display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--line,#eee);padding:9px 12px;font:inherit;font-size:16px;color:inherit;cursor:pointer;min-height:40px}
.tbcL button.on,.tbcL button:hover{background:var(--p,#8B2990);color:#fff}.tbcL .x{padding:10px 12px;color:var(--mute,#777);font-size:14px}.tbcL button.o{position:sticky;bottom:0;background:#fff3c4;color:#4b1a55;font-weight:700;border-top:1.5px solid var(--p,#8B2990);border-bottom:0;line-height:1.3}`;document.head.appendChild(css);
const H=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* उच्चाराचा सांगाडा : "shrigonda" व "श्रीगोंदा" दोन्ही → "srigond" */
const D={"क":"k","ख":"k","ग":"g","घ":"g","ङ":"n","च":"c","छ":"c","ज":"j","झ":"j","ञ":"n","ट":"t","ठ":"t","ड":"d","ढ":"d","ण":"n","त":"t","थ":"t","द":"d","ध":"d","न":"n","प":"p","फ":"f","ब":"b","भ":"b","म":"m","य":"y","र":"r","ल":"l","ळ":"l","व":"v","श":"s","ष":"s","स":"s","ं":"n","ँ":"n","ि":"i","ी":"i","इ":"i","ई":"i","ु":"u","ू":"u","उ":"u","ऊ":"u","े":"e","ै":"e","ए":"e","ऐ":"e","ॲ":"e","ॅ":"e","ो":"o","ौ":"o","ओ":"o","औ":"o","ॉ":"o","ऑ":"o"},SKC=new Map();
const sk=w=>{let r=SKC.get(w);if(r===undefined){r=/[ऀ-ॿ]/.test(w)?[...w.replace(/गां?व/g,"गव")].map(c=>D[c]||"").join(""):w.toLowerCase().replace(/ga(on|v|w)(?![a-z])/g,"gv").replace(/ph/g,"f").replace(/ee/g,"i").replace(/oo/g,"u").replace(/w/g,"v").replace(/z/g,"j").replace(/x/g,"ks").replace(/ck/g,"k").replace(/[^a-z]|a|h/g,"");r=r.replace(/n(?=[pb])/g,"m").replace(/(.)\1+/g,"$1");SKC.set(w,r)}return r};
const words=t=>t.split(/[\s().,/-]+/).filter(Boolean);
/* जुळणी : नावाची सुरुवात → शब्दाची सुरुवात → मधेच कुठेही */
const find=(L,q)=>{const lat=/[a-z]/.test(q),k=lat?words(q).map(sk).filter(Boolean):[],R=[[],[],[]];L.forEach(o=>{const t=o.t.toLowerCase(),e=(o.e||(/\(([^()]*)\)/.exec(o.t)||[])[1]||"").toLowerCase();
  if(t.startsWith(q)||e.startsWith(q))return R[0].push(o);const W=words(t);
  if(W.some(w=>w.startsWith(q))||k.length&&k.join("").length>1&&(()=>{const S=W.map(sk);return k.every(x=>S.some(s=>s.startsWith(x)))})())return R[1].push(o);
  if(t.includes(q)||e.includes(q))R[2].push(o)});return R.flat()};
window.tbKhoj=find;
window.tbCombo=el=>{if(!el||el.dataset.combo)return;const S=el.tagName==="SELECT",dl=S?null:document.getElementById(el.getAttribute("list"));if(!S&&!dl)return;el.dataset.combo="1";
 const w=document.createElement("div"),L=document.createElement("div");w.className="tbc";L.className="tbcL";L.hidden=true;let inp=el;
 if(S){inp=document.createElement("input");inp.type="search";inp.className=el.className;inp.spellcheck=false;if(el.id){inp.id=el.id+"_kh";document.querySelectorAll(`label[for="${el.id}"]`).forEach(l=>l.htmlFor=inp.id)}const al=el.getAttribute("aria-label");if(al)inp.setAttribute("aria-label",al);el.after(w);el.hidden=true}
 else{el.removeAttribute("list");el.before(w)}
 inp.setAttribute("autocomplete","off");inp.setAttribute("autocorrect","off");w.append(inp,L);
 const first=()=>S&&el.options[0]&&!el.options[0].value?el.options[0].text.trim():"";
 const all=()=>S?[...el.options].filter(o=>o.value!==""||/^सर्व/.test(o.text)).map(o=>({v:o.value,t:o.text.trim()})):[...new Map([...dl.options].filter(o=>o.value).map(o=>[o.value,{v:o.value,t:o.value,e:o.text}])).values()];
 const cur=()=>{const o=S&&el.selectedIndex>=0?el.options[el.selectedIndex]:null;return o&&o.value!==""?o.text.trim():""};
 const sync=()=>{if(!S)return;inp.disabled=el.disabled;const f=first().replace(/^—\s*|\s*—$/g,"")||"निवडा";inp.placeholder=el.disabled?f:"🔍 "+f;if(document.activeElement!==inp)inp.value=cur()};
 if(S){const P=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value");Object.defineProperty(el,"value",{configurable:true,get(){return P.get.call(el)},set(v){P.set.call(el,v);sync()}});el._kh=sync;sync()}
 else if(!inp.placeholder)inp.placeholder="🔍 नाव टाइप करा किंवा यादीतून निवडा";
 let hits=[],oth=null,ix=-1,no=0;const N=150,mark=()=>L.querySelectorAll("button[data-i]").forEach((b,i)=>b.classList.toggle("on",i===ix));
 const show=()=>{const A0=all(),q=inp.value.trim().toLowerCase(),A=S?A0.filter(o=>!/^इतर/.test(o.t)):A0;/* "इतर — स्वतः लिहा" : यादी कितीही मोठी असली तरी नेहमी सर्वात शेवटी दिसते */
  oth=S?A0.find(o=>/^इतर/.test(o.t)):null;const typed=!!q&&!(S&&q===cur().toLowerCase());if(!typed)hits=A;
  else{hits=dl&&dl.id==="dlN"&&window.nmNames&&!/\d/.test(q)?nmNames(q,A.map(o=>o.t)).map(t=>({v:t,t})):find(A,q);if(!S)hits=hits.filter(o=>o.t.toLowerCase()!==q);}
  ix=S&&hits.length?0:-1;if(!hits.length&&!S){L.hidden=true;return}
  L.innerHTML=hits.length?hits.slice(0,N).map((o,i)=>`<button type="button" data-i="${i}">${H(o.t)}</button>`).join("")+(hits.length>N?`<div class="x">आणखी ${hits.length-N} — नाव आणखी टाइप करा</div>`:""):`<div class="x">सापडले नाही</div>`;
  if(oth){const v=el.dataset.kh==="v",w=typed?inp.value.trim():"";L.insertAdjacentHTML("beforeend",`<button type="button" class="o" data-o="1">${v?(w?`✍️ यादीत नाही? “${H(w)}” हे नाव टाइप करून जोडा`:"✍️ सजा / गाव यादीत नाही? येथे टाइप करा"):H(oth.t)}</button>`);el.dataset.kq=w}mark();L.hidden=false};
 const pick=o=>{if(!o)return;L.hidden=true;if(S){inp.value=o.t;if(el.value!==o.v){el.value=o.v;inp.value=o.t;el.dispatchEvent(new Event("change",{bubbles:true}))}}else{no=1;inp.value=o.v;inp.dispatchEvent(new Event("input",{bubbles:true}));no=0;inp.dispatchEvent(new Event("change",{bubbles:true}))}};
 inp.addEventListener("focus",()=>{if(S)inp.select();show();if(!window.tbDistOpts&&matchMedia("(pointer:coarse)").matches){inp.style.scrollMarginTop="70px";inp.scrollIntoView({block:"start"})}});
 inp.addEventListener("input",e=>{if(S)e.stopPropagation();if(!no&&(S||e.isTrusted))show()});if(S)inp.addEventListener("change",e=>e.stopPropagation());
 inp.addEventListener("tbshow",()=>{if(document.activeElement===inp)show()});
 L.addEventListener("mousedown",e=>e.preventDefault());L.addEventListener("click",e=>{if(e.target.closest("[data-o]")){e.stopPropagation();const o=oth;if(el.value===o.v){L.hidden=true;inp.value=o.t;el.dispatchEvent(new Event("change",{bubbles:true}))}else pick(o);return}const b=e.target.closest("button[data-i]");if(b){e.stopPropagation();pick(hits[+b.dataset.i])}});
 inp.addEventListener("keydown",e=>{if(L.hidden)return;const n=Math.min(hits.length,N);if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();ix=(ix+(e.key==="ArrowDown"?1:-1)+n)%n;mark();const b=L.querySelector(".on");if(b)b.scrollIntoView({block:"nearest"})}
  else if(e.key==="Enter"&&(S||ix>=0)){e.preventDefault();pick(hits[ix])}else if(e.key==="Escape"){L.hidden=true;if(S)inp.value=cur()}});
 inp.addEventListener("blur",()=>setTimeout(()=>{if(document.activeElement===inp)return;L.hidden=true;if(S&&inp.value.trim()!==cur()){const q=inp.value.trim(),x=all().find(o=>o.t===q||o.v===q);if(x)pick(x);else inp.value=cur()}},150))};
/* नवीन पान / फॉर्म आला की त्यातील निवडी आपोआप शोध-बॉक्समध्ये */
const run=()=>{document.querySelectorAll("select[data-kh]:not([data-combo]),input[list]").forEach(e=>{if(!e.hidden)tbCombo(e)});document.querySelectorAll("select[data-combo]").forEach(e=>e._kh&&e._kh())};
let q=0;const mo=new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;run()})}),go=()=>{mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["disabled"]});run()};
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",go):go()})();
