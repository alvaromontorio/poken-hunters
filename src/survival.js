/* Version 2: timed hordes, evolving builds and three bosses. */
(() => {
  const Expedition=H.Run;
  H.boons.push(
    {id:'orbit',icon:'spark',name:'Cuchillas orbitales',desc:'Dos cuchillas giran a tu alrededor. Cada mejora añade otra.',color:'#a8e8ff'},
    {id:'nova',icon:'fire',name:'Anillo de fuego',desc:'Una explosión automática a tu alrededor cada 5 segundos.',color:'#ffc478'},
    {id:'leech',icon:'heart',name:'Absorber',desc:'Recupera 1 PS al derrotar a un enemigo. Acumulable.',color:'#a4e99b'}
  );
  class Survival extends Expedition {
    constructor(options={}){
      super(options);this.mode='survival';this.world.beacons=[];this.world.ponds=this.world.ponds.slice(0,4);
      this._wave=1;this.world.objects.push({kind:'camp',x:1496,y:1134,radius:45});this.stage=0;this.bossesDefeated=0;this.bossTimes=[60,120,240];this.limit=360;this.orbitCd=0;this.novaCd=1;
      this.boons.orbit=this.boons.nova=this.boons.leech=0;this.world.objects=this.world.objects.filter(o=>H.dist(o,this.player)>180);
      this.world.supplies.push({x:1430,y:1210,kind:'supply',used:false});this.world.fountains.push({x:860,y:1240,kind:'fountain',used:false});
    }
    get wave(){return Math.min(6,1+Math.floor(this.time/40));}
    spawn(force={}){
      const e=super.spawn(force);if(!e)return e;
      if(force.boss){e.title=(this.stage===3?'JEFE FINAL · ':'MINIBOSS · ')+H.dex(e.dex).name;e.maxHp=e.hp=450+this.stage*320+this.biomeIndex*180;e.speed=48+this.stage*5;e.castCd=3.5;}
      return e;
    }
    damage(e,amount,type='normal',critical=false){if(this.state==='ended'||e.dead||e.dazed)return;super.damage(e,amount,type,critical);this.addEffect('impact',e.x,e.y-18,critical?'#fff8b4':H.types[type]?.[1]||'#fff',{life:.25,radius:22});}
    defeat(e){
      if(e.dead)return;
      if(!e.boss){super.defeat(e);if(this.boons.leech)this.player.hp=Math.min(this.player.maxHp,this.player.hp+this.boons.leech);return;}
      e.dead=true;this.kills++;this.bossesDefeated++;this.coins+=60;this.balls+=3;this.player.hp=Math.min(this.player.maxHp,this.player.hp+40);
      this.catchSpecies(e.dex,false);this.pickups.push({x:e.x,y:e.y,kind:'xp',value:85});this.addEffect('burst',e.x,e.y,'#ffe7a0',{radius:220,life:1.2});
      this.emit('bossDefeated',{final:this.bossesDefeated===3});if(this.bossesDefeated===3)this.end(true);
    }
    separateEnemies(dt){
      const grid=new Map(),size=64;
      for(const e of this.enemies){if(e.dead||e.dazed)continue;const cx=Math.floor(e.x/size),cy=Math.floor(e.y/size);
        for(let y=cy-1;y<=cy+1;y++)for(let x=cx-1;x<=cx+1;x++)for(const other of grid.get(x+y*64)||H.Run.EMPTY){
          const dx=e.x-other.x,dy=e.y-other.y,spacing=e.boss||other.boss?52:36,d2=dx*dx+dy*dy;if(d2>=spacing*spacing)continue;
          const d=Math.sqrt(d2),nx=d?dx/d:((e.id%2)?1:-1),ny=d?dy/d:0,push=(spacing-d)*Math.min(.5,dt*8);
          this.moveBody(e,nx*push,ny*push);this.moveBody(other,-nx*push,-ny*push);
        }
        const key=cx+cy*64;let cell=grid.get(key);if(!cell)grid.set(key,cell=[]);cell.push(e);
      }
    }
    update(dt,input={x:0,y:0}){
      if(this.state!=='running')return;super.update(dt,input);if(this.state!=='running')return;
      const p=this.player;this.separateEnemies(dt);
      if(this.wave!==this._wave){this._wave=this.wave;for(let i=0;i<6;i++)this.spawn();this.emit('wave',{wave:this.wave});}
      if(this.stage<3&&this.time>=this.bossTimes[this.stage]&&(!this.boss||this.boss.dead)){
        this.stage++;const dex=[[123,143,3],[95,248,6],[94,149,150]][this.biomeIndex][this.stage-1];
        const a=this.random()*Math.PI*2;this.spawn({boss:true,dex,x:H.clamp(p.x+Math.cos(a)*310,90,H.SIZE-90),y:H.clamp(p.y+Math.sin(a)*310,90,H.SIZE-90)});this.emit('boss',{dex});
      }
      if(this.wave>1&&Math.floor(this.time*10)%15===0&&this.enemies.length<60&&this.random()<.15)this.spawn();
      if(this.boons.orbit){const count=1+this.boons.orbit;this.orbitCd-=dt;
        for(let i=0;i<count;i++){const a=this.time*2.7+i/count*Math.PI*2,x=p.x+Math.cos(a)*82,y=p.y-12+Math.sin(a)*64;

          if(this.orbitCd<=0)for(const e of this.enemies)if(!e.dead&&Math.hypot(e.x-x,e.y-y)<32)this.damage(e,(13+this.level*3)*p.power,'steel');
        }if(this.orbitCd<=0)this.orbitCd=.4;
      }
      if(this.boons.nova){this.novaCd-=dt;if(this.novaCd<=0){this.novaCd=5;const radius=145+this.boons.nova*22;this.addEffect('burst',p.x,p.y,'#ffb366',{life:.6,radius});for(const e of this.enemies)if(H.dist(e,p)<radius)this.damage(e,(22+this.level*4)*p.power*this.boons.nova,'fire');}}
      if(this.time>=this.limit)this.end(false);
    }
  }
  H.Expedition=Expedition;H.Run=Survival;
})();
