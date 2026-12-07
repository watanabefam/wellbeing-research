const dois=["10.1007/s10608-020-10177-2","10.1007/s12671-021-01593-w","10.1007/s12671-019-01279-4","10.1016/j.concog.2012.01.008","10.1038/nrn2648","10.1038/nn1851"];
for(const d of dois){
  const es=await fetch('https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=2&term='+encodeURIComponent(d+'[doi]'));
  const ej=await es.json(); const ids=ej.esearchresult?.idlist||[];
  console.log('\n## '+d+' ids:'+ids.join(','));
  if(ids.length){
    const ef=await fetch('https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&retmode=text&rettype=abstract&id='+ids.join(','));
    const txt=await ef.text(); console.log(txt.slice(0,2200));
  }
  await new Promise(z=>setTimeout(z,400));
}
