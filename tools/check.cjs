const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
for(const name of fs.readdirSync(path.join(root,'src')).filter(p=>p.endsWith('.js')))new vm.Script(fs.readFileSync(path.join(root,'src',name),'utf8'),{filename:name});
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'src/sprite-data.js'),'utf8'),ctx);let count=0;
for(const p of ctx.window.HUNTERS_DEX){assert(p&&p.name,'Valid Pokemon metadata');for(const anim of ['Idle','Walk']){const name=path.join(root,'assets/pokemon',String(p.dex),anim+'.png');assert(fs.existsSync(name),`Missing ${name}`);count++;}}
for(const name of ['manifest.webmanifest','package.json'])JSON.parse(fs.readFileSync(path.join(root,name),'utf8'));
const cacheCtx={self:{}};vm.createContext(cacheCtx);vm.runInContext(fs.readFileSync(path.join(root,'assets/cache-list.js'),'utf8'),cacheCtx);for(const p of cacheCtx.self.HUNTERS_ASSETS)assert(fs.existsSync(path.join(root,p)),`Offline entry missing: ${p}`);
console.log(`Syntax valid. ${ctx.window.HUNTERS_DEX.length} species, ${count} required sprite sheets, ${cacheCtx.self.HUNTERS_ASSETS.length} cache entries verified.`);

let verified=0;
for(const [id,meta]of Object.entries(ctx.window.HUNTERS_SPRITES))for(const shiny of [false,true])for(const anim of ['Idle','Walk','Attack','Shoot','Hurt']){
 const name=path.join(root,'assets/pokemon',id,shiny?'s':'',anim+'.png');if(!fs.existsSync(name))continue;
 const data=fs.readFileSync(name),m=shiny&&meta.sa?.[anim]||meta.a[anim];assert.equal(data.readUInt32BE(16),m.w*m.n,`Sprite width: ${name}`);assert.equal(data.readUInt32BE(20),m.h*m.r,`Sprite height: ${name}`);assert.equal(m.d.length,m.n,`Animation durations: ${name}`);verified++;
}
console.log(`${verified} normal/shiny animation sheets match their complete frame grids.`);
