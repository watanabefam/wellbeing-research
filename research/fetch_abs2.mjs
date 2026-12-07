import fs from 'node:fs';
const dois=["10.1016/j.neubiorev.2017.07.010","10.1016/j.smrv.2024.101940","10.1038/s41562-020-0851-8","10.1016/j.brainres.2012.02.068","10.1037/a0018883","10.1080/17439760.2014.967799","10.1080/1750984x.2021.1929402","10.1177/0956797612438731","10.1287/mnsc.2013.1784","10.1002/ejsp.674","10.1016/j.neubiorev.2021.06.026","10.1038/s41562-018-0506-1","10.1371/journal.pone.0109950","10.1177/0956797621989733","10.1037/a0028228","10.1177/1529100616661983","10.1177/0956797612459659","10.1073/pnas.0903620106","10.1037/bul0000130","10.1016/j.jenvp.2025.102632"];
const out=[];
for(const d of dois){
  let x=null;
  try{const r=await fetch('https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:'+encodeURIComponent('"'+d+'"')+'&format=json&resultType=core&pageSize=1');const j=await r.json();x=j.resultList?.result?.[0]||null;}catch(e){}
  if(x){out.push({doi:d,title:x.title,abstract:(x.abstractText||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')});console.log('OK '+d+' '+x.title);}
  else {out.push({doi:d,title:'',abstract:''});console.log('MISS '+d);}
  await new Promise(z=>setTimeout(z,200));
}
fs.writeFileSync('research/abstracts2.json',JSON.stringify(out,null,2));
