const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");
const {createHash} = require("node:crypto");
const source = fs.readFileSync("src/app/agent-hq/return/route.ts","utf8");
const mod = {};
const js = ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
new Function("exports","require",js)(mod,require);

(async () => {
  const response = mod.GET();
  const html = await response.text();
  assert.match(response.headers.get("cache-control"),/no-store/);
  assert.equal(response.headers.get("referrer-policy"),"no-referrer");
  const script = html.match(/<script>([\s\S]+?)<\/script>/)[1];
  const expected = createHash("sha256").update(script).digest("base64");
  assert(response.headers.get("content-security-policy").includes("script-src 'sha256-"+expected+"'"));
  assert.doesNotMatch(html,/script src=|googletagmanager|google-analytics/i);
  const state = "a".repeat(43), path = "/agent-hq/return";
  function simulate(search,origin="https://pezvo.in") {
    let destination=null,cleared=false;
    vm.runInNewContext(script,{
      URLSearchParams, document:{getElementById:()=>({})},
      history:{replaceState:(_a,_b,url)=>{assert.equal(url,path);cleared=true}},
      location:{origin,search,pathname:path,replace:url=>{assert(cleared);destination=url}}
    });
    assert(cleared);
    if(!destination)return null;
    const url = new URL(destination);
    assert.equal(url.origin+url.pathname+url.search,"http://127.0.0.1:8769/");
    assert(url.hash.startsWith("#finish="));
    return Object.fromEntries(new URLSearchParams(decodeURIComponent(url.hash.slice(8))));
  }
  const valid = "?state="+state+"&code=demo%2B%26&next=https://example.org";
  assert.deepEqual(simulate(valid),{state,code:"demo+&"});
  assert.deepEqual(simulate(valid+"&error=access_denied"),{state,error:"cancelled"});
  assert.deepEqual(simulate(valid+"&code=bad"),{state,error:"cancelled"});
  assert.equal(simulate(valid+"&state="+state),null);
  assert.equal(simulate(valid,"https://preview.invalid"),null);
  assert.equal(simulate("?state=x&code=demo"),null);
  assert.equal(simulate(""),null);
  console.log("Agent HQ sign-in return tests passed");
})().catch(err=>{console.error(err);process.exitCode=1});
