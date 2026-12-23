var WinterCore=(()=>{"use strict";const u={sceneBackground:"#040306",sceneHazeColor:"#6d7988",sceneHaze:100,sceneZoom:100,sceneTilt:43,galaxyVisible:!0,galaxyColor:"#dce8ef",galaxyDensity:100,galaxySpeed:100,particleMode:"snow",groundMode:"snow",particleColor:"#eef4f8",particleSize:100,particleSpeed:100,particleOpacity:85,particleWind:0,particleDepth:100},w={sceneHaze:[0,200],sceneZoom:[65,150],sceneTilt:[0,85],galaxyDensity:[0,100],galaxySpeed:[0,200],particleSize:[20,240],particleSpeed:[0,200],particleOpacity:[0,100],particleWind:[-100,100],particleDepth:[0,100]},p={shape:"classic",bodyColor:"#d6edff",light:"#fafcff",ribbonColor:"#d6edff",ribbonLoops:5.85,topperColor:"#d8f8ff"},c={shape:"classic",bodyColor:"#f5e8f3",light:"#e8b6d3",ribbonColor:"#eeb9d5",ribbonLoops:4.85,topperColor:"#ffe7a5"},C=["shape","bodyColor","light","ornaments","pointSize","brightness","glow","ribbon","ribbonColor","ribbonWidth","ribbonLoops","ribbonGlow","topper","topperColor","topperSize","topperGlow"],s={recipient:"",sender:"",title:"\u5723\u8BDE\u5FEB\u4E50",message:`\u60F3\u548C\u4F60\u4E00\u8D77\uFF0C
\u5EA6\u8FC7\u8FD9\u4E2A\u51AC\u5929\u3002`,date:"2026-12-25",theme:"rose",shape:"classic",cover:"forest-letter",paperDepth:60,light:"#e8b6d3",bodyColor:"#f5e8f3",pointSize:72,brightness:100,glow:48,ribbon:!0,ribbonColor:"#eeb9d5",ribbonWidth:70,ribbonLoops:4.85,ribbonGlow:75,topper:"star",topperColor:"#ffe7a5",topperSize:75,topperGlow:65,speed:100,ornaments:44,snow:100,rotate:!0,music:!0,photos:[],treeModel:"spruce",treeScale:100,...p,...u},M=Object.fromEntries(Object.entries(u).filter(([o])=>!["sceneZoom","sceneTilt"].includes(o))),h={snow:{name:"\u94F6\u84DD\u843D\u96EA",values:{...M,theme:"moon",bodyColor:p.bodyColor,light:p.light,ribbonColor:p.ribbonColor,topperColor:p.topperColor,snow:100}},motes:{name:"\u7C89\u91D1\u5149\u70B9",values:{...M,theme:"rose",bodyColor:c.bodyColor,light:c.light,ribbonColor:c.ribbonColor,topperColor:c.topperColor,particleMode:"motes",groundMode:"motes",sceneHazeColor:"#6c3a21",snow:100}}};function v(o,n){var e;return m({...o,...((e=h[n])==null?void 0:e.values)||{}})}function D(o){return Object.keys(h).find(n=>Object.entries(h[n].values).every(([e,r])=>e==="theme"||o[e]===r))||null}const S={treeScale:[40,180],pointSize:[20,180],brightness:[15,140],glow:[0,100],ribbonWidth:[15,180],ribbonLoops:[2,7],ribbonGlow:[10,150],topperSize:[40,160],topperGlow:[0,150],speed:[50,160]},g=["theme","shape","bodyColor","light","ornaments","pointSize","brightness","glow","ribbon","ribbonColor","ribbonWidth","ribbonLoops","ribbonGlow","topper","topperColor","topperSize","topperGlow","speed","snow","rotate"];g.push(...Object.keys(u)),g.push("treeModel","treeScale","treeLooks");const x={forest:{name:"\u677E\u6797\u6696\u706F",bg:"#102c2d",deep:"#0b1d22",foliage:["#226354","#3a8065","#6b9472","#335d4c"],gold:"#e9c58b",ball:["#bc6552","#d6b583","#dce0d0"],paper:"#f2f0e9",ink:"#233e3d"},moon:{name:"\u6708\u5149\u94F6\u84DD",bg:"#203344",deep:"#101e30",foliage:["#426276","#608598","#94bac4","#425d6d"],gold:"#d0e5ea",ball:["#cbdfe8","#748baf","#e3e1d8"],paper:"#eef2f4",ink:"#30475d"},berry:{name:"\u8393\u679C\u96EA\u591C",bg:"#392831",deep:"#201d29",foliage:["#555669","#77808a","#a7b0ad","#505e67"],gold:"#e4b59c",ball:["#b75b70","#d7a59a","#e9d9cd"],paper:"#f3eceb",ink:"#65414e"},rose:{name:"\u73AB\u7470\u5FAE\u5149",bg:"#47343c",deep:"#2b232f",foliage:["#826970","#a78b90","#d8bbb6","#7c6e7a"],gold:"#f1cdb3",ball:["#d8aca8","#ece0d1","#a2707b"],paper:"#f4eeea",ink:"#69505b"}},b=(o,n,e,r)=>Number.isFinite(Number(o))?Math.min(e,Math.max(n,Number(o))):r,k=(o,n,e="")=>typeof o=="string"?Array.from(o).slice(0,n).join("").replace(/\r/g,""):e;function m(o,n=!0){var a,d,l,y,L;const e=o&&typeof o=="object"?o:{},r={...s};for(const[t,i]of[["recipient",30],["sender",30],["title",36],["message",400]])r[t]=k(e[t],i,s[t]);r.date=/^\d{4}-\d{2}-\d{2}$/.test(e.date||"")?e.date:s.date;for(const[t,i]of[["theme",Object.keys(x)],["shape",["classic","spiral","fir"]],["cover",["forest-letter","winter-moonlight","gift-atelier","snow-town","stars","letter","photo"]]])r[t]=i.includes(e[t])?e[t]:s[t];r.paperDepth=Math.round(b((a=e.paperDepth)!=null?a:s.paperDepth,0,100,s.paperDepth)),r.light=/^#[\da-f]{6}$/i.test(e.light||"")?e.light:s.light,r.ornaments=Math.round(b((d=e.ornaments)!=null?d:s.ornaments,0,80,s.ornaments)),r.snow=Math.round(b((l=e.snow)!=null?l:s.snow,0,100,s.snow)),r.rotate=typeof e.rotate=="boolean"?e.rotate:s.rotate,r.music=typeof e.music=="boolean"?e.music:s.music,r.ribbon=typeof e.ribbon=="boolean"?e.ribbon:s.ribbon,r.topper=["heart","star","none"].includes(e.topper)?e.topper:s.topper;for(const t of["bodyColor","ribbonColor","topperColor"])r[t]=/^#[\da-f]{6}$/i.test(e[t]||"")?e[t]:s[t];for(const[t,[i,f]]of Object.entries(S))r[t]=b((y=e[t])!=null?y:s[t],i,f,s[t]);for(const[t,[i,f]]of Object.entries(w))r[t]=b((L=e[t])!=null?L:s[t],i,f,s[t]);for(const t of["sceneBackground","sceneHazeColor","galaxyColor","particleColor"])r[t]=/^#[\da-f]{6}$/i.test(e[t]||"")?e[t]:s[t];if(r.galaxyVisible=typeof e.galaxyVisible=="boolean"?e.galaxyVisible:s.galaxyVisible,r.particleMode=["snow","motes"].includes(e.particleMode)?e.particleMode:"snow",r.groundMode=["snow","motes"].includes(e.groundMode)?e.groundMode:"snow",r.treeModel="spruce",r.photos=(Array.isArray(e.photos)?e.photos:[]).slice(0,6).filter(t=>t&&typeof t.data=="string"&&/^data:image\/(jpeg|png|webp);base64,[a-z\d+/=]+$/i.test(t.data)&&t.data.length<=18e5).map(t=>({data:t.data,caption:k(t.caption,24)})),n){r.treeLooks={};for(const t of["spruce","ribbon"]){const i=e.treeLooks&&typeof e.treeLooks[t]=="object"?e.treeLooks[t]:null,f=m(i||{...s,...t==="spruce"?p:c},!1);r.treeLooks[t]=Object.fromEntries(C.map(O=>[O,f[O]]))}r.treeLooks[r.treeModel]=Object.fromEntries(C.map(t=>[t,r[t]]))}return r}function A(o=10925){return()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296)}function G(o,n="classic"){const e=o()*3.7,r=e/3.7,a=o()*Math.PI*2,d=n==="fir"?.7+.3*(1-r*8%1):1,l=1.38*(1-r)*d*(.25+.75*Math.sqrt(o()));return{x:l*Math.cos(a),y:e,z:l*Math.sin(a),seed:o(),tint:Math.floor(o()*4)}}function j(o,n=4,e=.06){const r=1.38*(1-o)+e,a=o*n*Math.PI*2;return{x:Math.cos(a)*r,y:o*3.7,z:Math.sin(a)*r}}function P(o){return Array.from({length:o},(n,e)=>j(o===1?.45:.16+e/(o-1)*.61,1.7,.24))}function W(o,n,e,r,a){o.v+=(e*(n-o.x)-r*o.v)*a,o.x+=o.v*a}function N(o,n,e,r=[940,1316]){const[a,d,l]=o,y=l*e/n;return{left:a/r[0]*100,top:d/r[1]*100,width:l/r[0]*100,height:y/r[1]*100}}const E=o=>JSON.stringify(o).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");function z(o){const n=m(o);return Object.fromEntries(g.map(e=>[e,n[e]]))}function H(o){try{const n=JSON.parse(o);return!n||Array.isArray(n)||n.format!=="winter-letter-tree"||n.version!==1||!n.tree||typeof n.tree!="object"||Array.isArray(n.tree)?null:z(n.tree)}catch{return null}}return{defaults:s,scenePresets:h,applyScenePreset:v,currentScenePreset:D,palettes:x,treeLimits:S,sceneDefaults:u,sceneLimits:w,referenceTreeDefaults:p,ribbonTreeDefaults:c,treeLookKeys:C,styleKeys:g,treeStyle:z,parseStyle:H,normalize:m,clamp:b,rng:A,treePoint:G,spiralPoint:j,photoPositions:P,step:W,layerFrame:N,safeJSON:E}})();typeof module<"u"&&module.exports&&(module.exports=WinterCore);

;
var WinterTree=class{constructor(t,d,s,e){this.canvas=t,this.ctx=t.getContext("2d",{alpha:!1}),this.readState=d,this.onProgress=s,this.onPhoto=e,this.elapsed=0,this.clock=0,this.started=!1,this.paused=matchMedia("(prefers-reduced-motion: reduce)").matches,this.angle=0,this.images=[],this.hits=[],this.dirty=!0,this.last=0,this.active=!0,this.drag=null,this.glows=new Map,this.resize=()=>{const a=t.getBoundingClientRect();this.w=a.width,this.h=a.height;const l=Math.min(devicePixelRatio||1,1.7);t.width=Math.round(a.width*l),t.height=Math.round(a.height*l),this.ctx.setTransform(l,0,0,l,0,0),this.dirty=!0},this.observer=new ResizeObserver(this.resize),this.observer.observe(t),this.update(),t.addEventListener("pointerdown",a=>{this.elapsed<5||(this.drag={id:a.pointerId,x:a.clientX,y:a.clientY,angle:this.angle,moved:!1},t.setPointerCapture(a.pointerId))}),t.addEventListener("pointermove",a=>{if(!this.drag)return;const l=a.clientX-this.drag.x,M=a.clientY-this.drag.y;Math.abs(l)>5&&(this.drag.moved=!0,this.angle=this.drag.angle+l*.008,this.dirty=!0),Math.abs(M)>15&&(this.drag.moved=!0)}),t.addEventListener("pointerup",a=>{const l=this.drag;if(this.drag=null,!l||l.moved)return;const M=t.getBoundingClientRect(),i=a.clientX-M.left,P=a.clientY-M.top,C=this.hits.find(k=>Math.abs(k.x-i)<k.w*.6&&Math.abs(k.y-P)<k.h*.6);C&&this.onPhoto(C.index)}),t.addEventListener("pointercancel",()=>{this.drag=null}),t.addEventListener("keydown",a=>{["ArrowLeft","ArrowRight"].includes(a.key)&&(a.preventDefault(),this.angle+=a.key==="ArrowLeft"?-.15:.15,this.dirty=!0),a.key==="Enter"&&this.images.length&&this.onPhoto(0)}),requestAnimationFrame(a=>this.frame(a))}update(){const t=this.readState(),d=[t.shape,t.ornaments].join(":");if(this.dirty=!0,this.geometryKey===d)return;this.geometryKey=d;const s=WinterCore.rng(251225);this.points=[];const e=12e3+t.ornaments*235;for(let a=0;a<e;a++){const l=WinterCore.treePoint(s,t.shape),M=l.y/3.7,i=.7+.3*Math.pow(Math.abs(Math.sin(M*Math.PI*10.5)),.7);if(t.shape==="spiral"){const P=WinterCore.spiralPoint(M,5,.015);l.x=P.x+(s()-.5)*.13,l.z=P.z+(s()-.5)*.13}else if(M<.88){const P=Math.floor(M*15),C=(P+.7)/15,k=Math.min(1,Math.hypot(l.x,l.z)/(1.38*(1-M)+.001)),n=1.4*(1-C)*(.18+.82*Math.sqrt(s())),A=s()*Math.PI*2;l.x=Math.cos(A)*n,l.z=Math.sin(A)*n,l.y=C*3.7-Math.pow(n/(1.4*(1-C)+.001),1.5)*(.17+C*.03)+(s()-.5)*.1*Math.sqrt(1-C),t.shape==="fir"&&(l.x*=.85+.15*i,l.z*=.85+.15*i,l.y+=(1-k)*.09)}this.points.push({...l,scatterX:(s()-.5)*7,scatterZ:(s()-.5)*7,scatterY:s()*1.1+1.25,phase:s()*Math.PI*2,size:.25+s()*.9})}this.ribbonDust=Array.from({length:2400},()=>({t:s(),j:(s()-.5)*.045,k:(s()-.5)*.045,alpha:s(),size:.3+s()*.65}))}start(t=!1){this.started=!0,this.elapsed=t?12:0,this.angle=0,this.dirty=!0,this.onProgress(this.elapsed)}seek(t){this.started=!0,this.elapsed=t,this.dirty=!0,this.onProgress(t)}setImages(t){this.images=t,this.dirty=!0}glow(t){if(this.glows.has(t))return this.glows.get(t);const d=document.createElement("canvas");d.width=d.height=80;const s=d.getContext("2d"),e=s.createRadialGradient(40,40,0,40,40,40);return e.addColorStop(0,t),e.addColorStop(.05,t+"ee"),e.addColorStop(.2,t+"54"),e.addColorStop(1,t+"00"),s.fillStyle=e,s.fillRect(0,0,80,80),this.glows.set(t,d),d}ease(t){return t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)}gift(t,d,s,e,a=1){t.save(),t.translate(d,s),t.globalAlpha=a,t.fillStyle="#c3afb8",t.fillRect(-e*.46,-e*.26,e*.76,e*.68),t.fillStyle="#eadde4",t.beginPath(),t.moveTo(-e*.46,-e*.26),t.lineTo(-e*.14,-e*.46),t.lineTo(e*.6,-e*.46),t.lineTo(e*.3,-e*.26),t.closePath(),t.fill(),t.fillStyle="#938492",t.beginPath(),t.moveTo(e*.3,-e*.26),t.lineTo(e*.6,-e*.46),t.lineTo(e*.6,e*.21),t.lineTo(e*.3,e*.42),t.closePath(),t.fill(),t.fillStyle="#efcfda",t.fillRect(-e*.12,-e*.26,e*.11,e*.68),t.strokeStyle="#f2d4df",t.lineWidth=e*.065,t.lineCap="round",t.beginPath(),t.ellipse(-e*.12,-e*.58,e*.19,e*.1,.5,0,Math.PI*2),t.ellipse(e*.18,-e*.58,e*.22,e*.1,-.5,0,Math.PI*2),t.stroke(),t.restore()}draw(t,d,s,{elapsed:e=this.elapsed,clock:a=this.clock,angle:l=this.angle,poster:M=!1}={}){const i=this.readState(),P=d<700;t.fillStyle="#08080c",t.fillRect(0,0,d,s),this.hits=[];const C=this.ease((e-8.6)/1.8),k=Math.min(s*(P?.48:.65),P?470:690),n=k/4,A=d*(P?.5:.5-C*.11),R=s*(P?.65:.82),L=Math.cos(l),E=Math.sin(l),T=u=>{const S=u.x*L+u.z*E,b=-u.x*E+u.z*L,g=8/(8-b*.35);return{x:A+S*n*g,y:R-(u.y+b*.075)*n*g,z:b,d:g}},W=i.light,G=i.theme==="moon"?"#eff7ff":i.theme==="forest"?"#fff2db":"#fff0f7",q=WinterCore.rng(66);t.fillStyle="#e2d9e8";for(let u=0;u<i.snow*5;u++){const S=q()*d,b=(q()*s+a*(2+q()*3))%s,g=.3+q()*.5;t.globalAlpha=.05+q()*.2,t.fillRect(S,b,g,g)}t.globalAlpha=1;const v=this.ease((e-4.1)/2.7),X=this.ease((e-4.1)/1.5);if(!(!this.started&&e===0)){if(e>.65&&e<4.15){const u=this.ease((e-.65)/2.45),S=1-this.ease((e-3.1)/.8);t.globalAlpha=S,t.lineWidth=.75,t.strokeStyle=W,t.beginPath();let b;for(let g=0;g<=160*u;g++){const I=g/160,m=T(WinterCore.spiralPoint(I,2.25,.06));g?t.lineTo(m.x,m.y):t.moveTo(m.x,m.y),b=m}if(t.stroke(),b){const g=n*.65;t.drawImage(this.glow(W),b.x-g/2,b.y-g/2,g,g),t.fillStyle=G,t.beginPath(),t.arc(b.x,b.y,n*.028,0,Math.PI*2),t.fill()}t.globalAlpha=1}if(e>3.05&&e<5.2){const u=this.ease((e-3.05)/.65),S=1-this.ease((e-4.05)/1.1);t.fillStyle=W;const b=WinterCore.rng(444);for(let g=0;g<2600;g++){const I=b()*Math.PI*2,m=Math.sqrt(b())*(.2+u*2.3),h=T({x:Math.cos(I)*m,y:2.3+(b()-.5)*.25,z:Math.sin(I)*m});t.globalAlpha=S*(.08+b()*.4),t.fillRect(h.x,h.y,.65,.65)}t.globalAlpha=1}if(X>0){const u=t.createRadialGradient(A,R+n*.05,0,A,R+n*.05,n*1.6);u.addColorStop(0,W+"18"),u.addColorStop(.35,W+"05"),u.addColorStop(1,W+"00"),t.save(),t.translate(A,R),t.scale(1,.17),t.fillStyle=u,t.translate(-A,-R),t.fillRect(A-n*2,R-n*2,n*4,n*4),t.restore();const S=i.ribbon?this.ease((e-6.6)/2.3):0,b=h=>{if(!(S<=0)){t.save(),t.lineJoin="round",t.lineCap="round";for(const[o,r,p]of[[n*.055,.08*i.ribbonGlow/75,i.ribbonColor],[n*.018,.22*i.ribbonGlow/75,i.ribbonColor],[n*.0035,.72*i.ribbonGlow/75,G]]){t.strokeStyle=p,t.lineWidth=o*i.ribbonWidth/70,t.globalAlpha=Math.min(1,r),t.beginPath();let f=!1;for(let w=0;w<=Math.floor(260*S);w++){const c=.025+w/260*.94,y=T(WinterCore.spiralPoint(c,i.ribbonLoops,.1));y.z>0===h?(f?t.lineTo(y.x,y.y):t.moveTo(y.x,y.y),f=!0):f=!1}t.stroke()}t.fillStyle=i.ribbonColor;for(const o of this.ribbonDust){if(o.t>S)continue;const r=WinterCore.spiralPoint(.025+o.t*.94,i.ribbonLoops,.1);r.x+=o.j*i.ribbonWidth/70,r.y+=o.k*i.ribbonWidth/70;const p=T(r);if(p.z>0!==h)continue;t.globalAlpha=Math.min(1,(.12+o.alpha*.7)*i.ribbonGlow/75);const f=o.size*n/150;t.fillRect(p.x,p.y,f,f)}t.restore()}};b(!1);let g="";for(const h of this.points){const o=v<1?{x:h.scatterX*(1-v)+h.x*v,y:h.scatterY*(1-v)+h.y*v,z:h.scatterZ*(1-v)+h.z*v}:h,r=T(o),p=.8+.2*Math.sin(a*1.15+h.phase),f=X*(.26+h.seed*.7)*p,w=h.seed>.82?W:h.seed>.1?i.bodyColor:"#b991aa";g!==w&&(t.fillStyle=w,g=w),t.globalAlpha=Math.min(1,f*i.brightness/100);const c=h.size*n/110*r.d*i.pointSize/72;if(t.fillRect(r.x,r.y,c,c),h.seed>.996&&i.glow>0){t.globalAlpha=f*.22*i.glow/48;const y=n*.075*(.6+i.glow/100);t.drawImage(this.glow(W),r.x-y/2,r.y-y/2,y,y)}}t.globalAlpha=1,b(!0);const I=this.ease((e-7.5)/1.3);if(I>0){const h=WinterCore.photoPositions(i.photos.length).map((o,r)=>({...T(o),index:r})).sort((o,r)=>o.z-r.z);for(const o of h){const r=this.images[o.index];if(!r)continue;const p=n*.39*o.d,f=p*1.2;t.globalAlpha=I*(o.z<0?.55:1),t.save(),t.translate(o.x,o.y),t.rotate(Math.sin(o.index+1)*.09),t.fillStyle="#eeece7",t.fillRect(-p/2,-f/2,p,f);const w=r.naturalWidth,c=r.naturalHeight,y=Math.min(w,c);t.drawImage(r,(w-y)/2,(c-y)/2,y,y,-p*.44,-f*.44,p*.88,p*.88),t.restore(),this.hits.unshift({x:o.x,y:o.y,w:p,h:f,index:o.index})}t.globalAlpha=1}const m=i.topper==="none"?0:this.ease((e-8.3)/1.1);if(m>0){const h=T({x:0,y:4,z:0}),o=n*.16*i.topperSize/95;if(t.globalAlpha=m*i.topperGlow/150,t.drawImage(this.glow(i.topperColor),h.x-o*2.5,h.y-o*2.5,o*5,o*5),t.globalAlpha=m,t.strokeStyle=i.topperColor,t.lineWidth=n*.006,i.topper==="star"){t.beginPath();for(let r=0;r<10;r++){const p=r*Math.PI/5-Math.PI/2,f=r%2?o*.42:o;t.lineTo(h.x+Math.cos(p)*f,h.y+Math.sin(p)*f)}t.closePath(),t.stroke()}else{t.fillStyle=i.topperColor;const r=WinterCore.rng(98);for(let p=0;p<1300;p++){const f=r()*Math.PI*2,w=16*Math.sin(f)**3/17,c=-(13*Math.cos(f)-5*Math.cos(2*f)-2*Math.cos(3*f)-Math.cos(4*f))/17,y=p<350?1:Math.sqrt(r()),Y=(r()-.5)*.06;t.globalAlpha=m*(.2+r()*.65),t.fillRect(h.x+(w*y+Y)*o,h.y+(c*y+Y)*o,.45+r()*.6,.45+r()*.6)}}t.globalAlpha=1}this.gift(t,A,R+n*.065,n*.09,.8)}if(M)return{x:d*.65,y:s*.31,width:d*.27}}}frame(t){const d=Math.min((t-(this.last||t))/1e3,.035);this.last=t,!document.hidden&&this.active&&this.w&&this.h&&(this.started&&!this.paused&&(this.clock+=d,this.elapsed<12&&(this.elapsed=Math.min(12,this.elapsed+d*this.readState().speed/100),this.onProgress(this.elapsed)),this.readState().rotate&&this.elapsed>6&&!this.drag&&(this.angle+=d*.04),this.dirty=!0),this.dirty&&(!this.drawTime||t-this.drawTime>32)&&(this.draw(this.ctx,this.w,this.h),this.drawTime=t,this.dirty=!1)),requestAnimationFrame(s=>this.frame(s))}};

;
var WinterGL=(()=>{var Cs=Object.defineProperty,Ed=Object.getOwnPropertyDescriptor,Td=Object.getOwnPropertyNames,Ad=Object.prototype.hasOwnProperty,Cd=(e,t)=>{for(var i in t)Cs(e,i,{get:t[i],enumerable:!0})},Rd=(e,t,i,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Td(t))!Ad.call(e,a)&&a!==i&&Cs(e,a,{get:()=>t[a],enumerable:!(r=Ed(t,a))||r.enumerable});return e},Pd=e=>Rd(Cs({},"__esModule",{value:!0}),e),yl={};Cd(yl,{CardHost:()=>uv,ClearScreen:()=>e1,ColorPicker:()=>a1,FileSave:()=>i1,GiftFlow:()=>$v,PhotoUpload:()=>h1,Tree:()=>Hd,ViewportLayout:()=>n1,createCard:()=>Pc});var Mt=Object.freeze({treeParticles:76500,lowerCanopyParticles:29800,upperCanopyParticles:17800,groundParticles:14600,garlandParticles:2480,garlandTurns:5.85,garlandStreams:7,garlandFlowSpeed:.052,rotationSpeed:.087,dustColor:[.49,.67,.88],silverColor:[.84,.93,1],whiteColor:[.98,.99,1],champagneColor:[1,.86,.66],festiveRed:[1,.21,.29],festiveGold:[1,.75,.31],bloomThreshold:.2,bloomStrength:1.53,maxRenderHeight:1080,phases:{firstTouch:.78,secondTouch:1.62,ribbonStart:1.62,ribbonEnd:6.8,crown:7.25,decor:7.38,title:8.05}}),Yt=2*Math.PI,yr=2.54,Aa=1.29,Ca=.84,Ml=(e,t=0,i=1)=>Math.max(t,Math.min(i,e)),Ra=(e,t,i)=>e+(t-e)*i;function ki(e,t,i){let r=Ml((i-e)/(t-e));return r*r*(3-2*r)}function kr(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function Ld(e,t=0,i=0){let r=kr(181224),a=e+t+i,n=new Float32Array(a*10),s=[];for(let o=0;o<13;o++){let l=.018+o*.071,h=Math.round(19-o*1.12);for(let u=0;u<h;u++){let p=(u+(r()-.5)*.73)*Yt/h+o*1.41,d=l+(r()-.5)*.034,f=Aa*(1-l)**Ca*(.86+.17*r());s.push({tip:d,radius:f,angle:p,bend:.1+.09*r()})}}for(let o=0;o<a;o++){let l=o>=e,h=o>=e+t,u=!l&&r()<.82,p,d,f;if(u){let T=s[Math.floor(r()*s.length)],D=.24+.76*r()**.73,B=T.radius*D,G=T.radius*(.7-D*.56),W=(r()+r()-1)*G*.52,X=(r()+r()-1)*G*.092,Q=T.angle+(1-D)*.22*Math.sin(T.angle*3);p=Math.cos(Q)*B-Math.sin(Q)*W,f=Math.sin(Q)*B+Math.cos(Q)*W;let j=.02*Math.pow(D,5);d=yr*(T.tip+T.bend*(1-D)**1.6+j)+X}else if(l){let T=r(),D=h?.49+.464*(1-(1-T)**.69):.012+.55*T**.82,B=r()*Yt,G=Aa*(1-D)**Ca,W=r()<.65?.64+.3*r()**.84:.2+.57*Math.sqrt(r()),X=.976+.023*Math.sin(B*9+D*49),Q=G*W*X;p=Math.cos(B)*Q,f=Math.sin(B)*Q,d=D*yr}else{let T=r()<.3?r():1-r()**.65,D=r()*Yt,B=.75+.307*r()**.72,G=1+.055*Math.sin(T*26*Math.PI+Math.sin(D*3)*.8),W=Aa*(1-T)**Ca*B*G;p=Math.cos(D)*W,f=Math.sin(D)*W,d=yr*T}let c=r()*Yt;o%3===0&&(c=Math.floor(c/Yt*3)*Yt/3+(r()+r()-1)*.73);let x=l?.32+1.36*r()**.82:.38+1.96*r()**.88,m=Math.cos(c)*x,_=-.021+Math.sin(c*2)*.087+.4*r()**2.2,v=Math.sin(c)*x,g=r(),y=!l&&g<.012,S=y&&r()<.09,M=g>.987&&u,w=u&&g>.92&&g<.945,L=y?S?7:2+r()*2.2:.91+r()**1.9*1.52,b=h?.88:u||l?1:.79,H=y?.65+r()*.39:(.19+r()**1.48*.6)*b,F=r(),E=0;y&&(E=S?2:1),M&&(E=3),w&&(E=g<.933?4:5),n.set([p,d,f,m,_,v,M?11+L*8.3:w?1.6+L*.88:L*(h?.93:1),M?.025+.08*H:w?.52+.43*F:H,F,E],o*10)}return n}function Dd(){let e=new Float32Array(4324);for(let t=0;t<=1080;t++)e.set([t/1080,-1,t/1080,1],t*4);return e}function Ud(e,t){let i=kr(401827),r=66,a=new Float32Array((e+t*r)*4);for(let n=0;n<e;n++){let s=(i()+i()-1)*1.12,o=n%3===0?2:0;a.set([i(),s,i(),o],n*4)}for(let n=0;n<t;n++){let s=(n+.13*Math.sin(n*9.1))/t,o=n%3===1?4:3;for(let l=0;l<r;l++){let h=l===0?0:.0015+.036*i()**1.42;a.set([s,h,i(),o],(e+n*r+l)*4)}}return a}var Rs=`
  const float TAU=6.28318530718,TREE_HEIGHT=2.54,TREE_RADIUS=1.29,TREE_TAPER=.84;
  uniform float uTime,uRotation,uPixels,uBrightness,uRibbonWidth,uGain;
  uniform mat4 uMVP;uniform vec2 uViewYaw;uniform float uShape,uTreeScale,uQuality;
  vec3 turn(vec3 position,float angle){float cs=cos(angle),sn=sin(angle);return vec3(position.x*cs-position.z*sn,position.y,position.z*cs+position.x*sn);}
  float viewDepth(vec3 position){return position.z*uViewYaw.x+position.x*uViewYaw.y;}
  vec3 project(vec3 position){
    if(uShape>.5&&uShape<1.5)position.xz*=.91+.09*cos(position.y*31.);
    if(uShape>1.5)position.xz*=.76;
    vec3 world=vec3(position.x,-position.z,position.y)*((9.5-.88)/2.54)*uTreeScale+vec3(0.,0.,.88);
    vec4 clip=uMVP*vec4(world,1.);return vec3(clip.xy/clip.w,1./clip.w);
  }
`,bl=`#version 300 es
  precision highp float;
  in vec3 vColor;
  in float vKind;
  out vec4 outputColor;

  void main() {
    vec2 offset = abs(gl_PointCoord * 2.0 - 1.0);
    float distance2 = dot(offset, offset);
    float core = exp(-2.85 * distance2) * (1.0 - smoothstep(.47, 1.0, distance2));
    if (vKind > 1.5 && vKind < 2.5) {
      float arms = exp(-min(offset.x, offset.y) * 19.0) * exp(-max(offset.x, offset.y) * 2.35);
      core = exp(-8.0 * distance2) + arms * .72 * (1.0 - smoothstep(.64, 1.0, max(offset.x, offset.y)));
    }
    outputColor = vec4(vColor * core, 1.0);
  }
`,Nd=`#version 300 es
  precision highp float;
  layout(location = 0) in vec3 aPosition;
  layout(location = 1) in vec3 aOrigin;
  layout(location = 2) in vec4 aStyle;
  uniform float uGrowth;
  uniform vec3 uDust;
  uniform vec3 uSilver;
  uniform vec3 uWhite;
  uniform vec3 uFestiveRed;
  uniform vec3 uFestiveGold;
  out vec3 vColor;
  out float vKind;
  ${Rs}

  void main() {
    float seed = aStyle.z;
    float height = clamp(aPosition.y / TREE_HEIGHT, 0.0, 1.0);
    vec3 target = turn(aPosition, uRotation);
    target.xz *= 1.0 + .007 * sin(uTime * .93 + target.y * 3.1);
    float gather = 1.0;
    float opening = 1.0;
    vec3 position = target;
    if (uGrowth < 1.15) {
      float wake = uGrowth - height + (seed - .5) * .056;
      opening = smoothstep(-.029, .066, wake);
      gather = smoothstep(-.034, .096, wake);
      vec3 scattered = turn(aOrigin, uTime * .69 - gather);
      vec3 approach = target;
      approach.xz = target.xz * (1.06 + .12 * seed) + scattered.xz * .092;
      approach.y -= .043 + .138 * seed;
      position = mix(approach, target, gather);
      position.y += sin(gather * 3.14159265) * (.019 + .069 * seed);
    }
    vec3 p = project(position);
    gl_Position = vec4(p.xy, 0.0, 1.0);

    float depth = viewDepth(target);
    float nearSide = smoothstep(-1.05, .96, depth);
    float edge = .64 + .36 * smoothstep(-.18, .21, depth);
    float breathing = .93 + .07 * sin(uTime * 1.13 + target.y * 1.85);
    float flicker = .60 + .40 * pow(.5 + .5 * sin(seed * 127.0 + uTime * (1.22 + 4.5 * seed)), 2.0);
    float festive = step(3.5, aStyle.w);
    float mist = step(2.5, aStyle.w) - festive;
    float bulb = step(.5, aStyle.w) - step(2.5, aStyle.w);
    float sparkle = pow(.5 + .5 * sin(seed * 352.0 + uTime * (2.25 + 4.6 * seed)), 7.0);
    float light = aStyle.y * mix(.49 + .59 * nearSide, .57 + .43 * edge, bulb)
      * (.55 + .45 * gather) * mix(flicker, .39 + .91 * sparkle, bulb)
      * opening * breathing;
    float folds = sin(aPosition.y * 18.0 + 1.7 * sin(aPosition.x * 11.0 + aPosition.z * 8.0))
      * sin(aPosition.z * 7.0 + aPosition.x * 8.0 - aPosition.y * 12.0);
    float frost = smoothstep(.16, .82, folds);
    light *= mix(1.0 + .50 * frost, (.57 + .65 * frost) * gather, mist);
    light *= 1.0 + .145 * (1.0 - smoothstep(.16, .60, height)) * gather;
    float colorMix = clamp(seed * .63 + nearSide * .38, 0.0, 1.0);
    vec3 silver = mix(uDust, uSilver, colorMix);
    vec3 accent = mix(uFestiveRed, uFestiveGold, step(4.5, aStyle.w));
    float accentOn = festive * smoothstep(.66, 1.11, uGrowth);
    vColor = mix(mix(silver, uWhite, bulb), accent, accentOn) * light;
    vKind = aStyle.w;
    float pixelSize=aStyle.x*uPixels*p.z*mix(1.07,.91+.28*sparkle,bulb);
    vColor*=uBrightness*min(1.,pow(pixelSize/uQuality,2.));gl_PointSize=max(uQuality,pixelSize);
  }
`,Sl=`
  uniform float uTurns;
  uniform float uLaunchLift;

  vec3 garland(float along, float across) {
    float h = mix(.009, .994, along);
    float angle = along * TAU * uTurns + 1.11 + uRotation * .87;
    float bend = 1.0 + .027 * sin(along * 39.0) + .013 * sin(angle * 3.0 - along * 12.0);
    float radius = (TREE_RADIUS * pow(1.0 - h, TREE_TAPER) + mix(.185, .016, along)) * bend;
    radius += across * mix(.021, .004, along);
    float halfWidth = (.0065 + .026 * pow(1.0 - along, .76))*uRibbonWidth;
    float lift = (sin(angle + .77) * .038 + cos(along * 21.0) * .035) * (1.0 - along);
    float jump = uLaunchLift * sin(3.14159265 * clamp(along / .164, 0.0, 1.0));
    return vec3(cos(angle) * radius, TREE_HEIGHT * h + lift + jump + halfWidth * across, sin(angle) * radius);
  }

  vec3 beadLine(float along, float across) {
    float h = mix(.034, .981, along);
    float angle = along * TAU * 8.50 - .84 + uRotation;
    float scallop = pow(.5 + .5 * cos(angle * 3.0 + 1.30), 1.5);
    float radius = (TREE_RADIUS * pow(1.0 - h, TREE_TAPER) + .016) * (1.0 + .057 * sin(angle * 4.0));
    float y = TREE_HEIGHT * h - (.100 * scallop - .016 * across) * (1.0 - h);
    return vec3(cos(angle) * radius, y, sin(angle) * radius);
  }

  float frontLight(vec3 position, float along) {
    float radius = length(position.xz);
    float nearSide = viewDepth(position) / max(radius, .03);
    return mix(.30 + .70 * smoothstep(-.55, .59, nearSide), .88, smoothstep(.91, 1.0, along));
  }
`,Id=`#version 300 es
  precision highp float;
  layout(location = 0) in vec2 aRibbon;
  out float vAlong;
  out float vAcross;
  out float vNear;
  ${Rs}
  ${Sl}

  void main() {
    vec3 position = garland(aRibbon.x, aRibbon.y);
    gl_Position = vec4(project(position).xy, 0.0, 1.0);
    vAlong = aRibbon.x;
    vAcross = aRibbon.y;
    vNear = frontLight(position, aRibbon.x);
  }
`,Fd=`#version 300 es
  precision highp float;
  in float vAlong;
  in float vAcross;
  in float vNear;
  uniform float uTime;
  uniform float uLit;
  uniform vec3 uDust;
  uniform vec3 uSilver;
  uniform vec3 uWhite;
  uniform float uGain;
  out vec4 outputColor;

  void main() {
    float reveal = smoothstep(0.0, .009, uLit - vAlong);
    float tip = exp(-pow((uLit - vAlong) * 44.0, 2.0)) * (1.0 - smoothstep(.97, 1.02, uLit));
    float crest = vAcross + .12 + .045 * sin(vAlong * 219.0 - uTime * 2.4);
    float core = exp(-29.0 * crest * crest) * 1.04;
    float fabric = exp(-5.3 * pow(vAcross - .10, 2.0)) * .15;
    float flow = pow(.5 + .5 * cos(vAlong * 108.0 - uTime * 6.9 + sin(vAlong * 94.0)), 9.0);
    float taper = smoothstep(0.0, .019, vAlong) * (1.0 - .52 * smoothstep(.975, 1.0, vAlong));
    float light = (core + fabric) * (.88 + .13 * flow + .49 * tip)
      * vNear * reveal * taper * (1.0 - smoothstep(.73, 1.0, abs(vAcross)));
    vec3 color = mix(uSilver, uWhite, clamp(core, 0.0, 1.0));
    outputColor = vec4(mix(uDust, color, .72 + .26 * core) * light*uGain, 1.0);
  }
`,Od=`#version 300 es
  precision highp float;
  layout(location = 0) in vec4 aStyle;
  uniform float uLit;
  uniform float uFlowSpeed;
  uniform vec3 uSilver;
  uniform vec3 uWhite;
  uniform vec3 uChampagne;
  out vec3 vColor;
  out float vKind;
  ${Rs}
  ${Sl}

  float visiblePart(float along) {
    return smoothstep(0.0, .019, uLit - along) * smoothstep(.003, .036, along)
      * (1.0 - smoothstep(.960, .999, along));
  }

  void drawStream() {
    float delay = aStyle.y;
    float seed = aStyle.z;
    float head = 1.0 - step(.0004, delay);
    float life = 1.0 - smoothstep(.004, .037, delay);
    float along = fract(aStyle.x + uFlowSpeed * uTime) - delay;
    float flutter = sin(seed * 125.0 + uTime * (3.0 + 3.0 * seed));
    float across = -.10 + flutter * (.05 + 11.0 * delay);
    vec3 position = garland(clamp(along, 0.0, 1.0), across);
    vec3 p = project(position);
    gl_Position = vec4(p.xy, 0.0, 1.0);
    float light = mix((.35 + .49 * seed) * life, 1.43 + .14 * flutter, head);
    vec3 tone = mix(vec3(.59, .88, 1.0), uChampagne * vec3(1.0, .93, .72), step(3.5, aStyle.w));
    float depth = mix(.22, 1.0, frontLight(position, along));
    vColor = mix(tone, uWhite, head * .23) * light * visiblePart(along) * depth;
    vKind = 0.0;
    float pixelSize=uPixels*p.z*mix(.93+2.*seed*life,10.7+.70*flutter,head);
    vColor*=uGain*min(1.,pow(pixelSize/uQuality,2.));gl_PointSize=max(uQuality,pixelSize);
  }

  void main() {
    if (aStyle.w > 2.5) {
      drawStream();
      return;
    }
    float seed = aStyle.z;
    float beads = step(1.5, aStyle.w);
    float along = fract(aStyle.x + uTime * (.021 + .023 * seed) * (1.0 - beads));
    float across = aStyle.y + .09 * sin(seed * 70.0 + uTime * 2.0);
    vec3 position = beads > .5 ? beadLine(along, across) : garland(along, across);
    vec3 p = project(position);
    gl_Position = vec4(p.xy, 0.0, 1.0);
    float glimmer = pow(.5 + .5 * sin(seed * 137.0 + uTime * 2.35 + along * 12.0), 3.6);
    float pixelSize=uPixels*p.z*(.80+1.48*seed);gl_PointSize=max(uQuality,pixelSize);
    vec3 color = mix(uSilver, uChampagne, beads * (.48 + .47 * seed));
    float light = mix(.10 + .29 * glimmer, .35 + .46 * glimmer, beads);
    vColor = color * light * visiblePart(along) * frontLight(position, along)*uGain*min(1.,pow(pixelSize/uQuality,2.));
    vKind = 0.0;
  }
`,Pa=(9.5-.88)/yr,ar=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255);function wl(e,t){let i=ar(e),r=ar(t);return i.map((a,n)=>Math.pow(a/Math.max(.01,r[n]),1.7))}var El=e=>e[0]*.2126+e[1]*.7152+e[2]*.0722;function Ps(e){let t=Math.max(...e),i=Math.min(...e),r=t-i,a=(t+i)/2,n=0;return r&&(n=t===e[0]?((e[1]-e[2])/r+6)%6:t===e[1]?(e[2]-e[0])/r+2:(e[0]-e[1])/r+4),[n/6,r?r/(1-Math.abs(2*a-1)):0,a]}function zd(e,t,i){let r=t*Math.min(i,1-i),a=n=>{let s=(n+e*12)%12;return i-r*Math.max(-1,Math.min(s-3,9-s,1))};return[a(0),a(8),a(4)]}function Ls(e,t,i,r){let a=Ps(ar(t)),n=Ps(ar(i)),s=a[0]-n[0];if(Math.abs(s)<1e-5)return r;let o=El(r);if(a[1]<.005)return[o,o,o];let l=Ps(e),h=zd((l[0]+s+1)%1,Math.max(l[1],a[1]),l[2]),u=o/Math.max(1e-4,El(h));return h.map(p=>p*u)}function Ds(e,t){return"#"+Ls(ar(e),t,"#d6edff",ar(e)).map(i=>Math.max(0,Math.min(255,Math.round(i*255))).toString(16).padStart(2,"0")).join("")}function Bd(e){let t=[],i=[],r=[];function a(y,S){let M=e.createProgram();for(let[w,L]of[[e.VERTEX_SHADER,y],[e.FRAGMENT_SHADER,S]]){let b=e.createShader(w);if(e.shaderSource(b,L.trimStart()),e.compileShader(b),!e.getShaderParameter(b,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(b));e.attachShader(M,b),e.deleteShader(b)}if(e.linkProgram(M),!e.getProgramParameter(M,e.LINK_STATUS))throw Error(e.getProgramInfoLog(M));return t.push(M),{p:M,u:new Map}}function n(y,S){return y.u.has(S)||y.u.set(S,e.getUniformLocation(y.p,S)),y.u.get(S)}let s=(y,S,M)=>e.uniform1f(n(y,S),M),o=(y,S,M)=>e.uniform3fv(n(y,S),M);function l(y,S){let M=e.createBuffer(),w=e.createVertexArray();i.push(M),r.push(w),e.bindVertexArray(w),e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferData(e.ARRAY_BUFFER,y,e.DYNAMIC_DRAW);let L=S.reduce((H,F)=>H+F,0),b=0;return S.forEach((H,F)=>{e.enableVertexAttribArray(F),e.vertexAttribPointer(F,H,e.FLOAT,!1,L*4,b*4),b+=H}),e.bindVertexArray(null),{buffer:M,vao:w,count:y.length/L}}let h=a(Nd,bl),u=a(Id,Fd),p=a(Od,bl),d=l(new Float32Array,[3,3,4]),f=l(Dd(),[2]),c=l(Ud(Mt.garlandParticles,Mt.garlandStreams),[4]),x="",m=null;function _(y){let S=.45+y.ornaments/80,M=S.toFixed(3);if(M===x)return;x=M;let w=Ld(Math.round(Mt.treeParticles*S),Math.round(Mt.lowerCanopyParticles*S),Math.round(Mt.upperCanopyParticles*S));d.count=w.length/10,e.bindBuffer(e.ARRAY_BUFFER,d.buffer),e.bufferData(e.ARRAY_BUFFER,w,e.DYNAMIC_DRAW)}function v({mvp:y,pixelScale:S,pixelDensity:M,time:w,stage:L,style:b,yaw:H}){_(b);let F=ar(b.bodyColor),E=ar(b.light),T=Ls(Mt.dustColor,b.bodyColor,"#d6edff",F.map((j,ie)=>j*Mt.dustColor[ie]/Mt.silverColor[ie])),D=wl(b.ribbonColor,"#d6edff"),B=b.ribbon?b.ribbonGlow/75*b.brightness/100*3.2:0;m={dust:T,silver:F,highlight:E};for(let j of[h,u,p])e.useProgram(j.p),s(j,"uQuality",M);let G=w+12,W=L>=7.6?1.2:Ra(-.05,1.2,ki(4,7.6,L)),X=L>=8.9?1.1:Ra(-.02,1.1,ki(6.3,8.9,L));function Q(j,ie){e.useProgram(j.p),e.uniformMatrix4fv(n(j,"uMVP"),!1,y),e.uniform2f(n(j,"uViewYaw"),Math.cos(H+Math.PI/2),Math.sin(H+Math.PI/2)),s(j,"uTime",G),s(j,"uRotation",12*Mt.rotationSpeed),s(j,"uTreeScale",b.treeScale/100),s(j,"uPixels",S*Pa/225*b.pointSize/72*b.treeScale/100),s(j,"uBrightness",b.brightness/100*2.6),s(j,"uRibbonWidth",b.ribbonWidth/70),s(j,"uShape",b.shape==="fir"?1:b.shape==="spiral"?2:0),s(j,"uGain",B);let ce=ie?D:[1,1,1];o(j,"uDust",ie?Ls(Mt.dustColor,b.ribbonColor,"#d6edff",Mt.dustColor.map((le,_e)=>le*ce[_e])):T),o(j,"uSilver",ie?Mt.silverColor.map((le,_e)=>le*ce[_e]):F),o(j,"uWhite",ie?Mt.whiteColor.map((le,_e)=>le*ce[_e]):E),o(j,"uChampagne",Mt.champagneColor.map((le,_e)=>le*ce[_e])),s(j,"uLit",X),s(j,"uTurns",b.ribbonLoops),s(j,"uLaunchLift",0)}L>3.8&&(Q(h,!1),s(h,"uGrowth",W),o(h,"uFestiveRed",Mt.festiveRed),o(h,"uFestiveGold",Mt.festiveGold),e.bindVertexArray(d.vao),e.drawArrays(e.POINTS,0,d.count)),B>0&&X>-.02&&(Q(u,!0),e.bindVertexArray(f.vao),e.drawArrays(e.TRIANGLE_STRIP,0,f.count),Q(p,!0),e.bindVertexArray(c.vao),e.drawArrays(e.POINTS,0,c.count))}function g(){for(let y of t)e.deleteProgram(y);for(let y of i)e.deleteBuffer(y);for(let y of r)e.deleteVertexArray(y)}return{draw:v,update:_,dispose:g,stats:()=>({bodyPalette:m,bodyPoints:d.count,garlandPoints:c.count,source:"\u5723\u8BDE\u6811\u4EE3\u7801.html"})}}function kd(e,t,i,r){let a=1;function n(c,x,m,_,v,g={}){let y=r(),S=y.treeScale/100;if(y.shape==="fir"){let w=.91+.09*Math.cos(m*31);x*=w,_*=w}else y.shape==="spiral"&&(x*=.76,_*=.76);let M=e(x*Pa*S,-_*Pa*S,.88+m*Pa*S);return g.x=M.x,g.y=M.y,g.scale=M.scale*Pa*S/225,g}function s(c,x){let m=kr(48151),_=document.createElement("canvas");_.width=_.height=384;let v=_.getContext("2d");v.translate(192,192),v.scale(3,3);let g=33,y=Array.from({length:10},(T,D)=>{let B=-Math.PI/2+D*Math.PI/5,G=D%2===0?g:g*.43;return[G*Math.cos(B),G*Math.sin(B)]}),S=["#c2d7e4","#f2fcff","#96b3c7","#d7e6ee","#809caf","#c2d7e3","#93b0c4","#edf8ff","#afc7d7","#f3fbff"],M=["#324654","#8ba2b2","#415766","#8098a6","#344650","#718c9e","#324656","#6e889a","#496473","#78909c"],w=new Path2D;y.forEach(([T,D],B)=>{B===0?w.moveTo(T,D):w.lineTo(T,D)}),w.closePath(),v.save(),v.clip(w),y.forEach(([T,D],B)=>{let[G,W]=y[(B+1)%10],X=v.createLinearGradient(-T*.15,-D*.15,T,D);X.addColorStop(0,M[B]),X.addColorStop(.55,S[B]),X.addColorStop(.8,M[B]),X.addColorStop(1,S[B]),v.beginPath(),v.moveTo(0,0),v.lineTo(T*1.02,D*1.02),v.lineTo(G*1.02,W*1.02),v.closePath(),v.fillStyle=X,v.fill(),v.strokeStyle="rgba(182,209,228,.18)",v.lineWidth=.47,v.stroke();for(let Q=1;Q<=12;Q++){let j=Q/13;v.beginPath(),v.moveTo(T*j,D*j),v.quadraticCurveTo((T+G)*j*.43,(D+W)*j*.43,G*j,W*j),v.strokeStyle=B%2===0?"rgba(245,252,255,.22)":"rgba(20,42,59,.26)",v.lineWidth=Q%3===0?.45:.25,v.stroke()}});for(let T=0;T<1430;T++){let D=(m()-.5)*2*g,B=(m()-.5)*2*g,G=m(),W=.17+m()**1.75*1.2;v.strokeStyle=G>.27?`rgba(232,247,255,${G*.59})`:"rgba(11,35,52,.34)",v.lineWidth=.37,v.beginPath(),v.moveTo(D,B),v.lineTo(D+W*.65,B-W*.6),v.stroke()}v.restore(),v.strokeStyle="rgba(227,243,252,.7)",v.lineWidth=.72,v.stroke(w),v.save(),v.scale(.89,.89),v.setLineDash([.7,1.8]),v.strokeStyle="rgba(232,250,255,.62)",v.lineWidth=.52,v.stroke(w),v.restore(),y.forEach(([T,D],B)=>{if(B%2!==0)return;let G=v.createLinearGradient(0,0,T,D);G.addColorStop(0,"rgba(226,245,255,.81)"),G.addColorStop(.5,"rgba(227,243,255,.15)"),G.addColorStop(1,"rgba(238,250,255,.67)"),v.strokeStyle=G,v.lineWidth=.7,v.beginPath(),v.moveTo(0,0),v.lineTo(T*.985,D*.985),v.stroke()});let L=document.createElement("canvas");L.width=L.height=768;let b=L.getContext("2d");b.translate(384,384),b.scale(2,2);let H=b.createRadialGradient(0,0,2,0,0,117);H.addColorStop(0,"rgba(202,241,255,.52)"),H.addColorStop(.16,"rgba(150,219,255,.30)"),H.addColorStop(.36,"rgba(91,172,245,.13)"),H.addColorStop(.64,"rgba(70,138,222,.052)"),H.addColorStop(1,"rgba(70,138,222,0)"),b.fillStyle=H,b.fillRect(-117,-117,234,234);let F=[[-.033,149,1.8,.83],[Math.PI-.033,128,1.6,.74],[-1.48,102,1.6,.78],[1.59,93,1.55,.64],[-.7,103,1.15,.69],[-2.38,106,1.27,.69],[.64,98,1,.62],[2.4,96,.97,.59],[-1.11,71,.69,.41],[2.9,85,.61,.47],[.3,86,.68,.45],[1.99,65,.69,.39]];for(let[T,D,B,G]of F){b.save(),b.rotate(T);let W=b.createLinearGradient(0,0,D,0);W.addColorStop(0,`rgba(145,205,255,${G*.36})`),W.addColorStop(.57,`rgba(101,172,249,${G*.13})`),W.addColorStop(1,"rgba(101,172,249,0)"),b.fillStyle=W,b.beginPath(),b.moveTo(0,-B*4.9),b.quadraticCurveTo(D*.37,-B*.4,D,0),b.quadraticCurveTo(D*.37,B*.4,0,B*4.9),b.closePath(),b.fill();let X=b.createLinearGradient(0,0,D,0);X.addColorStop(0,`rgba(250,255,255,${G})`),X.addColorStop(.26,`rgba(229,249,255,${G*.99})`),X.addColorStop(.58,`rgba(175,223,253,${G*.52})`),X.addColorStop(1,"rgba(148,201,248,0)"),b.fillStyle=X,b.beginPath(),b.moveTo(0,-B),b.quadraticCurveTo(D*.34,-B*.41,D,0),b.quadraticCurveTo(D*.34,B*.41,0,B),b.closePath(),b.fill(),b.restore()}let E=Array.from({length:15},()=>({angle:m()*Yt,distance:37+m()*50,phase:m()*Yt,size:.28+m()**1.8*.92}));for(let T of[_,L]){let D=T.getContext("2d"),B=D.getImageData(0,0,T.width,T.height),G=wl(c,"#d8f8ff");for(let W=0;W<B.data.length;W+=4)for(let X=0;X<3;X++)B.data[W+X]*=G[X];D.putImageData(B,0,0)}return function(T,D,B,G){let W=n(G,B.x,B.y,B.z),X=W.scale*B.radius*225/g,Q=ki(Mt.phases.ribbonEnd-.1,Mt.phases.crown+.45,D),j=.96+.04*Math.sin(D*1.73),ie=Ml((B.light-.93)*2.15);T.save(),T.translate(W.x,W.y),T.scale(X,X);let ce=(.64+.42*Q+.115*ie)*j,le=192*ce;T.globalAlpha=a*Math.min(1,(.73+.2*Q+.06*ie)*x/65),T.drawImage(L,-le,-le,le*2,le*2),T.fillStyle=c;for(let se of E){let z=(.5+.5*Math.sin(se.phase+D*1.7))**3,R=se.distance*ce;T.globalAlpha=a*(z*(.32+.25*Q)),T.beginPath(),T.arc(Math.cos(se.angle)*R,Math.sin(se.angle)*R,se.size,0,Yt),T.fill()}T.save(),T.rotate(B.roll),T.scale(Math.cos(B.yaw),1),T.globalAlpha=a*.98,T.drawImage(_,-64,-64,128,128);let _e=T.createRadialGradient(0,0,0,0,0,14);_e.addColorStop(0,"rgba(255,255,255,.82)"),_e.addColorStop(.25,c==="#d8f8ff"?"rgba(232,253,255,.49)":c+"7d"),_e.addColorStop(1,c==="#d8f8ff"?"rgba(166,218,253,0)":c+"00"),T.globalAlpha=a*(.6+.24*Q+.13*ie),T.fillStyle=_e,T.fillRect(-14,-14,28,28),T.restore(),T.restore()}}function o(c){let x=kr(684231),m=96,_={highlight:"#ffcebc",light:"#ed4c53",middle:"#c12638",shade:"#52121e",edge:"#ba3745",cold:"#e5a4a3"},v={highlight:"#fff3c8",light:"#f4c565",middle:"#c78c31",shade:"#6b3e19",edge:"#dfb162",cold:"#fbe1a0"},g={highlight:"#f5faff",light:"#c9d8e4",middle:"#9eacbe",shade:"#42586b",edge:"#a7bdcb",cold:"#d6ecfa"};for(let L of Object.keys(g))g[L]=Ds(g[L],c);let y={highlight:"#cfecda",light:"#66aa82",middle:"#337653",shade:"#132d22",edge:"#569271",cold:"#a8c7ad"};function S(L,b,H="round",F=v){let E=document.createElement("canvas");E.width=E.height=m;let T=E.getContext("2d"),D=48,B=58,G=new Path2D;H==="drop"?(G.moveTo(48,31),G.bezierCurveTo(34,33,26,43,27,56),G.bezierCurveTo(28,70,36,82,48,92),G.bezierCurveTo(60,82,68,70,69,56),G.bezierCurveTo(70,43,62,33,48,31),G.closePath()):G.arc(D,B,27,0,Yt),T.save(),T.clip(G);let W=T.createRadialGradient(39,44,3,51,60,37);W.addColorStop(0,L.highlight),W.addColorStop(b==="matte"?.19:.11,L.light),W.addColorStop(.53,L.middle),W.addColorStop(.79,L.shade),W.addColorStop(1,L.edge),T.fillStyle=W,T.fillRect(18,28,60,66);let X=T.createLinearGradient(24,49,75,64);if(X.addColorStop(0,"transparent"),X.addColorStop(.28,L.cold),X.addColorStop(.73,L.light),X.addColorStop(1,"transparent"),T.fillStyle=X,T.globalAlpha=b==="mirror"?.3:.15,T.beginPath(),T.moveTo(18,54),T.bezierCurveTo(34,60,56,55,78,47),T.lineTo(78,68),T.bezierCurveTo(54,69,36,72,18,60),T.closePath(),T.fill(),b==="etched"){T.strokeStyle=L.highlight,T.lineWidth=1.05;for(let j=-3;j<=3;j++)T.globalAlpha=.18+.1*(1-Math.abs(j)/3),T.beginPath(),T.moveTo(D+j*3,32),T.bezierCurveTo(D+j*9,49,D+j*7,73,D+j*1.7,92),T.stroke()}else if(b==="matte"){T.globalAlpha=.36;for(let j=0;j<155;j++){let ie=x();T.fillStyle=ie>.42?L.highlight:L.shade,T.fillRect(23+x()*50,32+x()*52,.8+ie*1.25,.8+ie)}}T.globalAlpha=b==="matte"?.36:.72,T.strokeStyle=L.highlight,T.lineWidth=b==="mirror"?2.7:1.7,T.lineCap="round",T.beginPath(),T.ellipse(43,55,19,16,-.81,3.22,4.74),T.stroke(),T.restore(),T.strokeStyle=L.edge,T.lineWidth=1.1,T.globalAlpha=.58,T.stroke(G),T.globalAlpha=1,T.strokeStyle=F.cold,T.lineWidth=1.65,T.beginPath(),T.ellipse(48,23,4,5.4,.12,0,Yt),T.stroke();let Q=T.createLinearGradient(39,28,56,28);return Q.addColorStop(0,F.shade),Q.addColorStop(.28,F.light),Q.addColorStop(.49,F.highlight),Q.addColorStop(.68,F.middle),Q.addColorStop(1,F.shade),T.fillStyle=Q,T.beginPath(),T.roundRect(40,26,16,9,[1,1,3,3]),T.fill(),E}let M={red:[S(_,"mirror"),S(_,"mirror","drop")],gold:[S(v,"etched"),S(v,"etched","drop")],silver:[S(g,"matte","round",g)],spruce:[S(y,"mirror")]},w=[[.1367,5.6655,.8929,14.91,"red",0],[.1376,1.2673,.931,16.29,"gold",0],[.1368,2.3838,.9176,15.4,"silver",0],[.1367,4.5321,.9038,17.35,"gold",0],[.2165,2.9806,.9492,14.78,"gold",0],[.2194,4.031,.8519,13.28,"red",0],[.2184,5.2446,.8898,14.47,"gold",0],[.2179,1.3954,.8999,14.8,"spruce",0],[.2938,5.38,.9307,15.52,"red",0],[.3428,.5584,.8577,14.4,"silver",0],[.3126,2.3733,.9449,10.56,"red",0],[.3126,3.4287,.8784,11.16,"gold",0],[.396,.7867,.9595,10.94,"gold",0],[.4017,2.5398,.8543,14.88,"red",0],[.3978,4.9931,.8962,15.18,"gold",0],[.4282,5.3887,.9345,14.16,"red",1],[.4949,3.1841,.9594,14.73,"red",0],[.4974,3.9886,.8873,11.32,"silver",0],[.5185,.5582,.9132,10.2,"red",0],[.4963,2.6139,.9558,12.68,"gold",1],[.5985,5.0683,.8751,12.31,"gold",0],[.5905,2.453,.8805,12.46,"spruce",0],[.593,3.0236,.872,11.51,"gold",0],[.6362,1.0704,.8508,10.54,"red",0],[.6756,3.1923,.9014,9.43,"gold",0],[.7144,5.8034,.9243,10.56,"red",0],[.7622,4.268,.9496,8.69,"gold",0],[.7509,5.4865,.8849,8.28,"red",1],[.7715,2.2933,.872,9.5,"silver",0],[.8452,1.1127,.9612,10.56,"spruce",0],[.8429,2.8316,.9377,8.45,"gold",1]].map(([L,b,H,F,E,T],D)=>{var B;return{height:L,angle:b,radius:Aa*(1-L)**Ca*H,diameter:F,sprite:(B=M[E][T])!=null?B:M[E][0],start:Mt.phases.decor+.15+.7*L+.29*x(),phase:D*2.3999632,light:.76+.18*x(),front:0,screen:{}}});return function(L,b,H){if(b<Mt.phases.decor)return;let F=12*Mt.rotationSpeed,[E,T]=H.orientation;for(let D of w){let B=D.angle+F,G=Math.cos(B),W=Math.sin(B),X=yr*D.height,Q=D.radius*(1+.007*Math.sin(b*.93+X*3.1));D.front=W*E+G*T,n(H,G*Q,X,W*Q,1.7777777777777777,D.screen)}w.sort((D,B)=>D.front-B.front);for(let D of w){let B=ki(D.start,D.start+.71,b),G=ki(-.12,.62,D.front),W=B*G*D.light;if(W<.015)continue;let{x:X,y:Q,scale:j}=D.screen,ie=D.diameter*j,ce=ie*m/54,le=Math.sin(b*1.27+D.phase)*.13+.045*Math.cos(D.angle+F);L.save(),L.globalAlpha=a*W,L.translate(X,Q),L.rotate(le),L.strokeStyle="rgba(158, 193, 215, .61)",L.lineWidth=.63,L.beginPath(),L.moveTo(0,-ie*.5),L.lineTo(0,1.1),L.stroke(),L.drawImage(D.sprite,-ce*.5,-ce*.24,ce,ce),L.restore()}}}function l(c){let x=Mt.phases.decor,m={halo:"#e8a258",line:"#ffdda3",shadow:"#21152b",grains:["#e7a261","#ffce86","#ffe7ad","#fff6d9"]},_={halo:"#7ebceb",line:"#def8ff",shadow:"#111f3b",grains:["#86bce7","#baecff","#dcf9ff","#f4ffff"]};for(let E of["halo","line","shadow"])_[E]=Ds(_[E],c);_.grains=_.grains.map(E=>Ds(E,c));function v(){let E=document.createElement("canvas");E.width=E.height=280;let T=E.getContext("2d");return T.scale(2,2),T.translate(70,70),T.lineCap=T.lineJoin="round",{canvas:E,context:T}}function g(E,T,D,B,G=25){return Array.from({length:G+1},(W,X)=>{let Q=X/G,j=1-Q;return[0,1].map(ie=>E[ie]*j**3+3*T[ie]*j*j*Q+3*D[ie]*j*Q*Q+B[ie]*Q**3)})}function y(E,T,D,B,G=0,W=Yt){return Array.from({length:41},(X,Q)=>{let j=Ra(G,W,Q/40);return[E+D*Math.cos(j),T+B*Math.sin(j)]})}function S(E,T,D,B,G=1,W=1){E.save(),E.beginPath(),E.moveTo(...T[0]);for(let X=1;X<T.length;X++)E.lineTo(...T[X]);E.strokeStyle=D.shadow,E.globalAlpha=a*(.49*G),E.lineWidth=5.4,E.stroke(),E.strokeStyle=D.halo,E.globalAlpha=a*(.24*G),E.lineWidth=6.1,E.stroke(),E.strokeStyle=D.line,E.globalAlpha=a*(.86*G),E.lineWidth=2.15,E.stroke();for(let X=1;X<T.length;X++){let[Q,j]=T[X-1],[ie,ce]=T[X],le=Math.hypot(ie-Q,ce-j),_e=Math.max(1,Math.round(le*.37*W));for(let se=0;se<_e;se++){if(B()<.15)continue;let z=(se+B())/_e,R=B()**2.6*2.65,O=B()*Yt,k=Ra(Q,ie,z)+Math.cos(O)*R,I=Ra(j,ce,z)+Math.sin(O)*R,V=B();E.globalAlpha=a*(G*(.4+.59*V)),E.fillStyle=D.grains[Math.floor(B()*D.grains.length)],E.beginPath(),E.arc(k,I,.74+V**1.93*1.94,0,Yt),E.fill()}}E.restore()}function M(E,T,D,B,G,W){let X=E.createRadialGradient(T,D,0,T,D,G);X.addColorStop(0,B.grains[3]),X.addColorStop(.29,B.grains[2]),X.addColorStop(1,`${B.halo}00`),E.save(),E.globalAlpha=a*W,E.fillStyle=X,E.fillRect(T-G,D-G,G*2,G*2),E.restore()}function w(E,T){let{canvas:D,context:B}=v(),G=kr(T),W=g([-7,-42],[-34,-43],[-23,3],[-E,28]),X=W.map(([Q,j])=>[-Q,j]);S(B,W,m,G,.99),S(B,X,m,G,.72),S(B,y(0,-49,5.4,6.8),m,G,.85),S(B,g([-8,-41],[-5,-44],[5,-44],[8,-41],9),m,G,.78);for(let Q of[-.59,-.25,.18,.59]){let j=g([Q*11,-39],[Q*38,-33],[Q*27,10],[Q*E,25]);S(B,j,m,G,Q<0?.51:.36,.64)}return S(B,y(0,29.5,E,8.8,Math.PI,Yt),m,G,.61),S(B,y(0,29.5,E,9.7,0,Math.PI),m,G,1),S(B,y(0,24.4,E-5,7.1,.14,Math.PI-.14),m,G,.48),S(B,[[0,26],[1.9,42]],m,G,.64),S(B,y(1.9,44.4,4.5,4.7),m,G,.66),M(B,1.4,43.5,m,5.1,.82),M(B,-E+7,34,m,5,.73),M(B,-17,-36,m,4.4,.67),{canvas:D,span:E*2+3,attachY:15}}function L(E,T,D){let{canvas:B,context:G}=v(),W=kr(D),X=12+T*4,Q=Array.from({length:7},(j,ie)=>{let ce=ie*Math.PI/3;return[Math.sin(ce)*X,-Math.cos(ce)*X]});S(G,Q,_,W,.85);for(let j=0;j<6;j++){let ie=j*Math.PI/3,ce=Math.cos(ie),le=Math.sin(ie),_e=(O,k)=>[O*ce-k*le,O*le+k*ce],se=.72+.24*W();S(G,[_e(0,-X),_e(0,-E+9)],_,W,se);for(let O of[-1,1]){let k=24+T*3;S(G,[_e(0,-k),_e(O*(9+T*4),-k-9),_e(O*(14+T),-k-10)],_,W,se*.81),S(G,[_e(0,-E+17),_e(O*(8.8-T),-E+9),_e(O*(11.8-T),-E+7)],_,W,se*.69)}S(G,[_e(0,-E+11),_e(4,-E+4),_e(0,-E-1),_e(-4,-E+4),_e(0,-E+11)],_,W,se*.82);let[z,R]=_e(0,-E+1.3);M(G,z,R,_,4.8+1.8*W(),.65+.3*W())}return{canvas:B,span:2*(E+3),attachY:70-E}}let b=[w(39,78253),w(43,64758),w(46,88151)],H=[L(51,.18,97240),L(54,.66,81852),L(56,1.1,22716)],F=[{h:.475,angle:.12,shell:.91,diameter:28,onset:.02,bell:!0,art:b[1]},{h:.681,angle:2.2,shell:.9,diameter:25.6,onset:.3,bell:!0,art:b[0]},{h:.339,angle:4.3,shell:.93,diameter:30.3,onset:.56,bell:!0,art:b[2]},{h:.827,angle:-.19,shell:.96,diameter:23.7,onset:.37,bell:!0,art:b[0]},{h:.577,angle:-.41,shell:.94,diameter:28,onset:.62,bell:!0,art:b[1]},{h:.371,angle:-.33,shell:.87,diameter:32.6,onset:.24,bell:!1,art:H[0]},{h:.574,angle:1.49,shell:.96,diameter:28.8,onset:.43,bell:!1,art:H[2]},{h:.763,angle:3.11,shell:.92,diameter:26.2,onset:.7,bell:!1,art:H[0]},{h:.521,angle:4.88,shell:.91,diameter:30.6,onset:.84,bell:!1,art:H[1]},{h:.71,angle:.36,shell:.9,diameter:26.8,onset:.53,bell:!1,art:H[2]},{h:.424,angle:1.72,shell:.94,diameter:31.1,onset:.68,bell:!1,art:H[0]},{h:.632,angle:4.05,shell:.96,diameter:28.5,onset:.77,bell:!1,art:H[1]},{h:.329,angle:1.24,shell:.93,diameter:29.2,onset:.23,bell:!0,art:b[1]},{h:.756,angle:1.49,shell:.93,diameter:25,onset:.51,bell:!0,art:b[0]},{h:.414,angle:3.58,shell:.9,diameter:27.5,onset:.72,bell:!0,art:b[2]},{h:.303,angle:.11,shell:.91,diameter:31.9,onset:.18,bell:!1,art:H[1]},{h:.502,angle:1.61,shell:.94,diameter:30,onset:.56,bell:!1,art:H[2]},{h:.635,angle:.19,shell:.91,diameter:28.8,onset:.35,bell:!1,art:H[0]},{h:.805,angle:.6,shell:.94,diameter:26.1,onset:.76,bell:!1,art:H[1]},{h:.69,angle:5.2,shell:.93,diameter:29.5,onset:.66,bell:!1,art:H[2]}].map((E,T)=>({...E,radius:Aa*(1-E.h)**Ca*E.shell,phase:T*2.3999632+.72,point:{}}));return function(E,T,D){if(T<x)return;let B=12*Mt.rotationSpeed,[G,W]=D.orientation;for(let X of F){let Q=X.angle+B,j=Math.cos(Q),ie=Math.sin(Q),ce=yr*X.h,le=X.radius*(1+.007*Math.sin(T*.93+ce*3.1));X.front=ie*G+j*W,n(D,j*le,ce,ie*le,1.7777777777777777,X.point)}F.sort((X,Q)=>X.front-Q.front);for(let X of F){let Q=T-x-X.onset;if(Q<=0)continue;let j=ki(0,.57,Q),ie=ki(-.46,.39,X.front),ce=.96+.04*Math.sin(T*1.24+X.phase),le=j*(.14+.86*ie)*ce,{x:_e,y:se,scale:z}=X.point,R=X.diameter*z*(.98+.09*j),O=R/X.art.span,k=140*O,I=R*(X.bell?.23:.2),V=(.132+.044*(1-j))*Math.sin(T*1.61+X.phase)+.028*Math.cos(T*2.14-X.phase);E.save(),E.globalAlpha=a*le,E.translate(_e,se),E.rotate(V),E.lineWidth=.62,E.strokeStyle=X.bell?"rgba(245,218,161,.52)":"rgba(179,227,244,.52)",E.beginPath(),E.moveTo(0,-.6),E.lineTo(0,I+.5),E.stroke(),E.scale((X.bell?.91:.8)+.14*ie,1),E.drawImage(X.art.canvas,-k/2,I-X.art.attachY*O,k,k);let C=Math.max(0,Math.sin(T*1.01+X.phase+.39))**6;E.globalAlpha=a*(le*C*.73),E.fillStyle=X.bell?"#fff0c3":"#effdff",E.beginPath(),E.arc(-R*.18,I+R*(X.bell?.46:.29),.7+.24*z,0,Yt),E.fill(),E.restore()}}}let h,u,p="",d,f="";return function(c,x,m){let _=r();if(_.treeModel!=="spruce")return;_.bodyColor!==p&&(p=_.bodyColor,h=o(p),u=l(p));let v={orientation:[Math.cos(i().yaw+Math.PI/2),Math.sin(i().yaw+Math.PI/2)]};if(m>7.6&&(c.save(),a=ki(7.6,8.7,m),h(c,x+12,v),u(c,x+12,v),c.restore()),_.topper==="star"&&m>8.2){let g=_.topperColor+":"+_.topperGlow;g!==f&&(f=g,d=s(_.topperColor,_.topperGlow)),c.save(),a=ki(8.2,9.4,m),d(c,x+12,{x:0,y:yr,z:0,radius:.12*_.topperSize/75,light:1,roll:0,yaw:Math.sin(x*.33)*.1},v),c.restore()}}}var Vd={PARTICLE_VS:`#version 300 es
precision highp float;
precision highp int;
uniform mat4 u_mvp;
uniform float u_time;
uniform float u_stage;
uniform float u_particle_time,u_galaxy_time,u_wind_offset,u_particle_depth,u_snow_view_angle;uniform float u_tree_scale,u_sample_scale;
uniform float u_pixel_scale;
in vec3 in_pos;
in vec3 in_color;
in float in_size;
in float in_phase;
in float in_kind;
in float in_speed;
out vec3 v_color;
out float v_phase;
out float v_speed;
flat out int v_kind;
void main() {
    int kind = int(in_kind + 0.5);
    float effectTime=(kind==4||kind==5||kind==12||kind==14)?u_particle_time:(kind==0||kind==6||kind==7||kind==13)?u_galaxy_time:u_time;
    vec3 p = in_pos;
    if(kind>=15&&kind<=17){
      p.z=mod(in_pos.z-u_particle_time*in_speed+47.,40.)-7.;
      p.y=mix(5.,in_pos.y,u_particle_depth);
      p.x+=sin(u_particle_time*.39+in_phase)*.40+u_wind_offset*(.65+fract(in_phase)*.55);
      p.x=mod(p.x+45.,90.)-45.;
      p.xy=mat2(cos(u_snow_view_angle),sin(u_snow_view_angle),-sin(u_snow_view_angle),cos(u_snow_view_angle))*p.xy;
      vec4 snowClip=u_mvp*vec4(p,1.);gl_Position=snowClip;
      float snowSize=in_size*u_pixel_scale/max(snowClip.w,.1);
      gl_PointSize=clamp(snowSize,(kind==15?1.1:kind==16?1.8:4.)*u_sample_scale,(kind==17?52.:24.)*u_sample_scale);
      v_color=in_color*smoothstep(2.9,4.,u_stage);v_phase=in_phase;v_speed=in_speed;v_kind=kind;return;
    }
    if(kind==18){
      float a=u_galaxy_time*.014;p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy;
      p.xy+=.025*vec2(sin(u_galaxy_time*.31+in_phase),cos(u_galaxy_time*.26+in_phase));
      vec4 groundClip=u_mvp*vec4(p,1.);gl_Position=groundClip;
      gl_PointSize=clamp(in_size*u_pixel_scale/max(groundClip.w,.1),1.2*u_sample_scale,12.*u_sample_scale);
      v_color=in_color*smoothstep(2.9,4.,u_stage);v_phase=in_phase;v_speed=in_speed;v_kind=kind;return;
    }
    if (kind == 5 || kind == 12) {
        p.z = mod(in_pos.z - effectTime * in_speed + 38.0, 29.0) - 4.0;
        p.x += sin(effectTime * 0.39 + in_phase) * 0.85;
        p.y += cos(effectTime * 0.28 + in_phase * 0.81) * 0.48;
    } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
        float a = p.z<.40?u_galaxy_time*.014:effectTime*.065;
        p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy;
        float taper = clamp((9.50 - p.z) / 2.5, 0.0, 1.0);
        p.xy += 0.012 * taper * vec2(sin(effectTime * 1.2 + in_phase),
                                     cos(effectTime * 1.1 + in_phase));
    } else if (kind == 0 || kind == 13 || kind == 14) {
        float a = u_galaxy_time * 0.014;
        p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy;
        if (kind == 14) {
            p.z += .13*sin(effectTime*in_speed+in_phase);
            p.xy += .18*vec2(sin(effectTime*.19+in_phase),cos(effectTime*.17+in_phase));
        }
    }
    if(kind==4||kind==5||kind==12||kind==14){p.x+=u_wind_offset*(.65+fract(in_phase)*.55);p.y=mix(5.,p.y,u_particle_depth);p.xy=mat2(cos(u_snow_view_angle),sin(u_snow_view_angle),-sin(u_snow_view_angle),cos(u_snow_view_angle))*p.xy;}
    bool treePart=kind==1||kind==2||kind==3||kind==8||kind==11||(kind==10&&p.z>.5);
    float assembly=smoothstep(4.0+fract(in_phase)*.3,7.15+fract(in_phase)*.3,u_stage);
    if(treePart&&assembly<1.){float a=in_phase*5.+effectTime*.25;float r=4.+fract(in_phase*13.)*5.;p=mix(vec3(cos(a)*r,sin(a)*r,4.5+sin(in_phase)*.3),p,assembly);}
    if(treePart||kind==9){p.xy*=u_tree_scale;p.z=.88+(p.z-.88)*u_tree_scale;}
    vec4 clip = u_mvp * vec4(p, 1.0);
    gl_Position = clip;
    float sz = in_size * u_pixel_scale / max(clip.w, 0.1);if(treePart||kind==9)sz*=u_tree_scale;
    if (kind == 6) sz *= 1.0 + 0.11 * sin(effectTime * 3.4 + in_phase);
    if (kind == 0) sz *= 1.36;
    if (kind == 13) sz *= 1.15;
    if (kind == 1) sz *= 1.12;
    if (kind == 5) sz *= 1.25;
    // Reserve halo space around the star; its physical silhouette stays fixed.
    if (kind == 9) sz *= 1.6;
    float max_size = (kind == 9) ? 153.6 : ((kind == 6) ? 96.0 : ((kind == 12) ? 52.0 : ((kind == 5) ? 16.0 : ((kind == 13) ? 10.0 : ((kind == 11 || kind == 10) ? 24.0 : ((kind == 4 || kind == 7) ? 9.0 : 12.0))))));
    gl_PointSize = clamp(sz, 1.5*u_sample_scale, max_size*u_sample_scale);
    v_color = in_color;
    if(treePart)v_color*=smoothstep(3.2,4.2,u_stage);
    else if(kind!=9)v_color*=smoothstep(2.9,4.,u_stage);
    // Compare radial depth with the cone axis using the existing MVP.
    // The front glitters strongly; the far side remains softly visible.
    float axis_w = (u_mvp * vec4(0.0,0.0,p.z,1.0)).w;
    float facing = clamp((axis_w-clip.w)/max(length(p.xy),.05),-1.0,1.0);
    if (kind == 1 || kind == 2 || kind == 8) {
        v_color *= .48+.52*smoothstep(-.65,.65,facing);
    } else if (kind == 3 || kind == 11) {
        v_color *= .78+.22*smoothstep(-.65,.65,facing);
    }
    v_phase = in_phase;
    v_speed = in_speed;
    v_kind = kind;
}

`,PARTICLE_FS:`#version 300 es
precision highp float;
precision highp int;
uniform float u_time;
uniform float u_particle_time,u_galaxy_time;
uniform float u_stage,u_topper,u_topglow;uniform vec3 u_top_tint;
uniform float u_density_normalizer;
in vec3 v_color;
in float v_phase;
in float v_speed;
flat in int v_kind;
out vec4 frag;
// Unit five-point star: outer radius 0.83, inner/outer ratio 0.46.
// p uses an upward-positive Y coordinate. There is one point at the top.
float star5_sdf(vec2 p) {
    const vec2 v[10] = vec2[10](
        vec2(0.0, 1.0),
        vec2(0.27038122, 0.37214782),
        vec2(0.95105652, 0.30901699),
        vec2(0.43748599, -0.14214782),
        vec2(0.58778525, -0.80901699),
        vec2(0.0, -0.46),
        vec2(-0.58778525, -0.80901699),
        vec2(-0.43748599, -0.14214782),
        vec2(-0.95105652, 0.30901699),
        vec2(-0.27038122, 0.37214782)
    );
    p /= 0.83;
    float d2 = 100.0;
    bool inside = false;
    for (int i = 0; i < 10; ++i) {
        vec2 a = v[i];
        vec2 b = v[(i+1)%10];
        vec2 e = b-a;
        vec2 w = p-a;
        vec2 nearest = w-e*clamp(dot(w,e)/dot(e,e),0.0,1.0);
        d2 = min(d2,dot(nearest,nearest));
        if ((a.y > p.y) != (b.y > p.y)) {
            float crossing_x = a.x+(p.y-a.y)*(b.x-a.x)/(b.y-a.y);
            if (p.x < crossing_x) inside = !inside;
        }
    }
    return 0.83*sqrt(d2)*(inside ? -1.0 : 1.0);
}

vec3 star5_emission(vec2 point_coord, float time) {
    // OpenGL's default point-coordinate origin is upper-left.
    vec2 p = vec2(point_coord.x,-point_coord.y)*1.6;
    float sd = star5_sdf(p);
    // Round the very sharp polygon corners by 0.006 sprite units.
    sd -= 0.006;
    float aa = max(fwidth(sd),0.006);
    float coverage = 1.0-smoothstep(-aa,aa,sd);
    float center = exp(-dot(p,p)*6.0);
    vec3 champagne = vec3(3.55,2.26,0.75);
    vec3 warm_white = vec3(9.5,8.6,6.8);
    vec3 body = mix(champagne,warm_white,center)*coverage;
    // Smooth outline haze, no random cloud and no extra four-ray cross.
    float halo = exp(-max(sd,0.0)*7.0)*(1.0-coverage)*0.32;
    vec3 glow = vec3(1.25,0.88,0.42)*halo;
    glow += vec3(1.0,.87,.55)*.12*exp(-dot(p,p)*3.0)*(1.0-coverage);
    glow *= 1.0-smoothstep(1.30,1.60,length(p));
    float pulse = 0.96+0.04*sin(time*1.7);
    return (body+glow)*pulse;
}

void main() {
    float effectTime=(v_kind==4||v_kind==5||v_kind==12||v_kind==14)?u_particle_time:(v_kind==0||v_kind==6||v_kind==7||v_kind==13)?u_galaxy_time:u_time;
    vec2 p = gl_PointCoord*2.0-1.0;
    float rr = dot(p,p);
    if(v_kind>=15){
      if(rr>1.)discard;
      float flake;
      if(v_kind==18)flake=.72*exp(-rr*9.)+.015*exp(-rr*3.);
      else if(v_kind==15)flake=exp(-rr*7.5)*(1.-smoothstep(.65,1.,rr));
      else if(v_kind==17)flake=exp(-rr*3.1)*(1.-smoothstep(.62,1.,rr))*.42;
      else{
        float a=v_phase+u_particle_time*(.12+v_speed*.08);
        vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
        flake=.68*exp(-dot(q*vec2(.95,1.18),q*vec2(.95,1.18))*8.);
        flake+=.32*exp(-dot(q-vec2(.22,.08),q-vec2(.22,.08))*20.);
        flake+=.27*exp(-dot(q+vec2(.13,.20),q+vec2(.13,.20))*24.);
        flake*=1.-smoothstep(.65,1.,rr);
      }
      // Diffuse snow has stable brightness: no sparkle pulse or star rays.
      frag=vec4(v_color*flake,1.);return;
    }
    // Compute star derivatives over the full sprite before any circular cut.
    if (v_kind == 9) {
        vec3 emitted=star5_emission(p,effectTime);
        if(u_topper>1.5){vec2 q=vec2(p.x,-p.y)*1.55;q.y+=.17;float a=dot(q,q)-.72;float f=a*a*a-q.x*q.x*q.y*q.y*q.y;float aa=max(fwidth(f),.006);float cover=1.-smoothstep(-aa,aa,f);float center=exp(-dot(q,q)*3.);emitted=mix(vec3(3.55,2.26,.75),vec3(9.5,8.6,6.8),center)*cover+vec3(.3,.2,.12)*exp(-abs(f)*7.);}
        emitted*=u_top_tint*mix(.35,1.,u_topglow)*smoothstep(8.2,9.4,u_stage)*step(.5,u_topper);
        frag = vec4(emitted,1.0);
        return;
    }
    if (rr > 1.0) discard;
    float glow = 0.0;
    if (v_kind == 0) {
        glow = .68*exp(-rr*15.0)+.012*exp(-rr*3.0);
    } else if (v_kind == 1) {
        glow = .90*exp(-rr*14.0)+.035*exp(-rr*3.0);
    } else if (v_kind == 2) {
        glow = 1.10*exp(-rr*18.0)+.020*exp(-rr*3.0);
    } else if (v_kind == 3) {
        glow = .85*exp(-rr*13.0)+.020*exp(-rr*2.5);
    } else if (v_kind == 4) {
        glow = .90*exp(-rr*12.0)+.018*exp(-rr*3.0);
    } else if (v_kind == 5) {
        float a = v_phase*1.9;
        vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a))*p;
        float diamond = 1.0-smoothstep(.32,.63,abs(q.x)+.80*abs(q.y));
        float shape = fract(v_phase*3.34)>.82 ? diamond : exp(-rr*9.0);
        glow = .60*exp(-rr*10.0)+.18*shape;
    } else if (v_kind == 6) {
        glow = .95*exp(-rr*7.0)+.025*exp(-rr*2.0);
    } else if (v_kind == 7) {
        float cross = exp(-abs(p.x)*24.0)*exp(-abs(p.y)*2.8)
                    + exp(-abs(p.y)*24.0)*exp(-abs(p.x)*2.8);
        glow = 1.15*exp(-rr*25.0)+.075*cross;
    } else if (v_kind == 8) {
        glow = .70*exp(-rr*12.0)+.045*exp(-rr*2.8);
    } else if (v_kind == 10) {
        float rays = exp(-abs(p.x)*30.0)*exp(-abs(p.y)*2.4)
                   + exp(-abs(p.y)*30.0)*exp(-abs(p.x)*2.4);
        glow = .90*exp(-rr*35.0)+.20*rays;
    } else if (v_kind == 11) {
        glow = .95*exp(-rr*9.0)+.07*exp(-rr*2.7);
    } else if (v_kind == 12) {
        glow = .25*(1.0-smoothstep(.55,1.0,sqrt(rr)))+.18*exp(-rr*3.0);
    } else if (v_kind == 13) {
        glow = .95*exp(-rr*12.0)+.012*exp(-rr*2.5);
    } else if (v_kind == 14) {
        glow = .90*exp(-rr*12.0)+.015*exp(-rr*3.0);
    }
    float pulse = .84+.16*sin(effectTime*(1.5+v_speed)+v_phase*7.2);
    if (v_kind == 4) {
        pulse = .70+.30*pow(.5+.5*sin(effectTime*2.3+v_phase*6.8),3.0);
    } else if (v_kind == 10) {
        pulse = .35+.65*pow(.5+.5*sin(effectTime*(1.4+v_speed)+v_phase),5.0);
    } else if (v_kind == 11) {
        pulse = .80+.20*sin(effectTime*(1.1+v_speed)+v_phase);
    } else if (v_kind == 6 || v_kind == 12) {
        pulse = .95+.05*sin(effectTime*1.3+v_phase);
    }
    float gain = .46;
    if      (v_kind == 1) gain = .31;
    else if (v_kind == 2) gain = .36;
    else if (v_kind == 3) gain = .40;
    else if (v_kind == 4) gain = 1.05;
    else if (v_kind == 5) gain = .58;
    else if (v_kind == 6) gain = .75;
    else if (v_kind == 7) gain = .85;
    else if (v_kind == 8) gain = .30;
    else if (v_kind == 10) gain = 1.10;
    else if (v_kind == 11) gain = .78;
    else if (v_kind == 12) gain = .45;
    else if (v_kind == 13) gain = .70;
    else if (v_kind == 14) gain = .75;
    vec3 emission = v_color*glow;
    if (v_kind == 11) {
        emission += vec3(1.0,.94,.95)*.50*exp(-rr*40.0);
    }
    float normalization = v_kind == 6 ? 1.0 : u_density_normalizer;
    frag = vec4(emission*pulse*gain*normalization,1.0);
}

`,RIBBON_VS:`#version 300 es
precision highp float;
precision highp int;
uniform mat4 u_mvp;
uniform float u_time;uniform float u_tree_scale;
in vec3 in_pos;
in vec3 in_color;
in float in_edge;
in float in_progress;
out vec3 v_color;
out float v_edge, v_progress;
void main() {
    vec3 p = in_pos;
    float a = u_time * 0.065;
    p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy;
    p.xy*=u_tree_scale;p.z=.88+(p.z-.88)*u_tree_scale;
    vec4 clip = u_mvp * vec4(p, 1.0);
    gl_Position = clip;
    v_edge = in_edge;
    float axis_w = (u_mvp * vec4(0.0,0.0,p.z,1.0)).w;
    float facing = clamp((axis_w-clip.w)/max(length(p.xy),.05),-1.0,1.0);
    v_color = in_color*(.48+.52*smoothstep(-.65,.65,facing));
    v_progress = in_progress;
}

`,RIBBON_FS:`#version 300 es
precision highp float;
precision highp int;
uniform float u_time;
uniform float u_stage,u_ribbon_gain;uniform vec3 u_ribbon_tint;
in vec3 v_color;
in float v_edge, v_progress;
out vec4 frag;
void main() {
    float center = pow(max(0.0, 1.0 - abs(v_edge)), .80);
    float shimmer = .84 + .16 * sin(v_progress * 200.0 - u_time * 1.6);
    float envelope = smoothstep(0.0, .018, v_progress) *
                     (1.0 - smoothstep(.97, 1.0, v_progress));
    float intensity = .045 * center * shimmer * envelope;
    float reveal=u_stage>=8.9?1.0:smoothstep(v_progress-.01,v_progress+.01,smoothstep(6.3,8.9,u_stage));
    intensity*=u_ribbon_gain*reveal;
    frag = vec4(v_color * u_ribbon_tint * intensity, intensity);
}

`,QUAD_VS:`#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec2 in_position;
out vec2 v_uv;
void main() {
    v_uv = in_position * 0.5 + 0.5;
    gl_Position = vec4(in_position, 0.0, 1.0);
}

`,EXTRACT_FS:`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D u_scene;
uniform float u_threshold;
in vec2 v_uv;
out vec4 frag;
void main() {
    vec3 c = texture(u_scene, v_uv).rgb;
    frag = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}

`,BLUR_FS:`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D u_tex;
uniform vec2 u_step;
in vec2 v_uv;
out vec4 frag;
void main() {
    vec3 c = texture(u_tex, v_uv).rgb * 0.2270270;
    c += texture(u_tex, v_uv + u_step * 1.3846154).rgb * 0.3162162;
    c += texture(u_tex, v_uv - u_step * 1.3846154).rgb * 0.3162162;
    c += texture(u_tex, v_uv + u_step * 3.2307692).rgb * 0.0702703;
    c += texture(u_tex, v_uv - u_step * 3.2307692).rgb * 0.0702703;
    frag = vec4(c, 1.0);
}

`,COMPOSITE_FS:`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform vec3 u_background,u_haze_tint;uniform float u_haze_strength;
uniform float u_bloom_strength;
uniform float u_exposure;
uniform float u_aspect;
in vec2 v_uv;
out vec4 frag;
void main() {
    vec3 hdr = texture(u_scene, v_uv).rgb
             + texture(u_bloom, v_uv).rgb * u_bloom_strength;
    vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
    color = pow(color, vec3(1.05));
    vec2 uv = (v_uv - 0.5) * vec2(u_aspect, 1.0);
    vec3 sky = vec3(0.006, 0.004, 0.006)
             + vec3(0.013, 0.007, 0.004) * exp(-dot(uv, uv) * 1.3)*u_haze_tint*u_haze_strength;
    sky+=u_background-vec3(4./255.,3./255.,6./255.);
    vec2 floor_cloud = uv - vec2(0.0, -0.34);
    float haze = exp(-((floor_cloud.x*floor_cloud.x)/.21 +
                       (floor_cloud.y*floor_cloud.y)/.045));
    sky += vec3(.028,.015,.007) * haze*u_haze_tint*u_haze_strength;
    float vig = 1.0 - 0.25 * smoothstep(0.28, 1.32, length(uv));
    frag = vec4((color + sky) * vig, 1.0);
}

`};function Tl(e,t){let i={...t},r,a=.9,n,s,o=12,l=0,h=0,u=0,p={textContent:""},d=new Map,f=q=>(d.has(q)||d.set(q,{textContent:Vd[q]||"",value:"",setAttribute(){}}),d.get(q)),c,x,m,_,v,g,y,S,M,w,L,b,H,F=0,E=0,T,D,B,G=!1,W="medium",X=0,Q=0,j=-Math.PI/2,ie=.43,ce=23,le=0,_e=!0,se=0,z=!0,R=new Map,O=0,k=.44,I=.9,V=0,C={champagne:[[2.25,1.78,.93],[1.62,1.26,.63],[2.55,2.14,1.3]],pink:[[2.14,1.28,1.75],[1.72,.96,1.49]]},N=Math.PI*2,Z=9.5,ee=3.72,$=.88,te=4.85,ue=matchMedia("(pointer:coarse)").matches||matchMedia("(max-width:767px)").matches,ye=()=>matchMedia("(max-width:767px)").matches&&e.clientHeight>e.clientWidth*1.1,Pe=()=>ye()?23:31.45;ce=Pe();let Le=ye();W="medium",f("quality").value=W,f("hint").textContent=ue?"\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u4FDD\u5B58\u56FE\u7247":"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u7A7A\u683C\u6682\u505C \xB7 S \u4FDD\u5B58\u622A\u56FE",f("toggle").textContent=_e?"\u275A\u275A":"\u25B6",f("toggle").setAttribute("aria-label",_e?"\u6682\u505C\u81EA\u52A8\u65CB\u8F6C":"\u7EE7\u7EED\u81EA\u52A8\u65CB\u8F6C");function ze(q){error.style.display="flex",errorText.textContent=q,console.error(q)}let Oe=(q,P,K)=>Math.max(P,Math.min(K,q)),Ke=(q,P,K)=>q+(P-q)*K,He=q=>(q=Oe(q,0,1),q*q*(3-2*q));class De{constructor(P=2026){this.s=P|0,this.s||(this.s=1)}rand(){let P=this.s;return P^=P<<13,P^=P>>>17,P^=P<<5,this.s=P,(P>>>0)/4294967296}between(P,K){return P+(K-P)*this.rand()}int(P){return Math.floor(this.rand()*P)}gauss(){return Math.sqrt(-2*Math.log(Math.max(1e-9,this.rand())))*Math.cos(N*this.rand())}normal(P,K){return P+K*this.gauss()}pick(P,K){let de;if(K){let Me=this.rand(),Ie=0;de=P.length-1;for(let be=0;be<K.length;be++)if(Ie+=K[be],Me<Ie){de=be;break}}else de=this.int(P.length);let fe=this.between(.85,1.15);return P[de].map(Me=>Me*fe)}}function We(q,P=0){let K=Math.max(0,1-q);return[ee*Math.pow(K,.9),N*te*q+.35+P,$+(Z-$)*q]}function qe(q){let P=Math.max(0,1-q);return Math.min((.32+.095*Math.pow(Math.sin(q*N*2.4+.6),2))*Math.sqrt(P),.72*(Z-$)/.9*P)}let $e=1600,Ae=new Float64Array($e+1),ft=0;function at(){let q=We(0),P=[q[0]*Math.cos(q[1]),q[0]*Math.sin(q[1]),q[2]],K=0;Ae[0]=0;for(let de=1;de<=$e;de++){let[fe,Me,Ie]=We(de/$e),be=[fe*Math.cos(Me),fe*Math.sin(Me),Ie];K+=Math.hypot(be[0]-P[0],be[1]-P[1],be[2]-P[2]),Ae[de]=K,P=be}ft=K}at();function Bt(q,P=0,K=1){let de=Math.max(0,Math.floor(P*$e)),fe=Math.min($e,Math.ceil(K*$e)),Me=q.between(Ae[de],Ae[fe]);for(;de+1<fe;){let Ie=de+fe>>1;Ae[Ie]<Me?de=Ie:fe=Ie}return Oe((de+(Me-Ae[de])/Math.max(1e-9,Ae[fe]-Ae[de]))/$e,P,K)}function xt(q,P){let K=He((P-.78)/.17);return[q[0]*(1+.18*K),q[1]*(1-.035*K),q[2]*(1-.62*K)]}function Dt(q){let P=new De(2026),K=new De(8202026),de=[];function fe(xe,ge,Se,we,Fe,Re,Ve=0){de.push(xe,ge,Se,we[0],we[1],we[2],Fe,P.between(0,N),Re,Ve)}function Me(xe){return Math.round(xe*q)}let Ie=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],be=Ie.map(xe=>Math.pow(xe,.8)),Ee=be.reduce((xe,ge)=>xe+ge,0);function Ye(){let xe=P.rand()*Ee;for(let ge=0;ge<Ie.length;ge++)if(xe-=be[ge],xe<=0)return ge;return Ie.length-1}for(let xe=0;xe<Me(84e3);xe++){let ge=Ye(),Se=Ie[ge],we=P.between(0,N),Fe=Se+.075*Math.sin(3*we+Se*.8)+.04*Math.sin(7*we-Se)+P.normal(0,.1+.007*Se),Re=ge%4===2?P.pick(C.pink):P.pick(C.champagne,[.42,.3,.28]),Ve=.3+.7*Math.pow(.5+.5*Math.sin(we*3+Se*.76),.65),dt=Oe((Se-1)/4.3,.18,1),kt=Ve*dt*P.between(.4,1.1);Re=Re.map(Vt=>Vt*kt);let At=He((Fe-10.5)/6.5);Re=Re.map(Vt=>Vt*(1-At)),Fe+=.1*Math.pow(Math.max(0,Fe-10),2),fe(Fe*Math.cos(we),Fe*Math.sin(we),P.normal(.02,.035),Re,P.between(.05,.104),0)}for(let xe=0;xe<Me(65e3);xe++){let ge=Math.sqrt(P.between(4,275.56000000000006)),Se=P.between(0,N),we=P.pick([[1.48,1.17,.62],[1.9,1.49,.82],[1.65,.91,1.38]],[.4,.33,.27]).map(Re=>Re*P.between(.16,.62)),Fe=He((ge-10.5)/6.5);we=we.map(Re=>Re*(1-Fe)),ge+=.1*Math.pow(Math.max(0,ge-10),2),fe(ge*Math.cos(Se),ge*Math.sin(Se),P.normal(.01,.05),we,P.between(.044,.096),0)}for(let xe=0;xe<Me(3e4);xe++){let ge=P.int(4),Se=P.between(2.5,16),we=ge*Math.PI/2+Se*.33+P.normal(0,.1),Fe=ge===1?P.pick([[2.15,1.17,1.69],[1.85,1.13,1.63]]):P.pick([[2.1,1.68,.85],[2.55,2.08,1.16]]),Re=P.between(.18,.68)*(1-He((Se-10.5)/6.5));Fe=Fe.map(Ve=>Ve*Re),Se+=.1*Math.pow(Math.max(0,Se-10),2),fe(Se*Math.cos(we),Se*Math.sin(we),P.normal(.04,.035),Fe,P.between(.05,.102),0)}for(let xe=0;xe<Me(5e3);xe++){let ge=Math.sqrt(P.between(6.25,256)),Se=P.between(0,N),we=P.pick([[3.65,2.95,1.65],[3.45,2.72,1.15],[3.65,2.12,2.83]],[.45,.29,.26]),Fe=1-He((ge-10.5)/6.5);we=we.map(Re=>Re*Fe),ge+=.1*Math.pow(Math.max(0,ge-10),2),fe(ge*Math.cos(Se),ge*Math.sin(Se),P.between(.03,.12),we,P.between(.094,.21),7)}for(let xe=0;xe<Me(950);xe++){let ge=Math.abs(P.normal(.2,.11)),Se=P.between(0,N);fe(ge*Math.cos(Se),ge*Math.sin(Se),P.normal(.4,.18),P.pick([[2.95,2.06,.95],[3.2,2.5,1.3],[2.5,1.5,.62]]),P.between(.055,.11),7)}fe(0,0,.35,[1.12,.68,.26],1.45,6),fe(0,0,.39,[2.4,1.55,.72],.52,6);for(let xe=0;xe<Me(59e3);xe++){let ge=Bt(P),[Se,we,Fe]=We(ge),Re=qe(ge),Ve=P.between(-1,1),dt=Ve*Re,kt=-.9*ee/(Z-$)*Math.pow(Math.max(1-ge,1e-4),-.1);Se+=dt*kt+P.normal(0,.04*Math.sqrt(1-ge)+.002),Fe+=dt+P.normal(0,.021*Math.sqrt(1-ge)+.001);let At=P.pick([[2.65,2.3,2.48],[2.4,1.88,2.17],[2.15,1.27,1.69],[2.8,2.58,2.69]],[.32,.3,.18,.2]),Vt=(.18+.82*Math.pow(Math.max(0,1-Ve*Ve),.7))*(.4+.6*He(ge/.12));At=xt(At.map(nt=>nt*Vt),ge),fe(Se*Math.cos(we),Se*Math.sin(we),Fe,At,P.between(.055,.108),1)}for(let xe=0;xe<Me(21e3);xe++){let ge=Bt(P),[Se,we,Fe]=We(ge),Re=qe(ge),Ve=[-.75,-.28,.33,.78][P.int(4)]+P.normal(0,.11);Se-=Ve*Re*.38,Se+=P.normal(0,.022*Math.sqrt(1-ge)+.001),Fe+=Ve*Re+P.normal(0,.017*Math.sqrt(1-ge)+.001);let dt=xt(P.pick([[3.05,2.86,2.96],[2.8,2.46,2.69],[3.2,2.8,2.96]]).map(kt=>kt*(.4+.6*He(ge/.12))),ge);fe(Se*Math.cos(we),Se*Math.sin(we),Fe,dt,P.between(.048,.092),2)}for(let xe=0;xe<Me(24e3);xe++){let ge=Bt(P,0,.94),[Se,we,Fe]=We(ge),Re=Math.pow(P.rand(),.6),Ve=(.28+.42*(1-ge))*Re;Se+=Ve*.2+P.normal(0,.12*Math.sqrt(1-ge)),we+=P.normal(0,.023),Fe-=Ve+P.normal(0,.1*Math.sqrt(1-ge));let dt=P.pick([[1.65,.76,1.29],[1.8,.98,1.44],[1.25,.77,1.4]]).map(kt=>kt*P.between(.24,.68));fe(Se*Math.cos(we),Se*Math.sin(we),Fe,dt,P.between(.042,.095),8)}for(let xe=0;xe<Me(2100);xe++){let ge=Bt(P,.81,1),[Se,we,Fe]=We(ge,Math.PI),Re=qe(ge);Fe+=P.between(-.5,.5)*Re,Se+=P.normal(0,.014*Math.sqrt(1-ge));let Ve=P.pick([[3.35,2.73,1.25],[3.55,2.86,1.42]]).map(dt=>dt*.72*He((ge-.81)/.075));fe(Se*Math.cos(we),Se*Math.sin(we),Fe,Ve,P.between(.048,.087),2)}for(let xe=0;xe<Me(31e3);xe++){let ge=Math.pow(P.rand(),1.25)*.96,[Se,,we]=We(ge),Fe=P.between(0,N),Re=Se*Math.sqrt(P.between(.035,1)),Ve=P.pick([[1.6,.85,1.38],[1.9,1.04,1.55],[1.12,.78,1.32]]).map(dt=>dt*P.between(.24,.7));fe(Re*Math.cos(Fe),Re*Math.sin(Fe),we,Ve,P.between(.04,.096),3)}for(let xe=0;xe<Me(650);xe++){let ge=Math.pow(P.rand(),1.45)*.93,[Se,,we]=We(ge),Fe=P.between(0,N),Re=Se*Math.sqrt(P.between(.04,.96)),Ve=P.pick([[3.1,2.72,2.97],[3.45,3.14,3.27],[3.2,2.13,2.77],[3.2,2.63,1.6]],[.33,.31,.28,.08]),dt=P.rand()<.055?P.between(.34,.44):P.between(.16,.33);fe(Re*Math.cos(Fe),Re*Math.sin(Fe),we,Ve,dt,11,P.between(.15,.8))}for(let xe=0;xe<Me(150);xe++){let ge=Math.pow(P.rand(),1.25)*.92,[Se,,we]=We(ge);Se*=P.between(.45,1.03);let Fe=P.between(0,N);fe(Se*Math.cos(Fe),Se*Math.sin(Fe),we,P.pick([[3.7,3.2,3.5],[3.9,2.92,1.6],[3.8,2.3,3]]),P.between(.33,.6),10,P.between(.2,1.3))}for(let xe=0;xe<Me(130);xe++){let ge=P.between(3.5,15),Se=P.between(0,N);fe(ge*Math.cos(Se),ge*Math.sin(Se),P.between(.05,.18),P.pick([[3.2,2.61,1.48],[3.5,2.78,1.4],[3.5,1.92,2.8]],[.45,.3,.25]),P.between(.24,.48),10,P.between(.2,1.2))}fe(0,0,9.93,[1,1,1],1.62,9);for(let xe=0;xe<Me(12500);xe++)fe(P.between(-45,45),P.between(-45,45),P.between(-7,33),P.pick([[1.9,1.52,.85],[2.3,1.97,1.28],[2.2,1.25,1.85]],[.43,.32,.25]).map(ge=>ge*P.between(.4,1.2)),P.between(.09,.216),4);for(let xe=0;xe<Me(2600);xe++)fe(P.between(-18,18),P.between(-18,18),P.between(-4,27),P.pick([[2.65,2.2,1.3],[2.95,2.66,1.95],[2.8,1.75,2.4]],[.42,.32,.26]).map(ge=>ge*P.between(.62,1.28)),P.between(.1125,.275),5,P.between(.45,1.15));for(let xe=0;xe<Me(65);xe++)fe(P.between(-16,16),P.between(-10,12),P.between(-3,20),P.pick([[.5,.4,.19],[.44,.34,.2],[.47,.23,.37]],[.42,.32,.26]),P.between(.5,1.12),12,P.between(.35,.85));for(let xe=0;xe<Me(11e3);xe++){let ge=Math.sqrt(K.between(14.44,272.25)),Se=K.between(0,N),we=K.pick([[3.4,2.65,1.45],[3.55,3,1.85],[3.4,1.8,2.7]],[.44,.3,.26]).map(Fe=>Fe*K.between(.65,1.1)*(1-He((ge-10.5)/6.5)));ge+=.1*Math.pow(Math.max(0,ge-10),2),fe(ge*Math.cos(Se),ge*Math.sin(Se),K.between(.025,.1),we,K.between(.105,.22),13)}for(let xe=0;xe<Me(15e3);xe++){let ge=Math.sqrt(K.between(10.240000000000002,275.56000000000006)),Se=K.between(0,N),we=K.pick([[1.85,1.46,.78],[2,1.64,1],[1.95,1.08,1.62]],[.44,.3,.26]).map(Fe=>Fe*K.between(.2,.58)*(1-He((ge-10.5)/6.5)));ge+=.1*Math.pow(Math.max(0,ge-10),2),fe(ge*Math.cos(Se),ge*Math.sin(Se),K.normal(.025,.04),we,K.between(.055,.11),0)}for(let xe=0;xe<Me(5e3);xe++)fe(K.between(-45,45),K.between(-45,45),K.between(-7,33),K.pick([[2.2,1.8,1.14],[2.6,2.3,1.62],[2.4,1.5,2.1]],[.43,.32,.25]).map(ge=>ge*K.between(.45,1.2)),K.between(.09,.216),4);for(let xe=0;xe<Me(1040);xe++)fe(K.between(-18,18),K.between(-18,18),K.between(-4,27),K.pick([[2.8,2.35,1.45],[3.05,2.75,2.05],[2.95,1.9,2.55]],[.42,.32,.26]).map(ge=>ge*K.between(.62,1.28)),K.between(.1125,.275),5,K.between(.45,1.15));for(let xe=0;xe<Me(5e3);xe++){let ge=Math.sqrt(K.between(49,484)),Se=K.between(0,N),we=-Math.log(Math.max(1e-7,K.rand()))+.08,Fe=(1-He((ge-10)/13))*Math.exp(-we*.13),Re=K.pick([[2.8,2.2,1.28],[2.85,2.45,1.65],[2.65,1.5,2.2]],[.45,.3,.25]).map(Ve=>Ve*Fe*K.between(.3,.72));fe(ge*Math.cos(Se),ge*Math.sin(Se),we,Re,K.between(.085,.205),14,K.between(.2,.65))}return new Float32Array(de)}function li(){let q=1e3,P=[],K=[];for(let de=0;de<2;de++){let fe=P.length/8;for(let Me=0;Me<q;Me++){let Ie=Me/(q-1),[be,Ee,Ye]=We(Ie,.018*de*(1-Ie)),xe=qe(Ie)*(de===0?1:.65),ge=-.9*ee/(Z-$)*Math.pow(Math.max(1-Ie,1e-4),-.1),Se=xt(de===0?[1.05,.55,.79]:[.65,.47,.66],Ie);for(let we=-1;we<=1;we+=2){let Fe=be+we*xe*ge;P.push(Fe*Math.cos(Ee),Fe*Math.sin(Ee),Ye+we*xe,...Se,we,Ie)}}for(let Me=0;Me<q-1;Me++){let Ie=fe+Me*2;K.push(Ie,Ie+1,Ie+2,Ie+2,Ie+1,Ie+3)}}return{v:new Float32Array(P),i:new Uint16Array(K)}}function Y(q,P){let K=c.createShader(q);if(c.shaderSource(K,P.trimStart()),c.compileShader(K),!c.getShaderParameter(K,c.COMPILE_STATUS))throw new Error(c.getShaderInfoLog(K));return K}function yt(q,P){let K=c.createProgram(),de=Y(c.VERTEX_SHADER,q),fe=Y(c.FRAGMENT_SHADER,P);if(c.attachShader(K,de),c.attachShader(K,fe),c.linkProgram(K),c.deleteShader(de),c.deleteShader(fe),!c.getProgramParameter(K,c.LINK_STATUS))throw new Error(c.getProgramInfoLog(K));return K}function Ft(q,P){return c.getUniformLocation(q,P)}function et(q,P,K){c.uniform1f(Ft(q,P),K)}function yi(q,P,K){c.uniform1i(Ft(q,P),K)}function Br(q,P,K,de){c.uniform2f(Ft(q,P),K,de)}function hi(q,P,K,de,fe){let Me=c.createVertexArray();c.bindVertexArray(Me),c.bindBuffer(c.ARRAY_BUFFER,P);let Ie=0;for(let[be,Ee]of de){let Ye=c.getAttribLocation(q,be);Ye!==-1&&(c.enableVertexAttribArray(Ye),c.vertexAttribPointer(Ye,Ee,c.FLOAT,!1,K*4,Ie*4)),Ie+=Ee}return fe&&c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,fe),c.bindVertexArray(null),Me}function gi(q,P,K){let de=c.createTexture();c.bindTexture(c.TEXTURE_2D,de),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texImage2D(c.TEXTURE_2D,0,K?c.RGBA16F:c.RGBA8,q,P,0,c.RGBA,K?c.HALF_FLOAT:c.UNSIGNED_BYTE,null);let fe=c.createFramebuffer();if(c.bindFramebuffer(c.FRAMEBUFFER,fe),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,de,0),c.checkFramebufferStatus(c.FRAMEBUFFER)!==c.FRAMEBUFFER_COMPLETE)throw c.deleteFramebuffer(fe),c.deleteTexture(de),new Error("GPU framebuffer not supported");return{tex:de,fbo:fe,w:q,h:P}}function ui(q){q&&(c.deleteFramebuffer(q.fbo),c.deleteTexture(q.tex))}function Oi(q,P){ui(T),ui(D),ui(B);let K=!!c.getExtension("EXT_color_buffer_float");try{T=gi(q,P,K)}catch{T=gi(q,P,!1),K=!1}G=!1,D=B=null;try{D=gi(Math.max(1,q>>1),Math.max(1,P>>1),K),B=gi(Math.max(1,q>>1),Math.max(1,P>>1),K),G=!0}catch(de){ui(D),ui(B),D=B=null,console.warn("Bloom disabled:",de.message)}}function Ai(q){c.bindFramebuffer(c.FRAMEBUFFER,q?q.fbo:null),c.viewport(0,0,q?q.w:X,q?q.h:Q)}function ci(q,P){c.activeTexture(c.TEXTURE0+P),c.bindTexture(c.TEXTURE_2D,q.tex)}function Xt(q){c.useProgram(q),c.bindVertexArray(M),c.drawArrays(c.TRIANGLE_STRIP,0,4)}function ut(q,P){let K=new Float32Array(16);for(let de=0;de<4;de++)for(let fe=0;fe<4;fe++)for(let Me=0;Me<4;Me++)K[de*4+fe]+=q[de*4+Me]*P[Me*4+fe];return K}function Ci(q){ce=Pe()/(i.sceneZoom/100),ie=i.sceneTilt/100;let P=Math.cos(ie),K=Math.sin(ie),de=Math.cos(j),fe=Math.sin(j),Me=ye()?5.55:4.2,Ie=[ce*P*de,ce*P*fe,Me+ce*K],be=[-P*de,-P*fe,-K],Ee=Math.hypot(be[1],be[0]),Ye=[be[1]/Ee,-be[0]/Ee,0],xe=[Ye[1]*be[2]-Ye[2]*be[1],Ye[2]*be[0]-Ye[0]*be[2],Ye[0]*be[1]-Ye[1]*be[0]],ge=(At,Vt)=>At[0]*Vt[0]+At[1]*Vt[1]+At[2]*Vt[2],Se=[...Ye,-ge(Ye,Ie),...xe,-ge(xe,Ie),...be.map(At=>-At),ge(be,Ie),0,0,0,1],we=1/Math.tan(47*Math.PI/360),Fe=.1,Re=180,Ve=[we/q,0,0,0,0,we,0,0,0,0,(Re+Fe)/(Fe-Re),2*Fe*Re/(Fe-Re),0,0,-1,0],dt=ut(Ve,Se),kt=new Float32Array(16);for(let At=0;At<4;At++)for(let Vt=0;Vt<4;Vt++)kt[Vt*4+At]=dt[At*4+Vt];return kt}function jt(){if(c=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),!c)throw new Error("\u6B64\u6D4F\u89C8\u5668\u6216\u8BBE\u5907\u4E0D\u652F\u6301 WebGL 2\u3002\u8BF7\u5C1D\u8BD5\u66F4\u65B0\u6D4F\u89C8\u5668\u6216\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002");x=yt(f("PARTICLE_VS").textContent,f("PARTICLE_FS").textContent),m=yt(f("RIBBON_VS").textContent,f("RIBBON_FS").textContent),_=yt(f("QUAD_VS").textContent,f("EXTRACT_FS").textContent),v=yt(f("QUAD_VS").textContent,f("BLUR_FS").textContent),g=yt(f("QUAD_VS").textContent,f("COMPOSITE_FS").textContent),H=c.createBuffer(),c.bindBuffer(c.ARRAY_BUFFER,H),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),c.STATIC_DRAW),M=hi(g,H,2,[["in_position",2]]);for(let P of[_,v,g])if(c.getAttribLocation(P,"in_position")!==c.getAttribLocation(g,"in_position"))throw new Error("Fullscreen shader attribute layout mismatch");w=c.createBuffer(),L=c.createBuffer(),b=c.createBuffer();let q=li();c.bindBuffer(c.ARRAY_BUFFER,L),c.bufferData(c.ARRAY_BUFFER,q.v,c.STATIC_DRAW),c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,b),c.bufferData(c.ELEMENT_ARRAY_BUFFER,q.i,c.STATIC_DRAW),F=q.i.length,S=hi(m,L,8,[["in_pos",3],["in_color",3],["in_edge",1],["in_progress",1]],b),y=hi(x,w,10,[["in_pos",3],["in_color",3],["in_size",1],["in_phase",1],["in_kind",1],["in_speed",1]]),c.disable(c.DEPTH_TEST),c.useProgram(_),yi(_,"u_scene",0),et(_,"u_threshold",.57),c.useProgram(v),yi(v,"u_tex",0),c.useProgram(g),yi(g,"u_scene",0),yi(g,"u_bloom",1),Ri(),Mi()}function Ri(){let q=1*(W==="low"?ue?.34:.47:W==="high"?ue?.8:1.3:ue?.57:.9);a=q;let P=performance.now();p.textContent="\u751F\u6210\u7C92\u5B50\u4E2D\u2026",r=Dt(q);let K=ve(r);E=K.length/10,c.bindBuffer(c.ARRAY_BUFFER,w),c.bufferData(c.ARRAY_BUFFER,r.byteLength,c.DYNAMIC_DRAW),c.bufferSubData(c.ARRAY_BUFFER,0,K),c.useProgram(x),et(x,"u_density_normalizer",1/q),p.textContent=`${E.toLocaleString()} \u7C92\u5B50 \xB7 ${Math.round(performance.now()-P)} ms`}function zi(q,P){q=Math.max(1,Math.round(q)),P=Math.max(1,Math.round(P)),!(q===X&&P===Q)&&(e.width=q,e.height=P,X=q,Q=P,Oi(q,P))}function Mi(){let q=e.getBoundingClientRect(),P=Math.min(Math.max(devicePixelRatio||1,2),2.5),K=3840,de=Math.min(1,K/Math.max(q.width*P,q.height*P));zi(q.width*P*de,q.height*P*de)}let Qt=0,Ut,ii="",ir=0,rr=0,A=0,J=[];function re(q){return[1,3,5].map(P=>parseInt(q.slice(P,P+2),16)/255)}function oe(q,P){let K=Me=>[1,3,5].map(Ie=>parseInt(Me.slice(Ie,Ie+2),16)),de=K(q),fe=K(P);return de.map((Me,Ie)=>Math.pow(Me/Math.max(1,fe[Ie]),1.7))}function ae(){return oe(i.topperColor,"#ffe7a5")}function ve(q){let P=new Float32Array(q.length+((Ut==null?void 0:Ut.length)||0)),K=oe(i.bodyColor,"#f5e8f3"),de=oe(i.light,"#e8b6d3"),fe=oe(i.ribbonColor,"#eeb9d5"),Me=re(i.galaxyColor),Ie=re(i.particleColor);Qt=0,rr=0,A=0,J=[];let be=0;for(let Ee=0;Ee<q.length;Ee+=10){let Ye=Math.round(q[Ee+8]),xe=[4,5,12,14].includes(Ye),ge=[0,6,7,13].includes(Ye)||Ye===10&&q[Ee+2]<.5,Se=Math.sin(q[Ee+7]*172.31)*.5+.5;if([1,2,3,8,10,11].includes(Ye)&&q[Ee+2]>.5||Ye===9&&(i.treeModel==="ribbon"||i.topper!=="heart")||xe&&Se>i.snow/100||ge&&(!i.galaxyVisible||Se>i.galaxyDensity/100))continue;let we=be;P.set(q.subarray(Ee,Ee+10),we),be+=10;let Fe=Ye;if([1,2,3,8,10,11].includes(Fe)&&P[we+2]>.5){Qt++;let Re=Fe===2?fe:Fe===10||Fe===11?de:K;for(let Ve=0;Ve<3;Ve++)P[we+3+Ve]*=Re[Ve]*i.brightness/100;P[we+6]*=i.pointSize/72}if(Fe===2)for(let Re=0;Re<3;Re++)P[we+3+Re]*=i.ribbon?i.ribbonGlow/75:0;if(Fe===9&&(P[we+6]*=i.topperSize/95),ge){if(i.groundMode==="motes"){let Re=oe(i.galaxyColor,"#dce8ef");for(let Ve=0;Ve<3;Ve++)P[we+3+Ve]*=Re[Ve]}else{P[we+8]=18;let Re=.48+Se*.72;for(let Ve=0;Ve<3;Ve++)P[we+3+Ve]=Me[Ve]*Re}A++}if(xe&&i.particleMode==="motes"){P[we+6]*=i.particleSize/100;let Re=oe(i.particleColor,"#eef4f8");for(let Ve=0;Ve<3;Ve++)P[we+3+Ve]*=Re[Ve]*i.particleOpacity/85;rr++}if(xe&&i.particleMode!=="motes"){let Re=Fe===5?16:Fe===12?17:15,Ve=(Re===15?.55+Se*.5:Re===16?1.15+Se*.85:.7+Se*.45)*i.particleOpacity/100;P[we+8]=Re,P[we+6]*=i.particleSize/100,P[we+9]=Re===15?.45+Se*.55:Re===16?1+P[we+9]*.8:1.6+P[we+9]*.7;for(let dt=0;dt<3;dt++)P[we+3+dt]=Ie[dt]*Ve;rr++,J.length<8&&J.push({x:P[we],y:P[we+1],z:P[we+2],phase:P[we+7],speed:P[we+9],size:P[we+6],kind:Re})}}if(i.treeModel==="ribbon"&&Ut)for(let Ee=0;Ee<Ut.length;Ee+=10){let Ye=be;P.set(Ut.subarray(Ee,Ee+10),Ye),be+=10;let xe=Math.round(P[Ye+8]);if(xe===9){P[Ye+6]*=i.topperSize/95;continue}Qt++;let ge=xe===2?fe:xe===10||xe===11?de:K;for(let Se=0;Se<3;Se++)P[Ye+3+Se]*=ge[Se]*i.brightness/100;if(P[Ye+6]*=i.pointSize/72,xe===2)for(let Se=0;Se<3;Se++)P[Ye+3+Se]*=i.ribbon?i.ribbonGlow/75:0}return P.subarray(0,be)}let Ce=qe;qe=q=>Ce(q)*i.ribbonWidth/70*(i.shape==="spiral"?.68:1);let Ue=We;We=(q,P=0)=>{let K=Ue(q,P);return i.shape==="fir"&&(K[0]*=.91+.09*Math.cos(q*N*te)**2),K};function ke(q){i={...q},s==null||s.update(i);let P=JSON.stringify([i.shape,i.ornaments,i.ribbonLoops,i.ribbonWidth]);if(i.treeModel==="ribbon"&&P!==ii){ii=P,te=i.ribbonLoops,at();let K=Dt(a*(.45+i.ornaments/80)),de=[];for(let Me=0;Me<K.length;Me+=10){let Ie=Math.round(K[Me+8]);if(Ie===9||[1,2,3,8,10,11].includes(Ie)&&K[Me+2]>.5)for(let be=0;be<10;be++)de.push(K[Me+be])}Ut=new Float32Array(de);let fe=li();c.bindBuffer(c.ARRAY_BUFFER,L),c.bufferData(c.ARRAY_BUFFER,fe.v,c.STATIC_DRAW)}if(r){let K=ve(r);E=K.length/10,c.bindBuffer(c.ARRAY_BUFFER,w),K.byteLength>ir&&(ir=Math.max(r.byteLength,K.byteLength),c.bufferData(c.ARRAY_BUFFER,ir,c.DYNAMIC_DRAW)),c.bufferSubData(c.ARRAY_BUFFER,0,K)}}function Ze(){return J.map(q=>{let P=((q.z-l*q.speed+47)%40+40)%40-7,K=((q.x+Math.sin(l*.39+q.phase)*.4+u*(.65+q.phase%1*.55)+45)%90+90)%90-45,de=5+(q.y-5)*i.particleDepth/100,fe=j+Math.PI/2,Me=Be(K*Math.cos(fe)-de*Math.sin(fe),K*Math.sin(fe)+de*Math.cos(fe),P);return{...q,worldZ:P,screenX:Me.x,screenY:Me.y,screenScale:Me.scale}})}function Be(q,P,K){let de=n||Ci(X/Q),fe=de[3]*q+de[7]*P+de[11]*K+de[15];return{x:(1+(de[0]*q+de[4]*P+de[8]*K+de[12])/fe)*X/2,y:(1-(de[1]*q+de[5]*P+de[9]*K+de[13])/fe)*Q/2,scale:Q*.5/Math.tan(47*Math.PI/360)/fe}}function Je(){s==null||s.dispose(),ui(T),ui(D),ui(B);for(let q of[w,L,b,H])c.deleteBuffer(q);for(let q of[x,m,_,v,g])c.deleteProgram(q);for(let q of[y,S,M])c.deleteVertexArray(q)}function je(q,P={}){var Me,Ie,be,Ee;le=q,l=(Me=P.particleTime)!=null?Me:q,h=(Ie=P.galaxyTime)!=null?Ie:q,u=(be=P.windOffset)!=null?be:0,o=(Ee=P.stage)!=null?Ee:12,j=-Math.PI/2+(P.angle||0)+(i.rotate?q*.065:0),P.width?zi(P.width,P.height):Mi();let K=Q/Math.max(1,e.clientHeight||Q);k=.44*i.glow/65,I=.9;let de=Ci(X/Q);for(let Ye=0;Ye<16;Ye+=4)de[Ye]+=.03*de[Ye+3];n=de;let fe=Q*.5/Math.tan(47*Math.PI/360);c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE),Ai(T),c.clearColor(0,0,0,1),c.clear(c.COLOR_BUFFER_BIT),c.useProgram(x),c.uniformMatrix4fv(Ft(x,"u_mvp"),!1,de),et(x,"u_time",le),et(x,"u_pixel_scale",fe),et(x,"u_particle_time",l),et(x,"u_galaxy_time",h),et(x,"u_wind_offset",u),et(x,"u_snow_view_angle",j+Math.PI/2),et(x,"u_particle_depth",i.particleDepth/100),et(x,"u_stage",o),et(x,"u_tree_scale",i.treeScale/100),et(x,"u_sample_scale",K),et(x,"u_topper",i.topper==="none"?0:i.topper==="heart"?2:1),et(x,"u_topglow",i.topperGlow/65),c.uniform3fv(Ft(x,"u_top_tint"),ae()),c.bindVertexArray(y),c.drawArrays(c.POINTS,0,E),i.treeModel==="ribbon"?(c.useProgram(m),c.uniformMatrix4fv(Ft(m,"u_mvp"),!1,de),et(m,"u_time",le),et(m,"u_stage",o),et(m,"u_tree_scale",i.treeScale/100),et(m,"u_ribbon_gain",i.ribbon?i.ribbonGlow/75:0),c.uniform3fv(Ft(m,"u_ribbon_tint"),oe(i.ribbonColor,"#eeb9d5")),c.bindVertexArray(S),c.drawElements(c.TRIANGLES,F,c.UNSIGNED_SHORT,0)):s.draw({mvp:de,pixelScale:fe,pixelDensity:K,time:le,stage:o,style:i,yaw:j}),c.disable(c.BLEND),G&&(Ai(D),c.clearColor(0,0,0,1),c.clear(c.COLOR_BUFFER_BIT),ci(T,0),Xt(_),Ai(B),ci(D,0),c.useProgram(v),Br(v,"u_step",2*K/D.w,0),Xt(v),Ai(D),ci(B,0),c.useProgram(v),Br(v,"u_step",0,2*K/D.h),Xt(v)),Ai(null),c.clearColor(0,0,0,1),c.clear(c.COLOR_BUFFER_BIT),ci(T,0),ci(G?D:T,1),c.useProgram(g),et(g,"u_bloom_strength",G?k:0),et(g,"u_exposure",I),et(g,"u_aspect",X/Q),c.uniform3fv(Ft(g,"u_background"),re(i.sceneBackground)),c.uniform3fv(Ft(g,"u_haze_tint"),oe(i.sceneHazeColor,"#6c3a21")),et(g,"u_haze_strength",i.sceneHaze/100),Xt(g)}return te=4.85,at(),jt(),ir=r.byteLength,s=Bd(c),ke(i),{render:je,resize:Mi,update:ke,project:Be,dimensions:()=>({width:X,height:Q}),view:()=>({yaw:j,pitch:ie,distance:ce,targetZ:ye()?5.55:4.2,mvp:n?Array.from(n):null}),stats:()=>({renderer:"WebGL2",implementation:"Pink-Gold-Christmas-Tree",treeSource:i.treeModel==="spruce"?"\u5723\u8BDE\u6811\u4EE3\u7801.html":"Pink-Gold-Christmas-Tree",treeModel:i.treeModel,treeScale:i.treeScale,bodyPalette:s.stats().bodyPalette,treeBounds:[Be(0,0,.88),Be(0,0,.88+8.62*i.treeScale/100)],pointCount:E+(i.treeModel==="spruce"?s.stats().bodyPoints:0),bodyPoints:i.treeModel==="spruce"?s.stats().bodyPoints:Qt,snowCount:rr,groundSnowCount:A,snowSamples:Ze(),particleTime:l,galaxyTime:h,windOffset:u,quality:W,clock:le,hdr:T&&G,bloom:G,renderSize:{width:X,height:Q},bloomSize:D?{width:D.w,height:D.h}:null,distance:ce,pitch:ie,camera:{yaw:j,pitch:ie,distance:ce,targetZ:ye()?5.55:4.2,mvp:n?Array.from(n):null}}),dispose:Je}}var Hd=class{constructor(e,t,i,r){Object.assign(this,{canvas:e,readState:t,onProgress:i,onPhoto:r,elapsed:0,clock:0,particleClock:0,galaxyClock:0,windOffset:0,pointerWind:0,angle:0,started:!1,active:!0,dirty:!0,last:0,frames:0,images:[],hits:[]}),this.paused=matchMedia("(prefers-reduced-motion: reduce)").matches,this.engine=Tl(e,t()),this.overlay=document.createElement("canvas"),this.overlay.setAttribute("aria-hidden","true"),Object.assign(this.overlay.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none"}),e.parentElement.append(this.overlay),this.ctx=this.overlay.getContext("2d"),this.treeDecor=kd((a,n,s)=>this.engine.project(a,n,s),()=>this.engine.dimensions(),()=>this.engine.view(),t),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e.parentElement),e.addEventListener("pointerdown",a=>{this.started&&(this.drag={x:a.clientX,y:a.clientY,angle:this.angle,moved:!1},e.setPointerCapture(a.pointerId))}),e.addEventListener("pointermove",a=>{let n=performance.now();if(!this.drag&&this.pointer){let l=(a.clientX-this.pointer.x)/Math.max(.016,(n-this.pointer.t)/1e3);this.pointerWind=WinterCore.clamp(this.pointerWind+l*8e-4,-2,2,0)}if(this.pointer={x:a.clientX,t:n},!this.drag)return;let s=a.clientX-this.drag.x,o=a.clientY-this.drag.y;Math.hypot(s,o)>5&&(this.drag.moved=!0),this.angle=this.drag.angle-s*.006,this.dirty=!0}),e.addEventListener("pointerleave",()=>this.pointer=null),e.addEventListener("pointerup",a=>{let n=this.drag;if(this.drag=null,!n||n.moved)return;let s=e.getBoundingClientRect(),o=this.overlay.width/s.width,l=this.overlay.height/s.height,h=(a.clientX-s.left)*o,u=(a.clientY-s.top)*l,p=this.hits.find(d=>Math.abs(d.x-h)<d.w*.6&&Math.abs(d.y-u)<d.h*.6);p&&this.onPhoto(p.index)}),e.addEventListener("pointercancel",()=>this.drag=null),e.addEventListener("keydown",a=>{["ArrowLeft","ArrowRight"].includes(a.key)&&(a.preventDefault(),this.angle+=a.key==="ArrowLeft"?-.15:.15,this.dirty=!0),a.key==="Enter"&&this.images.length&&this.onPhoto(0)}),e.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.contextLost=!0}),e.addEventListener("webglcontextrestored",()=>{this.engine=Tl(e,this.readState()),this.contextLost=!1,this.dirty=!0}),this.update(),this.resize(),requestAnimationFrame(a=>this.frame(a))}ease(e){return e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)}update(){let e=this.readState(),t=JSON.stringify(WinterCore.treeStyle(e));t!==this.styleKey&&(this.styleKey=t,this.engine.update(e)),this.points={length:this.engine.stats().bodyPoints},this.dirty=!0}resize(){!this.canvas.clientWidth||!this.canvas.clientHeight||(this.engine.resize(),this.resizeOverlay(),this.dirty=!0)}resizeOverlay(){let{width:e,height:t}=this.engine.dimensions();(this.overlay.width!==e||this.overlay.height!==t)&&(this.overlay.width=e,this.overlay.height=t)}setImages(e){this.images=e,this.dirty=!0}start(e=!1){this.started=!0,this.elapsed=e?12:0,this.clock=this.particleClock=this.galaxyClock=this.windOffset=this.pointerWind=0,this.angle=0,this.dirty=!0,this.onProgress(this.elapsed)}prepareIntro(){this.start(!1),this.started=!1,this.active=!0,this.resize(),this.render()}introPoint(e){let t=this.readState().treeScale/100,i=3.72*(1-e)**.9,r=e*Math.PI*2*2.3+.35;return this.engine.project(Math.cos(r)*i*t,Math.sin(r)*i*t,.88+8.62*e*t)}getIntroGuide(e=0){let t=this.introPoint(e),i=this.introPoint(Math.min(1,e+1e-4)),r=this.canvas.getBoundingClientRect(),a=this.engine.dimensions(),n=r.width/a.width,s=r.height/a.height,o=(i.x-t.x)*n,l=(i.y-t.y)*s,h=Math.hypot(o,l)||1;return{point:{x:r.left+t.x*n,y:r.top+t.y*s},tangent:{x:o/h,y:l/h}}}getIntroTip(){return this.getIntroGuide(this.ease((this.elapsed-.5)/2.5)).point}seek(e,t){if(this.started=!0,this.elapsed=Math.max(0,Math.min(12,e)),Number.isFinite(t)){let i=this.readState();this.clock=t,this.particleClock=t*i.particleSpeed/100,this.galaxyClock=t*i.galaxySpeed/100,this.windOffset=t*i.particleWind/100,this.pointerWind=0}this.dirty=!0,this.onProgress(this.elapsed)}drawOverlay(){this.resizeOverlay();let e=this.ctx,t=this.overlay.width,i=this.overlay.height,r=this.readState();if(e.clearRect(0,0,t,i),this.hits=[],this.started&&this.elapsed>=.5&&this.elapsed<4){let h=this.ease((this.elapsed-.5)/2.5),u=1-this.ease((this.elapsed-3.1)/.8);e.strokeStyle=r.ribbonColor,e.lineWidth=Math.max(.7,i*.001),e.globalAlpha=u,e.beginPath();for(let d=0;d<=Math.floor(h*350);d++){let f=this.introPoint(d/350);d?e.lineTo(f.x,f.y):e.moveTo(f.x,f.y)}let p=this.introPoint(h);e.lineTo(p.x,p.y),e.stroke(),e.fillStyle="#fff2dc",e.shadowColor=r.ribbonColor,e.shadowBlur=i*.025,e.beginPath(),e.arc(p.x,p.y,Math.max(1,i*.002),0,Math.PI*2),e.fill(),e.shadowBlur=0,e.globalAlpha=1}if(this.treeDecor(e,this.clock,this.elapsed),this.elapsed<7.6)return;let a=this.ease((this.elapsed-7.6)/1.1),n=this.clock*.065,s=Math.cos(n),o=Math.sin(n),l=WinterCore.photoPositions(this.images.length);this.images.forEach((h,u)=>{if(!h)return;let p=r.treeScale/100,d=l[u],f=d.x*2.7*p,c=d.z*2.7*p,x=.88+(d.y*2.4-.88)*p,m=this.engine.project(f*s+c*o,-f*o+c*s,x),_=m.scale*.85*p,v=_*1.2;e.save(),e.globalAlpha=a,e.translate(m.x,m.y),e.rotate(Math.sin(u+1)*.07),e.fillStyle="#eeebe5",e.fillRect(-_/2,-v/2,_,v);let g=Math.min(h.naturalWidth,h.naturalHeight);e.drawImage(h,(h.naturalWidth-g)/2,(h.naturalHeight-g)/2,g,g,-_*.44,-v*.44,_*.88,_*.88),e.restore(),this.hits.push({x:m.x,y:m.y,w:_,h:v,index:u})})}render(e={}){this.engine.render(this.clock,{stage:this.started?this.elapsed:0,angle:this.angle,particleTime:this.particleClock,galaxyTime:this.galaxyClock,windOffset:this.windOffset,...e}),this.drawOverlay(),this.frames++}draw(e,t,i,{elapsed:r=this.elapsed,clock:a=this.clock}={}){let n={elapsed:this.elapsed,clock:this.clock};try{this.elapsed=r,this.clock=a,this.render({width:t,height:i}),e.drawImage(this.canvas,0,0,t,i),e.drawImage(this.overlay,0,0,t,i)}finally{Object.assign(this,n),this.resize(),this.render()}}getStats(){return{...this.engine.stats(),frames:this.frames,contextLost:!!this.contextLost}}frame(e){let t=Math.min((e-(this.last||e))/1e3,.08);if(this.last=e,!document.hidden&&this.active&&!this.contextLost){if(this.started&&!this.paused){let i=this.readState();this.clock+=t,this.particleClock+=t*i.particleSpeed/100,this.galaxyClock+=t*i.galaxySpeed/100,this.windOffset+=t*(i.particleWind/100+this.pointerWind*.6),this.pointerWind*=Math.exp(-t*3),this.elapsed<12&&(this.elapsed=Math.min(12,this.elapsed+t*i.speed/100),this.onProgress(this.elapsed)),this.dirty=!0}this.dirty&&(!this.drawTime||e-this.drawTime>15)&&(this.render(),this.drawTime=e,this.dirty=!1)}requestAnimationFrame(i=>this.frame(i))}},Gd=0,Al=1,Wd=2,Cl=1,Us=2,Vi=3,Vr=0,ai=1,Hi=2,Mr=0,La=1,Da=2,Rl=3,Pl=4,Xd=5,Ua=100,jd=101,Yd=102,qd=103,Zd=104,Jd=200,Kd=201,Qd=202,$d=203,ep=204,tp=205,ip=206,rp=207,ap=208,np=209,sp=210,op=211,lp=212,hp=213,up=214,Ns=0,Is=1,Fs=2,_n=3,Os=4,zs=5,Bs=6,ks=7,cp=0,dp=1,pp=2,nr=0,fp=1,mp=2,gp=3,vp=4,_p=5,xp=6,Vs=7,Ll=300,Hr=301,Gr=302,Hs=303,Gs=304,xn=306,Gi=1e3,Na=1001,Ws=1002,bi=1003,yp=1004,yn=1005,Wi=1006,Xs=1007,Wr=1008,sr=1009,Dl=1010,Ul=1011,Ia=1012,js=1013,br=1014,Xi=1015,Fa=1016,Ys=1017,qs=1018,Oa=1020,Nl=35902,Mp=1021,bp=1022,Pi=1023,Sp=1024,wp=1025,za=1026,Xr=1027,Il=1028,Zs=1029,Ep=1030,Fl=1031,Ol=1033,Js=33776,Ks=33777,Qs=33778,$s=33779,zl=35840,Bl=35841,kl=35842,Vl=35843,Hl=36196,Gl=37492,Wl=37496,Xl=37808,jl=37809,Yl=37810,ql=37811,Zl=37812,Jl=37813,Kl=37814,Ql=37815,$l=37816,eh=37817,th=37818,ih=37819,rh=37820,ah=37821,eo=36492,nh=36494,sh=36495,Tp=36283,oh=36284,lh=36285,hh=36286,Mn=2300,to=2301,io=2302,uh=2400,ch=2401,dh=2402,ph=3201,Ap=0,Cp=1,Sr="",Et="srgb",jr="srgb-linear",bn="linear",vt="srgb",Yr=7680,Rp=512,Pp=513,Lp=514,fh=515,Dp=516,Up=517,Np=518,Ip=519,ro=35044,mh=35048,gh="300 es",qr=2e3,Sn=2001,Zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vh=1234567,Jr=Math.PI/180,Ba=180/Math.PI;function Li(){let e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0,r=4294967295*Math.random()|0;return(qt[255&e]+qt[e>>8&255]+qt[e>>16&255]+qt[e>>24&255]+"-"+qt[255&t]+qt[t>>8&255]+"-"+qt[t>>16&15|64]+qt[t>>24&255]+"-"+qt[63&i|128]+qt[i>>8&255]+"-"+qt[i>>16&255]+qt[i>>24&255]+qt[255&r]+qt[r>>8&255]+qt[r>>16&255]+qt[r>>24&255]).toLowerCase()}function rt(e,t,i){return Math.max(t,Math.min(i,e))}function ao(e,t){return(e%t+t)%t}function ka(e,t,i){return(1-i)*e+i*t}function Si(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function gt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw new Error("Invalid component type.")}}var Rt={DEG2RAD:Jr,RAD2DEG:Ba,generateUUID:Li,clamp:rt,euclideanModulo:ao,mapLinear:function(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)},inverseLerp:function(e,t,i){return e!==t?(i-e)/(t-e):0},lerp:ka,damp:function(e,t,i,r){return ka(e,t,1-Math.exp(-i*r))},pingpong:function(e,t=1){return t-Math.abs(ao(e,2*t)-t)},smoothstep:function(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t))*e*(3-2*e)},smootherstep:function(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t))*e*e*(e*(6*e-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(vh=e);let t=vh+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Jr},radToDeg:function(e){return e*Ba},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))},floorPowerOfTwo:function(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))},setQuaternionFromProperEuler:function(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),u=s((t+r)/2),p=n((t-r)/2),d=s((t-r)/2),f=n((r-t)/2),c=s((r-t)/2);switch(a){case"XYX":e.set(o*u,l*p,l*d,o*h);break;case"YZY":e.set(l*d,o*u,l*p,o*h);break;case"ZXZ":e.set(l*p,l*d,o*u,o*h);break;case"XZX":e.set(o*u,l*c,l*f,o*h);break;case"YXY":e.set(l*f,o*u,l*c,o*h);break;case"ZYZ":e.set(l*c,l*f,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}},normalize:gt,denormalize:Si},me=class Qc{constructor(t=0,i=0){Qc.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=rt(this.x,t.x,i.x),this.y=rt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=rt(this.x,t,i),this.y=rt(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class $c{constructor(t,i,r,a,n,s,o,l,h){$c.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=i,u[4]=n,u[5]=l,u[6]=r,u[7]=s,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],u=r[4],p=r[7],d=r[2],f=r[5],c=r[8],x=a[0],m=a[3],_=a[6],v=a[1],g=a[4],y=a[7],S=a[2],M=a[5],w=a[8];return n[0]=s*x+o*v+l*S,n[3]=s*m+o*g+l*M,n[6]=s*_+o*y+l*w,n[1]=h*x+u*v+p*S,n[4]=h*m+u*g+p*M,n[7]=h*_+u*y+p*w,n[2]=d*x+f*v+c*S,n[5]=d*m+f*g+c*M,n[8]=d*_+f*y+c*w,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return i*s*u-i*o*h-r*n*u+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],p=u*s-o*h,d=o*l-u*n,f=h*n-s*l,c=i*p+r*d+a*f;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/c;return t[0]=p*x,t[1]=(a*h-u*r)*x,t[2]=(o*r-a*s)*x,t[3]=d*x,t[4]=(u*i-a*l)*x,t[5]=(a*n-o*i)*x,t[6]=f*x,t[7]=(r*l-h*i)*x,t[8]=(s*i-r*n)*x,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(no.makeScale(t,i)),this}rotate(t){return this.premultiply(no.makeRotation(-t)),this}translate(t,i){return this.premultiply(no.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},no=new st;function _h(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Fp(){let e=wn("canvas");return e.style.display="block",e}var xh={};function Kr(e){e in xh||(xh[e]=!0,console.warn(e))}function Op(e,t,i){return new Promise((function(r,a){setTimeout((function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}),i)}))}function zp(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bp(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=1-t[14])}var yh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let e={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(a,n,s){return this.enabled!==!1&&n!==s&&n&&s&&(this.spaces[n].transfer===vt&&(a.r=ji(a.r),a.g=ji(a.g),a.b=ji(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===vt&&(a.r=Qr(a.r),a.g=Qr(a.g),a.b=Qr(a.b))),a},fromWorkingColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},toWorkingColorSpace:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?bn:this.spaces[a].transfer},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[jr]:{primaries:t,whitePoint:r,transfer:bn,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),e}var ct=kp();function ji(e){return e<.04045?.0773993808*e:Math.pow(.9478672986*e+.0521327014,2.4)}function Qr(e){return e<.0031308?12.92*e:1.055*Math.pow(e,.41666)-.055}var $r,Vp=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$r===void 0&&($r=wn("canvas")),$r.width=e.width,$r.height=e.height;let i=$r.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=$r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=255*ji(a[n]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ji(t[i]/255)):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hp=0,bh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(so(r[n].image)):a.push(so(r[n]))}else a=so(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function so(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Vp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gp=0,pi=class Ts extends Zr{constructor(t=Ts.DEFAULT_IMAGE,i=Ts.DEFAULT_MAPPING,r=1001,a=1001,n=1006,s=1008,o=1023,l=1009,h=Ts.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Li(),this.name="",this.source=new bh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case Na:t.x=t.x<0?0:1;break;case Ws:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case Na:t.y=t.y<0?0:1;break;case Ws:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null,pi.DEFAULT_MAPPING=Ll,pi.DEFAULT_ANISOTROPY=1;var mt=class ed{constructor(t=0,i=0,r=0,a=1){ed.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],u=s[1],p=s[5],d=s[9],f=s[2],c=s[6],x=s[10];if(Math.abs(l-u)<.01&&Math.abs(h-f)<.01&&Math.abs(d-c)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+f)<.1&&Math.abs(d+c)<.1&&Math.abs(o+p+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let _=(o+1)/2,v=(p+1)/2,g=(x+1)/2,y=(l+u)/4,S=(h+f)/4,M=(d+c)/4;return _>v&&_>g?_<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(_),a=y/r,n=S/r):v>g?v<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(v),r=y/a,n=M/a):g<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(g),r=S/n,a=M/n),this.set(r,a,n,i),this}let m=Math.sqrt((c-d)*(c-d)+(h-f)*(h-f)+(u-l)*(u-l));return Math.abs(m)<.001&&(m=1),this.x=(c-d)/m,this.y=(h-f)/m,this.z=(u-l)/m,this.w=Math.acos((o+p+x-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=rt(this.x,t.x,i.x),this.y=rt(this.y,t.y,i.y),this.z=rt(this.z,t.z,i.z),this.w=rt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=rt(this.x,t,i),this.y=rt(this.y,t,i),this.z=rt(this.z,t,i),this.w=rt(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wp=class extends Zr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new pi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new bh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class extends Wp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sh=class extends pi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xp=class extends pi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],p=a[n+0],d=a[n+1],f=a[n+2],c=a[n+3];if(s===0)return e[t+0]=o,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(s===1)return e[t+0]=p,e[t+1]=d,e[t+2]=f,void(e[t+3]=c);if(u!==c||o!==p||l!==d||h!==f){let x=1-s,m=o*p+l*d+h*f+u*c,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let y=Math.sqrt(v),S=Math.atan2(y,m*_);x=Math.sin(x*S)/y,s=Math.sin(s*S)/y}let g=s*_;if(o=o*x+p*g,l=l*x+d*g,h=h*x+f*g,u=u*x+c*g,x===1-s){let y=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=y,l*=y,h*=y,u*=y}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],u=a[n],p=a[n+1],d=a[n+2],f=a[n+3];return e[t]=s*f+h*u+o*d-l*p,e[t+1]=o*f+h*p+l*u-s*d,e[t+2]=l*f+h*d+s*p-o*u,e[t+3]=h*f-s*u-o*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),u=s(a/2),p=o(i/2),d=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=p*h*u+l*d*f,this._y=l*d*u-p*h*f,this._z=l*h*f+p*d*u,this._w=l*h*u-p*d*f;break;case"YXZ":this._x=p*h*u+l*d*f,this._y=l*d*u-p*h*f,this._z=l*h*f-p*d*u,this._w=l*h*u+p*d*f;break;case"ZXY":this._x=p*h*u-l*d*f,this._y=l*d*u+p*h*f,this._z=l*h*f+p*d*u,this._w=l*h*u-p*d*f;break;case"ZYX":this._x=p*h*u-l*d*f,this._y=l*d*u+p*h*f,this._z=l*h*f-p*d*u,this._w=l*h*u+p*d*f;break;case"YZX":this._x=p*h*u+l*d*f,this._y=l*d*u+p*h*f,this._z=l*h*f-p*d*u,this._w=l*h*u-p*d*f;break;case"XZY":this._x=p*h*u-l*d*f,this._y=l*d*u-p*h*f,this._z=l*h*f+p*d*u,this._w=l*h*u+p*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10],p=i+s+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>u){let d=2*Math.sqrt(1+i-s-u);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>u){let d=2*Math.sqrt(1+s-i-u);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=n*u+this._w*p,this._x=i*u+this._x*p,this._y=r*u+this._y*p,this._z=a*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class td{constructor(t=0,i=0,r=0){td.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(wh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(wh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),u=2*(o*i-n*a),p=2*(n*r-s*i);return this.x=i+l*h+s*p-o*u,this.y=r+l*u+o*h-n*p,this.z=a+l*p+n*u-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=rt(this.x,t.x,i.x),this.y=rt(this.y,t.y,i.y),this.z=rt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=rt(this.x,t,i),this.y=rt(this.y,t,i),this.z=rt(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return oo.copy(this).projectOnVector(t),this.sub(oo)}reflect(t){return this.sub(oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,4*i)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,3*i)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=2*Math.random()-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oo=new U,wh=new lr,hr=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,wi):wi.fromBufferAttribute(a,n),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),En.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),En.copy(i.boundingBox)),En.applyMatrix4(e.matrixWorld),this.union(En)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Va),Tn.subVectors(this.max,Va),ea.subVectors(e.a,Va),ta.subVectors(e.b,Va),ia.subVectors(e.c,Va),ur.subVectors(ta,ea),cr.subVectors(ia,ta),wr.subVectors(ea,ia);let t=[0,-ur.z,ur.y,0,-cr.z,cr.y,0,-wr.z,wr.y,ur.z,0,-ur.x,cr.z,0,-cr.x,wr.z,0,-wr.x,-ur.y,ur.x,0,-cr.y,cr.x,0,-wr.y,wr.x,0];return!!lo(t,ea,ta,ia,Tn)&&(t=[1,0,0,0,1,0,0,0,1],!!lo(t,ea,ta,ia,Tn)&&(An.crossVectors(ur,cr),t=[An.x,An.y,An.z],lo(t,ea,ta,ia,Tn)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(wi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yi=[new U,new U,new U,new U,new U,new U,new U,new U],wi=new U,En=new hr,ea=new U,ta=new U,ia=new U,ur=new U,cr=new U,wr=new U,Va=new U,Tn=new U,An=new U,Er=new U;function lo(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Er.fromArray(e,n);let o=a.x*Math.abs(Er.x)+a.y*Math.abs(Er.y)+a.z*Math.abs(Er.z),l=t.dot(Er),h=i.dot(Er),u=r.dot(Er);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var jp=new hr,Ha=new U,ho=new U,dr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ha,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(ho)),this.expandByPoint(Ha.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new U,uo=new U,Cn=new U,pr=new U,co=new U,Rn=new U,po=new U,Ga=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){uo.copy(e).add(t).multiplyScalar(.5),Cn.copy(t).sub(e).normalize(),pr.copy(this.origin).sub(uo);let a=.5*e.distanceTo(t),n=-this.direction.dot(Cn),s=pr.dot(this.direction),o=-pr.dot(Cn),l=pr.lengthSq(),h=Math.abs(1-n*n),u,p,d,f;if(h>0)if(u=n*o-s,p=n*s-o,f=a*h,u>=0)if(p>=-f)if(p<=f){let c=1/h;u*=c,p*=c,d=u*(u+n*p+2*s)+p*(n*u+p+2*o)+l}else p=a,u=Math.max(0,-(n*p+s)),d=-u*u+p*(p+2*o)+l;else p=-a,u=Math.max(0,-(n*p+s)),d=-u*u+p*(p+2*o)+l;else p<=-f?(u=Math.max(0,-(-n*a+s)),p=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+p*(p+2*o)+l):p<=f?(u=0,p=Math.min(Math.max(-a,-o),a),d=p*(p+2*o)+l):(u=Math.max(0,-(n*a+s)),p=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+p*(p+2*o)+l);else p=n>0?-a:a,u=Math.max(0,-(n*p+s)),d=-u*u+p*(p+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(uo).addScaledVector(Cn,p),d}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),r=qi.dot(qi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(a=(e.min.y-p.y)*h,n=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,n=(e.min.y-p.y)*h),i>n||a>r?null:((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),u>=0?(s=(e.min.z-p.z)*u,o=(e.max.z-p.z)*u):(s=(e.max.z-p.z)*u,o=(e.min.z-p.z)*u),i>o||s>r?null:((s>i||i!=i)&&(i=s),(o<r||r!=r)&&(r=o),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,r,a){co.subVectors(t,e),Rn.subVectors(i,e),po.crossVectors(co,Rn);let n,s=this.direction.dot(po);if(s>0){if(r)return null;n=1}else{if(!(s<0))return null;n=-1,s=-s}pr.subVectors(this.origin,e);let o=n*this.direction.dot(Rn.crossVectors(pr,Rn));if(o<0)return null;let l=n*this.direction.dot(co.cross(pr));if(l<0||o+l>s)return null;let h=-n*pr.dot(po);return h<0?null:this.at(h/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class xl{constructor(t,i,r,a,n,s,o,l,h,u,p,d,f,c,x,m){xl.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,u,p,d,f,c,x,m)}set(t,i,r,a,n,s,o,l,h,u,p,d,f,c,x,m){let _=this.elements;return _[0]=t,_[4]=i,_[8]=r,_[12]=a,_[1]=n,_[5]=s,_[9]=o,_[13]=l,_[2]=h,_[6]=u,_[10]=p,_[14]=d,_[3]=f,_[7]=c,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xl().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/ra.setFromMatrixColumn(t,0).length(),n=1/ra.setFromMatrixColumn(t,1).length(),s=1/ra.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),u=Math.cos(n),p=Math.sin(n);if(t.order==="XYZ"){let d=s*u,f=s*p,c=o*u,x=o*p;i[0]=l*u,i[4]=-l*p,i[8]=h,i[1]=f+c*h,i[5]=d-x*h,i[9]=-o*l,i[2]=x-d*h,i[6]=c+f*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*u,f=l*p,c=h*u,x=h*p;i[0]=d+x*o,i[4]=c*o-f,i[8]=s*h,i[1]=s*p,i[5]=s*u,i[9]=-o,i[2]=f*o-c,i[6]=x+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*u,f=l*p,c=h*u,x=h*p;i[0]=d-x*o,i[4]=-s*p,i[8]=c+f*o,i[1]=f+c*o,i[5]=s*u,i[9]=x-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*u,f=s*p,c=o*u,x=o*p;i[0]=l*u,i[4]=c*h-f,i[8]=d*h+x,i[1]=l*p,i[5]=x*h+d,i[9]=f*h-c,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,f=s*h,c=o*l,x=o*h;i[0]=l*u,i[4]=x-d*p,i[8]=c*p+f,i[1]=p,i[5]=s*u,i[9]=-o*u,i[2]=-h*u,i[6]=f*p+c,i[10]=d-x*p}else if(t.order==="XZY"){let d=s*l,f=s*h,c=o*l,x=o*h;i[0]=l*u,i[4]=-p,i[8]=h*u,i[1]=d*p+x,i[5]=s*u,i[9]=f*p-c,i[2]=c*p-f,i[6]=o*u,i[10]=x*p+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,qp)}lookAt(t,i,r){let a=this.elements;return fi.subVectors(t,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),fr.crossVectors(r,fi),fr.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),fr.crossVectors(r,fi)),fr.normalize(),Pn.crossVectors(fi,fr),a[0]=fr.x,a[4]=Pn.x,a[8]=fi.x,a[1]=fr.y,a[5]=Pn.y,a[9]=fi.y,a[2]=fr.z,a[6]=Pn.z,a[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],u=r[1],p=r[5],d=r[9],f=r[13],c=r[2],x=r[6],m=r[10],_=r[14],v=r[3],g=r[7],y=r[11],S=r[15],M=a[0],w=a[4],L=a[8],b=a[12],H=a[1],F=a[5],E=a[9],T=a[13],D=a[2],B=a[6],G=a[10],W=a[14],X=a[3],Q=a[7],j=a[11],ie=a[15];return n[0]=s*M+o*H+l*D+h*X,n[4]=s*w+o*F+l*B+h*Q,n[8]=s*L+o*E+l*G+h*j,n[12]=s*b+o*T+l*W+h*ie,n[1]=u*M+p*H+d*D+f*X,n[5]=u*w+p*F+d*B+f*Q,n[9]=u*L+p*E+d*G+f*j,n[13]=u*b+p*T+d*W+f*ie,n[2]=c*M+x*H+m*D+_*X,n[6]=c*w+x*F+m*B+_*Q,n[10]=c*L+x*E+m*G+_*j,n[14]=c*b+x*T+m*W+_*ie,n[3]=v*M+g*H+y*D+S*X,n[7]=v*w+g*F+y*B+S*Q,n[11]=v*L+g*E+y*G+S*j,n[15]=v*b+g*T+y*W+S*ie,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],u=t[2],p=t[6],d=t[10],f=t[14];return t[3]*(+n*l*p-a*h*p-n*o*d+r*h*d+a*o*f-r*l*f)+t[7]*(+i*l*f-i*h*d+n*s*d-a*s*f+a*h*u-n*l*u)+t[11]*(+i*h*p-i*o*f-n*s*p+r*s*f+n*o*u-r*h*u)+t[15]*(-a*o*u-i*l*p+i*o*d+a*s*p-r*s*d+r*l*u)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],p=t[9],d=t[10],f=t[11],c=t[12],x=t[13],m=t[14],_=t[15],v=p*m*h-x*d*h+x*l*f-o*m*f-p*l*_+o*d*_,g=c*d*h-u*m*h-c*l*f+s*m*f+u*l*_-s*d*_,y=u*x*h-c*p*h+c*o*f-s*x*f-u*o*_+s*p*_,S=c*p*l-u*x*l-c*o*d+s*x*d+u*o*m-s*p*m,M=i*v+r*g+a*y+n*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=v*w,t[1]=(x*d*n-p*m*n-x*a*f+r*m*f+p*a*_-r*d*_)*w,t[2]=(o*m*n-x*l*n+x*a*h-r*m*h-o*a*_+r*l*_)*w,t[3]=(p*l*n-o*d*n-p*a*h+r*d*h+o*a*f-r*l*f)*w,t[4]=g*w,t[5]=(u*m*n-c*d*n+c*a*f-i*m*f-u*a*_+i*d*_)*w,t[6]=(c*l*n-s*m*n-c*a*h+i*m*h+s*a*_-i*l*_)*w,t[7]=(s*d*n-u*l*n+u*a*h-i*d*h-s*a*f+i*l*f)*w,t[8]=y*w,t[9]=(c*p*n-u*x*n-c*r*f+i*x*f+u*r*_-i*p*_)*w,t[10]=(s*x*n-c*o*n+c*r*h-i*x*h-s*r*_+i*o*_)*w,t[11]=(u*o*n-s*p*n-u*r*h+i*p*h+s*r*f-i*o*f)*w,t[12]=S*w,t[13]=(u*x*a-c*p*a+c*r*d-i*x*d-u*r*m+i*p*m)*w,t[14]=(c*o*a-s*x*a-c*r*l+i*x*l+s*r*m-i*o*m)*w,t[15]=(s*p*a-u*o*a+u*r*l-i*p*l-s*r*d+i*o*d)*w,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,u=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,u*o+r,u*l-a*s,0,h*l-a*o,u*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,u=s+s,p=o+o,d=n*h,f=n*u,c=n*p,x=s*u,m=s*p,_=o*p,v=l*h,g=l*u,y=l*p,S=r.x,M=r.y,w=r.z;return a[0]=(1-(x+_))*S,a[1]=(f+y)*S,a[2]=(c-g)*S,a[3]=0,a[4]=(f-y)*M,a[5]=(1-(d+_))*M,a[6]=(m+v)*M,a[7]=0,a[8]=(c+g)*w,a[9]=(m-v)*w,a[10]=(1-(d+x))*w,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=ra.set(a[0],a[1],a[2]).length(),s=ra.set(a[4],a[5],a[6]).length(),o=ra.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Ei.copy(this);let l=1/n,h=1/s,u=1/o;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,i.setFromRotationMatrix(Ei),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=2e3){let l=this.elements,h=2*n/(i-t),u=2*n/(r-a),p=(i+t)/(i-t),d=(r+a)/(r-a),f,c;if(o===qr)f=-(s+n)/(s-n),c=-2*s*n/(s-n);else{if(o!==Sn)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-n),c=-s*n/(s-n)}return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=c,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=2e3){let l=this.elements,h=1/(i-t),u=1/(r-a),p=1/(s-n),d=(i+t)*h,f=(r+a)*u,c,x;if(o===qr)c=(s+n)*p,x=-2*p;else{if(o!==Sn)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);c=n*p,x=-1*p}return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-c,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},ra=new U,Ei=new ot,Yp=new U(0,0,0),qp=new U(1,1,1),fr=new U,Pn=new U,fi=new U,Eh=new ot,Th=new lr,mr=class id{constructor(t=0,i=0,r=0,a=id.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],u=a[9],p=a[2],d=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Zp=0,Ah=new U,aa=new lr,Zi=new ot,Ln=new U,Wa=new U,Jp=new U,Kp=new lr,Ch=new U(1,0,0),Rh=new U(0,1,0),Ph=new U(0,0,1),Lh={type:"added"},Qp={type:"removed"},na={type:"childadded",child:null},mo={type:"childremoved",child:null},Zt=class As extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=As.DEFAULT_UP.clone();let t=new U,i=new mr,r=new lr,a=new U(1,1,1);i._onChange((function(){r.setFromEuler(i,!1)})),r._onChange((function(){i.setFromQuaternion(r,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ot},normalMatrix:{value:new st}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=As.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=As.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return aa.setFromAxisAngle(t,i),this.quaternion.multiply(aa),this}rotateOnWorldAxis(t,i){return aa.setFromAxisAngle(t,i),this.quaternion.premultiply(aa),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,i){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Ln.copy(t):Ln.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Wa,Ln,this.up):Zi.lookAt(Ln,Wa,this.up),this.quaternion.setFromRotationMatrix(Zi),a&&(Zi.extractRotation(a.matrixWorld),aa.setFromRotationMatrix(Zi),this.quaternion.premultiply(aa.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),na.child=t,this.dispatchEvent(na),na.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Qp),mo.child=t,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),na.child=t,this.dispatchEvent(na),na.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let p=l[h];n(t.shapes,p)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),u=s(t.images),p=s(t.shapes),d=s(t.skeletons),f=s(t.animations),c=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),u.length>0&&(r.images=u),p.length>0&&(r.shapes=p),d.length>0&&(r.skeletons=d),f.length>0&&(r.animations=f),c.length>0&&(r.nodes=c)}return r.object=a,r;function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};Zt.DEFAULT_UP=new U(0,1,0),Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new U,Ji=new U,go=new U,Ki=new U,sa=new U,oa=new U,Dh=new U,vo=new U,_o=new U,xo=new U,yo=new mt,Mo=new mt,bo=new mt,Tr=class Ea{constructor(t=new U,i=new U,r=new U){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ti.subVectors(t,i),a.cross(Ti);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ti.subVectors(a,i),Ji.subVectors(r,i),go.subVectors(t,i);let s=Ti.dot(Ti),o=Ti.dot(Ji),l=Ti.dot(go),h=Ji.dot(Ji),u=Ji.dot(go),p=s*h-o*o;if(p===0)return n.set(0,0,0),null;let d=1/p,f=(h*l-o*u)*d,c=(s*u-o*l)*d;return n.set(1-f-c,c,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Ki)!==null&&Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ki.x),l.addScaledVector(s,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return yo.setScalar(0),Mo.setScalar(0),bo.setScalar(0),yo.fromBufferAttribute(t,i),Mo.fromBufferAttribute(t,r),bo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(yo,n.x),s.addScaledVector(Mo,n.y),s.addScaledVector(bo,n.z),s}static isFrontFacing(t,i,r,a){return Ti.subVectors(r,i),Ji.subVectors(t,i),Ti.cross(Ji).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),.5*Ti.cross(Ji).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ea.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ea.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Ea.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Ea.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ea.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;sa.subVectors(a,r),oa.subVectors(n,r),vo.subVectors(t,r);let l=sa.dot(vo),h=oa.dot(vo);if(l<=0&&h<=0)return i.copy(r);_o.subVectors(t,a);let u=sa.dot(_o),p=oa.dot(_o);if(u>=0&&p<=u)return i.copy(a);let d=l*p-u*h;if(d<=0&&l>=0&&u<=0)return s=l/(l-u),i.copy(r).addScaledVector(sa,s);xo.subVectors(t,n);let f=sa.dot(xo),c=oa.dot(xo);if(c>=0&&f<=c)return i.copy(n);let x=f*h-l*c;if(x<=0&&h>=0&&c<=0)return o=h/(h-c),i.copy(r).addScaledVector(oa,o);let m=u*c-f*p;if(m<=0&&p-u>=0&&f-c>=0)return Dh.subVectors(n,a),o=(p-u)/(p-u+(f-c)),i.copy(a).addScaledVector(Dh,o);let _=1/(m+x+d);return s=x*_,o=d*_,i.copy(r).addScaledVector(sa,s).addScaledVector(oa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Dn={h:0,s:0,l:0};function So(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<.16666666666666666?e+6*(t-e)*i:i<.5?t:i<.6666666666666666?e+6*(t-e)*(.6666666666666666-i):e}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=ao(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=So(n,a,e+1/3),this.g=So(n,a,e),this.b=So(n,a,e-1/3)}return ct.toWorkingColorSpace(this,r),this}setStyle(e,t=Et){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let i=Uh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return ct.fromWorkingColorSpace(Jt.copy(this),e),65536*Math.round(rt(255*Jt.r,0,255))+256*Math.round(rt(255*Jt.g,0,255))+Math.round(rt(255*Jt.b,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Jt.copy(this),t);let i=Jt.r,r=Jt.g,a=Jt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let u=n-s;switch(l=h<=.5?u/(n+s):u/(2-n-s),n){case i:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-i)/u+2;break;case a:o=(i-r)/u+4}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Et){ct.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,r=Jt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(Dn);let i=ka(gr.h,Dn.h,t),r=ka(gr.s,Dn.s,t),a=ka(gr.l,Dn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Xe;Xe.NAMES=Uh;var $p=0,Ar=class extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qi=class extends Ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},v1=ef();function ef(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[256|l]=32768,a[l]=24,a[256|l]=24):h<-14?(r[l]=1024>>-h-14,r[256|l]=1024>>-h-14|32768,a[l]=-h-1,a[256|l]=-h-1):h<=15?(r[l]=h+15<<10,r[256|l]=h+15<<10|32768,a[l]=13,a[256|l]=13):h<128?(r[l]=31744,r[256|l]=64512,a[l]=24,a[256|l]=24):(r[l]=31744,r[256|l]=64512,a[l]=13,a[256|l]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;!(8388608&h);)h<<=1,u-=8388608;h&=-8388609,u+=947912704,n[l]=h|u}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}var Pt=new U,Un=new me,Ot=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ro,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix3(e),this.setXY(t,Un.x,Un.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Si(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Si(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Si(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),r=gt(r,this.array),a=gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ro&&(e.usage=this.usage),e}},Nh=class extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ih=class extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}},tt=class extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},tf=0,vi=new ot,wo=new Zt,la=new U,mi=new hr,Xa=new hr,zt=new U,bt=class rd extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_h(t)?Ih:Nh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new st().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,i,r){return vi.makeTranslation(t,i,r),this.applyMatrix4(vi),this}scale(t,i,r){return vi.makeScale(t,i,r),this.applyMatrix4(vi),this}lookAt(t){return wo.lookAt(t),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(la).negate(),this.translate(la.x,la.y,la.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new tt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];mi.setFromBufferAttribute(n),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new U,1/0);if(t){let r=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Xa.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(mi.min,Xa.min),mi.expandByPoint(zt),zt.addVectors(mi.max,Xa.max),mi.expandByPoint(zt)):(mi.expandByPoint(Xa.min),mi.expandByPoint(Xa.max))}mi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)zt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(zt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)zt.fromBufferAttribute(o,h),l&&(la.fromBufferAttribute(t,h),zt.add(la)),a=Math.max(a,r.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<r.count;L++)o[L]=new U,l[L]=new U;let h=new U,u=new U,p=new U,d=new me,f=new me,c=new me,x=new U,m=new U;function _(L,b,H){h.fromBufferAttribute(r,L),u.fromBufferAttribute(r,b),p.fromBufferAttribute(r,H),d.fromBufferAttribute(n,L),f.fromBufferAttribute(n,b),c.fromBufferAttribute(n,H),u.sub(h),p.sub(h),f.sub(d),c.sub(d);let F=1/(f.x*c.y-c.x*f.y);isFinite(F)&&(x.copy(u).multiplyScalar(c.y).addScaledVector(p,-f.y).multiplyScalar(F),m.copy(p).multiplyScalar(f.x).addScaledVector(u,-c.x).multiplyScalar(F),o[L].add(x),o[b].add(x),o[H].add(x),l[L].add(m),l[b].add(m),l[H].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,b=v.length;L<b;++L){let H=v[L],F=H.start;for(let E=F,T=F+H.count;E<T;E+=3)_(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let g=new U,y=new U,S=new U,M=new U;function w(L){S.fromBufferAttribute(a,L),M.copy(S);let b=o[L];g.copy(b),g.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(M,b);let H=y.dot(l[L])<0?-1:1;s.setXYZW(L,g.x,g.y,g.z,H)}for(let L=0,b=v.length;L<b;++L){let H=v[L],F=H.start;for(let E=F,T=F+H.count;E<T;E+=3)w(t.getX(E+0)),w(t.getX(E+1)),w(t.getX(E+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ot(new Float32Array(3*i.count),3),this.setAttribute("normal",r);else for(let d=0,f=r.count;d<f;d++)r.setXYZ(d,0,0,0);let a=new U,n=new U,s=new U,o=new U,l=new U,h=new U,u=new U,p=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let c=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,c),n.fromBufferAttribute(i,x),s.fromBufferAttribute(i,m),u.subVectors(s,n),p.subVectors(a,n),u.cross(p),o.fromBufferAttribute(r,c),l.fromBufferAttribute(r,x),h.fromBufferAttribute(r,m),o.add(u),l.add(u),h.add(u),r.setXYZ(c,o.x,o.y,o.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=i.count;d<f;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),u.subVectors(s,n),p.subVectors(a,n),u.cross(p),r.setXYZ(d+0,u.x,u.y,u.z),r.setXYZ(d+1,u.x,u.y,u.z),r.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)zt.fromBufferAttribute(t,i),zt.normalize(),t.setXYZ(i,zt.x,zt.y,zt.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,p=o.normalized,d=new h.constructor(l.length*u),f=0,c=0;for(let x=0,m=l.length;x<m;x++){f=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*u;for(let _=0;_<u;_++)d[c++]=h[f++]}return new Ot(d,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new rd,r=this.index.array,a=this.attributes;for(let o in a){let l=t(a[o],r);i.setAttribute(o,l)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let u=0,p=h.length;u<p;u++){let d=t(h[u],r);l.push(d)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let p=0,d=h.length;p<d;p++){let f=h[p];u.push(f.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(i))}let n=t.morphAttributes;for(let h in n){let u=[],p=n[h];for(let d=0,f=p.length;d<f;d++)u.push(p[d].clone(i));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,u=s.length;h<u;h++){let p=s[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fh=new ot,Cr=new Ga,Nn=new dr,Oh=new U,In=new U,Fn=new U,On=new U,Eo=new U,zn=new U,zh=new U,Bn=new U,ht=class extends Zt{constructor(e=new bt,t=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){zn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],u=a[o];h!==0&&(Eo.fromBufferAttribute(u,e),n?zn.addScaledVector(Eo,h):zn.addScaledVector(Eo.sub(t),h))}t.add(zn)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Nn.copy(i.boundingSphere),Nn.applyMatrix4(a),Cr.copy(e.ray).recast(e.near),Nn.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Nn,Oh)===null||Cr.origin.distanceToSquared(Oh)>(e.far-e.near)**2))return;Fh.copy(a).invert(),Cr.copy(e.ray).applyMatrix4(Fh),i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Cr)}}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,p=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,c=p.length;f<c;f++){let x=p[f],m=n[x.materialIndex];for(let _=Math.max(x.start,d.start),v=Math.min(s.count,Math.min(x.start+x.count,d.start+d.count));_<v;_+=3)r=kn(this,m,e,i,l,h,u,s.getX(_),s.getX(_+1),s.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=x.materialIndex,t.push(r))}else for(let f=Math.max(0,d.start),c=Math.min(s.count,d.start+d.count);f<c;f+=3)r=kn(this,n,e,i,l,h,u,s.getX(f),s.getX(f+1),s.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(o!==void 0)if(Array.isArray(n))for(let f=0,c=p.length;f<c;f++){let x=p[f],m=n[x.materialIndex];for(let _=Math.max(x.start,d.start),v=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));_<v;_+=3)r=kn(this,m,e,i,l,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=x.materialIndex,t.push(r))}else for(let f=Math.max(0,d.start),c=Math.min(o.count,d.start+d.count);f<c;f+=3)r=kn(this,n,e,i,l,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function kn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,In),e.getVertexPosition(l,Fn),e.getVertexPosition(h,On);let u=(function(p,d,f,c,x,m,_,v){let g;if(g=d.side===1?c.intersectTriangle(_,m,x,!0,v):c.intersectTriangle(x,m,_,d.side===0,v),g===null)return null;Bn.copy(v),Bn.applyMatrix4(p.matrixWorld);let y=f.ray.origin.distanceTo(Bn);return y<f.near||y>f.far?null:{distance:y,point:Bn.clone(),object:p}})(e,t,i,r,In,Fn,On,zh);if(u){let p=new U;Tr.getBarycoord(zh,In,Fn,On,p),a&&(u.uv=Tr.getInterpolatedAttribute(a,o,l,h,p,new me)),n&&(u.uv1=Tr.getInterpolatedAttribute(n,o,l,h,p,new me)),s&&(u.normal=Tr.getInterpolatedAttribute(s,o,l,h,p,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new U,materialIndex:0};Tr.getNormal(In,Fn,On,d.normal),u.face=d,u.barycoord=p}return u}var Di=class ad extends bt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],p=[],d=0,f=0;function c(x,m,_,v,g,y,S,M,w,L,b){let H=y/w,F=S/L,E=y/2,T=S/2,D=M/2,B=w+1,G=L+1,W=0,X=0,Q=new U;for(let j=0;j<G;j++){let ie=j*F-T;for(let ce=0;ce<B;ce++){let le=ce*H-E;Q[x]=le*v,Q[m]=ie*g,Q[_]=D,h.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[_]=M>0?1:-1,u.push(Q.x,Q.y,Q.z),p.push(ce/w),p.push(1-j/L),W+=1}}for(let j=0;j<L;j++)for(let ie=0;ie<w;ie++){let ce=d+ie+B*j,le=d+ie+B*(j+1),_e=d+(ie+1)+B*(j+1),se=d+(ie+1)+B*j;l.push(ce,le,se),l.push(le,_e,se),X+=6}o.addGroup(f,X,b),f+=X,d+=W}c("z","y","x",-1,-1,r,i,t,s,n,0),c("z","y","x",1,-1,r,i,-t,s,n,1),c("x","z","y",1,1,t,r,i,a,s,2),c("x","z","y",1,-1,t,r,-i,a,s,3),c("x","y","z",1,-1,t,i,r,a,n,4),c("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ad(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ha(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function $t(e){let t={};for(let i=0;i<e.length;i++){let r=ha(e[i]);for(let a in r)t[a]=r[a]}return t}function Bh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ct.workingColorSpace}var rf={clone:ha,merge:$t},vr=class extends Ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},To=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=qr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_r=new U,kh=new me,Vh=new me,ni=class extends To{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ba*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Jr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ba*Math.atan(Math.tan(.5*Jr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Vh),t.subVectors(Vh,kh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Jr*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ua=-90,af=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ni(ua,1,e,t);r.layers=this.layers,this.add(r);let a=new ni(ua,1,e,t);a.layers=this.layers,this.add(a);let n=new ni(ua,1,e,t);n.layers=this.layers,this.add(n);let s=new ni(ua,1,e,t);s.layers=this.layers,this.add(s);let o=new ni(ua,1,e,t);o.layers=this.layers,this.add(o);let l=new ni(ua,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===qr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==Sn)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let c=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=c,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Hh=class extends pi{constructor(e,t,i,r,a,n,s,o,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Hr,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nf=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hh(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Di(5,5,5),a=new vr({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let n=new ht(r,a),s=t.minFilter;return t.minFilter===Wr&&(t.minFilter=Wi),new af(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Ao=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},sf=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ro,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ei=new U,Gh=class nd{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)ei.fromBufferAttribute(this,i),ei.applyMatrix4(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ei.fromBufferAttribute(this,i),ei.applyNormalMatrix(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ei.fromBufferAttribute(this,i),ei.transformDirection(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Si(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=gt(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Si(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Si(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Si(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Si(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=gt(i,this.array),r=gt(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=gt(i,this.array),r=gt(r,this.array),a=gt(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=gt(i,this.array),r=gt(r,this.array),a=gt(a,this.array),n=gt(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new Ot(new this.array.constructor(i),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new nd(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wh=class extends Ar{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ca,ja=new U,da=new U,pa=new U,fa=new me,Ya=new me,Xh=new ot,Vn=new U,qa=new U,Hn=new U,jh=new me,Co=new me,Yh=new me,of=class extends Zt{constructor(e=new Wh){if(super(),this.isSprite=!0,this.type="Sprite",ca===void 0){ca=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sf(t,5);ca.setIndex([0,1,2,0,2,3]),ca.setAttribute("position",new Gh(i,3,0,!1)),ca.setAttribute("uv",new Gh(i,2,3,!1))}this.geometry=ca,this.material=e,this.center=new me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),da.setFromMatrixScale(this.matrixWorld),Xh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&da.multiplyScalar(-pa.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;Gn(Vn.set(-.5,-.5,0),pa,n,da,r,a),Gn(qa.set(.5,-.5,0),pa,n,da,r,a),Gn(Hn.set(.5,.5,0),pa,n,da,r,a),jh.set(0,0),Co.set(1,0),Yh.set(1,1);let s=e.ray.intersectTriangle(Vn,qa,Hn,!1,ja);if(s===null&&(Gn(qa.set(-.5,.5,0),pa,n,da,r,a),Co.set(0,1),s=e.ray.intersectTriangle(Vn,Hn,qa,!1,ja),s===null))return;let o=e.ray.origin.distanceTo(ja);o<e.near||o>e.far||t.push({distance:o,point:ja.clone(),uv:Tr.getInterpolation(ja,Vn,qa,Hn,jh,Co,Yh,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Gn(e,t,i,r,a,n){fa.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Ya.x=n*fa.x-a*fa.y,Ya.y=a*fa.x+n*fa.y):Ya.copy(fa),e.copy(t),e.x+=Ya.x,e.y+=Ya.y,e.applyMatrix4(Xh)}var _1=new U,x1=new U,y1=new U,M1=new mt,b1=new mt,S1=new U,w1=new ot,E1=new U,T1=new dr,A1=new ot,C1=new Ga,R1=new ot,P1=new ot,L1=new ot,D1=new ot,U1=new hr,N1=new ot,I1=new ht,F1=new dr,Ro=new U,lf=new U,hf=new st,$i=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ro.subVectors(i,t).cross(lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ro),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hf.getNormalMatrix(e),r=this.coplanarPoint(Ro).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rr=new dr,Wn=new U,Xn=class{constructor(e=new $i,t=new $i,i=new $i,r=new $i,a=new $i,n=new $i){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],n=r[1],s=r[2],o=r[3],l=r[4],h=r[5],u=r[6],p=r[7],d=r[8],f=r[9],c=r[10],x=r[11],m=r[12],_=r[13],v=r[14],g=r[15];if(i[0].setComponents(o-a,p-l,x-d,g-m).normalize(),i[1].setComponents(o+a,p+l,x+d,g+m).normalize(),i[2].setComponents(o+n,p+h,x+f,g+_).normalize(),i[3].setComponents(o-n,p-h,x-f,g-_).normalize(),i[4].setComponents(o-s,p-u,x-c,g-v).normalize(),t===qr)i[5].setComponents(o+s,p+u,x+c,g+v).normalize();else{if(t!==Sn)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(s,u,c,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){return Rr.center.set(0,0,0),Rr.radius=.7071067811865476,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Wn.x=r.normal.x>0?e.max.x:e.min.x,Wn.y=r.normal.y>0?e.max.y:e.min.y,Wn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},O1=new ot,z1=new Xe(1,1,1),B1=new Xn,k1=new hr,V1=new dr,H1=new U,G1=new U,W1=new U,X1=new uf,j1=new ht,Y1=new U,q1=new U,Z1=new ot,J1=new Ga,K1=new dr,Q1=new U,$1=new U,e_=new U,t_=new U,Po=class extends Ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qh=new ot,Lo=new Ga,jn=new dr,Yn=new U,Zh=class extends Zt{constructor(e=new bt,t=new Po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jn.copy(i.boundingSphere),jn.applyMatrix4(r),jn.radius+=a,e.ray.intersectsSphere(jn)===!1)return;qh.copy(r).invert(),Lo.copy(e.ray).applyMatrix4(qh);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null)for(let u=Math.max(0,n.start),p=Math.min(l.count,n.start+n.count);u<p;u++){let d=l.getX(u);Yn.fromBufferAttribute(h,d),Jh(Yn,d,o,r,e,t,this)}else for(let u=Math.max(0,n.start),p=Math.min(h.count,n.start+n.count);u<p;u++)Yn.fromBufferAttribute(h,u),Jh(Yn,u,o,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Jh(e,t,i,r,a,n,s){let o=Lo.distanceSqToPoint(e);if(o<i){let l=new U;Lo.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Ui=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pr=class extends pi{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kh=class extends pi{constructor(e,t,i,r,a,n,s,o,l,h=1026){if(h!==za&&h!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===za&&(i=br),i===void 0&&h===Xr&&(i=1020),super(null,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:bi,this.minFilter=o!==void 0?o:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,n;n=t||e*i[a-1];let s,o=0,l=a-1;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),s=i[r]-n,s<0)o=r+1;else{if(!(s>0)){l=r;break}l=r-1}if(r=l,i[r]===n)return r/(a-1);let h=i[r];return(r+(n-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new me:new U);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,r=[],a=[],n=[],s=new U,o=new ot;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new U)}a[0]=new U,n[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(rt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,f))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(rt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],d*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Do=class extends Ni{constructor(e=0,t=0,i=1,r=1,a=0,n=2*Math.PI,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new me){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=n?0:r),this.aClockwise!==!0||n||(a===r?a=-r:a-=r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=o-this.aX,d=l-this.aY;o=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cf=class extends Do{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Uo(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,u,p){let d=(s-n)/h-(o-n)/(h+u)+(o-s)/u,f=(o-s)/u-(l-s)/(u+p)+(l-o)/p;d*=u,f*=u,a(s,o,d,f)},calc:function(n){let s=n*n;return e+t*n+i*s+r*(s*n)}}}var qn=new U,No=new Uo,Io=new Uo,Fo=new Uo,df=class extends Ni{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s,o,l=Math.floor(n),h=n-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?s=r[(l-1)%a]:(qn.subVectors(r[0],r[1]).add(r[0]),s=qn);let u=r[l%a],p=r[(l+1)%a];if(this.closed||l+2<a?o=r[(l+2)%a]:(qn.subVectors(r[a-1],r[a-2]).add(r[a-1]),o=qn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(s.distanceToSquared(u),d),c=Math.pow(u.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(o),d);c<1e-4&&(c=1),f<1e-4&&(f=c),x<1e-4&&(x=c),No.initNonuniformCatmullRom(s.x,u.x,p.x,o.x,f,c,x),Io.initNonuniformCatmullRom(s.y,u.y,p.y,o.y,f,c,x),Fo.initNonuniformCatmullRom(s.z,u.z,p.z,o.z,f,c,x)}else this.curveType==="catmullrom"&&(No.initCatmullRom(s.x,u.x,p.x,o.x,this.tension),Io.initCatmullRom(s.y,u.y,p.y,o.y,this.tension),Fo.initCatmullRom(s.z,u.z,p.z,o.z,this.tension));return i.set(No.calc(h),Io.calc(h),Fo.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qh(e,t,i,r,a){let n=.5*(r-t),s=.5*(a-i),o=e*e;return(2*i-2*r+n+s)*(e*o)+(-3*i+3*r-2*n-s)*o+n*e+i}function Za(e,t,i,r){return(function(a,n){let s=1-a;return s*s*n})(e,t)+(function(a,n){return 2*(1-a)*a*n})(e,i)+(function(a,n){return a*a*n})(e,r)}function Ja(e,t,i,r,a){return(function(n,s){let o=1-n;return o*o*o*s})(e,t)+(function(n,s){let o=1-n;return 3*o*o*n*s})(e,i)+(function(n,s){return 3*(1-n)*n*n*s})(e,r)+(function(n,s){return n*n*n*s})(e,a)}var $h=class extends Ni{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ja(e,r.x,a.x,n.x,s.x),Ja(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pf=class extends Ni{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ja(e,r.x,a.x,n.x,s.x),Ja(e,r.y,a.y,n.y,s.y),Ja(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eu=class extends Ni{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ff=class extends Ni{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends Ni{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Za(e,r.x,a.x,n.x),Za(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends Ni{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Za(e,r.x,a.x,n.x),Za(e,r.y,a.y,n.y),Za(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],u=r[n>r.length-3?r.length-1:n+2];return i.set(Qh(s,o.x,l.x,h.x,u.x),Qh(s,o.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new me().fromArray(r))}return this}},Zn=Object.freeze({__proto__:null,ArcCurve:cf,CatmullRomCurve3:df,CubicBezierCurve:$h,CubicBezierCurve3:pf,EllipseCurve:Do,LineCurve:eu,LineCurve3:ff,QuadraticBezierCurve:tu,QuadraticBezierCurve3:iu,SplineCurve:ru}),mf=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zn[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?2*e:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Zn[r.type]().fromJSON(r))}return this}},Oo=class extends mf{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new eu(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new tu(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new $h(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ru(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Do(e,t,i,r,a,n,s,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},au=class sd extends bt{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],i=12,r=0,a=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=rt(a,0,2*Math.PI);let n=[],s=[],o=[],l=[],h=[],u=1/i,p=new U,d=new me,f=new U,c=new U,x=new U,m=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,f.x=1*_,f.y=-m,f.z=0*_,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,f.x=1*_,f.y=-m,f.z=0*_,c.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(c)}for(let v=0;v<=i;v++){let g=r+v*u*a,y=Math.sin(g),S=Math.cos(g);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*y,p.y=t[M].y,p.z=t[M].x*S,s.push(p.x,p.y,p.z),d.x=v/i,d.y=M/(t.length-1),o.push(d.x,d.y);let w=l[3*M+0]*y,L=l[3*M+1],b=l[3*M+0]*S;h.push(w,L,b)}}for(let v=0;v<i;v++)for(let g=0;g<t.length-1;g++){let y=g+v*t.length,S=y,M=y+t.length,w=y+t.length+1,L=y+1;n.push(S,M,L),n.push(w,L,M)}this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sd(t.points,t.segments,t.phiStart,t.phiLength)}},gf=class od extends au{constructor(t=1,i=1,r=4,a=8){let n=new Oo;n.absarc(0,-i/2,t,1.5*Math.PI,0),n.absarc(0,i/2,t,0,.5*Math.PI),super(n.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:r,radialSegments:a}}static fromJSON(t){return new od(t.radius,t.length,t.capSegments,t.radialSegments)}},vf=class ld extends bt{constructor(t=1,i=32,r=0,a=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new U,u=new me;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=i;p++,d+=3){let f=r+p/i*a;h.x=t*Math.cos(f),h.y=t*Math.sin(f),s.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(s[d]/t+1)/2,u.y=(s[d+1]/t+1)/2,l.push(u.x,u.y)}for(let p=1;p<=i;p++)n.push(p,p+1,0);this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ld(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nu=class hd extends bt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let u=[],p=[],d=[],f=[],c=0,x=[],m=r/2,_=0;function v(g){let y=c,S=new me,M=new U,w=0,L=g===!0?t:i,b=g===!0?1:-1;for(let F=1;F<=a;F++)p.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),c++;let H=c;for(let F=0;F<=a;F++){let E=F/a*l+o,T=Math.cos(E),D=Math.sin(E);M.x=L*D,M.y=m*b,M.z=L*T,p.push(M.x,M.y,M.z),d.push(0,b,0),S.x=.5*T+.5,S.y=.5*D*b+.5,f.push(S.x,S.y),c++}for(let F=0;F<a;F++){let E=y+F,T=H+F;g===!0?u.push(T,T+1,E):u.push(T+1,T,E),w+=3}h.addGroup(_,w,g===!0?1:2),_+=w}(function(){let g=new U,y=new U,S=0,M=(i-t)/r;for(let w=0;w<=n;w++){let L=[],b=w/n,H=b*(i-t)+t;for(let F=0;F<=a;F++){let E=F/a,T=E*l+o,D=Math.sin(T),B=Math.cos(T);y.x=H*D,y.y=-b*r+m,y.z=H*B,p.push(y.x,y.y,y.z),g.set(D,M,B).normalize(),d.push(g.x,g.y,g.z),f.push(E,1-b),L.push(c++)}x.push(L)}for(let w=0;w<a;w++)for(let L=0;L<n;L++){let b=x[L][w],H=x[L+1][w],F=x[L+1][w+1],E=x[L][w+1];(t>0||L!==0)&&(u.push(b,H,E),S+=3),(i>0||L!==n-1)&&(u.push(H,F,E),S+=3)}h.addGroup(_,S,0),_+=S})(),s===!1&&(t>0&&v(!0),i>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hd(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_f=class ud extends nu{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=2*Math.PI){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new ud(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ka=class cd extends bt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];function o(d,f,c,x){let m=x+1,_=[];for(let v=0;v<=m;v++){_[v]=[];let g=d.clone().lerp(c,v/m),y=f.clone().lerp(c,v/m),S=m-v;for(let M=0;M<=S;M++)_[v][M]=M===0&&v===m?g:g.clone().lerp(y,M/S)}for(let v=0;v<m;v++)for(let g=0;g<2*(m-v)-1;g++){let y=Math.floor(g/2);g%2==0?(l(_[v][y+1]),l(_[v+1][y]),l(_[v][y])):(l(_[v][y+1]),l(_[v+1][y+1]),l(_[v+1][y]))}}function l(d){n.push(d.x,d.y,d.z)}function h(d,f){let c=3*d;f.x=t[c+0],f.y=t[c+1],f.z=t[c+2]}function u(d,f,c,x){x<0&&d.x===1&&(s[f]=d.x-1),c.x===0&&c.z===0&&(s[f]=x/2/Math.PI+.5)}function p(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new U,c=new U,x=new U;for(let m=0;m<i.length;m+=3)h(i[m+0],f),h(i[m+1],c),h(i[m+2],x),o(f,c,x,d)})(a),(function(d){let f=new U;for(let c=0;c<n.length;c+=3)f.x=n[c+0],f.y=n[c+1],f.z=n[c+2],f.normalize().multiplyScalar(d),n[c+0]=f.x,n[c+1]=f.y,n[c+2]=f.z})(r),(function(){let d=new U;for(let c=0;c<n.length;c+=3){d.x=n[c+0],d.y=n[c+1],d.z=n[c+2];let x=p(d)/2/Math.PI+.5,m=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(x,1-m)}var f;(function(){let c=new U,x=new U,m=new U,_=new U,v=new me,g=new me,y=new me;for(let S=0,M=0;S<n.length;S+=9,M+=6){c.set(n[S+0],n[S+1],n[S+2]),x.set(n[S+3],n[S+4],n[S+5]),m.set(n[S+6],n[S+7],n[S+8]),v.set(s[M+0],s[M+1]),g.set(s[M+2],s[M+3]),y.set(s[M+4],s[M+5]),_.copy(c).add(x).add(m).divideScalar(3);let w=p(_);u(v,M+0,c,w),u(g,M+2,x,w),u(y,M+4,m,w)}})(),(function(){for(let c=0;c<s.length;c+=6){let x=s[c+0],m=s[c+2],_=s[c+4],v=Math.max(x,m,_),g=Math.min(x,m,_);v>.9&&g<.1&&(x<.2&&(s[c+0]+=1),m<.2&&(s[c+2]+=1),_<.2&&(s[c+4]+=1))}})()})(),this.setAttribute("position",new tt(n,3)),this.setAttribute("normal",new tt(n.slice(),3)),this.setAttribute("uv",new tt(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cd(t.vertices,t.indices,t.radius,t.details)}},xf=class dd extends Ka{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new dd(t.radius,t.detail)}},Jn=new U,Kn=new U,zo=new U,Qn=new Tr,yf=class extends bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Jr*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),u={},p=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:f,b:c,c:x}=Qn;if(f.fromBufferAttribute(n,o[0]),c.fromBufferAttribute(n,o[1]),x.fromBufferAttribute(n,o[2]),Qn.getNormal(zo),h[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,h[1]=`${Math.round(c.x*i)},${Math.round(c.y*i)},${Math.round(c.z*i)}`,h[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let m=0;m<3;m++){let _=(m+1)%3,v=h[m],g=h[_],y=Qn[l[m]],S=Qn[l[_]],M=`${v}_${g}`,w=`${g}_${v}`;w in u&&u[w]?(zo.dot(u[w].normal)<=r&&(p.push(y.x,y.y,y.z),p.push(S.x,S.y,S.z)),u[w]=null):M in u||(u[M]={index0:o[m],index1:o[_],normal:zo.clone()})}}for(let d in u)if(u[d]){let{index0:f,index1:c}=u[d];Jn.fromBufferAttribute(n,f),Kn.fromBufferAttribute(n,c),p.push(Jn.x,Jn.y,Jn.z),p.push(Kn.x,Kn.y,Kn.z)}this.setAttribute("position",new tt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Bo=class extends Oo{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Oo().fromJSON(r))}return this}},Mf=function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=su(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,u,p,d,f;if(r&&(n=(function(c,x,m,_){let v=[],g,y,S,M,w;for(g=0,y=x.length;g<y;g++)S=x[g]*_,M=g<y-1?x[g+1]*_:c.length,w=su(c,S,M,_,!1),w===w.next&&(w.steiner=!0),v.push(Rf(w));for(v.sort(Tf),g=0;g<v.length;g++)m=Af(v[g],m);return m})(e,t,n,i)),e.length>80*i){o=h=e[0],l=u=e[1];for(let c=i;c<a;c+=i)p=e[c],d=e[c+1],p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d);f=Math.max(h-o,u-l),f=f!==0?32767/f:0}return Qa(n,s,i,o,l,f,0),s};function su(e,t,i,r,a){let n,s;if(a===(function(o,l,h,u){let p=0;for(let d=l,f=h-u;d<h;d+=u)p+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return p})(e,t,i,r)>0)for(n=t;n<i;n+=r)s=hu(n,e[n],e[n+1],s);else for(n=i-r;n>=t;n-=r)s=hu(n,e[n],e[n+1],s);return s&&$n(s,s.next)&&(en(s),s=s.next),s}function Lr(e,t){if(!e)return e;t||(t=e);let i,r=e;do if(i=!1,r.steiner||!$n(r,r.next)&&St(r.prev,r,r.next)!==0)r=r.next;else{if(en(r),r=t=r.prev,r===r.next)break;i=!0}while(i||r!==t);return t}function Qa(e,t,i,r,a,n,s){if(!e)return;!s&&n&&(function(u,p,d,f){let c=u;do c.z===0&&(c.z=ko(c.x,c.y,p,d,f)),c.prevZ=c.prev,c.nextZ=c.next,c=c.next;while(c!==u);c.prevZ.nextZ=null,c.prevZ=null,(function(x){let m,_,v,g,y,S,M,w,L=1;do{for(_=x,x=null,y=null,S=0;_;){for(S++,v=_,M=0,m=0;m<L&&(M++,v=v.nextZ,v);m++);for(w=L;M>0||w>0&&v;)M!==0&&(w===0||!v||_.z<=v.z)?(g=_,_=_.nextZ,M--):(g=v,v=v.nextZ,w--),y?y.nextZ=g:x=g,g.prevZ=y,y=g;_=v}y.nextZ=null,L*=2}while(S>1)})(c)})(e,r,a,n);let o,l,h=e;for(;e.prev!==e.next;)if(o=e.prev,l=e.next,n?Sf(e,r,a,n):bf(e))t.push(o.i/i|0),t.push(e.i/i|0),t.push(l.i/i|0),en(e),e=l.next,h=l.next;else if((e=l)===h){s?s===1?Qa(e=wf(Lr(e),t,i),t,i,r,a,n,2):s===2&&Ef(e,t,i,r,a,n):Qa(Lr(e),t,i,r,a,n,1);break}}function bf(e){let t=e.prev,i=e,r=e.next;if(St(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,u=a<n?a<s?a:s:n<s?n:s,p=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,f=o>l?o>h?o:h:l>h?l:h,c=r.next;for(;c!==t;){if(c.x>=u&&c.x<=d&&c.y>=p&&c.y<=f&&ma(a,o,n,l,s,h,c.x,c.y)&&St(c.prev,c,c.next)>=0)return!1;c=c.next}return!0}function Sf(e,t,i,r){let a=e.prev,n=e,s=e.next;if(St(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,u=a.y,p=n.y,d=s.y,f=o<l?o<h?o:h:l<h?l:h,c=u<p?u<d?u:d:p<d?p:d,x=o>l?o>h?o:h:l>h?l:h,m=u>p?u>d?u:d:p>d?p:d,_=ko(f,c,t,i,r),v=ko(x,m,t,i,r),g=e.prevZ,y=e.nextZ;for(;g&&g.z>=_&&y&&y.z<=v;){if(g.x>=f&&g.x<=x&&g.y>=c&&g.y<=m&&g!==a&&g!==s&&ma(o,u,l,p,h,d,g.x,g.y)&&St(g.prev,g,g.next)>=0||(g=g.prevZ,y.x>=f&&y.x<=x&&y.y>=c&&y.y<=m&&y!==a&&y!==s&&ma(o,u,l,p,h,d,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;g&&g.z>=_;){if(g.x>=f&&g.x<=x&&g.y>=c&&g.y<=m&&g!==a&&g!==s&&ma(o,u,l,p,h,d,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=c&&y.y<=m&&y!==a&&y!==s&&ma(o,u,l,p,h,d,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wf(e,t,i){let r=e;do{let a=r.prev,n=r.next.next;!$n(a,n)&&ou(a,r,r.next,n)&&$a(a,n)&&$a(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),en(r),en(r.next),r=e=n),r=r.next}while(r!==e);return Lr(r)}function Ef(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Pf(s,o)){let l=lu(s,o);return s=Lr(s,s.next),l=Lr(l,l.next),Qa(s,t,i,r,a,n,0),void Qa(l,t,i,r,a,n,0)}o=o.next}s=s.next}while(s!==e)}function Tf(e,t){return e.x-t.x}function Af(e,t){let i=(function(a,n){let s,o=n,l=-1/0,h=a.x,u=a.y;do{if(u<=o.y&&u>=o.next.y&&o.next.y!==o.y){let m=o.x+(u-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=h&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===h))return s}o=o.next}while(o!==n);if(!s)return null;let p=s,d=s.x,f=s.y,c,x=1/0;o=s;do h>=o.x&&o.x>=d&&h!==o.x&&ma(u<f?h:l,u,d,f,u<f?l:h,u,o.x,o.y)&&(c=Math.abs(u-o.y)/(h-o.x),$a(o,a)&&(c<x||c===x&&(o.x>s.x||o.x===s.x&&Cf(s,o)))&&(s=o,x=c)),o=o.next;while(o!==p);return s})(e,t);if(!i)return t;let r=lu(i,e);return Lr(r,r.next),Lr(i,i.next)}function Cf(e,t){return St(e.prev,e,t.prev)<0&&St(t.next,e,e.next)<0}function ko(e,t,i,r,a){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*a|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-r)*a|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Rf(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function ma(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Pf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!(function(i,r){let a=i;do{if(a.i!==i.i&&a.next.i!==i.i&&a.i!==r.i&&a.next.i!==r.i&&ou(a,a.next,i,r))return!0;a=a.next}while(a!==i);return!1})(e,t)&&($a(e,t)&&$a(t,e)&&(function(i,r){let a=i,n=!1,s=(i.x+r.x)/2,o=(i.y+r.y)/2;do a.y>o!=a.next.y>o&&a.next.y!==a.y&&s<(a.next.x-a.x)*(o-a.y)/(a.next.y-a.y)+a.x&&(n=!n),a=a.next;while(a!==i);return n})(e,t)&&(St(e.prev,e,t.prev)||St(e,t.prev,t))||$n(e,t)&&St(e.prev,e,e.next)>0&&St(t.prev,t,t.next)>0)}function St(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function $n(e,t){return e.x===t.x&&e.y===t.y}function ou(e,t,i,r){let a=ts(St(e,t,i)),n=ts(St(e,t,r)),s=ts(St(i,r,e)),o=ts(St(i,r,t));return a!==n&&s!==o||!(a!==0||!es(e,i,t))||!(n!==0||!es(e,r,t))||!(s!==0||!es(i,e,r))||!(o!==0||!es(i,t,r))}function es(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function ts(e){return e>0?1:e<0?-1:0}function $a(e,t){return St(e.prev,e,e.next)<0?St(e,t,e.next)>=0&&St(e,e.prev,t)>=0:St(e,t,e.prev)<0||St(e,e.next,t)<0}function lu(e,t){let i=new Vo(e.i,e.x,e.y),r=new Vo(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function hu(e,t,i,r){let a=new Vo(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function en(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Vo(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ga=class pd{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return .5*r}static isClockWise(t){return pd.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];uu(t),cu(r,t);let s=t.length;i.forEach(uu);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,cu(r,i[l]);let o=Mf(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function uu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cu(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var du=class fd extends bt{constructor(t=new Bo([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++)s(t[o]);function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,p=i.depth!==void 0?i.depth:1,d=i.bevelEnabled===void 0||i.bevelEnabled,f=i.bevelThickness!==void 0?i.bevelThickness:.2,c=i.bevelSize!==void 0?i.bevelSize:f-.1,x=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,_=i.extrudePath,v=i.UVGenerator!==void 0?i.UVGenerator:Lf,g,y,S,M,w,L=!1;_&&(g=_.getSpacedPoints(u),L=!0,d=!1,y=_.computeFrenetFrames(u,!1),S=new U,M=new U,w=new U),d||(m=0,f=0,c=0,x=0);let b=o.extractPoints(h),H=b.shape,F=b.holes;if(!ga.isClockWise(H)){H=H.reverse();for(let k=0,I=F.length;k<I;k++){let V=F[k];ga.isClockWise(V)&&(F[k]=V.reverse())}}let E=ga.triangulateShape(H,F),T=H;for(let k=0,I=F.length;k<I;k++){let V=F[k];H=H.concat(V)}function D(k,I,V){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(I,V)}let B=H.length,G=E.length;function W(k,I,V){let C,N,Z,ee=k.x-I.x,$=k.y-I.y,te=V.x-k.x,ue=V.y-k.y,ye=ee*ee+$*$,Pe=ee*ue-$*te;if(Math.abs(Pe)>Number.EPSILON){let Le=Math.sqrt(ye),ze=Math.sqrt(te*te+ue*ue),Oe=I.x-$/Le,Ke=I.y+ee/Le,He=((V.x-ue/ze-Oe)*ue-(V.y+te/ze-Ke)*te)/(ee*ue-$*te);C=Oe+ee*He-k.x,N=Ke+$*He-k.y;let De=C*C+N*N;if(De<=2)return new me(C,N);Z=Math.sqrt(De/2)}else{let Le=!1;ee>Number.EPSILON?te>Number.EPSILON&&(Le=!0):ee<-Number.EPSILON?te<-Number.EPSILON&&(Le=!0):Math.sign($)===Math.sign(ue)&&(Le=!0),Le?(C=-$,N=ee,Z=Math.sqrt(ye)):(C=ee,N=$,Z=Math.sqrt(ye/2))}return new me(C/Z,N/Z)}let X=[];for(let k=0,I=T.length,V=I-1,C=k+1;k<I;k++,V++,C++)V===I&&(V=0),C===I&&(C=0),X[k]=W(T[k],T[V],T[C]);let Q=[],j,ie=X.concat();for(let k=0,I=F.length;k<I;k++){let V=F[k];j=[];for(let C=0,N=V.length,Z=N-1,ee=C+1;C<N;C++,Z++,ee++)Z===N&&(Z=0),ee===N&&(ee=0),j[C]=W(V[C],V[Z],V[ee]);Q.push(j),ie=ie.concat(j)}for(let k=0;k<m;k++){let I=k/m,V=f*Math.cos(I*Math.PI/2),C=c*Math.sin(I*Math.PI/2)+x;for(let N=0,Z=T.length;N<Z;N++){let ee=D(T[N],X[N],C);_e(ee.x,ee.y,-V)}for(let N=0,Z=F.length;N<Z;N++){let ee=F[N];j=Q[N];for(let $=0,te=ee.length;$<te;$++){let ue=D(ee[$],j[$],C);_e(ue.x,ue.y,-V)}}}let ce=c+x;for(let k=0;k<B;k++){let I=d?D(H[k],ie[k],ce):H[k];L?(M.copy(y.normals[0]).multiplyScalar(I.x),S.copy(y.binormals[0]).multiplyScalar(I.y),w.copy(g[0]).add(M).add(S),_e(w.x,w.y,w.z)):_e(I.x,I.y,0)}for(let k=1;k<=u;k++)for(let I=0;I<B;I++){let V=d?D(H[I],ie[I],ce):H[I];L?(M.copy(y.normals[k]).multiplyScalar(V.x),S.copy(y.binormals[k]).multiplyScalar(V.y),w.copy(g[k]).add(M).add(S),_e(w.x,w.y,w.z)):_e(V.x,V.y,p/u*k)}for(let k=m-1;k>=0;k--){let I=k/m,V=f*Math.cos(I*Math.PI/2),C=c*Math.sin(I*Math.PI/2)+x;for(let N=0,Z=T.length;N<Z;N++){let ee=D(T[N],X[N],C);_e(ee.x,ee.y,p+V)}for(let N=0,Z=F.length;N<Z;N++){let ee=F[N];j=Q[N];for(let $=0,te=ee.length;$<te;$++){let ue=D(ee[$],j[$],C);L?_e(ue.x,ue.y+g[u-1].y,g[u-1].x+V):_e(ue.x,ue.y,p+V)}}}function le(k,I){let V=k.length;for(;--V>=0;){let C=V,N=V-1;N<0&&(N=k.length-1);for(let Z=0,ee=u+2*m;Z<ee;Z++){let $=B*Z,te=B*(Z+1);z(I+C+$,I+N+$,I+N+te,I+C+te)}}}function _e(k,I,V){l.push(k),l.push(I),l.push(V)}function se(k,I,V){R(k),R(I),R(V);let C=a.length/3,N=v.generateTopUV(r,a,C-3,C-2,C-1);O(N[0]),O(N[1]),O(N[2])}function z(k,I,V,C){R(k),R(I),R(C),R(I),R(V),R(C);let N=a.length/3,Z=v.generateSideWallUV(r,a,N-6,N-3,N-2,N-1);O(Z[0]),O(Z[1]),O(Z[3]),O(Z[1]),O(Z[2]),O(Z[3])}function R(k){a.push(l[3*k+0]),a.push(l[3*k+1]),a.push(l[3*k+2])}function O(k){n.push(k.x),n.push(k.y)}(function(){let k=a.length/3;if(d){let I=0,V=B*I;for(let C=0;C<G;C++){let N=E[C];se(N[2]+V,N[1]+V,N[0]+V)}I=u+2*m,V=B*I;for(let C=0;C<G;C++){let N=E[C];se(N[0]+V,N[1]+V,N[2]+V)}}else{for(let I=0;I<G;I++){let V=E[I];se(V[2],V[1],V[0])}for(let I=0;I<G;I++){let V=E[I];se(V[0]+B*u,V[1]+B*u,V[2]+B*u)}}r.addGroup(k,a.length/3-k,0)})(),(function(){let k=a.length/3,I=0;le(T,I),I+=T.length;for(let V=0,C=F.length;V<C;V++){let N=F[V];le(N,I),I+=N.length}r.addGroup(k,a.length/3-k,1)})()}this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(n,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(i,r,a){if(a.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];a.shapes.push(o.uuid)}else a.shapes.push(i.uuid);return a.options=Object.assign({},r),r.extrudePath!==void 0&&(a.options.extrudePath=r.extrudePath.toJSON()),a})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Zn[a.type]().fromJSON(a)),new fd(r,t.options)}},Lf={generateTopUV:function(e,t,i,r,a){let n=t[3*i],s=t[3*i+1],o=t[3*r],l=t[3*r+1],h=t[3*a],u=t[3*a+1];return[new me(n,s),new me(o,l),new me(h,u)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[3*i],o=t[3*i+1],l=t[3*i+2],h=t[3*r],u=t[3*r+1],p=t[3*r+2],d=t[3*a],f=t[3*a+1],c=t[3*a+2],x=t[3*n],m=t[3*n+1],_=t[3*n+2];return Math.abs(o-u)<Math.abs(s-h)?[new me(s,1-l),new me(h,1-p),new me(d,1-c),new me(x,1-_)]:[new me(o,1-l),new me(u,1-p),new me(f,1-c),new me(m,1-_)]}},Df=class md extends Ka{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2;super([-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new md(t.radius,t.detail)}},Uf=class gd extends Ka{constructor(t=1,i=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new gd(t.radius,t.detail)}},Ii=class vd extends bt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,u=l+1,p=t/o,d=i/l,f=[],c=[],x=[],m=[];for(let _=0;_<u;_++){let v=_*d-s;for(let g=0;g<h;g++){let y=g*p-n;c.push(y,-v,0),x.push(0,0,1),m.push(g/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let g=v+h*_,y=v+h*(_+1),S=v+1+h*(_+1),M=v+1+h*_;f.push(g,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vd(t.width,t.height,t.widthSegments,t.heightSegments)}},Nf=class _d extends bt{constructor(t=.5,i=1,r=32,a=1,n=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r);let o=[],l=[],h=[],u=[],p=t,d=(i-t)/(a=Math.max(1,a)),f=new U,c=new me;for(let x=0;x<=a;x++){for(let m=0;m<=r;m++){let _=n+m/r*s;f.x=p*Math.cos(_),f.y=p*Math.sin(_),l.push(f.x,f.y,f.z),h.push(0,0,1),c.x=(f.x/i+1)/2,c.y=(f.y/i+1)/2,u.push(c.x,c.y)}p+=d}for(let x=0;x<a;x++){let m=x*(r+1);for(let _=0;_<r;_++){let v=_+m,g=v,y=v+r+1,S=v+r+2,M=v+1;o.push(g,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _d(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},If=class xd extends bt{constructor(t=new Bo([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,l,u),o+=l,l=0;function h(u){let p=a.length/3,d=u.extractPoints(i),f=d.shape,c=d.holes;ga.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,_=c.length;m<_;m++){let v=c[m];ga.isClockWise(v)===!0&&(c[m]=v.reverse())}let x=ga.triangulateShape(f,c);for(let m=0,_=c.length;m<_;m++){let v=c[m];f=f.concat(v)}for(let m=0,_=f.length;m<_;m++){let v=f[m];a.push(v.x,v.y,0),n.push(0,0,1),s.push(v.x,v.y)}for(let m=0,_=x.length;m<_;m++){let v=x[m],g=v[0]+p,y=v[1]+p,S=v[2]+p;r.push(g,y,S),l+=3}}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(n,3)),this.setAttribute("uv",new tt(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(i,r){if(r.shapes=[],Array.isArray(i))for(let a=0,n=i.length;a<n;a++){let s=i[a];r.shapes.push(s.uuid)}else r.shapes.push(i.uuid);return r})(this.parameters.shapes,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new xd(r,t.curveSegments)}},Ff=class yd extends bt{constructor(t=1,i=32,r=16,a=0,n=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,u=[],p=new U,d=new U,f=[],c=[],x=[],m=[];for(let _=0;_<=r;_++){let v=[],g=_/r,y=0;_===0&&s===0?y=.5/i:_===r&&l===Math.PI&&(y=-.5/i);for(let S=0;S<=i;S++){let M=S/i;p.x=-t*Math.cos(a+M*n)*Math.sin(s+g*o),p.y=t*Math.cos(s+g*o),p.z=t*Math.sin(a+M*n)*Math.sin(s+g*o),c.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),m.push(M+y,1-g),v.push(h++)}u.push(v)}for(let _=0;_<r;_++)for(let v=0;v<i;v++){let g=u[_][v+1],y=u[_][v],S=u[_+1][v],M=u[_+1][v+1];(_!==0||s>0)&&f.push(g,y,M),(_!==r-1||l<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yd(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Of=class Md extends Ka{constructor(t=1,i=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Md(t.radius,t.detail)}},zf=class bd extends bt{constructor(t=1,i=.4,r=12,a=48,n=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let s=[],o=[],l=[],h=[],u=new U,p=new U,d=new U;for(let f=0;f<=r;f++)for(let c=0;c<=a;c++){let x=c/a*n,m=f/r*Math.PI*2;p.x=(t+i*Math.cos(m))*Math.cos(x),p.y=(t+i*Math.cos(m))*Math.sin(x),p.z=i*Math.sin(m),o.push(p.x,p.y,p.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(p,u).normalize(),l.push(d.x,d.y,d.z),h.push(c/a),h.push(f/r)}for(let f=1;f<=r;f++)for(let c=1;c<=a;c++){let x=(a+1)*f+c-1,m=(a+1)*(f-1)+c-1,_=(a+1)*(f-1)+c,v=(a+1)*f+c;s.push(x,m,v),s.push(m,_,v)}this.setIndex(s),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bd(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Bf=class Sd extends bt{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],u=[],p=new U,d=new U,f=new U,c=new U,x=new U,m=new U,_=new U;for(let g=0;g<=r;++g){let y=g/r*n*Math.PI*2;v(y,n,s,t,f),v(y+.01,n,s,t,c),m.subVectors(c,f),_.addVectors(c,f),x.crossVectors(m,_),_.crossVectors(x,m),x.normalize(),_.normalize();for(let S=0;S<=a;++S){let M=S/a*Math.PI*2,w=-i*Math.cos(M),L=i*Math.sin(M);p.x=f.x+(w*_.x+L*x.x),p.y=f.y+(w*_.y+L*x.y),p.z=f.z+(w*_.z+L*x.z),l.push(p.x,p.y,p.z),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/r),u.push(S/a)}}for(let g=1;g<=r;g++)for(let y=1;y<=a;y++){let S=(a+1)*(g-1)+(y-1),M=(a+1)*g+(y-1),w=(a+1)*g+y,L=(a+1)*(g-1)+y;o.push(S,M,L),o.push(M,w,L)}function v(g,y,S,M,w){let L=Math.cos(g),b=Math.sin(g),H=S/y*g,F=Math.cos(H);w.x=M*(2+F)*.5*L,w.y=M*(2+F)*b*.5,w.z=M*Math.sin(H)*.5}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sd(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},kf=class wd extends bt{constructor(t=new iu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new U,l=new U,h=new me,u=new U,p=[],d=[],f=[],c=[];function x(m){u=t.getPointAt(m/i,u);let _=s.normals[m],v=s.binormals[m];for(let g=0;g<=a;g++){let y=g/a*Math.PI*2,S=Math.sin(y),M=-Math.cos(y);l.x=M*_.x+S*v.x,l.y=M*_.y+S*v.y,l.z=M*_.z+S*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+r*l.x,o.y=u.y+r*l.y,o.z=u.z+r*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<i;m++)x(m);x(n===!1?i:0),(function(){for(let m=0;m<=i;m++)for(let _=0;_<=a;_++)h.x=m/i,h.y=_/a,f.push(h.x,h.y)})(),(function(){for(let m=1;m<=i;m++)for(let _=1;_<=a;_++){let v=(a+1)*(m-1)+(_-1),g=(a+1)*m+(_-1),y=(a+1)*m+_,S=(a+1)*(m-1)+_;c.push(v,g,S),c.push(g,y,S)}})()})(),this.setIndex(c),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new wd(new Zn[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Vf=class extends bt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new U,a=new U;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let u=o[l],p=u.start;for(let d=p,f=p+u.count;d<f;d+=3)for(let c=0;c<3;c++){let x=s.getX(d+c),m=s.getX(d+(c+1)%3);r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),pu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,u=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,u),pu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new tt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function pu(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)!==!0&&i.has(a)!==!0&&(i.add(r),i.add(a),!0)}var i_=Object.freeze({__proto__:null,BoxGeometry:Di,CapsuleGeometry:gf,CircleGeometry:vf,ConeGeometry:_f,CylinderGeometry:nu,DodecahedronGeometry:xf,EdgesGeometry:yf,ExtrudeGeometry:du,IcosahedronGeometry:Df,LatheGeometry:au,OctahedronGeometry:Uf,PlaneGeometry:Ii,PolyhedronGeometry:Ka,RingGeometry:Nf,ShapeGeometry:If,SphereGeometry:Ff,TetrahedronGeometry:Of,TorusGeometry:zf,TorusKnotGeometry:Bf,TubeGeometry:kf,WireframeGeometry:Vf}),_i=class extends Ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},va=class extends _i{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},fu=class extends Ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hf=class extends Ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Gf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var rs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break i}if(e>=a)break t;{let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0}}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wf=class extends rs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case ch:a=e,s=2*t-i;break;case dh:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ch:n=e,o=2*i-t;break;case dh:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(i-t)/(r-t),c=f*f,x=c*f,m=-p*x+2*p*c-p*f,_=(1+p)*x+(-1.5-2*p)*c+(-.5+p)*f+1,v=(-1-d)*x+(1.5+d)*c+.5*f,g=d*x-d*c;for(let y=0;y!==s;++y)a[y]=m*n[h+y]+_*n[l+y]+v*n[o+y]+g*n[u+y];return a}},Xf=class extends rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),u=1-h;for(let p=0;p!==s;++p)a[p]=n[l+p]*u+n[o+p]*h;return a}},jf=class extends rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},er=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mn:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mn;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Gf(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===io,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s];if(l!==e[s+1]&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,u=h-i,p=h+i;for(let d=0;d!==i;++d){let f=t[h+d];if(f!==t[u+d]||f!==t[p+d]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*i,u=n*i;for(let p=0;p!==i;++p)t[u+p]=t[h+p]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};er.prototype.TimeBufferType=Float32Array,er.prototype.ValueBufferType=Float32Array,er.prototype.DefaultInterpolation=to;var tn=class extends er{constructor(e,t,i){super(e,t,i)}};tn.prototype.ValueTypeName="bool",tn.prototype.ValueBufferType=Array,tn.prototype.DefaultInterpolation=Mn,tn.prototype.InterpolantFactoryMethodLinear=void 0,tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yf=class extends er{};Yf.prototype.ValueTypeName="color";var qf=class extends er{};qf.prototype.ValueTypeName="number";var Zf=class extends rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)lr.slerpFlat(a,0,n,l-s,n,l,o);return a}},mu=class extends er{InterpolantFactoryMethodLinear(e){return new Zf(this.times,this.values,this.getValueSize(),e)}};mu.prototype.ValueTypeName="quaternion",mu.prototype.InterpolantFactoryMethodSmooth=void 0;var rn=class extends er{constructor(e,t,i){super(e,t,i)}};rn.prototype.ValueTypeName="string",rn.prototype.ValueBufferType=Array,rn.prototype.DefaultInterpolation=Mn,rn.prototype.InterpolantFactoryMethodLinear=void 0,rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jf=class extends er{};Jf.prototype.ValueTypeName="vector";var Kf=class{constructor(e,t,i){let r=this,a,n=!1,s=0,o=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,n===!1&&r.onStart!==void 0&&r.onStart(h,s,o),n=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,o),s===o&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],f=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}},Qf=new Kf,$f=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$f.DEFAULT_MATERIAL_NAME="__DEFAULT";var as=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gu=class extends as{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ho=new ot,vu=new U,_u=new U,xu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xn,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(vu),_u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_u),t.updateMatrixWorld(),Ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yu=new ot,an=new U,Go=new U,em=class extends xu{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),an.setFromMatrixPosition(e.matrixWorld),i.position.copy(an),Go.copy(i.position),Go.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Go),i.updateMatrixWorld(),r.makeTranslation(-an.x,-an.y,-an.z),yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu)}},Wo=class extends as{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new em}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Mu=class extends To{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tm=class extends xu{constructor(){super(new Mu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends as{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new tm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bu=class extends as{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},r_=new ot,a_=new ot,n_=new ot,im=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},s_=new U,o_=new lr,l_=new U,h_=new U,u_=new U,c_=new lr,d_=new U,p_=new U,Xo="\\[\\]\\.:\\/",rm=new RegExp("["+Xo+"]","g"),jo="[^"+Xo+"]",am="[^"+Xo.replace("\\.","")+"]",nm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",jo)+/(WCOD+)?/.source.replace("WCOD",am)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo)+"$"),sm=["material","materials","bones","map"],Tt=class Ta{constructor(t,i,r){this.path=i,this.parsedPath=r||Ta.parseTrackName(i),this.node=Ta.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Ta.Composite(t,i,r):new Ta(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(t){let i=nm.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);sm.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Ta.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[r]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[r]}if(h!==void 0){if(t[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t)}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray],Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1),Su=new ot,om=class{constructor(e,t,i=0,r=1/0){this.ray=new Ga(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Su.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(e,t=!0,i=[]){return Yo(e,this,i,t),i.sort(wu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Yo(e[r],this,i,t);return i.sort(wu),i}};function wu(e,t){return e.distance-t.distance}function Yo(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)Yo(n[s],t,i,!0)}}var m_=new me,g_=new U,v_=new U,__=new U,x_=new U,y_=new ot,M_=new ot,b_=new U,S_=new Xe,w_=new Xe,E_=new U,T_=new U,A_=new U,C_=new U,R_=new To,P_=new hr,L_=new U;function Eu(e,t,i,r){let a=(function(n){switch(n){case sr:case Dl:return{byteLength:1,components:1};case Ia:case Ul:case Fa:return{byteLength:2,components:1};case Ys:case qs:return{byteLength:2,components:4};case br:case js:case Xi:return{byteLength:4,components:1};case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)})(r);switch(i){case 1021:case 1024:return e*t;case 1025:return e*t*2;case Il:case Zs:return e*t/a.components*a.byteLength;case 1030:case 1031:return e*t*2/a.components*a.byteLength;case 1022:return e*t*3/a.components*a.byteLength;case Pi:case 1033:return e*t*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Tu(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function lm(e){let t=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),t.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let r=t.get(i);r&&(e.deleteBuffer(r.buffer),t.delete(i))},update:function(i,r){if(i.isInterleavedBufferAttribute&&(i=i.data),i.isGLBufferAttribute){let n=t.get(i);return void((!n||n.version<i.version)&&t.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}let a=t.get(i);if(a===void 0)t.set(i,(function(n,s){let o=n.array,l=n.usage,h=o.byteLength,u=e.createBuffer(),p;if(e.bindBuffer(s,u),e.bufferData(s,o,l),n.onUploadCallback(),o instanceof Float32Array)p=e.FLOAT;else if(o instanceof Uint16Array)p=n.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=e.SHORT;else if(o instanceof Uint32Array)p=e.UNSIGNED_INT;else if(o instanceof Int32Array)p=e.INT;else if(o instanceof Int8Array)p=e.BYTE;else if(o instanceof Uint8Array)p=e.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);p=e.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:n.version,size:h}})(i,r));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(n,s,o){let l=s.array,h=s.updateRanges;if(e.bindBuffer(o,n),h.length===0)e.bufferSubData(o,0,l);else{h.sort(((p,d)=>p.start-d.start));let u=0;for(let p=1;p<h.length;p++){let d=h[u],f=h[p];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++u,h[u]=f)}h.length=u+1;for(let p=0,d=h.length;p<d;p++){let f=h[p];e.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(a.buffer,i,r),a.version=i.version}}}}var it={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Te={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Fi={basic:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:$t([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:$t([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:$t([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:$t([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:$t([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:$t([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:$t([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:$t([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:$t([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:$t([Te.lights,Te.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Fi.physical={uniforms:$t([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ss={r:0,b:0,g:0},Dr=new mr,hm=new ot;function um(e,t,i,r,a,n,s){let o=new Xe(0),l,h,u=n===!0?0:1,p=null,d=0,f=null;function c(m){let _=m.isScene===!0?m.background:null;return _&&_.isTexture&&(_=(m.backgroundBlurriness>0?i:t).get(_)),_}function x(m,_){m.getRGB(ss,Bh(e)),r.buffers.color.setClear(ss.r,ss.g,ss.b,_,s)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),u=_,x(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(m){u=m,x(o,u)},render:function(m){let _=!1,v=c(m);v===null?x(o,u):v&&v.isColor&&(x(v,1),_=!0);let g=e.xr.getEnvironmentBlendMode();g==="additive"?r.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(m,_){let v=c(_);v&&(v.isCubeTexture||v.mapping===xn)?(h===void 0&&(h=new ht(new Di(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:ha(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(g,y,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),Dr.copy(_.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(Dr)),h.material.toneMapped=ct.getTransfer(v.colorSpace)!==vt,p===v&&d===v.version&&f===e.toneMapping||(h.material.needsUpdate=!0,p=v,d=v.version,f=e.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ht(new Ii(2,2),new vr({name:"BackgroundMaterial",uniforms:ha(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Vr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ct.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),p===v&&d===v.version&&f===e.toneMapping||(l.material.needsUpdate=!0,p=v,d=v.version,f=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function cm(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=h(null),n=a,s=!1;function o(_){return e.bindVertexArray(_)}function l(_){return e.deleteVertexArray(_)}function h(_){let v=[],g=[],y=[];for(let S=0;S<i;S++)v[S]=0,g[S]=0,y[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:g,attributeDivisors:y,object:_,attributes:{},index:null}}function u(){let _=n.newAttributes;for(let v=0,g=_.length;v<g;v++)_[v]=0}function p(_){d(_,0)}function d(_,v){let g=n.newAttributes,y=n.enabledAttributes,S=n.attributeDivisors;g[_]=1,y[_]===0&&(e.enableVertexAttribArray(_),y[_]=1),S[_]!==v&&(e.vertexAttribDivisor(_,v),S[_]=v)}function f(){let _=n.newAttributes,v=n.enabledAttributes;for(let g=0,y=v.length;g<y;g++)v[g]!==_[g]&&(e.disableVertexAttribArray(g),v[g]=0)}function c(_,v,g,y,S,M,w){w===!0?e.vertexAttribIPointer(_,v,g,S,M):e.vertexAttribPointer(_,v,g,y,S,M)}function x(){m(),s=!0,n!==a&&(n=a,o(n.object))}function m(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:function(_,v,g,y,S){let M=!1,w=(function(L,b,H){let F=H.wireframe===!0,E=r[L.id];E===void 0&&(E={},r[L.id]=E);let T=E[b.id];T===void 0&&(T={},E[b.id]=T);let D=T[F];return D===void 0&&(D=h(e.createVertexArray()),T[F]=D),D})(y,g,v);n!==w&&(n=w,o(n.object)),M=(function(L,b,H,F){let E=n.attributes,T=b.attributes,D=0,B=H.getAttributes();for(let G in B)if(B[G].location>=0){let W=E[G],X=T[G];if(X===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;D++}return n.attributesNum!==D||n.index!==F})(_,y,g,S),M&&(function(L,b,H,F){let E={},T=b.attributes,D=0,B=H.getAttributes();for(let G in B)if(B[G].location>=0){let W=T[G];W===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),E[G]=X,D++}n.attributes=E,n.attributesNum=D,n.index=F})(_,y,g,S),S!==null&&t.update(S,e.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(L,b,H,F){u();let E=F.attributes,T=H.getAttributes(),D=b.defaultAttributeValues;for(let B in T){let G=T[B];if(G.location>=0){let W=E[B];if(W===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){let X=W.normalized,Q=W.itemSize,j=t.get(W);if(j===void 0)continue;let ie=j.buffer,ce=j.type,le=j.bytesPerElement,_e=ce===e.INT||ce===e.UNSIGNED_INT||W.gpuType===js;if(W.isInterleavedBufferAttribute){let se=W.data,z=se.stride,R=W.offset;if(se.isInstancedInterleavedBuffer){for(let O=0;O<G.locationSize;O++)d(G.location+O,se.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let O=0;O<G.locationSize;O++)p(G.location+O);e.bindBuffer(e.ARRAY_BUFFER,ie);for(let O=0;O<G.locationSize;O++)c(G.location+O,Q/G.locationSize,ce,X,z*le,(R+Q/G.locationSize*O)*le,_e)}else{if(W.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)d(G.location+se,W.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let se=0;se<G.locationSize;se++)p(G.location+se);e.bindBuffer(e.ARRAY_BUFFER,ie);for(let se=0;se<G.locationSize;se++)c(G.location+se,Q/G.locationSize,ce,X,Q*le,Q/G.locationSize*se*le,_e)}}else if(D!==void 0){let X=D[B];if(X!==void 0)switch(X.length){case 2:e.vertexAttrib2fv(G.location,X);break;case 3:e.vertexAttrib3fv(G.location,X);break;case 4:e.vertexAttrib4fv(G.location,X);break;default:e.vertexAttrib1fv(G.location,X)}}}}f()})(_,v,g,y),S!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))},reset:x,resetDefaultState:m,dispose:function(){x();for(let _ in r){let v=r[_];for(let g in v){let y=v[g];for(let S in y)l(y[S].object),delete y[S];delete v[g]}delete r[_]}},releaseStatesOfGeometry:function(_){if(r[_.id]===void 0)return;let v=r[_.id];for(let g in v){let y=v[g];for(let S in y)l(y[S].object),delete y[S];delete v[g]}delete r[_.id]},releaseStatesOfProgram:function(_){for(let v in r){let g=r[v];if(g[_.id]===void 0)continue;let y=g[_.id];for(let S in y)l(y[S].object),delete y[S];delete g[_.id]}},initAttributes:u,enableAttribute:p,disableUnusedAttributes:f}}function dm(e,t,i){let r;function a(n,s,o){o!==0&&(e.drawArraysInstanced(r,n,s,o),i.update(s,r,o))}this.setMode=function(n){r=n},this.render=function(n,s){e.drawArrays(r,n,s),i.update(s,r,1)},this.renderInstances=a,this.renderMultiDraw=function(n,s,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,n,0,s,0,o);let l=0;for(let h=0;h<o;h++)l+=s[h];i.update(l,r,1)},this.renderMultiDrawInstances=function(n,s,o,l){if(o===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<n.length;u++)a(n[u],s[u],l[u]);else{h.multiDrawArraysInstancedWEBGL(r,n,0,s,0,l,0,o);let u=0;for(let p=0;p<o;p++)u+=s[p]*l[p];i.update(u,r,1)}}}function pm(e,t,i,r){let a;function n(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=i.precision!==void 0?i.precision:"highp",o=n(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=i.logarithmicDepthBuffer===!0,h=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a},getMaxPrecision:n,textureFormatReadable:function(d){return d===Pi||r.convert(d)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===Fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==sr&&r.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Xi&&!f)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:p>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function fm(e){let t=this,i=null,r=0,a=!1,n=!1,s=new $i,o=new st,l={value:null,needsUpdate:!1};function h(u,p,d,f){let c=u!==null?u.length:0,x=null;if(c!==0){if(x=l.value,f!==!0||x===null){let m=d+4*c,_=p.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,g=d;v!==c;++v,g+=4)s.copy(u[v]).applyMatrix4(_,o),s.normal.toArray(x,g),x[g+3]=s.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=c,t.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||r!==0||a;return a=p,r=u.length,d},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,p){i=h(u,p,0)},this.setState=function(u,p,d){let f=u.clippingPlanes,c=u.clipIntersection,x=u.clipShadows,m=e.get(u);if(!a||f===null||f.length===0||n&&!x)n?h(null):(function(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0})();else{let _=n?0:r,v=4*_,g=m.clippingState||null;l.value=g,g=h(f,p,v,d);for(let y=0;y!==v;++y)g[y]=i[y];m.clippingState=g,this.numIntersection=c?this.numPlanes:0,this.numPlanes+=_}}}function mm(e){let t=new WeakMap;function i(a,n){return n===Hs?a.mapping=Hr:n===Gs&&(a.mapping=Gr),a}function r(a){let n=a.target;n.removeEventListener("dispose",r);let s=t.get(n);s!==void 0&&(t.delete(n),s.dispose())}return{get:function(a){if(a&&a.isTexture){let n=a.mapping;if(n===Hs||n===Gs){if(t.has(a))return i(t.get(a).texture,a.mapping);{let s=a.image;if(s&&s.height>0){let o=new nf(s.height);return o.fromEquirectangularTexture(e,a),t.set(a,o),a.addEventListener("dispose",r),i(o.texture,a.mapping)}return null}}}return a},dispose:function(){t=new WeakMap}}}var Au=[.125,.215,.35,.446,.526,.582],nn=20,qo=new Mu,Cu=new Xe,Zo=null,Jo=0,Ko=0,Qo=!1,Ur=(1+Math.sqrt(5))/2,_a=1/Ur,Ru=[new U(-Ur,_a,0),new U(Ur,_a,0),new U(-_a,0,Ur),new U(_a,0,Ur),new U(0,Ur,-_a),new U(0,Ur,_a),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],os=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zo,Jo,Ko),this._renderer.xr.enabled=Qo,e.scissorTest=!1,ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wi,minFilter:Wi,generateMipmaps:!1,type:Fa,format:Pi,colorSpace:jr,depthBuffer:!1},r=Pu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(n){let s=[],o=[],l=[],h=n,u=n-4+1+Au.length;for(let p=0;p<u;p++){let d=Math.pow(2,h);o.push(d);let f=1/d;p>n-4?f=Au[p-n+4-1]:p===0&&(f=0),l.push(f);let c=1/(d-2),x=-c,m=1+c,_=[x,x,m,x,m,m,x,x,m,m,x,m],v=6,g=6,y=3,S=2,M=1,w=new Float32Array(y*g*v),L=new Float32Array(S*g*v),b=new Float32Array(M*g*v);for(let F=0;F<v;F++){let E=F%3*2/3-1,T=F>2?0:-1,D=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];w.set(D,y*g*F),L.set(_,S*g*F);let B=[F,F,F,F,F,F];b.set(B,M*g*F)}let H=new bt;H.setAttribute("position",new Ot(w,y)),H.setAttribute("uv",new Ot(L,S)),H.setAttribute("faceIndex",new Ot(b,M)),s.push(H),h>4&&h--}return{lodPlanes:s,sizeLods:o,sigmas:l}})(a)),this._blurMaterial=(function(n,s,o){let l=new Float32Array(nn),h=new U(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:nn,CUBEUV_TEXEL_WIDTH:1/s,CUBEUV_TEXEL_HEIGHT:1/o,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:$o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mr,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,qo)}_sceneToCubeUV(e,t,i,r){let a=new ni(90,1,t,i),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(Cu),o.toneMapping=nr,o.autoClear=!1;let u=new Qi({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),p=new ht(new Di,u),d=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,d=!0):(u.color.copy(Cu),d=!0);for(let c=0;c<6;c++){let x=c%3;x===0?(a.up.set(0,n[c],0),a.lookAt(s[c],0,0)):x===1?(a.up.set(0,0,n[c]),a.lookAt(0,s[c],0)):(a.up.set(0,n[c],0),a.lookAt(0,0,s[c]));let m=this._cubeSize;ls(r,x*m,c>2?m:0,m,m),o.setRenderTarget(r),d&&o.render(p,a),o.render(e,a)}p.geometry.dispose(),p.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Hr||e.mapping===Gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lu());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new ht(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let s=this._cubeSize;ls(t,0,0,3*s,2*s),i.setRenderTarget(t),i.render(n,qo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Ru[(r-a-1)%Ru.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ht(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[i]-1,d=isFinite(a)?Math.PI/(2*p):2*Math.PI/39,f=a/d,c=isFinite(a)?1+Math.floor(3*f):nn;c>nn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${c} samples when the maximum is set to 20`);let x=[],m=0;for(let g=0;g<nn;++g){let y=g/f,S=Math.exp(-y*y/2);x.push(S),g===0?m+=S:g<c&&(m+=2*S)}for(let g=0;g<x.length;g++)x[g]=x[g]/m;u.envMap.value=e.texture,u.samples.value=c,u.weights.value=x,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:_}=this;u.dTheta.value=d,u.mipInt.value=_-i;let v=this._sizeLods[r];ls(t,3*v*(r>_-4?r-_+4:0),4*(this._cubeSize-v),3*v,2*v),o.setRenderTarget(t),o.render(h,qo)}};function Pu(e,t,i){let r=new or(e,t,i);return r.texture.mapping=xn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ls(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function Lu(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function Du(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function $o(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gm(e){let t=new WeakMap,i=null;function r(a){let n=a.target;n.removeEventListener("dispose",r);let s=t.get(n);s!==void 0&&(t.delete(n),s.dispose())}return{get:function(a){if(a&&a.isTexture){let n=a.mapping,s=n===Hs||n===Gs,o=n===Hr||n===Gr;if(s||o){let l=t.get(a),h=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return i===null&&(i=new os(e)),l=s?i.fromEquirectangular(a,l):i.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),l.texture;if(l!==void 0)return l.texture;{let u=a.image;return s&&u&&u.height>0||o&&u&&(function(p){let d=0,f=6;for(let c=0;c<f;c++)p[c]!==void 0&&d++;return d===f})(u)?(i===null&&(i=new os(e)),l=s?i.fromEquirectangular(a):i.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a},dispose:function(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function vm(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Kr("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function _m(e,t,i,r){let a={},n=new WeakMap;function s(l){let h=l.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",s),delete a[h.id];let u=n.get(h);u&&(t.remove(u),n.delete(h)),r.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,i.memory.geometries--}function o(l){let h=[],u=l.index,p=l.attributes.position,d=0;if(u!==null){let x=u.array;d=u.version;for(let m=0,_=x.length;m<_;m+=3){let v=x[m+0],g=x[m+1],y=x[m+2];h.push(v,g,g,y,y,v)}}else{if(p===void 0)return;{let x=p.array;d=p.version;for(let m=0,_=x.length/3-1;m<_;m+=3){let v=m+0,g=m+1,y=m+2;h.push(v,g,g,y,y,v)}}}let f=new(_h(h)?Ih:Nh)(h,1);f.version=d;let c=n.get(l);c&&t.remove(c),n.set(l,f)}return{get:function(l,h){return a[h.id]===!0||(h.addEventListener("dispose",s),a[h.id]=!0,i.memory.geometries++),h},update:function(l){let h=l.attributes;for(let u in h)t.update(h[u],e.ARRAY_BUFFER)},getWireframeAttribute:function(l){let h=n.get(l);if(h){let u=l.index;u!==null&&h.version<u.version&&o(l)}else o(l);return n.get(l)}}}function xm(e,t,i){let r,a,n;function s(o,l,h){h!==0&&(e.drawElementsInstanced(r,l,a,o*n,h),i.update(l,r,h))}this.setMode=function(o){r=o},this.setIndex=function(o){a=o.type,n=o.bytesPerElement},this.render=function(o,l){e.drawElements(r,l,a,o*n),i.update(l,r,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,l,0,a,o,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];i.update(u,r,1)},this.renderMultiDrawInstances=function(o,l,h,u){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<o.length;d++)s(o[d]/n,l[d],u[d]);else{p.multiDrawElementsInstancedWEBGL(r,l,0,a,o,0,u,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f]*u[f];i.update(d,r,1)}}}function ym(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(i,r,a){switch(t.calls++,r){case e.TRIANGLES:t.triangles+=a*(i/3);break;case e.LINES:t.lines+=a*(i/2);break;case e.LINE_STRIP:t.lines+=a*(i-1);break;case e.LINE_LOOP:t.lines+=a*i;break;case e.POINTS:t.points+=a*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r)}}}}function Mm(e,t,i){let r=new WeakMap,a=new mt;return{update:function(n,s,o){let l=n.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=h!==void 0?h.length:0,p=r.get(s);if(p===void 0||p.count!==u){let d=function(){w.dispose(),r.delete(s),s.removeEventListener("dispose",d)};p!==void 0&&p.texture.dispose();let f=s.morphAttributes.position!==void 0,c=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],_=s.morphAttributes.normal||[],v=s.morphAttributes.color||[],g=0;f===!0&&(g=1),c===!0&&(g=2),x===!0&&(g=3);let y=s.attributes.position.count*g,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*u),w=new Sh(M,y,S,u);w.type=Xi,w.needsUpdate=!0;let L=4*g;for(let b=0;b<u;b++){let H=m[b],F=_[b],E=v[b],T=y*S*4*b;for(let D=0;D<H.count;D++){let B=D*L;f===!0&&(a.fromBufferAttribute(H,D),M[T+B+0]=a.x,M[T+B+1]=a.y,M[T+B+2]=a.z,M[T+B+3]=0),c===!0&&(a.fromBufferAttribute(F,D),M[T+B+4]=a.x,M[T+B+5]=a.y,M[T+B+6]=a.z,M[T+B+7]=0),x===!0&&(a.fromBufferAttribute(E,D),M[T+B+8]=a.x,M[T+B+9]=a.y,M[T+B+10]=a.z,M[T+B+11]=E.itemSize===4?a.w:1)}}p={count:u,texture:w,size:new me(y,S)},r.set(s,p),s.addEventListener("dispose",d)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",n.morphTexture,i);else{let d=0;for(let c=0;c<l.length;c++)d+=l[c];let f=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(e,"morphTargetBaseInfluence",f),o.getUniforms().setValue(e,"morphTargetInfluences",l)}o.getUniforms().setValue(e,"morphTargetsTexture",p.texture,i),o.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}}}function bm(e,t,i,r){let a=new WeakMap;function n(s){let o=s.target;o.removeEventListener("dispose",n),i.remove(o.instanceMatrix),o.instanceColor!==null&&i.remove(o.instanceColor)}return{update:function(s){let o=r.render.frame,l=s.geometry,h=t.get(s,l);if(a.get(h)!==o&&(t.update(h),a.set(h,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",n)===!1&&s.addEventListener("dispose",n),a.get(s)!==o&&(i.update(s.instanceMatrix,e.ARRAY_BUFFER),s.instanceColor!==null&&i.update(s.instanceColor,e.ARRAY_BUFFER),a.set(s,o))),s.isSkinnedMesh){let u=s.skeleton;a.get(u)!==o&&(u.update(),a.set(u,o))}return h},dispose:function(){a=new WeakMap}}}var Uu=new pi,Nu=new Kh(1,1),Iu=new Sh,Fu=new Xp,Ou=new Hh,zu=[],Bu=[],ku=new Float32Array(16),Vu=new Float32Array(9),Hu=new Float32Array(4);function xa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=zu[a];if(n===void 0&&(n=new Float32Array(a),zu[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Nt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function It(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function hs(e,t){let i=Bu[t];i===void 0&&(i=new Int32Array(t),Bu[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Sm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function wm(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Nt(i,t))return;e.uniform2fv(this.addr,t),It(i,t)}}function Em(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)i[0]===t.r&&i[1]===t.g&&i[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Nt(i,t))return;e.uniform3fv(this.addr,t),It(i,t)}}function Tm(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z&&i[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Nt(i,t))return;e.uniform4fv(this.addr,t),It(i,t)}}function Am(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Nt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),It(i,t)}else{if(Nt(i,r))return;Hu.set(r),e.uniformMatrix2fv(this.addr,!1,Hu),It(i,r)}}function Cm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Nt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),It(i,t)}else{if(Nt(i,r))return;Vu.set(r),e.uniformMatrix3fv(this.addr,!1,Vu),It(i,r)}}function Rm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Nt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),It(i,t)}else{if(Nt(i,r))return;ku.set(r),e.uniformMatrix4fv(this.addr,!1,ku),It(i,r)}}function Pm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Lm(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Nt(i,t))return;e.uniform2iv(this.addr,t),It(i,t)}}function Dm(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Nt(i,t))return;e.uniform3iv(this.addr,t),It(i,t)}}function Um(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z&&i[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Nt(i,t))return;e.uniform4iv(this.addr,t),It(i,t)}}function Nm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Im(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Nt(i,t))return;e.uniform2uiv(this.addr,t),It(i,t)}}function Fm(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Nt(i,t))return;e.uniform3uiv(this.addr,t),It(i,t)}}function Om(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z&&i[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Nt(i,t))return;e.uniform4uiv(this.addr,t),It(i,t)}}function zm(e,t,i){let r=this.cache,a=i.allocateTextureUnit(),n;r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),this.type===e.SAMPLER_2D_SHADOW?(Nu.compareFunction=fh,n=Nu):n=Uu,i.setTexture2D(t||n,a)}function Bm(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Fu,a)}function km(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Ou,a)}function Vm(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Iu,a)}function Hm(e,t){e.uniform1fv(this.addr,t)}function Gm(e,t){let i=xa(t,this.size,2);e.uniform2fv(this.addr,i)}function Wm(e,t){let i=xa(t,this.size,3);e.uniform3fv(this.addr,i)}function Xm(e,t){let i=xa(t,this.size,4);e.uniform4fv(this.addr,i)}function jm(e,t){let i=xa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Ym(e,t){let i=xa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function qm(e,t){let i=xa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Zm(e,t){e.uniform1iv(this.addr,t)}function Jm(e,t){e.uniform2iv(this.addr,t)}function Km(e,t){e.uniform3iv(this.addr,t)}function Qm(e,t){e.uniform4iv(this.addr,t)}function $m(e,t){e.uniform1uiv(this.addr,t)}function eg(e,t){e.uniform2uiv(this.addr,t)}function tg(e,t){e.uniform3uiv(this.addr,t)}function ig(e,t){e.uniform4uiv(this.addr,t)}function rg(e,t,i){let r=this.cache,a=t.length,n=hs(i,a);Nt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Uu,n[s])}function ag(e,t,i){let r=this.cache,a=t.length,n=hs(i,a);Nt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Fu,n[s])}function ng(e,t,i){let r=this.cache,a=t.length,n=hs(i,a);Nt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Ou,n[s])}function sg(e,t,i){let r=this.cache,a=t.length,n=hs(i,a);Nt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Iu,n[s])}var og=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Sm;case 35664:return wm;case 35665:return Em;case 35666:return Tm;case 35674:return Am;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Pm;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return Im;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Vm}})(t.type)}},lg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Hm;case 35664:return Gm;case 35665:return Wm;case 35666:return Xm;case 35674:return jm;case 35675:return Ym;case 35676:return qm;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return Km;case 35669:case 35673:return Qm;case 5125:return $m;case 36294:return eg;case 36295:return tg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return sg}})(t.type)}},hg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},el=/(\w+)(\])?(\[|\.)?/g;function Gu(e,t){e.seq.push(t),e.map[t.id]=t}function ug(e,t,i){let r=e.name,a=r.length;for(el.lastIndex=0;;){let n=el.exec(r),s=el.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o|=0),h===void 0||h==="["&&s+2===a){Gu(i,h===void 0?new og(o,e,t):new lg(o,e,t));break}{let u=i.map[o];u===void 0&&(u=new hg(o),Gu(i,u)),i=u}}}var us=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);ug(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Wu(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var cg=0,Xu=new st;function ju(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+(function(o,l){let h=o.split(`
`),u=[],p=Math.max(l-6,0),d=Math.min(l+6,h.length);for(let f=p;f<d;f++){let c=f+1;u.push(`${c===l?">":" "} ${c}: ${h[f]}`)}return u.join(`
`)})(e.getShaderSource(t),s)}return a}function dg(e,t){let i=(function(r){ct._getMatrix(Xu,ct.workingColorSpace,r);let a=`mat3( ${Xu.elements.map((n=>n.toFixed(4)))} )`;switch(ct.getTransfer(r)){case bn:return[a,"LinearTransferOETF"];case vt:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[a,"LinearTransferOETF"]}})(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function pg(e,t){let i;switch(t){case fp:i="Linear";break;case mp:i="Reinhard";break;case gp:i="Cineon";break;case vp:i="ACESFilmic";break;case xp:i="AgX";break;case Vs:i="Neutral";break;case _p:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var cs=new U;function fg(){return ct.getLuminanceCoefficients(cs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${cs.x.toFixed(4)}, ${cs.y.toFixed(4)}, ${cs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sn(e){return e!==""}function Yu(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(e){return e.replace(mg,vg)}var gg=new Map;function vg(e,t){let i=it[t];if(i===void 0){let r=gg.get(t);if(r===void 0)throw new Error("Can not resolve #include <"+t+">");i=it[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r)}return tl(i)}var _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(e){return e.replace(_g,xg)}function xg(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Ju(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yg(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=(function(F){let E="SHADOWMAP_TYPE_BASIC";return F.shadowMapType===Cl?E="SHADOWMAP_TYPE_PCF":F.shadowMapType===Us?E="SHADOWMAP_TYPE_PCF_SOFT":F.shadowMapType===Vi&&(E="SHADOWMAP_TYPE_VSM"),E})(i),h=(function(F){let E="ENVMAP_TYPE_CUBE";if(F.envMap)switch(F.envMapMode){case Hr:case Gr:E="ENVMAP_TYPE_CUBE";break;case xn:E="ENVMAP_TYPE_CUBE_UV"}return E})(i),u=(function(F){let E="ENVMAP_MODE_REFLECTION";return F.envMap&&F.envMapMode===Gr&&(E="ENVMAP_MODE_REFRACTION"),E})(i),p=(function(F){let E="ENVMAP_BLENDING_NONE";if(F.envMap)switch(F.combine){case cp:E="ENVMAP_BLENDING_MULTIPLY";break;case dp:E="ENVMAP_BLENDING_MIX";break;case pp:E="ENVMAP_BLENDING_ADD"}return E})(i),d=(function(F){let E=F.envMapCubeUVHeight;if(E===null)return null;let T=Math.log2(E)-2,D=1/E;return{texelWidth:1/(3*Math.max(Math.pow(2,T),112)),texelHeight:D,maxMip:T}})(i),f=(function(F){return[F.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",F.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sn).join(`
`)})(i),c=(function(F){let E=[];for(let T in F){let D=F[T];D!==!1&&E.push("#define "+T+" "+D)}return E.join(`
`)})(n),x=a.createProgram(),m,_,v=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,c].filter(sn).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,c].filter(sn).join(`
`),_.length>0&&(_+=`
`)):(m=[Ju(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,c,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sn).join(`
`),_=[Ju(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,c,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",i.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==nr?"#define TONE_MAPPING":"",i.toneMapping!==nr?it.tonemapping_pars_fragment:"",i.toneMapping!==nr?pg("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,dg("linearToOutputTexel",i.outputColorSpace),fg(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(sn).join(`
`)),s=tl(s),s=Yu(s,i),s=qu(s,i),o=tl(o),o=Yu(o,i),o=qu(o,i),s=Zu(s),o=Zu(o),i.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",i.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let g=v+m+s,y=v+_+o,S=Wu(a,a.VERTEX_SHADER,g),M=Wu(a,a.FRAGMENT_SHADER,y);function w(F){if(e.debug.checkShaderErrors){let E=a.getProgramInfoLog(x).trim(),T=a.getShaderInfoLog(S).trim(),D=a.getShaderInfoLog(M).trim(),B=!0,G=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,x,S,M);else{let W=ju(a,S,"vertex"),X=ju(a,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+E+`
`+W+`
`+X)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):T!==""&&D!==""||(G=!1);G&&(F.diagnostics={runnable:B,programLog:E,vertexShader:{log:T,prefix:m},fragmentShader:{log:D,prefix:_}})}a.deleteShader(S),a.deleteShader(M),L=new us(a,x),b=(function(E,T){let D={},B=E.getProgramParameter(T,E.ACTIVE_ATTRIBUTES);for(let G=0;G<B;G++){let W=E.getActiveAttrib(T,G),X=W.name,Q=1;W.type===E.FLOAT_MAT2&&(Q=2),W.type===E.FLOAT_MAT3&&(Q=3),W.type===E.FLOAT_MAT4&&(Q=4),D[X]={type:W.type,location:E.getAttribLocation(T,X),locationSize:Q}}return D})(a,x)}let L,b;a.attachShader(x,S),a.attachShader(x,M),i.index0AttributeName!==void 0?a.bindAttribLocation(x,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x),this.getUniforms=function(){return L===void 0&&w(this),L},this.getAttributes=function(){return b===void 0&&w(this),b};let H=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=a.getProgramParameter(x,37297)),H},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var Mg=0,bg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sg(e),t.set(e,i)),i}},Sg=class{constructor(e){this.id=Mg++,this.code=e,this.usedTimes=0}};function wg(e,t,i,r,a,n,s){let o=new fo,l=new bg,h=new Set,u=[],p=a.logarithmicDepthBuffer,d=a.vertexTextures,f=a.precision,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return h.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,_,v,g,y){let S=g.fog,M=y.geometry,w=m.isMeshStandardMaterial?g.environment:null,L=(m.isMeshStandardMaterial?i:t).get(m.envMap||w),b=L&&L.mapping===xn?L.image.height:null,H=c[m.type];m.precision!==null&&(f=a.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let F=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,E=F!==void 0?F.length:0,T,D,B,G,W=0;if(M.morphAttributes.position!==void 0&&(W=1),M.morphAttributes.normal!==void 0&&(W=2),M.morphAttributes.color!==void 0&&(W=3),H){let Ft=Fi[H];T=Ft.vertexShader,D=Ft.fragmentShader}else T=m.vertexShader,D=m.fragmentShader,l.update(m),B=l.getVertexShaderID(m),G=l.getFragmentShaderID(m);let X=e.getRenderTarget(),Q=e.state.buffers.depth.getReversed(),j=y.isInstancedMesh===!0,ie=y.isBatchedMesh===!0,ce=!!m.map,le=!!m.matcap,_e=!!L,se=!!m.aoMap,z=!!m.lightMap,R=!!m.bumpMap,O=!!m.normalMap,k=!!m.displacementMap,I=!!m.emissiveMap,V=!!m.metalnessMap,C=!!m.roughnessMap,N=m.anisotropy>0,Z=m.clearcoat>0,ee=m.dispersion>0,$=m.iridescence>0,te=m.sheen>0,ue=m.transmission>0,ye=N&&!!m.anisotropyMap,Pe=Z&&!!m.clearcoatMap,Le=Z&&!!m.clearcoatNormalMap,ze=Z&&!!m.clearcoatRoughnessMap,Oe=$&&!!m.iridescenceMap,Ke=$&&!!m.iridescenceThicknessMap,He=te&&!!m.sheenColorMap,De=te&&!!m.sheenRoughnessMap,We=!!m.specularMap,qe=!!m.specularColorMap,$e=!!m.specularIntensityMap,Ae=ue&&!!m.transmissionMap,ft=ue&&!!m.thicknessMap,at=!!m.gradientMap,Bt=!!m.alphaMap,xt=m.alphaTest>0,Dt=!!m.alphaHash,li=!!m.extensions,Y=nr;m.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(Y=e.toneMapping));let yt={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:T,fragmentShader:D,defines:m.defines,customVertexShaderID:B,customFragmentShaderID:G,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:ie,batchingColor:ie&&y._colorsTexture!==null,instancing:j,instancingColor:j&&y.instanceColor!==null,instancingMorph:j&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:X===null?e.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:jr,alphaToCoverage:!!m.alphaToCoverage,map:ce,matcap:le,envMap:_e,envMapMode:_e&&L.mapping,envMapCubeUVHeight:b,aoMap:se,lightMap:z,bumpMap:R,normalMap:O,displacementMap:d&&k,emissiveMap:I,normalMapObjectSpace:O&&m.normalMapType===Cp,normalMapTangentSpace:O&&m.normalMapType===Ap,metalnessMap:V,roughnessMap:C,anisotropy:N,anisotropyMap:ye,clearcoat:Z,clearcoatMap:Pe,clearcoatNormalMap:Le,clearcoatRoughnessMap:ze,dispersion:ee,iridescence:$,iridescenceMap:Oe,iridescenceThicknessMap:Ke,sheen:te,sheenColorMap:He,sheenRoughnessMap:De,specularMap:We,specularColorMap:qe,specularIntensityMap:$e,transmission:ue,transmissionMap:Ae,thicknessMap:ft,gradientMap:at,opaque:m.transparent===!1&&m.blending===La&&m.alphaToCoverage===!1,alphaMap:Bt,alphaTest:xt,alphaHash:Dt,combine:m.combine,mapUv:ce&&x(m.map.channel),aoMapUv:se&&x(m.aoMap.channel),lightMapUv:z&&x(m.lightMap.channel),bumpMapUv:R&&x(m.bumpMap.channel),normalMapUv:O&&x(m.normalMap.channel),displacementMapUv:k&&x(m.displacementMap.channel),emissiveMapUv:I&&x(m.emissiveMap.channel),metalnessMapUv:V&&x(m.metalnessMap.channel),roughnessMapUv:C&&x(m.roughnessMap.channel),anisotropyMapUv:ye&&x(m.anisotropyMap.channel),clearcoatMapUv:Pe&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:Le&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&x(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:He&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(m.sheenRoughnessMap.channel),specularMapUv:We&&x(m.specularMap.channel),specularColorMapUv:qe&&x(m.specularColorMap.channel),specularIntensityMapUv:$e&&x(m.specularIntensityMap.channel),transmissionMapUv:Ae&&x(m.transmissionMap.channel),thicknessMapUv:ft&&x(m.thicknessMap.channel),alphaMapUv:Bt&&x(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(O||N),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(ce||Bt),fog:!!S,useFog:m.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Q,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:W,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&v.length>0,shadowMapType:e.shadowMap.type,toneMapping:Y,decodeVideoTexture:ce&&m.map.isVideoTexture===!0&&ct.getTransfer(m.map.colorSpace)===vt,decodeVideoTextureEmissive:I&&m.emissiveMap.isVideoTexture===!0&&ct.getTransfer(m.emissiveMap.colorSpace)===vt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Hi,flipSided:m.side===ai,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:li&&m.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(li&&m.extensions.multiDraw===!0||ie)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return yt.vertexUv1s=h.has(1),yt.vertexUv2s=h.has(2),yt.vertexUv3s=h.has(3),h.clear(),yt},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)_.push(v),_.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,g){v.push(g.precision),v.push(g.outputColorSpace),v.push(g.envMapMode),v.push(g.envMapCubeUVHeight),v.push(g.mapUv),v.push(g.alphaMapUv),v.push(g.lightMapUv),v.push(g.aoMapUv),v.push(g.bumpMapUv),v.push(g.normalMapUv),v.push(g.displacementMapUv),v.push(g.emissiveMapUv),v.push(g.metalnessMapUv),v.push(g.roughnessMapUv),v.push(g.anisotropyMapUv),v.push(g.clearcoatMapUv),v.push(g.clearcoatNormalMapUv),v.push(g.clearcoatRoughnessMapUv),v.push(g.iridescenceMapUv),v.push(g.iridescenceThicknessMapUv),v.push(g.sheenColorMapUv),v.push(g.sheenRoughnessMapUv),v.push(g.specularMapUv),v.push(g.specularColorMapUv),v.push(g.specularIntensityMapUv),v.push(g.transmissionMapUv),v.push(g.thicknessMapUv),v.push(g.combine),v.push(g.fogExp2),v.push(g.sizeAttenuation),v.push(g.morphTargetsCount),v.push(g.morphAttributeCount),v.push(g.numDirLights),v.push(g.numPointLights),v.push(g.numSpotLights),v.push(g.numSpotLightMaps),v.push(g.numHemiLights),v.push(g.numRectAreaLights),v.push(g.numDirLightShadows),v.push(g.numPointLightShadows),v.push(g.numSpotLightShadows),v.push(g.numSpotLightShadowsWithMaps),v.push(g.numLightProbes),v.push(g.shadowMapType),v.push(g.toneMapping),v.push(g.numClippingPlanes),v.push(g.numClipIntersection),v.push(g.depthPacking)})(_,m),(function(v,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),v.push(o.mask)})(_,m),_.push(e.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=c[m.type],v;if(_){let g=Fi[_];v=rf.clone(g.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,_){let v;for(let g=0,y=u.length;g<y;g++){let S=u[g];if(S.cacheKey===_){v=S,++v.usedTimes;break}}return v===void 0&&(v=new yg(e,_,m,n),u.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let _=u.indexOf(m);u[_]=u[u.length-1],u.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:u,dispose:function(){l.dispose()}}}function Eg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let i=e.get(t);return i===void 0&&(i={},e.set(t,i)),i},remove:function(t){e.delete(t)},update:function(t,i,r){e.get(t)[i]=r},dispose:function(){e=new WeakMap}}}function Tg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Ku(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Qu(){let e=[],t=0,i=[],r=[],a=[];function n(s,o,l,h,u,p){let d=e[t];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:h,renderOrder:s.renderOrder,z:u,group:p},e[t]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=h,d.renderOrder=s.renderOrder,d.z=u,d.group=p),t++,d}return{opaque:i,transmissive:r,transparent:a,init:function(){t=0,i.length=0,r.length=0,a.length=0},push:function(s,o,l,h,u,p){let d=n(s,o,l,h,u,p);l.transmission>0?r.push(d):l.transparent===!0?a.push(d):i.push(d)},unshift:function(s,o,l,h,u,p){let d=n(s,o,l,h,u,p);l.transmission>0?r.unshift(d):l.transparent===!0?a.unshift(d):i.unshift(d)},finish:function(){for(let s=t,o=e.length;s<o;s++){let l=e[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){i.length>1&&i.sort(s||Tg),r.length>1&&r.sort(o||Ku),a.length>1&&a.sort(o||Ku)}}}function Ag(){let e=new WeakMap;return{get:function(t,i){let r=e.get(t),a;return r===void 0?(a=new Qu,e.set(t,[a])):i>=r.length?(a=new Qu,r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function Cg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new U,color:new Xe};break;case"SpotLight":i={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":i={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=i,i}}}var Rg=0;function Pg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Lg(e){let t=new Cg,i=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=h,h}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)r.probe.push(new U);let a=new U,n=new ot,s=new ot;return{setup:function(o){let l=0,h=0,u=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let p=0,d=0,f=0,c=0,x=0,m=0,_=0,v=0,g=0,y=0,S=0;o.sort(Pg);for(let w=0,L=o.length;w<L;w++){let b=o[w],H=b.color,F=b.intensity,E=b.distance,T=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)l+=H.r*F,h+=H.g*F,u+=H.b*F;else if(b.isLightProbe){for(let D=0;D<9;D++)r.probe[D].addScaledVector(b.sh.coefficients[D],F);S++}else if(b.isDirectionalLight){let D=t.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let B=b.shadow,G=i.get(b);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,r.directionalShadow[p]=G,r.directionalShadowMap[p]=T,r.directionalShadowMatrix[p]=b.shadow.matrix,m++}r.directional[p]=D,p++}else if(b.isSpotLight){let D=t.get(b);D.position.setFromMatrixPosition(b.matrixWorld),D.color.copy(H).multiplyScalar(F),D.distance=E,D.coneCos=Math.cos(b.angle),D.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),D.decay=b.decay,r.spot[f]=D;let B=b.shadow;if(b.map&&(r.spotLightMap[g]=b.map,g++,B.updateMatrices(b),b.castShadow&&y++),r.spotLightMatrix[f]=B.matrix,b.castShadow){let G=i.get(b);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,r.spotShadow[f]=G,r.spotShadowMap[f]=T,v++}f++}else if(b.isRectAreaLight){let D=t.get(b);D.color.copy(H).multiplyScalar(F),D.halfWidth.set(.5*b.width,0,0),D.halfHeight.set(0,.5*b.height,0),r.rectArea[c]=D,c++}else if(b.isPointLight){let D=t.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),D.distance=b.distance,D.decay=b.decay,b.castShadow){let B=b.shadow,G=i.get(b);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,r.pointShadow[d]=G,r.pointShadowMap[d]=T,r.pointShadowMatrix[d]=b.shadow.matrix,_++}r.point[d]=D,d++}else if(b.isHemisphereLight){let D=t.get(b);D.skyColor.copy(b.color).multiplyScalar(F),D.groundColor.copy(b.groundColor).multiplyScalar(F),r.hemi[x]=D,x++}}c>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_FLOAT_1,r.rectAreaLTC2=Te.LTC_FLOAT_2):(r.rectAreaLTC1=Te.LTC_HALF_1,r.rectAreaLTC2=Te.LTC_HALF_2)),r.ambient[0]=l,r.ambient[1]=h,r.ambient[2]=u;let M=r.hash;M.directionalLength===p&&M.pointLength===d&&M.spotLength===f&&M.rectAreaLength===c&&M.hemiLength===x&&M.numDirectionalShadows===m&&M.numPointShadows===_&&M.numSpotShadows===v&&M.numSpotMaps===g&&M.numLightProbes===S||(r.directional.length=p,r.spot.length=f,r.rectArea.length=c,r.point.length=d,r.hemi.length=x,r.directionalShadow.length=m,r.directionalShadowMap.length=m,r.pointShadow.length=_,r.pointShadowMap.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.directionalShadowMatrix.length=m,r.pointShadowMatrix.length=_,r.spotLightMatrix.length=v+g-y,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=y,r.numLightProbes=S,M.directionalLength=p,M.pointLength=d,M.spotLength=f,M.rectAreaLength=c,M.hemiLength=x,M.numDirectionalShadows=m,M.numPointShadows=_,M.numSpotShadows=v,M.numSpotMaps=g,M.numLightProbes=S,r.version=Rg++)},setupView:function(o,l){let h=0,u=0,p=0,d=0,f=0,c=l.matrixWorldInverse;for(let x=0,m=o.length;x<m;x++){let _=o[x];if(_.isDirectionalLight){let v=r.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(c),h++}else if(_.isSpotLight){let v=r.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(c),v.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(c),p++}else if(_.isRectAreaLight){let v=r.rectArea[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(c),s.identity(),n.copy(_.matrixWorld),n.premultiply(c),s.extractRotation(n),v.halfWidth.set(.5*_.width,0,0),v.halfHeight.set(0,.5*_.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),d++}else if(_.isPointLight){let v=r.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(c),u++}else if(_.isHemisphereLight){let v=r.hemi[f];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(c),f++}}},state:r}}function $u(e){let t=new Lg(e),i=[],r=[],a={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(n){a.camera=n,i.length=0,r.length=0},state:a,setupLights:function(){t.setup(i)},setupLightsView:function(n){t.setupView(i,n)},pushLight:function(n){i.push(n)},pushShadow:function(n){r.push(n)}}}function Dg(e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),n;return a===void 0?(n=new $u(e),t.set(i,[n])):r>=a.length?(n=new $u(e),a.push(n)):n=a[r],n},dispose:function(){t=new WeakMap}}}function Ug(e,t,i){let r=new Xn,a=new me,n=new me,s=new mt,o=new fu({depthPacking:ph}),l=new Hf,h={},u=i.maxTextureSize,p={[Vr]:ai,[ai]:Vr,[Hi]:Hi},d=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let c=new bt;c.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(c,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let _=this.type;function v(M,w){let L=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new or(a.x,a.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(w,null,L,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(w,null,L,f,x,null)}function g(M,w,L,b){let H=null,F=L.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)H=F;else if(H=L.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let E=H.uuid,T=w.uuid,D=h[E];D===void 0&&(D={},h[E]=D);let B=D[T];B===void 0&&(B=H.clone(),D[T]=B,w.addEventListener("dispose",S)),H=B}return H.visible=w.visible,H.wireframe=w.wireframe,H.side=b===Vi?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:p[w.side],H.alphaMap=w.alphaMap,H.alphaTest=w.alphaTest,H.map=w.map,H.clipShadows=w.clipShadows,H.clippingPlanes=w.clippingPlanes,H.clipIntersection=w.clipIntersection,H.displacementMap=w.displacementMap,H.displacementScale=w.displacementScale,H.displacementBias=w.displacementBias,H.wireframeLinewidth=w.wireframeLinewidth,H.linewidth=w.linewidth,L.isPointLight===!0&&H.isMeshDistanceMaterial===!0&&(e.properties.get(H).light=L),H}function y(M,w,L,b,H){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&H===Vi)&&(!M.frustumCulled||r.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld);let E=t.update(M),T=M.material;if(Array.isArray(T)){let D=E.groups;for(let B=0,G=D.length;B<G;B++){let W=D[B],X=T[W.materialIndex];if(X&&X.visible){let Q=g(M,X,b,H);M.onBeforeShadow(e,M,w,L,E,Q,W),e.renderBufferDirect(L,null,E,Q,M,W),M.onAfterShadow(e,M,w,L,E,Q,W)}}}else if(T.visible){let D=g(M,T,b,H);M.onBeforeShadow(e,M,w,L,E,D,null),e.renderBufferDirect(L,null,E,D,M,null),M.onAfterShadow(e,M,w,L,E,D,null)}}let F=M.children;for(let E=0,T=F.length;E<T;E++)y(F[E],w,L,b,H)}function S(M){M.target.removeEventListener("dispose",S);for(let w in h){let L=h[w],b=M.target.uuid;b in L&&(L[b].dispose(),delete L[b])}}this.render=function(M,w,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let b=e.getRenderTarget(),H=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),E=e.state;E.setBlending(Mr),E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let T=_!==Vi&&this.type===Vi,D=_===Vi&&this.type!==Vi;for(let B=0,G=M.length;B<G;B++){let W=M[B],X=W.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);let Q=X.getFrameExtents();if(a.multiply(Q),n.copy(X.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/Q.x),a.x=n.x*Q.x,X.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/Q.y),a.y=n.y*Q.y,X.mapSize.y=n.y)),X.map===null||T===!0||D===!0){let ie=this.type!==Vi?{minFilter:bi,magFilter:bi}:{};X.map!==null&&X.map.dispose(),X.map=new or(a.x,a.y,ie),X.map.texture.name=W.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let j=X.getViewportCount();for(let ie=0;ie<j;ie++){let ce=X.getViewport(ie);s.set(n.x*ce.x,n.y*ce.y,n.x*ce.z,n.y*ce.w),E.viewport(s),X.updateMatrices(W,ie),r=X.getFrustum(),y(w,L,X.camera,W,this.type)}X.isPointLightShadow!==!0&&this.type===Vi&&v(X,L),X.needsUpdate=!1}_=this.type,m.needsUpdate=!1,e.setRenderTarget(b,H,F)}}var Ng={[Ns]:Is,[Fs]:Bs,[Os]:ks,[_n]:zs,[Is]:Ns,[Bs]:Fs,[ks]:Os,[zs]:_n};function Ig(e,t){let i=new function(){let C=!1,N=new mt,Z=null,ee=new mt(0,0,0,0);return{setMask:function($){Z===$||C||(e.colorMask($,$,$,$),Z=$)},setLocked:function($){C=$},setClear:function($,te,ue,ye,Pe){Pe===!0&&($*=ye,te*=ye,ue*=ye),N.set($,te,ue,ye),ee.equals(N)===!1&&(e.clearColor($,te,ue,ye),ee.copy(N))},reset:function(){C=!1,Z=null,ee.set(-1,0,0,0)}}},r=new function(){let C=!1,N=!1,Z=null,ee=null,$=null;return{setReversed:function(te){if(N!==te){let ue=t.get("EXT_clip_control");N?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);let ye=$;$=null,this.setClear(ye)}N=te},getReversed:function(){return N},setTest:function(te){te?_e(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(te){Z===te||C||(e.depthMask(te),Z=te)},setFunc:function(te){if(N&&(te=Ng[te]),ee!==te){switch(te){case Ns:e.depthFunc(e.NEVER);break;case Is:e.depthFunc(e.ALWAYS);break;case Fs:e.depthFunc(e.LESS);break;case _n:e.depthFunc(e.LEQUAL);break;case Os:e.depthFunc(e.EQUAL);break;case zs:e.depthFunc(e.GEQUAL);break;case Bs:e.depthFunc(e.GREATER);break;case ks:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=te}},setLocked:function(te){C=te},setClear:function(te){$!==te&&(N&&(te=1-te),e.clearDepth(te),$=te)},reset:function(){C=!1,Z=null,ee=null,$=null,N=!1}}},a=new function(){let C=!1,N=null,Z=null,ee=null,$=null,te=null,ue=null,ye=null,Pe=null;return{setTest:function(Le){C||(Le?_e(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(Le){N===Le||C||(e.stencilMask(Le),N=Le)},setFunc:function(Le,ze,Oe){Z===Le&&ee===ze&&$===Oe||(e.stencilFunc(Le,ze,Oe),Z=Le,ee=ze,$=Oe)},setOp:function(Le,ze,Oe){te===Le&&ue===ze&&ye===Oe||(e.stencilOp(Le,ze,Oe),te=Le,ue=ze,ye=Oe)},setLocked:function(Le){C=Le},setClear:function(Le){Pe!==Le&&(e.clearStencil(Le),Pe=Le)},reset:function(){C=!1,N=null,Z=null,ee=null,$=null,te=null,ue=null,ye=null,Pe=null}}},n=new WeakMap,s=new WeakMap,o={},l={},h=new WeakMap,u=[],p=null,d=!1,f=null,c=null,x=null,m=null,_=null,v=null,g=null,y=new Xe(0,0,0),S=0,M=!1,w=null,L=null,b=null,H=null,F=null,E=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,D=0,B=e.getParameter(e.VERSION);B.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(B)[1]),T=D>=1):B.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),T=D>=2);let G=null,W={},X=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),j=new mt().fromArray(X),ie=new mt().fromArray(Q);function ce(C,N,Z,ee){let $=new Uint8Array(4),te=e.createTexture();e.bindTexture(C,te),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ue=0;ue<Z;ue++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(N,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,$):e.texImage2D(N+ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,$);return te}let le={};function _e(C){o[C]!==!0&&(e.enable(C),o[C]=!0)}function se(C){o[C]!==!1&&(e.disable(C),o[C]=!1)}le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_e(e.DEPTH_TEST),r.setFunc(_n),k(!1),I(Al),_e(e.CULL_FACE),O(Mr);let z={[Ua]:e.FUNC_ADD,[jd]:e.FUNC_SUBTRACT,[Yd]:e.FUNC_REVERSE_SUBTRACT};z[qd]=e.MIN,z[Zd]=e.MAX;let R={[Jd]:e.ZERO,[Kd]:e.ONE,[Qd]:e.SRC_COLOR,[ep]:e.SRC_ALPHA,[sp]:e.SRC_ALPHA_SATURATE,[ap]:e.DST_COLOR,[ip]:e.DST_ALPHA,[$d]:e.ONE_MINUS_SRC_COLOR,[tp]:e.ONE_MINUS_SRC_ALPHA,[np]:e.ONE_MINUS_DST_COLOR,[rp]:e.ONE_MINUS_DST_ALPHA,[op]:e.CONSTANT_COLOR,[lp]:e.ONE_MINUS_CONSTANT_COLOR,[hp]:e.CONSTANT_ALPHA,[up]:e.ONE_MINUS_CONSTANT_ALPHA};function O(C,N,Z,ee,$,te,ue,ye,Pe,Le){if(C!==Mr){if(d===!1&&(_e(e.BLEND),d=!0),C===Xd)$=$||N,te=te||Z,ue=ue||ee,N===c&&$===_||(e.blendEquationSeparate(z[N],z[$]),c=N,_=$),Z===x&&ee===m&&te===v&&ue===g||(e.blendFuncSeparate(R[Z],R[ee],R[te],R[ue]),x=Z,m=ee,v=te,g=ue),ye.equals(y)!==!1&&Pe===S||(e.blendColor(ye.r,ye.g,ye.b,Pe),y.copy(ye),S=Pe),f=C,M=!1;else if(C!==f||Le!==M){if(c===Ua&&_===Ua||(e.blendEquation(e.FUNC_ADD),c=Ua,_=Ua),Le)switch(C){case La:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Da:e.blendFunc(e.ONE,e.ONE);break;case Rl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Pl:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}else switch(C){case La:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Da:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Rl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Pl:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}x=null,m=null,v=null,g=null,y.set(0,0,0),S=0,f=C,M=Le}}else d===!0&&(se(e.BLEND),d=!1)}function k(C){w!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),w=C)}function I(C){C!==Gd?(_e(e.CULL_FACE),C!==L&&(C===Al?e.cullFace(e.BACK):C===Wd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):se(e.CULL_FACE),L=C}function V(C,N,Z){C?(_e(e.POLYGON_OFFSET_FILL),H===N&&F===Z||(e.polygonOffset(N,Z),H=N,F=Z)):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:a},enable:_e,disable:se,bindFramebuffer:function(C,N){return l[C]!==N&&(e.bindFramebuffer(C,N),l[C]=N,C===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=N),C===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=N),!0)},drawBuffers:function(C,N){let Z=u,ee=!1;if(C){Z=h.get(N),Z===void 0&&(Z=[],h.set(N,Z));let $=C.textures;if(Z.length!==$.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let te=0,ue=$.length;te<ue;te++)Z[te]=e.COLOR_ATTACHMENT0+te;Z.length=$.length,ee=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ee=!0);ee&&e.drawBuffers(Z)},useProgram:function(C){return p!==C&&(e.useProgram(C),p=C,!0)},setBlending:O,setMaterial:function(C,N){C.side===Hi?se(e.CULL_FACE):_e(e.CULL_FACE);let Z=C.side===ai;N&&(Z=!Z),k(Z),C.blending===La&&C.transparent===!1?O(Mr):O(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),i.setMask(C.colorWrite);let ee=C.stencilWrite;a.setTest(ee),ee&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),V(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:k,setCullFace:I,setLineWidth:function(C){C!==b&&(T&&e.lineWidth(C),b=C)},setPolygonOffset:V,setScissorTest:function(C){C?_e(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(C){C===void 0&&(C=e.TEXTURE0+E-1),G!==C&&(e.activeTexture(C),G=C)},bindTexture:function(C,N,Z){Z===void 0&&(Z=G===null?e.TEXTURE0+E-1:G);let ee=W[Z];ee===void 0&&(ee={type:void 0,texture:void 0},W[Z]=ee),ee.type===C&&ee.texture===N||(G!==Z&&(e.activeTexture(Z),G=Z),e.bindTexture(C,N||le[C]),ee.type=C,ee.texture=N)},unbindTexture:function(){let C=W[G];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},updateUBOMapping:function(C,N){let Z=s.get(N);Z===void 0&&(Z=new WeakMap,s.set(N,Z));let ee=Z.get(C);ee===void 0&&(ee=e.getUniformBlockIndex(N,C.name),Z.set(C,ee))},uniformBlockBinding:function(C,N){let Z=s.get(N).get(C);n.get(N)!==Z&&(e.uniformBlockBinding(N,Z,C.__bindingPointIndex),n.set(N,Z))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},scissor:function(C){j.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),j.copy(C))},viewport:function(C){ie.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),ie.copy(C))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),o={},G=null,W={},l={},h=new WeakMap,u=[],p=null,d=!1,f=null,c=null,x=null,m=null,_=null,v=null,g=null,y=new Xe(0,0,0),S=0,M=!1,w=null,L=null,b=null,H=null,F=null,j.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),i.reset(),r.reset(),a.reset()}}}function Fg(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new me,u=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(z,R){return f?new OffscreenCanvas(z,R):wn("canvas")}function x(z,R,O){let k=1,I=se(z);if((I.width>O||I.height>O)&&(k=O/Math.max(I.width,I.height)),k<1){if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let V=Math.floor(k*I.width),C=Math.floor(k*I.height);p===void 0&&(p=c(V,C));let N=R?c(V,C):p;return N.width=V,N.height=C,N.getContext("2d").drawImage(z,0,0,V,C),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+V+"x"+C+")."),N}return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),z}return z}function m(z){return z.generateMipmaps}function _(z){e.generateMipmap(z)}function v(z){return z.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?e.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function g(z,R,O,k,I=!1){if(z!==null){if(e[z]!==void 0)return e[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let V=R;if(R===e.RED&&(O===e.FLOAT&&(V=e.R32F),O===e.HALF_FLOAT&&(V=e.R16F),O===e.UNSIGNED_BYTE&&(V=e.R8)),R===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(V=e.R8UI),O===e.UNSIGNED_SHORT&&(V=e.R16UI),O===e.UNSIGNED_INT&&(V=e.R32UI),O===e.BYTE&&(V=e.R8I),O===e.SHORT&&(V=e.R16I),O===e.INT&&(V=e.R32I)),R===e.RG&&(O===e.FLOAT&&(V=e.RG32F),O===e.HALF_FLOAT&&(V=e.RG16F),O===e.UNSIGNED_BYTE&&(V=e.RG8)),R===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(V=e.RG8UI),O===e.UNSIGNED_SHORT&&(V=e.RG16UI),O===e.UNSIGNED_INT&&(V=e.RG32UI),O===e.BYTE&&(V=e.RG8I),O===e.SHORT&&(V=e.RG16I),O===e.INT&&(V=e.RG32I)),R===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(V=e.RGB8UI),O===e.UNSIGNED_SHORT&&(V=e.RGB16UI),O===e.UNSIGNED_INT&&(V=e.RGB32UI),O===e.BYTE&&(V=e.RGB8I),O===e.SHORT&&(V=e.RGB16I),O===e.INT&&(V=e.RGB32I)),R===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),O===e.UNSIGNED_INT&&(V=e.RGBA32UI),O===e.BYTE&&(V=e.RGBA8I),O===e.SHORT&&(V=e.RGBA16I),O===e.INT&&(V=e.RGBA32I)),R===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),R===e.RGBA){let C=I?bn:ct.getTransfer(k);O===e.FLOAT&&(V=e.RGBA32F),O===e.HALF_FLOAT&&(V=e.RGBA16F),O===e.UNSIGNED_BYTE&&(V=C===vt?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return V!==e.R16F&&V!==e.R32F&&V!==e.RG16F&&V!==e.RG32F&&V!==e.RGBA16F&&V!==e.RGBA32F||t.get("EXT_color_buffer_float"),V}function y(z,R){let O;return z?R===null||R===br||R===Oa?O=e.DEPTH24_STENCIL8:R===Xi?O=e.DEPTH32F_STENCIL8:R===Ia&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===br||R===Oa?O=e.DEPTH_COMPONENT24:R===Xi?O=e.DEPTH_COMPONENT32F:R===Ia&&(O=e.DEPTH_COMPONENT16),O}function S(z,R){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==bi&&z.minFilter!==Wi?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function M(z){let R=z.target;R.removeEventListener("dispose",M),(function(O){let k=r.get(O);if(k.__webglInit===void 0)return;let I=O.source,V=d.get(I);if(V){let C=V[k.__cacheKey];C.usedTimes--,C.usedTimes===0&&L(O),Object.keys(V).length===0&&d.delete(I)}r.remove(O)})(R),R.isVideoTexture&&u.delete(R)}function w(z){let R=z.target;R.removeEventListener("dispose",w),(function(O){let k=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(k.__webglFramebuffer[V]))for(let C=0;C<k.__webglFramebuffer[V].length;C++)e.deleteFramebuffer(k.__webglFramebuffer[V][C]);else e.deleteFramebuffer(k.__webglFramebuffer[V]);k.__webglDepthbuffer&&e.deleteRenderbuffer(k.__webglDepthbuffer[V])}else{if(Array.isArray(k.__webglFramebuffer))for(let V=0;V<k.__webglFramebuffer.length;V++)e.deleteFramebuffer(k.__webglFramebuffer[V]);else e.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&e.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&e.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let V=0;V<k.__webglColorRenderbuffer.length;V++)k.__webglColorRenderbuffer[V]&&e.deleteRenderbuffer(k.__webglColorRenderbuffer[V]);k.__webglDepthRenderbuffer&&e.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let I=O.textures;for(let V=0,C=I.length;V<C;V++){let N=r.get(I[V]);N.__webglTexture&&(e.deleteTexture(N.__webglTexture),s.memory.textures--),r.remove(I[V])}r.remove(O)})(R)}function L(z){let R=r.get(z);e.deleteTexture(R.__webglTexture);let O=z.source;delete d.get(O)[R.__cacheKey],s.memory.textures--}let b=0;function H(z,R){let O=r.get(z);if(z.isVideoTexture&&(function(k){let I=s.render.frame;u.get(k)!==I&&(u.set(k,I),k.update())})(z),z.isRenderTargetTexture===!1&&z.version>0&&O.__version!==z.version){let k=z.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void G(O,z,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}i.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+R)}let F={[Gi]:e.REPEAT,[Na]:e.CLAMP_TO_EDGE,[Ws]:e.MIRRORED_REPEAT},E={[bi]:e.NEAREST,[yp]:e.NEAREST_MIPMAP_NEAREST,[yn]:e.NEAREST_MIPMAP_LINEAR,[Wi]:e.LINEAR,[Xs]:e.LINEAR_MIPMAP_NEAREST,[Wr]:e.LINEAR_MIPMAP_LINEAR},T={[Rp]:e.NEVER,[Ip]:e.ALWAYS,[Pp]:e.LESS,[fh]:e.LEQUAL,[Lp]:e.EQUAL,[Np]:e.GEQUAL,[Dp]:e.GREATER,[Up]:e.NOTEQUAL};function D(z,R){if(R.type!==Xi||t.has("OES_texture_float_linear")!==!1||R.magFilter!==Wi&&R.magFilter!==Xs&&R.magFilter!==yn&&R.magFilter!==Wr&&R.minFilter!==Wi&&R.minFilter!==Xs&&R.minFilter!==yn&&R.minFilter!==Wr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(z,e.TEXTURE_WRAP_S,F[R.wrapS]),e.texParameteri(z,e.TEXTURE_WRAP_T,F[R.wrapT]),z!==e.TEXTURE_3D&&z!==e.TEXTURE_2D_ARRAY||e.texParameteri(z,e.TEXTURE_WRAP_R,F[R.wrapR]),e.texParameteri(z,e.TEXTURE_MAG_FILTER,E[R.magFilter]),e.texParameteri(z,e.TEXTURE_MIN_FILTER,E[R.minFilter]),R.compareFunction&&(e.texParameteri(z,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(z,e.TEXTURE_COMPARE_FUNC,T[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===bi||R.minFilter!==yn&&R.minFilter!==Wr||R.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(z,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,a.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function B(z,R){let O=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",M));let k=R.source,I=d.get(k);I===void 0&&(I={},d.set(k,I));let V=(function(C){let N=[];return N.push(C.wrapS),N.push(C.wrapT),N.push(C.wrapR||0),N.push(C.magFilter),N.push(C.minFilter),N.push(C.anisotropy),N.push(C.internalFormat),N.push(C.format),N.push(C.type),N.push(C.generateMipmaps),N.push(C.premultiplyAlpha),N.push(C.flipY),N.push(C.unpackAlignment),N.push(C.colorSpace),N.join()})(R);if(V!==z.__cacheKey){I[V]===void 0&&(I[V]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,O=!0),I[V].usedTimes++;let C=I[z.__cacheKey];C!==void 0&&(I[z.__cacheKey].usedTimes--,C.usedTimes===0&&L(R)),z.__cacheKey=V,z.__webglTexture=I[V].texture}return O}function G(z,R,O){let k=e.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(k=e.TEXTURE_2D_ARRAY),R.isData3DTexture&&(k=e.TEXTURE_3D);let I=B(z,R),V=R.source;i.bindTexture(k,z.__webglTexture,e.TEXTURE0+O);let C=r.get(V);if(V.version!==C.__version||I===!0){i.activeTexture(e.TEXTURE0+O);let N=ct.getPrimaries(ct.workingColorSpace),Z=R.colorSpace===Sr?null:ct.getPrimaries(R.colorSpace),ee=R.colorSpace===Sr||N===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let $=x(R.image,!1,a.maxTextureSize);$=_e(R,$);let te=n.convert(R.format,R.colorSpace),ue=n.convert(R.type),ye,Pe=g(R.internalFormat,te,ue,R.colorSpace,R.isVideoTexture);D(k,R);let Le=R.mipmaps,ze=R.isVideoTexture!==!0,Oe=C.__version===void 0||I===!0,Ke=V.dataReady,He=S(R,$);if(R.isDepthTexture)Pe=y(R.format===Xr,R.type),Oe&&(ze?i.texStorage2D(e.TEXTURE_2D,1,Pe,$.width,$.height):i.texImage2D(e.TEXTURE_2D,0,Pe,$.width,$.height,0,te,ue,null));else if(R.isDataTexture)if(Le.length>0){ze&&Oe&&i.texStorage2D(e.TEXTURE_2D,He,Pe,Le[0].width,Le[0].height);for(let De=0,We=Le.length;De<We;De++)ye=Le[De],ze?Ke&&i.texSubImage2D(e.TEXTURE_2D,De,0,0,ye.width,ye.height,te,ue,ye.data):i.texImage2D(e.TEXTURE_2D,De,Pe,ye.width,ye.height,0,te,ue,ye.data);R.generateMipmaps=!1}else ze?(Oe&&i.texStorage2D(e.TEXTURE_2D,He,Pe,$.width,$.height),Ke&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,$.width,$.height,te,ue,$.data)):i.texImage2D(e.TEXTURE_2D,0,Pe,$.width,$.height,0,te,ue,$.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ze&&Oe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,He,Pe,Le[0].width,Le[0].height,$.depth);for(let De=0,We=Le.length;De<We;De++)if(ye=Le[De],R.format!==Pi)if(te!==null)if(ze){if(Ke)if(R.layerUpdates.size>0){let qe=Eu(ye.width,ye.height,R.format,R.type);for(let $e of R.layerUpdates){let Ae=ye.data.subarray($e*qe/ye.data.BYTES_PER_ELEMENT,($e+1)*qe/ye.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,De,0,0,$e,ye.width,ye.height,1,te,Ae)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,De,0,0,0,ye.width,ye.height,$.depth,te,ye.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,De,Pe,ye.width,ye.height,$.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?Ke&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,De,0,0,0,ye.width,ye.height,$.depth,te,ue,ye.data):i.texImage3D(e.TEXTURE_2D_ARRAY,De,Pe,ye.width,ye.height,$.depth,0,te,ue,ye.data)}else{ze&&Oe&&i.texStorage2D(e.TEXTURE_2D,He,Pe,Le[0].width,Le[0].height);for(let De=0,We=Le.length;De<We;De++)ye=Le[De],R.format!==Pi?te!==null?ze?Ke&&i.compressedTexSubImage2D(e.TEXTURE_2D,De,0,0,ye.width,ye.height,te,ye.data):i.compressedTexImage2D(e.TEXTURE_2D,De,Pe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?Ke&&i.texSubImage2D(e.TEXTURE_2D,De,0,0,ye.width,ye.height,te,ue,ye.data):i.texImage2D(e.TEXTURE_2D,De,Pe,ye.width,ye.height,0,te,ue,ye.data)}else if(R.isDataArrayTexture)if(ze){if(Oe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,He,Pe,$.width,$.height,$.depth),Ke)if(R.layerUpdates.size>0){let De=Eu($.width,$.height,R.format,R.type);for(let We of R.layerUpdates){let qe=$.data.subarray(We*De/$.data.BYTES_PER_ELEMENT,(We+1)*De/$.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,We,$.width,$.height,1,te,ue,qe)}R.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,te,ue,$.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Pe,$.width,$.height,$.depth,0,te,ue,$.data);else if(R.isData3DTexture)ze?(Oe&&i.texStorage3D(e.TEXTURE_3D,He,Pe,$.width,$.height,$.depth),Ke&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,te,ue,$.data)):i.texImage3D(e.TEXTURE_3D,0,Pe,$.width,$.height,$.depth,0,te,ue,$.data);else if(R.isFramebufferTexture){if(Oe)if(ze)i.texStorage2D(e.TEXTURE_2D,He,Pe,$.width,$.height);else{let De=$.width,We=$.height;for(let qe=0;qe<He;qe++)i.texImage2D(e.TEXTURE_2D,qe,Pe,De,We,0,te,ue,null),De>>=1,We>>=1}}else if(Le.length>0){if(ze&&Oe){let De=se(Le[0]);i.texStorage2D(e.TEXTURE_2D,He,Pe,De.width,De.height)}for(let De=0,We=Le.length;De<We;De++)ye=Le[De],ze?Ke&&i.texSubImage2D(e.TEXTURE_2D,De,0,0,te,ue,ye):i.texImage2D(e.TEXTURE_2D,De,Pe,te,ue,ye);R.generateMipmaps=!1}else if(ze){if(Oe){let De=se($);i.texStorage2D(e.TEXTURE_2D,He,Pe,De.width,De.height)}Ke&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,te,ue,$)}else i.texImage2D(e.TEXTURE_2D,0,Pe,te,ue,$);m(R)&&_(k),C.__version=V.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function W(z,R,O,k,I,V){let C=n.convert(O.format,O.colorSpace),N=n.convert(O.type),Z=g(O.internalFormat,C,N,O.colorSpace),ee=r.get(R),$=r.get(O);if($.__renderTarget=R,!ee.__hasExternalTextures){let te=Math.max(1,R.width>>V),ue=Math.max(1,R.height>>V);I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?i.texImage3D(I,V,Z,te,ue,R.depth,0,C,N,null):i.texImage2D(I,V,Z,te,ue,0,C,N,null)}i.bindFramebuffer(e.FRAMEBUFFER,z),le(R)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,k,I,$.__webglTexture,0,ce(R)):(I===e.TEXTURE_2D||I>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,k,I,$.__webglTexture,V),i.bindFramebuffer(e.FRAMEBUFFER,null)}function X(z,R,O){if(e.bindRenderbuffer(e.RENDERBUFFER,z),R.depthBuffer){let k=R.depthTexture,I=k&&k.isDepthTexture?k.type:null,V=y(R.stencilBuffer,I),C=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,N=ce(R);le(R)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,N,V,R.width,R.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,N,V,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,V,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,C,e.RENDERBUFFER,z)}else{let k=R.textures;for(let I=0;I<k.length;I++){let V=k[I],C=n.convert(V.format,V.colorSpace),N=n.convert(V.type),Z=g(V.internalFormat,C,N,V.colorSpace),ee=ce(R);O&&le(R)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,Z,R.width,R.height):le(R)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ee,Z,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,Z,R.width,R.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Q(z){let R=r.get(z),O=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let k=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),k){let I=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,k.removeEventListener("dispose",I)};k.addEventListener("dispose",I),R.__depthDisposeCallback=I}R.__boundDepthTexture=k}if(z.depthTexture&&!R.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(k,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,k),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=r.get(I.depthTexture);V.__renderTarget=I,V.__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),H(I.depthTexture,0);let C=V.__webglTexture,N=ce(I);if(I.depthTexture.format===za)le(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,C,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,C,0);else{if(I.depthTexture.format!==Xr)throw new Error("Unknown depthTexture format");le(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,C,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,C,0)}})(R.__webglFramebuffer,z)}else if(O){R.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(i.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer[k]),R.__webglDepthbuffer[k]===void 0)R.__webglDepthbuffer[k]=e.createRenderbuffer(),X(R.__webglDepthbuffer[k],z,!1);else{let I=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=R.__webglDepthbuffer[k];e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,I,e.RENDERBUFFER,V)}}else if(i.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=e.createRenderbuffer(),X(R.__webglDepthbuffer,z,!1);else{let k=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,I=R.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,I),e.framebufferRenderbuffer(e.FRAMEBUFFER,k,e.RENDERBUFFER,I)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let j=[],ie=[];function ce(z){return Math.min(a.maxSamples,z.samples)}function le(z){let R=r.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function _e(z,R){let O=z.colorSpace,k=z.format,I=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||O!==jr&&O!==Sr&&(ct.getTransfer(O)===vt?k===Pi&&I===sr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),R}function se(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=function(){let z=b;return z>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+a.maxTextures),b+=1,z},this.resetTextureUnits=function(){b=0},this.setTexture2D=H,this.setTexture2DArray=function(z,R){let O=r.get(z);z.version>0&&O.__version!==z.version?G(O,z,R):i.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+R)},this.setTexture3D=function(z,R){let O=r.get(z);z.version>0&&O.__version!==z.version?G(O,z,R):i.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+R)},this.setTextureCube=function(z,R){let O=r.get(z);z.version>0&&O.__version!==z.version?(function(k,I,V){if(I.image.length!==6)return;let C=B(k,I),N=I.source;i.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+V);let Z=r.get(N);if(N.version!==Z.__version||C===!0){i.activeTexture(e.TEXTURE0+V);let ee=ct.getPrimaries(ct.workingColorSpace),$=I.colorSpace===Sr?null:ct.getPrimaries(I.colorSpace),te=I.colorSpace===Sr||ee===$?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ue=I.isCompressedTexture||I.image[0].isCompressedTexture,ye=I.image[0]&&I.image[0].isDataTexture,Pe=[];for(let Ae=0;Ae<6;Ae++)Pe[Ae]=ue||ye?ye?I.image[Ae].image:I.image[Ae]:x(I.image[Ae],!0,a.maxCubemapSize),Pe[Ae]=_e(I,Pe[Ae]);let Le=Pe[0],ze=n.convert(I.format,I.colorSpace),Oe=n.convert(I.type),Ke=g(I.internalFormat,ze,Oe,I.colorSpace),He=I.isVideoTexture!==!0,De=Z.__version===void 0||C===!0,We=N.dataReady,qe,$e=S(I,Le);if(D(e.TEXTURE_CUBE_MAP,I),ue){He&&De&&i.texStorage2D(e.TEXTURE_CUBE_MAP,$e,Ke,Le.width,Le.height);for(let Ae=0;Ae<6;Ae++){qe=Pe[Ae].mipmaps;for(let ft=0;ft<qe.length;ft++){let at=qe[ft];I.format!==Pi?ze!==null?He?We&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,at.width,at.height,ze,at.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,Ke,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,at.width,at.height,ze,Oe,at.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,Ke,at.width,at.height,0,ze,Oe,at.data)}}}else{if(qe=I.mipmaps,He&&De){qe.length>0&&$e++;let Ae=se(Pe[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,$e,Ke,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(ye){He?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Pe[Ae].width,Pe[Ae].height,ze,Oe,Pe[Ae].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ke,Pe[Ae].width,Pe[Ae].height,0,ze,Oe,Pe[Ae].data);for(let ft=0;ft<qe.length;ft++){let at=qe[ft].image[Ae].image;He?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,at.width,at.height,ze,Oe,at.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,Ke,at.width,at.height,0,ze,Oe,at.data)}}else{He?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ze,Oe,Pe[Ae]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ke,ze,Oe,Pe[Ae]);for(let ft=0;ft<qe.length;ft++){let at=qe[ft];He?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,ze,Oe,at.image[Ae]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,Ke,ze,Oe,at.image[Ae])}}}m(I)&&_(e.TEXTURE_CUBE_MAP),Z.__version=N.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version})(O,z,R):i.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+R)},this.rebindTextures=function(z,R,O){let k=r.get(z);R!==void 0&&W(k.__webglFramebuffer,z,z.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&Q(z)},this.setupRenderTarget=function(z){let R=z.texture,O=r.get(z),k=r.get(R);z.addEventListener("dispose",w);let I=z.textures,V=z.isWebGLCubeRenderTarget===!0,C=I.length>1;if(C||(k.__webglTexture===void 0&&(k.__webglTexture=e.createTexture()),k.__version=R.version,s.memory.textures++),V){O.__webglFramebuffer=[];for(let N=0;N<6;N++)if(R.mipmaps&&R.mipmaps.length>0){O.__webglFramebuffer[N]=[];for(let Z=0;Z<R.mipmaps.length;Z++)O.__webglFramebuffer[N][Z]=e.createFramebuffer()}else O.__webglFramebuffer[N]=e.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){O.__webglFramebuffer=[];for(let N=0;N<R.mipmaps.length;N++)O.__webglFramebuffer[N]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(C)for(let N=0,Z=I.length;N<Z;N++){let ee=r.get(I[N]);ee.__webglTexture===void 0&&(ee.__webglTexture=e.createTexture(),s.memory.textures++)}if(z.samples>0&&le(z)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let N=0;N<I.length;N++){let Z=I[N];O.__webglColorRenderbuffer[N]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[N]);let ee=n.convert(Z.format,Z.colorSpace),$=n.convert(Z.type),te=g(Z.internalFormat,ee,$,Z.colorSpace,z.isXRRenderTarget===!0),ue=ce(z);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,te,z.width,z.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.RENDERBUFFER,O.__webglColorRenderbuffer[N])}e.bindRenderbuffer(e.RENDERBUFFER,null),z.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),X(O.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(V){i.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture),D(e.TEXTURE_CUBE_MAP,R);for(let N=0;N<6;N++)if(R.mipmaps&&R.mipmaps.length>0)for(let Z=0;Z<R.mipmaps.length;Z++)W(O.__webglFramebuffer[N][Z],z,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,Z);else W(O.__webglFramebuffer[N],z,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);m(R)&&_(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(C){for(let N=0,Z=I.length;N<Z;N++){let ee=I[N],$=r.get(ee);i.bindTexture(e.TEXTURE_2D,$.__webglTexture),D(e.TEXTURE_2D,ee),W(O.__webglFramebuffer,z,ee,e.COLOR_ATTACHMENT0+N,e.TEXTURE_2D,0),m(ee)&&_(e.TEXTURE_2D)}i.unbindTexture()}else{let N=e.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(N=z.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(N,k.__webglTexture),D(N,R),R.mipmaps&&R.mipmaps.length>0)for(let Z=0;Z<R.mipmaps.length;Z++)W(O.__webglFramebuffer[Z],z,R,e.COLOR_ATTACHMENT0,N,Z);else W(O.__webglFramebuffer,z,R,e.COLOR_ATTACHMENT0,N,0);m(R)&&_(N),i.unbindTexture()}z.depthBuffer&&Q(z)},this.updateRenderTargetMipmap=function(z){let R=z.textures;for(let O=0,k=R.length;O<k;O++){let I=R[O];if(m(I)){let V=v(z),C=r.get(I).__webglTexture;i.bindTexture(V,C),_(V),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(z){if(z.samples>0){if(le(z)===!1){let R=z.textures,O=z.width,k=z.height,I=e.COLOR_BUFFER_BIT,V=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,C=r.get(z),N=R.length>1;if(N)for(let Z=0;Z<R.length;Z++)i.bindFramebuffer(e.FRAMEBUFFER,C.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,C.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,C.__webglFramebuffer);for(let Z=0;Z<R.length;Z++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(I|=e.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(I|=e.STENCIL_BUFFER_BIT)),N){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,C.__webglColorRenderbuffer[Z]);let ee=r.get(R[Z]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,O,k,0,0,O,k,I,e.NEAREST),l===!0&&(j.length=0,ie.length=0,j.push(e.COLOR_ATTACHMENT0+Z),z.depthBuffer&&z.resolveDepthBuffer===!1&&(j.push(V),ie.push(V),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ie)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,j))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),N)for(let Z=0;Z<R.length;Z++){i.bindFramebuffer(e.FRAMEBUFFER,C.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,C.__webglColorRenderbuffer[Z]);let ee=r.get(R[Z]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.TEXTURE_2D,ee,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,C.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let R=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=W,this.useMultisampledRTT=le}function Og(e,t){return{convert:function(i,r=Sr){let a,n=ct.getTransfer(r);if(i===sr)return e.UNSIGNED_BYTE;if(i===Ys)return e.UNSIGNED_SHORT_4_4_4_4;if(i===qs)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Nl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Dl)return e.BYTE;if(i===Ul)return e.SHORT;if(i===Ia)return e.UNSIGNED_SHORT;if(i===js)return e.INT;if(i===br)return e.UNSIGNED_INT;if(i===Xi)return e.FLOAT;if(i===Fa)return e.HALF_FLOAT;if(i===Mp)return e.ALPHA;if(i===bp)return e.RGB;if(i===Pi)return e.RGBA;if(i===Sp)return e.LUMINANCE;if(i===wp)return e.LUMINANCE_ALPHA;if(i===za)return e.DEPTH_COMPONENT;if(i===Xr)return e.DEPTH_STENCIL;if(i===Il)return e.RED;if(i===Zs)return e.RED_INTEGER;if(i===Ep)return e.RG;if(i===Fl)return e.RG_INTEGER;if(i===Ol)return e.RGBA_INTEGER;if(i===Js||i===Ks||i===Qs||i===$s)if(n===vt){if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===Js)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$s)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=t.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===Js)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ks)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$s)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===zl||i===Bl||i===kl||i===Vl){if(a=t.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===zl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Hl||i===Gl||i===Wl){if(a=t.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Hl||i===Gl)return n===vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Wl)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===Xl||i===jl||i===Yl||i===ql||i===Zl||i===Jl||i===Kl||i===Ql||i===$l||i===eh||i===th||i===ih||i===rh||i===ah){if(a=t.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===Xl)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yl)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eh)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rh)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ah)return n===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===eo||i===nh||i===sh){if(a=t.get("EXT_texture_compression_bptc"),a===null)return null;if(i===eo)return n===vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===Tp||i===oh||i===lh||i===hh){if(a=t.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===eo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===Oa?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}}}var zg={type:"move"},il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let c of e.hand.values()){let x=t.getJointPose(c,i),m=this._getHandJoint(l,c);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,f=.005;l.inputState.pinching&&p>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ui;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new pi;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vr({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kg=class extends Zr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,u=null,p=null,d=null,f=null,c=new Bg,x=t.getContextAttributes(),m=null,_=null,v=[],g=[],y=new me,S=null,M=new ni;M.viewport=new mt;let w=new ni;w.viewport=new mt;let L=[M,w],b=new im,H=null,F=null;function E(j){let ie=g.indexOf(j.inputSource);if(ie===-1)return;let ce=v[ie];ce!==void 0&&(ce.update(j.inputSource,j.frame,l||n),ce.dispatchEvent({type:j.type,data:j.inputSource}))}function T(){r.removeEventListener("select",E),r.removeEventListener("selectstart",E),r.removeEventListener("selectend",E),r.removeEventListener("squeeze",E),r.removeEventListener("squeezestart",E),r.removeEventListener("squeezeend",E),r.removeEventListener("end",T),r.removeEventListener("inputsourceschange",D);for(let j=0;j<v.length;j++){let ie=g[j];ie!==null&&(g[j]=null,v[j].disconnect(ie))}H=null,F=null,c.reset(),e.setRenderTarget(m),d=null,p=null,u=null,r=null,_=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}function D(j){for(let ie=0;ie<j.removed.length;ie++){let ce=j.removed[ie],le=g.indexOf(ce);le>=0&&(g[le]=null,v[le].disconnect(ce))}for(let ie=0;ie<j.added.length;ie++){let ce=j.added[ie],le=g.indexOf(ce);if(le===-1){for(let se=0;se<v.length;se++){if(se>=g.length){g.push(ce),le=se;break}if(g[se]===null){g[se]=ce,le=se;break}}if(le===-1)break}let _e=v[le];_e&&_e.connect(ce)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=v[j];return ie===void 0&&(ie=new il,v[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=v[j];return ie===void 0&&(ie=new il,v[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=v[j];return ie===void 0&&(ie=new il,v[j]=ie),ie.getHandSpace()},this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",E),r.addEventListener("selectstart",E),r.addEventListener("selectend",E),r.addEventListener("squeeze",E),r.addEventListener("squeezestart",E),r.addEventListener("squeezeend",E),r.addEventListener("end",T),r.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let ie=null,ce=null,le=null;x.depth&&(le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?Xr:za,ce=x.stencil?Oa:br);let _e={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:a};u=new XRWebGLBinding(r,t),p=u.createProjectionLayer(_e),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new or(p.textureWidth,p.textureHeight,{format:Pi,type:sr,depthTexture:new Kh(p.textureWidth,p.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}else{let ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new or(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Q.setContext(r),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};let B=new U,G=new U;function W(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ie=j.near,ce=j.far;c.texture!==null&&(c.depthNear>0&&(ie=c.depthNear),c.depthFar>0&&(ce=c.depthFar)),b.near=w.near=M.near=ie,b.far=w.far=M.far=ce,H===b.near&&F===b.far||(r.updateRenderState({depthNear:b.near,depthFar:b.far}),H=b.near,F=b.far),M.layers.mask=2|j.layers.mask,w.layers.mask=4|j.layers.mask,b.layers.mask=M.layers.mask|w.layers.mask;let le=j.parent,_e=b.cameras;W(b,le);for(let se=0;se<_e.length;se++)W(_e[se],le);_e.length===2?(function(se,z,R){B.setFromMatrixPosition(z.matrixWorld),G.setFromMatrixPosition(R.matrixWorld);let O=B.distanceTo(G),k=z.projectionMatrix.elements,I=R.projectionMatrix.elements,V=k[14]/(k[10]-1),C=k[14]/(k[10]+1),N=(k[9]+1)/k[5],Z=(k[9]-1)/k[5],ee=(k[8]-1)/k[0],$=(I[8]+1)/I[0],te=V*ee,ue=V*$,ye=O/(-ee+$),Pe=ye*-ee;if(z.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Pe),se.translateZ(ye),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),k[10]===-1)se.projectionMatrix.copy(z.projectionMatrix),se.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Le=V+ye,ze=C+ye,Oe=te-Pe,Ke=ue+(O-Pe),He=N*C/ze*Le,De=Z*C/ze*Le;se.projectionMatrix.makePerspective(Oe,Ke,He,De,Le,ze),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}})(b,M,w):b.projectionMatrix.copy(M.projectionMatrix),(function(se,z,R){R===null?se.matrix.copy(z.matrixWorld):(se.matrix.copy(R.matrixWorld),se.matrix.invert(),se.matrix.multiply(z.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(z.projectionMatrix),se.projectionMatrixInverse.copy(z.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=2*Ba*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)})(j,b,le)},this.getCamera=function(){return b},this.getFoveation=function(){if(p!==null||d!==null)return o},this.setFoveation=function(j){o=j,p!==null&&(p.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(b)};let X=null,Q=new Tu;Q.setAnimationLoop((function(j,ie){if(h=ie.getViewerPose(l||n),f=ie,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let le=!1;ce.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let se=0;se<ce.length;se++){let z=ce[se],R=null;if(d!==null)R=d.getViewport(z);else{let k=u.getViewSubImage(p,z);R=k.viewport,se===0&&(e.setRenderTargetTextures(_,k.colorTexture,p.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(_))}let O=L[se];O===void 0&&(O=new ni,O.layers.enable(se),O.viewport=new mt,L[se]=O),O.matrix.fromArray(z.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(z.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(R.x,R.y,R.width,R.height),se===0&&(b.matrix.copy(O.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(O)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let se=u.getDepthInformation(ce[0]);se&&se.isValid&&se.texture&&c.init(e,se,r.renderState)}}for(let ce=0;ce<v.length;ce++){let le=g[ce],_e=v[ce];le!==null&&_e!==void 0&&_e.update(le,ie,l||n)}X&&X(j,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),f=null})),this.setAnimationLoop=function(j){X=j},this.dispose=function(){}}},Nr=new mr,Vg=new ot;function Hg(e,t){function i(a,n){a.matrixAutoUpdate===!0&&a.updateMatrix(),n.value.copy(a.matrix)}function r(a,n){a.opacity.value=n.opacity,n.color&&a.diffuse.value.copy(n.color),n.emissive&&a.emissive.value.copy(n.emissive).multiplyScalar(n.emissiveIntensity),n.map&&(a.map.value=n.map,i(n.map,a.mapTransform)),n.alphaMap&&(a.alphaMap.value=n.alphaMap,i(n.alphaMap,a.alphaMapTransform)),n.bumpMap&&(a.bumpMap.value=n.bumpMap,i(n.bumpMap,a.bumpMapTransform),a.bumpScale.value=n.bumpScale,n.side===ai&&(a.bumpScale.value*=-1)),n.normalMap&&(a.normalMap.value=n.normalMap,i(n.normalMap,a.normalMapTransform),a.normalScale.value.copy(n.normalScale),n.side===ai&&a.normalScale.value.negate()),n.displacementMap&&(a.displacementMap.value=n.displacementMap,i(n.displacementMap,a.displacementMapTransform),a.displacementScale.value=n.displacementScale,a.displacementBias.value=n.displacementBias),n.emissiveMap&&(a.emissiveMap.value=n.emissiveMap,i(n.emissiveMap,a.emissiveMapTransform)),n.specularMap&&(a.specularMap.value=n.specularMap,i(n.specularMap,a.specularMapTransform)),n.alphaTest>0&&(a.alphaTest.value=n.alphaTest);let s=t.get(n),o=s.envMap,l=s.envMapRotation;o&&(a.envMap.value=o,Nr.copy(l),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),a.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(Nr)),a.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,a.reflectivity.value=n.reflectivity,a.ior.value=n.ior,a.refractionRatio.value=n.refractionRatio),n.lightMap&&(a.lightMap.value=n.lightMap,a.lightMapIntensity.value=n.lightMapIntensity,i(n.lightMap,a.lightMapTransform)),n.aoMap&&(a.aoMap.value=n.aoMap,a.aoMapIntensity.value=n.aoMapIntensity,i(n.aoMap,a.aoMapTransform))}return{refreshFogUniforms:function(a,n){n.color.getRGB(a.fogColor.value,Bh(e)),n.isFog?(a.fogNear.value=n.near,a.fogFar.value=n.far):n.isFogExp2&&(a.fogDensity.value=n.density)},refreshMaterialUniforms:function(a,n,s,o,l){n.isMeshBasicMaterial||n.isMeshLambertMaterial?r(a,n):n.isMeshToonMaterial?(r(a,n),(function(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)})(a,n)):n.isMeshPhongMaterial?(r(a,n),(function(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)})(a,n)):n.isMeshStandardMaterial?(r(a,n),(function(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,i(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,i(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)})(a,n),n.isMeshPhysicalMaterial&&(function(h,u,p){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,i(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,i(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,i(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,i(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,i(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ai&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,i(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,i(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=p.texture,h.transmissionSamplerSize.value.set(p.width,p.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,i(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,i(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,i(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,i(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,i(u.specularIntensityMap,h.specularIntensityMapTransform))})(a,n,l)):n.isMeshMatcapMaterial?(r(a,n),(function(h,u){u.matcap&&(h.matcap.value=u.matcap)})(a,n)):n.isMeshDepthMaterial?r(a,n):n.isMeshDistanceMaterial?(r(a,n),(function(h,u){let p=t.get(u).light;h.referencePosition.value.setFromMatrixPosition(p.matrixWorld),h.nearDistance.value=p.shadow.camera.near,h.farDistance.value=p.shadow.camera.far})(a,n)):n.isMeshNormalMaterial?r(a,n):n.isLineBasicMaterial?((function(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,i(u.map,h.mapTransform))})(a,n),n.isLineDashedMaterial&&(function(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale})(a,n)):n.isPointsMaterial?(function(h,u,p,d){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*p,h.scale.value=.5*d,u.map&&(h.map.value=u.map,i(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,i(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)})(a,n,s,o):n.isSpriteMaterial?(function(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,i(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,i(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)})(a,n):n.isShadowMaterial?(a.color.value.copy(n.color),a.opacity.value=n.opacity):n.isShaderMaterial&&(n.uniformsNeedUpdate=!1)}}}function Gg(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(p,d,f,c){let x=p.value,m=d+"_"+f;if(c[m]===void 0)return c[m]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let _=c[m];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return c[m]=x,!0}else if(_.equals(x)===!1)return _.copy(x),!0}return!1}function h(p){let d={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(d.boundary=4,d.storage=4):p.isVector2?(d.boundary=8,d.storage=8):p.isVector3||p.isColor?(d.boundary=16,d.storage=12):p.isVector4?(d.boundary=16,d.storage=16):p.isMatrix3?(d.boundary=48,d.storage=48):p.isMatrix4?(d.boundary=64,d.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),d}function u(p){let d=p.target;d.removeEventListener("dispose",u);let f=s.indexOf(d.__bindingPointIndex);s.splice(f,1),e.deleteBuffer(a[d.id]),delete a[d.id],delete n[d.id]}return{bind:function(p,d){let f=d.program;r.uniformBlockBinding(p,f)},update:function(p,d){let f=a[p.id];f===void 0&&((function(m){let _=m.uniforms,v=0,g=16;for(let S=0,M=_.length;S<M;S++){let w=Array.isArray(_[S])?_[S]:[_[S]];for(let L=0,b=w.length;L<b;L++){let H=w[L],F=Array.isArray(H.value)?H.value:[H.value];for(let E=0,T=F.length;E<T;E++){let D=h(F[E]),B=v%g,G=B%D.boundary,W=B+G;v+=G,W!==0&&g-W<D.storage&&(v+=g-W),H.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=D.storage}}}let y=v%g;y>0&&(v+=g-y),m.__size=v,m.__cache={}})(p),f=(function(m){let _=(function(){for(let S=0;S<o;S++)if(s.indexOf(S)===-1)return s.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=_;let v=e.createBuffer(),g=m.__size,y=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,g,y),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,v),v})(p),a[p.id]=f,p.addEventListener("dispose",u));let c=d.program;r.updateUBOMapping(p,c);let x=t.render.frame;n[p.id]!==x&&((function(m){let _=a[m.id],v=m.uniforms,g=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let y=0,S=v.length;y<S;y++){let M=Array.isArray(v[y])?v[y]:[v[y]];for(let w=0,L=M.length;w<L;w++){let b=M[w];if(l(b,y,w,g)===!0){let H=b.__offset,F=Array.isArray(b.value)?b.value:[b.value],E=0;for(let T=0;T<F.length;T++){let D=F[T],B=h(D);typeof D=="number"||typeof D=="boolean"?(b.__data[0]=D,e.bufferSubData(e.UNIFORM_BUFFER,H+E,b.__data)):D.isMatrix3?(b.__data[0]=D.elements[0],b.__data[1]=D.elements[1],b.__data[2]=D.elements[2],b.__data[3]=0,b.__data[4]=D.elements[3],b.__data[5]=D.elements[4],b.__data[6]=D.elements[5],b.__data[7]=0,b.__data[8]=D.elements[6],b.__data[9]=D.elements[7],b.__data[10]=D.elements[8],b.__data[11]=0):(D.toArray(b.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,H,b.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)})(p),n[p.id]=x)},dispose:function(){for(let p in a)e.deleteBuffer(a[p]);s=[],a={},n={}}}}var ec=class{constructor(e={}){let{canvas:t=Fp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let f=new Uint32Array(4),c=new Int32Array(4),x=null,m=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=nr,this.toneMappingExposure=1;let g=this,y=!1,S=0,M=0,w=null,L=-1,b=null,H=new mt,F=new mt,E=null,T=new Xe(0),D=0,B=t.width,G=t.height,W=1,X=null,Q=null,j=new mt(0,0,B,G),ie=new mt(0,0,B,G),ce=!1,le=new Xn,_e=!1,se=!1;this.transmissionResolutionScale=1;let z=new ot,R=new ot,O=new U,k=new mt,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function C(){return w===null?W:1}let N,Z,ee,$,te,ue,ye,Pe,Le,ze,Oe,Ke,He,De,We,qe,$e,Ae,ft,at,Bt,xt,Dt,li,Y=i;function yt(A,J){return t.getContext(A,J)}try{let A={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r172"),t.addEventListener("webglcontextlost",yi,!1),t.addEventListener("webglcontextrestored",Br,!1),t.addEventListener("webglcontextcreationerror",hi,!1),Y===null){let J="webgl2";if(Y=yt(J,A),Y===null)throw yt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function Ft(){N=new vm(Y),N.init(),xt=new Og(Y,N),Z=new pm(Y,N,e,xt),ee=new Ig(Y,N),Z.reverseDepthBuffer&&p&&ee.buffers.depth.setReversed(!0),$=new ym(Y),te=new Eg,ue=new Fg(Y,N,ee,te,Z,xt,$),ye=new mm(g),Pe=new gm(g),Le=new lm(Y),Dt=new cm(Y,Le),ze=new _m(Y,Le,$,Dt),Oe=new bm(Y,ze,Le,$),ft=new Mm(Y,Z,ue),qe=new fm(te),Ke=new wg(g,ye,Pe,N,Z,Dt,qe),He=new Hg(g,te),De=new Ag,We=new Dg(N),Ae=new um(g,ye,Pe,ee,Oe,d,o),$e=new Ug(g,Oe,Z),li=new Gg(Y,$,Z,ee),at=new dm(Y,N,$),Bt=new xm(Y,N,$),$.programs=Ke.programs,g.capabilities=Z,g.extensions=N,g.properties=te,g.renderLists=De,g.shadowMap=$e,g.state=ee,g.info=$}Ft();let et=new kg(g,Y);function yi(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Br(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let A=$.autoReset,J=$e.enabled,re=$e.autoUpdate,oe=$e.needsUpdate,ae=$e.type;Ft(),$.autoReset=A,$e.enabled=J,$e.autoUpdate=re,$e.needsUpdate=oe,$e.type=ae}function hi(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gi(A){let J=A.target;J.removeEventListener("dispose",gi),(function(re){(function(oe){let ae=te.get(oe).programs;ae!==void 0&&(ae.forEach((function(ve){Ke.releaseProgram(ve)})),oe.isShaderMaterial&&Ke.releaseShaderCache(oe))})(re),te.remove(re)})(J)}function ui(A,J,re){A.transparent===!0&&A.side===Hi&&A.forceSinglePass===!1?(A.side=ai,A.needsUpdate=!0,Mi(A,J,re),A.side=Vr,A.needsUpdate=!0,Mi(A,J,re),A.side=Hi):Mi(A,J,re)}this.xr=et,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let A=N.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=N.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(B,G,!1))},this.getSize=function(A){return A.set(B,G)},this.setSize=function(A,J,re=!0){et.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(B=A,G=J,t.width=Math.floor(A*W),t.height=Math.floor(J*W),re===!0&&(t.style.width=A+"px",t.style.height=J+"px"),this.setViewport(0,0,A,J))},this.getDrawingBufferSize=function(A){return A.set(B*W,G*W).floor()},this.setDrawingBufferSize=function(A,J,re){B=A,G=J,W=re,t.width=Math.floor(A*re),t.height=Math.floor(J*re),this.setViewport(0,0,A,J)},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,J,re,oe){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,J,re,oe),ee.viewport(H.copy(j).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,J,re,oe){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,J,re,oe),ee.scissor(F.copy(ie).multiplyScalar(W).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){ee.setScissorTest(ce=A)},this.setOpaqueSort=function(A){X=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(A=!0,J=!0,re=!0){let oe=0;if(A){let ae=!1;if(w!==null){let ve=w.texture.format;ae=ve===Ol||ve===Fl||ve===Zs}if(ae){let ve=w.texture.type,Ce=ve===sr||ve===br||ve===Ia||ve===Oa||ve===Ys||ve===qs,Ue=Ae.getClearColor(),ke=Ae.getClearAlpha(),Ze=Ue.r,Be=Ue.g,Je=Ue.b;Ce?(f[0]=Ze,f[1]=Be,f[2]=Je,f[3]=ke,Y.clearBufferuiv(Y.COLOR,0,f)):(c[0]=Ze,c[1]=Be,c[2]=Je,c[3]=ke,Y.clearBufferiv(Y.COLOR,0,c))}else oe|=Y.COLOR_BUFFER_BIT}J&&(oe|=Y.DEPTH_BUFFER_BIT),re&&(oe|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",yi,!1),t.removeEventListener("webglcontextrestored",Br,!1),t.removeEventListener("webglcontextcreationerror",hi,!1),Ae.dispose(),De.dispose(),We.dispose(),te.dispose(),ye.dispose(),Pe.dispose(),Oe.dispose(),Dt.dispose(),li.dispose(),Ke.dispose(),et.dispose(),et.removeEventListener("sessionstart",Ai),et.removeEventListener("sessionend",ci),Xt.stop()},this.renderBufferDirect=function(A,J,re,oe,ae,ve){J===null&&(J=I);let Ce=ae.isMesh&&ae.matrixWorld.determinant()<0,Ue=(function(fe,Me,Ie,be,Ee){Me.isScene!==!0&&(Me=I),ue.resetTextureUnits();let Ye=Me.fog,xe=be.isMeshStandardMaterial?Me.environment:null,ge=w===null?g.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:jr,Se=(be.isMeshStandardMaterial?Pe:ye).get(be.envMap||xe),we=be.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,Fe=!!Ie.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),Re=!!Ie.morphAttributes.position,Ve=!!Ie.morphAttributes.normal,dt=!!Ie.morphAttributes.color,kt=nr;be.toneMapped&&(w!==null&&w.isXRRenderTarget!==!0||(kt=g.toneMapping));let At=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,Vt=At!==void 0?At.length:0,nt=te.get(be),ws=m.state.lights;if(_e===!0&&(se===!0||fe!==b)){let _t=fe===b&&be.id===L;qe.setState(be,fe,_t)}let di=!1;be.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==ws.state.version||nt.outputColorSpace!==ge||Ee.isBatchedMesh&&nt.batching===!1?di=!0:Ee.isBatchedMesh||nt.batching!==!0?Ee.isBatchedMesh&&nt.batchingColor===!0&&Ee.colorTexture===null||Ee.isBatchedMesh&&nt.batchingColor===!1&&Ee.colorTexture!==null||Ee.isInstancedMesh&&nt.instancing===!1?di=!0:Ee.isInstancedMesh||nt.instancing!==!0?Ee.isSkinnedMesh&&nt.skinning===!1?di=!0:Ee.isSkinnedMesh||nt.skinning!==!0?Ee.isInstancedMesh&&nt.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&nt.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&nt.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&nt.instancingMorph===!1&&Ee.morphTexture!==null||nt.envMap!==Se||be.fog===!0&&nt.fog!==Ye?di=!0:nt.numClippingPlanes===void 0||nt.numClippingPlanes===qe.numPlanes&&nt.numIntersection===qe.numIntersection?(nt.vertexAlphas!==we||nt.vertexTangents!==Fe||nt.morphTargets!==Re||nt.morphNormals!==Ve||nt.morphColors!==dt||nt.toneMapping!==kt||nt.morphTargetsCount!==Vt)&&(di=!0):di=!0:di=!0:di=!0:di=!0:(di=!0,nt.__version=be.version);let Bi=nt.currentProgram;di===!0&&(Bi=Mi(be,Me,Ee));let gn=!1,ne=!1,he=!1,pe=Bi.getUniforms(),Ne=nt.uniforms;if(ee.useProgram(Bi.program)&&(gn=!0,ne=!0,he=!0),be.id!==L&&(L=be.id,ne=!0),gn||b!==fe){ee.buffers.depth.getReversed()?(z.copy(fe.projectionMatrix),zp(z),Bp(z),pe.setValue(Y,"projectionMatrix",z)):pe.setValue(Y,"projectionMatrix",fe.projectionMatrix),pe.setValue(Y,"viewMatrix",fe.matrixWorldInverse);let _t=pe.map.cameraPosition;_t!==void 0&&_t.setValue(Y,O.setFromMatrixPosition(fe.matrixWorld)),Z.logarithmicDepthBuffer&&pe.setValue(Y,"logDepthBufFC",2/(Math.log(fe.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&pe.setValue(Y,"isOrthographic",fe.isOrthographicCamera===!0),b!==fe&&(b=fe,ne=!0,he=!0)}if(Ee.isSkinnedMesh){pe.setOptional(Y,Ee,"bindMatrix"),pe.setOptional(Y,Ee,"bindMatrixInverse");let _t=Ee.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),pe.setValue(Y,"boneTexture",_t.boneTexture,ue))}Ee.isBatchedMesh&&(pe.setOptional(Y,Ee,"batchingTexture"),pe.setValue(Y,"batchingTexture",Ee._matricesTexture,ue),pe.setOptional(Y,Ee,"batchingIdTexture"),pe.setValue(Y,"batchingIdTexture",Ee._indirectTexture,ue),pe.setOptional(Y,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&pe.setValue(Y,"batchingColorTexture",Ee._colorsTexture,ue));let Qe=Ie.morphAttributes;Qe.position===void 0&&Qe.normal===void 0&&Qe.color===void 0||ft.update(Ee,Ie,Bi),(ne||nt.receiveShadow!==Ee.receiveShadow)&&(nt.receiveShadow=Ee.receiveShadow,pe.setValue(Y,"receiveShadow",Ee.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(Ne.envMap.value=Se,Ne.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&Me.environment!==null&&(Ne.envMapIntensity.value=Me.environmentIntensity),ne&&(pe.setValue(Y,"toneMappingExposure",g.toneMappingExposure),nt.needsLights&&(pt=he,(Ge=Ne).ambientLightColor.needsUpdate=pt,Ge.lightProbe.needsUpdate=pt,Ge.directionalLights.needsUpdate=pt,Ge.directionalLightShadows.needsUpdate=pt,Ge.pointLights.needsUpdate=pt,Ge.pointLightShadows.needsUpdate=pt,Ge.spotLights.needsUpdate=pt,Ge.spotLightShadows.needsUpdate=pt,Ge.rectAreaLights.needsUpdate=pt,Ge.hemisphereLights.needsUpdate=pt),Ye&&be.fog===!0&&He.refreshFogUniforms(Ne,Ye),He.refreshMaterialUniforms(Ne,be,W,G,m.state.transmissionRenderTarget[fe.id]),us.upload(Y,Qt(nt),Ne,ue));var Ge,pt;if(be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(us.upload(Y,Qt(nt),Ne,ue),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&pe.setValue(Y,"center",Ee.center),pe.setValue(Y,"modelViewMatrix",Ee.modelViewMatrix),pe.setValue(Y,"normalMatrix",Ee.normalMatrix),pe.setValue(Y,"modelMatrix",Ee.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let _t=be.uniformsGroups;for(let Ht=0,ri=_t.length;Ht<ri;Ht++){let Gt=_t[Ht];li.update(Gt,Bi),li.bind(Gt,Bi)}}return Bi})(A,J,re,oe,ae);ee.setMaterial(oe,Ce);let ke=re.index,Ze=1;if(oe.wireframe===!0){if(ke=ze.getWireframeAttribute(re),ke===void 0)return;Ze=2}let Be=re.drawRange,Je=re.attributes.position,je=Be.start*Ze,q=(Be.start+Be.count)*Ze;ve!==null&&(je=Math.max(je,ve.start*Ze),q=Math.min(q,(ve.start+ve.count)*Ze)),ke!==null?(je=Math.max(je,0),q=Math.min(q,ke.count)):Je!=null&&(je=Math.max(je,0),q=Math.min(q,Je.count));let P=q-je;if(P<0||P===1/0)return;let K;Dt.setup(ae,oe,Ue,re,ke);let de=at;if(ke!==null&&(K=Le.get(ke),de=Bt,de.setIndex(K)),ae.isMesh)oe.wireframe===!0?(ee.setLineWidth(oe.wireframeLinewidth*C()),de.setMode(Y.LINES)):de.setMode(Y.TRIANGLES);else if(ae.isLine){let fe=oe.linewidth;fe===void 0&&(fe=1),ee.setLineWidth(fe*C()),ae.isLineSegments?de.setMode(Y.LINES):ae.isLineLoop?de.setMode(Y.LINE_LOOP):de.setMode(Y.LINE_STRIP)}else ae.isPoints?de.setMode(Y.POINTS):ae.isSprite&&de.setMode(Y.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)de.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))de.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let fe=ae._multiDrawStarts,Me=ae._multiDrawCounts,Ie=ae._multiDrawCount,be=ke?Le.get(ke).bytesPerElement:1,Ee=te.get(oe).currentProgram.getUniforms();for(let Ye=0;Ye<Ie;Ye++)Ee.setValue(Y,"_gl_DrawID",Ye),de.render(fe[Ye]/be,Me[Ye])}else if(ae.isInstancedMesh)de.renderInstances(je,P,ae.count);else if(re.isInstancedBufferGeometry){let fe=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Me=Math.min(re.instanceCount,fe);de.renderInstances(je,P,Me)}else de.render(je,P)},this.compile=function(A,J,re=null){re===null&&(re=A),m=We.get(re),m.init(J),v.push(m),re.traverseVisible((function(ae){ae.isLight&&ae.layers.test(J.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))})),A!==re&&A.traverseVisible((function(ae){ae.isLight&&ae.layers.test(J.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))})),m.setupLights();let oe=new Set;return A.traverse((function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let ve=ae.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let Ue=ve[Ce];ui(Ue,re,ae),oe.add(Ue)}else ui(ve,re,ae),oe.add(ve)})),v.pop(),m=null,oe},this.compileAsync=function(A,J,re=null){let oe=this.compile(A,J,re);return new Promise((ae=>{function ve(){oe.forEach((function(Ce){te.get(Ce).currentProgram.isReady()&&oe.delete(Ce)})),oe.size!==0?setTimeout(ve,10):ae(A)}N.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)}))};let Oi=null;function Ai(){Xt.stop()}function ci(){Xt.start()}let Xt=new Tu;function ut(A,J,re,oe){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||le.intersectsSprite(A)){oe&&k.setFromMatrixPosition(A.matrixWorld).applyMatrix4(R);let ve=Oe.update(A),Ce=A.material;Ce.visible&&x.push(A,ve,Ce,re,k.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||le.intersectsObject(A))){let ve=Oe.update(A),Ce=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),k.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),k.copy(ve.boundingSphere.center)),k.applyMatrix4(A.matrixWorld).applyMatrix4(R)),Array.isArray(Ce)){let Ue=ve.groups;for(let ke=0,Ze=Ue.length;ke<Ze;ke++){let Be=Ue[ke],Je=Ce[Be.materialIndex];Je&&Je.visible&&x.push(A,ve,Je,re,k.z,Be)}}else Ce.visible&&x.push(A,ve,Ce,re,k.z,null)}}let ae=A.children;for(let ve=0,Ce=ae.length;ve<Ce;ve++)ut(ae[ve],J,re,oe)}function Ci(A,J,re,oe){let ae=A.opaque,ve=A.transmissive,Ce=A.transparent;m.setupLightsView(re),_e===!0&&qe.setGlobalState(g.clippingPlanes,re),oe&&ee.viewport(H.copy(oe)),ae.length>0&&Ri(ae,J,re),ve.length>0&&Ri(ve,J,re),Ce.length>0&&Ri(Ce,J,re),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function jt(A,J,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new or(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?Fa:sr,minFilter:Wr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ae=m.state.transmissionRenderTarget[oe.id],ve=oe.viewport||H;ae.setSize(ve.z*g.transmissionResolutionScale,ve.w*g.transmissionResolutionScale);let Ce=g.getRenderTarget();g.setRenderTarget(ae),g.getClearColor(T),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear(),V&&Ae.render(re);let Ue=g.toneMapping;g.toneMapping=nr;let ke=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),_e===!0&&qe.setGlobalState(g.clippingPlanes,oe),Ri(A,re,oe),ue.updateMultisampleRenderTarget(ae),ue.updateRenderTargetMipmap(ae),N.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Be=0,Je=J.length;Be<Je;Be++){let je=J[Be],q=je.object,P=je.geometry,K=je.material,de=je.group;if(K.side===Hi&&q.layers.test(oe.layers)){let fe=K.side;K.side=ai,K.needsUpdate=!0,zi(q,re,oe,P,K,de),K.side=fe,K.needsUpdate=!0,Ze=!0}}Ze===!0&&(ue.updateMultisampleRenderTarget(ae),ue.updateRenderTargetMipmap(ae))}g.setRenderTarget(Ce),g.setClearColor(T,D),ke!==void 0&&(oe.viewport=ke),g.toneMapping=Ue}function Ri(A,J,re){let oe=J.isScene===!0?J.overrideMaterial:null;for(let ae=0,ve=A.length;ae<ve;ae++){let Ce=A[ae],Ue=Ce.object,ke=Ce.geometry,Ze=oe===null?Ce.material:oe,Be=Ce.group;Ue.layers.test(re.layers)&&zi(Ue,J,re,ke,Ze,Be)}}function zi(A,J,re,oe,ae,ve){A.onBeforeRender(g,J,re,oe,ae,ve),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ae.onBeforeRender(g,J,re,oe,A,ve),ae.transparent===!0&&ae.side===Hi&&ae.forceSinglePass===!1?(ae.side=ai,ae.needsUpdate=!0,g.renderBufferDirect(re,J,oe,ae,A,ve),ae.side=Vr,ae.needsUpdate=!0,g.renderBufferDirect(re,J,oe,ae,A,ve),ae.side=Hi):g.renderBufferDirect(re,J,oe,ae,A,ve),A.onAfterRender(g,J,re,oe,ae,ve)}function Mi(A,J,re){J.isScene!==!0&&(J=I);let oe=te.get(A),ae=m.state.lights,ve=m.state.shadowsArray,Ce=ae.state.version,Ue=Ke.getParameters(A,ae.state,ve,J,re),ke=Ke.getProgramCacheKey(Ue),Ze=oe.programs;oe.environment=A.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(A.isMeshStandardMaterial?Pe:ye).get(A.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",gi),Ze=new Map,oe.programs=Ze);let Be=Ze.get(ke);if(Be!==void 0){if(oe.currentProgram===Be&&oe.lightsStateVersion===Ce)return Ut(A,Ue),Be}else Ue.uniforms=Ke.getUniforms(A),A.onBeforeCompile(Ue,g),Be=Ke.acquireProgram(Ue,ke),Ze.set(ke,Be),oe.uniforms=Ue.uniforms;let Je=oe.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Je.clippingPlanes=qe.uniform),Ut(A,Ue),oe.needsLights=(function(je){return je.isMeshLambertMaterial||je.isMeshToonMaterial||je.isMeshPhongMaterial||je.isMeshStandardMaterial||je.isShadowMaterial||je.isShaderMaterial&&je.lights===!0})(A),oe.lightsStateVersion=Ce,oe.needsLights&&(Je.ambientLightColor.value=ae.state.ambient,Je.lightProbe.value=ae.state.probe,Je.directionalLights.value=ae.state.directional,Je.directionalLightShadows.value=ae.state.directionalShadow,Je.spotLights.value=ae.state.spot,Je.spotLightShadows.value=ae.state.spotShadow,Je.rectAreaLights.value=ae.state.rectArea,Je.ltc_1.value=ae.state.rectAreaLTC1,Je.ltc_2.value=ae.state.rectAreaLTC2,Je.pointLights.value=ae.state.point,Je.pointLightShadows.value=ae.state.pointShadow,Je.hemisphereLights.value=ae.state.hemi,Je.directionalShadowMap.value=ae.state.directionalShadowMap,Je.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Je.spotShadowMap.value=ae.state.spotShadowMap,Je.spotLightMatrix.value=ae.state.spotLightMatrix,Je.spotLightMap.value=ae.state.spotLightMap,Je.pointShadowMap.value=ae.state.pointShadowMap,Je.pointShadowMatrix.value=ae.state.pointShadowMatrix),oe.currentProgram=Be,oe.uniformsList=null,Be}function Qt(A){if(A.uniformsList===null){let J=A.currentProgram.getUniforms();A.uniformsList=us.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function Ut(A,J){let re=te.get(A);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}Xt.setAnimationLoop((function(A){Oi&&Oi(A)})),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(A){Oi=A,et.setAnimationLoop(A),A===null?Xt.stop():Xt.start()},et.addEventListener("sessionstart",Ai),et.addEventListener("sessionend",ci),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(y===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(J),J=et.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,J,w),m=We.get(A,v.length),m.init(J),v.push(m),R.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),le.setFromProjectionMatrix(R),se=this.localClippingEnabled,_e=qe.init(this.clippingPlanes,se),x=De.get(A,_.length),x.init(),_.push(x),et.enabled===!0&&et.isPresenting===!0){let ve=g.xr.getDepthSensingMesh();ve!==null&&ut(ve,J,-1/0,g.sortObjects)}ut(A,J,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(X,Q),V=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,V&&Ae.addToRenderList(x,A),this.info.render.frame++,_e===!0&&qe.beginShadows();let re=m.state.shadowsArray;$e.render(re,A,J),_e===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=x.opaque,ae=x.transmissive;if(m.setupLights(),J.isArrayCamera){let ve=J.cameras;if(ae.length>0)for(let Ce=0,Ue=ve.length;Ce<Ue;Ce++)jt(oe,ae,A,ve[Ce]);V&&Ae.render(A);for(let Ce=0,Ue=ve.length;Ce<Ue;Ce++){let ke=ve[Ce];Ci(x,A,ke,ke.viewport)}}else ae.length>0&&jt(oe,ae,A,J),V&&Ae.render(A),Ci(x,A,J);w!==null&&M===0&&(ue.updateMultisampleRenderTarget(w),ue.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(g,A,J),Dt.resetDefaultState(),L=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],_e===!0&&qe.setGlobalState(g.clippingPlanes,m.state.camera)):m=null,_.pop(),x=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,J,re){te.get(A.texture).__webglTexture=J,te.get(A.depthTexture).__webglTexture=re;let oe=te.get(A);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=re===void 0,oe.__autoAllocateDepthBuffer||N.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,J){let re=te.get(A);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0};let ii=Y.createFramebuffer();this.setRenderTarget=function(A,J=0,re=0){w=A,S=J,M=re;let oe=!0,ae=null,ve=!1,Ce=!1;if(A){let Ue=te.get(A);if(Ue.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(Y.FRAMEBUFFER,null),oe=!1;else if(Ue.__webglFramebuffer===void 0)ue.setupRenderTarget(A);else if(Ue.__hasExternalTextures)ue.rebindTextures(A,te.get(A.texture).__webglTexture,te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Be=A.depthTexture;if(Ue.__boundDepthTexture!==Be){if(Be!==null&&te.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(A)}}let ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ce=!0);let Ze=te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ae=Array.isArray(Ze[J])?Ze[J][re]:Ze[J],ve=!0):ae=A.samples>0&&ue.useMultisampledRTT(A)===!1?te.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?Ze[re]:Ze,H.copy(A.viewport),F.copy(A.scissor),E=A.scissorTest}else H.copy(j).multiplyScalar(W).floor(),F.copy(ie).multiplyScalar(W).floor(),E=ce;if(re!==0&&(ae=ii),ee.bindFramebuffer(Y.FRAMEBUFFER,ae)&&oe&&ee.drawBuffers(A,ae),ee.viewport(H),ee.scissor(F),ee.setScissorTest(E),ve){let Ue=te.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ue.__webglTexture,re)}else if(Ce){let Ue=te.get(A.texture),ke=J;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ue.__webglTexture,re,ke)}else if(A!==null&&re!==0){let Ue=te.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ue.__webglTexture,re)}L=-1},this.readRenderTargetPixels=function(A,J,re,oe,ae,ve,Ce){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){ee.bindFramebuffer(Y.FRAMEBUFFER,Ue);try{let ke=A.texture,Ze=ke.format,Be=ke.type;if(!Z.textureFormatReadable(Ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");J>=0&&J<=A.width-oe&&re>=0&&re<=A.height-ae&&Y.readPixels(J,re,oe,ae,xt.convert(Ze),xt.convert(Be),ve)}finally{let ke=w!==null?te.get(w).__webglFramebuffer:null;ee.bindFramebuffer(Y.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,J,re,oe,ae,ve,Ce){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){let ke=A.texture,Ze=ke.format,Be=ke.type;if(!Z.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=A.width-oe&&re>=0&&re<=A.height-ae){ee.bindFramebuffer(Y.FRAMEBUFFER,Ue);let Je=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Je),Y.bufferData(Y.PIXEL_PACK_BUFFER,ve.byteLength,Y.STREAM_READ),Y.readPixels(J,re,oe,ae,xt.convert(Ze),xt.convert(Be),0);let je=w!==null?te.get(w).__webglFramebuffer:null;ee.bindFramebuffer(Y.FRAMEBUFFER,je);let q=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Op(Y,q,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Je),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ve),Y.deleteBuffer(Je),Y.deleteSync(q),ve}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,J=null,re=0){A.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1]);let oe=Math.pow(2,-re),ae=Math.floor(A.image.width*oe),ve=Math.floor(A.image.height*oe),Ce=J!==null?J.x:0,Ue=J!==null?J.y:0;ue.setTexture2D(A,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,re,0,0,Ce,Ue,ae,ve),ee.unbindTexture()};let ir=Y.createFramebuffer(),rr=Y.createFramebuffer();this.copyTextureToTexture=function(A,J,re=null,oe=null,ae=0,ve=null){let Ce,Ue,ke,Ze,Be,Je,je,q,P;A.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,A=arguments[1],J=arguments[2],ve=arguments[3]||0,re=null),ve===null&&(ae!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=ae,ae=0):ve=0);let K=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(re!==null)Ce=re.max.x-re.min.x,Ue=re.max.y-re.min.y,ke=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,Be=re.min.y,Je=re.isBox3?re.min.z:0;else{let we=Math.pow(2,-ae);Ce=Math.floor(K.width*we),Ue=Math.floor(K.height*we),ke=A.isDataArrayTexture?K.depth:A.isData3DTexture?Math.floor(K.depth*we):1,Ze=0,Be=0,Je=0}oe!==null?(je=oe.x,q=oe.y,P=oe.z):(je=0,q=0,P=0);let de=xt.convert(J.format),fe=xt.convert(J.type),Me;J.isData3DTexture?(ue.setTexture3D(J,0),Me=Y.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ue.setTexture2DArray(J,0),Me=Y.TEXTURE_2D_ARRAY):(ue.setTexture2D(J,0),Me=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,J.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,J.unpackAlignment);let Ie=Y.getParameter(Y.UNPACK_ROW_LENGTH),be=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ee=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Ye=Y.getParameter(Y.UNPACK_SKIP_ROWS),xe=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,K.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,K.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ze),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Be),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Je);let ge=A.isDataArrayTexture||A.isData3DTexture,Se=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){let we=te.get(A),Fe=te.get(J),Re=te.get(we.__renderTarget),Ve=te.get(Fe.__renderTarget);ee.bindFramebuffer(Y.READ_FRAMEBUFFER,Re.__webglFramebuffer),ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let dt=0;dt<ke;dt++)ge&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(A).__webglTexture,ae,Je+dt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(J).__webglTexture,ve,P+dt)),Y.blitFramebuffer(Ze,Be,Ce,Ue,je,q,Ce,Ue,Y.DEPTH_BUFFER_BIT,Y.NEAREST);ee.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ae!==0||A.isRenderTargetTexture||te.has(A)){let we=te.get(A),Fe=te.get(J);ee.bindFramebuffer(Y.READ_FRAMEBUFFER,ir),ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,rr);for(let Re=0;Re<ke;Re++)ge?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,we.__webglTexture,ae,Je+Re):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,we.__webglTexture,ae),Se?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Fe.__webglTexture,ve,P+Re):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Fe.__webglTexture,ve),ae!==0?Y.blitFramebuffer(Ze,Be,Ce,Ue,je,q,Ce,Ue,Y.COLOR_BUFFER_BIT,Y.NEAREST):Se?Y.copyTexSubImage3D(Me,ve,je,q,P+Re,Ze,Be,Ce,Ue):Y.copyTexSubImage2D(Me,ve,je,q,Ze,Be,Ce,Ue);ee.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Se?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(Me,ve,je,q,P,Ce,Ue,ke,de,fe,K.data):J.isCompressedArrayTexture?Y.compressedTexSubImage3D(Me,ve,je,q,P,Ce,Ue,ke,de,K.data):Y.texSubImage3D(Me,ve,je,q,P,Ce,Ue,ke,de,fe,K):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ve,je,q,Ce,Ue,de,fe,K.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ve,je,q,K.width,K.height,de,K.data):Y.texSubImage2D(Y.TEXTURE_2D,ve,je,q,Ce,Ue,de,fe,K);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Ie),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,be),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ee),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Ye),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,xe),ve===0&&J.generateMipmaps&&Y.generateMipmap(Me),ee.unbindTexture()},this.copyTextureToTexture3D=function(A,J,re=null,oe=null,ae=0){return A.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,oe=arguments[1]||null,A=arguments[2],J=arguments[3],ae=arguments[4]||0),Kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,J,re,oe,ae)},this.initRenderTarget=function(A){te.get(A).__webglFramebuffer===void 0&&ue.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ue.setTextureCube(A,0):A.isData3DTexture?ue.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ue.setTexture2DArray(A,0):ue.setTexture2D(A,0),ee.unbindTexture()},this.resetState=function(){S=0,M=0,w=null,ee.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Wg({canvas:e,camera:t,scene:i,root:r,rig:a,face:n,width:s,height:o}){let l={value:0},h={value:new mt(0,0,1,1)},u={value:new Xe("#d6edff")},p=null,d=new Set;r.traverse(g=>{for(let y of g.material?Array.isArray(g.material)?g.material:[g.material]:[]){if(d.has(y))continue;d.add(y);let S=y.onBeforeCompile,M=y.customProgramCacheKey.bind(y);y.onBeforeCompile=function(w,L){S.call(this,w,L),Object.assign(w.uniforms,{uDeparture:l,uDepartureRect:h,uDepartureInk:u}),w.fragmentShader=`uniform float uDeparture;uniform vec4 uDepartureRect;uniform vec3 uDepartureInk;
`+w.fragmentShader,w.fragmentShader=w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(uDeparture>0.00001){
          vec2 uv=(gl_FragCoord.xy-uDepartureRect.xy)/max(uDepartureRect.zw,vec2(1.));
          vec2 cell=floor(uv*vec2(126.,180.));
          float grain=fract(sin(dot(cell,vec2(127.1,311.7)))*43758.5453);
          float radius=length((uv-.5)*vec2(1.,.78));
          float field=clamp((.66-radius)*1.50+grain*.27,.008,.995);
          float remaining=field-uDeparture;
          if(remaining<0.)discard;
          float hotEdge=1.-smoothstep(0.,.040,remaining);
          diffuseColor.rgb=mix(diffuseColor.rgb,uDepartureInk*2.6,hotEdge*.90);
        }
      `)},y.customProgramCacheKey=()=>M()+":paper-departure-v1"}});let f=new U,c=new U;function x(){i.updateMatrixWorld(!0),t.updateMatrixWorld(!0);let g=1/0,y=1/0,S=-1/0,M=-1/0;for(let[L,b]of[[-s/2,-o/2],[-s/2,o/2],[s/2,o/2],[s/2,-o/2]]){f.set(L,b,0),n.localToWorld(f),f.project(t);let H=(f.x+1)*e.clientWidth/2,F=(1-f.y)*e.clientHeight/2;g=Math.min(g,H),S=Math.max(S,H),y=Math.min(y,F),M=Math.max(M,F)}let w=e.getBoundingClientRect();return{x:w.left+g,y:w.top+y,width:S-g,height:M-y,cx:w.left+(g+S)/2,cy:w.top+(y+M)/2}}function m(){p=null,l.value=0,a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.setScalar(1)}function _(g){if(!g){m();return}p={...g},l.value=Math.max(0,Math.min(1,g.dissolve||0)),g.color&&u.value.set(g.color)}function v(){if(!p)return;let g=e.getBoundingClientRect(),y=Math.max(.001,p.scale);a.position.set(0,0,0),a.rotation.set(0,0,p.roll||0),a.scale.setScalar(y),i.updateMatrixWorld(!0),n.getWorldPosition(c);let S=t.position.z-c.z,M=Math.tan(t.fov*Math.PI/360),w=t.position.x+((p.x-g.left)/g.width*2-1)*S*M*t.aspect,L=t.position.y+(1-(p.y-g.top)/g.height*2)*S*M;a.position.set(w-c.x,L-c.y,0);let b=x(),H=e.width/Math.max(1,g.width);h.value.set((b.x-g.left)*H,(g.height-b.y+g.top-b.height)*H,Math.max(1,b.width*H),Math.max(1,b.height*H))}return{set:_,reset:m,update:v,rect:x,stats:()=>{var g;return{active:!!p,scale:(g=p==null?void 0:p.scale)!=null?g:1,dissolve:l.value}}}}var Xg=3.1668000000000003,jg=.008,Yg=940,qg=1316,rl=24,on=Math.PI*.94,Zg=.0028;function Jg(e){return .011+e}function Kg(e,t,i,r,a){let n=r===void 0?Yg:r,s=a===void 0?qg:a,o=e[0],l=e[1],h=e[2],u=h*i/t;return{w:h/n*2.6,h:u/s*3.64,cx:(o+h/2)/n*2.6-1.3,cy:(.5-(l+u/2)/s)*3.64}}function ds(e){let t=e.attributes.position,i=e.attributes.normal;return t.setUsage&&t.setUsage(tc),i.setUsage&&i.setUsage(tc),{basePositions:new Float32Array(t.array),baseNormals:new Float32Array(i.array)}}function ps(e,t,i,r){let a=e.attributes.position,n=e.attributes.normal,s=a.array,o=n.array,{basePositions:l,baseNormals:h}=r;if(Math.abs(i)<5e-4){let f=!1;for(let c=0;c<s.length;c+=1)s[c]!==l[c]&&(s[c]=l[c],f=!0),o[c]=h[c];f&&(a.needsUpdate=!0,n.needsUpdate=!0,e.computeBoundingSphere());return}let u=i/t,p=t/2,d=s.length/3;for(let f=0;f<d;f+=1){let c=f*3,x=l[c],m=l[c+1],_=l[c+2],v=u*(x+p),g=Math.sin(v),y=Math.cos(v);s[c]=g/u-g*_-p,s[c+1]=m,s[c+2]=(1-y)/u+y*_;let S=h[c],M=h[c+1],w=h[c+2];o[c]=S*y-w*g,o[c+1]=M,o[c+2]=S*g+w*y}a.needsUpdate=!0,n.needsUpdate=!0,e.computeBoundingSphere()}var tc=35048,Qg={stiffness:55,damping:10},$g={stiffness:55,damping:26},e0={stiffness:70,damping:15},ic=.2;function rc(e,t,i,r){let a=e.v+(i.stiffness*(t-e.x)-i.damping*e.v)*r;return{x:e.x+a*r,v:a}}function t0(e,t,i,r){let a=rc(e,t,r||Qg,i);return a.x<0?{x:0,v:ic*Math.abs(a.v)}:a.x>Math.PI?{x:Math.PI,v:-ic*Math.abs(a.v)}:a}var i0=.52,al="#f3ede3",r0="#fbf8f2";function fs(e,t,i,r){e.fillStyle=r,e.fillRect(0,0,t,i);let a=e.createRadialGradient(t*.5,i*.45,t*.12,t*.5,i*.5,t*.85);a.addColorStop(0,"rgba(255,255,255,0.24)"),a.addColorStop(1,"rgba(175,158,142,0.14)"),e.fillStyle=a,e.fillRect(0,0,t,i);let n=4219,s=()=>(n=n*16807%2147483647,(n-1)/2147483646),o=Math.round(12e3*t*i/(940*1316));for(let l=0;l<o;l+=1){let h=s()*t,u=s()*i,p=.7+s()*1.6;e.fillStyle=s()>.48?"rgba(255,255,255,0.3)":"rgba(130,112,94,0.075)",e.beginPath(),e.arc(h,u,p,0,Math.PI*2),e.fill()}}function a0(e,t,i){if(!t){i();return}e.save(),e.shadowColor="rgba(84, 66, 48, 0.32)",e.shadowBlur=7,e.shadowOffsetX=1.5,e.shadowOffsetY=3,i(),e.restore()}function n0(e,t){let i=document.createElement("canvas");i.width=940,i.height=1316;let r=i.getContext("2d");if(!r)return i;fs(r,940,1316,al);let a=r.createLinearGradient(896,0,940,0);if(a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(90,75,60,0.16)"),r.fillStyle=a,r.fillRect(896,0,44,1316),e&&t){let n=940*t.width,s=t.crop.height/t.crop.width*n;r.save(),r.translate(940*t.at[0],1316*t.at[1]),t.turn&&r.rotate(t.turn*Math.PI/180),a0(r,!0,()=>r.drawImage(t.crop,-n/2,-s/2,n,s)),r.restore()}return i}function ac(){let e=document.createElement("canvas");e.width=940,e.height=1316;let t=e.getContext("2d");if(!t)return e;fs(t,940,1316,al);let i=t.createLinearGradient(0,0,48,0);return i.addColorStop(0,"rgba(90,75,60,0.16)"),i.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=i,t.fillRect(0,0,48,1316),e}function nc(e=2){let t=document.createElement("canvas");t.width=1170*e,t.height=1695*e;let i=t.getContext("2d");return i&&(i.save(),i.scale(e,e),fs(i,1170,1695,r0),i.strokeStyle="rgba(150, 134, 118, 0.14)",i.lineWidth=3,i.strokeRect(27,27,1116,1641),i.restore()),t}function sc(e,t,i="Warm Wishes"){let r=document.createElement("canvas");r.width=940,r.height=1316;let a=r.getContext("2d");if(!a)return r;if(fs(a,940,1316,al),e&&t){let n=940*t.width,s=t.crop.height/t.crop.width*n,o=940*t.at[0],l=1316*t.at[1];a.drawImage(t.crop,o-n/2,l-s/2,n,s)}return i&&(a.fillStyle="rgba(110, 96, 84, 0.55)",a.font="italic 24px Georgia, serif",a.textAlign="center",a.fillText(i,470,1196)),r}function s0(e=470,t=658,i=0){let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");if(!a)return r;let n=a.createImageData(e,t),s=n.data,o=(h,u)=>{let p=Math.sin(h*127.1+u*311.7)*43758.5453;return p-Math.floor(p)},l=38;for(let h=0;h<3;h+=1){let u=l-h*18,p=e/u,d=t/(u*.72);for(let f=0;f<Math.ceil(u*.72)+1;f+=1)for(let c=0;c<u+1;c+=1){let x=o(c+5.3+h*31.7,f+9.1-h),m=o(c+9.1-h,f+5.3+h*17.3),_=(.07+.07*o(c+2.9,f+h))*(1+h*.25)*p,v=Math.sin(f*.21+h*2+i*.6)*.45*p,g=(x-.5)*.55*p+v,y=(m-.5)*.55*d-i*(.02+h*.008)*d,S=c*p+g,M=(f*d+y)%(t+d)-d*.5;for(let w=Math.max(0,Math.floor(M-_));w<Math.min(t,Math.ceil(M+_));w+=1)for(let L=Math.max(0,Math.floor(S-_));L<Math.min(e,Math.ceil(S+_));L+=1){let b=Math.hypot(L-S,w-M);if(b>_)continue;let H=Math.min(1,(_-b)/(_*.65)),F=(w*e+L)*4,E=H*(.5-h*.12);s[F]=Math.min(255,s[F]+E*255),s[F+1]=Math.min(255,s[F+1]+E*255),s[F+2]=Math.min(255,s[F+2]+E*255),s[F+3]=Math.max(s[F+3],Math.round(Math.min(1,E*1.4)*255))}}}for(let h=0;h<s.length;h+=4)s[h]=255,s[h+1]=255,s[h+2]=255;return a.putImageData(n,0,0),r}function o0(e,t,i="arch"){let r=document.createElement("canvas");r.width=470,r.height=658;let a=r.getContext("2d");if(!a)return r;a.drawImage(e,0,0,470,658);let n=a.getImageData(0,0,470,658),s=n.data,[o,l,h,u]=t,p=o/940*470,d=(o+h)/940*470,f=l/1316*658,c=(l+u)/1316*658;for(let _=0;_<658;_+=1)for(let v=0;v<470;v+=1){let g=(_*470+v)*4,y=s[g]/255,S=s[g+1]/255,M=s[g+2]/255,w=y*.299+S*.587+M*.114,L=v>=p&&v<=d&&_>=f&&_<=c,b=Math.max(S,M)-y>.012&&w<.56,H=(p+d)*.5,F=f+(d-p)*.46,E=i!=="arch"||_>=F||((v-H)/((d-p)*.5))**2+((_-F)/(F-f))**2<1,T=L&&E&&b?255:0;s[g]=T,s[g+1]=T,s[g+2]=T,s[g+3]=255}a.putImageData(n,0,0);let x=document.createElement("canvas");x.width=470,x.height=658;let m=x.getContext("2d");return m?(m.filter="blur(1.5px)",m.drawImage(r,0,0),x):r}var ln=1.5,nl=1.35,Ir={x:.06,y:-.1,z:-.12};function oc(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){let i=512/ln,r=512/nl,a=(512-i)/2,n=(512-r)/2;t.fillStyle="rgba(48, 36, 28, 1)",t.filter="blur(34px)",t.globalAlpha=.3,t.fillRect(a+6,n+14,i,r),t.filter="blur(9px)",t.globalAlpha=.6,t.fillRect(a+3,n+5,i-2,r-2)}return e}function l0(e=512,t=24){let i=e/t,r=new Float32Array(e*e);for(let a=0;a<e;a+=1)for(let n=0;n<e;n+=1)r[a*e+n]=u0(n,a,i,t);return c0(r,e,e,1.6,!0)}function ms(e,t){let i=Math.sin(e*127.1+t*311.7)*43758.5453;return i-Math.floor(i)}function lc(e,t,i=0){let r=Math.floor(e),a=Math.floor(t),n=e-r,s=t-a,o=n*n*(3-2*n),l=s*s*(3-2*s),h=v=>i>0?(v%i+i)%i:v,u=h(r),p=h(r+1),d=h(a),f=h(a+1),c=ms(u,d),x=ms(p,d),m=ms(u,f),_=ms(p,f);return c+(x-c)*o+(m-c)*l+(c-x-m+_)*o*l}function h0(e,t,i){let r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)}function u0(e,t,i,r=0){let a=lc(e/i,t/i,r),n=lc(e/(i*.5)+19.7,t/(i*.5)+7.3,r*2);return h0(.18,.88,a*.68+n*.32)}function c0(e,t,i,r,a){let n=new Uint8ClampedArray(t*i*4),s=(o,l)=>{let h=a?(o+t)%t:Math.min(t-1,Math.max(0,o)),u=a?(l+i)%i:Math.min(i-1,Math.max(0,l));return e[u*t+h]};for(let o=0;o<i;o+=1)for(let l=0;l<t;l+=1){let h=-(s(l+1,o)-s(l-1,o))*r,u=(s(l,o+1)-s(l,o-1))*r,p=1/Math.sqrt(h*h+u*u+1),d=(o*t+l)*4;n[d]=(h*p*.5+.5)*255,n[d+1]=(u*p*.5+.5)*255,n[d+2]=(p*.5+.5)*255,n[d+3]=255}return n}var hc=.86,uc=.5,d0=.15,p0=.45,f0=.6,sl="getPointLightInfo( pointLight, geometryPosition, directLight );",ol="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",ll="#pragma unroll_loop_start";function m0(){let e=it.lights_fragment_begin,t=e.indexOf("NUM_POINT_LIGHTS > 0"),i=e.indexOf(ll,t),r=e.indexOf(sl,i),a=e.indexOf(ol,r);if(t<0||i<0||r<0||a<0)return e;let n=`float lampDiffuseKeep;
	vec3 lampDiffuseBefore;
	vec3 lampSpecularBefore;
	${ll}`,s=`${sl}
		lampDiffuseKeep = 1.0;
		if ( distance( pointLight.position, uLampView ) < 0.01 ) {
			directLight.color *= lampMask;
			lampDiffuseKeep = ${d0.toFixed(2)};
		}
		lampDiffuseBefore = reflectedLight.directDiffuse;
		lampSpecularBefore = reflectedLight.directSpecular;`,o=`${ol}
		if ( lampDiffuseKeep < 1.0 ) {
			reflectedLight.directDiffuse = mix( lampDiffuseBefore, reflectedLight.directDiffuse, lampDiffuseKeep );
			reflectedLight.directSpecular = lampSpecularBefore + min( reflectedLight.directSpecular - lampSpecularBefore, vec3( ${f0.toFixed(2)} ) );
		}`;return e.slice(0,i)+n+e.slice(i+ll.length,r)+s+e.slice(r+sl.length,a)+o+e.slice(a+ol.length)}function g0(){let e={value:new U(1e6,1e6,1e6)},t=m0();return{install(i,r=0){let a=i.onBeforeCompile,n=i.customProgramCacheKey.bind(i),s={value:r};i.onBeforeCompile=(o,l)=>{a.call(i,o,l),o.uniforms.uLampView=e,o.uniforms.uLampFloor=s,o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uLampView;
uniform float uLampFloor;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
float lampMask = max( uLampFloor, clamp( max( metalnessFactor * 1.6, smoothstep( ${hc.toFixed(2)}, ${uc.toFixed(2)}, roughnessFactor ) ), 0.0, 1.0 ) );
roughnessFactor = mix( roughnessFactor * ${p0.toFixed(2)}, roughnessFactor, smoothstep( ${uc.toFixed(2)}, ${hc.toFixed(2)}, roughnessFactor ) );`).replace("#include <lights_fragment_begin>",t)},i.customProgramCacheKey=()=>`${n()}|lamp-gate-spec-gloss`,i.needsUpdate=!0},update(i,r){i.updateWorldMatrix(!0,!1),r.updateMatrixWorld(),e.value.setFromMatrixPosition(i.matrixWorld).applyMatrix4(r.matrixWorldInverse)}}}var Fr=8,v0=.45,gs=9,_0=.22,vs=14,x0=.2,cc=1/.75,y0=.8,dc=.32,M0={movers:{smoke:{pivot:[362,548],tip:[374,462],width:26,soft:.5,sway:[2.2,.28],kick:10,wind:.8},treeL:{pivot:[272,690],tip:[272,455],width:72,soft:.4,sway:[.6,.16],kick:4,wind:.5},treeR:{pivot:[690,750],tip:[690,555],width:68,soft:.4,sway:[.6,.16],kick:4,wind:.5}},taps:[],glowTap:[418,640,60],greet:["treeL","treeR"]};function pc(e,t){if(!e.twitch)return 1/0;let[,i,r]=e.twitch;return i+t()*(r-i)}function b0(e,t=Math.random){let i={},r=e&&e.movers||{};for(let[a,n]of Object.entries(r))i[a]={angle:0,idle:0,scaleY:1,swing:0,swingV:0,squash:0,squashV:0,twitchAt:-1,nextTwitch:pc(n,t),phase:t()*Math.PI*2};return{time:0,movers:i,specs:r,rng:t}}function hl(e,t,i=1){var r,a;if(!(!e||!t))for(let n of t){let s=e.specs[n],o=e.movers[n];if(!s||!o)continue;let l=s.react||"spring";if(l==="twitch")o.twitchAt=0;else if(l==="jiggle")o.squashV+=((r=s.kick)!=null?r:10)*.01*vs*cc*i;else{let h=o.swingV<0?-1:1;o.swingV+=h*((a=s.kick)!=null?a:10)*gs*cc*i}}}function S0(e,t,i){let r=0,a=1;return e.sway&&(r+=e.sway[0]*Math.sin(Math.PI*2*e.sway[1]*i+t.phase)),e.flicker&&(r+=e.flicker*20*(.6*Math.sin(11*i+t.phase)+.4*Math.sin(23.7*i)),a*=1+e.flicker*.5*(.5+.5*Math.sin(15.3*i+t.phase))),e.breathe&&(a*=1+e.breathe[0]*Math.sin(Math.PI*2*e.breathe[1]*i+t.phase)),{angle:r,scale:a}}function w0(e){return e<.16?Math.sin(Math.PI*e/.16):e<dc?.7*Math.sin(Math.PI*(e-.16)/.16):0}function E0(e,t,i){var a,n;e.time+=t;let r=e.time;for(let[s,o]of Object.entries(e.movers)){let l=e.specs[s],h=((a=l.wind)!=null?a:0)*i*((n=l.kick)!=null?n:10)*y0,u=gs*gs*(h-o.swing)-2*_0*gs*o.swingV;o.swingV+=u*t,o.swing+=o.swingV*t;let p=-vs*vs*o.squash-2*x0*vs*o.squashV;o.squashV+=p*t,o.squash+=o.squashV*t;let d=0;l.twitch&&(o.nextTwitch-=t,o.nextTwitch<=0&&o.twitchAt<0&&(o.twitchAt=0),o.twitchAt>=0&&(o.twitchAt+=t,d=l.twitch[0]*w0(o.twitchAt),o.twitchAt>dc&&(o.twitchAt=-1,o.nextTwitch=pc(l,e.rng))));let f=S0(l,o,r);o.idle=f.angle,o.angle=f.angle+o.swing+d,o.scaleY=f.scale*(1-o.squash)}}function T0(e,t){let i=e&&e.movers||{},r=Object.keys(i).slice(0,Fr),a=new Array(Fr*4).fill(0),n=new Array(Fr*4).fill(0),s=new Array(Fr*4).fill(0);return r.forEach((o,l)=>{var f,c;let h=i[o],u=!!h.tip;a.splice(l*4,4,h.pivot[0],h.pivot[1],(f=h.soft)!=null?f:v0,u?1:0);let p=u&&h.tip?[h.tip[0],h.tip[1],(c=h.width)!=null?c:20,0]:[...h.area||[h.pivot[0],h.pivot[1],20,20]];n.splice(l*4,4,...p);let d=t&&t.movers[o];s.splice(l*4,4,(d?d.angle:0)*Math.PI/180,d?d.scaleY:1,0,0)}),{count:r.length,pivot:a,geo:n,pose:s}}function A0(e,t,i){let[r,a,n,s]=i,o=(e-r)/n,l=(t-a)/s;return o*o+l*l<=1}function C0(e,t,i){if(!e)return{kind:"open"};if(e.glowTap){let[a,n,s]=e.glowTap;if(Math.hypot(t-a,i-n)<=s)return{kind:"glow"}}let r=(e.taps||[]).find(a=>A0(t,i,a.area));return r?{kind:"tap",tap:r}:{kind:"open"}}function R0(e,t,i){return{x:(e.x+1.3)/2.6*t,y:(.5-e.y/3.64)*i}}function P0(e,t,i){return{x:e[0]/t*2.6-1.3,y:(.5-e[1]/i)*3.64}}var L0=`
#define GC_MAX ${Fr}
uniform int uMvCount;
uniform vec2 uCoverPx;
uniform vec4 uMvPivot[GC_MAX];
uniform vec4 uMvGeo[GC_MAX];
uniform vec4 uMvPose[GC_MAX];

vec2 gcWarp(vec2 uv) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uCoverPx;
  for (int i = 0; i < GC_MAX; i++) {
    if (i >= uMvCount) break;
    vec4 pv = uMvPivot[i];
    vec4 g = uMvGeo[i];
    vec4 pose = uMvPose[i];
    float d;
    if (pv.w < 0.5) {
      d = length((p - g.xy) / g.zw);
    } else {
      vec2 ab = g.xy - pv.xy;
      float h = clamp(dot(p - pv.xy, ab) / dot(ab, ab), 0.0, 1.0);
      d = length(p - pv.xy - ab * h) / g.z;
    }
    float w = 1.0 - smoothstep(1.0 - pv.z, 1.0, d);
    if (w <= 0.0) continue;
    float s = mix(1.0, pose.y, w);
    vec2 q = p - pv.xy;
    q = vec2(q.x * sqrt(s), q.y / s);
    float a = -pose.x * w;
    float c = cos(a);
    float sn = sin(a);
    p = pv.xy + vec2(c * q.x - sn * q.y, sn * q.x + c * q.y);
  }
  return vec2(p.x / uCoverPx.x, 1.0 - p.y / uCoverPx.y);
}
`,D0=`void main() {
#ifdef USE_MAP
  vec2 gcUv = gcWarp(vMapUv);
  #define vMapUv gcUv
  #define vNormalMapUv gcUv
  #define vMetalnessMapUv gcUv
  #define vRoughnessMapUv gcUv
#endif
`,ul=()=>Array.from({length:Fr},()=>new mt);function U0(e,t,i){let r={uMvCount:{value:0},uCoverPx:{value:new me(t,i)},uMvPivot:{value:ul()},uMvGeo:{value:ul()},uMvPose:{value:ul()}},a=[];e.onBeforeCompile=s=>{Object.assign(s.uniforms,r),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${L0}`).replace("void main() {",D0)},e.customProgramCacheKey=()=>"card-cover-movers",e.needsUpdate=!0;let n=(s,o)=>s.forEach((l,h)=>l.fromArray(o,h*4));return{setSize(s,o){r.uCoverPx.value.set(s,o)},setMovers(s){r.uMvCount.value=s.count,n(r.uMvPivot.value,s.pivot),n(r.uMvGeo.value,s.geo),n(r.uMvPose.value,s.pose),a=[]},writePose(s){a.length===0&&(a=Object.keys(s.movers).slice(0,Fr)),a.forEach((o,l)=>{let h=s.movers[o];r.uMvPose.value[l].set(h.angle*Math.PI/180,h.scaleY,0,0)})}}}var ya=4,Lt=96,N0=.2,I0=.08;function F0(){let e=document.createElement("canvas");e.width=Lt*ya,e.height=Lt;let t=e.getContext("2d");t&&(t.strokeStyle="#ffffff",t.fillStyle="#ffffff",t.lineCap="round",t.shadowColor="rgba(255,255,255,0.9)",t.shadowBlur=3,[[.4,[.55,.78],.16,.9,.055],[.38,[.45],.2,.75,.065],[.42,[.35,.6,.82],.11,1,.045],[.34,[],0,0,.09]].forEach(([r,a,n,s,o],l)=>{let h=Lt*r;t.save(),t.translate(Lt*(l+.5),Lt/2),t.lineWidth=Lt*o;for(let u=0;u<6;u+=1){t.save(),t.rotate(u*Math.PI/3),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-h);for(let p of a){let d=Lt*n*(1-p*.4);t.moveTo(0,-h*p),t.lineTo(Math.sin(s)*d,-h*p-Math.cos(s)*d),t.moveTo(0,-h*p),t.lineTo(-Math.sin(s)*d,-h*p-Math.cos(s)*d)}t.stroke(),t.restore()}t.beginPath(),t.arc(0,0,Lt*o*1.1,0,Math.PI*2),t.fill(),t.restore()}));let i=new Pr(e);return i.colorSpace=Et,i}function O0(){let e=document.createElement("canvas");e.width=Lt*ya,e.height=Lt;let t=e.getContext("2d");if(t)for(let r=0;r<ya;r+=1){let a=Lt*(r+.5),n=Lt/2;if(t.save(),t.translate(a,n),r===0||r===2){let s=Lt*(r===0?.42:.34),o=s*.22,l=t.createRadialGradient(0,0,1,0,0,s);l.addColorStop(0,"rgba(255, 250, 224, 1)"),l.addColorStop(.55,"rgba(245, 212, 132, 0.85)"),l.addColorStop(1,"rgba(235, 190, 96, 0)"),t.fillStyle=l,t.beginPath();for(let h=0;h<8;h+=1){let u=h%2===0?s:o,p=h*Math.PI/4;h===0?t.moveTo(Math.cos(p)*u,Math.sin(p)*u):t.lineTo(Math.cos(p)*u,Math.sin(p)*u)}t.closePath(),t.fill()}else if(r===1){let s=Lt*.34,o=t.createRadialGradient(0,0,1,0,0,s);o.addColorStop(0,"rgba(255, 248, 220, 0.95)"),o.addColorStop(.45,"rgba(246, 212, 136, 0.55)"),o.addColorStop(1,"rgba(246, 212, 136, 0)"),t.fillStyle=o,t.beginPath(),t.arc(0,0,s,0,Math.PI*2),t.fill()}else{let s=Lt*.32;t.fillStyle="rgba(255, 236, 224, 0.88)",t.beginPath(),t.ellipse(0,0,s*.58,s*.92,.35,0,Math.PI*2),t.fill()}t.restore()}let i=new Pr(e);return i.colorSpace=Et,i}function z0(){let e=document.createElement("canvas");e.width=Lt*ya,e.height=Lt;let t=e.getContext("2d");t&&[["rgba(255, 238, 232, 0.95)","rgba(244, 198, 190, 0.72)"],["rgba(255, 248, 226, 0.95)","rgba(242, 208, 136, 0.72)"],["rgba(255, 228, 222, 0.92)","rgba(232, 174, 168, 0.65)"],["rgba(255, 250, 238, 0.95)","rgba(236, 212, 162, 0.68)"]].forEach(([r,a],n)=>{let s=Lt*(n+.5),o=Lt/2,l=Lt*.34;t.save(),t.translate(s,o),t.rotate(n*.4-.5);let h=t.createRadialGradient(-l*.15,-l*.15,2,0,0,l);h.addColorStop(0,r),h.addColorStop(1,a),t.fillStyle=h,t.beginPath(),t.moveTo(0,-l*.9),t.bezierCurveTo(l*.75,-l*.45,l*.68,l*.55,0,l*.88),t.bezierCurveTo(-l*.68,l*.55,-l*.75,-l*.45,0,-l*.9),t.closePath(),t.fill(),t.restore()});let i=new Pr(e);return i.colorSpace=Et,i}function B0(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d");if(t){let r=t.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,"rgba(255, 252, 236, 1)"),r.addColorStop(.35,"rgba(248, 210, 118, 0.85)"),r.addColorStop(1,"rgba(230, 175, 70, 0)"),t.fillStyle=r,t.fillRect(0,0,64,64)}let i=new Pr(e);return i.colorSpace=Et,i}function k0(e,t,i,r,a){let n=new Po({size:t,color:i!=null?i:16777215,map:e,transparent:!0,depthWrite:!1,opacity:r!=null?r:.92,blending:a?Da:La});return n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aSize;
attribute float aRot;
attribute float aCell;
varying float vRot;
varying float vCell;`).replace("gl_PointSize = size;",`gl_PointSize = size * aSize;
	vRot = aRot;
	vCell = aCell;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vRot;
varying float vCell;`).replace("#include <map_particle_fragment>",`vec2 pc = gl_PointCoord - 0.5;
float cr = cos( vRot ), sr = sin( vRot );
pc = mat2( cr, -sr, sr, cr ) * pc + 0.5;
if ( pc.x < 0.0 || pc.x > 1.0 || pc.y < 0.0 || pc.y > 1.0 ) discard;
diffuseColor *= texture2D( map, vec2( ( pc.x + vCell ) / ${ya.toFixed(1)}, 1.0 - pc.y ) );`)},n.customProgramCacheKey=()=>`card-particles-${a?"add":"norm"}`,n}function V0(e){var M,w,L;let t=e.kind||"snow",i=(M=e.count)!=null?M:t==="gold"?36:40,r=(w=e.size)!=null?w:t==="gold"?.14:.15,a=e.z,n=t==="gold",s=new Float32Array(i*3),o=new Float32Array(i),l=new Float32Array(i),h=new Float32Array(i),u=new Float32Array(i),p=new Float32Array(i),d=new Float32Array(i),f=e.bounds||{xMin:.45,xMax:2.15,yMin:-.9,yMax:1.2},c=Math.max(.05,f.xMax-f.xMin),x=Math.max(.05,f.yMax-f.yMin);for(let b=0;b<i;b+=1){s[b*3]=f.xMin+Math.random()*c,s[b*3+1]=f.yMin+Math.random()*x,s[b*3+2]=a+Math.random()*.08;let H=Math.random();o[b]=.55+H*.9,u[b]=(n?.05+H*.11:.13+H*.19)*(.85+Math.random()*.3),h[b]=Math.floor(Math.random()*ya),l[b]=Math.random()*Math.PI*2,d[b]=(Math.random()-.5)*(t==="petals"?1.1:.75),p[b]=Math.random()*Math.PI*2}let m=new bt;m.setAttribute("position",new Ot(s,3)),m.setAttribute("aSize",new Ot(o,1));let _=new Ot(l,1);m.setAttribute("aRot",_),m.setAttribute("aCell",new Ot(h,1));let v=t==="gold"?O0():t==="petals"?z0():F0(),g=k0(v,r,e.color,(L=e.opacity)!=null?L:t==="gold"?.85:.92,t==="gold"),y=new Zh(m,g),S=m.getAttribute("position");return{points:y,setMask(b){let H=g.onBeforeCompile;g.onBeforeCompile=(F,E)=>{H(F,E),F.uniforms.uWindowMask={value:b},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWindowUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWindowUv=vec2(position.x/2.6,.5+position.y/3.64);`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uWindowMask;varying vec2 vWindowUv;`).replace("void main() {",`void main() {
if(texture2D(uWindowMask,vWindowUv).g<.25)discard;`)},g.customProgramCacheKey=()=>`window-particles-${t}`,g.needsUpdate=!0},update(b,H,F,E,T){if(T<=0)return;let D=F.xMax-F.xMin,B=F.yMax-F.yMin;if(!(D<=0||B<=0)){for(let G=0;G<i;G+=1){let W=S.getX(G),X=S.getY(G),Q=Math.sin(H*.8+p[G])*(t==="petals"?.12:.06);W+=(Q+E.x*N0)*b*T,X+=((n?u[G]:-u[G])+E.y*I0)*b*T,W<F.xMin?W+=D:W>F.xMax&&(W-=D),X<F.yMin?(X=F.yMax,W=F.xMin+Math.random()*D):X>F.yMax&&(X=F.yMin,W=F.xMin+Math.random()*D),S.setXY(G,W,X),l[G]+=d[G]*b*T}S.needsUpdate=!0,_.needsUpdate=!0}},dispose(){m.dispose(),g.dispose(),v.dispose()}}}var H0=3.1668000000000003,G0=.008,D_={"inside-left":{width:2.6,height:3.64,mirrored:!0,surfaceZ:-.022/2,outward:-1},"inside-right":{width:2.184,height:H0,mirrored:!1,surfaceZ:G0/2,outward:1}},_s={greeting:{box:{x0:.1,y0:.07,x1:.9,y1:.17},align:"left",multiline:!1,prefix:"Dear ",suffix:",",placeholder:"name"},body:{box:{x0:.1,y0:.24,x1:.9,y1:.78},align:"left",multiline:!0,prefix:"",suffix:"",placeholder:"Your letter"},signature:{box:{x0:.3,y0:.83,x1:.9,y1:.93},align:"right",multiline:!1,prefix:"\u2014 ",suffix:"",placeholder:"your name"}};function W0(e,t){return e==="greeting"?t.replace(/^\s*dear\b\s*/i,"").replace(/[\s,，]+$/,""):e==="signature"?t.replace(/^\s*[—–-]+\s*/,"").trimEnd():t}var fc=.6,X0=.05,mc=1.45,gc={greeting:.058,body:.05,signature:.052};function j0(e){var t;return(t=e.match(/[　-鿿＀-￯]|[^\s　-鿿＀-￯]+|\s+/g))!=null?t:[]}function Y0(e,t,i){let r=[],a="";for(let n of e)a&&i(a+n)>t?(r.push(a),a=n):a+=n;return a&&r.push(a),r}function q0(e,t,i){let r=[],a="";for(let n of j0(e)){if(/^\s+$/.test(n)){a&&(a+=n);continue}let s=i(n)>t?Y0(n,t,i):[n];for(let o of s)a&&i((a+o).trimEnd())>t?(r.push(a.trimEnd()),a=o):a+=o}return r.push(a.trimEnd()),r}function Z0(e,t,i){let r=e.split(/\r?\n/).flatMap(a=>q0(a,t,i));for(;r.length>1&&r[r.length-1]==="";)r.pop();return r}function J0(e,t,{measure:i,faceAspect:r}){let{box:a,multiline:n}=_s[t],s=(a.x1-a.x0)*r,o=a.y1-a.y0,l=null;for(let h=1;h>=fc-1e-9;h-=X0){let u=Math.round(h*100)/100,p=gc[t]*u,d=s/p,f=n?Z0(e,d,i):[e.replace(/\r?\n/g," ")],c=Math.max(0,...f.map(i))<=d+1e-9&&f.length*p*mc<=o+1e-9;if(l={lines:f,fontScale:u,overflow:!c},c)return l}return{...l,fontScale:fc}}var hn=192,K0={"hand-en":"--font-caveat","hand-zh":"--font-hand-zh",serif:null},vc={"hand-en":'"Caveat", cursive',"hand-zh":'"Kaiti SC", "STKaiti", cursive',serif:'Georgia, "Songti SC", "STSong", serif'};function _c(e){let t=K0[e];if(t&&typeof document<"u"){let i=getComputedStyle(document.body).getPropertyValue(t).trim();if(i)return`${i}, ${vc[e]}`}return vc[e]}var xc='"Bradley Hand", Noteworthy, "Hannotate SC", "HanziPen SC", "Kaiti SC", "Segoe Print", "Comic Sans MS", cursive',Q0='Georgia, "Songti SC", "STSong", serif';function $0(e){return e==="hand-en"?xc:e==="serif"?Q0:`${_c("hand-zh")}, ${xc}`}var yc="rgba(120, 113, 108, 0.55)";async function ev(e,t,i,r,a,n=!1){let{prefix:s,suffix:o,placeholder:l}=_s[t],h=n?l:W0(t,e),u=n?yc:r;e=s+h+o;let p=$0(i),d=L=>`500 ${L}px ${p}`;try{await document.fonts.load(d(hn),e)}catch{}let f=document.createElement("canvas").getContext("2d");if(!f)throw new Error("2D canvas unavailable: cannot draw text");f.font=d(hn);let c=J0(e,t,{measure:L=>f.measureText(L).width/hn,faceAspect:a}),{box:x,align:m,multiline:_}=_s[t],v=hn/gc[t],g=document.createElement("canvas");g.width=Math.ceil((x.x1-x.x0)*a*v),g.height=Math.ceil((x.y1-x.y0)*v);let y=g.getContext("2d");if(!y)throw new Error("2D canvas unavailable: cannot draw text");let S=hn*c.fontScale,M=S*mc;y.font=d(S),y.fillStyle=r,y.textAlign=m,y.textBaseline="middle";let w=_?0:(g.height-c.lines.length*M)/2;if(_){y.fillStyle=u;let L=m==="left"?0:g.width;c.lines.forEach((b,H)=>y.fillText(b,L,w+(H+.5)*M))}else{let L=[[s,r],[h,u],[o,n?yc:r]],b=L.reduce((F,[E])=>F+y.measureText(E).width,0),H=m==="left"?0:g.width-b;y.textAlign="left";for(let[F,E]of L)y.fillStyle=E,y.fillText(F,H,w+M/2),H+=y.measureText(F).width}return{canvas:g,aspect:g.width/g.height}}async function Mc(e,t){let i=e.getContext("2d"),r=e.width,a=e.height,n={greeting:t.recipient||"\u4F60",body:[t.title,t.message].filter(Boolean).join(`

`),signature:t.sender||""};for(let s of["greeting","body","signature"]){if(!n[s])continue;let{canvas:o}=await ev(n[s],s,"hand-zh","#2b2623",r/a),l=_s[s].box;i.drawImage(o,l.x0*r,l.y0*a,(l.x1-l.x0)*r,(l.y1-l.y0)*a)}t.date&&(i.textAlign="right",i.textBaseline="middle",i.font=`${a*.021}px Georgia,serif`,i.fillStyle="#6d6661",i.fillText(t.date.replaceAll("-","."),r*.9,a*.96))}var xs=30,bc=.66,tv=.74,iv=.86,rv=.08,Sc=.46,av=new Xe(.74,.7,.64),nv=16,sv=i0,xr={yaw:1.15,pitch:.6},wc={yaw:.0065,pitch:.005},Ec=5,Tc={snowArea:[218,140,504,655],glow:{at:[418,640],color:"#ffd27a",size:.5,intensity:.68,flicker:!0},particles:{kind:"snow",area:[218,140,504,655],count:40,size:.15}};function Ma(e,t,i){return e/(t*2*i)}function cl(e,t,i,r,a=!1){let n=Math.tan(Rt.degToRad(i/2)),s=r<1?Math.max(r,Sc):r,o=Math.max(r,Sc),l=a?.82:bc,h=a?.8:tv;return{closedZ:Math.max(Ma(t,l,n),Ma(e,h,n*s)),openZ:Math.max(Ma(t,bc,n),Ma(e*2,iv,n*o)),camYPerZ:a?0:-(rv/2)*2*n}}function Kt(e,t,i=!0){let r=new pi(e);return r.colorSpace=i?Et:Sr,r.anisotropy=t,r.needsUpdate=!0,r}function Ac(e,t,i){return{normal:Kt(e,i,!1),surface:Kt(t,i,!1)}}function ov(e,t){e.normalMap=t.normal,e.normalScale.set(1,1),e.roughnessMap=t.surface,e.metalnessMap=t.surface,e.roughness=1,e.metalness=1,e.normalScale.set(.62,.62),Cc(e)}function Cc(e){let t=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e)();e.onBeforeCompile=function(r,a){t.call(this,r,a),r.fragmentShader=r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float foilPixel=0.;
      #ifdef USE_METALNESSMAP
        foilPixel=texture2D(metalnessMap,vMetalnessMapUv).b;
      #endif
      roughnessFactor=max(roughnessFactor,mix(.70,.24,foilPixel));`)},e.customProgramCacheKey=()=>i+"-printed-paper"}function Rc(e,t){return typeof e=="number"?e:typeof e=="string"?new Xe(e).getHex():t}async function Pc(e,t,i){var ws,di,Bi,gn;let r=async ne=>{if(ne.endsWith("/layout.json"))return i.layout;if(ne.endsWith("/manifest.json"))return i.manifest;throw new Error("Missing embedded layout")},a=ne=>new Promise((he,pe)=>{let Ne=ne.startsWith("./art/baked/")?i.bakedPrefix+ne.slice(12):ne,Qe=i.files[Ne];if(!Qe){pe(new Error("Missing embedded artwork: "+Ne));return}let Ge=new Image;Ge.decoding="async",Ge.onload=()=>he(Ge),Ge.onerror=()=>{Ge.onerror=()=>pe(new Error("Artwork decode failed")),Ge.src=Qe+"?retry=1"},Ge.src=Qe});if(!e||typeof e.getContext!="function")throw new Error("createScene: a canvas element is required");let n=new ec({canvas:e,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),s=matchMedia("(max-width:767px)"),o=()=>s.matches&&!document.body.classList.contains("gift-running");function l(ne=e.clientWidth||innerWidth,he=e.clientHeight||innerHeight){return Math.min(Math.max(2,window.devicePixelRatio||1),s.matches?3:2.5,4096/Math.max(ne,he,1))}n.setPixelRatio(l()),n.shadowMap.enabled=!0,n.shadowMap.type=Us,n.toneMapping=Vs,n.toneMappingExposure=1,n.outputColorSpace=Et;let h=Math.min(16,n.capabilities.getMaxAnisotropy()),u=new Ao;u.background=null,n.setClearAlpha(0);let p=new os(n),d=p.fromScene(Lc(),.04);u.environment=d.texture,u.environmentIntensity=.25,u.add(new bu(16775672,1.3)),u.add(new gu(16775926,14734028,.45));let f=new ns(16775408,1.45);f.position.set(6.8,4.8,3.2),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.camera.near=1,f.shadow.camera.far=20,f.shadow.camera.left=-4,f.shadow.camera.right=4,f.shadow.camera.top=4,f.shadow.camera.bottom=-4,f.shadow.bias=-6e-4,u.add(f);let c=new Zt;u.add(c),f.target=c;let x=new ns(14477567,.65);x.position.set(-5.5,-2,2.8),u.add(x);let m=new Ui,_=new Ui;m.add(_);let v=new Ui;v.add(m),u.add(v);let g=g0(),y=new Wo(16774885,0,1.9,1.4);y.position.set(1.3,0,.55),_.add(y);let S=Kt(lv(l0(512,24)),h,!1);S.wrapS=Gi,S.wrapT=Gi,S.repeat.set(3.5,4.8999999999999995);let M=new va({color:15130065,roughness:.9,metalness:0,normalMap:S,normalScale:new me(.8,.8)}),w=new _i({roughness:.6,metalness:.55,normalMap:S,normalScale:new me(1,1)}),L=new va({roughness:.86,metalness:.01,normalMap:S,normalScale:new me(.9,.9)});L.color=new Xe(16777215);let b=new va({roughness:.86,metalness:.01,normalMap:S,normalScale:new me(.9,.9)}),H=new va({roughness:.82,metalness:.01,normalMap:S,normalScale:new me(.7,.7)}),F=new _i({roughness:.88,metalness:.01,normalMap:S,normalScale:new me(.9,.9)}),E=U0(w,940,1316);for(let ne of[M,w,L,b,H,F])g.install(ne);let T=new Di(2.6,3.64,.022,rl,1,1),D=new ht(T,[M,M,M,M,b,F]);D.position.set(1.3,0,0),D.castShadow=!0,D.receiveShadow=!0,_.add(D);let B=new Di(2.184,Xg,jg,rl,1,1),G=new ht(B,[M,M,M,M,H,M]);G.position.set(1.3,0,.016),G.castShadow=!0,G.receiveShadow=!0,_.add(G);let W=new Ui;W.position.set(0,0,.037),_.add(W);let X=new Di(2.6,3.64,.022,rl,1,1),Q=new ht(X,[M,M,M,M,w,L]);Q.position.set(1.3,0,.011),Q.castShadow=!0,Q.receiveShadow=!0,W.add(Q);let j=Kt(oc(),h),ie=new Qi({map:j,transparent:!0,depthWrite:!1,opacity:.85}),ce=new ht(new Ii(2.6*ln,3.64*nl),ie);ce.position.set(Ir.x,Ir.y,Ir.z),m.add(ce);let le=await r("./art/layout.json"),_e=le.size&&le.size[0]||940,se=le.size&&le.size[1]||1316;E.setSize(_e,se);let z=le.winterEffects!==!1,R=null;if(le.baked!==!1)try{let ne=await r("./art/baked/manifest.json");R=new Map(ne.entries.map(he=>[he.name,he]))}catch{R=null}let O=ne=>{let he=R&&R.get(ne);return he?a(`./art/baked/${he.normal}`).then(pe=>a(`./art/baked/${he.surface}`).then(Ne=>({normal:pe,surface:Ne}))):Promise.resolve(null)},k=await a(le.base),I=await O("base"),V=await Promise.all((le.items||[]).map(async ne=>{let he=await a(ne.src),pe=await O(`layer-${ne.id}`);return{spec:ne,img:he,reliefImgs:pe}})),C=[];if(w.map=Kt(k,h),I){let ne=Ac(I.normal,I.surface,h);ov(w,ne),w.envMap=d.texture,w.envMapIntensity=.65,C=[ne.normal,ne.surface]}else w.metalness=.02,w.roughness=.84;w.needsUpdate=!0;let N=le.motifs&&le.motifs[0]?await a(le.motifs[0].src):null,Z=le.backLine!==void 0?le.backLine:z?"Warm Wishes \xB7 Christmas Card":t&&t.title||"Warm Wishes";if(N){let ne=le.motifs[0];L.map=Kt(n0(k,{at:ne.at||[.5,.44],width:(ws=ne.width)!=null?ws:.52,turn:ne.turn,crop:N}),h);let he=le.motifs[1]||ne,pe=le.motifs[1]&&le.motifs[1].src!==ne.src?await a(le.motifs[1].src):N;F.map=Kt(sc(k,{at:he.at||[.5,.72],width:(di=he.width)!=null?di:.14,turn:he.turn,crop:pe},Z),h)}else L.map=Kt(ac(),h),F.map=Kt(sc(null,null,Z),h);L.needsUpdate=!0,b.map=Kt(ac(),h),b.needsUpdate=!0,F.needsUpdate=!0;let ee=nc(),$=nc();await Mc(ee,t),H.map=Kt(ee,h),H.needsUpdate=!0;let te=document.createElement("canvas");te.width=1880,te.height=200;let ue=Kt(te,h),ye=new Qi({map:ue,transparent:!0,depthWrite:!1}),Pe=new ht(new Ii(2.6,3.64*100/1316),ye);Pe.position.set(1.3,-1.59432,.047),W.add(Pe);function Le(){let ne=te.getContext("2d");ne.setTransform(2,0,0,2,0,0),ne.clearRect(0,0,940,100),ne.fillStyle=i.titleColor||"#355347",ne.textAlign="center",ne.textBaseline="middle";let he=38;do ne.font=`${he}px "LetterHand","Kaiti SC","STKaiti",cursive`,he--;while(ne.measureText(t.title||"").width>790&&he>20);ne.fillText(t.title||"",470,51),ue.needsUpdate=!0}Le();let ze=V.map((ne,he)=>{let pe=Kg(ne.spec.box,ne.img.width,ne.img.height),Ne=new Ii(pe.w,pe.h,nv,1);Ne.translate(pe.cx,pe.cy,Jg(ne.spec.lift));let Qe=Kt(ne.img,h),Ge,pt=[];if(ne.reliefImgs){let Gt=Ac(ne.reliefImgs.normal,ne.reliefImgs.surface,h);Ge=new _i({map:Qe,normalMap:Gt.normal,metalnessMap:Gt.surface,roughnessMap:Gt.surface,metalness:1,roughness:1,envMap:d.texture,envMapIntensity:.92,alphaTest:.5}),pt.push(Gt.normal,Gt.surface)}else Ge=new _i({map:Qe,roughness:.8,metalness:0,alphaTest:.5});g.install(Ge,1),ne.reliefImgs&&(Ge.normalScale.set(.7,.7),Cc(Ge));let _t=new _i({map:Qe,color:av,roughness:.9,alphaTest:.5});pt.push(_t);let Ht=new ht(Ne,Ge);Ht.castShadow=!0,Ht.receiveShadow=!0;let ri=new ht(Ne,_t);return ri.position.z=-Zg,ri.castShadow=!0,Ht.add(ri),Q.add(Ht),{mesh:Ht,baseZ:ne.spec.lift,bob:ne.spec.bob||0,phase:he*1.3,impulse:0,geometry:Ne,material:Ge,texture:Qe,owned:pt,bend:ds(Ne)}}),Oe=le.live!==void 0?le.live:z?M0:null,Ke=Oe?b0(Oe):null;Oe&&E.setMovers(T0(Oe,Ke));let He=le.particles!==void 0?le.particles:z?Tc.particles:null,De=null,We=null,qe=null,$e=null,Ae=0,ft={xMin:.45,xMax:2.15,yMin:-.9,yMax:1.2};if(He){let ne=He.area||[160,120,_e-320,se-360];if(ft={xMin:ne[0]/_e*2.6,xMax:(ne[0]+ne[2])/_e*2.6,yMax:(.5-ne[1]/se)*3.64,yMin:(.5-(ne[1]+ne[3])/se)*3.64},$e=V0({kind:He.kind||"snow",count:He.count,size:He.size,color:He.color!==void 0?Rc(He.color,16777215):void 0,opacity:He.opacity,z:.062,bounds:ft}),W.add($e.points),(He.kind||"snow")==="snow"&&z&&(De=Kt(s0(),h,!1),De.wrapS=Gi,De.wrapT=Gi,We=new Qi({map:De,transparent:!0,opacity:.9,depthWrite:!1}),qe=new ht(new Ii(2.6,3.64),We),qe.position.set(1.3,0,.024999999999999998),W.add(qe),le.cover))try{let he=await a(le.cover),pe=o0(he,ne,le.maskShape),Ne=pe.getContext("2d").getImageData(0,0,pe.width,pe.height).data;for(let Qe=1;Qe<Ne.length;Qe+=4)Ne[Qe]>64&&Ae++;Ae/=pe.width*pe.height,We.alphaMap=Kt(pe,h,!1),We.needsUpdate=!0,$e.setMask(We.alphaMap)}catch{}}let at=le.glow!==void 0?le.glow:z?Tc.glow:null,Bt=null,xt=null,Dt=null,li=.65,Y=!0;if(at&&Array.isArray(at.at)){let ne=Rc(at.color,16765562);li=(Bi=at.intensity)!=null?Bi:.68,Y=at.flicker!==!1,xt=new Wh({map:Kt(hv(),h),color:ne,transparent:!0,opacity:.72,depthWrite:!1,blending:Da}),Bt=new of(xt);let he=at.at[0]/_e*2.6,pe=(.5-at.at[1]/se)*3.64;Bt.position.set(he,pe,.067);let Ne=((gn=at.size)!=null?gn:.5)*1.05;Bt.scale.set(Ne,Ne,1),W.add(Bt),Dt=new Wo(ne,li,1.45),Dt.position.set(he,pe,.372),W.add(Dt)}let yt=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ft=yt?0:1,et=yt?$g:void 0,yi=yt?0:32,Br=new Float32Array(yi*3),hi=new Float32Array(yi*3),gi=new bt;gi.setAttribute("position",new Ot(Br,3));let ui=B0(),Oi=new Po({size:.028,color:15117372,map:ui,transparent:!0,opacity:0,depthWrite:!1,blending:Da}),Ai=new Zh(gi,Oi);u.add(Ai);let ci=0;function Xt(ne){if(yt)return;ci=ne?1.05:1.5;let he=gi.getAttribute("position"),pe=ne?.08:1;for(let Ne=0;Ne<yi;Ne+=1){he.setXYZ(Ne,(ne?ne.x:0)+(Math.random()-.5)*.5*pe,(ne?ne.y:0)+(Math.random()-.5)*2.4*pe,(ne?ne.z:.35)+Math.random()*.3*pe);let Qe=Math.random()*Math.PI*2,Ge=(.8+Math.random()*2.1)*(ne?.42:1);hi[Ne*3]=Math.cos(Qe)*Ge,hi[Ne*3+1]=Math.sin(Qe)*Ge*.75+.4,hi[Ne*3+2]=(Math.random()-.15)*1.5}he.needsUpdate=!0}let ut=new ni(xs,1,.1,100),Ci=Wg({canvas:e,camera:ut,scene:u,root:m,rig:v,face:D,width:2.6,height:3.64}),jt=cl(2.6,3.64,xs,1,o()),Ri=new om,zi=new me,Mi={cover:ds(X),right:ds(T),sheet:ds(B)},Qt=0,Ut={x:0,v:0},ii={x:0,v:0},ir=0,rr=0,A=0,J=0,re=0,oe=0,ae=!1,ve=0,Ce=0,Ue=!1,ke=0,Ze=0,Be={x:0,y:0},Je=0,je=0,q=!1,P=!1,K=!0,de=!1,fe=1,Me=0,Ie=0,be=0,Ee=performance.now(),Ye=Number.NaN,xe=Number.NaN;function ge(ne,he){let pe=Math.min(1,Math.max(-1,Number.isFinite(ne)?ne:0));ir=Math.min(1,Math.max(-1,Number.isFinite(he)?he:0))*.6,rr=pe*.9}function Se(ne,he){let pe=e.getBoundingClientRect();return!pe.width||!pe.height?!1:(zi.set((ne-pe.left)/pe.width*2-1,-(2*((he-pe.top)/pe.height))+1),Ri.setFromCamera(zi,ut),Ri.intersectObjects([Q,G,D],!1).length>0)}function we(ne,he){let pe=e.getBoundingClientRect();if(!pe.width||!pe.height)return null;zi.set((ne-pe.left)/pe.width*2-1,-(2*((he-pe.top)/pe.height))+1),Ri.setFromCamera(zi,ut);let Ne=Ri.intersectObject(Q,!1).find(Qe=>Qe.face);return Ne?{point:Ne.point,local:Q.worldToLocal(Ne.point.clone())}:null}function Fe(){let ne=e.parentElement;if(!ne)return;let he=new U,pe=1/0,Ne=1/0,Qe=-1/0,Ge=-1/0;for(let[_t,Ht]of[[-1.3,1.82],[1.3,1.82],[1.3,-1.82],[-1.3,-1.82]]){he.set(_t,Ht,0),D.localToWorld(he),he.project(ut);let ri=(he.x+1)/2*e.clientWidth,Gt=(1-he.y)/2*e.clientHeight;pe=Math.min(pe,ri),Qe=Math.max(Qe,ri),Ne=Math.min(Ne,Gt),Ge=Math.max(Ge,Gt)}let pt=ne.style;pt.setProperty("--page-x",`${Math.round(pe)}px`),pt.setProperty("--page-y",`${Math.round(Ne)}px`),pt.setProperty("--page-w",`${Math.round(Qe-pe)}px`),pt.setProperty("--page-h",`${Math.round(Ge-Ne)}px`)}function Re(){let ne=e.parentElement,he=Math.max(1,(ne?ne.clientWidth:0)||e.clientWidth||window.innerWidth),pe=Math.max(1,(ne?ne.clientHeight:0)||e.clientHeight||window.innerHeight),Ne=l(he,pe);n.getPixelRatio()!==Ne&&n.setPixelRatio(Ne),n.setSize(he,pe,!1),ut.aspect=he/pe,jt=cl(2.6,3.64,xs,he/pe,o()),ie.opacity=s.matches?.55:.85,ut.updateProjectionMatrix()}function Ve(ne){let he=Ut.v===0&&ii.v===0;Ut=t0(Ut,Qt*on,ne,et),ii=rc(ii,Qt>.5?1:0,e0,ne);let pe=Ut.x,Ne=Rt.clamp(pe/on,0,1),Qe=Math.sin(Math.min(Math.PI,pe/on)*Math.PI),Ge=sv*Qe;if(he&&Ge===0&&xe===0&&pe===Ye)return Ne;xe=Ge,Ye=pe,W.rotation.y=-pe,ps(X,2.6,Ge,Mi.cover);for(let ri of ze)ps(ri.geometry,2.6,Ge,ri.bend);ps(T,2.6,Ge*.35,Mi.right),ps(B,2.184,Ge*.35,Mi.sheet);let pt=1-.45*Qe;L.color.setRGB(1,1,1).multiplyScalar(pt),b.color.setRGB(1,1,1).multiplyScalar(1-.28*(1-pt)),_.position.x=-1.3*(1-ii.x);let _t=Math.min(0,2.6*Math.cos(pe)),Ht=2.6-_t;return ce.position.x=_.position.x+(_t+2.6)/2+Ir.x,ce.scale.set((Ht+2.6*(ln-1))/(2.6*ln),1,1),Ne}function dt(ne){var Kc;if(P)return;if(!K||document.hidden){Ee=ne,Ie=requestAnimationFrame(dt);return}let he=de?0:Math.min(.05,(ne-Ee)/1e3);Ee=ne,be+=he,!q&&!yt&&be>.45&&Oe&&Ke&&(q=!0,Oe.greet&&Oe.greet.length&&hl(Ke,Oe.greet,.75));let pe=Ve(he),Ne=1-Math.min(1,pe*1.4);if(!ae&&(re!==0||oe!==0)){let Ct=Math.exp(-Ec*he),Wt=(1-Ct)/Ec;J=Rt.clamp(J+re*wc.yaw*Wt,-xr.yaw,xr.yaw),A=Rt.clamp(A+oe*wc.pitch*Wt,-xr.pitch,xr.pitch),re*=Ct,oe*=Ct,Math.hypot(re,oe)<5&&(re=0,oe=0)}let Qe=Math.exp(-he*4.5);Ze*=Qe,Be.x*=Qe,Be.y*=Qe,Je=Math.max(0,Je-he*1.25);let Ge=Ne*Ft,pt=Math.sin(be*1.15)*.016*Ge,_t=Math.sin(be*.8)*.004*Ge,Ht=(o()?.03:.012)*Ne,ri=(o()?-.065:-.035)*Ne,Gt=Ht+ir+A+Ce*.06*Ne,vn=ri+rr+J+ve*.08*Ne,Es=1-Math.exp(-he*8);m.position.y+=(pt-m.position.y)*Es,m.rotation.x+=(Gt-m.rotation.x)*Es,m.rotation.y+=(vn-m.rotation.y)*Es,m.rotation.z+=(_t-m.rotation.z)*Es,c.position.x=Rt.lerp(c.position.x,(ve+J*.4)*1.2,1-Math.exp(-he*4)),c.position.y=Rt.lerp(c.position.y,(-Ce-A*.4)*.9,1-Math.exp(-he*4));let u1=Ue&&pe<.4?ke:0;y.intensity=Rt.lerp(y.intensity,u1,1-Math.exp(-he*8));let c1=Rt.lerp(jt.closedZ,jt.openZ,ii.x),Jc=o()||ut.aspect<.85;ut.position.x=Jc?1.3*ii.x:0;let d1=Jc?jt.closedZ:c1;if(ut.position.z+=(d1-ut.position.z)*Math.min(1,he*8),ut.position.y=jt.camYPerZ*ut.position.z,Ke&&!yt&&pe<.95&&(E0(Ke,he*Ft,Ze),E.writePose(Ke)),Dt&&Bt&&xt){let Ct=yt||!Y?1:1+Math.sin(be*5.2)*.07+Math.sin(be*13.7)*.04+Math.sin(be*1.9)*.05,Wt=1+Je*1.6;Dt.intensity=li*Ct*Wt*(.15+.85*Ne),Bt.visible=pe<.7,xt.opacity=Math.min(1,.68*Ct*Wt*(.2+.8*Ne))}$e&&($e.points.visible=pe<.9,$e.points.material.opacity=((Kc=He.opacity)!=null?Kc:He.kind==="gold"?.85:.92)*Ne,$e.update(he,be,ft,Be,Ft)),We&&qe&&De&&(We.opacity=.55*Ne,qe.visible=pe<.9,yt||(De.offset.y=(De.offset.y-he*(.02-Be.y*.005))%1,De.offset.x=(De.offset.x+he*Be.x*.012)%1));let p1=je;if(je=Math.max(0,je-he*1.8),!yt)for(let Ct of ze){Ct.impulse=Math.max(Ct.impulse,p1*.6);let Wt=Math.sin(be*2.1+Ct.phase)*(Ct.bob+Ct.impulse*.015);Ct.mesh.position.z=Wt+Ct.baseZ*(fe-1),Ct.impulse=Math.max(0,Ct.impulse-he*2.4)}if(ci>0){ci=Math.max(0,ci-he);let Ct=gi.getAttribute("position");for(let Wt=0;Wt<yi;Wt+=1){let f1=Ct.getX(Wt)+hi[Wt*3]*he,m1=Ct.getY(Wt)+hi[Wt*3+1]*he,g1=Ct.getZ(Wt)+hi[Wt*3+2]*he;hi[Wt*3+1]-=.75*he,Ct.setXYZ(Wt,f1,m1,g1)}Ct.needsUpdate=!0,Oi.opacity=Math.min(.4,ci/1.05)}else Oi.opacity=0;g.update(y,ut),Ci.update(),Ai.visible=!Ci.stats().active,n.render(u,ut),Fe(),Ie=requestAnimationFrame(dt)}Re(),window.addEventListener("resize",Re);let kt=e.parentElement&&typeof ResizeObserver<"u"?new ResizeObserver(Re):null;kt&&e.parentElement&&kt.observe(e.parentElement);let At=new or(1,1),Vt=n.getRenderTarget();n.setRenderTarget(At);let nt=n.compileAsync(u,ut);return n.setRenderTarget(Vt),await nt,At.dispose(),ut.position.set(0,jt.camYPerZ*jt.closedZ,jt.closedZ),Ie=requestAnimationFrame(ne=>{Ee=ne,dt(ne)}),{setActive(ne){K=!!ne,Ee=performance.now()},setPaused(ne){de=!!ne},setDeparture(ne){Ci.set(ne)},getPresentation(){return Ci.rect()},resize:Re,async updateCard(ne){let he=++Me;t={...ne},await document.fonts.ready,!(he!==Me||P)&&(ee.getContext("2d").drawImage($,0,0),await Mc(ee,t),!P&&(H.map.needsUpdate=!0,Le()))},setPaperDepth(ne){fe=Math.max(0,Math.min(100,Number(ne)))/60;for(let he of ze)he.mesh.position.z=he.baseZ*(fe-1)},getStats(){let ne=$e==null?void 0:$e.points.geometry.attributes.position.array;return{renderer:"WebGL2",normalMaps:1+ze.filter(he=>he.material.normalMap).length,layerCount:ze.length,hinge:Ut.x,bend:xe,elapsed:be,wind:{...Be},snowCount:ne?ne.length/3:0,snowSample:ne?Array.from(ne.slice(0,12)):[],departure:Ci.stats(),frozen:de,active:K,paperDepth:fe,snowMaskCoverage:Ae,pixelRatio:n.getPixelRatio(),mobileFraming:o(),renderSize:{width:e.width,height:e.height},letterTexture:{width:ee.width,height:ee.height},anisotropy:h,shadowSize:f.shadow.mapSize.x}},capture(ne=1400,he=1960){let pe=n.getSize(new me),Ne=n.getPixelRatio(),Qe=ut.aspect,Ge=ut.position.clone(),pt={...Ut},_t={...ii};Ut={x:Qt*on,v:0},ii={x:Qt,v:0},xe=Number.NaN,Ve(0),n.setPixelRatio(1),n.setSize(ne,he,!1),ut.aspect=ne/he,ut.updateProjectionMatrix();let Ht=Math.tan(Rt.degToRad(xs/2)),ri=Math.max(Ma(3.64,.88,Ht),Ma(2.6*(Qt?2:1),.9,Ht*ne/he));ut.position.set(0,0,ri),n.render(u,ut);let Gt=document.createElement("canvas");Gt.width=ne,Gt.height=he;let vn=Gt.getContext("2d");return vn.fillStyle="#faf9f7",vn.fillRect(0,0,ne,he),vn.drawImage(e,0,0),n.setPixelRatio(Ne),n.setSize(pe.x,pe.y,!1),Ut=pt,ii=_t,xe=Number.NaN,Ve(0),ut.aspect=Qe,ut.position.copy(Ge),ut.updateProjectionMatrix(),n.render(u,ut),Gt},setOpen(ne,he=!1){let pe=ne?1:0;if(pe===1&&Qt===0&&(Xt(),A=0,J=0,re=0,oe=0),Qt=pe,he||yt){Ut={x:pe*on,v:0},ii={x:pe,v:0},xe=Number.NaN,Ve(0);let Ne=o()||ut.aspect<.85,Qe=Ne?jt.closedZ:Rt.lerp(jt.closedZ,jt.openZ,pe);ut.position.set(Ne?1.3*pe:0,jt.camYPerZ*Qe,Qe)}},setTilt(ne,he){ge(ne,he)},setPointer(ne,he,pe,Ne=0,Qe=0){if(Ue=!!pe,!Ue){ve=0,Ce=0,ke=0;return}let Ge=e.getBoundingClientRect();Ge.width>0&&Ge.height>0&&(ve=Rt.clamp((ne-Ge.left)/Ge.width*2-1,-1,1),Ce=Rt.clamp((he-Ge.top)/Ge.height*2-1,-1,1)),Number.isFinite(Ne)&&(Ze=Rt.clamp(Ze+Ne*.0011,-1,1),Be.x=Rt.clamp(Be.x+Ne*.005,-4,4)),Number.isFinite(Qe)&&(Be.y=Rt.clamp(Be.y-Qe*.005,-4,4));let pt=we(ne,he);if(pt){let _t=_.worldToLocal(pt.point.clone());y.position.set(_t.x,_t.y,.542),ke=1.65}else ke=0},setOrbit(ne,he,pe=!0){ae=!!pe,A=Rt.clamp(Number.isFinite(ne)?ne:0,-xr.pitch,xr.pitch),J=Rt.clamp(Number.isFinite(he)?he:0,-xr.yaw,xr.yaw),ae&&(re=0,oe=0)},getOrbit(){return{x:A,y:J}},releaseOrbit(ne=0,he=0){ae=!1,re=Rt.clamp(Number.isFinite(ne)?ne:0,-1800,1800),oe=Rt.clamp(Number.isFinite(he)?he:0,-1800,1800),je=Math.max(je,Rt.clamp(Math.hypot(re,oe)/1400,0,.7))},hitCard(ne,he){return Se(ne,he)},tapAt(ne,he){if(Qt>.5||!Oe||!Ke)return!1;let pe=we(ne,he);if(!pe)return!1;let Ne=R0(pe.local,_e,se),Qe=C0(Oe,Ne.x,Ne.y);if(Qe.kind==="glow")return Je=1,Oe.glowKick&&hl(Ke,Oe.glowKick,1.15),je=Math.max(je,.45),Xt(pe.point),!0;if(Qe.kind==="tap"){if(Qe.tap.kick&&hl(Ke,Qe.tap.kick,1.1),Qe.tap.lift&&(je=Math.max(je,.55)),Qe.tap.sparkle){let Ge=P0(Qe.tap.sparkle,_e,se),pt=Q.localToWorld(new U(Ge.x,Ge.y,.022+.06));Xt(pt)}else Xt(pe.point);return!0}return!1},dispose(){if(v.removeFromParent(),P)return;P=!0,cancelAnimationFrame(Ie),Pe.geometry.dispose(),ye.dispose(),ue.dispose(),window.removeEventListener("resize",Re),kt&&kt.disconnect();for(let he of ze){he.mesh.removeFromParent(),he.geometry.dispose(),he.texture.dispose(),he.material.dispose();for(let pe of he.owned)pe.dispose()}for(let he of C)he.dispose();X.dispose(),T.dispose(),B.dispose(),$e&&$e.dispose(),qe&&We&&De&&(qe.geometry.dispose(),We.alphaMap&&We.alphaMap.dispose(),We.dispose(),De.dispose()),xt&&(xt.map&&xt.map.dispose(),xt.dispose()),Dt&&Dt.dispose(),gi.dispose(),Oi.dispose(),ui.dispose(),y.dispose(),ce.geometry.dispose(),ie.dispose();for(let he of[M,w,L,b,H,F])he.dispose();S.dispose(),j.dispose(),w.map&&w.map.dispose(),L.map&&L.map.dispose(),b.map&&b.map.dispose(),F.map&&F.map.dispose(),H.map&&H.map.dispose(),d.dispose(),p.dispose(),n.dispose(),m.removeFromParent();let ne=e.parentElement;if(ne)for(let he of["--page-x","--page-y","--page-w","--page-h"])ne.style.removeProperty(he)}}}function lv(e){let t=Math.round(Math.sqrt(e.length/4)),i=document.createElement("canvas");i.width=t,i.height=t;let r=i.getContext("2d");return r&&r.putImageData(new ImageData(e,t,t),0,0),i}function hv(){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");if(t){let i=t.createRadialGradient(128,128,4,128,128,124);i.addColorStop(0,"rgba(255, 245, 200, 0.95)"),i.addColorStop(.28,"rgba(255, 208, 110, 0.55)"),i.addColorStop(.62,"rgba(255, 180, 75, 0.16)"),i.addColorStop(1,"rgba(255, 180, 75, 0)"),t.fillStyle=i,t.fillRect(0,0,256,256)}return e}function Lc(){let e=new Ao,t=new Di;t.deleteAttribute("uv");let i=new _i({side:ai}),r=new _i,a=new Wo(16777215,900,28,2);a.position.set(.418,16.199,.3),e.add(a);let n=new ht(t,i);n.position.set(-.757,13.219,.717),n.scale.set(31.713,28.305,28.591),e.add(n);let s=[[-10.906,2.009,1.846,0,-.195,2.328,7.905,4.651],[-5.607,-.754,-.758,0,.994,1.97,1.534,3.955],[6.167,.857,7.803,0,.561,3.927,6.285,3.687],[-2.017,.018,6.124,0,.333,2.002,4.566,2.062],[2.291,-.756,-2.621,0,-.286,1.546,1.552,1.496],[-2.193,-.369,-5.547,0,.516,3.875,3.482,2.982]];for(let h of s){let u=new ht(t,r);u.position.set(h[0],h[1],h[2]),u.rotation.set(h[3],h[4],0),u.scale.set(h[5],h[6],h[7]),e.add(u)}let o=[[-16.116,14.37,8.208,.1,2.428,2.739,50],[-16.109,18.021,-8.207,.1,2.425,2.751,50],[14.904,12.198,-1.832,.15,4.265,6.331,17],[-.462,8.89,14.52,4.38,5.441,.088,43],[3.235,11.486,-12.541,2.5,2,.1,20],[0,20,0,1,.1,1,100]];for(let h of o){let u=new ht(t,new Qi);u.material.color.setScalar(h[6]),u.position.set(h[0],h[1],h[2]),u.scale.set(h[3],h[4],h[5]),e.add(u)}let l=[[-4.2,4.8,13.8,11,8,.2,16775404,6.5],[3.8,1.4,14.2,10,7.5,.2,16775922,3.2]];for(let h of l){let u=new ht(t,new Qi({color:new Xe(h[6]).multiplyScalar(h[7])}));u.position.set(h[0],h[1],h[2]),u.scale.set(h[3],h[4],h[5]),e.add(u)}return e}var uv=class{constructor(e,t,i,r,a){this.canvas=e,this.stage=e.parentElement,this.readState=t,this.artData=i,this.onFlip=r,this.onFailure=a,this.active=!1,this.open=!1,this.pending=!1,this.failed=new Set,e.addEventListener("pointermove",s=>{if(!this.engine)return;let o=performance.now(),l=this.pointer||{x:s.clientX,y:s.clientY,t:o-16},h=Math.max(.008,(o-l.t)/1e3),u=(s.clientX-l.x)/h,p=(s.clientY-l.y)/h;this.pointer={x:s.clientX,y:s.clientY,t:o,vx:u,vy:p};let d=this.engine.hitCard(s.clientX,s.clientY);if(this.engine.setPointer(s.clientX,s.clientY,d,u,p),this.drag){let f=s.clientX-this.drag.x,c=s.clientY-this.drag.y;Math.hypot(f,c)>5&&(this.drag.moved=!0),this.engine.setOrbit(this.drag.orbit.x+c*.0025,this.drag.orbit.y+f*.0035,!0)}}),e.addEventListener("pointerleave",()=>{var s;this.drag||((s=this.engine)==null||s.setPointer(0,0,!1),this.pointer=null)}),e.addEventListener("pointerdown",s=>{var o;(o=this.engine)!=null&&o.hitCard(s.clientX,s.clientY)&&(this.drag={x:s.clientX,y:s.clientY,orbit:this.engine.getOrbit(),moved:!1},e.setPointerCapture(s.pointerId))});let n=s=>{var l,h,u;let o=this.drag;this.drag=null,o&&(o.moved?(u=this.engine)==null||u.releaseOrbit(((l=this.pointer)==null?void 0:l.vx)||0,((h=this.pointer)==null?void 0:h.vy)||0):s.type==="pointerup"&&this.onFlip(!1))};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("keydown",s=>{if((s.key==="Enter"||s.key===" ")&&(s.preventDefault(),this.onFlip(!0)),["ArrowLeft","ArrowRight"].includes(s.key)&&this.engine){s.preventDefault();let o=this.engine.getOrbit();this.engine.setOrbit(o.x,o.y+(s.key==="ArrowLeft"?-.08:.08),!1)}})}update(){var t;let e=this.readState();if(this.wanted=e.cover,!this.artData.layouts[this.wanted]){this.stage.classList.remove("gl-ready"),(t=this.engine)==null||t.setActive(!1);return}if(this.key===this.wanted&&this.engine){let i=JSON.stringify([e.recipient,e.title,e.message,e.sender,e.date]);this.textKey!==i&&(this.textKey=i,clearTimeout(this.textTimer),this.textTimer=setTimeout(()=>{var r;return(r=this.engine)==null?void 0:r.updateCard(this.readState())},40)),this.engine.setPaperDepth(e.paperDepth),this.stage.classList.add("gl-ready"),this.engine.setActive(this.active)}else this.active&&!this.pending&&!this.failed.has(this.wanted)&&this.initialize()}async initialize(){var e,t;this.pending=!0,this.stage.classList.remove("gl-ready");try{for(;this.active&&this.wanted!==this.key&&this.artData.layouts[this.wanted];){let i=this.wanted,r=this.artData.layouts[i];(e=this.engine)==null||e.dispose(),this.engine=null,this.key=null;let a=await Pc(this.canvas,{...this.readState()},{layout:r,files:this.artData.files,manifest:{entries:r.materials},bakedPrefix:"/assets/cards/"+i+"/baked/",titleColor:i==="gift-atelier"?"#f5e3c1":"#355347"});this.engine=a,this.key=i,this.textKey="",a.setOpen(this.open,!0),a.setPaperDepth(this.readState().paperDepth),a.setActive(this.active),i===this.wanted&&this.stage.classList.add("gl-ready")}this.update()}catch(i){this.failed.add(this.wanted),this.stage.classList.remove("gl-ready"),this.error=String(i.message),(t=this.onFailure)==null||t.call(this,i)}finally{this.pending=!1}}setActive(e){var t;this.active=e,(t=this.engine)==null||t.setActive(e),e&&this.update()}setOpen(e,t=!1){var i;this.open=e,(i=this.engine)==null||i.setOpen(e,t)}resize(){var e;(e=this.engine)==null||e.resize()}get ready(){return!!(this.engine&&this.key===this.wanted&&this.stage.classList.contains("gl-ready"))}capture(e,t){return this.ready?this.engine.capture(e,t):null}getStats(){var e,t;return{ready:this.ready,pending:this.pending,key:this.key,error:this.error||null,...(e=this.engine)==null?void 0:e.getStats(),presentation:(t=this.engine)==null?void 0:t.getPresentation()}}};function ys(e,t){let i=Math.sin(e*127.1+t*311.7)*43758.5453;return i-Math.floor(i)}function Dc(e,t,i=0){let r=Math.floor(e),a=Math.floor(t),n=e-r,s=t-a,o=n*n*(3-2*n),l=s*s*(3-2*s),h=v=>i>0?(v%i+i)%i:v,u=h(r),p=h(r+1),d=h(a),f=h(a+1),c=ys(u,d),x=ys(p,d),m=ys(u,f),_=ys(p,f);return c+(x-c)*o+(m-c)*l+(c-x-m+_)*o*l}function cv(e,t,i){let r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)}function dv(e,t,i,r=0){let a=Dc(e/i,t/i,r),n=Dc(e/(i*.5)+19.7,t/(i*.5)+7.3,r*2);return cv(.18,.88,a*.68+n*.32)}function Uc(e,t,i,r,a){let n=new Uint8ClampedArray(t*i*4),s=(o,l)=>{let h=a?(o+t)%t:Math.min(t-1,Math.max(0,o)),u=a?(l+i)%i:Math.min(i-1,Math.max(0,l));return e[u*t+h]};for(let o=0;o<i;o+=1)for(let l=0;l<t;l+=1){let h=-(s(l+1,o)-s(l-1,o))*r,u=(s(l,o+1)-s(l,o-1))*r,p=1/Math.sqrt(h*h+u*u+1),d=(o*t+l)*4;n[d]=(h*p*.5+.5)*255,n[d+1]=(u*p*.5+.5)*255,n[d+2]=(p*.5+.5)*255,n[d+3]=255}return n}function pv(e,t){let i=e/t,r=new Float32Array(e*e);for(let a=0;a<e;a+=1)for(let n=0;n<e;n+=1)r[a*e+n]=dv(n,a,i,t);return Uc(r,e,e,1.6,!0)}function fv(e=512,t=24){let i=document.createElement("canvas");return i.width=i.height=e,i.getContext("2d").putImageData(new ImageData(pv(e,t),e,e),0,0),i}var mv={ivory:{paper:"#f1e9dc",ink:"#3a2f28"},kraft:{paper:"#c6a682",ink:"#3b2a1c"},sage:{paper:"#b7c4ad",ink:"#2c3a2a"},midnight:{paper:"#2d3a52",ink:"#efe6d4"}},gv={red:{color:"#8f1d1d",metalness:.05},green:{color:"#2c5639",metalness:.05},gold:{color:"#b8892e",metalness:.75},navy:{color:"#22324f",metalness:.05}},vv=3,Nc=4,_v=1.75,Ic=.024,Fc=-.08,xv=Nc/2+3.64/2+.25,yv=.55,Mv={rotX:-.1,rotY:0,rotZ:.05},bv={rotX:0,rotY:0,rotZ:0},Sv=-7.5,un=Object.freeze({x:0,y:0,z:0,rotX:.015,rotY:-.04,rotZ:-.006}),wv={lookY:0,distance:1,oblique:0},Ev={lookY:1.6,distance:1.5,oblique:1},Tv={lookY:.6,distance:1.3,oblique:1},Av={lookY:.15,distance:.92,oblique:.6},dl=e=>Math.min(1,Math.max(0,e)),cn=(e,t,i)=>dl((e-t)/(i-t)),dn=e=>{let t=dl(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},si=(e,t,i)=>e*(1-i)+t*i,pl=(e,t,i)=>({lookY:si(e.lookY,t.lookY,i),distance:si(e.distance,t.distance,i),oblique:si(e.oblique,t.oblique,i)});function Cv(e){let t=e-1.82,i=dl((t-_v)/.4);return i*i*(3-2*i)}function Rv(e,t){let i=Cv(t);return{x:0,y:e+t,z:si(Ic,yv,i),...Pv(bv,Mv,i)}}function Pv(e,t,i){return{rotX:si(e.rotX,t.rotX,i),rotY:si(e.rotY,t.rotY,i),rotZ:si(e.rotZ,t.rotZ,i)}}var Or=4.4;function Oc(e){let t=Math.min(e,Or),i=dn(cn(t,0,1)),r=dn(cn(t,.3,1.4)),a=dn(cn(t,1.5,3.1)),n=dn(cn(t,3.1,Or)),s=si(0,Sv,n),o=si(Fc,xv,a),l=Rv(0,o);n>0&&(l={x:0,y:si(l.y,un.y,n),z:si(l.z,un.z,n),rotX:si(l.rotX,un.rotX,n),rotY:si(l.rotY,un.rotY,n),rotZ:si(l.rotZ,un.rotZ,n)});let h=pl(Av,Tv,i);return h=pl(h,Ev,dn(cn(t,1.5,3.1))),h=pl(h,wv,n),{phase:t>=Or?"done":t>=3.1?"leave":t>=1.5?"out":"unfold",envelope:{y:s},card:l,flapFold:1-r,camera:h}}var lt={w:vv,h:Nc,backZ:0,backThickness:.012,cardInY:Fc,cardSlotZ:Ic,flapThickness:.012,sideZ:.042,bottomZ:.058,flapHingeZ:.004,apexY:.15,sideTopInset:.04,sideApexX:.12,flapDepth:2.02};function Lv(e,t,i){let r=Math.min(1,Math.max(0,e)),a=1.2*Math.sin(Math.PI*r),n=.072*(1-(1-r)**3),s=i/t,o=[{y:0,z:n}],l=0,h=0;for(let u=0;u<t;u+=1){let p=(u+.5)/t,d=Math.min(Math.PI,Math.max(0,Math.PI*r+a*(.5-p)));l+=Math.cos(d)*s,h+=Math.sin(d)*s,o.push({y:l,z:h+n})}return o}var Ms=32;function pn(e,t){let i=document.createElement("canvas");i.width=e,i.height=t;let r=i.getContext("2d");if(!r)throw new Error("2D canvas unavailable: cannot draw the envelope");return[i,r]}function Dv(e,t=768){let[i,r]=pn(t,t);r.fillStyle=e,r.fillRect(0,0,t,t);for(let a=0;a<40;a+=1){let n=r.createRadialGradient(Math.random()*t,Math.random()*t,0,Math.random()*t,Math.random()*t,180+Math.random()*260);n.addColorStop(0,`rgba(${Math.random()>.5?"255,255,255":"120,90,60"},0.035)`),n.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=n,r.fillRect(0,0,t,t)}r.lineCap="round";for(let a=0;a<1400;a+=1){let n=Math.random()*t,s=Math.random()*t,o=Math.random()*Math.PI,l=4+Math.random()*14;r.strokeStyle=Math.random()>.6?"rgba(255,255,255,0.18)":"rgba(90,70,50,0.07)",r.lineWidth=.6+Math.random()*.8,r.beginPath(),r.moveTo(n,s),r.lineTo(n+Math.cos(o)*l,s+Math.sin(o)*l),r.stroke()}return i}function Uv(e=1024){let[t,i]=pn(e,e);i.fillStyle="#8c2b26",i.fillRect(0,0,e,e),i.fillStyle="rgba(0,0,0,0.12)";for(let r=0;r<e;r+=18)i.fillRect(0,r,e,1);i.strokeStyle="#e7c27a",i.lineWidth=3;for(let r=0;r<14;r+=1)for(let a=0;a<10;a+=1){i.save(),i.translate((a+r%2*.5)*(e/10)+20,r*(e/14)+30);for(let n=0;n<3;n+=1)i.rotate(Math.PI/3),i.beginPath(),i.moveTo(-14,0),i.lineTo(14,0),i.stroke();i.restore()}return t}function zc(e,t,i=512){let r=Math.round(i*lt.h/lt.w),[a,n]=pn(i,r);n.drawImage(e,0,0,i,r);let s=([o,l])=>[(o+lt.w/2)/lt.w*i,(lt.h/2-l)/lt.h*r];for(let[o,l,h,u,p]of[[18,.16,-8,10,22],[3,.22,-2,3,3]]){n.save(),n.filter=`blur(${o}px)`,n.strokeStyle=`rgba(60, 42, 30, ${l})`,n.lineWidth=p,n.lineJoin="round";for(let d of t)n.beginPath(),d.forEach((f,c)=>{let[x,m]=s(f);c===0?n.moveTo(x+h,m+u):n.lineTo(x+h,m+u)}),n.stroke();n.restore()}return a}function Nv(){let[e,t]=pn(512,512);return t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.beginPath(),t.moveTo(0,512),t.lineTo(512,512),t.quadraticCurveTo(470,200,300,26),t.quadraticCurveTo(256,0,212,26),t.quadraticCurveTo(42,200,0,512),t.fill(),e}function Iv(){let[e,t]=pn(512,512),i=512/1.5,r=512/1.35,a=(512-i)/2,n=(512-r)/2;return t.fillStyle="rgba(48, 36, 28, 1)",t.filter="blur(34px)",t.globalAlpha=.3,t.fillRect(a-10,n+18,i,r),t.filter="blur(8px)",t.globalAlpha=.55,t.fillRect(a-3,n+5,i-2,r-2),e}function tr(e,t=!0){let i=new Pr(e);return t&&(i.colorSpace=Et),i.anisotropy=8,i}function Bc(e){return e.repeat.set(1/lt.w,1/lt.h),e.offset.set(.5,.5),e}function fl(e,t){let i=new Bo;i.moveTo(e[0][0],e[0][1]);for(let r=1;r<e.length;r+=1)t&&r===t.index?i.quadraticCurveTo(t.control[0],t.control[1],e[r][0],e[r][1]):i.lineTo(e[r][0],e[r][1]);return i.closePath(),new du(i,{depth:.006,bevelEnabled:!0,bevelThickness:.003,bevelSize:.006,bevelSegments:2,curveSegments:24})}function Fv(e,t=8){let i=new Ui,r=[],a=W=>(r.push(W),W),n=a(tr(fv(512,24),!1));n.wrapS=Gi,n.wrapT=Gi,n.repeat.set(2.2,2.2);let s=Dv(mv[e].paper),o=lt.w/2,l=lt.h/2,h=[[-o,-l+.25],[-.3,lt.apexY+.22],[0,lt.apexY+.35],[.3,lt.apexY+.22],[o,-l+.25]],u=[[-o,l-lt.sideTopInset],[-lt.sideApexX,lt.apexY],[-o,-l+lt.sideTopInset]],p=[[o,l-lt.sideTopInset],[lt.sideApexX,lt.apexY],[o,-l+lt.sideTopInset]],d=(W,X=1)=>a(new va({map:W,color:new Xe(X,X*.995,X*.99),normalMap:n,normalScale:new me(1,1),roughness:.86,sheen:.35,sheenColor:new Xe(16777215),sheenRoughness:.8})),f=d(a(tr(s))),c=d(a(Bc(tr(zc(s,[h]))))),x=d(a(Bc(tr(s))),.985),m=Uv(),_=a(tr(m)),v=a(new _i({map:a(tr(zc(m,[u,p]))),normalMap:n,normalScale:new me(.5,.5),roughness:.75}));for(let W of[_])W.anisotropy=t;let g=new ht(a(new Ii(lt.w*1.5,lt.h*1.35)),a(new Qi({map:a(tr(Iv())),transparent:!0,depthWrite:!1,opacity:.85})));g.position.z=-.05,i.add(g);let y=new ht(a(new Di(lt.w,lt.h,lt.backThickness)),[f,f,f,f,v,f]);y.position.z=lt.backZ;let S=new ht(a(fl(u)),c),M=new ht(a(fl([p[0],p[2],p[1]])),c);S.position.z=lt.sideZ,M.position.z=lt.sideZ;let w=new ht(a(fl([[-o,-l],[o,-l],[o,-l+.25],[0,lt.apexY+.35],[-o,-l+.25]],{index:3,control:[.45,lt.apexY+.05]})),x);w.position.z=lt.bottomZ;for(let W of[y,S,M,w])W.castShadow=!0,W.receiveShadow=!0,i.add(W);let L=a(new Ii(lt.w,lt.flapDepth,1,Ms)),b=L.attributes.position;b.setUsage(mh);let H=a(tr(Nv(),!1)),F=a(new _i({map:_,alphaMap:H,alphaTest:.5,normalMap:n,normalScale:new me(.5,.5),roughness:.75,side:Vr})),E=d(a(tr(s)),.99);E.alphaMap=H,E.alphaTest=.5,E.side=ai;let T=new ht(L,F),D=new ht(L,E);T.customDepthMaterial=a(new fu({depthPacking:ph,alphaMap:H,alphaTest:.5})),T.castShadow=!0;for(let W of[T,D])W.receiveShadow=!0,i.add(W);let B=W=>{let X=Lv(W,Ms,lt.flapDepth);for(let Q=0;Q<=Ms;Q+=1){let j=Ms-Q;for(let ie of[j*2,j*2+1])b.setY(ie,l+X[Q].y),b.setZ(ie,lt.flapHingeZ+X[Q].z)}b.needsUpdate=!0,L.computeVertexNormals(),L.computeBoundingSphere()};B(0);let G=l-lt.flapDepth;return{group:i,setFold:B,sealAt:new U(0,G+.22,lt.flapHingeZ+.078),dispose(){for(let W of r)W.dispose()}}}var Ov={snowflake:"M50 10 L50 90 M15.4 30 L84.6 70 M15.4 70 L84.6 30 M50 22 L42 14 M50 22 L58 14 M50 78 L42 86 M50 78 L58 86 M25 36 L14 38 M25 36 L22 25 M75 64 L86 62 M75 64 L78 75 M25 64 L22 75 M25 64 L14 62 M75 36 L78 25 M75 36 L86 38",star:"M50 8 L60 38 L92 38 L66 57 L76 88 L50 69 L24 88 L34 57 L8 38 L40 38 Z",holly:"M50 52 C38 40 22 42 14 30 C26 30 30 22 30 14 C40 24 48 34 50 52 Z M50 52 C62 40 78 42 86 30 C74 30 70 22 70 14 C60 24 52 34 50 52 Z M44 62 A8 8 0 1 0 44.1 62 M58 64 A8 8 0 1 0 58.1 64 M51 76 A8 8 0 1 0 51.1 76",reindeer:"M50 86 C40 86 36 74 38 62 C30 58 30 50 36 48 C38 40 44 36 50 36 C56 36 62 40 64 48 C70 50 70 58 62 62 C64 74 60 86 50 86 Z M40 38 L32 18 M32 18 L22 14 M32 18 L30 8 M36 28 L26 28 M60 38 L68 18 M68 18 L78 14 M68 18 L70 8 M64 28 L74 28",gift:"M18 40 H82 V86 H18 Z M14 30 H86 V42 H14 Z M50 30 V86 M50 30 C44 18 30 16 32 26 C34 32 44 30 50 30 C56 30 66 32 68 26 C70 16 56 18 50 30"};function zv(e){return Ov[e]}function Bv(e){return e==="snowflake"}var ml=(e,t,i)=>{let r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)};function kc(e,t){return 1.42+.07*Math.sin(3*e+t*1.7)+.045*Math.sin(5*e+t*2.9)+.025*Math.sin(11*e+t*.6)}function Vc(e,t,i){return t<=0?0:t*kc(e,i)}function kv(e,t,i,r){let a=ml(1.0304000000000002,1.1224,e)*(1-ml(i*.92,i,e));if(a===0)return 0;let n=2.6*Math.sin(3*t+r)+1.4*Math.sin(7*t+2*r)+.7*Math.sin(13*t+.5*r),s=.013*(.55+.45*Math.sin(5*t+1.3*r+6*e))*Math.sin((e-.92)*34+n),o=.004*Math.sin(23*t+6*e+r)*Math.sin(9*t-r);return a*(s+o)}function gl(e,t,i,r,a){if(i<=0)return 0;let n=Math.hypot(e,t)/i,s=Math.atan2(t,e),o=kc(s,a);if(n>=o)return 0;let l=.6+.4*Math.min(1,i),h=.15*(1-(1-Math.min(1,(o-n)/(.18*o)))**2),u=.075*Math.exp(-(((n-.92*1.08)/.075)**2)),p=h+u+kv(n,s,o,a),d=n*Math.cos(s)/(.92*.82),f=n*Math.sin(s)/(.92*.82),c=Math.hypot(d,f)<1?r(d,f):0,x=.09+.022*Math.exp(-(((n-.92*.9)/.02)**2))+.05*c,m=ml(.92-.03,.92+.01,n);return l*(x*(1-m)+p*m)}var bs=.27,fn=3,ba=72,ti=192,Sa=1.6,wt=512;function vl(e,t){let i=document.createElement("canvas");i.width=e,i.height=t;let r=i.getContext("2d",{willReadFrequently:!0});if(!r)throw new Error("2D canvas unavailable: cannot draw the wax seal");return[i,r]}function Vv(e){var r;let[,t]=vl(256,256);if(t.fillStyle="#000",t.fillRect(0,0,256,256),t.save(),t.translate(25.6,25.6),t.scale(2.048,2.048),t.fillStyle="#fff",t.strokeStyle="#fff",e.stamp==="initials")t.textAlign="center",t.textBaseline="middle",t.font=`700 52px ${_c("serif")}`,t.fillText(((r=e.initials)!=null?r:"").toUpperCase(),50,53);else{let a=new Path2D(zv(e.stamp));Bv(e.stamp)?(t.lineWidth=7,t.lineCap="round",t.lineJoin="round",t.stroke(a)):t.fill(a)}t.restore(),t.filter="blur(1.6px)",t.drawImage(t.canvas,0,0);let i=t.getImageData(0,0,256,256).data;return(a,n)=>{let s=Math.round((a+1)/2*255),o=Math.round((1-n)/2*255);return s<0||o<0||s>=256||o>=256?0:i[(o*256+s)*4]/255}}function Hv(e){let t=new Float32Array(wt*wt);for(let i=0;i<wt;i+=1){let r=Sa-i/(wt-1)*2*Sa;for(let a=0;a<wt;a+=1){let n=a/(wt-1)*2*Sa-Sa;t[i*wt+a]=gl(n,r,1,e,fn)}}return t}function Gv(e,t){let[i,r]=vl(wt,wt),a=r.createImageData(wt,wt),n=t.clone().multiplyScalar(.62),s=t.clone().lerp(new Xe("#ff8a5c"),.35).multiplyScalar(1.12),o=new Xe,l=(h,u)=>e[Math.min(wt-1,Math.max(0,u))*wt+Math.min(wt-1,Math.max(0,h))];for(let h=0;h<wt;h+=1)for(let u=0;u<wt;u+=1){let p=l(u,h),d=(h*wt+u)*4;if(p<=0){a.data[d+3]=0;continue}let f=(l(u-3,h)+l(u+3,h)+l(u,h-3)+l(u,h+3))/4-p,c=Math.min(1,Math.max(0,f*90)),x=1-Math.min(1,p/.11);o.copy(t).lerp(s,x*.8).lerp(n,c*.7),o.convertLinearToSRGB(),a.data[d]=Math.round(Math.min(1,o.r)*255),a.data[d+1]=Math.round(Math.min(1,o.g)*255),a.data[d+2]=Math.round(Math.min(1,o.b)*255),a.data[d+3]=255}return r.putImageData(a,0,0),i}function Hc(e,t){let i=new Pr(e);return t&&(i.colorSpace=Et),i.anisotropy=8,i}function Wv(){let e=new bt,t=1+ba*ti;e.setAttribute("position",new Ot(new Float32Array(t*3),3).setUsage(mh));let i=new Float32Array(t*2);i[0]=.5,i[1]=.5;for(let a=1;a<=ba;a+=1)for(let n=0;n<ti;n+=1){let s=n/ti*Math.PI*2,o=a/ba*Vc(s,1,fn),l=1+(a-1)*ti+n;i[l*2]=.5+Math.cos(s)*o/(2*Sa),i[l*2+1]=.5+Math.sin(s)*o/(2*Sa)}e.setAttribute("uv",new Ot(i,2));let r=[];for(let a=0;a<ti;a+=1)r.push(0,1+a,1+(a+1)%ti);for(let a=1;a<ba;a+=1)for(let n=0;n<ti;n+=1){let s=1+(a-1)*ti+n,o=1+(a-1)*ti+(n+1)%ti,l=s+ti,h=o+ti;r.push(s,l,o,o,l,h)}return e.setIndex(r),e}function Xv(e){let t=Vv(e),i=Hv(t),r=Hc((()=>{let[f,c]=vl(wt,wt);return c.putImageData(new ImageData(Uc(i,wt,wt,26,!1),wt,wt),0,0),f})(),!1),a=gv[e.color],n=Hc(Gv(i,new Xe(a.color)),!0),s=Wv(),o=s.attributes.position,l=f=>{let c=Math.min(1,Math.max(0,f));o.setXYZ(0,0,0,gl(0,0,c,t,fn)*bs);for(let x=1;x<=ba;x+=1)for(let m=0;m<ti;m+=1){let _=m/ti*Math.PI*2,v=x/ba*Vc(_,c,fn)*.999,g=Math.cos(_)*v,y=Math.sin(_)*v;o.setXYZ(1+(x-1)*ti+m,g*bs,y*bs,gl(g,y,c,t,fn)*bs)}o.needsUpdate=!0,s.computeVertexNormals(),s.computeBoundingSphere()};l(1);let h=[new $i(new U(-1,0,0),0),new $i(new U(1,0,0),0)],u=h.map(f=>new va({map:n,normalMap:r,normalScale:new me(1,1),metalness:a.metalness,roughness:.32,clearcoat:1,clearcoatRoughness:.16,sheen:.3,sheenColor:new Xe("#ffb08a"),sheenRoughness:.5,emissive:new Xe("#c8361a"),emissiveIntensity:0,clippingPlanes:[f],transparent:!0})),p=[new ht(s,u[0]),new ht(s,u[1])],d=new Ui;for(let f of p)f.castShadow=!0,f.receiveShadow=!0,d.add(f);return{group:d,halves:p,material:u,planes:h,setSpread:l,dispose(){s.dispose(),r.dispose(),n.dispose();for(let f of u)f.dispose()}}}function jv(e){return{stage:e,t:0}}var zr=e=>({stage:e,t:0});function Gc(e,t,i=!1){switch(t.type){case"press":return e.stage==="idle"?zr("pressing"):e;case"release":return e.stage==="pressing"?zr("idle"):e;case"break":return e.stage!=="sealed"?e:zr(i?"broken":"breaking");case"tick":{let r=e.t+t.dt;switch(e.stage){case"pressing":return r<1e3?{stage:"pressing",t:r}:zr(i?"sealed":"spreading");case"spreading":return r<650?{stage:"spreading",t:r}:zr("cooling");case"cooling":return r<1100?{stage:"cooling",t:r}:zr("sealed");case"breaking":return r<700?{stage:"breaking",t:r}:zr("broken");default:return e}}}}function Yv(e){let t={press:1,spread:1,cool:1,crack:0};switch(e.stage){case"idle":return{press:0,spread:0,cool:0,crack:0};case"pressing":return{press:Math.min(1,e.t/1e3),spread:0,cool:0,crack:0};case"spreading":return{press:1,spread:e.t/650,cool:0,crack:0};case"cooling":return{press:1,spread:1,cool:e.t/1100,crack:0};case"sealed":return t;case"breaking":return{...t,crack:e.t/700};case"broken":return{...t,crack:1}}}function qv({mode:e,stage:t,ready:i,deliverLabel:r}){return e==="transit"?r?`\u8FD9\u5C01\u4FE1\u8FD8\u5728\u8DEF\u4E0A\uFF0C${r}\u9001\u8FBE`:"\u8FD9\u5C01\u4FE1\u8FD8\u5728\u8DEF\u4E0A":i?e==="seal"?t==="idle"?"\u6309\u4F4F\u706B\u6F06\u5904 1 \u79D2\uFF0C\u76D6\u4E0A\u5370\u7AE0":null:t==="sealed"?"\u70B9\u4E00\u4E0B\u706B\u6F06\uFF0C\u62C6\u5F00\u8FD9\u5C01\u4FE1":null:null}function Zv(e,t){let i=e.querySelector("canvas"),r=e.querySelector("button"),a=e.querySelector("[role=status]"),n=!1,s=!1,o=!1,l=!1,h=!0,u=0,p=0,d=performance.now(),f=t.reduced,c=jv("sealed"),x=new ec({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});x.localClippingEnabled=!0,x.outputColorSpace=Et,x.shadowMap.enabled=!0,x.shadowMap.type=Us,x.toneMapping=Vs,x.setClearAlpha(0);let m=new Ao,_=new ni(30,1,.1,100),v=new os(x),g=Lc(),y=v.fromScene(g,.04);m.environment=y.texture,m.environmentIntensity=.25,g.traverse(O=>{O.isMesh&&(O.geometry.dispose(),Array.isArray(O.material)?O.material.forEach(k=>k.dispose()):O.material.dispose())}),m.add(new bu(16775672,1.3),new gu(16775926,14734028,.45));let S=new ns(16775408,1.45);S.position.set(6.8,4.8,3.2),S.castShadow=!0,S.shadow.mapSize.set(2048,2048),Object.assign(S.shadow.camera,{near:1,far:20,left:-4,right:4,top:6.5,bottom:-5}),S.shadow.camera.updateProjectionMatrix(),S.shadow.bias=-6e-4,m.add(S);let M=new ns(14477567,.65);M.position.set(-5.5,-2,2.8),m.add(M);let w=Fv("ivory",Math.min(16,x.capabilities.getMaxAnisotropy()));m.add(w.group);let L=Xv({color:"red",stamp:"snowflake"});L.group.position.copy(w.sealAt),w.group.add(L.group);let b=new _i({color:15130065,roughness:.9}),H=new _i({roughness:.8,metalness:.02}),F=new Di(2.6,3.64,.022),E=new ht(F,[b,b,b,b,H,b]);E.castShadow=!0,E.receiveShadow=!0,m.add(E);let T=new Pr(oc()),D=new Qi({map:T,transparent:!0,depthWrite:!1,opacity:1}),B=new Ii(2.6*ln,3.64*nl),G=new ht(B,D);G.position.set(Ir.x,Ir.y,Ir.z),E.add(G);let W=[],X;function Q(){h=!0;let O=e.clientWidth||1,k=e.clientHeight||1;x.setPixelRatio(Math.min(Math.max(2,devicePixelRatio||1),2.5,4096/Math.max(O,k))),x.setSize(O,k,!1),_.aspect=O/k,_.updateProjectionMatrix(),X=cl(2.6,3.64,30,O/k)}let j=new ResizeObserver(Q);j.observe(e),Q();let ie=O=>new Promise((k,I)=>{let V=new Image;V.onload=()=>k(V),V.onerror=()=>I(Error("\u4FE1\u5C01\u5185\u7684\u5361\u9762\u6682\u672A\u8F7D\u5165")),V.src=O}),ce=(O,k)=>{let I=new pi(O);return k&&(I.colorSpace=Et),I.anisotropy=Math.min(16,x.capabilities.getMaxAnisotropy()),I.needsUpdate=!0,W.push(I),I},le=Promise.resolve().then(()=>{var O;n||(s=!0,r.disabled=!1,a.textContent=qv({mode:"open",stage:"sealed",ready:!0,deliverLabel:null}),(O=t.onReady)==null||O.call(t))}).then(()=>Promise.all([ie(t.coverSrc),t.normalSrc?ie(t.normalSrc):null,t.surfaceSrc?ie(t.surfaceSrc):null])).then(([O,k,I])=>{n||(H.map=ce(O,!0),k&&(H.normalMap=ce(k,!1)),I&&(H.metalnessMap=H.roughnessMap=ce(I,!1),H.metalness=H.roughness=1),H.needsUpdate=!0,h=!0)}).catch(()=>{});function _e(O=!1){var k;!s||c.stage!=="sealed"||(f=t.reduced||O,c=Gc(c,{type:"break"},f),r.disabled=!0,a.textContent="",(k=t.onBreak)==null||k.call(t))}r.disabled=!0,r.onclick=O=>_e(O.detail===0);let se=new U,z=new U;function R(O){var $;if(n)return;p=requestAnimationFrame(R);let k=document.hidden?0:Math.min(.05,Math.max(0,(O-d)/1e3));if(d=O,!s||c.stage==="sealed"&&!h)return;o&&(u=Math.min(Or,u+(f?Or:k))),c=Gc(c,{type:"tick",dt:k*1e3},f);let I=Yv(c);c.stage==="broken"&&!o&&(o=!0,u=f?Or:0);let V=Oc(u);w.group.position.y=V.envelope.y,w.setFold(V.flapFold),E.visible=o,E.position.set(V.card.x,V.card.y,V.card.z),E.rotation.set(V.card.rotX,V.card.rotY,V.card.rotZ);let C=X.closedZ*V.camera.distance,N=V.camera.oblique;se.set(0,V.camera.lookY+X.camYPerZ*C*(1-N),0),_.position.set(N*.07*C,se.y-N*.065*C,C),_.lookAt(se),L.group.visible=I.crack<1;let Z=.06*(1-(1-I.crack)**3),ee=1.8*I.crack*I.crack;L.halves[0].position.set(-Z,-ee,0),L.halves[1].position.set(Z,-ee*.8,0),L.halves[0].rotation.z=.5*I.crack,L.halves[1].rotation.z=-.4*I.crack;for(let te of L.material)te.opacity=1-Math.max(0,I.crack-.5)*2;m.updateMatrixWorld(!0),L.group.getWorldPosition(z),L.planes[0].constant=z.x,L.planes[1].constant=-z.x,D.opacity=Math.min(1,Math.max(0,1-V.card.z/.3)),x.render(m,_),h=!1,o&&!l&&u>=Or&&(l=!0,($=t.onOpened)==null||$.call(t))}return p=requestAnimationFrame(R),{readyPromise:le,breakSeal:_e,getStats:()=>({ready:s,seal:c.stage,time:u,phase:Oc(u).phase,opening:o,opened:l,renderSize:{width:i.width,height:i.height}}),dispose(){n||(n=!0,cancelAnimationFrame(p),j.disconnect(),r.onclick=null,w.dispose(),L.dispose(),F.dispose(),b.dispose(),H.dispose(),B.dispose(),D.dispose(),T.dispose(),W.forEach(O=>O.dispose()),S.shadow.dispose(),y.dispose(),v.dispose(),x.dispose())}}}var Wc=e=>Math.max(0,Math.min(1,e)),oi=e=>(e=Wc(e),e*e*(3-2*e)),Xc=e=>(e=Wc(e),e*e*e*(e*(e*6-15)+10)),wa=(e,t,i)=>e+(t-e)*i,Jv=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),jc=(e,t,i)=>e.map((r,a)=>wa(r,t[a],i));function mn(e,t){let i=1-t;return{x:i*i*i*e[0].x+3*i*i*t*e[1].x+3*i*t*t*e[2].x+t*t*t*e[3].x,y:i*i*i*e[0].y+3*i*i*t*e[1].y+3*i*t*t*e[2].y+t*t*t*e[3].y}}function Kv(e=251224){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Qv=class{constructor(e){this.options=e,this.elapsed=0,this.handed=!1,this.finished=!1,this.disposed=!1,this.raf=0,this.flight=2.75,this.tail=.62,this.metrics={}}start(){document.body.classList.add("gift-bridging"),this.options.prepareTree(),this.host=document.getElementById("gift-transition"),this.host.hidden=!1,this.canvas=document.createElement("canvas"),this.canvas.id="gift-bridge-canvas",this.canvas.setAttribute("aria-hidden","true"),this.host.replaceChildren(this.canvas),this.ctx=this.canvas.getContext("2d");let e=this.options.cardRect()||{x:innerWidth*.36,y:innerHeight*.17,width:innerWidth*.28,height:innerHeight*.66,cx:innerWidth*.5,cy:innerHeight*.5};this.source={cx:e.cx/innerWidth,cy:e.cy/innerHeight,width:e.width/innerWidth,height:e.height/innerHeight},this.tone=Jv(this.options.color()),this.paper=[244,234,212],this.sampleCover();let t=Kv();return this.particles=Array.from({length:innerWidth<600?450:850},(i,r)=>{let a=t(),n=t(),s=Math.max(Math.abs(a-.5)*2,Math.abs(n-.5)*2),o=.2+(1-s)*.95+t()*.47;return{id:r,u:a,v:n,birth:o,join:.44+t()*.55,speed:.91+t()*.08,size:.42+t()*.96,phase:t()*Math.PI*2,twist:(t()-.5)*1.4,glow:t()<.23}}),this.resize=()=>{let i=Math.min(Math.max(1.5,devicePixelRatio||1),2,4096/Math.max(innerWidth,innerHeight));this.canvas.width=Math.round(innerWidth*i),this.canvas.height=Math.round(innerHeight*i),this.canvas.style.width=innerWidth+"px",this.canvas.style.height=innerHeight+"px",this.ctx.setTransform(i,0,0,i,0,0),this.options.resizeTree()},addEventListener("resize",this.resize),this.resize(),this.last=performance.now(),this.raf=requestAnimationFrame(i=>this.frame(i)),new Promise(i=>this.resolve=i)}sampleCover(){let e=this.options.cover();e&&(this.image=new Image,this.image.onload=()=>{if(this.disposed)return;let t=document.createElement("canvas");t.width=64,t.height=90;let i=t.getContext("2d");i.drawImage(this.image,0,0,64,90),this.pixels=i.getImageData(0,0,64,90).data},this.image.src=e)}sample(e,t){if(!this.pixels)return this.paper;let i=(Math.min(89,Math.floor(t*90))*64+Math.min(63,Math.floor(e*64)))*4;return[this.pixels[i],this.pixels[i+1],this.pixels[i+2]]}geometry(){let e=this.options.guide(),t=innerWidth,i=innerHeight,r={x:this.source.cx*t,y:this.source.cy*i},a=e.point,n=Math.min(t*.19,i*.25,Math.max(90,Math.hypot(a.x-r.x,a.y-r.y)*.65)),s={x:Math.min(t*(t/i<.85?.74:.95),r.x+t*.4),y:Math.max(i*.1,r.y-i*.4)},o={x:a.x-e.tangent.x*n,y:a.y-e.tangent.y*n};return{curve:[r,s,o,a],guide:e,w:t,h:i}}progress(e){return oi(e/this.flight)}pose(e,t){let i=this.progress(e),r=mn(t,i);return{x:r.x,y:r.y,scale:wa(1,.025,Xc(e/1.95)),roll:Math.sin(i*Math.PI)*-.16,dissolve:oi((e-.42)/1.25),color:this.options.color()}}glow(e,t,i,r,a){if(r<=0)return;let n=this.ctx,s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,`rgba(255,249,232,${r})`),s.addColorStop(.19,`rgba(${a.join(",")},${r*.46})`),s.addColorStop(1,`rgba(${a.join(",")},0)`),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}frame(e){var p,d;if(this.disposed)return;if((d=(p=this.options).reduced)!=null&&d.call(p)){this.handed||(this.handed=!0,this.options.onHandoff()),this.finish();return}let t=document.hidden?0:Math.min(.05,Math.max(0,(e-this.last)/1e3));this.last=e,this.elapsed+=t;let i=this.elapsed,r=this.geometry(),a=this.ctx,n=this.pose(i,r.curve),s=oi((i-.12)/1.5),o=1-oi((i-1.1)/.5),l=wa(2.3,.025,Xc(i/1.5));if(document.body.style.setProperty("--bridge-paper",String(1-s)),document.getElementById("card-scene").style.background=`radial-gradient(ellipse ${r.w*l}px ${r.h*l}px at ${n.x}px ${n.y}px,rgba(250,249,247,${o}) 0%,rgba(250,249,247,${o*.97}) 34%,rgba(250,249,247,${o*.72}) 49%,rgba(250,249,247,${o*.2}) 70%,rgba(250,249,247,0) 100%)`,this.options.cardPose(n),a.clearRect(0,0,r.w,r.h),i>=this.flight&&!this.handed){this.handed=!0,this.metrics.anchor={...r.guide.point},this.metrics.tangent={...r.guide.tangent},this.options.onHandoff();let f=this.options.tip();this.metrics.receivedAt={...f},this.metrics.handoffError=Math.hypot(f.x-r.guide.point.x,f.y-r.guide.point.y)}let h=this.handed?this.options.tip():r.guide.point,u=0;a.globalCompositeOperation="lighter";for(let f of this.particles){let c=i-f.birth;if(c<0)continue;let x=this.pose(f.birth,r.curve),m=(f.u-.5)*this.source.width*r.w*x.scale,_=(f.v-.5)*this.source.height*r.h*x.scale,v={x:x.x+m*Math.cos(x.roll)-_*Math.sin(x.roll),y:x.y+m*Math.sin(x.roll)+_*Math.cos(x.roll)},g=Math.min(this.flight-.03,f.birth+f.join),y=mn(r.curve,this.progress(g)),S,M,w;if(c<f.join){M=oi(c/f.join);let E=Math.sin(M*Math.PI)*f.twist*12;S={x:wa(v.x,y.x,M)+E,y:wa(v.y,y.y,M)-Math.sin(M*Math.PI)*(8+10*f.size)},w=oi(c/.12)}else{M=this.progress(g+(c-f.join)*f.speed),S=mn(r.curve,M);let E=Math.sin((i+f.phase)*4.1)*3.2*(1-M);S.x+=E,S.y+=Math.cos(f.phase+i*3.4)*2.1*(1-M),w=1}let L=oi((M-.74)/.26);S.x+=(h.x-r.guide.point.x)*L,S.y+=(h.y-r.guide.point.y)*L;let b=g+(c-f.join)*f.speed-this.flight;if(w*=1-oi(b/.24),w*=1-oi((i-this.flight-.12)/.5),w*=1-.94*oi((M-.86)/.14),w<.005)continue;let H=jc(this.sample(f.u,f.v),jc(this.tone,[255,245,217],.48),oi(c/.65)).map(Math.round),F=f.size*(1-.25*oi(c));a.fillStyle=`rgba(${H.join(",")},${w*(.48+.24*Math.sin(f.phase+i*3.1)**2)})`,a.beginPath(),a.ellipse(S.x,S.y,F*(c<.25?1.7:1),F,Math.sin(f.phase+i)*.5,0,Math.PI*2),a.fill(),f.glow&&this.glow(S.x,S.y,5+F*3,w*.19,H),u++}if(!this.handed){let f=mn(r.curve,this.progress(i)),c=oi((i-.4)/.65);for(let x=0;x<3;x++){a.beginPath();for(let m=0;m<=60;m++){let _=m/60*(.76+x*.045),v=Math.max(0,i-_),g=this.progress(v),y=mn(r.curve,g),S=Math.sin(g*34+x*2.1)*(.7+x*.35)*Math.sin(m/60*Math.PI);m?a.lineTo(y.x+S,y.y+S*.3):a.moveTo(y.x,y.y)}a.strokeStyle=`rgba(${this.tone.join(",")},${c*(.42-x*.09)})`,a.lineWidth=1.1-x*.22,a.stroke()}this.glow(f.x,f.y,19,c*.48,this.tone),a.fillStyle=`rgba(255,242,220,${c})`,a.beginPath(),a.arc(f.x,f.y,wa(2.5,Math.max(1,r.h*.002),oi(i/this.flight)),0,Math.PI*2),a.fill(),this.metrics.head=f}if(a.globalCompositeOperation="source-over",this.metrics={...this.metrics,elapsed:i,particles:u,card:n,paperOpacity:1-s,handed:this.handed},i>=this.flight+this.tail){this.finish();return}this.raf=requestAnimationFrame(f=>this.frame(f))}getStats(){return{...this.metrics,flight:this.flight,active:!this.disposed}}clean(){cancelAnimationFrame(this.raf),removeEventListener("resize",this.resize),this.options.cardPose(null),document.body.classList.remove("gift-bridging"),document.body.style.removeProperty("--bridge-paper"),document.getElementById("card-scene").style.removeProperty("background"),this.host&&(this.host.hidden=!0,this.host.replaceChildren()),this.image&&(this.image.onload=null),this.pixels=null}finish(){var e;this.disposed||(this.disposed=!0,this.finished=!0,this.clean(),(e=this.resolve)==null||e.call(this,!0))}cancel(){var e;this.disposed||(this.disposed=!0,this.clean(),(e=this.resolve)==null||e.call(this,!1))}},$v=class{constructor(e){this.options=e,this.token=0,this.stage="inactive",this.waits=new Set,this.animations=[]}getStats(){var e,t;return{stage:this.stage,envelope:((e=this.envelope)==null?void 0:e.getStats())||null,bridge:((t=this.bridge)==null?void 0:t.getStats())||null}}delay(e,t){return new Promise(i=>{let r={resolve:i,id:setTimeout(()=>{this.waits.delete(r),i(t===this.token)},e)};this.waits.add(r)})}setStage(e){this.stage=e,document.body.dataset.giftStage=e,document.getElementById("card-stage").inert=!["reading","tree","inactive"].includes(e);let t=document.getElementById("open-btn");t.hidden=!["reading","tree","inactive"].includes(e),t.textContent=e==="reading"?"\u770B\u770B\u5723\u8BDE\u6811":this.options.isOpen()?"\u5408\u4E0A\u8D3A\u5361":"\u6253\u5F00\u8D3A\u5361"}cancel(){var e,t;this.token++,(e=this.bridge)==null||e.cancel(),this.bridge=null;for(let i of this.waits)clearTimeout(i.id),i.resolve(!1);this.waits.clear(),this.animations.forEach(i=>i.cancel()),this.animations=[],(t=this.envelope)==null||t.dispose(),this.envelope=null,document.getElementById("envelope-scene").hidden=!0,document.getElementById("gift-transition").hidden=!0,document.body.classList.remove("gift-running"),this.setStage("inactive")}async warmCard(e){for(;e===this.token&&!this.options.cardReady();)if(!await this.delay(50,e))return;e===this.token&&["envelope","unsealing"].includes(this.stage)&&this.options.pauseCard(!0)}start(){var o;this.cancel();let e=this.token;document.body.classList.add("gift-running"),this.setStage("envelope"),this.options.setScene("card"),this.options.setOpen(!1,!0),this.warmCard(e);let t=document.getElementById("envelope-scene"),i=document.getElementById("envelope-hint");t.hidden=!1,t.style.opacity="1",i.textContent="\u6B63\u5728\u53D6\u4FE1\u2026";let r=this.options.state(),a=this.options.art(),n=a.layouts[r.cover],s=(o=n==null?void 0:n.materials)==null?void 0:o.find(l=>l.name==="base");if(!n){this.openCard(e);return}try{this.envelope=Zv(t,{coverSrc:a.files[n.cover],normalSrc:s!=null&&s.normal?a.files["/assets/cards/"+r.cover+"/baked/"+s.normal]:null,surfaceSrc:s!=null&&s.surface?a.files["/assets/cards/"+r.cover+"/baked/"+s.surface]:null,reduced:this.options.reduced(),onBreak:()=>{e===this.token&&(this.setStage("unsealing"),this.options.onGesture())},onOpened:()=>this.openCard(e),onError:l=>this.options.onError(l)})}catch(l){i.textContent="\u70B9\u6B64\u9605\u8BFB\u8D3A\u5361";let h=t.querySelector("button");h.disabled=!1,h.onclick=()=>this.openCard(e),this.options.onError(l)}}async openCard(e){var r;if(e!==this.token||this.stage==="card-opening"||this.stage==="reading")return;this.setStage("card-opening");let t=performance.now()+1e4;for(;!this.options.cardReady()&&performance.now()<t;)if(!await this.delay(50,e))return;if(e!==this.token)return;this.options.pauseCard(!1);let i=document.getElementById("envelope-scene");i.style.opacity="0",await this.delay(this.options.reduced()?0:220,e)&&(i.hidden=!0,(r=this.envelope)==null||r.dispose(),this.envelope=null,this.options.setOpen(!0,this.options.reduced()),await this.delay(this.options.reduced()?0:1050,e)&&(this.setStage("reading"),document.getElementById("open-btn").focus({preventScroll:!0})))}async continue(){var t;if(this.stage!=="reading")return;let e=this.token;if(this.setStage("closing"),this.options.setOpen(!1,this.options.reduced()),(t=document.activeElement)==null||t.blur(),!!await this.delay(this.options.reduced()?0:550,e)){if(this.options.reduced()){this.options.setScene("tree"),this.options.startTree(),this.setStage("tree");return}this.setStage("transition"),this.bridge=new Qv({...this.options.bridge,reduced:this.options.reduced,onHandoff:()=>{e===this.token&&(this.options.setScene("tree"),this.options.startTree(!0))}}),!(!await this.bridge.start()||e!==this.token)&&this.setStage("tree")}}},e1=class{constructor(e){this.beforeEnter=e,this.active=!1,this.pending=!1,this.sequence=0,this.button=document.getElementById("clear-screen-btn"),this.button.addEventListener("click",()=>this.enter()),addEventListener("popstate",()=>{this.pending=!1,this.active&&this.restore(!1)}),addEventListener("keydown",i=>{i.key!=="Escape"||!this.active||(i.preventDefault(),i.stopImmediatePropagation(),this.exit())},{capture:!0});let t=()=>matchMedia("(pointer:coarse)").matches||matchMedia("(max-width:767px)").matches;document.addEventListener("pointerdown",i=>{this.ignoreClick=!1,this.tap=this.active&&t()?{id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}:null},{capture:!0}),document.addEventListener("pointermove",i=>{var r;((r=this.tap)==null?void 0:r.id)===i.pointerId&&Math.hypot(i.clientX-this.tap.x,i.clientY-this.tap.y)>10&&(this.tap.moved=!0)},{capture:!0}),document.addEventListener("pointercancel",()=>{this.tap=null},{capture:!0}),document.addEventListener("pointerup",i=>{let r=this.tap;this.tap=null,!(!this.active||!r||r.id!==i.pointerId)&&(this.ignoreClick=!0,!r.moved&&(i.target.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:i.pointerId,pointerType:i.pointerType})),i.preventDefault(),i.stopImmediatePropagation(),this.exit()))},{capture:!0}),document.addEventListener("click",i=>{if(this.ignoreClick){this.ignoreClick=!1,i.preventDefault(),i.stopImmediatePropagation();return}this.active&&t()&&(i.preventDefault(),i.stopImmediatePropagation(),this.exit())},{capture:!0})}enter(){var e,t;if(!(this.active||this.pending)){(e=this.beforeEnter)==null||e.call(this),this.token=++this.sequence,this.ownsEntry=!1;try{let i=history.state;history.pushState({...i&&typeof i=="object"?i:{},__winterLetterClear:this.token},"",location.href),this.ownsEntry=!0}catch{}this.active=!0,document.body.classList.add("clear-screen-mode"),this.button.setAttribute("aria-pressed","true"),(t=document.querySelector(document.body.dataset.scene==="card"?"#card-gl":"#tree-canvas"))==null||t.focus({preventScroll:!0})}}restore(e){this.active=!1,this.ownsEntry=!1,this.tap=null,document.body.classList.remove("clear-screen-mode"),this.button.setAttribute("aria-pressed","false"),e&&this.button.focus({preventScroll:!0})}exit(){var t;if(!this.active)return;let e=this.ownsEntry&&((t=history.state)==null?void 0:t.__winterLetterClear)===this.token;if(this.restore(!0),e){this.pending=!0;try{history.back()}catch{this.pending=!1}setTimeout(()=>{this.pending=!1},350)}}getStats(){return{active:this.active,pending:this.pending}}};function t1(e,t){return new Promise((i,r)=>e.toBlob(a=>a?i(a):r(Error("\u56FE\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")),t))}var i1=class{constructor(){this.last=null;let e=document.querySelector("#png-btn span");e&&(e.textContent="PNG")}imageLabel(){return"PNG"}download(e,t){let i=URL.createObjectURL(e),r=document.createElement("a");r.href=i,r.download=t,document.body.append(r);try{r.click()}finally{r.remove(),setTimeout(()=>URL.revokeObjectURL(i),6e4)}return this.last={kind:"file",channel:"browser-download",confirmed:!1,bytes:e.size},{message:"\u5DF2\u53D1\u8D77\u6587\u4EF6\u4E0B\u8F7D"}}async image(e,t){this.last={kind:"image",stage:"preparing"};let i=this.download(await t1(e,"image/png"),t);return this.last={...this.last,kind:"image",format:"png",stage:"requested",width:e.width,height:e.height},{message:i.message.replace("\u6587\u4EF6","\u56FE\u7247")}}errorMessage(e){return(e==null?void 0:e.name)==="AbortError"?"\u5DF2\u53D6\u6D88\u4FDD\u5B58":(e==null?void 0:e.message)||"\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"}getStats(){return this.last?{...this.last}:null}},Ss=e=>Math.max(0,Math.min(1,e));function Yc(e){let t=e.trim().replace(/^#/,"");return/^[\da-f]{6}$/i.test(t)?"#"+t.toLowerCase():/^[\da-f]{3}$/i.test(t)?"#"+[...t].map(i=>i+i).join("").toLowerCase():null}function _l(e){let t=[1,3,5].map(h=>parseInt(e.slice(h,h+2),16)/255),[i,r,a]=t,n=Math.max(...t),s=Math.min(...t),o=n-s,l=0;return o&&(l=n===i?((r-a)/o+6)%6:n===r?(a-i)/o+2:(i-r)/o+4),{h:l*60,s:n?o/n:0,v:n}}function qc({h:e,s:t,v:i}){let r=e/60%6,a=i*t,n=a*(1-Math.abs(r%2-1)),s=i-a;return"#"+(r<1?[a,n,0]:r<2?[n,a,0]:r<3?[0,a,n]:r<4?[0,n,a]:r<5?[n,0,a]:[a,0,n]).map(o=>Math.round((o+s)*255).toString(16).padStart(2,"0")).join("")}var r1=`
:root{--z-color-picker:35}
.color-trigger{display:inline-flex;align-items:center;justify-content:center;width:44px;min-width:44px;height:44px;padding:7px;border:1px solid var(--line);border-radius:4px;background:transparent;cursor:pointer;touch-action:manipulation}
.color-trigger>span{width:100%;height:100%;border-radius:2px;box-shadow:inset 0 0 0 1px #80808055;pointer-events:none}
.color-trigger:active{opacity:.7}.color-trigger:disabled{opacity:.4;cursor:default}
.color-field,.color-dialog{-webkit-tap-highlight-color:transparent}
.color-picker-backdrop{position:fixed;inset:0;z-index:var(--z-color-picker);background:#08080c66}
.color-dialog{box-sizing:border-box;position:fixed;inset:auto;top:calc(var(--ui-visible-top,0px) + var(--ui-visible-height,100vh) * .5);left:50%;transform:translate(-50%,-50%);margin:0;width:min(336px,calc(100vw - 32px));max-height:calc(var(--ui-visible-height,100vh) - 32px);overflow:auto;overscroll-behavior:contain;padding:16px;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:8px;z-index:var(--z-color-picker);font:14px/1.5 "Segoe UI","Microsoft YaHei",sans-serif}
.color-dialog::backdrop{background:#08080c66}
.color-dialog:focus{outline:1px solid var(--line);outline-offset:0}
.color-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
.color-heading h2{font-size:16px;font-weight:500;margin:0}.color-heading button{min-width:44px;min-height:44px;padding:0;color:var(--muted);font-size:13px}
.color-plane{position:relative;height:160px;border-radius:4px;background:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent),hsl(var(--color-hue),100%,50%);touch-action:none;cursor:crosshair;outline-offset:3px;user-select:none;-webkit-user-select:none}
.color-cursor{box-sizing:border-box;position:absolute;width:16px;height:16px;border:2px solid #fff;box-shadow:0 0 0 1px #222;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none}
.color-hue-label{display:flex;align-items:center;gap:14px;font-size:12px;margin:12px 0}
.color-hue-label input{flex:1;min-width:0;width:auto;height:44px;margin:0;appearance:none;-webkit-appearance:none;background:transparent;cursor:pointer;touch-action:pan-y}
.color-hue-label input::-webkit-slider-runnable-track{height:12px;border:1px solid #80808055;border-radius:3px;background:linear-gradient(to right,red,#ff0,#0f0,#0ff,#00f,#f0f,red)}
.color-hue-label input::-moz-range-track{height:12px;border:1px solid #80808055;border-radius:3px;background:linear-gradient(to right,red,#ff0,#0f0,#0ff,#00f,#f0f,red)}
.color-hue-label input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:16px;height:24px;margin-top:-7px;border:2px solid var(--ink);border-radius:3px;background:var(--paper)}
.color-hue-label input::-moz-range-thumb{width:12px;height:20px;border:2px solid var(--ink);border-radius:3px;background:var(--paper)}
.color-hex-label{display:block;margin-bottom:12px;font-size:12px}
.color-hex-row{display:flex;align-items:center;gap:10px;margin-top:6px}.color-preview{flex:none;box-sizing:border-box;width:44px;height:44px;border:1px solid #80808066;border-radius:4px}
.color-hex-row input{box-sizing:border-box;width:100%;min-width:0;height:44px;border:1px solid var(--line);border-radius:4px;padding:0 10px;background:transparent;color:var(--ink);font:16px/1.4 Consolas,monospace}
.color-hex-row input[aria-invalid=true]{border-color:var(--ink)}.color-error{font-size:12px;color:var(--ink);margin:6px 0 0}
.color-presets{display:grid;grid-template-columns:repeat(5,minmax(44px,1fr));gap:8px;margin:0 0 16px}
.color-presets button{height:44px;min-width:44px;box-sizing:border-box;padding:7px;border:1px solid var(--line);border-radius:4px;background:transparent;touch-action:manipulation}
.color-presets span{display:block;width:100%;height:100%;border-radius:2px;box-shadow:inset 0 0 0 1px #80808055;pointer-events:none}
.color-presets button[aria-pressed=true]{border-color:var(--ink)}
.color-presets button:active{opacity:.7}
.color-apply{width:100%;min-height:44px;padding:10px;background:var(--ink);color:var(--paper);border-radius:4px;font-size:14px}
.color-apply:active{opacity:.8}.color-apply:disabled{opacity:.4;cursor:default}
.color-dialog :is(button,input,.color-plane):focus-visible{outline:2px solid var(--ink);outline-offset:3px}
@media(hover:hover){.color-heading button:hover{color:var(--ink)}.color-presets button:hover,.color-trigger:hover{border-color:var(--muted)}}
`,a1=class{constructor(){if(this.entries=[],this.input=null,!document.getElementById("color-picker-style")){let t=document.createElement("style");t.id="color-picker-style",t.textContent=r1,document.head.append(t)}this.dialog=document.createElement("dialog"),this.dialog.className="color-dialog",this.dialog.id="color-dialog",this.dialog.tabIndex=-1,this.dialog.setAttribute("aria-labelledby","color-dialog-title"),this.dialog.innerHTML=`<div class="color-heading"><h2 id="color-dialog-title">\u9009\u62E9\u989C\u8272</h2><button type="button" data-color-cancel>\u53D6\u6D88</button></div>
      <div class="color-plane" tabindex="0" role="group" aria-label="\u9009\u8272\u533A\u57DF\uFF0C\u5DE6\u53F3\u8C03\u6574\u9971\u548C\u5EA6\uFF0C\u4E0A\u4E0B\u8C03\u6574\u660E\u6697"><span class="color-cursor"></span></div>
      <label class="color-hue-label">\u8272\u76F8<input data-color-hue type="range" min="0" max="360" step="1" aria-label="\u8272\u76F8"></label>
      <label class="color-hex-label">\u8272\u53F7<span class="color-hex-row"><span class="color-preview" aria-hidden="true"></span><input data-color-hex type="text" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="7" aria-describedby="color-error"></span></label>
      <p id="color-error" class="color-error" role="status" hidden>\u8BF7\u8F93\u5165 3 \u4F4D\u6216 6 \u4F4D\u5341\u516D\u8FDB\u5236\u8272\u53F7</p>
      <div class="color-presets" role="group" aria-label="\u5E38\u7528\u989C\u8272"></div><button type="button" class="color-apply">\u5B8C\u6210</button>`,this.backdrop=document.createElement("div"),this.backdrop.className="color-picker-backdrop",this.backdrop.hidden=!0,document.body.append(this.backdrop,this.dialog);let e=t=>this.dialog.querySelector(t);this.plane=e(".color-plane"),this.cursor=e(".color-cursor"),this.hue=e("[data-color-hue]"),this.hex=e("[data-color-hex]"),this.preview=e(".color-preview"),this.apply=e(".color-apply"),this.error=e(".color-error"),this.cancel=e("[data-color-cancel]");for(let[t,i]of[["#08090d","\u591C\u8272"],["#faf9f7","\u7EB8\u767D"],["#d6edff","\u51B0\u84DD"],["#e5b8cf","\u6D45\u7C89"],["#dcb66b","\u6696\u91D1"]]){let r=document.createElement("button");r.type="button",r.dataset.colorPreset=t,r.setAttribute("aria-label",i+" "+t),r.setAttribute("aria-pressed","false");let a=document.createElement("span");a.style.backgroundColor=t,r.append(a),r.onclick=()=>{this.hsv=_l(t),this.update()},e(".color-presets").append(r)}for(let t of document.querySelectorAll('input[type="color"][data-field]')){let i=t.closest("label"),r=(i==null?void 0:i.textContent.trim())||"\u989C\u8272",a=document.createElement("button"),n=document.createElement("span");a.type="button",a.className="color-trigger",a.dataset.colorFor=t.id,a.setAttribute("aria-haspopup","dialog"),a.setAttribute("aria-controls",this.dialog.id),a.append(n);let s={input:t,button:a,swatch:n,title:r};t.hidden=!0,t.after(a),this.entries.push(s),(i||a).addEventListener("click",o=>{t.disabled||(o.preventDefault(),this.open(s))}),t.addEventListener("input",()=>this.sync()),t.addEventListener("change",()=>this.sync())}this.hue.oninput=()=>{this.hsv.h=Number(this.hue.value),this.update()},this.hex.oninput=()=>{let t=Yc(this.hex.value);this.apply.disabled=!t,this.hex.setAttribute("aria-invalid",String(!t)),t&&(this.hsv=_l(t),this.error.hidden=!0,this.update(!1))},this.hex.onblur=()=>{this.error.hidden=!!Yc(this.hex.value)},this.cancel.onclick=()=>this.close(!1),this.apply.onclick=()=>{this.apply.disabled||this.close(!0)},this.backdrop.onclick=()=>this.close(!1),this.dialog.addEventListener("cancel",t=>{t.preventDefault(),this.close(!1)}),this.dialog.addEventListener("click",t=>{if(t.target!==this.dialog)return;let i=this.dialog.getBoundingClientRect();(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)&&this.close(!1)}),this.dialog.addEventListener("keydown",t=>{if(t.stopPropagation(),t.key==="Escape"&&(t.preventDefault(),this.close(!1)),t.key==="Enter"&&t.target===this.hex&&!this.apply.disabled&&(t.preventDefault(),this.close(!0)),t.key==="Tab"){let i=[...this.dialog.querySelectorAll('button:not(:disabled),input,[tabindex="0"]')],r=i[0],a=i.at(-1);document.activeElement===this.dialog?(t.preventDefault(),(t.shiftKey?a:r).focus()):t.shiftKey&&document.activeElement===r?(t.preventDefault(),a.focus()):!t.shiftKey&&document.activeElement===a&&(t.preventDefault(),r.focus())}}),this.plane.addEventListener("pointerdown",t=>{t.button===0&&(t.preventDefault(),this.pointer=t.pointerId,this.plane.setPointerCapture(t.pointerId),this.move(t))}),this.plane.addEventListener("pointermove",t=>{t.pointerId===this.pointer&&this.move(t)});for(let t of["pointerup","pointercancel","lostpointercapture"])this.plane.addEventListener(t,()=>{this.pointer=null});this.plane.addEventListener("keydown",t=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key))return;t.preventDefault();let i=t.shiftKey?.1:.01;this.hsv.s=Ss(this.hsv.s+(t.key==="ArrowRight"?i:t.key==="ArrowLeft"?-i:0)),this.hsv.v=Ss(this.hsv.v+(t.key==="ArrowUp"?i:t.key==="ArrowDown"?-i:0)),this.update()}),this.sync()}sync(){for(let e of this.entries)e.swatch.style.backgroundColor=e.input.value,e.button.disabled=e.input.disabled,e.button.setAttribute("aria-label",e.title+"\uFF0C"+e.input.value)}open(e){this.input||e.input.disabled||(this.input=e.input,this.trigger=e.button,this.original=this.input.value,this.hsv=_l(this.original),this.dialog.querySelector("h2").textContent=e.title,this.render(),this.modal=typeof this.dialog.showModal=="function",this.modal?this.dialog.showModal():(this.dialog.setAttribute("open",""),this.dialog.setAttribute("aria-modal","true"),this.backdrop.hidden=!1),this.dialog.scrollTop=0,this.dialog.focus({preventScroll:!0}))}render(e=!0){let t=qc(this.hsv);this.plane.style.setProperty("--color-hue",this.hsv.h),this.cursor.style.left=this.hsv.s*100+"%",this.cursor.style.top=(1-this.hsv.v)*100+"%",this.hue.value=this.hsv.h,this.preview.style.backgroundColor=t,e&&(this.hex.value=t),this.hex.setAttribute("aria-invalid","false"),this.apply.disabled=!1,this.error.hidden=!0;for(let i of this.dialog.querySelectorAll("[data-color-preset]"))i.setAttribute("aria-pressed",String(i.dataset.colorPreset===t))}update(e=!0){this.render(e),this.setValue(qc(this.hsv))}setValue(e){!this.input||this.input.value===e||(this.input.value=e,this.input.dispatchEvent(new Event("input",{bubbles:!0})),this.sync())}move(e){let t=this.plane.getBoundingClientRect();this.hsv.s=Ss((e.clientX-t.left)/t.width),this.hsv.v=1-Ss((e.clientY-t.top)/t.height),this.update()}close(e){this.input&&(e?this.input.dispatchEvent(new Event("change",{bubbles:!0})):this.setValue(this.original),this.input=null,this.pointer=null,this.modal?this.dialog.close():this.dialog.removeAttribute("open"),this.backdrop.hidden=!0,this.trigger.focus({preventScroll:!0}))}},n1=class{constructor(){var e,t;this.probe=document.createElement("div"),this.probe.setAttribute("aria-hidden","true"),this.probe.style.cssText="position:fixed;bottom:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)",document.body.append(this.probe),this.schedule=()=>{this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.update()}))};for(let i of["resize","orientationchange","pageshow"])window.addEventListener(i,this.schedule,{passive:!0});for(let i of["resize","scroll"])(e=window.visualViewport)==null||e.addEventListener(i,this.schedule,{passive:!0});(t=document.fonts)==null||t.ready.then(this.schedule),this.update()}update(){let e=window.visualViewport,t=window.innerHeight,i=Number(e==null?void 0:e.offsetTop)||0,r=Number(e==null?void 0:e.height)||t,a=Math.min(t,i+r),n=matchMedia("(max-width:767px)").matches,s=getComputedStyle(this.probe),o=parseFloat(s.paddingBottom)||0,l=parseFloat(s.paddingTop)||0,h=Math.max(n?18:24,o),u=this.probe.getBoundingClientRect().bottom,p=h+Math.max(0,u-a),d=document.documentElement.style;d.setProperty("--ui-dock-bottom",p+"px"),d.setProperty("--ui-visible-height",Math.max(1,Math.min(r,a-i))+"px"),d.setProperty("--ui-visible-top",i+"px"),d.setProperty("--ui-safe-top",l+"px"),this.stats={height:t,visibleHeight:r,visibleBottom:a,dockBottom:p,safeTop:l,safeBottom:o}}getStats(){return{...this.stats}}};function xi(e,t="PhotoError"){let i=new Error(e);return i.name=t,i}function Zc(e,t){return new Promise((i,r)=>{let a=new FileReader,n=(o,l)=>{clearTimeout(s),a.onload=a.onerror=a.onabort=null,o?r(o):i(l)},s=setTimeout(()=>{n(xi("\u8BFB\u53D6\u7167\u7247\u8D85\u65F6\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u4E00\u5F20\u672C\u673A\u7167\u7247","TimeoutError"));try{a.abort()}catch{}},15e3);a.onload=()=>n(null,a.result),a.onerror=()=>n(a.error||xi("\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u7167\u7247\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9")),a.onabort=()=>n(xi("\u7167\u7247\u8BFB\u53D6\u5DF2\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9","AbortError"));try{a[t](e)}catch(o){n(o)}})}function s1(e){let t=new Uint8Array(e),i=String.fromCharCode(...t);if(t[0]===255&&t[1]===216&&t[2]===255)return"image/jpeg";if(t[0]===137&&i.slice(1,4)==="PNG"&&t[4]===13&&t[5]===10&&t[6]===26&&t[7]===10)return"image/png";if(i.startsWith("RIFF")&&i.slice(8,12)==="WEBP")return"image/webp";if(/^GIF8[79]a/.test(i))return"image/gif";if(i.startsWith("BM"))return"image/bmp";if(i.slice(4,8)==="ftyp"){if(/avif|avis/.test(i.slice(8)))return"image/avif";if(/heic|heix|hevc|hevx|mif1|msf1/.test(i.slice(8)))return"image/heic"}throw xi("\u8FD9\u4E0D\u662F\u53EF\u8BC6\u522B\u7684\u7167\u7247\uFF0C\u8BF7\u4F7F\u7528 JPG\u3001PNG \u6216 WebP")}function o1(e,t){return new Promise((i,r)=>{let a=new Image,n=o=>{clearTimeout(s),a.onload=a.onerror=null,o?r(o):i(a)},s=setTimeout(()=>n(xi("\u7167\u7247\u89E3\u7801\u8D85\u65F6\uFF0C\u8BF7\u6362\u4E00\u5F20\u7167\u7247\u518D\u8BD5","TimeoutError")),15e3);a.onload=()=>n(a.naturalWidth&&a.naturalHeight?null:xi("\u7167\u7247\u5C3A\u5BF8\u65E0\u6548\uFF0C\u8BF7\u6362\u4E00\u5F20\u7167\u7247")),a.onerror=()=>n(xi(t==="image/heic"?"\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u8BFB\u53D6 HEIC \u7167\u7247\uFF0C\u8BF7\u8F6C\u6210 JPG \u540E\u6DFB\u52A0":"\u65E0\u6CD5\u89E3\u7801\u8FD9\u5F20\u7167\u7247\uFF0C\u8BF7\u6362\u4E00\u5F20 JPG \u6216 PNG")),a.src=e})}async function l1(e,t){if(!e.size)throw xi("\u6CA1\u6709\u8BFB\u5230\u7167\u7247\u5185\u5BB9\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u4E00\u5F20\u672C\u673A\u7167\u7247");if(e.size>16777216)throw xi("\u5355\u5F20\u7167\u7247\u9700\u5C0F\u4E8E 16 MB");t("reading");let i=s1(await Zc(e.slice(0,48),"readAsArrayBuffer")),r=await Zc(e,"readAsDataURL");if(typeof r!="string"||!/^data:[^,]*;base64,/.test(r))throw xi("\u6CA1\u6709\u8BFB\u5230\u6709\u6548\u7167\u7247\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");let a=r.replace(/^data:[^,]*,/,`data:${i};base64,`);t("decoding");let n=await o1(a,i),s=Math.min(1,900/Math.max(n.naturalWidth,n.naturalHeight)),o=document.createElement("canvas");o.width=Math.max(1,Math.round(n.naturalWidth*s)),o.height=Math.max(1,Math.round(n.naturalHeight*s));let l=o.getContext("2d");if(!l)throw xi("\u6682\u65F6\u65E0\u6CD5\u5904\u7406\u7167\u7247\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u8BD5");l.fillStyle="#f2eee8",l.fillRect(0,0,o.width,o.height),l.drawImage(n,0,0,o.width,o.height);let h=o.toDataURL("image/jpeg",.82);if(!h.startsWith("data:image/jpeg;base64,"))throw xi("\u7167\u7247\u5904\u7406\u5931\u8D25\uFF0C\u8BF7\u6362\u4E00\u5F20\u7167\u7247\u518D\u8BD5");return{data:h,caption:""}}var h1=class{constructor({input:e,label:t,error:i,getCount:r,onAdded:a,notice:n}){Object.assign(this,{input:e,label:t,error:i,getCount:r,onAdded:a,notice:n}),this.busy=!1,this.pending=!1,this.stats={stage:"idle",event:null,added:0,error:null},e.addEventListener("click",()=>{this.busy||(clearTimeout(this.returnTimer),this.pending=!0,this.stats={stage:"selecting",event:"click",added:0,error:null},i.textContent="",e.removeAttribute("aria-invalid"))});for(let o of["input","change"])e.addEventListener(o,()=>this.receive(o));e.addEventListener("cancel",()=>{this.busy||(this.pending=!1,clearTimeout(this.returnTimer),this.stats.stage="cancelled")});let s=()=>{!this.pending||this.busy||document.visibilityState==="hidden"||(clearTimeout(this.returnTimer),this.returnTimer=setTimeout(()=>{var o;!this.pending||this.busy||((o=e.files)!=null&&o.length?this.receive("return"):this.noFile())},1600))};window.addEventListener("focus",s),document.addEventListener("visibilitychange",s),window.addEventListener("pointerdown",s,{passive:!0})}noFile(){this.pending=!1,this.stats.stage="no-file-returned",this.stats.error="NoFileReturned",this.error.textContent="\u6CA1\u6709\u6536\u5230\u6240\u9009\u7167\u7247\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002\u82E5\u4ECD\u65E0\u54CD\u5E94\uFF0C\u8BF7\u5728\u7535\u8111\u6D4F\u89C8\u5668\u4E2D\u6DFB\u52A0\u3002",this.input.setAttribute("aria-invalid","true")}async receive(e){if(this.busy)return;let t;try{t=Array.from(this.input.files||[])}catch(n){this.pending=!1,this.report(n);return}if(!t.length){e==="change"&&this.noFile();return}this.pending=!1,clearTimeout(this.returnTimer);let i=Math.max(0,6-this.getCount());if(!i){this.notice("\u6700\u591A\u4FDD\u7559 6 \u5F20\u7167\u7247"),this.input.value="";return}this.busy=!0,this.input.disabled=!0,this.input.setAttribute("aria-busy","true"),this.label.textContent="\u6B63\u5728\u6DFB\u52A0",this.error.textContent="",this.input.removeAttribute("aria-invalid"),this.stats={stage:"reading",event:e,added:0,error:null};let r=[],a=[];try{for(let n of t.slice(0,i))try{r.push(await l1(n,s=>{this.stats.stage=s}))}catch(s){if(a.push(this.message(s)),this.stats.error=s.name||"PhotoError",["SecurityError","NotAllowedError"].includes(s.name))break}t.length>i&&a.push("\u6700\u591A\u4FDD\u7559 6 \u5F20\u7167\u7247\uFF0C\u8D85\u51FA\u7684\u6CA1\u6709\u6DFB\u52A0"),r.length&&(this.onAdded(r),this.notice(`\u5DF2\u6DFB\u52A0 ${r.length} \u5F20\u7167\u7247`)),this.stats.added=r.length,this.stats.stage=a.length?"rejected":"added",this.error.textContent=[...new Set(a)].join("\u3002"),a.length&&this.input.setAttribute("aria-invalid","true")}catch(n){this.report(n)}finally{this.input.value="",this.input.disabled=!1,this.input.removeAttribute("aria-busy"),this.label.textContent="\u6DFB\u52A0\u7167\u7247",this.busy=!1}}message(e){return["SecurityError","NotAllowedError"].includes(e==null?void 0:e.name)?"\u5F53\u524D\u73AF\u5883\u672A\u5141\u8BB8\u8BFB\u53D6\u7167\u7247\uFF0C\u8BF7\u68C0\u67E5\u76F8\u518C\u6743\u9650\uFF0C\u6216\u5728\u7535\u8111\u6D4F\u89C8\u5668\u4E2D\u6DFB\u52A0":(e==null?void 0:e.name)==="NotReadableError"?"\u6240\u9009\u7167\u7247\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u5148\u4E0B\u8F7D\u5230\u672C\u673A\u76F8\u518C\uFF0C\u518D\u91CD\u65B0\u9009\u62E9":(e==null?void 0:e.message)||"\u7167\u7247\u6DFB\u52A0\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9"}report(e){this.stats.stage="rejected",this.stats.error=(e==null?void 0:e.name)||"PhotoError",this.error.textContent=this.message(e),this.input.setAttribute("aria-invalid","true")}getStats(){return{...this.stats,busy:this.busy}}};return Pd(yl)})();

;
(()=>{"use strict";var Pt;const T=WinterCore,n=t=>document.getElementById(t),Nt=`<!doctype html>
`+document.documentElement.outerHTML;let ue={},I={layouts:{},files:{}};try{ue=JSON.parse(n("card-data").textContent)}catch{}try{I=JSON.parse(n("art-data").textContent)}catch{}const V=ue.mode==="gift",Be="winter-letter:"+String(ue.draftId||"winter-letter-v6").slice(0,100),N=matchMedia("(prefers-reduced-motion: reduce)"),be=matchMedia("(max-width: 767px)");let o=T.normalize(ue.state),ee="tree",K=!1,te=V,ae=!1,pt,mt,He,Oe=[],gt=0,he=0,Se=!1,Ve="",H={x:0,y:0,tx:0,ty:0};const ne={x:0,v:0},qe=n("cover-canvas"),yt=qe.getContext("2d");let ke=400,Ke=560,Ue=0;if(!V)try{const t=localStorage.getItem(Be);if(t)o=T.normalize(JSON.parse(t));else if(ue.draftId==="winter-letter-v6"){const e=localStorage.getItem("winter-letter:winter-letter-v4")||localStorage.getItem("winter-letter:winter-letter-v2");e&&(o={...T.normalize(JSON.parse(e)),...T.referenceTreeDefaults})}}catch{Se=!0}const bt=Be+":music-choice";if(!V){o.music=typeof ue.musicPreference=="boolean"?ue.musicPreference:T.defaults.music;try{const t=localStorage.getItem(bt);(t==="on"||t==="off")&&(o.music=t==="on")}catch{}}const Ee=new WinterGL.FileSave,Gt=new WinterGL.ColorPicker,zt=new WinterGL.ViewportLayout;let a,w,Q;function Dt(){const t=n("tree-canvas"),e=t.getContext("2d"),r=n("tree-scene"),c=Math.PI,{sin:l,cos:d,abs:u,min:x,max:E}=Math;t.setAttribute("aria-label","\u5F69\u8272\u4E1D\u5E26\u5723\u8BDE\u6811");const A=["Noel","Sleigh Ride","Silver Bells","Jingle Bells","White Christmas","Santa Tell Me","Last Christmas","Silent Night","Christmas Eve","Joy to the World","The Christmas Song","Merry Christmas"],F=[["The First Noel","O Holy Night","What Child Is This?","Away in a Manger","Mary, Did You Know?","O Come, All Ye Faithful"],["Here Comes Santa Claus","Santa Claus Is Coming to Town","Rudolph the Red-Nosed Reindeer","Run Rudolph Run","Up on the Housetop","Must Be Santa"],["I Heard the Bells on Christmas Day","Ding Dong! Merrily on High","Ring Christmas Bells","I Saw Three Ships","Carol of the Bells","Do You Hear What I Hear?"],["Jingle Bell Rock","Rockin\u2019 Around the Christmas Tree","Feliz Navidad","A Holly Jolly Christmas","Christmas Wrapping","Deck the Halls"],["Christmas in Hollis","Winter Wonderland","Let It Snow! Let It Snow! Let It Snow!","Frosty the Snowman","A Marshmallow World","Snow in California"],["Underneath the Tree","Christmas Tree Farm","Mistletoe","Santa Baby","One More Sleep","Christmas Without You"],["This Christmas","Christmas Lights","Please Come Home for Christmas","Blue Christmas","Christmas Time Is Here","Merry Christmas, Darling"],["O Little Town of Bethlehem","Still, Still, Still","Once in Royal David\u2019s City","The Holly and the Ivy","In the Bleak Midwinter","O Christmas Tree"],["Driving Home for Christmas","I\u2019ll Be Home for Christmas","Christmas in My Heart","Home for the Holidays","Christmas in New York","Christmas in Killarney"],["Angels We Have Heard on High","Hark! The Herald Angels Sing","God Rest Ye Merry, Gentlemen","We Three Kings","Good King Wenceslas","Coventry Carol"],["It\u2019s Beginning to Look a Lot Like Christmas","Have Yourself a Merry Little Christmas","It\u2019s the Most Wonderful Time of the Year","Happy Holiday","The Christmas Waltz","Christmas Island"],["We Wish You a Merry Christmas","All I Want for Christmas Is You","Step Into Christmas","Wonderful Christmastime","Christmas (Baby Please Come Home)","Thank God It\u2019s Christmas"]],R=["247573","c29855","69348b","9b1721","569acd","25242d","efafce","b2b0a7","7b4329","253365","d1bfa4","bb3c16"],Le=["ffe1ab","38201a","ffe1fa","fff2da","fff6e6","fff8f2","ac2459","26221f","ffda99","eeeaff","2d2320","ffe59b"],ct=["\u2727","\u2767","\u2734","\u2727","\u2726","\u2662","\u2665","\u2660","\u2767","\u263D","\u2712","\u2735"],Wt=A.map((s,f)=>[2,5,9].includes(f)?"Georgia,serif":"Vibes");let Z,O,Pe,m,ge,z,J=-1,Ft=0,De=0,Rt=391,ye=[],We=[],sn=0;const re=()=>(Rt=Rt*16807%2147483647)/2147483647,U=s=>(s=x(1,E(0,s)),s*s*(3-2*s)),Ce=document.createElement("div");Ce.className="tierHint",Ce.textContent="\u8F7B\u70B9\u4EFB\u610F\u4E00\u5C42\uFF0C\u770B\u770B\u85CF\u7740\u7684\u6B4C",r.append(Ce);const $e=A.map((s,f)=>{let i=document.createElement("button");return i.className="tierTap",i.setAttribute("aria-label","\u5C55\u5F00 "+s),i.onclick=()=>fe(f),r.append(i),i}),de=document.createElement("div");de.className="tierPanel",de.innerHTML='<div class="tierSongs"></div><div class="tierNav"><button aria-label="\u4E0A\u4E00\u5C42">\u2039</button><button>\u56DE\u5230\u5723\u8BDE\u6811</button><button aria-label="\u4E0B\u4E00\u5C42">\u203A</button></div>',r.append(de);let we=de.querySelectorAll("button");we[0].onclick=()=>fe((J+11)%12),we[1].onclick=()=>fe(-1),we[2].onclick=()=>fe((J+1)%12);function fe(s){let f=J;J=s,Ft=performance.now(),de.hidden=s<0,Ce.hidden=s>=0,$e.forEach(i=>i.hidden=s>=0),s>=0&&(L.elapsed=12,L.clock=E(L.clock,7.8)),s>=0?(de.style.setProperty("--ink","#"+R[s]),de.querySelector("div").replaceChildren(...F[s].map(i=>{let g=document.createElement("span");return g.textContent=i,g.dataset.length=i.length>31?"long":i.length>21?"medium":"short",g})),we[1].focus({preventScroll:!0})):f>=0&&$e[f].focus({preventScroll:!0})}de.hidden=!0,document.addEventListener("keydown",s=>{!L.active||J<0||(s.key==="Escape"&&fe(-1),s.key==="ArrowLeft"&&we[0].click(),s.key==="ArrowRight"&&we[2].click())}),t.onclick=()=>{J>=0&&fe(-1)};let dt;r.addEventListener("pointerdown",s=>dt=s.clientX),r.addEventListener("pointerup",s=>{L.active&&J>=0&&u(s.clientX-dt)>55&&fe((J+(s.clientX<dt?1:11))%12)});function je(){Z=t.clientWidth||innerWidth,O=t.clientHeight||innerHeight,Pe=x(devicePixelRatio,2.5,2300/E(Z,O)),t.width=Math.round(Z*Pe),t.height=Math.round(O*Pe),m=x((O-132)/14.4,Z/9.55),ge=(O-12*m)/2+m*.61+5,z=Z*.5,Ce.style.top=x(O-40,ge+12.66*m)+"px",$e.forEach((s,f)=>{let i=m*(3.05+f*.53);Object.assign(s.style,{top:ge+f*m+"px",left:z-i/2+"px",width:i+"px",height:m+"px"})})}function _(s,f,i,g,v){e.save(),e.globalAlpha*=v;let y=e.createRadialGradient(s,f,0,s,f,i);y.addColorStop(0,g),y.addColorStop(1,g+"00"),e.fillStyle=y,e.fillRect(s-i,f-i,2*i,2*i),e.restore()}function Fe(s,f,i){e.fillStyle="#fff9ce",e.beginPath();for(let g=0;g<8;g++){let v=g*c/4,y=g%2?i*.13:i;e.lineTo(s+y*d(v),f+y*l(v))}e.fill()}function en(s){const f=document.createElement("canvas"),i=f.getContext("2d"),g=f.width=1500,v=f.height=200,y=s===11?"#175253":s===6?"#a2d0eb":"#"+R[s];let q=i.createLinearGradient(0,0,g,0);[[0,y],[.24,"#"+R[s]],[.78,"#"+R[s]],[1,y]].forEach(([p,W])=>q.addColorStop(p,W)),i.fillStyle=q,i.fillRect(0,0,g,v);for(let p=0;p<8500;p++)i.fillStyle=re()<.5?"#fff9d621":"#17051626",i.fillRect(re()*g,re()*v,re()*5,re()*3);if(s===8){i.fillStyle="#29180444";for(let p=0;p<g;p+=96)i.fillRect(p,0,18,v);for(let p=0;p<v;p+=72)i.fillRect(0,p,g,13)}let P=Wt[s]==="Vibes",S=3+s*.54;i.save(),i.translate(g/2,107),i.scale(7.5/S,1),i.fillStyle="#"+Le[s],i.textAlign="center",i.textBaseline="middle",i.shadowColor="#170c16aa",i.shadowBlur=5,i.shadowOffsetY=3;let $=(P?"148":"italic 104")+"px "+Wt[s];i.font=$;let M=S*200*(s<3?.8:s>=10?.78:.63),h=x(1,M/i.measureText(A[s]).width);if(i.save(),i.scale(h,P?E(.69,h):1),i.fillText(A[s],0,P?6:0),i.restore(),i.font="78px Georgia,serif",i.globalAlpha=.76,s>=3)for(let p of[-1,1])i.fillText(ct[s],p*S*(s>=10?86:73),0);i.restore();let C=i.createLinearGradient(0,0,g,0);[[0,"#060318ad"],[.055,"#ffeac342"],[.13,"#05041160"],[.26,"#fff0bd36"],[.49,"#fff4da03"],[.71,"#17071733"],[.84,"#fff1d34d"],[.95,"#0d061470"],[1,"#fffbc554"]].forEach(([p,W])=>C.addColorStop(p,W)),i.fillStyle=C,i.fillRect(0,0,g,v);let k=i.createLinearGradient(0,0,0,v);return k.addColorStop(0,"#080411b0"),k.addColorStop(.34,"#0e06110d"),k.addColorStop(.72,"#ffffff09"),k.addColorStop(1,"#28190e65"),i.fillStyle=k,i.fillRect(0,0,g,v),f}function Bt(s){const f=document.createElement("canvas"),i=f.getContext("2d"),g=en(s),v=1500,y=300,q=3+s*.54;f.width=v,f.height=y;const P=S=>44+16*l(S*5.3+s*.81)+8*d(9*S+s)+10*S*S;for(let S=0;S<200;S+=4){let $=(1-S/200)*.4/q;for(let M=0;M<v;M+=6){let h=M/v*2-1;i.drawImage(g,M,S,6,4,M-$*v*h,P(h)+S,6.7,4.7)}}for(let S of[0,198]){i.beginPath();for(let $=0;$<=300;$++){let M=$/150-1;i.lineTo(v*(.5+M*(.5-(S?0:.4/q))),P(M)+S)}i.strokeStyle=S?"#ffe5a0":"#ffc367aa",i.lineWidth=S?3:1.6,i.shadowColor="#ff9a23",i.shadowBlur=8,i.stroke(),i.shadowBlur=0}return{a:f,wave:P}}function Ht(s,f,i,g,v,y){var $;let{a:q,wave:P}=($=ye[s])!=null?$:ye[s]=Bt(s);e.drawImage(q,f-g/2,i-v*.72,g,v*1.5);let S=22+s*3;for(let M=0;M<=S;M++){let h=M/S*2-1,C=f+h*g*.5,k=i+v*(.27+P(h)/200),p=(1+l(M*37+s*6+y*2.1))*.5;e.fillStyle="#fff2b8",e.beginPath(),e.arc(C,k,.55+.68*p,0,c*2),e.fill(),M%4===0&&(_(C,k,3+6*p,"#ffb445",.48),p>.8&&Fe(C,k,2+3*p))}}function tn(s,f,i,g){e.save(),e.translate(s,f),_(0,0,i*4,"#ffae3b",.4+.08*l(g*2)),_(0,0,i*1.5,"#ffbe44",.69);for(let y=0;y<18;y++)e.rotate(c/9),e.fillStyle="#ffdb8521",e.beginPath(),e.moveTo(0,-i*.1),e.lineTo(i*(2+l(y*47)),0),e.lineTo(0,i*.1),e.fill();function v(y){let q=y*c/5,P=y%2?i*.46:i;return[P*l(q),-P*d(q)]}for(let y=0;y<10;y++)e.beginPath(),e.moveTo(0,0),e.lineTo(...v(y)),e.lineTo(...v(y+1)),e.closePath(),e.fillStyle=["#fff6b8","#ffcf63","#df8c19","#fff7be","#ffc549"][y%5],e.fill(),e.strokeStyle="#fff7c898",e.stroke();e.restore()}for(let s=0;s<690;s++)We.push([re(),re(),re(),re()*7]);function ft(s=performance.now()){let f=L.clock;e.setTransform(Pe,0,0,Pe,0,0),e.fillStyle="#080811",e.fillRect(0,0,Z,O),_(z,O*.53,O*.69,"#403847",.47);for(let[h,C,k,p]of We){let W=h*Z+l(f*.3+p)*6,Y=(C*O+f*(2+k*10))%O;p<2&&(Y=O*(.88+.12*C),W=h*Z+l(f+p)*4),e.globalAlpha=(.58+.37*l(f+p*32))*(p<2?.43:1),e.fillStyle=p<3?"#ffce81":"#f3f6ff",e.beginPath(),e.arc(W,Y,.22+k**5*1.35,0,7),e.fill(),k>.975&&p>4&&(_(W,Y,7,"#ffdb93",.42),Fe(W,Y,4))}e.globalAlpha=1;let i=J<0?0:N.matches?1:U((s-Ft)/560);e.save(),e.globalAlpha=1-i*.95;const g=L.elapsed;let v=ge+12*m,y=U((g-.35)/6.9);e.save(),e.globalAlpha*=U(g/1.3),_(z,v,m*4.8,"#ffb358",.19+.06*d(f*2)),e.save(),e.translate(z,v+m*.35),e.scale(1,.09);for(let h=0;h<3;h++){let C=(f*.29+h/3)%1;e.strokeStyle="rgba(255,211,135,"+.58*(1-C)+")",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,m*4.8*C,0,c*2),e.stroke()}e.restore();let q=e.createLinearGradient(z-m*.22,0,z+m*.22,0);q.addColorStop(0,"#462116"),q.addColorStop(.45,"#c17b46"),q.addColorStop(1,"#42271b"),e.fillStyle=q,e.fillRect(z-m*.24,v-m*.6,m*.48,m*1.03),e.restore();for(let h=11;h>=0;h--){let C=(11-h+.45)/12.7,k=y-C,p=U((k+.035)/.14);if($e[h].disabled=p<.7,!p||J===h)continue;let W=z+l(f*.63+h*.41)*m*.045,Y=ge+(h+.5)*m+(1-p)*m*.38,B=m*(3+h*.54)*(.91+.09*p);e.save(),e.globalAlpha*=p,Ht(h,W,Y,B,m*1.05,f),k<.25&&(e.save(),e.translate(W,Y),e.scale(1,m*1.5/B),e.globalCompositeOperation="lighter",_(0,0,B*.6,"#ffd585",.68*(1-U(k/.25))),e.restore()),e.restore()}const P=h=>{let C=h*c*10.5,k=(1-h)**.63*m*4.7*U(h/.075);return[z+l(C)*k,v+m*(.23-13.03*h)+d(C)*k*.084,d(C)]};let S=1-U((g-7.18)/.94);if(S>0){e.save(),e.globalCompositeOperation="lighter",e.globalAlpha*=S;let[h,C]=P(y),k=x(.19,y);for(let B=0;B<105;B++){let X=B/105,[Je,Ye,Re]=P(y-k*X);e.save(),e.globalAlpha*=(1-X)**1.6*(.63+.35*Re),e.beginPath(),e.moveTo(h,C),e.lineTo(Je,Ye);for(let[ut,ht]of[[13,"#ff983814"],[5,"#ffc3725a"],[1.6,"#fffde7"]])e.strokeStyle=ht,e.lineWidth=ut,e.stroke();e.restore(),h=Je,C=Ye}for(let B=0;B<180;B++){let[X,Je,Ye,Re]=We[B],ut=y-X*k,[ht,nn,ln]=P(ut),qt=m*(.1+X*.95)*Je;e.save(),e.globalAlpha*=(1-X)*(.55+.43*l(Re*50+f*6)),Fe(ht+qt*d(Re+f),nn+qt*l(Re+f)+X*X*m*.8,1+Ye*3),e.restore()}let[p,W]=P(y),Y=.92+.09*d(f*5);_(p,W,m*1.6,"#ff9e3d",.55),_(p,W,m*.65,"#ffeab0",.92),Fe(p,W,m*.51*Y),e.restore()}let $=U((g-6.63)/1.04),M=Math.exp(-(((g-7.52)/.55)**2));if($){let h=ge-.8*m;if(_(z,h,m*4.7,"#ffd276",M*.64+.12),tn(z,h,m*.82*$*(1+.11*M),f),g<9.35)for(let C=0;C<80;C++){let[k,p,W,Y]=We[C],B=U((g-7.17-p*.18)/1.9),X=m*(.6+B*(1+W*3));e.save(),e.globalAlpha*=l(c*B)*.91,Fe(z+X*d(Y),h+X*l(Y)+m*B*B,1+3*k),e.restore()}}if(e.restore(),J>=0){let h=J,C=ge+(h+.5)*m;Ht(h,z,C+(O*.295-C)*i,m*(3+h*.54)*(1-i)+x(Z*.91,O*.95)*i,m*1.05*(1-i)+x(O*.16,Z*.9/(3+h*.54)*1.14)*i,f)}Ce.style.opacity=U((g-7.55)/.9)}const L={points:We,update(){},active:!1,started:!1,paused:!1,elapsed:0,clock:0,resize:je,render:ft,ease:U,setImages(){},getStats(){return{}},seek(s){L.elapsed=s},start(s){fe(-1),je(),L.elapsed=s?12:0,L.clock=0,L.started=!0,De=0,ft()}};function Ot(s){if(requestAnimationFrame(Ot),!L.active||!L.started||document.hidden||s-De<30)return;let f=x(.085,(s-De)/1e3);De=s,L.paused||(L.clock+=f,L.elapsed=x(12,L.elapsed+f)),ft(s)}return je(),addEventListener("resize",je),Promise.all([document.fonts.load("100px Vibes"),document.fonts.load("100px LetterHand","\u9047\u89C1\u5FAE\u5149\u6C5F\u5357")]).then(()=>{ye=[];let s=11;function f(){var i;(i=ye[s])!=null||(ye[s]=Bt(s)),--s>=0&&setTimeout(f,60)}f()}),requestAnimationFrame(Ot),L}a=Dt();const Xe=a,vt=n("tree-scene"),Qe=n("switch-tree");let Te=null;const ve=document.createElement("div");ve.id="frost-host",ve.hidden=!0,vt.append(ve);function $t(){var r;if(ee!=="tree"||!a.started)return;const t=a===Xe,e=a.paused;if(a.active=!1,ve.hidden=!t,vt.classList.toggle("frost-mode",t),t&&!Te){const c=document.createElement("canvas");c.tabIndex=0,c.setAttribute("aria-label","\u94F6\u767D\u7C92\u5B50\u5723\u8BDE\u6811\uFF0C\u5DE6\u53F3\u62D6\u52A8\u65CB\u8F6C"),ve.appendChild(c);try{Te=new WinterGL.Tree(c,()=>o,Ne,se)}catch{let d=c.cloneNode();ve.replaceChildren(d),Te=new WinterTree(d,()=>o,Ne,se)}Te.setImages([])}a=t?Te:Xe,a.active=!0,a.last=0,a.paused=e,a.resize(),a.started||a.start(N.matches||e),t&&a.elapsed<.1&&e&&a.seek(12),(r=a.render)==null||r.call(a),a.dirty=!0,Qe.textContent=t?"\u2727 \u6B4C\u540D\u6811":"\u2727 \u7C92\u5B50\u6811",Qe.setAttribute("aria-label",t?"\u5207\u6362\u5230\u6B4C\u540D\u6811":"\u5207\u6362\u5230\u7C92\u5B50\u6811")}Qe.onclick=$t,w=new WinterGL.CardHost(n("card-gl"),()=>o,I,t=>et(t),()=>G("\u7EB8\u5F20\u6750\u8D28\u6682\u672A\u8F7D\u5165\uFF0C\u5DF2\u4FDD\u7559\u53EF\u9605\u8BFB\u7684\u5361\u7247\u3002"));const xt=()=>{var t;return((t=a.getIntroGuide)==null?void 0:t.call(a))||{point:{x:innerWidth*.5,y:innerHeight*.72},tangent:{x:1,y:-.3}}};Q=new WinterGL.GiftFlow({state:()=>o,art:()=>I,isOpen:()=>K,setScene:D,setOpen:Ie,startTree:_e,cardReady:()=>w.ready||!!w.error,pauseCard:t=>{var e;return(e=w.engine)==null?void 0:e.setActive(!t&&w.active)},bridge:{prepareTree:()=>{var t;n("tree-scene").hidden=!1,(t=a.prepareIntro)==null||t.call(a),a.resize(),a.active=!0},resizeTree:()=>{var t;a.resize(),a.started||(t=a.render)==null||t.call(a)},guide:xt,tip:()=>{var t;return((t=a.getIntroTip)==null?void 0:t.call(a))||xt().point},color:()=>o.ribbonColor,cover:()=>{var t;return I.files[(t=I.layouts[o.cover])==null?void 0:t.cover]},cardRect:()=>{var t;return(t=w.engine)==null?void 0:t.getPresentation()},cardPose:t=>{var e;if((e=w.engine)!=null&&e.setDeparture)w.engine.setDeparture(t);else{const r=document.querySelector(".book-wrap");r.style.transform=t?`translate(${t.x-innerWidth/2}px,${t.y-innerHeight/2}px) scale(${t.scale}) rotate(${t.roll}rad)`:"",r.style.opacity=t?String(1-t.dissolve):""}}},reduced:()=>N.matches,onGesture:()=>{o.music&&me()},onError:t=>{G("\u6682\u65F6\u65E0\u6CD5\u663E\u793A\u62C6\u5C01\u6750\u8D28\uFF0C\u53EF\u7EE7\u7EED\u9605\u8BFB\u8D3A\u5361\u3002"),console.warn(t)}}),n("pause-btn").textContent=a.paused?"\u7EE7\u7EED":"\u6682\u505C",n("pause-btn").setAttribute("aria-pressed",String(a.paused));function Ne(t){const e=a.ease((t-8.7)/1.7);n("tree-letter").style.opacity=e,n("tree-letter").setAttribute("aria-hidden",String(e===0)),n("begin-btn").hidden=a.started||te}function G(t,e){clearTimeout(mt),n("toast-text").textContent=t,n("toast").hidden=!1,n("toast-undo").hidden=!e,He=e,mt=setTimeout(()=>{n("toast").hidden=!0,He=null},e?8e3:3800)}n("toast-undo").onclick=()=>{const t=He;n("toast").hidden=!0,He=null,t&&t()};function Ct(){V||(clearTimeout(pt),n("save-status").textContent="\u6B63\u5728\u4FDD\u5B58",pt=setTimeout(()=>{try{localStorage.setItem(Be,JSON.stringify(o)),Se=!1,n("save-status").textContent="\u5DF2\u4FDD\u5B58\u5728\u672C\u673A"}catch{Se=!0,n("save-status").textContent="\u8BF7\u4E0B\u8F7D\u53EF\u7F16\u8F91\u526F\u672C"}},450))}function ie(){for(const t of document.querySelectorAll("[data-field]")){const e=t.dataset.field;t.type==="checkbox"?t.checked=o[e]:t.value=o[e]}Gt.sync(),wt()}function wt(){n("cover-title").textContent=o.title,n("cover-recipient").textContent=o.recipient,n("letter-to").textContent=o.recipient?"\u4EB2\u7231\u7684"+o.recipient+"\uFF1A":"\u7ED9\u4F60\uFF1A",n("letter-title").textContent=o.title,n("letter-message").textContent=o.message,n("letter-sender").textContent=o.sender,n("letter-date").textContent=o.date.replaceAll("-","."),n("letter-date").dateTime=o.date,n("tree-to").textContent=o.recipient?"To "+o.recipient:"",n("tree-to").hidden=!o.recipient,n("tree-message").textContent=o.message,n("tree-sign").textContent=o.sender,n("tree-sign").hidden=!o.sender,n("message-count").textContent=Array.from(o.message).length+" / 400",n("photo-count").textContent=o.photos.length,n("inside-year").textContent=o.date.slice(0,4),n("photos-btn").hidden=!o.photos.length;for(const t of document.querySelectorAll('output[id$="-value"]')){const e=t.id.slice(0,-6);t.value=e==="ornaments"?a.points.length.toLocaleString():e==="ribbonLoops"?Number(o[e]).toFixed(2):["pointSize","ribbonWidth","topperSize"].includes(e)?(o[e]/T.defaults[e]).toFixed(2)+"\xD7":["treeScale","speed","particleSize","particleSpeed","galaxySpeed","sceneZoom"].includes(e)?(o[e]/100).toFixed(2)+"\xD7":e==="particleWind"?o[e]===0?"\u65E0\u98CE":(o[e]<0?"\u5411\u5DE6 ":"\u5411\u53F3 ")+Math.abs(o[e])+"%":e==="sceneTilt"?Math.round(o[e]*180/Math.PI/100)+"\xB0":o[e]+"%"}for(const t of document.querySelectorAll("[data-scene-preset]"))t.setAttribute("aria-pressed",String(T.currentScenePreset(o)===t.dataset.scenePreset));for(const t of["cover","theme","shape","topper"])for(const e of document.querySelectorAll("[data-"+t+"]"))e.setAttribute("aria-pressed",String(e.dataset[t]===o[t]));Jt(),ot(),w==null||w.update(),requestAnimationFrame(nt)}function j(t=!1){o=T.normalize(o),a.update(),wt(),Ct(),t&&(kt(),at())}for(const t of document.querySelectorAll("[data-scene-preset]"))t.onclick=()=>{o=T.applyScenePreset(o,t.dataset.scenePreset),j(),ie(),D("tree"),a.seek(12)};function D(t){ee=t,document.body.dataset.scene=t,n("tree-scene").hidden=t!=="tree",n("card-scene").hidden=t!=="card",a.active=t==="tree",w==null||w.setActive(t==="card"),n("replay-btn").hidden=t!=="tree",n("pause-btn").hidden=t!=="tree";for(const e of document.querySelectorAll("button[data-scene]"))e.setAttribute("aria-pressed",String(e.dataset.scene===t));requestAnimationFrame(()=>{t==="tree"?a.resize():Ge()})}function Ae(t){ae=t&&!te,n("editor").hidden=!ae,document.body.classList.toggle("editing",ae),n("edit-btn").setAttribute("aria-expanded",String(ae)),ae&&ee==="tree"&&a.seek(12),requestAnimationFrame(()=>{a.resize(),Ge()})}const on=new WinterGL.ClearScreen(()=>{Ae(!1),n("save-menu").hidePopover&&n("save-menu").matches(":popover-open")&&n("save-menu").hidePopover()});function Ze(t){te=t,document.body.classList.toggle("preview-mode",te&&!V),n("exit-preview").hidden=V||!te,n("preview-btn").hidden=te,Ae(!1),te?(a.started=!1,a.elapsed=0,a.dirty=!0,Ne(0),Q.start()):(Q.cancel(),D("tree"),a.start(!0))}function _e(t=!1){var e;n("switch-tree").classList.add("ready"),a.paused=N.matches,n("pause-btn").textContent=a.paused?"\u7EE7\u7EED":"\u6682\u505C",n("pause-btn").setAttribute("aria-pressed",String(a.paused)),a.start(N.matches),t===!0&&!N.matches&&(a.seek(.5,0),(e=a.render)==null||e.call(a)),o.music&&me()}n("begin-btn").onclick=_e,n("replay-btn").onclick=_e,n("pause-btn").onclick=()=>{a.paused=!a.paused,n("pause-btn").textContent=a.paused?"\u7EE7\u7EED":"\u6682\u505C",n("pause-btn").setAttribute("aria-pressed",String(a.paused)),a.dirty=!0},n("edit-btn").onclick=()=>Ae(!ae),n("editor-close").onclick=()=>{Ae(!1),n("edit-btn").focus()},n("preview-btn").onclick=()=>Ze(!0),n("exit-preview").onclick=()=>Ze(!1);for(const t of document.querySelectorAll("button[data-scene]"))t.onclick=()=>D(t.dataset.scene);function St(t,e=!1){for(const r of document.querySelectorAll("[data-tab]")){const c=r.dataset.tab===t;r.setAttribute("aria-selected",String(c)),r.tabIndex=c?0:-1,n("panel-"+r.dataset.tab).hidden=!c,c&&e&&r.focus()}t==="tree"&&(D("tree"),a.seek(12)),t==="card"&&D("card")}for(const t of document.querySelectorAll("[data-tab]"))t.onclick=()=>St(t.dataset.tab),t.onkeydown=e=>{const r=["card","tree","photos"],c=r.indexOf(t.dataset.tab);["ArrowLeft","ArrowRight","Home","End"].includes(e.key)&&(e.preventDefault(),St(e.key==="Home"?"card":e.key==="End"?"photos":r[(c+(e.key==="ArrowRight"?1:2))%3],!0))};document.addEventListener("keydown",t=>{t.key==="Escape"&&ae&&!document.querySelector("dialog[open]")&&(Ae(!1),n("edit-btn").focus())});for(const t of document.querySelectorAll("[data-field]"))t.addEventListener("input",()=>{const e=t.dataset.field;o[e]=t.type==="checkbox"?t.checked:t.type==="range"?Number(t.value):t.value,j(),T.styleKeys.includes(e)&&(D("tree"),a.seek(12)),["message","sender","date"].includes(e)&&(D("card"),Ie(!0,!0)),e==="music"&&(Mt(),o.music?me(!0):lt(),le())});const jt={rose:{bodyColor:"#f5e8f3",light:"#e8b6d3",ribbonColor:"#eeb9d5",topperColor:"#f4bedc"},moon:{bodyColor:"#e4eff8",light:"#b1d4ef",ribbonColor:"#a4c9e7",topperColor:"#dce9fa"},forest:{bodyColor:"#f1e9db",light:"#e4c693",ribbonColor:"#e1c18e",topperColor:"#f0d9ab"},berry:{bodyColor:"#efebf4",light:"#d3cede",ribbonColor:"#d8d0e5",topperColor:"#f1e5f4"}};for(const t of["cover","theme","shape","topper"])for(const e of document.querySelectorAll("[data-"+t+"]"))e.onclick=()=>{o[t]=e.dataset[t],t==="theme"&&Object.assign(o,jt[o.theme]),j(),ie(),t==="cover"?(D("card"),Ie(!1,!0),o.cover==="photo"&&!o.photos.length&&G("\u6DFB\u52A0\u7167\u7247\u540E\uFF0C\u7B2C\u4E00\u5F20\u4F1A\u6210\u4E3A\u5C01\u9762\u3002")):(D("tree"),a.seek(12))};n("reset-tree-btn").onclick=()=>{const t=T.treeStyle(o);Object.assign(o,T.treeStyle(T.defaults)),ie(),j(),a.seek(12),G("\u5DF2\u6062\u590D\u9ED8\u8BA4\u6837\u5F0F",()=>{Object.assign(o,t),ie(),j()})};function Ie(t,e=!1){K=t,w==null||w.setOpen(t,e||N.matches),(e||be.matches||N.matches)&&(ne.x=t?Math.PI:0,ne.v=0),n("card-stage").dataset.open=String(t),n("open-btn").textContent=t?"\u5408\u4E0A\u8D3A\u5361":"\u6253\u5F00\u8D3A\u5361",n("open-btn").setAttribute("aria-expanded",String(t)),document.querySelector(".cover-front").inert=t,document.querySelector(".letter-sheet").inert=!t,tt(),requestAnimationFrame(nt)}function et(t=!1){if(te&&Q.stage!=="inactive"&&Q.stage!=="tree"){Q.stage==="reading"&&Q.continue();return}Ie(!K,t)}n("open-btn").onclick=t=>et(t.detail===0),n("cover-open").onclick=t=>et(t.detail===0);function tt(){const t=Math.max(0,Math.min(1,ne.x/Math.PI));n("book").style.transform=be.matches?"none":`translateX(${-25*(1-t)}%)`,n("cover").style.transform=be.matches?"none":`rotateY(${-ne.x*180/Math.PI}deg)`}function nt(){const t=n("letter-message"),e=t.parentElement;if(!e.clientHeight)return;let r=be.matches?15:T.clamp(e.clientWidth/19,12,18,16);for(t.style.fontSize=r+"px";t.scrollHeight>t.clientHeight+2&&r>12;)r-=.5,t.style.fontSize=r+"px"}function Ge(){if(ee!=="card")return;w==null||w.resize();const t=Math.min(devicePixelRatio||1,2),e=qe.getBoundingClientRect();e.width>0&&(ke=e.width,Ke=e.height,qe.width=Math.round(ke*t),qe.height=Math.round(Ke*t),yt.setTransform(t,0,0,t,0,0),ot()),nt()}new ResizeObserver(Ge).observe(n("book-wrap"));function Jt(){var l;const t=I.layouts[o.cover],e=n("cover-art");if(e.hidden=!t,document.querySelector(".cover-front").dataset.art=o.cover,Ve===o.cover||(Ve=o.cover,e.replaceChildren(),n("inside-motif").hidden=!0,!t))return;const r=document.createElement("img");r.className="art-base",r.alt="",r.src=I.files[t.base],e.append(r);for(const d of t.items){const u=document.createElement("img");u.alt="",u.className="art-piece",u.dataset.lift=d.lift,u.onload=()=>{const x=T.layerFrame(d.box,u.naturalWidth,u.naturalHeight,t.size);for(const[E,A]of Object.entries(x))u.style[E]=A+"%"},u.src=I.files[d.src],e.append(u)}const c=(l=t.motifs)==null?void 0:l.find(d=>I.files[d.src]);c&&(n("inside-motif").src=I.files[c.src],n("inside-motif").hidden=!1)}for(const t of document.querySelectorAll("[data-art-thumb]")){const e=I.layouts[t.dataset.artThumb];e&&(t.src=I.files[e.cover])}document.querySelector(".cover-front").addEventListener("pointermove",t=>{if(N.matches)return;const e=t.currentTarget.getBoundingClientRect();H.tx=(t.clientX-e.left)/e.width*2-1,H.ty=(t.clientY-e.top)/e.height*2-1}),document.querySelector(".cover-front").addEventListener("pointerleave",()=>{H.tx=H.ty=0});function Yt(){const t=["Noel","JQ","Silver Bells","Santa Baby","Sleigh Ride","Silent Night","Mistletoe","Santa Tell Me","F","Jingle Bells","Feliz Navidad","Last Christmas","White Christmas","Christmas Eve","Blue Christmas","Jingle Bell Rock"],e=Array.from({length:4},()=>{const c=document.createElement("span");return c.setAttribute("aria-hidden","true"),c.style.cssText="position:absolute;z-index:2;pointer-events:none;user-select:none;opacity:0;white-space:nowrap;font:normal clamp(16px,4.5vw,28px) Vibes,Georgia,serif;text-shadow:0 0 8px #a5d9ff99,0 1px 4px #000;",n("tree-scene").appendChild(c),c});let r=-1;return()=>{if(ee!=="tree"||!a.started)return;if(a===Xe&&!document.querySelector(".tierPanel").hidden){e.forEach(l=>l.style.opacity=0),r=-1;return}const c=N.matches?12:a.clock;c!==r&&(r=c,e.forEach((l,d)=>{const u=c-6.8-d*1.75;if(u<0){l.style.opacity=0;return}const x=Math.floor(u/9)*4+d,E=t[x%t.length],A=u/9%1,F=d%2?1:-1,R=E==="JQ"||E==="F";l.textContent!==E&&(l.textContent=E,l.style.color=R?"#ffe7bd":["#e0f5ff","#ffe1ea","#dedbff","#e2faff"][d],l.style.fontFamily="Vibes,Georgia,serif",l.style.fontSize=R?"clamp(19px,5vw,25px)":E.length>12?"clamp(12px,3.35vw,21px)":"clamp(14px,4vw,25px)");const Le=[35,49,65,27][d]-A*12+1.8*Math.sin(x*3+A*5),ct=F*(.322+.015*Math.sin(x*2+A*4)+(d===2?.012:0));l.style.left="calc(50% + "+ct*Math.min(innerWidth,innerHeight*.76)+"px)",l.style.top=Le+"%",l.style.opacity=Math.min(1,A*5,(1-A)*5)*(R?.98:.9),l.style.transform="translate(-50%,-50%) rotate("+(-6+4*Math.sin(x+A*3))+"deg)"}))}}const Vt=Yt();function ze(t){Vt();const e=Math.min((t-(Ue||t))/1e3,.03);if(Ue=t,!document.hidden&&ee==="card"){if(!N.matches&&!be.matches)for(let r=0;r<3;r++)T.step(ne,K?Math.PI:0,100,20,e/3);if(tt(),!K&&!N.matches){const r=1-Math.exp(-e*9);H.x+=(H.tx-H.x)*r,H.y+=(H.ty-H.y)*r;const c=[H.x.toFixed(3),H.y.toFixed(3),o.paperDepth,ke,Ve].join(":");if(ze.stamp!==c){ze.stamp=c;for(const l of n("cover-art").querySelectorAll("[data-lift]")){const d=Number(l.dataset.lift)*ke/2.6*o.paperDepth/60;l.style.transform=`translate3d(${H.x*d}px,${H.y*d*.8}px,${d}px)`,l.style.filter=`drop-shadow(${-H.x*d*.2}px ${d*.25}px ${Math.max(.5,d*.2)}px #25312335)`}}}}requestAnimationFrame(ze)}function ot(){const t=yt,e=ke,r=Ke;if(t.fillStyle="#24232b",t.fillRect(0,0,e,r),!I.layouts[o.cover]){if(o.cover==="photo"&&Oe[0]){Kt(t,Oe[0],0,0,e,r);return}t.strokeStyle="#d8c8b1",t.lineWidth=.7,t.globalAlpha=.8;for(let c=0;c<12;c++){const l=c/12,d=r*.48-l*r*.26,u=(1-l)*e*.2;t.beginPath(),t.moveTo(e/2-u,d),t.quadraticCurveTo(e/2,d+r*.03,e/2+u,d),t.stroke()}t.globalAlpha=1}}function Kt(t,e,r,c,l,d){const u=e.naturalWidth||e.width,x=e.naturalHeight||e.height,E=Math.max(l/u,d/x),A=l/E,F=d/E;t.drawImage(e,(u-A)/2,(x-F)/2,A,F,r,c,l,d)}function rt(t){return new Promise((e,r)=>{const c=new Image;c.onload=()=>e(c),c.onerror=()=>r(new Error("\u65E0\u6CD5\u89E3\u7801\u8FD9\u5F20\u56FE\u7247")),c.src=t})}const Ut=new WinterGL.PhotoUpload({input:n("photo-input"),label:n("upload-label"),error:n("photo-error"),getCount:()=>o.photos.length,onAdded:t=>{o.photos.push(...t),j(!0),D("tree"),a.seek(12)},notice:G});async function at(){const t=++gt,e=await Promise.all(o.photos.map(r=>rt(r.data).catch(()=>null)));t===gt&&(Oe=e,a.setImages(e),ot())}function kt(){const t=n("photo-list");t.replaceChildren(),o.photos.forEach((e,r)=>{const c=document.createElement("div");c.className="photo-row";const l=document.createElement("img");l.src=e.data,l.alt=e.caption||`\u7167\u7247 ${r+1}`,l.className="photo-thumb";const d=document.createElement("div");d.className="photo-detail";const u=document.createElement("label");u.textContent=`\u7167\u7247 ${r+1}`,u.htmlFor="caption-"+r;const x=document.createElement("input");x.id="caption-"+r,x.value=e.caption,x.maxLength=24,x.oninput=()=>{o.photos[r].caption=x.value,j()};const E=document.createElement("div");E.className="photo-tools";const A=document.createElement("button");if(A.textContent="\u67E5\u770B",A.onclick=()=>se(r),E.append(A),r){const R=document.createElement("button");R.textContent="\u5F80\u524D",R.onclick=()=>{[o.photos[r-1],o.photos[r]]=[o.photos[r],o.photos[r-1]],j(!0)},E.append(R)}const F=document.createElement("button");F.textContent="\u79FB\u9664",F.setAttribute("aria-label",`\u53D6\u4E0B\u7167\u7247 ${r+1}`),F.onclick=()=>{const R=structuredClone(o.photos);o.photos.splice(r,1),j(!0),G("\u7167\u7247\u5DF2\u79FB\u9664",()=>{o.photos=R,j(!0)})},E.append(F),d.append(u,x,E),c.append(l,d),t.append(c)})}function se(t){if(!o.photos.length)return;he=(t+o.photos.length)%o.photos.length;const e=o.photos[he];n("full-photo").src=e.data,n("full-photo").alt=e.caption||"\u7167\u7247",n("full-caption").textContent=e.caption,n("photo-position").textContent=`${he+1} / ${o.photos.length}`,n("photo-dialog").open||n("photo-dialog").showModal()}n("photo-close").onclick=()=>n("photo-dialog").close(),n("photo-prev").onclick=()=>se(he-1),n("photo-next").onclick=()=>se(he+1),n("photo-dialog").addEventListener("keydown",t=>{t.key==="ArrowLeft"&&(t.preventDefault(),se(he-1)),t.key==="ArrowRight"&&(t.preventDefault(),se(he+1))}),n("photos-btn").onclick=()=>se(0);function Et(t,e){return Ee.download(t,e)}function Tt(t,e){return t+(o.recipient?"-"+o.recipient.replace(/[<>:"/\\|?*\u0000-\u001f]/g,"").slice(0,24):"")+"."+e}function At(t){const e=new DOMParser().parseFromString(Nt,"text/html");if(e.querySelectorAll("script:not([data-winter-source]),base").forEach(r=>r.remove()),e.getElementById("card-data").textContent=T.safeJSON({version:2,mode:t,draftId:"letter-"+Date.now().toString(36),musicPreference:o.music,state:T.normalize(o)}),e.title=o.title||"\u51AC\u65E5\u6765\u4FE1",t==="gift"){e.body.dataset.scene="card",e.body.classList.add("gift-mode","gift-running"),e.getElementById("tree-scene").hidden=!0,e.getElementById("card-scene").hidden=!1,e.getElementById("envelope-scene").hidden=!1;const r=I.layouts[o.cover],c={};if(r)for(const[l,d]of Object.entries(I.files))l.startsWith("/assets/cards/"+o.cover+"/")&&(c[l]=d);e.getElementById("art-data").textContent=T.safeJSON({layouts:r?{[o.cover]:r}:{},files:c})}return`<!doctype html>
`+e.documentElement.outerHTML}function It(t){try{const e=Et(new Blob([At(t)],{type:"text/html;charset=utf-8"}),Tt(t==="gift"?"\u5723\u8BDE\u6765\u4FE1":"\u5723\u8BDE\u6765\u4FE1-\u53EF\u7F16\u8F91","html"));G(e.message)}catch{G("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}n("gift-btn").onclick=()=>{It("gift"),n("save-menu").hidePopover()},n("draft-btn").onclick=()=>{It("editor"),n("save-menu").hidePopover()},n("export-style-btn").onclick=()=>{const t={format:"winter-letter-tree",version:1,tree:T.treeStyle(o)};Et(new Blob([JSON.stringify(t,null,2)],{type:"application/json;charset=utf-8"}),"\u5723\u8BDE\u6811\u6837\u5F0F.json"),G("\u5DF2\u8BF7\u6C42\u4E0B\u8F7D\u6837\u5F0F\u6587\u4EF6"),n("save-menu").hidePopover()},n("import-style").addEventListener("change",async t=>{var r;const e=(r=t.target.files)==null?void 0:r[0];if(e)try{if(e.size>1e5)throw new Error("\u6837\u5F0F\u6587\u4EF6\u8FC7\u5927");const c=T.parseStyle(await e.text());if(!c)throw new Error("\u4E0D\u662F\u53EF\u8BC6\u522B\u7684\u5723\u8BDE\u6811\u6837\u5F0F\u6587\u4EF6");const l=T.treeStyle(o);Object.assign(o,c),ie(),j(),D("tree"),a.seek(12),G("\u6837\u5F0F\u5DF2\u5BFC\u5165",()=>{Object.assign(o,l),ie(),j()}),n("save-menu").hidePopover()}catch(c){G(c.message)}finally{t.target.value=""}});function Xt(t,e,r){const c=[];for(const l of e.split(`
`)){let d="";for(const u of Array.from(l))d&&t.measureText(d+u).width>r?(c.push(d),d=u):d+=u;c.push(d)}return c}function Me(t,e,r,c,l,d,u,x,E=1/0,A='"KaiTi","STKaiti",serif'){let F;for(;d>=11&&(t.font=`${d}px ${A}`,F=Xt(t,e,l),!(F.length*d*u<=E));)d--;if(d<11)throw new Error("\u6362\u884C\u8F83\u591A\uFF0C\u8BF7\u4FDD\u5B58 HTML \u4FDD\u7559\u5B8C\u6574\u6587\u5B57");return t.fillStyle=x,t.textAlign="left",t.textBaseline="top",F.forEach((R,Le)=>t.fillText(R,r,c+Le*d*u)),F.length*d*u}async function Qt(){const t=n("png-btn");t.disabled=!0,t.textContent="\u6B63\u5728\u7ED8\u5236";try{await document.fonts.ready,await at();const e=document.createElement("canvas");let r;if(ee==="tree")e.width=4e3,e.height=2800,r=e.getContext("2d"),a.draw(r,e.width,e.height,{elapsed:12,clock:a.clock,poster:!0}),r.font="156px ChristmasScript,cursive",r.fillStyle="#f7e4f0",r.textAlign="left",r.shadowColor="#e7b4d477",r.shadowBlur=10,r.fillText(document.querySelector("#tree-letter h1").textContent,e.width*.068,e.height*.192),r.shadowBlur=0;else if(w!=null&&w.ready){const l=w.capture(K?4e3:2800,K?2800:3920);e.width=l.width,e.height=l.height,r=e.getContext("2d"),r.drawImage(l,0,0)}else if(!K&&I.layouts[o.cover]){e.width=1400,e.height=1960,r=e.getContext("2d");const l=await rt(I.files[I.layouts[o.cover].cover]);r.drawImage(l,0,0,e.width,e.height),Me(r,o.title,e.width*.12,e.height*.937,e.width*.76,37,1.35,o.cover==="gift-atelier"?"#f5e3c1":"#355347",e.height*.06)}else{e.width=2e3,e.height=1400,r=e.getContext("2d"),r.fillStyle="#faf9f7",r.fillRect(0,0,e.width,e.height);const l=I.layouts[o.cover];if(l){const u=await rt(I.files[l.cover]);r.drawImage(u,150,130,785,1100)}r.fillStyle="#efede7",r.fillRect(1010,130,840,1100);let d=245;d+=Me(r,o.recipient?"\u4EB2\u7231\u7684"+o.recipient+"\uFF1A":"\u7ED9\u4F60\uFF1A",1100,d,660,28,1.6,"#3e3a36")+30,d+=Me(r,o.title,1100,d,660,45,1.5,"#3e3a36")+38,Me(r,o.message,1100,d,660,30,1.8,"#3e3a36",1080-d),Me(r,o.sender,1100,1120,660,25,1.5,"#3e3a36")}t.textContent="\u6B63\u5728\u4FDD\u5B58";const c=await Ee.image(e,Tt(ee==="tree"?"\u5723\u8BDE\u6811":"\u5723\u8BDE\u8D3A\u5361","png"));G(c.message),n("save-menu").hidePopover()}catch(e){G(Ee.errorMessage(e))}finally{t.disabled=!1,t.innerHTML="\u4FDD\u5B58\u56FE\u7247 <span>"+Ee.imageLabel()+"</span>",a.dirty=!0}}n("png-btn").onclick=Qt;let b,pe,oe,xe=0,it=0,st=0;const an=[0,7,12,9,7,4,2,7,4,12,14,9,7,4,2,0];function le(){const t=!!oe&&(b==null?void 0:b.state)==="running",e=n("sound-btn");e.textContent=o.music?"\u9759\u97F3":"\u58F0\u97F3",e.setAttribute("aria-pressed",String(o.music)),e.dataset.playback=t?"playing":o.music?"waiting":"muted",e.title=t?"\u5173\u95ED\u80CC\u666F\u97F3\u4E50":o.music?"\u97F3\u4E50\u5DF2\u5F00\u542F\uFF0C\u9996\u6B21\u70B9\u51FB\u9875\u9762\u540E\u64AD\u653E\uFF1B\u70B9\u6B64\u5173\u95ED":"\u5F00\u542F\u80CC\u666F\u97F3\u4E50"}function Mt(){try{localStorage.setItem(bt,o.music?"on":"off")}catch{}}const Zt=["E.E.E...","E.E.E...","E.G.C..D","E.......","F.F.F.F.","F.E.E.EE","E.D.D.E.","D...G...","E.E.E...","E.E.E...","E.G.C..D","E.......","F.F.F.F.","F.E.E.EE","G.G.F.D.","C......."],_t=[[0,4,7],[0,4,7],[0,4,7],[0,4,7],[-7,-3,0],[0,4,7],[-5,-1,2],[-5,-1,2],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[-7,-3,0],[0,4,7],[-5,-1,2],[0,4,7]];function ce(t,e,r,c,l=.009){const d=b.createOscillator(),u=b.createGain();d.frequency.value=t,u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+l),u.gain.exponentialRampToValueAtTime(4e-5,e+c),d.connect(u),u.connect(pe),d.start(e),d.stop(e+c+.02)}function Lt(){if(!(!b||!oe))for(xe<b.currentTime-.2&&(xe=b.currentTime+.025);xe<b.currentTime+.8;){const t=(it>>3)%16,e=it%8,r=Zt[t][e],c=xe;if(r!=="."){const l=523.251*2**({C:0,D:2,E:4,F:5,G:7}[r]/12);ce(l,c,e===0?.112:.094,1.18),ce(l*2.001,c,.022,.68),ce(l*3.013,c,.008,.27),ce(l*.5,c,.049,1.52,.024)}if(e%2===0){const l=_t[t],d=[l[0]-12,l[2],l[1],l[2]][e/2];if(ce(261.626*2**(d/12),c,e===0?.071:.042,1.16,.018),e%4===2&&ce(261.626*2**(l[1]/12),c+.012,.023,.55,.01),t!==15)for(const u of[3390,4130,5380,6720])ce(u,c+.012,e%4?.0036:.0018,.116,.003),ce(u*1.035,c+.047,.0014,.092,.002)}it++,xe+=.258+(t===15?.038:0)+(e%2===0?.009:-.009)}}async function me(t=!1){var r,c;if(!o.music||document.hidden||oe&&(b==null?void 0:b.state)==="running")return;const e=st;try{const l=window.AudioContext||window.webkitAudioContext;if(!l)throw Error();if(b||(b=window.firstSound||new l,pe=b.createGain(),pe.gain.value=0,pe.connect(b.destination),b.onstatechange=le),b.state!=="running"){if(!t&&!((r=navigator.userActivation)!=null&&r.isActive)&&!((c=navigator.userActivation)!=null&&c.hasBeenActive)){le();return}await b.resume()}if(e!==st||!o.music||document.hidden||b.state!=="running"||oe)return;pe.gain.setTargetAtTime(.5,b.currentTime,.05),xe=b.currentTime+.05,oe=setInterval(Lt,300),Lt(),le()}catch{le(),t&&G("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u97F3\u4E50")}}function lt(){st++,oe&&clearInterval(oe),oe=null,b&&pe&&pe.gain.setTargetAtTime(0,b.currentTime,.04),le()}n("sound-btn").onclick=()=>{o.music=!o.music,Mt(),ie(),Ct(),o.music?me(!0):lt(),le()},document.addEventListener("click",t=>{var e,r;!((r=(e=t.target).closest)!=null&&r.call(e,'#sound-btn,[data-field="music"]'))&&o.music&&me(!0)},{capture:!0}),document.addEventListener("visibilitychange",()=>{a.last=0,Ue=0,document.hidden?lt():o.music&&me()}),n("credits-btn").onclick=()=>n("credits-dialog").showModal(),n("credits-close").onclick=()=>n("credits-dialog").close();try{n("license-text").textContent=JSON.parse(n("license-data").textContent)}catch{}be.addEventListener("change",()=>{ne.x=K?Math.PI:0,ne.v=0,tt(),a.resize(),Ge()}),N.addEventListener("change",()=>{N.matches&&(a.paused=!0,a.started&&a.seek(12),ne.x=K?Math.PI:0,ne.v=0)}),window.addEventListener("beforeunload",()=>{if(!V)try{localStorage.setItem(Be,JSON.stringify(o))}catch{}}),document.body.classList.toggle("gift-mode",V),V&&(n("gift-btn").hidden=!0,n("draft-btn").hidden=!0,n("export-style-btn").hidden=!0,document.querySelector(".menu-file").hidden=!0),ie(),kt(),at(),D("tree"),Ie(!1,!0),V&&Ze(!0),n("save-status").textContent=Se?"\u8BF7\u4E0B\u8F7D\u53EF\u7F16\u8F91\u526F\u672C":"\u5DF2\u4FDD\u5B58\u5728\u672C\u673A",Ne(0),requestAnimationFrame(ze),V||a.start(!0),le(),me(),window.revealEnvelope(),Object.defineProperty(window,"WinterLetter",{value:{getState:()=>structuredClone(o),exportHTML:At,getStats:()=>{var t;return{scene:ee,editorOpen:ae,open:K,viewing:te,giftFlow:Q==null?void 0:Q.getStats(),paused:a.paused,elapsed:a.elapsed,save:Ee.getStats(),music:{enabled:o.music,playing:!!oe&&(b==null?void 0:b.state)==="running",context:(b==null?void 0:b.state)||"unavailable"},viewport:zt.getStats(),photoCount:Oe.filter(Boolean).length,photoUpload:Ut.getStats(),storageProblem:Se,pointCount:a.points.length,treeRender:((t=a.getStats)==null?void 0:t.call(a))||{renderer:"Canvas2D"},cardRender:w==null?void 0:w.getStats()}},seek:(t,e)=>a.seek(t,e)},writable:!1})})();
