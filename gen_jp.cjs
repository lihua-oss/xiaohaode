const fs = require('fs');

// 读取现有名称用于去重
const existingNames = new Set(fs.readFileSync('/tmp/jp_names.txt','utf-8').split('\n').filter(Boolean));

// 都道府县坐标 (首都)
const PREF = {
  "北海道":[43.06,141.35],"青森县":[40.82,140.74],"岩手县":[39.70,141.15],"宫城县":[38.27,140.87],
  "秋田县":[39.72,140.10],"山形县":[38.24,140.36],"福岛县":[37.75,140.47],"茨城县":[36.34,140.45],
  "栃木县":[36.57,139.88],"群马县":[36.39,139.06],"埼玉县":[35.86,139.65],"千叶县":[35.61,140.12],
  "东京都":[35.69,139.69],"神奈川县":[35.45,139.64],"新潟县":[37.90,139.02],"富山县":[36.70,137.21],
  "石川县":[36.59,136.63],"福井县":[36.07,136.22],"山梨县":[35.66,138.57],"长野县":[36.65,138.18],
  "岐阜县":[35.39,136.72],"静冈县":[34.98,138.38],"爱知县":[35.18,136.91],"三重县":[34.73,136.51],
  "滋贺县":[35.00,135.87],"京都府":[35.01,135.77],"大阪府":[34.69,135.52],"兵库县":[34.69,135.18],
  "奈良县":[34.69,135.83],"和歌山县":[34.23,135.17],"鸟取县":[35.50,134.24],"岛根县":[35.47,133.05],
  "冈山县":[34.66,133.93],"广岛县":[34.40,132.46],"山口县":[34.19,131.47],"德岛县":[34.07,134.56],
  "香川县":[34.34,134.04],"爱媛县":[33.84,132.77],"高知县":[33.56,133.53],"福冈县":[33.61,130.42],
  "佐贺县":[33.25,130.30],"长崎县":[32.74,129.87],"熊本县":[32.79,130.74],"大分县":[33.24,131.61],
  "宫崎县":[31.91,131.42],"鹿儿岛县":[31.56,130.56],"冲绳县":[26.21,127.68]
};

// 类别模板: motto, style, majors, desc模板
const TPL = {
  medical: ["医与仁","医学专精","看护学","临床检查","诊疗放射线"],
  nursing: ["看护与亲和","看护专精","看护学","理学疗法","介护福祉"],
  welfare: ["福祉与博爱","福祉专精","社会福祉","保育","介护"],
  pharma: ["药与健康","药学专精","药学","药科学","生命科学"],
  dental: ["齿与仁","齿科专精","齿学","口腔卫生","看护学"],
  art: ["美与创造","艺术专精","美术","设计","音乐"],
  music: ["音与亲和","音乐专精","音乐","声乐","器乐"],
  women: ["知性与慈爱","女子教养","幼儿教育","食物营养","英语"],
  edu: ["学与亲和","教育专精","教育学","幼儿教育","心理学"],
  eng: ["技术与实务","工科专精","机械工学","电子工学","信息工学"],
  econ: ["实学与亲和","经济经营","经济学","经营学","商务"],
  law: ["法与正义","法务专精","法学","政治学","经营学"],
  lang: ["国际与亲和","外语专精","英语","国际交流","商务"],
  buddha: ["佛教与慈爱","佛教系","人文学","社会福祉","幼儿教育"],
  christ: ["基督与博爱","基督教系","人文学","英语","社会福祉"],
  child: ["亲和与实务","保育专精","幼儿教育","食物营养","保育"],
  sports: ["体育与健康","体育专精","体育","健康科学","运动科学"],
  agri: ["农与生命","农业专精","农学","园艺","酿造"],
  info: ["技术与实务","信息专精","信息工学","信息媒体","商务"],
  health: ["健康与实务","健康科学","看护学","食物营养","理学疗法"],
  general: ["学与亲和","综合人文","人文学","经济学","法学"]
};

// desc 模板生成
function makeDesc(city, native, kind){
  return city.replace(/(道|县|府|都)$/, '') + "县" + kind + "私立。";
}

// 新大学数据: [name, en, native, city, year, kind, customDesc?]
// kind 映射到 TPL
const D = [
// ===== 北海道 =====
["北海道文教大学短期大学部","Hokkaido Bunkyo Junior College","北海道文教大学短期大学部","北海道",1965,"child"],
["札幌国际大学","Sapporo International University","札幌国際大学","北海道",1969,"lang"],
["札幌保健医疗大学","Sapporo University of Health Sciences","札幌保健医療大学","北海道",1989,"nursing"],
["光塩短期大学","Koen Junior College","光塩短期大学","北海道",1952,"women"],
["北星学园大学短期大学部","Hokusei Gakuen University Junior College","北星学園大学短期大学部","北海道",1951,"women"],
["藤女子短期大学","Fuji Women's University Junior College","藤女子短期大学","北海道",1950,"women"],
["稚内北星短期大学","Wakkanai Hokusei Junior College","稚内北星短期大学","北海道",1960,"info"],
["带广大谷短期大学","Obihiro Otani Junior College","帯広大谷短期大学","北海道",1960,"buddha"],
["钏路短期大学","Kushiro College","釧路短期大学","北海道",1966,"econ"],
["函馆短期大学","Hakodate Junior College","函館短期大学","北海道",1960,"child"],
["酪农学园大学短期大学部","Rakuno Gakuen University Junior College","酪農学園大学短期大学部","北海道",1950,"agri"],
["北翔大学","Hokusho University","北翔大学","北海道",1965,"edu"],
["道都大学","Doto University","道都大学","北海道",1965,"art"],
["函馆大学","Hakodate University","函館大学","北海道",1939,"econ"],

// ===== 青森县 =====
["青森大学","Aomori University","青森大学","青森县",1968,"econ"],
["青森中央学院大学","Aomori Chuo Gakuin University","青森中央学院大学","青森县",1998,"econ"],
["青森中央短期大学","Aomori Chuo Junior College","青森中央短期大学","青森县",1955,"child"],
["弘前短期大学","Hirosaki Junior College","弘前短期大学","青森县",1951,"child"],
["东奥女子短期大学","Toho Women's Junior College","東奥女子短期大学","青森县",1965,"women"],
["柴田学园大学短期大学部","Shibata Gakuen Junior College","柴田学園大学短期大学部","青森县",1975,"child"],
["八户学院大学","Hachinohe Gakuin University","八戸学院大学","青森县",1972,"econ"],
["八户工业大学","Hachinohe Institute of Technology","八戸工業大学","青森县",1972,"eng"],

// ===== 岩手县 =====
["岩手县立大学短期大学部","Iwate Prefectural University Junior College","岩手県立大学短期大学部","岩手县",1950,"child"],
["盛冈短期大学","Morioka Junior College","盛岡短期大学","岩手县",1965,"child"],
["岩手医科大学短期大学","Iwate Medical University Junior College","岩手医科大学短期大学","岩手县",2002,"nursing"],
["富士大学","Fuji University","富士大学","岩手县",1965,"econ"],
["花卷短期大学","Hanamaki Junior College","花巻短期大学","岩手县",1965,"child"],
["盛冈大学","Morioka University","盛岡大学","岩手县",1981,"general"],
["岩手保健医疗大学","Iwate Health Science University","岩手保健医療大学","岩手县",1946,"nursing"],

// ===== 宫城县 =====
["宫城学院女子大学短期大学部","Miyagi Gakuin Women's University Junior College","宮城学院女子大学短期大学部","宫城县",1950,"women"],
["仙台青叶短期大学","Sendai Seiwa College","仙台青葉短期大学","宫城县",1965,"child"],
["仙台大学","Sendai University","仙台大学","宫城县",1965,"sports"],
["东北生活文化大学短期大学部","Tohoku Seikatsu Bunka College","東北生活文化大学短期大学部","宫城县",1966,"women"],
["石卷专修大学短期大学部","Ishinomaki Senshu University Junior College","石巻専修大学短期大学部","宫城县",1989,"info"],
["东北公益文科大学","Tohoku University of Community Service and Science","東北公益文科大学","山形县",2001,"welfare"],

// ===== 秋田县 =====
["秋田短期大学","Akita Junior College","秋田短期大学","秋田县",1950,"child"],
["圣园学园短期大学","Seien Gakuen College","聖園学園短期大学","秋田县",1963,"christ"],
["日本红十字秋田看护大学","Japanese Red Cross Akita College of Nursing","日本赤十字秋田看護大学","秋田县",1995,"nursing"],
["秋田看护福祉短期大学","Akita University of Nursing and Welfare Junior College","秋田看護福祉短期大学","秋田县",1980,"nursing"],

// ===== 山形县 =====
["山形大学短期大学部","Yamagata University Junior College","山形大学短期大学部","山形县",1950,"child"],
["山形短期大学","Yamagata College","山形短期大学","山形县",1965,"child"],
["山形县立米泽女子短期大学","Yamagata Prefectural Yonezawa Women's Junior College","山形県立米沢女子短期大学","山形县",1952,"women"],
["羽阳短期大学","Uyo College","羽陽短期大学","山形县",1966,"child"],

// ===== 福岛县 =====
["福岛学院大学短期大学部","Fukushima Gakuin University Junior College","福島学院大学短期大学部","福岛县",1965,"child"],
["樱圣母短期大学","Seibo College","桜の聖母短期大学","福岛县",1955,"christ"],
["会津大学短期大学部","University of Aizu Junior College","会津大学短期大学部","福岛县",1993,"info"],
["磐城短期大学","Iwaki College","磐城短期大学","福岛县",1965,"child"],

// ===== 茨城县 =====
["茨城基督教学院大学","Ibaraki Christian University","茨城キリスト教大学","茨城县",1948,"christ"],
["筑波学院大学","Tsukuba Gakuin University","筑波学院大学","茨城县",1990,"info"],
["筑波国际大学","Tsukuba International University","つくば国際大学","茨城县",1993,"welfare"],
["茨城女子短期大学","Ibaraki Women's Junior College","茨城女子短期大学","茨城县",1965,"women"],
["水户短期大学","Mito Junior College","水戸短期大学","茨城县",1965,"child"],
["常磐大学短期大学部","Tokiwa University Junior College","常磐大学短期大学部","茨城县",1971,"child"],

// ===== 栃木县 =====
["足利短期大学","Ashikaga Junior College","足利短期大学","栃木县",1950,"child"],
["宇都宫短期大学","Utsunomiya Junior College","宇都宮短期大学","栃木县",1950,"child"],
["作新学院大学短期大学部","Sakushin Gakuin University Junior College","作新学院大学短期大学部","栃木县",1965,"child"],
["佐野短期大学","Sano Junior College","佐野短期大学","栃木县",1965,"child"],
["白鸥大学足利短期大学","Hakuoh University Ashikaga Junior College","白鴎大学足利短期大学","栃木县",1980,"child"],

// ===== 群马县 =====
["关东学园大学短期大学部","Kanto Gakuen University Junior College","関東学園大学短期大学部","群马县",1975,"child"],
["高崎商科大学短期大学部","Takasaki University of Commerce Junior College","高崎商科大学短期大学部","群马县",1970,"econ"],
["桐生短期大学","Kiryu Junior College","桐生短期大学","群马县",1980,"child"],
["育英短期大学","Ikuei Junior College","育英短期大学","群马县",1965,"child"],
["新岛学园短期大学","Nijima Gakuen Junior College","新島学園短期大学","群马县",1965,"christ"],

// ===== 埼玉县 =====
["埼玉工业大学短期大学部","Saitama Institute of Technology Junior College","埼玉工業大学短期大学部","埼玉县",1975,"eng"],
["埼玉医科大学短期大学","Saitama Medical University Junior College","埼玉医科大学短期大学","埼玉县",1990,"nursing"],
["武藏野学院大学短期大学部","Musashino Gakuin University Junior College","武蔵野学院大学短期大学部","埼玉县",1975,"child"],
["平成国际大学","Heisei International University","平成国際大学","埼玉县",1996,"law"],
["尚美学园大学短期大学部","Shobi University Junior College","尚美学園大学短期大学部","埼玉县",1970,"music"],
["骏河台大学短期大学部","Surugadai University Junior College","駿河台大学短期大学部","埼玉县",1990,"child"],
["淑德大学短期大学部","Shukutoku University Junior College","淑徳大学短期大学部","埼玉县",1970,"welfare"],
["城西短期大学","Josai Junior College","城西短期大学","埼玉县",1975,"econ"],
["山村国际短期大学","Yamamura International College","山村国際短期大学","埼玉县",1971,"lang"],
["埼玉纯德短期大学","Saitama Juntoku Junior College","埼玉純徳短期大学","埼玉县",1965,"child"],
["东京国际大学短期大学部埼玉","Tokyo International University Junior College Saitama","東京国際大学短期大学部","埼玉县",1965,"child"],

// ===== 千叶县 =====
["千叶经济大学短期大学部","Chiba University of Economics Junior College","千葉経済大学短期大学部","千叶县",1970,"econ"],
["千叶敬爱短期大学","Chiba Keiai Junior College","千葉敬愛短期大学","千叶县",1965,"buddha"],
["千叶明德短期大学","Chiba Meitoku College","千葉明徳短期大学","千叶县",1970,"child"],
["千叶女子短期大学","Chiba Women's Junior College","千葉女子短期大学","千叶县",1965,"women"],
["江户川短期大学","Edogawa Junior College","江戸川短期大学","千叶县",1965,"child"],
["爱国学园短期大学","Aikoku Gakuen Junior College","愛国学園短期大学","千叶县",1970,"child"],
["淑德短期大学","Shukutoku Junior College","淑徳短期大学","千叶县",1970,"welfare"],
["和洋国府台女子短期大学","Wayo Konodai Women's Junior College","和洋国府台女子短期大学","千叶县",1950,"women"],
["东京齿科大学短期大学","Tokyo Dental College Junior College","東京歯科大学短期大学","千叶县",2002,"nursing"],
["千叶科学大学短期大学部","Chiba Institute of Science Junior College","千葉科学大学短期大学部","千叶县",2004,"pharma"],

// ===== 东京都 短期大学部分 =====
["上智大学短期大学部","Sophia University Junior College","上智大学短期大学部","东京都",1950,"christ"],
["青山学院女子短期大学","Aoyama Gakuin Women's Junior College","青山学院女子短期大学","东京都",1950,"christ"],
["立教女学院短期大学","Rikkyo Women's Junior College","立教女学院短期大学","东京都",1950,"christ"],
["大妻女子大学短期大学部","Otsuma Women's University Junior College","大妻女子大学短期大学部","东京都",1950,"women"],
["共立女子短期大学","Kyoritsu Women's Junior College","共立女子短期大学","东京都",1950,"women"],
["实践女子大学短期大学部","Jissen Women's University Junior College","実践女子大学短期大学部","东京都",1950,"women"],
["东京女子大学短期大学部","Tokyo Woman's Christian University Junior College","東京女子大学短期大学部","东京都",1950,"christ"],
["文化学园大学短期大学部","Bunka Gakuen University Junior College","文化学園大学短期大学部","东京都",1950,"art"],
["东京家政学院短期大学","Tokyo Kasei Gakuin Junior College","東京家政学院短期大学","东京都",1965,"child"],
["嘉悦大学短期大学部","Kaetsu University Junior College","嘉悦大学短期大学部","东京都",1965,"econ"],
["东京工艺大学短期大学部","Tokyo Polytechnic University Junior College","東京工芸大学短期大学部","东京都",1950,"art"],
["帝京大学短期大学","Teikyo University Junior College","帝京大学短期大学","东京都",1965,"nursing"],
["东洋大学短期大学","Toyo University Junior College","東洋大学短期大学","东京都",1950,"child"],
["国学院大学短期大学部","Kokugakuin University Junior College","国学院大学短期大学部","东京都",1950,"buddha"],
["驹泽短期大学","Komazawa Junior College","駒沢短期大学","东京都",1950,"buddha"],
["大正大学短期大学部","Taisho University Junior College","大正大学短期大学部","东京都",1950,"buddha"],
["立正大学短期大学部","Rissho University Junior College","立正大学短期大学部","东京都",1950,"buddha"],
["白百合短期大学","Shirayuri Junior College","白百合短期大学","东京都",1950,"christ"],
["上野学园大学短期大学部","Ueno Gakuen University Junior College","上野学園大学短期大学部","东京都",1950,"music"],
["昭和音乐大学短期大学部","Showa University of Music Junior College","昭和音楽大学短期大学部","东京都",1965,"music"],
["国立音乐大学短期大学","Kunitachi College of Music Junior College","国立音楽大学短期大学","东京都",1950,"music"],
["桐朋学园大学短期大学部","Toho Gakuen Junior College","桐朋学園大学短期大学部","东京都",1955,"music"],
["武藏野音乐大学短期大学部","Musashino Academia Musicae Junior College","武蔵野音楽大学短期大学部","东京都",1950,"music"],
["洗足学园音乐大学短期大学部","Senzoku Gakuen College of Music Junior College","洗足学園音楽大学短期大学部","东京都",1965,"music"],
["东京福祉大学短期大学部","Tokyo University of Social Welfare Junior College","東京福祉大学短期大学部","东京都",2000,"welfare"],
["日本社会事业大学短期大学部","Japan College of Social Work Junior College","日本社会事業大学短期大学部","东京都",1965,"welfare"],
["圣心女子大学短期大学","University of the Sacred Heart Junior College","聖心女子大学短期大学","东京都",1950,"christ"],
["清泉女子大学短期大学","Seisen University Junior College","清泉女子大学短期大学","东京都",1950,"christ"],
["二松学舍大学短期大学部","Nishogakusha University Junior College","二松学舎大学短期大学部","东京都",1950,"buddha"],
["日本大学短期大学部","Nihon University Junior College","日本大学短期大学部","东京都",1950,"eng"],
["东洋英和女学院大学短期大学部","Toyo Eiwa Women's University Junior College","東洋英和女学院大学短期大学部","东京都",1950,"christ"],
["女子美术大学短期大学部","Joshibi University of Art and Design Junior College","女子美術大学短期大学部","东京都",1950,"art"],
["亚细亚大学短期大学部","Asia University Junior College","亜細亜大学短期大学部","东京都",1965,"lang"],
["拓殖大学短期大学部","Takushoku University Junior College","拓殖大学短期大学部","东京都",1965,"lang"],
["国士馆大学短期大学部","Kokushikan University Junior College","国士館大学短期大学部","东京都",1965,"sports"],
["流通经济大学短期大学部","Ryutsu Keizai University Junior College","流通経済大学短期大学部","东京都",1970,"econ"],
["东京电机大学短期大学","Tokyo Denki University Junior College","東京電機大学短期大学","东京都",1950,"eng"],
["东京理科大学短期大学","Tokyo University of Science Junior College","東京理科大学短期大学","东京都",1950,"eng"],
["东京造形大学","Tokyo Zokei University","東京造形大学","东京都",1966,"art"],
["东京工艺大学","Tokyo Polytechnic University","東京工芸大学","东京都",1923,"art"],
["产业技术高等专门学校","National Institute of Technology Tokyo College","産業技術高等専門学校","东京都",2006,"eng"],

// ===== 神奈川县 =====
["横滨美术大学","Yokohama College of Art","横浜美術大学","神奈川县",1966,"art"],
["横滨药科大学","Yokohama University of Pharmacy","横浜薬科大学","神奈川县",2006,"pharma"],
["神奈川齿科大学","Kanagawa Dental University","神奈川歯科大学","神奈川县",1910,"dental"],
["桐荫横滨大学","Toin University of Yokohama","桐蔭横浜大学","神奈川县",1988,"law"],
["横滨商科大学","Yokohama College of Commerce","横浜商科大学","神奈川县",1966,"econ"],
["松荫大学短期大学部","Matsubara University Junior College","松蔭大学短期大学部","神奈川县",1965,"child"],
["神奈川工科大学","Kanagawa Institute of Technology","神奈川工科大学","神奈川县",1963,"eng"],
["相模女子大学短期大学部","Sagami Women's University Junior College","相模女子大学短期大学部","神奈川县",1950,"women"],
["菲利斯女学院大学短期大学部","Ferris University Junior College","フェリス女学院短期大学","神奈川县",1950,"christ"],
["洗足学园短期大学","Senzoku Gakuen Junior College","洗足学園短期大学","神奈川县",1950,"music"],
["关东学院大学短期大学部","Kanto Gakuin University Junior College","関東学院大学短期大学部","神奈川县",1965,"christ"],
["湘北短期大学","Shohoku College","湘北短期大学","神奈川县",1970,"econ"],
["岩谷学园短期大学","Iwaya Gakuen College","岩谷学園短期大学","神奈川县",1988,"info"],
["横滨创英短期大学","Yokohama Soei Junior College","横浜創英短期大学","神奈川县",1965,"child"],
["和泉短期大学","Izumi Junior College","和泉短期大学","神奈川县",1965,"child"],
["小田原短期大学","Odawara Junior College","小田原短期大学","神奈川县",1965,"child"],
["鹤见大学短期大学部","Tsurumi University Junior College","鶴見大学短期大学部","神奈川县",1965,"nursing"],
["北里大学","Kitasato University","北里大学","神奈川县",1962,"medical"],
["神奈川大学","Kanagawa University","神奈川大学","神奈川县",1928,"econ"],
["关东学院大学","Kanto Gakuin University","関東学院大学","神奈川县",1880,"christ"],
["鹤见大学","Tsurumi University","鶴見大学","神奈川县",1926,"dental"],
["麻布大学","Azabu University","麻布大学","神奈川县",1890,"agri"],

// ===== 新潟县 =====
["新潟经营大学短期大学部","Niigata University of Management Junior College","新潟経営大学短期大学部","新潟县",1975,"econ"],
["新潟工业短期大学","Niigata Institute of Technology Junior College","新潟工業短期大学","新潟县",1990,"eng"],
["新潟青陵大学短期大学部","Niigata Seiryo University Junior College","新潟青陵大学短期大学部","新潟县",1965,"women"],
["新潟医疗福祉大学短期大学部","Niigata University of Health and Welfare Junior College","新潟医療福祉大学短期大学部","新潟县",2002,"nursing"],
["敬和学园大学短期大学部","Keiwa College Junior College","敬和学園大学短期大学部","新潟县",1990,"christ"],
["新潟国际短期大学","Niigata International Junior College","新潟国際短期大学","新潟县",1995,"lang"],
["新潟药科大学短期大学","Niigata University of Pharmacy Junior College","新潟薬科大学短期大学","新潟县",2002,"pharma"],
["长冈短期大学","Nagaoka Junior College","長岡短期大学","新潟县",1965,"child"],
["明和短期大学","Meiwa Junior College","明和短期大学","新潟县",1965,"child"],

// ===== 富山县 =====
["富山短期大学","Toyama College","富山短期大学","富山县",1963,"child"],
["富山国际短期大学","Toyama International College","富山国際短期大学","富山县",1990,"lang"],
["高冈短期大学","Takaoka College","高岡短期大学","富山县",1965,"child"],

// ===== 石川县 =====
["金泽学院短期大学","Kanazawa Gakuin College","金沢学院短期大学","石川县",1975,"women"],
["金城大学短期大学部","Kinjo University Junior College","金城大学短期大学部","石川县",1965,"women"],
["金泽星棱大学短期大学部","Kanazawa Seiryo University Junior College","金沢星稜大学短期大学部","石川县",1965,"econ"],
["北陆大学短期大学部","Hokuriku University Junior College","北陸大学短期大学部","石川县",1975,"lang"],
["小松短期大学","Komatsu College","小松短期大学","石川县",1965,"child"],
["金泽工业高等专门学校","National Institute of Technology Kanazawa College","金沢工業高等専門学校","石川县",1965,"eng"],

// ===== 福井县 =====
["仁爱短期大学","Jin-ai Junior College","仁愛短期大学","福井县",1965,"buddha"],
["福井医疗短期大学","Fukui Medical College","福井医療短期大学","福井县",2005,"nursing"],
["福井县立大学短期大学部","University of Fukui Prefecture Junior College","福井県立大学短期大学部","福井县",1965,"econ"],
["敦贺短期大学","Tsuruga College","敦賀短期大学","福井县",1990,"child"],

// ===== 山梨县 =====
["山梨学院短期大学","Yamanashi Gakuin College","山梨学院短期大学","山梨县",1966,"child"],
["山梨县立女子短期大学","Yamanashi Prefectural Women's Junior College","山梨県立女子短期大学","山梨县",1950,"women"],
["山梨英和学院大学短期大学部","Yamanashi Eiwa College","山梨英和学院大学短期大学部","山梨县",1965,"christ"],
["帝京科学大学短期大学部","Teikyo University of Science Junior College","帝京科学大学短期大学部","山梨县",1990,"child"],

// ===== 长野县 =====
["松本大学松商短期大学部","Matsumoto University Junior College","松本大学松商短期大学部","长野县",1965,"econ"],
["上田女子短期大学","Ueda Women's Junior College","上田女子短期大学","长野县",1965,"women"],
["长野县短期大学","Nagano Prefectural College","長野県短期大学","长野县",1950,"child"],
["松本短期大学","Matsumoto Junior College","松本短期大学","长野县",1965,"child"],
["佐久大学信州短期大学部","Saku University Junior College","佐久大学信州短期大学部","长野县",1990,"welfare"],
["饭田短期大学","Iida Junior College","飯田短期大学","长野县",1965,"child"],

// ===== 岐阜县 =====
["岐阜市立女子短期大学","Gifu City Women's College","岐阜市立女子短期大学","岐阜县",1950,"women"],
["岐阜短期大学","Gifu College","岐阜短期大学","岐阜县",1965,"econ"],
["中京学院大学短期大学部","Chukyo Gakuin University Junior College","中京学院大学短期大学部","岐阜县",1965,"child"],
["岐阜保健大学短期大学部","Gifu University of Health Science Junior College","岐阜保健大学短期大学部","岐阜县",2005,"nursing"],
["大垣女子短期大学","Ogaki Women's College","大垣女子短期大学","岐阜县",1965,"women"],
["岐阜经济大学短期大学部","Gifu University of Economics Junior College","岐阜経済大学短期大学部","岐阜县",1965,"econ"],

// ===== 静冈县 =====
["静冈英和学院大学短期大学部","Shizuoka Eiwa Gakuin University Junior College","静岡英和学院大学短期大学部","静冈县",1965,"christ"],
["静冈福祉大学短期大学部","Shizuoka Welfare University Junior College","静岡福祉大学短期大学部","静冈县",1995,"welfare"],
["静冈产业大学短期大学部","Shizuoka Sangyo University Junior College","静岡産業大学短期大学部","静冈县",1965,"econ"],
["常叶大学短期大学部","Tokoha University Junior College","常葉大学短期大学部","静冈县",1965,"child"],
["滨松学院大学短期大学部","Hamamatsu Gakuin University Junior College","浜松学院大学短期大学部","静冈县",1988,"child"],
["东海大学短期大学部","Tokai University Junior College","東海大学短期大学部","静冈县",1965,"child"],
["日本大学短期大学部静冈","Nihon University Junior College Shizuoka","日本大学短期大学部静岡","静冈县",1965,"eng"],

// ===== 爱知县 短期大学 =====
["爱知学泉短期大学","Aichi Gakusen College","愛知学泉短期大学","爱知县",1965,"women"],
["爱知产业大学短期大学","Aichi Sangyo University Junior College","愛知産業大学短期大学","爱知县",1985,"eng"],
["爱知东邦大学短期大学部","Aichi Toho University Junior College","愛知東邦大学短期大学部","爱知县",1965,"child"],
["爱知工科大学短期大学部","Aichi University of Technology Junior College","愛知工科大学短期大学部","爱知县",1990,"eng"],
["爱知文化短期大学","Aichi Bunka College","愛知文化短期大学","爱知县",1980,"child"],
["爱知江南短期大学","Aichi Konan College","愛知江南短期大学","爱知县",1970,"child"],
["爱知文教大学短期大学部","Aichi Bunkyo University Junior College","愛知文教大学短期大学部","爱知县",1990,"buddha"],
["爱知瑞穗大学短期大学部","Aichi Mizuho College","愛知みずほ短期大学","爱知县",1965,"child"],
["丰桥创造大学短期大学部","Toyohashi Sozo University Junior College","豊橋創造大学短期大学部","爱知县",1985,"child"],
["名古屋学艺大学短期大学部","Nagoya University of Arts and Sciences Junior College","名古屋学芸大学短期大学部","爱知县",1965,"child"],
["名古屋女子大学短期大学部","Nagoya Women's University Junior College","名古屋女子大学短期大学部","爱知县",1965,"women"],
["名古屋短期大学","Nagoya College","名古屋短期大学","爱知县",1965,"child"],
["名古屋经济大学短期大学部","Nagoya University of Economics Junior College","名古屋経済大学短期大学部","爱知县",1965,"econ"],
["名古屋法经大学短期大学部","Nagoya Keizai University Junior College","名古屋法経大学短期大学部","爱知县",1970,"law"],
["名古屋文理大学短期大学部","Nagoya Bunri University Junior College","名古屋文理大学短期大学部","爱知县",1965,"child"],
["修文大学短期大学部","Shubun University Junior College","修文大学短期大学部","爱知县",1970,"child"],
["至学馆大学短期大学部","Shigakukan University Junior College","至学館大学短期大学部","爱知县",1965,"sports"],
["爱知医疗学院短期大学","Aichi Medical College","愛知医療学院短期大学","爱知县",2005,"nursing"],
["爱知工业大学短期大学部","Aichi Institute of Technology Junior College","愛知工業大学短期大学部","爱知县",1965,"eng"],
["爱知大学短期大学部","Aichi University Junior College","愛知大学短期大学部","爱知县",1965,"lang"],
["樱花学园大学短期大学部","Oka Gakuen University Junior College","桜花学園大学短期大学部","爱知县",1985,"child"],

// ===== 三重县 =====
["三重短期大学","Mie College","三重短期大学","三重县",1950,"child"],
["铃鹿国际大学短期大学部","Suzuka International University Junior College","鈴鹿国際大学短期大学部","三重县",1990,"lang"],
["铃鹿医疗科学大学短期大学部","Suzuka University of Medical Science Junior College","鈴鹿医療科学大学短期大学部","三重县",1995,"nursing"],
["四日市大学短期大学部","Yokkaichi University Junior College","四日市大学短期大学部","三重县",1985,"child"],
["皇学馆大学短期大学部","Kogakkan University Junior College","皇學館大学短期大学部","三重县",1965,"buddha"],
["高田短期大学","Takada College","高田短期大学","三重县",1965,"child"],

// ===== 滋贺县 =====
["滋贺短期大学","Shiga College","滋賀短期大学","滋贺县",1965,"child"],
["滋贺县立大学短期大学部","University of Shiga Prefecture Junior College","滋賀県立大学短期大学部","滋贺县",1995,"eng"],
["成安造形大学短期大学部","Seian University of Arts and Design Junior College","成安造形大学短期大学部","滋贺县",1990,"art"],
["长滨短期大学","Nagahama College","長浜短期大学","滋贺县",1965,"child"],
["琵琶湖成蹊体育大学短期大学部","Biwako Seikei Sport College Junior College","琵琶湖成蹊体育大学短期大学部","滋贺县",1965,"sports"],

// ===== 京都府 短期大学 =====
["京都西山短期大学","Kyoto Nishiyama College","京都西山短期大学","京都府",1965,"buddha"],
["华顶短期大学","Kacho Junior College","華頂短期大学","京都府",1950,"buddha"],
["京都圣母短期大学","Notre Dame Seishin Junior College","京都ノートルダム短期大学","京都府",1950,"christ"],
["龙谷大学短期大学部","Ryukoku University Junior College","龍谷大学短期大学部","京都府",1950,"buddha"],
["大谷大学短期大学部","Otani University Junior College","大谷大学短期大学部","京都府",1950,"buddha"],
["佛教大学短期大学部","Bukkyo University Junior College","佛教大学短期大学部","京都府",1950,"buddha"],
["嵯峨美术大学短期大学部","Saga University of Arts Junior College","嵯峨美術大学短期大学部","京都府",1970,"art"],
["池坊短期大学","Ikenobo Junior College","池坊短期大学","京都府",1950,"art"],
["京都外国语短期大学","Kyoto College of Foreign Languages","京都外国語短期大学","京都府",1950,"lang"],
["种智院大学短期大学部","Shuchiin University Junior College","種智院大学短期大学部","京都府",1949,"buddha"],

// ===== 大阪府 短期大学 =====
["大阪夕阳丘学园短期大学","Osaka Yuhigaoka Gakuen Junior College","大阪夕陽丘学園短期大学","大阪府",1950,"christ"],
["大阪国际大学短期大学部","Osaka International University Junior College","大阪国際大学短期大学部","大阪府",1965,"child"],
["大阪基督教学院短期大学","Osaka Christian College","大阪キリスト教短期大学","大阪府",1950,"christ"],
["大阪工业大学短期大学部","Osaka Institute of Technology Junior College","大阪工業大学短期大学部","大阪府",1950,"eng"],
["大阪齿科大学短期大学部","Osaka Dental University Junior College","大阪歯科大学短期大学部","大阪府",2002,"nursing"],
["大阪女子短期大学","Osaka Women's Junior College","大阪女子短期大学","大阪府",1950,"women"],
["大阪千代田短期大学","Osaka Chiyoda Junior College","大阪千代田短期大学","大阪府",1965,"child"],
["大阪成蹊大学短期大学部","Osaka Seikei University Junior College","大阪成蹊短期大学部","大阪府",1965,"art"],
["大阪滋盛学园短期大学","Osaka Jisei Gakuen Junior College","大阪滋盛学園短期大学","大阪府",1965,"econ"],
["大阪电气通信大学短期大学部","Osaka Electro-Communication University Junior College","大阪電気通信大学短期大学部","大阪府",1965,"eng"],
["关西大学短期大学部","Kansai University Junior College","関西大学短期大学部","大阪府",1950,"eng"],
["近畿大学短期大学部","Kindai University Junior College","近畿大学短期大学部","大阪府",1950,"eng"],
["摄南大学短期大学部","Setsunan University Junior College","摂南大学短期大学部","大阪府",1975,"child"],
["四天王寺大学短期大学部","Shitennoji University Junior College","四天王寺大学短期大学部","大阪府",1950,"buddha"],
["太成学院大学短期大学部","Taisei Gakuin University Junior College","太成学院大学短期大学部","大阪府",1970,"child"],
["大阪大谷大学短期大学部","Osaka Ohtani University Junior College","大阪大谷大学短期大学部","大阪府",1950,"buddha"],
["大阪青山大学短期大学部","Osaka Aoyama University Junior College","大阪青山大学短期大学部","大阪府",1965,"health"],
["大阪观光大学短期大学部","Osaka University of Tourism Junior College","大阪観光大学短期大学部","大阪府",1985,"econ"],
["大阪商业大学短期大学部","Osaka University of Commerce Junior College","大阪商業大学短期大学部","大阪府",1965,"econ"],
["阪南大学短期大学部","Hannan University Junior College","阪南大学短期大学部","大阪府",1965,"econ"],
["羽衣国际大学短期大学部","Hagoromo University of International Studies Junior College","羽衣国際大学短期大学部","大阪府",1965,"lang"],
["普尔学院大学短期大学部","Poole Gakuin University Junior College","プール学院大学短期大学部","大阪府",1950,"christ"],
["平安女学院大学短期大学部","Heian Jogakuin University Junior College","平安女学院大学短期大学部","大阪府",1950,"christ"],
["东大阪大学短期大学部","Higashi Osaka University Junior College","東大阪大学短期大学部","大阪府",1965,"child"],
["关西福祉大学短期大学部","Kansai University of Welfare Sciences Junior College","関西福祉大学短期大学部","大阪府",1995,"welfare"],
["大阪医疗福祉短期大学","Osaka College of Medical and Welfare","大阪医療福祉短期大学","大阪府",2000,"nursing"],
["大阪健康福祉短期大学","Osaka College of Health and Welfare","大阪健康福祉短期大学","大阪府",2000,"health"],

// ===== 兵库县 短期大学 =====
["神户女子大学短期大学部","Kobe Women's University Junior College","神戸女子大学短期大学部","兵库县",1950,"women"],
["甲南女子大学短期大学部","Konan Women's University Junior College","甲南女子大学短期大学部","兵库县",1950,"women"],
["神户海星女子学院短期大学","Kobe Kaisei College","神戸海星女子学院短期大学","兵库县",1950,"christ"],
["神户女学院大学短期大学部","Kobe College Junior College","神戸女学院大学短期大学部","兵库县",1950,"christ"],
["武库川女子大学短期大学部","Mukogawa Women's University Junior College","武庫川女子大学短期大学部","兵库县",1950,"women"],
["关西学院大学短期大学部","Kwansei Gakuin University Junior College","関西学院大学短期大学部","兵库县",1950,"christ"],
["神户学院大学短期大学部","Kobe Gakuin University Junior College","神戸学院大学短期大学部","兵库县",1965,"child"],
["芦屋大学短期大学部","Ashiya University Junior College","芦屋大学短期大学部","兵库县",1965,"child"],
["神户艺术工科大学短期大学部","Kobe Design University Junior College","神戸芸術工科大学短期大学部","兵库县",1990,"art"],
["夙川学院短期大学","Shukugawa Gakuin College","夙川学院短期大学","兵库县",1965,"child"],
["神户山手短期大学","Kobe Yamate College","神戸山手短期大学","兵库县",1965,"child"],
["颂荣短期大学","Shoei Junior College","頌栄短期大学","兵库县",1965,"christ"],
["神户医疗福祉大学短期大学部","Kobe University of Welfare Junior College","神戸医療福祉大学短期大学部","兵库县",2000,"nursing"],
["姬路独协大学短期大学部","Himeji Dokkyo University Junior College","姫路獨協大学短期大学部","兵库县",1965,"lang"],
["近畿大学工业短期大学部","Kindai University Industrial Junior College","近畿大学工業短期大学部","兵库县",1965,"eng"],
["兵库医疗大学短期大学部","Hyogo University of Health Sciences Junior College","兵庫医療大学短期大学部","兵库县",2005,"nursing"],

// ===== 奈良县 =====
["奈良佐保短期大学","Nara Saho College","奈良佐保短期大学","奈良县",1965,"women"],
["奈良文化短期大学","Nara Bunka College","奈良文化短期大学","奈良县",1965,"child"],
["白鸠短期大学","Hakuho College","白鳩短期大学","奈良县",1965,"buddha"],
["奈良艺术短期大学","Nara College of Arts","奈良芸術短期大学","奈良县",1970,"art"],
["畿央大学短期大学部","Kio University Junior College","畿央大学短期大学部","奈良县",1965,"health"],

// ===== 和歌山县 =====
["和歌山信爱短期大学","Wakayama Shinai College","和歌山信愛短期大学","和歌山县",1950,"christ"],
["和歌山市立和歌山短期大学","Wakayama City College","和歌山市立和歌山短期大学","和歌山县",1950,"child"],
["近畿大学短期大学部和歌山","Kindai University Junior College Wakayama","近畿大学短期大学部和歌山","和歌山县",1965,"eng"],

// ===== 鸟取县 =====
["鸟取短期大学","Tottori College","鳥取短期大学","鸟取县",1965,"child"],
["鸟取环境大学短期大学部","Tottori University of Environmental Studies Junior College","鳥取環境大学短期大学部","鸟取县",2010,"eng"],

// ===== 岛根县 =====
["岛根县立大学短期大学部","University of Shimane Junior College","島根県立大学短期大学部","岛根县",1965,"welfare"],
["出云短期大学","Izumo College","出雲短期大学","岛根县",1965,"child"],
["岛根红十字看护大学短期大学部","Shimane Red Cross College of Nursing Junior College","島根赤十字看護大学短期大学部","岛根县",2005,"nursing"],

// ===== 冈山县 =====
["冈山短期大学","Okayama College","岡山短期大学","冈山县",1965,"child"],
["就实大学短期大学部","Shujitsu University Junior College","就実大学短期大学部","冈山县",1965,"child"],
["美作大学短期大学部","Mimasaka University Junior College","美作大学短期大学部","冈山县",1965,"child"],
["冈山理科大学短期大学部","Okayama University of Science Junior College","岡山理科大学短期大学部","冈山县",1965,"eng"],
["中国学园大学短期大学部","Chugoku Gakuen University Junior College","中国学園大学短期大学部","冈山县",1965,"child"],
["山阳学园大学短期大学部","Sanyo Gakuen University Junior College","山陽学園大学短期大学部","冈山县",1965,"welfare"],

// ===== 广岛县 =====
["广岛文化学园大学短期大学部","Hiroshima Bunkyo Gakuen University Junior College","広島文化学園大学短期大学部","广岛县",1965,"child"],
["广岛女学院大学短期大学部","Hiroshima Jogakuin University Junior College","広島女学院大学短期大学部","广岛县",1950,"christ"],
["广岛经济大学短期大学部","Hiroshima University of Economics Junior College","広島経済大学短期大学部","广岛县",1965,"econ"],
["广岛国际大学短期大学部","Hiroshima International University Junior College","広島国際大学短期大学部","广岛县",2000,"nursing"],
["广岛国际学院大学短期大学部","Hiroshima Kokusai Gakuin University Junior College","広島国際学院大学短期大学部","广岛县",1965,"eng"],
["福山大学短期大学部","Fukuyama University Junior College","福山大学短期大学部","广岛县",1965,"eng"],
["尾道市立大学短期大学部","Onomichi City University Junior College","尾道市立大学短期大学部","广岛县",1965,"child"],
["福山市立大学短期大学部","Fukuyama City University Junior College","福山市立大学短期大学部","广岛县",2010,"edu"],
["比治山大学短期大学部","Hijiyama University Junior College","比治山大学短期大学部","广岛县",1965,"art"],
["铃峰女子短期大学","Suzumine Women's Junior College","鈴峯女子短期大学","广岛县",1965,"women"],
["广岛修道大学短期大学部","Hiroshima Shudo University Junior College","広島修道大学短期大学部","广岛县",1965,"econ"],
["伊丽短期大学","Elen College","えりえ短期大学","广岛县",1965,"child"],

// ===== 山口县 =====
["山口短期大学","Yamaguchi College","山口短期大学","山口县",1965,"child"],
["宇部短期大学","Ube College","宇部短期大学","山口县",1965,"child"],
["山口东京理科大学短期大学部","Yamaguchi University of Science Junior College","山口東京理科大学短期大学部","山口县",1990,"eng"],
["岩国短期大学","Iwakuni College","岩国短期大学","山口县",1965,"child"],
["下关短期大学","Shimonoseki Junior College","下関短期大学","山口县",1965,"child"],

// ===== 德岛县 =====
["德岛短期大学","Tokushima College","徳島短期大学","德岛县",1965,"child"],
["四国大学短期大学部","Shikoku University Junior College","四国大学短期大学部","德岛县",1965,"child"],
["德岛文理大学短期大学部","Tokushima Bunri University Junior College","徳島文理大学短期大学部","德岛县",1965,"child"],

// ===== 香川县 =====
["香川短期大学","Kagawa College","香川短期大学","香川县",1965,"child"],
["香川县立医疗短期大学","Kagawa Prefectural College of Medical Sciences","香川県立医療短期大学","香川县",1995,"nursing"],
["高松短期大学","Takamatsu Junior College","高松短期大学","香川县",1965,"child"],
["四国学院大学短期大学部","Shikoku Gakuin University Junior College","四国学院大学短期大学部","香川县",1965,"christ"],

// ===== 爱媛县 =====
["松山东云短期大学","Matsuyama Shinonome Junior College","松山東雲短期大学","爱媛县",1965,"women"],
["松山短期大学","Matsuyama College","松山短期大学","爱媛县",1965,"child"],
["爱媛女子短期大学","Ehime Women's College","愛媛女子短期大学","爱媛县",1965,"women"],
["圣卡特琳娜大学短期大学部","St. Catherine University Junior College","聖カタリナ大学短期大学部","爱媛县",1965,"christ"],
["今治明德短期大学","Imabari Meitoku College","今治明徳短期大学","爱媛县",1965,"child"],

// ===== 高知县 =====
["高知短期大学","Kochi College","高知短期大学","高知县",1965,"child"],
["高知女子大学短期大学部","Kochi Women's University Junior College","高知女子大学短期大学部","高知县",1965,"nursing"],
["高知学园短期大学","Kochi Gakuen College","高知学園短期大学","高知县",1965,"child"],

// ===== 福冈县 短期大学 =====
["九州女子短期大学","Kyushu Women's Junior College","九州女子短期大学","福冈县",1965,"women"],
["中村学园大学短期大学部","Nakamura Gakuen University Junior College","中村学園大学短期大学部","福冈县",1965,"child"],
["纯真大学短期大学部","Junshin University Junior College","純真大学短期大学部","福冈县",2007,"pharma"],
["福冈大学短期大学部","Fukuoka University Junior College","福岡大学短期大学部","福冈县",1965,"eng"],
["福冈国际大学短期大学部","Fukuoka International University Junior College","福岡国際大学短期大学部","福冈县",1995,"lang"],
["第一药科大学短期大学部","Daiichi University College of Pharmaceutical Sciences Junior College","第一薬科大学短期大学部","福冈县",1975,"pharma"],
["精华女子短期大学","Seika Women's Junior College","精華女子短期大学","福冈县",1965,"women"],
["香兰女子短期大学","Koran Women's Junior College","香蘭女子短期大学","福冈县",1965,"christ"],
["九州情报大学短期大学部","Kyushu University of Information Sciences Junior College","九州情報大学短期大学部","福冈县",1995,"info"],
["福冈工科大学短期大学部","Fukuoka Institute of Technology Junior College","福岡工科大学短期大学部","福冈县",1965,"eng"],
["西日本工业大学短期大学部","Nishinippon Institute of Technology Junior College","西日本工業大学短期大学部","福冈县",1965,"eng"],
["九州体育短期大学","Kyushu Sports Junior College","九州体育短期大学","福冈县",1965,"sports"],

// ===== 佐贺县 =====
["佐贺短期大学","Saga College","佐賀短期大学","佐贺县",1965,"child"],
["龙谷大学佐贺短期大学","Ryukoku University Saga Junior College","龍谷大学佐賀短期大学","佐贺县",1965,"buddha"],
["九州龙谷短期大学","Kyushu Ryukoku Junior College","九州龍谷短期大学","佐贺县",1965,"buddha"],

// ===== 长崎县 =====
["长崎短期大学","Nagasaki College","長崎短期大学","长崎县",1965,"child"],
["活水女子短期大学","Kwassui Women's Junior College","活水女子短期大学","长崎县",1950,"christ"],
["长崎纯心大学短期大学部","Nagasaki Junshin Catholic University Junior College","長崎純心大学短期大学部","长崎县",1965,"christ"],
["长崎国际大学短期大学部","Nagasaki International University Junior College","長崎国際大学短期大学部","长崎县",2000,"lang"],
["长崎综合科学大学短期大学部","Nagasaki Institute of Applied Science Junior College","長崎総合科学大学短期大学部","长崎县",1965,"eng"],

// ===== 熊本县 =====
["熊本学园大学短期大学部","Kumamoto Gakuen University Junior College","熊本学園大学短期大学部","熊本县",1965,"child"],
["九州路德学院大学短期大学部","Kyushu Lutheran College Junior College","九州ルーテル学院大学短期大学部","熊本县",1965,"christ"],
["尚絅大学短期大学部","Shokei University Junior College","尚絅大学短期大学部","熊本县",1965,"women"],
["熊本保健科学大学短期大学部","Kumamoto Health Science University Junior College","熊本保健科学大学短期大学部","熊本县",1995,"health"],
["东海大学短期大学部熊本","Tokai University Junior College Kumamoto","東海大学短期大学部熊本","熊本县",1975,"eng"],

// ===== 大分县 =====
["大分短期大学","Oita College","大分短期大学","大分县",1965,"child"],
["大分工科短期大学","Oita Institute of Technology Junior College","大分工科短期大学","大分县",1990,"eng"],
["别府大学短期大学部","Beppu University Junior College","別府大学短期大学部","大分县",1965,"child"],
["日本文理大学短期大学部","Nippon Bunri University Junior College","日本文理大学短期大学部","大分县",1975,"eng"],

// ===== 宫崎县 =====
["宫崎学园短期大学","Miyazaki Gakuen College","宮崎学園短期大学","宫崎县",1965,"child"],
["宫崎国际大学短期大学部","Miyazaki International College Junior College","宮崎国際大学短期大学部","宫崎县",1995,"lang"],
["宫崎产业经营大学短期大学部","Miyazaki Sangyo-keiei University Junior College","宮崎産業経営大学短期大学部","宫崎县",1990,"econ"],
["南九州大学短期大学部","Minamikyushu University Junior College","南九州大学短期大学部","宫崎县",1965,"agri"],

// ===== 鹿儿岛县 =====
["鹿儿岛纯心女子短期大学","Kagoshima Junshin Women's Junior College","鹿児島純心女子短期大学","鹿儿岛县",1965,"christ"],
["鹿儿岛短期大学","Kagoshima College","鹿児島短期大学","鹿儿岛县",1965,"child"],
["鹿儿岛国际大学短期大学部","International University of Kagoshima Junior College","鹿児島国際大学短期大学部","鹿儿岛县",1995,"lang"],
["第一工业大学短期大学部","Daiichi Institute of Technology Junior College","第一工業大学短期大学部","鹿儿岛县",1965,"eng"],
["志学馆大学短期大学部","Shigakukan University Junior College","志学館大学短期大学部","鹿儿岛县",1965,"sports"],

// ===== 冲绳县 =====
["冲绳短期大学","Okinawa College","沖縄短期大学","冲绳县",1965,"child"],
["冲绳大学短期大学部","Okinawa University Junior College","沖縄大学短期大学部","冲绳县",1965,"child"],
["冲绳国际大学短期大学部","Okinawa International University Junior College","沖縄国際大学短期大学部","冲绳县",1965,"lang"],
["冲绳基督教学院大学短期大学部","Okinawa Christian University Junior College","沖縄基督教学院大学短期大学部","冲绳县",1965,"christ"],
["名樱大学短期大学部","Meio University Junior College","名桜大学短期大学部","冲绳县",1994,"welfare"]
];

// 生成条目
function genLine(d){
  const [name, en, native, city, year, kind] = d;
  const tpl = TPL[kind] || TPL.general;
  const [motto, style] = [tpl[0], tpl[1]];
  const majors = tpl.slice(2);
  const [lat, lng] = PREF[city];
  // desc 根据kind
  const kindDesc = {
    medical:"医疗",nursing:"看护",welfare:"福祉",pharma:"药学",dental:"齿科",art:"艺术",
    music:"音乐",women:"女子",edu:"教育",eng:"工科",econ:"商科经济",law:"法务",
    lang:"外语",buddha:"佛教系",christ:"基督教系",child:"保育",sports:"体育",
    agri:"农业",info:"信息",health:"健康科学",general:"综合"
  };
  const kdesc = kindDesc[kind] || "综合";
  const cityShort = city.replace(/(道|县|府|都)$/,'');
  const desc = cityShort + kdesc + "短期大学。";
  return `  {c:"jp",name:"${name}",en:"${en}",native:"${native}",city:"${city}",year:${year},motto:"${motto}",style:"${style}",majors:${JSON.stringify(majors)},lat:${lat},lng:${lng},desc:"${desc}"},`;
}

// 去重过滤
const seen = new Set(existingNames);
const lines = [];
let dupCount = 0;
const skipped = [];
for(const d of D){
  const [name, en, native] = d;
  if(seen.has(name) || seen.has(en) || seen.has(native)){
    dupCount++;
    skipped.push(name);
    continue;
  }
  seen.add(name); seen.add(en); seen.add(native);
  lines.push(genLine(d));
}

console.log('数据总数:', D.length, '去重后:', lines.length, '重复跳过:', dupCount);
if(skipped.length) console.log('跳过:', skipped.join(', '));

// 写入临时文件
fs.writeFileSync('/workspace/jp_new_lines.txt', lines.join('\n'));
console.log('已写入 /workspace/jp_new_lines.txt');
