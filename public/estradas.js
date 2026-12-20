// Roteamento por estradas para a página de rota do GTA 6.
//
// Como funciona:
//  1. Lê os 1024 tiles do mapa (zoom 13) no navegador e classifica cada célula de 4x4 px
//     em estrada (1), terra (2) ou água (0, intransponível). Pontes aparecem como estrada.
//  2. A grade (2048 x 2048) já vem pronta no site, em estradas.bin.gz (gerada por
//     tools/gerar_estradas.py). O botão "Refazer" ainda lê os tiles no navegador e
//     guarda o resultado no IndexedDB, caso o mapa mude antes de gerar o arquivo de novo.
//  3. Para gerar a rota: distâncias reais por estrada entre cada ponto e seus vizinhos
//     (Dijkstra limitado), ordem otimizada (vizinho mais próximo + 2-opt + Or-opt) e o
//     traçado de cada trecho pelas ruas (A*).
// Tudo pesado roda num Web Worker para não travar a página.

const Estradas = (() => {
  const Z = 13, T0 = 4064, NT = 32, CELL = 4, W = (NT * 256) / CELL; // 2048
  const URL_TILE = "https://tiles.mapgenie.io/games/grand-theft-auto-6/leonida/day-v2/{z}/{y}/{x}.jpg";
  const CHAVE = "grade-v1";
  const ARQUIVO = "estradas.bin.gz";

  // Grade pronta do site. Aceita o arquivo ainda compactado ou já descompactado pelo servidor.
  async function baixarGrade() {
    const r = await fetch(ARQUIVO); if (!r.ok) throw new Error("HTTP " + r.status);
    let buf = new Uint8Array(await r.arrayBuffer());
    if (buf[0] === 0x1f && buf[1] === 0x8b) {
      const st = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
      buf = new Uint8Array(await new Response(st).arrayBuffer());
    }
    if (buf.length !== W * W) throw new Error("grade com tamanho inesperado");
    return buf;
  }
  async function gradeDisponivel() {
    try { return await baixarGrade(); } catch (e) { console.warn("estradas.bin.gz indisponível:", e); }
    return await idbGet(CHAVE);
  }

  // ---------- código do worker ----------
  const codigoWorker = `
  const W=${W}, CELL=${CELL}, T0=${T0}, NT=${NT}, Z=${Z};
  const OFF=5, SQ=Math.SQRT2, FALLBACK=1.6;
  let grid=null;
  const DX=[1,-1,0,0,1,1,-1,-1], DY=[0,0,1,-1,1,-1,1,-1], DL=[1,1,1,1,SQ,SQ,SQ,SQ];
  const dist=new Float32Array(W*W), par=new Int32Array(W*W), stamp=new Uint32Array(W*W); let geracao=0;
  let hc=new Float64Array(1<<16), hn=new Int32Array(1<<16), hs=0;
  function push(c,n){ if(hs===hc.length){const a=new Float64Array(hs*2);a.set(hc);hc=a;const b=new Int32Array(hs*2);b.set(hn);hn=b;}
    let i=hs++; while(i>0){const p=(i-1)>>1; if(hc[p]<=c)break; hc[i]=hc[p];hn[i]=hn[p];i=p;} hc[i]=c;hn[i]=n; }
  function pop(){ const n=hn[0]; const c=hc[--hs], m=hn[hs]; let i=0;
    while(true){let l=2*i+1; if(l>=hs)break; if(l+1<hs&&hc[l+1]<hc[l])l++; if(hc[l]>=c)break; hc[i]=hc[l];hn[i]=hn[l];i=l;}
    hc[i]=c;hn[i]=m; return n; }
  const custo = c => { const t=grid[c]; return t===1?1:(t===2?OFF:0); };

  function ehEstrada(r,g,b){const mn=Math.min(r,g,b),mx=Math.max(r,g,b);return (mn>=178&&mx-mn<=34)||(r>=203&&g>=192&&b>=160);}
  function ehAgua(r,g,b){return b>r+45&&g>r+30;}

  async function construir(url){
    grid=new Uint8Array(W*W);
    const cv=new OffscreenCanvas(256,256), cx=cv.getContext('2d',{willReadFrequently:true});
    const fila=[]; for(let ty=0;ty<NT;ty++)for(let tx=0;tx<NT;tx++)fila.push([tx,ty]);
    let feitos=0, falhas=0;
    async function um(tx,ty){
      const u=url.replace('{z}',Z).replace('{x}',T0+tx).replace('{y}',T0+ty);
      let bmp; try{ const r=await fetch(u); if(!r.ok) throw 0; bmp=await createImageBitmap(await r.blob()); }catch(e){ falhas++; return; }
      cx.clearRect(0,0,256,256); cx.drawImage(bmp,0,0); const d=cx.getImageData(0,0,256,256).data;
      const n=256/CELL;
      for(let cy=0;cy<n;cy++)for(let cxx=0;cxx<n;cxx++){
        let est=0, ag=0;
        for(let py=0;py<CELL;py++)for(let px=0;px<CELL;px++){const i=((cy*CELL+py)*256+cxx*CELL+px)*4;
          const r=d[i],g=d[i+1],b=d[i+2]; if(ehEstrada(r,g,b))est++; else if(ehAgua(r,g,b))ag++;}
        const gx=tx*n+cxx, gy=ty*n+cy;
        grid[gy*W+gx] = est>=2 ? 1 : (ag>=CELL*CELL/2 ? 0 : 2);
      }
    }
    const conc=12; let idx=0;
    await Promise.all(Array.from({length:conc}, async()=>{ while(idx<fila.length){ const [tx,ty]=fila[idx++]; await um(tx,ty); feitos++;
      if(feitos%8===0) postMessage({tipo:'progresso', fase:'mapa', feito:feitos, total:fila.length}); } }));
    postMessage({tipo:'grade', grade:grid.slice(), falhas});
  }

  // Célula transitável mais próxima (pontos dentro da água, ex.: naufrágios).
  function encaixar(c){
    if(custo(c)>0) return c;
    const x0=c%W, y0=(c/W)|0;
    for(let r=1;r<80;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){
      if(Math.max(Math.abs(dx),Math.abs(dy))!==r) continue; const x=x0+dx,y=y0+dy;
      if(x<0||y<0||x>=W||y>=W) continue; const n=y*W+x; if(custo(n)>0) return n; }
    return c;
  }

  // Dijkstra a partir de src até achar k alvos (ou estourar o limite de células).
  function vizinhosPorEstrada(src, cabeca, prox, k, limite){
    geracao++; hs=0; dist[src]=0; stamp[src]=geracao; push(0,src);
    const achados=[]; let visit=0;
    while(hs>0){
      const c=pop(); const dc=dist[c];
      if(++visit>limite) break;
      for(let t=cabeca[c]; t!==-1; t=prox[t]) achados.push([t,dc]);
      if(achados.length>k) break;
      const x=c%W, y=(c/W)|0;
      for(let i=0;i<8;i++){ const nx=x+DX[i], ny=y+DY[i]; if(nx<0||ny<0||nx>=W||ny>=W) continue;
        const n=ny*W+nx, cc=custo(n); if(!cc) continue;
        const nd=dc+DL[i]*cc;
        if(stamp[n]!==geracao||nd<dist[n]){ stamp[n]=geracao; dist[n]=nd; push(nd,n); } }
    }
    return achados;
  }

  // A* entre duas células; devolve a lista de células do caminho (ou null).
  function caminho(a,b,limite){
    if(a===b) return [a];
    geracao++; hs=0; dist[a]=0; stamp[a]=geracao; par[a]=-1;
    const bx=b%W, by=(b/W)|0; const h=c=>Math.hypot((c%W)-bx,((c/W)|0)-by);
    push(h(a),a); let visit=0;
    while(hs>0){
      const c=pop(); if(c===b) break; if(++visit>limite) return null;
      const dc=dist[c], x=c%W, y=(c/W)|0;
      for(let i=0;i<8;i++){ const nx=x+DX[i], ny=y+DY[i]; if(nx<0||ny<0||nx>=W||ny>=W) continue;
        const n=ny*W+nx, cc=custo(n); if(!cc) continue;
        const nd=dc+DL[i]*cc;
        if(stamp[n]!==geracao||nd<dist[n]){ stamp[n]=geracao; dist[n]=nd; par[n]=c; push(nd+h(n),n); } }
    }
    if(stamp[b]!==geracao) return null;
    const out=[]; for(let c=b;c!==-1;c=par[c]) out.push(c); out.reverse();
    // simplifica: tira pontos alinhados
    const s=[out[0]]; for(let i=1;i<out.length-1;i++){ const p=out[i-1],q=out[i],r=out[i+1];
      if((q%W)-(p%W)!==(r%W)-(q%W) || ((q/W)|0)-((p/W)|0)!==((r/W)|0)-((q/W)|0)) s.push(q); }
    s.push(out[out.length-1]); return s;
  }

  function rota(pts, k){
    const N=pts.length, cel=new Int32Array(N);
    for(let i=0;i<N;i++){ const x=Math.min(W-1,Math.max(0,pts[i][0]|0)), y=Math.min(W-1,Math.max(0,pts[i][1]|0)); cel[i]=encaixar(y*W+x); }
    const cabeca=new Int32Array(W*W).fill(-1), prox=new Int32Array(N);
    for(let i=0;i<N;i++){ prox[i]=cabeca[cel[i]]; cabeca[cel[i]]=i; }
    const M=Array.from({length:N},()=>new Map());
    for(let i=0;i<N;i++){
      for(const [j,d] of vizinhosPorEstrada(cel[i],cabeca,prox,k,400000)) if(j!==i){
        if(!M[i].has(j)||M[i].get(j)>d) M[i].set(j,d);
        if(!M[j].has(i)||M[j].get(i)>d) M[j].set(i,d); }
      if(i%20===0) postMessage({tipo:'progresso', fase:'distancias', feito:i, total:N});
    }
    const ex=i=>cel[i]%W, ey=i=>(cel[i]/W)|0;
    const D=(a,b)=>{ if(a===b) return 0; const v=M[a].get(b); return v!==undefined?v:Math.hypot(ex(a)-ex(b),ey(a)-ey(b))*FALLBACK; };
    postMessage({tipo:'progresso', fase:'ordem', feito:0, total:1});
    let ord=vizinhoMaisProximo(N,D); const nn=comprimento(ord,D);
    ord=doisOpt(ord,D,4000); ord=orOpt(ord,D,3000); ord=doisOpt(ord,D,1500);
    const total=comprimento(ord,D);
    const trechos=[];
    for(let i=1;i<ord.length;i++){
      const p=caminho(cel[ord[i-1]],cel[ord[i]],3000000);
      trechos.push(p ? Int32Array.from(p) : null);
      if(i%20===0) postMessage({tipo:'progresso', fase:'tracado', feito:i, total:ord.length});
    }
    postMessage({tipo:'rota', ordem:ord, trechos, total, nn});
  }

  function comprimento(o,D){let t=0;for(let i=1;i<o.length;i++)t+=D(o[i-1],o[i]);return t;}
  function vizinhoMaisProximo(N,D){ const u=new Uint8Array(N), o=[0]; u[0]=1;
    for(let k=1;k<N;k++){ const a=o[o.length-1]; let b=-1,bd=Infinity; for(let j=1;j<N;j++) if(!u[j]){const d=D(a,j); if(d<bd){bd=d;b=j;}} u[b]=1; o.push(b);} return o; }
  function doisOpt(o,D,ms){ const n=o.length,t0=Date.now(); let m=true;
    while(m&&Date.now()-t0<ms){ m=false;
      for(let i=0;i<n-2;i++){ if((i&31)===0&&Date.now()-t0>ms)break;
        for(let k=i+2;k<n;k++){ const a=D(o[i],o[i+1])+(k+1<n?D(o[k],o[k+1]):0), b=D(o[i],o[k])+(k+1<n?D(o[i+1],o[k+1]):0);
          if(b<a-1e-9){ for(let x=i+1,y=k;x<y;x++,y--){const t=o[x];o[x]=o[y];o[y]=t;} m=true; } } } }
    return o; }
  function orOpt(o,D,ms){ const t0=Date.now(); let m=true;
    while(m&&Date.now()-t0<ms){ m=false;
      for(let tam=1;tam<=3;tam++) for(let i=1;i+tam-1<o.length;i++){ if((i&15)===0&&Date.now()-t0>ms)break;
        const f=i+tam-1, an=o[i-1], pr=f+1<o.length?o[f+1]:-1, a=o[i], b=o[f];
        const ganho=D(an,a)+(pr>=0?D(b,pr)-D(an,pr):0);
        const bloco=o.slice(i,f+1), resto=o.slice(0,i).concat(o.slice(f+1));
        let bp=-1, bc=ganho-1e-9, inv=false;
        for(let j=0;j<resto.length;j++){ const x=resto[j], y=j+1<resto.length?resto[j+1]:-1, base=y>=0?D(x,y):0;
          const c1=D(x,a)+(y>=0?D(b,y):0)-base, c2=D(x,b)+(y>=0?D(a,y):0)-base;
          if(c1<bc){bc=c1;bp=j;inv=false;} if(c2<bc){bc=c2;bp=j;inv=true;} }
        if(bp>=0){ if(inv)bloco.reverse(); o.length=0; o.push(...resto.slice(0,bp+1),...bloco,...resto.slice(bp+1)); m=true; } } }
    return o; }

  onmessage = async e => { const m=e.data;
    try{
      if(m.tipo==='construir') await construir(m.url);
      else if(m.tipo==='carregar'){ grid=m.grade; postMessage({tipo:'pronto'}); }
      else if(m.tipo==='rota') rota(m.pontos, m.k||8);
    }catch(err){ postMessage({tipo:'erro', msg:String(err&&err.message||err)}); } };
  `;

  // ---------- IndexedDB ----------
  const abrir = () => new Promise((res, rej) => { const r = indexedDB.open("gta6rota", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  async function idbGet(k) { const db = await abrir(); return new Promise(res => { const q = db.transaction("kv").objectStore("kv").get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); }
  async function idbSet(k, v) { const db = await abrir(); return new Promise(res => { const t = db.transaction("kv", "readwrite"); t.objectStore("kv").put(v, k); t.oncomplete = () => res(); }); }
  async function idbDel(k) { const db = await abrir(); return new Promise(res => { const t = db.transaction("kv", "readwrite"); t.objectStore("kv").delete(k); t.oncomplete = () => res(); }); }

  // ---------- API ----------
  let worker = null, pronto = false, ouvinte = null, gradeAtual = null;
  function novoWorker() {
    if (worker) worker.terminate();
    worker = new Worker(URL.createObjectURL(new Blob([codigoWorker], { type: "text/javascript" })));
    worker.onmessage = e => ouvinte && ouvinte(e.data);
  }
  const esperar = (filtro, aoProgresso) => new Promise((res, rej) => {
    ouvinte = m => { if (m.tipo === "progresso") aoProgresso && aoProgresso(m); else if (m.tipo === "erro") rej(new Error(m.msg)); else if (filtro(m)) res(m); };
  });

  // latlng -> célula da grade, usando a projeção do próprio Leaflet no zoom 13
  const paraCelula = (map, lat, lng) => { const p = map.project(L.latLng(lat, lng), Z); return [(p.x - T0 * 256) / CELL, (p.y - T0 * 256) / CELL]; };
  const deCelula = (map, c) => { const x = (c % W) * CELL + CELL / 2 + T0 * 256, y = Math.floor(c / W) * CELL + CELL / 2 + T0 * 256; return map.unproject(L.point(x, y), Z); };

  return {
    get pronto() { return pronto; },
    async iniciarDoCache() {
      const g = await gradeDisponivel(); if (!g) return false; gradeAtual = g;
      novoWorker(); const p = esperar(m => m.tipo === "pronto"); worker.postMessage({ tipo: "carregar", grade: g }); await p; pronto = true; return true;
    },
    async construir(aoProgresso) {
      novoWorker(); const p = esperar(m => m.tipo === "grade", aoProgresso);
      worker.postMessage({ tipo: "construir", url: URL_TILE });
      const m = await p; await idbSet(CHAVE, m.grade); gradeAtual = m.grade;
      const p2 = esperar(x => x.tipo === "pronto"); worker.postMessage({ tipo: "carregar", grade: m.grade }); await p2;
      pronto = true; return m.falhas;
    },
    async apagarCache() { await idbDel(CHAVE); pronto = false; if (worker) worker.terminate(); worker = null; },
    // pontos: [[lat,lng], ...] com o início na posição 0
    async rota(map, pontos, aoProgresso) {
      const p = esperar(m => m.tipo === "rota", aoProgresso);
      worker.postMessage({ tipo: "rota", pontos: pontos.map(([a, b]) => paraCelula(map, a, b)) });
      const r = await p;
      return { ordem: r.ordem, total: r.total, nn: r.nn, trechos: r.trechos.map(t => t ? Array.from(t, c => deCelula(map, c)) : null) };
    },
    // Para depurar: desenha a grade sobre o mapa
    async camadaGrade(map) {
      const g = gradeAtual; if (!g) return null;
      const cv = document.createElement("canvas"); cv.width = W; cv.height = W; const cx = cv.getContext("2d"); const im = cx.createImageData(W, W);
      for (let i = 0; i < g.length; i++) { const t = g[i]; if (t === 1) { im.data[i * 4] = 255; im.data[i * 4 + 1] = 60; im.data[i * 4 + 2] = 160; im.data[i * 4 + 3] = 220; } else if (t === 0) { im.data[i * 4 + 2] = 120; im.data[i * 4 + 3] = 70; } }
      cx.putImageData(im, 0, 0);
      const nw = map.unproject(L.point(T0 * 256, T0 * 256), Z), se = map.unproject(L.point((T0 + NT) * 256, (T0 + NT) * 256), Z);
      return L.imageOverlay(cv.toDataURL(), L.latLngBounds(nw, se), { opacity: .75 });
    },
  };
})();