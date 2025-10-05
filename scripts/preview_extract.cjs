const fs = require('fs');
const path = require('path');
const STOPWORDS = new Set(['the','and','of','in','to','a','for','on','with','by','an','is','are','from','as','at','that','this','be','we','were','which','using']);
function extractKeywords(title, maxKeywords=6){
  if(!title) return [];
  const text = title.replace(/[^\w\s]/g,' ').toLowerCase();
  const words = text.split(/\s+/).filter(Boolean).filter(w=>!STOPWORDS.has(w)&&w.length>2);
  const freq = {};
  for(const w of words) freq[w] = (freq[w]||0)+1;
  return Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,maxKeywords).map(e=>e[0]);
}
function guessExperimentType(title, keywords){
  const t = (title||'').toLowerCase();
  const k = (keywords||[]).join(' ');
  if(/stem|cell|embryonic|pluripotent|differentiation|stemcell/.test(t+' '+k)) return 'Cellular Biology';
  if(/microgravity|spaceflight|astronaut|hindlimb|unloading|microgravity/.test(t+' '+k)) return 'Space Physiology';
  if(/plant|arabidopsis|root|gravitropism|photosynthesis/.test(t+' '+k)) return 'Plant Biology';
  if(/radiation|ionizing|radiation/.test(t+' '+k)) return 'Radiation Biology';
  if(/microbiome|microbiota|bacteria|sars-cov|virus|covid/.test(t+' '+k)) return 'Microbiology';
  if(/bone|muscle|atrophy|skeletal|bone loss/.test(t+' '+k)) return 'Human Physiology';
  return null;
}
(async ()=>{
  const p = path.resolve(__dirname,'..','SB_publication_PMC.csv');
  const txt = fs.readFileSync(p,'utf8');
  const lines = txt.split(/\r?\n/).filter(Boolean);
  const rows = lines.slice(1).map(line=>{
    let title=''; let link='';
    if(line.includes('"')){
      const m = line.match(/^"([\s\S]*)",(.+)$/);
      if(m){ title = m[1]; link = m[2].trim(); }
      else { const parts = line.split(','); title = parts.slice(0,parts.length-1).join(','); link = parts[parts.length-1]; }
    } else {
      const last = line.lastIndexOf(',');
      if(last===-1){ title = line; link=''; } else { title = line.substring(0,last).trim(); link = line.substring(last+1).trim(); }
    }
    const keywords = extractKeywords(title,8);
    const exp = guessExperimentType(title,keywords);
    return { title, link, keywords, experiment_type: exp };
  });
  console.log(JSON.stringify(rows.slice(0,10), null, 2));
})();
