import fs from 'node:fs';
const doids = ["10.1126/science.1192439","10.1146/annurev-psych-010814-015331","10.1038/nrn.2016.113","10.1177/0956797612459659","10.1177/1745691616652873","10.1111/j.0022-3506.2004.00263.x","10.1111/j.0956-7976.2005.01525.x","10.1177/1745691615621277","10.1037/a0026545","10.1016/S0065-2601(06)38002-1","10.1002/ejsp.674","10.1146/annurev-psych-122414-033417","10.1037/0096-3445.130.2.169","10.1016/j.obhdp.2009.04.002","10.1016/S1364-6613(03)00105-7","10.1073/pnas.0900241106","10.1086/691462","10.3758/PBR.17.4.479","10.1111/j.1467-9280.2008.02064.x","10.1080/10937404.2016.1196155","10.1038/s41598-019-44097-3","10.1126/sciadv.aax0903","10.1177/0956797610385953","10.1016/j.concog.2010.03.014","10.1177/1745691617709589","10.1001/jamainternmed.2013.13018","10.1038/s41562-020-0854-6","10.1038/nrn2298","10.1016/j.brainres.2012.02.068","10.1037/a0018883","10.1093/sleep/26.2.117","10.3233/JAD-2010-091315","10.1007/s00213-008-1173-0","10.1037/a0028228","10.1177/1529100616661983","10.1080/17439760.2014.967799","10.1002/wps.20617","10.1038/s41562-018-0506-1","10.1146/annurev-psych-120710-100452","10.1038/nrn755","10.1016/j.neuron.2013.07.007","10.1017/S0140525X12003196","10.1016/j.tics.2018.04.005","10.1037/a0030663","10.1207/S15327965PLI1104_01","10.1037/pspp0000019","10.1177/0146167211432766","10.1287/mnsc.2013.1784","10.1126/science.1250830","10.1177/0956797611420728","10.1038/s41586-021-04128-4","10.1177/0956797621989733","10.1016/j.concog.2012.01.008","10.1038/nrn3916","10.1016/j.pscychresns.2010.08.006","10.1016/j.neubiorev.2014.03.016","10.1016/j.neubiorev.2016.03.021","10.1073/pnas.0609334104","10.1073/pnas.1112029108","10.1037/0022-3514.92.6.1087","10.1037/0033-295X.100.3.363","10.1177/0956797614535810","10.1080/1750984X.2012.723728","10.1111/nyas.12360","10.1073/pnas.98.2.676","10.1146/annurev.ne.13.030190.000325","10.1037/xhp0000100","10.3758/s13414-017-1408-4","10.1037/bul0000151","10.1038/nature02199","10.1016/j.jrp.2011.02.004"];

const found=[],missing=[];
for(let i=0;i<doids.length;i+=25){
  const chunk=doids.slice(i,i+25);
  const url='https://api.openalex.org/works?filter=doi:'+chunk.join('|')+'&per_page=50&select=doi,title,publication_year,primary_location,cited_by_count,authorships,type';
  const r=await fetch(url); const j=await r.json();
  if(!r.ok){console.log('ERR',r.status,JSON.stringify(j).slice(0,200));continue;}
  for(const w of j.results){
    const doi=(w.doi||'').replace('https://doi.org/','');
    found.push({doi,title:w.title,year:w.publication_year,venue:w.primary_location?.source?.display_name||'',cites:w.cited_by_count,authors:(w.authorships||[]).slice(0,4).map(a=>a.author.display_name).join('; ')});
  }
  await new Promise(r=>setTimeout(r,200));
}
const got=new Set(found.map(f=>f.doi.toLowerCase()));
for(const d of doids) if(!got.has(d.toLowerCase())) missing.push(d);
console.log('FOUND '+found.length+' / '+doids.length);
for(const f of found) console.log(f.doi+' | '+f.year+' | '+f.title+' | '+f.venue+' | cites:'+f.cites);
console.log('MISSING: '+missing.join(', '));
fs.writeFileSync('research/verified.json',JSON.stringify({found,missing},null,2));
