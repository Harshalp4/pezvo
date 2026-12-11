// Read-only website health check. Does not publish content or submit URLs to Google.
const args=process.argv.slice(2);const option=(key,fallback)=>{const i=args.indexOf(key);return i<0?fallback:args[i+1];};
const base=new URL(option('--url','https://pezvo.in'));
const canonical=new URL(option('--canonical-origin','https://pezvo.in')).origin;
const issues=[];const results=[];
async function get(path){try{const r=await fetch(new URL(path,base),{signal:AbortSignal.timeout(20000),redirect:'manual'});return {status:r.status,text:await r.text()};}catch(e){issues.push(`${path}: request failed (${e.message})`);return {status:0,text:''};}}
const decode=s=>s.replaceAll('&amp;','&');
const attrs=tag=>Object.fromEntries([...tag.matchAll(/([\w-]+)=["']([^"']*)["']/g)].map(m=>[m[1].toLowerCase(),decode(m[2])]));
const routes=['/','/services','/pricing','/how-it-works','/stores','/app','/contact','/business','/services/dry-cleaning','/services/steam-ironing','/blog'];
for(const path of routes){const r=await get(path);const tags=[...r.text.matchAll(/<(?:meta|link)\b[^>]*>/g)].map(m=>attrs(m[0]));const title=r.text.match(/<title>([^<]*)<\/title>/)?.[1]||'';const description=tags.find(t=>t.name==='description')?.content;const link=tags.find(t=>t.rel==='canonical')?.href;const h1=[...r.text.matchAll(/<h1(?:\s|>)/g)].length;const robot=tags.find(t=>t.name==='robots')?.content||'';
if(r.status!==200)issues.push(`${path}: HTTP ${r.status}`);if(!title)issues.push(`${path}: missing title`);if(!description)issues.push(`${path}: missing description`);if(link!==`${canonical}${path==='/'?'':path}`&&link!==`${canonical}${path}`)issues.push(`${path}: unexpected canonical ${link}`);if(h1!==1)issues.push(`${path}: expected one H1, found ${h1}`);if(/noindex/i.test(robot))issues.push(`${path}: noindex is present`);
const schemas=[...r.text.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];if(!schemas.length)issues.push(`${path}: no JSON-LD found`);for(const schema of schemas){try{JSON.parse(schema[1]);}catch{issues.push(`${path}: invalid JSON-LD`);}}
results.push({path,status:r.status,title,canonical:link,h1,schemas:schemas.length});}
const sitemap=await get('/sitemap.xml');if(sitemap.status!==200)issues.push('Sitemap is unavailable');const urls=[...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>decode(m[1]));if(!urls.length)issues.push('Sitemap has no URLs');for(const url of urls)if(new URL(url).origin!==canonical)issues.push(`Sitemap host mismatch: ${url}`);for(const path of routes)if(!urls.includes(`${canonical}${path}`)&&!urls.includes(`${canonical}${path==='/'?'':path}`))issues.push(`Sitemap missing ${path}`);
const robots=await get('/robots.txt');if(robots.status!==200)issues.push('robots.txt unavailable');if(/^Disallow:\s*\/\s*$/m.test(robots.text))issues.push('robots.txt blocks the entire site');
const report={checkedAt:new Date().toISOString(),base:base.origin,canonical,passed:issues.length===0,pages:results,sitemapUrls:urls.length,issues};console.log(JSON.stringify(report,null,2));process.exitCode=issues.length?1:0;
