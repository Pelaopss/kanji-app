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
      { w: "一月", r: "いちがつ", s: "一月はとても寒いです。", sr: "いちがつは とても さむいです。", t: "Enero es muy frío." },
      { w: "一時", r: "いちじ", s: "一時に昼ご飯を食べます。", sr: "いちじに ひるごはんを たべます。", t: "Almuerzo a la una." },
      { w: "一万円", r: "いちまんえん", s: "この靴は一万円です。", sr: "この くつは いちまんえんです。", t: "Estos zapatos cuestan 10.000 yenes." },
      { w: "一日", r: "ついたち", s: "四月一日は日曜日です。", sr: "しがつ ついたちは にちようびです。", t: "El 1 de abril es domingo.", n: "El día 1 del mes se dice «tsuitachi». «Un día» (duración) es いちにち." }
    ]
  },
  {
    k: "二", m: ["dos"], on: ["ニ"], kun: ["ふた", "ふた.つ"], num: 2,
    ex: [
      { w: "二つ", r: "ふたつ", s: "卵を二つ食べました。", sr: "たまごを ふたつ たべました。", t: "Comí dos huevos." },
      { w: "二人", r: "ふたり", s: "二人で映画を見ます。", sr: "ふたりで えいがを みます。", t: "Vemos una película los dos.", n: "Lectura especial: no es «ninin»." },
      { w: "二月", r: "にがつ", s: "二月に日本へ行きます。", sr: "にがつに にほんへ いきます。", t: "En febrero voy a Japón." },
      { w: "二時", r: "にじ", s: "会議は二時からです。", sr: "かいぎは にじからです。", t: "La reunión es desde las dos." },
      { w: "二千円", r: "にせんえん", s: "チケットは二千円です。", sr: "チケットは にせんえんです。", t: "La entrada cuesta 2.000 yenes." },
      { w: "二日", r: "ふつか", s: "二日に帰ります。", sr: "ふつかに かえります。", t: "Vuelvo el día 2.", n: "Lectura especial para fechas." }
    ]
  },
  {
    k: "三", m: ["tres"], on: ["サン"], kun: ["み", "み.つ", "みっ.つ"], num: 3,
    ex: [
      { w: "三つ", r: "みっつ", s: "箱が三つあります。", sr: "はこが みっつ あります。", t: "Hay tres cajas." },
      { w: "三人", r: "さんにん", s: "学生が三人います。", sr: "がくせいが さんにん います。", t: "Hay tres estudiantes." },
      { w: "三日", r: "みっか", s: "三日休みます。", sr: "みっか やすみます。", t: "Descanso tres días." },
      { w: "三時", r: "さんじ", s: "三時におやつを食べます。", sr: "さんじに おやつを たべます。", t: "A las tres como algo (la once)." },
      { w: "三百円", r: "さんびゃくえん", s: "コーヒーは三百円です。", sr: "コーヒーは さんびゃくえんです。", t: "El café cuesta 300 yenes.", n: "さん + ひゃく → «sanbyaku»." },
      { w: "三千円", r: "さんぜんえん", s: "三千円あります。", sr: "さんぜんえん あります。", t: "Tengo 3.000 yenes.", n: "さん + せん → «sanzen»." }
    ]
  },
  {
    k: "四", m: ["cuatro"], on: ["シ"], kun: ["よ", "よ.つ", "よっ.つ", "よん"], num: 4,
    ex: [
      { w: "四つ", r: "よっつ", s: "いすが四つあります。", sr: "いすが よっつ あります。", t: "Hay cuatro sillas." },
      { w: "四人", r: "よにん", s: "家族は四人です。", sr: "かぞくは よにんです。", t: "Mi familia es de cuatro personas.", n: "Ojo: «yonin», no «shinin» ni «yonnin»." },
      { w: "四月", r: "しがつ", s: "四月に学校が始まります。", sr: "しがつに がっこうが はじまります。", t: "En abril empieza la escuela." },
      { w: "四時", r: "よじ", s: "四時に駅で会いましょう。", sr: "よじに えきで あいましょう。", t: "Juntémonos a las cuatro en la estación.", n: "La hora es «yoji», no «yonji»." },
      { w: "四百円", r: "よんひゃくえん", s: "ジュースは四百円です。", sr: "ジュースは よんひゃくえんです。", t: "El jugo cuesta 400 yenes." },
      { w: "四日", r: "よっか", s: "四日は仕事です。", sr: "よっかは しごとです。", t: "El día 4 trabajo." }
    ]
  },
  {
    k: "五", m: ["cinco"], on: ["ゴ"], kun: ["いつ", "いつ.つ"], num: 5,
    ex: [
      { w: "五つ", r: "いつつ", s: "みかんを五つ買いました。", sr: "みかんを いつつ かいました。", t: "Compré cinco mandarinas." },
      { w: "五人", r: "ごにん", s: "五人で昼ご飯を食べます。", sr: "ごにんで ひるごはんを たべます。", t: "Almorzamos los cinco." },
      { w: "五分", r: "ごふん", s: "駅まで五分です。", sr: "えきまで ごふんです。", t: "Son cinco minutos hasta la estación." },
      { w: "五時", r: "ごじ", s: "五時に仕事が終わります。", sr: "ごじに しごとが おわります。", t: "El trabajo termina a las cinco." },
      { w: "五百円", r: "ごひゃくえん", s: "五百円玉を持っていますか。", sr: "ごひゃくえんだまを もっていますか。", t: "¿Tienes una moneda de 500 yenes?" },
      { w: "五日", r: "いつか", s: "五月五日は子供の日です。", sr: "ごがつ いつかは こどもの ひです。", t: "El 5 de mayo es el Día del Niño." }
    ]
  },
  {
    k: "六", m: ["seis"], on: ["ロク"], kun: ["む", "む.つ", "むっ.つ", "むい"], num: 6,
    ex: [
      { w: "六つ", r: "むっつ", s: "コップが六つあります。", sr: "コップが むっつ あります。", t: "Hay seis vasos." },
      { w: "六時", r: "ろくじ", s: "毎朝六時に起きます。", sr: "まいあさ ろくじに おきます。", t: "Me levanto a las seis cada mañana." },
      { w: "六百", r: "ろっぴゃく", s: "このパンは六百円です。", sr: "この パンは ろっぴゃくえんです。", t: "Este pan cuesta 600 yenes.", n: "ろく + ひゃく se junta y queda «roppyaku»." },
      { w: "六日", r: "むいか", s: "六日に試験があります。", sr: "むいかに しけんが あります。", t: "El día 6 hay examen." },
      { w: "六分", r: "ろっぷん", s: "あと六分で電車が来ます。", sr: "あと ろっぷんで でんしゃが きます。", t: "El tren llega en seis minutos." }
    ]
  },
  {
    k: "七", m: ["siete"], on: ["シチ"], kun: ["なな", "なな.つ", "なの"], num: 7,
    ex: [
      { w: "七つ", r: "ななつ", s: "星が七つ見えます。", sr: "ほしが ななつ みえます。", t: "Se ven siete estrellas." },
      { w: "七時", r: "しちじ", s: "七時に家を出ます。", sr: "しちじに いえを でます。", t: "Salgo de casa a las siete." },
      { w: "七日", r: "なのか", s: "七月七日は七夕です。", sr: "しちがつ なのかは たなばたです。", t: "El 7 de julio es Tanabata (festival de las estrellas)." },
      { w: "七千円", r: "ななせんえん", s: "このかばんは七千円です。", sr: "この かばんは ななせんえんです。", t: "Este bolso cuesta 7.000 yenes." },
      { w: "七歳", r: "ななさい", s: "妹は七歳です。", sr: "いもうとは ななさいです。", t: "Mi hermana menor tiene 7 años." }
    ]
  },
  {
    k: "八", m: ["ocho"], on: ["ハチ"], kun: ["や", "や.つ", "やっ.つ", "よう"], num: 8,
    ex: [
      { w: "八つ", r: "やっつ", s: "クッキーを八つ作りました。", sr: "クッキーを やっつ つくりました。", t: "Hice ocho galletas." },
      { w: "八時", r: "はちじ", s: "八時に会いましょう。", sr: "はちじに あいましょう。", t: "Juntémonos a las ocho." },
      { w: "八百屋", r: "やおや", s: "八百屋で野菜を買います。", sr: "やおやで やさいを かいます。", t: "Compro verduras en la verdulería.", n: "Lectura especial." },
      { w: "八百円", r: "はっぴゃくえん", s: "ラーメンは八百円です。", sr: "ラーメンは はっぴゃくえんです。", t: "El ramen cuesta 800 yenes.", n: "はち + ひゃく → «happyaku»." },
      { w: "八日", r: "ようか", s: "八日に引っ越します。", sr: "ようかに ひっこします。", t: "Me cambio de casa el día 8." }
    ]
  },
  {
    k: "九", m: ["nueve"], on: ["キュウ", "ク"], kun: ["ここの", "ここの.つ"], num: 9,
    ex: [
      { w: "九つ", r: "ここのつ", s: "九つの国を旅行しました。", sr: "ここのつの くにを りょこうしました。", t: "Viajé por nueve países." },
      { w: "九時", r: "くじ", s: "授業は九時からです。", sr: "じゅぎょうは くじからです。", t: "La clase es desde las nueve." },
      { w: "九十", r: "きゅうじゅう", s: "祖父は九十歳です。", sr: "そふは きゅうじゅっさいです。", t: "Mi abuelo tiene 90 años.", n: "Con 歳 cambia el sonido: きゅうじゅっさい." },
      { w: "九日", r: "ここのか", s: "九日は祝日です。", sr: "ここのかは しゅくじつです。", t: "El día 9 es feriado." },
      { w: "九百円", r: "きゅうひゃくえん", s: "全部で九百円です。", sr: "ぜんぶで きゅうひゃくえんです。", t: "En total son 900 yenes." }
    ]
  },
  {
    k: "十", m: ["diez"], on: ["ジュウ", "ジッ", "ジュッ"], kun: ["とお", "と"], num: 10,
    ex: [
      { w: "十日", r: "とおか", s: "十日に給料をもらいます。", sr: "とおかに きゅうりょうを もらいます。", t: "Recibo el sueldo el día 10." },
      { w: "十分", r: "じゅっぷん", s: "あと十分で着きます。", sr: "あと じゅっぷんで つきます。", t: "Llego en diez minutos más.", n: "十分 también se lee じゅうぶん, y ahí significa «suficiente»." },
      { w: "十月", r: "じゅうがつ", s: "十月に友達が来ます。", sr: "じゅうがつに ともだちが きます。", t: "En octubre viene un amigo." },
      { w: "十時", r: "じゅうじ", s: "十時に寝ます。", sr: "じゅうじに ねます。", t: "Me acuesto a las diez." },
      { w: "十歳", r: "じゅっさい", s: "息子は十歳です。", sr: "むすこは じゅっさいです。", t: "Mi hijo tiene 10 años." }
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
      { w: "木の葉", r: "このは", s: "木の葉が落ちています。", sr: "このはが おちています。", t: "Hay hojas de árbol caídas en el suelo." }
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
  },

  // ---------------- Números grandes y dinero ----------------
  {
    k: "百", m: ["cien"], on: ["ヒャク"], kun: [], mult: "百",
    ex: [
      { w: "百円", r: "ひゃくえん", s: "百円ショップで買いました。", sr: "ひゃくえん ショップで かいました。", t: "Lo compré en la tienda de 100 yenes." },
      { w: "三百", r: "さんびゃく", s: "全部で三百円です。", sr: "ぜんぶで さんびゃくえんです。", t: "En total son 300 yenes.", n: "Después de さん cambia a «byaku»." },
      { w: "八百", r: "はっぴゃく", s: "八百メートル走りました。", sr: "はっぴゃく メートル はしりました。", t: "Corrí 800 metros.", n: "はち + ひゃく → «happyaku»." }
    ]
  },
  {
    k: "千", m: ["mil"], on: ["セン"], kun: ["ち"], mult: "千",
    ex: [
      { w: "千円", r: "せんえん", s: "千円札を持っていますか。", sr: "せんえんさつを もっていますか。", t: "¿Tienes un billete de mil yenes?" },
      { w: "三千", r: "さんぜん", s: "この本は三千円です。", sr: "この ほんは さんぜんえんです。", t: "Este libro cuesta 3.000 yenes.", n: "Después de さん cambia a «zen»." },
      { w: "千葉", r: "ちば", s: "千葉に住んでいます。", sr: "ちばに すんでいます。", t: "Vivo en Chiba." }
    ]
  },
  {
    k: "万", m: ["diez mil"], on: ["マン", "バン"], kun: [], mult: "万",
    ex: [
      { w: "一万円", r: "いちまんえん", s: "一万円を借りました。", sr: "いちまんえんを かりました。", t: "Pedí prestados 10.000 yenes.", n: "En japonés se cuenta de 10.000 en 10.000: 10.000 = 一万." },
      { w: "万年筆", r: "まんねんひつ", s: "父に万年筆をもらいました。", sr: "ちちに まんねんひつを もらいました。", t: "Mi papá me regaló una pluma fuente." },
      { w: "万歳", r: "ばんざい", s: "みんなで「万歳！」と言いました。", sr: "みんなで「ばんざい！」と いいました。", t: "Todos gritaron «¡banzai!» (¡hurra!)." }
    ]
  },
  {
    k: "円", m: ["yen", "círculo"], on: ["エン"], kun: ["まる.い"],
    ex: [
      { w: "円", r: "えん", s: "このペンは百円です。", sr: "この ペンは ひゃくえんです。", t: "Este lápiz pasta cuesta 100 yenes." },
      { w: "千円", r: "せんえん", s: "千円で足りますか。", sr: "せんえんで たりますか。", t: "¿Alcanza con 1.000 yenes?" },
      { w: "円い", r: "まるい", s: "円いテーブルを買いました。", sr: "まるい テーブルを かいました。", t: "Compré una mesa redonda.", n: "Normalmente «redondo» se escribe 丸い." }
    ]
  },

  // ---------------- Tiempo ----------------
  {
    k: "年", m: ["año"], on: ["ネン"], kun: ["とし"],
    ex: [
      { w: "来年", r: "らいねん", s: "来年、結婚します。", sr: "らいねん、けっこんします。", t: "El próximo año me caso." },
      { w: "毎年", r: "まいとし", s: "毎年、ここに来ます。", sr: "まいとし、ここに きます。", t: "Vengo aquí todos los años.", n: "También se puede leer まいねん." },
      { w: "二十年", r: "にじゅうねん", s: "日本に二十年住んでいます。", sr: "にほんに にじゅうねん すんでいます。", t: "Vivo en Japón hace veinte años." }
    ]
  },
  {
    k: "時", m: ["hora", "tiempo"], on: ["ジ"], kun: ["とき"],
    ex: [
      { w: "時間", r: "じかん", s: "時間がありません。", sr: "じかんが ありません。", t: "No tengo tiempo." },
      { w: "時", r: "とき", s: "子供の時、よく泳ぎました。", sr: "こどもの とき、よく およぎました。", t: "Cuando era niño/a nadaba mucho." },
      { w: "時計", r: "とけい", s: "時計を見てください。", sr: "とけいを みてください。", t: "Mira el reloj.", n: "Lectura especial." }
    ]
  },
  {
    k: "分", m: ["minuto", "parte", "entender"], on: ["フン", "ブン", "ブ"], kun: ["わ.かる", "わ.ける"],
    ex: [
      { w: "分かる", r: "わかる", s: "日本語が少し分かります。", sr: "にほんごが すこし わかります。", t: "Entiendo un poco de japonés." },
      { w: "五分", r: "ごふん", s: "五分待ってください。", sr: "ごふん まってください。", t: "Espera cinco minutos, por favor.", n: "Según el número cambia a «pun»: いっぷん, さんぷん, じゅっぷん." },
      { w: "自分", r: "じぶん", s: "自分で作りました。", sr: "じぶんで つくりました。", t: "Lo hice yo mismo/a." }
    ]
  },
  {
    k: "半", m: ["mitad", "y media"], on: ["ハン"], kun: ["なか.ば"],
    ex: [
      { w: "七時半", r: "しちじはん", s: "七時半に起きます。", sr: "しちじはんに おきます。", t: "Me levanto a las siete y media." },
      { w: "半分", r: "はんぶん", s: "ケーキを半分食べました。", sr: "ケーキを はんぶん たべました。", t: "Me comí la mitad del pastel." },
      { w: "一時間半", r: "いちじかんはん", s: "一時間半かかります。", sr: "いちじかんはん かかります。", t: "Toma una hora y media." }
    ]
  },
  {
    k: "今", m: ["ahora"], on: ["コン", "キン"], kun: ["いま"],
    ex: [
      { w: "今", r: "いま", s: "今、何時ですか。", sr: "いま、なんじですか。", t: "¿Qué hora es ahora?" },
      { w: "今週", r: "こんしゅう", s: "今週は忙しいです。", sr: "こんしゅうは いそがしいです。", t: "Esta semana estoy ocupado/a." },
      { w: "今年", r: "ことし", s: "今年、日本へ行きたいです。", sr: "ことし、にほんへ いきたいです。", t: "Este año quiero ir a Japón.", n: "Lectura especial." }
    ]
  },
  {
    k: "午", m: ["mediodía"], on: ["ゴ"], kun: ["うま"],
    ex: [
      { w: "午前中", r: "ごぜんちゅう", s: "午前中は家にいます。", sr: "ごぜんちゅうは いえに います。", t: "Durante la mañana estoy en casa." },
      { w: "午後", r: "ごご", s: "午後三時に会いましょう。", sr: "ごご さんじに あいましょう。", t: "Juntémonos a las 3 de la tarde." },
      { w: "正午", r: "しょうご", s: "正午に昼ご飯を食べます。", sr: "しょうごに ひるごはんを たべます。", t: "Almuerzo al mediodía." }
    ]
  },
  {
    k: "前", m: ["antes", "delante"], on: ["ゼン"], kun: ["まえ"],
    ex: [
      { w: "前", r: "まえ", s: "駅の前で会いましょう。", sr: "えきの まえで あいましょう。", t: "Juntémonos frente a la estación." },
      { w: "名前", r: "なまえ", s: "お名前は何ですか。", sr: "おなまえは なんですか。", t: "¿Cómo se llama usted?" },
      { w: "午前", r: "ごぜん", s: "午前九時に始まります。", sr: "ごぜん くじに はじまります。", t: "Empieza a las 9 de la mañana." }
    ]
  },
  {
    k: "後", m: ["después", "detrás"], on: ["ゴ", "コウ"], kun: ["あと", "うし.ろ", "のち"],
    ex: [
      { w: "後で", r: "あとで", s: "後で電話します。", sr: "あとで でんわします。", t: "Te llamo después." },
      { w: "午後", r: "ごご", s: "午後は図書館に行きます。", sr: "ごごは としょかんに いきます。", t: "En la tarde voy a la biblioteca." },
      { w: "後ろ", r: "うしろ", s: "私の後ろに座ってください。", sr: "わたしの うしろに すわってください。", t: "Siéntate detrás de mí." }
    ]
  },
  {
    k: "毎", m: ["cada"], on: ["マイ"], kun: [],
    ex: [
      { w: "毎日", r: "まいにち", s: "毎日、日本語を勉強します。", sr: "まいにち、にほんごを べんきょうします。", t: "Estudio japonés todos los días." },
      { w: "毎朝", r: "まいあさ", s: "毎朝、コーヒーを飲みます。", sr: "まいあさ、コーヒーを のみます。", t: "Tomo café todas las mañanas." },
      { w: "毎週", r: "まいしゅう", s: "毎週、母に電話します。", sr: "まいしゅう、ははに でんわします。", t: "Llamo a mi mamá todas las semanas." }
    ]
  },
  {
    k: "週", m: ["semana"], on: ["シュウ"], kun: [],
    ex: [
      { w: "今週", r: "こんしゅう", s: "今週の土曜日は暇です。", sr: "こんしゅうの どようびは ひまです。", t: "Este sábado estoy libre." },
      { w: "週末", r: "しゅうまつ", s: "週末に何をしますか。", sr: "しゅうまつに なにを しますか。", t: "¿Qué haces el fin de semana?" },
      { w: "一週間", r: "いっしゅうかん", s: "一週間休みます。", sr: "いっしゅうかん やすみます。", t: "Descanso una semana." }
    ]
  },
  {
    k: "間", m: ["intervalo", "entre", "espacio"], on: ["カン", "ケン"], kun: ["あいだ", "ま"],
    ex: [
      { w: "時間", r: "じかん", s: "時間がかかります。", sr: "じかんが かかります。", t: "Toma tiempo." },
      { w: "間", r: "あいだ", s: "銀行と郵便局の間にあります。", sr: "ぎんこうと ゆうびんきょくの あいだに あります。", t: "Está entre el banco y el correo." },
      { w: "人間", r: "にんげん", s: "人間は一人では生きられません。", sr: "にんげんは ひとりでは いきられません。", t: "Los seres humanos no pueden vivir solos." }
    ]
  },
  {
    k: "何", m: ["qué", "cuántos"], on: ["カ"], kun: ["なに", "なん"],
    ex: [
      { w: "何", r: "なに", s: "何を食べますか。", sr: "なにを たべますか。", t: "¿Qué vas a comer?" },
      { w: "何人", r: "なんにん", s: "家族は何人ですか。", sr: "かぞくは なんにんですか。", t: "¿Cuántos son en tu familia?" },
      { w: "何曜日", r: "なんようび", s: "今日は何曜日ですか。", sr: "きょうは なんようびですか。", t: "¿Qué día de la semana es hoy?" }
    ]
  },

  // ---------------- Personas y familia ----------------
  {
    k: "男", m: ["hombre"], on: ["ダン", "ナン"], kun: ["おとこ"],
    ex: [
      { w: "男の人", r: "おとこのひと", s: "男の人が立っています。", sr: "おとこの ひとが たっています。", t: "Hay un hombre de pie." },
      { w: "男性", r: "だんせい", s: "男性用のトイレはどこですか。", sr: "だんせいようの トイレは どこですか。", t: "¿Dónde está el baño de hombres?" },
      { w: "長男", r: "ちょうなん", s: "私は長男です。", sr: "わたしは ちょうなんです。", t: "Soy el hijo mayor." }
    ]
  },
  {
    k: "女", m: ["mujer"], on: ["ジョ", "ニョ"], kun: ["おんな", "め"],
    ex: [
      { w: "女の人", r: "おんなのひと", s: "あの女の人は誰ですか。", sr: "あの おんなの ひとは だれですか。", t: "¿Quién es esa mujer?" },
      { w: "女性", r: "じょせい", s: "女性のトイレはあちらです。", sr: "じょせいの トイレは あちらです。", t: "El baño de mujeres está por allá." },
      { w: "彼女", r: "かのじょ", s: "彼女は学生です。", sr: "かのじょは がくせいです。", t: "Ella es estudiante." }
    ]
  },
  {
    k: "子", m: ["niño", "hijo"], on: ["シ", "ス"], kun: ["こ"],
    ex: [
      { w: "子供", r: "こども", s: "子供が公園で遊んでいます。", sr: "こどもが こうえんで あそんでいます。", t: "Los niños juegan en el parque." },
      { w: "女の子", r: "おんなのこ", s: "女の子が二人います。", sr: "おんなのこが ふたり います。", t: "Hay dos niñas." },
      { w: "椅子", r: "いす", s: "椅子に座ってください。", sr: "いすに すわってください。", t: "Siéntate en la silla." }
    ]
  },
  {
    k: "母", m: ["madre"], on: ["ボ"], kun: ["はは"],
    ex: [
      { w: "母", r: "はは", s: "母は料理が好きです。", sr: "ははは りょうりが すきです。", t: "A mi mamá le gusta cocinar.", n: "はは = mi mamá (al hablar de la propia)." },
      { w: "お母さん", r: "おかあさん", s: "お母さんは元気ですか。", sr: "おかあさんは げんきですか。", t: "¿Cómo está tu mamá?", n: "Lectura especial, para la mamá de otros o al llamarla." },
      { w: "祖母", r: "そぼ", s: "祖母は九十歳です。", sr: "そぼは きゅうじゅっさいです。", t: "Mi abuela tiene 90 años." }
    ]
  },
  {
    k: "父", m: ["padre"], on: ["フ"], kun: ["ちち"],
    ex: [
      { w: "父", r: "ちち", s: "父は会社員です。", sr: "ちちは かいしゃいんです。", t: "Mi papá es oficinista." },
      { w: "お父さん", r: "おとうさん", s: "お父さんはどこですか。", sr: "おとうさんは どこですか。", t: "¿Dónde está tu papá?", n: "Lectura especial." },
      { w: "祖父", r: "そふ", s: "祖父と釣りに行きます。", sr: "そふと つりに いきます。", t: "Voy a pescar con mi abuelo." }
    ]
  },
  {
    k: "友", m: ["amigo"], on: ["ユウ"], kun: ["とも"],
    ex: [
      { w: "友達", r: "ともだち", s: "友達と映画を見ます。", sr: "ともだちと えいがを みます。", t: "Veo una película con un amigo." },
      { w: "友人", r: "ゆうじん", s: "友人に手紙を書きました。", sr: "ゆうじんに てがみを かきました。", t: "Le escribí una carta a un amigo." },
      { w: "親友", r: "しんゆう", s: "彼は私の親友です。", sr: "かれは わたしの しんゆうです。", t: "Él es mi mejor amigo." }
    ]
  },
  {
    k: "名", m: ["nombre", "famoso"], on: ["メイ", "ミョウ"], kun: ["な"],
    ex: [
      { w: "名前", r: "なまえ", s: "名前を書いてください。", sr: "なまえを かいてください。", t: "Escribe tu nombre, por favor." },
      { w: "有名", r: "ゆうめい", s: "この店は有名です。", sr: "この みせは ゆうめいです。", t: "Esta tienda es famosa." },
      { w: "名字", r: "みょうじ", s: "名字は田中です。", sr: "みょうじは たなかです。", t: "Mi apellido es Tanaka." }
    ]
  },
  {
    k: "生", m: ["vida", "nacer", "crudo"], on: ["セイ", "ショウ"], kun: ["い.きる", "う.まれる", "なま"],
    ex: [
      { w: "先生", r: "せんせい", s: "山田先生は優しいです。", sr: "やまだせんせいは やさしいです。", t: "El profesor Yamada es amable." },
      { w: "生まれる", r: "うまれる", s: "東京で生まれました。", sr: "とうきょうで うまれました。", t: "Nací en Tokio." },
      { w: "誕生日", r: "たんじょうび", s: "誕生日おめでとう！", sr: "たんじょうび おめでとう！", t: "¡Feliz cumpleaños!" }
    ]
  },
  {
    k: "先", m: ["antes", "adelante", "punta"], on: ["セン"], kun: ["さき"],
    ex: [
      { w: "先生", r: "せんせい", s: "先生に質問します。", sr: "せんせいに しつもんします。", t: "Le pregunto al profesor." },
      { w: "先週", r: "せんしゅう", s: "先週、映画を見ました。", sr: "せんしゅう、えいがを みました。", t: "La semana pasada vi una película." },
      { w: "お先に", r: "おさきに", s: "お先に失礼します。", sr: "おさきに しつれいします。", t: "Con permiso, me retiro antes." }
    ]
  },

  // ---------------- Lugares y direcciones ----------------
  {
    k: "中", m: ["medio", "dentro", "centro"], on: ["チュウ", "ジュウ"], kun: ["なか"],
    ex: [
      { w: "中", r: "なか", s: "かばんの中に財布があります。", sr: "かばんの なかに さいふが あります。", t: "La billetera está dentro del bolso." },
      { w: "中国語", r: "ちゅうごくご", s: "中国語を勉強しています。", sr: "ちゅうごくごを べんきょうしています。", t: "Estoy estudiando chino." },
      { w: "一日中", r: "いちにちじゅう", s: "一日中雨でした。", sr: "いちにちじゅう あめでした。", t: "Llovió todo el día.", n: "じゅう al final = «durante todo»." }
    ]
  },
  {
    k: "外", m: ["fuera", "exterior"], on: ["ガイ", "ゲ"], kun: ["そと", "ほか", "はず.す"],
    ex: [
      { w: "外", r: "そと", s: "外は寒いです。", sr: "そとは さむいです。", t: "Afuera hace frío." },
      { w: "外国人", r: "がいこくじん", s: "外国人の友達がいます。", sr: "がいこくじんの ともだちが います。", t: "Tengo amigos extranjeros." },
      { w: "外す", r: "はずす", s: "眼鏡を外します。", sr: "めがねを はずします。", t: "Me saco los lentes." }
    ]
  },
  {
    k: "左", m: ["izquierda"], on: ["サ"], kun: ["ひだり"],
    ex: [
      { w: "左", r: "ひだり", s: "銀行は左にあります。", sr: "ぎんこうは ひだりに あります。", t: "El banco está a la izquierda." },
      { w: "左手", r: "ひだりて", s: "左手で書きます。", sr: "ひだりてで かきます。", t: "Escribo con la mano izquierda." },
      { w: "左右", r: "さゆう", s: "左右を確認してください。", sr: "さゆうを かくにんしてください。", t: "Revisa a ambos lados." }
    ]
  },
  {
    k: "右", m: ["derecha"], on: ["ウ", "ユウ"], kun: ["みぎ"],
    ex: [
      { w: "右", r: "みぎ", s: "次の角を右に曲がってください。", sr: "つぎの かどを みぎに まがってください。", t: "Dobla a la derecha en la próxima esquina." },
      { w: "右手", r: "みぎて", s: "右手を上げてください。", sr: "みぎてを あげてください。", t: "Levanta la mano derecha." },
      { w: "左右", r: "さゆう", s: "左右をよく見てください。", sr: "さゆうを よく みてください。", t: "Mira bien a ambos lados." }
    ]
  },
  {
    k: "東", m: ["este"], on: ["トウ"], kun: ["ひがし"],
    ex: [
      { w: "東", r: "ひがし", s: "太陽は東から昇ります。", sr: "たいようは ひがしから のぼります。", t: "El sol sale por el este." },
      { w: "東京", r: "とうきょう", s: "東京に住んでいます。", sr: "とうきょうに すんでいます。", t: "Vivo en Tokio." },
      { w: "東口", r: "ひがしぐち", s: "東口で会いましょう。", sr: "ひがしぐちで あいましょう。", t: "Juntémonos en la salida este." }
    ]
  },
  {
    k: "西", m: ["oeste"], on: ["セイ", "サイ"], kun: ["にし"],
    ex: [
      { w: "西", r: "にし", s: "太陽は西に沈みます。", sr: "たいようは にしに しずみます。", t: "El sol se pone por el oeste." },
      { w: "西口", r: "にしぐち", s: "西口から出てください。", sr: "にしぐちから でてください。", t: "Sal por la salida oeste." },
      { w: "関西", r: "かんさい", s: "関西の料理はおいしいです。", sr: "かんさいの りょうりは おいしいです。", t: "La comida de Kansai es rica." }
    ]
  },
  {
    k: "南", m: ["sur"], on: ["ナン"], kun: ["みなみ"],
    ex: [
      { w: "南", r: "みなみ", s: "南の島へ行きたいです。", sr: "みなみの しまへ いきたいです。", t: "Quiero ir a una isla del sur." },
      { w: "南口", r: "みなみぐち", s: "駅の南口で待っています。", sr: "えきの みなみぐちで まっています。", t: "Te espero en la salida sur de la estación." },
      { w: "南米", r: "なんべい", s: "南米から来ました。", sr: "なんべいから きました。", t: "Vengo de Sudamérica." }
    ]
  },
  {
    k: "北", m: ["norte"], on: ["ホク"], kun: ["きた"],
    ex: [
      { w: "北", r: "きた", s: "北の方は寒いです。", sr: "きたの ほうは さむいです。", t: "Hacia el norte hace frío." },
      { w: "北海道", r: "ほっかいどう", s: "北海道で雪を見ました。", sr: "ほっかいどうで ゆきを みました。", t: "Vi nieve en Hokkaido.", n: "ほく cambia a «hok»." },
      { w: "東北", r: "とうほく", s: "東北に祖母が住んでいます。", sr: "とうほくに そぼが すんでいます。", t: "Mi abuela vive en Tohoku (noreste de Japón)." }
    ]
  },
  {
    k: "国", m: ["país"], on: ["コク"], kun: ["くに"],
    ex: [
      { w: "国", r: "くに", s: "どこの国から来ましたか。", sr: "どこの くにから きましたか。", t: "¿De qué país vienes?" },
      { w: "外国", r: "がいこく", s: "外国に住みたいです。", sr: "がいこくに すみたいです。", t: "Quiero vivir en el extranjero." },
      { w: "中国", r: "ちゅうごく", s: "中国は大きい国です。", sr: "ちゅうごくは おおきい くにです。", t: "China es un país grande." }
    ]
  },
  {
    k: "店", m: ["tienda", "local"], on: ["テン"], kun: ["みせ"],
    ex: [
      { w: "店", r: "みせ", s: "あの店でパンを買います。", sr: "あの みせで パンを かいます。", t: "Compro pan en esa tienda." },
      { w: "店員", r: "てんいん", s: "店員さんに聞きました。", sr: "てんいんさんに ききました。", t: "Le pregunté al vendedor." },
      { w: "喫茶店", r: "きっさてん", s: "喫茶店でコーヒーを飲みます。", sr: "きっさてんで コーヒーを のみます。", t: "Tomo café en la cafetería." }
    ]
  },
  {
    k: "駅", m: ["estación"], on: ["エキ"], kun: [],
    ex: [
      { w: "駅", r: "えき", s: "駅はどこですか。", sr: "えきは どこですか。", t: "¿Dónde está la estación?" },
      { w: "東京駅", r: "とうきょうえき", s: "東京駅で乗り換えます。", sr: "とうきょうえきで のりかえます。", t: "Hago transbordo en la estación de Tokio." },
      { w: "駅前", r: "えきまえ", s: "駅前のカフェで待っています。", sr: "えきまえの カフェで まっています。", t: "Te espero en el café frente a la estación." }
    ]
  },
  {
    k: "道", m: ["camino", "calle"], on: ["ドウ", "トウ"], kun: ["みち"],
    ex: [
      { w: "道", r: "みち", s: "道を教えてください。", sr: "みちを おしえてください。", t: "Indíqueme el camino, por favor." },
      { w: "北海道", r: "ほっかいどう", s: "北海道は寒いです。", sr: "ほっかいどうは さむいです。", t: "Hokkaido es frío." },
      { w: "柔道", r: "じゅうどう", s: "柔道を習っています。", sr: "じゅうどうを ならっています。", t: "Estoy aprendiendo judo." }
    ]
  },
  {
    k: "社", m: ["empresa", "santuario"], on: ["シャ"], kun: ["やしろ"],
    ex: [
      { w: "会社", r: "かいしゃ", s: "会社まで電車で行きます。", sr: "かいしゃまで でんしゃで いきます。", t: "Voy a la empresa en tren." },
      { w: "神社", r: "じんじゃ", s: "神社でお参りします。", sr: "じんじゃで おまいりします。", t: "Rezo en el santuario.", n: "しゃ cambia a «ja» en esta palabra." },
      { w: "社長", r: "しゃちょう", s: "社長は今いません。", sr: "しゃちょうは いま いません。", t: "El presidente de la empresa no está ahora." }
    ]
  },
  {
    k: "学", m: ["estudiar", "aprender"], on: ["ガク"], kun: ["まな.ぶ"],
    ex: [
      { w: "学生", r: "がくせい", s: "私は学生です。", sr: "わたしは がくせいです。", t: "Soy estudiante." },
      { w: "学校", r: "がっこう", s: "学校まで歩きます。", sr: "がっこうまで あるきます。", t: "Camino hasta la escuela.", n: "がく cambia a «gak»." },
      { w: "学ぶ", r: "まなぶ", s: "日本の文化を学びます。", sr: "にほんの ぶんかを まなびます。", t: "Aprendo la cultura japonesa." }
    ]
  },
  {
    k: "校", m: ["escuela"], on: ["コウ"], kun: [],
    ex: [
      { w: "学校", r: "がっこう", s: "学校は八時に始まります。", sr: "がっこうは はちじに はじまります。", t: "La escuela empieza a las ocho." },
      { w: "高校生", r: "こうこうせい", s: "弟は高校生です。", sr: "おとうとは こうこうせいです。", t: "Mi hermano menor está en la enseñanza media." },
      { w: "校長", r: "こうちょう", s: "校長先生が話します。", sr: "こうちょうせんせいが はなします。", t: "Habla el director del colegio." }
    ]
  },

  // ---------------- Naturaleza y clima ----------------
  {
    k: "天", m: ["cielo"], on: ["テン"], kun: ["あま-"],
    ex: [
      { w: "天気", r: "てんき", s: "明日の天気はどうですか。", sr: "あしたの てんきは どうですか。", t: "¿Cómo estará el tiempo mañana?" },
      { w: "天ぷら", r: "てんぷら", s: "天ぷらが大好きです。", sr: "てんぷらが だいすきです。", t: "Me encanta el tempura." },
      { w: "天国", r: "てんごく", s: "ここは天国みたいです。", sr: "ここは てんごく みたいです。", t: "Esto parece el paraíso." }
    ]
  },
  {
    k: "気", m: ["espíritu", "energía", "ánimo"], on: ["キ", "ケ"], kun: [],
    ex: [
      { w: "天気", r: "てんき", s: "今日は天気がいいです。", sr: "きょうは てんきが いいです。", t: "Hoy hace buen tiempo." },
      { w: "元気", r: "げんき", s: "お元気ですか。", sr: "おげんきですか。", t: "¿Cómo está? (¿está bien?)" },
      { w: "気持ち", r: "きもち", s: "気持ちがいいです。", sr: "きもちが いいです。", t: "Se siente bien / qué agradable." }
    ]
  },
  {
    k: "雨", m: ["lluvia"], on: ["ウ"], kun: ["あめ"],
    ex: [
      { w: "雨", r: "あめ", s: "雨が降っています。", sr: "あめが ふっています。", t: "Está lloviendo." },
      { w: "大雨", r: "おおあめ", s: "昨日は大雨でした。", sr: "きのうは おおあめでした。", t: "Ayer llovió muchísimo." },
      { w: "梅雨", r: "つゆ", s: "六月は梅雨です。", sr: "ろくがつは つゆです。", t: "Junio es temporada de lluvias.", n: "Lectura especial." }
    ]
  },
  {
    k: "花", m: ["flor"], on: ["カ"], kun: ["はな"],
    ex: [
      { w: "花", r: "はな", s: "母に花をあげました。", sr: "ははに はなを あげました。", t: "Le regalé flores a mi mamá." },
      { w: "花見", r: "はなみ", s: "公園で花見をします。", sr: "こうえんで はなみを します。", t: "Vamos a ver los cerezos en flor al parque." },
      { w: "花瓶", r: "かびん", s: "花瓶に花を入れます。", sr: "かびんに はなを いれます。", t: "Pongo las flores en el florero." }
    ]
  },
  {
    k: "空", m: ["cielo", "vacío"], on: ["クウ"], kun: ["そら", "あ.く", "から"],
    ex: [
      { w: "空", r: "そら", s: "今日は空が青いです。", sr: "きょうは そらが あおいです。", t: "Hoy el cielo está azul." },
      { w: "空港", r: "くうこう", s: "空港まで迎えに行きます。", sr: "くうこうまで むかえに いきます。", t: "Voy a buscarte al aeropuerto." },
      { w: "空く", r: "あく", s: "この席は空いていますか。", sr: "この せきは あいていますか。", t: "¿Está libre este asiento?" }
    ]
  },
  {
    k: "電", m: ["electricidad"], on: ["デン"], kun: [],
    ex: [
      { w: "電車", r: "でんしゃ", s: "電車で学校に行きます。", sr: "でんしゃで がっこうに いきます。", t: "Voy a la escuela en tren." },
      { w: "電話番号", r: "でんわばんごう", s: "電話番号を教えてください。", sr: "でんわばんごうを おしえてください。", t: "Dame tu número de teléfono, por favor." },
      { w: "電気", r: "でんき", s: "電気を消してください。", sr: "でんきを けしてください。", t: "Apaga la luz, por favor." }
    ]
  },
  {
    k: "車", m: ["auto", "vehículo", "rueda"], on: ["シャ"], kun: ["くるま"],
    ex: [
      { w: "車", r: "くるま", s: "車で会社に行きます。", sr: "くるまで かいしゃに いきます。", t: "Voy en auto a la empresa." },
      { w: "電車", r: "でんしゃ", s: "電車が遅れています。", sr: "でんしゃが おくれています。", t: "El tren viene atrasado." },
      { w: "自転車", r: "じてんしゃ", s: "自転車に乗ります。", sr: "じてんしゃに のります。", t: "Ando en bicicleta." }
    ]
  },

  // ---------------- Cuerpo ----------------
  {
    k: "目", m: ["ojo", "número ordinal"], on: ["モク", "ボク"], kun: ["め"],
    ex: [
      { w: "目", r: "め", s: "目が痛いです。", sr: "めが いたいです。", t: "Me duelen los ojos." },
      { w: "一つ目", r: "ひとつめ", s: "一つ目の角を右です。", sr: "ひとつめの かどを みぎです。", t: "Es a la derecha en la primera esquina.", n: "目 después de un número = «-ésimo» (primero, segundo…)." },
      { w: "目的", r: "もくてき", s: "旅行の目的は何ですか。", sr: "りょこうの もくてきは なんですか。", t: "¿Cuál es el propósito del viaje?" }
    ]
  },
  {
    k: "手", m: ["mano"], on: ["シュ"], kun: ["て"],
    ex: [
      { w: "手", r: "て", s: "手を洗いましょう。", sr: "てを あらいましょう。", t: "Lavémonos las manos." },
      { w: "上手", r: "じょうず", s: "歌が上手ですね。", sr: "うたが じょうずですね。", t: "¡Cantas muy bien!" },
      { w: "歌手", r: "かしゅ", s: "好きな歌手は誰ですか。", sr: "すきな かしゅは だれですか。", t: "¿Quién es tu cantante favorito?" }
    ]
  },
  {
    k: "足", m: ["pie", "pierna", "bastar"], on: ["ソク"], kun: ["あし", "た.りる"],
    ex: [
      { w: "足", r: "あし", s: "足が痛いです。", sr: "あしが いたいです。", t: "Me duele el pie." },
      { w: "足りる", r: "たりる", s: "お金が足りません。", sr: "おかねが たりません。", t: "No me alcanza el dinero." },
      { w: "一足", r: "いっそく", s: "靴を一足買いました。", sr: "くつを いっそく かいました。", t: "Compré un par de zapatos.", n: "足 sirve para contar pares de zapatos o calcetines." }
    ]
  },

  // ---------------- Adjetivos ----------------
  {
    k: "長", m: ["largo", "jefe"], on: ["チョウ"], kun: ["なが.い"],
    ex: [
      { w: "長い", r: "ながい", s: "彼女の髪は長いです。", sr: "かのじょの かみは ながいです。", t: "Ella tiene el pelo largo." },
      { w: "社長", r: "しゃちょう", s: "社長と話しました。", sr: "しゃちょうと はなしました。", t: "Hablé con el presidente de la empresa." },
      { w: "部長", r: "ぶちょう", s: "部長は会議中です。", sr: "ぶちょうは かいぎちゅうです。", t: "El jefe de departamento está en reunión." }
    ]
  },
  {
    k: "高", m: ["alto", "caro"], on: ["コウ"], kun: ["たか.い"],
    ex: [
      { w: "高い", r: "たかい", s: "この時計は高いです。", sr: "この とけいは たかいです。", t: "Este reloj es caro." },
      { w: "高校", r: "こうこう", s: "高校で英語を教えています。", sr: "こうこうで えいごを おしえています。", t: "Enseño inglés en un liceo." },
      { w: "最高", r: "さいこう", s: "今日は最高の日です。", sr: "きょうは さいこうの ひです。", t: "Hoy es el mejor día." }
    ]
  },
  {
    k: "安", m: ["barato", "tranquilo"], on: ["アン"], kun: ["やす.い"],
    ex: [
      { w: "安い", r: "やすい", s: "この店は安いです。", sr: "この みせは やすいです。", t: "Esta tienda es barata." },
      { w: "安心", r: "あんしん", s: "それを聞いて安心しました。", sr: "それを きいて あんしんしました。", t: "Me tranquilicé al escuchar eso." },
      { w: "安全", r: "あんぜん", s: "日本は安全な国です。", sr: "にほんは あんぜんな くにです。", t: "Japón es un país seguro." }
    ]
  },
  {
    k: "新", m: ["nuevo"], on: ["シン"], kun: ["あたら.しい"],
    ex: [
      { w: "新しい", r: "あたらしい", s: "新しい靴を買いました。", sr: "あたらしい くつを かいました。", t: "Compré zapatos nuevos." },
      { w: "新聞", r: "しんぶん", s: "毎朝新聞を読みます。", sr: "まいあさ しんぶんを よみます。", t: "Leo el diario cada mañana." },
      { w: "新幹線", r: "しんかんせん", s: "新幹線で大阪へ行きます。", sr: "しんかんせんで おおさかへ いきます。", t: "Voy a Osaka en tren bala." }
    ]
  },
  {
    k: "古", m: ["viejo", "antiguo"], on: ["コ"], kun: ["ふる.い"],
    ex: [
      { w: "古い", r: "ふるい", s: "この家はとても古いです。", sr: "この いえは とても ふるいです。", t: "Esta casa es muy antigua." },
      { w: "中古", r: "ちゅうこ", s: "中古の車を買いました。", sr: "ちゅうこの くるまを かいました。", t: "Compré un auto usado." },
      { w: "古本屋", r: "ふるほんや", s: "古本屋で本を探します。", sr: "ふるほんやで ほんを さがします。", t: "Busco libros en la librería de usados." }
    ]
  },
  {
    k: "白", m: ["blanco"], on: ["ハク", "ビャク"], kun: ["しろ", "しろ.い"],
    ex: [
      { w: "白い", r: "しろい", s: "白い猫を飼っています。", sr: "しろい ねこを かっています。", t: "Tengo un gato blanco." },
      { w: "白", r: "しろ", s: "白と黒、どちらが好きですか。", sr: "しろと くろ、どちらが すきですか。", t: "¿Blanco o negro, cuál te gusta más?" },
      { w: "面白い", r: "おもしろい", s: "この映画は面白いです。", sr: "この えいがは おもしろいです。", t: "Esta película es entretenida.", n: "Lectura especial." }
    ]
  },
  {
    k: "多", m: ["mucho", "muchos"], on: ["タ"], kun: ["おお.い"],
    ex: [
      { w: "多い", r: "おおい", s: "東京は人が多いです。", sr: "とうきょうは ひとが おおいです。", t: "En Tokio hay mucha gente." },
      { w: "多分", r: "たぶん", s: "多分、明日は雨です。", sr: "たぶん、あしたは あめです。", t: "Quizás mañana llueva." },
      { w: "多少", r: "たしょう", s: "多少、日本語が話せます。", sr: "たしょう、にほんごが はなせます。", t: "Puedo hablar algo de japonés." }
    ]
  },
  {
    k: "少", m: ["poco"], on: ["ショウ"], kun: ["すく.ない", "すこ.し"],
    ex: [
      { w: "少し", r: "すこし", s: "少し待ってください。", sr: "すこし まってください。", t: "Espera un poco, por favor." },
      { w: "少ない", r: "すくない", s: "今日は人が少ないです。", sr: "きょうは ひとが すくないです。", t: "Hoy hay poca gente." },
      { w: "少年", r: "しょうねん", s: "少年がサッカーをしています。", sr: "しょうねんが サッカーを しています。", t: "Un muchacho está jugando fútbol." }
    ]
  },

  // ---------------- Verbos ----------------
  {
    k: "行", m: ["ir", "realizar"], on: ["コウ", "ギョウ"], kun: ["い.く", "おこな.う"],
    ex: [
      { w: "行く", r: "いく", s: "明日、病院に行きます。", sr: "あした、びょういんに いきます。", t: "Mañana voy al hospital." },
      { w: "銀行", r: "ぎんこう", s: "銀行でお金を下ろします。", sr: "ぎんこうで おかねを おろします。", t: "Saco dinero en el banco." },
      { w: "旅行", r: "りょこう", s: "来月、旅行します。", sr: "らいげつ、りょこうします。", t: "El próximo mes me voy de viaje." }
    ]
  },
  {
    k: "来", m: ["venir", "próximo"], on: ["ライ"], kun: ["く.る", "き.ます", "こ.ない"],
    ex: [
      { w: "来ます", r: "きます", s: "友達が家に来ます。", sr: "ともだちが いえに きます。", t: "Viene un amigo a mi casa.", n: "El verbo 来る cambia de lectura: くる, きます, こない." },
      { w: "来週", r: "らいしゅう", s: "来週、テストがあります。", sr: "らいしゅう、テストが あります。", t: "La próxima semana hay prueba." },
      { w: "来年", r: "らいねん", s: "来年は日本へ行きます。", sr: "らいねんは にほんへ いきます。", t: "El próximo año voy a Japón." }
    ]
  },
  {
    k: "出", m: ["salir", "sacar"], on: ["シュツ", "スイ"], kun: ["で.る", "だ.す"],
    ex: [
      { w: "出る", r: "でる", s: "毎朝八時に家を出ます。", sr: "まいあさ はちじに いえを でます。", t: "Salgo de casa a las ocho cada mañana." },
      { w: "出す", r: "だす", s: "手紙を出しました。", sr: "てがみを だしました。", t: "Envié una carta." },
      { w: "出口", r: "でぐち", s: "出口はどこですか。", sr: "でぐちは どこですか。", t: "¿Dónde está la salida?" }
    ]
  },
  {
    k: "入", m: ["entrar", "meter"], on: ["ニュウ"], kun: ["はい.る", "い.れる", "い.る"],
    ex: [
      { w: "入る", r: "はいる", s: "部屋に入ってください。", sr: "へやに はいってください。", t: "Entra a la pieza, por favor." },
      { w: "入れる", r: "いれる", s: "コーヒーに砂糖を入れます。", sr: "コーヒーに さとうを いれます。", t: "Le pongo azúcar al café." },
      { w: "入口", r: "いりぐち", s: "入口で待っています。", sr: "いりぐちで まっています。", t: "Te espero en la entrada." }
    ]
  },
  {
    k: "休", m: ["descansar"], on: ["キュウ"], kun: ["やす.む", "やす.み"],
    ex: [
      { w: "休む", r: "やすむ", s: "今日は会社を休みます。", sr: "きょうは かいしゃを やすみます。", t: "Hoy no voy al trabajo." },
      { w: "夏休み", r: "なつやすみ", s: "夏休みに海へ行きます。", sr: "なつやすみに うみへ いきます。", t: "En las vacaciones de verano voy a la playa." },
      { w: "休憩", r: "きゅうけい", s: "少し休憩しましょう。", sr: "すこし きゅうけい しましょう。", t: "Descansemos un poco." }
    ]
  },
  {
    k: "見", m: ["ver", "mirar"], on: ["ケン"], kun: ["み.る", "み.せる"],
    ex: [
      { w: "見る", r: "みる", s: "テレビを見ます。", sr: "テレビを みます。", t: "Veo televisión." },
      { w: "見せる", r: "みせる", s: "写真を見せてください。", sr: "しゃしんを みせてください。", t: "Muéstrame la foto, por favor." },
      { w: "見物", r: "けんぶつ", s: "京都を見物しました。", sr: "きょうとを けんぶつしました。", t: "Recorrí Kioto (turisteando)." }
    ]
  },
  {
    k: "聞", m: ["oír", "preguntar"], on: ["ブン", "モン"], kun: ["き.く", "き.こえる"],
    ex: [
      { w: "聞く", r: "きく", s: "音楽を聞きます。", sr: "おんがくを ききます。", t: "Escucho música." },
      { w: "新聞", r: "しんぶん", s: "新聞を読みません。", sr: "しんぶんを よみません。", t: "No leo el diario." },
      { w: "聞こえる", r: "きこえる", s: "声が聞こえますか。", sr: "こえが きこえますか。", t: "¿Se escucha mi voz?" }
    ]
  },
  {
    k: "言", m: ["decir", "palabra"], on: ["ゲン", "ゴン"], kun: ["い.う", "こと"],
    ex: [
      { w: "言う", r: "いう", s: "もう一度言ってください。", sr: "もう いちど いってください。", t: "Dilo otra vez, por favor." },
      { w: "言葉", r: "ことば", s: "この言葉の意味は何ですか。", sr: "この ことばの いみは なんですか。", t: "¿Qué significa esta palabra?" },
      { w: "伝言", r: "でんごん", s: "伝言をお願いします。", sr: "でんごんを おねがいします。", t: "¿Le puede dejar un recado?" }
    ]
  },
  {
    k: "話", m: ["hablar", "conversación"], on: ["ワ"], kun: ["はな.す", "はなし"],
    ex: [
      { w: "話す", r: "はなす", s: "日本語を話します。", sr: "にほんごを はなします。", t: "Hablo japonés." },
      { w: "電話", r: "でんわ", s: "母に電話します。", sr: "ははに でんわします。", t: "Llamo a mi mamá por teléfono." },
      { w: "話", r: "はなし", s: "面白い話を聞きました。", sr: "おもしろい はなしを ききました。", t: "Escuché una historia divertida." }
    ]
  },
  {
    k: "語", m: ["idioma", "palabra"], on: ["ゴ"], kun: ["かた.る"],
    ex: [
      { w: "日本語", r: "にほんご", s: "日本語は難しいですか。", sr: "にほんごは むずかしいですか。", t: "¿Es difícil el japonés?" },
      { w: "英語", r: "えいご", s: "英語が少し話せます。", sr: "えいごが すこし はなせます。", t: "Puedo hablar un poco de inglés." },
      { w: "物語", r: "ものがたり", s: "昔の物語を読みました。", sr: "むかしの ものがたりを よみました。", t: "Leí un cuento antiguo." }
    ]
  },
  {
    k: "読", m: ["leer"], on: ["ドク", "トク"], kun: ["よ.む"],
    ex: [
      { w: "読む", r: "よむ", s: "漫画を読みます。", sr: "まんがを よみます。", t: "Leo manga." },
      { w: "読書", r: "どくしょ", s: "趣味は読書です。", sr: "しゅみは どくしょです。", t: "Mi pasatiempo es la lectura." },
      { w: "読み方", r: "よみかた", s: "この漢字の読み方を教えてください。", sr: "この かんじの よみかたを おしえてください。", t: "Enséñame cómo se lee este kanji." }
    ]
  },
  {
    k: "書", m: ["escribir"], on: ["ショ"], kun: ["か.く"],
    ex: [
      { w: "書く", r: "かく", s: "手紙を書きます。", sr: "てがみを かきます。", t: "Escribo una carta." },
      { w: "辞書", r: "じしょ", s: "辞書で調べます。", sr: "じしょで しらべます。", t: "Lo busco en el diccionario." },
      { w: "図書館", r: "としょかん", s: "図書館で勉強します。", sr: "としょかんで べんきょうします。", t: "Estudio en la biblioteca." }
    ]
  },
  {
    k: "食", m: ["comer", "comida"], on: ["ショク"], kun: ["た.べる", "く.う"],
    ex: [
      { w: "食べる", r: "たべる", s: "寿司を食べます。", sr: "すしを たべます。", t: "Como sushi." },
      { w: "食事", r: "しょくじ", s: "一緒に食事しませんか。", sr: "いっしょに しょくじ しませんか。", t: "¿Comemos juntos?" },
      { w: "食堂", r: "しょくどう", s: "学校の食堂は安いです。", sr: "がっこうの しょくどうは やすいです。", t: "El casino de la escuela es barato." }
    ]
  },
  {
    k: "飲", m: ["beber", "tomar"], on: ["イン"], kun: ["の.む"],
    ex: [
      { w: "飲む", r: "のむ", s: "お茶を飲みます。", sr: "おちゃを のみます。", t: "Tomo té." },
      { w: "飲み物", r: "のみもの", s: "飲み物は何がいいですか。", sr: "のみものは なにが いいですか。", t: "¿Qué quieres para tomar?" },
      { w: "飲食店", r: "いんしょくてん", s: "この町は飲食店が多いです。", sr: "この まちは いんしょくてんが おおいです。", t: "Este barrio tiene muchos restaurantes." }
    ]
  },
  {
    k: "買", m: ["comprar"], on: ["バイ"], kun: ["か.う"],
    ex: [
      { w: "買う", r: "かう", s: "スーパーで牛乳を買います。", sr: "スーパーで ぎゅうにゅうを かいます。", t: "Compro leche en el supermercado." },
      { w: "買い物", r: "かいもの", s: "母と買い物に行きます。", sr: "ははと かいものに いきます。", t: "Voy de compras con mi mamá." },
      { w: "売買", r: "ばいばい", s: "車の売買をしています。", sr: "くるまの ばいばいを しています。", t: "Me dedico a la compraventa de autos." }
    ]
  },
  {
    k: "立", m: ["pararse", "estar de pie"], on: ["リツ"], kun: ["た.つ", "た.てる"],
    ex: [
      { w: "立つ", r: "たつ", s: "立ってください。", sr: "たってください。", t: "Párate, por favor." },
      { w: "国立", r: "こくりつ", s: "国立の大学に行きました。", sr: "こくりつの だいがくに いきました。", t: "Fui a una universidad estatal." },
      { w: "役に立つ", r: "やくにたつ", s: "この辞書は役に立ちます。", sr: "この じしょは やくに たちます。", t: "Este diccionario es útil." }
    ]
  },
  {
    k: "本", m: ["libro", "origen"], on: ["ホン"], kun: ["もと"],
    ex: [
      { w: "本", r: "ほん", s: "本を読むのが好きです。", sr: "ほんを よむのが すきです。", t: "Me gusta leer libros." },
      { w: "日本", r: "にほん", s: "日本に行ったことがありますか。", sr: "にほんに いったことが ありますか。", t: "¿Has ido a Japón?" },
      { w: "本当", r: "ほんとう", s: "本当ですか。", sr: "ほんとうですか。", t: "¿En serio?" }
    ]
  }
];

// Formas de contar del 1 al 10 según lo que se cuenta.
// Se muestran en la tarjeta de cada número, agrupadas.
const COUNTERS = [
  { group: "Contar cosas y personas", items: [
    { c: "〜つ", what: "cosas en general",
      r: ["ひとつ", "ふたつ", "みっつ", "よっつ", "いつつ", "むっつ", "ななつ", "やっつ", "ここのつ", "とお"] },
    { c: "〜人", what: "personas",
      r: ["ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ろくにん", "しちにん / ななにん", "はちにん", "きゅうにん", "じゅうにん"] },
    { c: "〜個", what: "cosas pequeñas (manzanas, huevos)",
      r: ["いっこ", "にこ", "さんこ", "よんこ", "ごこ", "ろっこ", "ななこ", "はっこ", "きゅうこ", "じゅっこ"] },
    { c: "〜枚", what: "cosas planas (papel, platos, camisas)",
      r: ["いちまい", "にまい", "さんまい", "よんまい", "ごまい", "ろくまい", "ななまい", "はちまい", "きゅうまい", "じゅうまい"] },
    { c: "〜匹", what: "animales pequeños",
      r: ["いっぴき", "にひき", "さんびき", "よんひき", "ごひき", "ろっぴき", "ななひき", "はっぴき", "きゅうひき", "じゅっぴき"] },
    { c: "〜本", what: "cosas largas (lápices, botellas)",
      r: ["いっぽん", "にほん", "さんぼん", "よんほん", "ごほん", "ろっぽん", "ななほん", "はっぽん", "きゅうほん", "じゅっぽん"] }
  ]},
  { group: "Hora, fechas y edad", items: [
    { c: "〜時", what: "la hora (a las…)",
      r: ["いちじ", "にじ", "さんじ", "よじ", "ごじ", "ろくじ", "しちじ", "はちじ", "くじ", "じゅうじ"] },
    { c: "〜分", what: "minutos",
      r: ["いっぷん", "にふん", "さんぷん", "よんぷん", "ごふん", "ろっぷん", "ななふん", "はっぷん", "きゅうふん", "じゅっぷん"] },
    { c: "〜日", what: "fechas del mes / días",
      r: ["ついたち (día 1) / いちにち (un día)", "ふつか", "みっか", "よっか", "いつか", "むいか", "なのか", "ようか", "ここのか", "とおか"] },
    { c: "〜月", what: "meses (enero, febrero…)",
      r: ["いちがつ", "にがつ", "さんがつ", "しがつ", "ごがつ", "ろくがつ", "しちがつ", "はちがつ", "くがつ", "じゅうがつ"] },
    { c: "〜歳", what: "edad (años)",
      r: ["いっさい", "にさい", "さんさい", "よんさい", "ごさい", "ろくさい", "ななさい", "はっさい", "きゅうさい", "じゅっさい"] }
  ]},
  { group: "Dinero", items: [
    { c: "〜円", what: "yenes",
      r: ["いちえん", "にえん", "さんえん", "よえん", "ごえん", "ろくえん", "ななえん", "はちえん", "きゅうえん", "じゅうえん"] }
  ]}
];

// Tablas para 百, 千 y 万 (100, 200… / 1.000, 2.000… / 10.000, 20.000…)
const MULT = {
  "百": ["ひゃく", "にひゃく", "さんびゃく", "よんひゃく", "ごひゃく", "ろっぴゃく", "ななひゃく", "はっぴゃく", "きゅうひゃく"],
  "千": ["せん", "にせん", "さんぜん", "よんせん", "ごせん", "ろくせん", "ななせん", "はっせん", "きゅうせん"],
  "万": ["いちまん", "にまん", "さんまん", "よんまん", "ごまん", "ろくまん", "ななまん", "はちまん", "きゅうまん", "じゅうまん"]
};
const MULT_VALUE = { "百": 100, "千": 1000, "万": 10000 };

// Mazos por nivel. Por ahora solo N5 tiene kanjis.
const DECKS = { N5: KANJI, N4: [], N3: [], N2: [], N1: [] };
