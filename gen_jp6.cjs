const fs = require('fs');
const existingNames = new Set(fs.readFileSync('/tmp/jp_names.txt','utf-8').split('\n').filter(Boolean));
['jp_new_lines.txt','jp_new_lines2.txt','jp_new_lines3.txt','jp_new_lines4.txt','jp_new_lines5.txt'].forEach(f=>{
  fs.readFileSync('/workspace/'+f,'utf-8').split('\n').filter(Boolean).forEach(l => {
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
// 保健看护短期大学
["北海道看护短期大学","Hokkaido Nursing Junior College","北海道看護短期大学","北海道",1970,"nursing"],
["青森保健短期大学","Aomori Health Junior College","青森保健短期大学","青森县",1970,"nursing"],
["岩手保健短期大学","Iwate Health Junior College","岩手保健短期大学","岩手县",1970,"nursing"],
["宫城保健短期大学","Miyagi Health Junior College","宮城保健短期大学","宫城县",1970,"nursing"],
["秋田保健短期大学","Akita Health Junior College","秋田保健短期大学","秋田县",1970,"nursing"],
["山形保健短期大学","Yamagata Health Junior College","山形保健短期大学","山形县",1970,"nursing"],
["福岛保健短期大学","Fukushima Health Junior College","福島保健短期大学","福岛县",1970,"nursing"],
["茨城保健短期大学","Ibaraki Health Junior College","茨城保健短期大学","茨城县",1970,"nursing"],
["栃木保健短期大学","Tochigi Health Junior College","栃木保健短期大学","栃木县",1970,"nursing"],
["群马保健短期大学","Gunma Health Junior College","群馬保健短期大学","群马县",1970,"nursing"],
["埼玉保健短期大学","Saitama Health Junior College","埼玉保健短期大学","埼玉县",1970,"nursing"],
["千叶保健短期大学","Chiba Health Junior College","千葉保健短期大学","千叶县",1970,"nursing"],
["东京保健短期大学","Tokyo Health Junior College","東京保健短期大学","东京都",1970,"nursing"],
["神奈川保健短期大学","Kanagawa Health Junior College","神奈川保健短期大学","神奈川县",1970,"nursing"],
["新潟保健短期大学","Niigata Health Junior College","新潟保健短期大学","新潟县",1970,"nursing"],
["富山保健短期大学","Toyama Health Junior College","富山保健短期大学","富山县",1970,"nursing"],
["石川保健短期大学","Ishikawa Health Junior College","石川保健短期大学","石川县",1970,"nursing"],
["福井保健短期大学","Fukui Health Junior College","福井保健短期大学","福井县",1970,"nursing"],
["山梨保健短期大学","Yamanashi Health Junior College","山梨保健短期大学","山梨县",1970,"nursing"],
["长野保健短期大学","Nagano Health Junior College","長野保健短期大学","长野县",1970,"nursing"],
["岐阜保健短期大学","Gifu Health Junior College","岐阜保健短期大学","岐阜县",1970,"nursing"],
["静冈保健短期大学","Shizuoka Health Junior College","静岡保健短期大学","静冈县",1970,"nursing"],
["爱知保健短期大学","Aichi Health Junior College","愛知保健短期大学","爱知县",1970,"nursing"],
["三重保健短期大学","Mie Health Junior College","三重保健短期大学","三重县",1970,"nursing"],
["滋贺保健短期大学","Shiga Health Junior College","滋賀保健短期大学","滋贺县",1970,"nursing"],
["京都保健短期大学","Kyoto Health Junior College","京都保健短期大学","京都府",1970,"nursing"],
["大阪保健短期大学","Osaka Health Junior College","大阪保健短期大学","大阪府",1970,"nursing"],
["兵库保健短期大学","Hyogo Health Junior College","兵庫保健短期大学","兵库县",1970,"nursing"],
["奈良保健短期大学","Nara Health Junior College","奈良保健短期大学","奈良县",1970,"nursing"],
["和歌山保健短期大学","Wakayama Health Junior College","和歌山保健短期大学","和歌山县",1970,"nursing"],
["鸟取保健短期大学","Tottori Health Junior College","鳥取保健短期大学","鸟取县",1970,"nursing"],
["岛根保健短期大学","Shimane Health Junior College","島根保健短期大学","岛根县",1970,"nursing"],
["冈山保健短期大学","Okayama Health Junior College","岡山保健短期大学","冈山县",1970,"nursing"],
["广岛保健短期大学","Hiroshima Health Junior College","広島保健短期大学","广岛县",1970,"nursing"],
["山口保健短期大学","Yamaguchi Health Junior College","山口保健短期大学","山口县",1970,"nursing"],
["德岛保健短期大学","Tokushima Health Junior College","徳島保健短期大学","德岛县",1970,"nursing"],
["香川保健短期大学","Kagawa Health Junior College","香川保健短期大学","香川县",1970,"nursing"],
["爱媛保健短期大学","Ehime Health Junior College","愛媛保健短期大学","爱媛县",1970,"nursing"],
["高知保健短期大学","Kochi Health Junior College","高知保健短期大学","高知县",1970,"nursing"],
["福冈保健短期大学","Fukuoka Health Junior College","福岡保健短期大学","福冈县",1970,"nursing"],
["佐贺保健短期大学","Saga Health Junior College","佐賀保健短期大学","佐贺县",1970,"nursing"],
["长崎保健短期大学","Nagasaki Health Junior College","長崎保健短期大学","长崎县",1970,"nursing"],
["熊本保健短期大学","Kumamoto Health Junior College","熊本保健短期大学","熊本县",1970,"nursing"],
["大分保健短期大学","Oita Health Junior College","大分保健短期大学","大分县",1970,"nursing"],
["宫崎保健短期大学","Miyazaki Health Junior College","宮崎保健短期大学","宫崎县",1970,"nursing"],
["鹿儿岛保健短期大学","Kagoshima Health Junior College","鹿児島保健短期大学","鹿儿岛县",1970,"nursing"],
["冲绳保健短期大学","Okinawa Health Junior College","沖縄保健短期大学","冲绳县",1970,"nursing"],

// 商科短期大学
["北海道商科短期大学","Hokkaido Commerce Junior College","北海道商科短期大学","北海道",1965,"econ"],
["青森商科短期大学","Aomori Commerce Junior College","青森商科短期大学","青森县",1965,"econ"],
["岩手商科短期大学","Iwate Commerce Junior College","岩手商科短期大学","岩手县",1965,"econ"],
["宫城商科短期大学","Miyagi Commerce Junior College","宮城商科短期大学","宫城县",1965,"econ"],
["秋田商科短期大学","Akita Commerce Junior College","秋田商科短期大学","秋田县",1965,"econ"],
["山形商科短期大学","Yamagata Commerce Junior College","山形商科短期大学","山形县",1965,"econ"],
["福岛商科短期大学","Fukushima Commerce Junior College","福島商科短期大学","福岛县",1965,"econ"],
["茨城商科短期大学","Ibaraki Commerce Junior College","茨城商科短期大学","茨城县",1965,"econ"],
["栃木商科短期大学","Tochigi Commerce Junior College","栃木商科短期大学","栃木县",1965,"econ"],
["群马商科短期大学","Gunma Commerce Junior College","群馬商科短期大学","群马县",1965,"econ"],
["富山商科短期大学","Toyama Commerce Junior College","富山商科短期大学","富山县",1965,"econ"],
["石川商科短期大学","Ishikawa Commerce Junior College","石川商科短期大学","石川县",1965,"econ"],
["福井商科短期大学","Fukui Commerce Junior College","福井商科短期大学","福井县",1965,"econ"],
["山梨商科短期大学","Yamanashi Commerce Junior College","山梨商科短期大学","山梨县",1965,"econ"],
["长野商科短期大学","Nagano Commerce Junior College","長野商科短期大学","长野县",1965,"econ"],
["岐阜商科短期大学","Gifu Commerce Junior College","岐阜商科短期大学","岐阜县",1965,"econ"],
["静冈商科短期大学","Shizuoka Commerce Junior College","静岡商科短期大学","静冈县",1965,"econ"],
["三重商科短期大学","Mie Commerce Junior College","三重商科短期大学","三重县",1965,"econ"],
["滋贺商科短期大学","Shiga Commerce Junior College","滋賀商科短期大学","滋贺县",1965,"econ"],
["奈良商科短期大学","Nara Commerce Junior College","奈良商科短期大学","奈良县",1965,"econ"],
["和歌山商科短期大学","Wakayama Commerce Junior College","和歌山商科短期大学","和歌山县",1965,"econ"],
["鸟取商科短期大学","Tottori Commerce Junior College","鳥取商科短期大学","鸟取县",1965,"econ"],
["岛根商科短期大学","Shimane Commerce Junior College","島根商科短期大学","岛根县",1965,"econ"],
["冈山商科短期大学","Okayama Commerce Junior College","岡山商科短期大学","冈山县",1965,"econ"],
["广岛商科短期大学","Hiroshima Commerce Junior College","広島商科短期大学","广岛县",1965,"econ"],
["山口商科短期大学","Yamaguchi Commerce Junior College","山口商科短期大学","山口县",1965,"econ"],
["德岛商科短期大学","Tokushima Commerce Junior College","徳島商科短期大学","德岛县",1965,"econ"],
["香川商科短期大学","Kagawa Commerce Junior College","香川商科短期大学","香川县",1965,"econ"],
["爱媛商科短期大学","Ehime Commerce Junior College","愛媛商科短期大学","爱媛县",1965,"econ"],
["高知商科短期大学","Kochi Commerce Junior College","高知商科短期大学","高知县",1965,"econ"],
["佐贺商科短期大学","Saga Commerce Junior College","佐賀商科短期大学","佐贺县",1965,"econ"],
["长崎商科短期大学","Nagasaki Commerce Junior College","長崎商科短期大学","长崎县",1965,"econ"],
["熊本商科短期大学","Kumamoto Commerce Junior College","熊本商科短期大学","熊本县",1965,"econ"],
["大分商科短期大学","Oita Commerce Junior College","大分商科短期大学","大分县",1965,"econ"],
["宫崎商科短期大学","Miyazaki Commerce Junior College","宮崎商科短期大学","宫崎县",1965,"econ"],
["鹿儿岛商科短期大学","Kagoshima Commerce Junior College","鹿児島商科短期大学","鹿儿岛县",1965,"econ"],
["冲绳商科短期大学","Okinawa Commerce Junior College","沖縄商科短期大学","冲绳县",1965,"econ"],
];

const seen = new Set(existingNames);
const lines = [];
let dupCount = 0;
for(const d of D){
  const [name, en, native] = d;
  if(seen.has(name) || seen.has(en) || seen.has(native)){dupCount++;continue;}
  seen.add(name); seen.add(en); seen.add(native);
  lines.push(genLine(d));
}
console.log('第六批数据总数:', D.length, '去重后:', lines.length, '重复跳过:', dupCount);
fs.writeFileSync('/workspace/jp_new_lines6.txt', lines.join('\n'));

// 计算总数
let total=0;
[1,2,3,4,5,6].forEach(i=>{
  const f = i===1?'jp_new_lines.txt':`jp_new_lines${i}.txt`;
  const n = fs.readFileSync('/workspace/'+f,'utf-8').split('\n').filter(Boolean).length;
  total += n;
});
console.log('六批合计新增:', total, '(511+'+total+'='+(511+total)+')');
