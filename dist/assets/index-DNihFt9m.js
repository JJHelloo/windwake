var eh=Object.defineProperty;var th=(o,e,t)=>e in o?eh(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var R=(o,e,t)=>th(o,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const aa="172",nh=0,Fa=1,ih=2,tc=1,nc=2,Un=3,wn=0,Gt=1,yt=2,Jn=0,Bi=1,Na=2,Ua=3,Oa=4,sh=5,di=100,rh=101,oh=102,ah=103,lh=104,ch=200,hh=201,uh=202,dh=203,po=204,mo=205,fh=206,ph=207,mh=208,gh=209,_h=210,vh=211,xh=212,yh=213,Mh=214,go=0,_o=1,vo=2,Vi=3,xo=4,yo=5,Mo=6,So=7,ic=0,Sh=1,wh=2,Qn=0,Th=1,bh=2,Eh=3,sc=4,Ah=5,Rh=6,Ch=7,Ba="attached",Ph="detached",rc=300,Wi=301,Xi=302,wo=303,To=304,yr=306,Tn=1e3,Zn=1001,fr=1002,Dt=1003,oc=1004,ms=1005,en=1006,or=1007,Bn=1008,Gn=1009,ac=1010,lc=1011,ys=1012,la=1013,pi=1014,mn=1015,Es=1016,ca=1017,ha=1018,Yi=1020,cc=35902,hc=1021,uc=1022,jt=1023,dc=1024,fc=1025,ki=1026,qi=1027,ua=1028,da=1029,pc=1030,fa=1031,pa=1033,ar=33776,lr=33777,cr=33778,hr=33779,bo=35840,Eo=35841,Ao=35842,Ro=35843,Co=36196,Po=37492,Io=37496,Do=37808,Lo=37809,Fo=37810,No=37811,Uo=37812,Oo=37813,Bo=37814,ko=37815,zo=37816,Go=37817,Ho=37818,Vo=37819,Wo=37820,Xo=37821,ur=36492,Yo=36494,qo=36495,mc=36283,Ko=36284,jo=36285,Zo=36286,gc=2200,Ih=2201,Dh=2202,Ms=2300,Ss=2301,Cr=2302,Ni=2400,Ui=2401,pr=2402,ma=2500,Lh=2501,Fh=0,_c=1,$o=2,Nh=3200,Uh=3201,ga=0,Oh=1,jn="",bt="srgb",qt="srgb-linear",mr="linear",_t="srgb",xi=7680,ka=519,Bh=512,kh=513,zh=514,vc=515,Gh=516,Hh=517,Vh=518,Wh=519,Jo=35044,za="300 es",kn=2e3,gr=2001;class _i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ga=1234567;const _s=Math.PI/180,Ki=180/Math.PI;function gn(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[o&255]+kt[o>>8&255]+kt[o>>16&255]+kt[o>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Qe(o,e,t){return Math.max(e,Math.min(t,o))}function _a(o,e){return(o%e+e)%e}function Xh(o,e,t,n,i){return n+(o-e)*(i-n)/(t-e)}function Yh(o,e,t){return o!==e?(t-o)/(e-o):0}function vs(o,e,t){return(1-t)*o+t*e}function qh(o,e,t,n){return vs(o,e,1-Math.exp(-t*n))}function Kh(o,e=1){return e-Math.abs(_a(o,e*2)-e)}function jh(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Zh(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function $h(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Jh(o,e){return o+Math.random()*(e-o)}function Qh(o){return o*(.5-Math.random())}function eu(o){o!==void 0&&(Ga=o);let e=Ga+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tu(o){return o*_s}function nu(o){return o*Ki}function iu(o){return(o&o-1)===0&&o!==0}function su(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function ru(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function ou(o,e,t,n,i){const s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),c=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),d=r((e-n)/2),f=s((n-e)/2),g=r((n-e)/2);switch(i){case"XYX":o.set(a*h,l*u,l*d,a*c);break;case"YZY":o.set(l*d,a*h,l*u,a*c);break;case"ZXZ":o.set(l*u,l*d,a*h,a*c);break;case"XZX":o.set(a*h,l*g,l*f,a*c);break;case"YXY":o.set(l*f,a*h,l*g,a*c);break;case"ZYZ":o.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function mt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const we={DEG2RAD:_s,RAD2DEG:Ki,generateUUID:gn,clamp:Qe,euclideanModulo:_a,mapLinear:Xh,inverseLerp:Yh,lerp:vs,damp:qh,pingpong:Kh,smoothstep:jh,smootherstep:Zh,randInt:$h,randFloat:Jh,randFloatSpread:Qh,seededRandom:eu,degToRad:tu,radToDeg:nu,isPowerOfTwo:iu,ceilPowerOfTwo:su,floorPowerOfTwo:ru,setQuaternionFromProperEuler:ou,normalize:mt,denormalize:fn};class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,n,i,s,r,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,l,c)}set(e,t,n,i,s,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],S=i[4],v=i[7],P=i[2],A=i[5],E=i[8];return s[0]=r*_+a*M+l*P,s[3]=r*m+a*S+l*A,s[6]=r*p+a*v+l*E,s[1]=c*_+h*M+u*P,s[4]=c*m+h*S+u*A,s[7]=c*p+h*v+u*E,s[2]=d*_+f*M+g*P,s[5]=d*m+f*S+g*A,s[8]=d*p+f*v+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*s,f=c*s-r*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*r)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-i*c,i*l,-i*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pr.makeScale(e,t)),this}rotate(e){return this.premultiply(Pr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pr=new Xe;function xc(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function ws(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function au(){const o=ws("canvas");return o.style.display="block",o}const Ha={};function Fi(o){o in Ha||(Ha[o]=!0,console.warn(o))}function lu(o,e,t){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function cu(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hu(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Va=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wa=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uu(){const o={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===_t&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_t&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?mr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[qt]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:Va,fromXYZ:Wa,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Va,fromXYZ:Wa,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),o}const it=uu();function zn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function zi(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let yi;class du{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=ws("canvas")),yi.width=e.width,yi.height=e.height;const n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ws("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=zn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fu=0;class yc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Ir(i[r].image)):s.push(Ir(i[r]))}else s=Ir(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ir(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?du.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pu=0;class Lt extends _i{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=Zn,i=Zn,s=en,r=Bn,a=jt,l=Gn,c=Lt.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=gn(),this.name="",this.source=new yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=rc;Lt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,i=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(f+1)/2,P=(p+1)/2,A=(h+d)/4,E=(u+_)/4,C=(g+m)/4;return S>v&&S>P?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=A/n,s=E/n):v>P?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=A/i,s=C/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=E/s,i=C/s),this.set(n,i,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mu extends _i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Lt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new yc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends mu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Mc extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gu extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _n{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],_=s[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const P=Math.sqrt(S),A=Math.atan2(P,p*M);m=Math.sin(m*A)/P,a=Math.sin(a*A)/P}const v=a*M;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,n=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xa.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*i-a*n),h=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dr.copy(this).projectOnVector(e),this.sub(Dr)}reflect(e){return this.sub(Dr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dr=new T,Xa=new _n;class tn{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,cn):cn.fromBufferAttribute(s,r),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ds.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ds.copy(n.boundingBox)),Ds.applyMatrix4(e.matrixWorld),this.union(Ds)}const i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Ls.subVectors(this.max,rs),Mi.subVectors(e.a,rs),Si.subVectors(e.b,rs),wi.subVectors(e.c,rs),Hn.subVectors(Si,Mi),Vn.subVectors(wi,Si),ni.subVectors(Mi,wi);let t=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-ni.z,ni.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,ni.z,0,-ni.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-ni.y,ni.x,0];return!Lr(t,Mi,Si,wi,Ls)||(t=[1,0,0,0,1,0,0,0,1],!Lr(t,Mi,Si,wi,Ls))?!1:(Fs.crossVectors(Hn,Vn),t=[Fs.x,Fs.y,Fs.z],Lr(t,Mi,Si,wi,Ls))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pn=[new T,new T,new T,new T,new T,new T,new T,new T],cn=new T,Ds=new tn,Mi=new T,Si=new T,wi=new T,Hn=new T,Vn=new T,ni=new T,rs=new T,Ls=new T,Fs=new T,ii=new T;function Lr(o,e,t,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){ii.fromArray(o,s);const a=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=e.dot(ii),c=t.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const _u=new tn,os=new T,Fr=new T;class En{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):_u.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);const t=os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(os,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(Fr)),this.expandByPoint(os.copy(e.center).sub(Fr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new T,Nr=new T,Ns=new T,Wn=new T,Ur=new T,Us=new T,Or=new T;class Mr{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Nr.copy(e).add(t).multiplyScalar(.5),Ns.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Nr);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Ns),a=Wn.dot(this.direction),l=-Wn.dot(Ns),c=Wn.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Nr).addScaledVector(Ns,d),f}intersectSphere(e,t){In.subVectors(e.center,this.origin);const n=In.dot(this.direction),i=In.dot(In)-n*n,s=e.radius*e.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,s){Ur.subVectors(t,e),Us.subVectors(n,e),Or.crossVectors(Ur,Us);let r=this.direction.dot(Or),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Wn.subVectors(this.origin,e);const l=a*this.direction.dot(Us.crossVectors(Wn,Us));if(l<0)return null;const c=a*this.direction.dot(Ur.cross(Wn));if(c<0||l+c>r)return null;const h=-a*Wn.dot(Or);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(e,t,n,i,s,r,a,l,c,h,u,d,f,g,_,m){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,l,c,h,u,d,f,g,_,m)}set(e,t,n,i,s,r,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ti.setFromMatrixColumn(e,0).length(),s=1/Ti.setFromMatrixColumn(e,1).length(),r=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=r*h,f=r*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-r*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=r*h,t[9]=_-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=r*l,f=r*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vu,e,xu)}lookAt(e,t,n){const i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Xn.crossVectors(n,Jt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Xn.crossVectors(n,Jt)),Xn.normalize(),Os.crossVectors(Jt,Xn),i[0]=Xn.x,i[4]=Os.x,i[8]=Jt.x,i[1]=Xn.y,i[5]=Os.y,i[9]=Jt.y,i[2]=Xn.z,i[6]=Os.z,i[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],S=n[7],v=n[11],P=n[15],A=i[0],E=i[4],C=i[8],x=i[12],y=i[1],L=i[5],k=i[9],z=i[13],V=i[2],$=i[6],q=i[10],ne=i[14],X=i[3],ae=i[7],de=i[11],ye=i[15];return s[0]=r*A+a*y+l*V+c*X,s[4]=r*E+a*L+l*$+c*ae,s[8]=r*C+a*k+l*q+c*de,s[12]=r*x+a*z+l*ne+c*ye,s[1]=h*A+u*y+d*V+f*X,s[5]=h*E+u*L+d*$+f*ae,s[9]=h*C+u*k+d*q+f*de,s[13]=h*x+u*z+d*ne+f*ye,s[2]=g*A+_*y+m*V+p*X,s[6]=g*E+_*L+m*$+p*ae,s[10]=g*C+_*k+m*q+p*de,s[14]=g*x+_*z+m*ne+p*ye,s[3]=M*A+S*y+v*V+P*X,s[7]=M*E+S*L+v*$+P*ae,s[11]=M*C+S*k+v*q+P*de,s[15]=M*x+S*z+v*ne+P*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+t*l*f-t*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+m*(+t*c*u-t*a*f-s*r*u+n*r*f+s*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,S=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,v=h*_*c-g*u*c+g*a*f-r*_*f-h*a*p+r*u*p,P=g*u*l-h*_*l-g*a*d+r*_*d+h*a*m-r*u*m,A=t*M+n*S+i*v+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return e[0]=M*E,e[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*E,e[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*E,e[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*E,e[4]=S*E,e[5]=(h*m*s-g*d*s+g*i*f-t*m*f-h*i*p+t*d*p)*E,e[6]=(g*l*s-r*m*s-g*i*c+t*m*c+r*i*p-t*l*p)*E,e[7]=(r*d*s-h*l*s+h*i*c-t*d*c-r*i*f+t*l*f)*E,e[8]=v*E,e[9]=(g*u*s-h*_*s-g*n*f+t*_*f+h*n*p-t*u*p)*E,e[10]=(r*_*s-g*a*s+g*n*c-t*_*c-r*n*p+t*a*p)*E,e[11]=(h*a*s-r*u*s-h*n*c+t*u*c+r*n*f-t*a*f)*E,e[12]=P*E,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*E,e[14]=(g*a*i-r*_*i-g*n*l+t*_*l+r*n*m-t*a*m)*E,e[15]=(r*u*i-h*a*i+h*n*l-t*u*l-r*n*d+t*a*d)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,a=e.y,l=e.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,h=r+r,u=a+a,d=s*c,f=s*h,g=s*u,_=r*h,m=r*u,p=a*u,M=l*c,S=l*h,v=l*u,P=n.x,A=n.y,E=n.z;return i[0]=(1-(_+p))*P,i[1]=(f+v)*P,i[2]=(g-S)*P,i[3]=0,i[4]=(f-v)*A,i[5]=(1-(d+p))*A,i[6]=(m+M)*A,i[7]=0,i[8]=(g+S)*E,i[9]=(m-M)*E,i[10]=(1-(d+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Ti.set(i[0],i[1],i[2]).length();const r=Ti.set(i[4],i[5],i[6]).length(),a=Ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],hn.copy(this);const c=1/s,h=1/r,u=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,t.setFromRotationMatrix(hn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=kn){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===kn)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===gr)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=kn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(r-s),d=(t+e)*c,f=(n+i)*h;let g,_;if(a===kn)g=(r+s)*u,_=-2*u;else if(a===gr)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ti=new T,hn=new Ye,vu=new T(0,0,0),xu=new T(1,1,1),Xn=new T,Os=new T,Jt=new T,Ya=new Ye,qa=new _n;class bn{constructor(e=0,t=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ya.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ya,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qa.setFromEuler(this),this.setFromQuaternion(qa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Sc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yu=0;const Ka=new T,bi=new _n,Dn=new Ye,Bs=new T,as=new T,Mu=new T,Su=new _n,ja=new T(1,0,0),Za=new T(0,1,0),$a=new T(0,0,1),Ja={type:"added"},wu={type:"removed"},Ei={type:"childadded",child:null},Br={type:"childremoved",child:null};class Mt extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new T,t=new bn,n=new _n,i=new T(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Xe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(ja,e)}rotateY(e){return this.rotateOnAxis(Za,e)}rotateZ(e){return this.rotateOnAxis($a,e)}translateOnAxis(e,t){return Ka.copy(e).applyQuaternion(this.quaternion),this.position.add(Ka.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ja,e)}translateY(e){return this.translateOnAxis(Za,e)}translateZ(e){return this.translateOnAxis($a,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bs.copy(e):Bs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(as,Bs,this.up):Dn.lookAt(Bs,as,this.up),this.quaternion.setFromRotationMatrix(Dn),i&&(Dn.extractRotation(i.matrixWorld),bi.setFromRotationMatrix(Dn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ja),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wu),Br.child=e,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ja),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,Mu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Su,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Mt.DEFAULT_UP=new T(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new T,Ln=new T,kr=new T,Fn=new T,Ai=new T,Ri=new T,Qa=new T,zr=new T,Gr=new T,Hr=new T,Vr=new nt,Wr=new nt,Xr=new nt;class pn{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){un.subVectors(i,t),Ln.subVectors(n,t),kr.subVectors(e,t);const r=un.dot(un),a=un.dot(Ln),l=un.dot(kr),c=Ln.dot(Ln),h=Ln.dot(kr),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,i,s,r,a,l){return this.getBarycoord(e,t,n,i,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fn.x),l.addScaledVector(r,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,r){return Vr.setScalar(0),Wr.setScalar(0),Xr.setScalar(0),Vr.fromBufferAttribute(e,t),Wr.fromBufferAttribute(e,n),Xr.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Vr,s.x),r.addScaledVector(Wr,s.y),r.addScaledVector(Xr,s.z),r}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),Ln.subVectors(e,t),un.cross(Ln).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),un.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return pn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let r,a;Ai.subVectors(i,n),Ri.subVectors(s,n),zr.subVectors(e,n);const l=Ai.dot(zr),c=Ri.dot(zr);if(l<=0&&c<=0)return t.copy(n);Gr.subVectors(e,i);const h=Ai.dot(Gr),u=Ri.dot(Gr);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ai,r);Hr.subVectors(e,s);const f=Ai.dot(Hr),g=Ri.dot(Hr);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ri,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Qa.subVectors(s,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Qa,a);const p=1/(m+_+d);return r=_*p,a=d*p,t.copy(n).addScaledVector(Ai,r).addScaledVector(Ri,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Yr(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class J{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=_a(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Yr(r,s,e+1/3),this.g=Yr(r,s,e),this.b=Yr(r,s,e-1/3)}return it.toWorkingColorSpace(this,i),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){const n=wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return it.fromWorkingColorSpace(zt.copy(this),e),Math.round(Qe(zt.r*255,0,255))*65536+Math.round(Qe(zt.g*255,0,255))*256+Math.round(Qe(zt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(zt.copy(this),t);const n=zt.r,i=zt.g,s=zt.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=bt){it.fromWorkingColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,i=zt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(ks);const n=vs(Yn.h,ks.h,t),i=vs(Yn.s,ks.s,t),s=vs(Yn.l,ks.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new J;J.NAMES=wc;let Tu=0;class vn extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=Bi,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ka,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ka&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pe extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new T,zs=new Ve;class xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jo,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jo&&(e.usage=this.usage),e}}class Tc extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class bc extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let bu=0;const rn=new Ye,qr=new Mt,Ci=new T,Qt=new tn,ls=new tn,Ot=new T;class At extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xc(e)?bc:Tc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return qr.lookAt(e),qr.updateMatrix(),this.applyMatrix4(qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ft(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(Qt.min,ls.min),Qt.expandByPoint(Ot),Ot.addVectors(Qt.max,ls.max),Qt.expandByPoint(Ot)):(Qt.expandByPoint(ls.min),Qt.expandByPoint(ls.max))}Qt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Ot.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ot.fromBufferAttribute(a,c),l&&(Ci.fromBufferAttribute(e,c),Ot.add(Ci)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new T,l[C]=new T;const c=new T,h=new T,u=new T,d=new Ve,f=new Ve,g=new Ve,_=new T,m=new T;function p(C,x,y){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,x),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[C].add(_),a[x].add(_),a[y].add(_),l[C].add(m),l[x].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,x=M.length;C<x;++C){const y=M[C],L=y.start,k=y.count;for(let z=L,V=L+k;z<V;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const S=new T,v=new T,P=new T,A=new T;function E(C){P.fromBufferAttribute(i,C),A.copy(P);const x=a[C];S.copy(x),S.sub(P.multiplyScalar(P.dot(x))).normalize(),v.crossVectors(A,x);const L=v.dot(l[C])<0?-1:1;r.setXYZW(C,S.x,S.y,S.z,L)}for(let C=0,x=M.length;C<x;++C){const y=M[C],L=y.start,k=y.count;for(let z=L,V=L+k;z<V;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new T,s=new T,r=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const el=new Ye,si=new Mr,Gs=new En,tl=new T,Hs=new T,Vs=new T,Ws=new T,Kr=new T,Xs=new T,nl=new T,Ys=new T;class ee extends Mt{constructor(e=new At,t=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){Xs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Kr.fromBufferAttribute(u,e),r?Xs.addScaledVector(Kr,h):Xs.addScaledVector(Kr.sub(t),h))}t.add(Xs)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(s),si.copy(e.ray).recast(e.near),!(Gs.containsPoint(si.origin)===!1&&(si.intersectSphere(Gs,tl)===null||si.origin.distanceToSquared(tl)>(e.far-e.near)**2))&&(el.copy(s).invert(),si.copy(e.ray).applyMatrix4(el),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,P=S;v<P;v+=3){const A=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);i=qs(this,p,e,n,c,h,u,A,E,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);i=qs(this,r,e,n,c,h,u,M,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,P=S;v<P;v+=3){const A=v,E=v+1,C=v+2;i=qs(this,p,e,n,c,h,u,A,E,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,S=m+1,v=m+2;i=qs(this,r,e,n,c,h,u,M,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Eu(o,e,t,n,i,s,r,a){let l;if(e.side===Gt?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,e.side===wn,a),l===null)return null;Ys.copy(a),Ys.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Ys);return c<t.near||c>t.far?null:{distance:c,point:Ys.clone(),object:o}}function qs(o,e,t,n,i,s,r,a,l,c){o.getVertexPosition(a,Hs),o.getVertexPosition(l,Vs),o.getVertexPosition(c,Ws);const h=Eu(o,e,t,n,Hs,Vs,Ws,nl);if(h){const u=new T;pn.getBarycoord(nl,Hs,Vs,Ws,u),i&&(h.uv=pn.getInterpolatedAttribute(i,a,l,c,u,new Ve)),s&&(h.uv1=pn.getInterpolatedAttribute(s,a,l,c,u,new Ve)),r&&(h.normal=pn.getInterpolatedAttribute(r,a,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new T,materialIndex:0};pn.getNormal(Hs,Vs,Ws,d.normal),h.face=d,h.barycoord=u}return h}class Ke extends At{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(_,m,p,M,S,v,P,A,E,C,x){const y=v/E,L=P/C,k=v/2,z=P/2,V=A/2,$=E+1,q=C+1;let ne=0,X=0;const ae=new T;for(let de=0;de<q;de++){const ye=de*L-z;for(let Ue=0;Ue<$;Ue++){const rt=Ue*y-k;ae[_]=rt*M,ae[m]=ye*S,ae[p]=V,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[m]=0,ae[p]=A>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Ue/E),u.push(1-de/C),ne+=1}}for(let de=0;de<C;de++)for(let ye=0;ye<E;ye++){const Ue=d+ye+$*de,rt=d+ye+$*(de+1),Z=d+(ye+1)+$*(de+1),ce=d+(ye+1)+$*de;l.push(Ue,rt,ce),l.push(rt,Z,ce),X+=6}a.addGroup(f,X,x),f+=X,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ke(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ji(o){const e={};for(const t in o){e[t]={};for(const n in o[t]){const i=o[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(o){const e={};for(let t=0;t<o.length;t++){const n=ji(o[t]);for(const i in n)e[i]=n[i]}return e}function Au(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function Ec(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Ru={clone:ji,merge:Xt};var Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Au(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ac extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new T,il=new Ve,sl=new Ve;class Yt extends Ac{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ki*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,il,sl),t.subVectors(sl,il)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_s*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Pi=-90,Ii=1;class Iu extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Yt(Pi,Ii,e,t);i.layers=this.layers,this.add(i);const s=new Yt(Pi,Ii,e,t);s.layers=this.layers,this.add(s);const r=new Yt(Pi,Ii,e,t);r.layers=this.layers,this.add(r);const a=new Yt(Pi,Ii,e,t);a.layers=this.layers,this.add(a);const l=new Yt(Pi,Ii,e,t);l.layers=this.layers,this.add(l);const c=new Yt(Pi,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rc extends Lt{constructor(e,t,n,i,s,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Wi,super(e,t,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Du extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Rc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ke(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Jn});s.uniforms.tEquirect.value=t;const r=new ee(i,s),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=en),new Iu(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Lu extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jo,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new T;class va{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new va(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const rl=new T,ol=new nt,al=new nt,Nu=new T,ll=new Ye,Ks=new T,jr=new En,cl=new Ye,Zr=new Mr;class Qo extends ee{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ba,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ks),this.boundingBox.expandByPoint(Ks)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ks),this.boundingSphere.expandByPoint(Ks)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),e.ray.intersectsSphere(jr)!==!1&&(cl.copy(i).invert(),Zr.copy(e.ray).applyMatrix4(cl),!(this.boundingBox!==null&&Zr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ba?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ph?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;ol.fromBufferAttribute(i.attributes.skinIndex,e),al.fromBufferAttribute(i.attributes.skinWeight,e),rl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=al.getComponent(s);if(r!==0){const a=ol.getComponent(s);ll.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Nu.copy(rl).applyMatrix4(ll),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Cc extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Sr extends Lt{constructor(e=null,t=1,n=1,i,s,r,a,l,c=Dt,h=Dt,u,d){super(null,r,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hl=new Ye,Uu=new Ye;class xa{constructor(e=[],t=[]){this.uuid=gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const a=e[s]?e[s].matrixWorld:Uu;hl.multiplyMatrices(a,t[s]),hl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new xa(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Sr(t,e,e,jt,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Cc),this.bones.push(r),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const r=t[i];e.bones.push(r.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ea extends xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Di=new Ye,ul=new Ye,js=[],dl=new tn,Ou=new Ye,cs=new ee,hs=new En;class ta extends ee{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ou)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),dl.copy(e.boundingBox).applyMatrix4(Di),this.boundingBox.union(dl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),hs.copy(e.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),e.ray.intersectsSphere(hs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Di),ul.multiplyMatrices(n,Di),cs.matrixWorld=ul,cs.raycast(e,js);for(let r=0,a=js.length;r<a;r++){const l=js[r];l.instanceId=s,l.object=this,t.push(l)}js.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(i*this.count),i,this.count,ua,mn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const $r=new T,Bu=new T,ku=new Xe;class hi{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=$r.subVectors(n,t).cross(Bu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta($r),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ku.getNormalMatrix(e),i=this.coplanarPoint($r).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new En,Zs=new T;class ya{constructor(e=new hi,t=new hi,n=new hi,i=new hi,s=new hi,r=new hi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){const n=this.planes,i=e.elements,s=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],M=i[13],S=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,m-f,v-p).normalize(),n[1].setComponents(l+s,d+c,m+f,v+p).normalize(),n[2].setComponents(l+r,d+h,m+g,v+M).normalize(),n[3].setComponents(l-r,d-h,m-g,v-M).normalize(),n[4].setComponents(l-a,d-u,m-_,v-S).normalize(),t===kn)n[5].setComponents(l+a,d+u,m+_,v+S).normalize();else if(t===gr)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Zs.x=i.normal.x>0?e.max.x:e.min.x,Zs.y=i.normal.y>0?e.max.y:e.min.y,Zs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ma extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new J(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _r=new T,vr=new T,fl=new Ye,us=new Mr,$s=new En,Jr=new T,pl=new T;class wr extends Mt{constructor(e=new At,t=new Ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)_r.fromBufferAttribute(t,i-1),vr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_r.distanceTo(vr);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(i),$s.radius+=s,e.ray.intersectsSphere($s)===!1)return;fl.copy(i).invert(),us.copy(e.ray).applyMatrix4(fl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),M=h.getX(_+1),S=Js(this,e,us,l,p,M);S&&t.push(S)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Js(this,e,us,l,_,m);p&&t.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=f,m=g-1;_<m;_+=c){const p=Js(this,e,us,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=Js(this,e,us,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Js(o,e,t,n,i,s){const r=o.geometry.attributes.position;if(_r.fromBufferAttribute(r,i),vr.fromBufferAttribute(r,s),t.distanceSqToSegment(_r,vr,Jr,pl)>n)return;Jr.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(Jr);if(!(l<e.near||l>e.far))return{distance:l,point:pl.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}const ml=new T,gl=new T;class zu extends wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)ml.fromBufferAttribute(t,i),gl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ml.distanceTo(gl);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gu extends wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Pc extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new J(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _l=new Ye,na=new Mr,Qs=new En,er=new T;class Hu extends Mt{constructor(e=new At,t=new Pc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(i),Qs.radius+=s,e.ray.intersectsSphere(Qs)===!1)return;_l.copy(i).invert(),na.copy(e.ray).applyMatrix4(_l);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);er.fromBufferAttribute(u,m),vl(er,m,l,i,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,_=f;g<_;g++)er.fromBufferAttribute(u,g),vl(er,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function vl(o,e,t,n,i,s,r){const a=na.distanceSqToPoint(o);if(a<t){const l=new T;na.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Ce extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ic extends Lt{constructor(e,t,n,i,s,r,a,l,c){super(e,t,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dc extends Lt{constructor(e,t,n,i,s,r,a,l,c,h=ki){if(h!==ki&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ki&&(n=pi),n===void 0&&h===qi&&(n=Yi),super(null,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Dt,this.minFilter=l!==void 0?l:Dt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Tr extends At{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],r=[],a=[],l=[],c=new T,h=new Ve;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class st extends At{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function M(){const v=new T,P=new T;let A=0;const E=(t-e)/n;for(let C=0;C<=s;C++){const x=[],y=C/s,L=y*(t-e)+e;for(let k=0;k<=i;k++){const z=k/i,V=z*l+a,$=Math.sin(V),q=Math.cos(V);P.x=L*$,P.y=-y*n+m,P.z=L*q,u.push(P.x,P.y,P.z),v.set($,E,q).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-y),x.push(g++)}_.push(x)}for(let C=0;C<i;C++)for(let x=0;x<s;x++){const y=_[x][C],L=_[x+1][C],k=_[x+1][C+1],z=_[x][C+1];(e>0||x!==0)&&(h.push(y,L,z),A+=3),(t>0||x!==s-1)&&(h.push(L,k,z),A+=3)}c.addGroup(p,A,0),p+=A}function S(v){const P=g,A=new Ve,E=new T;let C=0;const x=v===!0?e:t,y=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=i;k++){const V=k/i*l+a,$=Math.cos(V),q=Math.sin(V);E.x=x*q,E.y=m*y,E.z=x*$,u.push(E.x,E.y,E.z),d.push(0,y,0),A.x=$*.5+.5,A.y=q*.5*y+.5,f.push(A.x,A.y),g++}for(let k=0;k<i;k++){const z=P+k,V=L+k;v===!0?h.push(V,V+1,z):h.push(V+1,V,z),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new st(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rt extends st{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Rt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qi extends At{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const S=new T,v=new T,P=new T;for(let A=0;A<t.length;A+=3)f(t[A+0],S),f(t[A+1],v),f(t[A+2],P),l(S,v,P,M)}function l(M,S,v,P){const A=P+1,E=[];for(let C=0;C<=A;C++){E[C]=[];const x=M.clone().lerp(v,C/A),y=S.clone().lerp(v,C/A),L=A-C;for(let k=0;k<=L;k++)k===0&&C===A?E[C][k]=x:E[C][k]=x.clone().lerp(y,k/L)}for(let C=0;C<A;C++)for(let x=0;x<2*(A-C)-1;x++){const y=Math.floor(x/2);x%2===0?(d(E[C][y+1]),d(E[C+1][y]),d(E[C][y])):(d(E[C][y+1]),d(E[C+1][y+1]),d(E[C+1][y]))}}function c(M){const S=new T;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(M),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function h(){const M=new T;for(let S=0;S<s.length;S+=3){M.x=s[S+0],M.y=s[S+1],M.z=s[S+2];const v=m(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;r.push(v,1-P)}g(),u()}function u(){for(let M=0;M<r.length;M+=6){const S=r[M+0],v=r[M+2],P=r[M+4],A=Math.max(S,v,P),E=Math.min(S,v,P);A>.9&&E<.1&&(S<.2&&(r[M+0]+=1),v<.2&&(r[M+2]+=1),P<.2&&(r[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,S){const v=M*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function g(){const M=new T,S=new T,v=new T,P=new T,A=new Ve,E=new Ve,C=new Ve;for(let x=0,y=0;x<s.length;x+=9,y+=6){M.set(s[x+0],s[x+1],s[x+2]),S.set(s[x+3],s[x+4],s[x+5]),v.set(s[x+6],s[x+7],s[x+8]),A.set(r[y+0],r[y+1]),E.set(r[y+2],r[y+3]),C.set(r[y+4],r[y+5]),P.copy(M).add(S).add(v).divideScalar(3);const L=m(P);_(A,y+0,M,L),_(E,y+2,S,L),_(C,y+4,v,L)}}function _(M,S,v,P){P<0&&M.x===1&&(r[S]=M.x-1),v.x===0&&v.z===0&&(r[S]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.vertices,e.indices,e.radius,e.details)}}class xr extends Qi{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xr(e.radius,e.detail)}}class Zt extends Qi{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zt(e.radius,e.detail)}}class Et extends Qi{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Et(e.radius,e.detail)}}class gi extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*d-r;for(let S=0;S<c;S++){const v=S*u-s;g.push(v,-M,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const S=M+c*p,v=M+c*(p+1),P=M+1+c*(p+1),A=M+1+c*p;f.push(S,v,A),f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.width,e.height,e.widthSegments,e.heightSegments)}}class xn extends At{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new T,g=new Ve;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const M=p+m,S=M,v=M+n+1,P=M+n+2,A=M+1;a.push(S,v,A),a.push(v,P,A)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class As extends At{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new T,d=new T,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],S=p/n;let v=0;p===0&&r===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){const A=P/t;u.x=-e*Math.cos(i+A*s)*Math.sin(r+S*a),u.y=e*Math.cos(r+S*a),u.z=e*Math.sin(i+A*s)*Math.sin(r+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+v,1-S),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const S=h[p][M+1],v=h[p][M],P=h[p+1][M],A=h[p+1][M+1];(p!==0||r>0)&&f.push(S,v,A),(p!==n-1||l<Math.PI)&&f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Sa extends Qi{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sa(e.radius,e.detail)}}class Ts extends At{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new T,u=new T,d=new T;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;r.push(_,m,M),r.push(m,p,M)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ts(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wa extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new J(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class An extends wa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ei extends vn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new J(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Vu extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wu extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function tr(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function Xu(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function Yu(o){function e(i,s){return o[i]-o[s]}const t=o.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function xl(o,e,t){const n=o.length,i=new o.constructor(n);for(let s=0,r=0;r!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)i[r++]=o[a+l]}return i}function Lc(o,e,t,n){let i=1,s=o[0];for(;s!==void 0&&s[n]===void 0;)s=o[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push.apply(t,r)),s=o[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=o[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=o[i++];while(s!==void 0)}class Rs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class qu extends Rs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ni,endingEnd:Ni}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,r=e+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ui:s=e,a=2*t-n;break;case pr:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ui:r=e,l=2*n-t;break;case pr:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let P=0;P!==a;++P)s[P]=p*r[h+P]+M*r[c+P]+S*r[l+P]+v*r[u+P];return s}}class Fc extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=r[c+d]*u+r[l+d]*h;return s}}class Ku extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Rn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tr(t,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tr(e.times,Array),values:tr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case Cr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return Cr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0&&Xu(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Cr,s=e.length-1;let r=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Ss;class es extends Rn{constructor(e,t,n){super(e,t,n)}}es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ms;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;class Nc extends Rn{}Nc.prototype.ValueTypeName="color";class Zi extends Rn{}Zi.prototype.ValueTypeName="number";class ju extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)_n.slerpFlat(s,0,r,c-a,r,c,l);return s}}class $i extends Rn{InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}}$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;class ts extends Rn{constructor(e,t,n){super(e,t,n)}}ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ms;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;class Ji extends Rn{}Ji.prototype.ValueTypeName="vector";class ia{constructor(e="",t=-1,n=[],i=ma){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=gn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push($u(n[r]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=n.length;s!==r;++s)t.push(Rn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,r=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Yu(l);l=xl(l,1,h),c=xl(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new Zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];Lc(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],s=e.name||"default",r=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){const S=d[g];m.push(S.time),p.push(S.morphTarget===_?1:0)}i.push(new Zi(".morphTargetInfluence["+_+"]",m,p))}l=f.length*r}else{const f=".bones["+t[u].name+"]";n(Ji,f+".position",d,"pos",i),n($i,f+".quaternion",d,"rot",i),n(Ji,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Zu(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return Nc;case"quaternion":return $i;case"bool":case"boolean":return es;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function $u(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Zu(o.type);if(o.times===void 0){const t=[],n=[];Lc(o.keys,t,n,"value"),o.times=t,o.values=n}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const $n={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Ju{constructor(e,t,n){const i=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Qu=new Ju;class ns{constructor(e){this.manager=e!==void 0?e:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ns.DEFAULT_MATERIAL_NAME="__DEFAULT";const Nn={};class ed extends Error{constructor(e,t){super(e),this.response=t}}class Uc extends ns{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=$n.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Nn[e]!==void 0){Nn[e].push({onLoad:t,onProgress:n,onError:i});return}Nn[e]=[],Nn[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Nn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){M();function M(){u.read().then(({done:S,value:v})=>{if(S)p.close();else{_+=v.byteLength;const P=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,E=h.length;A<E;A++){const C=h[A];C.onProgress&&C.onProgress(P)}p.enqueue(v),M()}},S=>{p.error(S)})}}});return new Response(m)}else throw new ed(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{$n.add(e,c);const h=Nn[e];delete Nn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Nn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Nn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class td extends ns{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=$n.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const a=ws("img");function l(){h(),$n.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Oc extends ns{constructor(e){super(e)}load(e,t,n,i){const s=new Lt,r=new td(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class br extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new J(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class nd extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Qr=new Ye,yl=new T,Ml=new T;class Ta{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ya,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;yl.setFromMatrixPosition(e.matrixWorld),t.position.copy(yl),Ml.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ml),t.updateMatrixWorld(),Qr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class id extends Ta{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ki*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class sd extends br{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new id}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Sl=new Ye,ds=new T,eo=new T;class rd extends Ta{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ds.setFromMatrixPosition(e.matrixWorld),n.position.copy(ds),eo.copy(n.position),eo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(eo),n.updateMatrixWorld(),i.makeTranslation(-ds.x,-ds.y,-ds.z),Sl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl)}}class od extends br{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ba extends Ac{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ad extends Ta{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bc extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new ad}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class xs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class ld extends ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=$n.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return $n.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),$n.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});$n.add(e,l),s.manager.itemStart(e)}}class cd extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class hd{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=t}else{r+=t;const a=t/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){_n.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const r=this._workIndex*s;_n.multiplyQuaternionsFlat(e,r,e,t,e,n),_n.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){const r=1-i;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){const a=t+r;e[a]=e[a]+e[n+r]*i}}}const Ea="\\[\\]\\.:\\/",ud=new RegExp("["+Ea+"]","g"),Aa="[^"+Ea+"]",dd="[^"+Ea.replace("\\.","")+"]",fd=/((?:WC+[\/:])*)/.source.replace("WC",Aa),pd=/(WCOD+)?/.source.replace("WCOD",dd),md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Aa),gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Aa),_d=new RegExp("^"+fd+pd+md+gd+"$"),vd=["material","materials","bones","map"];class xd{constructor(e,t,n){const i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class dt{constructor(e,t,n){this.path=t,this.parsedPath=n||dt.parseTrackName(t),this.node=dt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new dt.Composite(e,t,n):new dt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ud,"")}static parseTrackName(e){const t=_d.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);vd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const a=s[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=dt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}dt.Composite=xd;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class yd{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,r=s.length,a=new Array(r),l={endingStart:Ni,endingEnd:Ni};for(let c=0;c!==r;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ih,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,r=s/i,a=i/s;e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Lh:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulateAdditive(a);break;case ma:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const r=n===Dh;if(e===0)return s===-1?i:r&&(s&1)===1?t-i:i;if(n===gc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Ui,i.endingEnd=Ui):(e?i.endingStart=this.zeroSlopeAtStart?Ui:Ni:i.endingStart=pr,t?i.endingEnd=this.zeroSlopeAtEnd?Ui:Ni:i.endingEnd=pr)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,l=r.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}}const Md=new Float32Array(1);class Sd extends _i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,r=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,r[u]=g;else{if(g=r[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;g=new hd(dt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),r[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{const a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,r=this._actionsByClip,a=r[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete r[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let r=i[t];r===void 0&&(r={},i[t]=r),r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete r[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Fc(new Float32Array(2),new Float32Array(2),1,Md),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let r=typeof e=="string"?ia.findByName(i,e):e;const a=r!==null?r.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=ma),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new yd(this,r,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?ia.findByName(n,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const r=s.knownActions;for(let a=0,l=r.length;a!==l;++a){const c=r[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const r in s){const a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function wl(o,e,t,n){const i=wd(n);switch(t){case hc:return o*e;case dc:return o*e;case fc:return o*e*2;case ua:return o*e/i.components*i.byteLength;case da:return o*e/i.components*i.byteLength;case pc:return o*e*2/i.components*i.byteLength;case fa:return o*e*2/i.components*i.byteLength;case uc:return o*e*3/i.components*i.byteLength;case jt:return o*e*4/i.components*i.byteLength;case pa:return o*e*4/i.components*i.byteLength;case ar:case lr:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case cr:case hr:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Ro:return Math.max(o,16)*Math.max(e,8)/4;case bo:case Ao:return Math.max(o,8)*Math.max(e,8)/2;case Co:case Po:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Io:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case zo:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case ur:case Yo:case qo:return Math.ceil(o/4)*Math.ceil(e/4)*16;case mc:case Ko:return Math.ceil(o/4)*Math.ceil(e/4)*8;case jo:case Zo:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wd(o){switch(o){case Gn:case ac:return{byteLength:1,components:1};case ys:case lc:case Es:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case pi:case la:case mn:return{byteLength:4,components:1};case cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=aa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kc(){let o=null,e=!1,t=null,n=null;function i(s,r){t(s,r),n=o.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=o.requestAnimationFrame(i),e=!0)},stop:function(){o.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){o=s}}}function Td(o){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];o.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(o.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kd=`#define PI 3.141592653589793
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zd=`vec3 transformedNormal = objectNormal;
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
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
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
#endif`,Tf=`struct PhysicalMaterial {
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
}`,bf=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nf=`#if defined( USE_POINTS_UV )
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
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kf=`#ifdef USE_NORMALMAP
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
#endif`,jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$f=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define NORMAL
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
}`,Yp=`#define NORMAL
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
}`,qp=`#define PHONG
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
}`,Kp=`#define PHONG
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
}`,jp=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,$p=`#define TOON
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
}`,Jp=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:bd,alphahash_pars_fragment:Ed,alphamap_fragment:Ad,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Pd,aomap_fragment:Id,aomap_pars_fragment:Dd,batching_pars_vertex:Ld,batching_vertex:Fd,begin_vertex:Nd,beginnormal_vertex:Ud,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:kd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Vd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:Yd,color_vertex:qd,common:Kd,cube_uv_reflection_fragment:jd,defaultnormal_vertex:Zd,displacementmap_pars_vertex:$d,displacementmap_vertex:Jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:ef,colorspace_fragment:tf,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:of,envmap_pars_vertex:af,envmap_physical_pars_fragment:vf,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:df,gradientmap_pars_fragment:ff,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:_f,lights_toon_fragment:xf,lights_toon_pars_fragment:yf,lights_phong_fragment:Mf,lights_phong_pars_fragment:Sf,lights_physical_fragment:wf,lights_physical_pars_fragment:Tf,lights_fragment_begin:bf,lights_fragment_maps:Ef,lights_fragment_end:Af,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:If,map_fragment:Df,map_pars_fragment:Lf,map_particle_fragment:Ff,map_particle_pars_fragment:Nf,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Of,morphinstance_vertex:Bf,morphcolor_vertex:kf,morphnormal_vertex:zf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Hf,normal_fragment_begin:Vf,normal_fragment_maps:Wf,normal_pars_fragment:Xf,normal_pars_vertex:Yf,normal_vertex:qf,normalmap_pars_fragment:Kf,clearcoat_normal_fragment_begin:jf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:$f,iridescence_pars_fragment:Jf,opaque_fragment:Qf,packing:ep,premultiplied_alpha_fragment:tp,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:rp,roughnessmap_pars_fragment:op,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:hp,skinbase_vertex:up,skinning_pars_vertex:dp,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:_p,tonemapping_pars_fragment:vp,transmission_fragment:xp,transmission_pars_fragment:yp,uv_pars_fragment:Mp,uv_pars_vertex:Sp,uv_vertex:wp,worldpos_vertex:Tp,background_vert:bp,background_frag:Ep,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:Pp,depth_vert:Ip,depth_frag:Dp,distanceRGBA_vert:Lp,distanceRGBA_frag:Fp,equirect_vert:Np,equirect_frag:Up,linedashed_vert:Op,linedashed_frag:Bp,meshbasic_vert:kp,meshbasic_frag:zp,meshlambert_vert:Gp,meshlambert_frag:Hp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:Xp,meshnormal_frag:Yp,meshphong_vert:qp,meshphong_frag:Kp,meshphysical_vert:jp,meshphysical_frag:Zp,meshtoon_vert:$p,meshtoon_frag:Jp,points_vert:Qp,points_frag:em,shadow_vert:tm,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},pe={common:{diffuse:{value:new J(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new J(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new J(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Sn={basic:{uniforms:Xt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Xt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new J(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Xt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Xt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Xt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new J(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Xt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Xt([pe.points,pe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Xt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Xt([pe.common,pe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Xt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Xt([pe.sprite,pe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Xt([pe.common,pe.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Xt([pe.lights,pe.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Sn.physical={uniforms:Xt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const nr={r:0,b:0,g:0},oi=new bn,rm=new Ye;function om(o,e,t,n,i,s,r){const a=new J(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function _(S){let v=!1;const P=g(S);P===null?p(a,l):P&&P.isColor&&(p(P,1),v=!0);const A=o.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(S,v){const P=g(v);P&&(P.isCubeTexture||P.mapping===yr)?(h===void 0&&(h=new ee(new Ke(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ji(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),oi.copy(v.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(oi)),h.material.toneMapped=it.getTransfer(P.colorSpace)!==_t,(u!==P||d!==P.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=o.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new ee(new gi(2,2),new an({name:"BackgroundMaterial",uniforms:ji(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(P.colorSpace)!==_t,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,f=o.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(nr,Ec(o)),n.buffers.color.setClear(nr.r,nr.g,nr.b,v,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m,dispose:M}}function am(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(y,L,k,z,V){let $=!1;const q=u(z,k,L);s!==q&&(s=q,c(s.object)),$=f(y,z,k,V),$&&g(y,z,k,V),V!==null&&e.update(V,o.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,v(y,L,k,z),V!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return o.createVertexArray()}function c(y){return o.bindVertexArray(y)}function h(y){return o.deleteVertexArray(y)}function u(y,L,k){const z=k.wireframe===!0;let V=n[y.id];V===void 0&&(V={},n[y.id]=V);let $=V[L.id];$===void 0&&($={},V[L.id]=$);let q=$[z];return q===void 0&&(q=d(l()),$[z]=q),q}function d(y){const L=[],k=[],z=[];for(let V=0;V<t;V++)L[V]=0,k[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,L,k,z){const V=s.attributes,$=L.attributes;let q=0;const ne=k.getAttributes();for(const X in ne)if(ne[X].location>=0){const de=V[X];let ye=$[X];if(ye===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ye=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ye=y.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;q++}return s.attributesNum!==q||s.index!==z}function g(y,L,k,z){const V={},$=L.attributes;let q=0;const ne=k.getAttributes();for(const X in ne)if(ne[X].location>=0){let de=$[X];de===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(de=y.instanceColor));const ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),V[X]=ye,q++}s.attributes=V,s.attributesNum=q,s.index=z}function _(){const y=s.newAttributes;for(let L=0,k=y.length;L<k;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const k=s.newAttributes,z=s.enabledAttributes,V=s.attributeDivisors;k[y]=1,z[y]===0&&(o.enableVertexAttribArray(y),z[y]=1),V[y]!==L&&(o.vertexAttribDivisor(y,L),V[y]=L)}function M(){const y=s.newAttributes,L=s.enabledAttributes;for(let k=0,z=L.length;k<z;k++)L[k]!==y[k]&&(o.disableVertexAttribArray(k),L[k]=0)}function S(y,L,k,z,V,$,q){q===!0?o.vertexAttribIPointer(y,L,k,V,$):o.vertexAttribPointer(y,L,k,z,V,$)}function v(y,L,k,z){_();const V=z.attributes,$=k.getAttributes(),q=L.defaultAttributeValues;for(const ne in $){const X=$[ne];if(X.location>=0){let ae=V[ne];if(ae===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),ae!==void 0){const de=ae.normalized,ye=ae.itemSize,Ue=e.get(ae);if(Ue===void 0)continue;const rt=Ue.buffer,Z=Ue.type,ce=Ue.bytesPerElement,Te=Z===o.INT||Z===o.UNSIGNED_INT||ae.gpuType===la;if(ae.isInterleavedBufferAttribute){const j=ae.data,ie=j.stride,Fe=ae.offset;if(j.isInstancedInterleavedBuffer){for(let We=0;We<X.locationSize;We++)p(X.location+We,j.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let We=0;We<X.locationSize;We++)m(X.location+We);o.bindBuffer(o.ARRAY_BUFFER,rt);for(let We=0;We<X.locationSize;We++)S(X.location+We,ye/X.locationSize,Z,de,ie*ce,(Fe+ye/X.locationSize*We)*ce,Te)}else{if(ae.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)p(X.location+j,ae.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let j=0;j<X.locationSize;j++)m(X.location+j);o.bindBuffer(o.ARRAY_BUFFER,rt);for(let j=0;j<X.locationSize;j++)S(X.location+j,ye/X.locationSize,Z,de,ye*ce,ye/X.locationSize*j*ce,Te)}}else if(q!==void 0){const de=q[ne];if(de!==void 0)switch(de.length){case 2:o.vertexAttrib2fv(X.location,de);break;case 3:o.vertexAttrib3fv(X.location,de);break;case 4:o.vertexAttrib4fv(X.location,de);break;default:o.vertexAttrib1fv(X.location,de)}}}}M()}function P(){C();for(const y in n){const L=n[y];for(const k in L){const z=L[k];for(const V in z)h(z[V].object),delete z[V];delete L[k]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const k in L){const z=L[k];for(const V in z)h(z[V].object),delete z[V];delete L[k]}delete n[y.id]}function E(y){for(const L in n){const k=n[L];if(k[y.id]===void 0)continue;const z=k[y.id];for(const V in z)h(z[V].object),delete z[V];delete k[y.id]}}function C(){x(),r=!0,s!==i&&(s=i,c(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:x,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function lm(o,e,t){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function cm(o,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==jt&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Gn&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==mn&&!C)}function l(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),S=o.getParameter(o.MAX_VARYING_VECTORS),v=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:P,maxSamples:A}}function hm(o){const e=this;let t=null,n=0,i=!1,s=!1;const r=new hi,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=o.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:n,S=M*4;let v=p.clippingState||null;l.value=v,v=h(g,d,S,f);for(let P=0;P!==S;++P)v[P]=t[P];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=f;S!==_;++S,v+=4)r.copy(u[S]).applyMatrix4(M,a),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function um(o){let e=new WeakMap;function t(r,a){return a===wo?r.mapping=Wi:a===To&&(r.mapping=Xi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===wo||a===To)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Du(l.height);return c.fromEquirectangularTexture(o,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Oi=4,Tl=[.125,.215,.35,.446,.526,.582],fi=20,to=new ba,bl=new J;let no=null,io=0,so=0,ro=!1;const ui=(1+Math.sqrt(5))/2,Li=1/ui,El=[new T(-ui,Li,0),new T(ui,Li,0),new T(-Li,0,ui),new T(Li,0,ui),new T(0,ui,-Li),new T(0,ui,Li),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Al{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(no,io,so),this._renderer.xr.enabled=ro,e.scissorTest=!1,ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Es,format:jt,colorSpace:qt,depthBuffer:!1},i=Rl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dm(s)),this._blurMaterial=fm(s,e,t)}return i}_compileMaterial(e){const t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,to)}_sceneToCubeUV(e,t,n,i){const a=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bl),h.toneMapping=Qn,h.autoClear=!1;const f=new Pe({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new ee(new Ke,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(bl),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;ir(i,M*S,p>2?S:0,S,S),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Wi||e.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cl());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new ee(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ir(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,to)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=El[(i-s-1)%El.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ee(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*fi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):fi;m>fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);const p=[];let M=0;for(let E=0;E<fi;++E){const C=E/_,x=Math.exp(-C*C/2);p.push(x),E===0?M+=x:E<m&&(M+=2*x)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const v=this._sizeLods[i],P=3*v*(i>S-Oi?i-S+Oi:0),A=4*(this._cubeSize-v);ir(t,P,A,3*v,2*v),l.setRenderTarget(t),l.render(u,to)}}function dm(o){const e=[],t=[],n=[];let i=o;const s=o-Oi+1+Tl.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);t.push(a);let l=1/a;r>o-Oi?l=Tl[r-o+Oi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),S=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,C=A>2?0:-1,x=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];M.set(x,_*g*A),S.set(d,m*g*A);const y=[A,A,A,A,A,A];v.set(y,p*g*A)}const P=new At;P.setAttribute("position",new xt(M,_)),P.setAttribute("uv",new xt(S,m)),P.setAttribute("faceIndex",new xt(v,p)),e.push(P),i>Oi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rl(o,e,t){const n=new mi(o,e,t);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(o,e,t,n,i){o.viewport.set(e,t,n,i),o.scissor.set(e,t,n,i)}function fm(o,e,t){const n=new Float32Array(fi),i=new T(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Cl(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Pl(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ra(){return`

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
	`}function pm(o){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===wo||l===To,h=l===Wi||l===Xi;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Al(o)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Al(o)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function mm(o){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Fi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function gm(o,e,t,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let S=0,v=M.length;S<v;S+=3){const P=M[S+0],A=M[S+1],E=M[S+2];d.push(P,A,A,E,E,P)}}else if(g!==void 0){const M=g.array;_=g.version;for(let S=0,v=M.length/3-1;S<v;S+=3){const P=S+0,A=S+1,E=S+2;d.push(P,A,A,E,E,P)}}else return;const m=new(xc(d)?bc:Tc)(d,1);m.version=_;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _m(o,e,t){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*r),t.update(f,n,1)}function c(d,f,g){g!==0&&(o.drawElementsInstanced(n,f,s,d*r,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vm(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(t.calls++,r){case o.TRIANGLES:t.triangles+=a*(s/3);break;case o.LINES:t.lines+=a*(s/2);break;case o.LINE_STRIP:t.lines+=a*(s-1);break;case o.LINE_LOOP:t.lines+=a*s;break;case o.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function xm(o,e,t){const n=new WeakMap,i=new nt;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let P=a.attributes.position.count*v,A=1;P>e.maxTextureSize&&(A=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const E=new Float32Array(P*A*4*u),C=new Mc(E,P,A,u);C.type=mn,C.needsUpdate=!0;const x=v*4;for(let L=0;L<u;L++){const k=p[L],z=M[L],V=S[L],$=P*A*4*L;for(let q=0;q<k.count;q++){const ne=q*x;g===!0&&(i.fromBufferAttribute(k,q),E[$+ne+0]=i.x,E[$+ne+1]=i.y,E[$+ne+2]=i.z,E[$+ne+3]=0),_===!0&&(i.fromBufferAttribute(z,q),E[$+ne+4]=i.x,E[$+ne+5]=i.y,E[$+ne+6]=i.z,E[$+ne+7]=0),m===!0&&(i.fromBufferAttribute(V,q),E[$+ne+8]=i.x,E[$+ne+9]=i.y,E[$+ne+10]=i.z,E[$+ne+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Ve(P,A)},n.set(a,d),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",_),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function ym(o,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const zc=new Lt,Il=new Dc(1,1),Gc=new Mc,Hc=new gu,Vc=new Rc,Dl=[],Ll=[],Fl=new Float32Array(16),Nl=new Float32Array(9),Ul=new Float32Array(4);function is(o,e,t){const n=o[0];if(n<=0||n>0)return o;const i=e*t;let s=Dl[i];if(s===void 0&&(s=new Float32Array(i),Dl[i]=s),e!==0){n.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,o[r].toArray(s,a)}return s}function Ft(o,e){if(o.length!==e.length)return!1;for(let t=0,n=o.length;t<n;t++)if(o[t]!==e[t])return!1;return!0}function Nt(o,e){for(let t=0,n=e.length;t<n;t++)o[t]=e[t]}function Er(o,e){let t=Ll[e];t===void 0&&(t=new Int32Array(e),Ll[e]=t);for(let n=0;n!==e;++n)t[n]=o.allocateTextureUnit();return t}function Mm(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function Sm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;o.uniform2fv(this.addr,e),Nt(t,e)}}function wm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;o.uniform3fv(this.addr,e),Nt(t,e)}}function Tm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;o.uniform4fv(this.addr,e),Nt(t,e)}}function bm(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Ul.set(n),o.uniformMatrix2fv(this.addr,!1,Ul),Nt(t,n)}}function Em(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Nl.set(n),o.uniformMatrix3fv(this.addr,!1,Nl),Nt(t,n)}}function Am(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Fl.set(n),o.uniformMatrix4fv(this.addr,!1,Fl),Nt(t,n)}}function Rm(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function Cm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;o.uniform2iv(this.addr,e),Nt(t,e)}}function Pm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;o.uniform3iv(this.addr,e),Nt(t,e)}}function Im(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;o.uniform4iv(this.addr,e),Nt(t,e)}}function Dm(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function Lm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;o.uniform2uiv(this.addr,e),Nt(t,e)}}function Fm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;o.uniform3uiv(this.addr,e),Nt(t,e)}}function Nm(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;o.uniform4uiv(this.addr,e),Nt(t,e)}}function Um(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Il.compareFunction=vc,s=Il):s=zc,t.setTexture2D(e||s,i)}function Om(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hc,i)}function Bm(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Vc,i)}function km(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Gc,i)}function zm(o){switch(o){case 5126:return Mm;case 35664:return Sm;case 35665:return wm;case 35666:return Tm;case 35674:return bm;case 35675:return Em;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Dm;case 36294:return Lm;case 36295:return Fm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return km}}function Gm(o,e){o.uniform1fv(this.addr,e)}function Hm(o,e){const t=is(e,this.size,2);o.uniform2fv(this.addr,t)}function Vm(o,e){const t=is(e,this.size,3);o.uniform3fv(this.addr,t)}function Wm(o,e){const t=is(e,this.size,4);o.uniform4fv(this.addr,t)}function Xm(o,e){const t=is(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function Ym(o,e){const t=is(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function qm(o,e){const t=is(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function Km(o,e){o.uniform1iv(this.addr,e)}function jm(o,e){o.uniform2iv(this.addr,e)}function Zm(o,e){o.uniform3iv(this.addr,e)}function $m(o,e){o.uniform4iv(this.addr,e)}function Jm(o,e){o.uniform1uiv(this.addr,e)}function Qm(o,e){o.uniform2uiv(this.addr,e)}function eg(o,e){o.uniform3uiv(this.addr,e)}function tg(o,e){o.uniform4uiv(this.addr,e)}function ng(o,e,t){const n=this.cache,i=e.length,s=Er(t,i);Ft(n,s)||(o.uniform1iv(this.addr,s),Nt(n,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||zc,s[r])}function ig(o,e,t){const n=this.cache,i=e.length,s=Er(t,i);Ft(n,s)||(o.uniform1iv(this.addr,s),Nt(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Hc,s[r])}function sg(o,e,t){const n=this.cache,i=e.length,s=Er(t,i);Ft(n,s)||(o.uniform1iv(this.addr,s),Nt(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Vc,s[r])}function rg(o,e,t){const n=this.cache,i=e.length,s=Er(t,i);Ft(n,s)||(o.uniform1iv(this.addr,s),Nt(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Gc,s[r])}function og(o){switch(o){case 5126:return Gm;case 35664:return Hm;case 35665:return Vm;case 35666:return Wm;case 35674:return Xm;case 35675:return Ym;case 35676:return qm;case 5124:case 35670:return Km;case 35667:case 35671:return jm;case 35668:case 35672:return Zm;case 35669:case 35673:return $m;case 5125:return Jm;case 36294:return Qm;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}class ag{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zm(t.type)}}class lg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=og(t.type)}}class cg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const oo=/(\w+)(\])?(\[|\.)?/g;function Ol(o,e){o.seq.push(e),o.map[e.id]=e}function hg(o,e,t){const n=o.name,i=n.length;for(oo.lastIndex=0;;){const s=oo.exec(n),r=oo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Ol(t,c===void 0?new ag(a,o,e):new lg(a,o,e));break}else{let u=t.map[a];u===void 0&&(u=new cg(a),Ol(t,u)),t=u}}}class dr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);hg(s,r,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Bl(o,e,t){const n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n}const ug=37297;let dg=0;function fg(o,e){const t=o.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const kl=new Xe;function pg(o){it._getMatrix(kl,it.workingColorSpace,o);const e=`mat3( ${kl.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(o)){case mr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function zl(o,e,t){const n=o.getShaderParameter(e,o.COMPILE_STATUS),i=o.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+fg(o.getShaderSource(e),r)}else return i}function mg(o,e){const t=pg(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gg(o,e){let t;switch(e){case Th:t="Linear";break;case bh:t="Reinhard";break;case Eh:t="Cineon";break;case sc:t="ACESFilmic";break;case Rh:t="AgX";break;case Ch:t="Neutral";break;case Ah:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sr=new T;function _g(){it.getLuminanceCoefficients(sr);const o=sr.x.toFixed(4),e=sr.y.toFixed(4),t=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function xg(o){const e=[];for(const t in o){const n=o[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yg(o,e){const t={},n=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(e,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:o.getAttribLocation(e,r),locationSize:a}}return t}function gs(o){return o!==""}function Gl(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hl(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(o){return o.replace(Mg,wg)}const Sg=new Map;function wg(o,e){let t=qe[e];if(t===void 0){const n=Sg.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sa(t)}const Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(o){return o.replace(Tg,bg)}function bg(o,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Wl(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Eg(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===tc?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function Ag(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Wi:case Xi:e="ENVMAP_TYPE_CUBE";break;case yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rg(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Xi:e="ENVMAP_MODE_REFRACTION";break}return e}function Cg(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case ic:e="ENVMAP_BLENDING_MULTIPLY";break;case Sh:e="ENVMAP_BLENDING_MIX";break;case wh:e="ENVMAP_BLENDING_ADD";break}return e}function Pg(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ig(o,e,t,n){const i=o.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=Eg(t),c=Ag(t),h=Rg(t),u=Cg(t),d=Pg(t),f=vg(t),g=xg(s),_=i.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gs).join(`
`),p.length>0&&(p+=`
`)):(m=[Wl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),p=[Wl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Qn?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,mg("linearToOutputTexel",t.outputColorSpace),_g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),r=sa(r),r=Gl(r,t),r=Hl(r,t),a=sa(a),a=Gl(a,t),a=Hl(a,t),r=Vl(r),a=Vl(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===za?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+m+r,v=M+p+a,P=Bl(i,i.VERTEX_SHADER,S),A=Bl(i,i.FRAGMENT_SHADER,v);i.attachShader(_,P),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(L){if(o.debug.checkShaderErrors){const k=i.getProgramInfoLog(_).trim(),z=i.getShaderInfoLog(P).trim(),V=i.getShaderInfoLog(A).trim();let $=!0,q=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if($=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,_,P,A);else{const ne=zl(i,P,"vertex"),X=zl(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+ne+`
`+X)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||V==="")&&(q=!1);q&&(L.diagnostics={runnable:$,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(P),i.deleteShader(A),C=new dr(i,_),x=yg(i,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,ug)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let Dg=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Fg(e),t.set(e,n)),n}}class Fg{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}}function Ng(o,e,t,n,i,s,r){const a=new Sc,l=new Lg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,L,k,z){const V=k.fog,$=z.geometry,q=x.isMeshStandardMaterial?k.environment:null,ne=(x.isMeshStandardMaterial?t:e).get(x.envMap||q),X=ne&&ne.mapping===yr?ne.image.height:null,ae=g[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const de=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ye=de!==void 0?de.length:0;let Ue=0;$.morphAttributes.position!==void 0&&(Ue=1),$.morphAttributes.normal!==void 0&&(Ue=2),$.morphAttributes.color!==void 0&&(Ue=3);let rt,Z,ce,Te;if(ae){const Ge=Sn[ae];rt=Ge.vertexShader,Z=Ge.fragmentShader}else rt=x.vertexShader,Z=x.fragmentShader,l.update(x),ce=l.getVertexShaderID(x),Te=l.getFragmentShaderID(x);const j=o.getRenderTarget(),ie=o.state.buffers.depth.getReversed(),Fe=z.isInstancedMesh===!0,We=z.isBatchedMesh===!0,vt=!!x.map,tt=!!x.matcap,St=!!ne,I=!!x.aoMap,Ne=!!x.lightMap,$e=!!x.bumpMap,je=!!x.normalMap,Ae=!!x.displacementMap,pt=!!x.emissiveMap,Re=!!x.metalnessMap,D=!!x.roughnessMap,w=x.anisotropy>0,F=x.clearcoat>0,G=x.dispersion>0,K=x.iridescence>0,Q=x.sheen>0,me=x.transmission>0,le=w&&!!x.anisotropyMap,ue=F&&!!x.clearcoatMap,ze=F&&!!x.clearcoatNormalMap,re=F&&!!x.clearcoatRoughnessMap,he=K&&!!x.iridescenceMap,Ee=K&&!!x.iridescenceThicknessMap,De=Q&&!!x.sheenColorMap,Me=Q&&!!x.sheenRoughnessMap,Je=!!x.specularMap,He=!!x.specularColorMap,gt=!!x.specularIntensityMap,N=me&&!!x.transmissionMap,ge=me&&!!x.thicknessMap,Y=!!x.gradientMap,te=!!x.alphaMap,ve=x.alphaTest>0,_e=!!x.alphaHash,Be=!!x.extensions;let fe=Qn;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(fe=o.toneMapping);const ot={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:rt,fragmentShader:Z,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:We,batchingColor:We&&z._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&z.instanceColor!==null,instancingMorph:Fe&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?o.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:qt,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:tt,envMap:St,envMapMode:St&&ne.mapping,envMapCubeUVHeight:X,aoMap:I,lightMap:Ne,bumpMap:$e,normalMap:je,displacementMap:d&&Ae,emissiveMap:pt,normalMapObjectSpace:je&&x.normalMapType===Oh,normalMapTangentSpace:je&&x.normalMapType===ga,metalnessMap:Re,roughnessMap:D,anisotropy:w,anisotropyMap:le,clearcoat:F,clearcoatMap:ue,clearcoatNormalMap:ze,clearcoatRoughnessMap:re,dispersion:G,iridescence:K,iridescenceMap:he,iridescenceThicknessMap:Ee,sheen:Q,sheenColorMap:De,sheenRoughnessMap:Me,specularMap:Je,specularColorMap:He,specularIntensityMap:gt,transmission:me,transmissionMap:N,thicknessMap:ge,gradientMap:Y,opaque:x.transparent===!1&&x.blending===Bi&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:ve,alphaHash:_e,combine:x.combine,mapUv:vt&&_(x.map.channel),aoMapUv:I&&_(x.aoMap.channel),lightMapUv:Ne&&_(x.lightMap.channel),bumpMapUv:$e&&_(x.bumpMap.channel),normalMapUv:je&&_(x.normalMap.channel),displacementMapUv:Ae&&_(x.displacementMap.channel),emissiveMapUv:pt&&_(x.emissiveMap.channel),metalnessMapUv:Re&&_(x.metalnessMap.channel),roughnessMapUv:D&&_(x.roughnessMap.channel),anisotropyMapUv:le&&_(x.anisotropyMap.channel),clearcoatMapUv:ue&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ze&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(x.sheenRoughnessMap.channel),specularMapUv:Je&&_(x.specularMap.channel),specularColorMapUv:He&&_(x.specularColorMap.channel),specularIntensityMapUv:gt&&_(x.specularIntensityMap.channel),transmissionMapUv:N&&_(x.transmissionMap.channel),thicknessMapUv:ge&&_(x.thicknessMap.channel),alphaMapUv:te&&_(x.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(je||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(vt||te),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ie,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ue,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:o.shadowMap.enabled&&L.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:pt&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yt,flipSided:x.side===Gt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Be&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&x.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function p(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)y.push(L),y.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(M(y,x),S(y,x),y.push(o.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function M(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function S(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){const y=g[x.type];let L;if(y){const k=Sn[y];L=Ru.clone(k.uniforms)}else L=x.uniforms;return L}function P(x,y){let L;for(let k=0,z=h.length;k<z;k++){const V=h[k];if(V.cacheKey===y){L=V,++L.usedTimes;break}}return L===void 0&&(L=new Ig(o,y,x,s),h.push(L)),L}function A(x){if(--x.usedTimes===0){const y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function E(x){l.remove(x)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:C}}function Ug(){let o=new WeakMap;function e(r){return o.has(r)}function t(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Og(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Xl(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Yl(){const o=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(u,d,f,g,_,m){let p=o[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},o[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){const p=r(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,_,m){const p=r(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Og),n.length>1&&n.sort(d||Xl),i.length>1&&i.sort(d||Xl)}function h(){for(let u=e,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Bg(){let o=new WeakMap;function e(n,i){const s=o.get(n);let r;return s===void 0?(r=new Yl,o.set(n,[r])):i>=s.length?(r=new Yl,s.push(r)):r=s[i],r}function t(){o=new WeakMap}return{get:e,dispose:t}}function kg(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new J};break;case"SpotLight":t={position:new T,direction:new T,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new J,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new J,groundColor:new J};break;case"RectAreaLight":t={color:new J,position:new T,halfWidth:new T,halfHeight:new T};break}return o[e.id]=t,t}}}function zg(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let Gg=0;function Hg(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Vg(o){const e=new kg,t=zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const i=new T,s=new Ye,r=new Ye;function a(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,S=0,v=0,P=0,A=0,E=0;c.sort(Hg);for(let x=0,y=c.length;x<y;x++){const L=c[x],k=L.color,z=L.intensity,V=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*z,u+=k.g*z,d+=k.b*z;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],z);E++}else if(L.isDirectionalLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ne=L.shadow,X=t.get(L);X.shadowIntensity=ne.intensity,X.shadowBias=ne.bias,X.shadowNormalBias=ne.normalBias,X.shadowRadius=ne.radius,X.shadowMapSize=ne.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=L.shadow.matrix,M++}n.directional[f]=q,f++}else if(L.isSpotLight){const q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(k).multiplyScalar(z),q.distance=V,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[_]=q;const ne=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,ne.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[_]=ne.matrix,L.castShadow){const X=t.get(L);X.shadowIntensity=ne.intensity,X.shadowBias=ne.bias,X.shadowNormalBias=ne.normalBias,X.shadowRadius=ne.radius,X.shadowMapSize=ne.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=$,v++}_++}else if(L.isRectAreaLight){const q=e.get(L);q.color.copy(k).multiplyScalar(z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const ne=L.shadow,X=t.get(L);X.shadowIntensity=ne.intensity,X.shadowBias=ne.bias,X.shadowNormalBias=ne.normalBias,X.shadowRadius=ne.radius,X.shadowMapSize=ne.mapSize,X.shadowCameraNear=ne.camera.near,X.shadowCameraFar=ne.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=q,g++}else if(L.isHemisphereLight){const q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(z),q.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=q,p++}}m>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==P||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=P,C.numLightProbes=E,n.version=Gg++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const S=c[p];if(S.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(S.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),r.identity(),s.copy(S.matrixWorld),s.premultiply(m),r.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function ql(o){const e=new Vg(o),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function Wg(o){let e=new WeakMap;function t(i,s=0){const r=e.get(i);let a;return r===void 0?(a=new ql(o),e.set(i,[a])):s>=r.length?(a=new ql(o),r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`;function qg(o,e,t){let n=new ya;const i=new Ve,s=new Ve,r=new nt,a=new Vu({depthPacking:Uh}),l=new Wu,c={},h=t.maxTextureSize,u={[wn]:Gt,[Gt]:wn,[yt]:yt},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Xg,fragmentShader:Yg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new At;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let p=this.type;this.render=function(A,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const x=o.getRenderTarget(),y=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),k=o.state;k.setBlending(Jn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const z=p!==Un&&this.type===Un,V=p===Un&&this.type!==Un;for(let $=0,q=A.length;$<q;$++){const ne=A[$],X=ne.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ae=X.getFrameExtents();if(i.multiply(ae),s.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ae.x),i.x=s.x*ae.x,X.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ae.y),i.y=s.y*ae.y,X.mapSize.y=s.y)),X.map===null||z===!0||V===!0){const ye=this.type!==Un?{minFilter:Dt,magFilter:Dt}:{};X.map!==null&&X.map.dispose(),X.map=new mi(i.x,i.y,ye),X.map.texture.name=ne.name+".shadowMap",X.camera.updateProjectionMatrix()}o.setRenderTarget(X.map),o.clear();const de=X.getViewportCount();for(let ye=0;ye<de;ye++){const Ue=X.getViewport(ye);r.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),k.viewport(r),X.updateMatrices(ne,ye),n=X.getFrustum(),v(E,C,X.camera,ne,this.type)}X.isPointLightShadow!==!0&&this.type===Un&&M(X,C),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,o.setRenderTarget(x,y,L)};function M(A,E){const C=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mi(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,o.setRenderTarget(A.mapPass),o.clear(),o.renderBufferDirect(E,null,C,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,o.setRenderTarget(A.map),o.clear(),o.renderBufferDirect(E,null,C,f,_,null)}function S(A,E,C,x){let y=null;const L=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)y=L;else if(y=C.isPointLight===!0?l:a,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const k=y.uuid,z=E.uuid;let V=c[k];V===void 0&&(V={},c[k]=V);let $=V[z];$===void 0&&($=y.clone(),V[z]=$,E.addEventListener("dispose",P)),y=$}if(y.visible=E.visible,y.wireframe=E.wireframe,x===Un?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=o.properties.get(y);k.light=C}return y}function v(A,E,C,x,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Un)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const z=e.update(A),V=A.material;if(Array.isArray(V)){const $=z.groups;for(let q=0,ne=$.length;q<ne;q++){const X=$[q],ae=V[X.materialIndex];if(ae&&ae.visible){const de=S(A,ae,x,y);A.onBeforeShadow(o,A,E,C,z,de,X),o.renderBufferDirect(C,null,z,de,A,X),A.onAfterShadow(o,A,E,C,z,de,X)}}}else if(V.visible){const $=S(A,V,x,y);A.onBeforeShadow(o,A,E,C,z,$,null),o.renderBufferDirect(C,null,z,$,A,null),A.onAfterShadow(o,A,E,C,z,$,null)}}const k=A.children;for(let z=0,V=k.length;z<V;z++)v(k[z],E,C,x,y)}function P(A){A.target.removeEventListener("dispose",P);for(const C in c){const x=c[C],y=A.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const Kg={[go]:_o,[vo]:Mo,[xo]:So,[Vi]:yo,[_o]:go,[Mo]:vo,[So]:xo,[yo]:Vi};function jg(o,e){function t(){let N=!1;const ge=new nt;let Y=null;const te=new nt(0,0,0,0);return{setMask:function(ve){Y!==ve&&!N&&(o.colorMask(ve,ve,ve,ve),Y=ve)},setLocked:function(ve){N=ve},setClear:function(ve,_e,Be,fe,ot){ot===!0&&(ve*=fe,_e*=fe,Be*=fe),ge.set(ve,_e,Be,fe),te.equals(ge)===!1&&(o.clearColor(ve,_e,Be,fe),te.copy(ge))},reset:function(){N=!1,Y=null,te.set(-1,0,0,0)}}}function n(){let N=!1,ge=!1,Y=null,te=null,ve=null;return{setReversed:function(_e){if(ge!==_e){const Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const fe=ve;ve=null,this.setClear(fe)}ge=_e},getReversed:function(){return ge},setTest:function(_e){_e?j(o.DEPTH_TEST):ie(o.DEPTH_TEST)},setMask:function(_e){Y!==_e&&!N&&(o.depthMask(_e),Y=_e)},setFunc:function(_e){if(ge&&(_e=Kg[_e]),te!==_e){switch(_e){case go:o.depthFunc(o.NEVER);break;case _o:o.depthFunc(o.ALWAYS);break;case vo:o.depthFunc(o.LESS);break;case Vi:o.depthFunc(o.LEQUAL);break;case xo:o.depthFunc(o.EQUAL);break;case yo:o.depthFunc(o.GEQUAL);break;case Mo:o.depthFunc(o.GREATER);break;case So:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}te=_e}},setLocked:function(_e){N=_e},setClear:function(_e){ve!==_e&&(ge&&(_e=1-_e),o.clearDepth(_e),ve=_e)},reset:function(){N=!1,Y=null,te=null,ve=null,ge=!1}}}function i(){let N=!1,ge=null,Y=null,te=null,ve=null,_e=null,Be=null,fe=null,ot=null;return{setTest:function(Ge){N||(Ge?j(o.STENCIL_TEST):ie(o.STENCIL_TEST))},setMask:function(Ge){ge!==Ge&&!N&&(o.stencilMask(Ge),ge=Ge)},setFunc:function(Ge,Ut,Ht){(Y!==Ge||te!==Ut||ve!==Ht)&&(o.stencilFunc(Ge,Ut,Ht),Y=Ge,te=Ut,ve=Ht)},setOp:function(Ge,Ut,Ht){(_e!==Ge||Be!==Ut||fe!==Ht)&&(o.stencilOp(Ge,Ut,Ht),_e=Ge,Be=Ut,fe=Ht)},setLocked:function(Ge){N=Ge},setClear:function(Ge){ot!==Ge&&(o.clearStencil(Ge),ot=Ge)},reset:function(){N=!1,ge=null,Y=null,te=null,ve=null,_e=null,Be=null,fe=null,ot=null}}}const s=new t,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,S=null,v=null,P=null,A=null,E=new J(0,0,0),C=0,x=!1,y=null,L=null,k=null,z=null,V=null;const $=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ne=0;const X=o.getParameter(o.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=ne>=2);let ae=null,de={};const ye=o.getParameter(o.SCISSOR_BOX),Ue=o.getParameter(o.VIEWPORT),rt=new nt().fromArray(ye),Z=new nt().fromArray(Ue);function ce(N,ge,Y,te){const ve=new Uint8Array(4),_e=o.createTexture();o.bindTexture(N,_e),o.texParameteri(N,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(N,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Be=0;Be<Y;Be++)N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY?o.texImage3D(ge,0,o.RGBA,1,1,te,0,o.RGBA,o.UNSIGNED_BYTE,ve):o.texImage2D(ge+Be,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,ve);return _e}const Te={};Te[o.TEXTURE_2D]=ce(o.TEXTURE_2D,o.TEXTURE_2D,1),Te[o.TEXTURE_CUBE_MAP]=ce(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[o.TEXTURE_2D_ARRAY]=ce(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Te[o.TEXTURE_3D]=ce(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),j(o.DEPTH_TEST),r.setFunc(Vi),$e(!1),je(Fa),j(o.CULL_FACE),I(Jn);function j(N){h[N]!==!0&&(o.enable(N),h[N]=!0)}function ie(N){h[N]!==!1&&(o.disable(N),h[N]=!1)}function Fe(N,ge){return u[N]!==ge?(o.bindFramebuffer(N,ge),u[N]=ge,N===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=ge),N===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=ge),!0):!1}function We(N,ge){let Y=f,te=!1;if(N){Y=d.get(ge),Y===void 0&&(Y=[],d.set(ge,Y));const ve=N.textures;if(Y.length!==ve.length||Y[0]!==o.COLOR_ATTACHMENT0){for(let _e=0,Be=ve.length;_e<Be;_e++)Y[_e]=o.COLOR_ATTACHMENT0+_e;Y.length=ve.length,te=!0}}else Y[0]!==o.BACK&&(Y[0]=o.BACK,te=!0);te&&o.drawBuffers(Y)}function vt(N){return g!==N?(o.useProgram(N),g=N,!0):!1}const tt={[di]:o.FUNC_ADD,[rh]:o.FUNC_SUBTRACT,[oh]:o.FUNC_REVERSE_SUBTRACT};tt[ah]=o.MIN,tt[lh]=o.MAX;const St={[ch]:o.ZERO,[hh]:o.ONE,[uh]:o.SRC_COLOR,[po]:o.SRC_ALPHA,[_h]:o.SRC_ALPHA_SATURATE,[mh]:o.DST_COLOR,[fh]:o.DST_ALPHA,[dh]:o.ONE_MINUS_SRC_COLOR,[mo]:o.ONE_MINUS_SRC_ALPHA,[gh]:o.ONE_MINUS_DST_COLOR,[ph]:o.ONE_MINUS_DST_ALPHA,[vh]:o.CONSTANT_COLOR,[xh]:o.ONE_MINUS_CONSTANT_COLOR,[yh]:o.CONSTANT_ALPHA,[Mh]:o.ONE_MINUS_CONSTANT_ALPHA};function I(N,ge,Y,te,ve,_e,Be,fe,ot,Ge){if(N===Jn){_===!0&&(ie(o.BLEND),_=!1);return}if(_===!1&&(j(o.BLEND),_=!0),N!==sh){if(N!==m||Ge!==x){if((p!==di||v!==di)&&(o.blendEquation(o.FUNC_ADD),p=di,v=di),Ge)switch(N){case Bi:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Na:o.blendFunc(o.ONE,o.ONE);break;case Ua:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Oa:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Bi:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Na:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Ua:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Oa:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,S=null,P=null,A=null,E.set(0,0,0),C=0,m=N,x=Ge}return}ve=ve||ge,_e=_e||Y,Be=Be||te,(ge!==p||ve!==v)&&(o.blendEquationSeparate(tt[ge],tt[ve]),p=ge,v=ve),(Y!==M||te!==S||_e!==P||Be!==A)&&(o.blendFuncSeparate(St[Y],St[te],St[_e],St[Be]),M=Y,S=te,P=_e,A=Be),(fe.equals(E)===!1||ot!==C)&&(o.blendColor(fe.r,fe.g,fe.b,ot),E.copy(fe),C=ot),m=N,x=!1}function Ne(N,ge){N.side===yt?ie(o.CULL_FACE):j(o.CULL_FACE);let Y=N.side===Gt;ge&&(Y=!Y),$e(Y),N.blending===Bi&&N.transparent===!1?I(Jn):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const te=N.stencilWrite;a.setTest(te),te&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(o.SAMPLE_ALPHA_TO_COVERAGE):ie(o.SAMPLE_ALPHA_TO_COVERAGE)}function $e(N){y!==N&&(N?o.frontFace(o.CW):o.frontFace(o.CCW),y=N)}function je(N){N!==nh?(j(o.CULL_FACE),N!==L&&(N===Fa?o.cullFace(o.BACK):N===ih?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):ie(o.CULL_FACE),L=N}function Ae(N){N!==k&&(q&&o.lineWidth(N),k=N)}function pt(N,ge,Y){N?(j(o.POLYGON_OFFSET_FILL),(z!==ge||V!==Y)&&(o.polygonOffset(ge,Y),z=ge,V=Y)):ie(o.POLYGON_OFFSET_FILL)}function Re(N){N?j(o.SCISSOR_TEST):ie(o.SCISSOR_TEST)}function D(N){N===void 0&&(N=o.TEXTURE0+$-1),ae!==N&&(o.activeTexture(N),ae=N)}function w(N,ge,Y){Y===void 0&&(ae===null?Y=o.TEXTURE0+$-1:Y=ae);let te=de[Y];te===void 0&&(te={type:void 0,texture:void 0},de[Y]=te),(te.type!==N||te.texture!==ge)&&(ae!==Y&&(o.activeTexture(Y),ae=Y),o.bindTexture(N,ge||Te[N]),te.type=N,te.texture=ge)}function F(){const N=de[ae];N!==void 0&&N.type!==void 0&&(o.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function G(){try{o.compressedTexImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{o.compressedTexImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{o.texSubImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{o.texSubImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ze(){try{o.texStorage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{o.texStorage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{o.texImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{o.texImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(N){rt.equals(N)===!1&&(o.scissor(N.x,N.y,N.z,N.w),rt.copy(N))}function Me(N){Z.equals(N)===!1&&(o.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function Je(N,ge){let Y=c.get(ge);Y===void 0&&(Y=new WeakMap,c.set(ge,Y));let te=Y.get(N);te===void 0&&(te=o.getUniformBlockIndex(ge,N.name),Y.set(N,te))}function He(N,ge){const te=c.get(ge).get(N);l.get(ge)!==te&&(o.uniformBlockBinding(ge,te,N.__bindingPointIndex),l.set(ge,te))}function gt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},ae=null,de={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,S=null,v=null,P=null,A=null,E=new J(0,0,0),C=0,x=!1,y=null,L=null,k=null,z=null,V=null,rt.set(0,0,o.canvas.width,o.canvas.height),Z.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:j,disable:ie,bindFramebuffer:Fe,drawBuffers:We,useProgram:vt,setBlending:I,setMaterial:Ne,setFlipSided:$e,setCullFace:je,setLineWidth:Ae,setPolygonOffset:pt,setScissorTest:Re,activeTexture:D,bindTexture:w,unbindTexture:F,compressedTexImage2D:G,compressedTexImage3D:K,texImage2D:he,texImage3D:Ee,updateUBOMapping:Je,uniformBlockBinding:He,texStorage2D:ze,texStorage3D:re,texSubImage2D:Q,texSubImage3D:me,compressedTexSubImage2D:le,compressedTexSubImage3D:ue,scissor:De,viewport:Me,reset:gt}}function Zg(o,e,t,n,i,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return f?new OffscreenCanvas(D,w):ws("canvas")}function _(D,w,F){let G=1;const K=Re(D);if((K.width>F||K.height>F)&&(G=F/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Q=Math.floor(G*K.width),me=Math.floor(G*K.height);u===void 0&&(u=g(Q,me));const le=w?g(Q,me):u;return le.width=Q,le.height=me,le.getContext("2d").drawImage(D,0,0,Q,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Q+"x"+me+")."),le}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){o.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function S(D,w,F,G,K=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=w;if(w===o.RED&&(F===o.FLOAT&&(Q=o.R32F),F===o.HALF_FLOAT&&(Q=o.R16F),F===o.UNSIGNED_BYTE&&(Q=o.R8)),w===o.RED_INTEGER&&(F===o.UNSIGNED_BYTE&&(Q=o.R8UI),F===o.UNSIGNED_SHORT&&(Q=o.R16UI),F===o.UNSIGNED_INT&&(Q=o.R32UI),F===o.BYTE&&(Q=o.R8I),F===o.SHORT&&(Q=o.R16I),F===o.INT&&(Q=o.R32I)),w===o.RG&&(F===o.FLOAT&&(Q=o.RG32F),F===o.HALF_FLOAT&&(Q=o.RG16F),F===o.UNSIGNED_BYTE&&(Q=o.RG8)),w===o.RG_INTEGER&&(F===o.UNSIGNED_BYTE&&(Q=o.RG8UI),F===o.UNSIGNED_SHORT&&(Q=o.RG16UI),F===o.UNSIGNED_INT&&(Q=o.RG32UI),F===o.BYTE&&(Q=o.RG8I),F===o.SHORT&&(Q=o.RG16I),F===o.INT&&(Q=o.RG32I)),w===o.RGB_INTEGER&&(F===o.UNSIGNED_BYTE&&(Q=o.RGB8UI),F===o.UNSIGNED_SHORT&&(Q=o.RGB16UI),F===o.UNSIGNED_INT&&(Q=o.RGB32UI),F===o.BYTE&&(Q=o.RGB8I),F===o.SHORT&&(Q=o.RGB16I),F===o.INT&&(Q=o.RGB32I)),w===o.RGBA_INTEGER&&(F===o.UNSIGNED_BYTE&&(Q=o.RGBA8UI),F===o.UNSIGNED_SHORT&&(Q=o.RGBA16UI),F===o.UNSIGNED_INT&&(Q=o.RGBA32UI),F===o.BYTE&&(Q=o.RGBA8I),F===o.SHORT&&(Q=o.RGBA16I),F===o.INT&&(Q=o.RGBA32I)),w===o.RGB&&F===o.UNSIGNED_INT_5_9_9_9_REV&&(Q=o.RGB9_E5),w===o.RGBA){const me=K?mr:it.getTransfer(G);F===o.FLOAT&&(Q=o.RGBA32F),F===o.HALF_FLOAT&&(Q=o.RGBA16F),F===o.UNSIGNED_BYTE&&(Q=me===_t?o.SRGB8_ALPHA8:o.RGBA8),F===o.UNSIGNED_SHORT_4_4_4_4&&(Q=o.RGBA4),F===o.UNSIGNED_SHORT_5_5_5_1&&(Q=o.RGB5_A1)}return(Q===o.R16F||Q===o.R32F||Q===o.RG16F||Q===o.RG32F||Q===o.RGBA16F||Q===o.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(D,w){let F;return D?w===null||w===pi||w===Yi?F=o.DEPTH24_STENCIL8:w===mn?F=o.DEPTH32F_STENCIL8:w===ys&&(F=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===pi||w===Yi?F=o.DEPTH_COMPONENT24:w===mn?F=o.DEPTH_COMPONENT32F:w===ys&&(F=o.DEPTH_COMPONENT16),F}function P(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Dt&&D.minFilter!==en?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function A(D){const w=D.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&h.delete(w)}function E(D){const w=D.target;w.removeEventListener("dispose",E),y(w)}function C(D){const w=n.get(D);if(w.__webglInit===void 0)return;const F=D.source,G=d.get(F);if(G){const K=G[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&x(D),Object.keys(G).length===0&&d.delete(F)}n.remove(D)}function x(D){const w=n.get(D);o.deleteTexture(w.__webglTexture);const F=D.source,G=d.get(F);delete G[w.__cacheKey],r.memory.textures--}function y(D){const w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(w.__webglFramebuffer[G]))for(let K=0;K<w.__webglFramebuffer[G].length;K++)o.deleteFramebuffer(w.__webglFramebuffer[G][K]);else o.deleteFramebuffer(w.__webglFramebuffer[G]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[G])}else{if(Array.isArray(w.__webglFramebuffer))for(let G=0;G<w.__webglFramebuffer.length;G++)o.deleteFramebuffer(w.__webglFramebuffer[G]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let G=0;G<w.__webglColorRenderbuffer.length;G++)w.__webglColorRenderbuffer[G]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[G]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const F=D.textures;for(let G=0,K=F.length;G<K;G++){const Q=n.get(F[G]);Q.__webglTexture&&(o.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(F[G])}n.remove(D)}let L=0;function k(){L=0}function z(){const D=L;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),L+=1,D}function V(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function $(D,w){const F=n.get(D);if(D.isVideoTexture&&Ae(D),D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){const G=D.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,D,w);return}}t.bindTexture(o.TEXTURE_2D,F.__webglTexture,o.TEXTURE0+w)}function q(D,w){const F=n.get(D);if(D.version>0&&F.__version!==D.version){Z(F,D,w);return}t.bindTexture(o.TEXTURE_2D_ARRAY,F.__webglTexture,o.TEXTURE0+w)}function ne(D,w){const F=n.get(D);if(D.version>0&&F.__version!==D.version){Z(F,D,w);return}t.bindTexture(o.TEXTURE_3D,F.__webglTexture,o.TEXTURE0+w)}function X(D,w){const F=n.get(D);if(D.version>0&&F.__version!==D.version){ce(F,D,w);return}t.bindTexture(o.TEXTURE_CUBE_MAP,F.__webglTexture,o.TEXTURE0+w)}const ae={[Tn]:o.REPEAT,[Zn]:o.CLAMP_TO_EDGE,[fr]:o.MIRRORED_REPEAT},de={[Dt]:o.NEAREST,[oc]:o.NEAREST_MIPMAP_NEAREST,[ms]:o.NEAREST_MIPMAP_LINEAR,[en]:o.LINEAR,[or]:o.LINEAR_MIPMAP_NEAREST,[Bn]:o.LINEAR_MIPMAP_LINEAR},ye={[Bh]:o.NEVER,[Wh]:o.ALWAYS,[kh]:o.LESS,[vc]:o.LEQUAL,[zh]:o.EQUAL,[Vh]:o.GEQUAL,[Gh]:o.GREATER,[Hh]:o.NOTEQUAL};function Ue(D,w){if(w.type===mn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===en||w.magFilter===or||w.magFilter===ms||w.magFilter===Bn||w.minFilter===en||w.minFilter===or||w.minFilter===ms||w.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,ae[w.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,ae[w.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,ae[w.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,de[w.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,de[w.minFilter]),w.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,ye[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dt||w.minFilter!==ms&&w.minFilter!==Bn||w.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");o.texParameterf(D,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function rt(D,w){let F=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",A));const G=w.source;let K=d.get(G);K===void 0&&(K={},d.set(G,K));const Q=V(w);if(Q!==D.__cacheKey){K[Q]===void 0&&(K[Q]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,F=!0),K[Q].usedTimes++;const me=K[D.__cacheKey];me!==void 0&&(K[D.__cacheKey].usedTimes--,me.usedTimes===0&&x(w)),D.__cacheKey=Q,D.__webglTexture=K[Q].texture}return F}function Z(D,w,F){let G=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(G=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(G=o.TEXTURE_3D);const K=rt(D,w),Q=w.source;t.bindTexture(G,D.__webglTexture,o.TEXTURE0+F);const me=n.get(Q);if(Q.version!==me.__version||K===!0){t.activeTexture(o.TEXTURE0+F);const le=it.getPrimaries(it.workingColorSpace),ue=w.colorSpace===jn?null:it.getPrimaries(w.colorSpace),ze=w.colorSpace===jn||le===ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let re=_(w.image,!1,i.maxTextureSize);re=pt(w,re);const he=s.convert(w.format,w.colorSpace),Ee=s.convert(w.type);let De=S(w.internalFormat,he,Ee,w.colorSpace,w.isVideoTexture);Ue(G,w);let Me;const Je=w.mipmaps,He=w.isVideoTexture!==!0,gt=me.__version===void 0||K===!0,N=Q.dataReady,ge=P(w,re);if(w.isDepthTexture)De=v(w.format===qi,w.type),gt&&(He?t.texStorage2D(o.TEXTURE_2D,1,De,re.width,re.height):t.texImage2D(o.TEXTURE_2D,0,De,re.width,re.height,0,he,Ee,null));else if(w.isDataTexture)if(Je.length>0){He&&gt&&t.texStorage2D(o.TEXTURE_2D,ge,De,Je[0].width,Je[0].height);for(let Y=0,te=Je.length;Y<te;Y++)Me=Je[Y],He?N&&t.texSubImage2D(o.TEXTURE_2D,Y,0,0,Me.width,Me.height,he,Ee,Me.data):t.texImage2D(o.TEXTURE_2D,Y,De,Me.width,Me.height,0,he,Ee,Me.data);w.generateMipmaps=!1}else He?(gt&&t.texStorage2D(o.TEXTURE_2D,ge,De,re.width,re.height),N&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,re.width,re.height,he,Ee,re.data)):t.texImage2D(o.TEXTURE_2D,0,De,re.width,re.height,0,he,Ee,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){He&&gt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,ge,De,Je[0].width,Je[0].height,re.depth);for(let Y=0,te=Je.length;Y<te;Y++)if(Me=Je[Y],w.format!==jt)if(he!==null)if(He){if(N)if(w.layerUpdates.size>0){const ve=wl(Me.width,Me.height,w.format,w.type);for(const _e of w.layerUpdates){const Be=Me.data.subarray(_e*ve/Me.data.BYTES_PER_ELEMENT,(_e+1)*ve/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,_e,Me.width,Me.height,1,he,Be)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,re.depth,he,Me.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Y,De,Me.width,Me.height,re.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?N&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,re.depth,he,Ee,Me.data):t.texImage3D(o.TEXTURE_2D_ARRAY,Y,De,Me.width,Me.height,re.depth,0,he,Ee,Me.data)}else{He&&gt&&t.texStorage2D(o.TEXTURE_2D,ge,De,Je[0].width,Je[0].height);for(let Y=0,te=Je.length;Y<te;Y++)Me=Je[Y],w.format!==jt?he!==null?He?N&&t.compressedTexSubImage2D(o.TEXTURE_2D,Y,0,0,Me.width,Me.height,he,Me.data):t.compressedTexImage2D(o.TEXTURE_2D,Y,De,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?N&&t.texSubImage2D(o.TEXTURE_2D,Y,0,0,Me.width,Me.height,he,Ee,Me.data):t.texImage2D(o.TEXTURE_2D,Y,De,Me.width,Me.height,0,he,Ee,Me.data)}else if(w.isDataArrayTexture)if(He){if(gt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,ge,De,re.width,re.height,re.depth),N)if(w.layerUpdates.size>0){const Y=wl(re.width,re.height,w.format,w.type);for(const te of w.layerUpdates){const ve=re.data.subarray(te*Y/re.data.BYTES_PER_ELEMENT,(te+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,te,re.width,re.height,1,he,Ee,ve)}w.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,he,Ee,re.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,De,re.width,re.height,re.depth,0,he,Ee,re.data);else if(w.isData3DTexture)He?(gt&&t.texStorage3D(o.TEXTURE_3D,ge,De,re.width,re.height,re.depth),N&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,he,Ee,re.data)):t.texImage3D(o.TEXTURE_3D,0,De,re.width,re.height,re.depth,0,he,Ee,re.data);else if(w.isFramebufferTexture){if(gt)if(He)t.texStorage2D(o.TEXTURE_2D,ge,De,re.width,re.height);else{let Y=re.width,te=re.height;for(let ve=0;ve<ge;ve++)t.texImage2D(o.TEXTURE_2D,ve,De,Y,te,0,he,Ee,null),Y>>=1,te>>=1}}else if(Je.length>0){if(He&&gt){const Y=Re(Je[0]);t.texStorage2D(o.TEXTURE_2D,ge,De,Y.width,Y.height)}for(let Y=0,te=Je.length;Y<te;Y++)Me=Je[Y],He?N&&t.texSubImage2D(o.TEXTURE_2D,Y,0,0,he,Ee,Me):t.texImage2D(o.TEXTURE_2D,Y,De,he,Ee,Me);w.generateMipmaps=!1}else if(He){if(gt){const Y=Re(re);t.texStorage2D(o.TEXTURE_2D,ge,De,Y.width,Y.height)}N&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,he,Ee,re)}else t.texImage2D(o.TEXTURE_2D,0,De,he,Ee,re);m(w)&&p(G),me.__version=Q.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ce(D,w,F){if(w.image.length!==6)return;const G=rt(D,w),K=w.source;t.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+F);const Q=n.get(K);if(K.version!==Q.__version||G===!0){t.activeTexture(o.TEXTURE0+F);const me=it.getPrimaries(it.workingColorSpace),le=w.colorSpace===jn?null:it.getPrimaries(w.colorSpace),ue=w.colorSpace===jn||me===le?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const ze=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,he=[];for(let te=0;te<6;te++)!ze&&!re?he[te]=_(w.image[te],!0,i.maxCubemapSize):he[te]=re?w.image[te].image:w.image[te],he[te]=pt(w,he[te]);const Ee=he[0],De=s.convert(w.format,w.colorSpace),Me=s.convert(w.type),Je=S(w.internalFormat,De,Me,w.colorSpace),He=w.isVideoTexture!==!0,gt=Q.__version===void 0||G===!0,N=K.dataReady;let ge=P(w,Ee);Ue(o.TEXTURE_CUBE_MAP,w);let Y;if(ze){He&&gt&&t.texStorage2D(o.TEXTURE_CUBE_MAP,ge,Je,Ee.width,Ee.height);for(let te=0;te<6;te++){Y=he[te].mipmaps;for(let ve=0;ve<Y.length;ve++){const _e=Y[ve];w.format!==jt?De!==null?He?N&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,0,0,_e.width,_e.height,De,_e.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,Je,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,0,0,_e.width,_e.height,De,Me,_e.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,Je,_e.width,_e.height,0,De,Me,_e.data)}}}else{if(Y=w.mipmaps,He&&gt){Y.length>0&&ge++;const te=Re(he[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,ge,Je,te.width,te.height)}for(let te=0;te<6;te++)if(re){He?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,he[te].width,he[te].height,De,Me,he[te].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Je,he[te].width,he[te].height,0,De,Me,he[te].data);for(let ve=0;ve<Y.length;ve++){const Be=Y[ve].image[te].image;He?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,0,0,Be.width,Be.height,De,Me,Be.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,Je,Be.width,Be.height,0,De,Me,Be.data)}}else{He?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,De,Me,he[te]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Je,De,Me,he[te]);for(let ve=0;ve<Y.length;ve++){const _e=Y[ve];He?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,0,0,De,Me,_e.image[te]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,Je,De,Me,_e.image[te])}}}m(w)&&p(o.TEXTURE_CUBE_MAP),Q.__version=K.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Te(D,w,F,G,K,Q){const me=s.convert(F.format,F.colorSpace),le=s.convert(F.type),ue=S(F.internalFormat,me,le,F.colorSpace),ze=n.get(w),re=n.get(F);if(re.__renderTarget=w,!ze.__hasExternalTextures){const he=Math.max(1,w.width>>Q),Ee=Math.max(1,w.height>>Q);K===o.TEXTURE_3D||K===o.TEXTURE_2D_ARRAY?t.texImage3D(K,Q,ue,he,Ee,w.depth,0,me,le,null):t.texImage2D(K,Q,ue,he,Ee,0,me,le,null)}t.bindFramebuffer(o.FRAMEBUFFER,D),je(w)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,G,K,re.__webglTexture,0,$e(w)):(K===o.TEXTURE_2D||K>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,G,K,re.__webglTexture,Q),t.bindFramebuffer(o.FRAMEBUFFER,null)}function j(D,w,F){if(o.bindRenderbuffer(o.RENDERBUFFER,D),w.depthBuffer){const G=w.depthTexture,K=G&&G.isDepthTexture?G.type:null,Q=v(w.stencilBuffer,K),me=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,le=$e(w);je(w)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,le,Q,w.width,w.height):F?o.renderbufferStorageMultisample(o.RENDERBUFFER,le,Q,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Q,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,me,o.RENDERBUFFER,D)}else{const G=w.textures;for(let K=0;K<G.length;K++){const Q=G[K],me=s.convert(Q.format,Q.colorSpace),le=s.convert(Q.type),ue=S(Q.internalFormat,me,le,Q.colorSpace),ze=$e(w);F&&je(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ze,ue,w.width,w.height):je(w)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ze,ue,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,ue,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ie(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(w.depthTexture);G.__renderTarget=w,(!G.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),$(w.depthTexture,0);const K=G.__webglTexture,Q=$e(w);if(w.depthTexture.format===ki)je(w)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,K,0,Q):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,K,0);else if(w.depthTexture.format===qi)je(w)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,K,0,Q):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Fe(D){const w=n.get(D),F=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const G=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),G){const K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=G}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ie(w.__webglFramebuffer,D)}else if(F){w.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[G]),w.__webglDepthbuffer[G]===void 0)w.__webglDepthbuffer[G]=o.createRenderbuffer(),j(w.__webglDepthbuffer[G],D,!1);else{const K=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[G];o.bindRenderbuffer(o.RENDERBUFFER,Q),o.framebufferRenderbuffer(o.FRAMEBUFFER,K,o.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),j(w.__webglDepthbuffer,D,!1);else{const G=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,K),o.framebufferRenderbuffer(o.FRAMEBUFFER,G,o.RENDERBUFFER,K)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function We(D,w,F){const G=n.get(D);w!==void 0&&Te(G.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),F!==void 0&&Fe(D)}function vt(D){const w=D.texture,F=n.get(D),G=n.get(w);D.addEventListener("dispose",E);const K=D.textures,Q=D.isWebGLCubeRenderTarget===!0,me=K.length>1;if(me||(G.__webglTexture===void 0&&(G.__webglTexture=o.createTexture()),G.__version=w.version,r.memory.textures++),Q){F.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer[le]=[];for(let ue=0;ue<w.mipmaps.length;ue++)F.__webglFramebuffer[le][ue]=o.createFramebuffer()}else F.__webglFramebuffer[le]=o.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)F.__webglFramebuffer[le]=o.createFramebuffer()}else F.__webglFramebuffer=o.createFramebuffer();if(me)for(let le=0,ue=K.length;le<ue;le++){const ze=n.get(K[le]);ze.__webglTexture===void 0&&(ze.__webglTexture=o.createTexture(),r.memory.textures++)}if(D.samples>0&&je(D)===!1){F.__webglMultisampledFramebuffer=o.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let le=0;le<K.length;le++){const ue=K[le];F.__webglColorRenderbuffer[le]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,F.__webglColorRenderbuffer[le]);const ze=s.convert(ue.format,ue.colorSpace),re=s.convert(ue.type),he=S(ue.internalFormat,ze,re,ue.colorSpace,D.isXRRenderTarget===!0),Ee=$e(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,Ee,he,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+le,o.RENDERBUFFER,F.__webglColorRenderbuffer[le])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(F.__webglDepthRenderbuffer=o.createRenderbuffer(),j(F.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Q){t.bindTexture(o.TEXTURE_CUBE_MAP,G.__webglTexture),Ue(o.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Te(F.__webglFramebuffer[le][ue],D,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+le,ue);else Te(F.__webglFramebuffer[le],D,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(w)&&p(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let le=0,ue=K.length;le<ue;le++){const ze=K[le],re=n.get(ze);t.bindTexture(o.TEXTURE_2D,re.__webglTexture),Ue(o.TEXTURE_2D,ze),Te(F.__webglFramebuffer,D,ze,o.COLOR_ATTACHMENT0+le,o.TEXTURE_2D,0),m(ze)&&p(o.TEXTURE_2D)}t.unbindTexture()}else{let le=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(le=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(le,G.__webglTexture),Ue(le,w),w.mipmaps&&w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Te(F.__webglFramebuffer[ue],D,w,o.COLOR_ATTACHMENT0,le,ue);else Te(F.__webglFramebuffer,D,w,o.COLOR_ATTACHMENT0,le,0);m(w)&&p(le),t.unbindTexture()}D.depthBuffer&&Fe(D)}function tt(D){const w=D.textures;for(let F=0,G=w.length;F<G;F++){const K=w[F];if(m(K)){const Q=M(D),me=n.get(K).__webglTexture;t.bindTexture(Q,me),p(Q),t.unbindTexture()}}}const St=[],I=[];function Ne(D){if(D.samples>0){if(je(D)===!1){const w=D.textures,F=D.width,G=D.height;let K=o.COLOR_BUFFER_BIT;const Q=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,me=n.get(D),le=w.length>1;if(le)for(let ue=0;ue<w.length;ue++)t.bindFramebuffer(o.FRAMEBUFFER,me.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ue,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,me.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ue,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<w.length;ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(K|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(K|=o.STENCIL_BUFFER_BIT)),le){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const ze=n.get(w[ue]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ze,0)}o.blitFramebuffer(0,0,F,G,0,0,F,G,K,o.NEAREST),l===!0&&(St.length=0,I.length=0,St.push(o.COLOR_ATTACHMENT0+ue),D.depthBuffer&&D.resolveDepthBuffer===!1&&(St.push(Q),I.push(Q),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,I)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),le)for(let ue=0;ue<w.length;ue++){t.bindFramebuffer(o.FRAMEBUFFER,me.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ue,o.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const ze=n.get(w[ue]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,me.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ue,o.TEXTURE_2D,ze,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const w=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function $e(D){return Math.min(i.maxSamples,D.samples)}function je(D){const w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ae(D){const w=r.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function pt(D,w){const F=D.colorSpace,G=D.format,K=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||F!==qt&&F!==jn&&(it.getTransfer(F)===_t?(G!==jt||K!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),w}function Re(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=ne,this.setTextureCube=X,this.rebindTextures=We,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=je}function $g(o,e){function t(n,i=jn){let s;const r=it.getTransfer(i);if(n===Gn)return o.UNSIGNED_BYTE;if(n===ca)return o.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return o.UNSIGNED_SHORT_5_5_5_1;if(n===cc)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===ac)return o.BYTE;if(n===lc)return o.SHORT;if(n===ys)return o.UNSIGNED_SHORT;if(n===la)return o.INT;if(n===pi)return o.UNSIGNED_INT;if(n===mn)return o.FLOAT;if(n===Es)return o.HALF_FLOAT;if(n===hc)return o.ALPHA;if(n===uc)return o.RGB;if(n===jt)return o.RGBA;if(n===dc)return o.LUMINANCE;if(n===fc)return o.LUMINANCE_ALPHA;if(n===ki)return o.DEPTH_COMPONENT;if(n===qi)return o.DEPTH_STENCIL;if(n===ua)return o.RED;if(n===da)return o.RED_INTEGER;if(n===pc)return o.RG;if(n===fa)return o.RG_INTEGER;if(n===pa)return o.RGBA_INTEGER;if(n===ar||n===lr||n===cr||n===hr)if(r===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ar)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ar)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===Eo||n===Ao||n===Ro)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Po||n===Io)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Co||n===Po)return r===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Io)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Do||n===Lo||n===Fo||n===No||n===Uo||n===Oo||n===Bo||n===ko||n===zo||n===Go||n===Ho||n===Vo||n===Wo||n===Xo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Do)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ur||n===Yo||n===qo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ur)return r===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===Ko||n===jo||n===Zo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ur)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:t}}const Jg={type:"move"};class ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e0=`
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

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Lt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new an({vertexShader:Qg,fragmentShader:e0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n0 extends _i{constructor(e,t){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new t0,m=t.getContextAttributes();let p=null,M=null;const S=[],v=[],P=new Ve;let A=null;const E=new Yt;E.viewport=new nt;const C=new Yt;C.viewport=new nt;const x=[E,C],y=new cd;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=S[Z];return ce===void 0&&(ce=new ao,S[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=S[Z];return ce===void 0&&(ce=new ao,S[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=S[Z];return ce===void 0&&(ce=new ao,S[Z]=ce),ce.getHandSpace()};function z(Z){const ce=v.indexOf(Z.inputSource);if(ce===-1)return;const Te=S[ce];Te!==void 0&&(Te.update(Z.inputSource,Z.frame,c||r),Te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",$);for(let Z=0;Z<S.length;Z++){const ce=v[Z];ce!==null&&(v[Z]=null,S[Z].disconnect(ce))}L=null,k=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,M=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Te=null,j=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=m.stencil?qi:ki,j=m.stencil?Yi:pi);const Fe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new mi(d.textureWidth,d.textureHeight,{format:jt,type:Gn,depthTexture:new Dc(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new mi(f.framebufferWidth,f.framebufferHeight,{format:jt,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Z){for(let ce=0;ce<Z.removed.length;ce++){const Te=Z.removed[ce],j=v.indexOf(Te);j>=0&&(v[j]=null,S[j].disconnect(Te))}for(let ce=0;ce<Z.added.length;ce++){const Te=Z.added[ce];let j=v.indexOf(Te);if(j===-1){for(let Fe=0;Fe<S.length;Fe++)if(Fe>=v.length){v.push(Te),j=Fe;break}else if(v[Fe]===null){v[Fe]=Te,j=Fe;break}if(j===-1)break}const ie=S[j];ie&&ie.connect(Te)}}const q=new T,ne=new T;function X(Z,ce,Te){q.setFromMatrixPosition(ce.matrixWorld),ne.setFromMatrixPosition(Te.matrixWorld);const j=q.distanceTo(ne),ie=ce.projectionMatrix.elements,Fe=Te.projectionMatrix.elements,We=ie[14]/(ie[10]-1),vt=ie[14]/(ie[10]+1),tt=(ie[9]+1)/ie[5],St=(ie[9]-1)/ie[5],I=(ie[8]-1)/ie[0],Ne=(Fe[8]+1)/Fe[0],$e=We*I,je=We*Ne,Ae=j/(-I+Ne),pt=Ae*-I;if(ce.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(pt),Z.translateZ(Ae),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ie[10]===-1)Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const Re=We+Ae,D=vt+Ae,w=$e-pt,F=je+(j-pt),G=tt*vt/D*Re,K=St*vt/D*Re;Z.projectionMatrix.makePerspective(w,F,G,K,Re,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ae(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ce=Z.near,Te=Z.far;_.texture!==null&&(_.depthNear>0&&(ce=_.depthNear),_.depthFar>0&&(Te=_.depthFar)),y.near=C.near=E.near=ce,y.far=C.far=E.far=Te,(L!==y.near||k!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,k=y.far),E.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,y.layers.mask=E.layers.mask|C.layers.mask;const j=Z.parent,ie=y.cameras;ae(y,j);for(let Fe=0;Fe<ie.length;Fe++)ae(ie[Fe],j);ie.length===2?X(y,E,C):y.projectionMatrix.copy(E.projectionMatrix),de(Z,y,j)};function de(Z,ce,Te){Te===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(Te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ki*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ye=null;function Ue(Z,ce){if(h=ce.getViewerPose(c||r),g=ce,h!==null){const Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let j=!1;Te.length!==y.cameras.length&&(y.cameras.length=0,j=!0);for(let Fe=0;Fe<Te.length;Fe++){const We=Te[Fe];let vt=null;if(f!==null)vt=f.getViewport(We);else{const St=u.getViewSubImage(d,We);vt=St.viewport,Fe===0&&(e.setRenderTargetTextures(M,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),e.setRenderTarget(M))}let tt=x[Fe];tt===void 0&&(tt=new Yt,tt.layers.enable(Fe),tt.viewport=new nt,x[Fe]=tt),tt.matrix.fromArray(We.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(We.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(vt.x,vt.y,vt.width,vt.height),Fe===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),j===!0&&y.cameras.push(tt)}const ie=i.enabledFeatures;if(ie&&ie.includes("depth-sensing")){const Fe=u.getDepthInformation(Te[0]);Fe&&Fe.isValid&&Fe.texture&&_.init(e,Fe,i.renderState)}}for(let Te=0;Te<S.length;Te++){const j=v[Te],ie=S[Te];j!==null&&ie!==void 0&&ie.update(j,ce,c||r)}ye&&ye(Z,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}const rt=new kc;rt.setAnimationLoop(Ue),this.setAnimationLoop=function(Z){ye=Z},this.dispose=function(){}}}const ai=new bn,i0=new Ye;function s0(o,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ec(o)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,ai.copy(v),ai.x*=-1,ai.y*=-1,ai.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),m.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(ai)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function r0(o,e,t,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const v=S.program;n.uniformBlockBinding(M,v)}function c(M,S){let v=i[M.id];v===void 0&&(g(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));const P=S.program;n.updateUBOMapping(M,P);const A=e.render.frame;s[M.id]!==A&&(d(M),s[M.id]=A)}function h(M){const S=u();M.__bindingPointIndex=S;const v=o.createBuffer(),P=M.__size,A=M.usage;return o.bindBuffer(o.UNIFORM_BUFFER,v),o.bufferData(o.UNIFORM_BUFFER,P,A),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,S,v),v}function u(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const S=i[M.id],v=M.uniforms,P=M.__cache;o.bindBuffer(o.UNIFORM_BUFFER,S);for(let A=0,E=v.length;A<E;A++){const C=Array.isArray(v[A])?v[A]:[v[A]];for(let x=0,y=C.length;x<y;x++){const L=C[x];if(f(L,A,x,P)===!0){const k=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let $=0;$<z.length;$++){const q=z[$],ne=_(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,k+V,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,V),V+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,k,L.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(M,S,v,P){const A=M.value,E=S+"_"+v;if(P[E]===void 0)return typeof A=="number"||typeof A=="boolean"?P[E]=A:P[E]=A.clone(),!0;{const C=P[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return P[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(M){const S=M.uniforms;let v=0;const P=16;for(let E=0,C=S.length;E<C;E++){const x=Array.isArray(S[E])?S[E]:[S[E]];for(let y=0,L=x.length;y<L;y++){const k=x[y],z=Array.isArray(k.value)?k.value:[k.value];for(let V=0,$=z.length;V<$;V++){const q=z[V],ne=_(q),X=v%P,ae=X%ne.boundary,de=X+ae;v+=ae,de!==0&&P-de<ne.storage&&(v+=P-de),k.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=ne.storage}}}const A=v%P;return A>0&&(v+=P-A),M.__size=v,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const v=r.indexOf(S.__bindingPointIndex);r.splice(v,1),o.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const M in i)o.deleteBuffer(i[M]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class o0{constructor(e={}){const{canvas:t=au(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=Qn,this.toneMappingExposure=1;const v=this;let P=!1,A=0,E=0,C=null,x=-1,y=null;const L=new nt,k=new nt;let z=null;const V=new J(0);let $=0,q=t.width,ne=t.height,X=1,ae=null,de=null;const ye=new nt(0,0,q,ne),Ue=new nt(0,0,q,ne);let rt=!1;const Z=new ya;let ce=!1,Te=!1;this.transmissionResolutionScale=1;const j=new Ye,ie=new Ye,Fe=new T,We=new nt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function St(){return C===null?X:1}let I=n;function Ne(b,U){return t.getContext(b,U)}try{const b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${aa}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",_e,!1),I===null){const U="webgl2";if(I=Ne(U,b),I===null)throw Ne(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let $e,je,Ae,pt,Re,D,w,F,G,K,Q,me,le,ue,ze,re,he,Ee,De,Me,Je,He,gt,N;function ge(){$e=new mm(I),$e.init(),He=new $g(I,$e),je=new cm(I,$e,e,He),Ae=new jg(I,$e),je.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),pt=new vm(I),Re=new Ug,D=new Zg(I,$e,Ae,Re,je,He,pt),w=new um(v),F=new pm(v),G=new Td(I),gt=new am(I,G),K=new gm(I,G,pt,gt),Q=new ym(I,K,G,pt),De=new xm(I,je,D),re=new hm(Re),me=new Ng(v,w,F,$e,je,gt,re),le=new s0(v,Re),ue=new Bg,ze=new Wg($e),Ee=new om(v,w,F,Ae,Q,f,l),he=new qg(v,Q,je),N=new r0(I,pt,je,Ae),Me=new lm(I,$e,pt),Je=new _m(I,$e,pt),pt.programs=me.programs,v.capabilities=je,v.extensions=$e,v.properties=Re,v.renderLists=ue,v.shadowMap=he,v.state=Ae,v.info=pt}ge();const Y=new n0(v,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=$e.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=$e.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(q,ne,!1))},this.getSize=function(b){return b.set(q,ne)},this.setSize=function(b,U,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,ne=U,t.width=Math.floor(b*X),t.height=Math.floor(U*X),H===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(q*X,ne*X).floor()},this.setDrawingBufferSize=function(b,U,H){q=b,ne=U,X=H,t.width=Math.floor(b*H),t.height=Math.floor(U*H),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(ye)},this.setViewport=function(b,U,H,W){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,U,H,W),Ae.viewport(L.copy(ye).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(Ue)},this.setScissor=function(b,U,H,W){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,U,H,W),Ae.scissor(k.copy(Ue).multiplyScalar(X).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(b){Ae.setScissorTest(rt=b)},this.setOpaqueSort=function(b){ae=b},this.setTransparentSort=function(b){de=b},this.getClearColor=function(b){return b.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(b=!0,U=!0,H=!0){let W=0;if(b){let O=!1;if(C!==null){const se=C.texture.format;O=se===pa||se===fa||se===da}if(O){const se=C.texture.type,xe=se===Gn||se===pi||se===ys||se===Yi||se===ca||se===ha,Se=Ee.getClearColor(),be=Ee.getClearAlpha(),Oe=Se.r,ke=Se.g,Ie=Se.b;xe?(g[0]=Oe,g[1]=ke,g[2]=Ie,g[3]=be,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Oe,_[1]=ke,_[2]=Ie,_[3]=be,I.clearBufferiv(I.COLOR,0,_))}else W|=I.COLOR_BUFFER_BIT}U&&(W|=I.DEPTH_BUFFER_BIT),H&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ee.dispose(),ue.dispose(),ze.dispose(),Re.dispose(),w.dispose(),F.dispose(),Q.dispose(),gt.dispose(),N.dispose(),me.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",yn),Y.removeEventListener("sessionend",Cs),Cn.stop()};function te(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=pt.autoReset,U=he.enabled,H=he.autoUpdate,W=he.needsUpdate,O=he.type;ge(),pt.autoReset=b,he.enabled=U,he.autoUpdate=H,he.needsUpdate=W,he.type=O}function _e(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Be(b){const U=b.target;U.removeEventListener("dispose",Be),fe(U)}function fe(b){ot(b),Re.remove(b)}function ot(b){const U=Re.get(b).programs;U!==void 0&&(U.forEach(function(H){me.releaseProgram(H)}),b.isShaderMaterial&&me.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,H,W,O,se){U===null&&(U=vt);const xe=O.isMesh&&O.matrixWorld.determinant()<0,Se=Kc(b,U,H,W,O);Ae.setMaterial(W,xe);let be=H.index,Oe=1;if(W.wireframe===!0){if(be=K.getWireframeAttribute(H),be===void 0)return;Oe=2}const ke=H.drawRange,Ie=H.attributes.position;let at=ke.start*Oe,ct=(ke.start+ke.count)*Oe;se!==null&&(at=Math.max(at,se.start*Oe),ct=Math.min(ct,(se.start+se.count)*Oe)),be!==null?(at=Math.max(at,0),ct=Math.min(ct,be.count)):Ie!=null&&(at=Math.max(at,0),ct=Math.min(ct,Ie.count));const Ct=ct-at;if(Ct<0||Ct===1/0)return;gt.setup(O,W,Se,H,be);let Tt,lt=Me;if(be!==null&&(Tt=G.get(be),lt=Je,lt.setIndex(Tt)),O.isMesh)W.wireframe===!0?(Ae.setLineWidth(W.wireframeLinewidth*St()),lt.setMode(I.LINES)):lt.setMode(I.TRIANGLES);else if(O.isLine){let Le=W.linewidth;Le===void 0&&(Le=1),Ae.setLineWidth(Le*St()),O.isLineSegments?lt.setMode(I.LINES):O.isLineLoop?lt.setMode(I.LINE_LOOP):lt.setMode(I.LINE_STRIP)}else O.isPoints?lt.setMode(I.POINTS):O.isSprite&&lt.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)lt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))lt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Le=O._multiDrawStarts,Bt=O._multiDrawCounts,ht=O._multiDrawCount,ln=be?G.get(be).bytesPerElement:1,vi=Re.get(W).currentProgram.getUniforms();for(let $t=0;$t<ht;$t++)vi.setValue(I,"_gl_DrawID",$t),lt.render(Le[$t]/ln,Bt[$t])}else if(O.isInstancedMesh)lt.renderInstances(at,Ct,O.count);else if(H.isInstancedBufferGeometry){const Le=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Bt=Math.min(H.instanceCount,Le);lt.renderInstances(at,Ct,Bt)}else lt.render(at,Ct)};function Ge(b,U,H){b.transparent===!0&&b.side===yt&&b.forceSinglePass===!1?(b.side=Gt,b.needsUpdate=!0,Is(b,U,H),b.side=wn,b.needsUpdate=!0,Is(b,U,H),b.side=yt):Is(b,U,H)}this.compile=function(b,U,H=null){H===null&&(H=b),p=ze.get(H),p.init(U),S.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==H&&b.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const W=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const se=O.material;if(se)if(Array.isArray(se))for(let xe=0;xe<se.length;xe++){const Se=se[xe];Ge(Se,H,O),W.add(Se)}else Ge(se,H,O),W.add(se)}),S.pop(),p=null,W},this.compileAsync=function(b,U,H=null){const W=this.compile(b,U,H);return new Promise(O=>{function se(){if(W.forEach(function(xe){Re.get(xe).currentProgram.isReady()&&W.delete(xe)}),W.size===0){O(b);return}setTimeout(se,10)}$e.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Ut=null;function Ht(b){Ut&&Ut(b)}function yn(){Cn.stop()}function Cs(){Cn.start()}const Cn=new kc;Cn.setAnimationLoop(Ht),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(b){Ut=b,Y.setAnimationLoop(b),b===null?Cn.stop():Cn.start()},Y.addEventListener("sessionstart",yn),Y.addEventListener("sessionend",Cs),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,U,C),p=ze.get(b,S.length),p.init(U),S.push(p),ie.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(ie),Te=this.localClippingEnabled,ce=re.init(this.clippingPlanes,Te),m=ue.get(b,M.length),m.init(),M.push(m),Y.enabled===!0&&Y.isPresenting===!0){const se=v.xr.getDepthSensingMesh();se!==null&&Ar(se,U,-1/0,v.sortObjects)}Ar(b,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ae,de),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&Ee.addToRenderList(m,b),this.info.render.frame++,ce===!0&&re.beginShadows();const H=p.state.shadowsArray;he.render(H,b,U),ce===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(p.setupLights(),U.isArrayCamera){const se=U.cameras;if(O.length>0)for(let xe=0,Se=se.length;xe<Se;xe++){const be=se[xe];Pa(W,O,b,be)}tt&&Ee.render(b);for(let xe=0,Se=se.length;xe<Se;xe++){const be=se[xe];Ca(m,b,be,be.viewport)}}else O.length>0&&Pa(W,O,b,U),tt&&Ee.render(b),Ca(m,b,U);C!==null&&E===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(v,b,U),gt.resetDefaultState(),x=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],ce===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ar(b,U,H,W){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Z.intersectsSprite(b)){W&&We.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ie);const xe=Q.update(b),Se=b.material;Se.visible&&m.push(b,xe,Se,H,We.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Z.intersectsObject(b))){const xe=Q.update(b),Se=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),We.copy(b.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),We.copy(xe.boundingSphere.center)),We.applyMatrix4(b.matrixWorld).applyMatrix4(ie)),Array.isArray(Se)){const be=xe.groups;for(let Oe=0,ke=be.length;Oe<ke;Oe++){const Ie=be[Oe],at=Se[Ie.materialIndex];at&&at.visible&&m.push(b,xe,at,H,We.z,Ie)}}else Se.visible&&m.push(b,xe,Se,H,We.z,null)}}const se=b.children;for(let xe=0,Se=se.length;xe<Se;xe++)Ar(se[xe],U,H,W)}function Ca(b,U,H,W){const O=b.opaque,se=b.transmissive,xe=b.transparent;p.setupLightsView(H),ce===!0&&re.setGlobalState(v.clippingPlanes,H),W&&Ae.viewport(L.copy(W)),O.length>0&&Ps(O,U,H),se.length>0&&Ps(se,U,H),xe.length>0&&Ps(xe,U,H),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Pa(b,U,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new mi(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?Es:Gn,minFilter:Bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const se=p.state.transmissionRenderTarget[W.id],xe=W.viewport||L;se.setSize(xe.z*v.transmissionResolutionScale,xe.w*v.transmissionResolutionScale);const Se=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(V),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Ee.render(H);const be=v.toneMapping;v.toneMapping=Qn;const Oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ce===!0&&re.setGlobalState(v.clippingPlanes,W),Ps(b,H,W),D.updateMultisampleRenderTarget(se),D.updateRenderTargetMipmap(se),$e.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ie=0,at=U.length;Ie<at;Ie++){const ct=U[Ie],Ct=ct.object,Tt=ct.geometry,lt=ct.material,Le=ct.group;if(lt.side===yt&&Ct.layers.test(W.layers)){const Bt=lt.side;lt.side=Gt,lt.needsUpdate=!0,Ia(Ct,H,W,Tt,lt,Le),lt.side=Bt,lt.needsUpdate=!0,ke=!0}}ke===!0&&(D.updateMultisampleRenderTarget(se),D.updateRenderTargetMipmap(se))}v.setRenderTarget(Se),v.setClearColor(V,$),Oe!==void 0&&(W.viewport=Oe),v.toneMapping=be}function Ps(b,U,H){const W=U.isScene===!0?U.overrideMaterial:null;for(let O=0,se=b.length;O<se;O++){const xe=b[O],Se=xe.object,be=xe.geometry,Oe=W===null?xe.material:W,ke=xe.group;Se.layers.test(H.layers)&&Ia(Se,U,H,be,Oe,ke)}}function Ia(b,U,H,W,O,se){b.onBeforeRender(v,U,H,W,O,se),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(v,U,H,W,b,se),O.transparent===!0&&O.side===yt&&O.forceSinglePass===!1?(O.side=Gt,O.needsUpdate=!0,v.renderBufferDirect(H,U,W,O,b,se),O.side=wn,O.needsUpdate=!0,v.renderBufferDirect(H,U,W,O,b,se),O.side=yt):v.renderBufferDirect(H,U,W,O,b,se),b.onAfterRender(v,U,H,W,O,se)}function Is(b,U,H){U.isScene!==!0&&(U=vt);const W=Re.get(b),O=p.state.lights,se=p.state.shadowsArray,xe=O.state.version,Se=me.getParameters(b,O.state,se,U,H),be=me.getProgramCacheKey(Se);let Oe=W.programs;W.environment=b.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(b.isMeshStandardMaterial?F:w).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Oe===void 0&&(b.addEventListener("dispose",Be),Oe=new Map,W.programs=Oe);let ke=Oe.get(be);if(ke!==void 0){if(W.currentProgram===ke&&W.lightsStateVersion===xe)return La(b,Se),ke}else Se.uniforms=me.getUniforms(b),b.onBeforeCompile(Se,v),ke=me.acquireProgram(Se,be),Oe.set(be,ke),W.uniforms=Se.uniforms;const Ie=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=re.uniform),La(b,Se),W.needsLights=Zc(b),W.lightsStateVersion=xe,W.needsLights&&(Ie.ambientLightColor.value=O.state.ambient,Ie.lightProbe.value=O.state.probe,Ie.directionalLights.value=O.state.directional,Ie.directionalLightShadows.value=O.state.directionalShadow,Ie.spotLights.value=O.state.spot,Ie.spotLightShadows.value=O.state.spotShadow,Ie.rectAreaLights.value=O.state.rectArea,Ie.ltc_1.value=O.state.rectAreaLTC1,Ie.ltc_2.value=O.state.rectAreaLTC2,Ie.pointLights.value=O.state.point,Ie.pointLightShadows.value=O.state.pointShadow,Ie.hemisphereLights.value=O.state.hemi,Ie.directionalShadowMap.value=O.state.directionalShadowMap,Ie.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ie.spotShadowMap.value=O.state.spotShadowMap,Ie.spotLightMatrix.value=O.state.spotLightMatrix,Ie.spotLightMap.value=O.state.spotLightMap,Ie.pointShadowMap.value=O.state.pointShadowMap,Ie.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=ke,W.uniformsList=null,ke}function Da(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=dr.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function La(b,U){const H=Re.get(b);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Kc(b,U,H,W,O){U.isScene!==!0&&(U=vt),D.resetTextureUnits();const se=U.fog,xe=W.isMeshStandardMaterial?U.environment:null,Se=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:qt,be=(W.isMeshStandardMaterial?F:w).get(W.envMap||xe),Oe=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ie=!!H.morphAttributes.position,at=!!H.morphAttributes.normal,ct=!!H.morphAttributes.color;let Ct=Qn;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ct=v.toneMapping);const Tt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,lt=Tt!==void 0?Tt.length:0,Le=Re.get(W),Bt=p.state.lights;if(ce===!0&&(Te===!0||b!==y)){const Vt=b===y&&W.id===x;re.setState(W,b,Vt)}let ht=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Bt.state.version||Le.outputColorSpace!==Se||O.isBatchedMesh&&Le.batching===!1||!O.isBatchedMesh&&Le.batching===!0||O.isBatchedMesh&&Le.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Le.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Le.instancing===!1||!O.isInstancedMesh&&Le.instancing===!0||O.isSkinnedMesh&&Le.skinning===!1||!O.isSkinnedMesh&&Le.skinning===!0||O.isInstancedMesh&&Le.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Le.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Le.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Le.instancingMorph===!1&&O.morphTexture!==null||Le.envMap!==be||W.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==re.numPlanes||Le.numIntersection!==re.numIntersection)||Le.vertexAlphas!==Oe||Le.vertexTangents!==ke||Le.morphTargets!==Ie||Le.morphNormals!==at||Le.morphColors!==ct||Le.toneMapping!==Ct||Le.morphTargetsCount!==lt)&&(ht=!0):(ht=!0,Le.__version=W.version);let ln=Le.currentProgram;ht===!0&&(ln=Is(W,U,O));let vi=!1,$t=!1,ss=!1;const wt=ln.getUniforms(),nn=Le.uniforms;if(Ae.useProgram(ln.program)&&(vi=!0,$t=!0,ss=!0),W.id!==x&&(x=W.id,$t=!0),vi||y!==b){Ae.buffers.depth.getReversed()?(j.copy(b.projectionMatrix),cu(j),hu(j),wt.setValue(I,"projectionMatrix",j)):wt.setValue(I,"projectionMatrix",b.projectionMatrix),wt.setValue(I,"viewMatrix",b.matrixWorldInverse);const Kt=wt.map.cameraPosition;Kt!==void 0&&Kt.setValue(I,Fe.setFromMatrixPosition(b.matrixWorld)),je.logarithmicDepthBuffer&&wt.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&wt.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,$t=!0,ss=!0)}if(O.isSkinnedMesh){wt.setOptional(I,O,"bindMatrix"),wt.setOptional(I,O,"bindMatrixInverse");const Vt=O.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),wt.setValue(I,"boneTexture",Vt.boneTexture,D))}O.isBatchedMesh&&(wt.setOptional(I,O,"batchingTexture"),wt.setValue(I,"batchingTexture",O._matricesTexture,D),wt.setOptional(I,O,"batchingIdTexture"),wt.setValue(I,"batchingIdTexture",O._indirectTexture,D),wt.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&wt.setValue(I,"batchingColorTexture",O._colorsTexture,D));const sn=H.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&De.update(O,H,ln),($t||Le.receiveShadow!==O.receiveShadow)&&(Le.receiveShadow=O.receiveShadow,wt.setValue(I,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(nn.envMap.value=be,nn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(nn.envMapIntensity.value=U.environmentIntensity),$t&&(wt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&jc(nn,ss),se&&W.fog===!0&&le.refreshFogUniforms(nn,se),le.refreshMaterialUniforms(nn,W,X,ne,p.state.transmissionRenderTarget[b.id]),dr.upload(I,Da(Le),nn,D)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(dr.upload(I,Da(Le),nn,D),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&wt.setValue(I,"center",O.center),wt.setValue(I,"modelViewMatrix",O.modelViewMatrix),wt.setValue(I,"normalMatrix",O.normalMatrix),wt.setValue(I,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Vt=W.uniformsGroups;for(let Kt=0,Rr=Vt.length;Kt<Rr;Kt++){const ti=Vt[Kt];N.update(ti,ln),N.bind(ti,ln)}}return ln}function jc(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Zc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,U,H){Re.get(b.texture).__webglTexture=U,Re.get(b.depthTexture).__webglTexture=H;const W=Re.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const H=Re.get(b);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};const $c=I.createFramebuffer();this.setRenderTarget=function(b,U=0,H=0){C=b,A=U,E=H;let W=!0,O=null,se=!1,xe=!1;if(b){const be=Re.get(b);if(be.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(be.__webglFramebuffer===void 0)D.setupRenderTarget(b);else if(be.__hasExternalTextures)D.rebindTextures(b,Re.get(b.texture).__webglTexture,Re.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ie=b.depthTexture;if(be.__boundDepthTexture!==Ie){if(Ie!==null&&Re.has(Ie)&&(b.width!==Ie.image.width||b.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(b)}}const Oe=b.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);const ke=Re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?O=ke[U][H]:O=ke[U],se=!0):b.samples>0&&D.useMultisampledRTT(b)===!1?O=Re.get(b).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[H]:O=ke,L.copy(b.viewport),k.copy(b.scissor),z=b.scissorTest}else L.copy(ye).multiplyScalar(X).floor(),k.copy(Ue).multiplyScalar(X).floor(),z=rt;if(H!==0&&(O=$c),Ae.bindFramebuffer(I.FRAMEBUFFER,O)&&W&&Ae.drawBuffers(b,O),Ae.viewport(L),Ae.scissor(k),Ae.setScissorTest(z),se){const be=Re.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,H)}else if(xe){const be=Re.get(b.texture),Oe=U;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,be.__webglTexture,H,Oe)}else if(b!==null&&H!==0){const be=Re.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,be.__webglTexture,H)}x=-1},this.readRenderTargetPixels=function(b,U,H,W,O,se,xe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){Ae.bindFramebuffer(I.FRAMEBUFFER,Se);try{const be=b.texture,Oe=be.format,ke=be.type;if(!je.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-W&&H>=0&&H<=b.height-O&&I.readPixels(U,H,W,O,He.convert(Oe),He.convert(ke),se)}finally{const be=C!==null?Re.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(b,U,H,W,O,se,xe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){const be=b.texture,Oe=be.format,ke=be.type;if(!je.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-W&&H>=0&&H<=b.height-O){Ae.bindFramebuffer(I.FRAMEBUFFER,Se);const Ie=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.bufferData(I.PIXEL_PACK_BUFFER,se.byteLength,I.STREAM_READ),I.readPixels(U,H,W,O,He.convert(Oe),He.convert(ke),0);const at=C!==null?Re.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,at);const ct=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await lu(I,ct,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,se),I.deleteBuffer(Ie),I.deleteSync(ct),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,H=0){b.isTexture!==!0&&(Fi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const W=Math.pow(2,-H),O=Math.floor(b.image.width*W),se=Math.floor(b.image.height*W),xe=U!==null?U.x:0,Se=U!==null?U.y:0;D.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,xe,Se,O,se),Ae.unbindTexture()};const Jc=I.createFramebuffer(),Qc=I.createFramebuffer();this.copyTextureToTexture=function(b,U,H=null,W=null,O=0,se=null){b.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],U=arguments[2],se=arguments[3]||0,H=null),se===null&&(O!==0?(Fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=O,O=0):se=0);let xe,Se,be,Oe,ke,Ie,at,ct,Ct;const Tt=b.isCompressedTexture?b.mipmaps[se]:b.image;if(H!==null)xe=H.max.x-H.min.x,Se=H.max.y-H.min.y,be=H.isBox3?H.max.z-H.min.z:1,Oe=H.min.x,ke=H.min.y,Ie=H.isBox3?H.min.z:0;else{const sn=Math.pow(2,-O);xe=Math.floor(Tt.width*sn),Se=Math.floor(Tt.height*sn),b.isDataArrayTexture?be=Tt.depth:b.isData3DTexture?be=Math.floor(Tt.depth*sn):be=1,Oe=0,ke=0,Ie=0}W!==null?(at=W.x,ct=W.y,Ct=W.z):(at=0,ct=0,Ct=0);const lt=He.convert(U.format),Le=He.convert(U.type);let Bt;U.isData3DTexture?(D.setTexture3D(U,0),Bt=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(D.setTexture2DArray(U,0),Bt=I.TEXTURE_2D_ARRAY):(D.setTexture2D(U,0),Bt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const ht=I.getParameter(I.UNPACK_ROW_LENGTH),ln=I.getParameter(I.UNPACK_IMAGE_HEIGHT),vi=I.getParameter(I.UNPACK_SKIP_PIXELS),$t=I.getParameter(I.UNPACK_SKIP_ROWS),ss=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Tt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oe),I.pixelStorei(I.UNPACK_SKIP_ROWS,ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ie);const wt=b.isDataArrayTexture||b.isData3DTexture,nn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const sn=Re.get(b),Vt=Re.get(U),Kt=Re.get(sn.__renderTarget),Rr=Re.get(Vt.__renderTarget);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,Rr.__webglFramebuffer);for(let ti=0;ti<be;ti++)wt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(b).__webglTexture,O,Ie+ti),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(U).__webglTexture,se,Ct+ti)),I.blitFramebuffer(Oe,ke,xe,Se,at,ct,xe,Se,I.DEPTH_BUFFER_BIT,I.NEAREST);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||Re.has(b)){const sn=Re.get(b),Vt=Re.get(U);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,Jc),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qc);for(let Kt=0;Kt<be;Kt++)wt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,sn.__webglTexture,O,Ie+Kt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,sn.__webglTexture,O),nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.__webglTexture,se,Ct+Kt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Vt.__webglTexture,se),O!==0?I.blitFramebuffer(Oe,ke,xe,Se,at,ct,xe,Se,I.COLOR_BUFFER_BIT,I.NEAREST):nn?I.copyTexSubImage3D(Bt,se,at,ct,Ct+Kt,Oe,ke,xe,Se):I.copyTexSubImage2D(Bt,se,at,ct,Oe,ke,xe,Se);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Bt,se,at,ct,Ct,xe,Se,be,lt,Le,Tt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Bt,se,at,ct,Ct,xe,Se,be,lt,Tt.data):I.texSubImage3D(Bt,se,at,ct,Ct,xe,Se,be,lt,Le,Tt):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,se,at,ct,xe,Se,lt,Le,Tt.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,se,at,ct,Tt.width,Tt.height,lt,Tt.data):I.texSubImage2D(I.TEXTURE_2D,se,at,ct,xe,Se,lt,Le,Tt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ln),I.pixelStorei(I.UNPACK_SKIP_PIXELS,vi),I.pixelStorei(I.UNPACK_SKIP_ROWS,$t),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ss),se===0&&U.generateMipmaps&&I.generateMipmap(Bt),Ae.unbindTexture()},this.copyTextureToTexture3D=function(b,U,H=null,W=null,O=0){return b.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,b=arguments[2],U=arguments[3],O=arguments[4]||0),Fi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,H,W,O)},this.initRenderTarget=function(b){Re.get(b).__webglFramebuffer===void 0&&D.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?D.setTextureCube(b,0):b.isData3DTexture?D.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?D.setTexture2DArray(b,0):D.setTexture2D(b,0),Ae.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,Ae.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}class a0{constructor(){R(this,"ctx",null);R(this,"oceanGain",null);R(this,"oceanFilter",null);R(this,"windGain",null);R(this,"windFilter",null);R(this,"muted",!1);R(this,"unlocked",!1)}unlock(){var t;if(this.unlocked){((t=this.ctx)==null?void 0:t.state)==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.unlocked=!0;const n=this.ctx.sampleRate*3,i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),s=i.getChannelData(0);let r=0,a=0,l=0;for(let u=0;u<n;u++){const d=Math.random()*2-1;r=.997*r+d*.029,a=.985*a+d*.032,l=.95*l+d*.048,s[u]=Math.max(-.95,Math.min(.95,(r+a+l+d*.015)*1.4))}const c=this.ctx.createBufferSource();c.buffer=i,c.loop=!0,this.oceanFilter=this.ctx.createBiquadFilter(),this.oceanFilter.type="lowpass",this.oceanFilter.frequency.value=340,this.oceanGain=this.ctx.createGain(),this.oceanGain.gain.value=.06,c.connect(this.oceanFilter).connect(this.oceanGain).connect(this.ctx.destination),c.start();const h=this.ctx.createBufferSource();h.buffer=i,h.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=2.4,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.03,h.connect(this.windFilter).connect(this.windGain).connect(this.ctx.destination),h.start()}catch{}}setMuted(e){this.muted=e,this.muted&&this.oceanGain&&this.windGain&&this.ctx&&(this.oceanGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05),this.windGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05))}get isMuted(){return this.muted}updateTelemetry(e,t,n,i,s=!1){if(!this.ctx||!this.oceanGain||!this.oceanFilter||!this.windGain||!this.windFilter||this.muted)return;const r=this.ctx.currentTime,a=s?.035:i?.025:.07+e*.13,l=s?260:260+e*560+(n?200:0),c=s?.03+(i?.06:0):.03+(t*.4+e*.6)*.09+(n?.06:0),h=s?i?760:420:420+e*540+(n?280:0);this.oceanGain.gain.setTargetAtTime(a,r,.08),this.oceanFilter.frequency.setTargetAtTime(l,r,.08),this.windGain.gain.setTargetAtTime(c,r,.08),this.windFilter.frequency.setTargetAtTime(h,r,.08)}playTone(e,t,n,i,s="triangle",r=0){if(!this.ctx||this.muted)return;const a=this.ctx.currentTime+r,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+n),c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(i,a+Math.min(.02,n*.25)),c.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c).connect(this.ctx.destination),l.start(a),l.stop(a+n+.02)}playNoise(e,t,n,i){if(!this.ctx||this.muted)return;const s=this.ctx.currentTime,r=Math.max(256,Math.floor(this.ctx.sampleRate*e)),a=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=a.getChannelData(0);for(let d=0;d<r;d++)l[d]=(Math.random()*2-1)*Math.pow(1-d/r,1.9);const c=this.ctx.createBufferSource();c.buffer=a;const h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(t,s),h.frequency.exponentialRampToValueAtTime(Math.max(80,n),s+e);const u=this.ctx.createGain();u.gain.value=i,c.connect(h).connect(u).connect(this.ctx.destination),c.start(s)}playWaveHop(){this.playTone(210,560,.21,.15,"triangle")}playSplash(e=.8){this.playNoise(.32,950,220,.22*Math.max(.3,Math.min(1,e)))}playSurgeActivate(){[392,493.88,587.33,783.99].forEach((e,t)=>this.playTone(e,e*1.03,.48,.08,"sine",t*.035))}playCrosswindChime(){[587.33,880].forEach((e,t)=>this.playTone(e,e,.26,.05,"sine",t*.055))}playSwordSwing(e){const t=320+e*75;this.playNoise(.13,t*3,240,.14),this.playTone(t,t*.45,.11,.07,"sawtooth")}playHitImpact(e=!1){this.playNoise(e?.2:.12,e?700:1100,120,e?.26:.18),this.playTone(e?140:210,55,e?.18:.11,.18,"square")}playParryClang(){[1046.5,1318.5,1568].forEach((e,t)=>this.playTone(e,e*.98,.42,.11,"triangle",t*.015)),this.playNoise(.12,3200,900,.14)}playGrappleZip(){this.playTone(300,920,.28,.11,"sawtooth")}playCannonFire(){this.playNoise(.36,480,90,.3),this.playTone(135,38,.32,.24,"triangle")}playSonarPing(){this.playTone(987.77,987.77,.72,.12,"sine"),this.playTone(1479.98,1479.98,.55,.06,"sine",.08)}playWarpMelody(){[523.25,659.25,783.99,1046.5,1318.5].forEach((e,t)=>this.playTone(e,e,.42,.1,"triangle",t*.09))}playTreasureFanfare(){[587.33,739.99,880,1174.66].forEach((e,t)=>this.playTone(e,e,.45,.11,"triangle",t*.07))}playPlayerHurt(){this.playTone(180,75,.22,.2,"sawtooth")}}class l0{constructor(e){R(this,"keysDown",new Set);R(this,"keysPressed",new Set);R(this,"rightButtonDown",!1);R(this,"rightDragDist",0);R(this,"accumMouseX",0);R(this,"accumMouseY",0);R(this,"leftClickPressed",!1);R(this,"rightClickParryQueued",!1);R(this,"onKeyDown",e=>{["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.keysDown.has(e.code)||this.keysPressed.add(e.code),this.keysDown.add(e.code)});R(this,"onKeyUp",e=>{this.keysDown.delete(e.code)});R(this,"onBlur",()=>{this.keysDown.clear(),this.keysPressed.clear(),this.rightButtonDown=!1});R(this,"onPointerDown",e=>{e.button===0?this.leftClickPressed=!0:e.button===2&&(this.rightButtonDown=!0,this.rightDragDist=0)});R(this,"onPointerUp",e=>{e.button===2&&(this.rightDragDist<8&&(this.rightClickParryQueued=!0),this.rightButtonDown=!1)});R(this,"onPointerMove",e=>{this.rightButtonDown&&(this.rightDragDist+=Math.hypot(e.movementX,e.movementY),this.rightDragDist>=5&&(this.accumMouseX+=e.movementX*.28,this.accumMouseY+=e.movementY*.18))});this.targetElement=e,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),this.targetElement.addEventListener("contextmenu",t=>t.preventDefault()),this.targetElement.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointermove",this.onPointerMove)}sample(){let e=0;(this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(e-=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(e+=1);let t=0;(this.keysDown.has("KeyW")||this.keysDown.has("ArrowUp"))&&(t+=1),(this.keysDown.has("KeyS")||this.keysDown.has("ArrowDown"))&&(t-=1);let n=0;this.keysDown.has("KeyQ")&&(n-=1),this.keysDown.has("KeyE")&&(n+=1);const i=this.keysPressed.has("ShiftLeft")||this.keysPressed.has("ShiftRight"),s=this.keysPressed.has("Space"),r=this.keysDown.has("Space"),a=this.keysPressed.has("KeyF"),l=this.keysPressed.has("Enter"),c={moveX:e,moveY:t,steer:e,throttle:t,surgePressed:i,dodgePressed:i,hopPressed:s,jumpPressed:s,jumpHeld:r,interactPressed:a,attackPressed:this.leftClickPressed||this.keysPressed.has("KeyJ"),parryPressed:this.rightClickParryQueued||this.keysPressed.has("KeyK"),grapplePressed:this.keysPressed.has("KeyG"),lockOnPressed:this.keysPressed.has("Tab")||this.keysPressed.has("KeyL"),sonarPressed:this.keysPressed.has("KeyR"),mapTogglePressed:this.keysPressed.has("KeyM"),advanceDialoguePressed:a||s||l||this.leftClickPressed,windShift:n,camKeyTurn:n,orbitDeltaX:this.accumMouseX,orbitDeltaY:this.accumMouseY,orbitActive:this.rightButtonDown&&this.rightDragDist>=5};return this.keysPressed.clear(),this.leftClickPressed=!1,this.rightClickParryQueued=!1,this.accumMouseX=0,this.accumMouseY=0,c}}const B={oceanDeep:new J("#0E4D92"),oceanMid:new J("#1885C7"),oceanShallow:new J("#2ED3C6"),oceanFoam:new J("#F4FBFF"),sunWarm:new J("#FFF4D6"),shadowCobalt:new J("#2B4C7E"),skyZenith:new J("#1F7AEB"),skyHorizon:new J("#B5EBFD"),skyGround:new J("#1A5790"),fogTint:new J("#9EDFF9"),hullCedar:new J("#AF5D2C"),hullTrim:new J("#E0B55D"),hullKeel:new J("#542F1E"),sailCrimson:new J("#E53D3D"),sailCream:new J("#FFF5E1"),surgeGold:new J("#FFD147"),heroTunic:new J("#2EB85C"),heroSkin:new J("#F7C89E"),heroHair:new J("#F5C842"),outlineInk:new J("#1A2B49"),sandWarm:new J("#F2D388"),grassBright:new J("#47BD61"),grassLush:new J("#2C9A4B"),rockSlate:new J("#68798C"),basaltDark:new J("#424C5C"),ruinStone:new J("#D9D0BE"),runeCyan:new J("#3CF2E6"),enemyCarapace:new J("#7B2D4E"),enemyTelegraph:new J("#FF4B4B"),orbMagenta:new J("#FF38B8"),serpentTeal:new J("#1A7A76"),serpentBelly:new J("#7CE8C8"),serpentSpine:new J("#FF8B2E"),woodTower:new J("#8C5430")},bs=new T(-.52,.67,-.53).normalize(),rr="windwake_great_sea_save_v1";class c0{constructor(){R(this,"data");this.data=this.createDefault()}hasExistingSave(){try{return localStorage.getItem(rr)!==null}catch{return!1}}load(){try{const e=localStorage.getItem(rr);if(!e)return!1;const t=JSON.parse(e);return this.data={...this.createDefault(),...t,upgrades:{...this.createDefault().upgrades,...t.upgrades??{}}},!0}catch{return!1}}save(){try{localStorage.setItem(rr,JSON.stringify(this.data))}catch{}}reset(){this.data=this.createDefault();try{localStorage.removeItem(rr)}catch{}}get maxHearts(){return 5+this.data.upgrades.extraHearts}get swordDamageMultiplier(){return this.data.upgrades.galeBlade?1.65:1}get sailSpeedMultiplier(){let e=1;return this.data.upgrades.swiftSail&&(e+=.22),this.data.serpentDefeated&&(e+=.25),e}get cannonDamage(){return this.data.upgrades.heavyCannon?4:2}buyHeartContainer(){return this.data.upgrades.extraHearts>=3||this.data.gold<150?!1:(this.data.gold-=150,this.data.upgrades.extraHearts++,this.save(),!0)}buyGaleBlade(){return this.data.upgrades.galeBlade||this.data.gold<220?!1:(this.data.gold-=220,this.data.upgrades.galeBlade=!0,this.save(),!0)}buySwiftSail(){return this.data.upgrades.swiftSail||this.data.gold<250?!1:(this.data.gold-=250,this.data.upgrades.swiftSail=!0,this.save(),!0)}buyHeavyCannon(){return this.data.upgrades.heavyCannon||this.data.gold<200?!1:(this.data.gold-=200,this.data.upgrades.heavyCannon=!0,this.save(),!0)}createDefault(){return{gold:0,litBeaconIds:[],openedChestIds:[],salvagedIds:[],serpentDefeated:!1,tempestDefeated:!1,upgrades:{extraHearts:0,galeBlade:!1,swiftSail:!1,heavyCannon:!1}}}}class h0{constructor(){R(this,"current","Sailing");R(this,"listeners",new Set)}get mode(){return this.current}setMode(e){if(this.current===e)return;const t=this.current;this.current=e,this.listeners.forEach(n=>n(t,e))}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}}const Mn={opening:[{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"Rise and shine, young mariner! Last night the Tempest Construct shattered the Three Wind Beacons and woke the Sea-Serpent in the northern strait."},{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"Speak with Elder Maren here on Outset Pier, climb the ridge to ignite our first Wind Beacon, then hop aboard me [F] and we shall reclaim the sea!"}],elderMarenFirst:[{speaker:"ELDER MAREN",role:"Outset Village Elder",text:"Thank the winds you are awake! Three ancient Wind Beacons guard our archipelago: Outset Ridge, Sunken Temple Arch to the northwest, and Dragonroost Spire to the northeast."},{speaker:"ELDER MAREN",role:"Outset Village Elder",text:"Take this 50 Gold pouch for the Harbor Outfitter stall nearby. Ignite each summit Beacon to unlock Fast-Travel melodies [M], slay the Leviathan, and shatter the Tempest Construct!"}],elderMarenRepeat:[{speaker:"ELDER MAREN",role:"Outset Village Elder",text:"Sail northwest to conquer the 3-chamber Sunken Sanctum Dungeon, or talk to Pip near the Lighthouse and Captain Brine by the market for village quests!"}],pipQuestStart:[{speaker:"PIP THE LOOKOUT",role:"Outset Village Kid",text:"Hey! A skeleton mage chased me off the north ridge behind the Lighthouse, and I dropped Grandpa's Spyglass chest up there!"},{speaker:"PIP THE LOOKOUT",role:"Outset Village Kid",text:"If you climb behind the Lighthouse and open that golden chest, bring me word — I saved 150 Rupees from smashing clay pots just for you!"}],pipQuestDone:[{speaker:"PIP THE LOOKOUT",role:"Outset Village Kid",text:"WHOA, you actually got Grandpa's Spyglass back! Here's my 150 Rupee stash — you're a real Wind Waker hero!"}],brineQuestStart:[{speaker:"CAPTAIN BRINE",role:"Harbor Veteran",text:"See that Pirate Watchtower sitting out in the northern sea channel? Their sentry turret has been shelling fishing skiffs all week!"},{speaker:"CAPTAIN BRINE",role:"Harbor Veteran",text:"Sail out there, board the Watchtower [F], and raid their Pirate Hoard chest. Come back to me and I will pay a 200 Rupee harbor bounty!"}],brineQuestDone:[{speaker:"CAPTAIN BRINE",role:"Harbor Veteran",text:"Ha! You cleaned out the Pirate Watchtower single-handed! Take this 200 Rupee bounty — spend it wisely at Mina’s stall right beside me!"}],firstBoardBoreas:[{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"At the helm at last! Hold [W] to fill my sail, [S] to brake cleanly for docking, and [A/D] to carve the waves. Ride crosswinds to charge a Golden Surge [Shift], hop waves with [Space], and fire our cannon with [Left-Click]!"}],firstBeaconLit:[{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"Magnificent! That skyward Wind Beam has restored our Warp Melody for this harbor. Press [M] anytime to open the Sea Chart and warp straight back!"}],victoryEpilogue:[{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"All Three Wind Beacons burn bright, the Leviathan sleeps, and the Tempest Construct is shattered! The skies over the Great Sea belong to the wind once more!"},{speaker:"ELDER MAREN",role:"Outset Village Elder",text:"You have become a true Hero of the Winds! Feel free to keep sailing, hunting sunken treasure, and exploring the archipelago."}]};class u0{constructor(){R(this,"obstacles",[])}add(e,t,n,i,s,r){this.obstacles.push({id:e,x:t,z:n,radius:i,minY:s,maxY:r})}resolve(e,t,n,i=1.85){let s=!1;for(let r=0;r<2;r++){let a=!1;const l=e.y+i;for(let c=0;c<this.obstacles.length;c++){const h=this.obstacles[c];if(e.y>=h.maxY||l<=h.minY)continue;const u=e.x-h.x,d=e.z-h.z,f=h.radius+n,g=u*u+d*d;if(g<f*f){const _=Math.sqrt(g),m=_>1e-4?u/_:1,p=_>1e-4?d/_:0,M=f-_;if(e.x+=m*M,e.z+=p*M,t){const S=t.x*m+t.z*p;S<0&&(t.x-=m*S,t.z-=p*S)}a=!0,s=!0}}if(!a)break}return s}}function Wc(o,e,t,n,i,s=2.1){if(Math.abs(o.y-n.y)>s)return!1;const r=o.x-n.x,a=o.z-n.z,l=t+i,c=r*r+a*a;if(c>=l*l)return!1;const h=Math.sqrt(c),u=h>1e-4?r/h:1,d=h>1e-4?a/h:0,f=l-h;if(o.x+=u*f,o.z+=d*f,e){const g=e.x*u+e.z*d;g<0&&(e.x-=u*g,e.z-=d*g)}return!0}class d0{constructor(e,t,n){R(this,"position",new T);R(this,"velocity",new T);R(this,"yawRad",0);R(this,"maxHearts",5);R(this,"hearts",5);R(this,"stamina",1);R(this,"swordDamageMultiplier",1);R(this,"isActive",!1);R(this,"isGrounded",!1);R(this,"isGliding",!1);R(this,"isSwimming",!1);R(this,"isGrappling",!1);R(this,"dodgeTimer",0);R(this,"dodgeCooldown",0);R(this,"parryTimer",0);R(this,"parryCooldown",0);R(this,"counterWindowTimer",0);R(this,"invulnTimer",0);R(this,"attackTimer",0);R(this,"comboStep",0);R(this,"comboResetTimer",0);R(this,"slashVisTimer",0);R(this,"coyoteTimer",0);R(this,"activeAttackAnim","attack");R(this,"activeDodgeAnim","dodge");R(this,"lastInputMoveX",0);R(this,"lastInputMoveY",0);R(this,"grappleTarget",null);R(this,"highlightedGrapple",null);R(this,"lockedTarget",null);R(this,"tmpForward",new T);R(this,"tmpRight",new T);R(this,"tmpMove",new T);R(this,"camYawRad",0);R(this,"camPitchDeg",18);R(this,"camSmoothedPos",new T);R(this,"camLookTarget",new T);R(this,"camShakeTrauma",0);this.rig=e,this.audio=t,this.callbacks=n,this.rig.root.visible=!1}get isParryActive(){return this.parryTimer>0}get isCounterReady(){return this.counterWindowTimer>0}get isInvulnerable(){return this.invulnTimer>0||this.dodgeTimer>.1}get forward(){return this.tmpForward.set(Math.sin(this.yawRad),0,Math.cos(this.yawRad)),this.tmpForward}spawnOnFoot(e,t,n){this.isActive=!0,this.position.copy(e),this.velocity.set(0,2.2,0),this.yawRad=t,this.camYawRad=t,this.camPitchDeg=18,this.isGliding=!1,this.isGrappling=!1,this.grappleTarget=null,this.lockedTarget=null,this.dodgeTimer=0,this.parryTimer=0,this.attackTimer=0,this.counterWindowTimer=0,this.stamina=1,this.rig.root.visible=!0,this.rig.root.position.copy(e),n?this.camSmoothedPos.copy(n):this.camSmoothedPos.set(e.x-Math.sin(t)*8,e.y+4,e.z-Math.cos(t)*8)}despawnToBoat(){this.isActive=!1,this.isGliding=!1,this.isGrappling=!1,this.grappleTarget=null,this.lockedTarget=null,this.rig.root.visible=!1,this.rig.grappleLine.visible=!1}addCameraShake(e){this.camShakeTrauma=Math.min(1,this.camShakeTrauma+e)}healFull(){this.hearts=this.maxHearts}healHearts(e){this.hearts=Math.min(this.maxHearts,this.hearts+e)}receiveIncomingAttack(e,t=1){var r,a;if(!this.isActive)return"dodged";if(this.isParryActive)return this.parryTimer=0,this.counterWindowTimer=.65,this.invulnTimer=.45,this.audio.playParryClang(),this.callbacks.onHitStop(.09),this.callbacks.onSlowMo(.48,.26),this.callbacks.onCameraShake(.55),(a=(r=this.callbacks).onParrySuccess)==null||a.call(r,this.position.clone().add(new T(0,2,0))),this.callbacks.onToast("PARRY! PRESS ATTACK TO COUNTER!",1.2),this.yawRad=Math.atan2(e.x-this.position.x,e.z-this.position.z),"parried";if(this.isInvulnerable)return"dodged";this.hearts=Math.max(0,this.hearts-t),this.invulnTimer=.95,this.audio.playPlayerHurt(),this.callbacks.onCameraShake(.5),this.callbacks.onHitStop(.05);const n=this.position.x-e.x,i=this.position.z-e.z,s=Math.hypot(n,i)||1;return this.velocity.x=n/s*9.5,this.velocity.z=i/s*9.5,this.velocity.y=4.2,this.hearts<=0&&this.callbacks.onPlayerDefeated(),"hit"}update(e,t,n,i,s,r,a){var S;if(!this.isActive)return;if(this.dodgeTimer>0&&(this.dodgeTimer=Math.max(0,this.dodgeTimer-r)),this.dodgeCooldown>0&&(this.dodgeCooldown=Math.max(0,this.dodgeCooldown-r)),this.parryTimer>0&&(this.parryTimer=Math.max(0,this.parryTimer-r)),this.parryCooldown>0&&(this.parryCooldown=Math.max(0,this.parryCooldown-r)),this.counterWindowTimer>0&&(this.counterWindowTimer=Math.max(0,this.counterWindowTimer-r)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-r)),this.attackTimer>0&&(this.attackTimer=Math.max(0,this.attackTimer-r)),this.comboResetTimer>0&&(this.comboResetTimer=Math.max(0,this.comboResetTimer-r),this.comboResetTimer===0&&(this.comboStep=0)),this.slashVisTimer>0&&(this.slashVisTimer=Math.max(0,this.slashVisTimer-r)),e.orbitActive?(this.camYawRad-=we.degToRad(e.orbitDeltaX),this.camPitchDeg=we.clamp(this.camPitchDeg+e.orbitDeltaY,8,46)):Math.abs(e.camKeyTurn)>.01?this.camYawRad-=e.camKeyTurn*r*2.2:!this.lockedTarget&&Math.abs(e.moveX)>.1&&e.moveY>=0&&(this.camYawRad-=e.moveX*r*.95),this.lockedTarget&&(!this.lockedTarget.alive||this.position.distanceTo(this.lockedTarget.position)>28)&&(this.lockedTarget=null),e.lockOnPressed)if(this.lockedTarget)this.lockedTarget=null;else{let v=null,P=24;for(const A of s){if(!A.alive)continue;const E=this.position.distanceTo(A.position);E<P&&(P=E,v=A)}this.lockedTarget=v,v&&this.callbacks.onToast("LOCKED ON",.75)}if(this.highlightedGrapple=t.findNearestGrappleAnchor(this.position,30),e.grapplePressed&&this.highlightedGrapple&&!this.isGrappling&&(this.isGrappling=!0,this.isGliding=!1,this.grappleTarget=this.highlightedGrapple.position.clone(),this.audio.playGrappleZip(),this.callbacks.onToast("GRAPPLE!",.65)),this.isGrappling&&this.grappleTarget){const v=this.grappleTarget.clone().sub(this.position),P=v.length();P<1.8?(this.isGrappling=!1,this.grappleTarget=null,this.velocity.set(Math.sin(this.yawRad)*5.5,8.2,Math.cos(this.yawRad)*5.5),this.rig.grappleLine.visible=!1):(v.normalize(),this.position.addScaledVector(v,Math.min(P,30*r)),this.yawRad=Math.atan2(v.x,v.z),this.rig.grappleLine.visible=!0,this.rig.grappleLinePositions[0]=this.position.x,this.rig.grappleLinePositions[1]=this.position.y+1.1,this.rig.grappleLinePositions[2]=this.position.z,this.rig.grappleLinePositions[3]=this.grappleTarget.x,this.rig.grappleLinePositions[4]=this.grappleTarget.y,this.rig.grappleLinePositions[5]=this.grappleTarget.z,this.rig.grappleLine.geometry.attributes.position.needsUpdate=!0),this.syncRig(a,r);return}this.rig.grappleLine.visible=!1,this.lastInputMoveX=e.moveX,this.lastInputMoveY=e.moveY;const l=Math.sin(this.camYawRad),c=Math.cos(this.camYawRad);this.tmpRight.set(-c,0,l),this.tmpMove.set(l*e.moveY+this.tmpRight.x*e.moveX,0,c*e.moveY+this.tmpRight.z*e.moveX);const h=this.tmpMove.lengthSq()>.01;if(h&&this.tmpMove.normalize(),e.parryPressed&&this.parryCooldown<=0&&!this.isGliding&&!this.isSwimming&&(this.parryTimer=.25,this.parryCooldown=.45,this.attackTimer=0,this.lockedTarget&&(this.yawRad=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z))),e.attackPressed&&this.attackTimer<=0&&!this.isGliding&&!this.isSwimming&&this.performSwordAttack(),e.dodgePressed&&this.dodgeCooldown<=0&&this.isGrounded&&!this.isSwimming){if(this.dodgeTimer=.34,this.dodgeCooldown=.5,this.attackTimer=0,this.isGliding=!1,this.lockedTarget&&this.lockedTarget.alive){const v=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z);this.yawRad=v;const P=h?this.tmpMove.clone():this.forward.clone().negate();this.velocity.x=P.x*15.2,this.velocity.z=P.z*15.2,this.velocity.y=3.2,Math.abs(e.moveX)>Math.abs(e.moveY)*.85?this.activeDodgeAnim=e.moveX>0?"dodge_right":"dodge_left":e.moveY<=0?this.activeDodgeAnim="dodge_back":this.activeDodgeAnim="dodge"}else{h&&(this.yawRad=Math.atan2(this.tmpMove.x,this.tmpMove.z));const v=this.forward;this.velocity.x=v.x*14.5,this.velocity.z=v.z*14.5,this.activeDodgeAnim="dodge"}(S=this.rig.actor)==null||S.play(this.activeDodgeAnim,!1,!0)}const u=t.sampleGround(this.position.x,this.position.z),d=n.sample(this.position.x,this.position.z).height,f=!u.onLand&&this.position.y<=d+.65;if(this.isSwimming=f,this.isGrounded||this.isSwimming?(this.coyoteTimer=.14,this.isGliding=!1,this.stamina=Math.min(1,this.stamina+r*.42)):this.coyoteTimer=Math.max(0,this.coyoteTimer-r),e.jumpPressed&&this.coyoteTimer>0&&this.dodgeTimer<=0?(this.velocity.y=this.isSwimming?8.2:10.2,this.isGrounded=!1,this.coyoteTimer=0,this.audio.playWaveHop()):!this.isGrounded&&!this.isSwimming&&e.jumpHeld&&this.velocity.y<1.2&&this.stamina>.05?this.isGliding=!0:(!e.jumpHeld||this.stamina<=.02)&&(this.isGliding=!1),this.dodgeTimer>0)this.velocity.x*=1-1.8*r,this.velocity.z*=1-1.8*r;else if(this.attackTimer>.08)this.velocity.x*=1-7*r,this.velocity.z*=1-7*r;else{const v=this.isGliding?11.2:this.isSwimming?6.8:9.8,P=this.isGrounded?68:this.isGliding?18:26;let A=h?this.tmpMove.x*v:0,E=h?this.tmpMove.z*v:0;this.isGliding&&(A+=i.direction.x*3.8,E+=i.direction.z*3.8,this.stamina=Math.max(0,this.stamina-r*.1));const C=Math.min(1,r*P*.35);if(this.velocity.x=we.lerp(this.velocity.x,A,C),this.velocity.z=we.lerp(this.velocity.z,E,C),this.lockedTarget&&!this.isGliding){const x=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z);this.yawRad=lo(this.yawRad,x,Math.min(1,r*14))}else if(h){const x=Math.atan2(this.tmpMove.x,this.tmpMove.z);this.yawRad=lo(this.yawRad,x,Math.min(1,r*13))}}if(this.isSwimming){const v=d-.35;this.velocity.y=we.lerp(this.velocity.y,(v-this.position.y)*8,Math.min(1,r*8))}else if(this.isGliding){const v=t.sampleUpdraftLift(this.position);v>0?(this.velocity.y=Math.min(10.5,this.velocity.y+v*r),this.stamina=Math.min(1,this.stamina+r*.25)):this.velocity.y=Math.max(-2.5,this.velocity.y-12*r)}else this.velocity.y-=24.5*r;const g=this.position.x,_=this.position.z,m=this.position.y,p=this.isGrounded;if(this.position.addScaledVector(this.velocity,r),p&&this.velocity.y<=.5){const v=Math.hypot(this.position.x-g,this.position.z-_);if(v>.002){const P=t.sampleGround(this.position.x,this.position.z),A=P.height-m;if(P.onLand&&A>.65&&A/v>1.48){const E=t.sampleGround(g+.35,_).height-t.sampleGround(g-.35,_).height,C=t.sampleGround(g,_+.35).height-t.sampleGround(g,_-.35).height,x=Math.hypot(E,C);if(x>.01){const y=-E/x,L=-C/x;this.position.x=g,this.position.z=_;const k=this.velocity.x*-y+this.velocity.z*-L;k>0&&(this.velocity.x+=y*k,this.velocity.z+=L*k),this.position.x+=this.velocity.x*r,this.position.z+=this.velocity.z*r}else this.position.x=g,this.position.z=_}}}t.resolveActorCollision(this.position,this.velocity,.56,1.85);for(const v of s){if(!v.alive)continue;const P=v.id==="tempest-construct"?2.1:.72;Wc(this.position,this.velocity,.54,v.position,P,2.2)}const M=t.sampleGround(this.position.x,this.position.z);M.onLand&&this.position.y<=M.height?(this.position.y=M.height,this.velocity.y<0&&(this.velocity.y=0),this.isGrounded=!0,this.isGliding=!1):this.isSwimming||(this.isGrounded=!1),this.audio.updateTelemetry(Math.hypot(this.velocity.x,this.velocity.z)/14,i.intensityNorm,!1,this.isGliding,!0),this.syncRig(a,r)}updateCamera(e,t,n,i,s){if(!this.isActive)return;if(this.lockedTarget&&this.lockedTarget.alive){const v=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z);this.camYawRad=lo(this.camYawRad,v,Math.min(1,s*6))}const r=this.isGliding?11:this.lockedTarget?8.8:7.6,a=we.degToRad(this.camPitchDeg),l=Math.cos(a)*r,c=Math.sin(a)*r,h=this.position.x-Math.sin(this.camYawRad)*l,u=this.position.z-Math.cos(this.camYawRad)*l;let d=this.position.y+1.9+c,f=new T(h,d,u);t.resolveActorCollision(f,null,.85,1);const g=t.sampleGround(f.x,f.z),_=n.sample(f.x,f.z).height,m=g.onLand?Math.max(g.height+2.2,_+1.8):_+1.8;f.y=Math.max(f.y,m),this.camSmoothedPos.lerp(f,Math.min(1,s*11));let p=0,M=0;if(this.camShakeTrauma>.001){const v=this.camShakeTrauma*this.camShakeTrauma*.45;p=Math.sin(i*43)*v,M=Math.cos(i*39)*v,this.camShakeTrauma=Math.max(0,this.camShakeTrauma-s*2.5)}const S=this.isGliding?68:this.counterWindowTimer>0?52:60;Math.abs(e.fov-S)>.05&&(e.fov=we.lerp(e.fov,S,Math.min(1,s*6)),e.updateProjectionMatrix()),e.position.set(this.camSmoothedPos.x+p,this.camSmoothedPos.y+M,this.camSmoothedPos.z),this.lockedTarget&&this.lockedTarget.alive?(this.camLookTarget.lerpVectors(this.position,this.lockedTarget.position,.35),this.camLookTarget.y+=1.4):this.camLookTarget.set(this.position.x,this.position.y+1.65,this.position.z),e.lookAt(this.camLookTarget)}performSwordAttack(){var s;const e=this.counterWindowTimer>0;e?(this.counterWindowTimer=0,this.comboStep=3):this.comboStep=this.comboStep%3+1;const t=this.comboStep===3;this.attackTimer=t?.34:.23,this.comboResetTimer=.72,this.slashVisTimer=.28,this.lockedTarget&&this.lockedTarget.alive&&(this.yawRad=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z));const n=this.forward,i=e?12.5:t?9.5:6.2;this.velocity.x=n.x*i,this.velocity.z=n.z*i,this.rig.slashArcMat.color.copy(e||t?B.surgeGold:B.runeCyan),this.rig.slashArcMesh.rotation.z=this.comboStep===2?Math.PI:0,this.rig.slashArcMesh.scale.setScalar(e?1.35:t?1.15:.95),this.activeAttackAnim=this.comboStep===1?"attack":this.comboStep===2?"attack2":"attack3",(s=this.rig.actor)==null||s.play(this.activeAttackAnim,!1,!0),this.audio.playSwordSwing(this.comboStep),this.callbacks.onSwordStrike({origin:this.position.clone(),forward:n.clone(),range:e?4.4:t?3.8:3.3,damage:(e?4:t?2.5:1.5)*this.swordDamageMultiplier,knockback:e?14:t?11:5.5,isFinisher:t,isCounter:e})}syncRig(e,t){this.rig.root.position.copy(this.position),this.rig.root.rotation.set(0,this.yawRad,0);const n=Math.hypot(this.velocity.x,this.velocity.z);this.rig.actor&&(this.dodgeTimer>0?this.rig.actor.play(this.activeDodgeAnim):this.attackTimer>0?this.rig.actor.play(this.activeAttackAnim):this.parryTimer>0?this.rig.actor.play("block"):!this.isGrounded&&!this.isSwimming?this.rig.actor.play("jump"):n>.75?this.lockedTarget&&this.lockedTarget.alive?Math.abs(this.lastInputMoveX)>Math.abs(this.lastInputMoveY)*.85?this.rig.actor.play(this.lastInputMoveX>0?"strafe_right":"strafe_left"):this.lastInputMoveY<-.1?this.rig.actor.play("walk_back"):this.rig.actor.play("run"):this.rig.actor.play("run"):this.rig.actor.play("idle"),this.rig.actor.update(t)),this.rig.bodyPivot.rotation.x=this.isGliding?.24:0,this.rig.bodyPivot.position.y=0,this.rig.shieldGlow.visible=this.parryTimer>0,this.rig.gliderGroup.visible=this.isGliding,this.isGliding&&(this.rig.gliderGroup.rotation.z=Math.sin(e*5)*.05),this.slashVisTimer>0?(this.rig.slashArcMat.opacity=Math.min(.95,this.slashVisTimer/.28*1.15),this.rig.slashArcMesh.rotation.y=(.28-this.slashVisTimer)*(this.comboStep===2?-5.5:5.5)):this.rig.slashArcMat.opacity=0,this.rig.bodyPivot.visible=this.invulnTimer<=0||Math.floor(e*22)%2===0}}function lo(o,e,t){let n=(e-o+Math.PI*3)%(Math.PI*2)-Math.PI;return o+n*t}function oe(o,e){const t=o.index?o.toNonIndexed():o,n=t.getAttribute("position").count,i=new Float32Array(n*3);for(let s=0;s<n;s++)i[s*3]=e.r,i[s*3+1]=e.g,i[s*3+2]=e.b;return t.setAttribute("color",new xt(i,3)),t.computeVertexNormals(),t}function It(o){let e=0;const t=o.map(l=>{const c=l.index?l.toNonIndexed():l;return e+=c.getAttribute("position").count,c}),n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3);let r=0;for(const l of t){const c=l.getAttribute("position"),h=l.getAttribute("normal"),u=l.getAttribute("color"),d=c.count;n.set(c.array,r*3),h&&i.set(h.array,r*3),u&&s.set(u.array,r*3),r+=d,l.dispose()}const a=new At;return a.setAttribute("position",new xt(n,3)),a.setAttribute("normal",new xt(i,3)),a.setAttribute("color",new xt(s,3)),a.computeBoundingSphere(),a}function f0(o,e=1){const t=new Ce,n=[];let i=0,s=0,r=.06;for(let l=0;l<5;l++){const h=.34-l*.042,u=.3-l*.042,d=new st(u,h,1.35,7,1);d.translate(0,1.35*.5,0),d.rotateZ(-r),d.translate(i,s,0),n.push(oe(d,l%2===0?B.hullCedar:new J("#9A4E22"))),i+=Math.sin(r)*1.35*.96,s+=Math.cos(r)*1.35*.96,r+=.065}for(let l=0;l<3;l++){const c=l/3*Math.PI*2,h=new Zt(.24,0);h.translate(i+Math.cos(c)*.32,s-.15,Math.sin(c)*.32),n.push(oe(h,B.hullKeel))}for(let l=0;l<7;l++){const c=l/7*Math.PI*2+.3,h=l%2===0?B.grassBright:B.grassLush;for(let u=0;u<3;u++){const d=1.15-u*.12,f=.58-u*.14,g=new Rt(f,d,4);g.scale(1,1,.22),g.rotateZ(-Math.PI*.5),g.rotateX(.18);const _=-.15+u*.36;g.rotateZ(-_);const m=.45+u*.95,p=.15-u*u*.28;g.translate(m,p,0),g.rotateY(c),g.translate(i,s+.1,0),n.push(oe(g,h))}}const a=new ee(It(n),o);return a.scale.setScalar(e),t.add(a),t}function co(o,e){const t=new Ce,n=[],i=new st(3.4,3.7,.9,8);i.translate(0,.45,0),n.push(oe(i,B.ruinStone));const s=new st(3.15,3.3,3.2,8);s.translate(0,2.4,0),n.push(oe(s,B.sailCream));const r=new Rt(4.35,2.8,8);r.translate(0,5.2,0),n.push(oe(r,e));const a=new Ke(.7,1.8,.7);a.translate(1.4,5.4,-.8),n.push(oe(a,B.ruinStone));const l=new Ke(1.15,2,.35);l.translate(0,1.8,3.15),n.push(oe(l,B.hullCedar));const c=new Ke(.85,.85,.3);c.translate(-1.8,2.5,2.45),c.rotateY(-.5),n.push(oe(c,B.surgeGold));const h=new Ke(.85,.85,.3);return h.translate(1.8,2.5,2.45),h.rotateY(.5),n.push(oe(h,B.surgeGold)),t.add(new ee(It(n),o)),t}function p0(o,e,t){const n=new Ce,i=[],s=new Rt(.52,1.15,8);s.translate(0,.58,0),i.push(oe(s,e));const r=new Zt(.32,1);r.translate(0,1.38,0),i.push(oe(r,B.heroSkin));const a=new Rt(.24,.42,6);a.rotateX(Math.PI),a.translate(0,1.14,.16),i.push(oe(a,B.sailCream));const l=new Rt(.42,.48,8);l.translate(0,1.76,-.02),i.push(oe(l,t));const c=new st(.05,.06,1.85,6);c.translate(.52,.92,.15),i.push(oe(c,B.hullTrim)),n.add(new ee(It(i),o));const h=new ee(new Et(.24,0),new Pe({color:B.surgeGold}));return h.position.y=2.55,h.name="npc-marker",n.add(h),n}function m0(o,e=14){const t=new Ce,n=[],i=Math.floor(e/.9);for(let a=0;a<i;a++){const l=new Ke(3.4,.18,.76);l.translate(0,.95,-a*.9),n.push(oe(l,a%2===0?B.hullTrim:B.hullCedar))}for(let a=0;a<e;a+=3.6)for(const l of[-1.5,1.5]){const c=new st(.2,.24,3.4,7);c.translate(l,-.1,-a),n.push(oe(c,B.hullKeel))}const s=new st(.11,.13,2.8,6);s.translate(1.45,2.3,-(e-1)),n.push(oe(s,B.hullKeel)),t.add(new ee(It(n),o));const r=new ee(new Et(.32,0),new Pe({color:B.surgeGold}));return r.position.set(1.45,3.7,-(e-1)),t.add(r),t}function g0(o,e){const t=new Ce,n=new Ce;t.add(n);const i=e.createAnimatedActor("hero",1.85);if(i){i.hideMeshesMatching(["crossbow","knife","throwable","bow","quiver","dagger"]);const S=i.findBone("handslot.r")??i.findBone("hand.r"),v=e.createEquipmentMesh("sword",1.15,!0);S&&v&&(v.position.set(0,.033,0),v.rotation.set(0,Math.PI,0),S.add(v));const P=i.findBone("handslot.l")??i.findBone("hand.l"),A=e.createEquipmentMesh("shield",1.05,!0);P&&A&&(A.position.set(0,.017,.156),P.add(A)),n.add(i.root)}else{const S=new ee(oe(new Rt(.45,1.7,8),B.heroTunic),o);S.position.y=.85,n.add(S)}const s=new ee(new Tr(.55,16),new Pe({color:"#0A1A32",transparent:!0,opacity:.36,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.04,t.add(s);const r=new ee(new xn(.52,.82,18),new Pe({color:B.runeCyan,side:yt,transparent:!0,opacity:.88}));r.position.set(0,1.05,.65),r.visible=!1,n.add(r);const a=new Ce;a.position.set(0,2.45,-.05);const l=[],c=new st(.045,.045,3.1,6);c.rotateZ(Math.PI*.5),l.push(oe(c,B.hullTrim));const h=new Rt(.95,1.8,4);h.scale(.14,1,.85),h.rotateZ(Math.PI*.54),h.translate(-.88,.18,0),l.push(oe(h,B.sailCrimson));const u=new Rt(.95,1.8,4);u.scale(.14,1,.85),u.rotateZ(-Math.PI*.54),u.translate(.88,.18,0),l.push(oe(u,B.sailCrimson));const d=new Ke(.76,.06,1.18);d.translate(0,.24,0),l.push(oe(d,B.surgeGold)),a.add(new ee(It(l),o)),a.visible=!1,n.add(a);const f=new xn(.95,2.75,22,1,-Math.PI*.48,Math.PI*.96);f.rotateX(-Math.PI/2);const g=new Pe({color:B.runeCyan,side:yt,transparent:!0,opacity:0,depthWrite:!1}),_=new ee(f,g);_.position.set(0,1.15,.42),t.add(_);const m=new Float32Array(6),p=new At;p.setAttribute("position",new xt(m,3));const M=new wr(p,new Ma({color:B.surgeGold}));return M.frustumCulled=!1,M.visible=!1,{root:t,bodyPivot:n,actor:i,shieldGlow:r,gliderGroup:a,slashArcMesh:_,slashArcMat:g,grappleLine:M,grappleLinePositions:m}}const ut={baseTopSpeed:19,surgeTopSpeed:29,sailAccelForce:28,reverseOarForce:14,longitudinalDrag:.72,lateralKeelGrip:9.2,rudderTurnRateDeg:95,minPivotTurnRateDeg:58,turnResponsiveness:9.5,carvingBankAngleDeg:13,surgeChargeRate:.3,surgePassiveDecay:.02,surgeMinActivation:.35,surgeDurationSec:2.5,surgeActivationImpulse:10.5,waveHopImpulse:10.2,waveCrestBonusImpulse:3.4,hopCoyoteWindow:.15,hopCooldown:1,gravity:19.6,airborneGravityMul:1.25,buoyancySpring:26,buoyancyDamping:5.4,waterDraftOffset:.22,maxRollDeg:26,maxPitchDeg:22};class _0{constructor(e,t,n,i,s,r={}){R(this,"position",new T(0,1.1,0));R(this,"velocity",new T(0,0,5.5));R(this,"yawRad",0);R(this,"pitchRad",0);R(this,"rollRad",0);R(this,"yawVelDeg",0);R(this,"smoothedRudderDeg",0);R(this,"smoothedSailYawDeg",0);R(this,"smoothedBillow",.72);R(this,"smoothedBankDeg",0);R(this,"isAnchored",!1);R(this,"speedMultiplier",1);R(this,"surgeCharge",.25);R(this,"surgeTimer",0);R(this,"wasInCrosswind",!1);R(this,"hopCooldownTimer",0);R(this,"coyoteWaterTimer",.15);R(this,"wasInWater",!0);R(this,"lastCrestFactor",0);R(this,"airbornePeakHeight",0);R(this,"horizontalSpeed",5.5);R(this,"lastWindEval",{efficiency:.96,pointOfSail:"CrosswindSweetSpot",isCrosswindSweetSpot:!0,angleToWindDeg:78,signedAngleToWindDeg:78});R(this,"tmpForward",new T(0,0,1));R(this,"tmpRight",new T(1,0,0));this.rig=e,this.ocean=t,this.wind=n,this.wake=i,this.audio=s,this.events=r,this.syncRigTransform()}get forward(){return this.tmpForward.set(Math.sin(this.yawRad),0,Math.cos(this.yawRad)),this.tmpForward}get speedNormalized(){return Math.max(0,Math.min(1,this.horizontalSpeed/ut.surgeTopSpeed))}get isSurging(){return this.surgeTimer>0}get canActivateSurge(){return!this.isSurging&&this.surgeCharge>=ut.surgeMinActivation}get isInWater(){return this.coyoteWaterTimer>0}get canWaveHop(){return this.hopCooldownTimer<=0&&this.coyoteWaterTimer>0}setAnchored(e){this.isAnchored=e,this.rig.heroPivot.visible=!e,e&&(this.velocity.x*=.1,this.velocity.z*=.1,this.surgeTimer=0)}warpTo(e,t){this.position.set(e.x,this.ocean.sample(e.x,e.z).height+.5,e.z),this.velocity.set(0,0,0),this.yawRad=t,this.pitchRad=0,this.rollRad=0,this.syncRigTransform()}handleDiscreteActions(e){this.isAnchored||(e.hopPressed&&this.canWaveHop&&this.performWaveHop(),e.surgePressed&&this.canActivateSurge&&this.activateSurge())}stepPhysics(e,t){var x,y,L,k;this.hopCooldownTimer>0&&(this.hopCooldownTimer=Math.max(0,this.hopCooldownTimer-t));const n=this.forward;this.tmpRight.set(n.z,0,-n.x),this.tmpRight.set(-n.z,0,n.x);const i=this.ocean.sample(this.position.x+n.x*2.35,this.position.z+n.z*2.35),s=this.ocean.sample(this.position.x-n.x*2.15,this.position.z-n.z*2.15),r=this.ocean.sample(this.position.x-this.tmpRight.x*1.05,this.position.z-this.tmpRight.z*1.05),a=this.ocean.sample(this.position.x+this.tmpRight.x*1.05,this.position.z+this.tmpRight.z*1.05),l=(i.height+s.height+r.height+a.height)*.25;this.lastCrestFactor=Math.max(i.crestFactor,s.crestFactor,r.crestFactor,a.crestFactor);const c=l+ut.waterDraftOffset,h=c-this.position.y,u=h>-.18;if(u){if(!this.wasInWater&&this.airbornePeakHeight>1.15){const V=Math.max(0,Math.min(1,(this.airbornePeakHeight-.7)/3.5));this.audio.playSplash(V),this.wake.emitSplashBurst(this.position,.7+V*.7),(y=(x=this.events).onWaterLanding)==null||y.call(x,V)}this.coyoteWaterTimer=ut.hopCoyoteWindow,this.airbornePeakHeight=0;const z=Math.max(0,h)*ut.buoyancySpring-this.velocity.y*ut.buoyancyDamping;this.velocity.y+=(z-ut.gravity*.35)*t,this.position.y<c-.8&&(this.position.y=c-.8,this.velocity.y=Math.max(0,this.velocity.y))}else this.coyoteWaterTimer=Math.max(0,this.coyoteWaterTimer-t),this.airbornePeakHeight=Math.max(this.airbornePeakHeight,this.position.y-l),this.velocity.y-=ut.gravity*ut.airborneGravityMul*t;if(this.wasInWater=u,this.lastWindEval=this.wind.evaluateBoatHeading(n),this.isAnchored){this.velocity.x*=1-Math.min(1,t*4.5),this.velocity.z*=1-Math.min(1,t*4.5),this.position.addScaledVector(this.velocity,t),this.horizontalSpeed=Math.hypot(this.velocity.x,this.velocity.z);const z=Math.atan2(s.height-i.height,4.5),V=Math.atan2(r.height-a.height,2.1);this.pitchRad=we.lerp(this.pitchRad,z,Math.min(1,t*5)),this.rollRad=we.lerp(this.rollRad,V,Math.min(1,t*5)),this.syncRigTransform();return}const d=this.speedMultiplier;if(this.surgeTimer>0)this.surgeTimer=Math.max(0,this.surgeTimer-t),this.surgeCharge=Math.max(0,Math.min(1,this.surgeTimer/ut.surgeDurationSec)),this.wasInCrosswind=!1;else{const z=this.lastWindEval.isCrosswindSweetSpot&&this.horizontalSpeed>3.5;z?(this.wasInCrosswind||(this.audio.playCrosswindChime(),(k=(L=this.events).onCrosswindEntered)==null||k.call(L)),this.surgeCharge=Math.min(1,this.surgeCharge+ut.surgeChargeRate*d*t)):this.surgeCharge=Math.max(0,this.surgeCharge-ut.surgePassiveDecay*t),this.wasInCrosswind=z}const f=Math.min(1,this.horizontalSpeed/10);let g=we.lerp(ut.minPivotTurnRateDeg,ut.rudderTurnRateDeg,f);u||(g*=.35);const _=-e.steer*g;this.yawVelDeg=we.lerp(this.yawVelDeg,_,Math.min(1,t*ut.turnResponsiveness)),this.yawRad+=we.degToRad(this.yawVelDeg*t);const m=this.velocity.x*n.x+this.velocity.z*n.z,p=this.velocity.x*this.tmpRight.x+this.velocity.z*this.tmpRight.z;if(u){let z=(this.isSurging?ut.surgeTopSpeed:ut.baseTopSpeed*Math.max(.4,this.lastWindEval.efficiency))*d;z*=we.lerp(.9,1.12,this.wind.intensityNorm);let V=0;if(this.isSurging||e.throttle>.05){let q=ut.sailAccelForce*Math.max(.5,this.lastWindEval.efficiency);this.isSurging&&(q*=1.9);const ne=Math.max(0,Math.min(1,1-m/Math.max(1,z)));V+=q*(.32+.68*ne)}else e.throttle<-.05?V+=m>1?-m*3.8:e.throttle*ut.reverseOarForce:V-=m*1.35;V-=m*ut.longitudinalDrag;const $=-p*ut.lateralKeelGrip;this.velocity.x+=(n.x*V+this.tmpRight.x*$)*t,this.velocity.z+=(n.z*V+this.tmpRight.z*$)*t}else this.velocity.x*=1-.08*t,this.velocity.z*=1-.08*t;this.position.addScaledVector(this.velocity,t),this.horizontalSpeed=Math.hypot(this.velocity.x,this.velocity.z);const M=Math.atan2(s.height-i.height,4.5),S=Math.atan2(r.height-a.height,2.1),v=-e.steer*ut.carvingBankAngleDeg*Math.min(1,this.horizontalSpeed/12);this.smoothedBankDeg=we.lerp(this.smoothedBankDeg,v,Math.min(1,t*5));const P=we.degToRad(ut.maxPitchDeg),A=we.degToRad(ut.maxRollDeg),E=u?we.clamp(M,-P,P):we.clamp(-this.velocity.y*.045,-P,P),C=we.clamp((u?S:0)+we.degToRad(this.smoothedBankDeg),-A,A);this.pitchRad=we.lerp(this.pitchRad,E,Math.min(1,t*6.5)),this.rollRad=we.lerp(this.rollRad,C,Math.min(1,t*6.5)),this.syncRigTransform()}updateVisuals(e,t,n){var d;const i=this.isAnchored?0:e.steer,s=i*36;this.smoothedRudderDeg=we.lerp(this.smoothedRudderDeg,s,Math.min(1,n*11)),this.rig.rudderPivot.rotation.y=we.degToRad(this.smoothedRudderDeg);const r=we.clamp(this.lastWindEval.signedAngleToWindDeg*.42,-48,48);this.smoothedSailYawDeg=we.lerp(this.smoothedSailYawDeg,r,Math.min(1,n*4.5)),this.rig.mastPivot.rotation.y=we.degToRad(this.smoothedSailYawDeg);const l=Math.atan2(this.wind.direction.x,this.wind.direction.z)-this.yawRad+Math.sin(t*12)*.14;this.rig.pennantPivot.rotation.y=l,this.rig.heroPivot.rotation.z=we.degToRad(-i*10),(d=this.rig.helmActor)==null||d.update(n);const c=this.lastWindEval.pointOfSail==="InIrons"||this.isAnchored,h=c?.08:we.lerp(.34,1.08,this.lastWindEval.efficiency)*(this.isSurging?1.25:1);this.smoothedBillow=we.lerp(this.smoothedBillow,h,Math.min(1,n*5));const u=this.rig.sailMaterial.uniforms;u.uTime.value=t,u.uBillowAmount.value=this.smoothedBillow,u.uFlutterAmount.value=c?.2:this.isSurging?.12:.055,u.uFlutterSpeed.value=c?16:this.isSurging?14:7.5,u.uSurgeGlow.value=this.isSurging?1.25:this.lastWindEval.isCrosswindSweetSpot?we.lerp(.35,.85,this.surgeCharge):this.surgeCharge*.22,this.wake.update(this.position,this.forward,this.speedNormalized,this.isSurging,this.isInWater,this.ocean,n),this.isAnchored||this.audio.updateTelemetry(this.speedNormalized,this.wind.intensityNorm,this.isSurging,!this.isInWater,!1)}performWaveHop(){var t,n;this.hopCooldownTimer=ut.hopCooldown,this.coyoteWaterTimer=0;const e=this.lastCrestFactor*ut.waveCrestBonusImpulse;this.velocity.y<0&&(this.velocity.y=0),this.velocity.y+=ut.waveHopImpulse+e,this.pitchRad=-.32,this.audio.playWaveHop(),this.wake.emitSplashBurst(this.position,.75),(n=(t=this.events).onWaveHop)==null||n.call(t)}activateSurge(){var n,i;const e=Math.max(0,Math.min(1,this.surgeCharge));this.surgeTimer=ut.surgeDurationSec*we.lerp(.55,1,e);const t=this.forward;this.velocity.x+=t.x*ut.surgeActivationImpulse,this.velocity.z+=t.z*ut.surgeActivationImpulse,this.audio.playSurgeActivate(),this.wake.emitSplashBurst(this.position,1.05),(i=(n=this.events).onSurgeActivated)==null||i.call(n)}syncRigTransform(){this.rig.root.position.copy(this.position),this.rig.root.rotation.order="YXZ",this.rig.root.rotation.set(this.pitchRad,this.yawRad,this.rollRad)}}const dn={waves:[{dirDeg:25,wavelength:34,amplitude:.65,steepness:.28,speed:1},{dirDeg:110,wavelength:21,amplitude:.35,steepness:.22,speed:1.15},{dirDeg:200,wavelength:11.5,amplitude:.16,steepness:.18,speed:1.35},{dirDeg:310,wavelength:6.8,amplitude:.08,steepness:.14,speed:1.6}],gridResolution:152,innerCellSize:1.6,horizonExtent:680,fogNear:240,fogFar:650};function v0(o,e){const t=new Ce;t.add(new ee(y0(),o));const n=new ee(new Et(.2,0),new Pe({color:B.surgeGold}));n.position.set(0,1.35,3.62),t.add(n);const i=new Ce;i.position.set(0,.32,-2.28),i.add(new ee(M0(),o)),t.add(i);const s=new Ce;s.position.set(0,.45,.35),s.add(new ee(S0(),o));const r=x0();s.add(new ee(w0(14,16),r)),t.add(s);const a=new Ce;a.position.set(0,5.15,.35),a.add(new ee(T0(),o)),t.add(a);const l=new Ce;l.position.set(0,.32,-1.48);const c=(e==null?void 0:e.createAnimatedActor("hero",1.52))??null;return c?(c.hideMeshesMatching(["crossbow","knife","throwable","bow","quiver","dagger"]),c.play("sit",!0),c.update(.016),l.add(c.root)):l.add(new ee(b0(),o)),t.add(l),{root:t,rudderPivot:i,mastPivot:s,pennantPivot:a,sailMaterial:r,heroPivot:l,helmActor:c}}function x0(){const e=new Oc().load("/textures/sail-crest.jpg");return e.colorSpace=bt,new an({side:yt,uniforms:{uTime:{value:0},uSailMap:{value:e},uBillowAmount:{value:.72},uFlutterAmount:{value:.06},uFlutterSpeed:{value:8},uSurgeGlow:{value:0},uSunDir:{value:bs.clone()},uSunColor:{value:B.sunWarm.clone()},uShadowColor:{value:B.shadowCobalt.clone()},uSurgeGlowColor:{value:B.surgeGold.clone()},uFogColor:{value:B.fogTint.clone()},uFogNear:{value:dn.fogNear},uFogFar:{value:dn.fogFar}},vertexShader:`
      attribute vec3 color;
      uniform float uTime;
      uniform float uBillowAmount;
      uniform float uFlutterAmount;
      uniform float uFlutterSpeed;

      varying vec3 vColor;
      varying vec3 vNormalWS;
      varying vec3 vPosWS;
      varying vec2 vUv;

      void main() {
        vColor = color;
        vUv = uv;

        vec3 pos = position;
        float verticalPin = sin(uv.y * 3.14159265);
        float horizPin = mix(0.55, 1.0, sin(uv.x * 3.14159265));
        float mask = verticalPin * horizPin;

        float flutter = sin(uTime * uFlutterSpeed + uv.x * 9.0 + uv.y * 5.0) * uFlutterAmount * (1.0 - uv.y * 0.7);
        float zOff = mask * uBillowAmount + flutter;
        pos.z += zOff;
        pos.x *= 1.0 - abs(zOff) * 0.045;

        vec3 dispNorm = normalize(normal + vec3((uv.x - 0.5) * uBillowAmount * 0.85, (uv.y - 0.5) * uBillowAmount * 0.95, 0.0));
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vPosWS = worldPos.xyz;
        vNormalWS = normalize(mat3(modelMatrix) * dispNorm);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform sampler2D uSailMap;
      uniform float uSurgeGlow;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uShadowColor;
      uniform vec3 uSurgeGlowColor;
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;

      varying vec3 vColor;
      varying vec3 vNormalWS;
      varying vec3 vPosWS;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormalWS);
        if (!gl_FrontFacing) n = -n;
        vec3 l = normalize(uSunDir);

        float ndotl = dot(n, l);
        float directBand = smoothstep(-0.08, 0.05, ndotl);
        float transmit = clamp(-ndotl, 0.0, 1.0) * 0.38;
        float lit = clamp(directBand + transmit, 0.0, 1.0);

        vec3 texCol = texture2D(uSailMap, vUv).rgb;
        vec3 shadowCol = texCol * mix(vec3(1.0), uShadowColor, 0.55);
        vec3 col = mix(shadowCol, texCol * uSunColor, lit);

        float edge = smoothstep(0.34, 0.49, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
        float pulse = 0.72 + 0.28 * sin(uTime * 10.0);
        col += uSurgeGlowColor * (uSurgeGlow * (0.20 + edge * 0.95) * pulse);

        float fogT = smoothstep(uFogNear, uFogFar, length(cameraPosition - vPosWS));
        col = mix(col, uFogColor, fogT);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function y0(){const o=[],e=[],t=(E,C,x,y)=>{o.push(E.x,E.y,E.z,C.x,C.y,C.z,x.x,x.y,x.z),e.push(y.r,y.g,y.b,y.r,y.g,y.b,y.r,y.g,y.b)},n=(E,C,x,y,L)=>{t(E,C,x,L),t(E,x,y,L)},i=[{z:-2.3,hw:.72,botY:-.25,deckY:.42,topY:.78},{z:-1.2,hw:1.08,botY:-.46,deckY:.34,topY:.68},{z:.2,hw:1.16,botY:-.5,deckY:.32,topY:.66},{z:1.45,hw:.84,botY:-.36,deckY:.38,topY:.8},{z:2.45,hw:.26,botY:-.02,deckY:.56,topY:1.08},{z:3.05,hw:.05,botY:.48,deckY:.88,topY:1.4}],s=B.sailCrimson,r=new J("#8E2121"),a=B.hullTrim;for(let E=0;E<i.length-1;E++){const C=i[E],x=i[E+1],y=new T(0,C.botY,C.z),L=new T(0,x.botY,x.z),k=new T(-C.hw*.86,we.lerp(C.botY,C.topY,.44),C.z),z=new T(-x.hw*.86,we.lerp(x.botY,x.topY,.44),x.z),V=new T(-C.hw,C.topY,C.z),$=new T(-x.hw,x.topY,x.z),q=new T(C.hw*.86,we.lerp(C.botY,C.topY,.44),C.z),ne=new T(x.hw*.86,we.lerp(x.botY,x.topY,.44),x.z),X=new T(C.hw,C.topY,C.z),ae=new T(x.hw,x.topY,x.z);n(y,L,z,k,r),n(k,z,$,V,s),n(y,q,ne,L,r),n(q,X,ae,ne,s);const de=new T(-C.hw*.8,C.deckY,C.z),ye=new T(-x.hw*.8,x.deckY,x.z),Ue=new T(C.hw*.8,C.deckY,C.z),rt=new T(x.hw*.8,x.deckY,x.z);n(de,ye,rt,Ue,a),n(V,de,ye,$,B.sailCream),n(X,ae,rt,Ue,B.sailCream);const Z=new T(-C.hw*.84,C.topY,C.z),ce=new T(-x.hw*.84,x.topY,x.z),Te=new T(C.hw*.84,C.topY,C.z),j=new T(x.hw*.84,x.topY,x.z);n(V,$,ce,Z,B.sailCream),n(Te,j,ae,X,B.sailCream)}const l=i[0],c=new T(0,l.botY,l.z),h=new T(-.72*.86,we.lerp(l.botY,l.topY,.44),l.z),u=new T(l.hw*.86,we.lerp(l.botY,l.topY,.44),l.z),d=new T(-.72,l.topY,l.z),f=new T(l.hw,l.topY,l.z);t(c,h,u,r),n(h,d,f,u,s);const g=new At;g.setAttribute("position",new ft(o,3)),g.setAttribute("color",new ft(e,3)),g.computeVertexNormals();const _=[g],m=new st(.16,.24,.95,7);m.rotateX(.32),m.translate(0,1.55,3.08),_.push(oe(m,s));const p=new Zt(.3,1);p.scale(.85,.85,1.35),p.translate(0,2.04,3.34),_.push(oe(p,s));const M=new Rt(.18,.62,6);M.rotateX(-.7),M.translate(0,2.26,3.08),_.push(oe(M,B.surgeGold));const S=new Rt(.24,.48,6);S.rotateX(Math.PI*.8),S.translate(0,1.72,3.36),_.push(oe(S,B.surgeGold));for(const E of[-.18,.18]){const C=new As(.075,6,6);C.translate(E,2.08,3.44),_.push(oe(C,B.runeCyan))}const v=new Ke(1.5,.1,.46);v.translate(0,.54,-1.65);const P=new Ke(1.75,.1,.38);P.translate(0,.5,.25);const A=new Ke(.12,.32,3.2);return A.translate(0,-.58,-.1),_.push(oe(v,B.hullTrim),oe(P,B.hullTrim),oe(A,B.hullKeel)),It(_)}function M0(){const o=new Ke(.1,1.15,.72);o.translate(0,-.45,-.42);const e=new st(.08,.08,.72,7);e.translate(0,.2,-.05);const t=new st(.05,.06,.96,7);return t.rotateX(Math.PI*.5),t.translate(0,.56,.48),It([oe(o,B.hullKeel),oe(e,B.hullCedar),oe(t,B.hullTrim)])}function S0(){const o=new st(.08,.13,4.75,8);o.translate(0,2.38,0);const e=new st(.19,.19,.15,8);e.translate(0,4.45,0);const t=new st(.06,.07,3.2,7);t.rotateZ(Math.PI*.5),t.translate(0,4.1,.14);const n=new st(.055,.065,2.9,7);return n.rotateZ(Math.PI*.5),n.translate(0,1.25,.14),It([oe(o,B.hullTrim),oe(e,B.surgeGold),oe(t,B.hullCedar),oe(n,B.hullCedar)])}function w0(o,e){const t=(o+1)*(e+1),n=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*2),r=new Float32Array(t*3);for(let c=0;c<=e;c++){const h=c/e,u=we.lerp(2.68,2.98,h),d=we.lerp(1.28,4.06,h);for(let f=0;f<=o;f++){const g=f/o,_=(g-.5)*u,m=c*(o+1)+f;n[m*3]=_,n[m*3+1]=d,n[m*3+2]=.16,i[m*3]=0,i[m*3+1]=0,i[m*3+2]=1,s[m*2]=g,s[m*2+1]=h;const p=g-.5,M=h-.52,S=Math.hypot(p,M),v=g<.08||g>.92||h<.08||h>.92,P=S<.19,A=S>=.22&&S<.3&&Math.sin(Math.atan2(M,p)*6)>.2,E=P?B.sailCrimson:A?B.surgeGold:v?B.sailCrimson:B.sailCream;r[m*3]=E.r,r[m*3+1]=E.g,r[m*3+2]=E.b}}const a=[];for(let c=0;c<e;c++)for(let h=0;h<o;h++){const u=c*(o+1)+h,d=u+1,f=u+(o+1),g=f+1;a.push(u,d,f,d,g,f)}const l=new At;return l.setAttribute("position",new xt(n,3)),l.setAttribute("normal",new xt(i,3)),l.setAttribute("uv",new xt(s,2)),l.setAttribute("color",new xt(r,3)),l.setIndex(a),l}function T0(){const o=new Rt(.16,1.55,4);return o.scale(.15,1,1),o.rotateX(Math.PI*.5),o.translate(0,0,.78),oe(o,B.sailCrimson)}function b0(){const o=new Rt(.32,.65,8);o.translate(0,.36,0);const e=new Zt(.26,1);e.translate(0,.84,.02);const t=new Rt(.3,.44,8);t.rotateX(-.35),t.translate(0,1.08,-.06);const n=new Rt(.16,.48,7);return n.rotateX(-1.1),n.translate(0,1.12,-.32),It([oe(o,B.heroTunic),oe(e,B.heroSkin),oe(t,B.heroTunic),oe(n,B.heroTunic)])}class E0{constructor(e=72){R(this,"group",new Ce);R(this,"puffs",[]);R(this,"spawnTimer",0);const t=new Tr(1,10);t.rotateX(-Math.PI/2);for(let n=0;n<e;n++){const i=new Pe({color:B.oceanFoam,transparent:!0,opacity:0,depthWrite:!1}),s=new ee(t,i);s.visible=!1,this.group.add(s),this.puffs.push({mesh:s,age:99,lifetime:1,baseScale:1,vx:0,vz:0,isSplashRing:!1})}}emitSplashBurst(e,t=1){for(let i=0;i<8;i++){const s=i/8*Math.PI*2+Math.random()*.3,r=(3.5+Math.random()*3)*t;this.spawnPuff(e.x+Math.cos(s)*1.1,e.z+Math.sin(s)*1.1,Math.cos(s)*r,Math.sin(s)*r,.95+t*.7,.75+Math.random()*.3,!0)}}update(e,t,n,i,s,r,a){if(s&&n>.08){const l=i?.042:we.lerp(.095,.052,n);if(this.spawnTimer+=a,this.spawnTimer>=l){this.spawnTimer=0;const c=-t.z,h=t.x,u=e.x-t.x*2.25,d=e.z-t.z*2.25,f=1.9+n*2.6,g=(.42+n*.36)*(i?1.18:1);this.spawnPuff(u-c*.92,d-h*.92,-c*f,-h*f,g,.85,!1),this.spawnPuff(u+c*.92,d+h*.92,c*f,h*f,g,.85,!1)}}for(let l=0;l<this.puffs.length;l++){const c=this.puffs[l];if(!c.mesh.visible)continue;if(c.age+=a,c.age>=c.lifetime){c.mesh.visible=!1;continue}const h=c.age/c.lifetime;c.mesh.position.x+=c.vx*a*(1-h*.6),c.mesh.position.z+=c.vz*a*(1-h*.6);const u=r.sample(c.mesh.position.x,c.mesh.position.z).height;c.mesh.position.y=u+.09;const d=c.baseScale*(c.isSplashRing?.7+h*1.6:.6+h*1.15);c.mesh.scale.set(d,1,d);const f=c.mesh.material;f.opacity=(1-h)*(1-h)*(c.isSplashRing?.72:.48)}}spawnPuff(e,t,n,i,s,r,a){let l=this.puffs[0];for(let c=0;c<this.puffs.length;c++){if(!this.puffs[c].mesh.visible){l=this.puffs[c];break}this.puffs[c].age>l.age&&(l=this.puffs[c])}l.mesh.visible=!0,l.mesh.position.set(e,.1,t),l.age=0,l.lifetime=r,l.baseScale=s,l.vx=n,l.vz=i,l.isSplashRing=a}}class A0{constructor(e){R(this,"yawOffsetRad",0);R(this,"pitchDeg",16.5);R(this,"timeSinceOrbit",10);R(this,"smoothedDist",9.5);R(this,"smoothedHeight",4.2);R(this,"smoothedFov",58);R(this,"smoothedPivot",new T);R(this,"smoothedCamPos",new T);R(this,"lookTarget",new T);R(this,"shakeTrauma",0);R(this,"initialized",!1);this.camera=e}blendFromCurrentCamera(){this.smoothedCamPos.copy(this.camera.position),this.yawOffsetRad=0,this.pitchDeg=16.5,this.initialized=!0}addShake(e){this.shakeTrauma=Math.min(1,this.shakeTrauma+e)}update(e,t,n,i,s,r){this.initialized||(this.smoothedPivot.copy(e.position),this.smoothedCamPos.copy(this.camera.position),this.initialized=!0),t.orbitActive&&(Math.abs(t.orbitDeltaX)>.001||Math.abs(t.orbitDeltaY)>.001)?(this.timeSinceOrbit=0,this.yawOffsetRad-=we.degToRad(t.orbitDeltaX),this.pitchDeg=we.clamp(this.pitchDeg+t.orbitDeltaY,8,42)):(this.timeSinceOrbit+=r,this.timeSinceOrbit>=1.6&&(this.yawOffsetRad=we.lerp(this.yawOffsetRad,0,Math.min(1,r*2.4)),this.pitchDeg=we.lerp(this.pitchDeg,16.5,Math.min(1,r*1.8))));const a=e.speedNormalized,l=e.isSurging,c=we.lerp(9.5,15.8,a)+(l?2.1:0),h=we.lerp(4.2,5.7,a),u=we.lerp(58,73,a)+(l?4.8:0);this.smoothedDist=we.lerp(this.smoothedDist,c,Math.min(1,r*3.8)),this.smoothedHeight=we.lerp(this.smoothedHeight,h,Math.min(1,r*4)),this.smoothedFov=we.lerp(this.smoothedFov,u,Math.min(1,r*4.5)),Math.abs(this.camera.fov-this.smoothedFov)>.02&&(this.camera.fov=this.smoothedFov,this.camera.updateProjectionMatrix()),this.smoothedPivot.x=we.lerp(this.smoothedPivot.x,e.position.x,Math.min(1,r*9)),this.smoothedPivot.z=we.lerp(this.smoothedPivot.z,e.position.z,Math.min(1,r*9)),this.smoothedPivot.y=we.lerp(this.smoothedPivot.y,e.position.y,Math.min(1,r*4.5));const d=e.yawRad+this.yawOffsetRad,f=we.degToRad(this.pitchDeg),g=Math.cos(f)*this.smoothedDist,_=Math.sin(f)*this.smoothedDist;let m=this.smoothedPivot.x-Math.sin(d)*g,p=this.smoothedPivot.z-Math.cos(d)*g,M=this.smoothedPivot.y+_+this.smoothedHeight*.28;const S=n.sample(m,p).height,v=i.sampleGround(m,p),P=v.onLand?Math.max(S+1.85,v.height+2.8):S+1.85;M=Math.max(M,P),this.smoothedCamPos.lerp(new T(m,M,p),Math.min(1,r*10.5));let A=this.smoothedCamPos.x,E=Math.max(this.smoothedCamPos.y,P),C=this.smoothedCamPos.z;if(this.shakeTrauma>.001){const L=this.shakeTrauma*this.shakeTrauma*.42;A+=Math.sin(s*41.3)*L,E+=Math.cos(s*37.7)*L,this.shakeTrauma=Math.max(0,this.shakeTrauma-r*2.2)}this.camera.position.set(A,E,C);const x=e.forward,y=3.2*(.6+a*.75);this.lookTarget.set(this.smoothedPivot.x+x.x*y,this.smoothedPivot.y+1.75,this.smoothedPivot.z+x.z*y),this.camera.lookAt(this.lookTarget)}}class R0{constructor(e=20){R(this,"group",new Ce);R(this,"streaks",[]);R(this,"side",new T);const t=C0();for(let n=0;n<e;n++){const i=new Pe({color:B.oceanFoam,transparent:!0,opacity:0,side:yt,depthWrite:!1}),s=new ee(t,i);this.group.add(s);const r={mesh:s,pos:new T,age:Math.random()*2.2,lifetime:1.5+Math.random()*1.1,speedMul:.85+Math.random()*.5,curlPhase:n*1.13};this.streaks.push(r),this.respawn(r,new T,new T(1,0,0),!0)}}update(e,t,n,i){const s=e.direction;this.side.set(-s.z,0,s.x);const r=e.speed*(i?2.4:1.65),a=Math.atan2(s.x,s.z);for(let l=0;l<this.streaks.length;l++){const c=this.streaks[l];c.age+=n,c.age>=c.lifetime&&this.respawn(c,t,s,!1);const h=c.age/c.lifetime,u=Math.sin(c.age*4.2+c.curlPhase)*1.6,d=Math.cos(c.age*3+c.curlPhase)*.45;c.pos.x+=(s.x*r*c.speedMul+this.side.x*u)*n,c.pos.y+=d*n,c.pos.z+=(s.z*r*c.speedMul+this.side.z*u)*n,c.mesh.position.copy(c.pos),c.mesh.rotation.set(0,a,Math.sin(c.age*3+c.curlPhase)*.25);const f=Math.sin(h*Math.PI),g=c.mesh.material;g.opacity=f*(i?.78:.62),g.color.copy(i?B.surgeGold:B.oceanFoam),c.mesh.scale.set(1.25,1,i?1.65:1.15)}}respawn(e,t,n,i){const s=-n.z,r=n.x,a=-34+Math.random()*44,l=(Math.random()-.5)*64,c=1.6+Math.random()*9.5;e.pos.set(t.x+n.x*a+s*l,c,t.z+n.z*a+r*l),e.age=i?Math.random()*e.lifetime:0,e.lifetime=1.4+Math.random()*1.2}}function C0(){const t=[],n=[];for(let s=0;s<=12;s++){const r=s/12,a=(r-.5)*6.2,l=Math.sin(r*Math.PI)*.19,c=Math.sin(r*Math.PI*2)*.24;t.push(-l,c,a,l,c,a)}for(let s=0;s<12;s++){const r=s*2,a=r+1,l=r+2,c=r+3;n.push(r,l,a,a,l,c)}const i=new At;return i.setAttribute("position",new ft(t,3)),i.setIndex(n),i}class P0{constructor(){R(this,"baseAzimuthDeg",78);R(this,"currentAzimuthDeg",78);R(this,"direction",new T(1,0,0));R(this,"speed",12);R(this,"intensityNorm",.7);this.update(0,0,0)}update(e,t,n){Math.abs(n)>.01&&(this.baseAzimuthDeg=(this.baseAzimuthDeg+n*75*t+360)%360);const i=Math.sin(e*.055)*14;this.currentAzimuthDeg=(this.baseAzimuthDeg+i+360)%360;const s=this.currentAzimuthDeg*Math.PI/180;this.direction.set(Math.sin(s),0,Math.cos(s)).normalize();const r=Math.sin(e*.28)*.6+Math.cos(e*.48)*.4;this.speed=Math.max(5,12+r*2.4),this.intensityNorm=Math.max(0,Math.min(1,(this.speed-4)/14))}evaluateBoatHeading(e){const t=e.x,n=e.z,i=Math.hypot(t,n)||1,s=t/i,r=n/i,a=this.direction.x,l=this.direction.z,c=Math.max(-1,Math.min(1,s*a+r*l)),h=r*a-s*l,u=Math.atan2(h,c)*180/Math.PI,d=Math.abs(u);if(d>=50&&d<=115){const g=Math.abs(d-82.5)/32.5;return{efficiency:1-.06*g*g,pointOfSail:"CrosswindSweetSpot",isCrosswindSweetSpot:!0,angleToWindDeg:d,signedAngleToWindDeg:u}}return d<50?{efficiency:.84+.1*(d/50),pointOfSail:"Downwind",isCrosswindSweetSpot:!1,angleToWindDeg:d,signedAngleToWindDeg:u}:d<=150?{efficiency:.92-.52*((d-115)/35),pointOfSail:"CloseHauled",isCrosswindSweetSpot:!1,angleToWindDeg:d,signedAngleToWindDeg:u}:{efficiency:.4-.16*((d-150)/30),pointOfSail:"InIrons",isCrosswindSweetSpot:!1,angleToWindDeg:d,signedAngleToWindDeg:u}}}class I0{constructor(e,t,n,i,s,r){R(this,"hudRoot");R(this,"compassCanvas");R(this,"compassCtx");R(this,"windCaption");R(this,"heartsEl");R(this,"questTextEl");R(this,"keyBadgeEl");R(this,"rupeeCountEl");R(this,"slimMeterEl");R(this,"meterTitleEl");R(this,"meterValueEl");R(this,"meterFillEl");R(this,"actionOrbEl");R(this,"actionKeyEl");R(this,"actionLabelEl");R(this,"toastEl");R(this,"bossBarEl");R(this,"bossNameEl");R(this,"bossFillEl");R(this,"mapModal");R(this,"chartCanvas");R(this,"warpList");R(this,"shopModal");R(this,"shopList");R(this,"controlsModal");R(this,"titleOverlay");R(this,"dialogueBox");R(this,"dialogueSpeaker");R(this,"dialogueRole");R(this,"dialogueText");R(this,"letterboxTop");R(this,"letterboxBottom");R(this,"popupLayer");R(this,"popups",[]);R(this,"tmpProj",new T);R(this,"dialogueQueue",[]);R(this,"toastTimer",0);R(this,"isMapOpen",!1);R(this,"isShopOpen",!1);R(this,"isControlsOpen",!1);R(this,"isTitleVisible",!0);var S,v,P,A,E,C;this.onStartVoyage=i,this.onWarpIsland=s,this.onPurchase=r;const a=document.createElement("div");a.className="hud-root hidden",a.innerHTML=`
      <div class="hud-row">
        <div class="zelda-top-left">
          <div id="hearts-row" class="hearts-row">♥♥♥♥♥</div>
          <div class="quest-line">
            <span class="quest-star">★</span>
            <span id="quest-text">Talk to Elder Maren on Outset Pier</span>
            <span id="dungeon-key-badge" class="dungeon-key-badge">🔑 <span id="key-count">0</span></span>
          </div>
        </div>

        <div class="zelda-top-right">
          <button id="map-toggle" class="hud-icon-btn" type="button">🗺 CHART [M]</button>
          <button id="help-toggle" class="hud-icon-btn" type="button">? [H]</button>
          <button id="audio-toggle" class="hud-icon-btn" type="button">🔊</button>
        </div>
      </div>

      <div class="hud-row hud-row-bottom">
        <div class="zelda-bottom-left">
          <div class="rupee-display">
            <svg class="rupee-icon" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg">
              <polygon points="12,1 22,9 22,23 12,31 2,23 2,9" fill="#2ee86c" stroke="#0e2240" stroke-width="2.5"/>
              <polygon points="12,5 18,11 18,21 12,27 6,21 6,11" fill="#8bffb0" opacity="0.55"/>
            </svg>
            <span id="rupee-count" class="rupee-count">0</span>
          </div>

          <div id="slim-meter" class="slim-meter">
            <div class="slim-meter-label">
              <span id="meter-title">SURGE</span>
              <span id="meter-value">0 KN</span>
            </div>
            <div class="slim-meter-track">
              <div id="meter-fill" class="slim-meter-fill"></div>
            </div>
          </div>
        </div>

        <div class="zelda-bottom-right">
          <div id="action-orb" class="action-orb">
            <span id="action-key" class="action-key">F</span>
            <span id="action-label">Talk</span>
          </div>

          <div class="wind-dial-wrap">
            <canvas id="wind-compass" class="compass-canvas" width="208" height="208"></canvas>
            <div id="wind-caption" class="wind-caption">WIND</div>
          </div>
        </div>
      </div>
    `;const l=document.createElement("div");l.className="toast-banner",l.id="hud-toast";const c=document.createElement("div");c.className="boss-bar",c.innerHTML=`
      <div id="boss-name" class="boss-name">LEVIATHAN OF THE WAKE</div>
      <div class="boss-track"><div id="boss-fill" class="boss-fill"></div></div>
    `;const h=document.createElement("div");h.className="map-modal",h.id="map-modal",h.innerHTML=`
      <div class="map-box">
        <div class="map-title">GREAT SEA CHART · WARP MELODY</div>
        <div class="map-sub">Ignite any island Wind Beacon to unlock instant Fast-Travel.</div>
        <canvas id="sea-chart-canvas" class="sea-chart-canvas" width="840" height="480"></canvas>
        <div id="warp-list" class="warp-list"></div>
        <button id="map-close" class="hud-icon-btn" type="button">CLOSE [M]</button>
      </div>
    `;const u=document.createElement("div");u.className="map-modal",u.id="shop-modal",u.innerHTML=`
      <div class="map-box">
        <div class="map-title">MINA'S HARBOR OUTFITTER</div>
        <div class="map-sub">Spend Rupees to strengthen your Hero &amp; Ship.</div>
        <div id="shop-list" class="warp-list"></div>
        <button id="shop-close" class="hud-icon-btn" type="button">LEAVE SHOP</button>
      </div>
    `;const d=document.createElement("div");d.className="map-modal",d.id="controls-modal",d.innerHTML=`
      <div class="map-box">
        <div class="map-title">CONTROLS</div>
        <div class="controls-grid">
          <div class="controls-col">
            <h4>ON FOOT &amp; DUNGEON</h4>
            <div><b>WASD</b> Run / Push Blocks</div>
            <div><b>SPACE</b> Jump · Hold to Paraglide</div>
            <div><b>LMB / J</b> 3-Hit Sword &amp; Smash Pots</div>
            <div><b>RMB / K</b> Shield Parry (Slow-Mo Counter!)</div>
            <div><b>TAB</b> Z-Targeting Lock-On</div>
            <div><b>SHIFT</b> Dodge Roll / Side-Hop</div>
            <div><b>G</b> Grapple Ring · <b>F</b> Interact</div>
          </div>
          <div class="controls-col">
            <h4>SAILING BOREAS</h4>
            <div><b>W / S</b> Unfurl Sail / Brake</div>
            <div><b>A / D</b> Steer Rudder</div>
            <div><b>Q / E</b> Shift Wind Direction</div>
            <div><b>SHIFT</b> Crosswind Surge Boost</div>
            <div><b>SPACE</b> Wave Hop</div>
            <div><b>LMB</b> Fire Cannon · <b>R</b> Sonar Ping</div>
            <div><b>F</b> Disembark / Salvage · <b>M</b> Sea Chart</div>
          </div>
        </div>
        <button id="controls-close" class="hud-icon-btn" type="button">CLOSE [H]</button>
      </div>
    `;const f=document.createElement("div");f.className="title-overlay",f.id="title-overlay",f.innerHTML=`
      <div class="title-logo">WINDWAKE</div>
      <div class="title-tagline">THE SONG OF THE THREE WINDS</div>
      <div class="title-buttons">
        ${n?'<button id="btn-continue" class="title-cta" type="button">CONTINUE VOYAGE</button>':""}
        <button id="btn-start" class="title-cta ${n?"secondary":""}" type="button">${n?"NEW VOYAGE":"BEGIN VOYAGE"}</button>
      </div>
    `;const g=document.createElement("div");g.className="dialogue-box",g.id="dialogue-box",g.innerHTML=`
      <div class="dialogue-header">
        <span id="dlg-speaker" class="dialogue-speaker"></span>
        <span id="dlg-role" class="dialogue-role"></span>
      </div>
      <div id="dlg-text" class="dialogue-text"></div>
      <div class="dialogue-hint">[SPACE / F / CLICK] ▸</div>
    `;const _=document.createElement("div");_.className="letterbox-bar top",_.id="z-letterbox-top";const m=document.createElement("div");m.className="letterbox-bar bottom",m.id="z-letterbox-bottom";const p=document.createElement("div");p.className="world-popup-layer",p.id="world-popup-layer",e.append(_,m,p,a,l,c,h,u,d,g,f),this.hudRoot=a,this.compassCanvas=a.querySelector("#wind-compass"),this.compassCtx=this.compassCanvas.getContext("2d"),this.windCaption=a.querySelector("#wind-caption"),this.heartsEl=a.querySelector("#hearts-row"),this.questTextEl=a.querySelector("#quest-text"),this.keyBadgeEl=a.querySelector("#dungeon-key-badge"),this.rupeeCountEl=a.querySelector("#rupee-count"),this.slimMeterEl=a.querySelector("#slim-meter"),this.meterTitleEl=a.querySelector("#meter-title"),this.meterValueEl=a.querySelector("#meter-value"),this.meterFillEl=a.querySelector("#meter-fill"),this.actionOrbEl=a.querySelector("#action-orb"),this.actionKeyEl=a.querySelector("#action-key"),this.actionLabelEl=a.querySelector("#action-label"),this.toastEl=l,this.bossBarEl=c,this.bossNameEl=c.querySelector("#boss-name"),this.bossFillEl=c.querySelector("#boss-fill"),this.mapModal=h,this.chartCanvas=h.querySelector("#sea-chart-canvas"),this.warpList=h.querySelector("#warp-list"),this.shopModal=u,this.shopList=u.querySelector("#shop-list"),this.controlsModal=d,this.titleOverlay=f,this.dialogueBox=g,this.dialogueSpeaker=g.querySelector("#dlg-speaker"),this.dialogueRole=g.querySelector("#dlg-role"),this.dialogueText=g.querySelector("#dlg-text"),this.letterboxTop=_,this.letterboxBottom=m,this.popupLayer=p,g.addEventListener("click",()=>{t.playCrosswindChime(),this.advanceDialogue()});const M=a.querySelector("#audio-toggle");M.addEventListener("click",()=>{t.unlock(),t.setMuted(!t.isMuted),M.textContent=t.isMuted?"🔇":"🔊"}),(S=a.querySelector("#help-toggle"))==null||S.addEventListener("click",()=>this.toggleControls()),(v=d.querySelector("#controls-close"))==null||v.addEventListener("click",()=>this.closeControls()),(P=h.querySelector("#map-close"))==null||P.addEventListener("click",()=>this.closeMap()),(A=u.querySelector("#shop-close"))==null||A.addEventListener("click",()=>this.closeShop()),window.addEventListener("keydown",x=>{x.code==="KeyH"&&!this.isTitleVisible&&!this.isDialogueOpen&&this.toggleControls()}),(E=f.querySelector("#btn-continue"))==null||E.addEventListener("click",()=>{t.unlock(),this.hideTitle(),this.onStartVoyage(!0)}),(C=f.querySelector("#btn-start"))==null||C.addEventListener("click",()=>{t.unlock(),this.hideTitle(),this.onStartVoyage(!1)})}get isDialogueOpen(){return this.dialogueQueue.length>0}get isAnyModalOpen(){return this.isMapOpen||this.isShopOpen||this.isControlsOpen}startDialogue(e){e.length!==0&&(this.dialogueQueue=[...e],this.hudRoot.classList.add("hidden"),this.renderCurrentDialogue())}advanceDialogue(){this.dialogueQueue.length!==0&&(this.dialogueQueue.shift(),this.dialogueQueue.length===0?(this.dialogueBox.classList.remove("visible"),this.isTitleVisible||this.hudRoot.classList.remove("hidden")):this.renderCurrentDialogue())}renderCurrentDialogue(){const e=this.dialogueQueue[0];this.dialogueSpeaker.textContent=e.speaker,this.dialogueRole.textContent=e.role,this.dialogueText.textContent=e.text,this.dialogueBox.classList.add("visible")}hideTitle(){this.isTitleVisible=!1,this.titleOverlay.classList.add("hidden"),this.hudRoot.classList.remove("hidden")}toggleControls(){this.isControlsOpen?this.closeControls():(this.closeMap(),this.closeShop(),this.isControlsOpen=!0,this.controlsModal.classList.add("open"))}closeControls(){this.isControlsOpen=!1,this.controlsModal.classList.remove("open")}toggleMap(e){this.isMapOpen?this.closeMap():this.openMap(e)}openMap(e){this.closeShop(),this.closeControls(),this.isMapOpen=!0,this.mapModal.classList.add("open"),this.drawSeaChart(e),this.warpList.innerHTML="";for(const t of e.islands){const n=document.createElement("div");n.className="warp-item",n.innerHTML=`
        <div>
          <div style="font-weight:800;font-size:13px">${t.name} <span style="opacity:0.65;font-weight:500">· ${t.subtitle}</span></div>
          <div style="font-size:11px;color:${t.warpUnlocked?"#2EE6D6":"rgba(255,248,231,0.62)"}">
            ${t.warpUnlocked?"★ Wind Beacon Lit — Warp Ready":"Unlit — Ignite Wind Beacon"}
          </div>
        </div>
      `;const i=document.createElement("button");i.className="warp-btn",i.textContent=t.warpUnlocked?"WARP":"LOCKED",i.disabled=!t.warpUnlocked,i.addEventListener("click",()=>{this.closeMap(),this.onWarpIsland(t)}),n.appendChild(i),this.warpList.appendChild(n)}}closeMap(){this.isMapOpen=!1,this.mapModal.classList.remove("open")}openShop(e){this.closeMap(),this.closeControls(),this.isShopOpen=!0,this.shopModal.classList.add("open"),this.renderShopItems(e)}renderShopItems(e){this.shopList.innerHTML="";const t=e.data,n=[{id:"heart",name:`Heart Container (${t.upgrades.extraHearts}/3)`,desc:"+1 Max Heart & Full Heal",cost:150,owned:t.upgrades.extraHearts>=3},{id:"blade",name:"Gale-Forged Blade",desc:"+65% Sword Combo & Counter Damage",cost:220,owned:t.upgrades.galeBlade},{id:"sail",name:"Swift Sail",desc:"+22% Sailing Speed & Crosswind Charge",cost:250,owned:t.upgrades.swiftSail},{id:"cannon",name:"Heavy Brass Cannon",desc:"2x Boat Cannon Damage vs Bosses",cost:200,owned:t.upgrades.heavyCannon}];for(const i of n){const s=document.createElement("div");s.className="warp-item",s.innerHTML=`
        <div>
          <div style="font-weight:800;font-size:13px">${i.name}</div>
          <div style="font-size:11px;color:rgba(255,248,231,0.74)">${i.desc}</div>
        </div>
      `;const r=document.createElement("button");r.className="warp-btn",r.textContent=i.owned?"OWNED":`${i.cost} G`,r.disabled=i.owned||t.gold<i.cost,r.addEventListener("click",()=>{this.onPurchase(i.id),this.renderShopItems(e)}),s.appendChild(r),this.shopList.appendChild(s)}}closeShop(){this.isShopOpen=!1,this.shopModal.classList.remove("open")}showToast(e,t=1.5){this.toastEl.textContent=e,this.toastEl.classList.add("visible"),this.toastTimer=t}spawnWorldPopup(e,t,n="dmg"){const i=document.createElement("div");i.className=`world-popup ${n}`,i.textContent=t,this.popupLayer.appendChild(i),this.popups.push({el:i,worldPos:e.clone(),age:0,maxAge:n==="parry"||n==="crit"?1:.8})}updateWorldPopups(e,t){const n=window.innerWidth,i=window.innerHeight;for(let s=this.popups.length-1;s>=0;s--){const r=this.popups[s];if(r.age+=t,r.age>=r.maxAge){r.el.remove(),this.popups.splice(s,1);continue}if(r.worldPos.y+=t*1.65,this.tmpProj.copy(r.worldPos).project(e),this.tmpProj.z>1){r.el.style.opacity="0";continue}const a=(this.tmpProj.x*.5+.5)*n,l=(-this.tmpProj.y*.5+.5)*i,c=r.age/r.maxAge,h=c<.16?.75+c/.16*.4:1.15-(c-.16)*.25;r.el.style.left=`${a.toFixed(1)}px`,r.el.style.top=`${l.toFixed(1)}px`,r.el.style.opacity=`${Math.max(0,1-Math.pow(c,1.8)).toFixed(2)}`,r.el.style.transform=`translate(-50%, -50%) scale(${h.toFixed(2)})`}}update(e,t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.toastEl.classList.remove("visible"));const n=e.mode==="OnFoot"&&e.isLockedOn&&!this.isDialogueOpen&&!this.isTitleVisible;this.letterboxTop.classList.toggle("active",n),this.letterboxBottom.classList.toggle("active",n),this.heartsEl.textContent="♥".repeat(e.hearts)+"♡".repeat(Math.max(0,e.maxHearts-e.hearts)),this.questTextEl.textContent=e.activeQuestText,this.rupeeCountEl.textContent=`${e.gold}`,this.keyBadgeEl.classList.toggle("visible",e.smallKeys>0);const i=this.keyBadgeEl.querySelector("#key-count");if(i&&(i.textContent=`${e.smallKeys}`),this.bossBarEl.classList.toggle("visible",e.showBossBar),this.bossNameEl.textContent=e.bossName,this.bossFillEl.style.width=`${Math.max(0,Math.min(100,e.bossHpRatio*100)).toFixed(1)}%`,e.actionLabel?(this.actionKeyEl.textContent=e.actionKey,this.actionLabelEl.textContent=e.actionLabel,this.actionOrbEl.classList.toggle("gold",!!e.actionGold),this.actionOrbEl.classList.add("visible")):this.actionOrbEl.classList.remove("visible"),e.mode==="Sailing")this.slimMeterEl.classList.add("active"),this.meterTitleEl.textContent=e.isSurging?"SURGING!":e.canActivateSurge?"SHIFT · SURGE":"SURGE",this.meterValueEl.textContent=`${(e.metersPerSec*1.94384).toFixed(0)} KN`,this.meterFillEl.style.width=`${Math.max(0,Math.min(100,e.surgeCharge*100)).toFixed(1)}%`,this.meterFillEl.classList.toggle("ready",e.isSurging||e.canActivateSurge);else{const s=e.isGliding||e.stamina<.98||e.isCounterReady;this.slimMeterEl.classList.toggle("active",s),this.meterTitleEl.textContent=e.isCounterReady?"COUNTER!":"STAMINA",this.meterValueEl.textContent=e.isGliding?"GLIDE":"",this.meterFillEl.style.width=`${(e.stamina*100).toFixed(1)}%`,this.meterFillEl.classList.toggle("ready",e.isCounterReady)}this.windCaption.classList.toggle("sweet",e.mode==="Sailing"&&e.isSweetSpot),this.windCaption.textContent=e.mode==="Sailing"?e.isSweetSpot?"CROSSWIND ★":e.pointOfSail==="InIrons"?"HEADWIND":"SAIL WIND":e.dayLabel,this.drawCompassAndRadar(e)}drawSeaChart(e){const t=this.chartCanvas.getContext("2d");if(!t)return;const n=this.chartCanvas.width,i=this.chartCanvas.height;t.fillStyle="#0D274D",t.fillRect(0,0,n,i),t.strokeStyle="rgba(181, 235, 253, 0.14)",t.lineWidth=1.5;for(let c=1;c<6;c++)t.beginPath(),t.moveTo(n/6*c,0),t.lineTo(n/6*c,i),t.stroke();for(let c=1;c<4;c++)t.beginPath(),t.moveTo(0,i/4*c),t.lineTo(n,i/4*c),t.stroke();const s=c=>n*.5+c/460*(n*.44),r=c=>i*.62-(c-110)/480*(i*.48);for(const c of e.watchtowers)t.fillStyle="#E53D3D",t.fillRect(s(c.x)-5,r(c.z)-5,10,10);e.serpentAlive&&(t.beginPath(),t.arc(s(e.serpentX),r(e.serpentZ),13,0,Math.PI*2),t.strokeStyle="#FF8B2E",t.lineWidth=3,t.stroke(),t.fillStyle="#FF8B2E",t.font="bold 14px sans-serif",t.fillText("LEVIATHAN",s(e.serpentX)+16,r(e.serpentZ)+5));for(const c of e.islands){const h=s(c.center.x),u=r(c.center.z);t.beginPath(),t.arc(h,u,16,0,Math.PI*2),t.fillStyle=c.style==="basalt"?"#C95A3A":c.warpUnlocked?"#2ED3C6":"#47BD61",t.fill(),t.strokeStyle=c.warpUnlocked?"#FFD147":"#FFF5E1",t.lineWidth=2.5,t.stroke(),t.fillStyle="#FFF5E1",t.font="bold 15px sans-serif",t.fillText(c.name,h+20,u+5)}const a=s(e.playerX),l=r(e.playerZ);t.beginPath(),t.arc(a,l,8,0,Math.PI*2),t.fillStyle="#FFD147",t.fill(),t.strokeStyle="#102442",t.lineWidth=3,t.stroke()}drawCompassAndRadar(e){const t=this.compassCtx,n=this.compassCanvas.width,i=this.compassCanvas.height,s=n*.5,r=i*.5,a=n*.43,l=Math.PI/180;t.clearRect(0,0,n,i),t.beginPath(),t.arc(s,r,a,0,Math.PI*2),t.fillStyle="rgba(12, 30, 58, 0.56)",t.fill();const c=(e.windRelDeg-90)*l;t.strokeStyle=e.isSurging?"#FFD147":e.isSweetSpot?"rgba(255, 212, 77, 0.92)":"rgba(46, 230, 214, 0.42)",t.lineWidth=8,t.lineCap="butt",t.beginPath(),t.arc(s,r,a-6,c+50*l,c+115*l),t.stroke(),t.beginPath(),t.arc(s,r,a-6,c-115*l,c-50*l),t.stroke();const h=540,u=Math.cos(e.camYawRad),d=Math.sin(e.camYawRad);for(const q of e.radarBlips){const ne=q.dx*d+q.dz*u;let ae=(-q.dx*u+q.dz*d)/h,de=-ne/h;const ye=Math.hypot(ae,de);ye>.84&&(ae=ae/ye*.84,de=de/ye*.84),t.beginPath(),t.arc(s+ae*a,r+de*a,q.size*.82,0,Math.PI*2),t.fillStyle=q.color,t.fill()}t.beginPath(),t.arc(s,r,a,0,Math.PI*2),t.strokeStyle=e.isSweetSpot?"#FFD44D":"rgba(255, 248, 231, 0.78)",t.lineWidth=3.5,t.stroke();const f=e.windRelDeg*l,g=Math.sin(f),_=-Math.cos(f),m=Math.cos(f),p=Math.sin(f),M=s+g*(a*.68),S=r+_*(a*.68),v=s-g*(a*.34),P=r-_*(a*.34),A=M-g*18,E=S-_*18,C=e.isSurging?"#FFD147":"#FF4757";t.strokeStyle=C,t.lineWidth=5,t.lineCap="round",t.beginPath(),t.moveTo(v,P),t.lineTo(A,E),t.stroke(),t.fillStyle=C,t.beginPath(),t.moveTo(M,S),t.lineTo(A+m*10,E+p*10),t.lineTo(A-m*10,E-p*10),t.closePath(),t.fill();const x=e.boatRelDeg*l,y=Math.sin(x),L=-Math.cos(x),k=Math.cos(x),z=Math.sin(x),V=s+y*15,$=r+L*15;t.strokeStyle="#FFF8E7",t.lineWidth=4,t.lineJoin="round",t.beginPath(),t.moveTo(V-y*15-k*9,$-L*15-z*9),t.lineTo(V,$),t.lineTo(V-y*15+k*9,$-L*15+z*9),t.stroke()}}function Kl(o,e){if(e===Fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===$o||e===_c){let t=o.getIndex();if(t===null){const r=[],a=o.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);o.setIndex(r),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const n=t.count-2,i=[];if(e===$o)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=o.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class D0 extends ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new O0(t)}),this.register(function(t){return new B0(t)}),this.register(function(t){return new q0(t)}),this.register(function(t){return new K0(t)}),this.register(function(t){return new j0(t)}),this.register(function(t){return new z0(t)}),this.register(function(t){return new G0(t)}),this.register(function(t){return new H0(t)}),this.register(function(t){return new V0(t)}),this.register(function(t){return new U0(t)}),this.register(function(t){return new W0(t)}),this.register(function(t){return new k0(t)}),this.register(function(t){return new Y0(t)}),this.register(function(t){return new X0(t)}),this.register(function(t){return new F0(t)}),this.register(function(t){return new Z0(t)}),this.register(function(t){return new $0(t)})}load(e,t,n,i){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=xs.extractUrlBase(e);r=xs.resolveURL(c,this.path)}else r=xs.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Uc(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const r={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xc){try{r[et.KHR_BINARY_GLTF]=new J0(e)}catch(u){i&&i(u);return}s=JSON.parse(r[et.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new u_(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:r[u]=new N0;break;case et.KHR_DRACO_MESH_COMPRESSION:r[u]=new Q0(s,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:r[u]=new e_;break;case et.KHR_MESH_QUANTIZATION:r[u]=new t_;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function L0(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class F0{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new J(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],qt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bc(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new od(h),c.distance=u;break;case"spot":c=new sd(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,On(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class N0{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Pe}extendParams(e,t,n){const i=[];e.color=new J(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],qt),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,bt))}return Promise.all(i)}}class U0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class O0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(a,a)}return Promise.all(s)}}class B0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class k0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class z0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,bt)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class G0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class H0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(a[0],a[1],a[2],qt),Promise.all(s)}}class V0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class W0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(a[0],a[1],a[2],qt),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,bt)),Promise.all(s)}}class X0{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class Y0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class q0{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class K0{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class j0{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Z0{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class $0{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==on.TRIANGLES&&c.mode!==on.TRIANGLE_STRIP&&c.mode!==on.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Ye,m=new T,p=new _n,M=new T(1,1,1),S=new ta(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),S.setMatrixAt(v,_.compose(m,p,M));for(const v in l)if(v==="_COLOR_0"){const P=l[v];S.instanceColor=new ea(P.array,P.itemSize,P.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Mt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Xc="glTF",fs=12,jl={JSON:1313821514,BIN:5130562};class J0{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,fs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-fs,s=new DataView(e,fs);let r=0;for(;r<i;){const a=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===jl.JSON){const c=new Uint8Array(e,fs+r,a);this.content=n.decode(c)}else if(l===jl.BIN){const c=fs+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Q0{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const u=ra[h]||h.toLowerCase();a[u]=r[h]}for(const h in e.attributes){const u=ra[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Gi[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,qt,d)})})}}class e_{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class t_{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class Yc extends Rs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,M=1-m,S=p-d+u;for(let v=0;v!==a;v++){const P=r[_+v+a],A=r[_+v+l]*h,E=r[g+v+a],C=r[g+v]*h;s[v]=M*P+S*A+m*E+p*C}return s}}const n_=new _n;class i_ extends Yc{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return n_.fromArray(s).normalize().toArray(s),s}}const on={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Gi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zl={9728:Dt,9729:en,9984:oc,9985:or,9986:ms,9987:Bn},$l={33071:Zn,33648:fr,10497:Tn},ho={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ra={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Kn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},s_={CUBICSPLINE:void 0,LINEAR:Ss,STEP:Ms},uo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function r_(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new wa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wn})),o.DefaultMaterial}function li(o,e,t){for(const n in t.extensions)o[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function On(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o_(o,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(o);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):o.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):o.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):o.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(o.morphAttributes.position=h),i&&(o.morphAttributes.normal=u),s&&(o.morphAttributes.color=d),o.morphTargetsRelative=!0,o})}function a_(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)o.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l_(o){let e;const t=o.extensions&&o.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fo(t.attributes):e=o.indices+":"+fo(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,i=o.targets.length;n<i;n++)e+=":"+fo(o.targets[n]);return e}function fo(o){let e="";const t=Object.keys(o).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+o[t[n]]+";";return e}function oa(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function c_(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const h_=new Ye;class u_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new L0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new Oc(this.options.manager):this.textureLoader=new ld(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Uc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return li(s,a,i),On(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,r){n.load(xs.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=ho[i.type],a=Gi[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new xt(c,r,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){const a=r[0],l=ho[i.type],c=Gi[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let S=t.cache.get(M);S||(_=new c(a,p*f,i.count*f/h),S=new Fu(_,f/h),t.cache.add(M,S)),m=new va(S,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new xt(_,l,g);if(i.sparse!==void 0){const p=ho.SCALAR,M=Gi[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,P=new M(r[1],S,i.sparse.count*p),A=new c(r[2],v,i.sparse.count*l);a!==null&&(m=new xt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,C=P.length;E<C;E++){const x=P[E];if(m.setX(x,A[E*l]),l>=2&&m.setY(x,A[E*l+1]),l>=3&&m.setZ(x,A[E*l+2]),l>=4&&m.setW(x,A[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,r=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[r.sampler]||{};return h.magFilter=Zl[d.magFilter]||en,h.minFilter=Zl[d.minFilter]||Bn,h.wrapS=$l[d.wrapS]||Tn,h.wrapT=$l[d.wrapT]||Tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dt&&h.minFilter!==en,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=i.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Lt(_);m.needsUpdate=!0,d(m)}),t.load(xs.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),On(u,r),u.userData.mimeType=r.mimeType||c_(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[et.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(r);r=s.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Pc,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ma,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return wa}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let r;const a={},l=s.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const u=i[et.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new J(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,bt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=yt);const h=s.alphaMode||uo.OPAQUE;if(h===uo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===uo.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Pe&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ve(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==Pe&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Pe){const u=s.emissiveFactor;a.emissive=new J().setRGB(u[0],u[1],u[2],qt)}return s.emissiveTexture!==void 0&&r!==Pe&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,bt)),Promise.all(c).then(function(){const u=new r(a);return s.name&&(u.name=s.name),On(u,s),t.associations.set(u,{materials:e}),s.extensions&&li(i,u,s),u})}createUniqueName(e){const t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Jl(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=l_(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Jl(new At,c,t),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?r_(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=r[f];let p;const M=c[f];if(m.mode===on.TRIANGLES||m.mode===on.TRIANGLE_STRIP||m.mode===on.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Qo(_,M):new ee(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===on.TRIANGLE_STRIP?p.geometry=Kl(p.geometry,_c):m.mode===on.TRIANGLE_FAN&&(p.geometry=Kl(p.geometry,$o));else if(m.mode===on.LINES)p=new zu(_,M);else if(m.mode===on.LINE_STRIP)p=new wr(_,M);else if(m.mode===on.LINE_LOOP)p=new Gu(_,M);else if(m.mode===on.POINTS)p=new Hu(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&a_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),On(p,s),m.extensions&&li(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&li(i,u[0],s),u[0];const d=new Ce;s.extensions&&li(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(we.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ba(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),On(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){a.push(u);const d=new Ye;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xa(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(r.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(_))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let M=0,S=d.length;M<S;M++){const v=d[M],P=f[M],A=g[M],E=_[M],C=m[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const x=n._createAnimationTracks(v,P,A,E,C);if(x)for(let y=0;y<x.length;y++)p.push(x[y])}return new ia(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,h_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Cc:c.length>1?h=new Ce:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=r),On(h,s),s.extensions&&li(n,h,s),s.matrix!==void 0){const u=new Ye;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Ce;n.name&&(s.name=i.createUniqueName(n.name)),On(s,n),n.extensions&&li(t,s,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof vn||d instanceof Lt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const r=[],a=e.name?e.name:e.uuid,l=[];Kn[s.path]===Kn.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Kn[s.path]){case Kn.weights:c=Zi;break;case Kn.rotation:c=$i;break;case Kn.position:case Kn.scale:c=Ji;break;default:switch(n.itemSize){case 1:c=Zi;break;case 2:case 3:default:c=Ji;break}break}const h=i.interpolation!==void 0?s_[i.interpolation]:Ss,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+Kn[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=oa(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof $i?i_:Yc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function d_(o,e,t){const n=e.attributes,i=new tn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),a.normalized){const h=oa(Gi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new T,l=new T;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=oa(Gi[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}o.boundingBox=i;const r=new En;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,o.boundingSphere=r}function Jl(o,e,t){const n=e.attributes,i=[];function s(r,a){return t.getDependency("accessor",r).then(function(l){o.setAttribute(a,l)})}for(const r in n){const a=ra[r]||r.toLowerCase();a in o.attributes||i.push(s(n[r],a))}if(e.indices!==void 0&&!o.index){const r=t.getDependency("accessor",e.indices).then(function(a){o.setIndex(a)});i.push(r)}return it.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),On(o,e),d_(o,e,t),Promise.all(i).then(function(){return e.targets!==void 0?o_(o,e.targets,t):o})}function f_(o){const e=new Map,t=new Map,n=o.clone();return qc(o,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,r=e.get(i),a=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function qc(o,e,t){t(o,e);for(let n=0;n<o.children.length;n++)qc(o.children[n],e.children[n],t)}const Ql={hero:"/models/hero.glb",elder:"/models/elder.glb",enemy_charger:"/models/enemy_charger.glb",enemy_mage:"/models/enemy_mage.glb",boss_knight:"/models/boss_knight.glb",sword:"/models/weapons/sword_1handed.gltf",shield:"/models/weapons/shield_badge_color.gltf",chest_gold:"/models/chest_gold.glb",pillar:"/models/pillar.glb",arch:"/models/arch.glb",rubble:"/models/rubble.glb",torch:"/models/torch.glb",banner_red:"/models/banner_red.glb",home_red:"/models/medieval/home_red.gltf",home_blue:"/models/medieval/home_blue.gltf",market:"/models/medieval/market.gltf",tower:"/models/medieval/tower.gltf",rock_a:"/models/medieval/rock_a.gltf",tree_a:"/models/medieval/tree_a.gltf"};class p_{constructor(e,t,n){R(this,"root");R(this,"mixer");R(this,"actions",new Map);R(this,"currentAnim",null);this.root=new Ce;const s=new tn().setFromObject(e).getSize(new T),r=n/Math.max(.1,s.y);e.scale.setScalar(r);const a=new tn().setFromObject(e);e.position.y-=a.min.y,e.traverse(u=>{u instanceof ee&&(u.castShadow=!0,u.receiveShadow=!0)}),this.root.add(e),this.mixer=new Sd(e);const l=u=>{for(const d of u){const f=t.find(g=>g.name.toLowerCase().includes(d));if(f)return f}return t[0]},c={idle:["idle","cheer","breathing"],run:["running_a","running_b","run","walking_a","walk"],strafe_left:["running_strafe_left","running_a","walk"],strafe_right:["running_strafe_right","running_a","walk"],walk_back:["walking_backwards","walking_a","run"],jump:["jump_idle","jump_full","jump"],attack:["1h_melee_attack_slice_diagonal","1h_melee_attack_chop","melee_attack","spellcast_shoot","attack"],attack2:["1h_melee_attack_slice_horizontal","1h_melee_attack_slice_diagonal","melee_attack","attack"],attack3:["1h_melee_attack_chop","2h_melee_attack_spin","1h_melee_attack_slice_diagonal","melee_attack","attack"],block:["blocking","block","shield"],dodge:["dodge_forward","dodge","roll"],dodge_back:["dodge_backward","dodge_forward","dodge"],dodge_left:["dodge_left","dodge_forward","dodge"],dodge_right:["dodge_right","dodge_forward","dodge"],sit:["sit_chair_idle","sit_floor_idle","idle"],hit:["hit_a","hit_b","hit"],death:["death_a","death_b","death"]},h=new Set(["attack","attack2","attack3","dodge","dodge_back","dodge_left","dodge_right","hit","death"]);Object.keys(c).forEach(u=>{const d=l(c[u]);if(d){const f=this.mixer.clipAction(d);h.has(u)&&(f.setLoop(gc,1),f.clampWhenFinished=u==="death"),this.actions.set(u,f)}}),this.play("idle",!0),this.mixer.update(.016)}play(e,t=!1,n=!1){const i=this.actions.get(e);if(!i||this.currentAnim===e&&!n)return;const s=this.currentAnim?this.actions.get(this.currentAnim):void 0;i.reset(),i.enabled=!0,i.play(),s&&s!==i&&!t?s.crossFadeTo(i,.12,!1):s&&s!==i&&s.stop(),this.currentAnim=e}update(e){this.mixer.update(e)}findBone(e){const t=r=>r.toLowerCase().replace(/[._\s-]/g,""),n=t(e);let i=null,s=null;return this.root.traverse(r=>{if(s)return;const a=t(r.name);a===n?s=r:!i&&a.includes(n)&&(i=r)}),s??i}hideMeshesMatching(e){const t=e.map(n=>n.toLowerCase());this.root.traverse(n=>{const i=n.name.toLowerCase();t.some(s=>i.includes(s))&&(n.visible=!1)})}}class m_{constructor(){R(this,"loader",new D0);R(this,"cache",new Map);R(this,"toonGradient");R(this,"outlineMat");const e=new Uint8Array([115,130,165,255,205,212,224,255,255,255,255,255]);this.toonGradient=new Sr(e,3,1,jt),this.toonGradient.minFilter=Dt,this.toonGradient.magFilter=Dt,this.toonGradient.needsUpdate=!0,this.outlineMat=new Pe({color:B.outlineInk,side:Gt})}async preloadAll(){const e=Object.keys(Ql);await Promise.all(e.map(async t=>{try{const n=await this.loader.loadAsync(Ql[t]);this.stylizeGltfToToon(n.scene),this.cache.set(t,n)}catch(n){console.warn(`[WindWake] Failed to load model '${t}':`,n)}}))}has(e){return this.cache.has(e)}createStaticProp(e,t,n=!0){const i=this.cache.get(e);if(!i)return null;const s=i.scene.clone(!0),a=new tn().setFromObject(s).getSize(new T),l=t/Math.max(.1,a.y);s.scale.setScalar(l);const c=new tn().setFromObject(s);if(s.position.y-=c.min.y,s.traverse(u=>{u instanceof ee&&(u.castShadow=!0,u.receiveShadow=!0)}),n){const u=[];s.traverse(d=>{if(d instanceof ee&&!(d instanceof Qo)&&d.geometry&&d.parent){const f=new ee(d.geometry,this.outlineMat);f.position.copy(d.position),f.rotation.copy(d.rotation),f.scale.copy(d.scale).multiplyScalar(1.032),u.push({parent:d.parent,mesh:f})}});for(const d of u)d.parent.add(d.mesh)}const h=new Ce;return h.add(s),h}createEquipmentMesh(e,t=1,n=!0){const i=this.cache.get(e);if(!i)return null;const s=i.scene.clone(!0);if(s.scale.setScalar(t),s.traverse(a=>{a instanceof ee&&(a.castShadow=!0,a.receiveShadow=!0)}),n){const a=[];s.traverse(l=>{if(l instanceof ee&&!(l instanceof Qo)&&l.geometry&&l.parent){const c=new ee(l.geometry,this.outlineMat);c.position.copy(l.position),c.rotation.copy(l.rotation),c.scale.copy(l.scale).multiplyScalar(1.045),a.push({parent:l.parent,mesh:c})}});for(const l of a)l.parent.add(l.mesh)}const r=new Ce;return r.add(s),r}createAnimatedActor(e,t){const n=this.cache.get(e);if(!n)return null;const i=f_(n.scene);return this.stylizeGltfToToon(i),new p_(i,n.animations,t)}stylizeGltfToToon(e){e.traverse(t=>{if(!(t instanceof ee))return;const i=(Array.isArray(t.material)?t.material:[t.material]).map(s=>{if(s instanceof ei)return s;const r=s,a=new ei({color:r.color?r.color.clone():new J("#ffffff"),map:r.map??null,gradientMap:this.toonGradient});return a.map&&(a.map.colorSpace=bt),a});t.material=Array.isArray(t.material)?i:i[0]})}}let ci=null;function Hi(){if(ci)return ci;const o=new Uint8Array([126,144,182,255,214,222,232,255,255,255,255,255]);return ci=new Sr(o,3,1,jt),ci.minFilter=Dt,ci.magFilter=Dt,ci.needsUpdate=!0,ci}function g_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle="#F2F4EC",t.fillRect(0,0,512,512);let n=1337;const i=()=>(n=n*16807%2147483647,(n-1)/2147483646);for(let r=0;r<180;r++){const a=i()*512,l=i()*512,c=24+i()*58,h=10+i()*26,u=(i()-.5)*.6,d=i()>.45;t.save(),t.translate(a,l),t.rotate(u),t.fillStyle=d?"rgba(255, 255, 245, 0.22)":"rgba(182, 202, 188, 0.16)",t.beginPath(),t.ellipse(0,0,c,h,0,0,Math.PI*2),t.fill(),t.restore()}for(let r=0;r<420;r++){const a=i()*512,l=i()*512,c=6+i()*14;t.strokeStyle=i()>.5?"rgba(255, 255, 255, 0.28)":"rgba(148, 174, 152, 0.24)",t.lineWidth=2.2,t.lineCap="round",t.beginPath(),t.moveTo(a,l),t.quadraticCurveTo(a+3,l-c*.5,a+(i()-.5)*8,l-c),t.stroke()}const s=new Ic(e);return s.wrapS=Tn,s.wrapT=Tn,s.repeat.set(9,9),s.colorSpace=bt,s.needsUpdate=!0,s}function __(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle="#C9C4B4",t.fillRect(0,0,512,512);const n=4,i=512/n;for(let r=0;r<n;r++)for(let a=0;a<n;a++){const l=(a*7+r*13)%5*5;if(t.fillStyle=`rgb(${198+l}, ${194+l}, ${178+l})`,t.fillRect(a*i+4,r*i+4,i-8,i-8),t.strokeStyle="rgba(84, 96, 118, 0.48)",t.lineWidth=4,t.strokeRect(a*i+3,r*i+3,i-6,i-6),(a+r)%2===0){const c=a*i+i*.5,h=r*i+i*.5;t.strokeStyle="rgba(72, 148, 168, 0.34)",t.lineWidth=3,t.beginPath();for(let u=0;u<Math.PI*3.2;u+=.18){const d=4+u*3.2,f=c+Math.cos(u)*d,g=h+Math.sin(u)*d;u===0?t.moveTo(f,g):t.lineTo(f,g)}t.stroke()}}const s=new Ic(e);return s.wrapS=Tn,s.wrapT=Tn,s.repeat.set(6,6),s.colorSpace=bt,s.needsUpdate=!0,s}function v_(){return new ei({vertexColors:!0,map:g_(),gradientMap:Hi()})}function x_(){return new ei({vertexColors:!0,map:__(),gradientMap:Hi()})}class y_{constructor(e,t,n,i){R(this,"group",new Ce);R(this,"origin");R(this,"blockOnPlate",!1);R(this,"vaneActivated",!1);R(this,"gate1Open",!1);R(this,"arenaTriggered",!1);R(this,"keyChestSpawned",!1);R(this,"keyChestOpened",!1);R(this,"door2Unlocked",!1);R(this,"vaultRelicClaimed",!1);R(this,"pushBlockGroup",new Ce);R(this,"pushBlockPos",new T);R(this,"platePos",new T);R(this,"plateRingMat");R(this,"vanePos",new T);R(this,"vaneRotor",new Ce);R(this,"vaneMat");R(this,"gate1Mesh");R(this,"gate1OpenT",0);R(this,"keyChestGroup",new Ce);R(this,"keyChestPos",new T);R(this,"door2Mesh");R(this,"door2Pos",new T);R(this,"door2OpenT",0);R(this,"relicGroup",new Ce);R(this,"relicPos",new T);R(this,"wallBoxes",[]);R(this,"guardianSpawns",[]);R(this,"torches",[]);R(this,"propsAnim",[]);this.audio=n,this.origin=new T(e.x,t,e.z),this.group.position.copy(this.origin);const s=x_(),r=new ei({vertexColors:!0,gradientMap:Hi()}),a=oe(new Ke(28,.8,46),new J("#E3DEC8")),l=new ee(a,s);l.position.set(0,-.36,2),l.receiveShadow=!0,this.group.add(l),this.addWallSegment(-13.5,2,1.8,44,5.2,s),this.addWallSegment(13.5,2,1.8,44,5.2,s),this.addWallSegment(0,24.2,28,1.8,5.8,s),this.addWallSegment(-8.5,-3,10,1.6,5.2,s),this.addWallSegment(8.5,-3,10,1.6,5.2,s),this.addWallSegment(-8.5,12,10,1.6,5.2,s),this.addWallSegment(8.5,12,10,1.6,5.2,s);for(const[L,k]of[[-6.5,-19.5],[6.5,-19.5],[-4.2,-3.6],[4.2,-3.6],[-4.2,11.4],[4.2,11.4]]){const z=i.createStaticProp("pillar",6.4,!0);z&&(z.position.set(L,0,k),this.group.add(z));const V=new ee(new Et(.36,0),new Pe({color:B.surgeGold}));V.position.set(L,6.7,k),this.group.add(V),this.torches.push(V)}this.platePos.set(-6,.06,-9.5);const c=new ee(oe(new st(1.75,1.95,.16,8),B.ruinStone),r);c.position.copy(this.platePos),c.receiveShadow=!0,this.plateRingMat=new Pe({color:B.runeCyan,side:yt});const h=new ee(new xn(1.15,1.6,16),this.plateRingMat);h.rotation.x=-Math.PI/2,h.position.set(this.platePos.x,.16,this.platePos.z),this.group.add(c,h),this.pushBlockPos.set(-6,0,-14.8),this.pushBlockGroup.position.copy(this.pushBlockPos);const u=[],d=new Ke(2.2,2.2,2.2);d.translate(0,1.1,0);const f=new Ke(2.38,.3,2.38);f.translate(0,2.08,0),u.push(oe(d,new J("#6F8CA8")),oe(f,B.surgeGold));const g=new ee(It(u),s);g.castShadow=!0,g.receiveShadow=!0;const _=new ee(new Et(.45,0),new Pe({color:B.runeCyan}));_.position.y=2.65,this.pushBlockGroup.add(g,_),this.group.add(this.pushBlockGroup),this.vanePos.set(6.5,0,-10.5);const m=new ee(oe(new st(.55,.85,1.9,6),B.ruinStone),r);m.position.set(this.vanePos.x,.95,this.vanePos.z),m.castShadow=!0,this.group.add(m),this.vaneRotor.position.set(this.vanePos.x,2.45,this.vanePos.z),this.vaneMat=new Pe({color:B.surgeGold});const p=new ee(new Et(.68,0),this.vaneMat),M=new Ke(2.4,.22,.35),S=new ee(M,this.vaneMat),v=new ee(M,this.vaneMat);v.rotation.y=Math.PI/2,this.vaneRotor.add(p,S,v),this.group.add(this.vaneRotor);const P=oe(new Ke(6.6,4.8,.9),new J("#2E6F9E"));this.gate1Mesh=new ee(P,r),this.gate1Mesh.position.set(0,2.4,-3),this.gate1Mesh.castShadow=!0,this.group.add(this.gate1Mesh),this.wallBoxes.push({minX:-3.5,maxX:3.5,minZ:-3.9,maxZ:-2.1,active:()=>!this.gate1Open}),this.guardianSpawns.push(this.toWorld(new T(-6.2,0,4.5)),this.toWorld(new T(6.2,0,5.5))),this.keyChestPos.set(0,0,4.5),this.keyChestGroup.position.copy(this.keyChestPos);const A=i.createStaticProp("chest_gold",1.6,!0);if(A)this.keyChestGroup.add(A);else{const L=new ee(oe(new Ke(1.8,1.1,1.2),B.surgeGold),r);L.position.y=.55,this.keyChestGroup.add(L)}const E=new ee(new Et(.5,0),new Pe({color:B.surgeGold}));E.position.y=2.3,this.keyChestGroup.add(E),this.keyChestGroup.visible=!1,this.group.add(this.keyChestGroup),this.door2Pos.set(0,0,12);const C=oe(new Ke(6.6,5,1),B.surgeGold);this.door2Mesh=new ee(C,r),this.door2Mesh.position.set(0,2.5,12),this.door2Mesh.castShadow=!0,this.group.add(this.door2Mesh),this.wallBoxes.push({minX:-3.5,maxX:3.5,minZ:11.1,maxZ:12.9,active:()=>!this.door2Unlocked}),this.relicPos.set(0,0,17.2),this.relicGroup.position.copy(this.relicPos);const x=new ee(oe(new st(1.4,1.7,.85,8),B.ruinStone),r);x.position.y=.42;const y=new ee(new Et(.72,1),new Pe({color:"#FF4262"}));y.position.y=1.9,this.relicGroup.add(x,y),this.group.add(this.relicGroup)}get beaconWorldPosition(){return this.toWorld(new T(0,0,21))}toWorld(e){return e.clone().add(this.origin)}resolveCollision(e,t,n=.56){const i=e.x-this.origin.x,s=e.y-this.origin.y,r=e.z-this.origin.z;if(s<-1.5||s>5.4||i<-18||i>18||r<-24||r>28)return;let a=i,l=r;for(const _ of this.wallBoxes){if(!_.active())continue;const m=Math.max(_.minX,Math.min(a,_.maxX)),p=Math.max(_.minZ,Math.min(l,_.maxZ)),M=a-m,S=l-p,v=M*M+S*S;if(v<n*n)if(v>1e-5){const P=Math.sqrt(v),A=M/P,E=S/P,C=n-P;if(a+=A*C,l+=E*C,t){const x=t.x*A+t.z*E;x<0&&(t.x-=A*x,t.z-=E*x)}}else{const P=Math.abs(a-_.minX),A=Math.abs(_.maxX-a),E=Math.abs(l-_.minZ),C=Math.abs(_.maxZ-l),x=Math.min(P,A,E,C);x===P?a=_.minX-n:x===A?a=_.maxX+n:x===E?l=_.minZ-n:l=_.maxZ+n}}const c=1.15,h=Math.max(this.pushBlockPos.x-c,Math.min(a,this.pushBlockPos.x+c)),u=Math.max(this.pushBlockPos.z-c,Math.min(l,this.pushBlockPos.z+c)),d=a-h,f=l-u,g=d*d+f*f;if(g<n*n&&g>1e-5){const _=Math.sqrt(g),m=d/_,p=f/_;a+=m*(n-_),l+=p*(n-_)}e.x=this.origin.x+a,e.z=this.origin.z+l}handleSwordStrike(e,t){if(this.vaneActivated)return;const n=this.toWorld(this.vanePos);Math.hypot(e.origin.x-n.x,e.origin.z-n.z)<=e.range+1.8&&Math.abs(e.origin.y-n.y)<3&&(this.vaneActivated=!0,this.vaneMat.color.copy(B.runeCyan),this.audio.playParryClang(),t.onWorldPopup(n.clone().add(new T(0,3,0)),"WIND VANE LIT!","parry"),t.onToast("CHAMBER 1: WIND VANE SPINNING!",1.5),this.checkGate1Unlock(t))}update(e,t,n,i,s,r){for(let h=0;h<this.torches.length;h++){const u=.88+Math.sin(s*9+h)*.16;this.torches[h].scale.set(u,u*1.3,u)}this.vaneRotor.rotation.y+=i*(this.vaneActivated?9.5:.7),this.vaultRelicClaimed||(this.relicGroup.children[1].rotation.y+=i*2.4,this.relicGroup.children[1].position.y=1.9+Math.sin(s*3.2)*.18);for(const h of this.propsAnim)h.update(i);if(this.gate1Open&&this.gate1OpenT<1&&(this.gate1OpenT=Math.min(1,this.gate1OpenT+i*1.1),this.gate1Mesh.position.y=we.lerp(2.4,-2.6,this.gate1OpenT)),this.door2Unlocked&&this.door2OpenT<1&&(this.door2OpenT=Math.min(1,this.door2OpenT+i*1.1),this.door2Mesh.position.y=we.lerp(2.5,-2.7,this.door2OpenT)),!t)return null;const a=e.x-this.origin.x,l=e.y-this.origin.y,c=e.z-this.origin.z;return Math.abs(l)>5||Math.abs(a)>18||c<-24||c>28?null:(this.blockOnPlate||Math.hypot(a-this.pushBlockPos.x,c-this.pushBlockPos.z)<2.25&&c<this.pushBlockPos.z-.6&&(this.pushBlockPos.z=Math.min(this.platePos.z,this.pushBlockPos.z+i*3.8),this.pushBlockGroup.position.copy(this.pushBlockPos),Math.abs(this.pushBlockPos.z-this.platePos.z)<.25&&this.seatBlockOnPlate(r)),this.gate1Open&&!this.arenaTriggered&&c>-.5&&c<10.5&&(this.arenaTriggered=!0,r.onSpawnSanctumGuardians(this.guardianSpawns),r.onToast("SANCTUM TRIAL — DEFEAT THE GUARDIANS FOR THE SMALL KEY!",2.2)),this.arenaTriggered&&!this.keyChestSpawned&&r.getSanctumGuardiansAlive()===0&&(this.keyChestSpawned=!0,this.keyChestGroup.visible=!0,this.audio.playTreasureFanfare(),r.onToast("TRIAL CLEARED! THE SANCTUM KEY CHEST APPEARED!",2.2)),!this.blockOnPlate&&Math.hypot(a-this.pushBlockPos.x,c-this.pushBlockPos.z)<3.6?{key:"F",label:"Push Rune Block",execute:()=>{this.pushBlockPos.z=Math.min(this.platePos.z,this.pushBlockPos.z+2.75),this.pushBlockGroup.position.copy(this.pushBlockPos),this.audio.playHitImpact(!1),Math.abs(this.pushBlockPos.z-this.platePos.z)<.35&&this.seatBlockOnPlate(r)}}:this.keyChestSpawned&&!this.keyChestOpened&&Math.hypot(a-this.keyChestPos.x,c-this.keyChestPos.z)<3.6?{key:"F",label:"Open Key Chest",gold:!0,execute:()=>{this.keyChestOpened=!0,this.keyChestGroup.children[this.keyChestGroup.children.length-1].visible=!1,this.audio.playTreasureFanfare(),r.onGrantKey(),r.onWorldPopup(this.toWorld(this.keyChestPos).add(new T(0,2.2,0)),"🔑 SMALL KEY!","crit"),r.onToast("OBTAINED SANCTUM SMALL KEY! UNLOCK THE NORTH DOOR!",2.2)}}:!this.door2Unlocked&&Math.hypot(a-this.door2Pos.x,c-this.door2Pos.z)<4.4?n>0?{key:"F",label:"Unlock Sanctum Door",gold:!0,execute:()=>{r.onConsumeKey()&&(this.door2Unlocked=!0,this.audio.playWarpMelody(),r.onToast("SANCTUM INNER VAULT UNLOCKED!",2))}}:{key:"🔑",label:"Locked — Needs Small Key",execute:()=>r.onToast("DEFEAT CHAMBER 2 GUARDIANS FOR THE SMALL KEY!",1.6)}:this.door2Unlocked&&!this.vaultRelicClaimed&&Math.hypot(a-this.relicPos.x,c-this.relicPos.z)<3.8?{key:"F",label:"Claim Heart Container",gold:!0,execute:()=>{this.vaultRelicClaimed=!0,this.relicGroup.children[1].visible=!1,this.audio.playWarpMelody(),r.onVaultRelicClaimed(this.toWorld(this.relicPos))}}:null)}seatBlockOnPlate(e){this.blockOnPlate||(this.blockOnPlate=!0,this.pushBlockPos.set(this.platePos.x,0,this.platePos.z),this.pushBlockGroup.position.copy(this.pushBlockPos),this.plateRingMat.color.copy(B.surgeGold),this.audio.playCrosswindChime(),e.onWorldPopup(this.toWorld(this.platePos).add(new T(0,2.8,0)),"SWITCH LOCKED!","crit"),e.onToast("CHAMBER 1: RUNE PLATE ACTIVATED!",1.5),this.checkGate1Unlock(e))}checkGate1Unlock(e){!this.gate1Open&&this.blockOnPlate&&this.vaneActivated&&(this.gate1Open=!0,this.audio.playTreasureFanfare(),e.onToast("★ GATE OF TIDES OPENED — ENTER THE SANCTUM TRIAL! ★",2.4))}addWallSegment(e,t,n,i,s,r){const a=oe(new Ke(n,s,i),new J("#D5CEBA")),l=new ee(a,r);l.position.set(e,s*.5,t),l.castShadow=!0,l.receiveShadow=!0,this.group.add(l),this.wallBoxes.push({minX:e-n*.5,maxX:e+n*.5,minZ:t-i*.5,maxZ:t+i*.5,active:()=>!0})}}class M_{constructor(e,t,n){R(this,"group",new Ce);R(this,"islands",[]);R(this,"grappleAnchors",[]);R(this,"updrafts",[]);R(this,"chests",[]);R(this,"elevatedDecks",[]);R(this,"shopPoints",[]);R(this,"npcs",[]);R(this,"colliders",new u0);R(this,"watchtowerPositions",[new T(-88,0,195)]);R(this,"sunkenDungeon");R(this,"outsetPierSpawn",new T(0,1.4,34));R(this,"outsetBoatStartPos",new T(5.2,.4,24));R(this,"terrainMaterial");R(this,"beaconCrystals",[]);R(this,"npcMarkers",[]);R(this,"animatedNpcs",[]);R(this,"updraftRings",[]);this.toonMaterial=e,this.assets=t,this.audio=n,this.terrainMaterial=v_(),this.buildIsland({id:"outset-cove",name:"Outset Cove",subtitle:"Home Village & Pier",center:new T(0,0,94),radius:58,peakHeight:17.5,style:"atoll",seed:1.3,dockOffset:new T(5.2,0,-70),beachOffset:new T(0,0,-52)}),this.buildIsland({id:"dragonroost-spire",name:"Dragonroost Spire",subtitle:"Volcanic Cliffs & Summit Arena",center:new T(245,0,310),radius:68,peakHeight:33,style:"basalt",seed:2.9,dockOffset:new T(-62,0,-52),beachOffset:new T(-42,0,-34)}),this.buildIsland({id:"sunken-arch",name:"Sunken Temple Arch",subtitle:"Sunken Sanctum Mini-Dungeon",center:new T(-225,0,295),radius:66,peakHeight:20,style:"arch",seed:4.7,dockOffset:new T(52,0,-56),beachOffset:new T(34,0,-38)}),this.buildPirateWatchtower(this.watchtowerPositions[0],0)}get bossIsland(){return this.islands[1]}getIslandCoastUniforms(){return this.islands.map(e=>new nt(e.center.x,e.center.z,e.radius*.96,e.seed))}sampleGround(e,t){let n=-10,i=null;for(const s of this.islands){const r=e-s.center.x,a=t-s.center.z,l=s.radius+14;if(r*r+a*a>l*l)continue;const c=Ze(s,e,t);c>n&&(n=c,i=s)}for(const s of this.elevatedDecks)if(Math.abs(e-s.center.x)<=s.halfWidth&&Math.abs(t-s.center.z)<=s.halfDepth){let r=s.topY;if(s.rampStartZ!==void 0&&s.rampEndZ!==void 0&&s.rampEndY!==void 0&&t>=s.rampStartZ){const a=Math.max(0,Math.min(1,(t-s.rampStartZ)/Math.max(.01,s.rampEndZ-s.rampStartZ)));r=we.lerp(s.topY,s.rampEndY,a)}r>n&&(n=r)}return{height:n,onLand:n>.15,island:n>.15?i:null}}resolveActorCollision(e,t,n=.55,i=1.85){const s=this.colliders.resolve(e,t,n,i);return this.sunkenDungeon&&this.sunkenDungeon.resolveCollision(e,t,n),s}resolveBoatCollision(e,t){for(const n of this.islands){const i=e.x-n.center.x,s=e.z-n.center.z,r=Math.hypot(i,s),a=n.radius*1.18,l=n.radius*1.05;if(r<a&&r>.01){const c=i/r,h=s/r,u=t.x*c+t.z*h;if(r<l)e.x=n.center.x+c*l,e.z=n.center.z+h*l,u<0&&(t.x-=c*u*1.04,t.z-=h*u*1.04);else if(u<0){const f=(1-(r-l)/Math.max(.1,a-l))*.04;t.x-=c*u*f,t.z-=h*u*f}}}for(const n of this.watchtowerPositions){const i=e.x-n.x,s=e.z-n.z,r=Math.hypot(i,s);if(r<10.5&&r>.01){const a=i/r,l=s/r;e.x=n.x+a*10.5,e.z=n.z+l*10.5;const c=t.x*a+t.z*l;c<0&&(t.x-=a*c*1.1,t.z-=l*c*1.1)}}}findDisembarkCandidate(e){const t=this.islands[0];if(t&&Math.hypot(e.x-0,e.z-28)<=22)return{island:t,landingPos:this.outsetPierSpawn.clone()};let n=null;for(const i of this.islands){const s=e.x-i.center.x,r=e.z-i.center.z,a=Math.hypot(s,r);if(a<=i.radius+30){const l=s/Math.max(.01,a),c=r/Math.max(.01,a),h=i.radius*.78,u=i.center.x+l*h,d=i.center.z+c*h,f=new T(u,Math.max(1.2,Ze(i,u,d)+.2),d);this.resolveActorCollision(f,null,.7),f.y=Math.max(1.2,this.sampleGround(f.x,f.z).height+.15),(!n||a<n.dist)&&(n={island:i,landingPos:f,dist:a})}}return n?{island:n.island,landingPos:n.landingPos}:null}findNearbyWatchtower(e){for(const t of this.watchtowerPositions)if(e.distanceTo(t)<25)return t;return null}findNearbyNpc(e,t=5.5){for(const n of this.npcs)if(e.distanceTo(n.position)<=t)return n;return null}findNearbyShop(e,t=7.5){for(const n of this.shopPoints)if(e.distanceTo(n.position)<=t)return n;return null}findNearestGrappleAnchor(e,t=30){let n=null,i=t*t;for(const s of this.grappleAnchors){const r=e.distanceToSquared(s.position);r<i&&r>9&&(i=r,n=s)}return n}findNearbyUnlitShrine(e,t=6.8){for(const n of this.islands)if(!n.shrine.ignited&&e.distanceTo(n.shrine.position)<=t)return n.shrine;return null}igniteShrine(e){if(e.ignited)return;e.ignited=!0;const t=this.islands.find(i=>i.id===e.islandId);t&&(t.warpUnlocked=!0);const n=e.beamMesh.material;n.color.copy(B.runeCyan),n.opacity=.5,e.beamMesh.scale.set(1.3,1,1.3),e.crystalMesh.material.color.copy(B.runeCyan)}findNearbyClosedChest(e,t=4.6){for(const n of this.chests)if(!n.opened&&e.distanceTo(n.position)<=t)return n;return null}openChest(e){e.opened||(e.opened=!0,e.lidPivot.rotation.x=-Math.PI*.58,e.glowMesh.visible=!1)}sampleUpdraftLift(e){for(const t of this.updrafts){const n=e.x-t.position.x,i=e.z-t.position.z;if(n*n+i*i<=t.radius*t.radius){const s=e.y-t.position.y;if(s>=-1&&s<=t.height)return t.strength}}return 0}update(e,t){for(const n of this.beaconCrystals)n.rotation.y+=t*1.4,n.position.y+=Math.sin(e*2.8+n.position.x)*t*.22;for(const n of this.grappleAnchors)n.ringMesh.rotation.y+=t*1.9;for(const n of this.npcMarkers)n.rotation.y+=t*2.2,n.position.y=2.55+Math.sin(e*3.5)*.16;for(const n of this.animatedNpcs)n.update(t);for(const n of this.updraftRings){const i=(e*.55+n.phase)%1;n.ring.position.y=n.baseY+i*n.height;const s=.8+Math.sin(i*Math.PI)*.35;n.ring.scale.set(s,1,s),n.ring.material.opacity=Math.sin(i*Math.PI)*.48}}buildIsland(e){const t={id:e.id,name:e.name,subtitle:e.subtitle,center:e.center,radius:e.radius,peakHeight:e.peakHeight,style:e.style,seed:e.seed,dockPosition:e.center.clone().add(e.dockOffset),disembarkPosition:e.center.clone().add(e.beachOffset),shrine:null,warpUnlocked:!1};t.disembarkPosition.y=Math.max(1.2,Ze(t,t.disembarkPosition.x,t.disembarkPosition.z)+.25);const n=new ee(S_(t),this.terrainMaterial);n.receiveShadow=!0,n.castShadow=!0,this.group.add(n);const i=Ze(t,e.center.x,e.center.z);let s=e.style==="basalt"?new T(e.center.x,i,e.center.z+22):new T(e.center.x,i,e.center.z);if(e.style==="arch"?(this.sunkenDungeon=new y_(e.center,i,this.audio,this.assets),this.group.add(this.sunkenDungeon.group),s=this.sunkenDungeon.beaconWorldPosition):s.y=Ze(t,s.x,s.z),t.shrine=this.createWindBeaconShrine(e.id,e.name,s),e.style==="atoll"){const r=new T(0,.25,40),a=m0(this.toonMaterial,16);a.position.copy(r),a.traverse(S=>{S instanceof ee&&(S.castShadow=!0,S.receiveShadow=!0)}),this.group.add(a);const l=Ze(t,0,44);this.elevatedDecks.push({center:new T(0,0,34),halfWidth:2.15,halfDepth:10.2,topY:1.25,rampStartZ:39.5,rampEndZ:44,rampEndY:l}),this.addVillagerNpc("elder-maren","Elder Maren","elder",new T(.3,1.25,38),Math.PI,1.95);const c=Ze(t,-14.5,48);this.addVillagerNpc("captain-brine","Captain Brine","elder",new T(-14.5,c,48),.7,1.9);const h=Ze(t,14,82);this.addVillagerNpc("pip-lookout","Pip the Lookout","hero",new T(14,h,82),-2.4,1.48);const u=new T(-15.5,Ze(t,-15.5,56)-.15,56),d=this.assets.createStaticProp("home_red",7.8,!0)??co(this.toonMaterial,B.sailCrimson);d.position.copy(u),d.rotation.y=2.6,this.group.add(d),this.colliders.add("outset-cottage-red",u.x,u.z,3.55,u.y-1,u.y+7.2);const f=new T(16.5,Ze(t,16.5,58)-.15,58),g=this.assets.createStaticProp("home_blue",7.6,!0)??co(this.toonMaterial,B.oceanMid);g.position.copy(f),g.rotation.y=-2.5,this.group.add(g),this.colliders.add("outset-cottage-blue",f.x,f.z,3.45,f.y-1,f.y+7);const _=new T(-22,Ze(t,-22,78)-.15,78),m=this.assets.createStaticProp("home_blue",7.2,!0)??co(this.toonMaterial,B.oceanMid);m.position.copy(_),m.rotation.y=1.9,this.group.add(m),this.colliders.add("outset-cottage-west",_.x,_.z,3.35,_.y-1,_.y+6.8);const p=new T(21,Ze(t,21,92)-.2,92),M=this.assets.createStaticProp("tower",13.5,!0);M&&(M.position.copy(p),this.group.add(M),this.colliders.add("outset-lighthouse",p.x,p.z,3.65,p.y-1,p.y+13)),this.addHarborShopStall(e.id,e.name,new T(-9.5,Ze(t,-9.5,46),46),2.8),this.addSculptedPalms(t,13),this.addSculptedRuinArch(new T(0,Ze(t,0,68),68),0),this.addGrappleAnchor(`${e.id}-g1`,new T(15,i-3,76)),this.addGrappleAnchor(`${e.id}-g2`,new T(-11,i+2.6,86)),this.addWindUpdraft(new T(23,Ze(t,23,74),74),6,24,16),this.addTreasureChest(`${e.id}-chest`,new T(18,Ze(t,18,108),108),150,"Grandfather's Spyglass & +150G")}else e.style==="basalt"?([-2.5,-1.75,-.95,-.25].forEach((a,l)=>{const c=e.radius*(.62-l*.12),h=e.center.x+Math.cos(a)*c,u=e.center.z+Math.sin(a)*c;this.addGrappleAnchor(`${e.id}-g${l}`,new T(h,Ze(t,h,u)+3.4,u))}),this.addWindUpdraft(new T(e.center.x-30,Ze(t,e.center.x-30,e.center.z-22),e.center.z-22),6.5,36,18),this.addWindUpdraft(new T(e.center.x+24,Ze(t,e.center.x+24,e.center.z+14),e.center.z+14),6,32,17),this.addSculptedRuinArch(new T(e.center.x,i,e.center.z-18),.25,1.35),this.addTreasureChest(`${e.id}-chest`,new T(e.center.x+16,Ze(t,e.center.x+16,e.center.z-10),e.center.z-10),240,"Dragon Crest (+240G)")):(this.addSculptedPalms(t,8),this.addSculptedRuinArch(new T(e.center.x,i,e.center.z-22),0,1.45),this.addSculptedRuinArch(new T(e.center.x+26,Ze(t,e.center.x+26,e.center.z-32),e.center.z-32),-.65,1.75),this.addGrappleAnchor(`${e.id}-g1`,new T(e.center.x+12,i+2.6,e.center.z-26)),this.addGrappleAnchor(`${e.id}-g2`,new T(e.center.x-14,i+2.6,e.center.z-24)),this.addWindUpdraft(new T(e.center.x+22,Ze(t,e.center.x+22,e.center.z-24),e.center.z-24),6.2,26,18),this.addTreasureChest(`${e.id}-chest`,new T(e.center.x-24,Ze(t,e.center.x-24,e.center.z+16),e.center.z+16),200,"Tide Ruby (+200G)"));this.islands.push(t)}addVillagerNpc(e,t,n,i,s,r){const a=new Ce;a.position.copy(i),a.rotation.y=s;const l=this.assets.createAnimatedActor(n,r);l?(l.hideMeshesMatching(["crossbow","knife","throwable","bow","quiver","dagger"]),a.add(l.root),this.animatedNpcs.push(l)):a.add(p0(this.toonMaterial,B.oceanDeep,B.sailCrimson));const c=new ee(new Et(.22,0),new Pe({color:B.surgeGold}));c.position.y=r+.55,a.add(c),this.npcMarkers.push(c),this.group.add(a),this.npcs.push({id:e,name:t,position:i.clone(),mesh:a}),this.colliders.add(`npc-${e}`,i.x,i.z,.58,i.y-.5,i.y+2.2)}buildPirateWatchtower(e,t){const i=[];for(const[c,h]of[[-4.5,-4.5],[4.5,-4.5],[-4.5,4.5],[4.5,4.5]]){const u=new st(.45,.58,16,7);u.translate(c,4,h),i.push(oe(u,B.hullKeel))}const s=new Ke(12.2,1.1,12.2);s.translate(0,10.2-.55,0),i.push(oe(s,B.woodTower));const r=new st(.16,.2,8.5,7);r.translate(-4.6,10.2+4.2,-4.6),i.push(oe(r,B.hullTrim));const a=new Rt(1.1,3.6,4);a.scale(.15,1,1),a.rotateZ(-Math.PI*.5),a.translate(-2.8,10.2+7.2,-4.6),i.push(oe(a,B.sailCrimson));const l=new ee(It(i),this.toonMaterial);l.position.set(e.x,0,e.z),this.group.add(l),this.elevatedDecks.push({center:e.clone(),halfWidth:6.1,halfDepth:6.1,topY:10.2}),this.addGrappleAnchor(`watchtower-g-${t}`,new T(e.x+5.6,10.2+2.6,e.z-5.2)),this.addTreasureChest(`watchtower-chest-${t}`,new T(e.x-2.2,10.2,e.z+2.2),240,"Pirate Hoard (+240G)")}addHarborShopStall(e,t,n,i){const s=new Ce;s.position.copy(n),s.rotation.y=i;const r=this.assets.createStaticProp("market",5.2,!0);if(r)s.add(r);else{const l=[],c=new Ke(4,1.2,1.8);c.translate(0,.6,0);const h=new Ke(4.6,.28,2.6);h.rotateX(.18),h.translate(0,3.2,.1),l.push(oe(c,B.hullCedar),oe(h,B.sailCrimson)),s.add(new ee(It(l),this.toonMaterial))}const a=this.assets.createAnimatedActor("elder",1.8);a&&(a.root.position.set(0,0,1.5),s.add(a.root),this.animatedNpcs.push(a)),this.group.add(s),this.shopPoints.push({islandId:e,islandName:t,position:n.clone()}),this.colliders.add(`shop-${e}`,n.x,n.z,2.35,n.y-1,n.y+4.8)}createWindBeaconShrine(e,t,n){const i=new Ce;i.position.copy(n);const s=[],r=new st(3.2,3.6,.7,8);r.translate(0,.35,0);const a=new st(2.2,2.6,.7,8);a.translate(0,1,0);const l=new st(.85,1.35,3.8,6);l.translate(0,3,0),s.push(oe(r,B.ruinStone),oe(a,B.ruinStone),oe(l,B.ruinStone)),i.add(new ee(It(s),this.toonMaterial));const c=new ee(new Et(1.1,0),new Pe({color:B.surgeGold}));c.position.y=6.3,this.beaconCrystals.push(c);const h=new ee(new st(.45,1.15,200,10,1,!0),new Pe({color:B.surgeGold,transparent:!0,opacity:.22,side:yt,depthWrite:!1}));return h.position.y=102,i.add(c,h),this.group.add(i),this.colliders.add(`shrine-${e}`,n.x,n.z,2.45,n.y-1,n.y+5.8),{islandId:e,islandName:t,position:n.clone(),ignited:!1,beamMesh:h,crystalMesh:c}}addGrappleAnchor(e,t){const n=new Ce;n.position.copy(t);const i=new ee(oe(new st(.24,.32,3.2,7),B.ruinStone),this.toonMaterial);i.position.y=-1.4;const s=new ee(new Ts(.88,.22,8,16),new Pe({color:B.surgeGold}));n.add(i,s),this.group.add(n),this.grappleAnchors.push({id:e,position:t.clone(),ringMesh:s})}addWindUpdraft(e,t,n,i){const s=new Ce;s.position.copy(e);for(let r=0;r<4;r++){const a=new Ts(t*.72,.14,6,20);a.rotateX(Math.PI/2);const l=new ee(a,new Pe({color:B.runeCyan,transparent:!0,opacity:.35,depthWrite:!1}));s.add(l),this.updraftRings.push({ring:l,baseY:.6,height:n,phase:r*.25})}this.group.add(s),this.updrafts.push({position:e.clone(),radius:t,height:n,strength:i,mesh:s})}addTreasureChest(e,t,n,i){const s=new Ce;s.position.copy(t);const r=new Ce,a=this.assets.createStaticProp("chest_gold",1.45,!0);if(a)s.add(a),s.add(r);else{const c=new ee(oe(new Ke(1.75,.95,1.15),B.hullCedar),this.toonMaterial);c.position.y=.48,r.position.set(0,.96,-.58);const h=new st(.58,.58,1.78,8,1,!1,0,Math.PI);h.rotateZ(Math.PI*.5);const u=new ee(oe(h,B.sailCrimson),this.toonMaterial);u.position.set(0,0,.58),r.add(u),s.add(c,r)}const l=new ee(new Et(.42,0),new Pe({color:B.surgeGold,transparent:!0,opacity:.78}));l.position.y=2.05,s.add(l),this.group.add(s),this.chests.push({id:e,position:t.clone(),rewardGold:n,rewardLabel:i,opened:!1,lidPivot:r,glowMesh:l}),this.colliders.add(`chest-${e}`,t.x,t.z,.92,t.y-.5,t.y+1.5)}addSculptedRuinArch(e,t,n=1){const i=3.05*n,s=Math.cos(t),r=Math.sin(t);this.colliders.add(`arch-L-${e.x.toFixed(0)}-${e.z.toFixed(0)}`,e.x-s*i,e.z+r*i,.85*n,e.y-1,e.y+7.4*n),this.colliders.add(`arch-R-${e.x.toFixed(0)}-${e.z.toFixed(0)}`,e.x+s*i,e.z-r*i,.85*n,e.y-1,e.y+7.4*n);const a=this.assets.createStaticProp("arch",7.8*n,!0);if(a){a.position.copy(e),a.rotation.y=t,this.group.add(a);const g=this.assets.createStaticProp("torch",2.4*n,!1);g&&(g.position.copy(e).add(new T(Math.cos(t)*3.8*n,0,-Math.sin(t)*3.8*n)),this.group.add(g));return}const l=[],c=new st(.62,.76,7.6,8);c.translate(-3.2,3.6,0);const h=new st(.62,.76,7.6,8);h.translate(3.2,3.6,0);const u=new Ke(8.6,1.3,1.7);u.translate(0,7.4,0);const d=new Ke(9.2,.45,2);d.translate(0,8.2,0),l.push(oe(c,B.ruinStone),oe(h,B.ruinStone),oe(u,B.ruinStone),oe(d,B.sailCream));const f=new ee(It(l),this.toonMaterial);f.position.copy(e),f.rotation.y=t,f.scale.setScalar(n),this.group.add(f)}addSculptedPalms(e,t){for(let n=0;n<t;n++){const i=n/t*Math.PI*2+e.seed,s=e.radius*(.56+n%3*.08),r=e.center.x+Math.cos(i)*s,a=e.center.z+Math.sin(i)*s;if(e.id==="outset-cove"&&Math.abs(r)<9&&a<62)continue;const l=Ze(e,r,a);if(l<1.1)continue;const c=f0(this.toonMaterial,.92+n%3*.16);c.position.set(r,l-.25,a),c.rotation.y=i,c.traverse(h=>{h instanceof ee&&(h.castShadow=!0,h.receiveShadow=!0)}),this.group.add(c),this.colliders.add(`palm-${e.id}-${n}`,r,a,.45,l-1,l+7.2)}}}function Ze(o,e,t){const n=e-o.center.x,i=t-o.center.z,s=Math.hypot(n,i),r=Math.atan2(i,n),a=o.radius*(1+.09*Math.sin(r*3+o.seed)+.04*Math.cos(r*5-o.seed*1.7)),l=s/a;if(l>=1.18)return-5;if(l>=1)return-5*((l-1)/.18);const c=Math.max(0,1-l*l);let h=Math.pow(c,o.style==="basalt"?.7:.95)*o.peakHeight;if(o.style==="basalt")if(l<.5)h=o.peakHeight*.84;else{const d=Math.floor(h/4.2),f=h%4.2/4.2;h=(d+ps(.66,.95,f))*4.2}else if(o.style==="arch"){const u=i<-10&&Math.abs(n)<16;if(l<.56)h=o.peakHeight*.72;else if(u)h=ps(.95,.54,l)*o.peakHeight*.72;else{const f=Math.floor(h/3.5),g=h%3.5/3.5;h=(f+ps(.56,.92,g))*3.5}}else{const u=ps(o.center.z-14,o.center.z-42,t),d=Math.pow(c,1.35)*o.peakHeight;if(h=we.lerp(d,Math.min(d,2.05),u*.85),l<.22){const f=ps(.22,.1,l);h=we.lerp(h,o.peakHeight*.88,f)}}return h+.45}function ps(o,e,t){const n=Math.max(0,Math.min(1,(t-o)/(e-o)));return n*n*(3-2*n)}function S_(o){const t=(o.radius+10)*2,n=new gi(t,t,56,56);n.rotateX(-Math.PI/2);const i=n.getAttribute("position");for(let h=0;h<i.count;h++){const u=i.getX(h)+o.center.x,d=i.getZ(h)+o.center.z;i.setXYZ(h,u,Ze(o,u,d),d)}const s=n.toNonIndexed();s.computeVertexNormals();const r=s.getAttribute("position"),a=s.getAttribute("normal"),l=new Float32Array(r.count*3),c=new J("#DFC496");for(let h=0;h<r.count;h++){const u=r.getX(h),d=r.getY(h),f=r.getZ(h),g=a.getY(h);let _;const m=o.style==="atoll"&&Math.abs(u-Math.sin(f*.06)*2.2)<2.8&&f>=40&&f<=92&&g>.72;d<2.35?_=B.sandWarm:m?_=c:g<.72?_=o.style==="basalt"?B.basaltDark:B.rockSlate:o.style==="arch"&&d>13?_=B.ruinStone:_=d>11.5?B.grassBright:B.grassLush,l[h*3]=_.r,l[h*3+1]=_.g,l[h*3+2]=_.b}return s.setAttribute("color",new xt(l,3)),s}function ec(o,e,t,n){return oe(new Ke(o,e,t),n)}class w_{constructor(e,t,n,i){R(this,"group",new Ce);R(this,"enemies",[]);R(this,"orbs",[]);R(this,"lockReticle");R(this,"hitSparks",[]);R(this,"smokePuffs",[]);this.toonMaterial=t,this.audio=n,this.assets=i;const s=new xn(.95,1.25,4);this.lockReticle=new ee(s,new Pe({color:B.surgeGold,side:yt,depthTest:!1})),this.lockReticle.visible=!1,this.group.add(this.lockReticle);for(const r of e.islands){if(r.style==="arch"){const c=r.center.x+18,h=r.center.z-34;this.spawnEnemy("charger",`${r.id}-scout`,new T(c,Ze(r,c,h),h));continue}const a=r.center.x-10,l=r.center.z-12;if(this.spawnEnemy("charger",`${r.id}-c1`,new T(a,Ze(r,a,l),l)),r.style!=="atoll"){const c=r.center.x+15,h=r.center.z-14;this.spawnEnemy("turret",`${r.id}-t1`,new T(c,Ze(r,c,h)+1.5,h));const u=r.center.x-14,d=r.center.z+14;this.spawnEnemy("turret",`${r.id}-t2`,new T(u,Ze(r,u,d)+1.5,d))}else{const c=r.center.x+10,h=r.center.z+12;this.spawnEnemy("turret",`${r.id}-t1`,new T(c,Ze(r,c,h)+1.4,h))}}e.watchtowerPositions.forEach((r,a)=>{this.spawnEnemy("turret",`watchtower-t-${a}`,new T(r.x+1.5,11.7,r.z-1.5))})}spawnSanctumGuardians(e){e.forEach((t,n)=>{this.spawnEnemy(n===0?"charger":"turret",`sanctum-guardian-${n}`,t.clone())})}getSanctumGuardiansAlive(){return this.enemies.filter(e=>e.id.startsWith("sanctum-guardian-")&&e.alive).length}get targets(){return this.enemies}get defeatedCount(){return this.enemies.filter(e=>!e.alive).length}handleSwordStrike(e,t){for(const n of this.enemies){if(!n.alive)continue;const i=n.position.clone().sub(e.origin),s=Math.hypot(i.x,i.z),r=Math.abs(i.y);if(s>e.range+1.1||r>3.2)continue;const a=i.x/Math.max(.01,s),l=i.z/Math.max(.01,s);if(a*e.forward.x+l*e.forward.z<-.15&&s>1.4)continue;const h=e.damage*(n.staggered?1.5:1);this.damageEnemy(n,h,a*e.knockback,l*e.knockback,t,e.isFinisher||e.isCounter)}}hitEnemyByProjectile(e,t,n,i){for(const s of this.enemies)if(s.alive&&s.position.distanceTo(e)<=t+1.6)return this.damageEnemy(s,n,0,0,i,!0),!0;return!1}update(e,t,n,i,s,r){var a;e.isActive&&e.lockedTarget&&e.lockedTarget.alive?(this.lockReticle.visible=!0,this.lockReticle.position.copy(e.lockedTarget.position).add(new T(0,1.8,0)),this.lockReticle.lookAt(n.position),this.lockReticle.rotation.z=s*2.4):this.lockReticle.visible=!1;for(const l of this.enemies){if(!l.alive)continue;l.hitFlashTimer>0?(l.hitFlashTimer=Math.max(0,l.hitFlashTimer-i),l.root.scale.setScalar(1+Math.sin(l.hitFlashTimer*40)*.12)):l.root.scale.setScalar(1),l.actor&&(l.state==="stagger"?l.actor.play("hit"):l.state==="attack"?l.actor.play("attack"):l.state==="chase"?l.actor.play("run"):l.actor.play("idle"),l.actor.update(i)),(a=l.hpFillMesh.parent)==null||a.lookAt(n.position);const c=e.isActive?l.position.distanceTo(e.position):999;if(l.state==="stagger"){l.stateTimer-=i,l.root.rotation.z=Math.sin(s*24)*.25,l.telegraphMesh.visible=!1,l.stateTimer<=0&&(l.staggered=!1,l.state="idle",l.root.rotation.z=0),this.integrateEnemyGround(l,t,i);continue}l.kind==="charger"?this.updateCharger(l,e,t,c,i,s):this.updateTurret(l,e,c,i,s)}for(let l=this.orbs.length-1;l>=0;l--){const c=this.orbs[l];c.age+=i,c.pos.addScaledVector(c.vel,i),c.mesh.position.copy(c.pos);let h=c.age>4.5;if(!c.reflected&&e.isActive&&c.pos.distanceTo(e.position.clone().add(new T(0,1,0)))<1.65){const u=e.receiveIncomingAttack(c.pos,1);if(u==="parried"){c.reflected=!0;const d=c.owner.position.clone().add(new T(0,1.1,0)).sub(c.pos).normalize();c.vel.copy(d.multiplyScalar(28)),c.mesh.material.color.copy(B.runeCyan),c.age=0}else u==="hit"&&(this.spawnSparks(c.pos,B.orbMagenta,8),h=!0)}else c.reflected&&c.owner.alive&&c.pos.distanceTo(c.owner.position.clone().add(new T(0,1,0)))<2.2&&(this.damageEnemy(c.owner,6,0,0,r,!0),h=!0);h&&(this.group.remove(c.mesh),this.orbs.splice(l,1))}for(let l=this.hitSparks.length-1;l>=0;l--){const c=this.hitSparks[l];c.age+=i,c.mesh.position.addScaledVector(c.vel,i),c.vel.y-=16*i,c.mesh.scale.setScalar(Math.max(.01,1-c.age/.35)),c.age>=.35&&(this.group.remove(c.mesh),this.hitSparks.splice(l,1))}for(let l=this.smokePuffs.length-1;l>=0;l--){const c=this.smokePuffs[l];c.age+=i;const h=c.age/c.maxAge;c.mesh.position.addScaledVector(c.vel,i),c.vel.multiplyScalar(1-Math.min(1,i*4.5)),c.mesh.rotation.y+=i*3,c.mesh.rotation.x+=i*1.8;const u=h<.28?h/.28:Math.max(.01,1-(h-.28)/.72);c.mesh.scale.setScalar(c.baseScale*(.45+u*1.15)),c.mesh.material.opacity=Math.max(0,(1-h)*.92),c.age>=c.maxAge&&(this.group.remove(c.mesh),this.smokePuffs.splice(l,1))}}updateCharger(e,t,n,i,s,r){if(e.state==="idle")e.telegraphMesh.visible=!1,e.velocity.multiplyScalar(1-Math.min(1,s*6)),i<24&&(e.state="chase");else if(e.state==="chase")if(e.telegraphMesh.visible=!1,i>24*1.4)e.state="idle";else{const l=t.position.x-e.position.x,c=t.position.z-e.position.z;e.yawRad=Math.atan2(l,c),e.velocity.x=Math.sin(e.yawRad)*5.2,e.velocity.z=Math.cos(e.yawRad)*5.2,i<9.5&&(e.state="windup",e.stateTimer=.62,e.velocity.set(0,0,0))}else if(e.state==="windup"){const l=t.position.x-e.position.x,c=t.position.z-e.position.z;e.yawRad=Math.atan2(l,c),e.telegraphMesh.visible=!0;const h=1.15+Math.sin(r*28)*.25;e.telegraphMesh.scale.setScalar(h),e.stateTimer-=s,e.stateTimer<=0&&(e.state="attack",e.stateTimer=.45,e.telegraphMesh.visible=!1,e.velocity.x=Math.sin(e.yawRad)*16.5,e.velocity.z=Math.cos(e.yawRad)*16.5)}else if(e.state==="attack"){if(e.stateTimer-=s,i<2.25)if(t.receiveIncomingAttack(e.position,1)==="parried"){e.state="stagger",e.staggered=!0,e.stateTimer=2.6,e.velocity.x=-Math.sin(e.yawRad)*6,e.velocity.z=-Math.cos(e.yawRad)*6,this.spawnSparks(e.position.clone().add(new T(0,1.2,0)),B.surgeGold,12);return}else e.state="recover",e.stateTimer=.85;e.stateTimer<=0&&(e.state="recover",e.stateTimer=.75)}else e.state==="recover"&&(e.velocity.multiplyScalar(1-Math.min(1,s*6)),e.stateTimer-=s,e.stateTimer<=0&&(e.state="chase"));this.integrateEnemyGround(e,n,s)}updateTurret(e,t,n,i,s){if(e.root.position.y=e.homePos.y+Math.sin(s*2.5+e.homePos.x)*.28,e.position.y=e.root.position.y,!t.isActive||n>34){e.telegraphMesh.visible=!1,e.state="idle",e.root.rotation.y+=i*.8;return}const r=t.position.x-e.position.x,a=t.position.z-e.position.z;e.yawRad=Math.atan2(r,a),e.root.rotation.y=e.yawRad,e.state==="idle"||e.state==="recover"?(e.telegraphMesh.visible=!1,e.stateTimer-=i,e.stateTimer<=0&&(e.state="windup",e.stateTimer=.78)):e.state==="windup"&&(e.telegraphMesh.visible=!0,e.telegraphMesh.scale.set(1,1,Math.min(28,n)),e.stateTimer-=i,e.stateTimer<=0&&(e.telegraphMesh.visible=!1,this.fireOrb(e,t.position.clone().add(new T(0,1.1,0))),e.state="recover",e.stateTimer=2.2))}fireOrb(e,t){const n=e.position.clone().add(new T(0,1.3,0)),i=t.sub(n).normalize(),s=new ee(new Et(.52,1),new Pe({color:B.orbMagenta}));s.position.copy(n),this.group.add(s),this.orbs.push({mesh:s,pos:n,vel:i.multiplyScalar(17.5),reflected:!1,owner:e,age:0})}integrateEnemyGround(e,t,n){e.position.x+=e.velocity.x*n,e.position.z+=e.velocity.z*n,t.resolveActorCollision(e.position,e.velocity,.72,2.1);for(const s of this.enemies)s!==e&&s.alive&&Wc(e.position,e.velocity,.65,s.position,.65);const i=t.sampleGround(e.position.x,e.position.z);if(i.onLand)e.position.y=i.height;else{const s=e.homePos.x-e.position.x,r=e.homePos.z-e.position.z,a=Math.hypot(s,r)||1;e.position.x+=s/a*1.5,e.position.z+=r/a*1.5,e.velocity.set(0,0,0)}e.root.position.copy(e.position),e.root.rotation.y=e.yawRad}damageEnemy(e,t,n,i,s,r){e.hp=Math.max(0,e.hp-t),e.hitFlashTimer=.22,e.velocity.x+=n,e.velocity.z+=i,this.audio.playHitImpact(r);const a=e.position.clone().add(new T(0,1.35,0));this.spawnSparks(a,r?B.surgeGold:B.runeCyan,r?12:7);const l=e.hp/e.maxHp;e.hpFillMesh.scale.x=Math.max(.001,l),e.hp<=0?(e.alive=!1,e.root.visible=!1,this.spawnSparks(a,B.surgeGold,16),this.spawnDeathSmokePoof(a),s({killed:!0,enemyKind:e.kind,heavy:!0,damage:t,position:e.position.clone()})):s({killed:!1,enemyKind:e.kind,heavy:r,damage:t,position:e.position.clone()})}spawnDeathSmokePoof(e){const t=new Zt(.58,1),n=[new J("#4B2878"),new J("#8E44AD"),B.sailCream,B.surgeGold];for(let i=0;i<10;i++){const s=i/10*Math.PI*2+Math.random()*.35,r=n[i%n.length],a=new ee(t,new Pe({color:r,transparent:!0,opacity:.92,depthWrite:!1}));a.position.copy(e).add(new T(Math.cos(s)*.3,(Math.random()-.3)*.6,Math.sin(s)*.3)),this.group.add(a),this.smokePuffs.push({mesh:a,vel:new T(Math.cos(s)*(2.6+Math.random()*2.2),1.8+Math.random()*2.4,Math.sin(s)*(2.6+Math.random()*2.2)),age:0,maxAge:.56+Math.random()*.18,baseScale:.72+Math.random()*.55})}}spawnSparks(e,t,n){const i=new Et(.18,0),s=new Pe({color:t});for(let r=0;r<n;r++){const a=new ee(i,s);a.position.copy(e),this.group.add(a),this.hitSparks.push({mesh:a,vel:new T((Math.random()-.5)*11,3+Math.random()*7,(Math.random()-.5)*11),age:0})}}spawnEnemy(e,t,n){const i=new Ce;i.position.copy(n);let s,r=null;if(e==="charger"){if(r=this.assets.createAnimatedActor("enemy_charger",2.2),r)i.add(r.root);else{const h=oe(new Zt(.95,1),B.enemyCarapace);h.translate(0,.9,0),i.add(new ee(h,this.toonMaterial))}s=new ee(new xn(1.15,1.75,16),new Pe({color:B.enemyTelegraph,side:yt,transparent:!0,opacity:.85})),s.rotation.x=-Math.PI/2,s.position.y=.12,s.visible=!1,i.add(s)}else{if(r=this.assets.createAnimatedActor("enemy_mage",2.25),r)i.add(r.root);else{const u=oe(new Et(1.15,0),B.basaltDark);u.translate(0,1.35,0),i.add(new ee(It([u]),this.toonMaterial))}const h=new Ke(.14,.14,1);h.translate(0,0,.5),s=new ee(h,new Pe({color:B.orbMagenta,transparent:!0,opacity:.85})),s.position.set(0,1.35,.5),s.visible=!1,i.add(s)}const a=new Ce;a.position.set(0,e==="charger"?2.4:3.1,0);const l=new ee(new gi(1.8,.22),new Pe({color:"#102442",side:yt})),c=new ee(new gi(1.72,.14),new Pe({color:"#FF4B4B",side:yt}));c.position.z=.02,a.add(l,c),i.add(a),this.group.add(i),this.enemies.push({id:t,kind:e,position:n.clone(),homePos:n.clone(),velocity:new T,yawRad:0,hp:e==="charger"?6:5,maxHp:e==="charger"?6:5,alive:!0,staggered:!1,state:"idle",stateTimer:1,hitFlashTimer:0,root:i,actor:r,telegraphMesh:s,hpFillMesh:c})}}class T_{constructor(e){R(this,"group",new Ce);R(this,"breakables",[]);R(this,"debris",[]);R(this,"grassUniforms",null);this.audio=e}buildForIslands(e,t){this.buildSwayingGrassAndFlowers(e);const n=e[0];if(n){this.buildOutsetVillageDetails(n,t);const i=[[-4.6,46,"pot"],[-5.7,46.8,"pot"],[4.8,46,"pot"],[5.9,47.2,"bush"],[-6.5,53,"bush"],[6.8,54,"pot"],[-5.2,60,"pot"],[5.4,61,"bush"],[-10.2,54,"pot"],[10.8,55,"bush"]];for(const[s,r,a]of i){const l=Ze(n,s,r);this.spawnBreakable(a,new T(s,l,r))}}for(const i of e){const s=i.style==="atoll"?10:6;for(let r=0;r<s;r++){const a=r/s*Math.PI*2+i.seed*.7,l=i.radius*(i.style==="atoll"?.34+r%3*.14:.46+r%2*.12),c=i.center.x+Math.cos(a)*l,h=i.center.z+Math.sin(a)*l;if(i.style==="atoll"&&Math.abs(c)<4&&h<50)continue;const u=Ze(i,c,h);u<1.2||this.spawnBreakable(r%2===0?"pot":"bush",new T(c,u,h))}}}spawnBreakable(e,t){const n=new Ce;n.position.copy(t);const i=new ei({vertexColors:!0,gradientMap:Hi()});if(e==="pot"){const s=[],r=new As(.46,9,7);r.scale(1,1.15,1),r.translate(0,.48,0);const a=new st(.28,.34,.25,9);a.translate(0,.96,0);const l=new Ts(.29,.06,6,12);l.rotateX(Math.PI/2),l.translate(0,1.08,0);const c=new st(.47,.47,.14,9);c.translate(0,.56,0),s.push(oe(r,new J("#C96C3E")),oe(a,new J("#B35B30")),oe(l,new J("#E38B59")),oe(c,B.sailCream));const h=new ee(It(s),i);h.castShadow=!0,h.receiveShadow=!0,n.add(h)}else{const s=[],r=new Zt(.62,1);r.scale(1.15,.85,1.15),r.translate(0,.45,0);const a=new Zt(.42,0);a.translate(.32,.62,.18);const l=new Zt(.4,0);l.translate(-.28,.58,-.2),s.push(oe(r,new J("#2CA84F")),oe(a,B.grassBright),oe(l,B.grassLush));const c=new ee(It(s),i);c.castShadow=!0,c.receiveShadow=!0,n.add(c)}this.group.add(n),this.breakables.push({kind:e,position:t.clone(),mesh:n,broken:!1})}handleSwordStrike(e,t){for(const n of this.breakables)n.broken||Math.hypot(n.position.x-e.origin.x,n.position.z-e.origin.z)>e.range+.9||Math.abs(n.position.y-e.origin.y)>2.4||(n.broken=!0,n.mesh.visible=!1,this.audio.playHitImpact(!1),this.spawnDebris(n.position,n.kind),t(n.position.clone(),n.kind))}update(e,t,n){this.grassUniforms&&(this.grassUniforms.uTime.value=t,this.grassUniforms.uWindDir.value.set(e.direction.x,e.direction.z));for(let i=this.debris.length-1;i>=0;i--){const s=this.debris[i];s.age+=n,s.vel.y-=18*n,s.mesh.position.addScaledVector(s.vel,n),s.mesh.rotation.x+=s.rotVel.x*n,s.mesh.rotation.y+=s.rotVel.y*n,s.mesh.scale.setScalar(Math.max(.01,1-s.age/.55)),s.age>=.55&&(this.group.remove(s.mesh),this.debris.splice(i,1))}}spawnDebris(e,t){const n=t==="pot"?new J("#D17242"):B.grassBright,i=t==="pot"?new Sa(.18,0):new Et(.16,0),s=new Pe({color:n});for(let r=0;r<9;r++){const a=new ee(i,s);a.position.copy(e).add(new T((Math.random()-.5)*.4,.5+Math.random()*.3,(Math.random()-.5)*.4)),this.group.add(a),this.debris.push({mesh:a,vel:new T((Math.random()-.5)*8,3.5+Math.random()*4.5,(Math.random()-.5)*8),rotVel:new T(Math.random()*10,Math.random()*10,Math.random()*10),age:0})}}buildSwayingGrassAndFlowers(e){const t=[];for(const[f,g,_,m,p]of[[0,0,0,.14,.72],[-.14,.08,2.1,.22,.58],[.14,-.06,-2,.2,.64]]){const M=new Rt(.085,p,3);M.translate(0,p*.5,0),M.rotateZ(m),M.rotateY(_),M.translate(f,0,g),t.push(oe(M,B.grassBright))}const n=It(t),i={uTime:{value:0},uWindDir:{value:new Ve(1,0)}};this.grassUniforms=i;const s=new ei({vertexColors:!0,gradientMap:Hi()});s.onBeforeCompile=f=>{f.uniforms.uTime=i.uTime,f.uniforms.uWindDir=i.uWindDir,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
           uniform float uTime;
           uniform vec2 uWindDir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
           vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
           float swayAmt = smoothstep(0.05, 0.65, position.y);
           float gust = sin(uTime * 3.1 + instWorld.x * 0.22 + instWorld.z * 0.18) * 0.20 + 0.10;
           transformed.x += uWindDir.x * gust * swayAmt;
           transformed.z += uWindDir.y * gust * swayAmt;`)};const r=[],a=[],l=new Mt;let c=4242;const h=()=>(c=c*16807%2147483647,(c-1)/2147483646),u=[B.surgeGold,new J("#FFF6D6"),new J("#FF7A7A"),new J("#7CE8FF")];for(const f of e){const g=f.style==="atoll"?480:f.style==="arch"?360:220;for(let _=0;_<g*2&&r.length<1200;_++){const m=h()*Math.PI*2,p=Math.sqrt(h())*f.radius*.86,M=f.center.x+Math.cos(m)*p,S=f.center.z+Math.sin(m)*p;if(f.style==="atoll"&&Math.abs(M)<3.4&&S>36&&S<88)continue;const v=Ze(f,M,S);if(v<2.55)continue;const P=Math.abs(Ze(f,M+.8,S)-v),A=Math.abs(Ze(f,M,S+.8)-v);if(P>.72||A>.72)continue;l.position.set(M,v-.04,S),l.rotation.set(0,h()*Math.PI*2,0);const E=.85+h()*.8;l.scale.set(E,E*(.85+h()*.55),E),l.updateMatrix(),r.push(l.matrix.clone()),f.style!=="basalt"&&h()<.16&&a.push({pos:new T(M,v+.22,S),col:u[Math.floor(h()*u.length)]})}}const d=new ta(n,s,r.length);if(d.receiveShadow=!0,r.forEach((f,g)=>d.setMatrixAt(g,f)),d.instanceMatrix.needsUpdate=!0,this.group.add(d),a.length>0){const f=new xr(.16,0),g=new Pe({color:"#FFFFFF"}),_=new ta(f,g,a.length);a.forEach((m,p)=>{l.position.copy(m.pos),l.rotation.set(0,p*.7,0),l.scale.set(1.2,.55,1.2),l.updateMatrix(),_.setMatrixAt(p,l.matrix),_.setColorAt(p,m.col)}),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),this.group.add(_)}}buildOutsetVillageDetails(e,t){const n=[[-4.2,43],[4.2,43],[-5.2,56],[5.2,56],[-5,72],[5,72]];for(const[s,r]of n){const a=Ze(e,s,r),l=new Ce;l.position.set(s,a,r);const c=oe(new st(.11,.14,3,6),B.hullKeel);c.translate(0,1.5,0);const h=oe(new Ke(.85,.12,.12),B.hullCedar);h.translate(.32,2.85,0);const u=new ee(It([c,h]),t);u.castShadow=!0,u.receiveShadow=!0;const d=new ee(new Et(.26,0),new Pe({color:B.surgeGold}));d.position.set(.68,2.55,0),l.add(u,d),l.rotation.y=s<0?0:Math.PI,this.group.add(l)}const i=new ei({vertexColors:!0,gradientMap:Hi()});for(const[s,r,a]of[[-22,40,2.4],[23,42,2.8],[-28,66,3.1],[26,68,2.6],[-18,108,3.2],[19,106,2.9]]){const l=Ze(e,s,r),c=oe(new xr(a,0),B.rockSlate);c.scale(1.25,.78,1.05);const h=new ee(c,i);h.position.set(s,l+a*.25,r),h.rotation.set(.2,s*.3,.1),h.castShadow=!0,h.receiveShadow=!0,this.group.add(h)}}}class b_{constructor(e){R(this,"group",new Ce);R(this,"items",[]);R(this,"rupeeGeom");R(this,"heartGeom");this.audio=e;const t=new Et(.32,0);t.scale(.68,1.45,.42),this.rupeeGeom=t;const n=new Et(.3,1);n.scale(1.05,.95,.55),this.heartGeom=n}get activeCount(){return this.items.length}spawnEnemyLoot(e,t,n){const i=t?4:3;for(let s=0;s<i;s++){const r=s===0&&t?"rupee_gold":s===0?"rupee_blue":"rupee_green";this.spawnOne(r,e,s,i)}(n||Math.random()<.55)&&this.spawnOne("heart",e,i,i+1)}spawnChestShower(e){const t=["rupee_gold","rupee_blue","rupee_blue","rupee_green","heart"];t.forEach((n,i)=>this.spawnOne(n,e,i,t.length))}spawnPotDrop(e,t){t&&Math.random()<.45?this.spawnOne("heart",e,0,1):this.spawnOne(Math.random()<.25?"rupee_blue":"rupee_green",e,0,1)}spawnOne(e,t,n,i){const s=new Ce,r=e==="rupee_gold"?B.surgeGold:e==="rupee_blue"?B.runeCyan:e==="rupee_green"?new J("#35E86A"):new J("#FF4262"),a=new ee(e==="heart"?this.heartGeom:this.rupeeGeom,new Pe({color:r})),l=new ee(new xn(.34,.46,12),new Pe({color:r,side:yt,transparent:!0,opacity:.55,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=-.35,s.add(a,l);const c=t.clone().add(new T(0,1.15,0));s.position.copy(c),this.group.add(s);const h=n/Math.max(1,i)*Math.PI*2+Math.random()*.55,u=3.2+Math.random()*2.4,d=new T(Math.cos(h)*u,6.2+Math.random()*2.5,Math.sin(h)*u),f=e==="rupee_gold"?50:e==="rupee_blue"?25:e==="rupee_green"?10:1;this.items.push({kind:e,value:f,mesh:s,pos:c,vel:d,age:0,bounces:0})}update(e,t,n,i,s,r){for(let a=this.items.length-1;a>=0;a--){const l=this.items[a];if(l.age+=i,l.mesh.rotation.y+=i*3.4,t&&l.age>.28){const f=e.clone().add(new T(0,1,0)).sub(l.pos),g=f.length();if(g<1.3){l.kind==="heart"?this.audio.playCrosswindChime():this.audio.playCrosswindChime(),r({kind:l.kind,value:l.value,worldPos:l.pos.clone()}),this.group.remove(l.mesh),this.items.splice(a,1);continue}if(g<5.2){f.normalize();const _=we.lerp(18,8,g/5.2);l.vel.lerp(f.multiplyScalar(_),Math.min(1,i*10))}}l.vel.y-=19.5*i,l.pos.addScaledVector(l.vel,i);const c=n.sampleGround(l.pos.x,l.pos.z),h=c.onLand?c.height+.55:.45;l.pos.y<=h&&(l.pos.y=h,Math.abs(l.vel.y)>1.8&&l.bounces<3?(l.vel.y=-l.vel.y*.48,l.vel.x*=.65,l.vel.z*=.65,l.bounces++):(l.vel.y=0,l.vel.x*=1-Math.min(1,i*8),l.vel.z*=1-Math.min(1,i*8)));const u=l.bounces>=2?Math.sin(s*4.5+a)*.1:0;l.mesh.position.set(l.pos.x,l.pos.y+u,l.pos.z),l.age>18&&(l.mesh.visible=Math.floor(s*16)%2===0),l.age>22&&(this.group.remove(l.mesh),this.items.splice(a,1))}}}class E_{constructor(e,t=[]){R(this,"mesh");R(this,"material");R(this,"snapStep",dn.innerCellSize);this.sampler=e;const n=A_(dn.gridResolution,dn.innerCellSize,dn.horizonExtent),i=[];for(let s=0;s<4;s++)i.push(t[s]?t[s].clone():new nt(9999,9999,1,0));this.material=new an({uniforms:{uWaveA:{value:this.sampler.waveAUniforms},uWaveB:{value:this.sampler.waveBUniforms},uIslandCoasts:{value:i},uTime:{value:0},uSunDir:{value:bs.clone()},uDeepColor:{value:new J("#0E5EC2")},uMidColor:{value:new J("#1892E3")},uShallowColor:{value:new J("#2EE0D2")},uFoamColor:{value:B.oceanFoam.clone()},uSpecColor:{value:B.sunWarm.clone()},uFogColor:{value:B.fogTint.clone()},uFogNear:{value:dn.fogNear},uFogFar:{value:dn.fogFar}},vertexShader:`
        uniform vec4 uWaveA[4];
        uniform vec4 uWaveB[4];
        uniform float uTime;

        varying vec3 vPosWS;
        varying vec3 vNormalWS;
        varying float vCrest;

        void main() {
          vec4 baseWS = modelMatrix * vec4(position, 1.0);
          vec3 disp = vec3(0.0);
          vec3 tangent = vec3(1.0, 0.0, 0.0);
          vec3 binormal = vec3(0.0, 0.0, 1.0);
          float crestAccum = 0.0;
          float steepSum = 0.0001;

          const float GRAVITY = 9.81;
          const float TWO_PI = 6.28318530718;

          float camDist = length(baseWS.xz - cameraPosition.xz);
          float horizonFade = 1.0 - smoothstep(260.0, 620.0, camDist);

          for (int i = 0; i < 4; i++) {
            vec2 dir = uWaveA[i].xy;
            float steep = uWaveA[i].z;
            float wl = max(1.0, uWaveA[i].w);
            float amp = uWaveB[i].x * horizonFade;
            float spd = max(0.1, uWaveB[i].y);

            float k = TWO_PI / wl;
            float c = sqrt(GRAVITY / k) * spd;
            float f = k * (dot(dir, baseWS.xz) - c * uTime);
            float cosF = cos(f);
            float sinF = sin(f);
            float horiz = amp * steep;
            float ka = k * amp;
            float kas = ka * steep;

            disp.x += dir.x * horiz * cosF;
            disp.y += amp * sinF;
            disp.z += dir.y * horiz * cosF;

            tangent.x -= dir.x * dir.x * kas * sinF;
            tangent.y += dir.x * ka * cosF;
            tangent.z -= dir.x * dir.y * kas * sinF;

            binormal.x -= dir.x * dir.y * kas * sinF;
            binormal.y += dir.y * ka * cosF;
            binormal.z -= dir.y * dir.y * kas * sinF;

            crestAccum += max(0.0, sinF) * steep;
            steepSum += steep;
          }

          vec3 finalWS = baseWS.xyz + disp;
          vPosWS = finalWS;
          vNormalWS = normalize(cross(binormal, tangent));
          vCrest = clamp(crestAccum / steepSum, 0.0, 1.0);

          gl_Position = projectionMatrix * viewMatrix * vec4(finalWS, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec4 uIslandCoasts[4]; // (centerX, centerZ, coastRadius, seed)
        uniform vec3 uSunDir;
        uniform vec3 uDeepColor;
        uniform vec3 uMidColor;
        uniform vec3 uShallowColor;
        uniform vec3 uFoamColor;
        uniform vec3 uSpecColor;
        uniform vec3 uFogColor;
        uniform float uFogNear;
        uniform float uFogFar;

        varying vec3 vPosWS;
        varying vec3 vNormalWS;
        varying float vCrest;

        // Smooth value noise for painterly Wind-Waker wave curls
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float valueNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        void main() {
          vec3 n = normalize(vNormalWS);
          vec3 v = normalize(cameraPosition - vPosWS);
          vec3 l = normalize(uSunDir);

          // Check proximity to any island coast for turquoise shallows & animated surf rings!
          float minShoreDist = 999.0;
          for (int i = 0; i < 4; i++) {
            vec2 d = vPosWS.xz - uIslandCoasts[i].xy;
            float ang = atan(d.y, d.x);
            float seed = uIslandCoasts[i].w;
            float coastR = uIslandCoasts[i].z * (1.0 + 0.09 * sin(ang * 3.0 + seed) + 0.04 * cos(ang * 5.0 - seed * 1.7));
            float shoreDist = length(d) - coastR;
            minShoreDist = min(minShoreDist, shoreDist);
          }

          float shallowFactor = 1.0 - smoothstep(0.0, 22.0, minShoreDist);

          // Vibrant stepped 3-band Wind Waker ocean shading
          float ndotl = clamp(dot(n, l) * 0.5 + 0.5, 0.0, 1.0);
          float heightSig = clamp(vPosWS.y * 0.45 + 0.48, 0.0, 1.0);
          float metric = clamp(ndotl * 0.55 + heightSig * 0.45, 0.0, 1.0);

          float bandMid = smoothstep(0.38, 0.43, metric);
          float bandHigh = smoothstep(0.74, 0.79, metric);

          vec3 col = mix(uDeepColor, uMidColor, bandMid);
          col = mix(col, mix(uMidColor, uShallowColor, 0.55), bandHigh);
          // Vibrant tropical turquoise shallows around every island beach!
          col = mix(col, uShallowColor, smoothstep(0.18, 0.72, shallowFactor));

          // Delicate stylized Wind-Waker white foam wave curls (fine & crisp, never blobby!)
          float dist = length(vPosWS.xz - cameraPosition.xz);
          float detailFade = 1.0 - smoothstep(95.0, 260.0, dist);

          vec2 flowA = vPosWS.xz * 0.16 + vec2(0.45, 0.25) * uTime * 0.65;
          vec2 flowB = vPosWS.xz * 0.27 - vec2(0.22, 0.42) * uTime * 0.48;
          float nA = valueNoise(flowA + vec2(sin(flowB.y * 1.7) * 0.45, cos(flowB.x * 1.5) * 0.45));
          float nB = valueNoise(flowB);

          // Thin graceful white water contour lines
          float curlLine = smoothstep(0.038, 0.012, abs(nA - 0.52)) * 0.34 * detailFade;

          // Selective crisp whitecaps only on true wave peaks
          float crestMask = smoothstep(0.66, 0.74, vCrest + nB * 0.22) * 0.88 * detailFade;

          // Animated rhythmic white surf foam rings lapping against island shores!
          float surfWave = sin(minShoreDist * 1.15 - uTime * 2.8 + nA * 2.2);
          float surfRing = smoothstep(0.68, 0.84, surfWave) * (1.0 - smoothstep(0.0, 10.5, minShoreDist)) * step(-2.0, minShoreDist);
          float innerSurf = (1.0 - smoothstep(-0.5, 2.2, minShoreDist)) * 0.92;
          float shoreFoam = clamp(max(surfRing * 0.85, innerSurf), 0.0, 1.0);

          float totalFoam = clamp(max(max(curlLine, crestMask), shoreFoam), 0.0, 1.0);
          col = mix(col, uFoamColor, totalFoam);

          // Crisp sunlit sparkle glints
          vec3 h = normalize(l + v);
          float spec = pow(max(dot(n, h), 0.0), 56.0);
          float specBand = smoothstep(0.955, 0.972, spec);
          col += uSpecColor * specBand * 0.52;

          float fogT = smoothstep(uFogNear, uFogFar, length(cameraPosition - vPosWS));
          col = mix(col, uFogColor, fogT);

          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.mesh=new ee(n,this.material),this.mesh.frustumCulled=!1}setIslandCoasts(e){const t=this.material.uniforms.uIslandCoasts.value;for(let n=0;n<4;n++)e[n]?t[n].copy(e[n]):t[n].set(9999,9999,1,0)}update(e,t,n,i,s){this.material.uniforms.uTime.value=e,n&&this.material.uniforms.uSunDir.value.copy(n),i&&this.material.uniforms.uSpecColor.value.copy(i),s&&this.material.uniforms.uFogColor.value.copy(s),this.mesh.position.set(Math.round(t.x/this.snapStep)*this.snapStep,0,Math.round(t.z/this.snapStep)*this.snapStep)}}function A_(o,e,t){const n=o+1,i=n*n,s=new Float32Array(i*3),r=o/2,a=r*e*.72,l=Math.max(t-a,a),c=g=>{const _=Math.abs(g),m=Math.sign(g),p=.72;if(_<=p){const S=_/p*a;return m*Math.round(S/e)*e}const M=(_-p)/(1-p);return m*(a+l*M*M*M)};let h=0;for(let g=0;g<n;g++){const _=c((g-r)/r);for(let m=0;m<n;m++){const p=c((m-r)/r);s[h++]=p,s[h++]=0,s[h++]=_}}const u=new Uint32Array(o*o*6);let d=0;for(let g=0;g<o;g++)for(let _=0;_<o;_++){const m=g*n+_,p=m+1,M=m+n,S=M+1;u[d++]=m,u[d++]=M,u[d++]=p,u[d++]=p,u[d++]=M,u[d++]=S}const f=new At;return f.setAttribute("position",new xt(s,3)),f.setIndex(new xt(u,1)),f}const R_=9.81,C_=Math.PI*2;class P_{constructor(e=dn.waves){R(this,"packed");R(this,"waveAUniforms");R(this,"waveBUniforms");R(this,"time",0);this.packed=e.map(t=>{const n=t.dirDeg*Math.PI/180,i=Math.cos(n),s=Math.sin(n),r=C_/Math.max(1,t.wavelength),a=Math.sqrt(R_/r)*t.speed;return{dirX:i,dirZ:s,steepness:t.steepness,wavelength:t.wavelength,amplitude:t.amplitude,speed:t.speed,k:r,c:a}}),this.waveAUniforms=this.packed.map(t=>new nt(t.dirX,t.dirZ,t.steepness,t.wavelength)),this.waveBUniforms=this.packed.map(t=>new nt(t.amplitude,t.speed,0,0))}sample(e,t,n=this.time){let i=e,s=t;for(let S=0;S<2;S++){let v=0,P=0;for(let A=0;A<this.packed.length;A++){const E=this.packed[A],C=E.k*(E.dirX*i+E.dirZ*s-E.c*n),x=E.amplitude*E.steepness*Math.cos(C);v+=E.dirX*x,P+=E.dirZ*x}i=e-v,s=t-P}let r=0,a=1,l=0,c=0,h=0,u=0,d=1,f=0,g=1e-4;for(let S=0;S<this.packed.length;S++){const v=this.packed[S],P=v.k*(v.dirX*i+v.dirZ*s-v.c*n),A=Math.cos(P),E=Math.sin(P),C=v.k*v.amplitude,x=C*v.steepness;r+=v.amplitude*E,a-=v.dirX*v.dirX*x*E,l+=v.dirX*C*A,c-=v.dirX*v.dirZ*x*E,h-=v.dirX*v.dirZ*x*E,u+=v.dirZ*C*A,d-=v.dirZ*v.dirZ*x*E,f+=Math.max(0,E)*v.steepness,g+=v.steepness}const _=u*c-d*l,m=d*a-h*c,p=h*l-u*a,M=1/Math.max(1e-5,Math.hypot(_,m,p));return{height:r,normal:new T(_*M,m*M,p*M),crestFactor:Math.max(0,Math.min(1,f/g))}}}class I_{constructor(e=9){R(this,"group",new Ce);R(this,"gulls",[]);const t=new Pe({color:B.oceanFoam}),n=new Pe({color:B.outlineInk}),i=new Pe({color:B.surgeGold});for(let s=0;s<e;s++){const r=new Ce,a=new ee(new Ke(.22,.16,.72),t),l=new ee(new Ke(.1,.08,.26),i);l.position.set(0,-.01,.44);const c=new Ke(.88,.05,.28);c.translate(.44,0,0);const h=new ee(c,t);h.position.set(.08,.04,.05);const u=new ee(new Ke(.24,.055,.24),n);u.position.set(.82,0,0),h.add(u);const d=new Ke(.88,.05,.28);d.translate(-.44,0,0);const f=new ee(d,t);f.position.set(-.08,.04,.05);const g=new ee(new Ke(.24,.055,.24),n);g.position.set(-.82,0,0),f.add(g),r.add(a,l,f,h),this.group.add(r),this.gulls.push({group:r,wingL:f,wingR:h,orbitAngle:s/e*Math.PI*2,orbitRadius:16+s%4*9,heightOffset:10+s%3*4.5,speed:.42+s%3*.14,flapPhase:s*1.3})}}update(e,t,n){for(const i of this.gulls){i.orbitAngle+=i.speed*n;const s=e.x+Math.cos(i.orbitAngle)*i.orbitRadius,r=e.z+Math.sin(i.orbitAngle)*i.orbitRadius,a=i.heightOffset+Math.sin(t*1.4+i.flapPhase)*2.2;i.group.position.set(s,a,r),i.group.rotation.y=-i.orbitAngle,i.group.rotation.z=.22;const l=Math.sin(t*7.2+i.flapPhase)*.42;i.wingR.rotation.z=l,i.wingL.rotation.z=-l}}}class D_{constructor(e,t){R(this,"group",new Ce);R(this,"treasureSites",[]);R(this,"cannonballs",[]);R(this,"cannonCooldown",0);R(this,"sonarRing");R(this,"sonarActive",!1);R(this,"sonarRadius",0);R(this,"sonarOrigin",new T);R(this,"serpentHeadPos",new T(12,0,290));R(this,"serpentHp",12);R(this,"serpentMaxHp",12);R(this,"serpentAlive",!0);R(this,"serpentCenter",new T(12,0,295));R(this,"serpentAngle",0);R(this,"serpentFlashTimer",0);R(this,"serpentSegments",[]);R(this,"cannonDamage",2);this.toonMaterial=e,this.audio=t;const n=new xn(.92,1,48);n.rotateX(-Math.PI/2),this.sonarRing=new ee(n,new Pe({color:B.runeCyan,side:yt,transparent:!0,opacity:0,depthWrite:!1})),this.sonarRing.visible=!1,this.group.add(this.sonarRing),[[-42,62,120],[98,120,150],[82,235,180],[-112,165,160],[14,245,220],[180,-30,175],[155,-210,210],[-120,-140,190],[-80,-275,230],[-260,60,200],[-60,360,260],[275,130,240]].forEach(([s,r,a],l)=>{const c=new ee(new xn(2.6,3.8,24),new Pe({color:B.surgeGold,side:yt,transparent:!0,opacity:.78,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(s,.2,r),c.visible=l===0;const h=new ee(new st(.55,1.3,38,10,1,!0),new Pe({color:B.surgeGold,transparent:!0,opacity:.32,side:yt,depthWrite:!1}));h.position.set(s,19,r),h.visible=l===0,this.group.add(c,h),this.treasureSites.push({id:`salvage-${l}`,position:new T(s,0,r),revealed:l===0,salvaged:!1,rewardGold:a,ringMesh:c,pillarMesh:h})});for(let s=0;s<12;s++){const r=new Ce,a=[],l=s===0?1.85:Math.max(.55,1.65-s*.1),c=new Zt(l,1);c.scale(.95,.88,1.55),a.push(oe(c,s%2===0?B.serpentTeal:B.serpentBelly));const h=new Rt(l*.42,l*1.45,4);if(h.scale(.28,1,1.15),h.rotateX(-.35),h.translate(0,l*1.12,-.15),a.push(oe(h,B.serpentSpine)),s===0){const u=new Rt(1.35,3.2,7);u.rotateX(Math.PI*.5),u.translate(0,-.1,2.3),a.push(oe(u,B.serpentTeal));for(const f of[-1,1]){const g=new Rt(.32,2.8,6);g.rotateX(-.55),g.rotateZ(-f*.35),g.translate(f*1.15,1.85,-.35),a.push(oe(g,B.surgeGold))}const d=new ee(new Ke(2.4,.48,.35),new Pe({color:B.surgeGold}));d.position.set(0,.52,1.85),r.add(d)}r.add(new ee(It(a),this.toonMaterial)),this.group.add(r),this.serpentSegments.push(r)}}triggerSonarPing(e){this.sonarActive=!0,this.sonarRadius=3,this.sonarOrigin.set(e.x,.35,e.z),this.sonarRing.visible=!0,this.sonarRing.position.copy(this.sonarOrigin),this.audio.playSonarPing();let t=0;for(const n of this.treasureSites)!n.salvaged&&!n.revealed&&n.position.distanceTo(this.sonarOrigin)<=185&&(n.revealed=!0,n.ringMesh.visible=!0,n.pillarMesh.visible=!0,t++);return t}findSalvageCandidate(e){for(const t of this.treasureSites)if(!t.salvaged&&t.revealed&&Math.hypot(e.x-t.position.x,e.z-t.position.z)<=15)return t;return null}salvageSite(e){e.salvaged||(e.salvaged=!0,e.ringMesh.visible=!1,e.pillarMesh.visible=!1,this.audio.playTreasureFanfare())}setSerpentDefeated(){this.serpentAlive=!1,this.serpentHp=0,this.serpentSegments.forEach(e=>e.visible=!1)}fireBoatCannon(e,t,n){if(this.cannonCooldown>0)return!1;this.cannonCooldown=.48;const i=e.clone().add(new T(t.x*2.8,1.6,t.z*2.8)),s=new ee(new Zt(.45,1),new Pe({color:B.surgeGold}));s.position.copy(i),this.group.add(s);const r=new T(t.x*52+n.x*.45,8.5,t.z*52+n.z*.45);return this.cannonballs.push({mesh:s,pos:i,vel:r,age:0}),this.audio.playCannonFire(),!0}update(e,t,n,i,s){if(this.cannonCooldown>0&&(this.cannonCooldown=Math.max(0,this.cannonCooldown-n)),this.sonarActive){this.sonarRadius+=n*95;const r=this.sonarRadius/185;this.sonarRing.scale.setScalar(this.sonarRadius),this.sonarRing.position.y=t.sample(this.sonarOrigin.x,this.sonarOrigin.z).height+.35,this.sonarRing.material.opacity=Math.max(0,(1-r)*.72),r>=1&&(this.sonarActive=!1,this.sonarRing.visible=!1)}for(const r of this.treasureSites){if(r.salvaged||!r.revealed)continue;const a=t.sample(r.position.x,r.position.z).height;r.ringMesh.position.y=a+.16;const l=1+Math.sin(i*4+r.position.x)*.12;r.ringMesh.scale.setScalar(l)}if(this.serpentAlive){this.serpentAngle+=n*.42,this.serpentFlashTimer>0&&(this.serpentFlashTimer=Math.max(0,this.serpentFlashTimer-n));const r=54;for(let a=0;a<this.serpentSegments.length;a++){const l=this.serpentSegments[a],c=this.serpentAngle-a*.085,h=this.serpentCenter.x+Math.cos(c)*r,u=this.serpentCenter.z+Math.sin(c)*r,d=t.sample(h,u).height,f=Math.sin(i*2.8-a*.55)*4.4+(a===0?1.8:.4);l.position.set(h,d+f,u);const g=c+.05,_=this.serpentCenter.x+Math.cos(g)*r,m=this.serpentCenter.z+Math.sin(g)*r;l.rotation.y=Math.atan2(_-h,m-u),this.serpentFlashTimer>0?l.scale.setScalar(1+Math.sin(this.serpentFlashTimer*45)*.18):l.scale.setScalar(1),a===0&&this.serpentHeadPos.copy(l.position)}}for(let r=this.cannonballs.length-1;r>=0;r--){const a=this.cannonballs[r];a.age+=n,a.vel.y-=17.5*n,a.pos.addScaledVector(a.vel,n),a.mesh.position.copy(a.pos);let l=a.age>3.6;if(this.serpentAlive){for(let h=0;h<this.serpentSegments.length;h++)if(a.pos.distanceTo(this.serpentSegments[h].position)<4){this.serpentHp=Math.max(0,this.serpentHp-this.cannonDamage),this.serpentFlashTimer=.28,this.audio.playHitImpact(!0);const u=this.serpentHp<=0;u&&(this.serpentAlive=!1,this.serpentSegments.forEach(d=>d.visible=!1),this.audio.playTreasureFanfare()),s.onSerpentHit(u),l=!0;break}}!l&&s.onCannonHitEnemy(a.pos)&&(l=!0);const c=t.sample(a.pos.x,a.pos.z).height;!l&&a.pos.y<=c&&(s.onCannonSplash(a.pos),a.pos.distanceTo(e)<90&&this.audio.playSplash(.5),l=!0),l&&(this.group.remove(a.mesh),this.cannonballs.splice(r,1))}}}class L_{constructor(){R(this,"mesh");R(this,"domeMaterial");R(this,"cloudGroup",new Ce);R(this,"cloudMats",[]);R(this,"sunDir",bs.clone());R(this,"sunColor",B.sunWarm.clone());R(this,"fogColor",B.fogTint.clone());R(this,"timeOfDay",.16);R(this,"dayZenith",new J("#1B7BF0"));R(this,"dayHorizon",new J("#ADEBFF"));R(this,"sunsetZenith",new J("#2B3F7E"));R(this,"sunsetHorizon",new J("#FFA266"));R(this,"nightZenith",new J("#091633"));R(this,"nightHorizon",new J("#1E4175"));R(this,"curZenith",new J);R(this,"curHorizon",new J);R(this,"curCloud",new J("#FFFFFF"));this.mesh=new Ce;const e=new As(1050,32,20);this.domeMaterial=new an({side:Gt,depthWrite:!1,uniforms:{uTime:{value:0},uZenith:{value:this.dayZenith.clone()},uHorizon:{value:this.dayHorizon.clone()},uGround:{value:B.skyGround.clone()},uSunColor:{value:B.sunWarm.clone()},uSunDir:{value:bs.clone()},uNightAmount:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uNightAmount;

        varying vec3 vDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(234.34, 435.345));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        void main() {
          vec3 dir = normalize(vDir);
          float up = clamp(dir.y, 0.0, 1.0);
          float down = clamp(-dir.y, 0.0, 1.0);

          vec3 sky = mix(uHorizon, uZenith, pow(up, 0.58));
          sky = mix(sky, uGround, smoothstep(0.0, 0.20, down));

          if (uNightAmount > 0.05 && dir.y > 0.08) {
            vec2 starUv = floor(vec2(atan(dir.z, dir.x) * 44.0, dir.y * 65.0));
            float h = hash21(starUv);
            if (h > 0.985) {
              float twinkle = 0.65 + 0.35 * sin(uTime * 4.5 + h * 120.0);
              sky += vec3(1.0, 0.96, 0.85) * twinkle * uNightAmount * smoothstep(0.08, 0.25, dir.y);
            }
          }

          vec3 bodyDir = normalize(uSunDir);
          float sunDot = dot(dir, bodyDir);
          float disc = smoothstep(0.9964, 0.9976, sunDot);
          float halo = smoothstep(0.955, 0.995, sunDot) * 0.26;
          sky = mix(sky, uSunColor, clamp(disc + halo, 0.0, 1.0));

          gl_FragColor = vec4(sky, 1.0);
        }
      `});const t=new ee(e,this.domeMaterial);t.frustumCulled=!1,this.mesh.add(t);const n=new Zt(1,1),i=16;for(let s=0;s<i;s++){const r=new Pe({color:"#FFFFFF",transparent:!0,opacity:.92,depthWrite:!1});this.cloudMats.push(r);const a=new Ce,l=s/i*Math.PI*2,c=460+s%3*85,h=105+s%4*28;a.position.set(Math.cos(l)*c,h,Math.sin(l)*c),a.lookAt(0,h,0);const u=[[0,4,0,26],[-22,-2,2,19],[24,-1,-2,21],[-10,9,-4,17],[12,8,4,16]];for(const[d,f,g,_]of u){const m=new ee(n,r);m.position.set(d,f,g),m.scale.set(_*1.25,_*.72,_*.75),a.add(m)}this.cloudGroup.add(a)}this.mesh.add(this.cloudGroup)}update(e,t,n){this.timeOfDay=(this.timeOfDay+t/720)%1;const i=this.timeOfDay*Math.PI*2,s=Math.sin(i),r=we.clamp(-s*1.6,0,1),a=we.clamp(1-Math.abs(s)*2.4,0,1);this.curZenith.copy(this.dayZenith).lerp(this.sunsetZenith,a).lerp(this.nightZenith,r),this.curHorizon.copy(this.dayHorizon).lerp(this.sunsetHorizon,a).lerp(this.nightHorizon,r),this.curCloud.set("#FFFFFF").lerp(new J("#FFD7A8"),a).lerp(new J("#47689E"),r),this.sunColor.set("#FFF5DC").lerp(new J("#FFB266"),a).lerp(new J("#A8D4FF"),r),this.fogColor.copy(this.curHorizon).lerp(this.curZenith,.12);const l=Math.max(.28,Math.abs(s)*.68+.22),c=i*.7+.8;this.sunDir.set(Math.cos(c)*.72,l,Math.sin(c)*.72).normalize();const h=this.domeMaterial.uniforms;h.uTime.value=e,h.uZenith.value.copy(this.curZenith),h.uHorizon.value.copy(this.curHorizon),h.uSunColor.value.copy(this.sunColor),h.uSunDir.value.copy(this.sunDir),h.uNightAmount.value=r,this.cloudGroup.rotation.y=e*.004;for(const d of this.cloudMats)d.color.copy(this.curCloud),d.opacity=.9-r*.45;this.mesh.position.copy(n);const u=r>.45?"STARLIGHT":a>.45?"GOLDEN HOUR":"HIGH SUN";return{timeOfDay:this.timeOfDay,sunDir:this.sunDir,sunColor:this.sunColor,fogColor:this.fogColor,label:u}}}class F_{constructor(e,t,n,i){R(this,"id","tempest-construct");R(this,"position",new T);R(this,"alive",!0);R(this,"staggered",!1);R(this,"hp",28);R(this,"maxHp",28);R(this,"group",new Ce);R(this,"arenaCenter");R(this,"arenaFloorY");R(this,"bodyGroup",new Ce);R(this,"shieldOrbit",new Ce);R(this,"bossActor");R(this,"coreMesh");R(this,"shockwaveMesh");R(this,"orbs",[]);R(this,"orbitAngle",0);R(this,"attackCooldown",2);R(this,"staggerTimer",0);R(this,"hitFlashTimer",0);R(this,"shockwaveRadius",0);R(this,"shockwaveActive",!1);if(this.audio=n,this.arenaFloorY=Ze(e,e.center.x,e.center.z),this.arenaCenter=new T(e.center.x,this.arenaFloorY,e.center.z),this.position.set(this.arenaCenter.x,this.arenaFloorY+4.5,this.arenaCenter.z),this.bossActor=i.createAnimatedActor("boss_knight",5.8),this.bossActor)this.bossActor.hideMeshesMatching(["1h_sword","badge_shield","rectangle_shield","round_shield"]),this.bossActor.root.position.y=-2.6,this.bodyGroup.add(this.bossActor.root);else{const r=new ee(ec(3.8,5.2,3.2,B.basaltDark),t);this.bodyGroup.add(r)}this.coreMesh=new ee(new Et(.95,0),new Pe({color:B.runeCyan})),this.coreMesh.position.set(0,3.8,0),this.bodyGroup.add(this.coreMesh);for(let r=0;r<4;r++){const a=r/4*Math.PI*2,l=new ee(ec(1.4,2.6,.45,B.ruinStone),t);l.position.set(Math.cos(a)*4.4,0,Math.sin(a)*4.4),l.rotation.y=-a+Math.PI/2,this.shieldOrbit.add(l)}this.bodyGroup.add(this.shieldOrbit),this.bodyGroup.position.copy(this.position),this.group.add(this.bodyGroup);const s=new xn(.86,1,40);s.rotateX(-Math.PI/2),this.shockwaveMesh=new ee(s,new Pe({color:B.surgeGold,side:yt,transparent:!0,opacity:.8,depthWrite:!1})),this.shockwaveMesh.visible=!1,this.group.add(this.shockwaveMesh)}get isPhase2(){return this.hp<=this.maxHp*.5}get hpRatio(){return Math.max(0,this.hp/this.maxHp)}setDefeated(){this.alive=!1,this.hp=0,this.bodyGroup.visible=!1,this.shockwaveMesh.visible=!1}handleSwordStrike(e,t){if(!this.alive||this.position.distanceTo(e.origin)>e.range+3.4)return;const i=e.damage*(this.staggered?1.8:.75);this.applyDamage(i,t)}update(e,t,n,i,s){if(!this.alive)return!1;const r=e.isActive?e.position.distanceTo(this.arenaCenter):999,a=e.isActive&&r<48;if(this.coreMesh.rotation.y+=t*2.5,this.shieldOrbit.rotation.y+=t*(this.staggered?.3:this.isPhase2?2.4:1.3),this.bossActor&&(this.bossActor.play(this.staggered?"hit":a?"attack":"idle"),this.bossActor.update(t)),this.hitFlashTimer>0?(this.hitFlashTimer=Math.max(0,this.hitFlashTimer-t),this.bodyGroup.scale.setScalar(1+Math.sin(this.hitFlashTimer*40)*.14)):this.bodyGroup.scale.setScalar(1),this.staggered)this.staggerTimer-=t,this.position.y=we.lerp(this.position.y,this.arenaFloorY+2.1,Math.min(1,t*6)),this.bodyGroup.rotation.z=Math.sin(n*18)*.2,this.staggerTimer<=0&&(this.staggered=!1,this.bodyGroup.rotation.z=0);else{this.orbitAngle+=t*(this.isPhase2?.82:.48);const l=a?11.5:7,c=this.arenaCenter.x+Math.cos(this.orbitAngle)*l,h=this.arenaCenter.z+Math.sin(this.orbitAngle)*l,u=this.arenaFloorY+4.4+Math.sin(n*2.2)*.9;if(this.position.lerp(new T(c,u,h),Math.min(1,t*3)),a){const d=Math.atan2(e.position.x-this.position.x,e.position.z-this.position.z);this.bodyGroup.rotation.y=d}a&&(this.attackCooldown-=t,this.attackCooldown<=0&&(this.isPhase2&&Math.random()<.45&&!this.shockwaveActive?(this.triggerShockwave(),this.attackCooldown=2.6):(this.fireOrbVolley(e.position,this.isPhase2?3:1),this.attackCooldown=this.isPhase2?2.4:3)))}if(this.bodyGroup.position.copy(this.position),this.shockwaveActive){if(this.shockwaveRadius+=t*16.5,this.shockwaveMesh.scale.setScalar(this.shockwaveRadius),this.shockwaveMesh.position.set(this.position.x,this.arenaFloorY+.5,this.position.z),e.isActive){const l=Math.hypot(e.position.x-this.position.x,e.position.z-this.position.z),c=e.position.y-this.arenaFloorY;Math.abs(l-this.shockwaveRadius)<1.3&&c<1.35&&e.receiveIncomingAttack(this.position,1)}this.shockwaveRadius>29&&(this.shockwaveActive=!1,this.shockwaveMesh.visible=!1)}for(let l=this.orbs.length-1;l>=0;l--){const c=this.orbs[l];c.age+=t,c.pos.addScaledVector(c.vel,t),c.mesh.position.copy(c.pos);let h=c.age>5;if(!c.reflected&&e.isActive&&c.pos.distanceTo(e.position.clone().add(new T(0,1.1,0)))<1.8){const u=e.receiveIncomingAttack(c.pos,1);if(u==="parried"){c.reflected=!0;const d=this.position.clone().sub(c.pos).normalize();c.vel.copy(d.multiplyScalar(34)),c.mesh.material.color.copy(B.runeCyan),c.age=0}else u==="hit"&&(h=!0)}else if(c.reflected&&c.pos.distanceTo(this.position)<3.6){const u=!this.isPhase2;this.staggered=!0,this.staggerTimer=4.2,this.applyDamage(5,i),u&&this.isPhase2&&this.alive&&s(),h=!0}h&&(this.group.remove(c.mesh),this.orbs.splice(l,1))}return a}triggerShockwave(){this.shockwaveActive=!0,this.shockwaveRadius=2,this.shockwaveMesh.visible=!0,this.audio.playSurgeActivate()}fireOrbVolley(e,t){const n=this.position.clone(),i=e.clone().add(new T(0,1.1,0)).sub(n).normalize();for(let s=0;s<t;s++){const r=(s-(t-1)*.5)*.24,a=i.clone().applyAxisAngle(new T(0,1,0),r),l=new ee(new Et(.68,1),new Pe({color:B.orbMagenta}));l.position.copy(n),this.group.add(l),this.orbs.push({mesh:l,pos:n.clone(),vel:a.multiplyScalar(18.5),reflected:!1,age:0})}this.audio.playSonarPing()}applyDamage(e,t){this.hp=Math.max(0,this.hp-e),this.hitFlashTimer=.25,this.audio.playHitImpact(!0);const n=this.hp<=0;n&&(this.setDefeated(),this.audio.playWarpMelody()),t(n)}}function N_(o={}){return new an({side:o.side??wn,uniforms:{uBaseColor:{value:o.baseColor??new J("#ffffff")},uShadowColor:{value:o.shadowColor??B.shadowCobalt},uSunDir:{value:bs.clone()},uSunColor:{value:B.sunWarm},uRimColor:{value:B.sunWarm},uRimIntensity:{value:o.rimIntensity??.45},uBands:{value:o.bands??3},uFogColor:{value:B.fogTint},uFogNear:{value:dn.fogNear},uFogFar:{value:dn.fogFar}},vertexShader:`
      attribute vec3 color;
      varying vec3 vColor;
      varying vec3 vNormalWS;
      varying vec3 vPosWS;

      void main() {
        vColor = color;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vPosWS = worldPos.xyz;
        vNormalWS = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform vec3 uBaseColor;
      uniform vec3 uShadowColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uRimColor;
      uniform float uRimIntensity;
      uniform float uBands;
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;

      varying vec3 vColor;
      varying vec3 vNormalWS;
      varying vec3 vPosWS;

      float quantize(float v, float bands) {
        float s = clamp(v, 0.0, 1.0) * bands;
        float idx = floor(s);
        float f = fract(s);
        return clamp((idx + smoothstep(0.47, 0.53, f)) / bands, 0.0, 1.0);
      }

      void main() {
        vec3 n = normalize(vNormalWS);
        if (!gl_FrontFacing) n = -n;
        vec3 v = normalize(cameraPosition - vPosWS);
        vec3 l = normalize(uSunDir);

        float ndotl = dot(n, l) * 0.5 + 0.5;
        float band = quantize(ndotl, uBands);

        vec3 albedo = uBaseColor * vColor;
        vec3 shaded = mix(albedo, albedo * uShadowColor, 0.62);
        vec3 lit = mix(shaded, albedo * uSunColor, band);

        float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.4);
        float sunMask = smoothstep(0.12, 0.45, dot(n, l));
        float rim = smoothstep(0.50, 0.56, fresnel * sunMask);
        lit += uRimColor * rim * uRimIntensity;

        // Warm sky ambient bounce
        lit += albedo * vec3(0.14, 0.21, 0.30) * 0.35;

        float dist = length(cameraPosition - vPosWS);
        float fogT = smoothstep(uFogNear, uFogFar, dist);
        vec3 finalCol = mix(lit, uFogColor, fogT);

        gl_FragColor = vec4(finalCol, 1.0);
      }
    `})}async function U_(){var w;const o=document.getElementById("app");if(!o)throw new Error("Missing #app container");const e=document.createElement("div");e.style.cssText="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#0E4D92;color:#FFD147;font-family:Segoe UI,sans-serif;font-weight:900;letter-spacing:3px;font-size:18px;z-index:99;",e.textContent="LOADING WINDWAKE 3D ASSETS...",o.appendChild(e);const t=new m_;await t.preloadAll(),e.remove();const n=new o0({antialias:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.setSize(window.innerWidth,window.innerHeight),n.outputColorSpace=bt,n.toneMapping=sc,n.toneMappingExposure=1.08,n.shadowMap.enabled=!0,n.shadowMap.type=nc,n.domElement.className="webgl-canvas",o.appendChild(n.domElement);const i=new Lu;i.background=B.skyHorizon;const s=new Bc("#FFF7E0",1.85);s.position.set(-60,85,-60),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=10,s.shadow.camera.far=260;const r=72;s.shadow.camera.left=-r,s.shadow.camera.right=r,s.shadow.camera.top=r,s.shadow.camera.bottom=-r,s.shadow.bias=-5e-4,s.shadow.normalBias=.04;const a=new nd("#BCEEFF","#2E538C",.92);i.add(s,s.target,a);const l=new Yt(58,window.innerWidth/window.innerHeight,.2,1300),c=new A0(l),h=new h0,u=new l0(n.domElement),d=new a0,f=new c0,g=()=>d.unlock();window.addEventListener("keydown",g,{once:!0}),window.addEventListener("pointerdown",g,{once:!0});const _=new L_;i.add(_.mesh);const m=N_(),p=new M_(m,t,d);i.add(p.group);const M=new T_(d);M.buildForIslands(p.islands,m),i.add(M.group);const S=new P_,v=new E_(S,p.getIslandCoastUniforms());i.add(v.mesh);const P=new I_(9);i.add(P.group);const A=new P0,E=new R0(18);i.add(E.group);const C=new E0(80);i.add(C.group);const x=v0(m,t);x.root.traverse(F=>{F instanceof ee&&(F.castShadow=!0,F.receiveShadow=!0)}),i.add(x.root);const y=new w_(p,m,d,t);i.add(y.group);const L=new D_(m,d);i.add(L.group);const k=new F_(p.bossIsland,m,d,t);i.add(k.group);const z=new b_(d);i.add(z.group);let V=!1,$=!1,q=!1,ne=!1,X=!1,ae=0,de=!1,ye=0,Ue=0,rt=1;const Z=()=>{I.maxHearts=f.maxHearts,I.hearts=Math.min(I.hearts,I.maxHearts),I.swordDamageMultiplier=f.swordDamageMultiplier,ie.speedMultiplier=f.sailSpeedMultiplier,L.cannonDamage=f.cannonDamage},ce=()=>{for(const F of f.data.litBeaconIds){const G=p.islands.find(K=>K.id===F);G&&p.igniteShrine(G.shrine)}for(const F of f.data.openedChestIds){const G=p.chests.find(K=>K.id===F);G&&p.openChest(G)}for(const F of f.data.salvagedIds){const G=L.treasureSites.find(K=>K.id===F);G&&L.salvageSite(G)}f.data.serpentDefeated&&L.setSerpentDefeated(),f.data.tempestDefeated&&k.setDefeated(),Z(),I.healFull()},Te=()=>{const F=h.mode==="OnFoot"?I.position:ie.position;return{islands:p.islands,playerX:F.x,playerZ:F.z,watchtowers:p.watchtowerPositions.map(G=>({x:G.x,z:G.z})),serpentAlive:L.serpentAlive,serpentX:L.serpentHeadPos.x,serpentZ:L.serpentHeadPos.z,tempestAlive:k.alive}},j=new I0(o,d,f.hasExistingSave(),F=>{F&&f.load()?(ce(),V=!0,$=!0):(f.reset(),Z()),ie.warpTo(p.outsetBoatStartPos,Math.PI),ie.setAnchored(!0),I.spawnOnFoot(p.outsetPierSpawn,0),h.setMode("OnFoot"),I.updateCamera(l,p,S,Ne,1),F?j.showToast("VOYAGE RESTORED — WELCOME BACK TO OUTSET COVE!",1.8):(d.playCrosswindChime(),j.startDialogue(Mn.opening))},F=>{h.mode==="OnFoot"&&(I.despawnToBoat(),ie.setAnchored(!1),h.setMode("Sailing"));const G=Math.atan2(F.center.x-F.dockPosition.x,F.center.z-F.dockPosition.z);ie.warpTo(F.dockPosition,G),d.playWarpMelody(),j.showToast(`WARPED TO ${F.name.toUpperCase()}!`,1.8)},F=>{let G=!1;F==="heart"&&(G=f.buyHeartContainer(),G&&(Z(),I.healFull())),F==="blade"&&(G=f.buyGaleBlade(),Z()),F==="sail"&&(G=f.buySwiftSail(),Z()),F==="cannon"&&(G=f.buyHeavyCannon(),Z()),G&&(d.playTreasureFanfare(),j.showToast("UPGRADE EQUIPPED!",1.4))}),ie=new _0(x,S,A,C,d,{onWaveHop:()=>j.showToast("WAVE HOP!",.8),onWaterLanding:F=>c.addShake(.24+F*.44),onSurgeActivated:()=>{c.addShake(.36),j.showToast("CROSSWIND SURGE!",1.3)},onCrosswindEntered:()=>j.showToast("CROSSWIND SWEET SPOT ★",1)});ie.warpTo(p.outsetBoatStartPos,Math.PI*.85),ie.setAnchored(!0);const Fe=g0(m,t);i.add(Fe.root),i.add(Fe.grappleLine);const We=()=>{const F=p.islands.filter(G=>G.shrine.ignited).length;!de&&F>=p.islands.length&&!L.serpentAlive&&!k.alive&&(de=!0,d.playWarpMelody(),j.startDialogue(Mn.victoryEpilogue))},vt=F=>{ye=Math.max(ye,F.heavy?.08:.045),I.addCameraShake(F.heavy?.42:.22);const G=F.heavy?`-${Math.round(F.damage*10)/10} CRIT!`:`-${Math.round(F.damage*10)/10}`;j.spawnWorldPopup(F.position.clone().add(new T(0,2.2,0)),G,F.heavy?"crit":"dmg"),F.killed&&(z.spawnEnemyLoot(F.position,F.enemyKind==="turret",I.hearts<I.maxHearts),j.showToast(`${F.enemyKind==="turret"?"SKELETON MAGE":"SKELETON WARRIOR"} VANQUISHED!`,1.25))},tt=F=>{ye=Math.max(ye,.085),I.addCameraShake(F?.85:.45),j.spawnWorldPopup(k.position.clone().add(new T(0,2.5,0)),F?"SHATTERED!":"STRIKE!","crit"),F&&(z.spawnChestShower(k.position.clone()),f.data.tempestDefeated=!0,f.data.gold+=1e3,f.save(),j.showToast("★ TEMPEST CONSTRUCT SHATTERED! +1000G! ★",3.2),We())},St={onToast:(F,G)=>j.showToast(F,G),onWorldPopup:(F,G,K)=>j.spawnWorldPopup(F,G,K),onGrantKey:()=>{ae++},onConsumeKey:()=>ae<=0?!1:(ae--,!0),onVaultRelicClaimed:F=>{f.data.upgrades.extraHearts=Math.min(4,f.data.upgrades.extraHearts+1),f.data.gold+=250,f.save(),Z(),I.healFull(),z.spawnChestShower(F),j.spawnWorldPopup(F.clone().add(new T(0,2.2,0)),"+1 MAX ♥","heart"),j.showToast("★ SANCTUM HEART CONTAINER CLAIMED! (+1 MAX ♥, +250G) ★",2.8)},onSpawnSanctumGuardians:F=>y.spawnSanctumGuardians(F),getSanctumGuardiansAlive:()=>y.getSanctumGuardiansAlive()},I=new d0(Fe,d,{onSwordStrike:F=>{y.handleSwordStrike(F,vt),k.handleSwordStrike(F,tt),M.handleSwordStrike(F,G=>{z.spawnPotDrop(G,I.hearts<I.maxHearts)}),p.sunkenDungeon.handleSwordStrike(F,St)},onCameraShake:F=>I.addCameraShake(F),onHitStop:F=>{ye=Math.max(ye,F)},onSlowMo:(F,G)=>{Ue=Math.max(Ue,F),rt=G},onToast:(F,G)=>j.showToast(F,G),onParrySuccess:F=>j.spawnWorldPopup(F,"PARRY!","parry"),onPlayerDefeated:()=>{I.healFull(),I.despawnToBoat(),ie.setAnchored(!1),c.blendFromCurrentCamera(),h.setMode("Sailing"),j.showToast("BOREAS RESCUED YOU — HEARTS RESTORED!",2)}});window.__WINDWAKE_STATE__=()=>{var F;return{mode:h.mode,playerPos:{x:+I.position.x.toFixed(2),y:+I.position.y.toFixed(2),z:+I.position.z.toFixed(2)},boatPos:{x:+ie.position.x.toFixed(2),y:+ie.position.y.toFixed(2),z:+ie.position.z.toFixed(2)},lockedTarget:((F=I.lockedTarget)==null?void 0:F.id)??null,obstacles:p.colliders.obstacles.length,lootDrops:z.activeCount,gold:f.data.gold,hearts:I.hearts,defeatedEnemies:y.defeatedCount,hasSword:t.has("sword"),hasShield:t.has("shield")}},(w=document.getElementById("map-toggle"))==null||w.addEventListener("click",()=>{j.isTitleVisible||j.toggleMap(Te())}),window.addEventListener("resize",()=>{l.aspect=window.innerWidth/window.innerHeight,l.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight)});let Ne=0,$e=performance.now(),je=0;const Ae=1/120,pt=new T,Re=F=>V?p.sunkenDungeon.door2Unlocked?F<p.islands.length?`Ignite the Wind Beacons (${F}/${p.islands.length})`:L.serpentAlive?"Slay the Sea-Serpent in the North Strait":k.alive?"Defeat Tempest Construct atop Dragonroost Spire":"Hero of the Winds — Free Voyage":"Conquer the Sunken Sanctum Dungeon (NW Island)":"Talk to Elder Maren on Outset Pier",D=F=>{var _e,Be;requestAnimationFrame(D);const G=Math.min(.05,Math.max(1e-4,(F-$e)/1e3));$e=F;const K=u.sample();if(j.isTitleVisible){Ne+=G,S.time=Ne;const fe=_.update(Ne,G,l.position);s.target.position.set(0,4,62),s.position.set(0,4,62).addScaledVector(fe.sunDir,95),s.color.copy(fe.sunColor),v.update(Ne,ie.position,fe.sunDir,fe.sunColor,fe.fogColor),m.uniforms.uSunDir.value.copy(fe.sunDir),m.uniforms.uSunColor.value.copy(fe.sunColor),m.uniforms.uFogColor.value.copy(fe.fogColor),A.update(Ne,G,0),p.update(Ne,G),M.update(A,Ne,G),P.update(ie.position,Ne,G),ie.stepPhysics(K,G),ie.updateVisuals(K,Ne,G),l.position.set(Math.sin(Ne*.22)*18,7.2,6+Math.cos(Ne*.22)*5),l.lookAt(0,3.6,52),n.render(i,l);return}if(j.isDialogueOpen){K.advanceDialoguePressed&&(d.playCrosswindChime(),j.advanceDialogue()),Ne+=G*.5,S.time=Ne;const fe=_.update(Ne,G*.5,l.position);v.update(Ne,I.isActive?I.position:ie.position,fe.sunDir,fe.sunColor,fe.fogColor),p.update(Ne,G),(_e=I.rig.actor)==null||_e.update(G),(Be=ie.rig.helmActor)==null||Be.update(G),P.update(I.isActive?I.position:ie.position,Ne,G),n.render(i,l);return}if(K.mapTogglePressed&&j.toggleMap(Te()),j.isAnyModalOpen){n.render(i,l);return}if(ye>0){ye=Math.max(0,ye-G),n.render(i,l);return}let Q=1;Ue>0&&(Ue=Math.max(0,Ue-G),Q=rt);const me=G*Q;Ne+=me,S.time=Ne,A.update(Ne,me,h.mode==="Sailing"?K.windShift:0),p.update(Ne,me),M.update(A,Ne,me);let le="",ue="",ze=!1;if(h.mode==="Sailing"){if(ie.handleDiscreteActions(K),K.attackPressed&&L.fireBoatCannon(ie.position,ie.forward,ie.velocity)&&c.addShake(.2),K.sonarPressed){const Ut=L.triggerSonarPing(ie.position);j.showToast(Ut>0?`SONAR PING! ${Ut} SUNKEN TREASURE DETECTED!`:"SONAR PING SENT",1.4)}const fe=L.findSalvageCandidate(ie.position),ot=p.findDisembarkCandidate(ie.position),Ge=p.findNearbyWatchtower(ie.position);if(fe)le="F",ue=`Salvage (+${fe.rewardGold}G)`,ze=!0,K.interactPressed&&(L.salvageSite(fe),f.data.gold+=fe.rewardGold,f.data.salvagedIds.includes(fe.id)||f.data.salvagedIds.push(fe.id),f.save(),ie.surgeCharge=1,I.healFull(),j.showToast(`SALVAGED SUNKEN CHEST! +${fe.rewardGold}G`,1.7));else if(ot){if(le="F",ue=`Land · ${ot.island.name}`,K.interactPressed){ie.setAnchored(!0);const Ut=Math.atan2(ot.island.center.x-ot.landingPos.x,ot.island.center.z-ot.landingPos.z);I.spawnOnFoot(ot.landingPos,Ut,l.position),h.setMode("OnFoot"),j.showToast(`LANDED ON ${ot.island.name.toUpperCase()}`,1.4)}}else Ge&&(le="F",ue="Board Watchtower",ze=!0,K.interactPressed&&(ie.setAnchored(!0),I.spawnOnFoot(new T(Ge.x+3.5,11.2,Ge.z-3.5),0,l.position),h.setMode("OnFoot"),j.showToast("BOARDED PIRATE WATCHTOWER!",1.4)))}else{const fe=k.alive?[...y.targets,k]:y.targets;I.update(K,p,S,A,fe,me,Ne);const ot=p.sunkenDungeon.update(I.position,I.isActive,ae,me,Ne,St),Ge=p.findNearbyNpc(I.position),Ut=p.findNearbyShop(I.position),Ht=p.findNearbyUnlitShrine(I.position),yn=p.findNearbyClosedChest(I.position),Cs=I.position.distanceTo(ie.position);I.isCounterReady?(le="J",ue="Counter-Slash!",ze=!0):ot?(le=ot.key,ue=ot.label,ze=!!ot.gold,K.interactPressed&&ot.execute()):Ge?(le="F",ue=`Talk · ${Ge.name}`,K.interactPressed&&(Ge.id==="elder-maren"?V?(d.playCrosswindChime(),j.startDialogue(Mn.elderMarenRepeat)):(V=!0,f.data.gold+=50,f.save(),d.playTreasureFanfare(),j.startDialogue(Mn.elderMarenFirst)):Ge.id==="pip-lookout"?f.data.openedChestIds.includes("outset-cove-chest")&&!ne?(ne=!0,f.data.gold+=150,f.save(),d.playTreasureFanfare(),j.startDialogue(Mn.pipQuestDone)):(d.playCrosswindChime(),j.startDialogue(Mn.pipQuestStart)):Ge.id==="captain-brine"&&(f.data.openedChestIds.includes("watchtower-chest-0")&&!X?(X=!0,f.data.gold+=200,f.save(),d.playTreasureFanfare(),j.startDialogue(Mn.brineQuestDone)):(d.playCrosswindChime(),j.startDialogue(Mn.brineQuestStart))))):Ut?(le="F",ue="Mina's Shop",ze=!0,K.interactPressed&&j.openShop(f)):Ht?(le="F",ue="Ignite Beacon",ze=!0,K.interactPressed&&(p.igniteShrine(Ht),f.data.gold+=150,f.data.litBeaconIds.includes(Ht.islandId)||f.data.litBeaconIds.push(Ht.islandId),f.save(),I.healFull(),d.playWarpMelody(),q?j.showToast(`${Ht.islandName.toUpperCase()} BEACON LIT! FAST-TRAVEL UNLOCKED [M]`,2.2):(q=!0,j.startDialogue(Mn.firstBeaconLit)),We())):yn?(le="F",ue="Open Chest",ze=!0,K.interactPressed&&(p.openChest(yn),f.data.gold+=yn.rewardGold,f.data.openedChestIds.includes(yn.id)||f.data.openedChestIds.push(yn.id),f.save(),z.spawnChestShower(yn.position),I.healFull(),d.playTreasureFanfare(),j.showToast(`FOUND ${yn.rewardLabel.toUpperCase()}!`,1.8))):Cs<14?(le="F",ue="Board Boreas",K.interactPressed&&(I.despawnToBoat(),ie.setAnchored(!1),c.blendFromCurrentCamera(),h.setMode("Sailing"),$?j.showToast("BACK AT THE HELM!",1.1):($=!0,d.playCrosswindChime(),j.startDialogue(Mn.firstBoardBoreas)))):I.highlightedGrapple&&(le="G",ue="Grapple",ze=!0)}for(je+=me;je>=Ae;)ie.stepPhysics(K,Ae),p.resolveBoatCollision(ie.position,ie.velocity),je-=Ae;ie.updateVisuals(K,Ne,me),y.update(I,p,l,me,Ne,vt),z.update(I.position,I.isActive,p,me,Ne,fe=>{fe.kind==="heart"?(I.healHearts(fe.value),j.spawnWorldPopup(fe.worldPos,"+1 ♥","heart")):(f.data.gold+=fe.value,f.save(),j.spawnWorldPopup(fe.worldPos,`+${fe.value}G`,"rupee"))});const re=k.update(I,me,Ne,tt,()=>j.showToast("TEMPEST CONSTRUCT PHASE II — JUMP OVER WIND SHOCKWAVES!",2.5));L.update(ie.position,S,me,Ne,{onCannonHitEnemy:fe=>y.hitEnemyByProjectile(fe,2.4,f.cannonDamage+1,vt),onSerpentHit:fe=>{c.addShake(fe?.8:.35),fe?(f.data.serpentDefeated=!0,f.data.gold+=500,f.save(),Z(),j.showToast("LEVIATHAN SLAIN! GALE SAIL UNLOCKED (+25% SPEED, +500G)!",3.2),We()):j.showToast(`DIRECT HIT ON LEVIATHAN! (${L.serpentHp}/${L.serpentMaxHp} HP)`,1)},onCannonSplash:fe=>C.emitSplashBurst(fe,.9)});const he=h.mode==="OnFoot"?I.position:ie.position;h.mode==="Sailing"?c.update(ie,K,S,p,Ne,me):I.updateCamera(l,p,S,Ne,me);const Ee=_.update(Ne,me,l.position);s.target.position.set(he.x,he.y,he.z),s.position.copy(he).addScaledVector(Ee.sunDir,95),s.color.copy(Ee.sunColor),v.update(Ne,he,Ee.sunDir,Ee.sunColor,Ee.fogColor),m.uniforms.uSunDir.value.copy(Ee.sunDir),m.uniforms.uSunColor.value.copy(Ee.sunColor),m.uniforms.uFogColor.value.copy(Ee.fogColor),x.sailMaterial.uniforms.uSunDir.value.copy(Ee.sunDir),x.sailMaterial.uniforms.uSunColor.value.copy(Ee.sunColor),x.sailMaterial.uniforms.uFogColor.value.copy(Ee.fogColor),E.update(A,he,me,ie.isSurging&&h.mode==="Sailing"),P.update(he,Ne,me);const De=[];for(const fe of p.islands)De.push({dx:fe.center.x-he.x,dz:fe.center.z-he.z,color:fe.warpUnlocked?"#3CF2E6":"#47BD61",size:8.5});for(const fe of p.watchtowerPositions)De.push({dx:fe.x-he.x,dz:fe.z-he.z,color:"#E53D3D",size:5});L.serpentAlive&&De.push({dx:L.serpentHeadPos.x-he.x,dz:L.serpentHeadPos.z-he.z,color:"#FF8B2E",size:7.5});for(const fe of L.treasureSites)fe.revealed&&!fe.salvaged&&De.push({dx:fe.position.x-he.x,dz:fe.position.z-he.z,color:"#FFD147",size:4.5});l.getWorldDirection(pt);const Me=Math.atan2(pt.x,pt.z),Je=Me*180/Math.PI,He=Math.atan2(A.direction.x,A.direction.z)*180/Math.PI,gt=(h.mode==="OnFoot"?I.yawRad:ie.yawRad)*180/Math.PI,N=(fe,ot)=>{let Ge=(ot-fe+540)%360-180;return Ge<-180&&(Ge+=360),Ge},ge=he.distanceTo(L.serpentHeadPos),Y=re&&k.alive,te=!Y&&ge<155&&L.serpentAlive,ve=p.islands.filter(fe=>fe.shrine.ignited).length;j.update({mode:h.mode==="OnFoot"?"OnFoot":"Sailing",windRelDeg:-N(Je,He),boatRelDeg:-N(Je,gt),camYawRad:Me,pointOfSail:ie.lastWindEval.pointOfSail,isSweetSpot:ie.lastWindEval.isCrosswindSweetSpot,surgeCharge:ie.surgeCharge,canActivateSurge:ie.canActivateSurge,isSurging:ie.isSurging,metersPerSec:h.mode==="OnFoot"?Math.hypot(I.velocity.x,I.velocity.z):ie.horizontalSpeed,canWaveHop:ie.canWaveHop,hearts:I.hearts,maxHearts:I.maxHearts,stamina:I.stamina,gold:f.data.gold,smallKeys:ae,beaconsLit:ve,totalBeacons:p.islands.length,serpentAlive:L.serpentAlive,tempestAlive:k.alive,bossName:Y?`TEMPEST CONSTRUCT · ${k.isPhase2?"PHASE II":"PHASE I"}`:"LEVIATHAN OF THE WAKE",bossHpRatio:Y?k.hpRatio:L.serpentHp/L.serpentMaxHp,showBossBar:Y||te,dayLabel:Ee.label,activeQuestText:Re(ve),actionKey:le,actionLabel:ue,actionGold:ze,isCounterReady:I.isCounterReady,isGliding:I.isGliding,isLockedOn:I.lockedTarget!==null&&I.lockedTarget.alive,radarBlips:De},G),j.updateWorldPopups(l,G),n.render(i,l)};requestAnimationFrame(D)}U_();
