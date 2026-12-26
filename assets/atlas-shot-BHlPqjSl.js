import{t as e}from"./labApps-CaoTlbmt.js";var t=new Map,n=new Map,r=(e,t)=>Promise.race([e,new Promise(e=>setTimeout(()=>e(null),t))]);function i(n,i){let a=`${n}|${i}`,o=t.get(a);return o||(o=r(new Promise(t=>{let r=document.createElement(`iframe`);r.setAttribute(`aria-hidden`,`true`),r.tabIndex=-1,r.style.cssText=`position:fixed;left:-3000px;top:0;width:1280px;height:800px;border:0;visibility:hidden;pointer-events:none`,r.onload=()=>t(r),r.onerror=()=>t(null),r.src=`${e[n].src}?lang=${i}&theme=light`,document.body.appendChild(r)}),15e3),t.set(a,o)),o}async function a(){var e;let n=[...t.values()];t.clear();for(let t of n)(e=await t)==null||e.remove()}var o=(e,t)=>`(async()=>{let out=null;try{
 const m=MAPS.find(x=>x.i===${JSON.stringify(e)});await open(m);
 for(const k of[m.b,m.b+'_h',m.bg.startsWith('th:')?m.b+'_'+m.bg.slice(3):m.b])await need(k);
 // up to four signs lie on the map itself; a longer legend gets its own column beside a narrower map
 const rows=legend(m).filter(x=>x.l),full=rows.length<5,W=full?1920:1351,H=1080,b=base(m.b),r=m.v||[0,0,b.w,b.h],fit=Math.min(W/r[2],H/r[3]),cover=Math.max(W/b.w,H/b.h),z=fit*1.12<cover?fit:Math.max(fit,cover);
 const mid=(s,a,w,B)=>{const v=(s-w*z)/2-a*z;return B*z<=s?(s-B*z)/2:Math.min(0,Math.max(s-B*z,v))};
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#dcebf5';g.fillRect(0,0,W,H);
 const on={...st.on};Object.assign(st.on,{lab:1,gr:0});
 try{render(g,m,{k:z,x:mid(W,r[0],r[2],b.w),y:mid(H,r[1],r[3],b.h),fit:z}, W,H,2.1,1)}finally{Object.assign(st.on,on)}
 const bw=Math.min(W,Math.round(b.w*z)),bh=Math.min(H,Math.round(b.h*z));let sheet=c;if(bw<W-8||bh<H-8){sheet=document.createElement('canvas');sheet.width=bw;sheet.height=bh;sheet.getContext('2d').drawImage(c,-Math.round((W-bw)/2),-Math.round((H-bh)/2))}
 const s=2,lh=21*s,cols=rows.length>11&&rows.every(x=>String(x.l).length<15)?2:1,per=Math.ceil(rows.length/cols);let lg=null;
 if(rows.length){const q=document.createElement('canvas'),t=q.getContext('2d'),font=x=>(x.t==='h'?'600 ':'500 ')+13*s+'px Inter, "Segoe UI", Arial, sans-serif';
  const wrap=x=>{t.font=font(x);const o=[];let a='';for(const w of String(x.l).split(' ')){if(a&&t.measureText(a+' '+w).width>195*s){o.push(a);a=w}else a=a?a+' '+w:w}o.push(a);return o};
  const parts=[];for(let i=0;i<cols;i++)parts.push(rows.slice(i*per,(i+1)*per).map(x=>({x,l:wrap(x)})));
  const width=p=>Math.max(...p.map(({x,l})=>{t.font=font(x);return(x.t==='h'?0:34*s)+Math.max(...l.map(y=>t.measureText(y).width))}));
  const ws=parts.map(width),hh=Math.max(...parts.map(p=>p.reduce((a,y)=>a+lh+(y.l.length-1)*16*s,0)));
  q.width=Math.ceil(ws.reduce((a,x)=>a+x,0)+(cols-1)*22*s+28*s);q.height=Math.ceil(hh+20*s);
  t.fillStyle='rgba(255,255,255,.96)';t.beginPath();t.roundRect?t.roundRect(0,0,q.width,q.height,10*s):t.rect(0,0,q.width,q.height);t.fill();
  let x0=14*s;parts.forEach((p,i)=>{let y=10*s+lh/2;for(const {x,l} of p){if(x.t!=='h')sw(t,x,x0,y,s);t.font=font(x);t.fillStyle='#1d2a26';t.textAlign='left';t.textBaseline='middle';l.forEach((e,j)=>t.fillText(e,x0+(x.t==='h'?0:34*s),y+j*16*s));y+=lh+(l.length-1)*16*s}x0+=ws[i]+22*s});
  lg={src:q.toDataURL('image/png'),w:q.width,h:q.height}}
 let so='';try{so=[].concat(src(m)).join(', ')}catch{}
 out={map:sheet.toDataURL('image/jpeg',.86),w:sheet.width,h:sheet.height,legend:lg||undefined,source:so}}catch(e){console.info('[atlas]',e)}
 parent[${JSON.stringify(t)}]?.(out)})()`;function s(e,t,a){let s=a===`ru`||a===`en`?a:`kk`,c=`${e}|${t}|${s}`,l=n.get(c);return l||(l=(async()=>{let a=await i(e,s),l=a==null?void 0:a.contentDocument;if(!a||!l)return null;let u=`__atlas_${n.size}_${t}`,d=window,f=await r(new Promise(e=>{d[u]=e;let n=l.createElement(`script`);n.textContent=o(t,u),l.body.appendChild(n),n.remove()}),25e3);return delete d[u],f||n.delete(c),f})().catch(()=>null),n.set(c,l)),l}export{s as atlasShot,a as closeAtlases};