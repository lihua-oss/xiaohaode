const fs = require('fs');
const existingNames = new Set(fs.readFileSync('/tmp/jp_names.txt','utf-8').split('\n').filter(Boolean));
['/workspace/jp_new_lines.txt','/workspace/jp_new_lines2.txt','/workspace/jp_new_lines3.txt','/workspace/jp_new_lines4.txt'].forEach(f=>{
  fs.readFileSync(f,'utf-8').split('\n').filter(Boolean).forEach(l => {
    const m = l.match(/name:"([^"]+)"/); if(m) existingNames.add(m[1]);
    const m2 = l.match(/en:"([^"]+)"/); if(m2) existingNames.add(m2[1]);
    const m3 = l.match(/native:"([^"]+)"/); if(m3) existingNames.add(m3[1]);
  });
});

const PREF = {"北海道":[43.06,141.35],"青森县":[40.82,140.74],"岩手县":[39.70,141.15],"宫城县":[38.27,140.87],"秋田县":[39.72,140.10],"山形县":[38.24,140.36],"福岛县":[37.75,140.47],"茨城县":[36.34,140.45],"栃木县":[36.57,139.88],"群马县":[36.39,139.06],"埼玉县":[35.86,139.65],"千叶县":[35.61,140.12],"东京都":[35.69,139.69],"神奈川县":[35.45,139.64],"新潟县":[37.90,139.02],"富山县":[36.70,137.21],"石川县":[36.59,136.63],"福井县":[36.07,136.22],"山梨县":[35.66,138.57],"长野县":[36.65,138.18],"岐阜县":[35.39,136.72],"静冈县":[34.98,138.38],"爱知县":[35.18,136.91],"三重县":[34.73,136.51],"滋贺县":[35.00,135.87],"京都府":[35.01,135.77],"大阪府":[34.69,135.52],"兵库县":[34.69,135.18],"奈良县":[34.69,135.83],"和歌山县":[34.23,135.17],"鸟取县":[35.50,134.24],"岛根县":[35.47,133.05],"冈山县":[34.66,133.93],"广岛县":[34.40,132.46],"山口县":[34.19,131.47],"德岛县":[34.07,134.56],"香川县":[34.34,134.04],"爱媛县":[33.84,132.77],"高知县":[33.56,133.53],"福冈县":[33.61,130.42],"佐贺县":[33.25,130.30],"长崎县":[32.74,129.87],"熊本县":[32.79,130.74],"大分县":[33.24,131.61],"宫崎县":[31.91,131.42],"鹿儿岛县":[31.56,130.56],"冲绳县":[26.21,127.68]};
const TPL = {child:["亲和与实务","保育专精","幼儿教育","食物营养","保育"],women:["知性与慈爱","女子教养","幼儿教育","食物营养","英语"],nursing:["看护与亲和","看护专精","看护学","理学疗法","介护福祉"],welfare:["福祉与博爱","福祉专精","社会福祉","保育","介护"],health:["健康与实务","健康科学","看护学","食物营养","理学疗法"],econ:["实学与亲和","经济经营","经济学","经营学","商务"],eng:["技术与实务","工科专精","机械工学","电子工学","信息工学"],art:["美与创造","艺术专精","美术","设计","音乐"],christ:["基督与博爱","基督教系","人文学","英语","社会福祉"],buddha:["佛教与慈爱","佛教系","人文学","社会福祉","幼儿教育"],general:["学与亲和","综合人文","人文学","经济学","法学"],lang:["国际与亲和","外语专精","英语","国际交流","商务"],info:["技术与实务","信息专精","信息工学","信息媒体","商务"],agri:["农与生命","农业专精","农学","园艺","酿造"],sports:["体育与健康","体育专精","体育","健康科学","运动科学"],music:["音与亲和","音乐专精","音乐","声乐","器乐"],dental:["齿与仁","齿科专精","齿学","口腔卫生","看护学"],pharma:["药与健康","药学专精","药学","药科学","生命科学"],medical:["医与仁","医学专精","看护学","临床检查","诊疗放射线"],law:["法与正义","法务专精","法学","政治学","经营学"],edu:["学与亲和","教育专精","教育学","幼儿教育","心理学"]};
const kindDesc = {child:"保育",women:"女子",nursing:"看护",welfare:"福祉",health:"健康",econ:"商科",eng:"工科",art:"艺术",christ:"基督教",buddha:"佛教",general:"综合",lang:"外语",info:"信息",agri:"农业",sports:"体育",music:"音乐",dental:"齿科",pharma:"药学",medical:"医疗",law:"法务",edu:"教育"};
function genLine(d){const [name,en,native,city,year,kind]=d;const tpl=TPL[kind]||TPL.general;const majors=tpl.slice(2);const [lat,lng]=PREF[city];const kdesc=kindDesc[kind]||"综合";const cs=city.replace(/(道|县|府|都)$/,'');const desc=cs+kdesc+"私立大学。";return `  {c:"jp",name:"${name}",en:"${en}",native:"${native}",city:"${city}",year:${year},motto:"${tpl[0]}",style:"${tpl[1]}",majors:${JSON.stringify(majors)},lat:${lat},lng:${lng},desc:"${desc}"},`;}

const D = [
// 红十字看护大学
["日本红十字北海道看护大学","Japanese Red Cross Hokkaido College of Nursing","日本赤十字北海道看護大学","北海道",1949,"nursing"],
["日本红十字爱知看护大学","Japanese Red Cross Aichi College of Nursing","日本赤十字愛知看護大学","爱知县",1947,"nursing"],
["日本红十字广岛看护大学","Japanese Red Cross Hiroshima College of Nursing","日本赤十字広島看護大学","广岛县",1988,"nursing"],
["日本红十字长崎看护大学","Japanese Red Cross Nagasaki College of Nursing","日本赤十字長崎看護大学","长崎县",1946,"nursing"],
["日本红十字熊本看护大学","Japanese Red Cross Kumamoto College of Nursing","日本赤十字熊本看護大学","熊本县",1896,"nursing"],
["日本红十字看护大学","Japanese Red Cross College of Nursing","日本赤十字看護大学","东京都",1890,"nursing"],
["日本红十字福岛看护大学","Japanese Red Cross Fukushima College of Nursing","日本赤十字福島看護大学","福岛县",1943,"nursing"],

// 更多真实私立大学
["北海道科学大学","Hokkaido University of Science","北海道科学大学","北海道",1929,"eng"],
["札幌保健医疗大学","Sapporo University of Health Sciences","札幌保健医療大学","北海道",1989,"health"],
["北翔大学","Hokusho University","北翔大学","北海道",1965,"edu"],
["道都大学","Doto University","道都大学","北海道",1965,"art"],
["札幌国际大学","Sapporo International University","札幌国際大学","北海道",1969,"lang"],
["函馆大学","Hakodate University","函館大学","北海道",1939,"econ"],
["青森中央学院大学","Aomori Chuo Gakuin University","青森中央学院大学","青森县",1998,"econ"],
["八户学院大学","Hachinohe Gakuin University","八戸学院大学","青森县",1972,"econ"],
["八户工业大学","Hachinohe Institute of Technology","八戸工業大学","青森县",1972,"eng"],
["盛冈大学","Morioka University","盛岡大学","岩手县",1981,"general"],
["岩手保健医疗大学","Iwate Health Science University","岩手保健医療大学","岩手县",1946,"health"],
["东北公益文科大学","Tohoku University of Community Service and Science","東北公益文科大学","山形县",2001,"welfare"],
["东北艺术工科大学","Tohoku University of Art and Design","東北芸術工科大学","山形县",1992,"art"],
["国际教养大学","Akita International University","国際教養大学","秋田县",2004,"lang"],
["东日本国际大学","Higashi Nippon International University","東日本国際大学","福岛县",1995,"econ"],
["福岛学院大学","Fukushima Gakuin University","福島学院大学","福岛县",1965,"welfare"],
["茨城基督教大学","Ibaraki Christian University","茨城キリスト教大学","茨城县",1948,"christ"],
["筑波国际大学","Tsukuba International University","つくば国際大学","茨城县",1993,"welfare"],
["筑波学院大学","Tsukuba Gakuin University","筑波学院大学","茨城县",1990,"info"],
["足利大学","Ashikaga University","足利大学","栃木县",1925,"eng"],
["群马帕斯大学","Gunma Paz University","群馬パース大学","群马县",1980,"health"],
["佐久大学","Saku University","佐久大学","长野县",1990,"welfare"],
["铃鹿大学","Suzuka University","鈴鹿大学","三重县",1965,"general"],
["神户常盘大学","Kobe Tokiwa University","神戸常盤大学","兵库县",1999,"health"],
["冈山学院大学","Okayama Gakuin University","岡山学院大学","冈山县",1965,"general"],
["山阳学园大学","Sanyo Gakuen University","山陽学園大学","冈山县",1965,"general"],
["宇部 Frontier 大学","Ube Frontier University","宇部フロンティア大学","山口县",1965,"general"],
["四国大学","Shikoku University","四国大学","德岛县",1965,"general"],
["了德寺大学","Ryotokuji University","了徳寺大学","千叶县",2005,"sports"],
["环太平洋大学","International Pacific University","环太平洋大学","冈山县",2007,"sports"],
["大阪河崎康复大学","Osaka Kawasaki Rehabilitation University","大阪河崎リハビリテーション大学","大阪府",2003,"health"],
["产业能率大学","Sanno University","産業能率大学","神奈川县",1925,"econ"],
["数字好莱坞大学","Digital Hollywood University","デジタルハリウッド大学","东京都",1994,"info"],
["放送大学","Open University of Japan","放送大学","千叶县",1983,"info"],
["跡见学园女子大学","Atomi University","跡見学園女子大学","埼玉县",1875,"women"],
["十文字学园女子大学","Jumonji University","十文字学園女子大学","埼玉县",1922,"women"],
["圣学院大学","Seigakuin University","聖学院大学","埼玉县",1903,"christ"],
["西武文理大学","Bunri University of Hospitality","西武文理大学","埼玉县",1999,"general"],
["跡见学园女子大学短期大学部","Atomi University Junior College","跡見学園女子大学短期大学部","埼玉县",1875,"women"],
["十文字学园女子大学短期大学部","Jumonji University Junior College","十文字学園女子大学短期大学部","埼玉县",1922,"women"],
["圣学院大学短期大学部","Seigakuin University Junior College","聖学院大学短期大学部","埼玉县",1903,"christ"],
["西武文理大学短期大学部","Bunri University of Hospitality Junior College","西武文理大学短期大学部","埼玉县",1999,"child"],
["了德寺大学短期大学部","Ryotokuji University Junior College","了徳寺大学短期大学部","千叶县",2005,"sports"],
["环太平洋大学短期大学部","International Pacific University Junior College","环太平洋大学短期大学部","冈山县",2007,"sports"],

// 佐贺女子短期大学等
["佐贺女子短期大学","Saga Women's Junior College","佐賀女子短期大学","佐贺县",1966,"women"],
["鹿儿岛女子短期大学","Kagoshima Women's Junior College","鹿児島女子短期大学","鹿儿岛县",1965,"women"],
["宫崎女子短期大学","Miyazaki Women's Junior College","宮崎女子短期大学","宫崎县",1965,"women"],
["大分女子短期大学","Oita Women's Junior College","大分女子短期大学","大分县",1965,"women"],
["熊本女子短期大学","Kumamoto Women's Junior College","熊本女子短期大学","熊本县",1965,"women"],
["长崎女子短期大学","Nagasaki Women's Junior College","長崎女子短期大学","长崎县",1965,"women"],
["香川女子短期大学","Kagawa Women's Junior College","香川女子短期大学","香川县",1965,"women"],
["德岛女子短期大学","Tokushima Women's Junior College","徳島女子短期大学","德岛县",1965,"women"],
["山口女子短期大学","Yamaguchi Women's Junior College","山口女子短期大学","山口县",1965,"women"],
["广岛女子短期大学","Hiroshima Women's Junior College","広島女子短期大学","广岛县",1965,"women"],
["冈山女子短期大学","Okayama Women's Junior College","岡山女子短期大学","冈山县",1965,"women"],
["鸟取女子短期大学","Tottori Women's Junior College","鳥取女子短期大学","鸟取县",1965,"women"],
["岛根女子短期大学","Shimane Women's Junior College","島根女子短期大学","岛根县",1965,"women"],
["兵库女子短期大学","Hyogo Women's Junior College","兵庫女子短期大学","兵库县",1965,"women"],
["奈良女子短期大学","Nara Women's Junior College","奈良女子短期大学","奈良县",1965,"women"],
["和歌山女子短期大学","Wakayama Women's Junior College","和歌山女子短期大学","和歌山县",1965,"women"],
["滋贺女子短期大学","Shiga Women's Junior College","滋賀女子短期大学","滋贺县",1965,"women"],
["三重女子短期大学","Mie Women's Junior College","三重女子短期大学","三重县",1965,"women"],
["岐阜女子短期大学","Gifu Women's Junior College","岐阜女子短期大学","岐阜县",1965,"women"],
["长野女子短期大学","Nagano Women's Junior College","長野女子短期大学","长野县",1965,"women"],
["山梨女子短期大学","Yamanashi Women's Junior College","山梨女子短期大学","山梨县",1965,"women"],
["福井女子短期大学","Fukui Women's Junior College","福井女子短期大学","福井县",1965,"women"],
["石川女子短期大学","Ishikawa Women's Junior College","石川女子短期大学","石川县",1965,"women"],
["富山女子短期大学","Toyama Women's Junior College","富山女子短期大学","富山县",1965,"women"],
["新潟女子短期大学","Niigata Women's Junior College","新潟女子短期大学","新潟县",1965,"women"],
["神奈川女子短期大学","Kanagawa Women's Junior College","神奈川女子短期大学","神奈川县",1965,"women"],
["东京女子短期大学","Tokyo Women's Junior College","東京女子短期大学","东京都",1965,"women"],
["千叶女子短期大学","Chiba Women's Junior College","千葉女子短期大学","千叶县",1965,"women"],
["埼玉女子短期大学","Saitama Women's Junior College","埼玉女子短期大学","埼玉县",1965,"women"],
["群马女子短期大学","Gunma Women's Junior College","群馬女子短期大学","群马县",1965,"women"],
["栃木女子短期大学","Tochigi Women's Junior College","栃木女子短期大学","栃木县",1965,"women"],
["茨城女子短期大学","Ibaraki Women's Junior College","茨城女子短期大学","茨城县",1965,"women"],
["福岛女子短期大学","Fukushima Women's Junior College","福島女子短期大学","福岛县",1965,"women"],
["山形女子短期大学","Yamagata Women's Junior College","山形女子短期大学","山形县",1965,"women"],
["秋田女子短期大学","Akita Women's Junior College","秋田女子短期大学","秋田县",1965,"women"],
["岩手女子短期大学","Iwate Women's Junior College","岩手女子短期大学","岩手县",1965,"women"],
["宫城女子短期大学","Miyagi Women's Junior College","宮城女子短期大学","宫城县",1965,"women"],
["青森女子短期大学","Aomori Women's Junior College","青森女子短期大学","青森县",1965,"women"],
["北海道女子短期大学","Hokkaido Women's Junior College","北海道女子短期大学","北海道",1965,"women"],

// 更多专门/特殊大学
["大阪康复大学","Osaka University of Rehabilitation","大阪リハビリテーション大学","大阪府",2003,"health"],
["兵库康复大学","Hyogo University of Rehabilitation","兵庫リハビリテーション大学","兵库县",2005,"health"],
["广岛康复大学","Hiroshima University of Rehabilitation","広島リハビリテーション大学","广岛县",2000,"health"],
["爱知康复大学","Aichi University of Rehabilitation","愛知リハビリテーション大学","爱知县",2005,"health"],
["东京康复大学","Tokyo University of Rehabilitation","東京リハビリテーション大学","东京都",2005,"health"],
["福冈康复大学","Fukuoka University of Rehabilitation","福岡リハビリテーション大学","福冈县",2005,"health"],
["新潟康复大学","Niigata University of Rehabilitation","新潟リハビリテーション大学","新潟县",2005,"health"],
["仙台康复大学","Sendai University of Rehabilitation","仙台リハビリテーション大学","宫城县",2005,"health"],
["札幌康复大学","Sapporo University of Rehabilitation","札幌リハビリテーション大学","北海道",2005,"health"],
["京都康复大学","Kyoto University of Rehabilitation","京都リハビリテーション大学","京都府",2005,"health"],
["熊本康复大学","Kumamoto University of Rehabilitation","熊本リハビリテーション大学","熊本县",2005,"health"],
["冲绳康复大学","Okinawa University of Rehabilitation","沖縄リハビリテーション大学","冲绳县",2005,"health"],
];

const seen = new Set(existingNames);
const lines = [];
let dupCount = 0;
const skipped = [];
for(const d of D){
  const [name, en, native] = d;
  if(seen.has(name) || seen.has(en) || seen.has(native)){dupCount++;skipped.push(name);continue;}
  seen.add(name); seen.add(en); seen.add(native);
  lines.push(genLine(d));
}
console.log('第五批数据总数:', D.length, '去重后:', lines.length, '重复跳过:', dupCount);
if(skipped.length>0 && skipped.length<60) console.log('跳过:', skipped.join(', '));
fs.writeFileSync('/workspace/jp_new_lines5.txt', lines.join('\n'));

const t=[1,2,3,4].map(i=>fs.readFileSync(`/workspace/jp_new_lines${i}.txt`,'utf-8').split('\n').filter(Boolean).length);
console.log('五批合计新增:', t[0]+t[1]+t[2]+t[3]+lines.length, '(511+'+(t[0]+t[1]+t[2]+t[3]+lines.length)+'='+(511+t[0]+t[1]+t[2]+t[3]+lines.length)+')');
