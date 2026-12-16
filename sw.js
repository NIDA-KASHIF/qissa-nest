// Lets Qissa Nest open and play stories without internet.
// Pages and stories: newest from the network, saved copy when offline. Narration: saved the first time it plays.
// After replacing an audio file under the same name, raise the number in AUDIO.
const SHELL = "qissa-nest-shell-2", AUDIO = "qissa-nest-audio-1";
const FILES = ["app.html", "index.html", "config.js", "manifest.webmanifest", "assets/fonts.css", "assets/fredoka.woff2", "assets/nunito.woff2", "assets/supabase.js", "assets/install.js", "stories/stories.js", "stories/stories2.js", "stories/stories3.js", "stories/scenes.js", "stories/scenes2.js", "stories/scenes3.js", "icons/icon.svg", "icons/icon-192.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("qissa-nest-") && n !== SHELL && n !== AUDIO).map(n => caches.delete(n)))).then(() => self.clients.claim())));

const saving = new Set();
async function narration(e) {
  const url = e.request.url, range = /^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get("range") || ""), cache = await caches.open(AUDIO), hit = await cache.match(url);
  if (!hit) {
    if (!saving.has(url)) { saving.add(url); e.waitUntil(fetch(url).then(r => r.status === 200 && cache.put(url, r)).catch(() => {}).finally(() => saving.delete(url))); }
    return fetch(e.request);
  }
  if (!range) return hit;
  const all = await hit.blob(), from = +range[1], to = Math.min(range[2] ? +range[2] : all.size - 1, all.size - 1);
  if (from > to) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${all.size}` } });
  return new Response(all.slice(from, to + 1), { status: 206, headers: { "Content-Type": "audio/mpeg", "Content-Range": `bytes ${from}-${to}/${all.size}`, "Content-Length": String(to - from + 1), "Accept-Ranges": "bytes" } });
}
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return;
  if (r.url.endsWith(".mp3")) return e.respondWith(narration(e));
  // the address can hold an email or a sign-in code, so a page is saved without what follows the ?
  const key = r.url.split(/[?#]/)[0];
  e.respondWith(fetch(r).then(res => { if (res.ok && res.type === "basic") { const copy = res.clone(); e.waitUntil(caches.open(SHELL).then(c => c.put(key, copy))); } return res; })
    .catch(async () => (await caches.match(key)) || (r.mode === "navigate" ? caches.match(self.registration.scope + "app.html") : Response.error())));
});
