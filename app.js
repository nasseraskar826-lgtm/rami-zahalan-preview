(()=>{var Up=Object.defineProperty;var Np=(n,e)=>{for(var t in e)Up(n,t,{get:e[t],enumerable:!0})};var Ic=0,cl=1,Uc=2;var bn=1,Nc=2,Xn=3,Oi=0,bt=1,Vt=2,cn=0,wn=1,fl=2,hl=3,ul=4,Fc=5;var Rn=100,Oc=101,Bc=102,Gc=103,zc=104,Hc=200,kc=201,Vc=202,Wc=203,Ms=204,Ss=205,Xc=206,qc=207,Yc=208,Kc=209,Zc=210,Jc=211,$c=212,Qc=213,jc=214,no=0,ro=1,oo=2,Cn=3,so=4,ao=5,lo=6,co=7,vs=0,ef=1,tf=2,Ti=0,ys=1,Es=2,Ts=3,cr=4,As=5,bs=6,ws=7;var dl=300,Ai=301,Ji=302,fr=303,hr=304,qn=1e3,xi=1001,fo=1002,xt=1003,Rs=1004;var pl=1005;var Nt=1006,nf=1007;var $i=1008;var Yt=1009,Cs=1010,Ls=1011,mn=1012,ur=1013,ri=1014,Ot=1015,Kt=1016,dr=1017,pr=1018,gn=1020,Ps=35902,Ds=35899,Is=1021,Us=1022,bi=1023,wi=1026,Bi=1027,mr=1028,gr=1029,Ri=1030,xr=1031;var _r=1033,Mr=33776,Sr=33777,vr=33778,yr=33779,ho=35840,uo=35841,po=35842,mo=35843,go=36196,xo=37492,_o=37496,Mo=37488,So=37489,Yn=37490,vo=37491,yo=37808,Eo=37809,To=37810,Ao=37811,bo=37812,wo=37813,Ro=37814,Co=37815,Lo=37816,Po=37817,Do=37818,Io=37819,Uo=37820,No=37821,Fo=36492,Oo=36494,Bo=36495,Go=36283,zo=36284,Kn=36285,Ho=36286;var rf=3200;var ko=0,of=1,Gi="",Bt="srgb",Zn="srgb-linear",Jn="linear",dt="srgb";var Ns=7680;var sf=519,af=512,lf=513,cf=514,Fs=515,ff=516,hf=517,Os=518,Bs=519,uf=35044;var ml="300 es",$t=2e3,xn=2001;function pf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fp.Float16Array=Float16Array);function Tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mf(){let n=Tr("canvas");return n.style.display="block",n}var df={},Er=null;function gl(...n){let e="THREE."+n.shift();Er?Er("log",e,...n):console.log(e,...n)}function gf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=gf(n);let e="THREE."+n.shift();if(Er)Er("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ct(...n){n=gf(n);let e="THREE."+n.shift();if(Er)Er("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _i(...n){let e=n.join(" ");e in df||(df[e]=!0,ze(...n))}function xf(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var _f={[no]:no,[oo]:lo,[so]:so,[Cn]:ao,[ro]:ro,[lo]:oo,[co]:co,[ao]:Cn};var Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gs=Math.PI/180,xl=180/Math.PI;function fn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]+"-"+oi[e&255]+oi[e>>8&255]+"-"+oi[e>>16&15|64]+oi[e>>24&255]+"-"+oi[t&63|128]+oi[t>>8&255]+"-"+oi[t>>16&255]+oi[t>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Mf(n,e){return(n%e+e)%e}function zs(n,e,t){return(1-t)*n+t*e}function _l(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Hs(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Hs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Hs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ml=class Ml{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ml.prototype.isVector2=!0;var le=Ml;var zi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let l=i[r+0],c=i[r+1],f=i[r+2],g=i[r+3],u=o[s+0],p=o[s+1],_=o[s+2],E=o[s+3];if(g!==E||l!==u||c!==p||f!==_){let m=l*u+c*p+f*_+g*E;m<0&&(u=-u,p=-p,_=-_,E=-E,m=-m);let d=1-a;if(m<.9995){let T=Math.acos(m),w=Math.sin(T);d=Math.sin(d*T)/w,a=Math.sin(a*T)/w,l=l*d+u*a,c=c*d+p*a,f=f*d+_*a,g=g*d+E*a}else{l=l*d+u*a,c=c*d+p*a,f=f*d+_*a,g=g*d+E*a;let T=1/Math.sqrt(l*l+c*c+f*f+g*g);l*=T,c*=T,f*=T,g*=T}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,r,o,s){let a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],g=o[s],u=o[s+1],p=o[s+2],_=o[s+3];return e[t]=a*_+f*g+l*p-c*u,e[t+1]=l*_+f*u+c*g-a*p,e[t+2]=c*_+f*p+a*u-l*g,e[t+3]=f*_-a*g-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),g=a(o/2),u=l(i/2),p=l(r/2),_=l(o/2);switch(s){case"XYZ":this._x=u*f*g+c*p*_,this._y=c*p*g-u*f*_,this._z=c*f*_+u*p*g,this._w=c*f*g-u*p*_;break;case"YXZ":this._x=u*f*g+c*p*_,this._y=c*p*g-u*f*_,this._z=c*f*_-u*p*g,this._w=c*f*g+u*p*_;break;case"ZXY":this._x=u*f*g-c*p*_,this._y=c*p*g+u*f*_,this._z=c*f*_+u*p*g,this._w=c*f*g-u*p*_;break;case"ZYX":this._x=u*f*g-c*p*_,this._y=c*p*g+u*f*_,this._z=c*f*_-u*p*g,this._w=c*f*g+u*p*_;break;case"YZX":this._x=u*f*g+c*p*_,this._y=c*p*g+u*f*_,this._z=c*f*_-u*p*g,this._w=c*f*g-u*p*_;break;case"XZY":this._x=u*f*g-c*p*_,this._y=c*p*g-u*f*_,this._z=c*f*_+u*p*g,this._w=c*f*g+u*p*_;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],f=t[6],g=t[10],u=i+a+g;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(o-c)*p,this._z=(s-r)*p}else if(i>a&&i>g){let p=2*Math.sqrt(1+i-a-g);this._w=(f-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(o+c)/p}else if(a>g){let p=2*Math.sqrt(1+a-i-g);this._w=(o-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+g-i-a);this._w=(s-r)/p,this._x=(o+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+s*a+r*c-o*l,this._y=r*f+s*l+o*a-i*c,this._z=o*f+s*c+i*l-r*a,this._w=s*f-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var vl=class vl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),f=2*(a*t-o*r),g=2*(o*i-s*t);return this.x=t+l*c+s*g-a*f,this.y=i+l*f+a*c-o*g,this.z=r+l*g+o*f-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vl.prototype.isVector3=!0;var P=vl,Sl=new P,yf=new zi;var El=class El{constructor(e,t,i,r,o,s,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c)}set(e,t,i,r,o,s,a,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=o,f[5]=l,f[6]=i,f[7]=s,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],f=i[4],g=i[7],u=i[2],p=i[5],_=i[8],E=r[0],m=r[3],d=r[6],T=r[1],w=r[4],A=r[7],C=r[2],S=r[5],h=r[8];return o[0]=s*E+a*T+l*C,o[3]=s*m+a*w+l*S,o[6]=s*d+a*A+l*h,o[1]=c*E+f*T+g*C,o[4]=c*m+f*w+g*S,o[7]=c*d+f*A+g*h,o[2]=u*E+p*T+_*C,o[5]=u*m+p*w+_*S,o[8]=u*d+p*A+_*h,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*s*f-t*a*c-i*o*f+i*a*l+r*o*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],f=e[8],g=f*s-a*c,u=a*l-f*o,p=c*o-s*l,_=t*g+i*u+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=g*E,e[1]=(r*c-f*i)*E,e[2]=(a*i-r*s)*E,e[3]=u*E,e[4]=(f*t-r*l)*E,e[5]=(r*o-a*t)*E,e[6]=p*E,e[7]=(i*l-c*t)*E,e[8]=(s*t-i*o)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};El.prototype.isMatrix3=!0;var qe=El,yl=new qe;var Ef=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let n={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===dt&&(r.r=Qi(r.r),r.g=Qi(r.g),r.b=Qi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===dt&&(r.r=$n(r.r),r.g=$n(r.g),r.b=$n(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?Jn:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zn]:{primaries:e,whitePoint:i,transfer:Jn,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}var nt=Op();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $n(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ar,ks=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ar===void 0&&(Ar=Tr("canvas")),Ar.width=e.width,Ar.height=e.height;let r=Ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Qi(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Bp=0,Ln=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Tl(r[s].image)):o.push(Tl(r[s]))}else o=Tl(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function Tl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ks.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Gp=0,Al=new P,wt=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=xi,r=xi,o=Nt,s=$i,a=bi,l=Yt,c=n.DEFAULT_ANISOTROPY,f=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=fn(),this.name="",this.source=new Ln(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=dl;wt.DEFAULT_ANISOTROPY=1;var bl=class bl{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,l=e.elements,c=l[0],f=l[4],g=l[8],u=l[1],p=l[5],_=l[9],E=l[2],m=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(g-E)<.01&&Math.abs(_-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(g+E)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,A=(p+1)/2,C=(d+1)/2,S=(f+u)/4,h=(g+E)/4,y=(_+m)/4;return w>A&&w>C?w<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(w),r=S/i,o=h/i):A>C?A<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(A),i=S/r,o=y/r):C<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(C),i=h/o,r=y/o),this.set(i,r,o,t),this}let T=Math.sqrt((m-_)*(m-_)+(g-E)*(g-E)+(u-f)*(u-f));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(g-E)/T,this.z=(u-f)/T,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bl.prototype.isVector4=!0;var pt=bl;var Vs=class extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new wt({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++){let a=this.textures[o],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ln(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Si=class extends Vs{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var br=class extends wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xt,this.minFilter=xt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ws=class extends wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xt,this.minFilter=xt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qs=class qs{constructor(e,t,i,r,o,s,a,l,c,f,g,u,p,_,E,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c,f,g,u,p,_,E,m)}set(e,t,i,r,o,s,a,l,c,f,g,u,p,_,E,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=o,d[5]=s,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=g,d[14]=u,d[3]=p,d[7]=_,d[11]=E,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qs().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/wr.setFromMatrixColumn(e,0).length(),o=1/wr.setFromMatrixColumn(e,1).length(),s=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(o),g=Math.sin(o);if(e.order==="XYZ"){let u=s*f,p=s*g,_=a*f,E=a*g;t[0]=l*f,t[4]=-l*g,t[8]=c,t[1]=p+_*c,t[5]=u-E*c,t[9]=-a*l,t[2]=E-u*c,t[6]=_+p*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*f,p=l*g,_=c*f,E=c*g;t[0]=u+E*a,t[4]=_*a-p,t[8]=s*c,t[1]=s*g,t[5]=s*f,t[9]=-a,t[2]=p*a-_,t[6]=E+u*a,t[10]=s*l}else if(e.order==="ZXY"){let u=l*f,p=l*g,_=c*f,E=c*g;t[0]=u-E*a,t[4]=-s*g,t[8]=_+p*a,t[1]=p+_*a,t[5]=s*f,t[9]=E-u*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let u=s*f,p=s*g,_=a*f,E=a*g;t[0]=l*f,t[4]=_*c-p,t[8]=u*c+E,t[1]=l*g,t[5]=E*c+u,t[9]=p*c-_,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,p=s*c,_=a*l,E=a*c;t[0]=l*f,t[4]=E-u*g,t[8]=_*g+p,t[1]=g,t[5]=s*f,t[9]=-a*f,t[2]=-c*f,t[6]=p*g+_,t[10]=u-E*g}else if(e.order==="XZY"){let u=s*l,p=s*c,_=a*l,E=a*c;t[0]=l*f,t[4]=-g,t[8]=c*f,t[1]=u*g+E,t[5]=s*f,t[9]=p*g-_,t[2]=_*g-p,t[6]=a*f,t[10]=E*g+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,Hp)}lookAt(e,t,i){let r=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Pn.crossVectors(i,Ci),Pn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Pn.crossVectors(i,Ci)),Pn.normalize(),Xs.crossVectors(Ci,Pn),r[0]=Pn.x,r[4]=Xs.x,r[8]=Ci.x,r[1]=Pn.y,r[5]=Xs.y,r[9]=Ci.y,r[2]=Pn.z,r[6]=Xs.z,r[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],f=i[1],g=i[5],u=i[9],p=i[13],_=i[2],E=i[6],m=i[10],d=i[14],T=i[3],w=i[7],A=i[11],C=i[15],S=r[0],h=r[4],y=r[8],I=r[12],L=r[1],F=r[5],G=r[9],N=r[13],O=r[2],V=r[6],$=r[10],k=r[14],te=r[3],X=r[7],j=r[11],we=r[15];return o[0]=s*S+a*L+l*O+c*te,o[4]=s*h+a*F+l*V+c*X,o[8]=s*y+a*G+l*$+c*j,o[12]=s*I+a*N+l*k+c*we,o[1]=f*S+g*L+u*O+p*te,o[5]=f*h+g*F+u*V+p*X,o[9]=f*y+g*G+u*$+p*j,o[13]=f*I+g*N+u*k+p*we,o[2]=_*S+E*L+m*O+d*te,o[6]=_*h+E*F+m*V+d*X,o[10]=_*y+E*G+m*$+d*j,o[14]=_*I+E*N+m*k+d*we,o[3]=T*S+w*L+A*O+C*te,o[7]=T*h+w*F+A*V+C*X,o[11]=T*y+w*G+A*$+C*j,o[15]=T*I+w*N+A*k+C*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],f=e[2],g=e[6],u=e[10],p=e[14],_=e[3],E=e[7],m=e[11],d=e[15],T=l*p-c*u,w=a*p-c*g,A=a*u-l*g,C=s*p-c*f,S=s*u-l*f,h=s*g-a*f;return t*(E*T-m*w+d*A)-i*(_*T-m*C+d*S)+r*(_*w-E*C+d*h)-o*(_*A-E*S+m*h)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[1],s=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(s*f-a*c)-i*(o*f-a*l)+r*(o*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],f=e[8],g=e[9],u=e[10],p=e[11],_=e[12],E=e[13],m=e[14],d=e[15],T=t*a-i*s,w=t*l-r*s,A=t*c-o*s,C=i*l-r*a,S=i*c-o*a,h=r*c-o*l,y=f*E-g*_,I=f*m-u*_,L=f*d-p*_,F=g*m-u*E,G=g*d-p*E,N=u*d-p*m,O=T*N-w*G+A*F+C*L-S*I+h*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return e[0]=(a*N-l*G+c*F)*V,e[1]=(r*G-i*N-o*F)*V,e[2]=(E*h-m*S+d*C)*V,e[3]=(u*S-g*h-p*C)*V,e[4]=(l*L-s*N-c*I)*V,e[5]=(t*N-r*L+o*I)*V,e[6]=(m*A-_*h-d*w)*V,e[7]=(f*h-u*A+p*w)*V,e[8]=(s*G-a*L+c*y)*V,e[9]=(i*L-t*G-o*y)*V,e[10]=(_*S-E*A+d*T)*V,e[11]=(g*A-f*S-p*T)*V,e[12]=(a*I-s*F-l*y)*V,e[13]=(t*F-i*I+r*y)*V,e[14]=(E*w-_*C-m*T)*V,e[15]=(f*C-g*w+u*T)*V,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,f=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*s,0,c*l-r*a,f*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,f=s+s,g=a+a,u=o*c,p=o*f,_=o*g,E=s*f,m=s*g,d=a*g,T=l*c,w=l*f,A=l*g,C=i.x,S=i.y,h=i.z;return r[0]=(1-(E+d))*C,r[1]=(p+A)*C,r[2]=(_-w)*C,r[3]=0,r[4]=(p-A)*S,r[5]=(1-(u+d))*S,r[6]=(m+T)*S,r[7]=0,r[8]=(_+w)*h,r[9]=(m-T)*h,r[10]=(1-(u+E))*h,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let s=wr.set(r[0],r[1],r[2]).length(),a=wr.set(r[4],r[5],r[6]).length(),l=wr.set(r[8],r[9],r[10]).length();o<0&&(s=-s),ji.copy(this);let c=1/s,f=1/a,g=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=f,ji.elements[5]*=f,ji.elements[6]*=f,ji.elements[8]*=g,ji.elements[9]*=g,ji.elements[10]*=g,t.setFromRotationMatrix(ji),i.x=s,i.y=a,i.z=l,this}makePerspective(e,t,i,r,o,s,a=$t,l=!1){let c=this.elements,f=2*o/(t-e),g=2*o/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),_,E;if(l)_=o/(s-o),E=s*o/(s-o);else if(a===$t)_=-(s+o)/(s-o),E=-2*s*o/(s-o);else if(a===xn)_=-s/(s-o),E=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=g,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=$t,l=!1){let c=this.elements,f=2/(t-e),g=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),_,E;if(l)_=1/(s-o),E=s/(s-o);else if(a===$t)_=-2/(s-o),E=-(s+o)/(s-o);else if(a===xn)_=-1/(s-o),E=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=g,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qs.prototype.isMatrix4=!0;var rt=qs,wr=new P,ji=new rt,zp=new P(0,0,0),Hp=new P(1,1,1),Pn=new P,Xs=new P,Ci=new P;var Af=new rt,bf=new zi,Hi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],f=r[9],g=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-tt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Af,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var kp=0,wf=new P,Cr=new zi,_n=new rt,Ys=new P,Vo=new P,Vp=new P,Wp=new zi,Rf=new P(1,0,0),Cf=new P(0,1,0),Lf=new P(0,0,1),Pf={type:"added"},Xp={type:"removed"},Lr={type:"childadded",child:null},wl={type:"childremoved",child:null},Rl=!0,Cl=!0,vt=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new Hi,i=new zi,r=new P(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new qe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Rl,this.matrixWorldAutoUpdate=Cl,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(Rf,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Lf,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rf,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ys.copy(e):Ys.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Vo,Ys,this.up):_n.lookAt(Ys,Vo,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(_n),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xp),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*r,o[13]+=i-o[1]*t-o[5]*i-o[9]*r,o[14]+=r-o[2]*t-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let g=l[c];o(e.shapes,g)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),f=s(e.images),g=s(e.shapes),u=s(e.skeletons),p=s(e.animations),_=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),g.length>0&&(i.shapes=g),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl=e}};vt.DEFAULT_UP=new P(0,1,0);var Dn=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},en={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function Ll(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=Mf(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=Ll(s,o,e+1/3),this.g=Ll(s,o,e),this.b=Ll(s,o,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Bt){function i(o){o!==void 0&&parseFloat(o)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=Df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return nt.workingToColorSpace(si.copy(this),e),Math.round(tt(si.r*255,0,255))*65536+Math.round(tt(si.g*255,0,255))*256+Math.round(tt(si.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(si.copy(this),t);let i=si.r,r=si.g,o=si.b,s=Math.max(i,r,o),a=Math.min(i,r,o),l,c,f=(a+s)/2;if(a===s)l=0,c=0;else{let g=s-a;switch(c=f<=.5?g/(s+a):g/(2-s-a),s){case i:l=(r-o)/g+(r<o?6:0);break;case r:l=(o-i)/g+2;break;case o:l=(i-r)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=Bt){nt.workingToColorSpace(si.copy(this),e);let t=si.r,i=si.g,r=si.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(en),this.setHSL(en.h+e,en.s+t,en.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(en),e.getHSL(Qn),en.s===0&&(en.h=Qn.h),Qn.s===0&&(Qn.h=en.h);let i=zs(en.h,Qn.h,t),r=zs(en.s,Qn.s,t),o=zs(en.l,Qn.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new We;We.NAMES=Df;var Wo=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var tn=new P,Mn=new P,Pl=new P,Sn=new P,Pr=new P,Dr=new P,If=new P,Dl=new P,Il=new P,Ul=new P,Nl=new pt,Fl=new pt,Ol=new pt,Xo=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),tn.subVectors(e,t),r.cross(tn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){tn.subVectors(r,t),Mn.subVectors(i,t),Pl.subVectors(e,t);let s=tn.dot(tn),a=tn.dot(Mn),l=tn.dot(Pl),c=Mn.dot(Mn),f=Mn.dot(Pl),g=s*c-a*a;if(g===0)return o.set(0,0,0),null;let u=1/g,p=(c*l-a*f)*u,_=(s*f-a*l)*u;return o.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,i,r,o,s,a,l){return this.getBarycoord(e,t,i,r,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Sn.x),l.addScaledVector(s,Sn.y),l.addScaledVector(a,Sn.z),l)}static getInterpolatedAttribute(e,t,i,r,o,s){return Nl.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Nl.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,i),Ol.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Nl,o.x),s.addScaledVector(Fl,o.y),s.addScaledVector(Ol,o.z),s}static isFrontFacing(e,t,i,r){return tn.subVectors(i,t),Mn.subVectors(e,t),tn.cross(Mn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),tn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,s,a;Pr.subVectors(r,i),Dr.subVectors(o,i),Dl.subVectors(e,i);let l=Pr.dot(Dl),c=Dr.dot(Dl);if(l<=0&&c<=0)return t.copy(i);Il.subVectors(e,r);let f=Pr.dot(Il),g=Dr.dot(Il);if(f>=0&&g<=f)return t.copy(r);let u=l*g-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return s=l/(l-f),t.copy(i).addScaledVector(Pr,s);Ul.subVectors(e,o);let p=Pr.dot(Ul),_=Dr.dot(Ul);if(_>=0&&p<=_)return t.copy(o);let E=p*c-l*_;if(E<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Dr,a);let m=f*_-p*g;if(m<=0&&g-f>=0&&p-_>=0)return If.subVectors(o,r),a=(g-f)/(g-f+(p-_)),t.copy(r).addScaledVector(If,a);let d=1/(m+E+u);return s=E*d,a=u*d,t.copy(i).addScaledVector(Pr,s).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var ki=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,nn):nn.fromBufferAttribute(o,s),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ks.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ks.copy(i.boundingBox)),Ks.applyMatrix4(e.matrixWorld),this.union(Ks)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qo),Zs.subVectors(this.max,qo),Ir.subVectors(e.a,qo),Ur.subVectors(e.b,qo),Nr.subVectors(e.c,qo),!Bl(qp,Ir,Ur,Nr,Zs)))return!1;In.subVectors(Ur,Ir),Un.subVectors(Nr,Ur),jn.subVectors(Ir,Nr);let t=[0,-In.z,In.y,0,-Un.z,Un.y,0,-jn.z,jn.y,In.z,0,-In.x,Un.z,0,-Un.x,jn.z,0,-jn.x,-In.y,In.x,0,-Un.y,Un.x,0,-jn.y,jn.x,0];return Bl(t,Ir,Ur,Nr,Zs)?(Js.crossVectors(In,Un),t=[Js.x,Js.y,Js.z],Bl(t,Ir,Ur,Nr,Zs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vn=[new P,new P,new P,new P,new P,new P,new P,new P],nn=new P,Ks=new ki,Ir=new P,Ur=new P,Nr=new P,In=new P,Un=new P,jn=new P,qo=new P,Zs=new P,Js=new P,er=new P,qp=[1,0,0,0,1,0,0,0,1];function Bl(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){er.fromArray(n,o);let a=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),f=i.dot(er);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Gt=new P,$s=new le,Yp=0,ai=class extends Mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uf,this.updateRanges=[],this.gpuType=Ot,this.version=0,this._normalizationScale=e!==void 0?Hs(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vf(e,this.array)}};var Fr=class extends ai{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Or=class extends ai{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends ai{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Kp=new ki,Yo=new P,Gl=new P,Li=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kp.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Yo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(Gl)),this.expandByPoint(Yo.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Zp=0,Vi=new rt,zl=new vt,Br=new P,Pi=new ki,Ko=new ki,hn=new P,Qs=new P,js=new P,yt=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?Or:Fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new qe().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,i){return Vi.makeTranslation(e,t,i),this.applyMatrix4(Vi),this}scale(e,t,i){return Vi.makeScale(e,t,i),this.applyMatrix4(Vi),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];Pi.setFromBufferAttribute(o),this.morphTargetsRelative?(Qs.addVectors(this.boundingBox.min,Pi.min),js.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Qs),this.boundingBox.expandByPoint(js)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Qs.addVectors(Pi.min,Ko.min),js.addVectors(Pi.max,Ko.max),Pi.expandByPoint(Qs),Pi.expandByPoint(js)):(Pi.expandByPoint(Ko.min),Pi.expandByPoint(Ko.max))}Pi.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)hn.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(hn));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)hn.fromBufferAttribute(a,c),l&&(Br.fromBufferAttribute(e,c),hn.add(Br)),r=Math.max(r,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new ai(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new P,l[I]=new P;let f=new P,g=new P,u=new P,p=new le,_=new le,E=new le,m=new P,d=new P;function T(I,L,F){c[I]=c[L]=c[F]=1,f.fromBufferAttribute(i,I),g.fromBufferAttribute(i,L),u.fromBufferAttribute(i,F),p.fromBufferAttribute(o,I),_.fromBufferAttribute(o,L),E.fromBufferAttribute(o,F),g.sub(f),u.sub(f),_.sub(p),E.sub(p);let G=1/(_.x*E.y-E.x*_.y);isFinite(G)&&(m.copy(g).multiplyScalar(E.y).addScaledVector(u,-_.y).multiplyScalar(G),d.copy(u).multiplyScalar(_.x).addScaledVector(g,-E.x).multiplyScalar(G),a[I].add(m),a[L].add(m),a[F].add(m),l[I].add(d),l[L].add(d),l[F].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,L=w.length;I<L;++I){let F=w[I],G=F.start,N=F.count;for(let O=G,V=Math.min(e.count,G+N);O<V;O+=3)T(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new P,C=new P,S=new P,h=new P;function y(I){S.fromBufferAttribute(r,I),h.copy(S);let L=a[I];A.copy(L),A.sub(S.multiplyScalar(S.dot(L))).normalize(),A.lengthSq()===0&&(Math.abs(h.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(h,A).normalize()),C.crossVectors(h,L);let G=C.dot(l[I])<0?-1:1;s.setXYZW(I,A.x,A.y,A.z,G)}for(let I=0,L=i.count;I<L;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ai(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new P,o=new P,s=new P,a=new P,l=new P,c=new P,f=new P,g=new P;if(e)for(let u=0,p=e.count;u<p;u+=3){let _=e.getX(u+0),E=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,E),s.fromBufferAttribute(t,m),f.subVectors(s,o),g.subVectors(r,o),f.cross(g),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),f.subVectors(s,o),g.subVectors(r,o),f.cross(g),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,g=a.normalized,u=new c.constructor(l.length*f),p=0,_=0;for(let E=0,m=l.length;E<m;E++){a.isInterleavedBufferAttribute?p=l[E]*a.data.stride+a.offset:p=l[E]*f;for(let d=0;d<f;d++)u[_++]=c[p++]}return new ai(u,f,g)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let f=0,g=c.length;f<g;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let g=0,u=c.length;g<u;g++){let p=c[g];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let o=e.morphAttributes;for(let c in o){let f=[],g=o[c];for(let u=0,p=g.length;u<p;u++)f.push(g[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,f=s.length;c<f;c++){let g=s[c];this.addGroup(g.start,g.count,g.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hl=new P,Jp=new P,$p=new qe,Di=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Hl.subVectors(i,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Hl),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$p.getNormalMatrix(e),r=this.coplanarPoint(Hl).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var Qp=0,vi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=fn(),this.name="",this.type="Material",this.blending=wn,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ms,this.blendDst=Ss,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Cn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yn=new P,kl=new P,ea=new P,ta=new P,Gr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kl.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ta.copy(this.origin).sub(kl);let o=e.distanceTo(t)*.5,s=-this.direction.dot(ea),a=ta.dot(this.direction),l=-ta.dot(ea),c=ta.lengthSq(),f=Math.abs(1-s*s),g,u,p,_;if(f>0)if(g=s*l-a,u=s*a-l,_=o*f,g>=0)if(u>=-_)if(u<=_){let E=1/f;g*=E,u*=E,p=g*(g+s*u+2*a)+u*(s*g+u+2*l)+c}else u=o,g=Math.max(0,-(s*u+a)),p=-g*g+u*(u+2*l)+c;else u=-o,g=Math.max(0,-(s*u+a)),p=-g*g+u*(u+2*l)+c;else u<=-_?(g=Math.max(0,-(-s*o+a)),u=g>0?-o:Math.min(Math.max(-o,-l),o),p=-g*g+u*(u+2*l)+c):u<=_?(g=0,u=Math.min(Math.max(-o,-l),o),p=u*(u+2*l)+c):(g=Math.max(0,-(s*o+a)),u=g>0?o:Math.min(Math.max(-o,-l),o),p=-g*g+u*(u+2*l)+c);else u=s>0?-o:o,g=Math.max(0,-(s*u+a)),p=-g*g+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(kl).addScaledVector(ea,u),p}intersectSphere(e,t){if(e.radius<0)return null;yn.subVectors(e.center,this.origin);let i=yn.dot(this.direction),r=yn.dot(yn)-i*i,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,l,c=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(o=(e.min.y-u.y)*f,s=(e.max.y-u.y)*f):(o=(e.max.y-u.y)*f,s=(e.min.y-u.y)*f),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),g>=0?(a=(e.min.z-u.z)*g,l=(e.max.z-u.z)*g):(a=(e.max.z-u.z)*g,l=(e.min.z-u.z)*g),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,i,r,o){let s=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,g=e.x-s.x,u=e.y-s.y,p=e.z-s.z,_=t.x-s.x,E=t.y-s.y,m=t.z-s.z,d=i.x-s.x,T=i.y-s.y,w=i.z-s.z,A=Math.abs(l),C=Math.abs(c),S=Math.abs(f),h,y,I,L,F,G,N,O,V,$,k,te;if(A>=C&&A>=S?(I=l,G=g,V=_,te=d,l>=0?(h=c,y=f,L=u,F=p,N=E,O=m,$=T,k=w):(h=f,y=c,L=p,F=u,N=m,O=E,$=w,k=T)):C>=S?(I=c,G=u,V=E,te=T,c>=0?(h=f,y=l,L=p,F=g,N=m,O=_,$=w,k=d):(h=l,y=f,L=g,F=p,N=_,O=m,$=d,k=w)):(I=f,G=p,V=m,te=w,f>=0?(h=l,y=c,L=g,F=u,N=_,O=E,$=d,k=T):(h=c,y=l,L=u,F=g,N=E,O=_,$=T,k=d)),I===0)return null;let X=h/I,j=y/I,we=1/I,Re=L-X*G,ot=F-j*G,H=N-X*V,Ge=O-j*V,Ue=$-X*te,Ye=k-j*te,Ce=Ue*Ge-Ye*H,et=Re*Ye-ot*Ue,Mt=H*ot-Ge*Re;if(r){if(Ce<0||et<0||Mt<0)return null}else if((Ce<0||et<0||Mt<0)&&(Ce>0||et>0||Mt>0))return null;let K=Ce+et+Mt;if(K===0)return null;let ee=we*(Ce*G+et*V+Mt*te);return(K>0?ee<0:ee>0)?null:this.at(ee/K,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Nn=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=vs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Uf=new rt,tr=new Gr,ia=new Li,Nf=new P,na=new P,ra=new P,oa=new P,Ff=new P,Of=new P,Bf=new P,sa=new le,aa=new le,la=new le,Vl=new pt,ca=new pt,Gf=new P,fa=new P,_t=class extends vt{constructor(e=new yt,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,o=r.attributes[e],s=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(o,t);let l=this.morphTargetInfluences;if(s&&l){ca.setScalar(0);for(let c=0,f=s.length;c<f;c++){let g=l[c];g!==0&&(Vl.fromBufferAttribute(s[c],t),a?ca.addScaledVector(Vl,g):ca.addScaledVector(Vl.sub(i),g))}i.add(ca)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(o),tr.copy(e.ray).recast(e.near),!(ia.containsPoint(tr.origin)===!1&&(tr.intersectSphere(ia,Nf)===null||tr.origin.distanceToSquared(Nf)>(e.far-e.near)**2))&&(Uf.copy(o).invert(),tr.copy(e.ray).applyMatrix4(Uf),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let r,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,g=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(s))for(let _=0,E=u.length;_<E;_++){let m=u[_],d=s[m.materialIndex],T=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let A=T,C=w;A<C;A+=3){let S=a.getX(A),h=a.getX(A+1),y=a.getX(A+2);r=ha(this,d,e,i,c,f,g,S,h,y),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,p.start),E=Math.min(a.count,p.start+p.count);for(let m=_,d=E;m<d;m+=3){let T=a.getX(m),w=a.getX(m+1),A=a.getX(m+2);r=ha(this,s,e,i,c,f,g,T,w,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,E=u.length;_<E;_++){let m=u[_],d=s[m.materialIndex],T=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let A=T,C=w;A<C;A+=3){let S=A,h=A+1,y=A+2;r=ha(this,d,e,i,c,f,g,S,h,y),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,p.start),E=Math.min(l.count,p.start+p.count);for(let m=_,d=E;m<d;m+=3){let T=m,w=m+1,A=m+2;r=ha(this,s,e,i,c,f,g,T,w,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function jp(n,e,t,i,r,o,s,a){let l;if(e.side===bt?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===Oi,a),l===null)return null;fa.copy(a),fa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:n}}function ha(n,e,t,i,r,o,s,a,l,c){n.getVertexAttribute("position",a,na),n.getVertexAttribute("position",l,ra),n.getVertexAttribute("position",c,oa);let f=jp(n,e,t,i,na,ra,oa,Gf);if(f){let g=new P;Xo.getBarycoord(Gf,na,ra,oa,g),r&&(n.getVertexAttribute("uv",a,sa),n.getVertexAttribute("uv",l,aa),n.getVertexAttribute("uv",c,la),f.uv=new le().addScaledVector(sa,g.x).addScaledVector(aa,g.y).addScaledVector(la,g.z)),o&&(n.getVertexAttribute("uv1",a,sa),n.getVertexAttribute("uv1",l,aa),n.getVertexAttribute("uv1",c,la),f.uv1=new le().addScaledVector(sa,g.x).addScaledVector(aa,g.y).addScaledVector(la,g.z)),s&&(n.getVertexAttribute("normal",a,Ff),n.getVertexAttribute("normal",l,Of),n.getVertexAttribute("normal",c,Bf),f.normal=new P().addScaledVector(Ff,g.x).addScaledVector(Of,g.y).addScaledVector(Bf,g.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Xo.getNormal(na,ra,oa,u.normal),f.face=u,f.barycoord=g}return f}var zr=class extends wt{constructor(e=null,t=1,i=1,r,o,s,a,l,c=xt,f=xt,g,u){super(null,s,a,l,c,f,r,o,g,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zo=class extends ai{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Hr=new rt,zf=new rt,ua=[],Hf=new ki,em=new rt,Jo=new _t,$o=new Li,Qo=class extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,em)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),Hf.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(Hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),$o.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union($o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(i),e.ray.intersectsSphere($o)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Hr),zf.multiplyMatrices(i,Hr),Jo.matrixWorld=zf,Jo.raycast(e,ua);for(let s=0,a=ua.length;s<a;s++){let l=ua[s];l.instanceId=o,l.object=this,t.push(l)}ua.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(r*this.count),r,this.count,mr,Ot));let o=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let a=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return o[l]=a,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}};var ir=new Li,tm=new le(.5,.5),da=new P,rn=class{constructor(e=new Di,t=new Di,i=new Di,r=new Di,o=new Di,s=new Di){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$t,i=!1){let r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],f=o[4],g=o[5],u=o[6],p=o[7],_=o[8],E=o[9],m=o[10],d=o[11],T=o[12],w=o[13],A=o[14],C=o[15];if(r[0].setComponents(c-s,p-f,d-_,C-T).normalize(),r[1].setComponents(c+s,p+f,d+_,C+T).normalize(),r[2].setComponents(c+a,p+g,d+E,C+w).normalize(),r[3].setComponents(c-a,p-g,d-E,C-w).normalize(),i)r[4].setComponents(l,u,m,A).normalize(),r[5].setComponents(c-l,p-u,d-m,C-A).normalize();else if(r[4].setComponents(c-l,p-u,d-m,C-A).normalize(),t===$t)r[5].setComponents(c+l,p+u,d+m,C+A).normalize();else if(t===xn)r[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=tm.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(da.x=r.normal.x>0?e.max.x:e.min.x,da.y=r.normal.y>0?e.max.y:e.min.y,da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kf=new rt,pa=class n{constructor(){this.coordinateSystem=$t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let o=t[r];kf.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new rn),i[r].setFromProjectionMatrix(kf,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rn),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ma=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var Vf=new rt,Wl=new Gr,ga=new Li,xa=new P,jo=class extends vt{constructor(e=new yt,t=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),ga.radius+=o,e.ray.intersectsSphere(ga)===!1)return;Vf.copy(r).invert(),Wl.copy(e.ray).applyMatrix4(Vf);let a=o/r.getMaxScaleOnAxis(),l=a*a,c=i.index,g=i.attributes.position;if(c!==null){let u=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let _=u,E=p;_<E;_++){let m=c.getX(_);xa.fromBufferAttribute(g,m),Wf(xa,m,l,r,e,t,this)}}else{let u=Math.max(0,s.start),p=Math.min(g.count,s.start+s.count);for(let _=u,E=p;_<E;_++)xa.fromBufferAttribute(g,_),Wf(xa,_,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Wf(n,e,t,i,r,o,s){let a=Wl.distanceSqToPoint(n);if(a<t){let l=new P;Wl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var kr=class extends wt{constructor(e=[],t=Ai,i,r,o,s,a,l,c,f){super(e,t,i,r,o,s,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Fn=class extends wt{constructor(e,t,i,r,o,s,a,l,c){super(e,t,i,r,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var on=class extends wt{constructor(e,t,i=ri,r,o,s,a=xt,l=xt,c,f=wi,g=1){if(f!==wi&&f!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:g};super(u,r,o,s,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ln(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var Vr=class extends on{constructor(e,t=ri,i=Ai,r,o,s=xt,a=xt,l,c=wi){let f={width:e,height:e,depth:1},g=[f,f,f,f,f,f];super(e,e,t,i,r,o,s,a,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var Ii=class n extends yt{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],f=[],g=[],u=0,p=0;_("z","y","x",-1,-1,i,t,e,s,o,0),_("z","y","x",1,-1,i,t,-e,s,o,1),_("x","z","y",1,1,e,i,t,r,s,2),_("x","z","y",1,-1,e,i,-t,r,s,3),_("x","y","z",1,-1,e,t,i,r,o,4),_("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(g,2));function _(E,m,d,T,w,A,C,S,h,y,I){let L=A/h,F=C/y,G=A/2,N=C/2,O=S/2,V=h+1,$=y+1,k=0,te=0,X=new P;for(let j=0;j<$;j++){let we=j*F-N;for(let Re=0;Re<V;Re++){let ot=Re*L-G;X[E]=ot*T,X[m]=we*w,X[d]=O,c.push(X.x,X.y,X.z),X[E]=0,X[m]=0,X[d]=S>0?1:-1,f.push(X.x,X.y,X.z),g.push(Re/h),g.push(1-j/y),k+=1}}for(let j=0;j<y;j++)for(let we=0;we<h;we++){let Re=u+we+V*j,ot=u+we+V*(j+1),H=u+(we+1)+V*(j+1),Ge=u+(we+1)+V*j;l.push(Re,ot,Ge),l.push(ot,H,Ge),te+=6}a.addGroup(p,te,I),p+=te,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _a=class n extends yt{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),o=Math.floor(o);let f=[],g=[],u=[],p=[],_=0,E=[],m=i/2,d=0;T(),s===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2));function T(){let A=new P,C=new P,S=0,h=(t-e)/i;for(let y=0;y<=o;y++){let I=[],L=y/o,F=L*(t-e)+e;for(let G=0;G<=r;G++){let N=G/r,O=N*l+a,V=Math.sin(O),$=Math.cos(O);C.x=F*V,C.y=-L*i+m,C.z=F*$,g.push(C.x,C.y,C.z),A.set(V,h,$).normalize(),u.push(A.x,A.y,A.z),p.push(N,1-L),I.push(_++)}E.push(I)}for(let y=0;y<r;y++)for(let I=0;I<o;I++){let L=E[I][y],F=E[I+1][y],G=E[I+1][y+1],N=E[I][y+1];(e>0||I!==0)&&(f.push(L,F,N),S+=3),(t>0||I!==o-1)&&(f.push(F,G,N),S+=3)}c.addGroup(d,S,0),d+=S}function w(A){let C=_,S=new le,h=new P,y=0,I=A===!0?e:t,L=A===!0?1:-1;for(let G=1;G<=r;G++)g.push(0,m*L,0),u.push(0,L,0),p.push(.5,.5),_++;let F=_;for(let G=0;G<=r;G++){let O=G/r*l+a,V=Math.cos(O),$=Math.sin(O);h.x=I*$,h.y=m*L,h.z=I*V,g.push(h.x,h.y,h.z),u.push(0,L,0),S.x=V*.5+.5,S.y=$*.5*L+.5,p.push(S.x,S.y),_++}for(let G=0;G<r;G++){let N=C+G,O=F+G;A===!0?f.push(O,O+1,N):f.push(O+1,O,N),y+=3}c.addGroup(d,y,A===!0?1:2),d+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jl={};Np(Jl,{ArcCurve:()=>Ma,CatmullRomCurve3:()=>Xr,CubicBezierCurve:()=>Sa,CubicBezierCurve3:()=>va,EllipseCurve:()=>Wr,LineCurve:()=>ya,LineCurve3:()=>Ea,QuadraticBezierCurve:()=>Ta,QuadraticBezierCurve3:()=>qr,SplineCurve:()=>Yr});var zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,o=i.length,s;t?s=t:s=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-s,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===s)return r/(o-1);let f=i[r],u=i[r+1]-f,p=(s-f)/u;return(r+p)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);let s=this.getPoint(r),a=this.getPoint(o),l=t||(s.isVector2?new le:new P);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,r=[],o=[],s=[],a=new P,l=new rt;for(let p=0;p<=e;p++){let _=p/e;r[p]=this.getTangentAt(_,new P)}o[0]=new P,s[0]=new P;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),g=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=c&&(c=f,i.set(1,0,0)),g<=c&&(c=g,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),s[p]=s[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(tt(r[p-1].dot(r[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,_))}s[p].crossVectors(r[p],o[p])}if(t===!0){let p=Math.acos(tt(o[0].dot(o[e]),-1,1));p/=e,r[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let _=1;_<=e;_++)o[_].applyMatrix4(l.makeRotationAxis(r[_],p*_)),s[_].crossVectors(r[_],o[_])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};var Wr=class extends zt{constructor(e=0,t=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){let i=t,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),g=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*g+this.aX,c=u*g+p*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var Ma=class extends Wr{constructor(e,t,i,r,o,s){super(e,t,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Kl(){let n=0,e=0,t=0,i=0;function r(o,s,a,l){n=o,e=a,t=-3*o+3*s-2*a-l,i=2*o-2*s+a+l}return{initCatmullRom:function(o,s,a,l,c){r(s,a,c*(a-o),c*(l-s))},initNonuniformCatmullRom:function(o,s,a,l,c,f,g){let u=(s-o)/c-(a-o)/(c+f)+(a-s)/f,p=(a-s)/f-(l-s)/(f+g)+(l-a)/g;u*=f,p*=f,r(s,a,u,p)},calc:function(o){let s=o*o,a=s*o;return n+e*o+t*s+i*a}}}var Xf=new P,qf=new P,Xl=new Kl,ql=new Kl,Yl=new Kl,Xr=class extends zt{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){let i=t,r=this.points,o=r.length,s=(o-(this.closed?0:1))*e,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,f;this.closed||a>0?c=r[(a-1)%o]:(qf.subVectors(r[0],r[1]).add(r[0]),c=qf);let g=r[a%o],u=r[(a+1)%o];if(this.closed||a+2<o?f=r[(a+2)%o]:(Xf.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=Xf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(g),p),E=Math.pow(g.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(f),p);E<1e-4&&(E=1),_<1e-4&&(_=E),m<1e-4&&(m=E),Xl.initNonuniformCatmullRom(c.x,g.x,u.x,f.x,_,E,m),ql.initNonuniformCatmullRom(c.y,g.y,u.y,f.y,_,E,m),Yl.initNonuniformCatmullRom(c.z,g.z,u.z,f.z,_,E,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,g.x,u.x,f.x,this.tension),ql.initCatmullRom(c.y,g.y,u.y,f.y,this.tension),Yl.initCatmullRom(c.z,g.z,u.z,f.z,this.tension));return i.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zl(n,e,t,i,r){let o=(i-e)*.5,s=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+s)*l+(-3*t+3*i-2*o-s)*a+o*n+t}function im(n,e){let t=1-n;return t*t*e}function nm(n,e){return 2*(1-n)*n*e}function rm(n,e){return n*n*e}function nr(n,e,t,i){return im(n,e)+nm(n,t)+rm(n,i)}function om(n,e){let t=1-n;return t*t*t*e}function sm(n,e){let t=1-n;return 3*t*t*n*e}function am(n,e){return 3*(1-n)*n*n*e}function lm(n,e){return n*n*n*e}function rr(n,e,t,i,r){return om(n,e)+sm(n,t)+am(n,i)+lm(n,r)}var Sa=class extends zt{constructor(e=new le,t=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new le){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(rr(e,r.x,o.x,s.x,a.x),rr(e,r.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var va=class extends zt{constructor(e=new P,t=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(rr(e,r.x,o.x,s.x,a.x),rr(e,r.y,o.y,s.y,a.y),rr(e,r.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var ya=class extends zt{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Ea=class extends zt{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Ta=class extends zt{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(nr(e,r.x,o.x,s.x),nr(e,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var qr=class extends zt{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(nr(e,r.x,o.x,s.x),nr(e,r.y,o.y,s.y),nr(e,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Yr=class extends zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,r=this.points,o=(r.length-1)*e,s=Math.floor(o),a=o-s,l=r[s===0?s:s-1],c=r[s],f=r[s>r.length-2?r.length-1:s+1],g=r[s>r.length-3?r.length-1:s+2];return i.set(Zl(a,l.x,c.x,f.x,g.x),Zl(a,l.y,c.y,f.y,g.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}};var Aa=class n extends yt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=tt(r,0,Math.PI*2);let o=[],s=[],a=[],l=[],c=[],f=1/t,g=new P,u=new le,p=new P,_=new P,E=new P,m=0,d=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:m=e[T+1].x-e[T].x,d=e[T+1].y-e[T].y,p.x=d*1,p.y=-m,p.z=d*0,E.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:E.normalize(),l.push(E.x,E.y,E.z);break;default:m=e[T+1].x-e[T].x,d=e[T+1].y-e[T].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.x+=E.x,p.y+=E.y,p.z+=E.z,p.normalize(),l.push(p.x,p.y,p.z),E.copy(_)}for(let T=0;T<=t;T++){let w=i+T*f*r,A=Math.sin(w),C=Math.cos(w);for(let S=0;S<=e.length-1;S++){g.x=e[S].x*A,g.y=e[S].y,g.z=e[S].x*C,s.push(g.x,g.y,g.z),u.x=T/t,u.y=S/(e.length-1),a.push(u.x,u.y);let h=l[3*S+0]*A,y=l[3*S+1],I=l[3*S+0]*C;c.push(h,y,I)}}for(let T=0;T<t;T++)for(let w=0;w<e.length-1;w++){let A=w+T*e.length,C=A,S=A+e.length,h=A+e.length+1,y=A+1;o.push(C,S,y),o.push(h,y,S)}this.setIndex(o),this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var di=class n extends yt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,g=e/a,u=t/l,p=[],_=[],E=[],m=[];for(let d=0;d<f;d++){let T=d*u-s;for(let w=0;w<c;w++){let A=w*g-o;_.push(A,-T,0),E.push(0,0,1),m.push(w/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<a;T++){let w=T+c*d,A=T+c*(d+1),C=T+1+c*(d+1),S=T+1+c*d;p.push(w,A,S),p.push(A,C,S)}this.setIndex(p),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(E,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ba=class n extends yt{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+a,Math.PI),c=0,f=[],g=new P,u=new P,p=[],_=[],E=[],m=[];for(let d=0;d<=i;d++){let T=[],w=d/i,A=s+w*a,C=e*Math.cos(A),S=Math.sqrt(e*e-C*C),h=0;d===0&&s===0?h=.5/t:d===i&&l===Math.PI&&(h=-.5/t);for(let y=0;y<=t;y++){let I=y/t,L=r+I*o;g.x=-S*Math.cos(L),g.y=C,g.z=S*Math.sin(L),_.push(g.x,g.y,g.z),u.copy(g).normalize(),E.push(u.x,u.y,u.z),m.push(I+h,1-w),T.push(c++)}f.push(T)}for(let d=0;d<i;d++)for(let T=0;T<t;T++){let w=f[d][T+1],A=f[d][T],C=f[d+1][T],S=f[d+1][T+1];(d!==0||s>0)&&p.push(w,A,S),(d!==i-1||l<Math.PI)&&p.push(A,C,S)}this.setIndex(p),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(E,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wa=class n extends yt{constructor(e=new qr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:o};let s=e.computeFrenetFrames(t,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new P,l=new P,c=new le,f=new P,g=[],u=[],p=[],_=[];E(),this.setIndex(_),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2));function E(){for(let w=0;w<t;w++)m(w);m(o===!1?t:0),T(),d()}function m(w){f=e.getPointAt(w/t,f);let A=s.normals[w],C=s.binormals[w];for(let S=0;S<=r;S++){let h=S/r*Math.PI*2,y=Math.sin(h),I=-Math.cos(h);l.x=I*A.x+y*C.x,l.y=I*A.y+y*C.y,l.z=I*A.z+y*C.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,g.push(a.x,a.y,a.z)}}function d(){for(let w=1;w<=t;w++)for(let A=1;A<=r;A++){let C=(r+1)*(w-1)+(A-1),S=(r+1)*w+(A-1),h=(r+1)*w+A,y=(r+1)*(w-1)+A;_.push(C,S,y),_.push(S,h,y)}}function T(){for(let w=0;w<=t;w++)for(let A=0;A<=r;A++)c.x=w/t,c.y=A/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Jl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function En(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Yf(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Yf(r[0])){let o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[t][i]=o}else e[t][i]=r.slice();else e[t][i]=r}}return e}function li(n){let e={};for(let t=0;t<n.length;t++){let i=En(n[t]);for(let r in i)e[r]=i[r]}return e}function Yf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ra(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Zf={clone:En,merge:li};var Jf=`
void main() {
gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var $f=`
void main() {
gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Qt=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=En(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(r.value);break;case"v2":this.uniforms[i].value=new le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new P().fromArray(r.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var Ca=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pt=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var La=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Pa=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Kr=class extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var es=class extends Kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};var $l=new rt,Qf=new P,jf=new P,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rn,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qf),jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){$l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($l,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,s=r?r.z/o.x:1,a=r?r.w/o.y:1,l=r?r.x/o.x:0,c=r?r.y/o.y:0;e.coordinateSystem===xn||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ia=new P,Ua=new zi,un=new P,Zr=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=$t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ia,Ua,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,Ua,un.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ia,Ua,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,Ua,un.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}};var On=new P,eh=new le,th=new le,Wi=class extends Zr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Jr=class extends Zr{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,s=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Na=class extends Da{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var ts=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Na}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $r=-90,Qr=1,jr=class extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wi($r,Qr,e,t);r.layers=this.layers,this.add(r);let o=new Wi($r,Qr,e,t);o.layers=this.layers,this.add(o);let s=new Wi($r,Qr,e,t);s.layers=this.layers,this.add(s);let a=new Wi($r,Qr,e,t);a.layers=this.layers,this.add(a);let l=new Wi($r,Qr,e,t);l.layers=this.layers,this.add(l);let c=new Wi($r,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===$t)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,f]=this.children,g=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(g,u,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}};function Ql(n,e,t,i){let r=cm(i);switch(t){case Is:return n*e;case mr:return n*e/r.components*r.byteLength;case gr:return n*e/r.components*r.byteLength;case Ri:return n*e*2/r.components*r.byteLength;case xr:return n*e*2/r.components*r.byteLength;case Us:return n*e*3/r.components*r.byteLength;case bi:return n*e*4/r.components*r.byteLength;case _r:return n*e*4/r.components*r.byteLength;case Mr:case Sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vr:case yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uo:case mo:return Math.max(n,16)*Math.max(e,8)/4;case ho:case po:return Math.max(n,8)*Math.max(e,8)/2;case go:case xo:case Mo:case So:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _o:case Yn:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case To:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case No:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fo:case Oo:case Bo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Go:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kn:case Ho:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(n){switch(n){case Yt:case Cs:return{byteLength:1,components:1};case mn:case Ls:case Kt:return{byteLength:2,components:1};case dr:case pr:return{byteLength:2,components:4};case ri:case ur:case Ot:return{byteLength:4,components:1};case Ps:case Ds:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ih(){let n=null,e=!1,t=null,i=null;function r(o,s){i=n.requestAnimationFrame(r),t(o,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function nh(n){let e=new WeakMap;function t(l,c){let f=l.array,g=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,g),l.onUploadCallback();let _;if(f instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=n.HALF_FLOAT;else if(f instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=n.SHORT;else if(f instanceof Uint32Array)_=n.UNSIGNED_INT;else if(f instanceof Int32Array)_=n.INT;else if(f instanceof Int8Array)_=n.BYTE;else if(f instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let g=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,g);else{u.sort(r);let p=0;for(let _=1;_<u.length;_++){let E=u[p],m=u[_];m.start<=E.start+E.count+1?E.count=Math.max(E.count,m.start+m.count-E.start):(++p,u[p]=m)}u.length=p+1;for(let _=0,E=u.length;_<E;_++){let m=u[_];n.bufferSubData(f,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:o,remove:s,update:a}}var rh=`
#ifdef USE_ALPHAHASH
if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif
`;var oh=`
#ifdef USE_ALPHAHASH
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
#endif
`;var sh=`
#ifdef USE_ALPHAMAP
diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif
`;var ah=`
#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif
`;var lh=`
#ifdef USE_ALPHATEST
#ifdef ALPHA_TO_COVERAGE
diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
if ( diffuseColor.a == 0.0 ) discard;
#else
if ( diffuseColor.a < alphaTest ) discard;
#endif
#endif
`;var ch=`
#ifdef USE_ALPHATEST
uniform float alphaTest;
#endif
`;var fh=`
#ifdef USE_AOMAP
float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
#if defined( STANDARD )
reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
#else
reflectedLight.indirectDiffuse *= ambientOcclusion;
#endif
#if defined( USE_CLEARCOAT ) 
clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
#endif
#if defined( USE_SHEEN ) 
sheenSpecularIndirect *= ambientOcclusion;
#endif
#if defined( STANDARD )
float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
#endif
#endif
`;var hh=`
#ifdef USE_AOMAP
uniform sampler2D aoMap;
uniform float aoMapIntensity;
#endif
`;var uh=`
#ifdef USE_BATCHING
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
vec4 getBatchingColor( const in float i ) {
int size = textureSize( batchingColorTexture, 0 ).x;
int j = int( i );
int x = j % size;
int y = j / size;
return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
}
#endif
`;var dh=`
#ifdef USE_BATCHING
mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var ph=`
vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
vPosition = vec3( position );
#endif
`;var mh=`
vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
vec3 objectTangent = vec3( tangent.xyz );
#endif
`;var gh=`
float G_BlinnPhong_Implicit(  ) {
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
float G = G_BlinnPhong_Implicit(  );
float D = D_BlinnPhong( shininess, dotNH );
return F * ( G * D );
} 
`;var xh=`
#ifdef USE_IRIDESCENCE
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
vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); 
vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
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
#endif
`;var _h=`
#ifdef USE_BUMPMAP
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
#endif
`;var Mh=`
#if NUM_CLIPPING_PLANES > 0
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
#endif
`;var Sh=`
#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif
`;var vh=`
#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
#endif
`;var yh=`
#if NUM_CLIPPING_PLANES > 0
vClipPosition = - mvPosition.xyz;
#endif
`;var Eh=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
diffuseColor *= vColor;
#endif
`;var Th=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
varying vec4 vColor;
#endif
`;var Ah=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
varying vec4 vColor;
#endif
`;var bh=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
vColor *= color;
#elif defined( USE_COLOR )
vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif
`;var wh=`
#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix 
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} 
`;var Rh=`
vec3 transformedNormal = objectNormal;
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
#endif
`;var Ch=`
#ifdef USE_DISPLACEMENTMAP
uniform sampler2D displacementMap;
uniform float displacementScale;
uniform float displacementBias;
#endif
`;var Lh=`
#ifdef USE_DISPLACEMENTMAP
transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif
`;var Ph=`
#ifdef USE_EMISSIVEMAP
vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
emissiveColor = sRGBTransferEOTF( emissiveColor );
#endif
totalEmissiveRadiance *= emissiveColor.rgb;
#endif
`;var Dh=`
#ifdef USE_EMISSIVEMAP
uniform sampler2D emissiveMap;
#endif
`;var Ih=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Uh=`
vec4 LinearTransferOETF( in vec4 value ) {
return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
`;var Nh=`
#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vec3 cameraToFrag;
if ( isOrthographic ) {
cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
} else {
cameraToFrag = normalize( vWorldPosition - cameraPosition );
}
vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
#ifdef ENVMAP_MODE_REFLECTION
vec3 reflectVec = reflect( cameraToFrag, worldNormal );
#else
vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
#endif
#else
vec3 reflectVec = vReflect;
#endif
#ifdef ENVMAP_TYPE_CUBE
vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
#ifdef ENVMAP_BLENDING_MULTIPLY
outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
#elif defined( ENVMAP_BLENDING_MIX )
outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
#elif defined( ENVMAP_BLENDING_ADD )
outgoingLight += envColor.xyz * specularStrength * reflectivity;
#endif
#endif
#endif
`;var Fh=`
#ifdef USE_ENVMAP
uniform float envMapIntensity;
uniform mat3 envMapRotation;
uniform samplerCube envMap;
#ifdef ENVMAP_TYPE_PMREM
float roughnessToMip( const in float roughness ) {
float r = clamp( roughness, 0.0, 1.0 );
return ENVMAP_MAX_LOD * r * ( 2.0 - r );
}
#endif
#endif
`;var Oh=`
#ifdef USE_ENVMAP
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
#endif
`;var Bh=`
#ifdef USE_ENVMAP
#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS
varying vec3 vWorldPosition;
#else
varying vec3 vReflect;
uniform float refractionRatio;
#endif
#endif
`;var Gh=`
#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vWorldPosition = worldPosition.xyz;
#else
vec3 cameraToVertex;
if ( isOrthographic ) {
cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
} else {
cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
}
vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
#ifdef ENVMAP_MODE_REFLECTION
vReflect = reflect( cameraToVertex, worldNormal );
#else
vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
#endif
#endif
#endif
`;var zh=`
#ifdef USE_FOG
vFogDepth = - mvPosition.z;
#endif
`;var Hh=`
#ifdef USE_FOG
varying float vFogDepth;
#endif
`;var kh=`
#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
#else
float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
#endif
gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif
`;var Vh=`
#ifdef USE_FOG
uniform vec3 fogColor;
varying float vFogDepth;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear;
uniform float fogFar;
#endif
#endif
`;var Wh=`
#ifdef USE_GRADIENTMAP
uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
float dotNL = dot( normal, lightDirection );
vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
#ifdef USE_GRADIENTMAP
return vec3( textureLod( gradientMap, coord, 0.0 ).r );
#else
vec2 fw = fwidth( coord ) * 0.5;
return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
#endif
}
`;var Xh=`
#ifdef USE_LIGHTMAP
uniform sampler2D lightMap;
uniform float lightMapIntensity;
#endif
`;var qh=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var Yh=`
varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var Kh=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
struct SunLight {
vec3 direction;
vec3 color;
};
uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
light.color = sunLight.color;
light.direction = sunLight.direction;
light.visible = true;
}
#endif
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
uniform sampler2D ltc_1; 
uniform sampler2D ltc_2; 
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
vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
float alpha = pow2( roughness );
float t = 2.0 * alpha / ( 1.0 + alpha );
float dotRL = dot( radianceVec, hemiLight.direction );
float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
#if ( NUM_HEMI_LIGHTS > 0 )
vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
#pragma unroll_loop_start
for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
}
#pragma unroll_loop_end
#endif
return radiance;
}
#include <lightprobes_pars_fragment>
`;var Zh=`
#ifdef USE_ANISOTROPY
vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
vec3 bentNormal = cross( bitangent, viewDir );
bentNormal = normalize( cross( bentNormal, bitangent ) );
return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
}
#endif
#ifdef USE_ENVMAP
vec3 getIBLIrradiance( const in vec3 normal ) {
#ifdef ENVMAP_TYPE_PMREM
vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
return PI * envMapColor.rgb * envMapIntensity;
#else
return vec3( 0.0 );
#endif
}
vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
#ifdef ENVMAP_TYPE_PMREM
vec3 reflectVec = reflect( - viewDir, normal );
reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
return envMapColor.rgb * envMapIntensity;
#else
return vec3( 0.0 );
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
#ifdef ENVMAP_TYPE_PMREM
vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
return envMapColor.rgb * envMapIntensity;
#else
return vec3( 0.0 );
#endif
}
#endif
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
#ifdef ENVMAP_TYPE_PMREM
return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
#else
return vec3( 0.0 );
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
#ifdef ENVMAP_TYPE_PMREM
return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
#else
return vec3( 0.0 );
#endif
}
#endif
#endif
#endif
`;var Jh=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var $h=`
varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var Qh=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var jh=`
varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var eu=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
float diffuseRoughnessFactor = diffuseRoughness;
#ifdef USE_DIFFUSE_ROUGHNESSMAP
diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
#endif
material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
material.specularColor = vec3( 0.04 );
material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
material.clearcoat = saturate( material.clearcoat ); 
material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
material.clearcoatRoughness += geometryRoughness;
material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
material.retroreflectivity = retroreflectivity;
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
material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif
`;var tu=`
uniform sampler2D dfgLUT;
struct PhysicalMaterial {
vec3 diffuseColor;
vec3 diffuseContribution;
vec3 specularColor;
vec3 specularColorBlended;
float roughness;
float metalness;
float specularF90;
float dispersion;
vec2 dfg;
vec3 multiScatteringCompensation;
#ifdef USE_DIFFUSE_ROUGHNESS
float diffuseRoughness;
#endif
#ifdef USE_RETROREFLECTION
float retroreflectivity;
#endif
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
vec3 iridescenceF0Dielectric;
vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
const float EON_EPSILON = 1e-7;
float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
float muComp = 1.0 - mu;
float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
return A * ( 1.0 + roughness * gOverPi );
}
vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
vec3 rho = saturate( diffuseColor );
if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
float dotNL = saturate( dot( normal, lightDir ) );
float dotNV = saturate( dot( normal, viewDir ) );
float s = dot( lightDir, viewDir ) - dotNL * dotNV;
float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
* max( EON_EPSILON, 1.0 - albedoV )
* max( EON_EPSILON, 1.0 - albedoL )
/ max( EON_EPSILON, 1.0 - averageAlbedo );
return singleScatter + multiScatter;
}
vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
vec3 rho = saturate( diffuseColor );
if ( roughness <= EON_EPSILON ) return rho;
float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
}
#endif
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
return 0.5 / max( gv + gl, EPSILON );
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
float roughness = max( material.clearcoatRoughness, 0.045 ); 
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
vec3 f0 = material.specularColorBlended;
float f90 = material.specularF90;
float roughness = max( material.roughness, 0.045 ); 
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
float alphaT = max( material.alphaT, alpha );
float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
float rInv = 1.0 / ( roughness + 0.1 );
float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
float DG = exp( a * dotNV + b );
return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
float dotNV = saturate( dot( normal, viewDir ) );
vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
#ifdef USE_IRIDESCENCE
vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
#else
vec3 Fr = specularColor;
#endif
vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
float Ess = fab.x + fab.y;
float Ems = 1.0 - Ess;
vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; 
vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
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
rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; 
rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
vec2 uv = LTC_Uv( normal, viewDir, roughness );
vec4 t1 = textureLod( ltc_1, uv, 0.0 );
vec4 t2 = textureLod( ltc_2, uv, 0.0 );
mat3 mInv = mat3(
vec3( t1.x, 0, t1.y ),
vec3(    0, 1,    0 ),
vec3( t1.z, 0, t1.w )
);
vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
#ifdef USE_CLEARCOAT
vec3 Ncc = geometryClearcoatNormal;
vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
mat3 mInvClearcoat = mat3(
vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
vec3(             0, 1,             0 ),
vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
);
vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
#endif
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
float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
irradiance *= sheenEnergyComp;
#endif
vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
#ifdef USE_RETROREFLECTION
vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
#endif
reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
vec3 halfDir = normalize( directLight.direction + geometryViewDir );
float dotVH = saturate( dot( geometryViewDir, halfDir ) );
vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
#ifdef USE_RETROREFLECTION
vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
F = mix( F, retroF, saturate( material.retroreflectivity ) );
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
#else
vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
#endif
reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
vec3 singleScattering = vec3( 0.0 );
vec3 multiScattering = vec3( 0.0 );
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
#else
computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
#else
vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
#endif
#ifdef USE_SHEEN
float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
diffuse *= sheenEnergyComp;
#endif
reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
#endif
vec3 singleScatteringDielectric = vec3( 0.0 );
vec3 multiScatteringDielectric = vec3( 0.0 );
vec3 singleScatteringMetallic = vec3( 0.0 );
vec3 multiScatteringMetallic = vec3( 0.0 );
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
#else
computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
#endif
vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
#ifdef USE_SHEEN
float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
indirectSpecular *= sheenEnergyComp;
#endif
reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
vec3 a = 2.0404 * albedo - 0.3324;
vec3 b = - 4.7951 * albedo + 0.6417;
vec3 c = 2.7552 * albedo + 0.6903;
return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}
`;var iu=`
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
vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
}
#endif
#ifdef STANDARD
float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
float EssMs = material.dfg.x + material.dfg.y;
material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
#endif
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
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
SunLight sunLight;
#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLightShadow;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
sunLight = sunLights[ i ];
getSunLightInfo( sunLight, directLight );
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
sunLightShadow = sunLightShadows[ i ];
directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
#if ( NUM_HEMI_LIGHTS > 0 )
#pragma unroll_loop_start
for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
}
#pragma unroll_loop_end
#endif
#if NUM_LIGHT_PROBE_GRIDS > 0
vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
int probeGrid = - 1;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
}
#pragma unroll_loop_end
#pragma unroll_loop_start
for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
}
#pragma unroll_loop_end
#endif
#endif
#if defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
#else
vec3 radianceNormal = geometryNormal;
#endif
vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
#ifdef USE_RETROREFLECTION
radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
#endif
vec3 clearcoatRadiance = vec3( 0.0 );
#ifdef USE_CLEARCOAT
clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
#endif
#endif
`;var nu=`
#if defined( RE_IndirectDiffuse )
#ifdef USE_LIGHTMAP
vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
irradiance += lightMapIrradiance;
#endif
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
irradiance += getIBLIrradiance( geometryNormal );
#endif
#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
#else
vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
#ifdef USE_RETROREFLECTION
#ifdef USE_ANISOTROPY
vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
#else
vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
#endif
radiance += iblRadiance;
#ifdef USE_CLEARCOAT
clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
#endif
#endif
`;var ru=`
#if defined( RE_IndirectDiffuse )
RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
`;var ou=`
#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
vec3 spacing = ( probesMax - probesMin ) / probesResolution;
vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
vec3 margin = spacing * 0.01;
return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
vec3 res = probesResolution;
vec3 gridRange = probesMax - probesMin;
vec3 probeSpacing = gridRange / res;
vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
float nz          = res.z;
float paddedSlices = nz + 2.0;
float atlasDepth  = 7.0 * paddedSlices;
float uvZBase     = uvw.z * nz + 1.0;
vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec3 c0 = s0.xyz;
vec3 c1 = vec3( s0.w, s1.xy );
vec3 c2 = vec3( s1.zw, s2.x );
vec3 c3 = s2.yzw;
vec3 c4 = s3.xyz;
vec3 c5 = vec3( s3.w, s4.xy );
vec3 c6 = vec3( s4.zw, s5.x );
vec3 c7 = s5.yzw;
vec3 c8 = s6.xyz;
float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
vec3 result = c0 * 0.886227;
result += c1 * 2.0 * 0.511664 * y;
result += c2 * 2.0 * 0.511664 * z;
result += c3 * 2.0 * 0.511664 * x;
result += c4 * 2.0 * 0.429043 * x * y;
result += c5 * 2.0 * 0.429043 * y * z;
result += c6 * ( 0.743125 * z * z - 0.247708 );
result += c7 * 2.0 * 0.429043 * x * z;
result += c8 * 0.429043 * ( x * x - y * y );
return max( result, vec3( 0.0 ) );
}
#endif
`;var su=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif
`;var au=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
uniform float logDepthBufFC;
varying float vFragDepth;
varying float vIsPerspective;
#endif
`;var lu=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
varying float vFragDepth;
varying float vIsPerspective;
#endif
`;var cu=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
vFragDepth = 1.0 + gl_Position.w;
vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif
`;var fu=`
#ifdef USE_MAP
vec4 sampledDiffuseColor = texture2D( map, vMapUv );
#ifdef DECODE_VIDEO_TEXTURE
sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
#endif
diffuseColor *= sampledDiffuseColor;
#endif
`;var hu=`
#ifdef USE_MAP
uniform sampler2D map;
#endif
`;var uu=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif
`;var du=`
#if defined( USE_POINTS_UV )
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
#endif
`;var pu=`
float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
metalnessFactor *= texelMetalness.b;
#endif
`;var mu=`
#ifdef USE_METALNESSMAP
uniform sampler2D metalnessMap;
#endif
`;var gu=`
#ifdef USE_INSTANCING_MORPH
float morphTargetInfluences[ MORPHTARGETS_COUNT ];
float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
}
#endif
`;var xu=`
#if defined( USE_MORPHCOLORS )
#if defined( USE_COLOR_ALPHA )
vColor *= morphTargetBaseInfluence;
#elif defined( USE_COLOR )
vColor.rgb *= morphTargetBaseInfluence;
#endif
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
#if defined( USE_COLOR_ALPHA )
if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
#elif defined( USE_COLOR )
if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
#endif
}
#endif
`;var _u=`
#ifdef USE_MORPHNORMALS
objectNormal *= morphTargetBaseInfluence;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
}
#endif
`;var Mu=`
#ifdef USE_MORPHTARGETS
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
#endif
`;var Su=`
#ifdef USE_MORPHTARGETS
transformed *= morphTargetBaseInfluence;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
}
#endif
`;var vu=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#ifdef DOUBLE_SIDED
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
#ifdef DOUBLE_SIDED
tbn2[0] *= faceDirection;
tbn2[1] *= faceDirection;
#endif
#endif
vec3 nonPerturbedNormal = normal;
`;var yu=`
#ifdef USE_NORMALMAP_OBJECTSPACE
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
#if defined( USE_PACKED_NORMALMAP )
mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
#endif
mapN.xy *= normalScale;
normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif
`;var Eu=`
#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
`;var Tu=`
#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
`;var Au=`
#ifndef FLAT_SHADED 
vNormal = normalize( transformedNormal );
#ifdef USE_TANGENT
vTangent = normalize( transformedTangent );
vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
#ifdef FLIP_SIDED
vBitangent = - vBitangent;
#endif
#endif
#endif
`;var bu=`
#ifdef USE_NORMALMAP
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
#endif
`;var wu=`
#ifdef USE_CLEARCOAT
vec3 clearcoatNormal = nonPerturbedNormal;
#endif
`;var Ru=`
#ifdef USE_CLEARCOAT_NORMALMAP
vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
clearcoatMapN.xy *= clearcoatNormalScale;
clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif
`;var Cu=`
#ifdef USE_CLEARCOATMAP
uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
uniform sampler2D clearcoatNormalMap;
uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
uniform sampler2D clearcoatRoughnessMap;
#endif
`;var Lu=`
#ifdef USE_IRIDESCENCEMAP
uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
uniform sampler2D iridescenceThicknessMap;
#endif
`;var Pu=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Du=`
vec3 packNormalToRGB( const in vec3 normal ) {
return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.; 
const float UnpackDownscale = 255. / 256.; 
const float ShiftRight8 = 1. / 256.;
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
#ifdef USE_REVERSED_DEPTH_BUFFER
return depth * ( far - near ) - far;
#else
return depth * ( near - far ) - near;
#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
#ifdef USE_REVERSED_DEPTH_BUFFER
return ( near * far ) / ( ( near - far ) * depth - near );
#else
return ( near * far ) / ( ( far - near ) * depth - far );
#endif
}
`;var Iu=`
#ifdef PREMULTIPLIED_ALPHA
gl_FragColor.rgb *= gl_FragColor.a;
#endif
`;var Uu=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`;var Nu=`
#ifdef DITHERING
gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif
`;var Fu=`
#ifdef DITHERING
vec3 dithering( vec3 color ) {
float grid_position = rand( gl_FragCoord.xy );
vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
return color + dither_shift_RGB;
}
#endif
`;var Ou=`
float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
roughnessFactor *= texelRoughness.g;
#endif
`;var Bu=`
#ifdef USE_ROUGHNESSMAP
uniform sampler2D roughnessMap;
#endif
`;var Gu=`
#if NUM_SPOT_LIGHT_COORDS > 0
varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
#define SUN_LIGHT_CASCADES 2
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
#else
uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
#endif
uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
struct SunLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
#else
uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
#endif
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
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
#else
uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
#endif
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
#if defined( SHADOWMAP_TYPE_PCF )
uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
#elif defined( SHADOWMAP_TYPE_BASIC )
uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
#endif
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
#if defined( SHADOWMAP_TYPE_PCF )
float interleavedGradientNoise( vec2 position ) {
return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
}
vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
const float goldenAngle = 2.399963229728653;
float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
float theta = float( sampleIndex ) * goldenAngle + phi;
return vec2( cos( theta ), sin( theta ) ) * r;
}
#endif
#if defined( SHADOWMAP_TYPE_PCF )
float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
float shadow = 1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
if ( frustumTest ) {
vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
vec2 radius = shadowRadius * texelSize;
float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
shadow = (
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
) * 0.2;
}
return mix( 1.0, shadow, shadowIntensity );
}
#elif defined( SHADOWMAP_TYPE_VSM )
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
float shadow = 1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
if ( frustumTest ) {
vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
float mean = distribution.x;
float variance = distribution.y * distribution.y;
#ifdef USE_REVERSED_DEPTH_BUFFER
float hard_shadow = step( mean, shadowCoord.z );
#else
float hard_shadow = step( shadowCoord.z, mean );
#endif
if ( hard_shadow == 1.0 ) {
shadow = 1.0;
} else {
variance = max( variance, 0.0000001 );
float d = shadowCoord.z - mean;
float p_max = variance / ( variance + d * d );
p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
shadow = max( hard_shadow, p_max );
}
}
return mix( 1.0, shadow, shadowIntensity );
}
#else 
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
float shadow = 1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
if ( frustumTest ) {
float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadow = step( depth, shadowCoord.z );
#else
shadow = step( shadowCoord.z, depth );
#endif
}
return mix( 1.0, shadow, shadowIntensity );
}
#endif
#if NUM_SUN_LIGHT_SHADOWS > 0
float getSunShadow(
#if defined( SHADOWMAP_TYPE_PCF )
sampler2DShadow shadowMap,
#else
sampler2D shadowMap,
#endif
SunLightShadow sunLightShadow,
int shadowIndex
) {
vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
float viewDepth = vSunShadowWorldPosition.w;
int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
float shadow = 1.0;
for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
float cascadeShadow = getShadow(
shadowMap,
sunLightShadow.shadowMapSize,
sunLightShadow.shadowIntensity,
sunLightShadow.shadowBias,
sunLightShadow.shadowRadius,
sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
);
shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
}
}
return shadow;
}
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
float shadow = 1.0;
vec3 lightToPosition = shadowCoord.xyz;
vec3 bd3D = normalize( lightToPosition );
vec3 absVec = abs( lightToPosition );
float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
float lightDistance = length( lightToPosition );
float depthRange = shadowCameraFar - shadowCameraNear;
#ifdef USE_REVERSED_DEPTH_BUFFER
float depthA = - shadowCameraNear / depthRange - shadowBias;
float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
#else
float depthA = shadowCameraFar / depthRange + shadowBias;
float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
#endif
float texelSize = shadowRadius / shadowMapSize.x;
vec3 absDir = abs( bd3D );
vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
tangent = normalize( cross( bd3D, tangent ) );
vec3 bitangent = cross( bd3D, tangent );
float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
shadow = 0.0;
for ( int i = 0; i < 5; i ++ ) {
vec2 offset = vogelDiskSample( i, 5, phi );
vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
vec3 absDirection = abs( direction );
float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
shadow += texture( shadowMap, vec4( direction, dp ) );
}
shadow *= 0.2;
}
return mix( 1.0, shadow, shadowIntensity );
}
#elif defined( SHADOWMAP_TYPE_BASIC )
float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
float shadow = 1.0;
vec3 lightToPosition = shadowCoord.xyz;
vec3 absVec = abs( lightToPosition );
float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
dp += shadowBias;
vec3 bd3D = normalize( lightToPosition );
float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
depth = 1.0 - depth;
#endif
shadow = step( dp, depth );
}
return mix( 1.0, shadow, shadowIntensity );
}
#endif
#endif
#endif
`;var zu=`
#if NUM_SPOT_LIGHT_COORDS > 0
uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
#endif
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
#endif
`;var Hu=`
#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
#ifdef HAS_NORMAL
vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
#else
vec3 shadowWorldNormal = vec3( 0.0 ); 
#endif
vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
#if NUM_SUN_LIGHT_SHADOWS > 0
vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
vSunShadowWorldNormal = shadowWorldNormal;
#endif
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
#endif
`;var ku=`
float getShadowMask() {
float shadow = 1.0;
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
sunLight = sunLightShadows[ i ];
shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
}
#pragma unroll_loop_end
#endif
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
#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}
`;var Vu=`
#ifdef USE_SKINNING
mat4 boneMatX = getBoneMatrix( skinIndex.x );
mat4 boneMatY = getBoneMatrix( skinIndex.y );
mat4 boneMatZ = getBoneMatrix( skinIndex.z );
mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif
`;var Wu=`
#ifdef USE_SKINNING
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
#endif
`;var Xu=`
#ifdef USE_SKINNING
vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
vec4 skinned = vec4( 0.0 );
skinned += boneMatX * skinVertex * skinWeight.x;
skinned += boneMatY * skinVertex * skinWeight.y;
skinned += boneMatZ * skinVertex * skinWeight.z;
skinned += boneMatW * skinVertex * skinWeight.w;
transformed = ( bindMatrixInverse * skinned ).xyz;
#endif
`;var qu=`
#ifdef USE_SKINNING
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
#endif
`;var Yu=`
float specularStrength;
#ifdef USE_SPECULARMAP
vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
specularStrength = texelSpecular.r;
#else
specularStrength = 1.0;
#endif
`;var Ku=`
#ifdef USE_SPECULARMAP
uniform sampler2D specularMap;
#endif
`;var Zu=`
#if defined( TONE_MAPPING )
gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif
`;var Ju=`
#ifndef saturate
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
vec3( 0.59719, 0.07600, 0.02840 ), 
vec3( 0.35458, 0.90834, 0.13383 ),
vec3( 0.04823, 0.01566, 0.83777 )
);
const mat3 ACESOutputMat = mat3(
vec3(  1.60475, -0.10208, -0.00327 ), 
vec3( -0.53108,  1.10813, -0.07276 ),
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
const float AgxMinEv = - 12.47393;  
const float AgxMaxEv = 4.026069;    
color *= toneMappingExposure;
color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
color = AgXInsetMatrix * color;
color = max( color, 1e-10 ); 
color = log2( color );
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
vec3 CustomToneMapping( vec3 color ) { return color; }
`;var $u=`
#ifdef USE_TRANSMISSION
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
vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
vec4 transmitted = getIBLVolumeRefraction(
n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
material.attenuationColor, material.attenuationDistance );
material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif
`;var Qu=`
#ifdef USE_TRANSMISSION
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
vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); 
return transmittance;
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
#endif
`;var ju=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
varying vec2 vDiffuseRoughnessMapUv;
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
#endif
`;var ed=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
uniform mat3 diffuseRoughnessMapTransform;
varying vec2 vDiffuseRoughnessMapUv;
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
#endif
`;var td=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif
`;var id=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
worldPosition = batchingMatrix * worldPosition;
#endif
#ifdef USE_INSTANCING
worldPosition = instanceMatrix * worldPosition;
#endif
worldPosition = modelMatrix * worldPosition;
#endif
`;var nd=`
#include <common>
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
}
`,rd=`
#if DEPTH_PACKING == 3200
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
#ifdef USE_REVERSED_DEPTH_BUFFER
float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
#else
float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
#endif
#if DEPTH_PACKING == 3200
gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
#elif DEPTH_PACKING == 3201
gl_FragColor = packDepthToRGBA( fragCoordZ );
#elif DEPTH_PACKING == 3202
gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
#elif DEPTH_PACKING == 3203
gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
#endif
}
`;var od=`
#define DISTANCE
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
}
`,sd=`
#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( 1.0 );
#include <clipping_planes_fragment>
#include <map_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
float dist = length( vWorldPosition - referencePosition );
dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
dist = saturate( dist ); 
gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}
`;var ad=`
#include <common>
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
}
`,ld=`
uniform vec3 diffuse;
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
}
`;var cd=`
#define STANDARD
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
}
`,fd=`
#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
uniform float diffuseRoughness;
#ifdef USE_DIFFUSE_ROUGHNESSMAP
uniform sampler2D diffuseRoughnessMap;
#endif
#endif
#ifdef USE_DISPERSION
uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
uniform float retroreflectivity;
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
outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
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
}
`;var hd=`
uniform float size;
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
}
`,ud=`
uniform vec3 diffuse;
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
}
`;var dd=`
#include <common>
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
}
`,pd=`
uniform vec3 color;
uniform float opacity;
#include <common>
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
#include <premultiplied_alpha_fragment>
}
`;var it={alphahash_fragment:rh,alphahash_pars_fragment:oh,alphamap_fragment:sh,alphamap_pars_fragment:ah,alphatest_fragment:lh,alphatest_pars_fragment:ch,aomap_fragment:fh,aomap_pars_fragment:hh,batching_pars_vertex:uh,batching_vertex:dh,begin_vertex:ph,beginnormal_vertex:mh,bsdfs:gh,iridescence_fragment:xh,bumpmap_pars_fragment:_h,clipping_planes_fragment:Mh,clipping_planes_pars_fragment:Sh,clipping_planes_pars_vertex:vh,clipping_planes_vertex:yh,color_fragment:Eh,color_pars_fragment:Th,color_pars_vertex:Ah,color_vertex:bh,common:wh,defaultnormal_vertex:Rh,displacementmap_pars_vertex:Ch,displacementmap_vertex:Lh,emissivemap_fragment:Ph,emissivemap_pars_fragment:Dh,colorspace_fragment:Ih,colorspace_pars_fragment:Uh,envmap_fragment:Nh,envmap_common_pars_fragment:Fh,envmap_pars_fragment:Oh,envmap_pars_vertex:Bh,envmap_physical_pars_fragment:Zh,envmap_vertex:Gh,fog_vertex:zh,fog_pars_vertex:Hh,fog_fragment:kh,fog_pars_fragment:Vh,gradientmap_pars_fragment:Wh,lightmap_pars_fragment:Xh,lights_lambert_fragment:qh,lights_lambert_pars_fragment:Yh,lights_pars_begin:Kh,lights_toon_fragment:Jh,lights_toon_pars_fragment:$h,lights_phong_fragment:Qh,lights_phong_pars_fragment:jh,lights_physical_fragment:eu,lights_physical_pars_fragment:tu,lights_fragment_begin:iu,lights_fragment_maps:nu,lights_fragment_end:ru,lightprobes_pars_fragment:ou,logdepthbuf_fragment:su,logdepthbuf_pars_fragment:au,logdepthbuf_pars_vertex:lu,logdepthbuf_vertex:cu,map_fragment:fu,map_pars_fragment:hu,map_particle_fragment:uu,map_particle_pars_fragment:du,metalnessmap_fragment:pu,metalnessmap_pars_fragment:mu,morphinstance_vertex:gu,morphcolor_vertex:xu,morphnormal_vertex:_u,morphtarget_pars_vertex:Mu,morphtarget_vertex:Su,normal_fragment_begin:vu,normal_fragment_maps:yu,normal_pars_fragment:Eu,normal_pars_vertex:Tu,normal_vertex:Au,normalmap_pars_fragment:bu,clearcoat_normal_fragment_begin:wu,clearcoat_normal_fragment_maps:Ru,clearcoat_pars_fragment:Cu,iridescence_pars_fragment:Lu,opaque_fragment:Pu,packing:Du,premultiplied_alpha_fragment:Iu,project_vertex:Uu,dithering_fragment:Nu,dithering_pars_fragment:Fu,roughnessmap_fragment:Ou,roughnessmap_pars_fragment:Bu,shadowmap_pars_fragment:Gu,shadowmap_pars_vertex:zu,shadowmap_vertex:Hu,shadowmask_pars_fragment:ku,skinbase_vertex:Vu,skinning_pars_vertex:Wu,skinning_vertex:Xu,skinnormal_vertex:qu,specularmap_fragment:Yu,specularmap_pars_fragment:Ku,tonemapping_fragment:Zu,tonemapping_pars_fragment:Ju,transmission_fragment:$u,transmission_pars_fragment:Qu,uv_pars_fragment:ju,uv_pars_vertex:ed,uv_vertex:td,worldpos_vertex:id,background_vert:"",background_frag:"",backgroundCube_vert:"",backgroundCube_frag:"",cube_vert:"",cube_frag:"",depth_vert:nd,depth_frag:rd,distance_vert:od,distance_frag:sd,equirect_vert:"",equirect_frag:"",linedashed_vert:"",linedashed_frag:"",meshbasic_vert:ad,meshbasic_frag:ld,meshlambert_vert:"",meshlambert_frag:"",meshmatcap_vert:"",meshmatcap_frag:"",meshnormal_vert:"",meshnormal_frag:"",meshphong_vert:"",meshphong_frag:"",meshphysical_vert:cd,meshphysical_frag:fd,meshtoon_vert:"",meshtoon_frag:"",points_vert:hd,points_frag:ud,shadow_vert:dd,shadow_frag:pd,sprite_vert:"",sprite_frag:""};var Bn=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new kr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),o=new Qt({name:"CubemapFromEquirect",uniforms:En(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bt,blending:cn});o.uniforms.tEquirect.value=t;let s=new _t(r,o),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=Nt),new jr(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}};var Fa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jr(1,10,null),this._boxMesh=new _t(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ai||e.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=md(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),o.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ec(n,e,t){return new Bn(n,{minFilter:$i,generateMipmaps:e,type:Kt,colorSpace:Zn,depthBuffer:t})}function Oa(n,e,t){return new Qt({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:bt,blending:cn,depthTest:!1,depthWrite:!1})}function md(n){return Oa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gd(n){return Oa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gm=256,xd=256,xm=512,Ba=class{constructor(e){this._cubeMapGenerator=new Fa(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(_l(6/o),16),gm),a=Math.min(2*s,xd),l=2/a,c=2/s,f=Math.max(Math.sqrt(Math.max(o*o-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=ec(s,!1,!1),i.texture.minFilter=Nt);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_m());let u=this._blurMaterial.uniforms;return u.envMap.value=g.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(g.width/a),u.sourceSize.value=a,u.radius.value=s>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ai||e.mapping===Ji?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max(_l(r),xd),xm);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ec(o,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _m(){return Oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ye={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}};var Xi={basic:{uniforms:li([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:li([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:li([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:li([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:li([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:li([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:li([ye.points,ye.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:li([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:li([ye.common,ye.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:li([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:li([ye.sprite,ye.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:li([ye.common,ye.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:li([ye.lights,ye.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Xi.physical={uniforms:li([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ga={r:0,b:0,g:0},Mm=new rt,_d=new qe;_d.set(-1,0,0,0,1,0,0,0,1);function Md(n,e,t,i,r,o){let s=new We(0),a=r===!0?0:1,l,c,f=null,g=0,u=null,p=new WeakMap,_=null;function E(C){let S=C.isScene===!0?C.background:null;if(S&&S.isTexture){let h=S.mapping;(h===Ai||h===Ji||h===fr||h===hr)&&C.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(C):S=e.get(S)}return S}function m(C){let S=C.background,h=p.get(C);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},p.set(C,h));let y=C.backgroundBlurriness;if(h.texture!==S||h.version!==S.pmremVersion||h.blurriness!==y){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new Ba(n)),h.renderTarget=_.fromTexture(S,y,h.renderTarget),h.texture!==S&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),S.addEventListener("dispose",h.onTextureDispose),h.texture=S),h.version=S.pmremVersion,h.blurriness=y}return h.renderTarget.texture}function d(C){let S=!1,h=E(C);h===null?w(s,a):h&&h.isColor&&(w(h,1),S=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(C,S){let h=E(S);h&&h.isCubeTexture?(c===void 0&&(c=new _t(new Ii(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:En(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(S.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=nt.getTransfer(h.colorSpace)!==dt,(f!==h||g!==h.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=h,g=h.version,u=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new _t(new di(2,2),new Qt({name:"BackgroundMaterial",uniforms:En(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=nt.getTransfer(h.colorSpace)!==dt,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(f!==h||g!==h.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=h,g=h.version,u=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function w(C,S){C.getRGB(Ga,Ra(n)),t.buffers.color.setClear(Ga.r,Ga.g,Ga.b,S,o)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return s},setClearColor:function(C,S=1){s.set(C),a=S,w(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,w(s,a)},render:d,addToRenderList:T,dispose:A}}function Sd(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),o=r,s=!1;function a(F,G,N,O,V){let $=!1,k=g(F,O,N,G);o!==k&&(o=k,c(o.object)),$=p(F,O,N,V),$&&_(F,O,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),($||s)&&(s=!1,A(F,G,N,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function f(F){return n.deleteVertexArray(F)}function g(F,G,N,O){let V=O.wireframe===!0,$=i[G.id];$===void 0&&($={},i[G.id]=$);let k=F.isInstancedMesh===!0?F.id:0,te=$[k];te===void 0&&(te={},$[k]=te);let X=te[N.id];X===void 0&&(X={},te[N.id]=X);let j=X[V];return j===void 0&&(j=u(l()),X[V]=j),j}function u(F){let G=[],N=[],O=[];for(let V=0;V<t;V++)G[V]=0,N[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:N,attributeDivisors:O,object:F,attributes:{},index:null}}function p(F,G,N,O){let V=o.attributes,$=G.attributes,k=0,te=N.getAttributes();for(let X in te)if(te[X].location>=0){let we=V[X],Re=$[X];if(Re===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(Re=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(Re=F.instanceColor)),we===void 0||we.attribute!==Re||Re&&we.data!==Re.data)return!0;k++}return o.attributesNum!==k||o.index!==O}function _(F,G,N,O){let V={},$=G.attributes,k=0,te=N.getAttributes();for(let X in te)if(te[X].location>=0){let we=$[X];we===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(we=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(we=F.instanceColor));let Re={};Re.attribute=we,we&&we.data&&(Re.data=we.data),V[X]=Re,k++}o.attributes=V,o.attributesNum=k,o.index=O}function E(){let F=o.newAttributes;for(let G=0,N=F.length;G<N;G++)F[G]=0}function m(F){d(F,0)}function d(F,G){let N=o.newAttributes,O=o.enabledAttributes,V=o.attributeDivisors;N[F]=1,O[F]===0&&(n.enableVertexAttribArray(F),O[F]=1),V[F]!==G&&(n.vertexAttribDivisor(F,G),V[F]=G)}function T(){let F=o.newAttributes,G=o.enabledAttributes;for(let N=0,O=G.length;N<O;N++)G[N]!==F[N]&&(n.disableVertexAttribArray(N),G[N]=0)}function w(F,G,N,O,V,$,k){k===!0?n.vertexAttribIPointer(F,G,N,V,$):n.vertexAttribPointer(F,G,N,O,V,$)}function A(F,G,N,O){E();let V=O.attributes,$=N.getAttributes(),k=G.defaultAttributeValues;for(let te in $){let X=$[te];if(X.location>=0){let j=V[te];if(j===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),j!==void 0){let we=j.normalized,Re=j.itemSize,ot=e.get(j);if(ot===void 0)continue;let H=ot.buffer,Ge=ot.type,Ue=ot.bytesPerElement,Ye=Ge===n.INT||Ge===n.UNSIGNED_INT||j.gpuType===ur;if(j.isInterleavedBufferAttribute){let Ce=j.data,et=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Mt=j.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let K=0;K<X.locationSize;K++)d(X.location+K,Ce.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let K=0;K<X.locationSize;K++)m(X.location+K);n.bindBuffer(n.ARRAY_BUFFER,H);for(let K=0;K<X.locationSize;K++)w(X.location+K,Re/X.locationSize,Ge,we,et*Ue,(Mt+Re/X.locationSize*K)*Ue,Ye)}else{if(j.isInstancedBufferAttribute){for(let Ce=0;Ce<X.locationSize;Ce++)d(X.location+Ce,j.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)m(X.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,H);for(let Ce=0;Ce<X.locationSize;Ce++)w(X.location+Ce,Re/X.locationSize,Ge,we,Re*Ue,Re/X.locationSize*Ce*Ue,Ye)}}else if(k!==void 0){let we=k[te];if(we!==void 0)switch(we.length){case 2:n.vertexAttrib2fv(X.location,we);break;case 3:n.vertexAttrib3fv(X.location,we);break;case 4:n.vertexAttrib4fv(X.location,we);break;default:n.vertexAttrib1fv(X.location,we)}}}}T()}function C(){I();for(let F in i){let G=i[F];for(let N in G){let O=G[N];for(let V in O){let $=O[V];for(let k in $)f($[k].object),delete $[k];delete O[V]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;let G=i[F.id];for(let N in G){let O=G[N];for(let V in O){let $=O[V];for(let k in $)f($[k].object),delete $[k];delete O[V]}}delete i[F.id]}function h(F){for(let G in i){let N=i[G];for(let O in N){let V=N[O];if(V[F.id]===void 0)continue;let $=V[F.id];for(let k in $)f($[k].object),delete $[k];delete V[F.id]}}}function y(F){for(let G in i){let N=i[G],O=F.isInstancedMesh===!0?F.id:0,V=N[O];if(V!==void 0){for(let $ in V){let k=V[$];for(let te in k)f(k[te].object),delete k[te];delete V[$]}delete N[O],Object.keys(N).length===0&&delete i[G]}}}function I(){L(),s=!0,o!==r&&(o=r,c(o.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:h,initAttributes:E,enableAttribute:m,disableUnusedAttributes:T}}function vd(n,e,t){let i;function r(l){i=l}function o(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,i,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function yd(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(h){return!(h!==bi&&i.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(h){let y=h===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Yt&&h!==Ot&&!y&&i.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(ze("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:A,maxSamples:C,samples:S}}function Ed(n){let e=this,t=null,i=0,r=!1,o=!1,s=new Di,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let p=g.length!==0||u||i!==0||r;return r=u,i=g.length,p},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,u){t=f(g,u,0)},this.setState=function(g,u,p){let _=g.clippingPlanes,E=g.clipIntersection,m=g.clipShadows,d=n.get(g);if(!r||_===null||_.length===0||o&&!m)o?f(null):c();else{let T=o?0:i,w=T*4,A=d.clippingState||null;l.value=A,A=f(_,u,w,p);for(let C=0;C!==w;++C)A[C]=t[C];d.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(g,u,p,_){let E=g!==null?g.length:0,m=null;if(E!==0){if(m=l.value,_!==!0||m===null){let d=p+E*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,A=p;w!==E;++w,A+=4)s.copy(g[w]).applyMatrix4(T,a),s.normal.toArray(m,A),m[A+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,m}}var is=class{};function Td(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?s(u):o(u)}function o(u){if(u&&u.isTexture){let p=u.mapping;if(p===fr||p===hr)if(e.has(u)){let _=e.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let E=new Bn(_.height);return E.fromEquirectangularTexture(n,u),e.set(u,E),u.addEventListener("dispose",c),a(E.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===fr||p===hr,E=p===Ai||p===Ji;if(_||E){let m=t.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new is(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let T=u.image;return _&&T&&T.height>0||E&&T&&l(T)?(i===null&&(i=new is(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function a(u,p){return p===fr?u.mapping=Ai:p===hr&&(u.mapping=Ji),u}function l(u){let p=0,_=6;for(let E=0;E<_;E++)u[E]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function g(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function Ad(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&_i("WebGLRenderer: "+i+" extension not supported."),r}}}function bd(n,e,t,i){let r={},o=new WeakMap,s=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete r[_.id],s.unregister(_);let E=o.get(_);E&&(e.remove(E),o.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,E){return r[E.id]!==void 0||(E.addEventListener("dispose",a),r[E.id]=new WeakRef(E),s.register(E,E.id,E),t.memory.geometries++),E}function f(_){let E=_.attributes;for(let m in E)e.update(E[m],n.ARRAY_BUFFER)}function g(_){let E=_.index,m=_.attributes.position,d=0;if(m===void 0)return;let T=E!==null?E.count:m.count-1,w=m.count>=65535?Or:Fr,A=new w(Math.ceil(T/3)*6,1),C=A.array;if(E!==null){let h=E.array;d=E.version;for(let y=0,I=0;y<T;y+=3){let L=h[y+0],F=h[y+1],G=h[y+2];C[I++]=L,C[I++]=F,C[I++]=F,C[I++]=G,C[I++]=G,C[I++]=L}}else{d=m.version;for(let h=0,y=0;h<T;h+=3){let I=h+0,L=h+1,F=h+2;C[y++]=I,C[y++]=L,C[y++]=L,C[y++]=F,C[y++]=F,C[y++]=I}}A.version=d;let S=o.get(_);S&&e.remove(S),o.set(_,A)}function u(_){let E=o.get(_);if(E){let m=_.index;m!==null&&E.version<m.version&&g(_)}else g(_);return o.get(_)}function p(){for(let _ in r){let E=r[_].deref();E!==void 0&&l(E)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function wd(n,e,t){let i;function r(g){i=g}let o,s;function a(g){o=g.type,s=g.bytesPerElement}function l(g,u){n.drawElements(i,u,o,g*s),t.update(u,i,1)}function c(g,u,p){p!==0&&(n.drawElementsInstanced(i,u,o,g*s,p),t.update(u,i,p))}function f(g,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,g,0,p);let E=0;for(let m=0;m<p;m++)E+=u[m];t.update(E,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Rd(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:ct("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Cd(n,e,t){let i=new WeakMap,r=new pt;function o(s,a,l){let c=s.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==g){let I=function(){h.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],w=0;p===!0&&(w=1),_===!0&&(w=2),E===!0&&(w=3);let A=a.attributes.position.count*w,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let S=new Float32Array(A*C*4*g),h=new br(S,A,C,g);h.type=Ot,h.needsUpdate=!0;let y=w*4;for(let L=0;L<g;L++){let F=m[L],G=d[L],N=T[L],O=A*C*4*L;for(let V=0;V<F.count;V++){let $=V*y;p===!0&&(r.fromBufferAttribute(F,V),S[O+$+0]=r.x,S[O+$+1]=r.y,S[O+$+2]=r.z,S[O+$+3]=0),_===!0&&(r.fromBufferAttribute(G,V),S[O+$+4]=r.x,S[O+$+5]=r.y,S[O+$+6]=r.z,S[O+$+7]=0),E===!0&&(r.fromBufferAttribute(N,V),S[O+$+8]=r.x,S[O+$+9]=r.y,S[O+$+10]=r.z,S[O+$+11]=N.itemSize===4?r.w:1)}}u={count:g,texture:h,size:new le(A,C)},i.set(a,u),a.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let E=0;E<c.length;E++)p+=c[E];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function Ld(n,e,t,i,r){let o=new WeakMap;function s(c){let f=r.render.frame,g=c.geometry,u=e.get(c,g);if(o.get(u)!==f&&(e.update(u),o.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;o.get(p)!==f&&(p.update(),o.set(p,f))}return u}function a(){o=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:a}}var Sm={[ys]:"LINEAR_TONE_MAPPING",[Es]:"REINHARD_TONE_MAPPING",[Ts]:"CINEON_TONE_MAPPING",[cr]:"ACES_FILMIC_TONE_MAPPING",[bs]:"AGX_TONE_MAPPING",[ws]:"NEUTRAL_TONE_MAPPING",[As]:"CUSTOM_TONE_MAPPING"};function Pd(n,e,t,i,r,o){let s=new Si(e,t,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new yt;f.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ft([0,2,0,0,2,0],2));let g=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new _t(f,g),p=new Jr(-1,1,1,-1,0,1),_=null,E=null,m=!1,d,T=null,w=[],A=!1,C=performance.now();this.setSize=function(S,h){s.setSize(S,h),a!==null&&a.setSize(S,h),l!==null&&l.setSize(S,h);for(let y=0;y<w.length;y++){let I=w[y];I.setSize&&I.setSize(S,h)}},this.setEffects=function(S){w=S,A=w.length>0&&w[0].isRenderPass===!0;let h=s.width,y=s.height;w.length>0&&a===null&&(a=new Si(h,y,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new Si(h,y,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&w.some(L=>L.needsDepthTexture===!0);I!==(s.depthTexture!==null)&&(I===!0&&c===null&&(c=new on(h,y),o===!0&&(c.format=Bi,c.type=gn)),s.dispose(),s.depthTexture=I?c:null,s.resolveDepthBuffer=I,s.storeMultisampledDepthBuffer=I);for(let L=0;L<w.length;L++){let F=w[L];F.setSize&&F.setSize(h,y),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,h){if(m||S.toneMapping===Ti&&w.length===0)return!1;if(T=h,h!==null){let y=h.width,I=h.height;(s.width!==y||s.height!==I)&&this.setSize(y,I)}return A===!1&&S.setRenderTarget(s),d=S.toneMapping,S.toneMapping=Ti,!0},this.hasRenderPass=function(){return A},this.end=function(S){S.toneMapping=d,m=!0;let h=performance.now(),y=(h-C)/1e3;C=h;let I=s,L=a;for(let F=0;F<w.length;F++){let G=w[F];G.enabled!==!1&&(G.render(S,L,I,y),G.needsSwap!==!1&&(I=L,L=L===a?l:a))}if(_!==S.outputColorSpace||E!==S.toneMapping){_=S.outputColorSpace,E=S.toneMapping,g.defines={},nt.getTransfer(_)===dt&&(g.defines.SRGB_TRANSFER="");let F=Sm[E];F&&(g.defines[F]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(T),S.render(u,p),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),g.dispose()}}var Bd=new wt,Gd=new on(1,1),zd=new Vr(1),Hd=new br,kd=new Ws,Vd=new kr,Dd=[],Id=[],Ud=new Float32Array(16),Nd=new Float32Array(9),Fd=new Float32Array(4);function eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=Dd[r];if(o===void 0&&(o=new Float32Array(r),Dd[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function za(n,e){let t=Id[e];t===void 0&&(t=new Int32Array(e),Id[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function vm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ym(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function Em(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function Tm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function Am(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Fd.set(i),n.uniformMatrix2fv(this.addr,!1,Fd),Xt(t,i)}}function bm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Nd.set(i),n.uniformMatrix3fv(this.addr,!1,Nd),Xt(t,i)}}function wm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Ud.set(i),n.uniformMatrix4fv(this.addr,!1,Ud),Xt(t,i)}}function Rm(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function Lm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function Pm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function Dm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Im(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function Um(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function Nm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function Ha(n){return n.version===0&&(n.compareFunction=Bs,n.needsUpdate=!0),n}function Fm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=Ha(Gd):o=Bd,t.setTexture2D(e||o,r)}function Om(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||kd,r)}function Bm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ha(zd):o=Vd,t.setTextureCube(e||o,r)}function Gm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Hd,r)}function zm(n){switch(n){case 5126:return vm;case 35664:return ym;case 35665:return Em;case 35666:return Tm;case 35674:return Am;case 35675:return bm;case 35676:return wm;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Lm;case 35669:case 35673:return Pm;case 5125:return Dm;case 36294:return Im;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Hm(n,e){n.uniform1fv(this.addr,e)}function km(n,e){let t=eo(e,this.size,2);n.uniform2fv(this.addr,t)}function Vm(n,e){let t=eo(e,this.size,3);n.uniform3fv(this.addr,t)}function Wm(n,e){let t=eo(e,this.size,4);n.uniform4fv(this.addr,t)}function Xm(n,e){let t=eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qm(n,e){let t=eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ym(n,e){let t=eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Km(n,e){n.uniform1iv(this.addr,e)}function Zm(n,e){n.uniform2iv(this.addr,e)}function Jm(n,e){n.uniform3iv(this.addr,e)}function $m(n,e){n.uniform4iv(this.addr,e)}function Qm(n,e){n.uniform1uiv(this.addr,e)}function jm(n,e){n.uniform2uiv(this.addr,e)}function e0(n,e){n.uniform3uiv(this.addr,e)}function t0(n,e){n.uniform4uiv(this.addr,e)}function i0(n,e,t){let i=this.cache,r=e.length,o=za(t,r);Wt(i,o)||(n.uniform1iv(this.addr,o),Xt(i,o));let s;this.type===n.SAMPLER_2D_SHADOW?s=Ha(Gd):s=Bd;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||s,o[a])}function n0(n,e,t){let i=this.cache,r=e.length,o=za(t,r);Wt(i,o)||(n.uniform1iv(this.addr,o),Xt(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||kd,o[s])}function r0(n,e,t){let i=this.cache,r=e.length,o=za(t,r);Wt(i,o)||(n.uniform1iv(this.addr,o),Xt(i,o));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ha(zd):s=Vd;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||s,o[a])}function o0(n,e,t){let i=this.cache,r=e.length,o=za(t,r);Wt(i,o)||(n.uniform1iv(this.addr,o),Xt(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Hd,o[s])}function s0(n){switch(n){case 5126:return Hm;case 35664:return km;case 35665:return Vm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Km;case 35667:case 35671:return Zm;case 35668:case 35672:return Jm;case 35669:case 35673:return $m;case 5125:return Qm;case 36294:return jm;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return o0}}var ic=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zm(t.type)}},nc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s0(t.type)}},rc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],i)}}},tc=/(\w+)(\])?(\[|\.)?/g;function Od(n,e){n.seq.push(e),n.map[e.id]=e}function a0(n,e,t){let i=n.name,r=i.length;for(tc.lastIndex=0;;){let o=tc.exec(i),s=tc.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){Od(t,c===void 0?new ic(a,n,e):new nc(a,n,e));break}else{let g=t.map[a];g===void 0&&(g=new rc(a),Od(t,g)),t=g}}}var Gn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),l=e.getUniformLocation(t,a.name);a0(a,l,this)}let r=[],o=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function oc(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var l0=37297,c0=0;function f0(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var Wd=new qe;function h0(n){nt._getMatrix(Wd,nt.workingColorSpace,n);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Jn:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+f0(n.getShaderSource(e),a)}else return o}function u0(n,e){let t=h0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d0={[ys]:"Linear",[Es]:"Reinhard",[Ts]:"Cineon",[cr]:"ACESFilmic",[bs]:"AgX",[ws]:"Neutral",[As]:"Custom"};function p0(n,e){let t=d0[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ka=new P;function m0(){nt.getLuminanceCoefficients(ka);let n=ka.x.toFixed(4),e=ka.y.toFixed(4),t=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function x0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),s=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function ns(n){return n!==""}function qd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(n){return n.replace(M0,S0)}function S0(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sc(t)}var v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(n){return n.replace(v0,y0)}function y0(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Zd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var E0={[bn]:"SHADOWMAP_TYPE_PCF",[Xn]:"SHADOWMAP_TYPE_VSM"};function T0(n){return E0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A0={[Ji]:"ENVMAP_MODE_REFRACTION"};function b0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":A0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w0={[vs]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[tf]:"ENVMAP_BLENDING_ADD"};function R0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":w0[n.combine]||"ENVMAP_BLENDING_NONE"}function Jd(n,e,t,i){let r=n.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=T0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=b0(t),g=R0(t),u=g0(t),p=x0(o),_=r.createProgram(),E,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ns).join(`
`),E.length>0&&(E+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ns).join(`
`),m.length>0&&(m+=`
`)):(E=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),m=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?it.tonemapping_pars_fragment:"",t.toneMapping!==Ti?p0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,u0("linearToOutputTexel",t.outputColorSpace),m0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ns).join(`
`)),s=sc(s),s=qd(s,t),s=Yd(s,t),a=sc(a),a=qd(a,t),a=Yd(a,t),s=Kd(s),a=Kd(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,E=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,m=["#define varying in",t.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=d+E+s,w=d+m+a,A=oc(r,r.VERTEX_SHADER,T),C=oc(r,r.FRAGMENT_SHADER,w);r.attachShader(_,A),r.attachShader(_,C),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function S(L){if(n.debug.checkShaderErrors){let F=r.getProgramInfoLog(_)||"",G=r.getShaderInfoLog(A)||"",N=r.getShaderInfoLog(C)||"",O=F.trim(),V=G.trim(),$=N.trim(),k=!0,te=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,A,C);else{let X=Xd(r,A,"vertex"),j=Xd(r,C,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+X+`
`+j)}else O!==""?ze("WebGLProgram: Program Info Log:",O):(V===""||$==="")&&(te=!1);te&&(L.diagnostics={runnable:k,programLog:O,vertexShader:{log:V,prefix:E},fragmentShader:{log:$,prefix:m}})}r.deleteShader(A),r.deleteShader(C),h=new Gn(r,_),y=_0(r,_)}let h;this.getUniforms=function(){return h===void 0&&S(this),h};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(_,l0)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=C,this}var C0=0,Va=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ac(e),t.set(e,i)),i}},ac=class{constructor(e){this.id=C0++,this.code=e,this.usedTimes=0}};function L0(n){return n===Ri||n===Yn||n===Kn}function $d(n,e,t,i,r,o){let s=new Rr,a=new Va,l=new Set,c=[],f=new Map,g=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(h){return l.add(h),h===0?"uv":`uv${h}`}function _(h,y,I,L,F,G){let N=L.fog,O=F.geometry,V=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?L.environment:null,$=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,k=e.get(h.envMap||V,$),te=u[h.type],X=i.precision;h.precision!==null&&(X=i.getMaxPrecision(h.precision),X!==h.precision&&ze("WebGLProgram.getParameters:",h.precision,"not supported, using",X,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,we=j!==void 0?j.length:0,Re=0;O.morphAttributes.position!==void 0&&(Re=1),O.morphAttributes.normal!==void 0&&(Re=2),O.morphAttributes.color!==void 0&&(Re=3);let ot,H,Ge,Ue;if(te){let Te=Xi[te];ot=Te.vertexShader,H=Te.fragmentShader}else{ot=h.vertexShader,H=h.fragmentShader;let Te=a.getVertexShaderStage(h),at=a.getFragmentShaderStage(h);a.update(h,Te,at),Ge=Te.id,Ue=at.id}let Ye=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),et=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,K=!!h.map,ee=!!h.matcap,ie=!!k,oe=ie&&k.isPMREMTexture===!0,fe=!!h.aoMap,Ae=!!h.lightMap,He=!!h.bumpMap&&h.wireframe===!1,Q=!!h.normalMap,de=!!h.displacementMap,ce=!!h.emissiveMap,Pe=!!h.metalnessMap,Ie=!!h.roughnessMap,ge=h.anisotropy>0,b=h.clearcoat>0,Me=h.diffuseRoughness>0,ve=h.dispersion>0,Ne=h.retroreflectivity>0,re=h.iridescence>0,Qe=h.sheen>0,De=h.transmission>0,Fe=ge&&!!h.anisotropyMap,v=b&&!!h.clearcoatMap,x=b&&!!h.clearcoatNormalMap,U=b&&!!h.clearcoatRoughnessMap,ne=Me&&!!h.diffuseRoughnessMap,J=re&&!!h.iridescenceMap,he=re&&!!h.iridescenceThicknessMap,pe=Qe&&!!h.sheenColorMap,Z=Qe&&!!h.sheenRoughnessMap,q=!!h.specularMap,me=!!h.specularColorMap,Le=!!h.specularIntensityMap,R=De&&!!h.transmissionMap,Y=De&&!!h.thicknessMap,se=!!h.gradientMap,ue=!!h.alphaMap,Se=h.alphaTest>0,Ee=!!h.alphaHash,$e=!!h.extensions,ae=Ti;h.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(ae=n.toneMapping);let st=oe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ve={shaderID:te,shaderType:h.type,shaderName:h.name,vertexShader:ot,fragmentShader:H,defines:h.defines,customVertexShaderID:Ge,customFragmentShaderID:Ue,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:X,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:et,instancingColor:et&&F.instanceColor!==null,instancingMorph:et&&F.morphTexture!==null,outputColorSpace:Ye===null?n.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:K,matcap:ee,envMap:ie,envMapMode:ie&&k.mapping,envMapPMREM:oe,envMapMaxLod:oe?st.length-1:null,envMapSize:oe?st[0].width:null,aoMap:fe,lightMap:Ae,bumpMap:He,normalMap:Q,displacementMap:de,emissiveMap:ce,normalMapObjectSpace:Q&&h.normalMapType===of,normalMapTangentSpace:Q&&h.normalMapType===ko,packedNormalMap:Q&&h.normalMapType===ko&&L0(h.normalMap.format),metalnessMap:Pe,roughnessMap:Ie,anisotropy:ge,anisotropyMap:Fe,clearcoat:b,clearcoatMap:v,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:Me,diffuseRoughnessMap:ne,dispersion:ve,retroreflection:Ne,iridescence:re,iridescenceMap:J,iridescenceThicknessMap:he,sheen:Qe,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:q,specularColorMap:me,specularIntensityMap:Le,transmission:De,transmissionMap:R,thicknessMap:Y,gradientMap:se,opaque:h.transparent===!1&&h.blending===wn&&h.alphaToCoverage===!1,alphaMap:ue,alphaTest:Se,alphaHash:Ee,combine:h.combine,mapUv:K&&p(h.map.channel),aoMapUv:fe&&p(h.aoMap.channel),lightMapUv:Ae&&p(h.lightMap.channel),bumpMapUv:He&&p(h.bumpMap.channel),normalMapUv:Q&&p(h.normalMap.channel),displacementMapUv:de&&p(h.displacementMap.channel),emissiveMapUv:ce&&p(h.emissiveMap.channel),metalnessMapUv:Pe&&p(h.metalnessMap.channel),roughnessMapUv:Ie&&p(h.roughnessMap.channel),anisotropyMapUv:Fe&&p(h.anisotropyMap.channel),clearcoatMapUv:v&&p(h.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&p(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(h.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(h.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(h.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(h.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(h.sheenRoughnessMap.channel),specularMapUv:q&&p(h.specularMap.channel),specularColorMapUv:me&&p(h.specularColorMap.channel),specularIntensityMapUv:Le&&p(h.specularIntensityMap.channel),transmissionMapUv:R&&p(h.transmissionMap.channel),thicknessMapUv:Y&&p(h.thicknessMap.channel),alphaMapUv:ue&&p(h.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Q||ge),vertexNormals:!!O.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(K||ue),fog:!!N,useFog:h.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||O.attributes.normal===void 0&&Q===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ce,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Re,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Te=>Te.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:h.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:K&&h.map.isVideoTexture===!0&&nt.getTransfer(h.map.colorSpace)===dt,decodeVideoTextureEmissive:ce&&h.emissiveMap.isVideoTexture===!0&&nt.getTransfer(h.emissiveMap.colorSpace)===dt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Vt,flipSided:h.side===bt,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:$e&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&h.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function E(h){let y=[];if(h.shaderID?y.push(h.shaderID):(y.push(h.customVertexShaderID),y.push(h.customFragmentShaderID)),h.defines!==void 0)for(let I in h.defines)y.push(I),y.push(h.defines[I]);return h.isRawShaderMaterial===!1&&(m(y,h),d(y,h)),y.push(h.customProgramCacheKey),y.join()}function m(h,y){h.push(y.precision),h.push(y.outputColorSpace),h.push(y.envMapMode),h.push(y.envMapPMREM),h.push(y.envMapMaxLod),h.push(y.envMapSize),h.push(y.mapUv),h.push(y.alphaMapUv),h.push(y.lightMapUv),h.push(y.aoMapUv),h.push(y.bumpMapUv),h.push(y.normalMapUv),h.push(y.displacementMapUv),h.push(y.emissiveMapUv),h.push(y.metalnessMapUv),h.push(y.roughnessMapUv),h.push(y.anisotropyMapUv),h.push(y.clearcoatMapUv),h.push(y.clearcoatNormalMapUv),h.push(y.clearcoatRoughnessMapUv),h.push(y.diffuseRoughnessMapUv),h.push(y.iridescenceMapUv),h.push(y.iridescenceThicknessMapUv),h.push(y.sheenColorMapUv),h.push(y.sheenRoughnessMapUv),h.push(y.specularMapUv),h.push(y.specularColorMapUv),h.push(y.specularIntensityMapUv),h.push(y.transmissionMapUv),h.push(y.thicknessMapUv),h.push(y.combine),h.push(y.fogExp2),h.push(y.sizeAttenuation),h.push(y.morphTargetsCount),h.push(y.numSunLights),h.push(y.numDirLights),h.push(y.numPointLights),h.push(y.numSpotLights),h.push(y.numSpotLightMaps),h.push(y.numHemiLights),h.push(y.numRectAreaLights),h.push(y.numSunLightShadows),h.push(y.numDirLightShadows),h.push(y.numPointLightShadows),h.push(y.numSpotLightShadows),h.push(y.numSpotLightShadowsWithMaps),h.push(y.numLightProbeGrids),h.push(y.shadowMapType),h.push(y.toneMapping),h.push(y.numClippingPlanes),h.push(y.numClipIntersection),h.push(y.depthPacking)}function d(h,y){s.disableAll(),y.instancing&&s.enable(0),y.instancingColor&&s.enable(1),y.instancingMorph&&s.enable(2),y.matcap&&s.enable(3),y.envMap&&s.enable(4),y.normalMapObjectSpace&&s.enable(5),y.normalMapTangentSpace&&s.enable(6),y.clearcoat&&s.enable(7),y.iridescence&&s.enable(8),y.alphaTest&&s.enable(9),y.vertexColors&&s.enable(10),y.vertexAlphas&&s.enable(11),y.vertexUv1s&&s.enable(12),y.vertexUv2s&&s.enable(13),y.vertexUv3s&&s.enable(14),y.vertexTangents&&s.enable(15),y.anisotropy&&s.enable(16),y.alphaHash&&s.enable(17),y.batching&&s.enable(18),y.dispersion&&s.enable(19),y.retroreflection&&s.enable(24),y.diffuseRoughness&&s.enable(25),y.batchingColor&&s.enable(20),y.gradientMap&&s.enable(21),y.packedNormalMap&&s.enable(22),y.vertexNormals&&s.enable(23),h.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reversedDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),y.numLightProbeGrids>0&&s.enable(22),y.hasPositionAttribute&&s.enable(23),h.push(s.mask)}function T(h){let y=u[h.type],I;if(y){let L=Xi[y];I=Zf.clone(L.uniforms)}else I=h.uniforms;return I}function w(h,y){let I=f.get(y);return I!==void 0?++I.usedTimes:(I=new Jd(n,y,h,r),c.push(I),f.set(y,I)),I}function A(h){if(--h.usedTimes===0){let y=c.indexOf(h);c[y]=c[c.length-1],c.pop(),f.delete(h.cacheKey),h.destroy()}}function C(h){a.remove(h)}function S(){a.dispose()}return{getParameters:_,getProgramCacheKey:E,getUniforms:T,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:S}}function Qd(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,l){n.get(s)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function P0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function jd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ep(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,_,E,m,d){let T=n[e];return T===void 0?(T={id:u.id,object:u,geometry:p,material:_,materialVariant:s(u),groupOrder:E,renderOrder:u.renderOrder,z:m,group:d},n[e]=T):(T.id=u.id,T.object=u,T.geometry=p,T.material=_,T.materialVariant=s(u),T.groupOrder=E,T.renderOrder=u.renderOrder,T.z=m,T.group=d),e++,T}function l(u,p,_,E,m,d,T){T.reversedDepth===!0&&(m=-m);let w=a(u,p,_,E,m,d);_.transmission>0?i.push(w):_.transparent===!0?r.push(w):t.push(w)}function c(u,p,_,E,m,d){let T=a(u,p,_,E,m,d);_.transmission>0?i.unshift(T):_.transparent===!0?r.unshift(T):t.unshift(T)}function f(u,p){t.length>1&&t.sort(u||P0),i.length>1&&i.sort(p||jd),r.length>1&&r.sort(p||jd)}function g(){for(let u=e,p=n.length;u<p;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:l,unshift:c,finish:g,sort:f}}function tp(){let n=new WeakMap;function e(i,r){let o=n.get(i),s;return o===void 0?(s=new ep,n.set(i,[s])):r>=o.length?(s=new ep,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function D0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new We};break;case"SpotLight":t={position:new P,direction:new P,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function I0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var U0=0;function N0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ip(n){let e=new D0,t=I0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new P,o=new rt,s=new rt;function a(c){let f=0,g=0,u=0,p=0,_=0,E=0,m=0,d=0,T=0,w=0,A=0,C=0,S=0,h=0,y=0,I=0;c.sort(N0);for(let F=0,G=c.length;F<G;F++){let N=c[F],O=N.color,V=N.intensity,$=N.distance,k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ri?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=O.r*V,g+=O.g*V,u+=O.b*V;else if(N.isSunLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,j=t.get(N);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[_]=j,i.sunShadowMap[_]=k;let we=X.getViewportCount();for(let Re=0;Re<we;Re++)i.sunShadowMatrix[E+Re]=X.getMatrix(Re),i.sunShadowCascade[E+Re]=X._cascadeData[Re];E+=we,_++}i.sun[p]=te,p++}else if(N.isDirectionalLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,j=t.get(N);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=N.shadow.matrix,C++}i.directional[m]=te,m++}else if(N.isSpotLight){let te=e.get(N);te.position.setFromMatrixPosition(N.matrixWorld),te.color.copy(O).multiplyScalar(V),te.distance=$,te.coneCos=Math.cos(N.angle),te.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),te.decay=N.decay,i.spot[T]=te;let X=N.shadow;if(N.map&&(i.spotLightMap[y]=N.map,y++,X.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[T]=X.matrix,N.castShadow){let j=t.get(N);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[T]=j,i.spotShadowMap[T]=k,h++}T++}else if(N.isRectAreaLight){let te=e.get(N);te.color.copy(O).multiplyScalar(V),te.halfWidth.set(N.width*.5,0,0),te.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=te,w++}else if(N.isPointLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),te.distance=N.distance,te.decay=N.decay,N.castShadow){let X=N.shadow,j=t.get(N);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=k,i.pointShadowMatrix[d]=N.shadow.matrix,S++}i.point[d]=te,d++}else if(N.isHemisphereLight){let te=e.get(N);te.skyColor.copy(N.color).multiplyScalar(V),te.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[A]=te,A++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=g,i.ambient[2]=u;let L=i.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==d||L.spotLength!==T||L.rectAreaLength!==w||L.hemiLength!==A||L.numSunShadows!==_||L.numDirectionalShadows!==C||L.numPointShadows!==S||L.numSpotShadows!==h||L.numSpotMaps!==y)&&(i.sun.length=p,i.directional.length=m,i.spot.length=T,i.rectArea.length=w,i.point.length=d,i.hemi.length=A,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=h,i.spotShadowMap.length=h,i.spotLightMatrix.length=h+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,L.sunLength=p,L.directionalLength=m,L.pointLength=d,L.spotLength=T,L.rectAreaLength=w,L.hemiLength=A,L.numSunShadows=_,L.numDirectionalShadows=C,L.numPointShadows=S,L.numSpotShadows=h,L.numSpotMaps=y,i.version=U0++)}function l(c,f){let g=0,u=0,p=0,_=0,E=0,m=0,d=f.matrixWorldInverse;for(let T=0,w=c.length;T<w;T++){let A=c[T];if(A.isSunLight){let C=i.sun[g];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(d),g++}else if(A.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),u++}else if(A.isSpotLight){let C=i.spot[_];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),_++}else if(A.isRectAreaLight){let C=i.rectArea[E];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(d),s.identity(),o.copy(A.matrixWorld),o.premultiply(d),s.extractRotation(o),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(s),C.halfHeight.applyMatrix4(s),E++}else if(A.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(d),p++}else if(A.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:i}}function np(n){let e=new ip(n),t=[],i=[],r=[];function o(g){f.camera=g,t.length=0,i.length=0,r.length=0}function s(g){g.isLightProbeGrid?r.push(g):t.push(g)}function a(g){i.push(g)}function l(){e.setup(t),r.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function c(g){e.setupView(t,g)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:a}}function rp(n){let e=new WeakMap;function t(r,o=0){let s=e.get(r),a;return s===void 0?(a=new np(n),e.set(r,[a])):o>=s.length?(a=new np(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var op=`
void main() {
gl_Position = vec4( position, 1.0 );
}
`,sp=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
const float samples = float( VSM_SAMPLES );
float mean = 0.0;
float squared_mean = 0.0;
float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
for ( float i = 0.0; i < samples; i ++ ) {
float uvOffset = uvStart + i * uvStride;
#ifdef HORIZONTAL_PASS
vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
mean += distribution.x;
squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
#else
float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
mean += depth;
squared_mean += depth * depth;
#endif
}
mean = mean / samples;
squared_mean = squared_mean / samples;
float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}
`;var O0=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],B0=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ap=new rt,rs=new P,lc=new P;function lp(n,e,t){let i=new rn,r=new le,o=new le,s=new pt,a=new La,l=new Pa,c={},f=t.maxTextureSize,g={[Oi]:bt,[bt]:Oi,[Vt]:Vt},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:op,fragmentShader:sp}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new yt;_.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new _t(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bn;let d=this.type;this.render=function(S,h,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Nc&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bn);let I=n.getRenderTarget(),L=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),G=n.state;G.setBlending(cn),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let N=d!==this.type;N&&h.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=S.length;O<V;O++){let $=S[O],k=$.shadow;if(k===void 0){ze("WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let te=k.getFrameExtents();r.multiply(te),o.copy(k.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/te.x),r.x=o.x*te.x,k.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/te.y),r.y=o.y*te.y,k.mapSize.y=o.y));let X=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Xn){if($.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Si(r.x,r.y,{format:Ri,type:Kt,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),k.map.texture.name=$.name+".shadowMap",k.map.depthTexture=new on(r.x,r.y,Ot),k.map.depthTexture.name=$.name+".shadowMapDepth",k.map.depthTexture.format=wi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xt,k.map.depthTexture.magFilter=xt}else $.isPointLight?(k.map=new Bn(r.x),k.map.depthTexture=new Vr(r.x,ri)):(k.map=new Si(r.x,r.y),k.map.depthTexture=new on(r.x,r.y,ri)),k.map.depthTexture.name=$.name+".shadowMap",k.map.depthTexture.format=wi,this.type===bn?(k.map.depthTexture.compareFunction=X?Os:Fs,k.map.depthTexture.minFilter=Nt,k.map.depthTexture.magFilter=Nt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xt,k.map.depthTexture.magFilter=xt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();$.isPointLight!==!0&&k.updateMatrices($,y);let we=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let Re=0;Re<j;Re++){let ot=k.getCamera(Re);if($.isPointLight){let H=k.camera,Ge=k.matrix,Ue=$.distance||H.far;Ue!==H.far&&(H.far=Ue,H.updateProjectionMatrix()),rs.setFromMatrixPosition($.matrixWorld),H.position.copy(rs),lc.copy(H.position),lc.add(O0[Re]),H.up.copy(B0[Re]),H.lookAt(lc),H.updateMatrixWorld(),Ge.makeTranslation(-rs.x,-rs.y,-rs.z),ap.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ap,H.coordinateSystem,H.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Re),n.clear();else{Re===0&&(n.setRenderTarget(k.map),n.clear());let H=k.getViewport(Re);s.set(o.x*H.x,o.y*H.y,o.x*H.z,o.y*H.w),G.viewport(s)}i=k.getFrustum(Re),A(h,y,ot,$,we,this.type)}k.isPointLightShadow!==!0&&this.type===Xn&&T(k,y),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(I,L,F)};function T(S,h){let y=e.update(E);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Si(r.x,r.y,{format:Ri,type:Kt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(h,null,y,u,E,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(h,null,y,p,E,null)}function w(S,h,y,I){let L=null,F=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)L=F;else if(L=y.isPointLight===!0?l:a,n.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let G=L.uuid,N=h.uuid,O=c[G];O===void 0&&(O={},c[G]=O);let V=O[N];V===void 0&&(V=L.clone(),O[N]=V,h.addEventListener("dispose",C)),L=V}if(L.visible=h.visible,L.wireframe=h.wireframe,I===Xn?L.side=h.shadowSide!==null?h.shadowSide:h.side:L.side=h.shadowSide!==null?h.shadowSide:g[h.side],L.alphaMap=h.alphaMap,L.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,L.map=h.map,L.clipShadows=h.clipShadows,L.clippingPlanes=h.clippingPlanes,L.clipIntersection=h.clipIntersection,L.displacementMap=h.displacementMap,L.displacementScale=h.displacementScale,L.displacementBias=h.displacementBias,L.wireframeLinewidth=h.wireframeLinewidth,L.linewidth=h.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let G=n.properties.get(L);G.light=y}return L}function A(S,h,y,I,L,F){if(S.visible===!1)return;if(S.layers.test(L)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Xn)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let O=e.update(S),V=S.material;if(Array.isArray(V)){let $=O.groups;for(let k=0,te=$.length;k<te;k++){let X=$[k],j=V[X.materialIndex];if(j&&j.visible){let we=w(S,j,I,F);S.onBeforeShadow(n,S,h,y,O,we,X),n.renderBufferDirect(y,null,O,we,S,X),S.onAfterShadow(n,S,h,y,O,we,X)}}}else if(V.visible){let $=w(S,V,I,F);S.onBeforeShadow(n,S,h,y,O,$,null),n.renderBufferDirect(y,null,O,$,S,null),S.onAfterShadow(n,S,h,y,O,$,null)}}let N=S.children;for(let O=0,V=N.length;O<V;O++)A(N[O],h,y,I,L,F)}function C(S){S.target.removeEventListener("dispose",C);for(let y in c){let I=c[y],L=S.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}}function cp(n,e){function t(){let R=!1,Y=new pt,se=null,ue=new pt(0,0,0,0);return{setMask:function(Se){se!==Se&&!R&&(n.colorMask(Se,Se,Se,Se),se=Se)},setLocked:function(Se){R=Se},setClear:function(Se,Ee,$e,ae,st){st===!0&&(Se*=ae,Ee*=ae,$e*=ae),Y.set(Se,Ee,$e,ae),ue.equals(Y)===!1&&(n.clearColor(Se,Ee,$e,ae),ue.copy(Y))},reset:function(){R=!1,se=null,ue.set(-1,0,0,0)}}}function i(){let R=!1,Y=!1,se=null,ue=null,Se=null;return{setReversed:function(Ee){if(Y!==Ee){let $e=e.get("EXT_clip_control");Ee?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Y=Ee;let ae=Se;Se=null,this.setClear(ae)}},getReversed:function(){return Y},setTest:function(Ee){Ee?Ce(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(Ee){se!==Ee&&!R&&(n.depthMask(Ee),se=Ee)},setFunc:function(Ee){if(Y&&(Ee=_f[Ee]),ue!==Ee){switch(Ee){case no:n.depthFunc(n.NEVER);break;case ro:n.depthFunc(n.ALWAYS);break;case oo:n.depthFunc(n.LESS);break;case Cn:n.depthFunc(n.LEQUAL);break;case so:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case lo:n.depthFunc(n.GREATER);break;case co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Ee}},setLocked:function(Ee){R=Ee},setClear:function(Ee){Se!==Ee&&(Se=Ee,Y&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){R=!1,se=null,ue=null,Se=null,Y=!1}}}function r(){let R=!1,Y=null,se=null,ue=null,Se=null,Ee=null,$e=null,ae=null,st=null;return{setTest:function(Ve){R||(Ve?Ce(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(Ve){Y!==Ve&&!R&&(n.stencilMask(Ve),Y=Ve)},setFunc:function(Ve,Te,at){(se!==Ve||ue!==Te||Se!==at)&&(n.stencilFunc(Ve,Te,at),se=Ve,ue=Te,Se=at)},setOp:function(Ve,Te,at){(Ee!==Ve||$e!==Te||ae!==at)&&(n.stencilOp(Ve,Te,at),Ee=Ve,$e=Te,ae=at)},setLocked:function(Ve){R=Ve},setClear:function(Ve){st!==Ve&&(n.clearStencil(Ve),st=Ve)},reset:function(){R=!1,Y=null,se=null,ue=null,Se=null,Ee=null,$e=null,ae=null,st=null}}}let o=new t,s=new i,a=new r,l={},c=new WeakMap,f={},g={},u={},p=new WeakMap,_=[],E=null,m=!1,d=null,T=null,w=null,A=null,C=null,S=null,h=null,y=new We(0,0,0),I=0,L=!1,F=null,G=null,N=null,O=null,V=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=te>=2);let j=null,we={},Re=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),H=new pt().fromArray(Re),Ge=new pt().fromArray(ot);function Ue(R,Y,se,ue){let Se=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(R,Ee),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<se;$e++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(Y+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Ee}let Ye={};Ye[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Ce(n.DEPTH_TEST),s.setFunc(Cn),Q(!1),de(cl),Ce(n.CULL_FACE),Ae(cn);function Ce(R){f[R]!==!0&&(n.enable(R),f[R]=!0)}function et(R){f[R]!==!1&&(n.disable(R),f[R]=!1)}function Mt(R,Y){return R===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[R]===Y?!1:(n.bindFramebuffer(R,Y),u[R]=Y,!0)}function K(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),u[R]||null}function ee(R,Y){let se=_,ue=!1;if(R){se=p.get(Y),se===void 0&&(se=[],p.set(Y,se));let Se=R.textures;if(se.length!==Se.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,$e=Se.length;Ee<$e;Ee++)se[Ee]=n.COLOR_ATTACHMENT0+Ee;se.length=Se.length,ue=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ue=!0);ue&&n.drawBuffers(se)}function ie(R){return E!==R?(n.useProgram(R),E=R,!0):!1}let oe={[Rn]:n.FUNC_ADD,[Oc]:n.FUNC_SUBTRACT,[Bc]:n.FUNC_REVERSE_SUBTRACT};oe[Gc]=n.MIN,oe[zc]=n.MAX;let fe={[Hc]:n.ZERO,[kc]:n.ONE,[Vc]:n.SRC_COLOR,[Ms]:n.SRC_ALPHA,[Zc]:n.SRC_ALPHA_SATURATE,[Yc]:n.DST_COLOR,[Xc]:n.DST_ALPHA,[Wc]:n.ONE_MINUS_SRC_COLOR,[Ss]:n.ONE_MINUS_SRC_ALPHA,[Kc]:n.ONE_MINUS_DST_COLOR,[qc]:n.ONE_MINUS_DST_ALPHA,[Jc]:n.CONSTANT_COLOR,[$c]:n.ONE_MINUS_CONSTANT_COLOR,[Qc]:n.CONSTANT_ALPHA,[jc]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(R,Y,se,ue,Se,Ee,$e,ae,st,Ve){if(R===cn){m===!0&&(et(n.BLEND),m=!1);return}if(m===!1&&(Ce(n.BLEND),m=!0),R!==Fc){if(R!==d||Ve!==L){if((T!==Rn||C!==Rn)&&(n.blendEquation(n.FUNC_ADD),T=Rn,C=Rn),Ve)switch(R){case wn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFunc(n.ONE,n.ONE);break;case hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ul:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ct("WebGLState: Invalid blending: ",R);break}else switch(R){case wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hl:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",R);break}w=null,A=null,S=null,h=null,y.set(0,0,0),I=0,d=R,L=Ve}return}Se=Se||Y,Ee=Ee||se,$e=$e||ue,(Y!==T||Se!==C)&&(n.blendEquationSeparate(oe[Y],oe[Se]),T=Y,C=Se),(se!==w||ue!==A||Ee!==S||$e!==h)&&(n.blendFuncSeparate(fe[se],fe[ue],fe[Ee],fe[$e]),w=se,A=ue,S=Ee,h=$e),(ae.equals(y)===!1||st!==I)&&(n.blendColor(ae.r,ae.g,ae.b,st),y.copy(ae),I=st),d=R,L=!1}function He(R,Y){R.side===Vt?et(n.CULL_FACE):Ce(n.CULL_FACE);let se=R.side===bt;Y&&(se=!se),Q(se),R.blending===wn&&R.transparent===!1?Ae(cn):Ae(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),s.setFunc(R.depthFunc),s.setTest(R.depthTest),s.setMask(R.depthWrite),o.setMask(R.colorWrite);let ue=R.stencilWrite;a.setTest(ue),ue&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Pe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(R){F!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),F=R)}function de(R){R!==Ic?(Ce(n.CULL_FACE),R!==G&&(R===cl?n.cullFace(n.BACK):R===Uc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),G=R}function ce(R){R!==N&&(k&&n.lineWidth(R),N=R)}function Pe(R,Y,se){R?(Ce(n.POLYGON_OFFSET_FILL),(O!==Y||V!==se)&&(O=Y,V=se,s.getReversed()&&(Y=-Y,se=-se),n.polygonOffset(Y,se))):et(n.POLYGON_OFFSET_FILL)}function Ie(R){R?Ce(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function ge(R){R===void 0&&(R=n.TEXTURE0+$-1),j!==R&&(n.activeTexture(R),j=R)}function b(R,Y,se){se===void 0&&(j===null?se=n.TEXTURE0+$-1:se=j);let ue=we[se];ue===void 0&&(ue={type:void 0,texture:void 0},we[se]=ue),(ue.type!==R||ue.texture!==Y)&&(j!==se&&(n.activeTexture(se),j=se),n.bindTexture(R,Y||Ye[R]),ue.type=R,ue.texture=Y)}function Me(){let R=we[j];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function Ne(){try{n.compressedTexImage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function re(){try{n.texSubImage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function Qe(){try{n.texSubImage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function v(){try{n.texStorage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function x(){try{n.texStorage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function U(){try{n.texImage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function ne(){try{n.texImage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function J(R){return g[R]!==void 0?g[R]:n.getParameter(R)}function he(R,Y){g[R]!==Y&&(n.pixelStorei(R,Y),g[R]=Y)}function pe(R){H.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),H.copy(R))}function Z(R){Ge.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),Ge.copy(R))}function q(R,Y){let se=c.get(Y);se===void 0&&(se=new WeakMap,c.set(Y,se));let ue=se.get(R);ue===void 0&&(ue=n.getUniformBlockIndex(Y,R.name),n.uniformBlockBinding(Y,ue,ue),se.set(R,ue))}function me(R,Y,se){let Se=c.get(Y).get(R);l[Se]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,se),l[Se]=se)}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},g={},j=null,we={},u={},l={},p=new WeakMap,_=[],E=null,m=!1,d=null,T=null,w=null,A=null,C=null,S=null,h=null,y=new We(0,0,0),I=0,L=!1,F=null,G=null,N=null,O=null,V=null,H.set(0,0,n.canvas.width,n.canvas.height),Ge.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:Ce,disable:et,bindFramebuffer:Mt,getBoundFramebuffer:K,drawBuffers:ee,useProgram:ie,setBlending:Ae,setMaterial:He,setFlipSided:Q,setCullFace:de,setLineWidth:ce,setPolygonOffset:Pe,setScissorTest:Ie,activeTexture:ge,bindTexture:b,unbindTexture:Me,compressedTexImage2D:ve,compressedTexImage3D:Ne,texImage2D:U,texImage3D:ne,pixelStorei:he,getParameter:J,updateUBOMapping:q,uniformBlockBinding:me,texStorage2D:v,texStorage3D:x,texSubImage2D:re,texSubImage3D:Qe,compressedTexSubImage2D:De,compressedTexSubImage3D:Fe,scissor:pe,viewport:Z,reset:Le}}function fp(n,e,t,i,r,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,f=new WeakMap,g=new Set,u,p=new WeakMap,_=new Set,E=new FinalizationRegistry(v=>_.delete(v)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(v,x){return m?new OffscreenCanvas(v,x):Tr("canvas")}function T(v,x,U){let ne=1,J=Fe(v);if((J.width>U||J.height>U)&&(ne=U/Math.max(J.width,J.height)),ne<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let he=Math.floor(ne*J.width),pe=Math.floor(ne*J.height);u===void 0&&(u=d(he,pe));let Z=x?d(he,pe):u;return Z.width=he,Z.height=pe,Z.getContext("2d").drawImage(v,0,0,he,pe),ze("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+he+"x"+pe+")."),Z}else return"data"in v&&ze("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),v;return v}function w(v){return v.type===Ot&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function A(v){n.generateMipmap(v)}function C(v){return v.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?n.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(v,x,U,ne,J,he=!1){if(v!==null){if(n[v]!==void 0)return n[v];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let pe;ne&&(pe=e.get("EXT_texture_norm16"),pe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===n.RED&&(U===n.FLOAT&&(Z=n.R32F),U===n.HALF_FLOAT&&(Z=n.R16F),U===n.UNSIGNED_BYTE&&(Z=n.R8),U===n.UNSIGNED_SHORT&&pe&&(Z=pe.R16_EXT),U===n.SHORT&&pe&&(Z=pe.R16_SNORM_EXT)),x===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(Z=n.R8UI),U===n.UNSIGNED_SHORT&&(Z=n.R16UI),U===n.UNSIGNED_INT&&(Z=n.R32UI),U===n.BYTE&&(Z=n.R8I),U===n.SHORT&&(Z=n.R16I),U===n.INT&&(Z=n.R32I)),x===n.RG&&(U===n.FLOAT&&(Z=n.RG32F),U===n.HALF_FLOAT&&(Z=n.RG16F),U===n.UNSIGNED_BYTE&&(Z=n.RG8),U===n.UNSIGNED_SHORT&&pe&&(Z=pe.RG16_EXT),U===n.SHORT&&pe&&(Z=pe.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(Z=n.RG8UI),U===n.UNSIGNED_SHORT&&(Z=n.RG16UI),U===n.UNSIGNED_INT&&(Z=n.RG32UI),U===n.BYTE&&(Z=n.RG8I),U===n.SHORT&&(Z=n.RG16I),U===n.INT&&(Z=n.RG32I)),x===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),U===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),U===n.UNSIGNED_INT&&(Z=n.RGB32UI),U===n.BYTE&&(Z=n.RGB8I),U===n.SHORT&&(Z=n.RGB16I),U===n.INT&&(Z=n.RGB32I)),x===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),U===n.UNSIGNED_INT&&(Z=n.RGBA32UI),U===n.BYTE&&(Z=n.RGBA8I),U===n.SHORT&&(Z=n.RGBA16I),U===n.INT&&(Z=n.RGBA32I)),x===n.RGB&&(U===n.UNSIGNED_SHORT&&pe&&(Z=pe.RGB16_EXT),U===n.SHORT&&pe&&(Z=pe.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),x===n.RGBA){let q=he?Jn:nt.getTransfer(J);U===n.FLOAT&&(Z=n.RGBA32F),U===n.HALF_FLOAT&&(Z=n.RGBA16F),U===n.UNSIGNED_BYTE&&(Z=q===dt?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&pe&&(Z=pe.RGBA16_EXT),U===n.SHORT&&pe&&(Z=pe.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function h(v,x){let U;return v?x===null||x===ri||x===gn?U=n.DEPTH24_STENCIL8:x===Ot?U=n.DEPTH32F_STENCIL8:x===mn&&(U=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ri||x===gn?U=n.DEPTH_COMPONENT24:x===Ot?U=n.DEPTH_COMPONENT32F:x===mn&&(U=n.DEPTH_COMPONENT16),U}function y(v,x){return w(v)===!0||v.isFramebufferTexture&&v.minFilter!==xt&&v.minFilter!==Nt?Math.log2(Math.max(x.width,x.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?x.mipmaps.length:1}function I(v){let x=new WeakRef(v);i.get(v).__ref=x,_.add(x),E.register(v,x,x)}function L(v){let x=i.get(v).__ref;x!==void 0&&(_.delete(x),E.unregister(x))}function F(v){N(v.target)}function G(v){O(v.target)}function N(v){v.removeEventListener("dispose",F),L(v),$(v),v.isVideoTexture&&f.delete(v),v.isHTMLTexture&&g.delete(v)}function O(v){v.removeEventListener("dispose",G),L(v),te(v)}function V(){for(let v of _){let x=v.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):N(x))}_.clear(),g.clear()}function $(v){let x=i.get(v);if(x.__webglInit===void 0)return;let U=v.source,ne=p.get(U);if(ne){let J=ne[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(v),Object.keys(ne).length===0&&p.delete(U)}i.remove(v)}function k(v){let x=i.get(v);n.deleteTexture(x.__webglTexture);let U=v.source,ne=p.get(U);delete ne[x.__cacheKey],s.memory.textures--}function te(v){let x=i.get(v);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=v.depthTexture;if(U&&U.renderTarget===v&&N(U),v.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let he=0;he<x.__webglFramebuffer[J].length;he++)n.deleteFramebuffer(x.__webglFramebuffer[J][he]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ne=v.textures;for(let J=0,he=ne.length;J<he;J++){let pe=i.get(ne[J]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),s.memory.textures--),i.remove(ne[J])}i.remove(v)}let X=0;function j(){X=0}function we(){return X}function Re(v){X=v}function ot(){let v=X;return v>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,v}function H(v){let x=[];return x.push(v.wrapS),x.push(v.wrapT),x.push(v.wrapR||0),x.push(v.magFilter),x.push(v.minFilter),x.push(v.anisotropy),x.push(v.internalFormat),x.push(v.format),x.push(v.type),x.push(v.generateMipmaps),x.push(v.mipmapsAutoUpdate),x.push(v.premultiplyAlpha),x.push(v.flipY),x.push(v.unpackAlignment),x.push(v.colorSpace),x.join()}function Ge(v,x){let U=i.get(v);if(v.isVideoTexture&&Qe(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&U.__version!==v.version){let ne=v.image;if(ne===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(U,v,x);return}}else v.isExternalTexture&&(U.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+x)}function Ue(v,x){let U=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){Ae(U,v,x);return}else v.isExternalTexture&&(U.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+x)}function Ye(v,x){let U=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){Ae(U,v,x);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+x)}function Ce(v,x){let U=i.get(v);if(v.version>0&&U.__version!==v.version){He(U,v,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+x)}let et={[qn]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[fo]:n.MIRRORED_REPEAT},Mt={[xt]:n.NEAREST,[Rs]:n.NEAREST_MIPMAP_NEAREST,[pl]:n.NEAREST_MIPMAP_LINEAR,[Nt]:n.LINEAR,[nf]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},K={[af]:n.NEVER,[Bs]:n.ALWAYS,[lf]:n.LESS,[Fs]:n.LEQUAL,[cf]:n.EQUAL,[Os]:n.GEQUAL,[ff]:n.GREATER,[hf]:n.NOTEQUAL};function ee(v,x){let U=x.magFilter,ne=x.minFilter;if(x.type===Ot&&x.format!==wi&&x.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((U!==xt||ne!==xt&&ne!==Rs)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=xt,ne=ne!==xt&&ne!==Nt&&x.mipmaps.length>0?Rs:xt),n.texParameteri(v,n.TEXTURE_WRAP_S,et[x.wrapS]),n.texParameteri(v,n.TEXTURE_WRAP_T,et[x.wrapT]),(v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY)&&n.texParameteri(v,n.TEXTURE_WRAP_R,et[x.wrapR]),n.texParameteri(v,n.TEXTURE_MAG_FILTER,Mt[U]),n.texParameteri(v,n.TEXTURE_MIN_FILTER,Mt[ne]),x.compareFunction&&(n.texParameteri(v,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(v,n.TEXTURE_COMPARE_FUNC,K[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===xt||x.minFilter!==pl&&x.minFilter!==$i||x.type===Ot&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(v,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ie(v,x){let U=!1;v.__webglInit===void 0&&(v.__webglInit=!0,x.addEventListener("dispose",F),I(x));let ne=x.source,J=p.get(ne);J===void 0&&(J={},p.set(ne,J));let he=H(x);if(he!==v.__cacheKey){J[he]===void 0&&(J[he]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,U=!0),J[he].usedTimes++;let pe=J[v.__cacheKey];pe!==void 0&&(J[v.__cacheKey].usedTimes--,pe.usedTimes===0&&k(x)),v.__cacheKey=he,v.__webglTexture=J[he].texture}return U}function oe(v,x,U){return Math.floor(Math.floor(v/U)/x)}function fe(v,x,U,ne){let he=v.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,U,ne,x.data);else{he.sort((Le,R)=>Le.start-R.start);let pe=0;for(let Le=1;Le<he.length;Le++){let R=he[pe],Y=he[Le],se=R.start+R.count,ue=oe(Y.start,x.width,4),Se=oe(R.start,x.width,4);Y.start<=se+1&&ue===Se&&oe(Y.start+Y.count-1,x.width,4)===ue?R.count=Math.max(R.count,Y.start+Y.count-R.start):(++pe,he[pe]=Y)}he.length=pe+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),q=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Le=0,R=he.length;Le<R;Le++){let Y=he[Le],se=Math.floor(Y.start/4),ue=Math.ceil(Y.count/4),Se=se%x.width,Ee=Math.floor(se/x.width),$e=ue,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,Se,Ee,$e,ae,U,ne,x.data)}v.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ae(v,x,U){let ne=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=n.TEXTURE_3D);let J=ie(v,x),he=x.source;t.bindTexture(ne,v.__webglTexture,n.TEXTURE0+U);let pe=i.get(he);if(he.version!==pe.__version||J===!0){if(t.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ae=nt.getPrimaries(nt.workingColorSpace),st=x.colorSpace===Gi?null:nt.getPrimaries(x.colorSpace),Ve=x.colorSpace===Gi||ae===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let q=T(x.image,!1,r.maxTextureSize);q=De(x,q);let me=o.convert(x.format,x.colorSpace),Le=o.convert(x.type),R=S(x.internalFormat,me,Le,x.normalized,x.colorSpace,x.isVideoTexture);ee(ne,x);let Y,se=x.mipmaps,ue=x.isVideoTexture!==!0,Se=pe.__version===void 0||J===!0,Ee=he.dataReady,$e=y(x,q);if(x.isDepthTexture)R=h(x.format===Bi,x.type),Se&&(ue?t.texStorage2D(n.TEXTURE_2D,1,R,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,R,q.width,q.height,0,me,Le,null));else if(x.isDataTexture)if(se.length>0){ue&&Se&&t.texStorage2D(n.TEXTURE_2D,$e,R,se[0].width,se[0].height);for(let ae=0,st=se.length;ae<st;ae++)Y=se[ae],ue?Ee&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,me,Le,Y.data):t.texImage2D(n.TEXTURE_2D,ae,R,Y.width,Y.height,0,me,Le,Y.data);x.generateMipmaps=!1}else ue?(Se&&t.texStorage2D(n.TEXTURE_2D,$e,R,q.width,q.height),Ee&&fe(x,q,me,Le)):t.texImage2D(n.TEXTURE_2D,0,R,q.width,q.height,0,me,Le,q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ue&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,R,se[0].width,se[0].height,q.depth);for(let ae=0,st=se.length;ae<st;ae++)if(Y=se[ae],x.format!==bi)if(me!==null)if(ue){if(Ee)if(x.layerUpdates.size>0){let Ve=Ql(Y.width,Y.height,x.format,x.type);for(let Te of x.layerUpdates){let at=Y.data.subarray(Te*Ve/Y.data.BYTES_PER_ELEMENT,(Te+1)*Ve/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Te,Y.width,Y.height,1,me,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,q.depth,me,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,R,Y.width,Y.height,q.depth,0,Y.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,q.depth,me,Le,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,R,Y.width,Y.height,q.depth,0,me,Le,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ue&&Se&&t.texStorage2D(n.TEXTURE_2D,$e,R,se[0].width,se[0].height);for(let ae=0,st=se.length;ae<st;ae++)Y=se[ae],x.format!==bi?me!==null?ue?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,me,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,R,Y.width,Y.height,0,Y.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ee&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,me,Le,Y.data):t.texImage2D(n.TEXTURE_2D,ae,R,Y.width,Y.height,0,me,Le,Y.data)}else if(x.isDataArrayTexture)if(ue){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,R,q.width,q.height,q.depth),Ee)if(x.layerUpdates.size>0){let ae=Ql(q.width,q.height,x.format,x.type);for(let st of x.layerUpdates){let Ve=q.data.subarray(st*ae/q.data.BYTES_PER_ELEMENT,(st+1)*ae/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,q.width,q.height,1,me,Le,Ve)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,me,Le,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,R,q.width,q.height,q.depth,0,me,Le,q.data);else if(x.isData3DTexture)ue?(Se&&t.texStorage3D(n.TEXTURE_3D,$e,R,q.width,q.height,q.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,me,Le,q.data)):t.texImage3D(n.TEXTURE_3D,0,R,q.width,q.height,q.depth,0,me,Le,q.data);else if(x.isFramebufferTexture){if(Se)if(ue)t.texStorage2D(n.TEXTURE_2D,$e,R,q.width,q.height);else{let ae=q.width,st=q.height;for(let Ve=0;Ve<$e;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,R,ae,st,0,me,Le,null),ae>>=1,st>>=1}}else if(x.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==ae){ae.appendChild(q),g.add(x),ae.onpaint=at=>{let Ft=at.changedElements;for(let Ki of g)Ft.includes(Ki.image)&&(Ki.needsUpdate=!0)},ae.requestPaint();return}let st;try{st=ae.getElementImageDefaultSize(q)}catch(at){if(at.name!=="InvalidStateError")throw at;ae.requestPaint();return}let Ve=Math.ceil(st.width),Te=Math.ceil(st.height);if(Ve===0||Te===0)return;(Se||v.__width!==Ve||v.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),v.__width=Ve,v.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,q,{width:Ve,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(ue&&Se){let ae=Fe(se[0]);t.texStorage2D(n.TEXTURE_2D,$e,R,ae.width,ae.height)}for(let ae=0,st=se.length;ae<st;ae++)Y=se[ae],ue?Ee&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,me,Le,Y):t.texImage2D(n.TEXTURE_2D,ae,R,me,Le,Y);x.generateMipmaps=!1}else if(ue){if(Se){let ae=Fe(q);t.texStorage2D(n.TEXTURE_2D,$e,R,ae.width,ae.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Le,q)}else t.texImage2D(n.TEXTURE_2D,0,R,me,Le,q);w(x)&&x.mipmapsAutoUpdate===!0&&A(ne),pe.__version=he.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function He(v,x,U){if(x.image.length!==6)return;let ne=ie(v,x),J=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+U);let he=i.get(J);if(J.version!==he.__version||ne===!0){t.activeTexture(n.TEXTURE0+U);let pe=nt.getPrimaries(nt.workingColorSpace),Z=x.colorSpace===Gi?null:nt.getPrimaries(x.colorSpace),q=x.colorSpace===Gi||pe===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let me=x.isCompressedTexture||x.image[0].isCompressedTexture,Le=x.image[0]&&x.image[0].isDataTexture,R=[];for(let Te=0;Te<6;Te++)!me&&!Le?R[Te]=T(x.image[Te],!0,r.maxCubemapSize):R[Te]=Le?x.image[Te].image:x.image[Te],R[Te]=De(x,R[Te]);let Y=R[0],se=o.convert(x.format,x.colorSpace),ue=o.convert(x.type),Se=S(x.internalFormat,se,ue,x.normalized,x.colorSpace),Ee=x.isVideoTexture!==!0,$e=he.__version===void 0||ne===!0,ae=J.dataReady,st=y(x,Y);ee(n.TEXTURE_CUBE_MAP,x);let Ve;if(x.isDepthTexture){if(Se=h(x.format===Bi,x.type),$e)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,Y.width,Y.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,Y.width,Y.height,0,se,ue,null)}else if(me){Ee&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,st,Se,Y.width,Y.height);for(let Te=0;Te<6;Te++){Ve=R[Te].mipmaps;for(let at=0;at<Ve.length;at++){let Ft=Ve[at];x.format!==bi?se!==null?Ee?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,Ft.width,Ft.height,se,Ft.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,Se,Ft.width,Ft.height,0,Ft.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,Ft.width,Ft.height,se,ue,Ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,Se,Ft.width,Ft.height,0,se,ue,Ft.data)}}}else{if(Ve=x.mipmaps,Ee&&$e){Ve.length>0&&st++;let Te=Fe(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,st,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Le){Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,R[Te].width,R[Te].height,se,ue,R[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,R[Te].width,R[Te].height,0,se,ue,R[Te].data);for(let at=0;at<Ve.length;at++){let Ki=Ve[at].image[Te].image;Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,Ki.width,Ki.height,se,ue,Ki.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,Se,Ki.width,Ki.height,0,se,ue,Ki.data)}}else{Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,se,ue,R[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,se,ue,R[Te]);for(let at=0;at<Ve.length;at++){let Ft=Ve[at];Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,se,ue,Ft.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,Se,se,ue,Ft.image[Te])}}}w(x)&&x.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),he.__version=J.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function Q(v,x,U,ne,J,he){let pe=o.convert(U.format,U.colorSpace),Z=o.convert(U.type),q=S(U.internalFormat,pe,Z,U.normalized,U.colorSpace),me=i.get(x),Le=i.get(U);if(Le.__renderTarget=x,!me.__hasExternalTextures){let R=Math.max(1,x.width>>he),Y=Math.max(1,x.height>>he);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,he,q,R,Y,x.depth,0,pe,Z,null):t.texImage2D(J,he,q,R,Y,0,pe,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,v),re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,J,Le.__webglTexture,0,Ne(x)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,J,Le.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(v,x,U){if(n.bindRenderbuffer(n.RENDERBUFFER,v),x.depthBuffer){let ne=x.depthTexture,J=ne&&ne.isDepthTexture?ne.type:null,he=h(x.stencilBuffer,J),pe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne(x),he,x.width,x.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne(x),he,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,he,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,v)}else{let ne=x.textures;for(let J=0;J<ne.length;J++){let he=ne[J],pe=o.convert(he.format,he.colorSpace),Z=o.convert(he.type),q=S(he.internalFormat,pe,Z,he.normalized,he.colorSpace);re(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne(x),q,x.width,x.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne(x),q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,q,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(v,x,U){let ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,v),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(x.depthTexture);J.__renderTarget=x;let he=ne?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||he.width!==x.width||he.height!==x.height)&&(he.width=x.width,he.height=x.height,x.depthTexture.needsUpdate=!0),ne?Ce(x.depthTexture,0):Ge(x.depthTexture,0);let pe=J.__webglTexture,Z=Ne(x),q=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,me=x.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===wi)re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,q,pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,me,q,pe,0);else if(x.depthTexture.format===Bi)re(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,q,pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,me,q,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(v){let x=i.get(v),U=v.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==v.depthTexture){let ne=v.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",J)};ne.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=ne}if(v.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let ne=0;ne<6;ne++)ce(x.__webglFramebuffer[ne],v,ne);else v.texture.mipmaps.length>0?ce(x.__webglFramebuffer[0],v,0):ce(x.__webglFramebuffer,v,0);else if(U){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=n.createRenderbuffer(),de(x.__webglDepthbuffer[ne],v,!1);else{let J=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,he)}}else if(v.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),de(x.__webglDepthbuffer,v,!1);else{let J=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(v,x,U){let ne=i.get(v);x!==void 0&&Q(ne.__webglFramebuffer,v,v.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Pe(v)}function ge(v){let x=v.texture,U=i.get(v),ne=i.get(x);v.addEventListener("dispose",G),I(v);let J=v.textures,he=v.isWebGLCubeRenderTarget===!0,pe=J.length>1;if(pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=x.version,s.memory.textures++),he){U.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){U.__webglFramebuffer[Z]=[];for(let q=0;q<x.mipmaps.length;q++)U.__webglFramebuffer[Z][q]=n.createFramebuffer()}else U.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)U.__webglFramebuffer[Z]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(pe)for(let Z=0,q=J.length;Z<q;Z++){let me=i.get(J[Z]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),s.memory.textures++)}if(v.samples>0&&re(v)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Z=0;Z<J.length;Z++){let q=J[Z];U.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[Z]);let me=o.convert(q.format,q.colorSpace),Le=o.convert(q.type),R=S(q.internalFormat,me,Le,q.normalized,q.colorSpace,v.isXRRenderTarget===!0),Y=Ne(v);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,R,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,U.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),v.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),de(U.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),ee(n.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)Q(U.__webglFramebuffer[Z][q],v,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,q);else Q(U.__webglFramebuffer[Z],v,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(x)?A(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Z=0,q=J.length;Z<q;Z++){let me=J[Z],Le=i.get(me),R=n.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(R=v.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,Le.__webglTexture),ee(R,me),Q(U.__webglFramebuffer,v,me,n.COLOR_ATTACHMENT0+Z,R,0),w(me)&&A(R)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(Z=v.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),ee(Z,x),x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)Q(U.__webglFramebuffer[q],v,x,n.COLOR_ATTACHMENT0,Z,q);else Q(U.__webglFramebuffer,v,x,n.COLOR_ATTACHMENT0,Z,0);w(x)?A(Z):x.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}v.depthBuffer&&Pe(v)}function b(v){let x=v.textures;for(let U=0,ne=x.length;U<ne;U++){let J=x[U];if(w(J)&&J.mipmapsAutoUpdate===!0){let he=C(v),pe=i.get(J).__webglTexture;t.bindTexture(he,pe),A(he),t.unbindTexture()}}}let Me=[];function ve(v){if(v.samples>0){if(re(v)===!1){let x=v.textures,U=v.width,ne=v.height,J=n.COLOR_BUFFER_BIT,he=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(v),Z=x.length>1;if(Z)for(let me=0;me<x.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<x.length;me++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Le=i.get(x[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,U,ne,0,0,U,ne,J,n.NEAREST),l===!0&&(Me.length=0,Me.push(n.COLOR_ATTACHMENT0+me),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&Me.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let me=0;me<x.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Le=i.get(x[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&l){let x=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Ne(v){return Math.min(r.maxSamples,v.samples)}function re(v){let x=i.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Qe(v){let x=s.render.frame;f.get(v)!==x&&(f.set(v,x),v.update())}function De(v,x){let U=v.colorSpace,ne=v.format,J=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||U!==Zn&&U!==Gi&&(nt.getTransfer(U)===dt?(ne!==bi||J!==Yt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",U)),x}function Fe(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(c.width=v.naturalWidth||v.width,c.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(c.width=v.displayWidth,c.height=v.displayHeight):(c.width=v.width,c.height=v.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=j,this.getTextureUnits=we,this.setTextureUnits=Re,this.setTexture2D=Ge,this.setTexture2DArray=Ue,this.setTexture3D=Ye,this.setTextureCube=Ce,this.rebindTextures=Ie,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=b,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=re,this.dispose=V}function hp(n,e){function t(i,r=Gi){let o,s=nt.getTransfer(r);if(i===Yt)return n.UNSIGNED_BYTE;if(i===dr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ps)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ds)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cs)return n.BYTE;if(i===Ls)return n.SHORT;if(i===mn)return n.UNSIGNED_SHORT;if(i===ur)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===Ot)return n.FLOAT;if(i===Kt)return n.HALF_FLOAT;if(i===Is)return n.ALPHA;if(i===Us)return n.RGB;if(i===bi)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===mr)return n.RED;if(i===gr)return n.RED_INTEGER;if(i===Ri)return n.RG;if(i===xr)return n.RG_INTEGER;if(i===_r)return n.RGBA_INTEGER;if(i===Mr||i===Sr||i===vr||i===yr)if(s===dt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Mr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Mr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ho||i===uo||i===po||i===mo)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ho)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===po)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===go||i===xo||i===_o||i===Mo||i===So||i===Yn||i===vo)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===go||i===xo)return s===dt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===_o)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mo)return o.COMPRESSED_R11_EAC;if(i===So)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Yn)return o.COMPRESSED_RG11_EAC;if(i===vo)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yo||i===Eo||i===To||i===Ao||i===bo||i===wo||i===Ro||i===Co||i===Lo||i===Po||i===Do||i===Io||i===Uo||i===No)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===yo)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eo)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===To)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ao)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bo)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wo)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ro)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Co)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lo)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Po)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Do)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uo)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===No)return s===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===Oo||i===Bo)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Fo)return s===dt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Go||i===zo||i===Kn||i===Ho)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Go)return o.COMPRESSED_RED_RGTC1_EXT;if(i===zo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kn)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ho)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Wa=class{constructor(){this.enabled=!1,this.isPresenting=!1,this.cameraAutoUpdate=!1}addEventListener(){}removeEventListener(){}setAnimationLoop(){}dispose(){}getCamera(){return null}getSession(){return null}hasDepthSensing(){return!1}getDepthSensingMesh(){return null}getEnvironmentBlendMode(){}updateCamera(){}setUserCamera(){}};var G0=new rt,up=new qe;up.set(-1,0,0,0,1,0,0,0,1);function dp(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Ra(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,T,w,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(m,d):d.isMeshLambertMaterial?(o(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(m,d),g(m,d)):d.isMeshPhongMaterial?(o(m,d),f(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,A)):d.isMeshMatcapMaterial?(o(m,d),_(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),E(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,T,w):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===bt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===bt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=e.get(d),w=T.envMap,A=T.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(up),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,T,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=w*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function g(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===bt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function E(m,d){let T=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pp(n,e,t,i){let r={},o={};function s(T,w){let A=w.program;i.uniformBlockBinding(T,A,r[T.id])}function a(T,w){let A=r[T.id];A===void 0&&(_(T),A=l(T),r[T.id]=A,T.addEventListener("dispose",m));let C=w.program;i.updateUBOMapping(T,C);let S=e.render.frame;o[T.id]!==S&&(c(T),o[T.id]=S)}function l(T){let w=n.createBuffer(),A=T.__size,C=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,A,C),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(T){let w=r[T.id],A=T.uniforms,C=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,h=A.length;S<h;S++){let y=A[S];if(Array.isArray(y))for(let I=0,L=y.length;I<L;I++)f(y[I],S,I,C);else f(y,S,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,w,A,C){if(u(T,w,A,C)===!0){let S=T.__offset,h=T.value;if(Array.isArray(h)){let y=0;for(let I=0;I<h.length;I++){let L=h[I],F=E(L,!0);g(L,T.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else g(h,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,T.__data)}}function g(T,w,A){typeof T=="number"||typeof T=="boolean"?w[A]=T:T.isMatrix3?(w[A]=T.elements[0],w[A+1]=T.elements[1],w[A+2]=T.elements[2],w[A+3]=0,w[A+4]=T.elements[3],w[A+5]=T.elements[4],w[A+6]=T.elements[5],w[A+7]=0,w[A+8]=T.elements[6],w[A+9]=T.elements[7],w[A+10]=T.elements[8],w[A+11]=0):ArrayBuffer.isView(T)?w.set(T.subarray(0,w.length-A),A):T.toArray(w,A)}function u(T,w,A,C){let S=T.value,h=w+"_"+A;if(Array.isArray(S)){C[h]===void 0&&(C[h]=[]);let y=C[h],I=!1;for(let L=0;L<S.length;L++)p(S[L],y,L)===!0&&(I=!0);return I}return p(S,C,h)}function p(T,w,A){if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:ArrayBuffer.isView(T)?w[A]=T.slice():w[A]=T.clone(),!0;{let C=w[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return w[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(C.equals(T)===!1)return C.copy(T),!0}}return!1}function _(T){let w=T.uniforms,A=0,C=16;for(let h=0,y=w.length;h<y;h++){let I=Array.isArray(w[h])?w[h]:[w[h]];for(let L=0,F=I.length;L<F;L++){let G=I[L],N=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(w[h])||Array.isArray(G.value),V=A;for(let k=0,te=N.length;k<te;k++){let X=N[k],j=E(X,O),we=A%C,Re=we%j.boundary,ot=we+Re;A+=Re,ot!==0&&C-ot<j.storage&&(A+=C-ot),k===0&&(V=A),A+=j.storage}let $=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new $((A-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let S=A%C;return S>0&&(A+=C-S),T.__size=A,T.__cache={},this}function E(T,w){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",T),w===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(T){let w=T.target;w.removeEventListener("dispose",m),n.deleteBuffer(r[w.id]),delete r[w.id],delete o[w.id]}function d(){for(let T in r)n.deleteBuffer(r[T]);r={},o={}}return{bind:s,update:a,dispose:d}}var z0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dn=null;function mp(){return dn===null&&(dn=new zr(z0,16,16,Ri,Kt),dn.name="DFG_LUT",dn.minFilter=Nt,dn.magFilter=Nt,dn.wrapS=xi,dn.wrapT=xi,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}var os=class{constructor(e={}){let{canvas:t=mf(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Yt}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=s;let E=p,m=new Set([_r,xr,gr]),d=new Set([Yt,ri,mn,gn,dr,pr]),T=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,S=null,h=[],y=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,G=null,N=null,O=null,V=null;this._outputColorSpace=Bt;let $=0,k=0,te=null,X=-1,j=null,we=new pt,Re=new pt,ot=null,H=new We(0),Ge=0,Ue=t.width,Ye=t.height,Ce=1,et=null,Mt=null,K=new pt(0,0,Ue,Ye),ee=new pt(0,0,Ue,Ye),ie=!1,oe=new rn,fe=new pa,Ae=!1,He=!1,Q=new rt,de=new P,ce=new pt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function ge(){return te===null?Ce:1}let b=i;function Me(M,D){return t.getContext(M,D)}let ve,Ne,re,Qe,De,Fe,v,x,U,ne,J,he,pe,Z,q,me,Le,R,Y,se,ue,Se,Ee;try{let M={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Te,!1),b===null){let D="webgl2";if(b=Me(D,M),b===null)throw Me(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(M){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ct("WebGLRenderer: "+M.message),M}function $e(){ve=new Ad(b),ve.init(),ue=new hp(b,ve),Ne=new yd(b,ve,e,ue),re=new cp(b,ve),Ne.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),N=b.createFramebuffer(),O=b.createFramebuffer(),V=b.createFramebuffer(),Qe=new Rd(b),De=new Qd,Fe=new fp(b,ve,re,De,Ne,ue,Qe),v=new Td(L),x=new nh(b),Se=new Sd(b,x),U=new bd(b,x,Qe,Se),ne=new Ld(b,U,x,Se,Qe),R=new Cd(b,Ne,Fe),q=new Ed(De),J=new $d(L,v,ve,Ne,Se,q),he=new dp(L,De),pe=new tp,Z=new rp(ve),Le=new Md(L,v,re,ne,_,l),me=new lp(L,ne,Ne),Ee=new pp(b,Qe,Ne,re),Y=new vd(b,ve,Qe),se=new wd(b,ve,Qe),Qe.programs=J.programs,L.capabilities=Ne,L.extensions=ve,L.properties=De,L.renderLists=pe,L.shadowMap=me,L.state=re,L.info=Qe}E!==Yt&&(I=new Pd(E,t.width,t.height,a,r,o));let ae=new Wa(L,b);this.xr=ae,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let M=ve.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ve.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(M){M===void 0||M===Ce||(Ce=M,this.setSize(Ue,Ye,!1))},this.getSize=function(M){return M.set(Ue,Ye)},this.setSize=function(M,D,W=!0){if(ae.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=M,Ye=D,t.width=Math.floor(M*Ce),t.height=Math.floor(D*Ce),W===!0&&(t.style.width=M+"px",t.style.height=D+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(Ue*Ce,Ye*Ce).floor()},this.setDrawingBufferSize=function(M,D,W){Ue=M,Ye=D,Ce=W,t.width=Math.floor(M*W),t.height=Math.floor(D*W),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(E===Yt){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(we)},this.getViewport=function(M){return M.copy(K)},this.setViewport=function(M,D,W,B){M.isVector4?K.set(M.x,M.y,M.z,M.w):K.set(M,D,W,B),re.viewport(we.copy(K).multiplyScalar(ge()).round())},this.getScissor=function(M){return M.copy(ee)},this.setScissor=function(M,D,W,B){M.isVector4?ee.set(M.x,M.y,M.z,M.w):ee.set(M,D,W,B),re.scissor(Re.copy(ee).multiplyScalar(ge()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(M){re.setScissorTest(ie=M)},this.setOpaqueSort=function(M){et=M},this.setTransparentSort=function(M){Mt=M},this.getClearColor=function(M){return M.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,W=!0){let B=0;if(M){let z=!1;if(te!==null){let xe=te.texture.format;z=m.has(xe)}if(z){let xe=te.texture.type,Oe=d.has(xe),_e=Le.getClearColor(),be=Le.getClearAlpha(),Ke=_e.r,je=_e.g,ut=_e.b;Oe?(T[0]=Ke,T[1]=je,T[2]=ut,T[3]=be,b.clearBufferuiv(b.COLOR,0,T)):(w[0]=Ke,w[1]=je,w[2]=ut,w[3]=be,b.clearBufferiv(b.COLOR,0,w))}else B|=b.COLOR_BUFFER_BIT}D&&(B|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&b.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),G=M},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),I!==null&&I.dispose(),Le.dispose(),pe.dispose(),Z.dispose(),Fe.dispose(),De.dispose(),v.dispose(),ne.dispose(),U.dispose(),Se.dispose(),Ee.dispose(),J.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ec),ae.removeEventListener("sessionend",Tc),kn.stop()};function st(M){M.preventDefault(),gl("WebGLRenderer: Context Lost."),F=!0}function Ve(){gl("WebGLRenderer: Context Restored."),F=!1;let M=Qe.autoReset,D=me.enabled,W=me.autoUpdate,B=me.needsUpdate,z=me.type;$e(),Qe.autoReset=M,me.enabled=D,me.autoUpdate=W,me.needsUpdate=B,me.type=z}function Te(M){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function at(M){let D=M.target;D.removeEventListener("dispose",at),Ft(D)}function Ft(M){Ki(M),De.remove(M)}function Ki(M){let D=De.get(M).programs;D!==void 0&&(D.forEach(function(W){J.releaseProgram(W)}),(M.isShaderMaterial||M.isNodeMaterial)&&J.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,W,B,z,xe){D===null&&(D=Pe);let Oe=z.isMesh&&z.matrixWorld.determinantAffine()<0,_e=Pp(M,D,W,B,z);re.setMaterial(B,Oe);let be=W.index,Ke=1;if(B.wireframe===!0){if(be=U.getWireframeAttribute(W),be===void 0)return;Ke=2}let je=W.drawRange,ut=W.attributes.position,ke=je.start*Ke,lt=(je.start+je.count)*Ke;xe!==null&&(ke=Math.max(ke,xe.start*Ke),lt=Math.min(lt,(xe.start+xe.count)*Ke)),be!==null?(ke=Math.max(ke,0),lt=Math.min(lt,be.count)):ut!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,ut.count));let Lt=lt-ke;if(Lt<0||Lt===1/0)return;Se.setup(z,B,_e,W,be);let Et,St=Y;if(be!==null&&(Et=x.get(be),St=se,St.setIndex(Et)),z.isMesh)B.wireframe===!0?(re.setLineWidth(B.wireframeLinewidth*ge()),St.setMode(b.LINES)):St.setMode(b.TRIANGLES);else if(z.isLine){let ii=B.linewidth;ii===void 0&&(ii=1),re.setLineWidth(ii*ge()),z.isLineSegments?St.setMode(b.LINES):z.isLineLoop?St.setMode(b.LINE_LOOP):St.setMode(b.LINE_STRIP)}else z.isPoints?St.setMode(b.POINTS):z.isSprite&&St.setMode(b.TRIANGLES);if(z.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))St.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let ii=z._multiDrawStarts,Be=z._multiDrawCounts,ui=z._multiDrawCount,gt=be?x.get(be).bytesPerElement:1,Vn=De.get(B).currentProgram.getUniforms();for(let ni=0;ni<ui;ni++)Vn.setValue(b,"_gl_DrawID",ni),St.render(ii[ni]/gt,Be[ni])}else if(z.isInstancedMesh)St.renderInstances(ke,Lt,z.count);else if(W.isInstancedBufferGeometry){let ii=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Be=Math.min(W.instanceCount,ii);St.renderInstances(ke,Lt,Be)}else St.render(ke,Lt)};function yc(M,D,W,B){G!==null&&M.isNodeMaterial&&G.setObject(B,M),Ae===!0&&q.setState(M,W,!1),M.transparent===!0&&M.side===Vt&&M.forceSinglePass===!1?(M.side=bt,M.needsUpdate=!0,io(M,D,B),M.side=Oi,M.needsUpdate=!0,io(M,D,B),M.side=Vt):io(M,D,B)}this.compile=function(M,D,W=null){W===null&&(W=M),G!==null&&G.renderStart(M,D,W),S=Z.get(W),S.init(D),y.push(S),W.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),M!==W&&M.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),He=this.localClippingEnabled,Ae=q.init(this.clippingPlanes,He),Ae===!0&&q.setGlobalState(this.clippingPlanes,D),G!==null&&me.render(S.state.shadowsArray,W,D);let B=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let xe=z.material;if(xe)if(Array.isArray(xe))for(let Oe=0;Oe<xe.length;Oe++){let _e=xe[Oe];yc(_e,W,D,z),B.add(_e)}else yc(xe,W,D,z),B.add(xe)}),S=y.pop(),G!==null&&G.renderEnd(),B},this.compileAsync=function(M,D,W=null){let B=this.compile(M,D,W);return new Promise(z=>{function xe(){if(B.forEach(function(Oe){let be=De.get(Oe).currentProgram;(be===void 0||be.isReady())&&B.delete(Oe)}),B.size===0){z(M);return}setTimeout(xe,10)}ve.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let al=null;function Cp(M){al&&al(M)}function Ec(){kn.stop()}function Tc(){kn.start()}let kn=new ih;kn.setAnimationLoop(Cp),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(M){al=M,ae.setAnimationLoop(M),M===null?kn.stop():kn.start()},ae.addEventListener("sessionstart",Ec),ae.addEventListener("sessionend",Tc),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(M,D);let W=ae.enabled===!0&&ae.isPresenting===!0,B=I!==null&&(te===null||W)&&I.begin(L,te);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(L,M,D,te),S=Z.get(M,y.length),S.init(D),S.state.textureUnits=Fe.getTextureUnits(),y.push(S),Q.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?fe.setFromArrayCamera(D):oe.setFromProjectionMatrix(Q,$t,D.reversedDepth),He=this.localClippingEnabled,Ae=q.init(this.clippingPlanes,He),C=pe.get(M,h.length),C.init(),h.push(C),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Oe=L.xr.getDepthSensingMesh();Oe!==null&&ll(Oe,D,-1/0,L.sortObjects)}ll(M,D,0,L.sortObjects),C.finish(),G!==null&&G.updateLights(S.state.lightsArray),L.sortObjects===!0&&C.sort(et,Mt),Ie=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ie&&Le.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&q.beginShadows();let z=S.state.shadowsArray;if(me.render(z,M,D),Ae===!0&&q.endShadows(),(B&&I.hasRenderPass())===!1){let Oe=C.opaque,_e=C.transmissive;if(S.setupLights(),D.isArrayCamera){let be=D.cameras;if(_e.length>0)for(let Ke=0,je=be.length;Ke<je;Ke++){let ut=be[Ke];bc(Oe,_e,M,ut)}Ie&&Le.render(M);for(let Ke=0,je=be.length;Ke<je;Ke++){let ut=be[Ke];Ac(C,M,ut,ut.viewport)}}else _e.length>0&&bc(Oe,_e,M,D),Ie&&Le.render(M),Ac(C,M,D)}te!==null&&k===0&&(Fe.updateMultisampleRenderTarget(te),Fe.updateRenderTargetMipmap(te)),B&&I.end(L),M.isScene===!0&&M.onAfterRender(L,M,D),Se.resetDefaultState(),X=-1,j=null,y.pop(),y.length>0?(S=y[y.length-1],Fe.setTextureUnits(S.state.textureUnits),Ae===!0&&q.setGlobalState(L.clippingPlanes,S.state.camera)):S=null,h.pop(),h.length>0?C=h[h.length-1]:C=null,G!==null&&G.renderEnd()};function ll(M,D,W,B){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Oe=D.isArrayCamera?fe:oe;if(!M.frustumCulled||M.intersectsFrustum(Oe)){B&&ce.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Q);let _e=ne.update(M),be=M.material;be.visible&&C.push(M,_e,be,W,ce.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Oe=D.isArrayCamera?fe:oe;if(!M.frustumCulled||M.intersectsFrustum(Oe)){let _e=ne.update(M),be=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ce.copy(M.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ce.copy(_e.boundingSphere.center)),ce.applyMatrix4(M.matrixWorld).applyMatrix4(Q)),Array.isArray(be)){let Ke=_e.groups;for(let je=0,ut=Ke.length;je<ut;je++){let ke=Ke[je],lt=be[ke.materialIndex];lt&&lt.visible&&C.push(M,_e,lt,W,ce.z,ke,D)}}else be.visible&&C.push(M,_e,be,W,ce.z,null,D)}}}let xe=M.children;for(let Oe=0,_e=xe.length;Oe<_e;Oe++)ll(xe[Oe],D,W,B)}function Ac(M,D,W,B){let{opaque:z,transmissive:xe,transparent:Oe}=M;S.setupLightsView(W),Ae===!0&&q.setGlobalState(L.clippingPlanes,W),B&&re.viewport(we.copy(B)),z.length>0&&xs(z,D,W),xe.length>0&&xs(xe,D,W),Oe.length>0&&xs(Oe,D,W),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function bc(M,D,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let ke=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new Si(1,1,{generateMipmaps:!0,type:ke?Kt:Yt,minFilter:$i,samples:Math.max(4,Ne.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let xe=S.state.transmissionRenderTarget[B.id],Oe=B.viewport||we;xe.setSize(Oe.z*L.transmissionResolutionScale,Oe.w*L.transmissionResolutionScale);let _e=L.getRenderTarget(),be=L.getActiveCubeFace(),Ke=L.getActiveMipmapLevel();L.setRenderTarget(xe),L.getClearColor(H),Ge=L.getClearAlpha(),Ge<1&&L.setClearColor(16777215,.5),L.clear(),Ie&&Le.render(W);let je=L.toneMapping;L.toneMapping=Ti;let ut=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),Ae===!0&&q.setGlobalState(L.clippingPlanes,B),xs(M,W,B),Fe.updateMultisampleRenderTarget(xe),Fe.updateRenderTargetMipmap(xe),ve.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let lt=0,Lt=D.length;lt<Lt;lt++){let Et=D[lt],{object:St,geometry:ii,material:Be,group:ui}=Et;if(Be.side===Vt&&St.layers.test(B.layers)){let gt=Be.side;Be.side=bt,Be.needsUpdate=!0,wc(St,W,B,ii,Be,ui),Be.side=gt,Be.needsUpdate=!0,ke=!0}}ke===!0&&(Fe.updateMultisampleRenderTarget(xe),Fe.updateRenderTargetMipmap(xe))}L.setRenderTarget(_e,be,Ke),L.setClearColor(H,Ge),ut!==void 0&&(B.viewport=ut),L.toneMapping=je}function xs(M,D,W){let B=D.isScene===!0?D.overrideMaterial:null;for(let z=0,xe=M.length;z<xe;z++){let Oe=M[z],{object:_e,geometry:be,group:Ke}=Oe,je=Oe.material;je.allowOverride===!0&&B!==null&&(je=B),_e.layers.test(W.layers)&&wc(_e,D,W,be,je,Ke)}}function wc(M,D,W,B,z,xe){G!==null&&z.isNodeMaterial&&G.setObject(M,z),M.onBeforeRender(L,D,W,B,z,xe),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(L,D,W,B,M,xe),z.transparent===!0&&z.side===Vt&&z.forceSinglePass===!1?(z.side=bt,z.needsUpdate=!0,L.renderBufferDirect(W,D,B,z,M,xe),z.side=Oi,z.needsUpdate=!0,L.renderBufferDirect(W,D,B,z,M,xe),z.side=Vt):L.renderBufferDirect(W,D,B,z,M,xe),M.onAfterRender(L,D,W,B,z,xe)}function Rc(M){let D=0;for(let W of M)W.texture!==null&&D++;return D}function io(M,D,W){D.isScene!==!0&&(D=Pe);let B=De.get(M),z=S.state.lights,xe=S.state.shadowsArray,Oe=z.state.version,_e=J.getParameters(M,z.state,xe,D,W,S.state.lightProbeGridArray),be=J.getProgramCacheKey(_e),Ke=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let je=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=v.get(M.envMap||B.environment,je),B.envMapRotation=B.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Ke===void 0&&(M.addEventListener("dispose",at),Ke=new Map,B.programs=Ke,B.programVariants=new Map);let ut=Ke.get(be);if(ut!==void 0){if(B.currentProgram===ut&&B.lightsStateVersion===Oe)return Lc(M,_e),ut}else _e.uniforms=J.getUniforms(M),G!==null&&M.isNodeMaterial&&G.build(M,W,_e),M.onBeforeCompile(_e,L),ut=J.acquireProgram(_e,be),Ke.set(be,ut),B.uniforms=_e.uniforms;let ke=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ke.clippingPlanes=q.uniform),Lc(M,_e),B.needsLights=Ip(M),B.lightsStateVersion=Oe,B.needsLights&&(ke.ambientLightColor.value=z.state.ambient,ke.sunLights.value=z.state.sun,ke.sunLightShadows.value=z.state.sunShadow,ke.directionalLights.value=z.state.directional,ke.directionalLightShadows.value=z.state.directionalShadow,ke.spotLights.value=z.state.spot,ke.spotLightShadows.value=z.state.spotShadow,ke.rectAreaLights.value=z.state.rectArea,ke.ltc_1.value=z.state.rectAreaLTC1,ke.ltc_2.value=z.state.rectAreaLTC2,ke.pointLights.value=z.state.point,ke.pointLightShadows.value=z.state.pointShadow,ke.hemisphereLights.value=z.state.hemi,ke.sunShadowMatrix.value=z.state.sunShadowMatrix,ke.sunShadowCascade.value=z.state.sunShadowCascade,ke.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ke.spotLightMatrix.value=z.state.spotLightMatrix,ke.spotLightMap.value=z.state.spotLightMap,ke.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=Rc(S.state.lightProbeGridArray),B.currentProgram=ut,B.uniformsList=null,ut}function Lp(M,D,W,B,z){let xe=De.get(M),Oe=xe.currentProgram.id+","+B+","+z,_e=xe.programVariants.get(Oe);return _e===void 0?(_e=io(M,D,W),xe.programVariants.set(Oe,_e)):(xe.currentProgram=_e,xe.uniformsList=null,xe.outputColorSpace=B,xe.toneMapping=z),_e}function Cc(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Gn.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Lc(M,D){let W=De.get(M);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Pp(M,D,W,B,z){D.isScene!==!0&&(D=Pe),Fe.resetTextureUnits();let xe=D.fog,Oe=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,_e=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:nt.workingColorSpace,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ke=v.get(B.envMap||Oe,be),je=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ut=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),ke=!!W.morphAttributes.position,lt=!!W.morphAttributes.normal,Lt=!!W.morphAttributes.color,Et=Ti;B.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Et=L.toneMapping);let St=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ii=St!==void 0?St.length:0,Be=De.get(B),ui=S.state.lights;if(Ae===!0&&(He===!0||M!==j)){let At=M===j&&B.id===X;q.setState(B,M,At)}let gt=!1,Vn=!1;B.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==ui.state.version||z.isBatchedMesh&&Be.batching===!1||!z.isBatchedMesh&&Be.batching===!0||z.isBatchedMesh&&Be.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Be.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Be.instancing===!1||!z.isInstancedMesh&&Be.instancing===!0||z.isSkinnedMesh&&Be.skinning===!1||!z.isSkinnedMesh&&Be.skinning===!0||z.isInstancedMesh&&Be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Be.instancingMorph===!1&&z.morphTexture!==null||Be.envMap!==Ke||B.fog===!0&&Be.fog!==xe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==q.numPlanes||Be.numIntersection!==q.numIntersection)||Be.vertexAlphas!==je||Be.vertexTangents!==ut||Be.morphTargets!==ke||Be.morphNormals!==lt||Be.morphColors!==Lt||Be.morphTargetsCount!==ii||Be.numLightProbeGrids!==Rc(S.state.lightProbeGridArray)?gt=!0:(Be.outputColorSpace!==_e||Be.toneMapping!==Et)&&(Vn=!0):(gt=!0,Be.__version=B.version);let ni=Be.currentProgram;(gt===!0||Vn===!0)&&(ni=Vn===!0?Lp(B,D,z,_e,Et):io(B,D,z),G&&B.isNodeMaterial&&G.onUpdateProgram(B,ni,Be));let _s=!1,An=!1,Wn=!1,mt=ni.getUniforms(),qt=Be.uniforms;if(re.useProgram(ni.program)&&(_s=!0,An=!0,Wn=!0),B.id!==X&&(X=B.id,An=!0),_s||j!==M){re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),mt.setValue(b,"projectionMatrix",M.projectionMatrix),mt.setValue(b,"viewMatrix",M.matrixWorldInverse);let kt=mt.map.cameraPosition;kt!==void 0&&kt.setValue(b,de.setFromMatrixPosition(M.matrixWorld)),Ne.logarithmicDepthBuffer&&mt.setValue(b,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&mt.setValue(b,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,An=!0,Wn=!0)}if(Be.needsLights&&(ui.state.sunShadowMap.length>0&&mt.setValue(b,"sunShadowMap",ui.state.sunShadowMap,Fe),ui.state.directionalShadowMap.length>0&&mt.setValue(b,"directionalShadowMap",ui.state.directionalShadowMap,Fe),ui.state.spotShadowMap.length>0&&mt.setValue(b,"spotShadowMap",ui.state.spotShadowMap,Fe),ui.state.pointShadowMap.length>0&&mt.setValue(b,"pointShadowMap",ui.state.pointShadowMap,Fe)),z.isSkinnedMesh){mt.setOptional(b,z,"bindMatrix"),mt.setOptional(b,z,"bindMatrixInverse");let At=z.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),mt.setValue(b,"boneTexture",At.boneTexture,Fe))}z.isBatchedMesh&&(mt.setOptional(b,z,"batchingTexture"),mt.setValue(b,"batchingTexture",z._matricesTexture,Fe),mt.setOptional(b,z,"batchingIdTexture"),mt.setValue(b,"batchingIdTexture",z._indirectTexture,Fe),mt.setOptional(b,z,"batchingColorTexture"),z._colorsTexture!==null&&mt.setValue(b,"batchingColorTexture",z._colorsTexture,Fe));let Zi=W.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&R.update(z,W,ni),(An||Be.receiveShadow!==z.receiveShadow)&&(Be.receiveShadow=z.receiveShadow,mt.setValue(b,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(qt.envMapIntensity.value=D.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=mp()),An){if(mt.setValue(b,"toneMappingExposure",L.toneMappingExposure),Be.needsLights&&Dp(qt,Wn),xe&&B.fog===!0&&he.refreshFogUniforms(qt,xe),he.refreshMaterialUniforms(qt,B,Ce,Ye,S.state.transmissionRenderTarget[M.id]),Be.needsLights&&Be.numLightProbeGrids>0){let At=A,kt=0;for(let ln of S.state.lightProbeGridArray)ln.texture!==null&&(At.textures[kt]=ln.texture,At.min[kt]=ln.boundingBox.min,At.max[kt]=ln.boundingBox.max,At.resolution[kt]=ln.resolution,At.intensity[kt]=ln.intensity,kt++);for(let ln in At)At[ln].length=kt;qt.probesSH.value=At.textures,qt.probesMin.value=At.min,qt.probesMax.value=At.max,qt.probesResolution.value=At.resolution,qt.probesIntensity.value=At.intensity}Gn.upload(b,Cc(Be),qt,Fe)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Gn.upload(b,Cc(Be),qt,Fe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&mt.setValue(b,"center",z.center),mt.setValue(b,"modelViewMatrix",z.modelViewMatrix),mt.setValue(b,"normalMatrix",z.normalMatrix),mt.setValue(b,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let At=B.uniformsGroups;for(let kt=0,ln=At.length;kt<ln;kt++){let Dc=At[kt];Ee.update(Dc,ni),Ee.bind(Dc,ni)}}return ni}function Dp(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Ip(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(M,D,W){let B=De.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),De.get(M.texture).__webglTexture=D,De.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let W=De.get(M);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,W=0){te=M,$=D,k=W;let B=null,z=!1,xe=!1;if(M){let _e=De.get(M);if(_e.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(b.FRAMEBUFFER,_e.__webglFramebuffer),we.copy(M.viewport),Re.copy(M.scissor),ot=M.scissorTest,re.viewport(we),re.scissor(Re),re.setScissorTest(ot),X=-1;return}else if(_e.__webglFramebuffer===void 0)Fe.setupRenderTarget(M);else if(_e.__hasExternalTextures)Fe.rebindTextures(M,De.get(M.texture).__webglTexture,De.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let je=M.depthTexture;if(_e.__boundDepthTexture!==je){if(je!==null&&De.has(je)&&(M.width!==je.image.width||M.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(xe=!0);let Ke=De.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ke[D])?B=Ke[D][W]:B=Ke[D],z=!0):M.samples>0&&Fe.useMultisampledRTT(M)===!1?B=De.get(M).__webglMultisampledFramebuffer:Array.isArray(Ke)?B=Ke[W]:B=Ke,we.copy(M.viewport),Re.copy(M.scissor),ot=M.scissorTest}else we.copy(K).multiplyScalar(Ce).round(),Re.copy(ee).multiplyScalar(Ce).round(),ot=ie;if(W!==0&&(B=N),re.bindFramebuffer(b.FRAMEBUFFER,B)&&re.drawBuffers(M,B),re.viewport(we),re.scissor(Re),re.setScissorTest(ot),z){let _e=De.get(M.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+D,_e.__webglTexture,W)}else if(xe){let _e=D;for(let be=0;be<M.textures.length;be++){let Ke=De.get(M.textures[be]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+be,Ke.__webglTexture,W,_e)}}else if(M!==null&&W!==0){let _e=De.get(M.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,_e.__webglTexture,W)}X=-1};function Pc(M){let D=De.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=Ne.textureFormatReadable(M.format),D.__typeReadable=Ne.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,W,B,z,xe,Oe,_e=0){if(!(M&&M.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Oe!==void 0&&(be=be[Oe]),Array.isArray(be)&&(be=be[0]),be){let Ke=re.getBoundFramebuffer(b.READ_FRAMEBUFFER);re.bindFramebuffer(b.READ_FRAMEBUFFER,be);try{let je=M.textures[_e],ut=je.format,ke=je.type;M.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+_e);let lt=Pc(je);if(lt.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-B&&W>=0&&W<=M.height-z&&b.readPixels(D,W,B,z,ue.convert(ut),ue.convert(ke),xe)}finally{re.bindFramebuffer(b.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(M,D,W,B,z,xe,Oe,_e=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Oe!==void 0&&(be=be[Oe]),Array.isArray(be)&&(be=be[0]),be)if(D>=0&&D<=M.width-B&&W>=0&&W<=M.height-z){let Ke=re.getBoundFramebuffer(b.READ_FRAMEBUFFER);re.bindFramebuffer(b.READ_FRAMEBUFFER,be);let je=M.textures[_e],ut=je.format,ke=je.type;M.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+_e);let lt=Pc(je);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Lt),b.bufferData(b.PIXEL_PACK_BUFFER,xe.byteLength,b.STREAM_READ),b.readPixels(D,W,B,z,ue.convert(ut),ue.convert(ke),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(b.READ_FRAMEBUFFER,Ke);let Et=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await xf(b,Et,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Lt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,xe),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(Lt),b.deleteSync(Et),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,W=0){let B=Math.pow(2,-W),z=Math.floor(M.image.width*B),xe=Math.floor(M.image.height*B),Oe=D!==null?D.x:0,_e=D!==null?D.y:0;Fe.setTexture2D(M,0),re.activeTexture(b.TEXTURE0),b.copyTexSubImage2D(b.TEXTURE_2D,W,0,0,Oe,_e,z,xe),re.unbindTexture()},this.copyTextureToTexture=function(M,D,W=null,B=null,z=0,xe=0){let Oe,_e,be,Ke,je,ut,ke,lt,Lt,Et=M.isCompressedTexture?M.mipmaps[xe]:M.image;if(W!==null)Oe=W.max.x-W.min.x,_e=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Ke=W.min.x,je=W.min.y,ut=W.isBox3?W.min.z:0;else{let mt=Math.pow(2,-z);Oe=Math.floor(M.width*mt),_e=Math.floor(M.height*mt),M.isDataArrayTexture?be=Et.depth:M.isData3DTexture?be=Math.floor(Et.depth*mt):be=1,Ke=0,je=0,ut=0}B!==null?(ke=B.x,lt=B.y,Lt=B.z):(ke=0,lt=0,Lt=0);let St=ue.convert(D.format),ii=ue.convert(D.type),Be;D.isData3DTexture?(Fe.setTexture3D(D,0),Be=b.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Fe.setTexture2DArray(D,0),Be=b.TEXTURE_2D_ARRAY):(Fe.setTexture2D(D,0),Be=b.TEXTURE_2D),re.activeTexture(b.TEXTURE0),re.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,D.flipY),re.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),re.pixelStorei(b.UNPACK_ALIGNMENT,D.unpackAlignment);let ui=re.getParameter(b.UNPACK_ROW_LENGTH),gt=re.getParameter(b.UNPACK_IMAGE_HEIGHT),Vn=re.getParameter(b.UNPACK_SKIP_PIXELS),ni=re.getParameter(b.UNPACK_SKIP_ROWS),_s=re.getParameter(b.UNPACK_SKIP_IMAGES);re.pixelStorei(b.UNPACK_ROW_LENGTH,Et.width),re.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Et.height),re.pixelStorei(b.UNPACK_SKIP_PIXELS,Ke),re.pixelStorei(b.UNPACK_SKIP_ROWS,je),re.pixelStorei(b.UNPACK_SKIP_IMAGES,ut);let An=M.isDataArrayTexture||M.isData3DTexture,Wn=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let mt=De.get(M),qt=De.get(D),Zi=De.get(mt.__renderTarget),At=De.get(qt.__renderTarget);re.bindFramebuffer(b.READ_FRAMEBUFFER,Zi.__webglFramebuffer),re.bindFramebuffer(b.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let kt=0;kt<be;kt++)An&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,De.get(M).__webglTexture,z,ut+kt),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,De.get(D).__webglTexture,xe,Lt+kt)),b.blitFramebuffer(Ke,je,Ke+Oe,je+_e,ke,lt,ke+Oe,lt+_e,b.DEPTH_BUFFER_BIT,b.NEAREST);re.bindFramebuffer(b.READ_FRAMEBUFFER,null),re.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||De.has(M)){let mt=De.get(M),qt=De.get(D);re.bindFramebuffer(b.READ_FRAMEBUFFER,O),re.bindFramebuffer(b.DRAW_FRAMEBUFFER,V);for(let Zi=0;Zi<be;Zi++)An?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,mt.__webglTexture,z,ut+Zi):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,mt.__webglTexture,z),Wn?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,qt.__webglTexture,xe,Lt+Zi):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,qt.__webglTexture,xe),z!==0?b.blitFramebuffer(Ke,je,Ke+Oe,je+_e,ke,lt,ke+Oe,lt+_e,b.COLOR_BUFFER_BIT,b.NEAREST):Wn?b.copyTexSubImage3D(Be,xe,ke,lt,Lt+Zi,Ke,je,Oe,_e):b.copyTexSubImage2D(Be,xe,ke,lt,Ke,je,Oe,_e);re.bindFramebuffer(b.READ_FRAMEBUFFER,null),re.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Wn?M.isDataTexture||M.isData3DTexture?b.texSubImage3D(Be,xe,ke,lt,Lt,Oe,_e,be,St,ii,Et.data):D.isCompressedArrayTexture?b.compressedTexSubImage3D(Be,xe,ke,lt,Lt,Et.width,Et.height,be,St,Et.data):b.texSubImage3D(Be,xe,ke,lt,Lt,Oe,_e,be,St,ii,Et):M.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,xe,ke,lt,Oe,_e,St,ii,Et.data):M.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,xe,ke,lt,Et.width,Et.height,St,Et.data):b.texSubImage2D(b.TEXTURE_2D,xe,ke,lt,Oe,_e,St,ii,Et);re.pixelStorei(b.UNPACK_ROW_LENGTH,ui),re.pixelStorei(b.UNPACK_IMAGE_HEIGHT,gt),re.pixelStorei(b.UNPACK_SKIP_PIXELS,Vn),re.pixelStorei(b.UNPACK_SKIP_ROWS,ni),re.pixelStorei(b.UNPACK_SKIP_IMAGES,_s),xe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&b.generateMipmap(Be),re.unbindTexture()},this.initRenderTarget=function(M){De.get(M).__webglFramebuffer===void 0&&Fe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Fe.setTextureCube(M,0):M.isData3DTexture?Fe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Fe.setTexture2DArray(M,0):Fe.setTexture2D(M,0),re.unbindTexture()},this.resetState=function(){$=0,k=0,te=null,re.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var H0=new URLSearchParams(location.search).get("lang"),xp;try{xp=localStorage.lang}catch{}var yi=(H0||xp)=="ar"?"ar":"en",Tt=yi=="ar",ss=["lift","dips","press","pull","wall","squat","ball","push"];var k0={en:{title:"Rami Zahalan: strength has no age",name:["Rami","Zahalan"],role:"Strength coaching, at any age",other:"ع",wall:{sH:"This is a jorn.",s1:"The stone every village pounded its kebbeh in. On feast days, people lifted it to prove they were strong.",s2:"Rami’s job is to get you strong enough to try.",d1:"minutes",d2:"days a week",d3:"“You stay in the bathroom longer than that.” That’s Rami, to anyone who says there’s no time.",d4:"Every day, a little.",cH:"Real people. Real weight.",cP:"Rami’s clients, in the gym. Tap a photo.",mQ:"“My coach, slash son.”",mP:"Rami’s mother lifts in competitions. She stopped for two months and lost her numbers. One training block later, they were all back.",nH:"They were about ninety.",nP:"Nine people lifted weights for eight weeks. On average their strength grew by 174%.",wH:"You have an excuse. Rami has an answer."},notes:[["Later, later.","Three years you’ve been telling me tomorrow."],["Train for two hours, son?","Who said two hours? Thirty minutes, three days a week."],["Thirty minutes?","You stay in the bathroom longer than that."],["And what do I get?","Stronger muscles, stronger bones, and health that lasts."]],pics:{dips:["Dips","Pushing your own body up, with Rami right beside you."],squat:["Squat","Sit down and stand up, with weight. Every chair you own is a squat."],press:["Leg press","Strong legs, for stairs and hills."],ball:["Ball throws","Quick hands, quick feet, and Rami on the other side of the ball."],lift:["Deadlift","Picking something heavy up off the floor, the right way."],push:["Push-ups, with a band","The band carries part of your weight. Rami watches the rest."],wall:["Wall sit","It looks easy. Ask your legs after thirty seconds."],pull:["Pull-ups, with a band","First with help. Then with less help."]},say:["Heavy, isn’t it? Good. That was day one.","Still heavy. Keep walking.","It won’t get lighter. You’ll get stronger."],light:"Easy now.",goals:["get stronger","move more easily","lose weight","compete"],days:["2 days","3 days","4 days"],hurts:["Nothing hurts.","My back hurts.","My knees hurt.","My shoulder hurts.","Something hurts."],msg:(n,e,t,i)=>`Hi Rami, I’m ${n}. I want to ${e}. I can train ${t} a week. ${i} How do we start?`},ar:{title:"رامي زهلان: القوّة ما إلها عمر",name:["رامي","زهلان"],role:"تدريب قوّة، بأي عمر",other:"EN",wall:{sH:"هيدا جرن.",s1:"الحجر يلّي كل ضيعة دقّت فيه الكبّة. وبالأعياد، كانوا يرفعوه ليفرجوا قدّي هنّي قوايا.",s2:"شغلة رامي يقوّيك لتصير فيك تجرّب.",d1:"دقيقة",d2:"إيام بالأسبوع",d3:"«بتقعد بالحمّام أكتر من هيك.» هيدا جواب رامي لكل حدا بيقول ما معو وقت.",d4:"كل يوم شوي",cH:"ناس حقيقيين. وزن حقيقي.",cP:"زباين رامي بالنادي. اكبس عالصورة.",mQ:"«الكوتش تبعي، يعني ابني.»",mP:"إمّ رامي بترفع أوزان ببطولات. وقّفت شهرين وخسرت أرقامها. بعد برنامج تدريب واحد رجعوا كلّهم.",nH:"كان عمرهم حوالي التسعين.",nP:"تسع أشخاص رفعوا أوزان تمن أسابيع. بالمعدّل زادت قوّتهم ١٧٤٪.",wH:"عندك عذر. رامي عندو جواب."},notes:[["بعدين، بعدين.","تلات سنين بتقلّي بكرا."],["إتمرّن ساعتين يا ابني؟","مين قال ساعتين؟ تلاتين دقيقة، تلات إيام بالأسبوع."],["تلاتين دقيقة؟","بتقعد بالحمّام أكتر من هيك."],["وشو بستفيد؟","عضل أقوى، عضم أقوى، وصحّة عالمدى البعيد."]],pics:{dips:["ديبس","بتدفع وزن جسمك لفوق، ورامي حدّك."],squat:["سكوات","قعود ووقوف مع وزن. متل كل كرسي ببيتك."],press:["ليغ برس","إجرين قوية، للدرج والطلعات."],ball:["رمي الطابة","إيدين سريعة، إجرين سريعة، ورامي عالجهة التانية."],lift:["ديدلفت","ترفع شي تقيل عن الأرض، بالطريقة الصح."],push:["بوش أب مع مطّاط","المطّاط بيحمل شوي من وزنك، ورامي بينتبه عالباقي."],wall:["قعدة عالحيط","بيبيّن سهل. اسأل إجريك بعد تلاتين ثانية."],pull:["عقلة مع مطّاط","بالأوّل مع مساعدة. بعدين مع أقلّ."]},say:["تقيل، ما هيك؟ منيح. هيدا كان أوّل يوم.","بعدو تقيل. كمّل مشي.","هوّي ما رح يخفّ. إنت رح تقوى."],light:"صار سهل.",goals:["صير أقوى","إتحرّك أسهل","نزّل وزن","نافس ببطولة"],days:["يومين","٣ إيام","٤ إيام"],hurts:["ما في شي بيوجعني.","ضهري بيوجعني.","ركابي بيوجعوني.","كتفي بيوجعني.","في شي بيوجعني."],msg:(n,e,t,i)=>`مرحبا رامي، عمري ${n}. بدّي ${e}. فيني إتمرّن ${t} بالأسبوع. ${i} كيف منبلّش؟`,dom:{nm:"رامي زهلان",skip:"روح عالرسالة",n1:"الناس",n2:"اسمع رامي",msg:"راسل رامي",try:"جرّب ارفعو",who:"تدريب قوّة، بأي عمر",hint:"كمّل لتحت. الحجر جايي معك.",study:"اقرا الدراسة",l1:"الحجر ما خفّ.",l2:"إنت قويت.",send:"ابعت عالواتساب",fine:"واتساب بيفتح والرسالة مكتوبة. إنت بتكبس إرسال.",fh:"غيّر الكلمات الصفر.",f1:"مرحبا رامي، عمري",f2:". بدّي",f3:". فيني إتمرّن",f4:"بالأسبوع.",h1:"القوّة ما إلها عمر"}}},Dt=k0[yi];var ci=(n=0,e=0,t=0)=>new P(n,e,t),jt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ni=(n,e,t)=>n+(e-n)*t,Ht=(n,e,t)=>(t=jt((t-n)/(e-n)),t*t*(3-2*t)),ht=(n=>()=>(n=n*16807%2147483647)/2147483647)(77),V0="#17120b",_p="#f7b906",Xa="#f4ead4",Jt={tGobo:{value:null},gR:{value:ci(1)},gU:{value:ci(0,1)},gW:{value:new pt},gL:{value:1},sunD:{value:ci(0,1,1)},tm:{value:0},calm4:{value:new pt(0,.9,2.4,.42)}},W0=`
uniform sampler2D tGobo;uniform vec3 gR,gU,sunD;uniform vec4 gW;uniform float gL,tm;varying vec3 vWP;float gSun=1.,gAO=1.;vec2 pUv=vec2(0.);
uniform vec4 calm4;float leafy(){float lk=gL*mix(1.,calm4.w,smoothstep(calm4.z+.5,calm4.z-.4,distance(vWP.x,calm4.x))*smoothstep(calm4.y-.7,calm4.y+.3,vWP.y));vec2 q=vec2(dot(vWP,gR),dot(vWP,gU));float a=texture2D(tGobo,q*.21+gW.xy).r,b=texture2D(tGobo,q*.125+vec2(.37,.11)+gW.zw).r;return mix(1.,mix(.10,1.,a)*mix(.35,1.,b),lk);}`;function Zt(n,e={}){return n.onBeforeCompile=t=>{Object.assign(t.uniforms,Jt,e.u||{}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;uniform float tm;`+(e.vp||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e.v||"")).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wp_=instanceMatrix*wp_;
      #endif
      vWP=(modelMatrix*wp_).xyz;`);let i=t.fragmentShader.replace("#include <common>",`#include <common>
`+W0+(e.fp||""));i=i.replace("#include <lights_fragment_begin>",it.lights_fragment_begin.replace("vDirectionalShadowCoord[ i ] ) : 1.0;","vDirectionalShadowCoord[ i ] )*leafy()*gSun : 1.0;")),i=i.replace("#include <map_fragment>",(e.pre||"")+`
#ifdef USE_MAP
 vec4 sampledDiffuseColor=texture2D(map,vMapUv+pUv);diffuseColor*=sampledDiffuseColor;
#endif
`+(e.map||"")),n.normalMap&&(i=i.replace("#include <normal_fragment_maps>",`vec4 nT=texture2D(normalMap,vNormalMapUv+pUv);vec3 mapN;mapN.xy=(nT.xy*2.-1.)*normalScale;${e.nrm||""}mapN.z=sqrt(max(.04,1.-min(.96,dot(mapN.xy,mapN.xy))));gAO*=nT.z;normal=normalize(tbn*mapN);${e.nrm2||""}`)),i=i.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse*=gAO;reflectedLight.directDiffuse*=mix(1.,gAO,.35);${e.end||""}`),t.fragmentShader=i},n.customProgramCacheKey=()=>(e.key||"k")+(n.normalMap?1:0),n}var Mp=async n=>{let e=window.__im&&await window.__im[n]||Object.assign(new Image,{src:n});try{return await e.decode(),e}catch{return null}},Ui=async(n,e,t)=>{let i=await Mp(n);if(!i)return null;let r=new wt(i);return e&&(r.colorSpace=Bt),t&&(r.wrapS=r.wrapT=qn),r.anisotropy=8,r.needsUpdate=!0,r},cc=async(n,e)=>{let t=await Mp(e);t&&(n.dispose(),n.image=t,n.needsUpdate=!0,await new Promise(i=>setTimeout(i,120)))},X0={head:yi=="ar"?"Kufam":"Gasoek",body:"Alexandria"};function as(n,e,t,i){let r=document.createElement("canvas");r.width=Math.round(n*t),r.height=Math.round(e*t);let o=r.getContext("2d");o.scale(t,t);let s={x:o,w:n,h:e,rtl:Tt,head:(yi=="ar",1),font(l,c="body",f=500){o.font=`${c=="head"?yi=="ar"?900:400:f} ${l*100}px ${X0[c]}`},line(l,c,f,g,{kind:u="body",wt:p=600,col:_=V0,al:E="start",fit:m}={}){o.save(),s.font(g,u,p),o.direction=Tt?"rtl":"ltr",o.textAlign=E,o.fillStyle=_;let d=o.measureText(l).width/100,T=m&&d>m?m/d:1;return o.translate(c,f),o.scale(T/100,T/100),o.fillText(l,0,0),o.restore(),d*T},wrap(l,c,f,g,u,p={}){s.font(g,p.kind||"body",p.wt||600);let _=[],E="";for(let d of l.split(" ")){let T=E?E+" "+d:d;o.measureText(T).width/100>u&&E?(_.push(E),E=d):E=T}_.push(E);let m=g*(p.lh||(p.kind=="head"?1:1.42));return _.forEach((d,T)=>s.line(d,c,f+T*m,g,p)),f+(_.length-1)*m}};i(s);let a=new Fn(r);return a.colorSpace=Bt,a.anisotropy=8,a.channel=1,a}async function Sp({tall:n,low:e,onStep:t=()=>{}}){let i=new Wo,r={},[o,s,a,l,c,f,g,u,p,_,E]=await Promise.all([Ui("img/wall_a.avif",1,1),Ui("img/wall_n.avif",0,1),Ui("img/floor_a.avif",1,1),Ui("img/floor_n.avif",0,1),Ui("img/lime_a.avif",1,1),Ui("img/lime_n.avif",0,1),Ui("img/gobo.avif",0,1),Ui("img/leaf.webp",1),Ui(`img/r_${yi}_${n?"p":"d"}.avif`),Ui("img/paper_n.avif",0,1),Ui("img/rami.avif",1),document.fonts.load("40px Gasoek","A"),document.fonts.load("800 40px Alexandria","A"),...Tt?[document.fonts.load("900 40px Kufam","ع"),document.fonts.load("800 40px Alexandria","ع")]:[]]);if(!o||!s||!p||!g)throw Error("pictures");Jt.tGobo.value=g,t(),r.sharpen=async()=>{e||(await cc(o,"img/wall_a2.avif"),await cc(s,"img/wall_n2.avif"),await cc(f,"img/lime_n2.avif"))};let m=(K,ee,ie=1,oe=1)=>{let fe=new _t(K,ee);return fe.castShadow=!!ie,fe.receiveShadow=!!oe,i.add(fe),fe},d=4,T=3,w=[-9,66],A=3.3,C=(K,ee,ie,oe,fe=1,Ae=1,He=0)=>{let Q=new di(ie,oe,fe,Ae);Q.translate(K+ie/2,ee+oe/2,He);let de=Q.attributes.position,ce=Q.attributes.uv;Q.setAttribute("uv1",ce.clone());for(let Pe=0;Pe<de.count;Pe++)ce.setXY(Pe,de.getX(Pe)/d,de.getY(Pe)/T);return Q},S=n?{w:2.3,h:yi=="ar"?2.3*1240/1200:2.3*1130/1200,x:-1.15,top:3}:yi=="ar"?{w:3.9,h:3.9*1130/2048,x:-2.62,top:2.98}:{w:4.35,h:yi=="ar"?4.35*1130/2048:4.35*760/2048,x:-2.92,top:2.86};S.y=S.top-S.h;let h="{float m1=texture2D(map,vMapUv*.137+.3).g,m2=texture2D(map,vMapUv*vec2(.31,.23)).r;diffuseColor.rgb*=mix(.72,1.30,clamp((m1-.05)*3.4,0.,1.))*mix(.9,1.1,clamp(m2*2.,0.,1.));float gy=smoothstep(.7,0.,vWP.y);diffuseColor.rgb*=mix(vec3(1.),vec3(.62,.56,.50),gy*.75);gAO*=mix(1.,.55,smoothstep(.35,0.,vWP.y));}",y={map:o,normalMap:s,roughness:.93,metalness:0},I=Zt(new Pt(y),{key:"wall",map:h});[[w[0],-.2,S.x-w[0],A+.2],[S.x+S.w,-.2,w[1]-S.x-S.w,A+.2],[S.x,-.2,S.w,S.y+.2],[S.x,S.top,S.w,A-S.top]].forEach(K=>m(C(...K),I));let F=n?.036:.05,G=Zt(new Pt(y),{key:"rel"+e,u:{tR:{value:p},rc:{value:new pt(S.x,S.y,S.w,S.h)},dp:{value:F}},fp:"uniform sampler2D tR;uniform vec4 rc;uniform float dp;float cut=0.;vec3 rS;vec2 rP;float rel(vec2 p){return texture2D(tR,(p-rc.xy)/rc.zw).r;}",pre:`{vec3 V=normalize(vWP-cameraPosition);vec2 dv=V.xy/max(.25,-V.z)*dp;const int N=${e?10:18};float st=1./float(N),k=0.,pd=0.,h=rel(vWP.xy);float ph=h;
      for(int i=0;i<N;i++){if(k>=h)break;pd=k;ph=h;k+=st;h=rel(vWP.xy+dv*k);}
      float a=max(0.,ph-pd),b=max(0.,k-h);float t=k>0.?mix(pd,k,a/max(1e-4,a+b)):0.;rP=vWP.xy+dv*t;pUv=(rP-vWP.xy)/vec2(${d}.,${T}.);rS=texture2D(tR,(rP-rc.xy)/rc.zw).rgb;cut=rS.r;
      vec3 Ld=normalize(sunD);float d0=cut-.03;vec2 ls=Ld.xy/max(.12,Ld.z)*dp*cut;float o=0.;const int M=${e?12:22};float jt=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*.9;
      for(int i=0;i<M;i++){float s=(float(i)+.3+jt)/float(M);o=max(o,(d0*(1.-s)-rel(rP+ls*s))*(9.-4.*s));}gSun=1.-clamp(o,0.,1.);if(Ld.z<0.)gSun=0.;gAO*=mix(1.,rS.g,.9);}`,map:h+"float ww_=texture2D(normalMap,vMapUv*1.9+.4).z*.6+texture2D(normalMap,vMapUv+pUv).z*.4;float lw=smoothstep(.25,.7,cut)*smoothstep(.30,.62,ww_);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.98,.90,.72),diffuseColor.rgb*1.6,.20),lw*.92);diffuseColor.rgb*=mix(1.,1.16,rS.b*(1.-cut));",nrm:"{vec2 e=vec2(.0032,0.);vec2 g=vec2(rel(rP+e.xy)-rel(rP-e.xy),rel(rP+e.yx)-rel(rP-e.yx))*dp/(2.*e.x);mapN.xy=mapN.xy*mix(1.,.55,cut)+clamp(g,-1.6,1.6)*.62;}"});m(C(S.x,S.y,S.w,S.h),G);let N=Zt(new Pt({map:c,normalMap:f,roughness:.9}),{key:"lime"}),O=(K,ee,ie,oe,fe,Ae,He=N,Q=1)=>{let de=new Ii(K,ee,ie),ce=de.attributes.position,Pe=de.attributes.normal,Ie=de.attributes.uv;for(let b=0;b<ce.count;b++){let Me=Math.abs(Pe.getX(b)),ve=Math.abs(Pe.getY(b));Ie.setXY(b,((Me>.5?ce.getZ(b):ce.getX(b))+oe)*Q,((ve>.5?ce.getZ(b):ce.getY(b))+fe)*Q)}let ge=m(de,He);return ge.position.set(oe,fe,Ae),ge};{let K=[];for(let ie=0;ie<62;ie++){let oe=1.195+ht()*.02,fe=O(oe,.13,.5,w[0]+.6+ie*1.22,A+.06+ht()*.012,0);fe.rotation.z=(ht()-.5)*.012}}let V=Zt(new Pt({map:a,normalMap:l,roughness:.95}),{key:"floor",map:"{float m1=texture2D(map,vMapUv*.17+.2).g;diffuseColor.rgb*=mix(.75,1.25,clamp((m1-.08)*3.,0.,1.));gAO*=mix(1.,.45,smoothstep(.55,0.,vWP.z));}"});{let K=new di(75,14);K.rotateX(-Math.PI/2),K.translate(28.5,0,7);let ee=K.attributes.position,ie=K.attributes.uv;for(let oe=0;oe<ee.count;oe++)ie.setXY(oe,ee.getX(oe)/3,-ee.getZ(oe)/3);m(K,V,0)}let $=(K,ee,ie)=>{let oe=Math.sin(K*127.1+ee*311.7+ie*74.7)*43758.5453;return oe-Math.floor(oe)},k=(K,ee,ie)=>{let oe=Math.floor(K),fe=Math.floor(ee),Ae=Math.floor(ie),He=K-oe,Q=ee-fe,de=ie-Ae,ce=Me=>Me*Me*(3-2*Me),Pe=ce(He),Ie=ce(Q),ge=ce(de),b=(Me,ve,Ne)=>Me+(ve-Me)*Ne;return b(b(b($(oe,fe,Ae),$(oe+1,fe,Ae),Pe),b($(oe,fe+1,Ae),$(oe+1,fe+1,Ae),Pe),Ie),b(b($(oe,fe,Ae+1),$(oe+1,fe,Ae+1),Pe),b($(oe,fe+1,Ae+1),$(oe+1,fe+1,Ae+1),Pe),Ie),ge)-.5};function te(){let K=[[0,0],[.19,0],[.235,.012],[.262,.05],[.288,.13],[.306,.22],[.316,.31],[.32,.385],[.316,.425],[.3,.446],[.276,.45],[.254,.44],[.24,.415],[.228,.36],[.205,.28],[.165,.2],[.105,.145],[.045,.125],[0,.122]].map(Ie=>new le(...Ie)),ee=new Yr(K.slice(1,-1)),ie=150,oe=132,fe=[],Ae=[],He=[],Q=[];for(let Ie=0;Ie<=oe;Ie++){let ge=Ie/oe,b=ge<.04?new le(Ni(0,.19,ge/.04),0):ge>.97?new le(Ni(.045,0,(ge-.97)/.03),.124):ee.getPoint((ge-.04)/.93),Me=Ie<oe*.56;for(let ve=0;ve<=ie;ve++){let Ne=ve/ie*Math.PI*2,re=b.x,Qe=b.y;if(Me&&Qe>.2){let R=Math.pow(Math.max(0,Math.cos(Ne*2)),14)*Ht(.235,.275,Qe)*(1-Ht(.375,.4,Qe));re+=R*.075}let De=Math.cos(Ne),Fe=Math.sin(Ne),v=1+.018*Math.cos(Ne*3+1)+.012*Math.cos(Ne*5);re*=v;let x=De*re,U=Fe*re,ne=k(x*9+4,Qe*9,U*9),J=k(x*26,Qe*26+7,U*26),he=k(x*60,Qe*60,U*60),pe=ne*.02+J*.01+he*.004,Z=k(De*5+9,3,Fe*5)>.3&&Qe>.41?-.007:0;x+=De*pe*(re>.02?1:0),U+=Fe*pe*(re>.02?1:0),Qe+=(Qe>.4?pe*.7:0)+Z,fe.push(x,Qe,U),Ae.push(ve/ie*2,Ie/oe*1.25);let q=Me?0:Ht(.44,.13,b.y),me=Me?Ht(.1,0,Qe)*.6:0,Le=1-q*.72-me*.4;He.push(Le*(1-q*.05),Le*(1-q*.1),Le*(1-q*.2))}}for(let Ie=0;Ie<oe;Ie++)for(let ge=0;ge<ie;ge++){let b=Ie*(ie+1)+ge,Me=b+ie+1;Q.push(b,Me,b+1,Me,Me+1,b+1)}let de=5;{let Ie=fe.length/3;for(let ge=0;ge<=de;ge++)for(let b=0;b<=ie;b++){let Me=(ge*(ie+1)+b)*3;fe.push(fe[Me],fe[Me+1],fe[Me+2]),Ae.push(fe[Me]*1.6+.3,fe[Me+2]*1.6+.2),He.push(.62,.6,.56)}Q.length=0;for(let ge=de;ge<oe;ge++)for(let b=0;b<ie;b++){let Me=ge*(ie+1)+b,ve=Me+ie+1;Q.push(Me,ve,Me+1,ve,ve+1,Me+1)}for(let ge=0;ge<de;ge++)for(let b=0;b<ie;b++){let Me=Ie+ge*(ie+1)+b,ve=Me+ie+1;Q.push(Me,ve,Me+1,ve,ve+1,Me+1)}}let ce=new yt;ce.setAttribute("position",new ft(fe,3)),ce.setAttribute("uv",new ft(Ae,2)),ce.setAttribute("color",new ft(He,3)),ce.setIndex(Q),ce.computeVertexNormals();let Pe=ce.attributes.normal;for(let Ie=0;Ie<=oe;Ie++){let ge=Ie*(ie+1),b=ge+ie,Me=ci(Pe.getX(ge)+Pe.getX(b),Pe.getY(ge)+Pe.getY(b),Pe.getZ(ge)+Pe.getZ(b)).normalize();Pe.setXYZ(ge,Me.x,Me.y,Me.z),Pe.setXYZ(b,Me.x,Me.y,Me.z)}return ce}let X=Zt(new Pt({map:c,normalMap:f,normalScale:new le(1.25,1.25),roughness:.86,vertexColors:!0}),{key:"jorn"});r.stone=new Dn;let j=new _t(te(),X);j.castShadow=j.receiveShadow=!0,r.stone.add(j),r.stone.scale.setScalar(1.22),i.add(r.stone);{let K=document.createElement("canvas");K.width=K.height=128;let ee=K.getContext("2d"),ie=ee.createRadialGradient(64,64,18,64,64,64);ie.addColorStop(0,"rgba(12,7,2,.92)"),ie.addColorStop(.45,"rgba(12,7,2,.6)"),ie.addColorStop(1,"rgba(12,7,2,0)"),ee.fillStyle=ie,ee.fillRect(0,0,128,128),r.blob=new _t(new di(1.15,1.15).rotateX(-Math.PI/2),new Nn({map:new Fn(K),transparent:!0,depthWrite:!1})),r.blob.position.y=.008,i.add(r.blob)}t();{let K=e?520:900,ee=new di(.2,.2,2,2),ie=ee.attributes.position;ee.translate(0,.07,0);for(let de=0;de<ie.count;de++)ie.setZ(de,-Math.abs(ie.getX(de))*.32-ie.getY(de)*ie.getY(de)*.9);let oe=Zt(new Pt({map:u,alphaTest:.5,side:Vt,roughness:.62}),{key:"leaf",v:"{float ph=instanceMatrix[3].x*3.+instanceMatrix[3].y*5.;transformed.z+=sin(tm*1.6+ph)*.012;transformed.x+=sin(tm*1.1+ph*1.7)*.008;}",end:"{float b=max(0.,-dot(normal,normalize((viewMatrix*vec4(sunD,0.)).xyz)));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.5,1.35,.4)*b*.9*gSun;}"}),fe=new Qo(ee,oe,K),Ae=new vt,He=new We;fe.castShadow=!0,fe.receiveShadow=!0,fe.frustumCulled=!1;let Q=n?[[-1.7,.5],[1.75,.5],[5.2,.5],[9.1,.7],[13.7,.8],[17.6,.8],[20.4,.8],[26.6,.8],[30.5,.5],[34.5,.6],[39.4,.9],[43.6,.8]]:[[-3.75,.8],[1.5,.3,.42],[3.75,.55],[10.55,.6],[18.1,.8],[23.1,.4,.55],[32.2,1],[38.4,.55],[45,.55],[52.2,.9],[58.4,1.2]];for(let de=0;de<K;de++){let[ce,Pe,Ie=1]=Q[de%Q.length],ge=(ht()+ht()+ht())/1.5-1,b=ce+ge*Pe*1.3,Me=Math.pow(ht(),1.9)*(1-Math.abs(ge)*.7)*Ie*(.35+.75*Ht(-1,1,Math.sin(b*6.1+ce)));Ae.position.set(b,A+.24-Me*1.05,.2+ht()*.22+(1-Me)*.06),Ae.rotation.set(-.5+ht()*.9,(ht()-.5)*1.5,Math.PI+(ht()-.5)*1.7,"YXZ"),Ae.scale.setScalar(.6+ht()*.75),Ae.updateMatrix(),fe.setMatrixAt(de,Ae.matrix);let ve=.75+ht()*.6;fe.setColorAt(de,He.setRGB(ve*(.95+ht()*.35),ve,ve*.8))}i.add(fe)}let we=e?300:n?420:380,Re=K=>Zt(new Pt({map:K,normalMap:s,roughness:.9,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{key:"paint",nrm2:"float wr=texture2D(normalMap,vNormalMapUv*2.7+.13).z;diffuseColor.a*=smoothstep(.30,.52,nT.z)*smoothstep(.26,.50,wr+.06)*.97;"}),ot=(K,ee,ie,oe,fe,Ae=0)=>{let He=as(ie,oe,we,fe),Q=Re(He);Ae&&(Q.emissive.set("#fff"),Q.emissiveMap=He,Q.emissiveIntensity=Ae);let de=m(C(K,ee,ie,oe,1,1,.004),Q,0);return de.renderOrder=2,de},H=(K,ee=.04)=>Tt?K.w-ee:ee,Ge=.125,Ue=Dt.wall,Ye=r.X=n?{hero:0,poster:3.4,story:6.9,days:11.2,line:15.4,mum:28.6,ninety:32.4,win:36.6,last:42}:{hero:0,story:7.3,days:14.4,line:20.6,mum:35.2,ninety:41.6,win:48.4,last:56};{let ie=as(1.42,1.98,e?420:620,Q=>{let de=Q.x;de.fillStyle=_p,de.fillRect(0,0,1.42,1.98);let ce=de.createLinearGradient(0,1.98*.45,0,1.98);ce.addColorStop(0,"rgba(190,110,0,0)"),ce.addColorStop(1,"rgba(190,110,0,.28)"),de.fillStyle=ce,de.fillRect(0,0,1.42,1.98);let Pe=Dt.name;if(Q.line(Pe[0],.71,yi=="ar"?.42:.43,.4,{kind:"head",al:"center",fit:1.26}),E){let b=1.5478*E.image.height/E.image.width;de.drawImage(E.image,-.06390000000000007,1.98-b,1.5478,b)}let Ie=de.createLinearGradient(0,1.98*.74,0,1.98);Ie.addColorStop(0,"rgba(15,11,6,0)"),Ie.addColorStop(.7,"rgba(15,11,6,.88)"),de.fillStyle=Ie,de.fillRect(0,1.4652,1.42,.5148),Q.line(Pe[1],.71,1.71,.235,{kind:"head",col:_p,al:"center",fit:1.22}),Q.line(Dt.role,.71,1.8699999999999999,.082,{col:Xa,wt:500,al:"center",fit:1.26})}),oe=new di(1.42,1.98,14,18),fe=oe.attributes.position,Ae=oe.attributes.uv;oe.setAttribute("uv1",Ae.clone());for(let Q=0;Q<fe.count;Q++){let de=Math.abs(fe.getX(Q))/1.42*2,ce=fe.getY(Q)/1.98*2,Pe=Math.pow(jt(de*.55+Math.abs(ce)*.55-.62)/.48,2);fe.setZ(Q,.012+Pe*(ce>0?.085:.03)*(fe.getX(Q)>0?1:.5)),Ae.setXY(Q,Ae.getX(Q)*1.3,Ae.getY(Q)*1.8)}oe.computeVertexNormals();let He=m(oe,Zt(new Pt({map:ie,normalMap:_,normalScale:new le(.55,.55),roughness:.78}),{key:"poster"}));He.position.set(n?Ye.poster:2.36,n?1.82:1.93,0),He.rotation.z=-.018,r.poster=He}{let K=n?2.2:3.3;ot(Ye.story-(n?1.1:Tt?.15:2.95),n?.72:.8,K,n?2.28:2.1,ee=>{let ie=ee.wrap(Ue.sH,H(ee),.4,n?.4:.5,K-.08,{kind:"head"});ie=ee.wrap(Ue.s1,H(ee),ie+.3,Ge,K-.1),ee.wrap(Ue.s2,H(ee),ie+.3,Ge,K-.1,{wt:800})})}{let K=new Aa([[0,0],[.05,0],[.074,.03],[.08,.09],[.07,.16],[.036,.22],[.026,.36],[.024,.56],[.03,.66],[.026,.71],[0,.72]].map(oe=>new le(...oe)),22),ee=Zt(new Pt({color:"#7a4a22",roughness:.6}),{key:"wood",pre:"diffuseColor.rgb*=.75+.5*fract(sin(floor(vWP.y*0.+atan(vWP.z-.12,vWP.x)*9.))*43.7)*.25;"}),ie=m(K,ee);ie.scale.setScalar(1.25),ie.position.set(Ye.story+(n?.92:Tt?-2.3:2.35),0,.34),ie.rotation.set(-.3,0,.1)}{let K=n?2.25:2.95,ee=Ye.days-(n?1.12:Tt?-.38:3.28);ot(ee,n?1.4:.5,K,n?1.66:2.5,ie=>{let oe=n?.66:.92,fe=ie.line(Tt?"٣٠":"30",H(ie),.72*oe,.86*oe,{kind:"head"}),Ae=Tt?-1:1;ie.line(Ue.d1,H(ie)+Ae*(fe+.09),.74*oe,.19*oe,{wt:800,fit:K-fe-.2}),fe=ie.line(Tt?"٣":"3",H(ie),1.5*oe,.86*oe,{kind:"head"}),ie.line(Ue.d2,H(ie)+Ae*(fe+.09),1.5*oe,.19*oe,{wt:800,fit:K-fe-.2}),ie.wrap(Ue.d3,H(ie),1.5*oe+(n?.24:.3),n?.115:Ge,n?K-.1:2.42)})}{let K=document.createElement("canvas");K.width=256,K.height=256;let ee=K.getContext("2d");for(let ce=0;ce<4;ce++){ee.save(),ee.translate(ce*64+32,128);for(let Pe=0;Pe<900;Pe++){let Ie=ht()*2-1,ge=(9+4*Math.sin(ce*2+Ie*3))*(1-Math.pow(Math.abs(Ie),7));ee.fillStyle=`rgba(20,15,9,${.25+ht()*.5})`,ee.fillRect((ht()*2-1)*ge+Ie*(ce-1.5)*3,Ie*118,2+ht()*3,3+ht()*9)}ee.restore()}let ie=new Fn(K);ie.colorSpace=Bt,r.marks=[];let oe=4,fe=n?.56:.62,Ae=n?.37:.56,He=Ye.days+(n?-1.02:Tt?-3.2:.82),Q=n?1.24:2.62;for(let ce=0;ce<36;ce++){let Pe=Math.floor(ce/3),Ie=n?.27:.4,ge=new di(.085,Ie);ge.translate(0,-Ie/2,0);let b=ge.attributes.uv,Me=Math.floor(ht()*4);for(let Ne=0;Ne<4;Ne++)b.setX(Ne,(b.getX(Ne)+Me)/4);let ve=new _t(ge,r.marks[0]?.material||Zt(new Pt({map:ie,transparent:!0,depthWrite:!1,roughness:1}),{key:"mark"}));ve.receiveShadow=!0,ve.renderOrder=3,ve.position.set(He+Pe%oe*fe+ce%3*.125+ht()*.015,Q-Math.floor(Pe/oe)*Ae+ht()*.03,.005),ve.rotation.z=(ht()-.5)*.16,ve.scale.y=.001,i.add(ve),r.marks.push(ve)}let de=2.62;n||ot(Ye.days+(Tt?-3.28:.74),.46,de,.62,ce=>{ce.line(Ue.d4,H(ce),.3,.25,{kind:"head",fit:de-.1})})}{let K=n?1.75:3.1;ot(Ye.line-(n?.87:1.55),n?1:.95,K,n?1.85:1.75,ge=>{let b=ge.wrap(Ue.cH,H(ge),.4,n?.32:.41,K-.04,{kind:"head"});ge.wrap(Ue.cP,H(ge),b+.3,n?.1:Ge,K-.1)});let ee=n?.98:1.06,ie=Ye.line+(n?1.62:2.35),oe=8,fe=ie+ee*oe-.1,Ae=2.52,He=.62;r.lineX=[ie+ee*.4,ie+ee*(oe-.9)];let Q=ge=>{let b=(ge-ie+.4)/(fe-ie+.8)*2-1;return Ae-.16*(1-b*b)},de=new Xr([...Array(17)].map((ge,b)=>{let Me=ie-.4+(fe-ie+.8)*b/16;return ci(Me,Q(Me),He)}));m(new wa(de,90,.007,6),Zt(new Pt({color:"#d9cdb4",roughness:1}),{key:"plain"}));let ce=Zt(new Pt({color:"#8a5f36",roughness:.8}),{key:"plain"}),Pe=Zt(new Pt({color:"#d8a65c",roughness:.7}),{key:"plain"});[ie-.42,fe+.42].forEach((ge,b)=>{let Me=m(new _a(.032,.042,2.95,10),ce);Me.position.set(ge,1.45,He),Me.rotation.z=b?-.03:.03}),r.photos=[];let Ie=new Ii(.02,.085,.035);for(let ge=0;ge<oe;ge++){let ve=new di(.8,.995,8,10);ve.translate(0,-.995/2+.02,0);let Ne=new Dn,re=ie+ee*(ge+.42);Ne.position.set(re,Q(re)-.01,He);let Qe={value:0},De=Zt(new Pt({color:"#cfc6b4",roughness:.55,side:Vt}),{key:"photo",u:{be:Qe},vp:"uniform float be;",v:"{float v=clamp(-position.y,0.,1.);transformed.z+=be*v*v+cos(position.x*3.4)*.035*(.4+v)-.03+sin(position.x*9.+v*4.+tm*2.)*.004*v;}"}),Fe=new _t(ve,De);Fe.castShadow=Fe.receiveShadow=!0,Ne.add(Fe);for(let v of[-1,1]){let x=new _t(Ie,Pe);x.position.set(v*.8*.36,0,0),x.rotation.z=(ht()-.5)*.2,x.castShadow=!0,Ne.add(x)}Ne.rotation.z=(ht()-.5)*.03,i.add(Ne),r.photos.push({g:Ne,m:De,be:Qe,a:0,v:0,ph:ht()*9,i:ge})}r.loadPhotos=async ge=>{let b=ge.map(Me=>Ui(`img/s_${Me}.avif`,1));for(let Me of r.photos){let ve=await b[Me.i];if(!ve)continue;let Ne=document.createElement("canvas"),re=e?.6:1;Ne.width=780*re,Ne.height=970*re;let Qe=Ne.getContext("2d");Qe.scale(re,re),Qe.fillStyle="#f6f1e6",Qe.fillRect(0,0,780,970);let De=728,Fe=906,v=Math.max(De/ve.image.width,Fe/ve.image.height);Qe.beginPath(),Qe.rect(26,26,De,918),Qe.clip(),Qe.drawImage(ve.image,26+(De-ve.image.width*v)/2,26+(918-ve.image.height*v)/2,ve.image.width*v,ve.image.height*v);let x=new Fn(Ne);x.colorSpace=Bt,x.anisotropy=8,Me.m.map=x,Me.m.color.set("#fff"),Me.m.emissive.set("#fff"),Me.m.emissiveMap=x,Me.m.emissiveIntensity=.3,Me.m.needsUpdate=!0,ve.dispose(),await new Promise(requestAnimationFrame)}}}{let K=n?1.55:1.95,ee=K*1109/1200,ie=Ye.mum+(n?0:Tt?1.55:-1.55),oe=n?2.3:1.88,fe=Zt(new Pt({color:"#b9ad98",roughness:.45}),{key:"plain"});m(new di(K,ee),fe).position.set(ie,oe,.045);let He=Zt(new Pt({color:"#3a2413",roughness:.5}),{key:"plain"}),Q=.055;[[K+Q*2,Q,0,ee/2+Q/2],[K+Q*2,Q,0,-ee/2-Q/2],[Q,ee,-K/2-Q/2,0],[Q,ee,K/2+Q/2,0]].forEach(([ce,Pe,Ie,ge])=>{m(new Ii(ce,Pe,.075),He).position.set(ie+Ie,oe+ge,.037)}),r.loadMum=async()=>{let ce=await Ui("img/mom.avif",1);ce&&(fe.map=ce,fe.color.set("#fff"),fe.emissive.set("#fff"),fe.emissiveMap=ce,fe.emissiveIntensity=.28,fe.needsUpdate=!0)};let de=n?2.2:2.9;ot(Ye.mum+(n?-1.1:Tt?-2.75:-.25),n?.02:.8,de,n?1.44:2.05,ce=>{let Pe=ce.wrap(Ue.mQ,H(ce),n?.25:.44,n?.235:.46,de-.08,{kind:"head"});ce.wrap(Ue.mP,H(ce),Pe+(n?.2:.32),n?.105:Ge,de-.1)})}{let K=n?2.25:5.4;r.ninety=ci(Ye.ninety,n?1.1:.98,.02),ot(Ye.ninety-K/2,n?.8:.85,K,2.15,ee=>{if(n){ee.line(Tt?"١٧٤٪":"+174%",K/2,.72,.86,{kind:"head",al:"center",fit:K-.2});let ie=ee.wrap(Ue.nH,H(ee),1.1,.23,K-.08,{kind:"head"});ee.wrap(Ue.nP,H(ee),ie+.22,.11,K-.1)}else ee.line(Tt?"١٧٤٪":"+174%",H(ee),.98,1.22,{kind:"head",fit:K-.1}),ee.line(Ue.nH,H(ee),1.45,.33,{kind:"head",fit:K-.1}),ee.wrap(Ue.nP,H(ee),1.74,Ge,4.1)})}{let K=n?.82:.98,ee=n?1:1.28,ie=n?1.16:1.5,oe=Zt(new Pt({color:"#2c93b8",roughness:.62}),{key:"blue",pre:"diffuseColor.rgb*=.8+.35*fract(sin(floor(vWP.x*160.)*12.98)*437.5)*step(.35,fract(vWP.y*1.7+sin(vWP.x*30.)*.1));"});r.win=[],ot(Ye.win-(n?1.12:2.9),n?2.62:2.48,n?2.25:5.8,.72,He=>{n?He.wrap(Ue.wH,H(He),.22,.215,He.w-.06,{kind:"head",col:Xa}):He.line(Ue.wH,H(He),.45,.36,{kind:"head",fit:He.w-.1,col:Xa})},.38);let fe=()=>{let He=[],Q=K/2-.012,de=ee,ce=(Ne,re,Qe,De,Fe,v,x=0)=>{let U=new Ii(Ne,re,Qe);U.rotateX(x),U.translate(De,Fe,v),He.push(U)};ce(.06,de,.035,.03,0,0),ce(.06,de,.035,Q-.03,0,0),ce(Q,.07,.035,Q/2,de/2-.035,0),ce(Q,.07,.035,Q/2,-de/2+.035,0),ce(Q,.06,.035,Q/2,0,0);let Pe=9;for(let Ne of[-1,1])for(let re=0;re<Pe;re++)ce(Q-.11,.052,.01,Q/2,Ne*(.055+(re+.5)*((de/2-.12)/Pe)),0,-.62);let Ie=[],ge=[],b=[],Me=0;He.forEach(Ne=>{Ie.push(...Ne.attributes.position.array),ge.push(...Ne.attributes.normal.array),Ne.index.array.forEach(re=>b.push(re+Me)),Me+=Ne.attributes.position.count});let ve=new yt;return ve.setAttribute("position",new ft(Ie,3)),ve.setAttribute("normal",new ft(ge,3)),ve.setIndex(b),ve},Ae=fe();Dt.notes.forEach(([He,Q],de)=>{let ce=Tt&&!n?3-de:de,Pe=Ye.win+(n?((Tt?1-de%2:de%2)-.5)*ie:(ce-1.5)*ie),Ie=n?de<2?1.98:.72:1.55,ge=new _t(new di(K,ee),new Nn({color:"#0d0905",toneMapped:!0}));ge.position.set(Pe,Ie,.006),i.add(ge);let b=as(K,ee,e?420:560,v=>{let x=v.x.createRadialGradient(K/2,ee*.4,.05,K/2,ee*.5,ee*.8);x.addColorStop(0,"#ffd45a"),x.addColorStop(1,"#e79a00"),v.x.fillStyle=x,v.x.fillRect(0,0,K,ee);let U=n?.098:.118;v.wrap(Q,Tt?K-.09:.09,.24,U,K-.17,{wt:800,lh:1.32})});b.channel=0,ge.material.map=r.glowT||(r.glowT=as(K,ee,60,v=>{let x=v.x.createLinearGradient(0,0,0,ee);x.addColorStop(0,"#ffcf4d"),x.addColorStop(1,"#ee9f05"),v.x.fillStyle=x,v.x.fillRect(0,0,K,ee)})),r.glowT.channel=0,O(K+.3,.15,.16,Pe,Ie+ee/2+.075,.06),O(K+.24,.09,.24,Pe,Ie-ee/2-.045,.1);for(let v of[-1,1])O(.1,ee,.11,Pe+v*(K/2+.05),Ie,.045);let Me=[-1,1].map(v=>{let x=new Dn,U=new _t(Ae,oe);return U.castShadow=U.receiveShadow=!0,v>0&&(U.scale.x=-1),x.position.set(Pe+v*K/2,Ie,.085),x.add(U),i.add(x),x});oe.side!==Vt&&(oe.side=Vt);let ve=K*.86,Ne=n?.42:.5,re=n?.098:.116,Qe=as(ve,Ne,e?420:560,v=>{v.x.fillStyle=Xa,v.x.fillRect(0,0,ve,Ne),v.font(re,"body",800);let x=ve-.08,U=1,ne="";for(let J of He.split(" ")){let he=ne?ne+" "+J:J;v.x.measureText(he).width/100>x&&ne?(U++,ne=J):ne=he}v.wrap(He,ve/2,Ne/2+re*.34-(U-1)*re*.625,re,x,{wt:800,al:"center",lh:1.25})});Qe.channel=0;let De=new _t(new di(ve,Ne),Zt(new Pt({map:Qe,emissive:"#ffffff",emissiveMap:Qe,emissiveIntensity:.22,roughness:.9,side:Vt}),{key:"plain"}));De.castShadow=De.receiveShadow=!0;let Fe=new Dn;Fe.position.set(Pe,Ie+.12,.118),Fe.rotation.z=[.035,-.03,.025,-.04][de],Fe.add(De),i.add(Fe),r.win.push({x:Pe,y:Ie,w:K,h:ee,inside:ge,it:b,lv:Me,note:Fe,o:0,v:0,on:0,i:de})})}let Ce={a:{value:new We},b:{value:new We},sd:{value:ci()},sc:{value:new We},tm:Jt.tm,gl:{value:1}};r.sky=new _t(new ba(90,32,20),new Qt({side:bt,depthWrite:!1,uniforms:Ce,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,sd,sc;uniform float tm,gl;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,k=.5;for(int i=0;i<5;i++){s+=k*n(p);p=p*2.07+3.1;k*=.5;}return s;}
    void main(){vec3 v=normalize(d);float e=clamp(v.y,0.,1.);vec3 c=mix(b,a,pow(e,.55));vec2 q=v.xz/(.18+max(0.,v.y))*1.25;float cl=smoothstep(.52,.86,fb(q*vec2(.8,1.6)+vec2(tm*.006,0.)))*smoothstep(.02,.3,v.y)*.55;float s=max(0.,dot(v,normalize(sd)));c=mix(c,mix(vec3(1.),sc,.25)*1.05,cl);c+=sc*(pow(s,1800.)*14.+pow(s,150.)*.55+pow(s,14.)*.07)*gl;gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`})),r.sky.renderOrder=-5,r.sky.frustumCulled=!1,i.add(r.sky),r.skyU=Ce;{let ee=new yt;ee.setAttribute("position",new ai(new Float32Array(480),3)),ee.setAttribute("a",new ai(new Float32Array(320),2)),r.dust=new jo(ee,new Qt({transparent:!0,depthWrite:!1,uniforms:{px:{value:1},col:{value:new We("#e8cf9f")}},vertexShader:"attribute vec2 a;varying float o;uniform float px;void main(){o=a.x;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=a.y*px/-m.z;}",fragmentShader:"varying float o;uniform vec3 col;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(col,smoothstep(1.,.0,d)*o);}"})),r.dust.frustumCulled=!1,r.dust.renderOrder=6,i.add(r.dust),r.dp=[...Array(160)].map(()=>({l:0}));let ie=0;r.puff=(oe,fe,Ae=1)=>{for(let He=0;He<70*Ae;He++){let Q=r.dp[ie++%160],de=ht()*6.283,ce=(.5+ht())*Ae;Object.assign(Q,{x:oe+Math.cos(de)*.34,y:.02+ht()*.03,z:fe+Math.sin(de)*.34,vx:Math.cos(de)*ce*1.1,vy:(.12+ht()*.5)*Ae,vz:Math.sin(de)*ce*.8,l:1,d:.5+ht()*.8,r:.08+ht()*.22})}},r.trickle=(oe,fe,Ae)=>{let He=r.dp[ie++%160];Object.assign(He,{x:oe+(ht()-.5)*.5,y:fe,z:Ae+(ht()-.5)*.5,vx:(ht()-.5)*.1,vy:-.5-ht(),vz:0,l:.8,d:.7,r:.03+ht()*.1})},r.stepDust=oe=>{let fe=ee.attributes.position.array,Ae=ee.attributes.a.array,He=0;r.dp.forEach((Q,de)=>{if(Q.l>0){He=1;let ce=Math.exp(-3.4*oe);Q.vx*=ce,Q.vz*=ce,Q.vy=Q.vy*ce-.1*oe,Q.x+=Q.vx*oe,Q.y=Math.max(.01,Q.y+Q.vy*oe),Q.z+=Q.vz*oe,Q.l-=oe*Q.d}fe[de*3]=Q.x||0,fe[de*3+1]=Q.y||-9,fe[de*3+2]=Q.z||0,Ae[de*2]=Q.l>0?Q.l*Q.l*.34:0,Ae[de*2+1]=Q.l>0?Q.r*(1.7-Q.l*.7):0}),ee.attributes.position.needsUpdate=ee.attributes.a.needsUpdate=!0,r.dust.visible=!!He}}r.sun=new ts("#fff",4),r.sun.castShadow=!0;let et=r.sun.shadow;et.mapSize.set(e?1024:2048,e?1024:2048),et.bias=-6e-4,et.normalBias=.012,et.radius=2.2;let Mt=n?3.1:4.6;return Object.assign(et.camera,{left:-Mt,right:Mt,top:Mt,bottom:-Mt,near:.5,far:24}),i.add(r.sun,r.sun.target),r.hemi=new es("#9cc4ff","#c98f4a",1),i.add(r.hemi),r.scene=i,r.TOP=A,r}var Ze=n=>document.getElementById(n),hi=document.documentElement,l2=new URLSearchParams(location.search),Ei=matchMedia("(prefers-reduced-motion:reduce)").matches,qi=innerWidth,Ut=innerHeight,gi=qi/Ut<1,Y0=gi,us=Math.min(screen.width,screen.height)<600||matchMedia("(pointer:coarse)").matches,Yi=n=>new We(n),ds=Math.PI/180,Tn={sun:"#ffe2b0",I:5.2,hs:"#a9c8f2",hg:"#d39a55",hI:1.25,a:"#2d6fc4",b:"#8fc4ee",leaf:1},qa={...Tn,sun:"#fff0d2",I:5.4,a:"#2767bd",leaf:.55},Ya={...Tn,sun:"#ffc27a",I:5,hs:"#93a6d8",hg:"#c9803c",hI:1,a:"#4d78b8",b:"#f6cf98",leaf:.55},vp={sun:"#ffc79a",I:1.7,hs:"#a9bdf2",hg:"#8f86a0",hI:2,a:"#2f4f98",b:"#c7a6b4",leaf:.5},K0={sun:"#ffcf87",I:4.6,hs:"#a9c6ff",hg:"#d79a5e",hI:1.15,a:"#1f5fb4",b:"#ffd9a0",leaf:.6},sn,tl;var Je;function Z0(n){let e=[],t=(r,o,s,a)=>{let l=(e.length?e[e.length-1].p1:0)+o;e.push({k:r,p0:l,p1:l+s,oy:0,ox:0,z:1.55,...a})};gi?(t("hero",0,.3,{x:0,y:1.42,w:2.5,h:3.4,sx:0,z:1.05,az:-48,el:42,...Tn}),t("poster",.8,.25,{x:n.poster,y:1.6,w:1.95,h:3.2,sx:.35,z:.8,az:-42,el:44,...Tn}),t("story",.85,.4,{x:n.story,y:1.5,w:2.45,h:3.4,sx:.25,z:.9,az:-36,el:46,...Tn}),t("days",.9,2.6,{x:n.days,y:1.45,w:2.5,h:3.5,sx:.1,z:1.95,az:-60,el:30,...Tn}),t("line",.85,.2,{x:n.line,y:1.72,w:2,h:3,sx:.3,z:.75,az:22,el:47,...qa}),t("line2",2.4,.15,{x:24,y:1.72,w:2,h:3,sx:0,z:.9,az:32,el:44,...qa}),t("mum",.9,.4,{x:n.mum,y:1.55,w:2.4,h:3.5,sx:.3,z:2.1,az:55,el:26,...Ya}),t("ninety",.85,.4,{x:n.ninety,y:1.6,w:2.45,h:3.5,sx:.5,z:1,az:62,el:20,...Ya,sun:"#ffb468"}),t("win",.85,.7,{x:n.win,y:1.5,w:2.5,h:3.6,sx:.75,z:1.4,az:72,el:10,...vp})):(t("hero",0,.35,{x:0,y:1.63,w:6.9,h:4,sx:-.15,az:-52,el:40,...Tn}),t("story",1.15,.45,{x:n.story,y:1.6,w:6.7,h:3.9,sx:Tt?-1.7:1.45,az:-40,el:46,...Tn}),t("days",1.05,2.9,{x:n.days,y:1.72,w:6.9,h:4,sx:.02,z:1.2,az:-60,el:30,...Tn}),t("line",1,.25,{x:n.line+1.1,y:1.72,w:5.7,h:3.5,sx:-2,z:1.3,az:24,el:47,...qa}),t("line2",1.9,.25,{x:27.2,y:1.72,w:5.2,h:3.25,sx:-2.2,z:1.3,az:34,el:44,...qa}),t("mum",1.15,.45,{x:n.mum,y:1.72,w:6.6,h:3.9,sx:2.5,az:58,el:24,...Ya}),t("ninety",1,.45,{x:n.ninety,y:1.72,w:6.9,h:4,sx:2.35,az:64,el:19,...Ya,sun:"#ffb468"}),t("win",1,.7,{x:n.win,y:1.62,w:6.9,h:4,sx:2.75,z:1.25,az:74,el:9,...vp})),t("last",1.1,.1,{x:n.last,y:gi?1.4:1.6,w:gi?2.5:6.4,h:3.6,sx:0,z:1.3,az:-30,el:16,...K0});let i=e[e.length-1];i.k="last",sn=e,tl=i.p1+1.9+.25}var J0=Yi("#0f55c4"),$0=Yi("#7fc0f2"),Q0=Yi("#fff0cf"),zn=n=>sn.find(e=>e.k==n),pi=ci(),or=ci(),Ka=ci(),Za=ci(),Xe={x:0,y:0,z:1.5,vx:0,vy:0,tilt:0,spin:0,held:0},ei={x:-.45,y:-.1,sx:-.45,sy:-.1,on:0};var to=Yi("#fff"),fc=Yi("#fff"),hc=Yi("#fff"),Ja=Yi("#fff"),$a=Yi("#fff"),uc=Yi("#1b2750"),Fi,Ct,Rt=0,Qa=0,il=0,bp=0,It=0,wp=0,fs=!0,ar,ls=0,cs=-1,yp=(n,e,t)=>{let i=Math.tan(Ct.fov*ds/2),r=gi?jt((Ct.aspect-.56)/.12):0,o=Math.max(n.w/(2*i*Ct.aspect),n.h*(1+.17*r)/(2*i)),s=n.y+r*(n.k=="hero"?-.25:.13);t.set(n.x,s,0),e.set(n.x+n.ox,s+n.oy,o)};function pc(){if(qi=innerWidth,Ut=innerHeight,qi/Ut<1!=Y0){location.reload();return}Ct.aspect=qi/Ut,Ct.updateProjectionMatrix(),Fi.setPixelRatio(ar),Fi.setSize(qi,Ut,!1),Je.dust.material.uniforms.px.value=Ut*ar*1.5,j0()}function j0(){let n=Ut;Ze("walk").style.height=tl*n+n+"px";let e={hero:0,clients:zn("line").p0,listen:zn("win").p0,story:zn("story").p0,plan:zn("days").p0,mum:zn("mum").p0,ninety:zn("ninety").p0,apply:tl};for(let t in e){let i=Ze(t);i&&(i.style.top=e[t]*n+"px")}}var mi,hs,_c=!1,ps={},eg=["thud","drag","air","shut"],mc,lr;async function tg(n){if(_c=n,Ze("snd").setAttribute("aria-pressed",n),n&&!mi){mi=new(window.AudioContext||window.webkitAudioContext),hs=mi.createGain(),hs.connect(mi.destination),await Promise.all(eg.map(async t=>{try{ps[t]=await mi.decodeAudioData(await(await fetch(`au/${t}.m4a`)).arrayBuffer())}catch{}}));let e=t=>{if(!ps[t])return;let i=mi.createBufferSource(),r=mi.createGain();return i.buffer=ps[t],i.loop=!0,r.gain.value=0,i.connect(r).connect(hs),i.start(),r};mc=e("drag"),lr=e("air"),lr&&(lr.gain.value=.5)}mi&&(mi.resume(),hs.gain.setTargetAtTime(n?1:0,mi.currentTime,.15))}var nl=(n,e=1,t=1)=>{if(!_c||!ps[n])return;let i=mi.createBufferSource(),r=mi.createGain();i.buffer=ps[n],i.playbackRate.value=t,r.gain.value=e,i.connect(r).connect(hs),i.start()},ti=null,Ep,ig=n=>{let e=Ze("say");e.textContent=n,e.classList.add("on"),clearTimeout(Ep),Ep=setTimeout(()=>e.classList.remove("on"),3600)},sl=(n=0,e=!1)=>{ti||(ti={y:n,dy:e?260:0,t:0,key:e},Ze("try").classList.add("held"),hi.classList.add("grab"))},ms=()=>{if(!ti)return;let n=ti.t;ti=null,Ze("try").classList.remove("held"),hi.classList.remove("grab"),n>.12&&It<.5&&(setTimeout(()=>ig(Dt.say[Math.min(bp++,2)]),260),hi.classList.add("tried"))},an=ci(),Rp=[],ja=(n,e,t,i)=>{Rp.push({el:n,w:e,h:t,f:i})},gc=n=>(an.copy(n).project(Ct),[(an.x*.5+.5)*qi,(-an.y*.5+.5)*Ut,an.z<1&&an.z>-1]),fi,pn=-1,rl=[];function ng(n){let e=Je.win[n];if(pn==n){fi.pause(),Tp();return}fi&&fi.pause(),pn>=0&&(Je.win[pn].on=0),pn=n,e.on=1,nl("shut",.7),Ze("w"+n).setAttribute("aria-expanded","true"),fi=rl[n]||(rl[n]=new Audio(`au/v${n+1}.m4a`)),fi.currentTime=0,fi.play().catch(()=>{}),lr&&lr.gain.setTargetAtTime(.12,mi.currentTime,.2),fi.onended=()=>setTimeout(()=>{pn==n&&Tp()},1600)}function Tp(){pn<0||(Je.win[pn].on=0,Ze("w"+pn).setAttribute("aria-expanded","false"),pn=-1,nl("shut",.5,.9),lr&&lr.gain.setTargetAtTime(.5,mi.currentTime,.5))}var Hn=Ze("sheet"),Mc=-1;function Sc(n){Mc=n;let e=ss[n],t=Dt.pics[e];Ze("shImg").src=`img/${e}.avif`,Ze("shImg").alt=t[0],Ze("shT").textContent=t[0],Ze("shP").textContent=t[1],Hn.open||Hn.showModal()}function xc(n){if(!fs)return;requestAnimationFrame(xc);let e=Math.min(.05,(n-il)/1e3||.016);if(il=n,ol(e,n/1e3),Fi.render(Je.scene,Ct),el){let t=el;el=null,t();return}e>.024?ls++:ls=Math.max(0,ls-.5),ls>24&&ar>(us?.9:1)&&(ar=Math.max(us?.9:1,ar*.82),ls=0,pc())}function ol(n,e){let t=scrollY/Ut;Rt=Ei||Math.abs(t-Rt)>6?t:Rt+(t-Rt)*(1-Math.exp(-n*7.5)),Math.abs(t-Rt)<1e-4&&(Rt=t);let i=sn.findIndex(H=>Rt<H.p1);i<0&&(i=sn.length-1);let r=sn[i],o=Rt<r.p0&&i?sn[i-1]:r,s=o==r?0:Ht(o.p1,r.p0,Rt),a=H=>Ni(o[H],r[H],s);if(yp(o,pi,or),s){yp(r,Ka,Za);let H=o.k=="line"?jt((Rt-o.p1)/(r.p0-o.p1)):s;pi.lerp(Ka,s),or.lerp(Za,s),pi.x=Ni(o.x,r.x,H),or.x=pi.x;let Ge=Math.sin(s*Math.PI);pi.z+=Ge*(o.k=="line"?.15:.55),pi.x-=Ge*.35}let l=a("az"),c=a("el"),f=a("I"),g=a("hI"),u=a("leaf"),p=(H,Ge)=>H.copy(o["_"+Ge]).lerp(r["_"+Ge],s);p(to,"sun"),p(fc,"hs"),p(hc,"hg"),p(Ja,"a"),p($a,"b");let _=zn("days"),E=jt((Rt-_.p0)/(_.p1-_.p0)),m=0;if(wp=E,E>0&&E<1){let Ge=E*4-Math.floor(E*4),Ue=1-Ht(0,.16,Ge)*(1-Ht(.84,1,Ge)),Ye=Ht(0,.02,E)*(1-Ht(.98,1,E)),Ce=Math.min(3,Math.floor(E*4));if(!Ei){l=Ni(l,Ni(-72,66,Ge),Ye),c=Ni(c,16+38*Math.sin(Ge*Math.PI),Ye);let et=Ue*Ye;f*=1-.88*et,g*=1+.15*et,to.lerp(Yi("#ff9b55"),et*.8),fc.lerp(uc,et*.6),hc.lerp(uc,et*.75),Ja.lerp(uc,et*.9),$a.lerp(Yi("#7a5a78"),et*.85)}m=[.09,.34,.72,1.12][Ce]*Math.pow(Math.sin(jt((Ge-.1)/.8)*Math.PI),1.15)*(gi?.72:1),Ce!=cs&&cs>=0&&Math.abs(Ce-cs)==1&&(Je.puff(Xe.x,Xe.z,.5),Qa=.4,nl("thud",.7)),cs=Ce}else cs=-1;let d=Math.round(E*36);Je.marks.forEach((H,Ge)=>{let Ue=Ge<d?1:.001;H.scale.y+=(Ue-H.scale.y)*(1-Math.exp(-n*16)),H.visible=H.scale.y>.01});let T=zn("last");It=jt((Rt-T.p1)/1.9);let w=Ht(.03,.72,It),A=Ht(0,.6,It);ei.sx+=(ei.x-ei.sx)*(1-Math.exp(-n*4)),ei.sy+=(ei.y-ei.sy)*(1-Math.exp(-n*4));let C=(1-Ht(0,.25,It))*(E>0&&E<1?.25:1),S=Ei?0:Math.sin(e*.23)*5;if(sn[0].p1+.5>Rt){let H=1-Ht(sn[0].p1,sn[0].p1+.5,Rt);l=Ni(l,ei.sx*74,H*(ei.on?1:0))}else l+=ei.sx*16*C;c+=-ei.sy*14*C,l+=S,c=jt(c,6,68);let h=l*ds,y=c*ds;Jt.sunD.value.set(Math.sin(h)*Math.cos(y),Math.sin(y),Math.cos(h)*Math.cos(y));let I=Ni(o.x+o.sx,r.x+r.sx,o.k=="line"?jt((Rt-o.p1)/(r.p0-o.p1)):s),L=a("z");(Math.abs(I-Xe.x)>9||Ei)&&(Xe.x=I);let G=(I-Xe.x)*3.2;Xe.vx+=(G-Xe.vx)*(1-Math.exp(-n*9)),Xe.x+=Xe.vx*n,Xe.z+=(L-Xe.z)*(1-Math.exp(-n*3));let N=Math.max(m,w*(gi?7.2:4.75)),O=Math.abs(Xe.vx);if(ti){ti.t+=n;let H=jt(ti.key?ti.t*1.6:ti.dy/150);if(It<.5){let Ue=H*(.055+.006*Math.sin(e*47)+.005*Math.sin(e*31));N=Math.max(N,Ue),Xe.tilt+=(H*.085+Math.sin(e*38)*.006*H-Xe.tilt)*.3,ti.t>1.7&&ms()}else N+=H*.3}else Xe.tilt+=(jt(-Xe.vx*.035,-.12,.12)+(O>.05?Math.sin(e*26)*.006:0)-Xe.tilt)*(1-Math.exp(-n*12));if(N>Xe.y-.001||N>.1)Xe.y+=(N-Xe.y)*(1-Math.exp(-n*16)),Xe.vy=0;else if(Xe.vy-=9.8*n,Xe.y+=Xe.vy*n,Xe.y<=N){if(Xe.y=N,Xe.vy<-.25&&N<.01){let H=jt(-Xe.vy/1.4,.25,1);if(Qa=H,Je.puff(Xe.x,Xe.z,H),nl("thud",.5+H*.5),navigator.vibrate&&hi.classList.contains("tried"))try{navigator.vibrate(30)}catch{}}Xe.vy=0}O>.5&&Xe.y<.02&&Math.random()<n*9&&Je.puff(Xe.x-Math.sign(Xe.vx)*.3,Xe.z,.16),mc&&mc.gain.setTargetAtTime(Xe.y<.02?jt(O*.22,0,.55):0,mi.currentTime,.05);let V=Je.stone;if(V.position.set(Xe.x,Xe.y,Xe.z),V.rotation.set(w*.62+(w>0?Math.sin(e*.8)*.02*w:0),w*.22,Xe.tilt+w*-.1),ti&&Xe.y<.1&&(V.position.y+=Math.abs(Math.sin(Xe.tilt))*.1),Je.blob.position.x=Xe.x,Je.blob.position.z=Xe.z,Je.blob.material.opacity=Math.exp(-Xe.y*5)*.95,Je.blob.scale.setScalar(1+Xe.y*.7),It>0){let H=A;Ka.set(T.x,.95,gi?4.7:4),Za.set(T.x,Math.max(1.5,Xe.y+.3),Xe.z),pi.lerp(Ka,H),or.lerp(Za,H)}{let H=Ht(.12,.7,It);H>0?Ct.setViewOffset(qi,Ut,gi?0:(Tt?.23:-.23)*qi*H,gi?.27*Ut*H:-.02*Ut*H,qi,Ut):Ct.view&&Ct.view.enabled&&Ct.clearViewOffset()}Qa*=Math.exp(-n*6);let $=Ei?0:Qa*.018;if(Ct.position.set(pi.x+(Ei?0:ei.sx*.1)+Math.sin(e*61)*$,pi.y-(Ei?0:ei.sy*.05)+Math.sin(e*73)*$,pi.z),or.x+=Ei?0:ei.sx*.03,Ct.lookAt(or),Ct.updateMatrixWorld(),It>0){an.copy(V.position),an.y+=.28,an.sub(Ct.position).normalize();let H=Ht(.66,1,It);an.y+=.015+.085*H,an.x+=(Tt?-1:1)*.075*H,Jt.sunD.value.lerp(an.normalize(),Ht(.22,.5,It)).normalize(),f=Ni(f,7,A),g=Ni(g,1.25,A),w>.01&&w<.8&&Math.random()<n*40&&Je.trickle(V.position.x,V.position.y,V.position.z),Ja.lerp(J0,A),$a.lerp($0,A),to.lerp(Q0,A)}let k=Ze("glow"),te=Ht(.35,.62,It);if(te>0){sr.copy(Ct.position).addScaledVector(Jt.sunD.value,30);let[H,Ge]=gc(sr);k.style.transform=`translate3d(${H.toFixed(1)}px,${Ge.toFixed(1)}px,0)`}k.go!==te+It&&(k.style.opacity=te*(.12+.88*Ht(.8,1,It)),k.go=te+It),Je.sun.color.copy(to),Je.sun.intensity=f,Je.hemi.color.copy(fc),Je.hemi.groundColor.copy(hc),Je.hemi.intensity=g*Ni(1,1.15,A),Je.skyU.a.value.copy(Ja),Je.skyU.b.value.copy($a),Je.skyU.sd.value.copy(Jt.sunD.value),Je.skyU.sc.value.copy(to),Je.skyU.gl.value=jt(f/3),Je.dust.material.uniforms.col.value.copy(to).multiplyScalar(.1+f*.13),Je.sun.target.position.set(or.x,1.5,.5),Je.sun.position.copy(Je.sun.target.position).addScaledVector(Jt.sunD.value,12),Je.sky.position.copy(Ct.position);let X=Math.abs(Jt.sunD.value.y)>.95?ci(0,0,1):ci(0,1,0);Jt.gR.value.crossVectors(X,Jt.sunD.value).normalize(),Jt.gU.value.crossVectors(Jt.sunD.value,Jt.gR.value);let j=Ei?0:e;Jt.tm.value=j,Jt.gW.value.set(Math.sin(j*.7)*.007+Math.sin(j*1.9)*.003,Math.sin(j*.9+1)*.005,Math.sin(j*.5+2)*.01,Math.cos(j*.6)*.007),Jt.gL.value=u;let we=(pi.x-(ol.px??pi.x))/n;ol.px=pi.x,Je.photos.forEach(H=>{let Ge=Ei?0:Math.sin(e*1.1+H.ph)*.035+Math.sin(e*2.3+H.ph*2)*.012,Ue=-(H.a-Ge)*34-H.v*2.6+jt(Math.abs(we),0,5)*(Math.sin(e*5+H.i)*1.2+.8)*(Ei?0:1);H.v+=Ue*n,H.a+=H.v*n,H.g.rotation.x=H.a,H.be.value=H.v*.05}),Je.win.forEach(H=>{let Ge=(Math.max(H.on,.075+.012*Math.sin(e*1.3+H.i*2))-H.o)*60-H.v*10;H.v+=Ge*n,H.o+=H.v*n;let Ue=jt(H.o,0,1.15),Ye=Math.max(0,(Ue-.09)/.91);H.lv[0].rotation.y=-Ue*2.35,H.lv[1].rotation.y=Ue*2.35,H.note.rotation.x=-Ye*1.5,H.note.position.z=.112+Math.sin(Math.min(Ue,.6)*2.35)*H.w*.5;{let et=Ye>.03?H.it:Je.glowT;H.inside.material.map!=et&&(H.inside.material.map=et)}H.note.scale.setScalar(Math.max(.001,1-Ye*1.3));let Ce=H.on&&fi&&!fi.paused?1+.1*Math.sin(e*11):1;H.inside.material.color.setScalar((.8+.3*Ye)*Ce)}),Je.stepDust(n);for(let H of Rp){let Ge=H.f();if(!Ge){H.vis!==0&&(H.el.style.visibility="hidden",H.vis=0);continue}let[Ue,Ye,Ce]=gc(Ge),et=pi.z-Ge.z,Mt=Ut/(2*Math.tan(Ct.fov*ds/2)*et),K=H.w*Mt,ee=H.h*Mt,ie=Ce&&Ue>-K&&Ue<qi+K?1:0;ie!=H.vis&&(H.el.style.visibility=ie?"visible":"hidden",H.vis=ie),ie&&(H.el.style.transform=`translate3d(${(Ue-(H.w?K/2:0)).toFixed(1)}px,${(Ye-(H.h?ee/2:0)).toFixed(1)}px,0)`,H.w&&H.sw!=Math.round(K)&&(H.sw=Math.round(K),H.el.style.width=K+"px",H.el.style.height=ee+"px"))}let Re=(H,Ge)=>{hi.classList.contains(H)!=Ge&&hi.classList.toggle(H,Ge)};Re("top0",Rt<.12),Re("start",Rt<.5),Re("risen",It>.7),Re("formOn",It>.92),Re("wall",It<.3);let ot=It>.92;Ze("form").inert==ot&&(Ze("form").inert=!ot),Ze("lines").inert==It>.7&&(Ze("lines").inert=It<=.7)}var rg=n=>"requestIdleCallback"in window?requestIdleCallback(n,{timeout:500}):setTimeout(n,60);function og(){let n=Ze("goal"),e=Ze("age"),t=Ze("dys"),i=Ze("hurt"),r=(l,c,f)=>{l.innerHTML=c.map((g,u)=>`<option value="${u}"${u==f?" selected":""}>${g}</option>`).join("")},o=l=>Tt?String(l).replace(/\d/g,c=>"٠١٢٣٤٥٦٧٨٩"[c]):String(l),s=[...Array(77)].map((l,c)=>o(c+14));r(n,Dt.goals,0),r(e,s,31),r(t,Dt.days,1),r(i,Dt.hurts,0);let a=()=>{[n,e,t,i].forEach(c=>{c.previousElementSibling.textContent=c.options[c.selectedIndex].text});let l=Dt.msg(s[e.value],Dt.goals[n.value],Dt.days[t.value],Dt.hurts[i.value]);Ze("send").href=`https://wa.me/${""}?text=${encodeURIComponent(l)}`};[n,e,t,i].forEach(l=>l.addEventListener("change",a)),a()}function sg(){yi=="ar"&&(hi.lang="ar",hi.dir="rtl",document.title=Dt.title,document.querySelectorAll("[data-t]").forEach(n=>{let e=Dt.dom[n.dataset.t];e&&(n.textContent=e)}),Ze("lang").textContent=Dt.other,Ze("lang").lang="en")}function dc(){if(hi.classList.contains("flat"))return;hi.classList.add("flat"),hi.classList.remove("live"),Ze("form").inert=Ze("lines").inert=!1;let n=(e,t)=>{Ze(t).append(Ze(e))};ss.forEach((e,t)=>{let i=Ze("p"+t);i.innerHTML=`<img src="img/${e}.avif" alt="" loading="lazy"><b>${Dt.pics[e][0]}</b>`}),n("pics","clients"),n("study","ninety"),n("wins","listen"),Dt.notes.forEach((e,t)=>{let i=Ze("w"+t);i.innerHTML=`<b>${e[0]}</b><span>${e[1]}</span>`,i.onclick=()=>{fi&&fi.pause(),fi=rl[t]||(rl[t]=new Audio(`au/v${t+1}.m4a`)),fi.currentTime=0,fi.play().catch(()=>{})}})}async function Ap(){Ct=new Wi(gi?36:30,qi/Ut,.1,200);let n=Ze("world");try{Fi=new os({canvas:n,antialias:!us,powerPreference:"high-performance"})}catch{return dc()}ar=Math.min(devicePixelRatio||1,us?1.6:1.75),Fi.shadowMap.enabled=!0,Fi.shadowMap.type=bn,Fi.toneMapping=cr,Fi.toneMappingExposure=.86;try{Je=await Promise.race([Sp({tall:gi,low:us}),new Promise((e,t)=>setTimeout(()=>t(Error("too slow")),2e4))])}catch(e){return console.warn(e),dc()}Z0(Je.X),sn.forEach(e=>{["sun","hs","hg","a","b"].forEach(t=>{e["_"+t]=Yi(e[t])})}),Rt=scrollY/Ut,Xe.x=0,pc(),location.hash&&Ze(location.hash.slice(1))&&(Ze(location.hash.slice(1)).scrollIntoView(),Rt=scrollY/Ut),Je.photos.forEach((e,t)=>{let i=Ze("p"+t);ja(i,.8,.98,()=>sr.copy(e.g.position).setY(e.g.position.y-.48))}),Je.win.forEach((e,t)=>ja(Ze("w"+t),e.w,e.h,()=>sr.set(e.x,e.y,.1))),ja(Ze("study"),0,0,()=>sr.set(Tt?Je.ninety.x+(gi?1.05:2.6):Je.ninety.x-(gi?1.08:2.66),Je.ninety.y,.02)),ja(Ze("try"),0,0,()=>Rt<.6?sr.set(Xe.x,Xe.y+(gi?.92:.84),Xe.z):null),Fi.compileAsync&&await Fi.compileAsync(Je.scene,Ct).catch(()=>{}),il=performance.now(),ol(.016,0),Fi.render(Je.scene,Ct),requestAnimationFrame(()=>requestAnimationFrame(()=>{hi.classList.add("live"),window.__ready=1,window.__tap&&(sl(0,!0),setTimeout(ms,700))})),requestAnimationFrame(xc),rg(()=>Promise.all([Je.loadPhotos(ss),Je.loadMum()]).then(ag).then(()=>(window.__all=1,Je.sharpen())).then(()=>{window.__sharp=1})),addEventListener("resize",pc),document.addEventListener("visibilitychange",()=>{let e=!document.hidden;e&&!fs?(fs=!0,il=performance.now(),requestAnimationFrame(xc)):fs=e,!e&&fi&&fi.pause()}),n.addEventListener("webglcontextlost",e=>{e.preventDefault(),fs=!1,dc()})}var sr=ci();async function ag(){let n=[];Je.scene.traverse(e=>{(e.isMesh||e.isPoints||e.isInstancedMesh)&&n.push(e)}),Fi.compileAsync&&await Fi.compileAsync(Je.scene,Ct).catch(()=>{});for(let e=0;e<n.length;e+=3){let t=n.slice(e,e+3).map(i=>[i,i.frustumCulled,i.visible,i.scale.y]);t.forEach(([i])=>{i.frustumCulled=!1,i.visible=!0}),await new Promise(i=>{el=()=>{t.forEach(([r,o,s])=>{r.frustumCulled=o,r.visible=s}),i()}})}}var el=null;sg();og();hi.classList.add("wall","start","top0");Ze("lang").onclick=()=>{let n=yi=="ar"?"en":"ar";try{localStorage.lang=n}catch{}let e=new URL(location.href);e.searchParams.set("lang",n),e.hash="",location.href=e};Ze("snd").onclick=()=>tg(!_c);addEventListener("pointermove",n=>{ei.x=n.clientX/qi*2-1,ei.y=n.clientY/Ut*2-1,n.pointerType=="mouse",ei.on=1,ti&&!ti.key&&(ti.dy=Math.max(0,ti.y-n.clientY))});var vc=n=>{if(!Je||Rt>.6)return!1;let[e,t]=gc(sr.set(Xe.x,Xe.y+.28,Xe.z)),i=Ut/(2*Math.tan(Ct.fov*ds/2)*(pi.z-Xe.z))*.48;return Math.hypot(n.clientX-e,n.clientY-t)<i};Ze("stage").addEventListener("pointerdown",n=>{vc(n)&&(sl(n.clientY),ti.dy=40,n.preventDefault())});Ze("stage").addEventListener("touchstart",n=>{vc(n.touches[0])&&n.preventDefault()},{passive:!1});Ze("stage").addEventListener("pointermove",n=>{n.pointerType=="mouse"&&(Ze("stage").style.cursor=vc(n)?"grab":"")});addEventListener("pointerup",ms);addEventListener("pointercancel",ms);var gs=Ze("try");gs.onpointerdown=null;gs.addEventListener("pointerdown",n=>{n.preventDefault(),sl(0,!0)});gs.addEventListener("keydown",n=>{(n.key==" "||n.key=="Enter")&&!n.repeat&&(n.preventDefault(),sl(0,!0))});gs.addEventListener("keyup",ms);gs.addEventListener("contextmenu",n=>n.preventDefault());ss.forEach((n,e)=>{Ze("p"+e).setAttribute("aria-label",Dt.pics[n][0]),Ze("p"+e).onclick=()=>Sc(e)});Dt.notes.forEach((n,e)=>{Ze("w"+e).setAttribute("aria-label",n[0]),Ze("w"+e).onclick=()=>ng(e)});Ze("shX").onclick=()=>Hn.close();Hn.addEventListener("click",n=>{n.target==Hn&&Hn.close()});Ze("shN").onclick=()=>Sc((Mc+1)%8);Ze("shB").onclick=()=>Sc((Mc+7)%8);document.querySelectorAll('a[href^="#"]').forEach(n=>n.addEventListener("click",e=>{let t=Ze(n.getAttribute("href").slice(1));if(!t)return;if(e.preventDefault(),Hn.open&&Hn.close(),hi.classList.contains("flat")){t.scrollIntoView({behavior:Ei?"auto":"smooth"});return}let i=t.offsetTop;Math.abs(i-scrollY)>Ut*4&&!Ei?(hi.classList.add("veil"),setTimeout(()=>{scrollTo(0,i),Rt=i/Ut,Xe.x=1e4,setTimeout(()=>hi.classList.remove("veil"),120)},240)):scrollTo({top:i,behavior:Ei?"auto":"smooth"})}));window.__w={get s(){return{sp:Rt,lift:It,day:wp,stone:{...Xe},tries:bp,playing:pn,dpr:ar}},to:n=>{scrollTo(0,n*Ut),Rt=n},st:()=>sn.map(n=>[n.k,n.p0,n.p1]),tot:()=>tl,get A(){return Je}};document.readyState=="complete"?Ap():addEventListener("load",Ap);})();
