var Dh=Object.defineProperty;var Ih=(o,e,t)=>e in o?Dh(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var P=(o,e,t)=>Ih(o,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sa="172",Lh=0,Ja=1,Fh=2,wc=1,Tc=2,Vn=3,Pn=0,Yt=1,yt=2,qn=0,Yi=1,Co=2,Qa=3,el=4,Nh=5,Mi=100,Uh=101,Oh=102,Bh=103,kh=104,zh=200,Gh=201,Hh=202,Vh=203,Ro=204,Po=205,Wh=206,Xh=207,Yh=208,qh=209,Kh=210,Zh=211,jh=212,$h=213,Jh=214,Do=0,Io=1,Lo=2,ji=3,Fo=4,No=5,Uo=6,Oo=7,bc=0,Qh=1,eu=2,li=0,Ec=1,Ac=2,Cc=3,wa=4,tu=5,Rc=6,Pc=7,tl="attached",nu="detached",Dc=300,$i=301,Ji=302,Bo=303,ko=304,Ir=306,en=1e3,oi=1001,Tr=1002,Ut=1003,Ic=1004,Ts=1005,on=1006,vr=1007,Xn=1008,jn=1009,Lc=1010,Fc=1011,Ds=1012,Ta=1013,Ti=1014,wn=1015,Kn=1016,ba=1017,Ea=1018,Qi=1020,Nc=35902,Uc=1021,Oc=1022,Qt=1023,Bc=1024,kc=1025,qi=1026,es=1027,Aa=1028,Ca=1029,zc=1030,Ra=1031,Pa=1033,_r=33776,xr=33777,yr=33778,Mr=33779,zo=35840,Go=35841,Ho=35842,Vo=35843,Wo=36196,Xo=37492,Yo=37496,qo=37808,Ko=37809,Zo=37810,jo=37811,$o=37812,Jo=37813,Qo=37814,ea=37815,ta=37816,na=37817,ia=37818,sa=37819,ra=37820,oa=37821,Sr=36492,aa=36494,la=36495,Gc=36283,ca=36284,ha=36285,ua=36286,Hc=2200,iu=2201,su=2202,Is=2300,Ls=2301,Gr=2302,Vi=2400,Wi=2401,br=2402,Da=2500,ru=2501,ou=0,Vc=1,da=2,au=3200,lu=3201,Ia=0,cu=1,ri="",At="srgb",$t="srgb-linear",Er="linear",gt="srgb",Ai=7680,nl=519,hu=512,uu=513,du=514,Wc=515,fu=516,pu=517,mu=518,gu=519,fa=35044,il="300 es",Yn=2e3,Ar=2001;class bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sl=1234567;const Es=Math.PI/180,ts=180/Math.PI;function Tn(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[o&255]+Wt[o>>8&255]+Wt[o>>16&255]+Wt[o>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function tt(o,e,t){return Math.max(e,Math.min(t,o))}function La(o,e){return(o%e+e)%e}function vu(o,e,t,n,i){return n+(o-e)*(i-n)/(t-e)}function _u(o,e,t){return o!==e?(t-o)/(e-o):0}function As(o,e,t){return(1-t)*o+t*e}function xu(o,e,t,n){return As(o,e,1-Math.exp(-t*n))}function yu(o,e=1){return e-Math.abs(La(o,e*2)-e)}function Mu(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Su(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function wu(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Tu(o,e){return o+Math.random()*(e-o)}function bu(o){return o*(.5-Math.random())}function Eu(o){o!==void 0&&(sl=o);let e=sl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Au(o){return o*Es}function Cu(o){return o*ts}function Ru(o){return(o&o-1)===0&&o!==0}function Pu(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Du(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Iu(o,e,t,n,i){const s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),c=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),d=r((e-n)/2),f=s((n-e)/2),g=r((n-e)/2);switch(i){case"XYX":o.set(a*h,l*u,l*d,a*c);break;case"YZY":o.set(l*d,a*h,l*u,a*c);break;case"ZXZ":o.set(l*u,l*d,a*h,a*c);break;case"XZX":o.set(a*h,l*g,l*f,a*c);break;case"YXY":o.set(l*f,a*h,l*g,a*c);break;case"ZYZ":o.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function vt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const de={DEG2RAD:Es,RAD2DEG:ts,generateUUID:Tn,clamp:tt,euclideanModulo:La,mapLinear:vu,inverseLerp:_u,lerp:As,damp:xu,pingpong:yu,smoothstep:Mu,smootherstep:Su,randInt:wu,randFloat:Tu,randFloatSpread:bu,seededRandom:Eu,degToRad:Au,radToDeg:Cu,isPowerOfTwo:Ru,ceilPowerOfTwo:Pu,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Iu,normalize:vt,denormalize:Mn};class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,i,s,r,a,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,l,c)}set(e,t,n,i,s,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],x=i[1],M=i[4],_=i[7],R=i[2],A=i[5],E=i[8];return s[0]=r*v+a*x+l*R,s[3]=r*p+a*M+l*A,s[6]=r*m+a*_+l*E,s[1]=c*v+h*x+u*R,s[4]=c*p+h*M+u*A,s[7]=c*m+h*_+u*E,s[2]=d*v+f*x+g*R,s[5]=d*p+f*M+g*A,s[8]=d*m+f*_+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*s,f=c*s-r*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*r)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-i*c,i*l,-i*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hr.makeScale(e,t)),this}rotate(e){return this.premultiply(Hr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hr=new $e;function Xc(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Fs(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Lu(){const o=Fs("canvas");return o.style.display="block",o}const rl={};function Hi(o){o in rl||(rl[o]=!0,console.warn(o))}function Fu(o,e,t){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Nu(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Uu(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ol=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ou(){const o={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===gt&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===gt&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?Er:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[$t]:{primaries:e,whitePoint:n,transfer:Er,toXYZ:ol,fromXYZ:al,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:ol,fromXYZ:al,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),o}const st=Ou();function Zn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ki(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ci;class Bu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ci===void 0&&(Ci=Fs("canvas")),Ci.width=e.width,Ci.height=e.height;const n=Ci.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ci}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Zn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ku=0;class Yc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Vr(i[r].image)):s.push(Vr(i[r]))}else s=Vr(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Vr(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Bu.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zu=0;class Ot extends bi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=oi,i=oi,s=on,r=Xn,a=Qt,l=jn,c=Ot.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Tn(),this.name="",this.source=new Yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case en:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case en:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Dc;Ot.DEFAULT_ANISOTROPY=1;class rt{constructor(e=0,t=0,n=0,i=1){rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(f+1)/2,R=(m+1)/2,A=(h+d)/4,E=(u+v)/4,C=(g+p)/4;return M>_&&M>R?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=A/n,s=E/n):_>R?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=A/i,s=C/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=E/s,i=C/s),this.set(n,i,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gu extends bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ot(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Yc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Gu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qc extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hu extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class En{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*v,x=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const R=Math.sqrt(M),A=Math.atan2(R,m*x);p=Math.sin(p*A)/R,a=Math.sin(a*A)/R}const _=a*x;if(l=l*p+d*_,c=c*p+f*_,h=h*p+g*_,u=u*p+v*_,p===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(e=0,t=0,n=0){S.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ll.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*i-a*n),h=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wr.copy(this).projectOnVector(e),this.sub(Wr)}reflect(e){return this.sub(Wr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wr=new S,ll=new En;class ln{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,vn):vn.fromBufferAttribute(s,r),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}const i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),Vs.subVectors(this.max,ps),Ri.subVectors(e.a,ps),Pi.subVectors(e.b,ps),Di.subVectors(e.c,ps),Jn.subVectors(Pi,Ri),Qn.subVectors(Di,Pi),ui.subVectors(Ri,Di);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-ui.z,ui.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,ui.z,0,-ui.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-ui.y,ui.x,0];return!Xr(t,Ri,Pi,Di,Vs)||(t=[1,0,0,0,1,0,0,0,1],!Xr(t,Ri,Pi,Di,Vs))?!1:(Ws.crossVectors(Jn,Qn),t=[Ws.x,Ws.y,Ws.z],Xr(t,Ri,Pi,Di,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const On=[new S,new S,new S,new S,new S,new S,new S,new S],vn=new S,Hs=new ln,Ri=new S,Pi=new S,Di=new S,Jn=new S,Qn=new S,ui=new S,ps=new S,Vs=new S,Ws=new S,di=new S;function Xr(o,e,t,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){di.fromArray(o,s);const a=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Vu=new ln,ms=new S,Yr=new S;class In{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Vu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);const t=ms.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(Yr)),this.expandByPoint(ms.copy(e.center).sub(Yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new S,qr=new S,Xs=new S,ei=new S,Kr=new S,Ys=new S,Zr=new S;class Lr{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){qr.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(qr);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Xs),a=ei.dot(this.direction),l=-ei.dot(Xs),c=ei.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(qr).addScaledVector(Xs,d),f}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,s=e.radius*e.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,i,s){Kr.subVectors(t,e),Ys.subVectors(n,e),Zr.crossVectors(Kr,Ys);let r=this.direction.dot(Zr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ei.subVectors(this.origin,e);const l=a*this.direction.dot(Ys.crossVectors(ei,Ys));if(l<0)return null;const c=a*this.direction.dot(Kr.cross(ei));if(c<0||l+c>r)return null;const h=-a*ei.dot(Zr);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,t,n,i,s,r,a,l,c,h,u,d,f,g,v,p){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,l,c,h,u,d,f,g,v,p)}set(e,t,n,i,s,r,a,l,c,h,u,d,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),r=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=r*h,f=r*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-r*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=r*h,t[9]=v-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=r*l,f=r*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=r*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wu,e,Xu)}lookAt(e,t,n){const i=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ti.crossVectors(n,sn),ti.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ti.crossVectors(n,sn)),ti.normalize(),qs.crossVectors(sn,ti),i[0]=ti.x,i[4]=qs.x,i[8]=sn.x,i[1]=ti.y,i[5]=qs.y,i[9]=sn.y,i[2]=ti.z,i[6]=qs.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],M=n[7],_=n[11],R=n[15],A=i[0],E=i[4],C=i[8],y=i[12],w=i[1],I=i[5],k=i[9],O=i[13],z=i[2],K=i[6],W=i[10],te=i[14],Y=i[3],he=i[7],ge=i[11],Ae=i[15];return s[0]=r*A+a*w+l*z+c*Y,s[4]=r*E+a*I+l*K+c*he,s[8]=r*C+a*k+l*W+c*ge,s[12]=r*y+a*O+l*te+c*Ae,s[1]=h*A+u*w+d*z+f*Y,s[5]=h*E+u*I+d*K+f*he,s[9]=h*C+u*k+d*W+f*ge,s[13]=h*y+u*O+d*te+f*Ae,s[2]=g*A+v*w+p*z+m*Y,s[6]=g*E+v*I+p*K+m*he,s[10]=g*C+v*k+p*W+m*ge,s[14]=g*y+v*O+p*te+m*Ae,s[3]=x*A+M*w+_*z+R*Y,s[7]=x*E+M*I+_*K+R*he,s[11]=x*C+M*k+_*W+R*ge,s[15]=x*y+M*O+_*te+R*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+p*(+t*c*u-t*a*f-s*r*u+n*r*f+s*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],x=u*p*c-v*d*c+v*l*f-a*p*f-u*l*m+a*d*m,M=g*d*c-h*p*c-g*l*f+r*p*f+h*l*m-r*d*m,_=h*v*c-g*u*c+g*a*f-r*v*f-h*a*m+r*u*m,R=g*u*l-h*v*l-g*a*d+r*v*d+h*a*p-r*u*p,A=t*x+n*M+i*_+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return e[0]=x*E,e[1]=(v*d*s-u*p*s-v*i*f+n*p*f+u*i*m-n*d*m)*E,e[2]=(a*p*s-v*l*s+v*i*c-n*p*c-a*i*m+n*l*m)*E,e[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*E,e[4]=M*E,e[5]=(h*p*s-g*d*s+g*i*f-t*p*f-h*i*m+t*d*m)*E,e[6]=(g*l*s-r*p*s-g*i*c+t*p*c+r*i*m-t*l*m)*E,e[7]=(r*d*s-h*l*s+h*i*c-t*d*c-r*i*f+t*l*f)*E,e[8]=_*E,e[9]=(g*u*s-h*v*s-g*n*f+t*v*f+h*n*m-t*u*m)*E,e[10]=(r*v*s-g*a*s+g*n*c-t*v*c-r*n*m+t*a*m)*E,e[11]=(h*a*s-r*u*s-h*n*c+t*u*c+r*n*f-t*a*f)*E,e[12]=R*E,e[13]=(h*v*i-g*u*i+g*n*d-t*v*d-h*n*p+t*u*p)*E,e[14]=(g*a*i-r*v*i-g*n*l+t*v*l+r*n*p-t*a*p)*E,e[15]=(r*u*i-h*a*i+h*n*l-t*u*l-r*n*d+t*a*d)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,a=e.y,l=e.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,h=r+r,u=a+a,d=s*c,f=s*h,g=s*u,v=r*h,p=r*u,m=a*u,x=l*c,M=l*h,_=l*u,R=n.x,A=n.y,E=n.z;return i[0]=(1-(v+m))*R,i[1]=(f+_)*R,i[2]=(g-M)*R,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(d+m))*A,i[6]=(p+x)*A,i[7]=0,i[8]=(g+M)*E,i[9]=(p-x)*E,i[10]=(1-(d+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Ii.set(i[0],i[1],i[2]).length();const r=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],_n.copy(this);const c=1/s,h=1/r,u=1/a;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=Yn){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===Yn)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Ar)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=Yn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(r-s),d=(t+e)*c,f=(n+i)*h;let g,v;if(a===Yn)g=(r+s)*u,v=-2*u;else if(a===Ar)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ii=new S,_n=new Ze,Wu=new S(0,0,0),Xu=new S(1,1,1),ti=new S,qs=new S,sn=new S,cl=new Ze,hl=new En;class Dn{constructor(e=0,t=0,n=0,i=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Kc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yu=0;const ul=new S,Li=new En,kn=new Ze,Ks=new S,gs=new S,qu=new S,Ku=new En,dl=new S(1,0,0),fl=new S(0,1,0),pl=new S(0,0,1),ml={type:"added"},Zu={type:"removed"},Fi={type:"childadded",child:null},jr={type:"childremoved",child:null};class bt extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new S,t=new Dn,n=new En,i=new S(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new $e}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(fl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(fl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ks.copy(e):Ks.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(gs,Ks,this.up):kn.lookAt(Ks,gs,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(kn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zu),jr.child=e,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,qu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}bt.DEFAULT_UP=new S(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new S,zn=new S,$r=new S,Gn=new S,Ni=new S,Ui=new S,gl=new S,Jr=new S,Qr=new S,eo=new S,to=new rt,no=new rt,io=new rt;class Sn{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xn.subVectors(e,t),i.cross(xn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){xn.subVectors(i,t),zn.subVectors(n,t),$r.subVectors(e,t);const r=xn.dot(xn),a=xn.dot(zn),l=xn.dot($r),c=zn.dot(zn),h=zn.dot($r),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,i,s,r,a,l){return this.getBarycoord(e,t,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gn.x),l.addScaledVector(r,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,r){return to.setScalar(0),no.setScalar(0),io.setScalar(0),to.fromBufferAttribute(e,t),no.fromBufferAttribute(e,n),io.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(to,s.x),r.addScaledVector(no,s.y),r.addScaledVector(io,s.z),r}static isFrontFacing(e,t,n,i){return xn.subVectors(n,t),zn.subVectors(e,t),xn.cross(zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),xn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let r,a;Ni.subVectors(i,n),Ui.subVectors(s,n),Jr.subVectors(e,n);const l=Ni.dot(Jr),c=Ui.dot(Jr);if(l<=0&&c<=0)return t.copy(n);Qr.subVectors(e,i);const h=Ni.dot(Qr),u=Ui.dot(Qr);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ni,r);eo.subVectors(e,s);const f=Ni.dot(eo),g=Ui.dot(eo);if(g>=0&&f<=g)return t.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ui,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return gl.subVectors(s,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(gl,a);const m=1/(p+v+d);return r=v*m,a=d*m,t.copy(n).addScaledVector(Ni,r).addScaledVector(Ui,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function so(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class j{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=La(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=so(r,s,e+1/3),this.g=so(r,s,e),this.b=so(r,s,e-1/3)}return st.toWorkingColorSpace(this,i),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const n=Zc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return st.fromWorkingColorSpace(Xt.copy(this),e),Math.round(tt(Xt.r*255,0,255))*65536+Math.round(tt(Xt.g*255,0,255))*256+Math.round(tt(Xt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Xt.copy(this),t);const n=Xt.r,i=Xt.g,s=Xt.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=At){st.fromWorkingColorSpace(Xt.copy(this),e);const t=Xt.r,n=Xt.g,i=Xt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(Zs);const n=As(ni.h,Zs.h,t),i=As(ni.s,Zs.s,t),s=As(ni.l,Zs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new j;j.NAMES=Zc;let ju=0;class An extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=Yi,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Po,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oe extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new S,js=new pe;class wt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fa,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXY(t,js.x,js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fa&&(e.usage=this.usage),e}}class jc extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $c extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ot extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let $u=0;const un=new Ze,ro=new bt,Oi=new S,rn=new ln,vs=new ln,Gt=new S;class Ct extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xc(e)?$c:jc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ot(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(rn.min,vs.min),rn.expandByPoint(Gt),Gt.addVectors(rn.max,vs.max),rn.expandByPoint(Gt)):(rn.expandByPoint(vs.min),rn.expandByPoint(vs.max))}rn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Gt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Gt));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gt.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(e,c),Gt.add(Oi)),i=Math.max(i,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new S,l[C]=new S;const c=new S,h=new S,u=new S,d=new pe,f=new pe,g=new pe,v=new S,p=new S;function m(C,y,w){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,w),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(v),a[y].add(v),a[w].add(v),l[C].add(p),l[y].add(p),l[w].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,y=x.length;C<y;++C){const w=x[C],I=w.start,k=w.count;for(let O=I,z=I+k;O<z;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new S,_=new S,R=new S,A=new S;function E(C){R.fromBufferAttribute(i,C),A.copy(R);const y=a[C];M.copy(y),M.sub(R.multiplyScalar(R.dot(y))).normalize(),_.crossVectors(A,y);const I=_.dot(l[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,y=x.length;C<y;++C){const w=x[C],I=w.start,k=w.count;for(let O=I,z=I+k;O<z;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new S,s=new S,r=new S,a=new S,l=new S,c=new S,h=new S,u=new S;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new Ze,fi=new Lr,$s=new In,_l=new S,Js=new S,Qs=new S,er=new S,oo=new S,tr=new S,xl=new S,nr=new S;class J extends bt{constructor(e=new Ct,t=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){tr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(oo.fromBufferAttribute(u,e),r?tr.addScaledVector(oo,h):tr.addScaledVector(oo.sub(t),h))}t.add(tr)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),fi.copy(e.ray).recast(e.near),!($s.containsPoint(fi.origin)===!1&&(fi.intersectSphere($s,_l)===null||fi.origin.distanceToSquared(_l)>(e.far-e.near)**2))&&(vl.copy(s).invert(),fi.copy(e.ray).applyMatrix4(vl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,R=M;_<R;_+=3){const A=a.getX(_),E=a.getX(_+1),C=a.getX(_+2);i=ir(this,m,e,n,c,h,u,A,E,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);i=ir(this,r,e,n,c,h,u,x,M,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,R=M;_<R;_+=3){const A=_,E=_+1,C=_+2;i=ir(this,m,e,n,c,h,u,A,E,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,M=p+1,_=p+2;i=ir(this,r,e,n,c,h,u,x,M,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Ju(o,e,t,n,i,s,r,a){let l;if(e.side===Yt?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,e.side===Pn,a),l===null)return null;nr.copy(a),nr.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(nr);return c<t.near||c>t.far?null:{distance:c,point:nr.clone(),object:o}}function ir(o,e,t,n,i,s,r,a,l,c){o.getVertexPosition(a,Js),o.getVertexPosition(l,Qs),o.getVertexPosition(c,er);const h=Ju(o,e,t,n,Js,Qs,er,xl);if(h){const u=new S;Sn.getBarycoord(xl,Js,Qs,er,u),i&&(h.uv=Sn.getInterpolatedAttribute(i,a,l,c,u,new pe)),s&&(h.uv1=Sn.getInterpolatedAttribute(s,a,l,c,u,new pe)),r&&(h.normal=Sn.getInterpolatedAttribute(r,a,l,c,u,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new S,materialIndex:0};Sn.getNormal(Js,Qs,er,d.normal),h.face=d,h.barycoord=u}return h}class Le extends Ct{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(v,p,m,x,M,_,R,A,E,C,y){const w=_/E,I=R/C,k=_/2,O=R/2,z=A/2,K=E+1,W=C+1;let te=0,Y=0;const he=new S;for(let ge=0;ge<W;ge++){const Ae=ge*I-O;for(let Ge=0;Ge<K;Ge++){const nt=Ge*w-k;he[v]=nt*x,he[p]=Ae*M,he[m]=z,c.push(he.x,he.y,he.z),he[v]=0,he[p]=0,he[m]=A>0?1:-1,h.push(he.x,he.y,he.z),u.push(Ge/E),u.push(1-ge/C),te+=1}}for(let ge=0;ge<C;ge++)for(let Ae=0;Ae<E;Ae++){const Ge=d+Ae+K*ge,nt=d+Ae+K*(ge+1),Z=d+(Ae+1)+K*(ge+1),le=d+(Ae+1)+K*ge;l.push(Ge,nt,le),l.push(nt,Z,le),Y+=6}a.addGroup(f,Y,y),f+=Y,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Le(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ns(o){const e={};for(const t in o){e[t]={};for(const n in o[t]){const i=o[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Zt(o){const e={};for(let t=0;t<o.length;t++){const n=ns(o[t]);for(const i in n)e[i]=n[i]}return e}function Qu(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function Jc(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Ns={clone:ns,merge:Zt};var ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nt extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=Qu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qc extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new S,yl=new pe,Ml=new pe;class jt extends Qc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,yl,Ml),t.subVectors(Ml,yl)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Es*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bi=-90,ki=1;class nd extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new jt(Bi,ki,e,t);i.layers=this.layers,this.add(i);const s=new jt(Bi,ki,e,t);s.layers=this.layers,this.add(s);const r=new jt(Bi,ki,e,t);r.layers=this.layers,this.add(r);const a=new jt(Bi,ki,e,t);a.layers=this.layers,this.add(a);const l=new jt(Bi,ki,e,t);l.layers=this.layers,this.add(l);const c=new jt(Bi,ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class eh extends Ot{constructor(e,t,n,i,s,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:$i,super(e,t,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class id extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new eh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Le(5,5,5),s=new Nt({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:qn});s.uniforms.tEquirect.value=t;const r=new J(i,s),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=on),new nd(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Fa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new j(e),this.density=t}clone(){return new Fa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sd extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class rd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fa,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kt=new S;class Na{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Na(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Sl=new S,wl=new rt,Tl=new rt,od=new S,bl=new Ze,sr=new S,ao=new In,El=new Ze,lo=new Lr;class pa extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tl,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sr),this.boundingBox.expandByPoint(sr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sr),this.boundingSphere.expandByPoint(sr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),e.ray.intersectsSphere(ao)!==!1&&(El.copy(i).invert(),lo.copy(e.ray).applyMatrix4(El),!(this.boundingBox!==null&&lo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;wl.fromBufferAttribute(i.attributes.skinIndex,e),Tl.fromBufferAttribute(i.attributes.skinWeight,e),Sl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=Tl.getComponent(s);if(r!==0){const a=wl.getComponent(s);bl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(od.copy(Sl).applyMatrix4(bl),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class th extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fr extends Ot{constructor(e=null,t=1,n=1,i,s,r,a,l,c=Ut,h=Ut,u,d){super(null,r,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Al=new Ze,ad=new Ze;class Ua{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const a=e[s]?e[s].matrixWorld:ad;Al.multiplyMatrices(a,t[s]),Al.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ua(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fr(t,e,e,Qt,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new th),this.bones.push(r),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const r=t[i];e.bones.push(r.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ma extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zi=new Ze,Cl=new Ze,rr=[],Rl=new ln,ld=new Ze,_s=new J,xs=new In;class ga extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ld)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Rl.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(Rl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),xs.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),e.ray.intersectsSphere(xs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,zi),Cl.multiplyMatrices(n,zi),_s.matrixWorld=Cl,_s.raycast(e,rr);for(let r=0,a=rr.length;r<a;r++){const l=rr[r];l.instanceId=s,l.object=this,t.push(l)}rr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(i*this.count),i,this.count,Aa,wn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const co=new S,cd=new S,hd=new $e;class xi{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=co.subVectors(n,t).cross(cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(co),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hd.getNormalMatrix(e),i=this.coplanarPoint(co).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new In,or=new S;class Oa{constructor(e=new xi,t=new xi,n=new xi,i=new xi,s=new xi,r=new xi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn){const n=this.planes,i=e.elements,s=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],p=i[11],m=i[12],x=i[13],M=i[14],_=i[15];if(n[0].setComponents(l-s,d-c,p-f,_-m).normalize(),n[1].setComponents(l+s,d+c,p+f,_+m).normalize(),n[2].setComponents(l+r,d+h,p+g,_+x).normalize(),n[3].setComponents(l-r,d-h,p-g,_-x).normalize(),n[4].setComponents(l-a,d-u,p-v,_-M).normalize(),t===Yn)n[5].setComponents(l+a,d+u,p+v,_+M).normalize();else if(t===Ar)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(or.x=i.normal.x>0?e.max.x:e.min.x,or.y=i.normal.y>0?e.max.y:e.min.y,or.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ba extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new j(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Cr=new S,Rr=new S,Pl=new Ze,ys=new Lr,ar=new In,ho=new S,Dl=new S;class Nr extends bt{constructor(e=new Ct,t=new Ba){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Cr.fromBufferAttribute(t,i-1),Rr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Cr.distanceTo(Rr);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(i),ar.radius+=s,e.ray.intersectsSphere(ar)===!1)return;Pl.copy(i).invert(),ys.copy(e.ray).applyMatrix4(Pl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,p=g-1;v<p;v+=c){const m=h.getX(v),x=h.getX(v+1),M=lr(this,e,ys,l,m,x);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(f),m=lr(this,e,ys,l,v,p);m&&t.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,p=g-1;v<p;v+=c){const m=lr(this,e,ys,l,v,v+1);m&&t.push(m)}if(this.isLineLoop){const v=lr(this,e,ys,l,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function lr(o,e,t,n,i,s){const r=o.geometry.attributes.position;if(Cr.fromBufferAttribute(r,i),Rr.fromBufferAttribute(r,s),t.distanceSqToSegment(Cr,Rr,ho,Dl)>n)return;ho.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(ho);if(!(l<e.near||l>e.far))return{distance:l,point:Dl.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}const Il=new S,Ll=new S;class ud extends Nr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Il.fromBufferAttribute(t,i),Ll.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Il.distanceTo(Ll);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dd extends Nr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class nh extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new j(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fl=new Ze,va=new Lr,cr=new In,hr=new S;class fd extends bt{constructor(e=new Ct,t=new nh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(i),cr.radius+=s,e.ray.intersectsSphere(cr)===!1)return;Fl.copy(i).invert(),va.copy(e.ray).applyMatrix4(Fl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,v=f;g<v;g++){const p=c.getX(g);hr.fromBufferAttribute(u,p),Nl(hr,p,l,i,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,v=f;g<v;g++)hr.fromBufferAttribute(u,g),Nl(hr,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Nl(o,e,t,n,i,s,r){const a=va.distanceSqToPoint(o);if(a<t){const l=new S;va.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Ee extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ur extends Ot{constructor(e,t,n,i,s,r,a,l,c){super(e,t,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ih extends Ot{constructor(e,t,n,i,s,r,a,l,c,h=qi){if(h!==qi&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qi&&(n=Ti),n===void 0&&h===es&&(n=Qi),super(null,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ut,this.minFilter=l!==void 0?l:Ut,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),l=t||(r.isVector2?new pe:new S);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new S,i=[],s=[],r=[],a=new S,l=new Ze;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new S)}s[0]=new S,r[0]=new S;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(tt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(tt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ka extends Ln{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class pd extends ka{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function za(){let o=0,e=0,t=0,n=0;function i(s,r,a,l){o=s,e=a,t=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let d=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+e*s+t*r+n*a}}}const ur=new S,uo=new za,fo=new za,po=new za;class md extends Ln{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new S){const n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ur.subVectors(i[0],i[1]).add(i[0]),c=ur);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ur.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ur),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),uo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,p),fo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,p),po.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(uo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),po.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(uo.calc(l),fo.calc(l),po.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new S().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ul(o,e,t,n,i){const s=(n-e)*.5,r=(i-t)*.5,a=o*o,l=o*a;return(2*t-2*n+s+r)*l+(-3*t+3*n-2*s-r)*a+s*o+t}function gd(o,e){const t=1-o;return t*t*e}function vd(o,e){return 2*(1-o)*o*e}function _d(o,e){return o*o*e}function Cs(o,e,t,n){return gd(o,e)+vd(o,t)+_d(o,n)}function xd(o,e){const t=1-o;return t*t*t*e}function yd(o,e){const t=1-o;return 3*t*t*o*e}function Md(o,e){return 3*(1-o)*o*o*e}function Sd(o,e){return o*o*o*e}function Rs(o,e,t,n,i){return xd(o,e)+yd(o,t)+Md(o,n)+Sd(o,i)}class sh extends Ln{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){const n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Rs(e,i.x,s.x,r.x,a.x),Rs(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wd extends Ln{constructor(e=new S,t=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new S){const n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Rs(e,i.x,s.x,r.x,a.x),Rs(e,i.y,s.y,r.y,a.y),Rs(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rh extends Ln{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Td extends Ln{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oh extends Ln{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Cs(e,i.x,s.x,r.x),Cs(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bd extends Ln{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Cs(e,i.x,s.x,r.x),Cs(e,i.y,s.y,r.y),Cs(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ah extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Ul(a,l.x,c.x,h.x,u.x),Ul(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new pe().fromArray(i))}return this}}var Ol=Object.freeze({__proto__:null,ArcCurve:pd,CatmullRomCurve3:md,CubicBezierCurve:sh,CubicBezierCurve3:wd,EllipseCurve:ka,LineCurve:rh,LineCurve3:Td,QuadraticBezierCurve:oh,QuadraticBezierCurve3:bd,SplineCurve:ah});class Ed extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ol[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ol[i.type]().fromJSON(i))}return this}}class Ad extends Ed{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new rh(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new oh(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){const a=new sh(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ah(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,r,a,l),this}absellipse(e,t,n,i,s,r,a,l){const c=new ka(e,t,n,i,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ga extends Ct{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=tt(i,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/t,u=new S,d=new pe,f=new S,g=new S,v=new S;let p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){const M=n+x*h*i,_=Math.sin(M),R=Math.cos(M);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*_,u.y=e[A].y,u.z=e[A].x*R,r.push(u.x,u.y,u.z),d.x=x/t,d.y=A/(e.length-1),a.push(d.x,d.y);const E=l[3*A+0]*_,C=l[3*A+1],y=l[3*A+0]*R;c.push(E,C,y)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const _=M+x*e.length,R=_,A=_+e.length,E=_+e.length+1,C=_+1;s.push(R,A,C),s.push(E,C,A)}this.setIndex(s),this.setAttribute("position",new ot(r,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.points,e.segments,e.phiStart,e.phiLength)}}class wi extends Ga{constructor(e=1,t=1,n=4,i=8){const s=new Ad;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new wi(e.radius,e.length,e.capSegments,e.radialSegments)}}class Ha extends Ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],r=[],a=[],l=[],c=new S,h=new pe;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fe extends Ct{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function x(){const _=new S,R=new S;let A=0;const E=(t-e)/n;for(let C=0;C<=s;C++){const y=[],w=C/s,I=w*(t-e)+e;for(let k=0;k<=i;k++){const O=k/i,z=O*l+a,K=Math.sin(z),W=Math.cos(z);R.x=I*K,R.y=-w*n+p,R.z=I*W,u.push(R.x,R.y,R.z),_.set(K,E,W).normalize(),d.push(_.x,_.y,_.z),f.push(O,1-w),y.push(g++)}v.push(y)}for(let C=0;C<i;C++)for(let y=0;y<s;y++){const w=v[y][C],I=v[y+1][C],k=v[y+1][C+1],O=v[y][C+1];(e>0||y!==0)&&(h.push(w,I,O),A+=3),(t>0||y!==s-1)&&(h.push(I,k,O),A+=3)}c.addGroup(m,A,0),m+=A}function M(_){const R=g,A=new pe,E=new S;let C=0;const y=_===!0?e:t,w=_===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),g++;const I=g;for(let k=0;k<=i;k++){const z=k/i*l+a,K=Math.cos(z),W=Math.sin(z);E.x=y*W,E.y=p*w,E.z=y*K,u.push(E.x,E.y,E.z),d.push(0,w,0),A.x=K*.5+.5,A.y=W*.5*w+.5,f.push(A.x,A.y),g++}for(let k=0;k<i;k++){const O=R+k,z=I+k;_===!0?h.push(z,z+1,O):h.push(z+1,z,O),C+=3}c.addGroup(m,C,_===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rt extends Fe{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Rt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class as extends Ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new S,_=new S,R=new S;for(let A=0;A<t.length;A+=3)f(t[A+0],M),f(t[A+1],_),f(t[A+2],R),l(M,_,R,x)}function l(x,M,_,R){const A=R+1,E=[];for(let C=0;C<=A;C++){E[C]=[];const y=x.clone().lerp(_,C/A),w=M.clone().lerp(_,C/A),I=A-C;for(let k=0;k<=I;k++)k===0&&C===A?E[C][k]=y:E[C][k]=y.clone().lerp(w,k/I)}for(let C=0;C<A;C++)for(let y=0;y<2*(A-C)-1;y++){const w=Math.floor(y/2);y%2===0?(d(E[C][w+1]),d(E[C+1][w]),d(E[C][w])):(d(E[C][w+1]),d(E[C+1][w+1]),d(E[C+1][w]))}}function c(x){const M=new S;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(x),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const x=new S;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const _=p(x)/2/Math.PI+.5,R=m(x)/Math.PI+.5;r.push(_,1-R)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const M=r[x+0],_=r[x+2],R=r[x+4],A=Math.max(M,_,R),E=Math.min(M,_,R);A>.9&&E<.1&&(M<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),R<.2&&(r[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,M){const _=x*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){const x=new S,M=new S,_=new S,R=new S,A=new pe,E=new pe,C=new pe;for(let y=0,w=0;y<s.length;y+=9,w+=6){x.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),_.set(s[y+6],s[y+7],s[y+8]),A.set(r[w+0],r[w+1]),E.set(r[w+2],r[w+3]),C.set(r[w+4],r[w+5]),R.copy(x).add(M).add(_).divideScalar(3);const I=p(R);v(A,w+0,x,I),v(E,w+2,M,I),v(C,w+4,_,I)}}function v(x,M,_,R){R<0&&x.x===1&&(r[M]=x.x-1),_.x===0&&_.z===0&&(r[M]=R/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.vertices,e.indices,e.radius,e.details)}}class Pr extends as{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Pr(e.radius,e.detail)}}class an extends as{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new an(e.radius,e.detail)}}class St extends as{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new St(e.radius,e.detail)}}class ci extends Ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const x=m*d-r;for(let M=0;M<c;M++){const _=M*u-s;g.push(_,-x,0),v.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const M=x+c*m,_=x+c*(m+1),R=x+1+c*(m+1),A=x+1+c*m;f.push(M,_,A),f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cn extends Ct{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new S,g=new pe;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=s+p/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const x=m+p,M=x,_=x+n+1,R=x+n+2,A=x+1;a.push(M,_,A),a.push(_,R,A)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class pn extends Ct{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new S,d=new S,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],M=m/n;let _=0;m===0&&r===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){const A=R/t;u.x=-e*Math.cos(i+A*s)*Math.sin(r+M*a),u.y=e*Math.cos(r+M*a),u.z=e*Math.sin(i+A*s)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(A+_,1-M),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const M=h[m][x+1],_=h[m][x],R=h[m+1][x],A=h[m+1][x+1];(m!==0||r>0)&&f.push(M,_,A),(m!==n-1||l<Math.PI)&&f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Va extends as{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Va(e.radius,e.detail)}}class $n extends Ct{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new S,u=new S,d=new S;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,x=(i+1)*f+g;r.push(v,p,x),r.push(p,m,x)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Cd extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xt extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new j(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fn extends xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new j(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new j(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new j(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Dr extends An{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new j(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Rd extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pd extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function dr(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function Dd(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function Id(o){function e(i,s){return o[i]-o[s]}const t=o.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Bl(o,e,t){const n=o.length,i=new o.constructor(n);for(let s=0,r=0;r!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)i[r++]=o[a+l]}return i}function lh(o,e,t,n){let i=1,s=o[0];for(;s!==void 0&&s[n]===void 0;)s=o[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push.apply(t,r)),s=o[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=o[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=o[i++];while(s!==void 0)}class Os{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ld extends Os{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vi,endingEnd:Vi}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,r=e+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Wi:s=e,a=2*t-n;break;case br:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wi:r=e,l=2*n-t;break;case br:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let R=0;R!==a;++R)s[R]=m*r[h+R]+x*r[c+R]+M*r[l+R]+_*r[u+R];return s}}class ch extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=r[c+d]*u+r[l+d]*h;return s}}class Fd extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Nn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ld(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case Gr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return Gr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0&&Dd(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gr,s=e.length-1;let r=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Ls;class ls extends Nn{constructor(e,t,n){super(e,t,n)}}ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Is;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;class hh extends Nn{}hh.prototype.ValueTypeName="color";class is extends Nn{}is.prototype.ValueTypeName="number";class Nd extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)En.slerpFlat(s,0,r,c-a,r,c,l);return s}}class ss extends Nn{InterpolantFactoryMethodLinear(e){return new Nd(this.times,this.values,this.getValueSize(),e)}}ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;class cs extends Nn{constructor(e,t,n){super(e,t,n)}}cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Is;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;class rs extends Nn{}rs.prototype.ValueTypeName="vector";class _a{constructor(e="",t=-1,n=[],i=Da){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Tn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Od(n[r]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=n.length;s!==r;++s)t.push(Nn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,r=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Id(l);l=Bl(l,1,h),c=Bl(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new is(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,v){if(f.length!==0){const p=[],m=[];lh(f,p,m,g),p.length!==0&&v.push(new u(d,p,m))}},i=[],s=e.name||"default",r=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let x=0;x!==d[g].morphTargets.length;++x){const M=d[g];p.push(M.time),m.push(M.morphTarget===v?1:0)}i.push(new is(".morphTargetInfluence["+v+"]",p,m))}l=f.length*r}else{const f=".bones["+t[u].name+"]";n(rs,f+".position",d,"pos",i),n(ss,f+".quaternion",d,"rot",i),n(rs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ud(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return hh;case"quaternion":return ss;case"bool":case"boolean":return ls;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function Od(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ud(o.type);if(o.times===void 0){const t=[],n=[];lh(o.keys,t,n,"value"),o.times=t,o.values=n}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const ai={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Bd{constructor(e,t,n){const i=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const kd=new Bd;class hs{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}hs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hn={};class zd extends Error{constructor(e,t){super(e),this.response=t}}class uh extends hs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ai.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Hn[e]!==void 0){Hn[e].push({onLoad:t,onProgress:n,onError:i});return}Hn[e]=[],Hn[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Hn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const p=new ReadableStream({start(m){x();function x(){u.read().then(({done:M,value:_})=>{if(M)m.close();else{v+=_.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let A=0,E=h.length;A<E;A++){const C=h[A];C.onProgress&&C.onProgress(R)}m.enqueue(_),x()}},M=>{m.error(M)})}}});return new Response(p)}else throw new zd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ai.add(e,c);const h=Hn[e];delete Hn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Hn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Hn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Gd extends hs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=ai.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const a=Fs("img");function l(){h(),ai.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class dh extends hs{constructor(e){super(e)}load(e,t,n,i){const s=new Ot,r=new Gd(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Or extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new j(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Hd extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const mo=new Ze,kl=new S,zl=new S;class Wa{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oa,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;kl.setFromMatrixPosition(e.matrixWorld),t.position.copy(kl),zl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zl),t.updateMatrixWorld(),mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Vd extends Wa{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ts*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Wd extends Or{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Vd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Gl=new Ze,Ms=new S,go=new S;class Xd extends Wa{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ms),go.copy(n.position),go.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(go),n.updateMatrixWorld(),i.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Gl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl)}}class Yd extends Or{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Br extends Qc{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qd extends Wa{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fh extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new qd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ps{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Kd extends hs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=ai.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ai.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ai.add(e,l),s.manager.itemStart(e)}}class Zd extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class jd{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Hl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Hl(){return performance.now()}class $d{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=t}else{r+=t;const a=t/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){En.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const r=this._workIndex*s;En.multiplyQuaternionsFlat(e,r,e,t,e,n),En.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){const r=1-i;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){const a=t+r;e[a]=e[a]+e[n+r]*i}}}const Xa="\\[\\]\\.:\\/",Jd=new RegExp("["+Xa+"]","g"),Ya="[^"+Xa+"]",Qd="[^"+Xa.replace("\\.","")+"]",ef=/((?:WC+[\/:])*)/.source.replace("WC",Ya),tf=/(WCOD+)?/.source.replace("WCOD",Qd),nf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ya),sf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ya),rf=new RegExp("^"+ef+tf+nf+sf+"$"),of=["material","materials","bones","map"];class af{constructor(e,t,n){const i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(e){const t=rf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);of.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const a=s[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=af;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class lf{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,r=s.length,a=new Array(r),l={endingStart:Vi,endingEnd:Vi};for(let c=0;c!==r;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=iu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,r=s/i,a=i/s;e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ru:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulateAdditive(a);break;case Da:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const r=n===su;if(e===0)return s===-1?i:r&&(s&1)===1?t-i:i;if(n===Hc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Wi,i.endingEnd=Wi):(e?i.endingStart=this.zeroSlopeAtStart?Wi:Vi:i.endingStart=br,t?i.endingEnd=this.zeroSlopeAtEnd?Wi:Vi:i.endingEnd=br)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,l=r.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}}const cf=new Float32Array(1);class hf extends bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,r=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,r[u]=g;else{if(g=r[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const v=t&&t._propertyBindings[u].binding.parsedPath;g=new $d(mt.create(n,f,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),r[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{const a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,r=this._actionsByClip,a=r[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete r[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let r=i[t];r===void 0&&(r={},i[t]=r),r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete r[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new ch(new Float32Array(2),new Float32Array(2),1,cf),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let r=typeof e=="string"?_a.findByName(i,e):e;const a=r!==null?r.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Da),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new lf(this,r,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?_a.findByName(n,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const r=s.knownActions;for(let a=0,l=r.length;a!==l;++a){const c=r[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const r in s){const a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Vl(o,e,t,n){const i=uf(n);switch(t){case Uc:return o*e;case Bc:return o*e;case kc:return o*e*2;case Aa:return o*e/i.components*i.byteLength;case Ca:return o*e/i.components*i.byteLength;case zc:return o*e*2/i.components*i.byteLength;case Ra:return o*e*2/i.components*i.byteLength;case Oc:return o*e*3/i.components*i.byteLength;case Qt:return o*e*4/i.components*i.byteLength;case Pa:return o*e*4/i.components*i.byteLength;case _r:case xr:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case yr:case Mr:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Go:case Vo:return Math.max(o,16)*Math.max(e,8)/4;case zo:case Ho:return Math.max(o,8)*Math.max(e,8)/2;case Wo:case Xo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Yo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case ea:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case ta:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case na:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case ia:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case sa:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case ra:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case oa:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Sr:case aa:case la:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Gc:case ca:return Math.ceil(o/4)*Math.ceil(e/4)*8;case ha:case ua:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uf(o){switch(o){case jn:case Lc:return{byteLength:1,components:1};case Ds:case Fc:case Kn:return{byteLength:2,components:1};case ba:case Ea:return{byteLength:2,components:4};case Ti:case Ta:case wn:return{byteLength:4,components:1};case Nc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ph(){let o=null,e=!1,t=null,n=null;function i(s,r){t(s,r),n=o.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=o.requestAnimationFrame(i),e=!0)},stop:function(){o.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){o=s}}}function df(o){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(o.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,dp=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:vf,alphatest_pars_fragment:_f,aomap_fragment:xf,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:Sf,begin_vertex:wf,beginnormal_vertex:Tf,bsdfs:bf,iridescence_fragment:Ef,bumpmap_pars_fragment:Af,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:Df,color_fragment:If,color_pars_fragment:Lf,color_pars_vertex:Ff,color_vertex:Nf,common:Uf,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:kf,displacementmap_vertex:zf,emissivemap_fragment:Gf,emissivemap_pars_fragment:Hf,colorspace_fragment:Vf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:Yf,envmap_pars_fragment:qf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:rp,envmap_vertex:Zf,fog_vertex:jf,fog_pars_vertex:$f,fog_fragment:Jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:op,lights_toon_pars_fragment:ap,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:dp,lights_fragment_maps:fp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:_p,map_fragment:xp,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:Sp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Tp,morphinstance_vertex:bp,morphcolor_vertex:Ep,morphnormal_vertex:Ap,morphtarget_pars_vertex:Cp,morphtarget_vertex:Rp,normal_fragment_begin:Pp,normal_fragment_maps:Dp,normal_pars_fragment:Ip,normal_pars_vertex:Lp,normal_vertex:Fp,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:kp,opaque_fragment:zp,packing:Gp,premultiplied_alpha_fragment:Hp,project_vertex:Vp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:Zp,shadowmap_vertex:jp,shadowmask_pars_fragment:$p,skinbase_vertex:Jp,skinning_pars_vertex:Qp,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:vm,depth_vert:_m,depth_frag:xm,distanceRGBA_vert:ym,distanceRGBA_frag:Mm,equirect_vert:Sm,equirect_frag:wm,linedashed_vert:Tm,linedashed_frag:bm,meshbasic_vert:Em,meshbasic_frag:Am,meshlambert_vert:Cm,meshlambert_frag:Rm,meshmatcap_vert:Pm,meshmatcap_frag:Dm,meshnormal_vert:Im,meshnormal_frag:Lm,meshphong_vert:Fm,meshphong_frag:Nm,meshphysical_vert:Um,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:zm,points_frag:Gm,shadow_vert:Hm,shadow_frag:Vm,sprite_vert:Wm,sprite_frag:Xm},ye={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Rn={basic:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new j(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Zt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Zt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new j(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Zt([ye.points,ye.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Zt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Zt([ye.common,ye.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Zt([ye.sprite,ye.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Zt([ye.common,ye.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Zt([ye.lights,ye.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Rn.physical={uniforms:Zt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const fr={r:0,b:0,g:0},mi=new Dn,Ym=new Ze;function qm(o,e,t,n,i,s,r){const a=new j(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1;const R=g(M);R===null?m(a,l):R&&R.isColor&&(m(R,1),_=!0);const A=o.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function p(M,_){const R=g(_);R&&(R.isCubeTexture||R.mapping===Ir)?(h===void 0&&(h=new J(new Le(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:ns(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),mi.copy(_.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(mi)),h.material.toneMapped=st.getTransfer(R.colorSpace)!==gt,(u!==R||d!==R.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=o.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new J(new ci(2,2),new Nt({name:"BackgroundMaterial",uniforms:ns(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=st.getTransfer(R.colorSpace)!==gt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=o.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(fr,Jc(o)),n.buffers.color.setClear(fr.r,fr.g,fr.b,_,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:v,addToRenderList:p,dispose:x}}function Km(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(w,I,k,O,z){let K=!1;const W=u(O,k,I);s!==W&&(s=W,c(s.object)),K=f(w,O,k,z),K&&g(w,O,k,z),z!==null&&e.update(z,o.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,_(w,I,k,O),z!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return o.createVertexArray()}function c(w){return o.bindVertexArray(w)}function h(w){return o.deleteVertexArray(w)}function u(w,I,k){const O=k.wireframe===!0;let z=n[w.id];z===void 0&&(z={},n[w.id]=z);let K=z[I.id];K===void 0&&(K={},z[I.id]=K);let W=K[O];return W===void 0&&(W=d(l()),K[O]=W),W}function d(w){const I=[],k=[],O=[];for(let z=0;z<t;z++)I[z]=0,k[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:O,object:w,attributes:{},index:null}}function f(w,I,k,O){const z=s.attributes,K=I.attributes;let W=0;const te=k.getAttributes();for(const Y in te)if(te[Y].location>=0){const ge=z[Y];let Ae=K[Y];if(Ae===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(Ae=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(Ae=w.instanceColor)),ge===void 0||ge.attribute!==Ae||Ae&&ge.data!==Ae.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function g(w,I,k,O){const z={},K=I.attributes;let W=0;const te=k.getAttributes();for(const Y in te)if(te[Y].location>=0){let ge=K[Y];ge===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor));const Ae={};Ae.attribute=ge,ge&&ge.data&&(Ae.data=ge.data),z[Y]=Ae,W++}s.attributes=z,s.attributesNum=W,s.index=O}function v(){const w=s.newAttributes;for(let I=0,k=w.length;I<k;I++)w[I]=0}function p(w){m(w,0)}function m(w,I){const k=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;k[w]=1,O[w]===0&&(o.enableVertexAttribArray(w),O[w]=1),z[w]!==I&&(o.vertexAttribDivisor(w,I),z[w]=I)}function x(){const w=s.newAttributes,I=s.enabledAttributes;for(let k=0,O=I.length;k<O;k++)I[k]!==w[k]&&(o.disableVertexAttribArray(k),I[k]=0)}function M(w,I,k,O,z,K,W){W===!0?o.vertexAttribIPointer(w,I,k,z,K):o.vertexAttribPointer(w,I,k,O,z,K)}function _(w,I,k,O){v();const z=O.attributes,K=k.getAttributes(),W=I.defaultAttributeValues;for(const te in K){const Y=K[te];if(Y.location>=0){let he=z[te];if(he===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),he!==void 0){const ge=he.normalized,Ae=he.itemSize,Ge=e.get(he);if(Ge===void 0)continue;const nt=Ge.buffer,Z=Ge.type,le=Ge.bytesPerElement,Te=Z===o.INT||Z===o.UNSIGNED_INT||he.gpuType===Ta;if(he.isInterleavedBufferAttribute){const ue=he.data,Ue=ue.stride,He=he.offset;if(ue.isInstancedInterleavedBuffer){for(let oe=0;oe<Y.locationSize;oe++)m(Y.location+oe,ue.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let oe=0;oe<Y.locationSize;oe++)p(Y.location+oe);o.bindBuffer(o.ARRAY_BUFFER,nt);for(let oe=0;oe<Y.locationSize;oe++)M(Y.location+oe,Ae/Y.locationSize,Z,ge,Ue*le,(He+Ae/Y.locationSize*oe)*le,Te)}else{if(he.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)m(Y.location+ue,he.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ue=0;ue<Y.locationSize;ue++)p(Y.location+ue);o.bindBuffer(o.ARRAY_BUFFER,nt);for(let ue=0;ue<Y.locationSize;ue++)M(Y.location+ue,Ae/Y.locationSize,Z,ge,Ae*le,Ae/Y.locationSize*ue*le,Te)}}else if(W!==void 0){const ge=W[te];if(ge!==void 0)switch(ge.length){case 2:o.vertexAttrib2fv(Y.location,ge);break;case 3:o.vertexAttrib3fv(Y.location,ge);break;case 4:o.vertexAttrib4fv(Y.location,ge);break;default:o.vertexAttrib1fv(Y.location,ge)}}}}x()}function R(){C();for(const w in n){const I=n[w];for(const k in I){const O=I[k];for(const z in O)h(O[z].object),delete O[z];delete I[k]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const I=n[w.id];for(const k in I){const O=I[k];for(const z in O)h(O[z].object),delete O[z];delete I[k]}delete n[w.id]}function E(w){for(const I in n){const k=n[I];if(k[w.id]===void 0)continue;const O=k[w.id];for(const z in O)h(O[z].object),delete O[z];delete k[w.id]}}function C(){y(),r=!0,s!==i&&(s=i,c(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Zm(o,e,t){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jm(o,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==Qt&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==jn&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==wn&&!C)}function l(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),p=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),_=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function $m(o){const e=this;let t=null,n=0,i=!1,s=!1;const r=new xi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=o.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const x=s?0:n,M=x*4;let _=m.clippingState||null;l.value=_,_=h(g,d,M,f);for(let R=0;R!==M;++R)_[R]=t[R];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==v;++M,_+=4)r.copy(u[M]).applyMatrix4(x,a),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Jm(o){let e=new WeakMap;function t(r,a){return a===Bo?r.mapping=$i:a===ko&&(r.mapping=Ji),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Bo||a===ko)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new id(l.height);return c.fromEquirectangularTexture(o,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Xi=4,Wl=[.125,.215,.35,.446,.526,.582],Si=20,vo=new Br,Xl=new j;let _o=null,xo=0,yo=0,Mo=!1;const yi=(1+Math.sqrt(5))/2,Gi=1/yi,Yl=[new S(-yi,Gi,0),new S(yi,Gi,0),new S(-Gi,0,yi),new S(Gi,0,yi),new S(0,yi,-Gi),new S(0,yi,Gi),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];class ql{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){_o=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_o,xo,yo),this._renderer.xr.enabled=Mo,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_o=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Kn,format:Qt,colorSpace:$t,depthBuffer:!1},i=Kl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(s)),this._blurMaterial=eg(s,e,t)}return i}_compileMaterial(e){const t=new J(this._lodPlanes[0],e);this._renderer.compile(t,vo)}_sceneToCubeUV(e,t,n,i){const a=new jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xl),h.toneMapping=li,h.autoClear=!1;const f=new Oe({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new J(new Le,f);let v=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(Xl),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):x===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const M=this._cubeSize;pr(i,x*M,m>2?M:0,M,M),h.setRenderTarget(i),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===$i||e.mapping===Ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new J(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;pr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,vo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yl[(i-s-1)%Yl.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new J(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Si-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):Si;p>Si&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Si}`);const m=[];let x=0;for(let E=0;E<Si;++E){const C=E/v,y=Math.exp(-C*C/2);m.push(y),E===0?x+=y:E<p&&(x+=2*y)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[i],R=3*_*(i>M-Xi?i-M+Xi:0),A=4*(this._cubeSize-_);pr(t,R,A,3*_,2*_),l.setRenderTarget(t),l.render(u,vo)}}function Qm(o){const e=[],t=[],n=[];let i=o;const s=o-Xi+1+Wl.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);t.push(a);let l=1/a;r>o-Xi?l=Wl[r-o+Xi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),M=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,C=A>2?0:-1,y=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];x.set(y,v*g*A),M.set(d,p*g*A);const w=[A,A,A,A,A,A];_.set(w,m*g*A)}const R=new Ct;R.setAttribute("position",new wt(x,v)),R.setAttribute("uv",new wt(M,p)),R.setAttribute("faceIndex",new wt(_,m)),e.push(R),i>Xi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kl(o,e,t){const n=new bn(o,e,t);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(o,e,t,n,i){o.viewport.set(e,t,n,i),o.scissor.set(e,t,n,i)}function eg(o,e,t){const n=new Float32Array(Si),i=new S(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qa(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Zl(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function jl(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function qa(){return`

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
	`}function tg(o){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Bo||l===ko,h=l===$i||l===Ji;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ql(o)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ql(o)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function ng(o){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Hi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ig(o,e,t,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let M=0,_=x.length;M<_;M+=3){const R=x[M+0],A=x[M+1],E=x[M+2];d.push(R,A,A,E,E,R)}}else if(g!==void 0){const x=g.array;v=g.version;for(let M=0,_=x.length/3-1;M<_;M+=3){const R=M+0,A=M+1,E=M+2;d.push(R,A,A,E,E,R)}}else return;const p=new(Xc(d)?$c:jc)(d,1);p.version=v;const m=s.get(u);m&&e.remove(m),s.set(u,p)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function sg(o,e,t){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*r),t.update(f,n,1)}function c(d,f,g){g!==0&&(o.drawElementsInstanced(n,f,s,d*r,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*v[x];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rg(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(t.calls++,r){case o.TRIANGLES:t.triangles+=a*(s/3);break;case o.LINES:t.lines+=a*(s/2);break;case o.LINE_STRIP:t.lines+=a*(s-1);break;case o.LINE_LOOP:t.lines+=a*s;break;case o.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function og(o,e,t){const n=new WeakMap,i=new rt;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let R=a.attributes.position.count*_,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const E=new Float32Array(R*A*4*u),C=new qc(E,R,A,u);C.type=wn,C.needsUpdate=!0;const y=_*4;for(let I=0;I<u;I++){const k=m[I],O=x[I],z=M[I],K=R*A*4*I;for(let W=0;W<k.count;W++){const te=W*y;g===!0&&(i.fromBufferAttribute(k,W),E[K+te+0]=i.x,E[K+te+1]=i.y,E[K+te+2]=i.z,E[K+te+3]=0),v===!0&&(i.fromBufferAttribute(O,W),E[K+te+4]=i.x,E[K+te+5]=i.y,E[K+te+6]=i.z,E[K+te+7]=0),p===!0&&(i.fromBufferAttribute(z,W),E[K+te+8]=i.x,E[K+te+9]=i.y,E[K+te+10]=i.z,E[K+te+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new pe(R,A)},n.set(a,d),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function ag(o,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const mh=new Ot,$l=new ih(1,1),gh=new qc,vh=new Hu,_h=new eh,Jl=[],Ql=[],ec=new Float32Array(16),tc=new Float32Array(9),nc=new Float32Array(4);function us(o,e,t){const n=o[0];if(n<=0||n>0)return o;const i=e*t;let s=Jl[i];if(s===void 0&&(s=new Float32Array(i),Jl[i]=s),e!==0){n.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,o[r].toArray(s,a)}return s}function Bt(o,e){if(o.length!==e.length)return!1;for(let t=0,n=o.length;t<n;t++)if(o[t]!==e[t])return!1;return!0}function kt(o,e){for(let t=0,n=e.length;t<n;t++)o[t]=e[t]}function kr(o,e){let t=Ql[e];t===void 0&&(t=new Int32Array(e),Ql[e]=t);for(let n=0;n!==e;++n)t[n]=o.allocateTextureUnit();return t}function lg(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function cg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;o.uniform2fv(this.addr,e),kt(t,e)}}function hg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;o.uniform3fv(this.addr,e),kt(t,e)}}function ug(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;o.uniform4fv(this.addr,e),kt(t,e)}}function dg(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;nc.set(n),o.uniformMatrix2fv(this.addr,!1,nc),kt(t,n)}}function fg(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;tc.set(n),o.uniformMatrix3fv(this.addr,!1,tc),kt(t,n)}}function pg(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;ec.set(n),o.uniformMatrix4fv(this.addr,!1,ec),kt(t,n)}}function mg(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function gg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;o.uniform2iv(this.addr,e),kt(t,e)}}function vg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;o.uniform3iv(this.addr,e),kt(t,e)}}function _g(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;o.uniform4iv(this.addr,e),kt(t,e)}}function xg(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function yg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;o.uniform2uiv(this.addr,e),kt(t,e)}}function Mg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;o.uniform3uiv(this.addr,e),kt(t,e)}}function Sg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;o.uniform4uiv(this.addr,e),kt(t,e)}}function wg(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?($l.compareFunction=Wc,s=$l):s=mh,t.setTexture2D(e||s,i)}function Tg(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||vh,i)}function bg(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||_h,i)}function Eg(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||gh,i)}function Ag(o){switch(o){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Cg(o,e){o.uniform1fv(this.addr,e)}function Rg(o,e){const t=us(e,this.size,2);o.uniform2fv(this.addr,t)}function Pg(o,e){const t=us(e,this.size,3);o.uniform3fv(this.addr,t)}function Dg(o,e){const t=us(e,this.size,4);o.uniform4fv(this.addr,t)}function Ig(o,e){const t=us(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function Lg(o,e){const t=us(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function Fg(o,e){const t=us(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function Ng(o,e){o.uniform1iv(this.addr,e)}function Ug(o,e){o.uniform2iv(this.addr,e)}function Og(o,e){o.uniform3iv(this.addr,e)}function Bg(o,e){o.uniform4iv(this.addr,e)}function kg(o,e){o.uniform1uiv(this.addr,e)}function zg(o,e){o.uniform2uiv(this.addr,e)}function Gg(o,e){o.uniform3uiv(this.addr,e)}function Hg(o,e){o.uniform4uiv(this.addr,e)}function Vg(o,e,t){const n=this.cache,i=e.length,s=kr(t,i);Bt(n,s)||(o.uniform1iv(this.addr,s),kt(n,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||mh,s[r])}function Wg(o,e,t){const n=this.cache,i=e.length,s=kr(t,i);Bt(n,s)||(o.uniform1iv(this.addr,s),kt(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||vh,s[r])}function Xg(o,e,t){const n=this.cache,i=e.length,s=kr(t,i);Bt(n,s)||(o.uniform1iv(this.addr,s),kt(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||_h,s[r])}function Yg(o,e,t){const n=this.cache,i=e.length,s=kr(t,i);Bt(n,s)||(o.uniform1iv(this.addr,s),kt(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||gh,s[r])}function qg(o){switch(o){case 5126:return Cg;case 35664:return Rg;case 35665:return Pg;case 35666:return Dg;case 35674:return Ig;case 35675:return Lg;case 35676:return Fg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return zg;case 36295:return Gg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return Yg}}class Kg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}}class Zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}}class jg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const So=/(\w+)(\])?(\[|\.)?/g;function ic(o,e){o.seq.push(e),o.map[e.id]=e}function $g(o,e,t){const n=o.name,i=n.length;for(So.lastIndex=0;;){const s=So.exec(n),r=So.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){ic(t,c===void 0?new Kg(a,o,e):new Zg(a,o,e));break}else{let u=t.map[a];u===void 0&&(u=new jg(a),ic(t,u)),t=u}}}class wr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);$g(s,r,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function sc(o,e,t){const n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n}const Jg=37297;let Qg=0;function e0(o,e){const t=o.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const rc=new $e;function t0(o){st._getMatrix(rc,st.workingColorSpace,o);const e=`mat3( ${rc.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(o)){case Er:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function oc(o,e,t){const n=o.getShaderParameter(e,o.COMPILE_STATUS),i=o.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+e0(o.getShaderSource(e),r)}else return i}function n0(o,e){const t=t0(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i0(o,e){let t;switch(e){case Ec:t="Linear";break;case Ac:t="Reinhard";break;case Cc:t="Cineon";break;case wa:t="ACESFilmic";break;case Rc:t="AgX";break;case Pc:t="Neutral";break;case tu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mr=new S;function s0(){st.getLuminanceCoefficients(mr);const o=mr.x.toFixed(4),e=mr.y.toFixed(4),t=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r0(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function o0(o){const e=[];for(const t in o){const n=o[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function a0(o,e){const t={},n=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(e,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:o.getAttribLocation(e,r),locationSize:a}}return t}function bs(o){return o!==""}function ac(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lc(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function xa(o){return o.replace(l0,h0)}const c0=new Map;function h0(o,e){let t=et[e];if(t===void 0){const n=c0.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xa(t)}const u0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(o){return o.replace(u0,d0)}function d0(o,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hc(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function f0(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===wc?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function p0(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case $i:case Ji:e="ENVMAP_TYPE_CUBE";break;case Ir:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m0(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ji:e="ENVMAP_MODE_REFRACTION";break}return e}function g0(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case bc:e="ENVMAP_BLENDING_MULTIPLY";break;case Qh:e="ENVMAP_BLENDING_MIX";break;case eu:e="ENVMAP_BLENDING_ADD";break}return e}function v0(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _0(o,e,t,n){const i=o.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=f0(t),c=p0(t),h=m0(t),u=g0(t),d=v0(t),f=r0(t),g=o0(s),v=i.createProgram();let p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),m.length>0&&(m+=`
`)):(p=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),m=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?et.tonemapping_pars_fragment:"",t.toneMapping!==li?i0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,n0("linearToOutputTexel",t.outputColorSpace),s0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),r=xa(r),r=ac(r,t),r=lc(r,t),a=xa(a),a=ac(a,t),a=lc(a,t),r=cc(r),a=cc(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=x+p+r,_=x+m+a,R=sc(i,i.VERTEX_SHADER,M),A=sc(i,i.FRAGMENT_SHADER,_);i.attachShader(v,R),i.attachShader(v,A),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(I){if(o.debug.checkShaderErrors){const k=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(R).trim(),z=i.getShaderInfoLog(A).trim();let K=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,R,A);else{const te=oc(i,R,"vertex"),Y=oc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+te+`
`+Y)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||z==="")&&(W=!1);W&&(I.diagnostics={runnable:K,programLog:k,vertexShader:{log:O,prefix:p},fragmentShader:{log:z,prefix:m}})}i.deleteShader(R),i.deleteShader(A),C=new wr(i,v),y=a0(i,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,Jg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}let x0=0;class y0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new M0(e),t.set(e,n)),n}}class M0{constructor(e){this.id=x0++,this.code=e,this.usedTimes=0}}function S0(o,e,t,n,i,s,r){const a=new Kc,l=new y0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,w,I,k,O){const z=k.fog,K=O.geometry,W=y.isMeshStandardMaterial?k.environment:null,te=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),Y=te&&te.mapping===Ir?te.image.height:null,he=g[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ge=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ae=ge!==void 0?ge.length:0;let Ge=0;K.morphAttributes.position!==void 0&&(Ge=1),K.morphAttributes.normal!==void 0&&(Ge=2),K.morphAttributes.color!==void 0&&(Ge=3);let nt,Z,le,Te;if(he){const ct=Rn[he];nt=ct.vertexShader,Z=ct.fragmentShader}else nt=y.vertexShader,Z=y.fragmentShader,l.update(y),le=l.getVertexShaderID(y),Te=l.getFragmentShaderID(y);const ue=o.getRenderTarget(),Ue=o.state.buffers.depth.getReversed(),He=O.isInstancedMesh===!0,oe=O.isBatchedMesh===!0,xe=!!y.map,Je=!!y.matcap,_t=!!te,L=!!y.aoMap,Dt=!!y.lightMap,Qe=!!y.bumpMap,ie=!!y.normalMap,ae=!!y.displacementMap,ut=!!y.emissiveMap,Ie=!!y.metalnessMap,D=!!y.roughnessMap,T=y.anisotropy>0,G=y.clearcoat>0,ee=y.dispersion>0,se=y.iridescence>0,F=y.sheen>0,$=y.transmission>0,ne=T&&!!y.anisotropyMap,be=G&&!!y.clearcoatMap,Ne=G&&!!y.clearcoatNormalMap,re=G&&!!y.clearcoatRoughnessMap,ve=se&&!!y.iridescenceMap,De=se&&!!y.iridescenceThicknessMap,Ve=F&&!!y.sheenColorMap,fe=F&&!!y.sheenRoughnessMap,Be=!!y.specularMap,We=!!y.specularColorMap,lt=!!y.specularIntensityMap,N=$&&!!y.transmissionMap,me=$&&!!y.thicknessMap,q=!!y.gradientMap,Q=!!y.alphaMap,Me=y.alphaTest>0,_e=!!y.alphaHash,Xe=!!y.extensions;let Tt=li;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const Ft={shaderID:he,shaderType:y.type,shaderName:y.name,vertexShader:nt,fragmentShader:Z,defines:y.defines,customVertexShaderID:le,customFragmentShaderID:Te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:oe,batchingColor:oe&&O._colorsTexture!==null,instancing:He,instancingColor:He&&O.instanceColor!==null,instancingMorph:He&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?o.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:$t,alphaToCoverage:!!y.alphaToCoverage,map:xe,matcap:Je,envMap:_t,envMapMode:_t&&te.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:Dt,bumpMap:Qe,normalMap:ie,displacementMap:d&&ae,emissiveMap:ut,normalMapObjectSpace:ie&&y.normalMapType===cu,normalMapTangentSpace:ie&&y.normalMapType===Ia,metalnessMap:Ie,roughnessMap:D,anisotropy:T,anisotropyMap:ne,clearcoat:G,clearcoatMap:be,clearcoatNormalMap:Ne,clearcoatRoughnessMap:re,dispersion:ee,iridescence:se,iridescenceMap:ve,iridescenceThicknessMap:De,sheen:F,sheenColorMap:Ve,sheenRoughnessMap:fe,specularMap:Be,specularColorMap:We,specularIntensityMap:lt,transmission:$,transmissionMap:N,thicknessMap:me,gradientMap:q,opaque:y.transparent===!1&&y.blending===Yi&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:Me,alphaHash:_e,combine:y.combine,mapUv:xe&&v(y.map.channel),aoMapUv:L&&v(y.aoMap.channel),lightMapUv:Dt&&v(y.lightMap.channel),bumpMapUv:Qe&&v(y.bumpMap.channel),normalMapUv:ie&&v(y.normalMap.channel),displacementMapUv:ae&&v(y.displacementMap.channel),emissiveMapUv:ut&&v(y.emissiveMap.channel),metalnessMapUv:Ie&&v(y.metalnessMap.channel),roughnessMapUv:D&&v(y.roughnessMap.channel),anisotropyMapUv:ne&&v(y.anisotropyMap.channel),clearcoatMapUv:be&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:De&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:fe&&v(y.sheenRoughnessMap.channel),specularMapUv:Be&&v(y.specularMap.channel),specularColorMapUv:We&&v(y.specularColorMap.channel),specularIntensityMapUv:lt&&v(y.specularIntensityMap.channel),transmissionMapUv:N&&v(y.transmissionMap.channel),thicknessMapUv:me&&v(y.thicknessMap.channel),alphaMapUv:Q&&v(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ie||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(xe||Q),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ue,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ge,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:xe&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===gt,decodeVideoTextureEmissive:ut&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===yt,flipSided:y.side===Yt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&y.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function m(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)w.push(I),w.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(x(w,y),M(w,y),w.push(o.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const w=g[y.type];let I;if(w){const k=Rn[w];I=Ns.clone(k.uniforms)}else I=y.uniforms;return I}function R(y,w){let I;for(let k=0,O=h.length;k<O;k++){const z=h[k];if(z.cacheKey===w){I=z,++I.usedTimes;break}}return I===void 0&&(I=new _0(o,w,y,s),h.push(I)),I}function A(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function E(y){l.remove(y)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:C}}function w0(){let o=new WeakMap;function e(r){return o.has(r)}function t(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function T0(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function uc(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function dc(){const o=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(u,d,f,g,v,p){let m=o[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},o[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),e++,m}function a(u,d,f,g,v,p){const m=r(u,d,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,g,v,p){const m=r(u,d,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||T0),n.length>1&&n.sort(d||uc),i.length>1&&i.sort(d||uc)}function h(){for(let u=e,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function b0(){let o=new WeakMap;function e(n,i){const s=o.get(n);let r;return s===void 0?(r=new dc,o.set(n,[r])):i>=s.length?(r=new dc,s.push(r)):r=s[i],r}function t(){o=new WeakMap}return{get:e,dispose:t}}function E0(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new j};break;case"SpotLight":t={position:new S,direction:new S,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new j,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new j,groundColor:new j};break;case"RectAreaLight":t={color:new j,position:new S,halfWidth:new S,halfHeight:new S};break}return o[e.id]=t,t}}}function A0(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let C0=0;function R0(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function P0(o){const e=new E0,t=A0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new S);const i=new S,s=new Ze,r=new Ze;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,M=0,_=0,R=0,A=0,E=0;c.sort(R0);for(let y=0,w=c.length;y<w;y++){const I=c[y],k=I.color,O=I.intensity,z=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*O,u+=k.g*O,d+=k.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],O);E++}else if(I.isDirectionalLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const te=I.shadow,Y=t.get(I);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=I.shadow.matrix,x++}n.directional[f]=W,f++}else if(I.isSpotLight){const W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(k).multiplyScalar(O),W.distance=z,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[v]=W;const te=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,te.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=te.matrix,I.castShadow){const Y=t.get(I);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=K,_++}v++}else if(I.isRectAreaLight){const W=e.get(I);W.color.copy(k).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=W,p++}else if(I.isPointLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const te=I.shadow,Y=t.get(I);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,Y.shadowCameraNear=te.camera.near,Y.shadowCameraFar=te.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=W,g++}else if(I.isHemisphereLight){const W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[m]=W,m++}}p>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==R||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=R,C.numLightProbes=E,n.version=C0++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const M=c[m];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),r.identity(),s.copy(M.matrixWorld),s.premultiply(p),r.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function fc(o){const e=new P0(o),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function D0(o){let e=new WeakMap;function t(i,s=0){const r=e.get(i);let a;return r===void 0?(a=new fc(o),e.set(i,[a])):s>=r.length?(a=new fc(o),r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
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
}`;function F0(o,e,t){let n=new Oa;const i=new pe,s=new pe,r=new rt,a=new Rd({depthPacking:lu}),l=new Pd,c={},h=t.maxTextureSize,u={[Pn]:Yt,[Yt]:Pn,[yt]:yt},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:I0,fragmentShader:L0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new J(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let m=this.type;this.render=function(A,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const y=o.getRenderTarget(),w=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),k=o.state;k.setBlending(qn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=m!==Vn&&this.type===Vn,z=m===Vn&&this.type!==Vn;for(let K=0,W=A.length;K<W;K++){const te=A[K],Y=te.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const he=Y.getFrameExtents();if(i.multiply(he),s.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/he.x),i.x=s.x*he.x,Y.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/he.y),i.y=s.y*he.y,Y.mapSize.y=s.y)),Y.map===null||O===!0||z===!0){const Ae=this.type!==Vn?{minFilter:Ut,magFilter:Ut}:{};Y.map!==null&&Y.map.dispose(),Y.map=new bn(i.x,i.y,Ae),Y.map.texture.name=te.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const ge=Y.getViewportCount();for(let Ae=0;Ae<ge;Ae++){const Ge=Y.getViewport(Ae);r.set(s.x*Ge.x,s.y*Ge.y,s.x*Ge.z,s.y*Ge.w),k.viewport(r),Y.updateMatrices(te,Ae),n=Y.getFrustum(),_(E,C,Y.camera,te,this.type)}Y.isPointLightShadow!==!0&&this.type===Vn&&x(Y,C),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,o.setRenderTarget(y,w,I)};function x(A,E){const C=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,o.setRenderTarget(A.mapPass),o.clear(),o.renderBufferDirect(E,null,C,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,o.setRenderTarget(A.map),o.clear(),o.renderBufferDirect(E,null,C,f,v,null)}function M(A,E,C,y){let w=null;const I=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)w=I;else if(w=C.isPointLight===!0?l:a,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const k=w.uuid,O=E.uuid;let z=c[k];z===void 0&&(z={},c[k]=z);let K=z[O];K===void 0&&(K=w.clone(),z[O]=K,E.addEventListener("dispose",R)),w=K}if(w.visible=E.visible,w.wireframe=E.wireframe,y===Vn?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const k=o.properties.get(w);k.light=C}return w}function _(A,E,C,y,w){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const O=e.update(A),z=A.material;if(Array.isArray(z)){const K=O.groups;for(let W=0,te=K.length;W<te;W++){const Y=K[W],he=z[Y.materialIndex];if(he&&he.visible){const ge=M(A,he,y,w);A.onBeforeShadow(o,A,E,C,O,ge,Y),o.renderBufferDirect(C,null,O,ge,A,Y),A.onAfterShadow(o,A,E,C,O,ge,Y)}}}else if(z.visible){const K=M(A,z,y,w);A.onBeforeShadow(o,A,E,C,O,K,null),o.renderBufferDirect(C,null,O,K,A,null),A.onAfterShadow(o,A,E,C,O,K,null)}}const k=A.children;for(let O=0,z=k.length;O<z;O++)_(k[O],E,C,y,w)}function R(A){A.target.removeEventListener("dispose",R);for(const C in c){const y=c[C],w=A.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const N0={[Do]:Io,[Lo]:Uo,[Fo]:Oo,[ji]:No,[Io]:Do,[Uo]:Lo,[Oo]:Fo,[No]:ji};function U0(o,e){function t(){let N=!1;const me=new rt;let q=null;const Q=new rt(0,0,0,0);return{setMask:function(Me){q!==Me&&!N&&(o.colorMask(Me,Me,Me,Me),q=Me)},setLocked:function(Me){N=Me},setClear:function(Me,_e,Xe,Tt,Ft){Ft===!0&&(Me*=Tt,_e*=Tt,Xe*=Tt),me.set(Me,_e,Xe,Tt),Q.equals(me)===!1&&(o.clearColor(Me,_e,Xe,Tt),Q.copy(me))},reset:function(){N=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,me=!1,q=null,Q=null,Me=null;return{setReversed:function(_e){if(me!==_e){const Xe=e.get("EXT_clip_control");me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const Tt=Me;Me=null,this.setClear(Tt)}me=_e},getReversed:function(){return me},setTest:function(_e){_e?ue(o.DEPTH_TEST):Ue(o.DEPTH_TEST)},setMask:function(_e){q!==_e&&!N&&(o.depthMask(_e),q=_e)},setFunc:function(_e){if(me&&(_e=N0[_e]),Q!==_e){switch(_e){case Do:o.depthFunc(o.NEVER);break;case Io:o.depthFunc(o.ALWAYS);break;case Lo:o.depthFunc(o.LESS);break;case ji:o.depthFunc(o.LEQUAL);break;case Fo:o.depthFunc(o.EQUAL);break;case No:o.depthFunc(o.GEQUAL);break;case Uo:o.depthFunc(o.GREATER);break;case Oo:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Q=_e}},setLocked:function(_e){N=_e},setClear:function(_e){Me!==_e&&(me&&(_e=1-_e),o.clearDepth(_e),Me=_e)},reset:function(){N=!1,q=null,Q=null,Me=null,me=!1}}}function i(){let N=!1,me=null,q=null,Q=null,Me=null,_e=null,Xe=null,Tt=null,Ft=null;return{setTest:function(ct){N||(ct?ue(o.STENCIL_TEST):Ue(o.STENCIL_TEST))},setMask:function(ct){me!==ct&&!N&&(o.stencilMask(ct),me=ct)},setFunc:function(ct,Ce,Mt){(q!==ct||Q!==Ce||Me!==Mt)&&(o.stencilFunc(ct,Ce,Mt),q=ct,Q=Ce,Me=Mt)},setOp:function(ct,Ce,Mt){(_e!==ct||Xe!==Ce||Tt!==Mt)&&(o.stencilOp(ct,Ce,Mt),_e=ct,Xe=Ce,Tt=Mt)},setLocked:function(ct){N=ct},setClear:function(ct){Ft!==ct&&(o.clearStencil(ct),Ft=ct)},reset:function(){N=!1,me=null,q=null,Q=null,Me=null,_e=null,Xe=null,Tt=null,Ft=null}}}const s=new t,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,M=null,_=null,R=null,A=null,E=new j(0,0,0),C=0,y=!1,w=null,I=null,k=null,O=null,z=null;const K=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,te=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=te>=1):Y.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=te>=2);let he=null,ge={};const Ae=o.getParameter(o.SCISSOR_BOX),Ge=o.getParameter(o.VIEWPORT),nt=new rt().fromArray(Ae),Z=new rt().fromArray(Ge);function le(N,me,q,Q){const Me=new Uint8Array(4),_e=o.createTexture();o.bindTexture(N,_e),o.texParameteri(N,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(N,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Xe=0;Xe<q;Xe++)N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY?o.texImage3D(me,0,o.RGBA,1,1,Q,0,o.RGBA,o.UNSIGNED_BYTE,Me):o.texImage2D(me+Xe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Me);return _e}const Te={};Te[o.TEXTURE_2D]=le(o.TEXTURE_2D,o.TEXTURE_2D,1),Te[o.TEXTURE_CUBE_MAP]=le(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[o.TEXTURE_2D_ARRAY]=le(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Te[o.TEXTURE_3D]=le(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ue(o.DEPTH_TEST),r.setFunc(ji),Qe(!1),ie(Ja),ue(o.CULL_FACE),L(qn);function ue(N){h[N]!==!0&&(o.enable(N),h[N]=!0)}function Ue(N){h[N]!==!1&&(o.disable(N),h[N]=!1)}function He(N,me){return u[N]!==me?(o.bindFramebuffer(N,me),u[N]=me,N===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=me),N===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=me),!0):!1}function oe(N,me){let q=f,Q=!1;if(N){q=d.get(me),q===void 0&&(q=[],d.set(me,q));const Me=N.textures;if(q.length!==Me.length||q[0]!==o.COLOR_ATTACHMENT0){for(let _e=0,Xe=Me.length;_e<Xe;_e++)q[_e]=o.COLOR_ATTACHMENT0+_e;q.length=Me.length,Q=!0}}else q[0]!==o.BACK&&(q[0]=o.BACK,Q=!0);Q&&o.drawBuffers(q)}function xe(N){return g!==N?(o.useProgram(N),g=N,!0):!1}const Je={[Mi]:o.FUNC_ADD,[Uh]:o.FUNC_SUBTRACT,[Oh]:o.FUNC_REVERSE_SUBTRACT};Je[Bh]=o.MIN,Je[kh]=o.MAX;const _t={[zh]:o.ZERO,[Gh]:o.ONE,[Hh]:o.SRC_COLOR,[Ro]:o.SRC_ALPHA,[Kh]:o.SRC_ALPHA_SATURATE,[Yh]:o.DST_COLOR,[Wh]:o.DST_ALPHA,[Vh]:o.ONE_MINUS_SRC_COLOR,[Po]:o.ONE_MINUS_SRC_ALPHA,[qh]:o.ONE_MINUS_DST_COLOR,[Xh]:o.ONE_MINUS_DST_ALPHA,[Zh]:o.CONSTANT_COLOR,[jh]:o.ONE_MINUS_CONSTANT_COLOR,[$h]:o.CONSTANT_ALPHA,[Jh]:o.ONE_MINUS_CONSTANT_ALPHA};function L(N,me,q,Q,Me,_e,Xe,Tt,Ft,ct){if(N===qn){v===!0&&(Ue(o.BLEND),v=!1);return}if(v===!1&&(ue(o.BLEND),v=!0),N!==Nh){if(N!==p||ct!==y){if((m!==Mi||_!==Mi)&&(o.blendEquation(o.FUNC_ADD),m=Mi,_=Mi),ct)switch(N){case Yi:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Co:o.blendFunc(o.ONE,o.ONE);break;case Qa:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case el:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Yi:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Co:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Qa:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case el:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,R=null,A=null,E.set(0,0,0),C=0,p=N,y=ct}return}Me=Me||me,_e=_e||q,Xe=Xe||Q,(me!==m||Me!==_)&&(o.blendEquationSeparate(Je[me],Je[Me]),m=me,_=Me),(q!==x||Q!==M||_e!==R||Xe!==A)&&(o.blendFuncSeparate(_t[q],_t[Q],_t[_e],_t[Xe]),x=q,M=Q,R=_e,A=Xe),(Tt.equals(E)===!1||Ft!==C)&&(o.blendColor(Tt.r,Tt.g,Tt.b,Ft),E.copy(Tt),C=Ft),p=N,y=!1}function Dt(N,me){N.side===yt?Ue(o.CULL_FACE):ue(o.CULL_FACE);let q=N.side===Yt;me&&(q=!q),Qe(q),N.blending===Yi&&N.transparent===!1?L(qn):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const Q=N.stencilWrite;a.setTest(Q),Q&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ue(o.SAMPLE_ALPHA_TO_COVERAGE):Ue(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(N){w!==N&&(N?o.frontFace(o.CW):o.frontFace(o.CCW),w=N)}function ie(N){N!==Lh?(ue(o.CULL_FACE),N!==I&&(N===Ja?o.cullFace(o.BACK):N===Fh?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ue(o.CULL_FACE),I=N}function ae(N){N!==k&&(W&&o.lineWidth(N),k=N)}function ut(N,me,q){N?(ue(o.POLYGON_OFFSET_FILL),(O!==me||z!==q)&&(o.polygonOffset(me,q),O=me,z=q)):Ue(o.POLYGON_OFFSET_FILL)}function Ie(N){N?ue(o.SCISSOR_TEST):Ue(o.SCISSOR_TEST)}function D(N){N===void 0&&(N=o.TEXTURE0+K-1),he!==N&&(o.activeTexture(N),he=N)}function T(N,me,q){q===void 0&&(he===null?q=o.TEXTURE0+K-1:q=he);let Q=ge[q];Q===void 0&&(Q={type:void 0,texture:void 0},ge[q]=Q),(Q.type!==N||Q.texture!==me)&&(he!==q&&(o.activeTexture(q),he=q),o.bindTexture(N,me||Te[N]),Q.type=N,Q.texture=me)}function G(){const N=ge[he];N!==void 0&&N.type!==void 0&&(o.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ee(){try{o.compressedTexImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{o.compressedTexImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function F(){try{o.texSubImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{o.texSubImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(){try{o.texStorage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{o.texStorage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{o.texImage2D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{o.texImage3D.apply(o,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ve(N){nt.equals(N)===!1&&(o.scissor(N.x,N.y,N.z,N.w),nt.copy(N))}function fe(N){Z.equals(N)===!1&&(o.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function Be(N,me){let q=c.get(me);q===void 0&&(q=new WeakMap,c.set(me,q));let Q=q.get(N);Q===void 0&&(Q=o.getUniformBlockIndex(me,N.name),q.set(N,Q))}function We(N,me){const Q=c.get(me).get(N);l.get(me)!==Q&&(o.uniformBlockBinding(me,Q,N.__bindingPointIndex),l.set(me,Q))}function lt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},he=null,ge={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,M=null,_=null,R=null,A=null,E=new j(0,0,0),C=0,y=!1,w=null,I=null,k=null,O=null,z=null,nt.set(0,0,o.canvas.width,o.canvas.height),Z.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ue,disable:Ue,bindFramebuffer:He,drawBuffers:oe,useProgram:xe,setBlending:L,setMaterial:Dt,setFlipSided:Qe,setCullFace:ie,setLineWidth:ae,setPolygonOffset:ut,setScissorTest:Ie,activeTexture:D,bindTexture:T,unbindTexture:G,compressedTexImage2D:ee,compressedTexImage3D:se,texImage2D:ve,texImage3D:De,updateUBOMapping:Be,uniformBlockBinding:We,texStorage2D:Ne,texStorage3D:re,texSubImage2D:F,texSubImage3D:$,compressedTexSubImage2D:ne,compressedTexSubImage3D:be,scissor:Ve,viewport:fe,reset:lt}}function O0(o,e,t,n,i,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return f?new OffscreenCanvas(D,T):Fs("canvas")}function v(D,T,G){let ee=1;const se=Ie(D);if((se.width>G||se.height>G)&&(ee=G/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const F=Math.floor(ee*se.width),$=Math.floor(ee*se.height);u===void 0&&(u=g(F,$));const ne=T?g(F,$):u;return ne.width=F,ne.height=$,ne.getContext("2d").drawImage(D,0,0,F,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+F+"x"+$+")."),ne}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){o.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function M(D,T,G,ee,se=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let F=T;if(T===o.RED&&(G===o.FLOAT&&(F=o.R32F),G===o.HALF_FLOAT&&(F=o.R16F),G===o.UNSIGNED_BYTE&&(F=o.R8)),T===o.RED_INTEGER&&(G===o.UNSIGNED_BYTE&&(F=o.R8UI),G===o.UNSIGNED_SHORT&&(F=o.R16UI),G===o.UNSIGNED_INT&&(F=o.R32UI),G===o.BYTE&&(F=o.R8I),G===o.SHORT&&(F=o.R16I),G===o.INT&&(F=o.R32I)),T===o.RG&&(G===o.FLOAT&&(F=o.RG32F),G===o.HALF_FLOAT&&(F=o.RG16F),G===o.UNSIGNED_BYTE&&(F=o.RG8)),T===o.RG_INTEGER&&(G===o.UNSIGNED_BYTE&&(F=o.RG8UI),G===o.UNSIGNED_SHORT&&(F=o.RG16UI),G===o.UNSIGNED_INT&&(F=o.RG32UI),G===o.BYTE&&(F=o.RG8I),G===o.SHORT&&(F=o.RG16I),G===o.INT&&(F=o.RG32I)),T===o.RGB_INTEGER&&(G===o.UNSIGNED_BYTE&&(F=o.RGB8UI),G===o.UNSIGNED_SHORT&&(F=o.RGB16UI),G===o.UNSIGNED_INT&&(F=o.RGB32UI),G===o.BYTE&&(F=o.RGB8I),G===o.SHORT&&(F=o.RGB16I),G===o.INT&&(F=o.RGB32I)),T===o.RGBA_INTEGER&&(G===o.UNSIGNED_BYTE&&(F=o.RGBA8UI),G===o.UNSIGNED_SHORT&&(F=o.RGBA16UI),G===o.UNSIGNED_INT&&(F=o.RGBA32UI),G===o.BYTE&&(F=o.RGBA8I),G===o.SHORT&&(F=o.RGBA16I),G===o.INT&&(F=o.RGBA32I)),T===o.RGB&&G===o.UNSIGNED_INT_5_9_9_9_REV&&(F=o.RGB9_E5),T===o.RGBA){const $=se?Er:st.getTransfer(ee);G===o.FLOAT&&(F=o.RGBA32F),G===o.HALF_FLOAT&&(F=o.RGBA16F),G===o.UNSIGNED_BYTE&&(F=$===gt?o.SRGB8_ALPHA8:o.RGBA8),G===o.UNSIGNED_SHORT_4_4_4_4&&(F=o.RGBA4),G===o.UNSIGNED_SHORT_5_5_5_1&&(F=o.RGB5_A1)}return(F===o.R16F||F===o.R32F||F===o.RG16F||F===o.RG32F||F===o.RGBA16F||F===o.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function _(D,T){let G;return D?T===null||T===Ti||T===Qi?G=o.DEPTH24_STENCIL8:T===wn?G=o.DEPTH32F_STENCIL8:T===Ds&&(G=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===Qi?G=o.DEPTH_COMPONENT24:T===wn?G=o.DEPTH_COMPONENT32F:T===Ds&&(G=o.DEPTH_COMPONENT16),G}function R(D,T){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ut&&D.minFilter!==on?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){const T=D.target;T.removeEventListener("dispose",A),C(T),T.isVideoTexture&&h.delete(T)}function E(D){const T=D.target;T.removeEventListener("dispose",E),w(T)}function C(D){const T=n.get(D);if(T.__webglInit===void 0)return;const G=D.source,ee=d.get(G);if(ee){const se=ee[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&y(D),Object.keys(ee).length===0&&d.delete(G)}n.remove(D)}function y(D){const T=n.get(D);o.deleteTexture(T.__webglTexture);const G=D.source,ee=d.get(G);delete ee[T.__cacheKey],r.memory.textures--}function w(D){const T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let se=0;se<T.__webglFramebuffer[ee].length;se++)o.deleteFramebuffer(T.__webglFramebuffer[ee][se]);else o.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)o.deleteFramebuffer(T.__webglFramebuffer[ee]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=D.textures;for(let ee=0,se=G.length;ee<se;ee++){const F=n.get(G[ee]);F.__webglTexture&&(o.deleteTexture(F.__webglTexture),r.memory.textures--),n.remove(G[ee])}n.remove(D)}let I=0;function k(){I=0}function O(){const D=I;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),I+=1,D}function z(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function K(D,T){const G=n.get(D);if(D.isVideoTexture&&ae(D),D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){const ee=D.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,D,T);return}}t.bindTexture(o.TEXTURE_2D,G.__webglTexture,o.TEXTURE0+T)}function W(D,T){const G=n.get(D);if(D.version>0&&G.__version!==D.version){Z(G,D,T);return}t.bindTexture(o.TEXTURE_2D_ARRAY,G.__webglTexture,o.TEXTURE0+T)}function te(D,T){const G=n.get(D);if(D.version>0&&G.__version!==D.version){Z(G,D,T);return}t.bindTexture(o.TEXTURE_3D,G.__webglTexture,o.TEXTURE0+T)}function Y(D,T){const G=n.get(D);if(D.version>0&&G.__version!==D.version){le(G,D,T);return}t.bindTexture(o.TEXTURE_CUBE_MAP,G.__webglTexture,o.TEXTURE0+T)}const he={[en]:o.REPEAT,[oi]:o.CLAMP_TO_EDGE,[Tr]:o.MIRRORED_REPEAT},ge={[Ut]:o.NEAREST,[Ic]:o.NEAREST_MIPMAP_NEAREST,[Ts]:o.NEAREST_MIPMAP_LINEAR,[on]:o.LINEAR,[vr]:o.LINEAR_MIPMAP_NEAREST,[Xn]:o.LINEAR_MIPMAP_LINEAR},Ae={[hu]:o.NEVER,[gu]:o.ALWAYS,[uu]:o.LESS,[Wc]:o.LEQUAL,[du]:o.EQUAL,[mu]:o.GEQUAL,[fu]:o.GREATER,[pu]:o.NOTEQUAL};function Ge(D,T){if(T.type===wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===on||T.magFilter===vr||T.magFilter===Ts||T.magFilter===Xn||T.minFilter===on||T.minFilter===vr||T.minFilter===Ts||T.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,he[T.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,he[T.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,he[T.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,ge[T.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,ge[T.minFilter]),T.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,Ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ut||T.minFilter!==Ts&&T.minFilter!==Xn||T.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");o.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function nt(D,T){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",A));const ee=T.source;let se=d.get(ee);se===void 0&&(se={},d.set(ee,se));const F=z(T);if(F!==D.__cacheKey){se[F]===void 0&&(se[F]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,G=!0),se[F].usedTimes++;const $=se[D.__cacheKey];$!==void 0&&(se[D.__cacheKey].usedTimes--,$.usedTimes===0&&y(T)),D.__cacheKey=F,D.__webglTexture=se[F].texture}return G}function Z(D,T,G){let ee=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=o.TEXTURE_3D);const se=nt(D,T),F=T.source;t.bindTexture(ee,D.__webglTexture,o.TEXTURE0+G);const $=n.get(F);if(F.version!==$.__version||se===!0){t.activeTexture(o.TEXTURE0+G);const ne=st.getPrimaries(st.workingColorSpace),be=T.colorSpace===ri?null:st.getPrimaries(T.colorSpace),Ne=T.colorSpace===ri||ne===be?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let re=v(T.image,!1,i.maxTextureSize);re=ut(T,re);const ve=s.convert(T.format,T.colorSpace),De=s.convert(T.type);let Ve=M(T.internalFormat,ve,De,T.colorSpace,T.isVideoTexture);Ge(ee,T);let fe;const Be=T.mipmaps,We=T.isVideoTexture!==!0,lt=$.__version===void 0||se===!0,N=F.dataReady,me=R(T,re);if(T.isDepthTexture)Ve=_(T.format===es,T.type),lt&&(We?t.texStorage2D(o.TEXTURE_2D,1,Ve,re.width,re.height):t.texImage2D(o.TEXTURE_2D,0,Ve,re.width,re.height,0,ve,De,null));else if(T.isDataTexture)if(Be.length>0){We&&lt&&t.texStorage2D(o.TEXTURE_2D,me,Ve,Be[0].width,Be[0].height);for(let q=0,Q=Be.length;q<Q;q++)fe=Be[q],We?N&&t.texSubImage2D(o.TEXTURE_2D,q,0,0,fe.width,fe.height,ve,De,fe.data):t.texImage2D(o.TEXTURE_2D,q,Ve,fe.width,fe.height,0,ve,De,fe.data);T.generateMipmaps=!1}else We?(lt&&t.texStorage2D(o.TEXTURE_2D,me,Ve,re.width,re.height),N&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,re.width,re.height,ve,De,re.data)):t.texImage2D(o.TEXTURE_2D,0,Ve,re.width,re.height,0,ve,De,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){We&&lt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,me,Ve,Be[0].width,Be[0].height,re.depth);for(let q=0,Q=Be.length;q<Q;q++)if(fe=Be[q],T.format!==Qt)if(ve!==null)if(We){if(N)if(T.layerUpdates.size>0){const Me=Vl(fe.width,fe.height,T.format,T.type);for(const _e of T.layerUpdates){const Xe=fe.data.subarray(_e*Me/fe.data.BYTES_PER_ELEMENT,(_e+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,q,0,0,_e,fe.width,fe.height,1,ve,Xe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,q,0,0,0,fe.width,fe.height,re.depth,ve,fe.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,q,Ve,fe.width,fe.height,re.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?N&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,q,0,0,0,fe.width,fe.height,re.depth,ve,De,fe.data):t.texImage3D(o.TEXTURE_2D_ARRAY,q,Ve,fe.width,fe.height,re.depth,0,ve,De,fe.data)}else{We&&lt&&t.texStorage2D(o.TEXTURE_2D,me,Ve,Be[0].width,Be[0].height);for(let q=0,Q=Be.length;q<Q;q++)fe=Be[q],T.format!==Qt?ve!==null?We?N&&t.compressedTexSubImage2D(o.TEXTURE_2D,q,0,0,fe.width,fe.height,ve,fe.data):t.compressedTexImage2D(o.TEXTURE_2D,q,Ve,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?N&&t.texSubImage2D(o.TEXTURE_2D,q,0,0,fe.width,fe.height,ve,De,fe.data):t.texImage2D(o.TEXTURE_2D,q,Ve,fe.width,fe.height,0,ve,De,fe.data)}else if(T.isDataArrayTexture)if(We){if(lt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,me,Ve,re.width,re.height,re.depth),N)if(T.layerUpdates.size>0){const q=Vl(re.width,re.height,T.format,T.type);for(const Q of T.layerUpdates){const Me=re.data.subarray(Q*q/re.data.BYTES_PER_ELEMENT,(Q+1)*q/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,ve,De,Me)}T.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,De,re.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,Ve,re.width,re.height,re.depth,0,ve,De,re.data);else if(T.isData3DTexture)We?(lt&&t.texStorage3D(o.TEXTURE_3D,me,Ve,re.width,re.height,re.depth),N&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,De,re.data)):t.texImage3D(o.TEXTURE_3D,0,Ve,re.width,re.height,re.depth,0,ve,De,re.data);else if(T.isFramebufferTexture){if(lt)if(We)t.texStorage2D(o.TEXTURE_2D,me,Ve,re.width,re.height);else{let q=re.width,Q=re.height;for(let Me=0;Me<me;Me++)t.texImage2D(o.TEXTURE_2D,Me,Ve,q,Q,0,ve,De,null),q>>=1,Q>>=1}}else if(Be.length>0){if(We&&lt){const q=Ie(Be[0]);t.texStorage2D(o.TEXTURE_2D,me,Ve,q.width,q.height)}for(let q=0,Q=Be.length;q<Q;q++)fe=Be[q],We?N&&t.texSubImage2D(o.TEXTURE_2D,q,0,0,ve,De,fe):t.texImage2D(o.TEXTURE_2D,q,Ve,ve,De,fe);T.generateMipmaps=!1}else if(We){if(lt){const q=Ie(re);t.texStorage2D(o.TEXTURE_2D,me,Ve,q.width,q.height)}N&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,ve,De,re)}else t.texImage2D(o.TEXTURE_2D,0,Ve,ve,De,re);p(T)&&m(ee),$.__version=F.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function le(D,T,G){if(T.image.length!==6)return;const ee=nt(D,T),se=T.source;t.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+G);const F=n.get(se);if(se.version!==F.__version||ee===!0){t.activeTexture(o.TEXTURE0+G);const $=st.getPrimaries(st.workingColorSpace),ne=T.colorSpace===ri?null:st.getPrimaries(T.colorSpace),be=T.colorSpace===ri||$===ne?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ne=T.isCompressedTexture||T.image[0].isCompressedTexture,re=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let Q=0;Q<6;Q++)!Ne&&!re?ve[Q]=v(T.image[Q],!0,i.maxCubemapSize):ve[Q]=re?T.image[Q].image:T.image[Q],ve[Q]=ut(T,ve[Q]);const De=ve[0],Ve=s.convert(T.format,T.colorSpace),fe=s.convert(T.type),Be=M(T.internalFormat,Ve,fe,T.colorSpace),We=T.isVideoTexture!==!0,lt=F.__version===void 0||ee===!0,N=se.dataReady;let me=R(T,De);Ge(o.TEXTURE_CUBE_MAP,T);let q;if(Ne){We&&lt&&t.texStorage2D(o.TEXTURE_CUBE_MAP,me,Be,De.width,De.height);for(let Q=0;Q<6;Q++){q=ve[Q].mipmaps;for(let Me=0;Me<q.length;Me++){const _e=q[Me];T.format!==Qt?Ve!==null?We?N&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,_e.width,_e.height,Ve,_e.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Be,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,_e.width,_e.height,Ve,fe,_e.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Be,_e.width,_e.height,0,Ve,fe,_e.data)}}}else{if(q=T.mipmaps,We&&lt){q.length>0&&me++;const Q=Ie(ve[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,me,Be,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){We?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve[Q].width,ve[Q].height,Ve,fe,ve[Q].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Be,ve[Q].width,ve[Q].height,0,Ve,fe,ve[Q].data);for(let Me=0;Me<q.length;Me++){const Xe=q[Me].image[Q].image;We?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,Xe.width,Xe.height,Ve,fe,Xe.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Be,Xe.width,Xe.height,0,Ve,fe,Xe.data)}}else{We?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ve,fe,ve[Q]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Be,Ve,fe,ve[Q]);for(let Me=0;Me<q.length;Me++){const _e=q[Me];We?N&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,Ve,fe,_e.image[Q]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Be,Ve,fe,_e.image[Q])}}}p(T)&&m(o.TEXTURE_CUBE_MAP),F.__version=se.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Te(D,T,G,ee,se,F){const $=s.convert(G.format,G.colorSpace),ne=s.convert(G.type),be=M(G.internalFormat,$,ne,G.colorSpace),Ne=n.get(T),re=n.get(G);if(re.__renderTarget=T,!Ne.__hasExternalTextures){const ve=Math.max(1,T.width>>F),De=Math.max(1,T.height>>F);se===o.TEXTURE_3D||se===o.TEXTURE_2D_ARRAY?t.texImage3D(se,F,be,ve,De,T.depth,0,$,ne,null):t.texImage2D(se,F,be,ve,De,0,$,ne,null)}t.bindFramebuffer(o.FRAMEBUFFER,D),ie(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ee,se,re.__webglTexture,0,Qe(T)):(se===o.TEXTURE_2D||se>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ee,se,re.__webglTexture,F),t.bindFramebuffer(o.FRAMEBUFFER,null)}function ue(D,T,G){if(o.bindRenderbuffer(o.RENDERBUFFER,D),T.depthBuffer){const ee=T.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,F=_(T.stencilBuffer,se),$=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ne=Qe(T);ie(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ne,F,T.width,T.height):G?o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,F,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,F,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,$,o.RENDERBUFFER,D)}else{const ee=T.textures;for(let se=0;se<ee.length;se++){const F=ee[se],$=s.convert(F.format,F.colorSpace),ne=s.convert(F.type),be=M(F.internalFormat,$,ne,F.colorSpace),Ne=Qe(T);G&&ie(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ne,be,T.width,T.height):ie(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ne,be,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,be,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ue(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(T.depthTexture);ee.__renderTarget=T,(!ee.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),K(T.depthTexture,0);const se=ee.__webglTexture,F=Qe(T);if(T.depthTexture.format===qi)ie(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,se,0,F):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,se,0);else if(T.depthTexture.format===es)ie(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,se,0,F):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function He(D){const T=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const ee=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=ee}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ue(T.__webglFramebuffer,D)}else if(G){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=o.createRenderbuffer(),ue(T.__webglDepthbuffer[ee],D,!1);else{const se=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,F=T.__webglDepthbuffer[ee];o.bindRenderbuffer(o.RENDERBUFFER,F),o.framebufferRenderbuffer(o.FRAMEBUFFER,se,o.RENDERBUFFER,F)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ue(T.__webglDepthbuffer,D,!1);else{const ee=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,se),o.framebufferRenderbuffer(o.FRAMEBUFFER,ee,o.RENDERBUFFER,se)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function oe(D,T,G){const ee=n.get(D);T!==void 0&&Te(ee.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),G!==void 0&&He(D)}function xe(D){const T=D.texture,G=n.get(D),ee=n.get(T);D.addEventListener("dispose",E);const se=D.textures,F=D.isWebGLCubeRenderTarget===!0,$=se.length>1;if($||(ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture()),ee.__version=T.version,r.memory.textures++),F){G.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[ne]=[];for(let be=0;be<T.mipmaps.length;be++)G.__webglFramebuffer[ne][be]=o.createFramebuffer()}else G.__webglFramebuffer[ne]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)G.__webglFramebuffer[ne]=o.createFramebuffer()}else G.__webglFramebuffer=o.createFramebuffer();if($)for(let ne=0,be=se.length;ne<be;ne++){const Ne=n.get(se[ne]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=o.createTexture(),r.memory.textures++)}if(D.samples>0&&ie(D)===!1){G.__webglMultisampledFramebuffer=o.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ne=0;ne<se.length;ne++){const be=se[ne];G.__webglColorRenderbuffer[ne]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,G.__webglColorRenderbuffer[ne]);const Ne=s.convert(be.format,be.colorSpace),re=s.convert(be.type),ve=M(be.internalFormat,Ne,re,be.colorSpace,D.isXRRenderTarget===!0),De=Qe(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,De,ve,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ne,o.RENDERBUFFER,G.__webglColorRenderbuffer[ne])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=o.createRenderbuffer(),ue(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(F){t.bindTexture(o.TEXTURE_CUBE_MAP,ee.__webglTexture),Ge(o.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)Te(G.__webglFramebuffer[ne][be],D,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be);else Te(G.__webglFramebuffer[ne],D,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);p(T)&&m(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($){for(let ne=0,be=se.length;ne<be;ne++){const Ne=se[ne],re=n.get(Ne);t.bindTexture(o.TEXTURE_2D,re.__webglTexture),Ge(o.TEXTURE_2D,Ne),Te(G.__webglFramebuffer,D,Ne,o.COLOR_ATTACHMENT0+ne,o.TEXTURE_2D,0),p(Ne)&&m(o.TEXTURE_2D)}t.unbindTexture()}else{let ne=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ne=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(ne,ee.__webglTexture),Ge(ne,T),T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)Te(G.__webglFramebuffer[be],D,T,o.COLOR_ATTACHMENT0,ne,be);else Te(G.__webglFramebuffer,D,T,o.COLOR_ATTACHMENT0,ne,0);p(T)&&m(ne),t.unbindTexture()}D.depthBuffer&&He(D)}function Je(D){const T=D.textures;for(let G=0,ee=T.length;G<ee;G++){const se=T[G];if(p(se)){const F=x(D),$=n.get(se).__webglTexture;t.bindTexture(F,$),m(F),t.unbindTexture()}}}const _t=[],L=[];function Dt(D){if(D.samples>0){if(ie(D)===!1){const T=D.textures,G=D.width,ee=D.height;let se=o.COLOR_BUFFER_BIT;const F=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,$=n.get(D),ne=T.length>1;if(ne)for(let be=0;be<T.length;be++)t.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,$.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let be=0;be<T.length;be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(se|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(se|=o.STENCIL_BUFFER_BIT)),ne){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,$.__webglColorRenderbuffer[be]);const Ne=n.get(T[be]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ne,0)}o.blitFramebuffer(0,0,G,ee,0,0,G,ee,se,o.NEAREST),l===!0&&(_t.length=0,L.length=0,_t.push(o.COLOR_ATTACHMENT0+be),D.depthBuffer&&D.resolveDepthBuffer===!1&&(_t.push(F),L.push(F),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,L)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<T.length;be++){t.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.RENDERBUFFER,$.__webglColorRenderbuffer[be]);const Ne=n.get(T[be]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,$.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.TEXTURE_2D,Ne,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const T=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Qe(D){return Math.min(i.maxSamples,D.samples)}function ie(D){const T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ae(D){const T=r.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function ut(D,T){const G=D.colorSpace,ee=D.format,se=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==$t&&G!==ri&&(st.getTransfer(G)===gt?(ee!==Qt||se!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Ie(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=Y,this.rebindTextures=oe,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ie}function B0(o,e){function t(n,i=ri){let s;const r=st.getTransfer(i);if(n===jn)return o.UNSIGNED_BYTE;if(n===ba)return o.UNSIGNED_SHORT_4_4_4_4;if(n===Ea)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return o.BYTE;if(n===Fc)return o.SHORT;if(n===Ds)return o.UNSIGNED_SHORT;if(n===Ta)return o.INT;if(n===Ti)return o.UNSIGNED_INT;if(n===wn)return o.FLOAT;if(n===Kn)return o.HALF_FLOAT;if(n===Uc)return o.ALPHA;if(n===Oc)return o.RGB;if(n===Qt)return o.RGBA;if(n===Bc)return o.LUMINANCE;if(n===kc)return o.LUMINANCE_ALPHA;if(n===qi)return o.DEPTH_COMPONENT;if(n===es)return o.DEPTH_STENCIL;if(n===Aa)return o.RED;if(n===Ca)return o.RED_INTEGER;if(n===zc)return o.RG;if(n===Ra)return o.RG_INTEGER;if(n===Pa)return o.RGBA_INTEGER;if(n===_r||n===xr||n===yr||n===Mr)if(r===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===Go||n===Ho||n===Vo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===zo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===Yo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wo||n===Xo)return r===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yo)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qo||n===Ko||n===Zo||n===jo||n===$o||n===Jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===qo)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ta)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===na)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ia)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ra)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sr||n===aa||n===la)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Sr)return r===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===aa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===la)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===ca||n===ha||n===ua)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Sr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ca)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:t}}const k0={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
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

}`;class H0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ot,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Nt({vertexShader:z0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V0 extends bi{constructor(e,t){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new H0,p=t.getContextAttributes();let m=null,x=null;const M=[],_=[],R=new pe;let A=null;const E=new jt;E.viewport=new rt;const C=new jt;C.viewport=new rt;const y=[E,C],w=new Zd;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=M[Z];return le===void 0&&(le=new wo,M[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=M[Z];return le===void 0&&(le=new wo,M[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=M[Z];return le===void 0&&(le=new wo,M[Z]=le),le.getHandSpace()};function O(Z){const le=_.indexOf(Z.inputSource);if(le===-1)return;const Te=M[le];Te!==void 0&&(Te.update(Z.inputSource,Z.frame,c||r),Te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",K);for(let Z=0;Z<M.length;Z++){const le=_[Z];le!==null&&(_[Z]=null,M[Z].disconnect(le))}I=null,k=null,v.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,x=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Te=null,ue=null,Ue=null;p.depth&&(Ue=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=p.stencil?es:qi,ue=p.stencil?Qi:Ti);const He={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(He),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new bn(d.textureWidth,d.textureHeight,{format:Qt,type:jn,depthTexture:new ih(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new bn(f.framebufferWidth,f.framebufferHeight,{format:Qt,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),nt.setContext(i),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(Z){for(let le=0;le<Z.removed.length;le++){const Te=Z.removed[le],ue=_.indexOf(Te);ue>=0&&(_[ue]=null,M[ue].disconnect(Te))}for(let le=0;le<Z.added.length;le++){const Te=Z.added[le];let ue=_.indexOf(Te);if(ue===-1){for(let He=0;He<M.length;He++)if(He>=_.length){_.push(Te),ue=He;break}else if(_[He]===null){_[He]=Te,ue=He;break}if(ue===-1)break}const Ue=M[ue];Ue&&Ue.connect(Te)}}const W=new S,te=new S;function Y(Z,le,Te){W.setFromMatrixPosition(le.matrixWorld),te.setFromMatrixPosition(Te.matrixWorld);const ue=W.distanceTo(te),Ue=le.projectionMatrix.elements,He=Te.projectionMatrix.elements,oe=Ue[14]/(Ue[10]-1),xe=Ue[14]/(Ue[10]+1),Je=(Ue[9]+1)/Ue[5],_t=(Ue[9]-1)/Ue[5],L=(Ue[8]-1)/Ue[0],Dt=(He[8]+1)/He[0],Qe=oe*L,ie=oe*Dt,ae=ue/(-L+Dt),ut=ae*-L;if(le.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ut),Z.translateZ(ae),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ue[10]===-1)Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Ie=oe+ae,D=xe+ae,T=Qe-ut,G=ie+(ue-ut),ee=Je*xe/D*Ie,se=_t*xe/D*Ie;Z.projectionMatrix.makePerspective(T,G,ee,se,Ie,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function he(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let le=Z.near,Te=Z.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(Te=v.depthFar)),w.near=C.near=E.near=le,w.far=C.far=E.far=Te,(I!==w.near||k!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,k=w.far),E.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,w.layers.mask=E.layers.mask|C.layers.mask;const ue=Z.parent,Ue=w.cameras;he(w,ue);for(let He=0;He<Ue.length;He++)he(Ue[He],ue);Ue.length===2?Y(w,E,C):w.projectionMatrix.copy(E.projectionMatrix),ge(Z,w,ue)};function ge(Z,le,Te){Te===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(Te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ts*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Ae=null;function Ge(Z,le){if(h=le.getViewerPose(c||r),g=le,h!==null){const Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ue=!1;Te.length!==w.cameras.length&&(w.cameras.length=0,ue=!0);for(let He=0;He<Te.length;He++){const oe=Te[He];let xe=null;if(f!==null)xe=f.getViewport(oe);else{const _t=u.getViewSubImage(d,oe);xe=_t.viewport,He===0&&(e.setRenderTargetTextures(x,_t.colorTexture,d.ignoreDepthValues?void 0:_t.depthStencilTexture),e.setRenderTarget(x))}let Je=y[He];Je===void 0&&(Je=new jt,Je.layers.enable(He),Je.viewport=new rt,y[He]=Je),Je.matrix.fromArray(oe.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(oe.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(xe.x,xe.y,xe.width,xe.height),He===0&&(w.matrix.copy(Je.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ue===!0&&w.cameras.push(Je)}const Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){const He=u.getDepthInformation(Te[0]);He&&He.isValid&&He.texture&&v.init(e,He,i.renderState)}}for(let Te=0;Te<M.length;Te++){const ue=_[Te],Ue=M[Te];ue!==null&&Ue!==void 0&&Ue.update(ue,le,c||r)}Ae&&Ae(Z,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}const nt=new ph;nt.setAnimationLoop(Ge),this.setAnimationLoop=function(Z){Ae=Z},this.dispose=function(){}}}const gi=new Dn,W0=new Ze;function X0(o,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Jc(o)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Yt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Yt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=e.get(m),M=x.envMap,_=x.envMapRotation;M&&(p.envMap.value=M,gi.copy(_),gi.x*=-1,gi.y*=-1,gi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),p.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(gi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Y0(o,e,t,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const _=M.program;n.uniformBlockBinding(x,_)}function c(x,M){let _=i[x.id];_===void 0&&(g(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",p));const R=M.program;n.updateUBOMapping(x,R);const A=e.render.frame;s[x.id]!==A&&(d(x),s[x.id]=A)}function h(x){const M=u();x.__bindingPointIndex=M;const _=o.createBuffer(),R=x.__size,A=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,_),o.bufferData(o.UNIFORM_BUFFER,R,A),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,M,_),_}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=i[x.id],_=x.uniforms,R=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let A=0,E=_.length;A<E;A++){const C=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,w=C.length;y<w;y++){const I=C[y];if(f(I,A,y,R)===!0){const k=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let z=0;for(let K=0;K<O.length;K++){const W=O[K],te=v(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,k+z,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,z),z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,k,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,M,_,R){const A=x.value,E=M+"_"+_;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{const C=R[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return R[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(x){const M=x.uniforms;let _=0;const R=16;for(let E=0,C=M.length;E<C;E++){const y=Array.isArray(M[E])?M[E]:[M[E]];for(let w=0,I=y.length;w<I;w++){const k=y[w],O=Array.isArray(k.value)?k.value:[k.value];for(let z=0,K=O.length;z<K;z++){const W=O[z],te=v(W),Y=_%R,he=Y%te.boundary,ge=Y+he;_+=he,ge!==0&&R-ge<te.storage&&(_+=R-ge),k.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=te.storage}}}const A=_%R;return A>0&&(_+=R-A),x.__size=_,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){const M=x.target;M.removeEventListener("dispose",p);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),o.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function m(){for(const x in i)o.deleteBuffer(i[x]);r=[],i={},s={}}return{bind:l,update:c,dispose:m}}class q0{constructor(e={}){const{canvas:t=Lu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=li,this.toneMappingExposure=1;const _=this;let R=!1,A=0,E=0,C=null,y=-1,w=null;const I=new rt,k=new rt;let O=null;const z=new j(0);let K=0,W=t.width,te=t.height,Y=1,he=null,ge=null;const Ae=new rt(0,0,W,te),Ge=new rt(0,0,W,te);let nt=!1;const Z=new Oa;let le=!1,Te=!1;this.transmissionResolutionScale=1;const ue=new Ze,Ue=new Ze,He=new S,oe=new rt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function _t(){return C===null?Y:1}let L=n;function Dt(b,U){return t.getContext(b,U)}try{const b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sa}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),L===null){const U="webgl2";if(L=Dt(U,b),L===null)throw Dt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Qe,ie,ae,ut,Ie,D,T,G,ee,se,F,$,ne,be,Ne,re,ve,De,Ve,fe,Be,We,lt,N;function me(){Qe=new ng(L),Qe.init(),We=new B0(L,Qe),ie=new jm(L,Qe,e,We),ae=new U0(L,Qe),ie.reverseDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),ut=new rg(L),Ie=new w0,D=new O0(L,Qe,ae,Ie,ie,We,ut),T=new Jm(_),G=new tg(_),ee=new df(L),lt=new Km(L,ee),se=new ig(L,ee,ut,lt),F=new ag(L,se,ee,ut),Ve=new og(L,ie,D),re=new $m(Ie),$=new S0(_,T,G,Qe,ie,lt,re),ne=new X0(_,Ie),be=new b0,Ne=new D0(Qe),De=new qm(_,T,G,ae,F,f,l),ve=new F0(_,F,ie),N=new Y0(L,ut,ie,ae),fe=new Zm(L,Qe,ut),Be=new sg(L,Qe,ut),ut.programs=$.programs,_.capabilities=ie,_.extensions=Qe,_.properties=Ie,_.renderLists=be,_.shadowMap=ve,_.state=ae,_.info=ut}me();const q=new V0(_,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=Qe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Qe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(W,te,!1))},this.getSize=function(b){return b.set(W,te)},this.setSize=function(b,U,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,te=U,t.width=Math.floor(b*Y),t.height=Math.floor(U*Y),V===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(W*Y,te*Y).floor()},this.setDrawingBufferSize=function(b,U,V){W=b,te=U,Y=V,t.width=Math.floor(b*V),t.height=Math.floor(U*V),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(Ae)},this.setViewport=function(b,U,V,X){b.isVector4?Ae.set(b.x,b.y,b.z,b.w):Ae.set(b,U,V,X),ae.viewport(I.copy(Ae).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(Ge)},this.setScissor=function(b,U,V,X){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,U,V,X),ae.scissor(k.copy(Ge).multiplyScalar(Y).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(b){ae.setScissorTest(nt=b)},this.setOpaqueSort=function(b){he=b},this.setTransparentSort=function(b){ge=b},this.getClearColor=function(b){return b.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(b=!0,U=!0,V=!0){let X=0;if(b){let B=!1;if(C!==null){const ce=C.texture.format;B=ce===Pa||ce===Ra||ce===Ca}if(B){const ce=C.texture.type,Se=ce===jn||ce===Ti||ce===Ds||ce===Qi||ce===ba||ce===Ea,Re=De.getClearColor(),Pe=De.getClearAlpha(),Ye=Re.r,qe=Re.g,ke=Re.b;Se?(g[0]=Ye,g[1]=qe,g[2]=ke,g[3]=Pe,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Ye,v[1]=qe,v[2]=ke,v[3]=Pe,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}U&&(X|=L.DEPTH_BUFFER_BIT),V&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),De.dispose(),be.dispose(),Ne.dispose(),Ie.dispose(),T.dispose(),G.dispose(),F.dispose(),lt.dispose(),N.dispose(),$.dispose(),q.dispose(),q.removeEventListener("sessionstart",zt),q.removeEventListener("sessionend",Un),tn.stop()};function Q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=ut.autoReset,U=ve.enabled,V=ve.autoUpdate,X=ve.needsUpdate,B=ve.type;me(),ut.autoReset=b,ve.enabled=U,ve.autoUpdate=V,ve.needsUpdate=X,ve.type=B}function _e(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xe(b){const U=b.target;U.removeEventListener("dispose",Xe),Tt(U)}function Tt(b){Ft(b),Ie.remove(b)}function Ft(b){const U=Ie.get(b).programs;U!==void 0&&(U.forEach(function(V){$.releaseProgram(V)}),b.isShaderMaterial&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,V,X,B,ce){U===null&&(U=xe);const Se=B.isMesh&&B.matrixWorld.determinant()<0,Re=bh(b,U,V,X,B);ae.setMaterial(X,Se);let Pe=V.index,Ye=1;if(X.wireframe===!0){if(Pe=se.getWireframeAttribute(V),Pe===void 0)return;Ye=2}const qe=V.drawRange,ke=V.attributes.position;let at=qe.start*Ye,dt=(qe.start+qe.count)*Ye;ce!==null&&(at=Math.max(at,ce.start*Ye),dt=Math.min(dt,(ce.start+ce.count)*Ye)),Pe!==null?(at=Math.max(at,0),dt=Math.min(dt,Pe.count)):ke!=null&&(at=Math.max(at,0),dt=Math.min(dt,ke.count));const It=dt-at;if(It<0||It===1/0)return;lt.setup(B,X,Re,V,Pe);let Pt,ht=fe;if(Pe!==null&&(Pt=ee.get(Pe),ht=Be,ht.setIndex(Pt)),B.isMesh)X.wireframe===!0?(ae.setLineWidth(X.wireframeLinewidth*_t()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(B.isLine){let ze=X.linewidth;ze===void 0&&(ze=1),ae.setLineWidth(ze*_t()),B.isLineSegments?ht.setMode(L.LINES):B.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else B.isPoints?ht.setMode(L.POINTS):B.isSprite&&ht.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ht.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))ht.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ze=B._multiDrawStarts,Ht=B._multiDrawCounts,ft=B._multiDrawCount,gn=Pe?ee.get(Pe).bytesPerElement:1,Ei=Ie.get(X).currentProgram.getUniforms();for(let nn=0;nn<ft;nn++)Ei.setValue(L,"_gl_DrawID",nn),ht.render(ze[nn]/gn,Ht[nn])}else if(B.isInstancedMesh)ht.renderInstances(at,It,B.count);else if(V.isInstancedBufferGeometry){const ze=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ht=Math.min(V.instanceCount,ze);ht.renderInstances(at,It,Ht)}else ht.render(at,It)};function ct(b,U,V){b.transparent===!0&&b.side===yt&&b.forceSinglePass===!1?(b.side=Yt,b.needsUpdate=!0,Gs(b,U,V),b.side=Pn,b.needsUpdate=!0,Gs(b,U,V),b.side=yt):Gs(b,U,V)}this.compile=function(b,U,V=null){V===null&&(V=b),m=Ne.get(V),m.init(U),M.push(m),V.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),b!==V&&b.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const X=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ce=B.material;if(ce)if(Array.isArray(ce))for(let Se=0;Se<ce.length;Se++){const Re=ce[Se];ct(Re,V,B),X.add(Re)}else ct(ce,V,B),X.add(ce)}),M.pop(),m=null,X},this.compileAsync=function(b,U,V=null){const X=this.compile(b,U,V);return new Promise(B=>{function ce(){if(X.forEach(function(Se){Ie.get(Se).currentProgram.isReady()&&X.delete(Se)}),X.size===0){B(b);return}setTimeout(ce,10)}Qe.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Ce=null;function Mt(b){Ce&&Ce(b)}function zt(){tn.stop()}function Un(){tn.start()}const tn=new ph;tn.setAnimationLoop(Mt),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(b){Ce=b,q.setAnimationLoop(b),b===null?tn.stop():tn.start()},q.addEventListener("sessionstart",zt),q.addEventListener("sessionend",Un),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,U,C),m=Ne.get(b,M.length),m.init(U),M.push(m),Ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Ue),Te=this.localClippingEnabled,le=re.init(this.clippingPlanes,Te),p=be.get(b,x.length),p.init(),x.push(p),q.enabled===!0&&q.isPresenting===!0){const ce=_.xr.getDepthSensingMesh();ce!==null&&mn(ce,U,-1/0,_.sortObjects)}mn(b,U,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(he,ge),Je=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Je&&De.addToRenderList(p,b),this.info.render.frame++,le===!0&&re.beginShadows();const V=m.state.shadowsArray;ve.render(V,b,U),le===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,B=p.transmissive;if(m.setupLights(),U.isArrayCamera){const ce=U.cameras;if(B.length>0)for(let Se=0,Re=ce.length;Se<Re;Se++){const Pe=ce[Se];ks(X,B,b,Pe)}Je&&De.render(b);for(let Se=0,Re=ce.length;Se<Re;Se++){const Pe=ce[Se];Bs(p,b,Pe,Pe.viewport)}}else B.length>0&&ks(X,B,b,U),Je&&De.render(b),Bs(p,b,U);C!==null&&E===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(_,b,U),lt.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(m=M[M.length-1],le===!0&&re.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function mn(b,U,V,X){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Z.intersectsSprite(b)){X&&oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ue);const Se=F.update(b),Re=b.material;Re.visible&&p.push(b,Se,Re,V,oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Z.intersectsObject(b))){const Se=F.update(b),Re=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),oe.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),oe.copy(Se.boundingSphere.center)),oe.applyMatrix4(b.matrixWorld).applyMatrix4(Ue)),Array.isArray(Re)){const Pe=Se.groups;for(let Ye=0,qe=Pe.length;Ye<qe;Ye++){const ke=Pe[Ye],at=Re[ke.materialIndex];at&&at.visible&&p.push(b,Se,at,V,oe.z,ke)}}else Re.visible&&p.push(b,Se,Re,V,oe.z,null)}}const ce=b.children;for(let Se=0,Re=ce.length;Se<Re;Se++)mn(ce[Se],U,V,X)}function Bs(b,U,V,X){const B=b.opaque,ce=b.transmissive,Se=b.transparent;m.setupLightsView(V),le===!0&&re.setGlobalState(_.clippingPlanes,V),X&&ae.viewport(I.copy(X)),B.length>0&&zs(B,U,V),ce.length>0&&zs(ce,U,V),Se.length>0&&zs(Se,U,V),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ks(b,U,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new bn(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?Kn:jn,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ce=m.state.transmissionRenderTarget[X.id],Se=X.viewport||I;ce.setSize(Se.z*_.transmissionResolutionScale,Se.w*_.transmissionResolutionScale);const Re=_.getRenderTarget();_.setRenderTarget(ce),_.getClearColor(z),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Je&&De.render(V);const Pe=_.toneMapping;_.toneMapping=li;const Ye=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),le===!0&&re.setGlobalState(_.clippingPlanes,X),zs(b,V,X),D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ke=0,at=U.length;ke<at;ke++){const dt=U[ke],It=dt.object,Pt=dt.geometry,ht=dt.material,ze=dt.group;if(ht.side===yt&&It.layers.test(X.layers)){const Ht=ht.side;ht.side=Yt,ht.needsUpdate=!0,Za(It,V,X,Pt,ht,ze),ht.side=Ht,ht.needsUpdate=!0,qe=!0}}qe===!0&&(D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce))}_.setRenderTarget(Re),_.setClearColor(z,K),Ye!==void 0&&(X.viewport=Ye),_.toneMapping=Pe}function zs(b,U,V){const X=U.isScene===!0?U.overrideMaterial:null;for(let B=0,ce=b.length;B<ce;B++){const Se=b[B],Re=Se.object,Pe=Se.geometry,Ye=X===null?Se.material:X,qe=Se.group;Re.layers.test(V.layers)&&Za(Re,U,V,Pe,Ye,qe)}}function Za(b,U,V,X,B,ce){b.onBeforeRender(_,U,V,X,B,ce),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(_,U,V,X,b,ce),B.transparent===!0&&B.side===yt&&B.forceSinglePass===!1?(B.side=Yt,B.needsUpdate=!0,_.renderBufferDirect(V,U,X,B,b,ce),B.side=Pn,B.needsUpdate=!0,_.renderBufferDirect(V,U,X,B,b,ce),B.side=yt):_.renderBufferDirect(V,U,X,B,b,ce),b.onAfterRender(_,U,V,X,B,ce)}function Gs(b,U,V){U.isScene!==!0&&(U=xe);const X=Ie.get(b),B=m.state.lights,ce=m.state.shadowsArray,Se=B.state.version,Re=$.getParameters(b,B.state,ce,U,V),Pe=$.getProgramCacheKey(Re);let Ye=X.programs;X.environment=b.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(b.isMeshStandardMaterial?G:T).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ye===void 0&&(b.addEventListener("dispose",Xe),Ye=new Map,X.programs=Ye);let qe=Ye.get(Pe);if(qe!==void 0){if(X.currentProgram===qe&&X.lightsStateVersion===Se)return $a(b,Re),qe}else Re.uniforms=$.getUniforms(b),b.onBeforeCompile(Re,_),qe=$.acquireProgram(Re,Pe),Ye.set(Pe,qe),X.uniforms=Re.uniforms;const ke=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=re.uniform),$a(b,Re),X.needsLights=Ah(b),X.lightsStateVersion=Se,X.needsLights&&(ke.ambientLightColor.value=B.state.ambient,ke.lightProbe.value=B.state.probe,ke.directionalLights.value=B.state.directional,ke.directionalLightShadows.value=B.state.directionalShadow,ke.spotLights.value=B.state.spot,ke.spotLightShadows.value=B.state.spotShadow,ke.rectAreaLights.value=B.state.rectArea,ke.ltc_1.value=B.state.rectAreaLTC1,ke.ltc_2.value=B.state.rectAreaLTC2,ke.pointLights.value=B.state.point,ke.pointLightShadows.value=B.state.pointShadow,ke.hemisphereLights.value=B.state.hemi,ke.directionalShadowMap.value=B.state.directionalShadowMap,ke.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ke.spotShadowMap.value=B.state.spotShadowMap,ke.spotLightMatrix.value=B.state.spotLightMatrix,ke.spotLightMap.value=B.state.spotLightMap,ke.pointShadowMap.value=B.state.pointShadowMap,ke.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=qe,X.uniformsList=null,qe}function ja(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=wr.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function $a(b,U){const V=Ie.get(b);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function bh(b,U,V,X,B){U.isScene!==!0&&(U=xe),D.resetTextureUnits();const ce=U.fog,Se=X.isMeshStandardMaterial?U.environment:null,Re=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$t,Pe=(X.isMeshStandardMaterial?G:T).get(X.envMap||Se),Ye=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qe=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!V.morphAttributes.position,at=!!V.morphAttributes.normal,dt=!!V.morphAttributes.color;let It=li;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(It=_.toneMapping);const Pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=Pt!==void 0?Pt.length:0,ze=Ie.get(X),Ht=m.state.lights;if(le===!0&&(Te===!0||b!==w)){const qt=b===w&&X.id===y;re.setState(X,b,qt)}let ft=!1;X.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ht.state.version||ze.outputColorSpace!==Re||B.isBatchedMesh&&ze.batching===!1||!B.isBatchedMesh&&ze.batching===!0||B.isBatchedMesh&&ze.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ze.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ze.instancing===!1||!B.isInstancedMesh&&ze.instancing===!0||B.isSkinnedMesh&&ze.skinning===!1||!B.isSkinnedMesh&&ze.skinning===!0||B.isInstancedMesh&&ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ze.instancingMorph===!1&&B.morphTexture!==null||ze.envMap!==Pe||X.fog===!0&&ze.fog!==ce||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==re.numPlanes||ze.numIntersection!==re.numIntersection)||ze.vertexAlphas!==Ye||ze.vertexTangents!==qe||ze.morphTargets!==ke||ze.morphNormals!==at||ze.morphColors!==dt||ze.toneMapping!==It||ze.morphTargetsCount!==ht)&&(ft=!0):(ft=!0,ze.__version=X.version);let gn=ze.currentProgram;ft===!0&&(gn=Gs(X,U,B));let Ei=!1,nn=!1,fs=!1;const Et=gn.getUniforms(),cn=ze.uniforms;if(ae.useProgram(gn.program)&&(Ei=!0,nn=!0,fs=!0),X.id!==y&&(y=X.id,nn=!0),Ei||w!==b){ae.buffers.depth.getReversed()?(ue.copy(b.projectionMatrix),Nu(ue),Uu(ue),Et.setValue(L,"projectionMatrix",ue)):Et.setValue(L,"projectionMatrix",b.projectionMatrix),Et.setValue(L,"viewMatrix",b.matrixWorldInverse);const Jt=Et.map.cameraPosition;Jt!==void 0&&Jt.setValue(L,He.setFromMatrixPosition(b.matrixWorld)),ie.logarithmicDepthBuffer&&Et.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Et.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,nn=!0,fs=!0)}if(B.isSkinnedMesh){Et.setOptional(L,B,"bindMatrix"),Et.setOptional(L,B,"bindMatrixInverse");const qt=B.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Et.setValue(L,"boneTexture",qt.boneTexture,D))}B.isBatchedMesh&&(Et.setOptional(L,B,"batchingTexture"),Et.setValue(L,"batchingTexture",B._matricesTexture,D),Et.setOptional(L,B,"batchingIdTexture"),Et.setValue(L,"batchingIdTexture",B._indirectTexture,D),Et.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Et.setValue(L,"batchingColorTexture",B._colorsTexture,D));const hn=V.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&Ve.update(B,V,gn),(nn||ze.receiveShadow!==B.receiveShadow)&&(ze.receiveShadow=B.receiveShadow,Et.setValue(L,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(cn.envMap.value=Pe,cn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(cn.envMapIntensity.value=U.environmentIntensity),nn&&(Et.setValue(L,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&Eh(cn,fs),ce&&X.fog===!0&&ne.refreshFogUniforms(cn,ce),ne.refreshMaterialUniforms(cn,X,Y,te,m.state.transmissionRenderTarget[b.id]),wr.upload(L,ja(ze),cn,D)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(wr.upload(L,ja(ze),cn,D),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Et.setValue(L,"center",B.center),Et.setValue(L,"modelViewMatrix",B.modelViewMatrix),Et.setValue(L,"normalMatrix",B.normalMatrix),Et.setValue(L,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const qt=X.uniformsGroups;for(let Jt=0,zr=qt.length;Jt<zr;Jt++){const hi=qt[Jt];N.update(hi,gn),N.bind(hi,gn)}}return gn}function Eh(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Ah(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,U,V){Ie.get(b.texture).__webglTexture=U,Ie.get(b.depthTexture).__webglTexture=V;const X=Ie.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const V=Ie.get(b);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};const Ch=L.createFramebuffer();this.setRenderTarget=function(b,U=0,V=0){C=b,A=U,E=V;let X=!0,B=null,ce=!1,Se=!1;if(b){const Pe=Ie.get(b);if(Pe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Pe.__webglFramebuffer===void 0)D.setupRenderTarget(b);else if(Pe.__hasExternalTextures)D.rebindTextures(b,Ie.get(b.texture).__webglTexture,Ie.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ke=b.depthTexture;if(Pe.__boundDepthTexture!==ke){if(ke!==null&&Ie.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(b)}}const Ye=b.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Se=!0);const qe=Ie.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[U])?B=qe[U][V]:B=qe[U],ce=!0):b.samples>0&&D.useMultisampledRTT(b)===!1?B=Ie.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?B=qe[V]:B=qe,I.copy(b.viewport),k.copy(b.scissor),O=b.scissorTest}else I.copy(Ae).multiplyScalar(Y).floor(),k.copy(Ge).multiplyScalar(Y).floor(),O=nt;if(V!==0&&(B=Ch),ae.bindFramebuffer(L.FRAMEBUFFER,B)&&X&&ae.drawBuffers(b,B),ae.viewport(I),ae.scissor(k),ae.setScissorTest(O),ce){const Pe=Ie.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,V)}else if(Se){const Pe=Ie.get(b.texture),Ye=U;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.__webglTexture,V,Ye)}else if(b!==null&&V!==0){const Pe=Ie.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pe.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(b,U,V,X,B,ce,Se){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re){ae.bindFramebuffer(L.FRAMEBUFFER,Re);try{const Pe=b.texture,Ye=Pe.format,qe=Pe.type;if(!ie.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-X&&V>=0&&V<=b.height-B&&L.readPixels(U,V,X,B,We.convert(Ye),We.convert(qe),ce)}finally{const Pe=C!==null?Ie.get(C).__webglFramebuffer:null;ae.bindFramebuffer(L.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,U,V,X,B,ce,Se){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re){const Pe=b.texture,Ye=Pe.format,qe=Pe.type;if(!ie.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-X&&V>=0&&V<=b.height-B){ae.bindFramebuffer(L.FRAMEBUFFER,Re);const ke=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ke),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),L.readPixels(U,V,X,B,We.convert(Ye),We.convert(qe),0);const at=C!==null?Ie.get(C).__webglFramebuffer:null;ae.bindFramebuffer(L.FRAMEBUFFER,at);const dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Fu(L,dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ke),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.deleteBuffer(ke),L.deleteSync(dt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,V=0){b.isTexture!==!0&&(Hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const X=Math.pow(2,-V),B=Math.floor(b.image.width*X),ce=Math.floor(b.image.height*X),Se=U!==null?U.x:0,Re=U!==null?U.y:0;D.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,Se,Re,B,ce),ae.unbindTexture()};const Rh=L.createFramebuffer(),Ph=L.createFramebuffer();this.copyTextureToTexture=function(b,U,V=null,X=null,B=0,ce=null){b.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],U=arguments[2],ce=arguments[3]||0,V=null),ce===null&&(B!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=B,B=0):ce=0);let Se,Re,Pe,Ye,qe,ke,at,dt,It;const Pt=b.isCompressedTexture?b.mipmaps[ce]:b.image;if(V!==null)Se=V.max.x-V.min.x,Re=V.max.y-V.min.y,Pe=V.isBox3?V.max.z-V.min.z:1,Ye=V.min.x,qe=V.min.y,ke=V.isBox3?V.min.z:0;else{const hn=Math.pow(2,-B);Se=Math.floor(Pt.width*hn),Re=Math.floor(Pt.height*hn),b.isDataArrayTexture?Pe=Pt.depth:b.isData3DTexture?Pe=Math.floor(Pt.depth*hn):Pe=1,Ye=0,qe=0,ke=0}X!==null?(at=X.x,dt=X.y,It=X.z):(at=0,dt=0,It=0);const ht=We.convert(U.format),ze=We.convert(U.type);let Ht;U.isData3DTexture?(D.setTexture3D(U,0),Ht=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(D.setTexture2DArray(U,0),Ht=L.TEXTURE_2D_ARRAY):(D.setTexture2D(U,0),Ht=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const ft=L.getParameter(L.UNPACK_ROW_LENGTH),gn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ei=L.getParameter(L.UNPACK_SKIP_PIXELS),nn=L.getParameter(L.UNPACK_SKIP_ROWS),fs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ye),L.pixelStorei(L.UNPACK_SKIP_ROWS,qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);const Et=b.isDataArrayTexture||b.isData3DTexture,cn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const hn=Ie.get(b),qt=Ie.get(U),Jt=Ie.get(hn.__renderTarget),zr=Ie.get(qt.__renderTarget);ae.bindFramebuffer(L.READ_FRAMEBUFFER,Jt.__webglFramebuffer),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,zr.__webglFramebuffer);for(let hi=0;hi<Pe;hi++)Et&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.get(b).__webglTexture,B,ke+hi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.get(U).__webglTexture,ce,It+hi)),L.blitFramebuffer(Ye,qe,Se,Re,at,dt,Se,Re,L.DEPTH_BUFFER_BIT,L.NEAREST);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||Ie.has(b)){const hn=Ie.get(b),qt=Ie.get(U);ae.bindFramebuffer(L.READ_FRAMEBUFFER,Rh),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ph);for(let Jt=0;Jt<Pe;Jt++)Et?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,hn.__webglTexture,B,ke+Jt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,hn.__webglTexture,B),cn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,ce,It+Jt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,ce),B!==0?L.blitFramebuffer(Ye,qe,Se,Re,at,dt,Se,Re,L.COLOR_BUFFER_BIT,L.NEAREST):cn?L.copyTexSubImage3D(Ht,ce,at,dt,It+Jt,Ye,qe,Se,Re):L.copyTexSubImage2D(Ht,ce,at,dt,Ye,qe,Se,Re);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else cn?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Ht,ce,at,dt,It,Se,Re,Pe,ht,ze,Pt.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Ht,ce,at,dt,It,Se,Re,Pe,ht,Pt.data):L.texSubImage3D(Ht,ce,at,dt,It,Se,Re,Pe,ht,ze,Pt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ce,at,dt,Se,Re,ht,ze,Pt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ce,at,dt,Pt.width,Pt.height,ht,Pt.data):L.texSubImage2D(L.TEXTURE_2D,ce,at,dt,Se,Re,ht,ze,Pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ei),L.pixelStorei(L.UNPACK_SKIP_ROWS,nn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,fs),ce===0&&U.generateMipmaps&&L.generateMipmap(Ht),ae.unbindTexture()},this.copyTextureToTexture3D=function(b,U,V=null,X=null,B=0){return b.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,b=arguments[2],U=arguments[3],B=arguments[4]||0),Hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,V,X,B)},this.initRenderTarget=function(b){Ie.get(b).__webglFramebuffer===void 0&&D.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?D.setTextureCube(b,0):b.isData3DTexture?D.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?D.setTexture2DArray(b,0):D.setTexture2D(b,0),ae.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,ae.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const xh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ds{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const K0=new Br(-1,1,1,-1,0,1);class Z0 extends Ct{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}}const j0=new Z0;class Ka{constructor(e){this._mesh=new J(j0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,K0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $0 extends ds{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ns.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ka(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class pc extends ds{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class J0 extends ds{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Q0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new pe);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $0(xh),this.copyPass.material.blending=qn,this.clock=new jd}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pc!==void 0&&(r instanceof pc?n=!0:r instanceof J0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ev={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class tv extends ds{constructor(){super();const e=ev;this.uniforms=Ns.clone(e.uniforms),this.material=new Cd({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ka(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ec?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class nv extends ds{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new j}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const iv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class os extends ds{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new j(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(s,r,{type:Kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new bn(s,r,{type:Kn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new bn(s,r,{type:Kn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const a=iv;this.highPassUniforms=Ns.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pe(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=xh;this.copyUniforms=Ns.clone(h.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Co,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new j,this.oldClearAlpha=1,this.basic=new Oe,this.fsQuad=new Ka(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new pe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=os.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=os.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Nt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}os.BlurDirectionX=new pe(1,0);os.BlurDirectionY=new pe(0,1);class sv{constructor(){P(this,"ctx",null);P(this,"oceanGain",null);P(this,"oceanFilter",null);P(this,"windGain",null);P(this,"windFilter",null);P(this,"muted",!1);P(this,"unlocked",!1)}unlock(){var t;if(this.unlocked){((t=this.ctx)==null?void 0:t.state)==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.unlocked=!0;const n=this.ctx.sampleRate*3,i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),s=i.getChannelData(0);let r=0,a=0,l=0;for(let u=0;u<n;u++){const d=Math.random()*2-1;r=.997*r+d*.029,a=.985*a+d*.032,l=.95*l+d*.048,s[u]=Math.max(-.95,Math.min(.95,(r+a+l+d*.015)*1.4))}const c=this.ctx.createBufferSource();c.buffer=i,c.loop=!0,this.oceanFilter=this.ctx.createBiquadFilter(),this.oceanFilter.type="lowpass",this.oceanFilter.frequency.value=340,this.oceanGain=this.ctx.createGain(),this.oceanGain.gain.value=.06,c.connect(this.oceanFilter).connect(this.oceanGain).connect(this.ctx.destination),c.start();const h=this.ctx.createBufferSource();h.buffer=i,h.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=2.4,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.03,h.connect(this.windFilter).connect(this.windGain).connect(this.ctx.destination),h.start()}catch{}}setMuted(e){this.muted=e,this.muted&&this.oceanGain&&this.windGain&&this.ctx&&(this.oceanGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05),this.windGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05))}get isMuted(){return this.muted}updateTelemetry(e,t,n,i,s=!1){if(!this.ctx||!this.oceanGain||!this.oceanFilter||!this.windGain||!this.windFilter||this.muted)return;const r=this.ctx.currentTime,a=s?.035:i?.025:.07+e*.13,l=s?260:260+e*560+(n?200:0),c=s?.03+(i?.06:0):.03+(t*.4+e*.6)*.09+(n?.06:0),h=s?i?760:420:420+e*540+(n?280:0);this.oceanGain.gain.setTargetAtTime(a,r,.08),this.oceanFilter.frequency.setTargetAtTime(l,r,.08),this.windGain.gain.setTargetAtTime(c,r,.08),this.windFilter.frequency.setTargetAtTime(h,r,.08)}playTone(e,t,n,i,s="triangle",r=0){if(!this.ctx||this.muted)return;const a=this.ctx.currentTime+r,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+n),c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(i,a+Math.min(.02,n*.25)),c.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c).connect(this.ctx.destination),l.start(a),l.stop(a+n+.02)}playNoise(e,t,n,i){if(!this.ctx||this.muted)return;const s=this.ctx.currentTime,r=Math.max(256,Math.floor(this.ctx.sampleRate*e)),a=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=a.getChannelData(0);for(let d=0;d<r;d++)l[d]=(Math.random()*2-1)*Math.pow(1-d/r,1.9);const c=this.ctx.createBufferSource();c.buffer=a;const h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(t,s),h.frequency.exponentialRampToValueAtTime(Math.max(80,n),s+e);const u=this.ctx.createGain();u.gain.value=i,c.connect(h).connect(u).connect(this.ctx.destination),c.start(s)}playWaveHop(){this.playTone(210,560,.21,.15,"triangle")}playSplash(e=.8){this.playNoise(.32,950,220,.22*Math.max(.3,Math.min(1,e)))}playSurgeActivate(){[392,493.88,587.33,783.99].forEach((e,t)=>this.playTone(e,e*1.03,.48,.08,"sine",t*.035))}playCrosswindChime(){[587.33,880].forEach((e,t)=>this.playTone(e,e,.26,.05,"sine",t*.055))}playSwordSwing(e){const t=320+e*75;this.playNoise(.13,t*3,240,.14),this.playTone(t,t*.45,.11,.07,"sawtooth")}playHitImpact(e=!1){this.playNoise(e?.2:.12,e?700:1100,120,e?.26:.18),this.playTone(e?140:210,55,e?.18:.11,.18,"square")}playParryClang(){[1046.5,1318.5,1568].forEach((e,t)=>this.playTone(e,e*.98,.42,.11,"triangle",t*.015)),this.playNoise(.12,3200,900,.14)}playGrappleZip(){this.playTone(300,920,.28,.11,"sawtooth")}playCannonFire(){this.playNoise(.36,480,90,.3),this.playTone(135,38,.32,.24,"triangle")}playSonarPing(){this.playTone(987.77,987.77,.72,.12,"sine"),this.playTone(1479.98,1479.98,.55,.06,"sine",.08)}playWarpMelody(){[523.25,659.25,783.99,1046.5,1318.5].forEach((e,t)=>this.playTone(e,e,.42,.1,"triangle",t*.09))}playTreasureFanfare(){[587.33,739.99,880,1174.66].forEach((e,t)=>this.playTone(e,e,.45,.11,"triangle",t*.07))}playPlayerHurt(){this.playTone(180,75,.22,.2,"sawtooth")}}class rv{constructor(e){P(this,"keysDown",new Set);P(this,"keysPressed",new Set);P(this,"rightButtonDown",!1);P(this,"rightDragDist",0);P(this,"accumMouseX",0);P(this,"accumMouseY",0);P(this,"leftClickPressed",!1);P(this,"rightClickParryQueued",!1);P(this,"onKeyDown",e=>{["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.keysDown.has(e.code)||this.keysPressed.add(e.code),this.keysDown.add(e.code)});P(this,"onKeyUp",e=>{this.keysDown.delete(e.code)});P(this,"onBlur",()=>{this.keysDown.clear(),this.keysPressed.clear(),this.rightButtonDown=!1});P(this,"onPointerDown",e=>{e.button===0?this.leftClickPressed=!0:e.button===2&&(this.rightButtonDown=!0,this.rightDragDist=0)});P(this,"onPointerUp",e=>{e.button===2&&(this.rightDragDist<8&&(this.rightClickParryQueued=!0),this.rightButtonDown=!1)});P(this,"onPointerMove",e=>{this.rightButtonDown&&(this.rightDragDist+=Math.hypot(e.movementX,e.movementY),this.rightDragDist>=5&&(this.accumMouseX+=e.movementX*.28,this.accumMouseY+=e.movementY*.18))});this.targetElement=e,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),this.targetElement.addEventListener("contextmenu",t=>t.preventDefault()),this.targetElement.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointermove",this.onPointerMove)}sample(){let e=0;(this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(e-=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(e+=1);let t=0;(this.keysDown.has("KeyW")||this.keysDown.has("ArrowUp"))&&(t+=1),(this.keysDown.has("KeyS")||this.keysDown.has("ArrowDown"))&&(t-=1);let n=0;this.keysDown.has("KeyQ")&&(n-=1),this.keysDown.has("KeyE")&&(n+=1);const i=this.keysPressed.has("ShiftLeft")||this.keysPressed.has("ShiftRight"),s=this.keysPressed.has("Space"),r=this.keysDown.has("Space"),a=this.keysPressed.has("KeyF"),l=this.keysPressed.has("Enter"),c={moveX:e,moveY:t,steer:e,throttle:t,surgePressed:i,dodgePressed:i,hopPressed:s,jumpPressed:s,jumpHeld:r,interactPressed:a,attackPressed:this.leftClickPressed||this.keysPressed.has("KeyJ"),parryPressed:this.rightClickParryQueued||this.keysPressed.has("KeyK"),grapplePressed:this.keysPressed.has("KeyG"),lockOnPressed:this.keysPressed.has("Tab")||this.keysPressed.has("KeyL"),sonarPressed:this.keysPressed.has("KeyR"),mapTogglePressed:this.keysPressed.has("KeyM"),advanceDialoguePressed:a||s||l||this.leftClickPressed,windShift:n,camKeyTurn:n,orbitDeltaX:this.accumMouseX,orbitDeltaY:this.accumMouseY,orbitActive:this.rightButtonDown&&this.rightDragDist>=5};return this.keysPressed.clear(),this.leftClickPressed=!1,this.rightClickParryQueued=!1,this.accumMouseX=0,this.accumMouseY=0,c}}const H={oceanDeep:new j("#0E4D92"),oceanMid:new j("#1885C7"),oceanShallow:new j("#2ED3C6"),oceanFoam:new j("#F4FBFF"),sunWarm:new j("#FFF4D6"),shadowCobalt:new j("#2B4C7E"),skyZenith:new j("#1F7AEB"),skyHorizon:new j("#B5EBFD"),skyGround:new j("#1A5790"),fogTint:new j("#9EDFF9"),hullCedar:new j("#AF5D2C"),hullTrim:new j("#E0B55D"),hullKeel:new j("#542F1E"),sailCrimson:new j("#E53D3D"),sailCream:new j("#FFF5E1"),surgeGold:new j("#FFD147"),heroTunic:new j("#2EB85C"),heroSkin:new j("#F7C89E"),heroHair:new j("#F5C842"),outlineInk:new j("#1A2B49"),sandWarm:new j("#F2D388"),grassBright:new j("#47BD61"),grassLush:new j("#2C9A4B"),rockSlate:new j("#68798C"),basaltDark:new j("#424C5C"),ruinStone:new j("#D9D0BE"),runeCyan:new j("#3CF2E6"),enemyCarapace:new j("#7B2D4E"),enemyTelegraph:new j("#FF4B4B"),orbMagenta:new j("#FF38B8"),serpentTeal:new j("#1A7A76"),serpentBelly:new j("#7CE8C8"),serpentSpine:new j("#FF8B2E"),woodTower:new j("#8C5430")},Us=new S(-.52,.67,-.53).normalize(),gr="windwake_great_sea_save_v1";class ov{constructor(){P(this,"data");this.data=this.createDefault()}hasExistingSave(){try{return localStorage.getItem(gr)!==null}catch{return!1}}load(){try{const e=localStorage.getItem(gr);if(!e)return!1;const t=JSON.parse(e);return this.data={...this.createDefault(),...t,upgrades:{...this.createDefault().upgrades,...t.upgrades??{}}},!0}catch{return!1}}save(){try{localStorage.setItem(gr,JSON.stringify(this.data))}catch{}}reset(){this.data=this.createDefault();try{localStorage.removeItem(gr)}catch{}}get maxHearts(){return 5+this.data.upgrades.extraHearts}get swordDamageMultiplier(){return this.data.upgrades.galeBlade?1.65:1}get sailSpeedMultiplier(){let e=1;return this.data.upgrades.swiftSail&&(e+=.22),this.data.serpentDefeated&&(e+=.25),e}get cannonDamage(){return this.data.upgrades.heavyCannon?4:2}buyHeartContainer(){return this.data.upgrades.extraHearts>=3||this.data.gold<150?!1:(this.data.gold-=150,this.data.upgrades.extraHearts++,this.save(),!0)}buyGaleBlade(){return this.data.upgrades.galeBlade||this.data.gold<220?!1:(this.data.gold-=220,this.data.upgrades.galeBlade=!0,this.save(),!0)}buySwiftSail(){return this.data.upgrades.swiftSail||this.data.gold<250?!1:(this.data.gold-=250,this.data.upgrades.swiftSail=!0,this.save(),!0)}buyHeavyCannon(){return this.data.upgrades.heavyCannon||this.data.gold<200?!1:(this.data.gold-=200,this.data.upgrades.heavyCannon=!0,this.save(),!0)}createDefault(){return{gold:0,litBeaconIds:[],openedChestIds:[],salvagedIds:[],serpentDefeated:!1,tempestDefeated:!1,upgrades:{extraHearts:0,galeBlade:!1,swiftSail:!1,heavyCannon:!1}}}}class av{constructor(){P(this,"current","Sailing");P(this,"listeners",new Set)}get mode(){return this.current}setMode(e){if(this.current===e)return;const t=this.current;this.current=e,this.listeners.forEach(n=>n(t,e))}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}}const dn={opening:[{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"Rise and shine, young mariner! Last night the Tempest Construct shattered the Three Wind Beacons and woke the Sea-Serpent in the northern strait."},{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"Speak with Elder Maren here on Outset Pier, climb the ridge to ignite our first Wind Beacon, then hop aboard me [F] and we shall reclaim the sea!"}],elderMarenFirst:[{speaker:"ELDER MAREN",role:"Outset Village Elder",text:"Thank the winds you are awake! Three ancient Wind Beacons guard our archipelago: Outset Ridge, Sunken Temple Arch to the northwest, and Dragonroost Spire to the northeast."},{speaker:"ELDER MAREN",role:"Outset Village Elder",text:"Take this 50 Gold pouch for the Harbor Outfitter stall nearby. Ignite each summit Beacon to unlock Fast-Travel melodies [M], slay the Leviathan, and shatter the Tempest Construct!"}],elderMarenRepeat:[{speaker:"ELDER MAREN",role:"Outset Village Elder",text:"Sail northwest to conquer the 3-chamber Sunken Sanctum Dungeon, or talk to Pip near the Lighthouse and Captain Brine by the market for village quests!"}],pipQuestStart:[{speaker:"PIP THE LOOKOUT",role:"Outset Village Kid",text:"Hey! A skeleton mage chased me off the north ridge behind the Lighthouse, and I dropped Grandpa's Spyglass chest up there!"},{speaker:"PIP THE LOOKOUT",role:"Outset Village Kid",text:"If you climb behind the Lighthouse and open that golden chest, bring me word — I saved 150 Rupees from smashing clay pots just for you!"}],pipQuestDone:[{speaker:"PIP THE LOOKOUT",role:"Outset Village Kid",text:"WHOA, you actually got Grandpa's Spyglass back! Here's my 150 Rupee stash — you're a real Wind Waker hero!"}],brineQuestStart:[{speaker:"CAPTAIN BRINE",role:"Harbor Veteran",text:"See that Pirate Watchtower sitting out in the northern sea channel? Their sentry turret has been shelling fishing skiffs all week!"},{speaker:"CAPTAIN BRINE",role:"Harbor Veteran",text:"Sail out there, board the Watchtower [F], and raid their Pirate Hoard chest. Come back to me and I will pay a 200 Rupee harbor bounty!"}],brineQuestDone:[{speaker:"CAPTAIN BRINE",role:"Harbor Veteran",text:"Ha! You cleaned out the Pirate Watchtower single-handed! Take this 200 Rupee bounty — spend it wisely at Mina’s Pavilion right beside me!"}],tessaLore:[{speaker:"SCHOLAR TESSA",role:"Windfall Archaeologist",text:"I have been translating the carvings on our fountain! They speak of the Sunken Sanctum on the northwest island."},{speaker:"SCHOLAR TESSA",role:"Windfall Archaeologist",text:"To lower the Gate of Tides inside Chamber 1, push the heavy Rune Block onto the Floor Pressure Plate AND strike the Wind-Vane Crystal with your sword!"}],ottoTip:[{speaker:"FISHERMAN OTTO",role:"Harbor Angler",text:"Quiet tip, kid — follow the western hillside past the town arch and you will find the old Smuggler’s Grotto! Watch for skeletons, though."},{speaker:"FISHERMAN OTTO",role:"Harbor Angler",text:"And when you are out sailing Boreas, hit [R] to send a Sonar Ping — sunken treasure chests glow golden right through the waves!"}],firstBoardBoreas:[{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"At the helm at last! Hold [W] to fill my sail, [S] to brake cleanly for docking, and [A/D] to carve the waves. Ride crosswinds to charge a Golden Surge [Shift], hop waves with [Space], and fire our cannon with [Left-Click]!"}],firstBeaconLit:[{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"Magnificent! That skyward Wind Beam has restored our Warp Melody for this harbor. Press [M] anytime to open the Sea Chart and warp straight back!"}],victoryEpilogue:[{speaker:"BOREAS · SPIRIT OF THE GALES",role:"Your Talking Boat",text:"All Three Wind Beacons burn bright, the Leviathan sleeps, and the Tempest Construct is shattered! The skies over the Great Sea belong to the wind once more!"},{speaker:"ELDER MAREN",role:"Outset Village Elder",text:"You have become a true Hero of the Winds! Feel free to keep sailing, hunting sunken treasure, and exploring the archipelago."}]};class lv{constructor(){P(this,"obstacles",[])}add(e,t,n,i,s,r){this.obstacles.push({id:e,x:t,z:n,radius:i,minY:s,maxY:r})}resolve(e,t,n,i=1.85){let s=!1;for(let r=0;r<2;r++){let a=!1;const l=e.y+i;for(let c=0;c<this.obstacles.length;c++){const h=this.obstacles[c];if(e.y>=h.maxY||l<=h.minY)continue;const u=e.x-h.x,d=e.z-h.z,f=h.radius+n,g=u*u+d*d;if(g<f*f){const v=Math.sqrt(g),p=v>1e-4?u/v:1,m=v>1e-4?d/v:0,x=f-v;if(e.x+=p*x,e.z+=m*x,t){const M=t.x*p+t.z*m;M<0&&(t.x-=p*M,t.z-=m*M)}a=!0,s=!0}}if(!a)break}return s}}function yh(o,e,t,n,i,s=2.1){if(Math.abs(o.y-n.y)>s)return!1;const r=o.x-n.x,a=o.z-n.z,l=t+i,c=r*r+a*a;if(c>=l*l)return!1;const h=Math.sqrt(c),u=h>1e-4?r/h:1,d=h>1e-4?a/h:0,f=l-h;if(o.x+=u*f,o.z+=d*f,e){const g=e.x*u+e.z*d;g<0&&(e.x-=u*g,e.z-=d*g)}return!0}class cv{constructor(e,t,n){P(this,"position",new S);P(this,"velocity",new S);P(this,"yawRad",0);P(this,"maxHearts",5);P(this,"hearts",5);P(this,"stamina",1);P(this,"swordDamageMultiplier",1);P(this,"isActive",!1);P(this,"isGrounded",!1);P(this,"isGliding",!1);P(this,"isSwimming",!1);P(this,"isGrappling",!1);P(this,"dodgeTimer",0);P(this,"dodgeCooldown",0);P(this,"parryTimer",0);P(this,"parryCooldown",0);P(this,"counterWindowTimer",0);P(this,"invulnTimer",0);P(this,"attackTimer",0);P(this,"comboStep",0);P(this,"comboResetTimer",0);P(this,"slashVisTimer",0);P(this,"coyoteTimer",0);P(this,"activeDodgeAnim","dodge");P(this,"grappleTarget",null);P(this,"highlightedGrapple",null);P(this,"lockedTarget",null);P(this,"tmpForward",new S);P(this,"tmpRight",new S);P(this,"tmpMove",new S);P(this,"camYawRad",0);P(this,"camPitchDeg",18);P(this,"camSmoothedPos",new S);P(this,"camLookTarget",new S);P(this,"camShakeTrauma",0);this.rig=e,this.audio=t,this.callbacks=n,this.rig.root.visible=!1}get isParryActive(){return this.parryTimer>0}get isCounterReady(){return this.counterWindowTimer>0}get isInvulnerable(){return this.invulnTimer>0||this.dodgeTimer>.1}get forward(){return this.tmpForward.set(Math.sin(this.yawRad),0,Math.cos(this.yawRad)),this.tmpForward}spawnOnFoot(e,t,n){this.isActive=!0,this.position.copy(e),this.velocity.set(0,2.2,0),this.yawRad=t,this.camYawRad=t,this.camPitchDeg=18,this.isGliding=!1,this.isGrappling=!1,this.grappleTarget=null,this.lockedTarget=null,this.dodgeTimer=0,this.parryTimer=0,this.attackTimer=0,this.counterWindowTimer=0,this.stamina=1,this.rig.root.visible=!0,this.rig.root.position.copy(e),n?this.camSmoothedPos.copy(n):this.camSmoothedPos.set(e.x-Math.sin(t)*8,e.y+4,e.z-Math.cos(t)*8)}despawnToBoat(){this.isActive=!1,this.isGliding=!1,this.isGrappling=!1,this.grappleTarget=null,this.lockedTarget=null,this.rig.root.visible=!1,this.rig.grappleLine.visible=!1}addCameraShake(e){this.camShakeTrauma=Math.min(1,this.camShakeTrauma+e)}healFull(){this.hearts=this.maxHearts}healHearts(e){this.hearts=Math.min(this.maxHearts,this.hearts+e)}receiveIncomingAttack(e,t=1){var r,a;if(!this.isActive)return"dodged";if(this.isParryActive)return this.parryTimer=0,this.counterWindowTimer=.65,this.invulnTimer=.45,this.audio.playParryClang(),this.callbacks.onHitStop(.09),this.callbacks.onSlowMo(.48,.26),this.callbacks.onCameraShake(.55),(a=(r=this.callbacks).onParrySuccess)==null||a.call(r,this.position.clone().add(new S(0,2,0))),this.callbacks.onToast("PARRY! PRESS ATTACK TO COUNTER!",1.2),this.yawRad=Math.atan2(e.x-this.position.x,e.z-this.position.z),"parried";if(this.isInvulnerable)return"dodged";this.hearts=Math.max(0,this.hearts-t),this.invulnTimer=.95,this.audio.playPlayerHurt(),this.callbacks.onCameraShake(.5),this.callbacks.onHitStop(.05);const n=this.position.x-e.x,i=this.position.z-e.z,s=Math.hypot(n,i)||1;return this.velocity.x=n/s*9.5,this.velocity.z=i/s*9.5,this.velocity.y=4.2,this.hearts<=0&&this.callbacks.onPlayerDefeated(),"hit"}update(e,t,n,i,s,r,a){var M;if(!this.isActive)return;if(this.dodgeTimer>0&&(this.dodgeTimer=Math.max(0,this.dodgeTimer-r)),this.dodgeCooldown>0&&(this.dodgeCooldown=Math.max(0,this.dodgeCooldown-r)),this.parryTimer>0&&(this.parryTimer=Math.max(0,this.parryTimer-r)),this.parryCooldown>0&&(this.parryCooldown=Math.max(0,this.parryCooldown-r)),this.counterWindowTimer>0&&(this.counterWindowTimer=Math.max(0,this.counterWindowTimer-r)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-r)),this.attackTimer>0&&(this.attackTimer=Math.max(0,this.attackTimer-r)),this.comboResetTimer>0&&(this.comboResetTimer=Math.max(0,this.comboResetTimer-r),this.comboResetTimer===0&&(this.comboStep=0)),this.slashVisTimer>0&&(this.slashVisTimer=Math.max(0,this.slashVisTimer-r)),e.orbitActive?(this.camYawRad-=de.degToRad(e.orbitDeltaX),this.camPitchDeg=de.clamp(this.camPitchDeg+e.orbitDeltaY,8,46)):Math.abs(e.camKeyTurn)>.01?this.camYawRad-=e.camKeyTurn*r*2.2:!this.lockedTarget&&Math.abs(e.moveX)>.1&&e.moveY>=0&&(this.camYawRad-=e.moveX*r*.95),this.lockedTarget&&(!this.lockedTarget.alive||this.position.distanceTo(this.lockedTarget.position)>28)&&(this.lockedTarget=null),e.lockOnPressed)if(this.lockedTarget)this.lockedTarget=null;else{let _=null,R=24;for(const A of s){if(!A.alive)continue;const E=this.position.distanceTo(A.position);E<R&&(R=E,_=A)}this.lockedTarget=_,_&&this.callbacks.onToast("LOCKED ON",.75)}if(this.highlightedGrapple=t.findNearestGrappleAnchor(this.position,30),e.grapplePressed&&this.highlightedGrapple&&!this.isGrappling&&(this.isGrappling=!0,this.isGliding=!1,this.grappleTarget=this.highlightedGrapple.position.clone(),this.audio.playGrappleZip(),this.callbacks.onToast("GRAPPLE!",.65)),this.isGrappling&&this.grappleTarget){const _=this.grappleTarget.clone().sub(this.position),R=_.length();R<1.8?(this.isGrappling=!1,this.grappleTarget=null,this.velocity.set(Math.sin(this.yawRad)*5.5,8.2,Math.cos(this.yawRad)*5.5),this.rig.grappleLine.visible=!1):(_.normalize(),this.position.addScaledVector(_,Math.min(R,30*r)),this.yawRad=Math.atan2(_.x,_.z),this.rig.grappleLine.visible=!0,this.rig.grappleLinePositions[0]=this.position.x,this.rig.grappleLinePositions[1]=this.position.y+1.1,this.rig.grappleLinePositions[2]=this.position.z,this.rig.grappleLinePositions[3]=this.grappleTarget.x,this.rig.grappleLinePositions[4]=this.grappleTarget.y,this.rig.grappleLinePositions[5]=this.grappleTarget.z,this.rig.grappleLine.geometry.attributes.position.needsUpdate=!0),this.syncRig(a,r);return}this.rig.grappleLine.visible=!1;const l=Math.sin(this.camYawRad),c=Math.cos(this.camYawRad);this.tmpRight.set(-c,0,l),this.tmpMove.set(l*e.moveY+this.tmpRight.x*e.moveX,0,c*e.moveY+this.tmpRight.z*e.moveX);const h=this.tmpMove.lengthSq()>.01;if(h&&this.tmpMove.normalize(),e.parryPressed&&this.parryCooldown<=0&&!this.isGliding&&!this.isSwimming&&(this.parryTimer=.25,this.parryCooldown=.45,this.attackTimer=0,this.lockedTarget&&(this.yawRad=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z))),e.attackPressed&&this.attackTimer<=0&&!this.isGliding&&!this.isSwimming&&this.performSwordAttack(),e.dodgePressed&&this.dodgeCooldown<=0&&this.isGrounded&&!this.isSwimming){if(this.dodgeTimer=.34,this.dodgeCooldown=.5,this.attackTimer=0,this.isGliding=!1,this.lockedTarget&&this.lockedTarget.alive){const _=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z);this.yawRad=_;const R=h?this.tmpMove.clone():this.forward.clone().negate();this.velocity.x=R.x*15.2,this.velocity.z=R.z*15.2,this.velocity.y=3.2,Math.abs(e.moveX)>Math.abs(e.moveY)*.85?this.activeDodgeAnim=e.moveX>0?"dodge_right":"dodge_left":e.moveY<=0?this.activeDodgeAnim="dodge_back":this.activeDodgeAnim="dodge"}else{h&&(this.yawRad=Math.atan2(this.tmpMove.x,this.tmpMove.z));const _=this.forward;this.velocity.x=_.x*14.5,this.velocity.z=_.z*14.5,this.activeDodgeAnim="dodge"}(M=this.rig.actor)==null||M.play(this.activeDodgeAnim,!1,!0)}const u=t.sampleGround(this.position.x,this.position.z),d=n.sample(this.position.x,this.position.z).height,f=!u.onLand&&this.position.y<=d+.65;if(this.isSwimming=f,this.isGrounded||this.isSwimming?(this.coyoteTimer=.14,this.isGliding=!1,this.stamina=Math.min(1,this.stamina+r*.42)):this.coyoteTimer=Math.max(0,this.coyoteTimer-r),e.jumpPressed&&this.coyoteTimer>0&&this.dodgeTimer<=0?(this.velocity.y=this.isSwimming?8.2:10.2,this.isGrounded=!1,this.coyoteTimer=0,this.audio.playWaveHop()):!this.isGrounded&&!this.isSwimming&&e.jumpHeld&&this.velocity.y<1.2&&this.stamina>.05?this.isGliding=!0:(!e.jumpHeld||this.stamina<=.02)&&(this.isGliding=!1),this.dodgeTimer>0)this.velocity.x*=1-1.8*r,this.velocity.z*=1-1.8*r;else if(this.attackTimer>.08)this.velocity.x*=1-7*r,this.velocity.z*=1-7*r;else{const _=this.isGliding?11.2:this.isSwimming?6.8:9.8,R=this.isGrounded?68:this.isGliding?18:26;let A=h?this.tmpMove.x*_:0,E=h?this.tmpMove.z*_:0;this.isGliding&&(A+=i.direction.x*3.8,E+=i.direction.z*3.8,this.stamina=Math.max(0,this.stamina-r*.1));const C=Math.min(1,r*R*.35);if(this.velocity.x=de.lerp(this.velocity.x,A,C),this.velocity.z=de.lerp(this.velocity.z,E,C),this.lockedTarget&&!this.isGliding){const y=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z);this.yawRad=To(this.yawRad,y,Math.min(1,r*14))}else if(h){const y=Math.atan2(this.tmpMove.x,this.tmpMove.z);this.yawRad=To(this.yawRad,y,Math.min(1,r*13))}}if(this.isSwimming){const _=d-.35;this.velocity.y=de.lerp(this.velocity.y,(_-this.position.y)*8,Math.min(1,r*8))}else if(this.isGliding){const _=t.sampleUpdraftLift(this.position);_>0?(this.velocity.y=Math.min(10.5,this.velocity.y+_*r),this.stamina=Math.min(1,this.stamina+r*.25)):this.velocity.y=Math.max(-2.5,this.velocity.y-12*r)}else this.velocity.y-=24.5*r;const g=this.position.x,v=this.position.z,p=this.position.y,m=this.isGrounded;if(this.position.addScaledVector(this.velocity,r),m&&this.velocity.y<=.5){const _=Math.hypot(this.position.x-g,this.position.z-v);if(_>.002){const R=t.sampleGround(this.position.x,this.position.z),A=R.height-p;if(R.onLand&&A>.65&&A/_>1.48){const E=t.sampleGround(g+.35,v).height-t.sampleGround(g-.35,v).height,C=t.sampleGround(g,v+.35).height-t.sampleGround(g,v-.35).height,y=Math.hypot(E,C);if(y>.01){const w=-E/y,I=-C/y;this.position.x=g,this.position.z=v;const k=this.velocity.x*-w+this.velocity.z*-I;k>0&&(this.velocity.x+=w*k,this.velocity.z+=I*k),this.position.x+=this.velocity.x*r,this.position.z+=this.velocity.z*r}else this.position.x=g,this.position.z=v}}}t.resolveActorCollision(this.position,this.velocity,.56,1.85);for(const _ of s){if(!_.alive)continue;const R=_.id==="tempest-construct"?2.1:.72;yh(this.position,this.velocity,.54,_.position,R,2.2)}const x=t.sampleGround(this.position.x,this.position.z);x.onLand&&this.position.y<=x.height?(this.position.y=x.height,this.velocity.y<0&&(this.velocity.y=0),this.isGrounded=!0,this.isGliding=!1):this.isSwimming||(this.isGrounded=!1),this.audio.updateTelemetry(Math.hypot(this.velocity.x,this.velocity.z)/14,i.intensityNorm,!1,this.isGliding,!0),this.syncRig(a,r)}updateCamera(e,t,n,i,s){if(!this.isActive)return;if(this.lockedTarget&&this.lockedTarget.alive){const _=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z);this.camYawRad=To(this.camYawRad,_,Math.min(1,s*6))}const r=this.isGliding?11:this.lockedTarget?8.8:7.6,a=de.degToRad(this.camPitchDeg),l=Math.cos(a)*r,c=Math.sin(a)*r,h=this.position.x-Math.sin(this.camYawRad)*l,u=this.position.z-Math.cos(this.camYawRad)*l;let d=this.position.y+1.9+c,f=new S(h,d,u);t.resolveActorCollision(f,null,.85,1);const g=t.sampleGround(f.x,f.z),v=n.sample(f.x,f.z).height,p=g.onLand?Math.max(g.height+2.2,v+1.8):v+1.8;f.y=Math.max(f.y,p),this.camSmoothedPos.lerp(f,Math.min(1,s*11));let m=0,x=0;if(this.camShakeTrauma>.001){const _=this.camShakeTrauma*this.camShakeTrauma*.45;m=Math.sin(i*43)*_,x=Math.cos(i*39)*_,this.camShakeTrauma=Math.max(0,this.camShakeTrauma-s*2.5)}const M=this.isGliding?68:this.counterWindowTimer>0?52:60;Math.abs(e.fov-M)>.05&&(e.fov=de.lerp(e.fov,M,Math.min(1,s*6)),e.updateProjectionMatrix()),e.position.set(this.camSmoothedPos.x+m,this.camSmoothedPos.y+x,this.camSmoothedPos.z),this.lockedTarget&&this.lockedTarget.alive?(this.camLookTarget.lerpVectors(this.position,this.lockedTarget.position,.35),this.camLookTarget.y+=1.4):this.camLookTarget.set(this.position.x,this.position.y+1.65,this.position.z),e.lookAt(this.camLookTarget)}performSwordAttack(){const e=this.counterWindowTimer>0;e?(this.counterWindowTimer=0,this.comboStep=3):this.comboStep=this.comboStep%3+1;const t=this.comboStep===3;this.attackTimer=t?.34:.23,this.comboResetTimer=.72,this.slashVisTimer=.28,this.lockedTarget&&this.lockedTarget.alive&&(this.yawRad=Math.atan2(this.lockedTarget.position.x-this.position.x,this.lockedTarget.position.z-this.position.z));const n=this.forward,i=e?12.5:t?9.5:6.2;this.velocity.x=n.x*i,this.velocity.z=n.z*i,this.rig.slashArcMat.color.copy(e||t?H.surgeGold:H.runeCyan),this.rig.slashArcMesh.rotation.z=this.comboStep===2?Math.PI:0,this.rig.slashArcMesh.scale.setScalar(e?1.35:t?1.15:.95),this.audio.playSwordSwing(this.comboStep),this.callbacks.onSwordStrike({origin:this.position.clone(),forward:n.clone(),range:e?4.4:t?3.8:3.3,damage:(e?4:t?2.5:1.5)*this.swordDamageMultiplier,knockback:e?14:t?11:5.5,isFinisher:t,isCounter:e})}syncRig(e,t){this.rig.root.position.copy(this.position),this.rig.root.rotation.set(0,this.yawRad,0);const n=Math.hypot(this.velocity.x,this.velocity.z),i=Math.min(1,n/9.8),s=Math.min(1,t*16);let r=0,a=0,l=0,c=0,h=0,u=-.18,d=0,f=-.12,g=-.35,v=.25,p=.14;if(this.dodgeTimer>0){const x=1-this.dodgeTimer/.34;r=this.activeDodgeAnim==="dodge_back"?-x*Math.PI*2:x*Math.PI*2,a=Math.sin(x*Math.PI)*.42,c=.65,h=.65}else if(this.attackTimer>0){const x=this.comboStep===3?.34:.23,M=1-this.attackTimer/x;this.comboStep===1?(l=de.lerp(.65,-.75,M),u=-1.35,d=de.lerp(1.1,-1.35,M),f=-.65):this.comboStep===2?(l=de.lerp(-.75,.72,M),u=-1.25,d=de.lerp(-1.3,1.25,M),f=-.35):(l=de.lerp(.35,-.35,M),u=de.lerp(-2.65,.25,M),f=-.18,r=de.lerp(-.18,.24,M)),c=-.32,h=.36}else if(this.parryTimer>0)l=.32,g=-1.25,v=.95,p=.1,u=-.45,f=-.35;else if(this.isGliding)r=.28,g=-2.85,u=-2.85,p=.25,f=-.25,c=.28+Math.sin(e*4.5)*.12,h=-.18-Math.sin(e*4.5)*.12;else if(!this.isGrounded&&!this.isSwimming)r=.1,c=.45,h=-.35,g=-.8,u=-.7;else if(n>.6){const x=e*(8.5+i*4.5),M=Math.sin(x)*(.45+i*.48);c=M,h=-M,g=-.35-M*.48,u=-.25+M*.42,l=-M*.18,r=.08+i*.12,a=Math.abs(Math.cos(x))*.09*i}else{const x=Math.sin(e*2.4);a=x*.025,u=-.22+x*.04,g=-.38-x*.03}this.rig.bodyPivot.rotation.x=this.dodgeTimer>0?r:de.lerp(this.rig.bodyPivot.rotation.x,r,s),this.rig.bodyPivot.position.y=de.lerp(this.rig.bodyPivot.position.y,a,s),this.rig.torsoPivot.rotation.y=de.lerp(this.rig.torsoPivot.rotation.y,l,s),this.rig.leftLegPivot.rotation.x=de.lerp(this.rig.leftLegPivot.rotation.x,c,s),this.rig.rightLegPivot.rotation.x=de.lerp(this.rig.rightLegPivot.rotation.x,h,s),this.rig.rightArmPivot.rotation.x=de.lerp(this.rig.rightArmPivot.rotation.x,u,s),this.rig.rightArmPivot.rotation.y=de.lerp(this.rig.rightArmPivot.rotation.y,d,s),this.rig.rightArmPivot.rotation.z=de.lerp(this.rig.rightArmPivot.rotation.z,f,s),this.rig.leftArmPivot.rotation.x=de.lerp(this.rig.leftArmPivot.rotation.x,g,s),this.rig.leftArmPivot.rotation.y=de.lerp(this.rig.leftArmPivot.rotation.y,v,s),this.rig.leftArmPivot.rotation.z=de.lerp(this.rig.leftArmPivot.rotation.z,p,s);const m=.14+i*.55+(this.isGliding?.65:0)+Math.sin(e*(5.5+i*6))*(.06+i*.11);this.rig.capePivot.rotation.x=de.lerp(this.rig.capePivot.rotation.x,m,Math.min(1,t*10)),this.rig.capTailPivot.rotation.x=de.lerp(this.rig.capTailPivot.rotation.x,m*.55,Math.min(1,t*10)),this.rig.swordGlowMat.emissiveIntensity=this.counterWindowTimer>0?3.2:this.attackTimer>0?2.2:.65,this.rig.shieldGlow.visible=this.parryTimer>0,this.rig.gliderGroup.visible=this.isGliding,this.isGliding&&(this.rig.gliderGroup.rotation.z=Math.sin(e*5)*.05),this.slashVisTimer>0?(this.rig.slashArcMat.opacity=Math.min(.95,this.slashVisTimer/.28*1.15),this.rig.slashArcMesh.rotation.y=(.28-this.slashVisTimer)*(this.comboStep===2?-5.5:5.5)):this.rig.slashArcMat.opacity=0,this.rig.bodyPivot.visible=this.invulnTimer<=0||Math.floor(e*22)%2===0}}function To(o,e,t){let n=(e-o+Math.PI*3)%(Math.PI*2)-Math.PI;return o+n*t}function we(o,e){const t=o.index?o.toNonIndexed():o,n=t.getAttribute("position").count,i=new Float32Array(n*3);for(let s=0;s<n;s++)i[s*3]=e.r,i[s*3+1]=e.g,i[s*3+2]=e.b;return t.setAttribute("color",new wt(i,3)),t.computeVertexNormals(),t}function Vt(o){let e=0;const t=o.map(l=>{const c=l.index?l.toNonIndexed():l;return e+=c.getAttribute("position").count,c}),n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3);let r=0;for(const l of t){const c=l.getAttribute("position"),h=l.getAttribute("normal"),u=l.getAttribute("color"),d=c.count;n.set(c.array,r*3),h&&i.set(h.array,r*3),u&&s.set(u.array,r*3),r+=d,l.dispose()}const a=new Ct;return a.setAttribute("position",new wt(n,3)),a.setAttribute("normal",new wt(i,3)),a.setAttribute("color",new wt(s,3)),a.computeBoundingSphere(),a}function hv(o,e=1){const t=new Ee,n=[];let i=0,s=0,r=.06;for(let l=0;l<5;l++){const h=.34-l*.042,u=.3-l*.042,d=new Fe(u,h,1.35,7,1);d.translate(0,1.35*.5,0),d.rotateZ(-r),d.translate(i,s,0),n.push(we(d,l%2===0?H.hullCedar:new j("#9A4E22"))),i+=Math.sin(r)*1.35*.96,s+=Math.cos(r)*1.35*.96,r+=.065}for(let l=0;l<3;l++){const c=l/3*Math.PI*2,h=new an(.24,0);h.translate(i+Math.cos(c)*.32,s-.15,Math.sin(c)*.32),n.push(we(h,H.hullKeel))}for(let l=0;l<7;l++){const c=l/7*Math.PI*2+.3,h=l%2===0?H.grassBright:H.grassLush;for(let u=0;u<3;u++){const d=1.15-u*.12,f=.58-u*.14,g=new Rt(f,d,4);g.scale(1,1,.22),g.rotateZ(-Math.PI*.5),g.rotateX(.18);const v=-.15+u*.36;g.rotateZ(-v);const p=.45+u*.95,m=.15-u*u*.28;g.translate(p,m,0),g.rotateY(c),g.translate(i,s+.1,0),n.push(we(g,h))}}const a=new J(Vt(n),o);return a.scale.setScalar(e),t.add(a),t}function uv(o,e=14){const t=new Ee,n=[],i=Math.floor(e/.9);for(let a=0;a<i;a++){const l=new Le(3.4,.18,.76);l.translate(0,.95,-a*.9),n.push(we(l,a%2===0?H.hullTrim:H.hullCedar))}for(let a=0;a<e;a+=3.6)for(const l of[-1.5,1.5]){const c=new Fe(.2,.24,3.4,7);c.translate(l,-.1,-a),n.push(we(c,H.hullKeel))}const s=new Fe(.11,.13,2.8,6);s.translate(1.45,2.3,-(e-1)),n.push(we(s,H.hullKeel)),t.add(new J(Vt(n),o));const r=new J(new St(.32,0),new Oe({color:H.surgeGold}));return r.position.set(1.45,3.7,-(e-1)),t.add(r),t}function dv(o,e){const t=new Ee,n=new Ee;t.add(n);const i=(me,q=.72)=>new xt({color:me,roughness:q,metalness:.04}),s=new xt({color:"#F2C6A0",roughness:.65,metalness:0}),r=new xt({color:"#5A3822",roughness:.78,metalness:.05}),a=new xt({color:"#DCE8F5",roughness:.24,metalness:.82}),l=new xt({color:"#F5C443",roughness:.28,metalness:.78}),c=new xt({color:"#4DF4FF",emissive:"#22D8F0",emissiveIntensity:.6,roughness:.2,metalness:.3}),h=(me,q)=>{const Q=new J(me,q);return Q.castShadow=!0,Q.receiveShadow=!0,Q},u=me=>{const q=new Ee;q.position.set(me,.84,0);const Q=h(new wi(.105,.3,6,10),i("#F2EBDC",.8));Q.position.y=-.22;const Me=h(new Fe(.115,.095,.4,10),r);Me.position.y=-.6;const _e=h(new Fe(.128,.12,.09,10),i("#7A4F2E",.75));_e.position.y=-.42;const Xe=h(new Le(.17,.11,.28),r);return Xe.position.set(0,-.78,.055),q.add(Q,Me,_e,Xe),q},d=u(-.155),f=u(.155);n.add(d,f);const g=new Ee;g.position.set(0,.84,0),n.add(g);const v=i("#1F8E52",.68),p=i("#176B3E",.72),m=i("#8EE26E",.72),x=h(new Fe(.24,.19,.56,10),v);x.scale.set(1.08,1,.74),x.position.y=.34;const M=h(new Fe(.2,.32,.34,10),v);M.scale.set(1.05,1,.82),M.position.y=-.02;const _=h(new Fe(.215,.215,.095,10),r);_.scale.set(1.06,1,.8),_.position.y=.11;const R=h(new Le(.11,.09,.05),l);R.position.set(0,.11,.17);const A=h(new Le(.08,.58,.34),r);A.rotation.z=.42,A.position.set(.02,.36,0);const E=h(new $n(.16,.048,8,14),i("#FFF5DC",.75));E.rotation.x=Math.PI/2,E.position.y=.61,g.add(x,M,_,R,A,E);const C=new Ee;C.position.set(0,.6,-.14);const y=new xt({color:"#19794A",roughness:.74,metalness:.02,side:yt}),w=h(new Le(.46,.58,.035),y);w.position.set(0,-.28,-.05),w.rotation.x=.18;const I=h(new Le(.47,.07,.042),l);I.position.set(0,-.56,-.1),I.rotation.x=.18,C.add(w,I),g.add(C);const k=new Ee;k.position.set(0,.66,0),g.add(k);const O=h(new Fe(.075,.085,.12,8),s);O.position.y=.04;const z=h(new pn(.185,16,14),s);z.scale.set(.95,1.06,.96),z.position.y=.22;const K=new Oe({color:"#14243E"}),W=new J(new pn(.024,8,8),K);W.scale.set(.8,1.25,.5),W.position.set(-.068,.22,.162);const te=W.clone();te.position.x=.068;const Y=i("#E8B838",.62),he=h(new Rt(.075,.2,6),Y);he.rotation.set(.35,0,.42),he.position.set(-.11,.27,.12);const ge=h(new Rt(.075,.2,6),Y);ge.rotation.set(.35,0,-.42),ge.position.set(.11,.27,.12);const Ae=h(new pn(.195,12,10),Y);Ae.scale.set(1,.92,.95),Ae.position.set(0,.24,-.04);const Ge=h(new Rt(.215,.36,10),v);Ge.rotation.x=-.35,Ge.position.set(0,.38,-.05);const nt=h(new $n(.185,.032,8,14),p);nt.rotation.x=Math.PI/2-.16,nt.position.set(0,.29,0);const Z=new Ee;Z.position.set(0,.42,-.14);const le=h(new Rt(.11,.46,8),v);le.rotation.x=-Math.PI*.62,le.position.set(0,-.05,-.18),Z.add(le),k.add(O,z,W,te,he,ge,Ae,Ge,nt,Z);const Te=new Ee;Te.position.set(.285,.56,0),g.add(Te);const ue=h(new wi(.072,.24,6,8),m);ue.position.y=-.16;const Ue=h(new Fe(.078,.068,.22,8),r);Ue.position.y=-.4;const He=h(new pn(.068,8,8),s);He.position.y=-.53,Te.add(ue,Ue,He);const oe=new Ee;oe.position.set(0,-.54,.04),oe.rotation.x=Math.PI*.42;const xe=h(new Fe(.026,.03,.26,8),r);xe.position.y=-.04;const Je=h(new St(.055,0),l);Je.position.y=-.19;const _t=h(new Le(.32,.065,.075),l);_t.position.y=.1;const L=h(new Le(.115,1.05,.032),a);L.position.y=.64;const Dt=h(new Rt(.075,.26,4),a);Dt.rotation.y=Math.PI/4,Dt.scale.set(1.05,1,.3),Dt.position.y=1.29;const Qe=new J(new Le(.034,.84,.038),c);Qe.position.y=.58,oe.add(xe,Je,_t,L,Dt,Qe),Te.add(oe);const ie=new Ee;ie.position.set(-.285,.56,0),g.add(ie);const ae=h(new wi(.072,.24,6,8),m);ae.position.y=-.16;const ut=h(new Fe(.078,.068,.22,8),r);ut.position.y=-.4;const Ie=h(new pn(.068,8,8),s);Ie.position.y=-.53,ie.add(ae,ut,Ie);const D=new Ee;D.position.set(-.08,-.42,.12),D.rotation.set(.1,-.35,0);const T=h(new Fe(.34,.2,.055,6),a);T.rotation.x=Math.PI/2,T.scale.set(.88,1,1.28);const G=h(new Fe(.29,.16,.065,6),i("#1C56A8",.45));G.rotation.x=Math.PI/2,G.scale.set(.86,1,1.25);const ee=h(new St(.11,0),l);ee.scale.set(1,1.25,.35),ee.position.set(0,.04,.036);const se=h(new Le(.34,.055,.03),l);se.position.set(0,.08,.035),D.add(T,G,ee,se),ie.add(D);const F=new J(new Cn(.55,.88,24),new Oe({color:H.runeCyan,side:yt,transparent:!0,opacity:.9}));F.position.set(0,1.12,.68),F.visible=!1,n.add(F);const $=new Ee;$.position.set(0,2.38,-.05);const ne=[],be=new Fe(.045,.045,3.2,6);be.rotateZ(Math.PI*.5),ne.push(we(be,H.hullTrim));const Ne=new Rt(.95,1.85,4);Ne.scale(.14,1,.85),Ne.rotateZ(Math.PI*.54),Ne.translate(-.9,.18,0),ne.push(we(Ne,H.sailCrimson));const re=new Rt(.95,1.85,4);re.scale(.14,1,.85),re.rotateZ(-Math.PI*.54),re.translate(.9,.18,0),ne.push(we(re,H.sailCrimson));const ve=new Le(.76,.06,1.22);ve.translate(0,.24,0),ne.push(we(ve,H.surgeGold));const De=new J(Vt(ne),o);De.castShadow=!0,$.add(De),$.visible=!1,n.add($);const Ve=new Cn(1.05,2.95,26,1,-Math.PI*.5,Math.PI);Ve.rotateX(-Math.PI/2);const fe=new Oe({color:H.runeCyan,side:yt,transparent:!0,opacity:0,depthWrite:!1}),Be=new J(Ve,fe);Be.position.set(0,1.18,.42),t.add(Be);const We=new Float32Array(6),lt=new Ct;lt.setAttribute("position",new wt(We,3));const N=new Nr(lt,new Ba({color:H.surgeGold}));return N.frustumCulled=!1,N.visible=!1,{root:t,bodyPivot:n,actor:null,torsoPivot:g,headPivot:k,leftLegPivot:d,rightLegPivot:f,leftArmPivot:ie,rightArmPivot:Te,capePivot:C,capTailPivot:Z,swordGlowMat:c,shieldGlow:F,gliderGroup:$,slashArcMesh:Be,slashArcMat:fe,grappleLine:N,grappleLinePositions:We}}const pt={baseTopSpeed:19,surgeTopSpeed:29,sailAccelForce:28,reverseOarForce:14,longitudinalDrag:.72,lateralKeelGrip:9.2,rudderTurnRateDeg:95,minPivotTurnRateDeg:58,turnResponsiveness:9.5,carvingBankAngleDeg:13,surgeChargeRate:.3,surgePassiveDecay:.02,surgeMinActivation:.35,surgeDurationSec:2.5,surgeActivationImpulse:10.5,waveHopImpulse:10.2,waveCrestBonusImpulse:3.4,hopCoyoteWindow:.15,hopCooldown:1,gravity:19.6,airborneGravityMul:1.25,buoyancySpring:26,buoyancyDamping:5.4,waterDraftOffset:.22,maxRollDeg:26,maxPitchDeg:22};class fv{constructor(e,t,n,i,s,r={}){P(this,"position",new S(0,1.1,0));P(this,"velocity",new S(0,0,5.5));P(this,"yawRad",0);P(this,"pitchRad",0);P(this,"rollRad",0);P(this,"yawVelDeg",0);P(this,"smoothedRudderDeg",0);P(this,"smoothedSailYawDeg",0);P(this,"smoothedBillow",.72);P(this,"smoothedBankDeg",0);P(this,"isAnchored",!1);P(this,"speedMultiplier",1);P(this,"surgeCharge",.25);P(this,"surgeTimer",0);P(this,"wasInCrosswind",!1);P(this,"hopCooldownTimer",0);P(this,"coyoteWaterTimer",.15);P(this,"wasInWater",!0);P(this,"lastCrestFactor",0);P(this,"airbornePeakHeight",0);P(this,"horizontalSpeed",5.5);P(this,"lastWindEval",{efficiency:.96,pointOfSail:"CrosswindSweetSpot",isCrosswindSweetSpot:!0,angleToWindDeg:78,signedAngleToWindDeg:78});P(this,"tmpForward",new S(0,0,1));P(this,"tmpRight",new S(1,0,0));this.rig=e,this.ocean=t,this.wind=n,this.wake=i,this.audio=s,this.events=r,this.syncRigTransform()}get forward(){return this.tmpForward.set(Math.sin(this.yawRad),0,Math.cos(this.yawRad)),this.tmpForward}get speedNormalized(){return Math.max(0,Math.min(1,this.horizontalSpeed/pt.surgeTopSpeed))}get isSurging(){return this.surgeTimer>0}get canActivateSurge(){return!this.isSurging&&this.surgeCharge>=pt.surgeMinActivation}get isInWater(){return this.coyoteWaterTimer>0}get canWaveHop(){return this.hopCooldownTimer<=0&&this.coyoteWaterTimer>0}setAnchored(e){this.isAnchored=e,this.rig.heroPivot.visible=!e,e&&(this.velocity.x*=.1,this.velocity.z*=.1,this.surgeTimer=0)}warpTo(e,t){this.position.set(e.x,this.ocean.sample(e.x,e.z).height+.5,e.z),this.velocity.set(0,0,0),this.yawRad=t,this.pitchRad=0,this.rollRad=0,this.syncRigTransform()}handleDiscreteActions(e){this.isAnchored||(e.hopPressed&&this.canWaveHop&&this.performWaveHop(),e.surgePressed&&this.canActivateSurge&&this.activateSurge())}stepPhysics(e,t){var y,w,I,k;this.hopCooldownTimer>0&&(this.hopCooldownTimer=Math.max(0,this.hopCooldownTimer-t));const n=this.forward;this.tmpRight.set(n.z,0,-n.x),this.tmpRight.set(-n.z,0,n.x);const i=this.ocean.sample(this.position.x+n.x*2.35,this.position.z+n.z*2.35),s=this.ocean.sample(this.position.x-n.x*2.15,this.position.z-n.z*2.15),r=this.ocean.sample(this.position.x-this.tmpRight.x*1.05,this.position.z-this.tmpRight.z*1.05),a=this.ocean.sample(this.position.x+this.tmpRight.x*1.05,this.position.z+this.tmpRight.z*1.05),l=(i.height+s.height+r.height+a.height)*.25;this.lastCrestFactor=Math.max(i.crestFactor,s.crestFactor,r.crestFactor,a.crestFactor);const c=l+pt.waterDraftOffset,h=c-this.position.y,u=h>-.18;if(u){if(!this.wasInWater&&this.airbornePeakHeight>1.15){const z=Math.max(0,Math.min(1,(this.airbornePeakHeight-.7)/3.5));this.audio.playSplash(z),this.wake.emitSplashBurst(this.position,.7+z*.7),(w=(y=this.events).onWaterLanding)==null||w.call(y,z)}this.coyoteWaterTimer=pt.hopCoyoteWindow,this.airbornePeakHeight=0;const O=Math.max(0,h)*pt.buoyancySpring-this.velocity.y*pt.buoyancyDamping;this.velocity.y+=(O-pt.gravity*.35)*t,this.position.y<c-.8&&(this.position.y=c-.8,this.velocity.y=Math.max(0,this.velocity.y))}else this.coyoteWaterTimer=Math.max(0,this.coyoteWaterTimer-t),this.airbornePeakHeight=Math.max(this.airbornePeakHeight,this.position.y-l),this.velocity.y-=pt.gravity*pt.airborneGravityMul*t;if(this.wasInWater=u,this.lastWindEval=this.wind.evaluateBoatHeading(n),this.isAnchored){this.velocity.x*=1-Math.min(1,t*4.5),this.velocity.z*=1-Math.min(1,t*4.5),this.position.addScaledVector(this.velocity,t),this.horizontalSpeed=Math.hypot(this.velocity.x,this.velocity.z);const O=Math.atan2(s.height-i.height,4.5),z=Math.atan2(r.height-a.height,2.1);this.pitchRad=de.lerp(this.pitchRad,O,Math.min(1,t*5)),this.rollRad=de.lerp(this.rollRad,z,Math.min(1,t*5)),this.syncRigTransform();return}const d=this.speedMultiplier;if(this.surgeTimer>0)this.surgeTimer=Math.max(0,this.surgeTimer-t),this.surgeCharge=Math.max(0,Math.min(1,this.surgeTimer/pt.surgeDurationSec)),this.wasInCrosswind=!1;else{const O=this.lastWindEval.isCrosswindSweetSpot&&this.horizontalSpeed>3.5;O?(this.wasInCrosswind||(this.audio.playCrosswindChime(),(k=(I=this.events).onCrosswindEntered)==null||k.call(I)),this.surgeCharge=Math.min(1,this.surgeCharge+pt.surgeChargeRate*d*t)):this.surgeCharge=Math.max(0,this.surgeCharge-pt.surgePassiveDecay*t),this.wasInCrosswind=O}const f=Math.min(1,this.horizontalSpeed/10);let g=de.lerp(pt.minPivotTurnRateDeg,pt.rudderTurnRateDeg,f);u||(g*=.35);const v=-e.steer*g;this.yawVelDeg=de.lerp(this.yawVelDeg,v,Math.min(1,t*pt.turnResponsiveness)),this.yawRad+=de.degToRad(this.yawVelDeg*t);const p=this.velocity.x*n.x+this.velocity.z*n.z,m=this.velocity.x*this.tmpRight.x+this.velocity.z*this.tmpRight.z;if(u){let O=(this.isSurging?pt.surgeTopSpeed:pt.baseTopSpeed*Math.max(.4,this.lastWindEval.efficiency))*d;O*=de.lerp(.9,1.12,this.wind.intensityNorm);let z=0;if(this.isSurging||e.throttle>.05){let W=pt.sailAccelForce*Math.max(.5,this.lastWindEval.efficiency);this.isSurging&&(W*=1.9);const te=Math.max(0,Math.min(1,1-p/Math.max(1,O)));z+=W*(.32+.68*te)}else e.throttle<-.05?z+=p>1?-p*3.8:e.throttle*pt.reverseOarForce:z-=p*1.35;z-=p*pt.longitudinalDrag;const K=-m*pt.lateralKeelGrip;this.velocity.x+=(n.x*z+this.tmpRight.x*K)*t,this.velocity.z+=(n.z*z+this.tmpRight.z*K)*t}else this.velocity.x*=1-.08*t,this.velocity.z*=1-.08*t;this.position.addScaledVector(this.velocity,t),this.horizontalSpeed=Math.hypot(this.velocity.x,this.velocity.z);const x=Math.atan2(s.height-i.height,4.5),M=Math.atan2(r.height-a.height,2.1),_=-e.steer*pt.carvingBankAngleDeg*Math.min(1,this.horizontalSpeed/12);this.smoothedBankDeg=de.lerp(this.smoothedBankDeg,_,Math.min(1,t*5));const R=de.degToRad(pt.maxPitchDeg),A=de.degToRad(pt.maxRollDeg),E=u?de.clamp(x,-R,R):de.clamp(-this.velocity.y*.045,-R,R),C=de.clamp((u?M:0)+de.degToRad(this.smoothedBankDeg),-A,A);this.pitchRad=de.lerp(this.pitchRad,E,Math.min(1,t*6.5)),this.rollRad=de.lerp(this.rollRad,C,Math.min(1,t*6.5)),this.syncRigTransform()}updateVisuals(e,t,n){var d;const i=this.isAnchored?0:e.steer,s=i*36;this.smoothedRudderDeg=de.lerp(this.smoothedRudderDeg,s,Math.min(1,n*11)),this.rig.rudderPivot.rotation.y=de.degToRad(this.smoothedRudderDeg);const r=de.clamp(this.lastWindEval.signedAngleToWindDeg*.42,-48,48);this.smoothedSailYawDeg=de.lerp(this.smoothedSailYawDeg,r,Math.min(1,n*4.5)),this.rig.mastPivot.rotation.y=de.degToRad(this.smoothedSailYawDeg);const l=Math.atan2(this.wind.direction.x,this.wind.direction.z)-this.yawRad+Math.sin(t*12)*.14;this.rig.pennantPivot.rotation.y=l,this.rig.heroPivot.rotation.z=de.degToRad(-i*10),(d=this.rig.helmActor)==null||d.update(n);const c=this.lastWindEval.pointOfSail==="InIrons"||this.isAnchored,h=c?.08:de.lerp(.34,1.08,this.lastWindEval.efficiency)*(this.isSurging?1.25:1);this.smoothedBillow=de.lerp(this.smoothedBillow,h,Math.min(1,n*5));const u=this.rig.sailMaterial.uniforms;u.uTime.value=t,u.uBillowAmount.value=this.smoothedBillow,u.uFlutterAmount.value=c?.2:this.isSurging?.12:.055,u.uFlutterSpeed.value=c?16:this.isSurging?14:7.5,u.uSurgeGlow.value=this.isSurging?1.25:this.lastWindEval.isCrosswindSweetSpot?de.lerp(.35,.85,this.surgeCharge):this.surgeCharge*.22,this.wake.update(this.position,this.forward,this.speedNormalized,this.isSurging,this.isInWater,this.ocean,n),this.isAnchored||this.audio.updateTelemetry(this.speedNormalized,this.wind.intensityNorm,this.isSurging,!this.isInWater,!1)}performWaveHop(){var t,n;this.hopCooldownTimer=pt.hopCooldown,this.coyoteWaterTimer=0;const e=this.lastCrestFactor*pt.waveCrestBonusImpulse;this.velocity.y<0&&(this.velocity.y=0),this.velocity.y+=pt.waveHopImpulse+e,this.pitchRad=-.32,this.audio.playWaveHop(),this.wake.emitSplashBurst(this.position,.75),(n=(t=this.events).onWaveHop)==null||n.call(t)}activateSurge(){var n,i;const e=Math.max(0,Math.min(1,this.surgeCharge));this.surgeTimer=pt.surgeDurationSec*de.lerp(.55,1,e);const t=this.forward;this.velocity.x+=t.x*pt.surgeActivationImpulse,this.velocity.z+=t.z*pt.surgeActivationImpulse,this.audio.playSurgeActivate(),this.wake.emitSplashBurst(this.position,1.05),(i=(n=this.events).onSurgeActivated)==null||i.call(n)}syncRigTransform(){this.rig.root.position.copy(this.position),this.rig.root.rotation.order="YXZ",this.rig.root.rotation.set(this.pitchRad,this.yawRad,this.rollRad)}}const yn={waves:[{dirDeg:25,wavelength:34,amplitude:.65,steepness:.28,speed:1},{dirDeg:110,wavelength:21,amplitude:.35,steepness:.22,speed:1.15},{dirDeg:200,wavelength:11.5,amplitude:.16,steepness:.18,speed:1.35},{dirDeg:310,wavelength:6.8,amplitude:.08,steepness:.14,speed:1.6}],gridResolution:152,innerCellSize:1.6,horizonExtent:680,fogNear:240,fogFar:650};function pv(o,e){const t=new Ee;t.add(new J(gv(),o));const n=new J(new St(.2,0),new Oe({color:H.surgeGold}));n.position.set(0,1.35,3.62),t.add(n);const i=new Ee;i.position.set(0,.32,-2.28),i.add(new J(vv(),o)),t.add(i);const s=new Ee;s.position.set(0,.45,.35),s.add(new J(_v(),o));const r=mv();s.add(new J(xv(14,16),r)),t.add(s);const a=new Ee;a.position.set(0,5.15,.35),a.add(new J(yv(),o)),t.add(a);const l=new Ee;l.position.set(0,.56,-1.48);const c=null;return l.add(new J(Mv(),o)),t.add(l),{root:t,rudderPivot:i,mastPivot:s,pennantPivot:a,sailMaterial:r,heroPivot:l,helmActor:c}}function mv(){const e=new dh().load("/textures/sail-crest.jpg");return e.colorSpace=At,new Nt({side:yt,uniforms:{uTime:{value:0},uSailMap:{value:e},uBillowAmount:{value:.72},uFlutterAmount:{value:.06},uFlutterSpeed:{value:8},uSurgeGlow:{value:0},uSunDir:{value:Us.clone()},uSunColor:{value:H.sunWarm.clone()},uShadowColor:{value:H.shadowCobalt.clone()},uSurgeGlowColor:{value:H.surgeGold.clone()},uFogColor:{value:H.fogTint.clone()},uFogNear:{value:yn.fogNear},uFogFar:{value:yn.fogFar}},vertexShader:`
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
    `})}function gv(){const o=[],e=[],t=(E,C,y,w)=>{o.push(E.x,E.y,E.z,C.x,C.y,C.z,y.x,y.y,y.z),e.push(w.r,w.g,w.b,w.r,w.g,w.b,w.r,w.g,w.b)},n=(E,C,y,w,I)=>{t(E,C,y,I),t(E,y,w,I)},i=[{z:-2.3,hw:.72,botY:-.25,deckY:.42,topY:.78},{z:-1.2,hw:1.08,botY:-.46,deckY:.34,topY:.68},{z:.2,hw:1.16,botY:-.5,deckY:.32,topY:.66},{z:1.45,hw:.84,botY:-.36,deckY:.38,topY:.8},{z:2.45,hw:.26,botY:-.02,deckY:.56,topY:1.08},{z:3.05,hw:.05,botY:.48,deckY:.88,topY:1.4}],s=H.sailCrimson,r=new j("#8E2121"),a=H.hullTrim;for(let E=0;E<i.length-1;E++){const C=i[E],y=i[E+1],w=new S(0,C.botY,C.z),I=new S(0,y.botY,y.z),k=new S(-C.hw*.86,de.lerp(C.botY,C.topY,.44),C.z),O=new S(-y.hw*.86,de.lerp(y.botY,y.topY,.44),y.z),z=new S(-C.hw,C.topY,C.z),K=new S(-y.hw,y.topY,y.z),W=new S(C.hw*.86,de.lerp(C.botY,C.topY,.44),C.z),te=new S(y.hw*.86,de.lerp(y.botY,y.topY,.44),y.z),Y=new S(C.hw,C.topY,C.z),he=new S(y.hw,y.topY,y.z);n(w,I,O,k,r),n(k,O,K,z,s),n(w,W,te,I,r),n(W,Y,he,te,s);const ge=new S(-C.hw*.8,C.deckY,C.z),Ae=new S(-y.hw*.8,y.deckY,y.z),Ge=new S(C.hw*.8,C.deckY,C.z),nt=new S(y.hw*.8,y.deckY,y.z);n(ge,Ae,nt,Ge,a),n(z,ge,Ae,K,H.sailCream),n(Y,he,nt,Ge,H.sailCream);const Z=new S(-C.hw*.84,C.topY,C.z),le=new S(-y.hw*.84,y.topY,y.z),Te=new S(C.hw*.84,C.topY,C.z),ue=new S(y.hw*.84,y.topY,y.z);n(z,K,le,Z,H.sailCream),n(Te,ue,he,Y,H.sailCream)}const l=i[0],c=new S(0,l.botY,l.z),h=new S(-.72*.86,de.lerp(l.botY,l.topY,.44),l.z),u=new S(l.hw*.86,de.lerp(l.botY,l.topY,.44),l.z),d=new S(-.72,l.topY,l.z),f=new S(l.hw,l.topY,l.z);t(c,h,u,r),n(h,d,f,u,s);const g=new Ct;g.setAttribute("position",new ot(o,3)),g.setAttribute("color",new ot(e,3)),g.computeVertexNormals();const v=[g],p=new Fe(.16,.24,.95,7);p.rotateX(.32),p.translate(0,1.55,3.08),v.push(we(p,s));const m=new an(.3,1);m.scale(.85,.85,1.35),m.translate(0,2.04,3.34),v.push(we(m,s));const x=new Rt(.18,.62,6);x.rotateX(-.7),x.translate(0,2.26,3.08),v.push(we(x,H.surgeGold));const M=new Rt(.24,.48,6);M.rotateX(Math.PI*.8),M.translate(0,1.72,3.36),v.push(we(M,H.surgeGold));for(const E of[-.18,.18]){const C=new pn(.075,6,6);C.translate(E,2.08,3.44),v.push(we(C,H.runeCyan))}const _=new Le(1.5,.1,.46);_.translate(0,.54,-1.65);const R=new Le(1.75,.1,.38);R.translate(0,.5,.25);const A=new Le(.12,.32,3.2);return A.translate(0,-.58,-.1),v.push(we(_,H.hullTrim),we(R,H.hullTrim),we(A,H.hullKeel)),Vt(v)}function vv(){const o=new Le(.1,1.15,.72);o.translate(0,-.45,-.42);const e=new Fe(.08,.08,.72,7);e.translate(0,.2,-.05);const t=new Fe(.05,.06,.96,7);return t.rotateX(Math.PI*.5),t.translate(0,.56,.48),Vt([we(o,H.hullKeel),we(e,H.hullCedar),we(t,H.hullTrim)])}function _v(){const o=new Fe(.08,.13,4.75,8);o.translate(0,2.38,0);const e=new Fe(.19,.19,.15,8);e.translate(0,4.45,0);const t=new Fe(.06,.07,3.2,7);t.rotateZ(Math.PI*.5),t.translate(0,4.1,.14);const n=new Fe(.055,.065,2.9,7);return n.rotateZ(Math.PI*.5),n.translate(0,1.25,.14),Vt([we(o,H.hullTrim),we(e,H.surgeGold),we(t,H.hullCedar),we(n,H.hullCedar)])}function xv(o,e){const t=(o+1)*(e+1),n=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*2),r=new Float32Array(t*3);for(let c=0;c<=e;c++){const h=c/e,u=de.lerp(2.68,2.98,h),d=de.lerp(1.28,4.06,h);for(let f=0;f<=o;f++){const g=f/o,v=(g-.5)*u,p=c*(o+1)+f;n[p*3]=v,n[p*3+1]=d,n[p*3+2]=.16,i[p*3]=0,i[p*3+1]=0,i[p*3+2]=1,s[p*2]=g,s[p*2+1]=h;const m=g-.5,x=h-.52,M=Math.hypot(m,x),_=g<.08||g>.92||h<.08||h>.92,R=M<.19,A=M>=.22&&M<.3&&Math.sin(Math.atan2(x,m)*6)>.2,E=R?H.sailCrimson:A?H.surgeGold:_?H.sailCrimson:H.sailCream;r[p*3]=E.r,r[p*3+1]=E.g,r[p*3+2]=E.b}}const a=[];for(let c=0;c<e;c++)for(let h=0;h<o;h++){const u=c*(o+1)+h,d=u+1,f=u+(o+1),g=f+1;a.push(u,d,f,d,g,f)}const l=new Ct;return l.setAttribute("position",new wt(n,3)),l.setAttribute("normal",new wt(i,3)),l.setAttribute("uv",new wt(s,2)),l.setAttribute("color",new wt(r,3)),l.setIndex(a),l}function yv(){const o=new Rt(.16,1.55,4);return o.scale(.15,1,1),o.rotateX(Math.PI*.5),o.translate(0,0,.78),we(o,H.sailCrimson)}function Mv(){const o=new Rt(.32,.65,8);o.translate(0,.36,0);const e=new an(.26,1);e.translate(0,.84,.02);const t=new Rt(.3,.44,8);t.rotateX(-.35),t.translate(0,1.08,-.06);const n=new Rt(.16,.48,7);return n.rotateX(-1.1),n.translate(0,1.12,-.32),Vt([we(o,H.heroTunic),we(e,H.heroSkin),we(t,H.heroTunic),we(n,H.heroTunic)])}class Sv{constructor(e=72){P(this,"group",new Ee);P(this,"puffs",[]);P(this,"spawnTimer",0);const t=new Ha(1,10);t.rotateX(-Math.PI/2);for(let n=0;n<e;n++){const i=new Oe({color:H.oceanFoam,transparent:!0,opacity:0,depthWrite:!1}),s=new J(t,i);s.visible=!1,this.group.add(s),this.puffs.push({mesh:s,age:99,lifetime:1,baseScale:1,vx:0,vz:0,isSplashRing:!1})}}emitSplashBurst(e,t=1){for(let i=0;i<8;i++){const s=i/8*Math.PI*2+Math.random()*.3,r=(3.5+Math.random()*3)*t;this.spawnPuff(e.x+Math.cos(s)*1.1,e.z+Math.sin(s)*1.1,Math.cos(s)*r,Math.sin(s)*r,.95+t*.7,.75+Math.random()*.3,!0)}}update(e,t,n,i,s,r,a){if(s&&n>.08){const l=i?.042:de.lerp(.095,.052,n);if(this.spawnTimer+=a,this.spawnTimer>=l){this.spawnTimer=0;const c=-t.z,h=t.x,u=e.x-t.x*2.25,d=e.z-t.z*2.25,f=1.9+n*2.6,g=(.42+n*.36)*(i?1.18:1);this.spawnPuff(u-c*.92,d-h*.92,-c*f,-h*f,g,.85,!1),this.spawnPuff(u+c*.92,d+h*.92,c*f,h*f,g,.85,!1)}}for(let l=0;l<this.puffs.length;l++){const c=this.puffs[l];if(!c.mesh.visible)continue;if(c.age+=a,c.age>=c.lifetime){c.mesh.visible=!1;continue}const h=c.age/c.lifetime;c.mesh.position.x+=c.vx*a*(1-h*.6),c.mesh.position.z+=c.vz*a*(1-h*.6);const u=r.sample(c.mesh.position.x,c.mesh.position.z).height;c.mesh.position.y=u+.09;const d=c.baseScale*(c.isSplashRing?.7+h*1.6:.6+h*1.15);c.mesh.scale.set(d,1,d);const f=c.mesh.material;f.opacity=(1-h)*(1-h)*(c.isSplashRing?.72:.48)}}spawnPuff(e,t,n,i,s,r,a){let l=this.puffs[0];for(let c=0;c<this.puffs.length;c++){if(!this.puffs[c].mesh.visible){l=this.puffs[c];break}this.puffs[c].age>l.age&&(l=this.puffs[c])}l.mesh.visible=!0,l.mesh.position.set(e,.1,t),l.age=0,l.lifetime=r,l.baseScale=s,l.vx=n,l.vz=i,l.isSplashRing=a}}class wv{constructor(e){P(this,"yawOffsetRad",0);P(this,"pitchDeg",16.5);P(this,"timeSinceOrbit",10);P(this,"smoothedDist",9.5);P(this,"smoothedHeight",4.2);P(this,"smoothedFov",58);P(this,"smoothedPivot",new S);P(this,"smoothedCamPos",new S);P(this,"lookTarget",new S);P(this,"shakeTrauma",0);P(this,"initialized",!1);this.camera=e}blendFromCurrentCamera(){this.smoothedCamPos.copy(this.camera.position),this.yawOffsetRad=0,this.pitchDeg=16.5,this.initialized=!0}addShake(e){this.shakeTrauma=Math.min(1,this.shakeTrauma+e)}update(e,t,n,i,s,r){this.initialized||(this.smoothedPivot.copy(e.position),this.smoothedCamPos.copy(this.camera.position),this.initialized=!0),t.orbitActive&&(Math.abs(t.orbitDeltaX)>.001||Math.abs(t.orbitDeltaY)>.001)?(this.timeSinceOrbit=0,this.yawOffsetRad-=de.degToRad(t.orbitDeltaX),this.pitchDeg=de.clamp(this.pitchDeg+t.orbitDeltaY,8,42)):(this.timeSinceOrbit+=r,this.timeSinceOrbit>=1.6&&(this.yawOffsetRad=de.lerp(this.yawOffsetRad,0,Math.min(1,r*2.4)),this.pitchDeg=de.lerp(this.pitchDeg,16.5,Math.min(1,r*1.8))));const a=e.speedNormalized,l=e.isSurging,c=de.lerp(9.5,15.8,a)+(l?2.1:0),h=de.lerp(4.2,5.7,a),u=de.lerp(58,73,a)+(l?4.8:0);this.smoothedDist=de.lerp(this.smoothedDist,c,Math.min(1,r*3.8)),this.smoothedHeight=de.lerp(this.smoothedHeight,h,Math.min(1,r*4)),this.smoothedFov=de.lerp(this.smoothedFov,u,Math.min(1,r*4.5)),Math.abs(this.camera.fov-this.smoothedFov)>.02&&(this.camera.fov=this.smoothedFov,this.camera.updateProjectionMatrix()),this.smoothedPivot.x=de.lerp(this.smoothedPivot.x,e.position.x,Math.min(1,r*9)),this.smoothedPivot.z=de.lerp(this.smoothedPivot.z,e.position.z,Math.min(1,r*9)),this.smoothedPivot.y=de.lerp(this.smoothedPivot.y,e.position.y,Math.min(1,r*4.5));const d=e.yawRad+this.yawOffsetRad,f=de.degToRad(this.pitchDeg),g=Math.cos(f)*this.smoothedDist,v=Math.sin(f)*this.smoothedDist;let p=this.smoothedPivot.x-Math.sin(d)*g,m=this.smoothedPivot.z-Math.cos(d)*g,x=this.smoothedPivot.y+v+this.smoothedHeight*.28;const M=n.sample(p,m).height,_=i.sampleGround(p,m),R=_.onLand?Math.max(M+1.85,_.height+2.8):M+1.85;x=Math.max(x,R),this.smoothedCamPos.lerp(new S(p,x,m),Math.min(1,r*10.5));let A=this.smoothedCamPos.x,E=Math.max(this.smoothedCamPos.y,R),C=this.smoothedCamPos.z;if(this.shakeTrauma>.001){const I=this.shakeTrauma*this.shakeTrauma*.42;A+=Math.sin(s*41.3)*I,E+=Math.cos(s*37.7)*I,this.shakeTrauma=Math.max(0,this.shakeTrauma-r*2.2)}this.camera.position.set(A,E,C);const y=e.forward,w=3.2*(.6+a*.75);this.lookTarget.set(this.smoothedPivot.x+y.x*w,this.smoothedPivot.y+1.75,this.smoothedPivot.z+y.z*w),this.camera.lookAt(this.lookTarget)}}class Tv{constructor(e=20){P(this,"group",new Ee);P(this,"streaks",[]);P(this,"side",new S);const t=bv();for(let n=0;n<e;n++){const i=new Oe({color:H.oceanFoam,transparent:!0,opacity:0,side:yt,depthWrite:!1}),s=new J(t,i);this.group.add(s);const r={mesh:s,pos:new S,age:Math.random()*2.2,lifetime:1.5+Math.random()*1.1,speedMul:.85+Math.random()*.5,curlPhase:n*1.13};this.streaks.push(r),this.respawn(r,new S,new S(1,0,0),!0)}}update(e,t,n,i){const s=e.direction;this.side.set(-s.z,0,s.x);const r=e.speed*(i?2.4:1.65),a=Math.atan2(s.x,s.z);for(let l=0;l<this.streaks.length;l++){const c=this.streaks[l];c.age+=n,c.age>=c.lifetime&&this.respawn(c,t,s,!1);const h=c.age/c.lifetime,u=Math.sin(c.age*4.2+c.curlPhase)*1.6,d=Math.cos(c.age*3+c.curlPhase)*.45;c.pos.x+=(s.x*r*c.speedMul+this.side.x*u)*n,c.pos.y+=d*n,c.pos.z+=(s.z*r*c.speedMul+this.side.z*u)*n,c.mesh.position.copy(c.pos),c.mesh.rotation.set(0,a,Math.sin(c.age*3+c.curlPhase)*.25);const f=Math.sin(h*Math.PI),g=c.mesh.material;g.opacity=f*(i?.78:.62),g.color.copy(i?H.surgeGold:H.oceanFoam),c.mesh.scale.set(1.25,1,i?1.65:1.15)}}respawn(e,t,n,i){const s=-n.z,r=n.x,a=-34+Math.random()*44,l=(Math.random()-.5)*64,c=1.6+Math.random()*9.5;e.pos.set(t.x+n.x*a+s*l,c,t.z+n.z*a+r*l),e.age=i?Math.random()*e.lifetime:0,e.lifetime=1.4+Math.random()*1.2}}function bv(){const t=[],n=[];for(let s=0;s<=12;s++){const r=s/12,a=(r-.5)*6.2,l=Math.sin(r*Math.PI)*.19,c=Math.sin(r*Math.PI*2)*.24;t.push(-l,c,a,l,c,a)}for(let s=0;s<12;s++){const r=s*2,a=r+1,l=r+2,c=r+3;n.push(r,l,a,a,l,c)}const i=new Ct;return i.setAttribute("position",new ot(t,3)),i.setIndex(n),i}class Ev{constructor(){P(this,"baseAzimuthDeg",78);P(this,"currentAzimuthDeg",78);P(this,"direction",new S(1,0,0));P(this,"speed",12);P(this,"intensityNorm",.7);this.update(0,0,0)}update(e,t,n){Math.abs(n)>.01&&(this.baseAzimuthDeg=(this.baseAzimuthDeg+n*75*t+360)%360);const i=Math.sin(e*.055)*14;this.currentAzimuthDeg=(this.baseAzimuthDeg+i+360)%360;const s=this.currentAzimuthDeg*Math.PI/180;this.direction.set(Math.sin(s),0,Math.cos(s)).normalize();const r=Math.sin(e*.28)*.6+Math.cos(e*.48)*.4;this.speed=Math.max(5,12+r*2.4),this.intensityNorm=Math.max(0,Math.min(1,(this.speed-4)/14))}evaluateBoatHeading(e){const t=e.x,n=e.z,i=Math.hypot(t,n)||1,s=t/i,r=n/i,a=this.direction.x,l=this.direction.z,c=Math.max(-1,Math.min(1,s*a+r*l)),h=r*a-s*l,u=Math.atan2(h,c)*180/Math.PI,d=Math.abs(u);if(d>=50&&d<=115){const g=Math.abs(d-82.5)/32.5;return{efficiency:1-.06*g*g,pointOfSail:"CrosswindSweetSpot",isCrosswindSweetSpot:!0,angleToWindDeg:d,signedAngleToWindDeg:u}}return d<50?{efficiency:.84+.1*(d/50),pointOfSail:"Downwind",isCrosswindSweetSpot:!1,angleToWindDeg:d,signedAngleToWindDeg:u}:d<=150?{efficiency:.92-.52*((d-115)/35),pointOfSail:"CloseHauled",isCrosswindSweetSpot:!1,angleToWindDeg:d,signedAngleToWindDeg:u}:{efficiency:.4-.16*((d-150)/30),pointOfSail:"InIrons",isCrosswindSweetSpot:!1,angleToWindDeg:d,signedAngleToWindDeg:u}}}class Av{constructor(e,t,n,i,s,r){P(this,"hudRoot");P(this,"compassCanvas");P(this,"compassCtx");P(this,"windCaption");P(this,"heartsEl");P(this,"questTextEl");P(this,"keyBadgeEl");P(this,"rupeeCountEl");P(this,"slimMeterEl");P(this,"meterTitleEl");P(this,"meterValueEl");P(this,"meterFillEl");P(this,"actionOrbEl");P(this,"actionKeyEl");P(this,"actionLabelEl");P(this,"toastEl");P(this,"bossBarEl");P(this,"bossNameEl");P(this,"bossFillEl");P(this,"mapModal");P(this,"chartCanvas");P(this,"warpList");P(this,"shopModal");P(this,"shopList");P(this,"controlsModal");P(this,"titleOverlay");P(this,"dialogueBox");P(this,"dialogueSpeaker");P(this,"dialogueRole");P(this,"dialogueText");P(this,"letterboxTop");P(this,"letterboxBottom");P(this,"popupLayer");P(this,"popups",[]);P(this,"tmpProj",new S);P(this,"dialogueQueue",[]);P(this,"toastTimer",0);P(this,"isMapOpen",!1);P(this,"isShopOpen",!1);P(this,"isControlsOpen",!1);P(this,"isTitleVisible",!0);var M,_,R,A,E,C;this.onStartVoyage=i,this.onWarpIsland=s,this.onPurchase=r;const a=document.createElement("div");a.className="hud-root hidden",a.innerHTML=`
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
    `;const v=document.createElement("div");v.className="letterbox-bar top",v.id="z-letterbox-top";const p=document.createElement("div");p.className="letterbox-bar bottom",p.id="z-letterbox-bottom";const m=document.createElement("div");m.className="world-popup-layer",m.id="world-popup-layer",e.append(v,p,m,a,l,c,h,u,d,g,f),this.hudRoot=a,this.compassCanvas=a.querySelector("#wind-compass"),this.compassCtx=this.compassCanvas.getContext("2d"),this.windCaption=a.querySelector("#wind-caption"),this.heartsEl=a.querySelector("#hearts-row"),this.questTextEl=a.querySelector("#quest-text"),this.keyBadgeEl=a.querySelector("#dungeon-key-badge"),this.rupeeCountEl=a.querySelector("#rupee-count"),this.slimMeterEl=a.querySelector("#slim-meter"),this.meterTitleEl=a.querySelector("#meter-title"),this.meterValueEl=a.querySelector("#meter-value"),this.meterFillEl=a.querySelector("#meter-fill"),this.actionOrbEl=a.querySelector("#action-orb"),this.actionKeyEl=a.querySelector("#action-key"),this.actionLabelEl=a.querySelector("#action-label"),this.toastEl=l,this.bossBarEl=c,this.bossNameEl=c.querySelector("#boss-name"),this.bossFillEl=c.querySelector("#boss-fill"),this.mapModal=h,this.chartCanvas=h.querySelector("#sea-chart-canvas"),this.warpList=h.querySelector("#warp-list"),this.shopModal=u,this.shopList=u.querySelector("#shop-list"),this.controlsModal=d,this.titleOverlay=f,this.dialogueBox=g,this.dialogueSpeaker=g.querySelector("#dlg-speaker"),this.dialogueRole=g.querySelector("#dlg-role"),this.dialogueText=g.querySelector("#dlg-text"),this.letterboxTop=v,this.letterboxBottom=p,this.popupLayer=m,g.addEventListener("click",()=>{t.playCrosswindChime(),this.advanceDialogue()});const x=a.querySelector("#audio-toggle");x.addEventListener("click",()=>{t.unlock(),t.setMuted(!t.isMuted),x.textContent=t.isMuted?"🔇":"🔊"}),(M=a.querySelector("#help-toggle"))==null||M.addEventListener("click",()=>this.toggleControls()),(_=d.querySelector("#controls-close"))==null||_.addEventListener("click",()=>this.closeControls()),(R=h.querySelector("#map-close"))==null||R.addEventListener("click",()=>this.closeMap()),(A=u.querySelector("#shop-close"))==null||A.addEventListener("click",()=>this.closeShop()),window.addEventListener("keydown",y=>{y.code==="KeyH"&&!this.isTitleVisible&&!this.isDialogueOpen&&this.toggleControls()}),(E=f.querySelector("#btn-continue"))==null||E.addEventListener("click",()=>{t.unlock(),this.hideTitle(),this.onStartVoyage(!0)}),(C=f.querySelector("#btn-start"))==null||C.addEventListener("click",()=>{t.unlock(),this.hideTitle(),this.onStartVoyage(!1)})}get isDialogueOpen(){return this.dialogueQueue.length>0}get isAnyModalOpen(){return this.isMapOpen||this.isShopOpen||this.isControlsOpen}startDialogue(e){e.length!==0&&(this.dialogueQueue=[...e],this.hudRoot.classList.add("hidden"),this.renderCurrentDialogue())}advanceDialogue(){this.dialogueQueue.length!==0&&(this.dialogueQueue.shift(),this.dialogueQueue.length===0?(this.dialogueBox.classList.remove("visible"),this.isTitleVisible||this.hudRoot.classList.remove("hidden")):this.renderCurrentDialogue())}renderCurrentDialogue(){const e=this.dialogueQueue[0];this.dialogueSpeaker.textContent=e.speaker,this.dialogueRole.textContent=e.role,this.dialogueText.textContent=e.text,this.dialogueBox.classList.add("visible")}hideTitle(){this.isTitleVisible=!1,this.titleOverlay.classList.add("hidden"),this.hudRoot.classList.remove("hidden")}toggleControls(){this.isControlsOpen?this.closeControls():(this.closeMap(),this.closeShop(),this.isControlsOpen=!0,this.controlsModal.classList.add("open"))}closeControls(){this.isControlsOpen=!1,this.controlsModal.classList.remove("open")}toggleMap(e){this.isMapOpen?this.closeMap():this.openMap(e)}openMap(e){this.closeShop(),this.closeControls(),this.isMapOpen=!0,this.mapModal.classList.add("open"),this.drawSeaChart(e),this.warpList.innerHTML="";for(const t of e.islands){const n=document.createElement("div");n.className="warp-item",n.innerHTML=`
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
      `;const r=document.createElement("button");r.className="warp-btn",r.textContent=i.owned?"OWNED":`${i.cost} G`,r.disabled=i.owned||t.gold<i.cost,r.addEventListener("click",()=>{this.onPurchase(i.id),this.renderShopItems(e)}),s.appendChild(r),this.shopList.appendChild(s)}}closeShop(){this.isShopOpen=!1,this.shopModal.classList.remove("open")}showToast(e,t=1.5){this.toastEl.textContent=e,this.toastEl.classList.add("visible"),this.toastTimer=t}spawnWorldPopup(e,t,n="dmg"){const i=document.createElement("div");i.className=`world-popup ${n}`,i.textContent=t,this.popupLayer.appendChild(i),this.popups.push({el:i,worldPos:e.clone(),age:0,maxAge:n==="parry"||n==="crit"?1:.8})}updateWorldPopups(e,t){const n=window.innerWidth,i=window.innerHeight;for(let s=this.popups.length-1;s>=0;s--){const r=this.popups[s];if(r.age+=t,r.age>=r.maxAge){r.el.remove(),this.popups.splice(s,1);continue}if(r.worldPos.y+=t*1.65,this.tmpProj.copy(r.worldPos).project(e),this.tmpProj.z>1){r.el.style.opacity="0";continue}const a=(this.tmpProj.x*.5+.5)*n,l=(-this.tmpProj.y*.5+.5)*i,c=r.age/r.maxAge,h=c<.16?.75+c/.16*.4:1.15-(c-.16)*.25;r.el.style.left=`${a.toFixed(1)}px`,r.el.style.top=`${l.toFixed(1)}px`,r.el.style.opacity=`${Math.max(0,1-Math.pow(c,1.8)).toFixed(2)}`,r.el.style.transform=`translate(-50%, -50%) scale(${h.toFixed(2)})`}}update(e,t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.toastEl.classList.remove("visible"));const n=e.mode==="OnFoot"&&e.isLockedOn&&!this.isDialogueOpen&&!this.isTitleVisible;this.letterboxTop.classList.toggle("active",n),this.letterboxBottom.classList.toggle("active",n),this.heartsEl.textContent="♥".repeat(e.hearts)+"♡".repeat(Math.max(0,e.maxHearts-e.hearts)),this.questTextEl.textContent=e.activeQuestText,this.rupeeCountEl.textContent=`${e.gold}`,this.keyBadgeEl.classList.toggle("visible",e.smallKeys>0);const i=this.keyBadgeEl.querySelector("#key-count");if(i&&(i.textContent=`${e.smallKeys}`),this.bossBarEl.classList.toggle("visible",e.showBossBar),this.bossNameEl.textContent=e.bossName,this.bossFillEl.style.width=`${Math.max(0,Math.min(100,e.bossHpRatio*100)).toFixed(1)}%`,e.actionLabel?(this.actionKeyEl.textContent=e.actionKey,this.actionLabelEl.textContent=e.actionLabel,this.actionOrbEl.classList.toggle("gold",!!e.actionGold),this.actionOrbEl.classList.add("visible")):this.actionOrbEl.classList.remove("visible"),e.mode==="Sailing")this.slimMeterEl.classList.add("active"),this.meterTitleEl.textContent=e.isSurging?"SURGING!":e.canActivateSurge?"SHIFT · SURGE":"SURGE",this.meterValueEl.textContent=`${(e.metersPerSec*1.94384).toFixed(0)} KN`,this.meterFillEl.style.width=`${Math.max(0,Math.min(100,e.surgeCharge*100)).toFixed(1)}%`,this.meterFillEl.classList.toggle("ready",e.isSurging||e.canActivateSurge);else{const s=e.isGliding||e.stamina<.98||e.isCounterReady;this.slimMeterEl.classList.toggle("active",s),this.meterTitleEl.textContent=e.isCounterReady?"COUNTER!":"STAMINA",this.meterValueEl.textContent=e.isGliding?"GLIDE":"",this.meterFillEl.style.width=`${(e.stamina*100).toFixed(1)}%`,this.meterFillEl.classList.toggle("ready",e.isCounterReady)}this.windCaption.classList.toggle("sweet",e.mode==="Sailing"&&e.isSweetSpot),this.windCaption.textContent=e.mode==="Sailing"?e.isSweetSpot?"CROSSWIND ★":e.pointOfSail==="InIrons"?"HEADWIND":"SAIL WIND":e.dayLabel,this.drawCompassAndRadar(e)}drawSeaChart(e){const t=this.chartCanvas.getContext("2d");if(!t)return;const n=this.chartCanvas.width,i=this.chartCanvas.height;t.fillStyle="#0D274D",t.fillRect(0,0,n,i),t.strokeStyle="rgba(181, 235, 253, 0.14)",t.lineWidth=1.5;for(let c=1;c<6;c++)t.beginPath(),t.moveTo(n/6*c,0),t.lineTo(n/6*c,i),t.stroke();for(let c=1;c<4;c++)t.beginPath(),t.moveTo(0,i/4*c),t.lineTo(n,i/4*c),t.stroke();const s=c=>n*.5+c/460*(n*.44),r=c=>i*.62-(c-110)/480*(i*.48);for(const c of e.watchtowers)t.fillStyle="#E53D3D",t.fillRect(s(c.x)-5,r(c.z)-5,10,10);e.serpentAlive&&(t.beginPath(),t.arc(s(e.serpentX),r(e.serpentZ),13,0,Math.PI*2),t.strokeStyle="#FF8B2E",t.lineWidth=3,t.stroke(),t.fillStyle="#FF8B2E",t.font="bold 14px sans-serif",t.fillText("LEVIATHAN",s(e.serpentX)+16,r(e.serpentZ)+5));for(const c of e.islands){const h=s(c.center.x),u=r(c.center.z);t.beginPath(),t.arc(h,u,16,0,Math.PI*2),t.fillStyle=c.style==="basalt"?"#C95A3A":c.warpUnlocked?"#2ED3C6":"#47BD61",t.fill(),t.strokeStyle=c.warpUnlocked?"#FFD147":"#FFF5E1",t.lineWidth=2.5,t.stroke(),t.fillStyle="#FFF5E1",t.font="bold 15px sans-serif",t.fillText(c.name,h+20,u+5)}const a=s(e.playerX),l=r(e.playerZ);t.beginPath(),t.arc(a,l,8,0,Math.PI*2),t.fillStyle="#FFD147",t.fill(),t.strokeStyle="#102442",t.lineWidth=3,t.stroke()}drawCompassAndRadar(e){const t=this.compassCtx,n=this.compassCanvas.width,i=this.compassCanvas.height,s=n*.5,r=i*.5,a=n*.43,l=Math.PI/180;t.clearRect(0,0,n,i),t.beginPath(),t.arc(s,r,a,0,Math.PI*2),t.fillStyle="rgba(12, 30, 58, 0.56)",t.fill();const c=(e.windRelDeg-90)*l;t.strokeStyle=e.isSurging?"#FFD147":e.isSweetSpot?"rgba(255, 212, 77, 0.92)":"rgba(46, 230, 214, 0.42)",t.lineWidth=8,t.lineCap="butt",t.beginPath(),t.arc(s,r,a-6,c+50*l,c+115*l),t.stroke(),t.beginPath(),t.arc(s,r,a-6,c-115*l,c-50*l),t.stroke();const h=540,u=Math.cos(e.camYawRad),d=Math.sin(e.camYawRad);for(const W of e.radarBlips){const te=W.dx*d+W.dz*u;let he=(-W.dx*u+W.dz*d)/h,ge=-te/h;const Ae=Math.hypot(he,ge);Ae>.84&&(he=he/Ae*.84,ge=ge/Ae*.84),t.beginPath(),t.arc(s+he*a,r+ge*a,W.size*.82,0,Math.PI*2),t.fillStyle=W.color,t.fill()}t.beginPath(),t.arc(s,r,a,0,Math.PI*2),t.strokeStyle=e.isSweetSpot?"#FFD44D":"rgba(255, 248, 231, 0.78)",t.lineWidth=3.5,t.stroke();const f=e.windRelDeg*l,g=Math.sin(f),v=-Math.cos(f),p=Math.cos(f),m=Math.sin(f),x=s+g*(a*.68),M=r+v*(a*.68),_=s-g*(a*.34),R=r-v*(a*.34),A=x-g*18,E=M-v*18,C=e.isSurging?"#FFD147":"#FF4757";t.strokeStyle=C,t.lineWidth=5,t.lineCap="round",t.beginPath(),t.moveTo(_,R),t.lineTo(A,E),t.stroke(),t.fillStyle=C,t.beginPath(),t.moveTo(x,M),t.lineTo(A+p*10,E+m*10),t.lineTo(A-p*10,E-m*10),t.closePath(),t.fill();const y=e.boatRelDeg*l,w=Math.sin(y),I=-Math.cos(y),k=Math.cos(y),O=Math.sin(y),z=s+w*15,K=r+I*15;t.strokeStyle="#FFF8E7",t.lineWidth=4,t.lineJoin="round",t.beginPath(),t.moveTo(z-w*15-k*9,K-I*15-O*9),t.lineTo(z,K),t.lineTo(z-w*15+k*9,K-I*15+O*9),t.stroke()}}function mc(o,e){if(e===ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===da||e===Vc){let t=o.getIndex();if(t===null){const r=[],a=o.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);o.setIndex(r),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const n=t.count-2,i=[];if(e===da)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=o.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class Cv extends hs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lv(t)}),this.register(function(t){return new Fv(t)}),this.register(function(t){return new Vv(t)}),this.register(function(t){return new Wv(t)}),this.register(function(t){return new Xv(t)}),this.register(function(t){return new Uv(t)}),this.register(function(t){return new Ov(t)}),this.register(function(t){return new Bv(t)}),this.register(function(t){return new kv(t)}),this.register(function(t){return new Iv(t)}),this.register(function(t){return new zv(t)}),this.register(function(t){return new Nv(t)}),this.register(function(t){return new Hv(t)}),this.register(function(t){return new Gv(t)}),this.register(function(t){return new Pv(t)}),this.register(function(t){return new Yv(t)}),this.register(function(t){return new qv(t)})}load(e,t,n,i){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Ps.extractUrlBase(e);r=Ps.resolveURL(c,this.path)}else r=Ps.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new uh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const r={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Mh){try{r[it.KHR_BINARY_GLTF]=new Kv(e)}catch(u){i&&i(u);return}s=JSON.parse(r[it.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new a_(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:r[u]=new Dv;break;case it.KHR_DRACO_MESH_COMPRESSION:r[u]=new Zv(s,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:r[u]=new jv;break;case it.KHR_MESH_QUANTIZATION:r[u]=new $v;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function Rv(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Pv{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new j(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],$t);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new fh(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yd(h),c.distance=u;break;case"spot":c=new Wd(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Wn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Dv{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Oe}extendParams(e,t,n){const i=[];e.color=new j(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],$t),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,At))}return Promise.all(i)}}class Iv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class Lv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(s)}}class Fv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Nv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class Uv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new j(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],$t)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,At)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class Ov{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class Bv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return t.attenuationColor=new j().setRGB(a[0],a[1],a[2],$t),Promise.all(s)}}class kv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class zv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return t.specularColor=new j().setRGB(a[0],a[1],a[2],$t),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,At)),Promise.all(s)}}class Gv{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class Hv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class Vv{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class Wv{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Xv{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Yv{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class qv{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==fn.TRIANGLES&&c.mode!==fn.TRIANGLE_STRIP&&c.mode!==fn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const v=new Ze,p=new S,m=new En,x=new S(1,1,1),M=new ga(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&x.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,v.compose(p,m,x));for(const _ in l)if(_==="_COLOR_0"){const R=l[_];M.instanceColor=new ma(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);bt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Mh="glTF",Ss=12,gc={JSON:1313821514,BIN:5130562};class Kv{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ss),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ss,s=new DataView(e,Ss);let r=0;for(;r<i;){const a=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===gc.JSON){const c=new Uint8Array(e,Ss+r,a);this.content=n.decode(c)}else if(l===gc.BIN){const c=Ss+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Zv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const u=ya[h]||h.toLowerCase();a[u]=r[h]}for(const h in e.attributes){const u=ya[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Zi[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const v=f.attributes[g],p=l[g];p!==void 0&&(v.normalized=p)}u(f)},a,c,$t,d)})})}}class jv{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class $v{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Sh extends Os{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,p=-2*f+3*d,m=f-d,x=1-p,M=m-d+u;for(let _=0;_!==a;_++){const R=r[v+_+a],A=r[v+_+l]*h,E=r[g+_+a],C=r[g+_]*h;s[_]=x*R+M*A+p*E+m*C}return s}}const Jv=new En;class Qv extends Sh{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Jv.fromArray(s).normalize().toArray(s),s}}const fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Zi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vc={9728:Ut,9729:on,9984:Ic,9985:vr,9986:Ts,9987:Xn},_c={33071:oi,33648:Tr,10497:en},bo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ya={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},si={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},e_={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Is},Eo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function t_(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pn})),o.DefaultMaterial}function vi(o,e,t){for(const n in t.extensions)o[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function n_(o,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(o);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):o.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):o.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):o.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(o.morphAttributes.position=h),i&&(o.morphAttributes.normal=u),s&&(o.morphAttributes.color=d),o.morphTargetsRelative=!0,o})}function i_(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)o.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s_(o){let e;const t=o.extensions&&o.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ao(t.attributes):e=o.indices+":"+Ao(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,i=o.targets.length;n<i;n++)e+=":"+Ao(o.targets[n]);return e}function Ao(o){let e="";const t=Object.keys(o).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+o[t[n]]+";";return e}function Ma(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r_(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const o_=new Ze;class a_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new dh(this.options.manager):this.textureLoader=new Kd(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return vi(s,a,i),Wn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,r){n.load(Ps.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=bo[i.type],a=Zi[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new wt(c,r,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){const a=r[0],l=bo[i.type],c=Zi[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,p;if(f&&f!==u){const m=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(x);M||(v=new c(a,m*f,i.count*f/h),M=new rd(v,f/h),t.cache.add(x,M)),p=new Na(M,l,d%f/h,g)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),p=new wt(v,l,g);if(i.sparse!==void 0){const m=bo.SCALAR,x=Zi[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,R=new x(r[1],M,i.sparse.count*m),A=new c(r[2],_,i.sparse.count*l);a!==null&&(p=new wt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,C=R.length;E<C;E++){const y=R[E];if(p.setX(y,A[E*l]),l>=2&&p.setY(y,A[E*l+1]),l>=3&&p.setZ(y,A[E*l+2]),l>=4&&p.setW(y,A[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,r=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[r.sampler]||{};return h.magFilter=vc[d.magFilter]||on,h.minFilter=vc[d.minFilter]||Xn,h.wrapS=_c[d.wrapS]||en,h.wrapT=_c[d.wrapT]||en,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ut&&h.minFilter!==on,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=i.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){const p=new Ot(v);p.needsUpdate=!0,d(p)}),t.load(Ps.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Wn(u,r),u.userData.mimeType=r.mimeType||r_(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[it.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(r);r=s.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new nh,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ba,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return xt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let r;const a={},l=s.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){const u=i[it.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new j(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],$t),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,At)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=yt);const h=s.alphaMode||Eo.OPAQUE;if(h===Eo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Eo.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Oe&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new pe(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==Oe&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Oe){const u=s.emissiveFactor;a.emissive=new j().setRGB(u[0],u[1],u[2],$t)}return s.emissiveTexture!==void 0&&r!==Oe&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,At)),Promise.all(c).then(function(){const u=new r(a);return s.name&&(u.name=s.name),Wn(u,s),t.associations.set(u,{materials:e}),s.extensions&&vi(i,u,s),u})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return xc(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=s_(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=xc(new Ct,c,t),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?t_(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const v=h[f],p=r[f];let m;const x=c[f];if(p.mode===fn.TRIANGLES||p.mode===fn.TRIANGLE_STRIP||p.mode===fn.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new pa(v,x):new J(v,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===fn.TRIANGLE_STRIP?m.geometry=mc(m.geometry,Vc):p.mode===fn.TRIANGLE_FAN&&(m.geometry=mc(m.geometry,da));else if(p.mode===fn.LINES)m=new ud(v,x);else if(p.mode===fn.LINE_STRIP)m=new Nr(v,x);else if(p.mode===fn.LINE_LOOP)m=new dd(v,x);else if(p.mode===fn.POINTS)m=new fd(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&i_(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Wn(m,s),p.extensions&&vi(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&vi(i,u[0],s),u[0];const d=new Ee;s.extensions&&vi(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(de.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Br(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){a.push(u);const d=new Ze;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ua(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],v=f.target,p=v.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(r.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(v))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],v=u[3],p=u[4],m=[];for(let x=0,M=d.length;x<M;x++){const _=d[x],R=f[x],A=g[x],E=v[x],C=p[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const y=n._createAnimationTracks(_,R,A,E,C);if(y)for(let w=0;w<y.length;w++)m.push(y[w])}return new _a(s,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,o_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new th:c.length>1?h=new Ee:c.length===1?h=c[0]:h=new bt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=r),Wn(h,s),s.extensions&&vi(n,h,s),s.matrix!==void 0){const u=new Ze;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Ee;n.name&&(s.name=i.createUniqueName(n.name)),Wn(s,n),n.extensions&&vi(t,s,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof An||d instanceof Ot)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const r=[],a=e.name?e.name:e.uuid,l=[];si[s.path]===si.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(si[s.path]){case si.weights:c=is;break;case si.rotation:c=ss;break;case si.position:case si.scale:c=rs;break;default:switch(n.itemSize){case 1:c=is;break;case 2:case 3:default:c=rs;break}break}const h=i.interpolation!==void 0?e_[i.interpolation]:Ls,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+si[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ma(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ss?Qv:Sh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function l_(o,e,t){const n=e.attributes,i=new ln;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),a.normalized){const h=Ma(Zi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new S,l=new S;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=Ma(Zi[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}o.boundingBox=i;const r=new In;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,o.boundingSphere=r}function xc(o,e,t){const n=e.attributes,i=[];function s(r,a){return t.getDependency("accessor",r).then(function(l){o.setAttribute(a,l)})}for(const r in n){const a=ya[r]||r.toLowerCase();a in o.attributes||i.push(s(n[r],a))}if(e.indices!==void 0&&!o.index){const r=t.getDependency("accessor",e.indices).then(function(a){o.setIndex(a)});i.push(r)}return st.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Wn(o,e),l_(o,e,t),Promise.all(i).then(function(){return e.targets!==void 0?n_(o,e.targets,t):o})}function c_(o){const e=new Map,t=new Map,n=o.clone();return wh(o,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,r=e.get(i),a=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function wh(o,e,t){t(o,e);for(let n=0;n<o.children.length;n++)wh(o.children[n],e.children[n],t)}const yc={hero:"/models/hero.glb",elder:"/models/elder.glb",enemy_charger:"/models/enemy_charger.glb",enemy_mage:"/models/enemy_mage.glb",boss_knight:"/models/boss_knight.glb",sword:"/models/weapons/sword_1handed.gltf",shield:"/models/weapons/shield_badge_color.gltf",chest_gold:"/models/chest_gold.glb",pillar:"/models/pillar.glb",arch:"/models/arch.glb",rubble:"/models/rubble.glb",torch:"/models/torch.glb",banner_red:"/models/banner_red.glb",home_red:"/models/medieval/home_red.gltf",home_blue:"/models/medieval/home_blue.gltf",market:"/models/medieval/market.gltf",tower:"/models/medieval/tower.gltf",rock_a:"/models/medieval/rock_a.gltf",tree_a:"/models/medieval/tree_a.gltf"};class h_{constructor(e,t,n){P(this,"root");P(this,"mixer");P(this,"actions",new Map);P(this,"currentAnim",null);this.root=new Ee;const s=new ln().setFromObject(e).getSize(new S),r=n/Math.max(.1,s.y);e.scale.setScalar(r);const a=new ln().setFromObject(e);e.position.y-=a.min.y,e.traverse(u=>{u instanceof J&&(u.castShadow=!0,u.receiveShadow=!0)}),this.root.add(e),this.mixer=new hf(e);const l=u=>{for(const d of u){const f=t.find(g=>g.name.toLowerCase().includes(d));if(f)return f}return t[0]},c={idle:["idle","cheer","breathing"],run:["running_a","running_b","run","walking_a","walk"],strafe_left:["running_strafe_left","running_a","walk"],strafe_right:["running_strafe_right","running_a","walk"],walk_back:["walking_backwards","walking_a","run"],jump:["jump_idle","jump_full","jump"],attack:["1h_melee_attack_slice_diagonal","1h_melee_attack_chop","melee_attack","spellcast_shoot","attack"],attack2:["1h_melee_attack_slice_horizontal","1h_melee_attack_slice_diagonal","melee_attack","attack"],attack3:["1h_melee_attack_chop","2h_melee_attack_spin","1h_melee_attack_slice_diagonal","melee_attack","attack"],block:["blocking","block","shield"],dodge:["dodge_forward","dodge","roll"],dodge_back:["dodge_backward","dodge_forward","dodge"],dodge_left:["dodge_left","dodge_forward","dodge"],dodge_right:["dodge_right","dodge_forward","dodge"],sit:["sit_chair_idle","sit_floor_idle","idle"],hit:["hit_a","hit_b","hit"],death:["death_a","death_b","death"]},h=new Set(["attack","attack2","attack3","dodge","dodge_back","dodge_left","dodge_right","hit","death"]);Object.keys(c).forEach(u=>{const d=l(c[u]);if(d){const f=this.mixer.clipAction(d);h.has(u)&&(f.setLoop(Hc,1),f.clampWhenFinished=u==="death"),this.actions.set(u,f)}}),this.play("idle",!0),this.mixer.update(.016)}play(e,t=!1,n=!1){const i=this.actions.get(e);if(!i||this.currentAnim===e&&!n)return;const s=this.currentAnim?this.actions.get(this.currentAnim):void 0;i.reset(),i.enabled=!0,i.play(),s&&s!==i&&!t?s.crossFadeTo(i,.12,!1):s&&s!==i&&s.stop(),this.currentAnim=e}update(e){this.mixer.update(e)}findBone(e){const t=r=>r.toLowerCase().replace(/[._\s-]/g,""),n=t(e);let i=null,s=null;return this.root.traverse(r=>{if(s)return;const a=t(r.name);a===n?s=r:!i&&a.includes(n)&&(i=r)}),s??i}hideMeshesMatching(e){const t=e.map(n=>n.toLowerCase());this.root.traverse(n=>{const i=n.name.toLowerCase();t.some(s=>i.includes(s))&&(n.visible=!1)})}}class u_{constructor(){P(this,"loader",new Cv);P(this,"cache",new Map);P(this,"toonGradient");P(this,"outlineMat");const e=new Uint8Array([115,130,165,255,205,212,224,255,255,255,255,255]);this.toonGradient=new Fr(e,3,1,Qt),this.toonGradient.minFilter=Ut,this.toonGradient.magFilter=Ut,this.toonGradient.needsUpdate=!0,this.outlineMat=new Oe({color:H.outlineInk,side:Yt})}async preloadAll(){const e=Object.keys(yc);await Promise.all(e.map(async t=>{try{const n=await this.loader.loadAsync(yc[t]);this.stylizeGltfToToon(n.scene),this.cache.set(t,n)}catch(n){console.warn(`[WindWake] Failed to load model '${t}':`,n)}}))}has(e){return this.cache.has(e)}createStaticProp(e,t,n=!0){const i=this.cache.get(e);if(!i)return null;const s=i.scene.clone(!0),a=new ln().setFromObject(s).getSize(new S),l=t/Math.max(.1,a.y);s.scale.setScalar(l);const c=new ln().setFromObject(s);if(s.position.y-=c.min.y,s.traverse(u=>{u instanceof J&&(u.castShadow=!0,u.receiveShadow=!0)}),n){const u=[];s.traverse(d=>{if(d instanceof J&&!(d instanceof pa)&&d.geometry&&d.parent){const f=new J(d.geometry,this.outlineMat);f.position.copy(d.position),f.rotation.copy(d.rotation),f.scale.copy(d.scale).multiplyScalar(1.032),u.push({parent:d.parent,mesh:f})}});for(const d of u)d.parent.add(d.mesh)}const h=new Ee;return h.add(s),h}createEquipmentMesh(e,t=1,n=!0){const i=this.cache.get(e);if(!i)return null;const s=i.scene.clone(!0);if(s.scale.setScalar(t),s.traverse(a=>{a instanceof J&&(a.castShadow=!0,a.receiveShadow=!0)}),n){const a=[];s.traverse(l=>{if(l instanceof J&&!(l instanceof pa)&&l.geometry&&l.parent){const c=new J(l.geometry,this.outlineMat);c.position.copy(l.position),c.rotation.copy(l.rotation),c.scale.copy(l.scale).multiplyScalar(1.045),a.push({parent:l.parent,mesh:c})}});for(const l of a)l.parent.add(l.mesh)}const r=new Ee;return r.add(s),r}createAnimatedActor(e,t){const n=this.cache.get(e);if(!n)return null;const i=c_(n.scene);return this.stylizeGltfToToon(i),new h_(i,n.animations,t)}stylizeGltfToToon(e){e.traverse(t=>{if(!(t instanceof J))return;const i=(Array.isArray(t.material)?t.material:[t.material]).map(s=>{if(s instanceof Dr)return s;const r=s,a=new Dr({color:r.color?r.color.clone():new j("#ffffff"),map:r.map??null,gradientMap:this.toonGradient});return a.map&&(a.map.colorSpace=At),a});t.material=Array.isArray(t.material)?i:i[0]})}}let _i=null;function Th(){if(_i)return _i;const o=new Uint8Array([132,152,192,255,218,226,236,255,255,255,255,255]);return _i=new Fr(o,3,1,Qt),_i.minFilter=Ut,_i.magFilter=Ut,_i.needsUpdate=!0,_i}function d_(o,e){const t=new xt({color:"#ffffff",roughness:.9,metalness:0}),n=o==="basalt"?1:o==="arch"?2:0;return t.onBeforeCompile=i=>{i.uniforms.uStyle={value:n},i.uniforms.uCenter={value:new pe(e.x,e.z)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vTerrainWorldPos;
         varying vec3 vTerrainWorldNorm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         vec4 tWp = modelMatrix * vec4(transformed, 1.0);
         vTerrainWorldPos = tWp.xyz;
         vTerrainWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
         uniform float uStyle;
         uniform vec2 uCenter;
         varying vec3 vTerrainWorldPos;
         varying vec3 vTerrainWorldNorm;

         float tHash(vec2 p) {
           p = fract(p * vec2(127.1, 311.7));
           p += dot(p, p + 34.5);
           return fract(p.x * p.y);
         }

         float tNoise(vec2 p) {
           vec2 i = floor(p);
           vec2 f = fract(p);
           vec2 u = f * f * (3.0 - 2.0 * f);
           return mix(
             mix(tHash(i), tHash(i + vec2(1.0, 0.0)), u.x),
             mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), u.x),
             u.y
           );
         }

         float tFbm(vec2 p) {
           float v = 0.0;
           v += 0.55 * tNoise(p);
           v += 0.30 * tNoise(p * 2.13 + vec2(17.2, 9.4));
           v += 0.15 * tNoise(p * 4.41 - vec2(5.1, 23.8));
           return v;
         }`).replace("#include <color_fragment>",`#include <color_fragment>
         vec2 wp = vTerrainWorldPos.xz;
         float wy = vTerrainWorldPos.y;
         float slope = clamp(vTerrainWorldNorm.y, 0.0, 1.0);

         float nLarge = tFbm(wp * 0.045);
         float nMed = tFbm(wp * 0.19);
         float nFine = tNoise(wp * 0.85);

         // Warm sunlit beach & wet shoreline
         vec3 wetSand = vec3(0.68, 0.56, 0.38);
         vec3 drySand = mix(vec3(0.92, 0.84, 0.60), vec3(0.84, 0.75, 0.52), nMed);
         vec3 sandCol = mix(wetSand, drySand, smoothstep(0.35, 1.55, wy));

         // Lush multi-tone sunlit meadow grass (modern Wind Waker HD / BotW warmth!)
         vec3 grassDeep = vec3(0.20, 0.52, 0.24);
         vec3 grassMid = vec3(0.32, 0.66, 0.28);
         vec3 grassSun = vec3(0.50, 0.74, 0.30);
         vec3 grassCol = mix(grassDeep, grassMid, smoothstep(0.25, 0.72, nLarge));
         grassCol = mix(grassCol, grassSun, smoothstep(0.42, 0.82, nMed) * 0.68);
         grassCol *= 0.92 + nFine * 0.16;

         // Stratified coastal limestone or volcanic basalt cliffs
         float strata = sin(wy * 2.1 + nLarge * 4.5) * 0.5 + 0.5;
         vec3 cliffCol;
         if (uStyle > 0.5 && uStyle < 1.5) {
           // Volcanic Dragonroost dark basalt + warm ochre fissures
           vec3 bDark = vec3(0.22, 0.19, 0.21);
           vec3 bWarm = vec3(0.45, 0.27, 0.20);
           cliffCol = mix(bDark, bWarm, strata * 0.55 + nMed * 0.35);
           grassCol = mix(vec3(0.42, 0.34, 0.22), vec3(0.54, 0.42, 0.24), nLarge);
         } else if (uStyle >= 1.5) {
           // Ancient temple marble/sandstone cliff
           vec3 rLight = vec3(0.76, 0.73, 0.64);
           vec3 rMoss = vec3(0.42, 0.56, 0.44);
           cliffCol = mix(vec3(0.46, 0.48, 0.52), rLight, strata * 0.6);
           grassCol = mix(grassCol, rMoss, smoothstep(10.0, 15.0, wy) * 0.55);
         } else {
           // Sunlit coastal limestone & mossy rock
           vec3 cLight = vec3(0.60, 0.58, 0.54);
           vec3 cDark = vec3(0.36, 0.39, 0.44);
           cliffCol = mix(cDark, cLight, strata * 0.65 + nFine * 0.2);
         }

         // Smooth height blend: Sand -> Grass
         float grassMask = smoothstep(2.1 + nLarge * 1.1, 3.6 + nLarge * 1.1, wy);
         vec3 col = mix(sandCol, grassCol, grassMask);

         // Smooth slope blend: Meadow -> Stratified Cliff Rock
         float cliffMask = 1.0 - smoothstep(0.58, 0.80, slope);
         col = mix(col, cliffCol, cliffMask);

         // Windfall/Outset Harbor Town cobblestone plaza & winding hill path (per-pixel smooth!)
         if (uStyle < 0.5) {
           float pathCenterX = sin((wp.y - 36.0) * 0.042) * 5.0;
           float distToPath = abs(wp.x - pathCenterX);
           float onMainRoad = (1.0 - smoothstep(2.8, 5.2, distToPath)) * smoothstep(32.0, 42.0, wp.y) * (1.0 - smoothstep(108.0, 124.0, wp.y));
           float distToPlaza = length(wp - vec2(0.0, 62.0));
           float onPlaza = 1.0 - smoothstep(12.0, 17.5, distToPlaza);
           float cobbleMask = clamp(max(onMainRoad, onPlaza), 0.0, 1.0) * smoothstep(0.68, 0.86, slope);

           vec2 tileUv = fract(wp * 0.55);
           float grout = smoothstep(0.04, 0.11, tileUv.x) * smoothstep(0.04, 0.11, tileUv.y)
                       * smoothstep(0.04, 0.11, 1.0 - tileUv.x) * smoothstep(0.04, 0.11, 1.0 - tileUv.y);
           vec3 stoneTile = mix(vec3(0.64, 0.58, 0.48), vec3(0.86, 0.80, 0.67), grout * (0.82 + nFine * 0.25));
           col = mix(col, stoneTile, cobbleMask * 0.92);
         }

         diffuseColor.rgb = col;`)},t}function f_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle="#F3EAD7",t.fillRect(0,0,512,512);let n=8821;const i=()=>(n=n*16807%2147483647,(n-1)/2147483646);for(let a=0;a<240;a++)t.fillStyle=i()>.5?"rgba(255,252,244,0.28)":"rgba(204,186,158,0.22)",t.beginPath(),t.ellipse(i()*512,i()*512,18+i()*55,10+i()*35,i()*3,0,Math.PI*2),t.fill();const s=t.createLinearGradient(0,512*.7,0,512);s.addColorStop(0,"rgba(130,115,92,0)"),s.addColorStop(1,"rgba(130,115,92,0.28)"),t.fillStyle=s,t.fillRect(0,512*.7,512,512*.3);const r=new Ur(e);return r.wrapS=en,r.wrapT=en,r.colorSpace=At,r}function Mc(o="#C65238",e="#8D3322"){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle=o,i.fillRect(0,0,512,512);const s=8,r=8,a=512/r,l=512/s;for(let h=0;h<s;h++){const u=h%2*(a*.5);for(let d=-1;d<=r;d++){const f=d*a+u,g=h*l;i.fillStyle=(h+d)%3===0?"rgba(255, 224, 180, 0.14)":"rgba(20, 10, 10, 0.08)",i.beginPath(),i.arc(f+a*.5,g+l*.5,a*.48,0,Math.PI),i.fill(),i.strokeStyle=e,i.lineWidth=3.5,i.beginPath(),i.arc(f+a*.5,g+l*.5,a*.48,.08,Math.PI-.08),i.stroke()}}const c=new Ur(n);return c.wrapS=en,c.wrapT=en,c.repeat.set(2,2),c.colorSpace=At,c}function p_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle="#8B5B36",t.fillRect(0,0,512,512);const n=8,i=512/n;for(let r=0;r<n;r++){t.fillStyle=r%2===0?"rgba(255,232,198,0.08)":"rgba(42,22,10,0.12)",t.fillRect(0,r*i,512,i),t.strokeStyle="rgba(42, 24, 12, 0.55)",t.lineWidth=3,t.beginPath(),t.moveTo(0,r*i),t.lineTo(512,r*i),t.stroke(),t.strokeStyle="rgba(58, 34, 16, 0.22)",t.lineWidth=2;for(let a=0;a<4;a++){const l=r*i+(a+.5)*(i/4);t.beginPath(),t.moveTo(0,l),t.bezierCurveTo(512*.33,l+3,512*.66,l-3,512,l),t.stroke()}}const s=new Ur(e);return s.wrapS=en,s.wrapT=en,s.colorSpace=At,s}function m_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle="#CFC8B4",t.fillRect(0,0,512,512);const n=4,i=512/n;for(let r=0;r<n;r++)for(let a=0;a<n;a++){const l=(a*7+r*13)%5*6;if(t.fillStyle=`rgb(${202+l}, ${196+l}, ${178+l})`,t.fillRect(a*i+4,r*i+4,i-8,i-8),t.strokeStyle="rgba(72, 86, 108, 0.52)",t.lineWidth=4,t.strokeRect(a*i+3,r*i+3,i-6,i-6),(a+r)%2===0){const c=a*i+i*.5,h=r*i+i*.5;t.strokeStyle="rgba(46, 185, 198, 0.42)",t.lineWidth=3.5,t.beginPath();for(let u=0;u<Math.PI*3.4;u+=.16){const d=4+u*3.2,f=c+Math.cos(u)*d,g=h+Math.sin(u)*d;u===0?t.moveTo(f,g):t.lineTo(f,g)}t.stroke()}}const s=new Ur(e);return s.wrapS=en,s.wrapT=en,s.repeat.set(8,8),s.colorSpace=At,s}function g_(){return new xt({vertexColors:!0,map:m_(),roughness:.85,metalness:.05})}function v_(){const o=f_(),e=p_(),t=Mc("#C85337","#832D1B"),n=Mc("#2B6FA8","#17436B");return{stuccoMat:new xt({map:o,roughness:.88,metalness:0}),stoneMat:new xt({color:"#A9A295",roughness:.92,metalness:.02}),timberMat:new xt({map:e,roughness:.82,metalness:.04}),roofRedMat:new xt({map:t,roughness:.72,metalness:.04}),roofBlueMat:new xt({map:n,roughness:.72,metalness:.04}),windowGlowMat:new xt({color:"#FFE599",emissive:"#FFBE47",emissiveIntensity:1.35,roughness:.25}),sailClothMat:new xt({color:"#FFF6E2",roughness:.78,side:yt}),waterMat:new xt({color:"#34D8E0",emissive:"#168A9E",emissiveIntensity:.4,roughness:.16,metalness:.15}),goldMat:new xt({color:"#F5C443",roughness:.3,metalness:.75})}}function Ke(o,e){const t=new J(o,e);return t.castShadow=!0,t.receiveShadow=!0,t}function __(o,e="red",t=1){const n=new Ee,i=e==="red"?o.roofRedMat:o.roofBlueMat,s=Ke(new Le(9.6,3.8,7.8),o.stoneMat);s.position.y=-.6,n.add(s);const r=Ke(new Le(9,6.2,7.2),o.stuccoMat);r.position.y=4.2,n.add(r);for(const m of[-4.45,4.45])for(const x of[-3.55,3.55]){const M=Ke(new Le(.42,6.4,.42),o.timberMat);M.position.set(m,4.2,x),n.add(M)}const a=Ke(new Le(9.35,.36,7.55),o.timberMat);a.position.y=4.35,n.add(a);const l=Ke(new Le(10.4,.36,5.1),i);l.position.set(0,8.75,-1.95),l.rotation.x=.56;const c=Ke(new Le(10.4,.36,5.1),i);c.position.set(0,8.75,1.95),c.rotation.x=-.56;const h=Ke(new Le(10.55,.44,.55),o.timberMat);h.position.set(0,10.12,0),n.add(l,c,h);const u=new Rt(3.65,2.75,4);u.rotateY(Math.PI/4),u.scale(.06,1,1.38);for(const m of[-4.45,4.45]){const x=Ke(u,o.stuccoMat);x.position.set(m,8.65,0),n.add(x)}const d=Ke(new Le(2.1,3,.45),o.timberMat);d.position.set(0,2.65,3.62);const f=Ke(new Le(3.2,.18,1.9),i);f.position.set(0,4.25,4.35),f.rotation.x=.24;for(const m of[-1.35,1.35]){const x=Ke(new Fe(.11,.13,3.2,8),o.timberMat);x.position.set(m,2.65,5),n.add(x)}const g=Ke(new Le(2.6,1.2,1.4),o.stoneMat);g.position.set(0,.6,4.3),n.add(d,f,g);const v=[[-2.6,2.8,3.64,0],[2.6,2.8,3.64,0],[-2.4,5.8,3.64,0],[0,5.8,3.64,0],[2.4,5.8,3.64,0],[-2.4,5.8,-3.64,Math.PI],[2.4,5.8,-3.64,Math.PI]];for(const[m,x,M,_]of v){const R=Ke(new Le(1.32,1.52,.22),o.timberMat);R.position.set(m,x,M),R.rotation.y=_;const A=new J(new ci(1.02,1.22),o.windowGlowMat);A.position.set(m,x,M+(_===0?.12:-.12)),A.rotation.y=_,n.add(R,A)}const p=Ke(new Le(1.35,4.8,1.35),o.stoneMat);return p.position.set(2.9,9.6,-1.5),n.add(p),n.scale.setScalar(t),n}function x_(o){const e=new Ee,t=Ke(new Fe(5.2,6.2,9,14),o.stoneMat);t.position.y=1.5,e.add(t);const n=Ke(new Fe(3.6,5,14,14),o.stuccoMat);n.position.y=12,e.add(n);const i=Ke(new Fe(5.35,5.1,.55,16),o.timberMat);i.position.y=15.8;const s=Ke(new $n(5.1,.14,8,20),o.timberMat);s.rotation.x=Math.PI/2,s.position.y=16.95,e.add(i,s);const r=new J(new Fe(2.3,2.3,2.6,12),o.windowGlowMat);r.position.y=20.1;const a=Ke(new Rt(4.1,5.6,12),o.roofBlueMat);a.position.y=23.9;const l=Ke(new St(.62,0),o.goldMat);l.position.y=27.1,e.add(r,a,l);const c=new Ee;c.position.set(0,16.6,-4.35);const h=Ke(new Fe(.85,.85,1.35,10),o.timberMat);h.rotation.x=Math.PI/2,c.add(h);for(let u=0;u<4;u++){const d=new Ee;d.rotation.z=u/4*Math.PI*2;const f=Ke(new Le(.32,11.5,.28),o.timberMat);f.position.y=5.9;const g=Ke(new Le(2.45,9.2,.08),o.sailClothMat);g.position.set(1.28,6.8,.08),g.rotation.y=.18;const v=Ke(new Le(2.6,.16,.16),o.timberMat);v.position.set(1.25,4.5,.04);const p=v.clone();p.position.y=8.6,d.add(f,g,v,p),c.add(d)}return e.add(c),{group:e,sailRotor:c}}function y_(o){const e=new Ee,t=Ke(new Fe(4.4,4.7,1.15,14),o.stoneMat);t.position.y=.52;const n=new J(new Fe(3.85,3.85,.22,14),o.waterMat);n.position.y=1.02;const i=Ke(new Fe(.95,1.35,3.2,10),o.stoneMat);i.position.y=1.95;const s=Ke(new Fe(2,.9,.75,12),o.stoneMat);s.position.y=3.5;const r=new J(new Fe(1.72,1.72,.15,12),o.waterMat);r.position.y=3.85;const a=Ke(new St(.65,0),o.goldMat);return a.position.y=4.9,e.add(t,n,i,s,r,a),{group:e,waterSurface:n}}function M_(o){const e=new Ee,t=Ke(new Le(9.2,1.4,5.8),o.stoneMat);t.position.y=.2,e.add(t);for(const a of[-4.1,0,4.1])for(const l of[-2.4,2.4]){const c=Ke(new Fe(.18,.22,4.6,8),o.timberMat);c.position.set(a,3,l),e.add(c)}const n=Ke(new Le(10.2,.28,6.8),o.roofRedMat);n.position.set(0,5.45,0),n.rotation.x=.12;const i=Ke(new Le(6.8,1.3,1.5),o.timberMat);i.position.set(0,1.55,-.5);const s=Ke(new Le(1.1,1.1,1.1),o.timberMat);s.position.set(-3.2,1.45,1.4);const r=Ke(new Fe(.55,.55,1.25,10),o.timberMat);r.position.set(3.2,1.52,1.4);for(const a of[-2.8,2.8]){const l=new J(new St(.32,0),o.windowGlowMat);l.position.set(a,4.65,2.35),e.add(l)}return e.add(n,i,s,r),e}function S_(o,e,t,n=1){const i=new Ee,s=new xt({color:o,roughness:.72}),r=new xt({color:e,roughness:.7}),a=new xt({color:"#F0C29A",roughness:.65}),l=new xt({color:t,roughness:.68}),c=new xt({color:"#4A2F1C",roughness:.8}),h=A=>{const E=new Ee;E.position.set(A,.82,0);const C=Ke(new wi(.095,.34,5,8),r);C.position.y=-.24;const y=Ke(new Fe(.105,.09,.36,8),c);return y.position.y=-.6,E.add(C,y),E},u=h(-.14),d=h(.14),f=Ke(new Fe(.22,.28,.8,10),s);f.scale.set(1.05,1,.78),f.position.y=1.15;const g=Ke(new $n(.17,.055,7,12),r);g.rotation.x=Math.PI/2,g.position.y=1.54;const v=Ke(new pn(.175,12,10),a);v.scale.set(.95,1.06,.95),v.position.y=1.75;const p=Ke(new pn(.186,10,8),l);p.position.set(0,1.8,-.03);const m=Ke(new Fe(.29,.31,.05,12),r);m.position.y=1.89;const x=Ke(new Fe(.15,.19,.18,10),s);x.position.y=1.99;const M=A=>{const E=new Ee;E.position.set(A,1.46,0);const C=Ke(new wi(.068,.38,5,8),s);return C.position.y=-.24,E.add(C),E},_=M(-.27),R=M(.27);return i.add(u,d,f,g,v,p,m,x,_,R),i.scale.setScalar(n),{root:i,leftLeg:u,rightLeg:d,leftArm:_,rightArm:R}}class w_{constructor(e,t,n,i){P(this,"group",new Ee);P(this,"origin");P(this,"blockOnPlate",!1);P(this,"vaneActivated",!1);P(this,"gate1Open",!1);P(this,"arenaTriggered",!1);P(this,"keyChestSpawned",!1);P(this,"keyChestOpened",!1);P(this,"door2Unlocked",!1);P(this,"vaultRelicClaimed",!1);P(this,"pushBlockGroup",new Ee);P(this,"pushBlockPos",new S);P(this,"platePos",new S);P(this,"plateRingMat");P(this,"vanePos",new S);P(this,"vaneRotor",new Ee);P(this,"vaneMat");P(this,"gate1Mesh");P(this,"gate1OpenT",0);P(this,"keyChestGroup",new Ee);P(this,"keyChestPos",new S);P(this,"door2Mesh");P(this,"door2Pos",new S);P(this,"door2OpenT",0);P(this,"relicGroup",new Ee);P(this,"relicPos",new S);P(this,"wallBoxes",[]);P(this,"guardianSpawns",[]);P(this,"torches",[]);P(this,"propsAnim",[]);this.audio=n,this.origin=new S(e.x,t,e.z),this.group.position.copy(this.origin);const s=g_(),r=new Dr({vertexColors:!0,gradientMap:Th()}),a=we(new Le(28,.8,46),new j("#E3DEC8")),l=new J(a,s);l.position.set(0,-.36,2),l.receiveShadow=!0,this.group.add(l),this.addWallSegment(-13.5,2,1.8,44,5.2,s),this.addWallSegment(13.5,2,1.8,44,5.2,s),this.addWallSegment(0,24.2,28,1.8,5.8,s),this.addWallSegment(-8.5,-3,10,1.6,5.2,s),this.addWallSegment(8.5,-3,10,1.6,5.2,s),this.addWallSegment(-8.5,12,10,1.6,5.2,s),this.addWallSegment(8.5,12,10,1.6,5.2,s);for(const[I,k]of[[-6.5,-19.5],[6.5,-19.5],[-4.2,-3.6],[4.2,-3.6],[-4.2,11.4],[4.2,11.4]]){const O=i.createStaticProp("pillar",6.4,!0);O&&(O.position.set(I,0,k),this.group.add(O));const z=new J(new St(.36,0),new Oe({color:H.surgeGold}));z.position.set(I,6.7,k),this.group.add(z),this.torches.push(z)}this.platePos.set(-6,.06,-9.5);const c=new J(we(new Fe(1.75,1.95,.16,8),H.ruinStone),r);c.position.copy(this.platePos),c.receiveShadow=!0,this.plateRingMat=new Oe({color:H.runeCyan,side:yt});const h=new J(new Cn(1.15,1.6,16),this.plateRingMat);h.rotation.x=-Math.PI/2,h.position.set(this.platePos.x,.16,this.platePos.z),this.group.add(c,h),this.pushBlockPos.set(-6,0,-14.8),this.pushBlockGroup.position.copy(this.pushBlockPos);const u=[],d=new Le(2.2,2.2,2.2);d.translate(0,1.1,0);const f=new Le(2.38,.3,2.38);f.translate(0,2.08,0),u.push(we(d,new j("#6F8CA8")),we(f,H.surgeGold));const g=new J(Vt(u),s);g.castShadow=!0,g.receiveShadow=!0;const v=new J(new St(.45,0),new Oe({color:H.runeCyan}));v.position.y=2.65,this.pushBlockGroup.add(g,v),this.group.add(this.pushBlockGroup),this.vanePos.set(6.5,0,-10.5);const p=new J(we(new Fe(.55,.85,1.9,6),H.ruinStone),r);p.position.set(this.vanePos.x,.95,this.vanePos.z),p.castShadow=!0,this.group.add(p),this.vaneRotor.position.set(this.vanePos.x,2.45,this.vanePos.z),this.vaneMat=new Oe({color:H.surgeGold});const m=new J(new St(.68,0),this.vaneMat),x=new Le(2.4,.22,.35),M=new J(x,this.vaneMat),_=new J(x,this.vaneMat);_.rotation.y=Math.PI/2,this.vaneRotor.add(m,M,_),this.group.add(this.vaneRotor);const R=we(new Le(6.6,4.8,.9),new j("#2E6F9E"));this.gate1Mesh=new J(R,r),this.gate1Mesh.position.set(0,2.4,-3),this.gate1Mesh.castShadow=!0,this.group.add(this.gate1Mesh),this.wallBoxes.push({minX:-3.5,maxX:3.5,minZ:-3.9,maxZ:-2.1,active:()=>!this.gate1Open}),this.guardianSpawns.push(this.toWorld(new S(-6.2,0,4.5)),this.toWorld(new S(6.2,0,5.5))),this.keyChestPos.set(0,0,4.5),this.keyChestGroup.position.copy(this.keyChestPos);const A=i.createStaticProp("chest_gold",1.6,!0);if(A)this.keyChestGroup.add(A);else{const I=new J(we(new Le(1.8,1.1,1.2),H.surgeGold),r);I.position.y=.55,this.keyChestGroup.add(I)}const E=new J(new St(.5,0),new Oe({color:H.surgeGold}));E.position.y=2.3,this.keyChestGroup.add(E),this.keyChestGroup.visible=!1,this.group.add(this.keyChestGroup),this.door2Pos.set(0,0,12);const C=we(new Le(6.6,5,1),H.surgeGold);this.door2Mesh=new J(C,r),this.door2Mesh.position.set(0,2.5,12),this.door2Mesh.castShadow=!0,this.group.add(this.door2Mesh),this.wallBoxes.push({minX:-3.5,maxX:3.5,minZ:11.1,maxZ:12.9,active:()=>!this.door2Unlocked}),this.relicPos.set(0,0,17.2),this.relicGroup.position.copy(this.relicPos);const y=new J(we(new Fe(1.4,1.7,.85,8),H.ruinStone),r);y.position.y=.42;const w=new J(new St(.72,1),new Oe({color:"#FF4262"}));w.position.y=1.9,this.relicGroup.add(y,w),this.group.add(this.relicGroup)}get beaconWorldPosition(){return this.toWorld(new S(0,0,21))}toWorld(e){return e.clone().add(this.origin)}resolveCollision(e,t,n=.56){const i=e.x-this.origin.x,s=e.y-this.origin.y,r=e.z-this.origin.z;if(s<-1.5||s>5.4||i<-18||i>18||r<-24||r>28)return;let a=i,l=r;for(const v of this.wallBoxes){if(!v.active())continue;const p=Math.max(v.minX,Math.min(a,v.maxX)),m=Math.max(v.minZ,Math.min(l,v.maxZ)),x=a-p,M=l-m,_=x*x+M*M;if(_<n*n)if(_>1e-5){const R=Math.sqrt(_),A=x/R,E=M/R,C=n-R;if(a+=A*C,l+=E*C,t){const y=t.x*A+t.z*E;y<0&&(t.x-=A*y,t.z-=E*y)}}else{const R=Math.abs(a-v.minX),A=Math.abs(v.maxX-a),E=Math.abs(l-v.minZ),C=Math.abs(v.maxZ-l),y=Math.min(R,A,E,C);y===R?a=v.minX-n:y===A?a=v.maxX+n:y===E?l=v.minZ-n:l=v.maxZ+n}}const c=1.15,h=Math.max(this.pushBlockPos.x-c,Math.min(a,this.pushBlockPos.x+c)),u=Math.max(this.pushBlockPos.z-c,Math.min(l,this.pushBlockPos.z+c)),d=a-h,f=l-u,g=d*d+f*f;if(g<n*n&&g>1e-5){const v=Math.sqrt(g),p=d/v,m=f/v;a+=p*(n-v),l+=m*(n-v)}e.x=this.origin.x+a,e.z=this.origin.z+l}handleSwordStrike(e,t){if(this.vaneActivated)return;const n=this.toWorld(this.vanePos);Math.hypot(e.origin.x-n.x,e.origin.z-n.z)<=e.range+1.8&&Math.abs(e.origin.y-n.y)<3&&(this.vaneActivated=!0,this.vaneMat.color.copy(H.runeCyan),this.audio.playParryClang(),t.onWorldPopup(n.clone().add(new S(0,3,0)),"WIND VANE LIT!","parry"),t.onToast("CHAMBER 1: WIND VANE SPINNING!",1.5),this.checkGate1Unlock(t))}update(e,t,n,i,s,r){for(let h=0;h<this.torches.length;h++){const u=.88+Math.sin(s*9+h)*.16;this.torches[h].scale.set(u,u*1.3,u)}this.vaneRotor.rotation.y+=i*(this.vaneActivated?9.5:.7),this.vaultRelicClaimed||(this.relicGroup.children[1].rotation.y+=i*2.4,this.relicGroup.children[1].position.y=1.9+Math.sin(s*3.2)*.18);for(const h of this.propsAnim)h.update(i);if(this.gate1Open&&this.gate1OpenT<1&&(this.gate1OpenT=Math.min(1,this.gate1OpenT+i*1.1),this.gate1Mesh.position.y=de.lerp(2.4,-2.6,this.gate1OpenT)),this.door2Unlocked&&this.door2OpenT<1&&(this.door2OpenT=Math.min(1,this.door2OpenT+i*1.1),this.door2Mesh.position.y=de.lerp(2.5,-2.7,this.door2OpenT)),!t)return null;const a=e.x-this.origin.x,l=e.y-this.origin.y,c=e.z-this.origin.z;return Math.abs(l)>5||Math.abs(a)>18||c<-24||c>28?null:(this.blockOnPlate||Math.hypot(a-this.pushBlockPos.x,c-this.pushBlockPos.z)<2.25&&c<this.pushBlockPos.z-.6&&(this.pushBlockPos.z=Math.min(this.platePos.z,this.pushBlockPos.z+i*3.8),this.pushBlockGroup.position.copy(this.pushBlockPos),Math.abs(this.pushBlockPos.z-this.platePos.z)<.25&&this.seatBlockOnPlate(r)),this.gate1Open&&!this.arenaTriggered&&c>-.5&&c<10.5&&(this.arenaTriggered=!0,r.onSpawnSanctumGuardians(this.guardianSpawns),r.onToast("SANCTUM TRIAL — DEFEAT THE GUARDIANS FOR THE SMALL KEY!",2.2)),this.arenaTriggered&&!this.keyChestSpawned&&r.getSanctumGuardiansAlive()===0&&(this.keyChestSpawned=!0,this.keyChestGroup.visible=!0,this.audio.playTreasureFanfare(),r.onToast("TRIAL CLEARED! THE SANCTUM KEY CHEST APPEARED!",2.2)),!this.blockOnPlate&&Math.hypot(a-this.pushBlockPos.x,c-this.pushBlockPos.z)<3.6?{key:"F",label:"Push Rune Block",execute:()=>{this.pushBlockPos.z=Math.min(this.platePos.z,this.pushBlockPos.z+2.75),this.pushBlockGroup.position.copy(this.pushBlockPos),this.audio.playHitImpact(!1),Math.abs(this.pushBlockPos.z-this.platePos.z)<.35&&this.seatBlockOnPlate(r)}}:this.keyChestSpawned&&!this.keyChestOpened&&Math.hypot(a-this.keyChestPos.x,c-this.keyChestPos.z)<3.6?{key:"F",label:"Open Key Chest",gold:!0,execute:()=>{this.keyChestOpened=!0,this.keyChestGroup.children[this.keyChestGroup.children.length-1].visible=!1,this.audio.playTreasureFanfare(),r.onGrantKey(),r.onWorldPopup(this.toWorld(this.keyChestPos).add(new S(0,2.2,0)),"🔑 SMALL KEY!","crit"),r.onToast("OBTAINED SANCTUM SMALL KEY! UNLOCK THE NORTH DOOR!",2.2)}}:!this.door2Unlocked&&Math.hypot(a-this.door2Pos.x,c-this.door2Pos.z)<4.4?n>0?{key:"F",label:"Unlock Sanctum Door",gold:!0,execute:()=>{r.onConsumeKey()&&(this.door2Unlocked=!0,this.audio.playWarpMelody(),r.onToast("SANCTUM INNER VAULT UNLOCKED!",2))}}:{key:"🔑",label:"Locked — Needs Small Key",execute:()=>r.onToast("DEFEAT CHAMBER 2 GUARDIANS FOR THE SMALL KEY!",1.6)}:this.door2Unlocked&&!this.vaultRelicClaimed&&Math.hypot(a-this.relicPos.x,c-this.relicPos.z)<3.8?{key:"F",label:"Claim Heart Container",gold:!0,execute:()=>{this.vaultRelicClaimed=!0,this.relicGroup.children[1].visible=!1,this.audio.playWarpMelody(),r.onVaultRelicClaimed(this.toWorld(this.relicPos))}}:null)}seatBlockOnPlate(e){this.blockOnPlate||(this.blockOnPlate=!0,this.pushBlockPos.set(this.platePos.x,0,this.platePos.z),this.pushBlockGroup.position.copy(this.pushBlockPos),this.plateRingMat.color.copy(H.surgeGold),this.audio.playCrosswindChime(),e.onWorldPopup(this.toWorld(this.platePos).add(new S(0,2.8,0)),"SWITCH LOCKED!","crit"),e.onToast("CHAMBER 1: RUNE PLATE ACTIVATED!",1.5),this.checkGate1Unlock(e))}checkGate1Unlock(e){!this.gate1Open&&this.blockOnPlate&&this.vaneActivated&&(this.gate1Open=!0,this.audio.playTreasureFanfare(),e.onToast("★ GATE OF TIDES OPENED — ENTER THE SANCTUM TRIAL! ★",2.4))}addWallSegment(e,t,n,i,s,r){const a=we(new Le(n,s,i),new j("#D5CEBA")),l=new J(a,r);l.position.set(e,s*.5,t),l.castShadow=!0,l.receiveShadow=!0,this.group.add(l),this.wallBoxes.push({minX:e-n*.5,maxX:e+n*.5,minZ:t-i*.5,maxZ:t+i*.5,active:()=>!0})}}class T_{constructor(e,t,n){P(this,"group",new Ee);P(this,"islands",[]);P(this,"grappleAnchors",[]);P(this,"updrafts",[]);P(this,"chests",[]);P(this,"elevatedDecks",[]);P(this,"shopPoints",[]);P(this,"npcs",[]);P(this,"colliders",new lv);P(this,"watchtowerPositions",[new S(-125,0,255),new S(145,0,265)]);P(this,"sunkenDungeon");P(this,"outsetPierSpawn",new S(0,1.4,34));P(this,"outsetBoatStartPos",new S(5.6,.4,24));P(this,"harborMats",v_());P(this,"beaconCrystals",[]);P(this,"npcMarkers",[]);P(this,"villagers",[]);P(this,"updraftRings",[]);P(this,"windmillRotor",null);P(this,"fountainWater",null);this.toonMaterial=e,this.assets=t,this.audio=n,this.buildIsland({id:"outset-cove",name:"Windfall Harbor",subtitle:"Coastal Town, Windmill & Market",center:new S(0,0,144),radius:108,peakHeight:26,style:"atoll",seed:1.3,dockOffset:new S(5.6,0,-120),beachOffset:new S(0,0,-100)}),this.buildIsland({id:"dragonroost-spire",name:"Dragonroost Caldera",subtitle:"Volcanic Spire & Boss Arena",center:new S(335,0,405),radius:118,peakHeight:42,style:"basalt",seed:2.9,dockOffset:new S(-106,0,-86),beachOffset:new S(-74,0,-58)}),this.buildIsland({id:"sunken-arch",name:"Sunken Temple Arch",subtitle:"Sunken Sanctum Mini-Dungeon",center:new S(-310,0,385),radius:112,peakHeight:24,style:"arch",seed:4.7,dockOffset:new S(88,0,-92),beachOffset:new S(58,0,-64)}),this.watchtowerPositions.forEach((i,s)=>this.buildPirateWatchtower(i,s))}get bossIsland(){return this.islands[1]}getIslandCoastUniforms(){return this.islands.map(e=>new rt(e.center.x,e.center.z,e.radius*.96,e.seed))}sampleGround(e,t){let n=-10,i=null;for(const s of this.islands){const r=e-s.center.x,a=t-s.center.z,l=s.radius+18;if(r*r+a*a>l*l)continue;const c=je(s,e,t);c>n&&(n=c,i=s)}for(const s of this.elevatedDecks)if(Math.abs(e-s.center.x)<=s.halfWidth&&Math.abs(t-s.center.z)<=s.halfDepth){let r=s.topY;if(s.rampStartZ!==void 0&&s.rampEndZ!==void 0&&s.rampEndY!==void 0&&t>=s.rampStartZ){const a=Math.max(0,Math.min(1,(t-s.rampStartZ)/Math.max(.01,s.rampEndZ-s.rampStartZ)));r=de.lerp(s.topY,s.rampEndY,a)}r>n&&(n=r)}return{height:n,onLand:n>.15,island:n>.15?i:null}}resolveActorCollision(e,t,n=.55,i=1.85){const s=this.colliders.resolve(e,t,n,i);return this.sunkenDungeon&&this.sunkenDungeon.resolveCollision(e,t,n),s}resolveBoatCollision(e,t){for(const n of this.islands){const i=e.x-n.center.x,s=e.z-n.center.z,r=Math.hypot(i,s),a=n.radius*1.15,l=n.radius*1.04;if(r<a&&r>.01){const c=i/r,h=s/r,u=t.x*c+t.z*h;if(r<l)e.x=n.center.x+c*l,e.z=n.center.z+h*l,u<0&&(t.x-=c*u*1.04,t.z-=h*u*1.04);else if(u<0){const f=(1-(r-l)/Math.max(.1,a-l))*.04;t.x-=c*u*f,t.z-=h*u*f}}}for(const n of this.watchtowerPositions){const i=e.x-n.x,s=e.z-n.z,r=Math.hypot(i,s);if(r<10.5&&r>.01){const a=i/r,l=s/r;e.x=n.x+a*10.5,e.z=n.z+l*10.5;const c=t.x*a+t.z*l;c<0&&(t.x-=a*c*1.1,t.z-=l*c*1.1)}}}findDisembarkCandidate(e){const t=this.islands[0];if(t&&Math.hypot(e.x-0,e.z-28)<=28)return{island:t,landingPos:this.outsetPierSpawn.clone()};let n=null;for(const i of this.islands){const s=e.x-i.center.x,r=e.z-i.center.z,a=Math.hypot(s,r);if(a<=i.radius+34){const l=s/Math.max(.01,a),c=r/Math.max(.01,a),h=i.radius*.84,u=i.center.x+l*h,d=i.center.z+c*h,f=new S(u,Math.max(1.2,je(i,u,d)+.2),d);this.resolveActorCollision(f,null,.7),f.y=Math.max(1.2,this.sampleGround(f.x,f.z).height+.15),(!n||a<n.dist)&&(n={island:i,landingPos:f,dist:a})}}return n?{island:n.island,landingPos:n.landingPos}:null}findNearbyWatchtower(e){for(const t of this.watchtowerPositions)if(e.distanceTo(t)<26)return t;return null}findNearbyNpc(e,t=5.5){for(const n of this.npcs)if(e.distanceTo(n.position)<=t)return n;return null}findNearbyShop(e,t=8.5){for(const n of this.shopPoints)if(e.distanceTo(n.position)<=t)return n;return null}findNearestGrappleAnchor(e,t=36){let n=null,i=t*t;for(const s of this.grappleAnchors){const r=e.distanceToSquared(s.position);r<i&&r>9&&(i=r,n=s)}return n}findNearbyUnlitShrine(e,t=7.2){for(const n of this.islands)if(!n.shrine.ignited&&e.distanceTo(n.shrine.position)<=t)return n.shrine;return null}igniteShrine(e){if(e.ignited)return;e.ignited=!0;const t=this.islands.find(i=>i.id===e.islandId);t&&(t.warpUnlocked=!0);const n=e.beamMesh.material;n.color.copy(H.runeCyan),n.opacity=.55,e.beamMesh.scale.set(1.35,1,1.35),e.crystalMesh.material.color.copy(H.runeCyan)}findNearbyClosedChest(e,t=4.8){for(const n of this.chests)if(!n.opened&&e.distanceTo(n.position)<=t)return n;return null}openChest(e){e.opened||(e.opened=!0,e.lidPivot.rotation.x=-Math.PI*.58,e.glowMesh.visible=!1)}sampleUpdraftLift(e){for(const t of this.updrafts){const n=e.x-t.position.x,i=e.z-t.position.z;if(n*n+i*i<=t.radius*t.radius){const s=e.y-t.position.y;if(s>=-1&&s<=t.height)return t.strength}}return 0}update(e,t){for(const n of this.beaconCrystals)n.rotation.y+=t*1.4,n.position.y+=Math.sin(e*2.8+n.position.x)*t*.22;for(const n of this.grappleAnchors)n.ringMesh.rotation.y+=t*1.9;for(const n of this.npcMarkers)n.rotation.y+=t*2.2,n.position.y=2.45+Math.sin(e*3.5)*.14;this.windmillRotor&&(this.windmillRotor.rotation.z-=t*.52),this.fountainWater&&(this.fountainWater.position.y=1.02+Math.sin(e*3.4)*.04);for(const n of this.villagers){const i=n.rig;if(i.patrolRadius>.1){const s=e*i.patrolSpeed+i.patrolPhase,r=i.basePos.x+Math.cos(s)*i.patrolRadius,a=i.basePos.z+Math.sin(s)*i.patrolRadius,l=-Math.sin(s),c=Math.cos(s),h=this.sampleGround(r,a),u=h.onLand?h.height:i.basePos.y;i.root.position.set(r,u,a),i.root.rotation.y=Math.atan2(l,c),n.npc.position.set(r,u,a);const d=Math.sin(e*5.2+i.patrolPhase)*.42;i.leftLeg.rotation.x=d,i.rightLeg.rotation.x=-d,i.leftArm.rotation.x=-d*.6,i.rightArm.rotation.x=d*.6}else{const s=Math.sin(e*2.2+i.patrolPhase)*.06;i.leftArm.rotation.x=s,i.rightArm.rotation.x=-s}}for(const n of this.updraftRings){const i=(e*.55+n.phase)%1;n.ring.position.y=n.baseY+i*n.height;const s=.8+Math.sin(i*Math.PI)*.35;n.ring.scale.set(s,1,s),n.ring.material.opacity=Math.sin(i*Math.PI)*.48}}buildIsland(e){const t={id:e.id,name:e.name,subtitle:e.subtitle,center:e.center,radius:e.radius,peakHeight:e.peakHeight,style:e.style,seed:e.seed,dockPosition:e.center.clone().add(e.dockOffset),disembarkPosition:e.center.clone().add(e.beachOffset),shrine:null,warpUnlocked:!1};t.disembarkPosition.y=Math.max(1.2,je(t,t.disembarkPosition.x,t.disembarkPosition.z)+.25);const n=d_(e.style,e.center),i=new J(b_(t),n);i.receiveShadow=!0,i.castShadow=!0,this.group.add(i);const s=je(t,e.center.x,e.center.z);let r=e.style==="basalt"?new S(e.center.x,s,e.center.z+28):new S(e.center.x,s,e.center.z);if(e.style==="arch"?(this.sunkenDungeon=new w_(e.center,s,this.audio,this.assets),this.group.add(this.sunkenDungeon.group),r=this.sunkenDungeon.beaconWorldPosition):r.y=je(t,r.x,r.z),t.shrine=this.createWindBeaconShrine(e.id,e.name,r),e.style==="atoll"){const a=new S(0,.25,40),l=uv(this.toonMaterial,16);l.position.copy(a),l.traverse(R=>{R instanceof J&&(R.castShadow=!0,R.receiveShadow=!0)}),this.group.add(l);const c=je(t,0,44);this.elevatedDecks.push({center:new S(0,0,34),halfWidth:2.35,halfDepth:10.4,topY:1.25,rampStartZ:39.5,rampEndZ:44.5,rampEndY:c});const h=je(t,0,62),u=y_(this.harborMats);u.group.position.set(0,h,62),this.fountainWater=u.waterSurface,this.group.add(u.group),this.colliders.add("windfall-fountain",0,62,4.75,h-1,h+5.2);const d=[["house-w1",-21,58,1.05,"red",1],["house-e1",21,58,-1.05,"blue",1.02],["house-w2",-25,82,.65,"blue",.96],["house-e2",24,84,-.7,"red",1],["house-upper",-18,114,.35,"red",.94]];for(const[R,A,E,C,y,w]of d){const I=je(t,A,E),k=__(this.harborMats,y,w);k.position.set(A,I,E),k.rotation.y=C,this.group.add(k),this.colliders.add(R,A,E,5.2*w,I-2,I+10.8*w)}const f=34,g=108,v=je(t,f,g),p=x_(this.harborMats);p.group.position.set(f,v,g),p.group.rotation.y=-.35,this.windmillRotor=p.sailRotor,this.group.add(p.group),this.colliders.add("great-windmill",f,g,5.8,v-2,v+26);const m=-15.5,x=45.5,M=je(t,m,x),_=M_(this.harborMats);_.position.set(m,M,x),_.rotation.y=.32,this.group.add(_),this.shopPoints.push({islandId:e.id,islandName:e.name,position:new S(m,M,x)}),this.colliders.add("harbor-market",m,x,4.4,M-1,M+5.8),this.addVillagerNpc("elder-maren","Elder Maren","#1E3F7A","#E8B838","#E2E6EE",new S(.4,1.25,38),Math.PI,1.04,0,0),this.addVillagerNpc("captain-brine","Captain Brine","#9B2B2B","#FFD147","#C8BEB0",new S(-12,je(t,-12,53),53),.5,1.05,3.2,.38),this.addVillagerNpc("scholar-tessa","Scholar Tessa","#2B7A78","#FFF5DC","#4A3122",new S(0,h,62),0,.96,7.6,.24),this.addVillagerNpc("pip-lookout","Pip the Lookout","#2F9E44","#FF9F1C","#E8B838",new S(24,je(t,24,98),98),-2.2,.8,2.8,.52),this.addVillagerNpc("fisher-otto","Fisherman Otto","#3A6EA5","#E67E22","#6C584C",new S(16,je(t,16,44),44),-2.6,1.02,0,0),this.addSculptedRuinArch(new S(-42,je(t,-42,114),114),.75,1.35),this.addTreasureChest(`${e.id}-grotto`,new S(-46,je(t,-46,122),122),220,"Smuggler's Relic (+220G)"),this.addSculptedPalms(t,24),this.addSculptedRuinArch(new S(0,je(t,0,88),88),0,1.25),this.addGrappleAnchor(`${e.id}-g1`,new S(26,v+12.5,102)),this.addGrappleAnchor(`${e.id}-g2`,new S(-14,s+2.4,130)),this.addWindUpdraft(new S(29,je(t,29,90),90),6.5,28,17),this.addTreasureChest(`${e.id}-chest`,new S(38,je(t,38,128),128),150,"Grandfather's Spyglass & +150G")}else e.style==="basalt"?([-2.5,-1.85,-1.15,-.45,.2].forEach((l,c)=>{const h=e.radius*(.64-c*.09),u=e.center.x+Math.cos(l)*h,d=e.center.z+Math.sin(l)*h;this.addGrappleAnchor(`${e.id}-g${c}`,new S(u,je(t,u,d)+3.8,d))}),this.addWindUpdraft(new S(e.center.x-44,je(t,e.center.x-44,e.center.z-32),e.center.z-32),7.2,42,19),this.addWindUpdraft(new S(e.center.x+36,je(t,e.center.x+36,e.center.z+20),e.center.z+20),6.8,38,18),this.addSculptedRuinArch(new S(e.center.x,s,e.center.z-26),.25,1.55),this.addTreasureChest(`${e.id}-chest`,new S(e.center.x+24,je(t,e.center.x+24,e.center.z-16),e.center.z-16),260,"Dragon Crest (+260G)")):(this.addSculptedPalms(t,14),this.addSculptedRuinArch(new S(e.center.x,s,e.center.z-22),0,1.55),this.addSculptedRuinArch(new S(e.center.x,je(t,e.center.x,e.center.z-46),e.center.z-46),0,1.75),this.addGrappleAnchor(`${e.id}-g1`,new S(e.center.x+16,s+2.8,e.center.z-28)),this.addGrappleAnchor(`${e.id}-g2`,new S(e.center.x-16,s+2.8,e.center.z-28)),this.addWindUpdraft(new S(e.center.x+28,je(t,e.center.x+28,e.center.z-34),e.center.z-34),6.5,28,18),this.addTreasureChest(`${e.id}-chest`,new S(e.center.x-32,je(t,e.center.x-32,e.center.z+20),e.center.z+20),220,"Tide Ruby (+220G)"));this.islands.push(t)}addVillagerNpc(e,t,n,i,s,r,a,l,c,h){const u=S_(n,i,s,l);u.root.position.copy(r),u.root.rotation.y=a;const d=new J(new St(.18,0),new Oe({color:H.surgeGold}));d.position.y=2.45,u.root.add(d),this.npcMarkers.push(d),this.group.add(u.root);const f={id:e,name:t,position:r.clone(),mesh:u.root};this.npcs.push(f),c<=.1&&this.colliders.add(`npc-${e}`,r.x,r.z,.56,r.y-.5,r.y+2.2),this.villagers.push({rig:{...u,basePos:r.clone(),patrolRadius:c,patrolPhase:Math.abs(r.x*.37+r.z*.19),patrolSpeed:h},npc:f})}buildPirateWatchtower(e,t){const i=[];for(const[c,h]of[[-4.5,-4.5],[4.5,-4.5],[-4.5,4.5],[4.5,4.5]]){const u=new Fe(.45,.58,16,7);u.translate(c,4,h),i.push(we(u,H.hullKeel))}const s=new Le(12.2,1.1,12.2);s.translate(0,10.2-.55,0),i.push(we(s,H.woodTower));const r=new Fe(.16,.2,8.5,7);r.translate(-4.6,10.2+4.2,-4.6),i.push(we(r,H.hullTrim));const a=new Rt(1.1,3.6,4);a.scale(.15,1,1),a.rotateZ(-Math.PI*.5),a.translate(-2.8,10.2+7.2,-4.6),i.push(we(a,H.sailCrimson));const l=new J(Vt(i),this.toonMaterial);l.position.set(e.x,0,e.z),l.castShadow=!0,l.receiveShadow=!0,this.group.add(l),this.elevatedDecks.push({center:e.clone(),halfWidth:6.1,halfDepth:6.1,topY:10.2}),this.addGrappleAnchor(`watchtower-g-${t}`,new S(e.x+5.6,10.2+2.6,e.z-5.2)),this.addTreasureChest(`watchtower-chest-${t}`,new S(e.x-2.2,10.2,e.z+2.2),240,"Pirate Hoard (+240G)")}createWindBeaconShrine(e,t,n){const i=new Ee;i.position.copy(n);const s=[],r=new Fe(3.4,3.8,.7,8);r.translate(0,.35,0);const a=new Fe(2.3,2.7,.7,8);a.translate(0,1,0);const l=new Fe(.9,1.4,4.2,6);l.translate(0,3.1,0),s.push(we(r,H.ruinStone),we(a,H.ruinStone),we(l,H.ruinStone));const c=new J(Vt(s),this.toonMaterial);c.castShadow=!0,c.receiveShadow=!0,i.add(c);const h=new J(new St(1.15,0),new Oe({color:H.surgeGold}));h.position.y=6.5,this.beaconCrystals.push(h);const u=new J(new Fe(.45,1.15,220,10,1,!0),new Oe({color:H.surgeGold,transparent:!0,opacity:.24,side:yt,depthWrite:!1}));return u.position.y=112,i.add(h,u),this.group.add(i),this.colliders.add(`shrine-${e}`,n.x,n.z,2.55,n.y-1,n.y+6),{islandId:e,islandName:t,position:n.clone(),ignited:!1,beamMesh:u,crystalMesh:h}}addGrappleAnchor(e,t){const n=new Ee;n.position.copy(t);const i=new J(we(new Fe(.24,.32,3.2,7),H.ruinStone),this.toonMaterial);i.position.y=-1.4,i.castShadow=!0;const s=new J(new $n(.92,.22,8,16),new Oe({color:H.surgeGold}));n.add(i,s),this.group.add(n),this.grappleAnchors.push({id:e,position:t.clone(),ringMesh:s})}addWindUpdraft(e,t,n,i){const s=new Ee;s.position.copy(e);for(let r=0;r<4;r++){const a=new $n(t*.72,.14,6,20);a.rotateX(Math.PI/2);const l=new J(a,new Oe({color:H.runeCyan,transparent:!0,opacity:.35,depthWrite:!1}));s.add(l),this.updraftRings.push({ring:l,baseY:.6,height:n,phase:r*.25})}this.group.add(s),this.updrafts.push({position:e.clone(),radius:t,height:n,strength:i,mesh:s})}addTreasureChest(e,t,n,i){const s=new Ee;s.position.copy(t);const r=new Ee,a=this.assets.createStaticProp("chest_gold",1.55,!1);if(a)s.add(a,r);else{const c=new J(we(new Le(1.75,.95,1.15),H.hullCedar),this.toonMaterial);c.position.y=.48,c.castShadow=!0,r.position.set(0,.96,-.58);const h=new Fe(.58,.58,1.78,8,1,!1,0,Math.PI);h.rotateZ(Math.PI*.5);const u=new J(we(h,H.sailCrimson),this.toonMaterial);u.position.set(0,0,.58),r.add(u),s.add(c,r)}const l=new J(new St(.42,0),new Oe({color:H.surgeGold,transparent:!0,opacity:.85}));l.position.y=2.15,s.add(l),this.group.add(s),this.chests.push({id:e,position:t.clone(),rewardGold:n,rewardLabel:i,opened:!1,lidPivot:r,glowMesh:l}),this.colliders.add(`chest-${e}`,t.x,t.z,.95,t.y-.5,t.y+1.6)}addSculptedRuinArch(e,t,n=1){const i=3.25*n,s=Math.cos(t),r=Math.sin(t);this.colliders.add(`arch-L-${e.x.toFixed(0)}-${e.z.toFixed(0)}`,e.x-s*i,e.z+r*i,.9*n,e.y-1,e.y+8*n),this.colliders.add(`arch-R-${e.x.toFixed(0)}-${e.z.toFixed(0)}`,e.x+s*i,e.z-r*i,.9*n,e.y-1,e.y+8*n);const a=[],l=new Fe(.68,.86,8.2,10);l.translate(-3.3,4,0);const c=new Fe(.68,.86,8.2,10);c.translate(3.3,4,0);const h=new Le(9,1.35,1.85);h.translate(0,8,0);const u=new Le(9.6,.52,2.2);u.translate(0,8.85,0),a.push(we(l,H.ruinStone),we(c,H.ruinStone),we(h,H.ruinStone),we(u,H.sailCream));const d=new J(Vt(a),this.harborMats.stoneMat);d.position.copy(e),d.rotation.y=t,d.scale.setScalar(n),d.castShadow=!0,d.receiveShadow=!0,this.group.add(d)}addSculptedPalms(e,t){for(let n=0;n<t;n++){const i=n/t*Math.PI*2+e.seed,s=e.radius*(.48+n%4*.11),r=e.center.x+Math.cos(i)*s,a=e.center.z+Math.sin(i)*s;if(e.id==="outset-cove"&&Math.abs(r)<28&&a<95||e.id==="sunken-arch"&&Math.hypot(r-e.center.x,a-e.center.z)<42)continue;const l=je(e,r,a);if(l<1.2)continue;const c=hv(this.toonMaterial,1.15+n%3*.28);c.position.set(r,l-.3,a),c.rotation.y=i,c.traverse(h=>{h instanceof J&&(h.castShadow=!0,h.receiveShadow=!0)}),this.group.add(c),this.colliders.add(`palm-${e.id}-${n}`,r,a,.52,l-1,l+9)}}}function je(o,e,t){const n=e-o.center.x,i=t-o.center.z,s=Math.hypot(n,i),r=Math.atan2(i,n),a=o.radius*(1+.08*Math.sin(r*3+o.seed)+.04*Math.cos(r*5-o.seed*1.7)),l=s/a;if(l>=1.18)return-5;if(l>=1)return-5*((l-1)/.18);const c=Math.max(0,1-l*l);let h=Math.pow(c,o.style==="basalt"?.72:1.05)*o.peakHeight;if(o.style==="basalt")if(l<.44)h=o.peakHeight*.84;else{const d=Math.floor(h/4.6),f=h%4.6/4.6;h=(d+ws(.66,.95,f))*4.6}else if(o.style==="arch"){const u=i<-12&&Math.abs(n)<18;if(l<.48)h=o.peakHeight*.74;else if(u)h=ws(.95,.46,l)*o.peakHeight*.74;else{const f=Math.floor(h/3.8),g=h%3.8/3.8;h=(f+ws(.56,.92,g))*3.8}}else{const u=ws(o.center.z-40,o.center.z-86,t),d=Math.pow(c,1.32)*o.peakHeight;if(h=de.lerp(d,Math.min(d,2.35),u*.88),l<.2){const f=ws(.2,.09,l);h=de.lerp(h,o.peakHeight*.9,f)}}return h+.45}function ws(o,e,t){const n=Math.max(0,Math.min(1,(t-o)/(e-o)));return n*n*(3-2*n)}function b_(o){const t=(o.radius+14)*2,n=new ci(t,t,84,84);n.rotateX(-Math.PI/2);const i=n.getAttribute("position");for(let s=0;s<i.count;s++){const r=i.getX(s)+o.center.x,a=i.getZ(s)+o.center.z;i.setXYZ(s,r,je(o,r,a),a)}return n.computeVertexNormals(),n}function Sc(o,e,t,n){return we(new Le(o,e,t),n)}class E_{constructor(e,t,n,i){P(this,"group",new Ee);P(this,"enemies",[]);P(this,"orbs",[]);P(this,"lockReticle");P(this,"hitSparks",[]);P(this,"smokePuffs",[]);this.toonMaterial=t,this.audio=n,this.assets=i;const s=new Cn(.95,1.25,4);this.lockReticle=new J(s,new Oe({color:H.surgeGold,side:yt,depthTest:!1})),this.lockReticle.visible=!1,this.group.add(this.lockReticle);for(const r of e.islands){if(r.style==="arch"){const c=r.center.x+18,h=r.center.z-34;this.spawnEnemy("charger",`${r.id}-scout`,new S(c,je(r,c,h),h));continue}const a=r.center.x-10,l=r.center.z-12;if(this.spawnEnemy("charger",`${r.id}-c1`,new S(a,je(r,a,l),l)),r.style!=="atoll"){const c=r.center.x+18,h=r.center.z-18;this.spawnEnemy("turret",`${r.id}-t1`,new S(c,je(r,c,h)+1.5,h));const u=r.center.x-18,d=r.center.z+18;this.spawnEnemy("turret",`${r.id}-t2`,new S(u,je(r,u,d)+1.5,d))}else{const c=r.center.x+14,h=r.center.z+10;this.spawnEnemy("turret",`${r.id}-t1`,new S(c,je(r,c,h)+1.4,h));const u=-41,d=117;this.spawnEnemy("charger",`${r.id}-grotto-guard`,new S(u,je(r,u,d),d))}}e.watchtowerPositions.forEach((r,a)=>{this.spawnEnemy("turret",`watchtower-t-${a}`,new S(r.x+1.5,11.7,r.z-1.5))})}spawnSanctumGuardians(e){e.forEach((t,n)=>{this.spawnEnemy(n===0?"charger":"turret",`sanctum-guardian-${n}`,t.clone())})}getSanctumGuardiansAlive(){return this.enemies.filter(e=>e.id.startsWith("sanctum-guardian-")&&e.alive).length}get targets(){return this.enemies}get defeatedCount(){return this.enemies.filter(e=>!e.alive).length}handleSwordStrike(e,t){for(const n of this.enemies){if(!n.alive)continue;const i=n.position.clone().sub(e.origin),s=Math.hypot(i.x,i.z),r=Math.abs(i.y);if(s>e.range+1.1||r>3.2)continue;const a=i.x/Math.max(.01,s),l=i.z/Math.max(.01,s);if(a*e.forward.x+l*e.forward.z<-.15&&s>1.4)continue;const h=e.damage*(n.staggered?1.5:1);this.damageEnemy(n,h,a*e.knockback,l*e.knockback,t,e.isFinisher||e.isCounter)}}hitEnemyByProjectile(e,t,n,i){for(const s of this.enemies)if(s.alive&&s.position.distanceTo(e)<=t+1.6)return this.damageEnemy(s,n,0,0,i,!0),!0;return!1}update(e,t,n,i,s,r){var a;e.isActive&&e.lockedTarget&&e.lockedTarget.alive?(this.lockReticle.visible=!0,this.lockReticle.position.copy(e.lockedTarget.position).add(new S(0,1.8,0)),this.lockReticle.lookAt(n.position),this.lockReticle.rotation.z=s*2.4):this.lockReticle.visible=!1;for(const l of this.enemies){if(!l.alive)continue;l.hitFlashTimer>0?(l.hitFlashTimer=Math.max(0,l.hitFlashTimer-i),l.root.scale.setScalar(1+Math.sin(l.hitFlashTimer*40)*.12)):l.root.scale.setScalar(1),l.actor&&(l.state==="stagger"?l.actor.play("hit"):l.state==="attack"?l.actor.play("attack"):l.state==="chase"?l.actor.play("run"):l.actor.play("idle"),l.actor.update(i)),(a=l.hpFillMesh.parent)==null||a.lookAt(n.position);const c=e.isActive?l.position.distanceTo(e.position):999;if(l.state==="stagger"){l.stateTimer-=i,l.root.rotation.z=Math.sin(s*24)*.25,l.telegraphMesh.visible=!1,l.stateTimer<=0&&(l.staggered=!1,l.state="idle",l.root.rotation.z=0),this.integrateEnemyGround(l,t,i);continue}l.kind==="charger"?this.updateCharger(l,e,t,c,i,s):this.updateTurret(l,e,c,i,s)}for(let l=this.orbs.length-1;l>=0;l--){const c=this.orbs[l];c.age+=i,c.pos.addScaledVector(c.vel,i),c.mesh.position.copy(c.pos);let h=c.age>4.5;if(!c.reflected&&e.isActive&&c.pos.distanceTo(e.position.clone().add(new S(0,1,0)))<1.65){const u=e.receiveIncomingAttack(c.pos,1);if(u==="parried"){c.reflected=!0;const d=c.owner.position.clone().add(new S(0,1.1,0)).sub(c.pos).normalize();c.vel.copy(d.multiplyScalar(28)),c.mesh.material.color.copy(H.runeCyan),c.age=0}else u==="hit"&&(this.spawnSparks(c.pos,H.orbMagenta,8),h=!0)}else c.reflected&&c.owner.alive&&c.pos.distanceTo(c.owner.position.clone().add(new S(0,1,0)))<2.2&&(this.damageEnemy(c.owner,6,0,0,r,!0),h=!0);h&&(this.group.remove(c.mesh),this.orbs.splice(l,1))}for(let l=this.hitSparks.length-1;l>=0;l--){const c=this.hitSparks[l];c.age+=i,c.mesh.position.addScaledVector(c.vel,i),c.vel.y-=16*i,c.mesh.scale.setScalar(Math.max(.01,1-c.age/.35)),c.age>=.35&&(this.group.remove(c.mesh),this.hitSparks.splice(l,1))}for(let l=this.smokePuffs.length-1;l>=0;l--){const c=this.smokePuffs[l];c.age+=i;const h=c.age/c.maxAge;c.mesh.position.addScaledVector(c.vel,i),c.vel.multiplyScalar(1-Math.min(1,i*4.5)),c.mesh.rotation.y+=i*3,c.mesh.rotation.x+=i*1.8;const u=h<.28?h/.28:Math.max(.01,1-(h-.28)/.72);c.mesh.scale.setScalar(c.baseScale*(.45+u*1.15)),c.mesh.material.opacity=Math.max(0,(1-h)*.92),c.age>=c.maxAge&&(this.group.remove(c.mesh),this.smokePuffs.splice(l,1))}}updateCharger(e,t,n,i,s,r){if(e.state==="idle")e.telegraphMesh.visible=!1,e.velocity.multiplyScalar(1-Math.min(1,s*6)),i<24&&(e.state="chase");else if(e.state==="chase")if(e.telegraphMesh.visible=!1,i>24*1.4)e.state="idle";else{const l=t.position.x-e.position.x,c=t.position.z-e.position.z;e.yawRad=Math.atan2(l,c),e.velocity.x=Math.sin(e.yawRad)*5.2,e.velocity.z=Math.cos(e.yawRad)*5.2,i<9.5&&(e.state="windup",e.stateTimer=.62,e.velocity.set(0,0,0))}else if(e.state==="windup"){const l=t.position.x-e.position.x,c=t.position.z-e.position.z;e.yawRad=Math.atan2(l,c),e.telegraphMesh.visible=!0;const h=1.15+Math.sin(r*28)*.25;e.telegraphMesh.scale.setScalar(h),e.stateTimer-=s,e.stateTimer<=0&&(e.state="attack",e.stateTimer=.45,e.telegraphMesh.visible=!1,e.velocity.x=Math.sin(e.yawRad)*16.5,e.velocity.z=Math.cos(e.yawRad)*16.5)}else if(e.state==="attack"){if(e.stateTimer-=s,i<2.25)if(t.receiveIncomingAttack(e.position,1)==="parried"){e.state="stagger",e.staggered=!0,e.stateTimer=2.6,e.velocity.x=-Math.sin(e.yawRad)*6,e.velocity.z=-Math.cos(e.yawRad)*6,this.spawnSparks(e.position.clone().add(new S(0,1.2,0)),H.surgeGold,12);return}else e.state="recover",e.stateTimer=.85;e.stateTimer<=0&&(e.state="recover",e.stateTimer=.75)}else e.state==="recover"&&(e.velocity.multiplyScalar(1-Math.min(1,s*6)),e.stateTimer-=s,e.stateTimer<=0&&(e.state="chase"));this.integrateEnemyGround(e,n,s)}updateTurret(e,t,n,i,s){if(e.root.position.y=e.homePos.y+Math.sin(s*2.5+e.homePos.x)*.28,e.position.y=e.root.position.y,!t.isActive||n>34){e.telegraphMesh.visible=!1,e.state="idle",e.root.rotation.y+=i*.8;return}const r=t.position.x-e.position.x,a=t.position.z-e.position.z;e.yawRad=Math.atan2(r,a),e.root.rotation.y=e.yawRad,e.state==="idle"||e.state==="recover"?(e.telegraphMesh.visible=!1,e.stateTimer-=i,e.stateTimer<=0&&(e.state="windup",e.stateTimer=.78)):e.state==="windup"&&(e.telegraphMesh.visible=!0,e.telegraphMesh.scale.set(1,1,Math.min(28,n)),e.stateTimer-=i,e.stateTimer<=0&&(e.telegraphMesh.visible=!1,this.fireOrb(e,t.position.clone().add(new S(0,1.1,0))),e.state="recover",e.stateTimer=2.2))}fireOrb(e,t){const n=e.position.clone().add(new S(0,1.3,0)),i=t.sub(n).normalize(),s=new J(new St(.52,1),new Oe({color:H.orbMagenta}));s.position.copy(n),this.group.add(s),this.orbs.push({mesh:s,pos:n,vel:i.multiplyScalar(17.5),reflected:!1,owner:e,age:0})}integrateEnemyGround(e,t,n){e.position.x+=e.velocity.x*n,e.position.z+=e.velocity.z*n,t.resolveActorCollision(e.position,e.velocity,.72,2.1);for(const s of this.enemies)s!==e&&s.alive&&yh(e.position,e.velocity,.65,s.position,.65);const i=t.sampleGround(e.position.x,e.position.z);if(i.onLand)e.position.y=i.height;else{const s=e.homePos.x-e.position.x,r=e.homePos.z-e.position.z,a=Math.hypot(s,r)||1;e.position.x+=s/a*1.5,e.position.z+=r/a*1.5,e.velocity.set(0,0,0)}e.root.position.copy(e.position),e.root.rotation.y=e.yawRad}damageEnemy(e,t,n,i,s,r){e.hp=Math.max(0,e.hp-t),e.hitFlashTimer=.22,e.velocity.x+=n,e.velocity.z+=i,this.audio.playHitImpact(r);const a=e.position.clone().add(new S(0,1.35,0));this.spawnSparks(a,r?H.surgeGold:H.runeCyan,r?12:7);const l=e.hp/e.maxHp;e.hpFillMesh.scale.x=Math.max(.001,l),e.hp<=0?(e.alive=!1,e.root.visible=!1,this.spawnSparks(a,H.surgeGold,16),this.spawnDeathSmokePoof(a),s({killed:!0,enemyKind:e.kind,heavy:!0,damage:t,position:e.position.clone()})):s({killed:!1,enemyKind:e.kind,heavy:r,damage:t,position:e.position.clone()})}spawnDeathSmokePoof(e){const t=new an(.58,1),n=[new j("#4B2878"),new j("#8E44AD"),H.sailCream,H.surgeGold];for(let i=0;i<10;i++){const s=i/10*Math.PI*2+Math.random()*.35,r=n[i%n.length],a=new J(t,new Oe({color:r,transparent:!0,opacity:.92,depthWrite:!1}));a.position.copy(e).add(new S(Math.cos(s)*.3,(Math.random()-.3)*.6,Math.sin(s)*.3)),this.group.add(a),this.smokePuffs.push({mesh:a,vel:new S(Math.cos(s)*(2.6+Math.random()*2.2),1.8+Math.random()*2.4,Math.sin(s)*(2.6+Math.random()*2.2)),age:0,maxAge:.56+Math.random()*.18,baseScale:.72+Math.random()*.55})}}spawnSparks(e,t,n){const i=new St(.18,0),s=new Oe({color:t});for(let r=0;r<n;r++){const a=new J(i,s);a.position.copy(e),this.group.add(a),this.hitSparks.push({mesh:a,vel:new S((Math.random()-.5)*11,3+Math.random()*7,(Math.random()-.5)*11),age:0})}}spawnEnemy(e,t,n){const i=new Ee;i.position.copy(n);let s,r=null;if(e==="charger"){if(r=this.assets.createAnimatedActor("enemy_charger",2.2),r)i.add(r.root);else{const h=we(new an(.95,1),H.enemyCarapace);h.translate(0,.9,0),i.add(new J(h,this.toonMaterial))}s=new J(new Cn(1.15,1.75,16),new Oe({color:H.enemyTelegraph,side:yt,transparent:!0,opacity:.85})),s.rotation.x=-Math.PI/2,s.position.y=.12,s.visible=!1,i.add(s)}else{if(r=this.assets.createAnimatedActor("enemy_mage",2.25),r)i.add(r.root);else{const u=we(new St(1.15,0),H.basaltDark);u.translate(0,1.35,0),i.add(new J(Vt([u]),this.toonMaterial))}const h=new Le(.14,.14,1);h.translate(0,0,.5),s=new J(h,new Oe({color:H.orbMagenta,transparent:!0,opacity:.85})),s.position.set(0,1.35,.5),s.visible=!1,i.add(s)}const a=new Ee;a.position.set(0,e==="charger"?2.4:3.1,0);const l=new J(new ci(1.8,.22),new Oe({color:"#102442",side:yt})),c=new J(new ci(1.72,.14),new Oe({color:"#FF4B4B",side:yt}));c.position.z=.02,a.add(l,c),i.add(a),this.group.add(i),this.enemies.push({id:t,kind:e,position:n.clone(),homePos:n.clone(),velocity:new S,yawRad:0,hp:e==="charger"?6:5,maxHp:e==="charger"?6:5,alive:!0,staggered:!1,state:"idle",stateTimer:1,hitFlashTimer:0,root:i,actor:r,telegraphMesh:s,hpFillMesh:c})}}class A_{constructor(e){P(this,"group",new Ee);P(this,"breakables",[]);P(this,"debris",[]);P(this,"grassUniforms",null);this.audio=e}buildForIslands(e,t){this.buildSwayingGrassAndFlowers(e);const n=e[0];if(n){this.buildOutsetVillageDetails(n,t);const i=[[-6.2,46.5,"pot"],[-7.3,47.4,"pot"],[5.8,46.5,"pot"],[7,47.5,"bush"],[-11.5,56,"pot"],[11.8,57,"pot"],[-9.2,66,"bush"],[9.4,67,"pot"],[-6,74,"pot"],[6.5,75,"bush"],[-14.5,62,"pot"],[15.2,63,"bush"]];for(const[s,r,a]of i){const l=je(n,s,r);this.spawnBreakable(a,new S(s,l,r))}}for(const i of e){const s=i.style==="atoll"?10:6;for(let r=0;r<s;r++){const a=r/s*Math.PI*2+i.seed*.7,l=i.radius*(i.style==="atoll"?.34+r%3*.14:.46+r%2*.12),c=i.center.x+Math.cos(a)*l,h=i.center.z+Math.sin(a)*l;if(i.style==="atoll"&&Math.abs(c)<4&&h<50)continue;const u=je(i,c,h);u<1.2||this.spawnBreakable(r%2===0?"pot":"bush",new S(c,u,h))}}}spawnBreakable(e,t){const n=new Ee;n.position.copy(t);const i=new Dr({vertexColors:!0,gradientMap:Th()});if(e==="pot"){const s=[],r=new pn(.46,9,7);r.scale(1,1.15,1),r.translate(0,.48,0);const a=new Fe(.28,.34,.25,9);a.translate(0,.96,0);const l=new $n(.29,.06,6,12);l.rotateX(Math.PI/2),l.translate(0,1.08,0);const c=new Fe(.47,.47,.14,9);c.translate(0,.56,0),s.push(we(r,new j("#C96C3E")),we(a,new j("#B35B30")),we(l,new j("#E38B59")),we(c,H.sailCream));const h=new J(Vt(s),i);h.castShadow=!0,h.receiveShadow=!0,n.add(h)}else{const s=[],r=new an(.62,1);r.scale(1.15,.85,1.15),r.translate(0,.45,0);const a=new an(.42,0);a.translate(.32,.62,.18);const l=new an(.4,0);l.translate(-.28,.58,-.2),s.push(we(r,new j("#2CA84F")),we(a,H.grassBright),we(l,H.grassLush));const c=new J(Vt(s),i);c.castShadow=!0,c.receiveShadow=!0,n.add(c)}this.group.add(n),this.breakables.push({kind:e,position:t.clone(),mesh:n,broken:!1})}handleSwordStrike(e,t){for(const n of this.breakables)n.broken||Math.hypot(n.position.x-e.origin.x,n.position.z-e.origin.z)>e.range+.9||Math.abs(n.position.y-e.origin.y)>2.4||(n.broken=!0,n.mesh.visible=!1,this.audio.playHitImpact(!1),this.spawnDebris(n.position,n.kind),t(n.position.clone(),n.kind))}update(e,t,n){this.grassUniforms&&(this.grassUniforms.uTime.value=t,this.grassUniforms.uWindDir.value.set(e.direction.x,e.direction.z));for(let i=this.debris.length-1;i>=0;i--){const s=this.debris[i];s.age+=n,s.vel.y-=18*n,s.mesh.position.addScaledVector(s.vel,n),s.mesh.rotation.x+=s.rotVel.x*n,s.mesh.rotation.y+=s.rotVel.y*n,s.mesh.scale.setScalar(Math.max(.01,1-s.age/.55)),s.age>=.55&&(this.group.remove(s.mesh),this.debris.splice(i,1))}}spawnDebris(e,t){const n=t==="pot"?new j("#D17242"):H.grassBright,i=t==="pot"?new Va(.18,0):new St(.16,0),s=new Oe({color:n});for(let r=0;r<9;r++){const a=new J(i,s);a.position.copy(e).add(new S((Math.random()-.5)*.4,.5+Math.random()*.3,(Math.random()-.5)*.4)),this.group.add(a),this.debris.push({mesh:a,vel:new S((Math.random()-.5)*8,3.5+Math.random()*4.5,(Math.random()-.5)*8),rotVel:new S(Math.random()*10,Math.random()*10,Math.random()*10),age:0})}}buildSwayingGrassAndFlowers(e){const t=[];for(const[f,g,v,p,m]of[[0,0,0,.14,.72],[-.14,.08,2.1,.22,.58],[.14,-.06,-2,.2,.64]]){const x=new Rt(.085,m,3);x.translate(0,m*.5,0),x.rotateZ(p),x.rotateY(v),x.translate(f,0,g),t.push(we(x,H.grassBright))}const n=Vt(t),i={uTime:{value:0},uWindDir:{value:new pe(1,0)}};this.grassUniforms=i;const s=new xt({vertexColors:!0,roughness:.85,metalness:0});s.onBeforeCompile=f=>{f.uniforms.uTime=i.uTime,f.uniforms.uWindDir=i.uWindDir,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
           uniform float uTime;
           uniform vec2 uWindDir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
           vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
           float swayAmt = smoothstep(0.05, 0.65, position.y);
           float gust = sin(uTime * 3.1 + instWorld.x * 0.22 + instWorld.z * 0.18) * 0.20 + 0.10;
           transformed.x += uWindDir.x * gust * swayAmt;
           transformed.z += uWindDir.y * gust * swayAmt;`)};const r=[],a=[],l=new bt;let c=4242;const h=()=>(c=c*16807%2147483647,(c-1)/2147483646),u=[H.surgeGold,new j("#FFF6D6"),new j("#FF7A7A"),new j("#7CE8FF")];for(const f of e){const g=f.style==="atoll"?1200:f.style==="arch"?750:480;for(let v=0;v<g*2&&r.length<2800;v++){const p=h()*Math.PI*2,m=Math.sqrt(h())*f.radius*.86,x=f.center.x+Math.cos(p)*m,M=f.center.z+Math.sin(p)*m;if(f.style==="atoll"){if(Math.hypot(x,M-62)<16.5)continue;const C=Math.sin((M-36)*.042)*5;if(Math.abs(x-C)<4.5&&M>34&&M<120)continue}if(f.style==="arch"&&Math.hypot(x-f.center.x,M-f.center.z)<28)continue;const _=je(f,x,M);if(_<2.85)continue;const R=Math.abs(je(f,x+.8,M)-_),A=Math.abs(je(f,x,M+.8)-_);if(R>.72||A>.72)continue;l.position.set(x,_-.04,M),l.rotation.set(0,h()*Math.PI*2,0);const E=.85+h()*.8;l.scale.set(E,E*(.85+h()*.55),E),l.updateMatrix(),r.push(l.matrix.clone()),f.style!=="basalt"&&h()<.16&&a.push({pos:new S(x,_+.22,M),col:u[Math.floor(h()*u.length)]})}}const d=new ga(n,s,r.length);if(d.receiveShadow=!0,r.forEach((f,g)=>d.setMatrixAt(g,f)),d.instanceMatrix.needsUpdate=!0,this.group.add(d),a.length>0){const f=new Pr(.16,0),g=new Oe({color:"#FFFFFF"}),v=new ga(f,g,a.length);a.forEach((p,m)=>{l.position.copy(p.pos),l.rotation.set(0,m*.7,0),l.scale.set(1.2,.55,1.2),l.updateMatrix(),v.setMatrixAt(m,l.matrix),v.setColorAt(m,p.col)}),v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),this.group.add(v)}}buildOutsetVillageDetails(e,t){const n=[[-4.8,43],[4.8,43],[-11.5,52],[11.5,52],[-11.5,72],[11.5,72],[-6.2,92],[6.2,92]];for(const[s,r]of n){const a=je(e,s,r),l=new Ee;l.position.set(s,a,r);const c=we(new Fe(.11,.14,3,6),H.hullKeel);c.translate(0,1.5,0);const h=we(new Le(.85,.12,.12),H.hullCedar);h.translate(.32,2.85,0);const u=new J(Vt([c,h]),t);u.castShadow=!0,u.receiveShadow=!0;const d=new J(new St(.26,0),new Oe({color:H.surgeGold}));d.position.set(.68,2.55,0),l.add(u,d),l.rotation.y=s<0?0:Math.PI,this.group.add(l)}const i=new xt({color:"#7D8288",roughness:.92,metalness:.02});for(const[s,r,a]of[[-32,44,3.6],[34,46,4.2],[-48,86,4.8],[46,82,4],[-38,128,4.5],[42,134,4.2]]){const l=je(e,s,r),c=we(new Pr(a,0),H.rockSlate);c.scale(1.25,.78,1.05);const h=new J(c,i);h.position.set(s,l+a*.25,r),h.rotation.set(.2,s*.3,.1),h.castShadow=!0,h.receiveShadow=!0,this.group.add(h)}}}class C_{constructor(e){P(this,"group",new Ee);P(this,"items",[]);P(this,"rupeeGeom");P(this,"heartGeom");this.audio=e;const t=new St(.32,0);t.scale(.68,1.45,.42),this.rupeeGeom=t;const n=new St(.3,1);n.scale(1.05,.95,.55),this.heartGeom=n}get activeCount(){return this.items.length}spawnEnemyLoot(e,t,n){const i=t?4:3;for(let s=0;s<i;s++){const r=s===0&&t?"rupee_gold":s===0?"rupee_blue":"rupee_green";this.spawnOne(r,e,s,i)}(n||Math.random()<.55)&&this.spawnOne("heart",e,i,i+1)}spawnChestShower(e){const t=["rupee_gold","rupee_blue","rupee_blue","rupee_green","heart"];t.forEach((n,i)=>this.spawnOne(n,e,i,t.length))}spawnPotDrop(e,t){t&&Math.random()<.45?this.spawnOne("heart",e,0,1):this.spawnOne(Math.random()<.25?"rupee_blue":"rupee_green",e,0,1)}spawnOne(e,t,n,i){const s=new Ee,r=e==="rupee_gold"?H.surgeGold:e==="rupee_blue"?H.runeCyan:e==="rupee_green"?new j("#35E86A"):new j("#FF4262"),a=new J(e==="heart"?this.heartGeom:this.rupeeGeom,new Oe({color:r})),l=new J(new Cn(.34,.46,12),new Oe({color:r,side:yt,transparent:!0,opacity:.55,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=-.35,s.add(a,l);const c=t.clone().add(new S(0,1.15,0));s.position.copy(c),this.group.add(s);const h=n/Math.max(1,i)*Math.PI*2+Math.random()*.55,u=3.2+Math.random()*2.4,d=new S(Math.cos(h)*u,6.2+Math.random()*2.5,Math.sin(h)*u),f=e==="rupee_gold"?50:e==="rupee_blue"?25:e==="rupee_green"?10:1;this.items.push({kind:e,value:f,mesh:s,pos:c,vel:d,age:0,bounces:0})}update(e,t,n,i,s,r){for(let a=this.items.length-1;a>=0;a--){const l=this.items[a];if(l.age+=i,l.mesh.rotation.y+=i*3.4,t&&l.age>.28){const f=e.clone().add(new S(0,1,0)).sub(l.pos),g=f.length();if(g<1.3){l.kind==="heart"?this.audio.playCrosswindChime():this.audio.playCrosswindChime(),r({kind:l.kind,value:l.value,worldPos:l.pos.clone()}),this.group.remove(l.mesh),this.items.splice(a,1);continue}if(g<5.2){f.normalize();const v=de.lerp(18,8,g/5.2);l.vel.lerp(f.multiplyScalar(v),Math.min(1,i*10))}}l.vel.y-=19.5*i,l.pos.addScaledVector(l.vel,i);const c=n.sampleGround(l.pos.x,l.pos.z),h=c.onLand?c.height+.55:.45;l.pos.y<=h&&(l.pos.y=h,Math.abs(l.vel.y)>1.8&&l.bounces<3?(l.vel.y=-l.vel.y*.48,l.vel.x*=.65,l.vel.z*=.65,l.bounces++):(l.vel.y=0,l.vel.x*=1-Math.min(1,i*8),l.vel.z*=1-Math.min(1,i*8)));const u=l.bounces>=2?Math.sin(s*4.5+a)*.1:0;l.mesh.position.set(l.pos.x,l.pos.y+u,l.pos.z),l.age>18&&(l.mesh.visible=Math.floor(s*16)%2===0),l.age>22&&(this.group.remove(l.mesh),this.items.splice(a,1))}}}class R_{constructor(e,t=[]){P(this,"mesh");P(this,"material");P(this,"snapStep",yn.innerCellSize);this.sampler=e;const n=P_(yn.gridResolution,yn.innerCellSize,yn.horizonExtent),i=[];for(let s=0;s<4;s++)i.push(t[s]?t[s].clone():new rt(9999,9999,1,0));this.material=new Nt({uniforms:{uWaveA:{value:this.sampler.waveAUniforms},uWaveB:{value:this.sampler.waveBUniforms},uIslandCoasts:{value:i},uTime:{value:0},uSunDir:{value:Us.clone()},uDeepColor:{value:new j("#0E5EC2")},uMidColor:{value:new j("#1892E3")},uShallowColor:{value:new j("#2EE0D2")},uFoamColor:{value:H.oceanFoam.clone()},uSpecColor:{value:H.sunWarm.clone()},uFogColor:{value:H.fogTint.clone()},uFogNear:{value:yn.fogNear},uFogFar:{value:yn.fogFar}},vertexShader:`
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
      `}),this.mesh=new J(n,this.material),this.mesh.frustumCulled=!1}setIslandCoasts(e){const t=this.material.uniforms.uIslandCoasts.value;for(let n=0;n<4;n++)e[n]?t[n].copy(e[n]):t[n].set(9999,9999,1,0)}update(e,t,n,i,s){this.material.uniforms.uTime.value=e,n&&this.material.uniforms.uSunDir.value.copy(n),i&&this.material.uniforms.uSpecColor.value.copy(i),s&&this.material.uniforms.uFogColor.value.copy(s),this.mesh.position.set(Math.round(t.x/this.snapStep)*this.snapStep,0,Math.round(t.z/this.snapStep)*this.snapStep)}}function P_(o,e,t){const n=o+1,i=n*n,s=new Float32Array(i*3),r=o/2,a=r*e*.72,l=Math.max(t-a,a),c=g=>{const v=Math.abs(g),p=Math.sign(g),m=.72;if(v<=m){const M=v/m*a;return p*Math.round(M/e)*e}const x=(v-m)/(1-m);return p*(a+l*x*x*x)};let h=0;for(let g=0;g<n;g++){const v=c((g-r)/r);for(let p=0;p<n;p++){const m=c((p-r)/r);s[h++]=m,s[h++]=0,s[h++]=v}}const u=new Uint32Array(o*o*6);let d=0;for(let g=0;g<o;g++)for(let v=0;v<o;v++){const p=g*n+v,m=p+1,x=p+n,M=x+1;u[d++]=p,u[d++]=x,u[d++]=m,u[d++]=m,u[d++]=x,u[d++]=M}const f=new Ct;return f.setAttribute("position",new wt(s,3)),f.setIndex(new wt(u,1)),f}const D_=9.81,I_=Math.PI*2;class L_{constructor(e=yn.waves){P(this,"packed");P(this,"waveAUniforms");P(this,"waveBUniforms");P(this,"time",0);this.packed=e.map(t=>{const n=t.dirDeg*Math.PI/180,i=Math.cos(n),s=Math.sin(n),r=I_/Math.max(1,t.wavelength),a=Math.sqrt(D_/r)*t.speed;return{dirX:i,dirZ:s,steepness:t.steepness,wavelength:t.wavelength,amplitude:t.amplitude,speed:t.speed,k:r,c:a}}),this.waveAUniforms=this.packed.map(t=>new rt(t.dirX,t.dirZ,t.steepness,t.wavelength)),this.waveBUniforms=this.packed.map(t=>new rt(t.amplitude,t.speed,0,0))}sample(e,t,n=this.time){let i=e,s=t;for(let M=0;M<2;M++){let _=0,R=0;for(let A=0;A<this.packed.length;A++){const E=this.packed[A],C=E.k*(E.dirX*i+E.dirZ*s-E.c*n),y=E.amplitude*E.steepness*Math.cos(C);_+=E.dirX*y,R+=E.dirZ*y}i=e-_,s=t-R}let r=0,a=1,l=0,c=0,h=0,u=0,d=1,f=0,g=1e-4;for(let M=0;M<this.packed.length;M++){const _=this.packed[M],R=_.k*(_.dirX*i+_.dirZ*s-_.c*n),A=Math.cos(R),E=Math.sin(R),C=_.k*_.amplitude,y=C*_.steepness;r+=_.amplitude*E,a-=_.dirX*_.dirX*y*E,l+=_.dirX*C*A,c-=_.dirX*_.dirZ*y*E,h-=_.dirX*_.dirZ*y*E,u+=_.dirZ*C*A,d-=_.dirZ*_.dirZ*y*E,f+=Math.max(0,E)*_.steepness,g+=_.steepness}const v=u*c-d*l,p=d*a-h*c,m=h*l-u*a,x=1/Math.max(1e-5,Math.hypot(v,p,m));return{height:r,normal:new S(v*x,p*x,m*x),crestFactor:Math.max(0,Math.min(1,f/g))}}}class F_{constructor(e=9){P(this,"group",new Ee);P(this,"gulls",[]);const t=new Oe({color:H.oceanFoam}),n=new Oe({color:H.outlineInk}),i=new Oe({color:H.surgeGold});for(let s=0;s<e;s++){const r=new Ee,a=new J(new Le(.22,.16,.72),t),l=new J(new Le(.1,.08,.26),i);l.position.set(0,-.01,.44);const c=new Le(.88,.05,.28);c.translate(.44,0,0);const h=new J(c,t);h.position.set(.08,.04,.05);const u=new J(new Le(.24,.055,.24),n);u.position.set(.82,0,0),h.add(u);const d=new Le(.88,.05,.28);d.translate(-.44,0,0);const f=new J(d,t);f.position.set(-.08,.04,.05);const g=new J(new Le(.24,.055,.24),n);g.position.set(-.82,0,0),f.add(g),r.add(a,l,f,h),this.group.add(r),this.gulls.push({group:r,wingL:f,wingR:h,orbitAngle:s/e*Math.PI*2,orbitRadius:16+s%4*9,heightOffset:10+s%3*4.5,speed:.42+s%3*.14,flapPhase:s*1.3})}}update(e,t,n){for(const i of this.gulls){i.orbitAngle+=i.speed*n;const s=e.x+Math.cos(i.orbitAngle)*i.orbitRadius,r=e.z+Math.sin(i.orbitAngle)*i.orbitRadius,a=i.heightOffset+Math.sin(t*1.4+i.flapPhase)*2.2;i.group.position.set(s,a,r),i.group.rotation.y=-i.orbitAngle,i.group.rotation.z=.22;const l=Math.sin(t*7.2+i.flapPhase)*.42;i.wingR.rotation.z=l,i.wingL.rotation.z=-l}}}class N_{constructor(e,t){P(this,"group",new Ee);P(this,"treasureSites",[]);P(this,"cannonballs",[]);P(this,"cannonCooldown",0);P(this,"sonarRing");P(this,"sonarActive",!1);P(this,"sonarRadius",0);P(this,"sonarOrigin",new S);P(this,"serpentHeadPos",new S(12,0,290));P(this,"serpentHp",12);P(this,"serpentMaxHp",12);P(this,"serpentAlive",!0);P(this,"serpentCenter",new S(12,0,295));P(this,"serpentAngle",0);P(this,"serpentFlashTimer",0);P(this,"serpentSegments",[]);P(this,"cannonDamage",2);this.toonMaterial=e,this.audio=t;const n=new Cn(.92,1,48);n.rotateX(-Math.PI/2),this.sonarRing=new J(n,new Oe({color:H.runeCyan,side:yt,transparent:!0,opacity:0,depthWrite:!1})),this.sonarRing.visible=!1,this.group.add(this.sonarRing),[[-42,62,120],[98,120,150],[82,235,180],[-112,165,160],[14,245,220],[180,-30,175],[155,-210,210],[-120,-140,190],[-80,-275,230],[-260,60,200],[-60,360,260],[275,130,240]].forEach(([s,r,a],l)=>{const c=new J(new Cn(2.6,3.8,24),new Oe({color:H.surgeGold,side:yt,transparent:!0,opacity:.78,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(s,.2,r),c.visible=l===0;const h=new J(new Fe(.55,1.3,38,10,1,!0),new Oe({color:H.surgeGold,transparent:!0,opacity:.32,side:yt,depthWrite:!1}));h.position.set(s,19,r),h.visible=l===0,this.group.add(c,h),this.treasureSites.push({id:`salvage-${l}`,position:new S(s,0,r),revealed:l===0,salvaged:!1,rewardGold:a,ringMesh:c,pillarMesh:h})});for(let s=0;s<12;s++){const r=new Ee,a=[],l=s===0?1.85:Math.max(.55,1.65-s*.1),c=new an(l,1);c.scale(.95,.88,1.55),a.push(we(c,s%2===0?H.serpentTeal:H.serpentBelly));const h=new Rt(l*.42,l*1.45,4);if(h.scale(.28,1,1.15),h.rotateX(-.35),h.translate(0,l*1.12,-.15),a.push(we(h,H.serpentSpine)),s===0){const u=new Rt(1.35,3.2,7);u.rotateX(Math.PI*.5),u.translate(0,-.1,2.3),a.push(we(u,H.serpentTeal));for(const f of[-1,1]){const g=new Rt(.32,2.8,6);g.rotateX(-.55),g.rotateZ(-f*.35),g.translate(f*1.15,1.85,-.35),a.push(we(g,H.surgeGold))}const d=new J(new Le(2.4,.48,.35),new Oe({color:H.surgeGold}));d.position.set(0,.52,1.85),r.add(d)}r.add(new J(Vt(a),this.toonMaterial)),this.group.add(r),this.serpentSegments.push(r)}}triggerSonarPing(e){this.sonarActive=!0,this.sonarRadius=3,this.sonarOrigin.set(e.x,.35,e.z),this.sonarRing.visible=!0,this.sonarRing.position.copy(this.sonarOrigin),this.audio.playSonarPing();let t=0;for(const n of this.treasureSites)!n.salvaged&&!n.revealed&&n.position.distanceTo(this.sonarOrigin)<=185&&(n.revealed=!0,n.ringMesh.visible=!0,n.pillarMesh.visible=!0,t++);return t}findSalvageCandidate(e){for(const t of this.treasureSites)if(!t.salvaged&&t.revealed&&Math.hypot(e.x-t.position.x,e.z-t.position.z)<=15)return t;return null}salvageSite(e){e.salvaged||(e.salvaged=!0,e.ringMesh.visible=!1,e.pillarMesh.visible=!1,this.audio.playTreasureFanfare())}setSerpentDefeated(){this.serpentAlive=!1,this.serpentHp=0,this.serpentSegments.forEach(e=>e.visible=!1)}fireBoatCannon(e,t,n){if(this.cannonCooldown>0)return!1;this.cannonCooldown=.48;const i=e.clone().add(new S(t.x*2.8,1.6,t.z*2.8)),s=new J(new an(.45,1),new Oe({color:H.surgeGold}));s.position.copy(i),this.group.add(s);const r=new S(t.x*52+n.x*.45,8.5,t.z*52+n.z*.45);return this.cannonballs.push({mesh:s,pos:i,vel:r,age:0}),this.audio.playCannonFire(),!0}update(e,t,n,i,s){if(this.cannonCooldown>0&&(this.cannonCooldown=Math.max(0,this.cannonCooldown-n)),this.sonarActive){this.sonarRadius+=n*95;const r=this.sonarRadius/185;this.sonarRing.scale.setScalar(this.sonarRadius),this.sonarRing.position.y=t.sample(this.sonarOrigin.x,this.sonarOrigin.z).height+.35,this.sonarRing.material.opacity=Math.max(0,(1-r)*.72),r>=1&&(this.sonarActive=!1,this.sonarRing.visible=!1)}for(const r of this.treasureSites){if(r.salvaged||!r.revealed)continue;const a=t.sample(r.position.x,r.position.z).height;r.ringMesh.position.y=a+.16;const l=1+Math.sin(i*4+r.position.x)*.12;r.ringMesh.scale.setScalar(l)}if(this.serpentAlive){this.serpentAngle+=n*.42,this.serpentFlashTimer>0&&(this.serpentFlashTimer=Math.max(0,this.serpentFlashTimer-n));const r=54;for(let a=0;a<this.serpentSegments.length;a++){const l=this.serpentSegments[a],c=this.serpentAngle-a*.085,h=this.serpentCenter.x+Math.cos(c)*r,u=this.serpentCenter.z+Math.sin(c)*r,d=t.sample(h,u).height,f=Math.sin(i*2.8-a*.55)*4.4+(a===0?1.8:.4);l.position.set(h,d+f,u);const g=c+.05,v=this.serpentCenter.x+Math.cos(g)*r,p=this.serpentCenter.z+Math.sin(g)*r;l.rotation.y=Math.atan2(v-h,p-u),this.serpentFlashTimer>0?l.scale.setScalar(1+Math.sin(this.serpentFlashTimer*45)*.18):l.scale.setScalar(1),a===0&&this.serpentHeadPos.copy(l.position)}}for(let r=this.cannonballs.length-1;r>=0;r--){const a=this.cannonballs[r];a.age+=n,a.vel.y-=17.5*n,a.pos.addScaledVector(a.vel,n),a.mesh.position.copy(a.pos);let l=a.age>3.6;if(this.serpentAlive){for(let h=0;h<this.serpentSegments.length;h++)if(a.pos.distanceTo(this.serpentSegments[h].position)<4){this.serpentHp=Math.max(0,this.serpentHp-this.cannonDamage),this.serpentFlashTimer=.28,this.audio.playHitImpact(!0);const u=this.serpentHp<=0;u&&(this.serpentAlive=!1,this.serpentSegments.forEach(d=>d.visible=!1),this.audio.playTreasureFanfare()),s.onSerpentHit(u),l=!0;break}}!l&&s.onCannonHitEnemy(a.pos)&&(l=!0);const c=t.sample(a.pos.x,a.pos.z).height;!l&&a.pos.y<=c&&(s.onCannonSplash(a.pos),a.pos.distanceTo(e)<90&&this.audio.playSplash(.5),l=!0),l&&(this.group.remove(a.mesh),this.cannonballs.splice(r,1))}}}class U_{constructor(){P(this,"mesh");P(this,"domeMaterial");P(this,"cloudGroup",new Ee);P(this,"cloudMats",[]);P(this,"sunDir",Us.clone());P(this,"sunColor",H.sunWarm.clone());P(this,"fogColor",H.fogTint.clone());P(this,"timeOfDay",.16);P(this,"dayZenith",new j("#1B7BF0"));P(this,"dayHorizon",new j("#ADEBFF"));P(this,"sunsetZenith",new j("#2B3F7E"));P(this,"sunsetHorizon",new j("#FFA266"));P(this,"nightZenith",new j("#091633"));P(this,"nightHorizon",new j("#1E4175"));P(this,"curZenith",new j);P(this,"curHorizon",new j);P(this,"curCloud",new j("#FFFFFF"));this.mesh=new Ee;const e=new pn(1050,32,20);this.domeMaterial=new Nt({side:Yt,depthWrite:!1,uniforms:{uTime:{value:0},uZenith:{value:this.dayZenith.clone()},uHorizon:{value:this.dayHorizon.clone()},uGround:{value:H.skyGround.clone()},uSunColor:{value:H.sunWarm.clone()},uSunDir:{value:Us.clone()},uNightAmount:{value:0}},vertexShader:`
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
      `});const t=new J(e,this.domeMaterial);t.frustumCulled=!1,this.mesh.add(t);const n=new an(1,1),i=16;for(let s=0;s<i;s++){const r=new Oe({color:"#FFFFFF",transparent:!0,opacity:.92,depthWrite:!1});this.cloudMats.push(r);const a=new Ee,l=s/i*Math.PI*2,c=460+s%3*85,h=105+s%4*28;a.position.set(Math.cos(l)*c,h,Math.sin(l)*c),a.lookAt(0,h,0);const u=[[0,4,0,26],[-22,-2,2,19],[24,-1,-2,21],[-10,9,-4,17],[12,8,4,16]];for(const[d,f,g,v]of u){const p=new J(n,r);p.position.set(d,f,g),p.scale.set(v*1.25,v*.72,v*.75),a.add(p)}this.cloudGroup.add(a)}this.mesh.add(this.cloudGroup)}update(e,t,n){this.timeOfDay=(this.timeOfDay+t/720)%1;const i=this.timeOfDay*Math.PI*2,s=Math.sin(i),r=de.clamp(-s*1.6,0,1),a=de.clamp(1-Math.abs(s)*2.4,0,1);this.curZenith.copy(this.dayZenith).lerp(this.sunsetZenith,a).lerp(this.nightZenith,r),this.curHorizon.copy(this.dayHorizon).lerp(this.sunsetHorizon,a).lerp(this.nightHorizon,r),this.curCloud.set("#FFFFFF").lerp(new j("#FFD7A8"),a).lerp(new j("#47689E"),r),this.sunColor.set("#FFF5DC").lerp(new j("#FFB266"),a).lerp(new j("#A8D4FF"),r),this.fogColor.copy(this.curHorizon).lerp(this.curZenith,.12);const l=Math.max(.28,Math.abs(s)*.68+.22),c=i*.7+.8;this.sunDir.set(Math.cos(c)*.72,l,Math.sin(c)*.72).normalize();const h=this.domeMaterial.uniforms;h.uTime.value=e,h.uZenith.value.copy(this.curZenith),h.uHorizon.value.copy(this.curHorizon),h.uSunColor.value.copy(this.sunColor),h.uSunDir.value.copy(this.sunDir),h.uNightAmount.value=r,this.cloudGroup.rotation.y=e*.004;for(const d of this.cloudMats)d.color.copy(this.curCloud),d.opacity=.9-r*.45;this.mesh.position.copy(n);const u=r>.45?"STARLIGHT":a>.45?"GOLDEN HOUR":"HIGH SUN";return{timeOfDay:this.timeOfDay,sunDir:this.sunDir,sunColor:this.sunColor,fogColor:this.fogColor,label:u}}}class O_{constructor(e,t,n,i){P(this,"id","tempest-construct");P(this,"position",new S);P(this,"alive",!0);P(this,"staggered",!1);P(this,"hp",28);P(this,"maxHp",28);P(this,"group",new Ee);P(this,"arenaCenter");P(this,"arenaFloorY");P(this,"bodyGroup",new Ee);P(this,"shieldOrbit",new Ee);P(this,"bossActor");P(this,"coreMesh");P(this,"shockwaveMesh");P(this,"orbs",[]);P(this,"orbitAngle",0);P(this,"attackCooldown",2);P(this,"staggerTimer",0);P(this,"hitFlashTimer",0);P(this,"shockwaveRadius",0);P(this,"shockwaveActive",!1);if(this.audio=n,this.arenaFloorY=je(e,e.center.x,e.center.z),this.arenaCenter=new S(e.center.x,this.arenaFloorY,e.center.z),this.position.set(this.arenaCenter.x,this.arenaFloorY+4.5,this.arenaCenter.z),this.bossActor=i.createAnimatedActor("boss_knight",5.8),this.bossActor)this.bossActor.hideMeshesMatching(["1h_sword","badge_shield","rectangle_shield","round_shield"]),this.bossActor.root.position.y=-2.6,this.bodyGroup.add(this.bossActor.root);else{const r=new J(Sc(3.8,5.2,3.2,H.basaltDark),t);this.bodyGroup.add(r)}this.coreMesh=new J(new St(.95,0),new Oe({color:H.runeCyan})),this.coreMesh.position.set(0,3.8,0),this.bodyGroup.add(this.coreMesh);for(let r=0;r<4;r++){const a=r/4*Math.PI*2,l=new J(Sc(1.4,2.6,.45,H.ruinStone),t);l.position.set(Math.cos(a)*4.4,0,Math.sin(a)*4.4),l.rotation.y=-a+Math.PI/2,this.shieldOrbit.add(l)}this.bodyGroup.add(this.shieldOrbit),this.bodyGroup.position.copy(this.position),this.group.add(this.bodyGroup);const s=new Cn(.86,1,40);s.rotateX(-Math.PI/2),this.shockwaveMesh=new J(s,new Oe({color:H.surgeGold,side:yt,transparent:!0,opacity:.8,depthWrite:!1})),this.shockwaveMesh.visible=!1,this.group.add(this.shockwaveMesh)}get isPhase2(){return this.hp<=this.maxHp*.5}get hpRatio(){return Math.max(0,this.hp/this.maxHp)}setDefeated(){this.alive=!1,this.hp=0,this.bodyGroup.visible=!1,this.shockwaveMesh.visible=!1}handleSwordStrike(e,t){if(!this.alive||this.position.distanceTo(e.origin)>e.range+3.4)return;const i=e.damage*(this.staggered?1.8:.75);this.applyDamage(i,t)}update(e,t,n,i,s){if(!this.alive)return!1;const r=e.isActive?e.position.distanceTo(this.arenaCenter):999,a=e.isActive&&r<48;if(this.coreMesh.rotation.y+=t*2.5,this.shieldOrbit.rotation.y+=t*(this.staggered?.3:this.isPhase2?2.4:1.3),this.bossActor&&(this.bossActor.play(this.staggered?"hit":a?"attack":"idle"),this.bossActor.update(t)),this.hitFlashTimer>0?(this.hitFlashTimer=Math.max(0,this.hitFlashTimer-t),this.bodyGroup.scale.setScalar(1+Math.sin(this.hitFlashTimer*40)*.14)):this.bodyGroup.scale.setScalar(1),this.staggered)this.staggerTimer-=t,this.position.y=de.lerp(this.position.y,this.arenaFloorY+2.1,Math.min(1,t*6)),this.bodyGroup.rotation.z=Math.sin(n*18)*.2,this.staggerTimer<=0&&(this.staggered=!1,this.bodyGroup.rotation.z=0);else{this.orbitAngle+=t*(this.isPhase2?.82:.48);const l=a?11.5:7,c=this.arenaCenter.x+Math.cos(this.orbitAngle)*l,h=this.arenaCenter.z+Math.sin(this.orbitAngle)*l,u=this.arenaFloorY+4.4+Math.sin(n*2.2)*.9;if(this.position.lerp(new S(c,u,h),Math.min(1,t*3)),a){const d=Math.atan2(e.position.x-this.position.x,e.position.z-this.position.z);this.bodyGroup.rotation.y=d}a&&(this.attackCooldown-=t,this.attackCooldown<=0&&(this.isPhase2&&Math.random()<.45&&!this.shockwaveActive?(this.triggerShockwave(),this.attackCooldown=2.6):(this.fireOrbVolley(e.position,this.isPhase2?3:1),this.attackCooldown=this.isPhase2?2.4:3)))}if(this.bodyGroup.position.copy(this.position),this.shockwaveActive){if(this.shockwaveRadius+=t*16.5,this.shockwaveMesh.scale.setScalar(this.shockwaveRadius),this.shockwaveMesh.position.set(this.position.x,this.arenaFloorY+.5,this.position.z),e.isActive){const l=Math.hypot(e.position.x-this.position.x,e.position.z-this.position.z),c=e.position.y-this.arenaFloorY;Math.abs(l-this.shockwaveRadius)<1.3&&c<1.35&&e.receiveIncomingAttack(this.position,1)}this.shockwaveRadius>29&&(this.shockwaveActive=!1,this.shockwaveMesh.visible=!1)}for(let l=this.orbs.length-1;l>=0;l--){const c=this.orbs[l];c.age+=t,c.pos.addScaledVector(c.vel,t),c.mesh.position.copy(c.pos);let h=c.age>5;if(!c.reflected&&e.isActive&&c.pos.distanceTo(e.position.clone().add(new S(0,1.1,0)))<1.8){const u=e.receiveIncomingAttack(c.pos,1);if(u==="parried"){c.reflected=!0;const d=this.position.clone().sub(c.pos).normalize();c.vel.copy(d.multiplyScalar(34)),c.mesh.material.color.copy(H.runeCyan),c.age=0}else u==="hit"&&(h=!0)}else if(c.reflected&&c.pos.distanceTo(this.position)<3.6){const u=!this.isPhase2;this.staggered=!0,this.staggerTimer=4.2,this.applyDamage(5,i),u&&this.isPhase2&&this.alive&&s(),h=!0}h&&(this.group.remove(c.mesh),this.orbs.splice(l,1))}return a}triggerShockwave(){this.shockwaveActive=!0,this.shockwaveRadius=2,this.shockwaveMesh.visible=!0,this.audio.playSurgeActivate()}fireOrbVolley(e,t){const n=this.position.clone(),i=e.clone().add(new S(0,1.1,0)).sub(n).normalize();for(let s=0;s<t;s++){const r=(s-(t-1)*.5)*.24,a=i.clone().applyAxisAngle(new S(0,1,0),r),l=new J(new St(.68,1),new Oe({color:H.orbMagenta}));l.position.copy(n),this.group.add(l),this.orbs.push({mesh:l,pos:n.clone(),vel:a.multiplyScalar(18.5),reflected:!1,age:0})}this.audio.playSonarPing()}applyDamage(e,t){this.hp=Math.max(0,this.hp-e),this.hitFlashTimer=.25,this.audio.playHitImpact(!0);const n=this.hp<=0;n&&(this.setDefeated(),this.audio.playWarpMelody()),t(n)}}function B_(o={}){return new Nt({side:o.side??Pn,uniforms:{uBaseColor:{value:o.baseColor??new j("#ffffff")},uShadowColor:{value:o.shadowColor??H.shadowCobalt},uSunDir:{value:Us.clone()},uSunColor:{value:H.sunWarm},uRimColor:{value:H.sunWarm},uRimIntensity:{value:o.rimIntensity??.45},uBands:{value:o.bands??3},uFogColor:{value:H.fogTint},uFogNear:{value:yn.fogNear},uFogFar:{value:yn.fogFar}},vertexShader:`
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
    `})}async function k_(){var se;const o=document.getElementById("app");if(!o)throw new Error("Missing #app container");const e=document.createElement("div");e.style.cssText="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#0E4D92;color:#FFD147;font-family:Segoe UI,sans-serif;font-weight:900;letter-spacing:3px;font-size:18px;z-index:99;",e.textContent="LOADING WINDWAKE 3D ASSETS...",o.appendChild(e);const t=new u_;await t.preloadAll(),e.remove();const n=new q0({antialias:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.setSize(window.innerWidth,window.innerHeight),n.outputColorSpace=At,n.toneMapping=wa,n.toneMappingExposure=1.08,n.shadowMap.enabled=!0,n.shadowMap.type=Tc,n.domElement.className="webgl-canvas",o.appendChild(n.domElement);const i=new sd;i.background=H.skyHorizon;const s=new Fa(H.fogTint.getHex(),.00115);i.fog=s;const r=new fh("#FFF7E0",2.05);r.position.set(-60,85,-60),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=10,r.shadow.camera.far=320;const a=92;r.shadow.camera.left=-a,r.shadow.camera.right=a,r.shadow.camera.top=a,r.shadow.camera.bottom=-a,r.shadow.bias=-5e-4,r.shadow.normalBias=.04;const l=new Hd("#C6F2FF","#2E538C",1.02);i.add(r,r.target,l);const c=new jt(58,window.innerWidth/window.innerHeight,.2,1600),h=new wv(c),u=new Q0(n);u.addPass(new nv(i,c));const d=new os(new pe(window.innerWidth,window.innerHeight),.26,.65,.86);u.addPass(d),u.addPass(new tv);const f=new av,g=new rv(n.domElement),v=new sv,p=new ov,m=()=>v.unlock();window.addEventListener("keydown",m,{once:!0}),window.addEventListener("pointerdown",m,{once:!0});const x=new U_;i.add(x.mesh);const M=B_(),_=new T_(M,t,v);i.add(_.group);const R=new A_(v);R.buildForIslands(_.islands,M),i.add(R.group);const A=new L_,E=new R_(A,_.getIslandCoastUniforms());i.add(E.mesh);const C=new F_(9);i.add(C.group);const y=new Ev,w=new Tv(18);i.add(w.group);const I=new Sv(80);i.add(I.group);const k=pv(M);k.root.traverse(F=>{F instanceof J&&(F.castShadow=!0,F.receiveShadow=!0)}),i.add(k.root);const O=new E_(_,M,v,t);i.add(O.group);const z=new N_(M,v);i.add(z.group);const K=new O_(_.bossIsland,M,v,t);i.add(K.group);const W=new C_(v);i.add(W.group);let te=!1,Y=!1,he=!1,ge=!1,Ae=!1,Ge=0,nt=!1,Z=0,le=0,Te=1;const ue=()=>{ie.maxHearts=p.maxHearts,ie.hearts=Math.min(ie.hearts,ie.maxHearts),ie.swordDamageMultiplier=p.swordDamageMultiplier,xe.speedMultiplier=p.sailSpeedMultiplier,z.cannonDamage=p.cannonDamage},Ue=()=>{for(const F of p.data.litBeaconIds){const $=_.islands.find(ne=>ne.id===F);$&&_.igniteShrine($.shrine)}for(const F of p.data.openedChestIds){const $=_.chests.find(ne=>ne.id===F);$&&_.openChest($)}for(const F of p.data.salvagedIds){const $=z.treasureSites.find(ne=>ne.id===F);$&&z.salvageSite($)}p.data.serpentDefeated&&z.setSerpentDefeated(),p.data.tempestDefeated&&K.setDefeated(),ue(),ie.healFull()},He=()=>{const F=f.mode==="OnFoot"?ie.position:xe.position;return{islands:_.islands,playerX:F.x,playerZ:F.z,watchtowers:_.watchtowerPositions.map($=>({x:$.x,z:$.z})),serpentAlive:z.serpentAlive,serpentX:z.serpentHeadPos.x,serpentZ:z.serpentHeadPos.z,tempestAlive:K.alive}},oe=new Av(o,v,p.hasExistingSave(),F=>{F&&p.load()?(Ue(),te=!0,Y=!0):(p.reset(),ue()),xe.warpTo(_.outsetBoatStartPos,Math.PI),xe.setAnchored(!0),ie.spawnOnFoot(_.outsetPierSpawn,0),f.setMode("OnFoot"),ie.updateCamera(c,_,A,ae,1),F?oe.showToast("VOYAGE RESTORED — WELCOME BACK TO OUTSET COVE!",1.8):(v.playCrosswindChime(),oe.startDialogue(dn.opening))},F=>{f.mode==="OnFoot"&&(ie.despawnToBoat(),xe.setAnchored(!1),f.setMode("Sailing"));const $=Math.atan2(F.center.x-F.dockPosition.x,F.center.z-F.dockPosition.z);xe.warpTo(F.dockPosition,$),v.playWarpMelody(),oe.showToast(`WARPED TO ${F.name.toUpperCase()}!`,1.8)},F=>{let $=!1;F==="heart"&&($=p.buyHeartContainer(),$&&(ue(),ie.healFull())),F==="blade"&&($=p.buyGaleBlade(),ue()),F==="sail"&&($=p.buySwiftSail(),ue()),F==="cannon"&&($=p.buyHeavyCannon(),ue()),$&&(v.playTreasureFanfare(),oe.showToast("UPGRADE EQUIPPED!",1.4))}),xe=new fv(k,A,y,I,v,{onWaveHop:()=>oe.showToast("WAVE HOP!",.8),onWaterLanding:F=>h.addShake(.24+F*.44),onSurgeActivated:()=>{h.addShake(.36),oe.showToast("CROSSWIND SURGE!",1.3)},onCrosswindEntered:()=>oe.showToast("CROSSWIND SWEET SPOT ★",1)});xe.warpTo(_.outsetBoatStartPos,Math.PI*.85),xe.setAnchored(!0);const Je=dv(M);i.add(Je.root),i.add(Je.grappleLine);const _t=()=>{const F=_.islands.filter($=>$.shrine.ignited).length;!nt&&F>=_.islands.length&&!z.serpentAlive&&!K.alive&&(nt=!0,v.playWarpMelody(),oe.startDialogue(dn.victoryEpilogue))},L=F=>{Z=Math.max(Z,F.heavy?.08:.045),ie.addCameraShake(F.heavy?.42:.22);const $=F.heavy?`-${Math.round(F.damage*10)/10} CRIT!`:`-${Math.round(F.damage*10)/10}`;oe.spawnWorldPopup(F.position.clone().add(new S(0,2.2,0)),$,F.heavy?"crit":"dmg"),F.killed&&(W.spawnEnemyLoot(F.position,F.enemyKind==="turret",ie.hearts<ie.maxHearts),oe.showToast(`${F.enemyKind==="turret"?"SKELETON MAGE":"SKELETON WARRIOR"} VANQUISHED!`,1.25))},Dt=F=>{Z=Math.max(Z,.085),ie.addCameraShake(F?.85:.45),oe.spawnWorldPopup(K.position.clone().add(new S(0,2.5,0)),F?"SHATTERED!":"STRIKE!","crit"),F&&(W.spawnChestShower(K.position.clone()),p.data.tempestDefeated=!0,p.data.gold+=1e3,p.save(),oe.showToast("★ TEMPEST CONSTRUCT SHATTERED! +1000G! ★",3.2),_t())},Qe={onToast:(F,$)=>oe.showToast(F,$),onWorldPopup:(F,$,ne)=>oe.spawnWorldPopup(F,$,ne),onGrantKey:()=>{Ge++},onConsumeKey:()=>Ge<=0?!1:(Ge--,!0),onVaultRelicClaimed:F=>{p.data.upgrades.extraHearts=Math.min(4,p.data.upgrades.extraHearts+1),p.data.gold+=250,p.save(),ue(),ie.healFull(),W.spawnChestShower(F),oe.spawnWorldPopup(F.clone().add(new S(0,2.2,0)),"+1 MAX ♥","heart"),oe.showToast("★ SANCTUM HEART CONTAINER CLAIMED! (+1 MAX ♥, +250G) ★",2.8)},onSpawnSanctumGuardians:F=>O.spawnSanctumGuardians(F),getSanctumGuardiansAlive:()=>O.getSanctumGuardiansAlive()},ie=new cv(Je,v,{onSwordStrike:F=>{O.handleSwordStrike(F,L),K.handleSwordStrike(F,Dt),R.handleSwordStrike(F,$=>{W.spawnPotDrop($,ie.hearts<ie.maxHearts)}),_.sunkenDungeon.handleSwordStrike(F,Qe)},onCameraShake:F=>ie.addCameraShake(F),onHitStop:F=>{Z=Math.max(Z,F)},onSlowMo:(F,$)=>{le=Math.max(le,F),Te=$},onToast:(F,$)=>oe.showToast(F,$),onParrySuccess:F=>oe.spawnWorldPopup(F,"PARRY!","parry"),onPlayerDefeated:()=>{ie.healFull(),ie.despawnToBoat(),xe.setAnchored(!1),h.blendFromCurrentCamera(),f.setMode("Sailing"),oe.showToast("BOREAS RESCUED YOU — HEARTS RESTORED!",2)}});window.__WINDWAKE_STATE__=()=>{var F;return{mode:f.mode,playerPos:{x:+ie.position.x.toFixed(2),y:+ie.position.y.toFixed(2),z:+ie.position.z.toFixed(2)},boatPos:{x:+xe.position.x.toFixed(2),y:+xe.position.y.toFixed(2),z:+xe.position.z.toFixed(2)},lockedTarget:((F=ie.lockedTarget)==null?void 0:F.id)??null,obstacles:_.colliders.obstacles.length,lootDrops:W.activeCount,gold:p.data.gold,hearts:ie.hearts,defeatedEnemies:O.defeatedCount,hasSword:t.has("sword"),hasShield:t.has("shield")}},(se=document.getElementById("map-toggle"))==null||se.addEventListener("click",()=>{oe.isTitleVisible||oe.toggleMap(He())}),window.addEventListener("resize",()=>{c.aspect=window.innerWidth/window.innerHeight,c.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight),u.setSize(window.innerWidth,window.innerHeight),d.resolution.set(window.innerWidth,window.innerHeight)});let ae=0,ut=performance.now(),Ie=0;const D=1/120,T=new S,G=F=>te?_.sunkenDungeon.door2Unlocked?F<_.islands.length?`Ignite the Wind Beacons (${F}/${_.islands.length})`:z.serpentAlive?"Slay the Sea-Serpent in the North Strait":K.alive?"Defeat Tempest Construct atop Dragonroost Spire":"Hero of the Winds — Free Voyage":"Conquer the Sunken Sanctum Dungeon (NW Island)":"Talk to Elder Maren on Outset Pier",ee=F=>{var Ft,ct;requestAnimationFrame(ee);const $=Math.min(.05,Math.max(1e-4,(F-ut)/1e3));ut=F;const ne=g.sample();if(oe.isTitleVisible){ae+=$,A.time=ae;const Ce=x.update(ae,$,c.position);s.color.copy(Ce.fogColor),r.target.position.set(0,6,76),r.position.set(0,6,76).addScaledVector(Ce.sunDir,115),r.color.copy(Ce.sunColor),E.update(ae,xe.position,Ce.sunDir,Ce.sunColor,Ce.fogColor),M.uniforms.uSunDir.value.copy(Ce.sunDir),M.uniforms.uSunColor.value.copy(Ce.sunColor),M.uniforms.uFogColor.value.copy(Ce.fogColor),y.update(ae,$,0),_.update(ae,$),R.update(y,ae,$),C.update(xe.position,ae,$),xe.stepPhysics(ne,$),xe.updateVisuals(ne,ae,$),c.position.set(Math.sin(ae*.2)*26,12.5,-2+Math.cos(ae*.2)*8),c.lookAt(4,7.5,76),u.render();return}if(oe.isDialogueOpen){ne.advanceDialoguePressed&&(v.playCrosswindChime(),oe.advanceDialogue()),ae+=$*.5,A.time=ae;const Ce=x.update(ae,$*.5,c.position);s.color.copy(Ce.fogColor),E.update(ae,ie.isActive?ie.position:xe.position,Ce.sunDir,Ce.sunColor,Ce.fogColor),_.update(ae,$),R.update(y,ae,$),(Ft=ie.rig.actor)==null||Ft.update($),(ct=xe.rig.helmActor)==null||ct.update($),C.update(ie.isActive?ie.position:xe.position,ae,$),u.render();return}if(ne.mapTogglePressed&&oe.toggleMap(He()),oe.isAnyModalOpen){u.render();return}if(Z>0){Z=Math.max(0,Z-$),u.render();return}let be=1;le>0&&(le=Math.max(0,le-$),be=Te);const Ne=$*be;ae+=Ne,A.time=ae,y.update(ae,Ne,f.mode==="Sailing"?ne.windShift:0),_.update(ae,Ne),R.update(y,ae,Ne);let re="",ve="",De=!1;if(f.mode==="Sailing"){if(xe.handleDiscreteActions(ne),ne.attackPressed&&z.fireBoatCannon(xe.position,xe.forward,xe.velocity)&&h.addShake(.2),ne.sonarPressed){const Un=z.triggerSonarPing(xe.position);oe.showToast(Un>0?`SONAR PING! ${Un} SUNKEN TREASURE DETECTED!`:"SONAR PING SENT",1.4)}const Ce=z.findSalvageCandidate(xe.position),Mt=_.findDisembarkCandidate(xe.position),zt=_.findNearbyWatchtower(xe.position);if(Ce)re="F",ve=`Salvage (+${Ce.rewardGold}G)`,De=!0,ne.interactPressed&&(z.salvageSite(Ce),p.data.gold+=Ce.rewardGold,p.data.salvagedIds.includes(Ce.id)||p.data.salvagedIds.push(Ce.id),p.save(),xe.surgeCharge=1,ie.healFull(),oe.showToast(`SALVAGED SUNKEN CHEST! +${Ce.rewardGold}G`,1.7));else if(Mt){if(re="F",ve=`Land · ${Mt.island.name}`,ne.interactPressed){xe.setAnchored(!0);const Un=Math.atan2(Mt.island.center.x-Mt.landingPos.x,Mt.island.center.z-Mt.landingPos.z);ie.spawnOnFoot(Mt.landingPos,Un,c.position),f.setMode("OnFoot"),oe.showToast(`LANDED ON ${Mt.island.name.toUpperCase()}`,1.4)}}else zt&&(re="F",ve="Board Watchtower",De=!0,ne.interactPressed&&(xe.setAnchored(!0),ie.spawnOnFoot(new S(zt.x+3.5,11.2,zt.z-3.5),0,c.position),f.setMode("OnFoot"),oe.showToast("BOARDED PIRATE WATCHTOWER!",1.4)))}else{const Ce=K.alive?[...O.targets,K]:O.targets;ie.update(ne,_,A,y,Ce,Ne,ae);const Mt=_.sunkenDungeon.update(ie.position,ie.isActive,Ge,Ne,ae,Qe),zt=_.findNearbyNpc(ie.position),Un=_.findNearbyShop(ie.position),tn=_.findNearbyUnlitShrine(ie.position),mn=_.findNearbyClosedChest(ie.position),Bs=ie.position.distanceTo(xe.position);ie.isCounterReady?(re="J",ve="Counter-Slash!",De=!0):Mt?(re=Mt.key,ve=Mt.label,De=!!Mt.gold,ne.interactPressed&&Mt.execute()):zt?(re="F",ve=`Talk · ${zt.name}`,ne.interactPressed&&(zt.id==="elder-maren"?te?(v.playCrosswindChime(),oe.startDialogue(dn.elderMarenRepeat)):(te=!0,p.data.gold+=50,p.save(),v.playTreasureFanfare(),oe.startDialogue(dn.elderMarenFirst)):zt.id==="pip-lookout"?p.data.openedChestIds.includes("outset-cove-chest")&&!ge?(ge=!0,p.data.gold+=150,p.save(),v.playTreasureFanfare(),oe.startDialogue(dn.pipQuestDone)):(v.playCrosswindChime(),oe.startDialogue(dn.pipQuestStart)):zt.id==="captain-brine"?p.data.openedChestIds.includes("watchtower-chest-0")&&!Ae?(Ae=!0,p.data.gold+=200,p.save(),v.playTreasureFanfare(),oe.startDialogue(dn.brineQuestDone)):(v.playCrosswindChime(),oe.startDialogue(dn.brineQuestStart)):zt.id==="scholar-tessa"?(v.playCrosswindChime(),oe.startDialogue(dn.tessaLore)):zt.id==="fisher-otto"&&(v.playCrosswindChime(),oe.startDialogue(dn.ottoTip)))):Un?(re="F",ve="Mina's Shop",De=!0,ne.interactPressed&&oe.openShop(p)):tn?(re="F",ve="Ignite Beacon",De=!0,ne.interactPressed&&(_.igniteShrine(tn),p.data.gold+=150,p.data.litBeaconIds.includes(tn.islandId)||p.data.litBeaconIds.push(tn.islandId),p.save(),ie.healFull(),v.playWarpMelody(),he?oe.showToast(`${tn.islandName.toUpperCase()} BEACON LIT! FAST-TRAVEL UNLOCKED [M]`,2.2):(he=!0,oe.startDialogue(dn.firstBeaconLit)),_t())):mn?(re="F",ve="Open Chest",De=!0,ne.interactPressed&&(_.openChest(mn),p.data.gold+=mn.rewardGold,p.data.openedChestIds.includes(mn.id)||p.data.openedChestIds.push(mn.id),p.save(),W.spawnChestShower(mn.position),ie.healFull(),v.playTreasureFanfare(),oe.showToast(`FOUND ${mn.rewardLabel.toUpperCase()}!`,1.8))):Bs<14?(re="F",ve="Board Boreas",ne.interactPressed&&(ie.despawnToBoat(),xe.setAnchored(!1),h.blendFromCurrentCamera(),f.setMode("Sailing"),Y?oe.showToast("BACK AT THE HELM!",1.1):(Y=!0,v.playCrosswindChime(),oe.startDialogue(dn.firstBoardBoreas)))):ie.highlightedGrapple&&(re="G",ve="Grapple",De=!0)}for(Ie+=Ne;Ie>=D;)xe.stepPhysics(ne,D),_.resolveBoatCollision(xe.position,xe.velocity),Ie-=D;xe.updateVisuals(ne,ae,Ne),O.update(ie,_,c,Ne,ae,L),W.update(ie.position,ie.isActive,_,Ne,ae,Ce=>{Ce.kind==="heart"?(ie.healHearts(Ce.value),oe.spawnWorldPopup(Ce.worldPos,"+1 ♥","heart")):(p.data.gold+=Ce.value,p.save(),oe.spawnWorldPopup(Ce.worldPos,`+${Ce.value}G`,"rupee"))});const Ve=K.update(ie,Ne,ae,Dt,()=>oe.showToast("TEMPEST CONSTRUCT PHASE II — JUMP OVER WIND SHOCKWAVES!",2.5));z.update(xe.position,A,Ne,ae,{onCannonHitEnemy:Ce=>O.hitEnemyByProjectile(Ce,2.4,p.cannonDamage+1,L),onSerpentHit:Ce=>{h.addShake(Ce?.8:.35),Ce?(p.data.serpentDefeated=!0,p.data.gold+=500,p.save(),ue(),oe.showToast("LEVIATHAN SLAIN! GALE SAIL UNLOCKED (+25% SPEED, +500G)!",3.2),_t()):oe.showToast(`DIRECT HIT ON LEVIATHAN! (${z.serpentHp}/${z.serpentMaxHp} HP)`,1)},onCannonSplash:Ce=>I.emitSplashBurst(Ce,.9)});const fe=f.mode==="OnFoot"?ie.position:xe.position;f.mode==="Sailing"?h.update(xe,ne,A,_,ae,Ne):ie.updateCamera(c,_,A,ae,Ne);const Be=x.update(ae,Ne,c.position);s.color.copy(Be.fogColor),r.target.position.set(fe.x,fe.y,fe.z),r.position.copy(fe).addScaledVector(Be.sunDir,115),r.color.copy(Be.sunColor),E.update(ae,fe,Be.sunDir,Be.sunColor,Be.fogColor),M.uniforms.uSunDir.value.copy(Be.sunDir),M.uniforms.uSunColor.value.copy(Be.sunColor),M.uniforms.uFogColor.value.copy(Be.fogColor),k.sailMaterial.uniforms.uSunDir.value.copy(Be.sunDir),k.sailMaterial.uniforms.uSunColor.value.copy(Be.sunColor),k.sailMaterial.uniforms.uFogColor.value.copy(Be.fogColor),w.update(y,fe,Ne,xe.isSurging&&f.mode==="Sailing"),C.update(fe,ae,Ne);const We=[];for(const Ce of _.islands)We.push({dx:Ce.center.x-fe.x,dz:Ce.center.z-fe.z,color:Ce.warpUnlocked?"#3CF2E6":"#47BD61",size:8.5});for(const Ce of _.watchtowerPositions)We.push({dx:Ce.x-fe.x,dz:Ce.z-fe.z,color:"#E53D3D",size:5});z.serpentAlive&&We.push({dx:z.serpentHeadPos.x-fe.x,dz:z.serpentHeadPos.z-fe.z,color:"#FF8B2E",size:7.5});for(const Ce of z.treasureSites)Ce.revealed&&!Ce.salvaged&&We.push({dx:Ce.position.x-fe.x,dz:Ce.position.z-fe.z,color:"#FFD147",size:4.5});c.getWorldDirection(T);const lt=Math.atan2(T.x,T.z),N=lt*180/Math.PI,me=Math.atan2(y.direction.x,y.direction.z)*180/Math.PI,q=(f.mode==="OnFoot"?ie.yawRad:xe.yawRad)*180/Math.PI,Q=(Ce,Mt)=>{let zt=(Mt-Ce+540)%360-180;return zt<-180&&(zt+=360),zt},Me=fe.distanceTo(z.serpentHeadPos),_e=Ve&&K.alive,Xe=!_e&&Me<155&&z.serpentAlive,Tt=_.islands.filter(Ce=>Ce.shrine.ignited).length;oe.update({mode:f.mode==="OnFoot"?"OnFoot":"Sailing",windRelDeg:-Q(N,me),boatRelDeg:-Q(N,q),camYawRad:lt,pointOfSail:xe.lastWindEval.pointOfSail,isSweetSpot:xe.lastWindEval.isCrosswindSweetSpot,surgeCharge:xe.surgeCharge,canActivateSurge:xe.canActivateSurge,isSurging:xe.isSurging,metersPerSec:f.mode==="OnFoot"?Math.hypot(ie.velocity.x,ie.velocity.z):xe.horizontalSpeed,canWaveHop:xe.canWaveHop,hearts:ie.hearts,maxHearts:ie.maxHearts,stamina:ie.stamina,gold:p.data.gold,smallKeys:Ge,beaconsLit:Tt,totalBeacons:_.islands.length,serpentAlive:z.serpentAlive,tempestAlive:K.alive,bossName:_e?`TEMPEST CONSTRUCT · ${K.isPhase2?"PHASE II":"PHASE I"}`:"LEVIATHAN OF THE WAKE",bossHpRatio:_e?K.hpRatio:z.serpentHp/z.serpentMaxHp,showBossBar:_e||Xe,dayLabel:Be.label,activeQuestText:G(Tt),actionKey:re,actionLabel:ve,actionGold:De,isCounterReady:ie.isCounterReady,isGliding:ie.isGliding,isLockedOn:ie.lockedTarget!==null&&ie.lockedTarget.alive,radarBlips:We},$),oe.updateWorldPopups(c,$),u.render()};requestAnimationFrame(ee)}k_();
