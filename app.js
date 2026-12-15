// =====================================================================
// KANJI — lógica de la app
// =====================================================================

// ---------- Repetición espaciada ----------
// Cada tarjeta tiene un "nivel". Al acertar sube un nivel y vuelve más
// tarde; al fallar vuelve al nivel 0. Días hasta el próximo repaso:
const INTERVALS = [1, 1, 3, 7, 14, 30, 60, 120];
const MAX_LEVEL = INTERVALS.length - 1;
const QUIZ_MAX_DAYS = 7;   // en alternativas se puede acertar por suerte: máximo 7 días
const KNOWN_LEVEL = 4;     // "Ya me lo sé" deja la tarjeta en este nivel (14 días)
const STORAGE_KEY = "kanjiApp.v1";

// ---------- Guardado (en el propio teléfono) ----------
function loadState() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) {}
  if (!s || !s.cards) s = { cards: {} };
  s.settings = Object.assign({
    newPerDay: 10, level: "N5", kind: "kanji", mode: "cards",
    order: "mix",        // mix: todo mezclado · due: repasos primero
    maxSession: 0,       // 0 = sin límite
    romaji: true,
    kana: "show",        // show: siempre · tap: oculto hasta tocarlo
    textSize: 1,
    voiceRate: 0.85
  }, s.settings || {});
  if (!Array.isArray(s.added)) s.added = [];   // kanjis extra agregados al estudio
  // Versiones anteriores guardaban un solo contador de nuevos del día
  if (!s.newToday || "date" in s.newToday) s.newToday = { kanji: s.newToday || { date: "", count: 0 } };
  return s;
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
let state = loadState();

// ---------- Fechas ----------
function dateStr(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function today() { return dateStr(new Date()); }
function addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return dateStr(d); }

// ---------- Kana y romaji ----------
const ROMA = {
  あ:"a",い:"i",う:"u",え:"e",お:"o",
  か:"ka",き:"ki",く:"ku",け:"ke",こ:"ko", が:"ga",ぎ:"gi",ぐ:"gu",げ:"ge",ご:"go",
  さ:"sa",し:"shi",す:"su",せ:"se",そ:"so", ざ:"za",じ:"ji",ず:"zu",ぜ:"ze",ぞ:"zo",
  た:"ta",ち:"chi",つ:"tsu",て:"te",と:"to", だ:"da",ぢ:"ji",づ:"zu",で:"de",ど:"do",
  な:"na",に:"ni",ぬ:"nu",ね:"ne",の:"no",
  は:"ha",ひ:"hi",ふ:"fu",へ:"he",ほ:"ho", ば:"ba",び:"bi",ぶ:"bu",べ:"be",ぼ:"bo",
  ぱ:"pa",ぴ:"pi",ぷ:"pu",ぺ:"pe",ぽ:"po",
  ま:"ma",み:"mi",む:"mu",め:"me",も:"mo",
  や:"ya",ゆ:"yu",よ:"yo",
  ら:"ra",り:"ri",る:"ru",れ:"re",ろ:"ro",
  わ:"wa",を:"o",ん:"n"
};
const SMALL = { ゃ:"a", ゅ:"u", ょ:"o" };

function kataToHira(s) {
  return s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
}
function cleanReading(r) { return r.replace(/[.\-〜]/g, ""); }

// Romaji según cómo se escribe en kana (きょう = kyou, じんじゃ = jinja)
function toRomaji(input) {
  const s = kataToHira(cleanReading(input));
  let out = "";
  let doubleNext = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "っ") { doubleNext = true; continue; }
    if (ch === "ー") { out += out.slice(-1); continue; } // vocal larga en katakana
    let syl = ROMA[ch];
    if (syl === undefined) { out += ch; continue; }
    const next = s[i + 1];
    if (SMALL[next]) {
      const v = SMALL[next];
      if (/(sh|ch|j)i$/.test(syl)) syl = syl.slice(0, -1) + v;   // sha, cha, ja
      else syl = syl.slice(0, -1) + "y" + v;                      // kya, nyu, ryo
      i++;
    }
    if (doubleNext) {
      syl = (syl.startsWith("ch") ? "t" : syl[0]) + syl;
      doubleNext = false;
    }
    // ん antes de vocal o "y": se separa con apóstrofo (kin'iro)
    if (out.endsWith("n") && s[i - 1] === "ん" && /^[aeiouy]/.test(syl)) out += "'";
    out += syl;
  }
  return out;
}

// ---------- Voz japonesa ----------
let jaVoice = null;
function pickVoice() {
  if (!("speechSynthesis" in window)) return;
  const voices = speechSynthesis.getVoices();
  jaVoice = voices.find(v => v.lang === "ja-JP") || voices.find(v => v.lang && v.lang.startsWith("ja")) || null;
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(cleanReading(text));
  u.lang = "ja-JP";
  if (jaVoice) u.voice = jaVoice;
  u.rate = state.settings.voiceRate;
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
function noAccents(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

// ---------- Tarjetas: kanjis y palabras ----------
// Un kanji tiene .k, una palabra tiene .w
function isWord(c) { return !!c.w; }
function keyOf(c) { return isWord(c) ? "w:" + c.w : c.k; }
function labelOf(c) { return isWord(c) ? c.w : c.k; }
function meaningsOf(c) { return isWord(c) ? [c.m] : c.m; }
function readingsOf(c) {
  if (isWord(c)) return [c.r];
  return [...c.on, ...c.kun].map(r => kataToHira(cleanReading(r)));
}
const KANJI_BY_CHAR = {};
[...KANJI, ...EXTRA].forEach(c => { KANJI_BY_CHAR[c.k] = c; });

// ---------- Selección actual ----------
function level() { return state.settings.level; }
function kind() { return state.settings.kind; }
function mode() { return state.settings.mode; }
function isAdded(c) { return state.added.includes(c.k); }
function deckFor(k, lv) {
  lv = lv || level();
  if (k === "extra") return EXTRA;
  if (k === "word") return WORD_DECKS[lv] || [];
  // Los kanjis que agregaste tú se estudian junto con los de N5
  const own = DECKS[lv] || [];
  return lv === "N5" ? [...own, ...EXTRA.filter(isAdded)] : own;
}
function deck() { return deckFor(kind()); }
function cardState(c) { return state.cards[keyOf(c)]; }

function dueCards() {
  const t = today();
  return deck().filter(c => cardState(c) && cardState(c).due <= t);
}
function newCounter() {
  const nt = state.newToday[kind()];
  return nt && nt.date === today() ? nt.count : 0;
}
function newLeftToday() { return Math.max(0, state.settings.newPerDay - newCounter()); }
// Los nuevos se eligen al azar entre los que aún no has visto.
// Los que agregaste tú van primero.
function newCards() {
  const unseen = shuffle(deck().filter(c => !cardState(c)));
  return [...unseen.filter(c => c.extra), ...unseen.filter(c => !c.extra)].slice(0, newLeftToday());
}

// ---------- Inicio ----------
function renderSeg(id, attr, value) {
  document.querySelectorAll("#" + id + " button").forEach(b => b.classList.toggle("on", b.dataset[attr] === value));
}

function renderHome() {
  const d = deck();
  const due = dueCards().length;
  const nw = Math.min(newLeftToday(), d.filter(c => !cardState(c)).length);
  const seen = d.filter(c => cardState(c)).length;
  $("stat-due").textContent = due;
  $("stat-new").textContent = nw;
  $("stat-seen").textContent = seen + "/" + d.length;
  renderSeg("seg-kind", "kind", kind());
  renderSeg("seg-mode", "mode", mode());
  document.querySelectorAll(".level").forEach(b => {
    b.classList.toggle("active", b.dataset.level === level());
    b.classList.toggle("locked", deckFor(kind(), b.dataset.level).length === 0);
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
    items = shuffle(deck().filter(c => cardState(c))).map(c => ({ card: c, isNew: false, graded: true }));
  } else {
    const due = dueCards().map(c => ({ card: c, isNew: false, graded: false }));
    const nw = newCards().map(c => ({ card: c, isNew: true, graded: false }));
    items = state.settings.order === "due" ? [...shuffle(due), ...shuffle(nw)] : shuffle([...nw, ...due]);
  }
  if (state.settings.maxSession) items = items.slice(0, state.settings.maxSession);
  if (items.length === 0) return;
  session = { queue: items, pos: 0, free, quiz: mode() === "quiz", kind: kind(), ok: 0, bad: 0, hints: 0 };
  showScreen("study");
  showFront();
}

function current() { return session.queue[session.pos]; }

function showFront() {
  const item = current();
  const c = item.card;
  const label = labelOf(c);
  session.hints = 0;
  session.answered = false;
  session.asked = [];      // lecturas preguntadas en esta tarjeta
  $("front").classList.remove("hidden");
  $("back").classList.add("hidden");
  const big = $("big-kanji");
  big.textContent = label;
  big.className = "big-kanji" + (label.length > 1 ? " len" + Math.min(label.length, 5) : "");
  $("badge-new").classList.toggle("hidden", !item.isNew || item.graded);
  $("badge-free").classList.toggle("hidden", !session.free);
  $("hints").innerHTML = "";
  $("front-cards").classList.toggle("hidden", session.quiz);
  $("front-quiz").classList.toggle("hidden", !session.quiz);
  if (session.quiz) {
    $("question").textContent = isWord(c) ? "¿Cómo se lee?" : "¿Cuál es una de sus lecturas?";
    askReading(c);
  } else {
    $("question").textContent = "¿Cómo se lee?";
    $("btn-hint").disabled = false;
    $("btn-hint").textContent = "💡 Pista";
  }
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
    box.innerHTML = "<b>Significa:</b> " + meaningsOf(c).join(", ");
    $("btn-hint").textContent = "💡 Otra pista";
  } else {
    const first = r => {
      const clean = cleanReading(r);
      const n = SMALL[kataToHira(clean)[1]] ? 2 : 1;
      return clean.slice(0, n) + "…";
    };
    const uniq = a => [...new Set(a)];
    if (isWord(c)) {
      box.innerHTML = '<b>Empieza con:</b> <span class="jp">' + first(c.r) + "</span>";
    } else {
      const on = uniq(c.on.map(first)).join("、");
      const kun = uniq(c.kun.map(first)).join("、");
      box.innerHTML = "<b>Empiezan con:</b> " +
        [on, kun].filter(Boolean).map(x => '<span class="jp">' + x + "</span>").join(" &nbsp;·&nbsp; ");
    }
    $("btn-hint").disabled = true;
    $("btn-hint").textContent = "Sin más pistas";
  }
  $("hints").appendChild(box);
}

// ---------- Alternativas ----------
// Las opciones incorrectas son variaciones de la respuesta que suenan
// parecido (sonido sordo/sonoro, vocal larga, っ pequeña...).
const VOICE = {
  か:"が",き:"ぎ",く:"ぐ",け:"げ",こ:"ご",さ:"ざ",し:"じ",す:"ず",せ:"ぜ",そ:"ぞ",
  た:"だ",て:"で",と:"ど",は:"ばぱ",ひ:"びぴ",ふ:"ぶぷ",へ:"べぺ",ほ:"ぼぽ"
};
const VOICE_SWAP = {};
Object.entries(VOICE).forEach(([a, bs]) => {
  const group = [a, ...bs];
  group.forEach(x => { VOICE_SWAP[x] = group.filter(y => y !== x); });
});
const O_U_ROW = "おこごそぞとどのほぼぽもよろょうくぐすずつぬふぶぷむゆるゅ";
const I_ROW = "きぎしじちにひびぴみり";
const SMALL_TO_BIG = { ゃ:"や", ゅ:"ゆ", ょ:"よ" };
const BIG_TO_SMALL = { や:"ゃ", ゆ:"ゅ", よ:"ょ" };
const GEMINABLE = "かきくけこさしすせそたちつてとぱぴぷぺぽ";

function mutations(r) {
  const a = [...r];
  const out = new Set();
  const put = (i, del, ins) => out.add([...a.slice(0, i), ...ins, ...a.slice(i + del)].join(""));
  a.forEach((ch, i) => {
    (VOICE_SWAP[ch] || []).forEach(v => put(i, 1, [v]));                     // か ↔ が
    if (ch === "う" && i > 0 && O_U_ROW.includes(a[i - 1])) put(i, 1, []);   // こう → こ
    if (O_U_ROW.includes(ch) && a[i + 1] !== "う" && ch !== "う") put(i + 1, 0, ["う"]); // こ → こう
    if (ch === "っ") put(i, 1, []);                                         // がっこう → がこう
    if (i > 0 && GEMINABLE.includes(ch) && !"っんー".includes(a[i - 1])) put(i, 0, ["っ"]); // かこ → かっこ
    if (SMALL_TO_BIG[ch]) put(i, 1, [SMALL_TO_BIG[ch]]);                     // きょう → きよう
    if (BIG_TO_SMALL[ch] && i > 0 && I_ROW.includes(a[i - 1])) put(i, 1, [BIG_TO_SMALL[ch]]);
    if (ch === "ん" && a.length > 2) put(i, 1, []);                          // ん de más o de menos
  });
  out.delete(r);
  return [...out];
}

// Lecturas que se pueden preguntar
function askable(c) {
  if (isWord(c)) return [c.r];
  // Se evitan lecturas sueltas como 〜び o ジッ, que solo existen dentro de palabras
  const plain = [...c.on, ...c.kun].filter(r => !r.includes("-") && !/[っッ]$/.test(r));
  const list = plain.length ? plain : [...c.on, ...c.kun];
  return [...new Set(list.map(r => kataToHira(cleanReading(r))))];
}

// Pregunta una lectura que todavía no haya salido en esta tarjeta
function askReading(c) {
  const left = askable(c).filter(r => !session.asked.includes(r));
  const correct = left[Math.floor(Math.random() * left.length)];
  session.asked.push(correct);
  renderOptions(c, correct);
  $("btn-other").classList.toggle("hidden", left.length < 2);
}

function makeOptions(c, correct) {
  const valid = new Set(readingsOf(c));
  const wrong = [];
  const add = x => { if (x && !x.endsWith("っ") && !valid.has(x) && !wrong.includes(x) && wrong.length < 3) wrong.push(x); };
  shuffle(mutations(correct)).forEach(add);
  // Si faltan, se usan lecturas reales de otras tarjetas, las más parecidas primero
  if (wrong.length < 3) {
    const shared = x => [...x].filter(ch => correct.includes(ch)).length - Math.abs(x.length - correct.length);
    const pool = shuffle([...new Set([...KANJI, ...EXTRA, ...WORDS].filter(o => o !== c).flatMap(readingsOf))])
      .filter(x => Math.abs(x.length - correct.length) <= 1)
      .sort((a, b) => shared(b) - shared(a));
    pool.forEach(add);
  }
  return shuffle([correct, ...wrong]).map(x => ({ text: x, ok: x === correct }));
}

// Marca la respuesta correcta y pasa al reverso después de un momento
function closeQuestion(right) {
  session.answered = true;
  const mine = session;
  $("options").querySelectorAll(".opt").forEach(x => { if (x.dataset.ok) x.classList.add("right"); });
  setTimeout(() => { if (session === mine) answer(right); }, right ? 500 : 1100);
}

function renderOptions(c, correct) {
  const opts = makeOptions(c, correct);
  $("options").innerHTML = opts.map(o =>
    '<button class="opt"' + (o.ok ? ' data-ok="1"' : "") + ">" + o.text + "<small>" + toRomaji(o.text) + "</small></button>"
  ).join("");
  $("options").querySelectorAll(".opt").forEach((b, i) => {
    b.onclick = () => {
      if (session.answered) return;
      if (!opts[i].ok) b.classList.add("wrong");
      closeQuestion(opts[i].ok);
    };
  });
}

// ---------- Responder ----------
function answer(correct) {
  const item = current();
  if (!item.graded) {
    // Con pista o con «Otra lectura», el acierto cuenta a medias
    grade(item, correct, session.hints > 0 || session.asked.length > 1, session.quiz);
    item.graded = true;
    if (correct) session.ok++; else session.bad++;
  }
  // Si fallaste, vuelve a aparecer unas tarjetas más adelante
  if (!correct) {
    const again = { card: item.card, isNew: false, graded: true };
    session.queue.splice(Math.min(session.pos + 4, session.queue.length), 0, again);
  }
  showBack(correct);
}

function grade(item, correct, half, quiz) {
  const key = keyOf(item.card);
  const s = state.cards[key] || { lvl: 0, ok: 0, fail: 0 };
  if (item.isNew) {
    const k = session.kind;
    if (!state.newToday[k] || state.newToday[k].date !== today()) state.newToday[k] = { date: today(), count: 0 };
    state.newToday[k].count++;
  }
  let days = 1;
  if (correct && !half) {
    s.lvl = Math.min(s.lvl + 1, MAX_LEVEL);
    s.ok++;
    days = INTERVALS[s.lvl];
    if (quiz) days = Math.min(days, QUIZ_MAX_DAYS);
  } else if (correct) {
    s.ok++; // acierto a medias: no sube de nivel, vuelve mañana
  } else {
    s.lvl = 0;
    s.fail++;
  }
  s.due = addDays(days);
  state.cards[key] = s;
  saveState();
}

// ---------- Reverso de la tarjeta ----------
const SPEAKER = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16.5 12a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/><path d="M14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
function sayBtn(text) {
  return '<button class="say" data-say="' + text + '" aria-label="Escuchar">' + SPEAKER + "</button>";
}
function kanaHTML(r) {
  // "ひと.つ" -> ひと + つ (lo que va después del punto, en gris)
  const clean = r.replace(/-/g, "〜");
  const parts = clean.split(".");
  return parts.length > 1 ? parts[0] + '<span class="oku">' + parts[1] + "</span>" : clean;
}
function readingRows(list) {
  return list.map(r =>
    '<div class="reading"><span class="kana">' + kanaHTML(r) + "</span>" +
    '<span class="pron">' + toRomaji(r) + "</span>" + sayBtn(r) + "</div>"
  ).join("");
}
// Texto japonés donde cada kanji con ficha se puede tocar.
// marks: los kanjis que se destacan con color.
function jp(text, marks) {
  return [...text].map(ch => {
    const inner = marks && marks.includes(ch) ? "<mark>" + ch + "</mark>" : ch;
    return KANJI_BY_CHAR[ch] ? '<span class="kj" data-kanji="' + ch + '">' + inner + "</span>" : inner;
  }).join("");
}
function exampleHTML(e, chars) {
  return '<div class="example">' +
    (e.w ? '<div class="ex-word"><span class="w">' + jp(e.w) + '</span><span class="r">' + e.r +
      '</span><span class="p">' + toRomaji(e.r) + "</span>" + sayBtn(e.r) + "</div>" : "") +
    '<div class="ex-sentence"><div class="txt">' +
      '<div class="jp">' + jp(e.s, chars) + "</div>" +
      '<div class="kana">' + e.sr + "</div>" +
      '<div class="es">' + e.t + "</div>" +
    "</div>" + sayBtn(e.s) + "</div>" +
    (e.n ? '<div class="ex-note">⚠ ' + jp(e.n) + "</div>" : "") +
  "</div>";
}
const GUIDE =
  '<details class="guide"><summary>¿Cómo se pronuncia el romaji?</summary><ul>' +
  "<li><b>h</b> no es muda: suena como una j muy suave, como un suspiro.</li>" +
  "<li><b>j</b> (ji, ja, ju, jo) como la «y» de «yo» dicha con fuerza.</li>" +
  "<li><b>g</b> siempre como en «gato»: gi suena «gui», ge suena «gue».</li>" +
  "<li><b>z</b> es una «s» zumbada, como la z del inglés «zoo».</li>" +
  "<li><b>r</b> siempre suave, como en «pero», nunca como en «perro».</li>" +
  "<li><b>ou</b>, <b>oo</b>, <b>uu</b>: la vocal se alarga (kou ≈ «koo»).</li>" +
  "<li><b>ei</b> suele sonar como una «e» larga (sensei ≈ «sensee»).</li>" +
  "<li><b>Letra doble</b> (kk, pp, tch): pequeña pausa antes.</li>" +
  "<li><b>u</b> final casi no se oye: «desu» suena como «des».</li>" +
  "</ul></details>";

// Las piezas que forman el kanji, con su significado (ver parts-data.js)
function compositionHTML(c) {
  const info = PARTS[c.k];
  if (!info) return "";
  const pieces = info.parts.map(x => {
    const own = PIECES[x.p];
    const card = KANJI_BY_CHAR[x.p];
    const glyph = (own && own.g) || x.p;
    const tags =
      (own && own.of ? "<i>forma de " + own.of + "</i>" : "") +
      (x.radical ? '<i class="rad">radical</i>' : "") +
      (x.sound ? '<i class="snd">♪ da el sonido ' + x.sound + '<span class="pron"> (' + toRomaji(x.sound) + ")</span></i>" : "");
    const body = '<span class="ck">' + glyph + '</span><span class="cm"><b>' + (own ? own.m : card.m[0]) + "</b>" + tags + "</span>";
    return card
      ? '<button class="piece" data-open="' + x.p + '">' + body + '<span class="go">›</span></button>'
      : '<div class="piece">' + body + "</div>";
  }).join("");
  const note = info.note ? '<p class="comp-note">' + (pieces ? "" : "<b>No se divide en piezas.</b> ") + jp(info.note) + "</p>" : "";
  return "<h3>Composición <small>· las piezas que lo forman</small></h3>" +
    (pieces ? '<div class="pieces">' + pieces + "</div>" : "") + note;
}

// Frases de la app donde aparece un kanji que no tiene ejemplos propios
function phrasesWith(ch) {
  const seen = new Set();
  return [...KANJI.flatMap(k => k.ex), ...WORDS]
    .filter(e => e.s.includes(ch) && !seen.has(e.s) && seen.add(e.s))
    .sort((a, b) => b.w.includes(ch) - a.w.includes(ch))
    .map(e => e.w.includes(ch) ? e : { s: e.s, sr: e.sr, t: e.t });
}
function examplesHTML(c) {
  if (!c.extra) {
    // Si hay más de 3 ejemplos (como en los números), se eligen 3 al azar
    const list = c.ex.length > 3 ? shuffle(c.ex.slice()).slice(0, 3) : c.ex;
    return "<h3>Ejemplos</h3>" + list.map(e => exampleHTML(e, [c.k])).join("");
  }
  const list = phrasesWith(c.k).map(e => exampleHTML(e, [c.k]));
  let html = "";
  if (list.length) {
    html += "<h3>Frases donde aparece</h3>" + list.slice(0, 3).join("");
    if (list.length > 3) {
      html += '<details class="more"><summary>Ver ' + (list.length - 3) + " más</summary>" + list.slice(3).join("") + "</details>";
    }
  }
  // Los que sirven para contar (個, 枚, 匹…) muestran su tabla del 1 al 10
  COUNTERS.flatMap(g => g.items).filter(ct => ct.c.includes(c.k)).forEach(ct => {
    html += "<h3>Para contar <small>· " + ct.what + "</small></h3>" + ct.r.map((r, i) =>
      '<div class="counter"><div class="reading"><span class="c-k">' + jp(ct.c.replace("〜", "一二三四五六七八九十"[i])) +
      '</span><span class="kana">' + r + '</span><span class="pron">' + toRomaji(r.split(" ")[0]) + "</span>" + sayBtn(r.split(" ")[0]) + "</div></div>"
    ).join("");
  });
  // Si solo aparece en una nota, se enlaza la ficha que lo menciona
  if (!html) {
    html = "<h3>Aparece en la ficha de</h3><div class='chips'>" + KANJI.filter(k => k.ex.some(e => e.n && e.n.includes(c.k))).map(k =>
      '<button class="chip" data-open="' + k.k + '"><span class="ck">' + k.k + '</span><span class="cm">' + k.m[0] + "</span></button>"
    ).join("") + "</div>";
  }
  return html;
}

function levelTag(c) {
  const lv = c.extra ? c.lv : "N5";
  return lv ? '<span class="lv-tag">' + lv + "</span>" : "";
}

function kanjiCardHTML(c) {
  let html =
    '<div class="card-head"><div class="k-small">' + c.k + "</div>" +
    '<div class="meanings"><small>Significado ' + levelTag(c) + "</small>" + c.m.join("<br>") + "</div></div>";
  if (c.on.length) html += "<h3>On'yomi <small>· lectura de origen chino</small></h3>" + readingRows(c.on);
  if (c.kun.length) html += "<h3>Kun'yomi <small>· lectura japonesa</small></h3>" + readingRows(c.kun);
  html += compositionHTML(c) + examplesHTML(c);

  // Palabras de la sección Palabras que usan este kanji
  const words = WORDS.filter(w => w.w.includes(c.k));
  if (words.length) {
    html += "<h3>Palabras con este kanji</h3><div class='chips'>" + words.map(w =>
      '<button class="chip" data-open="w:' + w.w + '"><span class="ck">' + w.w + '</span><span class="cm">' + w.r + "<br>" + w.m + "</span></button>"
    ).join("") + "</div>";
  }

  if (c.num) {
    html += "<h3>Formas de contar <small>· cambia según lo que cuentas</small></h3>";
    html += COUNTERS.map(g =>
      '<div class="group-title">' + g.group + "</div>" +
      g.items.map(ct => {
        const r = ct.r[c.num - 1];
        const firstReading = r.split(" ")[0];
        return '<div class="counter">' +
          '<div class="c-head"><span class="c-k">' + jp(ct.c.replace("〜", c.k)) + '</span><span class="what">' + ct.what + "</span></div>" +
          '<div class="reading"><span class="kana">' + r + '</span><span class="pron">' + toRomaji(firstReading) + "</span>" + sayBtn(firstReading) + "</div>" +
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
        ((i + 1) * val).toLocaleString("es-CL") + "</span></div>" +
        '<div class="reading"><span class="kana">' + r + '</span><span class="pron">' + toRomaji(r) + "</span>" + sayBtn(r) + "</div></div>";
    }).join("");
  }
  return html + GUIDE;
}

function wordCardHTML(w) {
  let html =
    '<div class="card-head"><div class="k-small word' + (w.w.length > 3 ? " long" : "") + '">' + jp(w.w) + "</div>" +
    '<div class="meanings"><small>Significado</small>' + w.m + "</div></div>";
  html += "<h3>Lectura</h3>" + readingRows([w.r]);

  // Los kanjis que forman la palabra
  const chars = [...w.w].filter(ch => /[一-龯]/.test(ch));
  html += "<h3>Kanjis de esta palabra</h3><div class='chips'>" + chars.map(ch => {
    const k = KANJI_BY_CHAR[ch];
    return '<button class="chip" data-open="' + ch + '"><span class="ck">' + ch + '</span><span class="cm">' + k.m[0] + "<br>" + (k.extra ? k.lv : "N5") + "</span></button>";
  }).join("") + "</div>";

  html += "<h3>Ejemplo</h3>" + exampleHTML(Object.assign({}, w, { w: null }), chars);
  return html + GUIDE;
}

function cardHTML(c) { return isWord(c) ? wordCardHTML(c) : kanjiCardHTML(c); }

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
    const say = r => r + (state.settings.romaji ? " (" + toRomaji(r) + ")" : "");
    const asked = session.asked;
    if (correct && asked.length > 1) {
      res.className = "result half";
      res.textContent = "≈ Medio correcta. También se lee " + asked.slice(0, -1).map(say).join(", ");
    } else if (correct) {
      res.textContent = session.hints > 0 ? "✓ Lo sabías (con pista)" : "✓ ¡Lo sabías!";
    } else {
      res.textContent = session.quiz
        ? "✗ Era " + say(asked[asked.length - 1]) + ". Volverá a salir"
        : "✗ No pasa nada, volverá a salir";
    }
  }
  $("card-back").innerHTML = cardHTML(c);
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
    const left = dueCards().length + newCards().length;
    const n = deck().filter(c => cardState(c) && cardState(c).due <= tomorrow).length;
    $("done-msg").textContent = left > 0 ? "Te quedan " + left + " tarjetas para hoy."
      : n > 0 ? "Mañana tendrás " + n + " para repasar." : "";
  }
  session = null;
  showScreen("done");
}

// ---------- Lista ----------
let listKind = "kanji";
let detailCard = null;

function statusOf(c) {
  const s = cardState(c);
  if (!s) return "st-new";
  if (s.lvl <= 1) return "st-learn";
  if (s.lvl <= 3) return "st-ok";
  return "st-strong";
}

function openList(k) {
  listKind = k || kind();
  $("list-search").value = "";
  renderList();
  showScreen("list");
}

function renderList() {
  renderSeg("seg-list-kind", "kind", listKind);
  const q = noAccents($("list-search").value.trim());
  const qKana = kataToHira($("list-search").value.trim());
  const items = deckFor(listKind);
  const match = c => {
    if (!q) return true;
    if (labelOf(c).includes($("list-search").value.trim())) return true;
    if (meaningsOf(c).some(m => noAccents(m).includes(q))) return true;
    return readingsOf(c).some(r => r.includes(qKana) || toRomaji(r).includes(q));
  };
  const grid = $("list-grid");
  grid.className = "grid" + (listKind === "word" ? " words" : "");
  let html = "";
  let lastCat = null;
  const found = items.filter(match);
  found.forEach(c => {
    if (isWord(c) && !q && c.cat !== lastCat) { html += '<div class="list-cat">' + c.cat + "</div>"; lastCat = c.cat; }
    html += '<button class="tile ' + statusOf(c) + '" data-open="' + keyOf(c) + '">' +
      '<span class="tk">' + labelOf(c) + '</span><span class="tm">' + meaningsOf(c)[0] + "</span></button>";
  });
  grid.innerHTML = html || '<div class="list-empty">No hay resultados</div>';
}

function findByKey(key) {
  if (key.startsWith("w:")) return WORDS.find(w => w.w === key.slice(2));
  return KANJI_BY_CHAR[key];
}

// ---------- Visitar fichas ----------
// Guarda el camino recorrido, para volver paso a paso al lugar exacto.
let trail = [];
const SCROLLER = { study: ".back-scroll", list: ".list-scroll", detail: ".back-scroll" };
function activeScreen() { return document.querySelector(".screen.active").id.replace("screen-", ""); }
function scroller(name) { return $("screen-" + name).querySelector(SCROLLER[name]); }

function openDetail(key) {
  const c = findByKey(key);
  if (!c) return;
  const from = activeScreen();
  const step = { screen: from, top: scroller(from).scrollTop };
  if (from === "detail") { step.card = detailCard; step.html = $("card-detail").innerHTML; }
  trail.push(step);
  renderDetail(c, cardHTML(c), 0);
}
function renderDetail(c, html, top) {
  detailCard = c;
  $("detail-title").textContent = isWord(c) ? "Palabra" : "Kanji";
  $("card-detail").innerHTML = html;
  renderDetailStatus();
  $("btn-detail-close").classList.toggle("hidden", trail.length < 2);
  showScreen("detail");
  scroller("detail").scrollTop = top;
}
function goBack() {
  const step = trail.pop();
  if (!step) return renderHome();
  if (step.screen === "detail") return renderDetail(step.card, step.html, step.top);
  if (step.screen === "list") renderList();
  showScreen(step.screen);
  scroller(step.screen).scrollTop = step.top;
}
// Vuelve de una vez a la tarjeta o a la lista donde empezó el recorrido
function closeDetail() { trail = trail.slice(0, 1); goBack(); }

// ---------- Ventanita de un kanji ----------
function openSheet(ch) {
  const c = KANJI_BY_CHAR[ch];
  const row = (name, list) => list.length
    ? '<div class="sheet-row"><small>' + name + "</small><div>" + list.map(r =>
        '<button class="sheet-read" data-say="' + r + '">' + kanaHTML(r) + '<span class="pron">' + toRomaji(r) + "</span></button>"
      ).join("") + "</div></div>"
    : "";
  $("sheet-body").innerHTML =
    '<div class="card-head"><div class="k-small">' + c.k + "</div>" +
    '<div class="meanings"><small>Significado ' + levelTag(c) + "</small>" + c.m.join(", ") + "</div></div>" +
    row("On'yomi", c.on) + row("Kun'yomi", c.kun);
  // Si ya estás en la ficha de ese kanji, no hace falta el botón
  const here = activeScreen() === "detail" ? detailCard : session && current().card;
  $("btn-sheet-open").classList.toggle("hidden", here === c);
  $("btn-sheet-open").dataset.key = ch;
  $("sheet").classList.remove("hidden");
}
function closeSheet() { $("sheet").classList.add("hidden"); }
function renderDetailStatus() {
  const c = detailCard;
  const s = cardState(c);
  const outside = !!c.extra && !isAdded(c);
  const labels = { "st-new": "Sin ver", "st-learn": "Aprendiendo", "st-ok": "Bien", "st-strong": "Dominado" };
  let txt = outside ? "No está en tus tarjetas" : labels[statusOf(c)];
  if (!outside && s) txt += " · próximo repaso: " + s.due.split("-").reverse().join("/");
  $("detail-status").textContent = txt;
  $("btn-add").classList.toggle("hidden", !outside);
  $("btn-known").classList.toggle("hidden", outside || !!(s && s.lvl >= KNOWN_LEVEL));
  $("btn-relearn").classList.toggle("hidden", !!c.extra || !s);
  $("btn-remove").classList.toggle("hidden", !c.extra || outside);
}

// ---------- Ajustes ----------
function applySettings() {
  const s = state.settings;
  document.body.classList.toggle("no-romaji", !s.romaji);
  document.body.classList.toggle("tap-kana", s.kana === "tap");
  document.body.style.setProperty("--zoom", s.textSize);
}
function renderSettings() {
  const s = state.settings;
  document.querySelectorAll("[data-set]").forEach(el => {
    if (el.type === "checkbox") el.checked = s[el.dataset.set];
    else el.value = String(s[el.dataset.set]);
  });
  $("backup-date").textContent = state.lastBackup
    ? "Último respaldo: " + state.lastBackup.split("-").reverse().join("/")
    : "Todavía no has hecho un respaldo.";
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
$("btn-list").onclick = () => openList();
$("btn-list-back").onclick = renderHome;
$("btn-detail-back").onclick = goBack;
$("btn-detail-close").onclick = closeDetail;
$("btn-dunno").onclick = () => { if (!session.answered) closeQuestion(false); };
$("btn-other").onclick = () => {
  if (session.answered) return;
  askReading(current().card);
  $("question").textContent = "¿Qué otra lectura tiene?";
};
$("btn-sheet-close").onclick = closeSheet;
$("sheet").onclick = e => { if (e.target === $("sheet")) closeSheet(); };
$("btn-sheet-open").onclick = e => { closeSheet(); openDetail(e.currentTarget.dataset.key); };
$("list-search").oninput = renderList;

$("seg-kind").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  state.settings.kind = b.dataset.kind; saveState(); renderHome();
};
$("seg-mode").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  state.settings.mode = b.dataset.mode; saveState(); renderHome();
};
$("seg-list-kind").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  listKind = b.dataset.kind; $("list-search").value = ""; renderList();
};
$("btn-settings").onclick = () => { renderSettings(); showScreen("settings"); };
$("btn-settings-back").onclick = renderHome;
document.querySelectorAll("[data-set]").forEach(el => {
  el.onchange = () => {
    const name = el.dataset.set;
    const old = state.settings[name];
    state.settings[name] = el.type === "checkbox" ? el.checked : typeof old === "number" ? Number(el.value) : el.value;
    saveState();
    applySettings();
  };
});
$("btn-voice-test").onclick = () => speak("こんにちは。日本語を勉強しています。");

$("levels").onclick = e => {
  const b = e.target.closest(".level");
  if (!b) return;
  if (b.classList.contains("locked")) {
    $("home-msg").textContent = "El nivel " + b.dataset.level + " estará disponible más adelante.";
    return;
  }
  state.settings.level = b.dataset.level; saveState(); renderHome();
};

// "Ya me lo sé": pasa directo a repasos espaciados (14 días)
$("btn-known").onclick = () => {
  const key = keyOf(detailCard);
  const s = state.cards[key] || { lvl: 0, ok: 0, fail: 0 };
  s.lvl = KNOWN_LEVEL;
  s.due = addDays(INTERVALS[KNOWN_LEVEL]);
  state.cards[key] = s;
  saveState();
  renderDetailStatus();
};
$("btn-relearn").onclick = () => {
  if (!confirm("¿Volver a aprender esta tarjeta desde cero?")) return;
  delete state.cards[keyOf(detailCard)];
  saveState();
  renderDetailStatus();
};

// Kanjis que no son del mazo N5: tú decides cuáles estudiar
$("btn-add").onclick = () => {
  state.added.push(detailCard.k);
  saveState();
  renderDetailStatus();
};
$("btn-remove").onclick = () => {
  if (cardState(detailCard) && !confirm("¿Quitar este kanji de tus tarjetas? Se borra su progreso.")) return;
  state.added = state.added.filter(k => k !== detailCard.k);
  delete state.cards[detailCard.k];
  saveState();
  renderDetailStatus();
};

// Respaldo: copia tu progreso como texto (para pegarlo en Notas)
$("btn-export").onclick = async () => {
  state.lastBackup = today();
  saveState();
  renderSettings();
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    state = loadState();
    saveState();
    applySettings();
    renderSettings();
    alert("¡Progreso restaurado!");
  } catch (e) {
    alert("Ese texto no parece un respaldo válido.");
  }
};
$("btn-reset").onclick = () => {
  if (confirm("¿Seguro? Se borrará todo tu progreso y empezarás de cero.")) {
    state.cards = {};      // los ajustes se mantienen
    state.newToday = {};
    state.added = [];
    saveState();
    renderHome();
  }
};

document.addEventListener("click", e => {
  const say = e.target.closest("[data-say]");
  if (say) { speak(say.dataset.say); return; }
  const kj = e.target.closest("[data-kanji]");
  if (kj) { openSheet(kj.dataset.kanji); return; }
  const open = e.target.closest("[data-open]");
  if (open) { openDetail(open.dataset.open); return; }
  // Con el ajuste «Al tocar», el kana de la frase se descubre al tocarlo
  const kana = e.target.closest(".ex-sentence .kana");
  if (kana) kana.classList.toggle("show");
});
// ---------- Funcionar sin internet ----------
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}

applySettings();
renderHome();
