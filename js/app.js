/* =========================================================
   CONFIG
   ========================================================= */
const TRANSFORMERS_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1'; // pinned: the word-timing fix below is made for this version

/* =========================================================
   CAPTION ENGINE (shared by preview, gallery and export)
   ========================================================= */
const CATEGORIES=['All','★ Favorites','Viral & Creator','Kinetic','Highlight & Karaoke','Premium & Editorial','Creative','Clean & Pro'];
/* 26 presets. Batch 2 audit: "Progressive Reveal" merged into Condensed Reveal; "Luxury Serif" merged into Golden Editorial / Neon Editorial. */
const GOLD=['#fff6c4','#f7c948','#b7791f','#ffe58a'];
const PRESETS={
  /* ---- Batch 1 (approved) ---- */
  punch:     {label:'Punch',            cat:'Viral & Creator',     mode:'active', effect:'pop',      font:'Montserrat',     weight:900, text:'#ffffff', hi:'#ffd60a', out:'#000000', box:'#000000', outline:9, shadow:true,  upper:true,  size:7.5},
  popup:     {label:'Pop Up',           cat:'Viral & Creator',     mode:'reveal', effect:'bounce',   font:'Poppins',        weight:800, text:'#ffffff', hi:'#4ade80', out:'#000000', box:'#000000', outline:8, shadow:true,  upper:true,  size:7.5},
  rise:      {label:'Rise',             cat:'Kinetic',             mode:'reveal', effect:'slide',    font:'Poppins',        weight:800, text:'#ffffff', hi:'#38bdf8', out:'#000000', box:'#000000', outline:6, shadow:true,  upper:false, size:7},
  typewriter:{label:'Typewriter',       cat:'Kinetic',             mode:'reveal', effect:'type',     font:'JetBrains Mono', weight:700, text:'#ffffff', hi:'#fbbf24', out:'#000000', box:'#0b0f1a', outline:0, shadow:false, upper:false, size:5.5, fx:{typebg:true}},
  sweep:     {label:'Karaoke Sweep',    cat:'Highlight & Karaoke', mode:'karaoke',effect:'none',     font:'Montserrat',     weight:800, text:'#ffffff', hi:'#22d3ee', out:'#000000', box:'#000000', outline:7, shadow:true,  upper:true,  size:7},
  marker:    {label:'Highlighter',      cat:'Highlight & Karaoke', mode:'box',    effect:'highlight',font:'Montserrat',     weight:800, text:'#ffffff', hi:'#111111', out:'#000000', box:'#facc15', outline:7, shadow:false, upper:true,  size:7},
  editorial: {label:'Editorial',        cat:'Premium & Editorial', mode:'active', effect:'fade',     font:'Inter',          weight:600, text:'#ffffff', hi:'#fcd34d', out:'#000000', box:'#000000', outline:2.5, shadow:true,  upper:false, size:6.5, fx:{accent:'Playfair Display'}},
  cinema:    {label:'Cinema',           cat:'Premium & Editorial', mode:'phrase', effect:'fade',     font:'Montserrat',     weight:600, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#000000', outline:4, shadow:true,  upper:true,  size:5,   fx:{tracking:0.16}},
  neon:      {label:'Neon Pulse',       cat:'Creative',            mode:'active', effect:'scale',    font:'Bebas Neue',     weight:400, text:'#e0e7ff', hi:'#39ff14', out:'#05070f', box:'#000000', outline:3, shadow:false, upper:true,  size:10,  glow:0.5, fx:{pulse:true}},
  pill:      {label:'Clean Pill',       cat:'Clean & Pro',         mode:'phrase', effect:'none',     font:'Inter',          weight:700, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#000000', outline:0, shadow:false, upper:false, size:5.5, fx:{pill:true}},
  /* ---- Batch 2 ---- */
  single:    {label:'Single Word Impact',cat:'Viral & Creator',    mode:'single', effect:'pop',      font:'Anton',          weight:400, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#000000', outline:10,shadow:true,  upper:true,  size:13},
  slam:      {label:'Kinetic Slam',     cat:'Viral & Creator',     mode:'active', effect:'slam',     font:'Anton',          weight:400, text:'#ffffff', hi:'#ff3b30', out:'#000000', box:'#000000', outline:9, shadow:true,  upper:true,  size:9},
  goldimpact:{label:'Golden Impact',    cat:'Viral & Creator',     mode:'reveal', effect:'slam',     font:'Anton',          weight:400, text:'#f7c948', hi:'#f7c948', out:'#2b1d00', box:'#000000', outline:7, shadow:true,  upper:true,  size:10.5, grad:GOLD},
  condensed: {label:'Condensed Reveal', cat:'Kinetic',             mode:'reveal', effect:'slide',    font:'Oswald',         weight:700, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#000000', outline:0, shadow:true,  upper:true,  size:8.5, fx:{ghost:true}},
  vstack:    {label:'Vertical Stack',   cat:'Kinetic',             mode:'reveal', effect:'slideX',   font:'Anton',          weight:400, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#000000', outline:0, shadow:true,  upper:true,  size:10,  align:'left', layout:'stack', grad:['#ffffff','#b8b8b8']},
  powerstack:{label:'Power Stack',      cat:'Kinetic',             mode:'reveal', effect:'scale',    font:'Montserrat',     weight:900, text:'#ffffff', hi:'#f59e0b', out:'#000000', box:'#000000', outline:8, shadow:true,  upper:true,  size:7.5, layout:'stack', key:{scale:1.55, useHi:true}},
  spotlight: {label:'Word Spotlight',   cat:'Highlight & Karaoke', mode:'box',    effect:'glide',    font:'Poppins',        weight:800, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#2563eb', outline:6, shadow:false, upper:false, size:7},
  underflow: {label:'Underline Flow',   cat:'Highlight & Karaoke', mode:'active', effect:'underflow',font:'Montserrat',     weight:800, text:'#ffffff', hi:'#f59e0b', out:'#000000', box:'#000000', outline:6, shadow:true,  upper:false, size:7},
  goldedit:  {label:'Golden Editorial', cat:'Premium & Editorial', mode:'phrase', effect:'fade',     font:'Montserrat',     weight:800, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#000000', outline:0, shadow:true,  upper:false, size:5.5, layout:'hero', key:{font:'DM Serif Display', weight:400, italic:true, scale:2.4, upper:false, grad:['#ffe14d','#ff7a00'], pop:true}},
  hero:      {label:'Hero Keyword',     cat:'Premium & Editorial', mode:'phrase', effect:'fade',     font:'Inter',          weight:700, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#000000', outline:0, shadow:true,  upper:false, size:5,   layout:'hero', key:{font:'Anton', weight:400, scale:2.8, upper:true, pop:true}},
  neonedit:  {label:'Neon Editorial',   cat:'Premium & Editorial', mode:'phrase', effect:'fade',     font:'Montserrat',     weight:800, text:'#ffffff', hi:'#39ff14', out:'#000000', box:'#000000', outline:0, shadow:true,  upper:false, size:5.5, layout:'hero', key:{font:'DM Serif Display', weight:400, italic:true, scale:2.4, upper:false, color:'#39ff14', glow:true, pop:true}},
  comic:     {label:'Comic Burst',      cat:'Creative',            mode:'reveal', effect:'burst',    font:'Bangers',        weight:400, text:'#ffffff', hi:'#ffe14d', out:'#000000', box:'#d62828', outline:9, shadow:false, upper:true,  size:9.5, fx:{slab:true}},
  warm:      {label:'Warm Gradient',    cat:'Creative',            mode:'active', effect:'scale',    font:'Nunito',         weight:900, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#000000', outline:0, shadow:true,  upper:false, size:8,   hgrad:['#ff8a1f','#fff1d6']},
  glass:     {label:'Glass Caption',    cat:'Clean & Pro',         mode:'phrase', effect:'fade',     font:'Poppins',        weight:700, text:'#ffffff', hi:'#ffffff', out:'#000000', box:'#ffffff', outline:0, shadow:true,  upper:false, size:5.5, fx:{glass:true}},
  news:      {label:'News Flash',       cat:'Clean & Pro',         mode:'active', effect:'color',    font:'Barlow Condensed',weight:700,text:'#ffffff', hi:'#ffd60a', out:'#000000', box:'#c1121f', outline:0, shadow:false, upper:true,  size:6.5, align:'left', fx:{newsbar:true}},
  softbold:  {label:'Soft Bold',        cat:'Clean & Pro',         mode:'active', effect:'slide',    font:'Nunito',         weight:900, text:'#e5e7eb', hi:'#ffffff', out:'#000000', box:'#000000', outline:0, shadow:true,  upper:false, size:8,   glow:0, fx:{soft:true}}
};
const STYLE_KEYS=['mode','effect','font','weight','text','hi','out','box','outline','shadow','upper','size'];
function presetDefaults(k){ const p=PRESETS[k], o={preset:k, fx:{...(p.fx||{})}, align:p.align||'center', layout:p.layout||'flow', key:p.key?{...p.key}:null, grad:p.grad||null, hgrad:p.hgrad||null, glow:p.glow||0};
  STYLE_KEYS.forEach(x=>o[x]=p[x]); return o; }
function defaultStyle(){ return {...presetDefaults('punch'), posY:80, safe:true}; }

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const easeOut=x=>1-Math.pow(1-clamp(x,0,1),3);
function spring(t){ return t<=0?0:1-Math.exp(-11*t)*Math.cos(24*t); }
function fontWeightFor(f,w){ if(['Anton','Bebas Neue','Bangers','DM Serif Display'].includes(f)) return 400; if(f==='Playfair Display'||f==='JetBrains Mono'||f==='Oswald') return 700; if(f==='Poppins') return clamp(w,700,800); if(f==='Barlow Condensed') return clamp(w,700,800); return w; }
function cssFont(f,w,px,it){ return (it?'italic ':'')+fontWeightFor(f,w)+' '+px.toFixed(1)+'px "'+f+'", Inter, sans-serif'; }
function rrect(c,x,y,w,h,r){ r=Math.max(0,Math.min(r,h/2,w/2)); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function hexRgb(h){ h=(h||'#000').replace('#',''); if(h.length===3) h=h.split('').map(x=>x+x).join(''); const n=parseInt(h,16); return [n>>16&255,n>>8&255,n&255]; }
function hexA(h,a){ const [r,g,b]=hexRgb(h); return 'rgba('+r+','+g+','+b+','+a+')'; }
function mix(a,b,p){ const A=hexRgb(a),B=hexRgb(b); return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*p)).join(',')+')'; }
function measureW(c,txt,fs,tr){ return c.measureText(txt).width+(tr?tr*fs*Math.max(0,[...txt].length-1):0); }
function drawTracked(c,txt,cx,y,fs,tr,mode){
  if(!tr){ c.textAlign='center'; mode==='stroke'?c.strokeText(txt,cx,y):c.fillText(txt,cx,y); return; }
  let x=cx-measureW(c,txt,fs,tr)/2; c.textAlign='left';
  for(const ch of txt){ mode==='stroke'?c.strokeText(ch,x,y):c.fillText(ch,x,y); x+=c.measureText(ch).width+tr*fs; }
}
function paintText(c,txt,cx,y,o){
  c.save(); c.font=o.font; c.textBaseline='middle'; c.lineJoin='round'; c.miterLimit=2; c.globalAlpha*=(o.alpha==null?1:o.alpha);
  if(o.shadow){ c.shadowColor=o.shadowColor||'rgba(0,0,0,0.6)'; c.shadowBlur=o.shadowBlur!=null?o.shadowBlur:o.fs*0.2; c.shadowOffsetY=o.shadowY!=null?o.shadowY:o.fs*0.06; }
  if(o.outline>0){ c.strokeStyle=o.outColor; c.lineWidth=o.outline; drawTracked(c,txt,cx,y,o.fs,o.track,'stroke'); if(!o.keepShadow) c.shadowColor='transparent'; }
  c.fillStyle=o.fill; drawTracked(c,txt,cx,y,o.fs,o.track,'fill'); c.restore();
}
function captionRegion(W,H,st){ if(!st.safe) return {x:0,y:0,w:W,h:H}; const rw=Math.min(W,H*4/5), rh=Math.min(H,W*5/4); return {x:(W-rw)/2,y:(H-rh)/2,w:rw,h:rh}; }

/* keyword emphasis: manual (word.k) first, otherwise automatic */
const STOP=new Set('a an the to of and or but is are was were be been am i you your we our they them he she it its in on at for with as by from this that these those my me so do does did not no yes just very really can will would should could have has had than then there here what when where who how why ang ng sa mga na at ay ko mo si ni kay ito iyan yan yung yun lang po ba pa din rin naman kasi kung para may mayroon wala hindi oo ikaw ako siya kami tayo sila natin namin nila niya nga e eh'.split(' '));
function keyIndex(words){ const m=words.findIndex(w=>w.k); if(m>=0) return m; let best=-1,bs=-99;
  words.forEach((w,i)=>{ const cl=w.t.toLowerCase().replace(/[^\p{L}\p{N}]/gu,''); if(!cl) return; const s=cl.length+(STOP.has(cl)?-8:0)+(/[!?]/.test(w.t)?3:0)+(/\p{Lu}{2,}/u.test(w.t)?2:0)+i*0.01; if(s>bs){ bs=s; best=i; } }); return best; }

function wordSpec(st,isKey){
  const k=isKey&&st.key?st.key:null;
  return { font:k&&k.font||st.font, weight:k&&k.weight||st.weight, italic:!!(k&&k.italic), scale:k&&k.scale||1, upper:k&&k.upper!=null?k.upper:st.upper, k };
}
function layoutCaption(c,W,H,words,st,keyI){
  const R=captionRegion(W,H,st), fx=st.fx||{}, tr=fx.tracking||0, layout=st.layout||'flow', align=st.align||'center';
  let fs=st.size/100*Math.min(W,H)*(W<H?1.35:1);
  const maxW=R.w*(fx.newsbar?0.84:0.88);
  const items=words.map((w,i)=>{ const sp=wordSpec(st,i===keyI); return {src:w, i, isKey:i===keyI, sp, txt: sp.upper?w.t.toUpperCase():w.t}; });
  const tightFonts=['Anton','Oswald','Bebas Neue','Barlow Condensed','Bangers'];
  let lines=[], gap=0, heights=[], totalH=0;
  for(let pass=0;pass<12;pass++){
    gap=fs*0.3;
    items.forEach(w=>{ const f=fs*w.sp.scale; c.font=cssFont(w.sp.font,w.sp.weight,f,w.sp.italic); let ww=measureW(c,w.txt,f,tr);
      if(fx.accent){ c.font=cssFont(fx.accent,700,f*1.08,true); ww=Math.max(ww,c.measureText(w.txt).width); }
      w.fs=f; w.font=cssFont(w.sp.font,w.sp.weight,f,w.sp.italic); w.w=ww*1.04+(st.outline*(f/60)*1.6)+(w.sp.italic?f*0.12:0); });
    let segs;
    if(layout==='stack') segs=items.map(w=>[w]);
    else if(layout==='hero' && keyI>=0) segs=[items.slice(0,keyI),[items[keyI]],items.slice(keyI+1)].filter(s=>s.length);
    else segs=[items];
    lines=[];
    segs.forEach(seg=>{ let L=[], lw=0; seg.forEach(w=>{ const add=(L.length?gap:0)+w.w; if(L.length&&lw+add>maxW){ lines.push(L); L=[w]; lw=w.w; } else { L.push(w); lw+=add; } }); if(L.length) lines.push(L); });
    heights=lines.map(L=>{ const m=Math.max(...L.map(w=>w.fs)); const tight=L.every(w=>tightFonts.includes(w.sp.font)); return m*(layout==='stack'?(tight?1.0:1.08):(tight?1.12:(L.some(w=>w.sp.italic)||fx.accent?1.14:1.12))); });
    totalH=heights.reduce((a,b)=>a+b,0);
    const widest=Math.max(...lines.map(L=>L.reduce((a,w,i)=>a+w.w+(i?gap:0),0)));
    if(widest<=maxW && totalH<=R.h*0.8) break;
    fs*=0.9;
  }
  /* keep room for scale/bounce/glow/outline so nothing touches the frame or safe-zone edge */
  const big=Math.max(fs,...items.map(w=>w.fs)), fxRoom=(st.effect==='slam'?0.6:st.effect==='bounce'||st.effect==='pop'?0.35:0.22)+(st.glow?0.35:0)+(fx.newsbar?0.45:0);
  const margin=big*fxRoom+st.outline*(big/60)*1.6+big*0.1;
  let cy=R.y+(st.posY/100)*R.h; cy=clamp(cy,R.y+totalH/2+margin,R.y+R.h-totalH/2-margin);
  let y=cy-totalH/2;
  const out=lines.map((L,li)=>{ const lw=L.reduce((a,w,i)=>a+w.w+(i?gap:0),0), lh=heights[li];
    let x= align==='left'? R.x+(R.w-maxW)/2 : align==='right'? R.x+R.w-(R.w-maxW)/2-lw : W/2-lw/2;
    const ly=y+lh/2; y+=lh;
    return { x0:x, w:lw, y:ly, h:lh, words:L.map(w=>{ const o=w; o.x=x; o.cx=x+w.w/2; o.y=ly; o.lineX=null; x+=w.w+gap; return o; }) }; });
  out.forEach(l=>l.words.forEach(w=>{ w.lineX=l.x0; w.lineW=l.w; }));
  return {fs, lines:out, cy, R, totalH, items};
}

function renderCaption(c,W,H,cap,t,st){
  const fx=st.fx||{}, mode=st.mode, eff=st.effect;
  let words=cap.words, keyI=(st.key||st.layout==='hero')?keyIndex(words):-1;
  if(mode==='single'){ const aw=words.find(w=>t>=w.s&&t<w.e)||words.filter(w=>w.s<=t).pop()||words[0]; keyI=words.indexOf(aw)===keyI?0:-1; words=[aw]; }
  const L=layoutCaption(c,W,H,words,st,keyI), fs=L.fs, ac=t-cap.start;
  const items=L.lines.flatMap(l=>l.words);
  const activeIt=items.find(w=>t>=w.src.s&&t<w.src.e);
  c.save();
  /* caption-level entrance + shake */
  let cs=1, ca=1, cdy=0, cdx=0;
  if(mode!=='reveal' && mode!=='single'){
    if(eff==='pop'||eff==='bounce'||eff==='scale'||eff==='slam') cs=0.84+0.16*spring(ac);
    else if(eff==='slide'){ const p=easeOut(ac/0.25); ca=p; cdy=(1-p)*fs*0.4; }
    else { ca=easeOut(ac/(fx.tracking?0.45:0.22)); if(fx.pill||fx.glass) cdy=(1-ca)*fs*0.3; }
  }
  if(eff==='slam' && activeIt){ const a=t-activeIt.src.s; const k=Math.exp(-a*16); cdx=Math.sin(a*95)*fs*0.06*k; cdy+=Math.cos(a*80)*fs*0.04*k; }
  c.globalAlpha=ca; c.translate(W/2+cdx,L.cy+cdy); c.scale(cs,cs); c.translate(-W/2,-L.cy);

  /* line / caption backgrounds */
  L.lines.forEach(line=>{
    const px=fs*0.42, top=line.y-line.h*0.47, hh=line.h*0.94;
    if(fx.pill){ c.fillStyle=hexA(st.box,0.62); rrect(c,line.x0-px,top,line.w+px*2,hh,fs*0.45); c.fill(); }
    if(fx.typebg){ const vis=line.words.filter(w=>t>=w.src.s); if(vis.length){ const l=vis[vis.length-1]; c.fillStyle=hexA(st.box,0.88); rrect(c,line.x0-px,top,l.x+l.w-line.x0+px*2,hh,fs*0.15); c.fill(); } }
    if(fx.glass){ const x=line.x0-px*1.2, w=line.w+px*2.4; c.save(); rrect(c,x,top,w,hh,fs*0.5); c.clip();
      const m=c.getTransform(); if(cs===1 && 'filter' in c){ try{ c.filter='blur('+Math.round(fs*0.35)+'px)'; c.setTransform(1,0,0,1,0,0); c.drawImage(c.canvas,0,0); }catch(e){} c.filter='none'; c.setTransform(m); }
      c.fillStyle=hexA(st.box,0.16); c.fillRect(x,top,w,hh); c.restore(); c.save(); c.strokeStyle=hexA('#ffffff',0.45); c.lineWidth=Math.max(1,fs*0.04); rrect(c,x,top,w,hh,fs*0.5); c.stroke(); c.restore(); }
    if(fx.slab){ const vis=line.words.filter(w=>t>=w.src.s-0.05); if(vis.length){ const p=easeOut((t-line.words[0].src.s+0.05)/0.18), l=vis[vis.length-1], w=l.x+l.w-line.x0+px*2;
      c.save(); c.translate(line.x0-px+w/2,line.y); c.rotate(-0.035); c.scale(0.6+0.4*p,0.6+0.4*p); c.fillStyle=st.box; c.strokeStyle='#000'; c.lineWidth=fs*0.09; rrect(c,-w/2,-hh/2,w,hh,fs*0.18); c.fill(); c.stroke(); c.restore(); } }
  });
  if(fx.newsbar){ const p=easeOut(ac/0.28), first=L.lines[0], last=L.lines[L.lines.length-1], x=L.R.x+(L.R.w-L.R.w*0.84)/2-fs*0.6, w=L.R.w*0.84+fs*1.2, top=first.y-first.h*0.6, h=last.y+last.h*0.6-top;
    c.save(); c.beginPath(); c.rect(x,top-fs,w*p,h+fs*2); c.clip(); c.fillStyle=st.box; c.fillRect(x,top,w,h); c.fillStyle=st.hi; c.fillRect(x,top,fs*0.22,h); c.fillStyle='rgba(0,0,0,0.25)'; c.fillRect(x,top+h-fs*0.12,w,fs*0.12); c.restore(); }
  /* gliding spotlight / underline (moves from word to word) */
  if((eff==='glide'||eff==='underflow') && activeIt){
    const idx=items.indexOf(activeIt), prev=items[idx-1]||activeIt, p=easeOut((t-activeIt.src.s)/0.14);
    const lx=prev.x+(activeIt.x-prev.x)*p, lw=prev.w+(activeIt.w-prev.w)*p, ly=prev.y+(activeIt.y-prev.y)*p, f=activeIt.fs;
    c.fillStyle= eff==='glide'?st.box:st.hi;
    if(eff==='glide'){ rrect(c,lx-f*0.08,ly-f*0.58,lw+f*0.16,f*1.16,f*0.28); c.fill(); }
    else { rrect(c,lx+f*0.05,ly+f*0.52,lw-f*0.1,f*0.12,f*0.06); c.fill(); }
  }

  items.forEach(w=>{
    const s=w.src.s, e=w.src.e, aw=t-s, active=t>=s&&t<e, spoken=t>=s, pw=clamp((t-s)/Math.max(0.01,e-s),0,1), f=w.fs;
    const entering=mode==='reveal'||mode==='single';
    if(mode==='reveal' && t<s-0.05 && !fx.ghost) return;
    const ghost = fx.ghost && mode==='reveal' && t<s-0.05;
    const emph=(mode==='active'||mode==='box'||mode==='reveal'||mode==='single')&&active;
    let fill=st.text, sc=1, rot=0, dy=0, dx=0, alpha=1;
    if(mode==='karaoke'&&spoken&&!active) fill=st.hi;
    if(emph) fill=st.hi;
    if(mode==='box'&&!active) fill=st.text;
    if(mode==='phrase') fill=st.text;
    const a=aw+(entering?0.05:0);
    if(!ghost) switch(eff){
      case 'pop':    if(entering){ sc=spring(a); } else if(emph){ sc=1+0.17*spring(aw); rot=-0.035*spring(aw); } else if(spoken&&mode!=='phrase'){ sc=1+0.17*(1-easeOut((t-e)/0.12)); } break;
      case 'bounce': if(entering){ const sp=spring(a); sc=sp; dy=-(1-Math.min(1,sp))*f*0.3; rot=(1-Math.min(1,sp))*-0.12; } else if(emph){ dy=-f*0.2*Math.sin(Math.PI*clamp(aw/0.28,0,1)); } break;
      case 'scale':  if(entering){ sc=0.5+0.5*easeOut(a/0.18); } else if(emph){ sc=1+0.12*easeOut(aw/0.15); } break;
      case 'slide':  if(entering){ const p=easeOut(a/0.3); dy=(1-p)*f*0.7; alpha=p; } else if(emph){ dy=-easeOut(aw/0.15)*f*0.08; } else if(mode==='active'&&!spoken){ alpha=0.92; } break;
      case 'slideX': if(entering){ const p=easeOut(a/0.28); dx=-(1-p)*f*1.2; alpha=p; } break;
      case 'fade':   if(entering){ alpha=easeOut(a/0.22); } else if(mode!=='phrase'){ alpha=emph?0.45+0.55*easeOut(aw/0.2):(spoken?0.95:0.72); } else alpha=fx.tracking?(active?1:(spoken?0.85:0.6)):1; break;
      case 'rotate': if(entering){ const sp=spring(a); sc=Math.min(1.1,sp); rot=(1-Math.min(1,sp))*-0.35; } else if(emph){ rot=-0.07*spring(aw); sc=1+0.08*spring(aw); } break;
      case 'color':  if(emph){ fill=mix(st.text,st.hi,easeOut(aw/0.18)); } break;
      case 'slam':   if(entering||emph){ const p=easeOut(a/0.16); sc=1+0.6*(1-p); alpha=clamp(a/0.06,0,1); if(!entering && aw<0) { sc=1; alpha=1; } } break;
      case 'burst':  { const tilt=(w.i%2?1:-1); if(entering){ const sp=spring(a); sc=sp; rot=tilt*(0.04+0.2*(1-Math.min(1,sp))); } else rot=tilt*0.04; } break;
    }
    if(w.isKey && w.sp.k && w.sp.k.pop){ sc*= spoken ? 0.9+0.1*spring(aw)+0.04*(1-easeOut((t-s)/0.3)) : 0.9; }
    if(ghost){ alpha=0.16; }
    sc=Math.min(sc,(L.R.w*0.96)/Math.max(1,w.w)); /* never let an animated word grow past the frame / safe zone */
    const k=w.sp.k;
    if(k&&k.useHi) fill=st.hi;
    if(k&&k.color) fill=k.color;
    c.save(); c.translate(w.cx+dx,w.y+dy); c.rotate(rot); c.scale(sc,sc);
    /* gradients (local coordinates) */
    const grad=(k&&k.grad)||st.grad;
    if(grad){ const g=c.createLinearGradient(0,-f*0.5,0,f*0.5); grad.forEach((col,i)=>g.addColorStop(i/(grad.length-1),col)); fill=g; }
    else if(st.hgrad){ const g=c.createLinearGradient(w.lineX-w.cx,0,w.lineX+w.lineW-w.cx,0); g.addColorStop(0,st.hgrad[0]); g.addColorStop(1,st.hgrad[1]); fill=g; }
    const base={font:w.font, fs:f, outline:st.outline*(f/60)*1.6, outColor:st.out, shadow:st.shadow, fill, track:fx.tracking?fx.tracking*easeOut(ac/0.7):0, alpha};
    if(st.shadow && !(st.outline>0)){ base.shadowColor='rgba(0,0,0,0.78)'; base.shadowBlur=f*0.32; base.shadowY=f*0.05; } /* no outline: stronger soft shadow keeps text readable on bright footage */
    if(fx.pill) Object.assign(base,{outline:0,shadow:false,alpha:active?1:0.8});
    if(fx.glass) Object.assign(base,{alpha:(active?1:0.82)*alpha,shadowBlur:f*0.25});
    c.font=w.font; const tw=c.measureText(w.txt).width;
    if((mode==='box'&&active&&eff!=='glide')||(eff==='highlight'&&emph)){ const p=eff==='highlight'?easeOut(aw/0.16):1, px=f*0.16, h=f*1.08; c.save(); c.rotate(eff==='highlight'?-0.03:0);
      c.fillStyle=st.box; rrect(c,-tw/2-px,-h/2,(tw+px*2)*p,h,f*0.14); c.fill(); c.restore(); base.outline=0; base.shadow=false; }
    if(mode==='box'&&active&&eff==='glide'){ base.outline=0; base.shadow=false; }
    if(eff==='underline'&&(emph||(mode==='karaoke'&&active))){ const p=easeOut(aw/0.2); c.fillStyle=st.hi; rrect(c,-tw/2,f*0.5,tw*p,f*0.11,f*0.05); c.fill(); }
    const glowColor=(k&&k.glow)?(k.color||st.hi):st.hi, glow=(k&&k.glow)?0.55:(st.glow||0);
    if(eff==='type'){
      const chars=[...w.txt], n=t>=e?chars.length:Math.max(1,Math.ceil(chars.length*clamp(pw*1.6,0,1))), part=chars.slice(0,n).join('');
      c.textBaseline='middle'; c.textAlign='left'; c.fillStyle=fill; c.globalAlpha*=alpha; c.fillText(part,-tw/2,0);
      if(active&&Math.floor(t*3)%2===0){ c.fillStyle=st.hi; c.fillRect(-tw/2+c.measureText(part).width+f*0.06,-f*0.45,f*0.09,f*0.9); }
    } else if(fx.accent&&emph){
      paintText(c,w.txt,0,-f*0.02,{...base,font:cssFont(fx.accent,700,f*1.08,true)});
    } else if(glow>0 && (emph||!fx.pulse||(k&&k.glow))){
      const g=fx.pulse?glow*(0.8+0.5*Math.sin(t*14)):glow;
      paintText(c,w.txt,0,0,{...base,shadow:true,shadowColor:glowColor,shadowBlur:f*g,shadowY:0,keepShadow:true});
      paintText(c,w.txt,0,0,{...base,outline:0,shadow:true,shadowColor:glowColor,shadowBlur:f*g*0.5,shadowY:0});
    } else if(fx.pulse){
      paintText(c,w.txt,0,0,{...base,alpha:0.85*alpha,shadow:true,shadowColor:hexA(st.hi,0.35),shadowBlur:f*0.18,shadowY:0,keepShadow:true});
    } else {
      if(fx.soft) paintText(c,w.txt,0,0,{...base,shadowColor:'rgba(0,0,0,0.9)',shadowBlur:f*0.5,shadowY:f*0.04,keepShadow:true});
      paintText(c,w.txt,0,0,base);
      if(mode==='karaoke'&&active){ c.save(); c.beginPath(); c.rect(-tw/2-base.outline,-f,(tw+base.outline*2)*pw,f*2); c.clip(); paintText(c,w.txt,0,0,{...base,fill:st.hi,shadow:false}); c.restore(); }
    }
    c.restore();
  });
  c.restore();
}

/* =========================================================
   STATE + UTIL
   ========================================================= */
let project=null, videoBlob=null, videoURL=null, rafId=0, exporting=false;
let audioCtx=null, srcNode=null, outGain=null, recDest=null;
const $=id=>document.getElementById(id);
const video=$('video'), canvas=$('canvas'), ctx=canvas.getContext('2d');
function newProject(name){ return { id:'p'+Date.now(), name:name||'Untitled', updated:Date.now(), captions:[], style:defaultStyle(), wpl:'auto', aspect:'9:16', fit:'blur', timing:'' }; }
function toast(m,ms){ const t=$('toast'); t.textContent=m; t.classList.remove('hidden'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.add('hidden'),ms||2600); }
function fmt(t){ if(!isFinite(t)) t=0; return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'); }
function stamp(t,sep){ t=Math.max(0,t); const ms=Math.round(t*1000); const h=Math.floor(ms/3600000), m=Math.floor(ms%3600000/60000), s=Math.floor(ms%60000/1000), r=ms%1000;
  return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+sep+String(r).padStart(3,'0'); }
function download(name,data,type){ const b=data instanceof Blob?data:new Blob([data],{type:type||'text/plain'}); const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},4000); }
function baseName(){ return (project&&project.name?project.name:'video').replace(/\.[^.]+$/,'').replace(/[^\w\- ]+/g,'').trim()||'video'; }
function openModal(id){ $(id).classList.remove('hidden'); }
function closeModals(){ document.querySelectorAll('.modal').forEach(m=>m.classList.add('hidden')); }
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeModals));
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{ if(e.target===m) closeModals(); }));
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModals(); });

/* theme */
function applyTheme(mode){
  const dark = mode==='dark' || (mode==='system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme',dark?'dark':'light'); document.documentElement.setAttribute('data-theme-mode',mode);
  document.querySelector('meta[name=theme-color]').setAttribute('content',dark?'#0F172A':'#F8FAFC');
  try{ localStorage.setItem('gcm_theme',mode); }catch(e){}
}
$('themeSel').value=document.documentElement.getAttribute('data-theme-mode')||'light';
$('themeSel').addEventListener('change',e=>applyTheme(e.target.value));
try{ matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{ if($('themeSel').value==='system') applyTheme('system'); }); }catch(e){}


/* =========================================================
   STORAGE (IndexedDB)
   ========================================================= */
const DB={ db:null,
  open(){ return new Promise((res,rej)=>{ if(this.db) return res(this.db); let r; try{ r=indexedDB.open('gocaptionmaker',1); }catch(e){ return rej(e); }
    r.onupgradeneeded=()=>r.result.createObjectStore('projects',{keyPath:'id'}); r.onsuccess=()=>{ this.db=r.result; res(this.db); }; r.onerror=()=>rej(r.error); }); },
  async run(mode,fn){ const db=await this.open(); return new Promise((res,rej)=>{ const tx=db.transaction('projects',mode); const q=fn(tx.objectStore('projects')); tx.oncomplete=()=>res(q&&q.result); tx.onerror=()=>rej(tx.error); }); },
  put(p){ return this.run('readwrite',s=>s.put(p)); }, get(id){ return this.run('readonly',s=>s.get(id)); }, del(id){ return this.run('readwrite',s=>s.delete(id)); },
  async all(){ const db=await this.open(); return new Promise((res,rej)=>{ const out=[], tx=db.transaction('projects','readonly'), c=tx.objectStore('projects').openCursor();
    c.onsuccess=()=>{ const r=c.result; if(r){ out.push({id:r.value.id,name:r.value.name,updated:r.value.updated,count:(r.value.captions||[]).length}); r.continue(); } };
    tx.oncomplete=()=>res(out.sort((a,b)=>b.updated-a.updated)); tx.onerror=()=>rej(tx.error); }); }
};
let saveTimer=0;
function scheduleSave(){ if(!project||!videoBlob) return; clearTimeout(saveTimer);
  saveTimer=setTimeout(async()=>{ project.updated=Date.now(); try{ await DB.put({...project,video:videoBlob}); try{ localStorage.setItem('gcm_last',project.id); }catch(e){} }catch(e){ console.warn('save failed',e); } },800); }

/* =========================================================
   SCREENS + LOAD
   ========================================================= */
function showUpload(){ $('screenUpload').classList.remove('hidden'); $('screenEditor').classList.add('hidden'); checkResume(); }
function showEditor(){ $('screenUpload').classList.add('hidden'); $('screenEditor').classList.remove('hidden'); }
async function checkResume(){
  let last=null; try{ last=localStorage.getItem('gcm_last'); }catch(e){}
  if(last){ try{ const p=await DB.get(last); if(p){ $('resumeName').textContent=p.name+' · '+new Date(p.updated).toLocaleString(); $('resumeCard').style.display='block'; $('btnResume').onclick=()=>openProject(p.id); return; } }catch(e){} }
  $('resumeCard').style.display='none';
}
function resetAll(){ cancelAnimationFrame(rafId); try{ video.pause(); }catch(e){} if(videoURL) URL.revokeObjectURL(videoURL);
  videoURL=null; videoBlob=null; project=null; video.removeAttribute('src'); video.load(); $('caps').innerHTML=''; $('fileInput').value='';
  $('trProgressWrap').classList.add('hidden'); $('exProgressWrap').classList.add('hidden'); showUpload(); }
function migrate(p){ // older saved projects
  if(!p.style||!PRESETS[p.style.preset]) p.style=defaultStyle();
  if(!p.style.mode){ const d=presetDefaults(p.style.preset); p.style={...d,...p.style,mode:d.mode,effect:d.effect,fx:d.fx}; }
  if(!('layout' in p.style)){ const d=presetDefaults(p.style.preset); p.style={...d,...p.style,layout:d.layout,align:d.align,key:d.key,grad:d.grad,hgrad:d.hgrad,glow:d.glow}; }
  if(p.style.safe==null) p.style.safe=true; if(p.wpl==null) p.wpl='auto'; return p;
}
async function loadVideo(blob,name,existing){
  videoBlob=blob; if(videoURL) URL.revokeObjectURL(videoURL); videoURL=URL.createObjectURL(blob);
  project=existing?migrate(existing):newProject(name);
  video.src=videoURL;
  await new Promise((res,rej)=>{ video.onloadedmetadata=res; video.onerror=()=>rej(new Error('This video format is not supported by your browser. Try an MP4 file.')); });
  await new Promise(res=>{ if(video.readyState>=2) res(); else video.onloadeddata=res; });
  try{ video.currentTime=0.001; }catch(e){}
  if(video.duration>600) toast('Long video detected. For best speed, use videos under 3 minutes.',4500);
  applyProjectToUI(); showEditor(); setupCanvas(); startLoop(); scheduleSave();
}
$('fileInput').addEventListener('change',e=>{ const f=e.target.files[0]; if(f) loadVideo(f,f.name).catch(err=>toast(err.message,5000)); });
const drop=$('drop');
['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{ e.preventDefault(); drop.classList.add('drag'); }));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{ e.preventDefault(); drop.classList.remove('drag'); }));
drop.addEventListener('drop',e=>{ const f=e.dataTransfer.files[0]; if(f&&f.type.startsWith('video')) loadVideo(f,f.name).catch(err=>toast(err.message,5000)); else toast('Please drop a video file.'); });

/* =========================================================
   PREVIEW
   ========================================================= */
function outputSize(){
  const q=project._exportQ||1080, vw=video.videoWidth||1080, vh=video.videoHeight||1920; let w,h;
  switch(project.aspect){ case '1:1': w=h=1080; break; case '16:9': w=1920; h=1080; break;
    case 'original': { const s=Math.min(1,1920/Math.max(vw,vh)); w=Math.round(vw*s/2)*2; h=Math.round(vh*s/2)*2; break; } default: w=1080; h=1920; }
  if(q===720){ const s=720/Math.min(w,h); w=Math.round(w*s/2)*2; h=Math.round(h*s/2)*2; }
  return {w,h};
}
function setupCanvas(){ const {w,h}=outputSize(); if(canvas.width!==w||canvas.height!==h){ canvas.width=w; canvas.height=h; } positionSafe(); }
function positionSafe(){
  const s=$('safe'); if(!project) return; s.classList.toggle('hidden',!$('safeToggle').checked);
  const r=canvas.getBoundingClientRect(), st=$('stage').getBoundingClientRect(), R=captionRegion(canvas.width,canvas.height,{safe:true}), k=r.width/canvas.width;
  s.style.width=(R.w*k)+'px'; s.style.height=(R.h*k)+'px'; s.style.left=(r.left-st.left+R.x*k)+'px'; s.style.top=(r.top-st.top+R.y*k)+'px';
}
window.addEventListener('resize',positionSafe);
function drawFrame(src,tAt){
  const S=src||video, W=canvas.width,H=canvas.height; ctx.save(); ctx.fillStyle='#000'; ctx.fillRect(0,0,W,H);
  const vw=src?(src.displayWidth||src.codedWidth):video.videoWidth, vh=src?(src.displayHeight||src.codedHeight):video.videoHeight;
  if(vw&&vh){ const cover=Math.max(W/vw,H/vh), contain=Math.min(W/vw,H/vh);
    if(project.fit==='blur'){ try{ ctx.filter='blur(28px) brightness(0.6)'; }catch(e){} const cw=vw*cover*1.1, ch=vh*cover*1.1; ctx.drawImage(S,(W-cw)/2,(H-ch)/2,cw,ch); ctx.filter='none'; }
    const sc=project.fit==='cover'?cover:contain, dw=vw*sc, dh=vh*sc; ctx.drawImage(S,(W-dw)/2,(H-dh)/2,dw,dh); }
  ctx.restore();
  const ct=tAt!=null?tAt:captionTime(); const i=activeCaption(ct); if(i>=0) renderCaption(ctx,W,H,project.captions[i],ct,project.style);
}
/* caption clock = media time of the video frame actually painted (frame-accurate sync during playback & export) */
let frameMediaTime=null;
function watchFrames(){ if(!video.requestVideoFrameCallback) return; const cb=(now,meta)=>{ frameMediaTime=meta.mediaTime; video.requestVideoFrameCallback(cb); }; video.requestVideoFrameCallback(cb); }
function captionTime(){ return (!video.paused && frameMediaTime!=null && Math.abs(frameMediaTime-video.currentTime)<0.25) ? frameMediaTime : video.currentTime; }
video.addEventListener('seeked',()=>{ frameMediaTime=null; });
watchFrames();
function activeCaption(t){ const c=project.captions; for(let i=0;i<c.length;i++) if(t>=c[i].start&&t<c[i].end) return i; return -1; }
let lastActive=-2, lastWord=null, seeking=false;
function loop(){
  if(project){ drawFrame(); const d=video.duration||0, t=video.currentTime||0;
    if(!seeking) $('seek').value=d?Math.round(t/d*1000):0; $('time').textContent=fmt(t)+' / '+fmt(d);
    const a=activeCaption(t);
    if(a!==lastActive){ lastActive=a; document.querySelectorAll('.cap').forEach((el,i)=>el.classList.toggle('active',i===a)); }
    if(a>=0){ const wi=project.captions[a].words.findIndex(w=>t>=w.s&&t<w.e), key=a+':'+wi; if(key!==lastWord){ lastWord=key; document.querySelectorAll('.wrow.active').forEach(r=>r.classList.remove('active')); const r=document.querySelector('.cap:nth-child('+(a+1)+') .wrow[data-i="'+wi+'"]'); if(r) r.classList.add('active'); } }
  }
  rafId=requestAnimationFrame(loop);
}
function startLoop(){ cancelAnimationFrame(rafId); rafId=requestAnimationFrame(loop); }
function ensureAudioGraph(){ if(audioCtx) return; try{ audioCtx=new (window.AudioContext||window.webkitAudioContext)(); srcNode=audioCtx.createMediaElementSource(video);
  outGain=audioCtx.createGain(); srcNode.connect(outGain); outGain.connect(audioCtx.destination); recDest=audioCtx.createMediaStreamDestination(); srcNode.connect(recDest); }catch(e){ console.warn(e); } }
$('btnPlay').addEventListener('click',()=>{ if(exporting) return; ensureAudioGraph(); if(audioCtx&&audioCtx.state==='suspended') audioCtx.resume(); video.paused?video.play():video.pause(); });
video.addEventListener('play',()=>$('btnPlay').textContent='❚❚'); video.addEventListener('pause',()=>$('btnPlay').textContent='▶');
$('seek').addEventListener('input',e=>{ seeking=true; if(video.duration) video.currentTime=e.target.value/1000*video.duration; });
$('seek').addEventListener('change',()=>{ seeking=false; });

/* =========================================================
   CAPTION DATA
   ========================================================= */
function splitWordsTimed(text,s,e){ const ws=text.trim().split(/\s+/).filter(Boolean); if(!ws.length) return [];
  const lens=ws.map(w=>Math.max(1,w.replace(/[^\p{L}\p{N}]/gu,'').length||1)+1), tot=lens.reduce((a,b)=>a+b,0); let t=s;
  return ws.map((w,i)=>{ const d=(e-s)*lens[i]/tot, o={t:w,s:t,e:t+d}; t+=d; return o; }); }
function allWords(){ return project.captions.flatMap(c=>c.words); }
function regroup(words){
  const auto=project.wpl==='auto', n=auto?4:+project.wpl, caps=[]; let cur=[], chars=0;
  const flush=()=>{ if(cur.length){ caps.push({start:cur[0].s,end:cur[cur.length-1].e,words:cur}); cur=[]; chars=0; } };
  words.forEach((w,i)=>{ const prev=words[i-1];
    const pause=prev&&w.s-prev.e>(auto?0.35:0.6), punct=prev&&/[.!?,;:]$/.test(prev.t);
    if(cur.length && (cur.length>=n || pause || (auto&&((punct&&(/[.!?]$/.test(prev.t)||cur.length>=2))||chars+w.t.length>18)) || (!auto&&/[.!?]$/.test(prev.t)&&cur.length>=Math.max(1,n-1)))) flush();
    cur.push(w); chars+=w.t.length+1; });
  flush();
  for(let i=0;i<caps.length-1;i++){ const g=caps[i+1].start-caps[i].end; if(g>0&&g<0.35){ caps[i].end=caps[i+1].start; const lw=caps[i].words[caps[i].words.length-1]; lw.e=Math.max(lw.e,caps[i].end-0.0001); } }
  return caps;
}
function chunksToWords(chunks,dur,exact){
  const words=[];
  chunks.forEach((c,i)=>{
    const txt=(c.text||'').replace(/\[[^\]]*\]|\([^)]*\)/g,' ').trim(); if(!txt) return;
    let s=c.timestamp&&c.timestamp[0]!=null?c.timestamp[0]:(words.length?words[words.length-1].e:0);
    let e=c.timestamp&&c.timestamp[1]!=null?c.timestamp[1]:(chunks[i+1]&&chunks[i+1].timestamp?chunks[i+1].timestamp[0]:dur);
    if(e==null||e<=s) e=Math.min(dur||s+2, s+Math.max(0.25,txt.split(/\s+/).length*0.35));
    if(dur){ s=Math.min(s,Math.max(0,dur-0.1)); e=Math.min(e,dur); if(e<=s) e=Math.min(dur,s+0.1); }
    if(exact && !/\s/.test(txt)) words.push({t:txt,s,e:Math.max(e,s+0.06)}); else words.push(...splitWordsTimed(txt,s,e));
  });
  // keep words in order and non-overlapping
  for(let i=1;i<words.length;i++){ if(words[i].s<words[i-1].s) words[i].s=words[i-1].s; if(words[i-1].e>words[i].s) words[i-1].e=Math.max(words[i-1].s+0.04,words[i].s); }
  return words;
}
function setTimingBadge(){ const b=$('timingBadge'); if(!project.captions.length||!project.timing){ b.textContent=''; b.className='badge hidden'; return; }
  b.className='badge'+(project.timing==='exact'?' ok':''); b.textContent=project.timing==='exact'?'Exact word timing':'Estimated word timing'; }

function renderCaps(){
  const box=$('caps'); box.innerHTML=''; $('capsEmpty').classList.toggle('hidden',project.captions.length>0); setTimingBadge();
  project.captions.forEach((c,i)=>{
    const el=document.createElement('div'); el.className='cap';
    el.innerHTML='<div class="meta"><input type="number" step="0.01" min="0" aria-label="Start"> <span class="muted small">→</span> <input type="number" step="0.01" min="0" aria-label="End"><span class="sp"></span>'+
      '<button class="iconbtn" title="Play from here">▶</button><button class="iconbtn" title="Add caption after">＋</button><button class="iconbtn" title="Delete">🗑</button></div>'+
      '<textarea rows="1"></textarea><button class="wordtoggle">Edit word timing ▾</button><div class="words"><div class="whead"><span>Word</span><span>Start</span><span>End</span><span title="Keyword">★</span></div><div class="wlist"></div></div>';
    const [sIn,eIn]=el.querySelectorAll('.meta input'), ta=el.querySelector('textarea'), [bJump,bAdd,bDel]=el.querySelectorAll('.meta .iconbtn'), wl=el.querySelector('.wlist');
    const syncHead=()=>{ sIn.value=c.start.toFixed(2); eIn.value=c.end.toFixed(2); ta.value=c.words.map(w=>w.t).join(' '); };
    const renderWords=()=>{ wl.innerHTML=''; c.words.forEach((w,wi)=>{ const r=document.createElement('div'); r.className='wrow'; r.dataset.i=wi;
      r.innerHTML='<input type="text"><input type="number" step="0.01"><input type="number" step="0.01"><button class="kbtn'+(w.k?' on':'')+'" title="Mark as keyword (emphasis)">'+(w.k?'★':'☆')+'</button>'; const [wt,ws,we]=r.querySelectorAll('input'); const kb=r.querySelector('.kbtn');
      kb.addEventListener('click',()=>{ w.k=!w.k; kb.classList.toggle('on',w.k); kb.textContent=w.k?'★':'☆'; scheduleSave(); });
      wt.value=w.t; ws.value=w.s.toFixed(2); we.value=w.e.toFixed(2);
      wt.addEventListener('input',()=>{ w.t=wt.value.trim()||'…'; ta.value=c.words.map(x=>x.t).join(' '); scheduleSave(); });
      const upd=()=>{ let s=parseFloat(ws.value), e=parseFloat(we.value); if(!isFinite(s)) s=w.s; if(!isFinite(e)) e=w.e; if(e<=s) e=s+0.05; w.s=s; w.e=e;
        c.start=Math.min(c.start,...c.words.map(x=>x.s)); c.end=Math.max(c.end,...c.words.map(x=>x.e)); syncHead(); scheduleSave(); };
      ws.addEventListener('change',upd); we.addEventListener('change',upd);
      wt.addEventListener('focus',()=>{ if(!exporting){ video.pause(); video.currentTime=w.s+0.01; } });
      wl.appendChild(r); }); };
    syncHead(); renderWords();
    ta.addEventListener('input',()=>{ const toks=ta.value.trim().split(/\s+/).filter(Boolean);
      if(toks.length===c.words.length) toks.forEach((t,k)=>c.words[k].t=t);          // same word count: keep exact timing
      else c.words=splitWordsTimed(ta.value||'…',c.start,c.end);                     // words added/removed: re-spread inside this caption
      renderWords(); scheduleSave(); });
    const rescale=()=>{ const s=parseFloat(sIn.value)||0, e=Math.max(s+0.1,parseFloat(eIn.value)||s+1), os=c.start, od=(c.end-c.start)||1;
      c.words.forEach(w=>{ w.s=s+(w.s-os)/od*(e-s); w.e=s+(w.e-os)/od*(e-s); }); c.start=s; c.end=e; renderWords(); scheduleSave(); };
    sIn.addEventListener('change',rescale); eIn.addEventListener('change',rescale);
    ta.addEventListener('focus',()=>{ if(!exporting) video.currentTime=c.start+0.01; });
    el.querySelector('.wordtoggle').addEventListener('click',e=>{ el.classList.toggle('open'); e.target.textContent=el.classList.contains('open')?'Hide word timing ▴':'Edit word timing ▾'; });
    bJump.addEventListener('click',()=>{ ensureAudioGraph(); video.currentTime=c.start+0.01; video.play(); });
    bDel.addEventListener('click',()=>{ project.captions.splice(i,1); renderCaps(); scheduleSave(); });
    bAdd.addEventListener('click',()=>{ const s=c.end, e=project.captions[i+1]?project.captions[i+1].start:Math.min(video.duration||s+2,s+2); if(e-s<0.2){ toast('No space after this caption. Shorten it first.'); return; }
      project.captions.splice(i+1,0,{start:s,end:e,words:splitWordsTimed('New caption',s,e)}); renderCaps(); scheduleSave(); });
    box.appendChild(el);
  });
  lastActive=-2; lastWord=null;
}
$('btnAddCap').addEventListener('click',()=>{ const s=+(video.currentTime||0).toFixed(2); let e=Math.min(video.duration||s+2,s+2); const nx=project.captions.find(c=>c.start>s); if(nx) e=Math.min(e,nx.start);
  if(activeCaption(s)>=0||e-s<0.2){ toast('There is already a caption here. Move the playhead to an empty spot.'); return; }
  project.captions.push({start:s,end:e,words:splitWordsTimed('Your text here',s,e)}); project.captions.sort((a,b)=>a.start-b.start); if(!project.timing) project.timing='manual'; renderCaps(); scheduleSave(); toast('Caption added at '+fmt(s)); });
$('wpl').addEventListener('change',e=>{ project.wpl=e.target.value; if(project.captions.length){ project.captions=regroup(allWords()); renderCaps(); } scheduleSave(); });

/* =========================================================
   TRANSCRIPTION — Whisper in a Web Worker (Transformers.js)
   Tries the "_timestamped" model first for exact word timing.
   ========================================================= */
/* Chinese, Japanese, Thai, Lao, Burmese and Cantonese have no spaces between words, so Whisper
   returns single characters. Join them into short phrases so captions read naturally. */
const NOSPACE_LANGS=new Set(['zh','ja','yue','th','lo','my']);
function mergeNoSpace(words){ const out=[];
  words.forEach(w=>{ const p=out[out.length-1];
    if(p && [...p.t].length+[...w.t].length<=6 && w.s-p.e<0.3 && !/[。！？、，．,.!?]$/.test(p.t)){ p.t+=w.t; p.e=w.e; } else out.push({...w}); });
  return out; }
function langName(code){ const o=document.querySelector('#lang option[value="'+code+'"]'); return o?o.textContent:code; }
function langHint(){ const l=$('lang').value, h=$('langHint'), m=$('model').value;
  let t='';
  if(l==='auto') t='Works with any of 99 languages. If it picks the wrong one, choose the language from the list.';
  else if(l!=='en'&&/whisper-(tiny|base)$/.test(m)) t='Tip: for '+langName(l)+', "Best" accuracy gives much better results than Fast or Balanced.';
  if(l==='tl') t+=(t?' ':'')+'Taglish works best with Filipino selected here.';
  h.textContent=t; h.classList.toggle('hidden',!t); }
(function(){ try{ const l=localStorage.getItem('gcm_lang');
  if(l&&document.querySelector('#lang option[value="'+l+'"]')) $('lang').value=l;
  /* v2.3: "Translate to English" is no longer remembered between visits, so captions always start in the speaker's language. */
  localStorage.removeItem('gcm_task'); $('trTask').value='transcribe'; }catch(e){}
  ['lang','trTask','model'].forEach(id=>$(id).addEventListener('change',()=>{ try{ localStorage.setItem('gcm_lang',$('lang').value); }catch(e){} langHint(); }));
  langHint(); })();
const APP_VERSION='2.5';
/* v2.3: if this browser shows an older saved copy of the page, say so and offer a reload. */
(function(){ if(!/^https?:/.test(location.protocol)) return;
  fetch(location.pathname+'?v='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{
    const m=t.match(/<meta name="gcm-version" content="([^"]+)"/); if(!m||m[1]===APP_VERSION) return;
    const b=document.createElement('div'); b.className='update-bar';
    b.innerHTML='A newer version of GoCaptionMaker (v'+m[1].replace(/[^0-9.]/g,'')+') is available. <button class="btn small primary" type="button">Reload now</button>';
    b.querySelector('button').onclick=()=>{ location.replace(location.pathname+'?v='+m[1].replace(/[^0-9.]/g,'')); };
    document.body.prepend(b); }).catch(()=>{}); })();
const WORKER_SRC=`
import * as T from '${TRANSFORMERS_URL}';
T.env.allowLocalModels=false;
try{ if(self.crossOriginIsolated) T.env.backends.onnx.wasm.numThreads=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||2)-1)); }catch(e){}
let asr=null, cur='', wordLevel=false, device='cpu', modelId='';
function h2f(h){ const s=(h&0x8000)?-1:1, e=(h>>10)&0x1f, f=h&0x3ff; return e===0?s*Math.pow(2,-14)*(f/1024):e===31?(f?NaN:s*Infinity):s*Math.pow(2,e-15)*(1+f/1024); }
/* Transformers.js does not detect the spoken language by itself: with no language set it
   forces English, so Whisper translates other languages into English. We detect it here:
   one decoder step after <|startoftranscript|>, then pick the most likely language token. */
async function detectLanguage(audio){
  const gc=asr.model&&asr.model.generation_config; if(!gc||!gc.lang_to_id||gc.is_multilingual===false) return null;
  const SR=16000, W=30*SR; let best=0, bestE=-1;
  for(let st=0; st<audio.length && st<6*W; st+=W){ const end=Math.min(audio.length,st+W); if(end-st<SR) break; let e=0,n=0; for(let i=st;i<end;i+=8){ e+=audio[i]*audio[i]; n++; } e/=n||1; if(e>bestE){ bestE=e; best=st; } }
  const clip=audio.subarray(best, Math.min(audio.length,best+W));
  const inputs=await asr.processor(clip);
  const dec=new T.Tensor('int64',BigInt64Array.from([BigInt(gc.decoder_start_token_id)]),[1,1]);
  const out=await asr.model({...inputs, decoder_input_ids:dec});
  const lg=out.logits, V=lg.dims[lg.dims.length-1], d=lg.data, off=d.length-V, half=(d instanceof Uint16Array);
  let top=null, topV=-Infinity; const vals=[];
  for(const [tok,id] of Object.entries(gc.lang_to_id)){ const v=half?h2f(d[off+id]):Number(d[off+id]); if(!isFinite(v)) continue; vals.push(v); if(v>topV){ topV=v; top=tok; } }
  if(!top) return null; let sum=0; for(const v of vals) sum+=Math.exp(v-topV);
  return { code: top.slice(2,-2), prob: 1/sum };
}
const post=m=>self.postMessage(m);
/* Word times are no good if most words land past the end of the audio, or all on the same instant. */
function badTiming(ch,dur){
  if(!ch||ch.length<3) return false; let late=0; const starts=new Set();
  for(const c of ch){ const s=c.timestamp&&c.timestamp[0]; if(s==null) continue; if(s>dur+0.5) late++; starts.add(Math.round(s*10)); }
  return late>ch.length*0.3 || (starts.size<=1 && dur>2);
}
async function make(id,gpu,progress_callback){
  if(gpu){ try{ return [await T.pipeline('automatic-speech-recognition',id,{device:'webgpu',dtype:{encoder_model:'fp32',decoder_model_merged:'q4'},progress_callback}),'gpu']; }catch(e){ post({type:'status',message:'Graphics card not available. Using CPU…'}); } }
  return [await T.pipeline('automatic-speech-recognition',id,{device:'wasm',dtype:'q8',progress_callback}),'cpu'];
}
self.onmessage=async(e)=>{
  const {audio,model,language,gpu,task}=e.data;
  try{
    const key=model+(gpu?'|gpu':'|cpu');
    if(!asr||cur!==key){
      const progress_callback=p=>post({type:'progress',data:{status:p.status,file:p.file,loaded:p.loaded,total:p.total}});
      try{ [asr,device]=await make(model+'_timestamped',gpu,progress_callback); wordLevel=true; modelId=model+'_timestamped'; }
      catch(err){ [asr,device]=await make(model,gpu,progress_callback); wordLevel=false; modelId=model; }
      if(wordLevel&&asr.model&&asr.model.generate&&!asr.model._gcmFix){
        /* Transformers.js 3.x passes num_frames in mel frames (100/s) but uses it on encoder
           positions (50/s). Short clips then get every word stamped at ~30 s. Halve it. */
        const g=asr.model.generate.bind(asr.model);
        asr.model.generate=o=>g(o&&o.num_frames?{...o,num_frames:Math.ceil(o.num_frames/2)}:o); asr.model._gcmFix=true;
      }
      cur=key;
    }
    post({type:'loaded',device,wordLevel});
    const base={chunk_length_s:30,stride_length_s:5,task:task==='translate'?'translate':'transcribe'};
    let lang=language, det=null;
    post({type:'status',message:'Listening for the spoken language…'});
    try{ det=await detectLanguage(audio); }catch(err){ det=null; }
    if(!lang||lang==='auto'){
      if(det){ lang=det.code; post({type:'lang',code:det.code,prob:det.prob}); }
      else { lang=null; post({type:'lang',code:null}); }
    }
    if(lang) base.language=lang;
    post({type:'info',info:{model:modelId,device,wordLevel,sent:lang||'none',task:base.task,heard:det?det.code:null,heardProb:det?det.prob:null,lib:(T.env&&T.env.version)||'?',isolated:!!self.crossOriginIsolated}});
    let out=null, exact=false;
    if(wordLevel){ try{ out=await asr(audio,{...base,return_timestamps:'word'}); exact=true; }catch(err){ out=null; }
      if(out&&badTiming(out.chunks,audio.length/16000)){ post({type:'status',message:'Fixing caption timing…'}); out=null; exact=false; } }
    if(!out){
      if(T.WhisperTextStreamer&&asr.tokenizer){ try{ let txt=''; const streamer=new T.WhisperTextStreamer(asr.tokenizer,{skip_prompt:true,callback_function:x=>{ txt+=x; post({type:'partial',text:txt}); }});
        out=await asr(audio,{...base,return_timestamps:true,streamer}); }catch(err){ out=null; } }
      if(!out) out=await asr(audio,{...base,return_timestamps:true});
    }
    post({type:'done',data:out,exact});
  }catch(err){ post({type:'error',message:String((err&&err.message)||err)}); }
};`;
let worker=null, trState=null;
/* v2.3: after each transcription, show exactly what ran, so a screenshot tells us what happened. */
function showRunInfo(i){ const el=$('trInfo'); if(!el) return; if(!i){ el.classList.add('hidden'); return; }
  const ua=navigator.userAgent, br=/Edg\//.test(ua)?'Edge':/OPR\//.test(ua)?'Opera':/SamsungBrowser/.test(ua)?'Samsung Internet':/CriOS|Chrome\//.test(ua)?'Chrome':/FxiOS|Firefox\//.test(ua)?'Firefox':/Safari\//.test(ua)?'Safari':'Other browser';
  const os=/Android/.test(ua)?'Android':/iPhone|iPad|iPod/.test(ua)?'iOS':/Windows/.test(ua)?'Windows':/Mac OS X/.test(ua)?'Mac':/Linux/.test(ua)?'Linux':'';
  const nm=c=>c&&c!=='none'?langName(c)+' ('+c+')':'not set';
  el.textContent='Details: v'+APP_VERSION+' · '+i.model.replace(/^.*\//,'')+' · '+(i.device==='gpu'?'graphics card':'CPU')+' · language used: '+nm(i.sent)+' · sounds like: '+(i.heard?nm(i.heard)+(i.heardProb!=null?' '+Math.round(i.heardProb*100)+'%':''):'unknown')+' · '+(i.task==='translate'?'TRANSLATED to English':'same language as speaker')+' · '+br+(os?' on '+os:'')+' · engine '+i.lib;
  el.classList.remove('hidden'); }
function killWorker(){ if(worker){ try{ worker.terminate(); }catch(e){} worker=null; } }
function getWorker(){ if(!worker) worker=new Worker(URL.createObjectURL(new Blob([WORKER_SRC],{type:'text/javascript'})),{type:'module'}); return worker; }
async function extractAudio16k(blob){ const buf=await blob.arrayBuffer(), AC=window.AudioContext||window.webkitAudioContext, tmp=new AC(); let d;
  try{ d=await tmp.decodeAudioData(buf.slice(0)); } finally { try{ tmp.close(); }catch(e){} }
  const off=new OfflineAudioContext(1,Math.ceil(d.duration*16000),16000), src=off.createBufferSource(); src.buffer=d; src.connect(off.destination); src.start(); return (await off.startRendering()).getChannelData(0); }
function trUI(on){ $('btnTranscribe').classList.toggle('hidden',on); $('btnCancelTr').classList.toggle('hidden',!on); $('btnAddCap').disabled=on; }
function stopTr(msg){ if(trState){ clearInterval(trState.timer); trState=null; } trUI(false); if(msg) $('trStatus').textContent=msg; }
$('btnCancelTr').addEventListener('click',()=>{ killWorker(); stopTr('Cancelled. Tip: "Fast" is quickest on older laptops.'); $('trProgress').style.width='0%'; $('trLive').classList.add('hidden'); });
$('btnTranscribe').addEventListener('click',async()=>{
  if(!videoBlob||trState) return;
  if(project.captions.length&&!window._ow){ window._ow=true; toast('This will replace your current captions. Click Generate again to continue.',3500); setTimeout(()=>window._ow=false,5000); return; }
  window._ow=false; $('trProgressWrap').classList.remove('hidden'); $('trLive').classList.add('hidden'); $('trInfo').classList.add('hidden');
  const bar=$('trProgress'), st=$('trStatus'); bar.style.width='2%'; st.textContent='Extracting audio…'; trUI(true);
  let audio; try{ audio=await extractAudio16k(videoBlob); }catch(e){ stopTr('Could not read the audio from this video. Try an MP4 file.'); return; }
  const dur=audio.length/16000, S=trState={phase:'load',started:Date.now(),last:Date.now(),files:{},timer:0};
  S.timer=setInterval(()=>{ const el=Math.round((Date.now()-S.started)/1000), idle=(Date.now()-S.last)/1000;
    if(S.phase==='load'&&idle>45) st.textContent='Still connecting to the AI model server… ('+el+'s). Slow internet? Keep waiting, or Cancel and choose "Fast".';
    if(S.phase==='run'){ const r=(Date.now()-S.runStart)/1000; bar.style.width=Math.min(97,52+45*(1-Math.exp(-r/Math.max(20,dur*0.8)))).toFixed(1)+'%';
      st.textContent='Transcribing on your '+(S.device==='gpu'?'graphics card':'CPU')+(S.word?' with exact word timing':'')+'… '+fmt(r)+' elapsed (usually about as long as the video).'; } },1000);
  if($('lang').value!=='auto') S.lang=$('lang').value;
  st.textContent='Loading AI model… (downloads once, then saved in your browser)'; bar.style.width='5%';
  const w=getWorker();
  w.onmessage=e=>{ const m=e.data; if(!trState) return; S.last=Date.now();
    if(m.type==='progress'){ const p=m.data;
      if(p.file&&(p.status==='progress'||p.status==='download'||p.status==='initiate')) S.files[p.file]={loaded:p.loaded||0,total:p.total||0};
      if(p.file&&p.status==='done'&&S.files[p.file]) S.files[p.file].loaded=S.files[p.file].total;
      const arr=Object.values(S.files), ld=arr.reduce((a,b)=>a+b.loaded,0), tt=arr.reduce((a,b)=>a+b.total,0);
      if(tt>1e6){ bar.style.width=(5+45*ld/tt).toFixed(1)+'%'; st.textContent='Downloading AI model… '+(ld/1048576).toFixed(0)+' of '+(tt/1048576).toFixed(0)+' MB (first time only)'; } }
    else if(m.type==='status') st.textContent=m.message;
    else if(m.type==='lang'){ S.lang=m.code; const nm=m.code?langName(m.code):'';
      if(m.code) toast('Detected language: '+nm+(m.prob!=null&&m.prob<0.5?' (not sure, pick it from the Language list if wrong)':''),4000);
      else toast('Could not detect the language. Pick it from the Language list for best results.',4500); }
    else if(m.type==='info'){ S.info=m.info; }
    else if(m.type==='loaded'){ S.phase='run'; S.device=m.device; S.word=m.wordLevel; S.runStart=Date.now(); bar.style.width='52%'; }
    else if(m.type==='partial'){ const lv=$('trLive'); lv.classList.remove('hidden'); lv.textContent='“…'+m.text.replace(/<\|[^|]*\|>/g,' ').replace(/\s+/g,' ').trim().slice(-160)+'”'; }
    else if(m.type==='done'){ bar.style.width='100%';
      const chunks=(m.data&&m.data.chunks)||(m.data&&m.data.text?[{text:m.data.text,timestamp:[0,video.duration]}]:[]);
      let words=chunksToWords(chunks,video.duration,m.exact); if(NOSPACE_LANGS.has(S.lang)||(!S.lang&&/^[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}\p{sc=Thai}\s]+$/u.test(words.slice(0,8).map(w=>w.t).join('')))) words=mergeNoSpace(words); project.timing=m.exact?'exact':'estimated';
      project.captions=regroup(words); renderCaps(); scheduleSave();
      stopTr(words.length?'✅ Done in '+fmt((Date.now()-S.started)/1000)+'! '+words.length+' words'+(m.exact?' with exact timing':'')+(S.lang?' ('+langName(S.lang)+($('trTask').value==='translate'&&S.lang!=='en'?' → English':'')+')':'')+'. Review them below.':'No speech found in this video.');
      $('trLive').classList.add('hidden'); showRunInfo(S.info); if(words.length) toast('Captions ready! Press ▶ to preview.'); }
    else if(m.type==='error'){ killWorker(); bar.style.width='0%'; stopTr('Transcription failed: '+m.message+'. Try "Fast", or use the latest Chrome or Edge.'); } };
  w.onerror=()=>{ killWorker(); stopTr('Could not start the AI engine. Please use the latest Chrome or Edge and check your internet connection.'); };
  w.postMessage({audio,model:$('model').value,language:$('lang').value,task:$('trTask').value,gpu:$('useGpu').checked&&!!navigator.gpu},[audio.buffer]);
});

/* =========================================================
   STYLE UI — gallery + customize
   ========================================================= */
let gCat='All', gQuery='', hoverKey=null, previewKey=null;
let FAVS=new Set(); try{ FAVS=new Set(JSON.parse(localStorage.getItem('gcm_favs')||'[]')); }catch(e){}
const SAMPLE={start:0,end:2.8,words:[{t:'Your',s:0.1,e:0.4},{t:'captions',s:0.4,e:1.0},{t:'stop',s:1.0,e:1.35},{t:'the',s:1.35,e:1.5},{t:'scroll!',s:1.5,e:2.3}]};
/* Optional: add your own licensed sample clips (e.g. 5–8 s MP4s hosted next to index.html).
   Leave empty to use the built-in original scenes. Example: ['samples/podcast.mp4','samples/lifestyle.mp4'] */
const SAMPLE_MEDIA=[];
const avatarImg=new Image(); avatarImg.src='assets/sample-presenter.jpg';
const SCENES=['presenter','podcast','lifestyle','faceless','education'];
function cover(g,img,W,H,z,px){ const iw=img.videoWidth||img.naturalWidth||img.width, ih=img.videoHeight||img.naturalHeight||img.height; if(!iw) return false; const s=Math.max(W/iw,H/ih)*z, dw=iw*s, dh=ih*s; g.drawImage(img,(W-dw)/2+px,(H-dh)/2,dw,dh); return true; }
const mediaEls={};
function sampleMedia(i){ if(!SAMPLE_MEDIA.length) return null; const src=SAMPLE_MEDIA[i%SAMPLE_MEDIA.length]; if(!mediaEls[src]){ const v=document.createElement('video'); v.src=src; v.muted=true; v.loop=true; v.playsInline=true; v.preload='metadata'; mediaEls[src]=v; } return mediaEls[src]; }
function drawScene(g,W,H,idx,t,animate){
  const m=sampleMedia(idx); if(m && m.readyState>=2){ if(animate&&m.paused) m.play().catch(()=>{}); if(!animate&&!m.paused) m.pause(); if(cover(g,m,W,H,1,0)) return; }
  const kind=SCENES[idx%SCENES.length], z=1.04+0.03*Math.sin(t*0.6), pan=Math.sin(t*0.5)*W*0.02;
  g.save();
  if(kind==='presenter'){ g.fillStyle='#e9e4dc'; g.fillRect(0,0,W,H); if(!cover(g,avatarImg,W,H,z,pan)){ g.fillStyle='#d6cfc4'; g.fillRect(0,0,W,H); } }
  else if(kind==='podcast'){ let gr=g.createRadialGradient(W*0.5,H*0.35,10,W*0.5,H*0.4,H*0.8); gr.addColorStop(0,'#5b3a29'); gr.addColorStop(1,'#140c08'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    for(let i=0;i<7;i++){ g.fillStyle=i%2?'rgba(0,0,0,0.25)':'rgba(255,255,255,0.03)'; g.fillRect(i*W/7+pan,0,W/7,H*0.62); }
    g.fillStyle='#0b0b0b'; g.beginPath(); g.ellipse(W*0.3+pan,H*0.58,W*0.07,H*0.08,0,0,Math.PI*2); g.fill(); g.fillRect(W*0.29+pan,H*0.64,W*0.02,H*0.2); g.fillStyle='#2a1a12'; g.fillRect(0,H*0.82,W,H*0.18);
    for(let i=0;i<6;i++){ g.fillStyle='rgba(255,190,120,'+(0.08+0.05*Math.sin(t+i))+')'; g.beginPath(); g.arc((i*67%W)+pan,H*0.15+(i*41%60),12+i*3,0,7); g.fill(); } }
  else if(kind==='lifestyle'){ let gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#ff9a5a'); gr.addColorStop(0.55,'#ffd29a'); gr.addColorStop(1,'#6b4f3a'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle='rgba(255,244,214,0.9)'; g.beginPath(); g.arc(W*0.65+pan,H*0.42,W*0.13,0,7); g.fill();
    g.fillStyle='#8a5a44'; g.beginPath(); g.moveTo(0,H*0.62); for(let x=0;x<=W;x+=W/8) g.lineTo(x,H*0.6-Math.sin(x/W*5+t*0.2)*H*0.04); g.lineTo(W,H); g.lineTo(0,H); g.fill();
    g.fillStyle='#4a3326'; g.beginPath(); g.moveTo(0,H*0.75); for(let x=0;x<=W;x+=W/6) g.lineTo(x,H*0.72-Math.cos(x/W*4)*H*0.03); g.lineTo(W,H); g.lineTo(0,H); g.fill(); }
  else if(kind==='faceless'){ let gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#0b1430'); gr.addColorStop(1,'#1d2b55'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    const cols=['255,200,120','120,180,255','255,120,160','255,255,255'];
    for(let i=0;i<22;i++){ const x=((i*97)%W+t*8*(i%3+1))%W, y=(i*61)%H, r=6+(i*7)%18; g.fillStyle='rgba('+cols[i%4]+','+(0.12+0.1*Math.sin(t*1.5+i))+')'; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }
    for(let i=0;i<9;i++){ g.fillStyle='#070b1c'; const bw=W/9, bh=H*(0.18+((i*37)%30)/100); g.fillRect(i*bw,H-bh,bw-2,bh); } }
  else { g.fillStyle='#24402f'; g.fillRect(0,0,W,H); g.strokeStyle='rgba(255,255,255,0.35)'; g.lineWidth=Math.max(1,W/160); g.font=(W/14)+'px "JetBrains Mono", monospace'; g.fillStyle='rgba(255,255,255,0.4)';
    g.fillText('E = mc²',W*0.1+pan,H*0.18); g.fillText('a² + b² = c²',W*0.12+pan,H*0.3); g.beginPath(); g.moveTo(W*0.55,H*0.12); g.lineTo(W*0.9,H*0.12); g.lineTo(W*0.72,H*0.36); g.closePath(); g.stroke();
    g.beginPath(); g.arc(W*0.25,H*0.48,W*0.1,0,7); g.stroke(); g.fillStyle='#5a3d22'; g.fillRect(0,H*0.9,W,H*0.1); }
  g.restore();
}
function renderCard(cv,k,t,animate){
  const g=cv.getContext('2d'), W=cv.width, H=cv.height, idx=Object.keys(PRESETS).indexOf(k);
  drawScene(g,W,H,idx,t,animate);
  const st={...presetDefaults(k),posY:72,safe:false}; st.size=PRESETS[k].size*1.25;
  renderCaption(g,W,H,SAMPLE,t%SAMPLE.end,st);
}
function saveFavs(){ try{ localStorage.setItem('gcm_favs',JSON.stringify([...FAVS])); }catch(e){} }
const visibleCards=new Set();
const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(en=>{ const k=en.target.dataset.key; if(en.isIntersecting){ visibleCards.add(en.target); if(!en.target._drawn){ renderCard(en.target.querySelector('canvas'),k,1.7,false); en.target._drawn=true; } } else visibleCards.delete(en.target); }),{rootMargin:'100px'}):null;
function renderPresets(){
  const chips=$('catChips'); chips.innerHTML='';
  CATEGORIES.forEach(c=>{ const b=document.createElement('button'); b.className='chip'+(c===gCat?' active':''); b.textContent=c+(c==='★ Favorites'?' ('+FAVS.size+')':''); b.onclick=()=>{ gCat=c; renderPresets(); }; chips.appendChild(b); });
  const box=$('presets'); box.innerHTML=''; visibleCards.clear(); if(io) io.disconnect(); let n=0;
  Object.entries(PRESETS).forEach(([k,p])=>{
    if(gCat==='★ Favorites'&&!FAVS.has(k)) return;
    if(gCat!=='All'&&gCat!=='★ Favorites'&&p.cat!==gCat) return;
    if(gQuery&&(p.label+' '+p.cat+' '+p.mode+' '+p.effect).toLowerCase().indexOf(gQuery)<0) return;
    n++; const b=document.createElement('div'); b.className='preset'+(project&&project.style.preset===k?' active':''); b.dataset.key=k; b.tabIndex=0; b.setAttribute('role','button');
    b.innerHTML='<div class="pv"><canvas width="240" height="320"></canvas><button class="fav'+(FAVS.has(k)?' on':'')+'" aria-label="Favorite">'+(FAVS.has(k)?'★':'☆')+'</button></div><b>'+p.label+'</b><small>'+p.cat+'</small>';
    const apply=()=>{ project.style={...presetDefaults(k),posY:project.style.posY,safe:project.style.safe}; previewKey=k; syncStyleUI(); document.querySelectorAll('#presets .preset').forEach(x=>x.classList.toggle('active',x===b)); scheduleSave(); };
    b.addEventListener('click',e=>{ if(e.target.closest('.fav')) return; apply(); });
    b.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); apply(); } });
    b.addEventListener('mouseenter',()=>{ hoverKey=k; }); b.addEventListener('mouseleave',()=>{ if(hoverKey===k) hoverKey=null; renderCard(b.querySelector('canvas'),k,1.7,false); });
    b.querySelector('.fav').addEventListener('click',e=>{ e.stopPropagation(); FAVS.has(k)?FAVS.delete(k):FAVS.add(k); saveFavs(); const on=FAVS.has(k); e.currentTarget.classList.toggle('on',on); e.currentTarget.textContent=on?'★':'☆'; const ch=[...document.querySelectorAll('.chip')].find(c=>c.textContent.startsWith('★')); if(ch) ch.textContent='★ Favorites ('+FAVS.size+')'; if(gCat==='★ Favorites'&&!on) renderPresets(); });
    box.appendChild(b);
    if(io) io.observe(b); else { visibleCards.add(b); renderCard(b.querySelector('canvas'),k,1.7,false); }
  });
  if(!n) box.innerHTML='<p class="small muted">'+(gCat==='★ Favorites'?'No favorites yet. Tap ☆ on any template to save it here.':'No templates match your search.')+'</p>';
}
$('gSearch').addEventListener('input',e=>{ gQuery=e.target.value.trim().toLowerCase(); renderPresets(); });
/* only the hovered (desktop) or last tapped (mobile) card animates, and only while visible */
(function tick(){
  if(project && !$('tStyle').classList.contains('hidden') && !exporting){
    const t=performance.now()/1000;
    visibleCards.forEach(b=>{ const k=b.dataset.key; if(k===hoverKey||k===previewKey) renderCard(b.querySelector('canvas'),k,t,true); });
  }
  requestAnimationFrame(tick);
})();
avatarImg.onload=()=>{ document.querySelectorAll('#presets .preset').forEach(b=>{ if(b._drawn) renderCard(b.querySelector('canvas'),b.dataset.key,1.7,false); }); };
function syncStyleUI(){ const s=project.style;
  $('mode').value=s.mode; $('effect').value=s.effect; $('font').value=s.font; $('cText').value=s.text; $('cHi').value=s.hi; $('cOut').value=s.out; $('cBox').value=s.box; $('align').value=s.align||'center';
  $('size').value=s.size; $('posY').value=s.posY; $('outline').value=s.outline; $('glow').value=Math.round((s.glow||0)*100); $('shadow').checked=s.shadow; $('upper').checked=s.upper; $('safeKeep').checked=!!s.safe; labels(); }
function labels(){ const s=project.style; $('sizeV').textContent='('+s.size+')'; $('posV').textContent='('+(s.posY<=20?'top':s.posY>=80?'bottom':'middle')+' · '+s.posY+'%'+(s.safe?' of safe zone':'')+')'; $('glowV').textContent='('+Math.round((s.glow||0)*100)+')'; }
function loadAllFonts(){ if(!document.fonts) return Promise.resolve();
  return Promise.all(['900 40px Montserrat','800 40px Montserrat','600 40px Montserrat','800 40px Poppins','700 40px Poppins','400 40px Anton','400 40px "Bebas Neue"','600 40px Inter','700 40px Inter','800 40px Inter','italic 700 40px "Playfair Display"','700 40px "JetBrains Mono"','700 40px Oswald','700 40px "Barlow Condensed"','italic 400 40px "DM Serif Display"','400 40px Bangers','900 40px Nunito'].map(f=>document.fonts.load(f).catch(()=>{}))); }
loadAllFonts().then(()=>{ document.querySelectorAll('#presets .preset').forEach(b=>{ if(b._drawn) renderCard(b.querySelector('canvas'),b.dataset.key,1.7,false); }); });
[['mode','mode'],['effect','effect'],['font','font'],['cText','text'],['cHi','hi'],['cOut','out'],['cBox','box'],['align','align']].forEach(([id,k])=>$(id).addEventListener('input',e=>{ project.style[k]=e.target.value; if(k==='font'&&project.style.key) project.style.key={...project.style.key,font:project.style.key.font}; if(k==='text'){ project.style.grad=null; project.style.hgrad=null; } scheduleSave(); }));
[['size','size'],['posY','posY'],['outline','outline']].forEach(([id,k])=>$(id).addEventListener('input',e=>{ project.style[k]=+e.target.value; labels(); scheduleSave(); }));
$('glow').addEventListener('input',e=>{ project.style.glow=+e.target.value/100; labels(); scheduleSave(); });
[['shadow','shadow'],['upper','upper'],['safeKeep','safe']].forEach(([id,k])=>$(id).addEventListener('change',e=>{ project.style[k]=e.target.checked; labels(); scheduleSave(); }));
$('aspect').addEventListener('change',e=>{ project.aspect=e.target.value; setupCanvas(); scheduleSave(); });
$('fit').addEventListener('change',e=>{ project.fit=e.target.value; scheduleSave(); });
$('safeToggle').addEventListener('change',positionSafe);
function applyProjectToUI(){ $('aspect').value=project.aspect; $('fit').value=project.fit; $('wpl').value=String(project.wpl); renderPresets(); syncStyleUI(); renderCaps();
  $('trProgressWrap').classList.add('hidden'); $('exProgressWrap').classList.add('hidden'); }
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{ document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===t)); document.querySelectorAll('.tabpane').forEach(p=>p.classList.toggle('hidden',p.id!==t.dataset.tab)); positionSafe(); }));

/* =========================================================
   EXPORT (same renderer as preview, no watermark)
   ========================================================= */
function pickMime(){ if(!window.MediaRecorder) return null; for(const m of ['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,mp4a','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']){ try{ if(MediaRecorder.isTypeSupported(m)) return m; }catch(e){} } return ''; }
/* =========================================================
   v2.5 FRAME-BY-FRAME EXPORT (WebCodecs): decode every frame of the original file,
   draw captions on it, encode it. Never records in real time, so a slow moment on
   the computer only makes the export take longer; the video itself never lags.
   Falls back to the real-time recorder for files or browsers this can't handle.
   ========================================================= */
function wcDemux(buf){
  return new Promise((res,rej)=>{
    const f=MP4Box.createFile(); const vs=[], as=[]; let info=null;
    f.onError=e=>rej(new Error(String(e)));
    f.onReady=i=>{ info=i; const vt=i.videoTracks[0], at=i.audioTracks[0];
      if(vt) f.setExtractionOptions(vt.id,'v',{nbSamples:1e9}); if(at) f.setExtractionOptions(at.id,'a',{nbSamples:1e9}); f.start(); };
    f.onSamples=(id,user,samples)=>{ (user==='v'?vs:as).push(...samples); };
    try{ buf.fileStart=0; f.appendBuffer(buf); f.flush(); }catch(e){ rej(e); return; }
    if(!info) rej(new Error('Not an MP4/MOV file')); else res({f,info,vs,as});
  });
}
function wcBoxBytes(box){ const s=new DataStream(undefined,0,DataStream.BIG_ENDIAN); box.write(s); return new Uint8Array(s.buffer,8); }
function wcVideoDesc(f,id){ const trak=f.getTrackById(id); for(const e of trak.mdia.minf.stbl.stsd.entries){ const b=e.avcC||e.hvcC||e.vpcC||e.av1C; if(b) return wcBoxBytes(b); } return undefined; }
function wcAudioDesc(f,id){ try{ const trak=f.getTrackById(id); for(const e of trak.mdia.minf.stbl.stsd.entries){ const d=e.esds&&e.esds.esd&&e.esds.esd.descs&&e.esds.esd.descs[0]; const s=d&&d.descs&&d.descs[0]; if(s&&s.data) return new Uint8Array(s.data); } }catch(e){} return undefined; }
const wcSleep=ms=>new Promise(r=>setTimeout(r,ms));
/* where the track really starts (edit list), in seconds: skips encoder priming so sound and picture line up like in the player */
function wcStart(f,tr,samples){ try{ const t=f.getTrackById(tr.id), el=t.edts&&t.edts.elst&&t.edts.elst.entries; if(el&&el.length){ const e=el.find(x=>x.media_time>=0); if(e) return e.media_time/tr.timescale; } }catch(e){} return Math.min(...samples.slice(0,30).map(s=>s.cts))/tr.timescale; }

async function exportFrameByFrame(onProg){
  if(!(window.VideoEncoder&&window.VideoDecoder&&window.VideoFrame&&window.EncodedVideoChunk&&window.MP4Box&&window.Mp4Muxer)) return null;
  const buf=await videoBlob.arrayBuffer();
  let dm; try{ dm=await wcDemux(buf); }catch(e){ return null; }               /* not MP4/MOV: use the recorder */
  const {f,info,vs,as}=dm, vt=info.videoTracks[0]; if(!vt||!vs.length) return null;
  const m=vt.matrix||[]; if(m.length&&(Math.abs(m[0])<0.5)) return null;           /* rotated phone clip: the recorder handles rotation */
  const dcfg={codec:vt.codec, codedWidth:vt.video.width, codedHeight:vt.video.height, description:wcVideoDesc(f,vt.id)};
  try{ if(!(await VideoDecoder.isConfigSupported(dcfg)).supported) return null; }catch(e){ return null; }
  const W=canvas.width, H=canvas.height, q=project._exportQ||1080, bitrate=q===720?5e6:9e6;
  const fps=Math.min(60,Math.max(15,Math.round(vt.nb_samples/((vt.duration/vt.timescale)||1))||30));
  let ecfg=null;
  for(const hw of ['prefer-hardware','no-preference']) for(const codec of ['avc1.640033','avc1.640028','avc1.4d0033','avc1.4d0028','avc1.42003e','avc1.42002a']){
    if(ecfg) break; const c={codec,width:W,height:H,bitrate,framerate:fps,hardwareAcceleration:hw,avc:{format:'avc'}};
    try{ if((await VideoEncoder.isConfigSupported(c)).supported) ecfg=c; }catch(e){} }
  if(!ecfg) return null;
  /* audio: copy the original AAC sound as it is (no re-encoding, always in sync) */
  const at=info.audioTracks[0]; let aOK=false, aDesc;
  if(at&&as.length){ if(!/^mp4a/.test(at.codec)||!window.EncodedAudioChunk) return null; aDesc=wcAudioDesc(f,at.id); aOK=true; }
  const target=new Mp4Muxer.ArrayBufferTarget();
  const muxer=new Mp4Muxer.Muxer({target, fastStart:'in-memory', firstTimestampBehavior:'cross-track-offset',
    video:{codec:'avc',width:W,height:H,frameRate:fps},
    audio:aOK?{codec:'aac',sampleRate:at.audio.sample_rate,numberOfChannels:at.audio.channel_count}:undefined});
  let err=null;
  const enc=new VideoEncoder({output:(chunk,meta)=>{ const md=meta&&meta.decoderConfig?{decoderConfig:{...meta.decoderConfig,colorSpace:meta.decoderConfig.colorSpace||undefined}}:undefined; muxer.addVideoChunk(chunk,md); }, error:e=>{ err=e; }});
  enc.configure(ecfg);
  const frames=[]; const dec=new VideoDecoder({output:fr=>frames.push(fr), error:e=>{ err=e; }});
  dec.configure(dcfg);
  const t0=wcStart(f,vt,vs);                 /* first shown frame = 0:00, like the player */
  const total=vs.length; let done=0, nextKey=0;
  const fdur=Math.round(1e6/fps); const handle=fr=>{ const tsec=fr.timestamp/1e6-t0, fd=fr.duration&&fr.duration>0?fr.duration:fdur;
    drawFrame(fr,Math.max(0,tsec)); fr.close();
    const us=Math.max(0,Math.round(tsec*1e6)); const out=new VideoFrame(canvas,{timestamp:us,duration:fd});
    const key=tsec>=nextKey; if(key) nextKey=tsec+2; enc.encode(out,{keyFrame:key}); out.close();
    done++; if(done%5===0) onProg(done/total); };
  for(let i=0;i<vs.length;i++){
    if(err) throw err; const s=vs[i];
    dec.decode(new EncodedVideoChunk({type:s.is_sync?'key':'delta', timestamp:Math.round(s.cts*1e6/s.timescale), duration:Math.round(s.duration*1e6/s.timescale), data:s.data}));
    while(frames.length) handle(frames.shift());
    while(dec.decodeQueueSize>6||enc.encodeQueueSize>6){ await wcSleep(2); while(frames.length) handle(frames.shift()); if(err) throw err; }
    if(i%30===0) await wcSleep(0);                                                 /* keep the page responsive */
  }
  await dec.flush(); while(frames.length) handle(frames.shift()); dec.close();
  await enc.flush(); enc.close(); if(err) throw err;
  if(aOK){ let first=true; const a0=wcStart(f,at,as);
    for(const s of as){ const ts=Math.round(s.cts*1e6/s.timescale-a0*1e6); if(ts<0) continue;
      const ch=new EncodedAudioChunk({type:'key', timestamp:ts, duration:Math.round(s.duration*1e6/s.timescale), data:s.data});
      muxer.addAudioChunk(ch, first?{decoderConfig:{codec:at.codec,sampleRate:at.audio.sample_rate,numberOfChannels:at.audio.channel_count,description:aDesc}}:undefined); first=false; } }
  muxer.finalize(); onProg(1);
  return new Blob([target.buffer],{type:'video/mp4'});
}

function finishExport(blob,ext){ const bar=$('exProgress'), st=$('exStatus'), btn=$('btnExport');
  bar.style.width='100%'; st.textContent='✅ Export complete ('+(blob.size/1048576).toFixed(1)+' MB, '+ext.toUpperCase()+').'; exporting=false; btn.disabled=false;
  const a=$('doneDl'); if(a._u) URL.revokeObjectURL(a._u); a._u=URL.createObjectURL(blob); a.href=a._u; a.download=baseName()+'-captioned.'+ext;
  $('doneInfo').textContent=ext==='mp4'?'Your MP4 is ready for Reels, TikTok and Shorts.':'Your video is ready (WebM). For MP4, use the latest Chrome or Edge.'; openModal('mDone'); }
$('btnExport').addEventListener('click',async()=>{
  if(exporting||!project) return; if(!project.captions.length){ toast('Add captions first (Captions tab).'); return; }
  exporting=true; const btn=$('btnExport'); btn.disabled=true; await loadAllFonts();
  $('exProgressWrap').classList.remove('hidden'); const bar=$('exProgress'), st=$('exStatus');
  project._exportQ=+$('quality').value; setupCanvas(); video.pause();
  st.textContent='Preparing video…'; bar.style.width='0%';
  let blob=null;
  try{ blob=await exportFrameByFrame(p=>{ bar.style.width=(p*100).toFixed(1)+'%'; st.textContent='Exporting frame by frame… '+Math.round(p*100)+'%'; }); }
  catch(e){ console.warn('Frame-by-frame export failed, using the recorder instead:',e); blob=null; }
  if(blob){ project._exportQ=null; setupCanvas(); drawFrame(); finishExport(blob,'mp4'); return; }
  await exportRealtime();
});
/* fallback: real-time recorder (older browsers, WebM files, rotated phone clips) */
async function exportRealtime(){
  const btn=$('btnExport'), bar=$('exProgress'), st=$('exStatus');
  const mime=pickMime(); if(mime===null||!canvas.captureStream){ toast('Video export needs Chrome or Edge.',5000); exporting=false; btn.disabled=false; project._exportQ=null; setupCanvas(); return; }
  project._exportQ=+$('quality').value; setupCanvas(); ensureAudioGraph(); if(audioCtx&&audioCtx.state==='suspended') await audioCtx.resume();
  /* warm up the decoder so the first second doesn't stutter: play a moment silently, then go back to the start */
  const seek0=()=>new Promise(r=>{ const to=setTimeout(r,2000); video.onseeked=()=>{ video.onseeked=null; clearTimeout(to); r(); }; video.currentTime=0; });
  video.pause(); await seek0(); st.textContent='Preparing video…';
  if(video.readyState<4) await new Promise(r=>{ const to=setTimeout(r,4000); video.addEventListener('canplaythrough',()=>{ clearTimeout(to); r(); },{once:true}); });
  if(outGain) outGain.gain.value=0.0001; try{ await video.play(); await new Promise(r=>setTimeout(r,700)); }catch(e){} video.pause(); await seek0();
  drawFrame();
  const stream=canvas.captureStream(30); if(recDest) recDest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
  const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:project._exportQ===720?5e6:9e6,audioBitsPerSecond:160000}:undefined);
  const chunks=[]; rec.ondataavailable=e=>{ if(e.data&&e.data.size) chunks.push(e.data); }; const done=new Promise(r=>rec.onstop=r);
  if(outGain) outGain.gain.value=0.0001; rec.start(250); try{ rec.pause(); }catch(e){} st.textContent='Recording… keep this tab open.';
  const prog=setInterval(()=>{ const p=video.duration?video.currentTime/video.duration:0; bar.style.width=(p*100).toFixed(1)+'%'; st.textContent='Exporting… '+Math.round(p*100)+'% — keep this tab open.'; },300);
  const ended=new Promise(r=>{ video.onended=()=>{ video.onended=null; r(); }; });
  /* resume recording only when the video is really showing frames, so the start has no frozen moment */
  const rolling=new Promise(r=>{ const to=setTimeout(r,1500); if(video.requestVideoFrameCallback) video.requestVideoFrameCallback(()=>{ clearTimeout(to); r(); }); else video.addEventListener('playing',()=>{ clearTimeout(to); r(); },{once:true}); });
  await video.play(); await rolling; drawFrame(); try{ if(rec.state==='paused') rec.resume(); }catch(e){}
  await ended; await new Promise(r=>setTimeout(r,250));
  rec.stop(); await done; clearInterval(prog); if(outGain) outGain.gain.value=1; project._exportQ=null; setupCanvas();
  const type=(mime||'video/webm').split(';')[0], ext=type.includes('mp4')?'mp4':'webm', blob=new Blob(chunks,{type});
  bar.style.width='100%'; st.textContent='✅ Export complete ('+(blob.size/1048576).toFixed(1)+' MB, '+ext.toUpperCase()+').'; exporting=false; btn.disabled=false;
  const a=$('doneDl'); if(a._u) URL.revokeObjectURL(a._u); a._u=URL.createObjectURL(blob); a.href=a._u; a.download=baseName()+'-captioned.'+ext;
  $('doneInfo').textContent=ext==='mp4'?'Your MP4 is ready for Reels, TikTok and Shorts.':'Your video is ready (WebM). For MP4, use the latest Chrome or Edge.'; openModal('mDone');
}
const cueText=c=>c.words.map(w=>w.t).join(' ');
$('btnSrt').addEventListener('click',()=>{ if(!project.captions.length) return toast('No captions yet.'); download(baseName()+'.srt',project.captions.map((c,i)=>(i+1)+'\n'+stamp(c.start,',')+' --> '+stamp(c.end,',')+'\n'+cueText(c)+'\n').join('\n')); });
$('btnVtt').addEventListener('click',()=>{ if(!project.captions.length) return toast('No captions yet.'); download(baseName()+'.vtt','WEBVTT\n\n'+project.captions.map(c=>stamp(c.start,'.')+' --> '+stamp(c.end,'.')+'\n'+cueText(c)+'\n').join('\n'),'text/vtt'); });
$('btnTxt').addEventListener('click',()=>{ if(!project.captions.length) return toast('No captions yet.'); download(baseName()+'-transcript.txt',project.captions.map(cueText).join(' ')); });

/* =========================================================
   PROJECTS
   ========================================================= */
async function saveNow(){ clearTimeout(saveTimer); if(project&&videoBlob){ project.updated=Date.now(); try{ await DB.put({...project,video:videoBlob}); }catch(e){} } }
$('btnNew').addEventListener('click',()=>{ if(!project){ resetAll(); return; } openModal('mNew'); });
$('confirmNew').addEventListener('click',async()=>{ closeModals(); await saveNow(); resetAll(); });
$('homeLink').addEventListener('click',e=>{ e.preventDefault(); if(project) openModal('mNew'); });
$('btnProjects').addEventListener('click',async()=>{ const list=$('plist'); list.innerHTML='<p class="muted small">Loading…</p>'; openModal('mProjects');
  let items=[]; try{ items=await DB.all(); }catch(e){ list.innerHTML='<p class="muted small">Projects are not available in private/incognito mode.</p>'; return; }
  if(!items.length){ list.innerHTML='<p class="muted small">No saved projects yet. Upload a video to start.</p>'; return; }
  list.innerHTML=''; items.forEach(p=>{ const el=document.createElement('div'); el.className='pitem';
    el.innerHTML='<div class="n"><b></b><span></span></div><button class="btn small">Open</button><button class="btn small danger" title="Delete">🗑</button>';
    el.querySelector('b').textContent=p.name; el.querySelector('span').textContent=new Date(p.updated).toLocaleString()+' · '+p.count+' captions';
    const [bo,bd]=el.querySelectorAll('button'); bo.onclick=()=>{ closeModals(); openProject(p.id); };
    bd.onclick=async()=>{ if(bd.dataset.sure!=='1'){ bd.dataset.sure='1'; bd.textContent='Sure?'; return; } await DB.del(p.id); el.remove(); };
    list.appendChild(el); }); });
async function openProject(id){ try{ const p=await DB.get(id); if(!p){ toast('Project not found.'); return; } const vb=p.video; delete p.video; await saveNow(); await loadVideo(vb,p.name,p); toast('Opened "'+p.name+'"'); }catch(e){ toast('Could not open project: '+e.message,4000); } }

/* init */
$('year').textContent=new Date().getFullYear();
checkResume();
