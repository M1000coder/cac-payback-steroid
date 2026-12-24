// Extract pure logic from index.html and test it. No dependencies.
const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const m=html.match(/\/\/PURE_START([\s\S]*?)\/\/PURE_END/);
assert.ok(m,'pure logic markers found');
eval(m[1]);

const a=calcChannel({name:'X',spend:1000,customers:10,arpa:50,margin:.8,churn:.05});
assert.strictEqual(a.cac,100);assert.strictEqual(a.grossPerMonth,40);assert.strictEqual(a.lifetimeMonths,20);
assert.strictEqual(a.ltv,800);assert.strictEqual(a.paybackMonths,2.5);assert.strictEqual(a.ltvCac,8);
assert.strictEqual(a.verdict,'Scale candidate');
assert.strictEqual(calcChannel({spend:100,customers:0,arpa:10,margin:1,churn:0}).cac,null);
assert.strictEqual(calcChannel({spend:0,customers:1,arpa:10,margin:1,churn:0}).lifetimeMonths,60);
const r=rankChannels([{name:'bad',spend:1000,customers:1,arpa:10,margin:.5,churn:.5},{name:'good',spend:100,customers:10,arpa:50,margin:.8,churn:.02}]);
assert.strictEqual(r[0].name,'good');
const s=summarize([{name:'a',spend:300,customers:3,arpa:10,margin:1,churn:.1},{name:'b',spend:100,customers:1,arpa:10,margin:1,churn:.1}]);
assert.strictEqual(s.blendedCac,100);assert.strictEqual(paybackAtMonth({spend:100,customers:1,arpa:50,margin:1,churn:.1},2),0);

console.log('cac-payback-steroid: all tests passed');
