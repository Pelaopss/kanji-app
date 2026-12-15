// =====================================================================
// OTROS KANJIS
// ---------------------------------------------------------------------
// Son los que aparecen en los ejemplos y palabras sin ser parte de los
// 100 del mazo N5. Se pueden visitar, y también agregar al estudio.
// No tienen ejemplos propios: la ficha muestra las frases de la app
// donde aparecen.
//
// Una línea por kanji:
//   kanji | nivel JLPT aproximado | significados | on'yomi | kun'yomi
// Las listas se separan con coma. En el kun'yomi, el punto separa la
// parte que se escribe en hiragana (さむ.い = 寒い).
// =====================================================================

const EXTRA_TEXT = `
京|N4|capital|キョウ,ケイ|みやこ
寒|N3|frío (clima)|カン|さむ.い
昼|N4|mediodía,de día|チュウ|ひる
飯|N4|arroz cocido,comida|ハン|めし
靴|N3|zapato|カ|くつ
曜|N4|día de la semana|ヨウ|
卵|N2|huevo|ラン|たまご
映|N4|reflejar,proyectar|エイ|うつ.る,うつ.す,は.える
画|N4|imagen,dibujo,trazo|ガ,カク|
会|N4|reunirse,encontrarse|カイ,エ|あ.う
議|N3|deliberar,debatir|ギ|
帰|N4|volver a casa|キ|かえ.る,かえ.す
箱|N3|caja|ソウ|はこ
家|N4|casa,familia|カ,ケ|いえ,や,うち
族|N4|tribu,familia|ゾク|
始|N4|empezar|シ|はじ.まる,はじ.める
仕|N4|servir,atender|シ,ジ|つか.える
事|N4|cosa,asunto|ジ,ズ|こと
終|N4|terminar|シュウ|お.わる,お.える
玉|N2|joya,bola|ギョク|たま
持|N4|tener,sostener|ジ|も.つ
供|N3|ofrecer,acompañante|キョウ,ク|とも,そな.える
朝|N4|mañana (parte del día)|チョウ|あさ
起|N4|levantarse,despertar|キ|お.きる,お.こる,お.こす
試|N4|probar,intentar|シ|ため.す,こころ.みる
験|N4|prueba,efecto|ケン|
星|N2|estrella|セイ|ほし
夕|N4|atardecer|セキ|ゆう
歳|N3|años de edad|サイ,セイ|とし
妹|N4|hermana menor|マイ|いもうと
作|N4|hacer,crear|サク,サ|つく.る
屋|N4|tienda,techo|オク|や
野|N4|campo,llano|ヤ|の
菜|N2|verdura|サイ|な
引|N3|tirar,jalar|イン|ひ.く
越|N3|cruzar,sobrepasar|エツ|こ.す,こ.える
旅|N4|viaje|リョ|たび
授|N1|otorgar,enseñar|ジュ|さず.ける
業|N4|trabajo,oficio|ギョウ,ゴウ|わざ
祖|N3|antepasado|ソ|
祝|N2|celebrar,felicitar|シュク|いわ.う
全|N3|todo,completo|ゼン|まった.く,すべ.て
部|N3|sección,parte|ブ|-べ
給|N3|suministrar,sueldo|キュウ|
料|N4|materiales,tarifa|リョウ|
着|N4|llegar,ponerse ropa|チャク|つ.く,き.る
達|N3|alcanzar,llegar|タツ|-たち
寝|N3|dormir,acostarse|シン|ね.る
息|N3|respiración,aliento,hijo|ソク|いき
理|N4|lógica,razón|リ|
好|N3|gustar|コウ|す.く,この.む
夜|N4|noche|ヤ|よる,よ
桜|N1|cerezo|オウ|さくら
咲|N2|florecer|ショウ|さ.く
消|N3|apagar,desaparecer|ショウ|け.す,き.える
夏|N4|verano|カ,ゲ|なつ
庭|N3|jardín,patio|テイ|にわ
忙|N3|ocupado|ボウ|いそが.しい
葉|N3|hoja|ヨウ|は
落|N3|caer|ラク|お.ちる,お.とす
楽|N4|entretenido,música|ラク,ガク|たの.しい,たの.しむ
色|N4|color|ショク,シキ|いろ
計|N4|medir,plan|ケイ|はか.る
種|N3|semilla,tipo|シュ|たね
植|N2|plantar|ショク|う.える
物|N4|cosa,objeto|ブツ,モツ|もの
地|N4|tierra,suelo|チ,ジ|
広|N4|amplio|コウ|ひろ.い,ひろ.がる
私|N4|yo,privado|シ|わたし,わたくし
開|N4|abrir|カイ|あ.く,あ.ける,ひら.く
登|N3|subir,escalar|トウ,ト|のぼ.る
富|N3|riqueza|フ,フウ|とみ,と.む
士|N1|guerrero,hombre culto|シ|
泳|N3|nadar|エイ|およ.ぐ
隅|N2|esquina,rincón|グウ|すみ
田|N4|arrozal|デン|た
犬|N4|perro|ケン|いぬ
勉|N4|esforzarse|ベン|つと.める
強|N4|fuerte|キョウ,ゴウ|つよ.い
切|N4|cortar|セツ,サイ|き.る,き.れる
猫|N3|gato|ビョウ|ねこ
弟|N4|hermano menor|テイ,ダイ,デ|おとうと
鳥|N4|pájaro|チョウ|とり
鳴|N3|cantar (animales),sonar|メイ|な.く,な.る
机|N2|escritorio|キ|つくえ
鉄|N2|hierro|テツ|
歌|N4|canción,cantar|カ|うた,うた.う
走|N4|correr|ソウ|はし.る
札|N2|billete,etiqueta|サツ|ふだ
住|N4|vivir (en un lugar)|ジュウ|す.む
借|N4|pedir prestado|シャク|か.りる
筆|N2|pincel|ヒツ|ふで
丸|N2|redondo,círculo|ガン|まる,まる.い
結|N1|unir,atar|ケツ|むす.ぶ
婚|N3|matrimonio|コン|
待|N4|esperar|タイ|ま.つ
自|N4|uno mismo|ジ,シ|みずか.ら
正|N4|correcto|セイ,ショウ|ただ.しい
図|N4|mapa,dibujo|ズ,ト|はか.る
館|N4|edificio grande|カン|やかた
座|N3|sentarse,asiento|ザ|すわ.る
暇|N1|tiempo libre|カ|ひま
末|N3|fin|マツ,バツ|すえ
銀|N4|plata (metal)|ギン|
郵|N2|correo|ユウ|
便|N3|conveniente,correo|ビン,ベン|たよ.り
局|N3|oficina,departamento|キョク|
性|N3|sexo,naturaleza|セイ,ショウ|
用|N4|usar,asunto|ヨウ|もち.いる
誰||quién|スイ|だれ
彼|N3|él|ヒ|かれ,かの
公|N4|público|コウ|おおやけ
園|N3|jardín,parque|エン|その
遊|N3|jugar,divertirse|ユウ|あそ.ぶ
椅||silla|イ|
元|N4|origen|ゲン,ガン|もと
員|N4|miembro,empleado|イン|
釣|N1|pescar|チョウ|つ.る
紙|N4|papel|シ|かみ
親|N4|padre o madre,íntimo|シン|おや,した.しい
有|N4|existir,tener|ユウ,ウ|あ.る
字|N4|letra,carácter|ジ|
優|N3|amable,superior|ユウ|やさ.しい,すぐ.れる
誕|N1|nacimiento|タン|
質|N4|calidad,sustancia|シツ,シチ|
問|N4|pregunta|モン|と.う,と.い
失|N3|perder|シツ|うしな.う
礼|N3|cortesía,agradecimiento|レイ,ライ|
財|N3|riqueza,bienes|ザイ,サイ|
布|N2|tela|フ|ぬの
眼|N1|ojo|ガン|まなこ
鏡|N1|espejo|キョウ|かがみ
確|N3|seguro,cierto|カク|たし.か,たし.かめる
認|N3|reconocer,admitir|ニン|みと.める
次|N3|siguiente,próximo|ジ,シ|つぎ,つ.ぐ
角|N2|esquina,cuerno|カク|かど,つの
曲|N3|doblar,melodía|キョク|ま.がる,ま.げる
太|N3|gordo,grueso|タイ,タ|ふと.い
陽|N3|sol,luz del sol|ヨウ|
昇|N2|ascender|ショウ|のぼ.る
沈|N2|hundirse|チン|しず.む
関|N3|barrera,relación|カン|せき,かか.わる
島|N2|isla|トウ|しま
米|N3|arroz,América|ベイ,マイ|こめ
方|N4|dirección,persona,manera|ホウ|かた
海|N4|mar|カイ|うみ
雪|N3|nieve|セツ|ゆき
喫|N2|consumir,beber|キツ|
茶|N4|té|チャ,サ|
乗|N3|subirse,montar|ジョウ|の.る
換|N2|cambiar|カン|か.える,か.わる
教|N4|enseñar|キョウ|おし.える
柔|N2|blando,suave|ジュウ,ニュウ|やわ.らかい
習|N4|aprender|シュウ|なら.う
神|N3|dios|シン,ジン|かみ
参|N3|ir (humilde),visitar un templo|サン|まい.る
歩|N4|caminar|ホ,ブ|ある.く
文|N4|escritura,frase|ブン,モン|ふみ
化|N3|cambiar,transformar|カ,ケ|ば.ける
明|N4|claro,brillante|メイ,ミョウ|あか.るい,あ.ける
降|N3|caer (lluvia),bajar|コウ|ふ.る,お.りる
昨|N3|ayer,pasado|サク|
梅|N1|ciruelo|バイ|うめ
瓶|N2|botella,florero|ビン|
青|N4|azul,verde|セイ,ショウ|あお,あお.い
港|N3|puerto|コウ|みなと
迎|N3|recibir,ir a buscar|ゲイ|むか.える
席|N3|asiento|セキ|
番|N3|turno,número|バン|
号|N3|número,señal|ゴウ|
遅|N3|tarde,lento|チ|おそ.い,おく.れる
転|N4|girar,caerse|テン|ころ.ぶ,ころ.がる
痛|N3|dolor|ツウ|いた.い,いた.む
的||blanco,objetivo|テキ|まと
洗|N3|lavar|セン|あら.う
髪|N3|pelo|ハツ|かみ
英|N4|inglés,sobresaliente|エイ|
最|N3|el más|サイ|もっと.も
心|N4|corazón,mente|シン|こころ
幹|N1|tronco|カン|みき
線|N2|línea|セン|
阪||cuesta|ハン|さか
探|N3|buscar|タン|さが.す,さぐ.る
飼|N1|criar (animales)|シ|か.う
黒|N4|negro|コク|くろ,くろ.い
面|N3|cara,superficie|メン|おも,おもて,つら
病|N4|enfermedad|ビョウ|やまい,や.む
院|N4|institución|イン|
砂|N2|arena|サ,シャ|すな
糖|N1|azúcar|トウ|
憩|N1|descansar|ケイ|いこ.い
写|N4|copiar,fotografiar|シャ|うつ.す,うつ.る
真|N4|verdad|シン|ま
都|N3|capital,metrópolis|ト,ツ|みやこ
音|N4|sonido|オン,イン|おと,ね
声|N3|voz|セイ,ショウ|こえ
度|N4|grado,vez|ド|たび
意|N4|idea,intención|イ|
味|N4|sabor|ミ|あじ,あじ.わう
伝|N3|transmitir|デン|つた.える,つた.わる
願|N3|pedir,desear|ガン|ねが.う
難|N3|difícil|ナン|むずか.しい,かた.い
昔|N3|antaño,tiempo pasado|セキ,シャク|むかし
漫|N1|sin restricción|マン|
趣|N1|gusto,interés|シュ|おもむき
漢|N4|China antigua,chino|カン|
辞|N3|palabra,renunciar|ジ|や.める
調|N3|investigar,tono|チョウ|しら.べる,ととの.える
寿||longevidad|ジュ,ス|ことぶき
司|N1|dirigir,administrar|シ|つかさど.る
緒|N3|comienzo,cordón|ショ,チョ|お
堂|N4|salón|ドウ|
町|N4|pueblo,barrio|チョウ|まち
牛|N4|vaca|ギュウ|うし
乳|N2|leche,pecho|ニュウ|ちち
売|N4|vender|バイ|う.る
役|N3|función,papel|ヤク,エキ|
当|N3|acertar,corresponder|トウ|あ.たる,あ.てる
個|N2|unidad (para contar cosas),individuo|コ|
枚|N2|hoja (para contar cosas planas)|マイ|
匹|N2|para contar animales pequeños|ヒツ|ひき
改|N2|reformar,corregir|カイ|あらた.める
符|N2|símbolo,boleto|フ|
速|N3|rápido|ソク|はや.い
工|N4|construcción,artesanía|コウ,ク|
各|N2|cada uno|カク|おのおの
停|N2|detenerse|テイ|
専|N2|exclusivo|セン|もっぱ.ら
両|N3|ambos|リョウ|
禁|N2|prohibir|キン|
煙|N3|humo|エン|けむり,けむ.い
止|N4|detenerse|シ|と.まる,と.める,や.める
非|N3|no,negación|ヒ|
常|N3|siempre,normal|ジョウ|つね
注|N4|verter,poner atención|チュウ|そそ.ぐ
標|N1|señal,marca|ヒョウ|しるし
識|N3|conocimiento,distinguir|シキ|し.る
通|N4|pasar,ir y venir|ツウ|とお.る,とお.す,かよ.う
徐|N1|lentamente|ジョ|
押|N3|empujar,presionar|オウ|お.す,お.さえる
営|N2|administrar,operar|エイ|いとな.む
準|N2|preparar,norma|ジュン|
備|N3|preparar,equipar|ビ|そな.える
受|N3|recibir|ジュ|う.ける
付|N3|adherir,poner|フ|つ.く,つ.ける
案|N1|propuesta,plan|アン|
内|N3|dentro|ナイ,ダイ|うち
所|N3|lugar|ショ|ところ
危|N3|peligroso|キ|あぶ.ない,あや.うい
険|N3|peligroso,escarpado|ケン|けわ.しい
閉|N3|cerrar|ヘイ|し.まる,し.める,と.じる
薬|N3|medicina,remedio|ヤク|くすり
近|N4|cerca|キン|ちか.い
静|N3|tranquilo,silencioso|セイ,ジョウ|しず.か
交|N3|cruzar,mezclar|コウ|まじ.わる,ま.ぜる
散|N3|dispersar,caer (hojas)|サン|ち.る,ち.らす
寺|N2|templo budista|ジ|てら
鍵||llave|ケン|かぎ
窓|N3|ventana|ソウ|まど
温|N2|tibio,caliente|オン|あたた.かい,あたた.める
肉|N4|carne|ニク|
魚|N4|pez,pescado|ギョ|さかな,うお
晩|N3|noche|バン|
払|N3|pagar,sacudir|フツ|はら.う
替|N2|reemplazar,cambiar|タイ|か.える,か.わる
服|N4|ropa|フク|
無||no haber,nada|ム,ブ|な.い
税|N2|impuesto|ゼイ|
込|N3|entrar,estar lleno||こ.む,こ.める
値|N3|precio,valor|チ|ね,あたい
段|N3|escalón,nivel|ダン|
割|N3|dividir,romper|カツ|わ.る,わり,わ.れる
予|N3|de antemano|ヨ|
約|N3|promesa,aproximadamente|ヤク|
暑|N1|caluroso|ショ|あつ.い
混|N2|mezclar,estar lleno|コン|こ.む,ま.ぜる,ま.じる
証|N1|prueba,certificado|ショウ|
晴|N3|despejado|セイ|は.れる,は.れ
傘|N1|paraguas|サン|かさ
丈||longitud,robusto|ジョウ|たけ
夫|N3|marido,hombre|フ,フウ,ブ|おっと
`;

const EXTRA = EXTRA_TEXT.trim().split("\n").map(line => {
  const [k, lv, m, on, kun] = line.trim().split("|");
  const list = s => s ? s.split(",") : [];
  return { k, lv, m: list(m), on: list(on), kun: list(kun), extra: true };
});
