(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var hc=0,Jo=1,uc=2;var Pr=1,fc=2,Xs=3,Ui=0,qe=1,fn=2,rs=0,qs=1,$o=2,Ko=3,Qo=4,dc=5;var as=100,pc=101,mc=102,gc=103,_c=104,xc=200,vc=201,yc=202,Sc=203,jo=204,t1=205,Mc=206,bc=207,Tc=208,wc=209,Ac=210,Ec=211,Rc=212,Cc=213,Pc=214,Ca=0,Pa=1,Ia=2,Us=3,La=4,Da=5,Na=6,Ua=7,e1=0,Ic=1,Lc=2,Yn=0,n1=1,i1=2,s1=3,r1=4,a1=5,o1=6,l1=7;var c1=300,os=301,Ys=302,r0=303,a0=304,Fs=1e3,Gn=1001,Fa=1002,Ce=1003,Dc=1004;var Ir=1005;var Le=1006,o0=1007;var Dn=1008;var dn=1009,h1=1010,u1=1011,Zs=1012,l0=1013,Nn=1014,Un=1015,Fn=1016,c0=1017,h0=1018,ls=1020,f1=35902,d1=35899,p1=1021,m1=1022,On=1023,li=1026,ui=1027,Lr=1028,u0=1029,Fi=1030,f0=1031;var d0=1033,Dr=33776,Nr=33777,Ur=33778,Fr=33779,p0=35840,m0=35841,g0=35842,_0=35843,x0=36196,v0=37492,y0=37496,S0=37488,M0=37489,Or=37490,b0=37491,T0=37808,w0=37809,A0=37810,E0=37811,R0=37812,C0=37813,P0=37814,I0=37815,L0=37816,D0=37817,N0=37818,U0=37819,F0=37820,O0=37821,B0=36492,z0=36494,k0=36495,V0=36283,G0=36284,Br=36285,H0=36286;var gr=2300,Oa=2301,Ea=2302,Ho=2303,Wo=2400,Xo=2401,qo=2402;var Nc=3200;var g1=0,Uc=1,fi="",cn="srgb",_r="srgb-linear",xr="linear",Zt="srgb";var Ra=7680;var Fc=519,Oc=512,Bc=513,zc=514,_1=515,kc=516,Vc=517,x1=518,v1=519,Gc=35044;var y1="300 es",bn=2e3,vr=2001;function Ku(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hc(){let s=yr("canvas");return s.style.display="block",s}var Hl={},Os=null;function S1(...s){let t="THREE."+s.shift();Os?Os("log",t,...s):console.log(t,...s)}function Wc(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Rt(...s){s=Wc(s);let t="THREE."+s.shift();if(Os)Os("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Pt(...s){s=Wc(s);let t="THREE."+s.shift();if(Os)Os("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function mr(...s){let t=s.join(" ");t in Hl||(Hl[t]=!0,Rt(...s))}function Xc(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qc={[Ca]:Ca,[Ia]:Na,[La]:La,[Us]:Da,[Pa]:Pa,[Na]:Ia,[Ua]:Ua,[Da]:Us},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mo=Math.PI/180,Ba=180/Math.PI;function zr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Ht(s,t,e){return Math.max(t,Math.min(e,s))}function ju(s,t){return(s%t+t)%t}function bo(s,t,e){return(1-e)*s+e*t}function Yc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function M1(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(s,t){if(t.constructor===Float32Array)return s;let e=M1(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ef(s,t){if(t.constructor===Float32Array)return s;let e=M1(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*_;p<0&&(u=-u,d=-d,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+_*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return To.copy(this).projectOnVector(t),this.sub(To)}reflect(t){return this.sub(To.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new W,Wl=new Xn,It=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],w=i[4],M=i[7],T=i[2],A=i[5],x=i[8];return r[0]=a*_+o*y+l*T,r[3]=a*p+o*w+l*A,r[6]=a*m+o*M+l*x,r[1]=c*_+h*y+f*T,r[4]=c*p+h*w+f*A,r[7]=c*m+h*M+f*x,r[2]=u*_+d*y+g*T,r[5]=u*p+d*w+g*A,r[8]=u*m+d*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(t,e)),this}rotate(t){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wo=new It,Xl=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nf(){let s={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?xr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_r]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:Zt,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),s}var Vt=nf();function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ss,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=yr("canvas")),Ss.width=t.width,Ss.height=t.height;let i=Ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sf=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ao(i[a].image)):r.push(Ao(i[a]))}else r=Ao(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ao(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var rf=0,Eo=new W,Qe=class s extends Wn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Gn,i=Gn,r=Le,a=Dn,o=On,l=dn,c=s.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=zr(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==c1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=c1;Qe.DEFAULT_ANISOTROPY=1;var ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(d+1)/2,T=(m+1)/2,A=(h+u)/4,x=(f+_)/4,b=(g+p)/4;return w>M&&w>T?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=A/n,r=x/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=A/i,r=b/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=b/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fe=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,g,_,p)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,of)}lookAt(t,e,n){let i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Ti.crossVectors(n,on),Ti.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Ti.crossVectors(n,on)),Ti.normalize(),oa.crossVectors(on,Ti),i[0]=Ti.x,i[4]=oa.x,i[8]=on.x,i[1]=Ti.y,i[5]=oa.y,i[9]=on.y,i[2]=Ti.z,i[6]=oa.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],w=n[7],M=n[11],T=n[15],A=i[0],x=i[4],b=i[8],R=i[12],C=i[1],D=i[5],U=i[9],k=i[13],I=i[2],V=i[6],H=i[10],O=i[14],j=i[3],X=i[7],Q=i[11],tt=i[15];return r[0]=a*A+o*C+l*I+c*j,r[4]=a*x+o*D+l*V+c*X,r[8]=a*b+o*U+l*H+c*Q,r[12]=a*R+o*k+l*O+c*tt,r[1]=h*A+f*C+u*I+d*j,r[5]=h*x+f*D+u*V+d*X,r[9]=h*b+f*U+u*H+d*Q,r[13]=h*R+f*k+u*O+d*tt,r[2]=g*A+_*C+p*I+m*j,r[6]=g*x+_*D+p*V+m*X,r[10]=g*b+_*U+p*H+m*Q,r[14]=g*R+_*k+p*O+m*tt,r[3]=y*A+w*C+M*I+T*j,r[7]=y*x+w*D+M*V+T*X,r[11]=y*b+w*U+M*H+T*Q,r[15]=y*R+w*k+M*O+T*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=l*d-c*u,w=o*d-c*f,M=o*u-l*f,T=a*d-c*h,A=a*u-l*h,x=a*f-o*h;return e*(_*y-p*w+m*M)-n*(g*y-p*T+m*A)+i*(g*w-_*T+m*x)-r*(g*M-_*A+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*o-n*a,w=e*l-i*a,M=e*c-r*a,T=n*l-i*o,A=n*c-r*o,x=i*c-r*l,b=h*_-f*g,R=h*p-u*g,C=h*m-d*g,D=f*p-u*_,U=f*m-d*_,k=u*m-d*p,I=y*k-w*U+M*D+T*C-A*R+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return t[0]=(o*k-l*U+c*D)*V,t[1]=(i*U-n*k-r*D)*V,t[2]=(_*x-p*A+m*T)*V,t[3]=(u*A-f*x-d*T)*V,t[4]=(l*C-a*k-c*R)*V,t[5]=(e*k-i*C+r*R)*V,t[6]=(p*M-g*x-m*w)*V,t[7]=(h*x-u*M+d*w)*V,t[8]=(a*U-o*C+c*b)*V,t[9]=(n*C-e*U-r*b)*V,t[10]=(g*A-_*M+m*y)*V,t[11]=(f*M-h*A-d*y)*V,t[12]=(o*R-a*D-l*b)*V,t[13]=(e*D-n*R+i*b)*V,t[14]=(_*w-g*T-p*y)*V,t[15]=(h*T-f*w+u*y)*V,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,_=a*h,p=a*f,m=o*f,y=l*c,w=l*h,M=l*f,T=n.x,A=n.y,x=n.z;return i[0]=(1-(_+m))*T,i[1]=(d+M)*T,i[2]=(g-w)*T,i[3]=0,i[4]=(d-M)*A,i[5]=(1-(u+m))*A,i[6]=(p+y)*A,i[7]=0,i[8]=(g+w)*x,i[9]=(p-y)*x,i[10]=(1-(u+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(i[0],i[1],i[2]).length(),o=Ms.set(i[4],i[5],i[6]).length(),l=Ms.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Cn.copy(this);let c=1/a,h=1/o,f=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===bn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===vr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=bn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===bn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===vr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new W,Cn=new fe,af=new W(0,0,0),of=new W(1,1,1),Ti=new W,oa=new W,on=new W,Yl=new fe,Zl=new Xn,Pi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lf=0,Jl=new W,bs=new Xn,ei=new fe,la=new W,ur=new W,cf=new W,hf=new Xn,$l=new W(1,0,0),Kl=new W(0,1,0),Ql=new W(0,0,1),jl={type:"added"},uf={type:"removed"},Ts={type:"childadded",child:null},Ro={type:"childremoved",child:null},Tn=class s extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new Pi,n=new Xn,i=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new It}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(Ql,t)}translateOnAxis(t,e){return Jl.copy(t).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(Ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ur,la,this.up):ei.lookAt(la,ur,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(ei),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jl),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jl),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tn.DEFAULT_UP=new W(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ff={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ff)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Co(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Vt.workingColorSpace){if(t=ju(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Co(a,r,t+1/3),this.g=Co(a,r,t),this.b=Co(a,r,t-1/3)}return Vt.colorSpaceToWorking(this,i),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Zc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Vt.workingToColorSpace(Be.copy(this),t),Math.round(Ht(Be.r*255,0,255))*65536+Math.round(Ht(Be.g*255,0,255))*256+Math.round(Ht(Be.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.workingToColorSpace(Be.copy(this),e);let n=Be.r,i=Be.g,r=Be.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Vt.workingColorSpace){return Vt.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=cn){Vt.workingToColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,i=Be.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(ca);let n=bo(wi.h,ca.h,e),i=bo(wi.s,ca.s,e),r=bo(wi.l,ca.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new qt;qt.NAMES=Zc;var ns=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new W,ni=new W,Po=new W,ii=new W,ws=new W,As=new W,tc=new W,Io=new W,Lo=new W,Do=new W,No=new ie,Uo=new ie,Fo=new ie,Ci=class s{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pn.subVectors(t,e),i.cross(Pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Pn.subVectors(i,e),ni.subVectors(n,e),Po.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(ni),l=Pn.dot(Po),c=ni.dot(ni),h=ni.dot(Po),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return No.setScalar(0),Uo.setScalar(0),Fo.setScalar(0),No.fromBufferAttribute(t,e),Uo.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(Uo,r.y),a.addScaledVector(Fo,r.z),a}static isFrontFacing(t,e,n,i){return Pn.subVectors(n,e),ni.subVectors(t,e),Pn.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Pn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ws.subVectors(i,n),As.subVectors(r,n),Io.subVectors(t,n);let l=ws.dot(Io),c=As.dot(Io);if(l<=0&&c<=0)return e.copy(n);Lo.subVectors(t,i);let h=ws.dot(Lo),f=As.dot(Lo);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ws,a);Do.subVectors(t,r);let d=ws.dot(Do),g=As.dot(Do);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(As,o);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return tc.subVectors(r,i),o=(f-h)/(f-h+(d-g)),e.copy(i).addScaledVector(tc,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(ws,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),ua.subVectors(this.max,fr),Es.subVectors(t.a,fr),Rs.subVectors(t.b,fr),Cs.subVectors(t.c,fr),Ai.subVectors(Rs,Es),Ei.subVectors(Cs,Rs),Qi.subVectors(Es,Cs);let e=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-Qi.z,Qi.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,Qi.z,0,-Qi.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-Qi.y,Qi.x,0];return!Oo(e,Es,Rs,Cs,ua)||(e=[1,0,0,0,1,0,0,0,1],!Oo(e,Es,Rs,Cs,ua))?!1:(fa.crossVectors(Ai,Ei),e=[fa.x,fa.y,fa.z],Oo(e,Es,Rs,Cs,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new W,new W,new W,new W,new W,new W,new W,new W],In=new W,ha=new Ii,Es=new W,Rs=new W,Cs=new W,Ai=new W,Ei=new W,Qi=new W,fr=new W,ua=new W,fa=new W,ji=new W;function Oo(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ji.fromArray(s,r);let o=i.x*Math.abs(ji.x)+i.y*Math.abs(ji.y)+i.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ve=new W,da=new Gt,df=0,Hn=class extends Wn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?M1(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}};var br=class extends Hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends Hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends Hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},pf=new Ii,dr=new W,Bo=new W,ks=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(Bo)),this.expandByPoint(dr.copy(t.center).sub(Bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mf=0,Mn=new fe,zo=new Tn,Ps=new W,ln=new Ii,pr=new Ii,Re=new W,qn=class s extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?Tr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return zo.lookAt(t),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(ln.min,pr.min),ln.expandByPoint(Re),Re.addVectors(ln.max,pr.max),ln.expandByPoint(Re)):(ln.expandByPoint(pr.min),ln.expandByPoint(pr.max))}ln.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),Re.add(Ps)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new W,l[R]=new W;let h=new W,f=new W,u=new W,d=new Gt,g=new Gt,_=new Gt,p=new W,m=new W;function y(R,C,D){c[R]=c[C]=c[D]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,R),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),f.sub(h),u.sub(h),g.sub(d),_.sub(d);let U=1/(g.x*_.y-_.x*g.y);isFinite(U)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(U),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(U),o[R].add(p),o[C].add(p),o[D].add(p),l[R].add(m),l[C].add(m),l[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,C=w.length;R<C;++R){let D=w[R],U=D.start,k=D.count;for(let I=U,V=U+k;I<V;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new W,T=new W,A=new W,x=new W;function b(R){A.fromBufferAttribute(i,R),x.copy(A);let C=o[R];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(x,C);let U=T.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,U)}for(let R=0,C=n.count;R<C;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Hn(u,h,f)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ko=new W,gf=new W,_f=new It,Ln=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ko.subVectors(n,e).cross(gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ko),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_f.getNormalMatrix(t),i=this.coplanarPoint(ko).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xf=0,is=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=qs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=t1,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ri=new W,Vo=new W,pa=new W,ma=new W,Ga=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Vo.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),ma.copy(this.origin).sub(Vo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pa),o=ma.dot(this.direction),l=-ma.dot(pa),c=ma.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Vo).addScaledVector(pa,u),d}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),i=ri.dot(ri)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,y=n.y-a.y,w=n.z-a.z,M=Math.abs(l),T=Math.abs(c),A=Math.abs(h),x,b,R,C,D,U,k,I,V,H,O,j;if(M>=T&&M>=A?(R=l,U=f,V=g,j=m,l>=0?(x=c,b=h,C=u,D=d,k=_,I=p,H=y,O=w):(x=h,b=c,C=d,D=u,k=p,I=_,H=w,O=y)):T>=A?(R=c,U=u,V=_,j=y,c>=0?(x=h,b=l,C=d,D=f,k=p,I=g,H=w,O=m):(x=l,b=h,C=f,D=d,k=g,I=p,H=m,O=w)):(R=h,U=d,V=p,j=w,h>=0?(x=l,b=c,C=f,D=u,k=g,I=_,H=m,O=y):(x=c,b=l,C=u,D=f,k=_,I=g,H=y,O=m)),R===0)return null;let X=x/R,Q=b/R,tt=1/R,_t=C-X*U,Ct=D-Q*U,Y=k-X*V,lt=I-Q*V,vt=H-X*j,wt=O-Q*j,mt=vt*lt-wt*Y,Nt=_t*wt-Ct*vt,_e=Y*Ct-lt*_t;if(i){if(mt<0||Nt<0||_e<0)return null}else if((mt<0||Nt<0||_e<0)&&(mt>0||Nt>0||_e>0))return null;let Et=mt+Nt+_e;if(Et===0)return null;let Jt=tt*(mt*U+Nt*V+_e*j);return(Et>0?Jt<0:Jt>0)?null:this.at(Jt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ha=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=e1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ec=new fe,ts=new Ga,ga=new ks,nc=new W,_a=new W,xa=new W,va=new W,Go=new W,ya=new W,ic=new W,Sa=new W,je=class extends Tn{constructor(t=new qn,e=new Ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Go.fromBufferAttribute(f,t),a?ya.addScaledVector(Go,h):ya.addScaledVector(Go.sub(e),h))}e.add(ya)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(ga.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ga,nc)===null||ts.origin.distanceToSquared(nc)>(t.far-t.near)**2))&&(ec.copy(r).invert(),ts.copy(t.ray).applyMatrix4(ec),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,T=w;M<T;M+=3){let A=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);i=Ma(this,m,t,n,c,h,f,A,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);i=Ma(this,a,t,n,c,h,f,y,w,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,T=w;M<T;M+=3){let A=M,x=M+1,b=M+2;i=Ma(this,m,t,n,c,h,f,A,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=p,w=p+1,M=p+2;i=Ma(this,a,t,n,c,h,f,y,w,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function vf(s,t,e,n,i,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ui,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:s}}function Ma(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,_a),s.getVertexPosition(l,xa),s.getVertexPosition(c,va);let h=vf(s,t,e,n,_a,xa,va,ic);if(h){let f=new W;Ci.getBarycoord(ic,_a,xa,va,f),i&&(h.uv=Ci.getInterpolatedAttribute(i,o,l,c,f,new Gt)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,l,c,f,new Gt)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};Ci.getNormal(_a,xa,va,u.normal),h.face=u,h.barycoord=f}return h}var Vs=class extends Qe{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ce,h=Ce,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=new ks,yf=new Gt(.5,.5),ba=new W,ss=class{constructor(t=new Ln,e=new Ln,n=new Ln,i=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],w=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,m-g,T-y).normalize(),i[1].setComponents(c+a,d+h,m+g,T+y).normalize(),i[2].setComponents(c+o,d+f,m+_,T+w).normalize(),i[3].setComponents(c-o,d-f,m-_,T-w).normalize(),n)i[4].setComponents(l,u,p,M).normalize(),i[5].setComponents(c-l,d-u,m-p,T-M).normalize();else if(i[4].setComponents(c-l,d-u,m-p,T-M).normalize(),e===bn)i[5].setComponents(c+l,d+u,m+p,T+M).normalize();else if(e===vr)i[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=yf.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ba.x=i.normal.x>0?t.max.x:t.min.x,ba.y=i.normal.y>0?t.max.y:t.min.y,ba.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sc=new fe,Wa=class s{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ss),n[i].setFromProjectionMatrix(sc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ss),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var wr=class extends Qe{constructor(t=[],e=os,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ci=class extends Qe{constructor(t,e,n=Nn,i,r,a,o=Ce,l=Ce,c,h=li,f=1){if(h!==li&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends ci{constructor(t,e=Nn,n=os,i,r,a=Ce,o=Ce,l,c=li){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gs=class s extends qn{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function g(_,p,m,y,w,M,T,A,x,b,R){let C=M/x,D=T/b,U=M/2,k=T/2,I=A/2,V=x+1,H=b+1,O=0,j=0,X=new W;for(let Q=0;Q<H;Q++){let tt=Q*D-k;for(let _t=0;_t<V;_t++){let Ct=_t*C-U;X[_]=Ct*y,X[p]=tt*w,X[m]=I,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[m]=A>0?1:-1,h.push(X.x,X.y,X.z),f.push(_t/x),f.push(1-Q/b),O+=1}}for(let Q=0;Q<b;Q++)for(let tt=0;tt<x;tt++){let _t=u+tt+V*Q,Ct=u+tt+V*(Q+1),Y=u+(tt+1)+V*(Q+1),lt=u+(tt+1)+V*Q;l.push(_t,Ct,lt),l.push(Ct,Y,lt),j+=6}o.addGroup(d,j,R),d+=j,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hi=class s extends qn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*u-a;for(let w=0;w<c;w++){let M=w*f-r;g.push(M,-y,0),_.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let w=y+c*m,M=y+c*(m+1),T=y+1+c*(m+1),A=y+1+c*m;d.push(w,M,A),d.push(M,T,A)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function cs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(rc(i))i.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(rc(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ke(s){let t={};for(let e=0;e<s.length;e++){let n=cs(s[e]);for(let i in n)t[i]=n[i]}return t}function rc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Sf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function b1(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var Jc={clone:cs,merge:ke},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ie().fromArray(i.value);break;case"m3":this.uniforms[n].value=new It().fromArray(i.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qa=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ta(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Li=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends Li{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wo,endingEnd:Wo}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xo:r=t,o=2*e-n;break;case qo:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xo:a=t,l=2*n-e;break;case qo:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,w=(-1-d)*p+(1.5+d)*_+.5*g,M=d*p-d*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+y*a[c+T]+w*a[l+T]+M*a[f+T];return r}},Ja=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},$a=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ka=class extends Li{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(i-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=d*u+g*2,y=f[m],w=f[m+1],M=t*u+g*2,T=h[M],A=h[M+1],x=wf(n,e,y,T,i);r[g]=$c(x,_,w,A,p)}return r}};function $c(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Tf(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function wf(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=$c(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Tf(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ta(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break;case Ho:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Rt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ta(this.settings)&&(ac(this.settings.inTangents,t),ac(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ta(this.settings)&&(oc(this.settings.inTangents,t),oc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Pt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Qu(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ta(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ac(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function oc(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Oa;var Di=class extends un{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=gr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};Qa.prototype.ValueTypeName="color";var ja=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};ja.prototype.ValueTypeName="number";var t0=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rr=class extends un{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new t0(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends un{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=gr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var e0=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};e0.prototype.ValueTypeName="vector";var n0=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kc=new n0,i0=class{constructor(t){this.manager=t!==void 0?t:Kc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};i0.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=new W,Aa=new Xn,Vn=new W,Cr=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Aa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Aa,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(wa,Aa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Aa,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new W,lc=new Gt,cc=new Gt,hn=class extends Cr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,lc,cc),e.subVectors(cc,lc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hs=class extends Cr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ls=-90,Ds=1,Ws=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(Ls,Ds,t,e);i.layers=this.layers,this.add(i);let r=new hn(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new hn(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new hn(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new hn(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},s0=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var T1="\\[\\]\\.:\\/",Af=new RegExp("["+T1+"]","g"),w1="[^"+T1+"]",Ef="[^"+T1.replace("\\.","")+"]",Rf=/((?:WC+[\/:])*)/.source.replace("WC",w1),Cf=/(WCOD+)?/.source.replace("WCOD",Ef),Pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",w1),If=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",w1),Lf=new RegExp("^"+Rf+Cf+Pf+If+"$"),Df=["material","materials","bones","map"],Yo=class{constructor(t,e,n){let i=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(t){let e=Lf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Df.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Yo;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c4=new Float32Array(1);var Zo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function A1(s,t,e,n){let i=Nf(n);switch(e){case p1:return s*t;case Lr:return s*t/i.components*i.byteLength;case u0:return s*t/i.components*i.byteLength;case Fi:return s*t*2/i.components*i.byteLength;case f0:return s*t*2/i.components*i.byteLength;case m1:return s*t*3/i.components*i.byteLength;case On:return s*t*4/i.components*i.byteLength;case d0:return s*t*4/i.components*i.byteLength;case Dr:case Nr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case m0:case _0:return Math.max(s,16)*Math.max(t,8)/4;case p0:case g0:return Math.max(s,8)*Math.max(t,8)/2;case x0:case v0:case S0:case M0:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case y0:case Or:case b0:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case T0:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case w0:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case A0:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case E0:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case R0:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case C0:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case P0:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case I0:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case L0:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case D0:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case N0:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case U0:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case F0:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case O0:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case B0:case z0:case k0:return Math.ceil(s/4)*Math.ceil(t/4)*16;case V0:case G0:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Br:case H0:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nf(s){switch(s){case dn:case h1:return{byteLength:1,components:1};case Zs:case u1:case Fn:return{byteLength:2,components:1};case c0:case h0:return{byteLength:2,components:4};case Nn:case l0:case Un:return{byteLength:4,components:1};case f1:case d1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vh(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ff(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ad=`#define PI 3.141592653589793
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
} // validated`,od=`vec3 transformedNormal = objectNormal;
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
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bd=`#ifdef USE_GRADIENTMAP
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
}`,Td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Rd=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,Nd=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ud=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qd=`#if defined( USE_POINTS_UV )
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
#endif`,Yd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$d=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`#ifdef USE_MORPHTARGETS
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
#endif`,jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r2=`#ifdef USE_NORMALMAP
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
#endif`,a2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,v2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S2=`float getShadowMask() {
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
}`,M2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b2=`#ifdef USE_SKINNING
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
#endif`,T2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w2=`#ifdef USE_SKINNING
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
#endif`,A2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P2=`#ifdef USE_TRANSMISSION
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
#endif`,I2=`#ifdef USE_TRANSMISSION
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
#endif`,L2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O2=`uniform sampler2D t2D;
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G2=`#include <common>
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
}`,H2=`#if DEPTH_PACKING == 3200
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
}`,W2=`#define DISTANCE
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
}`,X2=`#define DISTANCE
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
}`,q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z2=`uniform float scale;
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
}`,J2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,K2=`uniform vec3 diffuse;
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
}`,Q2=`#define LAMBERT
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
}`,j2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,t5=`#define MATCAP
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
}`,e5=`#define MATCAP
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
}`,n5=`#define NORMAL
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
}`,i5=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,s5=`#define PHONG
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
}`,r5=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,a5=`#define STANDARD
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
}`,o5=`#define STANDARD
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
}`,l5=`#define TOON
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
}`,c5=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,h5=`uniform float size;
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
}`,u5=`uniform vec3 diffuse;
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
}`,f5=`#include <common>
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
}`,d5=`uniform vec3 color;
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
}`,p5=`uniform float rotation;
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
}`,m5=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Of,alphahash_pars_fragment:Bf,alphamap_fragment:zf,alphamap_pars_fragment:kf,alphatest_fragment:Vf,alphatest_pars_fragment:Gf,aomap_fragment:Hf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:qf,begin_vertex:Yf,beginnormal_vertex:Zf,bsdfs:Jf,iridescence_fragment:$f,bumpmap_pars_fragment:Kf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:td,clipping_planes_vertex:ed,color_fragment:nd,color_pars_fragment:id,color_pars_vertex:sd,color_vertex:rd,common:ad,defaultnormal_vertex:od,displacementmap_pars_vertex:ld,displacementmap_vertex:cd,emissivemap_fragment:hd,emissivemap_pars_fragment:ud,colorspace_fragment:fd,colorspace_pars_fragment:dd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:gd,envmap_pars_vertex:_d,envmap_physical_pars_fragment:Rd,envmap_vertex:xd,fog_vertex:vd,fog_pars_vertex:yd,fog_fragment:Sd,fog_pars_fragment:Md,gradientmap_pars_fragment:bd,lightmap_pars_fragment:Td,lights_lambert_fragment:wd,lights_lambert_pars_fragment:Ad,lights_pars_begin:Ed,lights_toon_fragment:Cd,lights_toon_pars_fragment:Pd,lights_phong_fragment:Id,lights_phong_pars_fragment:Ld,lights_physical_fragment:Dd,lights_physical_pars_fragment:Nd,lights_fragment_begin:Ud,lights_fragment_maps:Fd,lights_fragment_end:Od,lightprobes_pars_fragment:Bd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:kd,logdepthbuf_pars_vertex:Vd,logdepthbuf_vertex:Gd,map_fragment:Hd,map_pars_fragment:Wd,map_particle_fragment:Xd,map_particle_pars_fragment:qd,metalnessmap_fragment:Yd,metalnessmap_pars_fragment:Zd,morphinstance_vertex:Jd,morphcolor_vertex:$d,morphnormal_vertex:Kd,morphtarget_pars_vertex:Qd,morphtarget_vertex:jd,normal_fragment_begin:t2,normal_fragment_maps:e2,normal_pars_fragment:n2,normal_pars_vertex:i2,normal_vertex:s2,normalmap_pars_fragment:r2,clearcoat_normal_fragment_begin:a2,clearcoat_normal_fragment_maps:o2,clearcoat_pars_fragment:l2,iridescence_pars_fragment:c2,opaque_fragment:h2,packing:u2,premultiplied_alpha_fragment:f2,project_vertex:d2,dithering_fragment:p2,dithering_pars_fragment:m2,roughnessmap_fragment:g2,roughnessmap_pars_fragment:_2,shadowmap_pars_fragment:x2,shadowmap_pars_vertex:v2,shadowmap_vertex:y2,shadowmask_pars_fragment:S2,skinbase_vertex:M2,skinning_pars_vertex:b2,skinning_vertex:T2,skinnormal_vertex:w2,specularmap_fragment:A2,specularmap_pars_fragment:E2,tonemapping_fragment:R2,tonemapping_pars_fragment:C2,transmission_fragment:P2,transmission_pars_fragment:I2,uv_pars_fragment:L2,uv_pars_vertex:D2,uv_vertex:N2,worldpos_vertex:U2,background_vert:F2,background_frag:O2,backgroundCube_vert:B2,backgroundCube_frag:z2,cube_vert:k2,cube_frag:V2,depth_vert:G2,depth_frag:H2,distance_vert:W2,distance_frag:X2,equirect_vert:q2,equirect_frag:Y2,linedashed_vert:Z2,linedashed_frag:J2,meshbasic_vert:$2,meshbasic_frag:K2,meshlambert_vert:Q2,meshlambert_frag:j2,meshmatcap_vert:t5,meshmatcap_frag:e5,meshnormal_vert:n5,meshnormal_frag:i5,meshphong_vert:s5,meshphong_frag:r5,meshphysical_vert:a5,meshphysical_frag:o5,meshtoon_vert:l5,meshtoon_frag:c5,points_vert:h5,points_frag:u5,shadow_vert:f5,shadow_frag:d5,sprite_vert:p5,sprite_frag:m5},pt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},Jn={basic:{uniforms:ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:ke([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:ke([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:ke([pt.points,pt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:ke([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:ke([pt.common,pt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:ke([pt.sprite,pt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:ke([pt.common,pt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:ke([pt.lights,pt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Jn.physical={uniforms:ke([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var W0={r:0,b:0,g:0},g5=new fe,yh=new It;yh.set(-1,0,0,0,1,0,0,0,1);function _5(s,t,e,n,i,r){let a=new qt(0),o=i===!0?0:1,l,c,h=null,f=0,u=null;function d(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let M=y.backgroundBlurriness>0;w=t.get(w,M)}return w}function g(y){let w=!1,M=d(y);M===null?p(a,o):M&&M.isColor&&(p(M,1),w=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(y,w){let M=d(w);M&&M.isCubeTexture?(c===void 0&&(c=new je(new Gs(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:cs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g5.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yh),c.material.toneMapped=Vt.getTransfer(M.colorSpace)!==Zt,(h!==M||f!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new je(new hi(2,2),new tn({name:"BackgroundMaterial",uniforms:cs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(M.colorSpace)!==Zt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(W0,b1(s)),e.buffers.color.setClear(W0.r,W0.g,W0.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:_,dispose:m}}function x5(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(D,U,k,I,V){let H=!1,O=f(D,I,k,U);r!==O&&(r=O,c(r.object)),H=d(D,I,k,V),H&&g(D,I,k,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(D,U,k,I),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function f(D,U,k,I){let V=I.wireframe===!0,H=n[U.id];H===void 0&&(H={},n[U.id]=H);let O=D.isInstancedMesh===!0?D.id:0,j=H[O];j===void 0&&(j={},H[O]=j);let X=j[k.id];X===void 0&&(X={},j[k.id]=X);let Q=X[V];return Q===void 0&&(Q=u(l()),X[V]=Q),Q}function u(D){let U=[],k=[],I=[];for(let V=0;V<e;V++)U[V]=0,k[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:I,object:D,attributes:{},index:null}}function d(D,U,k,I){let V=r.attributes,H=U.attributes,O=0,j=k.getAttributes();for(let X in j)if(j[X].location>=0){let tt=V[X],_t=H[X];if(_t===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor)),tt===void 0||tt.attribute!==_t||_t&&tt.data!==_t.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function g(D,U,k,I){let V={},H=U.attributes,O=0,j=k.getAttributes();for(let X in j)if(j[X].location>=0){let tt=H[X];tt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let _t={};_t.attribute=tt,tt&&tt.data&&(_t.data=tt.data),V[X]=_t,O++}r.attributes=V,r.attributesNum=O,r.index=I}function _(){let D=r.newAttributes;for(let U=0,k=D.length;U<k;U++)D[U]=0}function p(D){m(D,0)}function m(D,U){let k=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;k[D]=1,I[D]===0&&(s.enableVertexAttribArray(D),I[D]=1),V[D]!==U&&(s.vertexAttribDivisor(D,U),V[D]=U)}function y(){let D=r.newAttributes,U=r.enabledAttributes;for(let k=0,I=U.length;k<I;k++)U[k]!==D[k]&&(s.disableVertexAttribArray(k),U[k]=0)}function w(D,U,k,I,V,H,O){O===!0?s.vertexAttribIPointer(D,U,k,V,H):s.vertexAttribPointer(D,U,k,I,V,H)}function M(D,U,k,I){_();let V=I.attributes,H=k.getAttributes(),O=U.defaultAttributeValues;for(let j in H){let X=H[j];if(X.location>=0){let Q=V[j];if(Q===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let tt=Q.normalized,_t=Q.itemSize,Ct=t.get(Q);if(Ct===void 0)continue;let Y=Ct.buffer,lt=Ct.type,vt=Ct.bytesPerElement,wt=lt===s.INT||lt===s.UNSIGNED_INT||Q.gpuType===l0;if(Q.isInterleavedBufferAttribute){let mt=Q.data,Nt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,_e=Q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Et=0;Et<X.locationSize;Et++)m(X.location+Et,mt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Et=0;Et<X.locationSize;Et++)p(X.location+Et);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Et=0;Et<X.locationSize;Et++)w(X.location+Et,_t/X.locationSize,lt,tt,Nt*vt,(_e+_t/X.locationSize*Et)*vt,wt)}else{if(Q.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)m(X.location+mt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<X.locationSize;mt++)p(X.location+mt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let mt=0;mt<X.locationSize;mt++)w(X.location+mt,_t/X.locationSize,lt,tt,_t*vt,_t/X.locationSize*mt*vt,wt)}}else if(O!==void 0){let tt=O[j];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(X.location,tt);break;case 3:s.vertexAttrib3fv(X.location,tt);break;case 4:s.vertexAttrib4fv(X.location,tt);break;default:s.vertexAttrib1fv(X.location,tt)}}}}y()}function T(){R();for(let D in n){let U=n[D];for(let k in U){let I=U[k];for(let V in I){let H=I[V];for(let O in H)h(H[O].object),delete H[O];delete I[V]}}delete n[D]}}function A(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let k in U){let I=U[k];for(let V in I){let H=I[V];for(let O in H)h(H[O].object),delete H[O];delete I[V]}}delete n[D.id]}function x(D){for(let U in n){let k=n[U];for(let I in k){let V=k[I];if(V[D.id]===void 0)continue;let H=V[D.id];for(let O in H)h(H[O].object),delete H[O];delete V[D.id]}}}function b(D){for(let U in n){let k=n[U],I=D.isInstancedMesh===!0?D.id:0,V=k[I];if(V!==void 0){for(let H in V){let O=V[H];for(let j in O)h(O[j].object),delete O[j];delete V[H]}delete k[I],Object.keys(k).length===0&&delete n[U]}}}function R(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function v5(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function y5(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==On&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==dn&&x!==Un&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:A}}function S5(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Ln,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=s.get(f);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,w=y*4,M=m.clippingState||null;l.value=M,M=h(g,u,w,d);for(let T=0;T!==w;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,M=d;w!==_;++w,M+=4)a.copy(f[w]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Gr=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gs(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:rs});r.uniforms.tEquirect.value=e;let a=new je(i,r),o=e.minFilter;return e.minFilter===Dn&&(e.minFilter=Le),new Ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Qc=256,M5=3,b5=20,Sh=256,Mh=16,T5=3,w5=new W,A5=new qt,q0=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new je(new Gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=w5}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(A5));let p=new Ws(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qc,Yc(t))}_fromTexture(t,e){t.mapping===os||t.mapping===Ys?this._setSize(t.image.length===0?Qc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jc(t,!1,!1),n=Math.log2(t)-M5;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===os||t.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=th()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E5(),this._integrationMaterial=R5());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mh);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-T5)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sh*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C5());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function jc(s,t,e){return new Gr(s,{minFilter:Dn,generateMipmaps:t,type:Fn,colorSpace:_r,depthBuffer:e})}function Hr(s,t,e){return new tn({name:s,uniforms:t,vertexShader:Ot.cube_vert,fragmentShader:e,side:qe,blending:rs,depthTest:!1,depthWrite:!1})}function E5(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function R5(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C5(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b5}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function th(){return Hr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eh(){return Hr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function P5(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===r0||d===a0)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Gr(g.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===r0||d===a0,_=d===os||d===Ys;if(g||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new q0(s)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new q0(s)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===r0?u.mapping=os:d===a0&&(u.mapping=Ys),u}function l(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function I5(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&mr("WebGLRenderer: "+n+" extension not supported."),i}}}function L5(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function f(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,w=p.count>=65535?Tr:br,M=new w(Math.ceil(y/3)*6,1),T=M.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,R=0;b<y;b+=3){let C=x[b+0],D=x[b+1],U=x[b+2];T[R++]=C,T[R++]=D,T[R++]=D,T[R++]=U,T[R++]=U,T[R++]=C}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let R=x+0,C=x+1,D=x+2;T[b++]=R,T[b++]=C,T[b++]=C,T[b++]=D,T[b++]=D,T[b++]=R}}M.version=m;let A=r.get(g);A&&t.remove(A),r.set(g,M)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in i){let _=i[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function D5(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N5(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function U5(s,t,e){let n=new WeakMap,i=new ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let M=o.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*T*4*f),x=new Sr(A,M,T,f);x.type=Un,x.needsUpdate=!0;let b=w*4;for(let C=0;C<f;C++){let D=p[C],U=m[C],k=y[C],I=M*T*4*C;for(let V=0;V<D.count;V++){let H=V*b;d===!0&&(i.fromBufferAttribute(D,V),A[I+H+0]=i.x,A[I+H+1]=i.y,A[I+H+2]=i.z,A[I+H+3]=0),g===!0&&(i.fromBufferAttribute(U,V),A[I+H+4]=i.x,A[I+H+5]=i.y,A[I+H+6]=i.z,A[I+H+7]=0),_===!0&&(i.fromBufferAttribute(k,V),A[I+H+8]=i.x,A[I+H+9]=i.y,A[I+H+10]=i.z,A[I+H+11]=k.itemSize===4?i.w:1)}}u={count:f,texture:x,size:new Gt(M,T)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function F5(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var O5={[n1]:"LINEAR_TONE_MAPPING",[i1]:"REINHARD_TONE_MAPPING",[s1]:"CINEON_TONE_MAPPING",[r1]:"ACES_FILMIC_TONE_MAPPING",[o1]:"AGX_TONE_MAPPING",[l1]:"NEUTRAL_TONE_MAPPING",[a1]:"CUSTOM_TONE_MAPPING"};function B5(s,t,e,n,i,r){let a=new ze(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qn;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let f=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new je(h,f),d=new Hs(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,w=[],M=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(T,A)}},this.setEffects=function(T){w=T,M=w.length>0&&w[0].isRenderPass===!0;let A=a.width,x=a.height;w.length>0&&o===null&&(o=new ze(A,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new ze(A,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&w.some(R=>R.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new ci(A,x),r===!0&&(c.format=ui,c.type=ls)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let R=0;R<w.length;R++){let C=w[R];C.setSize&&C.setSize(A,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,A){if(p||T.toneMapping===Yn&&w.length===0)return!1;if(y=A,A!==null){let x=A.width,b=A.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Yn,!0},this.hasRenderPass=function(){return M},this.end=function(T,A){T.toneMapping=m,p=!0;let x=a,b=o;for(let R=0;R<w.length;R++){let C=w[R];C.enabled!==!1&&(C.render(T,b,x,A),C.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,f.defines={},Vt.getTransfer(g)===Zt&&(f.defines.SRGB_TRANSFER="");let R=O5[_];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var bh=new Qe,Th=new ci(1,1),wh=new Ar(1),Ah=new Sr,Eh=new Va,Rh=new wr,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function $s(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=nh[i];if(r===void 0&&(r=new Float32Array(i),nh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Z0(s,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function z5(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function k5(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),be(e,t)}}function V5(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),be(e,t)}}function G5(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),be(e,t)}}function H5(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;ah.set(n),s.uniformMatrix2fv(this.addr,!1,ah),be(e,n)}}function W5(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;rh.set(n),s.uniformMatrix3fv(this.addr,!1,rh),be(e,n)}}function X5(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;sh.set(n),s.uniformMatrix4fv(this.addr,!1,sh),be(e,n)}}function q5(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Y5(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),be(e,t)}}function Z5(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),be(e,t)}}function J5(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),be(e,t)}}function $5(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function K5(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),be(e,t)}}function Q5(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),be(e,t)}}function j5(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),be(e,t)}}function J0(s){return s.version===0&&(s.compareFunction=v1,s.needsUpdate=!0),s}function tp(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=J0(Th):r=bh,e.setTexture2D(t||r,i)}function ep(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Eh,i)}function np(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=J0(wh):r=Rh,e.setTextureCube(t||r,i)}function ip(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ah,i)}function sp(s){switch(s){case 5126:return z5;case 35664:return k5;case 35665:return V5;case 35666:return G5;case 35674:return H5;case 35675:return W5;case 35676:return X5;case 5124:case 35670:return q5;case 35667:case 35671:return Y5;case 35668:case 35672:return Z5;case 35669:case 35673:return J5;case 5125:return $5;case 36294:return K5;case 36295:return Q5;case 36296:return j5;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return ep;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return ip}}function rp(s,t){s.uniform1fv(this.addr,t)}function ap(s,t){let e=$s(t,this.size,2);s.uniform2fv(this.addr,e)}function op(s,t){let e=$s(t,this.size,3);s.uniform3fv(this.addr,e)}function lp(s,t){let e=$s(t,this.size,4);s.uniform4fv(this.addr,e)}function cp(s,t){let e=$s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function hp(s,t){let e=$s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function up(s,t){let e=$s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function fp(s,t){s.uniform1iv(this.addr,t)}function dp(s,t){s.uniform2iv(this.addr,t)}function pp(s,t){s.uniform3iv(this.addr,t)}function mp(s,t){s.uniform4iv(this.addr,t)}function gp(s,t){s.uniform1uiv(this.addr,t)}function _p(s,t){s.uniform2uiv(this.addr,t)}function xp(s,t){s.uniform3uiv(this.addr,t)}function vp(s,t){s.uniform4uiv(this.addr,t)}function yp(s,t,e){let n=this.cache,i=t.length,r=Z0(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),be(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=J0(Th):a=bh;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Sp(s,t,e){let n=this.cache,i=t.length,r=Z0(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Eh,r[a])}function Mp(s,t,e){let n=this.cache,i=t.length,r=Z0(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),be(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=J0(wh):a=Rh;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function bp(s,t,e){let n=this.cache,i=t.length,r=Z0(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Ah,r[a])}function Tp(s){switch(s){case 5126:return rp;case 35664:return ap;case 35665:return op;case 35666:return lp;case 35674:return cp;case 35675:return hp;case 35676:return up;case 5124:case 35670:return fp;case 35667:case 35671:return dp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return gp;case 36294:return _p;case 36295:return xp;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return Sp;case 35680:case 36300:case 36308:case 36293:return Mp;case 36289:case 36303:case 36311:case 36292:return bp}}var C1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sp(e.type)}},P1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tp(e.type)}},I1=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},E1=/(\w+)(\])?(\[|\.)?/g;function oh(s,t){s.seq.push(t),s.map[t.id]=t}function wp(s,t,e){let n=s.name,i=n.length;for(E1.lastIndex=0;;){let r=E1.exec(n),a=E1.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){oh(e,c===void 0?new C1(o,s,t):new P1(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new I1(o),oh(e,f)),e=f}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);wp(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function lh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ap=37297,Ep=0;function Rp(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ch=new It;function Cp(s){Vt._getMatrix(ch,Vt.workingColorSpace,s);let t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(s)){case xr:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function hh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Rp(s.getShaderSource(t),o)}else return r}function Pp(s,t){let e=Cp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ip={[n1]:"Linear",[i1]:"Reinhard",[s1]:"Cineon",[r1]:"ACESFilmic",[o1]:"AgX",[l1]:"Neutral",[a1]:"Custom"};function Lp(s,t){let e=Ip[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var X0=new W;function Dp(){Vt.getLuminanceCoefficients(X0);let s=X0.x.toFixed(4),t=X0.y.toFixed(4),e=X0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Np(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function Up(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fp(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Vr(s){return s!==""}function uh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Op=/^[ \t]*#include +<([\w\d./]+)>/gm;function L1(s){return s.replace(Op,Bp)}function Bp(s,t){let e=Ot[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return L1(e)}var zp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(s){return s.replace(zp,kp)}function kp(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ph(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Vp={[Pr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function Gp(s){return Vp[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hp={[Ys]:"ENVMAP_MODE_REFRACTION"};function Wp(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Hp[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xp={[e1]:"ENVMAP_BLENDING_MULTIPLY",[Ic]:"ENVMAP_BLENDING_MIX",[Lc]:"ENVMAP_BLENDING_ADD"};function qp(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Xp[s.combine]||"ENVMAP_BLENDING_NONE"}function Yp(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Gp(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wp(e),f=qp(e),u=Np(e),d=Up(r),g=i.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(_=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Lp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Pp("linearToOutputTexel",e.outputColorSpace),Dp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),a=L1(a),a=uh(a,e),a=fh(a,e),o=L1(o),o=uh(o,e),o=fh(o,e),a=dh(a),o=dh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===y1?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===y1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+a,w=m+p+o,M=lh(i,i.VERTEX_SHADER,y),T=lh(i,i.FRAGMENT_SHADER,w);i.attachShader(g,M),i.attachShader(g,T),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function A(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(g)||"",U=i.getShaderInfoLog(M)||"",k=i.getShaderInfoLog(T)||"",I=D.trim(),V=U.trim(),H=k.trim(),O=!0,j=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,T);else{let X=hh(i,M,"vertex"),Q=hh(i,T,"fragment");Pt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+X+`
`+Q)}else I!==""?Rt("WebGLProgram: Program Info Log:",I):(V===""||H==="")&&(j=!1);j&&(C.diagnostics={runnable:O,programLog:I,vertexShader:{log:V,prefix:_},fragmentShader:{log:H,prefix:p}})}i.deleteShader(M),i.deleteShader(T),x=new Js(i,g),b=Fp(i,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(g,Ap)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ep++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var Zp=0,D1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new N1(t),e.set(t,n)),n}},N1=class{constructor(t){this.id=Zp++,this.code=t,this.usedTimes=0}};function Jp(s){return s===Fi||s===Or||s===Br}function $p(s,t,e,n,i,r){let a=new Mr,o=new D1,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,R,C,D,U){let k=C.fog,I=D.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||V,H),j=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Rt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=Q!==void 0?Q.length:0,_t=0;I.morphAttributes.position!==void 0&&(_t=1),I.morphAttributes.normal!==void 0&&(_t=2),I.morphAttributes.color!==void 0&&(_t=3);let Ct,Y,lt,vt;if(j){let dt=Jn[j];Ct=dt.vertexShader,Y=dt.fragmentShader}else{Ct=x.vertexShader,Y=x.fragmentShader;let dt=o.getVertexShaderStage(x),$t=o.getFragmentShaderStage(x);o.update(x,dt,$t),lt=dt.id,vt=$t.id}let wt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,_e=D.isBatchedMesh===!0,Et=!!x.map,Jt=!!x.matcap,Qt=!!O,Bt=Qt&&O.isPMREMTexture===!0,Pe=!!x.aoMap,ye=!!x.lightMap,$e=!!x.bumpMap&&x.wireframe===!1,oe=!!x.normalMap,kn=!!x.displacementMap,we=!!x.emissiveMap,xn=!!x.metalnessMap,vn=!!x.roughnessMap,yn=x.anisotropy>0,N=x.clearcoat>0,Sn=x.diffuseRoughness>0,se=x.dispersion>0,re=x.retroreflectivity>0,ft=x.iridescence>0,Se=x.sheen>0,At=x.transmission>0,Lt=yn&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,B=N&&!!x.clearcoatRoughnessMap,et=Sn&&!!x.diffuseRoughnessMap,K=ft&&!!x.iridescenceMap,st=ft&&!!x.iridescenceThicknessMap,ht=Se&&!!x.sheenColorMap,Z=Se&&!!x.sheenRoughnessMap,J=!!x.specularMap,at=!!x.specularColorMap,P=!!x.specularIntensityMap,$=At&&!!x.transmissionMap,q=At&&!!x.thicknessMap,ot=!!x.gradientMap,it=!!x.alphaMap,rt=x.alphaTest>0,bt=!!x.alphaHash,Ft=!!x.extensions,nt=Yn;x.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(nt=s.toneMapping);let Tt=Bt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ut={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ct,fragmentShader:Y,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:_e,batchingColor:_e&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,outputColorSpace:wt===null?s.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Et,matcap:Jt,envMap:Qt,envMapMode:Qt&&O.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?Tt.length-1:null,envMapSize:Bt?Tt[0].width:null,aoMap:Pe,lightMap:ye,bumpMap:$e,normalMap:oe,displacementMap:kn,emissiveMap:we,normalMapObjectSpace:oe&&x.normalMapType===Uc,normalMapTangentSpace:oe&&x.normalMapType===g1,packedNormalMap:oe&&x.normalMapType===g1&&Jp(x.normalMap.format),metalnessMap:xn,roughnessMap:vn,anisotropy:yn,anisotropyMap:Lt,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:Sn,diffuseRoughnessMap:et,dispersion:se,retroreflection:re,iridescence:ft,iridescenceMap:K,iridescenceThicknessMap:st,sheen:Se,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:J,specularColorMap:at,specularIntensityMap:P,transmission:At,transmissionMap:$,thicknessMap:q,gradientMap:ot,opaque:x.transparent===!1&&x.blending===qs&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:rt,alphaHash:bt,combine:x.combine,mapUv:Et&&d(x.map.channel),aoMapUv:Pe&&d(x.aoMap.channel),lightMapUv:ye&&d(x.lightMap.channel),bumpMapUv:$e&&d(x.bumpMap.channel),normalMapUv:oe&&d(x.normalMap.channel),displacementMapUv:kn&&d(x.displacementMap.channel),emissiveMapUv:we&&d(x.emissiveMap.channel),metalnessMapUv:xn&&d(x.metalnessMap.channel),roughnessMapUv:vn&&d(x.roughnessMap.channel),anisotropyMapUv:Lt&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:at&&d(x.specularColorMap.channel),specularIntensityMapUv:P&&d(x.specularIntensityMap.channel),transmissionMapUv:$&&d(x.transmissionMap.channel),thicknessMapUv:q&&d(x.thicknessMap.channel),alphaMapUv:it&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(oe||yn),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Et||it),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&oe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Et&&x.map.isVideoTexture===!0&&Vt.getTransfer(x.map.colorSpace)===Zt,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(x.emissiveMap.colorSpace)===Zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ft&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&x.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=u[x.type],R;if(b){let C=Jn[b];R=Jc.clone(C.uniforms)}else R=x.uniforms;return R}function w(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new Yp(s,b,x,i),c.push(R),h.set(b,R)),R}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:A}}function Kp(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Qp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function mh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,_,p,m){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},s[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=m),t++,y}function l(u,d,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let w=o(u,d,g,_,p,m);g.transmission>0?n.push(w):g.transparent===!0?i.push(w):e.push(w)}function c(u,d,g,_,p,m){let y=o(u,d,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?i.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||Qp),n.length>1&&n.sort(d||mh),i.length>1&&i.sort(d||mh)}function f(){for(let u=t,d=s.length;u<d;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function jp(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new gh,s.set(n,[a])):i>=r.length?(a=new gh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function t3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new qt};break;case"SpotLight":e={position:new W,direction:new W,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function e3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var n3=0;function i3(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function s3(s){let t=new t3,e=e3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let i=new W,r=new fe,a=new fe;function o(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,y=0,w=0,M=0,T=0,A=0,x=0,b=0,R=0,C=0;c.sort(i3);for(let U=0,k=c.length;U<k;U++){let I=c[U],V=I.color,H=I.intensity,O=I.distance,j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Fi?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*H,f+=V.g*H,u+=V.b*H;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],H);C++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,tt=e.get(I);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=j;let _t=Q.getViewportCount();for(let Ct=0;Ct<_t;Ct++)n.sunShadowMatrix[_+Ct]=Q.getMatrix(Ct),n.sunShadowCascade[_+Ct]=Q._cascadeData[Ct];_+=_t,g++}n.sun[d]=X,d++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,tt=e.get(I);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize=Q.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=X,p++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(V).multiplyScalar(H),X.distance=O,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[y]=X;let Q=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Q.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[y]=Q.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize=Q.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=j,x++}y++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(V).multiplyScalar(H),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=X,w++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Q=I.shadow,tt=e.get(I);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize=Q.mapSize,tt.shadowCameraNear=Q.camera.near,tt.shadowCameraFar=Q.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=I.shadow.matrix,A++}n.point[m]=X,m++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(H),X.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[M]=X,M++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==y||D.rectAreaLength!==w||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==A||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=y,D.rectAreaLength=w,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=A,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=C,n.version=n3++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),u++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function _h(s){let t=new s3(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r3(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new _h(s),t.set(i,[o])):r>=a.length?(o=new _h(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l3=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],c3=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],xh=new fe,kr=new W,R1=new W;function h3(s,t,e){let n=new ss,i=new Gt,r=new Gt,a=new ie,o=new qa,l=new Ya,c={},h=e.maxTextureSize,f={[Ui]:qe,[qe]:Ui,[fn]:fn},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:a3,fragmentShader:o3}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new qn;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let m=this.type;this.render=function(A,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===fc&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let R=s.getRenderTarget(),C=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),U=s.state;U.setBlending(rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=m!==this.type;k&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=A.length;I<V;I++){let H=A[I],O=H.shadow;if(O===void 0){Rt("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let j=O.getFrameExtents();i.multiply(j),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,O.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Xs){if(H.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ze(i.x,i.y,{format:Fi,type:Fn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new ci(i.x,i.y,Un),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=li,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ce,O.map.depthTexture.magFilter=Ce}else H.isPointLight?(O.map=new Gr(i.x),O.map.depthTexture=new Ar(i.x,Nn)):(O.map=new ze(i.x,i.y),O.map.depthTexture=new ci(i.x,i.y,Nn)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=li,this.type===Pr?(O.map.depthTexture.compareFunction=X?x1:_1,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ce,O.map.depthTexture.magFilter=Ce);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,b);let tt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let _t=0;_t<Q;_t++){let Ct=O.getCamera(_t);if(H.isPointLight){let Y=O.camera,lt=O.matrix,vt=H.distance||Y.far;vt!==Y.far&&(Y.far=vt,Y.updateProjectionMatrix()),kr.setFromMatrixPosition(H.matrixWorld),Y.position.copy(kr),R1.copy(Y.position),R1.add(l3[_t]),Y.up.copy(c3[_t]),Y.lookAt(R1),Y.updateMatrixWorld(),lt.makeTranslation(-kr.x,-kr.y,-kr.z),xh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(xh,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,_t),s.clear();else{_t===0&&(s.setRenderTarget(O.map),s.clear());let Y=O.getViewport(_t);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=O.getFrustum(_t),M(x,b,Ct,H,tt,this.type)}O.isPointLightShadow!==!0&&this.type===Xs&&y(O,b),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(R,C,D)};function y(A,x){let b=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new ze(i.x,i.y,{format:Fi,type:Fn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(x,null,b,u,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(x,null,b,d,_,null)}function w(A,x,b,R){let C=null,D=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,k=x.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let V=I[k];V===void 0&&(V=C.clone(),I[k]=V,x.addEventListener("dispose",T)),C=V}if(C.visible=x.visible,C.wireframe=x.wireframe,R===Xs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=s.properties.get(C);U.light=b}return C}function M(A,x,b,R,C,D){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===Xs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let I=t.update(A),V=A.material;if(Array.isArray(V)){let H=I.groups;for(let O=0,j=H.length;O<j;O++){let X=H[O],Q=V[X.materialIndex];if(Q&&Q.visible){let tt=w(A,Q,R,D);A.onBeforeShadow(s,A,x,b,I,tt,X),s.renderBufferDirect(b,null,I,tt,A,X),A.onAfterShadow(s,A,x,b,I,tt,X)}}}else if(V.visible){let H=w(A,V,R,D);A.onBeforeShadow(s,A,x,b,I,H,null),s.renderBufferDirect(b,null,I,H,A,null),A.onAfterShadow(s,A,x,b,I,H,null)}}let k=A.children;for(let I=0,V=k.length;I<V;I++)M(k[I],x,b,R,C,D)}function T(A){A.target.removeEventListener("dispose",T);for(let b in c){let R=c[b],C=A.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function u3(s,t){function e(){let P=!1,$=new ie,q=null,ot=new ie(0,0,0,0);return{setMask:function(it){q!==it&&!P&&(s.colorMask(it,it,it,it),q=it)},setLocked:function(it){P=it},setClear:function(it,rt,bt,Ft,nt){nt===!0&&(it*=Ft,rt*=Ft,bt*=Ft),$.set(it,rt,bt,Ft),ot.equals($)===!1&&(s.clearColor(it,rt,bt,Ft),ot.copy($))},reset:function(){P=!1,q=null,ot.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,q=null,ot=null,it=null;return{setReversed:function(rt){if($!==rt){let bt=t.get("EXT_clip_control");rt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),$=rt;let Ft=it;it=null,this.setClear(Ft)}},getReversed:function(){return $},setTest:function(rt){rt?mt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(rt){q!==rt&&!P&&(s.depthMask(rt),q=rt)},setFunc:function(rt){if($&&(rt=qc[rt]),ot!==rt){switch(rt){case Ca:s.depthFunc(s.NEVER);break;case Pa:s.depthFunc(s.ALWAYS);break;case Ia:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case La:s.depthFunc(s.EQUAL);break;case Da:s.depthFunc(s.GEQUAL);break;case Na:s.depthFunc(s.GREATER);break;case Ua:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=rt}},setLocked:function(rt){P=rt},setClear:function(rt){it!==rt&&(it=rt,$&&(rt=1-rt),s.clearDepth(rt))},reset:function(){P=!1,q=null,ot=null,it=null,$=!1}}}function i(){let P=!1,$=null,q=null,ot=null,it=null,rt=null,bt=null,Ft=null,nt=null;return{setTest:function(Tt){P||(Tt?mt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Tt){$!==Tt&&!P&&(s.stencilMask(Tt),$=Tt)},setFunc:function(Tt,Ut,dt){(q!==Tt||ot!==Ut||it!==dt)&&(s.stencilFunc(Tt,Ut,dt),q=Tt,ot=Ut,it=dt)},setOp:function(Tt,Ut,dt){(rt!==Tt||bt!==Ut||Ft!==dt)&&(s.stencilOp(Tt,Ut,dt),rt=Tt,bt=Ut,Ft=dt)},setLocked:function(Tt){P=Tt},setClear:function(Tt){nt!==Tt&&(s.clearStencil(Tt),nt=Tt)},reset:function(){P=!1,$=null,q=null,ot=null,it=null,rt=null,bt=null,Ft=null,nt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,M=null,T=null,A=null,x=null,b=new qt(0,0,0),R=0,C=!1,D=null,U=null,k=null,I=null,V=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=j>=2);let Q=null,tt={},_t=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Y=new ie().fromArray(_t),lt=new ie().fromArray(Ct);function vt(P,$,q,ot){let it=new Uint8Array(4),rt=s.createTexture();s.bindTexture(P,rt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let bt=0;bt<q;bt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D($+bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return rt}let wt={};wt[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),wt[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),wt[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(Us),$e(!1),oe(Jo),mt(s.CULL_FACE),Pe(rs);function mt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Nt(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function _e(P,$){return u[P]!==$?(s.bindFramebuffer(P,$),u[P]=$,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=$),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=$),!0):!1}function Et(P,$){let q=g,ot=!1;if(P){q=d.get($),q===void 0&&(q=[],d.set($,q));let it=P.textures;if(q.length!==it.length||q[0]!==s.COLOR_ATTACHMENT0){for(let rt=0,bt=it.length;rt<bt;rt++)q[rt]=s.COLOR_ATTACHMENT0+rt;q.length=it.length,ot=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,ot=!0);ot&&s.drawBuffers(q)}function Jt(P){return _!==P?(s.useProgram(P),_=P,!0):!1}let Qt={[as]:s.FUNC_ADD,[pc]:s.FUNC_SUBTRACT,[mc]:s.FUNC_REVERSE_SUBTRACT};Qt[gc]=s.MIN,Qt[_c]=s.MAX;let Bt={[xc]:s.ZERO,[vc]:s.ONE,[yc]:s.SRC_COLOR,[jo]:s.SRC_ALPHA,[Ac]:s.SRC_ALPHA_SATURATE,[Tc]:s.DST_COLOR,[Mc]:s.DST_ALPHA,[Sc]:s.ONE_MINUS_SRC_COLOR,[t1]:s.ONE_MINUS_SRC_ALPHA,[wc]:s.ONE_MINUS_DST_COLOR,[bc]:s.ONE_MINUS_DST_ALPHA,[Ec]:s.CONSTANT_COLOR,[Rc]:s.ONE_MINUS_CONSTANT_COLOR,[Cc]:s.CONSTANT_ALPHA,[Pc]:s.ONE_MINUS_CONSTANT_ALPHA};function Pe(P,$,q,ot,it,rt,bt,Ft,nt,Tt){if(P===rs){p===!0&&(Nt(s.BLEND),p=!1);return}if(p===!1&&(mt(s.BLEND),p=!0),P!==dc){if(P!==m||Tt!==C){if((y!==as||T!==as)&&(s.blendEquation(s.FUNC_ADD),y=as,T=as),Tt)switch(P){case qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $o:s.blendFunc(s.ONE,s.ONE);break;case Ko:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Pt("WebGLState: Invalid blending: ",P);break}else switch(P){case qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $o:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ko:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qo:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",P);break}w=null,M=null,A=null,x=null,b.set(0,0,0),R=0,m=P,C=Tt}return}it=it||$,rt=rt||q,bt=bt||ot,($!==y||it!==T)&&(s.blendEquationSeparate(Qt[$],Qt[it]),y=$,T=it),(q!==w||ot!==M||rt!==A||bt!==x)&&(s.blendFuncSeparate(Bt[q],Bt[ot],Bt[rt],Bt[bt]),w=q,M=ot,A=rt,x=bt),(Ft.equals(b)===!1||nt!==R)&&(s.blendColor(Ft.r,Ft.g,Ft.b,nt),b.copy(Ft),R=nt),m=P,C=!1}function ye(P,$){P.side===fn?Nt(s.CULL_FACE):mt(s.CULL_FACE);let q=P.side===qe;$&&(q=!q),$e(q),P.blending===qs&&P.transparent===!1?Pe(rs):Pe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ot=P.stencilWrite;o.setTest(ot),ot&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),we(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function $e(P){D!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),D=P)}function oe(P){P!==hc?(mt(s.CULL_FACE),P!==U&&(P===Jo?s.cullFace(s.BACK):P===uc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),U=P}function kn(P){P!==k&&(O&&s.lineWidth(P),k=P)}function we(P,$,q){P?(mt(s.POLYGON_OFFSET_FILL),(I!==$||V!==q)&&(I=$,V=q,a.getReversed()&&($=-$,q=-q),s.polygonOffset($,q))):Nt(s.POLYGON_OFFSET_FILL)}function xn(P){P?mt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function vn(P){P===void 0&&(P=s.TEXTURE0+H-1),Q!==P&&(s.activeTexture(P),Q=P)}function yn(P,$,q){q===void 0&&(Q===null?q=s.TEXTURE0+H-1:q=Q);let ot=tt[q];ot===void 0&&(ot={type:void 0,texture:void 0},tt[q]=ot),(ot.type!==P||ot.texture!==$)&&(Q!==q&&(s.activeTexture(q),Q=q),s.bindTexture(P,$||wt[P]),ot.type=P,ot.texture=$)}function N(){let P=tt[Q];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Sn(){try{s.compressedTexImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function re(){try{s.texSubImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function ft(){try{s.texSubImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function Se(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function At(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function Lt(){try{s.texStorage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function E(){try{s.texStorage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function v(){try{s.texImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function B(){try{s.texImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function et(P){return f[P]!==void 0?f[P]:s.getParameter(P)}function K(P,$){f[P]!==$&&(s.pixelStorei(P,$),f[P]=$)}function st(P){Y.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function ht(P){lt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),lt.copy(P))}function Z(P,$){let q=c.get($);q===void 0&&(q=new WeakMap,c.set($,q));let ot=q.get(P);ot===void 0&&(ot=s.getUniformBlockIndex($,P.name),s.uniformBlockBinding($,ot,ot),q.set(P,ot))}function J(P,$,q){let it=c.get($).get(P);l[it]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,it,q),l[it]=q)}function at(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,tt={},u={},l={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,M=null,T=null,A=null,x=null,b=new qt(0,0,0),R=0,C=!1,D=null,U=null,k=null,I=null,V=null,Y.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Nt,bindFramebuffer:_e,drawBuffers:Et,useProgram:Jt,setBlending:Pe,setMaterial:ye,setFlipSided:$e,setCullFace:oe,setLineWidth:kn,setPolygonOffset:we,setScissorTest:xn,activeTexture:vn,bindTexture:yn,unbindTexture:N,compressedTexImage2D:Sn,compressedTexImage3D:se,texImage2D:v,texImage3D:B,pixelStorei:K,getParameter:et,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Lt,texStorage3D:E,texSubImage2D:re,texSubImage3D:ft,compressedTexSubImage2D:Se,compressedTexSubImage3D:At,scissor:st,viewport:ht,reset:at}}function f3(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return p?new OffscreenCanvas(E,v):yr("canvas")}function y(E,v,B){let et=1,K=Lt(E);if((K.width>B||K.height>B)&&(et=B/Math.max(K.width,K.height)),et<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let st=Math.floor(et*K.width),ht=Math.floor(et*K.height);u===void 0&&(u=m(st,ht));let Z=v?m(st,ht):u;return Z.width=st,Z.height=ht,Z.getContext("2d").drawImage(E,0,0,st,ht),Rt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+ht+")."),Z}else return"data"in E&&Rt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function w(E){return E.generateMipmaps}function M(E){s.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(E,v,B,et,K,st=!1){if(E!==null){if(s[E]!==void 0)return s[E];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===s.RED&&(B===s.FLOAT&&(Z=s.R32F),B===s.HALF_FLOAT&&(Z=s.R16F),B===s.UNSIGNED_BYTE&&(Z=s.R8),B===s.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),B===s.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),v===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.R8UI),B===s.UNSIGNED_SHORT&&(Z=s.R16UI),B===s.UNSIGNED_INT&&(Z=s.R32UI),B===s.BYTE&&(Z=s.R8I),B===s.SHORT&&(Z=s.R16I),B===s.INT&&(Z=s.R32I)),v===s.RG&&(B===s.FLOAT&&(Z=s.RG32F),B===s.HALF_FLOAT&&(Z=s.RG16F),B===s.UNSIGNED_BYTE&&(Z=s.RG8),B===s.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),B===s.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RG8UI),B===s.UNSIGNED_SHORT&&(Z=s.RG16UI),B===s.UNSIGNED_INT&&(Z=s.RG32UI),B===s.BYTE&&(Z=s.RG8I),B===s.SHORT&&(Z=s.RG16I),B===s.INT&&(Z=s.RG32I)),v===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),B===s.UNSIGNED_INT&&(Z=s.RGB32UI),B===s.BYTE&&(Z=s.RGB8I),B===s.SHORT&&(Z=s.RGB16I),B===s.INT&&(Z=s.RGB32I)),v===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),B===s.UNSIGNED_INT&&(Z=s.RGBA32UI),B===s.BYTE&&(Z=s.RGBA8I),B===s.SHORT&&(Z=s.RGBA16I),B===s.INT&&(Z=s.RGBA32I)),v===s.RGB&&(B===s.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),B===s.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),v===s.RGBA){let J=st?xr:Vt.getTransfer(K);B===s.FLOAT&&(Z=s.RGBA32F),B===s.HALF_FLOAT&&(Z=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Z=J===Zt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),B===s.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(E,v){let B;return E?v===null||v===Nn||v===ls?B=s.DEPTH24_STENCIL8:v===Un?B=s.DEPTH32F_STENCIL8:v===Zs&&(B=s.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Nn||v===ls?B=s.DEPTH_COMPONENT24:v===Un?B=s.DEPTH_COMPONENT32F:v===Zs&&(B=s.DEPTH_COMPONENT16),B}function b(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ce&&E.minFilter!==Le?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function R(E){let v=new WeakRef(E);n.get(E).__ref=v,g.add(v),_.register(E,v,v)}function C(E){let v=n.get(E).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function D(E){k(E.target)}function U(E){I(E.target)}function k(E){E.removeEventListener("dispose",D),C(E),H(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function I(E){E.removeEventListener("dispose",U),C(E),j(E)}function V(){for(let E of g){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):k(v))}g.clear(),f.clear()}function H(E){let v=n.get(E);if(v.__webglInit===void 0)return;let B=E.source,et=d.get(B);if(et){let K=et[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&O(E),Object.keys(et).length===0&&d.delete(B)}n.remove(E)}function O(E){let v=n.get(E);s.deleteTexture(v.__webglTexture);let B=E.source,et=d.get(B);delete et[v.__cacheKey],a.memory.textures--}function j(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&k(B),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let st=0;st<v.__webglFramebuffer[K].length;st++)s.deleteFramebuffer(v.__webglFramebuffer[K][st]);else s.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)s.deleteFramebuffer(v.__webglFramebuffer[K]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=E.textures;for(let K=0,st=et.length;K<st;K++){let ht=n.get(et[K]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[K])}n.remove(E)}let X=0;function Q(){X=0}function tt(){return X}function _t(E){X=E}function Ct(){let E=X;return E>=i.maxTextures&&Rt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,E}function Y(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function lt(E,v){let B=n.get(E);if(E.isVideoTexture&&Se(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let et=E.image;if(et===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(B,E,v);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+v)}function vt(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ye(B,E,v);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+v)}function wt(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ye(B,E,v);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+v)}function mt(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){$e(B,E,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+v)}let Nt={[Fs]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[Fa]:s.MIRRORED_REPEAT},_e={[Ce]:s.NEAREST,[Dc]:s.NEAREST_MIPMAP_NEAREST,[Ir]:s.NEAREST_MIPMAP_LINEAR,[Le]:s.LINEAR,[o0]:s.LINEAR_MIPMAP_NEAREST,[Dn]:s.LINEAR_MIPMAP_LINEAR},Et={[Oc]:s.NEVER,[v1]:s.ALWAYS,[Bc]:s.LESS,[_1]:s.LEQUAL,[zc]:s.EQUAL,[x1]:s.GEQUAL,[kc]:s.GREATER,[Vc]:s.NOTEQUAL};function Jt(E,v){if(v.type===Un&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Le||v.magFilter===o0||v.magFilter===Ir||v.magFilter===Dn||v.minFilter===Le||v.minFilter===o0||v.minFilter===Ir||v.minFilter===Dn)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,Nt[v.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Nt[v.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Nt[v.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,_e[v.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,_e[v.minFilter]),v.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Et[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ce||v.minFilter!==Ir&&v.minFilter!==Dn||v.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Qt(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",D),R(v));let et=v.source,K=d.get(et);K===void 0&&(K={},d.set(et,K));let st=Y(v);if(st!==E.__cacheKey){K[st]===void 0&&(K[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[st].usedTimes++;let ht=K[E.__cacheKey];ht!==void 0&&(K[E.__cacheKey].usedTimes--,ht.usedTimes===0&&O(v)),E.__cacheKey=st,E.__webglTexture=K[st].texture}return B}function Bt(E,v,B){return Math.floor(Math.floor(E/B)/v)}function Pe(E,v,B,et){let st=E.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,B,et,v.data);else{st.sort((P,$)=>P.start-$.start);let ht=0;for(let P=1;P<st.length;P++){let $=st[ht],q=st[P],ot=$.start+$.count,it=Bt(q.start,v.width,4),rt=Bt($.start,v.width,4);q.start<=ot+1&&it===rt&&Bt(q.start+q.count-1,v.width,4)===it?$.count=Math.max($.count,q.start+q.count-$.start):(++ht,st[ht]=q)}st.length=ht+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let P=0,$=st.length;P<$;P++){let q=st[P],ot=Math.floor(q.start/4),it=Math.ceil(q.count/4),rt=ot%v.width,bt=Math.floor(ot/v.width),Ft=it,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(s.TEXTURE_2D,0,rt,bt,Ft,nt,B,et,v.data)}E.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function ye(E,v,B){let et=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=s.TEXTURE_3D);let K=Qt(E,v),st=v.source;e.bindTexture(et,E.__webglTexture,s.TEXTURE0+B);let ht=n.get(st);if(st.version!==ht.__version||K===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=Vt.getPrimaries(Vt.workingColorSpace),Tt=v.colorSpace===fi?null:Vt.getPrimaries(v.colorSpace),Ut=v.colorSpace===fi||nt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,i.maxTextureSize);J=At(v,J);let at=r.convert(v.format,v.colorSpace),P=r.convert(v.type),$=A(v.internalFormat,at,P,v.normalized,v.colorSpace,v.isVideoTexture);Jt(et,v);let q,ot=v.mipmaps,it=v.isVideoTexture!==!0,rt=ht.__version===void 0||K===!0,bt=st.dataReady,Ft=b(v,J);if(v.isDepthTexture)$=x(v.format===ui,v.type),rt&&(it?e.texStorage2D(s.TEXTURE_2D,1,$,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,$,J.width,J.height,0,at,P,null));else if(v.isDataTexture)if(ot.length>0){it&&rt&&e.texStorage2D(s.TEXTURE_2D,Ft,$,ot[0].width,ot[0].height);for(let nt=0,Tt=ot.length;nt<Tt;nt++)q=ot[nt],it?bt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,at,P,q.data):e.texImage2D(s.TEXTURE_2D,nt,$,q.width,q.height,0,at,P,q.data);v.generateMipmaps=!1}else it?(rt&&e.texStorage2D(s.TEXTURE_2D,Ft,$,J.width,J.height),bt&&Pe(v,J,at,P)):e.texImage2D(s.TEXTURE_2D,0,$,J.width,J.height,0,at,P,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){it&&rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,$,ot[0].width,ot[0].height,J.depth);for(let nt=0,Tt=ot.length;nt<Tt;nt++)if(q=ot[nt],v.format!==On)if(at!==null)if(it){if(bt)if(v.layerUpdates.size>0){let Ut=A1(q.width,q.height,v.format,v.type);for(let dt of v.layerUpdates){let $t=q.data.subarray(dt*Ut/q.data.BYTES_PER_ELEMENT,(dt+1)*Ut/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,dt,q.width,q.height,1,at,$t)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,J.depth,at,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,$,q.width,q.height,J.depth,0,q.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,J.depth,at,P,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,$,q.width,q.height,J.depth,0,at,P,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{it&&rt&&e.texStorage2D(s.TEXTURE_2D,Ft,$,ot[0].width,ot[0].height);for(let nt=0,Tt=ot.length;nt<Tt;nt++)q=ot[nt],v.format!==On?at!==null?it?bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,at,q.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,$,q.width,q.height,0,q.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?bt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,at,P,q.data):e.texImage2D(s.TEXTURE_2D,nt,$,q.width,q.height,0,at,P,q.data)}else if(v.isDataArrayTexture)if(it){if(rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,$,J.width,J.height,J.depth),bt)if(v.layerUpdates.size>0){let nt=A1(J.width,J.height,v.format,v.type);for(let Tt of v.layerUpdates){let Ut=J.data.subarray(Tt*nt/J.data.BYTES_PER_ELEMENT,(Tt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Tt,J.width,J.height,1,at,P,Ut)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,at,P,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,at,P,J.data);else if(v.isData3DTexture)it?(rt&&e.texStorage3D(s.TEXTURE_3D,Ft,$,J.width,J.height,J.depth),bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,at,P,J.data)):e.texImage3D(s.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,at,P,J.data);else if(v.isFramebufferTexture){if(rt)if(it)e.texStorage2D(s.TEXTURE_2D,Ft,$,J.width,J.height);else{let nt=J.width,Tt=J.height;for(let Ut=0;Ut<Ft;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,$,nt,Tt,0,at,P,null),nt>>=1,Tt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in s){let nt=s.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),J.parentNode!==nt){nt.appendChild(J),f.add(v),nt.onpaint=Tt=>{let Ut=Tt.changedElements;for(let dt of f)Ut.includes(dt.image)&&(dt.needsUpdate=!0)},nt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let Ut=s.RGBA,dt=s.RGBA,$t=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ut,dt,$t,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ot.length>0){if(it&&rt){let nt=Lt(ot[0]);e.texStorage2D(s.TEXTURE_2D,Ft,$,nt.width,nt.height)}for(let nt=0,Tt=ot.length;nt<Tt;nt++)q=ot[nt],it?bt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,at,P,q):e.texImage2D(s.TEXTURE_2D,nt,$,at,P,q);v.generateMipmaps=!1}else if(it){if(rt){let nt=Lt(J);e.texStorage2D(s.TEXTURE_2D,Ft,$,nt.width,nt.height)}bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,P,J)}else e.texImage2D(s.TEXTURE_2D,0,$,at,P,J);w(v)&&v.mipmapsAutoUpdate===!0&&M(et),ht.__version=st.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function $e(E,v,B){if(v.image.length!==6)return;let et=Qt(E,v),K=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+B);let st=n.get(K);if(K.version!==st.__version||et===!0){e.activeTexture(s.TEXTURE0+B);let ht=Vt.getPrimaries(Vt.workingColorSpace),Z=v.colorSpace===fi?null:Vt.getPrimaries(v.colorSpace),J=v.colorSpace===fi||ht===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,$=[];for(let dt=0;dt<6;dt++)!at&&!P?$[dt]=y(v.image[dt],!0,i.maxCubemapSize):$[dt]=P?v.image[dt].image:v.image[dt],$[dt]=At(v,$[dt]);let q=$[0],ot=r.convert(v.format,v.colorSpace),it=r.convert(v.type),rt=A(v.internalFormat,ot,it,v.normalized,v.colorSpace),bt=v.isVideoTexture!==!0,Ft=st.__version===void 0||et===!0,nt=K.dataReady,Tt=b(v,q);Jt(s.TEXTURE_CUBE_MAP,v);let Ut;if(v.isDepthTexture){if(rt=x(v.format===ui,v.type),Ft)if(bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,rt,q.width,q.height);else for(let dt=0;dt<6;dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,q.width,q.height,0,ot,it,null)}else if(at){bt&&Ft&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,rt,q.width,q.height);for(let dt=0;dt<6;dt++){Ut=$[dt].mipmaps;for(let $t=0;$t<Ut.length;$t++){let Ae=Ut[$t];v.format!==On?ot!==null?bt?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,0,0,Ae.width,Ae.height,ot,Ae.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,rt,Ae.width,Ae.height,0,Ae.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,0,0,Ae.width,Ae.height,ot,it,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,rt,Ae.width,Ae.height,0,ot,it,Ae.data)}}}else{if(Ut=v.mipmaps,bt&&Ft){Ut.length>0&&Tt++;let dt=Lt($[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,rt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(P){bt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$[dt].width,$[dt].height,ot,it,$[dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,$[dt].width,$[dt].height,0,ot,it,$[dt].data);for(let $t=0;$t<Ut.length;$t++){let Mi=Ut[$t].image[dt].image;bt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,0,0,Mi.width,Mi.height,ot,it,Mi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,rt,Mi.width,Mi.height,0,ot,it,Mi.data)}}else{bt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot,it,$[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,ot,it,$[dt]);for(let $t=0;$t<Ut.length;$t++){let Ae=Ut[$t];bt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,0,0,ot,it,Ae.image[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,rt,ot,it,Ae.image[dt])}}}w(v)&&v.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),st.__version=K.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function oe(E,v,B,et,K,st){let ht=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=A(B.internalFormat,ht,Z,B.normalized,B.colorSpace),at=n.get(v),P=n.get(B);if(P.__renderTarget=v,!at.__hasExternalTextures){let $=Math.max(1,v.width>>st),q=Math.max(1,v.height>>st);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,st,J,$,q,v.depth,0,ht,Z,null):e.texImage2D(K,st,J,$,q,0,ht,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),ft(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,K,P.__webglTexture,0,re(v)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,K,P.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function kn(E,v,B){if(s.bindRenderbuffer(s.RENDERBUFFER,E),v.depthBuffer){let et=v.depthTexture,K=et&&et.isDepthTexture?et.type:null,st=x(v.stencilBuffer,K),ht=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re(v),st,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,re(v),st,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,st,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,E)}else{let et=v.textures;for(let K=0;K<et.length;K++){let st=et[K],ht=r.convert(st.format,st.colorSpace),Z=r.convert(st.type),J=A(st.internalFormat,ht,Z,st.normalized,st.colorSpace);ft(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re(v),J,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,re(v),J,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,J,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(E,v,B){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(v.depthTexture);K.__renderTarget=v;let st=et?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||st.width!==v.width||st.height!==v.height)&&(st.width=v.width,st.height=v.height,v.depthTexture.needsUpdate=!0),et?mt(v.depthTexture,0):lt(v.depthTexture,0);let ht=K.__webglTexture,Z=re(v),J=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,at=v.depthTexture.format===ui?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===li)ft(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,J,ht,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,at,J,ht,0);else if(v.depthTexture.format===ui)ft(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,J,ht,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,at,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xn(E){let v=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let et=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",K)};et.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=et}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)we(v.__webglFramebuffer[et],E,et);else E.texture.mipmaps.length>0?we(v.__webglFramebuffer[0],E,0):we(v.__webglFramebuffer,E,0);else if(B){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=s.createRenderbuffer(),kn(v.__webglDepthbuffer[et],E,!1);else{let K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,st)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),kn(v.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function vn(E,v,B){let et=n.get(E);v!==void 0&&oe(et.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&xn(E)}function yn(E){let v=E.texture,B=n.get(E),et=n.get(v);E.addEventListener("dispose",U),R(E);let K=E.textures,st=E.isWebGLCubeRenderTarget===!0,ht=K.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=v.version,a.memory.textures++),st){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=s.createFramebuffer()}else B.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)B.__webglFramebuffer[Z]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ht)for(let Z=0,J=K.length;Z<J;Z++){let at=n.get(K[Z]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&ft(E)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];B.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let at=r.convert(J.format,J.colorSpace),P=r.convert(J.type),$=A(J.internalFormat,at,P,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),q=re(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,$,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),kn(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Jt(s.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)oe(B.__webglFramebuffer[Z][J],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else oe(B.__webglFramebuffer[Z],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(v)?M(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,J=K.length;Z<J;Z++){let at=K[Z],P=n.get(at),$=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,P.__webglTexture),Jt($,at),oe(B.__webglFramebuffer,E,at,s.COLOR_ATTACHMENT0+Z,$,0),w(at)&&M($)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Jt(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)oe(B.__webglFramebuffer[J],E,v,s.COLOR_ATTACHMENT0,Z,J);else oe(B.__webglFramebuffer,E,v,s.COLOR_ATTACHMENT0,Z,0);w(v)?M(Z):v.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&xn(E)}function N(E){let v=E.textures;for(let B=0,et=v.length;B<et;B++){let K=v[B];if(w(K)&&K.mipmapsAutoUpdate===!0){let st=T(E),ht=n.get(K).__webglTexture;e.bindTexture(st,ht),M(st),e.unbindTexture()}}}let Sn=[];function se(E){if(E.samples>0){if(ft(E)===!1){let v=E.textures,B=E.width,et=E.height,K=s.COLOR_BUFFER_BIT,st=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=n.get(E),Z=v.length>1;if(Z)for(let at=0;at<v.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let at=0;at<v.length;at++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let P=n.get(v[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,B,et,0,0,B,et,K,s.NEAREST),l===!0&&(Sn.length=0,Sn.push(s.COLOR_ATTACHMENT0+at),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Sn.push(st),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Sn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<v.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let P=n.get(v[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function re(E){return Math.min(i.maxSamples,E.samples)}function ft(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Se(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function At(E,v){let B=E.colorSpace,et=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==_r&&B!==fi&&(Vt.getTransfer(B)===Zt?(et!==On||K!==dn)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",B)),v}function Lt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=Q,this.getTextureUnits=tt,this.setTextureUnits=_t,this.setTexture2D=lt,this.setTexture2DArray=vt,this.setTexture3D=wt,this.setTextureCube=mt,this.rebindTextures=vn,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=xn,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ft,this.dispose=V}function d3(s,t){function e(n,i=fi){let r,a=Vt.getTransfer(i);if(n===dn)return s.UNSIGNED_BYTE;if(n===c0)return s.UNSIGNED_SHORT_4_4_4_4;if(n===h0)return s.UNSIGNED_SHORT_5_5_5_1;if(n===f1)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===d1)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===h1)return s.BYTE;if(n===u1)return s.SHORT;if(n===Zs)return s.UNSIGNED_SHORT;if(n===l0)return s.INT;if(n===Nn)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===Fn)return s.HALF_FLOAT;if(n===p1)return s.ALPHA;if(n===m1)return s.RGB;if(n===On)return s.RGBA;if(n===li)return s.DEPTH_COMPONENT;if(n===ui)return s.DEPTH_STENCIL;if(n===Lr)return s.RED;if(n===u0)return s.RED_INTEGER;if(n===Fi)return s.RG;if(n===f0)return s.RG_INTEGER;if(n===d0)return s.RGBA_INTEGER;if(n===Dr||n===Nr||n===Ur||n===Fr)if(a===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===p0||n===m0||n===g0||n===_0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===p0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===m0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===g0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===x0||n===v0||n===y0||n===S0||n===M0||n===Or||n===b0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===x0||n===v0)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===y0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===S0)return r.COMPRESSED_R11_EAC;if(n===M0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return r.COMPRESSED_RG11_EAC;if(n===b0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===T0||n===w0||n===A0||n===E0||n===R0||n===C0||n===P0||n===I0||n===L0||n===D0||n===N0||n===U0||n===F0||n===O0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===T0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===w0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===A0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===E0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===R0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===C0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===P0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===I0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===L0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===D0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===N0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===U0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===F0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===O0)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===B0||n===z0||n===k0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===B0)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===z0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===k0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===V0||n===G0||n===Br||n===H0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===V0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===G0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===H0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var p3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m3=`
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

}`,U1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:p3,fragmentShader:m3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},F1=class extends Wn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new U1,m={},y=e.getContextAttributes(),w=null,M=null,T=[],A=[],x=new Gt,b=null,R=null,C=new hn;C.viewport=new ie;let D=new hn;D.viewport=new ie;let U=[C,D],k=new s0,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let lt=T[Y];return lt===void 0&&(lt=new zs,T[Y]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Y){let lt=T[Y];return lt===void 0&&(lt=new zs,T[Y]=lt),lt.getGripSpace()},this.getHand=function(Y){let lt=T[Y];return lt===void 0&&(lt=new zs,T[Y]=lt),lt.getHandSpace()};function H(Y){let lt=A.indexOf(Y.inputSource);if(lt===-1)return;let vt=T[lt];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,c||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",j);for(let Y=0;Y<T.length;Y++){let lt=A[Y];lt!==null&&(A[Y]=null,T[Y].disconnect(lt))}I=null,V=null,p.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(w),d=null,u=null,f=null,i=null,M=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",O),i.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,wt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?ui:li,wt=y.stencil?ls:Nn);let Nt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Nt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ze(u.textureWidth,u.textureHeight,{format:On,type:dn,depthTexture:new ci(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ze(d.framebufferWidth,d.framebufferHeight,{format:On,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Y){for(let lt=0;lt<Y.removed.length;lt++){let vt=Y.removed[lt],wt=A.indexOf(vt);wt>=0&&(A[wt]=null,T[wt].disconnect(vt))}for(let lt=0;lt<Y.added.length;lt++){let vt=Y.added[lt],wt=A.indexOf(vt);if(wt===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=A.length){A.push(vt),wt=Nt;break}else if(A[Nt]===null){A[Nt]=vt,wt=Nt;break}if(wt===-1)break}let mt=T[wt];mt&&mt.connect(vt)}}function X(Y,lt){lt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(lt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let lt=Y.near,vt=Y.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),k.near=D.near=C.near=lt,k.far=D.far=C.far=vt,(I!==k.near||V!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,V=k.far),k.layers.mask=Y.layers.mask|6,C.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let wt=Y.parent,mt=k.cameras;X(k,wt);for(let Nt=0;Nt<mt.length;Nt++)X(mt[Nt],wt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,k,wt)};function Q(Y,lt,vt){vt===null?Y.matrix.copy(lt.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(lt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ba*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(Y){return m[Y]};let tt=null;function _t(Y,lt){if(h=lt.getViewerPose(c||a),g=lt,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let wt=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,wt=!0);for(let Et=0;Et<vt.length;Et++){let Jt=vt[Et],Qt=null;if(d!==null)Qt=d.getViewport(Jt);else{let Pe=f.getViewSubImage(u,Jt);Qt=Pe.viewport,Et===0&&(t.setRenderTargetTextures(M,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(M))}let Bt=U[Et];Bt===void 0&&(Bt=new hn,Bt.layers.enable(Et),Bt.viewport=new ie,U[Et]=Bt),Bt.matrix.fromArray(Jt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Jt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Et===0&&(k.matrix.copy(Bt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),wt===!0&&k.cameras.push(Bt)}let mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Et=f.getDepthInformation(vt[0]);Et&&Et.isValid&&Et.texture&&p.init(Et,i.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Et=0;Et<vt.length;Et++){let Jt=vt[Et].camera;if(Jt){let Qt=m[Jt];Qt||(Qt=new Er,m[Jt]=Qt);let Bt=f.getCameraImage(Jt);Qt.sourceTexture=Bt}}}}for(let vt=0;vt<T.length;vt++){let wt=A[vt],mt=T[vt];wt!==null&&mt!==void 0&&mt.update(wt,lt,c||a)}tt&&tt(Y,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Ct=new vh;Ct.setAnimationLoop(_t),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},g3=new fe,Ch=new It;Ch.set(-1,0,0,0,1,0,0,0,1);function _3(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,b1(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),w=y.envMap,M=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(g3.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ch),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function x3(s,t,e,n){let i={},r={};function a(y,w){let M=w.program;n.uniformBlockBinding(y,M,i[y.id])}function o(y,w){let M=i[y.id];M===void 0&&(g(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",p));let T=w.program;n.updateUBOMapping(y,T);let A=t.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let w=s.createBuffer(),M=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=i[y.id],M=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let A=0,x=M.length;A<x;A++){let b=M[A];if(Array.isArray(b))for(let R=0,C=b.length;R<C;R++)h(b[R],A,R,T);else h(b,A,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,w,M,T){if(u(y,w,M,T)===!0){let A=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let C=x[R],D=_(C,!0);f(C,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,y.__data)}}function f(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function u(y,w,M,T){let A=y.value,x=w+"_"+M;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);let b=T[x],R=!1;for(let C=0;C<A.length;C++)d(A[C],b,C)===!0&&(R=!0);return R}return d(A,T,x)}function d(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let T=w[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let w=y.uniforms,M=0,T=16;for(let x=0,b=w.length;x<b;x++){let R=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,D=R.length;C<D;C++){let U=R[C],k=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(w[x])||Array.isArray(U.value),V=M;for(let O=0,j=k.length;O<j;O++){let X=k[O],Q=_(X,I),tt=M%T,_t=tt%Q.boundary,Ct=tt+_t;M+=_t,Ct!==0&&T-Ct<Q.storage&&(M+=T-Ct),O===0&&(V=M),M+=Q.storage}let H=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new H((M-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let A=M%T;return A>0&&(M+=T-A),y.__size=M,y.__cache={},this}function _(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let w=y.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:m}}var v3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function y3(){return Zn===null&&(Zn=new Vs(v3,16,16,Fi,Fn),Zn.name="DFG_LUT",Zn.minFilter=Le,Zn.magFilter=Le,Zn.wrapS=Gn,Zn.wrapT=Gn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Y0=class{constructor(t={}){let{canvas:e=Hc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=dn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=d,p=new Set([d0,f0,u0]),m=new Set([dn,Nn,Zs,ls,c0,h0]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,A=null,x=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,k=null,I=null,V=null;this._outputColorSpace=cn;let H=0,O=0,j=null,X=-1,Q=null,tt=new ie,_t=new ie,Ct=null,Y=new qt(0),lt=0,vt=e.width,wt=e.height,mt=1,Nt=null,_e=null,Et=new ie(0,0,vt,wt),Jt=new ie(0,0,vt,wt),Qt=!1,Bt=new ss,Pe=new Wa,ye=!1,$e=!1,oe=new fe,kn=new W,we=new ie,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function yn(){return j===null?mt:1}let N=n;function Sn(S,L){return e.getContext(S,L)}let se,re,ft,Se,At,Lt,E,v,B,et,K,st,ht,Z,J,at,P,$,q,ot,it,rt,bt;try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),N===null){let L="webgl2";if(N=Sn(L,S),N===null)throw Sn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(S){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Pt("WebGLRenderer: "+S.message),S}function Ft(){se=new I5(N),se.init(),it=new d3(N,se),re=new y5(N,se,t,it),ft=new u3(N,se),re.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),k=N.createFramebuffer(),I=N.createFramebuffer(),V=N.createFramebuffer(),Se=new N5(N),At=new Kp,Lt=new f3(N,se,ft,At,re,it,Se),E=new P5(C),v=new Ff(N),rt=new x5(N,v),B=new L5(N,v,Se,rt),et=new F5(N,B,v,rt,Se),$=new U5(N,re,Lt),J=new S5(At),K=new $p(C,E,se,re,rt,J),st=new _3(C,At),ht=new jp,Z=new r3(se),P=new _5(C,E,ft,et,g,l),at=new h3(C,et,re),bt=new x3(N,Se,re,ft),q=new v5(N,se,Se),ot=new D5(N,se,Se),Se.programs=K.programs,C.capabilities=re,C.extensions=se,C.properties=At,C.renderLists=ht,C.shadowMap=at,C.state=ft,C.info=Se}_!==dn&&(R=new B5(_,e.width,e.height,o,i,r));let nt=new F1(C,N);this.xr=nt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=se.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=se.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(S){S!==void 0&&(mt=S,this.setSize(vt,wt,!1))},this.getSize=function(S){return S.set(vt,wt)},this.setSize=function(S,L,G=!0){if(nt.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=S,wt=L,e.width=Math.floor(S*mt),e.height=Math.floor(L*mt),G===!0&&(e.style.width=S+"px",e.style.height=L+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(vt*mt,wt*mt).floor()},this.setDrawingBufferSize=function(S,L,G){vt=S,wt=L,mt=G,e.width=Math.floor(S*G),e.height=Math.floor(L*G),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(_===dn){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(tt)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,L,G,F){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,L,G,F),ft.viewport(tt.copy(Et).multiplyScalar(yn()).round())},this.getScissor=function(S){return S.copy(Jt)},this.setScissor=function(S,L,G,F){S.isVector4?Jt.set(S.x,S.y,S.z,S.w):Jt.set(S,L,G,F),ft.scissor(_t.copy(Jt).multiplyScalar(yn()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(S){ft.setScissorTest(Qt=S)},this.setOpaqueSort=function(S){Nt=S},this.setTransparentSort=function(S){_e=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,G=!0){let F=0;if(S){let z=!1;if(j!==null){let ut=j.texture.format;z=p.has(ut)}if(z){let ut=j.texture.type,xt=m.has(ut),ct=P.getClearColor(),gt=P.getClearAlpha(),Mt=ct.r,Dt=ct.g,zt=ct.b;xt?(y[0]=Mt,y[1]=Dt,y[2]=zt,y[3]=gt,N.clearBufferuiv(N.COLOR,0,y)):(w[0]=Mt,w[1]=Dt,w[2]=zt,w[3]=gt,N.clearBufferiv(N.COLOR,0,w))}else F|=N.COLOR_BUFFER_BIT}L&&(F|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&N.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),P.dispose(),ht.dispose(),Z.dispose(),Lt.dispose(),At.dispose(),E.dispose(),et.dispose(),B.dispose(),rt.dispose(),bt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Dl),nt.removeEventListener("sessionend",Nl),Ji.stop()};function Tt(S){S.preventDefault(),S1("WebGLRenderer: Context Lost."),D=!0}function Ut(){S1("WebGLRenderer: Context Restored."),D=!1;let S=Se.autoReset,L=at.enabled,G=at.autoUpdate,F=at.needsUpdate,z=at.type;Ft(),Se.autoReset=S,at.enabled=L,at.autoUpdate=G,at.needsUpdate=F,at.type=z}function dt(S){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $t(S){let L=S.target;L.removeEventListener("dispose",$t),Ae(L)}function Ae(S){Mi(S),At.remove(S)}function Mi(S){let L=At.get(S).programs;L!==void 0&&(L.forEach(function(G){K.releaseProgram(G)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,G,F,z,ut){L===null&&(L=xn);let xt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ct=Zu(S,L,G,F,z);ft.setMaterial(F,xt);let gt=G.index,Mt=1;if(F.wireframe===!0){if(gt=B.getWireframeAttribute(G),gt===void 0)return;Mt=2}let Dt=G.drawRange,zt=G.attributes.position,yt=Dt.start*Mt,kt=(Dt.start+Dt.count)*Mt;ut!==null&&(yt=Math.max(yt,ut.start*Mt),kt=Math.min(kt,(ut.start+ut.count)*Mt)),gt!==null?(yt=Math.max(yt,0),kt=Math.min(kt,gt.count)):zt!=null&&(yt=Math.max(yt,0),kt=Math.min(kt,zt.count));let xe=kt-yt;if(xe<0||xe===1/0)return;rt.setup(z,F,ct,G,gt);let ee,jt=q;if(gt!==null&&(ee=v.get(gt),jt=ot,jt.setIndex(ee)),z.isMesh)F.wireframe===!0?(ft.setLineWidth(F.wireframeLinewidth*yn()),jt.setMode(N.LINES)):jt.setMode(N.TRIANGLES);else if(z.isLine){let Ue=F.linewidth;Ue===void 0&&(Ue=1),ft.setLineWidth(Ue*yn()),z.isLineSegments?jt.setMode(N.LINES):z.isLineLoop?jt.setMode(N.LINE_LOOP):jt.setMode(N.LINE_STRIP)}else z.isPoints?jt.setMode(N.POINTS):z.isSprite&&jt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(se.get("WEBGL_multi_draw"))jt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ue=z._multiDrawStarts,St=z._multiDrawCounts,Xe=z._multiDrawCount,Yt=gt?v.get(gt).bytesPerElement:1,$i=At.get(F).currentProgram.getUniforms();for(let Fe=0;Fe<Xe;Fe++)$i.setValue(N,"_gl_DrawID",Fe),jt.render(Ue[Fe]/Yt,St[Fe])}else if(z.isInstancedMesh)jt.renderInstances(yt,xe,z.count);else if(G.isInstancedBufferGeometry){let Ue=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,St=Math.min(G.instanceCount,Ue);jt.renderInstances(yt,xe,St)}else jt.render(yt,xe)};function Ll(S,L,G,F){U!==null&&S.isNodeMaterial&&U.setObject(F,S),ye===!0&&J.setState(S,G,!1),S.transparent===!0&&S.side===fn&&S.forceSinglePass===!1?(S.side=qe,S.needsUpdate=!0,hr(S,L,F),S.side=Ui,S.needsUpdate=!0,hr(S,L,F),S.side=fn):hr(S,L,F)}this.compile=function(S,L,G=null){G===null&&(G=S),U!==null&&U.renderStart(S,L,G),A=Z.get(G),A.init(L),b.push(A),G.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),S!==G&&S.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),$e=this.localClippingEnabled,ye=J.init(this.clippingPlanes,$e),ye===!0&&J.setGlobalState(this.clippingPlanes,L),U!==null&&at.render(A.state.shadowsArray,G,L);let F=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ut=z.material;if(ut)if(Array.isArray(ut))for(let xt=0;xt<ut.length;xt++){let ct=ut[xt];Ll(ct,G,L,z),F.add(ct)}else Ll(ut,G,L,z),F.add(ut)}),A=b.pop(),U!==null&&U.renderEnd(),F},this.compileAsync=function(S,L,G=null){let F=this.compile(S,L,G);return new Promise(z=>{function ut(){if(F.forEach(function(xt){let gt=At.get(xt).currentProgram;(gt===void 0||gt.isReady())&&F.delete(xt)}),F.size===0){z(S);return}setTimeout(ut,10)}se.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let yo=null;function qu(S){yo&&yo(S)}function Dl(){Ji.stop()}function Nl(){Ji.start()}let Ji=new vh;Ji.setAnimationLoop(qu),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(S){yo=S,nt.setAnimationLoop(S),S===null?Ji.stop():Ji.start()},nt.addEventListener("sessionstart",Dl),nt.addEventListener("sessionend",Nl),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(S,L);let G=nt.enabled===!0&&nt.isPresenting===!0,F=R!==null&&(j===null||G)&&R.begin(C,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,L,j),A=Z.get(S,b.length),A.init(L),A.state.textureUnits=Lt.getTextureUnits(),b.push(A),oe.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Pe.setFromArrayCamera(L):Bt.setFromProjectionMatrix(oe,bn,L.reversedDepth),$e=this.localClippingEnabled,ye=J.init(this.clippingPlanes,$e),T=ht.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let xt=C.xr.getDepthSensingMesh();xt!==null&&So(xt,L,-1/0,C.sortObjects)}So(S,L,0,C.sortObjects),T.finish(),U!==null&&U.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(Nt,_e),vn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,vn&&P.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),ye===!0&&J.beginShadows();let z=A.state.shadowsArray;if(at.render(z,S,L),ye===!0&&J.endShadows(),(F&&R.hasRenderPass())===!1){let xt=T.opaque,ct=T.transmissive;if(A.setupLights(),L.isArrayCamera){let gt=L.cameras;if(ct.length>0)for(let Mt=0,Dt=gt.length;Mt<Dt;Mt++){let zt=gt[Mt];Fl(xt,ct,S,zt)}vn&&P.render(S);for(let Mt=0,Dt=gt.length;Mt<Dt;Mt++){let zt=gt[Mt];Ul(T,S,zt,zt.viewport)}}else ct.length>0&&Fl(xt,ct,S,L),vn&&P.render(S),Ul(T,S,L)}j!==null&&O===0&&(Lt.updateMultisampleRenderTarget(j),Lt.updateRenderTargetMipmap(j)),F&&R.end(C),S.isScene===!0&&S.onAfterRender(C,S,L),rt.resetDefaultState(),X=-1,Q=null,b.pop(),b.length>0?(A=b[b.length-1],Lt.setTextureUnits(A.state.textureUnits),ye===!0&&J.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,U!==null&&U.renderEnd()};function So(S,L,G,F){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let xt=L.isArrayCamera?Pe:Bt;if(!S.frustumCulled||S.intersectsFrustum(xt)){F&&we.setFromMatrixPosition(S.matrixWorld).applyMatrix4(oe);let ct=et.update(S),gt=S.material;gt.visible&&T.push(S,ct,gt,G,we.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let xt=L.isArrayCamera?Pe:Bt;if(!S.frustumCulled||S.intersectsFrustum(xt)){let ct=et.update(S),gt=S.material;if(F&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),we.copy(S.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),we.copy(ct.boundingSphere.center)),we.applyMatrix4(S.matrixWorld).applyMatrix4(oe)),Array.isArray(gt)){let Mt=ct.groups;for(let Dt=0,zt=Mt.length;Dt<zt;Dt++){let yt=Mt[Dt],kt=gt[yt.materialIndex];kt&&kt.visible&&T.push(S,ct,kt,G,we.z,yt,L)}}else gt.visible&&T.push(S,ct,gt,G,we.z,null,L)}}}let ut=S.children;for(let xt=0,ct=ut.length;xt<ct;xt++)So(ut[xt],L,G,F)}function Ul(S,L,G,F){let{opaque:z,transmissive:ut,transparent:xt}=S;A.setupLightsView(G),ye===!0&&J.setGlobalState(C.clippingPlanes,G),F&&ft.viewport(tt.copy(F)),z.length>0&&ra(z,L,G),ut.length>0&&ra(ut,L,G),xt.length>0&&ra(xt,L,G),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Fl(S,L,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[F.id]===void 0){let yt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[F.id]=new ze(1,1,{generateMipmaps:!0,type:yt?Fn:dn,minFilter:Dn,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let ut=A.state.transmissionRenderTarget[F.id],xt=F.viewport||tt;ut.setSize(xt.z*C.transmissionResolutionScale,xt.w*C.transmissionResolutionScale);let ct=C.getRenderTarget(),gt=C.getActiveCubeFace(),Mt=C.getActiveMipmapLevel();C.setRenderTarget(ut),C.getClearColor(Y),lt=C.getClearAlpha(),lt<1&&C.setClearColor(16777215,.5),C.clear(),vn&&P.render(G);let Dt=C.toneMapping;C.toneMapping=Yn;let zt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),A.setupLightsView(F),ye===!0&&J.setGlobalState(C.clippingPlanes,F),ra(S,G,F),Lt.updateMultisampleRenderTarget(ut),Lt.updateRenderTargetMipmap(ut),se.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let kt=0,xe=L.length;kt<xe;kt++){let ee=L[kt],{object:jt,geometry:Ue,material:St,group:Xe}=ee;if(St.side===fn&&jt.layers.test(F.layers)){let Yt=St.side;St.side=qe,St.needsUpdate=!0,Ol(jt,G,F,Ue,St,Xe),St.side=Yt,St.needsUpdate=!0,yt=!0}}yt===!0&&(Lt.updateMultisampleRenderTarget(ut),Lt.updateRenderTargetMipmap(ut))}C.setRenderTarget(ct,gt,Mt),C.setClearColor(Y,lt),zt!==void 0&&(F.viewport=zt),C.toneMapping=Dt}function ra(S,L,G){let F=L.isScene===!0?L.overrideMaterial:null;for(let z=0,ut=S.length;z<ut;z++){let xt=S[z],{object:ct,geometry:gt,group:Mt}=xt,Dt=xt.material;Dt.allowOverride===!0&&F!==null&&(Dt=F),ct.layers.test(G.layers)&&Ol(ct,L,G,gt,Dt,Mt)}}function Ol(S,L,G,F,z,ut){U!==null&&z.isNodeMaterial&&U.setObject(S,z),S.onBeforeRender(C,L,G,F,z,ut),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(C,L,G,F,S,ut),z.transparent===!0&&z.side===fn&&z.forceSinglePass===!1?(z.side=qe,z.needsUpdate=!0,C.renderBufferDirect(G,L,F,z,S,ut),z.side=Ui,z.needsUpdate=!0,C.renderBufferDirect(G,L,F,z,S,ut),z.side=fn):C.renderBufferDirect(G,L,F,z,S,ut),S.onAfterRender(C,L,G,F,z,ut)}function Bl(S){let L=0;for(let G of S)G.texture!==null&&L++;return L}function hr(S,L,G){L.isScene!==!0&&(L=xn);let F=At.get(S),z=A.state.lights,ut=A.state.shadowsArray,xt=z.state.version,ct=K.getParameters(S,z.state,ut,L,G,A.state.lightProbeGridArray),gt=K.getProgramCacheKey(ct),Mt=F.programs;F.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let Dt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;F.envMap=E.get(S.envMap||F.environment,Dt),F.envMapRotation=F.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Mt===void 0&&(S.addEventListener("dispose",$t),Mt=new Map,F.programs=Mt,F.programVariants=new Map);let zt=Mt.get(gt);if(zt!==void 0){if(F.currentProgram===zt&&F.lightsStateVersion===xt)return kl(S,ct),zt}else ct.uniforms=K.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,G,ct),S.onBeforeCompile(ct,C),zt=K.acquireProgram(ct,gt),Mt.set(gt,zt),F.uniforms=ct.uniforms;let yt=F.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(yt.clippingPlanes=J.uniform),kl(S,ct),F.needsLights=$u(S),F.lightsStateVersion=xt,F.needsLights&&(yt.ambientLightColor.value=z.state.ambient,yt.lightProbe.value=z.state.probe,yt.sunLights.value=z.state.sun,yt.sunLightShadows.value=z.state.sunShadow,yt.directionalLights.value=z.state.directional,yt.directionalLightShadows.value=z.state.directionalShadow,yt.spotLights.value=z.state.spot,yt.spotLightShadows.value=z.state.spotShadow,yt.rectAreaLights.value=z.state.rectArea,yt.ltc_1.value=z.state.rectAreaLTC1,yt.ltc_2.value=z.state.rectAreaLTC2,yt.pointLights.value=z.state.point,yt.pointLightShadows.value=z.state.pointShadow,yt.hemisphereLights.value=z.state.hemi,yt.sunShadowMatrix.value=z.state.sunShadowMatrix,yt.sunShadowCascade.value=z.state.sunShadowCascade,yt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,yt.spotLightMatrix.value=z.state.spotLightMatrix,yt.spotLightMap.value=z.state.spotLightMap,yt.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=Bl(A.state.lightProbeGridArray),F.currentProgram=zt,F.uniformsList=null,zt}function Yu(S,L,G,F,z){let ut=At.get(S),xt=ut.currentProgram.id+","+F+","+z,ct=ut.programVariants.get(xt);return ct===void 0?(ct=hr(S,L,G),ut.programVariants.set(xt,ct)):(ut.currentProgram=ct,ut.uniformsList=null,ut.outputColorSpace=F,ut.toneMapping=z),ct}function zl(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=Js.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function kl(S,L){let G=At.get(S);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Zu(S,L,G,F,z){L.isScene!==!0&&(L=xn),Lt.resetTextureUnits();let ut=L.fog,xt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,ct=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Vt.workingColorSpace,gt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Mt=E.get(F.envMap||xt,gt),Dt=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),yt=!!G.morphAttributes.position,kt=!!G.morphAttributes.normal,xe=!!G.morphAttributes.color,ee=Yn;F.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ee=C.toneMapping);let jt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ue=jt!==void 0?jt.length:0,St=At.get(F),Xe=A.state.lights;if(ye===!0&&($e===!0||S!==Q)){let le=S===Q&&F.id===X;J.setState(F,S,le)}let Yt=!1,$i=!1;F.version===St.__version?St.needsLights&&St.lightsStateVersion!==Xe.state.version||z.isBatchedMesh&&St.batching===!1||!z.isBatchedMesh&&St.batching===!0||z.isBatchedMesh&&St.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&St.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&St.instancing===!1||!z.isInstancedMesh&&St.instancing===!0||z.isSkinnedMesh&&St.skinning===!1||!z.isSkinnedMesh&&St.skinning===!0||z.isInstancedMesh&&St.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&St.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&St.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&St.instancingMorph===!1&&z.morphTexture!==null||St.envMap!==Mt||F.fog===!0&&St.fog!==ut||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==J.numPlanes||St.numIntersection!==J.numIntersection)||St.vertexAlphas!==Dt||St.vertexTangents!==zt||St.morphTargets!==yt||St.morphNormals!==kt||St.morphColors!==xe||St.morphTargetsCount!==Ue||St.numLightProbeGrids!==Bl(A.state.lightProbeGridArray)?Yt=!0:(St.outputColorSpace!==ct||St.toneMapping!==ee)&&($i=!0):(Yt=!0,St.__version=F.version);let Fe=St.currentProgram;(Yt===!0||$i===!0)&&(Fe=$i===!0?Yu(F,L,z,ct,ee):hr(F,L,z),U&&F.isNodeMaterial&&U.onUpdateProgram(F,Fe,St));let aa=!1,bi=!1,Ki=!1,Xt=Fe.getUniforms(),Ie=St.uniforms;if(ft.useProgram(Fe.program)&&(aa=!0,bi=!0,Ki=!0),F.id!==X&&(X=F.id,bi=!0),aa||Q!==S){ft.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Xt.setValue(N,"projectionMatrix",S.projectionMatrix),Xt.setValue(N,"viewMatrix",S.matrixWorldInverse);let Ee=Xt.map.cameraPosition;Ee!==void 0&&Ee.setValue(N,kn.setFromMatrixPosition(S.matrixWorld)),re.logarithmicDepthBuffer&&Xt.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Xt.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,bi=!0,Ki=!0)}if(St.needsLights&&(Xe.state.sunShadowMap.length>0&&Xt.setValue(N,"sunShadowMap",Xe.state.sunShadowMap,Lt),Xe.state.directionalShadowMap.length>0&&Xt.setValue(N,"directionalShadowMap",Xe.state.directionalShadowMap,Lt),Xe.state.spotShadowMap.length>0&&Xt.setValue(N,"spotShadowMap",Xe.state.spotShadowMap,Lt),Xe.state.pointShadowMap.length>0&&Xt.setValue(N,"pointShadowMap",Xe.state.pointShadowMap,Lt)),z.isSkinnedMesh){Xt.setOptional(N,z,"bindMatrix"),Xt.setOptional(N,z,"bindMatrixInverse");let le=z.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),Xt.setValue(N,"boneTexture",le.boneTexture,Lt))}z.isBatchedMesh&&(Xt.setOptional(N,z,"batchingTexture"),Xt.setValue(N,"batchingTexture",z._matricesTexture,Lt),Xt.setOptional(N,z,"batchingIdTexture"),Xt.setValue(N,"batchingIdTexture",z._indirectTexture,Lt),Xt.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Xt.setValue(N,"batchingColorTexture",z._colorsTexture,Lt));let Rn=G.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&$.update(z,G,Fe),(bi||St.receiveShadow!==z.receiveShadow)&&(St.receiveShadow=z.receiveShadow,Xt.setValue(N,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(Ie.envMapIntensity.value=L.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=y3()),bi){if(Xt.setValue(N,"toneMappingExposure",C.toneMappingExposure),St.needsLights&&Ju(Ie,Ki),ut&&F.fog===!0&&st.refreshFogUniforms(Ie,ut),st.refreshMaterialUniforms(Ie,F,mt,wt,A.state.transmissionRenderTarget[S.id]),St.needsLights&&St.numLightProbeGrids>0){let le=M,Ee=0;for(let ti of A.state.lightProbeGridArray)ti.texture!==null&&(le.textures[Ee]=ti.texture,le.min[Ee]=ti.boundingBox.min,le.max[Ee]=ti.boundingBox.max,le.resolution[Ee]=ti.resolution,Ee++);for(let ti in le)le[ti].length=Ee;Ie.probesSH.value=le.textures,Ie.probesMin.value=le.min,Ie.probesMax.value=le.max,Ie.probesResolution.value=le.resolution}Js.upload(N,zl(St),Ie,Lt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Js.upload(N,zl(St),Ie,Lt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Xt.setValue(N,"center",z.center),Xt.setValue(N,"modelViewMatrix",z.modelViewMatrix),Xt.setValue(N,"normalMatrix",z.normalMatrix),Xt.setValue(N,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let le=F.uniformsGroups;for(let Ee=0,ti=le.length;Ee<ti;Ee++){let Gl=le[Ee];bt.update(Gl,Fe),bt.bind(Gl,Fe)}}return Fe}function Ju(S,L){S.ambientLightColor.needsUpdate=L,S.lightProbe.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function $u(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,L,G){let F=At.get(S);F.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),At.get(S.texture).__webglTexture=L,At.get(S.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let G=At.get(S);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,G=0){j=S,H=L,O=G;let F=null,z=!1,ut=!1;if(S){let ct=At.get(S);if(ct.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(N.FRAMEBUFFER,ct.__webglFramebuffer),tt.copy(S.viewport),_t.copy(S.scissor),Ct=S.scissorTest,ft.viewport(tt),ft.scissor(_t),ft.setScissorTest(Ct),X=-1;return}else if(ct.__webglFramebuffer===void 0)Lt.setupRenderTarget(S);else if(ct.__hasExternalTextures)Lt.rebindTextures(S,At.get(S.texture).__webglTexture,At.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Dt=S.depthTexture;if(ct.__boundDepthTexture!==Dt){if(Dt!==null&&At.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(S)}}let gt=S.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ut=!0);let Mt=At.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Mt[L])?F=Mt[L][G]:F=Mt[L],z=!0):S.samples>0&&Lt.useMultisampledRTT(S)===!1?F=At.get(S).__webglMultisampledFramebuffer:Array.isArray(Mt)?F=Mt[G]:F=Mt,tt.copy(S.viewport),_t.copy(S.scissor),Ct=S.scissorTest}else tt.copy(Et).multiplyScalar(mt).floor(),_t.copy(Jt).multiplyScalar(mt).floor(),Ct=Qt;if(G!==0&&(F=k),ft.bindFramebuffer(N.FRAMEBUFFER,F)&&ft.drawBuffers(S,F),ft.viewport(tt),ft.scissor(_t),ft.setScissorTest(Ct),z){let ct=At.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ct.__webglTexture,G)}else if(ut){let ct=L;for(let gt=0;gt<S.textures.length;gt++){let Mt=At.get(S.textures[gt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+gt,Mt.__webglTexture,G,ct)}}else if(S!==null&&G!==0){let ct=At.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ct.__webglTexture,G)}X=-1};function Vl(S){let L=At.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=re.textureFormatReadable(S.format),L.__typeReadable=re.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,G,F,z,ut,xt,ct=0){if(!(S&&S.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(gt=gt[xt],Array.isArray(gt)&&(gt=gt[0])),gt){ft.bindFramebuffer(N.FRAMEBUFFER,gt);try{let Mt=S.textures[ct],Dt=Mt.format,zt=Mt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ct);let yt=Vl(Mt);if(yt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-F&&G>=0&&G<=S.height-z&&N.readPixels(L,G,F,z,it.convert(Dt),it.convert(zt),ut)}finally{let Mt=j!==null?At.get(j).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(S,L,G,F,z,ut,xt,ct=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(gt=gt[xt],Array.isArray(gt)&&(gt=gt[0])),gt)if(L>=0&&L<=S.width-F&&G>=0&&G<=S.height-z){ft.bindFramebuffer(N.FRAMEBUFFER,gt);let Mt=S.textures[ct],Dt=Mt.format,zt=Mt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ct);let yt=Vl(Mt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.bufferData(N.PIXEL_PACK_BUFFER,ut.byteLength,N.STREAM_READ),N.readPixels(L,G,F,z,it.convert(Dt),it.convert(zt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let xe=j!==null?At.get(j).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,xe);let ee=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xc(N,ee,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ut),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(kt),N.deleteSync(ee),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,G=0){let F=Math.pow(2,-G),z=Math.floor(S.image.width*F),ut=Math.floor(S.image.height*F),xt=L!==null?L.x:0,ct=L!==null?L.y:0;Lt.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,xt,ct,z,ut),ft.unbindTexture()},this.copyTextureToTexture=function(S,L,G=null,F=null,z=0,ut=0){let xt,ct,gt,Mt,Dt,zt,yt,kt,xe,ee=S.isCompressedTexture?S.mipmaps[ut]:S.image;if(G!==null)xt=G.max.x-G.min.x,ct=G.max.y-G.min.y,gt=G.isBox3?G.max.z-G.min.z:1,Mt=G.min.x,Dt=G.min.y,zt=G.isBox3?G.min.z:0;else{let Xt=Math.pow(2,-z);xt=Math.floor(ee.width*Xt),ct=Math.floor(ee.height*Xt),S.isDataArrayTexture?gt=ee.depth:S.isData3DTexture?gt=Math.floor(ee.depth*Xt):gt=1,Mt=0,Dt=0,zt=0}F!==null?(yt=F.x,kt=F.y,xe=F.z):(yt=0,kt=0,xe=0);let jt=it.convert(L.format),Ue=it.convert(L.type),St;L.isData3DTexture?(Lt.setTexture3D(L,0),St=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Lt.setTexture2DArray(L,0),St=N.TEXTURE_2D_ARRAY):(Lt.setTexture2D(L,0),St=N.TEXTURE_2D),ft.activeTexture(N.TEXTURE0),ft.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ft.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ft.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Xe=ft.getParameter(N.UNPACK_ROW_LENGTH),Yt=ft.getParameter(N.UNPACK_IMAGE_HEIGHT),$i=ft.getParameter(N.UNPACK_SKIP_PIXELS),Fe=ft.getParameter(N.UNPACK_SKIP_ROWS),aa=ft.getParameter(N.UNPACK_SKIP_IMAGES);ft.pixelStorei(N.UNPACK_ROW_LENGTH,ee.width),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee.height),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Mt),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,zt);let bi=S.isDataArrayTexture||S.isData3DTexture,Ki=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let Xt=At.get(S),Ie=At.get(L),Rn=At.get(Xt.__renderTarget),le=At.get(Ie.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ee=0;Ee<gt;Ee++)bi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(S).__webglTexture,z,zt+Ee),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(L).__webglTexture,ut,xe+Ee)),N.blitFramebuffer(Mt,Dt,Mt+xt,Dt+ct,yt,kt,yt+xt,kt+ct,N.DEPTH_BUFFER_BIT,N.NEAREST);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||At.has(S)){let Xt=At.get(S),Ie=At.get(L);ft.bindFramebuffer(N.READ_FRAMEBUFFER,I),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Rn=0;Rn<gt;Rn++)bi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.__webglTexture,z,zt+Rn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xt.__webglTexture,z),Ki?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.__webglTexture,ut,xe+Rn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ie.__webglTexture,ut),z!==0?N.blitFramebuffer(Mt,Dt,Mt+xt,Dt+ct,yt,kt,yt+xt,kt+ct,N.COLOR_BUFFER_BIT,N.NEAREST):Ki?N.copyTexSubImage3D(St,ut,yt,kt,xe+Rn,Mt,Dt,xt,ct):N.copyTexSubImage2D(St,ut,yt,kt,Mt,Dt,xt,ct);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ki?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(St,ut,yt,kt,xe,xt,ct,gt,jt,Ue,ee.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(St,ut,yt,kt,xe,xt,ct,gt,jt,ee.data):N.texSubImage3D(St,ut,yt,kt,xe,xt,ct,gt,jt,Ue,ee):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ut,yt,kt,xt,ct,jt,Ue,ee.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ut,yt,kt,ee.width,ee.height,jt,ee.data):N.texSubImage2D(N.TEXTURE_2D,ut,yt,kt,xt,ct,jt,Ue,ee);ft.pixelStorei(N.UNPACK_ROW_LENGTH,Xe),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Yt),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,$i),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Fe),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,aa),ut===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(St),ft.unbindTexture()},this.initRenderTarget=function(S){At.get(S).__webglFramebuffer===void 0&&Lt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Lt.setTextureCube(S,0):S.isData3DTexture?Lt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Lt.setTexture2DArray(S,0):Lt.setTexture2D(S,0),ft.unbindTexture()},this.resetState=function(){H=0,O=0,j=null,ft.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};function di(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Bh(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var rn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Jr={duration:.5,overwrite:!1,delay:0},Q1,De,ae,An=1e8,Kt=1/An,W1=Math.PI*2,M3=W1/4,b3=0,zh=Math.sqrt,T3=Math.cos,w3=Math.sin,Te=function(t){return typeof t=="string"},de=function(t){return typeof t=="function"},mi=function(t){return typeof t=="number"},oo=function(t){return typeof t>"u"},Qn=function(t){return typeof t=="object"},sn=function(t){return t!==!1},j1=function(){return typeof window<"u"},$0=function(t){return de(t)||Te(t)},kh=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ge=Array.isArray,A3=/random\([^)]+\)/g,E3=/,\s*/g,Ph=/(?:-?\.?\d|\.)+/gi,tl=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ds=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,O1=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,el=/[+-]=-?[.\d]+/,R3=/[^,'"\[\]\s]+/gi,C3=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,he,$n,X1,nl,mn={},to={},Vh,Gh=function(t){return(to=Qs(t,mn))&&He},lo=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},$r=function(t,e){return!e&&console.warn(t)},Hh=function(t,e){return t&&(mn[t]=e)&&to&&(to[t]=e)||mn},Kr=function(){return 0},P3={suppressEvents:!0,isStart:!0,kill:!1},K0={suppressEvents:!0,kill:!1},I3={suppressEvents:!0},il={},Bi=[],q1={},Wh,en={},B1={},Ih=30,Q0=[],sl="",rl=function(t){var e=t[0],n,i;if(Qn(e)||de(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Q0.length;i--&&!Q0[i].targetTest(e););n=Q0[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new cl(t[i],n)))||t.splice(i,1);return t},zi=function(t){return t._gsap||rl(En(t))[0]._gsap},al=function(t,e,n){return(n=t[e])&&de(n)?t[e]():oo(n)&&t.getAttribute&&t.getAttribute(e)||n},Ye=function(t,e){return(t=t.split(",")).forEach(e)||t},pe=function(t){return Math.round(t*1e5)/1e5||0},ce=function(t){return Math.round(t*1e7)/1e7||0},ps=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},L3=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},eo=function(){var t=Bi.length,e=Bi.slice(0),n,i;for(q1={},Bi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ol=function(t){return!!(t._initted||t._startAt||t.add)},Xh=function(t,e,n,i){Bi.length&&!De&&eo(),t.render(e,n,i||!!(De&&e<0&&ol(t))),Bi.length&&!De&&eo()},qh=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(R3).length<2?e:Te(t)?t.trim():t},Yh=function(t){return t},gn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},D3=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Qs=function(t,e){for(var n in e)t[n]=e[n];return t},Lh=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Qn(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},no=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},qr=function(t){var e=t.parent||he,n=t.keyframes?D3(Ge(t.keyframes)):gn;if(sn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},N3=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Zh=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=t[i],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},co=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,a=e._next;r?r._next=a:t[n]===e&&(t[n]=a),a?a._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},ki=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},hs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},U3=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Y1=function(t,e,n,i){return t._startAt&&(De?t._startAt.revert(K0):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},F3=function s(t){return!t||t._ts&&s(t.parent)},Dh=function(t){return t._repeat?js(t._tTime,t=t.duration()+t._rDelay)*t:0},js=function(t,e){var n=Math.floor(t=ce(t/e));return t&&n===t?n-1:n},io=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ho=function(t){return t._end=ce(t._start+(t._tDur/Math.abs(t._ts||t._rts||Kt)||0))},uo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=ce(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ho(t),n._dirty||hs(n,t)),t},Jh=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=io(t.rawTime(),e),(!e._dur||ea(0,e.totalDuration(),n)-e._tTime>Kt)&&e.render(n,!0)),hs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Kt}},Kn=function(t,e,n,i){return e.parent&&ki(e),e._start=ce((mi(n)?n:!n&&so(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==he?wn(t,n,e):t._time)+e._delay),e._end=ce(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Zh(t,e,"_first","_last",t._sort?"_start":0),so(e)||(t._recent=e),i||Jh(t,e),t._ts<0&&uo(t,t._tTime),t},$h=function(t,e){return(mn.ScrollTrigger||lo("scrollTrigger",e))&&mn.ScrollTrigger.create(e,t)},Kh=function(t,e,n,i,r){if(fl(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!De&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Wh!==nn.frame)return Bi.push(t),t._lazy=[r,i],1},O3=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},so=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},B3=function(t,e,n,i){var r=t.ratio,a=e<0||!e&&(!t._start&&O3(t)&&!(!t._initted&&so(t))||(t._ts<0||t._dp._ts<0)&&!so(t))?0:1,o=t._rDelay,l=0,c,h,f;if(o&&t._repeat&&(l=ea(0,t._tDur,e),h=js(l,o),t._yoyo&&h&1&&(a=1-a),h!==js(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||De||i||t._zTime===Kt||!e&&t._zTime){if(!t._initted&&Kh(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?Kt:0),n||(n=e&&!f),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&Y1(t,e,n,!0),t._onUpdate&&!n&&pn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&pn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&ki(t,1),!n&&!De&&(pn(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},z3=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},tr=function(t,e,n,i){var r=t._repeat,a=ce(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:ce(a*(r+1)+t._rDelay*r):a,o>0&&!i&&uo(t,t._tTime=t._tDur*o),t.parent&&ho(t),n||hs(t.parent,t),t},Nh=function(t){return t instanceof Ve?hs(t):tr(t,t._dur)},k3={_start:0,endTime:Kr,totalDuration:Kr},wn=function s(t,e,n){var i=t.labels,r=t._recent||k3,a=t.duration()>=An?r.endTime(!1):t._dur,o,l,c;return Te(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(Ge(n)?n[0]:n).totalDuration()),o>1?s(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},Yr=function(t,e,n){var i=mi(e[1]),r=(i?2:1)+(t<2?0:1),a=e[r],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=sn(l.vars.inherit)&&l.parent;a.immediateRender=sn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new me(e[0],a,e[r+1])},Vi=function(t,e){return t||t===0?e(t):e},ea=function(t,e,n){return n<t?t:n>e?e:n},Ne=function(t,e){return!Te(t)||!(e=C3.exec(t))?"":e[1]},V3=function(t,e,n){return Vi(n,function(i){return ea(t,e,i)})},Z1=[].slice,Qh=function(t,e){return t&&Qn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Qn(t[0]))&&!t.nodeType&&t!==$n},G3=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return Te(i)&&!e||Qh(i,1)?(r=n).push.apply(r,En(i)):n.push(i)})||n},En=function(t,e,n){return ae&&!e&&ae.selector?ae.selector(t):Te(t)&&!n&&(X1||!er())?Z1.call((e||nl).querySelectorAll(t),0):Ge(t)?G3(t,n):Qh(t)?Z1.call(t,0):t?[t]:[]},J1=function(t){return t=En(t)[0]||$r("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return En(e,n.querySelectorAll?n:n===t?$r("Invalid scope")||nl.createElement("div"):t)}},jh=function(t){return t.sort(function(){return .5-Math.random()})},tu=function(t){if(de(t))return t;var e=Qn(t)?t:{each:t},n=us(e.ease),i=e.from||0,r=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,f=i;return Te(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],f=i[1]),function(u,d,g){var _=(g||e).length,p=a[_],m,y,w,M,T,A,x,b,R;if(!p){if(R=e.grid==="auto"?0:(e.grid||[1,An])[1],!R){for(x=-An;x<(x=g[R++].getBoundingClientRect().left)&&R<_;);R<_&&R--}for(p=a[_]=[],m=l?Math.min(R,_)*h-.5:i%R,y=R===An?0:l?_*f/R-.5:i/R|0,x=0,b=An,A=0;A<_;A++)w=A%R-m,M=y-(A/R|0),p[A]=T=c?Math.abs(c==="y"?M:w):zh(w*w+M*M),T>x&&(x=T),T<b&&(b=T);i==="random"&&jh(p),p.max=x-b,p.min=b,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(R>_?_-1:c?c==="y"?_/R:R:Math.max(R,_/R))||0)*(i==="edges"?-1:1),p.b=_<0?r-_:r,p.u=Ne(e.amount||e.each)||0,n=n&&_<0?e7(n):n}return _=(p[u]-p.min)/p.max||0,ce(p.b+(n?n(_):_)*p.v)+p.u}},$1=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=ce(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(mi(n)?0:Ne(n))}},eu=function(t,e){var n=Ge(t),i,r;return!n&&Qn(t)&&(i=n=t.radius||An,t.values?(t=En(t.values),(r=!mi(t[0]))&&(i*=i)):t=$1(t.increment)),Vi(e,n?de(t)?function(a){return r=t(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=An,h=0,f=t.length,u,d;f--;)r?(u=t[f].x-o,d=t[f].y-l,u=u*u+d*d):u=Math.abs(t[f]-o),u<c&&(c=u,h=f);return h=!i||c<=i?t[h]:a,r||h===a||mi(a)?h:h+Ne(a)}:$1(t))},nu=function(t,e,n,i){return Vi(Ge(t)?!e:n===!0?!!(n=0):!i,function(){return Ge(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},H3=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,a){return a(r)},i)}},W3=function(t,e){return function(n){return t(parseFloat(n))+(e||Ne(n))}},X3=function(t,e,n){return su(t,e,0,1,n)},iu=function(t,e,n){return Vi(n,function(i){return t[~~e(i)]})},q3=function s(t,e,n){var i=e-t;return Ge(t)?iu(t,s(0,t.length),e):Vi(n,function(r){return(i+(r-t)%i)%i+t})},Y3=function s(t,e,n){var i=e-t,r=i*2;return Ge(t)?iu(t,s(0,t.length-1),e):Vi(n,function(a){return a=(r+(a-t)%r)%r||0,t+(a>i?r-a:a)})},nr=function(t){return t.replace(A3,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(E3);return nu(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},su=function(t,e,n,i,r){var a=e-t,o=i-n;return Vi(r,function(l){return n+((l-t)/a*o||0)})},Z3=function s(t,e,n,i){var r=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!r){var a=Te(t),o={},l,c,h,f,u;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(Ge(t)&&!Ge(e)){for(h=[],f=t.length,u=f-2,c=1;c<f;c++)h.push(s(t[c-1],t[c]));f--,r=function(g){g*=f;var _=Math.min(u,~~g);return h[_](g-_)},n=e}else i||(t=Qs(Ge(t)?[]:{},t));if(!h){for(l in e)hl.call(o,t,l,"get",e[l]);r=function(g){return ml(g,o)||(a?t.p:t)}}}return Vi(n,r)},Uh=function(t,e,n){var i=t.labels,r=An,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},pn=function(t,e,n){var i=t.vars,r=i[e],a=ae,o=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Bi.length&&eo(),o&&(ae=o),h=l?r.apply(c,l):r.call(c),ae=a,h},Wr=function(t){return ki(t),t.scrollTrigger&&t.scrollTrigger.kill(!!De),t.progress()<1&&pn(t,"onInterrupt"),t},Ks,ru=[],au=function(t){if(t)if(t=!t.name&&t.default||t,j1()||t.headless){var e=t.name,n=de(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Kr,render:ml,add:hl,kill:u7,modifier:h7,rawVars:0},a={targetTest:0,get:0,getSetter:fo,aliases:{},register:0};if(er(),t!==i){if(en[e])return;gn(i,gn(no(t,r),a)),Qs(i.prototype,Qs(r,no(t,a))),en[i.prop=e]=i,t.targetTest&&(Q0.push(i),il[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Hh(e,i),t.register&&t.register(He,i,Ze)}else ru.push(t)},te=255,Xr={aqua:[0,te,te],lime:[0,te,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,te],navy:[0,0,128],white:[te,te,te],olive:[128,128,0],yellow:[te,te,0],orange:[te,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[te,0,0],pink:[te,192,203],cyan:[0,te,te],transparent:[te,te,te,0]},z1=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*te+.5|0},ou=function(t,e,n){var i=t?mi(t)?[t>>16,t>>8&te,t&te]:0:Xr.black,r,a,o,l,c,h,f,u,d,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Xr[t])i=Xr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&te,i&te,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&te,t&te]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Ph),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,i.length>3&&(i[3]*=1),i[0]=z1(l+1/3,r,a),i[1]=z1(l,r,a),i[2]=z1(l-1/3,r,a);else if(~t.indexOf("="))return i=t.match(tl),n&&i.length<4&&(i[3]=1),i}else i=t.match(Ph)||Xr.transparent;i=i.map(Number)}return e&&!g&&(r=i[0]/te,a=i[1]/te,o=i[2]/te,f=Math.max(r,a,o),u=Math.min(r,a,o),h=(f+u)/2,f===u?l=c=0:(d=f-u,c=h>.5?d/(2-f-u):d/(f+u),l=f===r?(a-o)/d+(a<o?6:0):f===a?(o-r)/d+2:(r-a)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},lu=function(t){var e=[],n=[],i=-1;return t.split(pi).forEach(function(r){var a=r.match(ds)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},Fh=function(t,e,n){var i="",r=(t+i).match(pi),a=e?"hsla(":"rgba(",o=0,l,c,h,f;if(!r)return t;if(r=r.map(function(u){return(u=ou(u,e,1))&&a+(e?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(h=lu(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(pi,"1").split(ds),f=c.length-1;o<f;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(pi),f=c.length-1;o<f;o++)i+=c[o]+r[o];return i+c[f]},pi=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Xr)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),J3=/hsl[a]?\(/,ll=function(t){var e=t.join(" "),n;if(pi.lastIndex=0,pi.test(e))return n=J3.test(e),t[1]=Fh(t[1],n),t[0]=Fh(t[0],n,lu(t[1])),!0},Qr,nn=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,h,f,u,d,g=function _(p){var m=s()-i,y=p===!0,w,M,T,A;if((m>t||m<0)&&(n+=m-e),i+=m,T=i-n,w=T-a,(w>0||y)&&(A=++f.frame,u=T-f.time*1e3,f.time=T=T/1e3,a+=w+(w>=r?0:r-w),M=1),y||(l=c(_)),M)for(d=0;d<o.length;d++)o[d](T,u,A,p)};return f={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return u/(1e3/(p||60))},wake:function(){Vh&&(!X1&&j1()&&($n=X1=window,nl=$n.document||{},mn.gsap=He,($n.gsapVersions||($n.gsapVersions=[])).push(He.version),Gh(to||$n.GreenSockGlobals||!$n.gsap&&$n||{}),ru.forEach(au)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(p){return setTimeout(p,a-f.time*1e3+1|0)},Qr=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Qr=0,c=Kr},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){r=1e3/(p||240),a=f.time*1e3+r},add:function(p,m,y){var w=m?function(M,T,A,x){p(M,T,A,x),f.remove(w)}:p;return f.remove(p),o[y?"unshift":"push"](w),er(),w},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&d>=m&&d--},_listeners:o},f})(),er=function(){return!Qr&&nn.wake()},Wt={},$3=/^[\d.\-M][\d.\-,\s]/,K3=/["']/g,Q3=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(K3,"").trim():+c,i=l.substr(o+1).trim();return e},j3=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},t7=function(t){var e=(t+"").split("("),n=Wt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Q3(e[1])]:j3(t).split(",").map(qh)):Wt._CE&&$3.test(t)?Wt._CE("",t):n},e7=function(t){return function(e){return 1-t(1-e)}},us=function(t,e){return t&&(de(t)?t:Wt[t]||t7(t))||e},ms=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},a;return Ye(t,function(o){Wt[o]=mn[o]=r,Wt[a=o.toLowerCase()]=n;for(var l in r)Wt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Wt[o+"."+l]=r[l]}),r},cu=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},k1=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),a=r/W1*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*w3((h-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:cu(o);return r=W1/r,l.config=function(c,h){return s(t,c,h)},l},V1=function s(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:cu(n);return i.config=function(r){return s(t,r)},i};Ye("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;ms(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Wt.Linear.easeNone=Wt.none=Wt.Linear.easeIn;ms("Elastic",k1("in"),k1("out"),k1());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(o){return o<e?s*o*o:o<n?s*Math.pow(o-1.5/t,2)+.75:o<i?s*(o-=2.25/t)*o+.9375:s*Math.pow(o-2.625/t,2)+.984375};ms("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);ms("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});ms("Circ",function(s){return-(zh(1-s*s)-1)});ms("Sine",function(s){return s===1?1:-T3(s*M3)+1});ms("Back",V1("in"),V1("out"),V1());Wt.SteppedEase=Wt.steps=mn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,a=1-Kt;return function(o){return((i*ea(0,a,o)|0)+r)*n}}};Jr.ease=Wt["quad.out"];Ye("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return sl+=s+","+s+"Params,"});var cl=function(t,e){this.id=b3++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:al,this.set=e?e.getSetter:fo},jr=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,tr(this,+e.duration,1,1),this.data=e.data,ae&&(this._ctx=ae,ae.data.push(this)),Qr||nn.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,tr(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(er(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(uo(this,n),!r._dp||r.parent||Jh(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Kn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Kt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Xh(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Dh(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Dh(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?js(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Kt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?io(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Kt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(ea(-Math.abs(this._delay),o,r),i!==!1),ho(this),U3(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{er(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Kt,a;if(r)for(this._tTime-=Kt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Kt){r=!1;break}a=a._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=ce(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Kn(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(sn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?io(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=I3);var i=De;return De=n,ol(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),De=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Nh(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Nh(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(wn(this,n),sn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,sn(i)),this._dur||(this._zTime=-Kt),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Kt:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Kt,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Kt)},t.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=de(n)?n:Yh,l=function(){var h=i.then;i.then=null,r&&r(),de(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Wr(this)},s})();gn(jr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Kt,_prom:0,_ps:!1,_rts:1});var Ve=(function(s){Bh(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=sn(n.sortChildren),he&&Kn(n.parent||he,di(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&$h(di(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,a){return Yr(0,arguments,this),this},e.from=function(i,r,a){return Yr(1,arguments,this),this},e.fromTo=function(i,r,a,o){return Yr(2,arguments,this),this},e.set=function(i,r,a){return r.duration=0,r.parent=this,qr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new me(i,r,wn(this,a),1),this},e.call=function(i,r,a){return Kn(this,me.delayedCall(0,i,r),a)},e.staggerTo=function(i,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new me(i,a,wn(this,l)),this},e.staggerFrom=function(i,r,a,o,l,c,h){return a.runBackwards=1,qr(a).immediateRender=sn(a.immediateRender),this.staggerTo(i,r,a,o,l,c,h)},e.staggerFromTo=function(i,r,a,o,l,c,h,f){return o.startAt=a,qr(o).immediateRender=sn(o.immediateRender),this.staggerTo(i,r,o,l,c,h,f)},e.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:ce(i),f=this._zTime<0!=i<0&&(this._initted||!c),u,d,g,_,p,m,y,w,M,T,A,x;if(this!==he&&h>l&&i>=0&&(h=l),h!==this._tTime||a||f){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),u=h,M=this._start,w=this._ts,m=!w,f&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,a);if(u=ce(h%p),h===l?(_=this._repeat,u=c):(T=ce(h/p),_=~~T,_&&_===T&&(u=c,_--),u>c&&(u=c)),T=js(this._tTime,p),!o&&this._tTime&&T!==_&&this._tTime-T*p-this._dur<=0&&(T=_),A&&_&1&&(u=c-u,x=1),_!==T&&!this._lock){var b=A&&T&1,R=b===(A&&_&1);if(_<T&&(b=!b),o=b?0:h%c?c:h,this._lock=1,this.render(o||(x?0:ce(_*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&pn(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,T=_),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,o=b?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=z3(this,ce(o),ce(u)),y&&(h-=u-(u=y._start))),this._tTime=h,this._time=u,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!r&&!T&&(pn(this,"onStart"),this._tTime!==h))return this;if(u>=o&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||u>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,r,a);if(d.render(d._ts>0?(u-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(u-d._start)*d._ts,r,a),u!==this._time||!this._ts&&!m){y=0,g&&(h+=this._zTime=-Kt);break}}d=g}else{d=this._last;for(var C=i<0?i:u;d;){if(g=d._prev,(d._act||C<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,r,a);if(d.render(d._ts>0?(C-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(C-d._start)*d._ts,r,a||De&&ol(d)),u!==this._time||!this._ts&&!m){y=0,g&&(h+=this._zTime=C?-Kt:Kt);break}}d=g}}if(y&&!r&&(this.pause(),y.render(u>=o?0:-Kt)._zTime=u>=o?1:-1,this._ts))return this._start=M,ho(this),this.render(i,r,a);this._onUpdate&&!r&&pn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(M===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&ki(this,1),!r&&!(i<0&&!o)&&(h||o||!l)&&(pn(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var a=this;if(mi(r)||(r=wn(this,r,i)),!(i instanceof jr)){if(Ge(i))return i.forEach(function(o){return a.add(o,r)}),this;if(Te(i))return this.addLabel(i,r);if(de(i))i=me.delayedCall(0,i);else return this}return this!==i?Kn(this,i,r):this},e.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-An);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof me?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},e.remove=function(i){return Te(i)?this.removeLabel(i):de(i)?this.killTweensOf(i):(i.parent===this&&co(this,i),i===this._recent&&(this._recent=this._last),hs(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ce(nn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=wn(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,a){var o=me.delayedCall(0,r||Kr,a);return o.data="isPause",this._hasPause=1,Kn(this,o,wn(this,i))},e.removePause=function(i){var r=this._first;for(i=wn(this,i);r;)r._start===i&&r.data==="isPause"&&ki(r),r=r._next},e.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Oi!==o[l]&&o[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var a=[],o=En(i),l=this._first,c=mi(r),h;l;)l instanceof me?L3(l._targets,o)&&(c?(!Oi||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(i,r){r=r||{};var a=this,o=wn(a,i),l=r,c=l.startAt,h=l.onStart,f=l.onStartParams,u=l.immediateRender,d,g=me.to(a,gn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Kt,onStart:function(){if(a.pause(),!d){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==p&&tr(g,p,0,1).render(g._time,!0,!0),d=1}h&&h.apply(g,f||[])}},r));return u?g.render(0):g},e.tweenFromTo=function(i,r,a){return this.tweenTo(r,gn({startAt:{time:wn(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Uh(this,wn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Uh(this,wn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Kt)},e.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=ce(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return hs(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),hs(this)},e.totalDuration=function(i){var r=0,a=this,o=a._last,l=An,c,h,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(f=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Kn(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=ce(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;tr(a,a===he&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(he._ts&&(Xh(he,io(i,he)),Wh=nn.frame),nn.frame>=Ih){Ih+=rn.autoSleep||120;var r=he._first;if((!r||!r._ts)&&rn.autoSleep&&nn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||nn.sleep()}}},t})(jr);gn(Ve.prototype,{_lock:0,_hasPause:0,_forcing:0});var n7=function(t,e,n,i,r,a,o){var l=new Ze(this._pt,t,e,0,1,pl,null,r),c=0,h=0,f,u,d,g,_,p,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=nr(i)),a&&(y=[n,i],a(y,t,e),n=y[0],i=y[1]),u=n.match(O1)||[];f=O1.exec(i);)g=f[0],_=i.substring(c,f.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==u[h++]&&(p=parseFloat(u[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:p,c:g.charAt(1)==="="?ps(p,g)-p:parseFloat(g)-p,m:d&&d<4?Math.round:0},c=O1.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(el.test(i)||m)&&(l.e=0),this._pt=l,l},hl=function(t,e,n,i,r,a,o,l,c,h){de(i)&&(i=i(r||0,t,a));var f=t[e],u=n!=="get"?n:de(f)?c?t[e.indexOf("set")||!de(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,d=de(f)?c?o7:uu:dl,g;if(Te(i)&&(~i.indexOf("random(")&&(i=nr(i)),i.charAt(1)==="="&&(g=ps(u,i)+(Ne(u)||0),(g||g===0)&&(i=g))),!h||u!==i||K1)return!isNaN(u*i)&&i!==""?(g=new Ze(this._pt,t,e,+u||0,i-(u||0),typeof f=="boolean"?c7:fu,0,d),c&&(g.fp=c),o&&g.modifier(o,this,t),this._pt=g):(!f&&!(e in t)&&lo(e,i),n7.call(this,t,e,u,i,d,l||rn.stringFilter,c))},i7=function(t,e,n,i,r){if(de(t)&&(t=Zr(t,r,e,n,i)),!Qn(t)||t.style&&t.nodeType||Ge(t)||kh(t))return Te(t)?Zr(t,r,e,n,i):t;var a={},o;for(o in t)a[o]=Zr(t[o],r,e,n,i);return a},ul=function(t,e,n,i,r,a){var o,l,c,h;if(en[t]&&(o=new en[t]).init(r,o.rawVars?e[t]:i7(e[t],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new Ze(n._pt,r,t,0,1,o.render,o,0,o.priority),n!==Ks))for(c=n._ptLookup[n._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Oi,K1,fl=function s(t,e,n){var i=t.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,u=i.keyframes,d=i.autoRevert,g=t._dur,_=t._startAt,p=t._targets,m=t.parent,y=m&&m.data==="nested"?m.vars.targets:p,w=t._overwrite==="auto"&&!Q1,M=t.timeline,T=i.easeReverse||f,A,x,b,R,C,D,U,k,I,V,H,O,j;if(M&&(!u||!r)&&(r="none"),t._ease=us(r,Jr.ease),t._rEase=T&&(us(T)||t._ease),t._from=!M&&!!i.runBackwards,t._from&&(t.ratio=1),!M||u&&!i.stagger){if(k=p[0]?zi(p[0]).harness:0,O=k&&i[k.prop],A=no(i,il),_&&(_._zTime<0&&_.progress(1),e<0&&h&&o&&!d?_.render(-1,!0):_.revert(h&&g?K0:P3),_._lazy=0),a){if(ki(t._startAt=me.set(p,gn({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&sn(l),startAt:null,delay:0,onUpdate:c&&function(){return pn(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(De||!o&&!d)&&t._startAt.revert(K0),o&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!_){if(e&&(o=!1),b=gn({overwrite:!1,data:"isFromStart",lazy:o&&!_&&sn(l),immediateRender:o,stagger:0,parent:m},A),O&&(b[k.prop]=O),ki(t._startAt=me.set(p,b)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(De?t._startAt.revert(K0):t._startAt.render(-1,!0)),t._zTime=e,!o)s(t._startAt,Kt,Kt);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&sn(l)||l&&!g,x=0;x<p.length;x++){if(C=p[x],U=C._gsap||rl(p)[x]._gsap,t._ptLookup[x]=V={},q1[U.id]&&Bi.length&&eo(),H=y===p?x:y.indexOf(C),k&&(I=new k).init(C,O||A,t,H,y)!==!1&&(t._pt=R=new Ze(t._pt,C,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(X){V[X]=R}),I.priority&&(D=1)),!k||O)for(b in A)en[b]&&(I=ul(b,A,t,H,C,y))?I.priority&&(D=1):V[b]=R=hl.call(t,C,b,"get",A[b],H,y,0,i.stringFilter);t._op&&t._op[x]&&t.kill(C,t._op[x]),w&&t._pt&&(Oi=t,he.killTweensOf(C,V,t.globalTime(e)),j=!t.parent,Oi=0),t._pt&&l&&(q1[U.id]=1)}D&&gl(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!j,u&&e<=0&&M.render(An,!0,!0)},s7=function(t,e,n,i,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,u,d;if(!c)for(c=t._ptCache[e]=[],u=t._ptLookup,d=t._targets.length;d--;){if(h=u[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return K1=1,t.vars[e]="+=0",fl(t,o),K1=0,l?$r(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(d=c.length;d--;)f=c[d],h=f._pt||f,h.s=(i||i===0)&&!r?i:h.s+(i||0)+a*h.c,h.c=n-h.s,f.e&&(f.e=pe(n)+Ne(f.e)),f.b&&(f.b=h.s+Ne(f.b))},r7=function(t,e){var n=t[0]?zi(t[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return e;r=Qs({},e);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},a7=function(t,e,n,i){var r=e.ease||i||"power1.inOut",a,o;if(Ge(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},Zr=function(t,e,n,i,r){return de(t)?t.call(e,n,i,r):Te(t)&&~t.indexOf("random(")?nr(t):t},ro=sl+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",hu={};Ye(ro+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return hu[s]=1});ro=ro.split(",");var me=(function(s){Bh(t,s);function t(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:qr(i))||this;var l=o.vars,c=l.duration,h=l.delay,f=l.immediateRender,u=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=i.parent||he,y=(Ge(n)||kh(n)?mi(n[0]):"length"in i)?[n]:En(n),w,M,T,A,x,b,R,C;if(o._targets=y.length?rl(y):$r("GSAP target "+n+" not found. https://gsap.com",!rn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,g||u||$0(c)||$0(h)){i=o.vars;var D=i.easeReverse||i.yoyoEase;if(w=o.timeline=new Ve({data:"nested",defaults:_||{},targets:m&&m.data==="nested"?m.vars.targets:y}),w.kill(),w.parent=w._dp=di(o),w._start=0,u||$0(c)||$0(h)){if(A=y.length,R=u&&tu(u),Qn(u))for(x in u)~ro.indexOf(x)&&(C||(C={}),C[x]=u[x]);for(M=0;M<A;M++)T=no(i,hu),T.stagger=0,D&&(T.easeReverse=D),C&&Qs(T,C),b=y[M],T.duration=+Zr(c,di(o),M,b,y),T.delay=(+Zr(h,di(o),M,b,y)||0)-o._delay,!u&&A===1&&T.delay&&(o._delay=h=T.delay,o._start+=h,T.delay=0),w.to(b,T,R?R(M,b,y):0),w._ease=Wt.none;w.duration()?c=h=0:o.timeline=0}else if(g){qr(gn(w.vars.defaults,{ease:"none"})),w._ease=us(g.ease||i.ease||"none");var U=0,k,I,V;if(Ge(g))g.forEach(function(H){return w.to(y,H,">")}),w.duration();else{T={};for(x in g)x==="ease"||x==="easeEach"||a7(x,g[x],T,g.easeEach);for(x in T)for(k=T[x].sort(function(H,O){return H.t-O.t}),U=0,M=0;M<k.length;M++)I=k[M],V={ease:I.e,duration:(I.t-(M?k[M-1].t:0))/100*c},V[x]=I.v,w.to(y,V,U),U+=V.duration;w.duration()<c&&w.to({},{duration:c-w.duration()})}}c||o.duration(c=w.duration())}else o.timeline=0;return d===!0&&!Q1&&(Oi=di(o),he.killTweensOf(y),Oi=0),Kn(m,di(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!g&&o._start===ce(m._time)&&sn(f)&&F3(di(o))&&m.data!=="nested")&&(o._tTime=-Kt,o.render(Math.max(0,-h)||0)),p&&$h(di(o),p),o}var e=t.prototype;return e.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-Kt&&!h?l:i<Kt?0:i,u,d,g,_,p,m,y,w;if(!c)B3(this,i,r,a);else if(f!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=f,w=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,r,a);if(u=ce(f%_),f===l?(g=this._repeat,u=c):(p=ce(f/_),g=~~p,g&&g===p?(u=c,g--):u>c&&(u=c)),m=this._yoyo&&g&1,m&&(u=c-u),p=js(this._tTime,_),u===o&&!a&&this._initted&&g===p)return this._tTime=f,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&u!==_&&this._initted&&(this._lock=a=1,this.render(ce(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(Kh(this,h?i:u,a,r,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var M=u<o;if(M!==this._inv){var T=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(M?-1:1)/T:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(u/c);if(this._from&&(this.ratio=y=1-y),this._tTime=f,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!r&&!p&&(pn(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;w&&w.render(i<0?i:w._dur*w._ease(u/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&Y1(this,i,r,a),pn(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&pn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&Y1(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&ki(this,1),!r&&!(h&&!o)&&(f||o||m)&&(pn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,a,o,l){Qr||nn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||fl(this,c),h=this._ease(c/this._dur),s7(this,i,r,a,o,h,c,l)?this.resetTo(i,r,a,o,1):(uo(this,0),this.parent||Zh(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Wr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!De),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Oi&&Oi.vars.overwrite!==!0)._first||Wr(this),this.parent&&a!==this.timeline.totalDuration()&&tr(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?En(i):o,c=this._ptLookup,h=this._pt,f,u,d,g,_,p,m;if((!r||r==="all")&&N3(o,l))return r==="all"&&(this._pt=0),Wr(this);for(f=this._op=this._op||[],r!=="all"&&(Te(r)&&(_={},Ye(r,function(y){return _[y]=1}),r=_),r=r7(o,r)),m=o.length;m--;)if(~l.indexOf(o[m])){u=c[m],r==="all"?(f[m]=r,g=u,d={}):(d=f[m]=f[m]||{},g=r);for(_ in g)p=u&&u[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&co(this,p,"_pt"),delete u[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&h&&Wr(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Yr(1,arguments)},t.delayedCall=function(i,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,r,a){return Yr(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,a){return he.killTweensOf(i,r,a)},t})(jr);gn(me.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ye("staggerTo,staggerFrom,staggerFromTo",function(s){me[s]=function(){var t=new Ve,e=Z1.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var dl=function(t,e,n){return t[e]=n},uu=function(t,e,n){return t[e](n)},o7=function(t,e,n,i){return t[e](i.fp,n)},l7=function(t,e,n){return t.setAttribute(e,n)},fo=function(t,e){return de(t[e])?uu:oo(t[e])&&t.setAttribute?l7:dl},fu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},c7=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},pl=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},ml=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},h7=function(t,e,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(t,e,n),r=a},u7=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?co(this,e,"_pt"):e.dep||(n=1),e=i;return!n},f7=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},gl=function(t){for(var e=t._pt,n,i,r,a;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=r},Ze=(function(){function s(e,n,i,r,a,o,l,c,h){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||fu,this.d=l||this,this.set=c||dl,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=f7,this.m=n,this.mt=r,this.tween=i},s})();Ye(sl+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return il[s]=1});mn.TweenMax=mn.TweenLite=me;mn.TimelineLite=mn.TimelineMax=Ve;he=new Ve({sortChildren:!1,defaults:Jr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});rn.stringFilter=ll;var fs=[],j0={},d7=[],Oh=0,p7=0,G1=function(t){return(j0[t]||d7).map(function(e){return e()})},ta=function(){var t=Date.now(),e=[];t-Oh>2&&(G1("matchMediaInit"),fs.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=$n.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),G1("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Oh=t,G1("matchMedia"))},du=(function(){function s(e,n){this.selector=n&&J1(n),this.data=[],this._r=[],this.isReverted=!1,this.id=p7++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){de(n)&&(r=i,i=n,n=de);var a=this,o=function(){var c=ae,h=a.selector,f;return c&&c!==a&&c.data.push(a),r&&(a.selector=J1(r)),ae=a,f=i.apply(a,arguments),de(f)&&a._r.push(f),ae=c,a.selector=h,a.isReverted=!1,f};return a.last=o,n===de?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=ae;ae=null,n(this),ae=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof me&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Ve?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof me)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=fs.length;a--;)fs[a].id===this.id&&fs.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(ta):o.removeEventListener("change",ta)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),m7=(function(){function s(e){this.contexts=[],this.scope=e,ae&&ae.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){Qn(n)||(n={matches:n});var a=new du(0,r||this.scope),o=a.conditions={},l,c,h;ae&&!a.selector&&(a.selector=ae.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=$n.matchMedia(n[c]),l&&(fs.indexOf(a)<0&&fs.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(ta):l.addEventListener("change",ta),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(f){return a.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),ao={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return au(i)})},timeline:function(t){return new Ve(t)},getTweensOf:function(t,e){return he.getTweensOf(t,e)},getProperty:function(t,e,n,i){Te(t)&&(t=En(t)[0]);var r=zi(t||{}).get,a=n?Yh:qh;return n==="native"&&(n=""),t&&(e?a((en[e]&&en[e].get||r)(t,e,n,i)):function(o,l,c){return a((en[o]&&en[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=En(t),t.length>1){var i=t.map(function(h){return He.quickSetter(h,e,n)}),r=i.length;return function(h){for(var f=r;f--;)i[f](h)}}t=t[0]||{};var a=en[e],o=zi(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var f=new a;Ks._pt=0,f.init(t,n?h+n:h,Ks,0,[t]),f.render(1,f),Ks._pt&&ml(1,Ks)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,r=He.to(t,gn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return r.resetTo(e,l,c,h)};return a.tween=r,a},isTweening:function(t){return he.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=us(t.ease,Jr.ease)),Lh(Jr,t||{})},config:function(t){return Lh(rn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!en[o]&&!mn[o]&&$r(e+" effect requires "+o+" plugin.")}),B1[e]=function(o,l,c){return n(En(o),gn(l||{},r),c)},a&&(Ve.prototype[e]=function(o,l,c){return this.add(B1[e](o,Qn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Wt[t]=us(e)},parseEase:function(t,e){return arguments.length?us(t,e):Wt},getById:function(t){return he.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Ve(t),i,r;for(n.smoothChildTiming=sn(t.smoothChildTiming),he.remove(n),n._dp=0,n._time=n._tTime=he._time,i=he._first;i;)r=i._next,(e||!(!i._dur&&i instanceof me&&i.vars.onComplete===i._targets[0]))&&Kn(n,i,i._start-i._delay),i=r;return Kn(he,n,0),n},context:function(t,e){return t?new du(t,e):ae},matchMedia:function(t){return new m7(t)},matchMediaRefresh:function(){return fs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||ta()},addEventListener:function(t,e){var n=j0[t]||(j0[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=j0[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:q3,wrapYoyo:Y3,distribute:tu,random:nu,snap:eu,normalize:X3,getUnit:Ne,clamp:V3,splitColor:ou,toArray:En,selector:J1,mapRange:su,pipe:H3,unitize:W3,interpolate:Z3,shuffle:jh},install:Gh,effects:B1,ticker:nn,updateRoot:Ve.updateRoot,plugins:en,globalTimeline:he,core:{PropTween:Ze,globals:Hh,Tween:me,Timeline:Ve,Animation:jr,getCache:zi,_removeLinkedListItem:co,reverting:function(){return De},context:function(t){return t&&ae&&(ae.data.push(t),t._ctx=ae),ae},suppressOverwrites:function(t){return Q1=t}}};Ye("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return ao[s]=me[s]});nn.add(Ve.updateRoot);Ks=ao.to({},{duration:0});var g7=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},_7=function(t,e){var n=t._targets,i,r,a;for(i in e)for(r=n.length;r--;)a=t._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=g7(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[r],i))},H1=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(Te(r)&&(l={},Ye(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}_7(o,r)}}}},He=ao.registerPlugin({name:"attr",init:function(t,e,n,i,r){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)De?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},H1("roundProps",$1),H1("modifiers"),H1("snap",eu))||ao;me.version=Ve.version=He.version="3.15.1";Vh=1;j1()&&er();var x7=Wt.Power0,v7=Wt.Power1,y7=Wt.Power2,S7=Wt.Power3,M7=Wt.Power4,b7=Wt.Linear,T7=Wt.Quad,w7=Wt.Cubic,A7=Wt.Quart,E7=Wt.Quint,R7=Wt.Strong,C7=Wt.Elastic,P7=Wt.Back,I7=Wt.SteppedEase,L7=Wt.Bounce,D7=Wt.Sine,N7=Wt.Expo,U7=Wt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var pu,Gi,sr,Ml,vs,F7,mu,bl,O7=function(){return typeof window<"u"},_i={},xs=180/Math.PI,rr=Math.PI/180,ir=Math.atan2,gu=1e8,Tl=/([A-Z])/g,B7=/(left|right|width|margin|padding|x)/i,z7=/[\s,\(]\S/,jn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},xl=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},k7=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},V7=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},G7=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},H7=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Tu=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},wu=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},W7=function(t,e,n){return t.style[e]=n},X7=function(t,e,n){return t.style.setProperty(e,n)},q7=function(t,e,n){return t._gsap[e]=n},Y7=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Z7=function(t,e,n,i,r){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},J7=function(t,e,n,i,r){var a=t._gsap;a[e]=n,a.renderTransform(r,a)},ue="transform",an=ue+"Origin",$7=function s(t,e){var n=this,i=this.target,r=i.style,a=i._gsap;if(t in _i&&r){if(this.tfm=this.tfm||{},t!=="transform")t=jn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=gi(i,o)}):this.tfm[t]=a.x?a[t]:gi(i,t),t===an&&(this.tfm.zOrigin=a.zOrigin);else return jn.transform.split(",").forEach(function(o){return s.call(n,o,e)});if(this.props.indexOf(ue)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(an,e,"")),t=ue}(r||e)&&this.props.push(t,e,r[t])},Au=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},K7=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Tl,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=bl(),(!r||!r.isStart)&&!n[ue]&&(Au(n),i.zOrigin&&n[an]&&(n[an]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Eu=function(t,e){var n={target:t,props:[],revert:K7,save:$7};return t._gsap||He.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Ru,vl=function(t,e){var n=Gi.createElementNS?Gi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Gi.createElement(t);return n&&n.style?n:Gi.createElement(t)},_n=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Tl,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,ar(e)||e,1)||""},_u="O,Moz,ms,Ms,Webkit".split(","),ar=function(t,e,n){var i=e||vs,r=i.style,a=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(_u[a]+t in r););return a<0?null:(a===3?"ms":a>=0?_u[a]:"")+t},yl=function(){O7()&&window.document&&(pu=window,Gi=pu.document,sr=Gi.documentElement,vs=vl("div")||{style:{}},F7=vl("div"),ue=ar(ue),an=ue+"Origin",vs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ru=!!ar("perspective"),bl=He.core.reverting,Ml=1)},xu=function(t){var e=t.ownerSVGElement,n=vl("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),sr.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),sr.removeChild(n),r},vu=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Cu=function(t){var e,n;try{e=t.getBBox()}catch{e=xu(t),n=1}return e&&(e.width||e.height)||n||(e=xu(t)),e&&!e.width&&!e.x&&!e.y?{x:+vu(t,["x","cx","x1"])||0,y:+vu(t,["y","cy","y1"])||0,width:0,height:0}:e},Pu=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Cu(t))},Wi=function(t,e){if(e){var n=t.style,i;e in _i&&e!==an&&(e=ue),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Tl,"-$1").toLowerCase())):n.removeAttribute(e)}},Hi=function(t,e,n,i,r,a){var o=new Ze(t._pt,e,n,0,1,a?wu:Tu);return t._pt=o,o.b=i,o.e=r,t._props.push(n),o},yu={deg:1,rad:1,turn:1},Q7={grid:1,flex:1},Xi=function s(t,e,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=vs.style,l=B7.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,u=i==="px",d=i==="%",g,_,p,m;if(i===a||!r||yu[i]||yu[a])return r;if(a!=="px"&&!u&&(r=s(t,e,n,"px")),m=t.getCTM&&Pu(t),(d||a==="%")&&(_i[e]||~e.indexOf("adius")))return g=m?t.getBBox()[l?"width":"height"]:t[h],pe(d?r/g*f:r/100*g);if(o[l?"width":"height"]=f+(u?a:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Gi||!_.appendChild)&&(_=Gi.body),p=_._gsap,p&&d&&p.width&&l&&p.time===nn.time&&!p.uncache)return pe(r/p.width*f);if(d&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=f+i,g=t[h],y?t.style[e]=y:Wi(t,e)}else(d||a==="%")&&!Q7[_n(_,"display")]&&(o.position=_n(t,"position")),_===t&&(o.position="static"),_.appendChild(vs),g=vs[h],_.removeChild(vs),o.position="absolute";return l&&d&&(p=zi(_),p.time=nn.time,p.width=_[h]),pe(u?g*r/f:g&&r?f/g*r:0)},gi=function(t,e,n,i){var r;return Ml||yl(),e in jn&&e!=="transform"&&(e=jn[e],~e.indexOf(",")&&(e=e.split(",")[0])),_i[e]&&e!=="transform"?(r=sa(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:mo(_n(t,an))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=po[e]&&po[e](t,e,n)||_n(t,e)||al(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Xi(t,e,r,n)+n:r},j7=function(t,e,n,i){if(!n||n==="none"){var r=ar(e,t,1),a=r&&_n(t,r,1);a&&a!==n?(e=r,n=a):e==="borderColor"&&(n=_n(t,"borderTopColor"))}var o=new Ze(this._pt,t.style,e,0,1,pl),l=0,c=0,h,f,u,d,g,_,p,m,y,w,M,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=_n(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=_n(t,e)||i,_?t.style[e]=_:Wi(t,e)),h=[n,i],ll(h),n=h[0],i=h[1],u=n.match(ds)||[],T=i.match(ds)||[],T.length){for(;f=ds.exec(i);)p=f[0],y=i.substring(l,f.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),p!==(_=u[c++]||"")&&(d=parseFloat(_)||0,M=_.substr((d+"").length),p.charAt(1)==="="&&(p=ps(d,p)+M),m=parseFloat(p),w=p.substr((m+"").length),l=ds.lastIndex-w.length,w||(w=w||rn.units[e]||M,l===i.length&&(i+=w,o.e+=w)),M!==w&&(d=Xi(t,e,_,w)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:d,c:m-d,m:g&&g<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?wu:Tu;return el.test(i)&&(o.e=0),this._pt=o,o},Su={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},t4=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Su[n]||n,e[1]=Su[i]||i,e.join(" ")},e4=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],_i[o]&&(l=1,o=o==="transformOrigin"?an:ue),Wi(n,o);l&&(Wi(n,ue),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",sa(n,1),a.uncache=1,Au(i)))}},po={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var a=t._pt=new Ze(t._pt,e,n,0,0,e4);return a.u=i,a.pr=-10,a.tween=r,t._props.push(n),1}}},ia=[1,0,0,1,0,0],Iu={},Lu=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Mu=function(t){var e=_n(t,ue);return Lu(e)?ia:e.substr(7).match(tl).map(pe)},wl=function(t,e){var n=t._gsap||zi(t),i=t.style,r=Mu(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ia:r):(r===ia&&!t.offsetParent&&t!==sr&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,sr.appendChild(t)),r=Mu(t),l?i.display=l:Wi(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):sr.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Sl=function(t,e,n,i,r,a){var o=t._gsap,l=r||wl(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,f=o.xOffset||0,u=o.yOffset||0,d=l[0],g=l[1],_=l[2],p=l[3],m=l[4],y=l[5],w=e.split(" "),M=parseFloat(w[0])||0,T=parseFloat(w[1])||0,A,x,b,R;n?l!==ia&&(x=d*p-g*_)&&(b=M*(p/x)+T*(-_/x)+(_*y-p*m)/x,R=M*(-g/x)+T*(d/x)-(d*y-g*m)/x,M=b,T=R):(A=Cu(t),M=A.x+(~w[0].indexOf("%")?M/100*A.width:M),T=A.y+(~(w[1]||w[0]).indexOf("%")?T/100*A.height:T)),i||i!==!1&&o.smooth?(m=M-c,y=T-h,o.xOffset=f+(m*d+y*_)-m,o.yOffset=u+(m*g+y*p)-y):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=T,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[an]="0px 0px",a&&(Hi(a,o,"xOrigin",c,M),Hi(a,o,"yOrigin",h,T),Hi(a,o,"xOffset",f,o.xOffset),Hi(a,o,"yOffset",u,o.yOffset)),t.setAttribute("data-svg-origin",M+" "+T)},sa=function(t,e){var n=t._gsap||new cl(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=_n(t,an)||"0",h,f,u,d,g,_,p,m,y,w,M,T,A,x,b,R,C,D,U,k,I,V,H,O,j,X,Q,tt,_t,Ct,Y,lt;return h=f=u=_=p=m=y=w=M=0,d=g=1,n.svg=!!(t.getCTM&&Pu(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[ue]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ue]!=="none"?l[ue]:"")),i.scale=i.rotate=i.translate="none"),x=wl(t,n.svg),n.svg&&(n.uncache?(j=t.getBBox(),c=n.xOrigin-j.x+"px "+(n.yOrigin-j.y)+"px",O=""):O=!e&&t.getAttribute("data-svg-origin"),Sl(t,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,x)),T=n.xOrigin||0,A=n.yOrigin||0,x!==ia&&(D=x[0],U=x[1],k=x[2],I=x[3],h=V=x[4],f=H=x[5],x.length===6?(d=Math.sqrt(D*D+U*U),g=Math.sqrt(I*I+k*k),_=D||U?ir(U,D)*xs:0,y=k||I?ir(k,I)*xs+_:0,y&&(g*=Math.abs(Math.cos(y*rr))),n.svg&&(h-=T-(T*D+A*k),f-=A-(T*U+A*I))):(lt=x[6],Ct=x[7],Q=x[8],tt=x[9],_t=x[10],Y=x[11],h=x[12],f=x[13],u=x[14],b=ir(lt,_t),p=b*xs,b&&(R=Math.cos(-b),C=Math.sin(-b),O=V*R+Q*C,j=H*R+tt*C,X=lt*R+_t*C,Q=V*-C+Q*R,tt=H*-C+tt*R,_t=lt*-C+_t*R,Y=Ct*-C+Y*R,V=O,H=j,lt=X),b=ir(-k,_t),m=b*xs,b&&(R=Math.cos(-b),C=Math.sin(-b),O=D*R-Q*C,j=U*R-tt*C,X=k*R-_t*C,Y=I*C+Y*R,D=O,U=j,k=X),b=ir(U,D),_=b*xs,b&&(R=Math.cos(b),C=Math.sin(b),O=D*R+U*C,j=V*R+H*C,U=U*R-D*C,H=H*R-V*C,D=O,V=j),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),d=pe(Math.sqrt(D*D+U*U+k*k)),g=pe(Math.sqrt(H*H+lt*lt)),b=ir(V,H),y=Math.abs(b)>2e-4?b*xs:0,M=Y?1/(Y<0?-Y:Y):0),n.svg&&(O=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Lu(_n(t,ue)),O&&t.setAttribute("transform",O))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(d*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=u+a,n.scaleX=pe(d),n.scaleY=pe(g),n.rotation=pe(_)+o,n.rotationX=pe(p)+o,n.rotationY=pe(m)+o,n.skewX=y+o,n.skewY=w+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[an]=mo(c)),n.xOffset=n.yOffset=0,n.force3D=rn.force3D,n.renderTransform=n.svg?i4:Ru?Du:n4,n.uncache=0,n},mo=function(t){return(t=t.split(" "))[0]+" "+t[1]},_l=function(t,e,n){var i=Ne(e);return pe(parseFloat(e)+parseFloat(Xi(t,"x",n+"px",i)))+i},n4=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Du(t,e)},gs="0deg",na="0px",_s=") ",Du=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,u=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,y=n.target,w=n.zOrigin,M="",T=m==="auto"&&t&&t!==1||m===!0;if(w&&(f!==gs||h!==gs)){var A=parseFloat(h)*rr,x=Math.sin(A),b=Math.cos(A),R;A=parseFloat(f)*rr,R=Math.cos(A),a=_l(y,a,x*R*-w),o=_l(y,o,-Math.sin(A)*-w),l=_l(y,l,b*R*-w+w)}p!==na&&(M+="perspective("+p+_s),(i||r)&&(M+="translate("+i+"%, "+r+"%) "),(T||a!==na||o!==na||l!==na)&&(M+=l!==na||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+_s),c!==gs&&(M+="rotate("+c+_s),h!==gs&&(M+="rotateY("+h+_s),f!==gs&&(M+="rotateX("+f+_s),(u!==gs||d!==gs)&&(M+="skew("+u+", "+d+_s),(g!==1||_!==1)&&(M+="scale("+g+", "+_+_s),y.style[ue]=M||"translate(0, 0)"},i4=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,u=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,y=n.forceCSS,w=parseFloat(a),M=parseFloat(o),T,A,x,b,R;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=rr,c*=rr,T=Math.cos(l)*f,A=Math.sin(l)*f,x=Math.sin(l-c)*-u,b=Math.cos(l-c)*u,c&&(h*=rr,R=Math.tan(c-h),R=Math.sqrt(1+R*R),x*=R,b*=R,h&&(R=Math.tan(h),R=Math.sqrt(1+R*R),T*=R,A*=R)),T=pe(T),A=pe(A),x=pe(x),b=pe(b)):(T=f,b=u,A=x=0),(w&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(w=Xi(d,"x",a,"px"),M=Xi(d,"y",o,"px")),(g||_||p||m)&&(w=pe(w+g-(g*T+_*x)+p),M=pe(M+_-(g*A+_*b)+m)),(i||r)&&(R=d.getBBox(),w=pe(w+i/100*R.width),M=pe(M+r/100*R.height)),R="matrix("+T+","+A+","+x+","+b+","+w+","+M+")",d.setAttribute("transform",R),y&&(d.style[ue]=R)},s4=function(t,e,n,i,r){var a=360,o=Te(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?xs:1),c=l-i,h=i+c+"deg",f,u;return o&&(f=r.split("_")[1],f==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),f==="cw"&&c<0?c=(c+a*gu)%a-~~(c/a)*a:f==="ccw"&&c>0&&(c=(c-a*gu)%a-~~(c/a)*a)),t._pt=u=new Ze(t._pt,e,n,i,c,k7),u.e=h,u.u="deg",t._props.push(n),u},bu=function(t,e){for(var n in e)t[n]=e[n];return t},r4=function(t,e,n){var i=bu({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,f,u,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[ue]=e,o=sa(n,1),Wi(n,ue),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ue],a[ue]=e,o=sa(n,1),a[ue]=c);for(l in _i)c=i[l],h=o[l],c!==h&&r.indexOf(l)<0&&(d=Ne(c),g=Ne(h),f=d!==g?Xi(n,l,c,g):parseFloat(c),u=parseFloat(h),t._pt=new Ze(t._pt,o,l,f,u-f,xl),t._pt.u=g||0,t._props.push(l));bu(o,i)};Ye("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",a=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(o){return t<2?s+o:"border"+o+s});po[t>1?"border"+s:s]=function(o,l,c,h,f){var u,d;if(arguments.length<4)return u=a.map(function(g){return gi(o,g,c)}),d=u.join(" "),d.split(u[0]).length===5?u[0]:d;u=(h+"").split(" "),d={},a.forEach(function(g,_){return d[g]=u[_]=u[_]||u[(_-1)/2|0]}),o.init(l,d,f)}});var Al={name:"css",register:yl,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var a=this._props,o=t.style,l=n.vars.startAt,c,h,f,u,d,g,_,p,m,y,w,M,T,A,x,b,R;Ml||yl(),this.styles=this.styles||Eu(t),b=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(en[_]&&ul(_,e,n,i,t,r)))){if(d=typeof h,g=po[_],d==="function"&&(h=h.call(n,i,t,r),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=nr(h)),g)g(this,t,_,h,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",pi.lastIndex=0,pi.test(c)||(p=Ne(c),m=Ne(h),m?p!==m&&(c=Xi(t,_,c,m)+m):p&&(h+=p)),this.add(o,"setProperty",c,h,i,r,0,0,_),a.push(_),b.push(_,0,o[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,r):l[_],Te(c)&&~c.indexOf("random(")&&(c=nr(c)),Ne(c+"")||c==="auto"||(c+=rn.units[_]||Ne(gi(t,_))||""),(c+"").charAt(1)==="="&&(c=gi(t,_))):c=gi(t,_),u=parseFloat(c),y=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),f=parseFloat(h),_ in jn&&(_==="autoAlpha"&&(u===1&&gi(t,"visibility")==="hidden"&&f&&(u=0),b.push("visibility",0,o.visibility),Hi(this,o,"visibility",u?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=jn[_],~_.indexOf(",")&&(_=_.split(",")[0]))),w=_ in _i,w){if(this.styles.save(_),R=h,d==="string"&&h.substring(0,6)==="var(--"){if(h=_n(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var C=t.style.perspective;t.style.perspective=h,h=_n(t,"perspective"),C?t.style.perspective=C:Wi(t,"perspective")}f=parseFloat(h)}if(M||(T=t._gsap,T.renderTransform&&!e.parseTransform||sa(t,e.parseTransform),A=e.smoothOrigin!==!1&&T.smooth,M=this._pt=new Ze(this._pt,o,ue,0,1,T.renderTransform,T,0,-1),M.dep=1),_==="scale")this._pt=new Ze(this._pt,T,"scaleY",T.scaleY,(y?ps(T.scaleY,y+f):f)-T.scaleY||0,xl),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){b.push(an,0,o[an]),h=t4(h),T.svg?Sl(t,h,0,A,0,this):(m=parseFloat(h.split(" ")[2])||0,m!==T.zOrigin&&Hi(this,T,"zOrigin",T.zOrigin,m),Hi(this,o,_,mo(c),mo(h)));continue}else if(_==="svgOrigin"){Sl(t,h,1,A,0,this);continue}else if(_ in Iu){s4(this,T,_,u,y?ps(u,y+h):h);continue}else if(_==="smoothOrigin"){Hi(this,T,"smooth",T.smooth,h);continue}else if(_==="force3D"){T[_]=h;continue}else if(_==="transform"){r4(this,h,t);continue}}else _ in o||(_=ar(_)||_);if(w||(f||f===0)&&(u||u===0)&&!z7.test(h)&&_ in o)p=(c+"").substr((u+"").length),f||(f=0),m=Ne(h)||(_ in rn.units?rn.units[_]:p),p!==m&&(u=Xi(t,_,c,m)),this._pt=new Ze(this._pt,w?T:o,_,u,(y?ps(u,y+f):f)-u,!w&&(m==="px"||_==="zIndex")&&e.autoRound!==!1?H7:xl),this._pt.u=m||0,w&&R!==h?(this._pt.b=c,this._pt.e=R,this._pt.r=G7):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=V7);else if(_ in o)j7.call(this,t,_,c,y?y+h:h);else if(_ in t)this.add(t,_,c||t[_],y?y+h:h,i,r);else if(_!=="parseTransform"){lo(_,h);continue}w||(_ in o?b.push(_,0,o[_]):typeof t[_]=="function"?b.push(_,2,t[_]()):b.push(_,1,c||t[_])),a.push(_)}}x&&gl(this)},render:function(t,e){if(e.tween._time||!bl())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:gi,aliases:jn,getSetter:function(t,e,n){var i=jn[e];return i&&i.indexOf(",")<0&&(e=i),e in _i&&e!==an&&(t._gsap.x||gi(t,"x"))?n&&mu===n?e==="scale"?Y7:q7:(mu=n||{})&&(e==="scale"?Z7:J7):t.style&&!oo(t.style[e])?W7:~e.indexOf("-")?X7:fo(t,e)},core:{_removeProperty:Wi,_getMatrix:wl}};He.utils.checkPrefix=ar;He.core.getStyleSaver=Eu;(function(s,t,e,n){var i=Ye(s+","+t+","+e,function(r){_i[r]=1});Ye(t,function(r){rn.units[r]="deg",Iu[r]=1}),jn[i[13]]=s+","+t,Ye(n,function(r){var a=r.split(":");jn[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ye("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){rn.units[s]="px"});He.registerPlugin(Al);var Je=He.registerPlugin(Al)||He,a9=Je.core.Tween;var Nu=[{position:[1.15656,.34763,.075,1.16844,.34737,.075,1.173,.322,.075,1.16706,.25976,.075,1.15828,.19871,.075,1.14672,.13885,.075,1.13247,.08016,.075,1.11559,.02264,.075,1.09615,-.03373,.075,1.07422,-.08896,.075,1.04986,-.14305,.075,1.02315,-.19603,.075,.99416,-.24788,.075,.96296,-.29864,.075,.92961,-.34831,.075,.89419,-.39689,.075,.85676,-.4444,.075,.8174,-.49085,.075,.77618,-.53625,.075,.73315,-.58061,.075,.68841,-.62394,.075,.642,-.66625,.075,.59401,-.70755,.075,.5445,-.74785,.075,.49354,-.78716,.075,.4412,-.82549,.075,.38756,-.86286,.075,.33267,-.89926,.075,.27661,-.93472,.075,.21946,-.96924,.075,.16127,-1.00283,.075,.10212,-1.0355,.075,.04208,-1.06727,.075,-.01878,-1.09814,.075,-.0804,-1.12813,.075,-.14269,-1.15724,.075,-.20561,-1.18548,.075,-.26906,-1.21287,.075,-.33299,-1.23941,.075,-.39733,-1.26512,.075,-.462,-1.29,.075,-.48404,-1.29681,.075,-.4943,-1.29252,.075,-.493,-1.276,.075,-.46112,-1.20763,.075,-.42684,-1.14202,.075,-.39032,-1.07907,.075,-.35169,-1.01865,.075,-.31112,-.96066,.075,-.26876,-.90499,.075,-.22474,-.85153,.075,-.17922,-.80015,.075,-.13236,-.75076,.075,-.0843,-.70323,.075,-.03518,-.65746,.075,.01483,-.61334,.075,.06559,-.57074,.075,.11695,-.52957,.075,.16876,-.48971,.075,.22087,-.45105,.075,.27313,-.41347,.075,.32539,-.37687,.075,.3775,-.34113,.075,.42931,-.30613,.075,.48068,-.27178,.075,.53144,-.23795,.075,.58146,-.20454,.075,.63057,-.17143,.075,.67864,-.13851,.075,.72551,-.10566,.075,.77104,-.07279,.075,.81506,-.03977,.075,.85744,-.00649,.075,.89802,.02715,.075,.93666,.06127,.075,.9732,.09599,.075,1.00749,.13141,.075,1.03938,.16765,.075,1.06873,.20482,.075,1.09538,.24302,.075,1.11919,.28238,.075,1.14,.323,.075,1.15656,.34763,-.075,1.16844,.34737,-.075,1.173,.322,-.075,1.16706,.25976,-.075,1.15828,.19871,-.075,1.14672,.13885,-.075,1.13247,.08016,-.075,1.11559,.02264,-.075,1.09615,-.03373,-.075,1.07422,-.08896,-.075,1.04986,-.14305,-.075,1.02315,-.19603,-.075,.99416,-.24788,-.075,.96296,-.29864,-.075,.92961,-.34831,-.075,.89419,-.39689,-.075,.85676,-.4444,-.075,.8174,-.49085,-.075,.77618,-.53625,-.075,.73315,-.58061,-.075,.68841,-.62394,-.075,.642,-.66625,-.075,.59401,-.70755,-.075,.5445,-.74785,-.075,.49354,-.78716,-.075,.4412,-.82549,-.075,.38756,-.86286,-.075,.33267,-.89926,-.075,.27661,-.93472,-.075,.21946,-.96924,-.075,.16127,-1.00283,-.075,.10212,-1.0355,-.075,.04208,-1.06727,-.075,-.01878,-1.09814,-.075,-.0804,-1.12813,-.075,-.14269,-1.15724,-.075,-.20561,-1.18548,-.075,-.26906,-1.21287,-.075,-.33299,-1.23941,-.075,-.39733,-1.26512,-.075,-.462,-1.29,-.075,-.48404,-1.29681,-.075,-.4943,-1.29252,-.075,-.493,-1.276,-.075,-.46112,-1.20763,-.075,-.42684,-1.14202,-.075,-.39032,-1.07907,-.075,-.35169,-1.01865,-.075,-.31112,-.96066,-.075,-.26876,-.90499,-.075,-.22474,-.85153,-.075,-.17922,-.80015,-.075,-.13236,-.75076,-.075,-.0843,-.70323,-.075,-.03518,-.65746,-.075,.01483,-.61334,-.075,.06559,-.57074,-.075,.11695,-.52957,-.075,.16876,-.48971,-.075,.22087,-.45105,-.075,.27313,-.41347,-.075,.32539,-.37687,-.075,.3775,-.34113,-.075,.42931,-.30613,-.075,.48068,-.27178,-.075,.53144,-.23795,-.075,.58146,-.20454,-.075,.63057,-.17143,-.075,.67864,-.13851,-.075,.72551,-.10566,-.075,.77104,-.07279,-.075,.81506,-.03977,-.075,.85744,-.00649,-.075,.89802,.02715,-.075,.93666,.06127,-.075,.9732,.09599,-.075,1.00749,.13141,-.075,1.03938,.16765,-.075,1.06873,.20482,-.075,1.09538,.24302,-.075,1.11919,.28238,-.075,1.14,.323,-.075,1.15656,.34763,-.075,1.15282,.35482,-.07387,1.14946,.36131,-.07061,1.14679,.36645,-.06552,1.14507,.36976,-.05911,1.14448,.3709,-.052,1.14448,.3709,.052,1.14507,.36976,.05911,1.14679,.36645,.06552,1.14946,.36131,.07061,1.15282,.35482,.07387,1.15656,.34763,.075,1.16844,.34737,-.075,1.17441,.35435,-.07387,1.1798,.36065,-.07061,1.18407,.36564,-.06552,1.18681,.36885,-.05911,1.18776,.36995,-.052,1.18776,.36995,.052,1.18681,.36885,.05911,1.18407,.36564,.06552,1.1798,.36065,.07061,1.17441,.35435,.07387,1.16844,.34737,.075,1.173,.322,-.075,1.18017,.3223,-.07387,1.18663,.32256,-.07061,1.19177,.32277,-.06552,1.19506,.32291,-.05911,1.1962,.32296,-.052,1.1962,.32296,.052,1.19506,.32291,.05911,1.19177,.32277,.06552,1.18663,.32256,.07061,1.18017,.3223,.07387,1.173,.322,.075,1.16706,.25976,-.075,1.17412,.25891,-.07387,1.18048,.25815,-.07061,1.18554,.25755,-.06552,1.18878,.25716,-.05911,1.1899,.25703,-.052,1.1899,.25703,.052,1.18878,.25716,.05911,1.18554,.25755,.06552,1.18048,.25815,.07061,1.17412,.25891,.07387,1.16706,.25976,.075,1.15828,.19871,-.075,1.16529,.19753,-.07387,1.17161,.19647,-.07061,1.17663,.19562,-.06552,1.17985,.19508,-.05911,1.18096,.19489,-.052,1.18096,.19489,.052,1.17985,.19508,.05911,1.17663,.19562,.06552,1.17161,.19647,.07061,1.16529,.19753,.07387,1.15828,.19871,.075,1.14672,.13885,-.075,1.15367,.13734,-.07387,1.15994,.13597,-.07061,1.16491,.13489,-.06552,1.1681,.13419,-.05911,1.1692,.13395,-.052,1.1692,.13395,.052,1.1681,.13419,.05911,1.16491,.13489,.06552,1.15994,.13597,.07061,1.15367,.13734,.07387,1.14672,.13885,.075,1.13247,.08016,-.075,1.13934,.07832,-.07387,1.14553,.07666,-.07061,1.15045,.07534,-.06552,1.15361,.0745,-.05911,1.1547,.07421,-.052,1.1547,.07421,.052,1.15361,.0745,.05911,1.15045,.07534,.06552,1.14553,.07666,.07061,1.13934,.07832,.07387,1.13247,.08016,.075,1.11559,.02264,-.075,1.12236,.02048,-.07387,1.12847,.01853,-.07061,1.13332,.01698,-.06552,1.13644,.01599,-.05911,1.13751,.01565,-.052,1.13751,.01565,.052,1.13644,.01599,.05911,1.13332,.01698,.06552,1.12847,.01853,.07061,1.12236,.02048,.07387,1.11559,.02264,.075,1.09615,-.03373,-.075,1.10281,-.0362,-.07387,1.10883,-.03843,-.07061,1.1136,-.0402,-.06552,1.11666,-.04134,-.05911,1.11772,-.04173,-.052,1.11772,-.04173,.052,1.11666,-.04134,.05911,1.1136,-.0402,.06552,1.10883,-.03843,.07061,1.10281,-.0362,.07387,1.09615,-.03373,.075,1.07422,-.08896,-.075,1.08076,-.09173,-.07387,1.08667,-.09423,-.07061,1.09135,-.09622,-.06552,1.09436,-.09749,-.05911,1.0954,-.09793,-.052,1.0954,-.09793,.052,1.09436,-.09749,.05911,1.09135,-.09622,.06552,1.08667,-.09423,.07061,1.08076,-.09173,.07387,1.07422,-.08896,.075,1.04986,-.14305,-.075,1.05628,-.14611,-.07387,1.06206,-.14888,-.07061,1.06666,-.15107,-.06552,1.06961,-.15247,-.05911,1.07062,-.15296,-.052,1.07062,-.15296,.052,1.06961,-.15247,.05911,1.06666,-.15107,.06552,1.06206,-.14888,.07061,1.05628,-.14611,.07387,1.04986,-.14305,.075,1.02315,-.19603,-.075,1.02943,-.19936,-.07387,1.03509,-.20237,-.07061,1.03959,-.20476,-.06552,1.04247,-.20629,-.05911,1.04347,-.20682,-.052,1.04347,-.20682,.052,1.04247,-.20629,.05911,1.03959,-.20476,.06552,1.03509,-.20237,.07061,1.02943,-.19936,.07387,1.02315,-.19603,.075,.99416,-.24788,-.075,1.00029,-.25148,-.07387,1.00582,-.25473,-.07061,1.01021,-.2573,-.06552,1.01303,-.25895,-.05911,1.014,-.25952,-.052,1.014,-.25952,.052,1.01303,-.25895,.05911,1.01021,-.2573,.06552,1.00582,-.25473,.07061,1.00029,-.25148,.07387,.99416,-.24788,.075,.96296,-.29864,-.075,.96894,-.30249,-.07387,.97433,-.30595,-.07061,.97861,-.3087,-.06552,.98136,-.31047,-.05911,.98231,-.31108,-.052,.98231,-.31108,.052,.98136,-.31047,.05911,.97861,-.3087,.06552,.97433,-.30595,.07061,.96894,-.30249,.07387,.96296,-.29864,.075,.92961,-.34831,-.075,.93543,-.35238,-.07387,.94069,-.35606,-.07061,.94486,-.35898,-.06552,.94753,-.36085,-.05911,.94846,-.3615,-.052,.94846,-.3615,.052,.94753,-.36085,.05911,.94486,-.35898,.06552,.94069,-.35606,.07061,.93543,-.35238,.07387,.92961,-.34831,.075,.89419,-.39689,-.075,.89985,-.40118,-.07387,.90496,-.40506,-.07061,.90902,-.40813,-.06552,.91162,-.41011,-.05911,.91252,-.41079,-.052,.91252,-.41079,.052,.91162,-.41011,.05911,.90902,-.40813,.06552,.90496,-.40506,.07061,.89985,-.40118,.07387,.89419,-.39689,.075,.85676,-.4444,-.075,.86227,-.4489,-.07387,.86723,-.45296,-.07061,.87117,-.45618,-.06552,.8737,-.45824,-.05911,.87458,-.45896,-.052,.87458,-.45896,.052,.8737,-.45824,.05911,.87117,-.45618,.06552,.86723,-.45296,.07061,.86227,-.4489,.07387,.85676,-.4444,.075,.8174,-.49085,-.075,.82275,-.49554,-.07387,.82757,-.49977,-.07061,.83139,-.50313,-.06552,.83385,-.50528,-.05911,.83469,-.50602,-.052,.83469,-.50602,.052,.83385,-.50528,.05911,.83139,-.50313,.06552,.82757,-.49977,.07061,.82275,-.49554,.07387,.8174,-.49085,.075,.77618,-.53625,-.075,.78136,-.54112,-.07387,.78604,-.5455,-.07061,.78975,-.54899,-.06552,.79213,-.55122,-.05911,.79295,-.55199,-.052,.79295,-.55199,.052,.79213,-.55122,.05911,.78975,-.54899,.06552,.78604,-.5455,.07061,.78136,-.54112,.07387,.77618,-.53625,.075,.73315,-.58061,-.075,.73818,-.58564,-.07387,.74271,-.59018,-.07061,.74631,-.59378,-.06552,.74862,-.59609,-.05911,.74941,-.59688,-.052,.74941,-.59688,.052,.74862,-.59609,.05911,.74631,-.59378,.06552,.74271,-.59018,.07061,.73818,-.58564,.07387,.73315,-.58061,.075,.68841,-.62394,-.075,.69327,-.62912,-.07387,.69766,-.63379,-.07061,.70115,-.6375,-.06552,.70339,-.63988,-.05911,.70416,-.6407,-.052,.70416,-.6407,.052,.70339,-.63988,.05911,.70115,-.6375,.06552,.69766,-.63379,.07061,.69327,-.62912,.07387,.68841,-.62394,.075,.642,-.66625,-.075,.64671,-.67157,-.07387,.65097,-.67637,-.07061,.65434,-.68018,-.06552,.65651,-.68263,-.05911,.65725,-.68347,-.052,.65725,-.68347,.052,.65651,-.68263,.05911,.65434,-.68018,.06552,.65097,-.67637,.07061,.64671,-.67157,.07387,.642,-.66625,.075,.59401,-.70755,-.075,.59857,-.713,-.07387,.60269,-.71792,-.07061,.60595,-.72182,-.06552,.60805,-.72433,-.05911,.60877,-.72519,-.052,.60877,-.72519,.052,.60805,-.72433,.05911,.60595,-.72182,.06552,.60269,-.71792,.07061,.59857,-.713,.07387,.59401,-.70755,.075,.5445,-.74785,-.075,.54891,-.75342,-.07387,.55289,-.75845,-.07061,.55606,-.76243,-.06552,.55808,-.76499,-.05911,.55878,-.76588,-.052,.55878,-.76588,.052,.55808,-.76499,.05911,.55606,-.76243,.06552,.55289,-.75845,.07061,.54891,-.75342,.07387,.5445,-.74785,.075,.49354,-.78716,-.075,.49781,-.79284,-.07387,.50166,-.79797,-.07061,.50472,-.80204,-.06552,.50668,-.80465,-.05911,.50736,-.80555,-.052,.50736,-.80555,.052,.50668,-.80465,.05911,.50472,-.80204,.06552,.50166,-.79797,.07061,.49781,-.79284,.07387,.49354,-.78716,.075,.4412,-.82549,-.075,.44533,-.83128,-.07387,.44906,-.83649,-.07061,.45202,-.84064,-.06552,.45392,-.84329,-.05911,.45457,-.84421,-.052,.45457,-.84421,.052,.45392,-.84329,.05911,.45202,-.84064,.06552,.44906,-.83649,.07061,.44533,-.83128,.07387,.4412,-.82549,.075,.38756,-.86286,-.075,.39155,-.86873,-.07387,.39516,-.87404,-.07061,.39802,-.87825,-.06552,.39985,-.88095,-.05911,.40049,-.88188,-.052,.40049,-.88188,.052,.39985,-.88095,.05911,.39802,-.87825,.06552,.39516,-.87404,.07061,.39155,-.86873,.07387,.38756,-.86286,.075,.33267,-.89926,-.075,.33653,-.90523,-.07387,.34002,-.91061,-.07061,.34279,-.91488,-.06552,.34456,-.91762,-.05911,.34518,-.91857,-.052,.34518,-.91857,.052,.34456,-.91762,.05911,.34279,-.91488,.06552,.34002,-.91061,.07061,.33653,-.90523,.07387,.33267,-.89926,.075,.27661,-.93472,-.075,.28035,-.94076,-.07387,.28372,-.94622,-.07061,.2864,-.95055,-.06552,.28812,-.95333,-.05911,.28871,-.95428,-.052,.28871,-.95428,.052,.28812,-.95333,.05911,.2864,-.95055,.06552,.28372,-.94622,.07061,.28035,-.94076,.07387,.27661,-.93472,.075,.21946,-.96924,-.075,.22307,-.97536,-.07387,.22633,-.98088,-.07061,.22892,-.98526,-.06552,.23058,-.98807,-.05911,.23115,-.98904,-.052,.23115,-.98904,.052,.23058,-.98807,.05911,.22892,-.98526,.06552,.22633,-.98088,.07061,.22307,-.97536,.07387,.21946,-.96924,.075,.16127,-1.00283,-.075,.16477,-1.00902,-.07387,.16792,-1.0146,-.07061,.17042,-1.01903,-.06552,.17203,-1.02188,-.05911,.17258,-1.02286,-.052,.17258,-1.02286,.052,.17203,-1.02188,.05911,.17042,-1.01903,.06552,.16792,-1.0146,.07061,.16477,-1.00902,.07387,.16127,-1.00283,.075,.10212,-1.0355,-.075,.1055,-1.04176,-.07387,.10855,-1.0474,-.07061,.11097,-1.05187,-.06552,.11253,-1.05475,-.05911,.11306,-1.05574,-.052,.11306,-1.05574,.052,.11253,-1.05475,.05911,.11097,-1.05187,.06552,.10855,-1.0474,.07061,.1055,-1.04176,.07387,.10212,-1.0355,.075,.04208,-1.06727,-.075,.04535,-1.07358,-.07387,.0483,-1.07928,-.07061,.05064,-1.08379,-.06552,.05215,-1.0867,-.05911,.05266,-1.0877,-.052,.05266,-1.0877,.052,.05215,-1.0867,.05911,.05064,-1.08379,.06552,.0483,-1.07928,.07061,.04535,-1.07358,.07387,.04208,-1.06727,.075,-.01878,-1.09814,-.075,-.01562,-1.10451,-.07387,-.01276,-1.11025,-.07061,-.0105,-1.11481,-.06552,-.00905,-1.11773,-.05911,-.00855,-1.11874,-.052,-.00855,-1.11874,.052,-.00905,-1.11773,.05911,-.0105,-1.11481,.06552,-.01276,-1.11025,.07061,-.01562,-1.10451,.07387,-.01878,-1.09814,.075,-.0804,-1.12813,-.075,-.07734,-1.13454,-.07387,-.07458,-1.14033,-.07061,-.07239,-1.14492,-.06552,-.07098,-1.14787,-.05911,-.07049,-1.14889,-.052,-.07049,-1.14889,.052,-.07098,-1.14787,.05911,-.07239,-1.14492,.06552,-.07458,-1.14033,.07061,-.07734,-1.13454,.07387,-.0804,-1.12813,.075,-.14269,-1.15724,-.075,-.13973,-1.1637,-.07387,-.13706,-1.16953,-.07061,-.13494,-1.17415,-.06552,-.13358,-1.17713,-.05911,-.13312,-1.17815,-.052,-.13312,-1.17815,.052,-.13358,-1.17713,.05911,-.13494,-1.17415,.06552,-.13706,-1.16953,.07061,-.13973,-1.1637,.07387,-.14269,-1.15724,.075,-.20561,-1.18548,-.075,-.20274,-1.19199,-.07387,-.20016,-1.19785,-.07061,-.19811,-1.20251,-.06552,-.19679,-1.2055,-.05911,-.19634,-1.20653,-.052,-.19634,-1.20653,.052,-.19679,-1.2055,.05911,-.19811,-1.20251,.06552,-.20016,-1.19785,.07061,-.20274,-1.19199,.07387,-.20561,-1.18548,.075,-.26906,-1.21287,-.075,-.26629,-1.21941,-.07387,-.26379,-1.22532,-.07061,-.26181,-1.23,-.06552,-.26053,-1.23301,-.05911,-.2601,-1.23405,-.052,-.2601,-1.23405,.052,-.26053,-1.23301,.05911,-.26181,-1.23,.06552,-.26379,-1.22532,.07061,-.26629,-1.21941,.07387,-.26906,-1.21287,.075,-.33299,-1.23941,-.075,-.33031,-1.24599,-.07387,-.32789,-1.25193,-.07061,-.32597,-1.25664,-.06552,-.32474,-1.25967,-.05911,-.32432,-1.26071,-.052,-.32432,-1.26071,.052,-.32474,-1.25967,.05911,-.32597,-1.25664,.06552,-.32789,-1.25193,.07061,-.33031,-1.24599,.07387,-.33299,-1.23941,.075,-.39733,-1.26512,-.075,-.39473,-1.27173,-.07387,-.39239,-1.2777,-.07061,-.39054,-1.28244,-.06552,-.38934,-1.28548,-.05911,-.38893,-1.28653,-.052,-.38893,-1.28653,.052,-.38934,-1.28548,.05911,-.39054,-1.28244,.06552,-.39239,-1.2777,.07061,-.39473,-1.27173,.07387,-.39733,-1.26512,.075,-.462,-1.29,-.075,-.45967,-1.29672,-.07387,-.45757,-1.30278,-.07061,-.4559,-1.30759,-.06552,-.45483,-1.31068,-.05911,-.45446,-1.31174,-.052,-.45446,-1.31174,.052,-.45483,-1.31068,.05911,-.4559,-1.30759,.06552,-.45757,-1.30278,.07061,-.45967,-1.29672,.07387,-.462,-1.29,.075,-.48404,-1.29681,-.075,-.4844,-1.30437,-.07387,-.48473,-1.31118,-.07061,-.48499,-1.31659,-.06552,-.48516,-1.32006,-.05911,-.48522,-1.32126,-.052,-.48522,-1.32126,.052,-.48516,-1.32006,.05911,-.48499,-1.31659,.06552,-.48473,-1.31118,.07061,-.4844,-1.30437,.07387,-.48404,-1.29681,.075,-.4943,-1.29252,-.075,-.50178,-1.29709,-.07387,-.50854,-1.30121,-.07061,-.5139,-1.30448,-.06552,-.51734,-1.30658,-.05911,-.51853,-1.30731,-.052,-.51853,-1.30731,.052,-.51734,-1.30658,.05911,-.5139,-1.30448,.06552,-.50854,-1.30121,.07061,-.50178,-1.29709,.07387,-.4943,-1.29252,.075,-.493,-1.276,-.075,-.49999,-1.27416,-.07387,-.50629,-1.2725,-.07061,-.51129,-1.27119,-.06552,-.5145,-1.27034,-.05911,-.5156,-1.27005,-.052,-.5156,-1.27005,.052,-.5145,-1.27034,.05911,-.51129,-1.27119,.06552,-.50629,-1.2725,.07061,-.49999,-1.27416,.07387,-.493,-1.276,.075,-.46112,-1.20763,-.075,-.46749,-1.20448,-.07387,-.47324,-1.20164,-.07061,-.47781,-1.19939,-.06552,-.48074,-1.19794,-.05911,-.48175,-1.19744,-.052,-.48175,-1.19744,.052,-.48074,-1.19794,.05911,-.47781,-1.19939,.06552,-.47324,-1.20164,.07061,-.46749,-1.20448,.07387,-.46112,-1.20763,.075,-.42684,-1.14202,-.075,-.43307,-1.13859,-.07387,-.43869,-1.1355,-.07061,-.44314,-1.13304,-.06552,-.44601,-1.13146,-.05911,-.44699,-1.13092,-.052,-.44699,-1.13092,.052,-.44601,-1.13146,.05911,-.44314,-1.13304,.06552,-.43869,-1.1355,.07061,-.43307,-1.13859,.07387,-.42684,-1.14202,.075,-.39032,-1.07907,-.075,-.39639,-1.07537,-.07387,-.40186,-1.07203,-.07061,-.40621,-1.06938,-.06552,-.409,-1.06768,-.05911,-.40996,-1.0671,-.052,-.40996,-1.0671,.052,-.409,-1.06768,.05911,-.40621,-1.06938,.06552,-.40186,-1.07203,.07061,-.39639,-1.07537,.07387,-.39032,-1.07907,.075,-.35169,-1.01865,-.075,-.3576,-1.0147,-.07387,-.36293,-1.01113,-.07061,-.36716,-1.0083,-.06552,-.36988,-1.00649,-.05911,-.37082,-1.00586,-.052,-.37082,-1.00586,.052,-.36988,-1.00649,.05911,-.36716,-1.0083,.06552,-.36293,-1.01113,.07061,-.3576,-1.0147,.07387,-.35169,-1.01865,.075,-.31112,-.96066,-.075,-.31687,-.95647,-.07387,-.32205,-.95269,-.07061,-.32616,-.94969,-.06552,-.3288,-.94777,-.05911,-.32971,-.9471,-.052,-.32971,-.9471,.052,-.3288,-.94777,.05911,-.32616,-.94969,.06552,-.32205,-.95269,.07061,-.31687,-.95647,.07387,-.31112,-.96066,.075,-.26876,-.90499,-.075,-.27433,-.90058,-.07387,-.27936,-.8966,-.07061,-.28335,-.89344,-.06552,-.28591,-.89141,-.05911,-.28679,-.89071,-.052,-.28679,-.89071,.052,-.28591,-.89141,.05911,-.28335,-.89344,.06552,-.27936,-.8966,.07061,-.27433,-.90058,.07387,-.26876,-.90499,.075,-.22474,-.85153,-.075,-.23014,-.84691,-.07387,-.23502,-.84274,-.07061,-.23889,-.83944,-.06552,-.24137,-.83732,-.05911,-.24223,-.83658,-.052,-.24223,-.83658,.052,-.24137,-.83732,.05911,-.23889,-.83944,.06552,-.23502,-.84274,.07061,-.23014,-.84691,.07387,-.22474,-.85153,.075,-.17922,-.80015,-.075,-.18446,-.79535,-.07387,-.18919,-.79101,-.07061,-.19294,-.78757,-.06552,-.19535,-.78536,-.05911,-.19618,-.7846,-.052,-.19618,-.7846,.052,-.19535,-.78536,.05911,-.19294,-.78757,.06552,-.18919,-.79101,.07061,-.18446,-.79535,.07387,-.17922,-.80015,.075,-.13236,-.75076,-.075,-.13744,-.74578,-.07387,-.14202,-.74129,-.07061,-.14565,-.73773,-.06552,-.14799,-.73545,-.05911,-.14879,-.73466,-.052,-.14879,-.73466,.052,-.14799,-.73545,.05911,-.14565,-.73773,.06552,-.14202,-.74129,.07061,-.13744,-.74578,.07387,-.13236,-.75076,.075,-.0843,-.70323,-.075,-.08922,-.6981,-.07387,-.09366,-.69348,-.07061,-.09718,-.6898,-.06552,-.09945,-.68745,-.05911,-.10023,-.68664,-.052,-.10023,-.68664,.052,-.09945,-.68745,.05911,-.09718,-.6898,.06552,-.09366,-.69348,.07061,-.08922,-.6981,.07387,-.0843,-.70323,.075,-.03518,-.65746,-.075,-.03996,-.65219,-.07387,-.04427,-.64744,-.07061,-.04769,-.64367,-.06552,-.04988,-.64125,-.05911,-.05064,-.64042,-.052,-.05064,-.64042,.052,-.04988,-.64125,.05911,-.04769,-.64367,.06552,-.04427,-.64744,.07061,-.03996,-.65219,.07387,-.03518,-.65746,.075,.01483,-.61334,-.075,.01019,-.60795,-.07387,.00601,-.60309,-.07061,.00269,-.59923,-.06552,56e-5,-.59675,-.05911,-18e-5,-.5959,-.052,-18e-5,-.5959,.052,56e-5,-.59675,.05911,.00269,-.59923,.06552,.00601,-.60309,.07061,.01019,-.60795,.07387,.01483,-.61334,.075,.06559,-.57074,-.075,.06108,-.56525,-.07387,.05701,-.56029,-.07061,.05379,-.55636,-.06552,.05171,-.55383,-.05911,.051,-.55296,-.052,.051,-.55296,.052,.05171,-.55383,.05911,.05379,-.55636,.06552,.05701,-.56029,.07061,.06108,-.56525,.07387,.06559,-.57074,.075,.11695,-.52957,-.075,.11256,-.52398,-.07387,.1086,-.51894,-.07061,.10545,-.51494,-.06552,.10344,-.51237,-.05911,.10274,-.51148,-.052,.10274,-.51148,.052,.10344,-.51237,.05911,.10545,-.51494,.06552,.1086,-.51894,.07061,.11256,-.52398,.07387,.11695,-.52957,.075,.16876,-.48971,-.075,.16447,-.48404,-.07387,.16061,-.47893,-.07061,.15754,-.47487,-.06552,.15557,-.47226,-.05911,.15489,-.47136,-.052,.15489,-.47136,.052,.15557,-.47226,.05911,.15754,-.47487,.06552,.16061,-.47893,.07061,.16447,-.48404,.07387,.16876,-.48971,.075,.22087,-.45105,-.075,.21667,-.44531,-.07387,.21289,-.44013,-.07061,.20989,-.43602,-.06552,.20796,-.43339,-.05911,.2073,-.43248,-.052,.2073,-.43248,.052,.20796,-.43339,.05911,.20989,-.43602,.06552,.21289,-.44013,.07061,.21667,-.44531,.07387,.22087,-.45105,.075,.27313,-.41347,-.075,.26901,-.40768,-.07387,.2653,-.40245,-.07061,.26236,-.3983,-.06552,.26047,-.39563,-.05911,.25982,-.39471,-.052,.25982,-.39471,.052,.26047,-.39563,.05911,.26236,-.3983,.06552,.2653,-.40245,.07061,.26901,-.40768,.07387,.27313,-.41347,.075,.32539,-.37687,-.075,.32134,-.37103,-.07387,.31769,-.36576,-.07061,.31479,-.36157,-.06552,.31293,-.35889,-.05911,.31229,-.35796,-.052,.31229,-.35796,.052,.31293,-.35889,.05911,.31479,-.36157,.06552,.31769,-.36576,.07061,.32134,-.37103,.07387,.32539,-.37687,.075,.3775,-.34113,-.075,.3735,-.33525,-.07387,.36989,-.32995,-.07061,.36703,-.32574,-.06552,.36519,-.32304,-.05911,.36456,-.32211,-.052,.36456,-.32211,.052,.36519,-.32304,.05911,.36703,-.32574,.06552,.36989,-.32995,.07061,.3735,-.33525,.07387,.3775,-.34113,.075,.42931,-.30613,-.075,.42535,-.30023,-.07387,.42177,-.29491,-.07061,.41893,-.29069,-.06552,.41711,-.28798,-.05911,.41648,-.28704,-.052,.41648,-.28704,.052,.41711,-.28798,.05911,.41893,-.29069,.06552,.42177,-.29491,.07061,.42535,-.30023,.07387,.42931,-.30613,.075,.48068,-.27178,-.075,.47673,-.26587,-.07387,.47317,-.26053,-.07061,.47034,-.2563,-.06552,.46853,-.25359,-.05911,.46791,-.25265,-.052,.46791,-.25265,.052,.46853,-.25359,.05911,.47034,-.2563,.06552,.47317,-.26053,.07061,.47673,-.26587,.07387,.48068,-.27178,.075,.53144,-.23795,-.075,.5275,-.23204,-.07387,.52394,-.2267,-.07061,.52111,-.22247,-.06552,.5193,-.21975,-.05911,.51867,-.21882,-.052,.51867,-.21882,.052,.5193,-.21975,.05911,.52111,-.22247,.06552,.52394,-.2267,.07061,.5275,-.23204,.07387,.53144,-.23795,.075,.58146,-.20454,-.075,.5775,-.19864,-.07387,.57392,-.19331,-.07061,.57109,-.18909,-.06552,.56927,-.18637,-.05911,.56864,-.18544,-.052,.56864,-.18544,.052,.56927,-.18637,.05911,.57109,-.18909,.06552,.57392,-.19331,.07061,.5775,-.19864,.07387,.58146,-.20454,.075,.63057,-.17143,-.075,.62658,-.16555,-.07387,.62298,-.16024,-.07061,.62012,-.15604,-.06552,.61828,-.15333,-.05911,.61765,-.1524,-.052,.61765,-.1524,.052,.61828,-.15333,.05911,.62012,-.15604,.06552,.62298,-.16024,.07061,.62658,-.16555,.07387,.63057,-.17143,.075,.67864,-.13851,-.075,.6746,-.13266,-.07387,.67094,-.12739,-.07061,.66805,-.12321,-.06552,.66619,-.12052,-.05911,.66555,-.1196,-.052,.66555,-.1196,.052,.66619,-.12052,.05911,.66805,-.12321,.06552,.67094,-.12739,.07061,.6746,-.13266,.07387,.67864,-.13851,.075,.72551,-.10566,-.075,.72139,-.09987,-.07387,.71768,-.09465,-.07061,.71473,-.0905,-.06552,.71283,-.08784,-.05911,.71218,-.08692,-.052,.71218,-.08692,.052,.71283,-.08784,.05911,.71473,-.0905,.06552,.71768,-.09465,.07061,.72139,-.09987,.07387,.72551,-.10566,.075,.77104,-.07279,-.075,.76683,-.06707,-.07387,.76302,-.0619,-.07061,.76001,-.0578,-.06552,.75807,-.05517,-.05911,.7574,-.05427,-.052,.7574,-.05427,.052,.75807,-.05517,.05911,.76001,-.0578,.06552,.76302,-.0619,.07061,.76683,-.06707,.07387,.77104,-.07279,.075,.81506,-.03977,-.075,.81074,-.03413,-.07387,.80683,-.02905,-.07061,.80373,-.02501,-.06552,.80175,-.02242,-.05911,.80106,-.02152,-.052,.80106,-.02152,.052,.80175,-.02242,.05911,.80373,-.02501,.06552,.80683,-.02905,.07061,.81074,-.03413,.07387,.81506,-.03977,.075,.85744,-.00649,-.075,.85298,-96e-5,-.07387,.84895,.00403,-.07061,.84576,.00799,-.06552,.84371,.01053,-.05911,.843,.01141,-.052,.843,.01141,.052,.84371,.01053,.05911,.84576,.00799,.06552,.84895,.00403,.07061,.85298,-96e-5,.07387,.85744,-.00649,.075,.89802,.02715,-.075,.8934,.03255,-.07387,.88923,.03742,-.07061,.88592,.04129,-.06552,.8838,.04377,-.05911,.88307,.04463,-.052,.88307,.04463,.052,.8838,.04377,.05911,.88592,.04129,.06552,.88923,.03742,.07061,.8934,.03255,.07387,.89802,.02715,.075,.93666,.06127,-.075,.93186,.06652,-.07387,.92752,.07124,-.07061,.92409,.075,-.06552,.92188,.07741,-.05911,.92112,.07824,-.052,.92112,.07824,.052,.92188,.07741,.05911,.92409,.075,.06552,.92752,.07124,.07061,.93186,.06652,.07387,.93666,.06127,.075,.9732,.09599,-.075,.96819,.10104,-.07387,.96368,.1056,-.07061,.9601,.10921,-.06552,.9578,.11154,-.05911,.95701,.11234,-.052,.95701,.11234,.052,.9578,.11154,.05911,.9601,.10921,.06552,.96368,.1056,.07061,.96819,.10104,.07387,.9732,.09599,.075,1.00749,.13141,-.075,1.00226,.13624,-.07387,.99755,.14059,-.07061,.99381,.14404,-.06552,.99141,.14626,-.05911,.99058,.14702,-.052,.99058,.14702,.052,.99141,.14626,.05911,.99381,.14404,.06552,.99755,.14059,.07061,1.00226,.13624,.07387,1.00749,.13141,.075,1.03938,.16765,-.075,1.03392,.17221,-.07387,1.029,.17631,-.07061,1.02509,.17957,-.06552,1.02258,.18167,-.05911,1.02171,.18239,-.052,1.02171,.18239,.052,1.02258,.18167,.05911,1.02509,.17957,.06552,1.029,.17631,.07061,1.03392,.17221,.07387,1.03938,.16765,.075,1.06873,.20482,-.075,1.06302,.20906,-.07387,1.05787,.21288,-.07061,1.05379,.21592,-.06552,1.05116,.21786,-.05911,1.05026,.21854,-.052,1.05026,.21854,.052,1.05116,.21786,.05911,1.05379,.21592,.06552,1.05787,.21288,.07061,1.06302,.20906,.07387,1.06873,.20482,.075,1.09538,.24302,-.075,1.08942,.2469,-.07387,1.08404,.2504,-.07061,1.07977,.25317,-.06552,1.07703,.25495,-.05911,1.07609,.25557,-.052,1.07609,.25557,.052,1.07703,.25495,.05911,1.07977,.25317,.06552,1.08404,.2504,.07061,1.08942,.2469,.07387,1.09538,.24302,.075,1.11919,.28238,-.075,1.11298,.28584,-.07387,1.10737,.28897,-.07061,1.10293,.29145,-.06552,1.10007,.29304,-.05911,1.09909,.29359,-.052,1.09909,.29359,.052,1.10007,.29304,.05911,1.10293,.29145,.06552,1.10737,.28897,.07061,1.11298,.28584,.07387,1.11919,.28238,.075,1.14,.323,-.075,1.13387,.32662,-.07387,1.12833,.32988,-.07061,1.12394,.33247,-.06552,1.12112,.33413,-.05911,1.12015,.3347,-.052,1.12015,.3347,.052,1.12112,.33413,.05911,1.12394,.33247,.06552,1.12833,.32988,.07061,1.13387,.32662,.07387,1.14,.323,.075],index:[81,1,0,81,2,1,80,2,81,80,3,2,79,3,80,79,4,3,78,4,79,77,4,78,77,5,4,76,5,77,76,6,5,75,6,76,74,6,75,74,7,6,73,7,74,72,7,73,72,8,7,71,8,72,71,9,8,70,9,71,69,9,70,69,10,9,68,10,69,67,10,68,67,11,10,66,11,67,66,12,11,65,12,66,64,12,65,64,13,12,63,13,64,63,14,13,62,14,63,61,14,62,61,15,14,60,15,61,60,16,15,59,16,60,59,17,16,58,17,59,57,17,58,57,18,17,56,18,57,56,19,18,55,19,56,55,20,19,54,20,55,54,21,20,53,21,54,53,22,21,52,22,53,52,23,22,52,24,23,51,24,52,51,25,24,50,25,51,50,26,25,49,26,50,49,27,26,49,28,27,48,28,49,48,29,28,47,29,48,47,30,29,47,31,30,46,31,47,46,32,31,46,33,32,45,33,46,45,34,33,45,35,34,44,35,45,44,36,35,44,37,36,43,37,44,43,38,37,43,39,38,43,40,39,42,40,43,42,41,40,163,82,83,163,83,84,162,163,84,162,84,85,161,162,85,161,85,86,160,161,86,159,160,86,159,86,87,158,159,87,158,87,88,157,158,88,156,157,88,156,88,89,155,156,89,154,155,89,154,89,90,153,154,90,153,90,91,152,153,91,151,152,91,151,91,92,150,151,92,149,150,92,149,92,93,148,149,93,148,93,94,147,148,94,146,147,94,146,94,95,145,146,95,145,95,96,144,145,96,143,144,96,143,96,97,142,143,97,142,97,98,141,142,98,141,98,99,140,141,99,139,140,99,139,99,100,138,139,100,138,100,101,137,138,101,137,101,102,136,137,102,136,102,103,135,136,103,135,103,104,134,135,104,134,104,105,134,105,106,133,134,106,133,106,107,132,133,107,132,107,108,131,132,108,131,108,109,131,109,110,130,131,110,130,110,111,129,130,111,129,111,112,129,112,113,128,129,113,128,113,114,128,114,115,127,128,115,127,115,116,127,116,117,126,127,117,126,117,118,126,118,119,125,126,119,125,119,120,125,120,121,125,121,122,124,125,122,124,122,123,165,177,176,165,176,164,166,178,177,166,177,165,167,179,178,167,178,166,168,180,179,168,179,167,169,181,180,169,180,168,170,182,181,170,181,169,171,183,182,171,182,170,172,184,183,172,183,171,173,185,184,173,184,172,174,186,185,174,185,173,175,187,186,175,186,174,177,189,188,177,188,176,178,190,189,178,189,177,179,191,190,179,190,178,180,192,191,180,191,179,181,193,192,181,192,180,182,194,193,182,193,181,183,195,194,183,194,182,184,196,195,184,195,183,185,197,196,185,196,184,186,198,197,186,197,185,187,199,198,187,198,186,189,201,200,189,200,188,190,202,201,190,201,189,191,203,202,191,202,190,192,204,203,192,203,191,193,205,204,193,204,192,194,206,205,194,205,193,195,207,206,195,206,194,196,208,207,196,207,195,197,209,208,197,208,196,198,210,209,198,209,197,199,211,210,199,210,198,201,213,212,201,212,200,202,214,213,202,213,201,203,215,214,203,214,202,204,216,215,204,215,203,205,217,216,205,216,204,206,218,217,206,217,205,207,219,218,207,218,206,208,220,219,208,219,207,209,221,220,209,220,208,210,222,221,210,221,209,211,223,222,211,222,210,213,225,224,213,224,212,214,226,225,214,225,213,215,227,226,215,226,214,216,228,227,216,227,215,217,229,228,217,228,216,218,230,229,218,229,217,219,231,230,219,230,218,220,232,231,220,231,219,221,233,232,221,232,220,222,234,233,222,233,221,223,235,234,223,234,222,225,237,236,225,236,224,226,238,237,226,237,225,227,239,238,227,238,226,228,240,239,228,239,227,229,241,240,229,240,228,230,242,241,230,241,229,231,243,242,231,242,230,232,244,243,232,243,231,233,245,244,233,244,232,234,246,245,234,245,233,235,247,246,235,246,234,237,249,248,237,248,236,238,250,249,238,249,237,239,251,250,239,250,238,240,252,251,240,251,239,241,253,252,241,252,240,242,254,253,242,253,241,243,255,254,243,254,242,244,256,255,244,255,243,245,257,256,245,256,244,246,258,257,246,257,245,247,259,258,247,258,246,249,261,260,249,260,248,250,262,261,250,261,249,251,263,262,251,262,250,252,264,263,252,263,251,253,265,264,253,264,252,254,266,265,254,265,253,255,267,266,255,266,254,256,268,267,256,267,255,257,269,268,257,268,256,258,270,269,258,269,257,259,271,270,259,270,258,261,273,272,261,272,260,262,274,273,262,273,261,263,275,274,263,274,262,264,276,275,264,275,263,265,277,276,265,276,264,266,278,277,266,277,265,267,279,278,267,278,266,268,280,279,268,279,267,269,281,280,269,280,268,270,282,281,270,281,269,271,283,282,271,282,270,273,285,284,273,284,272,274,286,285,274,285,273,275,287,286,275,286,274,276,288,287,276,287,275,277,289,288,277,288,276,278,290,289,278,289,277,279,291,290,279,290,278,280,292,291,280,291,279,281,293,292,281,292,280,282,294,293,282,293,281,283,295,294,283,294,282,285,297,296,285,296,284,286,298,297,286,297,285,287,299,298,287,298,286,288,300,299,288,299,287,289,301,300,289,300,288,290,302,301,290,301,289,291,303,302,291,302,290,292,304,303,292,303,291,293,305,304,293,304,292,294,306,305,294,305,293,295,307,306,295,306,294,297,309,308,297,308,296,298,310,309,298,309,297,299,311,310,299,310,298,300,312,311,300,311,299,301,313,312,301,312,300,302,314,313,302,313,301,303,315,314,303,314,302,304,316,315,304,315,303,305,317,316,305,316,304,306,318,317,306,317,305,307,319,318,307,318,306,309,321,320,309,320,308,310,322,321,310,321,309,311,323,322,311,322,310,312,324,323,312,323,311,313,325,324,313,324,312,314,326,325,314,325,313,315,327,326,315,326,314,316,328,327,316,327,315,317,329,328,317,328,316,318,330,329,318,329,317,319,331,330,319,330,318,321,333,332,321,332,320,322,334,333,322,333,321,323,335,334,323,334,322,324,336,335,324,335,323,325,337,336,325,336,324,326,338,337,326,337,325,327,339,338,327,338,326,328,340,339,328,339,327,329,341,340,329,340,328,330,342,341,330,341,329,331,343,342,331,342,330,333,345,344,333,344,332,334,346,345,334,345,333,335,347,346,335,346,334,336,348,347,336,347,335,337,349,348,337,348,336,338,350,349,338,349,337,339,351,350,339,350,338,340,352,351,340,351,339,341,353,352,341,352,340,342,354,353,342,353,341,343,355,354,343,354,342,345,357,356,345,356,344,346,358,357,346,357,345,347,359,358,347,358,346,348,360,359,348,359,347,349,361,360,349,360,348,350,362,361,350,361,349,351,363,362,351,362,350,352,364,363,352,363,351,353,365,364,353,364,352,354,366,365,354,365,353,355,367,366,355,366,354,357,369,368,357,368,356,358,370,369,358,369,357,359,371,370,359,370,358,360,372,371,360,371,359,361,373,372,361,372,360,362,374,373,362,373,361,363,375,374,363,374,362,364,376,375,364,375,363,365,377,376,365,376,364,366,378,377,366,377,365,367,379,378,367,378,366,369,381,380,369,380,368,370,382,381,370,381,369,371,383,382,371,382,370,372,384,383,372,383,371,373,385,384,373,384,372,374,386,385,374,385,373,375,387,386,375,386,374,376,388,387,376,387,375,377,389,388,377,388,376,378,390,389,378,389,377,379,391,390,379,390,378,381,393,392,381,392,380,382,394,393,382,393,381,383,395,394,383,394,382,384,396,395,384,395,383,385,397,396,385,396,384,386,398,397,386,397,385,387,399,398,387,398,386,388,400,399,388,399,387,389,401,400,389,400,388,390,402,401,390,401,389,391,403,402,391,402,390,393,405,404,393,404,392,394,406,405,394,405,393,395,407,406,395,406,394,396,408,407,396,407,395,397,409,408,397,408,396,398,410,409,398,409,397,399,411,410,399,410,398,400,412,411,400,411,399,401,413,412,401,412,400,402,414,413,402,413,401,403,415,414,403,414,402,405,417,416,405,416,404,406,418,417,406,417,405,407,419,418,407,418,406,408,420,419,408,419,407,409,421,420,409,420,408,410,422,421,410,421,409,411,423,422,411,422,410,412,424,423,412,423,411,413,425,424,413,424,412,414,426,425,414,425,413,415,427,426,415,426,414,417,429,428,417,428,416,418,430,429,418,429,417,419,431,430,419,430,418,420,432,431,420,431,419,421,433,432,421,432,420,422,434,433,422,433,421,423,435,434,423,434,422,424,436,435,424,435,423,425,437,436,425,436,424,426,438,437,426,437,425,427,439,438,427,438,426,429,441,440,429,440,428,430,442,441,430,441,429,431,443,442,431,442,430,432,444,443,432,443,431,433,445,444,433,444,432,434,446,445,434,445,433,435,447,446,435,446,434,436,448,447,436,447,435,437,449,448,437,448,436,438,450,449,438,449,437,439,451,450,439,450,438,441,453,452,441,452,440,442,454,453,442,453,441,443,455,454,443,454,442,444,456,455,444,455,443,445,457,456,445,456,444,446,458,457,446,457,445,447,459,458,447,458,446,448,460,459,448,459,447,449,461,460,449,460,448,450,462,461,450,461,449,451,463,462,451,462,450,453,465,464,453,464,452,454,466,465,454,465,453,455,467,466,455,466,454,456,468,467,456,467,455,457,469,468,457,468,456,458,470,469,458,469,457,459,471,470,459,470,458,460,472,471,460,471,459,461,473,472,461,472,460,462,474,473,462,473,461,463,475,474,463,474,462,465,477,476,465,476,464,466,478,477,466,477,465,467,479,478,467,478,466,468,480,479,468,479,467,469,481,480,469,480,468,470,482,481,470,481,469,471,483,482,471,482,470,472,484,483,472,483,471,473,485,484,473,484,472,474,486,485,474,485,473,475,487,486,475,486,474,477,489,488,477,488,476,478,490,489,478,489,477,479,491,490,479,490,478,480,492,491,480,491,479,481,493,492,481,492,480,482,494,493,482,493,481,483,495,494,483,494,482,484,496,495,484,495,483,485,497,496,485,496,484,486,498,497,486,497,485,487,499,498,487,498,486,489,501,500,489,500,488,490,502,501,490,501,489,491,503,502,491,502,490,492,504,503,492,503,491,493,505,504,493,504,492,494,506,505,494,505,493,495,507,506,495,506,494,496,508,507,496,507,495,497,509,508,497,508,496,498,510,509,498,509,497,499,511,510,499,510,498,501,513,512,501,512,500,502,514,513,502,513,501,503,515,514,503,514,502,504,516,515,504,515,503,505,517,516,505,516,504,506,518,517,506,517,505,507,519,518,507,518,506,508,520,519,508,519,507,509,521,520,509,520,508,510,522,521,510,521,509,511,523,522,511,522,510,513,525,524,513,524,512,514,526,525,514,525,513,515,527,526,515,526,514,516,528,527,516,527,515,517,529,528,517,528,516,518,530,529,518,529,517,519,531,530,519,530,518,520,532,531,520,531,519,521,533,532,521,532,520,522,534,533,522,533,521,523,535,534,523,534,522,525,537,536,525,536,524,526,538,537,526,537,525,527,539,538,527,538,526,528,540,539,528,539,527,529,541,540,529,540,528,530,542,541,530,541,529,531,543,542,531,542,530,532,544,543,532,543,531,533,545,544,533,544,532,534,546,545,534,545,533,535,547,546,535,546,534,537,549,548,537,548,536,538,550,549,538,549,537,539,551,550,539,550,538,540,552,551,540,551,539,541,553,552,541,552,540,542,554,553,542,553,541,543,555,554,543,554,542,544,556,555,544,555,543,545,557,556,545,556,544,546,558,557,546,557,545,547,559,558,547,558,546,549,561,560,549,560,548,550,562,561,550,561,549,551,563,562,551,562,550,552,564,563,552,563,551,553,565,564,553,564,552,554,566,565,554,565,553,555,567,566,555,566,554,556,568,567,556,567,555,557,569,568,557,568,556,558,570,569,558,569,557,559,571,570,559,570,558,561,573,572,561,572,560,562,574,573,562,573,561,563,575,574,563,574,562,564,576,575,564,575,563,565,577,576,565,576,564,566,578,577,566,577,565,567,579,578,567,578,566,568,580,579,568,579,567,569,581,580,569,580,568,570,582,581,570,581,569,571,583,582,571,582,570,573,585,584,573,584,572,574,586,585,574,585,573,575,587,586,575,586,574,576,588,587,576,587,575,577,589,588,577,588,576,578,590,589,578,589,577,579,591,590,579,590,578,580,592,591,580,591,579,581,593,592,581,592,580,582,594,593,582,593,581,583,595,594,583,594,582,585,597,596,585,596,584,586,598,597,586,597,585,587,599,598,587,598,586,588,600,599,588,599,587,589,601,600,589,600,588,590,602,601,590,601,589,591,603,602,591,602,590,592,604,603,592,603,591,593,605,604,593,604,592,594,606,605,594,605,593,595,607,606,595,606,594,597,609,608,597,608,596,598,610,609,598,609,597,599,611,610,599,610,598,600,612,611,600,611,599,601,613,612,601,612,600,602,614,613,602,613,601,603,615,614,603,614,602,604,616,615,604,615,603,605,617,616,605,616,604,606,618,617,606,617,605,607,619,618,607,618,606,609,621,620,609,620,608,610,622,621,610,621,609,611,623,622,611,622,610,612,624,623,612,623,611,613,625,624,613,624,612,614,626,625,614,625,613,615,627,626,615,626,614,616,628,627,616,627,615,617,629,628,617,628,616,618,630,629,618,629,617,619,631,630,619,630,618,621,633,632,621,632,620,622,634,633,622,633,621,623,635,634,623,634,622,624,636,635,624,635,623,625,637,636,625,636,624,626,638,637,626,637,625,627,639,638,627,638,626,628,640,639,628,639,627,629,641,640,629,640,628,630,642,641,630,641,629,631,643,642,631,642,630,633,645,644,633,644,632,634,646,645,634,645,633,635,647,646,635,646,634,636,648,647,636,647,635,637,649,648,637,648,636,638,650,649,638,649,637,639,651,650,639,650,638,640,652,651,640,651,639,641,653,652,641,652,640,642,654,653,642,653,641,643,655,654,643,654,642,645,657,656,645,656,644,646,658,657,646,657,645,647,659,658,647,658,646,648,660,659,648,659,647,649,661,660,649,660,648,650,662,661,650,661,649,651,663,662,651,662,650,652,664,663,652,663,651,653,665,664,653,664,652,654,666,665,654,665,653,655,667,666,655,666,654,657,669,668,657,668,656,658,670,669,658,669,657,659,671,670,659,670,658,660,672,671,660,671,659,661,673,672,661,672,660,662,674,673,662,673,661,663,675,674,663,674,662,664,676,675,664,675,663,665,677,676,665,676,664,666,678,677,666,677,665,667,679,678,667,678,666,669,681,680,669,680,668,670,682,681,670,681,669,671,683,682,671,682,670,672,684,683,672,683,671,673,685,684,673,684,672,674,686,685,674,685,673,675,687,686,675,686,674,676,688,687,676,687,675,677,689,688,677,688,676,678,690,689,678,689,677,679,691,690,679,690,678,681,693,692,681,692,680,682,694,693,682,693,681,683,695,694,683,694,682,684,696,695,684,695,683,685,697,696,685,696,684,686,698,697,686,697,685,687,699,698,687,698,686,688,700,699,688,699,687,689,701,700,689,700,688,690,702,701,690,701,689,691,703,702,691,702,690,693,705,704,693,704,692,694,706,705,694,705,693,695,707,706,695,706,694,696,708,707,696,707,695,697,709,708,697,708,696,698,710,709,698,709,697,699,711,710,699,710,698,700,712,711,700,711,699,701,713,712,701,712,700,702,714,713,702,713,701,703,715,714,703,714,702,705,717,716,705,716,704,706,718,717,706,717,705,707,719,718,707,718,706,708,720,719,708,719,707,709,721,720,709,720,708,710,722,721,710,721,709,711,723,722,711,722,710,712,724,723,712,723,711,713,725,724,713,724,712,714,726,725,714,725,713,715,727,726,715,726,714,717,729,728,717,728,716,718,730,729,718,729,717,719,731,730,719,730,718,720,732,731,720,731,719,721,733,732,721,732,720,722,734,733,722,733,721,723,735,734,723,734,722,724,736,735,724,735,723,725,737,736,725,736,724,726,738,737,726,737,725,727,739,738,727,738,726,729,741,740,729,740,728,730,742,741,730,741,729,731,743,742,731,742,730,732,744,743,732,743,731,733,745,744,733,744,732,734,746,745,734,745,733,735,747,746,735,746,734,736,748,747,736,747,735,737,749,748,737,748,736,738,750,749,738,749,737,739,751,750,739,750,738,741,753,752,741,752,740,742,754,753,742,753,741,743,755,754,743,754,742,744,756,755,744,755,743,745,757,756,745,756,744,746,758,757,746,757,745,747,759,758,747,758,746,748,760,759,748,759,747,749,761,760,749,760,748,750,762,761,750,761,749,751,763,762,751,762,750,753,765,764,753,764,752,754,766,765,754,765,753,755,767,766,755,766,754,756,768,767,756,767,755,757,769,768,757,768,756,758,770,769,758,769,757,759,771,770,759,770,758,760,772,771,760,771,759,761,773,772,761,772,760,762,774,773,762,773,761,763,775,774,763,774,762,765,777,776,765,776,764,766,778,777,766,777,765,767,779,778,767,778,766,768,780,779,768,779,767,769,781,780,769,780,768,770,782,781,770,781,769,771,783,782,771,782,770,772,784,783,772,783,771,773,785,784,773,784,772,774,786,785,774,785,773,775,787,786,775,786,774,777,789,788,777,788,776,778,790,789,778,789,777,779,791,790,779,790,778,780,792,791,780,791,779,781,793,792,781,792,780,782,794,793,782,793,781,783,795,794,783,794,782,784,796,795,784,795,783,785,797,796,785,796,784,786,798,797,786,797,785,787,799,798,787,798,786,789,801,800,789,800,788,790,802,801,790,801,789,791,803,802,791,802,790,792,804,803,792,803,791,793,805,804,793,804,792,794,806,805,794,805,793,795,807,806,795,806,794,796,808,807,796,807,795,797,809,808,797,808,796,798,810,809,798,809,797,799,811,810,799,810,798,801,813,812,801,812,800,802,814,813,802,813,801,803,815,814,803,814,802,804,816,815,804,815,803,805,817,816,805,816,804,806,818,817,806,817,805,807,819,818,807,818,806,808,820,819,808,819,807,809,821,820,809,820,808,810,822,821,810,821,809,811,823,822,811,822,810,813,825,824,813,824,812,814,826,825,814,825,813,815,827,826,815,826,814,816,828,827,816,827,815,817,829,828,817,828,816,818,830,829,818,829,817,819,831,830,819,830,818,820,832,831,820,831,819,821,833,832,821,832,820,822,834,833,822,833,821,823,835,834,823,834,822,825,837,836,825,836,824,826,838,837,826,837,825,827,839,838,827,838,826,828,840,839,828,839,827,829,841,840,829,840,828,830,842,841,830,841,829,831,843,842,831,842,830,832,844,843,832,843,831,833,845,844,833,844,832,834,846,845,834,845,833,835,847,846,835,846,834,837,849,848,837,848,836,838,850,849,838,849,837,839,851,850,839,850,838,840,852,851,840,851,839,841,853,852,841,852,840,842,854,853,842,853,841,843,855,854,843,854,842,844,856,855,844,855,843,845,857,856,845,856,844,846,858,857,846,857,845,847,859,858,847,858,846,849,861,860,849,860,848,850,862,861,850,861,849,851,863,862,851,862,850,852,864,863,852,863,851,853,865,864,853,864,852,854,866,865,854,865,853,855,867,866,855,866,854,856,868,867,856,867,855,857,869,868,857,868,856,858,870,869,858,869,857,859,871,870,859,870,858,861,873,872,861,872,860,862,874,873,862,873,861,863,875,874,863,874,862,864,876,875,864,875,863,865,877,876,865,876,864,866,878,877,866,877,865,867,879,878,867,878,866,868,880,879,868,879,867,869,881,880,869,880,868,870,882,881,870,881,869,871,883,882,871,882,870,873,885,884,873,884,872,874,886,885,874,885,873,875,887,886,875,886,874,876,888,887,876,887,875,877,889,888,877,888,876,878,890,889,878,889,877,879,891,890,879,890,878,880,892,891,880,891,879,881,893,892,881,892,880,882,894,893,882,893,881,883,895,894,883,894,882,885,897,896,885,896,884,886,898,897,886,897,885,887,899,898,887,898,886,888,900,899,888,899,887,889,901,900,889,900,888,890,902,901,890,901,889,891,903,902,891,902,890,892,904,903,892,903,891,893,905,904,893,904,892,894,906,905,894,905,893,895,907,906,895,906,894,897,909,908,897,908,896,898,910,909,898,909,897,899,911,910,899,910,898,900,912,911,900,911,899,901,913,912,901,912,900,902,914,913,902,913,901,903,915,914,903,914,902,904,916,915,904,915,903,905,917,916,905,916,904,906,918,917,906,917,905,907,919,918,907,918,906,909,921,920,909,920,908,910,922,921,910,921,909,911,923,922,911,922,910,912,924,923,912,923,911,913,925,924,913,924,912,914,926,925,914,925,913,915,927,926,915,926,914,916,928,927,916,927,915,917,929,928,917,928,916,918,930,929,918,929,917,919,931,930,919,930,918,921,933,932,921,932,920,922,934,933,922,933,921,923,935,934,923,934,922,924,936,935,924,935,923,925,937,936,925,936,924,926,938,937,926,937,925,927,939,938,927,938,926,928,940,939,928,939,927,929,941,940,929,940,928,930,942,941,930,941,929,931,943,942,931,942,930,933,945,944,933,944,932,934,946,945,934,945,933,935,947,946,935,946,934,936,948,947,936,947,935,937,949,948,937,948,936,938,950,949,938,949,937,939,951,950,939,950,938,940,952,951,940,951,939,941,953,952,941,952,940,942,954,953,942,953,941,943,955,954,943,954,942,945,957,956,945,956,944,946,958,957,946,957,945,947,959,958,947,958,946,948,960,959,948,959,947,949,961,960,949,960,948,950,962,961,950,961,949,951,963,962,951,962,950,952,964,963,952,963,951,953,965,964,953,964,952,954,966,965,954,965,953,955,967,966,955,966,954,957,969,968,957,968,956,958,970,969,958,969,957,959,971,970,959,970,958,960,972,971,960,971,959,961,973,972,961,972,960,962,974,973,962,973,961,963,975,974,963,974,962,964,976,975,964,975,963,965,977,976,965,976,964,966,978,977,966,977,965,967,979,978,967,978,966,969,981,980,969,980,968,970,982,981,970,981,969,971,983,982,971,982,970,972,984,983,972,983,971,973,985,984,973,984,972,974,986,985,974,985,973,975,987,986,975,986,974,976,988,987,976,987,975,977,989,988,977,988,976,978,990,989,978,989,977,979,991,990,979,990,978,981,993,992,981,992,980,982,994,993,982,993,981,983,995,994,983,994,982,984,996,995,984,995,983,985,997,996,985,996,984,986,998,997,986,997,985,987,999,998,987,998,986,988,1e3,999,988,999,987,989,1001,1e3,989,1e3,988,990,1002,1001,990,1001,989,991,1003,1002,991,1002,990,993,1005,1004,993,1004,992,994,1006,1005,994,1005,993,995,1007,1006,995,1006,994,996,1008,1007,996,1007,995,997,1009,1008,997,1008,996,998,1010,1009,998,1009,997,999,1011,1010,999,1010,998,1e3,1012,1011,1e3,1011,999,1001,1013,1012,1001,1012,1e3,1002,1014,1013,1002,1013,1001,1003,1015,1014,1003,1014,1002,1005,1017,1016,1005,1016,1004,1006,1018,1017,1006,1017,1005,1007,1019,1018,1007,1018,1006,1008,1020,1019,1008,1019,1007,1009,1021,1020,1009,1020,1008,1010,1022,1021,1010,1021,1009,1011,1023,1022,1011,1022,1010,1012,1024,1023,1012,1023,1011,1013,1025,1024,1013,1024,1012,1014,1026,1025,1014,1025,1013,1015,1027,1026,1015,1026,1014,1017,1029,1028,1017,1028,1016,1018,1030,1029,1018,1029,1017,1019,1031,1030,1019,1030,1018,1020,1032,1031,1020,1031,1019,1021,1033,1032,1021,1032,1020,1022,1034,1033,1022,1033,1021,1023,1035,1034,1023,1034,1022,1024,1036,1035,1024,1035,1023,1025,1037,1036,1025,1036,1024,1026,1038,1037,1026,1037,1025,1027,1039,1038,1027,1038,1026,1029,1041,1040,1029,1040,1028,1030,1042,1041,1030,1041,1029,1031,1043,1042,1031,1042,1030,1032,1044,1043,1032,1043,1031,1033,1045,1044,1033,1044,1032,1034,1046,1045,1034,1045,1033,1035,1047,1046,1035,1046,1034,1036,1048,1047,1036,1047,1035,1037,1049,1048,1037,1048,1036,1038,1050,1049,1038,1049,1037,1039,1051,1050,1039,1050,1038,1041,1053,1052,1041,1052,1040,1042,1054,1053,1042,1053,1041,1043,1055,1054,1043,1054,1042,1044,1056,1055,1044,1055,1043,1045,1057,1056,1045,1056,1044,1046,1058,1057,1046,1057,1045,1047,1059,1058,1047,1058,1046,1048,1060,1059,1048,1059,1047,1049,1061,1060,1049,1060,1048,1050,1062,1061,1050,1061,1049,1051,1063,1062,1051,1062,1050,1053,1065,1064,1053,1064,1052,1054,1066,1065,1054,1065,1053,1055,1067,1066,1055,1066,1054,1056,1068,1067,1056,1067,1055,1057,1069,1068,1057,1068,1056,1058,1070,1069,1058,1069,1057,1059,1071,1070,1059,1070,1058,1060,1072,1071,1060,1071,1059,1061,1073,1072,1061,1072,1060,1062,1074,1073,1062,1073,1061,1063,1075,1074,1063,1074,1062,1065,1077,1076,1065,1076,1064,1066,1078,1077,1066,1077,1065,1067,1079,1078,1067,1078,1066,1068,1080,1079,1068,1079,1067,1069,1081,1080,1069,1080,1068,1070,1082,1081,1070,1081,1069,1071,1083,1082,1071,1082,1070,1072,1084,1083,1072,1083,1071,1073,1085,1084,1073,1084,1072,1074,1086,1085,1074,1085,1073,1075,1087,1086,1075,1086,1074,1077,1089,1088,1077,1088,1076,1078,1090,1089,1078,1089,1077,1079,1091,1090,1079,1090,1078,1080,1092,1091,1080,1091,1079,1081,1093,1092,1081,1092,1080,1082,1094,1093,1082,1093,1081,1083,1095,1094,1083,1094,1082,1084,1096,1095,1084,1095,1083,1085,1097,1096,1085,1096,1084,1086,1098,1097,1086,1097,1085,1087,1099,1098,1087,1098,1086,1089,1101,1100,1089,1100,1088,1090,1102,1101,1090,1101,1089,1091,1103,1102,1091,1102,1090,1092,1104,1103,1092,1103,1091,1093,1105,1104,1093,1104,1092,1094,1106,1105,1094,1105,1093,1095,1107,1106,1095,1106,1094,1096,1108,1107,1096,1107,1095,1097,1109,1108,1097,1108,1096,1098,1110,1109,1098,1109,1097,1099,1111,1110,1099,1110,1098,1101,1113,1112,1101,1112,1100,1102,1114,1113,1102,1113,1101,1103,1115,1114,1103,1114,1102,1104,1116,1115,1104,1115,1103,1105,1117,1116,1105,1116,1104,1106,1118,1117,1106,1117,1105,1107,1119,1118,1107,1118,1106,1108,1120,1119,1108,1119,1107,1109,1121,1120,1109,1120,1108,1110,1122,1121,1110,1121,1109,1111,1123,1122,1111,1122,1110,1113,1125,1124,1113,1124,1112,1114,1126,1125,1114,1125,1113,1115,1127,1126,1115,1126,1114,1116,1128,1127,1116,1127,1115,1117,1129,1128,1117,1128,1116,1118,1130,1129,1118,1129,1117,1119,1131,1130,1119,1130,1118,1120,1132,1131,1120,1131,1119,1121,1133,1132,1121,1132,1120,1122,1134,1133,1122,1133,1121,1123,1135,1134,1123,1134,1122,1125,1137,1136,1125,1136,1124,1126,1138,1137,1126,1137,1125,1127,1139,1138,1127,1138,1126,1128,1140,1139,1128,1139,1127,1129,1141,1140,1129,1140,1128,1130,1142,1141,1130,1141,1129,1131,1143,1142,1131,1142,1130,1132,1144,1143,1132,1143,1131,1133,1145,1144,1133,1144,1132,1134,1146,1145,1134,1145,1133,1135,1147,1146,1135,1146,1134,1137,165,164,1137,164,1136,1138,166,165,1138,165,1137,1139,167,166,1139,166,1138,1140,168,167,1140,167,1139,1141,169,168,1141,168,1140,1142,170,169,1142,169,1141,1143,171,170,1143,170,1142,1144,172,171,1144,171,1143,1145,173,172,1145,172,1144,1146,174,173,1146,173,1145,1147,175,174,1147,174,1146]},{position:[1.25397,.67769,.075,1.2605,.69075,.075,1.27228,.68769,.075,1.288,.667,.075,1.32026,.60494,.075,1.34923,.54271,.075,1.37496,.48038,.075,1.39752,.41801,.075,1.41695,.35564,.075,1.43332,.29334,.075,1.44668,.23116,.075,1.45709,.16915,.075,1.46462,.10738,.075,1.46931,.0459,.075,1.47123,-.01524,.075,1.47043,-.07598,.075,1.46698,-.13626,.075,1.46092,-.19603,.075,1.45232,-.25523,.075,1.44124,-.3138,.075,1.42774,-.3717,.075,1.41186,-.42885,.075,1.39368,-.48521,.075,1.37324,-.54073,.075,1.35061,-.59533,.075,1.32584,-.64898,.075,1.29899,-.70161,.075,1.27012,-.75316,.075,1.23929,-.80359,.075,1.20656,-.85283,.075,1.17197,-.90083,.075,1.1356,-.94753,.075,1.0975,-.99287,.075,1.05772,-1.03681,.075,1.01633,-1.07928,.075,.97339,-1.12023,.075,.92894,-1.1596,.075,.88305,-1.19734,.075,.83578,-1.23338,.075,.78719,-1.26768,.075,.73732,-1.30018,.075,.68625,-1.33082,.075,.63402,-1.35954,.075,.5807,-1.3863,.075,.52635,-1.41103,.075,.47102,-1.43367,.075,.41477,-1.45418,.075,.35765,-1.47249,.075,.29973,-1.48855,.075,.24107,-1.5023,.075,.18172,-1.51369,.075,.12174,-1.52266,.075,.06118,-1.52916,.075,11e-5,-1.53313,.075,-.06141,-1.5345,.075,-.12334,-1.53324,.075,-.1856,-1.52927,.075,-.24815,-1.52255,.075,-.31092,-1.51302,.075,-.37386,-1.50062,.075,-.4369,-1.4853,.075,-.5,-1.467,.075,-.52081,-1.45744,.075,-.51985,-1.44789,.075,-.498,-1.437,.075,-.42106,-1.4086,.075,-.34545,-1.37956,.075,-.27119,-1.34987,.075,-.19831,-1.31951,.075,-.12684,-1.28846,.075,-.05681,-1.25671,.075,.01175,-1.22423,.075,.07882,-1.19101,.075,.14436,-1.15703,.075,.20835,-1.12227,.075,.27075,-1.08672,.075,.33154,-1.05035,.075,.39069,-1.01315,.075,.44818,-.97511,.075,.50396,-.93619,.075,.55802,-.89639,.075,.61032,-.85569,.075,.66084,-.81406,.075,.70955,-.7715,.075,.75641,-.72798,.075,.8014,-.68349,.075,.8445,-.638,.075,.88567,-.5915,.075,.92488,-.54398,.075,.96211,-.49541,.075,.99732,-.44577,.075,1.03049,-.39505,.075,1.06159,-.34324,.075,1.09058,-.2903,.075,1.11745,-.23623,.075,1.14216,-.18101,.075,1.16469,-.12462,.075,1.185,-.06703,.075,1.20307,-.00824,.075,1.21886,.05178,.075,1.23235,.11304,.075,1.24352,.17556,.075,1.25232,.23935,.075,1.25874,.30445,.075,1.26274,.37086,.075,1.26429,.4386,.075,1.26337,.50769,.075,1.25995,.57815,.075,1.254,.65,.075,1.25397,.67769,-.075,1.2605,.69075,-.075,1.27228,.68769,-.075,1.288,.667,-.075,1.32026,.60494,-.075,1.34923,.54271,-.075,1.37496,.48038,-.075,1.39752,.41801,-.075,1.41695,.35564,-.075,1.43332,.29334,-.075,1.44668,.23116,-.075,1.45709,.16915,-.075,1.46462,.10738,-.075,1.46931,.0459,-.075,1.47123,-.01524,-.075,1.47043,-.07598,-.075,1.46698,-.13626,-.075,1.46092,-.19603,-.075,1.45232,-.25523,-.075,1.44124,-.3138,-.075,1.42774,-.3717,-.075,1.41186,-.42885,-.075,1.39368,-.48521,-.075,1.37324,-.54073,-.075,1.35061,-.59533,-.075,1.32584,-.64898,-.075,1.29899,-.70161,-.075,1.27012,-.75316,-.075,1.23929,-.80359,-.075,1.20656,-.85283,-.075,1.17197,-.90083,-.075,1.1356,-.94753,-.075,1.0975,-.99287,-.075,1.05772,-1.03681,-.075,1.01633,-1.07928,-.075,.97339,-1.12023,-.075,.92894,-1.1596,-.075,.88305,-1.19734,-.075,.83578,-1.23338,-.075,.78719,-1.26768,-.075,.73732,-1.30018,-.075,.68625,-1.33082,-.075,.63402,-1.35954,-.075,.5807,-1.3863,-.075,.52635,-1.41103,-.075,.47102,-1.43367,-.075,.41477,-1.45418,-.075,.35765,-1.47249,-.075,.29973,-1.48855,-.075,.24107,-1.5023,-.075,.18172,-1.51369,-.075,.12174,-1.52266,-.075,.06118,-1.52916,-.075,11e-5,-1.53313,-.075,-.06141,-1.5345,-.075,-.12334,-1.53324,-.075,-.1856,-1.52927,-.075,-.24815,-1.52255,-.075,-.31092,-1.51302,-.075,-.37386,-1.50062,-.075,-.4369,-1.4853,-.075,-.5,-1.467,-.075,-.52081,-1.45744,-.075,-.51985,-1.44789,-.075,-.498,-1.437,-.075,-.42106,-1.4086,-.075,-.34545,-1.37956,-.075,-.27119,-1.34987,-.075,-.19831,-1.31951,-.075,-.12684,-1.28846,-.075,-.05681,-1.25671,-.075,.01175,-1.22423,-.075,.07882,-1.19101,-.075,.14436,-1.15703,-.075,.20835,-1.12227,-.075,.27075,-1.08672,-.075,.33154,-1.05035,-.075,.39069,-1.01315,-.075,.44818,-.97511,-.075,.50396,-.93619,-.075,.55802,-.89639,-.075,.61032,-.85569,-.075,.66084,-.81406,-.075,.70955,-.7715,-.075,.75641,-.72798,-.075,.8014,-.68349,-.075,.8445,-.638,-.075,.88567,-.5915,-.075,.92488,-.54398,-.075,.96211,-.49541,-.075,.99732,-.44577,-.075,1.03049,-.39505,-.075,1.06159,-.34324,-.075,1.09058,-.2903,-.075,1.11745,-.23623,-.075,1.14216,-.18101,-.075,1.16469,-.12462,-.075,1.185,-.06703,-.075,1.20307,-.00824,-.075,1.21886,.05178,-.075,1.23235,.11304,-.075,1.24352,.17556,-.075,1.25232,.23935,-.075,1.25874,.30445,-.075,1.26274,.37086,-.075,1.26429,.4386,-.075,1.26337,.50769,-.075,1.25995,.57815,-.075,1.254,.65,-.075,1.25397,.67769,-.075,1.24686,.67936,-.07387,1.24045,.68087,-.07061,1.23536,.68207,-.06552,1.23209,.68284,-.05911,1.23096,.6831,-.052,1.23096,.6831,.052,1.23209,.68284,.05911,1.23536,.68207,.06552,1.24045,.68087,.07061,1.24686,.67936,.07387,1.25397,.67769,.075,1.2605,.69075,-.075,1.25672,.69908,-.07387,1.2533,.70659,-.07061,1.2506,.71255,-.06552,1.24886,.71638,-.05911,1.24826,.7177,-.052,1.24826,.7177,.052,1.24886,.71638,.05911,1.2506,.71255,.06552,1.2533,.70659,.07061,1.25672,.69908,.07387,1.2605,.69075,.075,1.27228,.68769,-.075,1.27645,.69395,-.07387,1.28021,.69959,-.07061,1.2832,.70408,-.06552,1.28512,.70695,-.05911,1.28578,.70794,-.052,1.28578,.70794,.052,1.28512,.70695,.05911,1.2832,.70408,.06552,1.28021,.69959,.07061,1.27645,.69395,.07387,1.27228,.68769,.075,1.288,.667,-.075,1.29403,.67082,-.07387,1.29946,.67426,-.07061,1.30378,.67699,-.06552,1.30655,.67875,-.05911,1.3075,.67935,-.052,1.3075,.67935,.052,1.30655,.67875,.05911,1.30378,.67699,.06552,1.29946,.67426,.07061,1.29403,.67082,.07387,1.288,.667,.075,1.32026,.60494,-.075,1.32664,.60808,-.07387,1.3324,.61091,-.07061,1.33696,.61316,-.06552,1.33989,.6146,-.05911,1.3409,.6151,-.052,1.3409,.6151,.052,1.33989,.6146,.05911,1.33696,.61316,.06552,1.3324,.61091,.07061,1.32664,.60808,.07387,1.32026,.60494,.075,1.34923,.54271,-.075,1.35574,.54557,-.07387,1.36162,.54815,-.07061,1.36628,.55019,-.06552,1.36927,.55151,-.05911,1.3703,.55196,-.052,1.3703,.55196,.052,1.36927,.55151,.05911,1.36628,.55019,.06552,1.36162,.54815,.07061,1.35574,.54557,.07387,1.34923,.54271,.075,1.37496,.48038,-.075,1.38159,.48295,-.07387,1.38758,.48526,-.07061,1.39232,.4871,-.06552,1.39537,.48828,-.05911,1.39642,.48869,-.052,1.39642,.48869,.052,1.39537,.48828,.05911,1.39232,.4871,.06552,1.38758,.48526,.07061,1.38159,.48295,.07387,1.37496,.48038,.075,1.39752,.41801,-.075,1.40426,.42028,-.07387,1.41033,.42232,-.07061,1.41516,.42394,-.06552,1.41825,.42499,-.05911,1.41932,.42534,-.052,1.41932,.42534,.052,1.41825,.42499,.05911,1.41516,.42394,.06552,1.41033,.42232,.07061,1.40426,.42028,.07387,1.39752,.41801,.075,1.41695,.35564,-.075,1.42378,.3576,-.07387,1.42995,.35937,-.07061,1.43484,.36078,-.06552,1.43798,.36168,-.05911,1.43906,.36199,-.052,1.43906,.36199,.052,1.43798,.36168,.05911,1.43484,.36078,.06552,1.42995,.35937,.07061,1.42378,.3576,.07387,1.41695,.35564,.075,1.43332,.29334,-.075,1.44023,.29499,-.07387,1.44647,.29648,-.07061,1.45142,.29766,-.06552,1.4546,.29842,-.05911,1.45569,.29868,-.052,1.45569,.29868,.052,1.4546,.29842,.05911,1.45142,.29766,.06552,1.44647,.29648,.07061,1.44023,.29499,.07387,1.43332,.29334,.075,1.44668,.23116,-.075,1.45366,.23249,-.07387,1.45996,.2337,-.07061,1.46496,.23466,-.06552,1.46817,.23527,-.05911,1.46927,.23548,-.052,1.46927,.23548,.052,1.46817,.23527,.05911,1.46496,.23466,.06552,1.45996,.2337,.07061,1.45366,.23249,.07387,1.44668,.23116,.075,1.45709,.16915,-.075,1.46413,.17017,-.07387,1.47047,.17109,-.07061,1.47551,.17182,-.06552,1.47875,.17229,-.05911,1.47986,.17245,-.052,1.47986,.17245,.052,1.47875,.17229,.05911,1.47551,.17182,.06552,1.47047,.17109,.07061,1.46413,.17017,.07387,1.45709,.16915,.075,1.46462,.10738,-.075,1.47169,.10808,-.07387,1.47807,.10871,-.07061,1.48314,.10922,-.06552,1.48639,.10954,-.05911,1.48751,.10965,-.052,1.48751,.10965,.052,1.48639,.10954,.05911,1.48314,.10922,.06552,1.47807,.10871,.07061,1.47169,.10808,.07387,1.46462,.10738,.075,1.46931,.0459,-.075,1.47641,.04628,-.07387,1.48281,.04662,-.07061,1.48789,.0469,-.06552,1.49116,.04707,-.05911,1.49228,.04713,-.052,1.49228,.04713,.052,1.49116,.04707,.05911,1.48789,.0469,.06552,1.48281,.04662,.07061,1.47641,.04628,.07387,1.46931,.0459,.075,1.47123,-.01524,-.075,1.47834,-.01518,-.07387,1.48475,-.01512,-.07061,1.48984,-.01507,-.06552,1.49311,-.01504,-.05911,1.49423,-.01503,-.052,1.49423,-.01503,.052,1.49311,-.01504,.05911,1.48984,-.01507,.06552,1.48475,-.01512,.07061,1.47834,-.01518,.07387,1.47123,-.01524,.075,1.47043,-.07598,-.075,1.47754,-.07623,-.07387,1.48395,-.07646,-.07061,1.48903,-.07663,-.06552,1.4923,-.07675,-.05911,1.49342,-.07679,-.052,1.49342,-.07679,.052,1.4923,-.07675,.05911,1.48903,-.07663,.06552,1.48395,-.07646,.07061,1.47754,-.07623,.07387,1.47043,-.07598,.075,1.46698,-.13626,-.075,1.47406,-.13682,-.07387,1.48046,-.13733,-.07061,1.48553,-.13773,-.06552,1.48879,-.13799,-.05911,1.48991,-.13808,-.052,1.48991,-.13808,.052,1.48879,-.13799,.05911,1.48553,-.13773,.06552,1.48046,-.13733,.07061,1.47406,-.13682,.07387,1.46698,-.13626,.075,1.46092,-.19603,-.075,1.46798,-.1969,-.07387,1.47434,-.19768,-.07061,1.47939,-.1983,-.06552,1.48264,-.1987,-.05911,1.48375,-.19884,-.052,1.48375,-.19884,.052,1.48264,-.1987,.05911,1.47939,-.1983,.06552,1.47434,-.19768,.07061,1.46798,-.1969,.07387,1.46092,-.19603,.075,1.45232,-.25523,-.075,1.45934,-.2564,-.07387,1.46566,-.25746,-.07061,1.47068,-.2583,-.06552,1.4739,-.25883,-.05911,1.47502,-.25902,-.052,1.47502,-.25902,.052,1.4739,-.25883,.05911,1.47068,-.2583,.06552,1.46566,-.25746,.07061,1.45934,-.2564,.07387,1.45232,-.25523,.075,1.44124,-.3138,-.075,1.4482,-.31527,-.07387,1.45447,-.3166,-.07061,1.45945,-.31765,-.06552,1.46265,-.31832,-.05911,1.46375,-.31855,-.052,1.46375,-.31855,.052,1.46265,-.31832,.05911,1.45945,-.31765,.06552,1.45447,-.3166,.07061,1.4482,-.31527,.07387,1.44124,-.3138,.075,1.42774,-.3717,-.075,1.43462,-.37345,-.07387,1.44084,-.37504,-.07061,1.44577,-.3763,-.06552,1.44894,-.37711,-.05911,1.45003,-.37739,-.052,1.45003,-.37739,.052,1.44894,-.37711,.05911,1.44577,-.3763,.06552,1.44084,-.37504,.07061,1.43462,-.37345,.07387,1.42774,-.3717,.075,1.41186,-.42885,-.075,1.41867,-.43089,-.07387,1.42481,-.43274,-.07061,1.42969,-.4342,-.06552,1.43282,-.43514,-.05911,1.4339,-.43546,-.052,1.4339,-.43546,.052,1.43282,-.43514,.05911,1.42969,-.4342,.06552,1.42481,-.43274,.07061,1.41867,-.43089,.07387,1.41186,-.42885,.075,1.39368,-.48521,-.075,1.4004,-.48753,-.07387,1.40646,-.48963,-.07061,1.41127,-.49129,-.06552,1.41436,-.49235,-.05911,1.41542,-.49272,-.052,1.41542,-.49272,.052,1.41436,-.49235,.05911,1.41127,-.49129,.06552,1.40646,-.48963,.07061,1.4004,-.48753,.07387,1.39368,-.48521,.075,1.37324,-.54073,-.075,1.37986,-.54332,-.07387,1.38583,-.54565,-.07061,1.39057,-.54751,-.06552,1.39361,-.5487,-.05911,1.39466,-.54911,-.052,1.39466,-.54911,.052,1.39361,-.5487,.05911,1.39057,-.54751,.06552,1.38583,-.54565,.07061,1.37986,-.54332,.07387,1.37324,-.54073,.075,1.35061,-.59533,-.075,1.35712,-.59819,-.07387,1.36299,-.60076,-.07061,1.36765,-.6028,-.06552,1.37065,-.60411,-.05911,1.37168,-.60456,-.052,1.37168,-.60456,.052,1.37065,-.60411,.05911,1.36765,-.6028,.06552,1.36299,-.60076,.07061,1.35712,-.59819,.07387,1.35061,-.59533,.075,1.32584,-.64898,-.075,1.33223,-.65209,-.07387,1.338,-.65489,-.07061,1.34258,-.65711,-.06552,1.34552,-.65854,-.05911,1.34653,-.65903,-.052,1.34653,-.65903,.052,1.34552,-.65854,.05911,1.34258,-.65711,.06552,1.338,-.65489,.07061,1.33223,-.65209,.07387,1.32584,-.64898,.075,1.29899,-.70161,-.075,1.30526,-.70496,-.07387,1.31091,-.70799,-.07061,1.3154,-.71039,-.06552,1.31828,-.71193,-.05911,1.31928,-.71246,-.052,1.31928,-.71246,.052,1.31828,-.71193,.05911,1.3154,-.71039,.06552,1.31091,-.70799,.07061,1.30526,-.70496,.07387,1.29899,-.70161,.075,1.27012,-.75316,-.075,1.27626,-.75676,-.07387,1.28179,-.76,-.07061,1.28618,-.76257,-.06552,1.289,-.76422,-.05911,1.28997,-.76479,-.052,1.28997,-.76479,.052,1.289,-.76422,.05911,1.28618,-.76257,.06552,1.28179,-.76,.07061,1.27626,-.75676,.07387,1.27012,-.75316,.075,1.23929,-.80359,-.075,1.24528,-.80741,-.07387,1.25069,-.81086,-.07061,1.25498,-.8136,-.06552,1.25774,-.81535,-.05911,1.25869,-.81596,-.052,1.25869,-.81596,.052,1.25774,-.81535,.05911,1.25498,-.8136,.06552,1.25069,-.81086,.07061,1.24528,-.80741,.07387,1.23929,-.80359,.075,1.20656,-.85283,-.075,1.2124,-.85688,-.07387,1.21767,-.86053,-.07061,1.22186,-.86342,-.06552,1.22454,-.86528,-.05911,1.22547,-.86592,-.052,1.22547,-.86592,.052,1.22454,-.86528,.05911,1.22186,-.86342,.06552,1.21767,-.86053,.07061,1.2124,-.85688,.07387,1.20656,-.85283,.075,1.17197,-.90083,-.075,1.17766,-.90509,-.07387,1.18279,-.90894,-.07061,1.18687,-.91199,-.06552,1.18948,-.91395,-.05911,1.19038,-.91462,-.052,1.19038,-.91462,.052,1.18948,-.91395,.05911,1.18687,-.91199,.06552,1.18279,-.90894,.07061,1.17766,-.90509,.07387,1.17197,-.90083,.075,1.1356,-.94753,-.075,1.14113,-.952,-.07387,1.14611,-.95603,-.07061,1.15007,-.95923,-.06552,1.15261,-.96129,-.05911,1.15349,-.962,-.052,1.15349,-.962,.052,1.15261,-.96129,.05911,1.15007,-.95923,.06552,1.14611,-.95603,.07061,1.14113,-.952,.07387,1.1356,-.94753,.075,1.0975,-.99287,-.075,1.10286,-.99755,-.07387,1.10769,-1.00176,-.07061,1.11152,-1.00511,-.06552,1.11399,-1.00726,-.05911,1.11484,-1.008,-.052,1.11484,-1.008,.052,1.11399,-1.00726,.05911,1.11152,-1.00511,.06552,1.10769,-1.00176,.07061,1.10286,-.99755,.07387,1.0975,-.99287,.075,1.05772,-1.03681,-.075,1.06291,-1.04168,-.07387,1.06758,-1.04607,-.07061,1.07129,-1.04955,-.06552,1.07367,-1.05179,-.05911,1.07449,-1.05256,-.052,1.07449,-1.05256,.052,1.07367,-1.05179,.05911,1.07129,-1.04955,.06552,1.06758,-1.04607,.07061,1.06291,-1.04168,.07387,1.05772,-1.03681,.075,1.01633,-1.07928,-.075,1.02133,-1.08434,-.07387,1.02584,-1.0889,-.07061,1.02942,-1.09251,-.06552,1.03172,-1.09484,-.05911,1.03251,-1.09564,-.052,1.03251,-1.09564,.052,1.03172,-1.09484,.05911,1.02942,-1.09251,.06552,1.02584,-1.0889,.07061,1.02133,-1.08434,.07387,1.01633,-1.07928,.075,.97339,-1.12023,-.075,.9782,-1.12546,-.07387,.98254,-1.13019,-.07061,.98598,-1.13393,-.06552,.98819,-1.13634,-.05911,.98895,-1.13717,-.052,.98895,-1.13717,.052,.98819,-1.13634,.05911,.98598,-1.13393,.06552,.98254,-1.13019,.07061,.9782,-1.12546,.07387,.97339,-1.12023,.075,.92894,-1.1596,-.075,.93356,-1.16501,-.07387,.93772,-1.16989,-.07061,.94102,-1.17376,-.06552,.94314,-1.17624,-.05911,.94388,-1.1771,-.052,.94388,-1.1771,.052,.94314,-1.17624,.05911,.94102,-1.17376,.06552,.93772,-1.16989,.07061,.93356,-1.16501,.07387,.92894,-1.1596,.075,.88305,-1.19734,-.075,.88747,-1.20291,-.07387,.89145,-1.20794,-.07061,.89461,-1.21193,-.06552,.89664,-1.21449,-.05911,.89734,-1.21537,-.052,.89734,-1.21537,.052,.89664,-1.21449,.05911,.89461,-1.21193,.06552,.89145,-1.20794,.07061,.88747,-1.20291,.07387,.88305,-1.19734,.075,.83578,-1.23338,-.075,.83999,-1.23911,-.07387,.84378,-1.24428,-.07061,.84679,-1.24839,-.06552,.84872,-1.25102,-.05911,.84939,-1.25193,-.052,.84939,-1.25193,.052,.84872,-1.25102,.05911,.84679,-1.24839,.06552,.84378,-1.24428,.07061,.83999,-1.23911,.07387,.83578,-1.23338,.075,.78719,-1.26768,-.075,.79118,-1.27357,-.07387,.79478,-1.27887,-.07061,.79763,-1.28308,-.06552,.79947,-1.28579,-.05911,.8001,-1.28672,-.052,.8001,-1.28672,.052,.79947,-1.28579,.05911,.79763,-1.28308,.06552,.79478,-1.27887,.07061,.79118,-1.27357,.07387,.78719,-1.26768,.075,.73732,-1.30018,-.075,.74109,-1.30621,-.07387,.74449,-1.31164,-.07061,.74719,-1.31596,-.06552,.74892,-1.31873,-.05911,.74952,-1.31968,-.052,.74952,-1.31968,.052,.74892,-1.31873,.05911,.74719,-1.31596,.06552,.74449,-1.31164,.07061,.74109,-1.30621,.07387,.73732,-1.30018,.075,.68625,-1.33082,-.075,.68979,-1.33698,-.07387,.69299,-1.34254,-.07061,.69552,-1.34696,-.06552,.69715,-1.34979,-.05911,.69771,-1.35076,-.052,.69771,-1.35076,.052,.69715,-1.34979,.05911,.69552,-1.34696,.06552,.69299,-1.34254,.07061,.68979,-1.33698,.07387,.68625,-1.33082,.075,.63402,-1.35954,-.075,.63733,-1.36584,-.07387,.64031,-1.37151,-.07061,.64268,-1.37602,-.06552,.6442,-1.37891,-.05911,.64473,-1.37991,-.052,.64473,-1.37991,.052,.6442,-1.37891,.05911,.64268,-1.37602,.06552,.64031,-1.37151,.07061,.63733,-1.36584,.07387,.63402,-1.35954,.075,.5807,-1.3863,-.075,.58377,-1.39271,-.07387,.58654,-1.3985,-.07061,.58873,-1.40309,-.06552,.59014,-1.40604,-.05911,.59063,-1.40705,-.052,.59063,-1.40705,.052,.59014,-1.40604,.05911,.58873,-1.40309,.06552,.58654,-1.3985,.07061,.58377,-1.39271,.07387,.5807,-1.3863,.075,.52635,-1.41103,-.075,.52917,-1.41755,-.07387,.53171,-1.42344,-.07061,.53373,-1.42811,-.06552,.53502,-1.43111,-.05911,.53547,-1.43214,-.052,.53547,-1.43214,.052,.53502,-1.43111,.05911,.53373,-1.42811,.06552,.53171,-1.42344,.07061,.52917,-1.41755,.07387,.52635,-1.41103,.075,.47102,-1.43367,-.075,.47358,-1.4403,-.07387,.47589,-1.44628,-.07061,.47773,-1.45103,-.06552,.47891,-1.45408,-.05911,.47931,-1.45513,-.052,.47931,-1.45513,.052,.47891,-1.45408,.05911,.47773,-1.45103,.06552,.47589,-1.44628,.07061,.47358,-1.4403,.07387,.47102,-1.43367,.075,.41477,-1.45418,-.075,.41707,-1.4609,-.07387,.41915,-1.46697,-.07061,.42079,-1.47178,-.06552,.42185,-1.47487,-.05911,.42222,-1.47594,-.052,.42222,-1.47594,.052,.42185,-1.47487,.05911,.42079,-1.47178,.06552,.41915,-1.46697,.07061,.41707,-1.4609,.07387,.41477,-1.45418,.075,.35765,-1.47249,-.075,.35969,-1.4793,-.07387,.36152,-1.48544,-.07061,.36298,-1.49032,-.06552,.36392,-1.49345,-.05911,.36424,-1.49453,-.052,.36424,-1.49453,.052,.36392,-1.49345,.05911,.36298,-1.49032,.06552,.36152,-1.48544,.07061,.35969,-1.4793,.07387,.35765,-1.47249,.075,.29973,-1.48855,-.075,.30149,-1.49543,-.07387,.30308,-1.50165,-.07061,.30435,-1.50658,-.06552,.30515,-1.50974,-.05911,.30543,-1.51083,-.052,.30543,-1.51083,.052,.30515,-1.50974,.05911,.30435,-1.50658,.06552,.30308,-1.50165,.07061,.30149,-1.49543,.07387,.29973,-1.48855,.075,.24107,-1.5023,-.075,.24255,-1.50925,-.07387,.24389,-1.51553,-.07061,.24495,-1.5205,-.06552,.24563,-1.5237,-.05911,.24586,-1.5248,-.052,.24586,-1.5248,.052,.24563,-1.5237,.05911,.24495,-1.5205,.06552,.24389,-1.51553,.07061,.24255,-1.50925,.07387,.24107,-1.5023,.075,.18172,-1.51369,-.075,.18291,-1.5207,-.07387,.18399,-1.52702,-.07061,.18485,-1.53204,-.06552,.1854,-1.53526,-.05911,.18559,-1.53637,-.052,.18559,-1.53637,.052,.1854,-1.53526,.05911,.18485,-1.53204,.06552,.18399,-1.52702,.07061,.18291,-1.5207,.07387,.18172,-1.51369,.075,.12174,-1.52266,-.075,.12264,-1.52971,-.07387,.12346,-1.53608,-.07061,.1241,-1.54112,-.06552,.12452,-1.54436,-.05911,.12466,-1.54548,-.052,.12466,-1.54548,.052,.12452,-1.54436,.05911,.1241,-1.54112,.06552,.12346,-1.53608,.07061,.12264,-1.52971,.07387,.12174,-1.52266,.075,.06118,-1.52916,-.075,.06179,-1.53624,-.07387,.06234,-1.54263,-.07061,.06278,-1.5477,-.06552,.06306,-1.55096,-.05911,.06315,-1.55208,-.052,.06315,-1.55208,.052,.06306,-1.55096,.05911,.06278,-1.5477,.06552,.06234,-1.54263,.07061,.06179,-1.53624,.07387,.06118,-1.52916,.075,11e-5,-1.53313,-.075,42e-5,-1.54023,-.07387,7e-4,-1.54663,-.07061,92e-5,-1.55172,-.06552,.00107,-1.55498,-.05911,.00112,-1.55611,-.052,.00112,-1.55611,.052,.00107,-1.55498,.05911,92e-5,-1.55172,.06552,7e-4,-1.54663,.07061,42e-5,-1.54023,.07387,11e-5,-1.53313,.075,-.06141,-1.5345,-.075,-.06141,-1.54161,-.07387,-.0614,-1.54803,-.07061,-.06139,-1.55311,-.06552,-.06139,-1.55638,-.05911,-.06139,-1.55751,-.052,-.06139,-1.55751,.052,-.06139,-1.55638,.05911,-.06139,-1.55311,.06552,-.0614,-1.54803,.07061,-.06141,-1.54161,.07387,-.06141,-1.5345,.075,-.12334,-1.53324,-.075,-.12364,-1.54034,-.07387,-.1239,-1.54675,-.07061,-.12412,-1.55183,-.06552,-.12426,-1.5551,-.05911,-.1243,-1.55622,-.052,-.1243,-1.55622,.052,-.12426,-1.5551,.05911,-.12412,-1.55183,.06552,-.1239,-1.54675,.07061,-.12364,-1.54034,.07387,-.12334,-1.53324,.075,-.1856,-1.52927,-.075,-.18621,-1.53636,-.07387,-.18675,-1.54275,-.07061,-.18719,-1.54782,-.06552,-.18746,-1.55107,-.05911,-.18756,-1.5522,-.052,-.18756,-1.5522,.052,-.18746,-1.55107,.05911,-.18719,-1.54782,.06552,-.18675,-1.54275,.07061,-.18621,-1.53636,.07387,-.1856,-1.52927,.075,-.24815,-1.52255,-.075,-.24906,-1.5296,-.07387,-.24988,-1.53596,-.07061,-.25054,-1.54101,-.06552,-.25096,-1.54425,-.05911,-.2511,-1.54537,-.052,-.2511,-1.54537,.052,-.25096,-1.54425,.05911,-.25054,-1.54101,.06552,-.24988,-1.53596,.07061,-.24906,-1.5296,.07387,-.24815,-1.52255,.075,-.31092,-1.51302,-.075,-.31214,-1.52003,-.07387,-.31324,-1.52634,-.07061,-.31411,-1.53136,-.06552,-.31468,-1.53458,-.05911,-.31487,-1.53569,-.052,-.31487,-1.53569,.052,-.31468,-1.53458,.05911,-.31411,-1.53136,.06552,-.31324,-1.52634,.07061,-.31214,-1.52003,.07387,-.31092,-1.51302,.075,-.37386,-1.50062,-.075,-.37538,-1.50757,-.07387,-.37676,-1.51383,-.07061,-.37785,-1.5188,-.06552,-.37856,-1.52199,-.05911,-.3788,-1.52309,-.052,-.3788,-1.52309,.052,-.37856,-1.52199,.05911,-.37785,-1.5188,.06552,-.37676,-1.51383,.07061,-.37538,-1.50757,.07387,-.37386,-1.50062,.075,-.4369,-1.4853,-.075,-.43873,-1.49217,-.07387,-.44038,-1.49837,-.07061,-.44169,-1.50329,-.06552,-.44254,-1.50644,-.05911,-.44282,-1.50753,-.052,-.44282,-1.50753,.052,-.44254,-1.50644,.05911,-.44169,-1.50329,.06552,-.44038,-1.49837,.07061,-.43873,-1.49217,.07387,-.4369,-1.4853,.075,-.5,-1.467,-.075,-.50249,-1.47368,-.07387,-.50473,-1.4797,-.07061,-.50651,-1.48449,-.06552,-.50765,-1.48756,-.05911,-.50805,-1.48861,-.052,-.50805,-1.48861,.052,-.50765,-1.48756,.05911,-.50651,-1.48449,.06552,-.50473,-1.4797,.07061,-.50249,-1.47368,.07387,-.5,-1.467,.075,-.52081,-1.45744,-.075,-.5284,-1.46178,-.07387,-.53523,-1.4657,-.07061,-.54066,-1.46881,-.06552,-.54415,-1.4708,-.05911,-.54535,-1.47149,-.052,-.54535,-1.47149,.052,-.54415,-1.4708,.05911,-.54066,-1.46881,.06552,-.53523,-1.4657,.07061,-.5284,-1.46178,.07387,-.52081,-1.45744,.075,-.51985,-1.44789,-.075,-.52653,-1.44328,-.07387,-.53256,-1.43911,-.07061,-.53734,-1.43581,-.06552,-.54041,-1.43369,-.05911,-.54146,-1.43296,-.052,-.54146,-1.43296,.052,-.54041,-1.43369,.05911,-.53734,-1.43581,.06552,-.53256,-1.43911,.07061,-.52653,-1.44328,.07387,-.51985,-1.44789,.075,-.498,-1.437,-.075,-.50082,-1.43047,-.07387,-.50337,-1.42457,-.07061,-.50539,-1.41989,-.06552,-.50669,-1.41689,-.05911,-.50714,-1.41586,-.052,-.50714,-1.41586,.052,-.50669,-1.41689,.05911,-.50539,-1.41989,.06552,-.50337,-1.42457,.07061,-.50082,-1.43047,.07387,-.498,-1.437,.075,-.42106,-1.4086,-.075,-.42357,-1.40195,-.07387,-.42583,-1.39595,-.07061,-.42762,-1.39118,-.06552,-.42877,-1.38813,-.05911,-.42917,-1.38707,-.052,-.42917,-1.38707,.052,-.42877,-1.38813,.05911,-.42762,-1.39118,.06552,-.42583,-1.39595,.07061,-.42357,-1.40195,.07387,-.42106,-1.4086,.075,-.34545,-1.37956,-.075,-.34804,-1.37294,-.07387,-.35038,-1.36697,-.07061,-.35224,-1.36224,-.06552,-.35343,-1.35919,-.05911,-.35384,-1.35815,-.052,-.35384,-1.35815,.052,-.35343,-1.35919,.05911,-.35224,-1.36224,.06552,-.35038,-1.36697,.07061,-.34804,-1.37294,.07387,-.34545,-1.37956,.075,-.27119,-1.34987,-.075,-.27387,-1.34329,-.07387,-.2763,-1.33735,-.07061,-.27822,-1.33264,-.06552,-.27945,-1.32962,-.05911,-.27988,-1.32858,-.052,-.27988,-1.32858,.052,-.27945,-1.32962,.05911,-.27822,-1.33264,.06552,-.2763,-1.33735,.07061,-.27387,-1.34329,.07387,-.27119,-1.34987,.075,-.19831,-1.31951,-.075,-.20109,-1.31297,-.07387,-.2036,-1.30707,-.07061,-.20559,-1.30239,-.06552,-.20687,-1.29938,-.05911,-.20731,-1.29835,-.052,-.20731,-1.29835,.052,-.20687,-1.29938,.05911,-.20559,-1.30239,.06552,-.2036,-1.30707,.07061,-.20109,-1.31297,.07387,-.19831,-1.31951,.075,-.12684,-1.28846,-.075,-.12972,-1.28197,-.07387,-.13232,-1.27611,-.07061,-.13439,-1.27146,-.06552,-.13571,-1.26847,-.05911,-.13617,-1.26744,-.052,-.13617,-1.26744,.052,-.13571,-1.26847,.05911,-.13439,-1.27146,.06552,-.13232,-1.27611,.07061,-.12972,-1.28197,.07387,-.12684,-1.28846,.075,-.05681,-1.25671,-.075,-.0598,-1.25026,-.07387,-.06249,-1.24444,-.07061,-.06463,-1.23983,-.06552,-.06601,-1.23686,-.05911,-.06648,-1.23584,-.052,-.06648,-1.23584,.052,-.06601,-1.23686,.05911,-.06463,-1.23983,.06552,-.06249,-1.24444,.07061,-.0598,-1.25026,.07387,-.05681,-1.25671,.075,.01175,-1.22423,-.075,.00866,-1.21783,-.07387,.00586,-1.21206,-.07061,.00364,-1.20748,-.06552,.00222,-1.20454,-.05911,.00173,-1.20353,-.052,.00173,-1.20353,.052,.00222,-1.20454,.05911,.00364,-1.20748,.06552,.00586,-1.21206,.07061,.00866,-1.21783,.07387,.01175,-1.22423,.075,.07882,-1.19101,-.075,.07561,-1.18467,-.07387,.07271,-1.17895,-.07061,.07041,-1.17441,-.06552,.06893,-1.1715,-.05911,.06842,-1.17049,-.052,.06842,-1.17049,.052,.06893,-1.1715,.05911,.07041,-1.17441,.06552,.07271,-1.17895,.07061,.07561,-1.18467,.07387,.07882,-1.19101,.075,.14436,-1.15703,-.075,.14103,-1.15075,-.07387,.13802,-1.14509,-.07061,.13564,-1.14059,-.06552,.1341,-1.13771,-.05911,.13358,-1.13671,-.052,.13358,-1.13671,.052,.1341,-1.13771,.05911,.13564,-1.14059,.06552,.13802,-1.14509,.07061,.14103,-1.15075,.07387,.14436,-1.15703,.075,.20835,-1.12227,-.075,.20489,-1.11606,-.07387,.20177,-1.11046,-.07061,.1993,-1.10601,-.06552,.19771,-1.10316,-.05911,.19716,-1.10217,-.052,.19716,-1.10217,.052,.19771,-1.10316,.05911,.1993,-1.10601,.06552,.20177,-1.11046,.07061,.20489,-1.11606,.07387,.20835,-1.12227,.075,.27075,-1.08672,-.075,.26717,-1.08058,-.07387,.26393,-1.07504,-.07061,.26137,-1.07065,-.06552,.25972,-1.06783,-.05911,.25915,-1.06686,-.052,.25915,-1.06686,.052,.25972,-1.06783,.05911,.26137,-1.07065,.06552,.26393,-1.07504,.07061,.26717,-1.08058,.07387,.27075,-1.08672,.075,.33154,-1.05035,-.075,.32783,-1.04429,-.07387,.32447,-1.03883,-.07061,.32181,-1.03449,-.06552,.3201,-1.0317,-.05911,.31951,-1.03075,-.052,.31951,-1.03075,.052,.3201,-1.0317,.05911,.32181,-1.03449,.06552,.32447,-1.03883,.07061,.32783,-1.04429,.07387,.33154,-1.05035,.075,.39069,-1.01315,-.075,.38684,-1.00718,-.07387,.38336,-1.00179,-.07061,.3806,-.99752,-.06552,.37883,-.99477,-.05911,.37822,-.99383,-.052,.37822,-.99383,.052,.37883,-.99477,.05911,.3806,-.99752,.06552,.38336,-1.00179,.07061,.38684,-1.00718,.07387,.39069,-1.01315,.075,.44818,-.97511,-.075,.44418,-.96923,-.07387,.44058,-.96392,-.07061,.43772,-.95971,-.06552,.43588,-.95701,-.05911,.43525,-.95608,-.052,.43525,-.95608,.052,.43588,-.95701,.05911,.43772,-.95971,.06552,.44058,-.96392,.07061,.44418,-.96923,.07387,.44818,-.97511,.075,.50396,-.93619,-.075,.49982,-.93041,-.07387,.49608,-.9252,-.07061,.49312,-.92107,-.06552,.49122,-.91841,-.05911,.49056,-.91749,-.052,.49056,-.91749,.052,.49122,-.91841,.05911,.49312,-.92107,.06552,.49608,-.9252,.07061,.49982,-.93041,.07387,.50396,-.93619,.075,.55802,-.89639,-.075,.55373,-.89072,-.07387,.54986,-.88561,-.07061,.54679,-.88155,-.06552,.54481,-.87895,-.05911,.54413,-.87805,-.052,.54413,-.87805,.052,.54481,-.87895,.05911,.54679,-.88155,.06552,.54986,-.88561,.07061,.55373,-.89072,.07387,.55802,-.89639,.075,.61032,-.85569,-.075,.60588,-.85014,-.07387,.60187,-.84513,-.07061,.59869,-.84116,-.06552,.59665,-.83861,-.05911,.59594,-.83773,-.052,.59594,-.83773,.052,.59665,-.83861,.05911,.59869,-.84116,.06552,.60187,-.84513,.07061,.60588,-.85014,.07387,.61032,-.85569,.075,.66084,-.81406,-.075,.65624,-.80864,-.07387,.65209,-.80375,-.07061,.6488,-.79987,-.06552,.64668,-.79738,-.05911,.64596,-.79652,-.052,.64596,-.79652,.052,.64668,-.79738,.05911,.6488,-.79987,.06552,.65209,-.80375,.07061,.65624,-.80864,.07387,.66084,-.81406,.075,.70955,-.7715,-.075,.70479,-.76622,-.07387,.7005,-.76145,-.07061,.69709,-.75767,-.06552,.6949,-.75525,-.05911,.69415,-.75441,-.052,.69415,-.75441,.052,.6949,-.75525,.05911,.69709,-.75767,.06552,.7005,-.76145,.07061,.70479,-.76622,.07387,.70955,-.7715,.075,.75641,-.72798,-.075,.75149,-.72285,-.07387,.74706,-.71822,-.07061,.74353,-.71454,-.06552,.74127,-.71219,-.05911,.74049,-.71137,-.052,.74049,-.71137,.052,.74127,-.71219,.05911,.74353,-.71454,.06552,.74706,-.71822,.07061,.75149,-.72285,.07387,.75641,-.72798,.075,.8014,-.68349,-.075,.79632,-.67851,-.07387,.79174,-.67403,-.07061,.78811,-.67047,-.06552,.78577,-.66818,-.05911,.78497,-.6674,-.052,.78497,-.6674,.052,.78577,-.66818,.05911,.78811,-.67047,.06552,.79174,-.67403,.07061,.79632,-.67851,.07387,.8014,-.68349,.075,.8445,-.638,-.075,.83926,-.6332,-.07387,.83453,-.62887,-.07061,.83078,-.62543,-.06552,.82837,-.62322,-.05911,.82754,-.62246,-.052,.82754,-.62246,.052,.82837,-.62322,.05911,.83078,-.62543,.06552,.83453,-.62887,.07061,.83926,-.6332,.07387,.8445,-.638,.075,.88567,-.5915,-.075,.88026,-.58688,-.07387,.87539,-.58272,-.07061,.87152,-.57941,-.06552,.86904,-.57729,-.05911,.86818,-.57656,-.052,.86818,-.57656,.052,.86904,-.57729,.05911,.87152,-.57941,.06552,.87539,-.58272,.07061,.88026,-.58688,.07387,.88567,-.5915,.075,.92488,-.54398,-.075,.91932,-.53955,-.07387,.9143,-.53556,-.07061,.91031,-.53239,-.06552,.90776,-.53036,-.05911,.90688,-.52966,-.052,.90688,-.52966,.052,.90776,-.53036,.05911,.91031,-.53239,.06552,.9143,-.53556,.07061,.91932,-.53955,.07387,.92488,-.54398,.075,.96211,-.49541,-.075,.95638,-.49119,-.07387,.95122,-.48738,-.07061,.94713,-.48436,-.06552,.9445,-.48242,-.05911,.94359,-.48175,-.052,.94359,-.48175,.052,.9445,-.48242,.05911,.94713,-.48436,.06552,.95122,-.48738,.07061,.95638,-.49119,.07387,.96211,-.49541,.075,.99732,-.44577,-.075,.99144,-.44177,-.07387,.98614,-.43816,-.07061,.98194,-.43529,-.06552,.97924,-.43345,-.05911,.97831,-.43282,-.052,.97831,-.43282,.052,.97924,-.43345,.05911,.98194,-.43529,.06552,.98614,-.43816,.07061,.99144,-.44177,.07387,.99732,-.44577,.075,1.03049,-.39505,-.075,1.02446,-.39128,-.07387,1.01903,-.38787,-.07061,1.01472,-.38517,-.06552,1.01195,-.38344,-.05911,1.01099,-.38284,-.052,1.01099,-.38284,.052,1.01195,-.38344,.05911,1.01472,-.38517,.06552,1.01903,-.38787,.07061,1.02446,-.39128,.07387,1.03049,-.39505,.075,1.06159,-.34324,-.075,1.05542,-.3397,-.07387,1.04986,-.33651,-.07061,1.04544,-.33398,-.06552,1.04261,-.33235,-.05911,1.04163,-.33179,-.052,1.04163,-.33179,.052,1.04261,-.33235,.05911,1.04544,-.33398,.06552,1.04986,-.33651,.07061,1.05542,-.3397,.07387,1.06159,-.34324,.075,1.09058,-.2903,-.075,1.08428,-.28701,-.07387,1.0786,-.28405,-.07061,1.07409,-.28169,-.06552,1.07119,-.28018,-.05911,1.07019,-.27966,-.052,1.07019,-.27966,.052,1.07119,-.28018,.05911,1.07409,-.28169,.06552,1.0786,-.28405,.07061,1.08428,-.28701,.07387,1.09058,-.2903,.075,1.11745,-.23623,-.075,1.11102,-.2332,-.07387,1.10522,-.23046,-.07061,1.10062,-.22829,-.06552,1.09767,-.2269,-.05911,1.09665,-.22641,-.052,1.09665,-.22641,.052,1.09767,-.2269,.05911,1.10062,-.22829,.06552,1.10522,-.23046,.07061,1.11102,-.2332,.07387,1.11745,-.23623,.075,1.14216,-.18101,-.075,1.13562,-.17824,-.07387,1.12971,-.17574,-.07061,1.12503,-.17376,-.06552,1.12202,-.17248,-.05911,1.12098,-.17204,-.052,1.12098,-.17204,.052,1.12202,-.17248,.05911,1.12503,-.17376,.06552,1.12971,-.17574,.07061,1.13562,-.17824,.07387,1.14216,-.18101,.075,1.16469,-.12462,-.075,1.15804,-.12211,-.07387,1.15203,-.11986,-.07061,1.14727,-.11807,-.06552,1.14421,-.11692,-.05911,1.14316,-.11652,-.052,1.14316,-.11652,.052,1.14421,-.11692,.05911,1.14727,-.11807,.06552,1.15203,-.11986,.07061,1.15804,-.12211,.07387,1.16469,-.12462,.075,1.185,-.06703,-.075,1.17825,-.0648,-.07387,1.17216,-.0628,-.07061,1.16733,-.0612,-.06552,1.16422,-.06018,-.05911,1.16315,-.05983,-.052,1.16315,-.05983,.052,1.16422,-.06018,.05911,1.16733,-.0612,.06552,1.17216,-.0628,.07061,1.17825,-.0648,.07387,1.185,-.06703,.075,1.20307,-.00824,-.075,1.19623,-.00629,-.07387,1.19006,-.00453,-.07061,1.18517,-.00314,-.06552,1.18203,-.00224,-.05911,1.18094,-.00193,-.052,1.18094,-.00193,.052,1.18203,-.00224,.05911,1.18517,-.00314,.06552,1.19006,-.00453,.07061,1.19623,-.00629,.07387,1.20307,-.00824,.075,1.21886,.05178,-.075,1.21195,.05345,-.07387,1.20572,.05495,-.07061,1.20077,.05615,-.06552,1.19759,.05691,-.05911,1.1965,.05718,-.052,1.1965,.05718,.052,1.19759,.05691,.05911,1.20077,.05615,.06552,1.20572,.05495,.07061,1.21195,.05345,.07387,1.21886,.05178,.075,1.23235,.11304,-.075,1.22538,.11442,-.07387,1.21909,.11568,-.07061,1.2141,.11667,-.06552,1.2109,.11731,-.05911,1.20979,.11753,-.052,1.20979,.11753,.052,1.2109,.11731,.05911,1.2141,.11667,.06552,1.21909,.11568,.07061,1.22538,.11442,.07387,1.23235,.11304,.075,1.24352,.17556,-.075,1.23649,.17667,-.07387,1.23016,.17767,-.07061,1.22513,.17846,-.06552,1.22191,.17897,-.05911,1.22079,.17915,-.052,1.22079,.17915,.052,1.22191,.17897,.05911,1.22513,.17846,.06552,1.23016,.17767,.07061,1.23649,.17667,.07387,1.24352,.17556,.075,1.25232,.23935,-.075,1.24526,.24019,-.07387,1.23889,.24094,-.07061,1.23384,.24154,-.06552,1.23059,.24192,-.05911,1.22947,.24206,-.052,1.22947,.24206,.052,1.23059,.24192,.05911,1.23384,.24154,.06552,1.23889,.24094,.07061,1.24526,.24019,.07387,1.25232,.23935,.075,1.25874,.30445,-.075,1.25165,.30501,-.07387,1.24526,.30552,-.07061,1.24018,.30592,-.06552,1.23693,.30618,-.05911,1.2358,.30627,-.052,1.2358,.30627,.052,1.23693,.30618,.05911,1.24018,.30592,.06552,1.24526,.30552,.07061,1.25165,.30501,.07387,1.25874,.30445,.075,1.26274,.37086,-.075,1.25563,.37115,-.07387,1.24923,.37142,-.07061,1.24414,.37163,-.06552,1.24088,.37177,-.05911,1.23975,.37181,-.052,1.23975,.37181,.052,1.24088,.37177,.05911,1.24414,.37163,.06552,1.24923,.37142,.07061,1.25563,.37115,.07387,1.26274,.37086,.075,1.26429,.4386,-.075,1.25718,.43864,-.07387,1.25077,.43867,-.07061,1.24568,.43869,-.06552,1.24241,.43871,-.05911,1.24129,.43871,-.052,1.24129,.43871,.052,1.24241,.43871,.05911,1.24568,.43869,.06552,1.25077,.43867,.07061,1.25718,.43864,.07387,1.26429,.4386,.075,1.26337,.50769,-.075,1.25627,.50747,-.07387,1.24986,.50728,-.07061,1.24477,.50712,-.06552,1.24151,.50702,-.05911,1.24038,.50698,-.052,1.24038,.50698,.052,1.24151,.50702,.05911,1.24477,.50712,.06552,1.24986,.50728,.07061,1.25627,.50747,.07387,1.26337,.50769,.075,1.25995,.57815,-.075,1.25286,.57769,-.07387,1.24646,.57727,-.07061,1.24138,.57693,-.06552,1.23812,.57672,-.05911,1.237,.57665,-.052,1.237,.57665,.052,1.23812,.57672,.05911,1.24138,.57693,.06552,1.24646,.57727,.07061,1.25286,.57769,.07387,1.25995,.57815,.075,1.254,.65,-.075,1.24689,.6497,-.07387,1.24048,.64943,-.07061,1.23539,.64922,-.06552,1.23213,.64908,-.05911,1.231,.64904,-.052,1.231,.64904,.052,1.23213,.64908,.05911,1.23539,.64922,.06552,1.24048,.64943,.07061,1.24689,.6497,.07387,1.254,.65,.075],index:[0,2,1,0,3,2,108,3,0,108,4,3,107,4,108,107,5,4,106,5,107,106,6,5,105,6,106,105,7,6,104,7,105,104,8,7,103,8,104,103,9,8,102,9,103,102,10,9,101,10,102,101,11,10,100,11,101,100,12,11,99,12,100,99,13,12,98,13,99,98,14,13,97,14,98,97,15,14,96,15,97,96,16,15,95,16,96,95,17,16,94,17,95,94,18,17,93,18,94,93,19,18,92,19,93,92,20,19,91,20,92,91,21,20,90,21,91,90,22,21,89,22,90,89,23,22,88,23,89,88,24,23,87,24,88,86,24,87,86,25,24,85,25,86,85,26,25,84,26,85,84,27,26,83,27,84,83,28,27,82,28,83,82,29,28,81,29,82,81,30,29,80,30,81,79,30,80,79,31,30,78,31,79,78,32,31,77,32,78,77,33,32,76,33,77,76,34,33,75,34,76,75,35,34,74,35,75,74,36,35,73,36,74,72,36,73,72,37,36,71,37,72,71,38,37,70,38,71,70,39,38,69,39,70,69,40,39,68,40,69,68,41,40,67,41,68,67,42,41,66,42,67,66,43,42,65,43,66,65,44,43,64,44,65,64,45,44,64,46,45,63,46,64,62,46,63,62,47,46,61,47,62,60,47,61,60,48,47,59,48,60,59,49,48,58,49,59,58,50,49,57,50,58,57,51,50,56,51,57,56,52,51,56,53,52,55,53,56,55,54,53,109,110,111,109,111,112,217,109,112,217,112,113,216,217,113,216,113,114,215,216,114,215,114,115,214,215,115,214,115,116,213,214,116,213,116,117,212,213,117,212,117,118,211,212,118,211,118,119,210,211,119,210,119,120,209,210,120,209,120,121,208,209,121,208,121,122,207,208,122,207,122,123,206,207,123,206,123,124,205,206,124,205,124,125,204,205,125,204,125,126,203,204,126,203,126,127,202,203,127,202,127,128,201,202,128,201,128,129,200,201,129,200,129,130,199,200,130,199,130,131,198,199,131,198,131,132,197,198,132,197,132,133,196,197,133,195,196,133,195,133,134,194,195,134,194,134,135,193,194,135,193,135,136,192,193,136,192,136,137,191,192,137,191,137,138,190,191,138,190,138,139,189,190,139,188,189,139,188,139,140,187,188,140,187,140,141,186,187,141,186,141,142,185,186,142,185,142,143,184,185,143,184,143,144,183,184,144,183,144,145,182,183,145,181,182,145,181,145,146,180,181,146,180,146,147,179,180,147,179,147,148,178,179,148,178,148,149,177,178,149,177,149,150,176,177,150,176,150,151,175,176,151,175,151,152,174,175,152,174,152,153,173,174,153,173,153,154,173,154,155,172,173,155,171,172,155,171,155,156,170,171,156,169,170,156,169,156,157,168,169,157,168,157,158,167,168,158,167,158,159,166,167,159,166,159,160,165,166,160,165,160,161,165,161,162,164,165,162,164,162,163,219,231,230,219,230,218,220,232,231,220,231,219,221,233,232,221,232,220,222,234,233,222,233,221,223,235,234,223,234,222,224,236,235,224,235,223,225,237,236,225,236,224,226,238,237,226,237,225,227,239,238,227,238,226,228,240,239,228,239,227,229,241,240,229,240,228,231,243,242,231,242,230,232,244,243,232,243,231,233,245,244,233,244,232,234,246,245,234,245,233,235,247,246,235,246,234,236,248,247,236,247,235,237,249,248,237,248,236,238,250,249,238,249,237,239,251,250,239,250,238,240,252,251,240,251,239,241,253,252,241,252,240,243,255,254,243,254,242,244,256,255,244,255,243,245,257,256,245,256,244,246,258,257,246,257,245,247,259,258,247,258,246,248,260,259,248,259,247,249,261,260,249,260,248,250,262,261,250,261,249,251,263,262,251,262,250,252,264,263,252,263,251,253,265,264,253,264,252,255,267,266,255,266,254,256,268,267,256,267,255,257,269,268,257,268,256,258,270,269,258,269,257,259,271,270,259,270,258,260,272,271,260,271,259,261,273,272,261,272,260,262,274,273,262,273,261,263,275,274,263,274,262,264,276,275,264,275,263,265,277,276,265,276,264,267,279,278,267,278,266,268,280,279,268,279,267,269,281,280,269,280,268,270,282,281,270,281,269,271,283,282,271,282,270,272,284,283,272,283,271,273,285,284,273,284,272,274,286,285,274,285,273,275,287,286,275,286,274,276,288,287,276,287,275,277,289,288,277,288,276,279,291,290,279,290,278,280,292,291,280,291,279,281,293,292,281,292,280,282,294,293,282,293,281,283,295,294,283,294,282,284,296,295,284,295,283,285,297,296,285,296,284,286,298,297,286,297,285,287,299,298,287,298,286,288,300,299,288,299,287,289,301,300,289,300,288,291,303,302,291,302,290,292,304,303,292,303,291,293,305,304,293,304,292,294,306,305,294,305,293,295,307,306,295,306,294,296,308,307,296,307,295,297,309,308,297,308,296,298,310,309,298,309,297,299,311,310,299,310,298,300,312,311,300,311,299,301,313,312,301,312,300,303,315,314,303,314,302,304,316,315,304,315,303,305,317,316,305,316,304,306,318,317,306,317,305,307,319,318,307,318,306,308,320,319,308,319,307,309,321,320,309,320,308,310,322,321,310,321,309,311,323,322,311,322,310,312,324,323,312,323,311,313,325,324,313,324,312,315,327,326,315,326,314,316,328,327,316,327,315,317,329,328,317,328,316,318,330,329,318,329,317,319,331,330,319,330,318,320,332,331,320,331,319,321,333,332,321,332,320,322,334,333,322,333,321,323,335,334,323,334,322,324,336,335,324,335,323,325,337,336,325,336,324,327,339,338,327,338,326,328,340,339,328,339,327,329,341,340,329,340,328,330,342,341,330,341,329,331,343,342,331,342,330,332,344,343,332,343,331,333,345,344,333,344,332,334,346,345,334,345,333,335,347,346,335,346,334,336,348,347,336,347,335,337,349,348,337,348,336,339,351,350,339,350,338,340,352,351,340,351,339,341,353,352,341,352,340,342,354,353,342,353,341,343,355,354,343,354,342,344,356,355,344,355,343,345,357,356,345,356,344,346,358,357,346,357,345,347,359,358,347,358,346,348,360,359,348,359,347,349,361,360,349,360,348,351,363,362,351,362,350,352,364,363,352,363,351,353,365,364,353,364,352,354,366,365,354,365,353,355,367,366,355,366,354,356,368,367,356,367,355,357,369,368,357,368,356,358,370,369,358,369,357,359,371,370,359,370,358,360,372,371,360,371,359,361,373,372,361,372,360,363,375,374,363,374,362,364,376,375,364,375,363,365,377,376,365,376,364,366,378,377,366,377,365,367,379,378,367,378,366,368,380,379,368,379,367,369,381,380,369,380,368,370,382,381,370,381,369,371,383,382,371,382,370,372,384,383,372,383,371,373,385,384,373,384,372,375,387,386,375,386,374,376,388,387,376,387,375,377,389,388,377,388,376,378,390,389,378,389,377,379,391,390,379,390,378,380,392,391,380,391,379,381,393,392,381,392,380,382,394,393,382,393,381,383,395,394,383,394,382,384,396,395,384,395,383,385,397,396,385,396,384,387,399,398,387,398,386,388,400,399,388,399,387,389,401,400,389,400,388,390,402,401,390,401,389,391,403,402,391,402,390,392,404,403,392,403,391,393,405,404,393,404,392,394,406,405,394,405,393,395,407,406,395,406,394,396,408,407,396,407,395,397,409,408,397,408,396,399,411,410,399,410,398,400,412,411,400,411,399,401,413,412,401,412,400,402,414,413,402,413,401,403,415,414,403,414,402,404,416,415,404,415,403,405,417,416,405,416,404,406,418,417,406,417,405,407,419,418,407,418,406,408,420,419,408,419,407,409,421,420,409,420,408,411,423,422,411,422,410,412,424,423,412,423,411,413,425,424,413,424,412,414,426,425,414,425,413,415,427,426,415,426,414,416,428,427,416,427,415,417,429,428,417,428,416,418,430,429,418,429,417,419,431,430,419,430,418,420,432,431,420,431,419,421,433,432,421,432,420,423,435,434,423,434,422,424,436,435,424,435,423,425,437,436,425,436,424,426,438,437,426,437,425,427,439,438,427,438,426,428,440,439,428,439,427,429,441,440,429,440,428,430,442,441,430,441,429,431,443,442,431,442,430,432,444,443,432,443,431,433,445,444,433,444,432,435,447,446,435,446,434,436,448,447,436,447,435,437,449,448,437,448,436,438,450,449,438,449,437,439,451,450,439,450,438,440,452,451,440,451,439,441,453,452,441,452,440,442,454,453,442,453,441,443,455,454,443,454,442,444,456,455,444,455,443,445,457,456,445,456,444,447,459,458,447,458,446,448,460,459,448,459,447,449,461,460,449,460,448,450,462,461,450,461,449,451,463,462,451,462,450,452,464,463,452,463,451,453,465,464,453,464,452,454,466,465,454,465,453,455,467,466,455,466,454,456,468,467,456,467,455,457,469,468,457,468,456,459,471,470,459,470,458,460,472,471,460,471,459,461,473,472,461,472,460,462,474,473,462,473,461,463,475,474,463,474,462,464,476,475,464,475,463,465,477,476,465,476,464,466,478,477,466,477,465,467,479,478,467,478,466,468,480,479,468,479,467,469,481,480,469,480,468,471,483,482,471,482,470,472,484,483,472,483,471,473,485,484,473,484,472,474,486,485,474,485,473,475,487,486,475,486,474,476,488,487,476,487,475,477,489,488,477,488,476,478,490,489,478,489,477,479,491,490,479,490,478,480,492,491,480,491,479,481,493,492,481,492,480,483,495,494,483,494,482,484,496,495,484,495,483,485,497,496,485,496,484,486,498,497,486,497,485,487,499,498,487,498,486,488,500,499,488,499,487,489,501,500,489,500,488,490,502,501,490,501,489,491,503,502,491,502,490,492,504,503,492,503,491,493,505,504,493,504,492,495,507,506,495,506,494,496,508,507,496,507,495,497,509,508,497,508,496,498,510,509,498,509,497,499,511,510,499,510,498,500,512,511,500,511,499,501,513,512,501,512,500,502,514,513,502,513,501,503,515,514,503,514,502,504,516,515,504,515,503,505,517,516,505,516,504,507,519,518,507,518,506,508,520,519,508,519,507,509,521,520,509,520,508,510,522,521,510,521,509,511,523,522,511,522,510,512,524,523,512,523,511,513,525,524,513,524,512,514,526,525,514,525,513,515,527,526,515,526,514,516,528,527,516,527,515,517,529,528,517,528,516,519,531,530,519,530,518,520,532,531,520,531,519,521,533,532,521,532,520,522,534,533,522,533,521,523,535,534,523,534,522,524,536,535,524,535,523,525,537,536,525,536,524,526,538,537,526,537,525,527,539,538,527,538,526,528,540,539,528,539,527,529,541,540,529,540,528,531,543,542,531,542,530,532,544,543,532,543,531,533,545,544,533,544,532,534,546,545,534,545,533,535,547,546,535,546,534,536,548,547,536,547,535,537,549,548,537,548,536,538,550,549,538,549,537,539,551,550,539,550,538,540,552,551,540,551,539,541,553,552,541,552,540,543,555,554,543,554,542,544,556,555,544,555,543,545,557,556,545,556,544,546,558,557,546,557,545,547,559,558,547,558,546,548,560,559,548,559,547,549,561,560,549,560,548,550,562,561,550,561,549,551,563,562,551,562,550,552,564,563,552,563,551,553,565,564,553,564,552,555,567,566,555,566,554,556,568,567,556,567,555,557,569,568,557,568,556,558,570,569,558,569,557,559,571,570,559,570,558,560,572,571,560,571,559,561,573,572,561,572,560,562,574,573,562,573,561,563,575,574,563,574,562,564,576,575,564,575,563,565,577,576,565,576,564,567,579,578,567,578,566,568,580,579,568,579,567,569,581,580,569,580,568,570,582,581,570,581,569,571,583,582,571,582,570,572,584,583,572,583,571,573,585,584,573,584,572,574,586,585,574,585,573,575,587,586,575,586,574,576,588,587,576,587,575,577,589,588,577,588,576,579,591,590,579,590,578,580,592,591,580,591,579,581,593,592,581,592,580,582,594,593,582,593,581,583,595,594,583,594,582,584,596,595,584,595,583,585,597,596,585,596,584,586,598,597,586,597,585,587,599,598,587,598,586,588,600,599,588,599,587,589,601,600,589,600,588,591,603,602,591,602,590,592,604,603,592,603,591,593,605,604,593,604,592,594,606,605,594,605,593,595,607,606,595,606,594,596,608,607,596,607,595,597,609,608,597,608,596,598,610,609,598,609,597,599,611,610,599,610,598,600,612,611,600,611,599,601,613,612,601,612,600,603,615,614,603,614,602,604,616,615,604,615,603,605,617,616,605,616,604,606,618,617,606,617,605,607,619,618,607,618,606,608,620,619,608,619,607,609,621,620,609,620,608,610,622,621,610,621,609,611,623,622,611,622,610,612,624,623,612,623,611,613,625,624,613,624,612,615,627,626,615,626,614,616,628,627,616,627,615,617,629,628,617,628,616,618,630,629,618,629,617,619,631,630,619,630,618,620,632,631,620,631,619,621,633,632,621,632,620,622,634,633,622,633,621,623,635,634,623,634,622,624,636,635,624,635,623,625,637,636,625,636,624,627,639,638,627,638,626,628,640,639,628,639,627,629,641,640,629,640,628,630,642,641,630,641,629,631,643,642,631,642,630,632,644,643,632,643,631,633,645,644,633,644,632,634,646,645,634,645,633,635,647,646,635,646,634,636,648,647,636,647,635,637,649,648,637,648,636,639,651,650,639,650,638,640,652,651,640,651,639,641,653,652,641,652,640,642,654,653,642,653,641,643,655,654,643,654,642,644,656,655,644,655,643,645,657,656,645,656,644,646,658,657,646,657,645,647,659,658,647,658,646,648,660,659,648,659,647,649,661,660,649,660,648,651,663,662,651,662,650,652,664,663,652,663,651,653,665,664,653,664,652,654,666,665,654,665,653,655,667,666,655,666,654,656,668,667,656,667,655,657,669,668,657,668,656,658,670,669,658,669,657,659,671,670,659,670,658,660,672,671,660,671,659,661,673,672,661,672,660,663,675,674,663,674,662,664,676,675,664,675,663,665,677,676,665,676,664,666,678,677,666,677,665,667,679,678,667,678,666,668,680,679,668,679,667,669,681,680,669,680,668,670,682,681,670,681,669,671,683,682,671,682,670,672,684,683,672,683,671,673,685,684,673,684,672,675,687,686,675,686,674,676,688,687,676,687,675,677,689,688,677,688,676,678,690,689,678,689,677,679,691,690,679,690,678,680,692,691,680,691,679,681,693,692,681,692,680,682,694,693,682,693,681,683,695,694,683,694,682,684,696,695,684,695,683,685,697,696,685,696,684,687,699,698,687,698,686,688,700,699,688,699,687,689,701,700,689,700,688,690,702,701,690,701,689,691,703,702,691,702,690,692,704,703,692,703,691,693,705,704,693,704,692,694,706,705,694,705,693,695,707,706,695,706,694,696,708,707,696,707,695,697,709,708,697,708,696,699,711,710,699,710,698,700,712,711,700,711,699,701,713,712,701,712,700,702,714,713,702,713,701,703,715,714,703,714,702,704,716,715,704,715,703,705,717,716,705,716,704,706,718,717,706,717,705,707,719,718,707,718,706,708,720,719,708,719,707,709,721,720,709,720,708,711,723,722,711,722,710,712,724,723,712,723,711,713,725,724,713,724,712,714,726,725,714,725,713,715,727,726,715,726,714,716,728,727,716,727,715,717,729,728,717,728,716,718,730,729,718,729,717,719,731,730,719,730,718,720,732,731,720,731,719,721,733,732,721,732,720,723,735,734,723,734,722,724,736,735,724,735,723,725,737,736,725,736,724,726,738,737,726,737,725,727,739,738,727,738,726,728,740,739,728,739,727,729,741,740,729,740,728,730,742,741,730,741,729,731,743,742,731,742,730,732,744,743,732,743,731,733,745,744,733,744,732,735,747,746,735,746,734,736,748,747,736,747,735,737,749,748,737,748,736,738,750,749,738,749,737,739,751,750,739,750,738,740,752,751,740,751,739,741,753,752,741,752,740,742,754,753,742,753,741,743,755,754,743,754,742,744,756,755,744,755,743,745,757,756,745,756,744,747,759,758,747,758,746,748,760,759,748,759,747,749,761,760,749,760,748,750,762,761,750,761,749,751,763,762,751,762,750,752,764,763,752,763,751,753,765,764,753,764,752,754,766,765,754,765,753,755,767,766,755,766,754,756,768,767,756,767,755,757,769,768,757,768,756,759,771,770,759,770,758,760,772,771,760,771,759,761,773,772,761,772,760,762,774,773,762,773,761,763,775,774,763,774,762,764,776,775,764,775,763,765,777,776,765,776,764,766,778,777,766,777,765,767,779,778,767,778,766,768,780,779,768,779,767,769,781,780,769,780,768,771,783,782,771,782,770,772,784,783,772,783,771,773,785,784,773,784,772,774,786,785,774,785,773,775,787,786,775,786,774,776,788,787,776,787,775,777,789,788,777,788,776,778,790,789,778,789,777,779,791,790,779,790,778,780,792,791,780,791,779,781,793,792,781,792,780,783,795,794,783,794,782,784,796,795,784,795,783,785,797,796,785,796,784,786,798,797,786,797,785,787,799,798,787,798,786,788,800,799,788,799,787,789,801,800,789,800,788,790,802,801,790,801,789,791,803,802,791,802,790,792,804,803,792,803,791,793,805,804,793,804,792,795,807,806,795,806,794,796,808,807,796,807,795,797,809,808,797,808,796,798,810,809,798,809,797,799,811,810,799,810,798,800,812,811,800,811,799,801,813,812,801,812,800,802,814,813,802,813,801,803,815,814,803,814,802,804,816,815,804,815,803,805,817,816,805,816,804,807,819,818,807,818,806,808,820,819,808,819,807,809,821,820,809,820,808,810,822,821,810,821,809,811,823,822,811,822,810,812,824,823,812,823,811,813,825,824,813,824,812,814,826,825,814,825,813,815,827,826,815,826,814,816,828,827,816,827,815,817,829,828,817,828,816,819,831,830,819,830,818,820,832,831,820,831,819,821,833,832,821,832,820,822,834,833,822,833,821,823,835,834,823,834,822,824,836,835,824,835,823,825,837,836,825,836,824,826,838,837,826,837,825,827,839,838,827,838,826,828,840,839,828,839,827,829,841,840,829,840,828,831,843,842,831,842,830,832,844,843,832,843,831,833,845,844,833,844,832,834,846,845,834,845,833,835,847,846,835,846,834,836,848,847,836,847,835,837,849,848,837,848,836,838,850,849,838,849,837,839,851,850,839,850,838,840,852,851,840,851,839,841,853,852,841,852,840,843,855,854,843,854,842,844,856,855,844,855,843,845,857,856,845,856,844,846,858,857,846,857,845,847,859,858,847,858,846,848,860,859,848,859,847,849,861,860,849,860,848,850,862,861,850,861,849,851,863,862,851,862,850,852,864,863,852,863,851,853,865,864,853,864,852,855,867,866,855,866,854,856,868,867,856,867,855,857,869,868,857,868,856,858,870,869,858,869,857,859,871,870,859,870,858,860,872,871,860,871,859,861,873,872,861,872,860,862,874,873,862,873,861,863,875,874,863,874,862,864,876,875,864,875,863,865,877,876,865,876,864,867,879,878,867,878,866,868,880,879,868,879,867,869,881,880,869,880,868,870,882,881,870,881,869,871,883,882,871,882,870,872,884,883,872,883,871,873,885,884,873,884,872,874,886,885,874,885,873,875,887,886,875,886,874,876,888,887,876,887,875,877,889,888,877,888,876,879,891,890,879,890,878,880,892,891,880,891,879,881,893,892,881,892,880,882,894,893,882,893,881,883,895,894,883,894,882,884,896,895,884,895,883,885,897,896,885,896,884,886,898,897,886,897,885,887,899,898,887,898,886,888,900,899,888,899,887,889,901,900,889,900,888,891,903,902,891,902,890,892,904,903,892,903,891,893,905,904,893,904,892,894,906,905,894,905,893,895,907,906,895,906,894,896,908,907,896,907,895,897,909,908,897,908,896,898,910,909,898,909,897,899,911,910,899,910,898,900,912,911,900,911,899,901,913,912,901,912,900,903,915,914,903,914,902,904,916,915,904,915,903,905,917,916,905,916,904,906,918,917,906,917,905,907,919,918,907,918,906,908,920,919,908,919,907,909,921,920,909,920,908,910,922,921,910,921,909,911,923,922,911,922,910,912,924,923,912,923,911,913,925,924,913,924,912,915,927,926,915,926,914,916,928,927,916,927,915,917,929,928,917,928,916,918,930,929,918,929,917,919,931,930,919,930,918,920,932,931,920,931,919,921,933,932,921,932,920,922,934,933,922,933,921,923,935,934,923,934,922,924,936,935,924,935,923,925,937,936,925,936,924,927,939,938,927,938,926,928,940,939,928,939,927,929,941,940,929,940,928,930,942,941,930,941,929,931,943,942,931,942,930,932,944,943,932,943,931,933,945,944,933,944,932,934,946,945,934,945,933,935,947,946,935,946,934,936,948,947,936,947,935,937,949,948,937,948,936,939,951,950,939,950,938,940,952,951,940,951,939,941,953,952,941,952,940,942,954,953,942,953,941,943,955,954,943,954,942,944,956,955,944,955,943,945,957,956,945,956,944,946,958,957,946,957,945,947,959,958,947,958,946,948,960,959,948,959,947,949,961,960,949,960,948,951,963,962,951,962,950,952,964,963,952,963,951,953,965,964,953,964,952,954,966,965,954,965,953,955,967,966,955,966,954,956,968,967,956,967,955,957,969,968,957,968,956,958,970,969,958,969,957,959,971,970,959,970,958,960,972,971,960,971,959,961,973,972,961,972,960,963,975,974,963,974,962,964,976,975,964,975,963,965,977,976,965,976,964,966,978,977,966,977,965,967,979,978,967,978,966,968,980,979,968,979,967,969,981,980,969,980,968,970,982,981,970,981,969,971,983,982,971,982,970,972,984,983,972,983,971,973,985,984,973,984,972,975,987,986,975,986,974,976,988,987,976,987,975,977,989,988,977,988,976,978,990,989,978,989,977,979,991,990,979,990,978,980,992,991,980,991,979,981,993,992,981,992,980,982,994,993,982,993,981,983,995,994,983,994,982,984,996,995,984,995,983,985,997,996,985,996,984,987,999,998,987,998,986,988,1e3,999,988,999,987,989,1001,1e3,989,1e3,988,990,1002,1001,990,1001,989,991,1003,1002,991,1002,990,992,1004,1003,992,1003,991,993,1005,1004,993,1004,992,994,1006,1005,994,1005,993,995,1007,1006,995,1006,994,996,1008,1007,996,1007,995,997,1009,1008,997,1008,996,999,1011,1010,999,1010,998,1e3,1012,1011,1e3,1011,999,1001,1013,1012,1001,1012,1e3,1002,1014,1013,1002,1013,1001,1003,1015,1014,1003,1014,1002,1004,1016,1015,1004,1015,1003,1005,1017,1016,1005,1016,1004,1006,1018,1017,1006,1017,1005,1007,1019,1018,1007,1018,1006,1008,1020,1019,1008,1019,1007,1009,1021,1020,1009,1020,1008,1011,1023,1022,1011,1022,1010,1012,1024,1023,1012,1023,1011,1013,1025,1024,1013,1024,1012,1014,1026,1025,1014,1025,1013,1015,1027,1026,1015,1026,1014,1016,1028,1027,1016,1027,1015,1017,1029,1028,1017,1028,1016,1018,1030,1029,1018,1029,1017,1019,1031,1030,1019,1030,1018,1020,1032,1031,1020,1031,1019,1021,1033,1032,1021,1032,1020,1023,1035,1034,1023,1034,1022,1024,1036,1035,1024,1035,1023,1025,1037,1036,1025,1036,1024,1026,1038,1037,1026,1037,1025,1027,1039,1038,1027,1038,1026,1028,1040,1039,1028,1039,1027,1029,1041,1040,1029,1040,1028,1030,1042,1041,1030,1041,1029,1031,1043,1042,1031,1042,1030,1032,1044,1043,1032,1043,1031,1033,1045,1044,1033,1044,1032,1035,1047,1046,1035,1046,1034,1036,1048,1047,1036,1047,1035,1037,1049,1048,1037,1048,1036,1038,1050,1049,1038,1049,1037,1039,1051,1050,1039,1050,1038,1040,1052,1051,1040,1051,1039,1041,1053,1052,1041,1052,1040,1042,1054,1053,1042,1053,1041,1043,1055,1054,1043,1054,1042,1044,1056,1055,1044,1055,1043,1045,1057,1056,1045,1056,1044,1047,1059,1058,1047,1058,1046,1048,1060,1059,1048,1059,1047,1049,1061,1060,1049,1060,1048,1050,1062,1061,1050,1061,1049,1051,1063,1062,1051,1062,1050,1052,1064,1063,1052,1063,1051,1053,1065,1064,1053,1064,1052,1054,1066,1065,1054,1065,1053,1055,1067,1066,1055,1066,1054,1056,1068,1067,1056,1067,1055,1057,1069,1068,1057,1068,1056,1059,1071,1070,1059,1070,1058,1060,1072,1071,1060,1071,1059,1061,1073,1072,1061,1072,1060,1062,1074,1073,1062,1073,1061,1063,1075,1074,1063,1074,1062,1064,1076,1075,1064,1075,1063,1065,1077,1076,1065,1076,1064,1066,1078,1077,1066,1077,1065,1067,1079,1078,1067,1078,1066,1068,1080,1079,1068,1079,1067,1069,1081,1080,1069,1080,1068,1071,1083,1082,1071,1082,1070,1072,1084,1083,1072,1083,1071,1073,1085,1084,1073,1084,1072,1074,1086,1085,1074,1085,1073,1075,1087,1086,1075,1086,1074,1076,1088,1087,1076,1087,1075,1077,1089,1088,1077,1088,1076,1078,1090,1089,1078,1089,1077,1079,1091,1090,1079,1090,1078,1080,1092,1091,1080,1091,1079,1081,1093,1092,1081,1092,1080,1083,1095,1094,1083,1094,1082,1084,1096,1095,1084,1095,1083,1085,1097,1096,1085,1096,1084,1086,1098,1097,1086,1097,1085,1087,1099,1098,1087,1098,1086,1088,1100,1099,1088,1099,1087,1089,1101,1100,1089,1100,1088,1090,1102,1101,1090,1101,1089,1091,1103,1102,1091,1102,1090,1092,1104,1103,1092,1103,1091,1093,1105,1104,1093,1104,1092,1095,1107,1106,1095,1106,1094,1096,1108,1107,1096,1107,1095,1097,1109,1108,1097,1108,1096,1098,1110,1109,1098,1109,1097,1099,1111,1110,1099,1110,1098,1100,1112,1111,1100,1111,1099,1101,1113,1112,1101,1112,1100,1102,1114,1113,1102,1113,1101,1103,1115,1114,1103,1114,1102,1104,1116,1115,1104,1115,1103,1105,1117,1116,1105,1116,1104,1107,1119,1118,1107,1118,1106,1108,1120,1119,1108,1119,1107,1109,1121,1120,1109,1120,1108,1110,1122,1121,1110,1121,1109,1111,1123,1122,1111,1122,1110,1112,1124,1123,1112,1123,1111,1113,1125,1124,1113,1124,1112,1114,1126,1125,1114,1125,1113,1115,1127,1126,1115,1126,1114,1116,1128,1127,1116,1127,1115,1117,1129,1128,1117,1128,1116,1119,1131,1130,1119,1130,1118,1120,1132,1131,1120,1131,1119,1121,1133,1132,1121,1132,1120,1122,1134,1133,1122,1133,1121,1123,1135,1134,1123,1134,1122,1124,1136,1135,1124,1135,1123,1125,1137,1136,1125,1136,1124,1126,1138,1137,1126,1137,1125,1127,1139,1138,1127,1138,1126,1128,1140,1139,1128,1139,1127,1129,1141,1140,1129,1140,1128,1131,1143,1142,1131,1142,1130,1132,1144,1143,1132,1143,1131,1133,1145,1144,1133,1144,1132,1134,1146,1145,1134,1145,1133,1135,1147,1146,1135,1146,1134,1136,1148,1147,1136,1147,1135,1137,1149,1148,1137,1148,1136,1138,1150,1149,1138,1149,1137,1139,1151,1150,1139,1150,1138,1140,1152,1151,1140,1151,1139,1141,1153,1152,1141,1152,1140,1143,1155,1154,1143,1154,1142,1144,1156,1155,1144,1155,1143,1145,1157,1156,1145,1156,1144,1146,1158,1157,1146,1157,1145,1147,1159,1158,1147,1158,1146,1148,1160,1159,1148,1159,1147,1149,1161,1160,1149,1160,1148,1150,1162,1161,1150,1161,1149,1151,1163,1162,1151,1162,1150,1152,1164,1163,1152,1163,1151,1153,1165,1164,1153,1164,1152,1155,1167,1166,1155,1166,1154,1156,1168,1167,1156,1167,1155,1157,1169,1168,1157,1168,1156,1158,1170,1169,1158,1169,1157,1159,1171,1170,1159,1170,1158,1160,1172,1171,1160,1171,1159,1161,1173,1172,1161,1172,1160,1162,1174,1173,1162,1173,1161,1163,1175,1174,1163,1174,1162,1164,1176,1175,1164,1175,1163,1165,1177,1176,1165,1176,1164,1167,1179,1178,1167,1178,1166,1168,1180,1179,1168,1179,1167,1169,1181,1180,1169,1180,1168,1170,1182,1181,1170,1181,1169,1171,1183,1182,1171,1182,1170,1172,1184,1183,1172,1183,1171,1173,1185,1184,1173,1184,1172,1174,1186,1185,1174,1185,1173,1175,1187,1186,1175,1186,1174,1176,1188,1187,1176,1187,1175,1177,1189,1188,1177,1188,1176,1179,1191,1190,1179,1190,1178,1180,1192,1191,1180,1191,1179,1181,1193,1192,1181,1192,1180,1182,1194,1193,1182,1193,1181,1183,1195,1194,1183,1194,1182,1184,1196,1195,1184,1195,1183,1185,1197,1196,1185,1196,1184,1186,1198,1197,1186,1197,1185,1187,1199,1198,1187,1198,1186,1188,1200,1199,1188,1199,1187,1189,1201,1200,1189,1200,1188,1191,1203,1202,1191,1202,1190,1192,1204,1203,1192,1203,1191,1193,1205,1204,1193,1204,1192,1194,1206,1205,1194,1205,1193,1195,1207,1206,1195,1206,1194,1196,1208,1207,1196,1207,1195,1197,1209,1208,1197,1208,1196,1198,1210,1209,1198,1209,1197,1199,1211,1210,1199,1210,1198,1200,1212,1211,1200,1211,1199,1201,1213,1212,1201,1212,1200,1203,1215,1214,1203,1214,1202,1204,1216,1215,1204,1215,1203,1205,1217,1216,1205,1216,1204,1206,1218,1217,1206,1217,1205,1207,1219,1218,1207,1218,1206,1208,1220,1219,1208,1219,1207,1209,1221,1220,1209,1220,1208,1210,1222,1221,1210,1221,1209,1211,1223,1222,1211,1222,1210,1212,1224,1223,1212,1223,1211,1213,1225,1224,1213,1224,1212,1215,1227,1226,1215,1226,1214,1216,1228,1227,1216,1227,1215,1217,1229,1228,1217,1228,1216,1218,1230,1229,1218,1229,1217,1219,1231,1230,1219,1230,1218,1220,1232,1231,1220,1231,1219,1221,1233,1232,1221,1232,1220,1222,1234,1233,1222,1233,1221,1223,1235,1234,1223,1234,1222,1224,1236,1235,1224,1235,1223,1225,1237,1236,1225,1236,1224,1227,1239,1238,1227,1238,1226,1228,1240,1239,1228,1239,1227,1229,1241,1240,1229,1240,1228,1230,1242,1241,1230,1241,1229,1231,1243,1242,1231,1242,1230,1232,1244,1243,1232,1243,1231,1233,1245,1244,1233,1244,1232,1234,1246,1245,1234,1245,1233,1235,1247,1246,1235,1246,1234,1236,1248,1247,1236,1247,1235,1237,1249,1248,1237,1248,1236,1239,1251,1250,1239,1250,1238,1240,1252,1251,1240,1251,1239,1241,1253,1252,1241,1252,1240,1242,1254,1253,1242,1253,1241,1243,1255,1254,1243,1254,1242,1244,1256,1255,1244,1255,1243,1245,1257,1256,1245,1256,1244,1246,1258,1257,1246,1257,1245,1247,1259,1258,1247,1258,1246,1248,1260,1259,1248,1259,1247,1249,1261,1260,1249,1260,1248,1251,1263,1262,1251,1262,1250,1252,1264,1263,1252,1263,1251,1253,1265,1264,1253,1264,1252,1254,1266,1265,1254,1265,1253,1255,1267,1266,1255,1266,1254,1256,1268,1267,1256,1267,1255,1257,1269,1268,1257,1268,1256,1258,1270,1269,1258,1269,1257,1259,1271,1270,1259,1270,1258,1260,1272,1271,1260,1271,1259,1261,1273,1272,1261,1272,1260,1263,1275,1274,1263,1274,1262,1264,1276,1275,1264,1275,1263,1265,1277,1276,1265,1276,1264,1266,1278,1277,1266,1277,1265,1267,1279,1278,1267,1278,1266,1268,1280,1279,1268,1279,1267,1269,1281,1280,1269,1280,1268,1270,1282,1281,1270,1281,1269,1271,1283,1282,1271,1282,1270,1272,1284,1283,1272,1283,1271,1273,1285,1284,1273,1284,1272,1275,1287,1286,1275,1286,1274,1276,1288,1287,1276,1287,1275,1277,1289,1288,1277,1288,1276,1278,1290,1289,1278,1289,1277,1279,1291,1290,1279,1290,1278,1280,1292,1291,1280,1291,1279,1281,1293,1292,1281,1292,1280,1282,1294,1293,1282,1293,1281,1283,1295,1294,1283,1294,1282,1284,1296,1295,1284,1295,1283,1285,1297,1296,1285,1296,1284,1287,1299,1298,1287,1298,1286,1288,1300,1299,1288,1299,1287,1289,1301,1300,1289,1300,1288,1290,1302,1301,1290,1301,1289,1291,1303,1302,1291,1302,1290,1292,1304,1303,1292,1303,1291,1293,1305,1304,1293,1304,1292,1294,1306,1305,1294,1305,1293,1295,1307,1306,1295,1306,1294,1296,1308,1307,1296,1307,1295,1297,1309,1308,1297,1308,1296,1299,1311,1310,1299,1310,1298,1300,1312,1311,1300,1311,1299,1301,1313,1312,1301,1312,1300,1302,1314,1313,1302,1313,1301,1303,1315,1314,1303,1314,1302,1304,1316,1315,1304,1315,1303,1305,1317,1316,1305,1316,1304,1306,1318,1317,1306,1317,1305,1307,1319,1318,1307,1318,1306,1308,1320,1319,1308,1319,1307,1309,1321,1320,1309,1320,1308,1311,1323,1322,1311,1322,1310,1312,1324,1323,1312,1323,1311,1313,1325,1324,1313,1324,1312,1314,1326,1325,1314,1325,1313,1315,1327,1326,1315,1326,1314,1316,1328,1327,1316,1327,1315,1317,1329,1328,1317,1328,1316,1318,1330,1329,1318,1329,1317,1319,1331,1330,1319,1330,1318,1320,1332,1331,1320,1331,1319,1321,1333,1332,1321,1332,1320,1323,1335,1334,1323,1334,1322,1324,1336,1335,1324,1335,1323,1325,1337,1336,1325,1336,1324,1326,1338,1337,1326,1337,1325,1327,1339,1338,1327,1338,1326,1328,1340,1339,1328,1339,1327,1329,1341,1340,1329,1340,1328,1330,1342,1341,1330,1341,1329,1331,1343,1342,1331,1342,1330,1332,1344,1343,1332,1343,1331,1333,1345,1344,1333,1344,1332,1335,1347,1346,1335,1346,1334,1336,1348,1347,1336,1347,1335,1337,1349,1348,1337,1348,1336,1338,1350,1349,1338,1349,1337,1339,1351,1350,1339,1350,1338,1340,1352,1351,1340,1351,1339,1341,1353,1352,1341,1352,1340,1342,1354,1353,1342,1353,1341,1343,1355,1354,1343,1354,1342,1344,1356,1355,1344,1355,1343,1345,1357,1356,1345,1356,1344,1347,1359,1358,1347,1358,1346,1348,1360,1359,1348,1359,1347,1349,1361,1360,1349,1360,1348,1350,1362,1361,1350,1361,1349,1351,1363,1362,1351,1362,1350,1352,1364,1363,1352,1363,1351,1353,1365,1364,1353,1364,1352,1354,1366,1365,1354,1365,1353,1355,1367,1366,1355,1366,1354,1356,1368,1367,1356,1367,1355,1357,1369,1368,1357,1368,1356,1359,1371,1370,1359,1370,1358,1360,1372,1371,1360,1371,1359,1361,1373,1372,1361,1372,1360,1362,1374,1373,1362,1373,1361,1363,1375,1374,1363,1374,1362,1364,1376,1375,1364,1375,1363,1365,1377,1376,1365,1376,1364,1366,1378,1377,1366,1377,1365,1367,1379,1378,1367,1378,1366,1368,1380,1379,1368,1379,1367,1369,1381,1380,1369,1380,1368,1371,1383,1382,1371,1382,1370,1372,1384,1383,1372,1383,1371,1373,1385,1384,1373,1384,1372,1374,1386,1385,1374,1385,1373,1375,1387,1386,1375,1386,1374,1376,1388,1387,1376,1387,1375,1377,1389,1388,1377,1388,1376,1378,1390,1389,1378,1389,1377,1379,1391,1390,1379,1390,1378,1380,1392,1391,1380,1391,1379,1381,1393,1392,1381,1392,1380,1383,1395,1394,1383,1394,1382,1384,1396,1395,1384,1395,1383,1385,1397,1396,1385,1396,1384,1386,1398,1397,1386,1397,1385,1387,1399,1398,1387,1398,1386,1388,1400,1399,1388,1399,1387,1389,1401,1400,1389,1400,1388,1390,1402,1401,1390,1401,1389,1391,1403,1402,1391,1402,1390,1392,1404,1403,1392,1403,1391,1393,1405,1404,1393,1404,1392,1395,1407,1406,1395,1406,1394,1396,1408,1407,1396,1407,1395,1397,1409,1408,1397,1408,1396,1398,1410,1409,1398,1409,1397,1399,1411,1410,1399,1410,1398,1400,1412,1411,1400,1411,1399,1401,1413,1412,1401,1412,1400,1402,1414,1413,1402,1413,1401,1403,1415,1414,1403,1414,1402,1404,1416,1415,1404,1415,1403,1405,1417,1416,1405,1416,1404,1407,1419,1418,1407,1418,1406,1408,1420,1419,1408,1419,1407,1409,1421,1420,1409,1420,1408,1410,1422,1421,1410,1421,1409,1411,1423,1422,1411,1422,1410,1412,1424,1423,1412,1423,1411,1413,1425,1424,1413,1424,1412,1414,1426,1425,1414,1425,1413,1415,1427,1426,1415,1426,1414,1416,1428,1427,1416,1427,1415,1417,1429,1428,1417,1428,1416,1419,1431,1430,1419,1430,1418,1420,1432,1431,1420,1431,1419,1421,1433,1432,1421,1432,1420,1422,1434,1433,1422,1433,1421,1423,1435,1434,1423,1434,1422,1424,1436,1435,1424,1435,1423,1425,1437,1436,1425,1436,1424,1426,1438,1437,1426,1437,1425,1427,1439,1438,1427,1438,1426,1428,1440,1439,1428,1439,1427,1429,1441,1440,1429,1440,1428,1431,1443,1442,1431,1442,1430,1432,1444,1443,1432,1443,1431,1433,1445,1444,1433,1444,1432,1434,1446,1445,1434,1445,1433,1435,1447,1446,1435,1446,1434,1436,1448,1447,1436,1447,1435,1437,1449,1448,1437,1448,1436,1438,1450,1449,1438,1449,1437,1439,1451,1450,1439,1450,1438,1440,1452,1451,1440,1451,1439,1441,1453,1452,1441,1452,1440,1443,1455,1454,1443,1454,1442,1444,1456,1455,1444,1455,1443,1445,1457,1456,1445,1456,1444,1446,1458,1457,1446,1457,1445,1447,1459,1458,1447,1458,1446,1448,1460,1459,1448,1459,1447,1449,1461,1460,1449,1460,1448,1450,1462,1461,1450,1461,1449,1451,1463,1462,1451,1462,1450,1452,1464,1463,1452,1463,1451,1453,1465,1464,1453,1464,1452,1455,1467,1466,1455,1466,1454,1456,1468,1467,1456,1467,1455,1457,1469,1468,1457,1468,1456,1458,1470,1469,1458,1469,1457,1459,1471,1470,1459,1470,1458,1460,1472,1471,1460,1471,1459,1461,1473,1472,1461,1472,1460,1462,1474,1473,1462,1473,1461,1463,1475,1474,1463,1474,1462,1464,1476,1475,1464,1475,1463,1465,1477,1476,1465,1476,1464,1467,1479,1478,1467,1478,1466,1468,1480,1479,1468,1479,1467,1469,1481,1480,1469,1480,1468,1470,1482,1481,1470,1481,1469,1471,1483,1482,1471,1482,1470,1472,1484,1483,1472,1483,1471,1473,1485,1484,1473,1484,1472,1474,1486,1485,1474,1485,1473,1475,1487,1486,1475,1486,1474,1476,1488,1487,1476,1487,1475,1477,1489,1488,1477,1488,1476,1479,1491,1490,1479,1490,1478,1480,1492,1491,1480,1491,1479,1481,1493,1492,1481,1492,1480,1482,1494,1493,1482,1493,1481,1483,1495,1494,1483,1494,1482,1484,1496,1495,1484,1495,1483,1485,1497,1496,1485,1496,1484,1486,1498,1497,1486,1497,1485,1487,1499,1498,1487,1498,1486,1488,1500,1499,1488,1499,1487,1489,1501,1500,1489,1500,1488,1491,1503,1502,1491,1502,1490,1492,1504,1503,1492,1503,1491,1493,1505,1504,1493,1504,1492,1494,1506,1505,1494,1505,1493,1495,1507,1506,1495,1506,1494,1496,1508,1507,1496,1507,1495,1497,1509,1508,1497,1508,1496,1498,1510,1509,1498,1509,1497,1499,1511,1510,1499,1510,1498,1500,1512,1511,1500,1511,1499,1501,1513,1512,1501,1512,1500,1503,1515,1514,1503,1514,1502,1504,1516,1515,1504,1515,1503,1505,1517,1516,1505,1516,1504,1506,1518,1517,1506,1517,1505,1507,1519,1518,1507,1518,1506,1508,1520,1519,1508,1519,1507,1509,1521,1520,1509,1520,1508,1510,1522,1521,1510,1521,1509,1511,1523,1522,1511,1522,1510,1512,1524,1523,1512,1523,1511,1513,1525,1524,1513,1524,1512,1515,219,218,1515,218,1514,1516,220,219,1516,219,1515,1517,221,220,1517,220,1516,1518,222,221,1518,221,1517,1519,223,222,1519,222,1518,1520,224,223,1520,223,1519,1521,225,224,1521,224,1520,1522,226,225,1522,225,1521,1523,227,226,1523,226,1522,1524,228,227,1524,227,1523,1525,229,228,1525,228,1524]},{position:[-.12874,1.49667,.075,-.11826,1.49667,.075,-.108,1.482,.075,.10222,1.00741,.075,.35978,.44259,.075,.588,-.04,.075,.5923,-.05574,.075,.58904,-.06859,.075,.578,-.081,.075,.50961,-.12272,.075,.44169,-.16376,.075,.37423,-.20418,.075,.30722,-.24406,.075,.24065,-.28349,.075,.17452,-.32253,.075,.10882,-.36128,.075,.04355,-.3998,.075,-.02132,-.43817,.075,-.08577,-.47647,.075,-.14983,-.51477,.075,-.21349,-.55317,.075,-.27677,-.59172,.075,-.33967,-.63051,.075,-.4022,-.66962,.075,-.46437,-.70912,.075,-.52619,-.7491,.075,-.58766,-.78962,.075,-.64879,-.83078,.075,-.70959,-.87263,.075,-.77006,-.91527,.075,-.83022,-.95876,.075,-.89006,-1.00319,.075,-.94961,-1.04864,.075,-1.00886,-1.09518,.075,-1.06782,-1.14288,.075,-1.12651,-1.19184,.075,-1.18492,-1.24211,.075,-1.24307,-1.29379,.075,-1.30096,-1.34694,.075,-1.3586,-1.40166,.075,-1.416,-1.458,.075,-1.43359,-1.47174,.075,-1.44007,-1.46926,.075,-1.435,-1.451,.075,-.94144,-.35281,.075,-.44989,.76981,.075,-.139,1.482,.075,-.2537,.32278,.075,-.4413,-.09411,.075,-.606,-.461,.075,-.56513,-.4364,.075,-.52414,-.41213,.075,-.48307,-.38825,.075,-.44194,-.36478,.075,-.4008,-.3418,.075,-.35966,-.31933,.075,-.31857,-.29743,.075,-.27755,-.27615,.075,-.23664,-.25553,.075,-.19588,-.23562,.075,-.15528,-.21647,.075,-.11489,-.19813,.075,-.07473,-.18063,.075,-.03485,-.16404,.075,.00473,-.14839,.075,.04398,-.13374,.075,.08287,-.12012,.075,.12135,-.1076,.075,.15941,-.09621,.075,.197,-.086,.075,.07863,.17256,.075,-.04663,.43778,.075,-.125,.607,.075,-.12874,1.49667,-.075,-.11826,1.49667,-.075,-.108,1.482,-.075,.10222,1.00741,-.075,.35978,.44259,-.075,.588,-.04,-.075,.5923,-.05574,-.075,.58904,-.06859,-.075,.578,-.081,-.075,.50961,-.12272,-.075,.44169,-.16376,-.075,.37423,-.20418,-.075,.30722,-.24406,-.075,.24065,-.28349,-.075,.17452,-.32253,-.075,.10882,-.36128,-.075,.04355,-.3998,-.075,-.02132,-.43817,-.075,-.08577,-.47647,-.075,-.14983,-.51477,-.075,-.21349,-.55317,-.075,-.27677,-.59172,-.075,-.33967,-.63051,-.075,-.4022,-.66962,-.075,-.46437,-.70912,-.075,-.52619,-.7491,-.075,-.58766,-.78962,-.075,-.64879,-.83078,-.075,-.70959,-.87263,-.075,-.77006,-.91527,-.075,-.83022,-.95876,-.075,-.89006,-1.00319,-.075,-.94961,-1.04864,-.075,-1.00886,-1.09518,-.075,-1.06782,-1.14288,-.075,-1.12651,-1.19184,-.075,-1.18492,-1.24211,-.075,-1.24307,-1.29379,-.075,-1.30096,-1.34694,-.075,-1.3586,-1.40166,-.075,-1.416,-1.458,-.075,-1.43359,-1.47174,-.075,-1.44007,-1.46926,-.075,-1.435,-1.451,-.075,-.94144,-.35281,-.075,-.44989,.76981,-.075,-.139,1.482,-.075,-.2537,.32278,-.075,-.4413,-.09411,-.075,-.606,-.461,-.075,-.56513,-.4364,-.075,-.52414,-.41213,-.075,-.48307,-.38825,-.075,-.44194,-.36478,-.075,-.4008,-.3418,-.075,-.35966,-.31933,-.075,-.31857,-.29743,-.075,-.27755,-.27615,-.075,-.23664,-.25553,-.075,-.19588,-.23562,-.075,-.15528,-.21647,-.075,-.11489,-.19813,-.075,-.07473,-.18063,-.075,-.03485,-.16404,-.075,.00473,-.14839,-.075,.04398,-.13374,-.075,.08287,-.12012,-.075,.12135,-.1076,-.075,.15941,-.09621,-.075,.197,-.086,-.075,.07863,.17256,-.075,-.04663,.43778,-.075,-.125,.607,-.075,-.12874,1.49667,-.075,-.13244,1.50377,-.07387,-.13578,1.51019,-.07061,-.13843,1.51527,-.06552,-.14013,1.51854,-.05911,-.14072,1.51967,-.052,-.14072,1.51967,.052,-.14013,1.51854,.05911,-.13843,1.51527,.06552,-.13578,1.51019,.07061,-.13244,1.50377,.07387,-.12874,1.49667,.075,-.11826,1.49667,-.075,-.11456,1.50377,-.07387,-.11122,1.51019,-.07061,-.10857,1.51527,-.06552,-.10687,1.51854,-.05911,-.10628,1.51967,-.052,-.10628,1.51967,.052,-.10687,1.51854,.05911,-.10857,1.51527,.06552,-.11122,1.51019,.07061,-.11456,1.50377,.07387,-.11826,1.49667,.075,-.108,1.482,-.075,-.10178,1.48551,-.07387,-.09617,1.48867,-.07061,-.09172,1.49119,-.06552,-.08886,1.4928,-.05911,-.08787,1.49335,-.052,-.08787,1.49335,.052,-.08886,1.4928,.05911,-.09172,1.49119,.06552,-.09617,1.48867,.07061,-.10178,1.48551,.07387,-.108,1.482,.075,.10222,1.00741,-.075,.10871,1.01032,-.07387,.11455,1.01295,-.07061,.11919,1.01504,-.06552,.12217,1.01638,-.05911,.1232,1.01684,-.052,.1232,1.01684,.052,.12217,1.01638,.05911,.11919,1.01504,.06552,.11455,1.01295,.07061,.10871,1.01032,.07387,.10222,1.00741,.075,.35978,.44259,-.075,.36622,.44559,-.07387,.37204,.44829,-.07061,.37665,.45043,-.06552,.37962,.45181,-.05911,.38064,.45228,-.052,.38064,.45228,.052,.37962,.45181,.05911,.37665,.45043,.06552,.37204,.44829,.07061,.36622,.44559,.07387,.35978,.44259,.075,.588,-.04,-.075,.59469,-.03753,-.07387,.60073,-.03529,-.07061,.60552,-.03352,-.06552,.6086,-.03239,-.05911,.60966,-.03199,-.052,.60966,-.03199,.052,.6086,-.03239,.05911,.60552,-.03352,.06552,.60073,-.03529,.07061,.59469,-.03753,.07387,.588,-.04,.075,.5923,-.05574,-.075,.59965,-.05567,-.07387,.60628,-.05561,-.07061,.61154,-.05557,-.06552,.61491,-.05554,-.05911,.61608,-.05553,-.052,.61608,-.05553,.052,.61491,-.05554,.05911,.61154,-.05557,.06552,.60628,-.05561,.07061,.59965,-.05567,.07387,.5923,-.05574,.075,.58904,-.06859,-.075,.5955,-.07202,-.07387,.60133,-.07511,-.07061,.60596,-.07757,-.06552,.60893,-.07914,-.05911,.60995,-.07969,-.052,.60995,-.07969,.052,.60893,-.07914,.05911,.60596,-.07757,.06552,.60133,-.07511,.07061,.5955,-.07202,.07387,.58904,-.06859,.075,.578,-.081,-.075,.58261,-.08652,-.07387,.58676,-.09149,-.07061,.59006,-.09544,-.06552,.59218,-.09798,-.05911,.59291,-.09885,-.052,.59291,-.09885,.052,.59218,-.09798,.05911,.59006,-.09544,.06552,.58676,-.09149,.07061,.58261,-.08652,.07387,.578,-.081,.075,.50961,-.12272,-.075,.5133,-.1288,-.07387,.51663,-.13428,-.07061,.51927,-.13863,-.06552,.52096,-.14142,-.05911,.52155,-.14238,-.052,.52155,-.14238,.052,.52096,-.14142,.05911,.51927,-.13863,.06552,.51663,-.13428,.07061,.5133,-.1288,.07387,.50961,-.12272,.075,.44169,-.16376,-.075,.44535,-.16985,-.07387,.44866,-.17534,-.07061,.45128,-.1797,-.06552,.45297,-.1825,-.05911,.45355,-.18346,-.052,.45355,-.18346,.052,.45297,-.1825,.05911,.45128,-.1797,.06552,.44866,-.17534,.07061,.44535,-.16985,.07387,.44169,-.16376,.075,.37423,-.20418,-.075,.37787,-.21028,-.07387,.38116,-.21578,-.07061,.38377,-.22015,-.06552,.38544,-.22296,-.05911,.38602,-.22392,-.052,.38602,-.22392,.052,.38544,-.22296,.05911,.38377,-.22015,.06552,.38116,-.21578,.07061,.37787,-.21028,.07387,.37423,-.20418,.075,.30722,-.24406,-.075,.31085,-.25017,-.07387,.31412,-.25568,-.07061,.31672,-.26006,-.06552,.31838,-.26287,-.05911,.31896,-.26384,-.052,.31896,-.26384,.052,.31838,-.26287,.05911,.31672,-.26006,.06552,.31412,-.25568,.07061,.31085,-.25017,.07387,.30722,-.24406,.075,.24065,-.28349,-.075,.24427,-.28961,-.07387,.24753,-.29512,-.07061,.25012,-.2995,-.06552,.25179,-.30232,-.05911,.25236,-.30328,-.052,.25236,-.30328,.052,.25179,-.30232,.05911,.25012,-.2995,.06552,.24753,-.29512,.07061,.24427,-.28961,.07387,.24065,-.28349,.075,.17452,-.32253,-.075,.17813,-.32866,-.07387,.18139,-.33418,-.07061,.18398,-.33856,-.06552,.18564,-.34137,-.05911,.18621,-.34234,-.052,.18621,-.34234,.052,.18564,-.34137,.05911,.18398,-.33856,.06552,.18139,-.33418,.07061,.17813,-.32866,.07387,.17452,-.32253,.075,.10882,-.36128,-.075,.11243,-.3674,-.07387,.11569,-.37292,-.07061,.11828,-.37731,-.06552,.11994,-.38012,-.05911,.12051,-.38109,-.052,.12051,-.38109,.052,.11994,-.38012,.05911,.11828,-.37731,.06552,.11569,-.37292,.07061,.11243,-.3674,.07387,.10882,-.36128,.075,.04355,-.3998,-.075,.04716,-.40592,-.07387,.05042,-.41144,-.07061,.05301,-.41582,-.06552,.05467,-.41863,-.05911,.05525,-.4196,-.052,.05525,-.4196,.052,.05467,-.41863,.05911,.05301,-.41582,.06552,.05042,-.41144,.07061,.04716,-.40592,.07387,.04355,-.3998,.075,-.02132,-.43817,-.075,-.01769,-.44428,-.07387,-.01442,-.4498,-.07061,-.01183,-.45417,-.06552,-.01016,-.45698,-.05911,-.00959,-.45795,-.052,-.00959,-.45795,.052,-.01016,-.45698,.05911,-.01183,-.45417,.06552,-.01442,-.4498,.07061,-.01769,-.44428,.07387,-.02132,-.43817,.075,-.08577,-.47647,-.075,-.08213,-.48257,-.07387,-.07885,-.48808,-.07061,-.07624,-.49245,-.06552,-.07457,-.49526,-.05911,-.07399,-.49622,-.052,-.07399,-.49622,.052,-.07457,-.49526,.05911,-.07624,-.49245,.06552,-.07885,-.48808,.07061,-.08213,-.48257,.07387,-.08577,-.47647,.075,-.14983,-.51477,-.075,-.14617,-.52087,-.07387,-.14287,-.52636,-.07061,-.14025,-.53073,-.06552,-.13856,-.53353,-.05911,-.13799,-.53449,-.052,-.13799,-.53449,.052,-.13856,-.53353,.05911,-.14025,-.53073,.06552,-.14287,-.52636,.07061,-.14617,-.52087,.07387,-.14983,-.51477,.075,-.21349,-.55317,-.075,-.20981,-.55924,-.07387,-.20648,-.56473,-.07061,-.20385,-.56908,-.06552,-.20215,-.57187,-.05911,-.20157,-.57283,-.052,-.20157,-.57283,.052,-.20215,-.57187,.05911,-.20385,-.56908,.06552,-.20648,-.56473,.07061,-.20981,-.55924,.07387,-.21349,-.55317,.075,-.27677,-.59172,-.075,-.27306,-.59778,-.07387,-.2697,-.60325,-.07061,-.26705,-.60758,-.06552,-.26534,-.61037,-.05911,-.26475,-.61133,-.052,-.26475,-.61133,.052,-.26534,-.61037,.05911,-.26705,-.60758,.06552,-.2697,-.60325,.07061,-.27306,-.59778,.07387,-.27677,-.59172,.075,-.33967,-.63051,-.075,-.33592,-.63655,-.07387,-.33254,-.642,-.07061,-.32985,-.64632,-.06552,-.32813,-.64909,-.05911,-.32754,-.65005,-.052,-.32754,-.65005,.052,-.32813,-.64909,.05911,-.32985,-.64632,.06552,-.33254,-.642,.07061,-.33592,-.63655,.07387,-.33967,-.63051,.075,-.4022,-.66962,-.075,-.39841,-.67563,-.07387,-.39499,-.68106,-.07061,-.39228,-.68536,-.06552,-.39054,-.68813,-.05911,-.38994,-.68908,-.052,-.38994,-.68908,.052,-.39054,-.68813,.05911,-.39228,-.68536,.06552,-.39499,-.68106,.07061,-.39841,-.67563,.07387,-.4022,-.66962,.075,-.46437,-.70912,-.075,-.46054,-.71511,-.07387,-.45708,-.72051,-.07061,-.45433,-.72479,-.06552,-.45257,-.72754,-.05911,-.45196,-.72849,-.052,-.45196,-.72849,.052,-.45257,-.72754,.05911,-.45433,-.72479,.06552,-.45708,-.72051,.07061,-.46054,-.71511,.07387,-.46437,-.70912,.075,-.52619,-.7491,-.075,-.52231,-.75505,-.07387,-.5188,-.76042,-.07061,-.51602,-.76468,-.06552,-.51423,-.76742,-.05911,-.51362,-.76836,-.052,-.51362,-.76836,.052,-.51423,-.76742,.05911,-.51602,-.76468,.06552,-.5188,-.76042,.07061,-.52231,-.75505,.07387,-.52619,-.7491,.075,-.58766,-.78962,-.075,-.58372,-.79554,-.07387,-.58016,-.80088,-.07061,-.57734,-.80511,-.06552,-.57553,-.80783,-.05911,-.57491,-.80877,-.052,-.57491,-.80877,.052,-.57553,-.80783,.05911,-.57734,-.80511,.06552,-.58016,-.80088,.07061,-.58372,-.79554,.07387,-.58766,-.78962,.075,-.64879,-.83078,-.075,-.64479,-.83665,-.07387,-.64118,-.84195,-.07061,-.63832,-.84616,-.06552,-.63648,-.84886,-.05911,-.63585,-.84979,-.052,-.63585,-.84979,.052,-.63648,-.84886,.05911,-.63832,-.84616,.06552,-.64118,-.84195,.07061,-.64479,-.83665,.07387,-.64879,-.83078,.075,-.70959,-.87263,-.075,-.70552,-.87846,-.07387,-.70186,-.88372,-.07061,-.69895,-.8879,-.06552,-.69708,-.89058,-.05911,-.69644,-.8915,-.052,-.69644,-.8915,.052,-.69708,-.89058,.05911,-.69895,-.8879,.06552,-.70186,-.88372,.07061,-.70552,-.87846,.07387,-.70959,-.87263,.075,-.77006,-.91527,-.075,-.76593,-.92105,-.07387,-.76221,-.92627,-.07061,-.75925,-.93041,-.06552,-.75735,-.93307,-.05911,-.7567,-.93399,-.052,-.7567,-.93399,.052,-.75735,-.93307,.05911,-.75925,-.93041,.06552,-.76221,-.92627,.07061,-.76593,-.92105,.07387,-.77006,-.91527,.075,-.83022,-.95876,-.075,-.82602,-.9645,-.07387,-.82223,-.96967,-.07061,-.81922,-.97377,-.06552,-.81729,-.97641,-.05911,-.81662,-.97732,-.052,-.81662,-.97732,.052,-.81729,-.97641,.05911,-.81922,-.97377,.06552,-.82223,-.96967,.07061,-.82602,-.9645,.07387,-.83022,-.95876,.075,-.89006,-1.00319,-.075,-.88579,-1.00887,-.07387,-.88193,-1.014,-.07061,-.87887,-1.01806,-.06552,-.87691,-1.02067,-.05911,-.87623,-1.02157,-.052,-.87623,-1.02157,.052,-.87691,-1.02067,.05911,-.87887,-1.01806,.06552,-.88193,-1.014,.07061,-.88579,-1.00887,.07387,-.89006,-1.00319,.075,-.94961,-1.04864,-.075,-.94526,-1.05426,-.07387,-.94133,-1.05933,-.07061,-.93822,-1.06335,-.06552,-.93622,-1.06594,-.05911,-.93553,-1.06683,-.052,-.93553,-1.06683,.052,-.93622,-1.06594,.05911,-.93822,-1.06335,.06552,-.94133,-1.05933,.07061,-.94526,-1.05426,.07387,-.94961,-1.04864,.075,-1.00886,-1.09518,-.075,-1.00443,-1.10074,-.07387,-1.00043,-1.10575,-.07061,-.99726,-1.10973,-.06552,-.99522,-1.11228,-.05911,-.99452,-1.11316,-.052,-.99452,-1.11316,.052,-.99522,-1.11228,.05911,-.99726,-1.10973,.06552,-1.00043,-1.10575,.07061,-1.00443,-1.10074,.07387,-1.00886,-1.09518,.075,-1.06782,-1.14288,-.075,-1.06331,-1.14838,-.07387,-1.05924,-1.15333,-.07061,-1.05601,-1.15726,-.06552,-1.05394,-1.15979,-.05911,-1.05322,-1.16066,-.052,-1.05322,-1.16066,.052,-1.05394,-1.15979,.05911,-1.05601,-1.15726,.06552,-1.05924,-1.15333,.07061,-1.06331,-1.14838,.07387,-1.06782,-1.14288,.075,-1.12651,-1.19184,-.075,-1.12191,-1.19726,-.07387,-1.11777,-1.20215,-.07061,-1.11448,-1.20603,-.06552,-1.11237,-1.20852,-.05911,-1.11164,-1.20938,-.052,-1.11164,-1.20938,.052,-1.11237,-1.20852,.05911,-1.11448,-1.20603,.06552,-1.11777,-1.20215,.07061,-1.12191,-1.19726,.07387,-1.12651,-1.19184,.075,-1.18492,-1.24211,-.075,-1.18024,-1.24746,-.07387,-1.17602,-1.25229,-.07061,-1.17267,-1.25612,-.06552,-1.17052,-1.25858,-.05911,-1.16978,-1.25942,-.052,-1.16978,-1.25942,.052,-1.17052,-1.25858,.05911,-1.17267,-1.25612,.06552,-1.17602,-1.25229,.07061,-1.18024,-1.24746,.07387,-1.18492,-1.24211,.075,-1.24307,-1.29379,-.075,-1.2383,-1.29906,-.07387,-1.23401,-1.30382,-.07061,-1.23059,-1.3076,-.06552,-1.2284,-1.31002,-.05911,-1.22765,-1.31086,-.052,-1.22765,-1.31086,.052,-1.2284,-1.31002,.05911,-1.23059,-1.3076,.06552,-1.23401,-1.30382,.07061,-1.2383,-1.29906,.07387,-1.24307,-1.29379,.075,-1.30096,-1.34694,-.075,-1.29611,-1.35214,-.07387,-1.29173,-1.35683,-.07061,-1.28826,-1.36055,-.06552,-1.28603,-1.36293,-.05911,-1.28526,-1.36376,-.052,-1.28526,-1.36376,.052,-1.28603,-1.36293,.05911,-1.28826,-1.36055,.06552,-1.29173,-1.35683,.07061,-1.29611,-1.35214,.07387,-1.30096,-1.34694,.075,-1.3586,-1.40166,-.075,-1.35366,-1.40677,-.07387,-1.34921,-1.41138,-.07061,-1.34568,-1.41504,-.06552,-1.34341,-1.41739,-.05911,-1.34263,-1.4182,-.052,-1.34263,-1.4182,.052,-1.34341,-1.41739,.05911,-1.34568,-1.41504,.06552,-1.34921,-1.41138,.07061,-1.35366,-1.40677,.07387,-1.3586,-1.40166,.075,-1.416,-1.458,-.075,-1.41131,-1.46335,-.07387,-1.40708,-1.46818,-.07061,-1.40372,-1.47202,-.06552,-1.40156,-1.47448,-.05911,-1.40082,-1.47533,-.052,-1.40082,-1.47533,.052,-1.40156,-1.47448,.05911,-1.40372,-1.47202,.06552,-1.40708,-1.46818,.07061,-1.41131,-1.46335,.07387,-1.416,-1.458,.075,-1.43359,-1.47174,-.075,-1.43238,-1.47981,-.07387,-1.43129,-1.4871,-.07061,-1.43043,-1.49288,-.06552,-1.42987,-1.49659,-.05911,-1.42968,-1.49787,-.052,-1.42968,-1.49787,.052,-1.42987,-1.49659,.05911,-1.43043,-1.49288,.06552,-1.43129,-1.4871,.07061,-1.43238,-1.47981,.07387,-1.43359,-1.47174,.075,-1.44007,-1.46926,-.075,-1.44865,-1.47359,-.07387,-1.45639,-1.47749,-.07061,-1.46253,-1.48058,-.06552,-1.46648,-1.48257,-.05911,-1.46784,-1.48326,-.052,-1.46784,-1.48326,.052,-1.46648,-1.48257,.05911,-1.46253,-1.48058,.06552,-1.45639,-1.47749,.07061,-1.44865,-1.47359,.07387,-1.44007,-1.46926,.075,-1.435,-1.451,-.075,-1.4417,-1.44858,-.07387,-1.44775,-1.44639,-.07061,-1.45255,-1.44466,-.06552,-1.45563,-1.44355,-.05911,-1.45669,-1.44316,-.052,-1.45669,-1.44316,.052,-1.45563,-1.44355,.05911,-1.45255,-1.44466,.06552,-1.44775,-1.44639,.07061,-1.4417,-1.44858,.07387,-1.435,-1.451,.075,-.94144,-.35281,-.075,-.94794,-.34993,-.07387,-.9538,-.34733,-.07061,-.95845,-.34527,-.06552,-.96144,-.34394,-.05911,-.96247,-.34349,-.052,-.96247,-.34349,.052,-.96144,-.34394,.05911,-.95845,-.34527,.06552,-.9538,-.34733,.07061,-.94794,-.34993,.07387,-.94144,-.35281,.075,-.44989,.76981,-.075,-.4564,.77266,-.07387,-.46228,.77523,-.07061,-.46694,.77727,-.06552,-.46993,.77858,-.05911,-.47096,.77903,-.052,-.47096,.77903,.052,-.46993,.77858,.05911,-.46694,.77727,.06552,-.46228,.77523,.07061,-.4564,.77266,.07387,-.44989,.76981,.075,-.139,1.482,-.075,-.14523,1.48549,-.07387,-.15085,1.48864,-.07061,-.15531,1.49114,-.06552,-.15817,1.49275,-.05911,-.15916,1.4933,-.052,-.15916,1.4933,.052,-.15817,1.49275,.05911,-.15531,1.49114,.06552,-.15085,1.48864,.07061,-.14523,1.48549,.07387,-.139,1.482,.075,-.2537,.32278,-.075,-.24723,.31985,-.07387,-.24138,.31722,-.07061,-.23674,.31512,-.06552,-.23377,.31378,-.05911,-.23274,.31331,-.052,-.23274,.31331,.052,-.23377,.31378,.05911,-.23674,.31512,.06552,-.24138,.31722,.07061,-.24723,.31985,.07387,-.2537,.32278,.075,-.4413,-.09411,-.075,-.43481,-.09702,-.07387,-.42897,-.09965,-.07061,-.42432,-.10174,-.06552,-.42134,-.10308,-.05911,-.42032,-.10354,-.052,-.42032,-.10354,.052,-.42134,-.10308,.05911,-.42432,-.10174,.06552,-.42897,-.09965,.07061,-.43481,-.09702,.07387,-.4413,-.09411,.075,-.606,-.461,-.075,-.59022,-.44321,-.07387,-.57599,-.42716,-.07061,-.56469,-.41442,-.06552,-.55744,-.40624,-.05911,-.55494,-.40342,-.052,-.55494,-.40342,.052,-.55744,-.40624,.05911,-.56469,-.41442,.06552,-.57599,-.42716,.07061,-.59022,-.44321,.07387,-.606,-.461,.075,-.56513,-.4364,-.075,-.56877,-.4303,-.07387,-.57206,-.42479,-.07061,-.57467,-.42042,-.06552,-.57634,-.41762,-.05911,-.57692,-.41665,-.052,-.57692,-.41665,.052,-.57634,-.41762,.05911,-.57467,-.42042,.06552,-.57206,-.42479,.07061,-.56877,-.4303,.07387,-.56513,-.4364,.075,-.52414,-.41213,-.075,-.52774,-.406,-.07387,-.53099,-.40047,-.07061,-.53356,-.39608,-.06552,-.53521,-.39327,-.05911,-.53578,-.3923,-.052,-.53578,-.3923,.052,-.53521,-.39327,.05911,-.53356,-.39608,.06552,-.53099,-.40047,.07061,-.52774,-.406,.07387,-.52414,-.41213,.075,-.48307,-.38825,-.075,-.48662,-.38209,-.07387,-.48982,-.37653,-.07061,-.49236,-.37212,-.06552,-.49399,-.36929,-.05911,-.49455,-.36831,-.052,-.49455,-.36831,.052,-.49399,-.36929,.05911,-.49236,-.37212,.06552,-.48982,-.37653,.07061,-.48662,-.38209,.07387,-.48307,-.38825,.075,-.44194,-.36478,-.075,-.44544,-.35859,-.07387,-.44859,-.35301,-.07061,-.45109,-.34858,-.06552,-.4527,-.34574,-.05911,-.45325,-.34476,-.052,-.45325,-.34476,.052,-.4527,-.34574,.05911,-.45109,-.34858,.06552,-.44859,-.35301,.07061,-.44544,-.35859,.07387,-.44194,-.36478,.075,-.4008,-.3418,-.075,-.40423,-.33558,-.07387,-.40733,-.32996,-.07061,-.40979,-.32551,-.06552,-.41137,-.32265,-.05911,-.41192,-.32166,-.052,-.41192,-.32166,.052,-.41137,-.32265,.05911,-.40979,-.32551,.06552,-.40733,-.32996,.07061,-.40423,-.33558,.07387,-.4008,-.3418,.075,-.35966,-.31933,-.075,-.36304,-.31308,-.07387,-.36608,-.30743,-.07061,-.3685,-.30295,-.06552,-.37005,-.30008,-.05911,-.37058,-.29909,-.052,-.37058,-.29909,.052,-.37005,-.30008,.05911,-.3685,-.30295,.06552,-.36608,-.30743,.07061,-.36304,-.31308,.07387,-.35966,-.31933,.075,-.31857,-.29743,-.075,-.32188,-.29114,-.07387,-.32486,-.28547,-.07061,-.32723,-.28096,-.06552,-.32875,-.27807,-.05911,-.32927,-.27708,-.052,-.32927,-.27708,.052,-.32875,-.27807,.05911,-.32723,-.28096,.06552,-.32486,-.28547,.07061,-.32188,-.29114,.07387,-.31857,-.29743,.075,-.27755,-.27615,-.075,-.28079,-.26982,-.07387,-.28371,-.26412,-.07061,-.28602,-.25959,-.06552,-.28751,-.25668,-.05911,-.28802,-.25567,-.052,-.28802,-.25567,.052,-.28751,-.25668,.05911,-.28602,-.25959,.06552,-.28371,-.26412,.07061,-.28079,-.26982,.07387,-.27755,-.27615,.075,-.23664,-.25553,-.075,-.2398,-.24917,-.07387,-.24265,-.24342,-.07061,-.24491,-.23886,-.06552,-.24637,-.23594,-.05911,-.24687,-.23493,-.052,-.24687,-.23493,.052,-.24637,-.23594,.05911,-.24491,-.23886,.06552,-.24265,-.24342,.07061,-.2398,-.24917,.07387,-.23664,-.25553,.075,-.19588,-.23562,-.075,-.19895,-.22922,-.07387,-.20173,-.22344,-.07061,-.20393,-.21885,-.06552,-.20534,-.2159,-.05911,-.20583,-.21489,-.052,-.20583,-.21489,.052,-.20534,-.2159,.05911,-.20393,-.21885,.06552,-.20173,-.22344,.07061,-.19895,-.22922,.07387,-.19588,-.23562,.075,-.15528,-.21647,-.075,-.15827,-.21002,-.07387,-.16096,-.20421,-.07061,-.1631,-.19959,-.06552,-.16447,-.19662,-.05911,-.16494,-.1956,-.052,-.16494,-.1956,.052,-.16447,-.19662,.05911,-.1631,-.19959,.06552,-.16096,-.20421,.07061,-.15827,-.21002,.07387,-.15528,-.21647,.075,-.11489,-.19813,-.075,-.11778,-.19163,-.07387,-.12038,-.18578,-.07061,-.12245,-.18113,-.06552,-.12378,-.17814,-.05911,-.12424,-.17711,-.052,-.12424,-.17711,.052,-.12378,-.17814,.05911,-.12245,-.18113,.06552,-.12038,-.18578,.07061,-.11778,-.19163,.07387,-.11489,-.19813,.075,-.07473,-.18063,-.075,-.07752,-.17409,-.07387,-.08003,-.1682,-.07061,-.08202,-.16351,-.06552,-.0833,-.16051,-.05911,-.08375,-.15947,-.052,-.08375,-.15947,.052,-.0833,-.16051,.05911,-.08202,-.16351,.06552,-.08003,-.1682,.07061,-.07752,-.17409,.07387,-.07473,-.18063,.075,-.03485,-.16404,-.075,-.03752,-.15745,-.07387,-.03993,-.15151,-.07061,-.04184,-.1468,-.06552,-.04307,-.14377,-.05911,-.0435,-.14273,-.052,-.0435,-.14273,.052,-.04307,-.14377,.05911,-.04184,-.1468,.06552,-.03993,-.15151,.07061,-.03752,-.15745,.07387,-.03485,-.16404,.075,.00473,-.14839,-.075,.00218,-.14176,-.07387,-12e-5,-.13577,-.07061,-.00194,-.13102,-.06552,-.00311,-.12797,-.05911,-.00352,-.12692,-.052,-.00352,-.12692,.052,-.00311,-.12797,.05911,-.00194,-.13102,.06552,-12e-5,-.13577,.07061,.00218,-.14176,.07387,.00473,-.14839,.075,.04398,-.13374,-.075,.04157,-.12705,-.07387,.03939,-.12102,-.07061,.03765,-.11624,-.06552,.03654,-.11316,-.05911,.03616,-.11211,-.052,.03616,-.11211,.052,.03654,-.11316,.05911,.03765,-.11624,.06552,.03939,-.12102,.07061,.04157,-.12705,.07387,.04398,-.13374,.075,.08287,-.12012,-.075,.08059,-.11339,-.07387,.07854,-.10731,-.07061,.07691,-.10249,-.06552,.07587,-.0994,-.05911,.07551,-.09833,-.052,.07551,-.09833,.052,.07587,-.0994,.05911,.07691,-.10249,.06552,.07854,-.10731,.07061,.08059,-.11339,.07387,.08287,-.12012,.075,.12135,-.1076,-.075,.11923,-.10081,-.07387,.11732,-.09469,-.07061,.11581,-.08983,-.06552,.11483,-.08672,-.05911,.1145,-.08564,-.052,.1145,-.08564,.052,.11483,-.08672,.05911,.11581,-.08983,.06552,.11732,-.09469,.07061,.11923,-.10081,.07387,.12135,-.1076,.075,.15941,-.09621,-.075,.15746,-.08937,-.07387,.1557,-.08321,-.07061,.1543,-.07831,-.06552,.1534,-.07517,-.05911,.1531,-.07409,-.052,.1531,-.07409,.052,.1534,-.07517,.05911,.1543,-.07831,.06552,.1557,-.08321,.07061,.15746,-.08937,.07387,.15941,-.09621,.075,.197,-.086,-.075,.18705,-.08134,-.07387,.17807,-.07713,-.07061,.17095,-.07379,-.06552,.16637,-.07165,-.05911,.1648,-.07091,-.052,.1648,-.07091,.052,.16637,-.07165,.05911,.17095,-.07379,.06552,.17807,-.07713,.07061,.18705,-.08134,.07387,.197,-.086,.075,.07863,.17256,-.075,.07218,.16956,-.07387,.06637,.16685,-.07061,.06176,.16471,-.06552,.05879,.16333,-.05911,.05777,.16286,-.052,.05777,.16286,.052,.05879,.16333,.05911,.06176,.16471,.06552,.06637,.16685,.07061,.07218,.16956,.07387,.07863,.17256,.075,-.04663,.43778,-.075,-.05307,.43477,-.07387,-.05888,.43205,-.07061,-.06348,.42989,-.06552,-.06644,.42851,-.05911,-.06746,.42803,-.052,-.06746,.42803,.052,-.06644,.42851,.05911,-.06348,.42989,.06552,-.05888,.43205,.07061,-.05307,.43477,.07387,-.04663,.43778,.075,-.125,.607,-.075,-.12493,.58993,-.07387,-.12486,.57453,-.07061,-.12481,.56231,-.06552,-.12478,.55447,-.05911,-.12476,.55176,-.052,-.12476,.55176,.052,-.12478,.55447,.05911,-.12481,.56231,.06552,-.12486,.57453,.07061,-.12493,.58993,.07387,-.125,.607,.075],index:[46,1,0,46,2,1,45,2,46,45,3,2,45,4,3,44,72,45,72,4,45,44,47,72,71,4,72,71,5,4,70,5,71,44,48,47,69,5,70,69,6,5,69,7,6,69,8,7,69,9,8,68,9,69,44,49,48,67,9,68,66,9,67,65,9,66,65,10,9,64,10,65,63,10,64,63,11,10,62,11,63,61,11,62,60,11,61,60,12,11,59,12,60,58,12,59,58,13,12,57,13,58,56,13,57,56,14,13,55,14,56,54,14,55,54,15,14,53,15,54,43,49,44,53,16,15,52,16,53,51,16,52,51,17,16,50,17,51,49,17,50,49,18,17,43,35,49,35,34,49,34,33,49,33,32,49,32,31,49,31,30,49,30,29,49,29,28,49,28,27,49,27,26,49,26,25,49,25,24,49,24,23,49,23,22,49,22,21,49,21,20,49,20,19,49,19,18,49,43,36,35,43,37,36,43,38,37,43,39,38,43,40,39,42,40,43,42,41,40,119,73,74,119,74,75,118,119,75,118,75,76,118,76,77,117,118,145,145,118,77,117,145,120,144,145,77,144,77,78,143,144,78,117,120,121,142,143,78,142,78,79,142,79,80,142,80,81,142,81,82,141,142,82,117,121,122,140,141,82,139,140,82,138,139,82,138,82,83,137,138,83,136,137,83,136,83,84,135,136,84,134,135,84,133,134,84,133,84,85,132,133,85,131,132,85,131,85,86,130,131,86,129,130,86,129,86,87,128,129,87,127,128,87,127,87,88,126,127,88,116,117,122,126,88,89,125,126,89,124,125,89,124,89,90,123,124,90,122,123,90,122,90,91,116,122,108,108,122,107,107,122,106,106,122,105,105,122,104,104,122,103,103,122,102,102,122,101,101,122,100,100,122,99,99,122,98,98,122,97,97,122,96,96,122,95,95,122,94,94,122,93,93,122,92,92,122,91,116,108,109,116,109,110,116,110,111,116,111,112,116,112,113,115,116,113,115,113,114,147,159,158,147,158,146,148,160,159,148,159,147,149,161,160,149,160,148,150,162,161,150,161,149,151,163,162,151,162,150,152,164,163,152,163,151,153,165,164,153,164,152,154,166,165,154,165,153,155,167,166,155,166,154,156,168,167,156,167,155,157,169,168,157,168,156,159,171,170,159,170,158,160,172,171,160,171,159,161,173,172,161,172,160,162,174,173,162,173,161,163,175,174,163,174,162,164,176,175,164,175,163,165,177,176,165,176,164,166,178,177,166,177,165,167,179,178,167,178,166,168,180,179,168,179,167,169,181,180,169,180,168,171,183,182,171,182,170,172,184,183,172,183,171,173,185,184,173,184,172,174,186,185,174,185,173,175,187,186,175,186,174,176,188,187,176,187,175,177,189,188,177,188,176,178,190,189,178,189,177,179,191,190,179,190,178,180,192,191,180,191,179,181,193,192,181,192,180,183,195,194,183,194,182,184,196,195,184,195,183,185,197,196,185,196,184,186,198,197,186,197,185,187,199,198,187,198,186,188,200,199,188,199,187,189,201,200,189,200,188,190,202,201,190,201,189,191,203,202,191,202,190,192,204,203,192,203,191,193,205,204,193,204,192,195,207,206,195,206,194,196,208,207,196,207,195,197,209,208,197,208,196,198,210,209,198,209,197,199,211,210,199,210,198,200,212,211,200,211,199,201,213,212,201,212,200,202,214,213,202,213,201,203,215,214,203,214,202,204,216,215,204,215,203,205,217,216,205,216,204,207,219,218,207,218,206,208,220,219,208,219,207,209,221,220,209,220,208,210,222,221,210,221,209,211,223,222,211,222,210,212,224,223,212,223,211,213,225,224,213,224,212,214,226,225,214,225,213,215,227,226,215,226,214,216,228,227,216,227,215,217,229,228,217,228,216,219,231,230,219,230,218,220,232,231,220,231,219,221,233,232,221,232,220,222,234,233,222,233,221,223,235,234,223,234,222,224,236,235,224,235,223,225,237,236,225,236,224,226,238,237,226,237,225,227,239,238,227,238,226,228,240,239,228,239,227,229,241,240,229,240,228,231,243,242,231,242,230,232,244,243,232,243,231,233,245,244,233,244,232,234,246,245,234,245,233,235,247,246,235,246,234,236,248,247,236,247,235,237,249,248,237,248,236,238,250,249,238,249,237,239,251,250,239,250,238,240,252,251,240,251,239,241,253,252,241,252,240,243,255,254,243,254,242,244,256,255,244,255,243,245,257,256,245,256,244,246,258,257,246,257,245,247,259,258,247,258,246,248,260,259,248,259,247,249,261,260,249,260,248,250,262,261,250,261,249,251,263,262,251,262,250,252,264,263,252,263,251,253,265,264,253,264,252,255,267,266,255,266,254,256,268,267,256,267,255,257,269,268,257,268,256,258,270,269,258,269,257,259,271,270,259,270,258,260,272,271,260,271,259,261,273,272,261,272,260,262,274,273,262,273,261,263,275,274,263,274,262,264,276,275,264,275,263,265,277,276,265,276,264,267,279,278,267,278,266,268,280,279,268,279,267,269,281,280,269,280,268,270,282,281,270,281,269,271,283,282,271,282,270,272,284,283,272,283,271,273,285,284,273,284,272,274,286,285,274,285,273,275,287,286,275,286,274,276,288,287,276,287,275,277,289,288,277,288,276,279,291,290,279,290,278,280,292,291,280,291,279,281,293,292,281,292,280,282,294,293,282,293,281,283,295,294,283,294,282,284,296,295,284,295,283,285,297,296,285,296,284,286,298,297,286,297,285,287,299,298,287,298,286,288,300,299,288,299,287,289,301,300,289,300,288,291,303,302,291,302,290,292,304,303,292,303,291,293,305,304,293,304,292,294,306,305,294,305,293,295,307,306,295,306,294,296,308,307,296,307,295,297,309,308,297,308,296,298,310,309,298,309,297,299,311,310,299,310,298,300,312,311,300,311,299,301,313,312,301,312,300,303,315,314,303,314,302,304,316,315,304,315,303,305,317,316,305,316,304,306,318,317,306,317,305,307,319,318,307,318,306,308,320,319,308,319,307,309,321,320,309,320,308,310,322,321,310,321,309,311,323,322,311,322,310,312,324,323,312,323,311,313,325,324,313,324,312,315,327,326,315,326,314,316,328,327,316,327,315,317,329,328,317,328,316,318,330,329,318,329,317,319,331,330,319,330,318,320,332,331,320,331,319,321,333,332,321,332,320,322,334,333,322,333,321,323,335,334,323,334,322,324,336,335,324,335,323,325,337,336,325,336,324,327,339,338,327,338,326,328,340,339,328,339,327,329,341,340,329,340,328,330,342,341,330,341,329,331,343,342,331,342,330,332,344,343,332,343,331,333,345,344,333,344,332,334,346,345,334,345,333,335,347,346,335,346,334,336,348,347,336,347,335,337,349,348,337,348,336,339,351,350,339,350,338,340,352,351,340,351,339,341,353,352,341,352,340,342,354,353,342,353,341,343,355,354,343,354,342,344,356,355,344,355,343,345,357,356,345,356,344,346,358,357,346,357,345,347,359,358,347,358,346,348,360,359,348,359,347,349,361,360,349,360,348,351,363,362,351,362,350,352,364,363,352,363,351,353,365,364,353,364,352,354,366,365,354,365,353,355,367,366,355,366,354,356,368,367,356,367,355,357,369,368,357,368,356,358,370,369,358,369,357,359,371,370,359,370,358,360,372,371,360,371,359,361,373,372,361,372,360,363,375,374,363,374,362,364,376,375,364,375,363,365,377,376,365,376,364,366,378,377,366,377,365,367,379,378,367,378,366,368,380,379,368,379,367,369,381,380,369,380,368,370,382,381,370,381,369,371,383,382,371,382,370,372,384,383,372,383,371,373,385,384,373,384,372,375,387,386,375,386,374,376,388,387,376,387,375,377,389,388,377,388,376,378,390,389,378,389,377,379,391,390,379,390,378,380,392,391,380,391,379,381,393,392,381,392,380,382,394,393,382,393,381,383,395,394,383,394,382,384,396,395,384,395,383,385,397,396,385,396,384,387,399,398,387,398,386,388,400,399,388,399,387,389,401,400,389,400,388,390,402,401,390,401,389,391,403,402,391,402,390,392,404,403,392,403,391,393,405,404,393,404,392,394,406,405,394,405,393,395,407,406,395,406,394,396,408,407,396,407,395,397,409,408,397,408,396,399,411,410,399,410,398,400,412,411,400,411,399,401,413,412,401,412,400,402,414,413,402,413,401,403,415,414,403,414,402,404,416,415,404,415,403,405,417,416,405,416,404,406,418,417,406,417,405,407,419,418,407,418,406,408,420,419,408,419,407,409,421,420,409,420,408,411,423,422,411,422,410,412,424,423,412,423,411,413,425,424,413,424,412,414,426,425,414,425,413,415,427,426,415,426,414,416,428,427,416,427,415,417,429,428,417,428,416,418,430,429,418,429,417,419,431,430,419,430,418,420,432,431,420,431,419,421,433,432,421,432,420,423,435,434,423,434,422,424,436,435,424,435,423,425,437,436,425,436,424,426,438,437,426,437,425,427,439,438,427,438,426,428,440,439,428,439,427,429,441,440,429,440,428,430,442,441,430,441,429,431,443,442,431,442,430,432,444,443,432,443,431,433,445,444,433,444,432,435,447,446,435,446,434,436,448,447,436,447,435,437,449,448,437,448,436,438,450,449,438,449,437,439,451,450,439,450,438,440,452,451,440,451,439,441,453,452,441,452,440,442,454,453,442,453,441,443,455,454,443,454,442,444,456,455,444,455,443,445,457,456,445,456,444,447,459,458,447,458,446,448,460,459,448,459,447,449,461,460,449,460,448,450,462,461,450,461,449,451,463,462,451,462,450,452,464,463,452,463,451,453,465,464,453,464,452,454,466,465,454,465,453,455,467,466,455,466,454,456,468,467,456,467,455,457,469,468,457,468,456,459,471,470,459,470,458,460,472,471,460,471,459,461,473,472,461,472,460,462,474,473,462,473,461,463,475,474,463,474,462,464,476,475,464,475,463,465,477,476,465,476,464,466,478,477,466,477,465,467,479,478,467,478,466,468,480,479,468,479,467,469,481,480,469,480,468,471,483,482,471,482,470,472,484,483,472,483,471,473,485,484,473,484,472,474,486,485,474,485,473,475,487,486,475,486,474,476,488,487,476,487,475,477,489,488,477,488,476,478,490,489,478,489,477,479,491,490,479,490,478,480,492,491,480,491,479,481,493,492,481,492,480,483,495,494,483,494,482,484,496,495,484,495,483,485,497,496,485,496,484,486,498,497,486,497,485,487,499,498,487,498,486,488,500,499,488,499,487,489,501,500,489,500,488,490,502,501,490,501,489,491,503,502,491,502,490,492,504,503,492,503,491,493,505,504,493,504,492,495,507,506,495,506,494,496,508,507,496,507,495,497,509,508,497,508,496,498,510,509,498,509,497,499,511,510,499,510,498,500,512,511,500,511,499,501,513,512,501,512,500,502,514,513,502,513,501,503,515,514,503,514,502,504,516,515,504,515,503,505,517,516,505,516,504,507,519,518,507,518,506,508,520,519,508,519,507,509,521,520,509,520,508,510,522,521,510,521,509,511,523,522,511,522,510,512,524,523,512,523,511,513,525,524,513,524,512,514,526,525,514,525,513,515,527,526,515,526,514,516,528,527,516,527,515,517,529,528,517,528,516,519,531,530,519,530,518,520,532,531,520,531,519,521,533,532,521,532,520,522,534,533,522,533,521,523,535,534,523,534,522,524,536,535,524,535,523,525,537,536,525,536,524,526,538,537,526,537,525,527,539,538,527,538,526,528,540,539,528,539,527,529,541,540,529,540,528,531,543,542,531,542,530,532,544,543,532,543,531,533,545,544,533,544,532,534,546,545,534,545,533,535,547,546,535,546,534,536,548,547,536,547,535,537,549,548,537,548,536,538,550,549,538,549,537,539,551,550,539,550,538,540,552,551,540,551,539,541,553,552,541,552,540,543,555,554,543,554,542,544,556,555,544,555,543,545,557,556,545,556,544,546,558,557,546,557,545,547,559,558,547,558,546,548,560,559,548,559,547,549,561,560,549,560,548,550,562,561,550,561,549,551,563,562,551,562,550,552,564,563,552,563,551,553,565,564,553,564,552,555,567,566,555,566,554,556,568,567,556,567,555,557,569,568,557,568,556,558,570,569,558,569,557,559,571,570,559,570,558,560,572,571,560,571,559,561,573,572,561,572,560,562,574,573,562,573,561,563,575,574,563,574,562,564,576,575,564,575,563,565,577,576,565,576,564,567,579,578,567,578,566,568,580,579,568,579,567,569,581,580,569,580,568,570,582,581,570,581,569,571,583,582,571,582,570,572,584,583,572,583,571,573,585,584,573,584,572,574,586,585,574,585,573,575,587,586,575,586,574,576,588,587,576,587,575,577,589,588,577,588,576,579,591,590,579,590,578,580,592,591,580,591,579,581,593,592,581,592,580,582,594,593,582,593,581,583,595,594,583,594,582,584,596,595,584,595,583,585,597,596,585,596,584,586,598,597,586,597,585,587,599,598,587,598,586,588,600,599,588,599,587,589,601,600,589,600,588,591,603,602,591,602,590,592,604,603,592,603,591,593,605,604,593,604,592,594,606,605,594,605,593,595,607,606,595,606,594,596,608,607,596,607,595,597,609,608,597,608,596,598,610,609,598,609,597,599,611,610,599,610,598,600,612,611,600,611,599,601,613,612,601,612,600,603,615,614,603,614,602,604,616,615,604,615,603,605,617,616,605,616,604,606,618,617,606,617,605,607,619,618,607,618,606,608,620,619,608,619,607,609,621,620,609,620,608,610,622,621,610,621,609,611,623,622,611,622,610,612,624,623,612,623,611,613,625,624,613,624,612,615,627,626,615,626,614,616,628,627,616,627,615,617,629,628,617,628,616,618,630,629,618,629,617,619,631,630,619,630,618,620,632,631,620,631,619,621,633,632,621,632,620,622,634,633,622,633,621,623,635,634,623,634,622,624,636,635,624,635,623,625,637,636,625,636,624,627,639,638,627,638,626,628,640,639,628,639,627,629,641,640,629,640,628,630,642,641,630,641,629,631,643,642,631,642,630,632,644,643,632,643,631,633,645,644,633,644,632,634,646,645,634,645,633,635,647,646,635,646,634,636,648,647,636,647,635,637,649,648,637,648,636,639,651,650,639,650,638,640,652,651,640,651,639,641,653,652,641,652,640,642,654,653,642,653,641,643,655,654,643,654,642,644,656,655,644,655,643,645,657,656,645,656,644,646,658,657,646,657,645,647,659,658,647,658,646,648,660,659,648,659,647,649,661,660,649,660,648,651,663,662,651,662,650,652,664,663,652,663,651,653,665,664,653,664,652,654,666,665,654,665,653,655,667,666,655,666,654,656,668,667,656,667,655,657,669,668,657,668,656,658,670,669,658,669,657,659,671,670,659,670,658,660,672,671,660,671,659,661,673,672,661,672,660,663,675,674,663,674,662,664,676,675,664,675,663,665,677,676,665,676,664,666,678,677,666,677,665,667,679,678,667,678,666,668,680,679,668,679,667,669,681,680,669,680,668,670,682,681,670,681,669,671,683,682,671,682,670,672,684,683,672,683,671,673,685,684,673,684,672,675,687,686,675,686,674,676,688,687,676,687,675,677,689,688,677,688,676,678,690,689,678,689,677,679,691,690,679,690,678,680,692,691,680,691,679,681,693,692,681,692,680,682,694,693,682,693,681,683,695,694,683,694,682,684,696,695,684,695,683,685,697,696,685,696,684,687,699,698,687,698,686,688,700,699,688,699,687,689,701,700,689,700,688,690,702,701,690,701,689,691,703,702,691,702,690,692,704,703,692,703,691,693,705,704,693,704,692,694,706,705,694,705,693,695,707,706,695,706,694,696,708,707,696,707,695,697,709,708,697,708,696,699,147,146,699,146,698,700,148,147,700,147,699,701,149,148,701,148,700,702,150,149,702,149,701,703,151,150,703,150,702,704,152,151,704,151,703,705,153,152,705,152,704,706,154,153,706,153,705,707,155,154,707,154,706,708,156,155,708,155,707,709,157,156,709,156,708,711,723,722,711,722,710,712,724,723,712,723,711,713,725,724,713,724,712,714,726,725,714,725,713,715,727,726,715,726,714,716,728,727,716,727,715,717,729,728,717,728,716,718,730,729,718,729,717,719,731,730,719,730,718,720,732,731,720,731,719,721,733,732,721,732,720,723,735,734,723,734,722,724,736,735,724,735,723,725,737,736,725,736,724,726,738,737,726,737,725,727,739,738,727,738,726,728,740,739,728,739,727,729,741,740,729,740,728,730,742,741,730,741,729,731,743,742,731,742,730,732,744,743,732,743,731,733,745,744,733,744,732,735,747,746,735,746,734,736,748,747,736,747,735,737,749,736,749,748,736,738,750,749,738,749,737,739,751,750,739,750,738,740,752,751,740,751,739,741,753,752,741,752,740,742,754,753,742,753,741,743,755,742,755,754,742,744,756,755,744,755,743,745,757,756,745,756,744,747,759,758,747,758,746,748,760,759,748,759,747,749,761,760,749,760,748,750,762,761,750,761,749,751,763,762,751,762,750,752,764,763,752,763,751,753,765,764,753,764,752,754,766,765,754,765,753,755,767,766,755,766,754,756,768,767,756,767,755,757,769,768,757,768,756,759,771,770,759,770,758,760,772,771,760,771,759,761,773,772,761,772,760,762,774,773,762,773,761,763,775,774,763,774,762,764,776,775,764,775,763,765,777,776,765,776,764,766,778,777,766,777,765,767,779,778,767,778,766,768,780,779,768,779,767,769,781,780,769,780,768,771,783,782,771,782,770,772,784,783,772,783,771,773,785,784,773,784,772,774,786,785,774,785,773,775,787,786,775,786,774,776,788,787,776,787,775,777,789,788,777,788,776,778,790,789,778,789,777,779,791,790,779,790,778,780,792,791,780,791,779,781,793,792,781,792,780,783,795,794,783,794,782,784,796,795,784,795,783,785,797,796,785,796,784,786,798,797,786,797,785,787,799,798,787,798,786,788,800,799,788,799,787,789,801,800,789,800,788,790,802,801,790,801,789,791,803,802,791,802,790,792,804,803,792,803,791,793,805,804,793,804,792,795,807,806,795,806,794,796,808,807,796,807,795,797,809,808,797,808,796,798,810,809,798,809,797,799,811,810,799,810,798,800,812,811,800,811,799,801,813,812,801,812,800,802,814,813,802,813,801,803,815,814,803,814,802,804,816,815,804,815,803,805,817,816,805,816,804,807,819,818,807,818,806,808,820,819,808,819,807,809,821,820,809,820,808,810,822,821,810,821,809,811,823,822,811,822,810,812,824,823,812,823,811,813,825,824,813,824,812,814,826,825,814,825,813,815,827,826,815,826,814,816,828,827,816,827,815,817,829,828,817,828,816,819,831,830,819,830,818,820,832,831,820,831,819,821,833,832,821,832,820,822,834,833,822,833,821,823,835,834,823,834,822,824,836,835,824,835,823,825,837,836,825,836,824,826,838,837,826,837,825,827,839,838,827,838,826,828,840,839,828,839,827,829,841,840,829,840,828,831,843,842,831,842,830,832,844,843,832,843,831,833,845,844,833,844,832,834,846,845,834,845,833,835,847,846,835,846,834,836,848,847,836,847,835,837,849,848,837,848,836,838,850,849,838,849,837,839,851,850,839,850,838,840,852,851,840,851,839,841,853,852,841,852,840,843,855,854,843,854,842,844,856,855,844,855,843,845,857,856,845,856,844,846,858,857,846,857,845,847,859,858,847,858,846,848,860,859,848,859,847,849,861,860,849,860,848,850,862,861,850,861,849,851,863,862,851,862,850,852,864,863,852,863,851,853,865,864,853,864,852,855,867,866,855,866,854,856,868,867,856,867,855,857,869,868,857,868,856,858,870,869,858,869,857,859,871,870,859,870,858,860,872,871,860,871,859,861,873,872,861,872,860,862,874,873,862,873,861,863,875,874,863,874,862,864,876,875,864,875,863,865,877,876,865,876,864,867,879,878,867,878,866,868,880,879,868,879,867,869,881,880,869,880,868,870,882,881,870,881,869,871,883,882,871,882,870,872,884,883,872,883,871,873,885,884,873,884,872,874,886,885,874,885,873,875,887,886,875,886,874,876,888,887,876,887,875,877,889,888,877,888,876,879,891,890,879,890,878,880,892,891,880,891,879,881,893,892,881,892,880,882,894,893,882,893,881,883,895,894,883,894,882,884,896,895,884,895,883,885,897,896,885,896,884,886,898,897,886,897,885,887,899,898,887,898,886,888,900,899,888,899,887,889,901,900,889,900,888,891,903,902,891,902,890,892,904,903,892,903,891,893,905,904,893,904,892,894,906,905,894,905,893,895,907,906,895,906,894,896,908,907,896,907,895,897,909,908,897,908,896,898,910,909,898,909,897,899,911,910,899,910,898,900,912,911,900,911,899,901,913,912,901,912,900,903,915,914,903,914,902,904,916,915,904,915,903,905,917,916,905,916,904,906,918,917,906,917,905,907,919,918,907,918,906,908,920,919,908,919,907,909,921,920,909,920,908,910,922,921,910,921,909,911,923,922,911,922,910,912,924,923,912,923,911,913,925,924,913,924,912,915,927,926,915,926,914,916,928,927,916,927,915,917,929,928,917,928,916,918,930,929,918,929,917,919,931,930,919,930,918,920,932,931,920,931,919,921,933,932,921,932,920,922,934,933,922,933,921,923,935,934,923,934,922,924,936,935,924,935,923,925,937,936,925,936,924,927,939,938,927,938,926,928,940,939,928,939,927,929,941,940,929,940,928,930,942,941,930,941,929,931,943,942,931,942,930,932,944,943,932,943,931,933,945,944,933,944,932,934,946,945,934,945,933,935,947,946,935,946,934,936,948,947,936,947,935,937,949,948,937,948,936,939,951,950,939,950,938,940,952,951,940,951,939,941,953,952,941,952,940,942,954,953,942,953,941,943,955,954,943,954,942,944,956,955,944,955,943,945,957,956,945,956,944,946,958,957,946,957,945,947,959,958,947,958,946,948,960,959,948,959,947,949,961,960,949,960,948,951,963,962,951,962,950,952,964,963,952,963,951,953,965,964,953,964,952,954,966,965,954,965,953,955,967,966,955,966,954,956,968,967,956,967,955,957,969,968,957,968,956,958,970,969,958,969,957,959,971,970,959,970,958,960,972,971,960,971,959,961,973,972,961,972,960,963,975,974,963,974,962,964,976,975,964,975,963,965,977,976,965,976,964,966,978,977,966,977,965,967,979,978,967,978,966,968,980,979,968,979,967,969,981,980,969,980,968,970,982,981,970,981,969,971,983,982,971,982,970,972,984,983,972,983,971,973,985,984,973,984,972,975,987,986,975,986,974,976,988,987,976,987,975,977,989,988,977,988,976,978,990,989,978,989,977,979,991,990,979,990,978,980,992,991,980,991,979,981,993,992,981,992,980,982,994,993,982,993,981,983,995,994,983,994,982,984,996,995,984,995,983,985,997,996,985,996,984,987,999,998,987,998,986,988,1e3,999,988,999,987,989,1001,1e3,989,1e3,988,990,1002,1001,990,1001,989,991,1003,1002,991,1002,990,992,1004,1003,992,1003,991,993,1005,1004,993,1004,992,994,1006,1005,994,1005,993,995,1007,1006,995,1006,994,996,1008,1007,996,1007,995,997,1009,1008,997,1008,996,999,1011,1010,999,1010,998,1e3,1012,1011,1e3,1011,999,1001,1013,1012,1001,1012,1e3,1002,1014,1013,1002,1013,1001,1003,1015,1014,1003,1014,1002,1004,1016,1015,1004,1015,1003,1005,1017,1016,1005,1016,1004,1006,1018,1017,1006,1017,1005,1007,1019,1018,1007,1018,1006,1008,1020,1019,1008,1019,1007,1009,1021,1020,1009,1020,1008,1011,711,710,1011,710,1010,1012,712,711,1012,711,1011,1013,713,712,1013,712,1012,1014,714,713,1014,713,1013,1015,715,714,1015,714,1014,1016,716,715,1016,715,1015,1017,717,716,1017,716,1016,1018,718,717,1018,717,1017,1019,719,718,1019,718,1018,1020,720,719,1020,719,1019,1021,721,720,1021,720,1020]}];var Si=document.querySelector("canvas"),zn=document.querySelector(".discord"),ys=matchMedia("(prefers-reduced-motion: reduce)"),lr=!1,Rl={x:0,y:0},ge={zoom:1,assembly:0,fly:0,hot:0};window.addEventListener("pointermove",s=>{Rl.x=s.clientX/innerWidth*2-1,Rl.y=1-s.clientY/innerHeight*2});zn.onpointermove=s=>{if(ys.matches||s.pointerType==="touch")return;let t=zn.getBoundingClientRect();Je.to(zn,{x:(s.clientX-t.left-t.width/2)*.12,y:(s.clientY-t.top-t.height/2)*.24,duration:.35,overwrite:!0})};zn.onpointerenter=()=>{Je.to(ge,{hot:1,duration:.45})};zn.onpointerleave=()=>{Je.to(zn,{x:0,y:0,duration:.5,overwrite:!0}),Je.to(ge,{hot:0,duration:.55})};document.querySelectorAll('a[href="https://discord.gg/arkuzo"]').forEach(s=>s.onclick=async t=>{if(t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||t.button||(t.preventDefault(),lr))return;lr=!0;let e=!ys.matches,n=e?Je.to(ge,{fly:1,duration:.58,ease:"power2.inOut"}):Promise.resolve();e&&Je.to("header,.title,.projects",{opacity:0,duration:.24,overwrite:"auto"});let i=fetch("https://discord.com/api/v10/invites/arkuzo",{credentials:"omit",referrerPolicy:"no-referrer"}).then(o=>o.status===404?zn.dataset.fallback:zn.href).catch(()=>zn.href),r=Promise.race([i,new Promise(o=>setTimeout(()=>o(zn.href),1650))]),[a]=await Promise.all([r,n]);location.assign(a)});window.onpageshow=s=>{!s.persisted||!lr||(lr=!1,Je.killTweensOf(ge),Object.assign(ge,{fly:0,zoom:1,assembly:0,hot:0}),Je.set("header,.title,.projects",{opacity:1}),Je.set(zn,{x:0,y:0}))};Si.addEventListener("webglcontextlost",()=>Si.style.opacity=0);Si.addEventListener("webglcontextrestored",()=>Si.style.opacity=1);var xi=new Y0({canvas:Si,antialias:!1,alpha:!0,powerPreference:"high-performance"}),Bu=new ns,yi=new Hs(-1,1,1,-1,.1,100);yi.position.z=10;var Cl=new Uint8Array(256*256),El=37;for(let s=0;s<Cl.length;s++)El=El*16807%2147483647,Cl[s]=El%256;var Zi=new Vs(Cl,256,256,Lr);Zi.wrapS=Zi.wrapT=Fs;Zi.magFilter=Zi.minFilter=Le;Zi.generateMipmaps=!0;Zi.minFilter=Dn;Zi.needsUpdate=!0;var vi={clock:{value:0},aspect:{value:1},center:{value:new Gt},radius:{value:1},sea:{value:.23},field:{value:Zi},hot:{value:0},drift:{value:new Gt}},_o=`
uniform float clock,aspect,radius,sea,hot;
uniform vec2 center,drift;
uniform sampler2D field;
float n(vec2 p){return texture2D(field,(p+.5)/256.).r;}
float fb(vec2 p){
 mat2 m=mat2(1.63,1.22,-1.22,1.63);
 float v=0.,a=.51;
 for(int i=0;i<4;i++){v+=a*n(p);p=m*p+13.2;a*=.5;}
 return v;
}
float sq(float a){return a*a;}
vec3 blue=vec3(.035,.31,1.);
`,zu=new ns,Il=new ze(1,1,{depthBuffer:!1,stencilBuffer:!1}),ku=new ns,go=new ze(1,1),Vu=new ie,vo=new je(new hi(2,2),new tn({uniforms:{image:{value:Il.texture},mark:{value:go.texture},bounds:{value:Vu},pixel:{value:new Gt}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D image,mark;
 uniform vec4 bounds;
 uniform vec2 pixel;
 varying vec2 v;
 void main(){
  vec4 bg=texture2D(image,v);
  vec2 uv=(v-bounds.xy)/bounds.zw;
  if(min(uv.x,uv.y)>0. && max(uv.x,uv.y)<1.){
   vec4 m=.25*(texture2D(mark,uv+pixel)+texture2D(mark,uv-pixel)
             +texture2D(mark,uv+vec2(pixel.x,-pixel.y))+texture2D(mark,uv+vec2(-pixel.x,pixel.y)));
   bg=vec4(bg.rgb*(1.-m.a)+m.rgb,1.);
  }
  gl_FragColor=bg;
 }`}));vo.renderOrder=-5;vo.frustumCulled=!1;Bu.add(vo);function Gu(s,t,e,n){let i=new je(s,new tn({uniforms:vi,vertexShader:t,fragmentShader:e,depthTest:!1,depthWrite:!1,side:fn}));i.frustumCulled=!1,i.renderOrder=n,zu.add(i)}Gu(new hi(2,2),`
varying vec2 v;
uniform float sea;
void main(){v=vec2(uv.x,mix(max(0.,sea-.012),1.,uv.y));gl_Position=vec4(v*2.-1.,0.,1.);}
`,_o+`
varying vec2 v;
void main(){
 vec2 p=vec2(v.x*aspect,v.y);
 vec2 q=(p-center)/radius;
 float t=clock;
 vec2 uv=p+.024*drift;
 vec3 c=vec3(.002,.006,.017);
 for(int i=0;i<2;i++){
  vec2 s=uv*(i==0?130.:240.)+vec2(.24*t,.08*t);
  float rnd=n(floor(s)*3.);
  c+=vec3(.7,.82,1.)*smoothstep(.963,1.,rnd)*exp(-dot(fract(s)-.5,fract(s)-.5)*95.)*(.65+.35*sin(t*1.6+rnd*425.));
 }
 float h=abs(v.y-sea),x=abs(q.x);
 float mist=fb(p*vec2(4.,8.)-vec2(t*.14,t*.06));
 float cloud=fb(p*vec2(9.,15.)+3.*mist-vec2(.24*t,0.));
 float glow=exp(-x*1.3);
 float nebula=fb(vec2(p.x*3.-p.y*2.,p.y*4.)+.18*t+2.6*mist);
 c+=vec3(.019,.12,.43)*glow*(.17+.77*cloud+hot*.2);
 c+=blue*pow(nebula,3.)*exp(-abs(q.x-q.y*.7)*.95)*1.15;
 c+=vec3(.26,.5,1.)*(.08+glow)*smoothstep(.19,.84,cloud)*exp(-h*(6.+10.*mist))*3.1;
 c+=vec3(.15,.43,1.)*(.25+glow)*exp(-h*32.)+vec3(.6,.81,1.)*(.25+glow*2.)*exp(-h*420.);
 c+=vec3(.66,.8,1.)*exp(-h*65.-x*3.);
 gl_FragColor=vec4(c,1.);
}`,-3);Gu(new hi(1,1,144,92),_o+`
varying vec2 grad;
varying vec3 world;
varying float depth;
void main(){
 float inv=mix(1.23,.003,uv.y);
 float z=1./inv;
 vec2 p=vec2((uv.x-.5)*aspect*z,z);
 float a=.008,h=0.;
 vec2 slope=vec2(0.);
 for(int i=0;i<5;i++){
  float f=6.7*pow(1.39,float(i));
  vec2 dir=vec2(sin(float(i)*2.4+.68),cos(float(i)*2.4+.68));
  // Attenuate waves smaller than the projected mesh cells.
  float span=f*(aspect/(144.*inv)+.0134/(inv*inv));
  float amp=a*(1.-smoothstep(.72,2.7,span));
  float wave=f*dot(p,dir)+sqrt(f*.32)*clock;
  h+=amp*(sin(wave)-.09*cos(2.*wave));
  slope+=amp*f*(cos(wave)+.18*sin(2.*wave))*dir;
  a*=.58;
 }
 grad=slope;world=vec3(p.x,h,p.y);depth=inv;
 gl_Position=vec4(uv.x*2.-1.,(sea-(sea-h)*inv)*2.-1.,0.,1.);
}`,_o+`
varying vec2 grad;
varying vec3 world;
varying float depth;
float ripples(vec2 p){
 vec2 a=p*vec2(6.6,14.4);
 float t=clock*.28;
 float h=n(a+vec2(t*.36,t*.91));
 h+=.52*n(a*2.15+vec2(-t*1.4,t*1.35)+h*.65);
 h+=.27*n(a*4.9-vec2(t*.6,t*1.85));

 return h;
}
void main(){
 vec2 p=world.xz;
 float footprint=max(length(dFdx(p)),length(dFdy(p)));
 float f=ripples(p),dx=ripples(p+vec2(.009,0.))-f,dz=ripples(p+vec2(0.,.009))-f;
 vec3 N=normalize(vec3(-grad.x,1.,-grad.y));
 if(N.y<0.)N=-N;
 N=normalize(N-vec3(dx*.48,0.,dz*.38)*(1.-smoothstep(.025,.16,footprint)));
 vec2 farUV=vec2(world.x*depth*84.,depth*390.-clock*.42);
 float chop=(n(farUV+clock*.14)-.5)+.57*(n(farUV*1.82-clock*.19)-.5);
 float distant=(1.-smoothstep(.15,.43,depth))*smoothstep(.0,.06,depth);
 N=normalize(N+vec3(chop*.22,0.,(n(farUV*vec2(.72,1.3)+chop)-.53)*.23)*distant);
 vec3 V=normalize(vec3(-p.x,sea-world.y,-p.y));
 vec3 R=reflect(-V,N);
 float x=(p.x*depth+aspect*.5-center.x)/radius;
 float ray=x+N.x*1.33+dx*.38;
 float crest=smoothstep(.002,.047,world.y);
 float streak=exp(-abs(ray)*4.);
 float fres=pow(1.-clamp(dot(N,V),0.,1.),4.);
 float band=exp(-abs(R.y-.31)*5.5);
 float glint=exp(-abs(R.y-.55)*21.);
 vec3 col=vec3(.004,.012,.027)+vec3(.027,.065,.15)*(fres+.4)*(.32+f);
 col+=vec3(.075,.24,.68)*glint*(.18+fres)*(.4+streak);
 col+=vec3(.15,.34,.98)*streak*(.32+band*1.3);
 col+=vec3(.87,.94,1.)*exp(-abs(ray)*11.)*(band*1.32+.08)*(.6+fres);
 col+=vec3(.23,.41,.83)*band*band*(.12+streak)*(.5+fres);
 col+=vec3(.035,.12,.27)*crest*(.1+fres+streak);
 col*=.24+.76*smoothstep(-.1,.22,R.y);
 col+=vec3(.12,.25,.58)*max(chop,0.)*distant;
 col+=vec3(.24,.48,.96)*exp(-depth*23.)*(.42+2.*exp(-abs(x)*1.7));
 col*=1.-.8*smoothstep(.12,.38,depth)*(1.-smoothstep(.68,.95,depth))*(1.-smoothstep(.85,1.1,aspect));
 col*=1.-.6*smoothstep(.78,1.05,depth);
 gl_FragColor=vec4(col,1.);
}`,-2);var Yi=new ai;ku.add(Yi);var o4=new tn({uniforms:vi,side:fn,vertexShader:`
varying vec3 norm,pos;
void main(){
 norm=normalMatrix*normal;pos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,fragmentShader:_o+`
varying vec3 norm,pos;
void main(){
 vec3 N=normalize(norm);
 if(N.z<0.)N=-N;
 vec2 p=pos.xy;
 float t=clock;
 vec3 R=reflect(normalize(vec3(.19*p,-1.)),N);
 // Long softbox reflections and thin rim lights on polished gunmetal.
 float a=R.y+.48*R.x+.055*sin(2.4*p.x+p.y+.35*t);
 float b=R.x-.47*R.y+.085*sin(t*.58);
 float edge=pow(max(0.,1.-abs(N.z)),.58);
 vec3 c=vec3(.015,.031,.065)+vec3(.14,.20,.32)*smoothstep(.0,.44,a);
 c+=vec3(.42,.64,1.)*exp(-abs(a-.26)*13.);
 c+=vec3(.77,.89,1.)*exp(-abs(a-.26)*60.);
 c+=vec3(.13,.31,.81)*exp(-abs(a+.065)*32.)*(.75+hot);
 c+=vec3(.32,.54,.99)*exp(-abs(a+.36)*21.);
 c+=vec3(.40,.54,.8)*exp(-abs(b+.18)*12.);
 c+=vec3(.68,.82,1.)*exp(-abs(b+.18)*58.);
 c+=edge*(vec3(.24,.38,.63)+vec3(.85,.91,1.)*pow(.5+.5*sin(a*10.+R.x*8.),3.));
 c+=vec3(.66,.8,1.)*pow(max(0.,dot(N,normalize(vec3(-.6,.72,.44)))),9.);
 c+=vec3(.29,.48,.96)*exp(-abs(p.y-p.x*.7+2.6*sin(.32*t))*11.)*(.31+hot);
 gl_FragColor=vec4(c,1.);
}`});for(let s of Nu){let t=new qn;t.setAttribute("position",new Ke(s.position,3)),t.setIndex(s.index),t.computeVertexNormals(),Yi.add(new je(t,o4))}var Bn,We,qi,Uu=0,Fu=0,Pl=1,xo=0,or=0,Ou=0;function Hu(){let s=Math.min(devicePixelRatio,1.5,Math.sqrt(105e4/(Bn*We)))*Pl;Il.setSize(Math.round(Bn*s),Math.round(We*s))}function Wu(){Bn=Si.clientWidth,We=Si.clientHeight,qi=Bn<=We,xi.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(26e5/(Bn*We)))),xi.setSize(Bn,We,!1),yi.left=-Bn/We,yi.right=Bn/We,yi.updateProjectionMatrix(),vi.aspect.value=Bn/We,Hu()}Wu();window.addEventListener("resize",Wu);ys.matches||(Je.from(ge,{zoom:4.2,duration:1.75,ease:"power3.out"}),Je.from(ge,{assembly:1,duration:1.98,ease:"power3.out"}),Je.from("h1,.discord,header,.projects a",{opacity:0,y:18,stagger:.09,duration:.72,delay:.47,ease:"power2.out"}));function l4(s){let t=Math.max(0,Math.min(.06,(s-Fu)/1e3));Fu=s,ys.matches||(Uu+=t);let e=Uu,n=Bn/We,i=ge.zoom,r=Math.min(qi?.17:.293,n*(qi?.37:.208)),a=n*(qi?.5:.716-.216*ge.fly),o=qi?.742-.058*ge.fly:.646+.044*ge.fly,l=vi.drift.value;l.lerp(ys.matches||lr?{x:0,y:0}:Rl,1-Math.exp(-t*4)),vi.clock.value=e,vi.hot.value=ge.hot*(1-ge.fly)+.6*ge.fly,vi.center.value.set(a+l.x*.012,o+l.y*.009),vi.radius.value=r*Math.min(2,i),vi.sea.value=(qi?.548:.36)-(i-1)*.27-(qi?.16:.032)*ge.fly,Yi.position.set(a*2-n+l.x*.044,o*2-1+r*(-.065+.033*Math.sin(e*1.17))+l.y*.033,0),Yi.scale.setScalar(r*1.13*i*(1+.11*ge.fly)),Yi.rotation.set(.11+.06*Math.sin(e*.72)-l.y*.2,-.23+.12*Math.sin(.82*e)+.34*l.x+.28*ge.hot*(1-ge.fly),.025*Math.sin(e*.53)),Yi.children.forEach((d,g)=>{let _=ge.assembly;d.position.set([1.7,1,-1.3][g]*_,[-1.3,.52,1.36][g]*_,0),d.rotation.y=(g-1.3)*_*2.8}),xi.setRenderTarget(Il),xi.render(zu,yi);let c=Math.min(2.8,1.98*r*i*(1+.11*ge.fly)+ge.assembly*1.35),h=Math.min(1280,Math.ceil(We*(qi?.49:.78)*xi.getPixelRatio()*2));go.width!==h&&go.setSize(h,h);let f=Yi.position.x*.5+n*.5,u=Yi.position.y*.5+.5;Vu.set((f-c*.5)/n,u-c*.5,c/n,c),vo.material.uniforms.pixel.value.setScalar(.25/h),yi.setViewOffset(Bn,We,(f-c*.5)*We,(1-u-c*.5)*We,c*We,c*We),xi.setRenderTarget(go),xi.render(ku,yi),yi.clearViewOffset(),xi.setRenderTarget(null),xi.render(Bu,yi),!ys.matches&&e>2&&!lr&&(or||(or=s),++xo>=45&&((s-or)/44>22&&Pl>.6&&(Pl*=.8,Hu()),xo=0,or=0))}var cr=!0,Xu=!0;new IntersectionObserver(([s])=>{Xu=s.isIntersecting,or=xo=0,cr=!0},{rootMargin:"-2px"}).observe(Si);document.addEventListener("visibilitychange",()=>{or=xo=0,cr=!0});window.addEventListener("resize",()=>cr=!0);Si.addEventListener("webglcontextrestored",()=>cr=!0);Je.ticker.add(()=>{let s=performance.now();document.hidden||!Xu||!cr&&(ys.matches||s-Ou<13)||(l4(s),Ou=s,cr=!1)});})();
