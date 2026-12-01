const CACHE='tangram2-sesi-final-20261201-v2';
const CORE=[
 './aulas/5ano/revisao-final-robotica-sesi.html',
 './aulas/1ano/se-liga-quimica-agro.html',
 './aulas/1ano/Se_Liga_1ano_Agro_Quimica.pdf',
 './aulas/8ano/se-liga-revisao.html',
 './aulas/8ano/Se_Liga_8ano_Revisao_Exercicios.pdf',
 './aulas/7ano/se-liga-revisao.html',
 './aulas/7ano/Se_Liga_7ano_Revisao_Exercicios.pdf',
 './aulas/6ano/se-liga-revisao.html',
 './aulas/6ano/Se_Liga_6ano_Revisao_Exercicios.pdf',
 './aulas/9ano/se-liga-revisao.html',
 './aulas/9ano/Se_Liga_9ano_Revisao_Exercicios.pdf',
  './',
  './index.html',
  './integrated-lessons.js?v=3',
  './rai-robotica-t3-v18.json',
  './style.css?v=2.0.209-rai-dialog',
  './app.js?v=20261020-deep-lessons-v7',
  './manifest.webmanifest?v=310',
  './app-icon.svg?v=310',
  './file_000000007ad0820ebb1af4cac165a68a.png?v=149',
  './hanoi/index.html',
 './circuitos/laboratorio.html',
 './circuitos/index.html',
 './circuitos/computador.html',
 './circuitos/aulas.html',
 './circuitos/glossario.html',
 './circuitos/lab-program.js?v=2',
 './circuitos/rai-lab.js?v=20261014-2',
 './circuitos/lab-workspace.js?v=20261014-2',
 './circuitos/lab-electronics.js?v=20261014-1',
 './rai-programacao-v17.json?v=20261020-deep-lessons-v7',
 './rai-mundo-digital-v17.json',
 './circuitos/laboratorio-icon.svg',
 './circuitos/circuitos-icon.svg',
 './circuitos/computador-icon.svg',
 './circuitos/programacao-icon.svg'
];

self.addEventListener('install',event=>{
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(cache=>Promise.allSettled(CORE.map(url=>cache.add(url))))
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key.startsWith('tangram2-')&&key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{if(new URL(event.request.url).pathname.endsWith('.mp3'))return;
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin) return;

  if(event.request.mode==='navigate'){
    event.respondWith(
      fetch(event.request)
        .then(response=>{
          if(response&&response.ok){
            const copy=response.clone();
            caches.open(CACHE).then(cache=>cache.put(event.request,copy));
          }
          return response;
        })
        .catch(()=>caches.match(event.request,{ignoreSearch:true})
          .then(hit=>hit||caches.match('./index.html')))
    );
    return;
  }

  const critical=/\.(?:css|js|json)$/.test(url.pathname)||url.pathname.endsWith('/hanoi/index.html');
  if(critical){
    event.respondWith(fetch(event.request).then(response=>{
      if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
      return response;
    }).catch(()=>caches.match(event.request,{ignoreSearch:true})));
    return;
  }
  event.respondWith((/\.(?:js|css)$/i.test(url.pathname)?fetch(event.request).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;}).catch(()=>caches.match(event.request,{ignoreSearch:true})):caches.match(event.request,{ignoreSearch:true}).then(hit=>hit||fetch(event.request).then(response=>{
    if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
    return response;
  }))));
});
