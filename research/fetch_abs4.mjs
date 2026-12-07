import fs from 'node:fs';
const dois=["10.1177/0956797618761661","10.1289/ehp.1510037","10.1017/S0007114511002005","10.1038/s41562-019-0611-9","10.1145/3571810","10.1177/08902070221150478","10.2903/j.efsa.2015.4102","10.1007/s11065-021-09519-y","10.1007/s12671-021-01593-w","10.1007/s10608-020-10177-2","10.1007/s12671-019-01279-4","10.1152/advan.00109.2016","10.3390/bs15030290","10.1038/s41598-019-44097-3","10.1126/sciadv.aax0903"];
const out=[];
for(const d of dois){
  try{
    const r=await fetch('https://api.openalex.org/works/https://doi.org/'+d+'?select=doi,title,abstract_inverted_index,publication_year,primary_location');
    const w=await r.json();
    if(w&&w.abstract_inverted_index){
      const arr=[];for(const [word,pos] of Object.entries(w.abstract_inverted_index))for(const p of pos)arr.push([p,word]);arr.sort((a,b)=>a[0]-b[0]);const abs=arr.map(x=>x[1]).join(' ');
      out.push({doi:d,title:w.title,abstract:abs});console.log('\n## '+d+' | '+w.title+'\n'+abs.slice(0,1100));
    }else console.log('\n## '+d+' | NO ABSTRACT '+(w.title||''));
  }catch(e){console.log('ERR '+d);}
  await new Promise(z=>setTimeout(z,150));
}
fs.writeFileSync('research/abstracts4.json',JSON.stringify(out,null,2));
