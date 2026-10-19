/* Authentic 16px metatiles; see assets/terrain/README.md for provenance. */
(() => {
  const atlas=new Image();let ready=false,tree=null,current=0,atlases=[],trees=[];atlas.onload=()=>{ready=true;atlases=[atlas,tint(atlas,1),tint(atlas,2)];tree=makeTree();trees=[tree,tint(tree,1),tint(tree,2)];};atlas.src='assets/terrain/overworld.png';
  function tile(ctx,id,x,y,size=32){if(!ready)return;ctx.drawImage(atlases[current]||atlas,id%32*16,Math.floor(id/32)*16,16,16,Math.round(x),Math.round(y),size,size);}
  function makeTree(){const c=document.createElement('canvas');c.width=32;c.height=48;const x=c.getContext('2d');const cells=[28,29,30,31,36,37];for(let i=0;i<6;i++)tile(x,cells[i],i%2*16,Math.floor(i/2)*16,16);
    const colors=new Set(),t=document.createElement('canvas');t.width=t.height=16;const tc=t.getContext('2d');for(const id of [1,8,9]){tile(tc,id,0,0,16);const d=tc.getImageData(0,0,16,16).data;for(let i=0;i<d.length;i+=4)colors.add(d[i]+','+d[i+1]+','+d[i+2]);}
    const data=x.getImageData(0,0,32,48);for(let i=0;i<data.data.length;i+=4)if(colors.has(data.data[i]+','+data.data[i+1]+','+data.data[i+2]))data.data[i+3]=0;x.putImageData(data,0,0);return c;
  }
  function tint(img,mode){const cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;const ctx=cv.getContext('2d');ctx.drawImage(img,0,0);const a=ctx.getImageData(0,0,cv.width,cv.height);for(let i=0;i<a.data.length;i+=4){const r=a.data[i],g=a.data[i+1],b=a.data[i+2],l=(r*.25+g*.55+b*.2)/255;if(g>r+4&&g>b+5){const col=mode===1?[83+l*137,40+l*112,40+l*61]:[53+l*125,57+l*98,101+l*130];for(let k=0;k<3;k++)a.data[i+k]=col[k];}else if(b>r+35&&b>g+10&&mode===1){a.data[i]=170+l*85;a.data[i+1]=45+l*160;a.data[i+2]=24+l*60;}}ctx.putImageData(a,0,0);return cv;}
  const R=H.Renderer.prototype;
  R.resize=function(){const rect=this.canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;this.w=rect.width;this.h=rect.height;this.canvas.width=Math.ceil(this.w/2);this.canvas.height=Math.ceil(this.h/2);this.ctx.setTransform(.5,0,0,.5,0,0);this.ctx.imageSmoothingEnabled=false;};
  R.tree=function(o,b,time){if(!ready)return;const c=this.ctx;const scale=2;const w=tree.width*scale,h=tree.height*scale;c.drawImage(trees[current]||tree,Math.round(o.x-w/2),Math.round(o.y-h+12),w,h);};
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
    // A stepped 16px shoreline follows the pond shape, with an actual bank.
    for(const p of world.ponds){const inside=(x,y)=>((x+8-p.x)/p.rx)**2+((y+8-p.y)/p.ry)**2<1;for(let y=Math.floor((p.y-p.ry)/16)*16;y<p.y+p.ry;y+=16)for(let x=Math.floor((p.x-p.rx)/16)*16;x<p.x+p.rx;x+=16){if(!inside(x,y))continue;const l=inside(x-16,y)?0:4,r=inside(x+16,y)?0:4,u=inside(x,y-16)?0:4,d=inside(x,y+16)?0:4;c.fillStyle=current===1?'#b78858':current===2?'#b4b0ba':'#d8cc98';c.fillRect(x,y,16,16);c.save();c.beginPath();c.rect(x+l,y+u,16-l-r,16-u-d);c.clip();tile(c,303,Math.floor(x/32)*32,Math.floor(y/32)*32);c.restore();if(u){c.fillStyle=current===1?'#ffdb77':'#c5f3df';c.fillRect(x+l,y+u,16-l-r,2);}}}
    // The camp is a small Pokemon Center, assembled from the original metatiles.
    if(!world.beacons.length||world===this.previewWorld){const ids=[72,73,74,75,80,81,82,83,88,89,90,91,96,97,98,99];for(let i=0;i<ids.length;i++)tile(c,ids[i],1432+i%4*32,1030+Math.floor(i/4)*32);}
  };
  const baseEffect=R.effect;R.effect=function(f,t){if(f.kind!=='impact'&&f.kind!=='blade')return baseEffect.call(this,f,t);const c=this.ctx,progress=1-f.life/f.maxLife;c.save();c.globalAlpha=Math.min(1,f.life*10);c.fillStyle=f.color;if(f.kind==='blade'){c.fillRect(f.x-3,f.y-10,6,16);c.fillRect(f.x-6,f.y,12,3);c.fillStyle='#fff9db';c.fillRect(f.x-1,f.y-9,2,11);}else{for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const x=Math.round((f.x+Math.cos(a)*f.radius*progress)/2)*2,y=Math.round((f.y+Math.sin(a)*f.radius*progress)/2)*2;c.fillRect(x,y,4,4);}}c.restore();};
})();
