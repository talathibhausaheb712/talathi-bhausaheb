/* तलाठी भाऊसाहेब — वेगासाठी कॅशे (Service Worker)
   - मुख्य पान (index.html) : आधी इंटरनेटवरून; नवीन आवृत्ती आली असेल तर जुने पान लगेच, नवीन मागून उतरते व पुढच्या वेळी दिसते
   - मुख्य प्रोग्राम (app.js), गावांची यादी (जिल्हानिहाय), फॉन्ट, Firebase व इतर लायब्ररी : मोबाईलमध्ये जतन — पुढच्या भेटीत लगेच उघडतात
   - सर्व्हरवरील माहिती (अर्ज, लॉगिन, शेतकरी यादी) कधीही जतन केली जात नाही */
const V = "tb-v4";
const LIB = /^https:\/\/(www\.gstatic\.com\/firebasejs\/|cdnjs\.cloudflare\.com\/|cdn\.jsdelivr\.net\/|fonts\.gstatic\.com\/)/;
const FONTCSS = /^https:\/\/fonts\.googleapis\.com\/css2/;

self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== "tb-badge").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* आवृत्ती (?v=...) असलेली फाईल जतन करताना त्याच फाईलच्या जुन्या आवृत्त्या काढणे, म्हणजे फोनमधील जागा वाढत नाही */
const putV = (req, res) => { if (res && res.ok) { const c = res.clone(), p = new URL(req.url).pathname; caches.open(V).then(async ca => { for (const k of await ca.keys()) if (new URL(k.url).pathname === p && k.url !== req.url) await ca.delete(k); await ca.put(req, c); }).catch(() => {}); } return res; };
const put = (req, res) => { if (res && (res.ok || res.type === "opaque")) { const c = res.clone(); caches.open(V).then(ca => ca.put(req, c)).catch(() => {}); } return res; };

/* ===== वेग : नवीन फाईल्स अपलोड केल्यानंतरचे पहिले उघडणे =====
   नवीन index.html मधील app.js ची आवृत्ती मोबाईलमध्ये नसेल, तर वापरकर्त्याला थांबवू नये : जुने पान लगेच दाखवून नवीन app.js मागून उतरवणे.
   असे एका आवृत्तीसाठी एकदाच (NVK) — म्हणजे पुढच्या वेळी नवीन पान नक्की दिसते, कोणीही जुन्या पानावर अडकत नाही. */
const NVK = "/__nv", appOf = t => (/src="(app\.js\?v=[^"]+)"/.exec(t) || [])[1] || "";
const oldPage = async r => (await caches.match(r)) || caches.match("./");
/* जतन केलेले पान पूर्ण चालेल का : त्याचा app.js ही जतन असला पाहिजे */
const usable = async m => { if (!m) return null; const a = appOf(await m.clone().text()); return a && await caches.match(new URL(a, self.registration.scope).href) ? m : null; };
async function navPage(r, wait) {
  const net = fetch(r), old = await oldPage(r).then(usable).catch(() => null);
  if (!old) { /* पहिली भेट : थेट इंटरनेटवरून */
    try { const res = await net; put(r, res); return res; } catch (x) { return (await oldPage(r)) || Response.error(); }
  }
  const fresh = net.then(async res => {
    if (!res.ok) return { res };
    const c = res.clone(), a = appOf(await res.clone().text()), ca = await caches.open(V);
    const keep = () => ca.put(r, c).catch(() => {});
    if (!a) return { res };
    const url = new URL(a, self.registration.scope).href;
    if (await ca.match(url)) { await keep(); return { res }; }
    const k = await ca.match(NVK), seen = k ? await k.text() : "";
    /* ३ सेकंद थांबणे : जुन्या पानाला त्याचा जुना app.js आधी मिळावा */
    const later = async () => { await ca.put(NVK, new Response(a)); await new Promise(z => setTimeout(z, 3000)); const q = await fetch(url); if (q.ok) { await putV(new Request(url), q); await keep(); } };
    if (seen === a) { await keep(); return { res }; }
    return { res, old: 1, later };
  });
  /* मागचे काम पान दाखवल्यावरही पूर्ण होऊ देणे */
  wait(fresh.then(f => f.later && f.later()).catch(() => {}));
  const slow = new Promise(z => setTimeout(z, 1200, { old: 1 }));
  try { const f = await Promise.race([fresh, slow]); return f.old ? old : f.res; } catch (x) { return old; }
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = r.url;
  const same = new URL(u).origin === self.location.origin;

  /* खरेदी-विक्री फोल्डरचे पान : इंटरनेट ०.८ सेकंदांत उत्तर देत नसेल तर जतन केलेले पान लगेच */
  if (same && /\/pakharya\.html$/.test(new URL(u).pathname)) {
    const net = fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ca => ca.put("/pakharya.html", c)).catch(() => {}); } return res; });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(new Promise(resolve => {
      let done = false; const end = x => { if (!done && x) { done = true; resolve(x); } }, old = () => caches.match("/pakharya.html");
      const t = setTimeout(() => old().then(end), 800);
      net.then(res => { clearTimeout(t); end(res); }).catch(() => old().then(m => end(m || Response.error())));
    }));
    return;
  }
  /* मुख्य पान : आधी इंटरनेट, नसल्यास जतन केलेले */
  /* PDF / फोटो उघडताना नाही : मंद इंटरनेटवर त्याऐवजी मुख्य पान दिसत असे */
  if ((r.mode === "navigate" && !(same && /\.(pdf|jpe?g|png)$/.test(new URL(u).pathname))) || (same && /\/(index\.html)?$/.test(new URL(u).pathname))) {
    if (same && /\/(index\.html)?$/.test(new URL(u).pathname)) { e.respondWith(navPage(r, p => e.waitUntil(p))); return; }
    /* इतर पाने (गोपनीयता धोरण इ.) : इंटरनेटवरून, नसल्यास जतन केलेले */
    e.respondWith(fetch(r).then(res => put(r, res)).catch(() => oldPage(r).then(m => m || Response.error())));
    return;
  }
  /* मुख्य प्रोग्राम (app.js?v=...) व आपले फॉन्ट : आवृत्ती बदलली की नवीन नाव — म्हणून जतन केलेलेच वापरा (खूप जलद) */
  if (same && (/\/(app|pakharya|khoj)\.js$|\.webp$/.test(new URL(u).pathname) && new URL(u).search || /\/mukta-[a-z]+-\d+-normal\.woff2$/.test(new URL(u).pathname))) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => putV(r, res))));
    return;
  }
  /* फोल्डरचे प्रोग्राम (दुष्काळ मदत, संवाद, शासन निर्णय, दैनंदिनी, कलम ८५, गीता) : जतन केलेला लगेच, मागून ताजा */
  if (same && /\/(panchname|chat|suvidha|dainandini|kalam85|gita|vachak)\.js$/.test(new URL(u).pathname)) {
    const f = fetch(r).then(res => putV(r, res));
    e.waitUntil(f.catch(() => {}));
    e.respondWith(caches.match(r).then(m => m || f));
    return;
  }
  /* गावांची यादी व इतर स्वतःच्या फाईल्स : जतन केलेली लगेच, मागून नवीन आणून ठेवा */
  if (same && /\.(json|pdf)$/.test(new URL(u).pathname)) {
    e.respondWith(caches.match(r).then(m => { const f = fetch(r).then(res => put(r, res)).catch(() => m); return m || f; }));
    return;
  }
  /* आवृत्ती क्रमांक असलेल्या लायब्ररी व फॉन्ट : कायम सारख्याच — जतन केलेल्या वापरा */
  if (LIB.test(u)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => put(r, res))));
    return;
  }
  if (FONTCSS.test(u)) {
    e.respondWith(caches.match(r).then(m => { const f = fetch(r).then(res => put(r, res)).catch(() => m); return m || f; }));
    return;
  }
  /* बाकी सर्व (Firebase सर्व्हर, लॉगिन, Google मराठी टायपिंग) : थेट इंटरनेट */
});

/* 🔔 नवीन अर्जाचे नोटिफिकेशन — ॲप बंद असतानाही (Firebase Cloud Messaging कडून) */
/* घंटेवरील नंबर : आलेल्या नोटिफिकेशनची संख्या (तलाठ्याने अर्जांची यादी / घंटा उघडेपर्यंत) */
const BKEY = "/__badge";
const badgeGet = () => caches.open("tb-badge").then(c => c.match(BKEY)).then(r => r ? r.text() : "0").then(t => +t || 0).catch(() => 0);
const badgeSet = n => caches.open("tb-badge").then(c => c.put(BKEY, new Response(String(n)))).catch(() => {});
/* आलेल्या सूचनांचा तपशील (शेवटच्या ३०) : घंटा दाबल्यावर यादी दिसते. फक्त याच फोनमध्ये राहतो */
const LKEY = "/__list";
const listAdd = d => caches.open("tb-badge").then(async c => {
  let L = []; try { const r = await c.match(LKEY); L = r ? await r.json() : []; } catch (x) {}
  L.unshift({ t: d.title || "तलाठी भाऊसाहेब", b: d.body || "नवीन अर्ज आला आहे", u: d.url || "/#income", g: d.tag || "", at: Date.now() });
  await c.put(LKEY, new Response(JSON.stringify(L.slice(0, 30))));
}).catch(() => {});
let badgeQ = Promise.resolve();
const badgeAdd = d => (badgeQ = badgeQ.then(() => self.navigator.locks ? self.navigator.locks.request("tb-badge", () => badgeAdd1(d)) : badgeAdd1(d)).catch(() => {}));
async function badgeAdd1(d) {
  await listAdd(d);
  const n = (await badgeGet()) + 1;
  await badgeSet(n);
  try { if (self.navigator.setAppBadge) await self.navigator.setAppBadge(n); } catch (x) {}
  const L = await clients.matchAll({ type: "window", includeUncontrolled: true });
  L.forEach(c => c.postMessage({ tb: "badge", n }));
}

/* 🔔 नवीन अर्जाचे नोटिफिकेशन — ॲप बंद असतानाही (Firebase Cloud Messaging कडून) */
self.addEventListener("push", e => {
  let d = {};
  try { const j = e.data ? e.data.json() : {}; d = j.data || j; } catch (x) {}
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || "तलाठी भाऊसाहेब", {
      body: d.body || "नवीन अर्ज आला आहे",
      icon: "icon-192.png", badge: "badge-96.png",
      tag: d.tag || undefined, renotify: !!d.tag,
      vibrate: [200, 100, 200],
      requireInteraction: false,
      data: { url: d.url || "/#income" }
    }),
    /^tb-/.test(d.tag || "") ? Promise.resolve() : badgeAdd(d),
    /* तपासणीसाठी : उघड्या ॲपला कळवणे की Google चा संदेश या फोनपर्यंत पोहोचला */
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(L => L.forEach(c => c.postMessage({ tb: "push", tag: d.tag || "", t: Date.now() }))).catch(() => {})
  ]));
});
const SWV = "sw-8";
self.addEventListener("message", e => {
  if (e.data && e.data.tb === "ver" && e.ports && e.ports[0]) { e.ports[0].postMessage({ v: SWV }); return; }
  if (e.data && e.data.tb === "badge0") e.waitUntil(badgeSet(0).then(() => { try { return self.navigator.clearAppBadge && self.navigator.clearAppBadge(); } catch (x) {} }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/#income", self.location.origin).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(L => {
    for (const c of L) if (c.url.startsWith(self.location.origin) && "focus" in c) { if (c.navigate) c.navigate(url).catch(() => {}); return c.focus(); }
    return clients.openWindow(url);
  }));
});
