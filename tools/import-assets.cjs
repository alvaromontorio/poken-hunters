// Import an intentionally small, offline subset; never write to the source game.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = path.resolve(process.argv[2] || path.join(root, '..', 'pokesurvivor'));
const ids = [1,2,3,4,5,6,7,8,9,10,12,16,19,23,25,26,27,37,39,41,43,48,52,54,58,60,63,66,69,74,77,79,81,92,93,94,95,104,111,114,120,123,129,130,131,133,143,147,148,149,150,151,152,155,158,172,179,183,196,197,200,215,246,248,252,255,258,280,302,304,333,359,371,384,403,447,448,470,471];
const ctx = {G:{}}; vm.createContext(ctx);
for (const name of ['sprites-meta','pokedex']) vm.runInContext(fs.readFileSync(path.join(source, 'js/data',name+'.js'),'utf8'),ctx);
const metadata = {}, dex = [];
for (const id of ids) {
  if (!ctx.G.SPRITE_META[id]) throw Error('Missing metadata '+id);
  metadata[id] = ctx.G.SPRITE_META[id]; dex.push(ctx.G.DEX.find(p => p.dex === id));
  const target = path.join(root,'assets/pokemon',String(id)); fs.mkdirSync(target,{recursive:true});
  for (const anim of ['Idle','Walk','Attack','Shoot','Hurt']) {
    const file = path.join(source,'assets/pokemon',String(id),anim+'.png');
    if(fs.existsSync(file)) fs.copyFileSync(file,path.join(target,anim+'.png'));
  }
  const shiny = path.join(source,'assets/pokemon',String(id),'s');
  if (fs.existsSync(shiny)) {fs.mkdirSync(path.join(target,'s'),{recursive:true}); for (const anim of ['Idle','Walk','Attack','Shoot','Hurt']) if(fs.existsSync(path.join(shiny,anim+'.png'))) fs.copyFileSync(path.join(shiny,anim+'.png'),path.join(target,'s',anim+'.png'));}
}
fs.writeFileSync(path.join(root,'src/sprite-data.js'),'/* Derived from PokeSurvivor; see CREDITS.md and LICENSE-NONCOMMERCIAL.md. */\nwindow.HUNTERS_SPRITES = '+JSON.stringify(metadata)+';\nwindow.HUNTERS_DEX = '+JSON.stringify(dex)+';\n');
fs.mkdirSync(path.join(root,'assets/fonts'),{recursive:true});
for (const name of ['PixelifySans.ttf','OFL.txt']) fs.copyFileSync(path.join(source,'assets/fonts',name),path.join(root,'assets/fonts',name));
for (const name of ['CREDITS.md','LICENSE-NONCOMMERCIAL.md']) fs.copyFileSync(path.join(source,name),path.join(root,name));
console.log(`Imported ${ids.length} species, original credits and license. Source untouched.`);
