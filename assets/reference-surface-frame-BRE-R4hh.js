var bl=Object.defineProperty;var Rl=(n,t,e)=>t in n?bl(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Lt=(n,t,e)=>Rl(n,typeof t!="symbol"?t+"":t,e);import{aN as iu,di as Dl,ap as Al,d$ as ou,W as au,aP as Co,a9 as su,e0 as A,S as A0,O as Ml,M as cu,q as uu,r as M0,V as M,u as Nt,dG as Ls,L as x0,b as xl,b0 as Il,U as I0,b1 as Cl,b2 as Nl,aT as Ol,aS as Ll,H as du,F as C0,k as Ps,dB as Pl,aH as Ul,ae as lu,w as Ln,m as hu,e1 as $l,h as No,s as Hl,a as N0,D as Fl,a7 as Gl,cS as zl}from"./three.module-D1OMmcgL.js";import{c as wn}from"./clamp-co6UzHBn.js";import{r as O0,d as io}from"./angles-DgXHd8gn.js";import"./index-B7MBQoG8.js";import"./index-LpBWhHPZ.js";import{a as Us}from"./maplibre-gl-CnCMTEcL.js";import{n as Yl,c as mu}from"./camera-local-mercator-fit-7hyw4DqR.js";const $i={MAPPED_NOT_SURVEYED:"mapped-not-surveyed"},Hi={NODE:"node",WAY_BOUNDS_CENTER:"way-bounds-center"},Fi={MAPPED:"mapped",MUNICIPALITY_PUBLISHED:"municipality-published"},Gi={APPROXIMATE_TERRAIN:"approximate-terrain"},zi={NRW_DGM1_WCS:"nrw-dgm1-wcs"},Yi={CONTAINING_1M_PIXEL_CENTER:"containing-1m-pixel-center"},ki={AUTHORED_APPROXIMATE_SILHOUETTE:"authored-approximate-silhouette"},A3=[{id:"wdr-nordhelle",name:"WDR Sender Nordhelle",longitudeDegrees:7.7566997,latitudeDegrees:51.1480857,heightMeters:150,groundNormalHeightMeters:662.09,positionEvidence:{status:$i.MAPPED_NOT_SURVEYED,sourceUrl:"https://www.openstreetmap.org/way/462542377",osmVersion:2,osmEditedAt:"2026-05-18T11:57:44Z",method:Hi.WAY_BOUNDS_CENTER},heightEvidence:{status:Fi.MAPPED,sourceUrl:"https://www.openstreetmap.org/way/462542377",conflictingHeightMeters:130,conflictingSourceUrl:"https://www.meinerzhagen.de/fileadmin/user_upload/Meinerzhagen/TourismusFreizeit/Freizeitangebote/Sportliches/Wandern/MVG_Wanderbus_Broschuere_2017_WEB.pdf"},groundEvidence:{status:Gi.APPROXIMATE_TERRAIN,source:zi.NRW_DGM1_WCS,verticalDatum:"DHHN2016",horizontalCrs:"EPSG:25832",sampleMethod:Yi.CONTAINING_1M_PIXEL_CENTER,requestBoundsUtm32Meters:[413032,5667022,413042,5667032],sampleCenterUtm32Meters:[413037.5,56670275e-1],sourceUrl:"https://www.wcs.nrw.de/geobasis/wcs_nw_dgm?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=nw_dgm&FORMAT=image%2Ftiff&SUBSET=x%28413032%2C413042%29&SUBSET=y%285667022%2C5667032%29"},geometryEvidence:ki.AUTHORED_APPROXIMATE_SILHOUETTE,parts:[{baseHeightMeters:0,heightMeters:76,radiusBottomMeters:4.2,radiusTopMeters:2.2,radialSegments:16,color:"#bcbcb4"},{baseHeightMeters:70,heightMeters:2,radiusBottomMeters:5.4,radiusTopMeters:5.4,radialSegments:16,color:"#888a88"},{baseHeightMeters:76,heightMeters:26,radiusBottomMeters:2.2,radiusTopMeters:1.5,radialSegments:16,color:"#e0ded5"},{baseHeightMeters:86,heightMeters:1.5,radiusBottomMeters:4.5,radiusTopMeters:4.5,radialSegments:16,color:"#8c8c86"},{baseHeightMeters:98,heightMeters:2,radiusBottomMeters:3.5,radiusTopMeters:3.5,radialSegments:16,color:"#e1ddd3"},{baseHeightMeters:102,heightMeters:48,radiusBottomMeters:1.3,radiusTopMeters:.55,radialSegments:12,color:"#eeeae1"},{baseHeightMeters:109,heightMeters:5,radiusBottomMeters:1.2,radiusTopMeters:1.12,radialSegments:12,color:"#ac4f44"},{baseHeightMeters:124,heightMeters:5,radiusBottomMeters:.96,radiusTopMeters:.88,radialSegments:12,color:"#ac4f44"},{baseHeightMeters:139,heightMeters:5,radiusBottomMeters:.72,radiusTopMeters:.64,radialSegments:12,color:"#ac4f44"}]},{id:"nato-nordhelle",name:"NATO-Fernmeldeturm Nordhelle",longitudeDegrees:7.7589117,latitudeDegrees:51.1494475,heightMeters:56,groundNormalHeightMeters:656.77,positionEvidence:{status:$i.MAPPED_NOT_SURVEYED,sourceUrl:"https://www.openstreetmap.org/node/2812442525",osmVersion:4,osmEditedAt:"2023-01-11T18:00:38Z",method:Hi.NODE},heightEvidence:{status:Fi.MAPPED,sourceUrl:"https://www.openstreetmap.org/node/2812442525"},groundEvidence:{status:Gi.APPROXIMATE_TERRAIN,source:zi.NRW_DGM1_WCS,verticalDatum:"DHHN2016",horizontalCrs:"EPSG:25832",sampleMethod:Yi.CONTAINING_1M_PIXEL_CENTER,requestBoundsUtm32Meters:[413189,5667171,413199,5667181],sampleCenterUtm32Meters:[413194.5,56671765e-1],sourceUrl:"https://www.wcs.nrw.de/geobasis/wcs_nw_dgm?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=nw_dgm&FORMAT=image%2Ftiff&SUBSET=x%28413189%2C413199%29&SUBSET=y%285667171%2C5667181%29"},geometryEvidence:ki.AUTHORED_APPROXIMATE_SILHOUETTE,parts:[{baseHeightMeters:0,heightMeters:43,radiusBottomMeters:3.5,radiusTopMeters:2.2,radialSegments:16,color:"#a6a7a0"},{baseHeightMeters:34,heightMeters:1.5,radiusBottomMeters:5.4,radiusTopMeters:5.4,radialSegments:16,color:"#878a87"},{baseHeightMeters:41,heightMeters:2,radiusBottomMeters:5.1,radiusTopMeters:5.1,radialSegments:16,color:"#caccc6"},{baseHeightMeters:43,heightMeters:13,radiusBottomMeters:1.1,radiusTopMeters:.35,radialSegments:12,color:"#d8d9d1"}]},{id:"ebbegebirge-waldberg",name:"Fernmeldeturm Ebbegebirge / Waldbergsender",longitudeDegrees:7.7732476,latitudeDegrees:51.1467095,heightMeters:150,groundNormalHeightMeters:638.4,positionEvidence:{status:$i.MAPPED_NOT_SURVEYED,sourceUrl:"https://www.openstreetmap.org/node/297576774",osmVersion:10,osmEditedAt:"2026-06-30T15:47:18Z",method:Hi.NODE},heightEvidence:{status:Fi.MAPPED,sourceUrl:"https://www.openstreetmap.org/node/297576774"},groundEvidence:{status:Gi.APPROXIMATE_TERRAIN,source:zi.NRW_DGM1_WCS,verticalDatum:"DHHN2016",horizontalCrs:"EPSG:25832",sampleMethod:Yi.CONTAINING_1M_PIXEL_CENTER,requestBoundsUtm32Meters:[414187,5666850,414197,5666860],sampleCenterUtm32Meters:[414192.5,56668555e-1],sourceUrl:"https://www.wcs.nrw.de/geobasis/wcs_nw_dgm?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=nw_dgm&FORMAT=image%2Ftiff&SUBSET=x%28414187%2C414197%29&SUBSET=y%285666850%2C5666860%29"},geometryEvidence:ki.AUTHORED_APPROXIMATE_SILHOUETTE,parts:[{baseHeightMeters:0,heightMeters:72,radiusBottomMeters:6,radiusTopMeters:3.1,radialSegments:16,color:"#b7b8b0"},{baseHeightMeters:68,heightMeters:4,radiusBottomMeters:9.5,radiusTopMeters:9.5,radialSegments:20,color:"#9b9c96"},{baseHeightMeters:72,heightMeters:6,radiusBottomMeters:9.5,radiusTopMeters:8,radialSegments:20,color:"#d2d1c8"},{baseHeightMeters:78,heightMeters:27,radiusBottomMeters:3.1,radiusTopMeters:2,radialSegments:16,color:"#b7b8b0"},{baseHeightMeters:86,heightMeters:1.5,radiusBottomMeters:6,radiusTopMeters:6,radialSegments:16,color:"#8d908c"},{baseHeightMeters:98,heightMeters:1.5,radiusBottomMeters:4.5,radiusTopMeters:4.5,radialSegments:16,color:"#8d908c"},{baseHeightMeters:105,heightMeters:45,radiusBottomMeters:1.45,radiusTopMeters:.45,radialSegments:12,color:"#ebe9df"},{baseHeightMeters:112,heightMeters:5,radiusBottomMeters:1.31,radiusTopMeters:1.2,radialSegments:12,color:"#b65248"},{baseHeightMeters:127,heightMeters:5,radiusBottomMeters:.98,radiusTopMeters:.87,radialSegments:12,color:"#b65248"},{baseHeightMeters:142,heightMeters:5,radiusBottomMeters:.64,radiusTopMeters:.53,radialSegments:12,color:"#b65248"}]},{id:"robert-kolb",name:"Robert-Kolb-Turm",longitudeDegrees:7.7561592,latitudeDegrees:51.1484355,heightMeters:18,groundNormalHeightMeters:663.5,positionEvidence:{status:$i.MAPPED_NOT_SURVEYED,sourceUrl:"https://www.openstreetmap.org/way/462542374",osmVersion:4,osmEditedAt:"2020-02-16T16:58:11Z",method:Hi.WAY_BOUNDS_CENTER},heightEvidence:{status:Fi.MUNICIPALITY_PUBLISHED,sourceUrl:"https://www.herscheid.de/freizeit-tourismus/wandern"},groundEvidence:{status:Gi.APPROXIMATE_TERRAIN,source:zi.NRW_DGM1_WCS,verticalDatum:"DHHN2016",horizontalCrs:"EPSG:25832",sampleMethod:Yi.CONTAINING_1M_PIXEL_CENTER,requestBoundsUtm32Meters:[412995,5667062,413005,5667072],sampleCenterUtm32Meters:[413000.5,56670675e-1],sourceUrl:"https://www.wcs.nrw.de/geobasis/wcs_nw_dgm?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=nw_dgm&FORMAT=image%2Ftiff&SUBSET=x%28412995%2C413005%29&SUBSET=y%285667062%2C5667072%29"},geometryEvidence:ki.AUTHORED_APPROXIMATE_SILHOUETTE,parts:[{baseHeightMeters:0,heightMeters:13.5,radiusBottomMeters:4,radiusTopMeters:3.4,radialSegments:4,color:"#777167"},{baseHeightMeters:13.5,heightMeters:3,radiusBottomMeters:3.4,radiusTopMeters:3.4,radialSegments:4,color:"#575451"},{baseHeightMeters:16.5,heightMeters:1.5,radiusBottomMeters:3.9,radiusTopMeters:3.6,radialSegments:4,color:"#a39c8b"}]}],kl=864e5,Oo=n=>new Date(Date.UTC(n,1,29)).getUTCMonth()===1?366:365,jl=(n,t,e)=>Math.floor((Date.UTC(n,t,e)-Date.UTC(n,0,1))/kl)+1,Wl=(n,t)=>new Date(Date.UTC(n,0,t)),Bl=(n,t)=>{const e=Wl(n.year,n.dayOfYear+t);return{year:e.getUTCFullYear(),dayOfYear:jl(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate())}};class h extends Array{constructor(t,e){if(super(t),this.sign=e,Object.setPrototypeOf(this,h.prototype),t>h.__kMaxLength)throw new RangeError("Maximum BigInt size exceeded")}static BigInt(t){var e=Math.floor,r=Number.isFinite;if(typeof t=="number"){if(t===0)return h.__zero();if(h.__isOneDigitInt(t))return 0>t?h.__oneDigit(-t,!0):h.__oneDigit(t,!1);if(!r(t)||e(t)!==t)throw new RangeError("The number "+t+" cannot be converted to BigInt because it is not an integer");return h.__fromDouble(t)}if(typeof t=="string"){const i=h.__fromString(t);if(i===null)throw new SyntaxError("Cannot convert "+t+" to a BigInt");return i}if(typeof t=="boolean")return t===!0?h.__oneDigit(1,!1):h.__zero();if(typeof t=="object"){if(t.constructor===h)return t;const i=h.__toPrimitive(t);return h.BigInt(i)}throw new TypeError("Cannot convert "+t+" to a BigInt")}toDebugString(){const t=["BigInt["];for(const e of this)t.push((e&&(e>>>0).toString(16))+", ");return t.push("]"),t.join("")}toString(t=10){if(2>t||36<t)throw new RangeError("toString() radix argument must be between 2 and 36");return this.length===0?"0":(t&t-1)==0?h.__toStringBasePowerOfTwo(this,t):h.__toStringGeneric(this,t,!1)}valueOf(){throw new Error("Convert JSBI instances to native numbers using `toNumber`.")}static toNumber(t){const e=t.length;if(e===0)return 0;if(e===1){const _=t.__unsignedDigit(0);return t.sign?-_:_}const r=t.__digit(e-1),i=h.__clz30(r),o=30*e-i;if(1024<o)return t.sign?-1/0:1/0;let a=o-1,s=r,c=e-1;const u=i+3;let d=u===32?0:s<<u;d>>>=12;const l=u-12;let f=12<=u?0:s<<20+u,g=20+u;for(0<l&&0<c&&(c--,s=t.__digit(c),d|=s>>>30-l,f=s<<l+2,g=l+2);0<g&&0<c;)c--,s=t.__digit(c),f|=30<=g?s<<g-30:s>>>30-g,g-=30;const p=h.__decideRounding(t,g,c,s);if((p===1||p===0&&(1&f)==1)&&(f=f+1>>>0,f===0&&(d++,d>>>20!=0&&(d=0,a++,1023<a))))return t.sign?-1/0:1/0;const y=t.sign?-2147483648:0;return a=a+1023<<20,h.__kBitConversionInts[h.__kBitConversionIntHigh]=y|a|d,h.__kBitConversionInts[h.__kBitConversionIntLow]=f,h.__kBitConversionDouble[0]}static unaryMinus(t){if(t.length===0)return t;const e=t.__copy();return e.sign=!t.sign,e}static bitwiseNot(t){return t.sign?h.__absoluteSubOne(t).__trim():h.__absoluteAddOne(t,!0)}static exponentiate(t,e){if(e.sign)throw new RangeError("Exponent must be positive");if(e.length===0)return h.__oneDigit(1,!1);if(t.length===0)return t;if(t.length===1&&t.__digit(0)===1)return t.sign&&(1&e.__digit(0))==0?h.unaryMinus(t):t;if(1<e.length)throw new RangeError("BigInt too big");let r=e.__unsignedDigit(0);if(r===1)return t;if(r>=h.__kMaxLengthBits)throw new RangeError("BigInt too big");if(t.length===1&&t.__digit(0)===2){const a=1+(0|r/30),s=t.sign&&(1&r)!=0,c=new h(a,s);c.__initializeDigits();const u=1<<r%30;return c.__setDigit(a-1,u),c}let i=null,o=t;for((1&r)!=0&&(i=t),r>>=1;r!==0;r>>=1)o=h.multiply(o,o),(1&r)!=0&&(i===null?i=o:i=h.multiply(i,o));return i}static multiply(t,e){if(t.length===0)return t;if(e.length===0)return e;let r=t.length+e.length;30<=t.__clzmsd()+e.__clzmsd()&&r--;const i=new h(r,t.sign!==e.sign);i.__initializeDigits();for(let o=0;o<t.length;o++)h.__multiplyAccumulate(e,t.__digit(o),i,o);return i.__trim()}static divide(t,e){if(e.length===0)throw new RangeError("Division by zero");if(0>h.__absoluteCompare(t,e))return h.__zero();const r=t.sign!==e.sign,i=e.__unsignedDigit(0);let o;if(e.length===1&&32767>=i){if(i===1)return r===t.sign?t:h.unaryMinus(t);o=h.__absoluteDivSmall(t,i,null)}else o=h.__absoluteDivLarge(t,e,!0,!1);return o.sign=r,o.__trim()}static remainder(t,e){if(e.length===0)throw new RangeError("Division by zero");if(0>h.__absoluteCompare(t,e))return t;const r=e.__unsignedDigit(0);if(e.length===1&&32767>=r){if(r===1)return h.__zero();const o=h.__absoluteModSmall(t,r);return o===0?h.__zero():h.__oneDigit(o,t.sign)}const i=h.__absoluteDivLarge(t,e,!1,!0);return i.sign=t.sign,i.__trim()}static add(t,e){const r=t.sign;return r===e.sign?h.__absoluteAdd(t,e,r):0<=h.__absoluteCompare(t,e)?h.__absoluteSub(t,e,r):h.__absoluteSub(e,t,!r)}static subtract(t,e){const r=t.sign;return r===e.sign?0<=h.__absoluteCompare(t,e)?h.__absoluteSub(t,e,r):h.__absoluteSub(e,t,!r):h.__absoluteAdd(t,e,r)}static leftShift(t,e){return e.length===0||t.length===0?t:e.sign?h.__rightShiftByAbsolute(t,e):h.__leftShiftByAbsolute(t,e)}static signedRightShift(t,e){return e.length===0||t.length===0?t:e.sign?h.__leftShiftByAbsolute(t,e):h.__rightShiftByAbsolute(t,e)}static unsignedRightShift(){throw new TypeError("BigInts have no unsigned right shift; use >> instead")}static lessThan(t,e){return 0>h.__compareToBigInt(t,e)}static lessThanOrEqual(t,e){return 0>=h.__compareToBigInt(t,e)}static greaterThan(t,e){return 0<h.__compareToBigInt(t,e)}static greaterThanOrEqual(t,e){return 0<=h.__compareToBigInt(t,e)}static equal(t,e){if(t.sign!==e.sign||t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t.__digit(r)!==e.__digit(r))return!1;return!0}static notEqual(t,e){return!h.equal(t,e)}static bitwiseAnd(t,e){var r=Math.max;if(!t.sign&&!e.sign)return h.__absoluteAnd(t,e).__trim();if(t.sign&&e.sign){const i=r(t.length,e.length)+1;let o=h.__absoluteSubOne(t,i);const a=h.__absoluteSubOne(e);return o=h.__absoluteOr(o,a,o),h.__absoluteAddOne(o,!0,o).__trim()}return t.sign&&([t,e]=[e,t]),h.__absoluteAndNot(t,h.__absoluteSubOne(e)).__trim()}static bitwiseXor(t,e){var r=Math.max;if(!t.sign&&!e.sign)return h.__absoluteXor(t,e).__trim();if(t.sign&&e.sign){const a=r(t.length,e.length),s=h.__absoluteSubOne(t,a),c=h.__absoluteSubOne(e);return h.__absoluteXor(s,c,s).__trim()}const i=r(t.length,e.length)+1;t.sign&&([t,e]=[e,t]);let o=h.__absoluteSubOne(e,i);return o=h.__absoluteXor(o,t,o),h.__absoluteAddOne(o,!0,o).__trim()}static bitwiseOr(t,e){var r=Math.max;const i=r(t.length,e.length);if(!t.sign&&!e.sign)return h.__absoluteOr(t,e).__trim();if(t.sign&&e.sign){let a=h.__absoluteSubOne(t,i);const s=h.__absoluteSubOne(e);return a=h.__absoluteAnd(a,s,a),h.__absoluteAddOne(a,!0,a).__trim()}t.sign&&([t,e]=[e,t]);let o=h.__absoluteSubOne(e,i);return o=h.__absoluteAndNot(o,t,o),h.__absoluteAddOne(o,!0,o).__trim()}static asIntN(t,e){var r=Math.floor;if(e.length===0)return e;if(t=r(t),0>t)throw new RangeError("Invalid value: not (convertible to) a safe integer");if(t===0)return h.__zero();if(t>=h.__kMaxLengthBits)return e;const i=0|(t+29)/30;if(e.length<i)return e;const o=e.__unsignedDigit(i-1),a=1<<(t-1)%30;if(e.length===i&&o<a)return e;if((o&a)!==a)return h.__truncateToNBits(t,e);if(!e.sign)return h.__truncateAndSubFromPowerOfTwo(t,e,!0);if((o&a-1)==0){for(let s=i-2;0<=s;s--)if(e.__digit(s)!==0)return h.__truncateAndSubFromPowerOfTwo(t,e,!1);return e.length===i&&o===a?e:h.__truncateToNBits(t,e)}return h.__truncateAndSubFromPowerOfTwo(t,e,!1)}static asUintN(t,e){var r=Math.floor;if(e.length===0)return e;if(t=r(t),0>t)throw new RangeError("Invalid value: not (convertible to) a safe integer");if(t===0)return h.__zero();if(e.sign){if(t>h.__kMaxLengthBits)throw new RangeError("BigInt too big");return h.__truncateAndSubFromPowerOfTwo(t,e,!1)}if(t>=h.__kMaxLengthBits)return e;const i=0|(t+29)/30;if(e.length<i)return e;const o=t%30;return e.length==i&&(o===0||!(e.__digit(i-1)>>>o))?e:h.__truncateToNBits(t,e)}static ADD(t,e){if(t=h.__toPrimitive(t),e=h.__toPrimitive(e),typeof t=="string")return typeof e!="string"&&(e=e.toString()),t+e;if(typeof e=="string")return t.toString()+e;if(t=h.__toNumeric(t),e=h.__toNumeric(e),h.__isBigInt(t)&&h.__isBigInt(e))return h.add(t,e);if(typeof t=="number"&&typeof e=="number")return t+e;throw new TypeError("Cannot mix BigInt and other types, use explicit conversions")}static LT(t,e){return h.__compare(t,e,0)}static LE(t,e){return h.__compare(t,e,1)}static GT(t,e){return h.__compare(t,e,2)}static GE(t,e){return h.__compare(t,e,3)}static EQ(t,e){for(;;){if(h.__isBigInt(t))return h.__isBigInt(e)?h.equal(t,e):h.EQ(e,t);if(typeof t=="number"){if(h.__isBigInt(e))return h.__equalToNumber(e,t);if(typeof e!="object")return t==e;e=h.__toPrimitive(e)}else if(typeof t=="string"){if(h.__isBigInt(e))return t=h.__fromString(t),t!==null&&h.equal(t,e);if(typeof e!="object")return t==e;e=h.__toPrimitive(e)}else if(typeof t=="boolean"){if(h.__isBigInt(e))return h.__equalToNumber(e,+t);if(typeof e!="object")return t==e;e=h.__toPrimitive(e)}else if(typeof t=="symbol"){if(h.__isBigInt(e))return!1;if(typeof e!="object")return t==e;e=h.__toPrimitive(e)}else if(typeof t=="object"){if(typeof e=="object"&&e.constructor!==h)return t==e;t=h.__toPrimitive(t)}else return t==e}}static NE(t,e){return!h.EQ(t,e)}static DataViewGetBigInt64(t,e,r=!1){return h.asIntN(64,h.DataViewGetBigUint64(t,e,r))}static DataViewGetBigUint64(t,e,r=!1){const[i,o]=r?[4,0]:[0,4],a=t.getUint32(e+i,r),s=t.getUint32(e+o,r),c=new h(3,!1);return c.__setDigit(0,1073741823&s),c.__setDigit(1,(268435455&a)<<2|s>>>30),c.__setDigit(2,a>>>28),c.__trim()}static DataViewSetBigInt64(t,e,r,i=!1){h.DataViewSetBigUint64(t,e,r,i)}static DataViewSetBigUint64(t,e,r,i=!1){r=h.asUintN(64,r);let o=0,a=0;if(0<r.length&&(a=r.__digit(0),1<r.length)){const u=r.__digit(1);a|=u<<30,o=u>>>2,2<r.length&&(o|=r.__digit(2)<<28)}const[s,c]=i?[4,0]:[0,4];t.setUint32(e+s,o,i),t.setUint32(e+c,a,i)}static __zero(){return new h(0,!1)}static __oneDigit(t,e){const r=new h(1,e);return r.__setDigit(0,t),r}__copy(){const t=new h(this.length,this.sign);for(let e=0;e<this.length;e++)t[e]=this[e];return t}__trim(){let t=this.length,e=this[t-1];for(;e===0;)t--,e=this[t-1],this.pop();return t===0&&(this.sign=!1),this}__initializeDigits(){for(let t=0;t<this.length;t++)this[t]=0}static __decideRounding(t,e,r,i){if(0<e)return-1;let o;if(0>e)o=-e-1;else{if(r===0)return-1;r--,i=t.__digit(r),o=29}let a=1<<o;if((i&a)==0)return-1;if(a-=1,(i&a)!=0)return 1;for(;0<r;)if(r--,t.__digit(r)!==0)return 1;return 0}static __fromDouble(t){h.__kBitConversionDouble[0]=t;const e=2047&h.__kBitConversionInts[h.__kBitConversionIntHigh]>>>20,r=e-1023,i=(0|r/30)+1,o=new h(i,0>t);let a=1048575&h.__kBitConversionInts[h.__kBitConversionIntHigh]|1048576,s=h.__kBitConversionInts[h.__kBitConversionIntLow];const c=20,u=r%30;let d,l=0;if(u<20){const f=c-u;l=f+32,d=a>>>f,a=a<<32-f|s>>>f,s<<=32-f}else if(u===20)l=32,d=a,a=s,s=0;else{const f=u-c;l=32-f,d=a<<f|s>>>32-f,a=s<<f,s=0}o.__setDigit(i-1,d);for(let f=i-2;0<=f;f--)0<l?(l-=30,d=a>>>2,a=a<<30|s>>>2,s<<=30):d=0,o.__setDigit(f,d);return o.__trim()}static __isWhitespace(t){return 13>=t&&9<=t||(159>=t?t==32:131071>=t?t==160||t==5760:196607>=t?(t&=131071,10>=t||t==40||t==41||t==47||t==95||t==4096):t==65279)}static __fromString(t,e=0){let r=0;const i=t.length;let o=0;if(o===i)return h.__zero();let a=t.charCodeAt(o);for(;h.__isWhitespace(a);){if(++o===i)return h.__zero();a=t.charCodeAt(o)}if(a===43){if(++o===i)return null;a=t.charCodeAt(o),r=1}else if(a===45){if(++o===i)return null;a=t.charCodeAt(o),r=-1}if(e===0){if(e=10,a===48){if(++o===i)return h.__zero();if(a=t.charCodeAt(o),a===88||a===120){if(e=16,++o===i)return null;a=t.charCodeAt(o)}else if(a===79||a===111){if(e=8,++o===i)return null;a=t.charCodeAt(o)}else if(a===66||a===98){if(e=2,++o===i)return null;a=t.charCodeAt(o)}}}else if(e===16&&a===48){if(++o===i)return h.__zero();if(a=t.charCodeAt(o),a===88||a===120){if(++o===i)return null;a=t.charCodeAt(o)}}if(r!=0&&e!==10)return null;for(;a===48;){if(++o===i)return h.__zero();a=t.charCodeAt(o)}const s=i-o;let c=h.__kMaxBitsPerChar[e],u=h.__kBitsPerCharTableMultiplier-1;if(s>1073741824/c)return null;const d=c*s+u>>>h.__kBitsPerCharTableShift,l=new h(0|(d+29)/30,!1),f=10>e?e:10,g=10<e?e-10:0;if((e&e-1)==0){c>>=h.__kBitsPerCharTableShift;const p=[],y=[];let _=!1;do{let E=0,w=0;for(;;){let S;if(a-48>>>0<f)S=a-48;else if((32|a)-97>>>0<g)S=(32|a)-87;else{_=!0;break}if(w+=c,E=E<<c|S,++o===i){_=!0;break}if(a=t.charCodeAt(o),30<w+c)break}p.push(E),y.push(w)}while(!_);h.__fillFromParts(l,p,y)}else{l.__initializeDigits();let p=!1,y=0;do{let _=0,E=1;for(;;){let S;if(a-48>>>0<f)S=a-48;else if((32|a)-97>>>0<g)S=(32|a)-87;else{p=!0;break}const D=E*e;if(1073741823<D)break;if(E=D,_=_*e+S,y++,++o===i){p=!0;break}a=t.charCodeAt(o)}u=30*h.__kBitsPerCharTableMultiplier-1;const w=0|(c*y+u>>>h.__kBitsPerCharTableShift)/30;l.__inplaceMultiplyAdd(E,_,w)}while(!p)}if(o!==i){if(!h.__isWhitespace(a))return null;for(o++;o<i;o++)if(a=t.charCodeAt(o),!h.__isWhitespace(a))return null}return l.sign=r==-1,l.__trim()}static __fillFromParts(t,e,r){let i=0,o=0,a=0;for(let s=e.length-1;0<=s;s--){const c=e[s],u=r[s];o|=c<<a,a+=u,a===30?(t.__setDigit(i++,o),a=0,o=0):30<a&&(t.__setDigit(i++,1073741823&o),a-=30,o=c>>>u-a)}if(o!==0){if(i>=t.length)throw new Error("implementation bug");t.__setDigit(i++,o)}for(;i<t.length;i++)t.__setDigit(i,0)}static __toStringBasePowerOfTwo(t,e){const r=t.length;let i=e-1;i=(85&i>>>1)+(85&i),i=(51&i>>>2)+(51&i),i=(15&i>>>4)+(15&i);const o=i,a=e-1,s=t.__digit(r-1),c=h.__clz30(s);let u=0|(30*r-c+o-1)/o;if(t.sign&&u++,268435456<u)throw new Error("string too long");const d=Array(u);let l=u-1,f=0,g=0;for(let y=0;y<r-1;y++){const _=t.__digit(y),E=(f|_<<g)&a;d[l--]=h.__kConversionChars[E];const w=o-g;for(f=_>>>w,g=30-w;g>=o;)d[l--]=h.__kConversionChars[f&a],f>>>=o,g-=o}const p=(f|s<<g)&a;for(d[l--]=h.__kConversionChars[p],f=s>>>o-g;f!==0;)d[l--]=h.__kConversionChars[f&a],f>>>=o;if(t.sign&&(d[l--]="-"),l!=-1)throw new Error("implementation bug");return d.join("")}static __toStringGeneric(t,e,r){const i=t.length;if(i===0)return"";if(i===1){let y=t.__unsignedDigit(0).toString(e);return r===!1&&t.sign&&(y="-"+y),y}const o=30*i-h.__clz30(t.__digit(i-1)),a=h.__kMaxBitsPerChar[e],s=a-1;let c=o*h.__kBitsPerCharTableMultiplier;c+=s-1,c=0|c/s;const u=c+1>>1,d=h.exponentiate(h.__oneDigit(e,!1),h.__oneDigit(u,!1));let l,f;const g=d.__unsignedDigit(0);if(d.length===1&&32767>=g){l=new h(t.length,!1),l.__initializeDigits();let y=0;for(let _=2*t.length-1;0<=_;_--){const E=y<<15|t.__halfDigit(_);l.__setHalfDigit(_,0|E/g),y=0|E%g}f=y.toString(e)}else{const y=h.__absoluteDivLarge(t,d,!0,!0);l=y.quotient;const _=y.remainder.__trim();f=h.__toStringGeneric(_,e,!0)}l.__trim();let p=h.__toStringGeneric(l,e,!0);for(;f.length<u;)f="0"+f;return r===!1&&t.sign&&(p="-"+p),p+f}static __unequalSign(t){return t?-1:1}static __absoluteGreater(t){return t?-1:1}static __absoluteLess(t){return t?1:-1}static __compareToBigInt(t,e){const r=t.sign;if(r!==e.sign)return h.__unequalSign(r);const i=h.__absoluteCompare(t,e);return 0<i?h.__absoluteGreater(r):0>i?h.__absoluteLess(r):0}static __compareToNumber(t,e){if(h.__isOneDigitInt(e)){const r=t.sign,i=0>e;if(r!==i)return h.__unequalSign(r);if(t.length===0){if(i)throw new Error("implementation bug");return e===0?0:-1}if(1<t.length)return h.__absoluteGreater(r);const o=Math.abs(e),a=t.__unsignedDigit(0);return a>o?h.__absoluteGreater(r):a<o?h.__absoluteLess(r):0}return h.__compareToDouble(t,e)}static __compareToDouble(t,e){if(e!==e)return e;if(e===1/0)return-1;if(e===-1/0)return 1;const r=t.sign;if(r!==0>e)return h.__unequalSign(r);if(e===0)throw new Error("implementation bug: should be handled elsewhere");if(t.length===0)return-1;h.__kBitConversionDouble[0]=e;const i=2047&h.__kBitConversionInts[h.__kBitConversionIntHigh]>>>20;if(i==2047)throw new Error("implementation bug: handled elsewhere");const o=i-1023;if(0>o)return h.__absoluteGreater(r);const a=t.length;let s=t.__digit(a-1);const c=h.__clz30(s),u=30*a-c,d=o+1;if(u<d)return h.__absoluteLess(r);if(u>d)return h.__absoluteGreater(r);let l=1048576|1048575&h.__kBitConversionInts[h.__kBitConversionIntHigh],f=h.__kBitConversionInts[h.__kBitConversionIntLow];const g=20,p=29-c;if(p!==(0|(u-1)%30))throw new Error("implementation bug");let y,_=0;if(20>p){const E=g-p;_=E+32,y=l>>>E,l=l<<32-E|f>>>E,f<<=32-E}else if(p===20)_=32,y=l,l=f,f=0;else{const E=p-g;_=32-E,y=l<<E|f>>>32-E,l=f<<E,f=0}if(s>>>=0,y>>>=0,s>y)return h.__absoluteGreater(r);if(s<y)return h.__absoluteLess(r);for(let E=a-2;0<=E;E--){0<_?(_-=30,y=l>>>2,l=l<<30|f>>>2,f<<=30):y=0;const w=t.__unsignedDigit(E);if(w>y)return h.__absoluteGreater(r);if(w<y)return h.__absoluteLess(r)}if(l!==0||f!==0){if(_===0)throw new Error("implementation bug");return h.__absoluteLess(r)}return 0}static __equalToNumber(t,e){var r=Math.abs;return h.__isOneDigitInt(e)?e===0?t.length===0:t.length===1&&t.sign===0>e&&t.__unsignedDigit(0)===r(e):h.__compareToDouble(t,e)===0}static __comparisonResultToBool(t,e){return e===0?0>t:e===1?0>=t:e===2?0<t:e===3?0<=t:void 0}static __compare(t,e,r){if(t=h.__toPrimitive(t),e=h.__toPrimitive(e),typeof t=="string"&&typeof e=="string")switch(r){case 0:return t<e;case 1:return t<=e;case 2:return t>e;case 3:return t>=e}if(h.__isBigInt(t)&&typeof e=="string")return e=h.__fromString(e),e!==null&&h.__comparisonResultToBool(h.__compareToBigInt(t,e),r);if(typeof t=="string"&&h.__isBigInt(e))return t=h.__fromString(t),t!==null&&h.__comparisonResultToBool(h.__compareToBigInt(t,e),r);if(t=h.__toNumeric(t),e=h.__toNumeric(e),h.__isBigInt(t)){if(h.__isBigInt(e))return h.__comparisonResultToBool(h.__compareToBigInt(t,e),r);if(typeof e!="number")throw new Error("implementation bug");return h.__comparisonResultToBool(h.__compareToNumber(t,e),r)}if(typeof t!="number")throw new Error("implementation bug");if(h.__isBigInt(e))return h.__comparisonResultToBool(h.__compareToNumber(e,t),2^r);if(typeof e!="number")throw new Error("implementation bug");return r===0?t<e:r===1?t<=e:r===2?t>e:r===3?t>=e:void 0}__clzmsd(){return h.__clz30(this.__digit(this.length-1))}static __absoluteAdd(t,e,r){if(t.length<e.length)return h.__absoluteAdd(e,t,r);if(t.length===0)return t;if(e.length===0)return t.sign===r?t:h.unaryMinus(t);let i=t.length;(t.__clzmsd()===0||e.length===t.length&&e.__clzmsd()===0)&&i++;const o=new h(i,r);let a=0,s=0;for(;s<e.length;s++){const c=t.__digit(s)+e.__digit(s)+a;a=c>>>30,o.__setDigit(s,1073741823&c)}for(;s<t.length;s++){const c=t.__digit(s)+a;a=c>>>30,o.__setDigit(s,1073741823&c)}return s<o.length&&o.__setDigit(s,a),o.__trim()}static __absoluteSub(t,e,r){if(t.length===0)return t;if(e.length===0)return t.sign===r?t:h.unaryMinus(t);const i=new h(t.length,r);let o=0,a=0;for(;a<e.length;a++){const s=t.__digit(a)-e.__digit(a)-o;o=1&s>>>30,i.__setDigit(a,1073741823&s)}for(;a<t.length;a++){const s=t.__digit(a)-o;o=1&s>>>30,i.__setDigit(a,1073741823&s)}return i.__trim()}static __absoluteAddOne(t,e,r=null){const i=t.length;r===null?r=new h(i,e):r.sign=e;let o=1;for(let a=0;a<i;a++){const s=t.__digit(a)+o;o=s>>>30,r.__setDigit(a,1073741823&s)}return o!=0&&r.__setDigitGrow(i,1),r}static __absoluteSubOne(t,e){const r=t.length;e=e||r;const i=new h(e,!1);let o=1;for(let a=0;a<r;a++){const s=t.__digit(a)-o;o=1&s>>>30,i.__setDigit(a,1073741823&s)}if(o!=0)throw new Error("implementation bug");for(let a=r;a<e;a++)i.__setDigit(a,0);return i}static __absoluteAnd(t,e,r=null){let i=t.length,o=e.length,a=o;if(i<o){a=i;const u=t,d=i;t=e,i=o,e=u,o=d}let s=a;r===null?r=new h(s,!1):s=r.length;let c=0;for(;c<a;c++)r.__setDigit(c,t.__digit(c)&e.__digit(c));for(;c<s;c++)r.__setDigit(c,0);return r}static __absoluteAndNot(t,e,r=null){const i=t.length,o=e.length;let a=o;i<o&&(a=i);let s=i;r===null?r=new h(s,!1):s=r.length;let c=0;for(;c<a;c++)r.__setDigit(c,t.__digit(c)&~e.__digit(c));for(;c<i;c++)r.__setDigit(c,t.__digit(c));for(;c<s;c++)r.__setDigit(c,0);return r}static __absoluteOr(t,e,r=null){let i=t.length,o=e.length,a=o;if(i<o){a=i;const u=t,d=i;t=e,i=o,e=u,o=d}let s=i;r===null?r=new h(s,!1):s=r.length;let c=0;for(;c<a;c++)r.__setDigit(c,t.__digit(c)|e.__digit(c));for(;c<i;c++)r.__setDigit(c,t.__digit(c));for(;c<s;c++)r.__setDigit(c,0);return r}static __absoluteXor(t,e,r=null){let i=t.length,o=e.length,a=o;if(i<o){a=i;const u=t,d=i;t=e,i=o,e=u,o=d}let s=i;r===null?r=new h(s,!1):s=r.length;let c=0;for(;c<a;c++)r.__setDigit(c,t.__digit(c)^e.__digit(c));for(;c<i;c++)r.__setDigit(c,t.__digit(c));for(;c<s;c++)r.__setDigit(c,0);return r}static __absoluteCompare(t,e){const r=t.length-e.length;if(r!=0)return r;let i=t.length-1;for(;0<=i&&t.__digit(i)===e.__digit(i);)i--;return 0>i?0:t.__unsignedDigit(i)>e.__unsignedDigit(i)?1:-1}static __multiplyAccumulate(t,e,r,i){if(e===0)return;const o=32767&e,a=e>>>15;let s=0,c=0;for(let u,d=0;d<t.length;d++,i++){u=r.__digit(i);const l=t.__digit(d),f=32767&l,g=l>>>15,p=h.__imul(f,o),y=h.__imul(f,a),_=h.__imul(g,o),E=h.__imul(g,a);u+=c+p+s,s=u>>>30,u&=1073741823,u+=((32767&y)<<15)+((32767&_)<<15),s+=u>>>30,c=E+(y>>>15)+(_>>>15),r.__setDigit(i,1073741823&u)}for(;s!=0||c!==0;i++){let u=r.__digit(i);u+=s+c,c=0,s=u>>>30,r.__setDigit(i,1073741823&u)}}static __internalMultiplyAdd(t,e,r,i,o){let a=r,s=0;for(let c=0;c<i;c++){const u=t.__digit(c),d=h.__imul(32767&u,e),l=h.__imul(u>>>15,e),f=d+((32767&l)<<15)+s+a;a=f>>>30,s=l>>>15,o.__setDigit(c,1073741823&f)}if(o.length>i)for(o.__setDigit(i++,a+s);i<o.length;)o.__setDigit(i++,0);else if(a+s!==0)throw new Error("implementation bug")}__inplaceMultiplyAdd(t,e,r){r>this.length&&(r=this.length);const i=32767&t,o=t>>>15;let a=0,s=e;for(let c=0;c<r;c++){const u=this.__digit(c),d=32767&u,l=u>>>15,f=h.__imul(d,i),g=h.__imul(d,o),p=h.__imul(l,i),y=h.__imul(l,o);let _=s+f+a;a=_>>>30,_&=1073741823,_+=((32767&g)<<15)+((32767&p)<<15),a+=_>>>30,s=y+(g>>>15)+(p>>>15),this.__setDigit(c,1073741823&_)}if(a!=0||s!==0)throw new Error("implementation bug")}static __absoluteDivSmall(t,e,r=null){r===null&&(r=new h(t.length,!1));let i=0;for(let o,a=2*t.length-1;0<=a;a-=2){o=(i<<15|t.__halfDigit(a))>>>0;const s=0|o/e;i=0|o%e,o=(i<<15|t.__halfDigit(a-1))>>>0;const c=0|o/e;i=0|o%e,r.__setDigit(a>>>1,s<<15|c)}return r}static __absoluteModSmall(t,e){let r=0;for(let i=2*t.length-1;0<=i;i--)r=0|((r<<15|t.__halfDigit(i))>>>0)%e;return r}static __absoluteDivLarge(t,e,r,i){const o=e.__halfDigitLength(),a=e.length,s=t.__halfDigitLength()-o;let c=null;r&&(c=new h(s+2>>>1,!1),c.__initializeDigits());const u=new h(o+2>>>1,!1);u.__initializeDigits();const d=h.__clz15(e.__halfDigit(o-1));0<d&&(e=h.__specialLeftShift(e,d,0));const l=h.__specialLeftShift(t,d,1),f=e.__halfDigit(o-1);let g=0;for(let p,y=s;0<=y;y--){p=32767;const _=l.__halfDigit(y+o);if(_!==f){const w=(_<<15|l.__halfDigit(y+o-1))>>>0;p=0|w/f;let S=0|w%f;const D=e.__halfDigit(o-2),R=l.__halfDigit(y+o-2);for(;h.__imul(p,D)>>>0>(S<<16|R)>>>0&&(p--,S+=f,!(32767<S)););}h.__internalMultiplyAdd(e,p,0,a,u);let E=l.__inplaceSub(u,y,o+1);E!==0&&(E=l.__inplaceAdd(e,y,o),l.__setHalfDigit(y+o,32767&l.__halfDigit(y+o)+E),p--),r&&(1&y?g=p<<15:c.__setDigit(y>>>1,g|p))}if(i)return l.__inplaceRightShift(d),r?{quotient:c,remainder:l}:l;if(r)return c;throw new Error("unreachable")}static __clz15(t){return h.__clz30(t)-15}__inplaceAdd(t,e,r){let i=0;for(let o=0;o<r;o++){const a=this.__halfDigit(e+o)+t.__halfDigit(o)+i;i=a>>>15,this.__setHalfDigit(e+o,32767&a)}return i}__inplaceSub(t,e,r){let i=0;if(1&e){e>>=1;let o=this.__digit(e),a=32767&o,s=0;for(;s<r-1>>>1;s++){const d=t.__digit(s),l=(o>>>15)-(32767&d)-i;i=1&l>>>15,this.__setDigit(e+s,(32767&l)<<15|32767&a),o=this.__digit(e+s+1),a=(32767&o)-(d>>>15)-i,i=1&a>>>15}const c=t.__digit(s),u=(o>>>15)-(32767&c)-i;if(i=1&u>>>15,this.__setDigit(e+s,(32767&u)<<15|32767&a),e+s+1>=this.length)throw new RangeError("out of bounds");(1&r)==0&&(o=this.__digit(e+s+1),a=(32767&o)-(c>>>15)-i,i=1&a>>>15,this.__setDigit(e+t.length,1073709056&o|32767&a))}else{e>>=1;let o=0;for(;o<t.length-1;o++){const d=this.__digit(e+o),l=t.__digit(o),f=(32767&d)-(32767&l)-i;i=1&f>>>15;const g=(d>>>15)-(l>>>15)-i;i=1&g>>>15,this.__setDigit(e+o,(32767&g)<<15|32767&f)}const a=this.__digit(e+o),s=t.__digit(o),c=(32767&a)-(32767&s)-i;i=1&c>>>15;let u=0;(1&r)==0&&(u=(a>>>15)-(s>>>15)-i,i=1&u>>>15),this.__setDigit(e+o,(32767&u)<<15|32767&c)}return i}__inplaceRightShift(t){if(t===0)return;let e=this.__digit(0)>>>t;const r=this.length-1;for(let i=0;i<r;i++){const o=this.__digit(i+1);this.__setDigit(i,1073741823&o<<30-t|e),e=o>>>t}this.__setDigit(r,e)}static __specialLeftShift(t,e,r){const i=t.length,o=new h(i+r,!1);if(e===0){for(let s=0;s<i;s++)o.__setDigit(s,t.__digit(s));return 0<r&&o.__setDigit(i,0),o}let a=0;for(let s=0;s<i;s++){const c=t.__digit(s);o.__setDigit(s,1073741823&c<<e|a),a=c>>>30-e}return 0<r&&o.__setDigit(i,a),o}static __leftShiftByAbsolute(t,e){const r=h.__toShiftAmount(e);if(0>r)throw new RangeError("BigInt too big");const i=0|r/30,o=r%30,a=t.length,s=o!==0&&t.__digit(a-1)>>>30-o!=0,c=a+i+(s?1:0),u=new h(c,t.sign);if(o===0){let d=0;for(;d<i;d++)u.__setDigit(d,0);for(;d<c;d++)u.__setDigit(d,t.__digit(d-i))}else{let d=0;for(let l=0;l<i;l++)u.__setDigit(l,0);for(let l=0;l<a;l++){const f=t.__digit(l);u.__setDigit(l+i,1073741823&f<<o|d),d=f>>>30-o}if(s)u.__setDigit(a+i,d);else if(d!==0)throw new Error("implementation bug")}return u.__trim()}static __rightShiftByAbsolute(t,e){const r=t.length,i=t.sign,o=h.__toShiftAmount(e);if(0>o)return h.__rightShiftByMaximum(i);const a=0|o/30,s=o%30;let c=r-a;if(0>=c)return h.__rightShiftByMaximum(i);let u=!1;if(i){if((t.__digit(a)&(1<<s)-1)!=0)u=!0;else for(let l=0;l<a;l++)if(t.__digit(l)!==0){u=!0;break}}u&&s===0&&~t.__digit(r-1)==0&&c++;let d=new h(c,i);if(s===0){d.__setDigit(c-1,0);for(let l=a;l<r;l++)d.__setDigit(l-a,t.__digit(l))}else{let l=t.__digit(a)>>>s;const f=r-a-1;for(let g=0;g<f;g++){const p=t.__digit(g+a+1);d.__setDigit(g,1073741823&p<<30-s|l),l=p>>>s}d.__setDigit(f,l)}return u&&(d=h.__absoluteAddOne(d,!0,d)),d.__trim()}static __rightShiftByMaximum(t){return t?h.__oneDigit(1,!0):h.__zero()}static __toShiftAmount(t){if(1<t.length)return-1;const e=t.__unsignedDigit(0);return e>h.__kMaxLengthBits?-1:e}static __toPrimitive(t,e="default"){if(typeof t!="object"||t.constructor===h)return t;if(typeof Symbol<"u"&&typeof Symbol.toPrimitive=="symbol"&&t[Symbol.toPrimitive]){const o=t[Symbol.toPrimitive](e);if(typeof o!="object")return o;throw new TypeError("Cannot convert object to primitive value")}const r=t.valueOf;if(r){const o=r.call(t);if(typeof o!="object")return o}const i=t.toString;if(i){const o=i.call(t);if(typeof o!="object")return o}throw new TypeError("Cannot convert object to primitive value")}static __toNumeric(t){return h.__isBigInt(t)?t:+t}static __isBigInt(t){return typeof t=="object"&&t!==null&&t.constructor===h}static __truncateToNBits(t,e){const r=0|(t+29)/30,i=new h(r,e.sign),o=r-1;for(let s=0;s<o;s++)i.__setDigit(s,e.__digit(s));let a=e.__digit(o);if(t%30!=0){const s=32-t%30;a=a<<s>>>s}return i.__setDigit(o,a),i.__trim()}static __truncateAndSubFromPowerOfTwo(t,e,r){var i=Math.min;const o=0|(t+29)/30,a=new h(o,r);let s=0;const c=o-1;let u=0;for(const g=i(c,e.length);s<g;s++){const p=0-e.__digit(s)-u;u=1&p>>>30,a.__setDigit(s,1073741823&p)}for(;s<c;s++)a.__setDigit(s,0|1073741823&-u);let d=c<e.length?e.__digit(c):0;const l=t%30;let f;if(l==0)f=0-d-u,f&=1073741823;else{const g=32-l;d=d<<g>>>g;const p=1<<32-g;f=p-d-u,f&=p-1}return a.__setDigit(c,f),a.__trim()}__digit(t){return this[t]}__unsignedDigit(t){return this[t]>>>0}__setDigit(t,e){this[t]=0|e}__setDigitGrow(t,e){this[t]=0|e}__halfDigitLength(){const t=this.length;return 32767>=this.__unsignedDigit(t-1)?2*t-1:2*t}__halfDigit(t){return 32767&this[t>>>1]>>>15*(1&t)}__setHalfDigit(t,e){const r=t>>>1,i=this.__digit(r),o=1&t?32767&i|e<<15:1073709056&i|32767&e;this.__setDigit(r,o)}static __digitPow(t,e){let r=1;for(;0<e;)1&e&&(r*=t),e>>>=1,t*=t;return r}static __detectBigEndian(){return h.__kBitConversionDouble[0]=-0,h.__kBitConversionInts[0]!==0}static __isOneDigitInt(t){return(1073741823&t)===t}}h.__kMaxLength=33554432,h.__kMaxLengthBits=h.__kMaxLength<<5,h.__kMaxBitsPerChar=[0,0,32,51,64,75,83,90,96,102,107,111,115,119,122,126,128,131,134,136,139,141,143,145,147,149,151,153,154,156,158,159,160,162,163,165,166],h.__kBitsPerCharTableShift=5,h.__kBitsPerCharTableMultiplier=1<<h.__kBitsPerCharTableShift,h.__kConversionChars=["0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],h.__kBitConversionBuffer=new ArrayBuffer(8),h.__kBitConversionDouble=new Float64Array(h.__kBitConversionBuffer),h.__kBitConversionInts=new Int32Array(h.__kBitConversionBuffer),h.__kBitConversionIntHigh=h.__detectBigEndian()?0:1,h.__kBitConversionIntLow=h.__detectBigEndian()?1:0,h.__clz30=Math.clz32?function(n){return Math.clz32(n)-2}:function(n){return n===0?30:0|29-(0|Math.log(n>>>0)/Math.LN2)},h.__imul=Math.imul||function(n,t){return 0|n*t};const me=h.BigInt(0),ii=h.BigInt(1),$s=h.BigInt(2),Vl=h.BigInt(10),ql=h.BigInt(24),Zl=h.BigInt(60),Xl=h.BigInt(1e3),yi=h.BigInt(1e6),Zr=h.BigInt(1e9),fu=h.multiply(h.BigInt(3600),Zr),Kl=h.multiply(Zl,Zr),Sn=h.multiply(fu,ql);function Ke(n){return typeof n=="bigint"?h.BigInt(n.toString(10)):n}function gu(n){return h.equal(h.remainder(n,$s),me)}function Cn(n){return h.lessThan(n,me)?h.unaryMinus(n):n}function oo(n,t){return h.lessThan(n,t)?-1:h.greaterThan(n,t)?1:0}function $r(n,t){return{quotient:h.divide(n,t),remainder:h.remainder(n,t)}}var L0,P0;const C="slot-epochNanoSeconds",N="slot-iso-date",rt="slot-iso-date-time",st="slot-time",b="slot-calendar",pu="slot-date-brand",yu="slot-year-month-brand",_u="slot-month-day-brand",V="slot-time-zone",Ht="slot-years",Ft="slot-months",re="slot-weeks",Gt="slot-days",zt="slot-hours",Yt="slot-minutes",kt="slot-seconds",jt="slot-milliseconds",Wt="slot-microseconds",ie="slot-nanoseconds",vu="date",Eu="ym",Tu="md",wu="time",Su="datetime",bu="instant",Wn="original",nr="timezone-canonical",Fa="timezone-original",Hr="calendar-id",Ru="locale",Ga="options",Du=new WeakMap,za=Symbol.for("@@Temporal__GetSlots");(L0=globalThis)[za]||(L0[za]=function(n){return Du.get(n)});const Lo=globalThis[za],Ya=Symbol.for("@@Temporal__CreateSlots");(P0=globalThis)[Ya]||(P0[Ya]=function(n){Du.set(n,Object.create(null))});const dn=globalThis[Ya];function Kt(n,...t){if(!n||typeof n!="object")return!1;const e=Lo(n);return!!e&&t.every((r=>r in e))}function m(n,t){var r;const e=(r=Lo(n))==null?void 0:r[t];if(e===void 0)throw new TypeError(`Missing internal slot ${t}`);return e}function U(n,t,e){const r=Lo(n);if(r===void 0)throw new TypeError("Missing slots for the given container");if(r[t])throw new TypeError(`${t} already has set`);r[t]=e}const ka={};function ln(n,t){Object.defineProperty(n.prototype,Symbol.toStringTag,{value:t,writable:!1,enumerable:!1,configurable:!0});const e=Object.getOwnPropertyNames(n);for(let i=0;i<e.length;i++){const o=e[i],a=Object.getOwnPropertyDescriptor(n,o);a.configurable&&a.enumerable&&(a.enumerable=!1,Object.defineProperty(n,o,a))}const r=Object.getOwnPropertyNames(n.prototype);for(let i=0;i<r.length;i++){const o=r[i],a=Object.getOwnPropertyDescriptor(n.prototype,o);a.configurable&&a.enumerable&&(a.enumerable=!1,Object.defineProperty(n.prototype,o,a))}ja(t,n),ja(`${t}.prototype`,n.prototype)}function ja(n,t){const e=`%${n}%`;if(ka[e]!==void 0)throw new Error(`intrinsic ${n} already exists`);ka[e]=t}function At(n){return ka[n]}function or(n,t){let e=n;if(e===0)return{div:e,mod:e};const r=Math.sign(e);e=Math.abs(e);const i=Math.trunc(1+Math.log10(e));if(t>=i)return{div:0*r,mod:r*e};if(t===0)return{div:r*e,mod:0*r};const o=e.toPrecision(i);return{div:r*Number.parseInt(o.slice(0,i-t),10),mod:r*Number.parseInt(o.slice(i-t),10)}}function pa(n,t,e){let r=n,i=e;if(r===0)return i;const o=Math.sign(r)||Math.sign(i);r=Math.abs(r),i=Math.abs(i);const a=r.toPrecision(Math.trunc(1+Math.log10(r)));if(i===0)return o*Number.parseInt(a+"0".repeat(t),10);const s=a+i.toPrecision(Math.trunc(1+Math.log10(i))).padStart(t,"0");return o*Number.parseInt(s,10)}function Po(n,t){const e=t==="negative";switch(n){case"ceil":return e?"zero":"infinity";case"floor":return e?"infinity":"zero";case"expand":return"infinity";case"trunc":return"zero";case"halfCeil":return e?"half-zero":"half-infinity";case"halfFloor":return e?"half-infinity":"half-zero";case"halfExpand":return"half-infinity";case"halfTrunc":return"half-zero";case"halfEven":return"half-even"}}function Uo(n,t,e,r,i){return i==="zero"?n:i==="infinity"?t:e<0?n:e>0?t:i==="half-zero"?n:i==="half-infinity"?t:r?n:t}class F{constructor(t){this.totalNs=Ke(t),this.sec=h.toNumber(h.divide(this.totalNs,Zr)),this.subsec=h.toNumber(h.remainder(this.totalNs,Zr))}static validateNew(t,e){if(h.greaterThan(Cn(t),F.MAX))throw new RangeError(`${e} of duration time units cannot exceed ${F.MAX} s`);return new F(t)}static fromEpochNsDiff(t,e){const r=h.subtract(Ke(t),Ke(e));return new F(r)}static fromComponents(t,e,r,i,o,a){const s=h.add(h.add(h.add(h.add(h.add(h.BigInt(a),h.multiply(h.BigInt(o),Xl)),h.multiply(h.BigInt(i),yi)),h.multiply(h.BigInt(r),Zr)),h.multiply(h.BigInt(e),Kl)),h.multiply(h.BigInt(t),fu));return F.validateNew(s,"total")}abs(){return new F(Cn(this.totalNs))}add(t){return F.validateNew(h.add(this.totalNs,t.totalNs),"sum")}add24HourDays(t){return F.validateNew(h.add(this.totalNs,h.multiply(h.BigInt(t),Sn)),"sum")}addToEpochNs(t){return h.add(Ke(t),this.totalNs)}cmp(t){return oo(this.totalNs,t.totalNs)}divmod(t){const{quotient:e,remainder:r}=$r(this.totalNs,h.BigInt(t));return{quotient:h.toNumber(e),remainder:new F(r)}}fdiv(t){const e=Ke(t),r=h.BigInt(e);let{quotient:i,remainder:o}=$r(this.totalNs,r);const a=[];let s;const c=(h.lessThan(this.totalNs,me)?-1:1)*Math.sign(h.toNumber(e));for(;!h.equal(o,me)&&a.length<50;)o=h.multiply(o,Vl),{quotient:s,remainder:o}=$r(o,r),a.push(Math.abs(h.toNumber(s)));return c*+(Cn(i).toString()+"."+a.join(""))}isZero(){return h.equal(this.totalNs,me)}round(t,e){const r=Ke(t);if(h.equal(r,ii))return this;const{quotient:i,remainder:o}=$r(this.totalNs,r),a=h.lessThan(this.totalNs,me)?"negative":"positive",s=h.multiply(Cn(i),r),c=h.add(s,r),u=oo(Cn(h.multiply(o,$s)),r),d=Po(e,a),l=h.equal(Cn(this.totalNs),s)?s:Uo(s,c,u,gu(i),d),f=a==="positive"?l:h.unaryMinus(l);return F.validateNew(f,"rounding")}sign(){return this.cmp(new F(me))}subtract(t){return F.validateNew(h.subtract(this.totalNs,t.totalNs),"difference")}}F.MAX=h.BigInt("9007199254740991999999999"),F.ZERO=new F(me);const U0=/[A-Za-z._][A-Za-z._0-9+-]*/,_i=new RegExp(`(?:${/(?:[+-](?:[01][0-9]|2[0-3])(?::?[0-5][0-9])?)/.source}|(?:${U0.source})(?:\\/(?:${U0.source}))*)`),Au=/(?:[+-]\d{6}|\d{4})/,ao=/(?:0[1-9]|1[0-2])/,Wa=/(?:0[1-9]|[12]\d|3[01])/,Ql=new RegExp(`(${Au.source})(?:-(${ao.source})-(${Wa.source})|(${ao.source})(${Wa.source}))`),Mu=/(\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?|(\d{2})(?:(\d{2})(?:[.,](\d{1,9}))?)?)?/,xu=/((?:[+-])(?:[01][0-9]|2[0-3])(?::?(?:[0-5][0-9])(?::?(?:[0-5][0-9])(?:[.,](?:\d{1,9}))?)?)?)/,Iu=new RegExp(`([zZ])|${xu.source}?`),fr=/\[(!)?([a-z_][a-z0-9_-]*)=([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\]/g,Jl=new RegExp([`^${Ql.source}`,`(?:(?:[tT]|\\s+)${Mu.source}(?:${Iu.source})?)?`,`(?:\\[!?(${_i.source})\\])?`,`((?:${fr.source})*)$`].join("")),th=new RegExp([`^[tT]?${Mu.source}`,`(?:${Iu.source})?`,`(?:\\[!?${_i.source}\\])?`,`((?:${fr.source})*)$`].join("")),eh=new RegExp(`^(${Au.source})-?(${ao.source})(?:\\[!?${_i.source}\\])?((?:${fr.source})*)$`),nh=new RegExp(`^(?:--)?(${ao.source})-?(${Wa.source})(?:\\[!?${_i.source}\\])?((?:${fr.source})*)$`),ya=/(\d+)(?:[.,](\d{1,9}))?/,rh=new RegExp(`(?:${ya.source}H)?(?:${ya.source}M)?(?:${ya.source}S)?`),ih=new RegExp(`^([+-])?P${/(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?/.source}(?:T(?!$)${rh.source})?$`,"i"),bn=864e5,so=1e6*bn,oh=6e10,Cu=1e8*bn,gr=$e(Cu),oi=h.unaryMinus(gr),ah=h.add(h.subtract(oi,Sn),ii),sh=h.subtract(h.add(gr,Sn),ii),ch=146097*bn,$0=-271821,H0=275760,Xr=Date.UTC(1847,0,1),uh=["iso8601","hebrew","islamic","islamic-umalqura","islamic-tbla","islamic-civil","islamic-rgsa","islamicc","persian","ethiopic","ethioaa","ethiopic-amete-alem","coptic","chinese","dangi","roc","indian","buddhist","japanese","gregory"],dh=new Set(["ACT","AET","AGT","ART","AST","BET","BST","CAT","CNT","CST","CTT","EAT","ECT","IET","IST","JST","MIT","NET","NST","PLT","PNT","PRT","PST","SST","VST"]);function ct(n){return typeof n=="object"&&n!==null||typeof n=="function"}function $o(n){if(typeof n=="bigint")throw new TypeError("Cannot convert BigInt to number");return Number(n)}function Ho(n){if(typeof n=="symbol")throw new TypeError("Cannot convert a Symbol value to a String");return String(n)}function O(n){const t=$o(n);if(t===0)return 0;if(Number.isNaN(t)||t===1/0||t===-1/0)throw new RangeError("invalid number value");const e=Math.trunc(t);return e===0?0:e}function F0(n,t){const e=O(n);if(e<=0)throw t!==void 0?new RangeError(`property '${t}' cannot be a a number less than one`):new RangeError("Cannot convert a number less than one to a positive integer");return e}function be(n){const t=$o(n);if(Number.isNaN(t))throw new RangeError("not a number");if(t===1/0||t===-1/0)throw new RangeError("infinity is out of range");if(!(function(e){if(typeof e!="number"||Number.isNaN(e)||e===1/0||e===-1/0)return!1;const r=Math.abs(e);return Math.floor(r)===r})(t))throw new RangeError(`unsupported fractional value ${n}`);return t===0?0:t}function ai(n,t){return String(n).padStart(t,"0")}function yt(n){if(typeof n!="string")throw new TypeError(`expected a string, not ${String(n)}`);return n}function Ba(n,t){if(ct(n)){const e=n==null?void 0:n.toString();if(typeof e=="string"||typeof e=="number")return e;throw new TypeError("Cannot convert object to primitive value")}return n}const Va=["era","eraYear","year","month","monthCode","day","hour","minute","second","millisecond","microsecond","nanosecond","offset","timeZone"],lh={era:Ho,eraYear:O,year:O,month:F0,monthCode:function(n){const t=yt(Ba(n));if(t.length<3||t.length>4||t[0]!=="M"||"0123456789".indexOf(t[1])===-1||"0123456789".indexOf(t[2])===-1||t[1]+t[2]==="00"&&t[3]!=="L"||t[3]!=="L"&&t[3]!==void 0)throw new RangeError(`bad month code ${t}; must match M01-M99 or M00L-M99L`);return t},day:F0,hour:O,minute:O,second:O,millisecond:O,microsecond:O,nanosecond:O,offset:function(n){const t=yt(Ba(n));return Mr(t),t},timeZone:qt},hh={hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0},pr=[["years","year","date"],["months","month","date"],["weeks","week","date"],["days","day","date"],["hours","hour","time"],["minutes","minute","time"],["seconds","second","time"],["milliseconds","millisecond","time"],["microseconds","microsecond","time"],["nanoseconds","nanosecond","time"]],G0=Object.fromEntries(pr.map((n=>[n[0],n[1]]))),mh=Object.fromEntries(pr.map((([n,t])=>[t,n]))),Kr=pr.map((([,n])=>n)),yr={day:so,hour:36e11,minute:6e10,second:1e9,millisecond:1e6,microsecond:1e3,nanosecond:1},co=["days","hours","microseconds","milliseconds","minutes","months","nanoseconds","seconds","weeks","years"],fh=Intl.DateTimeFormat,z0=new Map;function Nu(n){const t=li(n);let e=z0.get(t);return e===void 0&&(e=new fh("en-us",{timeZone:t,hour12:!1,era:"short",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),z0.set(t,e)),e}function bt(n){return Kt(n,C)&&!Kt(n,V,b)}function ot(n){return Kt(n,Ht,Ft,Gt,zt,Yt,kt,jt,Wt,ie)}function at(n){return Kt(n,pu)}function ut(n){return Kt(n,st)}function et(n){return Kt(n,rt)}function Rt(n){return Kt(n,yu)}function he(n){return Kt(n,_u)}function H(n){return Kt(n,C,V,b)}function v(n,t){if(!t(n))throw new TypeError("invalid receiver: method called with the wrong type of this-object")}function Rr(n){if(Kt(n,b)||Kt(n,V))throw new TypeError("with() does not support a calendar or timeZone property");if(ut(n))throw new TypeError("with() does not accept Temporal.PlainTime, use withPlainTime() instead");if(n.calendar!==void 0)throw new TypeError("with() does not support a calendar property");if(n.timeZone!==void 0)throw new TypeError("with() does not support a timeZone property")}function vi(n,t){return t==="never"||t==="auto"&&n==="iso8601"?"":`[${t==="critical"?"!":""}u-ca=${n}]`}function Fo(n){let t,e,r=!1;for(fr.lastIndex=0;e=fr.exec(n);){const{1:i,2:o,3:a}=e;if(o==="u-ca"){if(t===void 0)t=a,r=i==="!";else if(i==="!"||r)throw new RangeError(`Invalid annotations in ${n}: more than one u-ca present with critical flag`)}else if(i==="!")throw new RangeError(`Unrecognized annotation: !${o}=${a}`)}return t}function je(n){const t=Jl.exec(n);if(!t)throw new RangeError(`invalid RFC 9557 string: ${n}`);const e=Fo(t[16]);let r=t[1];if(r==="-000000")throw new RangeError(`invalid RFC 9557 string: ${n}`);const i=+r,o=+(t[2]??t[4]??1),a=+(t[3]??t[5]??1),s=t[6]!==void 0,c=+(t[6]??0),u=+(t[7]??t[10]??0);let d=+(t[8]??t[11]??0);d===60&&(d=59);const l=(t[9]??t[12]??"")+"000000000",f=+l.slice(0,3),g=+l.slice(3,6),p=+l.slice(6,9);let y,_=!1;t[13]?(y=void 0,_=!0):t[14]&&(y=t[14]);const E=t[15];return ks(i,o,a,c,u,d,f,g,p),{year:i,month:o,day:a,time:s?{hour:c,minute:u,second:d,millisecond:f,microsecond:g,nanosecond:p}:"start-of-day",tzAnnotation:E,offset:y,z:_,calendar:e}}function Ou(n){const t=th.exec(n);let e,r,i,o,a,s,c;if(t){c=Fo(t[10]),e=+(t[1]??0),r=+(t[2]??t[5]??0),i=+(t[3]??t[6]??0),i===60&&(i=59);const u=(t[4]??t[7]??"")+"000000000";if(o=+u.slice(0,3),a=+u.slice(3,6),s=+u.slice(6,9),t[8])throw new RangeError("Z designator not supported for PlainTime")}else{let u,d;if({time:u,z:d,calendar:c}=je(n),u==="start-of-day")throw new RangeError(`time is missing in string: ${n}`);if(d)throw new RangeError("Z designator not supported for PlainTime");({hour:e,minute:r,second:i,millisecond:o,microsecond:a,nanosecond:s}=u)}if(ko(e,r,i,o,a,s),/[tT ][0-9][0-9]/.test(n))return{hour:e,minute:r,second:i,millisecond:o,microsecond:a,nanosecond:s,calendar:c};try{const{month:u,day:d}=Fs(n);Hn(1972,u,d)}catch{try{const{year:u,month:d}=Hs(n);Hn(u,d,1)}catch{return{hour:e,minute:r,second:i,millisecond:o,microsecond:a,nanosecond:s,calendar:c}}}throw new RangeError(`invalid RFC 9557 time-only string ${n}; may need a T prefix`)}function Hs(n){const t=eh.exec(n);let e,r,i,o;if(t){i=Fo(t[3]);let a=t[1];if(a==="-000000")throw new RangeError(`invalid RFC 9557 string: ${n}`);if(e=+a,r=+t[2],o=1,i!==void 0&&i!=="iso8601")throw new RangeError("YYYY-MM format is only valid with iso8601 calendar")}else{let a;if({year:e,month:r,calendar:i,day:o,z:a}=je(n),a)throw new RangeError("Z designator not supported for PlainYearMonth")}return{year:e,month:r,calendar:i,referenceISODay:o}}function Fs(n){const t=nh.exec(n);let e,r,i,o;if(t){if(i=Fo(t[3]),e=+t[1],r=+t[2],i!==void 0&&i!=="iso8601")throw new RangeError("MM-DD format is only valid with iso8601 calendar")}else{let a;if({month:e,day:r,calendar:i,year:o,z:a}=je(n),a)throw new RangeError("Z designator not supported for PlainMonthDay")}return{month:e,day:r,calendar:i,referenceISOYear:o}}const Lu=new RegExp(`^${_i.source}$`,"i"),Pu=new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])?)?/.source}$`);function Uu(n){const t=ph.test(n)?"Seconds not allowed in offset time zone":"Invalid time zone";throw new RangeError(`${t}: ${n}`)}function Tn(n){return Lu.test(n)||Uu(n),Pu.test(n)?{offsetMinutes:Mr(n)/6e10}:{tzName:n}}function Qr(n,t,e,r){let i=n,o=t,a=e;switch(r){case"reject":Hn(i,o,a);break;case"constrain":({year:i,month:o,day:a}=Ju(i,o,a))}return{year:i,month:o,day:a}}function Go(n,t,e,r,i,o,a){let s=n,c=t,u=e,d=r,l=i,f=o;switch(a){case"reject":ko(s,c,u,d,l,f);break;case"constrain":s=Bt(s,0,23),c=Bt(c,0,59),u=Bt(u,0,59),d=Bt(d,0,999),l=Bt(l,0,999),f=Bt(f,0,999)}return{hour:s,minute:c,second:u,millisecond:d,microsecond:l,nanosecond:f}}function $u(n){if(!ct(n))throw new TypeError("invalid duration-like");const t={years:void 0,months:void 0,weeks:void 0,days:void 0,hours:void 0,minutes:void 0,seconds:void 0,milliseconds:void 0,microseconds:void 0,nanoseconds:void 0};let e=!1;for(let r=0;r<co.length;r++){const i=co[r],o=n[i];o!==void 0&&(e=!0,t[i]=be(o))}if(!e)throw new TypeError("invalid duration-like");return t}function Ct({years:n,months:t,weeks:e,days:r},i,o,a){return{years:n,months:a??t,weeks:o??e,days:i??r}}function j(n,t){return{isoDate:n,time:t}}function k(n){return an(n,"overflow",["constrain","reject"],"constrain")}function Jr(n){return an(n,"disambiguation",["compatible","earlier","later","reject"],"compatible")}function Ae(n,t){return an(n,"roundingMode",["ceil","floor","expand","trunc","halfCeil","halfFloor","halfExpand","halfTrunc","halfEven"],t)}function eo(n,t){return an(n,"offset",["prefer","use","ignore","reject"],t)}function Ei(n){return an(n,"calendarName",["auto","always","never","critical"],"auto")}function Dr(n){let t=n.roundingIncrement;if(t===void 0)return 1;const e=O(t);if(e<1||e>1e9)throw new RangeError(`roundingIncrement must be at least 1 and at most 1e9, not ${t}`);return e}function Ar(n,t,e){const r=e?t:t-1;if(n>r)throw new RangeError(`roundingIncrement must be at least 1 and less than ${r}, not ${n}`);if(t%n!=0)throw new RangeError(`Rounding increment must divide evenly into ${t}`)}function Ti(n){const t=n.fractionalSecondDigits;if(t===void 0)return"auto";if(typeof t!="number"){if(Ho(t)!=="auto")throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`);return"auto"}const e=Math.floor(t);if(!Number.isFinite(e)||e<0||e>9)throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`);return e}function wi(n,t){switch(n){case"minute":return{precision:"minute",unit:"minute",increment:1};case"second":return{precision:0,unit:"second",increment:1};case"millisecond":return{precision:3,unit:"millisecond",increment:1};case"microsecond":return{precision:6,unit:"microsecond",increment:1};case"nanosecond":return{precision:9,unit:"nanosecond",increment:1}}switch(t){case"auto":return{precision:t,unit:"nanosecond",increment:1};case 0:return{precision:t,unit:"second",increment:1};case 1:case 2:case 3:return{precision:t,unit:"millisecond",increment:10**(3-t)};case 4:case 5:case 6:return{precision:t,unit:"microsecond",increment:10**(6-t)};case 7:case 8:case 9:return{precision:t,unit:"nanosecond",increment:10**(9-t)};default:throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`)}}const un=Symbol("~required~");function ae(n,t,e,r,i=[]){let o=[];for(let u=0;u<pr.length;u++){const d=pr[u],l=d[1],f=d[2];e!=="datetime"&&e!==f||o.push(l)}o=o.concat(i);let a=r;a===un?a=void 0:a!==void 0&&o.push(a);let s=[];s=s.concat(o);for(let u=0;u<o.length;u++){const d=o[u],l=mh[d];l!==void 0&&s.push(l)}let c=an(n,t,s,a);if(c===void 0&&r===un)throw new RangeError(`${t} is required`);return c&&c in G0?G0[c]:c}function _a(n){const t=n.relativeTo;if(t===void 0)return{};let e,r,i,o,a,s="option",c=!1;if(ct(t)){if(H(t))return{zonedRelativeTo:t};if(at(t))return{plainRelativeTo:t};if(et(t))return{plainRelativeTo:Vt(m(t,rt).isoDate,m(t,b))};i=Ai(t);const u=pe(i,t,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond","offset","timeZone"],[]);({isoDate:e,time:r}=bi(i,u,"constrain")),{offset:a,timeZone:o}=u,a===void 0&&(s="wall")}else{let u,d,l,f,g;if({year:l,month:f,day:g,time:r,calendar:i,tzAnnotation:u,offset:a,z:d}=je(yt(t)),u)o=qt(u),d?s="exact":a||(s="wall"),c=!0;else if(d)throw new RangeError("Z designator not supported for PlainDate relativeTo; either remove the Z or add a bracketed time zone");i||(i="iso8601"),i=Qt(i),e={year:l,month:f,day:g}}return o===void 0?{plainRelativeTo:Vt(e,i)}:{zonedRelativeTo:xt(uo(e,r,s,s==="option"?Mr(a):0,o,"compatible","reject",c),o,i)}}function Qe(n){return m(n,Ht)!==0?"year":m(n,Ft)!==0?"month":m(n,re)!==0?"week":m(n,Gt)!==0?"day":m(n,zt)!==0?"hour":m(n,Yt)!==0?"minute":m(n,kt)!==0?"second":m(n,jt)!==0?"millisecond":m(n,Wt)!==0?"microsecond":"nanosecond"}function rn(n,t){return Kr.indexOf(n)>Kr.indexOf(t)?t:n}function Oe(n){return n==="year"||n==="month"||n==="week"}function Je(n){return Oe(n)||n==="day"?"date":"time"}function Dn(n){return At("%calendarImpl%")(n)}function Si(n){return At("%calendarImpl%")(m(n,b))}function Xt(n,t,e="date"){const r=Object.create(null),i=Dn(n).isoToDate(t,{year:!0,monthCode:!0,day:!0});return r.monthCode=i.monthCode,e!=="month-day"&&e!=="date"||(r.day=i.day),e!=="year-month"&&e!=="date"||(r.year=i.year),r}function pe(n,t,e,r,i){const o=Dn(n).extraFields(e),a=e.concat(r,o),s=Object.create(null);let c=!1;a.sort();for(let u=0;u<a.length;u++){const d=a[u],l=t[d];if(l!==void 0)c=!0,s[d]=(0,lh[d])(l);else if(i!=="partial"){if(i.includes(d))throw new TypeError(`required property '${d}' missing or undefined`);s[d]=hh[d]}}if(i==="partial"&&!c)throw new TypeError("no supported properties found");return s}function qa(n,t="complete"){const e=["hour","microsecond","millisecond","minute","nanosecond","second"];let r=!1;const i=Object.create(null);for(let o=0;o<e.length;o++){const a=e[o],s=n[a];s!==void 0?(i[a]=O(s),r=!0):t==="complete"&&(i[a]=0)}if(!r)throw new TypeError("invalid time-like");return i}function Fr(n,t){if(ct(n)){if(at(n))return k(I(t)),Vt(m(n,N),m(n,b));if(H(n)){const c=Te(m(n,V),m(n,C));return k(I(t)),Vt(c.isoDate,m(n,b))}if(et(n))return k(I(t)),Vt(m(n,rt).isoDate,m(n,b));const s=Ai(n);return Vt(Rn(s,pe(s,n,["year","month","monthCode","day"],[],[]),k(I(t))),s)}let{year:e,month:r,day:i,calendar:o,z:a}=je(yt(n));if(a)throw new RangeError("Z designator not supported for PlainDate");return o||(o="iso8601"),o=Qt(o),k(I(t)),Vt({year:e,month:r,day:i},o)}function bi(n,t,e){return j(Rn(n,t,e),Go(t.hour,t.minute,t.second,t.millisecond,t.microsecond,t.nanosecond,e))}function Gr(n,t){let e,r,i;if(ct(n)){if(et(n))return k(I(t)),ye(m(n,rt),m(n,b));if(H(n)){const s=Te(m(n,V),m(n,C));return k(I(t)),ye(s,m(n,b))}if(at(n))return k(I(t)),ye(j(m(n,N),{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),m(n,b));i=Ai(n);const o=pe(i,n,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond"],[]),a=k(I(t));({isoDate:e,time:r}=bi(i,o,a))}else{let o,a,s,c;if({year:a,month:s,day:c,time:r,calendar:i,z:o}=je(yt(n)),o)throw new RangeError("Z designator not supported for PlainDateTime");r==="start-of-day"&&(r={deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),ks(a,s,c,r.hour,r.minute,r.second,r.millisecond,r.microsecond,r.nanosecond),i||(i="iso8601"),i=Qt(i),k(I(t)),e={year:a,month:s,day:c}}return ye(j(e,r),i)}function Ee(n){const t=At("%Temporal.Duration%");if(ot(n))return new t(m(n,Ht),m(n,Ft),m(n,re),m(n,Gt),m(n,zt),m(n,Yt),m(n,kt),m(n,jt),m(n,Wt),m(n,ie));if(!ct(n))return(function(i){const{years:o,months:a,weeks:s,days:c,hours:u,minutes:d,seconds:l,milliseconds:f,microseconds:g,nanoseconds:p}=(function(y){const _=ih.exec(y);if(!_)throw new RangeError(`invalid duration: ${y}`);if(_.every(((hn,qn)=>qn<2||hn===void 0)))throw new RangeError(`invalid duration: ${y}`);const E=_[1]==="-"?-1:1,w=_[2]===void 0?0:O(_[2])*E,S=_[3]===void 0?0:O(_[3])*E,D=_[4]===void 0?0:O(_[4])*E,R=_[5]===void 0?0:O(_[5])*E,G=_[6]===void 0?0:O(_[6])*E,Y=_[7],q=_[8],L=_[9],J=_[10],W=_[11];let $=0,lt=0,gt=0;if(Y!==void 0){if(q??L??J??W)throw new RangeError("only the smallest unit can be fractional");gt=3600*O((Y+"000000000").slice(0,9))*E}else if($=q===void 0?0:O(q)*E,L!==void 0){if(J??W)throw new RangeError("only the smallest unit can be fractional");gt=60*O((L+"000000000").slice(0,9))*E}else lt=J===void 0?0:O(J)*E,W!==void 0&&(gt=O((W+"000000000").slice(0,9))*E);const Mt=gt%1e3,ue=Math.trunc(gt/1e3)%1e3,de=Math.trunc(gt/1e6)%1e3;return lt+=Math.trunc(gt/1e9)%60,$+=Math.trunc(gt/6e10),jo(w,S,D,R,G,$,lt,de,ue,Mt),{years:w,months:S,weeks:D,days:R,hours:G,minutes:$,seconds:lt,milliseconds:de,microseconds:ue,nanoseconds:Mt}})(i);return new(At("%Temporal.Duration%"))(o,a,s,c,u,d,l,f,g,p)})(yt(n));const e={years:0,months:0,weeks:0,days:0,hours:0,minutes:0,seconds:0,milliseconds:0,microseconds:0,nanoseconds:0};let r=$u(n);for(let i=0;i<co.length;i++){const o=co[i],a=r[o];a!==void 0&&(e[o]=a)}return new t(e.years,e.months,e.weeks,e.days,e.hours,e.minutes,e.seconds,e.milliseconds,e.microseconds,e.nanoseconds)}function zr(n){let t;if(ct(n)){if(bt(n)||H(n))return Pe(m(n,C));t=Ba(n)}else t=n;const{year:e,month:r,day:i,time:o,offset:a,z:s}=(function(y){const _=je(y);if(!_.z&&!_.offset)throw new RangeError("Temporal.Instant requires a time zone offset");return _})(yt(t)),{hour:c=0,minute:u=0,second:d=0,millisecond:l=0,microsecond:f=0,nanosecond:g=0}=o==="start-of-day"?{}:o,p=di(e,r,i,c,u,d,l,f,g-(s?0:Mr(a)));return lr(p.isoDate),Pe(Dt(p))}function Y0(n,t){if(ct(n)){if(he(n))return k(I(t)),ar(m(n,N),m(n,b));let s;return Kt(n,b)?s=m(n,b):(s=n.calendar,s===void 0&&(s="iso8601"),s=Di(s)),ar(lo(s,pe(s,n,["year","month","monthCode","day"],[],[]),k(I(t))),s)}let{month:e,day:r,referenceISOYear:i,calendar:o}=Fs(yt(n));if(o===void 0&&(o="iso8601"),o=Qt(o),k(I(t)),o==="iso8601")return ar({year:1972,month:e,day:r},o);let a={year:i,month:e,day:r};return Bn(a),a=lo(o,Xt(o,a,"month-day"),"constrain"),ar(a,o)}function yn(n,t){let e;if(ct(n)){if(ut(n))return k(I(t)),en(m(n,st));if(et(n))return k(I(t)),en(m(n,rt).time);if(H(n)){const u=Te(m(n,V),m(n,C));return k(I(t)),en(u.time)}const{hour:r,minute:i,second:o,millisecond:a,microsecond:s,nanosecond:c}=qa(n);e=Go(r,i,o,a,s,c,k(I(t)))}else e=Ou(yt(n)),k(I(t));return en(e)}function Hu(n){return n===void 0?{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}:m(yn(n),st)}function Yr(n,t){if(ct(n)){if(Rt(n))return k(I(t)),dr(m(n,N),m(n,b));const s=Ai(n);return dr(si(s,pe(s,n,["year","month","monthCode"],[],[]),k(I(t))),s)}let{year:e,month:r,referenceISODay:i,calendar:o}=Hs(yt(n));o===void 0&&(o="iso8601"),o=Qt(o),k(I(t));let a={year:e,month:r,day:i};return js(a),a=si(o,Xt(o,a,"year-month"),"constrain"),dr(a,o)}function uo(n,t,e,r,i,o,a,s){if(t==="start-of-day")return gn(i,n);const c=j(n,t);if(e==="wall"||a==="ignore")return Ot(i,c,o);if(e==="exact"||a==="use"){const l=di(n.year,n.month,n.day,t.hour,t.minute,t.second,t.millisecond,t.microsecond,t.nanosecond-r);lr(l.isoDate);const f=Dt(l);return Ge(f),f}lr(n);const u=Dt(c),d=ci(i,c);for(let l=0;l<d.length;l++){const f=d[l],g=h.toNumber(h.subtract(u,f)),p=_n(g,6e10,"halfExpand");if(g===r||s&&p===r)return f}if(a==="reject"){const l=Za(r),f=ui(c,"iso8601","auto");throw new RangeError(`Offset ${l} is invalid for ${f} in ${i}`)}return Vu(d,i,c,o)}function kr(n,t){let e,r,i,o,a,s,c,u=!1,d="option";if(ct(n)){if(H(n)){const y=I(t);return Jr(y),eo(y,"reject"),k(y),xt(m(n,C),m(n,V),m(n,b))}a=Ai(n);const f=pe(a,n,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond","offset","timeZone"],["timeZone"]);({offset:o,timeZone:i}=f),o===void 0&&(d="wall");const g=I(t);s=Jr(g),c=eo(g,"reject");const p=k(g);({isoDate:e,time:r}=bi(a,f,p))}else{let f,g,p,y,_;({year:p,month:y,day:_,time:r,tzAnnotation:f,offset:o,z:g,calendar:a}=(function(w){const S=je(w);if(!S.tzAnnotation)throw new RangeError("Temporal.ZonedDateTime requires a time zone ID in brackets");return S})(yt(n))),i=qt(f),g?d="exact":o||(d="wall"),a||(a="iso8601"),a=Qt(a),u=!0;const E=I(t);s=Jr(E),c=eo(E,"reject"),k(E),e={year:p,month:y,day:_}}let l=0;return d==="option"&&(l=Mr(o)),xt(uo(e,r,d,l,i,s,c,u),i,a)}function Fu(n,t,e){Bn(t),dn(n),U(n,N,t),U(n,b,e),U(n,pu,!0)}function Vt(n,t){const e=At("%Temporal.PlainDate%"),r=Object.create(e.prototype);return Fu(r,n,t),r}function Gu(n,t,e){Fn(t),dn(n),U(n,rt,t),U(n,b,e)}function ye(n,t){const e=At("%Temporal.PlainDateTime%"),r=Object.create(e.prototype);return Gu(r,n,t),r}function zu(n,t,e){Bn(t),dn(n),U(n,N,t),U(n,b,e),U(n,_u,!0)}function ar(n,t){const e=At("%Temporal.PlainMonthDay%"),r=Object.create(e.prototype);return zu(r,n,t),r}function Yu(n,t){dn(n),U(n,st,t)}function en(n){const t=At("%Temporal.PlainTime%"),e=Object.create(t.prototype);return Yu(e,n),e}function ku(n,t,e){js(t),dn(n),U(n,N,t),U(n,b,e),U(n,yu,!0)}function dr(n,t){const e=At("%Temporal.PlainYearMonth%"),r=Object.create(e.prototype);return ku(r,n,t),r}function ju(n,t){Ge(t),dn(n),U(n,C,t)}function Pe(n){const t=At("%Temporal.Instant%"),e=Object.create(t.prototype);return ju(e,n),e}function Wu(n,t,e,r){Ge(t),dn(n),U(n,C,t),U(n,V,e),U(n,b,r)}function xt(n,t,e="iso8601"){const r=At("%Temporal.ZonedDateTime%"),i=Object.create(r.prototype);return Wu(i,n,t,e),i}function k0(n){return Va.filter((t=>n[t]!==void 0))}function $n(n,t,e){const r=k0(e),i=Dn(n).fieldKeysToIgnore(r),o=Object.create(null),a=k0(t);for(let s=0;s<Va.length;s++){let c;const u=Va[s];a.includes(u)&&!i.includes(u)&&(c=t[u]),r.includes(u)&&(c=e[u]),c!==void 0&&(o[u]=c)}return o}function fe(n,t,e,r){const i=Dn(n).dateAdd(t,e,r);return Bn(i),i}function Ri(n,t,e,r){return Dn(n).dateUntil(t,e,r)}function Di(n){if(ct(n)&&Kt(n,b))return m(n,b);const t=yt(n);try{return Qt(t)}catch{}let e;try{({calendar:e}=je(t))}catch{try{({calendar:e}=Ou(t))}catch{try{({calendar:e}=Hs(t))}catch{({calendar:e}=Fs(t))}}}return e||(e="iso8601"),Qt(e)}function Ai(n){if(Kt(n,b))return m(n,b);const{calendar:t}=n;return t===void 0?"iso8601":Di(t)}function Fe(n,t){return Qt(n)===Qt(t)}function Rn(n,t,e){const r=Dn(n);r.resolveFields(t,"date");const i=r.dateToISO(t,e);return Bn(i),i}function si(n,t,e){const r=Dn(n);r.resolveFields(t,"year-month"),t.day=1;const i=r.dateToISO(t,e);return js(i),i}function lo(n,t,e){const r=Dn(n);r.resolveFields(t,"month-day");const i=r.monthDayToISOReferenceDate(t,e);return Bn(i),i}function qt(n){if(ct(n)&&H(n))return m(n,V);const t=yt(n);if(t==="UTC")return"UTC";const{tzName:e,offsetMinutes:r}=(function(o){const{tzAnnotation:a,offset:s,z:c}=(function(u){if(Lu.test(u))return{tzAnnotation:u,offset:void 0,z:!1};try{const{tzAnnotation:d,offset:l,z:f}=je(u);if(f||d||l)return{tzAnnotation:d,offset:l,z:f}}catch{}Uu(u)})(o);return a?Tn(a):c?Tn("UTC"):s?Tn(s):void 0})(t);if(r!==void 0)return Gs(r);const i=ho(e);if(!i)throw new RangeError(`Unrecognized time zone ${e}`);return i.identifier}function Bu(n,t){if(n===t)return!0;const e=Tn(n).offsetMinutes,r=Tn(t).offsetMinutes;if(e===void 0&&r===void 0){const i=ho(t);if(!i)return!1;const o=ho(n);return!!o&&o.primaryIdentifier===i.primaryIdentifier}return e===r}function nn(n,t){const e=Tn(n).offsetMinutes;return e!==void 0?6e10*e:Xa(n,t)}function Za(n){const t=n<0?"-":"+",e=Math.abs(n),r=Math.floor(e/36e11),i=Math.floor(e/6e10)%60,o=Math.floor(e/1e9)%60,a=e%1e9;return`${t}${zo(r,i,o,a,o===0&&a===0?"minute":"auto")}`}function Te(n,t){const e=nn(n,t);let{isoDate:{year:r,month:i,day:o},time:{hour:a,minute:s,second:c,millisecond:u,microsecond:d,nanosecond:l}}=Xu(t);return di(r,i,o,a,s,c,u,d,l+e)}function Ot(n,t,e){return Vu(ci(n,t),n,t,e)}function Vu(n,t,e,r){const i=n.length;if(i===1)return n[0];if(i)switch(r){case"compatible":case"earlier":return n[0];case"later":return n[i-1];case"reject":throw new RangeError("multiple instants found")}if(r==="reject")throw new RangeError("multiple instants found");const o=Dt(e),a=h.subtract(o,Sn);Ge(a);const s=nn(t,a),c=h.add(o,Sn);Ge(c);const u=nn(t,c)-s;switch(r){case"earlier":{const d=F.fromComponents(0,0,0,0,0,-u),l=_r(e.time,d);return ci(t,j(se(e.isoDate.year,e.isoDate.month,e.isoDate.day+l.deltaDays),l))[0]}case"compatible":case"later":{const d=F.fromComponents(0,0,0,0,0,u),l=_r(e.time,d),f=ci(t,j(se(e.isoDate.year,e.isoDate.month,e.isoDate.day+l.deltaDays),l));return f[f.length-1]}}}function ci(n,t){if(n==="UTC")return lr(t.isoDate),[Dt(t)];const e=Tn(n).offsetMinutes;if(e!==void 0){const r=di(t.isoDate.year,t.isoDate.month,t.isoDate.day,t.time.hour,t.time.minute-e,t.time.second,t.time.millisecond,t.time.microsecond,t.time.nanosecond);lr(r.isoDate);const i=Dt(r);return Ge(i),[i]}return lr(t.isoDate),(function(r,i){let o=Dt(i),a=h.subtract(o,Sn);h.lessThan(a,oi)&&(a=o);let s=h.add(o,Sn);h.greaterThan(s,gr)&&(s=o);const c=Xa(r,a),u=Xa(r,s);return(c===u?[c]:[c,u]).map((l=>{const f=h.subtract(o,h.BigInt(l)),g=(function(p,y){const{epochMilliseconds:_,time:{millisecond:E,microsecond:w,nanosecond:S}}=Xu(y),{year:D,month:R,day:G,hour:Y,minute:q,second:L}=Ku(p,_);return di(D,R,G,Y,q,L,E,w,S)})(r,f);if(vr(i,g)===0)return Ge(f),f})).filter((l=>l!==void 0))})(n,t)}function gn(n,t){const e=j(t,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),r=ci(n,e);if(r.length)return r[0];const i=Dt(e),o=h.subtract(i,Sn);return Ge(o),Ys(n,o)}function Mi(n){let t;return t=n<0||n>9999?(n<0?"-":"+")+ai(Math.abs(n),6):ai(n,4),t}function ge(n){return ai(n,2)}function qu(n,t){let e;if(t==="auto"){if(n===0)return"";e=ai(n,9).replace(/0+$/,"")}else{if(t===0)return"";e=ai(n,9).slice(0,t)}return`.${e}`}function zo(n,t,e,r,i){let o=`${ge(n)}:${ge(t)}`;return i==="minute"||(o+=`:${ge(e)}`,o+=qu(r,i)),o}function j0(n,t,e){let r=t;r===void 0&&(r="UTC");const i=m(n,C),o=ui(Te(r,i),"iso8601",e,"never");let a="Z";return t!==void 0&&(a=Zu(nn(r,i))),`${o}${a}`}function ji(n,t){const e=m(n,Ht),r=m(n,Ft),i=m(n,re),o=m(n,Gt),a=m(n,zt),s=m(n,Yt),c=fo(n);let u="";e!==0&&(u+=`${Math.abs(e)}Y`),r!==0&&(u+=`${Math.abs(r)}M`),i!==0&&(u+=`${Math.abs(i)}W`),o!==0&&(u+=`${Math.abs(o)}D`);let d="";a!==0&&(d+=`${Math.abs(a)}H`),s!==0&&(d+=`${Math.abs(s)}M`);const l=F.fromComponents(0,0,m(n,kt),m(n,jt),m(n,Wt),m(n,ie));l.isZero()&&!["second","millisecond","microsecond","nanosecond"].includes(Qe(n))&&t==="auto"||(d+=`${Math.abs(l.sec)}${qu(Math.abs(l.subsec),t)}S`);let f=`${c<0?"-":""}P${u}`;return d&&(f=`${f}T${d}`),f}function W0(n,t="auto"){const{year:e,month:r,day:i}=m(n,N);return`${Mi(e)}-${ge(r)}-${ge(i)}${vi(m(n,b),t)}`}function B0({hour:n,minute:t,second:e,millisecond:r,microsecond:i,nanosecond:o},a){return zo(n,t,e,1e6*r+1e3*i+o,a)}function ui(n,t,e,r="auto"){const{isoDate:{year:i,month:o,day:a},time:{hour:s,minute:c,second:u,millisecond:d,microsecond:l,nanosecond:f}}=n;return`${Mi(i)}-${ge(o)}-${ge(a)}T${zo(s,c,u,1e6*d+1e3*l+f,e)}${vi(t,r)}`}function V0(n,t="auto"){const{year:e,month:r,day:i}=m(n,N);let o=`${ge(r)}-${ge(i)}`;const a=m(n,b);t!=="always"&&t!=="critical"&&a==="iso8601"||(o=`${Mi(e)}-${o}`);const s=vi(a,t);return s&&(o+=s),o}function q0(n,t="auto"){const{year:e,month:r,day:i}=m(n,N);let o=`${Mi(e)}-${ge(r)}`;const a=m(n,b);t!=="always"&&t!=="critical"&&a==="iso8601"||(o+=`-${ge(i)}`);const s=vi(a,t);return s&&(o+=s),o}function Z0(n,t,e="auto",r="auto",i="auto",o=void 0){let a=m(n,C);if(o){const{unit:d,increment:l,roundingMode:f}=o;a=ts(a,l,d,f)}const s=m(n,V),c=nn(s,a);let u=ui(Te(s,a),"iso8601",t,"never");return i!=="never"&&(u+=Zu(c)),r!=="never"&&(u+=`[${r==="critical"?"!":""}${s}]`),u+=vi(m(n,b),e),u}function X0(n){return Pu.test(n)}function Mr(n){const t=yh.exec(n);if(!t)throw new RangeError(`invalid time zone offset: ${n}; must match ±HH:MM[:SS.SSSSSSSSS]`);return(t[1]==="-"?-1:1)*(1e9*(60*(60*+t[2]+ +(t[3]||0))+ +(t[4]||0))+ +((t[5]||0)+"000000000").slice(0,9))}let Mn;const gh=Object.assign(Object.create(null),{"/":!0,"-":!0,_:!0});function ho(n){var o;if(Mn===void 0){const a=(o=Intl.supportedValuesOf)==null?void 0:o.call(Intl,"timeZone");if(a){Mn=new Map;for(let s=0;s<a.length;s++){const c=a[s];Mn.set(li(c),c)}}else Mn=null}const t=li(n);let e=Mn==null?void 0:Mn.get(t);if(e)return{identifier:e,primaryIdentifier:e};try{e=Nu(n).resolvedOptions().timeZone}catch{return}if(t==="antarctica/south_pole"&&(e="Antarctica/McMurdo"),dh.has(n))throw new RangeError(`${n} is a legacy time zone identifier from ICU. Use ${e} instead`);const r=[...t].map(((a,s)=>s===0||gh[t[s-1]]?a.toUpperCase():a)).join("").split("/");if(r.length===1)return t==="gb-eire"?{identifier:"GB-Eire",primaryIdentifier:e}:{identifier:t.length<=3||/[-0-9]/.test(t)?t.toUpperCase():r[0],primaryIdentifier:e};if(r[0]==="Etc")return{identifier:`Etc/${["Zulu","Greenwich","Universal"].includes(r[1])?r[1]:r[1].toUpperCase()}`,primaryIdentifier:e};if(r[0]==="Us")return{identifier:`US/${r[1]}`,primaryIdentifier:e};const i=new Map([["Act","ACT"],["Lhi","LHI"],["Nsw","NSW"],["Dar_Es_Salaam","Dar_es_Salaam"],["Port_Of_Spain","Port_of_Spain"],["Port-Au-Prince","Port-au-Prince"],["Isle_Of_Man","Isle_of_Man"],["Comodrivadavia","ComodRivadavia"],["Knox_In","Knox_IN"],["Dumontdurville","DumontDUrville"],["Mcmurdo","McMurdo"],["Denoronha","DeNoronha"],["Easterisland","EasterIsland"],["Bajanorte","BajaNorte"],["Bajasur","BajaSur"]]);return r[1]=i.get(r[1])??r[1],r.length>2&&(r[2]=i.get(r[2])??r[2]),{identifier:r.join("/"),primaryIdentifier:e}}function Pn(n,t){const{year:e,month:r,day:i,hour:o,minute:a,second:s}=Ku(n,t);let c=t%1e3;return c<0&&(c+=1e3),1e6*(zs({isoDate:{year:e,month:r,day:i},time:{hour:o,minute:a,second:s,millisecond:c}})-t)}function Xa(n,t){return Pn(n,we(t,"floor"))}function Gs(n){const t=n<0?"-":"+",e=Math.abs(n);return`${t}${zo(Math.floor(e/60),e%60,0,0,"minute")}`}function Zu(n){return Gs(_n(n,oh,"halfExpand")/6e10)}function zs({isoDate:{year:n,month:t,day:e},time:{hour:r,minute:i,second:o,millisecond:a}}){const s=n%400,c=(n-s)/400,u=new Date;return u.setUTCHours(r,i,o,a),u.setUTCFullYear(s,t-1,e),u.getTime()+ch*c}function Dt(n){const t=zs(n),e=1e3*n.time.microsecond+n.time.nanosecond;return h.add($e(t),h.BigInt(e))}function Xu(n){let t=we(n,"trunc"),e=h.toNumber(h.remainder(n,yi));e<0&&(e+=1e6,t-=1);const r=Math.floor(e/1e3)%1e3,i=e%1e3,o=new Date(t);return{epochMilliseconds:t,isoDate:{year:o.getUTCFullYear(),month:o.getUTCMonth()+1,day:o.getUTCDate()},time:{hour:o.getUTCHours(),minute:o.getUTCMinutes(),second:o.getUTCSeconds(),millisecond:o.getUTCMilliseconds(),microsecond:r,nanosecond:i}}}function Ys(n,t){if(n==="UTC")return null;const e=we(t,"floor");if(e<Xr)return Ys(n,$e(Xr));const r=Date.now(),i=Math.max(e,r)+366*bn*3;let o=e,a=Pn(n,o),s=o,c=a;for(;a===c&&o<i;){if(s=o+2*bn*7,s>Cu)return null;c=Pn(n,s),a===c&&(o=s)}return a===c?null:$e(sd((u=>Pn(n,u)),o,s,a,c))}function Ka(n,t){if(n==="UTC")return null;const e=we(t,"ceil"),r=Date.now(),i=r+366*bn*3;if(e>i){const u=Ka(n,$e(i));if(u===null||h.lessThan(u,$e(r)))return u}if(n==="Africa/Casablanca"||n==="Africa/El_Aaiun"){const u=Date.UTC(2088,0,1);if(u<e)return Ka(n,$e(u))}let o=e-1;if(o<Xr)return null;let a=Pn(n,o),s=o,c=a;for(;a===c&&o>Xr;){if(s=o-2*bn*7,s<Xr)return null;c=Pn(n,s),a===c&&(o=s)}return a===c?null:$e(sd((u=>Pn(n,u)),s,o,c,a))}function Ku(n,t){return(function(e){const r=e.split(/[^\w]+/);if(r.length!==7)throw new RangeError(`expected 7 parts in "${e}`);const i=+r[0],o=+r[1];let a=+r[2];const s=r[3];if(s[0]==="b"||s[0]==="B")a=1-a;else if(s[0]!=="a"&&s[0]!=="A")throw new RangeError(`Unknown era ${s} in "${e}`);const c=r[4]==="24"?0:+r[4],u=+r[5],d=+r[6];if(!(Number.isFinite(a)&&Number.isFinite(i)&&Number.isFinite(o)&&Number.isFinite(c)&&Number.isFinite(u)&&Number.isFinite(d)))throw new RangeError(`Invalid number in "${e}`);return{year:a,month:i,day:o,hour:c,minute:u,second:d}})(Nu(n).format(t))}function mo(n){return n!==void 0&&!(n%4!=0||n%100==0&&n%400!=0)}function Un(n,t){return{standard:[31,28,31,30,31,30,31,31,30,31,30,31],leapyear:[31,29,31,30,31,30,31,31,30,31,30,31]}[mo(n)?"leapyear":"standard"][t-1]}function fo(n){const t=[m(n,Ht),m(n,Ft),m(n,re),m(n,Gt),m(n,zt),m(n,Yt),m(n,kt),m(n,jt),m(n,Wt),m(n,ie)];for(let e=0;e<t.length;e++){const r=t[e];if(r!==0)return r<0?-1:1}return 0}function Yo(n){const t=["years","months","weeks","days"];for(let e=0;e<t.length;e++){const r=n[t[e]];if(r!==0)return r<0?-1:1}return 0}function Qu(n){const t=Yo(n.date);return t!==0?t:n.time.sign()}function Nn(n,t){let e=n,r=t;if(!Number.isFinite(e)||!Number.isFinite(r))throw new RangeError("infinity is out of range");return r-=1,e+=Math.floor(r/12),r%=12,r<0&&(r+=12),r+=1,{year:e,month:r}}function se(n,t,e){let r=n,i=t,o=e;if(!Number.isFinite(o))throw new RangeError("infinity is out of range");({year:r,month:i}=Nn(r,i));const a=146097;if(Math.abs(o)>a){const u=Math.trunc(o/a);r+=400*u,o-=u*a}let s=0,c=i>2?r:r-1;for(;s=mo(c)?366:365,o<-s;)r-=1,c-=1,o+=s;for(c+=1;s=mo(c)?366:365,o>s;)r+=1,c+=1,o-=s;for(;o<1;)({year:r,month:i}=Nn(r,i-1)),o+=Un(r,i);for(;o>Un(r,i);)o-=Un(r,i),{year:r,month:i}=Nn(r,i+1);return{year:r,month:i,day:o}}function di(n,t,e,r,i,o,a,s,c){const u=pn(r,i,o,a,s,c);return j(se(n,t,e+u.deltaDays),u)}function pn(n,t,e,r,i,o){let a,s=n,c=t,u=e,d=r,l=i,f=o;({div:a,mod:f}=or(f,3)),l+=a,f<0&&(l-=1,f+=1e3),{div:a,mod:l}=or(l,3),d+=a,l<0&&(d-=1,l+=1e3),u+=Math.trunc(d/1e3),d%=1e3,d<0&&(u-=1,d+=1e3),c+=Math.trunc(u/60),u%=60,u<0&&(c-=1,u+=60),s+=Math.trunc(c/60),c%=60,c<0&&(s-=1,c+=60);let g=Math.trunc(s/24);return s%=24,s<0&&(g-=1,s+=24),g+=0,s+=0,c+=0,u+=0,d+=0,l+=0,f+=0,{deltaDays:g,hour:s,minute:c,second:u,millisecond:d,microsecond:l,nanosecond:f}}function K0(n,t){const e=Ct(n,0);if(Yo(e)===0)return n.days;const r=m(t,N),i=fe(m(t,b),r,e,"constrain"),o=Gn(r.year,r.month-1,r.day),a=Gn(i.year,i.month-1,i.day)-o;return n.days+a}function ce(n){return new(At("%Temporal.Duration%"))(-m(n,Ht),-m(n,Ft),-m(n,re),-m(n,Gt),-m(n,zt),-m(n,Yt),-m(n,kt),-m(n,jt),-m(n,Wt),-m(n,ie))}function Bt(n,t,e){return Math.min(e,Math.max(t,n))}function Ju(n,t,e){const r=Bt(t,1,12);return{year:n,month:r,day:Bt(e,1,Un(n,r))}}function Tt(n,t,e){if(n<t||n>e)throw new RangeError(`value out of range: ${t} <= ${n} <= ${e}`)}function Hn(n,t,e){Tt(t,1,12),Tt(e,1,Un(n,t))}function Bn(n){Fn(j(n,{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}))}function ko(n,t,e,r,i,o){Tt(n,0,23),Tt(t,0,59),Tt(e,0,59),Tt(r,0,999),Tt(i,0,999),Tt(o,0,999)}function ks(n,t,e,r,i,o,a,s,c){Hn(n,t,e),ko(r,i,o,a,s,c)}function Fn(n){const t=Dt(n);(h.lessThan(t,ah)||h.greaterThan(t,sh))&&Ge(t)}function Qa(n){Dt(n)}function Ge(n){if(h.lessThan(n,oi)||h.greaterThan(n,gr))throw new RangeError("date/time value is outside of supported range")}function js({year:n,month:t}){Tt(n,$0,H0),n===$0?Tt(t,4,12):n===H0&&Tt(t,1,9)}function jo(n,t,e,r,i,o,a,s,c,u){let d=0;const l=[n,t,e,r,i,o,a,s,c,u];for(let E=0;E<l.length;E++){const w=l[E];if(w===1/0||w===-1/0)throw new RangeError("infinite values not allowed as duration fields");if(w!==0){const S=w<0?-1:1;if(d!==0&&S!==d)throw new RangeError("mixed-sign values not allowed as duration fields");d=S}}if(Math.abs(n)>=2**32||Math.abs(t)>=2**32||Math.abs(e)>=2**32)throw new RangeError("years, months, and weeks must be < 2³²");const f=or(s,3),g=or(c,6),p=or(u,9),y=or(1e6*f.mod+1e3*g.mod+p.mod,9).div,_=86400*r+3600*i+60*o+a+f.div+g.div+p.div+y;if(!Number.isSafeInteger(_))throw new RangeError("total of duration time units cannot exceed 9007199254740991.999999999 s")}function rr(n){return{date:{years:m(n,Ht),months:m(n,Ft),weeks:m(n,re),days:m(n,Gt)},time:F.fromComponents(m(n,zt),m(n,Yt),m(n,kt),m(n,jt),m(n,Wt),m(n,ie))}}function Ue(n){const t=F.fromComponents(m(n,zt),m(n,Yt),m(n,kt),m(n,jt),m(n,Wt),m(n,ie)).add24HourDays(m(n,Gt));return{date:{years:m(n,Ht),months:m(n,Ft),weeks:m(n,re),days:0},time:t}}function td(n){const t=Ue(n),e=Math.trunc(t.time.sec/86400);return jo(t.date.years,t.date.months,t.date.weeks,e,0,0,0,0,0,0),{...t.date,days:e}}function _e(n,t){const e=n.time.sign();let r=n.time.abs().subsec,i=0,o=0,a=n.time.abs().sec,s=0,c=0,u=0;switch(t){case"year":case"month":case"week":case"day":i=Math.trunc(r/1e3),r%=1e3,o=Math.trunc(i/1e3),i%=1e3,a+=Math.trunc(o/1e3),o%=1e3,s=Math.trunc(a/60),a%=60,c=Math.trunc(s/60),s%=60,u=Math.trunc(c/24),c%=24;break;case"hour":i=Math.trunc(r/1e3),r%=1e3,o=Math.trunc(i/1e3),i%=1e3,a+=Math.trunc(o/1e3),o%=1e3,s=Math.trunc(a/60),a%=60,c=Math.trunc(s/60),s%=60;break;case"minute":i=Math.trunc(r/1e3),r%=1e3,o=Math.trunc(i/1e3),i%=1e3,a+=Math.trunc(o/1e3),o%=1e3,s=Math.trunc(a/60),a%=60;break;case"second":i=Math.trunc(r/1e3),r%=1e3,o=Math.trunc(i/1e3),i%=1e3,a+=Math.trunc(o/1e3),o%=1e3;break;case"millisecond":i=Math.trunc(r/1e3),r%=1e3,o=pa(a,3,Math.trunc(i/1e3)),i%=1e3,a=0;break;case"microsecond":i=pa(a,6,Math.trunc(r/1e3)),r%=1e3,a=0;break;case"nanosecond":r=pa(a,9,r),a=0}return new(At("%Temporal.Duration%"))(n.date.years,n.date.months,n.date.weeks,n.date.days+e*u,e*c,e*s,e*a,e*o,e*i,e*r)}function on(n,t){return Yo(n),t.sign(),{date:n,time:t}}function Gn(n,t,e){return zs({isoDate:{year:n,month:t+1,day:e},time:{hour:0,minute:0,second:0,millisecond:0}})/bn}function lr({year:n,month:t,day:e}){if(Math.abs(Gn(n,t-1,e))>1e8)throw new RangeError("date/time value is outside the supported range")}function Ws(n,t){const e=t.hour-n.hour,r=t.minute-n.minute,i=t.second-n.second,o=t.millisecond-n.millisecond,a=t.microsecond-n.microsecond,s=t.nanosecond-n.nanosecond;return F.fromComponents(e,r,i,o,a,s)}function Bs(n,t,e,r,i){let o=F.fromEpochNsDiff(t,n);return o=go(o,e,r,i),on({years:0,months:0,weeks:0,days:0},o)}function ed(n,t,e,r){Qa(n),Qa(t);let i=Ws(n.time,t.time);const o=i.sign(),a=ze(n.isoDate,t.isoDate);let s=t.isoDate;a===o&&(s=se(s.year,s.month,s.day+o),i=i.add24HourDays(-o));const c=rn("day",r),u=Ri(e,n.isoDate,s,c);return r!==c&&(i=i.add24HourDays(u.days),u.days=0),on(u,i)}function nd(n,t,e,r,i){const o=h.subtract(t,n);if(h.equal(o,me))return{date:{years:0,months:0,weeks:0,days:0},time:F.ZERO};const a=h.lessThan(o,me)?-1:1,s=Te(e,n),c=Te(e,t);let u,d=0,l=a===1?2:1,f=Ws(s.time,c.time);for(f.sign()===-a&&d++;d<=l;d++){u=j(se(c.isoDate.year,c.isoDate.month,c.isoDate.day-d*a),s.time);const p=Ot(e,u,"compatible");if(f=F.fromEpochNsDiff(t,p),f.sign()!==-a)break}const g=rn("day",i);return on(Ri(r,s.isoDate,u.isoDate,g),f)}function rd(n,t,e,r,i,o,a,s,c){let u,d,l,f,g=t;switch(s){case"year":{const $=_n(g.date.years,a,"trunc");u=$,d=$+a*n,l={years:u,months:0,weeks:0,days:0},f={...l,years:d};break}case"month":{const $=_n(g.date.months,a,"trunc");u=$,d=$+a*n,l=Ct(g.date,0,0,u),f=Ct(g.date,0,0,d);break}case"week":{const $=Ct(g.date,0,0),lt=fe(o,r.isoDate,$,"constrain"),gt=Ri(o,lt,se(lt.year,lt.month,lt.day+g.date.days),"week"),Mt=_n(g.date.weeks+gt.weeks,a,"trunc");u=Mt,d=Mt+a*n,l=Ct(g.date,0,u),f=Ct(g.date,0,d);break}case"day":{const $=_n(g.date.days,a,"trunc");u=$,d=$+a*n,l=Ct(g.date,u),f=Ct(g.date,d);break}}const p=fe(o,r.isoDate,l,"constrain"),y=fe(o,r.isoDate,f,"constrain");let _,E;const w=j(p,r.time),S=j(y,r.time);i?(_=Ot(i,w,"compatible"),E=Ot(i,S,"compatible")):(_=Dt(w),E=Dt(S));const D=F.fromEpochNsDiff(e,_),R=F.fromEpochNsDiff(E,_),G=Po(c,n<0?"negative":"positive"),Y=D.add(D).abs().subtract(R.abs()).sign(),q=Math.abs(u)/a%2==0,L=D.isZero()?Math.abs(u):D.cmp(R)?Uo(Math.abs(u),Math.abs(d),Y,q,G):Math.abs(d),J=new F(h.add(h.multiply(R.totalNs,h.BigInt(u)),h.multiply(D.totalNs,h.BigInt(a*n)))).fdiv(R.totalNs),W=L===Math.abs(d);return g={date:W?f:l,time:F.ZERO},{nudgeResult:{duration:g,nudgedEpochNs:W?E:_,didExpandCalendarUnit:W},total:J}}function Wo(n,t,e,r,i,o,a,s,c){let u=n;const d=Oe(s)||r&&s==="day",l=Qu(u)<0?-1:1;let f;return d?{nudgeResult:f}=rd(l,u,t,e,r,i,a,s,c):f=r?(function(g,p,y,_,E,w,S,D){let R=p;const G=fe(E,y.isoDate,R.date,"constrain"),Y=j(G,y.time),q=j(se(G.year,G.month,G.day+g),y.time),L=Ot(_,Y,"compatible"),J=Ot(_,q,"compatible"),W=F.fromEpochNsDiff(J,L);if(W.sign()!==g)throw new RangeError("time zone returned inconsistent Instants");const $=h.BigInt(yr[S]*w);let lt=R.time.round($,D);const gt=lt.subtract(W),Mt=gt.sign()!==-g;let ue,de;return Mt?(ue=g,lt=gt.round($,D),de=lt.addToEpochNs(J)):(ue=0,de=lt.addToEpochNs(L)),{duration:on(Ct(R.date,R.date.days+ue),lt),nudgedEpochNs:de,didExpandCalendarUnit:Mt}})(l,u,e,r,i,a,s,c):(function(g,p,y,_,E,w){let S=g;const D=S.time.add24HourDays(S.date.days),R=D.round(h.BigInt(_*yr[E]),w),G=R.subtract(D),{quotient:Y}=D.divmod(so),{quotient:q}=R.divmod(so),L=Math.sign(q-Y)===D.sign(),J=G.addToEpochNs(p);let W=0,$=R;return Je(y)==="date"&&(W=q,$=R.add(F.fromComponents(24*-q,0,0,0,0,0))),{duration:{date:Ct(S.date,W),time:$},nudgedEpochNs:J,didExpandCalendarUnit:L}})(u,t,o,a,s,c),u=f.duration,f.didExpandCalendarUnit&&s!=="week"&&(u=(function(g,p,y,_,E,w,S,D){let R=p;if(D===S)return R;const G=Kr.indexOf(S);for(let Y=Kr.indexOf(D)-1;Y>=G;Y--){const q=Kr[Y];if(q==="week"&&S!=="week")continue;let L;switch(q){case"year":L={years:R.date.years+g,months:0,weeks:0,days:0};break;case"month":{const $=R.date.months+g;L=Ct(R.date,0,0,$);break}case"week":{const $=R.date.weeks+g;L=Ct(R.date,0,$);break}}const J=j(fe(w,_.isoDate,L,"constrain"),_.time);let W;if(W=E?Ot(E,J,"compatible"):Dt(J),oo(y,W)===-g)break;R={date:L,time:F.ZERO}}return R})(l,u,f.nudgedEpochNs,e,r,i,o,rn(s,"day"))),u}function Q0(n,t,e,r,i,o){return Oe(o)||r&&o==="day"?rd(Qu(n)<0?-1:1,n,t,e,r,i,1,o,"trunc").total:ti(n.time.add24HourDays(n.date.days),o)}function id(n,t,e,r,i,o,a){if(vr(n,t)==0)return{date:{years:0,months:0,weeks:0,days:0},time:F.ZERO};Fn(n),Fn(t);const s=ed(n,t,e,r);return o==="nanosecond"&&i===1?s:Wo(s,Dt(t),n,null,e,r,i,o,a)}function od(n,t,e,r,i,o,a,s){if(Je(i)==="time")return Bs(n,t,o,a,s);const c=nd(n,t,e,r,i);return a==="nanosecond"&&o===1?c:Wo(c,t,Te(e,n),e,r,i,o,a,s)}function xr(n,t,e,r,i,o){const a=pr.reduce(((g,p)=>{const y=p[0],_=p[1],E=p[2];return e!=="datetime"&&E!==e||r.includes(_)||g.push(_,y),g}),[]);let s=ae(t,"largestUnit",e,"auto");if(r.includes(s))throw new RangeError(`largestUnit must be one of ${a.join(", ")}, not ${s}`);const c=Dr(t);let u=Ae(t,"trunc");n==="since"&&(u=(function(g){switch(g){case"ceil":return"floor";case"floor":return"ceil";case"halfCeil":return"halfFloor";case"halfFloor":return"halfCeil";default:return g}})(u));const d=ae(t,"smallestUnit",e,i);if(r.includes(d))throw new RangeError(`smallestUnit must be one of ${a.join(", ")}, not ${d}`);const l=rn(o,d);if(s==="auto"&&(s=l),rn(s,d)!==s)throw new RangeError(`largestUnit ${s} cannot be smaller than smallestUnit ${d}`);const f={hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[d];return f!==void 0&&Ar(c,f,!1),{largestUnit:s,roundingIncrement:c,roundingMode:u,smallestUnit:d}}function J0(n,t,e,r){const i=zr(e),o=xr(n,I(r),"time",[],"nanosecond","second");let a=_e(Bs(m(t,C),m(i,C),o.roundingIncrement,o.smallestUnit,o.roundingMode),o.largestUnit);return n==="since"&&(a=ce(a)),a}function tc(n,t,e,r){const i=Fr(e),o=m(t,b),a=m(i,b);if(!Fe(o,a))throw new RangeError(`cannot compute difference between dates of ${o} and ${a} calendars`);const s=xr(n,I(r),"date",[],"day","day"),c=At("%Temporal.Duration%"),u=m(t,N),d=m(i,N);if(ze(u,d)===0)return new c;let l={date:Ri(o,u,d,s.largestUnit),time:F.ZERO};if(s.smallestUnit!=="day"||s.roundingIncrement!==1){const g=j(u,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});l=Wo(l,Dt(j(d,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0})),g,null,o,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode)}let f=_e(l,"day");return n==="since"&&(f=ce(f)),f}function ec(n,t,e,r){const i=Gr(e),o=m(t,b),a=m(i,b);if(!Fe(o,a))throw new RangeError(`cannot compute difference between dates of ${o} and ${a} calendars`);const s=xr(n,I(r),"datetime",[],"nanosecond","day"),c=At("%Temporal.Duration%"),u=m(t,rt),d=m(i,rt);if(vr(u,d)===0)return new c;let l=_e(id(u,d,o,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode),s.largestUnit);return n==="since"&&(l=ce(l)),l}function nc(n,t,e,r){const i=yn(e),o=xr(n,I(r),"time",[],"nanosecond","hour");let a=Ws(m(t,st),m(i,st));a=go(a,o.roundingIncrement,o.smallestUnit,o.roundingMode);let s=_e(on({years:0,months:0,weeks:0,days:0},a),o.largestUnit);return n==="since"&&(s=ce(s)),s}function rc(n,t,e,r){const i=Yr(e),o=m(t,b),a=m(i,b);if(!Fe(o,a))throw new RangeError(`cannot compute difference between months of ${o} and ${a} calendars`);const s=xr(n,I(r),"date",["week","day"],"month","year"),c=At("%Temporal.Duration%");if(ze(m(t,N),m(i,N))==0)return new c;const u=Xt(o,m(t,N),"year-month");u.day=1;const d=Rn(o,u,"constrain"),l=Xt(o,m(i,N),"year-month");l.day=1;const f=Rn(o,l,"constrain");let g={date:Ct(Ri(o,d,f,s.largestUnit),0,0),time:F.ZERO};if(s.smallestUnit!=="month"||s.roundingIncrement!==1){const y=j(d,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});g=Wo(g,Dt(j(f,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0})),y,null,o,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode)}let p=_e(g,"day");return n==="since"&&(p=ce(p)),p}function ic(n,t,e,r){const i=kr(e),o=m(t,b),a=m(i,b);if(!Fe(o,a))throw new RangeError(`cannot compute difference between dates of ${o} and ${a} calendars`);const s=xr(n,I(r),"datetime",[],"nanosecond","hour"),c=m(t,C),u=m(i,C),d=At("%Temporal.Duration%");let l;if(Je(s.largestUnit)!=="date")l=_e(Bs(c,u,s.roundingIncrement,s.smallestUnit,s.roundingMode),s.largestUnit);else{const f=m(t,V);if(!Bu(f,m(i,V)))throw new RangeError("When calculating difference between time zones, largestUnit must be 'hours' or smaller because day lengths can vary between time zones due to DST or time zone offset changes.");if(h.equal(c,u))return new d;l=_e(od(c,u,f,o,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode),"hour")}return n==="since"&&(l=ce(l)),l}function _r({hour:n,minute:t,second:e,millisecond:r,microsecond:i,nanosecond:o},a){let s=e,c=o;return s+=a.sec,c+=a.subsec,pn(n,t,s,r,i,c)}function Ja(n,t){const e=t.addToEpochNs(n);return Ge(e),e}function jr(n,t,e,r,i="constrain"){if(Yo(r.date)===0)return Ja(n,r.time);const o=Te(t,n);return Ja(Ot(t,j(fe(e,o.isoDate,r.date,i),o.time),"compatible"),r.time)}function oc(n,t,e){let r=Ee(e);n==="subtract"&&(r=ce(r));const i=rn(Qe(t),Qe(r));if(Oe(i))throw new RangeError("For years, months, or weeks arithmetic, use date arithmetic relative to a starting point");const o=Ue(t),a=Ue(r);return _e(on({years:0,months:0,weeks:0,days:0},o.time.add(a.time)),i)}function ac(n,t,e){let r=Ee(e);n==="subtract"&&(r=ce(r));const i=Qe(r);if(Je(i)==="date")throw new RangeError(`Duration field ${i} not supported by Temporal.Instant. Try Temporal.ZonedDateTime instead.`);const o=Ue(r);return Pe(Ja(m(t,C),o.time))}function sc(n,t,e,r){const i=m(t,b);let o=Ee(e);n==="subtract"&&(o=ce(o));const a=td(o),s=k(I(r));return Vt(fe(i,m(t,N),a,s),i)}function cc(n,t,e,r){let i=Ee(e);n==="subtract"&&(i=ce(i));const o=k(I(r)),a=m(t,b),s=Ue(i),c=m(t,rt),u=_r(c.time,s.time),d=Ct(s.date,u.deltaDays);return jo(d.years,d.months,d.weeks,d.days,0,0,0,0,0,0),ye(j(fe(a,c.isoDate,d,o),u),a)}function uc(n,t,e){let r=Ee(e);n==="subtract"&&(r=ce(r));const i=Ue(r),{hour:o,minute:a,second:s,millisecond:c,microsecond:u,nanosecond:d}=_r(m(t,st),i.time);return en(Go(o,a,s,c,u,d,"reject"))}function dc(n,t,e,r){let i=Ee(e);n==="subtract"&&(i=ce(i));const o=k(I(r)),a=fo(i),s=m(t,b),c=Xt(s,m(t,N),"year-month");c.day=1;let u=Rn(s,c,"constrain");if(a<0){const l=fe(s,u,{months:1},"constrain");u=se(l.year,l.month,l.day-1)}const d=td(i);return Bn(u),dr(si(s,Xt(s,fe(s,u,d,o),"year-month"),o),s)}function lc(n,t,e,r){let i=Ee(e);n==="subtract"&&(i=ce(i));const o=k(I(r)),a=m(t,V),s=m(t,b),c=rr(i);return xt(jr(m(t,C),a,s,c,o),a,s)}function _n(n,t,e){const r=Math.trunc(n/t),i=n%t,o=n<0?"negative":"positive",a=Math.abs(r),s=a+1,c=oe(Math.abs(2*i)-t),u=a%2==0,d=Po(e,o),l=i===0?a:Uo(a,s,c,u,d);return t*(o==="positive"?l:-l)}function ts(n,t,e,r){const i=yr[e]*t;return(function(o,a,s){const c=Ke(o),u=Ke(a),d=h.divide(c,u),l=h.remainder(c,u),f=Po(s,"positive");let g,p;h.lessThan(c,me)?(g=h.subtract(d,ii),p=d):(g=d,p=h.add(d,ii));const y=oo(Cn(h.multiply(l,$s)),u)*(h.lessThan(c,me)?-1:1)+0,_=h.equal(l,me)?d:Uo(g,p,y,gu(g),f);return h.multiply(_,u)})(n,h.BigInt(i),r)}function es(n,t,e,r){Qa(n);const{year:i,month:o,day:a}=n.isoDate,s=ns(n.time,t,e,r);return j(se(i,o,a+s.deltaDays),s)}function ns({hour:n,minute:t,second:e,millisecond:r,microsecond:i,nanosecond:o},a,s,c){let u;switch(s){case"day":case"hour":u=1e3*(1e3*(1e3*(60*(60*n+t)+e)+r)+i)+o;break;case"minute":u=1e3*(1e3*(1e3*(60*t+e)+r)+i)+o;break;case"second":u=1e3*(1e3*(1e3*e+r)+i)+o;break;case"millisecond":u=1e3*(1e3*r+i)+o;break;case"microsecond":u=1e3*i+o;break;case"nanosecond":u=o}const d=yr[s],l=_n(u,d*a,c)/d;switch(s){case"day":return{deltaDays:l,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0};case"hour":return pn(l,0,0,0,0,0);case"minute":return pn(n,l,0,0,0,0);case"second":return pn(n,t,l,0,0,0);case"millisecond":return pn(n,t,e,l,0,0);case"microsecond":return pn(n,t,e,r,l,0);case"nanosecond":return pn(n,t,e,r,i,l);default:throw new Error(`Invalid unit ${s}`)}}function go(n,t,e,r){const i=yr[e];return n.round(h.BigInt(i*t),r)}function ti(n,t){const e=yr[t];return n.fdiv(h.BigInt(e))}function ze(n,t){return n.year!==t.year?oe(n.year-t.year):n.month!==t.month?oe(n.month-t.month):n.day!==t.day?oe(n.day-t.day):0}function rs(n,t){return n.hour!==t.hour?oe(n.hour-t.hour):n.minute!==t.minute?oe(n.minute-t.minute):n.second!==t.second?oe(n.second-t.second):n.millisecond!==t.millisecond?oe(n.millisecond-t.millisecond):n.microsecond!==t.microsecond?oe(n.microsecond-t.microsecond):n.nanosecond!==t.nanosecond?oe(n.nanosecond-t.nanosecond):0}function vr(n,t){const e=ze(n.isoDate,t.isoDate);return e!==0?e:rs(n.time,t.time)}function ad(n){const t=po(n);return globalThis.BigInt!==void 0?globalThis.BigInt(t.toString(10)):t}function we(n,t){const e=Ke(n),{quotient:r,remainder:i}=$r(e,yi);let o=h.toNumber(r);return t==="floor"&&h.toNumber(i)<0&&(o-=1),t==="ceil"&&h.toNumber(i)>0&&(o+=1),o}function $e(n){if(!Number.isInteger(n))throw new RangeError("epoch milliseconds must be an integer");return h.multiply(h.BigInt(n),yi)}function po(n){let t=n;if(typeof n=="object"){const e=n[Symbol.toPrimitive];e&&typeof e=="function"&&(t=e.call(n,"number"))}if(typeof t=="number")throw new TypeError("cannot convert number to bigint");return typeof t=="bigint"?h.BigInt(t.toString(10)):h.BigInt(t)}const is=(()=>{let n=h.BigInt(Date.now()%1e6);return()=>{const t=Date.now(),e=h.BigInt(t),r=h.add($e(t),n);return n=h.remainder(e,yi),h.greaterThan(r,gr)?gr:h.lessThan(r,oi)?oi:r}})();function Or(){return new Intl.DateTimeFormat().resolvedOptions().timeZone}function oe(n){return n<0?-1:n>0?1:n}function I(n){if(n===void 0)return Object.create(null);if(ct(n)&&n!==null)return n;throw new TypeError("Options parameter must be an object, not "+(n===null?"null":typeof n))}function zn(n,t){const e=Object.create(null);return e[n]=t,e}function an(n,t,e,r){let i=n[t];if(i!==void 0){if(i=Ho(i),!e.includes(i))throw new RangeError(`${t} must be one of ${e.join(", ")}, not ${i}`);return i}if(r===un)throw new RangeError(`${t} option is required`);return r}function Qt(n){const t=li(n);if(!uh.includes(li(t)))throw new RangeError(`invalid calendar identifier ${t}`);switch(t){case"ethiopic-amete-alem":return"ethioaa";case"islamicc":return"islamic-civil"}return t}function li(n){let t="";for(let e=0;e<n.length;e++){const r=n.charCodeAt(e);t+=r>=65&&r<=90?String.fromCharCode(r+32):String.fromCharCode(r)}return t}function An(n){throw new TypeError(`Do not use built-in arithmetic operators with Temporal objects. When comparing, use ${n==="PlainMonthDay"?"Temporal.PlainDate.compare(obj1.toPlainDate(year), obj2.toPlainDate(year))":`Temporal.${n}.compare(obj1, obj2)`}, not obj1 > obj2. When coercing to strings, use \`\${obj}\` or String(obj), not '' + obj. When coercing to numbers, use properties or methods of the object, not \`+obj\`. When concatenating with strings, use \`\${str}\${obj}\` or str.concat(obj), not str + obj. In React, coerce to a string before rendering a Temporal object.`)}const ph=new RegExp(`^${xu.source}$`),yh=new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])(?::?([0-5][0-9])(?:[.,](\d{1,9}))?)?)?/.source}$`);function sd(n,t,e,r=n(t),i=n(e)){let o=t,a=e,s=r,c=i;for(;a-o>1;){let u=Math.trunc((o+a)/2);const d=n(u);d===s?(o=u,s=d):d===c&&(a=u,c=d)}return a}function cd(n){return[...n]}function ud(n,t){if(n!=="gregory"&&n!=="iso8601")return;const e=xi[n];let r=t.year;const{dayOfWeek:i,dayOfYear:o,daysInYear:a}=e.isoToDate(t,{dayOfWeek:!0,dayOfYear:!0,daysInYear:!0}),s=e.getFirstDayOfWeek(),c=e.getMinimalDaysInFirstWeek();let u=(i+7-s)%7,d=(i-o+7001-s)%7,l=Math.floor((o-1+d)/7);if(7-d>=c&&++l,l==0)l=(function(f,g,p,y){let _=(y-f-p+1)%7;_<0&&(_+=7);let E=Math.floor((p+_-1)/7);return 7-_>=g&&++E,E})(s,c,o+e.isoToDate(e.dateAdd(t,{years:-1},"constrain"),{daysInYear:!0}).daysInYear,i),r--;else if(o>=a-5){let f=(u+a-o)%7;f<0&&(f+=7),6-f>=c&&o+7-u>a&&(l=1,r++)}return{week:l,year:r}}function hc(n,t,e,r,i){if(t!==i.year){if(n*(t-i.year)>0)return!0}else if(e!==i.month){if(n*(e-i.month)>0)return!0}else if(r!==i.day&&n*(r-i.day)>0)return!0;return!1}const xi={};function Yn(n){if(!n.startsWith("M"))throw new RangeError(`Invalid month code: ${n}.  Month codes must start with M.`);const t=+n.slice(1);if(Number.isNaN(t))throw new RangeError(`Invalid month code: ${n}`);return t}function He(n,t=!1){return`M${`${n}`.padStart(2,"0")}${t?"L":""}`}function Vs(n,t=void 0,e=12){let{month:r,monthCode:i}=n;if(i===void 0){if(r===void 0)throw new TypeError("Either month or monthCode are required");t==="reject"&&Tt(r,1,e),t==="constrain"&&(r=Bt(r,1,e)),i=He(r)}else{const o=Yn(i);if(i!==He(o))throw new RangeError(`Invalid month code: ${i}`);if(r!==void 0&&r!==o)throw new RangeError(`monthCode ${i} and month ${r} must match if both are present`);if(r=o,r<1||r>e)throw new RangeError(`Invalid monthCode: ${i}`)}return{...n,month:r,monthCode:i}}xi.iso8601={resolveFields(n,t){if((t==="date"||t==="year-month")&&n.year===void 0)throw new TypeError("year is required");if((t==="date"||t==="month-day")&&n.day===void 0)throw new TypeError("day is required");Object.assign(n,Vs(n))},dateToISO:(n,t)=>Qr(n.year,n.month,n.day,t),monthDayToISOReferenceDate(n,t){const{month:e,day:r}=Qr(n.year??1972,n.month,n.day,t);return{month:e,day:r,year:1972}},extraFields:()=>[],fieldKeysToIgnore(n){const t=new Set;for(let e=0;e<n.length;e++){const r=n[e];t.add(r),r==="month"?t.add("monthCode"):r==="monthCode"&&t.add("month")}return cd(t)},dateAdd(n,{years:t=0,months:e=0,weeks:r=0,days:i=0},o){let{year:a,month:s,day:c}=n;return a+=t,s+=e,{year:a,month:s}=Nn(a,s),{year:a,month:s,day:c}=Qr(a,s,c,o),c+=i+7*r,se(a,s,c)},dateUntil(n,t,e){const r=-ze(n,t);if(r===0)return{years:0,months:0,weeks:0,days:0};let i,o=0,a=0;if(e==="year"||e==="month"){let d=t.year-n.year;for(d!==0&&(d-=r);!hc(r,n.year+d,n.month,n.day,t);)o=d,d+=r;let l=r;for(i=Nn(n.year+o,n.month+l);!hc(r,i.year,i.month,n.day,t);)a=l,l+=r,i=Nn(i.year,i.month+r);e==="month"&&(a+=12*o,o=0)}i=Nn(n.year+o,n.month+a);const s=Ju(i.year,i.month,n.day);let c=0,u=Gn(t.year,t.month-1,t.day)-Gn(s.year,s.month-1,s.day);return e==="week"&&(c=Math.trunc(u/7),u%=7),{years:o,months:a,weeks:c,days:u}},isoToDate({year:n,month:t,day:e},r){const i={era:void 0,eraYear:void 0,year:n,month:t,day:e,daysInWeek:7,monthsInYear:12};if(r.monthCode&&(i.monthCode=He(t)),r.dayOfWeek){const o=t+(t<3?10:-2),a=n-(t<3?1:0),s=Math.floor(a/100),c=a-100*s,u=(e+Math.floor(2.6*o-.2)+(c+Math.floor(c/4))+(Math.floor(s/4)-2*s))%7;i.dayOfWeek=u+(u<=0?7:0)}if(r.dayOfYear){let o=e;for(let a=t-1;a>0;a--)o+=Un(n,a);i.dayOfYear=o}return r.weekOfYear&&(i.weekOfYear=ud("iso8601",{year:n,month:t,day:e})),r.daysInMonth&&(i.daysInMonth=Un(n,t)),(r.daysInYear||r.inLeapYear)&&(i.inLeapYear=mo(n),i.daysInYear=i.inLeapYear?366:365),i},getFirstDayOfWeek:()=>1,getMinimalDaysInFirstWeek:()=>4};class Et{constructor(t){if(this.map=new Map,this.calls=0,this.hits=0,this.misses=0,t!==void 0){let e=0;for(const r of t.map.entries()){if(++e>Et.MAX_CACHE_ENTRIES)break;this.map.set(...r)}}}get(t){const e=this.map.get(t);return e&&(this.hits++,this.report()),this.calls++,e}set(t,e){this.map.set(t,e),this.misses++,this.report()}report(){}setObject(t){if(Et.objectMap.get(t))throw new RangeError("object already cached");Et.objectMap.set(t,this),this.report()}static getCacheForObject(t){let e=Et.objectMap.get(t);return e||(e=new Et,Et.objectMap.set(t,e)),e}}function dd({isoYear:n,isoMonth:t,isoDay:e}){return`${Mi(n)}-${ge(t)}-${ge(e)}T00:00Z`}function va(n,t){return{years:n.year-t.year,months:n.month-t.month,days:n.day-t.day}}Et.objectMap=new WeakMap,Et.MAX_CACHE_ENTRIES=1e3;class Vn{constructor(){this.eras=[],this.hasEra=!1,this.erasBeginMidYear=!1}getFormatter(){return this.formatter===void 0&&(this.formatter=new Intl.DateTimeFormat(`en-US-u-ca-${this.id}`,{day:"numeric",month:"numeric",year:"numeric",era:"short",timeZone:"UTC"})),this.formatter}getCalendarParts(t){let e=this.getFormatter(),r=new Date(t);if(t==="-271821-04-19T00:00Z"){const i=e.resolvedOptions();e=new Intl.DateTimeFormat(i.locale,{...i,timeZone:"Etc/GMT+1"}),r=new Date("-271821-04-20T00:00Z")}try{return e.formatToParts(r)}catch{throw new RangeError(`Invalid ISO date: ${t}`)}}isoToCalendarDate(t,e){const{year:r,month:i,day:o}=t,a=JSON.stringify({func:"isoToCalendarDate",isoYear:r,isoMonth:i,isoDay:o,id:this.id}),s=e.get(a);if(s)return s;const c=dd({isoYear:r,isoMonth:i,isoDay:o}),u=this.getCalendarParts(c),d={};for(let f=0;f<u.length;f++){const{type:g,value:p}=u[f];if(g!=="year"&&g!=="relatedYear"||(this.hasEra?d.eraYear=+p:d.year=+p),g==="month"){const y=/^([0-9]*)(.*?)$/.exec(p);if(!y||y.length!=3||!y[1]&&!y[2])throw new RangeError(`Unexpected month: ${p}`);if(d.month=y[1]?+y[1]:1,d.month<1)throw new RangeError(`Invalid month ${p} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10527)`);if(d.month>13)throw new RangeError(`Invalid month ${p} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);y[2]&&(d.monthExtra=y[2])}g==="day"&&(d.day=+p),this.hasEra&&g==="era"&&p!=null&&p!==""&&(d.era=p.split(" (")[0].normalize("NFD").replace(/[^-0-9 \p{L}]/gu,"").replace(/ /g,"-").toLowerCase())}if(this.hasEra&&d.eraYear===void 0)throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);if(this.hasEra){const f=this.eras.find((g=>d.era===g.genericName));f&&(d.era=f.code)}if(this.reviseIntlEra){const{era:f,eraYear:g}=this.reviseIntlEra(d,t);d.era=f,d.eraYear=g}this.checkIcuBugs&&this.checkIcuBugs(t);const l=this.adjustCalendarDate(d,e,"constrain",!0);if(l.year===void 0)throw new RangeError(`Missing year converting ${JSON.stringify(t)}`);if(l.month===void 0)throw new RangeError(`Missing month converting ${JSON.stringify(t)}`);if(l.day===void 0)throw new RangeError(`Missing day converting ${JSON.stringify(t)}`);return e.set(a,l),["constrain","reject"].forEach((f=>{const g=JSON.stringify({func:"calendarToIsoDate",year:l.year,month:l.month,day:l.day,overflow:f,id:this.id});e.set(g,t)})),l}validateCalendarDate(t){const{month:e,year:r,day:i,eraYear:o,monthCode:a,monthExtra:s}=t;if(s!==void 0)throw new RangeError("Unexpected `monthExtra` value");if(r===void 0&&o===void 0)throw new TypeError("year or eraYear is required");if(e===void 0&&a===void 0)throw new TypeError("month or monthCode is required");if(i===void 0)throw new RangeError("Missing day");if(a!==void 0){if(typeof a!="string")throw new RangeError("monthCode must be a string, not "+typeof a);if(!/^M([01]?\d)(L?)$/.test(a))throw new RangeError(`Invalid monthCode: ${a}`)}if(this.hasEra&&t.era===void 0!=(t.eraYear===void 0))throw new TypeError("properties era and eraYear must be provided together")}adjustCalendarDate(t,e=void 0,r="constrain",i=!1){if(this.calendarType==="lunisolar")throw new RangeError("Override required for lunisolar calendars");let o=t;this.validateCalendarDate(o);const a=this.monthsInYear(o,e);let{month:s,monthCode:c}=o;return{month:s,monthCode:c}=Vs(o,r,a),{...o,month:s,monthCode:c}}regulateMonthDayNaive(t,e,r){const i=this.monthsInYear(t,r);let{month:o,day:a}=t;return e==="reject"?(Tt(o,1,i),Tt(a,1,this.maximumMonthLength(t))):(o=Bt(o,1,i),a=Bt(a,1,this.maximumMonthLength({...t,month:o}))),{...t,month:o,day:a}}calendarToIsoDate(t,e="constrain",r){const i=t;let o=this.adjustCalendarDate(t,r,e,!1);o=this.regulateMonthDayNaive(o,e,r);const{year:a,month:s,day:c}=o,u=JSON.stringify({func:"calendarToIsoDate",year:a,month:s,day:c,overflow:e,id:this.id});let d,l=r.get(u);if(l||i.year!==void 0&&i.month!==void 0&&i.day!==void 0&&(i.year!==o.year||i.month!==o.month||i.day!==o.day)&&(d=JSON.stringify({func:"calendarToIsoDate",year:i.year,month:i.month,day:i.day,overflow:e,id:this.id}),l=r.get(d),l))return l;let f=this.estimateIsoDate({year:a,month:s,day:c});const g=w=>{let S=this.addDaysIso(f,w);if(o.day>this.minimumMonthLength(o)){let D=this.isoToCalendarDate(S,r);for(;D.month!==s||D.year!==a;){if(e==="reject")throw new RangeError(`day ${c} does not exist in month ${s} of year ${a}`);S=this.addDaysIso(S,-1),D=this.isoToCalendarDate(S,r)}}return S};let p=0,y=this.isoToCalendarDate(f,r),_=va(o,y);if(_.years!==0||_.months!==0||_.days!==0){const w=365*_.years+30*_.months+_.days;f=this.addDaysIso(f,w),y=this.isoToCalendarDate(f,r),_=va(o,y),_.years===0&&_.months===0?f=g(_.days):p=this.compareCalendarDates(o,y)}let E=8;for(;p;){f=this.addDaysIso(f,p*E);const w=y;y=this.isoToCalendarDate(f,r);const S=p;if(p=this.compareCalendarDates(o,y),p){if(_=va(o,y),_.years===0&&_.months===0)f=g(_.days),p=0;else if(S&&p!==S)if(E>1)E/=2;else{if(e==="reject")throw new RangeError(`Can't find ISO date from calendar date: ${JSON.stringify({...i})}`);this.compareCalendarDates(y,w)>0&&(f=this.addDaysIso(f,-1)),p=0}}}if(r.set(u,f),d&&r.set(d,f),o.year===void 0||o.month===void 0||o.day===void 0||o.monthCode===void 0||this.hasEra&&(o.era===void 0||o.eraYear===void 0))throw new RangeError("Unexpected missing property");return f}compareCalendarDates(t,e){return t.year!==e.year?oe(t.year-e.year):t.month!==e.month?oe(t.month-e.month):t.day!==e.day?oe(t.day-e.day):0}regulateDate(t,e="constrain",r){const i=this.calendarToIsoDate(t,e,r);return this.isoToCalendarDate(i,r)}addDaysIso(t,e){return se(t.year,t.month,t.day+e)}addDaysCalendar(t,e,r){const i=this.calendarToIsoDate(t,"constrain",r),o=this.addDaysIso(i,e);return this.isoToCalendarDate(o,r)}addMonthsCalendar(t,e,r,i){let o=t;const{day:a}=o;for(let s=0,c=Math.abs(e);s<c;s++){const{month:u}=o,d=o,l=e<0?-Math.max(a,this.daysInPreviousMonth(o,i)):this.daysInMonth(o,i),f=this.calendarToIsoDate(o,"constrain",i);let g=this.addDaysIso(f,l);if(o=this.isoToCalendarDate(g,i),e>0){const p=this.monthsInYear(d,i);for(;o.month-1!=u%p;)g=this.addDaysIso(g,-1),o=this.isoToCalendarDate(g,i)}o.day!==a&&(o=this.regulateDate({...o,day:a},"constrain",i))}if(r==="reject"&&o.day!==a)throw new RangeError(`Day ${a} does not exist in resulting calendar month`);return o}addCalendar(t,{years:e=0,months:r=0,weeks:i=0,days:o=0},a,s){const{year:c,day:u,monthCode:d}=t,l=this.adjustCalendarDate({year:c+e,monthCode:d,day:u},s),f=this.addMonthsCalendar(l,r,a,s),g=o+7*i;return this.addDaysCalendar(f,g,s)}untilCalendar(t,e,r,i){let o=0,a=0,s=0,c=0;switch(r){case"day":o=this.calendarDaysUntil(t,e,i);break;case"week":{const u=this.calendarDaysUntil(t,e,i);o=u%7,a=(u-o)/7;break}case"month":case"year":{const u=this.compareCalendarDates(e,t);if(!u)return{years:0,months:0,weeks:0,days:0};const d=e.year-t.year,l=e.day-t.day;if(r==="year"&&d){let p=0;e.monthCode>t.monthCode&&(p=1),e.monthCode<t.monthCode&&(p=-1),p||(p=Math.sign(l)),c=p*u<0?d-u:d}let f,g=c?this.addCalendar(t,{years:c},"constrain",i):t;do s+=u,f=g,g=this.addMonthsCalendar(f,u,"constrain",i),g.day!==t.day&&(g=this.regulateDate({...g,day:t.day},"constrain",i));while(this.compareCalendarDates(e,g)*u>=0);s-=u,o=this.calendarDaysUntil(f,e,i);break}}return{years:c,months:s,weeks:a,days:o}}daysInMonth(t,e){const{day:r}=t,i=this.maximumMonthLength(t),o=this.minimumMonthLength(t);if(o===i)return o;const a=r<=i-o?i:o,s=this.calendarToIsoDate(t,"constrain",e),c=this.addDaysIso(s,a),u=this.isoToCalendarDate(c,e),d=this.addDaysIso(c,-u.day);return this.isoToCalendarDate(d,e).day}daysInPreviousMonth(t,e){const{day:r,month:i,year:o}=t;let a={year:i>1?o:o-1,month:i,day:1};const s=i>1?i-1:this.monthsInYear(a,e);a={...a,month:s};const c=this.minimumMonthLength(a),u=this.maximumMonthLength(a);if(c===u)return u;const d=this.calendarToIsoDate(t,"constrain",e),l=this.addDaysIso(d,-r);return this.isoToCalendarDate(l,e).day}startOfCalendarYear(t){return{year:t.year,month:1,monthCode:"M01",day:1}}startOfCalendarMonth(t){return{year:t.year,month:t.month,day:1}}calendarDaysUntil(t,e,r){const i=this.calendarToIsoDate(t,"constrain",r),o=this.calendarToIsoDate(e,"constrain",r);return Gn(o.year,o.month-1,o.day)-Gn(i.year,i.month-1,i.day)}monthDaySearchStartYear(t,e){return 1972}monthDayFromFields(t,e,r){let i,o,a,s,c,{era:u,eraYear:d,year:l,month:f,monthCode:g,day:p}=t;if(f!==void 0&&l===void 0&&(!this.hasEra||u===void 0||d===void 0))throw new TypeError("when month is present, year (or era and eraYear) are required");(g===void 0||l!==void 0||this.hasEra&&d!==void 0)&&({monthCode:g,day:p}=this.isoToCalendarDate(this.calendarToIsoDate(t,e,r),r));const y={year:this.monthDaySearchStartYear(g,p),month:12,day:31},_=this.isoToCalendarDate(y,r),E=_.monthCode>g||_.monthCode===g&&_.day>=p?_.year:_.year-1;for(let w=0;w<20;w++){const S=this.adjustCalendarDate({day:p,monthCode:g,year:E-w},r),D=this.calendarToIsoDate(S,"constrain",r),R=this.isoToCalendarDate(D,r);if({year:i,month:o,day:a}=D,R.monthCode===g&&R.day===p)return{month:o,day:a,year:i};if(e==="constrain"){const G=this.maxLengthOfMonthCodeInAnyYear(R.monthCode);if(R.monthCode===g&&R.day===G&&p>G)return{month:o,day:a,year:i};(s===void 0||R.monthCode===s.monthCode&&R.day>s.day)&&(s=R,c=D)}}if(e==="constrain"&&c!==void 0)return c;throw new RangeError(`No recent ${this.id} year with monthCode ${g} and day ${p}`)}getFirstDayOfWeek(){}getMinimalDaysInFirstWeek(){}}class _h extends Vn{constructor(){super(...arguments),this.id="hebrew",this.calendarType="lunisolar",this.months={Tishri:{leap:1,regular:1,monthCode:"M01",days:30},Heshvan:{leap:2,regular:2,monthCode:"M02",days:{min:29,max:30}},Kislev:{leap:3,regular:3,monthCode:"M03",days:{min:29,max:30}},Tevet:{leap:4,regular:4,monthCode:"M04",days:29},Shevat:{leap:5,regular:5,monthCode:"M05",days:30},Adar:{leap:void 0,regular:6,monthCode:"M06",days:29},"Adar I":{leap:6,regular:void 0,monthCode:"M05L",days:30},"Adar II":{leap:7,regular:void 0,monthCode:"M06",days:29},Nisan:{leap:8,regular:7,monthCode:"M07",days:30},Iyar:{leap:9,regular:8,monthCode:"M08",days:29},Sivan:{leap:10,regular:9,monthCode:"M09",days:30},Tamuz:{leap:11,regular:10,monthCode:"M10",days:29},Av:{leap:12,regular:11,monthCode:"M11",days:30},Elul:{leap:13,regular:12,monthCode:"M12",days:29}}}inLeapYear(t){const{year:e}=t;return(7*e+1)%19<7}monthsInYear(t){return this.inLeapYear(t)?13:12}minimumMonthLength(t){return this.minMaxMonthLength(t,"min")}maximumMonthLength(t){return this.minMaxMonthLength(t,"max")}minMaxMonthLength(t,e){const{month:r,year:i}=t,o=this.getMonthCode(i,r),a=Object.entries(this.months).find((c=>c[1].monthCode===o));if(a===void 0)throw new RangeError(`unmatched Hebrew month: ${r}`);const s=a[1].days;return typeof s=="number"?s:s[e]}maxLengthOfMonthCodeInAnyYear(t){return["M04","M06","M08","M10","M12"].includes(t)?29:30}estimateIsoDate(t){const{year:e}=t;return{year:e-3760,month:1,day:1}}getMonthCode(t,e){return this.inLeapYear({year:t})?e===6?He(5,!0):He(e<6?e:e-1):He(e)}adjustCalendarDate(t,e,r="constrain",i=!1){let{year:o,month:a,monthCode:s,day:c,monthExtra:u}=t;if(o===void 0)throw new TypeError("Missing property: year");if(i){if(u){const d=this.months[u];if(!d)throw new RangeError(`Unrecognized month from formatToParts: ${u}`);a=this.inLeapYear({year:o})?d.leap:d.regular}return s=this.getMonthCode(o,a),{year:o,month:a,day:c,monthCode:s}}if(this.validateCalendarDate(t),a===void 0)if(s.endsWith("L")){if(s!=="M05L")throw new RangeError(`Hebrew leap month must have monthCode M05L, not ${s}`);if(a=6,!this.inLeapYear({year:o})){if(r==="reject")throw new RangeError(`Hebrew monthCode M05L is invalid in year ${o} which is not a leap year`);a=6,s="M06"}}else{a=Yn(s),this.inLeapYear({year:o})&&a>=6&&a++;const d=this.monthsInYear({year:o});if(a<1||a>d)throw new RangeError(`Invalid monthCode: ${s}`)}else if(r==="reject"?(Tt(a,1,this.monthsInYear({year:o})),Tt(c,1,this.maximumMonthLength({year:o,month:a}))):(a=Bt(a,1,this.monthsInYear({year:o})),c=Bt(c,1,this.maximumMonthLength({year:o,month:a}))),s===void 0)s=this.getMonthCode(o,a);else if(this.getMonthCode(o,a)!==s)throw new RangeError(`monthCode ${s} doesn't correspond to month ${a} in Hebrew year ${o}`);return{...t,day:c,month:a,monthCode:s,year:o}}}class Ir extends Vn{constructor(){super(...arguments),this.calendarType="lunar",this.DAYS_PER_ISLAMIC_YEAR=354+11/30,this.DAYS_PER_ISO_YEAR=365.2425}inLeapYear(t,e){const r={year:t.year,month:1,monthCode:"M01",day:1},i={year:t.year+1,month:1,monthCode:"M01",day:1};return this.calendarDaysUntil(r,i,e)===355}monthsInYear(){return 12}minimumMonthLength(){return 29}maximumMonthLength(){return 30}maxLengthOfMonthCodeInAnyYear(){return 30}estimateIsoDate(t){const{year:e}=this.adjustCalendarDate(t);return{year:Math.floor(e*this.DAYS_PER_ISLAMIC_YEAR/this.DAYS_PER_ISO_YEAR)+622,month:1,day:1}}}class vh extends Ir{constructor(){super(...arguments),this.id="islamic"}}class Eh extends Ir{constructor(){super(...arguments),this.id="islamic-umalqura"}}class Th extends Ir{constructor(){super(...arguments),this.id="islamic-tbla"}}class wh extends Ir{constructor(){super(...arguments),this.id="islamic-civil"}}class Sh extends Ir{constructor(){super(...arguments),this.id="islamic-rgsa"}}class bh extends Ir{constructor(){super(...arguments),this.id="islamicc"}}class Rh extends Vn{constructor(){super(...arguments),this.id="persian",this.calendarType="solar"}inLeapYear(t,e){return this.daysInMonth({year:t.year,month:12,day:1},e)===30}monthsInYear(){return 12}minimumMonthLength(t){const{month:e}=t;return e===12?29:e<=6?31:30}maximumMonthLength(t){const{month:e}=t;return e===12?30:e<=6?31:30}maxLengthOfMonthCodeInAnyYear(t){return Yn(t)<=6?31:30}estimateIsoDate(t){const{year:e}=this.adjustCalendarDate(t);return{year:e+621,month:1,day:1}}}class Dh extends Vn{constructor(){super(...arguments),this.id="indian",this.calendarType="solar",this.months={1:{length:30,month:3,day:22,leap:{length:31,month:3,day:21}},2:{length:31,month:4,day:21},3:{length:31,month:5,day:22},4:{length:31,month:6,day:22},5:{length:31,month:7,day:23},6:{length:31,month:8,day:23},7:{length:30,month:9,day:23},8:{length:30,month:10,day:23},9:{length:30,month:11,day:22},10:{length:30,month:12,day:22},11:{length:30,month:1,nextYear:!0,day:21},12:{length:30,month:2,nextYear:!0,day:20}},this.vulnerableToBceBug=new Date("0000-01-01T00:00Z").toLocaleDateString("en-US-u-ca-indian",{timeZone:"UTC"})!=="10/11/-79 Saka"}inLeapYear(t){return qs(t.year+78)}monthsInYear(){return 12}minimumMonthLength(t){return this.getMonthInfo(t).length}maximumMonthLength(t){return this.getMonthInfo(t).length}maxLengthOfMonthCodeInAnyYear(t){const e=Yn(t);let r=this.months[e];return r=r.leap??r,r.length}getMonthInfo(t){const{month:e}=t;let r=this.months[e];if(r===void 0)throw new RangeError(`Invalid month: ${e}`);return this.inLeapYear(t)&&r.leap&&(r=r.leap),r}estimateIsoDate(t){const e=this.adjustCalendarDate(t),r=this.getMonthInfo(e);return se(e.year+78+(r.nextYear?1:0),r.month,r.day+e.day-1)}checkIcuBugs(t){if(this.vulnerableToBceBug&&t.year<1)throw new RangeError(`calendar '${this.id}' is broken for ISO dates before 0001-01-01 (see https://bugs.chromium.org/p/v8/issues/detail?id=10529)`)}}function qs(n){return n%4==0&&(n%100!=0||n%400==0)}class ld extends Vn{constructor(t,e){super(),this.calendarType="solar",this.id=t,this.isoEpoch=e}inLeapYear(t){const{year:e}=this.estimateIsoDate({month:1,day:1,year:t.year});return qs(e)}monthsInYear(){return 12}minimumMonthLength(t){const{month:e}=t;return e===2?this.inLeapYear(t)?29:28:[4,6,9,11].indexOf(e)>=0?30:31}maximumMonthLength(t){return this.minimumMonthLength(t)}maxLengthOfMonthCodeInAnyYear(t){return[31,29,31,30,31,30,31,31,30,31,30,31][Yn(t)-1]}estimateIsoDate(t){const e=this.adjustCalendarDate(t);return Qr(e.year+this.isoEpoch.year,e.month+this.isoEpoch.month,e.day+this.isoEpoch.day,"constrain")}}class hd extends Vn{constructor(t,e){super(),this.hasEra=!0,this.calendarType="solar",this.id=t;const{eras:r,anchorEra:i}=(function(o){let a,s=o;if(s.length===0)throw new RangeError("Invalid era data: eras are required");if(s.length===1&&s[0].reverseOf)throw new RangeError("Invalid era data: anchor era cannot count years backwards");if(s.length===1&&!s[0].code)throw new RangeError("Invalid era data: at least one named era is required");if(s.filter((u=>u.reverseOf!=null)).length>1)throw new RangeError("Invalid era data: only one era can count years backwards");s.forEach((u=>{if(u.isAnchor||!u.anchorEpoch&&!u.reverseOf){if(a)throw new RangeError("Invalid era data: cannot have multiple anchor eras");a=u,u.anchorEpoch={year:u.hasYearZero?0:1}}else if(!u.code)throw new RangeError("If era name is blank, it must be the anchor era")})),s=s.filter((u=>u.code)),s.forEach((u=>{const{reverseOf:d}=u;if(d){const l=s.find((f=>f.code===d));if(l===void 0)throw new RangeError(`Invalid era data: unmatched reverseOf era: ${d}`);u.reverseOf=l,u.anchorEpoch=l.anchorEpoch,u.isoEpoch=l.isoEpoch}u.anchorEpoch.month===void 0&&(u.anchorEpoch.month=1),u.anchorEpoch.day===void 0&&(u.anchorEpoch.day=1)})),s.sort(((u,d)=>{if(u.reverseOf)return 1;if(d.reverseOf)return-1;if(!u.isoEpoch||!d.isoEpoch)throw new RangeError("Invalid era data: missing ISO epoch");return d.isoEpoch.year-u.isoEpoch.year}));const c=s[s.length-1].reverseOf;if(c&&c!==s[s.length-2])throw new RangeError("Invalid era data: invalid reverse-sign era");return s.forEach(((u,d)=>{u.genericName="era"+(s.length-1-d)})),{eras:s,anchorEra:a||s[0]}})(e);this.anchorEra=i,this.eras=r}inLeapYear(t){const{year:e}=this.estimateIsoDate({month:1,day:1,year:t.year});return qs(e)}monthsInYear(){return 12}minimumMonthLength(t){const{month:e}=t;return e===2?this.inLeapYear(t)?29:28:[4,6,9,11].indexOf(e)>=0?30:31}maximumMonthLength(t){return this.minimumMonthLength(t)}maxLengthOfMonthCodeInAnyYear(t){return[31,29,31,30,31,30,31,31,30,31,30,31][Yn(t)-1]}completeEraYear(t){const e=(s,c,u)=>{const d=t[s];if(d!=null&&d!=c&&!(u||[]).includes(d)){const l=u==null?void 0:u[0];throw new RangeError(`Input ${s} ${d} doesn't match calculated value ${l?`${c} (also called ${l})`:c}`)}},r=s=>{let c;const u={...t,year:s},d=this.eras.find(((l,f)=>{if(f===this.eras.length-1){if(l.reverseOf){if(s>0)throw new RangeError(`Signed year ${s} is invalid for era ${l.code}`);return c=l.anchorEpoch.year-s,!0}return c=s-l.anchorEpoch.year+(l.hasYearZero?0:1),!0}return this.compareCalendarDates(u,l.anchorEpoch)>=0&&(c=s-l.anchorEpoch.year+(l.hasYearZero?0:1),!0)}));if(!d)throw new RangeError(`Year ${s} was not matched by any era`);return{eraYear:c,era:d.code,eraNames:d.names}};let{year:i,eraYear:o,era:a}=t;if(i!=null){const s=r(i);({eraYear:o,era:a}=s),e("era",a,s==null?void 0:s.eraNames),e("eraYear",o)}else{if(o==null)throw new RangeError("Either year or eraYear and era are required");{if(a===void 0)throw new RangeError("era and eraYear must be provided together");const s=this.eras.find((({code:c,names:u=[]})=>c===a||u.includes(a)));if(!s)throw new RangeError(`Era ${a} (ISO year ${o}) was not matched by any era`);i=s.reverseOf?s.anchorEpoch.year-o:o+s.anchorEpoch.year-(s.hasYearZero?0:1),e("year",i),{eraYear:o,era:a}=r(i)}}return{...t,year:i,eraYear:o,era:a}}adjustCalendarDate(t,e,r="constrain"){let i=t;const{month:o,monthCode:a}=i;return o===void 0&&(i={...i,month:Yn(a)}),this.validateCalendarDate(i),i=this.completeEraYear(i),super.adjustCalendarDate(i,e,r)}estimateIsoDate(t){const e=this.adjustCalendarDate(t),{year:r,month:i,day:o}=e,{anchorEra:a}=this;return Qr(r+a.isoEpoch.year-(a.hasYearZero?0:1),i,o,"constrain")}}class Zs extends hd{constructor(t,e){super(t,e)}isoToCalendarDate(t){const{year:e,month:r,day:i}=t,o=He(r),a=e-this.anchorEra.isoEpoch.year+1;return this.completeEraYear({year:a,month:r,monthCode:o,day:i})}}const Le={inLeapYear(n){const{year:t}=n;return(t+1)%4==0},monthsInYear:()=>13,minimumMonthLength(n){const{month:t}=n;return t===13?this.inLeapYear(n)?6:5:30},maximumMonthLength(n){return this.minimumMonthLength(n)},maxLengthOfMonthCodeInAnyYear:n=>n==="M13"?6:30};class Ah extends ld{constructor(t,e){super(t,e),this.inLeapYear=Le.inLeapYear,this.monthsInYear=Le.monthsInYear,this.minimumMonthLength=Le.minimumMonthLength,this.maximumMonthLength=Le.maximumMonthLength,this.maxLengthOfMonthCodeInAnyYear=Le.maxLengthOfMonthCodeInAnyYear}}class md extends hd{constructor(t,e){super(t,e),this.inLeapYear=Le.inLeapYear,this.monthsInYear=Le.monthsInYear,this.minimumMonthLength=Le.minimumMonthLength,this.maximumMonthLength=Le.maximumMonthLength,this.maxLengthOfMonthCodeInAnyYear=Le.maxLengthOfMonthCodeInAnyYear}}class Mh extends Ah{constructor(){super("ethioaa",{year:-5492,month:7,day:17})}}class xh extends md{constructor(){super("coptic",[{code:"coptic",isoEpoch:{year:284,month:8,day:29}},{code:"coptic-inverse",reverseOf:"coptic"}])}}class Ih extends md{constructor(){super("ethiopic",[{code:"ethioaa",names:["ethiopic-amete-alem","mundi"],isoEpoch:{year:-5492,month:7,day:17}},{code:"ethiopic",names:["incar"],isoEpoch:{year:8,month:8,day:27},anchorEpoch:{year:5501}}])}}class Ch extends Zs{constructor(){super("roc",[{code:"roc",names:["minguo"],isoEpoch:{year:1912,month:1,day:1}},{code:"roc-inverse",names:["before-roc"],reverseOf:"roc"}])}}class Nh extends ld{constructor(){super("buddhist",{year:-543,month:1,day:1})}}class Oh extends Zs{constructor(){super("gregory",[{code:"gregory",names:["ad","ce"],isoEpoch:{year:1,month:1,day:1}},{code:"gregory-inverse",names:["be","bce"],reverseOf:"gregory"}])}reviseIntlEra(t){let{era:e,eraYear:r}=t;return e==="b"&&(e="gregory-inverse"),e==="a"&&(e="gregory"),{era:e,eraYear:r}}getFirstDayOfWeek(){return 1}getMinimalDaysInFirstWeek(){return 1}}class Lh extends Zs{constructor(){super("japanese",[{code:"reiwa",isoEpoch:{year:2019,month:5,day:1},anchorEpoch:{year:2019,month:5,day:1}},{code:"heisei",isoEpoch:{year:1989,month:1,day:8},anchorEpoch:{year:1989,month:1,day:8}},{code:"showa",isoEpoch:{year:1926,month:12,day:25},anchorEpoch:{year:1926,month:12,day:25}},{code:"taisho",isoEpoch:{year:1912,month:7,day:30},anchorEpoch:{year:1912,month:7,day:30}},{code:"meiji",isoEpoch:{year:1868,month:9,day:8},anchorEpoch:{year:1868,month:9,day:8}},{code:"japanese",names:["japanese","gregory","ad","ce"],isoEpoch:{year:1,month:1,day:1}},{code:"japanese-inverse",names:["japanese-inverse","gregory-inverse","bc","bce"],reverseOf:"japanese"}]),this.erasBeginMidYear=!0}reviseIntlEra(t,e){const{era:r,eraYear:i}=t,{year:o}=e;return this.eras.find((a=>a.code===r))?{era:r,eraYear:i}:o<1?{era:"japanese-inverse",eraYear:1-o}:{era:"japanese",eraYear:o}}}class fd extends Vn{constructor(){super(...arguments),this.calendarType="lunisolar"}inLeapYear(t,e){const r=this.getMonthList(t.year,e);return Object.entries(r).length===13}monthsInYear(t,e){return this.inLeapYear(t,e)?13:12}minimumMonthLength(){return 29}maximumMonthLength(){return 30}maxLengthOfMonthCodeInAnyYear(t){return["M01L","M09L","M10L","M11L","M12L"].includes(t)?29:30}monthDaySearchStartYear(t,e){const r={M01L:[1651,1651],M02L:[1947,1765],M03L:[1966,1955],M04L:[1963,1944],M05L:[1971,1952],M06L:[1960,1941],M07L:[1968,1938],M08L:[1957,1718],M09L:[1832,1832],M10L:[1870,1870],M11L:[1814,1814],M12L:[1890,1890]}[t]??[1972,1972];return e<30?r[0]:r[1]}getMonthList(t,e){if(t===void 0)throw new TypeError("Missing year");const r=JSON.stringify({func:"getMonthList",calendarYear:t,id:this.id}),i=e.get(r);if(i)return i;const o=this.getFormatter(),a=(_,E)=>{const w=dd({isoYear:_,isoMonth:2,isoDay:1}),S=new Date(w);S.setUTCDate(E+1);const D=o.formatToParts(S),R=D.find((L=>L.type==="month")).value,G=+D.find((L=>L.type==="day")).value,Y=D.find((L=>L.type==="relatedYear"));let q;if(Y===void 0)throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);return q=+Y.value,{calendarMonthString:R,calendarDay:G,calendarYearToVerify:q}};let s=17,{calendarMonthString:c,calendarDay:u,calendarYearToVerify:d}=a(t,s);c!=="1"&&(s+=29,{calendarMonthString:c,calendarDay:u}=a(t,s)),s-=u-5;const l={};let f,g,p=1,y=!1;do({calendarMonthString:c,calendarDay:u,calendarYearToVerify:d}=a(t,s)),f&&(l[g].daysInMonth=f+30-u),d!==t?y=!0:(l[c]={monthIndex:p++},s+=30),f=u,g=c;while(!y);return l[g].daysInMonth=f+30-u,e.set(r,l),l}estimateIsoDate(t){const{year:e,month:r}=t;return{year:e,month:r>=12?12:r+1,day:1}}adjustCalendarDate(t,e,r="constrain",i=!1){let{year:o,month:a,monthExtra:s,day:c,monthCode:u}=t;if(o===void 0)throw new TypeError("Missing property: year");if(i){if(s&&s!=="bis")throw new RangeError(`Unexpected leap month suffix: ${s}`);const d=He(a,s!==void 0),l=`${a}${s||""}`,f=this.getMonthList(o,e)[l];if(f===void 0)throw new RangeError(`Unmatched month ${l} in Chinese year ${o}`);return a=f.monthIndex,{year:o,month:a,day:c,monthCode:d}}if(this.validateCalendarDate(t),a===void 0){const d=this.getMonthList(o,e);let l=u.replace(/^M|L$/g,(g=>g==="L"?"bis":""));l[0]==="0"&&(l=l.slice(1));let f=d[l];if(a=f&&f.monthIndex,a===void 0&&u.endsWith("L")&&u!="M13L"&&r==="constrain"){const g=+u.replace(/^M0?|L$/g,"");f=d[g],f&&(a=f.monthIndex,u=He(g))}if(a===void 0)throw new RangeError(`Unmatched month ${u} in Chinese year ${o}`)}else if(u===void 0){const d=this.getMonthList(o,e),l=Object.entries(d),f=l.length;r==="reject"?(Tt(a,1,f),Tt(c,1,this.maximumMonthLength())):(a=Bt(a,1,f),c=Bt(c,1,this.maximumMonthLength()));const g=l.find((p=>p[1].monthIndex===a));if(g===void 0)throw new RangeError(`Invalid month ${a} in Chinese year ${o}`);u=He(+g[0].replace("bis",""),g[0].indexOf("bis")!==-1)}else{const d=this.getMonthList(o,e);let l=u.replace(/^M|L$/g,(g=>g==="L"?"bis":""));l[0]==="0"&&(l=l.slice(1));const f=d[l];if(!f)throw new RangeError(`Unmatched monthCode ${u} in Chinese year ${o}`);if(a!==f.monthIndex)throw new RangeError(`monthCode ${u} doesn't correspond to month ${a} in Chinese year ${o}`)}return{...t,year:o,month:a,monthCode:u,day:c}}}class Ph extends fd{constructor(){super(...arguments),this.id="chinese"}}class Uh extends fd{constructor(){super(...arguments),this.id="dangi"}}class $h{constructor(t){this.helper=t}extraFields(t){return this.helper.hasEra&&t.includes("year")?["era","eraYear"]:[]}resolveFields(t){if(this.helper.calendarType!=="lunisolar"){const e=new Et;Vs(t,void 0,this.helper.monthsInYear({year:t.year??1972},e))}}dateToISO(t,e){const r=new Et,i=this.helper.calendarToIsoDate(t,e,r);return r.setObject(i),i}monthDayToISOReferenceDate(t,e){const r=new Et,i=this.helper.monthDayFromFields(t,e,r);return r.setObject(i),i}fieldKeysToIgnore(t){const e=new Set;for(let r=0;r<t.length;r++){const i=t[r];switch(e.add(i),i){case"era":e.add("eraYear"),e.add("year");break;case"eraYear":e.add("era"),e.add("year");break;case"year":e.add("era"),e.add("eraYear");break;case"month":e.add("monthCode"),this.helper.erasBeginMidYear&&(e.add("era"),e.add("eraYear"));break;case"monthCode":e.add("month"),this.helper.erasBeginMidYear&&(e.add("era"),e.add("eraYear"));break;case"day":this.helper.erasBeginMidYear&&(e.add("era"),e.add("eraYear"))}}return cd(e)}dateAdd(t,{years:e,months:r,weeks:i,days:o},a){const s=Et.getCacheForObject(t),c=this.helper.isoToCalendarDate(t,s),u=this.helper.addCalendar(c,{years:e,months:r,weeks:i,days:o},a,s),d=this.helper.calendarToIsoDate(u,"constrain",s);return Et.getCacheForObject(d)||new Et(s).setObject(d),d}dateUntil(t,e,r){const i=Et.getCacheForObject(t),o=Et.getCacheForObject(e),a=this.helper.isoToCalendarDate(t,i),s=this.helper.isoToCalendarDate(e,o);return this.helper.untilCalendar(a,s,r,i)}isoToDate(t,e){const r=Et.getCacheForObject(t),i=this.helper.isoToCalendarDate(t,r);if(e.dayOfWeek&&(i.dayOfWeek=xi.iso8601.isoToDate(t,{dayOfWeek:!0}).dayOfWeek),e.dayOfYear){const o=this.helper.startOfCalendarYear(i),a=this.helper.calendarDaysUntil(o,i,r);i.dayOfYear=a+1}if(e.weekOfYear&&(i.weekOfYear=ud(this.helper.id,t)),i.daysInWeek=7,e.daysInMonth&&(i.daysInMonth=this.helper.daysInMonth(i,r)),e.daysInYear){const o=this.helper.startOfCalendarYear(i),a=this.helper.addCalendar(o,{years:1},"constrain",r);i.daysInYear=this.helper.calendarDaysUntil(o,a,r)}return e.monthsInYear&&(i.monthsInYear=this.helper.monthsInYear(i,r)),e.inLeapYear&&(i.inLeapYear=this.helper.inLeapYear(i,r)),i}getFirstDayOfWeek(){return this.helper.getFirstDayOfWeek()}getMinimalDaysInFirstWeek(){return this.helper.getMinimalDaysInFirstWeek()}}for(const n of[_h,Rh,Ih,Mh,xh,Ph,Uh,Ch,Dh,Nh,Oh,Lh,vh,Eh,Th,wh,Sh,bh]){const t=new n;xi[t.id]=new $h(t)}ja("calendarImpl",(function(n){return xi[n]}));const hi=Intl.DateTimeFormat;function Xn(n,t){let e=m(n,t);return typeof e=="function"&&(e=new hi(m(n,Ru),e(m(n,Ga))),(function(r,i,o){const a=Lo(r);if(a===void 0)throw new TypeError("Missing slots for the given container");if(a[i]===void 0)throw new TypeError(`tried to reset ${i} which was not set`);a[i]=o})(n,t,e)),e}function Lr(n){return Kt(n,Wn)}class mi{constructor(t=void 0,e=void 0){(function(r,i,o){const a=o!==void 0;let s;if(a){const l=["localeMatcher","calendar","numberingSystem","hour12","hourCycle","timeZone","weekday","era","year","month","day","dayPeriod","hour","minute","second","fractionalSecondDigits","timeZoneName","formatMatcher","dateStyle","timeStyle"];s=(function(g){if(g==null)throw new TypeError(`Expected object not ${g}`);return Object(g)})(o);const f=Object.create(null);for(let g=0;g<l.length;g++){const p=l[g];Object.prototype.hasOwnProperty.call(s,p)&&(f[p]=s[p])}s=f}else s=Object.create(null);const c=new hi(i,s),u=c.resolvedOptions();if(dn(r),a){const l=Object.assign(Object.create(null),u);for(const f in l)Object.prototype.hasOwnProperty.call(s,f)||delete l[f];l.hour12=s.hour12,l.hourCycle=s.hourCycle,U(r,Ga,l)}else U(r,Ga,s);U(r,Ru,u.locale),U(r,Wn,c),U(r,nr,u.timeZone),U(r,Hr,u.calendar),U(r,vu,Bh),U(r,Eu,jh),U(r,Tu,Wh),U(r,wu,kh),U(r,Su,Vh),U(r,bu,qh);const d=a?s.timeZone:void 0;if(d===void 0)U(r,Fa,u.timeZone);else{const l=Ho(d);if(l.startsWith("−"))throw new RangeError("Unicode minus (U+2212) is not supported in time zone offsets");U(r,Fa,qt(l))}})(this,t,e)}get format(){v(this,Lr);const t=Fh.bind(this);return Object.defineProperties(t,{length:{value:1,enumerable:!1,writable:!1,configurable:!0},name:{value:"",enumerable:!1,writable:!1,configurable:!0}}),t}formatRange(t,e){return v(this,Lr),zh.call(this,t,e)}formatToParts(t,...e){return v(this,Lr),Gh.call(this,t,...e)}formatRangeToParts(t,e){return v(this,Lr),Yh.call(this,t,e)}resolvedOptions(){return v(this,Lr),Hh.call(this)}}"formatToParts"in hi.prototype||delete mi.prototype.formatToParts,"formatRangeToParts"in hi.prototype||delete mi.prototype.formatRangeToParts;const ve=function(n=void 0,t=void 0){return new mi(n,t)};function Hh(){const n=m(this,Wn).resolvedOptions();return n.timeZone=m(this,Fa),n}function Fh(n,...t){let e,r,i=Er(n,this);return i.formatter?(e=i.formatter,r=[we(i.epochNs,"floor")]):(e=m(this,Wn),r=[n,...t]),e.format(...r)}function Gh(n,...t){let e,r,i=Er(n,this);return i.formatter?(e=i.formatter,r=[we(i.epochNs,"floor")]):(e=m(this,Wn),r=[n,...t]),e.formatToParts(...r)}function zh(n,t){if(n===void 0||t===void 0)throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");const e=yo(n),r=yo(t);let i,o=[e,r];if(sn(e)!==sn(r))throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");if(sn(e)){if(!gd(e,r))throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");const{epochNs:a,formatter:s}=Er(e,this),{epochNs:c,formatter:u}=Er(r,this);s&&(i=s,o=[we(a,"floor"),we(c,"floor")])}return i||(i=m(this,Wn)),i.formatRange(...o)}function Yh(n,t){if(n===void 0||t===void 0)throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");const e=yo(n),r=yo(t);let i,o=[e,r];if(sn(e)!==sn(r))throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");if(sn(e)){if(!gd(e,r))throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");const{epochNs:a,formatter:s}=Er(e,this),{epochNs:c,formatter:u}=Er(r,this);s&&(i=s,o=[we(a,"floor"),we(c,"floor")])}return i||(i=m(this,Wn)),i.formatRangeToParts(...o)}function Ii(n={},t={}){const e=Object.assign({},n),r=["year","month","day","hour","minute","second","weekday","dayPeriod","timeZoneName","dateStyle","timeStyle"];for(let i=0;i<r.length;i++){const o=r[i];e[o]=o in t?t[o]:e[o],e[o]!==!1&&e[o]!==void 0||delete e[o]}return e}function kh(n){const t=Ii(n,{year:!1,month:!1,day:!1,weekday:!1,timeZoneName:!1,dateStyle:!1});if(t.timeStyle!=="long"&&t.timeStyle!=="full"||(delete t.timeStyle,Object.assign(t,{hour:"numeric",minute:"2-digit",second:"2-digit"})),!Vo(t)){if(Ci(n))throw new TypeError(`cannot format Temporal.PlainTime with options [${Object.keys(n)}]`);Object.assign(t,{hour:"numeric",minute:"numeric",second:"numeric"})}return t}function jh(n){const t={short:{year:"2-digit",month:"numeric"},medium:{year:"numeric",month:"short"},long:{year:"numeric",month:"long"},full:{year:"numeric",month:"long"}},e=Ii(n,{day:!1,hour:!1,minute:!1,second:!1,weekday:!1,dayPeriod:!1,timeZoneName:!1,timeStyle:!1});if("dateStyle"in e&&e.dateStyle){const r=e.dateStyle;delete e.dateStyle,Object.assign(e,t[r])}if(!("year"in e||"month"in e||"era"in e)){if(Ci(n))throw new TypeError(`cannot format PlainYearMonth with options [${Object.keys(n)}]`);Object.assign(e,{year:"numeric",month:"numeric"})}return e}function Wh(n){const t={short:{month:"numeric",day:"numeric"},medium:{month:"short",day:"numeric"},long:{month:"long",day:"numeric"},full:{month:"long",day:"numeric"}},e=Ii(n,{year:!1,hour:!1,minute:!1,second:!1,weekday:!1,dayPeriod:!1,timeZoneName:!1,timeStyle:!1});if("dateStyle"in e&&e.dateStyle){const r=e.dateStyle;delete e.dateStyle,Object.assign(e,t[r])}if(!("month"in e)&&!("day"in e)){if(Ci(n))throw new TypeError(`cannot format PlainMonthDay with options [${Object.keys(n)}]`);Object.assign(e,{month:"numeric",day:"numeric"})}return e}function Bh(n){const t=Ii(n,{hour:!1,minute:!1,second:!1,dayPeriod:!1,timeZoneName:!1,timeStyle:!1});if(!Bo(t)){if(Ci(n))throw new TypeError(`cannot format PlainDate with options [${Object.keys(n)}]`);Object.assign(t,{year:"numeric",month:"numeric",day:"numeric"})}return t}function Vh(n){const t=Ii(n,{timeZoneName:!1});if((t.timeStyle==="long"||t.timeStyle==="full")&&(delete t.timeStyle,Object.assign(t,{hour:"numeric",minute:"2-digit",second:"2-digit"}),t.dateStyle)&&(Object.assign(t,{short:{year:"numeric",month:"numeric",day:"numeric"},medium:{year:"numeric",month:"short",day:"numeric"},long:{year:"numeric",month:"long",day:"numeric"},full:{year:"numeric",month:"long",day:"numeric",weekday:"long"}}[t.dateStyle]),delete t.dateStyle),!Vo(t)&&!Bo(t)){if(Ci(n))throw new TypeError(`cannot format PlainDateTime with options [${Object.keys(n)}]`);Object.assign(t,{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"})}return t}function qh(n){let t=n;return Vo(t)||Bo(t)||(t=Object.assign({},t,{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"})),t}function Bo(n){return"year"in n||"month"in n||"day"in n||"weekday"in n||"dateStyle"in n||"era"in n}function Vo(n){return"hour"in n||"minute"in n||"second"in n||"timeStyle"in n||"dayPeriod"in n||"fractionalSecondDigits"in n}function Ci(n){return Bo(n)||Vo(n)||"dateStyle"in n||"timeStyle"in n||"timeZoneName"in n}function sn(n){return at(n)||ut(n)||et(n)||H(n)||Rt(n)||he(n)||bt(n)}function yo(n){return sn(n)?n:$o(n)}function gd(n,t){return!(!sn(n)||!sn(t)||ut(n)&&!ut(t)||at(n)&&!at(t)||et(n)&&!et(t)||H(n)&&!H(t)||Rt(n)&&!Rt(t)||he(n)&&!he(t)||bt(n)&&!bt(t))}function Er(n,t){if(ut(n)){const e={isoDate:{year:1970,month:1,day:1},time:m(n,st)};return{epochNs:Ot(m(t,nr),e,"compatible"),formatter:Xn(t,wu)}}if(Rt(n)){const e=m(n,b),r=m(t,Hr);if(e!==r)throw new RangeError(`cannot format PlainYearMonth with calendar ${e} in locale with calendar ${r}`);const i=j(m(n,N),{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});return{epochNs:Ot(m(t,nr),i,"compatible"),formatter:Xn(t,Eu)}}if(he(n)){const e=m(n,b),r=m(t,Hr);if(e!==r)throw new RangeError(`cannot format PlainMonthDay with calendar ${e} in locale with calendar ${r}`);const i=j(m(n,N),{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});return{epochNs:Ot(m(t,nr),i,"compatible"),formatter:Xn(t,Tu)}}if(at(n)){const e=m(n,b),r=m(t,Hr);if(e!=="iso8601"&&e!==r)throw new RangeError(`cannot format PlainDate with calendar ${e} in locale with calendar ${r}`);const i=j(m(n,N),{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});return{epochNs:Ot(m(t,nr),i,"compatible"),formatter:Xn(t,vu)}}if(et(n)){const e=m(n,b),r=m(t,Hr);if(e!=="iso8601"&&e!==r)throw new RangeError(`cannot format PlainDateTime with calendar ${e} in locale with calendar ${r}`);const i=m(n,rt);return{epochNs:Ot(m(t,nr),i,"compatible"),formatter:Xn(t,Su)}}if(H(n))throw new TypeError("Temporal.ZonedDateTime not supported in DateTimeFormat methods. Use toLocaleString() instead.");return bt(n)?{epochNs:m(n,C),formatter:Xn(t,bu)}:{}}function pd(n){const t=Object.create(null);return t.years=m(n,Ht),t.months=m(n,Ft),t.weeks=m(n,re),t.days=m(n,Gt),t.hours=m(n,zt),t.minutes=m(n,Yt),t.seconds=m(n,kt),t.milliseconds=m(n,jt),t.microseconds=m(n,Wt),t.nanoseconds=m(n,ie),t}mi.prototype.constructor=ve,Object.defineProperty(ve,"prototype",{value:mi.prototype,writable:!1,enumerable:!1,configurable:!1}),ve.supportedLocalesOf=hi.supportedLocalesOf,ln(ve,"Intl.DateTimeFormat");var nu;const{format:Zh,formatToParts:Xh}=((nu=Intl.DurationFormat)==null?void 0:nu.prototype)??Object.create(null);function yd(n){Intl.DurationFormat.prototype.resolvedOptions.call(this);const t=pd(Ee(n));return Zh.call(this,t)}var ru;(ru=Intl.DurationFormat)!=null&&ru.prototype&&(Intl.DurationFormat.prototype.format=yd,Intl.DurationFormat.prototype.formatToParts=function(n){Intl.DurationFormat.prototype.resolvedOptions.call(this);const t=pd(Ee(n));return Xh.call(this,t)});class Xs{constructor(t){if(arguments.length<1)throw new TypeError("missing argument: epochNanoseconds is required");ju(this,po(t))}get epochMilliseconds(){return v(this,bt),we(m(this,C),"floor")}get epochNanoseconds(){return v(this,bt),ad(h.BigInt(m(this,C)))}add(t){return v(this,bt),ac("add",this,t)}subtract(t){return v(this,bt),ac("subtract",this,t)}until(t,e=void 0){return v(this,bt),J0("until",this,t,e)}since(t,e=void 0){return v(this,bt),J0("since",this,t,e)}round(t){if(v(this,bt),t===void 0)throw new TypeError("options parameter is required");const e=typeof t=="string"?zn("smallestUnit",t):I(t),r=Dr(e),i=Ae(e,"halfExpand"),o=ae(e,"smallestUnit","time",un);return Ar(r,{hour:24,minute:1440,second:86400,millisecond:864e5,microsecond:864e8,nanosecond:864e11}[o],!0),Pe(ts(m(this,C),r,o,i))}equals(t){v(this,bt);const e=zr(t),r=m(this,C),i=m(e,C);return h.equal(h.BigInt(r),h.BigInt(i))}toString(t=void 0){v(this,bt);const e=I(t),r=Ti(e),i=Ae(e,"trunc"),o=ae(e,"smallestUnit","time",void 0);if(o==="hour")throw new RangeError('smallestUnit must be a time unit other than "hour"');let a=e.timeZone;a!==void 0&&(a=qt(a));const{precision:s,unit:c,increment:u}=wi(o,r);return j0(Pe(ts(m(this,C),u,c,i)),a,s)}toJSON(){return v(this,bt),j0(this,void 0,"auto")}toLocaleString(t=void 0,e=void 0){return v(this,bt),new ve(t,e).format(this)}valueOf(){An("Instant")}toZonedDateTimeISO(t){v(this,bt);const e=qt(t);return xt(m(this,C),e,"iso8601")}static fromEpochMilliseconds(t){return Pe($e($o(t)))}static fromEpochNanoseconds(t){return Pe(po(t))}static from(t){return zr(t)}static compare(t,e){const r=zr(t),i=zr(e),o=m(r,C),a=m(i,C);return h.lessThan(o,a)?-1:h.greaterThan(o,a)?1:0}}ln(Xs,"Temporal.Instant");class Ks{constructor(t,e,r,i="iso8601"){const o=O(t),a=O(e),s=O(r),c=Qt(i===void 0?"iso8601":yt(i));Hn(o,a,s),Fu(this,{year:o,month:a,day:s},c)}get calendarId(){return v(this,at),m(this,b)}get era(){return Pt(this,"era")}get eraYear(){return Pt(this,"eraYear")}get year(){return Pt(this,"year")}get month(){return Pt(this,"month")}get monthCode(){return Pt(this,"monthCode")}get day(){return Pt(this,"day")}get dayOfWeek(){return Pt(this,"dayOfWeek")}get dayOfYear(){return Pt(this,"dayOfYear")}get weekOfYear(){var t;return(t=Pt(this,"weekOfYear"))==null?void 0:t.week}get yearOfWeek(){var t;return(t=Pt(this,"weekOfYear"))==null?void 0:t.year}get daysInWeek(){return Pt(this,"daysInWeek")}get daysInMonth(){return Pt(this,"daysInMonth")}get daysInYear(){return Pt(this,"daysInYear")}get monthsInYear(){return Pt(this,"monthsInYear")}get inLeapYear(){return Pt(this,"inLeapYear")}with(t,e=void 0){if(v(this,at),!ct(t))throw new TypeError("invalid argument");Rr(t);const r=m(this,b);let i=Xt(r,m(this,N));return i=$n(r,i,pe(r,t,["year","month","monthCode","day"],[],"partial")),Vt(Rn(r,i,k(I(e))),r)}withCalendar(t){v(this,at);const e=Di(t);return Vt(m(this,N),e)}add(t,e=void 0){return v(this,at),sc("add",this,t,e)}subtract(t,e=void 0){return v(this,at),sc("subtract",this,t,e)}until(t,e=void 0){return v(this,at),tc("until",this,t,e)}since(t,e=void 0){return v(this,at),tc("since",this,t,e)}equals(t){v(this,at);const e=Fr(t);return ze(m(this,N),m(e,N))===0&&Fe(m(this,b),m(e,b))}toString(t=void 0){return v(this,at),W0(this,Ei(I(t)))}toJSON(){return v(this,at),W0(this)}toLocaleString(t=void 0,e=void 0){return v(this,at),new ve(t,e).format(this)}valueOf(){An("PlainDate")}toPlainDateTime(t=void 0){v(this,at);const e=Hu(t);return ye(j(m(this,N),e),m(this,b))}toZonedDateTime(t){let e,r;if(v(this,at),ct(t)){const a=t.timeZone;a===void 0?e=qt(t):(e=qt(a),r=t.plainTime)}else e=qt(t);const i=m(this,N);let o;return r===void 0?o=gn(e,i):(r=yn(r),o=Ot(e,j(i,m(r,st)),"compatible")),xt(o,e,m(this,b))}toPlainYearMonth(){v(this,at);const t=m(this,b);return dr(si(t,Xt(t,m(this,N)),"constrain"),t)}toPlainMonthDay(){v(this,at);const t=m(this,b);return ar(lo(t,Xt(t,m(this,N)),"constrain"),t)}static from(t,e=void 0){return Fr(t,e)}static compare(t,e){const r=Fr(t),i=Fr(e);return ze(m(r,N),m(i,N))}}function Pt(n,t){v(n,at);const e=m(n,N);return Si(n).isoToDate(e,{[t]:!0})[t]}ln(Ks,"Temporal.PlainDate");class Qs{constructor(t,e,r,i=0,o=0,a=0,s=0,c=0,u=0,d="iso8601"){const l=O(t),f=O(e),g=O(r),p=i===void 0?0:O(i),y=o===void 0?0:O(o),_=a===void 0?0:O(a),E=s===void 0?0:O(s),w=c===void 0?0:O(c),S=u===void 0?0:O(u),D=Qt(d===void 0?"iso8601":yt(d));ks(l,f,g,p,y,_,E,w,S),Gu(this,{isoDate:{year:l,month:f,day:g},time:{hour:p,minute:y,second:_,millisecond:E,microsecond:w,nanosecond:S}},D)}get calendarId(){return v(this,et),m(this,b)}get year(){return Ut(this,"year")}get month(){return Ut(this,"month")}get monthCode(){return Ut(this,"monthCode")}get day(){return Ut(this,"day")}get hour(){return Kn(this,"hour")}get minute(){return Kn(this,"minute")}get second(){return Kn(this,"second")}get millisecond(){return Kn(this,"millisecond")}get microsecond(){return Kn(this,"microsecond")}get nanosecond(){return Kn(this,"nanosecond")}get era(){return Ut(this,"era")}get eraYear(){return Ut(this,"eraYear")}get dayOfWeek(){return Ut(this,"dayOfWeek")}get dayOfYear(){return Ut(this,"dayOfYear")}get weekOfYear(){var t;return(t=Ut(this,"weekOfYear"))==null?void 0:t.week}get yearOfWeek(){var t;return(t=Ut(this,"weekOfYear"))==null?void 0:t.year}get daysInWeek(){return Ut(this,"daysInWeek")}get daysInYear(){return Ut(this,"daysInYear")}get daysInMonth(){return Ut(this,"daysInMonth")}get monthsInYear(){return Ut(this,"monthsInYear")}get inLeapYear(){return Ut(this,"inLeapYear")}with(t,e=void 0){if(v(this,et),!ct(t))throw new TypeError("invalid argument");Rr(t);const r=m(this,b),i=m(this,rt);let o={...Xt(r,i.isoDate),...i.time};return o=$n(r,o,pe(r,t,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond"],"partial")),ye(bi(r,o,k(I(e))),r)}withPlainTime(t=void 0){v(this,et);const e=Hu(t);return ye(j(m(this,rt).isoDate,e),m(this,b))}withCalendar(t){v(this,et);const e=Di(t);return ye(m(this,rt),e)}add(t,e=void 0){return v(this,et),cc("add",this,t,e)}subtract(t,e=void 0){return v(this,et),cc("subtract",this,t,e)}until(t,e=void 0){return v(this,et),ec("until",this,t,e)}since(t,e=void 0){return v(this,et),ec("since",this,t,e)}round(t){if(v(this,et),t===void 0)throw new TypeError("options parameter is required");const e=typeof t=="string"?zn("smallestUnit",t):I(t),r=Dr(e),i=Ae(e,"halfExpand"),o=ae(e,"smallestUnit","time",un,["day"]),a={day:1,hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[o];Ar(r,a,a===1);const s=m(this,rt);return ye(r===1&&o==="nanosecond"?s:es(s,r,o,i),m(this,b))}equals(t){v(this,et);const e=Gr(t);return vr(m(this,rt),m(e,rt))===0&&Fe(m(this,b),m(e,b))}toString(t=void 0){v(this,et);const e=I(t),r=Ei(e),i=Ti(e),o=Ae(e,"trunc"),a=ae(e,"smallestUnit","time",void 0);if(a==="hour")throw new RangeError('smallestUnit must be a time unit other than "hour"');const{precision:s,unit:c,increment:u}=wi(a,i),d=es(m(this,rt),u,c,o);return Fn(d),ui(d,m(this,b),s,r)}toJSON(){return v(this,et),ui(m(this,rt),m(this,b),"auto")}toLocaleString(t=void 0,e=void 0){return v(this,et),new ve(t,e).format(this)}valueOf(){An("PlainDateTime")}toZonedDateTime(t,e=void 0){v(this,et);const r=qt(t),i=Jr(I(e));return xt(Ot(r,m(this,rt),i),r,m(this,b))}toPlainDate(){return v(this,et),Vt(m(this,rt).isoDate,m(this,b))}toPlainTime(){return v(this,et),en(m(this,rt).time)}static from(t,e=void 0){return Gr(t,e)}static compare(t,e){const r=Gr(t),i=Gr(e);return vr(m(r,rt),m(i,rt))}}function Ut(n,t){v(n,et);const e=m(n,rt).isoDate;return Si(n).isoToDate(e,{[t]:!0})[t]}function Kn(n,t){return v(n,et),m(n,rt).time[t]}ln(Qs,"Temporal.PlainDateTime");class Tr{constructor(t=0,e=0,r=0,i=0,o=0,a=0,s=0,c=0,u=0,d=0){const l=t===void 0?0:be(t),f=e===void 0?0:be(e),g=r===void 0?0:be(r),p=i===void 0?0:be(i),y=o===void 0?0:be(o),_=a===void 0?0:be(a),E=s===void 0?0:be(s),w=c===void 0?0:be(c),S=u===void 0?0:be(u),D=d===void 0?0:be(d);jo(l,f,g,p,y,_,E,w,S,D),dn(this),U(this,Ht,l),U(this,Ft,f),U(this,re,g),U(this,Gt,p),U(this,zt,y),U(this,Yt,_),U(this,kt,E),U(this,jt,w),U(this,Wt,S),U(this,ie,D)}get years(){return v(this,ot),m(this,Ht)}get months(){return v(this,ot),m(this,Ft)}get weeks(){return v(this,ot),m(this,re)}get days(){return v(this,ot),m(this,Gt)}get hours(){return v(this,ot),m(this,zt)}get minutes(){return v(this,ot),m(this,Yt)}get seconds(){return v(this,ot),m(this,kt)}get milliseconds(){return v(this,ot),m(this,jt)}get microseconds(){return v(this,ot),m(this,Wt)}get nanoseconds(){return v(this,ot),m(this,ie)}get sign(){return v(this,ot),fo(this)}get blank(){return v(this,ot),fo(this)===0}with(t){v(this,ot);const e=$u(t),{years:r=m(this,Ht),months:i=m(this,Ft),weeks:o=m(this,re),days:a=m(this,Gt),hours:s=m(this,zt),minutes:c=m(this,Yt),seconds:u=m(this,kt),milliseconds:d=m(this,jt),microseconds:l=m(this,Wt),nanoseconds:f=m(this,ie)}=e;return new Tr(r,i,o,a,s,c,u,d,l,f)}negated(){return v(this,ot),ce(this)}abs(){return v(this,ot),new Tr(Math.abs(m(this,Ht)),Math.abs(m(this,Ft)),Math.abs(m(this,re)),Math.abs(m(this,Gt)),Math.abs(m(this,zt)),Math.abs(m(this,Yt)),Math.abs(m(this,kt)),Math.abs(m(this,jt)),Math.abs(m(this,Wt)),Math.abs(m(this,ie)))}add(t){return v(this,ot),oc("add",this,t)}subtract(t){return v(this,ot),oc("subtract",this,t)}round(t){if(v(this,ot),t===void 0)throw new TypeError("options parameter is required");const e=Qe(this),r=typeof t=="string"?zn("smallestUnit",t):I(t);let i=ae(r,"largestUnit","datetime",void 0,["auto"]),{plainRelativeTo:o,zonedRelativeTo:a}=_a(r);const s=Dr(r),c=Ae(r,"halfExpand");let u=ae(r,"smallestUnit","datetime",void 0),d=!0;u||(d=!1,u="nanosecond");const l=rn(e,u);let f=!0;if(i||(f=!1,i=l),i==="auto"&&(i=l),!d&&!f)throw new RangeError("at least one of smallestUnit or largestUnit is required");if(rn(i,u)!==i)throw new RangeError(`largestUnit ${i} cannot be smaller than smallestUnit ${u}`);const g={hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[u];if(g!==void 0&&Ar(s,g,!1),s>1&&Je(u)==="date"&&i!==u)throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");if(a){let y=rr(this);const _=m(a,V),E=m(a,b),w=m(a,C);return y=od(w,jr(w,_,E,y),_,E,i,s,u,c),Je(i)==="date"&&(i="hour"),_e(y,i)}if(o){let y=Ue(this);const _=_r({hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0},y.time),E=m(o,N),w=m(o,b),S=fe(w,E,Ct(y.date,_.deltaDays),"constrain");return y=id(j(E,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),j(S,_),w,i,s,u,c),_e(y,i)}if(Oe(e))throw new RangeError(`a starting point is required for ${e}s balancing`);if(Oe(i))throw new RangeError(`a starting point is required for ${i}s balancing`);let p=Ue(this);if(u==="day"){const{quotient:y,remainder:_}=p.time.divmod(so);let E=p.date.days+y+ti(_,"day");E=_n(E,s,c),p=on({years:0,months:0,weeks:0,days:E},F.ZERO)}else p=on({years:0,months:0,weeks:0,days:0},go(p.time,s,u,c));return _e(p,i)}total(t){if(v(this,ot),t===void 0)throw new TypeError("options argument is required");const e=typeof t=="string"?zn("unit",t):I(t);let{plainRelativeTo:r,zonedRelativeTo:i}=_a(e);const o=ae(e,"unit","datetime",un);if(i){const s=rr(this),c=m(i,V),u=m(i,b),d=m(i,C);return(function(l,f,g,p,y){return Je(y)==="time"?ti(F.fromEpochNsDiff(f,l),y):Q0(nd(l,f,g,p,y),f,Te(g,l),g,p,y)})(d,jr(d,c,u,s),c,u,o)}if(r){const s=Ue(this);let c=_r({hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0},s.time);const u=m(r,N),d=m(r,b),l=fe(d,u,Ct(s.date,c.deltaDays),"constrain");return(function(f,g,p,y){if(vr(f,g)==0)return 0;Fn(f),Fn(g);const _=ed(f,g,p,y);return y==="nanosecond"?h.toNumber(_.time.totalNs):Q0(_,Dt(g),f,null,p,y)})(j(u,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),j(l,c),d,o)}const a=Qe(this);if(Oe(a))throw new RangeError(`a starting point is required for ${a}s total`);if(Oe(o))throw new RangeError(`a starting point is required for ${o}s total`);return ti(Ue(this).time,o)}toString(t=void 0){v(this,ot);const e=I(t),r=Ti(e),i=Ae(e,"trunc"),o=ae(e,"smallestUnit","time",void 0);if(o==="hour"||o==="minute")throw new RangeError('smallestUnit must be a time unit other than "hours" or "minutes"');const{precision:a,unit:s,increment:c}=wi(o,r);if(s==="nanosecond"&&c===1)return ji(this,a);const u=Qe(this);let d=rr(this);const l=go(d.time,c,s,i);return d=on(d.date,l),ji(_e(d,rn(u,"second")),a)}toJSON(){return v(this,ot),ji(this,"auto")}toLocaleString(t=void 0,e=void 0){if(v(this,ot),typeof Intl.DurationFormat=="function"){const r=new Intl.DurationFormat(t,e);return yd.call(r,this)}return console.warn("Temporal.Duration.prototype.toLocaleString() requires Intl.DurationFormat."),ji(this,"auto")}valueOf(){An("Duration")}static from(t){return Ee(t)}static compare(t,e,r=void 0){const i=Ee(t),o=Ee(e),a=I(r),{plainRelativeTo:s,zonedRelativeTo:c}=_a(a);if(m(i,Ht)===m(o,Ht)&&m(i,Ft)===m(o,Ft)&&m(i,re)===m(o,re)&&m(i,Gt)===m(o,Gt)&&m(i,zt)===m(o,zt)&&m(i,Yt)===m(o,Yt)&&m(i,kt)===m(o,kt)&&m(i,jt)===m(o,jt)&&m(i,Wt)===m(o,Wt)&&m(i,ie)===m(o,ie))return 0;const u=Qe(i),d=Qe(o),l=rr(i),f=rr(o);if(c&&(Je(u)==="date"||Je(d)==="date")){const E=m(c,V),w=m(c,b),S=m(c,C),D=jr(S,E,w,l),R=jr(S,E,w,f);return oe(h.toNumber(h.subtract(D,R)))}let g=l.date.days,p=f.date.days;if(Oe(u)||Oe(d)){if(!s)throw new RangeError("A starting point is required for years, months, or weeks comparison");g=K0(l.date,s),p=K0(f.date,s)}const y=l.time.add24HourDays(g),_=f.time.add24HourDays(p);return y.cmp(_)}}ln(Tr,"Temporal.Duration");class Js{constructor(t,e,r="iso8601",i=1972){const o=O(t),a=O(e),s=Qt(r===void 0?"iso8601":yt(r)),c=O(i);Hn(c,o,a),zu(this,{year:c,month:o,day:a},s)}get monthCode(){return mc(this,"monthCode")}get day(){return mc(this,"day")}get calendarId(){return v(this,he),m(this,b)}with(t,e=void 0){if(v(this,he),!ct(t))throw new TypeError("invalid argument");Rr(t);const r=m(this,b);let i=Xt(r,m(this,N),"month-day");return i=$n(r,i,pe(r,t,["year","month","monthCode","day"],[],"partial")),ar(lo(r,i,k(I(e))),r)}equals(t){v(this,he);const e=Y0(t);return ze(m(this,N),m(e,N))===0&&Fe(m(this,b),m(e,b))}toString(t=void 0){return v(this,he),V0(this,Ei(I(t)))}toJSON(){return v(this,he),V0(this)}toLocaleString(t=void 0,e=void 0){return v(this,he),new ve(t,e).format(this)}valueOf(){An("PlainMonthDay")}toPlainDate(t){if(v(this,he),!ct(t))throw new TypeError("argument should be an object");const e=m(this,b);return Vt(Rn(e,$n(e,Xt(e,m(this,N),"month-day"),pe(e,t,["year"],[],[])),"constrain"),e)}static from(t,e=void 0){return Y0(t,e)}}function mc(n,t){v(n,he);const e=m(n,N);return Si(n).isoToDate(e,{[t]:!0})[t]}function Ea(n){return Te(n,is())}ln(Js,"Temporal.PlainMonthDay");const _d={instant:()=>Pe(is()),plainDateTimeISO:(n=Or())=>ye(Ea(qt(n)),"iso8601"),plainDateISO:(n=Or())=>Vt(Ea(qt(n)).isoDate,"iso8601"),plainTimeISO:(n=Or())=>en(Ea(qt(n)).time),timeZoneId:()=>Or(),zonedDateTimeISO:(n=Or())=>{const t=qt(n);return xt(is(),t,"iso8601")},[Symbol.toStringTag]:"Temporal.Now"};Object.defineProperty(_d,Symbol.toStringTag,{value:"Temporal.Now",writable:!1,enumerable:!1,configurable:!0});class Ni{constructor(t=0,e=0,r=0,i=0,o=0,a=0){const s=t===void 0?0:O(t),c=e===void 0?0:O(e),u=r===void 0?0:O(r),d=i===void 0?0:O(i),l=o===void 0?0:O(o),f=a===void 0?0:O(a);ko(s,c,u,d,l,f),Yu(this,{hour:s,minute:c,second:u,millisecond:d,microsecond:l,nanosecond:f})}get hour(){return v(this,ut),m(this,st).hour}get minute(){return v(this,ut),m(this,st).minute}get second(){return v(this,ut),m(this,st).second}get millisecond(){return v(this,ut),m(this,st).millisecond}get microsecond(){return v(this,ut),m(this,st).microsecond}get nanosecond(){return v(this,ut),m(this,st).nanosecond}with(t,e=void 0){if(v(this,ut),!ct(t))throw new TypeError("invalid argument");Rr(t);const r=qa(t,"partial"),i=qa(this);let{hour:o,minute:a,second:s,millisecond:c,microsecond:u,nanosecond:d}=Object.assign(i,r);const l=k(I(e));return{hour:o,minute:a,second:s,millisecond:c,microsecond:u,nanosecond:d}=Go(o,a,s,c,u,d,l),new Ni(o,a,s,c,u,d)}add(t){return v(this,ut),uc("add",this,t)}subtract(t){return v(this,ut),uc("subtract",this,t)}until(t,e=void 0){return v(this,ut),nc("until",this,t,e)}since(t,e=void 0){return v(this,ut),nc("since",this,t,e)}round(t){if(v(this,ut),t===void 0)throw new TypeError("options parameter is required");const e=typeof t=="string"?zn("smallestUnit",t):I(t),r=Dr(e),i=Ae(e,"halfExpand"),o=ae(e,"smallestUnit","time",un);return Ar(r,{hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[o],!1),en(ns(m(this,st),r,o,i))}equals(t){v(this,ut);const e=yn(t);return rs(m(this,st),m(e,st))===0}toString(t=void 0){v(this,ut);const e=I(t),r=Ti(e),i=Ae(e,"trunc"),o=ae(e,"smallestUnit","time",void 0);if(o==="hour")throw new RangeError('smallestUnit must be a time unit other than "hour"');const{precision:a,unit:s,increment:c}=wi(o,r);return B0(ns(m(this,st),c,s,i),a)}toJSON(){return v(this,ut),B0(m(this,st),"auto")}toLocaleString(t=void 0,e=void 0){return v(this,ut),new ve(t,e).format(this)}valueOf(){An("PlainTime")}static from(t,e=void 0){return yn(t,e)}static compare(t,e){const r=yn(t),i=yn(e);return rs(m(r,st),m(i,st))}}ln(Ni,"Temporal.PlainTime");class t0{constructor(t,e,r="iso8601",i=1){const o=O(t),a=O(e),s=Qt(r===void 0?"iso8601":yt(r)),c=O(i);Hn(o,a,c),ku(this,{year:o,month:a,day:c},s)}get year(){return Ve(this,"year")}get month(){return Ve(this,"month")}get monthCode(){return Ve(this,"monthCode")}get calendarId(){return v(this,Rt),m(this,b)}get era(){return Ve(this,"era")}get eraYear(){return Ve(this,"eraYear")}get daysInMonth(){return Ve(this,"daysInMonth")}get daysInYear(){return Ve(this,"daysInYear")}get monthsInYear(){return Ve(this,"monthsInYear")}get inLeapYear(){return Ve(this,"inLeapYear")}with(t,e=void 0){if(v(this,Rt),!ct(t))throw new TypeError("invalid argument");Rr(t);const r=m(this,b);let i=Xt(r,m(this,N),"year-month");return i=$n(r,i,pe(r,t,["year","month","monthCode"],[],"partial")),dr(si(r,i,k(I(e))),r)}add(t,e=void 0){return v(this,Rt),dc("add",this,t,e)}subtract(t,e=void 0){return v(this,Rt),dc("subtract",this,t,e)}until(t,e=void 0){return v(this,Rt),rc("until",this,t,e)}since(t,e=void 0){return v(this,Rt),rc("since",this,t,e)}equals(t){v(this,Rt);const e=Yr(t);return ze(m(this,N),m(e,N))===0&&Fe(m(this,b),m(e,b))}toString(t=void 0){return v(this,Rt),q0(this,Ei(I(t)))}toJSON(){return v(this,Rt),q0(this)}toLocaleString(t=void 0,e=void 0){return v(this,Rt),new ve(t,e).format(this)}valueOf(){An("PlainYearMonth")}toPlainDate(t){if(v(this,Rt),!ct(t))throw new TypeError("argument should be an object");const e=m(this,b);return Vt(Rn(e,$n(e,Xt(e,m(this,N),"year-month"),pe(e,t,["day"],[],[])),"constrain"),e)}static from(t,e=void 0){return Yr(t,e)}static compare(t,e){const r=Yr(t),i=Yr(e);return ze(m(r,N),m(i,N))}}function Ve(n,t){v(n,Rt);const e=m(n,N);return Si(n).isoToDate(e,{[t]:!0})[t]}ln(t0,"Temporal.PlainYearMonth");const Kh=ve.prototype.resolvedOptions;class e0{constructor(t,e,r="iso8601"){if(arguments.length<1)throw new TypeError("missing argument: epochNanoseconds is required");const i=po(t);let o=yt(e);const{tzName:a,offsetMinutes:s}=Tn(o);if(s===void 0){const c=ho(a);if(!c)throw new RangeError(`unknown time zone ${a}`);o=c.identifier}else o=Gs(s);Wu(this,i,o,Qt(r===void 0?"iso8601":yt(r)))}get calendarId(){return v(this,H),m(this,b)}get timeZoneId(){return v(this,H),m(this,V)}get year(){return $t(this,"year")}get month(){return $t(this,"month")}get monthCode(){return $t(this,"monthCode")}get day(){return $t(this,"day")}get hour(){return Qn(this,"hour")}get minute(){return Qn(this,"minute")}get second(){return Qn(this,"second")}get millisecond(){return Qn(this,"millisecond")}get microsecond(){return Qn(this,"microsecond")}get nanosecond(){return Qn(this,"nanosecond")}get era(){return $t(this,"era")}get eraYear(){return $t(this,"eraYear")}get epochMilliseconds(){return v(this,H),we(m(this,C),"floor")}get epochNanoseconds(){return v(this,H),ad(m(this,C))}get dayOfWeek(){return $t(this,"dayOfWeek")}get dayOfYear(){return $t(this,"dayOfYear")}get weekOfYear(){var t;return(t=$t(this,"weekOfYear"))==null?void 0:t.week}get yearOfWeek(){var t;return(t=$t(this,"weekOfYear"))==null?void 0:t.year}get hoursInDay(){v(this,H);const t=m(this,V),e=Ie(this).isoDate,r=se(e.year,e.month,e.day+1),i=gn(t,e),o=gn(t,r);return ti(F.fromEpochNsDiff(o,i),"hour")}get daysInWeek(){return $t(this,"daysInWeek")}get daysInMonth(){return $t(this,"daysInMonth")}get daysInYear(){return $t(this,"daysInYear")}get monthsInYear(){return $t(this,"monthsInYear")}get inLeapYear(){return $t(this,"inLeapYear")}get offset(){return v(this,H),Za(nn(m(this,V),m(this,C)))}get offsetNanoseconds(){return v(this,H),nn(m(this,V),m(this,C))}with(t,e=void 0){if(v(this,H),!ct(t))throw new TypeError("invalid zoned-date-time-like");Rr(t);const r=m(this,b),i=m(this,V),o=nn(i,m(this,C)),a=Ie(this);let s={...Xt(r,a.isoDate),...a.time,offset:Za(o)};s=$n(r,s,pe(r,t,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond","offset"],"partial"));const c=I(e),u=Jr(c),d=eo(c,"prefer"),l=bi(r,s,k(c)),f=Mr(s.offset);return xt(uo(l.isoDate,l.time,"option",f,i,u,d,!1),i,r)}withPlainTime(t=void 0){v(this,H);const e=m(this,V),r=m(this,b),i=Ie(this).isoDate;let o;return o=t===void 0?gn(e,i):Ot(e,j(i,m(yn(t),st)),"compatible"),xt(o,e,r)}withTimeZone(t){v(this,H);const e=qt(t);return xt(m(this,C),e,m(this,b))}withCalendar(t){v(this,H);const e=Di(t);return xt(m(this,C),m(this,V),e)}add(t,e=void 0){return v(this,H),lc("add",this,t,e)}subtract(t,e=void 0){return v(this,H),lc("subtract",this,t,e)}until(t,e=void 0){return v(this,H),ic("until",this,t,e)}since(t,e=void 0){return v(this,H),ic("since",this,t,e)}round(t){if(v(this,H),t===void 0)throw new TypeError("options parameter is required");const e=typeof t=="string"?zn("smallestUnit",t):I(t),r=Dr(e),i=Ae(e,"halfExpand"),o=ae(e,"smallestUnit","time",un,["day"]),a={day:1,hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[o];if(Ar(r,a,a===1),o==="nanosecond"&&r===1)return xt(m(this,C),m(this,V),m(this,b));const s=m(this,V),c=m(this,C),u=Ie(this);let d;if(o==="day"){const l=u.isoDate,f=se(l.year,l.month,l.day+1),g=gn(s,l),p=gn(s,f),y=h.subtract(p,g);d=F.fromEpochNsDiff(c,g).round(y,i).addToEpochNs(g)}else{const l=es(u,r,o,i),f=nn(s,c);d=uo(l.isoDate,l.time,"option",f,s,"compatible","prefer",!1)}return xt(d,s,m(this,b))}equals(t){v(this,H);const e=kr(t),r=m(this,C),i=m(e,C);return!!h.equal(h.BigInt(r),h.BigInt(i))&&!!Bu(m(this,V),m(e,V))&&Fe(m(this,b),m(e,b))}toString(t=void 0){v(this,H);const e=I(t),r=Ei(e),i=Ti(e),o=(function(f){return an(f,"offset",["auto","never"],"auto")})(e),a=Ae(e,"trunc"),s=ae(e,"smallestUnit","time",void 0);if(s==="hour")throw new RangeError('smallestUnit must be a time unit other than "hour"');const c=(function(f){return an(f,"timeZoneName",["auto","never","critical"],"auto")})(e),{precision:u,unit:d,increment:l}=wi(s,i);return Z0(this,u,r,c,o,{unit:d,increment:l,roundingMode:a})}toLocaleString(t=void 0,e=void 0){v(this,H);const r=I(e),i=Object.create(null);if((function(c,u,d,l){if(u==null)return;const f=Reflect.ownKeys(u);for(let g=0;g<f.length;g++){const p=f[g];if(!d.some((y=>Object.is(y,p)))&&Object.prototype.propertyIsEnumerable.call(u,p)){const y=u[p];c[p]=y}}})(i,r,["timeZone"]),r.timeZone!==void 0)throw new TypeError("ZonedDateTime toLocaleString does not accept a timeZone option");if(i.year===void 0&&i.month===void 0&&i.day===void 0&&i.era===void 0&&i.weekday===void 0&&i.dateStyle===void 0&&i.hour===void 0&&i.minute===void 0&&i.second===void 0&&i.fractionalSecondDigits===void 0&&i.timeStyle===void 0&&i.dayPeriod===void 0&&i.timeZoneName===void 0&&(i.timeZoneName="short"),i.timeZone=m(this,V),X0(i.timeZone))throw new RangeError("toLocaleString does not currently support offset time zones");const o=new ve(t,i),a=Kh.call(o).calendar,s=m(this,b);if(s!=="iso8601"&&a!=="iso8601"&&!Fe(a,s))throw new RangeError(`cannot format ZonedDateTime with calendar ${s} in locale with calendar ${a}`);return o.format(Pe(m(this,C)))}toJSON(){return v(this,H),Z0(this,"auto")}valueOf(){An("ZonedDateTime")}startOfDay(){v(this,H);const t=m(this,V);return xt(gn(t,Ie(this).isoDate),t,m(this,b))}getTimeZoneTransition(t){v(this,H);const e=m(this,V);if(t===void 0)throw new TypeError("options parameter is required");const r=an(typeof t=="string"?zn("direction",t):I(t),"direction",["next","previous"],un);if(r===void 0)throw new TypeError("direction option is required");if(X0(e)||e==="UTC")return null;const i=m(this,C),o=r==="next"?Ys(e,i):Ka(e,i);return o===null?null:xt(o,e,m(this,b))}toInstant(){return v(this,H),Pe(m(this,C))}toPlainDate(){return v(this,H),Vt(Ie(this).isoDate,m(this,b))}toPlainTime(){return v(this,H),en(Ie(this).time)}toPlainDateTime(){return v(this,H),ye(Ie(this),m(this,b))}static from(t,e=void 0){return kr(t,e)}static compare(t,e){const r=kr(t),i=kr(e),o=m(r,C),a=m(i,C);return h.lessThan(h.BigInt(o),h.BigInt(a))?-1:h.greaterThan(h.BigInt(o),h.BigInt(a))?1:0}}function Ie(n){return Te(m(n,V),m(n,C))}function $t(n,t){v(n,H);const e=Ie(n).isoDate;return Si(n).isoToDate(e,{[t]:!0})[t]}function Qn(n,t){return v(n,H),Ie(n).time[t]}ln(e0,"Temporal.ZonedDateTime");var Qh=Object.freeze({__proto__:null,Duration:Tr,Instant:Xs,Now:_d,PlainDate:Ks,PlainDateTime:Qs,PlainMonthDay:Js,PlainTime:Ni,PlainYearMonth:t0,ZonedDateTime:e0});const Jh=[Xs,Ks,Qs,Tr,Js,Ni,t0,e0];for(const n of Jh){const t=Object.getOwnPropertyDescriptor(n,"prototype");(t.configurable||t.enumerable||t.writable)&&(t.configurable=!1,t.enumerable=!1,t.writable=!1,Object.defineProperty(n,"prototype",t))}const t1=globalThis.Temporal,n0=t1??Qh,e1=({year:n,dayOfYear:t})=>n0.PlainDate.from({year:n,month:1,day:1}).add({days:t-1}),n1=n=>{const t=e1(n),e=Math.round(n.minutes);return n0.ZonedDateTime.from({timeZone:n.timeZone,year:t.year,month:t.month,day:t.day,hour:Math.floor(e/60),minute:e%60},{disambiguation:"compatible"})},r0=(n,t)=>{const e=n0.Instant.fromEpochMilliseconds(n.getTime()).toZonedDateTimeISO(t);return{year:e.year,dayOfYear:e.dayOfYear,minutes:e.hour*60+e.minute,timeZone:e.timeZoneId}},r1=n=>new Date(n1(n).epochMilliseconds);/**
 * postprocessing v6.39.5 build Wed Sep 09 2026
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2026 Raoul van Rüschen
 * @license Zlib
 */var i1=(()=>{const n=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),t=new Float32Array([0,0,2,0,0,2]),e=new uu;return e.setAttribute("position",new M0(n,3)),e.setAttribute("uv",new M0(t,2)),e})(),o1=class os{static get fullscreenGeometry(){return i1}constructor(t="Pass",e=new A0,r=new Ml){this.name=t,this.renderer=null,this.scene=e,this.camera=r,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(t){if(this.rtt===t){const e=this.fullscreenMaterial;e!==null&&(e.needsUpdate=!0),this.rtt=!t}}set mainScene(t){}set mainCamera(t){}setRenderer(t){this.renderer=t}isEnabled(){return this.enabled}setEnabled(t){this.enabled=t}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(t){let e=this.screen;e!==null?e.material=t:(e=new cu(os.fullscreenGeometry,t),e.frustumCulled=!1,this.scene===null&&(this.scene=new A0),this.scene.add(e),this.screen=e)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(t){this.fullscreenMaterial=t}getDepthTexture(){return null}setDepthTexture(t,e=ou){}render(t,e,r,i,o){throw new Error("Render method not implemented!")}setSize(t,e){}initialize(t,e,r){}dispose(){for(const t of Object.keys(this)){const e=this[t];(e instanceof au||e instanceof Co||e instanceof su||e instanceof os)&&this[t].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},vd={NONE:0,DEPTH:1},z={ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},a1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",s1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",c1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",u1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",d1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",l1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",h1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",m1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",f1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",g1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",p1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",y1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",_1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",v1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",E1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",T1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",w1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",S1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",b1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",R1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",D1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",A1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",M1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",x1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",I1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",C1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",N1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",O1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",L1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",P1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",U1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",$1="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",H1=new Map([[z.ADD,a1],[z.ALPHA,s1],[z.AVERAGE,c1],[z.COLOR,u1],[z.COLOR_BURN,d1],[z.COLOR_DODGE,l1],[z.DARKEN,h1],[z.DIFFERENCE,m1],[z.DIVIDE,f1],[z.DST,null],[z.EXCLUSION,g1],[z.HARD_LIGHT,p1],[z.HARD_MIX,y1],[z.HUE,_1],[z.INVERT,v1],[z.INVERT_RGB,E1],[z.LIGHTEN,T1],[z.LINEAR_BURN,w1],[z.LINEAR_DODGE,S1],[z.LINEAR_LIGHT,b1],[z.LUMINOSITY,R1],[z.MULTIPLY,D1],[z.NEGATION,A1],[z.NORMAL,M1],[z.OVERLAY,x1],[z.PIN_LIGHT,I1],[z.REFLECT,C1],[z.SATURATION,N1],[z.SCREEN,O1],[z.SOFT_LIGHT,L1],[z.SRC,P1],[z.SUBTRACT,U1],[z.VIVID_LIGHT,$1]]),F1=class extends iu{constructor(n,t=1){super(),this._blendFunction=n,this.opacity=new A(t)}getOpacity(){return this.opacity.value}setOpacity(n){this.opacity.value=n}get blendFunction(){return this._blendFunction}set blendFunction(n){this._blendFunction=n,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(n){this.blendFunction=n}getShaderCode(){return H1.get(this.blendFunction)}},G1=class extends iu{constructor(n,t,{attributes:e=vd.NONE,blendFunction:r=z.NORMAL,defines:i=new Map,uniforms:o=new Map,extensions:a=null,vertexShader:s=null}={}){super(),this.name=n,this.renderer=null,this.attributes=e,this.fragmentShader=t,this.vertexShader=s,this.defines=i,this.uniforms=o,this.extensions=a,this.blendMode=new F1(r),this.blendMode.addEventListener("change",c=>this.setChanged()),this._inputColorSpace=Dl,this._outputColorSpace=Al}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(n){this._inputColorSpace=n,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n,this.setChanged()}set mainScene(n){}set mainCamera(n){}getName(){return this.name}setRenderer(n){this.renderer=n}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(n){this.attributes=n,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(n){this.fragmentShader=n,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(n){this.vertexShader=n,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(n,t=ou){}update(n,t,e){}setSize(n,t){}initialize(n,t,e){}dispose(){for(const n of Object.keys(this)){const t=this[n];(t instanceof au||t instanceof Co||t instanceof su||t instanceof o1)&&this[n].dispose()}}},z1="Invariant failed";function _o(n,t){if(!n)throw new Error(z1)}const Y1=new M;function Ed(n,t,e=new M,r){const{x:i,y:o,z:a}=n,s=t.x,c=t.y,u=t.z,d=i*i*s,l=o*o*c,f=a*a*u,g=d+l+f,p=Math.sqrt(1/g);if(!Number.isFinite(p))return;const y=Y1.copy(n).multiplyScalar(p);if(g<((r==null?void 0:r.centerTolerance)??.1))return e.copy(y);const _=y.multiply(t).multiplyScalar(2);let E=(1-p)*n.length()/(_.length()/2),w=0,S,D,R,G;do{E-=w,S=1/(1+E*s),D=1/(1+E*c),R=1/(1+E*u);const Y=S*S,q=D*D,L=R*R,J=Y*S,W=q*D,$=L*R;G=d*Y+l*q+f*L-1,w=G/((d*J*s+l*W*c+f*$*u)*-2)}while(Math.abs(G)>1e-12);return e.set(i*S,o*D,a*R)}const Jn=new M,Ta=new M,wa=new M,as=class{constructor(t,e,r){this.radii=new M(t,e,r)}get minimumRadius(){return Math.min(this.radii.x,this.radii.y,this.radii.z)}get maximumRadius(){return Math.max(this.radii.x,this.radii.y,this.radii.z)}get flattening(){return 1-this.minimumRadius/this.maximumRadius}get eccentricity(){return Math.sqrt(this.eccentricitySquared)}get eccentricitySquared(){const t=this.maximumRadius**2,e=this.minimumRadius**2;return(t-e)/t}reciprocalRadii(t=new M){const{x:e,y:r,z:i}=this.radii;return t.set(1/e,1/r,1/i)}reciprocalRadiiSquared(t=new M){const{x:e,y:r,z:i}=this.radii;return t.set(1/e**2,1/r**2,1/i**2)}projectOnSurface(t,e=new M,r){return Ed(t,this.reciprocalRadiiSquared(),e,r)}getSurfaceNormal(t,e=new M){return e.multiplyVectors(this.reciprocalRadiiSquared(Jn),t).normalize()}getEastNorthUpVectors(t,e=new M,r=new M,i=new M){this.getSurfaceNormal(t,i),e.set(-t.y,t.x,0).normalize(),r.crossVectors(i,e).normalize()}getEastNorthUpFrame(t,e=new Nt){const r=Jn,i=Ta,o=wa;return this.getEastNorthUpVectors(t,r,i,o),e.makeBasis(r,i,o).setPosition(t)}getNorthUpEastFrame(t,e=new Nt){const r=Jn,i=Ta,o=wa;return this.getEastNorthUpVectors(t,r,i,o),e.makeBasis(i,o,r).setPosition(t)}getIntersection(t,e=new M){const r=this.reciprocalRadii(Jn),i=Ta.copy(r).multiply(t.origin),o=wa.copy(r).multiply(t.direction),a=i.lengthSq(),s=o.lengthSq(),c=i.dot(o),u=c**2-s*(a-1);if(a===1)return e.copy(t.origin);if(a>1){if(c>=0||u<0)return;const d=Math.sqrt(u),l=(-c-d)/s,f=(-c+d)/s;return t.at(Math.min(l,f),e)}if(a<1){const d=c**2-s*(a-1),l=Math.sqrt(d),f=(-c+l)/s;return t.at(f,e)}if(c<0)return t.at(-c/s,e)}getOsculatingSphereCenter(t,e,r=new M){_o(this.radii.x===this.radii.y);const i=this.radii.x**2,o=this.radii.z**2,a=Jn.set(t.x/i,t.y/i,t.z/o).normalize();return r.copy(a.multiplyScalar(-e).add(t))}getNormalAtHorizon(t,e,r=new M){_o(this.radii.x===this.radii.y);const i=this.radii.x**2,o=this.radii.z**2,a=t,s=e;let c=(a.x*s.x+a.y*s.y)/i+a.z*s.z/o;c/=(a.x**2+a.y**2)/i+a.z**2/o;const u=Jn.copy(s).multiplyScalar(-c).add(t);return r.set(u.x/i,u.y/i,u.z/o).normalize()}};as.WGS84=new as(6378137,6378137,6356752314245179e-9);let Ye=as;const Wi=new M,fc=new M,Wr=class ss{constructor(t=0,e=0,r=0){this.longitude=t,this.latitude=e,this.height=r}set(t,e,r){return this.longitude=t,this.latitude=e,r!=null&&(this.height=r),this}clone(){return new ss(this.longitude,this.latitude,this.height)}copy(t){return this.longitude=t.longitude,this.latitude=t.latitude,this.height=t.height,this}equals(t){return t.longitude===this.longitude&&t.latitude===this.latitude&&t.height===this.height}setLongitude(t){return this.longitude=t,this}setLatitude(t){return this.latitude=t,this}setHeight(t){return this.height=t,this}normalize(){return this.longitude<ss.MIN_LONGITUDE&&(this.longitude+=Math.PI*2),this}setFromECEF(t,e){const r=((e==null?void 0:e.ellipsoid)??Ye.WGS84).reciprocalRadiiSquared(Wi),i=Ed(t,r,fc,e);if(i==null)throw new Error(`Could not project position to ellipsoid surface: ${t.toArray()}`);const o=Wi.multiplyVectors(i,r).normalize();this.longitude=Math.atan2(o.y,o.x),this.latitude=Math.asin(o.z);const a=Wi.subVectors(t,i);return this.height=Math.sign(a.dot(t))*a.length(),this}toECEF(t=new M,e){const r=(e==null?void 0:e.ellipsoid)??Ye.WGS84,i=Wi.multiplyVectors(r.radii,r.radii),o=Math.cos(this.latitude),a=fc.set(o*Math.cos(this.longitude),o*Math.sin(this.longitude),Math.sin(this.latitude)).normalize();return t.multiplyVectors(i,a),t.divideScalar(Math.sqrt(a.dot(t))).add(a.multiplyScalar(this.height))}fromArray(t,e=0){return this.longitude=t[e],this.latitude=t[e+1],this.height=t[e+2],this}toArray(t=[],e=0){return t[e]=this.longitude,t[e+1]=this.latitude,t[e+2]=this.height,t}*[Symbol.iterator](){yield this.longitude,yield this.latitude,yield this.height}};Wr.MIN_LONGITUDE=-Math.PI,Wr.MAX_LONGITUDE=Math.PI,Wr.MIN_LATITUDE=-Math.PI/2,Wr.MAX_LATITUDE=Math.PI/2;let Td=Wr;class k1 extends Ls{load(t,e,r,i){const o=new Pl(this.manager);o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(this.withCredentials),o.load(t,a=>{_o(a instanceof ArrayBuffer);try{e(a)}catch(s){i!=null?i(s):console.error(s),this.manager.itemError(t)}},r,i)}}const j1="This is not an object",W1="This is not a Float16Array object",gc="This constructor is not a subclass of Float16Array",wd="The constructor property value is not an object",B1="Species constructor didn't return TypedArray object",V1="Derived constructor created TypedArray object which was too small length",ei="Attempting to access detached ArrayBuffer",cs="Cannot convert undefined or null to object",us="Cannot mix BigInt and other types, use explicit conversions",pc="@@iterator property is not callable",yc="Reduce of empty array with no initial value",q1="The comparison function must be either a function or undefined",Sa="Offset is out of bounds";function nt(n){return(t,...e)=>ne(n,t,e)}function Cr(n,t){return nt(wr(n,t).get)}const{apply:ne,construct:Br,defineProperty:Z1,get:ba,getOwnPropertyDescriptor:wr,getPrototypeOf:Oi,has:ds,ownKeys:Sd,set:_c,setPrototypeOf:bd}=Reflect,X1=Proxy,{EPSILON:K1,MAX_SAFE_INTEGER:vc,isFinite:Rd,isNaN:Sr}=Number,{iterator:ke,species:Q1,toStringTag:i0,for:J1}=Symbol,br=Object,{create:qo,defineProperty:Li,freeze:tm,is:Ec}=br,ls=br.prototype,em=ls.__lookupGetter__?nt(ls.__lookupGetter__):(n,t)=>{if(n==null)throw it(cs);let e=br(n);do{const r=wr(e,t);if(r!==void 0)return tn(r,"get")?r.get:void 0}while((e=Oi(e))!==null)},tn=br.hasOwn||nt(ls.hasOwnProperty),Dd=Array,Ad=Dd.isArray,Zo=Dd.prototype,nm=nt(Zo.join),rm=nt(Zo.push),im=nt(Zo.toLocaleString),o0=Zo[ke],om=nt(o0),{abs:am,trunc:Md}=Math,Xo=ArrayBuffer,sm=Xo.isView,xd=Xo.prototype,cm=nt(xd.slice),um=Cr(xd,"byteLength"),hs=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:null,dm=hs&&Cr(hs.prototype,"byteLength"),a0=Oi(Uint8Array),lm=a0.from,wt=a0.prototype,hm=wt[ke],mm=nt(wt.keys),fm=nt(wt.values),gm=nt(wt.entries),pm=nt(wt.set),Tc=nt(wt.reverse),ym=nt(wt.fill),_m=nt(wt.copyWithin),wc=nt(wt.sort),Pr=nt(wt.slice),vm=nt(wt.subarray),_t=Cr(wt,"buffer"),xn=Cr(wt,"byteOffset"),X=Cr(wt,"length"),Id=Cr(wt,i0),Em=Uint8Array,le=Uint16Array,Sc=(...n)=>ne(lm,le,n),s0=Uint32Array,Tm=Float32Array,kn=Oi([][ke]()),Ko=nt(kn.next),wm=nt((function*(){})().next),Sm=Oi(kn),bm=DataView.prototype,Rm=nt(bm.getUint16),it=TypeError,Ra=RangeError,Cd=WeakSet,Nd=Cd.prototype,Dm=nt(Nd.add),Am=nt(Nd.has),Qo=WeakMap,c0=Qo.prototype,vo=nt(c0.get),Mm=nt(c0.has),u0=nt(c0.set),Od=new Qo,xm=qo(null,{next:{value:function(){const n=vo(Od,this);return Ko(n)}},[ke]:{value:function(){return this}}});function Vr(n){if(n[ke]===o0&&kn.next===Ko)return n;const t=qo(xm);return u0(Od,t,om(n)),t}const Ld=new Qo,Pd=qo(Sm,{next:{value:function(){const n=vo(Ld,this);return wm(n)},writable:!0,configurable:!0}});for(const n of Sd(kn))n!=="next"&&Li(Pd,n,wr(kn,n));function bc(n){const t=qo(Pd);return u0(Ld,t,n),t}function Eo(n){return n!==null&&typeof n=="object"||typeof n=="function"}function Rc(n){return n!==null&&typeof n=="object"}function To(n){return Id(n)!==void 0}function ms(n){const t=Id(n);return t==="BigInt64Array"||t==="BigUint64Array"}function Im(n){try{return Ad(n)?!1:(um(n),!0)}catch{return!1}}function Ud(n){if(hs===null)return!1;try{return dm(n),!0}catch{return!1}}function Cm(n){return Im(n)||Ud(n)}function Dc(n){return Ad(n)?n[ke]===o0&&kn.next===Ko:!1}function Nm(n){return To(n)?n[ke]===hm&&kn.next===Ko:!1}function Bi(n){if(typeof n!="string")return!1;const t=+n;return n!==t+""||!Rd(t)?!1:t===Md(t)}const wo=J1("__Float16Array__");function Om(n){if(!Rc(n))return!1;const t=Oi(n);if(!Rc(t))return!1;const e=t.constructor;if(e===void 0)return!1;if(!Eo(e))throw it(wd);return ds(e,wo)}const fs=1/K1;function Lm(n){return n+fs-fs}const $d=6103515625e-14,Pm=65504,Hd=.0009765625,Ac=Hd*$d,Um=Hd*fs;function $m(n){const t=+n;if(!Rd(t)||t===0)return t;const e=t>0?1:-1,r=am(t);if(r<$d)return e*Lm(r/Ac)*Ac;const i=(1+Um)*r,o=i-(i-r);return o>Pm||Sr(o)?e*(1/0):e*o}const Fd=new Xo(4),Gd=new Tm(Fd),zd=new s0(Fd),Re=new le(512),De=new Em(512);for(let n=0;n<256;++n){const t=n-127;t<-24?(Re[n]=0,Re[n|256]=32768,De[n]=24,De[n|256]=24):t<-14?(Re[n]=1024>>-t-14,Re[n|256]=1024>>-t-14|32768,De[n]=-t-1,De[n|256]=-t-1):t<=15?(Re[n]=t+15<<10,Re[n|256]=t+15<<10|32768,De[n]=13,De[n|256]=13):t<128?(Re[n]=31744,Re[n|256]=64512,De[n]=24,De[n|256]=24):(Re[n]=31744,Re[n|256]=64512,De[n]=13,De[n|256]=13)}function Ce(n){Gd[0]=$m(n);const t=zd[0],e=t>>23&511;return Re[e]+((t&8388607)>>De[e])}const d0=new s0(2048);for(let n=1;n<1024;++n){let t=n<<13,e=0;for(;(t&8388608)===0;)t<<=1,e-=8388608;t&=-8388609,e+=947912704,d0[n]=t|e}for(let n=1024;n<2048;++n)d0[n]=939524096+(n-1024<<13);const Nr=new s0(64);for(let n=1;n<31;++n)Nr[n]=n<<23;Nr[31]=1199570944;Nr[32]=2147483648;for(let n=33;n<63;++n)Nr[n]=2147483648+(n-32<<23);Nr[63]=3347054592;const Yd=new le(64);for(let n=1;n<64;++n)n!==32&&(Yd[n]=1024);function K(n){const t=n>>10;return zd[0]=d0[Yd[t]+(n&1023)]+Nr[t],Gd[0]}function qe(n){const t=+n;return Sr(t)||t===0?0:Md(t)}function Da(n){const t=qe(n);return t<0?0:t<vc?t:vc}function Vi(n,t){if(!Eo(n))throw it(j1);const e=n.constructor;if(e===void 0)return t;if(!Eo(e))throw it(wd);return e[Q1]??t}function ni(n){if(Ud(n))return!1;try{return cm(n,0,0),!1}catch{}return!0}function Mc(n,t){const e=Sr(n),r=Sr(t);if(e&&r)return 0;if(e)return 1;if(r||n<t)return-1;if(n>t)return 1;if(n===0&&t===0){const i=Ec(n,0),o=Ec(t,0);if(!i&&o)return-1;if(i&&!o)return 1}return 0}const l0=2,So=new Qo;function sr(n){return Mm(So,n)||!sm(n)&&Om(n)}function Z(n){if(!sr(n))throw it(W1)}function qi(n,t){const e=sr(n),r=To(n);if(!e&&!r)throw it(B1);if(typeof t=="number"){let i;if(e){const o=P(n);i=X(o)}else i=X(n);if(i<t)throw it(V1)}if(ms(n))throw it(us)}function P(n){const t=vo(So,n);if(t!==void 0){const i=_t(t);if(ni(i))throw it(ei);return t}const e=n.buffer;if(ni(e))throw it(ei);const r=Br(We,[e,n.byteOffset,n.length],n.constructor);return vo(So,r)}function xc(n){const t=X(n),e=[];for(let r=0;r<t;++r)e[r]=K(n[r]);return e}const kd=new Cd;for(const n of Sd(wt)){if(n===i0)continue;const t=wr(wt,n);tn(t,"get")&&typeof t.get=="function"&&Dm(kd,t.get)}const Hm=tm({get(n,t,e){return Bi(t)&&tn(n,t)?K(ba(n,t)):Am(kd,em(n,t))?ba(n,t):ba(n,t,e)},set(n,t,e,r){return Bi(t)&&tn(n,t)?_c(n,t,Ce(e)):_c(n,t,e,r)},getOwnPropertyDescriptor(n,t){if(Bi(t)&&tn(n,t)){const e=wr(n,t);return e.value=K(e.value),e}return wr(n,t)},defineProperty(n,t,e){return Bi(t)&&tn(n,t)&&tn(e,"value")&&(e.value=Ce(e.value)),Z1(n,t,e)}});let We=class vt{constructor(t,e,r){let i;if(sr(t))i=Br(le,[P(t)],new.target);else if(Eo(t)&&!Cm(t)){let a,s;if(To(t)){a=t,s=X(t);const c=_t(t);if(ni(c))throw it(ei);if(ms(t))throw it(us);const u=new Xo(s*l0);i=Br(le,[u],new.target)}else{const c=t[ke];if(c!=null&&typeof c!="function")throw it(pc);c!=null?Dc(t)?(a=t,s=t.length):(a=[...t],s=a.length):(a=t,s=Da(a.length)),i=Br(le,[s],new.target)}for(let c=0;c<s;++c)i[c]=Ce(a[c])}else i=Br(le,arguments,new.target);const o=new X1(i,Hm);return u0(So,o,i),o}static from(t,...e){const r=this;if(!ds(r,wo))throw it(gc);if(r===vt){if(sr(t)&&e.length===0){const d=P(t),l=new le(_t(d),xn(d),X(d));return new vt(_t(Pr(l)))}if(e.length===0)return new vt(_t(Sc(t,Ce)));const c=e[0],u=e[1];return new vt(_t(Sc(t,function(d,...l){return Ce(ne(c,this,[d,...Vr(l)]))},u)))}let i,o;const a=t[ke];if(a!=null&&typeof a!="function")throw it(pc);if(a!=null)Dc(t)?(i=t,o=t.length):Nm(t)?(i=t,o=X(t)):(i=[...t],o=i.length);else{if(t==null)throw it(cs);i=br(t),o=Da(i.length)}const s=new r(o);if(e.length===0)for(let c=0;c<o;++c)s[c]=i[c];else{const c=e[0],u=e[1];for(let d=0;d<o;++d)s[d]=ne(c,u,[i[d],d])}return s}static of(...t){const e=this;if(!ds(e,wo))throw it(gc);const r=t.length;if(e===vt){const o=new vt(r),a=P(o);for(let s=0;s<r;++s)a[s]=Ce(t[s]);return o}const i=new e(r);for(let o=0;o<r;++o)i[o]=t[o];return i}keys(){Z(this);const t=P(this);return mm(t)}values(){Z(this);const t=P(this);return bc((function*(){for(const e of fm(t))yield K(e)})())}entries(){Z(this);const t=P(this);return bc((function*(){for(const[e,r]of gm(t))yield[e,K(r)]})())}at(t){Z(this);const e=P(this),r=X(e),i=qe(t),o=i>=0?i:r+i;if(!(o<0||o>=r))return K(e[o])}with(t,e){Z(this);const r=P(this),i=X(r),o=qe(t),a=o>=0?o:i+o,s=+e;if(a<0||a>=i)throw Ra(Sa);const c=new le(_t(r),xn(r),X(r)),u=new vt(_t(Pr(c))),d=P(u);return d[a]=Ce(s),u}map(t,...e){Z(this);const r=P(this),i=X(r),o=e[0],a=Vi(r,vt);if(a===vt){const c=new vt(i),u=P(c);for(let d=0;d<i;++d){const l=K(r[d]);u[d]=Ce(ne(t,o,[l,d,this]))}return c}const s=new a(i);qi(s,i);for(let c=0;c<i;++c){const u=K(r[c]);s[c]=ne(t,o,[u,c,this])}return s}filter(t,...e){Z(this);const r=P(this),i=X(r),o=e[0],a=[];for(let u=0;u<i;++u){const d=K(r[u]);ne(t,o,[d,u,this])&&rm(a,d)}const s=Vi(r,vt),c=new s(a);return qi(c),c}reduce(t,...e){Z(this);const r=P(this),i=X(r);if(i===0&&e.length===0)throw it(yc);let o,a;e.length===0?(o=K(r[0]),a=1):(o=e[0],a=0);for(let s=a;s<i;++s)o=t(o,K(r[s]),s,this);return o}reduceRight(t,...e){Z(this);const r=P(this),i=X(r);if(i===0&&e.length===0)throw it(yc);let o,a;e.length===0?(o=K(r[i-1]),a=i-2):(o=e[0],a=i-1);for(let s=a;s>=0;--s)o=t(o,K(r[s]),s,this);return o}forEach(t,...e){Z(this);const r=P(this),i=X(r),o=e[0];for(let a=0;a<i;++a)ne(t,o,[K(r[a]),a,this])}find(t,...e){Z(this);const r=P(this),i=X(r),o=e[0];for(let a=0;a<i;++a){const s=K(r[a]);if(ne(t,o,[s,a,this]))return s}}findIndex(t,...e){Z(this);const r=P(this),i=X(r),o=e[0];for(let a=0;a<i;++a){const s=K(r[a]);if(ne(t,o,[s,a,this]))return a}return-1}findLast(t,...e){Z(this);const r=P(this),i=X(r),o=e[0];for(let a=i-1;a>=0;--a){const s=K(r[a]);if(ne(t,o,[s,a,this]))return s}}findLastIndex(t,...e){Z(this);const r=P(this),i=X(r),o=e[0];for(let a=i-1;a>=0;--a){const s=K(r[a]);if(ne(t,o,[s,a,this]))return a}return-1}every(t,...e){Z(this);const r=P(this),i=X(r),o=e[0];for(let a=0;a<i;++a)if(!ne(t,o,[K(r[a]),a,this]))return!1;return!0}some(t,...e){Z(this);const r=P(this),i=X(r),o=e[0];for(let a=0;a<i;++a)if(ne(t,o,[K(r[a]),a,this]))return!0;return!1}set(t,...e){Z(this);const r=P(this),i=qe(e[0]);if(i<0)throw Ra(Sa);if(t==null)throw it(cs);if(ms(t))throw it(us);if(sr(t))return pm(P(this),P(t),i);if(To(t)){const c=_t(t);if(ni(c))throw it(ei)}const o=X(r),a=br(t),s=Da(a.length);if(i===1/0||s+i>o)throw Ra(Sa);for(let c=0;c<s;++c)r[c+i]=Ce(a[c])}reverse(){Z(this);const t=P(this);return Tc(t),this}toReversed(){Z(this);const t=P(this),e=new le(_t(t),xn(t),X(t)),r=new vt(_t(Pr(e))),i=P(r);return Tc(i),r}fill(t,...e){Z(this);const r=P(this);return ym(r,Ce(t),...Vr(e)),this}copyWithin(t,e,...r){Z(this);const i=P(this);return _m(i,t,e,...Vr(r)),this}sort(t){Z(this);const e=P(this),r=t!==void 0?t:Mc;return wc(e,(i,o)=>r(K(i),K(o))),this}toSorted(t){Z(this);const e=P(this);if(t!==void 0&&typeof t!="function")throw new it(q1);const r=t!==void 0?t:Mc,i=new le(_t(e),xn(e),X(e)),o=new vt(_t(Pr(i))),a=P(o);return wc(a,(s,c)=>r(K(s),K(c))),o}slice(t,e){Z(this);const r=P(this),i=Vi(r,vt);if(i===vt){const p=new le(_t(r),xn(r),X(r));return new vt(_t(Pr(p,t,e)))}const o=X(r),a=qe(t),s=e===void 0?o:qe(e);let c;a===-1/0?c=0:a<0?c=o+a>0?o+a:0:c=o<a?o:a;let u;s===-1/0?u=0:s<0?u=o+s>0?o+s:0:u=o<s?o:s;const d=u-c>0?u-c:0,l=new i(d);if(qi(l,d),d===0)return l;const f=_t(r);if(ni(f))throw it(ei);let g=0;for(;c<u;)l[g]=K(r[c]),++c,++g;return l}subarray(t,e){Z(this);const r=P(this),i=Vi(r,vt),o=new le(_t(r),xn(r),X(r)),a=vm(o,t,e),s=new i(_t(a),xn(a),X(a));return qi(s),s}indexOf(t,...e){Z(this);const r=P(this),i=X(r);let o=qe(e[0]);if(o===1/0)return-1;o<0&&(o+=i,o<0&&(o=0));for(let a=o;a<i;++a)if(tn(r,a)&&K(r[a])===t)return a;return-1}lastIndexOf(t,...e){Z(this);const r=P(this),i=X(r);let o=e.length>=1?qe(e[0]):i-1;if(o===-1/0)return-1;o>=0?o=o<i-1?o:i-1:o+=i;for(let a=o;a>=0;--a)if(tn(r,a)&&K(r[a])===t)return a;return-1}includes(t,...e){Z(this);const r=P(this),i=X(r);let o=qe(e[0]);if(o===1/0)return!1;o<0&&(o+=i,o<0&&(o=0));const a=Sr(t);for(let s=o;s<i;++s){const c=K(r[s]);if(a&&Sr(c)||c===t)return!0}return!1}join(t){Z(this);const e=P(this),r=xc(e);return nm(r,t)}toLocaleString(...t){Z(this);const e=P(this),r=xc(e);return im(r,...Vr(t))}get[i0](){if(sr(this))return"Float16Array"}};Li(We,"BYTES_PER_ELEMENT",{value:l0});Li(We,wo,{});bd(We,a0);const bo=We.prototype;Li(bo,"BYTES_PER_ELEMENT",{value:l0});Li(bo,ke,{value:bo.values,writable:!0,configurable:!0});bd(bo,wt);function Fm(n,t,...e){return K(Rm(n,t,...Vr(e)))}function Ic(n){return n instanceof Int8Array||n instanceof Uint8Array||n instanceof Uint8ClampedArray||n instanceof Int16Array||n instanceof Uint16Array||n instanceof Int32Array||n instanceof Uint32Array||n instanceof We||n instanceof Float32Array||n instanceof Float64Array}class Gm extends Ls{constructor(t,e){super(e),this.parser=t}load(t,e,r,i){const o=new k1(this.manager);o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(this.withCredentials),o.load(t,a=>{try{e(this.parser(a))}catch(s){i!=null?i(s):console.error(s),this.manager.itemError(t)}},r,i)}}function zm(n){const t=n instanceof Int8Array?Il:n instanceof Uint8Array?I0:n instanceof Uint8ClampedArray?I0:n instanceof Int16Array?Cl:n instanceof Uint16Array?Nl:n instanceof Int32Array?Ol:n instanceof Uint32Array?Ll:n instanceof We?du:n instanceof Float32Array?C0:n instanceof Float64Array?C0:null;return _o(t!=null),t}class Aa extends Ls{constructor(t,e,r={},i){super(i),this.textureClass=t,this.parser=e,this.options={format:xl,minFilter:x0,magFilter:x0,...r}}load(t,e,r,i){const o=new this.textureClass,a=new Gm(this.parser,this.manager);return a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(t,s=>{o.image.data=s instanceof We?new Uint16Array(s.buffer):s;const{width:c,height:u,depth:d,...l}=this.options;c!=null&&(o.image.width=c),u!=null&&(o.image.height=u),"depth"in o.image&&d!=null&&(o.image.depth=d),o.type=zm(s),Object.assign(o,l),o.needsUpdate=!0,e==null||e(o)},r,i),o}}const Ro=Ps.clamp,gs=Ps.degToRad;function Ym(n,t,e,r=0,i=1){return Ps.mapLinear(n,t,e,r,i)}function km(n){return Math.min(Math.max(n,0),1)}function ft(n){return(t,e)=>{t instanceof Co?Object.defineProperty(t,e,{enumerable:!0,get(){var r;return((r=this.defines)==null?void 0:r[n])!=null},set(r){var i;r!==this[e]&&(r?(this.defines??(this.defines={}),this.defines[n]="1"):(i=this.defines)==null||delete i[n],this.needsUpdate=!0)}}):Object.defineProperty(t,e,{enumerable:!0,get(){return this.defines.has(n)},set(r){r!==this[e]&&(r?this.defines.set(n,"1"):this.defines.delete(n),this.setChanged())}})}}function Cc(n){return typeof n=="number"?Math.floor(n):typeof n=="string"?parseInt(n,10):typeof n=="boolean"?+n:0}function jm(n,{min:t=Number.MIN_SAFE_INTEGER,max:e=Number.MAX_SAFE_INTEGER}={}){return(r,i)=>{r instanceof Co?Object.defineProperty(r,i,{enumerable:!0,get(){var a;const o=(a=this.defines)==null?void 0:a[n];return o!=null?Cc(o):0},set(o){const a=this[i];o!==a&&(this.defines??(this.defines={}),this.defines[n]=Ro(o,t,e).toFixed(0),this.needsUpdate=!0)}}):Object.defineProperty(r,i,{enumerable:!0,get(){const o=this.defines.get(n);return o!=null?Cc(o):0},set(o){const a=this[i];o!==a&&(this.defines.set(n,Ro(o,t,e).toFixed(0)),this.setChanged())}})}}const Wm=/^[ \t]*#include +"([\w\d./]+)"/gm;function Jo(n,t){return n.replace(Wm,(e,r)=>{const i=r.split("/").reduce((o,a)=>typeof o!="string"&&o!=null?o[a]:void 0,t);if(typeof i!="string")throw new Error(`Could not find include for ${r}.`);return Jo(i,t)})}let Zi;function Bm(){if(Zi!=null)return Zi;const n=new Uint32Array([268435456]);return Zi=new Uint8Array(n.buffer,n.byteOffset,n.byteLength)[0]===0,Zi}function Vm(n,t,e,r=!0){if(r===Bm())return new t(n);const i=Object.assign(new DataView(n),{getFloat16(a,s){return Fm(this,a,s)}}),o=new t(i.byteLength/t.BYTES_PER_ELEMENT);for(let a=0,s=0;a<o.length;++a,s+=t.BYTES_PER_ELEMENT)o[a]=i[e](s,r);return o}const Ma=(n,t)=>Vm(n,We,"getFloat16",t);const qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*(?:i\s*\+\+|\+\+\s*i)\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(n,t,e,r){let i="";for(let o=parseInt(t,10);o<parseInt(e,10);++o)i+=r.replace(/\[\s*i\s*\]/g,`[${o}]`).replace(/UNROLLED_LOOP_INDEX/g,`${o}`);return i}function Xm(n){return n.replace(qm,Zm)}const Km=`// Reference: https://github.com/mrdoob/three.js/blob/r171/examples/jsm/csm/CSMShader.js

#ifndef SHADOW_CASCADE_COUNT
#error "SHADOW_CASCADE_COUNT macro must be defined."
#endif // SHADOW_CASCADE_COUNT

int getCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);
  vec2 interval;
  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    if (depth >= interval.x && depth < interval.y) {
      return UNROLLED_LOOP_INDEX;
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end
  return SHADOW_CASCADE_COUNT - 1;
}

int getFadedCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far,
  const float jitter
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);

  vec2 interval;
  float intervalCenter;
  float closestEdge;
  float margin;
  int nextIndex = -1;
  int prevIndex = -1;
  float alpha;

  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    intervalCenter = (interval.x + interval.y) * 0.5;
    closestEdge = depth < intervalCenter ? interval.x : interval.y;
    margin = closestEdge * closestEdge * 0.5;
    interval += margin * vec2(-0.5, 0.5);

    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    if (depth >= interval.x && depth < interval.y) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate(min(depth - interval.x, interval.y - depth) / margin);
    }
    #else // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    // Don't fade out the last cascade.
    if (depth >= interval.x) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate((depth - interval.x) / margin);
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end

  return jitter <= alpha
    ? nextIndex
    : prevIndex;
}
`,Qm=`// cSpell:words logdepthbuf

#ifdef DEPTH_PACKING
float readDepthValue(const sampler2D depthBuffer, const vec2 uv) {
  #if DEPTH_PACKING == 3201
  return unpackRGBAToDepth(texture(depthBuffer, uv));
  #else // DEPTH_PACKING == 3201
  return texture(depthBuffer, uv).r;
  #endif // DEPTH_PACKING == 3201
}
#endif // DEPTH_PACKING

float reverseLogDepth(const float depth, const float near, const float far) {
  #if defined(USE_LOGDEPTHBUF) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  float d = pow(2.0, depth * log2(far + 1.0)) - 1.0;
  float a = far / (far - near);
  float b = far * near / (near - far);
  return a + b / d;
  #else // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  return depth;
  #endif // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
}

float linearizeDepth(const float depth, const float near, const float far) {
  float ndc = depth * 2.0 - 1.0;
  return 2.0 * near * far / (far + near - ndc * (far - near));
}
`,Jm=`// Reference: https://advances.realtimerendering.com/s2014/index.html#_NEXT_GENERATION_POST

float interleavedGradientNoise(const vec2 coord) {
  const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
  return fract(magic.z * fract(dot(coord, magic.xy)));
}
`,tf=`#if !defined(saturate)
#define saturate(a) clamp(a, 0.0, 1.0)
#endif // !defined(saturate)

float remap(const float x, const float min1, const float max1, const float min2, const float max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1, const vec2 min2, const vec2 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1, const vec3 min2, const vec3 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1, const vec4 min2, const vec4 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

float remapClamped(
  const float x,
  const float min1,
  const float max1,
  const float min2,
  const float max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec2 remapClamped(
  const vec2 x,
  const vec2 min1,
  const vec2 max1,
  const vec2 min2,
  const vec2 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec3 remapClamped(
  const vec3 x,
  const vec3 min1,
  const vec3 max1,
  const vec3 min2,
  const vec3 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec4 remapClamped(
  const vec4 x,
  const vec4 min1,
  const vec4 max1,
  const vec4 min2,
  const vec4 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

// Implicitly remap to 0 and 1
float remap(const float x, const float min1, const float max1) {
  return (x - min1) / (max1 - min1);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1) {
  return (x - min1) / (max1 - min1);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1) {
  return (x - min1) / (max1 - min1);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1) {
  return (x - min1) / (max1 - min1);
}

float remapClamped(const float x, const float min1, const float max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec2 remapClamped(const vec2 x, const vec2 min1, const vec2 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec3 remapClamped(const vec3 x, const vec3 min1, const vec3 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec4 remapClamped(const vec4 x, const vec4 min1, const vec4 max1) {
  return saturate((x - min1) / (max1 - min1));
}
`,ef=`// Reference: https://jcgt.org/published/0003/02/01/paper.pdf

vec2 signNotZero(vec2 v) {
  return vec2(v.x >= 0.0 ? 1.0 : -1.0, v.y >= 0.0 ? 1.0 : -1.0);
}

vec2 packNormalToVec2(vec3 v) {
  vec2 p = v.xy * (1.0 / (abs(v.x) + abs(v.y) + abs(v.z)));
  return v.z <= 0.0
    ? (1.0 - abs(p.yx)) * signNotZero(p)
    : p;
}

vec3 unpackVec2ToNormal(vec2 e) {
  vec3 v = vec3(e.xy, 1.0 - abs(e.x) - abs(e.y));
  if (v.z < 0.0) {
    v.xy = (1.0 - abs(v.yx)) * signNotZero(v.xy);
  }
  return normalize(v);
}
`,nf=`float raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b - sqrt(discriminant)) * 0.5;
}

float raySphereFirstIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b - sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereFirstIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

float raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b + sqrt(discriminant)) * 0.5;
}

float raySphereSecondIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b + sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereSecondIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  if (discriminant < 0.0) {
    intersection1 = -1.0;
    intersection2 = -1.0;
    return;
  } else {
    float Q = sqrt(discriminant);
    intersection1 = (-b - Q) * 0.5;
    intersection2 = (-b + Q) * 0.5;
  }
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  vec4 Q = sqrt(max(vec4(0.0), discriminant));
  intersection1 = mix((-b - Q) * 0.5, vec4(-1.0), mask);
  intersection2 = mix((-b + Q) * 0.5, vec4(-1.0), mask);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}
`,rf=`vec3 screenToView(
  const vec2 uv,
  const float depth,
  const float viewZ,
  const mat4 projectionMatrix,
  const mat4 inverseProjectionMatrix
) {
  vec4 clip = vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
  float clipW = projectionMatrix[2][3] * viewZ + projectionMatrix[3][3];
  clip *= clipW;
  return (inverseProjectionMatrix * clip).xyz;
}
`,of=`// Reference: https://www.gamedev.net/tutorials/programming/graphics/contact-hardening-soft-shadows-made-fast-r4906/

vec2 vogelDisk(const int index, const int sampleCount, const float phi) {
  const float goldenAngle = 2.39996322972865332;
  float r = sqrt(float(index) + 0.5) / sqrt(float(sampleCount));
  float theta = float(index) * goldenAngle + phi;
  return r * vec2(cos(theta), sin(theta));
}
`,af=Km,sf=Qm,cf=Jm,uf=tf,df=ef,jd=nf,lf=rf,hf=of,mf="eac103980f20c0956f2d3215833e73514be08462",xa=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${mf}/packages/atmosphere/assets`,ta=64,ea=16,h0=32,m0=128,f0=32,g0=8,ff=g0*f0,gf=m0,pf=h0,na=256,ra=64,Do=1/1e3,yf=new M;function ia(n,t,e,r){const i=e.projectOnSurface(n,yf);return i!=null?e.getOsculatingSphereCenter(i,t,r).negate():r.setScalar(0)}const p0=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

Number ClampCosine(const Number mu) {
  return clamp(mu, Number(-1.0), Number(1.0));
}

Length ClampDistance(const Length d) {
  return max(d, 0.0 * m);
}

Length ClampRadius(const AtmosphereParameters atmosphere, const Length r) {
  return clamp(r, atmosphere.bottom_radius, atmosphere.top_radius);
}

Length SafeSqrt(const Area a) {
  return sqrt(max(a, 0.0 * m2));
}

Length DistanceToTopAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.top_radius * atmosphere.top_radius;
  return ClampDistance(-r * mu + SafeSqrt(discriminant));
}

Length DistanceToBottomAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius;
  return ClampDistance(-r * mu - SafeSqrt(discriminant));
}

bool RayIntersectsGround(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  return mu < 0.0 && r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius >= 0.0 * m2;
}

Number GetTextureCoordFromUnitRange(const Number x, const int texture_size) {
  return 0.5 / Number(texture_size) + x * (1.0 - 1.0 / Number(texture_size));
}

vec2 GetTransmittanceTextureUvFromRMu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the top atmosphere boundary for the ray (r,mu), and its minimum
  // and maximum values over all mu - obtained for (r,1) and (r,mu_horizon).
  Length d = DistanceToTopAtmosphereBoundary(atmosphere, r, mu);
  Length d_min = atmosphere.top_radius - r;
  Length d_max = rho + H;
  Number x_mu = (d - d_min) / (d_max - d_min);
  Number x_r = rho / H;
  return vec2(GetTextureCoordFromUnitRange(x_mu, TRANSMITTANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, TRANSMITTANCE_TEXTURE_HEIGHT));
}

DimensionlessSpectrum GetTransmittanceToTopAtmosphereBoundary(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  vec2 uv = GetTransmittanceTextureUvFromRMu(atmosphere, r, mu);
  // @shotamatsuda: Added for the precomputation stage in half-float precision.
  #ifdef TRANSMITTANCE_PRECISION_LOG
  // Manually interpolate the transmittance instead of the optical depth.
  const vec2 size = vec2(TRANSMITTANCE_TEXTURE_WIDTH, TRANSMITTANCE_TEXTURE_HEIGHT);
  const vec3 texel_size = vec3(1.0 / size, 0.0);
  vec2 coord = (uv * size) - 0.5;
  vec2 i = (floor(coord) + 0.5) * texel_size.xy;
  vec2 f = fract(coord);
  vec4 t1 = exp(-texture(transmittance_texture, i));
  vec4 t2 = exp(-texture(transmittance_texture, i + texel_size.xz));
  vec4 t3 = exp(-texture(transmittance_texture, i + texel_size.zy));
  vec4 t4 = exp(-texture(transmittance_texture, i + texel_size.xy));
  return DimensionlessSpectrum(mix(mix(t1, t2, f.x), mix(t3, t4, f.x), f.y));
  #else // TRANSMITTANCE_PRECISION_LOG
  return DimensionlessSpectrum(texture(transmittance_texture, uv));
  #endif // TRANSMITTANCE_PRECISION_LOG
}

DimensionlessSpectrum GetTransmittance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu, const Length d,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(d >= 0.0 * m);

  Length r_d = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_d = ClampCosine((r * mu + d) / r_d);

  if (ray_r_mu_intersects_ground) {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, -mu_d) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, -mu),
        DimensionlessSpectrum(1.0));
  } else {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, mu) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, mu_d),
        DimensionlessSpectrum(1.0));
  }
}

DimensionlessSpectrum GetTransmittanceToSun(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu_s) {
  Number sin_theta_h = atmosphere.bottom_radius / r;
  Number cos_theta_h = -sqrt(max(1.0 - sin_theta_h * sin_theta_h, 0.0));
  return GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu_s) *
      smoothstep(-sin_theta_h * atmosphere.sun_angular_radius / rad,
                 sin_theta_h * atmosphere.sun_angular_radius / rad,
                 mu_s - cos_theta_h);
}

InverseSolidAngle RayleighPhaseFunction(const Number nu) {
  InverseSolidAngle k = 3.0 / (16.0 * PI * sr);
  return k * (1.0 + nu * nu);
}

InverseSolidAngle MiePhaseFunction(const Number g, const Number nu) {
  InverseSolidAngle k = 3.0 / (8.0 * PI * sr) * (1.0 - g * g) / (2.0 + g * g);
  return k * (1.0 + nu * nu) / pow(1.0 + g * g - 2.0 * g * nu, 1.5);
}

vec4 GetScatteringTextureUvwzFromRMuMuSNu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  assert(nu >= -1.0 && nu <= 1.0);

  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  Number u_r = GetTextureCoordFromUnitRange(rho / H, SCATTERING_TEXTURE_R_SIZE);

  // Discriminant of the quadratic equation for the intersections of the ray
  // (r,mu) with the ground (see RayIntersectsGround).
  Length r_mu = r * mu;
  Area discriminant =
      r_mu * r_mu - r * r + atmosphere.bottom_radius * atmosphere.bottom_radius;
  Number u_mu;
  if (ray_r_mu_intersects_ground) {
    // Distance to the ground for the ray (r,mu), and its minimum and maximum
    // values over all mu - obtained for (r,-1) and (r,mu_horizon).
    Length d = -r_mu - SafeSqrt(discriminant);
    Length d_min = r - atmosphere.bottom_radius;
    Length d_max = rho;
    u_mu = 0.5 - 0.5 * GetTextureCoordFromUnitRange(d_max == d_min ? 0.0 :
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  } else {
    // Distance to the top atmosphere boundary for the ray (r,mu), and its
    // minimum and maximum values over all mu - obtained for (r,1) and
    // (r,mu_horizon).
    Length d = -r_mu + SafeSqrt(discriminant + H * H);
    Length d_min = atmosphere.top_radius - r;
    Length d_max = rho + H;
    u_mu = 0.5 + 0.5 * GetTextureCoordFromUnitRange(
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  }

  Length d = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, mu_s);
  Length d_min = atmosphere.top_radius - atmosphere.bottom_radius;
  Length d_max = H;
  Number a = (d - d_min) / (d_max - d_min);
  Length D = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, atmosphere.mu_s_min);
  Number A = (D - d_min) / (d_max - d_min);
  // An ad-hoc function equal to 0 for mu_s = mu_s_min (because then d = D and
  // thus a = A), equal to 1 for mu_s = 1 (because then d = d_min and thus
  // a = 0), and with a large slope around mu_s = 0, to get more texture
  // samples near the horizon.
  Number u_mu_s = GetTextureCoordFromUnitRange(
      max(1.0 - a / A, 0.0) / (1.0 + a), SCATTERING_TEXTURE_MU_S_SIZE);

  Number u_nu = (nu + 1.0) / 2.0;
  return vec4(u_nu, u_mu_s, u_mu, u_r);
}

vec2 GetIrradianceTextureUvFromRMuS(const AtmosphereParameters atmosphere,
    const Length r, const Number mu_s) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  Number x_r = (r - atmosphere.bottom_radius) /
      (atmosphere.top_radius - atmosphere.bottom_radius);
  Number x_mu_s = mu_s * 0.5 + 0.5;
  return vec2(GetTextureCoordFromUnitRange(x_mu_s, IRRADIANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, IRRADIANCE_TEXTURE_HEIGHT));
}

IrradianceSpectrum GetIrradiance(
    const AtmosphereParameters atmosphere,
    const IrradianceTexture irradiance_texture,
    const Length r, const Number mu_s) {
  vec2 uv = GetIrradianceTextureUvFromRMuS(atmosphere, r, mu_s);
  return IrradianceSpectrum(texture(irradiance_texture, uv));
}
`,y0=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/definitions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#define assert(x)

#define Length float
#define Wavelength float
#define Angle float
#define SolidAngle float
#define Power float
#define LuminousPower float

#define Number float
#define InverseLength float
#define Area float
#define Volume float
#define NumberDensity float
#define Irradiance float
#define Radiance float
#define SpectralPower float
#define SpectralIrradiance float
#define SpectralRadiance float
#define SpectralRadianceDensity float
#define ScatteringCoefficient float
#define InverseSolidAngle float
#define LuminousIntensity float
#define Luminance float
#define Illuminance float

// A generic function from Wavelength to some other type.
#define AbstractSpectrum vec3
// A function from Wavelength to Number.
#define DimensionlessSpectrum vec3
// A function from Wavelength to SpectralPower.
#define PowerSpectrum vec3
// A function from Wavelength to SpectralIrradiance.
#define IrradianceSpectrum vec3
// A function from Wavelength to SpectralRadiance.
#define RadianceSpectrum vec3
// A function from Wavelength to SpectralRadianceDensity.
#define RadianceDensitySpectrum vec3
// A function from Wavelength to ScatteringCoefficient.
#define ScatteringSpectrum vec3

// A position in 3D (3 length values).
#define Position vec3
// A unit direction vector in 3D (3 unit-less values).
#define Direction vec3
// A vector of 3 luminance values.
#define Luminance3 vec3
// A vector of 3 illuminance values.
#define Illuminance3 vec3

#define TransmittanceTexture sampler2D
#define AbstractScatteringTexture sampler3D
#define ReducedScatteringTexture sampler3D
#define ScatteringTexture sampler3D
#define ScatteringDensityTexture sampler3D
#define IrradianceTexture sampler2D

const Length m = 1.0;
const Wavelength nm = 1.0;
const Angle rad = 1.0;
const SolidAngle sr = 1.0;
const Power watt = 1.0;
const LuminousPower lm = 1.0;

#if !defined(PI)
const float PI = 3.14159265358979323846;
#endif // !defined(PI)

const Length km = 1000.0 * m;
const Area m2 = m * m;
const Volume m3 = m * m * m;
const Angle pi = PI * rad;
const Angle deg = pi / 180.0;
const Irradiance watt_per_square_meter = watt / m2;
const Radiance watt_per_square_meter_per_sr = watt / (m2 * sr);
const SpectralIrradiance watt_per_square_meter_per_nm = watt / (m2 * nm);
const SpectralRadiance watt_per_square_meter_per_sr_per_nm = watt / (m2 * sr * nm);
const SpectralRadianceDensity watt_per_cubic_meter_per_sr_per_nm = watt / (m3 * sr * nm);
const LuminousIntensity cd = lm / sr;
const LuminousIntensity kcd = 1000.0 * cd;
const Luminance cd_per_square_meter = cd / m2;
const Luminance kcd_per_square_meter = kcd / m2;

struct DensityProfileLayer {
  Length width;
  Number exp_term;
  InverseLength exp_scale;
  InverseLength linear_term;
  Number constant_term;
};

struct DensityProfile {
  DensityProfileLayer layers[2];
};

// See AtmosphereParameter.ts for further details.
struct AtmosphereParameters {
  IrradianceSpectrum solar_irradiance;
  Angle sun_angular_radius;
  Length bottom_radius;
  Length top_radius;
  DensityProfile rayleigh_density;
  ScatteringSpectrum rayleigh_scattering;
  DensityProfile mie_density;
  ScatteringSpectrum mie_scattering;
  ScatteringSpectrum mie_extinction;
  Number mie_phase_function_g;
  DensityProfile absorption_density;
  ScatteringSpectrum absorption_extinction;
  DimensionlessSpectrum ground_albedo;
  Number mu_s_min;
};
`,_0=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#ifdef COMBINED_SCATTERING_TEXTURES
vec3 GetExtrapolatedSingleMieScattering(
    const AtmosphereParameters atmosphere, const vec4 scattering) {
  // Algebraically this can never be negative, but rounding errors can produce
  // that effect for sufficiently short view rays.
  // @shotamatsuda: Avoid division by infinitesimal values.
  // See https://github.com/takram-design-engineering/three-geospatial/issues/47
  if (scattering.r < 1e-5) {
    return vec3(0.0);
  }
  return scattering.rgb * scattering.a / scattering.r *
	    (atmosphere.rayleigh_scattering.r / atmosphere.mie_scattering.r) *
	    (atmosphere.mie_scattering / atmosphere.rayleigh_scattering);
}
#endif // COMBINED_SCATTERING_TEXTURES

IrradianceSpectrum GetCombinedScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground,
    out IrradianceSpectrum single_mie_scattering) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
#ifdef COMBINED_SCATTERING_TEXTURES
  vec4 combined_scattering =
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp;
  IrradianceSpectrum scattering = IrradianceSpectrum(combined_scattering);
  single_mie_scattering =
      GetExtrapolatedSingleMieScattering(atmosphere, combined_scattering);
#else // COMBINED_SCATTERING_TEXTURES
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  single_mie_scattering = IrradianceSpectrum(
      texture(single_mie_scattering_texture, uvw0) * (1.0 - lerp) +
      texture(single_mie_scattering_texture, uvw1) * lerp);
#endif // COMBINED_SCATTERING_TEXTURES
  return scattering;
}

// @shotamatsuda: Added for reading higher-order scattering texture.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
IrradianceSpectrum GetScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  return scattering;
}
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

RadianceSpectrum GetSkyRadiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, const Direction view_ray, const Length shadow_length,
    const Direction sun_direction,
    out DimensionlessSpectrum transmittance) {
  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  } else if (r > atmosphere.top_radius) {
    // If the view ray does not intersect the atmosphere, simply return 0.
    transmittance = DimensionlessSpectrum(1.0);
    return RadianceSpectrum(0.0 * watt_per_square_meter_per_sr_per_nm);
  }
  // Compute the r, mu, mu_s and nu parameters needed for the texture lookups.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);

  // @shotamatsuda: For rendering points below the bottom atmosphere.
  #ifdef GROUND
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);
  #else // GROUND
  bool ray_r_mu_intersects_ground = false;
  #endif // GROUND

  transmittance = ray_r_mu_intersects_ground ? DimensionlessSpectrum(0.0) :
      GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu);
  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering;
  if (shadow_length == 0.0 * m) {
    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r, mu, mu_s, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
  } else {
    // Case of light shafts (shadow_length is the total length noted l in our
    // paper): we omit the scattering between the camera and the point at
    // distance l, by implementing Eq. (18) of the paper (shadow_transmittance
    // is the T(x,x_s) term, scattering is the S|x_s=x+lv term).
    Length d = shadow_length;
    Length r_p =
        ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
    Number mu_p = (r * mu + d) / r_p;
    Number mu_s_p = (r * mu_s + d * nu) / r_p;

    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
    DimensionlessSpectrum shadow_transmittance =
        GetTransmittance(atmosphere, transmittance_texture,
            r, mu, shadow_length, ray_r_mu_intersects_ground);
    // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    IrradianceSpectrum higher_order_scattering = GetScattering(
        atmosphere, higher_order_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
    IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
    scattering = single_scattering * shadow_transmittance + higher_order_scattering;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    scattering = scattering * shadow_transmittance;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    single_mie_scattering = single_mie_scattering * shadow_transmittance;
  }
  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

// @shotamatsuda: Returns the point on the ray closest to the origin.
vec3 ClosestPointOnRay(const Position camera, const Position point) {
  Position ray = point - camera;
  Number t = clamp(-dot(camera, ray) / dot(ray, ray), 0.0, 1.0);
  return camera + t * ray;
}

vec2 RaySphereIntersections(
    const Position camera, const Direction direction, const Length radius) {
  float b = 2.0 * dot(direction, camera);
  float c = dot(camera, camera) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  float Q = sqrt(discriminant);
  return vec2(-b - Q, -b + Q) * 0.5;
}

// @shotamatsuda: Clip the view ray at the bottom atmosphere boundary.
bool ClipAtBottomAtmosphere(
    const AtmosphereParameters atmosphere,
    const Direction view_ray, inout Position camera, inout Position point) {
  const Length eps = 0.0;
  Length bottom_radius = atmosphere.bottom_radius + eps;
  Length r_camera = length(camera);
  Length r_point = length(point);
  bool camera_below = r_camera < bottom_radius;
  bool point_below = r_point < bottom_radius;

  vec2 t = RaySphereIntersections(camera, view_ray, bottom_radius);
  Position intersection = camera + view_ray * (camera_below ? t.y : t.x);
  camera = camera_below ? intersection : camera;
  point = point_below ? intersection : point;

  return camera_below && point_below;
}

RadianceSpectrum GetSkyRadianceToPoint(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  // @shotamatsuda: Avoid artifacts when the ray does not intersect the top
  // atmosphere boundary.
  if (length(ClosestPointOnRay(camera, point)) > atmosphere.top_radius) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  Direction view_ray = normalize(point - camera);
  if (ClipAtBottomAtmosphere(atmosphere, view_ray, camera, point)) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  }

  // Compute the r, mu, mu_s and nu parameters for the first texture lookup.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);
  Length d = length(point - camera);
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);

  // @shotamatsuda: Hack to avoid rendering artifacts near the horizon, due to
  // finite atmosphere texture resolution and finite floating point precision.
  // See: https://github.com/ebruneton/precomputed_atmospheric_scattering/pull/32
  if (!ray_r_mu_intersects_ground) {
    Number mu_horizon = -SafeSqrt(1.0 -
        (atmosphere.bottom_radius * atmosphere.bottom_radius) / (r * r));
    const Number eps = 0.004;
    mu = max(mu, mu_horizon + eps);
  }

  transmittance = GetTransmittance(atmosphere, transmittance_texture,
      r, mu, d, ray_r_mu_intersects_ground);

  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground,
      single_mie_scattering);

  // Compute the r, mu, mu_s and nu parameters for the second texture lookup.
  // If shadow_length is not 0 (case of light shafts), we want to ignore the
  // scattering along the last shadow_length meters of the view ray, which we
  // do by subtracting shadow_length from d (this way scattering_p is equal to
  // the S|x_s=x_0-lv term in Eq. (17) of our paper).
  d = max(d - shadow_length, 0.0 * m);
  Length r_p = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_p = (r * mu + d) / r_p;
  Number mu_s_p = (r * mu_s + d * nu) / r_p;

  IrradianceSpectrum single_mie_scattering_p;
  IrradianceSpectrum scattering_p = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
      single_mie_scattering_p);

  // Combine the lookup results to get the scattering between camera and point.
  DimensionlessSpectrum shadow_transmittance = transmittance;
  if (shadow_length > 0.0 * m) {
    // This is the T(x,x_s) term in Eq. (17) of our paper, for light shafts.
    shadow_transmittance = GetTransmittance(atmosphere, transmittance_texture,
        r, mu, d, ray_r_mu_intersects_ground);
  }
  // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  IrradianceSpectrum higher_order_scattering = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
  IrradianceSpectrum higher_order_scattering_p = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering_p =
      scattering_p - higher_order_scattering_p;
  scattering =
      single_scattering - shadow_transmittance * single_scattering_p +
      higher_order_scattering - transmittance * higher_order_scattering_p;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  scattering = scattering - shadow_transmittance * scattering_p;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

  single_mie_scattering =
      single_mie_scattering - shadow_transmittance * single_mie_scattering_p;
#ifdef COMBINED_SCATTERING_TEXTURES
  single_mie_scattering = GetExtrapolatedSingleMieScattering(
      atmosphere, vec4(scattering, single_mie_scattering.r));
#endif // COMBINED_SCATTERING_TEXTURES

  // Hack to avoid rendering artifacts when the sun is below the horizon.
  single_mie_scattering = single_mie_scattering *
      smoothstep(Number(0.0), Number(0.01), mu_s);

  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

IrradianceSpectrum GetSunAndSkyIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance (approximated if the surface is not horizontal).
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      (1.0 + dot(normal, point) / r) * 0.5;

  // Direct irradiance.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(
          atmosphere, transmittance_texture, r, mu_s) *
      max(dot(normal, sun_direction), 0.0);
}

// @shotamatsuda: Added for the clouds.
IrradianceSpectrum GetSunAndSkyScalarIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance. Integral over sphere yields 2π.
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      2.0 * PI;

  // Direct irradiance. Omit the cosine term.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(atmosphere, transmittance_texture, r, mu_s);
}

Luminance3 GetSolarLuminance() {
  return ATMOSPHERE.solar_irradiance /
      (PI * ATMOSPHERE.sun_angular_radius * ATMOSPHERE.sun_angular_radius) *
      SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminance(
    const Position camera, Direction view_ray, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadiance(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, view_ray, shadow_length, sun_direction,
      transmittance) * SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminanceToPoint(
    const Position camera, const Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadianceToPoint(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, point, shadow_length, sun_direction, transmittance) *
      SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Illuminance3 GetSunAndSkyIlluminance(
    const Position p, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p, normal,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

// @shotamatsuda: Added for the clouds.
Illuminance3 GetSunAndSkyScalarIlluminance(
    const Position p, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyScalarIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

#define GetSolarRadiance GetSolarLuminance
#define GetSkyRadiance GetSkyLuminance
#define GetSkyRadianceToPoint GetSkyLuminanceToPoint
#define GetSunAndSkyIrradiance GetSunAndSkyIlluminance
#define GetSunAndSkyScalarIrradiance GetSunAndSkyScalarIlluminance
`,_f=new M(.2126,.7152,.0722),vf=["solarIrradiance","sunAngularRadius","bottomRadius","topRadius","rayleighDensity","rayleighScattering","mieDensity","mieScattering","mieExtinction","miePhaseFunctionG","absorptionDensity","absorptionExtinction","groundAlbedo","muSMin","skyRadianceToLuminance","sunRadianceToLuminance"];function Ef(n,t){if(t!=null)for(const e of vf){const r=t[e];r!=null&&(n[e]instanceof M?n[e].copy(r):n[e]=r)}}class tr{constructor(t,e,r,i,o){this.width=t,this.expTerm=e,this.expScale=r,this.linearTerm=i,this.constantTerm=o}toUniform(){return new A({width:this.width,exp_term:this.expTerm,exp_scale:this.expScale,linear_term:this.linearTerm,constant_term:this.constantTerm})}}const ps=class{constructor(t){this.solarIrradiance=new M(1.474,1.8504,1.91198),this.sunAngularRadius=.004675,this.bottomRadius=636e4,this.topRadius=642e4,this.rayleighDensity=[new tr(0,0,0,0,0),new tr(0,1,-.125,0,0)],this.rayleighScattering=new M(.005802,.013558,.0331),this.mieDensity=[new tr(0,0,0,0,0),new tr(0,1,-.833333,0,0)],this.mieScattering=new M(.003996,.003996,.003996),this.mieExtinction=new M(.00444,.00444,.00444),this.miePhaseFunctionG=.8,this.absorptionDensity=[new tr(25,0,0,1/15,-2/3),new tr(0,0,0,-1/15,8/3)],this.absorptionExtinction=new M(65e-5,.001881,85e-6),this.groundAlbedo=new Ln().setScalar(.1),this.muSMin=Math.cos(gs(120)),this.sunRadianceToLuminance=new M(98242.786222,69954.398112,66475.012354),this.skyRadianceToLuminance=new M(114974.916437,71305.954816,65310.548555),this.sunRadianceToRelativeLuminance=new M,this.skyRadianceToRelativeLuminance=new M,Ef(this,t);const e=_f.dot(this.sunRadianceToLuminance);this.sunRadianceToRelativeLuminance.copy(this.sunRadianceToLuminance).divideScalar(e),this.skyRadianceToRelativeLuminance.copy(this.skyRadianceToLuminance).divideScalar(e)}toUniform(){return new A({solar_irradiance:this.solarIrradiance,sun_angular_radius:this.sunAngularRadius,bottom_radius:this.bottomRadius*Do,top_radius:this.topRadius*Do,rayleigh_density:{layers:this.rayleighDensity.map(t=>t.toUniform().value)},rayleigh_scattering:this.rayleighScattering,mie_density:{layers:this.mieDensity.map(t=>t.toUniform().value)},mie_scattering:this.mieScattering,mie_extinction:this.mieExtinction,mie_phase_function_g:this.miePhaseFunctionG,absorption_density:{layers:this.absorptionDensity.map(t=>t.toUniform().value)},absorption_extinction:this.absorptionExtinction,ground_albedo:this.groundAlbedo,mu_s_min:this.muSMin})}};ps.DEFAULT=new ps;let oa=ps;const Tf=`precision highp sampler2DArray;

#include "core/depth"
#include "core/math"
#include "core/packing"
#include "core/transform"
#ifdef HAS_SHADOW
#include "core/raySphereIntersection"
#include "core/cascadedShadowMaps"
#include "core/interleavedGradientNoise"
#include "core/vogelDisk"
#endif // HAS_SHADOW

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform sampler2D normalBuffer;

uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform float bottomRadius;
uniform mat4 worldToECEFMatrix;
uniform float geometricErrorCorrectionAmount;
uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform float albedoScale;

#include "sky"

#ifdef HAS_LIGHTING_MASK
uniform sampler2D lightingMaskBuffer;
#endif // HAS_LIGHTING_MASK

// prettier-ignore
#define LIGHTING_MASK_CHANNEL_ LIGHTING_MASK_CHANNEL

#ifdef HAS_OVERLAY
uniform sampler2D overlayBuffer;
#endif // HAS_OVERLAY

#ifdef HAS_SHADOW
uniform sampler2DArray shadowBuffer;
uniform vec2 shadowIntervals[SHADOW_CASCADE_COUNT];
uniform mat4 shadowMatrices[SHADOW_CASCADE_COUNT];
uniform mat4 inverseShadowMatrices[SHADOW_CASCADE_COUNT];
uniform float shadowFar;
uniform float shadowTopHeight;
uniform float shadowRadius;
uniform sampler3D stbnTexture;
uniform int frame;
#endif // HAS_SHADOW

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

vec3 readNormal(const vec2 uv, out bool degenerate) {
  vec3 normal = texture(normalBuffer, uv).xyz;
  degenerate = normal == vec3(0.0);
  #ifdef OCT_ENCODED_NORMAL
  return unpackVec2ToNormal(normal.xy);
  #else // OCT_ENCODED_NORMAL
  return 2.0 * normal - 1.0;
  #endif // OCT_ENCODED_NORMAL
}

void correctGeometricError(inout vec3 positionECEF, inout vec3 normalECEF) {
  // TODO: The error is pronounced at the edge of the ellipsoid due to the
  // large difference between the sphere position and the unprojected position
  // at the current fragment. Calculating the sphere position from the fragment
  // UV may resolve this.

  // Correct way is slerp, but this will be small-angle interpolation anyways.
  vec3 sphereNormal = normalize(positionECEF / vEllipsoidRadiiSquared);
  vec3 spherePosition = ATMOSPHERE.bottom_radius * sphereNormal;
  normalECEF = mix(normalECEF, sphereNormal, geometricErrorCorrectionAmount);
  positionECEF = mix(positionECEF, spherePosition, geometricErrorCorrectionAmount);
}

#if defined(SUN_LIGHT) || defined(SKY_LIGHT)

vec3 getSunSkyIrradiance(
  const vec3 positionECEF,
  const vec3 normal,
  const vec3 inputColor,
  const float sunTransmittance
) {
  // Assume lambertian BRDF. If both SUN_LIGHT and SKY_LIGHT are not defined,
  // regard the inputColor as radiance at the texel.
  vec3 diffuse = inputColor * albedoScale * RECIPROCAL_PI;
  vec3 skyIrradiance;
  vec3 sunIrradiance = GetSunAndSkyIrradiance(positionECEF, normal, sunDirection, skyIrradiance);

  #ifdef HAS_SHADOW
  sunIrradiance *= sunTransmittance;
  #endif // HAS_SHADOW

  #if defined(SUN_LIGHT) && defined(SKY_LIGHT)
  return diffuse * (sunIrradiance + skyIrradiance);
  #elif defined(SUN_LIGHT)
  return diffuse * sunIrradiance;
  #elif defined(SKY_LIGHT)
  return diffuse * skyIrradiance;
  #endif // defined(SUN_LIGHT) && defined(SKY_LIGHT)
}

#endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

#if defined(TRANSMITTANCE) || defined(INSCATTER)

void applyTransmittanceInscatter(const vec3 positionECEF, float shadowLength, inout vec3 radiance) {
  vec3 transmittance;
  vec3 inscatter = GetSkyRadianceToPoint(
    vCameraPosition,
    positionECEF,
    shadowLength,
    sunDirection,
    transmittance
  );
  #ifdef TRANSMITTANCE
  radiance = radiance * transmittance;
  #endif // TRANSMITTANCE
  #ifdef INSCATTER
  radiance = radiance + inscatter;
  #endif // INSCATTER
}

#endif // defined(TRANSMITTANCE) || defined(INSCATTER)

#ifdef HAS_SHADOW

float getSTBN() {
  ivec3 size = textureSize(stbnTexture, 0);
  vec3 scale = 1.0 / vec3(size);
  return texture(stbnTexture, vec3(gl_FragCoord.xy, float(frame % size.z)) * scale).r;
}

vec2 getShadowUv(const vec3 worldPosition, const int cascadeIndex) {
  vec4 clip = shadowMatrices[cascadeIndex] * vec4(worldPosition, 1.0);
  clip /= clip.w;
  return clip.xy * 0.5 + 0.5;
}

float getDistanceToShadowTop(const vec3 positionECEF) {
  // Distance to the top of the shadows along the sun direction, which matches
  // the ray origin of BSM.
  return raySphereSecondIntersection(
    positionECEF / METER_TO_LENGTH_UNIT, // TODO: Make units consistent
    sunDirection,
    vec3(0.0),
    bottomRadius + shadowTopHeight
  );
}

float readShadowOpticalDepth(const vec2 uv, const float distanceToTop, const int cascadeIndex) {
  // r: frontDepth, g: meanExtinction, b: maxOpticalDepth, a: maxOpticalDepthTail
  vec4 shadow = texture(shadowBuffer, vec3(uv, float(cascadeIndex)));
  // Omit adding maxOpticalDepthTail to avoid pronounced aliasing. Ground
  // shadow will be attenuated by inscatter anyways.
  return min(shadow.b, shadow.g * max(0.0, distanceToTop - shadow.r));
}

float sampleShadowOpticalDepthPCF(
  const vec3 worldPosition,
  const float distanceToTop,
  const float radius,
  const int cascadeIndex
) {
  vec2 uv = getShadowUv(worldPosition, cascadeIndex);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return 0.0;
  }

  vec2 texelSize = vec2(1.0) / vec2(textureSize(shadowBuffer, 0).xy);
  float sum = 0.0;
  vec2 offset;
  #pragma unroll_loop_start
  for (int i = 0; i < 16; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
    offset = vogelDisk(
      UNROLLED_LOOP_INDEX,
      SHADOW_SAMPLE_COUNT,
      interleavedGradientNoise(gl_FragCoord.xy) * PI2
    );
    sum += readShadowOpticalDepth(uv + offset * radius * texelSize, distanceToTop, cascadeIndex);
    #endif // UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
  }
  #pragma unroll_loop_end
  return sum / float(SHADOW_SAMPLE_COUNT);
}

float sampleShadowOpticalDepth(
  const vec3 worldPosition,
  const vec3 positionECEF,
  const float radius,
  const float jitter
) {
  float distanceToTop = getDistanceToShadowTop(positionECEF);
  if (distanceToTop <= 0.0) {
    return 0.0;
  }
  int cascadeIndex = getFadedCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar,
    jitter
  );
  return cascadeIndex >= 0
    ? sampleShadowOpticalDepthPCF(worldPosition, distanceToTop, radius, cascadeIndex)
    : 0.0;
}

float getShadowRadius(const vec3 worldPosition) {
  vec4 clip = shadowMatrices[0] * vec4(worldPosition, 1.0);
  clip /= clip.w;

  // Offset by 1px in each direction in shadow's clip coordinates.
  vec2 shadowSize = vec2(textureSize(shadowBuffer, 0));
  vec3 offset = vec3(2.0 / shadowSize, 0.0);
  vec4 clipX = clip + offset.xzzz;
  vec4 clipY = clip + offset.zyzz;

  // Convert back to world space.
  vec4 worldX = inverseShadowMatrices[0] * clipX;
  vec4 worldY = inverseShadowMatrices[0] * clipY;

  // Project into the main camera's clip space.
  mat4 viewProjectionMatrix = projectionMatrix * viewMatrix;
  vec4 projected = viewProjectionMatrix * vec4(worldPosition, 1.0);
  vec4 projectedX = viewProjectionMatrix * worldX;
  vec4 projectedY = viewProjectionMatrix * worldY;
  projected /= projected.w;
  projectedX /= projectedX.w;
  projectedY /= projectedY.w;

  // Take the mean of pixel sizes.
  vec2 center = (projected.xy * 0.5 + 0.5) * resolution;
  vec2 offsetX = (projectedX.xy * 0.5 + 0.5) * resolution;
  vec2 offsetY = (projectedY.xy * 0.5 + 0.5) * resolution;
  float size = max(length(offsetX - center), length(offsetY - center));

  return remapClamped(size, 10.0, 50.0, 0.0, shadowRadius);
}

#endif // HAS_SHADOW

void mainImage(const vec4 inputColor, const vec2 uv, out vec4 outputColor) {
  #if defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)
  outputColor.rgb = vec3(texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_);
  outputColor.a = 1.0;
  return;
  #endif // defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)

  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, uv).r;
  #endif // HAS_SHADOW_LENGTH

  #ifdef HAS_OVERLAY
  vec4 overlay = texture(overlayBuffer, uv);
  if (overlay.a == 1.0) {
    outputColor = overlay;
    return;
  }
  #endif // HAS_OVERLAY

  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  float depth = readDepthValue(depthBuffer, uv);
  if (depth >= 1.0 - 1e-8) {
    #ifdef SKY
    outputColor.rgb = getSkyRadiance(
      vCameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
    outputColor.a = 1.0;
    #else // SKY
    outputColor = inputColor;
    #endif // SKY

    #ifdef HAS_OVERLAY
    outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
    #endif // HAS_OVERLAY
    return;
  }
  depth = reverseLogDepth(depth, cameraNear, cameraFar);

  // Reconstruct position and normal in world space.
  vec3 viewPosition = screenToView(
    uv,
    depth,
    getViewZ(depth),
    projectionMatrix,
    inverseProjectionMatrix
  );
  vec3 worldPosition = (inverseViewMatrix * vec4(viewPosition, 1.0)).xyz;
  vec3 positionECEF = (worldToECEFMatrix * vec4(worldPosition, 1.0)).xyz;
  positionECEF = positionECEF * METER_TO_LENGTH_UNIT + vGeometryAltitudeCorrection;

  vec3 viewNormal;
  bool degenerateNormal = false;
  #ifdef RECONSTRUCT_NORMAL
  vec3 dVPdx = dFdx(viewPosition);
  vec3 dVPdy = dFdy(viewPosition);
  viewNormal = normalize(cross(dVPdx, dVPdy));
  #elif defined(HAS_NORMALS)
  viewNormal = readNormal(uv, degenerateNormal);
  #endif // defined(HAS_NORMALS)

  #if defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 worldNormal = (inverseViewMatrix * vec4(viewNormal, 0.0)).xyz;
  vec3 normalECEF = (worldToECEFMatrix * vec4(worldNormal, 0.0)).xyz;
  #else // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 normalECEF = normalize(positionECEF);
  #endif // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)

  #ifdef CORRECT_GEOMETRIC_ERROR
  correctGeometricError(positionECEF, normalECEF);
  #endif // CORRECT_GEOMETRIC_ERROR

  #ifdef HAS_SHADOW
  float stbn = getSTBN();
  float radius = getShadowRadius(worldPosition);
  float opticalDepth = sampleShadowOpticalDepth(worldPosition, positionECEF, radius, stbn);
  float sunTransmittance = exp(-opticalDepth);
  #else // HAS_SHADOW
  float sunTransmittance = 1.0;
  #endif // HAS_SHADOW

  vec3 radiance;
  #if defined(SUN_LIGHT) || defined(SKY_LIGHT)
  // WORKAROUND: When both post-process lighting and sky options are enabled,
  // stars have degenerate normals. We use this to disable irradiance, which is
  // irrelevant for them.
  if (!degenerateNormal) {
    radiance = getSunSkyIrradiance(positionECEF, normalECEF, inputColor.rgb, sunTransmittance);
  } else {
    radiance = inputColor.rgb;
  }
  #ifdef HAS_LIGHTING_MASK
  float lightingMask = texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_;
  radiance = mix(inputColor.rgb, radiance, lightingMask);
  #endif // HAS_LIGHTING_MASK
  #else // defined(SUN_LIGHT) || defined(SKY_LIGHT)
  radiance = inputColor.rgb;
  #endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

  #if defined(TRANSMITTANCE) || defined(INSCATTER)
  applyTransmittanceInscatter(positionECEF, shadowLength, radiance);
  #endif // defined(TRANSMITTANCE) || defined(INSCATTER)

  outputColor = vec4(radiance, inputColor.a);

  #ifdef HAS_OVERLAY
  outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
  #endif // HAS_OVERLAY
}
`,wf=`uniform mat4 inverseViewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float geometricErrorCorrectionAmount;
uniform vec3 ellipsoidRadii;

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values.
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void mainSupport() {
  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  vGeometryAltitudeCorrection = altitudeCorrection * METER_TO_LENGTH_UNIT;
  // Gradually turn off the altitude correction on geometries as the geometric
  // error correction takes effect, because that on the ideal sphere will be
  // over corrected.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/23#issuecomment-2542914656
  #ifdef CORRECT_GEOMETRIC_ERROR
  vGeometryAltitudeCorrection *= 1.0 - geometricErrorCorrectionAmount;
  #endif // CORRECT_GEOMETRIC_ERROR

  vec3 radii = ellipsoidRadii * METER_TO_LENGTH_UNIT;
  vEllipsoidRadiiSquared = radii * radii;
}
`,Wd=`vec3 getLunarRadiance(const float moonAngularRadius) {
  // Not a physical number but the order of 10^-6 relative to the sun may fit.
  vec3 radiance =
    ATMOSPHERE.solar_irradiance *
    0.000002 /
    (PI * moonAngularRadius * moonAngularRadius) *
    SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return radiance;
}

float intersectSphere(const vec3 ray, const vec3 point, const float radius) {
  vec3 P = -point;
  float PoR = dot(P, ray);
  float D = dot(P, P) - radius * radius;
  return -PoR - sqrt(PoR * PoR - D);
}

float orenNayarDiffuse(const vec3 L, const vec3 V, const vec3 N) {
  float NoL = dot(N, L);
  float NoV = dot(N, V);
  float s = dot(L, V) - NoL * NoV;
  float t = mix(1.0, max(NoL, NoV), step(0.0, s));
  return max(0.0, NoL) * (0.62406015 + 0.41284404 * s / t);
}

vec3 getSkyRadiance(
  const vec3 cameraPosition,
  const vec3 rayDirection,
  const float shadowLength,
  const vec3 sunDirection,
  const vec3 moonDirection,
  const float moonAngularRadius,
  const float lunarRadianceScale,
  const float fragmentAngle
) {
  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    transmittance
  );

  // Rendering celestial objects without perspective doesn't make sense.
  #ifdef PERSPECTIVE_CAMERA

  #ifdef SUN
  float viewDotSun = dot(rayDirection, sunDirection);
  if (viewDotSun > cosSunAngularRadius) {
    float angle = acos(clamp(viewDotSun, -1.0, 1.0));
    float antialias = smoothstep(
      ATMOSPHERE.sun_angular_radius,
      ATMOSPHERE.sun_angular_radius - fragmentAngle,
      angle
    );
    radiance += transmittance * GetSolarRadiance() * antialias;
  }
  #endif // SUN

  #ifdef MOON
  float intersection = intersectSphere(rayDirection, moonDirection, moonAngularRadius);
  if (intersection > 0.0) {
    vec3 normal = normalize(moonDirection - rayDirection * intersection);
    float diffuse = orenNayarDiffuse(-sunDirection, rayDirection, normal);
    float viewDotMoon = dot(rayDirection, moonDirection);
    float angle = acos(clamp(viewDotMoon, -1.0, 1.0));
    float antialias = smoothstep(moonAngularRadius, moonAngularRadius - fragmentAngle, angle);
    radiance +=
      transmittance *
      getLunarRadiance(moonAngularRadius) *
      lunarRadianceScale *
      diffuse *
      antialias;
  }
  #endif // MOON

  #endif // PERSPECTIVE_CAMERA

  return radiance;
}
`;var Sf=Object.defineProperty,Jt=(n,t,e,r)=>{for(var i=void 0,o=n.length-1,a;o>=0;o--)(a=n[o])&&(i=a(t,e,i)||i);return i&&Sf(t,e,i),i};const bf=new M,Rf=new M,Df=new Td,Af={blendFunction:z.NORMAL,octEncodedNormal:!1,reconstructNormal:!1,ellipsoid:Ye.WGS84,correctAltitude:!0,correctGeometricError:!0,sunLight:!1,skyLight:!1,transmittance:!0,inscatter:!0,albedoScale:1,sky:!1,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0};class te extends G1{constructor(t=new Hl,e,r=oa.DEFAULT){const{blendFunction:i,normalBuffer:o=null,octEncodedNormal:a,reconstructNormal:s,irradianceTexture:c=null,scatteringTexture:u=null,transmittanceTexture:d=null,singleMieScatteringTexture:l=null,higherOrderScatteringTexture:f=null,ellipsoid:g,correctAltitude:p,correctGeometricError:y,sunDirection:_,sunLight:E,skyLight:w,transmittance:S,inscatter:D,albedoScale:R,sky:G,sun:Y,moon:q,moonDirection:L,moonAngularRadius:J,lunarRadianceScale:W,ground:$}={...Af,...e};super("AerialPerspectiveEffect",Xm(Jo(Tf,{core:{depth:sf,packing:df,math:uf,transform:lf,raySphereIntersection:jd,cascadedShadowMaps:af,interleavedGradientNoise:cf,vogelDisk:hf},bruneton:{common:p0,definitions:y0,runtime:_0},sky:Wd})),{blendFunction:i,vertexShader:wf,attributes:vd.DEPTH,uniforms:new Map(Object.entries({normalBuffer:new A(o),projectionMatrix:new A(new Nt),viewMatrix:new A(new Nt),inverseProjectionMatrix:new A(new Nt),inverseViewMatrix:new A(new Nt),cameraPosition:new A(new M),bottomRadius:new A(r.bottomRadius),ellipsoidRadii:new A(new M),worldToECEFMatrix:new A(new Nt),altitudeCorrection:new A(new M),geometricErrorCorrectionAmount:new A(0),sunDirection:new A((_==null?void 0:_.clone())??new M),cosSunAngularRadius:new A(r.sunAngularRadius),albedoScale:new A(R),moonDirection:new A((L==null?void 0:L.clone())??new M),moonAngularRadius:new A(J),lunarRadianceScale:new A(W),overlayBuffer:new A(null),shadowBuffer:new A(null),shadowMapSize:new A(new No),shadowIntervals:new A([]),shadowMatrices:new A([]),inverseShadowMatrices:new A([]),shadowFar:new A(0),shadowTopHeight:new A(0),shadowRadius:new A(3),stbnTexture:new A(null),frame:new A(0),shadowLengthBuffer:new A(null),lightingMaskBuffer:new A(null),ATMOSPHERE:r.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new A(r.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new A(r.skyRadianceToRelativeLuminance),irradiance_texture:new A(c),scattering_texture:new A(u),transmittance_texture:new A(d),single_mie_scattering_texture:new A(null),higher_order_scattering_texture:new A(null)})),defines:new Map([["TRANSMITTANCE_TEXTURE_WIDTH",na.toFixed(0)],["TRANSMITTANCE_TEXTURE_HEIGHT",ra.toFixed(0)],["SCATTERING_TEXTURE_R_SIZE",h0.toFixed(0)],["SCATTERING_TEXTURE_MU_SIZE",m0.toFixed(0)],["SCATTERING_TEXTURE_MU_S_SIZE",f0.toFixed(0)],["SCATTERING_TEXTURE_NU_SIZE",g0.toFixed(0)],["IRRADIANCE_TEXTURE_WIDTH",ta.toFixed(0)],["IRRADIANCE_TEXTURE_HEIGHT",ea.toFixed(0)],["METER_TO_LENGTH_UNIT",Do.toFixed(7)]])}),this.camera=t,this.atmosphere=r,this.overlay=null,this.shadow=null,this.shadowLength=null,this.lightingMask=null,this.hasNormals=!1,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.shadowSampleCount=8,this.octEncodedNormal=a,this.reconstructNormal=s,this.singleMieScatteringTexture=l,this.higherOrderScatteringTexture=f,this.ellipsoid=g,this.correctAltitude=p,this.correctGeometricError=y,this.sunLight=E,this.skyLight=w,this.transmittance=S,this.inscatter=D,this.sky=G,this.sun=Y,this.moon=q,this.ground=$}get mainCamera(){return this.camera}set mainCamera(t){this.camera=t}copyCameraSettings(t){const{projectionMatrix:e,matrixWorldInverse:r,projectionMatrixInverse:i,matrixWorld:o}=t,a=this.uniforms;a.get("projectionMatrix").value.copy(e),a.get("viewMatrix").value.copy(r),a.get("inverseProjectionMatrix").value.copy(i),a.get("inverseViewMatrix").value.copy(o);const s=t.getWorldPosition(a.get("cameraPosition").value),c=a.get("worldToECEFMatrix").value,u=bf.copy(s).applyMatrix4(c);try{const l=Df.setFromECEF(u).height,f=Rf.set(0,this.ellipsoid.maximumRadius,-Math.max(0,l)).applyMatrix4(e);a.get("geometricErrorCorrectionAmount").value=km(Ym(f.y,41.5,13.8,0,1))}catch{return}const d=a.get("altitudeCorrection");this.correctAltitude?ia(u,this.atmosphere.bottomRadius,this.ellipsoid,d.value):d.value.setScalar(0)}updateOverlay(){let t=!1;const{uniforms:e,defines:r,overlay:i}=this,o=r.has("HAS_OVERLAY"),a=i!=null;return a!==o&&(a?r.set("HAS_OVERLAY","1"):(r.delete("HAS_OVERLAY"),e.get("overlayBuffer").value=null),t=!0),a&&(e.get("overlayBuffer").value=i.map),t}updateShadow(){let t=!1;const{uniforms:e,defines:r,shadow:i}=this,o=r.has("HAS_SHADOW"),a=i!=null;if(a!==o&&(a?r.set("HAS_SHADOW","1"):(r.delete("HAS_SHADOW"),e.get("shadowBuffer").value=null),t=!0),a){const s=r.get("SHADOW_CASCADE_COUNT"),c=`${i.cascadeCount}`;s!==c&&(r.set("SHADOW_CASCADE_COUNT",i.cascadeCount.toFixed(0)),t=!0),e.get("shadowBuffer").value=i.map,e.get("shadowMapSize").value=i.mapSize,e.get("shadowIntervals").value=i.intervals,e.get("shadowMatrices").value=i.matrices,e.get("inverseShadowMatrices").value=i.inverseMatrices,e.get("shadowFar").value=i.far,e.get("shadowTopHeight").value=i.topHeight}return t}updateShadowLength(){let t=!1;const{uniforms:e,defines:r,shadowLength:i}=this,o=r.has("HAS_SHADOW_LENGTH"),a=i!=null;return a!==o&&(a?r.set("HAS_SHADOW_LENGTH","1"):(r.delete("HAS_SHADOW_LENGTH"),e.get("shadowLengthBuffer").value=null),t=!0),a&&(e.get("shadowLengthBuffer").value=i.map),t}updateLightingMask(){let t=!1;const{uniforms:e,defines:r,lightingMask:i}=this,o=r.has("HAS_LIGHTING_MASK"),a=i!=null;if(a!==o&&(a?r.set("HAS_LIGHTING_MASK","1"):(r.delete("HAS_LIGHTING_MASK"),e.get("lightingMaskBuffer").value=null),t=!0),a){e.get("lightingMaskBuffer").value=i.map;const s=r.get("LIGHTING_MASK_CHANNEL"),c=i.channel;c!==s&&(/^[rgba]$/.test(c)?(r.set("LIGHTING_MASK_CHANNEL",c),t=!0):console.error(`Expression validation failed: ${c}`))}return t}update(t,e,r){this.copyCameraSettings(this.camera);let i=!1;i||(i=this.updateOverlay()),i||(i=this.updateShadow()),i||(i=this.updateShadowLength()),i||(i=this.updateLightingMask()),i&&this.setChanged(),++this.uniforms.get("frame").value}get normalBuffer(){return this.uniforms.get("normalBuffer").value}set normalBuffer(t){this.uniforms.get("normalBuffer").value=t,this.hasNormals=t!=null}get irradianceTexture(){return this.uniforms.get("irradiance_texture").value}set irradianceTexture(t){this.uniforms.get("irradiance_texture").value=t}get scatteringTexture(){return this.uniforms.get("scattering_texture").value}set scatteringTexture(t){this.uniforms.get("scattering_texture").value=t}get transmittanceTexture(){return this.uniforms.get("transmittance_texture").value}set transmittanceTexture(t){this.uniforms.get("transmittance_texture").value=t}get singleMieScatteringTexture(){return this.uniforms.get("single_mie_scattering_texture").value}set singleMieScatteringTexture(t){this.uniforms.get("single_mie_scattering_texture").value=t,this.combinedScatteringTextures=t==null}get higherOrderScatteringTexture(){return this.uniforms.get("higher_order_scattering_texture").value}set higherOrderScatteringTexture(t){this.uniforms.get("higher_order_scattering_texture").value=t,this.hasHigherOrderScatteringTexture=t!=null}get ellipsoid(){return this._ellipsoid}set ellipsoid(t){this._ellipsoid=t,this.uniforms.get("ellipsoidRadii").value.copy(t.radii)}get worldToECEFMatrix(){return this.uniforms.get("worldToECEFMatrix").value}get sunDirection(){return this.uniforms.get("sunDirection").value}get sunAngularRadius(){return this.uniforms.get("ATMOSPHERE").value.sun_angular_radius}set sunAngularRadius(t){this.uniforms.get("ATMOSPHERE").value.sun_angular_radius=t,this.uniforms.get("cosSunAngularRadius").value=Math.cos(t)}get albedoScale(){return this.uniforms.get("albedoScale").value}set albedoScale(t){this.uniforms.get("albedoScale").value=t}get moonDirection(){return this.uniforms.get("moonDirection").value}get moonAngularRadius(){return this.uniforms.get("moonAngularRadius").value}set moonAngularRadius(t){this.uniforms.get("moonAngularRadius").value=t}get lunarRadianceScale(){return this.uniforms.get("lunarRadianceScale").value}set lunarRadianceScale(t){this.uniforms.get("lunarRadianceScale").value=t}get stbnTexture(){return this.uniforms.get("stbnTexture").value}set stbnTexture(t){this.uniforms.get("stbnTexture").value=t}get shadowRadius(){return this.uniforms.get("shadowRadius").value}set shadowRadius(t){this.uniforms.get("shadowRadius").value=t}}Jt([ft("OCT_ENCODED_NORMAL")],te.prototype,"octEncodedNormal");Jt([ft("RECONSTRUCT_NORMAL")],te.prototype,"reconstructNormal");Jt([ft("HAS_NORMALS")],te.prototype,"hasNormals");Jt([ft("COMBINED_SCATTERING_TEXTURES")],te.prototype,"combinedScatteringTextures");Jt([ft("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],te.prototype,"hasHigherOrderScatteringTexture");Jt([ft("CORRECT_GEOMETRIC_ERROR")],te.prototype,"correctGeometricError");Jt([ft("SUN_LIGHT")],te.prototype,"sunLight");Jt([ft("SKY_LIGHT")],te.prototype,"skyLight");Jt([ft("TRANSMITTANCE")],te.prototype,"transmittance");Jt([ft("INSCATTER")],te.prototype,"inscatter");Jt([ft("SKY")],te.prototype,"sky");Jt([ft("SUN")],te.prototype,"sun");Jt([ft("MOON")],te.prototype,"moon");Jt([ft("GROUND")],te.prototype,"ground");Jt([jm("SHADOW_SAMPLE_COUNT",{min:1,max:16})],te.prototype,"shadowSampleCount");var Mf=Object.defineProperty,Bd=(n,t,e,r)=>{for(var i=void 0,o=n.length-1,a;o>=0;o--)(a=n[o])&&(i=a(t,e,i)||i);return i&&Mf(t,e,i),i};const xf=new M;function If(n,t){let e="",r="";for(let i=1;i<t;++i)e+=`layout(location = ${i}) out float renderTarget${i};
`,r+=`renderTarget${i} = 0.0;
`;return n.replace("#include <mrt_layout>",e).replace("#include <mrt_output>",r)}const v0={ellipsoid:Ye.WGS84,correctAltitude:!0,renderTargetCount:1};class aa extends $l{constructor(t,e=oa.DEFAULT){const{irradianceTexture:r=null,scatteringTexture:i=null,transmittanceTexture:o=null,singleMieScatteringTexture:a=null,higherOrderScatteringTexture:s=null,ellipsoid:c,correctAltitude:u,sunDirection:d,sunAngularRadius:l,renderTargetCount:f,...g}={...v0,...t};super({toneMapped:!1,depthWrite:!1,depthTest:!1,...g,uniforms:{cameraPosition:new A(new M),worldToECEFMatrix:new A(new Nt),altitudeCorrection:new A(new M),sunDirection:new A((d==null?void 0:d.clone())??new M),cosSunAngularRadius:new A(e.sunAngularRadius),ATMOSPHERE:e.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new A(e.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new A(e.skyRadianceToRelativeLuminance),irradiance_texture:new A(r),scattering_texture:new A(i),transmittance_texture:new A(o),single_mie_scattering_texture:new A(null),higher_order_scattering_texture:new A(null),...g.uniforms},defines:{PI:`${Math.PI}`,TRANSMITTANCE_TEXTURE_WIDTH:na.toFixed(0),TRANSMITTANCE_TEXTURE_HEIGHT:ra.toFixed(0),SCATTERING_TEXTURE_R_SIZE:h0.toFixed(0),SCATTERING_TEXTURE_MU_SIZE:m0.toFixed(0),SCATTERING_TEXTURE_MU_S_SIZE:f0.toFixed(0),SCATTERING_TEXTURE_NU_SIZE:g0.toFixed(0),IRRADIANCE_TEXTURE_WIDTH:ta.toFixed(0),IRRADIANCE_TEXTURE_HEIGHT:ea.toFixed(0),METER_TO_LENGTH_UNIT:Do.toFixed(7),...g.defines}}),this.atmosphere=e,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.singleMieScatteringTexture=a,this.higherOrderScatteringTexture=s,this.ellipsoid=c,this.correctAltitude=u,l!=null&&(this.sunAngularRadius=l),this.renderTargetCount=f}copyCameraSettings(t){const e=this.uniforms,r=t.getWorldPosition(e.cameraPosition.value),i=xf.copy(r).applyMatrix4(e.worldToECEFMatrix.value),o=e.altitudeCorrection.value;this.correctAltitude?ia(i,this.atmosphere.bottomRadius,this.ellipsoid,o):o.setScalar(0)}onBeforeCompile(t,e){t.fragmentShader=If(t.fragmentShader,this.renderTargetCount)}onBeforeRender(t,e,r,i,o,a){this.copyCameraSettings(r)}get irradianceTexture(){return this.uniforms.irradiance_texture.value}set irradianceTexture(t){this.uniforms.irradiance_texture.value=t}get scatteringTexture(){return this.uniforms.scattering_texture.value}set scatteringTexture(t){this.uniforms.scattering_texture.value=t}get transmittanceTexture(){return this.uniforms.transmittance_texture.value}set transmittanceTexture(t){this.uniforms.transmittance_texture.value=t}get singleMieScatteringTexture(){return this.uniforms.single_mie_scattering_texture.value}set singleMieScatteringTexture(t){this.uniforms.single_mie_scattering_texture.value=t,this.combinedScatteringTextures=t==null}get higherOrderScatteringTexture(){return this.uniforms.higher_order_scattering_texture.value}set higherOrderScatteringTexture(t){this.uniforms.higher_order_scattering_texture.value=t,this.hasHigherOrderScatteringTexture=t!=null}get worldToECEFMatrix(){return this.uniforms.worldToECEFMatrix.value}get sunDirection(){return this.uniforms.sunDirection.value}get sunAngularRadius(){return this.uniforms.ATMOSPHERE.value.sun_angular_radius}set sunAngularRadius(t){this.uniforms.ATMOSPHERE.value.sun_angular_radius=t,this.uniforms.cosSunAngularRadius.value=Math.cos(t)}get renderTargetCount(){return this._renderTargetCount}set renderTargetCount(t){t!==this.renderTargetCount&&(this._renderTargetCount=t,this.needsUpdate=!0)}}Bd([ft("COMBINED_SCATTERING_TEXTURES")],aa.prototype,"combinedScatteringTextures");Bd([ft("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],aa.prototype,"hasHigherOrderScatteringTexture");var Ne;(function(n){n.Sun="Sun",n.Moon="Moon",n.Mercury="Mercury",n.Venus="Venus",n.Earth="Earth",n.Mars="Mars",n.Jupiter="Jupiter",n.Saturn="Saturn",n.Uranus="Uranus",n.Neptune="Neptune",n.Pluto="Pluto",n.SSB="SSB",n.EMB="EMB",n.Star1="Star1",n.Star2="Star2",n.Star3="Star3",n.Star4="Star4",n.Star5="Star5",n.Star6="Star6",n.Star7="Star7",n.Star8="Star8"})(Ne||(Ne={}));Ne.Star1,Ne.Star2,Ne.Star3,Ne.Star4,Ne.Star5,Ne.Star6,Ne.Star7,Ne.Star8;var Nc;(function(n){n[n.From2000=0]="From2000",n[n.Into2000=1]="Into2000"})(Nc||(Nc={}));var Oc;(function(n){n[n.Pericenter=0]="Pericenter",n[n.Apocenter=1]="Apocenter"})(Oc||(Oc={}));var Lc;(function(n){n.Penumbral="penumbral",n.Partial="partial",n.Annular="annular",n.Total="total"})(Lc||(Lc={}));var Pc;(function(n){n[n.Invalid=0]="Invalid",n[n.Ascending=1]="Ascending",n[n.Descending=-1]="Descending"})(Pc||(Pc={}));function Vd(n){return Math.sqrt(Math.max(n,0))}function Cf(n){return Math.max(n,0)}function Nf(n,t,e){const{bottomRadius:r}=n;return e<0&&t**2*(e**2-1)+r**2>=0}function Of(n,t,e){const{topRadius:r}=n,i=t**2*(e**2-1)+r**2;return Cf(-t*e+Vd(i))}function Ao(n,t){return .5/t+n*(1-1/t)}const Lf=new M,Uc=new M,Pf=new M,$c=new WeakMap;function Uf(n){n.image;let t=Ic(n.image.data)?n.image.data:Ic(n.userData.imageData)?n.userData.imageData:void 0;if(n.type===du&&t instanceof Uint16Array){const e=$c.get(t.buffer);e==null?(t=new We(t.buffer),$c.set(t.buffer,t)):t=e}return t}function Xi(n,t,e){const r=t*4;return e.set(n[r],n[r+1],n[r+2])}function qd(n,t,e){const r=Uf(n);if(r==null)return e.setScalar(0);n.image;const{width:i,height:o}=n.image,a=Ro(t.x,0,1)*(i-1),s=Ro(t.y,0,1)*(o-1),c=Math.floor(a),u=Math.floor(s),d=a-c,l=s-u,f=d,g=l,p=c%i,y=(p+1)%i,_=u%o,E=(_+1)%o,w=Xi(r,_*i+p,Lf),S=Xi(r,_*i+y,Uc),D=w.lerp(S,f),R=Xi(r,E*i+p,Uc),G=Xi(r,E*i+y,Pf),Y=R.lerp(G,f);return e.copy(D.lerp(Y,g))}function $f(n,t,e,r){const{topRadius:i,bottomRadius:o}=n,a=Math.sqrt(i**2-o**2),s=Vd(t**2-o**2),c=Of(n,t,e),u=i-t,d=s+a,l=(c-u)/(d-u),f=s/a;return r.set(Ao(l,na),Ao(f,ra))}const Hf=new M,Ia=new M,Ff=new No;function Hc(n,t,e,r=new Ln,{ellipsoid:i=Ye.WGS84,correctAltitude:o=!0}={},a=oa.DEFAULT){const s=Hf.copy(t);if(o){const p=i.projectOnSurface(t,Ia);p!=null&&s.sub(i.getOsculatingSphereCenter(p,a.bottomRadius,Ia))}const c=Ia;let u=s.length(),d=s.dot(e);const{topRadius:l}=a,f=-d-Math.sqrt(d**2-u**2+l**2);if(f>0&&(u=l,d+=f),u>l)c.set(1,1,1);else{const p=d/u;if(Nf(a,u,p))c.setScalar(0);else{const y=$f(a,u,p,Ff);qd(n,y,c)}}const g=c.multiply(a.solarIrradiance).multiply(a.sunRadianceToRelativeLuminance);return r.setFromVector3(g)}function Gf({topRadius:n,bottomRadius:t},e,r,i){const o=(e-t)/(n-t),a=r*.5+.5;return i.set(Ao(a,ta),Ao(o,ea))}const zf=1/Math.sqrt(Math.PI),Ca=Math.sqrt(3)/(2*Math.sqrt(Math.PI)),Yf=new M,Na=new M,kf=new No,jf=new lu,Wf={ellipsoid:Ye.WGS84,correctAltitude:!0};class Bf extends Ul{constructor(t,e=oa.DEFAULT){super(),this.atmosphere=e,this.worldToECEFMatrix=new Nt;const{irradianceTexture:r=null,ellipsoid:i,correctAltitude:o,sunDirection:a}={...Wf,...t};this.irradianceTexture=r,this.ellipsoid=i,this.correctAltitude=o,this.sunDirection=(a==null?void 0:a.clone())??new M}update(){if(this.irradianceTexture==null)return;const t=this.worldToECEFMatrix,e=jf.setFromMatrix4(t).transpose(),r=this.getWorldPosition(Yf).applyMatrix4(t);if(this.correctAltitude){const d=this.ellipsoid.projectOnSurface(r,Na);d!=null&&r.add(ia(d,this.atmosphere.bottomRadius,this.ellipsoid,Na))}const i=r.length(),o=r.dot(this.sunDirection)/i,a=Gf(this.atmosphere,i,o,kf),s=qd(this.irradianceTexture,a,Na);s.multiply(this.atmosphere.skyRadianceToRelativeLuminance);const c=this.ellipsoid.getSurfaceNormal(r).applyMatrix3(e),u=this.sh.coefficients;u[0].copy(s).multiplyScalar(zf),u[1].copy(s).multiplyScalar(Ca*c.y),u[2].copy(s).multiplyScalar(Ca*c.z),u[3].copy(s).multiplyScalar(Ca*c.x)}}const Vf=`precision highp float;
precision highp sampler3D;

#define RECIPROCAL_PI 0.3183098861837907

#include "core/raySphereIntersection"

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform vec3 groundAlbedo;

#include "sky"

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

in vec2 vUv;
in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

void main() {
  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, vUv).r;
  #endif // HAS_SHADOW_LENGTH

  vec3 cameraPosition = vCameraPosition;
  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  #ifdef GROUND_ALBEDO

  float r = length(cameraPosition);
  float mu = dot(cameraPosition, rayDirection) / r;
  bool intersectsGround = RayIntersectsGround(ATMOSPHERE, r, mu);
  if (intersectsGround) {
    float distanceToGround = raySphereFirstIntersection(
      cameraPosition,
      rayDirection,
      ATMOSPHERE.bottom_radius
    );
    vec3 groundPosition = rayDirection * distanceToGround + cameraPosition;
    vec3 surfaceNormal = normalize(groundPosition);
    vec3 skyIrradiance;
    vec3 sunIrradiance = GetSunAndSkyIrradiance(
      cameraPosition,
      surfaceNormal,
      sunDirection,
      skyIrradiance
    );
    vec3 transmittance;
    vec3 inscatter = GetSkyRadianceToPoint(
      cameraPosition,
      ATMOSPHERE.bottom_radius * surfaceNormal,
      shadowLength,
      sunDirection,
      transmittance
    );
    vec3 radiance = groundAlbedo * RECIPROCAL_PI * (sunIrradiance + skyIrradiance);
    outputColor.rgb = radiance * transmittance + inscatter;
  } else {
    outputColor.rgb = getSkyRadiance(
      cameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
  }

  #else // GROUND_ALBEDO

  outputColor.rgb = getSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    moonDirection,
    moonAngularRadius,
    lunarRadianceScale,
    fragmentAngle
  );

  #endif // GROUND_ALBEDO

  outputColor.a = 1.0;

  #include <mrt_output>
}
`,qf=`precision highp float;
precision highp sampler3D;

uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;

layout(location = 0) in vec3 position;

out vec2 vUv;
out vec3 vCameraPosition;
out vec3 vRayDirection;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void main() {
  vUv = position.xy * 0.5 + 0.5;

  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`;var Zf=Object.defineProperty,E0=(n,t,e,r)=>{for(var i=void 0,o=n.length-1,a;o>=0;o--)(a=n[o])&&(i=a(t,e,i)||i);return i&&Zf(t,e,i),i};const Xf={...v0,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0,groundAlbedo:new Ln(0)};class sa extends aa{constructor(t){const{sun:e,moon:r,moonDirection:i,moonAngularRadius:o,lunarRadianceScale:a,ground:s,groundAlbedo:c,...u}={...Xf,...t};super({name:"SkyMaterial",glslVersion:hu,vertexShader:qf,fragmentShader:Jo(Vf,{core:{raySphereIntersection:jd},bruneton:{common:p0,definitions:y0,runtime:_0},sky:Wd}),...u,uniforms:{inverseProjectionMatrix:new A(new Nt),inverseViewMatrix:new A(new Nt),moonDirection:new A((i==null?void 0:i.clone())??new M),moonAngularRadius:new A(o),lunarRadianceScale:new A(a),groundAlbedo:new A(c.clone()),shadowLengthBuffer:new A(null),...u.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!1,depthTest:!0}),this.shadowLength=null,this.sun=e,this.moon=r,this.ground=s}onBeforeRender(t,e,r,i,o,a){super.onBeforeRender(t,e,r,i,o,a);const{uniforms:s,defines:c}=this;s.inverseProjectionMatrix.value.copy(r.projectionMatrixInverse),s.inverseViewMatrix.value.copy(r.matrixWorld);const u=c.PERSPECTIVE_CAMERA!=null,d=r.isPerspectiveCamera===!0;d!==u&&(d?c.PERSPECTIVE_CAMERA="1":delete c.PERSPECTIVE_CAMERA,this.needsUpdate=!0);const l=this.groundAlbedo,f=c.GROUND_ALBEDO!=null,g=l.r!==0||l.g!==0||l.b!==0;g!==f&&(g?this.defines.GROUND_ALBEDO="1":delete this.defines.GROUND_ALBEDO,this.needsUpdate=!0);const p=this.shadowLength,y=c.HAS_SHADOW_LENGTH!=null,_=p!=null;_!==y&&(_?c.HAS_SHADOW_LENGTH="1":(delete c.HAS_SHADOW_LENGTH,s.shadowLengthBuffer.value=null),this.needsUpdate=!0),_&&(s.shadowLengthBuffer.value=p.map)}get moonDirection(){return this.uniforms.moonDirection.value}get moonAngularRadius(){return this.uniforms.moonAngularRadius.value}set moonAngularRadius(t){this.uniforms.moonAngularRadius.value=t}get lunarRadianceScale(){return this.uniforms.lunarRadianceScale.value}set lunarRadianceScale(t){this.uniforms.lunarRadianceScale.value=t}get groundAlbedo(){return this.uniforms.groundAlbedo.value}}E0([ft("SUN")],sa.prototype,"sun");E0([ft("MOON")],sa.prototype,"moon");E0([ft("GROUND")],sa.prototype,"ground");const Kf=`precision highp float;
precision highp sampler3D;

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;

in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

in vec3 vColor;

void main() {
  #if !defined(PERSPECTIVE_CAMERA)
  outputColor = vec4(0.0);
  discard; // Rendering celestial objects without perspective doesn't make sense.
  #endif // !defined(PERSPECTIVE_CAMERA)

  #ifdef BACKGROUND
  vec3 rayDirection = normalize(vRayDirection);
  float r = length(vCameraPosition);
  float mu = dot(vCameraPosition, rayDirection) / r;

  if (RayIntersectsGround(ATMOSPHERE, r, mu)) {
    discard;
  }

  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    vCameraPosition,
    normalize(vRayDirection),
    0.0, // Shadow length
    sunDirection,
    transmittance
  );
  radiance += transmittance * vColor;
  outputColor = vec4(radiance, 1.0);
  #else // BACKGROUND
  outputColor = vec4(vColor, 1.0);
  #endif // BACKGROUND

  #include <mrt_output>
}
`,Qf=`precision highp float;
precision highp sampler3D;

#define saturate(x) clamp(x, 0.0, 1.0)

uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 viewMatrix;
uniform mat4 matrixWorld;
uniform vec3 cameraPosition;
uniform float cameraFar;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float pointSize;
uniform vec2 magnitudeRange;
uniform float intensity;

layout(location = 0) in vec3 position;
layout(location = 1) in float magnitude;
layout(location = 2) in vec3 color;

out vec3 vCameraPosition;
out vec3 vRayDirection;
out vec3 vEllipsoidCenter;
out vec3 vColor;

void main() {
  // Magnitude is stored between 0 to 1 within the given range.
  float m = mix(magnitudeRange.x, magnitudeRange.y, magnitude);
  vec3 v = pow(vec3(10.0), -vec3(magnitudeRange, m) / 2.5);
  vColor = vec3(intensity * color);
  vColor *= saturate((v.z - v.y) / (v.x - v.y));

  #ifdef BACKGROUND
  vec3 worldDirection = normalize(matrixWorld * vec4(position, 1.0)).xyz;
  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(cameraPosition, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(worldDirection, 0.0)).xyz;
  gl_Position =
    projectionMatrix * viewMatrix * vec4(cameraPosition + worldDirection * cameraFar, 1.0);
  #else // BACKGROUND
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #endif // BACKGROUND

  gl_PointSize = pointSize;
}
`;var Jf=Object.defineProperty,Zd=(n,t,e,r)=>{for(var i=void 0,o=n.length-1,a;o>=0;o--)(a=n[o])&&(i=a(t,e,i)||i);return i&&Jf(t,e,i),i};const t2={...v0,pointSize:1,intensity:1,background:!0,ground:!0};class Xd extends aa{constructor(t){const{pointSize:e,intensity:r,background:i,ground:o,...a}={...t2,...t};super({name:"StarsMaterial",glslVersion:hu,vertexShader:Qf,fragmentShader:Jo(Kf,{bruneton:{common:p0,definitions:y0,runtime:_0}}),...a,uniforms:{projectionMatrix:new A(new Nt),modelViewMatrix:new A(new Nt),viewMatrix:new A(new Nt),matrixWorld:new A(new Nt),cameraFar:new A(0),pointSize:new A(0),magnitudeRange:new A(new No(-2,8)),intensity:new A(r),...a.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!0,depthTest:!0}),this.pointSize=e,this.background=i,this.ground=o}onBeforeRender(t,e,r,i,o,a){super.onBeforeRender(t,e,r,i,o,a);const s=this.uniforms;s.projectionMatrix.value.copy(r.projectionMatrix),s.modelViewMatrix.value.copy(r.modelViewMatrix),s.viewMatrix.value.copy(r.matrixWorldInverse),s.matrixWorld.value.copy(o.matrixWorld),s.cameraFar.value=r.far,s.pointSize.value=this.pointSize*t.getPixelRatio();const c=r.isPerspectiveCamera===!0;this.defines.PERSPECTIVE_CAMERA!=null!==c&&(c?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}get magnitudeRange(){return this.uniforms.magnitudeRange.value}get intensity(){return this.uniforms.intensity.value}set intensity(t){this.uniforms.intensity.value=t}}Zd([ft("BACKGROUND")],Xd.prototype,"background");Zd([ft("GROUND")],Xd.prototype,"ground");/**
    @preserve

    Astronomy library for JavaScript (browser and Node.js).
    https://github.com/cosinekitty/astronomy

    MIT License

    Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
*//**
 * @fileoverview Astronomy calculation library for browser scripting and Node.js.
 * @author Don Cross <cosinekitty@gmail.com>
 * @license MIT
 */const Kd=173.1446326846693,ir=14959787069098932e-8,mt=.017453292519943295,Fc=.26179938779914946,ri=57.29577951308232,Qd=3.819718634205488,e2=365.24217,Gc=new Date("2000-01-01T12:00:00Z"),Ze=2*Math.PI,fn=3600*(180/Math.PI),cr=484813681109536e-20,n2=10800*60,r2=2*n2,zc=7292115e-11,Jd=24*3600,tl=.9972695717592592,ys=.996647180302104,i2=ys*ys,_s=6378.1366,o2=_s/ir,el=81.30056,T0=.0002959122082855911,vs=2825345909524226e-22,Es=8459715185680659e-23,Ts=1292024916781969e-23,ws=1524358900784276e-23;function dt(n){if(!Number.isFinite(n))throw console.trace(),`Value is not a finite number: ${n}`;return n}function er(n){return n-Math.floor(n)}var x;(function(n){n.Sun="Sun",n.Moon="Moon",n.Mercury="Mercury",n.Venus="Venus",n.Earth="Earth",n.Mars="Mars",n.Jupiter="Jupiter",n.Saturn="Saturn",n.Uranus="Uranus",n.Neptune="Neptune",n.Pluto="Pluto",n.SSB="SSB",n.EMB="EMB",n.Star1="Star1",n.Star2="Star2",n.Star3="Star3",n.Star4="Star4",n.Star5="Star5",n.Star6="Star6",n.Star7="Star7",n.Star8="Star8"})(x||(x={}));const a2=[x.Star1,x.Star2,x.Star3,x.Star4,x.Star5,x.Star6,x.Star7,x.Star8],s2=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];function c2(n){const t=a2.indexOf(n);return t>=0?s2[t]:null}function w0(n){const t=c2(n);return t&&t.dist>0?t:null}var Se;(function(n){n[n.From2000=0]="From2000",n[n.Into2000=1]="Into2000"})(Se||(Se={}));const vn={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};function u2(n){var t,e,r,i,o,a,s;const c=2e3+(n-14)/e2;return c<-500?(t=(c-1820)/100,-20+32*t*t):c<500?(t=c/100,e=t*t,r=t*e,i=e*e,o=e*r,a=r*r,10583.6-1014.41*t+33.78311*e-5.952053*r-.1798452*i+.022174192*o+.0090316521*a):c<1600?(t=(c-1e3)/100,e=t*t,r=t*e,i=e*e,o=e*r,a=r*r,1574.2-556.01*t+71.23472*e+.319781*r-.8503463*i-.005050998*o+.0083572073*a):c<1700?(t=c-1600,e=t*t,r=t*e,120-.9808*t-.01532*e+r/7129):c<1800?(t=c-1700,e=t*t,r=t*e,i=e*e,8.83+.1603*t-.0059285*e+13336e-8*r-i/1174e3):c<1860?(t=c-1800,e=t*t,r=t*e,i=e*e,o=e*r,a=r*r,s=r*i,13.72-.332447*t+.0068612*e+.0041116*r-37436e-8*i+121272e-10*o-1699e-10*a+875e-12*s):c<1900?(t=c-1860,e=t*t,r=t*e,i=e*e,o=e*r,7.62+.5737*t-.251754*e+.01680668*r-.0004473624*i+o/233174):c<1920?(t=c-1900,e=t*t,r=t*e,i=e*e,-2.79+1.494119*t-.0598939*e+.0061966*r-197e-6*i):c<1941?(t=c-1920,e=t*t,r=t*e,21.2+.84493*t-.0761*e+.0020936*r):c<1961?(t=c-1950,e=t*t,r=t*e,29.07+.407*t-e/233+r/2547):c<1986?(t=c-1975,e=t*t,r=t*e,45.45+1.067*t-e/260-r/718):c<2005?(t=c-2e3,e=t*t,r=t*e,i=e*e,o=e*r,63.86+.3345*t-.060374*e+.0017275*r+651814e-9*i+2373599e-11*o):c<2050?(t=c-2e3,62.92+.32217*t+.005589*t*t):c<2150?(t=(c-1820)/100,-20+32*t*t-.5628*(2150-c)):(t=(c-1820)/100,-20+32*t*t)}let d2=u2;function Yc(n){return n+d2(n)/86400}class cn{constructor(t){if(t instanceof cn){this.date=t.date,this.ut=t.ut,this.tt=t.tt;return}const e=1e3*3600*24;if(t instanceof Date&&Number.isFinite(t.getTime())){this.date=t,this.ut=(t.getTime()-Gc.getTime())/e,this.tt=Yc(this.ut);return}if(Number.isFinite(t)){this.date=new Date(Gc.getTime()+t*e),this.ut=t,this.tt=Yc(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(t){let e=new cn(t);for(;;){const r=t-e.tt;if(Math.abs(r)<1e-12)return e;e=e.AddDays(r)}}toString(){return this.date.toISOString()}AddDays(t){return new cn(this.ut+t)}}function l2(n,t,e){return new cn(n.ut+e*(t.ut-n.ut))}function ee(n){return n instanceof cn?n:new cn(n)}function h2(n){function t(f){return f%r2*cr}const e=n.tt/36525,r=t(128710479305e-5+e*1295965810481e-4),i=t(335779.526232+e*17395272628478e-4),o=t(107226070369e-5+e*1602961601209e-3),a=t(450160.398036-e*69628905431e-4);let s=Math.sin(a),c=Math.cos(a),u=(-172064161-174666*e)*s+33386*c,d=(92052331+9086*e)*c+15377*s,l=2*(i-o+a);return s=Math.sin(l),c=Math.cos(l),u+=(-13170906-1675*e)*s-13696*c,d+=(5730336-3015*e)*c-4587*s,l=2*(i+a),s=Math.sin(l),c=Math.cos(l),u+=(-2276413-234*e)*s+2796*c,d+=(978459-485*e)*c+1374*s,l=2*a,s=Math.sin(l),c=Math.cos(l),u+=(2074554+207*e)*s-698*c,d+=(-897492+470*e)*c-291*s,s=Math.sin(r),c=Math.cos(r),u+=(1475877-3633*e)*s+11817*c,d+=(73871-184*e)*c-1924*s,{dpsi:-135e-6+u*1e-7,deps:388e-6+d*1e-7}}function nl(n){var t=n.tt/36525,e=((((-434e-10*t-576e-9)*t+.0020034)*t-1831e-7)*t-46.836769)*t+84381.406;return e/3600}var Ki;function rl(n){if(!Ki||Math.abs(Ki.tt-n.tt)>1e-6){const t=h2(n),e=nl(n),r=e+t.deps/3600;Ki={tt:n.tt,dpsi:t.dpsi,deps:t.deps,ee:t.dpsi*Math.cos(e*mt)/15,mobl:e,tobl:r}}return Ki}function m2(n,t){const e=n*mt,r=Math.cos(e),i=Math.sin(e);return[t[0],t[1]*r-t[2]*i,t[1]*i+t[2]*r]}function f2(n,t){return m2(nl(n),t)}function g2(n){const t=n.tt/36525;function e(B,tt){const ht=[];let pt;for(pt=0;pt<=tt-B;++pt)ht.push(0);return{min:B,array:ht}}function r(B,tt,ht,pt){const St=[];for(let mn=0;mn<=tt-B;++mn)St.push(e(ht,pt));return{min:B,array:St}}function i(B,tt,ht){const pt=B.array[tt-B.min];return pt.array[ht-pt.min]}function o(B,tt,ht,pt){const St=B.array[tt-B.min];St.array[ht-St.min]=pt}let a,s,c,u,d,l,f,g,p,y,_,E,w,S,D,R,G,Y,q,L,J,W,$,lt=r(-6,6,1,4),gt=r(-6,6,1,4);function Mt(B,tt){return i(lt,B,tt)}function ue(B,tt){return i(gt,B,tt)}function de(B,tt,ht){return o(lt,B,tt,ht)}function hn(B,tt,ht){return o(gt,B,tt,ht)}function qn(B,tt,ht,pt,St){St(B*ht-tt*pt,tt*ht+B*pt)}function Q(B){return Math.sin(Ze*B)}f=t*t,p=0,$=0,_=0,E=3422.7;var Me=Q(.19833+.05611*t),la=Q(.27869+.04508*t),ha=Q(.16827-.36903*t),ma=Q(.34734-5.37261*t),fa=Q(.10498-5.37899*t),Ui=Q(.42681-.41855*t),wl=Q(.14943-5.37511*t);for(Y=.84*Me+.31*la+14.27*ha+7.26*ma+.28*fa+.24*Ui,q=2.94*Me+.31*la+14.27*ha+9.34*ma+1.12*fa+.83*Ui,L=-6.4*Me-1.89*Ui,J=.21*Me+.31*la+14.27*ha-88.7*ma-15.3*fa+.24*Ui-1.86*wl,W=Y-L,g=-3332e-9*Q(.59734-5.37261*t)-539e-9*Q(.35498-5.37899*t)-64e-9*Q(.39943-5.37511*t),w=Ze*er(.60643382+1336.85522467*t-313e-8*f)+Y/fn,S=Ze*er(.37489701+1325.55240982*t+2565e-8*f)+q/fn,D=Ze*er(.99312619+99.99735956*t-44e-8*f)+L/fn,R=Ze*er(.25909118+1342.2278298*t-892e-8*f)+J/fn,G=Ze*er(.82736186+1236.85308708*t-397e-8*f)+W/fn,d=1;d<=4;++d){switch(d){case 1:c=S,s=4,u=1.000002208;break;case 2:c=D,s=3,u=.997504612-.002495388*t;break;case 3:c=R,s=4,u=1.000002708+139.978*g;break;case 4:c=G,s=6,u=1;break;default:throw`Internal error: I = ${d}`}for(de(0,d,1),de(1,d,Math.cos(c)*u),hn(0,d,0),hn(1,d,Math.sin(c)*u),l=2;l<=s;++l)qn(Mt(l-1,d),ue(l-1,d),Mt(1,d),ue(1,d),(B,tt)=>(de(l,d,B),hn(l,d,tt)));for(l=1;l<=s;++l)de(-l,d,Mt(l,d)),hn(-l,d,-ue(l,d))}function D0(B,tt,ht,pt){for(var St={x:1,y:0},mn=[0,B,tt,ht,pt],Be=1;Be<=4;++Be)mn[Be]!==0&&qn(St.x,St.y,Mt(mn[Be],Be),ue(mn[Be],Be),(ga,Zn)=>(St.x=ga,St.y=Zn));return St}function T(B,tt,ht,pt,St,mn,Be,ga){var Zn=D0(St,mn,Be,ga);p+=B*Zn.y,$+=tt*Zn.y,_+=ht*Zn.x,E+=pt*Zn.x}T(13.902,14.06,-.001,.2607,0,0,0,4),T(.403,-4.01,.394,.0023,0,0,0,3),T(2369.912,2373.36,.601,28.2333,0,0,0,2),T(-125.154,-112.79,-.725,-.9781,0,0,0,1),T(1.979,6.98,-.445,.0433,1,0,0,4),T(191.953,192.72,.029,3.0861,1,0,0,2),T(-8.466,-13.51,.455,-.1093,1,0,0,1),T(22639.5,22609.07,.079,186.5398,1,0,0,0),T(18.609,3.59,-.094,.0118,1,0,0,-1),T(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),T(3.215,5.44,.192,-.0386,1,0,0,-3),T(-38.428,-38.64,.001,.6008,1,0,0,-4),T(-.393,-1.43,-.092,.0086,1,0,0,-6),T(-.289,-1.59,.123,-.0053,0,1,0,4),T(-24.42,-25.1,.04,-.3,0,1,0,2),T(18.023,17.93,.007,.1494,0,1,0,1),T(-668.146,-126.98,-1.302,-.3997,0,1,0,0),T(.56,.32,-.001,-.0037,0,1,0,-1),T(-165.145,-165.06,.054,1.9178,0,1,0,-2),T(-1.877,-6.46,-.416,.0339,0,1,0,-4),T(.213,1.02,-.074,.0054,2,0,0,4),T(14.387,14.78,-.017,.2833,2,0,0,2),T(-.586,-1.2,.054,-.01,2,0,0,1),T(769.016,767.96,.107,10.1657,2,0,0,0),T(1.75,2.01,-.018,.0155,2,0,0,-1),T(-211.656,-152.53,5.679,-.3039,2,0,0,-2),T(1.225,.91,-.03,-.0088,2,0,0,-3),T(-30.773,-34.07,-.308,.3722,2,0,0,-4),T(-.57,-1.4,-.074,.0109,2,0,0,-6),T(-2.921,-11.75,.787,-.0484,1,1,0,2),T(1.267,1.52,-.022,.0164,1,1,0,1),T(-109.673,-115.18,.461,-.949,1,1,0,0),T(-205.962,-182.36,2.056,1.4437,1,1,0,-2),T(.233,.36,.012,-.0025,1,1,0,-3),T(-4.391,-9.66,-.471,.0673,1,1,0,-4),T(.283,1.53,-.111,.006,1,-1,0,4),T(14.577,31.7,-1.54,.2302,1,-1,0,2),T(147.687,138.76,.679,1.1528,1,-1,0,0),T(-1.089,.55,.021,0,1,-1,0,-1),T(28.475,23.59,-.443,-.2257,1,-1,0,-2),T(-.276,-.38,-.006,-.0036,1,-1,0,-3),T(.636,2.27,.146,-.0102,1,-1,0,-4),T(-.189,-1.68,.131,-.0028,0,2,0,2),T(-7.486,-.66,-.037,-.0086,0,2,0,0),T(-8.096,-16.35,-.74,.0918,0,2,0,-2),T(-5.741,-.04,0,-9e-4,0,0,2,2),T(.255,0,0,0,0,0,2,1),T(-411.608,-.2,0,-.0124,0,0,2,0),T(.584,.84,0,.0071,0,0,2,-1),T(-55.173,-52.14,0,-.1052,0,0,2,-2),T(.254,.25,0,-.0017,0,0,2,-3),T(.025,-1.67,0,.0031,0,0,2,-4),T(1.06,2.96,-.166,.0243,3,0,0,2),T(36.124,50.64,-1.3,.6215,3,0,0,0),T(-13.193,-16.4,.258,-.1187,3,0,0,-2),T(-1.187,-.74,.042,.0074,3,0,0,-4),T(-.293,-.31,-.002,.0046,3,0,0,-6),T(-.29,-1.45,.116,-.0051,2,1,0,2),T(-7.649,-10.56,.259,-.1038,2,1,0,0),T(-8.627,-7.59,.078,-.0192,2,1,0,-2),T(-2.74,-2.54,.022,.0324,2,1,0,-4),T(1.181,3.32,-.212,.0213,2,-1,0,2),T(9.703,11.67,-.151,.1268,2,-1,0,0),T(-.352,-.37,.001,-.0028,2,-1,0,-1),T(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),T(.36,.2,-.012,-.0043,2,-1,0,-4),T(-1.167,-1.25,.008,-.0106,1,2,0,0),T(-7.412,-6.12,.117,.0484,1,2,0,-2),T(-.311,-.65,-.032,.0044,1,2,0,-4),T(.757,1.82,-.105,.0112,1,-2,0,2),T(2.58,2.32,.027,.0196,1,-2,0,0),T(2.533,2.4,-.014,-.0212,1,-2,0,-2),T(-.344,-.57,-.025,.0036,0,3,0,-2),T(-.992,-.02,0,0,1,0,2,2),T(-45.099,-.02,0,-.001,1,0,2,0),T(-.179,-9.52,0,-.0833,1,0,2,-2),T(-.301,-.33,0,.0014,1,0,2,-4),T(-6.382,-3.37,0,-.0481,1,0,-2,2),T(39.528,85.13,0,-.7136,1,0,-2,0),T(9.366,.71,0,-.0112,1,0,-2,-2),T(.202,.02,0,0,1,0,-2,-4),T(.415,.1,0,.0013,0,1,2,0),T(-2.152,-2.26,0,-.0066,0,1,2,-2),T(-1.44,-1.3,0,.0014,0,1,-2,2),T(.384,-.04,0,0,0,1,-2,-2),T(1.938,3.6,-.145,.0401,4,0,0,0),T(-.952,-1.58,.052,-.013,4,0,0,-2),T(-.551,-.94,.032,-.0097,3,1,0,0),T(-.482,-.57,.005,-.0045,3,1,0,-2),T(.681,.96,-.026,.0115,3,-1,0,0),T(-.297,-.27,.002,-9e-4,2,2,0,-2),T(.254,.21,-.003,0,2,-2,0,-2),T(-.25,-.22,.004,.0014,1,3,0,-2),T(-3.996,0,0,4e-4,2,0,2,0),T(.557,-.75,0,-.009,2,0,2,-2),T(-.459,-.38,0,-.0053,2,0,-2,2),T(-1.298,.74,0,4e-4,2,0,-2,0),T(.538,1.14,0,-.0141,2,0,-2,-2),T(.263,.02,0,0,1,1,2,0),T(.426,.07,0,-6e-4,1,1,-2,-2),T(-.304,.03,0,3e-4,1,-1,2,0),T(-.372,-.19,0,-.0027,1,-1,-2,2),T(.418,0,0,0,0,0,4,0),T(-.33,-.04,0,0,3,0,2,0);function xe(B,tt,ht,pt,St){return B*D0(tt,ht,pt,St).y}y=0,y+=xe(-526.069,0,0,1,-2),y+=xe(-3.352,0,0,1,-4),y+=xe(44.297,1,0,1,-2),y+=xe(-6,1,0,1,-4),y+=xe(20.599,-1,0,1,0),y+=xe(-30.598,-1,0,1,-2),y+=xe(-24.649,-2,0,1,0),y+=xe(-2,-2,0,1,-2),y+=xe(-22.571,0,1,1,-2),y+=xe(10.985,0,-1,1,-2),p+=.82*Q(.7736-62.5512*t)+.31*Q(.0466-125.1025*t)+.35*Q(.5785-25.1042*t)+.66*Q(.4591+1335.8075*t)+.64*Q(.313-91.568*t)+1.14*Q(.148+1331.2898*t)+.21*Q(.5918+1056.5859*t)+.44*Q(.5784+1322.8595*t)+.24*Q(.2275-5.7374*t)+.28*Q(.2965+2.6929*t)+.33*Q(.3132+6.3368*t),a=R+$/fn;let Sl=(1.000002708+139.978*g)*(18518.511+1.189+_)*Math.sin(a)-6.24*Math.sin(3*a)+y;return{geo_eclip_lon:Ze*er((w+p/fn)/Ze),geo_eclip_lat:Math.PI/(180*3600)*Sl,distance_au:fn*o2/(.999953253*E)}}function il(n,t){return[n.rot[0][0]*t[0]+n.rot[1][0]*t[1]+n.rot[2][0]*t[2],n.rot[0][1]*t[0]+n.rot[1][1]*t[1]+n.rot[2][1]*t[2],n.rot[0][2]*t[0]+n.rot[1][2]*t[1]+n.rot[2][2]*t[2]]}function Ss(n,t,e){const r=ol(t,e);return il(r,n)}function ol(n,t){const e=n.tt/36525;let r=84381.406,i=((((-951e-10*e+132851e-9)*e-.00114045)*e-1.0790069)*e+5038.481507)*e,o=((((3337e-10*e-467e-9)*e-.00772503)*e+.0512623)*e-.025754)*e+r,a=((((-56e-9*e+170663e-9)*e-.00121197)*e-2.3814292)*e+10.556403)*e;r*=cr,i*=cr,o*=cr,a*=cr;const s=Math.sin(r),c=Math.cos(r),u=Math.sin(-i),d=Math.cos(-i),l=Math.sin(-o),f=Math.cos(-o),g=Math.sin(a),p=Math.cos(a),y=p*d-u*g*f,_=p*u*c+g*f*d*c-s*g*l,E=p*u*s+g*f*d*s+c*g*l,w=-g*d-u*p*f,S=-g*u*c+p*f*d*c-s*p*l,D=-g*u*s+p*f*d*s+c*p*l,R=u*l,G=-l*d*c-s*f,Y=-l*d*s+f*c;if(t===Se.Into2000)return new fi([[y,_,E],[w,S,D],[R,G,Y]]);if(t===Se.From2000)return new fi([[y,w,R],[_,S,G],[E,D,Y]]);throw"Invalid precess direction"}function p2(n){const t=.779057273264+.00273781191135448*n.ut,e=n.ut%1;let r=360*((t+e)%1);return r<0&&(r+=360),r}let Qi;function ca(n){if(!Qi||Qi.tt!==n.tt){const t=n.tt/36525;let e=15*rl(n).ee;const r=p2(n);let o=((e+.014506+((((-368e-10*t-29956e-9)*t-44e-8)*t+1.3915817)*t+4612.156534)*t)/3600+r)%360/15;o<0&&(o+=24),Qi={tt:n.tt,st:o}}return Qi.st}function y2(n){const t=ee(n);return ca(t)}function _2(n,t){const e=n.latitude*mt,r=Math.sin(e),i=Math.cos(e),o=1/Math.hypot(i,ys*r),a=i2*o,s=n.height/1e3,c=_s*o+s,u=_s*a+s,d=(15*t+n.longitude)*mt,l=Math.sin(d),f=Math.cos(d);return{pos:[c*i*f/ir,c*i*l/ir,u*r/ir],vel:[-zc*c*i*l*86400/ir,zc*c*i*f*86400/ir,0]}}function kc(n,t,e){const r=al(t,e);return il(r,n)}function al(n,t){const e=rl(n),r=e.mobl*mt,i=e.tobl*mt,o=e.dpsi*cr,a=Math.cos(r),s=Math.sin(r),c=Math.cos(i),u=Math.sin(i),d=Math.cos(o),l=Math.sin(o),f=d,g=-l*a,p=-l*s,y=l*c,_=d*a*c+s*u,E=d*s*c-a*u,w=l*u,S=d*a*u-s*c,D=d*s*u+a*c;if(t===Se.From2000)return new fi([[f,y,w],[g,_,S],[p,E,D]]);if(t===Se.Into2000)return new fi([[f,g,p],[y,_,E],[w,S,D]]);throw"Invalid precess direction"}function sl(n,t,e){return e===Se.Into2000?Ss(kc(n,t,e),t,e):kc(Ss(n,t,e),t,e)}function v2(n,t){const e=ca(n),r=_2(t,e).pos;return sl(r,n,Se.Into2000)}class Zt{constructor(t,e,r,i){this.x=t,this.y=e,this.z=r,this.t=i}Length(){return Math.hypot(this.x,this.y,this.z)}}class En{constructor(t,e,r,i,o,a,s){this.x=t,this.y=e,this.z=r,this.vx=i,this.vy=o,this.vz=a,this.t=s}}class E2{constructor(t,e,r){this.lat=dt(t),this.lon=dt(e),this.dist=dt(r)}}class jc{constructor(t,e,r,i){this.ra=dt(t),this.dec=dt(e),this.dist=dt(r),this.vec=i}}class fi{constructor(t){this.rot=t}}class T2{constructor(t,e,r,i){this.azimuth=dt(t),this.altitude=dt(e),this.ra=dt(r),this.dec=dt(i)}}function w2(n,t){return new Zt(n[0],n[1],n[2],t)}function S2(n,t){const e=w2(n,t),r=e.x*e.x+e.y*e.y,i=Math.sqrt(r+e.z*e.z);if(r===0){if(e.z===0)throw"Indeterminate sky coordinates";return new jc(0,e.z<0?-90:90,i,e)}let o=Qd*Math.atan2(e.y,e.x);o<0&&(o+=24);const a=ri*Math.atan2(n[2],Math.sqrt(r));return new jc(o,a,i,e)}function Oa(n,t){const e=n*mt,r=Math.cos(e),i=Math.sin(e);return[r*t[0]+i*t[1],r*t[1]-i*t[0],t[2]]}function S0(n,t,e,r,i){let o=ee(n);Pi(t),dt(e),dt(r);const a=Math.sin(t.latitude*mt),s=Math.cos(t.latitude*mt),c=Math.sin(t.longitude*mt),u=Math.cos(t.longitude*mt),d=Math.sin(r*mt),l=Math.cos(r*mt),f=Math.sin(e*Fc),g=Math.cos(e*Fc);let p=[s*u,s*c,a],y=[-a*u,-a*c,s],_=[c,-u,0];const E=-15*ca(o);let w=Oa(E,p),S=Oa(E,y),D=Oa(E,_),R=[l*g,l*f,d];const G=R[0]*w[0]+R[1]*w[1]+R[2]*w[2],Y=R[0]*S[0]+R[1]*S[1]+R[2]*S[2],q=R[0]*D[0]+R[1]*D[1]+R[2]*D[2];let L=Math.hypot(Y,q),J;L>0?(J=-ri*Math.atan2(q,Y),J<0&&(J+=360)):J=0;let W=ri*Math.atan2(L,G),$=e,lt=r;if(i){let gt=W,Mt=j2(i,90-W);if(W-=Mt,Mt>0&&W>3e-4){const ue=Math.sin(W*mt),de=Math.cos(W*mt),hn=Math.sin(gt*mt),qn=Math.cos(gt*mt),Q=[];for(let Me=0;Me<3;++Me)Q.push((R[Me]-qn*w[Me])/hn*ue+w[Me]*de);L=Math.hypot(Q[0],Q[1]),L>0?($=Qd*Math.atan2(Q[1],Q[0]),$<0&&($+=24)):$=0,lt=ri*Math.atan2(Q[2],L)}}return new T2(J,90-W,$,lt)}function Pi(n){if(!(n instanceof cl))throw`Not an instance of the Observer class: ${n}`;if(dt(n.latitude),dt(n.longitude),dt(n.height),n.latitude<-90||n.latitude>90)throw`Latitude ${n.latitude} is out of range. Must be -90..+90.`;return n}class cl{constructor(t,e,r){this.latitude=t,this.longitude=e,this.height=r,Pi(this)}}function b0(n,t,e,r,i){Pi(e);const o=ee(t),a=v2(o,e),s=fl(n,o,i),c=[s.x-a[0],s.y-a[1],s.z-a[2]],u=sl(c,o,Se.From2000);return S2(u,o)}function gi(n){const t=ee(n),e=g2(t),r=e.distance_au*Math.cos(e.geo_eclip_lat),i=[r*Math.cos(e.geo_eclip_lon),r*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],o=f2(t,i),a=Ss(o,t,Se.Into2000);return new Zt(a[0],a[1],a[2],t)}function ul(n){const t=ee(n),e=1e-5,r=t.AddDays(-e),i=t.AddDays(+e),o=gi(r),a=gi(i);return new En((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2,(a.x-o.x)/(2*e),(a.y-o.y)/(2*e),(a.z-o.z)/(2*e),t)}function b2(n){const t=ee(n),e=ul(t),r=1+el;return new En(e.x/r,e.y/r,e.z/r,e.vx/r,e.vy/r,e.vz/r,t)}function hr(n,t,e){let r=1,i=0;for(let o of n){let a=0;for(let[c,u,d]of o)a+=c*Math.cos(u+t*d);let s=r*a;e&&(s%=Ze),i+=s,r*=t}return i}function La(n,t){let e=1,r=0,i=0,o=0;for(let a of n){let s=0,c=0;for(let[u,d,l]of a){let f=d+t*l;s+=u*l*Math.sin(f),o>0&&(c+=u*Math.cos(f))}i+=o*r*c-e*s,r=e,e*=t,++o}return i}const qr=365250,bs=0,Rs=1,Ds=2;function As(n){return new It(n[0]+44036e-11*n[1]-190919e-12*n[2],-479966e-12*n[0]+.917482137087*n[1]-.397776982902*n[2],.397776982902*n[1]+.917482137087*n[2])}function dl(n,t,e){const r=e*Math.cos(t),i=Math.cos(n),o=Math.sin(n);return[r*i,r*o,e*Math.sin(t)]}function no(n,t){const e=t.tt/qr,r=hr(n[bs],e,!0),i=hr(n[Rs],e,!1),o=hr(n[Ds],e,!1),a=dl(r,i,o);return As(a).ToAstroVector(t)}function Ms(n,t){const e=t/qr,r=hr(n[bs],e,!0),i=hr(n[Rs],e,!1),o=hr(n[Ds],e,!1),a=La(n[bs],e),s=La(n[Rs],e),c=La(n[Ds],e),u=Math.cos(r),d=Math.sin(r),l=Math.cos(i),f=Math.sin(i),g=+(c*l*u)-o*f*u*s-o*l*d*a,p=+(c*l*d)-o*f*d*s+o*l*u*a,y=+(c*f)+o*l*s,_=dl(r,i,o),E=[g/qr,p/qr,y/qr],w=As(_),S=As(E);return new jn(t,w,S)}function Ji(n,t,e,r){const i=r/(r+T0),o=no(vn[e],t);n.x+=i*o.x,n.y+=i*o.y,n.z+=i*o.z}function R2(n){const t=new Zt(0,0,0,n);return Ji(t,n,x.Jupiter,vs),Ji(t,n,x.Saturn,Es),Ji(t,n,x.Uranus,Ts),Ji(t,n,x.Neptune,ws),t}const xs=51,D2=29200,ur=146,Xe=201,On=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]];class It{constructor(t,e,r){this.x=t,this.y=e,this.z=r}clone(){return new It(this.x,this.y,this.z)}ToAstroVector(t){return new Zt(this.x,this.y,this.z,t)}static zero(){return new It(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(t){return new It(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new It(this.x-t.x,this.y-t.y,this.z-t.z)}incr(t){this.x+=t.x,this.y+=t.y,this.z+=t.z}decr(t){this.x-=t.x,this.y-=t.y,this.z-=t.z}mul(t){return new It(t*this.x,t*this.y,t*this.z)}div(t){return new It(this.x/t,this.y/t,this.z/t)}mean(t){return new It((this.x+t.x)/2,(this.y+t.y)/2,(this.z+t.z)/2)}neg(){return new It(-this.x,-this.y,-this.z)}}class jn{constructor(t,e,r){this.tt=t,this.r=e,this.v=r}clone(){return new jn(this.tt,this.r,this.v)}sub(t){return new jn(this.tt,this.r.sub(t.r),this.v.sub(t.v))}}function A2(n){let[t,[e,r,i],[o,a,s]]=n;return new jn(t,new It(e,r,i),new It(o,a,s))}function to(n,t,e,r){const i=r/(r+T0),o=Ms(vn[e],t);return n.r.incr(o.r.mul(i)),n.v.incr(o.v.mul(i)),o}function Ur(n,t,e){const r=e.sub(n),i=r.quadrature();return r.mul(t/(i*Math.sqrt(i)))}class ua{constructor(t){let e=new jn(t,new It(0,0,0),new It(0,0,0));this.Jupiter=to(e,t,x.Jupiter,vs),this.Saturn=to(e,t,x.Saturn,Es),this.Uranus=to(e,t,x.Uranus,Ts),this.Neptune=to(e,t,x.Neptune,ws),this.Jupiter.r.decr(e.r),this.Jupiter.v.decr(e.v),this.Saturn.r.decr(e.r),this.Saturn.v.decr(e.v),this.Uranus.r.decr(e.r),this.Uranus.v.decr(e.v),this.Neptune.r.decr(e.r),this.Neptune.v.decr(e.v),this.Sun=new jn(t,e.r.mul(-1),e.v.mul(-1))}Acceleration(t){let e=Ur(t,T0,this.Sun.r);return e.incr(Ur(t,vs,this.Jupiter.r)),e.incr(Ur(t,Es,this.Saturn.r)),e.incr(Ur(t,Ts,this.Uranus.r)),e.incr(Ur(t,ws,this.Neptune.r)),e}}class da{constructor(t,e,r,i){this.tt=t,this.r=e,this.v=r,this.a=i}clone(){return new da(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}}class ll{constructor(t,e){this.bary=t,this.grav=e}}function Mo(n,t,e,r){return new It(t.x+n*(e.x+n*r.x/2),t.y+n*(e.y+n*r.y/2),t.z+n*(e.z+n*r.z/2))}function Wc(n,t,e){return new It(t.x+n*e.x,t.y+n*e.y,t.z+n*e.z)}function Is(n,t){const e=n-t.tt,r=new ua(n),i=Mo(e,t.r,t.v,t.a),o=r.Acceleration(i).mean(t.a),a=Mo(e,t.r,t.v,o),s=t.v.add(o.mul(e)),c=r.Acceleration(a),u=new da(n,a,s,c);return new ll(r,u)}const M2=[];function hl(n,t){const e=Math.floor(n);return e<0?0:e>=t?t-1:e}function Cs(n){const t=A2(n),e=new ua(t.tt),r=t.r.add(e.Sun.r),i=t.v.add(e.Sun.v),o=e.Acceleration(r),a=new da(t.tt,r,i,o);return new ll(e,a)}function x2(n,t){const e=On[0][0];if(t<e||t>On[xs-1][0])return null;const r=hl((t-e)/D2,xs-1);if(!n[r]){const o=n[r]=[];o[0]=Cs(On[r]).grav,o[Xe-1]=Cs(On[r+1]).grav;let a,s=o[0].tt;for(a=1;a<Xe-1;++a)o[a]=Is(s+=ur,o[a-1]).grav;s=o[Xe-1].tt;var i=[];for(i[Xe-1]=o[Xe-1],a=Xe-2;a>0;--a)i[a]=Is(s-=ur,i[a+1]).grav;for(a=Xe-2;a>0;--a){const c=a/(Xe-1);o[a].r=o[a].r.mul(1-c).add(i[a].r.mul(c)),o[a].v=o[a].v.mul(1-c).add(i[a].v.mul(c)),o[a].a=o[a].a.mul(1-c).add(i[a].a.mul(c))}}return n[r]}function Bc(n,t,e){let r=Cs(n);const i=Math.ceil((t-r.grav.tt)/e);for(let o=0;o<i;++o)r=Is(o+1===i?t:r.grav.tt+e,r.grav);return r}function ml(n,t){let e,r,i;const o=x2(M2,n.tt);if(o){const a=hl((n.tt-o[0].tt)/ur,Xe-1),s=o[a],c=o[a+1],u=s.a.mean(c.a),d=Mo(n.tt-s.tt,s.r,s.v,u),l=Wc(n.tt-s.tt,s.v,u),f=Mo(n.tt-c.tt,c.r,c.v,u),g=Wc(n.tt-c.tt,c.v,u),p=(n.tt-s.tt)/ur;e=d.mul(1-p).add(f.mul(p)),r=l.mul(1-p).add(g.mul(p))}else{let a;n.tt<On[0][0]?a=Bc(On[0],n.tt,-ur):a=Bc(On[xs-1],n.tt,+ur),e=a.grav.r,r=a.grav.v,i=a.bary}return i||(i=new ua(n.tt)),e=e.sub(i.Sun.r),r=r.sub(i.Sun.v),new En(e.x,e.y,e.z,r.x,r.y,r.z,n)}function xo(n,t){var e=ee(t);if(n in vn)return no(vn[n],e);if(n===x.Pluto){const a=ml(e);return new Zt(a.x,a.y,a.z,e)}if(n===x.Sun)return new Zt(0,0,0,e);if(n===x.Moon){var r=no(vn.Earth,e),i=gi(e);return new Zt(r.x+i.x,r.y+i.y,r.z+i.z,e)}if(n===x.EMB){const a=no(vn.Earth,e),s=gi(e),c=1+el;return new Zt(a.x+s.x/c,a.y+s.y/c,a.z+s.z/c,e)}if(n===x.SSB)return R2(e);const o=w0(n);if(o){const a=new E2(o.dec,15*o.ra,o.dist);return k2(a,e)}throw`HelioVector: Unknown body "${n}"`}function I2(n,t){let e=t,r=0;for(let i=0;i<10;++i){const o=n(e),a=o.Length()/Kd;if(a>1)throw"Object is too distant for light-travel solver.";const s=t.AddDays(-a);if(r=Math.abs(s.tt-e.tt),r<1e-9)return o;e=s}throw`Light-travel time solver did not converge: dt = ${r}`}class C2{constructor(t,e,r,i){this.observerBody=t,this.targetBody=e,this.aberration=r,this.observerPos=i}Position(t){this.aberration&&(this.observerPos=xo(this.observerBody,t));const e=xo(this.targetBody,t);return new Zt(e.x-this.observerPos.x,e.y-this.observerPos.y,e.z-this.observerPos.z,t)}}function N2(n,t,e,r){const i=ee(n);if(w0(e)){const s=xo(e,i);{const c=L2(t,i),u=new Zt(s.x-c.x,s.y-c.y,s.z-c.z,i),d=Kd/u.Length();return new Zt(u.x+c.vx/d,u.y+c.vy/d,u.z+c.vz/d,i)}}let o;o=new Zt(0,0,0,i);const a=new C2(t,e,r,o);return I2(s=>a.Position(s),i)}function fl(n,t,e){const r=ee(t);switch(n){case x.Earth:return new Zt(0,0,0,r);case x.Moon:return gi(r);default:const i=N2(r,x.Earth,n,e);return i.t=r,i}}function O2(n,t){return new En(n.r.x,n.r.y,n.r.z,n.v.x,n.v.y,n.v.z,t)}function L2(n,t){const e=ee(t);switch(n){case x.Sun:return new En(0,0,0,0,0,0,e);case x.SSB:const r=new ua(e.tt);return new En(-r.Sun.r.x,-r.Sun.r.y,-r.Sun.r.z,-r.Sun.v.x,-r.Sun.v.y,-r.Sun.v.z,e);case x.Mercury:case x.Venus:case x.Earth:case x.Mars:case x.Jupiter:case x.Saturn:case x.Uranus:case x.Neptune:const i=Ms(vn[n],e.tt);return O2(i,e);case x.Pluto:return ml(e);case x.Moon:case x.EMB:const o=Ms(vn.Earth,e.tt),a=n==x.Moon?ul(e):b2(e);return new En(a.x+o.r.x,a.y+o.r.y,a.z+o.r.z,a.vx+o.v.x,a.vy+o.v.y,a.vz+o.v.z,e);default:if(w0(n)){const s=xo(n,e);return new En(s.x,s.y,s.z,0,0,0,e)}throw`HelioState: Unsupported body "${n}"`}}function P2(n,t,e,r,i){let o=(i+e)/2-r,a=(i-e)/2,s=r,c;if(o==0){if(a==0||(c=-s/a,c<-1||c>1))return null}else{let l=a*a-4*o*s;if(l<=0)return null;let f=Math.sqrt(l),g=(-a+f)/(2*o),p=(-a-f)/(2*o);if(-1<=g&&g<=1){if(-1<=p&&p<=1)return null;c=g}else if(-1<=p&&p<=1)c=p;else return null}let u=n+c*t,d=(2*o*c+a)/t;return{t:u,df_dt:d}}function U2(n,t,e,r){const i=dt(r&&r.dt_tolerance_seconds||1),o=Math.abs(i/Jd);let a=r&&r.init_f1||n(t),s=r&&r.init_f2||n(e),c=NaN,u=0,d=r&&r.iter_limit||20,l=!0;for(;;){if(++u>d)throw"Excessive iteration in Search()";let f=l2(t,e,.5),g=f.ut-t.ut;if(Math.abs(g)<o)return f;l?c=n(f):l=!0;let p=P2(f.ut,e.ut-f.ut,a,c,s);if(p){let y=ee(p.t),_=n(y);if(p.df_dt!==0){if(Math.abs(_/p.df_dt)<o)return y;let E=1.2*Math.abs(_/p.df_dt);if(E<g/10){let w=y.AddDays(-E),S=y.AddDays(+E);if((w.ut-t.ut)*(w.ut-e.ut)<0&&(S.ut-t.ut)*(S.ut-e.ut)<0){let D=n(w),R=n(S);if(D<0&&R>=0){a=D,s=R,t=w,e=S,c=_,l=!1;continue}}}}}if(a<0&&c>=0){e=f,s=c;continue}if(c<0&&s>=0){t=f,a=c;continue}return null}}function Vc(n,t,e,r,i,o){if(!Number.isFinite(o)||o<-90||o>90)throw`Invalid altitude angle: ${o}`;return F2(n,t,e,r,i,0,o)}class $2{constructor(t,e,r,i){this.tx=t,this.ty=e,this.ax=r,this.ay=i}}function Ns(n,t,e,r,i,o,a){if(o<0&&a>=0)return new $2(r,i,o,a);if(o>=0&&a<0)return null;if(n>17)throw"Excessive recursion in rise/set ascent search.";const s=i.ut-r.ut;if(s*Jd<1||Math.min(Math.abs(o),Math.abs(a))>e*(s/2))return null;const u=new cn((r.ut+i.ut)/2),d=t(u);return Ns(1+n,t,e,r,u,o,d)||Ns(1+n,t,e,u,i,d,a)}function H2(n,t){if(t<-90||t>90)throw`Invalid geographic latitude: ${t}`;let e,r;switch(n){case x.Moon:e=4.5,r=8.2;break;case x.Sun:e=.8,r=.5;break;case x.Mercury:e=-1.6,r=1;break;case x.Venus:e=-.8,r=.6;break;case x.Mars:e=-.5,r=.4;break;case x.Jupiter:case x.Saturn:case x.Uranus:case x.Neptune:case x.Pluto:e=-.2,r=.2;break;case x.Star1:case x.Star2:case x.Star3:case x.Star4:case x.Star5:case x.Star6:case x.Star7:case x.Star8:e=-.008,r=.008;break;default:throw`Body not allowed for altitude search: ${n}`}const i=mt*t;return Math.abs((360/tl-e)*Math.cos(i))+Math.abs(r*Math.sin(i))}function F2(n,t,e,r,i,o,a){if(Pi(t),dt(i),dt(o),dt(a),a<-90||a>90)throw`Invalid target altitude angle: ${a}`;const s=H2(n,t.latitude);function c(p){const y=b0(n,p,t,!0,!0),E=S0(p,t,y.ra,y.dec).altitude+ri*Math.asin(o/y.dist);return e*(E-a)}const u=ee(r);let d=u,l=u,f=c(d),g=f;for(;;){i<0?(d=l.AddDays(-.42),f=c(d)):(l=d.AddDays(.42),g=c(l));const p=Ns(0,c,s,d,l,f,g);if(p){const y=U2(c,p.tx,p.ty,{dt_tolerance_seconds:.1,init_f1:p.ax,init_f2:p.ay});if(y){if(i<0){if(y.ut<u.ut+i)return null}else if(y.ut>u.ut+i)return null;return y}throw`Rise/set search failed after finding ascent: t1=${d}, t2=${l}, a1=${f}, a2=${g}`}if(i<0){if(d.ut<u.ut+i)return null;l=d,g=f}else{if(l.ut>u.ut+i)return null;d=l,f=g}}}class G2{constructor(t,e){this.time=t,this.hor=e}}function z2(n,t,e,r,i=1){Pi(t);let o=ee(r),a=0;if(n===x.Earth)throw"Cannot search for hour angle of the Earth.";if(dt(e),dt(i),i===0)throw"Direction must be positive or negative.";for(;;){++a;let s=ca(o),c=b0(n,o,t,!0,!0),u=(e+c.ra-t.longitude/15-s)%24;if(a===1?i>0?u<0&&(u+=24):u>0&&(u-=24):u<-12?u+=24:u>12&&(u-=24),Math.abs(u)*3600<.1){const l=S0(o,t,c.ra,c.dec,"normal");return new G2(o,l)}let d=u/24*tl;o=o.AddDays(d)}}var qc;(function(n){n[n.Pericenter=0]="Pericenter",n[n.Apocenter=1]="Apocenter"})(qc||(qc={}));function Y2(n,t){return new fi([[t.rot[0][0]*n.rot[0][0]+t.rot[1][0]*n.rot[0][1]+t.rot[2][0]*n.rot[0][2],t.rot[0][1]*n.rot[0][0]+t.rot[1][1]*n.rot[0][1]+t.rot[2][1]*n.rot[0][2],t.rot[0][2]*n.rot[0][0]+t.rot[1][2]*n.rot[0][1]+t.rot[2][2]*n.rot[0][2]],[t.rot[0][0]*n.rot[1][0]+t.rot[1][0]*n.rot[1][1]+t.rot[2][0]*n.rot[1][2],t.rot[0][1]*n.rot[1][0]+t.rot[1][1]*n.rot[1][1]+t.rot[2][1]*n.rot[1][2],t.rot[0][2]*n.rot[1][0]+t.rot[1][2]*n.rot[1][1]+t.rot[2][2]*n.rot[1][2]],[t.rot[0][0]*n.rot[2][0]+t.rot[1][0]*n.rot[2][1]+t.rot[2][0]*n.rot[2][2],t.rot[0][1]*n.rot[2][0]+t.rot[1][1]*n.rot[2][1]+t.rot[2][1]*n.rot[2][2],t.rot[0][2]*n.rot[2][0]+t.rot[1][2]*n.rot[2][1]+t.rot[2][2]*n.rot[2][2]]])}function k2(n,t){t=ee(t);const e=n.lat*mt,r=n.lon*mt,i=n.dist*Math.cos(e);return new Zt(i*Math.cos(r),i*Math.sin(r),n.dist*Math.sin(e),t)}function j2(n,t){let e;if(dt(t),t<-90||t>90)return 0;if(n==="normal"||n==="jplhor"){let r=t;r<-1&&(r=-1),e=1.02/Math.tan((r+10.3/(r+5.11))*mt)/60,n==="normal"&&t<-1&&(e*=(t+90)/89)}else if(!n)e=0;else throw`Invalid refraction option: ${n}`;return e}function W2(n,t){return new Zt(n.rot[0][0]*t.x+n.rot[1][0]*t.y+n.rot[2][0]*t.z,n.rot[0][1]*t.x+n.rot[1][1]*t.y+n.rot[2][1]*t.z,n.rot[0][2]*t.x+n.rot[1][2]*t.y+n.rot[2][2]*t.z,t.t)}function B2(n){n=ee(n);const t=ol(n,Se.From2000),e=al(n,Se.From2000);return Y2(t,e)}var Zc;(function(n){n.Penumbral="penumbral",n.Partial="partial",n.Annular="annular",n.Total="total"})(Zc||(Zc={}));var Xc;(function(n){n[n.Invalid=0]="Invalid",n[n.Ascending=1]="Ascending",n[n.Descending=-1]="Descending"})(Xc||(Xc={}));const Io=1440,V2=1440*60*1e3,q2=Math.PI/12,Z2=.2666,I3={latitude:51.256,longitude:7.15},C3="Europe/Berlin",X2=64,In=new Map,Os=n=>{const t=wn(n.minutes,0,Io-1),e=Math.floor(t),r=r1({...n,dayOfYear:wn(Math.round(n.dayOfYear),1,Oo(n.year)),minutes:e});return new Date(r.getTime()+(t-e)*6e4)},N3=(n,t)=>r0(n,t),gl=({latitude:n,longitude:t})=>new cl(n,t,0),K2=(n,t)=>{const e=r0(n,t.timeZone);return e.year===t.year&&e.dayOfYear===t.dayOfYear},Pa=(n,t)=>!n||!K2(n.date,t)?null:r0(n.date,t.timeZone).minutes+n.date.getUTCSeconds()/60+n.date.getUTCMilliseconds()/6e4,Q2=n=>{const t=new cn(n),e=W2(B2(t),fl(x.Sun,t,!0)),r=y2(t)*q2,i=Math.cos(r),o=Math.sin(r),a=i*e.x+o*e.y,s=-o*e.x+i*e.y,c=1/Math.hypot(a,s,e.z);return[a*c,s*c,e.z*c]},J2=(n,t,e)=>{const{year:r,dayOfYear:i}=n,o=wn(Math.round(i),1,Oo(r)),a={...n,year:r,dayOfYear:o},s=Os({...a,minutes:0}),c=Bl({year:r,dayOfYear:o},1),d=(Os({...a,...c,minutes:0}).getTime()-s.getTime())/V2,l=gl(t),f=Pa(Vc(x.Sun,l,1,s,d,e),a),g=Pa(Vc(x.Sun,l,-1,s,d,e),a),p=z2(x.Sun,l,0,s,1),y=Pa(p.time,a)??Io/2,_=t3({...a,minutes:0},t).elevationDegrees>=e;return{sunriseMinutes:f??(_?0:y),solarNoonMinutes:y,sunsetMinutes:g??(_?Io:y),polarDay:f===null&&g===null&&_,polarNight:f===null&&g===null&&!_}},O3=(n,t,e)=>Array.from({length:Oo(n.year)},(r,i)=>pl({...n,dayOfYear:i+1},t,e)),pl=(n,t,{minimumElevationDegrees:e=Z2}={})=>{const r=JSON.stringify([n.year,n.dayOfYear,n.timeZone,t.latitude,t.longitude,e]),i=In.get(r);if(i)return In.delete(r),In.set(r,i),i;const o=Object.freeze(J2(n,t,e));if(In.set(r,o),In.size>X2){const a=In.keys().next().value;a!==void 0&&In.delete(a)}return o},L3=(n,t)=>{const e=wn(Math.round(n.dayOfYear),1,Oo(n.year)),r=pl({...n,dayOfYear:e},t);if(r.polarNight)return null;const i=r.polarDay?0:Math.ceil(r.sunriseMinutes),o=r.polarDay?Io-1:Math.floor(r.sunsetMinutes);return i>o?null:{year:n.year,dayOfYear:e,minutes:wn(Math.round(n.minutes),i,o),timeZone:n.timeZone}},t3=(n,t)=>{const e=Os(n),r=gl(t),i=b0(x.Sun,e,r,!0,!0),o=S0(e,r,i.ra,i.dec);return{instant:e,azimuthDegrees:o.azimuth,elevationDegrees:o.altitude}},Kc=new Ln("#fff2d8"),Qc=1e-8,Ua=3e4,Jc=-1e3,tu=1e7,e3=5e6,n3=8e6,r3=new M,pi=n=>Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z),eu=n=>!Number.isFinite(n.longitude)||Math.abs(n.longitude)>180?"longitude must be a finite value in degrees within [-180, 180]":!Number.isFinite(n.latitude)||Math.abs(n.latitude)>90?"latitude must be a finite value in degrees within [-90, 90]":!Number.isFinite(n.altitudeMeters)||n.altitudeMeters<Jc||n.altitudeMeters>tu?`altitudeMeters must be within [${Jc}, ${tu}]`:null,P3=(n,t,e)=>{if(!Number.isFinite(n.getTime()))return"instant must be a valid Date";const r=eu(t);if(r)return`observer ${r}`;if(!e)return null;const i=eu(e.observer);return i?`sky reference observer ${i}`:pi(e.scenePosition)?null:"sky reference scenePosition must contain finite metre coordinates"},yl=n=>{if(!pi(n.directionToSunECEF))return"sun direction contains a non-finite component";if(Math.abs(n.directionToSunECEF.length()-1)>1e-6)return"sun direction is not normalized";if(!n.ecefToSceneMatrix.elements.every(Number.isFinite))return"ECEF-to-scene matrix contains a non-finite component";const t=n.ecefToSceneMatrix.elements,e=[new M(t[0],t[4],t[8]),new M(t[1],t[5],t[9]),new M(t[2],t[6],t[10])];if(e.some(o=>Math.abs(o.length()-1)>1e-6)||Math.abs(e[0].dot(e[1]))>1e-6||Math.abs(e[0].dot(e[2]))>1e-6||Math.abs(e[1].dot(e[2]))>1e-6||Math.abs(t[3])>1e-12||Math.abs(t[7])>1e-12||Math.abs(t[11])>1e-12||Math.abs(t[12])>1e-12||Math.abs(t[13])>1e-12||Math.abs(t[14])>1e-12||Math.abs(t[15]-1)>1e-12)return"ECEF-to-scene matrix is not an affine orthonormal rotation";const r=n.ecefToSceneMatrix.determinant();if(!Number.isFinite(r)||Math.abs(r-1)>1e-6)return"ECEF-to-scene matrix is not a proper orthonormal rotation";if(!pi(n.ellipsoidCenterECEF))return"ellipsoid center contains a non-finite component";const i=n.ellipsoidCenterECEF.length();return i<e3||i>n3?"ellipsoid center is outside the plausible WGS84 distance range":null},U3=n=>{var e;const t=yl(n.skyFrame);return t||(pi(n.directionToSun)?Math.abs(n.directionToSun.length()-1)>1e-6?"scene sun direction is not normalized":![n.color.r,n.color.g,n.color.b].every(Number.isFinite)||![n.radiance.r,n.radiance.g,n.radiance.b].every(Number.isFinite)||!Number.isFinite(n.relativeIntensity)||n.relativeIntensity<0||n.relativeIntensity>1||!Number.isFinite(n.azimuthDegrees)||!Number.isFinite(n.elevationDegrees)?"sunlight color, intensity, or angles contain invalid values":(e=n.skyIrradianceCoefficients)!=null&&e.some(r=>!pi(r))?"sky irradiance contains a non-finite coefficient":null:"scene sun direction contains a non-finite component")},$a={useTransmittanceLut:!0,useIrradianceLut:!0},i3=({east:n,north:t,up:e})=>new Nt().set(n.x,n.y,n.z,0,e.x,e.y,e.z,0,-t.x,-t.y,-t.z,0,0,0,0,1);function R0({longitude:n,latitude:t,altitudeMeters:e}){const r=new Td(gs(n),gs(t),e).toECEF(),i=new M,o=new M,a=new M;return Ye.WGS84.getEastNorthUpVectors(r,i,o,a),{observerECEF:r,east:i,north:o,up:a}}const _l=(n,{east:t,north:e,up:r},i)=>i.set(n.dot(t),n.dot(r),-n.dot(e)).normalize(),vl=(n,t,e)=>{const r=e?R0(e.observer):t,i=i3(r);e!=null&&e.sceneFromLocal&&i.premultiply(e.sceneFromLocal);const o=i.clone().invert(),a=((e==null?void 0:e.scenePosition)??new M).clone().applyMatrix4(o).sub(r.observerECEF);return{directionToSunECEF:n.clone(),ecefToSceneMatrix:i,ellipsoidCenterECEF:a}},o3=(n,t,{observerECEF:e,east:r,north:i,up:o})=>n!=null&&n.irradianceTexture?(n.worldToECEFMatrix.makeBasis(r,o,r3.copy(i).negate()).setPosition(e),n.sunDirection.copy(t),n.position.set(0,0,0),n.updateMatrixWorld(!0),n.update(),n.sh.coefficients.map(a=>a.clone())):null,El=n=>{const t=O0(Math.asin(wn(n.y,-1,1)));return{azimuthDegrees:(O0(Math.atan2(n.x,-n.z))+360)%360,elevationDegrees:t}},$3=(n,t)=>{const e=R0(t.observer),r=_l(n.skyFrame.directionToSunECEF,e,new M);return t.sceneFromLocal&&r.transformDirection(t.sceneFromLocal),{...n,directionToSun:r,...El(r),skyFrame:vl(n.skyFrame.directionToSunECEF,e,t)}},a3=(n,t,e,r=null,i)=>{const o=R0(t),{observerECEF:a,up:s}=o,c=new M(...Q2(n)),u=_l(c,o,new M);i!=null&&i.sceneFromLocal&&u.transformDirection(i.sceneFromLocal);const d=vl(c,o,i),l=o3(r,c,o),{azimuthDegrees:f,elevationDegrees:g}=El(u);if(!e){const S=Math.sqrt(wn(u.y,0,1));return{directionToSun:u,color:Kc.clone(),relativeIntensity:S,radiance:Kc.clone().multiplyScalar(S),atmosphericTransmittanceReady:!1,atmosphericIrradianceReady:l!==null,skyIrradianceCoefficients:l,azimuthDegrees:f,elevationDegrees:g,skyFrame:d}}const p=Hc(e,a,c,new Ln,{ellipsoid:Ye.WGS84,correctAltitude:!0}),y=Hc(e,a,s,new Ln,{ellipsoid:Ye.WGS84,correctAltitude:!0}),_=Math.max(p.r,p.g,p.b,0),E=Math.max(y.r,y.g,y.b,Qc),w=_>Qc?p.clone().multiplyScalar(1/_):new Ln(0,0,0);return{directionToSun:u,color:w,relativeIntensity:wn(_/E,0,1),radiance:p,atmosphericTransmittanceReady:!0,atmosphericIrradianceReady:l!==null,skyIrradianceCoefficients:l,azimuthDegrees:f,elevationDegrees:g,skyFrame:d}};class H3{constructor(){Lt(this,"transmittanceTexture",null);Lt(this,"irradianceTexture",null);Lt(this,"scatteringTexture",null);Lt(this,"skyLightProbe",new Bf({ellipsoid:Ye.WGS84,correctAltitude:!0}));Lt(this,"transmittanceLoading",!1);Lt(this,"irradianceLoading",!1);Lt(this,"scatteringLoading",!1);Lt(this,"transmittanceRetryAt",0);Lt(this,"irradianceRetryAt",0);Lt(this,"scatteringRetryAt",0);Lt(this,"disposed",!1)}get ready(){return this.transmittanceTexture!==null&&this.irradianceTexture!==null}get skyReady(){return this.skyTextures!==null}get skyTextures(){return!this.transmittanceTexture||!this.irradianceTexture||!this.scatteringTexture?null:{transmittanceTexture:this.transmittanceTexture,irradianceTexture:this.irradianceTexture,scatteringTexture:this.scatteringTexture}}get isSkyLoading(){return this.transmittanceLoading||this.irradianceLoading||this.scatteringLoading}isLoadingFor(t=$a){return t.useTransmittanceLut&&this.transmittanceLoading||t.useIrradianceLut&&this.irradianceLoading}ensure(t,e=$a){if(this.disposed)return;const r=()=>{this.isLoadingFor(e)||t()};e.useTransmittanceLut&&this.ensureTransmittance(r),e.useIrradianceLut&&this.ensureIrradiance(r)}ensureSky(t){if(this.disposed||this.skyReady)return;let e=!1;const r=()=>{!e&&!this.isSkyLoading&&(e=!0,t())};this.ensureTransmittance(r),this.ensureIrradiance(r),this.ensureScattering(r)}ensureTransmittance(t){this.transmittanceTexture||this.transmittanceLoading||Date.now()<this.transmittanceRetryAt||(this.transmittanceLoading=!0,new Aa(N0,Ma,{width:na,height:ra}).load(`${xa}/transmittance.bin`,e=>{if(this.transmittanceLoading=!1,this.disposed){e.dispose();return}this.transmittanceRetryAt=0,this.transmittanceTexture=e,t()},void 0,e=>{this.transmittanceLoading=!1,this.disposed||(this.transmittanceRetryAt=Date.now()+Ua,console.error("[SHADOW] Takram transmittance LUT failed",e),t())}))}ensureIrradiance(t){this.irradianceTexture||this.irradianceLoading||Date.now()<this.irradianceRetryAt||(this.irradianceLoading=!0,new Aa(N0,Ma,{width:ta,height:ea}).load(`${xa}/irradiance.bin`,e=>{if(this.irradianceLoading=!1,this.disposed){e.dispose();return}this.irradianceRetryAt=0,this.irradianceTexture=e,this.skyLightProbe.irradianceTexture=e,t()},void 0,e=>{this.irradianceLoading=!1,this.disposed||(this.irradianceRetryAt=Date.now()+Ua,console.error("[SHADOW] Takram irradiance LUT failed",e),t())}))}ensureScattering(t){this.scatteringTexture||this.scatteringLoading||Date.now()<this.scatteringRetryAt||(this.scatteringLoading=!0,new Aa(Fl,Ma,{width:ff,height:gf,depth:pf}).load(`${xa}/scattering.bin`,e=>{if(this.scatteringLoading=!1,this.disposed){e.dispose();return}this.scatteringRetryAt=0,this.scatteringTexture=e,t()},void 0,e=>{this.scatteringLoading=!1,this.disposed||(this.scatteringRetryAt=Date.now()+Ua,console.error("[SHADOW] Takram scattering LUT failed",e),t())}))}evaluate(t,e,r=$a,i){return a3(t,e,r.useTransmittanceLut?this.transmittanceTexture:null,r.useIrradianceLut?this.skyLightProbe:null,i)}dispose(){var t,e,r;this.disposed||(this.disposed=!0,this.transmittanceLoading=!1,this.irradianceLoading=!1,this.scatteringLoading=!1,this.transmittanceRetryAt=0,this.irradianceRetryAt=0,this.scatteringRetryAt=0,(t=this.transmittanceTexture)==null||t.dispose(),(e=this.irradianceTexture)==null||e.dispose(),(r=this.scatteringTexture)==null||r.dispose(),this.transmittanceTexture=null,this.irradianceTexture=null,this.scatteringTexture=null,this.skyLightProbe.irradianceTexture=null,this.skyLightProbe.sh.zero())}}const s3="shadow-simulation-atmospheric-sky",c3=2,u3=-100,ro="carmaOutputToSrgb",Ha="carmaDisplayExposure",d3=new M,l3=new M;class h3 extends sa{constructor(){super(...arguments);Lt(this,"observerScenePosition",new M);Lt(this,"hasObserverScenePosition",!1);Lt(this,"viewCamera",null)}copyCameraSettings(e){if(super.copyCameraSettings(e),!this.hasObserverScenePosition)return;const r=this.uniforms;if(r.cameraPosition.value.copy(this.observerScenePosition),!this.correctAltitude)return;const i=d3.copy(this.observerScenePosition).applyMatrix4(r.worldToECEFMatrix.value);ia(i,this.atmosphere.bottomRadius,this.ellipsoid,r.altitudeCorrection.value)}onBeforeRender(e,r,i,o,a,s){super.onBeforeRender(e,r,this.viewCamera??i,o,a,s)}}const m3=n=>{n.uniforms.toneMappingExposure=new A(1),n.uniforms[ro]=new A(!1),n.uniforms[Ha]=new A(c3),n.fragmentShader=n.fragmentShader.replace("precision highp sampler3D;",`precision highp sampler3D;

uniform bool ${ro};
uniform float ${Ha};
#include <tonemapping_pars_fragment>

vec4 carmaLinearToSrgb(vec4 value) {
  return vec4(
    mix(
      pow(value.rgb, vec3(0.41666)) * 1.055 - vec3(0.055),
      value.rgb * 12.92,
      vec3(lessThanEqual(value.rgb, vec3(0.0031308)))
    ),
    value.a
  );
}`).replace("vec3 rayDirection = normalize(vRayDirection);",`vec3 rayDirection = normalize(vRayDirection);

  // The actual ground is rendered by streamed Three geometry. Do not let the
  // atmosphere shader add a second ellipsoid/zero-ground backdrop below it.
  // Rays that would hit that synthetic ground sample the tangent atmosphere
  // instead, so missing terrain reveals sky rather than a dark plane.
  if (RayIntersectsGround(
    ATMOSPHERE,
    length(cameraPosition),
    dot(cameraPosition, rayDirection) / length(cameraPosition)
  )) {
    vec3 localUp = normalize(cameraPosition);
    float radius = max(length(cameraPosition), ATMOSPHERE.bottom_radius);
    float tangentMu = -sqrt(max(
      0.0,
      1.0 - ATMOSPHERE.bottom_radius * ATMOSPHERE.bottom_radius / (radius * radius)
    )) + 1e-5;
    vec3 tangent = rayDirection - localUp * dot(rayDirection, localUp);
    if (dot(tangent, tangent) < 1e-8) {
      tangent = normalize(cross(localUp, vec3(1.0, 0.0, 0.0)));
      if (dot(tangent, tangent) < 1e-8) {
        tangent = normalize(cross(localUp, vec3(0.0, 0.0, 1.0)));
      }
    } else {
      tangent = normalize(tangent);
    }
    rayDirection = normalize(
      tangent * sqrt(max(0.0, 1.0 - tangentMu * tangentMu)) +
      localUp * tangentMu
    );
  }`).replace("outputColor.a = 1.0;",`outputColor.rgb *= ${Ha};
  outputColor.a = 1.0;
  if (${ro}) {
    // SkyMaterial is raw GLSL: match terrain's AgX on the display target.
    // Offscreen samples stay linear HDR until the shared final composite.
    outputColor.rgb = AgXToneMapping(outputColor.rgb);
    outputColor = carmaLinearToSrgb(outputColor);
  }`)},F3=n=>{const t=new h3({groundAlbedo:n,moon:!1,side:Gl,sun:!0});m3(t),t.depthTest=!1,t.depthWrite=!1;const e=new uu;e.setAttribute("position",new zl([-1,-1,0,3,-1,0,-1,3,0],3));const r=new cu(e,t);return r.name=s3,r.visible=!1,r.frustumCulled=!1,r.renderOrder=u3,r.castShadow=!1,r.receiveShadow=!1,r.onBeforeRender=i=>{t.uniforms.toneMappingExposure.value=i.toneMappingExposure,t.uniforms[ro].value=i.getRenderTarget()===null},{mesh:r,update(i,o){return o?yl(i)?!1:(r.visible=!0,t.irradianceTexture=o.irradianceTexture,t.scatteringTexture=o.scatteringTexture,t.transmittanceTexture=o.transmittanceTexture,t.sunDirection.copy(i.directionToSunECEF),t.worldToECEFMatrix.copy(i.ecefToSceneMatrix).invert().setPosition(l3.copy(i.ellipsoidCenterECEF).negate()),!0):(r.visible=!1,!1)},updateViewCamera(i){t.viewCamera=i},updateObserverScenePosition(i){t.observerScenePosition.copy(i),t.hasObserverScenePosition=!0},updateGroundAlbedo(i){t.groundAlbedo.copy(i)},dispose(){e.dispose(),t.dispose()}}},mr={MERCATOR:"mercator",WGS84_ECEF:"wgs84-ecef",LOCAL_SPHERE:"local-sphere"},f3={DHHN2016:"dhhn2016",ELLIPSOIDAL:"ellipsoidal"},G3={TANGENT:"tangent",SPHERE:"sphere",ELLIPSOID:"ellipsoid",QUASIGEOID:"quasigeoid",TERRAIN:"terrain"},z3=n=>n===mr.MERCATOR?0:n===mr.WGS84_ECEF?1:2,Y3=n=>n===f3.ELLIPSOIDAL?1:0,g3=n=>[n[0],n[1]],Tl=(n,t,e,r=new M)=>r.set(e*Math.cos(t)*Math.cos(n),e*Math.cos(t)*Math.sin(n),e*Math.sin(t)),k3=(n,t,e=0)=>{const r=io(n[0]),i=io(n[1]),o=mu(r,i,0),a=Us.MercatorCoordinate.fromLngLat(g3(n),0);return{anchorNormalHeightMeters:e,originLngLat:n,originMercator:a,mercatorUnitsPerMeter:a.meterInMercatorCoordinateUnits(),originEcef:o,ecefToEnuRotation:new lu().setFromMatrix4(Yl(o)),sphereRadiusMeters:t,originSphereEcef:Tl(r,i,t)}},j3=(n,t,e)=>{const r=new Us.MercatorCoordinate(n.originMercator.x+t*n.mercatorUnitsPerMeter,n.originMercator.y+e*n.mercatorUnitsPerMeter,0).toLngLat();return[r.lng,r.lat]},p3=(n,t,e,r,i=new M)=>{const o=Us.MercatorCoordinate.fromLngLat([t,e],r);return i.set((o.x-n.originMercator.x)/n.mercatorUnitsPerMeter,(o.z-n.originMercator.z)/n.mercatorUnitsPerMeter,(o.y-n.originMercator.y)/n.mercatorUnitsPerMeter)},y3=(n,t)=>{const e=n.x,r=n.y,i=n.z;return t.set(e,i,-r)},_3=(n,t,e,r,i,o=new M)=>{if(i===mr.MERCATOR)return p3(n,t,e,r,o);const a=io(t),s=io(e),c=i===mr.WGS84_ECEF?mu(a,s,r,o):Tl(a,s,n.sphereRadiusMeters+r,o);return c.sub(i===mr.WGS84_ECEF?n.originEcef:n.originSphereEcef).applyMatrix3(n.ecefToEnuRotation),y3(c,o)},W3=(n,t,e,r=0)=>_3(n,t,e,r,mr.WGS84_ECEF).y-r;export{H3 as A,p3 as B,g3 as C,C3 as D,z3 as E,Y3 as F,ki as L,Z2 as M,A3 as N,G3 as R,f3 as T,mr as a,F3 as b,k3 as c,jl as d,O3 as e,L3 as f,Wl as g,t3 as h,Yi as i,zi as j,Gi as k,j3 as l,Fi as m,Hi as n,$i as o,_3 as p,N3 as q,W3 as r,Oo as s,pl as t,Bl as u,c3 as v,$3 as w,P3 as x,U3 as y,I3 as z};
