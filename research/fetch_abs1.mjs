import fs from 'node:fs';
const dois=["10.1177/1745691616652873","10.1037/a0026545","10.1016/s0065-2601(06)38002-1","10.1177/1745691615623247","10.1177/1088868311418749","10.1037/pspp0000026","10.1016/j.tics.2018.01.007","10.1016/j.obhdp.2009.04.002","10.1086/691462","10.1080/15213269.2023.2286647","10.1016/j.actpsy.2022.103717","10.3758/s13414-017-1408-4","10.1007/s12144-025-07624-2","10.1111/j.1467-9280.2008.02225.x","10.1080/10937404.2016.1196155","10.1016/j.jenvp.2025.102632","10.1177/0956797610371339","10.1007/s10608-020-10177-2","10.1007/s12671-021-01593-w","10.1177/1745691617709589"];
const out=[];
for(const d of dois){
  const url='https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:'+encodeURIComponent('"'+d+'"')+'&format=json&resultType=core&pageSize=1';
  let x=null;
  try{const r=await fetch(url);const j=await r.json();x=j.resultList?.result?.[0]||null;}catch(e){}
  if(x){out.push({doi:d,title:x.title,abstract:x.abstractText||''});console.log('\n## '+d+' | '+x.title+'\n'+(x.abstractText||'NO ABSTRACT').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,900));}
  else console.log('\n## '+d+' | NOT IN EPMC');
  await new Promise(z=>setTimeout(z,120));
}
fs.writeFileSync('research/abstracts1.json',JSON.stringify(out,null,2));
