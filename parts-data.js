// =====================================================================
// COMPOSICIÓN DE LOS KANJIS
// ---------------------------------------------------------------------
// PIECES: qué significa cada pieza que no tiene ficha propia en la app.
//   m  : significado
//   of : kanji completo del que es una forma (氵 es 水)
//   g  : cómo se dibuja, si el nombre de la pieza es otro
//
// PARTS, una línea por kanji:   kanji | piezas | nota
//   *      la pieza es el radical (el que se usa en los diccionarios)
//   ~ゴ    la pieza le da el sonido ゴ al kanji
//   Sin piezas: el kanji no se divide y la nota explica de dónde viene.
// =====================================================================

const PIECES = {
  "囗": { m: "recinto" }, "儿": { m: "piernas" }, "亠": { m: "tapa" }, "丿": { m: "trazo diagonal" },
  "丶": { m: "punto" }, "丨": { m: "línea vertical" }, "冖": { m: "cubierta" }, "冂": { m: "marco" },
  "凵": { m: "hueco, recipiente" }, "匸": { m: "escondite" }, "厂": { m: "precipicio" }, "广": { m: "techo, edificio" },
  "宀": { m: "techo" }, "尸": { m: "cuerpo, cadáver" }, "疒": { m: "enfermedad" }, "穴": { m: "agujero" },
  "亻": { m: "persona", of: "人" }, "氵": { m: "agua", of: "水" }, "忄": { m: "corazón", of: "心" },
  "扌": { m: "mano", of: "手" }, "礻": { m: "altar, dios", of: "示" }, "艹": { m: "planta, hierba", of: "艸" },
  "辶": { m: "camino, avanzar", of: "辵" }, "刂": { m: "cuchillo", of: "刀" }, "灬": { m: "fuego", of: "火" },
  "犭": { m: "animal", of: "犬" }, "攵": { m: "golpear, acción", of: "攴" }, "罒": { m: "red", of: "网" },
  "阝左": { g: "阝", m: "colina", of: "阜" }, "阝右": { g: "阝", m: "pueblo", of: "邑" },
  "王左": { g: "王", m: "joya", of: "玉" }, "冫": { m: "hielo" }, "彳": { m: "caminar, ir" },
  "幺": { m: "hilo, pequeño" }, "夂": { m: "pie que avanza lento" }, "毋": { m: "no; variante de 母 (madre)" },
  "門": { m: "puerta, portón" }, "周": { m: "alrededor" }, "可": { m: "posible" }, "力": { m: "fuerza" },
  "又": { m: "mano derecha" }, "卜": { m: "adivinación" }, "匕": { m: "cuchara" }, "占": { m: "adivinar, ocupar" },
  "馬": { m: "caballo" }, "尺": { m: "medida de largo" }, "首": { m: "cuello, cabeza" }, "气": { m: "vapor, aire" },
  "斤": { m: "hacha" }, "耳": { m: "oreja" }, "舌": { m: "lengua" }, "聿": { m: "pincel en la mano" },
  "曰": { m: "decir (parecido a 日)" }, "欠": { m: "abrir la boca, faltar" }, "貝": { m: "concha, dinero" },
  "刀": { m: "espada, cuchillo" }, "反": { m: "opuesto" }, "革": { m: "cuero" }, "羽": { m: "pluma, ala" },
  "隹": { m: "pájaro de cola corta" }, "央": { m: "centro" }, "云": { m: "nube, decir" }, "義": { m: "justicia" },
  "帚": { m: "escoba" }, "竹": { m: "bambú" }, "相": { m: "mutuo, aspecto" }, "豕": { m: "cerdo" },
  "矢": { m: "flecha" }, "台": { m: "base, plataforma" }, "糸": { m: "hilo" }, "冬": { m: "invierno" },
  "共": { m: "juntos" }, "己": { m: "uno mismo" }, "式": { m: "ceremonia, estilo" }, "未": { m: "todavía no" },
  "戌": { m: "signo del perro (zodiaco)" }, "乍": { m: "hacer (antiguo)" }, "至": { m: "llegar" },
  "里": { m: "aldea" }, "采": { m: "recoger" }, "弓": { m: "arco (de flechas)" }, "戉": { m: "hacha de guerra" },
  "且": { m: "además" }, "兄": { m: "hermano mayor" }, "王": { m: "rey" }, "合": { m: "juntar, calzar" },
  "斗": { m: "cucharón, medida" }, "羊": { m: "oveja" }, "肖": { m: "parecerse" }, "廷": { m: "corte, palacio" },
  "亡": { m: "perder, morir" }, "世": { m: "mundo, generación" }, "洛": { m: "río Luo (China)" },
  "禾": { m: "cereal" }, "重": { m: "pesado" }, "直": { m: "directo, derecho" }, "勿": { m: "no hacer" },
  "也": { m: "ser (antiguo)" }, "厶": { m: "privado" }, "癶": { m: "dos pies" }, "豆": { m: "poroto, vasija" },
  "永": { m: "eterno" }, "禺": { m: "mono (animal)" }, "免": { m: "librarse" }, "虫": { m: "insecto" },
  "苗": { m: "brote de planta" }, "几": { m: "mesita" }, "乙": { m: "gancho" }, "主": { m: "dueño, principal" },
  "吉": { m: "buena suerte" }, "昏": { m: "anochecer" }, "官": { m: "funcionario" }, "坐": { m: "sentarse" },
  "叚": { m: "prestado" }, "艮": { m: "límite, detenerse" }, "垂": { m: "colgar" }, "更": { m: "renovar, además" },
  "皮": { m: "piel" }, "袁": { m: "túnica larga" }, "奇": { m: "extraño" }, "勺": { m: "cucharón" },
  "氏": { m: "clan, apellido" }, "憂": { m: "preocupación" }, "延": { m: "alargar" }, "才": { m: "talento" },
  "巾": { m: "tela" }, "石": { m: "piedra" }, "竟": { m: "finalmente" }, "忍": { m: "aguantar" },
  "昜": { m: "brillo del sol" }, "升": { m: "medida, subir" }, "彐": { m: "mano (de lado)" }, "契": { m: "contrato" },
  "奐": { m: "brillante" }, "孝": { m: "respeto a los padres" }, "矛": { m: "lanza" }, "申": { m: "decir (humilde), rayo" },
  "彡": { m: "pelos, adorno" }, "并": { m: "juntar" }, "瓦": { m: "teja" }, "巷": { m: "calle, barrio" },
  "廿": { m: "veinte" }, "釆": { m: "distinguir" }, "甬": { m: "camino entre muros" }, "髟": { m: "pelo largo" },
  "取": { m: "tomar" }, "泉": { m: "manantial" }, "干": { m: "secar, vara" }, "丙": { m: "tercero (antiguo)" },
  "完": { m: "completo" }, "唐": { m: "dinastía Tang" }, "与": { m: "dar" }, "者": { m: "persona que…" },
  "原": { m: "origen, llanura" }, "頁": { m: "cabeza, página" }, "曼": { m: "extenderse" }, "辛": { m: "picante, duro" },
  "寸": { m: "medida pequeña, mano" }, "尚": { m: "además, respetar" }, "丁": { m: "clavo, cuadra" },
  "爪": { m: "garra, uña" }, "殳": { m: "arma, golpear" }, "固": { m: "duro" }, "束": { m: "atado, manojo" },
  "亭": { m: "pabellón" }, "林": { m: "bosque" }, "示": { m: "mostrar, altar" }, "票": { m: "boleto, voto" },
  "戈": { m: "lanza, alabarda" }, "余": { m: "sobrar" }, "甲": { m: "armadura, caparazón" }, "戸": { m: "puerta" },
  "卩": { m: "persona arrodillada" }, "争": { m: "pelear" }, "建": { m: "construir" }, "皿": { m: "plato" },
  "害": { m: "daño" }, "昆": { m: "multitud, insecto" }
};

const PARTS_TEXT = `
一||Un solo trazo: uno.
二||Dos trazos: dos.
三||Tres trazos: tres.
四|囗* 儿|
五||Era una figura de líneas cruzadas que pasó a significar cinco.
六|亠 八*|
七||Era una cruz, como un corte. Se tomó prestada para escribir siete.
八||Dos trazos que se separan: la idea de dividir.
九||Se suele explicar como un brazo doblado. Se tomó prestado para escribir nueve.
十||Dos trazos que se cruzan: diez.
日||Dibujo del sol.
月||Dibujo de la luna creciente.
火||Dibujo de las llamas de una fogata.
水||Dibujo de una corriente de agua.
木||Dibujo de un árbol con ramas y raíces.
金||Se usa como una sola pieza. Se explica como trozos de metal dentro de la tierra (土).
土||Dibujo de un montón de tierra.
人||Dibujo de una persona vista de lado.
口||Dibujo de una boca abierta.
山||Dibujo de tres cumbres.
川||Dibujo de un río que corre entre sus orillas.
大||Dibujo de una persona con los brazos abiertos.
小||Tres trazos cortos: algo pequeño.
上||Una marca arriba de una línea.
下||Una marca debajo de una línea.
百|一 白*|
千|丿 十*|
万||Forma simplificada de 萬.
円||Forma simplificada de 圓.
年||En su origen mostraba a una persona cargando la cosecha: un año, una cosecha.
時|日* 寺~ジ|
分|八 刀*|Un cuchillo que divide algo en partes.
半||Viene de 八 (dividir) sobre 牛 (vaca): partir por la mitad.
今|人*|El radical es el techo de arriba. El resto no tiene significado propio.
午||Era el dibujo de un mazo para moler. Se tomó prestado para el mediodía.
前|月 刂*|La parte de arriba no tiene significado propio.
後|彳* 幺 夂|
毎|毋*|La parte de abajo es una variante de 母 (madre).
週|辶* 周~シュウ|
間|門* 日|El sol que se ve entre las puertas.
何|亻* 可~カ|
男|田* 力|La fuerza en el arrozal.
女||Dibujo de una mujer arrodillada.
子||Dibujo de un bebé con los brazos abiertos.
母||Es 女 (mujer) con dos puntos que marcan los pechos.
父||Dibujo de una mano que sostiene una herramienta.
友|又*|El resto es otra mano: dos manos juntas.
名|夕 口*|De noche no se ve: hay que decir el nombre con la boca.
生||Dibujo de un brote que sale de la tierra.
先|儿*|La parte de arriba era un pie: el que va adelante.
中||Una línea que atraviesa el centro de un recuadro.
外|夕* 卜|
左|工*|El resto es el dibujo de una mano.
右|口*|El resto es el dibujo de una mano.
東|木* 日|Se suele recordar como el sol detrás de un árbol. En su origen era el dibujo de un saco amarrado.
西||Se suele explicar como un nido o un canasto. Se tomó prestado para el oeste.
南|十*|El resto viene del dibujo de un instrumento musical, según la explicación más común.
北|匕*|Muestra a dos personas de espaldas.
国|囗* 玉|Un tesoro dentro de las fronteras.
店|广* 占|
駅|馬* 尺|Antes las estaciones eran para cambiar caballos. 尺 reemplaza a una pieza más antigua.
道|辶* 首|
社|礻* 土|
学|冖 子*|Los tres trazos de arriba son una simplificación.
校|木* 交~コウ|
天|一 大*|Lo que está sobre la persona: el cielo.
気|气*|Forma simplificada de 氣, que llevaba 米 (arroz) adentro.
雨||Dibujo de gotas que caen de una nube.
花|艹* 化~カ|
空|穴* 工|
電|雨*|Abajo lleva una forma de 申, que era el dibujo de un rayo.
車||Dibujo de un carro visto desde arriba: las ruedas y el eje.
目||Dibujo de un ojo puesto de lado.
手||Dibujo de una mano con sus dedos.
足||Dibujo de una pierna con su pie.
長||Dibujo de una persona anciana de pelo largo.
高||Dibujo de una torre alta.
安|宀* 女|
新|立 木 斤*|
古|十 口*|
白||No hay acuerdo sobre qué mostraba el dibujo original.
多|夕* 夕|
少|小* 丿|
行||Dibujo de un cruce de calles.
来||Era el dibujo de una planta de trigo. Se tomó prestado para «venir».
出||Muestra un pie que sale de un hueco. No son dos montañas (山), aunque lo parezca.
入||Dos trazos que muestran una entrada.
休|亻* 木|Una persona que descansa junto a un árbol.
見|目 儿|Un ojo con piernas. El conjunto es un radical por sí mismo.
聞|門~モン 耳*|
言||Se usa como una sola pieza. Abajo se ve 口 (boca), de donde salen las palabras.
話|言* 舌|
語|言* 五~ゴ 口|
読|言* 売|売 reemplaza a una pieza más antigua: aquí no aporta «vender».
書|聿 曰*|
食||Dibujo de un recipiente con comida y su tapa.
飲|食* 欠|
買|罒 貝*|Las conchas se usaban como dinero.
立||Dibujo de una persona parada sobre el suelo.
本|木*|La línea de abajo marca la raíz del árbol: el origen.
京|亠* 口 小|En su origen era el dibujo de un edificio alto.
寒|宀* 冫|Abajo quedan los trazos del hielo. El centro no tiene significado propio.
昼|尺 日* 一|Forma simplificada de 晝.
飯|食* 反~ハン|
靴|革* 化~カ|
曜|日* 羽 隹|
卵||Se suele explicar como el dibujo de huevos de pez o de rana.
映|日* 央|
画|一 田* 凵|
会|人* 云|Forma simplificada de 會.
議|言* 義~ギ|
帰|帚|Forma simplificada de 歸. Su radical es 巾 (tela), abajo a la derecha.
箱|竹* 相~ソウ|
家|宀* 豕|
族|方* 矢|
始|女* 台|
仕|亻* 士~シ|
事||Muestra una mano que sostiene un instrumento: hacer un trabajo.
終|糸* 冬|
玉||Dibujo de joyas ensartadas. El punto lo distingue de 王 (rey).
持|扌* 寺~ジ|
供|亻* 共~キョウ|
朝|十 日 月*|El sol sale entre las plantas mientras todavía se ve la luna.
起|走* 己~キ|
試|言* 式|
験|馬*|La parte derecha, la misma de 険, da el sonido ケン.
星|日* 生~セイ|
夕||Dibujo de la luna a medio aparecer.
歳|止* 戌|
妹|女* 未|
作|亻* 乍~サク|
屋|尸* 至|
野|里* 予|
菜|艹* 采~サイ|
引|弓* 丨|
越|走* 戉~エツ|
旅|方*|A la derecha hay personas: un grupo que sigue un estandarte.
授|扌* 受~ジュ|
業|木*|Era el dibujo de un soporte para colgar instrumentos.
祖|礻* 且~ソ|
祝|礻* 兄|
全|人* 王|
部|立 口 阝右*|
給|糸* 合|
料|米 斗*|
着|羊* 目|
達|辶* 土 羊|
寝|宀* 又|A la izquierda, bajo el techo, lleva una cama simplificada (爿).
息|自 心*|自 era el dibujo de una nariz: el aire que sale.
理|王左* 里~リ|
好|女* 子|Una mujer con su hijo: cariño.
夜|亠 亻 夕*|
桜|木* 女|Forma simplificada de 櫻.
咲|口*|La parte derecha no tiene significado propio.
消|氵* 肖~ショウ|
夏|一 自 夂*|
庭|广* 廷~テイ|
忙|忄* 亡~ボウ|
葉|艹* 世 木|
落|艹* 洛~ラク|
楽|白 木*|
色||Se usa como una sola pieza.
計|言* 十|
種|禾* 重|
植|木* 直|
物|牛* 勿~ブツ|
地|土* 也|
広|广* 厶|
私|禾* 厶~シ|
開|門*|Adentro muestra dos manos que sacan la tranca de la puerta.
登|癶* 豆|
富|宀* 一 口 田|
士||Se suele explicar como un hacha, símbolo del guerrero.
泳|氵* 永~エイ|
隅|阝左* 禺~グウ|
田||Dibujo de un campo dividido en parcelas.
犬||Dibujo de un perro. El punto lo distingue de 大 (grande).
勉|免 力*|
強|弓* 厶 虫|
切|七 刀*|
猫|犭* 苗~ビョウ|
弟|弓*|Muestra una cuerda enrollada en orden: el que sigue.
鳥||Dibujo de un pájaro. Los puntos de abajo son las patas y la cola.
鳴|口 鳥*|
机|木* 几~キ|
鉄|金* 失|Forma simplificada de 鐵.
歌|可~カ 可 欠*|
走||Muestra a una persona corriendo, con un pie abajo.
札|木* 乙|
住|亻* 主|
借|亻* 昔~シャク|
筆|竹* 聿|
丸|九 丶*|
結|糸* 吉|
婚|女* 昏~コン|
待|彳* 寺|
自||Dibujo de una nariz: en Japón uno se señala la nariz para decir «yo».
正|一 止*|
図|囗*|Forma simplificada de 圖.
館|食* 官~カン|
座|广* 坐~ザ|
暇|日* 叚~カ|
末|木*|La línea larga de arriba marca la punta del árbol: el final.
銀|金* 艮|
郵|垂 阝右*|
便|亻* 更|
局|尸* 口|
性|忄* 生~セイ|
用||No hay acuerdo sobre qué mostraba el dibujo original.
誰|言* 隹~スイ|
彼|彳* 皮~ヒ|
公|八* 厶|
園|囗* 袁~エン|
遊|辶* 方 子|
椅|木* 奇|
元|二 儿*|
員|口* 貝|
釣|金* 勺|
紙|糸* 氏~シ|
親|立 木 見*|
有|月*|El resto es una mano. Aquí 月 viene de 肉 (carne): una mano que tiene carne.
字|宀 子*|
優|亻* 憂~ユウ|
誕|言* 延|
質|斤 斤 貝*|
問|門~モン 口*|
失|大*|En su origen mostraba algo que se cae de la mano.
礼|礻* 乙|Forma breve de 禮.
財|貝* 才~サイ|
布|巾*|La parte de arriba viene de 父, que da el sonido フ.
眼|目* 艮|
鏡|金* 竟~キョウ|
確|石* 冖 隹|La parte derecha completa da el sonido カク.
認|言* 忍~ニン|
次|冫 欠*|
角||Dibujo de un cuerno.
曲||Dibujo de algo doblado.
太|大* 丶|
陽|阝左* 昜~ヨウ|
昇|日* 升~ショウ|
沈|氵*|La parte derecha no se usa sola hoy.
関|門*|Forma simplificada de 關.
島|鳥 山*|Un pájaro sobre una montaña en el mar. A 鳥 se le quitaron los puntos de abajo.
米||Dibujo de granos de arroz en la espiga.
方||No hay acuerdo sobre qué mostraba el dibujo original.
海|氵* 毎|
雪|雨* 彐|
喫|口* 契|
茶|艹* 人 木|
乗||Se suele explicar como una persona subida a un árbol (木).
換|扌* 奐~カン|
教|孝 攵*|
柔|矛 木*|
習|羽* 白|
神|礻* 申~シン|
参|厶* 大 彡|
歩|止* 少|Son dos pies, uno tras otro. 少 aquí no significa «poco».
文||Se suele explicar como una persona con un adorno en el pecho.
化|亻 匕*|
明|日* 月|El sol y la luna juntos: claridad.
降|阝左* 夂|
昨|日* 乍~サク|
梅|木* 毎|
瓶|并 瓦*|
青||Se usa como una sola pieza. La parte de arriba viene de 生, que da el sonido セイ.
港|氵* 巷~コウ|
迎|辶*|La otra parte no se usa sola hoy.
席|广 廿 巾*|
番|釆 田*|
号|口*|La parte de abajo no tiene significado propio.
遅|辶* 尸 羊|
転|車* 云|Forma simplificada de 轉.
痛|疒* 甬|
的|白* 勺|
洗|氵* 先~セン|
髪|髟* 友|
英|艹* 央|
最|曰* 取|
心||Dibujo de un corazón.
幹|十 日 人 干*~カン|
線|糸* 泉~セン|
阪|阝左* 反~ハン|
探|扌* 冖 儿 木|
飼|食* 司~シ|
黒|里 灬|El conjunto es un radical por sí mismo.
面||Dibujo de una cara, con un ojo (目) al centro.
病|疒* 丙|
院|阝左* 完|
砂|石* 少|
糖|米* 唐~トウ|
憩|舌 自 心*|
写|冖* 与|
真|十 目* 八|
都|者 阝右*|
音|立 日|El conjunto es un radical por sí mismo.
声|士*|Forma simplificada de 聲, que llevaba 耳 (oreja).
度|广* 廿 又|
意|音 心*|El sonido del corazón: lo que uno piensa.
味|口* 未~ミ|
伝|亻* 云|Forma simplificada de 傳.
願|原 頁*|
難|艹 口 夫 隹*|
昔|日*|La parte de arriba no tiene significado propio.
漫|氵* 曼~マン|
趣|走* 取~シュ|
漢|氵* 艹 口 夫|
辞|舌 辛*|
調|言* 周|
寿|寸*|Forma simplificada de 壽.
司|口*|El resto no tiene significado propio.
緒|糸* 者|
堂|尚 土*|
町|田* 丁~チョウ|
牛||Dibujo de la cabeza de una vaca con sus cuernos.
乳|爪 子 乙*|
売|士* 冖 儿|Forma simplificada de 賣, que llevaba 買 (comprar).
役|彳* 殳|
当|小* 彐|Forma simplificada de 當.
個|亻* 固~コ|
枚|木* 攵|
匹|匸* 儿|
改|己 攵*|
符|竹* 付~フ|
速|辶* 束~ソク|
工||Dibujo de una herramienta de carpintero.
各|夂 口*|
停|亻* 亭~テイ|
専|寸*|La parte de arriba era el dibujo de un huso para hilar.
両||Forma simplificada de 兩. Se explica como algo con dos lados iguales.
禁|林 示*|
煙|火* 西 土|西 aquí no significa «oeste».
止||Dibujo de la huella de un pie.
非||Dibujo de dos alas que apuntan a lados opuestos.
常|尚 巾*|
注|氵* 主|
標|木* 票~ヒョウ|
識|言* 音 戈|
通|辶* 甬|
徐|彳* 余|
押|扌* 甲|
営|冖 口* 口|Forma simplificada de 營.
準|氵* 隹 十|
備|亻* 艹 厂 用|
受|爪 冖 又*|Una mano que entrega y otra que recibe.
付|亻* 寸|
案|安~アン 木*|
内|冂* 人|
所|戸* 斤|
危|厂 卩*|Alguien al borde de un precipicio.
険|阝左*|La parte derecha, la misma de 験, da el sonido ケン.
閉|門* 才|
薬|艹* 楽|
近|辶* 斤~キン|
静|青*~セイ 争|
交|亠* 父|Era el dibujo de una persona con las piernas cruzadas. No tiene que ver con «padre».
散|月 攵*|La parte de arriba a la izquierda no tiene significado propio.
寺|土 寸*|
鍵|金* 建~ケン|
窓|穴* 厶 心|
温|氵* 日 皿|
肉||Dibujo de un trozo de carne con sus vetas.
魚||Dibujo de un pez. Los cuatro puntos son la cola.
晩|日* 免|
払|扌* 厶|
替|夫 夫 曰*|
服|月* 卩 又|
無|灬*|Era el dibujo de una persona bailando. Se tomó prestado para «no haber».
税|禾* 八 兄|
込|入 辶*|Creado en Japón: por eso no tiene lectura china.
値|亻* 直|
段|殳*|La parte izquierda era el dibujo de una ladera con escalones.
割|害 刂*|
予||Forma simplificada de 豫.
約|糸* 勺|
暑|日* 者|
混|氵* 昆~コン|
証|言* 正~ショウ|
晴|日* 青~セイ|
傘||Dibujo de un paraguas abierto.
丈||Se suele explicar como una mano que sostiene una vara de medir.
夫|大*|Un hombre adulto (大) con una horquilla en el pelo.
`;

const PARTS = {};
PARTS_TEXT.trim().split("\n").forEach(line => {
  const [k, parts, note] = line.trim().split("|");
  PARTS[k] = {
    note,
    parts: parts ? parts.split(" ").map(p => {
      const [head, sound] = p.split("~");
      return { p: head.replace("*", ""), radical: head.includes("*"), sound: sound || "" };
    }) : []
  };
});
