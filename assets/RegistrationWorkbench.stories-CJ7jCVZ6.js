import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{r as b}from"./index-LpBWhHPZ.js";import"./point-cloud-assets-DAmKEPjL.js";import{P as De}from"./pointcloud-preset-features-BXPiRRBI.js";import{P as Te,S as Ue,a as Ve}from"./StandalonePointCloudViewer-Bduggr6D.js";import{F as oe,X as $e,a2 as ze,a1 as He,a3 as ke,a4 as Ne}from"./index-C0hQrCHR.js";import{F as Se,a as pe,P as ce}from"./PointColorizer-CZ-aB5TD.js";import{V as g,k as ue,Q as ie,dx as ve,u as ge}from"./three.module-D1OMmcgL.js";import{R as We}from"./colorRamps-BUTCPEZK.js";import"./index-yBjzXJbu.js";import"./plugins-DXnt62ch-DBbNt7MZ.js";import"./DRACOLoader-DQYdgcqX.js";import"./plugins-RoDI5SD7-BEj5l5NJ.js";import"./OrbitControls-0ZGNGcXN.js";import"./LineSegments2-C0cnjSTD.js";import"./LineGeometry-BSvD-NCZ.js";import"./wms-srVTubBZ.js";import"./tileset3d-yWdsn8ol.js";import"./camera-local-mercator-fit-C53fSC3J.js";import"./angles-DgXHd8gn.js";import"./pi-Cladesmr.js";import"./iframe-CZvVogIh.js";import"./negative-pi-to-pi-B-FiLZ9M.js";import"./gcg2016-transformers-De8A7vZj.js";import"./gltf1-upgrade-plugin-vn57MPrR.js";import"./maplibre-gl-CnCMTEcL.js";import"./georadar-road-centerlines-_ZSzB661.js";import"./index-C57Dxr7t.js";import"./index-B6ujFmsw.js";import"./___vite-browser-external_commonjs-proxy-000WUWcs.js";import"./index-OxW6UGM6.js";import"./context-hM2gwWmM.js";import"./KeyCode-DrtsssvK.js";import"./index-Bvp-rDP_.js";import"./index-CYQQcvpf.js";import"./button-CUxodw4i.js";import"./index-_kIjMZ35.js";import"./BaseInput-Di4aYd9s.js";import"./TextArea-CdrFU3Kd.js";import"./CheckOutlined-mXGP77CL.js";import"./useCSSVarCls-8GhA8FWR.js";import"./index-C5CMCCYe.js";import"./index-BY42QmMx.js";import"./index-7kfiabbs.js";import"./index-BJXcEKl8.js";import"./index-2bElkuKB.js";const Be=15,Je=.005,Ye=4,Qe=1e-4,se=n=>new g(n.x,n.y,n.z),Ce={allowTranslation:{x:!0,y:!0,z:!0},allowRotation:{x:!0,y:!0,z:!0}};function Xe(n){if(n.length===0)return[];const i=n.reduce((w,p)=>w.add(se(p)),new g).multiplyScalar(1/n.length),d=n.reduce((w,p)=>w+se(p).distanceToSquared(i),0)/n.length*.0625;if(d<=Number.EPSILON)return n.map(()=>1);const c=-1/(2*d),o=n.map(w=>{const p=se(w);let P=0;for(const q of n)P+=Math.exp(c*p.distanceToSquared(se(q)));return 1/P}),y=o.reduce((w,p)=>w+p,0)/o.length;return o.map(w=>w/y)}const Ge=n=>{const i=n.map(c=>[...c]),l=[[1,0,0],[0,1,0],[0,0,1]],d=[[0,1],[0,2],[1,2]];for(let c=0;c<32;c++){let o=0,y=1,w=0;for(const[x,N]of d)Math.abs(i[x][N])>w&&(w=Math.abs(i[x][N]),o=x,y=N);if(w<1e-14)break;const p=.5*Math.atan2(2*i[o][y],i[y][y]-i[o][o]),P=Math.cos(p),q=Math.sin(p);for(let x=0;x<3;x++){const N=i[x][o],F=i[x][y];i[x][o]=P*N-q*F,i[x][y]=q*N+P*F}for(let x=0;x<3;x++){const N=i[o][x],F=i[y][x];i[o][x]=P*N-q*F,i[y][x]=q*N+P*F}for(let x=0;x<3;x++){const N=l[x][o],F=l[x][y];l[x][o]=P*N-q*F,l[x][y]=q*N+P*F}}return{values:[i[0][0],i[1][1],i[2][2]],vectors:[new g(l[0][0],l[1][0],l[2][0]),new g(l[0][1],l[1][1],l[2][1]),new g(l[0][2],l[1][2],l[2][2])]}},Ke=(n,i)=>{const l=i.length,d=n.map((c,o)=>[...c,i[o]]);for(let c=0;c<l;c++){let o=c;for(let y=c+1;y<l;y++)Math.abs(d[y][c])>Math.abs(d[o][c])&&(o=y);if(Math.abs(d[o][c])<1e-12)return null;[d[c],d[o]]=[d[o],d[c]];for(let y=0;y<l;y++){if(y===c)continue;const w=d[y][c]/d[c][c];for(let p=c;p<=l;p++)d[y][p]-=w*d[c][p]}}return d.map((c,o)=>c[l]/d[o][o])},Me=(n,i)=>{const l=2*Math.acos(ue.clamp(Math.abs(n.w),-1,1));return l<=i||l===0?n:new ie().slerp(n,i/l)};function Ze(n,i={}){if(n.length<3)throw new Error("At least three point pairs are required");const l=n.map(e=>se(e.source)),d=n.map(e=>se(e.target)),c=(i.weighting??"density")==="density"?Xe(l):l.map(()=>1),o=c.reduce((e,r)=>e+r,0),y=l.reduce((e,r,s)=>e.addScaledVector(r,c[s]),new g).multiplyScalar(1/o),w=d.reduce((e,r,s)=>e.addScaledVector(r,c[s]),new g).multiplyScalar(1/o),p={...Ce.allowRotation,...i.allowRotation},P=p.x||p.y||p.z,q=ue.degToRad(Math.max(0,i.maxRotationDegrees??Be)),x=Math.max(0,i.maxUniformScaleDeviation??Je),N=i.minUniformScale??1-x,F=i.maxUniformScale??1+x,$=[1,Math.max(Number.EPSILON,i.verticalErrorWeight??Ye),1],f=new Float64Array(9);for(let e=0;e<n.length;e++){const r=c[e],s=l[e].clone().sub(y),m=d[e].clone().sub(w);f[0]+=r*m.x*s.x,f[1]+=r*m.x*s.y,f[2]+=r*m.x*s.z,f[3]+=r*m.y*s.x,f[4]+=r*m.y*s.y,f[5]+=r*m.y*s.z,f[6]+=r*m.z*s.x,f[7]+=r*m.z*s.y,f[8]+=r*m.z*s.z}const he=f[0]+f[4]+f[8],le=f[7]-f[5],G=f[2]-f[6],A=f[3]-f[1],ee=f[0]-f[4]-f[8],Y=f[3]+f[1],L=f[2]+f[6],te=-f[0]+f[4]-f[8],re=f[7]+f[5],de=-f[0]-f[4]+f[8],H=[[he,le,G,A],[le,ee,Y,L],[G,Y,te,re],[A,L,re,de]],ye=Math.max(...H.map(e=>e.reduce((r,s)=>r+Math.abs(s),0))),Q=H.map((e,r)=>e.map((s,m)=>r===m?s+ye:s));let D=[1,.5,.25,.125];for(let e=0;e<128;e++){const r=Q.map(m=>m.reduce((M,h,j)=>M+h*D[j],0)),s=Math.hypot(...r);D=r.map(m=>m/(s||1))}let v=P?new ie(D[1],D[2],D[3],D[0]).normalize():new ie;if(!(p.x&&p.y&&p.z)){const e=new ve().setFromQuaternion(v,"XYZ");e.x=p.x?e.x:0,e.y=p.y?e.y:0,e.z=p.z?e.z:0,v=new ie().setFromEuler(e)}v=Me(v,q);let z=1;if(i.allowUniformScale){let e=0,r=0;for(let s=0;s<l.length;s++){const m=c[s],M=l[s].clone().sub(y),h=d[s].clone().sub(w);e+=m*h.dot(M.applyQuaternion(v)),r+=m*M.lengthSq()}z=r>Number.EPSILON?e/r:1,z=ue.clamp(z,N,F)}let S=w.clone().sub(y.clone().applyQuaternion(v).multiplyScalar(z));const C=[];if(P){const e=[[0,0,0],[0,0,0],[0,0,0]],r=[new g(1,0,0),new g(0,1,0),new g(0,0,1)];for(let j=0;j<l.length;j++){const O=l[j].clone().sub(y).applyQuaternion(v).multiplyScalar(z),U=r.map(k=>k.clone().cross(O));for(let k=0;k<3;k++)for(let E=k;E<3;E++){let R=0;R+=$[0]*U[k].x*U[E].x,R+=$[1]*U[k].y*U[E].y,R+=$[2]*U[k].z*U[E].z,e[k][E]+=c[j]*R,k!==E&&(e[E][k]=e[k][E])}}if(!p.x){e[0]=[0,0,0];for(const j of e)j[0]=0}if(!p.y){e[1]=[0,0,0];for(const j of e)j[1]=0}if(!p.z){e[2]=[0,0,0];for(const j of e)j[2]=0}const{values:s,vectors:m}=Ge(e),M=Math.max(...s,0);for(let j=0;j<3;j++)s[j]>M*Qe&&C.push(m[j]);const h=2*Math.acos(ue.clamp(Math.abs(v.w),-1,1));if(h>1e-9&&C.length<3){const O=new g(v.x,v.y,v.z).multiplyScalar(Math.sign(v.w)||1).normalize().multiplyScalar(h),U=C.reduce((E,R)=>E.addScaledVector(R,O.dot(R)),new g),k=U.length();v=k>1e-12?new ie().setFromAxisAngle(U.clone().normalize(),k):new ie}}const _=!!i.allowUniformScale,T=C.length+3+(_?1:0);for(let e=0;e<20;e++){const r=Array.from({length:T},()=>new Array(T).fill(0)),s=new Array(T).fill(0),m=new Array(T);for(let h=0;h<l.length;h++){const j=l[h].clone().applyQuaternion(v),O=j.clone().multiplyScalar(z),U=O.clone().add(S),k=d[h].clone().sub(U);for(let R=0;R<C.length;R++)m[R]=C[R].clone().cross(O);m[C.length]=new g(1,0,0),m[C.length+1]=new g(0,1,0),m[C.length+2]=new g(0,0,1),_&&(m[C.length+3]=j);const E=c[h];for(let R=0;R<T;R++){const Z=m[R];s[R]+=E*($[0]*Z.x*k.x+$[1]*Z.y*k.y+$[2]*Z.z*k.z);for(let B=R;B<T;B++){const a=m[B],u=E*($[0]*Z.x*a.x+$[1]*Z.y*a.y+$[2]*Z.z*a.z);r[R][B]+=u,R!==B&&(r[B][R]=r[R][B])}}}for(let h=0;h<T;h++)r[h][h]+=1e-12+r[h][h]*1e-9;const M=Ke(r,s);if(!M)break;if(C.length>0){const h=C.reduce((O,U,k)=>O.addScaledVector(U,M[k]),new g),j=h.length();j>1e-15&&(v=new ie().setFromAxisAngle(h.clone().normalize(),j).multiply(v),v=Me(v,q))}if(S.x+=M[C.length],S.y+=M[C.length+1],S.z+=M[C.length+2],_&&(z=ue.clamp(z+M[C.length+3],N,F)),Math.max(...M.map(h=>Math.abs(h)))<1e-12)break}const I=new ve().setFromQuaternion(v,"XYZ");I.x=p.x?I.x:0,I.y=p.y?I.y:0,I.z=p.z?I.z:0;const V=Me(new ie().setFromEuler(I),q),ae=new ve().setFromQuaternion(V,"XYZ");S=new g;for(let e=0;e<l.length;e++){const r=l[e].clone().applyQuaternion(V).multiplyScalar(z);S.addScaledVector(d[e].clone().sub(r),c[e])}S.multiplyScalar(1/o);const K={...Ce.allowTranslation,...i.allowTranslation};if(K.x||(S.x=0),K.y||(S.y=0),K.z||(S.z=0),i.maxTranslationMeters!==void 0){const e=Math.max(0,i.maxTranslationMeters);S.clampLength(0,e)}const ne=new ge().compose(S,V,new g(z,z,z)),W=n.map(e=>se(e.target).distanceTo(se(e.source).applyMatrix4(ne))),fe=W.reduce((e,r)=>e+r*r,0);return{matrix:ne,translation:S,rotation:ae,residuals:W,rmsResidualMeters:Math.sqrt(fe/W.length),maximumResidualMeters:Math.max(...W),uniformScale:z,weights:c}}const Pe=n=>`[${n.x.toFixed(3)}, ${n.y.toFixed(3)}, ${n.z.toFixed(3)}]`;function et({pair:n,anchor:i,onChange:l}){const d=b.useRef(null),c=w=>{var F;const p=(F=d.current)==null?void 0:F.getBoundingClientRect();if(!p)return;const P=ue.clamp((w.clientX-p.left)/p.width*4-2,-2,2),q=ue.clamp(2-(w.clientY-p.top)/p.height*4,-2,2),x=Math.hypot(P,q),N=x>2?2/x:1;l(P*N,q*N)},o=n.target.x-i.east,y=-n.target.z-i.north;return t.jsxs("div",{ref:d,className:"mesh-xy-pad",role:"slider","aria-label":"Mesh relative East North adjustment",onPointerDown:w=>{w.currentTarget.setPointerCapture(w.pointerId),c(w)},onPointerMove:w=>{w.currentTarget.hasPointerCapture(w.pointerId)&&c(w)},children:[t.jsx("span",{className:"mesh-xy-pad-axis mesh-xy-pad-axis-x"}),t.jsx("span",{className:"mesh-xy-pad-axis mesh-xy-pad-axis-y"}),t.jsx("span",{className:"mesh-xy-pad-point",style:{left:`${50+o*25}%`,top:`${50-y*25}%`}}),t.jsx("span",{className:"mesh-xy-pad-label mesh-xy-pad-label-x",children:"+E"}),t.jsx("span",{className:"mesh-xy-pad-label mesh-xy-pad-label-y",children:"+N"})]})}function tt({pair:n,xyAnchor:i,zAnchor:l,onXYChange:d,onZChange:c,onZStart:o}){return t.jsxs("div",{className:"mesh-point-adjustment",children:[t.jsxs("div",{className:"mesh-point-delta","aria-live":"polite",children:["ΔE ",(n.target.x-i.east).toFixed(2)," m · ΔN ",(-n.target.z-i.north).toFixed(2)," m · ΔU ",(n.target.y-l).toFixed(2)," m"]}),t.jsxs("div",{className:"mesh-point-inputs",children:[t.jsx("div",{title:"Mesh relative East/North adjustment, maximum radius 2 meters",children:t.jsx(et,{pair:n,anchor:i,onChange:d})}),t.jsx("input",{type:"range",min:"-10",max:"10",step:"0.01",className:"mesh-z-adjustment","aria-label":"Mesh relative Up adjustment",title:"Mesh relative Up adjustment",value:n.target.y-l,onFocus:o,onChange:y=>c(Number(y.target.value))})]})]})}function Le({pairs:n,onRemoveLastPair:i,onClear:l,onSolved:d,onSelectPair:c,selectedPairIndex:o,onUpdatePair:y,onRemovePair:w,onAddPointPair:p,onImportPairs:P,onLoadPreset:q,datasetPresets:x,activeDatasetId:N,onSelectDataset:F,meshLoadState:me,onFramePointCloud:$,onMaximizeCurrentView:f,onFrameMesh:he,onFrameRegistrationPairs:le,onFrameRegistrationPair:G,pointStyle:A,onPointStyleChange:ee,onOpenFieldColorizer:Y,meshInspectionPreview:L,onMeshInspectionPreviewChange:te,meshErrorTarget:re,onMeshErrorTargetChange:de}){const[H,ye]=b.useState(!0),[Q,D]=b.useState(!0),[v,z]=b.useState(100),[S,C]=b.useState(null),[_,T]=b.useState(!1),I=b.useRef(new Map),V=b.useRef(new Map),ae=b.useMemo(()=>n.map(({source:e,target:r})=>`${e.x},${e.y},${e.z}|${r.x},${r.y},${r.z}`).join(";"),[n]),K=b.useMemo(()=>({allowRotation:{x:H,y:H,z:H},allowTranslation:{x:!0,y:!0,z:!0},maxTranslationMeters:v,allowUniformScale:Q}),[H,v,Q]),ne=()=>{if(n.length<3)return;const e=Ze(n,K);C(e),d==null||d(e)};b.useEffect(()=>{n.length>=3?ne():C(null)},[ae,K]);const W=()=>{const e={format:"carma-mesh-registration-v1",pairs:n.map(({source:M,target:h})=>({source:[M.x,M.y,M.z],target:[h.x,h.y,h.z]})),constraints:{allowRotation:H,allowVerticalTranslation:!0,maxTranslation:v,allowUniformScale:Q}},r=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(r),m=document.createElement("a");m.href=s,m.download="mesh-registration.json",m.click(),URL.revokeObjectURL(s)},fe=async e=>{try{const r=JSON.parse(await e.text());if(r.format!=="carma-mesh-registration-v1"||!Array.isArray(r.pairs))throw new Error("Unsupported registration file");const s=r.pairs.map(({source:m,target:M})=>{if(![m,M].every(h=>Array.isArray(h)&&h.length===3&&h.every(Number.isFinite)))throw new Error("Invalid registration pair");return{source:new g(...m),target:new g(...M)}});P==null||P(s)}catch(r){window.alert(r instanceof Error?r.message:"Invalid registration file")}};return t.jsxs(t.Fragment,{children:[t.jsx(Se,{title:"Mesh registration",onClose:()=>{},showClose:!1,className:"registration-modal",initial:{x:12,y:12},zIndex:20,headerActions:t.jsx("button",{className:"info-action",type:"button",onClick:()=>T(e=>!e),title:"Registration info","aria-label":"Registration info",children:t.jsx(oe,{icon:$e})}),children:t.jsxs("aside",{className:"pointcloud-registration-panel","aria-label":"Registration",children:[_&&t.jsxs("div",{className:"registration-info",children:[t.jsxs("p",{children:["Click a point on the point cloud, then the corresponding point on the mesh. The solver moves point-cloud coordinates into Mesh 2024 coordinates. Pair ",n.length," of at least 3 is currently selected."]}),t.jsxs("div",{className:"pointcloud-registration-status",children:["Mesh 2024: ",me==="loaded"?"loaded":me==="error"?"error":"loading…"]})]}),x&&x.length>0&&F&&t.jsxs("label",{className:"registration-dataset-picker",children:["Dataset",t.jsx("select",{value:N,onChange:e=>F(e.target.value),children:x.map(e=>t.jsx("option",{value:e.id,children:e.label},e.id))})]}),t.jsxs("fieldset",{className:"pointcloud-style-fieldset",children:[t.jsx("legend",{children:"Point cloud style"}),t.jsxs("label",{children:["Size mode",t.jsx("span",{className:"pointcloud-style-buttons",children:[[pe.AUTO,"Auto"],[pe.PIXELS,"Pixels"],[pe.METERS,"Meters"]].map(([e,r])=>t.jsx("button",{type:"button",className:A.sizeMode===e?"is-active":"",onClick:()=>ee({...A,sizeMode:e}),children:r},e))})]}),A.sizeMode===pe.PIXELS&&t.jsxs("label",{className:"inline-range-label",children:["Point size ",t.jsx("input",{type:"range",min:"0.5",max:"8",step:"0.25",value:A.pointSize,onChange:e=>ee({...A,pointSize:Number(e.target.value)})}),t.jsxs("output",{children:[A.pointSize.toFixed(2)," px"]})]}),A.sizeMode===pe.METERS&&t.jsxs("label",{className:"inline-range-label",children:["Radius ",t.jsx("input",{type:"range",min:"0.01",max:"2",step:"0.01",value:A.radiusMeters,onChange:e=>ee({...A,radiusMeters:Number(e.target.value)})}),t.jsxs("output",{children:[A.radiusMeters.toFixed(2)," m"]})]}),A.sizeMode===pe.AUTO&&t.jsxs("label",{className:"inline-range-label",children:["Radius scale ",t.jsx("input",{type:"range",min:"0.25",max:"4",step:"0.25",value:A.radiusScale,onChange:e=>ee({...A,radiusScale:Number(e.target.value)})}),t.jsxs("output",{children:["×",A.radiusScale.toFixed(2)]})]}),t.jsxs("label",{children:["Form",t.jsx("span",{className:"pointcloud-style-buttons",children:[[ce.SQUARE,"Square"],[ce.CIRCLE,"Circle"],[ce.DOME,"Dome"],[ce.SOFT_SPLAT,"Gradient"]].map(([e,r])=>t.jsx("button",{type:"button",className:A.shape===e?"is-active":"",onClick:()=>ee({...A,shape:e}),children:r},e))})]}),Y&&t.jsx("div",{className:"pointcloud-style-buttons",children:t.jsx("button",{type:"button",onClick:Y,children:"Field colorizer…"})})]}),t.jsxs("div",{className:"mesh-appearance-controls",children:[t.jsxs("label",{children:["Quality",t.jsx("input",{type:"range",min:"0",max:"50",step:"0.5",value:re,onChange:e=>de(Number(e.target.value))}),t.jsx("output",{children:re.toFixed(1)})]}),t.jsxs("label",{children:["Opacity",t.jsx("input",{type:"range",min:"0.1",max:"1",step:"0.05",value:L.opacity,onChange:e=>{const r=Number(e.target.value);te({...L,enabled:r<1||L.wireframe,opacity:r})}}),t.jsxs("output",{children:[Math.round(L.opacity*100),"%"]})]}),t.jsx("button",{type:"button",className:L.wireframe?"is-active":"",onClick:()=>{const e=!L.wireframe;te({...L,enabled:e||L.opacity<1,wireframe:e})},children:"Wireframe"})]}),t.jsxs("div",{className:"pointcloud-registration-actions pointcloud-registration-view-actions",children:[t.jsx("button",{type:"button",onClick:$,children:"Fly to point cloud"}),t.jsx("button",{type:"button",onClick:f,children:"Maximize current view"}),t.jsx("button",{type:"button",disabled:me!=="loaded",onClick:he,children:"Fly to mesh"}),t.jsx("button",{type:"button",disabled:n.length===0,onClick:le,children:"Fly to pairs"})]}),t.jsxs("div",{className:"registration-constraints",children:[t.jsxs("label",{children:[t.jsx("input",{type:"checkbox",checked:H,onChange:e=>ye(e.target.checked)})," Rotation"]}),t.jsxs("label",{children:[t.jsx("input",{type:"checkbox",checked:Q,onChange:e=>D(e.target.checked)})," Scale"]})]}),t.jsxs("div",{className:"pointcloud-registration-actions",children:[t.jsx("button",{type:"button",disabled:n.length<3,onClick:ne,children:"Solve"}),t.jsx("button",{type:"button",disabled:n.length===0,onClick:W,children:"Export JSON"}),t.jsxs("label",{className:"pointcloud-registration-file-button",children:["Import JSON",t.jsx("input",{type:"file",accept:"application/json,.json",hidden:!0,onChange:e=>{var s;const r=(s=e.target.files)==null?void 0:s[0];r&&fe(r),e.target.value=""}})]}),q&&t.jsx("button",{type:"button",onClick:q,children:"Nordbahn preset"})]})]})}),t.jsx(Se,{title:`Point pairs (${n.length})`,onClose:()=>{},showClose:!1,className:"point-pairs-modal",headerActions:t.jsxs("span",{className:"pair-header-actions",children:[t.jsx("button",{type:"button",disabled:n.length===0,onClick:le,title:"Fly to all pairs","aria-label":"Fly to all pairs",children:t.jsx(oe,{icon:ze})}),t.jsx("button",{type:"button",disabled:o===null||o<=0,onClick:()=>{if(o!==null){const e=o-1;c(e),G(e)}},title:"Previous pair","aria-label":"Previous pair",children:t.jsx(oe,{icon:ke})}),t.jsx("button",{type:"button",disabled:o===null||o>=n.length-1,onClick:()=>{if(o!==null){const e=o+1;c(e),G(e)}},title:"Next pair","aria-label":"Next pair",children:t.jsx(oe,{icon:Ne})})]}),initial:{x:430,y:12},zIndex:21,children:t.jsxs("aside",{className:"pointcloud-registration-panel pointcloud-pair-list-panel","aria-label":"Point pairs",children:[t.jsxs("div",{className:"pointcloud-registration-actions",children:[t.jsx("button",{type:"button",onClick:p,children:"Add point pair"}),t.jsx("button",{type:"button",disabled:n.length===0,onClick:i,children:"Remove last"}),t.jsx("button",{type:"button",disabled:n.length===0,onClick:l,children:"Clear"})]}),t.jsx("ol",{children:n.map((e,r)=>{var s,m;return t.jsxs("li",{className:"pointcloud-registration-pair",children:[t.jsxs("button",{className:`pair-summary-button${o===r?" is-selected":""}`,type:"button",onClick:()=>c(r),title:"Adjust pair",children:[t.jsxs("span",{children:["Pair ",r+1]}),t.jsx("code",{children:Pe(new g(e.source.x,e.source.y,e.source.z))})]}),t.jsxs("span",{className:"pair-target-summary",title:"Mesh point",children:["→ ",Pe(new g(e.target.x,e.target.y,e.target.z))]}),t.jsxs("span",{className:"pair-delta-summary",title:"Mesh adjustment delta",children:["Δ ",(e.target.x-(((s=V.current.get(r))==null?void 0:s.east)??e.target.x)).toFixed(2),", ",(-e.target.z-(((m=V.current.get(r))==null?void 0:m.north)??-e.target.z)).toFixed(2),", ",(e.target.y-(I.current.get(r)??e.target.y)).toFixed(2)," m"]}),S&&Number.isFinite(S.residuals[r])&&t.jsxs("small",{className:`pair-error${S.residuals[r]===S.maximumResidualMeters?" is-worst":""}`,title:"Pair residual",children:[S.residuals[r].toFixed(3)," m"]}),t.jsx("button",{className:"icon-action",type:"button",onClick:()=>G(r),title:"Fly to pair","aria-label":"Fly to pair",children:t.jsx(oe,{icon:ze})}),t.jsx("button",{className:"icon-action icon-action-danger",type:"button",onClick:()=>w(r),title:"Delete pair","aria-label":"Delete pair",children:t.jsx(oe,{icon:He})})]},r)})}),S&&t.jsxs("output",{className:"registration-result",children:["RMS residual: ",S.rmsResidualMeters.toFixed(3)," m; maximum: "," ",S.maximumResidualMeters.toFixed(3)," m",Q&&`; scale: ${S.uniformScale.toFixed(5)}×`,t.jsx("div",{className:"matrix-readout","aria-label":"Solved transformation matrix",children:Array.from({length:4},(e,r)=>t.jsx("div",{children:Array.from({length:4},(s,m)=>S.matrix.elements[m*4+r].toFixed(5)).join("  ")},r))})]})]})}),o!==null&&n[o]&&t.jsx(Se,{title:`Adjust pair ${o+1}`,onClose:()=>{},showClose:!1,className:"point-adjustment-modal",transparent:!0,headerActions:t.jsxs("span",{className:"pair-header-actions",children:[t.jsx("button",{type:"button",disabled:o<=0,onClick:()=>{const e=o-1;c(e),G(e)},title:"Previous pair","aria-label":"Previous pair",children:t.jsx(oe,{icon:ke})}),t.jsx("button",{type:"button",disabled:o>=n.length-1,onClick:()=>{const e=o+1;c(e),G(e)},title:"Next pair","aria-label":"Next pair",children:t.jsx(oe,{icon:Ne})})]}),initial:{x:430,y:360},zIndex:22,children:t.jsx("div",{className:"point-adjustment-modal-content",children:t.jsx(tt,{pair:n[o],xyAnchor:V.current.get(o)??{east:n[o].target.x,north:-n[o].target.z},zAnchor:I.current.get(o)??n[o].target.y,onXYChange:(e,r)=>{const s=o,m=n[s],M=V.current.get(s)??{east:m.target.x,north:-m.target.z};V.current.set(s,M),y(s,{source:m.source,target:new g(M.east+e,m.target.y,-(M.north+r))})},onZStart:()=>I.current.set(o,n[o].target.y),onZChange:e=>{const r=o,s=n[r],m=I.current.get(r)??s.target.y;y(r,{source:s.source,target:new g(s.target.x,m+e,s.target.z)})}})})})]})}Le.__docgenInfo={description:"",methods:[],displayName:"RegistrationWorkbench",props:{pairs:{required:!0,tsType:{name:"unknown"},description:""},onRemoveLastPair:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onClear:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onSolved:{required:!1,tsType:{name:"signature",type:"function",raw:"(result: RigidRegistrationResult) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  matrix: THREE.Matrix4;
  translation: THREE.Vector3;
  rotation: THREE.Euler;
  residuals: number[];
  rmsResidualMeters: number;
  maximumResidualMeters: number;
  uniformScale: number;
  /** Per-pair solver weights (normalized to mean 1); absent on restored solves. */
  weights?: number[];
}`,signature:{properties:[{key:"matrix",value:{name:"THREE.Matrix4",required:!0}},{key:"translation",value:{name:"THREE.Vector3",required:!0}},{key:"rotation",value:{name:"THREE.Euler",required:!0}},{key:"residuals",value:{name:"Array",elements:[{name:"number"}],raw:"number[]",required:!0}},{key:"rmsResidualMeters",value:{name:"number",required:!0}},{key:"maximumResidualMeters",value:{name:"number",required:!0}},{key:"uniformScale",value:{name:"number",required:!0}},{key:"weights",value:{name:"Array",elements:[{name:"number"}],raw:"number[]",required:!1},description:"Per-pair solver weights (normalized to mean 1); absent on restored solves."}]}},name:"result"}],return:{name:"void"}}},description:""},onSelectPair:{required:!0,tsType:{name:"signature",type:"function",raw:"(index: number) => void",signature:{arguments:[{type:{name:"number"},name:"index"}],return:{name:"void"}}},description:""},selectedPairIndex:{required:!0,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:""},onUpdatePair:{required:!0,tsType:{name:"signature",type:"function",raw:"(index: number, pair: RegistrationPair) => void",signature:{arguments:[{type:{name:"number"},name:"index"},{type:{name:"signature",type:"object",raw:`{
  /** Point-cloud coordinate that is transformed by the result matrix. */
  source: THREE.Vector3Like;
  /** Corresponding Mesh 2024 coordinate. */
  target: THREE.Vector3Like;
}`,signature:{properties:[{key:"source",value:{name:"THREE.Vector3Like",required:!0},description:"Point-cloud coordinate that is transformed by the result matrix."},{key:"target",value:{name:"THREE.Vector3Like",required:!0},description:"Corresponding Mesh 2024 coordinate."}]}},name:"pair"}],return:{name:"void"}}},description:""},onRemovePair:{required:!0,tsType:{name:"signature",type:"function",raw:"(index: number) => void",signature:{arguments:[{type:{name:"number"},name:"index"}],return:{name:"void"}}},description:""},onAddPointPair:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onImportPairs:{required:!1,tsType:{name:"signature",type:"function",raw:"(pairs: RegistrationPair[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  /** Point-cloud coordinate that is transformed by the result matrix. */
  source: THREE.Vector3Like;
  /** Corresponding Mesh 2024 coordinate. */
  target: THREE.Vector3Like;
}`,signature:{properties:[{key:"source",value:{name:"THREE.Vector3Like",required:!0},description:"Point-cloud coordinate that is transformed by the result matrix."},{key:"target",value:{name:"THREE.Vector3Like",required:!0},description:"Corresponding Mesh 2024 coordinate."}]}}],raw:"RegistrationPair[]"},name:"pairs"}],return:{name:"void"}}},description:""},onLoadPreset:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Replaces the current pairs with the story's bundled preset."},datasetPresets:{required:!1,tsType:{name:"ReadonlyArray",elements:[{name:"signature",type:"object",raw:"{ id: string; label: string }",signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!0}}]}}],raw:"ReadonlyArray<{ id: string; label: string }>"},description:"Registerable dataset presets (ng playground FeatureCollection entries)."},activeDatasetId:{required:!1,tsType:{name:"string"},description:""},onSelectDataset:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},meshLoadState:{required:!0,tsType:{name:"union",raw:'"loading" | "loaded" | "error"',elements:[{name:"literal",value:'"loading"'},{name:"literal",value:'"loaded"'},{name:"literal",value:'"error"'}]},description:""},onFramePointCloud:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onMaximizeCurrentView:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onFrameMesh:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onFrameRegistrationPairs:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onFrameRegistrationPair:{required:!0,tsType:{name:"signature",type:"function",raw:"(index: number) => void",signature:{arguments:[{type:{name:"number"},name:"index"}],return:{name:"void"}}},description:""},pointStyle:{required:!0,tsType:{name:"signature",type:"object",raw:"{ sizeMode: PointSizeMode; pointSize: number; radiusMeters: number; radiusScale: number; shape: PointShape }",signature:{properties:[{key:"sizeMode",value:{name:"unknown[union]",raw:"(typeof POINT_SIZE_MODES)[keyof typeof POINT_SIZE_MODES]",required:!0}},{key:"pointSize",value:{name:"number",required:!0}},{key:"radiusMeters",value:{name:"number",required:!0}},{key:"radiusScale",value:{name:"number",required:!0}},{key:"shape",value:{name:"unknown[union]",raw:"(typeof POINT_SHAPES)[keyof typeof POINT_SHAPES]",required:!0}}]}},description:""},onPointStyleChange:{required:!0,tsType:{name:"signature",type:"function",raw:'(next: RegistrationWorkbenchProps["pointStyle"]) => void',signature:{arguments:[{type:{name:"signature",raw:'RegistrationWorkbenchProps["pointStyle"]'},name:"next"}],return:{name:"void"}}},description:""},onOpenFieldColorizer:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Opens the field colorizer panel; renders its trigger in the style section."},meshInspectionPreview:{required:!0,tsType:{name:"signature",type:"object",raw:"{ enabled: boolean; opacity: number; wireframe: boolean }",signature:{properties:[{key:"enabled",value:{name:"boolean",required:!0}},{key:"opacity",value:{name:"number",required:!0}},{key:"wireframe",value:{name:"boolean",required:!0}}]}},description:""},onMeshInspectionPreviewChange:{required:!0,tsType:{name:"signature",type:"function",raw:'(next: RegistrationWorkbenchProps["meshInspectionPreview"]) => void',signature:{arguments:[{type:{name:"signature",raw:'RegistrationWorkbenchProps["meshInspectionPreview"]'},name:"next"}],return:{name:"void"}}},description:""},meshErrorTarget:{required:!0,tsType:{name:"number"},description:""},onMeshErrorTargetChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: number) => void",signature:{arguments:[{type:{name:"number"},name:"value"}],return:{name:"void"}}},description:""}}};const nt=`{
  "format": "carma-mesh-registration-v1",
  "pairs": [
    {
      "source": [
        890.3499239973465,
        25.310189668635992,
        -683.870014354774
      ],
      "target": [
        895.8295238736391,
        -18.861171336212006,
        -682.7662032682346
      ]
    },
    {
      "source": [
        861.5480113784284,
        26.27822254570915,
        -668.4721818466365
      ],
      "target": [
        866.4000196502494,
        -17.677400262626698,
        -666.1739850911
      ]
    },
    {
      "source": [
        835.3984945041783,
        26.75934491389927,
        -650.9865674945731
      ],
      "target": [
        839.8425509415837,
        -17.022922030055625,
        -648.3941578214478
      ]
    },
    {
      "source": [
        786.7532306186023,
        26.098772291911516,
        -611.7725363762765
      ],
      "target": [
        790.4851022803922,
        -17.929437394075542,
        -611.1698164696376
      ]
    },
    {
      "source": [
        784.748552685149,
        22.584242358259015,
        -606.3999044001878
      ],
      "target": [
        788.0640836405362,
        -21.090033456667992,
        -605.7710391339638
      ]
    },
    {
      "source": [
        813.8469118394893,
        24.015783654487542,
        -636.2602083587952
      ],
      "target": [
        818.0558233335717,
        -20.010234861794675,
        -634.4935732505614
      ]
    },
    {
      "source": [
        837.6535501277064,
        23.491841524266405,
        -655.5521014399975
      ],
      "target": [
        842.3973113460373,
        -20.098669698529363,
        -653.1879390924358
      ]
    },
    {
      "source": [
        889.2081884802005,
        23.18690277101934,
        -729.41883759705
      ],
      "target": [
        894.0707477369155,
        -18.295542106814366,
        -728.2980837834862
      ]
    },
    {
      "source": [
        871.5185652385921,
        21.31149895195828,
        -701.7762545161089
      ],
      "target": [
        876.8410567715094,
        -21.010486099648713,
        -700.5994681125485
      ]
    },
    {
      "source": [
        733.7437704970088,
        16.879797200753075,
        -558.6031650797344
      ],
      "target": [
        736.0841482243485,
        -28.234435361487055,
        -558.3991346931916
      ]
    },
    {
      "source": [
        743.020464896249,
        17.233189850815638,
        -554.6264960790248
      ],
      "target": [
        745.7592445942453,
        -28.067287357284407,
        -553.8379764109575
      ]
    },
    {
      "source": [
        674.8649468993408,
        14.55379984132481,
        -485.9618716030955
      ],
      "target": [
        677.0187997468536,
        -31.737111302590478,
        -485.85900489776526
      ]
    },
    {
      "source": [
        -61.153133801041264,
        19.36436807753466,
        42.736514682437644
      ],
      "target": [
        -60.873923673406,
        -27.63397364204036,
        45.120454843122545
      ]
    },
    {
      "source": [
        -63.290336410800535,
        18.802241838138738,
        36.19574891606061
      ],
      "target": [
        -62.86799077809065,
        -27.736924933779605,
        38.007812256658134
      ]
    },
    {
      "source": [
        536.4882281560516,
        11.976537304854057,
        -499.8420094723357
      ],
      "target": [
        537.3749203798775,
        -29.11560040290566,
        -498.8194360892053
      ]
    },
    {
      "source": [
        531.8707160227452,
        12.043260351107847,
        -490.1773063841601
      ],
      "target": [
        532.6754472606052,
        -29.127528531686846,
        -488.9726886276573
      ]
    },
    {
      "source": [
        -63.266685842448155,
        18.904175612905814,
        43.046909298785
      ],
      "target": [
        -63.20647669085746,
        -27.66893337452685,
        45.137555281797226
      ]
    },
    {
      "source": [
        -63.16026518874685,
        18.853722049270857,
        44.19882223021935
      ],
      "target": [
        -62.90007629966725,
        -27.650987901088037,
        46.0519909525846
      ]
    },
    {
      "source": [
        -992.7449883822836,
        18.301283417983264,
        813.8548804993634
      ],
      "target": [
        -995.1535336504542,
        -30.566124589076267,
        815.0960640142903
      ]
    },
    {
      "source": [
        -973.2617240306091,
        18.93150526912781,
        821.4844516082987
      ],
      "target": [
        -976.1080017438778,
        -32.38807736186271,
        822.0954266023766
      ]
    },
    {
      "source": [
        530.4044799804686,
        17.501703262329098,
        -497.4608764648437
      ],
      "target": [
        531.1264442368304,
        -22.86919249098667,
        -496.02176994812964
      ]
    },
    {
      "source": [
        541.7421264648438,
        22.70199966430665,
        -450.54574584960926
      ],
      "target": [
        543.3345762799142,
        -20.91482835011316,
        -448.62420528306814
      ]
    },
    {
      "source": [
        105.0669708251953,
        19.400289535522468,
        -76.07749176025393
      ],
      "target": [
        105.28094699938494,
        -27.31479028594576,
        -75.52102748056083
      ]
    },
    {
      "source": [
        91.40924835205077,
        19.400247573852532,
        -65.08194732666016
      ],
      "target": [
        90.87892937548429,
        -27.19929164355458,
        -63.96365991061423
      ]
    },
    {
      "source": [
        63.70952987670899,
        19.250160217285146,
        -42.6848258972168
      ],
      "target": [
        64.98422168873354,
        -27.285894499912562,
        -42.28578791076329
      ]
    },
    {
      "source": [
        18.75416564941406,
        19.20003318786621,
        -8.636353492736816
      ],
      "target": [
        17.537425540460994,
        -27.563157599958373,
        -6.227560045473615
      ]
    },
    {
      "source": [
        -21.2696762084961,
        20.149942398071286,
        14.555904388427734
      ],
      "target": [
        -22.76302714078503,
        -27.619134853997316,
        17.388842109783575
      ]
    },
    {
      "source": [
        -203.12760925292977,
        17.39949798583985,
        147.6065826416016
      ],
      "target": [
        -203.20493576723368,
        -27.827831982737965,
        150.57601371627283
      ]
    },
    {
      "source": [
        -196.57135009765625,
        17.499513626098636,
        142.36973571777344
      ],
      "target": [
        -196.60897737512866,
        -27.776755295256255,
        145.28517383399358
      ]
    },
    {
      "source": [
        -156.71359252929688,
        17.749612808227532,
        111.49617767333983
      ],
      "target": [
        -157.3496032125025,
        -27.749931584477583,
        113.97837580008192
      ]
    }
  ],
  "constraints": {
    "allowRotation": true,
    "allowVerticalTranslation": true,
    "maxTranslation": 100,
    "allowUniformScale": true
  }
}`,Ae="carma.mesh-registration.dataset",Ee=De.features.map(n=>{var d;const i=n.properties,l=(d=i.carmaConf3D)==null?void 0:d.pointcloud;if(!l)throw new Error(`Preset feature ${String(n.id)} carries no carma-pointcloud-v1 config`);return{id:String(n.id),label:i.title??String(n.id),sourceTag:i.sourceTag??"",defaultDatum:i.defaultDatum??"ellipsoidal",pointcloud:l}}),Oe="seg2512",rt=n=>n.url,qe=n=>({source:new g(n.source.x,n.source.y,n.source.z),target:new g(n.target.x,n.target.y,n.target.z)}),at=JSON.parse(nt),je=()=>at.pairs.map(({source:n,target:i})=>({source:new g(...n),target:new g(...i)}));function Re(n={}){const[i,l]=b.useState(()=>{try{return localStorage.getItem(Ae)??Oe}catch{return Oe}});b.useEffect(()=>{try{localStorage.setItem(Ae,i)}catch{}},[i]);const d=Ee.find(c=>c.id===i)??Ee[0];return t.jsx(ot,{preset:d,onSelectDataset:l,...n},d.id)}function ot({preset:n,onSelectDataset:i,color:l="classification",metric:d="z",colorRamp:c,sizeMode:o,pointSize:y,radiusMeters:w,radiusScale:p,shape:P=ce.CIRCLE,metricBlendMode:q,pointCompositeMode:x,background:N,sourceHeightDatum:F,heightOffset:me,meshOpacity:$,meshErrorTarget:f,meshWhite:he,clampMode:le,clampMin:G,clampMax:A,onColorizerOptionsChange:ee}){const Y=n.id,L=`carma.mesh-registration.${Y}`,te=`${L}.solve`,re=`${L}.style`,de=`${L}.mesh-preview`,H=b.useRef(new ge),ye=F??(n.defaultDatum==="dhhn"?Te.DHHN2016:Te.ELLIPSOIDAL),[Q,D]=b.useState(()=>{try{const a=localStorage.getItem(L);return a?JSON.parse(a).map(({source:J,target:X})=>({source:new g(...J),target:new g(...X)})):Y==="seg2512"?je():[]}catch{return Y==="seg2512"?je():[]}}),[v,z]=b.useState("pointcloud"),[S,C]=b.useState(!1),[_]=b.useState(()=>{try{const a=localStorage.getItem(te);return a?JSON.parse(a):null}catch{return null}}),[T,I]=b.useState(()=>_?{matrix:new ge().fromArray(_.matrix),translation:new g(..._.translation),rotation:new ve(..._.rotation),residuals:_.residuals,rmsResidualMeters:_.rmsResidualMeters,maximumResidualMeters:_.maximumResidualMeters,uniformScale:_.uniformScale??1}:null),[V,ae]=b.useState(()=>_?new ge().fromArray(_.matrix):new ge),[K,ne]=b.useState(null),[W,fe]=b.useState(()=>{try{const a=localStorage.getItem(de);if(a){const u=JSON.parse(a),J=typeof u.opacity=="number"?Math.min(1,Math.max(.1,u.opacity)):1,X=!!u.wireframe;return{enabled:J<1||X,opacity:J,wireframe:X}}}catch{}return{enabled:!1,opacity:1,wireframe:!1}}),[e,r]=b.useState(f??.5),s=b.useRef(!1),[m,M]=b.useState("loading"),[h,j]=b.useState(()=>{const a={sizeMode:o??"meters",pointSize:y??2,radiusMeters:w??.3,radiusScale:p??1,shape:P};try{const u=localStorage.getItem(re);return u?{...a,...JSON.parse(u)}:a}catch{return a}});b.useEffect(()=>{localStorage.setItem(re,JSON.stringify(h))},[h]),b.useEffect(()=>{localStorage.setItem(de,JSON.stringify({opacity:W.opacity,wireframe:W.wireframe}))},[W]);const O=b.useRef({framePointCloud:()=>{},frameMesh:()=>{},frameRegistrationPairs:a=>{},maximizeCurrentView:()=>{},setRegistrationPairLines:(a,u)=>{},highlightPoint:(a,u)=>{},setMeshInspectionPreview:a=>{},openFieldColorizer:()=>{}}),U=b.useRef(Q);U.current=Q;const k=b.useCallback((a,u)=>{if(a===v)if(a==="pointcloud")D(U.current.concat({source:u.clone(),target:new g})),z("mesh");else{const J=U.current,X=J[J.length-1];if(!X)return;const be=J.slice(0,-1).concat({source:X.source,target:u.clone()});D(be),ne(be.filter(we=>we.target.lengthSq()>0).length-1),z("pointcloud"),C(!1)}},[v]),E=Q.filter(a=>a.target.lengthSq()>0),R=a=>{ne(a);const u=E[a];u&&(O.current.highlightPoint("pointcloud",new g(u.source.x,u.source.y,u.source.z)),O.current.highlightPoint("mesh",new g(u.target.x,u.target.y,u.target.z)))},Z=b.useCallback(()=>{O.current.setRegistrationPairLines(E.map(a=>({pointcloud:new g(a.source.x,a.source.y,a.source.z).applyMatrix4(V),mesh:new g(a.target.x,a.target.y,a.target.z)})),K)},[E,V,K]);b.useEffect(Z,[Z]);const B=E.map(({source:a,target:u})=>`${a.x},${a.y},${a.z}|${u.x},${u.y},${u.z}`).join(";");return b.useEffect(()=>{_&&_.pairSignature!==B&&(s.current?s.current=!1:(I(null),ae(H.current.clone()),localStorage.removeItem(te)))},[B,_]),b.useEffect(()=>{if(!T){localStorage.removeItem(te);return}localStorage.setItem(te,JSON.stringify({pairSignature:B,matrix:T.matrix.toArray(),translation:[T.translation.x,T.translation.y,T.translation.z],rotation:[T.rotation.x,T.rotation.y,T.rotation.z],residuals:T.residuals,rmsResidualMeters:T.rmsResidualMeters,maximumResidualMeters:T.maximumResidualMeters,uniformScale:T.uniformScale}))},[B,T]),b.useEffect(()=>{localStorage.setItem(L,JSON.stringify(E.map(({source:a,target:u})=>({source:[a.x,a.y,a.z],target:[u.x,u.y,u.z]}))))},[E]),t.jsxs("div",{className:"pointcloud-registration-scene",children:[t.jsx(Ue,{datasetUrl:rt(n.pointcloud),datasetName:n.label,sourceTag:n.sourceTag,fieldDimensions:n.pointcloud.fields??[],hasRgb:n.pointcloud.hasRgb??!1,sourceHeightDatum:ye,color:l,metric:d,colorRamp:c,sizeMode:h.sizeMode,pointSize:h.pointSize,radiusMeters:h.radiusMeters,shape:h.shape,metricBlendMode:q,pointCompositeMode:x,pointBudgetPercent:5,background:N,heightOffset:me,clampMode:le,clampMin:G,clampMax:A,showFieldColorizer:!0,showFieldColorizerButton:!1,showMesh2024:!0,pointTileset:n.pointcloud.delivery==="3d-tiles"&&n.pointcloud.bounds?{url:n.pointcloud.url,bounds:{min:n.pointcloud.bounds.min,max:n.pointcloud.bounds.max}}:void 0,registrationMatrix:V,sourceTransform:n.pointcloud.transform,onMountPriorResolved:a=>{H.current=a,_||ae(u=>u.equals(new ge)?a.clone():u)},meshErrorTarget:e,meshOpacity:$,meshWhite:he,pickingEnabled:S,pickKind:v,cameraStorageKey:`${L}.camera`,autoMaximizeOnCameraEnd:!0,onPick:k,onPairPicked:R,onColorizerOptionsChange:ee,onMeshLoadStateChange:M,onViewerReady:a=>{O.current=a,Z(),W.enabled&&a.setMeshInspectionPreview(W)}}),t.jsx(Le,{pairs:E,onImportPairs:a=>{D(a.map(qe)),z("pointcloud"),I(null)},onLoadPreset:Y==="seg2512"?()=>{D(je()),z("pointcloud"),I(null)}:void 0,datasetPresets:Ee.map(({id:a,label:u})=>({id:a,label:u})),activeDatasetId:Y,onSelectDataset:i,onRemoveLastPair:()=>{D(a=>a.slice(0,-1)),z("pointcloud")},onClear:()=>{D([]),I(null),z("pointcloud")},onSolved:a=>{I(a),ae(a.matrix.clone())},onSelectPair:R,selectedPairIndex:K,onUpdatePair:(a,u)=>{const J=E[a],X=qe(u);s.current=!0,D(be=>be.map(we=>we===J?X:we)),O.current.highlightPoint("mesh",new g(u.target.x,u.target.y,u.target.z))},onRemovePair:a=>{const u=E[a];D(J=>J.filter(X=>X!==u)),ne(null),I(null),ae(H.current.clone()),z("pointcloud")},onAddPointPair:()=>{z("pointcloud"),C(!0)},meshLoadState:m,onFramePointCloud:()=>O.current.framePointCloud(),onMaximizeCurrentView:()=>O.current.maximizeCurrentView(),onFrameMesh:()=>O.current.frameMesh(),onFrameRegistrationPairs:()=>O.current.frameRegistrationPairs(E.flatMap(a=>[new g(a.source.x,a.source.y,a.source.z).applyMatrix4(V),new g(a.target.x,a.target.y,a.target.z)])),onFrameRegistrationPair:a=>{const u=E[a];u&&O.current.frameRegistrationPairs([new g(u.source.x,u.source.y,u.source.z).applyMatrix4(V),new g(u.target.x,u.target.y,u.target.z)])},pointStyle:h,onPointStyleChange:j,onOpenFieldColorizer:()=>O.current.openFieldColorizer(),meshInspectionPreview:W,onMeshInspectionPreviewChange:a=>{const u={...a,enabled:a.opacity<1||a.wireframe};fe(u),O.current.setMeshInspectionPreview(u)},meshErrorTarget:e,onMeshErrorTargetChange:a=>r(a)}),t.jsx("div",{className:"pointcloud-registration-instruction",children:T?"Solved. Export the transform from the result panel.":S?`Pick a ${v} point.`:"Use Add point pair to start picking."})]})}Re.__docgenInfo={description:"",methods:[],displayName:"MeshRegistrationScene"};const{useArgs:it}=__STORYBOOK_MODULE_PREVIEW_API__,Zt={title:"Applications/Point Clouds",id:"pointcloud-investigation-registration-workbench",component:Re,argTypes:{color:{control:"inline-radio",options:["white","rgb","classification","intensity"]},metric:{control:"select",options:Ve},colorRamp:{control:"select",options:We},sizeMode:{name:"point size mode",control:"inline-radio",options:["auto","pixels","meters"],table:{category:"Point cloud"}},radiusScale:{name:"automatic radius scale",control:{type:"range",min:.25,max:4,step:.25},if:{arg:"sizeMode",eq:"auto"},table:{category:"Point cloud"}},pointSize:{name:"point size (pixels)",control:{type:"range",min:.5,max:8,step:.25},if:{arg:"sizeMode",eq:"pixels"},table:{category:"Point cloud"}},radiusMeters:{name:"point radius (meters)",control:{type:"range",min:.01,max:2,step:.01},if:{arg:"sizeMode",eq:"meters"},table:{category:"Point cloud"}},shape:{name:"point form",control:"inline-radio",options:Object.values(ce),table:{category:"Point cloud"}},metricBlendMode:{name:"metric blend",control:"inline-radio",options:["normal","multiply"]},pointCompositeMode:{name:"point blend",control:"inline-radio",options:["normal","multiply"]},background:{control:"inline-radio",options:["white","black"]},heightOffset:{name:"height offset",control:{type:"range",min:-70,max:70,step:.5}},meshOpacity:{name:"mesh opacity",control:{type:"range",min:0,max:1,step:.05}},meshErrorTarget:{name:"mesh error target",control:{type:"range",min:0,max:50,step:.5}},meshWhite:{name:"white mesh shading",control:"boolean"},clampMode:{name:"field clamp",control:"inline-radio",options:["auto","manual"]},clampMin:{name:"field minimum",control:"number",if:{arg:"clampMode",eq:"manual"}},clampMax:{name:"field maximum",control:"number",if:{arg:"clampMode",eq:"manual"}}},parameters:{docs:{description:{component:"Registers the built-in point-cloud datasets against Mesh 2024: pick corresponding point-cloud and mesh positions, then solve a constrained rigid registration. Dataset presets come from the ng playground's point-cloud FeatureCollection, including each dataset's mount prior and declared height datum."}}}},xe={render:n=>{const[,i]=it();return t.jsx(Re,{...n,onColorizerOptionsChange:l=>{Object.entries(l).some(([c,o])=>n[c]!==o)&&i(l)}})}};xe.args={sizeMode:"meters",pointSize:2,radiusMeters:.3,radiusScale:1,shape:ce.DOME,metricBlendMode:"multiply",pointCompositeMode:"normal",background:"white",heightOffset:0,color:"intensity",metric:"none",colorRamp:"viridis",clampMode:"manual",clampMin:2,clampMax:24};var _e,Fe,Ie;xe.parameters={...xe.parameters,docs:{...(_e=xe.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  render: args => {
    const [, updateArgs] = useArgs<typeof args>();
    return <MeshRegistrationScene {...args} onColorizerOptionsChange={next => {
      const changed = Object.entries(next).some(([key, value]) => args[key as keyof typeof args] !== value);
      if (changed) updateArgs(next);
    }} />;
  }
}`,...(Ie=(Fe=xe.parameters)==null?void 0:Fe.docs)==null?void 0:Ie.source}}};const en=["Workbench"];export{xe as Workbench,en as __namedExportsOrder,Zt as default};
