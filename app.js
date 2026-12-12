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
  s.settings = Object.assign({ newPerDay: 10, level: "N5", kind: "kanji", mode: "cards" }, s.settings || {});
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
KANJI.forEach(c => { KANJI_BY_CHAR[c.k] = c; });

// ---------- Selección actual ----------
function level() { return state.settings.level; }
function kind() { return state.settings.kind; }
function mode() { return state.settings.mode; }
function deckFor(k, lv) { return (k === "word" ? WORD_DECKS : DECKS)[lv || level()] || []; }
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
// Los nuevos se eligen al azar entre los que aún no has visto
function newCards() { return shuffle(deck().filter(c => !cardState(c))).slice(0, newLeftToday()); }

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
  $("set-new").value = String(state.settings.newPerDay);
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
    items = shuffle([...nw, ...due]); // nuevos y repasos mezclados al azar
  }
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
    renderOptions(c);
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
      box.innerHTML = '<b>Empiezan con:</b> <span class="jp">' + on + "</span>" +
        (kun ? ' &nbsp;·&nbsp; <span class="jp">' + kun + "</span>" : "");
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

function pickCorrect(c) {
  if (isWord(c)) return c.r;
  // Se evitan lecturas sueltas como 〜び o ジッ, que solo existen dentro de palabras
  const plain = [...c.on, ...c.kun].filter(r => !r.includes("-") && !/[っッ]$/.test(r));
  const list = plain.length ? plain : [...c.on, ...c.kun];
  return kataToHira(cleanReading(list[Math.floor(Math.random() * list.length)]));
}

function makeOptions(c) {
  const valid = new Set(readingsOf(c));
  const correct = pickCorrect(c);
  const wrong = [];
  const add = x => { if (x && !x.endsWith("っ") && !valid.has(x) && !wrong.includes(x) && wrong.length < 3) wrong.push(x); };
  shuffle(mutations(correct)).forEach(add);
  // Si faltan, se usan lecturas reales de otras tarjetas, las más parecidas primero
  if (wrong.length < 3) {
    const shared = x => [...x].filter(ch => correct.includes(ch)).length - Math.abs(x.length - correct.length);
    const pool = shuffle([...new Set([...KANJI, ...WORDS].filter(o => o !== c).flatMap(readingsOf))])
      .filter(x => Math.abs(x.length - correct.length) <= 1)
      .sort((a, b) => shared(b) - shared(a));
    pool.forEach(add);
  }
  return shuffle([correct, ...wrong]).map(x => ({ text: x, ok: x === correct }));
}

function renderOptions(c) {
  const opts = makeOptions(c);
  $("options").innerHTML = opts.map((o, i) =>
    '<button class="opt" data-i="' + i + '">' + o.text + "<small>" + toRomaji(o.text) + "</small></button>"
  ).join("");
  $("options").querySelectorAll(".opt").forEach((b, i) => {
    b.onclick = () => {
      if (session.answered) return;
      session.answered = true;
      const right = opts[i].ok;
      $("options").querySelectorAll(".opt").forEach((x, j) => { if (opts[j].ok) x.classList.add("right"); });
      if (!right) b.classList.add("wrong");
      setTimeout(() => answer(right), right ? 500 : 1100);
    };
  });
}

// ---------- Responder ----------
function answer(correct) {
  const item = current();
  if (!item.graded) {
    grade(item, correct, session.hints > 0, session.quiz);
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

function grade(item, correct, usedHint, quiz) {
  const key = keyOf(item.card);
  const s = state.cards[key] || { lvl: 0, ok: 0, fail: 0 };
  if (item.isNew) {
    const k = session.kind;
    if (!state.newToday[k] || state.newToday[k].date !== today()) state.newToday[k] = { date: today(), count: 0 };
    state.newToday[k].count++;
  }
  let days = 1;
  if (correct && !usedHint) {
    s.lvl = Math.min(s.lvl + 1, MAX_LEVEL);
    s.ok++;
    days = INTERVALS[s.lvl];
    if (quiz) days = Math.min(days, QUIZ_MAX_DAYS);
  } else if (correct) {
    s.ok++; // acierto con pista: no sube de nivel, vuelve mañana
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
function highlight(sentence, chars) {
  return [...sentence].map(ch => chars.includes(ch) ? "<mark>" + ch + "</mark>" : ch).join("");
}
function exampleHTML(e, chars) {
  return '<div class="example">' +
    (e.w ? '<div class="ex-word"><span class="w">' + e.w + '</span><span class="r">' + e.r +
      '</span><span class="p">' + toRomaji(e.r) + "</span>" + sayBtn(e.r) + "</div>" : "") +
    '<div class="ex-sentence"><div class="txt">' +
      '<div class="jp">' + highlight(e.s, chars) + "</div>" +
      '<div class="kana">' + e.sr + "</div>" +
      '<div class="es">' + e.t + "</div>" +
    "</div>" + sayBtn(e.s) + "</div>" +
    (e.n ? '<div class="ex-note">⚠ ' + e.n + "</div>" : "") +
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

function kanjiCardHTML(c) {
  let html =
    '<div class="card-head"><div class="k-small">' + c.k + "</div>" +
    '<div class="meanings"><small>Significado</small>' + c.m.join("<br>") + "</div></div>";
  html += "<h3>On'yomi <small>· lectura de origen chino</small></h3>" + readingRows(c.on);
  if (c.kun.length) html += "<h3>Kun'yomi <small>· lectura japonesa</small></h3>" + readingRows(c.kun);

  // Si hay más de 3 ejemplos (como en los números), se eligen 3 al azar
  const examples = c.ex.length > 3 ? shuffle(c.ex.slice()).slice(0, 3) : c.ex;
  html += "<h3>Ejemplos</h3>" + examples.map(e => exampleHTML(e, [c.k])).join("");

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
          '<div class="c-head"><span class="c-k">' + ct.c.replace("〜", c.k) + '</span><span class="what">' + ct.what + "</span></div>" +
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
    '<div class="card-head"><div class="k-small word">' + w.w + "</div>" +
    '<div class="meanings"><small>Significado</small>' + w.m + "</div></div>";
  html += "<h3>Lectura</h3>" + readingRows([w.r]);

  // Los kanjis que forman la palabra
  const chars = [...w.w].filter(ch => /[一-龯]/.test(ch));
  html += "<h3>Kanjis de esta palabra</h3><div class='chips'>" + chars.map(ch => {
    const k = KANJI_BY_CHAR[ch];
    return k
      ? '<button class="chip" data-open="' + ch + '"><span class="ck">' + ch + '</span><span class="cm">' + k.m[0] + "<br>N5</span></button>"
      : '<div class="chip off"><span class="ck">' + ch + '</span><span class="cm">nivel<br>más alto</span></div>';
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
    res.textContent = correct
      ? (session.hints > 0 ? "✓ Lo sabías (con pista)" : "✓ ¡Lo sabías!")
      : "✗ No pasa nada, volverá a salir";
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
    const n = deck().filter(c => cardState(c) && cardState(c).due <= tomorrow).length;
    $("done-msg").textContent = n > 0 ? "Mañana tendrás " + n + " para repasar." : "";
  }
  session = null;
  showScreen("done");
}

// ---------- Lista ----------
let listKind = "kanji";
let detailCard = null;
let detailFrom = "list";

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

function openDetail(key, from) {
  const c = findByKey(key);
  if (!c) return;
  if (from) detailFrom = from;
  detailCard = c;
  $("detail-title").textContent = isWord(c) ? "Palabra" : "Kanji";
  $("card-detail").innerHTML = cardHTML(c);
  $("card-detail").parentElement.scrollTop = 0;
  renderDetailStatus();
  showScreen("detail");
}

function renderDetailStatus() {
  const s = cardState(detailCard);
  const labels = { "st-new": "Sin ver", "st-learn": "Aprendiendo", "st-ok": "Bien", "st-strong": "Dominado" };
  let txt = labels[statusOf(detailCard)];
  if (s) txt += " · próximo repaso: " + s.due.split("-").reverse().join("/");
  $("detail-status").textContent = txt;
  $("btn-known").classList.toggle("hidden", !!(s && s.lvl >= KNOWN_LEVEL));
  $("btn-relearn").classList.toggle("hidden", !s);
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
$("btn-detail-back").onclick = () => {
  if (detailFrom === "study") { showScreen("study"); return; }
  renderList(); showScreen("list");
};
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
$("set-new").onchange = e => { state.settings.newPerDay = Number(e.target.value); saveState(); renderHome(); };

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

// Respaldo: copia tu progreso como texto (para pegarlo en Notas)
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    state = loadState();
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
  const say = e.target.closest(".say");
  if (say) { speak(say.dataset.say); return; }
  const open = e.target.closest("[data-open]");
  if (open) {
    const inStudy = $("screen-study").classList.contains("active");
    openDetail(open.dataset.open, inStudy ? "study" : ($("screen-detail").classList.contains("active") ? null : "list"));
  }
});

// ---------- Funcionar sin internet ----------
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}

renderHome();
