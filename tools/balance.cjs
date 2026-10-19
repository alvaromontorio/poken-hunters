const fs=require('node:fs'),vm=require('node:vm');process.chdir(require('node:path').resolve(__dirname,'..'));global.window=globalThis;for(const f of ['sprite-data','data','core','survival'])vm.runInThisContext(fs.readFileSync('src/'+f+'.js','utf8'),{filename:f});
const result=[];
for(const biome of (process.argv.includes("--lunar")?[2]:[0,1,2])){
 const save=H.defaultSave();save.squad=[7,1];if(biome>0){save.upgrades={power:biome===2?5:3,vitality:biome===2?5:3,research:2};save.selected=biome===1?7:25;save.squad=[4,1];}
 const r=new H.Run({biome,seed:120+biome,save});
 const cell=24,n=96,blocked=new Set();
 for(let y=1;y<n-1;y++)for(let x=1;x<n-1;x++){const px=x*cell+cell/2,py=y*cell+cell/2;if(r.world.objects.some(o=>Math.hypot(o.x-px,o.y-py)<o.radius+20))blocked.add(y*n+x);}
 function findPath(target){const p=r.player,sx=Math.floor(p.x/cell),sy=Math.floor(p.y/cell),tx=Math.floor(target.x/cell),ty=Math.floor(target.y/cell),start=sy*n+sx,end=ty*n+tx;const open=[start],prev=new Map(),g=new Map([[start,0]]),closed=new Set();let found=null;
 for(let iter=0;open.length&&iter<8000;iter++){open.sort((a,b)=>(g.get(a)+Math.hypot(a%n-tx,Math.floor(a/n)-ty))-(g.get(b)+Math.hypot(b%n-tx,Math.floor(b/n)-ty)));const cur=open.shift();if(closed.has(cur))continue;closed.add(cur);const x=cur%n,y=Math.floor(cur/n);if(cur===end){found=cur;break;}for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const xx=x+dx,yy=y+dy,id=yy*n+xx;if(xx<1||yy<1||xx>=n-1||yy>=n-1||blocked.has(id)||closed.has(id)||dx&&dy&&(blocked.has(y*n+xx)||blocked.has(yy*n+x)))continue;const cost=g.get(cur)+Math.hypot(dx,dy);if(cost<(g.get(id)??Infinity)){g.set(id,cost);prev.set(id,cur);open.push(id);}}}
 if(found===null)return[target];const path=[];while(found!==start){path.unshift({x:(found%n)*cell+cell/2,y:Math.floor(found/n)*cell+cell/2});found=prev.get(found);}path.push(target);return path;}
 let path=[],nextPath=0;
 for(let i=0;i<420*30&&r.state!=='ended';i++){
  if(r.state==='choice'){const choice=['regen','power','haste','vitality','multishot','crit','speed','magnet'].map(id=>r.choices.find(c=>c.id===id)).find(Boolean);r.choose(choice.id);continue;}
  const p=r.player;let target=r.pickups.filter(x=>H.dist(x,p)<240).sort((a,b)=>H.dist(a,p)-H.dist(b,p))[0]||{x:1152+Math.cos(r.time*.21)*360,y:1152+Math.sin(r.time*.21)*360};
  if(r.boss&&!r.boss.dead){const angle=r.time*.65;target={x:H.clamp(r.boss.x+Math.cos(angle)*210,100,H.SIZE-100),y:H.clamp(r.boss.y+Math.sin(angle)*210,100,H.SIZE-100)};}
  let ix=0,iy=0;
  if(target&&H.dist(p,target)>(target.kind==='beacon'?65:r.portal?45:35)){
   if(r.time>nextPath||!path.length){path=findPath(target);nextPath=r.time+1.1;}
   while(path.length>1&&H.dist(p,path[0])<15)path.shift();const dest=path[0]||target,d=H.dist(p,dest)||1;ix=(dest.x-p.x)/d;iy=(dest.y-p.y)/d;
  }
  const hazard=r.hazards.find(h=>!h.fired&&H.dist(h,p)<h.radius+12);if(hazard){const d=H.dist(hazard,p)||1;ix=(p.x-hazard.x)/d;iy=(p.y-hazard.y)/d;r.dash({x:ix,y:iy});}
  if(r.boss&&H.dist(r.boss,p)<275||r.enemies.filter(e=>H.dist(e,p)<200).length>3)r.burst();
  if(r.enemies.some(e=>e.dazed&&H.dist(e,p)<230))r.capture();
  r.update(1/30,{x:ix,y:iy});
 }
 result.push({biome:r.biome.name,won:r.won,time:Math.round(r.time),hp:Math.round(r.player.hp),level:r.level,bosses:r.bossesDefeated,wave:r.wave,bossHp:Math.round(r.boss?.hp||0),kills:r.kills,captures:r.captured.length});
}
console.log(JSON.stringify(result,null,2));
