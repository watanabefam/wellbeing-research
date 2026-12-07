import fs from 'node:fs';
const dois=["10.1371/journal.pone.0272460","10.1111/bjep.12593","10.5817/cp2021-2-7","10.1080/15213269.2023.2286647","10.1016/j.jenvp.2025.102632","10.1007/s10608-020-10177-2","10.1007/s12671-021-01593-w","10.1007/s12671-019-01279-4","10.1080/17439760.2014.967799","10.1080/1750984x.2021.1929402","10.1080/10937404.2018.1505571","10.1145/1357054.1357072","10.1037/xhp0000100","10.1016/j.concog.2012.01.008","10.1038/nrn2648","10.1038/nn1851"];
const out=[];
for(const d of dois){
  const url='https://api.openalex.org/works/https://doi.org/'+d+'?select=doi,title,abstract_inverted_index,publication_year,primary_location';
  let w=null;
  try{const r=await fetch(url);const j=await r.json();if(r.ok)w=j;}catch(e){}
  if(w&&w.abstract_inverted_index){
    const inv=w.abstract_inverted_index;const arr=[];
    for(const [word,pos] of Object.entries(inv)) for(const p of pos) arr.push([p,word]);
    arr.sort((a,b)=>a[0]-b[0]);const abs=arr.map(x=>x[1]).join(' ');
    out.push({doi:d,title:w.title,abstract:abs});
    console.log('\n## '+d+' | '+w.title+'\n'+abs.slice(0,1100));
  } else console.log('\n## '+d+' | NO ABSTRACT');
  await new Promise(z=>setTimeout(z,150));
}
fs.writeFileSync('research/abstracts3.json',JSON.stringify(out,null,2));
