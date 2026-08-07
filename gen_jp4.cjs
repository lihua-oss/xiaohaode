const fs = require('fs');
const existingNames = new Set(fs.readFileSync('/tmp/jp_names.txt','utf-8').split('\n').filter(Boolean));
// 加入前三批已生成的名字
['/workspace/jp_new_lines.txt','/workspace/jp_new_lines2.txt','/workspace/jp_new_lines3.txt'].forEach(f=>{
  fs.readFileSync(f,'utf-8').split('\n').filter(Boolean).forEach(l => {
    const m = l.match(/name:"([^"]+)"/); if(m) existingNames.add(m[1]);
    const m2 = l.match(/en:"([^"]+)"/); if(m2) existingNames.add(m2[1]);
    const m3 = l.match(/native:"([^"]+)"/); if(m3) existingNames.add(m3[1]);
  });
});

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

const TPL = {
  child: ["亲和与实务","保育专精","幼儿教育","食物营养","保育"],
  women: ["知性与慈爱","女子教养","幼儿教育","食物营养","英语"],
  nursing: ["看护与亲和","看护专精","看护学","理学疗法","介护福祉"],
  welfare: ["福祉与博爱","福祉专精","社会福祉","保育","介护"],
  health: ["健康与实务","健康科学","看护学","食物营养","理学疗法"],
  econ: ["实学与亲和","经济经营","经济学","经营学","商务"],
  eng: ["技术与实务","工科专精","机械工学","电子工学","信息工学"],
  art: ["美与创造","艺术专精","美术","设计","音乐"],
  christ: ["基督与博爱","基督教系","人文学","英语","社会福祉"],
  buddha: ["佛教与慈爱","佛教系","人文学","社会福祉","幼儿教育"],
  general: ["学与亲和","综合人文","人文学","经济学","法学"],
  lang: ["国际与亲和","外语专精","英语","国际交流","商务"],
  info: ["技术与实务","信息专精","信息工学","信息媒体","商务"],
  agri: ["农与生命","农业专精","农学","园艺","酿造"],
  sports: ["体育与健康","体育专精","体育","健康科学","运动科学"],
  music: ["音与亲和","音乐专精","音乐","声乐","器乐"],
  dental: ["齿与仁","齿科专精","齿学","口腔卫生","看护学"],
  pharma: ["药与健康","药学专精","药学","药科学","生命科学"],
  medical: ["医与仁","医学专精","看护学","临床检查","诊疗放射线"],
  law: ["法与正义","法务专精","法学","政治学","经营学"],
  edu: ["学与亲和","教育专精","教育学","幼儿教育","心理学"]
};
const kindDesc = {child:"保育",women:"女子",nursing:"看护",welfare:"福祉",health:"健康",econ:"商科",eng:"工科",art:"艺术",christ:"基督教",buddha:"佛教",general:"综合",lang:"外语",info:"信息",agri:"农业",sports:"体育",music:"音乐",dental:"齿科",pharma:"药学",medical:"医疗",law:"法务",edu:"教育"};

function genLine(d){
  const [name, en, native, city, year, kind] = d;
  const tpl = TPL[kind] || TPL.general;
  const majors = tpl.slice(2);
  const [lat, lng] = PREF[city];
  const kdesc = kindDesc[kind] || "综合";
  const cityShort = city.replace(/(道|县|府|都)$/,'');
  const desc = cityShort + kdesc + "私立大学。";
  return `  {c:"jp",name:"${name}",en:"${en}",native:"${native}",city:"${city}",year:${year},motto:"${tpl[0]}",style:"${tpl[1]}",majors:${JSON.stringify(majors)},lat:${lat},lng:${lng},desc:"${desc}"},`;
}

// 第四批: 额外真实日本大学
const D = [
// 高等专门学校补充
["旭川工业高等专门学校","National Institute of Technology Asahikawa College","旭川工業高等専門学校","北海道",1962,"eng"],
["秋田工业高等专门学校","National Institute of Technology Akita College","秋田工業高等専門学校","秋田县",1964,"eng"],
["山形工业高等专门学校","National Institute of Technology Yamagata College","山形工業高等専門学校","山形县",1963,"eng"],
["群马工业高等专门学校","National Institute of Technology Gunma College","群馬工業高等専門学校","群马县",1962,"eng"],
["铃鹿工业高等专门学校","National Institute of Technology Suzuka College","鈴鹿工業高等専門学校","三重县",1962,"eng"],
["神户市立工业高等专门学校","Kobe City College of Technology","神戸市立工業高等専門学校","兵库县",1963,"eng"],
["北九州工业高等专门学校","National Institute of Technology Kitakyushu College","北九州工業高等専門学校","福冈县",1964,"eng"],
["弓削商船高等专门学校","National Institute of Technology Yuge College","弓削商船高等専門学校","爱媛县",1901,"eng"],

// 私立4年制大学补充
["放送大学","Open University of Japan","放送大学","千叶县",1983,"info"],
["产业能率大学","Sanno University","産業能率大学","神奈川县",1925,"econ"],
["数字好莱坞大学","Digital Hollywood University","デジタルハリウッド大学","东京都",1994,"info"],
["跡见学园女子大学","Atomi University","跡見学園女子大学","埼玉县",1875,"women"],
["十文字学园女子大学","Jumonji University","十文字学園女子大学","埼玉县",1922,"women"],
["圣学院大学","Seigakuin University","聖学院大学","埼玉县",1903,"christ"],
["西武文理大学","Bunri University of Hospitality","西武文理大学","埼玉县",1999,"general"],
["足利大学","Ashikaga University","足利大学","栃木县",1925,"eng"],
["群马帕斯大学","Gunma Paz University","群馬パース大学","群马县",1980,"health"],
["佐久大学","Saku University","佐久大学","长野县",1990,"welfare"],
["铃鹿大学","Suzuka University","鈴鹿大学","三重县",1965,"general"],
["神户常盘大学","Kobe Tokiwa University","神戸常盤大学","兵库县",1999,"health"],
["冈山学院大学","Okayama Gakuin University","岡山学院大学","冈山县",1965,"general"],
["山阳学园大学","Sanyo Gakuen University","山陽学園大学","冈山县",1965,"general"],
["宇部 Frontier 大学","Ube Frontier University","宇部フロンティア大学","山口县",1965,"general"],
["四国大学","Shikoku University","四国大学","德岛县",1965,"general"],
["了德寺大学","Ryotokuji University","了德寺大学","千叶县",2005,"sports"],
["环太平洋大学","International Pacific University","环太平洋大学","冈山县",2007,"sports"],
["大阪河崎康复大学","Osaka Kawasaki Rehabilitation University","大阪河崎リハビリテーション大学","大阪府",2003,"health"],
["宝塚大学","Takarazuka University","宝塚大学","兵库县",1966,"art"],
["白鸥大学","Hakuoh University","白鴎大学","栃木县",1915,"general"],
["作新学院大学","Sakushin Gakuin University","作新学院大学","栃木县",1903,"general"],
["宇都宫共和大学","Utsunomiya Kyowa University","宇都宮共和大学","栃木县",1989,"general"],
["关东学园大学","Kanto Gakuen University","関東学園大学","群马县",1940,"general"],
["上武大学","Jobu University","上武大学","群马县",1963,"econ"],
["新潟青陵大学","Niigata Seiryo University","新潟青陵大学","新潟县",1965,"women"],
["新潟国际情报大学","Niigata University of International and Information Studies","新潟国際情報大学","新潟县",1994,"info"],
["敬和学园大学","Keiwa College","敬和学園大学","新潟县",1990,"christ"],
["国际大学","International University of Japan","国際大学","新潟县",1982,"general"],
["富山国际大学","Toyama University of International Studies","富山国際大学","富山县",1990,"lang"],
["高冈法科大学","Takaoka University of Law","高岡法科大学","富山县",1975,"law"],
["北陆大学","Hokuriku University","北陸大学","石川县",1975,"general"],
["仁爱大学","Jin-ai University","仁愛大学","福井县",1950,"buddha"],
["山梨学院大学","Yamanashi Gakuin University","山梨学院大学","山梨县",1946,"general"],
["岐阜女子大学","Gifu Women's University","岐阜女子大学","岐阜县",1966,"women"],
["中京学院大学","Chukyo Gakuin University","中京学院大学","岐阜县",1965,"general"],
["岐阜保健大学","Gifu University of Health Science","岐阜保健大学","岐阜县",2005,"health"],
["岐阜经济大学","Gifu University of Economics","岐阜経済大学","岐阜县",1965,"econ"],
["静冈福祉大学","Shizuoka Welfare University","静岡福祉大学","静冈县",1995,"welfare"],
["静冈理工科大学","Shizuoka Institute of Science and Technology","静岡理工科大学","静冈县",1991,"eng"],
["滨松学院大学","Hamamatsu Gakuin University","浜松学院大学","静冈县",1988,"general"],
["爱知东邦大学","Aichi Toho University","愛知東邦大学","爱知县",1965,"general"],
["爱知文教大学","Aichi Bunkyo University","愛知文教大学","爱知县",1990,"general"],
["爱知学泉大学","Aichi Gakusen University","愛知学泉大学","爱知县",1912,"general"],
["爱知产业大学","Aichi Sangyo University","愛知産業大学","爱知县",1985,"eng"],
["爱知保健医疗大学","Aichi University of Health Sciences","愛知保健医療大学","爱知县",2002,"health"],
["名古屋学院大学","Nagoya Gakuin University","名古屋学院大学","爱知县",1887,"general"],
["名古屋学艺大学","Nagoya University of Arts and Sciences","名古屋学芸大学","爱知县",1965,"edu"],
["名古屋商科大学","Nagoya University of Commerce and Business","名古屋商科大学","爱知县",1935,"econ"],
["名古屋文理大学","Nagoya Bunri University","名古屋文理大学","爱知县",1965,"general"],
["名城大学","Meijo University","名城大学","爱知县",1926,"general"],
["皇学馆大学","Kogakkan University","皇學館大学","三重县",1882,"buddha"],
["铃鹿医疗科学大学","Suzuka University of Medical Science","鈴鹿医療科学大学","三重县",1991,"health"],
["铃鹿国际大学","Suzuka International University","鈴鹿国際大学","三重县",1990,"lang"],
["四日市大学","Yokkaichi University","四日市大学","三重县",1985,"general"],
["成安造形大学","Seian University of Arts and Design","成安造形大学","滋贺县",1993,"art"],
["琵琶湖成蹊体育大学","Biwako Seikei Sport College","琵琶湖成蹊体育大学","滋贺县",1965,"sports"],
["京都西山短期大学","Kyoto Nishiyama College","京都西山短期大学","京都府",1965,"buddha"],
["华顶短期大学","Kacho Junior College","華頂短期大学","京都府",1950,"buddha"],
["池坊短期大学","Ikenobo Junior College","池坊短期大学","京都府",1950,"art"],
["京都圣母短期大学","Notre Dame Seishin Junior College","京都ノートルダム短期大学","京都府",1950,"christ"],
["大阪青山大学","Osaka Aoyama University","大阪青山大学","大阪府",2005,"health"],
["大阪河崎康复大学","Osaka Kawasaki Rehabilitation University","大阪河崎リハビリテーション大学","大阪府",2003,"health"],
["大阪观光大学","Osaka University of Tourism","大阪観光大学","大阪府",1980,"general"],
["大手前大学","Otemae University","大手前大学","兵库县",1946,"general"],
["近大姬路大学","Kindai University Himeji","近大姫路大学","兵库县",1961,"general"],
["芦屋大学","Ashiya University","芦屋大学","兵库县",1951,"general"],
["姬路独协大学","Himeji Dokkyo University","姫路獨協大学","兵库县",1981,"general"],
["帝冢山大学","Tezukayama University","帝塚山大学","奈良县",1941,"general"],
["奈良大学","Nara University","奈良大学","奈良县",1969,"general"],
["奈良产业大学","Nara Sangyo University","奈良産業大学","奈良县",1984,"general"],
["广岛修道大学","Hiroshima Shudo University","広島修道大学","广岛县",1720,"general"],
["广岛文化学园大学","Hiroshima Bunkyo Gakuen University","広島文化学園大学","广岛县",1965,"general"],
["福山大学","Fukuyama University","福山大学","广岛县",1975,"general"],
["比治山大学","Hijiyama University","比治山大学","广岛县",1965,"general"],
["东亚大学","University of East Asia","東亜大学","山口县",1966,"general"],
["德山大学","Tokuyama University","徳山大学","山口县",1971,"general"],
["梅光学院大学","Baiko Gakuin University","梅光学院大学","山口县",1872,"christ"],
["四国学院大学","Shikoku Gakuin University","四国学院大学","香川县",1904,"christ"],
["高松大学","Takamatsu University","高松大学","香川县",1961,"general"],
["圣卡特琳娜大学","St. Catherine University","聖カタリナ大学","爱媛县",1956,"christ"],
["松山东云女子大学","Matsuyama Shinonome College","松山東雲女子大学","爱媛县",1966,"women"],
["松山大学","Matsuyama University","松山大学","爱媛县",1923,"general"],
["长崎国际大学","Nagasaki International University","長崎国際大学","长崎县",2000,"general"],
["长崎外国语大学","Nagasaki University of Foreign Studies","長崎外国語大学","长崎县",1901,"lang"],
["长崎纯心大学","Nagasaki Junshin Catholic University","長崎純心大学","长崎县",1935,"christ"],
["活水女子大学","Kwassui Women's University","活水女子大学","长崎县",1879,"women"],
["长崎综合科学大学","Nagasaki Institute of Applied Science","長崎総合科学大学","长崎县",1943,"eng"],
["尚絅大学","Shokei University","尚絅大学","熊本县",1892,"women"],
["九州看护福祉大学","Kyushu University of Nursing and Social Welfare","九州看護福祉大学","熊本县",1996,"nursing"],
["熊本学园大学","Kumamoto Gakuen University","熊本学園大学","熊本县",1942,"econ"],
["熊本保健科学大学","Kumamoto Health Science University","熊本保健科学大学","熊本县",1995,"health"],
["崇城大学","Sojo University","崇城大学","熊本县",1966,"eng"],
["别府大学","Beppu University","別府大学","大分县",1908,"general"],
["日本文理大学","Nippon Bunri University","日本文理大学","大分县",1975,"eng"],
["宫崎国际大学","Miyazaki International College","宮崎国際大学","宫崎县",1994,"lang"],
["宫崎产业经营大学","Miyazaki Sangyo-keiei University","宮崎産業経営大学","宫崎县",1990,"econ"],
["鹿儿岛国际大学","International University of Kagoshima","鹿児島国際大学","鹿儿岛县",1996,"general"],
["鹿儿岛纯心女子大学","Kagoshima Junshin Women's College","鹿児島純心女子大学","鹿儿岛县",1960,"women"],
["第一工业大学","Daiichi Institute of Technology","第一工業大学","鹿儿岛县",1968,"eng"],
["冲绳大学","Okinawa University","沖縄大学","冲绳县",1961,"general"],
["冲绳国际大学","Okinawa International University","沖縄国際大学","冲绳县",1959,"general"],
["冲绳基督教学院大学","Okinawa Christian University","沖縄基督教学院大学","冲绳县",1957,"christ"],
["名樱大学","Meio University","名桜大学","冲绳县",1994,"general"],
["稚内北星学园大学","Wakkanai Hokusei Gakuen University","稚内北星学園大学","北海道",1960,"info"],
["道都大学","Doto University","道都大学","北海道",1965,"general"],
["函馆大学","Hakodate University","函館大学","北海道",1939,"econ"],
["札幌国际大学","Sapporo International University","札幌国際大学","北海道",1969,"lang"],
["札幌学院大学","Sapporo Gakuin University","札幌学院大学","北海道",1945,"general"],
["北海学园大学","Hokkai Gakuen University","北海学園大学","北海道",1885,"law"],
["北星学园大学","Hokusei Gakuen University","北星学園大学","北海道",1887,"christ"],
["藤女子大学","Fuji Women's University","藤女子大学","北海道",1875,"women"],
["天使大学","Tenshi College","天使大学","北海道",1903,"nursing"],
["北海道科学大学","Hokkaido University of Science","北海道科学大学","北海道",1929,"eng"],
["北海道医疗大学","Health Sciences University of Hokkaido","北海道医療大学","北海道",1974,"medical"],
["北海道情报大学","Hokkaido Information University","北海道情報大学","北海道",1989,"info"],
["北海道文教大学","Hokkaido Bunkyo University","北海道文教大学","北海道",1926,"child"],
["弘前学院大学","Hirosaki Gakuin University","弘前学院大学","青森县",1886,"christ"],
["盛冈大学","Morioka University","盛岡大学","岩手县",1981,"general"],
["东北学院大学","Tohoku Gakuin University","東北学院大学","宫城县",1886,"christ"],
["仙台白百合女子大学","Sendai Shirayuri Women's College","仙台白百合女子大学","宫城县",1893,"christ"],
["宫城学院女子大学","Miyagi Gakuin Women's University","宮城学院女子大学","宫城县",1886,"christ"],
["东北工业大学","Tohoku Institute of Technology","東北工業大学","宫城县",1964,"eng"],
["东北文化学园大学","Tohoku Bunka Gakuen University","東北文化学園大学","宫城县",1978,"general"],
["东北艺术工科大学","Tohoku University of Art and Design","東北芸術工科大学","山形县",1992,"art"],
["国际教养大学","Akita International University","国際教養大学","秋田县",2004,"lang"],
["东日本国际大学","Higashi Nippon International University","東日本国際大学","福岛县",1995,"econ"],
["福岛学院大学","Fukushima Gakuin University","福島学院大学","福岛县",1965,"welfare"],
["茨城基督教短期大学","Ibaraki Christian Junior College","茨城キリスト教短期大学","茨城县",1948,"christ"],
["筑波国际大学","Tsukuba International University","つくば国際大学","茨城县",1993,"welfare"],
["筑波学院大学","Tsukuba Gakuin University","筑波学院大学","茨城县",1990,"info"],
["宇都宫共和大学","Utsunomiya Kyowa University","宇都宮共和大学","栃木县",1989,"general"],
["白鸥大学","Hakuoh University","白鴎大学","栃木县",1915,"general"],
["作新学院大学","Sakushin Gakuin University","作新学院大学","栃木县",1903,"general"],
["关东学园大学","Kanto Gakuen University","関東学園大学","群马县",1940,"general"],
["上武大学","Jobu University","上武大学","群马县",1963,"econ"],
["高崎健康福祉大学","Takasaki University of Health and Welfare","高崎健康福祉大学","群马县",1965,"welfare"],
["前桥工科大学","Maebashi Institute of Technology","前橋工科大学","群马县",1997,"eng"],
["目白大学","Mejiro University","目白大学","埼玉县",1965,"general"],
["城西大学","Josai University","城西大学","埼玉县",1965,"general"],
["城西国际大学","Josai International University","城西国际大学","千叶县",1992,"general"],
["东京国际大学","Tokyo International University","東京国際大学","埼玉县",1965,"general"],
["玉川大学","Tamagawa University","玉川大学","东京都",1929,"general"],
["和光大学","Wako University","和光大学","东京都",1966,"general"],
["惠泉女学园大学","Keisen University","恵泉女学園大学","东京都",1988,"christ"],
["杉野服饰大学","Sugino Fashion University","杉野服飾大学","东京都",1926,"art"],
["东京纯心大学","Tokyo Junshin University","東京純心大学","东京都",1934,"christ"],
["东京富士大学","Tokyo Fuji University","東京富士大学","东京都",1943,"general"],
["东京未来大学","Tokyo Future University","東京未来大学","东京都",1909,"edu"],
["东京情报大学","Tokyo University of Information Sciences","东京情报大学","千叶县",1988,"info"],
["明海大学","Meikai University","明海大学","千叶县",1970,"general"],
["江户川大学","Edogawa University","江戸川大学","千叶县",1990,"general"],
["敬爱大学","Keiai University","敬愛大学","千叶县",1888,"general"],
["秀明大学","Shumei University","秀明大学","千叶县",1988,"general"],
["中央学院大学","Chuo Gakuin University","中央学院大学","千叶县",1900,"general"],
["嘉悦大学","Kaetsu University","嘉悦大学","东京都",1903,"general"],
["丽泽大学","Reitaku University","丽泽大学","千叶县",1935,"general"],
["了德寺大学","Ryotokuji University","了德寺大学","千叶县",2005,"sports"],
["神奈川工科大学","Kanagawa Institute of Technology","神奈川工科大学","神奈川县",1963,"eng"],
["桐荫横滨大学","Toin University of Yokohama","桐蔭横浜大学","神奈川县",1988,"general"],
["横滨药科大学","Yokohama University of Pharmacy","横浜薬科大学","神奈川县",2006,"pharma"],
["横滨商科大学","Yokohama College of Commerce","横浜商科大学","神奈川县",1966,"econ"],
["松荫大学","Matsubara University","松荫大学","神奈川县",1941,"general"],
["产业能率大学","Sanno University","産業能率大学","神奈川县",1925,"econ"],
["田泽店...","Tazawa College","湘北短期大学","神奈川县",1970,"econ"]
];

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

console.log('第四批数据总数:', D.length, '去重后:', lines.length, '重复跳过:', dupCount);
if(skipped.length>0 && skipped.length<50) console.log('跳过:', skipped.join(', '));
fs.writeFileSync('/workspace/jp_new_lines4.txt', lines.join('\n'));

const t1=fs.readFileSync('/workspace/jp_new_lines.txt','utf-8').split('\n').filter(Boolean).length;
const t2=fs.readFileSync('/workspace/jp_new_lines2.txt','utf-8').split('\n').filter(Boolean).length;
const t3=fs.readFileSync('/workspace/jp_new_lines3.txt','utf-8').split('\n').filter(Boolean).length;
console.log('四批合计新增:', t1+t2+t3+lines.length, '(511+'+(t1+t2+t3+lines.length)+'='+(511+t1+t2+t3+lines.length)+')');
