// Local SEO copy: lengths, the one served pincode, and no claims outside Kalyan-Dombivli.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict'), ts=require('typescript');
const src=fs.readFileSync('src/lib/local-seo.ts','utf8');
const box={exports:{},require:(m)=>m==='./site'?{site:{state:'Maharashtra',country:'IN',address:{full:'F1-27, R Galleria, Runwal Gardens, Dombivli East 421204'}}}:{getConfig:async()=>({})},URL};
vm.runInNewContext(ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,box);
const {SERVICE_SEO,SERVED_PINCODE,fillFrom,getTurnaround,LOCAL_PAGES,AREA_SERVED}=box.exports;
assert.equal(SERVED_PINCODE,'421204');
assert.equal(AREA_SERVED.address.postalCode,'421204');
const slugs=[...fs.readFileSync('src/lib/care-services.ts','utf8').matchAll(/slug: "([a-z-]+)"/g)].map(m=>m[1]);
for(const slug of slugs){
  const s=SERVICE_SEO[slug]; assert.ok(s,`SERVICE_SEO missing ${slug}`);
  const title=`${s.title} | PEZVO`; assert.ok(title.length>=50&&title.length<=60,`${slug} title ${title.length}`);
  for(const from of [19,249,399]){const d=fillFrom(s.description,from);assert.ok(d.length>=140&&d.length<=160,`${slug} description ${d.length} (from ${from})`);assert.ok(!d.includes('{from}'));}
  assert.equal(s.faqs.length>=2,true);
}
assert.equal(fillFrom('from ₹{from}',null),'from listed rates');
const paths=LOCAL_PAGES.map(p=>p.path);assert.equal(new Set(paths).size,paths.length);
for(const p of paths) assert.ok(fs.existsSync(`src/app${p}/page.tsx`),`missing page for ${p}`);
// Never claim areas that are not served.
const files=['src/lib/local-seo.ts','src/components/local/LocalBits.tsx','src/components/local/LocalSections.tsx',...paths.map(p=>`src/app${p}/page.tsx`)];
for(const f of files){const text=fs.readFileSync(f,'utf8');assert.ok(!/navi mumbai|nerul|vashi|kharghar|panvel|\bthane\b|\bmumbai\b|coin/i.test(text.replace(/\(Thane\)/g,'')),`${f} mentions an unserved area or coins`);}
const kalyan=fs.readFileSync('src/app/laundry/kalyan-dombivli-west/page.tsx','utf8');assert.ok(/Not yet/.test(kalyan)&&!/Pickup is available in Kalyan/i.test(kalyan));
getTurnaround().then(t=>{assert.equal(JSON.stringify(t),JSON.stringify({standardHours:48,expressHours:24,specialtyHours:72}));console.log('PASS local SEO: titles/descriptions in range, 421204 only, no unserved-area or coin claims, area pages exist.');}).catch(e=>{console.error(e);process.exit(1);});
