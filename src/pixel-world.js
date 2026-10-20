/* Authentic 16px metatiles; see assets/terrain/README.md for provenance. */
(() => {
  const atlas=new Image();let ready=false,tree=null,current=0,atlases=[],trees=[];atlas.onload=()=>{ready=true;atlases=[atlas,tint(atlas,1),tint(atlas,2)];tree=makeTree();trees=[tree,tint(tree,1),tint(tree,2)];};atlas.src='assets/terrain/overworld.png';
  function tile(ctx,id,x,y,size=32){if(!ready)return;ctx.drawImage(atlases[current]||atlas,id%32*16,Math.floor(id/32)*16,16,16,Math.round(x),Math.round(y),size,size);}
  function makeTree(){
    const cv=document.createElement('canvas');cv.width=32;cv.height=48;
    const c=cv.getContext('2d');for(const [i,id] of [14,15,30,31,38,39].entries())tile(c,id,i%2*16,Math.floor(i/2)*16,16);
    // Only remove grass connected to the outside, never matching colours inside the canopy.
    const d=c.getImageData(0,0,32,48),seen=new Uint8Array(1536),queue=[0,31,1504,1535];
    const background=(i)=>{const r=d.data[i*4],g=d.data[i*4+1],b=d.data[i*4+2];return g>r+25&&b>r+18;};
    while(queue.length){const i=queue.pop();if(i<0||i>=1536||seen[i])continue;seen[i]=1;if(!background(i))continue;d.data[i*4+3]=0;const x=i%32,y=i>>5;if(x)queue.push(i-1);if(x<31)queue.push(i+1);if(y)queue.push(i-32);if(y<47)queue.push(i+32);}
    c.putImageData(d,0,0);return cv;
  }
  function tint(img,mode){const cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;const ctx=cv.getContext('2d');ctx.drawImage(img,0,0);const a=ctx.getImageData(0,0,cv.width,cv.height);for(let i=0;i<a.data.length;i+=4){const r=a.data[i],g=a.data[i+1],b=a.data[i+2],l=(r*.25+g*.55+b*.2)/255;if(g>r+4&&g>b+5){const col=mode===1?[83+l*137,40+l*112,40+l*61]:[53+l*125,57+l*98,101+l*130];for(let k=0;k<3;k++)a.data[i+k]=col[k];}else if(b>r+35&&b>g+10&&mode===1){a.data[i]=170+l*85;a.data[i+1]=45+l*160;a.data[i+2]=24+l*60;}}ctx.putImageData(a,0,0);return cv;}
  const R=H.Renderer.prototype;
  R.resize=function(){const rect=this.canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;this.w=rect.width;this.h=rect.height;const w=Math.ceil(this.w/2),h=Math.ceil(this.h/2);if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;}this.ctx.setTransform(.5,0,0,.5,0,0);this.ctx.imageSmoothingEnabled=false;};
  R.tree=function(o,b){if(!ready)return;const art=trees[current]||tree;this.ctx.drawImage(art,Math.round(o.x-32),Math.round(o.y-86),64,96);};
  R.rock=function(o,b){const art=H.BaseArt.propSprite(b.id==='ember'?2:b.id==='astral'?1:0,'rock',o.variant%3);this.ctx.drawImage(art,Math.round(o.x-art.width),Math.round(o.y-art.height*2+8),art.width*2,art.height*2);};
  R.supply=function(o,time){if(o.used)return;const art=H.BaseArt.propSprite(0,'chest');this.ctx.drawImage(art,Math.round(o.x-art.width),Math.round(o.y-art.height*2),art.width*2,art.height*2);};
  R.fountain=function(o,time){const art=H.BaseArt.propSprite(0,'spring',Math.floor(time*3)%3);this.ctx.save();this.ctx.globalAlpha=o.used?.5:1;this.ctx.drawImage(art,o.x-art.width,o.y-art.height*2,art.width*2,art.height*2);this.ctx.restore();};
  R.ground=function(world,b,time,left,top,right,bottom){const c=this.ctx;current=b.id==='ember'?1:b.id==='astral'?2:0;c.fillStyle='#73c5a4';c.fillRect(left,top,right-left,bottom-top);if(!ready)return;
    const path=(gx,gy)=>{const x=gx*32+16,y=gy*32+16;return(Math.abs(y-1184)<45&&x>220&&x<2070)||(Math.abs(x-1280)<45&&y>350&&y<1980);};
    const pond=(gx,gy)=>world.ponds.some(p=>((gx*32+16-p.x)/p.rx)**2+((gy*32+16-p.y)/p.ry)**2<1);
    for(let gy=Math.floor(top/32)-1;gy<=Math.ceil(bottom/32);gy++)for(let gx=Math.floor(left/32)-1;gx<=Math.ceil(right/32);gx++){
      const x=gx*32,y=gy*32;if(x<0||y<0||x>=H.SIZE||y>=H.SIZE){tile(c,194,x,y);continue;}
      const hash=((Math.imul(gx,374761393)^Math.imul(gy,668265263))>>>0)%100;
      let id=hash<20?8:hash<30?9:1;
      if(path(gx,gy)){const row=!path(gx,gy-1)?0:!path(gx,gy+1)?2:1,col=!path(gx-1,gy)?0:!path(gx+1,gy)?2:1;id=[208,209,210,216,217,218,224,225,226][row*3+col];}
      else if(hash===37||hash===38)id=4;else if(hash===46)id=19;
      tile(c,id,x,y);
      
    }
    // Pixel water and connected banks. Terrain is baked once, without per-frame clips.
    for(const p of world.ponds){const inside=(x,y)=>((x+8-p.x)/p.rx)**2+((y+8-p.y)/p.ry)**2<1;
      for(let y=Math.floor((p.y-p.ry)/16)*16;y<p.y+p.ry;y+=16)for(let x=Math.floor((p.x-p.rx)/16)*16;x<p.x+p.rx;x+=16){
        if(!inside(x,y))continue;const l=inside(x-16,y)?0:4,r=inside(x+16,y)?0:4,u=inside(x,y-16)?0:4,d=inside(x,y+16)?0:4;
        c.fillStyle=current===1?'#a77c53':'#c8c794';c.fillRect(x,y,16,16);
        c.fillStyle=current===1?'#cb533b':current===2?'#657db4':'#559eca';c.fillRect(x+l,y+u,16-l-r,16-u-d);
        if(u){c.fillStyle=current===1?'#ffd373':'#b2e5e5';c.fillRect(x+l,y+u,16-l-r,2);}
        if(!u&&!d&&((x/16+y/16)%3===0)){c.fillStyle=current===1?'#f18a50':'#78bddb';c.fillRect(x+4,y+8,8,2);}
      }
    }

  };
  const paintGround=R.ground,terrain=new WeakMap();
  R.ground=function(world,b,t,left,top,right,bottom){
    current=b.id==='ember'?1:b.id==='astral'?2:0;const c=this.ctx;
    c.fillStyle=current===1?'#7e6249':current===2?'#475574':'#426c4d';c.fillRect(left,top,right-left,bottom-top);
    if(!ready)return;let cached=terrain.get(world);
    if(!cached||cached.biome!==b.id){
      const cv=document.createElement('canvas');cv.width=cv.height=H.SIZE/2;const ctx=cv.getContext('2d');ctx.scale(.5,.5);ctx.imageSmoothingEnabled=false;
      paintGround.call({ctx},world,b,0,0,0,H.SIZE,H.SIZE);cached={canvas:cv,biome:b.id};terrain.set(world,cached);
    }
    const x=Math.max(0,Math.floor(left/2)*2),y=Math.max(0,Math.floor(top/2)*2),w=Math.min(H.SIZE,right)-x,h=Math.min(H.SIZE,bottom)-y;
    if(w>0&&h>0)c.drawImage(cached.canvas,x/2,y/2,w/2,h/2,x,y,w,h);
  };
  R.camp=function(o){if(!ready)return;this.ctx.drawImage(atlases[current],384,16,64,32,o.x-64,o.y-64,128,64);};
  const baseEffect=R.effect;R.effect=function(f,t){if(f.kind!=='impact'&&f.kind!=='blade')return baseEffect.call(this,f,t);const c=this.ctx,progress=1-f.life/f.maxLife;c.save();c.globalAlpha=Math.min(1,f.life*10);c.fillStyle=f.color;if(f.kind==='blade'){c.fillRect(f.x-3,f.y-10,6,16);c.fillRect(f.x-6,f.y,12,3);c.fillStyle='#fff9db';c.fillRect(f.x-1,f.y-9,2,11);}else{for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const x=Math.round((f.x+Math.cos(a)*f.radius*progress)/2)*2,y=Math.round((f.y+Math.sin(a)*f.radius*progress)/2)*2;c.fillRect(x,y,4,4);}}c.restore();};
})();
