/** Written into dist/client/sw.js by vite.config.ts, with the list of all files of this version. */
const NAME = "mix-studio-69d177f9a23f6f22";
const FILES = [["apple-touch-icon.png","assets/analysis.worker-WDmtOkij.js","assets/chakra-petch-latin-400-normal-D7EtbySE.woff","assets/chakra-petch-latin-400-normal-SafcrIr2.woff2","assets/chakra-petch-latin-500-normal-BR1ody1F.woff2","assets/chakra-petch-latin-500-normal-CnUQnZ4D.woff","assets/chakra-petch-latin-600-normal-DQKfcdKo.woff","assets/chakra-petch-latin-600-normal-DVQm9bgb.woff2","assets/chakra-petch-latin-700-normal-CnDBPjkL.woff2","assets/chakra-petch-latin-700-normal-D1s_c2du.woff","assets/encode.worker-bLKz9gL4.js","assets/index-C9r910sZ.css","assets/index-DN0yL8tn.js","assets/jetbrains-mono-cyrillic-wght-normal-D73BlboJ.woff2","assets/jetbrains-mono-greek-wght-normal-Bw9x6K1M.woff2","assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2","assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","assets/jetbrains-mono-vietnamese-wght-normal-Bt-aOZkq.woff2","assets/keys.worker-CQoxGwpB.js","assets/mp3-BxzrsqzD.wasm","assets/song.worker-DEyrO6qo.js","icon-192.png","icon-512.png","icon-maskable.png","index.html","lizenzen.txt","manifest.webmanifest","tape.js"]].flat();

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((all) =>
        Promise.all(
          all.filter((n) => n.startsWith("mix-studio-") && n !== NAME).map((n) => caches.delete(n)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
// The user wants the new version now.
self.addEventListener("message", (e) => {
  if (e.data === "go") self.skipWaiting();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const wanted = e.request.mode === "navigate" ? "index.html" : e.request;
  e.respondWith(
    caches
      .open(NAME)
      .then((c) => c.match(wanted, { ignoreSearch: true }))
      .then((r) => r ?? fetch(e.request)),
  );
});
