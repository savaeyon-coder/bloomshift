/* Bloomshift — puzzle HTML5 originale. © SAVAELYON. Tutti i diritti riservati. */
(function () {
  "use strict";

  /* ---------------- Configurazione ---------------- */
  var LEVELS = [
    { cols: 6, rows: 6, colors: 4, moves: 16, target: 900 },
    { cols: 6, rows: 6, colors: 4, moves: 15, target: 1300 },
    { cols: 6, rows: 7, colors: 5, moves: 16, target: 1600 },
    { cols: 7, rows: 7, colors: 5, moves: 17, target: 2000, rocks: 2 },
    { cols: 7, rows: 7, colors: 5, moves: 17, target: 2400, rocks: 3, ice: 3 },
    { cols: 7, rows: 8, colors: 5, moves: 18, target: 2800, rocks: 3, ice: 5 },
    { cols: 7, rows: 8, colors: 6, moves: 18, target: 3000, rocks: 4, ice: 5 },
    { cols: 7, rows: 8, colors: 6, moves: 18, target: 3400, rocks: 5, ice: 6 },
    { cols: 8, rows: 8, colors: 6, moves: 20, target: 3800, rocks: 5, ice: 8 },
    { cols: 8, rows: 8, colors: 6, moves: 20, target: 4300, rocks: 6, ice: 8 },
    { cols: 8, rows: 9, colors: 6, moves: 21, target: 4700, rocks: 7, ice: 10 },
    { cols: 8, rows: 9, colors: 6, moves: 22, target: 5200, rocks: 8, ice: 12 }
  ];

  var PALETTE = [
    { main: "#ff6f7d", dark: "#b8324a", light: "#ffc1c8", shape: "round" },
    { main: "#ffc23d", dark: "#c07f0c", light: "#ffe6a3", shape: "star" },
    { main: "#4fc3f7", dark: "#1d6fa5", light: "#c3ecff", shape: "drop" },
    { main: "#b388ff", dark: "#6a3fc0", light: "#e2d4ff", shape: "diamond" },
    { main: "#7bd66a", dark: "#3a8a31", light: "#d2f5c8", shape: "leaf" },
    { main: "#ff9a4d", dark: "#c25a16", light: "#ffd6b5", shape: "hex" }
  ];

  var STR = {
    it: {
      level: "Livello", goal: "Obiettivo", moves: "Mosse",
      hint: "Trascina una riga o una colonna per farla scorrere. Allinea 3 o più fiori uguali.",
      support: "Supporta il progetto", supportTitle: "Supporta il progetto",
      supportText: "Bloomshift è gratuito. Se ti piace, puoi sostenere SAVAELYON con una donazione in USDC.",
      supportNote: "Invia solo USDC sulla rete indicata. Controlla sempre l'indirizzo prima di inviare.",
      copy: "Copia", copied: "Copiato!", visitStore: "Visita la vetrina SAVAELYON", close: "Chiudi",
      tagline: "Fai scorrere righe e colonne, allinea i fiori e fai fiorire il giardino. 12 livelli, combo a cascata e boccioli speciali.",
      how1: "Trascina con mouse o dito su un fiore: la riga o la colonna scorre e i fiori rientrano dal lato opposto.",
      how2: "Tre o più fiori uguali in fila fioriscono. Quattro creano un Bocciolo che sboccia su tutta la riga o colonna; cinque o più creano un Fiore Solare che elimina un colore.",
      how3: "Le rocce si rompono con una fioritura vicina, il ghiaccio si scioglie facendo fiorire il fiore che copre. Raggiungi l'obiettivo prima di finire le mosse.",
      play: "Gioca", continue: "Continua", levels: "Livelli", paused: "Pausa", resume: "Riprendi", restart: "Ricomincia livello", menu: "Menu",
      win: "Livello completato!", lose: "Mosse finite", loseText: "Non hai raggiunto l'obiettivo. Riprova: il giardino ha bisogno di te.",
      next: "Livello successivo", retry: "Riprova", score: "Punteggio", bonus: "Bonus mosse", best: "Record", newBest: "Nuovo record!",
      allDone: "Giardino in piena fioritura!", allDoneText: "Hai completato tutti i 12 livelli di Bloomshift. Grazie per aver giocato!",
      playAgain: "Gioca ancora", combo: "Combo x", shuffle: "Nessuna mossa utile: giardino rimescolato", locked: "Bloccato",
      sound: "Suono", pause: "Pausa", langBtn: "EN"
    },
    en: {
      level: "Level", goal: "Goal", moves: "Moves",
      hint: "Drag a row or a column to slide it. Line up 3 or more matching flowers.",
      support: "Support the project", supportTitle: "Support the project",
      supportText: "Bloomshift is free. If you enjoy it, you can support SAVAELYON with a USDC donation.",
      supportNote: "Send only USDC on the network shown. Always double-check the address before sending.",
      copy: "Copy", copied: "Copied!", visitStore: "Visit the SAVAELYON store", close: "Close",
      tagline: "Slide rows and columns, line up flowers and make the garden bloom. 12 levels, cascade combos and special buds.",
      how1: "Drag with mouse or finger on a flower: the row or column slides and flowers wrap around to the other side.",
      how2: "Three or more matching flowers in a line bloom. Four create a Bud that blooms across its whole row or column; five or more create a Sunflower that clears one colour.",
      how3: "Rocks break when a bloom happens next to them, ice melts when the flower under it blooms. Reach the goal before you run out of moves.",
      play: "Play", continue: "Continue", levels: "Levels", paused: "Paused", resume: "Resume", restart: "Restart level", menu: "Menu",
      win: "Level complete!", lose: "Out of moves", loseText: "You didn't reach the goal. Try again: the garden needs you.",
      next: "Next level", retry: "Try again", score: "Score", bonus: "Moves bonus", best: "Best", newBest: "New best!",
      allDone: "The garden is in full bloom!", allDoneText: "You completed all 12 Bloomshift levels. Thanks for playing!",
      playAgain: "Play again", combo: "Combo x", shuffle: "No useful move: garden reshuffled", locked: "Locked",
      sound: "Sound", pause: "Pause", langBtn: "IT"
    }
  };

  var STORE = "bloomshift.v1";
  var save = { best: 0, unlocked: 1, stars: {}, sound: true, lang: null };
  try {
    var raw = localStorage.getItem(STORE);
    if (raw) { var p = JSON.parse(raw); for (var k in p) if (k in save) save[k] = p[k]; }
  } catch (e) {}
  if (!save.lang) save.lang = (navigator.language || "it").toLowerCase().indexOf("it") === 0 ? "it" : "en";
  function persist() { try { localStorage.setItem(STORE, JSON.stringify(save)); } catch (e) {} }
  function t(key) { return STR[save.lang][key] || key; }

  /* ---------------- DOM ---------------- */
  var $ = function (id) { return document.getElementById(id); };
  var canvas = $("board"), ctx = canvas.getContext("2d");
  var overlay = $("overlay"), panelTitle = $("panelTitle"), panelText = $("panelText"), panelButtons = $("panelButtons");
  var panelStars = $("panelStars"), levelSelect = $("levelSelect"), panelBest = $("panelBest");
  var supportOverlay = $("supportOverlay");

  /* ---------------- Audio (WebAudio, generato) ---------------- */
  var AudioFX = {
    ctx: null,
    init: function () {
      if (!this.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    },
    tone: function (freq, dur, type, vol, slide, delay) {
      if (!save.sound || !this.ctx) return;
      var c = this.ctx, t0 = c.currentTime + (delay || 0);
      var o = c.createOscillator(), g = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(freq, t0);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    },
    slide: function () { this.tone(320, 0.12, "triangle", 0.08, 520); },
    bloom: function (combo) {
      var base = 440 * Math.pow(1.122, Math.min(combo, 8));
      this.tone(base, 0.18, "sine", 0.16);
      this.tone(base * 1.25, 0.2, "sine", 0.12, 0, 0.05);
      this.tone(base * 1.5, 0.24, "triangle", 0.08, 0, 0.1);
    },
    special: function () { this.tone(600, 0.3, "sawtooth", 0.05, 1200); this.tone(900, 0.3, "sine", 0.1, 1500, 0.05); },
    crack: function () { this.tone(180, 0.12, "square", 0.05, 90); },
    click: function () { this.tone(660, 0.06, "sine", 0.08); },
    win: function () { var n = [523, 659, 784, 1046]; for (var i = 0; i < n.length; i++) this.tone(n[i], 0.3, "triangle", 0.14, 0, i * 0.12); },
    lose: function () { var n = [392, 330, 262]; for (var i = 0; i < n.length; i++) this.tone(n[i], 0.35, "sine", 0.12, 0, i * 0.16); }
  };

  /* ---------------- Stato ---------------- */
  var state = "menu"; // menu | playing | paused | levelend | support
  var levelIndex = 0, level = LEVELS[0];
  var grid = [];            // grid[r][c] = {kind:'flower'|'rock', color, special:null|'lineH'|'lineV'|'sun', ice:bool}
  var cols = 6, rows = 6;
  var score = 0, runScore = 0, movesLeft = 0, levelStartRun = 0;
  var busy = false;
  var anim = null;          // animazione in corso
  var particles = [];
  var floats = [];
  var cell = 60, ox = 0, oy = 0, dpr = 1, pad = 10;
  var drag = null;
  var hintTimer = 0, hintMove = null;
  var shake = 0;

  function rnd(n) { return Math.floor(Math.random() * n); }
  function flower(color) { return { kind: "flower", color: color, special: null, ice: false }; }

  /* ---------------- Logica griglia ---------------- */
  function inBounds(r, c) { return r >= 0 && c >= 0 && r < rows && c < cols; }
  function isMatchable(t) { return t && t.kind === "flower"; }

  function findMatches(g) {
    var matched = {}, groups = [];
    function scan(lines) {
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i], run = [];
        for (var j = 0; j <= line.length; j++) {
          var cellp = line[j];
          var tl = cellp ? g[cellp[0]][cellp[1]] : null;
          var prev = run.length ? g[run[run.length - 1][0]][run[run.length - 1][1]] : null;
          if (cellp && isMatchable(tl) && (!run.length || prev.color === tl.color)) { run.push(cellp); continue; }
          if (run.length >= 3) groups.push(run.slice());
          run = [];
          if (cellp && isMatchable(tl)) run.push(cellp);
        }
      }
    }
    var rowLines = [], colLines = [], r, c;
    for (r = 0; r < rows; r++) { var L = []; for (c = 0; c < cols; c++) L.push([r, c]); rowLines.push(L); }
    for (c = 0; c < cols; c++) { var C = []; for (r = 0; r < rows; r++) C.push([r, c]); colLines.push(C); }
    scan(rowLines); scan(colLines);
    groups.forEach(function (gp) { gp.forEach(function (p) { matched[p[0] + "," + p[1]] = true; }); });
    // orientamento per i gruppi
    var oriented = groups.map(function (gp) {
      var horiz = gp.every(function (p) { return p[0] === gp[0][0]; });
      return { cells: gp, horiz: horiz };
    });
    return { matched: matched, groups: oriented };
  }

  function cloneGrid(g) { return g.map(function (row) { return row.map(function (t) { return t ? { kind: t.kind, color: t.color, special: t.special, ice: t.ice } : null; }); }); }

  function shiftRow(g, r, d) {
    var row = g[r];
    if (d > 0) row.unshift(row.pop()); else row.push(row.shift());
  }
  function shiftCol(g, c, d) {
    var col = [];
    for (var r = 0; r < rows; r++) col.push(g[r][c]);
    if (d > 0) col.unshift(col.pop()); else col.push(col.shift());
    for (r = 0; r < rows; r++) g[r][c] = col[r];
  }

  function hasAnyMove() {
    for (var r = 0; r < rows; r++) for (var d = -1; d <= 1; d += 2) {
      var g = cloneGrid(grid); shiftRow(g, r, d);
      if (findMatches(g).groups.length || hasSpecial(g, "row", r)) return { axis: "row", index: r, dir: d };
    }
    for (var c = 0; c < cols; c++) for (d = -1; d <= 1; d += 2) {
      g = cloneGrid(grid); shiftCol(g, c, d);
      if (findMatches(g).groups.length || hasSpecial(g, "col", c)) return { axis: "col", index: c, dir: d };
    }
    // attivare uno speciale toccandolo è sempre una mossa
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) { var t = grid[r][c]; if (t && t.special && !t.ice) return { axis: "tap", index: r, col: c }; }
    return null;
  }
  function hasSpecial(g, axis, i) {
    if (axis === "row") { for (var c = 0; c < cols; c++) { var t = g[i][c]; if (t && t.special && !t.ice) return true; } }
    else { for (var r = 0; r < rows; r++) { t = g[r][i]; if (t && t.special && !t.ice) return true; } }
    return false;
  }

  function generateLevel(idx) {
    level = LEVELS[idx]; cols = level.cols; rows = level.rows;
    var tries = 0;
    do {
      grid = [];
      for (var r = 0; r < rows; r++) {
        var row = [];
        for (var c = 0; c < cols; c++) {
          var color, guard = 0;
          do {
            color = rnd(level.colors); guard++;
          } while (guard < 30 && ((c >= 2 && row[c - 1].kind === "flower" && row[c - 1].color === color && row[c - 2].kind === "flower" && row[c - 2].color === color) ||
                   (r >= 2 && grid[r - 1][c].color === color && grid[r - 2][c].color === color)));
          row.push(flower(color));
        }
        grid.push(row);
      }
      placeObstacles(level.rocks || 0, "rock");
      placeObstacles(level.ice || 0, "ice");
      tries++;
    } while ((!hasAnyMove() || findMatches(grid).groups.length) && tries < 60);
  }

  function placeObstacles(n, type) {
    var placed = 0, guard = 0;
    while (placed < n && guard++ < 300) {
      var r = 1 + rnd(rows - 2), c = rnd(cols);
      var t = grid[r][c];
      if (!t || t.kind === "rock" || t.ice) continue;
      if (type === "rock") grid[r][c] = { kind: "rock", color: -1, special: null, ice: false };
      else t.ice = true;
      placed++;
    }
  }

  function reshuffle() {
    var items = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) { var t = grid[r][c]; if (t && t.kind === "flower") items.push({ color: t.color, special: t.special }); }
    var tries = 0;
    do {
      for (var i = items.length - 1; i > 0; i--) { var j = rnd(i + 1); var tmp = items[i]; items[i] = items[j]; items[j] = tmp; }
      var k = 0;
      for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) { t = grid[r][c]; if (t && t.kind === "flower") { t.color = items[k].color; t.special = items[k].special; k++; } }
      tries++;
    } while ((!hasAnyMove() || findMatches(grid).groups.length) && tries < 80);
    showToast(t("shuffle"));
  }

  /* ---------------- Risoluzione ---------------- */
  // Restituisce lista di passi; modifica la griglia. Ogni passo: {cleared:[{r,c,tile}], spawned:[{r,c,special}], falls:[{from,to,c}], news:[{r,c,tile}], cracked:[..]}
  function resolveAll(triggerSpecials) {
    var steps = [], combo = 0, gained = 0;
    var pending = triggerSpecials ? triggerSpecials.slice() : [];
    while (true) {
      var m = findMatches(grid);
      var toClear = {};
      Object.keys(m.matched).forEach(function (key) { toClear[key] = true; });
      var activated = [];
      pending.forEach(function (p) { activated.push(p); });
      pending = [];
      // speciali coinvolti in match
      Object.keys(toClear).forEach(function (key) {
        var rc = key.split(","), tt = grid[+rc[0]][+rc[1]];
        if (tt && tt.special && !tt.ice) activated.push({ r: +rc[0], c: +rc[1] });
      });
      if (!Object.keys(toClear).length && !activated.length) break;
      combo++;
      var seenAct = {};
      var queue = activated.slice();
      while (queue.length) {
        var a = queue.shift(), key = a.r + "," + a.c;
        if (seenAct[key]) continue;
        var sp = grid[a.r][a.c];
        if (!sp || !sp.special) continue;
        seenAct[key] = true;
        var area = specialArea(sp, a.r, a.c);
        area.forEach(function (p) {
          var k2 = p[0] + "," + p[1];
          toClear[k2] = true;
          var t2 = grid[p[0]][p[1]];
          if (t2 && t2.special && !t2.ice && !seenAct[k2]) queue.push({ r: p[0], c: p[1] });
        });
        toClear[key] = true;
      }

      // creazione speciali
      var spawns = [];
      m.groups.forEach(function (gp) {
        if (gp.cells.length < 4) return;
        var spot = null;
        for (var i = 0; i < gp.cells.length; i++) { var p = gp.cells[i]; if (!seenAct[p[0] + "," + p[1]] && !grid[p[0]][p[1]].special) { spot = p; break; } }
        if (!spot) spot = gp.cells[Math.floor(gp.cells.length / 2)];
        var type = gp.cells.length >= 5 ? "sun" : (gp.horiz ? "lineV" : "lineH");
        if (seenAct[spot[0] + "," + spot[1]]) return;
        spawns.push({ r: spot[0], c: spot[1], special: type, color: grid[spot[0]][spot[1]].color });
      });

      var cleared = [], cracked = [], rocksBroken = [];
      var spawnKeys = {};
      spawns.forEach(function (s) { spawnKeys[s.r + "," + s.c] = s; });
      Object.keys(toClear).forEach(function (key) {
        var rc = key.split(",").map(Number), r = rc[0], c = rc[1], tl = grid[r][c];
        if (!tl) return;
        if (tl.kind === "rock") return;
        if (spawnKeys[key]) return;
        if (tl.ice) { cracked.push({ r: r, c: c }); tl.ice = false; return; }
        cleared.push({ r: r, c: c, color: tl.color, special: tl.special });
      });
      // rocce adiacenti a fiori eliminati o ghiaccio rotto
      var near = cleared.concat(cracked);
      var rockSet = {};
      near.forEach(function (p) {
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
          var r = p.r + d[0], c = p.c + d[1];
          if (inBounds(r, c) && grid[r][c] && grid[r][c].kind === "rock") rockSet[r + "," + c] = true;
        });
      });
      Object.keys(rockSet).forEach(function (key) { var rc = key.split(",").map(Number); rocksBroken.push({ r: rc[0], c: rc[1] }); });

      cleared.forEach(function (p) { grid[p.r][p.c] = null; });
      rocksBroken.forEach(function (p) { grid[p.r][p.c] = null; });
      spawns.forEach(function (s) { grid[s.r][s.c] = { kind: "flower", color: s.color, special: s.special, ice: false }; });

      var pts = (cleared.length * 20 + cracked.length * 10 + rocksBroken.length * 40) * combo + (Object.keys(seenAct).length * 60) + spawns.length * 50;
      gained += pts;

      var fall = applyGravity();
      steps.push({ cleared: cleared, cracked: cracked, rocks: rocksBroken, spawns: spawns, falls: fall.falls, news: fall.news, combo: combo, pts: pts, activated: Object.keys(seenAct).length });
      if (combo > 30) break;
    }
    return { steps: steps, gained: gained };
  }

  function specialArea(sp, r, c) {
    var out = [], i;
    if (sp.special === "lineH") { for (i = 0; i < cols; i++) out.push([r, i]); }
    else if (sp.special === "lineV") { for (i = 0; i < rows; i++) out.push([i, c]); }
    else if (sp.special === "sun") {
      var color = sp.color;
      // il colore più frequente se il solare viene attivato da solo
      for (i = 0; i < rows; i++) for (var j = 0; j < cols; j++) { var t = grid[i][j]; if (t && t.kind === "flower" && t.color === color && !(i === r && j === c)) out.push([i, j]); }
    }
    return out;
  }

  function applyGravity() {
    var falls = [], news = [];
    for (var c = 0; c < cols; c++) {
      var r = rows - 1;
      while (r >= 0) {
        if (grid[r][c] && grid[r][c].kind === "rock") { r--; continue; }
        // segmento da r fino alla roccia sopra o cima
        var bottom = r, top = r;
        while (top - 1 >= 0 && !(grid[top - 1][c] && grid[top - 1][c].kind === "rock")) top--;
        var write = bottom;
        for (var rr = bottom; rr >= top; rr--) {
          if (grid[rr][c]) {
            if (write !== rr) { grid[write][c] = grid[rr][c]; grid[rr][c] = null; falls.push({ c: c, from: rr, to: write }); }
            write--;
          }
        }
        var spawnIdx = 0;
        for (rr = write; rr >= top; rr--) {
          var nt = flower(rnd(level.colors));
          grid[rr][c] = nt;
          spawnIdx++;
          news.push({ c: c, r: rr, from: top - spawnIdx, color: nt.color });
        }
        r = top - 1;
      }
    }
    return { falls: falls, news: news };
  }

  /* ---------------- Rendering ---------------- */
  function resize() {
    var wrap = $("boardWrap");
    var availW = wrap.clientWidth, availH = wrap.clientHeight;
    var c = Math.floor(Math.min((availW - 4) / cols, (availH - 4) / rows));
    c = Math.max(24, Math.min(c, 84));
    cell = c;
    var w = cols * cell + pad * 2, h = rows * cell + pad * 2;
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ox = pad; oy = pad;
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function drawBackground(w, h) {
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#1f4639"); g.addColorStop(1, "#132e27");
    ctx.fillStyle = g; roundRect(0, 0, w, h, 18); ctx.fill();
    ctx.strokeStyle = "rgba(246,196,83,.35)"; ctx.lineWidth = 2; roundRect(1, 1, w - 2, h - 2, 17); ctx.stroke();
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      ctx.fillStyle = (r + c) % 2 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.08)";
      roundRect(ox + c * cell + 2, oy + r * cell + 2, cell - 4, cell - 4, cell * 0.16); ctx.fill();
    }
  }

  function petal(cx, cy, rx, ry, rot, color) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
    ctx.beginPath(); ctx.ellipse(0, -ry * 0.9, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill(); ctx.restore();
  }

  function drawFlower(cx, cy, s, tl, scale, alpha) {
    var p = PALETTE[tl.color] || PALETTE[0];
    ctx.save();
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.translate(cx, cy); ctx.scale(scale || 1, scale || 1);
    var R = s * 0.36;
    // ombra
    ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(0, s * 0.08, R * 1.15, R * 1.05, 0, 0, Math.PI * 2); ctx.fill();
    var i, n;
    if (p.shape === "round") {
      for (i = 0; i < 6; i++) petal(0, 0, R * 0.42, R * 0.62, i * Math.PI / 3, p.dark);
      for (i = 0; i < 6; i++) petal(0, 0, R * 0.36, R * 0.56, i * Math.PI / 3, p.main);
    } else if (p.shape === "star") {
      ctx.beginPath();
      for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? R * 0.5 : R * 1.08; ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); }
      ctx.closePath(); ctx.fillStyle = p.dark; ctx.fill();
      ctx.save(); ctx.scale(0.86, 0.86); ctx.fillStyle = p.main; ctx.fill(); ctx.restore();
    } else if (p.shape === "drop") {
      ctx.beginPath(); ctx.moveTo(0, -R * 1.15); ctx.bezierCurveTo(R * 1.1, -R * 0.1, R * 0.95, R * 0.95, 0, R * 0.95);
      ctx.bezierCurveTo(-R * 0.95, R * 0.95, -R * 1.1, -R * 0.1, 0, -R * 1.15); ctx.closePath();
      ctx.fillStyle = p.dark; ctx.fill();
      ctx.save(); ctx.scale(0.84, 0.84); ctx.fillStyle = p.main; ctx.fill(); ctx.restore();
    } else if (p.shape === "diamond") {
      ctx.beginPath(); ctx.moveTo(0, -R * 1.1); ctx.lineTo(R * 0.95, 0); ctx.lineTo(0, R * 1.1); ctx.lineTo(-R * 0.95, 0); ctx.closePath();
      ctx.fillStyle = p.dark; ctx.fill();
      ctx.save(); ctx.scale(0.8, 0.8); ctx.fillStyle = p.main; ctx.fill(); ctx.restore();
    } else if (p.shape === "leaf") {
      ctx.save(); ctx.rotate(-Math.PI / 4);
      ctx.beginPath(); ctx.moveTo(0, -R * 1.15); ctx.quadraticCurveTo(R * 1.1, -R * 0.2, 0, R * 1.15); ctx.quadraticCurveTo(-R * 1.1, -R * 0.2, 0, -R * 1.15);
      ctx.fillStyle = p.dark; ctx.fill(); ctx.save(); ctx.scale(0.82, 0.86); ctx.fillStyle = p.main; ctx.fill(); ctx.restore();
      ctx.strokeStyle = p.light; ctx.lineWidth = s * 0.035; ctx.beginPath(); ctx.moveTo(0, -R * 0.8); ctx.lineTo(0, R * 0.8); ctx.stroke();
      ctx.restore();
    } else {
      ctx.beginPath();
      for (i = 0; i < 6; i++) { a = Math.PI / 6 + i * Math.PI / 3; ctx.lineTo(Math.cos(a) * R * 1.08, Math.sin(a) * R * 1.08); }
      ctx.closePath(); ctx.fillStyle = p.dark; ctx.fill();
      ctx.save(); ctx.scale(0.82, 0.82); ctx.fillStyle = p.main; ctx.fill(); ctx.restore();
    }
    // riflesso
    ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(-R * 0.3, -R * 0.38, R * 0.2, R * 0.12, -0.6, 0, Math.PI * 2); ctx.fill();
    // centro
    if (p.shape !== "leaf") { ctx.fillStyle = p.light; ctx.beginPath(); ctx.arc(0, 0, R * 0.26, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = p.dark; ctx.beginPath(); ctx.arc(0, 0, R * 0.12, 0, Math.PI * 2); ctx.fill(); }

    if (tl.special === "lineH" || tl.special === "lineV") {
      ctx.strokeStyle = "#fffbe8"; ctx.lineWidth = s * 0.06; ctx.lineCap = "round";
      ctx.shadowColor = "#fff3b0"; ctx.shadowBlur = s * 0.2;
      ctx.beginPath();
      if (tl.special === "lineH") { ctx.moveTo(-s * 0.42, 0); ctx.lineTo(s * 0.42, 0); ctx.moveTo(-s * 0.42, 0); ctx.lineTo(-s * 0.3, -s * 0.09); ctx.moveTo(-s * 0.42, 0); ctx.lineTo(-s * 0.3, s * 0.09); ctx.moveTo(s * 0.42, 0); ctx.lineTo(s * 0.3, -s * 0.09); ctx.moveTo(s * 0.42, 0); ctx.lineTo(s * 0.3, s * 0.09); }
      else { ctx.moveTo(0, -s * 0.42); ctx.lineTo(0, s * 0.42); ctx.moveTo(0, -s * 0.42); ctx.lineTo(-s * 0.09, -s * 0.3); ctx.moveTo(0, -s * 0.42); ctx.lineTo(s * 0.09, -s * 0.3); ctx.moveTo(0, s * 0.42); ctx.lineTo(-s * 0.09, s * 0.3); ctx.moveTo(0, s * 0.42); ctx.lineTo(s * 0.09, s * 0.3); }
      ctx.stroke(); ctx.shadowBlur = 0;
    } else if (tl.special === "sun") {
      var tt = performance.now() / 600;
      ctx.save(); ctx.rotate(tt);
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = s * 0.045;
      for (i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.moveTo(0, -s * 0.3); ctx.lineTo(0, -s * 0.46); ctx.stroke(); }
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = s * 0.04;
      ctx.beginPath(); ctx.arc(0, 0, s * 0.27, 0, Math.PI * 2); ctx.stroke();
    }
    if (tl.ice) {
      ctx.fillStyle = "rgba(190,235,255,.55)"; roundRect(-s * 0.46, -s * 0.46, s * 0.92, s * 0.92, s * 0.14); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = s * 0.035; roundRect(-s * 0.46, -s * 0.46, s * 0.92, s * 0.92, s * 0.14); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-s * 0.3, -s * 0.1); ctx.lineTo(-s * 0.05, -s * 0.32); ctx.moveTo(s * 0.05, s * 0.3); ctx.lineTo(s * 0.3, s * 0.05); ctx.stroke();
    }
    ctx.restore();
  }

  function drawRock(cx, cy, s) {
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = "rgba(0,0,0,.3)"; ctx.beginPath(); ctx.ellipse(0, s * 0.1, s * 0.4, s * 0.32, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s * 0.38, s * 0.1); ctx.lineTo(-s * 0.3, -s * 0.22); ctx.lineTo(-s * 0.08, -s * 0.36); ctx.lineTo(s * 0.22, -s * 0.3); ctx.lineTo(s * 0.38, -s * 0.02); ctx.lineTo(s * 0.3, s * 0.3); ctx.lineTo(-s * 0.2, s * 0.34); ctx.closePath();
    var g = ctx.createLinearGradient(0, -s * 0.36, 0, s * 0.34); g.addColorStop(0, "#9aa39c"); g.addColorStop(1, "#4f5852");
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = "rgba(30,36,32,.7)"; ctx.lineWidth = s * 0.03; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.2); ctx.lineTo(0, -s * 0.02); ctx.lineTo(-s * 0.06, s * 0.18); ctx.strokeStyle = "rgba(30,36,32,.45)"; ctx.stroke();
    ctx.fillStyle = "rgba(120,170,90,.8)"; ctx.beginPath(); ctx.ellipse(s * 0.14, -s * 0.22, s * 0.12, s * 0.05, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawTile(tl, x, y, scale, alpha) {
    if (!tl) return;
    var cx = x + cell / 2, cy = y + cell / 2;
    if (tl.kind === "rock") { ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; drawRock(cx, cy, cell); ctx.restore(); }
    else drawFlower(cx, cy, cell, tl, scale, alpha);
  }

  function render(now) {
    var w = canvas.width / dpr, h = canvas.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    if (shake > 0) { ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake); shake *= 0.85; if (shake < 0.3) shake = 0; }
    drawBackground(w, h);
    ctx.save();
    roundRect(0, 0, w, h, 18); ctx.clip();

    var hide = anim && anim.hide ? anim.hide : null;
    var offsets = {};
    if (drag && drag.axis) offsets = dragOffsets(drag);
    if (anim && anim.type === "slide") offsets = animOffsets(anim);

    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var key = r + "," + c;
      if (hide && hide[key]) continue;
      var tl = grid[r] && grid[r][c];
      if (!tl) continue;
      var dx = 0, dy = 0;
      var o = offsets[key];
      if (o) { dx = o.dx || 0; dy = o.dy || 0; }
      var x = ox + c * cell + dx, y = oy + r * cell + dy;
      var scale = 1;
      if (tl.special === "sun") scale = 1 + Math.sin(now / 250) * 0.04;
      drawTile(tl, x, y, scale);
      // copie avvolgenti
      if (dx || dy) {
        if (dx) drawTile(tl, x - Math.sign(dx) * cols * cell, y, scale);
        if (dy) drawTile(tl, x, y - Math.sign(dy) * rows * cell, scale);
      }
    }
    if (anim && anim.draw) anim.draw(anim);

    // suggerimento
    if (state === "playing" && !busy && !drag && hintMove && hintTimer > 7) {
      var pulse = 0.35 + 0.25 * Math.sin(now / 180);
      ctx.strokeStyle = "rgba(255,226,140," + pulse + ")"; ctx.lineWidth = 3;
      if (hintMove.axis === "row") { roundRect(ox + 2, oy + hintMove.index * cell + 2, cols * cell - 4, cell - 4, 10); ctx.stroke(); }
      else if (hintMove.axis === "col") { roundRect(ox + hintMove.col * cell + 2, oy + 2, cell - 4, rows * cell - 4, 10); ctx.stroke(); }
      else { roundRect(ox + hintMove.col * cell + 2, oy + hintMove.index * cell + 2, cell - 4, cell - 4, 10); ctx.stroke(); }
    }

    particles.forEach(function (p) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      if (p.petal) { ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(0, 0, p.s, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    });
    ctx.globalAlpha = 1;
    floats.forEach(function (f) {
      ctx.globalAlpha = Math.max(0, 1 - f.age / f.max);
      ctx.font = "bold " + Math.round(cell * 0.34) + "px Trebuchet MS, sans-serif";
      ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(0,0,0,.5)";
      ctx.strokeText(f.text, f.x, f.y - f.age * 30); ctx.fillStyle = "#fff4c2"; ctx.fillText(f.text, f.x, f.y - f.age * 30);
    });
    ctx.globalAlpha = 1;
    ctx.restore();
    ctx.restore();
  }

  function dragOffsets(d) {
    var out = {};
    if (d.axis === "row") { for (var c = 0; c < cols; c++) out[d.index + "," + c] = { dx: d.delta }; }
    else { for (var r = 0; r < rows; r++) out[r + "," + d.index] = { dy: d.delta }; }
    return out;
  }
  function animOffsets(a) {
    var out = {}, e = easeOut(a.t / a.dur);
    var dist = a.from + (a.to - a.from) * e;
    if (a.axis === "row") { for (var c = 0; c < cols; c++) out[a.index + "," + c] = { dx: dist }; }
    else { for (var r = 0; r < rows; r++) out[r + "," + a.index] = { dy: dist }; }
    return out;
  }
  function easeOut(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }
  function easeInOut(x) { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }

  function burst(r, c, color, n) {
    var p = PALETTE[color] || { main: "#ccc", light: "#fff" };
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, sp = cell * (1.2 + Math.random() * 2.2);
      particles.push({ x: ox + c * cell + cell / 2, y: oy + r * cell + cell / 2, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - cell, s: cell * (0.05 + Math.random() * 0.07), color: Math.random() < 0.5 ? p.main : p.light, life: 0.7, max: 0.7, rot: a, petal: true });
    }
  }

  var lastT = 0;
  function loop(now) {
    var dt = Math.min(0.05, (now - lastT) / 1000 || 0); lastT = now;
    if (anim) {
      anim.t += dt;
      if (anim.t >= anim.dur) { var done = anim.done; anim = null; if (done) done(); }
    }
    particles.forEach(function (p) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += cell * 6 * dt; p.rot += dt * 4; });
    particles = particles.filter(function (p) { return p.life > 0; });
    floats.forEach(function (f) { f.age += dt; });
    floats = floats.filter(function (f) { return f.age < f.max; });
    if (state === "playing" && !busy) hintTimer += dt;
    render(now);
    requestAnimationFrame(loop);
  }

  /* ---------------- HUD ---------------- */
  function updateHud() {
    $("hudLevel").textContent = levelIndex + 1;
    $("hudScore").textContent = score;
    $("hudTarget").textContent = level.target;
    $("hudMoves").textContent = movesLeft;
    $("hudBar").style.width = Math.min(100, (score / level.target) * 100) + "%";
  }
  var toastTimeout;
  function showToast(text) {
    var el = $("toast"); el.textContent = text; el.classList.remove("show"); void el.offsetWidth; el.classList.add("show");
  }

  /* ---------------- Flusso di gioco ---------------- */
  function startLevel(idx) {
    levelIndex = idx;
    generateLevel(idx);
    score = 0; movesLeft = level.moves;
    levelStartRun = runScore;
    busy = false; anim = null; drag = null; particles = []; floats = [];
    state = "playing";
    hideOverlay();
    resize(); updateHud();
    $("btnPause").disabled = false;
    hintTimer = 0; hintMove = hasAnyMove();
  }

  function commitMove(axis, index, dir, fromDelta) {
    busy = true; hintTimer = 0;
    var size = axis === "row" ? cols : rows;
    var steps = Math.round(Math.abs(fromDelta) / cell) || 1;
    var target = dir * steps * cell;
    anim = {
      type: "slide", axis: axis, index: index, from: fromDelta, to: target, t: 0, dur: 0.12 + 0.05 * steps,
      done: function () {
        for (var i = 0; i < steps; i++) { if (axis === "row") shiftRow(grid, index, dir); else shiftCol(grid, index, dir); }
        movesLeft--;
        updateHud();
        AudioFX.slide();
        afterMove([]);
      }
    };
  }

  function afterMove(triggers) {
    var res = resolveAll(triggers);
    if (!res.steps.length) { endTurn(); return; }
    playSteps(res.steps, 0, res.gained);
  }

  function playSteps(steps, i) {
    if (i >= steps.length) { endTurn(); return; }
    var s = steps[i];
    score += s.pts; updateHud();
    s.cleared.forEach(function (p) { burst(p.r, p.c, p.color, 7); });
    s.rocks.forEach(function (p) { burst(p.r, p.c, -1, 6); });
    if (s.activated) { AudioFX.special(); shake = cell * 0.12; } else AudioFX.bloom(s.combo);
    if (s.rocks.length || s.cracked.length) AudioFX.crack();
    if (s.combo >= 2) showToast(t("combo") + s.combo);
    var cx = ox + cols * cell / 2;
    floats.push({ text: "+" + s.pts, x: s.cleared.length ? ox + s.cleared[0].c * cell + cell / 2 : cx, y: s.cleared.length ? oy + s.cleared[0].r * cell + cell / 2 : oy + rows * cell / 2, age: 0, max: 0.9 });

    var hide = {};
    s.falls.forEach(function (f) { hide[f.to + "," + f.c] = true; });
    s.news.forEach(function (n) { hide[n.r + "," + n.c] = true; });
    s.cleared.forEach(function (p) { hide[p.r + "," + p.c] = true; });
    s.rocks.forEach(function (p) { hide[p.r + "," + p.c] = true; });

    anim = {
      type: "resolve", t: 0, dur: 0.55, hide: hide,
      draw: function (a) {
        var k = a.t / a.dur;
        // sparizione
        if (k < 0.4) {
          var sc = 1 - k / 0.4;
          s.cleared.forEach(function (p) { drawFlower(ox + p.c * cell + cell / 2, oy + p.r * cell + cell / 2, cell, { color: p.color, special: p.special }, sc, sc); });
          s.rocks.forEach(function (p) { ctx.save(); ctx.globalAlpha = sc; drawRock(ox + p.c * cell + cell / 2, oy + p.r * cell + cell / 2, cell * (1 + (1 - sc) * 0.3)); ctx.restore(); });
        }
        if (k >= 0.3) {
          var f = easeOut((k - 0.3) / 0.7);
          s.falls.forEach(function (fl) {
            var tl = grid[fl.to][fl.c];
            var y = oy + (fl.from + (fl.to - fl.from) * f) * cell;
            drawTile(tl, ox + fl.c * cell, y, 1);
          });
          s.news.forEach(function (n) {
            var tl = grid[n.r][n.c];
            var y = oy + (n.from + (n.r - n.from) * f) * cell;
            drawTile(tl, ox + n.c * cell, y, 1);
          });
        }
      },
      done: function () { playSteps(steps, i + 1); }
    };
  }

  function endTurn() {
    busy = false; hintTimer = 0;
    if (!hasAnyMove()) { reshuffle(); }
    hintMove = hasAnyMove();
    if (score >= level.target) { levelWon(); return; }
    if (movesLeft <= 0) { levelLost(); return; }
  }

  function starsFor() {
    var ratio = movesLeft / level.moves;
    if (ratio >= 0.3) return 3;
    if (ratio >= 0.12) return 2;
    return 1;
  }

  function levelWon() {
    state = "levelend"; busy = true;
    var bonus = movesLeft * 60;
    score += bonus;
    runScore = levelStartRun + score;
    var st = starsFor();
    var prev = save.stars[levelIndex + 1] || 0;
    if (st > prev) save.stars[levelIndex + 1] = st;
    if (levelIndex + 2 > save.unlocked) save.unlocked = Math.min(LEVELS.length, levelIndex + 2);
    var nb = false;
    if (runScore > save.best) { save.best = runScore; nb = true; }
    persist(); updateHud();
    AudioFX.win();
    for (var i = 0; i < 5; i++) burst(rnd(rows), rnd(cols), rnd(level.colors), 10);
    var last = levelIndex === LEVELS.length - 1;
    setTimeout(function () {
      if (last) {
        showPanel({ title: t("allDone"), text: t("allDoneText") + " " + t("score") + ": " + runScore + (nb ? " · " + t("newBest") : ""), stars: st,
          buttons: [{ label: t("playAgain"), action: function () { runScore = 0; startLevel(0); } }, { label: t("menu"), secondary: true, action: showMenu }] });
      } else {
        showPanel({ title: t("win"), text: t("score") + ": " + score + " (" + t("bonus") + " +" + bonus + ") · " + t("best") + ": " + save.best + (nb ? " · " + t("newBest") : ""), stars: st,
          buttons: [{ label: t("next"), action: function () { startLevel(levelIndex + 1); } }, { label: t("menu"), secondary: true, action: showMenu }] });
      }
    }, 650);
  }

  function levelLost() {
    state = "levelend"; busy = true;
    runScore = levelStartRun;
    AudioFX.lose();
    setTimeout(function () {
      showPanel({ title: t("lose"), text: t("loseText") + " (" + t("score") + ": " + score + " / " + level.target + ")",
        buttons: [{ label: t("retry"), action: function () { startLevel(levelIndex); } }, { label: t("menu"), secondary: true, action: showMenu }] });
    }, 500);
  }

  /* ---------------- Pannelli ---------------- */
  function showPanel(o) {
    overlay.hidden = false;
    panelTitle.textContent = o.title;
    panelText.textContent = o.text || "";
    panelStars.hidden = !o.stars;
    if (o.stars) { panelStars.innerHTML = ""; for (var i = 1; i <= 3; i++) { var s = document.createElement("span"); s.textContent = "★"; if (i <= o.stars) s.className = "on"; panelStars.appendChild(s); } }
    levelSelect.hidden = !o.levels;
    if (o.levels) buildLevelSelect();
    panelButtons.innerHTML = "";
    (o.buttons || []).forEach(function (b) {
      var el = document.createElement("button");
      el.className = "btn" + (b.secondary ? " secondary" : "");
      el.textContent = b.label;
      el.addEventListener("click", function () { AudioFX.init(); AudioFX.click(); b.action(); });
      panelButtons.appendChild(el);
    });
    panelBest.textContent = t("best") + ": " + save.best;
    var logo = overlay.querySelector(".panel-logo"); logo.style.display = o.logo === false ? "none" : "";
  }
  function hideOverlay() { overlay.hidden = true; }

  function buildLevelSelect() {
    levelSelect.innerHTML = "";
    for (var i = 0; i < LEVELS.length; i++) (function (i) {
      var b = document.createElement("button");
      var unlocked = i + 1 <= save.unlocked;
      b.textContent = i + 1;
      var s = document.createElement("span"); s.className = "s";
      var n = save.stars[i + 1] || 0;
      s.textContent = unlocked ? "★★★".slice(0, n) + "★★★".slice(0, 3 - n) : "🔒";
      b.appendChild(s);
      if (!unlocked) { b.className = "locked"; b.setAttribute("aria-label", t("locked")); }
      else b.addEventListener("click", function () { AudioFX.init(); runScore = 0; startLevel(i); });
      levelSelect.appendChild(b);
    })(i);
  }

  function showMenu() {
    state = "menu"; busy = false; drag = null;
    $("btnPause").disabled = true;
    var buttons = [];
    if (save.unlocked > 1) buttons.push({ label: t("continue") + " · " + t("level") + " " + save.unlocked, action: function () { runScore = 0; startLevel(save.unlocked - 1); } });
    buttons.push({ label: save.unlocked > 1 ? t("levels") : t("play"), secondary: save.unlocked > 1, action: showLevels });
    if (save.unlocked <= 1) { buttons[0].action = function () { runScore = 0; startLevel(0); }; }
    showPanel({ title: "Bloomshift", text: t("tagline") + " " + t("how1") + " " + t("how2") + " " + t("how3"), buttons: buttons });
  }
  function showLevels() {
    state = "menu";
    showPanel({ title: t("levels"), text: "", levels: true, logo: false, buttons: [{ label: t("menu"), secondary: true, action: showMenu }] });
  }
  function pauseGame() {
    if (state !== "playing") return;
    state = "paused"; drag = null;
    showPanel({ title: t("paused"), text: t("level") + " " + (levelIndex + 1) + " · " + t("score") + ": " + score + " / " + level.target, logo: false,
      buttons: [
        { label: t("resume"), action: function () { state = "playing"; hideOverlay(); } },
        { label: t("restart"), secondary: true, action: function () { runScore = levelStartRun; startLevel(levelIndex); } },
        { label: t("menu"), secondary: true, action: showMenu }
      ] });
  }

  /* ---------------- Input ---------------- */
  function canvasPos(e) {
    var rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  canvas.addEventListener("pointerdown", function (e) {
    AudioFX.init();
    if (state !== "playing" || busy || anim) return;
    var p = canvasPos(e);
    var c = Math.floor((p.x - ox) / cell), r = Math.floor((p.y - oy) / cell);
    if (!inBounds(r, c)) return;
    drag = { id: e.pointerId, sx: p.x, sy: p.y, r: r, c: c, axis: null, index: 0, delta: 0, moved: false };
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    canvas.classList.add("dragging");
    e.preventDefault();
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var p = canvasPos(e);
    var dx = p.x - drag.sx, dy = p.y - drag.sy;
    if (!drag.axis && Math.max(Math.abs(dx), Math.abs(dy)) > cell * 0.18) {
      drag.axis = Math.abs(dx) > Math.abs(dy) ? "row" : "col";
      drag.index = drag.axis === "row" ? drag.r : drag.c;
    }
    if (drag.axis) {
      drag.delta = drag.axis === "row" ? dx : dy;
      var max = (drag.axis === "row" ? cols : rows) * cell;
      drag.delta = Math.max(-max, Math.min(max, drag.delta));
      if (Math.abs(drag.delta) > cell * 0.3) drag.moved = true;
    }
  });
  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    var d = drag; drag = null;
    canvas.classList.remove("dragging");
    if (state !== "playing" || busy) return;
    if (!d.axis || !d.moved) {
      // tocco: attiva uno speciale
      var tl = grid[d.r][d.c];
      if (!d.axis && tl && tl.special && !tl.ice) {
        busy = true; movesLeft--; updateHud();
        afterMove([{ r: d.r, c: d.c }]);
      }
      return;
    }
    var steps = Math.round(d.delta / cell);
    if (steps === 0) {
      // torna indietro
      anim = { type: "slide", axis: d.axis, index: d.index, from: d.delta, to: 0, t: 0, dur: 0.15, done: function () {} };
      // durante l'animazione di ritorno mostriamo l'offset: riusa drag? no, animOffsets parte da 'from'
      return;
    }
    var size = d.axis === "row" ? cols : rows;
    steps = ((steps % size) + size) % size;
    if (steps === 0) { anim = { type: "slide", axis: d.axis, index: d.index, from: d.delta, to: 0, t: 0, dur: 0.15 }; return; }
    var dir = steps <= size / 2 ? 1 : -1;
    var count = dir === 1 ? steps : size - steps;
    var from = d.delta;
    if (dir === 1 && from < 0) from += size * cell;
    if (dir === -1 && from > 0) from -= size * cell;
    busy = true; hintTimer = 0;
    anim = {
      type: "slide", axis: d.axis, index: d.index, from: from, to: dir * count * cell, t: 0, dur: 0.16,
      done: function () {
        for (var i = 0; i < count; i++) { if (d.axis === "row") shiftRow(grid, d.index, dir); else shiftCol(grid, d.index, dir); }
        movesLeft--; updateHud(); AudioFX.slide();
        afterMove([]);
      }
    };
  }
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", function (e) { if (drag && e.pointerId === drag.id) { drag = null; canvas.classList.remove("dragging"); } });

  // ritorno elastico: se l'animazione va a 0 senza spostare, va bene.

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" || e.key === "p" || e.key === "P") {
      if (state === "playing") pauseGame();
      else if (state === "paused") { state = "playing"; hideOverlay(); }
    }
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden && state === "playing") pauseGame(); });

  $("btnPause").addEventListener("click", function () { AudioFX.init(); if (state === "playing") pauseGame(); else if (state === "paused") { state = "playing"; hideOverlay(); } });
  $("btnSound").addEventListener("click", function () {
    save.sound = !save.sound; persist(); updateSoundBtn();
    if (save.sound) { AudioFX.init(); AudioFX.click(); }
  });
  function updateSoundBtn() { $("btnSound").classList.toggle("muted", !save.sound); $("btnSound").setAttribute("aria-pressed", String(save.sound)); }
  $("btnLang").addEventListener("click", function () { save.lang = save.lang === "it" ? "en" : "it"; persist(); applyLang(); });

  function applyLang() {
    document.documentElement.lang = save.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $("btnLang").textContent = t("langBtn");
    $("btnSound").setAttribute("aria-label", t("sound"));
    $("btnPause").setAttribute("aria-label", t("pause"));
    if (state === "menu" && !overlay.hidden) { if (!levelSelect.hidden) showLevels(); else showMenu(); }
    else if (state === "paused") { state = "playing"; pauseGame(); }
  }

  /* ---------------- Supporto ---------------- */
  var stateBeforeSupport = null;
  function openSupport() {
    if (state === "playing") { pauseGame(); stateBeforeSupport = "paused"; } else stateBeforeSupport = null;
    supportOverlay.hidden = false;
  }
  function closeSupport() { supportOverlay.hidden = true; }
  $("btnSupport").addEventListener("click", openSupport);
  $("btnSupportClose").addEventListener("click", closeSupport);
  supportOverlay.addEventListener("click", function (e) { if (e.target === supportOverlay) closeSupport(); });
  document.querySelectorAll(".copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var text = $(b.getAttribute("data-copy")).textContent.trim();
      var done = function () { b.textContent = t("copied"); setTimeout(function () { b.textContent = t("copy"); }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
      else { fallbackCopy(text); done(); }
    });
  });
  function fallbackCopy(text) {
    var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(ta);
  }

  window.addEventListener("resize", resize);

  /* ---------------- Avvio ---------------- */
  generateLevel(0);
  updateSoundBtn();
  applyLang();
  resize(); updateHud();
  showMenu();
  requestAnimationFrame(loop);

  // API minima per test automatici
  window.Bloomshift = {
    get state() { return state; },
    info: function () { return { state: state, level: levelIndex + 1, score: score, moves: movesLeft, target: level.target, rows: rows, cols: cols, busy: busy, best: save.best }; },
    grid: function () { return cloneGrid(grid); },
    hint: function () { return hasAnyMove(); },
    cellRect: function () { var r = canvas.getBoundingClientRect(); return { left: r.left, top: r.top, cell: cell, pad: pad }; },
    startLevel: function (i) { runScore = 0; startLevel(i); }
  };
})();
