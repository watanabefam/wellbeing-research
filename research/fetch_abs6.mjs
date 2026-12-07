import fs from 'node:fs';
const dois=["10.5817/cp2021-2-7","10.3758/s13414-017-1408-4","10.1007/s12671-021-01593-w","10.1007/s12671-019-01279-4","10.1007/s10608-020-10177-2","10.1007/s11065-021-09519-y"];
for(const d of dois){
  const r=await fetch('https://api.openalex.org/works/https://doi.org/'+d+'?select=doi,title,abstract_inverted_index');
  const w=await r.json();let abs='';
  if(w.abstract_inverted_index){const a=[];for(const [k,v] of Object.entries(w.abstract_inverted_index))for(const p of v)a.push([p,k]);a.sort((x,y)=>x[0]-y[0]);abs=a.map(x=>x[1]).join(' ');}
  console.log('\n## '+d+' | '+(w.title||'')+'\n'+abs.slice(0,1300));
}