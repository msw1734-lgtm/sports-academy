const fs = require('fs');
const vm = require('vm');
const assert = require('node:assert/strict');
function boot(path, initial) {
  const html = fs.readFileSync(require('node:path').resolve(__dirname,'..',path), 'utf8');
  const storage = new Map(initial ? [['sports-academy-1-2-save', JSON.stringify(initial)]] : []);
  const alerts = [];
  const context = vm.createContext({
    localStorage: {getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
    document:{getElementById:()=>({innerHTML:''}),querySelector:()=>({focus(){}})},
    FileReader:class {readAsText(f){if(f.fail){this.onerror();return}this.result=f.data;this.onload()}},
    alert:m=>alerts.push(m),confirm:()=>true,console
  });
  for(const match of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){const source=match[1]?fs.readFileSync(require('node:path').resolve(__dirname,'..',match[1]),'utf8'):match[2];vm.runInContext(source,context);}
  return {run:code=>vm.runInContext(code,context),storage,alerts};
}
module.exports={boot,assert};
