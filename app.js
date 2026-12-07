// =====================================================================
// KANJI N5 — lógica de la app
// =====================================================================

// ---------- Repetición espaciada ----------
// Cada kanji tiene un "nivel". Al acertar sube un nivel y la próxima
// vez aparece más tarde. Al fallar vuelve al nivel 0.
// Días hasta el próximo repaso según el nivel:
const INTERVALS = [1, 1, 3, 7, 14, 30, 60, 120];
const MAX_LEVEL = INTERVALS.length - 1;
const STORAGE_KEY = "kanjiApp.v1";

// ---------- Guardado (en el propio teléfono) ----------
function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (s && s.cards) return s;
  } catch (e) {}
  return { cards: {}, newToday: { date: "", count: 0 }, settings: { newPerDay: 10 } };
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
let state = loadState();

// ---------- Fechas ----------
function dateStr(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function today() { return dateStr(new Date()); }
function addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return dateStr(d); }

// ---------- Pronunciación aproximada en español ----------
const KANA = {
  あ:"a",い:"i",う:"u",え:"e",お:"o",
  か:"ka",き:"ki",く:"ku",け:"ke",こ:"ko", が:"ga",ぎ:"gui",ぐ:"gu",げ:"gue",ご:"go",
  さ:"sa",し:"shi",す:"su",せ:"se",そ:"so", ざ:"za",じ:"yi",ず:"zu",ぜ:"ze",ぞ:"zo",
  た:"ta",ち:"chi",つ:"tsu",て:"te",と:"to", だ:"da",ぢ:"yi",づ:"zu",で:"de",ど:"do",
  な:"na",に:"ni",ぬ:"nu",ね:"ne",の:"no",
  は:"ha",ひ:"hi",ふ:"fu",へ:"he",ほ:"ho", ば:"ba",び:"bi",ぶ:"bu",べ:"be",ぼ:"bo",
  ぱ:"pa",ぴ:"pi",ぷ:"pu",ぺ:"pe",ぽ:"po",
  ま:"ma",み:"mi",む:"mu",め:"me",も:"mo",
  や:"ya",ゆ:"yu",よ:"yo",
  ら:"ra",り:"ri",る:"ru",れ:"re",ろ:"ro",
  わ:"ua",を:"o",ん:"n"
};
const SMALL = { ゃ:"a", ゅ:"u", ょ:"o" };

function kataToHira(s) {
  return s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

function toSpanish(input) {
  const s = kataToHira(input.replace(/[.\-〜]/g, ""));
  const out = [];
  let doubleNext = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "っ") { doubleNext = true; continue; }
    if (ch === "ー") { // vocal larga en katakana
      const last = out[out.length - 1] || "";
      out.push(last.slice(-1));
      continue;
    }
    let syl = KANA[ch];
    if (syl === undefined) { out.push(ch); continue; }
    const next = s[i + 1];
    if (SMALL[next]) {
      const v = SMALL[next];
      if (syl.endsWith("shi") || syl.endsWith("chi")) syl = syl.slice(0, -1) + v;
      else if (syl === "yi") syl = "y" + v;
      else syl = syl + v; // ki + o = kio (como en "Tokio")
      i++;
    }
    if (doubleNext) {
      syl = (syl.startsWith("ch") ? "t" : syl[0]) + syl;
      doubleNext = false;
    }
    // ん seguida de vocal o "y": se separa con guion para no leerla junta
    if (out[out.length - 1] === "n" && /^[aeiouy]/.test(syl)) out[out.length - 1] = "n-";
    out.push(syl);
  }
  return out.join("").replace(/ou/g, "oo");
}

// ---------- Voz japonesa ----------
let jaVoice = null;
function pickVoice() {
  if (!("speechSynthesis" in window)) return;
  const voices = speechSynthesis.getVoices();
  jaVoice = voices.find(v => v.lang === "ja-JP") || voices.find(v => v.lang && v.lang.startsWith("ja")) || null;
}
if ("speechSynthesis" in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[.\-〜]/g, ""));
  u.lang = "ja-JP";
  if (jaVoice) u.voice = jaVoice;
  u.rate = 0.85;
  speechSynthesis.speak(u);
}

// ---------- Utilidades ----------
const $ = id => document.getElementById(id);
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $("screen-" + name).classList.add("active");
}

// ---------- Nivel elegido (N5, N4…) ----------
function level() { return state.settings.level || "N5"; }
function deck() { return DECKS[level()] || []; }

// ---------- Cálculos para la pantalla de inicio ----------
function dueCards() {
  const t = today();
  return deck().filter(c => state.cards[c.k] && state.cards[c.k].due <= t);
}
function newLeftToday() {
  const used = state.newToday.date === today() ? state.newToday.count : 0;
  return Math.max(0, state.settings.newPerDay - used);
}
// Los kanjis nuevos se eligen al azar entre los que aún no has visto
function newCards() {
  return shuffle(deck().filter(c => !state.cards[c.k])).slice(0, newLeftToday());
}

function renderHome() {
  const d = deck();
  const due = dueCards().length;
  const nw = newCards().length;
  const seen = d.filter(c => state.cards[c.k]).length;
  $("stat-due").textContent = due;
  $("stat-new").textContent = nw;
  $("stat-seen").textContent = seen + "/" + d.length;
  $("set-new").value = String(state.settings.newPerDay);
  $("level-name").textContent = level();
  document.querySelectorAll(".level").forEach(b => {
    b.classList.toggle("active", b.dataset.level === level());
    b.classList.toggle("locked", (DECKS[b.dataset.level] || []).length === 0);
  });

  const nothing = due + nw === 0;
  $("btn-start").classList.toggle("hidden", nothing);
  $("btn-free").classList.toggle("hidden", !(nothing && seen > 0));
  $("home-msg").textContent = nothing ? "¡Listo por hoy! Vuelve mañana para tus repasos." : "";
  showScreen("home");
}

// ---------- Sesión de estudio ----------
let session = null;

function startSession(free) {
  let items;
  if (free) {
    const seen = deck().filter(c => state.cards[c.k]);
    items = shuffle(seen).map(c => ({ card: c, isNew: false, graded: true }));
  } else {
    const due = dueCards().map(c => ({ card: c, isNew: false, graded: false }));
    const nw = newCards().map(c => ({ card: c, isNew: true, graded: false }));
    items = shuffle([...nw, ...due]); // nuevos y repasos mezclados al azar
  }
  if (items.length === 0) return;
  session = { queue: items, pos: 0, free, ok: 0, bad: 0, hints: 0 };
  showScreen("study");
  showFront();
}

function current() { return session.queue[session.pos]; }

function showFront() {
  const item = current();
  session.hints = 0;
  $("front").classList.remove("hidden");
  $("back").classList.add("hidden");
  $("big-kanji").textContent = item.card.k;
  $("badge-new").classList.toggle("hidden", !item.isNew || item.graded);
  $("badge-free").classList.toggle("hidden", !session.free);
  $("hints").innerHTML = "";
  $("btn-hint").disabled = false;
  $("btn-hint").textContent = "💡 Pista";
  const total = session.queue.length;
  $("progress-text").textContent = (session.pos + 1) + "/" + total;
  $("progress-fill").style.width = (session.pos / total * 100) + "%";
}

// Pistas: 1) el significado  2) el primer sonido de cada lectura
function giveHint() {
  const c = current().card;
  session.hints++;
  const box = document.createElement("div");
  box.className = "hint";
  if (session.hints === 1) {
    box.innerHTML = "<b>Significa:</b> " + c.m.join(", ");
    $("btn-hint").textContent = "💡 Otra pista";
  } else {
    const first = r => {
      const clean = r.replace(/[.\-〜]/g, "");
      const h = kataToHira(clean);
      const n = SMALL[h[1]] ? 2 : 1;
      return clean.slice(0, n) + "…";
    };
    const uniq = a => [...new Set(a)];
    const on = uniq(c.on.map(first)).join("、");
    const kun = uniq(c.kun.map(first)).join("、");
    box.innerHTML = '<b>Empiezan con:</b> <span class="jp">' + on + "</span>" +
      (kun ? ' &nbsp;·&nbsp; <span class="jp">' + kun + "</span>" : "");
    $("btn-hint").disabled = true;
    $("btn-hint").textContent = "Sin más pistas";
  }
  $("hints").appendChild(box);
}

function answer(correct) {
  const item = current();
  if (!item.graded) {
    grade(item, correct, session.hints > 0);
    item.graded = true;
    if (correct) session.ok++; else session.bad++;
  }
  // Si fallaste, el kanji vuelve a aparecer unas tarjetas más adelante
  if (!correct) {
    const again = { card: item.card, isNew: false, graded: true };
    const at = Math.min(session.pos + 4, session.queue.length);
    session.queue.splice(at, 0, again);
  }
  showBack(correct);
}

function grade(item, correct, usedHint) {
  const k = item.card.k;
  const s = state.cards[k] || { lvl: 0, ok: 0, fail: 0 };
  if (item.isNew) {
    if (state.newToday.date !== today()) state.newToday = { date: today(), count: 0 };
    state.newToday.count++;
  }
  if (correct && !usedHint) {
    s.lvl = Math.min(s.lvl + 1, MAX_LEVEL);
    s.ok++;
  } else if (correct && usedHint) {
    s.ok++; // acierto con pista: no sube de nivel
  } else {
    s.lvl = 0;
    s.fail++;
  }
  s.due = addDays(correct && !usedHint ? INTERVALS[s.lvl] : 1);
  state.cards[k] = s;
  saveState();
}

// ---------- Reverso ----------
function sayBtn(text) {
  return '<button class="say" data-say="' + text + '" aria-label="Escuchar">🔊</button>';
}
function kanaHTML(r) {
  // "ひと.つ" -> ひと + つ (la parte después del punto va en gris)
  const clean = r.replace(/-/g, "〜");
  const parts = clean.split(".");
  return parts.length > 1 ? parts[0] + '<span class="oku">' + parts[1] + "</span>" : clean;
}
function readingRows(list) {
  return list.map(r =>
    '<div class="reading"><span class="kana">' + kanaHTML(r) + '</span>' +
    '<span class="pron">' + toSpanish(r) + "</span>" + sayBtn(r) + "</div>"
  ).join("");
}

function showBack(correct) {
  const c = current().card;
  $("front").classList.add("hidden");
  $("back").classList.remove("hidden");

  const res = $("result");
  if (session.free) {
    res.className = "result free";
    res.textContent = correct ? "✓ Lo sabías" : "✗ A practicar";
  } else {
    res.className = "result " + (correct ? "ok" : "bad");
    res.textContent = correct
      ? (session.hints > 0 ? "✓ Lo sabías (con pista)" : "✓ ¡Lo sabías!")
      : "✗ No pasa nada, volverá a salir";
  }

  let html =
    '<div class="card-head"><div class="k-small">' + c.k + "</div>" +
    '<div class="meanings"><small>Significado</small>' + c.m.join("<br>") + "</div></div>";

  html += "<h3>On'yomi <small>· lectura de origen chino</small></h3>" + readingRows(c.on);
  if (c.kun.length) html += "<h3>Kun'yomi <small>· lectura japonesa</small></h3>" + readingRows(c.kun);

  // Si hay más de 3 ejemplos (como en los números), se eligen 3 al azar cada vez
  const examples = c.ex.length > 3 ? shuffle(c.ex.slice()).slice(0, 3) : c.ex;
  html += "<h3>Ejemplos</h3>";
  html += examples.map(e =>
    '<div class="example">' +
      '<div class="ex-word"><span class="w">' + e.w + '</span><span class="r">' + e.r +
      '</span><span class="p">≈ ' + toSpanish(e.r) + "</span>" + sayBtn(e.r) + "</div>" +
      '<div class="ex-sentence"><div class="txt">' +
        '<div class="jp">' + e.s.split(c.k).join("<mark>" + c.k + "</mark>") + "</div>" +
        '<div class="kana">' + e.sr + "</div>" +
        '<div class="es">' + e.t + "</div>" +
      "</div>" + sayBtn(e.s) + "</div>" +
      (e.n ? '<div class="ex-note">⚠ ' + e.n + "</div>" : "") +
    "</div>"
  ).join("");

  if (c.num) {
    html += "<h3>Formas de contar <small>· cambia según lo que cuentas</small></h3>";
    html += COUNTERS.map(g =>
      '<div class="group-title">' + g.group + "</div>" +
      g.items.map(ct => {
        const r = ct.r[c.num - 1];
        const firstReading = r.split(" ")[0];
        return '<div class="counter">' +
          '<div class="c-head"><span class="c-k">' + ct.c.replace("〜", c.k) + '</span><span class="what">' + ct.what + "</span></div>" +
          '<div class="reading"><span class="kana">' + r + '</span><span class="pron">' + toSpanish(firstReading) + "</span>" + sayBtn(firstReading) + "</div>" +
          "</div>";
      }).join("")
    ).join("");
  }

  if (c.mult) {
    const NUMS = ["", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
    const val = MULT_VALUE[c.mult];
    html += "<h3>Contar de " + val.toLocaleString("es-CL") + " en " + val.toLocaleString("es-CL") + " <small>· fíjate en los cambios de sonido</small></h3>";
    html += MULT[c.mult].map((r, i) => {
      const label = (c.mult === "万" && i === 0 ? "一" : NUMS[i]) + c.mult;
      return '<div class="counter"><div class="c-head"><span class="c-k">' + label + '</span><span class="what">' +
        ((i + 1) * val).toLocaleString("es-CL") + '</span></div>' +
        '<div class="reading"><span class="kana">' + r + '</span><span class="pron">' + toSpanish(r) + "</span>" + sayBtn(r) + "</div></div>";
    }).join("");
  }

  html +=
    '<details class="guide"><summary>¿Cómo leer la pronunciación (≈)?</summary><ul>' +
    "<li><b>h</b> no es muda: suena como una j muy suave, como un suspiro (ha ≈ «ja» suave).</li>" +
    "<li><b>y</b> en «yi, ya, yu, yo» suena como la «ll» de «llama».</li>" +
    "<li><b>z</b> es una «s» zumbada, como la z del inglés «zoo».</li>" +
    "<li><b>r</b> siempre suave, como en «pero», nunca como en «perro».</li>" +
    "<li><b>Letra doble</b> (kk, pp, tch): pequeña pausa antes.</li>" +
    "<li><b>Vocal doble</b> (oo, uu): la vocal dura el doble.</li>" +
    "<li><b>u</b> final casi no se oye: «desu» suena como «des».</li>" +
    "</ul></details>";

  $("card-back").innerHTML = html;
  $("card-back").parentElement.scrollTop = 0;
}

function next() {
  session.pos++;
  if (session.pos >= session.queue.length) return finish();
  showFront();
}

function finish() {
  $("progress-fill").style.width = "100%";
  $("done-ok").textContent = session.ok;
  $("done-bad").textContent = session.bad;
  if (session.free) {
    $("done-msg").textContent = "El repaso libre no cambia tus fechas de repaso.";
  } else {
    const tomorrow = addDays(1);
    const n = deck().filter(c => state.cards[c.k] && state.cards[c.k].due <= tomorrow).length;
    $("done-msg").textContent = n > 0 ? "Mañana tendrás " + n + " kanji(s) para repasar." : "";
  }
  session = null;
  showScreen("done");
}

// ---------- Botones ----------
$("btn-start").onclick = () => startSession(false);
$("btn-free").onclick = () => startSession(true);
$("btn-hint").onclick = giveHint;
$("btn-right").onclick = () => answer(true);
$("btn-wrong").onclick = () => answer(false);
$("btn-next").onclick = next;
$("btn-home").onclick = renderHome;
$("btn-exit").onclick = () => { session = null; renderHome(); };
$("set-new").onchange = e => { state.settings.newPerDay = Number(e.target.value); saveState(); renderHome(); };
$("levels").onclick = e => {
  const b = e.target.closest(".level");
  if (!b) return;
  if (b.classList.contains("locked")) {
    $("home-msg").textContent = "El nivel " + b.dataset.level + " estará disponible más adelante.";
    return;
  }
  state.settings.level = b.dataset.level;
  saveState();
  renderHome();
};

// Respaldo: copia tu progreso como texto (para pegarlo en Notas, por ejemplo)
$("btn-export").onclick = async () => {
  const text = JSON.stringify(state);
  try {
    await navigator.clipboard.writeText(text);
    alert("Respaldo copiado. Pégalo en la app Notas para guardarlo.");
  } catch (e) {
    prompt("Copia este texto y guárdalo:", text);
  }
};
$("btn-import").onclick = () => {
  const text = prompt("Pega aquí el texto de tu respaldo:");
  if (!text) return;
  try {
    const s = JSON.parse(text);
    if (!s || !s.cards) throw new Error();
    state = s;
    saveState();
    renderHome();
    alert("¡Progreso restaurado!");
  } catch (e) {
    alert("Ese texto no parece un respaldo válido.");
  }
};

$("btn-reset").onclick = () => {
  if (confirm("¿Seguro? Se borrará todo tu progreso y empezarás de cero.")) {
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    renderHome();
  }
};
document.addEventListener("click", e => {
  const b = e.target.closest(".say");
  if (b) speak(b.dataset.say);
});

// ---------- Funcionar sin internet ----------
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}

renderHome();
