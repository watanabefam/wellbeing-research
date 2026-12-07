import fs from 'node:fs';
const dois=["10.1007/s12144-025-07624-2","10.1080/15213269.2023.2286647","10.1016/j.jenvp.2025.102632","10.1016/j.smrv.2024.101940","10.1016/j.jad.2025.120481","10.1016/j.apergo.2021.103506","10.1177/08902070221150478"];
for(const d of dois){
  const r=await fetch('https://api.openalex.org/works/https://doi.org/'+d+'?select=doi,title,abstract_inverted_index');
  const w=await r.json();
  let abs='';
  if(w.abstract_inverted_index){const a=[];for(const [k,v] of Object.entries(w.abstract_inverted_index))for(const p of v)a.push([p,k]);a.sort((x,y)=>x[0]-y[0]);abs=a.map(x=>x[1]).join(' ');}
  console.log('\n## '+d+' | '+(w.title||'')+'\n'+abs.slice(0,1400));
}