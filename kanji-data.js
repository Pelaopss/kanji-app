// =====================================================================
// DATOS DE LOS KANJIS
// ---------------------------------------------------------------------
// Cada kanji tiene:
//   k   : el kanji
//   m   : significados en español
//   on  : lecturas on'yomi (en katakana)
//   kun : lecturas kun'yomi (en hiragana). El punto separa la parte que
//         se escribe en hiragana después del kanji (ej: ひと.つ = 一つ)
//   num : (solo números) su valor, para mostrar las formas de contar
//   ex  : 3 ejemplos: palabra (w), su lectura (r), oración (s),
//         oración en kana (sr), traducción (t) y nota opcional (n)
// Para agregar kanjis nuevos basta con copiar un bloque y cambiarlo.
// =====================================================================

const KANJI = [
  {
    k: "一", m: ["uno"], on: ["イチ", "イツ"], kun: ["ひと", "ひと.つ"], num: 1,
    ex: [
      { w: "一つ", r: "ひとつ", s: "りんごを一つください。", sr: "りんごを ひとつ ください。", t: "Una manzana, por favor." },
      { w: "一人", r: "ひとり", s: "一人で東京に行きます。", sr: "ひとりで とうきょうに いきます。", t: "Voy solo/a a Tokio.", n: "Lectura especial: no es «ichinin»." },
      { w: "一月", r: "いちがつ", s: "一月はとても寒いです。", sr: "いちがつは とても さむいです。", t: "Enero es muy frío." }
    ]
  },
  {
    k: "二", m: ["dos"], on: ["ニ"], kun: ["ふた", "ふた.つ"], num: 2,
    ex: [
      { w: "二つ", r: "ふたつ", s: "卵を二つ食べました。", sr: "たまごを ふたつ たべました。", t: "Comí dos huevos." },
      { w: "二人", r: "ふたり", s: "二人で映画を見ます。", sr: "ふたりで えいがを みます。", t: "Vemos una película los dos.", n: "Lectura especial: no es «ninin»." },
      { w: "二月", r: "にがつ", s: "二月に日本へ行きます。", sr: "にがつに にほんへ いきます。", t: "En febrero voy a Japón." }
    ]
  },
  {
    k: "三", m: ["tres"], on: ["サン"], kun: ["み", "み.つ", "みっ.つ"], num: 3,
    ex: [
      { w: "三つ", r: "みっつ", s: "箱が三つあります。", sr: "はこが みっつ あります。", t: "Hay tres cajas." },
      { w: "三人", r: "さんにん", s: "学生が三人います。", sr: "がくせいが さんにん います。", t: "Hay tres estudiantes." },
      { w: "三日", r: "みっか", s: "三日休みます。", sr: "みっか やすみます。", t: "Descanso tres días." }
    ]
  },
  {
    k: "四", m: ["cuatro"], on: ["シ"], kun: ["よ", "よ.つ", "よっ.つ", "よん"], num: 4,
    ex: [
      { w: "四つ", r: "よっつ", s: "いすが四つあります。", sr: "いすが よっつ あります。", t: "Hay cuatro sillas." },
      { w: "四人", r: "よにん", s: "家族は四人です。", sr: "かぞくは よにんです。", t: "Mi familia es de cuatro personas.", n: "Ojo: «yonin», no «shinin» ni «yonnin»." },
      { w: "四月", r: "しがつ", s: "四月に学校が始まります。", sr: "しがつに がっこうが はじまります。", t: "En abril empieza la escuela." }
    ]
  },
  {
    k: "五", m: ["cinco"], on: ["ゴ"], kun: ["いつ", "いつ.つ"], num: 5,
    ex: [
      { w: "五つ", r: "いつつ", s: "みかんを五つ買いました。", sr: "みかんを いつつ かいました。", t: "Compré cinco mandarinas." },
      { w: "五人", r: "ごにん", s: "五人で昼ご飯を食べます。", sr: "ごにんで ひるごはんを たべます。", t: "Almorzamos los cinco." },
      { w: "五分", r: "ごふん", s: "駅まで五分です。", sr: "えきまで ごふんです。", t: "Son cinco minutos hasta la estación." }
    ]
  },
  {
    k: "六", m: ["seis"], on: ["ロク"], kun: ["む", "む.つ", "むっ.つ", "むい"], num: 6,
    ex: [
      { w: "六つ", r: "むっつ", s: "コップが六つあります。", sr: "コップが むっつ あります。", t: "Hay seis vasos." },
      { w: "六時", r: "ろくじ", s: "毎朝六時に起きます。", sr: "まいあさ ろくじに おきます。", t: "Me levanto a las seis cada mañana." },
      { w: "六百", r: "ろっぴゃく", s: "このパンは六百円です。", sr: "この パンは ろっぴゃくえんです。", t: "Este pan cuesta 600 yenes.", n: "ろく + ひゃく se junta y queda «roppyaku»." }
    ]
  },
  {
    k: "七", m: ["siete"], on: ["シチ"], kun: ["なな", "なな.つ", "なの"], num: 7,
    ex: [
      { w: "七つ", r: "ななつ", s: "星が七つ見えます。", sr: "ほしが ななつ みえます。", t: "Se ven siete estrellas." },
      { w: "七時", r: "しちじ", s: "七時に家を出ます。", sr: "しちじに いえを でます。", t: "Salgo de casa a las siete." },
      { w: "七日", r: "なのか", s: "七月七日は七夕です。", sr: "しちがつ なのかは たなばたです。", t: "El 7 de julio es Tanabata (festival de las estrellas)." }
    ]
  },
  {
    k: "八", m: ["ocho"], on: ["ハチ"], kun: ["や", "や.つ", "やっ.つ", "よう"], num: 8,
    ex: [
      { w: "八つ", r: "やっつ", s: "クッキーを八つ作りました。", sr: "クッキーを やっつ つくりました。", t: "Hice ocho galletas." },
      { w: "八時", r: "はちじ", s: "八時に会いましょう。", sr: "はちじに あいましょう。", t: "Juntémonos a las ocho." },
      { w: "八百屋", r: "やおや", s: "八百屋で野菜を買います。", sr: "やおやで やさいを かいます。", t: "Compro verduras en la verdulería.", n: "Lectura especial." }
    ]
  },
  {
    k: "九", m: ["nueve"], on: ["キュウ", "ク"], kun: ["ここの", "ここの.つ"], num: 9,
    ex: [
      { w: "九つ", r: "ここのつ", s: "九つの国を旅行しました。", sr: "ここのつの くにを りょこうしました。", t: "Viajé por nueve países." },
      { w: "九時", r: "くじ", s: "授業は九時からです。", sr: "じゅぎょうは くじからです。", t: "La clase es desde las nueve." },
      { w: "九十", r: "きゅうじゅう", s: "祖父は九十歳です。", sr: "そふは きゅうじゅっさいです。", t: "Mi abuelo tiene 90 años." }
    ]
  },
  {
    k: "十", m: ["diez"], on: ["ジュウ", "ジッ", "ジュッ"], kun: ["とお", "と"], num: 10,
    ex: [
      { w: "十日", r: "とおか", s: "十日に給料をもらいます。", sr: "とおかに きゅうりょうを もらいます。", t: "Recibo el sueldo el día 10." },
      { w: "十分", r: "じゅっぷん", s: "あと十分で着きます。", sr: "あと じゅっぷんで つきます。", t: "Llego en diez minutos más." },
      { w: "十月", r: "じゅうがつ", s: "十月に友達が来ます。", sr: "じゅうがつに ともだちが きます。", t: "En octubre viene un amigo." }
    ]
  },
  {
    k: "日", m: ["sol", "día"], on: ["ニチ", "ジツ"], kun: ["ひ", "-び", "-か"],
    ex: [
      { w: "日曜日", r: "にちようび", s: "日曜日は休みです。", sr: "にちようびは やすみです。", t: "El domingo es día libre." },
      { w: "日本", r: "にほん", s: "日本の料理が好きです。", sr: "にほんの りょうりが すきです。", t: "Me gusta la comida japonesa." },
      { w: "今日", r: "きょう", s: "今日はいい天気ですね。", sr: "きょうは いい てんきですね。", t: "Hoy hace buen tiempo, ¿no?", n: "Lectura especial: la palabra completa se lee «kyou»." }
    ]
  },
  {
    k: "月", m: ["luna", "mes"], on: ["ゲツ", "ガツ"], kun: ["つき"],
    ex: [
      { w: "月", r: "つき", s: "今夜は月がきれいです。", sr: "こんやは つきが きれいです。", t: "Esta noche la luna está hermosa." },
      { w: "月曜日", r: "げつようび", s: "月曜日に会議があります。", sr: "げつようびに かいぎが あります。", t: "El lunes hay reunión." },
      { w: "三月", r: "さんがつ", s: "三月に桜が咲きます。", sr: "さんがつに さくらが さきます。", t: "En marzo florecen los cerezos." }
    ]
  },
  {
    k: "火", m: ["fuego"], on: ["カ"], kun: ["ひ", "-び", "ほ-"],
    ex: [
      { w: "火", r: "ひ", s: "火を消してください。", sr: "ひを けしてください。", t: "Apaga el fuego, por favor." },
      { w: "火曜日", r: "かようび", s: "火曜日はテストです。", sr: "かようびは テストです。", t: "El martes hay prueba." },
      { w: "花火", r: "はなび", s: "夏に花火を見ました。", sr: "なつに はなびを みました。", t: "En verano vi fuegos artificiales." }
    ]
  },
  {
    k: "水", m: ["agua"], on: ["スイ"], kun: ["みず"],
    ex: [
      { w: "水", r: "みず", s: "水をください。", sr: "みずを ください。", t: "Agua, por favor." },
      { w: "水曜日", r: "すいようび", s: "水曜日にプールへ行きます。", sr: "すいようびに プールへ いきます。", t: "El miércoles voy a la piscina." },
      { w: "水道", r: "すいどう", s: "水道の水を飲みます。", sr: "すいどうの みずを のみます。", t: "Tomo agua de la llave." }
    ]
  },
  {
    k: "木", m: ["árbol", "madera"], on: ["モク", "ボク"], kun: ["き", "こ-"],
    ex: [
      { w: "木", r: "き", s: "庭に大きい木があります。", sr: "にわに おおきい きが あります。", t: "Hay un árbol grande en el jardín." },
      { w: "木曜日", r: "もくようび", s: "木曜日は忙しいです。", sr: "もくようびは いそがしいです。", t: "El jueves estoy ocupado/a." },
      { w: "木の葉", r: "このは", s: "木の葉が落ちています。", sr: "このはが おちています。", t: "Están cayendo las hojas de los árboles." }
    ]
  },
  {
    k: "金", m: ["oro", "dinero", "metal"], on: ["キン", "コン"], kun: ["かね", "かな-"],
    ex: [
      { w: "お金", r: "おかね", s: "お金がありません。", sr: "おかねが ありません。", t: "No tengo dinero." },
      { w: "金曜日", r: "きんようび", s: "金曜日の夜は楽しいです。", sr: "きんようびの よるは たのしいです。", t: "Los viernes en la noche son entretenidos." },
      { w: "金色", r: "きんいろ", s: "金色の時計を買いました。", sr: "きんいろの とけいを かいました。", t: "Compré un reloj dorado." }
    ]
  },
  {
    k: "土", m: ["tierra", "suelo"], on: ["ド", "ト"], kun: ["つち"],
    ex: [
      { w: "土", r: "つち", s: "土に種を植えます。", sr: "つちに たねを うえます。", t: "Planto semillas en la tierra." },
      { w: "土曜日", r: "どようび", s: "土曜日に買い物をします。", sr: "どようびに かいものを します。", t: "El sábado hago las compras." },
      { w: "土地", r: "とち", s: "この土地は広いです。", sr: "この とちは ひろいです。", t: "Este terreno es amplio." }
    ]
  },
  {
    k: "人", m: ["persona"], on: ["ジン", "ニン"], kun: ["ひと"],
    ex: [
      { w: "人", r: "ひと", s: "あの人は先生です。", sr: "あの ひとは せんせいです。", t: "Esa persona es profesor/a." },
      { w: "日本人", r: "にほんじん", s: "私は日本人ではありません。", sr: "わたしは にほんじんでは ありません。", t: "No soy japonés/a." },
      { w: "三人", r: "さんにん", s: "部屋に三人います。", sr: "へやに さんにん います。", t: "Hay tres personas en la pieza." }
    ]
  },
  {
    k: "口", m: ["boca", "entrada, abertura"], on: ["コウ", "ク"], kun: ["くち"],
    ex: [
      { w: "口", r: "くち", s: "口を大きく開けてください。", sr: "くちを おおきく あけてください。", t: "Abra bien la boca, por favor." },
      { w: "入口", r: "いりぐち", s: "入口はあそこです。", sr: "いりぐちは あそこです。", t: "La entrada está allá.", n: "くち cambia a «guchi» al ir después de otra palabra." },
      { w: "人口", r: "じんこう", s: "東京の人口は多いです。", sr: "とうきょうの じんこうは おおいです。", t: "Tokio tiene mucha población." }
    ]
  },
  {
    k: "山", m: ["montaña"], on: ["サン"], kun: ["やま"],
    ex: [
      { w: "山", r: "やま", s: "山に登ります。", sr: "やまに のぼります。", t: "Subo a la montaña." },
      { w: "富士山", r: "ふじさん", s: "富士山はとても高いです。", sr: "ふじさんは とても たかいです。", t: "El monte Fuji es muy alto." },
      { w: "火山", r: "かざん", s: "日本には火山が多いです。", sr: "にほんには かざんが おおいです。", t: "En Japón hay muchos volcanes.", n: "さん cambia a «zan» en esta palabra." }
    ]
  },
  {
    k: "川", m: ["río"], on: ["セン"], kun: ["かわ"],
    ex: [
      { w: "川", r: "かわ", s: "川で泳ぎます。", sr: "かわで およぎます。", t: "Nado en el río." },
      { w: "小川", r: "おがわ", s: "小川の水はきれいです。", sr: "おがわの みずは きれいです。", t: "El agua del arroyo es limpia.", n: "かわ cambia a «gawa» al ir después de otra palabra." },
      { w: "隅田川", r: "すみだがわ", s: "隅田川で花火大会があります。", sr: "すみだがわで はなびたいかいが あります。", t: "En el río Sumida hay un festival de fuegos artificiales." }
    ]
  },
  {
    k: "大", m: ["grande"], on: ["ダイ", "タイ"], kun: ["おお-", "おお.きい"],
    ex: [
      { w: "大きい", r: "おおきい", s: "大きい犬がいます。", sr: "おおきい いぬが います。", t: "Hay un perro grande." },
      { w: "大学", r: "だいがく", s: "大学で日本語を勉強しています。", sr: "だいがくで にほんごを べんきょうしています。", t: "Estudio japonés en la universidad." },
      { w: "大切", r: "たいせつ", s: "家族は大切です。", sr: "かぞくは たいせつです。", t: "La familia es importante." }
    ]
  },
  {
    k: "小", m: ["pequeño"], on: ["ショウ"], kun: ["ちい.さい", "こ-", "お-"],
    ex: [
      { w: "小さい", r: "ちいさい", s: "小さい猫がいます。", sr: "ちいさい ねこが います。", t: "Hay un gato pequeño." },
      { w: "小学校", r: "しょうがっこう", s: "弟は小学校に行っています。", sr: "おとうとは しょうがっこうに いっています。", t: "Mi hermano menor va a la escuela básica." },
      { w: "小鳥", r: "ことり", s: "小鳥が鳴いています。", sr: "ことりが ないています。", t: "Un pajarito está cantando." }
    ]
  },
  {
    k: "上", m: ["arriba", "encima", "subir"], on: ["ジョウ", "ショウ"], kun: ["うえ", "うわ-", "あ.がる", "あ.げる", "のぼ.る"],
    ex: [
      { w: "上", r: "うえ", s: "机の上に本があります。", sr: "つくえの うえに ほんが あります。", t: "Hay un libro sobre el escritorio." },
      { w: "上手", r: "じょうず", s: "母は料理が上手です。", sr: "ははは りょうりが じょうずです。", t: "Mi mamá cocina muy bien." },
      { w: "上がる", r: "あがる", s: "どうぞ、上がってください。", sr: "どうぞ、あがってください。", t: "Adelante, pase por favor." }
    ]
  },
  {
    k: "下", m: ["abajo", "debajo", "bajar"], on: ["カ", "ゲ"], kun: ["した", "さ.がる", "さ.げる", "くだ.さい", "お.りる"],
    ex: [
      { w: "下", r: "した", s: "いすの下に猫がいます。", sr: "いすの したに ねこが います。", t: "Hay un gato debajo de la silla." },
      { w: "地下鉄", r: "ちかてつ", s: "地下鉄で会社に行きます。", sr: "ちかてつで かいしゃに いきます。", t: "Voy a la oficina en metro." },
      { w: "下手", r: "へた", s: "私は歌が下手です。", sr: "わたしは うたが へたです。", t: "Canto mal.", n: "Lectura especial." }
    ]
  }
];

// Formas de contar del 1 al 10 según lo que se cuenta.
// Se muestran en la tarjeta de cada número.
const COUNTERS = [
  { c: "〜つ", what: "cosas en general",
    r: ["ひとつ", "ふたつ", "みっつ", "よっつ", "いつつ", "むっつ", "ななつ", "やっつ", "ここのつ", "とお"] },
  { c: "〜人", what: "personas",
    r: ["ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ろくにん", "しちにん / ななにん", "はちにん", "きゅうにん", "じゅうにん"] },
  { c: "〜日", what: "fechas del mes / días",
    r: ["ついたち (día 1) / いちにち (un día)", "ふつか", "みっか", "よっか", "いつか", "むいか", "なのか", "ようか", "ここのか", "とおか"] },
  { c: "〜枚", what: "cosas planas (papel, platos, camisas)",
    r: ["いちまい", "にまい", "さんまい", "よんまい", "ごまい", "ろくまい", "ななまい", "はちまい", "きゅうまい", "じゅうまい"] },
  { c: "〜匹", what: "animales pequeños",
    r: ["いっぴき", "にひき", "さんびき", "よんひき", "ごひき", "ろっぴき", "ななひき", "はっぴき", "きゅうひき", "じゅっぴき"] },
  { c: "〜本", what: "cosas largas (lápices, botellas)",
    r: ["いっぽん", "にほん", "さんぼん", "よんほん", "ごほん", "ろっぽん", "ななほん", "はっぽん", "きゅうほん", "じゅっぽん"] }
];
