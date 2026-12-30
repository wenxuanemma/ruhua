// pages/calibrate.jsx
// Calibration tool for the 6 paintings used in the 入画 app.
// Drag boxes to set face regions for each named figure.
// Output coordinates go into composite.js FACE_REGIONS.
// Visit http://localhost:3000/calibrate

import { useState, useEffect, useRef, useCallback } from 'react';

const C = {
  bg: '#0c0904', gold: '#c9a84c', red: '#e24b4a',
  text: '#f2e2c0', dim: 'rgba(242,226,192,0.45)',
};

const PAINTINGS = [
  { id:'hanxizai', title:'韩熙载夜宴图', directImageUrl:'/paintings/hanxizai.jpg',
    figures:[
      {id:'guest',  name:'宾客'},
      {id:'host',   name:'韩熙载'},
      {id:'dancer', name:'乐伎'},
      {id:'official', name:'侍立官员'},
      {id:'attendant', name:'执杖宾客'},
      {id:'lady', name:'白衣侍女'},
      {id:'maid', name:'蓝衣少女'},
    ]},
  { id:'gongle', title:'宫乐图', directImageUrl:'/paintings/gongle.jpg',
    figures:[
      {id:'pipa',     name:'琵琶仕女'},
      {id:'guzheng',  name:'古筝仕女'},
      {id:'clapper',  name:'执拍侍女'},
      {id:'listener', name:'听乐仕女'},
      {id:'maid', name:'侍立宫女'},
    ]},
  { id:'daolian', title:'捣练图', directImageUrl:'/paintings/daolian.jpg',
    figures:[
      {id:'girl',     name:'粉衣小童'},
      {id:'threader', name:'穿针仕女'},
      {id:'stretcher', name:'展练仕女'},
      {id:'ironer', name:'熨绢仕女'},
      {id:'fanner', name:'扇火侍女'},
      {id:'pounder', name:'捣练仕女'},
    ]},
  { id:'yinger', title:'戏婴图', directImageUrl:'/paintings/yinger.jpg',
    figures:[
      {id:'topleft',    name:'左上仕女'},
      {id:'bottomleft', name:'左下仕女'},
      {id:'topcenter',  name:'中上仕女'},
      {id:'right',      name:'右侧仕女'},
    ]},
  { id:'tiaoqin', title:'调琴啜茗图', directImageUrl:'/paintings/tiaoqin.jpg',
    figures:[
      {id:'lady',   name:'调琴仕女'},
      {id:'seated', name:'静坐仕女'},
      {id:'attendant', name:'托盘侍女'},
    ]},
  { id:'huishan', title:'挥扇仕女图', directImageUrl:'/paintings/huishan.jpg',
    figures:[
      {id:'center', name:'执瓶仕女'},
      {id:'seated', name:'倚坐仕女'},
      {id:'dreamer', name:'支颐仕女'},
    ]},
  { id:'mingdaidihou_taizu', title:'明太祖 · 孝慈高皇后', directImageUrl:'/paintings/mingdaidihou_taizu.jpg',
    figures:[
      {id:'empress', name:'孝慈高皇后'},
      {id:'emperor', name:'明太祖'},
    ]},
  { id:'mingdaidihou_xuanzong', title:'明宣宗 · 孝恭章皇后', directImageUrl:'/paintings/mingdaidihou_xuanzong.jpg',
    figures:[
      {id:'empress', name:'孝恭章皇后'},
      {id:'emperor', name:'明宣宗'},
    ]},
  { id:'mingdaidihou_xiaozong', title:'明孝宗 · 孝康敬皇后', directImageUrl:'/paintings/mingdaidihou_xiaozong.jpg',
    figures:[
      {id:'empress', name:'孝康敬皇后'},
      {id:'emperor', name:'明孝宗'},
    ]},
  { id:'kulou', title:'骷髅幻戏图', directImageUrl:'/paintings/kulou.jpg',
    figures:[
      {id:'mother', name:'哺乳妇人'},
      {id:'girl', name:'拦童少女'},
      {id:'skeleton', name:'提线骷髅'},
    ]},
  { id:'zhongkui_fangxun', title:'方薰·钟馗像', directImageUrl:'/paintings/zhongkui_fangxun.jpg',
    figures:[ {id:'zhongkui', name:'钟馗'} ]},
  { id:'guoguo', title:'虢国夫人游春图', directImageUrl:'/paintings/guoguo.jpg',
    figures:[
      {id:'guoguo', name:'虢国夫人'},
      {id:'hanguo', name:'韩国夫人'},
      {id:'rider', name:'白衣从骑'},
      {id:'leader', name:'前导从骑'},
      {id:'maid', name:'红衣侍女'},
      {id:'girl', name:'双鬟少女'},
    ]},
  { id:'hongli_xuejing', title:'弘历雪景行乐图', directImageUrl:'/paintings/hongli_xuejing.jpg',
    figures:[
      {id:'qianlong', name:'乾隆'},
      {id:'consort', name:'侍立后妃'},
      {id:'consort2', name:'侧首后妃'},
      {id:'prince', name:'执戟皇子'},
      {id:'waving', name:'招手皇子'},
      {id:'fruit', name:'捧果皇子'},
    ]},
  { id:'dongri_yingxi', title:'冬日婴戏图', directImageUrl:'/paintings/dongri_yingxi.jpg',
    figures:[
      {id:'sister', name:'姐姐'},
      {id:'brother', name:'弟弟'},
    ]},
  { id:'xueye_fangpu', title:'雪夜访普图', directImageUrl:'/paintings/xueye_fangpu.jpg',
    figures:[
      {id:'taizu', name:'宋太祖'},
      {id:'zhaopu', name:'赵普'},
      {id:'wife', name:'赵普之妻'},
    ]},
  { id:'hongli_suichao', title:'岁朝行乐图', directImageUrl:'/paintings/hongli_suichao.jpg',
    figures:[
      {id:'qianlong', name:'岁朝乾隆'},
      {id:'fan', name:'执扇宫女'},
      {id:'prince', name:'扶肩皇子'},
      {id:'boy', name:'持戟皇子'},
      {id:'tray', name:'捧盘侍者'},
    ]},
  { id:'hongli_baozhu', title:'庭前爆竹', directImageUrl:'/paintings/hongli_baozhu.jpg',
    figures:[
      {id:'firecracker', name:'点爆竹皇子'},
      {id:'pink', name:'扬臂皇子'},
      {id:'green', name:'抱柴皇子'},
      {id:'peach', name:'捧桃皇子'},
    ]},
];
// Figure colors so each role is visually distinct
const FIG_COLORS = ['#e24b4a','#c9a84c','#4ab4e2','#4ae27a','#e24ab4','#b44ae2'];

export default function Calibrate() {
  const [pIdx, setPIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [vals, setVals] = useState({});   // {paintingId_figureId: {x,y,w,h}}
  const [imgUrl, setImgUrl] = useState('');
  const [imgSize, setImgSize] = useState({w:1,h:1});
  const [dragging, setDragging] = useState(null);
  const draggingRef = useRef(null);
  const valsRef = useRef({});
  const imgRef = useRef(null);

  useEffect(() => { valsRef.current = vals; }, [vals]);

  // Live preview (dev): composite the saved test portrait with the box as it
  // is on screen, ~0.5s after a figure's box stops changing.
  const [previews, setPreviews] = useState({}); // {key: {url} | {loading} | {error}}
  const previewedRef = useRef({});              // key -> JSON of the box last previewed
  const runPreview = useCallback(async (paintingId, figId) => {
    const key = `${paintingId}_${figId}`;
    const v = valsRef.current[key];
    if (!v) return;
    const { _original, ...region } = v;
    previewedRef.current[key] = JSON.stringify(region);
    setPreviews(p => ({ ...p, [key]: { ...p[key], loading: true } }));
    try {
      const r = await fetch('/api/dev-preview', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paintingId, figureId: figId, region }) });
      const j = await r.json();
      setPreviews(p => ({ ...p, [key]: r.ok ? { url: j.url } : { error: j.error || r.status } }));
    } catch (e) {
      setPreviews(p => ({ ...p, [key]: { error: e.message } }));
    }
  }, []);

  const painting = PAINTINGS[pIdx];

  useEffect(() => {
    if (dragging) return;
    const t = setTimeout(() => {
      for (const f of painting.figures) {
        const key = `${painting.id}_${f.id}`;
        const v = vals[key]; if (!v) continue;
        const { _original, ...region } = v;
        if (previewedRef.current[key] !== JSON.stringify(region)) runPreview(painting.id, f.id);
      }
    }, 500);
    return () => clearTimeout(t);
  }, [vals, dragging, painting, runPreview]);

  // Load saved FACE_REGIONS from composite.js via API
  useEffect(() => {
    fetch('/api/face-regions')
      .then(r => r.json())
      .then(regions => {
        const loaded = {};
        for (const [paintingId, figures] of Object.entries(regions)) {
          for (const [figId, v] of Object.entries(figures)) {
            if (v.x !== undefined) { // skip nested objects like visitor
              loaded[`${paintingId}_${figId}`] = { ...v, _original: v };
            }
          }
        }
        setVals(loaded);
      })
      .catch(() => {}); // silently fall back to hardcoded defaults
  }, []);

  // Fetch painting image when painting changes
  useEffect(() => {
    setImgUrl('');
    if (painting.directImageUrl) {
      setImgUrl(painting.directImageUrl);
    } else if (painting.commonsTitle) {
      const enc = encodeURIComponent(painting.commonsTitle);
      fetch(`https://commons.wikimedia.org/w/api.php?action=query&titles=File:${enc}&prop=imageinfo&iiprop=url&iiurlwidth=1200&format=json&origin=*`)
        .then(r=>r.json()).then(d=>{
          const pages=d.query?.pages; const page=pages&&Object.values(pages)[0];
          const url=page?.imageinfo?.[0]?.thumburl||page?.imageinfo?.[0]?.url;
          if(url) setImgUrl(url);
        }).catch(()=>{});
    } else if (painting.wikiTitle) {
      fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${painting.wikiTitle}`)
        .then(r=>r.json()).then(d=>{
          const url=d.originalimage?.source||d.thumbnail?.source;
          if(url) setImgUrl(url);
        }).catch(()=>{});
    }
  }, [pIdx]);

  const onImgLoad = () => {
    if (imgRef.current) setImgSize({w:imgRef.current.offsetWidth, h:imgRef.current.offsetHeight});
  };
  useEffect(() => { onImgLoad(); }, [zoom]);

  const getVal = (figId) => {
    const key = `${painting.id}_${figId}`;
    return valsRef.current[key] || { x:0.45, y:0.45, w:0.10, h:0.10 }; // placeholder until API loads
  };

  // Auto-detect faceSize by running MediaPipe on the painting figure crop.
  // Image is fetched server-side to avoid canvas CORS tainted error.
  const autoDetectFaceSize = async (figId) => {
    if (!imgUrl) return;
    const key = `${painting.id}_${figId}`;
    const v = getVal(figId);
    if (!v.x) return;

    try {
      // Send painting URL + crop region to server — server fetches + crops + detects
      const res = await fetch(`/api/detect-face`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          painting_url: imgUrl,
          crop: { x: v.x, y: v.y, w: v.w, h: v.h },
        }),
      });
      if (!res.ok) throw new Error('detect failed');
      const { box, faceSize, faceCenter, error } = await res.json();
      if (error) throw new Error(error);
      if (!box) throw new Error('no face detected');
      const updates = {};
      if (faceSize != null) updates.faceSize = faceSize;
      if (faceCenter != null) updates.faceCenter = faceCenter;
      setVals(prev => ({ ...prev, [key]: { ...prev[key], ...updates } }));
      alert(`Auto detect for ${figId}: faceSize=${faceSize} faceCenter=(${faceCenter?.cx},${faceCenter?.cy})`);
    } catch(e) {
      alert(`Auto detect failed: ${e.message}`);
    }
  };

  const getMousePos = (e) => {
    const rect = imgRef.current?.getBoundingClientRect();
    if (!rect) return {x:0,y:0};
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top)  / rect.height)),
    };
  };

  // Window-level drag handlers using refs
  useEffect(() => {
    const onMove = (e) => {
      const drag = draggingRef.current;
      if (!drag || !imgRef.current) return;
      e.preventDefault();
      const pos = getMousePos(e);
      const dx = pos.x - drag.startX;
      const dy = pos.y - drag.startY;
      const ob = drag.origBox;
      const key = `${drag.paintingId}_${drag.figId}`;

      setVals(prev => {
        if (drag.type === 'skinSample') {
          return { ...prev, [key]: { ...ob,
            skinSample: { cx: Math.max(0,Math.min(1,ob.skinSample.cx+dx)), cy: Math.max(0,Math.min(1,ob.skinSample.cy+dy)), r: ob.skinSample.r||0.008 }
          }};
        }
        const b = drag.type === 'move' ? {
          x: Math.max(0, Math.min(1-ob.w, ob.x+dx)),
          y: Math.max(0, Math.min(1-ob.h, ob.y+dy)),
          w: ob.w, h: ob.h, angle: ob.angle||0,
        } : (() => {
          let {x,y,w,h} = ob;
          const c = drag.corner;
          // Minimum size is 6 source pixels, not a fixed fraction: on long
          // scrolls (虢国夫人游春图) faces are under 1% of the width, so the old
          // 0.01 floor stopped boxes from narrowing. When the floor is hit on a
          // left/top corner, pin the opposite edge instead of sliding the box.
          const nat = imgRef.current;
          const minW = 6 / (nat.naturalWidth || 1000), minH = 6 / (nat.naturalHeight || 1000);
          const right = ob.x + ob.w, bottom = ob.y + ob.h;
          if (c==='br') { w=Math.max(minW,ob.w+dx); h=Math.max(minH,ob.h+dy); }
          if (c==='bl') { w=Math.max(minW,ob.w-dx); x=right-w; h=Math.max(minH,ob.h+dy); }
          if (c==='tr') { h=Math.max(minH,ob.h-dy); y=bottom-h; w=Math.max(minW,ob.w+dx); }
          if (c==='tl') { w=Math.max(minW,ob.w-dx); x=right-w; h=Math.max(minH,ob.h-dy); y=bottom-h; }
          return { x:Math.max(0,x), y:Math.max(0,y), w:Math.min(1,w), h:Math.min(1,h), angle:ob.angle||0 };
        })();
        return { ...prev, [key]: { ...prev[key], ...b } };
      });
    };
    const onUp = () => {
      draggingRef.current = null;
      setDragging(null);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  const onImgMouseDown = useCallback((e) => {
    if (!imgRef.current) return;
    e.preventDefault();
    const pos = getMousePos(e);
    // Hit areas in screen pixels. They used to be fractions of the painting's
    // width/height, so on very wide paintings (调琴啜茗图, 戏婴图) or when zoomed
    // the skin-sample dot's grab area grew huge and swallowed clicks on the box.
    const rect = imgRef.current.getBoundingClientRect();
    const near = (ax, ay, bx, by, px) =>
      Math.abs((ax - bx) * rect.width) < px && Math.abs((ay - by) * rect.height) < px;

    // Check skinSample dot drag first
    for (let fi = 0; fi < painting.figures.length; fi++) {
      const fig = painting.figures[fi];
      const v = getVal(fig.id);
      if (v.skinSample) {
        const { cx, cy } = v.skinSample;
        if (near(pos.x, pos.y, cx, cy, 7)) {
          const d = { type:'skinSample', paintingId:painting.id, figId:fig.id,
                      startX:pos.x, startY:pos.y, origBox:{...v} };
          draggingRef.current = d; setDragging(d); return;
        }
      }
    }

    for (let fi = 0; fi < painting.figures.length; fi++) {
      const fig = painting.figures[fi];
      const v = getVal(fig.id);
      // Handles are drawn rotated with the box (CSS rotate around its centre),
      // so hit-test the rotated positions -- on tilted boxes (戏婴图, ~15-20°)
      // the unrotated corners missed the visible arrows entirely.
      const a = (v.angle || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
      const cxp = (v.x + v.w / 2) * rect.width, cyp = (v.y + v.h / 2) * rect.height;
      const rot = (dx, dy) => {
        const px = dx * v.w * rect.width, py = dy * v.h * rect.height;
        return { x: (cxp + px * ca - py * sa) / rect.width, y: (cyp + px * sa + py * ca) / rect.height };
      };
      const corners = [
        {name:'tl', ...rot(-0.5, -0.5)},
        {name:'tr', ...rot( 0.5, -0.5)},
        {name:'bl', ...rot(-0.5,  0.5)},
        {name:'br', ...rot( 0.5,  0.5)},
      ];
      for (const c of corners) {
        if (near(pos.x, pos.y, c.x, c.y, 14)) {
          const d = { type:'resize', paintingId:painting.id, figId:fig.id,
                      corner:c.name, startX:pos.x, startY:pos.y, origBox:{...v} };
          draggingRef.current = d; setDragging(d); return;
        }
      }
      if (pos.x>=v.x && pos.x<=v.x+v.w && pos.y>=v.y && pos.y<=v.y+v.h) {
        const d = { type:'move', paintingId:painting.id, figId:fig.id,
                    startX:pos.x, startY:pos.y, origBox:{...v} };
        draggingRef.current = d; setDragging(d); return;
      }
    }
  }, [painting, zoom]);

  // Build output
  const allOutput = PAINTINGS.map(p => {
    const figures = p.figures.map(f => {
      const key = `${p.id}_${f.id}`;
      const v = vals[key];
      if (!v) return `    ${f.id.padEnd(12)}: { /* loading... */ }`;
      return `    ${f.id.padEnd(12)}: { x:${v.x.toFixed(4)}, y:${v.y.toFixed(4)}, w:${v.w.toFixed(4)}, h:${v.h.toFixed(4)}, angle:${v.angle??0} },`;
    }).join('\n');
    return `  ${p.id}: {\n${figures}\n  },`;
  }).join('\n');

  const B = (active) => ({
    padding:'5px 12px', fontSize:13, cursor:'pointer', borderRadius:4,
    border:`1px solid ${active?C.gold:'rgba(201,168,76,0.3)'}`,
    background: active?'rgba(201,168,76,0.15)':'transparent',
    color: active?C.text:'rgba(242,226,192,0.55)',
  });

  return (
    <div style={{minHeight:'100vh',background:C.bg,color:C.text,fontFamily:'sans-serif',padding:24}}>
      <div style={{fontSize:22,marginBottom:8,color:C.gold}}>入画 · App Painting Calibration</div>
      <div style={{fontSize:11,color:C.dim,marginBottom:16}}>
        Drag boxes or corners to set face regions for each figure → copy output into composite.js
      </div>

      {/* Painting selector */}
      <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:10}}>
        {PAINTINGS.map((p,i)=>(
          <button key={p.id} style={B(i===pIdx)} onClick={()=>setPIdx(i)}>{p.title}</button>
        ))}
      </div>

      {/* Zoom */}
      <div style={{display:'flex',gap:6,alignItems:'center',marginBottom:8,fontSize:11,color:C.dim}}>
        zoom:
        {[1,2,3,4,6].map(z=>(
          <button key={z} style={B(z===zoom)} onClick={()=>setZoom(z)}>{z}×</button>
        ))}
        {zoom>1 && <span>scroll inside the frame to pan</span>}
      </div>

      {/* Live preview with the test selfie (dev) */}
      <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:10}}>
        {painting.figures.map((f, fi) => {
          const pv = previews[`${painting.id}_${f.id}`] || {};
          return (
            <div key={f.id} style={{width:180,fontSize:11,color:C.dim}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:3}}>
                <span style={{color:FIG_COLORS[fi % FIG_COLORS.length]}}>{f.name}</span>
                <span>{pv.loading ? '⏳' : ''}
                  <button style={{...B(false),padding:'0 6px',fontSize:10,marginLeft:4}} onClick={()=>runPreview(painting.id, f.id)}>↻</button></span>
              </div>
              {pv.url
                ? <img src={pv.url} alt={f.name} style={{width:180,height:180,objectFit:'contain',background:'#18110a',opacity:pv.loading?0.5:1,border:'1px solid rgba(201,168,76,0.2)'}}/>
                : <div style={{width:180,height:180,background:'#18110a',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',padding:8,boxSizing:'border-box'}}>
                    {pv.error ? `⚠ ${pv.error}` : 'preview…'}</div>}
            </div>
          );
        })}
      </div>

      {/* Image + boxes */}
      <div style={{maxWidth:'100%',maxHeight:zoom>1?'80vh':'none',overflow:zoom>1?'auto':'visible',marginBottom:12}}>
      <div style={{position:'relative',display:'inline-block'}}
           onMouseDown={onImgMouseDown}>
        {imgUrl
          ? <img ref={imgRef} src={imgUrl} alt={painting.title}
              style={{display:'block',
                      ...(zoom>1 ? {height:500*zoom,maxWidth:'none'} : {maxWidth:'100%',maxHeight:500}),
                      border:'1px solid rgba(201,168,76,0.2)',userSelect:'none'}}
              onLoad={onImgLoad} draggable={false}/>
          : <div style={{width:500,height:300,background:'#18110a',
                         border:'1px solid rgba(201,168,76,0.2)',display:'flex',
                         alignItems:'center',justifyContent:'center',color:C.dim}}>
              Loading painting…
            </div>
        }

        {/* Figure ovals */}
        {painting.figures.map((fig, fi) => {
          const v = getVal(fig.id);
          const color = FIG_COLORS[fi % FIG_COLORS.length];
          const isDragging = dragging?.figId === fig.id;
          const px = v.x * imgSize.w, py = v.y * imgSize.h;
          const pw = v.w * imgSize.w, ph = v.h * imgSize.h;
          const hw = 10;
          return (
            <div key={fig.id} style={{
              position:'absolute', left:px, top:py, width:pw, height:ph,
              boxSizing:'border-box', cursor:'move',
              transform:`rotate(${v.angle||0}deg)`,
              transformOrigin:'center center',
            }}>
              <div style={{
                position:'absolute', left:0, top:0, width:'100%', height:'100%',
                borderRadius:'50%',
                border:`1px solid ${color}88`,
                background: isDragging ? `${color}22` : `${color}11`,
                pointerEvents:'none',
              }}/>
              {[
                [0,     0,     'tl', '\u2196'],
                [pw-hw, 0,     'tr', '\u2197'],
                [0,     ph-hw, 'bl', '\u2199'],
                [pw-hw, ph-hw, 'br', '\u2198'],
              ].map(([cx,cy,corner,arrow])=>(
                <div key={corner} style={{
                  position:'absolute', left:cx, top:cy,
                  width:hw, height:hw,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:9, color:color, cursor:'nwse-resize', zIndex:10,
                  textShadow:'0 0 2px #000',
                }}>{arrow}</div>
              ))}
              {/* Label */}
              <div style={{position:'absolute',top:-18,left:0,
                background:color,color:'#000',fontSize:10,
                padding:'1px 5px',whiteSpace:'nowrap',borderRadius:2}}>
                {fig.name}
              </div>
            </div>
          );
        })}
        {/* skinSample dots */}
        {painting.figures.map((fig, fi) => {
          const v = getVal(fig.id);
          const color = FIG_COLORS[fi % FIG_COLORS.length];
          if (!v.skinSample) return null;
          const { cx, cy } = v.skinSample;
          const dotX = cx * imgSize.w;
          const dotY = cy * imgSize.h;
          const dotR = Math.max(4, (v.skinSample.r || v.w * 0.15) * imgSize.w);
          return (
            <div key={`skin_${fig.id}`} style={{
              position:'absolute',
              left: dotX - dotR, top: dotY - dotR,
              width: dotR*2, height: dotR*2,
              borderRadius:'50%',
              border: `1px solid ${color}88`,
              background: `${color}55`,
              cursor:'move',
              boxSizing:'border-box',
              pointerEvents:'all',
              zIndex:20,
            }}>
              {/* crosshair */}
              <div style={{position:'absolute',left:'50%',top:0,bottom:0,width:1,background:color,transform:'translateX(-50%)'}}/>
              <div style={{position:'absolute',top:'50%',left:0,right:0,height:1,background:color,transform:'translateY(-50%)'}}/>
            </div>
          );
        })}
      </div>
      </div>

      {/* Legend + Angle sliders */}
      <div style={{display:'flex',gap:12,marginBottom:16,flexWrap:'wrap'}}>
        {painting.figures.map((fig,fi)=>{
          const v = getVal(fig.id);
          const color = FIG_COLORS[fi % FIG_COLORS.length];
          return (
            <div key={fig.id} style={{fontSize:12,color:C.dim,
              background:'rgba(0,0,0,0.3)',padding:'6px 10px',borderRadius:4,
              border:`1px solid ${color}33`}}>
              <div style={{marginBottom:4}}>
                <span style={{color,marginRight:4}}>■</span>
                <span style={{color:C.text}}>{fig.name}</span>
                <span style={{marginLeft:8,color:C.dim,fontSize:10}}>
                  x:{v.x?.toFixed(4)} y:{v.y?.toFixed(4)} w:{v.w?.toFixed(4)} h:{v.h?.toFixed(4)}
                </span>
                {v.skinSample
                  ? <span style={{marginLeft:8,color:'#00ff88',fontSize:10}}>
                      🎨 skin:({v.skinSample.cx.toFixed(3)},{v.skinSample.cy.toFixed(3)})
                    </span>
                  : <button onClick={() => {
                      const key = `${painting.id}_${fig.id}`;
                      // Place dot at center of face region as starting point
                      setVals(prev => ({...prev, [key]: {...prev[key],
                        skinSample: { cx: v.x+v.w*0.5, cy: v.y+v.h*0.65, r: v.w * 0.15 }
                      }}));
                    }} style={{marginLeft:8,fontSize:9,padding:'1px 5px',cursor:'pointer',
                      background:'rgba(0,255,136,0.1)',border:'1px solid rgba(0,255,136,0.4)',
                      color:'#00ff88',borderRadius:2}}>
                      + skin sample
                    </button>
                }
                {/* Auto faceSize detection */}
                <span style={{marginLeft:8,color:'rgba(242,226,192,0.5)',fontSize:10}}>
                  faceSize:{(v.faceSize ?? 1.0).toFixed(2)}
                </span>
                <button onClick={() => autoDetectFaceSize(fig.id)}
                  style={{marginLeft:4,fontSize:9,padding:'1px 5px',cursor:'pointer',
                    background:'rgba(255,200,50,0.1)',border:'1px solid rgba(255,200,50,0.4)',
                    color:'#ffc832',borderRadius:2}}>
                  auto faceSize
                </button>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                <span style={{fontSize:11,color:C.dim,width:40}}>angle:</span>
                <input type="range" min="-90" max="90" step="1"
                  value={v.angle||0}
                  onChange={e => {
                    const key = `${painting.id}_${fig.id}`;
                    setVals(prev => ({
                      ...prev,
                      [key]: { ...prev[key], angle: parseInt(e.target.value) }
                    }));
                  }}
                  style={{width:100}}
                />
                <span style={{fontSize:11,color:color,width:30}}>
                  {v.angle||0}°
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Output */}
      <div style={{marginTop:16,display:'flex',gap:8,alignItems:'center'}}>
        <button onClick={() => {
          fetch('/api/face-regions')
            .then(r => r.json())
            .then(regions => {
              const loaded = {};
              for (const [paintingId, figures] of Object.entries(regions)) {
                for (const [figId, v] of Object.entries(figures)) {
                  if (v.x !== undefined) {
                    loaded[`${paintingId}_${figId}`] = { ...v, _original: v };
                  }
                }
              }
              setVals(loaded);
            });
        }} style={{padding:'6px 18px',background:'rgba(226,75,74,0.10)',
                   border:`1px solid ${C.red}`,color:C.red,cursor:'pointer',fontSize:13}}>
          ↺ Reset
        </button>
        <button onClick={async () => {
          // Build full regions object from current vals
          const regions = {};
          for (const p of PAINTINGS) {
            regions[p.id] = {};
            for (const f of p.figures) {
              const key = `${p.id}_${f.id}`;
              const v = vals[key];
              if (v) {
                const known = new Set(['x','y','w','h','angle','faceAngle','skinSample','faceSize','faceCenter','foreheadClip','saturation','brightness','rMax','bMax','exactSample','disabled','_original']);
                const extra = Object.fromEntries(Object.entries(v._original||{}).filter(([k])=>!known.has(k)));
                const orig = v._original || {};
                regions[p.id][f.id] = {
                  x:v.x, y:v.y, w:v.w, h:v.h, angle:v.angle??0,
                  faceAngle: orig.faceAngle,
                  ...(v.skinSample            ? { skinSample:    v.skinSample            } : {}),
                  ...(v.faceSize    != null   ? { faceSize:      v.faceSize              } : {}),
                  ...(v.faceCenter            ? { faceCenter:    v.faceCenter            } : {}),
                  ...(v.foreheadClip         ? { foreheadClip:  v.foreheadClip           } : {}),
                  ...(v.saturation  != null ? { saturation:   v.saturation            } : {}),
                  ...(v.brightness  != null ? { brightness:   v.brightness            } : {}),
                  ...(v.rMax        != null ? { rMax:         v.rMax                  } : {}),
                  ...(v.bMax        != null ? { bMax:         v.bMax                  } : {}),
                  ...(v.exactSample         ? { exactSample:  v.exactSample           } : {}),
                  ...(v.disabled            ? { disabled:     v.disabled              } : {}),
                  ...extra,
                };
              }
            }
          }
          const res = await fetch('/api/save-face-regions', {
            method:'POST', headers:{'Content-Type':'application/json'},
            body: JSON.stringify({ regions }),
          });
          if (res.ok) alert('✅ Saved to lib/faceRegions.js — restart dev server to reload');
          else alert('❌ Save failed');
        }} style={{padding:'6px 18px',background:'rgba(201,168,76,0.15)',
                   border:`1px solid ${C.gold}`,color:C.gold,cursor:'pointer',fontSize:13}}>
          💾 Save to lib/faceRegions.js
        </button>
        <span style={{fontSize:11,color:C.dim}}>
          Saves directly to source — no copy/paste needed
        </span>
      </div>

      {/* Preview output */}
      <div style={{marginTop:12,background:'#18110a',border:`1px solid rgba(201,168,76,0.2)`,
                   padding:10,fontSize:11,fontFamily:'monospace',
                   color:'rgba(242,226,192,0.8)',whiteSpace:'pre',overflowX:'auto',
                   lineHeight:1.8,maxHeight:300,overflowY:'auto'}}>
        {allOutput}
      </div>

      <div style={{marginTop:8,fontSize:11,color:C.dim}}>
        Saves directly to source. Angles are preserved from existing file if slider shows 0.
        Use the angle slider to explicitly set a non-zero angle.
      </div>
    </div>
  );
}
