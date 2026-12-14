function buildGraph(V, drop = 0.1) {
  const w = Math.ceil(Math.sqrt(V));              // lebar grid
  const adj = Array.from({ length: V }, () => []);
  let E = 0;
  for (let i = 0; i < V; i++) {
    // ruas ke kanan
    if ((i % w) + 1 < w && i + 1 < V && Math.random() >= drop) {
      adj[i].push(i + 1); adj[i + 1].push(i); E++;
    }
    // ruas ke bawah
    if (i + w < V && Math.random() >= drop) {
      adj[i].push(i + w); adj[i + w].push(i); E++;
    }
  }
  return { V, E, adj };
}

function dfsRekursif(g, start) {
  const visited = new Uint8Array(g.V);
  let count = 0;
  function kunjungi(u) {
    visited[u] = 1; count++;
    for (const v of g.adj[u]) if (!visited[v]) kunjungi(v);
  }
  kunjungi(start);
  return count;
}

function dfsIteratif(g, start) {
  const visited = new Uint8Array(g.V);
  const stack = [start];
  let count = 0;
  while (stack.length) {
    const u = stack.pop();
    if (visited[u]) continue;       // bisa ter-push lebih dari sekali
    visited[u] = 1; count++;
    for (const v of g.adj[u]) if (!visited[v]) stack.push(v);
  }
  return count;
}

function ukurWaktu(fn, g) {
  try { fn(g, 0); }
  catch (e) { if (e instanceof RangeError) return null; throw e; }
  const reps = Math.max(1, Math.ceil(200000 / (g.V + g.E + 1)));
  let best = Infinity;
  for (let t = 0; t < 5; t++) {
    const t0 = performance.now();
    for (let i = 0; i < reps; i++) fn(g, 0);
    best = Math.min(best, (performance.now() - t0) / reps);
  }
  return best;
}

document.getElementById('bench').onclick = () => {
  const sizes = document.getElementById('sizes').value
    .split(',').map(Number).filter(n => n >= 1);
  const useRec = document.getElementById('cRec').checked;
  const useIt  = document.getElementById('cIt').checked;
  const tbody = document.querySelector('#tbl tbody');
  tbody.innerHTML = '';
  const hasil = [];
  const f = t => t === undefined ? '-' : t === null ? 'stack overflow' : t.toFixed(4);

  for (const V of sizes) {
    const g = buildGraph(V);   // graf yang SAMA dipakai untuk kedua algoritma
    const rec = useRec ? ukurWaktu(dfsRekursif, g) : undefined;
    const it  = useIt  ? ukurWaktu(dfsIteratif, g) : undefined;
    hasil.push({ V, E: g.E, rec, it });
    tbody.insertRow().innerHTML =
      `<td>${V}</td><td>${g.E}</td><td>${f(rec)}</td><td>${f(it)}</td>`;
  }
  gambarGrafik(hasil);
};

function gambarGrafik(data) {
  const c = document.getElementById('chart'), x = c.getContext('2d');
  const W = c.width, H = c.height, m = 50;
  x.clearRect(0, 0, W, H);
  const maxV = Math.max(...data.map(d => d.V));
  const maxT = Math.max(...data.flatMap(d => [d.rec, d.it]).filter(t => t != null)) * 1.1;
  const X = v => m + (v / maxV) * (W - 2 * m);
  const Y = t => H - m - (t / maxT) * (H - 2 * m);

  x.strokeStyle = 'black'; x.beginPath();               // sumbu
  x.moveTo(m, m); x.lineTo(m, H - m); x.lineTo(W - m, H - m); x.stroke();
  x.fillStyle = 'black';
  x.fillText('V (simpul)', W / 2, H - 15); x.fillText('ms', 10, m);

  for (const [k, warna] of [['rec', 'orange'], ['it', 'teal']]) {
    x.strokeStyle = warna; x.beginPath();
    let mulai = false;
    for (const d of data) {
      if (d[k] == null) continue;                       // lewati overflow/tidak dipilih
      mulai ? x.lineTo(X(d.V), Y(d[k])) : x.moveTo(X(d.V), Y(d[k]));
      mulai = true;
    }
    x.stroke();
  }
}

