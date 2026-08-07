import fs from 'fs';

let html = fs.readFileSync('/workspace/index.html', 'utf-8');

const uniMatch = html.match(/const UNIVERSITIES = (\[[\s\S]*?\n\]);/);
let UNIS = eval(uniMatch[1]);

// 检查 la 的数量
let laCnt = UNIS.filter(u => u.c === 'la').length;
console.log('当前 la 数量：', laCnt);

// 找到 la 的最后一个条目并删除
if (laCnt > 50) {
  // 从后往前找 la，删除最后一个
  for (let i = UNIS.length - 1; i >= 0; i--) {
    if (UNIS[i].c === 'la') {
      console.log('删除最后一所老挝大学：', UNIS[i].name);
      UNIS.splice(i, 1);
      break;
    }
  }
}

console.log('删除后 la 数量：', UNIS.filter(u => u.c === 'la').length);

// 重新构建 UNIVERSITIES 字符串
function uniToStr(u) {
  const majors = `["${u.majors.join('","')}"]`;
  return `  {c:"${u.c}",name:"${u.name}",en:"${u.en.replace(/"/g,'\\"')}",native:"${u.native.replace(/"/g,'\\"')}",city:"${u.city}",year:${u.year},motto:"${u.motto}",style:"${u.style}",majors:${majors},lat:${u.lat},lng:${u.lng},desc:"${u.desc.replace(/"/g,'\\"')}",cscse:${u.cscse}}`;
}

let newUniStr = "const UNIVERSITIES = [\n";
newUniStr += UNIS.map(uniToStr).join(',\n');
newUniStr += "\n];";

html = html.replace(uniMatch[0], newUniStr);
fs.writeFileSync('/workspace/index.html', html, 'utf-8');
console.log("修正完成！");
