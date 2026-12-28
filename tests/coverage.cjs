const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict'), ts = require('typescript');
const code = ts.transpileModule(fs.readFileSync('src/app/api/coverage/route.ts', 'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
async function run(pin, configured = false, body = {data:{serviceable:true,name:'Dombivli East'}}, ok = true) {
  let calls = 0;
  const box = {exports:{},require:()=>({NextResponse:{json:(body,o)=>({body,status:o?.status||200})}}),process:{env:configured?{NEXT_PUBLIC_PEZVO_API_BASE_URL:'https://api.example.test'}:{}},URL,AbortSignal,fetch:async()=>{calls++;if(body==='throw')throw Error('Offline');return {ok,json:async()=>body};}};
  vm.runInNewContext(code,box);
  return {response:await box.exports.GET({url:'https://pezvo.example/api/coverage?pincode='+pin}),calls};
}
(async()=>{
  let r=await run('421204');assert.equal(r.response.status,503);assert.equal(r.calls,0);assert.equal(r.response.body.serviceable,false);
  r=await run('400',true);assert.equal(r.response.status,400);assert.equal(r.calls,0);
  r=await run('421204',true);assert.equal(r.response.body.serviceable,true);assert.equal(r.calls,1);
  r=await run('400706',true,{data:{serviceable:true,name:'Nerul'}});assert.equal(r.response.body.serviceable,false);
  r=await run('421204',true,{data:{serviceable:true,name:null}});assert.equal(r.response.body.serviceable,false);
  r=await run('421204',true,{data:{serviceable:false,name:'Dombivli East'}});assert.equal(r.response.body.serviceable,false);
  // The live API shape: { isServiceable, zoneName }. Zone is named plain "Dombivli".
  r=await run('421204',true,{data:{isServiceable:true,zoneName:'Dombivli',message:'Great news!'}});assert.equal(r.response.body.serviceable,true);assert.equal(r.response.body.name,'Dombivli');
  r=await run('421301',true,{data:{isServiceable:false,zoneName:null}});assert.equal(r.response.body.serviceable,false);assert.equal(r.response.status,200);
  r=await run('400706',true,{data:{isServiceable:true,zoneName:'Nerul'}});assert.equal(r.response.body.serviceable,false);
  r=await run('421204',true,{data:{isServiceable:true,zoneName:'Dombivlis'}});assert.equal(r.response.body.serviceable,false);
  assert.equal((await run('421204',true,'throw')).response.status,503);
  assert.equal((await run('421204',true,{})).response.status,503);
  assert.equal((await run('421204',true,undefined,false)).response.status,503);
  console.log('PASS coverage: Kalyan-Dombivli zones only (live isServiceable/zoneName and legacy shape), old zones rejected, invalid input, no implicit backend and upstream failures. All requests mocked.');
})().catch(e=>{console.error(e);process.exit(1);});
