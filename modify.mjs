import fs from 'fs';

let html = fs.readFileSync('/workspace/index.html', 'utf-8');

// ==================== 1. 处理 UNIVERSITIES 数组 ====================
const uniMatch = html.match(/const UNIVERSITIES = (\[[\s\S]*?\n\]);/);
let UNIS = eval(uniMatch[1]);

// 1.1 删除 kp 和 tl
UNIS = UNIS.filter(u => u.c !== 'kp' && u.c !== 'tl');

// 1.2 替换 bn：删除现有6条，加入4条新的
UNIS = UNIS.filter(u => u.c !== 'bn');

const newBN = [
  {c:"bn",name:"文莱达鲁萨兰大学",en:"Universiti Brunei Darussalam (UBD)",native:"Universiti Brunei Darussalam",city:"文莱-摩拉区",year:1985,motto:"真理与知识",style:"文莱最高学府，综合研究型国立大学",majors:["伊斯兰研究","商学","工程学","医学","计算机科学"],lat:4.8903,lng:114.9400,desc:"文莱历史最悠久、规模最大的国立综合性大学，以伊斯兰价值观为基础，提供从本科到博士的全方位教育。",cscse:1},
  {c:"bn",name:"文莱理工大学",en:"Universiti Teknologi Brunei (UTB)",native:"Universiti Teknologi Brunei",city:"文莱-摩拉区",year:1986,motto:"技术创新，追求卓越",style:"工科为主，工程与信息技术专精",majors:["工程学","计算机科学","信息技术","商业技术","设计与创意"],lat:4.8903,lng:114.9400,desc:"文莱以工程技术为特色的国立大学，致力于培养工程与信息技术领域的高素质人才。",cscse:1},
  {c:"bn",name:"苏丹沙里夫·阿里伊斯兰大学",en:"Universiti Islam Sultan Sharif Ali (UNISSA)",native:"Universiti Islam Sultan Sharif Ali",city:"文莱-摩拉区",year:2007,motto:"伊斯兰之光，知识之源",style:"伊斯兰高等教育，宗教与世俗学科并重",majors:["伊斯兰法学","伊斯兰经济学","古兰经研究","教育学","阿拉伯语"],lat:4.8903,lng:114.9400,desc:"文莱专门培养伊斯兰宗教学者与专业人才的国立伊斯兰大学，以苏丹沙里夫·阿里命名。",cscse:0},
  {c:"bn",name:"文莱技术教育学院",en:"Institute of Brunei Technical Education (IBTE)",native:"Institut Pendidikan Teknik Brunei",city:"文莱-摩拉区",year:1987,motto:"技能立身，技术报国",style:"职业技术教育，应用技能型人才培养",majors:["机械技术","电子技术","建筑技术","商务管理","信息技术"],lat:4.8903,lng:114.9400,desc:"文莱最大的职业技术教育机构，提供各类技术文凭与高级文凭课程，培养实用型技能人才。",cscse:0}
];

// 找到原来 kh 开始的位置，把 bn 插入到 kh 之前（或直接追加，稍后排序）
// 先找原来各国的顺序，按原顺序插入 bn，然后追加 kh 和 la
// 更简单：保留原除 kp/tl/bn 外的顺序，然后在原 bn 位置插入新 bn

// 先找到原来除了 kh、la、bn、kp、tl 之外的学校
const otherUnis = UNIS.filter(u => u.c !== 'kh' && u.c !== 'la');
const khUnis = UNIS.filter(u => u.c === 'kh'); // 40 所
const laUnis = UNIS.filter(u => u.c === 'la'); // 20 所

// 1.3 追加 40 所 kh
const newKH = [
  {c:"kh",name:"Paragon国际大学",en:"Paragon International University",native:"សាកលវិទ្យាល័យអន្តរជាតិប៉ារ៉ាហ្គន",city:"金边",year:2010,motto:"追求卓越，国际视野",style:"知名私立国际大学，英文授课",majors:["工商管理","计算机科学","工程学","国际关系","法学"],lat:11.5564,lng:104.9282,desc:"柬埔寨知名私立国际大学，采用欧美教育体系，英文授课为主，国际化程度高。",cscse:1},
  {c:"kh",name:"Western大学",en:"Western University",native:"សាកលវិទ្យាល័យវេស្ទើន",city:"金边",year:2003,motto:"面向世界，服务未来",style:"私立综合大学，规模较大",majors:["商学","法学","计算机科学","工程学","管理学"],lat:11.5564,lng:104.9282,desc:"柬埔寨规模较大的私立综合性大学之一，学科门类齐全。",cscse:1},
  {c:"kh",name:"CamEd商学院",en:"CamEd Business School",native:"សាលាពាណិជ្ជសាស្ត្រខេមអេដ",city:"金边",year:2000,motto:"商业精英的摇篮",style:"商科专精，会计与管理见长",majors:["会计学","工商管理","金融学","市场营销","审计学"],lat:11.5564,lng:104.9282,desc:"柬埔寨最负盛名的商学院之一，ACCA认证教育中心，会计专业实力突出。",cscse:1},
  {c:"kh",name:"东南亚大学",en:"University of South-East Asia",native:"សាកលវិទ្យាល័យអាស៊ីអាគ្នេយ៍",city:"暹粒",year:2006,motto:"区域合作，共同发展",style:"地方综合，旅游与区域研究特色",majors:["旅游管理","酒店管理","工商管理","区域研究","外语"],lat:13.3633,lng:103.8564,desc:"位于暹粒的综合性大学，以旅游管理和东南亚区域研究为特色。",cscse:0},
  {c:"kh",name:"Khemarak大学",en:"Khemarak University",native:"សាកលវិទ្យាល័យខេមរៈ",city:"金边",year:2004,motto:"高棉智慧，现代知识",style:"私立综合，传承高棉文化",majors:["商学","法学","教育学","计算机科学","高棉语言学"],lat:11.5564,lng:104.9282,desc:"以高棉文化传承为特色的私立综合性大学。",cscse:0},
  {c:"kh",name:"柬埔寨数字技术学院",en:"Cambodia Academy of Digital Technology",native:"បណ្ឌិតសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា",city:"金边",year:2016,motto:"数字创新，引领未来",style:"ICT专精，数字化人才培养",majors:["计算机科学","软件工程","数据科学","人工智能","网络安全"],lat:11.5564,lng:104.9282,desc:"柬埔寨专注于数字技术与信息通信技术的高等学院，培养数字化转型人才。",cscse:1},
  {c:"kh",name:"Zaman大学",en:"Zaman University",native:"សាកលវិទ្យាល័យហ្សាម៉ាន់",city:"金边",year:2005,motto:"知识与时代同行",style:"私立综合，理工科见长",majors:["工程学","计算机科学","建筑学","医学预科","商学"],lat:11.5564,lng:104.9282,desc:"柬埔寨知名私立大学，以理工科教学质量著称。",cscse:1},
  {c:"kh",name:"人力资源大学",en:"Human Resources University",native:"សាកលវិទ្យាល័យធនធានមនុស្ស",city:"金边",year:2005,motto:"人才兴邦，教育为本",style:"管理与HR专精",majors:["人力资源管理","工商管理","公共管理","组织发展","心理学"],lat:11.5564,lng:104.9282,desc:"柬埔寨唯一以人力资源管理为核心特色的大学，培养企业与公共部门HR人才。",cscse:0},
  {c:"kh",name:"柬埔寨大学(UC)",en:"University of Cambodia (UC)",native:"សាកលវិទ្យាល័យកម្ពុជា",city:"金边",year:2003,motto:"通识博雅，专业精进",style:"私立综合，学科齐全",majors:["商学","法学","传媒学","计算机科学","国际关系"],lat:11.5564,lng:104.9282,desc:"柬埔寨知名私立综合性大学，学科门类齐全，在校生规模大。",cscse:1},
  {c:"kh",name:"金边城市大学",en:"City University of Cambodia",native:"សាកលវិទ្យាល័យទីក្រុងភ្នំពេញ",city:"金边",year:2005,motto:"城市之光，知识之都",style:"私立综合，都市型大学",majors:["工商管理","酒店管理","旅游管理","计算机科学","设计学"],lat:11.5564,lng:104.9282,desc:"位于金边市中心的都市型私立综合性大学。",cscse:0},
  {c:"kh",name:"Vanda大学",en:"Vanda University",native:"សាកលវិទ្យាល័យវ៉ាន់ដា",city:"金边",year:2005,motto:"专业精神，追求卓越",style:"私立综合，会计金融见长",majors:["会计学","金融学","银行学","工商管理","投资学"],lat:11.5564,lng:104.9282,desc:"以会计、金融专业为特色的私立大学，培养财经类专业人才。",cscse:0},
  {c:"kh",name:"磅湛大学",en:"Kampong Cham University",native:"សាកលវិទ្យាល័យកំពង់ចាម",city:"磅湛",year:2006,motto:"服务东部，发展地方",style:"地方综合，东部区域大学",majors:["农学","教育学","经济学","管理学","外语"],lat:11.9934,lng:105.4642,desc:"柬埔寨磅湛省的综合性地方大学，服务东部地区经济社会发展。",cscse:0},
  {c:"kh",name:"磅同大学",en:"Kampong Thom University",native:"សាកលវិទ្យាល័យកំពង់ធំ",city:"磅同",year:2007,motto:"中部崛起，教育先行",style:"地方综合，中部区域大学",majors:["农学","教育学","经济学","管理学","高棉研究"],lat:12.7098,lng:104.8922,desc:"柬埔寨中部磅同省的综合性地方大学，覆盖吴哥文化圈。",cscse:0},
  {c:"kh",name:"磅士卑大学",en:"Kampong Speu University",native:"សាកលវិទ្យាល័យកំពង់ស្ពឺ",city:"磅士卑",year:2008,motto:"西南发展，教育兴省",style:"地方综合，西南部大学",majors:["农学","教育学","管理学","经济学","环境科学"],lat:11.4500,lng:104.5167,desc:"柬埔寨西南部磅士卑省的综合性地方大学。",cscse:0},
  {c:"kh",name:"干丹大学",en:"Kandal University",native:"សាកលវិទ្យាល័យកណ្តាល",city:"干丹",year:2009,motto:"毗邻首都，服务地方",style:"地方综合，金边周边",majors:["教育学","经济学","管理学","农学","计算机科学"],lat:11.4106,lng:105.1083,desc:"金边南部干丹省的综合性地方大学，与首都教育资源互补。",cscse:0},
  {c:"kh",name:"茶胶大学",en:"Takeo University",native:"សាកលវិទ្យាល័យតាកែវ",city:"茶胶",year:2006,motto:"南部水乡，育才兴邦",style:"地方综合，南部大学",majors:["农学","教育学","经济学","管理学","水产养殖"],lat:10.9908,lng:104.7847,desc:"柬埔寨南部茶胶省的综合性地方大学，以农业和水产为特色。",cscse:0},
  {c:"kh",name:"波罗勉大学",en:"Prey Veng University",native:"សាកលវិទ្យាល័យព្រៃវែង",city:"波罗勉",year:2008,motto:"湄公河畔，人才摇篮",style:"地方综合，东南部大学",majors:["农学","教育学","经济学","管理学","水利工程"],lat:11.2392,lng:105.4211,desc:"柬埔寨东南部波罗勉省的综合性地方大学，湄公河沿岸。",cscse:0},
  {c:"kh",name:"班迭棉吉大学",en:"Banteay Meanchey University",native:"សាកលវិទ្យាល័យបន្ទាយមានជ័យ",city:"诗梳风",year:2007,motto:"西北门户，教育兴边",style:"地方综合，西北部大学",majors:["农学","教育学","经济学","管理学","边境贸易"],lat:13.5858,lng:102.9733,desc:"柬埔寨西北部班迭棉吉省的综合性地方大学，毗邻泰国边境。",cscse:0},
  {c:"kh",name:"奥多棉吉大学",en:"Oddar Meanchey University",native:"សាកលវិទ្យាល័យឧត្តរមានជ័យ",city:"三隆",year:2010,motto:"北部边疆，教育奠基",style:"地方综合，北部边境大学",majors:["农学","林业","教育学","管理学","经济学"],lat:14.1800,lng:103.5200,desc:"柬埔寨北部奥多棉吉省的综合性地方大学，边境地区人才培养基地。",cscse:0},
  {c:"kh",name:"暹粒法律经济大学分校",en:"Royal University of Law and Economics (Siem Reap)",native:"សាកលវិទ្យាល័យភូមិន្ទនីតិសាស្ត្រ និងសេដ្ឋកិច្ច (សៀមរាប)",city:"暹粒",year:2012,motto:"法治与经济，吴哥新篇",style:"国立分校，法律经济专精",majors:["法学","经济学","酒店管理","旅游管理","公共管理"],lat:13.3633,lng:103.8564,desc:"金边皇家法律经济大学在暹粒设立的分校，服务吴哥旅游区的法律与经济人才需求。",cscse:1},
  {c:"kh",name:"杜威国际大学",en:"Dewey International University",native:"សាកលវិទ្យាល័យអន្តរជាតិឌូវី",city:"马德望",year:2012,motto:"国际教育，本地实践",style:"私立国际，西北部名校",majors:["工商管理","英语教育","计算机科学","国际关系","酒店旅游"],lat:13.6511,lng:102.9117,desc:"柬埔寨西北部马德望的知名私立国际大学，采用美国教育模式。",cscse:0},
  {c:"kh",name:"金边理工学院",en:"Phnom Penh Institute of Technology",native:"វិទ្យាស្ថានបច្ចេកវិទ្យាភ្នំពេញ",city:"金边",year:2011,motto:"工程创新，技术驱动",style:"理工专精，私立工学院",majors:["机械工程","电子工程","土木工程","信息技术","工业工程"],lat:11.5564,lng:104.9282,desc:"金边的私立高等理工学院，专注工程技术人才培养。",cscse:0},
  {c:"kh",name:"柬埔寨国家理工学院",en:"National Polytechnic Institute of Cambodia",native:"វិទ្យាស្ថានបច្ចេកវិទ្យាជាតិកម្ពុជា",city:"金边",year:2005,motto:"技能强国，理工先行",style:"国立理工，职业高等教育",majors:["电气工程","机械工程","土木工程","信息通信技术","工业自动化"],lat:11.5564,lng:104.9282,desc:"柬埔寨国立高等理工学院，培养工程技术类高级技能人才。",cscse:1},
  {c:"kh",name:"AUPP美国大学",en:"American University of Phnom Penh",native:"សាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ",city:"金边",year:2013,motto:"美式教育，亚洲视野",style:"私立美式大学，英文授课",majors:["工商管理","信息技术","传媒学","法学预科","生命科学"],lat:11.5564,lng:104.9282,desc:"柬埔寨第一所美式大学，采用美国课程体系，与美国高校合作办学。",cscse:1},
  {c:"kh",name:"国立马德望大学",en:"Royal University of Battambang",native:"សាកលវិទ្យាល័យភូមិន្ទបាត់ដំបង",city:"马德望",year:2015,motto:"西北之光，皇家学府",style:"国立综合，西北部旗舰",majors:["科学技术","人文社会","教育学","农学","管理学"],lat:13.6511,lng:102.9117,desc:"柬埔寨西北部第一所国立综合性大学，马德望省旗舰高校。",cscse:1},
  {c:"kh",name:"菩萨大学",en:"Pursat University",native:"សាកលวិទ្យាល័យពោធិ៍សាត់",city:"菩萨",year:2011,motto:"中部心脏，育人之地",style:"地方综合，中西部大学",majors:["农学","教育学","经济学","管理学","林业学"],lat:12.5333,lng:103.9167,desc:"柬埔寨中西部菩萨省的综合性地方大学。",cscse:0},
  {c:"kh",name:"磅清扬大学",en:"Kampong Chhnang University",native:"សាកលវិទ្យាល័យកំពង់ឆ្នាំង",city:"磅清扬",year:2012,motto:"陶瓷之乡，学脉绵长",style:"地方综合，中部大学",majors:["农学","教育学","管理学","艺术设计","经济学"],lat:12.2500,lng:104.6667,desc:"柬埔寨中部磅清扬省的地方综合性大学，陶瓷文化之乡。",cscse:0},
  {c:"kh",name:"波萝勉大学",en:"Pursat University Branch Prey Veng",native:"សាកលវិទ្យាល័យព្រៃវែង សាខា",city:"波萝勉",year:2013,motto:"东南门户，教育兴农",style:"地方大学，农业特色",majors:["农学","农业经济","教育学","管理学","水产学"],lat:11.2392,lng:105.4211,desc:"柬埔寨东南部的农业特色地方大学。",cscse:0},
  {c:"kh",name:"柴桢学院大学",en:"Svay Rieng Institute University",native:"សាកលវិទ្យាល័យវិទ្យាស្ថានស្វាយរៀង",city:"柴桢",year:2014,motto:"边境之星，育才之路",style:"地方综合，边境大学",majors:["经济学","边境贸易","管理学","农学","外语"],lat:11.0878,lng:105.8006,desc:"柬埔寨柴桢省的综合性边境大学，毗邻越南边境。",cscse:0},
  {c:"kh",name:"金边天主教大学",en:"Catholic University of Phnom Penh",native:"សាកលវិទ្យាល័យកាតូលិកភ្នំពេញ",city:"金边",year:2012,motto:"信仰与理性，服务社会",style:"私立天主教，人文社科见长",majors:["哲学","神学","教育学","社会福利","心理学"],lat:11.5564,lng:104.9282,desc:"金边天主教背景的私立大学，注重人文社会科学与社会服务。",cscse:0},
  {c:"kh",name:"柬埔寨旅游与酒店管理大学",en:"Cambodia University of Tourism and Hospitality",native:"សាកលវិទ្យាល័យទេសចរណ៍ និងសណ្ឋាគារកម្ពុជា",city:"暹粒",year:2014,motto:"吴哥微笑，宾至如归",style:"旅游酒店专精，世界遗产地",majors:["旅游管理","酒店管理","会展管理","烹饪艺术","旅游英语"],lat:13.3633,lng:103.8564,desc:"位于吴哥窟所在地暹粒，专门培养旅游与酒店管理高级人才。",cscse:0},
  {c:"kh",name:"国家教育学院大学",en:"National Institute of Education (University Level)",native:"វិទ្យាស្ថានជាតិអប់រំ (ថ្នាក់សាកលវិទ្យាល័យ)",city:"金边",year:2013,motto:"师者，传道授业解惑",style:"师范教育最高学府",majors:["课程与教学","教育管理","学前教育","特殊教育","教育技术"],lat:11.5564,lng:104.9282,desc:"柬埔寨培养各级教师与教育管理者的最高师范学府。",cscse:1},
  {c:"kh",name:"西哈努克港经济与海事大学",en:"Sihanoukville University of Economics and Maritime",native:"សាកលវិទ្យាល័យសេដ្ឋកិច្ច និងនាវាចរព្រះសីហនុ",city:"西哈努克",year:2015,motto:"海港枢纽，通江达海",style:"经济与海事专精，港口城市",majors:["海事管理","港口物流","国际经济","海洋工程","航运管理"],lat:10.6093,lng:103.5296,desc:"西哈努克港的特色大学，专注海事、港口与国际经济领域。",cscse:0},
  {c:"kh",name:"皇家金边学院大学",en:"Royal Phnom Penh College University",native:"សាកលវិទ្យាល័យមហាវិទ្យាល័យភូមិន្ទភ្នំពេញ",city:"金边",year:2014,motto:"皇家品质，精英教育",style:"私立综合，高端精品",majors:["工商管理","法学","国际商务","公共政策","媒体传播"],lat:11.5564,lng:104.9282,desc:"金边的精品化私立综合大学，以高师生比和精英教育著称。",cscse:0},
  {c:"kh",name:"贡布农业与水产大学",en:"Kampot University of Agriculture and Fisheries",native:"សាកលវិទ្យាល័យកសិកម្ម និងនេសាទកំពត",city:"贡布",year:2016,motto:"农渔为本，沿海繁荣",style:"农渔专精，沿海省份",majors:["农学","水产养殖","海洋渔业","食品科学","农业经济"],lat:10.6104,lng:104.1815,desc:"贡布省的农业与水产特色大学，服务沿海农渔业发展。",cscse:0},
  {c:"kh",name:"奥多棉吉农林大学",en:"Oddar Meanchey University of Agriculture and Forestry",native:"សាកលវិទ្យាល័យកសិកម្ម និងព្រៃឈើឧត្តរមានជ័យ",city:"奥多棉吉",year:2017,motto:"农林固本，边疆兴旺",style:"农林专精，北部山区",majors:["农学","林业学","畜牧学","农村发展","水土保持"],lat:14.1800,lng:103.5200,desc:"柬埔寨北部奥多棉吉省的农林特色大学。",cscse:0},
  {c:"kh",name:"班迭棉吉贸易大学",en:"Banteay Meanchey University of Trade",native:"សាកលវិទ្យាល័យពាណិជ្ជកម្មបន្ទាយមានជ័យ",city:"班迭棉吉",year:2016,motto:"边贸畅通，互利共赢",style:"边境贸易专精",majors:["国际贸易","边境贸易","海关管理","商务外语","物流管理"],lat:13.5858,lng:102.9733,desc:"毗邻泰柬边境的边贸特色大学。",cscse:0},
  {c:"kh",name:"上丁湄公大学",en:"Stung Treng Mekong University",native:"សាកលវិទ្យាល័យមេគង្គស្ទឹងត្រែង",city:"上丁",year:2017,motto:"湄公上游，文明传承",style:"地方综合，湄公河流域",majors:["环境科学","水利资源","农学","教育学","文化研究"],lat:13.5228,lng:105.9622,desc:"柬埔寨湄公河上游上丁省的综合性大学。",cscse:0},
  {c:"kh",name:"拉达那基里大学",en:"Ratanakiri University",native:"សាកលវិទ្យាល័យរតនគិរី",city:"邦隆",year:2018,motto:"高原明珠，多彩文化",style:"地方综合，东北山区",majors:["农学","少数民族研究","环境科学","教育学","管理学"],lat:13.7333,lng:106.9833,desc:"柬埔寨东北部拉达那基里省的地方大学，少数民族文化特色。",cscse:0},
  {c:"kh",name:"茶胶高等师范大学",en:"Takeo Higher Normal University",native:"សាកលវិទ្យាល័យសាលាគ្រូខ្ពស់តាកែវ",city:"茶胶",year:2017,motto:"学高为师，身正为范",style:"师范教育，南部基地",majors:["小学教育","中学教育","学前教育","英语教育","数学教育"],lat:10.9908,lng:104.7847,desc:"柬埔寨南部茶胶省的高等师范大学。",cscse:0}
];

// 1.4 追加 30 所 la
const newLA = [
  {c:"la",name:"老挝国立大学法学院",en:"NUOL Faculty of Law",native:"ມະຫາວິທະຍາໄລແຫ່ງຊາດ ຄະນະກົດໝາຍ",city:"万象",year:1996,motto:"依法治国，公平正义",style:"国立大学二级学院，法学专精",majors:["宪法学","民商法学","刑法学","国际法学","法律实务"],lat:17.9757,lng:102.6331,desc:"老挝国立大学法学院，培养法律与司法领域高级人才。",cscse:1},
  {c:"la",name:"老挝国立大学医学院",en:"NUOL Faculty of Medicine",native:"ມະຫາວິທະຍາໄລແຫ່ງຊາດ ຄະນະແພດ",city:"万象",year:1996,motto:"医者仁心，救死扶伤",style:"国立大学二级学院，医学专精",majors:["临床医学","基础医学","预防医学","医学检验","护理学"],lat:17.9757,lng:102.6331,desc:"老挝国立大学医学院，全国医师培养的核心基地。",cscse:1},
  {c:"la",name:"老挝国立大学理学院",en:"NUOL Faculty of Science",native:"ມະຫາວິທະຍາໄລແຫ່ງຊາດ ຄະນະວິທະຍາສາດ",city:"万象",year:1996,motto:"探索自然，追求真理",style:"国立大学二级学院，理科专精",majors:["数学","物理学","化学","生物学","环境科学"],lat:17.9757,lng:102.6331,desc:"老挝国立大学理学院，基础科学研究与人才培养重镇。",cscse:1},
  {c:"la",name:"老挝国立大学工学院",en:"NUOL Faculty of Engineering",native:"ມະຫາວິທະຍາໄລແຫ່ງຊາດ ຄະນະວິສະວະກໍາ",city:"万象",year:1996,motto:"工程报国，创新驱动",style:"国立大学二级学院，工科专精",majors:["土木工程","机械工程","电气工程","计算机工程","水利工程"],lat:17.9757,lng:102.6331,desc:"老挝国立大学工学院，工程师培养的最高学府。",cscse:1},
  {c:"la",name:"老挝国立大学农学院",en:"NUOL Faculty of Agriculture",native:"ມະຫາວິທະຍາໄລແຫ່ງຊາດ ຄະນະກະສິກໍາ",city:"万象",year:1996,motto:"以农为本，富国兴邦",style:"国立大学二级学院，农学专精",majors:["农学","畜牧学","园艺学","植物保护","农业经济"],lat:17.9757,lng:102.6331,desc:"老挝国立大学农学院，农业科技人才培养核心基地。",cscse:1},
  {c:"la",name:"老挝国立大学林学院",en:"NUOL Faculty of Forestry",native:"ມະຫາວິທະຍາໄລແຫ່ງຊາດ ຄະນະປ່າໄມ້",city:"万象",year:1996,motto:"护林营林，绿色发展",style:"国立大学二级学院，林学专精",majors:["森林培育","森林保护","林业经济","木材加工","生态旅游"],lat:17.9757,lng:102.6331,desc:"老挝国立大学林学院，林业科学与生态保护人才培养基地。",cscse:1},
  {c:"la",name:"老挝国立大学社会科学院",en:"NUOL Faculty of Social Sciences",native:"ມະຫາວິທະຍາໄລແຫ່ງຊາດ ຄະນະສັງຄົມວິທະຍາສາດ",city:"万象",year:1996,motto:"洞察社会，服务人民",style:"国立大学二级学院，社科专精",majors:["社会学","政治学","历史学","地理学","心理学"],lat:17.9757,lng:102.6331,desc:"老挝国立大学社会科学院，社会科学研究与人才培养重镇。",cscse:1},
  {c:"la",name:"老挝国立大学经济与商学院",en:"NUOL Faculty of Economics and Business",native:"ມະຫາວິທະຍາໄລແຫ່ງຊາດ ຄະນະເສດຖະກິດ ແລະ ທຸລະກິດ",city:"万象",year:1996,motto:"经世济民，商通四海",style:"国立大学二级学院，经管专精",majors:["经济学","工商管理","会计学","金融学","国际贸易"],lat:17.9757,lng:102.6331,desc:"老挝国立大学经济与商学院，经济管理类高级人才培养核心。",cscse:1},
  {c:"la",name:"苏发努冯大学琅勃拉邦分校",en:"Souphanouvong University Luang Prabang",native:"ມະຫາວິທະຍາໄລສຸພານຸວົງ ຫຼວງພະບາງ",city:"琅勃拉邦",year:2013,motto:"古都新学，北部之光",style:"国立综合，世界遗产地大学",majors:["旅游管理","文化遗产","历史学","教育学","工商管理"],lat:19.8845,lng:102.1346,desc:"位于世界文化遗产琅勃拉邦的苏发努冯大学主校区，北部高等教育旗舰。",cscse:1},
  {c:"la",name:"占巴塞大学巴色主校区",en:"Champasak University Pakse Main Campus",native:"ມະຫາວິທະຍາໄລຈຳປາສັກ ປາກເຊ ເມືອງຫຼັກ",city:"巴色",year:2007,motto:"南部之星，发展之基",style:"国立综合，南部旗舰",majors:["农学","工程学","经济学","教育学","管理学"],lat:15.1201,lng:105.9589,desc:"老挝南部占巴塞省的综合性国立大学，湄公河三角洲区域高校。",cscse:1},
  {c:"la",name:"沙湾拿吉大学工程学院",en:"Savannakhet University Faculty of Engineering",native:"ມະຫາວິທະຍາໄລສະຫວັນນະເຂດ ຄະນະວິສະວະກໍາ",city:"沙湾拿吉",year:2008,motto:"工程技术，中部崛起",style:"国立大学二级学院，工科专精",majors:["土木工程","电气工程","机械工程","信息技术","工业工程"],lat:16.5683,lng:104.7539,desc:"老挝中部沙湾拿吉大学的工学院，湄公河中游工程人才培养基地。",cscse:1},
  {c:"la",name:"沙湾拿吉大学农学院",en:"Savannakhet University Faculty of Agriculture",native:"ມະຫາວິທະຍາໄລສະຫວັນນະເຂດ ຄະນະກະສິກໍາ",city:"沙湾拿吉",year:2008,motto:"中部粮仓，科技兴农",style:"国立大学二级学院，农学专精",majors:["农学","畜牧兽医","农业经济","食品加工","农村发展"],lat:16.5683,lng:104.7539,desc:"沙湾拿吉大学农学院，服务老挝中部农业主产区。",cscse:1},
  {c:"la",name:"老挝国家社会科学院",en:"Lao National Academy of Social Sciences",native:"ສະຖາບັນວິທະຍາສາດສັງຄົມແຫ່ງຊາດລາວ",city:"万象",year:1985,motto:"思想库，智囊团",style:"国家级研究型高等教育机构",majors:["老挝历史","马列主义","社会主义理论","民族研究","国际政治"],lat:17.9757,lng:102.6331,desc:"老挝最高社会科学研究与人才培养机构，国家重要思想库。",cscse:1},
  {c:"la",name:"老挝英国大学",en:"Lao-British University",native:"ມະຫາວິທະຍາໄລລາວ-ອັງກິດ",city:"万象",year:2003,motto:"英伦教育，老挝实践",style:"私立国际，英老合作",majors:["国际商务","工商管理","英语教育","计算机科学","金融学"],lat:17.9757,lng:102.6331,desc:"老挝与英国合作创办的私立国际大学，英文授课。",cscse:0},
  {c:"la",name:"老挝美国学院",en:"Lao-American College",native:"ວິທະຍາໄລລາວ-ອາເມຣິກາ",city:"万象",year:2001,motto:"美式博雅，全面发展",style:"私立文理学院，美国模式",majors:["通识教育","工商管理","英语","传媒学","国际关系"],lat:17.9757,lng:102.6331,desc:"采用美国文理学院模式的老挝私立高等学院。",cscse:0},
  {c:"la",name:"万象学院",en:"Vientiane College",native:"ວິທະຍາໄລນະຄອນຫຼວງວຽງຈັນ",city:"万象",year:2006,motto:"都市学府，实用导向",style:"私立综合，首都应用型",majors:["工商管理","计算机应用","旅游管理","英语","会计学"],lat:17.9757,lng:102.6331,desc:"万象的应用型私立综合学院。",cscse:0},
  {c:"la",name:"Don Chan宫大学",en:"Don Chan Palace University",native:"ມະຫາວິທະຍາໄລດອນຈັນ ພະລາສ",city:"万象",year:2010,motto:"典雅学府，精英培养",style:"私立精品，高端管理",majors:["酒店管理","工商管理","旅游管理","公共管理","市场营销"],lat:17.9757,lng:102.6331,desc:"万象的高端精品私立大学，以酒店管理与工商管理见长。",cscse:0},
  {c:"la",name:"老挝国际大学(万象)",en:"Lao International University (Vientiane)",native:"ມະຫາວິທະຍາໄລສາກົນລາວ (ວຽງຈັນ)",city:"万象",year:2008,motto:"国际视野，多元文化",style:"私立国际，多语种授课",majors:["国际商务","英语","韩语","汉语","国际贸易"],lat:17.9757,lng:102.6331,desc:"万象的国际化私立大学，注重多语种教学与国际交流。",cscse:0},
  {c:"la",name:"南娥湖大学",en:"Namngum University",native:"ມະຫາວິທະຍາໄລນໍ້າງຶມ",city:"万象省",year:2012,motto:"湖畔学府，水利兴邦",style:"地方综合，水利特色",majors:["水利工程","环境科学","渔业科学","旅游管理","农学"],lat:18.3290,lng:102.7180,desc:"位于南娥湖库区的大学，以水利与环境科学为特色。",cscse:0},
  {c:"la",name:"Sengkeo大学",en:"Sengkeo University",native:"ມະຫາວິທະຍາໄລແສງເຄີຍ",city:"万象",year:2009,motto:"光明之路，知识前行",style:"私立综合，商科见长",majors:["工商管理","会计学","金融学","市场营销","管理学"],lat:17.9757,lng:102.6331,desc:"万象知名私立商科大学。",cscse:0},
  {c:"la",name:"Settha大学",en:"Settha University",native:"ມະຫາວິທະຍາໄລເສດຖາ",city:"万象",year:2011,motto:"经济为本，发展为要",style:"私立综合，经济管理专精",majors:["经济学","工商管理","公共行政","国际经济","统计学"],lat:17.9757,lng:102.6331,desc:"以经济学与管理学为特色的万象私立大学。",cscse:0},
  {c:"la",name:"老挝高科技大学",en:"Lao Hitech University",native:"ມະຫາວິທະຍາໄລໄທເຮກລາວ",city:"万象",year:2014,motto:"科技强国，创新致远",style:"私立理工，高科技方向",majors:["信息技术","软件工程","电子工程","生物技术","新材料"],lat:17.9757,lng:102.6331,desc:"老挝第一所以高科技命名的私立理工大学。",cscse:0},
  {c:"la",name:"乌多姆塞大学",en:"Oudomxay University",native:"ມະຫາວິທະຍາໄລອຸດົມໄຊ",city:"芒赛",year:2015,motto:"西北门户，山区学府",style:"地方综合，北部山区大学",majors:["农学","林业","教育学","管理学","山地经济"],lat:20.6933,lng:101.9881,desc:"老挝北部乌多姆塞省的综合性地方大学。",cscse:0},
  {c:"la",name:"丰沙里大学",en:"Phongsaly University",native:"ມະຫາວິທະຍາໄລໂພງສະລີ",city:"丰沙里",year:2016,motto:"最北之境，育人之地",style:"地方综合，最北省份大学",majors:["农学","教育学","民族学","管理学","中药资源"],lat:21.6792,lng:102.0992,desc:"老挝最北部丰沙里省的地方综合性大学。",cscse:0},
  {c:"la",name:"琅南塔大学",en:"Luang Namtha University",native:"ມະຫາວິທະຍາໄລຫຼວງນໍ້າທາ",city:"琅南塔",year:2015,motto:"金三角之畔，教育之花",style:"地方综合，西北边境大学",majors:["农学","旅游管理","教育学","边境贸易","民族研究"],lat:20.9833,lng:101.4000,desc:"老挝西北部琅南塔省的地方综合性大学，金三角地区。",cscse:0},
  {c:"la",name:"万象省大学",en:"Vientiane Province University",native:"ມະຫາວິທະຍາໄລແຂວງວຽງຈັນ",city:"万荣",year:2016,motto:"喀斯特之乡，学林新章",style:"地方综合，首都周边",majors:["旅游管理","地质学","教育学","农学","工商管理"],lat:18.9400,lng:102.4500,desc:"万象省万荣市的综合性地方大学，旅游与喀斯特地质特色。",cscse:0},
  {c:"la",name:"波利坎塞大学",en:"Bolikhamsai University",native:"ມະຫາວິທະຍາໄລບໍລິຄຳໄຊ",city:"北汕",year:2017,motto:"中部要冲，交通枢纽学府",style:"地方综合，中部大学",majors:["交通运输","物流管理","农学","教育学","经济学"],lat:18.4000,lng:103.6167,desc:"老挝中部波利坎塞省的地方综合性大学。",cscse:0},
  {c:"la",name:"甘蒙大学",en:"Khammouane University",native:"ມະຫາວິທະຍາໄລຄໍາມ່ວນ",city:"塔克",year:2017,motto:"他曲之畔，中寮之学",style:"地方综合，中寮大学",majors:["农学","教育学","经济学","管理学","外语"],lat:17.4111,lng:104.8383,desc:"老挝中部甘蒙省的地方综合性大学，他曲重镇。",cscse:0},
  {c:"la",name:"沙拉湾大学",en:"Salavan University",native:"ມະຫາວິທະຍາໄລສະຫວັນ",city:"沙拉湾",year:2018,motto:"南部高原，咖啡之乡大学",style:"地方综合，南部高原大学",majors:["农学","咖啡种植与加工","教育学","管理学","经济学"],lat:15.7167,lng:106.4167,desc:"老挝南部沙拉湾省的大学，以高原农业和咖啡产业为特色。",cscse:0},
  {c:"la",name:"色贡大学",en:"Sekong University",native:"ມະຫາວິທະຍາໄລເຊກອງ",city:"色贡",year:2019,motto:"原始森林，文化多元",style:"地方综合，南部少数民族大学",majors:["农学","林业","少数民族研究","教育学","环境科学"],lat:15.3333,lng:106.7167,desc:"老挝南部色贡省的地方大学，少数民族文化特色。",cscse:0},
  {c:"la",name:"阿速坡大学",en:"Attapeu University",native:"ມະຫາວິທະຍາໄລອັດຕະປື",city:"阿速坡",year:2019,motto:"最南之疆，门户学府",style:"地方综合，最南边境大学",majors:["农学","边境贸易","教育学","管理学","能源经济"],lat:14.8000,lng:106.8333,desc:"老挝最南部阿速坡省的边境地方大学。",cscse:0}
];

// 组合：保持原顺序，在末尾按 kh -> la -> bn 排序追加
// 更简单：otherUnis 已经是除 kh/la/bn/kp/tl 外按原顺序的，然后按原顺序 kh, la, bn
// 原 UNIVERSITIES 顺序中 kh 在 la 之前，la 在 bn 之前，bn 在 tl 之前
const allUnis = [...otherUnis, ...khUnis, ...newKH, ...laUnis, ...newLA, ...newBN];

// 将 allUnis 数组转换回 JavaScript 源代码字符串
// 但为了保持与原格式一致，我们需要找到最后一个非 kh/la/bn/kp/tl 的条目，然后替换后面部分
// 更简单：重新构建整个 UNIVERSITIES 数组字符串
function uniToStr(u) {
  const majors = `["${u.majors.join('","')}"]`;
  return `  {c:"${u.c}",name:"${u.name}",en:"${u.en.replace(/"/g,'\\"')}",native:"${u.native.replace(/"/g,'\\"')}",city:"${u.city}",year:${u.year},motto:"${u.motto}",style:"${u.style}",majors:${majors},lat:${u.lat},lng:${u.lng},desc:"${u.desc.replace(/"/g,'\\"')}",cscse:${u.cscse}}`;
}

let newUniStr = "const UNIVERSITIES = [\n";
newUniStr += allUnis.map(uniToStr).join(',\n');
newUniStr += "\n];";

// 替换原 UNIVERSITIES 数组
html = html.replace(uniMatch[0], newUniStr);

// ==================== 2. 处理 UI 部分 ====================

// 2.1 统计区：删除 kp 和 tl 卡
// 顺序：jp、kr、mn、kp、th、my、vn、kh、la、sg、bn、tl、all、cscse
// 新顺序：jp、kr、mn、th、my、vn、kh、la、sg、bn、all、cscse
const kpStat = /\s*<div class="stat kp"><div class="num" id="c-kp">0<\/div><div class="lbl">🇰🇵 朝鲜<\/div><\/div>/;
const tlStat = /\s*<div class="stat tl"><div class="num" id="c-tl">0<\/div><div class="lbl">🇹🇱 东帝汶<\/div><\/div>/;
html = html.replace(kpStat, '');
html = html.replace(tlStat, '');

// 2.2 筛选器：删除 kp 和 tl 按钮
const kpChip = /\s*<button class="chip" data-f="kp"><span class="dot kp"><\/span>🇰🇵 朝鲜<\/button>/;
const tlChip = /\s*<button class="chip" data-f="tl"><span class="dot tl"><\/span>🇹🇱 东帝汶<\/button>/;
html = html.replace(kpChip, '');
html = html.replace(tlChip, '');

// 2.3 统计 JS：删除 c-kp 和 c-tl 行
const cKpLine = /\s*document\.getElementById\('c-kp'\)\.textContent = UNIVERSITIES\.filter\(u=>u\.c==='kp'\)\.length;/;
const cTlLine = /\s*document\.getElementById\('c-tl'\)\.textContent = UNIVERSITIES\.filter\(u=>u\.c==='tl'\)\.length;/;
html = html.replace(cKpLine, '');
html = html.replace(cTlLine, '');

// 2.4 COUNTRY 对象：删除 kp 和 tl
const kpCountryLine = /\s*kp:\{name:"朝鲜",color:"var\(--kp\)",emoji:"🇰🇵",desc:"[^"]*"\},\n/;
const tlCountryLine = /\s*tl:\{name:"东帝汶",color:"var\(--tl\)",emoji:"🇹🇱",desc:"[^"]*"\}\n/;
html = html.replace(kpCountryLine, '');
html = html.replace(tlCountryLine, '');

// 2.5 renderCountry() order 数组：删除 'kp' 和 'tl'
html = html.replace("const order = ['jp','kr','mn','kp','th','my','vn','kh','la','sg','bn','tl'];", 
                    "const order = ['jp','kr','mn','th','my','vn','kh','la','sg','bn'];");

// 写入文件
fs.writeFileSync('/workspace/index.html', html, 'utf-8');
console.log("修改完成！");
