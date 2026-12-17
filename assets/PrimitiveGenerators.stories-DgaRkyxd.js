import{j as m}from"./jsx-runtime-Cf8x2fCZ.js";import{r as u}from"./index-LpBWhHPZ.js";import{c as h}from"./clamp-co6UzHBn.js";import{l as H}from"./camera-local-mercator-fit-qjitUh-B.js";import{R as Ge}from"./StripChartPanel-Cy-zVMYb.js";import"./index-D6oWVtFo.js";import"./geospatial-camera-basis-CJ2UtfVd.js";import"./angles-DgXHd8gn.js";import"./index-B7MBQoG8.js";import{e as Ue,f as je,h as Be,i as se,G as re,T as De,j as Fe,C as F,M as q,k as D,P as qe}from"./custom-shaders-BnFTXR3U.js";import{c as ke}from"./widgets-DmD2QfOz.js";import{C as oe,P as ze}from"./Scene-BXK1B3Jg.js";import"./index-yBjzXJbu.js";import"./iframe-C_Rk3RKn.js";import"./three.module-D1OMmcgL.js";import"./negative-pi-to-pi-B-FiLZ9M.js";import"./ControlButtonStyler-CgkvwSHV.js";import"./index-C57Dxr7t.js";import"./index-B6ujFmsw.js";import"./button-GxFy0iV0.js";import"./constants-C6-_E4xW.js";import"./pi-Cladesmr.js";import"./shortest-angle-delta-D4hTjNt2.js";import"./CesiumWidget-DIQEJM3L.js";import"./meshopt_encoder.module-AqN-kYJ6.js";import"./meshopt_decoder.module-lvoQhPuS.js";typeof window<"u"&&!window.CESIUM_BASE_URL&&(window.CESIUM_BASE_URL=new URL("__cesium__/",document.baseURI).toString());const Ie="100vh",ae=.1,L=360,Ve=Math.PI*2,He=5,We=-Math.PI/2+.1,Y=F.fromDegrees(7.19993,51.27225,185),Ye=D.fromCssColorString("#0b1220"),Ke=D.fromCssColorString("#1a1a1a"),ve=D.fromCssColorString("rgb(96, 165, 250)"),Xe=D.fromCssColorString("rgb(34, 197, 94)"),we=D.fromCssColorString("rgb(251, 146, 60)"),ie=30,ce=240,N=160,Ze=.1,Je=.9,Te=1,me=.1,k=e=>e*Math.PI/180,E=(e,n)=>typeof e=="number"&&Number.isFinite(e)?e:n,M=(e,n=ae)=>Math.max(E(e,n),ae),V=(e,n=8)=>Math.max(8,Math.floor(E(e,n))),le=(e,n=1)=>Math.max(1,Math.floor(E(e,n))),Qe=(e,n=1)=>Math.max(.2,E(e,n)),z=(e,n)=>D.fromAlpha(e,h(n,0,1),new D),en=(e,n)=>h(e/M(n),0,1-.001),ge=(e,n)=>new qe({geometryInstances:e,appearance:new ze({translucent:n,closed:!1}),allowPicking:!1,asynchronous:!0,releaseGeometryInstances:!0,show:!0}),nn=()=>typeof window>"u"?1:Math.max(1,window.devicePixelRatio||1),Le=e=>{e.useBrowserRecommendedResolution=!1,e.resolutionScale=nn()},K=(e,n,i,r=0)=>q.multiplyByPoint(De.eastNorthUpToFixedFrame(e),new F(n,i,r),new F),A=(e,n=1,i=0)=>{const r=De.eastNorthUpToFixedFrame(e),c=Fe(F.ZERO,n,i,1e-6);return q.multiply(r,c,new q)},Ae=e=>{const n=ke(e,{baseLayer:!1,skyBox:!1,skyAtmosphere:!1,requestRenderMode:!0,useBrowserRecommendedResolution:!1});return Le(n),n.scene.backgroundColor=Ye,n.scene.screenSpaceCameraController.enableCollisionDetection=!1,n.scene.globe&&(n.scene.globe.baseColor=Ke,n.scene.globe.showGroundAtmosphere=!1,n.scene.globe.enableLighting=!1),n},Me=e=>{const n=()=>{e.isDestroyed()||(Le(e),e.scene.requestRender())};return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)},B=(e,n)=>{if(!(!n||e.isDestroyed()))try{e.scene.primitives.remove(n)}catch{}},W=(e,n)=>{if(!e.isDestroyed()){for(const i of n.current)B(e,i);n.current=[]}},Pe=e=>{const n=K(Y,0,0,He);e.camera.setView({destination:n,orientation:{heading:0,pitch:We,roll:0}}),e.camera.lookAtTransform(q.IDENTITY)},f=(e,n=2)=>Number.isFinite(e)?e.toFixed(n):"0",tn={position:"absolute",top:0,left:0,right:0,zIndex:1800,pointerEvents:"none"},be=({label:e,values:n})=>m.jsx("div",{style:tn,children:m.jsx(Ge,{label:e,values:n,tone:"dark"})}),X=({createPrimitive:e,statusLabel:n,statusValues:i})=>{const r=u.useRef(null),c=u.useRef(null),a=u.useRef(null);return u.useEffect(()=>{if(!r.current)return;const s=Ae(r.current),t=Me(s);return Pe(s),s.scene.requestRender(),c.current=s,()=>{t();const o=c.current;if(o){B(o,a.current),a.current=null;try{o.isDestroyed()||o.destroy()}catch{}c.current=null}}},[]),u.useEffect(()=>{const s=c.current;if(!s||s.isDestroyed())return;B(s,a.current);const t=K(Y,0,0,0),o=e(t);return s.scene.primitives.add(o),a.current=o,s.scene.requestRender(),()=>{B(s,a.current),a.current=null,s.isDestroyed()||s.scene.requestRender()}},[e]),m.jsxs("div",{style:{position:"relative",width:"100%",height:Ie},children:[m.jsx("div",{ref:r,style:{position:"absolute",inset:0}}),m.jsx(be,{label:n,values:i})]})},sn=({radius:e,segments:n})=>{const i=M(e,2.5),r=V(n,24),c=ve,a=u.useCallback(s=>Ue("story-disc",{radius:i,segments:r,color:c,modelMatrix:A(s)}),[c,i,r]);return m.jsx(X,{createPrimitive:a,statusLabel:"createDisc",statusValues:[`radius ${f(i,2)}`,`segments ${r}`]})},rn=({radius:e,innerRadius:n,segments:i})=>{const r=M(e,3),c=Math.max(0,r-.001),a=h(E(n,r*.5),0,c),s=V(i,48),t=z(Xe,Te),o=u.useCallback(p=>je("story-ring",{radius:r,innerRadius:a,segments:s,color:t,modelMatrix:A(p)}),[t,a,r,s]);return m.jsx(X,{createPrimitive:o,statusLabel:"createRing",statusValues:[`radius ${f(r,2)}`,`inner ${f(a,2)}`,`segments ${s}`]})},on=({radius:e,innerRadius:n,rotationDeg:i,angleDeg:r,segments:c})=>{const a=M(e,3),s=Math.max(0,a-.001),t=h(E(n,a*.4),0,s),o=V(c,48),p=E(i,20),d=h(E(r,220),0,L),y=z(we,Te),T=u.useCallback(I=>Be("story-ring-segment",{radius:a,innerRadius:t,angleRad:k(d),rotationRad:k(p),segments:o,color:y,modelMatrix:A(I)}),[y,t,p,a,o,d]);return m.jsx(X,{createPrimitive:T,statusLabel:"createRingSegment",statusValues:[`radius ${f(a,2)}`,`inner ${f(t,2)}`,`rotation ${f(p,1)}°`,`angle ${f(d,1)}°`,`segments ${o}`]})},an=({contentMode:e,gridEdgeLength:n,gridDepth:i,spacing:r,radius:c,segments:a})=>{const s=e==="unit-disc"?"unit-disc":"unique-primitives",t=le(n,10),o=le(i,10),p=Qe(r,3.5),d=M(c,1.3),y=V(a,16),T=u.useRef(null),I=u.useRef(null),P=u.useRef([]);u.useEffect(()=>{if(!T.current)return;const g=Ae(T.current),b=Me(g);return Pe(g),g.scene.requestRender(),I.current=g,()=>{b();const v=I.current;if(v){W(v,P);try{v.isDestroyed()||v.destroy()}catch{}I.current=null}}},[]),u.useEffect(()=>{const g=I.current;if(!g||g.isDestroyed())return;W(g,P);const b=(t-1)/2,v=(o-1)/2,Z=z(ve,me),J=z(we,me),Q=Math.max(0,d-.001),ee=h(d*Ze,0,Q),Ne=h(d*Je,ee,Q),ne=Array.from({length:t*t*o},(C,w)=>{const R=t*t,l=Math.floor(w/R),_=w%R,S=Math.floor(_/t),x=_%t;return{layer:l,row:S,col:x,rowRatio:t<=1?0:S/(t-1),colRatio:t<=1?0:x/(t-1),layerRatio:o<=1?0:l/(o-1),center:K(Y,(x-b)*p,(S-b)*p,(l-v)*p)}}),te=s==="unit-disc"?(()=>{const C=se({innerRadiusRatio:0,angleRad:Ve,segments:y}),w=ne.map(R=>new re({id:`stress-disc-${R.layer}-${R.row}-${R.col}`,geometry:C,modelMatrix:A(R.center,d),attributes:{color:oe.fromColor(Z)}}));return[ge(w,Z.alpha<1)]})():(()=>{const C=new Map,w=(l,_)=>{const S=`${l.toFixed(6)}|${_.toFixed(6)}|${y}`,x=C.get(S);if(x)return x;const O=se({innerRadiusRatio:l,angleRad:_,segments:y});return C.set(S,O),O},R=ne.map(l=>{const _=H(ie-N*.5,ie+N*.5,l.colRatio),S=h(H(ce-N*.5,ce+N*.5,l.rowRatio),0,L),x=H(ee,Ne,l.layerRatio),O=en(x,d),$e=k(S);return new re({id:`stress-sector-${l.layer}-${l.row}-${l.col}`,geometry:w(O,$e),modelMatrix:A(l.center,d,k(_)),attributes:{color:oe.fromColor(J)}})});return[ge(R,J.alpha<1)]})();for(const C of te)g.scene.primitives.add(C);return P.current=te,g.scene.requestRender(),()=>{W(g,P),g.isDestroyed()||g.scene.requestRender()}},[s,o,t,d,y,p]);const Oe=t*t*o;return m.jsxs("div",{style:{position:"relative",width:"100%",height:Ie},children:[m.jsx("div",{ref:T,style:{position:"absolute",inset:0}}),m.jsx(be,{label:"stress test",values:[`mode ${s}`,`grid ${t}x${t}x${o}`,`total ${Oe}`,`spacing ${f(p,2)}`,`radius ${f(d,2)}`,`segments ${y}`]})]})},On={title:"UI/Gizmos/Primitives",id:"mapping-components-cesium",parameters:{layout:"fullscreen"}},$={name:"Disc",render:e=>m.jsx(sn,{...e}),args:{radius:2.5,segments:24},argTypes:{radius:{control:{type:"range",min:.1,max:20,step:.1}},segments:{control:{type:"range",min:8,max:256,step:1}}}},G={name:"Ring",render:e=>m.jsx(rn,{...e}),args:{radius:3,innerRadius:1.4,segments:48},argTypes:{radius:{control:{type:"range",min:.1,max:20,step:.1}},innerRadius:{control:{type:"range",min:0,max:20,step:.1}},segments:{control:{type:"range",min:8,max:256,step:1}}}},U={name:"Ring Segment",render:e=>m.jsx(on,{...e}),args:{radius:3,innerRadius:1.2,rotationDeg:20,angleDeg:220,segments:48},argTypes:{radius:{control:{type:"range",min:.1,max:20,step:.1}},innerRadius:{control:{type:"range",min:0,max:20,step:.1}},rotationDeg:{control:{type:"range",min:-L,max:L,step:1}},angleDeg:{control:{type:"range",min:0,max:L,step:1}},segments:{control:{type:"range",min:8,max:256,step:1}}}},j={name:"Stress Test",render:e=>m.jsx(an,{...e}),args:{contentMode:"unique-primitives",gridEdgeLength:10,gridDepth:10,spacing:3.5,radius:1.3,segments:16},argTypes:{contentMode:{control:{type:"radio"},options:["unit-disc","unique-primitives"]},gridEdgeLength:{control:{type:"range",min:1,max:160,step:1}},gridDepth:{control:{type:"range",min:1,max:160,step:1}},spacing:{control:{type:"range",min:.2,max:30,step:.1}},radius:{control:{type:"range",min:.1,max:12,step:.1}},segments:{control:{type:"range",min:8,max:128,step:1}}}};var ue,de,pe;$.parameters={...$.parameters,docs:{...(ue=$.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: "Disc",
  render: args => <DiscPreview {...args} />,
  args: {
    radius: 2.5,
    segments: 24
  },
  argTypes: {
    radius: {
      control: {
        type: "range",
        min: 0.1,
        max: 20,
        step: 0.1
      }
    },
    segments: {
      control: {
        type: "range",
        min: 8,
        max: 256,
        step: 1
      }
    }
  }
}`,...(pe=(de=$.parameters)==null?void 0:de.docs)==null?void 0:pe.source}}};var Re,fe,ye;G.parameters={...G.parameters,docs:{...(Re=G.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  name: "Ring",
  render: args => <RingPreview {...args} />,
  args: {
    radius: 3,
    innerRadius: 1.4,
    segments: 48
  },
  argTypes: {
    radius: {
      control: {
        type: "range",
        min: 0.1,
        max: 20,
        step: 0.1
      }
    },
    innerRadius: {
      control: {
        type: "range",
        min: 0,
        max: 20,
        step: 0.1
      }
    },
    segments: {
      control: {
        type: "range",
        min: 8,
        max: 256,
        step: 1
      }
    }
  }
}`,...(ye=(fe=G.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};var Se,xe,he;U.parameters={...U.parameters,docs:{...(Se=U.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  name: "Ring Segment",
  render: args => <RingSegmentPreview {...args} />,
  args: {
    radius: 3,
    innerRadius: 1.2,
    rotationDeg: 20,
    angleDeg: 220,
    segments: 48
  },
  argTypes: {
    radius: {
      control: {
        type: "range",
        min: 0.1,
        max: 20,
        step: 0.1
      }
    },
    innerRadius: {
      control: {
        type: "range",
        min: 0,
        max: 20,
        step: 0.1
      }
    },
    rotationDeg: {
      control: {
        type: "range",
        min: -FULL_CIRCLE_DEG,
        max: FULL_CIRCLE_DEG,
        step: 1
      }
    },
    angleDeg: {
      control: {
        type: "range",
        min: 0,
        max: FULL_CIRCLE_DEG,
        step: 1
      }
    },
    segments: {
      control: {
        type: "range",
        min: 8,
        max: 256,
        step: 1
      }
    }
  }
}`,...(he=(xe=U.parameters)==null?void 0:xe.docs)==null?void 0:he.source}}};var Ee,Ce,_e;j.parameters={...j.parameters,docs:{...(Ee=j.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  name: "Stress Test",
  render: args => <StressPreview {...args} />,
  args: {
    contentMode: "unique-primitives",
    gridEdgeLength: 10,
    gridDepth: 10,
    spacing: 3.5,
    radius: 1.3,
    segments: 16
  },
  argTypes: {
    contentMode: {
      control: {
        type: "radio"
      },
      options: ["unit-disc", "unique-primitives"]
    },
    gridEdgeLength: {
      control: {
        type: "range",
        min: 1,
        max: 160,
        step: 1
      }
    },
    gridDepth: {
      control: {
        type: "range",
        min: 1,
        max: 160,
        step: 1
      }
    },
    spacing: {
      control: {
        type: "range",
        min: 0.2,
        max: 30,
        step: 0.1
      }
    },
    radius: {
      control: {
        type: "range",
        min: 0.1,
        max: 12,
        step: 0.1
      }
    },
    segments: {
      control: {
        type: "range",
        min: 8,
        max: 128,
        step: 1
      }
    }
  }
}`,...(_e=(Ce=j.parameters)==null?void 0:Ce.docs)==null?void 0:_e.source}}};const Nn=["Disc","Ring","RingSegment","StressTest"];export{$ as Disc,G as Ring,U as RingSegment,j as StressTest,Nn as __namedExportsOrder,On as default};
