const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-C7kflbK7.js","./rolldown-runtime-BLXQ4ufn.js","./three.module-ijVzStsu.js","./three.core-DS1wKJnw.js","./layouts-CfA8ebaJ.js","./nav-Bh8XzgZs.js","./src-BBvHycMv.js"])))=>i.map(i=>d[i]);
import{a as e,c as t,d as i,i as n,l as r,n as a,o,r as s,s as c,u as l}from"./layouts-CfA8ebaJ.js";var u=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],d=[[`path`,{d:`M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z`}],[`path`,{d:`m3.3 7 8.7 5 8.7-5`}],[`path`,{d:`M12 22V12`}]],f=[[`rect`,{width:`12`,height:`12`,x:`2`,y:`10`,rx:`2`,ry:`2`}],[`path`,{d:`m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6`}],[`path`,{d:`M6 18h.01`}],[`path`,{d:`M10 14h.01`}],[`path`,{d:`M15 6h.01`}],[`path`,{d:`M18 9h.01`}]],p=[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],m=[[`circle`,{cx:`12`,cy:`12`,r:`3`}],[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`}]],h=[[`path`,{d:`m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`}]],g=[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M3 9h18`}],[`path`,{d:`M9 21V9`}]],_=[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`}]],v=[[`path`,{d:`M10 11v6`}],[`path`,{d:`M14 11v6`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`}],[`path`,{d:`M3 6h18`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`}]],y=[[`path`,{d:`M9 14 4 9l5-5`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11`}]],b=`// Continuous ribbon coordinates, in fabric heights. All oscillators run on loop time.
@group(0) @binding(4) var glyphs: texture_2d<f32>;

fn oscillator(t:f32)->f32{
 if($wave==1.){return 1.-4.*abs(fract(t/tau+.25)-.5);}
 if($wave==2.){return 2.*hash(vec2f(floor(fract(t/tau)*8.),$seed)) - 1.;}
 return sin(t);
}

fn ink(distance:f32,width:f32,edge:f32)->f32{
 let a=abs(distance);
 return .94*(1.-smoothstep(width-edge,width+edge,a))+$glow*.45*exp(-a/(width+edge)*.67);
}

fn geometry(id:i32,coord:vec2f,t:f32,offset:f32)->f32{
 let o=oscillator(t+offset);
 let bend=sin(coord.y*5.+t+offset)*.08;
 let a=coord+vec2f(bend,.09*cos(t+coord.x*4.))*$warp
       +vec2f($seed*.011+offset,.02*o*$drift);
 let n=$folds;
 let w=$lineWidth;
 let m=$morph;
 let aa=clamp(n*.0028*$scale,.006,.09);
 if(id==14){
  // Quarter-circle tracks. Neighbouring tiles always meet on edge midpoints.
  let z=a*n-vec2f(t/tau*4.,0.);
  let cell=floor(z);
  var f=fract(z)-.5;
  // Wrap the address at one full cycle of horizontal travel.
  let address=vec2f(cell.x-4.*floor(cell.x*.25),cell.y);
  if(hash(address+$seed)>.5){f.x=-f.x;}
  let d=min(length(f-.5),length(f+.5))-.5;
  let ribbon=ink(d,.034+w*.21,aa);
  let channel=ink(abs(d)-.22,.012+.023*$fine,aa);
  let chase=.5+.5*cos(atan2(f.y-.5,f.x-.5)*8.+t*3.);
  return ribbon*(.98-m*.7*chase)+channel*(.16+.74*$fine);
 }
 if(id==15){
  // Alternating square and round vanishing points with spiralling checker rings.
  let f=fract(a*vec2f(.63,.92)+.5)-.5;
  let r=max(.008,mix(length(f),max(abs(f.x),abs(f.y)),m));
  let depth=-log2(r)*n*.39;
  let z=depth-t/tau*4.;
  let angle=atan2(f.y,f.x);
  let spokes=angle*n/tau+t/tau+.22*o+.32*m*depth;
  let v=tanh((cos(tau*z)*sin(tau*spokes)+w-.46)*6.);
  return smoothstep(.018,.14,r)*(.44+.39*v+.37*ink(fract(z)-.5,.022,aa));
 }
 if(id==16){
  let radius=.21+.15*m*o;
  let f=vec2f(fract(a.x*.6+.5)/.6-.83333,a.y);
  let u=length(f-vec2f(radius,.21*sin(t)));
  let v=length(f+vec2f(radius,.16*cos(t)));
  let k=n*(2.+3.*$fine);
  let beats=.5+.5*cos((u-v)*k*2.5+t);
  return mix(ink(fract(u*k-t/tau)-.5,.04+w*.33,aa),
             ink(fract(v*k+t/tau)-.5,.04+w*.33,aa),beats)*(.52+.55*beats);
 }
 if(id==17){
  // A clocked grid of stamps with independent phase and rotation.
  let z=a*n;
  let cell=floor(z);
  let gate=hash(cell+$seed);
  let xy=fract(z)-.5;
  let f=rot(xy,tau*.25*floor(4.*gate)+m*o*.63);
  let h=fract(gate+floor(fract(t/tau)*4.)*.25);
  let scale=.28+.085*sin(t+gate*tau);
  let width=.025+.14*w;
  var d=length(f)-scale;
  if(h<.2){ d=min(abs(f.x),abs(f.y)); }
  else if(h<.4){ d=max(abs(f.x),abs(f.y))-scale; }
  else if(h<.6){ d=(f.x+abs(f.y)-.17)*.707; }
  else if(h<.8){ d=abs(fract((f.x+f.y)*3.)-.5)*.28; }
  let frame=1.-smoothstep(.39,.43,max(abs(xy.x),abs(xy.y)));
  return frame*ink(d,width,aa)*(.69+.35*cos(gate*tau+t))+.12*ink(length(xy)-.44,.007,aa);
 }
 if(id==18){
  // Oscilloscope with delayed phosphor traces.
  var light=0.;
  for(var i=0;i<9;i++){
   let k=f32(i)/8.;
   let b=a.x*4.+t*2.+k*m*2.;
   let curve=.23*sin(b+.8*cos(t))+.13*sin(b*n*.5-t)+.11*o*cos(b*1.5+t);
   let d=a.y-curve+(k-.5)*(.05+.36*m);
   light+=ink(d,.002+.018*w,.003)*(.94-.69*k);
  }
  return min(1.18,light)+.085*ink(fract(a.y*12.)-.5,.015,.026);
 }
 // Gate lengths, running playheads and per-channel gaps.
 let row=floor(a.y*n*2.);
 let salt=hash(vec2f(row,$seed));
 let x=a.x*(2.+salt*5.)+t/tau*select(-4.,4.,salt>.48);
 let gate=hash(vec2f(floor(x)-4.*floor(x*.25),row)+$seed);
 let bar=abs(fract(x)-.5);
 let y=abs(fract(a.y*n*2.)-.5);
 let on=1.-smoothstep(.21+w*.26,.23+w*.26,y);
 let ticks=step(.5,fract(x*12.));
 return on*(1.-smoothstep(.34,.39,bar))*(.17+gate*.9)*mix(1.,ticks,m*step(.46,salt));
}

fn brokenSignal(point:vec2f,tick:f32)->vec2f{
 let size=.008+.155*$block*$block;
 let y=floor(point.y/size);
 let addr=vec2f(y,tick+$seed);
 let tile=vec2f(floor(point.x/(size*5.)),y)+tick;
 let jump=step(1.-$glitch*.56,hash(addr))*(hash(addr+13.)-.5);
 let slip=step(1.-$glitch*.64,hash(tile))*(hash(tile+83.)-.5);
 return point+vec2f((jump*1.7+slip)*$tear,slip*size*2.);
}

fn textScreen(col:vec3f,cell:vec2f,local:vec2f,tick:f32)->vec3f{
 // ASCII atlas indices are relative to space.
 let density=array<u32,12>(0,14,26,13,29,11,10,40,3,5,45,32);
 let symbols=array<u32,8>(11,15,60,10,59,61,28,30);
 let light=clamp(dot(col,vec3f(.26,.59,.15)),0.,1.);
 let salt=hash(cell+$seed);
 let change=hash(cell+floor(tick*.5));
 let code=u32(change*16.);
 let index=u32(min(11.,floor(pow(light,.65)*12.)));
 var glyph=density[index];
 if($alphabet==1.){glyph=select(16u+code,33u+code-10u,code>=10u);}
 if($alphabet==2.){glyph=16u+code%2u;}
 if($alphabet==3.){
  let i=u32(cell.x+p.d[2].w)%u32(p.d[2].w);
  glyph=u32(p.letters[i/4u][i%4u]);
 }
 if($alphabet==4.){glyph=symbols[code%8u];}
 if(salt<$scramble){glyph=1u+u32(change*94.);}
 let base=vec2f(f32(glyph%16u),f32(glyph/16u));
 let uv=(base+local)/vec2f(16.,6.);
 var alpha=textureSampleLevel(glyphs,refSampler,uv,0.).a;
 if($weight>0.){
  let dx=vec2f(1.85*$weight/512.,0.);
  let dy=vec2f(0.,1.85*$weight/288.);
  alpha=max(alpha,max(textureSampleLevel(glyphs,refSampler,uv+dx,0.).a,
                      textureSampleLevel(glyphs,refSampler,uv-dx,0.).a));
  alpha=max(alpha,max(textureSampleLevel(glyphs,refSampler,uv+dy,0.).a,
                      textureSampleLevel(glyphs,refSampler,uv-dy,0.).a));
 }
 return mix(col,p.d[2].rgb*.55+col*(.055+$weight*.12+alpha*1.45),$ascii);
}
`,x=[`Silk`,`Mercury`,`Topography`,`Nebula`,`Interference`,`Cells`,`Matrix`,`Filaments`,`Rivulets`,`Silt`,`Plankton`,`Reeds`,`Caustics`,`Delta`,`Truchet`,`Tunnel`,`Moiré`,`Logic tiles`,`Scope`,`Sequencer`],S=e=>e>=8&&e<14,C=[`Luminance`,`Hex code`,`Binary`,`Custom text`,`Symbols`],ee=e=>e.replace(/[^ -~]/g,``).slice(0,48),te=[`Sine`,`Triangle`,`Sample & hold`],ne={Lagoon:[`#020414`,`#142476`,`#17efde`,`#fff5de`],Ember:[`#050108`,`#900831`,`#ff7036`,`#fff1bb`],Opal:[`#08041c`,`#6738d1`,`#ff97bc`,`#cbffee`],Silver:[`#000000`,`#212329`,`#aaaebc`,`#ffffff`],Moss:[`#020807`,`#06564c`,`#a6f251`,`#ffffdb`],Iris:[`#05011d`,`#3209ad`,`#779eff`,`#feffe2`],Coral:[`#070319`,`#045a84`,`#ff5746`,`#ffeda4`],Neon:[`#000000`,`#43003a`,`#fe1362`,`#ffdcfb`],Estuary:[`#01050f`,`#033758`,`#37dbc9`,`#fff1c6`],Clay:[`#090405`,`#6f2717`,`#f39e4f`,`#ffefc3`],Abyss:[`#010310`,`#08185d`,`#118fff`,`#acfff4`],Marsh:[`#020907`,`#124036`,`#99c983`,`#fff1ae`],Ice:[`#030812`,`#243a58`,`#92c2dc`,`#fffcf0`],Koi:[`#080414`,`#451437`,`#f35238`,`#ffdfa1`],Mineral:[`#090412`,`#391755`,`#c784e4`,`#ffe3dd`],Fjord:[`#020709`,`#09454e`,`#7fc3ad`,`#edf9e0`],Volt:[`#040707`,`#105246`,`#bcff28`,`#fbffce`],Laser:[`#050211`,`#3629de`,`#fd327e`,`#ffefc9`],Signal:[`#080808`,`#4d1417`,`#ff381b`,`#fff7e2`],Terminal:[`#03070b`,`#113f61`,`#12eaf8`,`#f6ffff`]},re={field:0,second:3,blend:.16,fusion:0,scale:1.1,stretch:1.55,rotation:0,warp:.58,folds:5,fine:.55,turbulence:.46,mirror:0,seed:32,contrast:1.12,exposure:0,saturation:1.05,glow:.32,bias:0,grain:.025,bands:0,invert:0,cycles:1,drift:1.2,roll:0,breathing:.08,twist:.1,pulse:0,travel:0,fluctuate:0,rhythm:2,hue:0,sourceMix:0,displace:0,sourceMode:0,repeat:39,shift:0,vertical:0,zoom:1,sourceAngle:0,negative:0,contour:0,dither:0,dispersion:0,inputWarp:0,current:0,origin:.5,surges:4,spacing:10,front:.42,energy:0,wake:.5,scatter:.5,attenuation:.3,lineWidth:.38,morph:.42,wave:0,steps:0,ascii:0,alphabet:0,rows:18,weight:.38,scramble:0,glitch:0,block:.25,ticks:48,tear:.26,scan:0},w=[`Level`,`Bass`,`Low mids`,`High mids`,`Treble`,`Hits`];function T(e,t,n){let r=e.tracks?.[t];if(!r?.length)return e.v[t];if(r.length===1)return r[0][1];let i=r.findIndex(([e])=>e>n),[a,o]=r[i<=0?r.length-1:i-1],[s,c]=r[i<0?0:i],l=(n-a+ +(i===0))/(s-a+ +(i<=0));return o+(c-o)*l*l*(3-2*l)}var ie={Synth:[[`Oscillator`,[`lineWidth`,`Line width`,0,1,.01],[`morph`,`Morph`,0,1,.01],[`steps`,`Time steps`,0,240,1]],[`ASCII`,[`ascii`,`Amount`,0,1,.01],[`rows`,`Rows`,4,40,1],[`weight`,`Stroke weight`,0,1,.01],[`scramble`,`Scramble`,0,1,.01]],[`Glitch`,[`glitch`,`Dropouts`,0,1,.01],[`block`,`Block size`,0,1,.01],[`tear`,`Tearing`,0,1,.01],[`ticks`,`Ticks / loop`,1,240,1],[`scan`,`Scanlines`,0,1,.01]]],Fields:[[`Geometry`,[`scale`,`Scale`,.15,6,.01],[`stretch`,`Stretch`,.25,6,.01],[`rotation`,`Rotation`,-180,180,1],[`mirror`,`Mirror folds`,0,12,1]],[`Texture`,[`warp`,`Warp`,0,2,.01],[`folds`,`Density`,1,24,1],[`fine`,`Fine detail`,0,1,.01],[`turbulence`,`Turbulence`,0,1,.01],[`seed`,`Seed`,0,999,1]]],Color:[[`Tone`,[`exposure`,`Exposure`,-3,3,.01],[`bias`,`Black point`,-.5,.5,.01],[`contrast`,`Contrast`,.1,3,.01],[`saturation`,`Saturation`,0,2,.01],[`invert`,`Invert`,0,1,.01]],[`Finish`,[`glow`,`Bloom`,0,1,.01],[`grain`,`Grain`,0,.3,.001],[`bands`,`Posterize`,0,24,1]]],Motion:[[`Along the ribbon`,[`current`,`Drift (m)`,-30,30,.1],[`scatter`,`Eddies`,0,1,.01]],[`Outward ripples`,[`origin`,`Origin`,0,1,.001],[`surges`,`Pulses`,0,16,1],[`spacing`,`Gap (m)`,2,36,.1],[`front`,`Width (m)`,.06,2,.01],[`energy`,`Energy`,0,2,.01],[`wake`,`Wake`,0,1,.01],[`attenuation`,`Falloff`,0,1,.01]],[`Loop`,[`cycles`,`Cycles`,-8,8,1],[`drift`,`Flow`,0,5,.01],[`travel`,`Travel`,-10,10,.01],[`roll`,`Spin`,-4,4,1]],[`Modulation`,[`rhythm`,`Beats per loop`,1,16,1],[`breathing`,`Scale`,0,1,.01],[`twist`,`Rotation`,0,1,.01],[`pulse`,`Brightness`,0,1,.01],[`fluctuate`,`Layer mix`,0,1,.01],[`hue`,`Hue shift`,-3,3,1]]],Input:[[`Influence`,[`sourceMix`,`Opacity`,0,1,.01],[`displace`,`Displacement`,0,2,.01],[`negative`,`Negative`,0,1,1]],[`Process`,[`inputWarp`,`Refraction`,0,1,.01],[`contour`,`Edges`,0,1,.01],[`dispersion`,`RGB split`,0,1,.01],[`dither`,`Halftone`,0,1,.01]],[`Placement`,[`repeat`,`Copies`,1,64,1],[`zoom`,`Zoom`,.15,6,.01],[`shift`,`Pan X`,-1,1,.01],[`vertical`,`Pan Y`,-1,1,.01],[`sourceAngle`,`Rotate`,-180,180,1]]]};function E(e,t,n,r=20){return{name:e,colors:[...ne[t]],v:{...re,...n},duration:r}}function D(e,t,n,r,i,a,o=20){return E(e,t,{field:n,second:r,seed:i,current:9,energy:1,scatter:.48,warp:.58,folds:7,stretch:1.4,scale:1,blend:.26,contrast:1,twist:0,breathing:0,grain:.016,drift:.75,...a},o)}var ae=[D(`Headwaters`,`Estuary`,8,10,12,{blend:.27,energy:1.18,spacing:11,front:.52,wake:.65,glow:.5}),D(`Sundrift`,`Clay`,9,8,67,{current:5,scatter:.68,folds:10,warp:.86,energy:.9,spacing:14,surges:3,front:.85,grain:.06,stretch:2.2},24),D(`Night Swim`,`Abyss`,10,12,223,{current:-12,scale:1.27,folds:11,blend:.19,energy:1.45,spacing:7,surges:7,front:.23,wake:.89,glow:.64},24),D(`Reed Bed`,`Marsh`,11,9,303,{current:7,folds:13,warp:.82,scatter:.26,blend:.18,energy:.95,spacing:13,front:.69,stretch:1.75},28),D(`Ice Melt`,`Ice`,12,8,389,{current:13,scale:1.12,warp:.56,folds:5,blend:.22,energy:1.14,surges:5,spacing:9,front:.31,wake:.94}),D(`Red Run`,`Koi`,13,10,58,{current:15,scale:1.22,folds:6,stretch:1.78,blend:.16,energy:1.28,surges:6,spacing:8,front:.37,attenuation:.65},16),D(`Spring Tide`,`Mineral`,8,11,120,{current:-6,folds:14,blend:.48,warp:1.1,energy:1.33,spacing:16,surges:3,front:.95,scatter:.85},30),D(`Salt Marsh`,`Fjord`,13,12,945,{current:5,scale:.82,folds:8,blend:.34,warp:1.04,scatter:.75,energy:1.05,surges:4,spacing:12,front:.48},24)];function O(e,t,n,r,i){return E(e,t,{field:n,second:r,scale:1,stretch:1,twist:0,breathing:0,warp:0,cycles:3,folds:5,contrast:1.05,grain:.012,glow:.15,...i},16)}var oe=[O(`Switchboard`,`Volt`,14,17,{warp:.58,blend:.32,fusion:3,glitch:.14,scan:.21,folds:4,cycles:2,morph:.31}),O(`Ghost Type`,`Terminal`,18,19,{blend:.49,fusion:1,ascii:1,rows:16,weight:.72,scramble:.19,glitch:.27,scan:.23,exposure:.57}),O(`Afterimage`,`Laser`,15,16,{folds:7,lineWidth:.26,morph:.65,blend:.28,fusion:3,glitch:.17,scan:.36,cycles:-4}),O(`Bit Garden`,`Signal`,17,19,{folds:5,blend:.23,steps:64,glitch:.22,wave:2,block:.55}),O(`Interlock`,`Silver`,16,14,{blend:.37,fusion:3,folds:4,lineWidth:.22,morph:.58,cycles:2,wave:1}),O(`Word Machine`,`Ember`,19,14,{alphabet:3,ascii:1,rows:9,weight:.56,exposure:.28,blend:.45,fusion:1,glitch:.25,cycles:5,scan:.23}),O(`Vector Bloom`,`Opal`,18,16,{folds:7,lineWidth:.23,blend:.18,glow:.72,morph:.8,cycles:2,scan:.42}),O(`Hex Tide`,`Moss`,8,17,{current:14,energy:1.26,alphabet:1,ascii:.85,rows:18,weight:.65,exposure:.24,blend:.32,fusion:1,glitch:.32,warp:.7,scramble:.29})],se=[...oe,...ae,E(`Tidal Silk`,`Lagoon`,{field:0,second:7,blend:.24,seed:12}),E(`Afterimage`,`Ember`,{field:7,second:4,blend:.29,scale:.7,stretch:1.05,warp:.39,rotation:32,folds:11,seed:78,glow:.55},16),E(`Liquid Alloy`,`Silver`,{field:1,second:0,scale:1.35,warp:.29,folds:3,seed:122,rotation:-26,contrast:1.45,glow:.16}),E(`Dust Bloom`,`Opal`,{field:3,second:5,blend:.15,seed:872,scale:1.85,stretch:.95,folds:8,contrast:1.33,grain:.078,twist:.26},30),E(`Isobars`,`Moss`,{field:2,second:7,blend:.12,warp:.21,seed:200,folds:12,rotation:36,contrast:1.38,fine:.77}),E(`Data Rain`,`Iris`,{field:6,second:2,blend:.19,scale:1.85,stretch:.78,seed:64,folds:14,warp:.04,twist:0,drift:2.3,breathing:0,contrast:1.46},12),E(`Petri`,`Coral`,{field:5,second:1,blend:.26,scale:1.6,stretch:1.12,warp:.09,seed:555,folds:5,fine:.88}),E(`Phase Shift`,`Neon`,{field:4,second:0,blend:.17,seed:2,folds:13,warp:.27,mirror:3,scale:1.7,stretch:1.3,roll:1,rotation:35,contrast:1.45},24)],k=new Map([[`blend`,[`Field mix`,0,1]]]);for(let[e,t]of Object.entries(ie))for(let[,...n]of t)for(let[t,r,i,a,o]of n)(o<1||t===`rotation`||t===`sourceAngle`||t===`folds`)&&k.set(t,[e===`Motion`?`Motion · `+r:e===`Input`?`Input · `+r:r,i,a]);function ce(e){let t=e;if(!t||!t.v||!Array.isArray(t.colors)||t.colors.length!==4||!t.colors.every(e=>/^#[a-f0-9]{6}$/i.test(e)))throw Error(`Invalid shader colors`);let n={...re};function r(e,r,a,o){let s=t.v[e];Number.isFinite(s)&&(n[e]=Math.max(r,Math.min(a,o===1?Math.round(s):s)));let c=t.tracks?.[e];if(o!==1&&Array.isArray(c)){let t=new Map;for(let[e,n]of c)Number.isFinite(e)&&e>=0&&e<1&&Number.isFinite(n)&&t.set(e,Math.min(a,Math.max(r,n)));t.size&&(i[e]=Array.from(t).sort((e,t)=>e[0]-t[0]))}}let i={};Object.values(ie).flat().forEach(e=>{for(let t of e.slice(1))r(t[0],t[2],t[3],t[4])}),r(`field`,0,x.length-1,1),r(`second`,0,x.length-1,1),r(`blend`,0,1,.01),r(`fusion`,0,3,1),r(`sourceMode`,0,3,1),r(`alphabet`,0,C.length-1,1),r(`wave`,0,te.length-1,1);let a=typeof t.image==`string`&&/^data:image\/(jpeg|png|webp);base64,/.test(t.image)?t.image:void 0;return{name:String(t.name||`Untitled`).slice(0,40),text:typeof t.text==`string`?ee(t.text):void 0,audio:function(e){let t=(e,t,n,r=0)=>Number.isFinite(e)?Math.min(n,Math.max(t,e)):r;return Array.isArray(e)?e.map(e=>({name:String(e.name).slice(0,160),id:String(e.id).slice(0,160),mute:!!e.mute,solo:!!e.solo,loop:e.loop!==!1,gain:t(e.gain,-60,6),offset:t(e.offset,-300,300),sensitivity:t(e.sensitivity,.1,10,1),routes:e.routes.filter(e=>k.has(e.key)).map(e=>({key:e.key,band:Math.round(t(e.band,0,w.length-1)),depth:t(e.depth,-100,100),gate:t(e.gate,0,95),release:t(e.release,0,1e3)}))})):[]}(t.audio),colors:t.colors,v:n,duration:Math.min(300,Math.max(1,Math.round(+t.duration||20))),image:a,tracks:i}}var A=48e3,j=480,le=e=>10**(e/20),M=[`Sub pulse`,`Glass keys`,`Air clicks`],N=new Map,P,ue,de=0,et=!1,tt=0,nt=[],rt=e=>Math.min(1,Math.max(0,e)),it=(e,t)=>!t.mute&&(t.solo||!e.some(e=>e.solo)),at=e=>e.audio?.some(e=>!N.has(e.id));function ot(){P||(P=new AudioContext({sampleRate:A}),ue=P.createGain(),ue.gain.value=.6,ue.connect(P.destination)),P.resume()}function st(){for(let{node:e}of nt)e.stop(),e.disconnect();nt=[],et=!1}function ct(e,t,n){let r=e.audio||[],i=P;for(let a of r){let o=N.get(a.id)?.buffer;if(!o)continue;let s=Math.max(n,a.offset);if(s>=e.duration||!a.loop&&s-a.offset>=o.duration)continue;let c=i.createBufferSource();c.buffer=o,c.loop=a.loop;let l=i.createGain();l.gain.value=it(r,a)?le(a.gain):0,c.connect(l).connect(ue),c.start(t+s,(s-a.offset)%o.duration,e.duration-s),c.onended=()=>{c.disconnect(),l.disconnect(),nt=nt.filter(e=>e.node!==c)},nt.push({node:c,layer:a,volume:l})}tt=t+e.duration}function lt(e,t,n){st(),P&&n&&e.audio?.some(e=>N.has(e.id))&&(de=P.currentTime-t%1*e.duration,et=!0,ct(e,de,t%1*e.duration),ct(e,tt,0))}function ut(e){for(let{volume:t,layer:n}of nt)t.gain.setTargetAtTime(it(e.audio,n)?le(n.gain):0,P.currentTime,.008)}function dt(e,t){let n=2*Math.PI*e/A,r=Math.cos(n),i=Math.sin(n)/Math.SQRT2,a=t?-1:1,o=(1-a*r)/2/(1+i),s=-2*r/(1+i),c=(1-i)/(1+i),l=0,u=0;return e=>{let t=e*o+l;return l=a*2*o*e-s*t+u,u=o*e-c*t,t}}function en(e){let t=dt(e,!1),n=dt(e,!1),r=dt(e,!0),i=dt(e,!0);return{low:e=>n(t(e)),high:e=>i(r(e))}}async function tn(e){let t=Math.ceil(e.length/j),n=w.map(()=>new Float32Array(t)),r=Math.min(e.numberOfChannels,2);for(let i=0;i<r;i++){let r=e.getChannelData(i),a=en(160),o=en(670),s=en(3800);for(let e=0;e<t;e++){let t=0,i=0,c=0,l=0,u=0;for(let n=e*j;n<Math.min((e+1)*j,r.length);n++){let e=r[n],d=a.low(e),f=a.high(e),p=o.low(f),m=o.high(f),h=s.low(m),g=s.high(m);t+=e*e,i+=d*d,c+=p*p,l+=h*h,u+=g*g}n[0][e]+=t,n[1][e]+=i,n[2][e]+=c,n[3][e]+=l,n[4][e]+=u,e%1200==1199&&await new Promise(e=>setTimeout(e,0))}}for(let e=0;e<5;e++){let i=0;for(let a=0;a<t;a++){let t=Math.sqrt(n[e][a]/(r*j));n[e][a]=t,e===0&&(n[5][a]=Math.max(0,t-i)*2.5,i+=.16*(t-i))}}return{buffer:e,env:n}}var nn=new WeakMap;function rn(e,t,n,r){let i=N.get(e.id),a=n-e.offset;if(!i||a<0||!e.loop&&a>=i.buffer.duration)return 0;a%=i.buffer.duration;let o=function(e,t){if(!t)return e;let n=nn.get(e);n||(n=new Map,nn.set(e,n));let r=n.get(t);if(r)return r;let i=new Float32Array(e.length),a=Math.exp(-10/t),o=0;for(let t=0;t<e.length;t++)o=Math.max(e[t],o*a),i[t]=o;return n.size>=12&&n.delete(n.keys().next().value),n.set(t,i),i}(i.env[t],r),s=a*A/j,c=Math.min(o.length-1,Math.floor(s)),l=s-c;return rt((o[c]+((o[c+1]??o[c])-o[c])*l)*e.sensitivity*[3,4,5,6,9,4][t])}function an(e,t,n){return rt((rn(e,t.band,n,t.release)-t.gate*.01)/(1-t.gate*.01))}function on(e,t,n){let r=new AudioBuffer({numberOfChannels:2,sampleRate:A,length:Math.round(n*A)}),i=e.audio||[];for(let e of i){let n=N.get(e.id)?.buffer;if(!n||!it(i,e))continue;let a=le(e.gain),o=Math.round((t-e.offset)*A);for(let t=0;t<2;t++){let i=n.getChannelData(t%n.numberOfChannels),s=r.getChannelData(t);for(let t=Math.max(0,-o);t<r.length&&!(!e.loop&&o+t>=n.length);t++)s[t]+=i[(o+t)%n.length]*a}}for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=Math.max(-1,Math.min(1,t[e]))}return r}function sn(e){let t=new AudioBuffer({sampleRate:A,length:A*4,numberOfChannels:1}),n=t.getChannelData(0),r=123;for(let t=0;t<n.length;t++){let i=t/A,a=i%.5,o=i%.125,s=[330,494,659,740,440,554,830,659][Math.floor(i*2)];r=r*16807%0x7fffffff,n[t]=e===0?.41*Math.sin(6.2831853*(50*a+2.5*(1-Math.exp(-35*a))))*Math.exp(-14*a):e===1?.16*(Math.sin(6.2831853*s*a)+.4*Math.sin(6.2831853*s*2.001*a))*Math.exp(-7*a)*Math.min(1,a*280):.14*(r/0x40000000-1)*Math.exp(-128*o)*(a>.24?1:.4)}return t}var cn=e=>`streams-stem-`+e;async function ln(e){for(let t=0;t<3;t++){let n=cn(t);e.audio?.some(e=>e.id===n)&&!N.has(n)&&N.set(n,await tn(sn(t)))}}function un(e,t,n,r){let i=S(r.v.field)||S(r.v.second),[a,o,s]=[[i?`energy`:`exposure`,1,i?31:22],[`warp`,2,i?6:25],[`glow`,4,68]][n%3];return{name:e,id:t,gain:-4,offset:0,loop:!0,mute:!1,solo:!1,sensitivity:1,routes:[{key:a,band:o,depth:s,release:160,gate:2}]}}var dn=e=>document.getElementById(e);function F(e,t,n=``,r=``){let i=document.createElement(e);return i.className=n,i.textContent=r,t.append(i),i}var er=Object.keys(re),tr=4*(7+Math.ceil(er.length/4)),nr=`// The viewer, the media-server master and the ribbon navigator share one spatial field.
struct Params { d: array<vec4f, PARAM_COUNT>, letters: array<vec4f,12> }
@group(0) @binding(0) var<uniform> p: Params;
@group(0) @binding(1) var refTex: texture_2d<f32>;
@group(0) @binding(2) var refSampler: sampler;
@group(0) @binding(3) var<storage,read> audioWave: array<f32>;
const tau = 6.28318530718;
@vertex fn vs(@builtin(vertex_index) id:u32)->@builtin(position) vec4f {
 let x=f32((id<<1u)&2u);let y=f32(id&2u);
 return vec4f(2.*x-1.,2.*y-1.,0.,1.);
}
fn rot(v:vec2f,a:f32)->vec2f {
 return vec2f(v.x*cos(a)-v.y*sin(a),v.x*sin(a)+v.y*cos(a));
}
fn hash(q:vec2f)->f32{
 var v=fract(vec3f(q.xyx)*vec3f(.1031,.11369,.13787));
 v+=dot(v,v.yzx+19.19);
 return fract((v.x+v.y)*v.z);
}
fn noise(q:vec2f)->f32{
 let a=floor(q);let b=fract(q);let s=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2f(1,0)),s.x),mix(hash(a+vec2f(0,1)),hash(a+vec2f(1)),s.x),s.y);
}
fn fb(q:vec2f)->f32{
 var a=q;var n=0.;var k=.545;
 for(var i=0;i<5;i++){ n+=noise(a)*k; a=vec2f(1.62*a.x-1.25*a.y,1.25*a.x+1.62*a.y)+4.71;k*=.48; }
 return n;
}
fn ridge(x:f32, sharp:f32)->f32{
 return exp(-abs(x)*sharp);
}
fn field(id:i32, a:vec2f, t:f32, f:f32, motion:vec2f)->f32{
 let d=$folds;
 let fine=$fine;
 let gl=$glow;
 let h=a.y+.24*sin(2.6*a.x+motion.y)+.18*cos(a.x*4.2-motion.x);
 let wave=h*d+f*6.+motion.x;
 let r=length(a);
 switch id {
 case 0:{
  // Fine threads nested inside a broad, softly illuminated fold.
  let b=sin(wave)+.32*sin(wave*2.+a.x+motion.y);
  let line=sin(wave*(4.+fine*9.)+f*5.);
  return .035+.92*ridge(b,4.7-gl*2.)+.26*ridge(b,1.4)+(.18+.22*fine)*ridge(line,3.)*ridge(b,1.8)+.08*f;
 }
 case 1:{
  let n=sin(3.*a.x+sin(4.*a.y+motion.y)+wave*.48)+.64*cos(wave+a.y+motion.x);
  let c=sin(n*(1.6+fine)+f*3.);
  return .04+.64*pow(.5+.5*c,3.)+.62*ridge(c-.34,16.-gl*9.)+.21*ridge(n,5.);
 }
 case 2:{
  let iso=fract((f*.94+a.y*.23)*d+motion.x*.26);
  let x=min(iso,1.-iso);
  return .03+.18*iso+.74*ridge(x,11.+fine*36.)+.31*ridge(x,.1+7.*(1.-gl));
 }
 case 3:{
  let gas=fb(a*2.8+f+motion*.41);
  let star=a*(24.+d*3.);
  let lum=hash(floor(star));
  let dist=length(fract(star)-.5);
  let light=pow(lum,14.)*ridge(dist,12.-gl*6.)*(3.+2.*sin(t+lum*80.));
  return .025+pow(gas,3.6)*4.3+.3*ridge(gas-.59,28.)+light+fine*.21*noise(a*270.);
 }
 case 4:{
  let u=length(a-vec2f(.5,.2)-motion*.28);
  let v=length(a+vec2f(.7,.2)+motion.yx*.25);
  let z=sin(u*d*3.)+cos(v*d*3.2+motion.x);
  return .02+.82*ridge(z,3.+fine*9.)+.26*ridge(z,1.-gl*.6);
 }
 case 5:{
  let w=a*(1.+d*.37);
  var m=8.;var m2=8.;
  for(var j=-1;j<=1;j++){for(var i=-1;i<=1;i++){
    let ix=vec2f(f32(i),f32(j));
    let phase=t+hash(floor(w)+ix)*tau;
    let delta=ix+.5+.4*vec2f(cos(phase),sin(phase*2.))-fract(w);
    let l=dot(delta,delta);
    m2=min(m2,max(l,m));m=min(m,l);
  }}
  let edge=sqrt(m2)-sqrt(m);
  return .03+(.95-.3*f)*ridge(edge,6.+fine*25.)+.55*ridge(sqrt(m)-.23,22.-gl*13.)+.17*f;
 }
 case 6:{
  let x=a.x*d;
  let rate=hash(vec2f(floor(x),1.));
  let w=vec2f(x,(a.y+motion.x*rate)*d*1.45);
  let value=hash(floor(w));
  let box=abs(fract(w)-.5);
  let gate=smoothstep(.38,.76,value+.13*sin(t+rate*tau));
  return .02+gate*(1.-smoothstep(.31,.48,box.x))*(1.-smoothstep(.05,.45,box.y))*(.64+.36*cos(w.y*16.*fine))+.19*gl*gate;
 }
 default:{
  var total=0.;
  for(var i=0;i<9;i++){
    let k=f32(i)*.125;
    let offsetY=.66*(k-.5)+.25*sin(a.x*2.+k*3.+motion.x)+.08*cos(d*a.x+k*5.-motion.y);
    let gap=1.32*(fract((h*.63-offsetY)/1.32+.5)-.5);
    total+=.69*ridge(gap,55.+fine*174.)+.115*ridge(gap,19.-gl*12.);
  }
  return total+.03;
 }
 }
}
// Distance is measured in the unwrapped ribbon, never in a packed row.
// x = wave front, y = vertical refraction, z = turbulence in the wake.
fn ripples(uv:vec2f, clock:f32)->vec3f{
 if($surges<.5){return vec3f(0.);}
 let rel=vec2f((uv.x-$origin)*68.98,uv.y-.5);
 let radius=length(rel);
 let irregularity=$scatter*smoothstep(0.,1.7,radius)*
   (.22*sin(rel.y*9.+rel.x*2.)+.065*sin(rel.y*17.-rel.x*4.)+
    .68*(noise(vec2f(rel.x*.52,rel.y*2.5)+$seed)-.5));
 let range=radius+irregularity;
 let when=fract(clock-range/($spacing*$surges));
 let age=fract(when*$surges+.25)-.25;
 let behind=age*$spacing;
 let width=min($front,$spacing*.26);
 let d=behind/width;
 let envelope=exp(-d*d*2.5)*smoothstep(-.25,-.14,age);
 let tail=max(d,0.);
 let ring=sin(8.*tail);
 let fade=1.-smoothstep(.44,.74,age);
 let train=exp(-tail*1.08)*smoothstep(0.,.32,d)*fade;
 let front=envelope+train*$wake*(.75+.7*ring);
 let a=when*p.d[6].w;
 let idx=u32(floor(a));
 let song=mix(audioWave[idx],audioWave[(idx+1u)%u32(p.d[6].w)],fract(a));
 let strength=exp(-$attenuation*range*.043);
 let light=strength*max(-.85,$energy*front+song);
 let ripple=($energy*(envelope+train*ring*$wake*2.)+song)*strength;
 return vec3f(light,.14*ripple*rel.y/max(.28,radius*.075),train*strength*$wake*$energy);
}
// Streamlines wander at different scales. Fine features travel in the local
// tangent direction while neighbouring channels separate and rejoin.
fn water(id:i32,xy:vec2f, n:f32, sediment:f32, clock:f32, wave:vec3f)->f32{
 let x=xy.x;
 let y=xy.y;
 let d=$folds;
 let detail=$fine;
 let soft=$glow;
 let band=exp(-y*y*6.);
 let threads=y*(5.+d)+.62*sin(y*12.+x*1.3+clock)+n*1.6;
 let fine=sin(threads*(3.+detail*4.)+sediment*2.);
 let line=abs(sin(threads));
 let halo=ridge(line,3.2-soft*1.9);
 let foam=pow(max(0.,sediment),4.);
 switch id {
 case 8:{
  let flow=.31+.52*n+.22*sediment;
  let core=.52*ridge(line,16.+detail*23.)+.31*halo;
  let wisps=(.19+.22*detail)*ridge(fine,3.5)*(.34+halo);
  return .015+(core+wisps+.14*n+.34*foam)*flow*(.37+.85*band)+.09*band;
 }
 case 9:{
  let billow=fb(vec2f(x*1.24,y*6.)+n*1.9+sediment*.4);
  let w=sin(threads*.72+billow*4.);
  let grains=hash(floor(vec2f(x*330.,y*210.)));
  return .025+band*(.12+.49*billow+.12*w)+.17*halo*billow
    +(.17+.42*detail)*pow(grains,7.)*smoothstep(.29,.83,billow);
 }
 case 10:{
  var sparks=0.;
  for(var j=0;j<3;j++){
   let f=f32(j);
   let grid=vec2f(x*5.+y*.64,y*16.)*(.6+f*.55)*(1.+d*.05)+f*31.;
   let cell=floor(grid);
   let r=hash(cell);
   let point=fract(grid)-.22-.56*vec2f(hash(cell+2.),hash(cell+11.));
   let dist=length(point*vec2f(1.,1.6));
   let twinkle=.7+.3*sin(clock*2.+r*tau);
   sparks+=smoothstep(.58-.36*detail,1.,r)*twinkle*
    (1.6*exp(-dist*dist*104.)+.36*exp(-dist*(9.-soft*5.)));
  }
  return .012+.11*band+.22*halo*band+.12*foam+sparks*(.46+band+wave.x);
 }
 case 11:{
  var blades=0.;
  for(var j=0;j<8;j++){
   let k=f32(j);
   let center=(k-3.5)*.092+.097*sin(1.5*x+k*2.07+clock)+.063*sin(x*3.2-k*.7);
   let edge=y-center;
   let taper=.5+.5*sin(x*2.+k*3.76+clock);
   blades+=(.26+.4*taper)*ridge(edge,(65.+detail*90.)/(.24+taper));
   blades+=.12*ridge(edge,19.-soft*6.)*taper;
  }
  return .016+blades*(.35+.8*n)+.13*halo+.18*foam;
 }
 case 12:{
  let a=sin(threads+.55*sin(x*3.-clock));
  let b=sin(threads*1.48-2.3*n+.64*cos(x*2.+y*6.+clock));
  let caustic=.18/(.23+min(abs(a),abs(b))*(3.+detail*3.));
  return .014+.16*sediment+caustic*(.38+.72*band)+.21*halo*soft;
 }
 default:{
  let split=.045+.16*(.5+.5*sin(x*1.8+clock+2.*n));
  let channel=abs(abs(y+.062*sin(x*4.+clock)+.035*fine)-split);
  let edge=ridge(channel,13.-soft*5.);
  let contour=ridge(sin((y+.04*n)*(12.+d)*4.+n*4.),5.);
  return .025+.42*edge+.35*ridge(channel,64.)+(.19+.21*detail)*contour*(edge+.28)+.16*band*n;
 }
 }
}
fn currents(q:vec2f,seed:vec2f,clock:f32,dt:f32,wave:vec3f)->vec2f{
 let x=(q.x-$current*$scale*dt)/$stretch;
 let sway=vec2f(sin(clock),cos(clock))*$drift;
 let bend=.18*sin(x*.93+seed.x+sway.x*.38)+.105*sin(x*2.16+seed.y+sway.y*.52);
 let y=q.y+bend*$warp+wave.y;
 let shear=x+sin(y*5.+x*.4)*$scatter*.24;
 let p0=vec2f(shear*.68,y*2.35)+seed;
 let s=fb(p0+sway*.34);
 let n=fb(p0*vec2f(1.45,1.86)+s*.68-sway*.23);
 let lateral=(s-.5)*(.29+.34*$scatter)+(n-.5)*(.04+.14*$turbulence);
 let h=y+lateral*$warp+wave.z*(n-.5)*.13;
 let fine=fb(vec2f(shear*2.05,h*18.)+seed+sway*.62);
 let bed=vec2f(shear+(s-.5)*.36,h+(fine-.5)*.045*$turbulence);
 return vec2f(water(i32($field),bed,n,fine,clock,wave),
              water(i32($second),bed*vec2f(1.24,1.06)+vec2f(3.,.043),s,fine,clock,wave));
}
fn colorize(v:f32)->vec3f{
 let q=clamp(v,0.,1.);
 let a=mix(p.d[2].rgb,p.d[3].rgb,smoothstep(0.,.4,q));
 let b=mix(a,p.d[4].rgb,smoothstep(.32,.76,q));
 return mix(b,p.d[5].rgb,smoothstep(.68,1.,q));
}
// SYNTH
@fragment fn fs(@builtin(position) pos:vec4f)->@location(0) vec4f{
 // d0 = output width, height, loop phase, display type. d1 = straight length, height, inset, pan.
 let size=p.d[0].xy;
 let frameUV=pos.xy/size;
 let mode=i32(p.d[0].w);
 let fmt=p.d[1];
 let ratio=fmt.x/fmt.y;
 var uv=frameUV;
 if(mode==0){
  let span=size.x/size.y/ratio;
  uv.x=mix(span*.5,1.-span*.5,fmt.w)+(frameUV.x-.5)*span;
 }else if(mode==1){
  let dim=p.d[6].xy;
  let at=frameUV*dim;
  let rowH=dim.y/6.;
  let idx=floor(at.y/rowH);
  let pixel=vec2f(at.x+dim.x*idx,at.y-rowH*idx-fmt.z);
  if(pixel.x>=fmt.x || pixel.y<0. || pixel.y>=fmt.y){ return vec4f(0.,0.,0.,1.); }
  uv=pixel/fmt.xy;
 }
 var clock=fract(p.d[0].z);
 if($steps>0.){clock=floor(clock*$steps)/$steps;}
 let phase=tau*clock;
 let t=phase*$cycles;
 let beat=sin(phase*$rhythm);
 let motion=vec2f(sin(t),cos(t))*$drift;
 let fabric=uv;
 let tick=floor(clock*$ticks);
 var point=uv*vec2f(ratio,1.);
 if($glitch>0.){point=brokenSignal(point,tick);}
 let grid=vec2f(1.5,1.)*$rows;
 let cell=floor(point*grid);
 let local=fract(point*grid);
 if($ascii>0.){point=mix(point,(cell+.5)/grid,smoothstep(0.,.65,$ascii));}
 if($ascii>0.||$glitch>0.){uv=point/vec2f(ratio,1.);}
 var q=(uv-.5)*vec2f(ratio,1.);
 var refP=rot((uv-.5)*vec2f($repeat,1.),$sourceAngle*tau/360.)/$zoom+.5+vec2f($shift,$vertical);
 if($inputWarp>0.){
  refP+=$inputWarp*.27*vec2f(noise(q*3.+motion),noise(q*3.+motion.yx+22.))-.135*$inputWarp;
 }
 var photo=textureSampleLevel(refTex,refSampler,refP,0.).rgb;
 if($dispersion>0.){
  let spread=vec2f(.035*$dispersion,0.);
  photo.r=textureSampleLevel(refTex,refSampler,refP+spread,0.).r;
  photo.b=textureSampleLevel(refTex,refSampler,refP-spread,0.).b;
 }
 if($contour>0.){
  let dx=textureSampleLevel(refTex,refSampler,refP+vec2f(.002,0),0.).rgb;
  let dy=textureSampleLevel(refTex,refSampler,refP+vec2f(0,.0035),0.).rgb;
  photo=mix(photo,vec3f(min(1.,(length(dx-photo)+length(dy-photo))*2.)), $contour);
 }
 if($dither>0.){
  let dots=length(fract(refP*vec2f(88.,50.))-.5);
  let intensity=dot(photo,vec3f(.2126,.7152,.0722));
  photo=mix(photo,vec3f(smoothstep(dots-.065,dots+.065,sqrt(intensity)*.62)),$dither);
 }
 let sampled=mix(photo,1.-photo,$negative);
 let luma=dot(sampled,vec3f(.2126,.7152,.0722));
 let enabled=p.d[6].z;
 let pulseWave=ripples(uv,clock);
 q+=enabled*$displace*vec2f(luma-.5,sampled.r-sampled.b);
 q.x+=$travel*sin(phase);
 let natural=($field>=8.&&$field<14.)||($second>=8.&&$second<14.);
 if(!natural){q.x/=$stretch;}
 q=rot(q,$rotation*tau/360.+$roll*phase+$twist*beat)*$scale*exp2(beat*$breathing);
 if($mirror>.5){
  let k=tau/$mirror;
  let a=abs(fract(atan2(q.y,q.x)/k+.5)-.5)*k;
  q=length(q)*vec2f(cos(a),sin(a));
 }
 let seed=vec2f($seed*.319,$seed*.171);
 var first=0.;var second=0.;
 if(natural){
  // Two phase-shifted trajectories let the water keep sliding in one
  // direction through the loop seam without a visible rewind.
  let dt=clock;
  let river=mix(currents(q,seed,t,dt,pulseWave),currents(q,seed,t,dt-1.,pulseWave),smoothstep(.0,1.,dt));
  first=river.x;second=river.y;
 }
 if($field<8.||$second<8.){
  let curl=vec2f(fb(seed+q*1.45+.28*motion),fb(seed+q*1.55+motion.yx*.32+6.3))-.5;
  let w=q+curl*$warp*2.25+vec2f(0.,pulseWave.y);
  let f=fb(seed+w*(1.+$turbulence*2.)+motion*.36);
  let a=w+($turbulence*(f-.5))*vec2f(.26,.56);
  if($field<8.){first=field(i32($field),a,t,f,motion);}
  if($second<8.){second=field(i32($second),rot(a,.42),t,1.-f,motion.yx);}
 }
 if($field>=14.){first=geometry(i32($field),q,t,0.);}
 if($second>=14.){second=geometry(i32($second),q,t,1.23);}
 var both=second;
 switch i32($fusion){
 case 1:{both=first+second;}
 case 2:{both=first*second*2.;}
 case 3:{both=abs(first-second);}
 default:{}
 }
 var v=mix(first,both,clamp($blend+$fluctuate*beat,0.,1.));
 if(natural){v*=1.16;}
 v+=pulseWave.x*(.065+.8*v+.095*exp(-abs(uv.y-.5)*6.));
 let mixIn=enabled*$sourceMix;
 if($sourceMode==1.){ v=mix(v,luma,mixIn); }
 if($sourceMode==2.){ v*=mix(1.,luma,mixIn); }
 v=(v-.42)*$contrast+.42+$bias;
 if($bands>=2.){ v=round(v*$bands)/$bands; }
 var col=colorize(mix(v,1.-v,$invert));
 if($sourceMode==0.){ col=mix(col,sampled,mixIn); }
 if($sourceMode==3.){ col+=sampled*mixIn; }
 let axis=vec3f(.5773503);
 let ang=phase*$hue;
 col=col*cos(ang)+cross(axis,col)*sin(ang)+axis*dot(axis,col)*(1.-cos(ang));
 col=mix(vec3f(dot(col,vec3f(.2126,.7152,.0722))),col,$saturation);
 col*=exp2($exposure+$pulse*beat);
 if($ascii>0.){col=textScreen(col,cell,local,tick);}
 if($scan>0.){col*=1.-$scan*(.5+.5*cos(fabric.y*tau*86.));}
 col+=(hash(floor(fabric*fmt.xy))-.5)*$grain;
 return vec4f(clamp(col,vec3f(0.),vec3f(1.)),1.);
}\r
`.replace(`PARAM_COUNT`,String(tr/4)).replace(`// SYNTH`,()=>b).replace(/\$(\w+)/g,(e,t)=>{let n=er.indexOf(t);if(n<0)throw Error(`Unknown control `+t);return`p.d[`+(7+Math.floor(n/4))+`].`+`xyzw`[n%4]});async function rr(e){let t=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!t)throw Error(`WebGPU is unavailable. Open this page in a hardware-accelerated browser over HTTPS or localhost.`);let n=await t.requestDevice();n.lost.then(()=>e(`Graphics device disconnected. Reload to resume.`)),n.onuncapturederror=t=>{console.error(t.error.message),e(`GPU error. Try refreshing the studio.`)};let r=navigator.gpu.getPreferredCanvasFormat(),i=n.createShaderModule({code:nr}),o=(await i.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(o.length)throw Error(o.map(e=>e.lineNum+` `+e.message).join(`
`));let s=await n.createRenderPipelineAsync({layout:`auto`,vertex:{module:i,entryPoint:`vs`},fragment:{module:i,entryPoint:`fs`,targets:[{format:r}]}}),c=new Float32Array(tr+48),l=n.createBuffer({size:c.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),u=n.createTexture({size:[1920,1080],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST}),d=n.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`mirror-repeat`,addressModeV:`mirror-repeat`}),f=``,p=n.createBuffer({size:12e4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),m=document.createElement(`canvas`);m.width=512,m.height=288;let h=m.getContext(`2d`);h.font=`bold 41px monospace`,h.textAlign=`center`;for(let e=0;e<95;e++)h.fillText(String.fromCharCode(e+32),e%16*32+16,Math.floor(e/16)*48+35,30);let g=n.createTexture({size:[m.width,m.height],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST});n.queue.copyExternalImageToTexture({source:m},{texture:g},[m.width,m.height]);let _=n.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:u.createView()},{binding:2,resource:d},{binding:3,resource:{buffer:p}},{binding:4,resource:g.createView()}]}),v=new WeakMap;return{draw:function(e,t,i,o,u=.5,d=`UHD`,m=!1){let h=v.get(e);h||((h=e.getContext(`webgpu`)).configure({device:n,format:r,alphaMode:`opaque`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),v.set(e,h));let g=a[d];c.set([e.width,e.height,i,[`detail`,`map`,`strip`].indexOf(o),...g.straight,g.slices[0][2],u]),t.colors.forEach((e,t)=>{let n=parseInt(e.slice(1),16);c.set([(n>>16)/255,(n>>8&255)/255,(n&255)/255,1],8+t*4)});let y=t.text?.trim()?t.text:`STREAMS`;c[11]=y.length;for(let e=0;e<y.length;e++)c[tr+e]=y.charCodeAt(e)-32;let b=function(e,t){let n=e.audio||[],r=n.filter(e=>it(n,e)&&N.has(e.id)).flatMap(e=>e.routes.filter(e=>e.key===`energy`).map(t=>({l:e,r:t}))),i=r.length?JSON.stringify([e.duration,r.map(({l:e,r:t})=>[e.id,e.offset,e.loop,e.sensitivity,t])]):`none`,a=r.length?e.duration*100:1;if(i===t)return{signature:i,count:a};let o=new Float32Array(a);for(let{l:e,r:t}of r)for(let n=0;n<a;n++)o[n]+=an(e,t,n/100)*t.depth*.02;return{samples:o,count:a,signature:i}}(t,f);b.samples&&(n.queue.writeBuffer(p,0,b.samples),f=b.signature),c.set([...g.frame,Number(m),b.count],24);let x=function(e,t){let n=e.audio||[],r={};for(let i of n)if(it(n,i))for(let n of i.routes){if(n.key===`energy`)continue;let[,a,o]=k.get(n.key);r[n.key]=(r[n.key]||0)+(o-a)*n.depth/100*an(i,n,t*e.duration)}return r}(t,i);er.forEach((e,n)=>{let r=T(t,e,i);if(x[e]){let[,t,n]=k.get(e);r=Math.max(t,Math.min(n,r+x[e]))}c[28+n]=r}),n.queue.writeBuffer(l,0,c);let S=n.createCommandEncoder(),C=S.beginRenderPass({colorAttachments:[{view:h.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}]});C.setPipeline(s),C.setBindGroup(0,_),C.draw(3),C.end(),n.queue.submit([S.finish()])},copy:e=>n.queue.copyExternalImageToTexture({source:e},{texture:u},[1920,1080])}}var I=e=>e[Math.floor(Math.random()*e.length)],L=(e,t)=>Math.round((e+Math.random()*(t-e))*100)/100,ir=`modulepreload`,ar={},or={},sr=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},cr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return sr(ar,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?or[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ir,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete or[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(or[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},R=e=>document.getElementById(e),z=e=>R(e),B=e=>R(e);function lr(e,t){let n=document.createElement(`a`);n.href=URL.createObjectURL(e),n.download=t,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),6e4)}function ur(e){return`STREAMS-`+e.name.replace(/[^a-zA-Z0-9_-]+/g,`-`)}async function dr(e,t,n){let r=R(`monitor`),i=[],a=new MediaRecorder(e,{videoBitsPerSecond:8e6}),o=new Promise((e,t)=>{a.ondataavailable=e=>{e.data.size&&i.push(e.data)},a.onerror=()=>t(Error(`Camera recording failed.`)),a.onstop=()=>e(new Blob(i,{type:a.mimeType}))});r.srcObject=e,r.hidden=!1;let s=0;try{await r.play(),a.start(500);let e=performance.now();return s=window.setInterval(()=>{let r=t-(performance.now()-e)/1e3;R(`report`).textContent=`Recording locally · `+Math.max(0,r).toFixed(1)+` s left`,(r<=0||n())&&a.state===`recording`&&a.stop()},35),await o}finally{clearInterval(s),r.srcObject=null,r.hidden=!0,a.state===`recording`&&a.stop()}}var ei={back:u,undo:y,save:_,down:p,open:h,detail:m,map:g,box:d,full:t,pause:c,reset:n,loop:e,dice:f,image:r,cam:l,x:s};document.querySelectorAll(`[data-icon]`).forEach(e=>e.replaceWith(i(ei[e.dataset.icon])));var ti=e=>R(e),ni=e=>R(e),ri=ni(`art`),ii=ni(`mini`),ai=ni(`venue`),V=document.createElement(`canvas`);V.width=1920,V.height=1080;var H=document.createElement(`video`);H.muted=H.playsInline=!0;var U=[],oi=`streams:studio:library:1`,si,W=structuredClone(se[0]),ci=se[0],li=`detail`,G=`Fields`,K=0,ui=.5,di=!0,ea=!1,ta=!1,na,ra=0,q=0,ia=-1,aa=!1,J=[],Y=()=>lt(W,K,di&&!ea&&!document.hidden),oa=function(e,t,n,r){let i=dn(`audioFiles`),a=dn(`layers`),o=0,s,c=!1,l=.6,u=[];function d(e,t,n,r=``){let i=F(`button`,e,r,t);return i.onclick=n,i}function f(e,n,r,i,a,o,s,c=``,l=!0){let u=F(`label`,e,`audioSlider`,n),d=F(`input`,u),f=F(`span`,u);d.type=`range`,d.min=String(i),d.max=String(a),d.step=String(o),d.value=String(r),d.setAttribute(`aria-label`,n);let p=!0;function m(){d.style.setProperty(`--pct`,100*(+d.value-i)/(a-i)+`%`),f.textContent=d.value+c}d.oninput=()=>{l&&p&&t(),p=!1,m(),s(+d.value)},d.onchange=()=>p=!0,m()}function p(e,n,r,i,a){let o=F(`select`,e);return o.setAttribute(`aria-label`,n),r.forEach(e=>o.add(new Option(e))),o.selectedIndex=i,o.onchange=()=>{t(),a(o.selectedIndex)},o}function m(){u=[],a.replaceChildren();let r=e(),i=r.audio||[];for(let e of[`addAudio`,`demoAudio`])dn(e).disabled=c;if(document.querySelector(`[data-tab=Audio]`).classList.toggle(`loaded`,i.length>0),dn(`audioHint`).textContent=c?`Analyzing audio…`:at(r)?`Relink missing audio before export. Your routes are preserved.`:i.length?`Monitor changes listening volume only. Mute and solo affect the mix and the shader. Depth is a percentage of the parameter range.`:`Select multiple audio files or try three demo stems. Route bass to Motion · Energy to send a ripple from the source. Audio stays in this browser.`,!i.length)return;f(a,`Monitor`,Math.round(l*100),0,100,1,e=>{l=e/100,ue&&(ue.gain.value=l)},`%`,!1),o=Math.max(0,Math.min(i.length-1,o)),i.forEach((e,n)=>{let i=F(`div`,a,`stem`);i.classList.toggle(`chosen`,n===o);let s=d(i,``,()=>{o=n,m()},`trackName`);s.title=e.name,F(`strong`,s,``,e.name);let c=N.get(e.id),l=F(`div`,F(`div`,s,`meter`));c||F(`small`,s,``,`Relink file`),u.push(t=>l.style.width=100*rn(e,0,t,100)+`%`);for(let n of[`mute`,`solo`]){let a=d(i,n===`mute`?`M`:`S`,()=>{t(),e[n]=!e[n],ut(r),m()});a.title=(n===`mute`?`Mute `:`Solo `)+e.name,a.setAttribute(`aria-label`,a.title),a.setAttribute(`aria-pressed`,String(e[n]))}});let s=i[o],g=N.get(s.id),_=F(`div`,a,`stemEdit`),v=F(`div`,_,`row`);F(`small`,v,``,g?g.buffer.duration.toFixed(2)+` s`:`Offline`),d(v,g?`Replace`:`Relink`,()=>h(s)),d(v,`Remove`,()=>{t(),i.splice(o,1),n(),m()});let y=F(`div`,_,`row`);d(y,`Loop`,()=>{t(),s.loop=!s.loop,n(),m()}).setAttribute(`aria-pressed`,String(s.loop));let b=F(`input`,F(`label`,y,``,`Offset (s)`));b.type=`number`,b.min=`-300`,b.max=`300`,b.step=`.01`,b.value=String(s.offset),b.title=`Positive delays playback. Negative skips into the file.`,b.onchange=()=>{t(),s.offset=Math.max(-300,Math.min(300,+b.value)),b.value=String(s.offset),n()},f(_,`Level`,s.gain,-60,6,1,e=>{s.gain=e,ut(r)},` dB`),f(_,`Sensitivity`,s.sensitivity,.1,10,.1,e=>s.sensitivity=e,`×`);let x=F(`div`,a,`row routesHead`);F(`span`,x,`cap`,`Routes`),d(x,`+ Route`,()=>{t(),s.routes.push({key:`blend`,band:0,depth:25,release:120,gate:0}),m()}),s.routes.forEach((e,n)=>{let r=F(`div`,a,`route`),o=F(`div`,r,`routePick`),c=Array.from(k.keys());p(o,`Audio band`,w,e.band,t=>e.band=t),F(`span`,o,``,`→`),p(o,`Shader parameter`,c.map(e=>k.get(e)[0]),c.indexOf(e.key),t=>e.key=c[t]),d(o,`×`,()=>{t(),s.routes.splice(n,1),m()}).setAttribute(`aria-label`,`Remove route`);let l=F(`div`,F(`div`,r,`meter`));u.push(t=>l.style.width=(it(i,s)?100*an(s,e,t):0)+`%`),f(r,`Depth`,e.depth,-100,100,1,t=>e.depth=t,`%`),f(r,`Gate`,e.gate,0,95,1,t=>e.gate=t,`%`),f(r,`Release`,e.release,0,1e3,10,t=>e.release=t,` ms`)})}function h(e){c||(ot(),s=e,i.multiple=!e,i.click())}return dn(`addAudio`).onclick=()=>h(),i.onchange=async()=>{let a=e(),l=Array.from(i.files||[]),u=s;if(i.value=``,!l.length)return;c=!0,m();let d=[];try{for(let e of l)try{let t=await P.decodeAudioData(await e.arrayBuffer()),n=crypto.randomUUID();N.set(n,await tn(t)),d.push(un(e.name,n,(a.audio?.length||0)+d.length,a))}catch{r(`Could not decode `+e.name+`. Try WAV or MP3.`)}if(e()!==a||!d.length)return;t();let i=a.audio??=[];u?(u.id=d[0].id,u.name=d[0].name):(o=i.length,i.push(...d)),n()}finally{c=!1,m()}},dn(`demoAudio`).onclick=async()=>{if(c)return;let i=e(),a=M.map((e,t)=>un(e,cn(t),t,i)).filter(e=>!i.audio?.some(t=>t.id===e.id));if(ot(),!a.length)r(`Demo stems are already in the mixer.`);else{c=!0,m();try{if(await ln({...i,audio:a}),e()!==i)return;t();let r=i.audio??=[];o=r.length,r.push(...a),n()}finally{c=!1,m()}}},{redraw:m,update:e=>u.forEach(t=>t(e)),loading:()=>c}}(()=>W,Z,Y,X);document.addEventListener(`visibilitychange`,Y);function X(e){R(`toast`).textContent=e,R(`toast`).hidden=!1,clearTimeout(ra),ra=window.setTimeout(()=>R(`toast`).hidden=!0,3500)}function sa(e){R(`status`).hidden=!1,R(`status`).textContent=e}function ca(){R(`name`).textContent=W.name+(aa?` *`:``),ti(`undo`).disabled=!J.length,z(`duration`).value=String(W.duration)}function Z(){J.push(structuredClone(W)),J.length>32&&J.shift(),oa.loading()||function(e){let t=new Set(e.flatMap(e=>e.audio?.map(e=>e.id)??[]));for(let e of N.keys())t.has(e)||N.delete(e)}([W,ci,...U,...J]),aa=!0,ca()}function la(e){e.style.setProperty(`--pct`,100*(+e.value-e.min)/(+e.max-e.min)+`%`)}function Q(e,t,n=``,r=``){let i=document.createElement(e);return i.className=n,i.textContent=r,t.append(i),i}function ua(e,t,n,r){let i=Q(`select`,Q(`label`,e,`choice`,n));i.id=`v-`+t,r.forEach((e,t)=>i.add(new Option(e,String(t)))),i.value=String(W.v[t]),i.onchange=()=>{Z(),W.v[t]=+i.value,t===`alphabet`&&(R(`customLabel`).hidden=W.v.alphabet!==3),(t===`field`||t===`second`)&&$()}}var da=[];function eo(){di&&R(`play`).click()}function to(){return Math.round(K%1*1e4)/1e4%1}function no(){let e=R(`keys`);e.replaceChildren();let t=new Map;for(let[e,n]of Object.entries(W.tracks||{}))for(let[r]of n)t.set(r,[...t.get(r)||[],e]);for(let[n,r]of t){let t=Q(`button`,e);t.title=(n*W.duration).toFixed(2)+` s · `+r.join(`, `),t.style.left=`calc(5px + (100% - 10px) * `+n+`)`,t.onclick=()=>{eo(),K=n}}}function ro(e,t,n,r,i,a){let o=Q(`div`,e,`slider`),s=Q(`label`,o,``,n),c=Q(`input`,o);c.type=`range`,c.min=``+r,c.max=``+i,c.step=``+a,c.value=``+W.v[t],c.id=`v-`+t,s.setAttribute(`for`,c.id);let l=Q(`input`,o);l.type=`number`,l.setAttribute(`aria-label`,n+` value`),l.min=c.min,l.max=c.max,l.step=c.step;let u=()=>{document.activeElement!==l&&(l.value=Number(c.value).toFixed(a===1?0:a===.001?3:2)),la(c)};u();function d(e,n=!1){let r=to(),i=(W.tracks?.[t]||[]).filter(([e])=>e!==r);n||i.push([r,e]),W.tracks??={},i.length?W.tracks[t]=i.sort((e,t)=>e[0]-t[0]):(delete W.tracks[t],W.v[t]=e),no()}if(a<1){let e=Q(`button`,o,`diamond`,`◇`);e.setAttribute(`aria-label`,n+` keyframe`),e.title=`Add or remove a keyframe. Adjust this control at another time to add more.`,e.onclick=()=>{eo(),Z();let e=W.tracks?.[t]?.some(([e])=>e===to());d(+c.value,e),e||X(`Key set. Scrub the timeline and adjust `+n+` to add another.`)},da.push(()=>{let n=W.tracks?.[t];e.classList.toggle(`keyed`,!!n),e.textContent=n?.some(([e])=>e===to())?`◆`:`◇`,n&&(c.value=String(T(W,t,K)),u())})}function f(){W.tracks?.[t]?(eo(),d(+c.value)):W.v[t]=+c.value,u()}let p=!0;c.oninput=()=>{p&&Z(),p=!1,f()},c.onchange=()=>p=!0,l.onchange=()=>{Z(),c.value=l.value,f(),l.value=c.value}}function $(){da.length=0,no();let e=G===`Input`,t=G===`Audio`;R(`audioPanel`).hidden=!t,R(`controls`).hidden=e||t,R(`inputPanel`).hidden=!e;let n=R(e?`inputControls`:`controls`);if(n.replaceChildren(),document.querySelectorAll(`[data-tab]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.tab===G))),oa.redraw(),!t){if(G===`Fields`){Q(`div`,n,`cap`,`Field mixer`),ua(n,`field`,`Field A`,x),ua(n,`second`,`Field B`,x),ua(n,`fusion`,`Blend`,[`Crossfade`,`Add`,`Multiply`,`Difference`]),ro(n,`blend`,`Mix`,0,1,.01);let e=W.v.field>=14||W.v.second>=14,t=Q(`button`,n,`flowLink`,e?`ASCII & glitch →`:`Flow & ripples →`);t.onclick=()=>document.querySelector(e?`[data-tab=Synth]`:`[data-tab=Motion]`).click()}if(G===`Color`){Q(`div`,n,`cap`,`Gradient`);let e=Q(`div`,n,`stops`);W.colors.forEach((t,n)=>{let r=Q(`input`,e);r.type=`color`,r.value=t,r.setAttribute(`aria-label`,`Color stop `+(n+1)),r.onclick=Z,r.oninput=()=>W.colors[n]=r.value});let t=Q(`div`,n,`ramps`);for(let[e,n]of Object.entries(ne)){let r=Q(`button`,t);r.title=e,r.setAttribute(`aria-label`,e),r.style.background=`linear-gradient(90deg,`+n.join(`,`)+`)`,r.onclick=()=>{Z(),W.colors=[...n],$()}}}e&&ua(n,`sourceMode`,`Blend`,[`Overlay`,`Palette`,`Mask`,`Add`]);for(let[e,...t]of ie[G]){if(Q(`div`,n,`cap`,e),e===`Oscillator`&&ua(n,`wave`,`Waveform`,te),e===`ASCII`){ua(n,`alphabet`,`Glyphs`,C);let e=Q(`label`,n,`choice`,`Text`);e.id=`customLabel`,e.hidden=W.v.alphabet!==3;let t=Q(`input`,e);t.maxLength=48,t.id=`letters`,t.value=W.text??``,t.placeholder=`STREAMS`,t.title=`Up to 48 printable ASCII characters`;let r=!1;t.oninput=()=>{r||Z(),r=!0,W.text=t.value=ee(t.value)},t.onblur=()=>{r=!1}}if(t.forEach(e=>ro(n,...e)),e===`Oscillator`&&Q(`p`,n,``,`Line width and morph shape the six synth fields. Set time steps to 0 for continuous motion.`),e===`ASCII`&&Q(`p`,n,``,`Raise Amount to turn the mix or a reference source into text.`),G===`Motion`&&e===`Outward ripples`){let e=Q(`p`,n);da.push(()=>{let t=T(W,`surges`,K),n=T(W,`spacing`,K),r=T(W,`origin`,K)*100;e.textContent=t?`Source `+r.toFixed(1)+`%  ·  `+(n*t/W.duration).toFixed(2)+` m/s  ·  every `+(W.duration/t).toFixed(2)+` s. Route audio to Energy for traveling hits.`:`Pulses off. Raise Pulses to send waves in both directions.`})}}G===`Motion`&&Q(`p`,n,``,`Drift sets horizontal travel per loop for river fields. Negative drift reverses the current. Click ◇ to set a keyframe, scrub the timeline and adjust the same slider. Click ◆ to remove that key.`)}}document.querySelectorAll(`[data-tab]`).forEach(e=>e.onclick=()=>{G=e.dataset.tab,R(`tabs`).parentElement.scrollTop=0,$()});function io(){na?.getTracks().forEach(e=>e.stop()),na=void 0,H.srcObject=null,ia=-1,R(`cam`).lastChild.textContent=`Webcam`,ti(`freeze`).disabled=!0}function ao(e){let t=e.width||H.videoWidth,n=e.height||H.videoHeight;if(!t||!n)return;let r=Math.max(1920/t,1080/n),i=V.getContext(`2d`);i.fillStyle=`#000`,i.fillRect(0,0,1920,1080),i.drawImage(e,(1920-t*r)/2,(1080-n*r)/2,t*r,n*r),ni(`source`).getContext(`2d`).drawImage(V,0,0,480,270),si.copy(V),ta=!0,ti(`clear`).disabled=!1}function oo(){q++,io(),ta=!1,delete W.image,ni(`source`).getContext(`2d`).clearRect(0,0,480,270),ti(`clear`).disabled=!0}function so(){na&&(H.readyState>=2&&ao(H),io(),ta&&(W.image=V.toDataURL(`image/jpeg`,.94)))}function co(){!W.v.sourceMix&&!W.v.displace&&(W.v.sourceMix=.58,W.v.displace=.34),$()}async function lo(e,t=!1){let n=++q,r=new uo;r.src=e;try{if(await r.decode(),n!==q)return;t&&(Z(),io()),ao(r),W.image=V.toDataURL(`image/jpeg`,.94),t&&co()}catch{X(`Could not read that reference image.`)}}var uo=window.Image;R(`image`).onclick=()=>z(`picture`).click(),z(`picture`).onchange=async()=>{let e=z(`picture`).files?.[0];if(!e)return;let t=URL.createObjectURL(e);await lo(t,!0),URL.revokeObjectURL(t),z(`picture`).value=``},R(`cam`).onclick=async()=>{if(na){so();return}let e=++q;try{let t=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1920},height:{ideal:1080}},audio:!1});if(e!==q){t.getTracks().forEach(e=>e.stop());return}if(Z(),na=t,delete W.image,H.srcObject=t,await H.play(),e!==q)return;R(`cam`).lastChild.textContent=`Stop`,ti(`freeze`).disabled=!1,ao(H),co()}catch{e===q&&(io(),X(`Camera unavailable. Check permission or use an image.`))}},R(`clear`).onclick=()=>{Z(),oo()},R(`freeze`).onclick=so,window.addEventListener(`pagehide`,()=>{st(),so(),q++});function es(e){if(oo(),W=structuredClone(e),Y(),W.audio?.length){ot();let e=W;ln(W).then(()=>{W===e&&(oa.redraw(),Y())})}W.image&&lo(W.image),ca(),$()}function ts(e){Z(),ci=e,aa=!1,K=0,es(se.includes(e)&&W.audio?.length?{...e,audio:W.audio,duration:W.duration}:e),document.querySelectorAll(`.look`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.id===[...U,...se].indexOf(ci).toString())))}var ns=new WeakSet;R(`undo`).onclick=()=>{let e=J.pop();e&&(aa=!0,ns.has(e)?(W.v=e.v,W.colors=e.colors,ca(),$()):es(e))},R(`reset`).onclick=()=>ts(ci),R(`dice`).onclick=()=>{Z(),ns.add(J[J.length-1]),function(e,t){let n=e.v,r=t===`patch`,i=t===`variation`,a={};if((r||t===`colors`)&&(e.colors=[...I(Object.values(ne).filter(t=>t.join()!==e.colors.join()))]),r){let e=x.map((e,t)=>t).slice(14),t=I(e.filter(e=>e!==n.field));Object.assign(a,{field:t,second:I(e.filter(e=>e!==t)),fusion:I([0,0,1,3]),scale:L(.74,1.46),stretch:I([1,1,1.5,.8]),rotation:I([0,0,0,45,-45,90]),mirror:0,contrast:L(.91,1.23),bias:0,invert:0,bands:I([0,0,4,8]),saturation:1,exposure:0,glow:L(.08,.55),grain:L(0,.035),energy:0,travel:0,hue:0,roll:0,pulse:0})}if(r||i){let e=r||n.field>=14||n.second>=14;Object.assign(a,{seed:Math.floor(Math.random()*1e3),blend:L(.14,.57),warp:L(0,e?.68:1.25),folds:I([3,4,5,6,7,8,10]),fine:L(.2,.94),morph:L(.12,.9),lineWidth:L(.14,.72)}),!r&&(S(n.field)||S(n.second))&&(a.scatter=L(.1,.9))}(r||t===`motion`)&&Object.assign(a,{cycles:I([-5,-3,-2,1,2,3,4,6]),rhythm:I([1,2,3,4,8]),wave:I(te.map((e,t)=>t)),twist:I([0,0,.04,.1]),breathing:L(0,.1),fluctuate:L(0,.17),steps:I([0,0,0,0,64,96,128])}),(r||t===`fx`)&&Object.assign(a,{ascii:I([0,0,0,.69,.9,1,1]),rows:I([10,12,14,18,21,24]),weight:L(.18,.76),alphabet:I(C.map((e,t)=>t)),scramble:L(0,.31),glitch:L(.07,.52),tear:L(.11,.67),ticks:I([24,32,48,64,96]),block:L(.04,.68),scan:L(.03,.49)}),Object.assign(n,a)}(W,B(`scope`).value),$()};function rs(){let e=structuredClone(W);return ta&&(e.image=V.toDataURL(`image/jpeg`,.94)),e.name=z(`saveName`).value.trim()||W.name,e}function is(){let e=R(`library`);e.replaceChildren();let t=document.createElement(`canvas`);t.width=218,t.height=126,[...U,...se].forEach((n,r)=>{r===0&&U.length&&Q(`div`,e,`cap`,`Saved`),r===U.length&&Q(`div`,e,`cap`,`Video synth`),r===U.length+oe.length&&Q(`div`,e,`cap`,`Currents`),r===U.length+oe.length+ae.length&&Q(`div`,e,`cap`,`Original studies`);let a=Q(`div`,e,`item`),o=Q(`button`,a,`look`);o.dataset.id=``+r,o.setAttribute(`aria-pressed`,String(ci===n)),si.draw(t,n,.12,`detail`);let s=Q(`img`,o);s.alt=``,s.src=t.toDataURL();let c=Q(`div`,o);if(Q(`strong`,c,``,n.name),Q(`small`,c,``,x[n.v.field]+` + `+x[n.v.second]),o.onclick=()=>ts(n),r<U.length){let e=Q(`button`,a,`delete`);e.title=`Delete saved shader`,e.append(i(v)),e.onclick=()=>{confirm(`Delete “`+n.name+`” from this browser?`)&&(U.splice(r,1),localStorage.setItem(oi,JSON.stringify(U)),is())}}})}var as=R(`saveDialog`);R(`save`).onclick=()=>{z(`saveName`).value=W.name,as.showModal(),z(`saveName`).select()},R(`localSave`).onclick=()=>{let e=rs();try{localStorage.setItem(oi,JSON.stringify([e,...U]))}catch{as.querySelector(`p`).textContent=`Storage full. Download a JSON file to keep this shader.`;return}U.unshift(e),ci=e,W.name=e.name,aa=!1,ca(),is(),as.close(),X(`Saved to this browser.`)},R(`download`).onclick=()=>{let e=rs();lr(new Blob([JSON.stringify(e)],{type:`application/json`}),ur(e)+`.json`),as.close()},R(`open`).onclick=()=>z(`json`).click(),z(`json`).onchange=async()=>{let e=z(`json`).files?.[0];if(e){try{ts(ce(JSON.parse(await e.text()))),X(`Shader opened. Save to keep it in this browser.`)}catch{X(`Choose a valid STREAMS shader JSON file.`)}z(`json`).value=``}},document.querySelectorAll(`[data-close]`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close());var os,ss=!1;async function cs(){if(!(os||ss)){ss=!0,R(`status`).textContent=`Loading installation…`,R(`status`).hidden=!1;try{let[{install:e,params:t,setMapping:n},{navigate:r},{CanvasTexture:i,LinearFilter:a}]=await Promise.all([cr(()=>import(`./scene-C7kflbK7.js`).then(e=>e.r),__vite__mapDeps([0,1,2,3,4]),import.meta.url),cr(()=>import(`./nav-Bh8XzgZs.js`).then(e=>e.t),__vite__mapDeps([5,1,3]),import.meta.url),cr(()=>import(`./three.module-ijVzStsu.js`).then(e=>e.n),__vite__mapDeps([2,1,3]),import.meta.url)]),o=await e(ai),s=r(ai,o.camera,o.floorPoint,()=>{}),c=()=>{let e=B(`angle`).value;e===`Orbit`||e===`Top`?s.setMode(e.toLowerCase()):s.setMode(`walk`,e)};B(`angle`).onchange=c,c();let l=new i(ri);l.flipY=!1,l.generateMipmaps=!1,l.minFilter=a,t.media.value=l,t.art.value=3,n(`UHD`,16/9),R(`projection`).onclick=()=>{t.mode.value=t.mode.value===3?0:3,R(`projection`).setAttribute(`aria-pressed`,String(t.mode.value===3))};let u=0,d=0;os=e=>{(u!==ai.clientWidth||d!==ai.clientHeight)&&(u=ai.clientWidth,d=ai.clientHeight,o.resize()),l.needsUpdate=!0,s.tick(e),o.render(s.mode===`top`)},R(`status`).hidden=!0}catch(e){sa(`Installation preview unavailable. `+e.message)}finally{ss=!1}}}function ls(e){li=e,document.querySelectorAll(`[data-mode]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.mode===li))),ri.hidden=e===`venue`,ai.hidden=e!==`venue`,R(`angles`).hidden=e!==`venue`,R(`status`).hidden=!0,R(`modeInfo`).textContent=e===`venue`?`Drag to look · WASD to walk`:e===`map`?`UHD  /  3840 × 2160  /  6 rows`:`Detail  /  1.78 m × 1 m`,e===`venue`&&cs()}document.querySelectorAll(`[data-mode]`).forEach(e=>e.onclick=()=>ls(e.dataset.mode)),R(`full`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await R(`stage`).requestFullscreen()}catch{X(`Fullscreen unavailable.`)}},R(`play`).onclick=()=>{(di=!di)&&W.audio?.length&&ot(),Y(),R(`play`).replaceChildren(i(di?c:o))},R(`restart`).onclick=()=>{K=0,Y()},z(`seek`).oninput=()=>{eo(),K=+z(`seek`).value,la(z(`seek`))},z(`duration`).onchange=()=>{let e=Math.max(1,Math.min(300,Math.round(+z(`duration`).value||20)));Z(),W.duration=e,Y(),ca(),no()},z(`pan`).oninput=()=>{ui=+z(`pan`).value,li!==`detail`&&ls(`detail`)},window.addEventListener(`keydown`,e=>{document.querySelector(`dialog[open]`)||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||(e.code===`Space`&&!e.repeat&&(e.preventDefault(),R(`play`).click()),e.code===`KeyZ`&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),ti(`undo`).click()))});var us=performance.now(),ds=0,ec=0,tc=0;function nc(e){let t=Math.min((e-us)/1e3,.1);if(us=e,requestAnimationFrame(nc),ea||document.hidden||(di&&(K=function(e){if(!et||!P)return;let t=P.currentTime;return t>tt?lt(e,(t-de)/e.duration%1,!0):tt-t<.5&&ct(e,tt,0),(t-de)/e.duration%1}(W)??(K+t/W.duration)%1),na&&H.readyState>=2&&H.currentTime!==ia&&(ia=H.currentTime,ao(H)),li===`venue`&&!os))return;let n=li===`venue`?1920:Math.min(2560,Math.max(640,Math.round(ri.clientWidth*devicePixelRatio/32)*32));if(ri.width!==n&&(ri.width=n,ri.height=n*9/16),si.draw(ri,W,K,li===`detail`?`detail`:`map`,ui,`UHD`,ta),li===`venue`&&os(t),e-ds>75){G===`Audio`&&oa.update(K*W.duration),da.forEach(e=>e()),si.draw(ii,W,K,`strip`,ui,`UHD`,ta),ds=e;let t=16/9*a.UHD.straight[1]/a.UHD.straight[0];R(`marker`).style.left=100*(1-t)*ui+`%`,R(`marker`).style.width=100*t+`%`,R(`position`).textContent=((68.98-16/9)*ui).toFixed(1)+` m  /  68.98 m`,R(`time`).textContent=(K*W.duration).toFixed(2)+` s`,z(`seek`).value=``+K,la(z(`seek`))}ec++,e-tc>900&&(R(`gpu`).textContent=`WebGPU  ·  `+Math.round(ec*1e3/(e-tc))+` fps`,ec=0,tc=e)}(async function(){si=await rr(sa);try{U.push(...JSON.parse(localStorage.getItem(oi)||`[]`).map(ce))}catch{X(`Could not open saved shaders.`)}ii.width=2048,ii.height=52,oo(),is(),ca(),$(),ls(`detail`),us=tc=performance.now(),function(e,t,n){let r=R(`exportDialog`),i=document.querySelector(`progress`),o=R(`report`),s=R(`render`),c=R(`cancel`),l=()=>B(`resolution`).value,u=()=>B(`codec`).value===`png`,d=()=>!u()&&!!t().webcam&&B(`take`).value===`record`,f=!1,p=!1;function m(){let{straight:e,slices:n,frame:r}=a[l()],i=t().look.duration,c=+B(`fps`).value;B(`fps`).disabled=B(`bitrate`).disabled=u(),R(`spec`).textContent=`6 rows → `+e.join(` × `)+` px  ·  `+n[0][2]+` px top padding. `+(u()?`Current frame.`:i+` s · `+c*i+` frames · ~`+Math.ceil(i*+B(`bitrate`).value/8)+` MB.`),R(`takeLabel`).hidden=!t().webcam||u(),R(`soundtrackLabel`).hidden=!t().look.audio?.length||u(),R(`exportNote`).textContent=d()?`Records `+i+` seconds of webcam motion locally, then renders. No microphone. The camera take may show a cut at the loop point.`:(u()?`Exports the current frame at `+r.join(` × `)+`.`:`Renders one complete loop from frame zero. Keep this tab open.`)+(t().source?` Uses the current reference frame.`:``),s.textContent=d()?`Record and render`:u()?`Save PNG`:`Render video`,o.textContent=t().audioLoading?`Audio is still loading. Reopen Export once it finishes.`:at(t().look)?`Relink missing layers in Audio before exporting.`:``,s.disabled=!!o.textContent}R(`export`).onclick=()=>{B(`take`).value=`freeze`,B(`soundtrack`).value=`silent`,m(),r.showModal()},r.querySelectorAll(`select`).forEach(e=>e.onchange=m),c.onclick=()=>{f=!0,o.textContent=`Cancelling…`},r.oncancel=e=>{p&&(e.preventDefault(),c.click())},s.onclick=async()=>{let{look:s,phase:m,source:h}=t(),g=l(),_=B(`codec`).value,v=+B(`fps`).value,y=B(`bitrate`).value*1e6,[b,x]=a[g].frame,S=v*s.duration,C=document.createElement(`canvas`);C.width=b,C.height=x;let ee=_===`avc`?`mp4`:_===`vp9`?`webm`:`png`,te=ur(s)+`-`+g+`-`+b+`x`+x+(u()?``:`-`+v+`fps`)+`.`+ee;function ne(e){p=e,n(e),r.querySelectorAll(`select,button:not(#cancel)`).forEach(t=>t.disabled=e),c.hidden=i.hidden=!e,e||(B(`fps`).disabled=B(`bitrate`).disabled=u())}f=!1,ne(!0),i.value=0,o.textContent=`Preparing `+b+` × `+x+`…`;let re,w,T;try{if(_===`png`){e.draw(C,s,m,`map`,0,g,h);let t=await new Promise(e=>C.toBlob(e));if(!t)throw Error(`PNG capture failed.`);f||lr(t,te)}else{let n=window.showSaveFilePicker,r=s.duration*y/8>35e7;if(r&&!n)throw Error(`Choose a shorter loop or lower bitrate for a download under 350 MB in this browser.`);let a=r&&n?await n.call(window,{suggestedName:te}):null,{Output:l,BufferTarget:u,StreamTarget:p,CanvasSource:m,WebMOutputFormat:ee,Mp4OutputFormat:ne,canEncodeVideo:ie,Input:E,BlobSource:D,ALL_FORMATS:ae,CanvasSink:O,AudioBufferSource:oe,canEncodeAudio:se}=await cr(async()=>{let{Output:e,BufferTarget:t,StreamTarget:n,CanvasSource:r,WebMOutputFormat:i,Mp4OutputFormat:a,canEncodeVideo:o,Input:s,BlobSource:c,ALL_FORMATS:l,CanvasSink:u,AudioBufferSource:d,canEncodeAudio:f}=await import(`./src-BBvHycMv.js`);return{Output:e,BufferTarget:t,StreamTarget:n,CanvasSource:r,WebMOutputFormat:i,Mp4OutputFormat:a,canEncodeVideo:o,Input:s,BlobSource:c,ALL_FORMATS:l,CanvasSink:u,AudioBufferSource:d,canEncodeAudio:f}},__vite__mapDeps([6,1]),import.meta.url);if(!window.VideoEncoder||!await ie(_,{width:b,height:x,bitrate:y}))throw Error(`Encoder unavailable at this size. Try `+(_===`avc`?`VP9`:`H.264`)+`, UHD or PNG.`);let k=s.audio?.length&&B(`soundtrack`).value===`mix`,ce=_===`avc`?`aac`:`opus`,A;if(k&&!await se(ce,{sampleRate:48e3,numberOfChannels:2,bitrate:192e3}))throw Error(`Audio encoding unavailable. Try `+(_===`avc`?`WebM`:`MP4`)+` or export reactive visuals only.`);if(d()&&!f){let e=await dr(t().webcam,s.duration,()=>f);if(f)throw new DOMException(`Cancelled`,`AbortError`);T=new E({source:new D(e),formats:ae});let n=await T.getPrimaryVideoTrack();if(!n)throw Error(`No camera frames captured.`);let r=await n.getFirstTimestamp();A=new O(n,{width:1920,height:1080,fit:`cover`,poolSize:3}).canvasesAtTimestamps(Array.from({length:S},(e,t)=>r+t/v))}let j=new u;a&&(w=await a.createWritable());let le=w?new p(new WritableStream({write:e=>w.write({type:`write`,position:e.position,data:e.data})}),{chunked:!0}):j,M=new l({format:_===`avc`?new ne({fastStart:!w&&`in-memory`}):new ee,target:le}),N=new m(C,{codec:_,bitrate:y,keyFrameInterval:1});M.addVideoTrack(N,{frameRate:v});let P=k?new oe({codec:ce,bitrate:192e3}):null;P&&M.addAudioTrack(P),re=async()=>{M.state===`started`&&await M.cancel()},await M.start();let ue=performance.now();for(let t=0;t<S;t++){if(f)throw new DOMException(`Cancelled`,`AbortError`);if(A){let t=await A.next();t.value&&e.copy(t.value.canvas)}e.draw(C,s,t/S,`map`,0,g,h);let n=N.add(t/v,1/v);if(await Promise.all([n,P?.add(on(s,t/v,1/v))]),t%4==0||t+1===S){let e=(t+1)/S;i.value=e,o.textContent=t+1+` / `+S+` frames · `+Math.round(e*100)+`%`+(t>10?` · ~`+Math.ceil((performance.now()-ue)*(1-e)/e/1e3)+` s left`:``),await new Promise(e=>setTimeout(e,0))}}if(f)throw new DOMException(`Cancelled`,`AbortError`);c.hidden=!0,await M.finalize(),w?await w.close():lr(new Blob([j.buffer],{type:_===`avc`?`video/mp4`:`video/webm`}),te)}o.textContent=f?`Cancelled.`:`Rendered `+te}catch(e){await re?.().catch(()=>{}),await w?.abort().catch(()=>{}),o.textContent=f||e.name===`AbortError`?`Cancelled.`:e.message+``}finally{T?.dispose(),ne(!1),C.width=1}}}(si,()=>({look:W,phase:K,source:ta,webcam:na,audioLoading:oa.loading()}),e=>{ea=e,Y(),us=performance.now(),ia=-1}),requestAnimationFrame(nc)})().catch(e=>sa(e.message));