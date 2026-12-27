var e=1e3,t=1001,n=1002,r=1003,i=1006,a=1008,o=1009,s=1012,c=1014,l=1015,u=1016,d=1017,f=1018,p=1020,m=1023,h=1026,g=1027,_=1028,v=1029,y=1030,b=1031,x=1033,S=2300,C=2301,w=2302,T=2303,E=2400,D=2401,ee=2402,te=`srgb`,O=`srgb-linear`,ne=`linear`,k=`srgb`,A=7680,j=35048,re=2e3;function ie(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ae(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function M(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function oe(){let e=M(`canvas`);return e.style.display=`block`,e}var se={};function ce(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function le(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function N(...e){e=le(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function P(...e){e=le(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ue(...e){let t=e.join(` `);t in se||(se[t]=!0,N(...e))}function de(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var fe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},pe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},me=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),he=1234567,ge=Math.PI/180,_e=180/Math.PI;function ve(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(me[e&255]+me[e>>8&255]+me[e>>16&255]+me[e>>24&255]+`-`+me[t&255]+me[t>>8&255]+`-`+me[t>>16&15|64]+me[t>>24&255]+`-`+me[n&63|128]+me[n>>8&255]+`-`+me[n>>16&255]+me[n>>24&255]+me[r&255]+me[r>>8&255]+me[r>>16&255]+me[r>>24&255]).toLowerCase()}function F(e,t,n){return Math.max(t,Math.min(n,e))}function ye(e,t){return(e%t+t)%t}function be(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function xe(e,t,n){return e===t?0:(n-e)/(t-e)}function Se(e,t,n){return(1-n)*e+n*t}function Ce(e,t,n,r){return Se(e,t,1-Math.exp(-n*r))}function we(e,t=1){return t-Math.abs(ye(e,t*2)-t)}function Te(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Ee(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function De(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Oe(e,t){return e+Math.random()*(t-e)}function ke(e){return e*(.5-Math.random())}function Ae(e){e!==void 0&&(he=e);let t=he+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function je(e){return e*ge}function Me(e){return e*_e}function Ne(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Pe(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Fe(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ie(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:N(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Le(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Re(e,t){if(t.constructor===Float32Array)return e;let n=Le(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ze(e,t){if(t.constructor===Float32Array)return e;let n=Le(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Be={DEG2RAD:ge,RAD2DEG:_e,generateUUID:ve,clamp:F,euclideanModulo:ye,mapLinear:be,inverseLerp:xe,lerp:Se,damp:Ce,pingpong:we,smoothstep:Te,smootherstep:Ee,randInt:De,randFloat:Oe,randFloatSpread:ke,seededRandom:Ae,degToRad:je,radToDeg:Me,isPowerOfTwo:Ne,ceilPowerOfTwo:Pe,floorPowerOfTwo:Fe,setQuaternionFromProperEuler:Ie,normalize:ze,denormalize:Re},I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=F(this.x,e.x,t.x),this.y=F(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=F(this.x,e,t),this.y=F(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(F(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:N(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(F(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ue.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ue.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=F(this.x,e.x,t.x),this.y=F(this.y,e.y,t.y),this.z=F(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=F(this.x,e,t),this.y=F(this.y,e,t),this.z=F(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return He.copy(this).projectOnVector(e),this.sub(He)}reflect(e){return this.sub(He.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(F(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},He=new L,Ue=new Ve,R=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ue(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(We.makeScale(e,t)),this}rotate(e){return ue(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(We.makeRotation(-e)),this}translate(e,t){return ue(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(We.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},We=new R,z=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ge=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ke(){let e={enabled:!0,workingColorSpace:O,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Je(e.r),e.g=Je(e.g),e.b=Je(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ye(e.r),e.g=Ye(e.g),e.b=Ye(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ne:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[O]:{primaries:t,whitePoint:r,transfer:ne,toXYZ:z,fromXYZ:Ge,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:t,whitePoint:r,transfer:k,toXYZ:z,fromXYZ:Ge,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:te}}}),e}var qe=Ke();function Je(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ye(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Xe,Ze=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xe===void 0&&(Xe=M(`canvas`)),Xe.width=e.width,Xe.height=e.height;let t=Xe.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Xe}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=M(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Je(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Je(t[e]/255)*255):t[e]=Je(t[e]);return{data:t,width:e.width,height:e.height}}return N(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Qe=0,$e=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qe++}),this.uuid=ve(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(et(r[t].image)):e.push(et(r[t]))}else e=et(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ze.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(N(`Texture: Unable to serialize Texture.`),{})}var tt=0,nt=new L,rt=class r extends pe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,s=t,c=t,l=i,u=a,d=m,f=o,p=r.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tt++}),this.uuid=ve(),this.name=``,this.source=new $e(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nt).x}get height(){return this.source.getSize(nt).y}get depth(){return this.source.getSize(nt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){N(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rt.DEFAULT_IMAGE=null,rt.DEFAULT_MAPPING=300,rt.DEFAULT_ANISOTROPY=1;var it=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=F(this.x,e.x,t.x),this.y=F(this.y,e.y,t.y),this.z=F(this.z,e.z,t.z),this.w=F(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=F(this.x,e,t),this.y=F(this.y,e,t),this.z=F(this.z,e,t),this.w=F(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},at=class extends pe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new $e(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ot=class extends at{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},st=class extends rt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ct=class extends rt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},B=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lt.setFromMatrixColumn(e,0).length(),i=1/lt.setFromMatrixColumn(e,1).length(),a=1/lt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dt,e,ft)}lookAt(e,t,n){let r=this.elements;return ht.subVectors(e,t),ht.lengthSq()===0&&(ht.z=1),ht.normalize(),pt.crossVectors(n,ht),pt.lengthSq()===0&&(Math.abs(n.z)===1?ht.x+=1e-4:ht.z+=1e-4,ht.normalize(),pt.crossVectors(n,ht)),pt.normalize(),mt.crossVectors(ht,pt),r[0]=pt.x,r[4]=mt.x,r[8]=ht.x,r[1]=pt.y,r[5]=mt.y,r[9]=ht.y,r[2]=pt.z,r[6]=mt.z,r[10]=ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],te=r[2],O=r[6],ne=r[10],k=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*te+c*A,i[4]=a*S+o*E+s*O+c*j,i[8]=a*C+o*D+s*ne+c*re,i[12]=a*w+o*ee+s*k+c*ie,i[1]=l*x+u*T+d*te+f*A,i[5]=l*S+u*E+d*O+f*j,i[9]=l*C+u*D+d*ne+f*re,i[13]=l*w+u*ee+d*k+f*ie,i[2]=p*x+m*T+h*te+g*A,i[6]=p*S+m*E+h*O+g*j,i[10]=p*C+m*D+h*ne+g*re,i[14]=p*w+m*ee+h*k+g*ie,i[3]=_*x+v*T+y*te+b*A,i[7]=_*S+v*E+y*O+b*j,i[11]=_*C+v*D+y*ne+b*re,i[15]=_*w+v*ee+y*k+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,te=_*ee-v*D+y*E+b*T-x*w+S*C;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/te;return e[0]=(o*ee-s*D+c*E)*O,e[1]=(r*D-n*ee-i*E)*O,e[2]=(m*S-h*x+g*b)*O,e[3]=(d*x-u*S-f*b)*O,e[4]=(s*T-a*ee-c*w)*O,e[5]=(t*ee-r*T+i*w)*O,e[6]=(h*y-p*S-g*v)*O,e[7]=(l*S-d*y+f*v)*O,e[8]=(a*D-o*T+c*C)*O,e[9]=(n*T-t*D-i*C)*O,e[10]=(p*x-m*y+g*_)*O,e[11]=(u*y-l*x-f*_)*O,e[12]=(o*w-a*E-s*C)*O,e[13]=(t*E-n*w+r*C)*O,e[14]=(m*v-p*b-h*_)*O,e[15]=(l*b-u*v+d*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lt.set(r[0],r[1],r[2]).length(),o=lt.set(r[4],r[5],r[6]).length(),s=lt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ut.copy(this);let c=1/a,l=1/o,u=1/s;return ut.elements[0]*=c,ut.elements[1]*=c,ut.elements[2]*=c,ut.elements[4]*=l,ut.elements[5]*=l,ut.elements[6]*=l,ut.elements[8]*=u,ut.elements[9]*=u,ut.elements[10]*=u,t.setFromRotationMatrix(ut),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=re,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=re,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lt=new L,ut=new B,dt=new L(0,0,0),ft=new L(1,1,1),pt=new L,mt=new L,ht=new L,gt=new B,_t=new Ve,vt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(F(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-F(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(F(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-F(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(F(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-F(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:N(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _t.setFromEuler(this),this.setFromQuaternion(_t,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vt.DEFAULT_ORDER=`XYZ`;var yt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},bt=0,xt=new L,St=new Ve,Ct=new B,wt=new L,Tt=new L,Et=new L,Dt=new Ve,Ot=new L(1,0,0),kt=new L(0,1,0),At=new L(0,0,1),jt={type:`added`},Mt={type:`removed`},Nt={type:`childadded`,child:null},Pt={type:`childremoved`,child:null},Ft=class e extends pe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bt++}),this.uuid=ve(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new vt,r=new Ve,i=new L(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new B},normalMatrix:{value:new R}}),this.matrix=new B,this.matrixWorld=new B,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return St.setFromAxisAngle(e,t),this.quaternion.multiply(St),this}rotateOnWorldAxis(e,t){return St.setFromAxisAngle(e,t),this.quaternion.premultiply(St),this}rotateX(e){return this.rotateOnAxis(Ot,e)}rotateY(e){return this.rotateOnAxis(kt,e)}rotateZ(e){return this.rotateOnAxis(At,e)}translateOnAxis(e,t){return xt.copy(e).applyQuaternion(this.quaternion),this.position.add(xt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ot,e)}translateY(e){return this.translateOnAxis(kt,e)}translateZ(e){return this.translateOnAxis(At,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ct.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wt.copy(e):wt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ct.lookAt(Tt,wt,this.up):Ct.lookAt(wt,Tt,this.up),this.quaternion.setFromRotationMatrix(Ct),r&&(Ct.extractRotation(r.matrixWorld),St.setFromRotationMatrix(Ct),this.quaternion.premultiply(St.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(P(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jt),Nt.child=e,this.dispatchEvent(Nt),Nt.child=null):P(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mt),Pt.child=e,this.dispatchEvent(Pt),Pt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ct.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ct.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ct),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jt),Nt.child=e,this.dispatchEvent(Nt),Nt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tt,e,Et),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tt,Dt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Ft.DEFAULT_UP=new L(0,1,0),Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=class extends Ft{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Lt={type:`move`},Rt=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lt)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zt={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bt={h:0,s:0,l:0},Vt={h:0,s:0,l:0};function Ht(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=te){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=qe.workingColorSpace){if(e=ye(e,1),t=F(t,0,1),n=F(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ht(i,r,e+1/3),this.g=Ht(i,r,e),this.b=Ht(i,r,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=te){function n(t){t!==void 0&&parseFloat(t)<1&&N(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:N(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);N(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=te){let n=zt[e.toLowerCase()];return n===void 0?N(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Je(e.r),this.g=Je(e.g),this.b=Je(e.b),this}copyLinearToSRGB(e){return this.r=Ye(e.r),this.g=Ye(e.g),this.b=Ye(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=te){return qe.workingToColorSpace(Ut.copy(this),e),Math.round(F(Ut.r*255,0,255))*65536+Math.round(F(Ut.g*255,0,255))*256+Math.round(F(Ut.b*255,0,255))}getHexString(e=te){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,r=Ut.g,i=Ut.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=te){qe.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,r=Ut.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Bt),this.setHSL(Bt.h+e,Bt.s+t,Bt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bt),e.getHSL(Vt);let n=Se(Bt.h,Vt.h,t),r=Se(Bt.s,Vt.s,t),i=Se(Bt.l,Vt.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new V;V.NAMES=zt;var Wt=class extends Ft{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vt,this.environmentIntensity=1,this.environmentRotation=new vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gt=new L,Kt=new L,qt=new L,Jt=new L,Yt=new L,Xt=new L,Zt=new L,Qt=new L,$t=new L,en=new L,tn=new it,nn=new it,rn=new it,an=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Gt.subVectors(e,t),r.cross(Gt);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Gt.subVectors(r,t),Kt.subVectors(n,t),qt.subVectors(e,t);let a=Gt.dot(Gt),o=Gt.dot(Kt),s=Gt.dot(qt),c=Kt.dot(Kt),l=Kt.dot(qt),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Jt)!==null&&Jt.x>=0&&Jt.y>=0&&Jt.x+Jt.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Jt)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Jt.x),s.addScaledVector(a,Jt.y),s.addScaledVector(o,Jt.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return tn.setScalar(0),nn.setScalar(0),rn.setScalar(0),tn.fromBufferAttribute(e,t),nn.fromBufferAttribute(e,n),rn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tn,i.x),a.addScaledVector(nn,i.y),a.addScaledVector(rn,i.z),a}static isFrontFacing(e,t,n,r){return Gt.subVectors(n,t),Kt.subVectors(e,t),Gt.cross(Kt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gt.subVectors(this.c,this.b),Kt.subVectors(this.a,this.b),Gt.cross(Kt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Yt.subVectors(r,n),Xt.subVectors(i,n),Qt.subVectors(e,n);let s=Yt.dot(Qt),c=Xt.dot(Qt);if(s<=0&&c<=0)return t.copy(n);$t.subVectors(e,r);let l=Yt.dot($t),u=Xt.dot($t);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Yt,a);en.subVectors(e,i);let f=Yt.dot(en),p=Xt.dot(en);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Xt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Zt.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Zt,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Yt,a).addScaledVector(Xt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},on=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,cn):cn.fromBufferAttribute(r,t),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ln.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ln.copy(e.boundingBox)),ln.applyMatrix4(e.matrixWorld),this.union(ln)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gn),_n.subVectors(this.max,gn),un.subVectors(e.a,gn),dn.subVectors(e.b,gn),fn.subVectors(e.c,gn),pn.subVectors(dn,un),mn.subVectors(fn,dn),hn.subVectors(un,fn);let t=[0,-pn.z,pn.y,0,-mn.z,mn.y,0,-hn.z,hn.y,pn.z,0,-pn.x,mn.z,0,-mn.x,hn.z,0,-hn.x,-pn.y,pn.x,0,-mn.y,mn.x,0,-hn.y,hn.x,0];return!bn(t,un,dn,fn,_n)||(t=[1,0,0,0,1,0,0,0,1],!bn(t,un,dn,fn,_n))?!1:(vn.crossVectors(pn,mn),t=[vn.x,vn.y,vn.z],bn(t,un,dn,fn,_n))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sn=[new L,new L,new L,new L,new L,new L,new L,new L],cn=new L,ln=new on,un=new L,dn=new L,fn=new L,pn=new L,mn=new L,hn=new L,gn=new L,_n=new L,vn=new L,yn=new L;function bn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){yn.fromArray(e,a);let o=i.x*Math.abs(yn.x)+i.y*Math.abs(yn.y)+i.z*Math.abs(yn.z),s=t.dot(yn),c=n.dot(yn),l=r.dot(yn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xn=new L,Sn=new I,Cn=0,wn=class extends pe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=l,this.version=0,this._normalizationScale=e===void 0?void 0:Le(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXY(t,Sn.x,Sn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Re(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ze(e,this.array):Math.round(e*t)}},Tn=class extends wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},En=class extends wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Dn=class extends wn{constructor(e,t,n){super(new Float32Array(e),t,n)}},On=new on,kn=new L,An=new L,jn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?On.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kn.subVectors(e,this.center);let t=kn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(kn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(An.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kn.copy(e.center).add(An)),this.expandByPoint(kn.copy(e.center).sub(An))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mn=0,Nn=new B,Pn=new Ft,Fn=new L,In=new on,Ln=new on,Rn=new L,zn=class e extends pe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mn++}),this.uuid=ve(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ie(e)?En:Tn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return Pn.lookAt(e),Pn.updateMatrix(),this.applyMatrix4(Pn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fn).negate(),this.translate(Fn.x,Fn.y,Fn.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Dn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&N(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];In.setFromBufferAttribute(n),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&P(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ln.setFromBufferAttribute(n),this.morphTargetsRelative?(Rn.addVectors(In.min,Ln.min),In.expandByPoint(Rn),Rn.addVectors(In.max,Ln.max),In.expandByPoint(Rn)):(In.expandByPoint(Ln.min),In.expandByPoint(Ln.max))}In.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Rn.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Rn));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Rn.fromBufferAttribute(a,t),o&&(Fn.fromBufferAttribute(e,t),Rn.add(Fn)),r=Math.max(r,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&P(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){P(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wn(a,r,i)}if(this.index===null)return N(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Bn=new L,Vn=new L,Hn=new R,Un=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Bn.subVectors(n,t).cross(Vn.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Bn),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hn.getNormalMatrix(e),r=this.coplanarPoint(Bn).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wn=0,Gn=class extends pe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wn++}),this.uuid=ve(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=A,this.stencilZFail=A,this.stencilZPass=A,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){N(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Un().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Kn=new L,qn=new L,Jn=new L,Yn=new L,Xn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){qn.copy(e).add(t).multiplyScalar(.5),Jn.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(qn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Jn),o=Yn.dot(this.direction),s=-Yn.dot(Jn),c=Yn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(qn).addScaledVector(Jn,d),f}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),r=Kn.dot(Kn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,te,O,ne,k,A;if(y>=b&&y>=x?(w=s,D=u,O=p,A=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,te=h,ne=_,k=v):(S=l,C=c,T=f,E=d,ee=h,te=m,ne=v,k=_)):b>=x?(w=c,D=d,O=m,A=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,te=p,ne=v,k=g):(S=s,C=l,T=u,E=f,ee=p,te=h,ne=g,k=v)):(w=l,D=f,O=h,A=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,te=m,ne=g,k=_):(S=c,C=s,T=d,E=u,ee=m,te=p,ne=_,k=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=ee-j*O,se=te-re*O,ce=ne-j*A,le=k-re*A,N=ce*se-le*oe,P=ae*le-M*ce,ue=oe*M-se*ae;if(r){if(N<0||P<0||ue<0)return null}else if((N<0||P<0||ue<0)&&(N>0||P>0||ue>0))return null;let de=N+P+ue;if(de===0)return null;let fe=ie*(N*D+P*O+ue*A);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qn=new B,$n=new Xn,er=new jn,tr=new L,nr=new L,rr=new L,ir=new L,ar=new L,or=new L,sr=new L,cr=new L,lr=class extends Ft{constructor(e=new zn,t=new Zn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){or.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ar.fromBufferAttribute(s,e),a?or.addScaledVector(ar,r):or.addScaledVector(ar.sub(t),r))}t.add(or)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(i),$n.copy(e.ray).recast(e.near),er.containsPoint($n.origin)===!1&&($n.intersectSphere(er,tr)===null||$n.origin.distanceToSquared(tr)>(e.far-e.near)**2)||(Qn.copy(i).invert(),$n.copy(e.ray).applyMatrix4(Qn),(n.boundingBox===null||$n.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=dr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=dr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=dr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=dr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ur(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;cr.copy(s),cr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(cr);return l<n.near||l>n.far?null:{distance:l,point:cr.clone(),object:e}}function dr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,nr),e.getVertexPosition(c,rr),e.getVertexPosition(l,ir);let u=ur(e,t,n,r,nr,rr,ir,sr);if(u){let e=new L;an.getBarycoord(sr,nr,rr,ir,e),i&&(u.uv=an.getInterpolatedAttribute(i,s,c,l,e,new I)),a&&(u.uv1=an.getInterpolatedAttribute(a,s,c,l,e,new I)),o&&(u.normal=an.getInterpolatedAttribute(o,s,c,l,e,new L),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new L,materialIndex:0};an.getNormal(nr,rr,ir,t.normal),u.face=t,u.barycoord=e}return u}var fr=new it,pr=new it,mr=new it,hr=new it,gr=new B,_r=new L,vr=new jn,yr=new B,br=new Xn,xr=class extends lr{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new B,this.bindMatrixInverse=new B,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_r),this.boundingBox.expandByPoint(_r)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_r),this.boundingSphere.expandByPoint(_r)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(r),e.ray.intersectsSphere(vr)!==!1&&(yr.copy(r).invert(),br.copy(e.ray).applyMatrix4(yr),(this.boundingBox===null||br.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,br)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():N(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;pr.fromBufferAttribute(r.attributes.skinIndex,e),mr.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(fr.copy(t),t.set(0,0,0,0)):(fr.set(t.x,t.y,t.z,1),t.set(0,0,0)),fr.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=mr.getComponent(e);if(r!==0){let i=pr.getComponent(e);gr.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(hr.copy(fr).applyMatrix4(gr),r)}}return t.isVector4&&(t.w=fr.w),t.applyMatrix4(this.bindMatrixInverse)}},Sr=class extends Ft{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Cr=class extends rt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wr=new B,Tr=new B,Er=class e{constructor(e=[],t=[]){this.uuid=ve(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){N(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new B)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new B;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Tr;wr.multiplyMatrices(i,t[r]),wr.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cr(t,e,e,m,l);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(N(`Skeleton: No bone found with UUID:`,r),i=new Sr),this.bones.push(i),this.boneInverses.push(new B().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Dr=class extends wn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new B,kr=new B,Ar=[],jr=new on,Mr=new B,Nr=new lr,Pr=new jn,Fr=class extends lr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Mr)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),jr.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(jr)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Pr.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Or),kr.multiplyMatrices(n,Or),Nr.matrixWorld=kr,Nr.raycast(e,Ar);for(let e=0,n=Ar.length;e<n;e++){let n=Ar[e];n.instanceId=i,n.object=this,t.push(n)}Ar.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(r*this.count),r,this.count,_,l));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ir=new jn,Lr=new I(.5,.5),Rr=new L,zr=class{constructor(e=new Un,t=new Un,n=new Un,r=new Un,i=new Un,a=new Un){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=re,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(e){return Ir.center.set(0,0,0),Ir.radius=.7071067811865476+Lr.distanceTo(e.center),Ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Rr.x=r.normal.x>0?e.max.x:e.min.x,Rr.y=r.normal.y>0?e.max.y:e.min.y,Rr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Br=new B,Vr=class e{constructor(){this.coordinateSystem=re,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Br.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new zr),n[e].setFromProjectionMatrix(Br,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new zr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Hr=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur=new B,Wr=new Xn,Gr=new jn,Kr=new L,qr=class extends Ft{constructor(e=new zn,t=new Hr){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Gr.radius+=i,e.ray.intersectsSphere(Gr)===!1)return;Ur.copy(r).invert(),Wr.copy(e.ray).applyMatrix4(Ur);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Kr.fromBufferAttribute(l,n),Jr(Kr,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Kr.fromBufferAttribute(l,a),Jr(Kr,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Jr(e,t,n,r,i,a,o){let s=Wr.distanceSqToPoint(e);if(s<n){let n=new L;Wr.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yr=class extends rt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xr=class extends rt{constructor(e,t,n=c,i,a,o,s=r,l=r,u,d=h,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $e(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zr=class extends Xr{constructor(e,t=c,n=301,i,a,o=r,s=r,l,u=h){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$r=class e extends zn{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Dn(c,3)),this.setAttribute(`normal`,new Dn(l,3)),this.setAttribute(`uv`,new Dn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ei=class e extends zn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new L,l=new I;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Dn(a,3)),this.setAttribute(`normal`,new Dn(o,3)),this.setAttribute(`uv`,new Dn(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ti=class e extends zn{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Dn(u,3)),this.setAttribute(`normal`,new Dn(d,3)),this.setAttribute(`uv`,new Dn(f,2));function _(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ni=class e extends zn{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Dn(p,3)),this.setAttribute(`normal`,new Dn(m,3)),this.setAttribute(`uv`,new Dn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ri=class e extends zn{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new L,p=new I;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Dn(s,3)),this.setAttribute(`normal`,new Dn(c,3)),this.setAttribute(`uv`,new Dn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ii=class e extends zn{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Dn(p,3)),this.setAttribute(`normal`,new Dn(m,3)),this.setAttribute(`uv`,new Dn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ai(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(si(i))i.isRenderTargetTexture?(N(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(si(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function oi(e){let t={};for(let n=0;n<e.length;n++){let r=ai(e[n]);for(let e in r)t[e]=r[e]}return t}function si(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ci(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function li(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var ui={clone:ai,merge:oi},di=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=di,this.fragmentShader=fi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ai(e.uniforms),this.uniformsGroups=ci(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new it().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new B().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mi=class extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hi=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gi=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_i=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yi(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var bi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xi=class extends bi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:E,endingEnd:E}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case D:i=e,o=2*t-n;break;case ee:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case D:a=e,s=2*n-t;break;case ee:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Si=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ci=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wi=class extends bi{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Di(n,t,g,y,r);i[p]=Ti(x,o,_,b,m)}return i}};function Ti(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ei(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Di(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ti(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ei(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Oi=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vi(t,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vi(e.times,Array),values:vi(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yi(e.settings)&&(n.settings={inTangents:vi(e.settings.inTangents,Array),outTangents:vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ci(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Si(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case S:t=this.InterpolantFactoryMethodDiscrete;break;case C:t=this.InterpolantFactoryMethodLinear;break;case w:t=this.InterpolantFactoryMethodSmooth;break;case T:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return N(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return S;case this.InterpolantFactoryMethodLinear:return C;case this.InterpolantFactoryMethodSmooth:return w;case this.InterpolantFactoryMethodBezier:return T}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yi(this.settings)&&(ki(this.settings.inTangents,e),ki(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yi(this.settings)&&(Ai(this.settings.inTangents,e),Ai(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(P(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(P(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){P(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){P(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ae(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){P(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===w,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,yi(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ki(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ai(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Oi.prototype.ValueTypeName=``,Oi.prototype.TimeBufferType=Float32Array,Oi.prototype.ValueBufferType=Float32Array,Oi.prototype.DefaultInterpolation=C;var ji=class extends Oi{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName=`bool`,ji.prototype.ValueBufferType=Array,ji.prototype.DefaultInterpolation=S,ji.prototype.InterpolantFactoryMethodLinear=void 0,ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}};Mi.prototype.ValueTypeName=`color`;var Ni=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}};Ni.prototype.ValueTypeName=`number`;var Pi=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ve.slerpFlat(i,0,a,c-o,a,c,s);return i}},Fi=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Pi(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName=`quaternion`,Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Oi{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName=`string`,Ii.prototype.ValueBufferType=Array,Ii.prototype.DefaultInterpolation=S,Ii.prototype.InterpolantFactoryMethodLinear=void 0,Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}};Li.prototype.ValueTypeName=`vector`;var Ri=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zi=class extends Ri{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bi=new B,Vi=new L,Hi=new L,Ui=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=o,this.map=null,this.mapPass=null,this.matrix=new B,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vi.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vi),Hi.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hi),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Bi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bi,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Bi)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wi=new L,Gi=new Ve,Ki=new L,qi=class extends Ft{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new B,this.projectionMatrix=new B,this.projectionMatrixInverse=new B,this.coordinateSystem=re,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wi,Gi,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wi,Gi,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wi,Gi,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wi,Gi,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new L,Yi=new I,Xi=new I,Zi=class extends qi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_e*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ge*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _e*2*Math.atan(Math.tan(ge*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Yi,Xi),t.subVectors(Xi,Yi)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ge*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qi=class extends Ui{constructor(){super(new Zi(90,1,.5,500)),this.isPointLightShadow=!0}},$i=class extends Ri{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Qi}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ea=class extends qi{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ta=class extends Ui{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends Ri{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new ta}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ra=class extends zn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ia=-90,aa=1,oa=class extends Ft{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zi(ia,aa,e,t);r.layers=this.layers,this.add(r);let i=new Zi(ia,aa,e,t);i.layers=this.layers,this.add(i);let a=new Zi(ia,aa,e,t);a.layers=this.layers,this.add(a);let o=new Zi(ia,aa,e,t);o.layers=this.layers,this.add(o);let s=new Zi(ia,aa,e,t);s.layers=this.layers,this.add(s);let c=new Zi(ia,aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sa=class extends Zi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ca=`\\[\\]\\.:\\/`,la=RegExp(`[\\[\\]\\.:\\/]`,`g`),ua=`[^\\[\\]\\.:\\/]`,da=`[^`+ca.replace(`\\.`,``)+`]`,fa=`((?:WC+[\\/:])*)`.replace(`WC`,ua),pa=`(WCOD+)?`.replace(`WCOD`,da),ma=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ua),ha=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ua),ga=RegExp(`^`+fa+pa+ma+ha+`$`),_a=[`material`,`materials`,`bones`,`map`],va=class{constructor(e,t,n){let r=n||ya.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ya=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(la,``)}static parseTrackName(e){let t=ga.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_a.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){N(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){P(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){P(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){P(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){P(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){P(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;P(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ya.Composite=va,ya.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ya.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ya.prototype.GetterByBindingType=[ya.prototype._getValue_direct,ya.prototype._getValue_array,ya.prototype._getValue_arrayElement,ya.prototype._getValue_toArray],ya.prototype.SetterByBindingTypeAndVersioning=[[ya.prototype._setValue_direct,ya.prototype._setValue_direct_setNeedsUpdate,ya.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ya.prototype._setValue_array,ya.prototype._setValue_array_setNeedsUpdate,ya.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ya.prototype._setValue_arrayElement,ya.prototype._setValue_arrayElement_setNeedsUpdate,ya.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ya.prototype._setValue_fromArray,ya.prototype._setValue_fromArray_setNeedsUpdate,ya.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function ba(e,t,n,r){let i=xa(r);switch(n){case 1021:return e*t;case _:return e*t/i.components*i.byteLength;case v:return e*t/i.components*i.byteLength;case y:return e*t*2/i.components*i.byteLength;case b:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case m:return e*t*4/i.components*i.byteLength;case x:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xa(e){switch(e){case o:case 1010:return{byteLength:1,components:1};case s:case 1011:case u:return{byteLength:2,components:1};case d:case f:return{byteLength:2,components:4};case c:case 1013:case l:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?N(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Sa(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ca(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var H={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`},U={common:{diffuse:{value:new V(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new V(16777215)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},wa={basic:{uniforms:oi([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:H.meshbasic_vert,fragmentShader:H.meshbasic_frag},lambert:{uniforms:oi([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:H.meshlambert_vert,fragmentShader:H.meshlambert_frag},phong:{uniforms:oi([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:H.meshphong_vert,fragmentShader:H.meshphong_frag},standard:{uniforms:oi([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},toon:{uniforms:oi([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:H.meshtoon_vert,fragmentShader:H.meshtoon_frag},matcap:{uniforms:oi([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:H.meshmatcap_vert,fragmentShader:H.meshmatcap_frag},points:{uniforms:oi([U.points,U.fog]),vertexShader:H.points_vert,fragmentShader:H.points_frag},dashed:{uniforms:oi([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H.linedashed_vert,fragmentShader:H.linedashed_frag},depth:{uniforms:oi([U.common,U.displacementmap]),vertexShader:H.depth_vert,fragmentShader:H.depth_frag},normal:{uniforms:oi([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:H.meshnormal_vert,fragmentShader:H.meshnormal_frag},sprite:{uniforms:oi([U.sprite,U.fog]),vertexShader:H.sprite_vert,fragmentShader:H.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H.background_vert,fragmentShader:H.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:H.backgroundCube_vert,fragmentShader:H.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H.cube_vert,fragmentShader:H.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H.equirect_vert,fragmentShader:H.equirect_frag},distance:{uniforms:oi([U.common,U.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:H.distance_vert,fragmentShader:H.distance_frag},shadow:{uniforms:oi([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:H.shadow_vert,fragmentShader:H.shadow_frag}};wa.physical={uniforms:oi([wa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag};var Ta={r:0,b:0,g:0},Ea=new B,Da=new R;Da.set(-1,0,0,0,1,0,0,0,1);function Oa(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new lr(new $r(1,1,1),new pi({name:`BackgroundCubeMaterial`,uniforms:ai(wa.backgroundCube.uniforms),vertexShader:wa.backgroundCube.vertexShader,fragmentShader:wa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ea.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Da),l.material.toneMapped=qe.getTransfer(i.colorSpace)!==k,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new lr(new ni(2,2),new pi({name:`BackgroundMaterial`,uniforms:ai(wa.background.uniforms),vertexShader:wa.background.vertexShader,fragmentShader:wa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=qe.getTransfer(i.colorSpace)!==k,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ta,li(e)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ka(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Aa(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ja(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(N(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&N(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&N(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ma(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Un,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Na=class extends ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $r(5,5,5),a=new pi({name:`CubemapFromEquirect`,uniforms:ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new lr(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=i),new oa(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pa=256,Fa=3,Ia=20,La=256,Ra=16,za=3,Ba=new L,Va=new V,Ha=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oa(1,10,null),this._boxMesh=new lr(new $r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ba}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Va));let h=new oa(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ya(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ja(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pa,Fe(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Pa:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ua(e,!1,!1),n=Math.log2(e)-Fa;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ua(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ya()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ja()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ga(),this._integrationMaterial=Ka());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ra);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-za)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(La*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qa());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ua(e,t,n){return new Na(e,{minFilter:a,generateMipmaps:t,type:u,colorSpace:O,depthBuffer:n})}function Wa(e,t,n){return new pi({name:e,uniforms:t,vertexShader:H.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ga(){return Wa(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${La}u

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
	`)}function Ka(){return Wa(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ra}},`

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
	`)}function qa(){return Wa(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ia}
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
	`)}function Ja(){return Wa(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ya(){return Wa(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xa(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Na(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ha(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ha(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Za(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ue(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Qa(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?En:Tn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function $a(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function eo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:P(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function to(e,t,n){let r=new WeakMap,i=new it;function a(a,o,s){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new st(g,m,h,d);_.type=l,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],l=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(l,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=l.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new I(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:a}}function no(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ro={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function io(e,t,n,r,i,a){let o=new ot(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,d=new zn;d.setAttribute(`position`,new Dn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new Dn([0,2,0,0,2,0],2));let f=new mi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new lr(d,f),h=new ea(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new ot(t,n,{type:u,depthBuffer:!1,stencilBuffer:!1}),c=new ot(t,n,{type:u,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Xr(t,n),a===!0&&(l.format=g,l.type=p)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=b,y=!0;let n=o,r=s;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,f.defines={},qe.getTransfer(_)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=ro[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(x),e.render(m,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var ao=new rt,oo=new Xr(1,1),so=new Zr(1),co=new st,lo=new ct,uo=new Yr,fo=[],po=[],mo=new Float32Array(16),ho=new Float32Array(9),go=new Float32Array(4);function _o(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fo[i];if(a===void 0&&(a=new Float32Array(i),fo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bo(e,t){let n=po[t];n===void 0&&(n=new Int32Array(t),po[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function So(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vo(n,t))return;e.uniform2fv(this.addr,t),yo(n,t)}}function Co(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vo(n,t))return;e.uniform3fv(this.addr,t),yo(n,t)}}function wo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vo(n,t))return;e.uniform4fv(this.addr,t),yo(n,t)}}function To(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yo(n,t)}else{if(vo(n,r))return;go.set(r),e.uniformMatrix2fv(this.addr,!1,go),yo(n,r)}}function Eo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yo(n,t)}else{if(vo(n,r))return;ho.set(r),e.uniformMatrix3fv(this.addr,!1,ho),yo(n,r)}}function Do(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yo(n,t)}else{if(vo(n,r))return;mo.set(r),e.uniformMatrix4fv(this.addr,!1,mo),yo(n,r)}}function Oo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ko(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vo(n,t))return;e.uniform2iv(this.addr,t),yo(n,t)}}function Ao(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vo(n,t))return;e.uniform3iv(this.addr,t),yo(n,t)}}function jo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vo(n,t))return;e.uniform4iv(this.addr,t),yo(n,t)}}function Mo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function No(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vo(n,t))return;e.uniform2uiv(this.addr,t),yo(n,t)}}function Po(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vo(n,t))return;e.uniform3uiv(this.addr,t),yo(n,t)}}function Fo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vo(n,t))return;e.uniform4uiv(this.addr,t),yo(n,t)}}function Io(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Lo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Io(oo):ao,n.setTexture2D(t||a,i)}function Ro(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lo,i)}function zo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Io(so):uo,n.setTextureCube(t||a,i)}function Bo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||co,i)}function Vo(e){switch(e){case 5126:return xo;case 35664:return So;case 35665:return Co;case 35666:return wo;case 35674:return To;case 35675:return Eo;case 35676:return Do;case 5124:case 35670:return Oo;case 35667:case 35671:return ko;case 35668:case 35672:return Ao;case 35669:case 35673:return jo;case 5125:return Mo;case 36294:return No;case 36295:return Po;case 36296:return Fo;case 35678:case 36198:case 36298:case 36306:case 35682:return Lo;case 35679:case 36299:case 36307:return Ro;case 35680:case 36300:case 36308:case 36293:return zo;case 36289:case 36303:case 36311:case 36292:return Bo}}function Ho(e,t){e.uniform1fv(this.addr,t)}function Uo(e,t){let n=_o(t,this.size,2);e.uniform2fv(this.addr,n)}function Wo(e,t){let n=_o(t,this.size,3);e.uniform3fv(this.addr,n)}function Go(e,t){let n=_o(t,this.size,4);e.uniform4fv(this.addr,n)}function Ko(e,t){let n=_o(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function qo(e,t){let n=_o(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Jo(e,t){let n=_o(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Yo(e,t){e.uniform1iv(this.addr,t)}function Xo(e,t){e.uniform2iv(this.addr,t)}function Zo(e,t){e.uniform3iv(this.addr,t)}function Qo(e,t){e.uniform4iv(this.addr,t)}function $o(e,t){e.uniform1uiv(this.addr,t)}function es(e,t){e.uniform2uiv(this.addr,t)}function ts(e,t){e.uniform3uiv(this.addr,t)}function ns(e,t){e.uniform4uiv(this.addr,t)}function rs(e,t,n){let r=this.cache,i=t.length,a=bo(n,i);vo(r,a)||(e.uniform1iv(this.addr,a),yo(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Io(oo):ao;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function is(e,t,n){let r=this.cache,i=t.length,a=bo(n,i);vo(r,a)||(e.uniform1iv(this.addr,a),yo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lo,a[e])}function as(e,t,n){let r=this.cache,i=t.length,a=bo(n,i);vo(r,a)||(e.uniform1iv(this.addr,a),yo(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Io(so):uo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function os(e,t,n){let r=this.cache,i=t.length,a=bo(n,i);vo(r,a)||(e.uniform1iv(this.addr,a),yo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||co,a[e])}function ss(e){switch(e){case 5126:return Ho;case 35664:return Uo;case 35665:return Wo;case 35666:return Go;case 35674:return Ko;case 35675:return qo;case 35676:return Jo;case 5124:case 35670:return Yo;case 35667:case 35671:return Xo;case 35668:case 35672:return Zo;case 35669:case 35673:return Qo;case 5125:return $o;case 36294:return es;case 36295:return ts;case 36296:return ns;case 35678:case 36198:case 36298:case 36306:case 35682:return rs;case 35679:case 36299:case 36307:return is;case 35680:case 36300:case 36308:case 36293:return as;case 36289:case 36303:case 36311:case 36292:return os}}var cs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vo(t.type)}},ls=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ss(t.type)}},us=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ds=/(\w+)(\])?(\[|\.)?/g;function fs(e,t){e.seq.push(t),e.map[t.id]=t}function ps(e,t,n){let r=e.name,i=r.length;for(ds.lastIndex=0;;){let a=ds.exec(r),o=ds.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fs(n,l===void 0?new cs(s,e,t):new ls(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new us(s),fs(n,e)),n=e}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ps(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gs=37297,_s=0;function vs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ys=new R;function bs(e){qe._getMatrix(ys,qe.workingColorSpace,e);let t=`mat3( ${ys.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(e)){case ne:return[t,`LinearTransferOETF`];case k:return[t,`sRGBTransferOETF`];default:return N(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vs(e.getShaderSource(t),r)}return i}function Ss(e,t){let n=bs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Cs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ws(e,t){let n=Cs[t];return n===void 0?(N(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ts=new L;function Es(){return qe.getLuminanceCoefficients(Ts),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ts.x.toFixed(4)}, ${Ts.y.toFixed(4)}, ${Ts.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ds(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(As).join(`
`)}function Os(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ks(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function As(e){return e!==``}function js(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ms(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ns=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ps(e){return e.replace(Ns,Fs)}function Fs(e,t){let n=H[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ps(n)}var Is=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ls(e){return e.replace(Is,Rs)}function Rs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function zs(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Bs={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Vs(e){return Bs[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Hs={302:`ENVMAP_MODE_REFRACTION`};function Us(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Hs[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ws={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Gs(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ws[e.combine]||`ENVMAP_BLENDING_NONE`}function Ks(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Vs(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Us(n),d=Gs(n),f=Ds(n),p=Os(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(As).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(As).join(`
`),g.length>0&&(g+=`
`)):(h=[zs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(As).join(`
`),g=[zs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:H.tonemapping_pars_fragment,n.toneMapping===0?``:ws(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,H.colorspace_pars_fragment,Ss(`linearToOutputTexel`,n.outputColorSpace),Es(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(As).join(`
`)),o=Ps(o),o=js(o,n),o=Ms(o,n),s=Ps(s),s=js(s,n),s=Ms(s,n),o=Ls(o),s=Ls(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hs(i,i.VERTEX_SHADER,v),x=hs(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xs(i,b,`vertex`),n=xs(i,x,`fragment`);P(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):N(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ms(i,m),w=ks(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gs)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_s++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var qs=0,Js=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ys(e),t.set(e,n)),n}},Ys=class{constructor(e){this.id=qs++,this.code=e,this.usedTimes=0}};function Xs(e){return e===1030||e===37490||e===36285}function Zs(e,t,n,r,i,a){let o=new yt,s=new Js,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&N(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,te;if(x){let e=wa[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,te=t.id}let O=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),k=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,j=!!i.map,re=!!i.matcap,ie=!!b,ae=ie&&b.isPMREMTexture===!0,M=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,P=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,F=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=me&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=F&&!!i.transmissionMap,Me=F&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,Fe=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Re=e.toneMapping);let ze=ae?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Be={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:k,instancingColor:k&&m.instanceColor!==null,instancingMorph:k&&m.morphTexture!==null,outputColorSpace:O===null?e.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:re,envMap:ie,envMapMode:ie&&b.mapping,envMapPMREM:ae,envMapMaxLod:ae?ze.length-1:null,envMapSize:ae?ze[0].width:null,aoMap:M,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:P,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&Xs(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:me,diffuseRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:F,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Fe,alphaHash:Ie,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:M&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(j||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&qe.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&qe.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=wa[t];n=ui.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ks(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Qs(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function $s(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ec(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||$s),r.length>1&&r.sort(t||ec),i.length>1&&i.sort(t||ec)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function nc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new tc,e.set(t,[i])):n>=r.length?(i=new tc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function rc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new V};break;case`SpotLight`:n={position:new L,direction:new L,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function ic(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ac=0;function oc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sc(e){let t=new rc,n=ic(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new B,o=new B;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(oc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ac++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function cc(e){let t=new sc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function lc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cc(e),t.set(n,[a])):r>=i.length?(a=new cc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var uc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dc=`uniform sampler2D shadow_pass;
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
}`,fc=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],pc=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],mc=new B,hc=new L,gc=new L;function _c(e,t,n){let a=new zr,o=new I,s=new I,d=new it,f=new gi,p=new _i,m={},g=n.maxTextureSize,_={0:1,1:0,2:2},v=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:uc,fragmentShader:dc}),b=v.clone();b.defines.HORIZONTAL_PASS=1;let x=new zn;x.setAttribute(`position`,new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new lr(x,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(N(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let b=w!==this.type;b&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],_=m.shadow;if(_===void 0){N(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;o.copy(_.mapSize);let x=_.getFrameExtents();o.multiply(x),s.copy(_.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(s.x=Math.floor(g/x.x),o.x=s.x*x.x,_.mapSize.x=s.x),o.y>g&&(s.y=Math.floor(g/x.y),o.y=s.y*x.y,_.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=S,_.map===null||b===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(m.isPointLight){N(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new ot(o.x,o.y,{format:y,type:u,minFilter:i,magFilter:i,generateMipmaps:!1}),_.map.texture.name=m.name+`.shadowMap`,_.map.depthTexture=new Xr(o.x,o.y,l),_.map.depthTexture.name=m.name+`.shadowMapDepth`,_.map.depthTexture.format=h,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r}else m.isPointLight?(_.map=new Na(o.x),_.map.depthTexture=new Zr(o.x,c)):(_.map=new ot(o.x,o.y),_.map.depthTexture=new Xr(o.x,o.y,c)),_.map.depthTexture.name=m.name+`.shadowMap`,_.map.depthTexture.format=h,this.type===1?(_.map.depthTexture.compareFunction=S?518:515,_.map.depthTexture.minFilter=i,_.map.depthTexture.magFilter=i):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==o.x||_.map.height!==o.y)&&_.map.setSize(o.x,o.y);let C=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();m.isPointLight!==!0&&_.updateMatrices(m,f);let w=_.camera.layers.mask&4294967294?_.camera.layers:f.layers;for(let t=0;t<C;t++){let r=_.getCamera(t);if(m.isPointLight){let e=_.camera,n=_.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hc.setFromMatrixPosition(m.matrixWorld),e.position.copy(hc),gc.copy(e.position),gc.add(fc[t]),e.up.copy(pc[t]),e.lookAt(gc),e.updateMatrixWorld(),n.makeTranslation(-hc.x,-hc.y,-hc.z),mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(mc,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);d.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(d)}a=_.getFrustum(t),D(n,f,r,m,w,this.type)}_.isPointLightShadow!==!0&&this.type===3&&T(_,f),_.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,_)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,b.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,b.needsUpdate=!0),n.mapPass===null?n.mapPass=new ot(o.x,o.y,{format:y,type:u}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),b.uniforms.shadow_pass.value=n.mapPass.texture,b.uniforms.resolution.value.set(n.map.width,n.map.height),b.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,b,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,i,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(a))){n.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,n.matrixWorld);let a=t.update(n),s=n.material;if(Array.isArray(s)){let t=a.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,i,a,t,u),e.renderBufferDirect(i,null,a,t,n,u),n.onAfterShadow(e,n,r,i,a,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,i,a,t,null),e.renderBufferDirect(i,null,a,t,n,null),n.onAfterShadow(e,n,r,i,a,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,i,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vc(e,t){function n(){let t=!1,n=new it,r=null,i=new it(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,ee=null,te=null,O=null,ne=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(re)[1]),A=j>=1);let ie=null,ae={},M=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new it().fromArray(M),ce=new it().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let N={};N[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),ve(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:P(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:P(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:P(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:P(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function F(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function xe(t){t!==te&&(A&&e.lineWidth(t),te=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(O!==n||ne!==r)&&(O=n,ne=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+k-1),ie!==t&&(e.activeTexture(t),ie=t)}function Te(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+k-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||N[t]),i.type=t,i.texture=n)}function Ee(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Ie(){try{e.texImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function ze(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Be(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function I(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ve(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ae={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,ee=null,te=null,O=null,ne=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:F,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:Ie,pixelStorei:Re,getParameter:Le,updateUBOMapping:I,uniformBlockBinding:Ve,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:ze,viewport:Be,reset:L}}function yc(o,s,c,l,u,d,f){let p=s.has(`WEBGL_multisampled_render_to_texture`)?s.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new I,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):M(`canvas`)}function T(e,t,n){let r=1,i=L(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),N(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&N(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(e){o.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?o.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function te(e,t,n,r,i,a=!1){if(e!==null){if(o[e]!==void 0)return o[e];N(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let c;r&&(c=s.get(`EXT_texture_norm16`),c||N(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===o.RED&&(n===o.FLOAT&&(l=o.R32F),n===o.HALF_FLOAT&&(l=o.R16F),n===o.UNSIGNED_BYTE&&(l=o.R8),n===o.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),n===o.SHORT&&c&&(l=c.R16_SNORM_EXT)),t===o.RED_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.R8UI),n===o.UNSIGNED_SHORT&&(l=o.R16UI),n===o.UNSIGNED_INT&&(l=o.R32UI),n===o.BYTE&&(l=o.R8I),n===o.SHORT&&(l=o.R16I),n===o.INT&&(l=o.R32I)),t===o.RG&&(n===o.FLOAT&&(l=o.RG32F),n===o.HALF_FLOAT&&(l=o.RG16F),n===o.UNSIGNED_BYTE&&(l=o.RG8),n===o.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),n===o.SHORT&&c&&(l=c.RG16_SNORM_EXT)),t===o.RG_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.RG8UI),n===o.UNSIGNED_SHORT&&(l=o.RG16UI),n===o.UNSIGNED_INT&&(l=o.RG32UI),n===o.BYTE&&(l=o.RG8I),n===o.SHORT&&(l=o.RG16I),n===o.INT&&(l=o.RG32I)),t===o.RGB_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.RGB8UI),n===o.UNSIGNED_SHORT&&(l=o.RGB16UI),n===o.UNSIGNED_INT&&(l=o.RGB32UI),n===o.BYTE&&(l=o.RGB8I),n===o.SHORT&&(l=o.RGB16I),n===o.INT&&(l=o.RGB32I)),t===o.RGBA_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.RGBA8UI),n===o.UNSIGNED_SHORT&&(l=o.RGBA16UI),n===o.UNSIGNED_INT&&(l=o.RGBA32UI),n===o.BYTE&&(l=o.RGBA8I),n===o.SHORT&&(l=o.RGBA16I),n===o.INT&&(l=o.RGBA32I)),t===o.RGB&&(n===o.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),n===o.SHORT&&c&&(l=c.RGB16_SNORM_EXT),n===o.UNSIGNED_INT_5_9_9_9_REV&&(l=o.RGB9_E5),n===o.UNSIGNED_INT_10F_11F_11F_REV&&(l=o.R11F_G11F_B10F)),t===o.RGBA){let e=a?ne:qe.getTransfer(i);n===o.FLOAT&&(l=o.RGBA32F),n===o.HALF_FLOAT&&(l=o.RGBA16F),n===o.UNSIGNED_BYTE&&(l=e===`srgb`?o.SRGB8_ALPHA8:o.RGBA8),n===o.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),n===o.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),n===o.UNSIGNED_SHORT_4_4_4_4&&(l=o.RGBA4),n===o.UNSIGNED_SHORT_5_5_5_1&&(l=o.RGB5_A1)}return(l===o.R16F||l===o.R32F||l===o.RG16F||l===o.RG32F||l===o.RGBA16F||l===o.RGBA32F)&&s.get(`EXT_color_buffer_float`),l}function O(e,t){let n;return e?t===null||t===1014||t===1020?n=o.DEPTH24_STENCIL8:t===1015?n=o.DEPTH32F_STENCIL8:t===1012&&(n=o.DEPTH24_STENCIL8,N(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=o.DEPTH_COMPONENT24:t===1015?n=o.DEPTH_COMPONENT32F:t===1012&&(n=o.DEPTH_COMPONENT16),n}function k(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);l.get(e).__ref=t,x.add(t),S.register(e,t,t)}function j(e){let t=l.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),j(e),ce(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),j(e),ue(e)}function se(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}x.clear(),v.clear()}function ce(e){let t=l.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=b.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&b.delete(n)}l.remove(e)}function le(e){let t=l.get(e);o.deleteTexture(t.__webglTexture);let n=e.source,r=b.get(n);delete r[t.__cacheKey],f.memory.textures--}function ue(e){let t=l.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)o.deleteFramebuffer(t.__webglFramebuffer[e][n]);else o.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&o.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)o.deleteFramebuffer(t.__webglFramebuffer[e]);else o.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&o.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&o.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&o.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&o.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=l.get(r[e]);t.__webglTexture&&(o.deleteTexture(t.__webglTexture),f.memory.textures--),l.remove(r[e])}l.remove(e)}let de=0;function fe(){de=0}function pe(){return de}function me(e){de=e}function he(){let e=de;return e>=u.maxTextures&&N(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),de+=1,e}function ge(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function _e(e,t){let n=l.get(e);if(e.isVideoTexture&&Be(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)N(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)N(`WebGLRenderer: Texture marked for update but image is incomplete`);else{De(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);c.bindTexture(o.TEXTURE_2D,n.__webglTexture,o.TEXTURE0+t)}function ve(e,t){let n=l.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),c.bindTexture(o.TEXTURE_2D_ARRAY,n.__webglTexture,o.TEXTURE0+t))}function F(e,t){let n=l.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):c.bindTexture(o.TEXTURE_3D,n.__webglTexture,o.TEXTURE0+t)}function ye(e,t){let n=l.get(e);e.version>0&&n.__version!==e.version?Oe(n,e,t):c.bindTexture(o.TEXTURE_CUBE_MAP,n.__webglTexture,o.TEXTURE0+t)}let be={[e]:o.REPEAT,[t]:o.CLAMP_TO_EDGE,[n]:o.MIRRORED_REPEAT},xe={[r]:o.NEAREST,1004:o.NEAREST_MIPMAP_NEAREST,1005:o.NEAREST_MIPMAP_LINEAR,[i]:o.LINEAR,1007:o.LINEAR_MIPMAP_NEAREST,[a]:o.LINEAR_MIPMAP_LINEAR},Se={512:o.NEVER,519:o.ALWAYS,513:o.LESS,515:o.LEQUAL,514:o.EQUAL,518:o.GEQUAL,516:o.GREATER,517:o.NOTEQUAL};function Ce(e,t){if(t.type===1015&&s.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&N(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),o.texParameteri(e,o.TEXTURE_WRAP_S,be[t.wrapS]),o.texParameteri(e,o.TEXTURE_WRAP_T,be[t.wrapT]),(e===o.TEXTURE_3D||e===o.TEXTURE_2D_ARRAY)&&o.texParameteri(e,o.TEXTURE_WRAP_R,be[t.wrapR]),o.texParameteri(e,o.TEXTURE_MAG_FILTER,xe[t.magFilter]),o.texParameteri(e,o.TEXTURE_MIN_FILTER,xe[t.minFilter]),t.compareFunction&&(o.texParameteri(e,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(e,o.TEXTURE_COMPARE_FUNC,Se[t.compareFunction])),s.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&s.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||l.get(t).__currentAnisotropy){let n=s.get(`EXT_texture_filter_anisotropic`);o.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,u.getMaxAnisotropy())),l.get(t).__currentAnisotropy=t.anisotropy}}}function we(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),A(t));let r=t.source,i=b.get(r);i===void 0&&(i={},b.set(r,i));let a=ge(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:o.createTexture(),usedTimes:0},f.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ee(e,t,n,r){let i=e.updateRanges;if(i.length===0)c.texSubImage2D(o.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Te(r.start,t.width,4),c=Te(n.start,t.width,4);r.start<=o+1&&s===c&&Te(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let s=c.getParameter(o.UNPACK_ROW_LENGTH),l=c.getParameter(o.UNPACK_SKIP_PIXELS),u=c.getParameter(o.UNPACK_SKIP_ROWS);c.pixelStorei(o.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],s=Math.floor(a.start/4),l=Math.ceil(a.count/4),u=s%t.width,d=Math.floor(s/t.width),f=l;c.pixelStorei(o.UNPACK_SKIP_PIXELS,u),c.pixelStorei(o.UNPACK_SKIP_ROWS,d),c.texSubImage2D(o.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),c.pixelStorei(o.UNPACK_ROW_LENGTH,s),c.pixelStorei(o.UNPACK_SKIP_PIXELS,l),c.pixelStorei(o.UNPACK_SKIP_ROWS,u)}}function De(e,t,n){let r=o.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=o.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=o.TEXTURE_3D);let i=we(e,t),a=t.source;c.bindTexture(r,e.__webglTexture,o.TEXTURE0+n);let s=l.get(a);if(a.version!==s.__version||i===!0){if(c.activeTexture(o.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=qe.getPrimaries(qe.workingColorSpace),n=t.colorSpace===``?null:qe.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?o.NONE:o.BROWSER_DEFAULT_WEBGL;c.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,t.flipY),c.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),c.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}c.pixelStorei(o.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,u.maxTextureSize);e=Ve(t,e);let l=d.convert(t.format,t.colorSpace),f=d.convert(t.type),p=te(t.internalFormat,l,f,t.normalized,t.colorSpace,t.isVideoTexture);Ce(r,t);let m,h=t.mipmaps,_=t.isVideoTexture!==!0,y=s.__version===void 0||i===!0,b=a.dataReady,x=k(t,e);if(t.isDepthTexture)p=O(t.format===g,t.type),y&&(_?c.texStorage2D(o.TEXTURE_2D,1,p,e.width,e.height):c.texImage2D(o.TEXTURE_2D,0,p,e.width,e.height,0,l,f,null));else if(t.isDataTexture){if(h.length>0){_&&y&&c.texStorage2D(o.TEXTURE_2D,x,p,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)m=h[e],_?b&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,m.width,m.height,l,f,m.data):c.texImage2D(o.TEXTURE_2D,e,p,m.width,m.height,0,l,f,m.data);t.generateMipmaps=!1}else _?(y&&c.texStorage2D(o.TEXTURE_2D,x,p,e.width,e.height),b&&Ee(t,e,l,f)):c.texImage2D(o.TEXTURE_2D,0,p,e.width,e.height,0,l,f,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&y&&c.texStorage3D(o.TEXTURE_2D_ARRAY,x,p,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(m=h[n],t.format!==1023){if(l!==null){if(_){if(b){if(t.layerUpdates.size>0){let e=ba(m.width,m.height,t.format,t.type);for(let r of t.layerUpdates){let t=m.data.subarray(r*e/m.data.BYTES_PER_ELEMENT,(r+1)*e/m.data.BYTES_PER_ELEMENT);c.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,n,0,0,r,m.width,m.height,1,l,t)}}else c.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,n,0,0,0,m.width,m.height,e.depth,l,m.data)}}else c.compressedTexImage3D(o.TEXTURE_2D_ARRAY,n,p,m.width,m.height,e.depth,0,m.data,0,0)}else N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&c.texSubImage3D(o.TEXTURE_2D_ARRAY,n,0,0,0,m.width,m.height,e.depth,l,f,m.data):c.texImage3D(o.TEXTURE_2D_ARRAY,n,p,m.width,m.height,e.depth,0,l,f,m.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&y&&c.texStorage2D(o.TEXTURE_2D,x,p,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)m=h[e],t.format===1023?_?b&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,m.width,m.height,l,f,m.data):c.texImage2D(o.TEXTURE_2D,e,p,m.width,m.height,0,l,f,m.data):l===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&c.compressedTexSubImage2D(o.TEXTURE_2D,e,0,0,m.width,m.height,l,m.data):c.compressedTexImage2D(o.TEXTURE_2D,e,p,m.width,m.height,0,m.data)}}else if(t.isDataArrayTexture){if(_){if(y&&c.texStorage3D(o.TEXTURE_2D_ARRAY,x,p,e.width,e.height,e.depth),b){if(t.layerUpdates.size>0){let n=ba(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);c.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,l,f,t)}t.clearLayerUpdates()}else c.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,l,f,e.data)}}else c.texImage3D(o.TEXTURE_2D_ARRAY,0,p,e.width,e.height,e.depth,0,l,f,e.data)}else if(t.isData3DTexture)_?(y&&c.texStorage3D(o.TEXTURE_3D,x,p,e.width,e.height,e.depth),b&&c.texSubImage3D(o.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,l,f,e.data)):c.texImage3D(o.TEXTURE_3D,0,p,e.width,e.height,e.depth,0,l,f,e.data);else if(t.isFramebufferTexture){if(y){if(_)c.texStorage2D(o.TEXTURE_2D,x,p,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<x;e++)c.texImage2D(o.TEXTURE_2D,e,p,t,n,0,l,f,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in o){let n=o.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),v.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,e);else{let t=o.RGBA,n=o.RGBA,r=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,t,n,r,e)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(h.length>0){if(_&&y){let e=L(h[0]);c.texStorage2D(o.TEXTURE_2D,x,p,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)m=h[e],_?b&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,l,f,m):c.texImage2D(o.TEXTURE_2D,e,p,l,f,m);t.generateMipmaps=!1}else if(_){if(y){let t=L(e);c.texStorage2D(o.TEXTURE_2D,x,p,t.width,t.height)}b&&c.texSubImage2D(o.TEXTURE_2D,0,0,0,l,f,e)}else c.texImage2D(o.TEXTURE_2D,0,p,l,f,e);E(t)&&t.mipmapsAutoUpdate===!0&&D(r),s.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Oe(e,t,n){if(t.image.length!==6)return;let r=we(e,t),i=t.source;c.bindTexture(o.TEXTURE_CUBE_MAP,e.__webglTexture,o.TEXTURE0+n);let a=l.get(i);if(i.version!==a.__version||r===!0){c.activeTexture(o.TEXTURE0+n);let e=qe.getPrimaries(qe.workingColorSpace),s=t.colorSpace===``?null:qe.getPrimaries(t.colorSpace),l=t.colorSpace===``||e===s?o.NONE:o.BROWSER_DEFAULT_WEBGL;c.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,t.flipY),c.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),c.pixelStorei(o.UNPACK_ALIGNMENT,t.unpackAlignment),c.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(t.image[e],!0,u.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=Ve(t,m[e]);let h=m[0],_=d.convert(t.format,t.colorSpace),v=d.convert(t.type),y=te(t.internalFormat,_,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=k(t,h);Ce(o.TEXTURE_CUBE_MAP,t);let w;if(t.isDepthTexture){if(y=O(t.format===g,t.type),x){if(b)c.texStorage2D(o.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let e=0;e<6;e++)c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h.width,h.height,0,_,v,null)}}else if(f){b&&x&&c.texStorage2D(o.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,v,r.data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,_,v,r.data):_===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&c.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,r.data):c.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=L(m[0]);c.texStorage2D(o.TEXTURE_CUBE_MAP,C,y,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,_,v,m[e].data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,m[e].width,m[e].height,0,_,v,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,_,v,n.data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,_,v,n.data)}}else{b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,v,m[e]):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,_,v,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,_,v,n.image[e]):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,_,v,n.image[e])}}}E(t)&&t.mipmapsAutoUpdate===!0&&D(o.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ke(e,t,n,r,i,a){let s=d.convert(n.format,n.colorSpace),u=d.convert(n.type),f=te(n.internalFormat,s,u,n.normalized,n.colorSpace),m=l.get(t),h=l.get(n);if(h.__renderTarget=t,!m.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===o.TEXTURE_3D||i===o.TEXTURE_2D_ARRAY?c.texImage3D(i,a,f,e,n,t.depth,0,s,u,null):c.texImage2D(i,a,f,e,n,0,s,u,null)}c.bindFramebuffer(o.FRAMEBUFFER,e),ze(t)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,r,i,h.__webglTexture,0,Re(t)):(i===o.TEXTURE_2D||i>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,r,i,h.__webglTexture,a),c.bindFramebuffer(o.FRAMEBUFFER,null)}function Ae(e,t,n){if(o.bindRenderbuffer(o.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=O(t.stencilBuffer,i),s=t.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;ze(t)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Re(t),a,t.width,t.height):n?o.renderbufferStorageMultisample(o.RENDERBUFFER,Re(t),a,t.width,t.height):o.renderbufferStorage(o.RENDERBUFFER,a,t.width,t.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,s,o.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=d.convert(i.format,i.colorSpace),s=d.convert(i.type),c=te(i.internalFormat,a,s,i.normalized,i.colorSpace);ze(t)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Re(t),c,t.width,t.height):n?o.renderbufferStorageMultisample(o.RENDERBUFFER,Re(t),c,t.width,t.height):o.renderbufferStorage(o.RENDERBUFFER,c,t.width,t.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function je(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(c.bindFramebuffer(o.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=l.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ye(t.depthTexture,0):_e(t.depthTexture,0);let s=i.__webglTexture,u=Re(t),d=r?o.TEXTURE_CUBE_MAP_POSITIVE_X+n:o.TEXTURE_2D,f=t.depthTexture.format===1027?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)ze(t)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,f,d,s,0,u):o.framebufferTexture2D(o.FRAMEBUFFER,f,d,s,0);else if(t.depthTexture.format===1027)ze(t)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,f,d,s,0,u):o.framebufferTexture2D(o.FRAMEBUFFER,f,d,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Me(e){let t=l.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)je(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?je(t.__webglFramebuffer[0],e,0):je(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=o.createRenderbuffer(),Ae(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];o.bindRenderbuffer(o.RENDERBUFFER,i),o.framebufferRenderbuffer(o.FRAMEBUFFER,r,o.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer[0]):c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=o.createRenderbuffer(),Ae(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,r),o.framebufferRenderbuffer(o.FRAMEBUFFER,n,o.RENDERBUFFER,r)}c.bindFramebuffer(o.FRAMEBUFFER,null)}function Ne(e,t,n){let r=l.get(e);t!==void 0&&ke(r.__webglFramebuffer,e,e.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),n!==void 0&&Me(e)}function Pe(e){let t=e.texture,n=l.get(e),r=l.get(t);e.addEventListener(`dispose`,ie),A(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,s=i.length>1;if(s||(r.__webglTexture===void 0&&(r.__webglTexture=o.createTexture()),r.__version=t.version,f.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=o.createFramebuffer()}else n.__webglFramebuffer[e]=o.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=o.createFramebuffer()}else n.__webglFramebuffer=o.createFramebuffer();if(s)for(let e=0,t=i.length;e<t;e++){let t=l.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=o.createTexture(),f.memory.textures++)}if(e.samples>0&&ze(e)===!1){n.__webglMultisampledFramebuffer=o.createFramebuffer(),n.__webglColorRenderbuffer=[],c.bindFramebuffer(o.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=d.convert(r.format,r.colorSpace),s=d.convert(r.type),c=te(r.internalFormat,a,s,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=Re(e);o.renderbufferStorageMultisample(o.RENDERBUFFER,l,c,e.width,e.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+t,o.RENDERBUFFER,n.__webglColorRenderbuffer[t])}o.bindRenderbuffer(o.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=o.createRenderbuffer(),Ae(n.__webglDepthRenderbuffer,e,!0)),c.bindFramebuffer(o.FRAMEBUFFER,null)}}if(a){c.bindTexture(o.TEXTURE_CUBE_MAP,r.__webglTexture),Ce(o.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ke(n.__webglFramebuffer[r][i],e,t,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ke(n.__webglFramebuffer[r],e,t,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);E(t)?D(o.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),c.unbindTexture()}else if(s){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=l.get(r),s=o.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(s=e.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),c.bindTexture(s,a.__webglTexture),Ce(s,r),ke(n.__webglFramebuffer,e,r,o.COLOR_ATTACHMENT0+t,s,0),E(r)&&D(s)}c.unbindTexture()}else{let i=o.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),c.bindTexture(i,r.__webglTexture),Ce(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ke(n.__webglFramebuffer[r],e,t,o.COLOR_ATTACHMENT0,i,r);else ke(n.__webglFramebuffer,e,t,o.COLOR_ATTACHMENT0,i,0);E(t)?D(i):t.mipmaps.length>0&&o.texParameteri(i,o.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),c.unbindTexture()}e.depthBuffer&&Me(e)}function Fe(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=l.get(r).__webglTexture;c.bindTexture(t,n),D(t),c.unbindTexture()}}}let Ie=[];function Le(e){if(e.samples>0){if(ze(e)===!1){let t=e.textures,n=e.width,r=e.height,i=o.COLOR_BUFFER_BIT,a=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,s=l.get(e),u=t.length>1;if(u)for(let e=0;e<t.length;e++)c.bindFramebuffer(o.FRAMEBUFFER,s.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.RENDERBUFFER,null),c.bindFramebuffer(o.FRAMEBUFFER,s.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.TEXTURE_2D,null,0);c.bindFramebuffer(o.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=o.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=o.STENCIL_BUFFER_BIT)),u){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,s.__webglColorRenderbuffer[c]);let e=l.get(t[c]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0)}o.blitFramebuffer(0,0,n,r,0,0,n,r,i,o.NEAREST),m===!0&&(Ie.length=0,Ie.push(o.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ie.push(a),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ie))}if(c.bindFramebuffer(o.READ_FRAMEBUFFER,null),c.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),u)for(let e=0;e<t.length;e++){c.bindFramebuffer(o.FRAMEBUFFER,s.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.RENDERBUFFER,s.__webglColorRenderbuffer[e]);let n=l.get(t[e]).__webglTexture;c.bindFramebuffer(o.FRAMEBUFFER,s.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.TEXTURE_2D,n,0)}c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&m){let t=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[t])}}}function Re(e){return Math.min(u.maxSamples,e.samples)}function ze(e){let t=l.get(e);return e.samples>0&&s.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Be(e){let t=f.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}function Ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(qe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&N(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):P(`WebGLTextures: Unsupported texture color space:`,n)),t}function L(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=he,this.resetTextureUnits=fe,this.getTextureUnits=pe,this.setTextureUnits=me,this.setTexture2D=_e,this.setTexture2DArray=ve,this.setTexture3D=F,this.setTextureCube=ye,this.rebindTextures=Ne,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=ze,this.dispose=se}function bc(e,t){function n(n,r=``){let i,a=qe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var xc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sc=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pi({vertexShader:xc,fragmentShader:Sc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lr(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends pe{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,l=1,u=null,d=null,f=null,_=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new Cc,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],ee=new I,te=null,O=null,ne=new Zi;ne.viewport=new it;let k=new Zi;k.viewport=new it;let A=[ne,k],j=new sa,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new Rt,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new Rt,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new Rt,E[e]=t),t.getHandSpace()};function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}re=null,ie=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),v=null,_=null,f=null,r=null,T=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(ee.width,ee.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return _===null?v:_},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if(r=d,r!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),C.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(ee),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,s=null;C.depth&&(s=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?g:h,a=C.stencil?p:c);let l={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};f=this.getBinding(),_=f.createProjectionLayer(l),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new ot(_.textureWidth,_.textureHeight,{format:m,type:o,depthTexture:new Xr(_.textureWidth,_.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new ot(v.framebufferWidth,v.framebufferHeight,{format:m,type:o,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(s),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),j.near=k.near=ne.near=t,j.far=k.far=ne.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,ne.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_e*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(_!==null||v!==null)return l},this.setFoveation=function(e){l=e,_!==null&&(_.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(j)},this.getCameraTexture=function(e){return S[e]};let le=null;function P(t,i){if(d=i.getViewerPose(u||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=f.getViewSubImage(_,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=A[n];o===void 0&&(o=new Zi,o.layers.enable(n),o.viewport=new it,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new Qr,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}let ue=new Sa;ue.setAnimationLoop(P),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Tc=new B,Ec=new R;Ec.set(-1,0,0,0,1,0,0,0,1);function Dc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,li(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Tc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ec),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Oc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?N(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):N(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var kc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ac=null;function jc(){return Ac===null&&(Ac=new Cr(kc,16,16,y,u),Ac.name=`DFG_LUT`,Ac.minFilter=i,Ac.magFilter=i,Ac.wrapS=t,Ac.wrapT=t,Ac.generateMipmaps=!1,Ac.needsUpdate=!0),Ac}var Mc=class{constructor(e={}){let{canvas:t=oe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:l=!1,antialias:m=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:S=!1,outputBufferType:C=o}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=l;let T=C,E=new Set([x,b,v]),D=new Set([o,c,s,p,d,f]),ee=new Uint32Array(4),O=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[]},k=null,A=null,j=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,se=!1,le=null,ue=null,fe=null,pe=null;this._outputColorSpace=te;let me=0,he=0,ge=null,_e=-1,ve=null,F=new it,ye=new it,be=null,xe=new V(0),Se=0,Ce=t.width,we=t.height,Te=1,Ee=null,De=null,Oe=new it(0,0,Ce,we),ke=new it(0,0,Ce,we),Ae=!1,je=new zr,Me=new Vr,Ne=!1,Pe=!1,Fe=new B,Ie=new L,Le=new it,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Be(){return ge===null?Te:1}let I=n;function Ve(e,n){return t.getContext(e,n)}let He,Ue,R,We,z,Ge,Ke,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,at,st,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:m,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:y};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),I===null){let t=`webgl2`;if(I=Ve(t,e),I===null)throw Ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),P(`WebGLRenderer: `+e.message),e}function ft(){He=new Za(I),He.init(),lt=new bc(I,He),Ue=new ja(I,He,e,lt),R=new vc(I,He),Ue.reversedDepthBuffer&&S&&R.buffers.depth.setReversed(!0),ue=I.createFramebuffer(),fe=I.createFramebuffer(),pe=I.createFramebuffer(),We=new eo(I),z=new Qs,Ge=new yc(I,He,R,z,Ue,lt,We),Ke=new Xa(M),Je=new Ca(I),ut=new ka(I,Je),Ye=new Qa(I,Je,We,ut),Xe=new no(I,Ye,Je,ut,We),at=new to(I,Ue,Ge),tt=new Ma(z),Ze=new Zs(M,Ke,He,Ue,ut,tt),Qe=new Dc(M,z),$e=new nc,et=new lc(He),rt=new Oa(M,Ke,R,Xe,w,h),nt=new _c(M,Xe,Ue),dt=new Oc(I,We,Ue,R),st=new Aa(I,He,We),ct=new $a(I,He,We),We.programs=Ze.programs,M.capabilities=Ue,M.extensions=He,M.properties=z,M.renderLists=$e,M.shadowMap=nt,M.state=R,M.info=We}T!==1009&&(ae=new io(T,t.width,t.height,m,r,i));let pt=new wc(M,I);this.xr=pt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=He.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=He.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(e){e!==void 0&&(Te=e,this.setSize(Ce,we,!1))},this.getSize=function(e){return e.set(Ce,we)},this.setSize=function(e,n,r=!0){pt.isPresenting?N(`WebGLRenderer: Can't change size while VR device is presenting.`):(Ce=e,we=n,t.width=Math.floor(e*Te),t.height=Math.floor(n*Te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Ce*Te,we*Te).floor()},this.setDrawingBufferSize=function(e,n,r){Ce=e,we=n,Te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)P(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){N(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(Oe)},this.setViewport=function(e,t,n,r){e.isVector4?Oe.set(e.x,e.y,e.z,e.w):Oe.set(e,t,n,r),R.viewport(F.copy(Oe).multiplyScalar(Be()).round())},this.getScissor=function(e){return e.copy(ke)},this.setScissor=function(e,t,n,r){e.isVector4?ke.set(e.x,e.y,e.z,e.w):ke.set(e,t,n,r),R.scissor(ye.copy(ke).multiplyScalar(Be()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(e){R.setScissorTest(Ae=e)},this.setOpaqueSort=function(e){Ee=e},this.setTransparentSort=function(e){De=e},this.getClearColor=function(e){return e.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ge!==null){let t=ge.texture.format;e=E.has(t)}if(e){let e=ge.texture.type,t=D.has(e),n=rt.getClearColor(),r=rt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,I.clearBufferuiv(I.COLOR,0,ee)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,I.clearBufferiv(I.COLOR,0,O))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),le=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),rt.dispose(),$e.dispose(),et.dispose(),Ge.dispose(),z.dispose(),Ke.dispose(),Xe.dispose(),Ye.dispose(),ut.dispose(),dt.dispose(),Ze.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,Ct),pt.removeEventListener(`sessionend`,wt),Tt.stop()};function mt(e){e.preventDefault(),ce(`WebGLRenderer: Context Lost.`),se=!0}function ht(){ce(`WebGLRenderer: Context Restored.`),se=!1;let e=We.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;ft(),We.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function gt(e){P(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),vt(t)}function vt(e){yt(e),z.remove(e)}function yt(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Ze.releaseProgram(e)}),e.isShaderMaterial&&Ze.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Re);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=It(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ye.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=Je.get(c),g=ct,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Be()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Be()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(He.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Je.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){le!==null&&e.isNodeMaterial&&le.setObject(r,e),Ne===!0&&tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Mt(e,t,r),e.side=0,e.needsUpdate=!0,Mt(e,t,r),e.side=2):Mt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),le!==null&&le.renderStart(e,t,n),A=et.get(n),A.init(t),ie.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),le!==null&&le.updateLights(A.state.lightsArray),Pe=this.localClippingEnabled,Ne=tt.init(this.clippingPlanes,Pe),Ne===!0&&tt.setGlobalState(this.clippingPlanes,t),le!==null&&nt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),A=ie.pop(),le!==null&&le.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}He.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new Sa;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,pt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},pt.addEventListener(`sessionstart`,Ct),pt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){P(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;le!==null&&le.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=ae!==null&&(ge===null||n)&&ae.begin(M,ge);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,ge),A=et.get(e,ie.length),A.init(t),A.state.textureUnits=Ge.getTextureUnits(),ie.push(A),Fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Me.setFromArrayCamera(t):je.setFromProjectionMatrix(Fe,re,t.reversedDepth),Pe=this.localClippingEnabled,Ne=tt.init(this.clippingPlanes,Pe),k=$e.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,M.sortObjects)}Et(e,t,0,M.sortObjects),k.finish(),le!==null&&le.updateLights(A.state.lightsArray),M.sortObjects===!0&&k.sort(Ee,De),ze=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ze&&rt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&tt.beginShadows();let i=A.state.shadowsArray;if(nt.render(i,e,t),Ne===!0&&tt.endShadows(),(r&&ae.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ot(n,r,e,a)}ze&&rt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(k,e,n,n.viewport)}}else r.length>0&&Ot(n,r,e,t),ze&&rt.render(e),Dt(k,e,t)}ge!==null&&he===0&&(Ge.updateMultisampleRenderTarget(ge),Ge.updateRenderTargetMipmap(ge)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),ut.resetDefaultState(),_e=-1,ve=null,ie.pop(),ie.length>0?(A=ie[ie.length-1],Ge.setTextureUnits(A.state.textureUnits),Ne===!0&&tt.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,le!==null&&le.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Me:je;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Le.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Fe);let i=Xe.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Le.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Me:je;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Xe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Le.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Le.copy(e.boundingSphere.center)),Le.applyMatrix4(e.matrixWorld).applyMatrix4(Fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Le.z,s,t)}}else a.visible&&k.push(e,i,a,n,Le.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Ne===!0&&tt.setGlobalState(M.clippingPlanes,n),r&&R.viewport(F.copy(r)),i.length>0&&kt(i,t,n),a.length>0&&kt(a,t,n),o.length>0&&kt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=He.has(`EXT_color_buffer_half_float`)||He.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new ot(1,1,{generateMipmaps:!0,type:e?u:o,minFilter:a,samples:Math.max(4,Ue.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let s=A.state.transmissionRenderTarget[r.id],c=r.viewport||F;s.setSize(c.z*M.transmissionResolutionScale,c.w*M.transmissionResolutionScale);let l=M.getRenderTarget(),d=M.getActiveCubeFace(),f=M.getActiveMipmapLevel();M.setRenderTarget(s),M.getClearColor(xe),Se=M.getClearAlpha(),Se<1&&M.setClearColor(16777215,.5),M.clear(),ze&&rt.render(n);let p=M.toneMapping;M.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Ne===!0&&tt.setGlobalState(M.clippingPlanes,r),kt(e,n,r),Ge.updateMultisampleRenderTarget(s),Ge.updateRenderTargetMipmap(s),He.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,At(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ge.updateMultisampleRenderTarget(s),Ge.updateRenderTargetMipmap(s))}M.setRenderTarget(l,d,f),M.setClearColor(xe,Se),m!==void 0&&(r.viewport=m),M.toneMapping=p}function kt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&At(o,t,n,s,l,c)}}function At(e,t,n,r,i,a){le!==null&&i.isNodeMaterial&&le.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function jt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Mt(e,t,n){t.isScene!==!0&&(t=Re);let r=z.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Ze.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Ze.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ft(e,s),d}else s.uniforms=Ze.getUniforms(e),le!==null&&e.isNodeMaterial&&le.build(e,n,s),e.onBeforeCompile(s,M),d=Ze.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tt.uniform),Ft(e,s),r.needsLights=Rt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=jt(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Nt(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Mt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Pt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ms.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ft(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function It(e,t,n,r,i){t.isScene!==!0&&(t=Re),Ge.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ge===null?M.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:qe.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=A.state.lights;if(Ne===!0&&(Pe===!0||e!==ve)){let t=e===ve&&r.id===_e;tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tt.numPlanes||v.numIntersection!==tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===jt(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Nt(r,t,i,s,h):Mt(r,t,i),le&&r.isNodeMaterial&&le.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(R.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==_e&&(_e=r.id,w=!0),C||ve!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,Ie.setFromMatrixPosition(e.matrixWorld)),Ue.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ve!==e&&(ve=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,Ge),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,Ge),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,Ge),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,Ge)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,Ge))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,Ge),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,Ge),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,Ge));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&at.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=jc()),w){if(E.setValue(I,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Lt(D,T),a&&r.fog===!0&&Qe.refreshFogUniforms(D,a),Qe.refreshMaterialUniforms(D,r,Te,we,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ne,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}ms.upload(I,Pt(v),D,Ge)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ms.upload(I,Pt(v),D,Ge),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,S),dt.bind(n,S)}}return S}function Lt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Rt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return me},this.getActiveMipmapLevel=function(){return he},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ge=e,me=t,he=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest,R.viewport(F),R.scissor(ye),R.setScissorTest(be),_e=-1;return}if(o.__webglFramebuffer===void 0)Ge.setupRenderTarget(e);else if(o.__hasExternalTextures)Ge.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ge.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ge.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest}else F.copy(Oe).multiplyScalar(Te).floor(),ye.copy(ke).multiplyScalar(Te).floor(),be=Ae;if(n!==0&&(r=ue),R.bindFramebuffer(I.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(F),R.scissor(ye),R.setScissorTest(be),i){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}_e=-1};function zt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ue.textureFormatReadable(e.format),t.__typeReadable=Ue.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=zt(o);if(u.__formatReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{let e=ge===null?null:z.get(ge).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=zt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,lt.convert(l),lt.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=ge===null?null:z.get(ge).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await de(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ge.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(Ge.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ge.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Ge.setTexture2D(t,0),v=I.TEXTURE_2D),R.activeTexture(I.TEXTURE0),R.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(I.UNPACK_ROW_LENGTH),b=R.getParameter(I.UNPACK_IMAGE_HEIGHT),x=R.getParameter(I.UNPACK_SKIP_PIXELS),S=R.getParameter(I.UNPACK_SKIP_ROWS),C=R.getParameter(I.UNPACK_SKIP_IMAGES);R.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(I.UNPACK_SKIP_PIXELS,l),R.pixelStorei(I.UNPACK_SKIP_ROWS,u),R.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(I.READ_FRAMEBUFFER,fe),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,pe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(I.UNPACK_ROW_LENGTH,y),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(I.UNPACK_SKIP_PIXELS,x),R.pixelStorei(I.UNPACK_SKIP_ROWS,S),R.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&Ge.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ge.setTextureCube(e,0):e.isData3DTexture?Ge.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ge.setTexture2DArray(e,0):Ge.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){me=0,he=0,ge=null,R.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return re}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}},Nc=e=>`./`+e;async function Pc(e){let t=Nc(e);if(t.startsWith(`data:`)){let e=atob(t.slice(t.indexOf(`,`)+1)),n=new Uint8Array(e.length);for(let t=0;t<e.length;t++)n[t]=e.charCodeAt(t);return n.buffer}let n=await fetch(t);if(!n.ok)throw Error(`Manca `+e);return n.arrayBuffer()}var Fc={},Ic=e=>Fc[e]??=(async()=>{let t=await Pc(`modelli/`+e+`.bin`);new Uint8Array(t)[0]===31&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer());let n=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),i=4+n,a=(e,n)=>{let r=new e(t,i,n);return i+=n*e.BYTES_PER_ELEMENT,i+=-i&3,r};i+=-i&3;let o=a(Uint16Array,r.n*3),s=a(Int8Array,r.n*3),c=a(Uint8Array,r.n*4),l=new zn,u=new Float32Array(r.n*3);for(let e=3;e<o.length;e++)o[e]+=o[e-3];for(let e=0;e<u.length;e++)u[e]=r.lo[e%3]+r.passo[e%3]*o[e];l.setAttribute(`position`,new wn(u,3)),l.setAttribute(`normal`,new wn(s,3,!0)),l.setAttribute(`tinta`,new wn(c,4,!0)),r.ossa&&(l.setAttribute(`skinIndex`,new wn(a(Uint8Array,r.n*4),4)),l.setAttribute(`skinWeight`,new wn(a(Uint8Array,r.n*4),4,!0)));let d=a(r.largo?Int32Array:Int16Array,r.i),f=r.largo?new Uint32Array(r.i):new Uint16Array(r.i),p=0;for(let e=0;e<d.length;e++)f[e]=p+=d[e],r.largo||(p&=65535);return l.setIndex(new wn(f,1)),l.computeBoundingSphere(),l.computeBoundingBox(),{g:l,ossa:r.ossa,nome:e}})();async function Lc(e){let t=new Image;return t.src=Nc(`texture/`+e+`.webp`),await t.decode(),t}var Rc={},zc=(e,t={})=>Rc[e]??=Bc(e,t);async function Bc(t,{colore:n=!0,ripeti:r=!1}){let i=new rt(await Lc(t));return i.colorSpace=n?te:``,i.anisotropy=8,r&&(i.wrapS=i.wrapT=e),i.needsUpdate=!0,i}var Vc=[`pietra`,`ciottoli`,`legno`,`tegole`,`velluto`,`pelliccia`,`ferro`,`cuoio`,`neve`,`ghiaccio`,`corteccia`,`lacca`],Hc=[[`opaco`,-1,1,0,0,.8,0,0],[`pietra`,0,.42,1,1.1,.86,0,0],[`ciottoli`,1,.42,1,1.2,.62,0,0],[`legno`,2,.55,1,.9,.8,0,0],[`legno_o`,2,.55,1,.9,.8,0,1],[`tegole`,3,.42,1,1.3,.7,0,0],[`velluto`,4,1.1,.75,.55,.92,0,0],[`pelliccia`,5,1.1,.35,.18,.95,0,0],[`ferro`,6,1.5,.6,.32,.44,.62,0],[`cuoio`,7,1.6,.85,.8,.6,0,0],[`neve`,8,.35,.8,.8,.8,0,0],[`ghiaccio`,9,.5,1,.3,.12,.1,0],[`corteccia`,10,.6,1,1.2,.9,0,0],[`lacca`,11,1.1,.85,.4,.32,.05,0],[`oro`,6,2.2,.55,.45,.36,.8,0],[`luce`,-1,1,0,0,.6,0,0],[`pelle`,-1,1,0,0,.62,0,0],[`foglie`,10,3,.4,.3,.75,0,0],[`brace`,-1,1,0,0,.5,0,0],[`acciaio`,6,1.8,.35,.3,.24,1,0],[`stoffa`,7,2.6,.6,.6,.95,0,0],[`gelo`,9,2,.3,.2,.08,.1,0],[`intonaco`,8,.6,.9,1.1,.93,0,0]],Uc=e=>Hc.map(t=>Number.isInteger(t[e])?t[e]+`.`:String(t[e])).join(`,`),Wc={uCol:{value:null},uNor:{value:null},uTempo:{value:0},uNebbia:{value:new V(`#16324a`)},uNebbiaLuna:{value:new V(`#4a86a0`)},uDensita:{value:.011},uQuota:{value:.045},uBase:{value:0},uVersoLuna:{value:new L(.4,.5,-.7).normalize()},uNeveCol:{value:new L(.7,.8,.92)},uBordoCol:{value:new L(.16,.34,.46)}};async function Gc(t=1024,n=()=>{}){let r=document.createElement(`canvas`);r.width=r.height=t;let o=r.getContext(`2d`,{willReadFrequently:!0}),s=Vc.length,c=[`-c`,`-n`].map(()=>new Uint8Array(t*t*4*s)),l=await Promise.all(Vc.flatMap(e=>[Lc(e+`-c`),Lc(e+`-n`)]));for(let e=0;e<s;e++)for(let r of[0,1])o.drawImage(l[2*e+r],0,0,t,t),c[r].set(o.getImageData(0,0,t,t).data,e*t*t*4),n(),r&&await new Promise(e=>setTimeout(e));let[u,d]=c.map(n=>{let r=new st(n,t,t,s);return r.format=m,r.wrapS=r.wrapT=e,r.minFilter=a,r.magFilter=i,r.generateMipmaps=!0,r.anisotropy=6,r.needsUpdate=!0,r});Wc.uCol.value=u,Wc.uNor.value=d}var Kc=`
uniform vec3 uNebbia,uNebbiaLuna,uVersoLuna;uniform float uDensita,uQuota,uBase;
vec3 nebbia(vec3 col,vec3 p){
  vec3 d=p-cameraPosition;float L=length(d);vec3 r=d/max(L,1e-4);
  float h0=(cameraPosition.y-uBase)*uQuota,k=r.y*uQuota*L;float q=exp(-max(h0,-2.))*(abs(k)<1e-3?1.:(1.-exp(-clamp(k,-6.,20.)))/k);
  float f=1.-exp(-uDensita*L*min(q,4.));float l=pow(max(0.,dot(r,uVersoLuna)),5.);
  return mix(col,mix(uNebbia,uNebbiaLuna,.15+.85*l),clamp(f,0.,1.));
}`;function qc({neve:e=0,bordo:t=0,scala:n=1,rest:r=!0}={}){let i=new hi({color:16777215,roughness:.8,metalness:0,side:r?2:0,shadowSide:2}),a=i.userData.u={uNeve:{value:e},uBordo:{value:t},uScala:{value:n},uDissolvi:{value:0},uLampo:{value:new V(0,0,0)},uBrace:{value:2.4},uLuce:{value:3.4},uFuoco:{value:0},uTono:{value:new V(1,1,1)}},o=t>0;return i.customProgramCacheKey=()=>`materia`+o,i.onBeforeCompile=e=>{Object.assign(e.uniforms,Wc,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 tinta;varying vec3 vTin,vRip,vRin,vMon,vMoN;flat varying int vStr;varying float vCaso;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vTin=tinta.rgb*tinta.rgb;vStr=int(tinta.a*255.+.5)/8;vRip=position;vRin=normal;vCaso=0.;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;vCaso=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.73);
#endif
vMon=(modelMatrix*wq).xyz;vMoN=mat3(modelMatrix)*wn;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
precision highp sampler2DArray;
uniform sampler2DArray uCol,uNor;uniform float uTempo,uNeve,uBordo,uScala,uDissolvi,uBrace,uLuce,uFuoco;uniform vec3 uLampo,uTono,uNeveCol,uBordoCol;
varying vec3 vTin,vRip,vRin,vMon,vMoN;flat varying int vStr;varying float vCaso;
const float DEN[${Hc.length}]=float[](${Uc(2)});const float FOR[${Hc.length}]=float[](${Uc(3)});const float RIL[${Hc.length}]=float[](${Uc(4)});const float RUG[${Hc.length}]=float[](${Uc(5)});const float MET[${Hc.length}]=float[](${Uc(6)});const float GIR[${Hc.length}]=float[](${Uc(7)});const float STR[${Hc.length}]=float[](${Uc(1)});
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n31(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 gTex;vec2 gUx,gUy;float gNev,gOrlo;int gS;
${Kc}`).replace(`#include <map_fragment>`,`
gS=clamp(vStr,0,${Hc.length-1});bool vic=dot(vViewPosition,vViewPosition)<500.;vec3 an=abs(vRin);if(vic)an+=.12*(n31(vRip*9.)-.5);
vec3 P=vRip*uScala,Px=dFdx(P),Py=dFdy(P);vec2 uv;
if(an.y>an.x&&an.y>an.z){uv=P.xz;gUx=Px.xz;gUy=Py.xz;}else if(an.x>an.z){uv=P.zy;gUx=Px.zy;gUy=Py.zy;}else{uv=P.xy;gUx=Px.xy;gUy=Py.xy;}
if(GIR[gS]>.5){uv=uv.yx;gUx=gUx.yx;gUy=gUy.yx;}
float den=DEN[gS];uv=uv*den+vCaso*7.;gUx*=den;gUy*=den;
gTex=vec3(.5,.5,.5);vec3 det=vec3(1.);
if(STR[gS]>=0.){vec3 q=textureGrad(uCol,vec3(uv,STR[gS]),gUx,gUy).rgb;det=q*q*3.;gTex=textureGrad(uNor,vec3(uv,STR[gS]),gUx,gUy).rgb;}
vec3 base=vTin*mix(vec3(1.),det,FOR[gS])*uTono;if(gS==18||gS==15)base*=.15;
gNev=0.;
if(uNeve>0.&&gS!=15&&gS!=18){float ny=normalize(vMoN).y*(gl_FrontFacing?1.:-1.);gNev=uNeve*smoothstep(.42,.72,ny+(vic?.34*(n31(vMon*2.3)-.5):0.)+.3*(n31(vMon*.7)-.5)+.25*(gTex.z-.5));base=mix(base,uNeveCol,gNev);}
diffuseColor.rgb=base;
gOrlo=0.;${o?``:`//`}if(uDissolvi>0.){float k=n31(vRip*7.)*.65+n31(vRip*19.)*.35;if(k<uDissolvi)discard;gOrlo=smoothstep(.09,0.,k-uDissolvi);}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=mix(clamp(RUG[gS]-(gTex.z-.5)*.35,.06,1.),.78,gNev);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=MET[gS]*(1.-gNev);`).replace(`#include <normal_fragment_maps>`,`
if(RIL[gS]>0.){vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 tt=q1p*gUx.x+q0p*gUy.x,bb=q1p*gUx.y+q0p*gUy.y;float dd=max(dot(tt,tt),dot(bb,bb));float sc=dd==0.?0.:inversesqrt(dd)*faceDirection;
vec2 nn=(gTex.xy*2.-1.)*RIL[gS]*(1.-gNev*.8);normal=normalize(tt*nn.x*sc+bb*nn.y*sc+normal);}`).replace(`#include <emissivemap_fragment>`,`
// luce calma, uguale in tutta la finestra; da lontano meno intensa, così i telai sottili non sfarfallano
if(gS==15){vec2 cs=floor(vMon.xz*.5);totalEmissiveRadiance+=vTin*uLuce*(.95+.05*sin(uTempo*1.3+cs.x*1.7+cs.y*2.9))*mix(1.,.55,smoothstep(18.,55.,length(vViewPosition)));}
if(gS==18)totalEmissiveRadiance+=vTin*uBrace*(.8+.2*sin(uTempo*2.3));
totalEmissiveRadiance+=uLampo*(.35+.65*pow(1.-abs(dot(normalize(vViewPosition),normal)),2.));
if(uBordo>0.){float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=uBordo*fr*uBordoCol*(.4+.6*clamp(normal.y+.4,0.,1.))*(diffuseColor.rgb*2.+.08);}
if(uFuoco>0.){float k=n31(vRip*4.2)*.62+n31(vRip*11.)*.38,w=n31(vRip*1.7+vec3(0.,-uTempo*.6,0.)),c=smoothstep(.055,.0,abs(k-.5))*(.35+1.3*w)+.03*smoothstep(.45,.9,w);totalEmissiveRadiance+=uFuoco*c*vec3(5.5,1.15,.16);}
totalEmissiveRadiance+=gOrlo*vec3(5.,1.3,.25);`).replace(`#include <fog_fragment>`,`gl_FragColor.rgb=nebbia(gl_FragColor.rgb,vMon);`)},i}function Jc(e){let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,Wc),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMonN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vMonN=(modelMatrix*q).xyz;}`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vMonN;
`+Kc).replace(`#include <fog_fragment>`,`gl_FragColor.rgb=nebbia(gl_FragColor.rgb,vMonN);`)},e.customProgramCacheKey=()=>`nebbia`+(e.userData.chiave||``),e}function Yc({g:e,ossa:t},n){let r=[],i={};t.forEach((e,t)=>{let n=new Sr;n.name=e.n,n.userData.riposo=new L(...e.h),i[e.n]=n,r.push(n)});let a=new It;t.forEach(e=>{let t=i[e.n];e.p?(i[e.p].add(t),t.position.copy(t.userData.riposo).sub(i[e.p].userData.riposo)):(a.add(t),t.position.copy(t.userData.riposo)),t.userData.base=t.position.clone()});let o=new xr(e,n),s=r.map(e=>new B().makeTranslation(-e.userData.riposo.x,-e.userData.riposo.y,-e.userData.riposo.z));return o.bindMode=`detached`,o.bind(new Er(r,s),new B),o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,{radice:a,ossa:i,maglia:o}}var Xc=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,Zc=(e,t,n={})=>new pi({vertexShader:Xc,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...n}),Qc={bassa:{pieno:0,min:.6,ombraOgni:2,campioni:0,ombra:1024,luci:4,scala:.7,strati:512},media:{pieno:2.5,min:.62,ombraOgni:2,campioni:2,ombra:1536,luci:4,scala:.85,strati:1024},alta:{pieno:12,min:.5,ombraOgni:1,campioni:4,ombra:2048,luci:6,scala:1,strati:1024}},$c=class{constructor(e,t){let n=this.r=new Mc({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});n.shadowMap.enabled=!0,n.shadowMap.type=1,n.toneMapping=0,n.info.autoReset=!1,n.setPixelRatio(1),this.q=t,this.scala=1,this.giro=0,n.shadowMap.autoUpdate=!1,this.cam=new ea(-1,1,1,-1,0,1),this.quad=new lr(new ni(2,2)),this.quad.frustumCulled=!1;let r={type:u,minFilter:i,magFilter:i,depthBuffer:!1};this.rt=new ot(4,4,{...r,depthBuffer:!0,samples:t.campioni}),this.liv=[0,1,2,3,4,5].map(()=>new ot(4,4,r)),this.giu=Zc(`uniform sampler2D t;uniform vec2 px;uniform float primo;varying vec2 u;
vec3 s(vec2 o){vec3 c=texture2D(t,u+o*px).rgb;if(primo>.5){c=min(c,vec3(24.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(.75,1.6,l);c/=1.+l*.12;}return c;}
void main(){vec3 c=s(vec2(0))*4.+s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));c+=2.*(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.5;gl_FragColor=vec4(max(c/12.,0.),1.);}`,{t:{value:null},px:{value:new I},primo:{value:0}}),this.su=Zc(`uniform sampler2D t;uniform vec2 px;uniform float k;varying vec2 u;void main(){vec3 c=vec3(0);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=texture2D(t,u+vec2(i,j)*px).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(c/16.*k,1.);}`,{t:{value:null},px:{value:new I},k:{value:1}},{blending:5,blendEquation:100,blendSrc:201,blendDst:201,transparent:!0}),this.u={t:{value:null},b:{value:null},px:{value:new I},tempo:{value:0},ferita:{value:0},grigio:{value:0},buio:{value:0},onda:{value:0},caldo:{value:0},espo:{value:1.12},nitido:{value:.35}},this.fine=Zc(`uniform sampler2D t,b;uniform vec2 px;uniform float tempo,ferita,grigio,buio,onda,caldo,espo,nitido;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 tono(vec3 x){vec3 a=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);float l=max(x.r,max(x.g,x.b)),m=(l*(2.51*l+.03))/(l*(2.43*l+.59)+.14);return clamp(mix(a,x/max(l,1e-4)*m,.55),0.,1.);}
void main(){vec2 d=u-.5;float r=dot(d,d);vec2 v=u-d*onda*.05*sin(length(d)*26.-tempo*30.);
vec2 ca=d*r*(.006+ferita*.02+onda*.03);vec3 c=vec3(texture2D(t,v-ca).r,texture2D(t,v).g,texture2D(t,v+ca).b);
vec3 n=(texture2D(t,v+vec2(px.x,0)).rgb+texture2D(t,v-vec2(px.x,0)).rgb+texture2D(t,v+vec2(0,px.y)).rgb+texture2D(t,v-vec2(0,px.y)).rgb)*.25;vec3 nn=c-n;c=max(c+nitido*clamp(nn,-.12,.12),0.);
c+=texture2D(b,v).rgb*.13;c*=espo;c=tono(c);
c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));
c=mix(c,c*vec3(.93,1.0,1.06)+vec3(-.004,.002,.012),1.-smoothstep(.1,.6,l));c=mix(c,c*vec3(1.05,1.,.94),smoothstep(.45,.95,l));c=mix(c,c*vec3(1.12,.95,.86),caldo);
c=mix(vec3(l),c,1.12);c=c*c*(3.-2.*c)*.28+c*.72;
c=mix(c,vec3(l)*vec3(.75,.8,.9),grigio);c*=1.-smoothstep(.16,.62,r)*.62;c=mix(c,vec3(.45,.02,.02)*(.4+l),ferita*smoothstep(.08,.5,r));
c+=(h(u*vec2(913.,517.)+fract(tempo))-.5)*.022;c*=1.-buio;gl_FragColor=vec4(c,1.);}`,this.u),addEventListener(`resize`,()=>this.misura()),this.misura(),this.media=16,this.lag=0}qualita(e){this.q=e,this.rt.samples=e.campioni,this.rt.dispose(),this.misura()}misura(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,1.5);this.r.setSize(e,t,!1);let r=this.r.domElement;r.width=e*n|0,r.height=t*n|0,this.r.setViewport(0,0,r.width,r.height),this.W=r.width,this.H=r.height,this.dim()}dim(){let e=this.scala*this.q.scala,t=Math.max(320,this.W*e|0),n=Math.max(180,this.H*e|0);this.w=t,this.h=n,this.rt.setSize(t,n);let r=t,i=n;for(let e of this.liv)r=Math.max(2,r>>1),i=Math.max(2,i>>1),e.setSize(r,i)}adatta(e){if(this.media+=(e-this.media)*.05,this.lag+=e/1e3,this.lag<1.2)return;this.lag=0;let t=this.scala;this.media>19.5?this.scala=Math.max(this.q.min,t*.88):this.media<14&&t<1&&(this.scala=Math.min(1,t*1.08)),t!==this.scala&&this.dim()}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.quad,this.cam)}disegna(e,t,n){let r=this.r;r.shadowMap.needsUpdate=this.giro++%this.q.ombraOgni===0,r.info.reset(),r.setRenderTarget(this.rt),r.clear(),r.render(e,t);let i=r.autoClear;r.autoClear=!1;let a=this.rt,o=this.giu.uniforms;for(let[e,t]of this.liv.entries())o.t.value=a.texture,o.px.value.set(1/a.width,1/a.height),o.primo.value=+!e,this.pass(this.giu,t),a=t;let s=this.su.uniforms;for(let e=5;e>0;e--)s.t.value=this.liv[e].texture,s.px.value.set(1/this.liv[e].width,1/this.liv[e].height),s.k.value=1,this.pass(this.su,this.liv[e-1]);this.u.t.value=this.rt.texture,this.u.b.value=this.liv[0].texture,this.u.px.value.set(1/this.w,1/this.h),this.u.tempo.value=n%100,this.pass(this.fine,null),r.autoClear=i}},{floor:el,abs:tl,min:nl,max:rl}=Math,il=new Map;function al(e,t,n=1e9){let r=e.uuid+t+n;if(il.has(r))return il.get(r);let i=e.attributes.position.array,a=e.attributes.normal.array,o=e.attributes.tinta.array,s=e.index.array,c=i.length/3,l=new Uint32Array(c),u=new Uint32Array(c),d=new Map,f=new Map,p=.2,m=(e,t=0,n=0,r=0)=>(el(i[e*3]/p+2e3)+t)*16777216+(el(i[e*3+1]/p+2e3)+n)*4096+el(i[e*3+2]/p+2e3)+r,h=new Set;for(let e=0;e<c;e++)if(o[e*4+3]>>3==15)for(let t=-1;t<2;t++)for(let n=-1;n<2;n++)for(let r=-1;r<2;r++)h.add(m(e,t,n,r));for(let e=0;e<c;e++){if(i[e*3+1]>n||h.has(m(e))){l[e]=d.size,d.set(-1-e,l[e]),u[e]=e;continue}let r=el(i[e*3]/t+500)*1048576+el(i[e*3+1]/t+500)*1024+el(i[e*3+2]/t+500),s=d.get(r);s===void 0&&d.set(r,s=d.size),l[e]=s;let c=a[e*3],p=a[e*3+1],g=a[e*3+2],_=tl(c),v=tl(p),y=tl(g),b=_>v&&_>y?c>0?0:1:v>y?p>0?2:3:g>0?4:5,x=s*2048+b*256+o[e*4+3],S=f.get(x);S===void 0?(f.set(x,e),u[e]=e):u[e]=S}let g=[],_=new Set;for(let e=0;e<s.length;e+=3){let t=s[e],n=s[e+1],r=s[e+2],i=l[t],a=l[n],o=l[r];if(i===a||a===o||i===o)continue;let c=nl(i,a,o),d=rl(i,a,o),f=c*4e10+(i+a+o-c-d)*2e5+d;_.has(f)||(_.add(f),g.push(u[t],u[n],u[r]))}let v=new zn;for(let t in e.attributes)v.setAttribute(t,e.attributes[t]);return v.setIndex(g),v.boundingSphere=e.boundingSphere,v.boundingBox=e.boundingBox,il.set(r,v),v}var ol=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),sl=`float h1(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`,cl=class{constructor(e,t=1500){this.max=t,this.sbuffo=[.5,.6,.75],this.v=[],this.lib=0;let n=new ra;n.setAttribute(`position`,new wn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.a=new Dr(new Float32Array(t*4),4).setUsage(j),this.b=new Dr(new Float32Array(t*4),4).setUsage(j),this.c=new Dr(new Float32Array(t*4),4).setUsage(j),n.setAttribute(`iA`,this.a),n.setAttribute(`iB`,this.b),n.setAttribute(`iC`,this.c),this.g=n;let r=new pi({uniforms:{...Wc},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 iA,iB,iC;varying vec2 u;varying vec4 c;varying float tp;varying vec3 w;
void main(){u=position.xy;c=iB;tp=floor(iC.w);float gira=fract(iC.w)*6.283;vec4 p=viewMatrix*vec4(iA.xyz,1.);vec2 q=position.xy;
vec3 v=(viewMatrix*vec4(iC.xyz,0.)).xyz;float L=length(v.xy);
if(tp<.5&&L>.01){vec2 d=v.xy/L;q=d*q.y*(1.+min(L*.5,9.))+vec2(-d.y,d.x)*q.x*.6;}else{float s=sin(gira),k=cos(gira);q=vec2(k*q.x-s*q.y,s*q.x+k*q.y);}
p.xy+=q*iA.w;w=iA.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 u;varying vec4 c;varying float tp;varying vec3 w;uniform float uTempo;${Kc}${sl}
void main(){float r=length(u),a;if(tp<.5)a=smoothstep(1.,.0,r);else if(tp<1.5)a=smoothstep(1.,.35,r)*(.55+.6*n2(u*2.2+w.xz*3.));else if(tp<2.5){a=smoothstep(1.,.0,r);a*=a*(.4+1.1*n2(u*1.6+w.xy*1.3+uTempo*.25));}else{float g=atan(u.y,u.x);a=smoothstep(.12,.0,abs(r-.72))*1.2+smoothstep(1.,.0,r)*.25;}
a=clamp(a,0.,1.);if(a<.004)discard;vec3 k=c.rgb;if(c.a>0.)k=nebbia(k,w);gl_FragColor=vec4(k*a*(c.a>0.?c.a:1.),a*c.a);}`});this.m=new lr(n,r),this.m.frustumCulled=!1,this.m.renderOrder=20,e.add(this.m)}una(e){this.v.length>=this.max&&this.v.shift(),e.e=0,e.gr??=0,e.at??=0,e.cr??=0,e.a??=1,e.tipo??=0,e.gira=Math.random(),this.v.push(e)}scintille(e,t,n=[4,2,.7],r=6,i=null){for(let a=0;a<t;a++){let t=ol(6.28),a=ol(-.4,1);this.una({x:e.x,y:e.y,z:e.z,vx:Math.cos(t)*r*ol(.2,1)+(i?.x||0)*r*.7,vy:a*r*.8+1.5,vz:Math.sin(t)*r*ol(.2,1)+(i?.z||0)*r*.7,r:ol(.015,.04),v:ol(.2,.6),c:n,a:0,gr:14,at:1.2})}}neve(e,t,n=2.5,r=.16){for(let i=0;i<t;i++){let t=ol(6.28),i=ol(.2,1)*n;this.una({x:e.x+Math.cos(t)*.15,y:e.y+ol(.1),z:e.z+Math.sin(t)*.15,vx:Math.cos(t)*i,vy:ol(.3,1)*n*.8,vz:Math.sin(t)*i,r:ol(.4,1)*r,v:ol(.4,.95),c:this.sbuffo,a:.65,gr:4.5,at:2.4,cr:.5,tipo:1})}}fumo(e,t,n=[.16,.18,.22],r=.4,i=1.6,a=.8,o=.4){for(let s=0;s<t;s++)this.una({x:e.x+ol(-.3,.3),y:e.y+ol(.2),z:e.z+ol(-.3,.3),vx:ol(-.6,.6),vy:ol(.3,1)*a,vz:ol(-.6,.6),r:ol(.6,1.2)*r,v:ol(.6,1)*i,c:n,a:o,cr:1.1,at:.8,tipo:2})}braci(e,t,n=.5,r=[3.2,.9,.15]){for(let i=0;i<t;i++)this.una({x:e.x+ol(-n,n),y:e.y+ol(.2),z:e.z+ol(-n,n),vx:ol(-.5,.5),vy:ol(.6,2),vz:ol(-.5,.5),r:ol(.012,.03),v:ol(.7,1.9),c:r,a:0,gr:-.6,at:.5,onda:1})}passo(e,t){let n=this.a.array,r=this.b.array,i=this.c.array,a=0,o=0;for(let s of this.v){if(s.e+=e,s.e>=s.v)continue;this.v[o++]=s;let c=Math.exp(-s.at*e);s.vx*=c,s.vy=s.vy*c-s.gr*e,s.vz*=c,s.onda&&(s.vx+=Math.sin(t*5+s.gira*40)*e*2.4,s.vz+=Math.cos(t*4+s.gira*60)*e*2.4),s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.suolo!==void 0&&s.y<s.suolo&&(s.y=s.suolo,s.vy*=-.35,s.vx*=.6,s.vz*=.6);let l=s.e/s.v,u=Math.min(1,l*8)*(1-l)**(s.tipo?1:.6);n[a]=s.x,n[a+1]=s.y,n[a+2]=s.z,n[a+3]=s.r*(1+s.cr*s.e*2),s.a?(r[a]=s.c[0],r[a+1]=s.c[1],r[a+2]=s.c[2],r[a+3]=s.a*u):(r[a]=s.c[0]*u,r[a+1]=s.c[1]*u,r[a+2]=s.c[2]*u,r[a+3]=0),i[a]=s.vx,i[a+1]=s.vy,i[a+2]=s.vz,i[a+3]=s.tipo+s.gira*.99,a+=4}this.v.length=o,this.g.instanceCount=o;for(let e of[this.a,this.b,this.c])e.clearUpdateRanges(),e.addUpdateRange(0,a),e.needsUpdate=!0}},ll=class{constructor(e,t=260){let n=new ra;n.setAttribute(`position`,new wn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.g=n,this.n=0,this.l=[],this.a=new Dr(new Float32Array(t*4),4),this.b=new Dr(new Float32Array(t*4),4),n.setAttribute(`iA`,this.a),n.setAttribute(`iB`,this.b),n.instanceCount=0;let r=new pi({uniforms:{...Wc},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 iA,iB;varying vec2 u;varying vec4 c;varying float f,s;varying vec3 w;uniform float uTempo;
void main(){u=position.xy;c=iB;f=floor(iA.w/100.);float r=iA.w-f*100.;s=fract(iA.x*1.37+iA.z*.73);w=iA.xyz;vec4 p=viewMatrix*vec4(iA.xyz,1.);
if(f>.5){vec4 b=viewMatrix*vec4(iA.xyz+vec3(0.,(position.y*.5+.5)*r*2.6,0.),1.);b.x+=position.x*r;p=b;}else{float d=-p.z;p.xy+=position.xy*r;p.z+=.4;c*=smoothstep(.5,3.,d);}gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 u;varying vec4 c;varying float f,s;varying vec3 w;uniform float uTempo;${Kc}${sl}
void main(){vec3 k;float d=exp(-uDensita*.8*length(w-cameraPosition));if(f<.5){float r=length(u);float a=pow(max(0.,1.-r),2.6);k=c.rgb*a*(.9+.1*sin(uTempo*11.+s*40.));}
else{float y=u.y*.5+.5,t=uTempo*1.7+s*30.;float n=n2(vec2(u.x*2.2+s*9.,y*2.6-t*1.5))*.6+n2(vec2(u.x*5.+s*4.,y*5.-t*2.7))*.4;float x=abs(u.x+(n-.5)*.75*y)*(1.05+y*.9);float a=smoothstep(.78-y*.55,.05,x)*smoothstep(1.05,.25,y+n*.45)*smoothstep(0.,.1,y);k=mix(vec3(2.6,.5,.06),vec3(3.6,2.1,.75),smoothstep(.25,.9,a*(1.2-y*.6)))*a*c.rgb;}
gl_FragColor=vec4(k*d*c.a,0.);}`});this.m=new lr(n,r),this.m.frustumCulled=!1,this.m.renderOrder=15,e.add(this.m)}metti(e,t,n,r,i,a=0,o=1){let s=this.n++;return this.a.array.set([e,t,n,r+a*100],s*4),this.b.array.set([...i,o],s*4),this.g.instanceCount=this.n,this.a.needsUpdate=this.b.needsUpdate=!0,s}forza(e,t){this.b.array[e*4+3]=t,this.b.needsUpdate=!0}sposta(e,t,n,r){this.a.array.set([t,n,r],e*4),this.a.needsUpdate=!0}};function ul(e,t=2600){let n=new zn,r=new Float32Array(t*3),i=new Float32Array(t);for(let e=0;e<t;e++)r[e*3]=Math.random(),r[e*3+1]=Math.random(),r[e*3+2]=Math.random(),i[e]=Math.random();n.setAttribute(`position`,new wn(r,3)),n.setAttribute(`s`,new wn(i,1));let a={...Wc,uVento:{value:new I(.6,.25)},uAlt:{value:900},uForza:{value:1},uCol:{value:new L(.62,.72,.85)},uVel:{value:1}},o=new qr(n,new pi({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`attribute float s;uniform float uTempo,uAlt,uForza,uVel;uniform vec2 uVento;varying float a;
void main(){vec3 B=vec3(34.,17.,34.);vec3 p=position*B;float v=1.1+s*1.2;p.y-=uTempo*v*uVel;p.xz+=uVento*uTempo*(1.3+s)+vec2(sin(uTempo*(.7+s)+s*40.),cos(uTempo*(.6+s*.7)+s*70.))*.5;
vec3 o=cameraPosition-B*.5+vec3(0.,2.,0.);p=mod(p-o,B)+o;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;float d=-q.z;gl_PointSize=clamp(uAlt*(.018+.03*s*s)/max(d,.4),1.,26.);a=smoothstep(.4,2.,d)*smoothstep(18.,9.,d)*(.35+.65*s)*uForza;}`,fragmentShader:`varying float a;uniform vec3 uNebbiaLuna,uCol;void main(){float r=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.2,r)*a*.75;if(k<.01)discard;gl_FragColor=vec4(mix(uCol,uNebbiaLuna,.2),k);}`}));return o.frustumCulled=!1,o.renderOrder=25,e.add(o),o.userData.u=a,o}function dl(e,t){let n=new ra;n.setAttribute(`position`,new wn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute(`iA`,new Dr(new Float32Array(t.flat()),4)),n.instanceCount=t.length;let r=new lr(n,new pi({uniforms:{...Wc},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 iA;varying vec2 u;varying float s,a;uniform float uTempo;void main(){u=position.xy;s=fract(iA.x*.317+iA.z*.713);vec3 c=iA.xyz;c.x+=sin(uTempo*.06+s*6.28)*5.;vec4 p=viewMatrix*vec4(c,1.);p.xy+=position.xy*vec2(iA.w,iA.w*.3);float d=-p.z;a=smoothstep(3.,11.,d)*smoothstep(75.,40.,d);gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 u;varying float s,a;uniform float uTempo;uniform vec3 uNebbia,uNebbiaLuna;${sl}void main(){float n=n2(u*vec2(2.4,1.2)+s*20.+uTempo*.05)*.6+n2(u*vec2(5.,2.6)-uTempo*.07+s*9.)*.4;float k=smoothstep(1.,.1,length(u*vec2(1.,1.)))*smoothstep(.28,.85,n)*a*.42;if(k<.004)discard;gl_FragColor=vec4(mix(uNebbia,uNebbiaLuna,.55)*1.15,k);}`}));return r.frustumCulled=!1,r.renderOrder=12,e.add(r),r}var fl=class{constructor(e,t=[.5,.75,1],n=22){this.n=n,this.p=[],this.g=new zn,this.pos=new wn(new Float32Array(n*6),3).setUsage(j),this.k=new wn(new Float32Array(n*4),2).setUsage(j),this.g.setAttribute(`position`,this.pos),this.g.setAttribute(`k`,this.k);let r=[];for(let e=0;e<n-1;e++)r.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);this.g.setIndex(r),this.m=new lr(this.g,new pi({uniforms:{col:{value:new L(...t)}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`attribute vec2 k;varying vec2 v;void main(){v=k;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform vec3 col;void main(){float a=v.x*v.x*smoothstep(0.,.55,v.y)*(.25+.75*smoothstep(.55,1.,v.y));gl_FragColor=vec4(col*a,a);}`})),this.m.frustumCulled=!1,this.m.renderOrder=18,this.m.visible=!1,e.add(this.m)}passo(e,t,n,r){if(r){let e=this.p[0];if(e&&this.p.length>0){let r=e.b.distanceTo(n),i=Math.min(3,Math.floor(r/.25));for(let r=1;r<=i;r++){let a=r/(i+1);this.p.unshift({a:e.a.clone().lerp(t,a),b:e.b.clone().lerp(n,a),v:1})}}this.p.unshift({a:t.clone(),b:n.clone(),v:1})}for(let t of this.p)t.v-=e*6;if(this.p=this.p.filter(e=>e.v>0).slice(0,this.n),this.m.visible=this.p.length>1,this.m.visible){for(let e=0;e<this.n;e++){let t=this.p[Math.min(e,this.p.length-1)];this.pos.setXYZ(e*2,t.a.x,t.a.y,t.a.z),this.pos.setXYZ(e*2+1,t.b.x,t.b.y,t.b.z);let n=e<this.p.length?t.v:0;this.k.setXY(e*2,n,0),this.k.setXY(e*2+1,n,1)}this.pos.needsUpdate=this.k.needsUpdate=!0}}},pl=class{constructor(e,t=18){this.l=[];for(let n=0;n<t;n++){let t={r:{value:0},c:{value:new L},k:{value:0},tipo:{value:0},t:{value:0},f:{value:0}},n=new lr(new ni(2,2).rotateX(-Math.PI/2),new pi({uniforms:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,blending:2,vertexShader:`varying vec2 u;void main(){u=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform float r,k,tipo,t,f;uniform vec3 c;${sl}void main(){float d=length(u),g=atan(u.y,u.x);float a;if(tipo<.5){float n=n2(vec2(g*6.,t*3.))*.5+n2(vec2(g*17.,d*9.))*.5;a=smoothstep(.0,.8,(d-.55)/.42)*smoothstep(1.,.93,d)*(.4+n);}else if(tipo<1.5){float o=smoothstep(.05,.0,abs(d-.95)),i=smoothstep(f+.02,f-.02,d)*.35*(1.-step(1.,d));a=o+i+smoothstep(.03,0.,abs(d-f))*.8*step(d,1.);a*=.75+.25*sin(t*18.);}else{float n=n2(u*5.+t*.4)*.6+n2(u*13.)*.4;a=smoothstep(1.,.2,d)*smoothstep(.45,.75,n+(.5-d)*.5);}if(a<.01)discard;gl_FragColor=vec4(c*a*k,a*k);}`}));n.visible=!1,n.renderOrder=11,n.frustumCulled=!1,e.add(n),this.l.push({m:n,u:t})}}prendi(){return this.l.find(e=>!e.m.visible)||this.l[0]}onda(e,t,n,r,i=.5,a=[1.4,1.8,2.4]){let o=this.prendi();return o.m.visible=!0,o.m.position.set(e,t+.06,n),o.u.c.value.set(...a),o.u.tipo.value=0,o.e=0,o.d=i,o.R=r,o}avviso(e,t,n,r,i,a=[2.2,.25,.1]){let o=this.prendi();return o.m.visible=!0,o.m.position.set(e,t+.07,n),o.u.c.value.set(...a),o.u.tipo.value=1,o.e=0,o.d=i,o.R=r,o}brace(e,t,n,r,i,a=[2.4,.6,.1]){let o=this.prendi();return o.m.visible=!0,o.m.position.set(e,t+.05,n),o.u.c.value.set(...a),o.u.tipo.value=2,o.e=0,o.d=i,o.R=r,o}passo(e){for(let t of this.l){if(!t.m.visible)continue;t.e+=e;let n=t.e/t.d;if(n>=1){t.m.visible=!1;continue}let r=t.u.tipo.value;if(t.u.t.value+=e,t.u.f.value=n,r===0){let e=1-(1-n)**2.2;t.m.scale.setScalar(Math.max(.01,t.R*e)),t.u.k.value=(1-n)**1.2}else t.m.scale.setScalar(t.R),t.u.k.value=r===1?Math.min(1,n*6):Math.min(1,n*8)*(1-n)}}},{sin:ml,hypot:hl,min:gl,max:_l,floor:vl}=Math,yl=(e,t,n)=>(n=gl(1,_l(0,(n-e)/(t-e))),n*n*(3-2*n)),bl=7,W=(e=1,t)=>{bl=bl*16807%2147483647;let n=bl/2147483647;return t===void 0?n*e:e+n*(t-e)},xl=(e,t)=>{let n=ml(e*127.1+t*311.7)*43758.5453;return n-vl(n)},Sl=(e,t)=>{let n=vl(e),r=vl(t),i=e-n,a=t-r;return i=i*i*(3-2*i),a=a*a*(3-2*a),(xl(n,r)*(1-i)+xl(n+1,r)*i)*(1-a)+(xl(n,r+1)*(1-i)+xl(n+1,r+1)*i)*a},G={x:0,z:-232,r:22.3,y:4},Cl={x:0,z:-168,r:15.2},wl;function Tl(e){wl=e,Object.assign(G,e.arena),bl=7}var El=()=>wl.zone,Dl=(e,t,[n,r,i,a])=>{let o=i-n,s=a-r,c=o*o+s*s,l=c?gl(1,_l(0,((e-n)*o+(t-r)*s)/c)):0;return[n+o*l,r+s*l]};function Ol(e,t){let n=-1e9;for(let r of wl.zone){let[i,a]=Dl(e,t,r),o=r[4]-hl(e-i,t-a);o>n&&(n=o)}return n}var K=(e,t)=>wl.quota(e,t),kl=(e,t)=>wl.terreno(e,t),{sin:Al,cos:jl,hypot:Ml,min:Nl,max:Pl,abs:Fl,PI:Il,atan2:Ll}=Math,Rl=[1,.55,.2],zl=[1,.42,.12],Bl=new zr,Vl=new B,Hl=new jn,Ul=class{constructor(e,t,n){this.L=n,Tl(n),this.radice=e,e=new It,this.radice.add(e),this.scena=e,this.q=t,this.bracieri=[],this.porte=[],this.solidi=[],this.muri=[],this.luci=[],this.pezzi={},this.fuochi=new ll(e),this.blocco=null}async crea(e=()=>{}){let t=this.scena,n=this.L;this.matN=qc({neve:n.neve.k}),this.mat=qc({neve:0}),this.matA=qc({neve:.75,scala:1}),this.matA.userData.u.uLuce.value=2.2,this.matN.userData.u.uLuce.value=5.5,this.mat.userData.u.uLuce.value=6,n.disponi(this),e();let r=Object.keys(this.pezzi);await Promise.all(r.map(t=>Ic(t).then(()=>e())));let i=new Ft;this.gruppi=[],this.folle=[];for(let e of r){let{g:n}=await Ic(e),r={},a=t=>t.includes(`n`)?this.mat:e===`albero`?this.matA:this.matN;for(let t of this.pezzi[e])(r[(t.grande?`g`:t.tieni?`t`:``)+(t.nn?`n`:``)+(t.noomb?`o`:``)]??=[]).push(t);for(let e in r){let o=r[e],s=o.map(e=>(i.position.set(e.x,e.y,e.z),i.rotation.set(e.ix||0,e.g,e.iz||0,`YXZ`),i.scale.setScalar(e.s),i.updateMatrix(),i.matrix.clone())),c=!o[0].noomb&&!o[0].grande,l=(n,r)=>{let i=new Fr(n,a(e),o.length);return i.castShadow=r,i.receiveShadow=!o[0].grande,i.renderOrder=2,i.matrixAutoUpdate=!1,t.add(i),i};if(e[0]===`g`||e[0]===`t`){let t=l(n,c);s.forEach((e,n)=>t.setMatrixAt(n,e)),t.computeBoundingSphere(),this.gruppi.push({m:t,c:t.boundingSphere.center,r:t.boundingSphere.radius,g:e[0]===`g`});for(let e of o)e.tieni&&(this[e.tieni]=t);continue}let u=n.index.count>4500,d=u?al(n,.045):n,f=u?al(n,.14):n,p=u?al(n,.36):n,m=[l(n,c),l(d,c),l(f,c),l(p,!1)];for(let[e,t]of m.entries())t.renderOrder=e*2-4,t.frustumCulled=!1,t.instanceMatrix.setUsage(j);let h=n.boundingSphere;this.folle.push({liv:m,l:s.map(e=>({q:e,c:h.center.clone().applyMatrix4(e),r:h.radius*e.getMaxScaleOnAxis()}))})}}await this.suolo(),e(),await this.cielo(),e(),n.id===`natale`&&(await this.vetri(),this.stendardi()),this.nebbie(),n.cielo.mare!==void 0&&this.mare(n.cielo.mare),this.luciVere(),n.foschia.length&&dl(t,n.foschia.map(e=>[W(-14,14),n.bassa(e)+W(.4,1.4),e,W(6,11)]))}p(e,t,n,r=0,i={}){(this.pezzi[e]??=[]).push({x:t,z:n,y:i.y??kl(t,n)-(i.giu||0),g:r,s:i.s||1,...i})}solido(e,t,n,r={}){this.solidi.push({x:e,z:t,r:n,...r})}muro(e,t,n,r,i,a){this.muri.push({x:e,z:t,w:n/2,d:r/2,c:jl(i),s:Al(i),h:a+kl(e,t),R:Ml(n,r)/2})}luce(e,t,n,r,i,a,o=.9){let s={x:e,y:t,z:n,c:r,k:i,r:a,f:this.fuochi.metti(e,t,n,o,r.map(e=>e*.55),0),on:1};return this.luci.push(s),s}fiamma(e,t,n,r,i=1){return this.fuochi.metti(e,t,n,r,[1,1,1],1,i)}bordo(e,{d:t=.6,passo:n=1,o:r=()=>({}),muro:i,se:a=()=>!0}={}){let o=[],s=(s,c,l,u)=>{if(Ol(s,c)>-t*.6||!a(s,c)||o.some(e=>Ml(e[0]-s,e[1]-c)<n*.62))return;o.push([s,c]);let d=Ll(-l,-u),f=r();this.p(e,s,c,f.g??d,{giu:.08,...f}),i&&this.muro(s,c,...i.slice(0,2),d,i[2])};for(let[e,r,i,a,o]of El()){let c=i-e,l=a-r,u=Ml(c,l),d=o+t,f=u?Ll(l,c):0;if(u)for(let t=0;t<=u/n;t++){let i=t*n/u;if(i<=1)for(let t of[-1,1]){let n=-l/u*t,a=c/u*t;s(e+c*i+n*d,r+l*i+a*d,n,a)}}let p=Math.ceil(2*Il*d/n);for(let t=0;t<p;t++){let n=f+Il/2+t*2*Il/p,o=jl(n),m=Al(n),h=u&&o*c+m*l>0;s((h?i:e)+o*d,(h?a:r)+m*d,o,m)}}}natale(){let e=(e,t,n)=>{let r=K(e,t);this.p(`lampione`,e,t,n,{y:r}),this.solido(e,t,.28),this.luce(e+.62*jl(n),r+3.25,t-.62*Al(n),Rl,30,11,1.5)},t=(e,t,n,r)=>{let i=[[6.4,5.6,9,[-2.13,0]],[5,6.2,12],[8.6,6,10]][e];this.p(`casa`+e,t,n,r),this.muro(t,n,i[0],i[1]+.6,r,i[2]);let a=[[-1,2],[2.45,2.3],[2.6,2.2]][e];this.luce(t+a[0]*jl(r)+(i[1]/2+.7)*Al(r),kl(t,n)+1.95,n-a[0]*Al(r)+(i[1]/2+.7)*jl(r),Rl,13,8,.9)};this.falo(-3,-1.5);for(let[e,t,n]of[[-5.6,2.5,.6],[5.4,-2.5,-.5],[-3.4,-13,.3],[6.6,-20,-.4]])this.p(`lapide`,e,t,n,{y:K(e,t)-.05});let n=0;for(let e=0;e<2600&&n<150;e++){let e=W(-44,44),t=W(17,-50),r=Ol(e,t);if(r>-1.1||t<-40&&Fl(e)<13||this.pezzi.t?.some(n=>Ml(n.x-e,n.z-t)<(r>-7?2.1:3)))continue;(this.pezzi.t??=[]).push({x:e,z:t}),n++;let i=r>-9?W()<.24?`morto`:W()<.5?`abete`:`abete2`:`abete_l`;this.p(i,e,t,W(6.28),{s:W(.75,1.25),giu:.25,noomb:r<-13}),i===`morto`&&r>-4&&this.luce(e,kl(e,t)+2.6,t,Rl,7,6,.8)}delete this.pezzi.t;for(let e=0;e<26;e++){let e=W(6,-44),t=W()<.5?-1:1,n=0;for(let r=0;r<60&&Ol(n,e)>-.2;r++)n+=t*.3;this.p(`rocce`,n+t*.6,e,W(6.28),{s:W(.45,1),giu:.15})}e(-3.9,-9,.2),e(6.3,-15,Il-.2),e(-4.6,-34,.3),e(-3.1,-45.5,.1);for(let[e,t,n]of[[-6.2,-18,1.2],[5.2,-32,-1.7],[4.9,-29,-1.5],[4.7,-41,-1.6]])this.p(`recinto`,e,t,n,{y:K(e,t)});this.p(`palla`,-7.5,-33,1),this.p(`cavallo`,-13,-34.4,.8,{y:K(-13,-34)}),this.p(`candele`,-14.2,-31.5,0,{y:K(-14,-31.5)}),this.luce(-14.2,K(-14,-31)+.7,-31.5,Rl,10,7,.8);for(let e of[-50,-112]){this.p(`arco`,0,e,0,{y:0});for(let t of[-1,1]){this.muro(t*4.3,e,3.2,3,0,9),this.luce(t*2.75,3.2,e+1.5,Rl,16,9,1.2);for(let n=0;n<7;n++)this.p(`muro`,t*(7.6+n*3.9),e+W(-.3,.3),W(-.05,.05),{s:1.15,giu:0}),n<3&&this.muro(t*(7.6+n*3.9),e,4,1,0,2.4)}}for(let[e,n,r,i]of[[0,-9.4,-58.6,Il/2],[2,-9.8,-66.9,Il/2+.06],[1,10.4,-58,-Il/2],[0,10.8,-65.4,-Il/2-.05],[2,-10.6,-98,Il/2-.05],[1,9.2,-97.6,-Il/2],[0,8.8,-104.6,-Il/2],[1,-9.8,-106,Il/2]])t(e,n,r,i);for(let[e,n]of[[0,-47],[1,-76],[2,-106],[0,-137],[2,47],[1,133]]){let r=n*Il/180;t(e,17.4*Al(r),-82+17.4*jl(r),r+Il)}for(let[e,t,n,r]of[[2,27,-74.6,Il],[0,25,-90,0],[1,30.5,-82,-Il/2],[1,-27,-60,1.2],[0,-28,-74,1.6],[2,-29,-92,1.7],[0,26,-60,-1.4],[1,24,-104,-1.7],[2,-25,-108,1.4],[1,-20,-47,.2],[1,22,-48,-.2]])this.p(`casa`+e,t,n,r),this.muro(t,n,7,6.5,r,10);for(let[e,t,n]of[[13.6,-79.5,0],[17.5,-79.5,0],[13.6,-84.5,Il],[17.5,-84.5,Il]])this.p(`muro`,e,t,n),this.muro(e,t,4,1,n,2.6);this.p(`fontana`,0,-82,0,{y:0}),this.solido(0,-82,2.95,{h:2.5}),e(-4,-56,0),e(4.3,-70.5,Il),e(-7.4,-74.4,-.6),e(7.6,-89.5,2.6),e(-7,-90.6,.6),e(4,-95.5,Il),e(-4.9,-102.5,0),e(13,-80.6,-1.5),this.falo(6.8,-74.6);for(let[e,t,n,r]of[[`regali`,-3.4,-61.5,.3],[`cavallo`,4.6,-62.5,-1.3],[`regali`,5.4,-91,-.6],[`palla`,-5,-72.8,0],[`palla`,-8.9,-86,1],[`candele`,3.6,-54.6,0],[`candele`,-3.9,-94.6,0],[`regali`,25.6,-79.4,.4],[`candele`,26.4,-84.6,0],[`cavallo`,-3.9,-105.5,1.9],[`pilastro`,-3.4,-108.6,0],[`pilastro`,3.4,-108.6,0],[`regali`,-10.2,-78.4,1.2],[`lapide`,9.6,-86.6,-1.2]])this.p(e,t,n,r,{y:K(t,n)}),this.solido(t,n,{regali:1.05,cavallo:.6,palla:.62,candele:.4,pilastro:.65,lapide:.5}[e]);for(let[e,t]of[[3.6,-54.6],[-3.9,-94.6],[26.4,-84.6],[-3.4,-108],[3.4,-108]])this.luce(e,.8,t,Rl,8,6,.8);for(let e=0;e<6;e++)this.p(`ponte`,0,-119-e*6,0,{y:0});for(let e of[-122,-134,-146])for(let t of[-1,1])this.p(`candele`,t*2.72,e+3,0,{y:.98,s:.8}),this.luce(t*2.7,1.5,e+3,Rl,11,8,1);for(let[e,t,n,r]of[[-13,-113.5,1.5,-6],[14,-114,1.6,-7],[-14,-153,1.7,-7],[14,-153,1.6,-7],[-30,-113,2,-6],[31,-114,2.1,-6],[-34,-152,2.2,-6],[34,-152,2.2,-6],[-24,-134,1.4,-20],[26,-128,1.6,-21]])this.p(`rupe`,e,t,W(6.28),{s:n,y:r,noomb:1});for(let[e,t]of[[-7,-116],[7,-115.6],[-11,-116.5],[12,-116],[-7,-151.2],[7.4,-151]])this.p(`abete`,e,t,W(6),{s:.8,y:-.3});this.p(`cancello`,0,-153,0,{y:0});for(let e of[-1,1]){this.p(`pilastro`,e*3,-153,0,{y:0,s:1.25}),this.p(`ala`,e*23.5,-168,-e*Il/2,{y:0,noomb:0}),this.muro(e*27,-168,20,9,-e*Il/2,16);for(let t=0;t<4;t++){let n=.42+t*.27;this.p(`recinto`,e*16.2*Al(n),-168+16.2*jl(n),e*n,{y:0}),this.p(`recinto`,e*16.2*Al(Il-n),-168+16.2*jl(Il-n),e*(Il-n),{y:0})}}this.p(`arco`,0,-184.6,0,{y:0});for(let e of[-1,1])this.muro(e*4.3,-184.6,3.2,3,0,9),this.luce(e*2.75,3.2,-183.1,Rl,16,9,1.2);for(let t of[.75,2.35,3.95,5.5])e(13.4*Al(t),-168+13.4*jl(t),t+Il/2);this.p(`slitta`,10.8,-159.6,-2.2,{y:0}),this.solido(10.8,-159.6,1.7),this.p(`regali`,-11.6,-160.4,.5,{y:0}),this.solido(-11.6,-160.4,1),this.p(`regali`,-11.4,-177,2,{y:0}),this.solido(-11.4,-177,1),this.p(`cavallo`,11.8,-176.4,-2,{y:0}),this.solido(11.8,-176.4,.7),this.falo(-9,-191),this.p(`abete`,-14.5,-189,0,{s:.8}),this.p(`abete2`,-13.5,-194.4,2,{s:.8}),this.p(`abete`,6.5,-189,1,{s:.7}),this.p(`abete2`,7.4,-193,1,{s:.8}),this.p(`rocce`,-5.8,-195.6,1);for(let e of[-1,1])this.p(`rupe`,e*17,-201,e,{s:1.5,y:-6.5});e(4,-192.6,Il),this.p(`scalinata`,0,-194,0,{y:0});for(let e of[-1,1])this.p(`colonna`,e*5.4,-204.2,0,{y:3.6,s:.72}),this.braciere(e*5.4,8.712,-204.2,.75),this.solido(e*5.4,-204.2,1.2),this.muro(e*5.4,-204.2,1.6,1.6,0,9);let{x:r,z:i,y:a}=G;for(let e=0;e<30;e++){let t=e*2*Il/30;t<.19||t>2*Il-.19||Fl(t-Il)<.2||this.p(`balaustra`,r+23.3*Al(t),i+23.3*jl(t),t,{y:a})}for(let e=0;e<10;e++){let t=(e+.5)*2*Il/10,n=r+25.4*Al(t),o=i+25.4*jl(t);this.p(`colonna`,n,o,t+Il,{y:a-.2}),this.bracieri.push(this.braciere(n,a+7,o,1)),this.muro(n,o,1.8,1.8,t,8)}this.p(`trono`,0,-254.6,0,{y:a}),this.solido(0,-259.8,3.6),this.muro(0,-259,6,4,0,6),this.p(`slitta`,13.6,-254.8,-.7,{y:a,iz:.12,s:1.25}),this.p(`regali`,10.4,-256.6,.4,{y:a,s:1.5}),this.p(`regali`,18.5,-250.6,-.6,{y:a,s:1.2}),this.p(`palla`,-9.4,-255.4,.4,{y:a+.2,s:1.6}),this.p(`regali`,-11.5,-256,.9,{y:a,s:1.3}),this.p(`globo`,-20,-253,.4,{y:a}),this.muro(-20,-253,6,6,0,9),this.globo={x:-20,y:a+2.55,z:-253,r:3.05},this.p(`albero`,0,-273,0,{y:a-.4,grande:1});for(let[e,t,n]of[[-5,11,-262],[4,9,-261],[0,16,-264],[-9,14,-266],[9,15,-266]])this.luce(e,t,n,Rl,55,24,3.5);this.p(`facciata`,-31,-296,.42,{y:3,s:1.35,noomb:1,grande:1}),this.p(`guglia`,-46,-290,.42,{y:3,s:1.1,noomb:1,grande:1}),this.p(`guglia`,-17,-303,.42,{y:3,s:1.25,noomb:1,grande:1}),this.p(`ala`,-58,-280,.8,{y:2,s:1.2,noomb:1,grande:1}),this.p(`ala`,32,-294,-.42,{y:3,s:1.25,noomb:1,grande:1}),this.p(`guglia`,47,-286,-.5,{y:2,s:.9,noomb:1,grande:1}),this.p(`ala`,58,-272,-.9,{y:0,s:1.1,noomb:1,grande:1}),this.ros={x:-31,y:3,z:-296,g:.42,s:1.35};for(let[e,t,n]of[[-36,-222,1.5],[37,-226,1.6],[-40,-244,1.7],[42,-246,1.7],[-30,-206,1.5],[31,-207,1.5]])this.p(`rupe`,e,t,W(6),{s:n,y:-12,noomb:1});for(let[e,t]of[[-24,-262],[-28,-268],[24,-262],[27,-268],[20,-272],[-18,-276]])this.p(`abete_l`,e,t,W(6),{y:a-.3,s:1.2,noomb:1})}braciere(e,t,n,r){let i=this.luce(e,t+.9*r,n,zl,52*r,17,2.6*r);return i.fi=[this.fiamma(e,t+.25*r,n,.62*r),this.fiamma(e+.2*r,t+.25*r,n+.1,.42*r)],i}falo(e,t){let n=K(e,t);this.p(`falo`,e,t,W(6),{y:n}),this.solido(e,t,.85,{h:1});let r=(this.falò??=[]).length,i=this.luce(e,n+.9,t,zl,9,5,1.2);i.fi=[this.fiamma(e,n+.12,t,.36,.25),this.fiamma(e+.12,n+.12,t-.1,.26,.25)],this.falò.push({x:e,z:t,y:n,l:i,i:r,acceso:!1})}accendi(e){e.acceso=!0,e.l.k=17,e.l.r=13,this.fuochi.forza(e.l.fi[0],1.1),this.fuochi.forza(e.l.fi[1],1)}async suolo(){let e=await zc(`arena-pavimento`),t=this.L.suolo,n=this.L.pezzi,r=e=>({value:new L(...e)});this.tracce=new Wl;let i={...Wc,uPav:{value:e},uTracce:{value:this.tracce.rt.texture},uEroe:this.tracce.uEroe,uCrepe:this.uCrepe={value:0},uPavOn:{value:t.pav},uCa:r(t.a),uCb:r(t.b),uVia:r(t.via),uStr:{value:new L(t.strV,t.strC,t.brilla)}},a=new hi({roughness:.8});this.matS=a,a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 via;varying vec2 vVia;varying vec3 vM;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vVia=via;vM=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uCol,uNor;uniform sampler2D uPav,uTracce;uniform vec3 uEroe;uniform float uTempo,uCrepe,uPavOn;uniform vec3 uCa,uCb,uVia,uStr;varying vec2 vVia;varying vec3 vM;
float h1(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float gNv,gRu;vec3 gN,gEm;${Kc}`).replace(`#include <map_fragment>`,`
vec2 w=vM.xz;float n=n2(w*.55)*.55+n2(w*1.9)*.3+n2(w*6.)*.15;
vec3 c1=texture(uCol,vec3(w*.36,uStr.x)).rgb,m1=texture(uNor,vec3(w*.36,uStr.x)).rgb,c8=texture(uCol,vec3(w*.23,uStr.y)).rgb,m8=texture(uNor,vec3(w*.23,uStr.y)).rgb;
vec3 pav=c1*c1*uVia;gN=vec3(m1.xy*2.-1.,m1.z);float ru=.62-m1.z*.22;
vec2 a=(w-vec2(0.,-232.))/46.;float ra=length(a)*46.;gEm=vec3(0.);if(uPavOn>.5&&ra<23.2){vec3 q=texture(uPav,vec2(a.x+.5,.5-a.y)).rgb;float o=smoothstep(.02,.16,q.r-q.b*1.02);pav=mix(q*q*3.4+.012,q*vec3(1.1,.8,.42),o*.6);float l=dot(q,vec3(.33));gN=vec3(vec2(dFdx(l),dFdy(l))*0.+(m1.xy*2.-1.)*.35,l);ru=mix(.62,.38,o);
if(uCrepe>0.){float k=n2(w*.9)*.6+n2(w*2.7)*.4;float cr=smoothstep(.02,.0,abs(k-.5))*smoothstep(23.,8.,ra+n*6.);gEm+=vec3(3.4,.7,.1)*cr*uCrepe*(.7+.3*sin(uTempo*2.+n*20.))+vec3(1.4,.35,.06)*o*uCrepe*.13;}}
float tr=0.;vec2 gt=vec2(0.);float ds=distance(w,uEroe.xz);if(ds<21.){vec2 t=w/48.;float e=1./1024.;tr=texture2D(uTracce,t).r;gt=vec2(texture2D(uTracce,t+vec2(e*1.5,0)).r-tr,texture2D(uTracce,t+vec2(0,e*1.5)).r-tr)*smoothstep(21.,16.,ds);tr*=smoothstep(21.,16.,ds);}
float s=1.-smoothstep(.0,.55,vVia.x*1.5-.42*n-(1.-gN.z)*.28-.18);s=clamp(s,0.,1.);s*=1.-tr*.8*step(.25,vVia.x);
vec3 nv=mix(uCa,uCb,uStr.y>7.5&&uStr.y<8.5?c8.g*c8.g:clamp(dot(c8,vec3(.33))*1.5-.15,0.,1.))*(.72+.28*n);nv*=1.-tr*.38;
gNv=s;vec3 base=mix(pav,nv,s);base*=vVia.y;diffuseColor.rgb=base;gRu=mix(ru,.82-.25*uStr.z*step(.93,h1(floor(w*70.))),s);
gN=mix(vec3(gN.xy*1.15,0.),vec3((m8.xy*2.-1.)*.9+vec2(n2(w*3.)-.5,n2(w*3.+7.)-.5)*.35,0.),s);gN.xy-=gt*3.2*mix(.25,1.,s);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=gRu;`).replace(`#include <normal_fragment_maps>`,`{vec3 nw=inverseTransformDirection(normal,viewMatrix);nw=normalize(nw+vec3(gN.x,0.,gN.y)*.85);normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=gEm;`).replace(`#include <fog_fragment>`,`gl_FragColor.rgb=nebbia(gl_FragColor.rgb,vM);`)};for(let e=0;e<n;e++){let t=24-e*59,n=new Float32Array(26100),r=new Float32Array(17400),i=[];for(let e=0;e<60;e++)for(let a=0;a<145;a++){let o=e*145+a,s=-72+a*1;s=Fl(s)<14?s*.62:Math.sign(s)*(8.68+(Fl(s)-14)*1.09);let c=t-e*1,l=kl(s,c),u=Ol(s,c);n.set([s,l,c],o*3);let d=this.L.via(s,c,u),f=1;for(let e of this.solidi){let t=Ml(s-e.x,c-e.z)-e.r;t<1&&(f=Nl(f,.62+.38*yl(-.2,1,t)))}for(let e of this.muri){let t=s-e.x,n=c-e.z;if(Fl(t)+Fl(n)>e.R*2+3)continue;let r=Fl(t*e.c-n*e.s)-e.w,i=Fl(t*e.s+n*e.c)-e.d,a=Ml(Pl(r,0),Pl(i,0));a<1.6&&(f=Nl(f,.5+.5*yl(0,1.6,a)))}r.set([d,f],o*2),a<144&&e<59&&i.push(o,o+1,o+145,o+1,o+145+1,o+145)}let o=new zn;o.setAttribute(`position`,new wn(n,3)),o.setAttribute(`via`,new wn(r,2)),o.setIndex(i),o.computeVertexNormals();let s=new lr(o,a);s.receiveShadow=!0,s.matrixAutoUpdate=!1,this.scena.add(s)}}async cielo(){let t=this.L.cielo,n=e=>({value:new L(...e)}),[r,i,a,o]=await Promise.all([zc(`cielo`),zc(`luna`),zc(`fondale`),zc(`castello`)]);r.wrapS=e;let s=this.uCielo={...Wc,cielo:{value:r},luna:{value:i},dir:{value:new L(...t.dir).normalize()},rosso:{value:0},tinta:n(t.tinta),cL:n(t.luna),cA:n(t.alone),par:{value:new it(t.aurora,t.raggio,t.sole||0,+!!t.grad)},gz:n(t.grad?.[0]||[0,0,0]),gm:n(t.grad?.[1]||[0,0,0]),go:n(t.grad?.[2]||[0,0,0])};Wc.uVersoLuna.value.copy(this.L.id===`natale`?new L(.4,.5,-.7).normalize():s.dir.value);let c=new lr(new ii(900,48,32),new pi({uniforms:s,side:1,depthWrite:!1,vertexShader:`varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,fragmentShader:`varying vec3 d;uniform sampler2D cielo,luna;uniform vec3 dir,uNebbia,uNebbiaLuna,tinta,cL,cA,gz,gm,go;uniform vec4 par;uniform float uTempo,rosso;
float h1(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 r=normalize(d);float e=asin(clamp(r.y,-1.,1.)),a=atan(r.x,-r.z);vec2 uv=vec2(a/6.28318+.5+uTempo*.0004,clamp(.02+e/1.5708*.96,0.,1.));vec3 c=textureGrad(cielo,uv,dFdx(uv)*(abs(dFdx(uv.x))>.5?0.:1.),dFdy(uv)*(abs(dFdy(uv.x))>.5?0.:1.)).rgb;c*=.85*tinta;
if(par.w>.5){vec3 q=mix(go,gm,smoothstep(.0,.28,e));q=mix(q,gz,smoothstep(.16,.95,e));float w=max(0.,dot(normalize(r.xz),normalize(dir.xz)));q=mix(q*vec3(.42,.5,.8),q,.25+.75*w*w);vec2 k=r.xz/(max(r.y,.0)+.12);float nu=n2(k*vec2(.55,1.5)+uTempo*.01)*.6+n2(k*vec2(1.4,3.6)-uTempo*.013)*.4;float m=smoothstep(.5,.85,nu)*smoothstep(.02,.16,e);c=mix(q,mix(gm*1.5,go*1.25,w*w)*(.6+.6*nu),m*.75);}
float x=a*3.;float y=e*3.2;float f=n2(vec2(x*1.3+uTempo*.05,uTempo*.04))*1.4+n2(vec2(x*3.1-uTempo*.07,3.))*.5;float b=y-.55-f*.55;float au=smoothstep(.0,.05,b)*exp(-b*3.2)*(.45+.75*n2(vec2(x*16.+f*3.,uTempo*.35)));vec3 ac=mix(vec3(.05,.85,.5),vec3(.25,.25,.9),smoothstep(0.,.8,b));ac=mix(ac,vec3(1.1,.12,.06),rosso);c+=ac*au*.55*smoothstep(1.9,.9,abs(a))*max(par.x,rosso*step(par.w,.5)*.6);
c=mix(c,c*vec3(1.6,.5,.45),rosso*.8);
vec3 s=normalize(cross(vec3(0,1,0),dir)),t=cross(dir,s);float q=dot(r,dir);vec2 m=vec2(-dot(r,s),dot(r,t))/par.y;if(q>0.){if(length(m)<1.){vec3 l=mix(texture2D(luna,m*.5+.5).rgb,vec3(1.),par.z);float o=smoothstep(1.,.965,length(m));c=mix(c,l*l*mix(cL,vec3(2.4,.5,.3)*max(1.,par.z*4.),rosso),o);}c+=mix(cA,vec3(.5,.08,.04),rosso*(1.-par.z))*(pow(max(q,0.),40.)*.55+pow(max(q,0.),220.)*.8);}
vec3 nb=mix(uNebbia,uNebbiaLuna,.15+.6*pow(max(0.,q),5.));c=mix(nb,c,smoothstep(-.02,.2,e));gl_FragColor=vec4(c,1.);}`}));c.renderOrder=-10,c.frustumCulled=!1,this.scena.add(c);let l=(e,t,n,r,i=1)=>{let a=new Zn({map:e,transparent:!0,depthWrite:!1,toneMapped:!1,color:new V(r,r,r),fog:!1,opacity:i});return new lr(new ni(t,n),a)};a.wrapS=e,a.repeat.x=3;let u=new lr(new ti(560,560,280,64,1,!0),new pi({uniforms:{...Wc,f:{value:a},tm:n(t.monti||[1,1,1])},transparent:!0,depthWrite:!1,side:1,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform sampler2D f;uniform vec3 uNebbia,tm;void main(){vec4 c=texture2D(f,vec2(u.x*3.,u.y));c.rgb=mix(uNebbia,c.rgb*tm,smoothstep(.2,.42,u.y)*.75);gl_FragColor=vec4(c.rgb,max(c.a,1.-smoothstep(.1,.2,u.y)));}`}));u.renderOrder=-9,u.frustumCulled=!1,this.monti=u,t.monti&&this.scena.add(u);let d=this.castello=l(o,250,167,.85);d.renderOrder=-8,t.castello&&this.scena.add(d)}async vetri(){let e=this.ros,t=await zc(`rosone`),n=new lr(new ei(5.1,48),Jc(new Zn({map:t,color:new V(2.6,2.1,1.6)})));n.position.set(e.x+.3*Al(e.g),e.y+15.2*e.s,e.z+.3*jl(e.g)),n.rotation.y=e.g,n.scale.setScalar(e.s),this.scena.add(n),this.luce(e.x+3*Al(e.g),e.y+15*e.s,e.z+5,Rl,60,26,13);let r=this.globo,i=new lr(new ii(r.r,48,32),new pi({uniforms:{...Wc,rotto:{value:0}},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec3 n,w,o;void main(){o=position;n=normalize(mat3(modelMatrix)*normal);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 n,w,o;uniform float uTempo;float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
void main(){vec3 v=normalize(cameraPosition-w),r=reflect(-v,n);float f=pow(1.-abs(dot(v,n)),3.);float l=pow(max(0.,dot(r,normalize(vec3(.6,.6,.4)))),60.)*3.+pow(max(0.,dot(r,normalize(vec3(-.5,.3,.7)))),24.)*.5;vec3 c=vec3(.35,.6,.75)*(f*.9+.05)+vec3(1.,.95,.85)*l;c+=vec3(1.,.5,.15)*f*smoothstep(.2,-.8,n.y)*.8;gl_FragColor=vec4(c,.06+f*.35);}`}));i.position.set(r.x,r.y+r.r*.86,r.z),i.renderOrder=16,this.scena.add(i),this.vetro=i,this.luce(r.x,r.y+3,r.z+1,[.45,.75,1],26,11,2)}nebbie(){for(let[e,t,n,r,i,a]of this.L.porte){let o={...Wc,k:{value:1}},s=new lr(new ni(r,i,1,1),new pi({uniforms:o,transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 u;varying float vicino;void main(){u=uv;vicino=smoothstep(1.5,5.,abs(cameraPosition.z-modelMatrix[3].z));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform float uTempo,k;float h1(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
varying float vicino;
void main(){vec2 p=u*vec2(4.,5.);float n=n2(p+vec2(uTempo*.25,-uTempo*.5))*.5+n2(p*2.3+vec2(-uTempo*.4,-uTempo*.7))*.3+n2(p*5.-uTempo)*.2;float b=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x)*smoothstep(1.,.75,u.y);float a=(.45+.75*smoothstep(.3,.75,n))*b*k;gl_FragColor=vec4(mix(vec3(.2,.42,.55),vec3(.75,.95,1.05),smoothstep(.4,.8,n)),clamp(a,0.,.94)*vicino);}`}));s.position.set(e,t+i/2-.1,n),s.renderOrder=14,s.visible=!1,this.scena.add(s),this.porte[a]={m:s,u:o,k:0,on:!1,x:e,z:n,w:r}}}mare(e){let t=new ni(240,300,120,150).rotateX(-Il/2).translate(0,e,-90),n=t.attributes.position,r=new Float32Array(n.count);for(let t=0;t<n.count;t++){let i=n.getX(t),a=n.getZ(t);r[t]=Fl(i)>70||a>22||a<-210?5:e-kl(i,a)}t.setAttribute(`fondo`,new wn(r,1));let i=new pi({uniforms:{...Wc,sole:this.uCielo.dir,go:this.uCielo.go,gm:this.uCielo.gm,gz:this.uCielo.gz,cL:this.uCielo.cL},vertexShader:`attribute float fondo;varying vec3 w;varying float f;void main(){f=fondo;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w;varying float f;uniform float uTempo;uniform vec3 sole,go,gm,gz,cL;${Kc}
float h1(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float o(vec2 p){return n2(p*.35+vec2(uTempo*.25,uTempo*.4))*.55+n2(p*1.1-vec2(uTempo*.5,-uTempo*.3))*.3+n2(p*3.1+uTempo*.7)*.15;}
void main(){if(f<-.25)discard;vec3 v=normalize(cameraPosition-w);float L=length(cameraPosition-w),k=.9*exp(-L*.012);vec2 p=w.xz;float a=o(p);vec3 n=normalize(vec3((a-o(p+vec2(.25,0.)))*k*3.,1.,(a-o(p+vec2(0.,.25)))*k*3.));
float fr=pow(1.-max(dot(v,n),0.),4.);vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 c=mix(mix(go,gm,smoothstep(0.,.35,r.y)),gz,smoothstep(.2,.9,r.y));vec3 b=mix(vec3(.02,.16,.17),vec3(.01,.045,.075),smoothstep(.2,2.5,f));
vec3 q=mix(b+gm*.05,c,.12+.8*fr);float s=max(0.,dot(r,sole));q+=cL*(pow(s,260.)*1.1+pow(s,40.)*.06);float sc=smoothstep(.62,.0,f+.22*sin(uTempo*.9+w.z*.15)+.35*(a-.5));q=mix(q,vec3(.95,.72,.56),sc*(.35+.6*n2(p*2.3+uTempo*.4)));gl_FragColor=vec4(nebbia(q,w),1.);}`}),a=new lr(t,i);a.frustumCulled=!1,this.scena.add(a);let o=new ri(1,1500,64,1).rotateX(-Il/2),s=new Float32Array(o.attributes.position.count).fill(5);o.setAttribute(`fondo`,new wn(s,1));let c=new lr(o,i);c.position.set(0,e-.35,-90),c.frustumCulled=!1,this.scena.add(c)}via(){this.radice.remove(this.scena);let e=new Set;this.scena.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry?.dispose(),t.material&&!e.has(t.material)&&(e.add(t.material),t.material.dispose())}),this.tracce.rt.dispose();for(let e of[this.tracce.s,this.tracce.via])e.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})}stendardi(){zc(`stendardo`).then(e=>{let t=[[-4.25,6.5,-48.35,0],[4.25,6.5,-48.35,0],[-4.25,6.5,-110.35,0],[4.25,6.5,-110.35,0],[-4.25,6.5,-182.9,0],[4.25,6.5,-182.9,0]];for(let e=0;e<10;e++){let n=(e+.5)*2*Il/10;t.push([25.4*Al(n)-1.02*Al(n),9.1,-232+25.4*jl(n)-1.02*jl(n),n+Il])}({...Wc});let n=new hi({map:e,alphaTest:.5,side:2,roughness:.9,color:`#cfc4c4`});Jc(n);let r=n.onBeforeCompile;n.onBeforeCompile=(e,t)=>{r(e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTempo;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{float k=.5-uv.y+.5;float f=instanceMatrix[3].x+instanceMatrix[3].z;transformed.z+=k*(.12+.16*sin(uTempo*1.6+k*3.+f)+.06*sin(uTempo*3.7+position.x*3.+f));transformed.x+=k*.05*sin(uTempo*1.1+f);}`)},n.customProgramCacheKey=()=>`stendardo`;let i=new Fr(new ni(1.45,2.9,4,10),n,t.length),a=new Ft;t.forEach(([e,t,n,r],o)=>{a.position.set(e,t,n),a.rotation.y=r,a.updateMatrix(),i.setMatrixAt(o,a.matrix)}),i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,this.scena.add(i)})}luciVere(){this.pool=[];for(let e=0;e<this.q.luci;e++){let e=new $i(16777215,0,12,1.7);this.scena.add(e),this.pool.push({l:e,s:null,k:0})}this.mobili=[]}lampo(e,t,n,r,i,a,o=.35){this.mobili.push({x:e,y:t,z:n,c:r,k:i,r:a,vita:o,d:o})}passo(e,t,n,r){Wc.uTempo.value=t;for(let e of this.gruppi){let t=Ml(e.c.x-r.position.x,e.c.z-r.position.z)-e.r;e.m.visible=e.g?this.L.grandi(n):t<88}this.sfoltisci(r);let i=[...this.luci,...this.mobili];for(let e of i){let t=Ml(e.x-n.x,(e.y-n.y)*.5,e.z-n.z);e.w=e.k/(1+t*t*.35)*(e.vita===void 0?1:4)*(t>e.r+16?0:1)}i.sort((e,t)=>t.w-e.w);let a=this.pool.length,o=new Set(i.slice(0,a).filter(e=>e.w>0));for(let t of this.pool)t.s&&!o.has(t.s)?(t.k-=e*5,t.k<=0&&(t.s=null)):t.s&&(t.k=Nl(1,t.k+e*4),o.delete(t.s));for(let e of o){let t=this.pool.find(e=>!e.s);if(!t)break;t.s=e,t.k=e.vita===void 0?0:1}for(let e of this.pool){if(!e.s){e.l.intensity=0;continue}let n=e.s;e.l.position.set(n.x,n.y,n.z),e.l.color.setRGB(...n.c),e.l.distance=n.r,e.l.intensity=n.k*Pl(0,e.k)*(.9+.1*Al(t*9+n.x*3)*Al(t*6.1+n.z))*(n.vita===void 0?1:n.d/n.vita)}for(let t of this.mobili)t.fisso===void 0&&(t.d-=e);this.mobili=this.mobili.filter(e=>e.d>0);for(let t in this.porte){let n=this.porte[t];n.k+=(+!!n.on-n.k)*Nl(1,e*3),n.u.k.value=n.k,n.m.visible=n.k>.02}this.monti.position.set(r.position.x,70,r.position.z);let s=this.castello,c=1-yl(-120,-150,n.z);s.visible=c>.01,s.material.opacity=c,s.position.set(r.position.x*.6-34,64,r.position.z-430),s.lookAt(r.position.x,64,r.position.z)}sfoltisci(e){Bl.setFromProjectionMatrix(Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse.copy(e.matrixWorld).invert()));let t=e.position.x,n=e.position.z;for(let{liv:e,l:r}of this.folle){let i=[0,0,0,0];for(let e of r)e.d=Ml(e.c.x-t,e.c.z-n)-e.r;r.sort((e,t)=>e.d-t.d);for(let t of r){let n=t.d;if(n>88)continue;Hl.center.copy(t.c),Hl.radius=t.r;let r=Bl.intersectsSphere(Hl);if(!r&&n>17)continue;let a=r?n<this.q.pieno?0:n<17?1:n<36?2:3:2;e[a].instanceMatrix.array.set(t.q.elements,i[a]++*16)}e.forEach((e,t)=>{e.count=i[t],e.visible=i[t]>0,i[t]&&(e.instanceMatrix.needsUpdate=!0)})}}limita(e,t){for(let n of this.solidi){let r=e.x-n.x,i=e.z-n.z,a=Ml(r,i),o=n.r+t;if(a<o&&n.on!==!1){let t=o/(a||1);e.x=n.x+r*t,e.z=n.z+i*t}}if(this.blocco){let n=this.blocco,r=e.x-n.x,i=e.z-n.z,a=Ml(r,i),o=n.r-t;a>o&&(e.x=n.x+r*o/a,e.z=n.z+i*o/a)}else{let n=-1e9,r,i,a;for(let o of El()){let[s,c]=Dl(e.x,e.z,o),l=o[4]-t-Ml(e.x-s,e.z-c);l>n&&(n=l,r=o,i=s,a=c)}if(n<0){let n=e.x-i,o=e.z-a,s=Ml(n,o)||1,c=r[4]-t;e.x=i+n*c/s,e.z=a+o*c/s}}for(let n in this.porte){let r=this.porte[n];r.on&&Fl(e.z-r.z)<t+.25&&Fl(e.x)<r.w&&(e.z=r.z+(e.z>=r.z?1:-1)*(t+.25))}}libera(e,t){let n=e.distanceTo(t);for(let r=2;r<=14;r++){let i=r/14,a=e.x+(t.x-e.x)*i,o=e.y+(t.y-e.y)*i,s=e.z+(t.z-e.z)*i;if(o<kl(a,s)+.25)return n*(r-1)/14;for(let e of this.muri){if(o>e.h)continue;let t=a-e.x,i=s-e.z;if(!(Fl(t)>e.R+.4||Fl(i)>e.R+.4)&&Fl(t*e.c-i*e.s)<e.w+.25&&Fl(t*e.s+i*e.c)<e.d+.25)return n*(r-1.2)/14}}return n}},Wl=class{constructor(){this.rt=new ot(1024,1024,{depthBuffer:!1,wrapS:e,wrapT:e,minFilter:i,format:m}),this.uEroe={value:new L},this.cam=new ea(0,48,48,0,-1,1),this.s=new Wt,this.N=64,this.m=new Fr(new ni(2,2),new pi({transparent:!0,depthTest:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201,vertexShader:`varying vec2 u;varying float f;void main(){u=position.xy;f=instanceMatrix[2].z;mat4 m=instanceMatrix;m[2]=vec4(0,0,1,0);gl_Position=projectionMatrix*m*vec4(position,1.);}`,fragmentShader:`varying vec2 u;varying float f;void main(){float a=smoothstep(1.,.55,length(u))*f;gl_FragColor=vec4(a);}`}),this.N),this.m.frustumCulled=!1,this.s.add(this.m),this.via=new Wt,this.via.add(new lr(new ni(96,96),new pi({transparent:!0,depthTest:!1,blending:5,blendEquation:102,blendSrc:201,blendDst:201,vertexShader:`void main(){gl_Position=projectionMatrix*vec4(position,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(.006);}`}))),this.via.children[0].frustumCulled=!1,this.c=[],this.t=0,this.o=new Ft}metti(e,t,n,r,i,a=1){let o=(e%48+48)%48,s=(t%48+48)%48;for(let e of[0,-48,48])for(let t of[0,-48,48]){let c=o+e,l=s+t;c>-3&&c<51&&l>-3&&l<51&&this.c.length<this.N&&this.c.push([c,l,n,r,i,a])}}passo(e,t){this.t+=t;let n=this.t>.35;if(!this.c.length&&!n)return;let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.rt),n&&(this.t=0,e.render(this.via,this.cam)),this.c.length&&(this.c.forEach(([e,t,n,r,i,a],o)=>{this.o.position.set(e,t,0),this.o.rotation.z=i,this.o.scale.set(n,r,a),this.o.updateMatrix(),this.m.setMatrixAt(o,this.o.matrix)}),this.m.count=this.c.length,this.m.instanceMatrix.needsUpdate=!0,e.render(this.s,this.cam),this.c.length=0),e.setRenderTarget(null),e.autoClear=r}},{sin:Gl,cos:Kl,hypot:ql,min:Jl,max:Yl,abs:Xl,PI:Zl,sqrt:Ql}=Math,$l=[1,.55,.2],eu=[1,.42,.12],tu=e=>t=>{t.carbone+=e},nu=e=>{e.maxTazze++,e.tazze++},ru=e=>{e.lama++,e.ricalcola()},iu=e=>4*Jl(1,Yl(0,(-194-e)/8)),au=(e,t)=>.55*(Sl(e*.13+3,t*.13)-.5)*yl(-46,-36,t),ou={id:`natale`,nome:`Vischio Nero`,giorno:`25`,mese:`dicembre`,cons:1,boss:`babbo`,capo:`Babbo Natale`,arena:{x:0,z:-232,r:22.3,y:4},pezzi:6,zone:[[0,3,0,1,6.5],[0,0,2.5,-14,4],[2.5,-14,-2,-26,4],[-2,-26,-10,-31,3.4],[-11,-31,-11,-31,5],[-2,-26,1,-38,4],[1,-38,0,-48,3.4],[0,-44,0,-56,2.45],[0,-54,1,-64,4.3],[1,-64,0,-74,4.3],[0,-82,0,-82,12],[10,-82,21,-82,2],[23,-82,23,-82,4.2],[0,-92,-1,-100,4.3],[-1,-100,0,-108,4],[0,-106,0,-118,2.45],[0,-116,0,-153,2.25],[0,-168,0,-168,15.2],[0,-181,0,-190,2.6],[0,-188,0,-212,4],[-8,-190.5,-8,-190.5,4.4],[-1,-190.5,-8,-190.5,2.4],[0,-232,0,-232,22.3]],quota:(e,t)=>iu(t)+au(e,t),terreno(e,t){let n=Yl(0,-Ol(e,t)),r=iu(t)+au(e,t),i=yl(-50,-42,t),a=1-yl(-50,-42,t),o=Sl(e*.09+9,t*.09);t>-114&&(r+=i*(Jl(9,.32*n**1.1)*(.6+.8*o)+.12*yl(0,.8,n))+a*(yl(9,34,n)*9*(.5+o)+.1*yl(0,.6,n)));let s=yl(-117.5,-120,t)*yl(-150.5,-148,t);if(s>0&&(r=r*(1-s)-s*(17+7*o)),t<=-148){let i=yl(-150,-152,t);r+=i*.08*yl(0,.6,n);let a=Yl(0,Xl(e)-34),s=t<-206&&!+(t<-246)?yl(4.5,9,n):yl(0,16,a);if(r-=s*(16+8*o),t<-246){let i=yl(-250,-254,t);r=(1-i)*(iu(t)-yl(4.5,9,n)*(16+8*o))+i*(4-yl(44,60,Xl(e))*20)}}return Xl(e)<5&&t<-192.5&&t>-203&&(r-=.5),r},via(e,t,n){let r=t>-48?.18+.2*yl(-30,-46,t):1,i=yl(-.6,2.2,n)*r;return ql(e,t+82)<14&&(i=Yl(i,yl(-.5,2.5,n))),ql(e-G.x,t-G.z)<26&&(i=1.02-.34*yl(12,24,ql(e-G.x,t-G.z))),t<-184&&t>-211&&Xl(e)<9&&(i=Jl(i,.72)),i},disponi:e=>e.natale(),grandi:e=>e.z<-150,passo:e=>e.z>-47||e.z<-117&&e.z>-152||e.z<-184&&e.z>-206?`passo`:`passoP`,foschia:Array.from({length:46},(e,t)=>8-t*6.2),bassa:e=>e<-118&&e>-150?-4:K(0,e),porte:[[0,0,-153,5.6,5.4,`cortile`],[0,0,-183,5.2,6.4,`uscita`],[0,4,-208.6,9.6,6.6,`arena`]],neb:[`#16324a`,`#4a86a0`,`#3a1a1c`,`#8a3a26`],densita:.011,suolo:{a:[.6,.7,.84],b:[.8,.87,.96],strC:8,strV:1,via:[.465,.495,.585],pav:1,brilla:1},neve:{k:1,obj:[.7,.8,.92],col:[.62,.72,.85],vel:1,vento:[.6,.25],sbuffo:[.5,.6,.75]},bordo:[.16,.34,.46],cielo:{tinta:[1,1,1],aurora:1,dir:[.2,.33,-.92],luna:[1.7,1.9,2.1],alone:[.16,.32,.42],raggio:.135,monti:[.42,.52,.62],castello:1},luce:{sole:`#a2cdf2`,k:1.95,dir:[.66,.62,-.28],emi:[`#6f9dc4`,`#2a2430`,.42],env:.36,fondo:`#16273a`,palle:[[`#a9dcff`,6,7,-3,3,6],[`#3f8a9c`,0,5,-8,4,1.6],[`#ff9a4a`,-7,.5,5,2.2,1.6],[`#24364e`,0,-8,0,6,.5]]},luoghi:[`Bosco dei Rami Spenti`,`Borgo Vischio`,`Scalinata dei Doni`],zn:[[-47,`Bosco dei Rami Spenti`],[-113,`Borgo Vischio`],[-150,`Ponte dei Pupazzi`],[-184,`Cortile della Fabbrica`],[-211,`Scalinata dei Doni`],[-999,`Trono di Babbo Natale`]],musica:`esplora`,nemici:[[`elfo`,2.2,-15.5],[`elfo`,-2.6,-24.5],[`elfo`,-.4,-29],[`elfo`,1.2,-40.5],[`elfo`,-12,-30.5,1.2],[`schiaccianoci`,.4,-62.5],[`elfo`,-2.6,-71],[`elfo`,11.5,-83,-1.6],[`schiaccianoci`,-6.5,-85],[`schiaccianoci`,5.4,-90,-.6],[`elfo`,0,-94],[`elfo`,14.5,-82,-1.6],[`mimo`,23.6,-81.2,-1.4],[`schiaccianoci`,-.6,-102.5],[`elfo`,.5,-128],[`pupazzo`,-1.1,-146],[`pupazzo`,1.1,-150.4],[`elfo`,-.5,-138],[`schiaccianoci`,0,-198.6],[`pupazzo`,0,-206.4,0,{triplo:!0}],[`renna`,0,-176],[`babbo`,0,-258.6]]},su=(e,t)=>(n,r)=>{let i=Yl(0,-Ol(n,r)),a=Sl(n*.08+5,r*.08);return t(n,r)+.1*yl(0,.8,i)+yl(3,30,i)*e*(.35+a)},cu=(e,t)=>(n,r)=>e*(Sl(n*.12+t,r*.12)-.5)*yl(G.r+3,G.r+9,ql(n-G.x,r-G.z)),lu=(e,t,n,r,i,a,o,s,c=24)=>{let l=K(n,r);e.p(t,n,r,i,{y:l}),e.solido(n,r,.26),e.luce(n+s*Kl(i),l+o,r-s*Gl(i),a,c,11,1.3)};function uu(e,t,n,r,i=16,a=-190){let o=0,s=[];for(let c=0;c<e*14&&o<e;c++){let e=W(-46,46),c=W(i,a),l=Ol(e,c);l>-t||l<-n||s.some(t=>ql(t[0]-e,t[1]-c)<1.6)||(s.push([e,c]),r(e,c,l),o++)}}function du(e,t){for(let n=0,r=0;n<e*20&&r<e;n++){let e=W(-26,26),n=W(6,-180),i=Ol(e,n);i<.1||i>1.3||ql(e-G.x,n-G.z)<G.r-1||(t(e,n),r++)}}var fu={id:`zucche`,nome:`Campo delle Zucche Vuote`,giorno:`31`,mese:`ottobre`,cons:3,boss:`rezucca`,capo:`Re Zucca`,arena:{x:0,z:-146,r:20,y:0},pezzi:4,entra:`Quando Natale ha cominciato a ottobre, Halloween non l’ha presa bene.`,zone:[[0,2,0,0,6.5],[0,0,3,-14,3.2],[3,-14,-3,-27,3],[-3,-27,0,-38,3],[0,-48,0,-48,11.5],[0,-57,-6,-68,3],[-6,-68,-6,-78,2.8],[-6,-78,6,-84,2.8],[6,-84,6,-92,2.8],[-6,-73,-17,-73,2.2],[-19,-73,-19,-73,3.6],[6,-92,3,-98,3],[0,-104,0,-104,11],[0,-113,0,-128,2.7],[0,-146,0,-146,20.5]],quota:cu(.5,3),terreno:(e,t)=>su(5,cu(.5,3))(e,t),via:(e,t,n)=>yl(-.4,2,n)*(ql(e,t+146)<22?.75:ql(e,t+48)<12?.8:.62),porte:[[0,0,-126,5.8,5.4,`arena`]],grandi:()=>!0,passo:()=>`passo`,foschia:Array.from({length:44},(e,t)=>8-t*4.2),bassa:()=>.1,neb:[`#1a1024`,`#5a3026`,`#3a1408`,`#b04a14`],densita:.015,suolo:{a:[.11,.075,.045],b:[.27,.17,.085],strC:10,strV:1,via:[.42,.31,.25],pav:0,brilla:0},neve:{k:0,obj:[.5,.3,.12],col:[.85,.42,.12],vel:.55,vento:[1.5,.5],sbuffo:[.34,.24,.15]},bordo:[.36,.22,.44],cielo:{tinta:[4.4,.55,.6],aurora:0,dir:[-.16,.27,-.95],luna:[3.1,1.5,.55],alone:[.5,.2,.07],raggio:.2,monti:[1.5,.26,.24],castello:0},luce:{sole:`#bfa6f0`,k:1.75,dir:[-.6,.62,-.4],emi:[`#7a68a8`,`#3a2414`,.5],env:.34,fondo:`#1c1430`,palle:[[`#c9b0ff`,-6,7,-3,3,5],[`#8a4a9c`,0,5,-8,4,1.4],[`#ff8a2a`,7,.5,5,2.4,3],[`#2a1a30`,0,-8,0,6,.5]]},luoghi:[`Campo delle Zucche Vuote`,`Cimitero degli Avanzi`],zn:[[-36,`Campo delle Zucche Vuote`],[-60,`Aia dei Pali Storti`],[-93,`Labirinto di Mais`],[-125,`Cimitero degli Avanzi`],[-999,`Orto del Re`]],musica:`zucche`,magie:[`testazucca`],piove:(e,t,n)=>e.pioggia(`testazucca`,t,n,.75),nemici:[[`testina`,2,-11.5],[`testina`,3.6,-17.5],[`testina`,-2.8,-25.5],[`spaventa`,-4.6,-43.5,.7,{vista:5.5}],[`spaventa`,5.4,-53,-1.2,{vista:5.5}],[`testina`,0,-50],[`testina`,3.6,-41.6,-.5],[`testina`,-6,-70.5],[`spaventa`,-15.8,-73,1.57,{vista:6}],[`testina`,-1.5,-81],[`testina`,2,-82.5],[`spaventa`,6,-90.5,0,{vista:5}],[`spaventa`,-5,-101,.4,{vista:5.5}],[`spaventa`,1.4,-112.4,0,{vista:5.5}],[`testina`,0,-105],[`testina`,-3,-107.5],[`testina`,2,-101.5],[`rezucca`,0,-152]],oggetti:[[`zTazza`,-20.4,-73.6,`Zucchetta al caramello`,`+1 Cioccolata calda`,nu],[`zCarbone`,-8.6,-50.2,`Sacco di dolcetti`,`+500 di carbone. Erano finiti.`,tu(500)],[`zLama`,8,-100.6,`Scheggia di Stella`,`La lama è più affilata`,ru]],scritte:[[1.6,-7.4,`Non tutti gli spaventapasseri spaventano solo i passeri`],[-7.6,-73,`Vicolo cieco, quindi tesoro`],[2.4,-97.4,`Se la zucca si gonfia, allontanati`],[1.4,-122.6,`Dolcetto o scherzetto? Il dolcetto è finito`]],disponi(e){e.falo(-3,-1.5),e.bordo(`mais`,{d:.55,passo:.95,o:()=>({s:W(.85,1.2),g:W(6.28)}),muro:[2,.7,2.2],se:(e,t)=>t>-96&&ql(e,t+48)>10}),e.bordo(`mais`,{d:1.55,passo:1.35,o:()=>({s:W(.9,1.3),g:W(6.28),noomb:1}),se:(e,t)=>t>-96&&ql(e,t+48)>10}),e.bordo(`staccionata`,{d:.5,passo:3,muro:[3,.4,1.1],se:(e,t)=>t<-96&&t>-114||ql(e,t+48)<13&&ql(e,t+48)>10}),e.bordo(`staccionata`,{d:.4,passo:3,muro:[3,.4,1.1],se:(e,t)=>t<-113&&t>-127});for(let[t,n,r]of[[-3.4,-8,.2],[5.8,-19,Zl],[-6,-31,0],[-7.8,-42.4,-.6],[8,-46,2.6],[-3.6,-62,0],[-8.6,-79,.6],[8.5,-86,Zl],[-8.4,-98.4,-.4],[8.6,-109,2.6],[-3.3,-119,0],[3.3,-124,Zl]])lu(e,`lumezucca`,t,n,r,$l,2.7,.8);for(let[t,n,r]of[[-7,-51,1.2],[7.6,-41,-.9],[1.6,-57.4,2.9],[-2.4,-38.8,.2],[-3.4,-16,1],[6,-12,-1.3],[-8,-107,1],[6.4,-97,-.6],[-6.4,-61,1.4],[9.4,-80,-1.6]])e.p(`spaventino`,t,n,r,{y:K(t,n)}),e.solido(t,n,.4);for(let[t,n,r]of[[-3,-53,.4],[7.4,-49.4,1.9],[-9,-46.2,1.1],[4.4,-38.6,.2]])e.p(`covone`,t,n,r),e.solido(t,n,1),e.muro(t,n,1.4,1.4,r,1.2);for(let[t,n]of[[4.4,2],[-5,4],[-4.6,-5],[5.6,-8.6],[-1.6,-22],[-9.6,-49],[9.4,-54],[3,-58.4],[-20.6,-71],[-20.8,-76],[-9,-103],[9.6,-103.4],[4.6,-95.6],[-3.6,-113]])e.p(`zucche`,t,n,W(6.28),{s:W(.7,1.05),y:K(t,n)}),e.solido(t,n,.6);for(let[t,n]of[[-5.6,1],[5.4,-1.8],[-7,-55.6],[-17.6,-76],[7.6,-112.4]])e.p(`zucca`,t,n,W(-.7,.7)),e.solido(t,n,.5),e.luce(t,K(t,n)+.5,n+.4,eu,8,6,.9);for(let t=0;t<17;t++){let n=t*2.4,r=3.4+1.7*Ql(t),i=r*Kl(n)*.98,a=-104+r*Gl(n);Xl(i)<2.2||Ol(i,a)<.7||ql(i-8.5,a+106)<2.6||ql(i-8,a+100.6)<1.5||(e.p(`lapide`,i,a,W(-.4,.4),{y:K(i,a)-.05}),e.solido(i,a,.5))}e.falo(8.4,-106),uu(46,4,30,(t,n)=>e.p(`morto`,t,n,W(6.28),{s:W(.8,1.3),giu:.25,noomb:1})),uu(150,2.4,14,(t,n)=>e.p(`mais`,t,n,W(6.28),{s:W(.9,1.4),giu:.1,noomb:1}),6,-94),uu(24,1,12,(t,n)=>e.p(`zucche`,t,n,W(6.28),{s:W(.8,1.5),giu:.05,noomb:1}),-96,-180),du(110,(t,n)=>e.p(`cespo`,t,n,W(6.28),{s:W(.5,1),noomb:1})),uu(110,.2,6,(t,n)=>e.p(`cespo`,t,n,W(6.28),{noomb:1}));let t=G;for(let n=0;n<26;n++){let r=(n+.5)*2*Zl/26;if(r<.24||r>2*Zl-.24)continue;let i=t.x+21.8*Gl(r),a=t.z+21.8*Kl(r),o=n%3==1;e.p(o?`zucca`:`zucche`,i,a,r+Zl,{s:o?2.1:1.7}),o&&e.bracieri.push(e.luce(i-1.3*Gl(r),1.5,a-1.3*Kl(r),eu,40,15,2.4))}for(let n=0;n<9;n++){let r=(n+.5)*2*Zl/9;Kl(r)>.9||e.p(`spaventino`,t.x+24.4*Gl(r),t.z+24.4*Kl(r),r+Zl,{s:1.35,giu:-.3})}e.p(`mulino`,15,-190,-.35,{s:1.7,y:1,grande:1,noomb:1})}},pu={id:`uova`,nome:`Giardino delle Uova Marce`,giorno:`5`,mese:`aprile`,cons:6,boss:`coniglione`,capo:`Il Coniglio Pasquale`,arena:{x:0,z:-138,r:20,y:0},pezzi:4,entra:`Le uova nascoste l’anno scorso non le ha trovate nessuno. Si sono schiuse.`,zone:[[0,2,0,0,6],[0,0,0,-20,2.8],[0,-20,13,-20,2.8],[13,-20,13,-40,2.8],[13,-30,21,-30,2.3],[23,-30,23,-30,3],[13,-40,0,-40,2.8],[0,-40,0,-46,2.8],[0,-56,0,-56,11],[-10,-56,-21,-56,2.2],[-24,-56,-24,-56,4],[0,-66,0,-76,2.8],[0,-76,-11,-76,2.8],[-11,-76,-11,-88,2.8],[-11,-88,0,-94,2.8],[0,-100,0,-100,7.5],[0,-106,0,-120,2.7],[0,-138,0,-138,20.5]],quota:cu(.35,8),terreno:(e,t)=>su(4,cu(.35,8))(e,t),via:(e,t,n)=>yl(-.2,1.8,n)*(ql(e,t+138)<22?.45:ql(e,t+56)<12?.6:.9),porte:[[0,0,-118,5.8,5.4,`arena`]],grandi:()=>!0,passo:e=>ql(e.x,e.z+138)<21?`passo`:`passoP`,foschia:Array.from({length:40},(e,t)=>8-t*4.2),bassa:()=>.1,neb:[`#10282e`,`#3f6a60`,`#2a1238`,`#a0508a`],densita:.011,suolo:{a:[.07,.17,.08],b:[.22,.4,.17],strC:5,strV:1,via:[.44,.5,.46],pav:0,brilla:0},neve:{k:.55,obj:[.13,.27,.12],col:[.95,.62,.82],vel:.42,vento:[.8,.3],sbuffo:[.42,.5,.3]},bordo:[.2,.42,.36],cielo:{tinta:[.8,1.1,.95],aurora:0,dir:[.14,.36,-.92],luna:[1.9,2.1,1.7],alone:[.2,.36,.28],raggio:.16,monti:[.36,.5,.44],castello:0},luce:{sole:`#c4ecd8`,k:2.05,dir:[.55,.68,-.35],emi:[`#7ab4a4`,`#24361f`,.55],env:.36,fondo:`#123036`,palle:[[`#c0ffe4`,6,7,-3,3,5.5],[`#4a9c8a`,0,5,-8,4,1.6],[`#ff8ad0`,-7,.5,5,2.2,1.8],[`#1c3a24`,0,-8,0,6,.6]]},luoghi:[`Giardino delle Uova Marce`,`Radura del Cesto`],zn:[[-44,`Giardino delle Uova Marce`],[-68,`Covata Vecchia`],[-93,`Siepi Storte`],[-117,`Radura del Cesto`],[-999,`La Tana`]],musica:`uova`,magie:[`uovo`],piove:(e,t,n)=>e.pioggia(`uovo`,t,n,1.1),nemici:[[`pulcino`,0,-11.5],[`pulcino`,6,-20.5,-1.5],[`coniglio`,13,-26],[`pulcino`,18.6,-30,-1.5],[`pulcino`,12.4,-36],[`coniglio`,3.4,-40,1.5],[`coniglio`,-4,-52,.4],[`coniglio`,5.5,-60,-.4],[`pulcino`,2.4,-54],[`pulcino`,-6,-61],[`coniglio`,-18,-56,1.5],[`pulcino`,0,-72],[`coniglio`,-7,-76,1.5],[`pulcino`,-11,-81.5],[`pulcino`,-10.4,-85],[`coniglio`,-5,-91.4,-.9],[`coniglio`,0,-112],[`pulcino`,-1,-115],[`pulcino`,1,-115.4],[`coniglione`,0,-145]],oggetti:[[`uTazza`,-25.6,-56,`Uovo ripieno`,`+1 Cioccolata calda`,nu],[`uCarbone`,24,-30.4,`Sorpresa dell’uovo`,`+900 di carbone. Che sorpresa.`,tu(900)],[`uLama`,-7.6,-53,`Scheggia di Stella`,`La lama è più affilata`,ru]],scritte:[[1.2,-6.4,`Uovo davanti, quindi non aprire`],[14.4,-31,`Prova a destra`],[-.6,-68.8,`Fondente davanti. Il 70% ti ucciderà`],[1.2,-116.8,`Se sparisce sotto terra, non stare fermo`]],disponi(e){e.falo(-2.8,-1.2);let t=(e,t)=>ql(e,t+138)<23;e.bordo(`siepe`,{d:.75,passo:2.75,o:()=>({s:W(.96,1.06)}),muro:[2.9,.9,2.3],se:(e,n)=>!t(e,n)});for(let[t,n,r]of[[-2,-9,0],[2.1,-15.4,Zl],[7,-18,1.6],[15,-24.6,Zl],[11,-34,0],[7.4,-42,-1.6],[-8,-48.6,-.6],[8.2,-51,2.5],[-6.8,-63.6,.5],[-16,-54.4,1.6],[2,-70,Zl],[-5.6,-74,1.6],[-13,-82.4,0],[-5,-94.4,-1],[-6,-102.6,0],[5.6,-96,2.6],[-2,-110.4,0]])lu(e,`lumeuovo`,t,n,r,[1,.62,.72],2.4,.8,20);for(let[t,n,r,i,a]of[[`uovone`,-8.6,-58.5,.4,1],[`uovone2`,8.9,-57.4,1,.85],[`uovorotto`,7.6,-48.6,0,1.1],[`uovone2`,-3.8,2.6,0,.8],[`uovone`,4.4,1.6,2,.95],[`uovorotto`,-26,-58.6,1,1.1],[`uovone`,-22.6,-53.4,2,1],[`uovone2`,25,-28.4,0,.8],[`uovone`,-5.6,-97.4,1,1],[`uovorotto`,5.4,-104.4,2,1.1]])e.p(t,n,r,i),e.solido(n,r,a),e.muro(n,r,1.4,1.4,0,1.9),t===`uovorotto`&&e.luce(n,K(n,r)+1,r,[.5,1,.35],16,8,1.4);for(let[t,n,r]of[[`fiore`,-9.4,-52.6],[`fiore`,3,-65],[`fiore`,-3.6,-46.8],[`fungo`,9.6,-61.4],[`fungo`,-4.6,2.6],[`fungo`,-5.4,-104.4],[`fiore`,6.4,-104.8],[`fungo`,-27,-54],[`fiore`,4.8,-2.4]])e.p(t,n,r,W(6.28),{s:W(.85,1.1)}),e.solido(n,r,.3),e.luce(n,K(n,r)+(t===`fiore`?2.9:1.1),r,t===`fiore`?[1,.8,.35]:[.5,1,.8],7,6,.9);e.p(`cartello`,1.9,-19,-.2),e.p(`cartello`,11.4,-42,Zl-.2),e.p(`cartello`,-1.9,-78,Zl+.2),e.falo(4.2,-101),du(150,(t,n)=>e.p(W()<.35?`fiorellini`:`erba`,t,n,W(6.28),{s:W(.45,.8),noomb:1})),uu(60,4,32,(t,n)=>e.p(W()<.5?`fiore`:`fungo`,t,n,W(6.28),{s:W(1.2,2.6),giu:.1,noomb:1})),uu(26,5,34,(t,n)=>e.p(W()<.5?`uovone`:`uovone2`,t,n,W(6.28),{s:W(1,2.2),noomb:1}));let n=G;for(let t=0;t<24;t++){let r=(t+.5)*2*Zl/24;if(r<.24||r>2*Zl-.24)continue;let i=n.x+22*Gl(r),a=n.z+22*Kl(r);e.p([`nido`,`uovone`,`nido`,`uovone2`][t%4],i,a,r+(t%2?W(6):0),{s:t%2?1.35:1.3}),t%4==3&&e.bracieri.push(e.luce(i-1.6*Gl(r),2.2,a-1.6*Kl(r),[1,.6,.8],38,15,2.4))}for(let t=0;t<150;t++){let t=W(6.28),r=21*Ql(W());e.p(W()<.3?`fiorellini`:`erba`,n.x+r*Gl(t),n.z+r*Kl(t),W(6.28),{s:W(.4,.75),noomb:1})}e.p(`cesto`,-6,-192,.3,{s:2,y:1,grande:1,noomb:1})}},mu=(e,t)=>{let n=yl(-80,-87,t);return .45*(Sl(e*.1,t*.1)-.5)*(1-n)+.6*n},hu={natale:ou,zucche:fu,uova:pu,lido:{id:`lido`,nome:`Lido dei Dannati`,giorno:`15`,mese:`agosto`,cons:9,boss:`bagnino`,capo:`Il Bagnino`,arena:{x:0,z:-144,r:18,y:.6},pezzi:4,entra:`È Ferragosto da trecento anni. L’ombrellone in prima fila è sempre occupato.`,zone:[[0,2,0,0,7],[0,0,-3,-22,6],[-3,-22,0,-44,7],[0,-52,0,-52,12],[0,-52,2,-76,6.5],[-10,-53,-19,-58,2.6],[-21,-59,-21,-59,3.8],[2,-78,0,-86,5],[0,-86,0,-128,2.2],[0,-144,0,-144,18.5]],quota:mu,terreno(e,t){let n=Yl(0,-Ol(e,t)),r=Sl(e*.07+2,t*.07),i=mu(e,t),a=Yl(yl(3,20,n)*yl(2,8,e),yl(-86.5,-93,t-.12*Yl(0,-e-6)));return i+=yl(2,18,n)*yl(2,-6,e)*(2.2+4*r)*(1-a),i*(1-a)-a*4.5},via:(e,t,n)=>.05,porte:[[0,.6,-125.6,5.6,5.4,`arena`]],grandi:()=>!0,passo:e=>e.z<-85?`passoL`:`passo`,foschia:[],bassa:()=>.1,neb:[`#7a4038`,`#ffa458`,`#8a2a14`,`#ffd070`],densita:.0065,suolo:{a:[.6,.4,.24],b:[.86,.62,.38],strC:8,strV:8,via:[.8,.6,.4],pav:0,brilla:.6},neve:{k:.35,obj:[.78,.56,.34],col:[1,.72,.42],vel:-.18,vento:[1.1,.2],sbuffo:[.75,.55,.36]},bordo:[.5,.26,.14],cielo:{tinta:[1,1,1],aurora:0,dir:[.1,.115,-.99],luna:[9,5.2,2],alone:[1.3,.5,.14],raggio:.11,sole:1,grad:[[.045,.05,.16],[.62,.16,.12],[1.5,.55,.16]],monti:null,castello:0,mare:-.55},luce:{sole:`#ffa860`,k:3.1,dir:[.32,.42,-.85],emi:[`#b88a9c`,`#7a4a30`,.85],env:.5,fondo:`#6a3a44`,palle:[[`#ffb060`,2,2.4,-8,3,9],[`#7a5a9c`,0,8,2,4,1.8],[`#ff7a4a`,7,1,4,2.2,1.5],[`#6a4028`,0,-8,0,6,.8]]},luoghi:[`Lido dei Dannati`,`Pontile Pericolante`],zn:[[-42,`Lido dei Dannati`],[-66,`Terza Fila`],[-86,`Ultima Spiaggia`],[-125,`Pontile Pericolante`],[-999,`La Rotonda sul Male`]],musica:`lido`,magie:[`gavettone`,`salvagente`],piove:(e,t,n)=>e.sole(t,n),nemici:[[`granchio`,1,-13],[`bagnante`,-4,-20],[`granchio`,-6.4,-27],[`granchio`,1.6,-31],[`bagnante`,2.4,-37.4],[`bagnante`,-6,-48,.5,{lancia:!0}],[`bagnante`,5.6,-55],[`granchio`,1,-59],[`granchio`,7.6,-47,-.8],[`bagnante`,-17,-57,1.2],[`bagnante`,-1.6,-64],[`granchio`,4.4,-68],[`bagnante`,-3,-73.6,0,{lancia:!0}],[`bagnante`,0,-94],[`granchio`,0,-103],[`bagnante`,.6,-112,0,{lancia:!0}],[`granchio`,-.6,-119],[`bagnino`,0,-150]],oggetti:[[`lTazza`,-22.8,-60.4,`Ghiacciolo mai sciolto`,`+1 Cioccolata calda`,nu],[`lCarbone`,8.8,-58.4,`Portafoglio sotto l’asciugamano`,`+1.500 di carbone. Non lo trova mai nessuno, dicono.`,tu(1500)],[`lLama`,-7.4,-41.4,`Scheggia di Stella`,`La lama è più affilata`,ru]],scritte:[[2.2,-6.8,`Calzini e sandali, quindi pericolo`],[-10.6,-53,`Cabina libera davanti`],[1.2,-88,`Vietato tuffarsi. Vietato tutto`],[1,-122.6,`Bagno solo tre ore dopo mangiato. Lui controlla`]],disponi(e){e.falo(-3.5,-1);let t=(t,n,r,i=1)=>{if(e.p(r?`ombrellone2`:`ombrellone`,t,n,W(6.28),{y:K(t,n)}),e.solido(t,n,.18),i){let r=W(-.5,.5),i=t+W(.8,1.1)*(W()<.5?-1:1),a=n+W(.4,.8);e.p(`sdraio`,i,a,r,{y:K(i,a)}),e.solido(i,a,.5)}};for(let[e,n]of[[4.6,-5],[-7,-12],[3.4,-20],[-8.4,-22],[5.4,-28],[-9,-33],[6,-38],[-2.6,-45.4],[8.4,-51.5],[4.6,-46],[-8.8,-49.4],[-7.4,-58],[3,-60.6],[-4.4,-68.4],[7.4,-70.4],[-3.6,-76.6]])t(e,n,W()<.4);uu(46,1.4,17,(t,n)=>{kl(t,n)>-.3&&e.p(W()<.5?`ombrellone`:`ombrellone2`,t,n,W(6.28),{noomb:1})},8,-80);for(let[t,n,r]of[[-10.6,-6,1.3],[-13,-14,1.45],[-14,-22,1.6],[-14,-30,1.6],[-12.6,-38,1.7],[-24.6,-55,1.2],[-26,-60.6,1.6],[-10.6,-70,1.5],[-10,-77.6,1.5]])e.p(`cabina`,t,n,r),e.muro(t,n,2.6,2.6,r,3),e.luce(t+1.5*Gl(r),kl(t,n)+1.6,n+1.5*Kl(r),$l,8,6,.9);for(let[t,n,r]of[[-9.8,2,1],[-11.4,-18,1.1],[-11,-44.6,1.2],[-15,-49,1],[-19,-65,1.2],[-9.6,-63,1],[-9,-84,1.1],[11,-6,.9]])e.p(`palma`,t,n,W(6.28),{s:r,giu:.2}),e.solido(t,n,.4);uu(26,5,34,(t,n)=>{t<-4&&n>-84&&e.p(`palma`,t,n,W(6.28),{s:W(.9,1.6),giu:.3,noomb:1})}),e.p(`torretta`,9.6,-20,-1.8),e.muro(9.6,-20,2,2,0,3),e.p(`torretta`,10.6,-66,-1.9),e.muro(10.6,-66,2,2,0,3),e.p(`pedalo`,10.6,-32,.7,{iz:.1}),e.solido(10.6,-32,1.4),e.p(`pedalo`,17.4,-48,2,{y:-.75}),e.p(`pedalo`,9,-103,1.2,{y:-.7}),e.p(`pedalo`,-13,-112,-.6,{y:-.72,iz:.2});for(let[t,n,r,i]of[[`salvagente`,2.6,-1.6,.4],[`salvagente`,-1.4,-49,1],[`cocomero`,4.4,-6.4,0],[`cocomero`,-8,-23.6,1],[`cocomero`,7.6,-53,2],[`salvagente`,-22.4,-56.6,1],[`cocomero`,-3,-69.6,1]])e.p(t,n,r,i,{y:K(n,r)+(t===`cocomero`?.38:0)});for(let[t,n]of[[-5.4,-5.6],[4.6,-14],[-9,-28],[8,-42],[-9.4,-56.4],[9.6,-59.6],[-3.2,-73],[-18.6,-61.4],[6.2,-83],[-4.4,-83.6]]){let r=K(t,n);e.p(`torcia`,t,n,0,{y:r}),e.solido(t,n,.16);let i=e.luce(t,r+2.9,n,eu,24,11,1.4);i.fi=[e.fiamma(t,r+2.5,n,.26)]}e.falo(5.2,-79);for(let t=0;t<7;t++)e.p(`pontile`,0,-88.6-t*6,0,{y:.6});for(let t=0;t<5;t++)for(let n of[-1,1]){let r=-91.6-t*7.4;e.p(`torcia`,n*2.35,r,0,{y:.55,s:.8});let i=e.luce(n*2.3,2.9,r,eu,16,9,1.1);i.fi=[e.fiamma(n*2.35,2.56,r,.2)]}uu(16,7,40,(t,n)=>{kl(t,n)<-2&&e.p(`scoglio`,t,n,W(6.28),{y:-1.1,s:W(.8,1.8),noomb:1})},-20,-190);let n=G;e.p(`rotonda`,n.x,n.z,0,{y:n.y,tieni:`pista`});for(let t=0;t<10;t++){let r=(t+.5)*2*Zl/10,i=n.x+18.9*Gl(r),a=n.z+18.9*Kl(r);e.p(`torcia`,i,a,0,{y:n.y,s:1.25});let o=e.luce(i*.97,n.y+3.5,n.z+(a-n.z)*.97,eu,38,15,2);o.fi=[e.fiamma(i,n.y+3.1,a,.42)],e.bracieri.push(o)}e.p(`torretta`,0,-164.6,0,{y:n.y-.4,s:1.5}),e.p(`faro`,34,-216,.3,{y:0,s:1.5,grande:1,noomb:1})}}};function gu(e,t,n,r){let i=new zi(`#fff`,`#000`,.4);e.add(i);let a=new na(`#fff`,1.95);a.castShadow=!0,a.shadow.mapSize.setScalar(n.ombra);let o=a.shadow.camera;Object.assign(o,{left:-21,right:21,top:21,bottom:-21,near:1,far:120}),a.shadow.bias=-6e-4,a.shadow.normalBias=.035,a.shadow.radius=2.2,a.userData.v=new L,e.add(a,a.target);let s={l:a,e:i,R:21};return _u(s,e,t,r),s}function _u(e,t,n,{luce:r}){let{l:i,e:a}=e,o=new Wt;o.background=new V(r.fondo);for(let[e,t,n,i,a,s]of r.palle){let r=new lr(new ii(a),new Zn({color:new V(e).multiplyScalar(s)}));r.position.set(t,n,i),o.add(r)}let s=new Ha(n);e.env?.dispose(),e.env=s.fromScene(o,.04),s.dispose();for(let e of o.children)e.geometry.dispose(),e.material.dispose();t.environment=e.env.texture,t.environmentIntensity=r.env,a.color.set(r.emi[0]),a.groundColor.set(r.emi[1]),a.intensity=r.emi[2],i.color.set(r.sole),i.intensity=r.k,i.userData.v.set(...r.dir).normalize()}var vu=new L,yu=new L,bu=new B;function xu({l:e,R:t},n){let r=e.userData.v,i=2*t/e.shadow.mapSize.x;bu.lookAt(r,yu.set(0,0,0),vu.set(0,1,0)).invert(),yu.copy(n).applyMatrix4(bu),yu.x=Math.round(yu.x/i)*i,yu.y=Math.round(yu.y/i)*i,yu.applyMatrix4(bu.invert()),e.target.position.copy(yu),e.position.copy(yu).addScaledVector(r,60),e.target.updateMatrixWorld(),e.updateMatrixWorld()}var Su={x:0,salto:0,o:1,q:2,t:3,l1:4,r1:5,l2:6,r2:7,mappa:8,pausa:9,l3:10,r3:11,su:12,giu:13,sin:14,des:15},Cu={x:[`KeyE`,`Enter`],o:[`Space`],q:[`KeyR`],l1:[`Mouse2`,`ShiftLeft`],r1:[`Mouse0`],r2:[`KeyF`,`Mouse1`],pausa:[`Escape`],r3:[`KeyQ`,`Tab`],salto:[`KeyC`],su:[`ArrowUp`],giu:[`ArrowDown`],sin:[`ArrowLeft`],des:[`ArrowRight`],t:[`KeyT`],l2:[],l3:[],mappa:[]},wu=class{constructor(e){this.tela=e,this.tocco=!1,this.dita=new Set,this.colpetti=new Set,this.tx=this.ty=0,this.giu={},this.prima={},this.tasti=new Set,this.svelti=new Set,this.vibra=!0,this.pad=!1,this.sx=0,this.sy=0,this.cx=0,this.cy=0,this.mx=0,this.my=0,this.rip={},this.finto=null,this.sens=1,this.inverti=!1,addEventListener(`keydown`,e=>{this.tocco=!1,[`Space`,`Tab`,`ArrowUp`,`ArrowDown`].includes(e.code)&&e.preventDefault(),e.repeat||(this.tasti.add(e.code),this.svelti.add(e.code)),this.pad=!1}),addEventListener(`keyup`,e=>this.tasti.delete(e.code)),addEventListener(`blur`,()=>this.tasti.clear()),e.addEventListener(`mousedown`,t=>{this.tocco||(this.tasti.add(`Mouse`+t.button),this.svelti.add(`Mouse`+t.button),this.pad=!1,this.gioco&&!document.pointerLockElement&&e.requestPointerLock?.()?.catch?.(()=>{}))}),addEventListener(`mouseup`,e=>this.tasti.delete(`Mouse`+e.button)),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,e=>{document.pointerLockElement&&(this.mx+=e.movementX,this.my+=e.movementY)})}leggi(e){this.prima=this.giu;let t=this.giu={};for(let e in Cu)t[e]=Cu[e].some(e=>this.tasti.has(e)||this.svelti.has(e));this.svelti.clear();let n=+!!this.tasti.has(`KeyD`)-!!this.tasti.has(`KeyA`),r=+!!this.tasti.has(`KeyW`)-!!this.tasti.has(`KeyS`),i=Math.hypot(n,r);i>1&&(n/=i,r/=i),i&&this.tasti.has(`AltLeft`)&&(n*=.4,r*=.4);let a=this.mx*.0024/Math.max(e,.004),o=this.my*.0024/Math.max(e,.004);this.mx=this.my=0;let s=this.finto||[...navigator.getGamepads?.()||[]].find(e=>e&&e.connected&&e.buttons.length>9);if(this.p=s,s){let e=e=>{let t=s.buttons[e];return!!t&&(t.pressed||t.value>.35)};for(let n in Su)e(Su[n])&&(t[n]=!0,this.pad=!0);let i=(e,t)=>{let n=Math.hypot(e,t);if(n<.16)return[0,0];let r=Math.min(1,(n-.16)/.8)/n;return[e*r,t*r]},[c,l]=i(s.axes[0]||0,s.axes[1]||0),[u,d]=i(s.axes[2]||0,s.axes[3]||0);(c||l)&&(n=c,r=-l,this.pad=!0),(u||d)&&(a+=u*Math.abs(u)**.5*2.9,o+=d*Math.abs(d)**.5*2.1,this.pad=!0),this.levaX=u,this.pad&&(this.tocco=!1)}else this.levaX=0;for(let e of[...this.dita,...this.colpetti])t[e]=!0;this.colpetti.clear(),(this.tx||this.ty)&&(n=this.tx,r=this.ty),this.sx=n,this.sy=r,this.cx=a*this.sens,this.cy=o*this.sens*(this.inverti?-1:1);for(let[i,a]of[[`mSu`,t.su||r>.55],[`mGiu`,t.giu||r<-.55],[`mSin`,t.sin||n<-.55],[`mDes`,t.des||n>.55]]){let n=this.rip[i]||0;a?(this.rip[i]=n+e,t[i]=n===0||n>.42&&Math.floor(n/.13)!==Math.floor((n-e)/.13),t[i]&&(this.prima={...this.prima,[i]:!1})):(this.rip[i]=0,t[i]=!1)}}premuto(e){return!!this.giu[e]&&!this.prima[e]}tenuto(e){return!!this.giu[e]}lasciato(e){return!this.giu[e]&&!!this.prima[e]}scuoti(e,t,n){this.vibra&&this.pad&&this.p?.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:n,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,t)}).catch(()=>{})}},Tu=e=>`<svg viewBox="0 0 24 24">${e}</svg>`,Eu={r1:Tu(`<path d="M20 3 9 14M7 12l5 5M9 15l-5 5"/>`),r2:Tu(`<path d="M11 13 4 20M8 6l6-3 7 7-3 6z"/>`),o:Tu(`<path d="M19 8a8 8 0 1 0 1 6M20 3v6h-6"/>`),salto:Tu(`<path d="M12 16V4M6 10l6-6 6 6M5 20h14"/>`),l1:Tu(`<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>`),r3:Tu(`<circle cx="12" cy="12" r="6"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>`),q:Tu(`<path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a3 3 0 0 1 0 6h-2M8 6V3M12 6V3"/>`),pausa:Tu(`<path d="M8 5v14M16 5v14"/>`)},Du={r1:`Attacco leggero`,r2:`Attacco pesante, tieni per caricare`,o:`Schiva, tieni per correre`,salto:`Salta`,l1:`Para, al momento giusto respinge`,r3:`Aggancia il nemico`,q:`Bevi la cioccolata`,pausa:`Pausa`},Ou=[[`Levetta`,`Muoviti, spingila oltre il bordo per correre`],[`Trascina`,`Guarda, o cambia nemico agganciato`],...Object.entries(Du).map(([e,t])=>[Eu[e],t])],ku=matchMedia(`(pointer:coarse) and (hover:none)`).matches;function Au(e){let t=e.comandi,n=document.querySelector(`#tocco`),r=n.querySelector(`.levetta`),i=r.firstElementChild,a=null,o=0,s=0,c=null,l=0,u=0,d=0;t.tocco=ku,addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&(t.tocco=!0,t.pad=!1)},!0);let f=n=>{let a=n.clientX-o,c=n.clientY-s,l=Math.hypot(a,c),u=l||1,d=Math.min(1,l/52),f=Math.max(0,(d-.14)/.86);t.tx=a/u*f,t.ty=-c/u*f;let p=l>83.2&&!e.mira;p?t.dita.add(`corre`):t.dita.delete(`corre`),r.classList.toggle(`corre`,p),i.style.transform=`translate(${a/u*d*52}px,${c/u*d*52}px)`},p=()=>{a=null,t.tx=t.ty=0,t.dita.delete(`corre`),r.classList.remove(`corre`),r.style.left=r.style.top=r.style.bottom=``,i.style.transform=``};t.molla=()=>{a!==null&&p(),c=null,t.dita.clear()},n.onpointerdown=i=>{i.preventDefault(),e.stato===`regia`?t.colpetti.add(`x`):(n.setPointerCapture(i.pointerId),i.clientX<innerWidth*.42&&a===null?(a=i.pointerId,o=i.clientX,s=i.clientY,r.style.left=o-56+`px`,r.style.top=s-56+`px`,r.style.bottom=`auto`,f(i)):c===null&&(c=i.pointerId,l=i.clientX,u=i.clientY,d=0))},n.onpointermove=n=>{if(n.pointerId===a)f(n);else if(n.pointerId===c){let r=n.clientX-l;t.mx+=r*2.2,t.my+=(n.clientY-u)*1.8,l=n.clientX,u=n.clientY,d+=r,e.mira&&Math.abs(d)>70&&(t.colpetti.add(d>0?`des`:`sin`),d=0)}},n.onpointerup=n.onpointercancel=n.onlostpointercapture=e=>{e.pointerId===a&&p(),e.pointerId===c&&(c=null)};for(let e in Du){let r=document.createElement(`b`);r.className=`t-`+e,r.setAttribute(`role`,`button`),r.setAttribute(`aria-label`,Du[e]),r.innerHTML=Eu[e]+(e===`q`?`<em></em>`:``),r.onpointerdown=n=>{n.preventDefault(),n.stopPropagation(),r.setPointerCapture(n.pointerId),t.dita.add(e),t.colpetti.add(e),r.classList.add(`giu`)},r.onpointermove=e=>e.stopPropagation(),r.onpointerup=r.onpointercancel=r.onlostpointercapture=n=>{n.stopPropagation(),t.dita.delete(e),r.classList.remove(`giu`)},n.append(r)}document.querySelector(`#invito`).onpointerdown=e=>{e.preventDefault(),t.colpetti.add(`x`)},addEventListener(`contextmenu`,e=>t.tocco&&e.preventDefault());let m=()=>document.documentElement.requestFullscreen?.({navigationUI:`hide`}).then(()=>screen.orientation?.lock?.(`landscape`)).catch(()=>{}),h=document.querySelector(`#schermo`);if(h.hidden=!document.fullscreenEnabled,h.onclick=()=>document.fullscreenElement?document.exitFullscreen():m(),ku){let e=!1;addEventListener(`pointerup`,t=>{e||document.fullscreenElement||(e=!0,t.target.closest?.(`#schermo`)||m())})}}var ju=44100,{sin:Mu,cos:Nu,exp:Pu,PI:Fu,random:Iu,max:Lu,min:Ru,abs:zu,floor:Bu}=Math,Vu=()=>Iu()*2-1,Hu=e=>new Float32Array(ju*e|0),Uu=(e,t)=>{let n=Hu(e);for(let e=0;e<n.length;e++)n[e]=t(e/ju,e);return n};function Wu(e,t,n,r=.8){let i=new Float32Array(e.length),a=0,o=0,s=0,c=0,l,u,d,f,p;for(let m=0;m<e.length;m++){if(m%32==0){let e=typeof n==`function`?n(m/ju):n,i=2*Fu*Ru(e,ju*.45)/ju,a=Mu(i)/(2*r),o=Nu(i),s=1+a;f=-2*o/s,p=(1-a)/s,t===`bp`?(l=a/s,u=0,d=-a/s):t===`lp`?(l=d=(1-o)/2/s,u=(1-o)/s):(l=d=(1+o)/2/s,u=-(1+o)/s)}let h=e[m],g=l*h+u*a+d*o-f*s-p*c;o=a,a=h,c=s,s=g,i[m]=g}return i}var Gu=e=>Uu(e,Vu),Ku=(e,t)=>{for(let n=0;n<e.length;n++)e[n]*=t(n/ju);return e},qu=(...e)=>{let t=Lu(...e.map(e=>e.length)),n=new Float32Array(t);for(let t of e)for(let e=0;e<t.length;e++)n[e]+=t[e];return n},Ju=(e,t)=>{for(let n=0;n<e.length;n++)e[n]*=t;return e},Yu=(e,t)=>{let n=new Float32Array(e.length+(t*ju|0));return n.set(e,t*ju|0),n},Xu=(e,t)=>Uu(e,e=>{let n=0;for(let[r,i,a]of t)n+=i*Mu(2*Fu*r*e)*Pu(-e*a);return n}),Zu=(e,t)=>{for(let n=0;n<e.length;n++)e[n]=Math.tanh(e[n]*t);return e},Qu=(e,t,n,r=1)=>qu(Xu(t,[1,1.63,2.41,3.17,4.35,5.62,7.1].map((t,i)=>[e*t*(1+Vu()*.01),.5/(1+i*.45)*r,n*(1+i*.35)])),Ku(Wu(Gu(.06),`hp`,3e3),e=>Pu(-e*70)*.9)),$u=(e,t,n,r)=>{let i=0;return Uu(n,n=>{let a=t+(e-t)*Pu(-n*14);return i+=2*Fu*a/ju,Mu(i)*Pu(-n*r)})},ed=(e,t,n,r=.3)=>{let i=0,a=Uu(e,e=>(i+=t(e)/ju,(i%1*2-1)*(1-r)+Vu()*r));return qu(...n.map(([e,t,n])=>Ju(Wu(a,`bp`,e,t),n)))},td={passo:()=>Ku(Wu(Gu(.2),`bp`,e=>1500+900*Mu(e*90),1.2),e=>Pu(-e*24)*(.5+.5*zu(Mu(e*160)))*1.6),passoP:()=>qu(Ku(Wu(Gu(.1),`bp`,900,1),e=>Pu(-e*50)*1.3),Ju($u(160,90,.09,40),.4)),passoL:()=>qu(Xu(.12,[[420,.5,45],[910,.3,60]]),Ku(Wu(Gu(.08),`bp`,1400),e=>Pu(-e*60))),passoG:()=>qu(Ju($u(95,42,.35,13),1.1),Ku(Wu(Gu(.3),`bp`,700,.6),e=>Pu(-e*16)*.8)),fendente:()=>Ku(Wu(Gu(.3),`bp`,e=>500+2600*Mu(Ru(1,e/.26)*Fu)**2,1.7),e=>Mu(Ru(1,e/.29)*Fu)**2*1.9),fendenteG:()=>Ku(Wu(Gu(.5),`bp`,e=>220+1100*Mu(Ru(1,e/.46)*Fu)**2,1.5),e=>Mu(Ru(1,e/.49)*Fu)**2*2.4),colpo:()=>qu(Ju($u(190,70,.2,20),1),Ku(Wu(Gu(.14),`bp`,2400,.7),e=>Pu(-e*38)*1.7),Ju(Xu(.25,[[1900,.3,22],[3100,.2,30]]),.5)),colpoG:()=>qu(Ju($u(150,45,.4,10),1.3),Ku(Wu(Gu(.25),`bp`,1600,.5),e=>Pu(-e*22)*2),Ju(Xu(.4,[[1400,.3,14],[2300,.25,18]]),.5)),parata:()=>qu(Qu(640,.5,11),Ju($u(180,90,.12,30),.6)),respinge:()=>qu(Qu(1180,1.5,3.6,1.1),Ju(Qu(1770,1.2,4.5),.5),Ju($u(220,60,.3,14),.8)),rottura:()=>qu(Ju($u(120,38,.9,5),1.1),Qu(420,1.6,3.5,.7),Ju(nd(.8),.7)),schianto:()=>Zu(qu(Ju($u(120,30,1.3,3.6),1.5),Ku(Wu(Gu(1.1),`lp`,e=>2600*Pu(-e*5)+160),e=>Pu(-e*4.5)*1.3),Ku(Wu(Gu(.9),`bp`,2200,.6),e=>(Iu()<.02?1.6:.18)*Pu(-e*5))),1.4),scoppio:()=>Zu(qu(Ju($u(160,32,1.2,4),1.5),Ku(Wu(Gu(1.4),`lp`,e=>6e3*Pu(-e*4)+200),e=>Pu(-e*3.6)*1.7),Ju(Yu(rd(.6),.05),.35)),1.5),rotola:()=>Ku(Wu(Gu(.42),`bp`,e=>500+700*Mu(e*14),.9),e=>Mu(Ru(1,e/.4)*Fu)*(.6+.4*Mu(e*55))*1.2),beve:()=>qu(...[.42,.62,.82].map(e=>Yu(Ku(ed(.13,e=>190+500*e,[[420,3,1.2],[900,4,.5]],.2),e=>Mu(Ru(1,e/.12)*Fu)*.9),e))),ferita:()=>qu(Ju($u(170,60,.25,14),1.2),Ku(Wu(Gu(.2),`bp`,1100,.7),e=>Pu(-e*24)*1.4)),morte:()=>qu(Ku(Wu(Gu(1.3),`bp`,e=>1800*Pu(-e*2)+200,1.5),e=>Pu(-e*2.4)*Ru(1,e*12)*1.4),Ju(rd(1.1),.3)),risata:()=>qu(...[0,.13,.26,.39,.5].map((e,t)=>Yu(Ku(ed(.11,e=>640-t*45+Vu()*20-e*900,[[1100,5,1.4],[2500,7,1],[3600,8,.5]],.22),e=>Mu(Ru(1,e/.1)*Fu)*1.1),e))),sonaglio:()=>rd(.5),legno:()=>qu(...[0,.12,.3].map((e,t)=>Yu(Xu(.12,[[520+t*90,.8,40],[1240+t*140,.5,55],[2100,.25,70]]),e))),mimo:()=>Zu(qu(Ku(ed(.9,e=>95+60*Mu(e*7)+30*Vu(),[[500,3,1.5],[1100,4,1],[2300,5,.6]],.4),e=>Ru(1,e*18)*Pu(-e*2.2)*1.6),Ju(td.legno(),.6)),1.6),ruggitoR:()=>Zu(Ku(ed(1.9,e=>120+90*Mu(Ru(1,e/1.5)*Fu)+14*Mu(e*60),[[520,2.2,1.4],[980,3,1.2],[1900,3,.8],[3100,4,.35]],.42),e=>Ru(1,e*7)*(e<1.2?1:Pu(-(e-1.2)*4))*1.7),1.9),grugnito:()=>Zu(Ku(ed(.6,e=>82-26*e,[[380,3,1.6],[760,3,1],[2100,4,.3]],.35),e=>Ru(1,e*20)*Pu(-e*4.5)*1.7),1.6),hohoho:()=>Zu(qu(...[0,.52,1.04].map((e,t)=>Yu(Ku(ed(.46,e=>(t===2?74:88)-34*e,[[430,4,2],[780,5,1.6],[2300,5,.35]],.26),e=>Ru(1,e*16)*(e<.2?1:Pu(-(e-.2)*7))*1.9),e))),1.8),carica:()=>{let e=0;return Uu(.85,t=>(e+=2*Fu*(180+1300*t*t)/ju,(Mu(e)+.5*Mu(e*2.01))*Ru(1,t*4)*.4*(.6+.4*Mu(t*90))))},raggio:()=>Zu(Ku(qu(ed(1.35,e=>112+3*Mu(e*50),[[700,2,1.5],[1800,3,1.2],[4200,3,.8]],.25),Wu(Gu(1.35),`hp`,5e3)),e=>Ru(1,e*20)*Ru(1,(1.35-e)*9)*.7),1.5),fiato:()=>Ku(Wu(Gu(1.6),`bp`,e=>900+500*Mu(e*5)+300*Mu(e*13),.7),e=>Ru(1,e*6)*Ru(1,(1.6-e)*4)*2),ghiaccio:()=>Ku(Xu(.6,[[2100,.4,7],[3170,.35,8],[4720,.3,9],[6350,.2,11]]),e=>Ru(1,e*60)*(.7+.3*Mu(e*140))),vetro:()=>nd(.9),miccia:()=>qu(Ku(Wu(Gu(1.1),`hp`,4200),e=>.28*(.6+.4*Vu())*Ru(1,e*9)),...[0,.3,.55,.72,.84,.93,1].map(e=>Yu(Ju(Xu(.05,[[2400,.8,70]]),.6),e))),fuoco:()=>Ku(Wu(Gu(.8),`bp`,e=>1100*Pu(-e*3)+260,.7),e=>Ru(1,e*12)*Pu(-e*4.4)*2.6),accende:()=>qu(Ku(Wu(Gu(1.8),`bp`,e=>1500*Pu(-e*2)+240,.6),e=>Ru(1,e*5)*Pu(-e*2.1)*2),...[196,293.7,392,493.9,587.3].map((e,t)=>Yu(Ju(Xu(2.8,[[e,.35,1.5],[e*2,.12,2.6]]),.8),.12+t*.09))),livello:()=>qu(...[392,523.3,659.3,784].map((e,t)=>Yu(Xu(1.6,[[e,.4,2.6],[e*2.76,.12,6]]),t*.1))),raccolta:()=>qu(...[880,1318.5].map((e,t)=>Yu(Xu(1.1,[[e,.4,4],[e*2.76,.14,9],[e*5.4,.06,14]]),t*.11))),ui:()=>Ju(Xu(.09,[[1250,.5,50],[2500,.2,70]]),.6),ok:()=>qu(Ju(Xu(.4,[[660,.4,11],[1320,.2,15]]),.8),Yu(Ju(Xu(.4,[[990,.4,11]]),.7),.06)),campana:()=>Xu(5,[[110,.55,.8],[219,.5,1],[262,.42,1.2],[330,.3,1.5],[442,.34,1.7],[660,.2,2.4],[886,.12,3.2]]),nebbia:()=>Ku(Wu(Gu(1.6),`bp`,e=>400+1500*e,.8),e=>Mu(Ru(1,e/1.55)*Fu)**2*1.5),fischio:()=>{let e=0;return Uu(1.1,t=>{let n=2950+130*Mu(t*150)+60*Vu();e+=2*Fu*n/ju;let r=+(t<.16||t>.24&&t<1.02);return(Mu(e)*.7+Vu()*.12)*r*Ru(1,t*60)*Ru(1,(1.05-t)*20)})},mareggiata:()=>Ku(qu(Wu(Gu(3.2),`bp`,e=>260+500*Mu(Ru(1,e/2.6)*Fu),.5),Ju(Wu(Gu(3.2),`hp`,2400),.25)),e=>Ru(1,e*1.6)*Ru(1,(3.2-e)*1.4)*(.8+.2*Mu(e*6))*2.2),splash:()=>qu(Ju($u(240,90,.16,22),.8),Ku(Wu(Gu(.6),`bp`,e=>1900*Pu(-e*3)+500,.6),e=>Pu(-e*7)*2)),squit:()=>qu(...[0,.17,.3].map((e,t)=>Yu(Ku(ed(.15,e=>1150+500*Mu(e*30)-1500*e+t*90,[[1700,4,1.4],[3300,6,1]],.2),e=>Mu(Ru(1,e/.14)*Fu)*1.2),e))),pio:()=>qu(...[0,.14].map((e,t)=>Yu(Ku(Uu(.12,e=>Mu(2*Fu*(2300*e+9e3*e*e*(t?1:-1)))),e=>Mu(Ru(1,e/.11)*Fu)*.8),e))),chela:()=>qu(...[0,.09].map(e=>Yu(Xu(.08,[[1700,.8,60],[2900,.5,80],[780,.6,50]]),e))),mare:()=>{let e=Wu(Gu(9),`lp`,e=>700+420*Mu(2*Fu*e/4),.5),t=Hu(8);for(let n=0;n<t.length;n++){let r=n/ju,i=Ru(1,r);t[n]=(e[n]*i+e[Ru(e.length-1,n+8*ju)]*(1-i))*(.7+.6*Mu(2*Fu*r/4))}return t},cuore:()=>qu($u(80,45,.2,18),Yu(Ju($u(70,40,.2,18),.7),.2)),vento:()=>{let e=Wu(Gu(10),`bp`,e=>420+190*Mu(2*Fu*e/3)+110*Mu(2*Fu*e/4.5),.55),t=Hu(9);for(let n=0;n<t.length;n++){let r=n/ju,i=Ru(1,r);t[n]=(e[n]*i+e[Ru(e.length-1,n+9*ju)]*(1-i))*(1.5+.7*Mu(2*Fu*r/4.5))}return t},falo:()=>{let e=Wu(Gu(5),`bp`,300,.5),t=Hu(5);for(let n=0;n<t.length;n++)t[n]=e[n]*.8;for(let e=0;e<70;e++){let e=Iu()*4.95*ju|0,n=Iu()**3*1.6;for(let r=0;r<900;r++)t[e+r]+=Vu()*n*Pu(-r/120)}return t}};function nd(e){let t=[];for(let e=0;e<16;e++)t.push(Yu(Ju(Xu(.35,[[2200+Iu()*5200,.5,16+Iu()*18],[4e3+Iu()*5e3,.3,26]]),.35*Iu()+.1),Iu()**2*.3));return Ku(qu(...t,Ku(Wu(Gu(.2),`hp`,3500),e=>Pu(-e*26)*1.2)),t=>Ru(1,(e-t)*8))}function rd(e){let t=[];for(let n=0;n<9;n++)t.push(Yu(Ju(Xu(.3,[[4200+Iu()*2600,.4,18],[6900+Iu()*2500,.25,24]]),.2+.3*Iu()),Iu()*e*.5));return qu(...t)}var id=class{constructor(e){this.G=e,this.b={},this.vol={musica:.75,effetti:.9},this.m={},this.ult={}}avvia(){if(this.c){this.c.state===`suspended`&&this.c.resume();return}let e=this.c=new AudioContext({latencyHint:`interactive`,sampleRate:ju});this.out=e.createDynamicsCompressor(),this.out.threshold.value=-12,this.out.ratio.value=5,this.out.connect(e.destination),this.gE=e.createGain(),this.gM=e.createGain(),this.gE.connect(this.out),this.gM.connect(this.out),this.volumi();let t=e.createBuffer(2,ju*2.4,ju);for(let e=0;e<2;e++){let n=t.getChannelData(e),r=0;for(let e=0;e<n.length;e++){let t=e/ju;r+=(Vu()-r)*(.75*Pu(-t*1.6)+.05),n[e]=r*Pu(-t*3)*(t<.012?t/.012:1)}}this.eco=e.createConvolver(),this.eco.buffer=t,this.gR=e.createGain(),this.gR.gain.value=.55,this.eco.connect(this.gR),this.gR.connect(this.gE),this.ambiente(`vento`,.13),this.fuoco=this.ambiente(`falo`,0),this.mare=this.ambiente(`mare`,0);for(let[e,t]of Object.entries(this.attesa||{}))this.musica(e,t)}volumi(){this.c&&(this.gE.gain.value=this.vol.effetti,this.gM.gain.value=this.vol.musica*.8)}pronti(){for(let e in td)this.dati(e)}dati(e){return this.grezzi?.[e]||((this.grezzi??={})[e]=td[e]())}buffer(e){return this.b[e]??=(()=>{let t=this.dati(e),n=0;for(let e of t)n=Lu(n,zu(e));let r=this.c.createBuffer(1,t.length,ju),i=r.getChannelData(0);for(let e=0;e<t.length;e++)i[e]=t[e]/n*.8;return r})()}ambiente(e,t){let n=this.c.createBufferSource();n.buffer=this.buffer(e),n.loop=!0;let r=this.c.createGain();return r.gain.value=t,n.connect(r),r.connect(this.gE),n.start(),r}suona(e,{pos:t,vol:n=1,tono:r=1}={}){if(!this.c||this.c.state!==`running`||!td[e]&&!this.b[e])return;let i=this.c.currentTime;if(i-(this.ult[e]||0)<.03)return;this.ult[e]=i;let a=n,o=0,s=.18;if(t){let e=this.G.camera.c,n=t.x-e.position.x,r=t.z-e.position.z,i=Math.hypot(n,r);if(i>45)return;a*=1/(1+Lu(0,i-4)*.13);let c=e.matrixWorld.elements;o=(n*c[0]+r*c[2])/Lu(i,1)*.7,s=.14+Ru(.5,i*.018)}let c=this.c.createBufferSource(),l=this.c.createGain(),u=this.c.createStereoPanner(),d=this.c.createGain();c.buffer=this.buffer(e),c.playbackRate.value=r*(.95+Iu()*.1),l.gain.value=a,u.pan.value=o,d.gain.value=s,c.connect(l),l.connect(u),u.connect(this.gE),l.connect(d),d.connect(this.eco),c.start()}async voce(e){let t=`audio/voce-`+e+`.mp3`;if(this.c){if(this.b[t]===void 0)try{this.b[t]=await this.c.decodeAudioData(await Pc(t))}catch{this.b[t]=null}if(this.b[t]){let e=this.c.createBufferSource(),n=this.c.createGain();e.buffer=this.b[t],e.connect(this.gE),n.gain.value=.5,e.connect(n),n.connect(this.eco),e.start()}else this.suona(e)}}async musica(e,{dis:t=2,ciclo:n=!0}={}){if(!this.c){this.attesa=e?{[e]:{dis:t,ciclo:n}}:{};return}if(this.ora===e)return;let r=this.brano;this.ora=e,this.brano=null;let i=this.c.currentTime;if(r&&(r.v.gain.cancelScheduledValues(i),r.v.gain.setValueAtTime(r.v.gain.value,i),r.v.gain.linearRampToValueAtTime(0,i+t),r.s.stop(i+t+.1)),!e)return;let a=this.m[e];if(a===void 0){try{a=await this.c.decodeAudioData(await Pc(`audio/`+e+`.ogg`))}catch{a=null}this.m[e]=a}if(!a||this.ora!==e)return;let o=this.c.createBufferSource(),s=this.c.createGain(),c=this.c.currentTime;o.buffer=a,o.loop=n,s.gain.setValueAtTime(0,c),s.gain.linearRampToValueAtTime(1,c+Math.min(t,1.5)),o.connect(s),s.connect(this.gM),o.start(),this.brano={s:o,v:s}}passo(){if(!this.fuoco||!this.G.eroe)return;this.mare.gain.value=this.G.L?.cielo.mare===void 0?0:.4;let e=99;for(let t of this.G.mondo.falò)t.acceso&&(e=Ru(e,Math.hypot(t.x-this.G.eroe.pos.x,t.z-this.G.eroe.pos.z)));this.fuoco.gain.value=.5/(1+e*e*.12)}},ad=e=>document.querySelector(e),od=new L,sd={x:`✕`,o:`○`,q:`□`,t:`△`,l1:`L1`,r1:`R1`,l2:`L2`,r2:`R2`,r3:`R3`,lr:`◂ ▸`,pausa:`OPTIONS`},cd={x:`A`,o:`B`,q:`X`,t:`Y`,l1:`LB`,r1:`RB`,l2:`LT`,r2:`RT`,r3:`RS`,lr:`◂ ▸`,pausa:`MENU`},ld={x:`E`,o:`SPAZIO`,q:`R`,l1:`MOUSE DX`,r1:`MOUSE SX`,r2:`F`,r3:`Q`,lr:`◂ ▸`,pausa:`ESC`},ud=class{constructor(e){this.G=e,this.t={};let t=e=>new FontFace(`Vischio`,`url(${Nc(`font/`+e+`.otf`)})`,{weight:e===`p`?`400`:`700`});for(let e of[`p`,`pb`])t(e).load().then(e=>document.fonts.add(e)).catch(()=>{});this.vit=ad(`#vitali`),this.barre=[...[,,,,,]].map(()=>{let e=document.createElement(`div`);return e.innerHTML=`<div class="barra hp"><i class="lento"></i><i class="pieno"></i></div>`,e.style.display=`none`,ad(`#barre`).append(e),e}),this.c={}}nomi(){let e=this.G.comandi;return e.pad?/xbox|xinput|045e/i.test(e.p?.id||``)?cd:sd:ld}tasto(e){return this.G.comandi.tocco?Eu[e]?`<kbd class="icona">${Eu[e]}</kbd>`:``:`<kbd>${this.nomi()[e]}</kbd>`}mostra(e,t,n){let r=ad(e);t!==null&&(r.innerHTML=t),r.classList.add(`on`),clearTimeout(this.t[e]),n&&(this.t[e]=setTimeout(()=>r.classList.remove(`on`),n))}togli(e){ad(e).classList.remove(`on`)}avviso(e,t=2600){this.mostra(`#avviso`,e,t)}messaggio(e,t=5200){this.mostra(`#messaggio`,e,t)}luogo(e){let t=ad(`#luogo`);t.textContent=e,t.classList.remove(`on`),t.offsetWidth,t.classList.add(`on`)}grande(e,t){let n=ad(`#grande`);n.className=``,n.innerHTML=`<div></div>`,n.firstChild.textContent=e,n.offsetWidth,n.className=t}invito(e,t){let n=e&&t?this.tasto(e)+t:``;n!==this.inv&&(this.inv=n,n?this.mostra(`#invito`,n):this.togli(`#invito`))}set(e,t,n){this.c[e]!==t&&(this.c[e]=t,n(t))}scala(e,t){e.style.transform=`scaleX(${Math.max(0,Math.min(1,t)).toFixed(4)})`}piu(e){let t=ad(`#carbone`);t.querySelector(`em`).textContent=`+`+e,t.classList.remove(`piu`),t.offsetWidth,t.classList.add(`piu`)}passo(e){let t=this.G,n=t.eroe,[r,i]=this.vit.children,a=t.camera.c;this.set(`mh`,n.maxHp,e=>r.style.width=e*.145+`em`),this.set(`ms`,n.maxSt,e=>i.style.width=e*.145+`em`),this.set(`hp`,n.hp/n.maxHp,e=>{for(let t of r.children)this.scala(t,e)}),this.set(`st`,n.st/n.maxSt,e=>this.scala(i.firstChild,e)),this.set(`tz`,n.tazze,e=>{ad(`#tazze b`).textContent=e;let t=ad(`.t-q em`);t&&(t.textContent=e),ad(`#tazze`).classList.toggle(`vuoto`,!e)}),this.set(`kq`,this.nomi().q,()=>ad(`#tazze kbd`).textContent=this.nomi().q);let o=this.cb=(this.cb??n.carbone)+(n.carbone-(this.cb??n.carbone))*Math.min(1,e*7);this.set(`cb`,Math.round(o),e=>ad(`#carbone b`).textContent=e.toLocaleString(`it`));let s=ad(`#mirino`);if(t.mira){let e=t.mira;e.f.ossa.Chest?e.f.punto(`Chest`,od):od.copy(e.pos).setY(e.pos.y+e.alto*.6),od.project(a),s.style.display=`block`,s.style.transform=`translate(${(od.x*.5+.5)*innerWidth}px,${(.5-od.y*.5)*innerHeight}px)`}else s.style.display=`none`;let c=0;for(let n of t.nemici){if(n.boss||!n.vivo||!n.sveglio||!((n.barraT-=e)>0||n===t.mira)||c>4||(od.copy(n.pos).setY(n.pos.y+n.alto+.28).project(a),od.z>1))continue;let r=this.barre[c++];r.style.display=``,r.style.transform=`translate(${(od.x*.5+.5)*innerWidth}px,${(.5-od.y*.5)*innerHeight}px)`;for(let e of r.firstChild.children)this.scala(e,n.hp/n.maxHp)}for(;c<5;c++)this.barre[c].style.display=`none`;let l=t.boss,u=ad(`#boss`);this.set(`bo`,l?.titolo||``,e=>{e&&(u.querySelector(`span`).textContent=e),u.classList.toggle(`on`,!!e)}),l&&(this.set(`bh`,l.hp/l.maxHp,e=>{for(let t of u.querySelectorAll(`.barra i`))this.scala(t,e)}),this.set(`bp`,l.stordito?1:l.postura/l.pMax,e=>u.querySelector(`.postura i`).style.transform=`scaleX(${e})`))}},dd=class{constructor(e){this.G=e,this.el=ad(`#menu`),this.i=0}apri(e,t,{classe:n=`foglio`,i:r=0,indietro:i,sposta:a,su:o,chiude:s}={}){Object.assign(this,{voci:t,i:r,indietro:i,sposta:a,su:o,chiude:s,aperto:!0,piedeH:``}),this.el.innerHTML=`<section class="${n}">${e}<div class="piede"></div></section>`;let c=this.el.querySelector(`[data-voci]`);this.notaEl=this.el.querySelector(`[data-nota]`),c&&t.forEach((e,t)=>{let n=document.createElement(`button`);e.b=n,n.innerHTML=`<svg class="fiocco" viewBox="0 0 24 24"><path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5"/></svg><span class="nome"></span>`+(e.d?`<span class="val">${e.v?`<i class="corsa"><i></i></i>`:e.sin?`<b class="fr">‹</b>`:``}<em></em>${e.sin&&!e.v?`<b class="fr">›</b>`:``}</span>`:``),n.onclick=n=>{this.i=t;let r=n.target.closest?.(`.corsa`);if(r&&e.metti){let t=r.getBoundingClientRect();e.metti((n.clientX-t.left)/t.width),this.G.suono.suona(`ui`),this.disegna()}else this.disegna(),this.scegli()},n.onmousemove=()=>{this.i!==t&&(this.i=t,this.disegna())},c.append(n)}),this.disegna(),document.exitPointerLock?.()}disegna(){this.voci.forEach((e,t)=>{e.b&&(e.b.querySelector(`.nome`).textContent=typeof e.t==`function`?e.t():e.t,e.d&&(e.b.querySelector(`em`).textContent=e.d()),e.v&&(e.b.querySelector(`.corsa i`).style.transform=`scaleX(${e.v()})`),e.b.className=(t===this.i?`su `:``)+(e.no?.()?`no`:``))});let e=this.voci[this.i]?.nota;this.notaEl&&(this.notaEl.textContent=(typeof e==`function`?e():e)||``),this.su?.(this.i),this.piede()}piede(){let e=this.G.hud,t=this.voci[this.i],n=[];if(this.G.comandi.tocco){let e=this.indietro?`<button>Indietro</button>`:``;if(e!==this.piedeH){this.piedeH=e;let t=this.el.querySelector(`.piede`);t&&(t.innerHTML=e,e&&(t.firstChild.onclick=()=>{this.G.suono.suona(`ui`),this.indietro()}))}return}this.voci.length>1&&this.sposta&&n.push(e.tasto(`lr`)+`Cambia`),t?.sin?n.push(e.tasto(`lr`)+`Regola`):t&&(t.t||this.sposta)&&!t.no?.()&&n.push(e.tasto(`x`)+`Scegli`),this.indietro&&n.push(e.tasto(`o`)+`Indietro`);let r=n.map(e=>`<span>${e}</span>`).join(``);if(r!==this.piedeH){this.piedeH=r;let e=this.el.querySelector(`.piede`);e&&(e.innerHTML=r)}}scegli(){let e=this.voci[this.i];!e||e.no?.()?this.G.suono.suona(`ui`,{tono:.6}):(this.G.suono.suona(`ok`),e.f?.(),this.aperto&&this.voci.includes(e)&&this.disegna())}chiudi(){this.el.innerHTML=``,this.aperto=!1;let e=this.G.comandi;!e.pad&&!e.tocco&&e.tela.requestPointerLock?.()?.catch?.(()=>{})}passo(e){if(!this.aperto)return;this.piede();let t=this.voci.length;(e.premuto(`mSu`)||e.premuto(`mGiu`))&&!this.sposta&&t>1&&(this.i=(this.i+(e.premuto(`mGiu`)?1:t-1))%t,this.G.suono.suona(`ui`),this.disegna());for(let[n,r]of[[`mSin`,`sin`],[`mDes`,`des`]])e.premuto(n)&&(this.sposta?(this.i=(this.i+(r===`des`?1:t-1))%t,this.G.suono.suona(`ui`),this.disegna()):this.voci[this.i]?.[r]&&(this.voci[this.i][r](),this.G.suono.suona(`ui`),this.disegna()));e.premuto(`pausa`)&&(this.chiude||this.indietro)?(this.G.suono.suona(`ui`),(this.chiude||this.indietro)()):e.premuto(`x`)?this.scegli():e.premuto(`o`)&&this.indietro&&(this.G.suono.suona(`ui`),this.indietro())}},fd={a:0,b:3,c:6,t:9,r:12,R:15,l:19,L:22,due:26,s:28,d:33,g:38,j:39,e:40,o:42,x:43,y:47},pd=new L,md=new L,hd=new L,gd=new L,_d=new B,vd=new Ve,yd=new Ve,bd=new vt(0,0,0,`YXZ`);function xd(e,t,n){return pd.fromArray(e).normalize(),md.fromArray(t),md.addScaledVector(pd,-md.dot(pd)),md.lengthSq()<1e-6&&md.set(0,pd.z,-pd.y+.01),md.normalize(),hd.crossVectors(pd,md),n.setFromRotationMatrix(_d.makeBasis(hd,pd,md))}var Sd={a:[0,-.02,0],b:[0,0,0],c:[.02,0,0],t:[0,0,0],r:[-.33,.84,.16],R:[-.1,-.42,.9],l:[.33,.84,.1],L:[0,.2,1],due:[0,-.2],s:[.02,0,.08,0,.15],d:[-.03,0,-.08,0,-.3],g:0,j:0,e:[0,0],o:0,x:[0,0,0,0],y:[0,0,0,0]};function Cd(e){let t=new Float32Array(52);for(let n in fd){let r=fd[n],i=e[n];if(n===`R`||n===`L`){let a=n===`R`?e.r:e.l,o=n===`R`?-.16:.16,s=Array.isArray(i[0]);xd(s?i[0]:i,s?i[1]:[a[0]-o,a[1]-1.45,a[2]+.12],vd).toArray(t,r)}else if(typeof i==`number`)t[r]=i;else for(let e=0;e<i.length;e++)t[r+e]=i[e]}return t}var wd=[15,22];function Td(e,t){for(let n of wd){let r=0;for(let i=0;i<4;i++)r+=e[n+i]*t[n+i];if(r<0)for(let e=0;e<4;e++)t[n+e]*=-1}}function Ed(e){for(let t of wd){let n=Math.hypot(e[t],e[t+1],e[t+2],e[t+3])||1;for(let r=0;r<4;r++)e[t+r]/=n}}function Dd(e,t,n,r){for(let i of wd){let a=0;for(let n=0;n<4;n++)a+=e[i+n]*t[i+n];let o=a<0?-1:1;for(let a=0;a<4;a++)r[i+a]=e[i+a]*o*(1-n)+t[i+a]*n}for(let i=0;i<52;i++)i>14&&i<19||i>21&&i<26||(r[i]=e[i]+(t[i]-e[i])*n);Ed(r)}function Od(e,t,n={}){let r={...Sd,...e},i=t.map(([e,t])=>(r={...r,...t},{t:e,p:Cd(r)}));for(let e=1;e<i.length;e++)Td(i[e-1].p,i[e].p);let a=i.length,o=i.map(()=>new Float32Array(52));for(let e=1;e<a-1;e++){let t=i[e].t-i[e-1].t,n=i[e+1].t-i[e].t;for(let r=0;r<52;r++){let a=(i[e].p[r]-i[e-1].p[r])/t,s=(i[e+1].p[r]-i[e].p[r])/n;o[e][r]=a*s<=0?0:3*(t+n)/((2*n+t)/a+(n+2*t)/s)}}return{k:i,m:o,d:i[a-1].t,...n}}function kd(e,t,n){let r=e.k;if(t<=r[0].t)return n.set(r[0].p),n;if(t>=e.d)return n.set(r[r.length-1].p),n;let i=0;for(;r[i+1].t<t;)i++;let a=r[i+1].t-r[i].t,o=(t-r[i].t)/a,s=o*o,c=s*o,l=2*c-3*s+1,u=(c-2*s+o)*a,d=3*s-2*c,f=(c-s)*a,p=r[i].p,m=r[i+1].p,h=e.m[i],g=e.m[i+1];for(let e=0;e<52;e++)n[e]=l*p[e]+u*h[e]+d*m[e]+f*g[e];return Ed(n),n}var Ad=(e,t,n)=>e+(t-e)*n,jd=e=>e*e*(3-2*e);function Md(e,t,n,r,i,a,o=1){if(a<.01)return;let s=Ad(.6,.4,i),c=Ad(.42,.6,i),l=Ad(.1,.26,i);for(let[i,o]of[[28,0],[33,.5]]){let u=(t+o)%1,d,f,p;if(u<s){let e=u/s;d=c*(1-2*e),f=0,p=e<.2?-.3*(1-e/.2):e>.55?.75*jd((e-.55)/.45):0}else{let e=(u-s)/(1-s);d=c*(2*jd(e)-1),f=l*Math.sin(Math.PI*e)*(1+.3*(1-e)),p=Ad(.95,-.3,jd(e))}p>0&&(f+=.12*Math.sin(p)),r<-.2&&(p*=.4),e[i]=Ad(e[i],e[i]*.4+n*d,a),e[i+1]=Ad(e[i+1],f,a),e[i+2]=Ad(e[i+2],r*d,a),e[i+3]=Ad(e[i+3],p,a),e[i+4]*=1-a*.8}let u=Math.cos(t*2*Math.PI),d=Math.cos(t*4*Math.PI+.6);e[1]+=a*(-Ad(.02,.075,i)+Ad(.018,.045,i)*-d),e[2]+=a*.03*i*r,e[3]+=a*Ad(.03,.2,i)*r,e[4]+=a*(-u*Ad(.1,.2,i)*r+n*.35*(r<-.1?-1:1)),e[5]+=a*(.04*u-n*.06*i),e[6]+=a*Ad(.02,.1,i),e[7]+=a*(u*Ad(.16,.36,i)*r-n*.3*(r<-.1?-1:1)),e[8]+=a*n*-.05;let f=o*a*Ad(.1,.24,i);e[14]+=u*f*r,e[13]+=a*o*(i*.13+Math.abs(u)*.02),e[21]-=u*f*r,e[20]+=a*o*(i*.2),e[19]-=a*o*i*.05*(1+u)}new L(0,1,0);var Nd=new L(0,0,1),Pd=new L(0,0,-1),Fd=new B;new B;var Id=new L,Ld=new L,Rd=new L;function zd(e,t,n){return Ld.copy(e).normalize(),Rd.copy(t).addScaledVector(Ld,-t.dot(Ld)),Rd.lengthSq()<1e-8&&Rd.set(Ld.y,-Ld.x,.001),Rd.normalize(),Id.crossVectors(Ld,Rd),n.makeBasis(Id,Ld,Rd)}var Bd=[[`Head`,.13],[`Chest`,.17],[`Hips`,.15],[`ShinL`,.07],[`ShinR`,.07],[`FootL`,.09],[`FootR`,.09]],Vd=class{constructor(e,t,n,{presa:r=.055,scala:i}={}){let{radice:a,ossa:o,maglia:s}=Yc(e,t);this.ossa=o,this.maglia=s,this.mat=t,n.add(s),a.updateMatrixWorld(!0),this.radice=a,this.r={};for(let e in o)this.r[e]=o[e].userData.riposo,o[e].matrixWorldAutoUpdate=!1,o[e].matrixAutoUpdate=!1;this.S=i||this.r.ArmR.y/1.279,this.off=r*1,this.pos=new L,this.yaw=0,this.M=new B,this.P=Cd(Sd),this.testa=[0,0],this.urto=new L,this.vUrto=new L,this.incl=[0,0],this.g={};for(let e in this.r)this.g[e]={p:this.r[e].clone(),q:new Ve};this.arti=[];for(let[e,t,n,r]of[[`ArmR`,`ForeR`,`HandR`,Pd],[`ArmL`,`ForeL`,`HandL`,Pd],[`ThighL`,`ShinL`,`FootL`,Nd],[`ThighR`,`ShinR`,`FootR`,Nd]])if(o[e]){let i=this.r[t].clone().sub(this.r[e]),a=this.r[n].clone().sub(this.r[t]);this.arti[e]={a:e,b:t,c:n,l0:i.length(),l1:a.length(),i0:zd(i,r,new B).clone().invert(),i1:zd(a,r,new B).clone().invert(),d0:i,d1:a}}this.att={};for(let e of[`R`,`L`])if(o[`Fore`+e]){let t=this.arti[`Arm`+e].d1.clone().normalize(),n=new L(0,0,1).addScaledVector(t,-t.z).normalize(),r=new L().crossVectors(n,t),i=new B().makeBasis(r,n,t);this.att[e]={q:new Ve().setFromRotationMatrix(i),inv:new Ve().setFromRotationMatrix(i).invert(),F:t}}this.armi={}}arma(e,t,n=1){return t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,t.userData.scala=n,this.armi[e]=t,t}arto(e,t,n,r,i){let a=this.arti[e],o=this.g;pd.copy(r).sub(t);let s=Math.min(pd.length(),(a.l0+a.l1)*.9985),c=pd.normalize(),l=Math.abs(a.l0-a.l1)*1.05,u=Math.max(s,l),d=Be.clamp((a.l0*a.l0+u*u-a.l1*a.l1)/(2*a.l0*u),-1,1),f=Math.sqrt(1-d*d);md.copy(i).addScaledVector(c,-i.dot(c)).normalize();let p=hd.copy(t).addScaledVector(c,a.l0*d).addScaledVector(md,a.l0*f),m=gd.copy(t).addScaledVector(c,u);o[a.a].p.copy(t),o[a.b].p.copy(p),o[a.c].p.copy(m);let h=new L().copy(p).sub(t),g=new L().copy(m).sub(p),_=md.clone();return o[a.a].q.setFromRotationMatrix(zd(h,_,Fd).multiply(a.i0)),o[a.b].q.setFromRotationMatrix(zd(g,_,Fd).multiply(a.i1)),o[a.c]}applica(e=0,t=this.P){let n=this.S,r=this.r,i=this.g,a=e=>t[e];this.vUrto.addScaledVector(this.urto,-160*e).multiplyScalar(Math.exp(-9*e)),this.urto.addScaledVector(this.vUrto,e);let o=this.urto,s=t[42],c=i.Hips;c.p.set(r.Hips.x+a(0)*n,r.Hips.y+a(1)*n,r.Hips.z+a(2)*n),c.q.setFromEuler(bd.set(t[3]+o.x*.5+this.incl[0],t[4],t[5]+o.z*.5+this.incl[1]));let l=i.Chest;l.p.copy(r.Chest).sub(r.Hips).applyQuaternion(c.q).add(c.p),l.q.copy(c.q).multiply(vd.setFromEuler(bd.set(t[6]+o.x,t[7]+o.y,t[8]+o.z)));let u=i.Head;u.p.copy(r.Head).sub(r.Chest).applyQuaternion(l.q).add(l.p),vd.setFromEuler(bd.set(t[9]+this.testa[1],t[10]+this.testa[0],t[11])),u.q.copy(l.q).slerp(vd,.8),i.Mascella&&(i.Mascella.p.copy(r.Mascella).sub(r.Head).applyQuaternion(u.q).add(u.p),i.Mascella.q.copy(u.q),i.Mascella.p.addScaledVector(pd.set(0,-1,0).applyQuaternion(u.q),t[39]*.09)),i.Barba&&(i.Barba.p.copy(r.Barba).sub(r.Head).applyQuaternion(u.q).add(u.p),vd.setFromEuler(bd.set(-t[9]*.5-o.x*.4+t[39]*-.35+(this.barba?.x||0),0,this.barba?.z||0)),i.Barba.q.copy(u.q).multiply(vd));for(let[e,i,a,o]of[[`R`,12,15,-1],[`L`,19,22,1]]){if(!this.arti[`Arm`+e])continue;let s=new L().copy(r[`Arm`+e]).sub(r.Chest).applyQuaternion(l.q).add(l.p),c=new L((t[i]+t[0])*n,(t[i+1]+t[1])*n,(t[i+2]+t[2])*n);if(vd.fromArray(t,a),e===`L`&&t[26]>.01){yd.fromArray(t,15);let e=pd.set(0,1,0).applyQuaternion(yd);md.copy(this.presaR).addScaledVector(e,t[27]*n),hd.copy(md).sub(s).setY(md.y-s.y-.1*n),xd(e.toArray(),hd.toArray(),yd),yd.dot(vd)<0&&yd.set(-yd.x,-yd.y,-yd.z,-yd.w),vd.slerp(yd,t[26]),md.copy(this.presaR).addScaledVector(e.set(0,1,0).applyQuaternion(yd.fromArray(t,15)),t[27]*n),c.lerp(md,t[26])}let u=new L(0,0,1).applyQuaternion(vd),d=c.clone().addScaledVector(u,-this.off),f=new L(o*(.45+t[40+ +(e===`L`)]),-.6,-.7).applyQuaternion(l.q),p=this.arto(`Arm`+e,s,l.q,d,f);p.q.copy(vd).multiply(this.att[e].inv);let m=p.p.clone().addScaledVector(u,this.off);e===`R`&&(this.presaR=m);let h=this.armi[e];h&&(h.userData.l=[m,vd.clone()])}for(let[e,i,a]of[[`L`,28,1],[`R`,33,-1]]){if(!this.arti[`Thigh`+e])continue;let o=new L().copy(r[`Thigh`+e]).sub(r.Hips).applyQuaternion(c.q).add(c.p),s=r[`Foot`+e],l=new L(s.x+t[i]*n,s.y+t[i+1]*n,s.z+t[i+2]*n),u=new L(Math.sin(t[i+4]+a*.12+t[4]*.4),.1,Math.cos(t[i+4]+a*.12+t[4]*.4));this.arto(`Thigh`+e,o,c.q,l,u).q.setFromEuler(bd.set(t[i+3],t[i+4],0))}for(let e=0;e<6;e++){let t=i[`Gonna`+e];if(!t)continue;let n=e%2?`R`:`L`,a=pd.copy(i[`Shin`+n].p).sub(i[`Thigh`+n].p).normalize(),o=[.5,-.5,1.57,-1.57,2.64,-2.64][e],s=a.x*Math.sin(o)+a.z*Math.cos(o),l=.12*Math.sin((this.tG||0)*2+e),u=Be.clamp(s-.05*Math.sin(o)*(n===`L`?1:-1),-.25,.9)*(e>3?.6:.9)+l*.12;vd.setFromAxisAngle(md.set(Math.cos(o),0,-Math.sin(o)),-u),t.p.copy(r[`Gonna`+e]).sub(r.Hips).applyQuaternion(c.q).add(c.p),t.q.copy(c.q).multiply(vd)}this.scrivi(t,s)}scrivi(e,t){let n=this.S,r=this.M.makeRotationY(this.yaw+e[38]).setPosition(this.pos);if(t){let e=.5*n;if(r.multiply(Fd.makeTranslation(0,e,0)).multiply(Fd.makeRotationX(t)).multiply(Fd.makeTranslation(0,-e,0)),this.rotola){let e=9;for(let[t,i]of Bd)pd.copy(this.g[t].p).applyMatrix4(r),e=Math.min(e,pd.y-this.pos.y-i*n);r.elements[13]-=e}}let i=new L(1,1,1);for(let e in this.g){let t=this.ossa[e];t.userData.stoffa||t.matrixWorld.compose(this.g[e].p,this.g[e].q,i).premultiply(r)}for(let e in this.armi){let t=this.armi[e];t.userData.l&&t.matrixWorld.compose(t.userData.l[0],t.userData.l[1],pd.setScalar(t.userData.scala)).premultiply(r)}}punta(e,t,n,r=0){return n.set(0,t,r).applyMatrix4(this.armi[e].matrixWorld)}punto(e,t){return t.setFromMatrixPosition(this.ossa[e].matrixWorld)}colpo(e,t,n){let r=Math.sin(-this.yaw),i=Math.cos(-this.yaw),a=e*i+t*r,o=-e*r+t*i;this.vUrto.x+=o*n*9,this.vUrto.z-=a*n*9,this.vUrto.y+=(Math.random()-.5)*n*5}},Hd=class extends Vd{constructor(e,t,n){super(e,t,n,{scala:1}),this.S=1,this.arti.ArmL=this.rifai(`ArmL`,`ForeL`,`HandL`,Nd),this.arti.ArmR=this.rifai(`ArmR`,`ForeR`,`HandR`,Nd),this.arti.ThighL=this.rifai(`ThighL`,`ShinL`,`FootL`,Pd),this.arti.ThighR=this.rifai(`ThighR`,`ShinR`,`FootR`,Pd)}rifai(e,t,n,r){let i=this.r,a=i[t].clone().sub(i[e]),o=i[n].clone().sub(i[t]);return{a:e,b:t,c:n,l0:a.length(),l1:o.length(),i0:zd(a,r,new B).clone().invert(),i1:zd(o,r,new B).clone().invert(),d0:a,d1:o}}applica(e=0,t=this.P){let n=this.r,r=this.g;this.vUrto.addScaledVector(this.urto,-160*e).multiplyScalar(Math.exp(-9*e)),this.urto.addScaledVector(this.vUrto,e);let i=this.urto,a=r.Hips;a.p.set(t[0],n.Hips.y+t[1],n.Hips.z+t[2]),a.q.setFromEuler(bd.set(t[3]+i.x*.3+this.incl[0],t[4],t[5]+i.z*.4+this.incl[1]));let o=(e,t,i,a,o)=>{let s=r[e],c=r[t];return s.p.copy(n[e]).sub(n[t]).applyQuaternion(c.q).add(c.p),s.q.copy(c.q).multiply(vd.setFromEuler(bd.set(i,a,o))),s};o(`Chest`,`Hips`,t[6]+i.x*.3,t[7],t[8]),o(`Collo`,`Chest`,t[12]+i.x*.6,t[13]+this.testa[0]*.5+i.y,t[14]),o(`Head`,`Collo`,t[9]+this.testa[1]+i.x*.4,t[10]+this.testa[0]*.5,t[11]),o(`Coda`,`Hips`,.25+.1*Math.sin(performance.now()/300),.25*Math.sin(performance.now()/420),0);for(let[e,i,a,o,s,c]of[[`ArmL`,`Hand`,`L`,28,`Chest`,1],[`ArmR`,`Hand`,`R`,33,`Chest`,1],[`ThighL`,`Foot`,`L`,43,`Hips`,-1],[`ThighR`,`Foot`,`R`,47,`Hips`,-1]]){let l=r[s],u=new L().copy(n[e]).sub(n[s]).applyQuaternion(l.q).add(l.p),d=n[i+a],f=new L(d.x+t[o],d.y+t[o+1],d.z+t[o+2]);this.arto(e,u,l.q,f,new L(a===`L`?.1:-.1,0,c)).q.setFromEuler(bd.set(t[o+3],0,0))}this.scrivi(t,0)}};function Ud(e,t,n,r){let i=n>.5?{28:0,33:.12,43:.5,47:.62}:{28:0,33:.5,43:.5,47:0},a=Ad(.55,.32,n),o=Ad(.42,.75,n);for(let s in i){let c=+s,l=(t+i[s])%1,u,d,f;if(l<a){let e=l/a;u=o*(1-2*e),d=0,f=e>.6?.5*(e-.6)/.4:0}else{let e=(l-a)/(1-a);u=o*(2*jd(e)-1),d=Ad(.22,.42,n)*Math.sin(Math.PI*e),f=Ad(1.1,-.2,e)}e[c]*=1-r,e[c+1]=Ad(e[c+1],d,r),e[c+2]=Ad(e[c+2],u,r),e[c+3]=Ad(e[c+3],f,r)}let s=Math.cos(t*2*Math.PI);e[1]+=r*(-.08+.09*n*s),e[3]+=r*n*.13*Math.sin(t*2*Math.PI+.7),e[12]+=r*(n*.35-.12*n*Math.sin(t*2*Math.PI+.7)),e[9]-=r*n*.25}var Wd=class{constructor(e){this.f=e,this.p=[],this.n=[],this.o=[];let t=e.r;this.C=5,this.R=7;for(let n=0;n<5;n++)for(let r=0;r<7;r++){let i=t[`C`+n+r];this.o.push(i.clone()),this.p.push(i.clone()),this.n.push(i.clone()),e.ossa[`C`+n+r].userData.stoffa=!0}let n=(e,t)=>[e,t,this.o[e].distanceTo(this.o[t])];this.v=[];for(let e=0;e<5;e++)for(let t=0;t<7;t++){let r=e*7+t;t<6&&this.v.push(n(r,r+1)),e<4&&this.v.push(n(r,r+7)),e<4&&t<6&&(this.v.push(n(r,r+8)),this.v.push(n(r+1,r+7))),t<5&&this.v.push(n(r,r+2))}this.rel=[];for(let e=0;e<5;e++)this.rel.push(t[`C`+e+`0`].clone().sub(t.Chest));this.nato=!1,this.res=0,this.q0=[];for(let e=0;e<5;e++)for(let t=0;t<7;t++)this.q0.push(this.assi(e,t,this.o).clone().invert())}assi(e,t,n){let r=e*7+t,i=t<6?new L().subVectors(n[r+1],n[r]):new L().subVectors(n[r],n[r-1]),a=new L().subVectors(n[Math.min(4,e+1)*7+t],n[Math.max(0,e-1)*7+t]),o=i.normalize().negate(),s=a.addScaledVector(o,-a.dot(o)).normalize(),c=new L().crossVectors(s,o);return new Ve().setFromRotationMatrix(Fd.makeBasis(s,o,c))}reset(){this.nato=!1}passo(e,t){let n=this.f,r=n.ossa.Chest.matrixWorld,i=n.S,a=()=>{for(let e=0;e<5;e++)this.p[e*7].copy(this.rel[e]).applyMatrix4(r)};if(!this.nato||this.p[14].distanceTo(pd.copy(this.rel[2]).applyMatrix4(r))>2){let e=n.M;this.p.forEach((t,n)=>{t.copy(this.o[n]).applyMatrix4(e),this.n[n].copy(t)}),this.nato=!0}let o=[],s=(e,t,r,a)=>o.push([new L().lerpVectors(n.punto(e,pd),n.punto(t,md),r),a*i]);s(`Chest`,`Head`,.55,.17),s(`Chest`,`Head`,.1,.17),s(`Hips`,`Chest`,.3,.18),s(`Hips`,`ThighL`,1,.135),s(`Hips`,`ThighR`,1,.135);for(let e of`LR`)s(`Thigh`+e,`Shin`+e,.5,.115),s(`Shin`+e,`Foot`+e,0,.1),s(`Shin`+e,`Foot`+e,.5,.1),s(`Shin`+e,`Foot`+e,1,.1);let c=n.pos.y+.05;this.res=Math.min(this.res+e,.05);let l=1/90;for(;this.res>=l;){this.res-=l;let e=performance.now()/1e3;for(let n=0;n<35;n++){if(n%7==0)continue;let r=this.p[n],i=this.n[n];pd.copy(r).sub(i).multiplyScalar(.965),i.copy(r),r.add(pd),r.y-=9*l*l,r.addScaledVector(t,l*l*(1.2+Math.sin(e*2.3+n*.9)*.9+Math.sin(e*5.1+n*.37)*.5))}a();for(let e=0;e<5;e++){for(let[e,t,n]of this.v){let r=this.p[e],i=this.p[t];pd.subVectors(i,r);let a=pd.length()||1e-6,o=(a-n)/a,s=e%7?1:0,c=t%7?1:0;s+c!==0&&(pd.multiplyScalar(o/(s+c)),s&&r.add(pd),c&&i.sub(pd))}for(let e=0;e<35;e++){if(e%7==0)continue;let t=this.p[e];for(let[e,n]of o){pd.subVectors(t,e);let r=pd.length();r<n&&t.addScaledVector(pd,(n-r)/(r||1))}t.y<c&&(t.y=c)}}}a();let u=hd.set(1,1,1);for(let e=0;e<5;e++)for(let t=0;t<7;t++){let r=e*7+t;n.ossa[`C`+e+t].matrixWorld.compose(this.p[r],this.assi(e,t,this.p).multiply(this.q0[r]),u)}}},Gd=new L,Kd=e=>(e%=Math.PI*2,e>Math.PI?e-Math.PI*2:e<-Math.PI?e+Math.PI*2:e),q=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),qd=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Jd=(e,t,n)=>{let r=Kd(t-e);return e+Math.max(-n,Math.min(n,r))};async function Yd(e,t,n){let r=new lr((await Ic(e)).g,n||qc({neve:0}));return r.castShadow=!0,r.frustumCulled=!1,t.add(r),r}var Xd=class{constructor(e,t,n={}){Object.assign(this,{G:e,f:t,pos:new L,yaw:0,vel:new L,raggio:.35,alto:1.8,fase:0,andatura:0,corsa:0,clip:null,t:0,vivo:!0,hp:100,postura:0,passoLungo:1.5,...n}),this.B=new Float32Array(52),this.C=new Float32Array(52),this.da=new Float32Array(52),this.fd=1,this.ft=1,this.lampo=0,this.colpiti=new Set,this.pr=[]}parti(){this.da.set(this.f.P);for(let e of[38,42])this.da[e]=Kd(this.da[e])}gioca(e,{f:t=.09,v:n=1,su:r=!1,da:i=0}={}){this.parti(),this.fd=t,this.ft=0,this.clip=e,this.t=i,this.vc=n,this.su=r,this.colpiti.clear(),this.pr=[],this.uscita=0,this.eventi={}}smetti(e=.18){this.clip&&=(this.parti(),this.fd=e,this.ft=0,null)}scocca(e,t){return t===void 0||this.eventi[e]||this.t<t?!1:this.eventi[e]=!0}avanti(e){let t=this.clip?.avanti;if(!t)return 0;let[n,r,i]=t,a=e=>{let t=Math.max(0,Math.min(1,(e-n)/(r-n)));return t*t*(3-2*t)*i};return a(this.t)-a(this.t-e*this.vc)}anima(e,t,{braccia:n=1,S:r=this.f.S,passo:i=Md}={}){let a=this.f.P,o=this.B,s=Math.hypot(this.vel.x,this.vel.z),c=this.G.t+(this.sfasa??=Math.random()*9),l=Math.cos(this.yaw),u=Math.sin(this.yaw),d=s>.05?(this.vel.x*l-this.vel.z*u)/s:0,f=s>.05?(this.vel.x*u+this.vel.z*l)/s:0;this.lx=(this.lx??0)+(d-(this.lx??0))*Math.min(1,e*9),this.lz=(this.lz??1)+(f-(this.lz??1))*Math.min(1,e*9);let p=Math.min(1,s/(1.2*r)),m=Math.max(0,Math.min(1,(s/r-2.2)/2.6));this.andatura+=(p-this.andatura)*Math.min(1,e*11),this.corsa+=(m-this.corsa)*Math.min(1,e*7);let h=(1.45+1.9*this.corsa)*r*this.passoLungo/1.5,g=this.fase;if(this.fase=(this.fase+e*s/h)%1,s>.3&&!this.aria&&(!this.clip||this.su))for(let e of[.02,.52])(g<e&&this.fase>=e||g>this.fase&&e<.1&&this.fase>=e)&&this.piede?.(e>.3?`R`:`L`);o.set(t);let _=Math.sin(c*1.7);if(o[6]+=.012*_,o[1]+=.004*_,o[13]+=.008*_,o[20]+=.008*_,i===Md?Md(o,this.fase,this.lx,this.lz,this.corsa,this.andatura,n):i(o,this.fase,this.corsa,this.andatura),this.clip){if(this.t+=e*this.vc,kd(this.clip,this.t,this.C),this.su){for(let e of[0,1,2,28,29,30,31,32,33,34,35,36,37])this.C[e]=o[e];this.C[4]=o[4]*.6+this.C[4]*.4}else if(this.piediVivi&&s>.4)for(let e=28;e<38;e++)this.C[e]=o[e];a.set(this.C)}else a.set(o);if(this.ft<this.fd){this.ft+=e;let t=Math.min(1,this.ft/this.fd),n=t*t*(3-2*t);Dd(this.da,a.slice(),n,a)}this.f.pos.copy(this.pos),this.f.yaw=this.yaw,this.f.applica(e),this.lampo=Math.max(0,this.lampo-e*6),this.f.mat.userData.u.uLampo.value.setRGB(1,.62,.36).multiplyScalar(this.lampo*this.lampo*.5)}tocca(e,t,n,r=.2,i=e){let a=this.pr[i]??=[],o=t.map(t=>Array.isArray(t)?this.f.punta(e,t[0],new L,t[1]):this.f.punta(e,t,new L)),s=null;for(let e=0;e<o.length&&!s;e++){let t=a[e]||o[e];for(let i=1;i<=4;i++)if(Gd.lerpVectors(t,o[e],i/4),Gd.y>n.pos.y-.3&&Gd.y<n.pos.y+n.alto+.3&&Math.hypot(Gd.x-n.pos.x,Gd.z-n.pos.z)<n.raggio+r){s=Gd.clone();break}}return this.pr[i]=o,s}};async function Zd(e,t,n={},r=Vd){let i=qc({bordo:n.bordo??1}),a=new r(await Ic(e),i,t,n);return a.maglia.renderOrder=-5,a.intera=a.maglia.geometry,a.lieve=al(a.intera,n.cella||.03),a}var Qd=new L,$d=new L,ef=new L,{sin:tf,cos:nf,min:rf,max:af,exp:of}=Math,sf=class{constructor(e){this.G=e,this.c=new Zi(52,innerWidth/innerHeight,.12,1500),this.yaw=Math.PI,this.pitch=.12,this.d=4.4,this.dv=4.4,this.p=new L(0,1.5,3),this.s=0,this.sg=new L,this.regia=null,this.fov=52,this.fermo=0,addEventListener(`resize`,()=>{this.c.aspect=innerWidth/innerHeight,this.c.updateProjectionMatrix()})}scossa(e){this.s=rf(1.2,this.s+e)}dietro(){this.yaw=this.G.eroe.yaw,this.pitch=.12,this.p.copy(this.G.eroe.pos).setY(this.G.eroe.pos.y+1.5),this.dv=this.d}passo(e,t){let n=this.G,r=n.eroe,i=n.comandi,a=this.c;if(this.s=af(0,this.s-e*2.2),this.regia){let n=this.regia;n.t=(n.t||0)+t;let r=n.f(n.t);a.position.copy(r.da),a.lookAt(r.a),a.fov+=((r.fov||46)-a.fov)*rf(1,e*6),r.fine&&(this.regia=null,n.poi?.())}else{let t=n.mira,o=r.nome===`ama`?1.38:1.52;if(Qd.copy(r.pos),Qd.y+=o-(r.alta||0)*.5,t){let n=Math.atan2(t.pos.x-r.pos.x,t.pos.z-r.pos.z),i=Math.hypot(t.pos.x-r.pos.x,t.pos.z-r.pos.z);this.yaw+=Kd(n-this.yaw)*(1-of(-e*6.5));let a=t.alto>3,o=a?af(-.05,.17-.012*i):.2;this.pitch+=(o-this.pitch)*(1-of(-e*4)),this.d+=((a?6.1:4.7)-this.d)*(1-of(-e*3)),Qd.lerp($d.copy(t.pos).setY(t.pos.y+rf(t.alto*.62,2.6)),rf(a?.22:.28,(a?1.5:1)/af(i,1)))}else{if(this.yaw-=i.cx*e*(i.pad,1),this.pitch=rf(1.15,af(-.55,this.pitch+i.cy*e*(i.pad?.8:1))),this.fermo=i.cx||i.cy?0:this.fermo+e,this.fermo>1.4&&r.vel.length()>2){let t=Kd(r.yaw-this.yaw);Math.abs(t)<2.2&&(this.yaw+=t*e*.55*(i.pad?1:.4)),this.pitch+=(.13-this.pitch)*e*.5}this.d+=((r.scatto?4.7:4.2)-this.d)*(1-of(-e*3))}this.p.lerp(Qd,1-of(-e*(t?9:13)));let s=nf(this.pitch);$d.set(this.p.x-tf(this.yaw)*s*this.d,this.p.y+tf(this.pitch)*this.d+.15,this.p.z-nf(this.yaw)*s*this.d);let c=n.mondo.libera(this.p,$d),l=rf(this.d,af(.9,c));this.dv+=(l-this.dv)*(l<this.dv?rf(1,e*18):rf(1,e*3.5)),$d.sub(this.p).setLength(this.dv).add(this.p);let u=.32*rf(1,this.dv/3)*(t?1.2:1);$d.x-=nf(this.yaw)*u,$d.z+=tf(this.yaw)*u,a.position.copy($d),ef.copy(this.p),ef.x-=nf(this.yaw)*u,ef.z+=tf(this.yaw)*u,ef.x+=tf(this.yaw)*3,ef.z+=nf(this.yaw)*3,ef.y-=tf(this.pitch)*3,a.lookAt(ef);let d=52+(r.scatto?5:0)+ +!!t;a.fov+=(d-a.fov)*rf(1,e*5)}if(this.s>0){let e=this.s*this.s,t=n.tv*31;a.position.x+=tf(t*1.3)*e*.16,a.position.y+=tf(t*1.7+2)*e*.16,a.rotateZ(tf(t*1.1+4)*e*.035),a.rotateX(tf(t*1.9)*e*.022)}a.updateProjectionMatrix(),a.updateMatrixWorld()}},J=(e,t,n)=>Od(e,t,n),cf=Cd({...Sd,b:[0,-.12,0],c:[.03,.1,0]}),lf={a:[0,-.06,0],b:[.04,-.35,0],c:[.04,.2,0],r:[-.2,.98,.34],R:[[.22,.78,.5],[0,-.5,.8]],l:[.2,1.02,.26],L:[-.2,.8,.4],s:[.06,0,.2,0,.1],d:[-.08,0,-.2,0,-.6]},uf=Cd({...Sd,...lf}),df={...lf,a:[0,-.1,-.02],b:[.02,-.5,0],c:[.08,.35,0],r:[-.12,1.16,.4],R:[[.92,.36,.1],[0,-.2,1]],l:[.3,1.22,.4],L:[[.5,.3,-.6],[.1,.6,.8]],due:[0,.5]},ff=Cd({...Sd,...df}),Y={leggero1:J(lf,[[0,{}],[.17,{a:[-.05,-.08,-.06],b:[-.02,-.75,0],c:[-.04,-.45,.05],r:[-.52,1.36,-.08],R:[[-.35,.55,-.75],[-.5,-.2,.4]],l:[.24,1.08,.34],s:[.07,0,.28,0,.1],d:[-.1,0,-.22,0,-.7]}],[.25,{r:[-.56,1.34,-.06]}],[.32,{a:[.02,-.13,.1],b:[.1,-.1,0],c:[.1,.1,0],r:[-.3,1.16,.52],R:[[-.45,.05,.9],[.9,-.3,.2]],s:[.09,0,.5,0,.05]}],[.38,{a:[.04,-.15,.14],b:[.14,.35,0],c:[.12,.5,0],r:[.22,.96,.5],R:[[.85,-.25,.45],[.5,-.3,-.8]],l:[.34,.98,-.02],d:[-.1,.05,-.24,.5,-.5]}],[.48,{b:[.12,.5,0],c:[.1,.65,0],r:[.34,.9,.2],R:[[.6,-.3,-.7],[-.4,-.3,-.6]]}],[.62,{}],[.86,{...lf}]],{colpi:[[.285,.42,1,1]],combo:.44,fine:.7,avanti:[.18,.4,.75],suono:.27}),leggero2:J(lf,[[0,{b:[.12,.5,0],c:[.1,.65,0],r:[.34,.9,.2],R:[[.6,-.3,-.7],[-.4,-.3,-.6]],s:[.09,0,.42,0,.05],d:[-.1,.04,-.2,.4,-.5]}],[.16,{a:[0,-.1,.04],b:[.02,.62,0],c:[.02,.7,0],r:[.38,1.18,.06],R:[[.5,.35,-.8],[.4,-.2,-.5]],l:[.36,1,.1]}],[.22,{r:[.4,1.2,.05]}],[.29,{a:[-.02,-.14,.16],b:[.12,.05,0],c:[.1,.05,0],r:[.08,1.1,.58],R:[[.35,.08,.95],[-1,-.15,.2]],d:[-.09,0,.32,0,-.1],s:[.1,0,0,.1,.3]}],[.35,{b:[.14,-.45,0],c:[.1,-.4,0],r:[-.42,1.05,.46],R:[[-.9,.05,.4],[-.5,-.1,-.9]],s:[.1,.04,-.08,.45,.4],l:[.3,1.05,.3]}],[.46,{b:[.1,-.62,0],c:[.06,-.5,0],r:[-.6,1.08,.1],R:[[-.7,.15,-.7],[.5,-.1,-.8]]}],[.6,{}],[.84,{...lf}]],{colpi:[[.255,.39,1,1]],combo:.42,fine:.68,avanti:[.16,.38,.75],suono:.24}),leggero3:J(lf,[[0,{b:[.1,-.62,0],c:[.06,-.5,0],r:[-.6,1.08,.1],R:[[-.7,.15,-.7],[.5,-.1,-.8]],d:[-.09,0,.25,0,-.1],s:[.1,.04,-.08,.45,.4]}],[.2,{a:[0,0,0],b:[-.12,-.2,0],c:[-.2,-.1,0],r:[-.1,1.72,0],R:[[.1,.35,-.95],[0,.9,.3]],due:[1,-.13],s:[.08,.1,.16,.2,.1]}],[.3,{r:[-.1,1.76,-.04],R:[[.1,.2,-1],[0,1,.2]]}],[.38,{a:[0,-.12,.18],b:[.16,0,0],c:[.2,0,0],r:[-.08,1.4,.58],R:[[.02,.55,.85],[0,-.7,.6]],s:[.09,0,.52,0,.05]}],[.44,{a:[0,-.24,.22],b:[.3,.05,0],c:[.3,.05,0],r:[-.05,.86,.62],R:[[.02,-.32,.95],[0,-.95,-.3]],d:[-.1,.09,-.2,.7,-.3]}],[.62,{a:[0,-.25,.22]}],[1,{...lf,due:[0,-.13]}]],{colpi:[[.335,.48,1.35,1.6]],combo:.66,fine:.84,avanti:[.2,.44,.8],suono:.3}),pesante:J(lf,[[0,{}],[.24,{a:[-.04,-.12,-.1],b:[-.04,-.85,0],c:[-.06,-.4,.1],r:[-.36,1.42,-.2],R:[[-.15,.55,-.85],[-.3,.7,.3]],due:[1,-.13],s:[.08,0,.24,0,0],d:[-.12,0,-.3,0,-.8]}],[.42,{a:[-.05,-.15,-.13],r:[-.36,1.46,-.24],R:[[-.1,.35,-1],[-.3,.8,.2]]}],[.5,{a:[0,-.12,.12],b:[.12,-.2,0],c:[.14,0,0],r:[-.16,1.42,.46],R:[[0,.5,.85],[.3,-.7,.4]],s:[.1,0,.55,0,.05]}],[.56,{a:[.02,-.28,.24],b:[.32,.15,0],c:[.3,.15,0],r:[0,.78,.6],R:[[.1,-.45,.9],[.2,-.85,-.4]],d:[-.1,.1,-.26,.8,-.3]}],[.8,{}],[1.22,{...lf,due:[0,-.13]}]],{colpi:[[.46,.6,2.1,3]],carica:.42,combo:.86,fine:1,avanti:[.4,.56,.9],suono:.44}),pesante2:J(lf,[[0,{a:[.02,-.28,.24],b:[.32,.15,0],c:[.3,.15,0],r:[0,.78,.6],R:[[.1,-.45,.9],[.2,-.85,-.4]],due:[1,-.13],s:[.1,0,.5,0,.05],d:[-.1,.1,-.2,.6,-.3]}],[.25,{a:[.05,-.2,.02],b:[.1,.75,0],c:[.05,.6,0],r:[.4,.9,.05],R:[[.55,-.2,-.85],[.7,.2,-.3]]}],[.38,{r:[.42,.92,0]}],[.46,{a:[0,-.16,.16],b:[.05,.1,0],c:[0,0,0],r:[.05,1.2,.56],R:[[.3,.3,.9],[-.85,.4,0]],g:-1.2,d:[-.08,0,.2,0,-.1]}],[.56,{r:[-.35,1.35,.4],R:[[-.8,.4,.4],[-.5,.5,-.7]],b:[0,-.35,0],c:[-.05,-.35,0],g:-4.2}],[.68,{r:[-.5,1.3,.1],g:-6.283}],[.86,{}],[1.2,{...lf,due:[0,-.13],g:-6.283}]],{colpi:[[.42,.66,2.3,3]],combo:.9,fine:1.02,avanti:[.3,.62,1],suono:.4}),corsa:J(lf,[[0,{}],[.16,{a:[0,-.08,.05],b:[.05,-.6,0],c:[0,-.4,0],r:[-.4,1.2,-.22],R:[[.05,.1,1],[0,-1,0]],s:[.05,.1,.3,-.2,0],d:[-.05,.1,-.35,.8,0]}],[.3,{a:[0,-.2,.35],b:[.3,.25,0],c:[.15,.4,0],r:[-.12,1.12,.72],R:[[.02,.02,1],[0,-1,0]],l:[.4,1.05,-.2],s:[.08,0,.62,0,0],d:[-.08,.1,-.4,.9,-.2]}],[.52,{}],[.84,{...lf}]],{colpi:[[.22,.42,1.4,2]],combo:.56,fine:.66,avanti:[0,.36,1.9],suono:.2}),rotolata:J(lf,[[0,{a:[0,-.35,0],r:[.3,.8,.2],R:[[.6,-.2,-.7],[.3,-.3,-.6]],b:[.3,.6,0]}],[.12,{a:[0,-.32,.05],r:[.36,.78,.12]}],[.22,{a:[0,-.28,.12],b:[.22,-.1,0],c:[.1,-.1,0],r:[-.1,.72,.62],R:[[-.3,0,.95],[-1,0,-.3]],s:[.1,0,.3,0,.1]}],[.29,{b:[.15,-.5,0],c:[.1,-.4,0],r:[-.5,.8,.35],R:[[-.95,.1,.2],[-.2,0,-1]]}],[.5,{}],[.74,{...lf}]],{colpi:[[.17,.32,1.1,1.2]],combo:.4,fine:.55,avanti:[.05,.28,.7],suono:.15}),critico:J(lf,[[0,{}],[.28,{a:[0,-.12,-.12],b:[0,-.8,0],c:[0,-.4,0],r:[-.34,1.12,-.24],R:[[.05,.02,1],[0,-1,0]],l:[.1,1.2,.5],s:[.08,0,.2,0,0]}],[.36,{a:[0,-.2,.25],b:[.2,.2,0],c:[.15,.3,0],r:[-.06,1.12,.62],l:[.2,1.15,.35],s:[.08,0,.5,0,0],d:[-.08,.08,-.3,.6,-.3]}],[.86,{a:[0,-.22,.24]}],[1,{a:[0,-.1,-.1],b:[.05,-.5,0],r:[-.3,1.08,.1],l:[.12,1.3,.6]}],[1.4,{...lf}]],{colpi:[],combo:1.15,fine:1.2,avanti:[.28,.36,.25],suono:.3}),capriola:J({...lf,due:[0,-.13]},[[0,{}],[.07,{a:[0,-.3,.1],b:[.62,0,0],c:[.45,0,0],t:[.7,0,0],r:[-.24,.78,.5],R:[[-.75,.1,.3],[0,-1,.2]],l:[.24,.76,.52],L:[[.3,.2,.8],[0,1,0]],s:[.03,0,.12,.3,.1],d:[-.05,.04,-.3,.7,-.1],o:.42}],[.19,{a:[0,-.42,0],b:[.75,0,0],c:[.95,0,0],t:[1.9,0,0],r:[-.26,.86,.4],R:[[-.6,-.1,.5],[0,-1,.2]],l:[.24,.82,.42],s:[.02,.3,.2,.3,.1],d:[-.02,.33,.16,.3,-.1],o:2.3}],[.33,{o:4.5}],[.45,{a:[0,-.4,-.04],b:[.6,0,0],c:[.5,0,0],t:[.7,0,0],r:[-.3,.8,.4],l:[.3,.74,.42],s:[.05,.02,.16,-.1,.1],d:[-.05,.1,-.1,.6,-.1],o:6.05}],[.52,{a:[0,-.28,.04],b:[.4,0,0],c:[.25,0,0],t:[.1,0,0],s:[.05,0,.2,0,.1],d:[-.05,.02,-.2,.5,-.1],o:6.283}],[.66,{...lf,o:6.283}]],{fine:.5}),salta:J(lf,[[0,{}],[.07,{a:[0,-.24,.02],b:[.34,0,0],c:[.2,0,0],r:[-.34,.8,-.16],R:[[-.2,-.3,-.9],[0,-1,.2]],l:[.36,.82,-.2],L:[0,-.4,.9],s:[.05,0,.12,.1,.1],d:[-.06,.02,-.2,.4,-.1]}],[.17,{a:[0,.05,.04],b:[.1,0,0],c:[-.06,0,0],t:[-.1,0,0],r:[-.42,1.12,.22],R:[[-.45,.1,.8],[0,-1,.2]],l:[.44,1.28,.3],s:[.05,.14,.3,-.1,.1],d:[-.06,-.08,-.3,.9,-.1]}],[.38,{a:[0,0,0],b:[.24,0,0],c:[.14,0,0],t:[.12,0,0],r:[-.46,1.16,.16],l:[.5,1.26,.14],s:[.06,.34,.3,.15,.1],d:[-.07,.26,-.16,.8,-.1]}],[.62,{a:[0,-.03,0],b:[.12,0,0],c:[.1,0,0],t:[.2,0,0],r:[-.46,1.2,.12],l:[.5,1.28,.08],s:[.07,.04,.2,-.15,.1],d:[-.08,.06,-.12,.25,-.1]}]],{stacco:.07}),schivata:J(lf,[[0,{}],[.1,{a:[0,-.2,-.05],b:[.2,-.2,0],c:[.15,0,0],s:[.05,.05,.35,0,0],d:[-.06,.08,.1,.2,-.3]}],[.26,{a:[0,-.14,0],s:[.05,0,.1,0,0],d:[-.08,0,-.3,.2,-.4]}],[.42,{...lf}]],{fine:.34}),beve:J({},[[0,{l:[.24,.9,.26]}],[.32,{l:[.1,1.36,.26],L:[[0,.95,.2],[-.4,0,-.9]],t:[-.1,0,0],c:[-.04,.1,0]}],[.5,{l:[.05,1.5,.22],L:[[0,.55,-.8],[-.5,.1,-.7]],t:[-.42,0,0],c:[-.12,.1,0]}],[.95,{}],[1.25,{...Sd,l:[.3,1,.2],L:[[0,.95,.2],[-.4,0,-.9]]}]],{fine:1.15}),paraColpo:J(df,[[0,{a:[0,-.14,-.08],c:[-.06,.35,0],r:[-.1,1.16,.28],l:[.28,1.2,.3]}],[.3,{...df}]],{fine:.24}),respinge:J(df,[[0,{}],[.07,{a:[0,-.08,.08],b:[.06,.2,0],c:[0,.35,0],r:[-.02,1.36,.5],R:[[-.6,.7,.2],[-.6,0,.8]],l:[.26,1.3,.4]}],[.3,{r:[-.35,1.4,.3],R:[[-.8,.5,-.1],[-.5,0,-.8]]}],[.5,{...lf}]],{fine:.34}),colpito:J(lf,[[0,{}],[.08,{a:[0,-.12,-.14],b:[-.22,.25,0],c:[-.3,.2,.1],t:[.3,.2,0],r:[-.42,1,.24],R:[[-.6,.3,.6],[0,-1,.2]],l:[.42,1.1,.2],s:[.08,.04,.22,-.3,.1],d:[-.1,0,-.4,.2,-.4]}],[.26,{a:[0,-.16,-.1]}],[.5,{...lf}]],{fine:.42}),aTerra:J(lf,[[0,{}],[.14,{a:[0,.1,-.1],b:[-.7,.1,0],c:[-.3,0,0],t:[.4,0,0],r:[-.6,1.3,.2],l:[.6,1.3,.2],s:[.12,.3,.3,-.4,0],d:[-.12,.24,.24,-.4,0]}],[.36,{a:[0,-.68,-.2],b:[-1.45,.1,0],c:[-.15,0,0],r:[-.66,.94,-.2],R:[[-.8,0,-.5],[0,-1,.2]],l:[.62,.94,-.2],s:[.14,.12,.62,-1,.3],d:[-.14,.1,.55,-1,-.3]}],[.8,{}],[1.05,{a:[.05,-.5,-.06],b:[.3,.5,.1],c:[.5,0,0],r:[-.3,.66,.3],R:[[-.2,-.1,.95],[0,-1,0]],l:[.36,.62,.24],s:[.1,0,.22,0,.1],d:[-.08,.1,-.36,.9,-.2]}],[1.35,{...lf}]],{fine:1.2}),muore:J(lf,[[0,{}],[.2,{a:[0,-.1,-.05],b:[-.15,.1,0],c:[-.25,0,0],t:[-.3,0,0],r:[-.46,1,.2],l:[.46,1,.2]}],[.65,{a:[0,-.42,.05],b:[.1,0,0],c:[.35,0,0],t:[.5,0,0],r:[-.4,.7,.3],R:[[-.3,-.1,.9],[0,-1,0]],l:[.36,.7,.3],s:[.06,.1,-.12,1.1,0],d:[-.06,.1,-.16,1.1,0]}],[.95,{a:[0,-.44,.06],c:[.4,0,0]}],[1.45,{a:[0,-.72,.42],b:[1.4,.2,.1],c:[.12,.1,0],t:[1.1,.7,0],r:[-.5,.92,.5],R:[[-.6,0,.8],[0,-1,0]],l:[.42,.9,.62],s:[.06,.06,-.42,1.5,.1],d:[-.06,.06,-.5,1.5,-.1]}],[1.6,{a:[0,-.74,.42]}]],{fine:9}),siede:J({},[[0,{}],[.6,{a:[0,-.4,-.1],b:[.35,0,0],c:[.3,0,0],t:[.3,0,0],r:[-.2,.8,.3]}],[1.1,{a:[0,-.62,-.12],b:[-.05,.1,0],c:[.35,-.1,0],t:[.38,.1,0],r:[-.34,.94,.4],R:[[.25,.1,.95],[0,-1,.1]],l:[.2,1.02,.42],L:[[-.7,.1,.6],[0,-.6,.5]],s:[.06,0,.42,0,.2],d:[-.02,-.06,.28,-.1,-1],e:[.1,.1]}],[2,{}]],{fine:99}),accende:J({},[[0,{}],[.5,{a:[0,-.3,.05],b:[.3,.2,0],c:[.35,.1,0],t:[.2,0,0],l:[.1,.86,.62],L:[[0,.9,.1],[0,0,1]],r:[-.36,.84,.1],s:[.05,0,.26,0,0],d:[-.06,.08,-.24,.6,-.2]}],[1.2,{l:[.06,.94,.66]}],[1.7,{...Sd}]],{fine:1.6}),inchino:J({},[[0,{}],[.4,{t:[-.1,0,0]}],[1,{r:[-.12,1.9,.18],R:[[0,1,.05],[0,0,1]],c:[-.1,.1,0],t:[-.3,0,0],l:[.36,.86,.05]}],[2.6,{}],[3.2,{...Sd}]],{fine:3.2})},pf={a:[0,-.13,0],b:[.24,0,0],c:[.24,0,0],t:[-.1,0,0],r:[-.34,.98,.34],R:[[-.1,.7,.6],[0,-.5,.8]],l:[.34,.98,.34],L:[[.1,.7,.6],[0,-.5,.8]],s:[.09,0,.12,0,.2],d:[-.09,0,-.12,0,-.3],e:[.3,.3]},mf={fermo:Cd({...Sd,...pf}),graffio:J(pf,[[0,{}],[.4,{a:[0,-.2,-.1],b:[.1,-.5,0],c:[0,-.4,0],r:[-.52,1.5,-.1],R:[[-.2,.6,-.7],[-.2,.5,.5]],l:[.42,1.1,.3]}],[.55,{r:[-.52,1.56,-.12]}],[.64,{a:[0,-.24,.2],b:[.4,.35,0],c:[.3,.4,0],r:[.12,.8,.6],R:[[.3,-.3,.8],[.6,-.7,-.2]],s:[.09,0,.35,0,.1],l:[.52,1.4,-.1],L:[[.2,.6,-.7],[.2,.5,.5]]}],[.82,{l:[.54,1.5,-.1]}],[.91,{b:[.4,-.4,0],c:[.3,-.45,0],l:[-.12,.8,.6],L:[[-.3,-.3,.8],[-.6,-.7,-.2]],r:[-.35,.85,.2],d:[-.09,0,.3,0,0],a:[0,-.24,.3]}],[1.2,{}],[1.55,{...pf}]],{colpi:[[.58,.7,12,.6,`R`],[.85,.97,12,.6,`L`]],avanti:[.5,.92,1.5],fine:1.5}),balzo:J(pf,[[0,{}],[.35,{a:[0,-.36,-.1],b:[.5,0,0],c:[.2,0,0],r:[-.42,.9,-.2],l:[.42,.9,-.2]}],[.55,{}],[.72,{a:[0,.35,0],b:[-.1,0,0],c:[-.2,0,0],r:[-.4,1.75,-.1],R:[[-.1,.6,-.7],[0,.7,.5]],l:[.4,1.75,-.1],L:[[.1,.6,-.7],[0,.7,.5]],s:[.08,.5,.1,.5,0],d:[-.08,.45,-.1,.6,0]}],[.95,{a:[0,-.28,.15],b:[.6,0,0],c:[.35,0,0],r:[-.16,.72,.62],R:[[0,-.3,.9],[0,-.9,-.3]],l:[.16,.72,.62],L:[[0,-.3,.9],[0,-.9,-.3]],s:[.1,0,.25,0,.1],d:[-.1,0,-.2,.2,-.2]}],[1.35,{}],[1.7,{...pf}]],{colpi:[[.84,1,20,1.4,`R`],[.84,1,1,0,`L`]],avanti:[.55,.95,3.2],fine:1.65}),colpito:J(pf,[[0,{}],[.07,{a:[0,-.1,-.2],b:[-.3,.4,0],c:[-.4,.2,.1],t:[.3,.3,0],r:[-.5,1,.1],l:[.5,1.1,.1],s:[.1,0,.2,0,.1],d:[-.1,0,-.35,.2,-.3]}],[.3,{}],[.52,{...pf}]],{fine:.45}),stordito:J(pf,[[0,{}],[.2,{a:[0,-.42,-.05],b:[.3,0,.1],c:[.5,0,0],t:[.6,.2,.1],r:[-.35,.6,.25],R:[[-.2,-.5,.7],[0,-1,0]],l:[.35,.6,.25],L:[[.2,-.5,.7],[0,-1,0]],s:[.1,.1,-.15,1,0],d:[-.1,0,.15,0,-.2]}],[2.3,{t:[.6,-.2,-.1]}],[2.8,{...pf}]],{fine:2.7}),muore:J(pf,[[0,{}],[.15,{a:[0,.05,-.2],b:[-.6,.3,0],c:[-.3,0,0],r:[-.6,1.4,.1],l:[.6,1.4,.1],s:[.1,.2,.2,-.4,0],d:[-.1,.1,.1,-.3,0]}],[.42,{a:[0,-.55,-.3],b:[-1.5,.2,0],r:[-.6,.9,-.2],l:[.6,.9,-.2],s:[.14,.1,.5,-1.2,.3],d:[-.14,.1,.4,-1.2,-.3]}],[2,{}]],{fine:9})},hf={a:[0,-.03,0],b:[0,-.5,0],c:[.04,.2,0],r:[-.24,.95,.22],R:[[.12,.85,.45],[0,-.4,.9]],due:[1,.42],l:[.1,1.1,.4],s:[.06,0,.2,0,0],d:[-.06,0,-.2,0,-.9],j:0},gf={fermo:Cd({...Sd,...hf}),affondo:J(hf,[[0,{}],[.45,{a:[0,-.12,-.16],b:[0,-1,0],c:[0,-.2,0],r:[-.34,1.02,-.3],R:[[.12,.06,1],[0,-1,0]],due:[1,.55],j:1}],[.72,{r:[-.34,1.02,-.34]}],[.82,{a:[0,-.2,.28],b:[.15,-.2,0],c:[.1,.1,0],r:[-.16,1.08,.42],R:[[.05,.02,1],[0,-1,0]],s:[.06,0,.55,0,0],j:0}],[1.05,{}],[1.45,{...hf}]],{colpi:[[.75,.92,22,1.4]],avanti:[.7,.85,1.5],fine:1.4}),falciata:J(hf,[[0,{}],[.5,{a:[-.05,-.1,-.05],b:[0,-1.1,0],c:[0,-.6,0],r:[-.45,1.1,-.12],R:[[-.75,.25,-.6],[-.3,0,.9]],due:[1,.4],j:1}],[.75,{r:[-.46,1.12,-.16]}],[.86,{a:[0,-.16,.12],b:[.1,-.2,0],c:[.05,0,0],r:[-.2,1.02,.5],R:[[-.3,0,.95],[1,0,.3]],s:[.08,0,.4,0,.1]}],[.95,{b:[.1,.5,0],c:[.05,.55,0],r:[.2,1,.4],R:[[.9,0,.35],[.3,0,-.95]],j:0}],[1.2,{b:[.1,.7,0]}],[1.3,{}],[1.42,{b:[.05,.1,0],c:[0,0,0],r:[0,1.05,.52],R:[[.2,.05,.95],[-1,0,.2]],d:[-.08,0,.25,0,-.2]}],[1.5,{b:[.05,-.6,0],c:[0,-.4,0],r:[-.36,1.05,.32],R:[[-.95,.05,.2],[-.2,0,-.95]]}],[1.75,{}],[2.1,{...hf}]],{colpi:[[.8,.98,24,1.6],[1.36,1.54,20,1.2]],avanti:[.75,1.5,1.7],fine:2.05}),fendente:J(hf,[[0,{}],[.55,{a:[0,0,-.08],b:[-.1,-.4,0],c:[-.2,0,0],r:[-.2,1.6,0],R:[[.05,.65,-.75],[0,.8,.5]],due:[1,-.4],j:1}],[.92,{r:[-.2,1.66,-.04]}],[1.04,{a:[0,-.22,.2],b:[.35,-.1,0],c:[.3,0,0],r:[-.1,.9,.62],R:[[0,-.18,.98],[0,-1,-.2]],s:[.08,0,.5,0,0],j:0}],[1.5,{}],[1.95,{...hf}]],{colpi:[[.96,1.08,34,2.4]],avanti:[.9,1.04,1],fine:1.9,schianto:1.05}),colpito:J(hf,[[0,{}],[.08,{a:[0,-.08,-.12],b:[-.18,-.2,0],c:[-.25,.1,0],t:[.2,.2,0]}],[.3,{}],[.55,{...hf}]],{fine:.45}),stordito:J(hf,[[0,{}],[.25,{a:[0,-.36,0],b:[.3,-.2,0],c:[.4,0,0],t:[.5,0,.15],r:[-.2,.72,.4],R:[[.05,.95,.1],[0,0,1]],due:[1,.4],s:[.08,.1,-.2,1,0],d:[-.08,0,.2,0,-.2],j:1}],[2.6,{t:[.5,0,-.15]}],[3.1,{...hf}]],{fine:3}),muore:J(hf,[[0,{}],[.4,{a:[0,-.36,0],b:[.2,-.2,0],c:[.35,0,0],t:[.4,0,.1],s:[.08,.1,-.2,1,0],d:[-.08,.1,-.2,1,0],j:1}],[.9,{a:[0,-.6,.5],b:[1.4,0,.1],c:[.1,0,0],t:[.9,.5,0],r:[-.4,.95,.5],R:[[-.6,0,.7],[0,-1,0]],due:[0,.4],l:[.4,.95,.6],s:[.08,.1,-.4,1.5,0],d:[-.08,.1,-.5,1.5,0]}],[2,{}]],{fine:9})},_f={a:[0,0,0],b:[0,-.2,0],c:[.04,.1,0],r:[-.42,.98,.36],R:[[.02,.98,.1],[0,0,1]],l:[.5,1.1,.35],L:[[0,.8,.4],[0,-.4,.8]]},vf={fermo:Cd({...Sd,..._f}),lancia:J(_f,[[0,{}],[.55,{c:[-.18,-.3,0],b:[-.05,-.4,0],r:[-.4,1.65,.1],R:[[-.1,.9,-.4],[0,.4,.9]],l:[.45,1.4,.2]}],[.95,{r:[-.4,1.7,.08]}],[1.05,{c:[.25,.3,0],b:[.1,.2,0],r:[-.2,1.2,.62],R:[[0,.45,.9],[0,-.9,.4]],l:[.5,1,0]}],[1.35,{}],[1.8,{..._f}]],{lancio:1.03,fine:1.75}),spazza:J(_f,[[0,{}],[.45,{b:[0,-.6,0],c:[0,-.5,0],r:[-.56,1.1,-.1],R:[[-.8,.3,-.5],[0,0,1]]}],[.65,{}],[.78,{b:[.05,.4,0],c:[.1,.5,0],r:[.1,1,.6],R:[[.7,.1,.7],[.7,0,-.7]]}],[1.1,{}],[1.5,{..._f}]],{colpi:[[.68,.82,18,1.6]],fine:1.45}),colpito:J(_f,[[0,{}],[.08,{b:[-.15,.2,.08],c:[-.25,.1,.1],t:[.2,.2,0]}],[.4,{..._f}]],{fine:.35}),stordito:J(_f,[[0,{}],[.25,{b:[.1,0,.12],c:[.3,0,.1],t:[.4,.2,.2],r:[-.5,.7,.3],R:[[-.3,.6,.6],[0,0,1]],l:[.5,.7,.3]}],[2.4,{b:[.1,0,-.12],t:[.4,-.2,-.2]}],[2.9,{..._f}]],{fine:2.8}),muore:J(_f,[[0,{}],[.3,{b:[-.3,.2,.1],c:[-.3,0,0],r:[-.6,1.5,.1],l:[.6,1.5,.1]}],[1.2,{a:[0,-.5,0],b:[.2,0,.1],c:[.5,0,0],t:[.7,0,0],r:[-.5,.8,.3],l:[.5,.8,.3]}],[2,{a:[0,-.7,0]}]],{fine:9})},yf={a:[0,-.04,0],b:[0,0,0],c:[0,0,0],r:[0,0,0],t:[0,0,0],s:[0,0,0,0,0],d:[0,0,0,0,0],x:[0,0,0,0],y:[0,0,0,0]},bf={fermo:Cd({...Sd,...yf}),cornata:J(yf,[[0,{}],[.4,{a:[0,-.1,-.2],r:[.55,-.6,0],t:[.5,-.2,-.2],c:[0,-.2,0]}],[.66,{r:[.62,-.72,0]}],[.8,{a:[0,-.08,.25],r:[.45,.2,0],t:[.45,.1,.1],c:[0,.1,0],s:[0,0,.3,0,0]}],[.9,{r:[-.05,.75,0],t:[.2,.3,.3],c:[0,.25,0]}],[1.2,{}],[1.5,{...yf}]],{colpi:[[.7,.93,24,2]],avanti:[.66,.88,1.6],fine:1.45}),incorna:J(yf,[[0,{}],[.35,{a:[0,-.16,-.22],r:[.9,0,0],t:[.6,0,0]}],[.6,{}],[.72,{a:[0,-.02,.3],r:[.5,0,0],t:[.5,0,0],s:[0,0,.25,0,0],d:[0,0,.2,0,0]}],[.84,{r:[-.5,0,0],t:[-.15,0,0],b:[-.1,0,0]}],[1.1,{}],[1.45,{...yf}]],{colpi:[[.62,.88,28,2.6]],avanti:[.58,.8,2],fine:1.4}),impenna:J(yf,[[0,{}],[.5,{a:[0,-.28,-.12],b:[-.85,0,0],c:[-.12,0,0],r:[.2,0,0],t:[.5,0,0],s:[0,1.35,.55,.9,0],d:[0,1.2,.35,.9,0]}],[.95,{b:[-.92,0,0],s:[0,1.55,.6,.9,0],d:[0,1.45,.4,.9,0]}],[1.12,{a:[0,-.12,.1],b:[.06,0,0],c:[.05,0,0],r:[.35,0,0],t:[.3,0,0],s:[0,0,.25,0,0],d:[0,0,.2,0,0]}],[1.45,{}],[1.85,{...yf}]],{colpi:[],schianto:1.1,avanti:[.95,1.12,1],fine:1.8}),calcio:J(yf,[[0,{}],[.28,{a:[0,-.12,.1],b:[.1,0,0],r:[.2,.5,0],t:[0,.7,0]}],[.42,{a:[0,.05,.15],b:[.42,0,0],x:[0,1,-.75,-1.2],y:[0,1.1,-.85,-1.2],r:[-.1,.4,0]}],[.6,{}],[.85,{...yf}]],{colpi:[],calcio:.42,fine:.85}),raggio:J(yf,[[0,{}],[.6,{a:[0,-.06,-.1],r:[-.35,0,0],t:[-.2,0,0]}],[1.1,{r:[.35,-.75,0],t:[.12,-.25,0],s:[.12,0,.15,0,0],d:[-.12,0,.15,0,0]}],[2.3,{r:[.35,.75,0],t:[.12,.25,0]}],[2.6,{}],[3,{...yf}]],{raggio:[1.1,2.3],fine:2.95}),carica:J(yf,[[0,{}],[.3,{r:[.7,0,0],t:[.5,0,0],d:[0,.3,-.35,.8,0]}],[.45,{d:[0,.02,.1,0,0]}],[.65,{d:[0,.3,-.35,.8,0]}],[.8,{d:[0,.02,.1,0,0],a:[0,-.12,-.15]}],[1,{}]],{fine:1}),schiantata:J(yf,[[0,{}],[.15,{a:[0,-.35,-.1],b:[.12,0,.12],r:[.5,.2,0],t:[.4,.3,.2],s:[.2,0,.4,0,0],d:[-.2,0,.35,0,0]}],[2.2,{t:[.4,-.2,-.2]}],[2.7,{...yf}]],{fine:2.6}),colpito:J(yf,[[0,{}],[.08,{a:[0,-.08,-.12],r:[-.25,.3,0],t:[.2,.2,.1]}],[.4,{...yf}]],{fine:.35}),muore:J(yf,[[0,{}],[.4,{a:[0,-.2,-.1],b:[-.35,0,0],r:[-.4,.2,0],t:[-.4,0,0],s:[0,.6,.4,.8,0],d:[0,.4,.2,.8,0]}],[1,{a:[.2,-.85,0],b:[.05,.1,.9],r:[.4,.2,0],t:[.5,0,.3],s:[.5,.25,.5,1,0],d:[.6,.1,.3,1,0],x:[.5,.25,-.3,1],y:[.6,.1,-.4,1]}],[1.5,{a:[.3,-.92,0],b:[0,.1,1.25],r:[.7,.3,0]}],[2,{}]],{fine:9}),ruggisce:J(yf,[[0,{}],[.5,{a:[0,-.1,-.1],b:[-.1,0,0],r:[.3,0,0],t:[.3,0,0]}],[.9,{b:[-.25,0,0],r:[-.65,0,0],t:[-.55,0,0],s:[0,.3,.2,.5,0]}],[2,{r:[-.6,.1,0]}],[2.5,{...yf}]],{fine:2.4})},xf={a:[0,-.04,0],b:[.03,-.35,0],c:[.05,.15,0],r:[-.4,.98,.3],R:[[-.35,.72,.45],[0,-.3,.9]],l:[.44,.9,.2],L:[[0,.3,.9],[0,-.9,.2]],due:[0,.35],s:[.06,0,.12,0,.2],d:[-.08,0,-.14,0,-.5],e:[.25,.25]},Sf={...xf,due:[1,.35]},X={fermo:Cd({...Sd,...xf}),trono:J(xf,[[0,{a:[0,-.32,-.1],b:[-.1,0,0],c:[.15,0,0],t:[.3,0,0],r:[-.5,.86,.3],R:[[-.1,.99,.1],[0,0,1]],l:[.5,.9,.25],s:[.06,0,.34,0,.2],d:[-.06,0,.34,0,-.2]}],[1.2,{t:[-.05,0,0]}],[2.2,{a:[0,-.2,.1],b:[.4,0,0],c:[.2,0,0]}],[3,{...xf}]],{fine:3}),schianto:J(Sf,[[0,{}],[.5,{a:[0,0,-.1],b:[-.12,-.35,0],c:[-.2,-.1,0],r:[-.26,1.55,-.02],R:[[-.05,.6,-.75],[0,.8,.5]],due:[1,-.3],s:[.06,0,.2,0,.1]}],[.95,{a:[0,.03,-.13],r:[-.26,1.62,-.06],R:[[-.05,.45,-.9],[0,.9,.4]]}],[1.07,{a:[0,-.16,.16],b:[.3,0,0],c:[.28,0,0],r:[-.14,1.12,.62],R:[[0,.2,.95],[0,-1,.2]],s:[.08,0,.42,0,.1]}],[1.13,{a:[0,-.24,.2],b:[.42,.05,0],c:[.34,0,0],r:[-.12,.72,.62],R:[[0,-.2,.95],[0,-1,-.2]]}],[1.6,{}],[2.05,{...xf}]],{colpi:[[1,1.18,42,4]],schianto:1.13,raggioS:5.2,avanti:[.95,1.12,1.6],fine:2}),spazza:J(Sf,[[0,{}],[.55,{a:[-.05,-.1,-.05],b:[.02,-.95,0],c:[0,-.5,0],r:[-.46,1,-.2],R:[[-.8,.15,-.55],[-.4,0,.8]],due:[1,.3]}],[.82,{r:[-.48,1.02,-.26],R:[[-.65,.2,-.75],[-.5,0,.7]]}],[.95,{a:[0,-.14,.12],b:[.12,-.1,0],c:[.1,-.05,0],r:[-.18,.88,.52],R:[[-.35,-.06,.93],[1,0,.3]],s:[.08,0,.4,0,.1]}],[1.05,{b:[.1,.55,0],c:[.08,.5,0],r:[.26,.94,.4],R:[[.95,.02,.3],[.3,0,-.95]]}],[1.25,{b:[.06,.8,0],r:[.42,1,.1],R:[[.7,.1,-.7],[-.7,0,-.7]]}],[1.4,{}],[1.95,{...xf}]],{colpi:[[.86,1.1,34,3]],avanti:[.8,1.05,1.8],combo:1.36,fine:1.9}),rovescio:J(Sf,[[0,{b:[.06,.8,0],c:[.08,.5,0],r:[.42,1,.1],R:[[.7,.1,-.7],[-.7,0,-.7]],due:[1,.3]}],[.3,{r:[.44,1.04,.02],R:[[.55,.2,-.85],[-.7,0,-.5]]}],[.5,{}],[.63,{a:[0,-.12,.14],b:[.1,.1,0],c:[.08,0,0],r:[.1,.92,.56],R:[[.3,-.04,.95],[-1,0,.3]],d:[-.08,0,.3,0,-.1]}],[.73,{b:[.08,-.6,0],c:[.05,-.45,0],r:[-.4,.98,.3],R:[[-.95,.05,.1],[-.1,0,-.95]]}],[1,{r:[-.5,1.05,0]}],[1.15,{}],[1.65,{...xf}]],{colpi:[[.55,.78,34,3]],avanti:[.45,.72,1.8],combo:1,fine:1.6}),uppercut:J(Sf,[[0,{b:[.08,-.6,0],c:[.05,-.45,0],r:[-.4,.98,.3],R:[[-.95,.05,.1],[-.1,0,-.95]],due:[1,.3]}],[.35,{a:[-.05,-.2,-.05],b:[.25,-.7,0],c:[.15,-.3,0],r:[-.42,.74,-.1],R:[[-.35,-.3,-.85],[0,-1,.3]]}],[.62,{}],[.75,{a:[0,-.12,.15],b:[.1,.1,0],c:[0,.1,0],r:[-.14,.8,.6],R:[[-.1,-.1,1],[0,1,.2]],s:[.08,0,.4,0,.1]}],[.86,{a:[0,.03,.1],b:[-.15,.35,0],c:[-.25,.2,0],r:[.05,1.5,.4],R:[[.1,.95,.2],[0,.2,-1]]}],[1.2,{}],[1.75,{...xf}]],{colpi:[[.68,.88,38,4]],avanti:[.6,.8,1.8],fine:1.7}),carica:J(xf,[[0,{}],[.5,{a:[0,-.12,-.1],b:[.2,-.5,0],c:[.1,-.2,0],r:[-.48,.8,-.24],R:[[-.35,-.1,-.9],[0,-1,0]]}],[.8,{}]],{fine:.8}),salto:J(Sf,[[0,{}],[.55,{a:[0,-.34,-.08],b:[.4,-.2,0],c:[.2,0,0],r:[-.36,.82,-.12],R:[[-.3,.1,-.9],[0,-1,0]]}],[.75,{}],[.95,{a:[0,.1,0],b:[-.15,0,0],c:[-.25,0,0],r:[-.24,1.62,-.06],R:[[-.05,.5,-.85],[0,.8,.5]],due:[1,-.3],s:[.08,.3,.05,.5,.1],d:[-.08,.25,-.2,.8,-.2]}],[1.45,{r:[-.24,1.68,-.1]}],[1.6,{a:[0,-.3,.18],b:[.46,0,0],c:[.36,0,0],r:[-.12,.7,.6],R:[[0,-.22,.95],[0,-1,-.2]],s:[.1,0,.4,0,.1],d:[-.1,0,-.2,.1,-.3]}],[2.2,{}],[2.7,{...xf}]],{colpi:[[1.5,1.64,46,5]],schianto:1.6,raggioS:7.5,volo:[.78,1.58],fine:2.6}),regali:J(xf,[[0,{}],[.5,{b:[0,.55,0],c:[-.05,.4,0],l:[.5,1.1,-.25],L:[[.2,.5,-.7],[.2,-.4,-.7]],r:[-.42,.96,.2]}],[.85,{l:[.42,1.6,-.12],c:[-.2,.4,0]}],[1,{b:[.12,-.3,0],c:[.15,-.3,0],l:[.1,1.35,.6],L:[[0,.2,.9],[0,-.9,.4]],s:[.08,0,.35,0,.1]}],[1.25,{}],[1.6,{...xf}]],{lancio:.98,fine:1.55}),ruggito:J(xf,[[0,{}],[.55,{a:[0,-.12,0],b:[.2,0,0],c:[.35,0,0],t:[.4,0,0],r:[-.45,.86,.3],l:[.42,.86,.3],j:0}],[1,{a:[0,.02,0],b:[-.1,0,0],c:[-.3,0,0],t:[-.45,0,0],r:[-.72,1.2,0],R:[[-.6,.7,.2],[0,-.3,.9]],l:[.72,1.2,0],j:1}],[1.3,{c:[-.34,0,.04]}],[1.6,{c:[-.3,0,-.04]}],[1.9,{c:[-.34,0,.04]}],[2.3,{c:[-.3,0,0]}],[2.8,{...xf,j:0}]],{schianto:1.02,raggioS:6.5,spinta:!0,fine:2.7}),fiato:J(xf,[[0,{}],[.6,{a:[0,-.03,-.1],b:[-.1,0,0],c:[-.25,0,0],t:[-.3,0,0],l:[.5,1,0],r:[-.5,.96,0],j:.5}],[.9,{}],[1.05,{a:[0,-.12,.1],b:[.18,0,0],c:[.22,-.35,0],t:[.16,-.55,0],j:1}],[2.3,{c:[.22,.35,0],t:[.16,.55,0]}],[2.5,{j:0}],[3,{...xf}]],{fiato:[1.05,2.3],fine:2.9}),rotante:J(Sf,[[0,{}],[.6,{a:[-.05,-.14,0],b:[.05,-.9,0],c:[0,-.5,0],r:[-.44,.96,-.16],R:[[-.85,.05,-.5],[-.5,0,.8]],due:[1,.3]}],[.9,{}],[1.05,{b:[.1,0,0],c:[.05,0,0],r:[-.05,.95,.56],R:[[-.05,.02,1],[1,0,0]],s:[.08,0,.1,0,.1],d:[-.08,0,0,0,-.1],g:.6}],[1.9,{g:12}],[2.15,{g:13.2,b:[.1,.6,0],r:[.3,.95,.3],R:[[.9,.05,.3],[.3,0,-.9]]}],[2.6,{g:12.566,b:[.2,.3,0]}],[3.1,{...xf,g:12.566}]],{colpi:[[.98,1.35,30,3],[1.36,1.7,30,3],[1.71,2.1,30,3]],avanti:[.95,2,6],fine:3}),pestone:J(xf,[[0,{}],[.45,{a:[-.03,.02,-.05],b:[-.1,-.3,0],c:[-.12,0,0],d:[-.05,.42,.24,.3,-.1],r:[-.6,1.1,.2],l:[.6,1.05,.1]}],[.62,{d:[-.05,.48,.26,.2,-.1]}],[.74,{a:[0,-.16,.08],b:[.2,-.1,0],c:[.2,0,0],d:[-.05,0,.28,0,-.1]}],[1,{}],[1.4,{...xf}]],{schianto:.72,raggioS:3.6,sotto:!0,fine:1.35}),colpito:J(xf,[[0,{}],[.1,{b:[-.08,-.2,0],c:[-.18,.2,0],t:[.15,.2,0]}],[.5,{...xf}]],{fine:.4}),stordito:J(xf,[[0,{}],[.4,{a:[0,-.3,0],b:[.35,-.1,0],c:[.4,0,0],t:[.5,0,0],r:[-.42,.72,.4],R:[[-.1,.98,.1],[0,0,1]],l:[.36,.6,.35],s:[.08,0,.24,0,.2],d:[-.08,.05,-.24,.9,-.1]}],[3.2,{t:[.4,.1,0]}],[3.9,{...xf}]],{fine:3.8}),muore:J(xf,[[0,{}],[.6,{a:[0,-.05,-.08],b:[-.15,0,0],c:[-.3,0,0],t:[-.4,0,0],r:[-.6,1.2,.1],l:[.6,1.2,.1],j:1}],[1.5,{a:[0,-.32,.05],b:[.2,0,0],c:[.35,0,0],t:[.5,0,0],r:[-.45,.7,.3],R:[[-.3,.3,.9],[0,-1,0]],l:[.4,.66,.3],s:[.08,.1,-.1,1.2,0],d:[-.08,.1,-.12,1.2,0]}],[2.6,{t:[.3,.2,0]}],[3.4,{a:[0,-.55,.6],b:[1.3,.1,.05],c:[.1,0,0],t:[.8,.3,0],r:[-.55,.8,.5],R:[[-.8,-.05,.6],[0,-1,0]],l:[.5,.8,.6],s:[.08,.12,-.3,1.5,0],d:[-.08,.12,-.34,1.5,0]}],[4,{}]],{fine:99})},Cf={fermo:Cd({...Sd,a:[0,0,0]}),finto:Cd({...Sd,a:[0,-.12,0]}),morso:J({a:[0,0,0]},[[0,{}],[.35,{a:[0,-.06,-.25],b:[-.3,0,0],j:.4}],[.55,{b:[-.42,0,0],j:.9,t:[.6,0,0]}],[.7,{a:[0,.3,.3],b:[.25,0,0],j:1.1,t:[1,0,0]}],[.8,{a:[0,0,.35],j:0,b:[.3,0,0]}],[1.1,{}],[1.4,{a:[0,0,0],b:[0,0,0],t:[0,0,0]}]],{colpi:[[.64,.84,26,2]],avanti:[.55,.82,2.2],fine:1.35}),trappola:J({a:[0,-.12,0]},[[0,{}],[.12,{j:1.25,a:[0,.1,0],b:[-.3,0,0]}],[.3,{a:[0,.4,.5],b:[.3,0,0],t:[1,0,0]}],[.4,{j:0}],[.9,{a:[0,0,0],b:[0,0,0],t:[0,0,0]}]],{colpi:[[.2,.45,34,2.6]],avanti:[.12,.4,1.2],fine:.85}),colpito:J({a:[0,0,0]},[[0,{}],[.08,{a:[0,.05,-.2],b:[-.3,.3,.1],j:.4}],[.4,{a:[0,0,0],b:[0,0,0],j:0}]],{fine:.35}),stordito:J({a:[0,0,0]},[[0,{}],[.2,{b:[.1,0,.3],j:.7,t:[.8,0,0]}],[2.2,{b:[.1,0,-.2]}],[2.6,{b:[0,0,0],j:0,t:[0,0,0]}]],{fine:2.5}),muore:J({a:[0,0,0]},[[0,{}],[.3,{a:[0,.3,-.2],b:[-.8,.4,.3],j:1.2}],[.7,{a:[0,0,-.4],b:[-1.6,.5,.2],j:1.4,t:[.8,0,0]}],[1,{}]],{fine:9})},wf=new L,Tf=new L,Ef=new L,Df=e=>Math.round(55*e**1.45+45),Of=class extends Xd{constructor(e,t,n,r){super(e,n,{nome:t,raggio:.34,alto:t===`ama`?1.6:1.8}),this.spada=n.arma(`R`,r,t===`ama`?1:1.12),this.man=new Wd(n),this.scia=new fl(e.scena,[.55,.8,1.1]),this.base=new Float32Array(52),this.gK=0,this.bK=0,this.liv={vigore:1,tempra:1,forza:1},this.carbone=0,this.maxTazze=4,this.tazze=4,this.lama=0,this.ricalcola(),this.hp=this.maxHp,this.st=this.maxSt,this.attesa=null,this.attesaT=0,this.inv=0,this.fermoSt=0,this.paraT=9,this.parryT=0,this.stato=`libero`,this.scatto=!1,this.sfinito=0,this.ferito=0,this.aria=null,this.tonfo=9,n.rotola=!0}get livello(){return this.liv.vigore+this.liv.tempra+this.liv.forza-2}ricalcola(){let e=this.nome===`ama`;this.maxHp=(e?100:112)+(this.liv.vigore-1)*16,this.maxSt=(e?118:104)+(this.liv.tempra-1)*9,this.danno=(e?21:23)*(1+(this.liv.forza-1)*.12)*(1+this.lama*.14),this.ricarica=e?56:48}chiedi(e){this.attesa=e,this.attesaT=.34}libero(){return!this.aria&&(!this.clip||this.su)}get alta(){return this.aria?Math.max(0,this.pos.y-K(this.pos.x,this.pos.z)):0}spendi(e){this.st-=e,this.fermoSt=.62,this.st<0&&(this.st=0,this.sfinito=.5)}passo(e){let t=this.G,n=t.comandi,r=this.clip;this.inv=Math.max(0,this.inv-e),this.attesaT-=e,this.attesaT<=0&&(this.attesa=null),this.paraT+=e,this.fermoSt-=e,this.ferito=Math.max(0,this.ferito-e*1.6),this.fermoSt<=0&&!this.scatto&&(this.st=Math.min(this.maxSt,this.st+this.ricarica*(this.para?.35:1)*e));let i=t.stato===`gioco`&&this.vivo,a=0,o=0,s=0;if(i){let e=t.camera.yaw,r=n.sx,i=n.sy;s=Math.min(1,Math.hypot(r,i)),a=Math.sin(e)*i-Math.cos(e)*r,o=Math.cos(e)*i+Math.sin(e)*r,n.premuto(`o`)&&this.chiedi(`capriola`),n.premuto(`salto`)&&!(t.hud.inv&&n.giu.x)&&this.chiedi(`salto`),n.premuto(`r1`)&&this.chiedi(`leggero`),n.premuto(`r2`)&&this.chiedi(`pesante`),n.premuto(`q`)&&this.chiedi(`beve`),n.premuto(`l1`)&&(this.paraT=0)}let c=s>.1?Math.atan2(a,o):null,l=t.mira,u=!r||this.su||r.combo!==void 0&&this.t>=r.combo||r.fine!==void 0&&this.t>=r.fine;if(i&&this.attesa&&u&&!this.bloccato&&!this.aria){let e=this.attesa,n=r&&!this.su?r:null;if(e===`capriola`&&this.st>1){this.attesa=null,this.spendi(19);let e=c??(l?this.yaw+Math.PI:this.yaw);this.rot=e,this.inv=.42,c===null?(this.gioca(Y.schivata,{f:.05}),this.rotV=[-3.4,.3],this.rot=this.yaw):(this.yaw=e,this.gioca(Y.capriola,{f:.05,v:1.05}),this.rotV=[7.4,.5]),t.suono.suona(`rotola`,{pos:this.pos}),this.rotT=0}else if(e===`salto`&&this.st>1){this.attesa=null,this.spendi(12);let e=c===null?0:Math.max(this.scatto?6.6:3.9*Math.max(.5,s),0),t=c??this.yaw;!l&&c!==null&&(this.yaw=t),this.aria={vy:0,su:!1,vx:Math.sin(t)*e,vz:Math.cos(t)*e},this.gioca(Y.salta,{f:.05}),this.f.incl[0]*=.5}else if(e===`leggero`&&this.st>1){this.attesa=null;let e=t.nemici.find(e=>e.vivo&&!e.fuori&&e.stordito&&!e.trafitto&&qd(e.pos,this.pos)<e.raggio+2.3&&Math.abs(Kd(q(this.pos,e.pos)-this.yaw))<1.3);if(e)this.critico(e);else{let e=n===Y.leggero1?Y.leggero2:n===Y.leggero2?Y.leggero3:n===Y.capriola||n===Y.schivata?Y.rotolata:this.scatto&&this.vel.length()>4.6?Y.corsa:Y.leggero1;this.attacca(e,c,15)}}else e===`pesante`&&this.st>1?(this.attesa=null,this.attacca(n===Y.pesante?Y.pesante2:Y.pesante,c,26),this.caricato=0,this.rilascio=!1):e===`beve`&&(this.attesa=null,this.tazze>0&&!this.su?(this.gioca(Y.beve,{f:.14,su:!0}),t.suono.suona(`beve`,{pos:this.pos})):this.tazze||t.hud.avviso(`La cioccolata è finita`))}this.para=i&&n.tenuto(`l1`)&&(!this.clip||this.clip===Y.paraColpo)&&this.sfinito<=0,this.sfinito-=e,this.bK+=(+!!this.para-this.bK)*Math.min(1,e*18);let d=this.clip,f=0,p=0;if(d===Y.salta&&this.aria){let t=this.aria,n=Math.min(1,e*2.2);if(s>.1){let e=Math.max(3,Math.hypot(t.vx,t.vz));t.vx+=(a/s*e-t.vx)*n,t.vz+=(o/s*e-t.vz)*n}f=t.vx,p=t.vz,this.vel.set(f,0,p)}else if(d===Y.capriola||d===Y.schivata){this.rotT+=e;let[t,n]=this.rotV,r=Math.max(0,1-this.rotT/n),i=t*(d===Y.capriola?Math.min(1,.55+r*1.1)*(this.rotT<n?1:.25):r);f=Math.sin(this.rot)*i,p=Math.cos(this.rot)*i,this.scatto=!1}else if(d&&!this.su){let t=this.avanti(e)/Math.max(e,1e-4);f=Math.sin(this.yaw)*t,p=Math.cos(this.yaw)*t,(d===Y.colpito||d===Y.aTerra)&&(f+=this.spinta.x,p+=this.spinta.z,this.spinta.multiplyScalar(Math.exp(-6*e)));let n=d.colpi?.[0]?.[0];if(n!==void 0&&this.t<n){let t=l?q(this.pos,l.pos):c;t!=null&&(this.yaw=Jd(this.yaw,t,(l?9:7)*e))}this.vel.set(0,0,0)}else if(i&&!this.bloccato){let t=(n.tenuto(`o`)||n.tenuto(`corre`))&&this.st>0&&s>.3;this.scatto=t&&!this.para&&!this.su&&(this.scatto?this.st>0:this.st>12),this.scatto&&(this.st-=13*e,this.fermoSt=.4,this.st<=0&&(this.st=0,this.scatto=!1,this.sfinito=.6));let r=this.scatto?6.6:s>.62?4.3:1.75*s/.62;this.para&&(r=Math.min(r,2)),this.su&&(r=Math.min(r,1.6)),l&&!this.scatto&&(r=Math.min(r,3.7)),s<.1&&(r=0);let i=s>.1?a/s*r:0,u=s>.1?o/s*r:0,d=Math.min(1,e*(r>this.vel.length()?11:15));this.vel.x+=(i-this.vel.x)*d,this.vel.z+=(u-this.vel.z)*d,f=this.vel.x,p=this.vel.z,l&&!this.scatto?this.yaw=Jd(this.yaw,q(this.pos,l.pos),11*e):s>.1&&(this.yaw=Jd(this.yaw,c,(this.scatto?8:12)*e))}else this.vel.multiplyScalar(Math.exp(-10*e)),f=this.vel.x,p=this.vel.z;i&&!this.bloccato&&!this.aria&&(!d||this.su)?[f,p]=this.aggira(f,p,e):this.giro=null;let m=this.pos.x,h=this.pos.z,g=Math.hypot(f,p)*e;this.pos.x+=f*e,this.pos.z+=p*e;for(let e of t.nemici)if(e.vivo&&!e.fuori&&!e.fantasma&&!(this.inv>0&&e.raggio<.7)){let t=qd(e.pos,this.pos),n=e.raggio+this.raggio;t<n&&t>.001&&Math.abs(e.pos.y-this.pos.y)<2&&(this.pos.x+=(this.pos.x-e.pos.x)/t*(n-t),this.pos.z+=(this.pos.z-e.pos.z)/t*(n-t))}this.libera||t.mondo.limita(this.pos,this.raggio),this.fermato=g>.005&&Math.hypot(this.pos.x-m,this.pos.z-h)<g*.3?(this.fermato||0)+e:0;let _=K(this.pos.x,this.pos.z);this.aria&&(this.libera||d!==Y.salta&&!this.aria.su)&&(this.aria=null),this.aria?this.vola(e,_):this.pos.y+=(_-this.pos.y)*Math.min(1,e*14),this.tonfo+=e,d&&d.carica&&!this.rilascio&&(!i||!n.tenuto(`r2`)?this.rilascio=!0:this.t>=d.carica-.02&&(this.caricato=Math.min(1,this.caricato+e/.85),this.t=d.carica-.02,this.vc=0,this.spada.material.userData.u.uLampo.value.setRGB(.25,.55,.9).multiplyScalar(this.caricato*1.6),Math.random()<.4&&t.fx.braci(this.f.punta(`R`,.4+Math.random()*.7,wf),1,.05,[.6,1.6,2.8]),this.caricato>=1&&(this.rilascio=!0)),this.rilascio&&(this.vc=1));let v=!1;if(d?.colpi&&!this.su){for(let[e,[n,r,i,a]]of d.colpi.entries())if(this.t>=n-.03&&this.t<=r+.02){v=!0;for(let e of t.nemici){if(!e.vivo||e.fuori||this.colpiti.has(e))continue;let n=this.tocca(`R`,[.25,.6,.95,1.25],e,.28,`n`+e.id);if(n){this.colpiti.add(e);let r=1+(this.caricato||0)*(d.carica?.75:0);t.colpisci(e,this.danno*i*r,a*(1+(this.caricato||0)*(d.carica?.7:0)),n,this),(d.carica||d===Y.pesante2)&&t.ustiona(e,this.danno)}}}}if(this.scocca(`sibilo`,d?.suono)&&t.suono.suona(d.carica||d===Y.leggero3?`fendenteG`:`fendente`,{pos:this.pos}),d===Y.beve&&this.scocca(`su`,.6)&&(this.tazze--,this.cura=this.maxHp*.52,t.fx.braci(wf.copy(this.pos).setY(this.pos.y+1),14,.35,[2.6,1.1,.3])),this.cura>0){let t=Math.min(this.cura,this.maxHp*.9*e);this.cura-=t,this.hp=Math.min(this.maxHp,this.hp+t)}d===Y.critico&&this.preda&&(this.scocca(`affonda`,.34)&&t.colpisci(this.preda,this.danno*(this.preda.boss?3.6:4.2),0,this.preda.pos.clone().setY(this.preda.pos.y+Math.min(1.5,this.preda.alto*.5)),this,!0),this.scocca(`estrae`,.9)&&(t.fx.scintille(this.f.punta(`R`,.9,wf),16,[4,1.6,.4],5),this.preda=null)),d&&d.fine!==void 0&&this.t>=d.fine&&this.vivo&&!this.bloccato&&(d!==Y.capriola||s>.1||this.t>.6)&&(this.smetti(d===Y.capriola?.14:.2),this.vel.set(f*.7,0,p*.7),this.caricato=0),d?.carica||this.spada.material.userData.u.uLampo.value.multiplyScalar(Math.exp(-8*e));let y=l||t.nemici.some(e=>e.vivo&&!e.fuori&&e.sveglio&&qd(e.pos,this.pos)<9);if(this.gK+=((y&&!this.scatto?1:0)-this.gK)*Math.min(1,e*6),Dd(cf,uf,this.gK,this.base),this.bK>.01&&Dd(this.base,ff,this.bK,this.base),this.tonfo<.3){let e=Math.sin(Math.PI*Math.min(1,this.tonfo/.3)**.7)*this.peso,t=this.base;t[1]-=.2*e,t[3]+=.3*e,t[6]+=.16*e,t[13]-=.1*e,t[20]-=.1*e}if(l){let t=this.f;wf.copy(l.pos).sub(this.pos),t.testa[0]+=(Math.max(-.7,Math.min(.7,Kd(Math.atan2(wf.x,wf.z)-this.yaw)))-t.testa[0])*Math.min(1,e*8),t.testa[1]+=(Math.max(-.5,Math.min(.2,-Math.atan2(l.alto*.75+wf.y-1.6,Math.hypot(wf.x,wf.z))))-t.testa[1])*Math.min(1,e*8)}else this.f.testa[0]*=.9,this.f.testa[1]*=.9;let b=Kd(this.yaw-(this.yp??this.yaw))/Math.max(e,.001);this.yp=this.yaw,this.f.incl[1]+=(this.corsa*Math.max(-.16,Math.min(.16,b*.03))-this.f.incl[1])*Math.min(1,e*7),this.f.incl[0]+=((this.scatto?.13:0)-this.f.incl[0])*Math.min(1,e*7),this.anima(e,this.base,{braccia:1-this.bK}),Ef.set(.9,0,.5).addScaledVector(Tf.set(f,0,p),-.55),this.man.passo(e,Ef),this.scia.passo(e,this.f.punta(`R`,.3,wf),this.f.punta(`R`,1.17,Tf),v)}vola(e,t){let n=this.aria,r=this.G;if(!n.su){if(this.pos.y=t,this.t<Y.salta.stacco)return;n.su=!0,n.vy=5.3,r.passoSuono(this.pos,1.2),r.suono.suona(`fendente`,{pos:this.pos,vol:.25,tono:.7}),r.fx.neve(wf.copy(this.pos).setY(t),7,1.3,.1)}if(this.clip!==Y.salta&&(n.vy=Math.min(n.vy,0)),n.vy-=15.5*e,this.pos.y+=n.vy*e,!(this.pos.y>t||n.vy>0)){this.pos.y=t,this.aria=null,this.tonfo=0,this.peso=Math.min(1,-n.vy/5.3),this.clip===Y.salta&&(this.smetti(.12),this.fase=.02),r.suono.suona(`passoG`,{pos:this.pos,vol:.4,tono:1.25}),r.passoSuono(this.pos,1.5),r.fx.neve(wf.copy(this.pos).setY(t),14,1.8,.14),r.camera.scossa(.08),r.comandi.scuoti(.25,.15,70);for(let e of`LR`){let t=this.f.punto(`Foot`+e,wf);r.mondo.tracce.metti(t.x,t.z,.1,.18,this.yaw,1)}}}attacca(e,t,n){t!==null&&!this.G.mira&&(this.yaw=Jd(this.yaw,t,1.4)),this.spendi(n),this.caricato=0,this.rilascio=!e.carica,this.gioca(e,{f:.06,v:this.nome===`ama`?1.07:1})}critico(e){this.preda=e,e.trafitto=!0,e.preso=1.2,this.yaw=q(this.pos,e.pos);let t=e.raggio+.95;this.pos.x=e.pos.x-Math.sin(this.yaw)*t,this.pos.z=e.pos.z-Math.cos(this.yaw)*t,this.inv=1.5,this.gioca(Y.critico,{f:.08})}piede(e){let t=this.f.punto(`Foot`+e,wf),n=K(t.x,t.z);this.G.mondo.tracce.metti(t.x,t.z+0,.085,.17,this.yaw,.95),this.G.passoSuono(t,this.corsa>.5?1:.6),this.corsa>.6&&this.G.fx.neve(t.setY(n),2,1.2,.07)}subisci(e,t,n,{parabile:r=!0,magia:i=!1,spinta:a=1,terra:o=!1}={}){let s=this.G;if(!this.vivo||this.inv>0||s.stato!==`gioco`||o&&this.alta>.22)return`schivato`;i&&s.reliquie?.includes(`crema`)&&(e*=.55);let c=Math.abs(Kd(q(this.pos,n.pos||n)-this.yaw))<1.35;if(this.para&&c&&!i){if(this.paraT<.21&&r)return this.gioca(Y.respinge,{f:.03}),this.st=Math.min(this.maxSt,this.st+22),this.inv=.35,this.f.punta(`R`,.6,wf),s.fx.scintille(wf,34,[5,3.4,1.4],8),s.mondo.lampo(wf.x,wf.y,wf.z,[1,.8,.5],60,9,.25),s.suono.suona(`respinge`,{pos:this.pos}),s.ferma(.13),s.lento(.35,.3),s.camera.scossa(.25),s.comandi.scuoti(.9,.9,160),`respinto`;let i=t*15+e*.35;return this.st-=i,this.fermoSt=.8,this.f.punta(`R`,.6,wf),s.fx.scintille(wf,14,[4,2.4,1],5),s.suono.suona(`parata`,{pos:this.pos}),s.camera.scossa(.15+t*.05),s.comandi.scuoti(.5,.3,110),this.hp-=e*(t>3?.4:.18),this.st<=0?(this.st=0,this.sfinito=1.1,this.gioca(Y.colpito,{f:.04,v:.62}),this.spingi(n,4),s.suono.suona(`rottura`,{pos:this.pos})):(this.gioca(Y.paraColpo,{f:.03,su:!0}),this.spingi(n,t*.8)),this.hp<=0&&this.muori(),`parato`}this.hp-=e,this.ferito=1,this.cura=0,this.lampo=.8,wf.copy(this.pos).setY(this.pos.y+1.1),s.fx.scintille(wf,10,[3,.5,.3],4),s.suono.suona(`ferita`,{pos:this.pos}),s.camera.scossa(.25+t*.1),s.ferma(.05+t*.01),s.comandi.scuoti(.6+t*.1,.6,160+t*30);let l=this.pos.x-(n.pos||n).x,u=this.pos.z-(n.pos||n).z,d=Math.hypot(l,u)||1;return this.f.colpo(l/d,u/d,.8),this.spada.material.userData.u.uLampo.value.setRGB(0,0,0),this.caricato=0,this.preda=null,this.hp<=0?(this.muori(),`preso`):(t>=2.3?(this.yaw=q(this.pos,n.pos||n),this.gioca(Y.aTerra,{f:.05}),this.inv=1.15,this.spingi(n,(4+t*1.5)*a)):(this.gioca(Y.colpito,{f:.04}),this.inv=.38,this.spingi(n,(2+t)*a)),`preso`)}spingi(e,t){let n=e.pos||e,r=qd(n,this.pos)||1;this.spinta=new L((this.pos.x-n.x)/r*t,0,(this.pos.z-n.z)/r*t)}aggira(e,t,n){let r=Math.hypot(e,t),i=Math.atan2(e,t),a=this.G.mondo,o=this.raggio,s=.08;if(r<1)return this.giro=null,[e,t];if(!this.giro&&this.fermato>.06&&a.solidi.some(e=>e.on!==!1&&qd(e,this.pos)<e.r+o+.12)){let e=(e,t,n)=>{for(let r=0;r<n;r++)e.x+=Math.sin(t)*s,e.z+=Math.cos(t)*s,a.limita(e,o);return e},t=null;for(let n of[5,10,16,24])for(let r of[.9,-.9,1.57,-1.57,2.1,-2.1]){let a=e(e({x:this.pos.x,z:this.pos.z},i+r,n),i,9),o=(a.x-this.pos.x)*Math.sin(i)+(a.z-this.pos.z)*Math.cos(i);o>.3&&(!t||n===t.n&&o>t.q)&&(t={n,q:o,k:r})}t&&(this.giro={k:t.k,g:i,t:t.n*s/r})}let c=this.giro;return c?(((c.t-=n)<=0||Math.abs(Kd(i-c.g))>.6)&&(this.giro=null),[Math.sin(i+c.k)*r,Math.cos(i+c.k)*r]):[e,t]}muori(){if(this.G.reliquie?.includes(`scorta`)&&!this.risorto){let e=this.G;this.risorto=!0,this.hp=Math.round(this.maxHp*.5),this.gioca(Y.aTerra,{f:.05}),this.inv=2,e.suono.suona(`vetro`,{pos:this.pos}),e.suono.suona(`accende`),e.fx.braci(wf.copy(this.pos).setY(this.pos.y+.6),50,.6,[3,2.4,.8]),e.lento(.3,.5),e.hud.avviso(`L’Uovo di Scorta si è rotto al posto tuo`)}else this.hp=0,this.vivo=!1,this.gioca(Y.muore,{f:.1}),this.spinta=new L,this.G.morto()}};bf.stordito??=bf.schiantata;var Z=new L,kf=new L,Af=(e,t)=>e+Math.random()*(t-e),{sin:jf,cos:Mf,min:Nf,max:Pf,abs:Ff,PI:If}=Math,Lf=0,Rf=e=>{e=e.filter(e=>e[0]>0);let t=e.reduce((e,t)=>e+t[0],0)*Math.random();for(let[n,r]of e)if((t-=n)<=0)return r;return e[0]?.[1]},zf=class extends Xd{constructor(e,t,n){super(e,t,n),this.id=Lf++,this.casa={x:n.x,z:n.z,yaw:n.yaw||0},this.maxHp=this.hp=n.hp,this.pMax=n.pMax,this.pausa=Af(.3,1),this.lato=Math.random()<.5?-1:1,this.quiete=9,this.torna()}torna(){this.pos.set(this.casa.x,K(this.casa.x,this.casa.z),this.casa.z),this.yaw=this.casa.yaw,this.vel.set(0,0,0),this.hp=this.maxHp,this.postura=0,this.vivo=!0,this.stordito=this.trafitto=!1,this.sveglio=!1,this.clip=null,this.preso=0,this.arde=0,this.mortoT=0,this.pausa=Af(.4,1);let e=this.f.mat.userData.u;e.uDissolvi.value=0,this.mostra(!0)}mostra(e){this.f.maglia.visible=e;for(let t in this.f.armi)this.f.armi[t].visible=e}via(){let e=this.f.maglia;e.skeleton.dispose(),e.material.dispose(),this.G.scena.remove(e);for(let e in this.f.armi)this.G.scena.remove(this.f.armi[e])}get attacco(){return this.clip&&(this.clip.colpi||this.clip.lancio||this.clip.schianto)&&!this.stordito}passo(e){let t=this.G,n=t.eroe,r=this.d=qd(this.pos,n.pos);if(this.arde>0&&this.vivo&&(this.arde-=e,this.hp-=this.ardeD*e,this.barraT=Pf(this.barraT||0,1),Math.random()<.4&&t.fx.braci(Z.copy(this.pos).setY(this.pos.y+this.alto*Math.random()*.8),1,this.raggio*.8),this.hp<=0&&this.muori()),!this.vivo)return this.finita(e);if(this.quiete+=e,this.quiete>3&&!this.stordito&&(this.postura=Pf(0,this.postura-(this.boss?6:12)*e)),this.preso=Pf(0,this.preso-e),this.sveglio?!this.boss&&(!n.vivo||qd(this.casa,this.pos)>this.guinzaglio||r>32)&&(this.sveglio=!1,this.rientra=!0):r<this.vista*(this.G.mondo.falò.some(e=>e.acceso&&qd(e,n.pos)<4)?.5:1)&&n.vivo&&Ff(n.pos.y-this.pos.y)<3&&this.sveglia(),this.vel.x=this.vel.z=0,this.stordito?(this.t>=this.clip.fine||this.trafitto)&&this.preso<=0&&(this.stordito=this.trafitto=!1,this.postura=0,this.smetti(.2),this.pausa=.35):this.clip?this.durante(e,r):this.sveglio?(this.pausa-=e,this.pensa(e,r)):this.rientra&&(qd(this.pos,this.casa)<.6?(this.rientra=!1,this.hp=this.maxHp):this.vai(q(this.pos,this.casa),this.v*.6,e)),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,!this.libera){for(let e of t.nemici)if(e!==this&&e.vivo){let t=qd(e.pos,this.pos),n=e.raggio+this.raggio;if(t<n&&t>.001){let r=(n-t)*(this.boss?.1:.6)/t;this.pos.x+=(this.pos.x-e.pos.x)*r,this.pos.z+=(this.pos.z-e.pos.z)*r}}t.mondo.limita(this.pos,this.raggio*.8);let n=K(this.pos.x,this.pos.z);this.pos.y+=(n-this.pos.y)*Nf(1,e*12)}let i=this.f;this.sveglio&&!this.stordito?(Z.copy(n.pos).sub(this.pos),i.testa[0]+=(Pf(-.8,Nf(.8,Kd(Math.atan2(Z.x,Z.z)-this.yaw)))-i.testa[0])*Nf(1,e*5),i.testa[1]+=(Pf(-.3,Nf(.6,-Math.atan2(n.alto*.8-this.alto*.85,Pf(1,r))))-i.testa[1])*Nf(1,e*5)):(i.testa[0]*=.95,i.testa[1]*=.95),this.muoviti(e)}muoviti(e){this.anima(e,this.M.fermo,{braccia:.7})}sveglia(){this.sveglio=!0,this.rientra=!1,this.pausa=Af(.3,.8),this.verso?.()}vai(e,t,n,r=e){this.vel.set(jf(e)*t,0,Mf(e)*t),this.yaw=Jd(this.yaw,r,this.giro*n)}durante(e,t){let n=this.clip,r=this.G.eroe;if(this.t>=n.fine){this.smetti(.2),this.pausa=this.riposo(),this.dopo?.(n);return}let i=n.colpi?.[0]?.[0]??n.lancio??n.schianto;i!==void 0&&this.t<i-.1&&(this.yaw=Jd(this.yaw,q(this.pos,r.pos),this.giro*(n.mira??.75)*e));let a=this.avanti(e)*(this.f.S>1.8?1:this.f.S);a&&t>this.raggio+r.raggio+.12&&(this.pos.x+=jf(this.yaw)*a,this.pos.z+=Mf(this.yaw)*a);for(let[e,[t,i,a,o,s=`R`]]of(n.colpi||[]).entries())if(this.t>=t-.03&&this.t<=i+.02){this.taglia=!0,this.scocca(`s`+e,t-.03)&&this.G.suono.suona(this.sibilo||`fendente`,{pos:this.pos,tono:this.boss?.55:.9});let i=`e`+(n.colpi.length>2||e?e:0);!this.colpiti.has(i)&&this.tocca(s,this.lama,r,this.largo||.12,s+e)&&(this.colpiti.add(i),this.ferisci(a,o,{parabile:n.parabile!==!1}))}this.extra?.(n,e,t)}ferisci(e,t,n){let r=this.G.eroe.subisci(e*(this.G.difficolta||1),t,this,n);return r===`respinto`&&(this.postura+=this.boss?this.pMax*.24:60,this.quiete=0,this.f.colpo(-jf(this.yaw),-Mf(this.yaw),this.boss?.5:1.1),this.postura>=this.pMax?this.stordisci():this.boss||this.gioca(this.M.colpito,{f:.04,v:.55})),r}riposo(){return Af(.5,1.5)}stordisci(){this.stordito=!0,this.trafitto=!1,this.quiete=0,this.gioca(this.M.stordito,{f:.1}),this.G.suono.suona(`rottura`,{pos:this.pos}),this.G.fx.scintille(Z.copy(this.pos).setY(this.pos.y+this.alto*.7),26,[4,3,1.2],5),this.G.lento(.35,.25)}subisci(e,t,n,r,i){if(!this.vivo)return;this.G,this.sveglio||this.sveglia(),this.hp-=e,this.quiete=0,this.lampo=1,this.barraT=5,this.stordito||(this.postura+=t*10);let a=this.pos.x-r.pos.x,o=this.pos.z-r.pos.z,s=Math.hypot(a,o)||1;this.f.colpo(a/s,o/s,(this.boss?.22:.75)*(i?2:1)*(.6+t*.3)),this.schegge(n,i?3:1,{x:-a/s,z:-o/s}),this.hp<=0?this.muori():this.stordito||(this.postura>=this.pMax?this.stordisci():!this.boss&&(!this.attacco||t>=this.peso)&&(this.gioca(this.M.colpito,{f:.04}),this.pos.x+=a/s*.12*t,this.pos.z+=o/s*.12*t))}schegge(e,t){this.G.fx.neve(e,8*t,2.4,.1),this.G.fx.scintille(e,10*t,[3.4,1.6,.6],5)}muori(){this.hp=0,this.vivo=!1,this.stordito=!1,this.mortoT=0,this.gioca(this.M.muore,{f:.08}),this.G.ucciso(this),this.G.suono.suona(`morte`,{pos:this.pos,tono:1/this.f.S**.5})}finita(e){if(this.mortoT+=e,this.vel.set(0,0,0),this.f.maglia.visible){this.muoviti(e);let t=this.f.mat.userData.u,n=(this.mortoT-(this.dissolviDa??1.1))/(this.dissolviIn??1.5);n>0&&(t.uDissolvi.value=n*1.02,Math.random()<.6&&this.G.fx.braci(Z.copy(this.pos).setY(this.pos.y+.4),2,this.raggio*1.4),n>=1&&this.mostra(!1))}}},Bf=class extends zf{constructor(e,t,n){super(e,t,{M:mf,hp:58,pMax:30,peso:.5,v:3.9,giro:7,vista:12,guinzaglio:26,raggio:.32,alto:1.45,premio:45,lama:[.12,.25,.38],largo:.22,...n})}verso(){this.G.suono.suona(`risata`,{pos:this.pos})}pensa(e,t){let n=this.G.eroe,r=q(this.pos,n.pos),i=this.G.gettone(this);if(this.pausa<=0&&i){if(t<2){this.gioca(mf.graffio,{f:.1,v:Af(.95,1.15)});return}if(t>3&&t<5&&Math.random()<e*2.2){this.gioca(mf.balzo,{f:.1}),this.verso();return}}t>(i?1.7:4.2)?this.vai(r,t>5?this.v:this.v*.75,e):(Math.random()<e*.5&&(this.lato*=-1),this.vai(r+this.lato*1.5,1.3,e,r))}piede(){Math.random()<.5&&this.G.suono.suona(`sonaglio`,{pos:this.pos,vol:.16,tono:1.3})}},Vf=class extends zf{constructor(e,t,n){super(e,t,{M:gf,hp:165,pMax:78,peso:2.6,v:2.1,giro:3.4,vista:13,guinzaglio:22,raggio:.5,alto:2.5,premio:120,lama:[.6,1.1,1.5,1.8],largo:.16,passoLungo:1.3,...n}),this.f.mat.userData.u.uBrace.value=3}verso(){this.G.suono.suona(`legno`,{pos:this.pos})}pensa(e,t){let n=q(this.pos,this.G.eroe.pos),r=this.G.gettone(this);if(this.pausa<=0&&r&&t<3.6){let e=Rf([[t>1.8?3:0,gf.affondo],[t<3?3:0,gf.falciata],[t<2.9?2:0,gf.fendente]]);if(e){this.gioca(e,{f:.14});return}}t>2.6?this.vai(n,this.v*(t>7?1.5:1),e):(Math.random()<e*.4&&(this.lato*=-1),this.vai(n+this.lato*1.7,.9,e,n))}extra(e){e.schianto&&this.scocca(`sch`,e.schianto)&&(this.f.punta(`R`,1.5,Z),Z.y=this.pos.y,this.G.fx.neve(Z,16,3,.16),this.G.camera.scossa(.25),this.G.suono.suona(`schianto`,{pos:Z,vol:.5,tono:1.3}))}schegge(e,t){this.G.fx.scintille(e,12*t,[3.4,1.9,.7],5);for(let n=0;n<7*t;n++)this.G.fx.una({x:e.x,y:e.y,z:e.z,vx:Af(-2.5,2.5),vy:Af(.5,3.5),vz:Af(-2.5,2.5),r:Af(.02,.05),v:Af(.5,1),c:[.16,.05,.03],a:1,gr:9,at:1,tipo:1})}piede(){this.G.suono.suona(`passoL`,{pos:this.pos,vol:.35})}},Hf=class extends zf{constructor(e,t,n){super(e,t,{M:vf,hp:95,pMax:48,peso:1.5,v:.8,giro:3,vista:23,guinzaglio:99,raggio:.6,alto:2.2,premio:95,lama:[.5,.9,1.2],largo:.25,...n})}pensa(e,t){let n=q(this.pos,this.G.eroe.pos);this.yaw=Jd(this.yaw,n,this.giro*e),this.pausa<=0&&(t<2.7?this.gioca(vf.spazza,{f:.14}):t<23&&this.gioca(vf.lancia,{f:.14}))}riposo(){return Af(1.1,2.4)}extra(e){if(e.lancio&&this.t<e.lancio&&Math.random()<.5&&(this.f.punta(`R`,1,Z,.36),this.G.fx.braci(Z,1,.12,[.5,1.6,2.8])),e.lancio&&this.scocca(`l`,e.lancio)){this.f.punta(`R`,1,Z,.36);let e=this.G.eroe;for(let t of this.triplo?[-.22,0,.22]:[0])this.G.magie.ghiaccio(Z,kf.copy(e.pos).setY(e.pos.y+1).addScaledVector(e.vel,.35),t)}}schegge(e,t){this.G.fx.neve(e,22*t,3.2,.15)}muori(){super.muori(),this.G.fx.neve(Z.copy(this.pos).setY(this.pos.y+1),40,4,.25)}},Uf=class extends Vd{applica(e=0,t=this.P){let n=this.g,r=this.r,i=new Ve,a=new vt;this.vUrto.addScaledVector(this.urto,-160*e).multiplyScalar(Math.exp(-9*e)),this.urto.addScaledVector(this.vUrto,e),n.Hips.p.set(t[0],r.Hips.y+t[1],t[2]),n.Hips.q.setFromEuler(a.set(t[3]+this.urto.x*.4,t[4],t[5]+this.urto.z*.4));for(let[e,o]of[[`Coperchio`,-t[39]],[`Lingua`,(1-t[9])*-.9],[`Base`,0]])n[e].p.copy(r[e]).sub(r.Hips).applyQuaternion(n.Hips.q).add(n.Hips.p),n[e].q.copy(n.Hips.q).multiply(i.setFromEuler(a.set(o,0,0)));t[9]<.05&&(n.Lingua.p.y-=.12),this.scrivi(t,0)}},Wf=class extends zf{constructor(e,t,n){super(e,t,{M:Cf,hp:130,pMax:44,peso:1.4,v:3.4,giro:5,vista:0,guinzaglio:14,raggio:.55,alto:1.1,premio:180,lama:[[0,.35,.7],[0,.55,1.1],[0,.5,1.5]],largo:.4,...n})}torna(){super.torna(),this.fantasma=!0,this.f.mat.userData.u.uBrace.value=0}apri(){this.sveglio=!0,this.fantasma=!1,this.f.mat.userData.u.uBrace.value=3,this.gioca(Cf.trappola,{f:.02}),this.G.suono.suona(`mimo`,{pos:this.pos})}sveglia(){super.sveglia(),this.fantasma=!1,this.f.mat.userData.u.uBrace.value=3}verso(){this.G.suono.suona(`mimo`,{pos:this.pos})}pensa(e,t){let n=q(this.pos,this.G.eroe.pos);this.pausa<=0&&t<3.2?this.gioca(Cf.morso,{f:.08}):t>1.8?this.vai(n,this.v,e):this.yaw=Jd(this.yaw,n,this.giro*e)}muoviti(e){this.anima(e,this.sveglio||!this.vivo?Cf.fermo:Cf.finto,{passo:(e,t,n,r)=>{let i=Ff(jf(t*If*2));e[1]+=r*i*.32,e[3]+=r*(.18-i*.3),e[39]+=r*i*.35}})}tocca(e,t,n,r,i){return typeof t[0]==`number`?super.tocca(e,t,n,r,i):Gf(this,`Hips`,t,n,r,i)}};function Gf(e,t,n,r,i,a){let o=e.f.ossa[t].matrixWorld,s=e.pr[a]??=[],c=n.map(e=>new L(...e).applyMatrix4(o)),l=null;for(let e=0;e<c.length&&!l;e++)for(let t=1;t<=3;t++)if(Z.lerpVectors(s[e]||c[e],c[e],t/3),Z.y>r.pos.y-.4&&Z.y<r.pos.y+r.alto+.4&&Math.hypot(Z.x-r.pos.x,Z.z-r.pos.z)<r.raggio+i){l=Z.clone();break}return e.pr[a]=c,l}var Kf=class extends zf{constructor(e,t,n){super(e,t,{M:bf,boss:!0,titolo:`Rudolph, Naso di Brace`,hp:900,pMax:150,v:4.4,giro:2.6,vista:0,raggio:.95,alto:2.6,premio:1400,lama:[[.75,1.05,.35],[-.75,1.05,.35],[.35,.7,.5],[-.35,.7,.5],[0,.05,.75]],largo:.45,sibilo:`fendenteG`,passoLungo:1.5,dissolviDa:2.2,dissolviIn:2.6,...n}),this.f.mat.userData.u.uBrace.value=5;let r=new lr(new ti(1,1,1,10,1,!0).rotateX(If/2).translate(0,0,.5),new pi({uniforms:{t:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float z;varying vec3 n,p;void main(){z=position.z;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:`varying float z;varying vec3 n,p;uniform float t;void main(){float f=abs(dot(normalize(n),normalize(-p)));f=pow(f,2.);gl_FragColor=vec4(vec3(6.,1.1,.35)*f*(.75+.25*sin(z*60.-t*40.))*smoothstep(1.,.85,z),1.);}`}));r.visible=!1,r.frustumCulled=!1,r.renderOrder=17,e.scena.add(r),this.raggioM=r}via(){super.via();let e=this.raggioM;e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}torna(){super.torna(),this.stato=``,this.f2=!1,this.sup=0,this.raggioM&&(this.raggioM.visible=!1),this.f?.mat&&(this.f.mat.userData.u.uFuoco.value=0)}tocca(e,t,n,r,i){return Gf(this,`Head`,t,n,r,i)}riposo(){return this.f2?Af(.25,.8):Af(.6,1.3)}pensa(e,t){let n=this.G.eroe,r=q(this.pos,n.pos),i=Ff(Kd(r-this.yaw));if(!this.f2&&this.hp<this.maxHp*.5)this.f2=!0,this.gioca(bf.ruggisce,{f:.2}),this.G.suono.suona(`ruggitoR`,{pos:this.pos}),this.f.mat.userData.u.uFuoco.value=.6;else{if(this.pausa<=0){let e;if(i>2.1&&t<4?e=bf.calcio:i<.9&&t<4.2?e=Rf([[3,bf.cornata],[2.5,bf.incorna],[2,bf.impenna]]):i<.6&&t>5.5&&(e=Rf([[4,bf.carica],[2.2,bf.raggio],[+(t<8),bf.incorna]])),e){this.gioca(e,{f:.18,v:this.f2?1.12:1}),e===bf.carica&&(this.corse=this.f2?2:1,this.G.suono.suona(`ruggitoR`,{pos:this.pos,vol:.6,tono:1.2}));return}}if(t<3.2&&i<1.4)this.vai(this.yaw,this.v*.5,e,r);else{Math.random()<e*.25&&(this.lato*=-1);let n=r+(t<8?this.lato*.75:0);this.yaw=Jd(this.yaw,n,this.giro*e),this.vel.set(jf(this.yaw)*this.v*(t>9?1.3:.8),0,Mf(this.yaw)*this.v*(t>9?1.3:.8))}}}durante(e,t){if(this.G.eroe,this.clip===bf.carica&&this.t>=.98)return this.travolgi(e,t);super.durante(e,t)}travolgi(e,t){let n=this.G,r=n.eroe;this.corsaT||(this.corsaT=.001,this.toccato=!1,this.yaw=Jd(this.yaw,q(this.pos,r.pos),.5)),this.corsaT+=e,this.t=.985,this.corsaT<.9&&(this.yaw=Jd(this.yaw,q(this.pos,r.pos),(this.f2?.9:.6)*e));let i=Nf(15,6+this.corsaT*22),a=this.pos.x+jf(this.yaw)*i*e,o=this.pos.z+Mf(this.yaw)*i*e;this.pos.x=a,this.pos.z=o,Z.copy(this.pos),n.mondo.limita(Z,this.raggio*1.3),this.galoppo=1,n.fx.neve(Z.copy(this.pos),2,2,.16),this.scocca(`z`+(this.corsaT/.17|0),0)&&n.suono.suona(`passoG`,{pos:this.pos,vol:.7,tono:1.4}),!this.toccato&&t<this.raggio+r.raggio+.75&&(this.toccato=!0,this.ferisci(34,3.2,{parabile:!1})===`schivato`&&(this.toccato=!1)),Z.set(a,0,o),n.mondo.limita(Z,this.raggio*1.3);let s=Math.hypot(Z.x-a,Z.z-o)>.05;(s||this.corsaT>2.2)&&(this.corsaT=0,this.galoppo=0,this.pos.x=Z.x,this.pos.z=Z.z,s?(n.camera.scossa(.7),n.suono.suona(`schianto`,{pos:this.pos}),n.fx.neve(this.pos.clone().setY(this.pos.y+1),36,4,.25),--this.corse>0?(this.yaw=q(this.pos,r.pos),this.gioca(bf.carica,{f:.2,v:1.5})):(this.postura=0,this.stordito=!0,this.trafitto=!1,this.gioca(bf.schiantata,{f:.08}))):(this.smetti(.25),this.pausa=.5))}extra(e,t,n){let r=this.G,i=r.eroe;if(e===bf.impenna&&this.scocca(`sch`,e.schianto)&&(Z.set(this.pos.x+jf(this.yaw)*1.7,this.pos.y,this.pos.z+Mf(this.yaw)*1.7),r.magie.onda(Z,this.f2?8:5.5,22,2.4,this),r.suono.suona(`schianto`,{pos:Z})),e===bf.calcio&&this.scocca(`cal`,e.calcio)&&(Z.set(this.pos.x-jf(this.yaw)*2.2,0,this.pos.z-Mf(this.yaw)*2.2),r.suono.suona(`fendenteG`,{pos:this.pos}),qd(Z,i.pos)<1.5&&this.ferisci(30,3,{parabile:!1})),e.raggio){let t=this.t>e.raggio[0]&&this.t<e.raggio[1],n=this.raggioM;if(n.visible=t,this.scocca(`r0`,.3)&&r.suono.suona(`carica`,{pos:this.pos}),this.t<e.raggio[0]&&(this.f.punto(`Head`,Z),Z.x+=jf(this.yaw)*.6,Z.z+=Mf(this.yaw)*.6,r.fx.braci(Z,2,.3)),t){this.scocca(`r1`,0)&&r.suono.suona(`raggio`,{pos:this.pos}),Z.set(0,-.14,.66).applyMatrix4(this.f.ossa.Head.matrixWorld);let t=(this.t-e.raggio[0])/(e.raggio[1]-e.raggio[0]),a=this.yaw+(t*2-1)*1,o=kf.set(jf(a),-.17,Mf(a)).normalize();n.position.copy(Z),n.lookAt(Z.x+o.x,Z.y+o.y,Z.z+o.z),n.scale.set(.13+.04*jf(this.t*50),.13+.04*Mf(this.t*43),13),n.material.uniforms.t.value=this.t;let s=Z.x+o.x*13,c=Z.z+o.z*13;r.fx.braci(new L(s,this.pos.y+.1,c),2,.3);let l=i.pos.x-Z.x,u=i.pos.z-Z.z,d=l*jf(a)+u*Mf(a),f=Ff(l*Mf(a)-u*jf(a));d>0&&d<14&&f<.55&&!this.colpiti.has(`raggio`)&&this.ferisci(27,1.6,{magia:!0})!==`schivato`&&this.colpiti.add(`raggio`)}}}smetti(e){super.smetti(e),this.raggioM.visible=!1,this.corsaT=0,this.galoppo=0}gioca(e,t){super.gioca(e,t),this.raggioM&&(this.raggioM.visible=!1),this.galoppo=0,this.corsaT=0}muoviti(e){let t=this.galoppo?13:0;t&&this.vel.set(jf(this.yaw)*t,0,Mf(this.yaw)*t),this.anima(e,bf.fermo,{S:1.15,passo:Ud}),this.galoppo&&(this.f.P.set(this.B),this.f.P[12]+=.45,this.f.P[9]+=.35,this.f.applica(0)),this.vel.length()>1&&this.scocca2(e)&&this.G.suono.suona(`passoG`,{pos:this.pos,vol:.22,tono:1.7})}scocca2(e){if(this.zz=(this.zz||0)+e,this.zz>.24)return this.zz=0,!0}schegge(e,t){this.G.fx.scintille(e,14*t,[4.5,1.3,.3],6);for(let n=0;n<8*t;n++)this.G.fx.una({x:e.x,y:e.y,z:e.z,vx:Af(-3,3),vy:Af(.5,4),vz:Af(-3,3),r:Af(.02,.06),v:Af(.5,1.1),c:[.07,.045,.03],a:1,gr:9,at:1,tipo:1})}},qf=class extends zf{constructor(e,t,n){super(e,t,{M:X,boss:!0,titolo:`Babbo Natale, Martello dell’Inverno`,hp:2050,pMax:230,v:2.5,giro:2.3,vista:0,raggio:1.1,alto:4.6,premio:9999,incendia:!0,testa3:3.1,lama:[.5,1.2,1.9,2.6,3.2],largo:.42,sibilo:`fendenteG`,passoLungo:1.35,dissolviDa:5.2,dissolviIn:3.5,...n}),this.scia=new fl(e.scena,[1.2,.55,.25],18),this.f.mat.userData.u.uBrace.value=5}via(){super.via();let e=this.scia.m;e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}stordisci(){this.libera=!1,this.salta=null,super.stordisci()}grido(){this.G.suono.voce(`hohoho`)}tira(e,t,n){this.G.magie.regalo(e,t,n)}torna(){super.torna(),this.f2=this.libera=!1,this.salta=null,this.corre=0,this.ult=``,this.pioggiaT=0,this.sedutoT=0;let e=this.f?.armi?.R?.material?.userData.u;e&&(e.uFuoco.value=0,e.uBrace.value=1.5)}riposo(){return this.f2?Af(.15,.7):Af(.45,1.1)}pensa(e,t){let n=this.G.eroe,r=q(this.pos,n.pos),i=Ff(Kd(r-this.yaw));if(!this.f2&&this.hp<this.maxHp*.55)this.fase2();else if(this.corre)this.corre-=e,this.vai(r,7.4*(this.f2?1.12:1),e),(t<5.2||this.corre<=0)&&(this.corre=0,this.mossa(Rf([[3,X.spazza],[2,X.uppercut],[1.5,X.schianto]])));else{if(this.pausa<=0){let e;if(e=Rf(i>2&&t<5?[[2,X.pestone],[this.f2?3:0,X.rotante],[1,X.ruggito]]:t<3?[[3,X.pestone],[2,X.spazza],[this.ult===X.ruggito?0:1.4,X.ruggito],[1.4,X.uppercut],[this.f2?1.5:0,X.rotante]]:t<6.5?[[3,X.schianto],[3.4,X.spazza],[1.6,X.uppercut],[this.f2?2.2:0,X.rotante],[this.f2&&this.ult!==X.fiato?2:0,X.fiato],[.6,X.regali]]:[[3,X.salto],[2.6,X.carica],[this.ult===X.regali?0:2.6,X.regali],[this.f2&&t<10?2:0,X.fiato]]),e){this.mossa(e);return}}t>3.6?this.vai(r,this.v*(t>9?1.6:1),e):(Math.random()<e*.3&&(this.lato*=-1),this.vai(r+this.lato*1.9,1.2,e,r))}}mossa(e){this.ult=e,this.seq=0,this.gioca(e,{f:.2,v:(this.f2?1.12:1)*Af(.94,1.05)}),(e===X.ruggito||e===X.salto)&&this.G.suono.suona(`grugnito`,{pos:this.pos})}dopo(e){e===X.carica&&(this.corre=2.6,this.pausa=0)}fase2(){let e=this.G;this.f2=!0,this.speciale=!0,this.gioca(X.ruggito,{f:.25,v:.75}),e.fase2(this)}extra(e,t,n){let r=this.G,i=r.eroe,a=G.y;if(e.schianto&&this.scocca(`sch`,e.schianto)){if(e===X.ruggito){if(Z.copy(this.pos),this.grido(),r.magie.onda(Z,this.speciale?14:e.raggioS,this.speciale?10:12,this.speciale?2.6:2.3,this,.55,2.2),r.resa.u.onda.value=1,r.camera.scossa(.9),this.speciale&&(this.speciale=!1,this.incendia)){let e=this.f.armi.R.material.userData.u;e.uFuoco.value=1,e.uBrace.value=5}}else e.sotto?(Z.copy(this.pos),Z.x+=jf(this.yaw)*.8,Z.z+=Mf(this.yaw)*.8):this.f.punta(`R`,this.testa3,Z),Z.y=a,r.suono.suona(`schianto`,{pos:Z}),r.camera.scossa(e===X.salto?1:.7),r.comandi.scuoti(.8,.4,220),r.fx.neve(Z,40,6,.3),r.fx.fumo(Z,10,[.22,.24,.28],.7,1.6,1.6),r.mondo.tracce.metti(Z.x,Z.z,1.1,1.1,0,1),e===X.salto||e.sotto||this.f2?r.magie.onda(Z,e.raggioS*(this.f2?1.12:1),e.sotto?20:24,e.sotto?2.4:2.5,this):qd(Z,i.pos)<1.9&&this.ferisci(30,3,{parabile:!1}),this.f2&&this.incendia&&!e.sotto&&(r.magie.fuocoLinea(Z,this.yaw,e===X.salto?0:5),r.magie.brucia(Z,2.1,4.5))}if(e.volo){let[r,o]=e.volo;if(this.f2,this.t>=r&&this.t<=o){if(!this.salta){this.salta={x:this.pos.x,z:this.pos.z};let e=q(this.pos,i.pos),t=Pf(0,n-4.3);this.yaw=e,this.meta={x:this.pos.x+jf(e)*t,z:this.pos.z+Mf(e)*t}}let e=(this.t-r)/(o-r);if(e<.6){let e=q(this.salta,i.pos),n=Pf(0,qd(this.salta,i.pos)-4.3);this.meta.x+=(this.salta.x+jf(e)*n-this.meta.x)*Nf(1,t*3),this.meta.z+=(this.salta.z+Mf(e)*n-this.meta.z)*Nf(1,t*3),this.yaw=Jd(this.yaw,e,3*t)}this.pos.x=this.salta.x+(this.meta.x-this.salta.x)*e,this.pos.z=this.salta.z+(this.meta.z-this.salta.z)*e,this.libera=!0,this.pos.y=a+jf(If*e**.85)*3.8}else this.libera&&this.t>o&&(this.libera=!1,this.pos.y=a,this.salta=null)}if(e===X.spazza&&this.t>=e.combo&&n<6.5&&!this.eventi.c&&(this.eventi.c=!0,Math.random()<(this.f2?.85:.62)))this.gioca(X.rovescio,{f:.12,v:this.f2?1.1:1});else if(e===X.rovescio&&this.t>=e.combo&&n<6.5&&!this.eventi.c&&(this.eventi.c=!0,Math.random()<(this.f2?.7:.4)))this.gioca(this.f2&&Math.random()<.5?X.schianto:X.uppercut,{f:.16});else{if(e===X.regali&&this.scocca(`l`,e.lancio)){this.f.punto(`HandL`,Z);let e=this.f2?5:3;for(let t=0;t<e;t++){let e=t*2.4,n=t?Af(1.4,3.6):0;this.tira(Z,{x:i.pos.x+i.vel.x*.5+Mf(e)*n,z:i.pos.z+i.vel.z*.5+jf(e)*n},t*.12)}r.suono.suona(`fendente`,{pos:this.pos,tono:.7})}if(e.fiato&&this.t>e.fiato[0]&&this.t<e.fiato[1]){this.scocca(`f`,0)&&r.suono.suona(`fiato`,{pos:this.pos});let o=(this.t-e.fiato[0])/(e.fiato[1]-e.fiato[0]),s=this.yaw+(o*2-1)*.95;this.f.punto(`Head`,Z),Z.x+=jf(s)*.9,Z.z+=Mf(s)*.9,Z.y-=.2;for(let e=0;e<5;e++){let t=s+Af(-.16,.16),n=Af(9,14);r.fx.una({x:Z.x,y:Z.y,z:Z.z,vx:jf(t)*n,vy:Af(-5,-2.6),vz:Mf(t)*n,r:Af(.12,.3),v:Af(.6,1),c:[.2,.42,.7],a:.26,at:.7,cr:2.4,tipo:e%2?2:1,suolo:a+.1})}r.fx.braci(Z,1,.4,[.6,1.6,2.8]);let c=Ff(Kd(q(this.pos,i.pos)-s));this.fT=(this.fT||0)-t,n<11&&c<.24+.5/Pf(n,1)&&this.fT<=0&&(this.fT=.28,i.inv<=0&&this.ferisci(11,.8,{magia:!0,spinta:.4}))}if(e===X.rotante&&this.t>.95&&this.t<2.1){let e=q(this.pos,i.pos);this.yaw=Jd(this.yaw,e,1.4*t)}}}muoviti(e){this.f.tG=this.G.t,this.anima(e,this.M.fermo,{braccia:.35});let t=this.taglia;if(this.taglia=!1,this.scia.passo(e,this.f.punta(`R`,this.testa3*.7,Z),this.f.punta(`R`,this.testa3*1.16,kf),!!t),this.f2&&this.incendia&&this.vivo){this.f.punta(`R`,this.testa3,Z),Math.random()<.7&&this.G.fx.braci(Z,2,.5);let e=this.luceM??=(()=>{let e={x:0,y:0,z:0,c:[1,.45,.12],k:55,r:13,vita:1,d:1,fisso:!0};return this.G.mondo.mobili.push(e),e})();e.x=Z.x,e.y=Z.y,e.z=Z.z,e.k=this.vivo?55:0}else this.luceM&&=(this.luceM.d=0,this.G.mondo.mobili=this.G.mondo.mobili.filter(e=>e!==this.luceM),null)}piede(e){let t=this.f.punto(`Foot`+e,Z),n=this.G;t.y=G.y,n.camera.scossa(.13*Pf(0,1-this.d/22)),n.fx.neve(t,6,2,.14),n.mondo.tracce.metti(t.x,t.z,.34,.5,this.yaw,1),n.suono.suona(`passoG`,{pos:t,vol:.6}),n.suono.suona(`sonaglio`,{pos:t,vol:.35,tono:.62})}schegge(e,t,n){this.G.fx.scintille(e,12*t,[4,1.6,.6],6,n);for(let r=0;r<9*t;r++)this.G.fx.una({x:e.x,y:e.y,z:e.z,vx:n.x*2+Af(-2,2),vy:Af(0,3),vz:n.z*2+Af(-2,2),r:Af(.03,.08),v:Af(.6,1.4),c:r%3?[.32,.01,.015]:[.6,.6,.62],a:.95,gr:4,at:1.6,tipo:1})}muori(){this.libera=!1,this.pos.y=G.y,super.muori()}},Jf={elfo:[Bf,`elfo`,{presa:.04},[[`R`,`falcetto`],[`L`,`falcetto`]]],schiaccianoci:[Vf,`schiaccianoci`,{presa:.065},[[`R`,`alabarda`]]],pupazzo:[Hf,`pupazzo`,{presa:.05},[[`R`,`lanterna`]]],mimo:[Wf,`mimo`,{scala:1},[],Uf],renna:[Kf,`renna`,{},[],Hd],babbo:[qf,`babbo`,{presa:.2,cella:.05},[[`R`,`martello`]]]};async function Yf(e,t,n){let[r,i,a,o,s]=Jf[t],c=await Zd(i,e.scena,a,s||Vd);for(let[t,n]of o)c.arma(t,await Yd(n,e.scena));let l=new r(e,c,n);return l.tipo=t,l}var Xf=class{constructor(e){this.G=e,this.l=[],this.att=[]}async pronta(){this.mat=qc({neve:0,bordo:.6}),this.geo={};for(let e of[`scheggia`,`pacco`,`pallina`])this.geo[e]=(await Ic(e)).g}async carica(e){for(let t of e)this.geo[t]??=(await Ic(t)).g}mesh(e,t=1){let n=new lr(this.geo[e],this.mat);return n.castShadow=!0,n.scale.setScalar(t),this.G.scena.add(n),n}svuota(){for(let e of this.l)e.m&&this.G.scena.remove(e.m);this.l=[],this.att=[]}fra(e,t){this.att.push({t:e,f:t})}passo(e){for(let t of this.att)t.t-=e;let t=this.att.filter(e=>e.t<=0);this.att=this.att.filter(e=>e.t>0);for(let e of t)e.f();this.l=this.l.filter(t=>!t.p(e)||(t.m&&this.G.scena.remove(t.m),!1))}ghiaccio(e,t,n=0){let r=this.G,i=this.mesh(`scheggia`,.85);i.position.copy(e);let a=t.clone().sub(e).normalize().applyAxisAngle(new L(0,1,0),n).multiplyScalar(13),o=0;r.suono.suona(`ghiaccio`,{pos:e}),this.l.push({m:i,p:e=>{o+=e;let t=r.eroe;i.position.addScaledVector(a,e),i.lookAt(Z.copy(i.position).add(a)),i.rotateZ(o*9);let n=i.position;if(r.fx.una({x:n.x,y:n.y,z:n.z,vx:0,vy:.2,vz:0,r:.12,v:.35,c:[.35,.9,1.6],a:0}),Math.hypot(n.x-t.pos.x,n.z-t.pos.z)<.55&&n.y>t.pos.y-.2&&n.y<t.pos.y+t.alto&&t.inv<=0&&t.vivo)return t.subisci(19,1.2,{x:n.x-a.x*.1,z:n.z-a.z*.1},{parabile:!1}),this.frantuma(n),!0;if(o>2.6||n.y<K(n.x,n.z))return this.frantuma(n),!0}})}frantuma(e){this.G.fx.neve(e,8,2,.1),this.G.fx.scintille(e,14,[.7,1.7,2.8],4),this.G.suono.suona(`vetro`,{pos:e,vol:.35,tono:1.5})}onda(e,t,n,r,i,a=.5,o=1){let s=this.G,c={x:e.x,z:e.z};s.cerchi.onda(e.x,K(e.x,e.z)+.02,e.z,t,a,i?.f2?[2.8,1,.3]:void 0);let l=0,u=!1;this.l.push({p:e=>{l+=e;let d=t*(1-(1-Nf(1,l/a))**2.2),f=qd(c,s.eroe.pos);return!u&&Ff(f-d)<.55&&l<a*.8&&((i?.ferisci?i.ferisci(n,r,{parabile:!1,magia:!0,spinta:o,terra:!0}):s.eroe.subisci(n,r,{x:c.x,z:c.z},{parabile:!1,magia:!0,spinta:o,terra:!0}))===`schivato`?f<d-.3&&(u=!0):u=!0),l>a}})}scoppio(e,t,n,r,i=[3.4,1.3,.35]){let a=this.G,o=K(e,t),s=new L(e,o+.4,t);a.cerchi.onda(e,o,t,n*1.25,.4,i),a.fx.scintille(s,40,[5,2.2,.6],9),a.fx.braci(s,26,n*.6),a.fx.fumo(s,9,[.12,.1,.1],.8,1.5,2);for(let n=0;n<26;n++)a.fx.una({x:e,y:o+.5,z:t,vx:Af(-5,5),vy:Af(2,7),vz:Af(-5,5),r:Af(.03,.06),v:Af(.9,1.8),c:[[.5,.02,.03],[.5,.33,.08],[.03,.25,.09],[.6,.6,.6]][n%4],a:1,gr:7,at:1.4,tipo:1,suolo:o+.03});a.mondo.lampo(e,o+1.2,t,[1,.5,.18],170,13,.4),a.suono.suona(`scoppio`,{pos:s}),a.camera.scossa(.5*Pf(.2,1-qd(s,a.eroe.pos)/16)),qd(s,a.eroe.pos)<n&&a.eroe.subisci(r,2.6,{x:e,z:t},{parabile:!1,magia:!0})}regalo(e,t,n){this.fra(n,()=>{let n=this.G,r=this.mesh(`pacco`,1.15);r.position.copy(e);let i=.75,a=K(t.x,t.z)+.36,o=new L((t.x-e.x)/i,(a-e.y)/i+7.5*i,(t.z-e.z)/i),s=0,c=!1;this.l.push({m:r,p:e=>{if(s+=e,!c)r.position.addScaledVector(o,e),o.y-=15*e,r.rotation.x+=e*7,r.rotation.z+=e*5,s>=i&&(c=!0,s=0,r.position.set(t.x,a,t.z),r.rotation.set(0,Af(0,6),0),n.cerchi.avviso(t.x,a-.36,t.z,2.7,1.15),n.suono.suona(`miccia`,{pos:r.position}));else{let e=s/1.15;if(r.scale.setScalar(1.15*(1+.12*jf(e*e*60))),s>=1.15)return this.scoppio(t.x,t.z,2.7,31),!0}}})})}pallina(e,t,n=1.15){this.pioggia(`pallina`,e,t,.95,n)}pioggia(e,t,n,r=1,i=1.15){let a=this.G,o=K(t,n);a.cerchi.avviso(t,o,n,2,i),this.fra(i-.55,()=>{let i=this.mesh(e,r),s=0;i.rotation.set(Af(0,3),Af(0,3),0),this.l.push({m:i,p:e=>{s+=e;let r=Nf(1,s/.55);if(i.position.set(t,o+.6+17*(1-r*r),n),r>=1)return a.suono.suona(`vetro`,{pos:i.position}),this.scoppio(t,n,2,25,[2.6,.5,.3]),!0}})})}brucia(e,t,n){let r=this.G,i={x:e.x,z:e.z,y:K(e.x,e.z)};r.cerchi.brace(i.x,i.y,i.z,t,n);let a=0,o=0;this.l.push({p:e=>{if(a+=e,o-=e,Math.random()<.5&&r.fx.braci(Z.set(i.x,i.y+.05,i.z),1,t*.7),a>.3&&a<n*.8&&o<=0&&qd(i,r.eroe.pos)<t*.85&&r.eroe.inv<=0&&r.eroe.alta<.22){o=.5;let e=r.eroe;e.vivo&&r.stato===`gioco`&&(e.hp-=r.reliquie?.includes(`crema`)?2:5,e.ferito=.6,r.suono.suona(`ferita`,{pos:e.pos,vol:.4}),e.hp<=0&&e.muori())}return a>n}})}fuocoLinea(e,t,n){for(let r=1;r<=n;r++)this.fra(r*.1,()=>{let n=e.x+jf(t)*r*2,i=e.z+Mf(t)*r*2;if(Math.hypot(n-G.x,i-G.z)>G.r)return;let a=this.G,o=K(n,i);a.fx.braci(Z.set(n,o+.2,i),18,.7),a.fx.scintille(Z,14,[5,1.8,.4],6),a.mondo.lampo(n,o+1,i,[1,.45,.12],50,8,.3),a.suono.suona(`fuoco`,{pos:Z,vol:.5}),qd({x:n,z:i},a.eroe.pos)<1.5&&a.eroe.subisci(18,1.5,{x:e.x,z:e.z},{parabile:!1,magia:!0})})}},Zf={a:[0,0,0],b:[0,0,0],t:[0,0,0],j:0},Qf=Cd({...Sd,a:[0,0,0],c:[.08,0,.05],t:[.25,.1,.28],r:[-.78,1.26,0],R:[[-.15,.98,0],[0,0,1]],l:[.78,1.2,.02],s:[-.02,0,0,0,.1],d:[.02,0,0,0,-.1]}),$f=Od({r:[-.4,.95,.25],R:[[-.1,.98,.15],[0,0,1]]},[[0,{}],[.42,{a:[0,-.04,-.1],b:[0,.6,0],c:[-.1,.45,0],l:[.42,1.45,-.3]}],[.62,{}],[.74,{a:[0,-.08,.16],b:[.15,-.3,0],c:[.15,-.3,0],l:[.12,1.3,.62],s:[.08,0,.35,0,.1]}],[.95,{}],[1.25,{a:[0,0,0],b:[0,0,0],c:[0,0,0],l:[.35,.9,.2]}]],{lancio:.7,fine:1.2}),ep={fermo:Cd({...Sd,a:[0,0,0]}),pinza:Od(Zf,[[0,{}],[.32,{a:[0,.06,-.22],b:[-.28,0,0],j:.9,t:[-.4,0,0]}],[.52,{j:1}],[.64,{a:[0,.1,.3],b:[.18,0,0],t:[1,0,0]}],[.72,{j:0}],[1,{}],[1.3,Zf]],{colpi:[[.56,.76,19,1.4]],avanti:[.52,.72,1.9],fine:1.25}),forbice:Od(Zf,[[0,{}],[.3,{a:[0,.05,-.15],b:[-.2,.5,0],j:1,t:[-.3,0,0]}],[.5,{a:[0,.06,.2],b:[.1,-.4,0],t:[1,0,0],j:0}],[.72,{b:[0,-.6,0],j:1,t:[0,0,0]}],[.92,{a:[0,.06,.3],b:[.1,.4,0],t:[1,0,0],j:0}],[1.2,{}],[1.5,Zf]],{colpi:[[.4,.56,14,1],[.82,.98,17,1.6]],avanti:[.4,.95,2],fine:1.45}),colpito:Od(Zf,[[0,{}],[.08,{a:[0,.1,-.2],b:[-.4,.3,.2],j:.6}],[.42,Zf]],{fine:.36}),stordito:Od(Zf,[[0,{}],[.25,{a:[0,.7,0],b:[0,0,1.6]}],[.45,{a:[0,.06,0],b:[0,0,3.14],j:.7}],[2.6,{b:[0,.6,3.14]}],[2.85,{a:[0,.6,0],b:[0,0,1.6]}],[3.1,{...Zf,b:[0,0,0]}]],{fine:3}),muore:Od(Zf,[[0,{}],[.3,{a:[0,.9,-.3],b:[-.6,.4,1.6],j:1}],[.6,{a:[0,.04,-.4],b:[0,.8,3.14],j:.2}],[1,{}]],{fine:9})},tp={a:[0,-.05,0],b:[.14,-.25,0],c:[.22,.12,0],t:[.1,0,0],r:[-.44,.96,.28],R:[[-.12,.98,.12],[0,0,1]],l:[.46,.86,.3],L:[[.2,-.4,.9],[.3,0,.3]],s:[.04,0,.14,0,.2],d:[-.05,0,-.12,0,-.3],due:[0,-.3]},np={...X,fermo:Cd({...Sd,...tp}),mietitura:Od(tp,[[0,{}],[.6,{a:[0,.02,-.12],b:[-.12,-.3,0],c:[-.22,-.1,0],r:[-.24,1.62,-.05],R:[[-.05,.7,-.7],[0,.7,.7]],due:[1,-.3],s:[.06,0,.22,0,.1]}],[.95,{}],[1.08,{a:[0,-.2,.2],b:[.36,0,0],c:[.3,0,0],r:[-.12,1,.66],R:[[0,.12,1],[0,-1,.1]],s:[.08,0,.45,0,.1]}],[1.4,{}],[1.62,{a:[0,-.14,-.14],b:[.1,-.5,0],c:[.05,-.3,0],r:[-.36,.86,-.02],R:[[-.1,.02,1],[0,-1,0]]}],[1.95,{}],[2.4,{...tp}]],{colpi:[[1,1.14,34,3],[1.42,1.64,26,2]],schianto:1.09,avanti:[.95,1.1,1.8],fine:2.3}),decapita:Od(tp,[[0,{}],[.55,{a:[0,-.12,0],b:[.2,0,0],c:[.35,0,0],t:[.4,0,0],l:[.2,1.62,.12]}],[.85,{l:[.2,1.6,.1]}],[1.1,{a:[0,.02,-.1],b:[-.05,.5,0],c:[-.1,.4,0],l:[.5,1.75,-.15]}],[1.45,{}],[1.6,{a:[0,-.14,.18],b:[.25,-.2,0],c:[.2,-.2,0],l:[.12,.9,.66],s:[.08,0,.4,0,.1]}],[2,{}],[2.5,{...tp}]],{stacca:.95,lancio:1.55,fine:2.4})},rp={a:[0,-.1,0],b:[.16,-.2,0],c:[.14,.1,0],r:[-.46,.8,.3],R:[[-.35,.85,.4],[0,-.3,.9]],l:[.48,.78,.34],s:[.08,0,.12,0,.35],d:[-.08,0,-.06,0,-.35],due:[0,-.3]},ip={...X,fermo:Cd({...Sd,...rp}),zampa:Od(rp,[[0,{}],[.35,{a:[-.03,0,-.04],b:[-.05,-.1,0],d:[-.06,.34,.2,.2,-.2]}],[.45,{a:[0,-.14,.04],d:[-.06,0,.2,0,-.2]}],[.7,{d:[-.06,.3,.2,.2,-.2]}],[.8,{d:[-.06,0,.2,0,-.2]}],[1.05,{a:[-.03,.04,-.04],d:[-.06,.44,.22,.2,-.2]}],[1.17,{a:[0,-.18,.05],b:[.25,0,0],d:[-.06,0,.22,0,-.2]}],[1.6,{...rp}]],{battiti:[.45,.8,1.17],fine:1.55}),tuffo:Od(rp,[[0,{}],[.4,{a:[0,-.3,0],b:[.4,0,0],c:[.3,0,0],r:[-.4,.7,.4],l:[.4,.7,.4]}],[.62,{a:[0,.45,.1],b:[-.1,0,0],r:[-.3,1.6,.2],R:[[0,.9,.4],[0,-.3,.9]],l:[.3,1.6,.2]}],[.95,{a:[0,-2.4,.35],b:[1.5,0,0],c:[.3,0,0],r:[-.2,1.5,.6],l:[.2,1.5,.6]}],[1.1,{a:[0,-2.8,.35]}]],{scava:.98,fine:1.05}),emerge:Od(rp,[[0,{a:[0,-2.6,0],b:[-.1,0,0],r:[-.3,1.7,.1],R:[[0,.95,.2],[0,-.2,.9]],l:[.3,1.7,.1],s:[.02,-.3,0,1,.1],d:[-.02,-.3,0,1,-.1]}],[.22,{a:[0,.75,0],c:[-.3,0,0],j:1}],[.4,{a:[0,.7,0]}],[.62,{a:[0,-.3,.05],b:[.45,0,0],c:[.35,0,0],r:[-.2,.75,.62],R:[[0,-.2,.95],[0,-1,-.2]],l:[.3,.7,.5],s:[.1,0,.25,0,.2],d:[-.1,0,-.15,0,-.2],j:0}],[1,{}],[1.5,{...rp}]],{fuori:.08,schianto:.6,raggioS:5,sotto:!0,fine:1.45})},ap={a:[0,0,0],b:[-.02,-.12,0],c:[-.08,.06,0],t:[.04,0,0],r:[-.54,.94,.18],R:[[-.05,.99,.05],[0,0,1]],l:[.52,.86,.02],s:[.08,0,.06,0,.3],d:[-.08,0,-.04,0,-.3],due:[0,-.3]},op={...X,fermo:Cd({...Sd,...ap}),fischio:Od(ap,[[0,{}],[.4,{b:[-.06,.2,0],c:[-.12,.1,0],l:[.3,1.2,.4]}],[.7,{c:[-.2,.05,0],t:[-.12,0,0],l:[.05,1.52,.2],L:[[.3,.9,0],[-.2,0,-.9]]}],[.95,{c:[.05,.05,0],t:[.06,0,0],j:.4}],[1.5,{}],[1.75,{b:[0,.5,0],l:[.75,1.35,.2],L:[[0,.2,.9],[0,1,0]],j:0}],[2.1,{}],[2.5,{...ap}]],{fischia:.95,fine:2.4}),salvagente:Od(ap,[[0,{}],[.45,{a:[0,-.08,-.08],b:[0,.75,0],c:[-.05,.5,0],l:[.72,1.15,-.3],L:[[.3,.2,-.8],[0,1,0]]}],[.75,{}],[.88,{a:[0,-.1,.14],b:[.1,-.35,0],c:[.08,-.35,0],l:[.05,1.2,.66],L:[[0,.1,.95],[0,1,0]],s:[.08,0,.38,0,.1]}],[1.2,{}],[1.7,{...ap}]],{lancio:.84,fine:1.6}),muscoli:Od(ap,[[0,{}],[.45,{a:[0,-.14,0],b:[.2,0,0],c:[.25,0,0],r:[-.3,.78,.36],l:[.3,.78,.36]}],[.85,{a:[0,.02,0],b:[-.08,0,0],c:[-.22,0,0],t:[-.1,.45,0],r:[-.66,1.62,.02],R:[[.1,.95,-.2],[0,.2,.9]],l:[.66,1.62,.02],L:[[-.3,.9,0],[0,.2,.9]],j:.8}],[1.2,{t:[-.1,-.45,0]}],[1.6,{t:[-.1,.2,0]}],[2.2,{...ap,j:0}]],{schianto:.86,raggioS:6,sotto:!0,fine:2.1})},sp=new L,cp=new L,lp=(e,t)=>e+Math.random()*(t-e),{sin:up,cos:dp,min:fp,max:pp,abs:mp,PI:hp,hypot:gp}=Math,_p=(e,t,n,r,i=3)=>{for(let a=0;a<9*n;a++)e.fx.una({x:t.x,y:t.y,z:t.z,vx:lp(-i,i),vy:lp(.5,i+1),vz:lp(-i,i),r:lp(.02,.06),v:lp(.5,1.2),c:r[a%r.length],a:1,gr:9,at:1,tipo:1})},vp=[[.55,.2,.03],[.4,.12,.02],[.62,.4,.1]],yp=[[.5,.38,.12],[.35,.25,.08]],bp=[[.6,.5,.65],[.2,.5,.45],[.6,.52,.25]],xp=[[.13,.05,.02],[.2,.09,.04]],Sp=[[.5,.09,.04],[.6,.25,.1]],Cp=class extends Bf{constructor(e,t,n){super(e,t,{hp:54,premio:55,v:3.7,...n}),this.f.mat.userData.u.uBrace.value=4}schegge(e,t){_p(this.G,e,t,vp),this.G.fx.scintille(e,8*t,[4,1.6,.4],5)}piede(){}muori(){super.muori(),Math.random()<.6&&this.G.magie.bomba(this.pos.x+lp(-.3,.3),this.pos.z+lp(-.3,.3),{s:.5,attesa:1.25,R:2.2,danno:20})}},wp=class extends Vf{constructor(e,t,n){super(e,t,{hp:140,pMax:70,vista:6,guinzaglio:20,premio:130,alto:2.2,v:2.3,...n})}torna(){super.torna(),this.fantasma=!0,this.f.mat.userData.u.uBrace.value=.5}sveglia(){super.sveglia(),this.fantasma=!1,this.pausa=.55,this.f.mat.userData.u.uBrace.value=5}verso(){this.G.suono.suona(`risata`,{pos:this.pos,tono:.55,vol:1.2})}muoviti(e){this.anima(e,this.sveglio||!this.vivo||this.rientra?gf.fermo:Qf,{braccia:.7})}schegge(e,t){_p(this.G,e,t*1.4,yp,2.4)}piede(){this.G.suono.suona(`passo`,{pos:this.pos,vol:.3})}},Tp=class extends Wf{constructor(e,t,n){super(e,t,{hp:62,pMax:30,peso:.6,v:4,giro:6,vista:6.5,guinzaglio:22,raggio:.42,alto:1.1,premio:60,lama:[[0,.35,.45],[0,.4,.8],[0,.4,1.1]],largo:.3,...n})}verso(){this.G.suono.suona(`pio`,{pos:this.pos})}ferisci(e,t,n){return super.ferisci(e*.55,t*.6,n)}riposo(){return lp(.7,1.6)}pensa(e,t){if(this.G.gettone(this)||t>4)return super.pensa(e,t);let n=q(this.pos,this.G.eroe.pos);Math.random()<e*.6&&(this.lato*=-1),t<2.4?this.vai(n+hp,1.6,e,n):this.vai(n+this.lato*1.5,1.8,e,n)}schegge(e,t){_p(this.G,e,t,bp)}muori(){super.muori(),this.G.suono.suona(`vetro`,{pos:this.pos,vol:.5,tono:1.2}),_p(this.G,sp.copy(this.pos).setY(this.pos.y+.6),3,bp,4)}},Ep=class extends Vf{constructor(e,t,n){super(e,t,{hp:150,pMax:70,v:2.9,giro:4,raggio:.42,alto:2.1,premio:150,passoLungo:1.7,...n})}verso(){this.G.suono.suona(`squit`,{pos:this.pos,tono:.8})}schegge(e,t){_p(this.G,e,t*1.3,xp),this.G.fx.scintille(e,5*t,[3,1.6,.5],4)}piede(){this.G.suono.suona(`passoP`,{pos:this.pos,vol:.35,tono:.8})}},Dp=class extends Vd{applica(e=0,t=this.P){let n=this.g,r=this.r,i=new Ve,a=new vt;this.vUrto.addScaledVector(this.urto,-160*e).multiplyScalar(Math.exp(-9*e)),this.urto.addScaledVector(this.vUrto,e),n.Hips.p.set(t[0],r.Hips.y+t[1],t[2]),n.Hips.q.setFromEuler(a.set(t[3]+this.urto.x*.5,t[4],t[5]+this.urto.z*.5));let o=this.passoF||0,s=this.passoA||0,c=mp(t[5])>2,l=(e,t,o,s,c,l=0)=>{n[e].p.copy(r[e]).sub(r[t]),n[e].p.z+=l,n[e].p.applyQuaternion(n[t].q).add(n[t].p),n[e].q.copy(n[t].q).multiply(i.setFromEuler(a.set(o,s,c)))};for(let[e,n]of[[`L`,1],[`R`,-1]]){let r=t[9];l(`Chela`+e,`Hips`,-r*.35+(r<0?-r*.9:0),-n*r*.45,0,r*.18),l(`Dito`+e,`Chela`+e,-t[39]*.55,0,0);for(let t=0;t<3;t++){let r=(o+t/3+(n<0?.5:0))*hp*2,i=c?1:s;l(`Z`+t+e,`Hips`,0,i*.3*dp(r),n*(i*.3*pp(0,up(r))+(c?.4*up(r*1):0)))}}this.scrivi(t,0)}},Op=class extends zf{constructor(e,t,n){super(e,t,{M:ep,hp:92,pMax:40,peso:1.2,v:4,giro:7,vista:9,guinzaglio:22,raggio:.5,alto:.85,premio:85,lama:[[-.45,.2,.7],[.45,.2,.7],[-.3,.2,1.1],[.3,.2,1.1]],largo:.32,...n}),this.f.mat.userData.u.uBrace.value=3}verso(){this.G.suono.suona(`chela`,{pos:this.pos})}tocca(e,t,n,r,i){return Gf(this,`Hips`,t,n,r,i)}pensa(e,t){let n=q(this.pos,this.G.eroe.pos),r=this.G.gettone(this);this.pausa<=0&&r&&t<2.6&&mp(Kd(n-this.yaw))<.5?this.gioca(Math.random()<.55?ep.pinza:ep.forbice,{f:.1,v:lp(.95,1.1)}):t>4.5?this.vai(n+this.lato*.3,this.v,e,n+this.lato*1.3):t>(r?1.9:3.6)?this.vai(n+this.lato*.45,this.v*.6,e,n):(Math.random()<e*.6&&(this.lato*=-1),this.vai(n+this.lato*1.55,2,e,n))}extra(e){e.colpi&&this.scocca(`cl`,e.colpi[0][0])&&this.G.suono.suona(`chela`,{pos:this.pos})}riposo(){return lp(.5,1.3)}muoviti(e){let t=gp(this.vel.x,this.vel.z);this.f.passoF=((this.f.passoF||0)+e*(t*.55+(this.stordito||!this.vivo&&this.mortoT<1?2.4:0)))%1,this.f.passoA=fp(1,t/1.5),this.anima(e,ep.fermo,{S:1,passo:(e,t,n,r)=>{e[1]+=r*.03*mp(up(t*hp*4))}}),t>1&&(this.zz=(this.zz||0)+e)>.16&&(this.zz=0,this.G.suono.suona(`passoL`,{pos:this.pos,vol:.14,tono:1.8}))}schegge(e,t){_p(this.G,e,t,Sp),this.G.fx.scintille(e,8*t,[3.4,1.4,.5],5)}},kp=class extends Vf{constructor(e,t,n){super(e,t,{hp:175,pMax:76,v:2.2,raggio:.45,alto:2,premio:175,...n})}verso(){this.G.suono.suona(`grugnito`,{pos:this.pos,tono:1.35})}pensa(e,t){this.pausa<=0&&t>4.6&&t<15&&Math.random()<e*(this.lancia?3:.5)&&this.G.gettone(this)?this.gioca($f,{f:.14}):this.lancia&&t>7&&t<14?this.yaw=Jd(this.yaw,q(this.pos,this.G.eroe.pos),this.giro*e):super.pensa(e,t)}extra(e){if(super.extra(e),e===$f&&this.scocca(`l`,e.lancio)){let e=this.G.eroe;this.f.punto(`HandL`,sp),this.G.suono.suona(`fendente`,{pos:this.pos,tono:1.2}),this.G.magie.lancia(`gavettone`,sp,{x:e.pos.x+e.vel.x*.4,z:e.pos.z+e.vel.z*.4},{T0:fp(.95,.35+this.d*.05),R:1.5,danno:16,acqua:!0})}}schegge(e,t){this.G.fx.scintille(e,12*t,[3,.7,.4],5),this.G.fx.neve(e,5*t,2,.1)}piede(){this.G.suono.suona(`passo`,{pos:this.pos,vol:.4,tono:.8})}},Ap=class extends qf{torna(){super.torna(),this.fantasma=!1}ferisci(e,t,n){return super.ferisci(e*this.forza,t,n)}fase2(){this.f2=!0,this.speciale=!0,this.gioca(this.urlo,{f:.25,v:.8}),this.G.fase2(this)}get urlo(){return X.ruggito}piede(e){let t=this.f.punto(`Foot`+e,sp),n=this.G;t.y=G.y,n.camera.scossa(.1*pp(0,1-this.d/22)),n.fx.neve(t,5,2,.14),n.suono.suona(`passoG`,{pos:t,vol:.5,tono:this.tonoP||1})}gira2(e,t,n,r=3.6){t>r?this.vai(n,this.v*(t>9?1.8:1),e):(Math.random()<e*.3&&(this.lato*=-1),this.vai(n+this.lato*1.9,1.3,e,n))}};Object.assign(Jf,{testina:[Cp,`testina`,{presa:.045},[[`R`,`falcetto`],[`L`,`falcetto`]]],spaventa:[wp,`spaventa`,{presa:.065},[[`R`,`forcone`]]],rezucca:[class extends Ap{constructor(e,t,n){super(e,t,{M:np,titolo:`Re Zucca, Sovrano degli Avanzi`,forza:.62,hp:820,pMax:150,v:2.7,raggio:.8,alto:4.2,premio:1300,testa3:2.5,lama:[.9,1.6,[2.3,.3],[2.45,.9],[2.4,1.5],[2.2,2]],largo:.35,...n})}posa(){this.inMano&&=(this.G.scena.remove(this.inMano),null)}torna(){super.torna(),this.posa(),this.senza=!1}via(){this.posa(),super.via()}grido(){this.G.suono.suona(`ruggitoR`,{pos:this.pos,vol:1.1,tono:.7}),this.G.suono.suona(`risata`,{pos:this.pos,vol:1.4,tono:.45})}tira(e,t,n){this.G.magie.lancia(`testazucca`,e,t,{s:.55,rit:n,T0:.8,attesa:.95,R:2.4,danno:22})}pensa(e,t){let n=q(this.pos,this.G.eroe.pos),r=mp(Kd(n-this.yaw));if(!this.f2&&this.hp<this.maxHp*.55)return this.fase2();if(this.pausa<=0){let e;if(e=Rf(r>2&&t<5?[[2,np.rotante],[1.4,np.pestone]]:t<3?[[3,np.spazza],[1.6,np.pestone],[1.6,np.uppercut],[this.f2?1.6:.4,np.rotante]]:t<6.5?[[3,np.spazza],[3,np.mietitura],[1.6,np.schianto],[this.f2?2:.6,np.rotante],[this.f2&&!this.senza&&this.ult!==np.decapita?2.6:0,np.decapita]]:[[this.ult===np.regali?0:3,np.regali],[this.f2&&!this.senza?3:0,np.decapita],[t<8?2:0,np.mietitura]]),e)return this.mossa(e)}this.gira2(e,t,n)}extra(e,t,n){let r=this.G;if(e===np.mietitura)this.scocca(`sch`,e.schianto)&&(this.f.punta(`R`,2.4,sp,1),sp.y=G.y,r.suono.suona(`schianto`,{pos:sp,vol:.8,tono:1.2}),r.camera.scossa(.5),r.fx.neve(sp,24,4,.22));else if(e===np.decapita){if(this.scocca(`st`,e.stacca)&&(this.senza=!0,r.suono.suona(`mimo`,{pos:this.pos,tono:.7}),this.f.punto(`HandL`,sp),r.fx.braci(sp,20,.4),this.inMano=r.magie.mesh(`testazucca`,.95)),this.inMano&&(this.f.punto(`HandL`,this.inMano.position),this.inMano.position.y+=.35,this.inMano.rotation.y=this.yaw),this.scocca(`l`,e.lancio)&&this.inMano){let e=this.inMano;this.inMano=null,r.suono.suona(`risata`,{pos:this.pos,vol:1.3,tono:.5}),r.magie.rotola(e,this)}}else super.extra(e,t,n)}gioca(e,t){this.inMano&&(this.posa(),this.ricresce()),super.gioca(e,t)}ricresce(){this.G.magie.fra(1.6,()=>{this.senza&&(this.senza=!1,this.f.punto(`Head`,sp),this.G.fx.braci(sp,30,.5,[3,1.6,.3]),this.G.suono.suona(`rotola`,{pos:this.pos,tono:.6}))})}ferisci(e,t,n){let r=this.clip,i=super.ferisci(e,t,n);return r===np.mietitura&&i===`preso`&&this.t>1.35&&this.G.eroe.spinta&&this.G.eroe.spinta.multiplyScalar(-1.1),i}muoviti(e){super.muoviti(e),this.senza&&this.f.ossa.Head.matrixWorld.scale(cp.setScalar(.001))}schegge(e,t){_p(this.G,e,t*1.4,[...vp,[.1,.08,.1]],3),this.G.fx.scintille(e,10*t,[4.5,1.8,.4],6)}},`rezucca`,{presa:.14,cella:.045},[[`R`,`falce`]]],pulcino:[Tp,`pulcino`,{scala:1},[],Uf],coniglio:[Ep,`coniglio`,{presa:.06},[[`R`,`carota`]]],coniglione:[class extends Ap{constructor(e,t,n){super(e,t,{M:ip,titolo:`Il Coniglio Pasquale, Nascondi-Uova`,forza:.72,incendia:!1,hp:1080,pMax:180,v:3.2,raggio:1.05,alto:3.8,premio:2e3,testa3:2.3,lama:[.6,1.2,1.8,2.4,2.9],largo:.5,...n})}torna(){super.torna(),this.sotto=0,this.catena=0,this.avv=!1}stordisci(){this.sotto>0||(this.catena=0,super.stordisci())}grido(){this.G.suono.suona(`squit`,{pos:this.pos,vol:1.6,tono:.4}),this.G.suono.suona(`ruggitoR`,{pos:this.pos,vol:.9,tono:.9})}tira(e,t,n){this.G.magie.lancia(`uovo`,e,t,{s:1,rit:n,T0:.8,attesa:.9,R:2.4,danno:25,col:[.9,2.6,.8]})}pensa(e,t){let n=q(this.pos,this.G.eroe.pos),r=mp(Kd(n-this.yaw));if(!this.f2&&this.hp<this.maxHp*.55)return this.fase2();if(this.catena>0&&this.pausa<=.1)this.catena--,this.gioca(X.salto,{f:.12,v:1.32});else{if(this.pausa<=0){let e;if(e=Rf(r>2&&t<5?[[2,ip.zampa],[1,ip.tuffo]]:t<3?[[3,ip.zampa],[2.4,ip.spazza],[1.4,ip.uppercut],[this.f2?1.4:0,ip.rotante]]:t<6.5?[[3,ip.spazza],[2.4,ip.schianto],[1.4,ip.regali],[this.ult===ip.tuffo?0:1.8,ip.tuffo]]:[[3.4,ip.salto],[this.ult===ip.regali?0:2.4,ip.regali],[this.ult===ip.tuffo?0:2.8,ip.tuffo]]),e)return e===ip.salto&&(this.catena=this.f2?2:1),this.mossa(e)}this.gira2(e,t,n)}}durante(e,t){let n=this.G,r=n.eroe;if(this.sotto>0){this.sotto-=e,this.t=ip.tuffo.scava;let i=q(this.pos,r.pos),a=this.sotto>.75?fp(9,t*2.6):0;this.pos.x+=up(i)*a*e,this.pos.z+=dp(i)*a*e,this.yaw=i;let o=G.y;for(let e=0;e<2;e++)n.fx.una({x:this.pos.x+lp(-.7,.7),y:o+.05,z:this.pos.z+lp(-.7,.7),vx:lp(-1,1),vy:lp(1,3),vz:lp(-1,1),r:lp(.05,.13),v:.7,c:[.11,.075,.04],a:1,gr:8,at:1,tipo:1,suolo:o});this.scocca(`s`+(this.sotto*7|0),0)&&(n.suono.suona(`passoG`,{pos:this.pos,vol:.4,tono:.7}),n.camera.scossa(.08)),this.sotto<=.75&&!this.avv&&(this.avv=!0,n.cerchi.avviso(this.pos.x,o,this.pos.z,3.2,.8),n.suono.suona(`miccia`,{pos:this.pos,vol:.6})),this.sotto<=0&&(this.avv=!1,this.libera=!1,this.fantasma=!1,this.gioca(ip.emerge,{f:0,v:1.05}))}else super.durante(e,t)}extra(e,t,n){let r=this.G;if(r.eroe,e.battiti)for(let[t,n]of e.battiti.entries())this.scocca(`b`+t,n)&&(sp.copy(this.pos),r.magie.onda(sp,t===2?6.5:4,t===2?22:14,t===2?2.4:1.2,this,.45),r.suono.suona(`schianto`,{pos:this.pos,vol:.4+.3*t,tono:1.4-.2*t}),r.camera.scossa(.25+.2*t),r.fx.neve(sp,14,4,.2));else e.scava===void 0?(e.fuori!==void 0&&this.scocca(`fu`,e.fuori)&&(r.suono.suona(`scoppio`,{pos:this.pos,vol:.8,tono:.9}),r.camera.scossa(.9),r.fx.neve(this.pos,46,7,.32),r.fx.fumo(this.pos,10,[.13,.1,.06],.8,1.6,2),n<2.9&&this.ferisci(38,3.4,{parabile:!1,magia:!0})),super.extra(e,t,n)):(this.scocca(`buca`,.75)&&(r.suono.suona(`schianto`,{pos:this.pos,vol:.7,tono:1.3}),r.fx.neve(this.pos,30,5,.3),r.fx.fumo(this.pos,8,[.12,.09,.06],.6,1.4,1.4)),this.t>=e.scava&&(this.sotto=2.2,this.fantasma=!0,this.libera=!0,r.mira===this&&(r.riMira=1)))}tocca(...e){return this.sotto>0?null:super.tocca(...e)}subisci(...e){this.sotto>0||super.subisci(...e)}dopo(e){e===ip.salto&&this.catena>0?this.pausa=.05:super.dopo(e)}mostra(e){super.mostra(e&&!(this.sotto>0))}muori(){this.sotto=0,this.fantasma=!1,super.muori()}schegge(e,t){_p(this.G,e,t*1.5,[[.42,.38,.3],[.55,.5,.42]],2.4),this.G.fx.scintille(e,8*t,[3.4,.8,.4],5)}},`coniglione`,{presa:.19,cella:.05},[[`R`,`mazzuovo`]]],granchio:[Op,`granchio`,{scala:1},[],Dp],bagnante:[kp,`bagnante`,{presa:.06},[[`R`,`ombrello`]]],bagnino:[class extends Ap{constructor(e,t,n){super(e,t,{M:op,titolo:`Il Bagnino, Guardiano del Bagnasciuga`,forza:.84,hp:1420,pMax:200,v:3,raggio:.95,alto:4,premio:3e3,testa3:2.6,lama:[.5,1.2,1.9,2.6,3.2],largo:.34,tonoP:1.2,...n})}get urlo(){return op.muscoli}grido(){this.G.suono.suona(`grugnito`,{pos:this.pos,vol:1.8,tono:.8}),this.G.suono.suona(`ruggitoR`,{pos:this.pos,vol:.7,tono:1.15})}tira(e,t,n){this.G.magie.lancia(`gavettone`,e,t,{s:1.5,rit:n,T0:.7,R:2,danno:20,acqua:!0})}pensa(e,t){let n=q(this.pos,this.G.eroe.pos),r=mp(Kd(n-this.yaw));if(!this.f2&&this.hp<this.maxHp*.55)return this.fase2();if(this.corre)this.corre-=e,this.vai(n,8,e),(t<5||this.corre<=0)&&(this.corre=0,this.mossa(Rf([[3,op.spazza],[2,op.uppercut]])));else{if(this.pausa<=0){let e,n=this.ult;if(e=Rf(r>2&&t<5?[[2,op.pestone],[this.f2?3:1,op.rotante]]:t<3?[[3,op.spazza],[2,op.pestone],[1.6,op.uppercut],[n===op.muscoli?0:1.4,op.muscoli],[this.f2?1.6:0,op.rotante]]:t<6.5?[[3.4,op.spazza],[3,op.schianto],[n===op.fischio?0:1.8,op.fischio],[1.4,op.salvagente],[this.f2?1.8:0,op.rotante]]:[[n===op.fischio?0:3,op.fischio],[n===op.salvagente?0:2.8,op.salvagente],[2.2,op.carica],[1.6,op.regali],[1.6,op.salto]]),e)return this.mossa(e)}this.gira2(e,t,n)}}extra(e,t,n){let r=this.G,i=r.eroe;if(e===op.fischio){if(this.scocca(`fi`,e.fischia)){r.suono.suona(`fischio`,{pos:this.pos,vol:1.4});let e=q(this.pos,i.pos);r.magie.mareggiata(e+lp(-.5,.5),this),this.f2&&r.magie.fra(1.25,()=>this.vivo&&r.magie.mareggiata(e+hp/2*(Math.random()<.5?1:-1),this))}}else e===op.salvagente?this.scocca(`l`,e.lancio)&&(this.f.punto(`HandL`,sp),r.suono.suona(`fendenteG`,{pos:this.pos,tono:1.2}),r.magie.boomerang(sp,this),this.f2&&r.magie.boomerang(sp,this,-1)):(e===op.muscoli&&this.scocca(`gr`,e.schianto)&&this.grido(),super.extra(e,t,n))}schegge(e,t){this.G.fx.scintille(e,14*t,[4,1.1,.5],6),this.G.fx.neve(e,8*t,2.6,.12)}},`bagnino`,{presa:.17,cella:.045},[[`R`,`remo`]]]});var jp=new pi({uniforms:{...Wc,k:{value:1}},transparent:!0,side:2,depthWrite:!1,vertexShader:`varying vec2 u;varying vec3 w;uniform float uTempo;void main(){u=uv;vec3 p=position;p.y*=.86+.14*sin(p.x*1.3+uTempo*5.);w=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec2 u;varying vec3 w;uniform float uTempo,k;${Kc}float h1(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
void main(){float n=n2(vec2(u.x*60.,u.y*5.-uTempo*4.))*.6+n2(vec2(u.x*140.,u.y*11.-uTempo*7.))*.4;float s=smoothstep(.55,.95,u.y+n*.4)+smoothstep(.14,.0,u.y)*.8;vec3 c=mix(vec3(.02,.2,.24),vec3(.1,.55,.55),u.y*.8+.2*n);c=mix(c,vec3(1.,.86,.72),clamp(s,0.,1.)*.85);gl_FragColor=vec4(nebbia(c,w),k*(.8+.2*s)*smoothstep(0.,.03,u.x)*smoothstep(1.,.97,u.x));}`}),Mp=()=>{let e=new ni(1,1,60,8),t=e.attributes.position,n=e.attributes.uv;for(let e=0;e<t.count;e++){let r=n.getY(e),i=n.getX(e)-.5;t.setXYZ(e,i*42,up(fp(1,r*1.25)*hp/2)*.95,-.9*(1-r)**1.6+.35*r*r)}return e},Np;Object.assign(Xf.prototype,{schizzo(e,t,n,r){let i=this.G,a=K(e,t);i.cerchi.onda(e,a,t,n*1.2,.4,[.5,1.8,2.6]);for(let n=0;n<30;n++){let n=lp(0,6.28),r=lp(1,4.5);i.fx.una({x:e,y:a+.2,z:t,vx:dp(n)*r,vy:lp(1.5,5),vz:up(n)*r,r:lp(.03,.09),v:lp(.4,.9),c:[.35,.7,.85],a:.7,gr:9,at:1,tipo:1,suolo:a})}i.suono.suona(`splash`,{pos:{x:e,y:a,z:t}}),qd({x:e,z:t},i.eroe.pos)<n&&i.eroe.subisci(r,1.6,{x:e,z:t},{parabile:!1,magia:!0})},lancia(e,t,n,{s:r=1,rit:i=0,T0:a=.75,attesa:o=0,R:s=2,danno:c=20,col:l,acqua:u}={}){let d=t.clone();this.fra(i,()=>{let t=this.G,i=this.mesh(e,r);i.position.copy(d);let f=K(n.x,n.z),p=f+.3*r,m=new L((n.x-d.x)/a,(p-d.y)/a+7.5*a,(n.z-d.z)/a),h=0,g=!1;o||t.cerchi.avviso(n.x,f,n.z,s,a,u?[.3,1.4,2.4]:void 0),this.l.push({m:i,p:e=>{if(h+=e,g){let e=h/o;if(i.scale.setScalar(r*(1+.14*up(e*e*60)+e*.2)),h>=o)return this.scoppio(n.x,n.z,s,c,l),!0}else{if(i.position.addScaledVector(m,e),m.y-=15*e,i.rotation.x+=e*7,i.rotation.z+=e*5,h<a)return;if(u)return this.schizzo(n.x,n.z,s,c),!0;g=!0,h=0,i.position.set(n.x,p,n.z),i.rotation.set(0,lp(0,6),0),t.cerchi.avviso(n.x,f,n.z,s,o),t.suono.suona(`miccia`,{pos:i.position})}}})})},bomba(e,t,{s:n,attesa:r,R:i,danno:a}){let o=this.G,s=this.mesh(`testazucca`,n),c=K(e,t);s.position.set(e,c+.9,t);let l=-.35,u=!1;this.l.push({m:s,p:d=>{if(l+=d,l<0){s.position.y+=(c+.55*n-s.position.y)*fp(1,d*10),s.rotation.y+=d*6;return}u||(u=!0,o.cerchi.avviso(e,c,t,i,r),o.suono.suona(`miccia`,{pos:s.position}));let f=l/r;if(s.position.y=c+.55*n,s.scale.setScalar(n*(1+f*f*.9+.08*up(f*f*70))),f>=1){this.scoppio(e,t,i,a);for(let n of o.nemici)n.vivo&&!n.boss&&!n.fuori&&qd(n.pos,{x:e,z:t})<i&&n.subisci(45,2.6,sp.set(n.pos.x,n.pos.y+.8,n.pos.z),{pos:{x:e,z:t}});return!0}}})},rotola(e,t){let n=this.G,r=1.5,i=0,a=t.yaw,o=5.5;e.position.y;let s=0,c=new Ve,l=new L;this.l.push({m:e,p:u=>{i+=u;let d=e.position,f=n.eroe;a=Jd(a,q(d,f.pos),(1.5+i*.12)*u),o=fp(8.2,o+u*.9),d.x+=up(a)*o*u,d.z+=dp(a)*o*u;let p=G.y+.6*r*.95;d.y+=(p-d.y)*fp(1,u*7),e.scale.setScalar(fp(r,.95+i*1.4)),l.set(dp(a),0,-up(a)),e.quaternion.premultiply(c.setFromAxisAngle(l,o*u/(.6*r))),n.fx.braci(d,1,.4),(s-=u)<0&&(s=.22,n.suono.suona(`passoG`,{pos:d,vol:.5,tono:1.5}));let m=gp(d.x-G.x,d.z-G.z);if(qd(d,f.pos)<1.25&&f.alta<1||m>G.r-1||i>6.5)return this.scoppio(d.x,d.z,2.9,24),t.vivo&&qd(d,t.pos)<4.2&&(t.hp-=t.maxHp*.05,t.postura+=t.pMax*.55,t.quiete=0,t.lampo=1,t.hp<=0?t.muori():t.postura>=t.pMax&&t.stordisci()),t.ricresce(),!0}}),e.quaternion.identity()},mareggiata(e,t){let n=this.G,r=new lr(Np??=Mp(),jp.clone());r.material.uniforms={...Wc,k:r.material.uniforms.k};let i=up(e),a=dp(e),o=G.r+3,s=G;r.rotation.y=e,r.renderOrder=12,r.frustumCulled=!1,n.scena.add(r);let c=-.5,l=!1;n.suono.suona(`mareggiata`,{pos:t.pos,vol:1.3}),this.l.push({m:r,p:e=>{c+=e;let u=-o+pp(0,c)*9.5,d=n.eroe,f=fp(1,(c+.5)/.6)*fp(1,pp(0,(o-u)/3));if(r.position.set(s.x+i*u,s.y-.15+(c<0?c*1.6:0),s.z+a*u),r.material.uniforms.k.value=f,c<0)return;for(let e=0;e<2;e++){let e=lp(-1,1)*Math.sqrt(pp(0,s.r*s.r-u*u));e&&n.fx.una({x:r.position.x+a*e,y:s.y+.8,z:r.position.z-i*e,vx:i*6,vy:lp(.5,2.5),vz:a*6,r:lp(.04,.1),v:.6,c:[.6,.75,.75],a:.6,gr:8,at:1,tipo:1,suolo:s.y})}let p=(d.pos.x-s.x)*i+(d.pos.z-s.z)*a-u;return!l&&mp(p)<.55&&t.ferisci(27,2.6,{parabile:!1,magia:!0,terra:!0})!==`schivato`&&(l=!0),u>o}})},boomerang(e,t,n=1){let r=this.G,i=this.mesh(`salvagente`,2.2),a=e.clone(),o=r.eroe,s=q(a,o.pos),c=fp(17,qd(a,o.pos)+3),l=new L(a.x+up(s)*c,G.y+.9,a.z+dp(s)*c),u=0,d=0;this.l.push({m:i,p:e=>{u+=e,d-=e;let c=u/1.05,f=c>1,p=f?2-c:c;cp.copy(f?t.pos:a),f&&(cp.y=G.y+1.6),i.position.lerpVectors(cp,l,up(fp(1,p)*hp/2));let m=up(fp(1,p)*hp)*2.6*n*(f?-1:1);if(i.position.x+=dp(s)*m,i.position.z-=up(s)*m,i.position.y=G.y+.55+.5*(1-fp(1,p)),i.rotation.set(hp/2,0,u*16),this.G.t%.24<e&&r.suono.suona(`fendente`,{pos:i.position,vol:.5,tono:.8}),d<=0&&gp(i.position.x-o.pos.x,i.position.z-o.pos.z)<1.05&&o.alta<.8){let e=o.subisci(24*t.forza*(r.difficolta||1),1.6,{x:i.position.x,z:i.position.z},{parabile:!0});if(e===`respinto`)return t.postura+=t.pMax*.3,t.quiete=0,r.suono.suona(`legno`,{pos:i.position}),t.postura>=t.pMax&&t.stordisci(),!0;e!==`schivato`&&(d=.8)}return c>=2}})},sole(e,t,n=1.2){let r=this.G,i=K(e,t);r.cerchi.avviso(e,i,t,2.1,n,[2.6,1.5,.3]),this.fra(n,()=>{r.mondo.lampo(e,i+2,t,[1,.8,.4],190,14,.45),r.suono.suona(`fuoco`,{pos:{x:e,y:i,z:t},vol:1.1}),r.fx.braci(sp.set(e,i+.3,t),30,1.3,[4,2.4,.7]),r.fx.scintille(sp,24,[6,3.6,1],7),r.cerchi.onda(e,i,t,2.6,.35,[4,2.2,.6]),qd({x:e,z:t},r.eroe.pos)<2.1&&r.eroe.subisci(22*(r.difficolta||1),1.8,{x:e,z:t},{parabile:!1,magia:!0}),this.brucia({x:e,y:i,z:t},1.9,3)})}});var Pp=e=>document.querySelector(e),Q=(e,t,n)=>new L(e,t,n),{sin:Fp,cos:Ip,min:Lp,max:Rp,abs:zp}=Math,Bp=e=>new Promise(t=>setTimeout(t,e*1e3)),Vp=(e,t,n)=>(n=Lp(1,Rp(0,(n-e)/(t-e))),n*n*(3-2*n)),Hp=`vischio-nero-prove`,Up=(e,t)=>{try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},Wp=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}};Object.assign(hu.natale,{oggetti:[[`tazza1`,-12.6,-32.6,`Tazza di Natale`,`+1 Cioccolata calda`,e=>{e.maxTazze++,e.tazze++}],[`lama1`,-9.2,-76.6,`Scheggia di Stella`,`La lama è più affilata`,e=>{e.lama++,e.ricalcola()}],[`tazza2`,25.4,-82,`Tazza di Natale`,`+1 Cioccolata calda`,e=>{e.maxTazze++,e.tazze++}],[`sacco1`,-3.2,-97.4,`Sacco di carbone`,`+250 carbone`,e=>{e.carbone+=250}],[`sacco2`,11.4,-170,`Sacco di carbone`,`+600 carbone`,e=>{e.carbone+=600}],[`lama2`,-10.6,-188.6,`Scheggia di Stella`,`La lama è più affilata`,e=>{e.lama++,e.ricalcola()}],[`tazza3`,-10.4,-193.4,`Tazza di Natale`,`+1 Cioccolata calda`,e=>{e.maxTazze++,e.tazze++}]],scritte:[[1.4,-7,`Prova a rotolare, poi rotola ancora`],[17.6,-81.6,`Regalo davanti, quindi fidati`],[-1.6,-116.5,`Attenzione al pupazzo. Le carote non mentono`],[2.6,-190,`Para nell’istante del colpo: cambia tutto`],[-2.2,-207,`Sei stato buono quest’anno?`]]});var Gp={lanterna:[`Lanterna del Re`,`I tuoi colpi pesanti danno fuoco ai nemici.`],scorta:[`Uovo di Scorta`,`Una volta per riposo, invece di morire ti rialzi.`],crema:[`Crema Solare 50+`,`Fuoco, onde e magie fanno metà del danno.`]},Kp={rezucca:{dà:`lanterna`,vinto:`RE ZUCCA SVUOTATO`,dice:`Tu porti ancora il cappotto rosso. Che cattivo gusto.`,due:`Basta. Mi hai fatto perdere la testa.`,muore:`Ci vediamo… il primo novembre…`},coniglione:{dà:`scorta`,vinto:`CONIGLIO NASCOSTO`,dice:`Le ho nascoste così bene che ora hanno fame.`,due:`Fondente. Adesso si fa sul fondente!`,muore:`Chi… le cerca… adesso…`},bagnino:{dà:`crema`,vinto:`BAGNINO A MOLLO`,dice:`Sono passate tre ore da quando hai mangiato?`,due:`È mezzogiorno. Fuori dall’ombra!`,muore:`Bandiera… rossa…`}},qp=[`Il cerchio rosso a terra non è una decorazione.`,`Una parata al momento giusto spezza l’equilibrio del nemico.`,`Quando un nemico è in ginocchio, colpiscilo da davanti.`,`Le cariche di Rudolph finiscono male, se dietro di te c’è un muro.`,`L’onda del martello si evita saltando, o rotolandoci attraverso.`,`Il carbone resta dove cadi. Una volta sola.`,`La cioccolata calda si beve anche camminando.`,`Dal Calendario si raggiungono le altre feste. Nessuna sta bene.`,`Non tutti gli spaventapasseri sono finti.`,`La testa di Re Zucca torna sempre indietro. Meglio se addosso a lui.`],$=window.G={COSTO:Df,t:0,tv:0,stato:`carico`,nemici:[],mira:null,boss:null,stop:0,lentoT:0,lentoK:1,difficolta:1};$.opz={qualita:null,musica:.75,effetti:.9,vibra:!0,sens:1,inverti:!1,...Up(Hp+`-opzioni`,{})},$.ferma=e=>{$.stop=Rp($.stop,e)},$.lento=(e,t)=>{$.lentoK=e,$.lentoT=t},$.gettone=e=>$.nemici.filter(t=>t!==e&&t.vivo&&!t.boss&&t.attacco).length<2,$.passoSuono=(e,t)=>{let n=$.L.passo(e);$.suono.suona(n,{pos:e,vol:(n===`passoL`?.42:.32)*t})},$.ustiona=(e,t)=>{$.reliquie.includes(`lanterna`)&&e.vivo&&(e.arde=3.2,e.ardeD=t*(e.boss?.16:.26),$.suono.suona(`fuoco`,{pos:e.pos,vol:.4}))},$.reliquie=[],$.colpisci=(e,t,n,r,i,a)=>{let o=n>2||a;$.ferma(a?.2:.045+.018*n),a&&$.lento(.35,.35),$.suono.suona(o?`colpoG`:`colpo`,{pos:r,tono:e.boss?.85:1}),[`schiaccianoci`,`renna`,`spaventa`,`coniglio`].includes(e.tipo)&&$.suono.suona(`legno`,{pos:r,vol:.4}),$.camera.scossa(a?.5:.1+.07*n),$.comandi.scuoti(a?1:.25+.15*n,.4,a?260:90),e.subisci(t,n,r,i,a),a&&$.fx.scintille(r,40,[5,2.4,.7],9)},$.ucciso=e=>{let t=$.eroe,n=Math.round(e.premio*(e.boss?1:1+0*t.livello));t.carbone+=n,$.hud.piu(n),$.mira===e&&($.mira=null),e.boss&&Lm(e)};async function Jp(){let e=Pp(`#carico .barra i`),t=0,n=()=>{t++,e.style.transform=`scaleX(${Lp(1,t/78)})`};Pp(`#carico p`).textContent=qp[Math.random()*qp.length|0];let r=Pp(`#tela`);if($.comandi=new wu(r),$.suono=new id($),Object.assign($.suono.vol,{musica:$.opz.musica,effetti:$.opz.effetti}),$.comandi.vibra=$.opz.vibra,$.comandi.sens=$.opz.sens,$.comandi.inverti=$.opz.inverti,!$.opz.qualita){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`),n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``;$.opz.qualita=ku?`bassa`:/intel|mali|adreno|swiftshader|llvmpipe/i.test(n)?`media`:`alta`}let i=Qc[$.opz.qualita];$.resa=new $c(r,i);let a=$.scena=new Wt;await Gc(i.strati,n),$.L=hu.natale,$.mondo=new Ul(a,{...i},$.L),await $.mondo.crea(n),$.luci=gu(a,$.resa.r,i,$.L),$.neve=ul(a,i.campioni?2600:1500),$.fx=new cl(a),$.cerchi=new pl(a),$.camera=new sf($),$.hud=new ud($),$.menu=new dd($),Au($),$.magie=new Xf($),await $.magie.pronta(),$.eroi={};for(let e of[`valerio`,`ama`]){let t=await Zd(e,a,{presa:e===`ama`?.048:.055});t.lieve=al(t.intera,.012,t.intera.boundingBox.max.y*.8),$.eroi[e]=new Of($,e,t,await Yd(`spada`,a)),n()}$.eroe=$.eroi.valerio,await Promise.all([`elfo`,`schiaccianoci`,`pupazzo`,`renna`,`babbo`,`mimo`,`martello`].map(e=>Ic(e).then(n))),await Yp(),Zp(!1),$.eroi.valerio.pos.set(-1.35,K(-1.35,1),1),$.eroi.ama.pos.set(1.35,K(1.35,1),1),$.mondo.accendi($.mondo.falò[0]);for(let e of $.nemici)e.f.maglia.visible=!0;$.camera.c.position.set(0,1.5,7),$.camera.c.lookAt(0,1.2,0),Vm(0),await $.resa.r.compileAsync?.(a,$.camera.c).catch(()=>{});for(let e of $.nemici)e.mostra(!1);n(),$.suono.pronti(),$.salv=Up(Hp,null);let o=Pp(`#carico`);o.classList.add(`via`),setTimeout(()=>o.hidden=!0,1200),sessionStorage.getItem(`vai`)&&$.salv?(sessionStorage.removeItem(`vai`),mm($.salv)):em(),$.ultimoT=performance.now(),requestAnimationFrame(Hm)}async function Yp(){let e=$.L,t=$.mondo,n=$.neve.userData.u,r=(e,t)=>e.value.set(...t),i=e.neve;$.nemici=[],$.renna=$.babbo=null,$.zona=``,r(Wc.uNeveCol,i.obj),r(Wc.uBordoCol,e.bordo),Wc.uDensita.value=e.densita,r(n.uCol,i.col),n.uVel.value=i.vel,r(n.uVento,i.vento),$.fx.sbuffo=i.sbuffo,xm(0);for(let[t,n,r,i=0,a={}]of e.nemici){let e=await Yf($,t,{x:n,z:r,yaw:i,...a});e.maxHp0=e.maxHp,e.f.mat.userData.u.uBordo.value=.8,$.nemici.push(e),e.boss&&($[t]=e)}$.scritte=e.scritte.map(([e,n,r])=>(t.fuochi.metti(e,K(e,n)+.12,n,.5,[1.1,.42,.12],0),{x:e,z:n,t:r})),$.ogg=e.oggetti.map(([e,n,r,i,a,o])=>({id:e,x:n,z:r,y:K(n,r),nome:i,testo:a,f:o,luce:t.fuochi.metti(n,K(n,r)+.45,r,.62,[1.1,1.5,1.9],0),nucleo:t.fuochi.metti(n,K(n,r)+.45,r,.2,[3,3.4,3.8],0)})),$.persoL=t.fuochi.metti(0,-50,0,.7,[.5,1.9,.8],0,0),$.persoN=t.fuochi.metti(0,-50,0,.22,[1.6,3.6,2],0,0),e.id===`natale`?$.pagina=null:($.pagina={x:G.x,z:G.z},$.paginaL=[[.9,[2,1.4,.6]],[.26,[4,3.2,1.8]]].map(([e,n])=>t.fuochi.metti(G.x,G.y+.7,G.z,e,n,0,0))),t.accendi(t.falò[0])}async function Xp(e){let t=hu[e],n=Pp(`#passaggio`);n.innerHTML=`<h2>${t.nome}</h2><p>${t.entra||`La notte più lunga dell’anno.`}</p>`,n.className=`on`;let r=performance.now();await wm(1,.4),await Bp(.35),$.cambio=!0,$.magie.svuota(),$.boss=$.mira=$.riflettore=null,$.fase2T=null;for(let e of $.nemici)e.via();$.nemici=[],$.mondo.via();for(let e of Object.values($.eroi))e.f.maglia.visible=e.spada.visible=e===$.eroe;$.L=t;let i=$.scena;$.mondo=new Ul(i,{...Qc[$.opz.qualita],luci:$.mondo.q.luci},t),await $.mondo.crea(),_u($.luci,i,$.resa.r,t),await $.magie.carica(t.magie||[]),await Yp();for(let e of $.nemici)e.f.maglia.visible=!0;await $.resa.r.compileAsync?.(i,$.camera.c).catch(()=>{});for(let e of $.nemici)e.mostra(!1);await Bp(Rp(0,2.6-(performance.now()-r)/1e3)),n.className=``,$.cambio=!1}function Zp(e){Pp(`#hud`).hidden=!e}var Qp=()=>$.suono.avvia();for(let e of[`keydown`,`mousedown`,`touchstart`,`pointerup`])addEventListener(e,Qp);var $p=()=>$.stato===`titolo`?`<div class="copertina sfocata" style="background-image:url(${Nc(`texture/copertina.webp`)})"></div>`:``;function em(e){$.stato=`titolo`,Zp(!1),$.boss=null,$.mira=null,$.suono.musica(`titolo`),$.camera.regia={f:e=>({da:Q(Fp(e*.08)*1.2,1.7,8.2),a:Q(0,2.2,-8),fov:50})};let t=$.salv,n=[...t?[{t:`Continua`,nota:`${t.eroe===`ama`?`Ama`:`Valerio`}, livello ${t.liv.vigore+t.liv.tempra+t.liv.forza-2} · ${tm(t)}`+(t.ng?` · partita+ ${t.ng}`:``),f:()=>{$.menu.chiudi(),mm($.salv)}}]:[],{t:`Nuova partita`,f:()=>t?im():am()},{t:`Calendario`,nota:`Le altre feste. Nessuna sta bene.`,f:()=>nm(()=>em(r-3))},{t:`Comandi`,f:()=>cm(()=>em(r-2))},{t:`Opzioni`,f:()=>lm(()=>em(r-1))}],r=n.length;$.menu.apri(`<div class="copertina" style="background-image:url(${Nc(`texture/copertina.webp`)})"></div><div class="ombra"></div><div class="colonna"><h1>Vischio<br>Nero</h1><p class="prova">Versione di prova</p><div data-voci></div><p data-nota></p></div>`,n,{classe:`titolo`,i:e??0})}var tm=e=>{let t=hu[e.dove||`natale`];return t.luoghi[(t.id===`natale`?e.ultimo:e.luoghi?.[t.id]?.ultimo)||0]};function nm(e){let t=$.salv,n=t?.boss||{},r=[`zucche`,`natale`,`uova`,`lido`].map(e=>hu[e]),i=$.stato!==`titolo`&&$.L.id;$.menu.apri(($p()||`<div class="velo"></div>`)+`<h2 class="domanda">Calendario</h2><div class="fogli">${r.map(e=>`<div class="${n[e.boss]?`fatto`:``}"><b>${e.mese}</b><strong>${e.giorno}</strong><h3>${e.nome}</h3><p>${e.capo}</p><em>${n[e.boss]?Kp[e.boss]?Gp[Kp[e.boss].dà][0]:`Sconfitto`:e.id===`natale`?`La storia`:`Livello `+e.cons+` o più`}</em>${i===e.id?`<i>Sei qui</i>`:``}</div>`).join(``)}</div>`,r.map(e=>({t:``,f:()=>{if($.menu.chiudi(),$.stato===`titolo`){if(!t)return am(e.id);mm(t,null,e.id)}else e.id===$.L.id?$.perSiede?Dm():$.stato=`gioco`:rm(e.id)}})),{classe:`calendario`,sposta:!0,indietro:e,i:Rp(0,r.findIndex(e=>e.id===(i||(t?`zucche`:`natale`)))),su:e=>document.querySelectorAll(`.fogli>div`).forEach((t,n)=>{t.classList.toggle(`su`,e===n),t.onmousemove=()=>{$.menu.i!==n&&($.menu.i=n,$.menu.disegna())},t.onclick=()=>{$.menu.i=n,$.menu.scegli()}})})}async function rm(e){let t=$.eroe;dm(),$.stato=`regia`,$.comandi.gioco=!1,$.suono.musica(null,{dis:.6}),$.suono.suona(`campana`,{vol:.6}),t.bloccato=!0,await Xp(e),$.camera.regia=null,$.perSiede=null,t.bloccato=!1,t.clip=null,fm($.salv),gm(),_m(),Cm(),e===`natale`&&hm(),$.stato=`gioco`,$.comandi.gioco=!0,Zp(!0),dm(),$.suono.musica($.L.musica),await Bp(.2),wm(0,.8),e===`natale`&&$.morti.babbo&&Rm()}function im(){$.menu.apri($p()+`<div class="pannello stretto"><h2>Ricominciare?</h2><p>La partita salvata verrà sostituita.</p><div data-voci></div></div>`,[{t:`No, torna indietro`,f:()=>em(1)},{t:`Sì, ricomincia`,f:()=>am()}],{indietro:()=>em(1)})}function am(e){e=typeof e==`string`?e:void 0,$.stato=`scelta`,$.riflettore||=$.mondo.luce(.2,K(0,3)+2.7,4.4,[1,.78,.5],13,9,0);let t=[[`valerio`,`Valerio`,`Picchia più forte`,[1,.82,.95]],[`ama`,`Ama`,`Più svelta, si stanca meno`,[.86,1,.84]]];$.camera.regia={f:e=>({da:Q(Fp(e*.3)*.25,K(0,1)+1.25,6.3),a:Q(0,K(0,1)+.5,0),fov:42})};let n=e=>[`Vita`,`Resistenza`,`Danno`].map((t,n)=>`<li>${t}<i><i style="transform:scaleX(${e[n]})"></i></i></li>`).join(``);$.menu.apri(`<h2 class="domanda">Chi va a prendere ${hu[e||`natale`].capo.replace(/^Il /,`il `)}?</h2><div class="nomi">${t.map(([,e,t,r])=>`<div><h3>${e}</h3><p>${t}</p><ul>${n(r)}</ul></div>`).join(``)}</div>`,t.map(([t])=>({t:``,f:()=>{$.menu.chiudi(),$.salv=null,mm(null,t,e)}})),{classe:`scelta`,sposta:!0,indietro:()=>em(+!!$.salv),su:e=>{document.querySelectorAll(`.nomi>div`).forEach((t,n)=>{t.className=e===n?`su`:``,t.onmousemove=()=>{$.menu.i!==n&&($.menu.i=n,$.menu.disegna())},t.onclick=()=>{$.menu.i=n,$.menu.scegli()}});let n=$.eroi[t[e][0]];$.sceltaE!==n&&($.sceltaE=n,n.gioca(Y.inchino,{f:.25})),$.riflettore.x=e?1.3:-1.1}})}var om=[[`W A S D`,`Muoviti`],[`MOUSE`,`Guarda`],[`MOUSE SX`,`Attacco leggero`],[`F`,`Attacco pesante, tieni per caricare`],[`SPAZIO`,`Schiva, tieni per correre`],[`C`,`Salta`],[`MOUSE DX`,`Para, al momento giusto respinge`],[`Q`,`Aggancia il nemico`],[`R`,`Bevi la cioccolata`],[`E`,`Interagisci`],[`ESC`,`Pausa`]];function sm(){let e=$.hud.nomi(),t=e.x===`A`,n=t?[166,150]:[196,214],r=[[150,60,-6,40,e.l1,`Para, al momento giusto respinge`,`sx`],[...n,-6,t?150:240,`Leva sinistra`,`Muoviti`,`sx`],[356,96,356,6,e.pausa,`Pausa`,`ce`],[382,150,262,300,e.q,`Bevi la cioccolata`,`ce`],[422,26,566,10,e.r2,`Attacco pesante, tieni per caricare`,``],[422,56,566,68,e.r1,`Attacco leggero`,``],[446,150,566,126,e.o,`Schiva, tieni per correre`,``],[414,182,566,184,e.x,`Salta e interagisci`,``],[364,214,566,242,`Leva destra`,`Guarda`,``],[364,214,566,300,e.r3,`Aggancia il nemico`,``]];return`<svg class="pad" viewBox="-330 -42 1220 396" aria-label="Controller"><path class="corpo" d="M142 66C176 48 214 62 280 62s104-14 138 4c44 22 78 158 74 218-3 42-48 48-74 14-20-28-36-46-66-46H208c-30 0-46 18-66 46-26 34-71 28-74-14-4-60 30-196 74-218z"/><path class="dorso" d="M112 62q6-22 38-24h26q12 2 14 20M448 62q-6-22-38-24h-26q-12 2-14 20M124 36q4-20 28-22h18q10 1 12 16M436 36q-4-20-28-22h-18q-10 1-12 16"/>
   ${r.map(e=>`<path class="filo" d="M${e[0]} ${e[1]}L${e[2]} ${e[3]}"/>`).join(``)}
   <circle class="leva" cx="${n[0]}" cy="${n[1]}" r="25"/><circle class="leva" cx="364" cy="214" r="25"/><path class="croce" d="${t?`M187 196h18v18h18v18h-18v18h-18v-18h-18v-18h18z`:`M137 122h18v18h18v18h-18v18h-18v-18h-18v-18h18z`}"/>${[[`t`,414,118],[`x`,414,182],[`q`,382,150],[`o`,446,150]].map(([t,n,r])=>`<circle class="tondo" cx="${n}" cy="${r}" r="15"/><text class="seg" x="${n}" y="${r+6}">${e[t]}</text>`).join(``)}<rect class="tondo" x="349" y="88" width="14" height="16" rx="5"/><rect class="tondo" x="197" y="88" width="14" height="16" rx="5"/>${r.map(([,,e,t,n,r,i])=>{let a=e+({sx:-10,ce:0}[i]??10),o=i===`ce`?t<50?t-26:t+18:t-1;return`<text x="${a}" y="${o}" class="eti ${i}">${r}</text><text x="${a}" y="${o+19}" class="tas ${i}">${n}</text>`}).join(``)}</svg>`}function cm(e){let t=$.comandi.pad,n=$.comandi.tocco?Ou:om;$.menu.apri($p()+`<div class="pannello largo"><h2>Comandi</h2>${t?sm():`<div class="tasti">${n.map(([e,t])=>`<div><span>${t}</span><kbd>${e}</kbd></div>`).join(``)}</div>`}</div>`,[{t:``,f:e}],{indietro:e})}function lm(e){let t=$.opz,n=()=>{Wp(Hp+`-opzioni`,t),Object.assign($.suono.vol,{musica:t.musica,effetti:t.effetti}),$.suono.volumi(),$.comandi.vibra=t.vibra,$.comandi.sens=t.sens,$.comandi.inverti=t.inverti},r=e=>Math.round(e*100)+`%`,i=(e,i,a,o)=>{let s=r=>{t[e]=+Lp(a,Rp(i,Math.round(r/o)*o)).toFixed(2),n()};return{sin:()=>s(t[e]-o),des:()=>s(t[e]+o),metti:e=>s(i+(a-i)*e),v:()=>(t[e]-i)/(a-i),d:()=>r(t[e])}},a=e=>{let r=()=>{t[e]=!t[e],n(),e===`vibra`&&t[e]&&$.comandi.scuoti(.7,.5,220)};return{f:r,sin:r,des:r,d:()=>t[e]?`Sì`:`No`}},o=[`bassa`,`media`,`alta`],s=e=>()=>{t.qualita=o[(o.indexOf(t.qualita)+e+3)%3],n();let r=Qc[t.qualita];$.resa.qualita({...r,luci:$.mondo.q.luci}),$.mondo.q.pieno=r.pieno},c=()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch?.(()=>{$.menu.notaEl&&($.menu.notaEl.textContent=`Il browser lo permette solo da tastiera o mouse: premi F11.`)});$.menu.apri($p()+`<div class="pannello"><h2>Opzioni</h2><div data-voci></div><p data-nota></p></div>`,[{t:`Grafica`,nota:`Se il gioco rallenta, scegli Bassa.`,d:()=>t.qualita[0].toUpperCase()+t.qualita.slice(1),f:s(1),des:s(1),sin:s(-1)},{t:`Schermo intero`,d:()=>document.fullscreenElement?`Sì`:`No`,f:c,des:c,sin:c},{t:`Musica`,...i(`musica`,0,1,.05)},{t:`Effetti`,...i(`effetti`,0,1,.05)},{t:`Vibrazione`,nota:`Solo con il controller.`,...a(`vibra`)},{t:`Velocità della visuale`,...i(`sens`,.4,2,.1)},{t:`Inverti su e giù`,nota:`Vale per la leva destra e per il mouse.`,...a(`inverti`)}],{indietro:e})}document.addEventListener(`fullscreenchange`,()=>$.menu?.aperto&&$.menu.disegna());function um(e=0){if($.morti?.babbo&&$.L.id===`natale`)return;$.stato=`pausa`,$.comandi.gioco=!1;let t=$.eroe,n=()=>{$.menu.chiudi(),$.stato=`gioco`,$.comandi.gioco=!0},r=(e,t)=>`<div><dt>${e}</dt><dd>${t}</dd></div>`;$.menu.apri(`<div class="lato"><h2>Pausa</h2><div data-voci></div><p data-nota></p></div><dl class="scheda"><h3>${t.nome===`ama`?`Ama`:`Valerio`}</h3>${r(`Livello`,t.livello)+r(`Vita`,Math.ceil(t.hp)+` / `+t.maxHp)+r(`Resistenza`,t.maxSt)+r(`Danno`,Math.round(t.danno))+r(`Cioccolata`,t.tazze+` / `+t.maxTazze)+r(`Carbone`,t.carbone.toLocaleString(`it`))}${$.reliquie.map(e=>`<p class="reliquia"><b>${Gp[e][0]}</b>${Gp[e][1]}</p>`).join(``)}</dl>`,[{t:`Riprendi`,f:n},{t:`Comandi`,f:()=>cm(()=>um(1))},{t:`Opzioni`,f:()=>lm(()=>um(2))},{t:`Torna al titolo`,nota:$.boss?`Lo scontro ricomincerà da capo.`:`La partita viene salvata: riparti dall’ultimo falò.`,f:()=>{dm(),location.reload()}}],{classe:`falo`,indietro:n,chiude:n,i:e})}function dm(){let e=$.eroe;if(!e||$.stato===`titolo`||$.stato===`scelta`)return;let t=$.salv,n={falò:$.mondo.falò.map(e=>e.acceso),ultimo:$.ultimo},r=$.L.id===`natale`;Wp(Hp,$.salv={eroe:e.nome,liv:e.liv,carbone:e.carbone,maxTazze:e.maxTazze,lama:e.lama,...r?n:{falò:t?.falò||[!0],ultimo:t?.ultimo||0},luoghi:{...t?.luoghi,...r?{}:{[$.L.id]:n}},dove:$.L.id,presi:$.presi,boss:$.morti,ng:$.ng,perso:$.perso,reliquie:$.reliquie})}function fm(e){let t=$.mondo,n=$.L.id===`natale`?e:e?.luoghi?.[$.L.id];$.ultimo=n?.ultimo||0,n?.falò?.forEach((e,n)=>e&&t.falò[n]&&t.accendi(t.falò[n]));for(let e of $.nemici)e.maxHp=e.maxHp0*(1+.45*$.ng),e.hp=e.maxHp;for(let e of $.ogg)if($.presi.includes(e.id))for(let n of[e.luce,e.nucleo])t.fuochi.forza(n,0)}var pm=()=>$.pagina&&$.paginaL.forEach(e=>$.mondo.fuochi.forza(e,+!!$.morti[$.L.boss]));async function mm(e,t,n=e?.dove||`natale`){$.eroe=$.eroi[e?.eroe||t],$.amico=$.eroi[$.eroe.nome===`ama`?`valerio`:`ama`],n!==$.L.id&&($.stato=`regia`,$.suono.musica(null,{dis:.8}),await Xp(n),wm(0,.8));let r=$.eroe;$.mondo;let i=n===`natale`;$.presi=e?.presi||[],$.morti=e?.boss||{},$.reliquie=e?.reliquie||[],$.ng=e?.ng||0,$.difficolta=1+.35*$.ng,$.perso=e?.perso||null,e&&(Object.assign(r.liv,e.liv),r.carbone=e.carbone,r.maxTazze=e.maxTazze,r.lama=e.lama),fm(e),r.ricalcola();let a=()=>$.hud.avviso($.hud.tasto(`r3`)+`aggancia · `+$.hud.tasto(`o`)+`schiva · `+$.hud.tasto(`l1`)+`para`,6e3);$.camera.regia=null,gm(),_m(),Cm(),Zp(!0),$.stato=`gioco`,$.comandi.gioco=!0,$.zona=``,$.suono.musica($.L.musica),$.hud.cb=r.carbone,dm(),e||(i&&$.hud.messaggio(`Babbo Natale ha smesso di portare doni. Ora li riprende.<br>E si è preso anche `+($.amico.nome===`ama`?`Ama`:`Valerio`)+`.`,7e3),setTimeout(a,i?8200:5200)),$.riflettore&&($.riflettore.k=0),i&&(hm(),$.morti.babbo&&setTimeout(Rm,300))}function hm(){let e=$.amico,t=$.mondo,n=t.globo;e.clip=null,e.libera=e.bloccato=!1,e.pos.set(n.x+.5,n.y+.3,n.z+.9),t.luceG||=t.luce(n.x+1.2,n.y+2.2,n.z+2,[1,.72,.42],60,9,0),e.yaw=.55,e.f.mat.userData.u.uBordo.value=1.4}function gm(){let e=$.mondo.falò[$.ultimo],t=$.eroe;t.pos.set(e.x+1.5,K(e.x+1.5,e.z+.6),e.z+.6),t.yaw=Math.PI,t.vel.set(0,0,0),t.man.reset(),$.camera.dietro()}function _m(){let e=$.eroe,t=$.mondo;e.hp=e.maxHp,e.st=e.maxSt,e.tazze=e.maxTazze,e.vivo=!0,e.clip=null,e.inv=0,e.cura=0,e.risorto=!1,$.boss=null,$.mira=null,t.blocco=null,$.magie.svuota(),$.fase2T=null;for(let e of $.nemici)e.fuori=!1,e.boss&&$.morti[e.tipo]?(e.vivo=!1,e.mostra(!1),e.mortoT=99):e.torna();for(let e of $.nemici)e.vivo&&e.muoviti(.001);if($.babbo&&!$.morti.babbo){let e=$.babbo;e.pos.set(0,G.y+1.45,-258.7),e.libera=!0,e.gioca(X.trono,{f:0}),e.vc=0}$.renna&&(t.porte.cortile.on=t.porte.uscita.on=!$.morti.renna),t.porte.arena.on=!$.morti[$.L.boss],pm(),t.uCrepe.value=0,t.uCielo.rosso.value=0,xm(0),$.resa.u.grigio.value=0,vm(0)}var vm=e=>{for(let t of $.mondo.bracieri)t.k0??=t.k,t.k=t.k0*(1+.85*e),t.fi?.forEach(t=>$.mondo.fuochi.forza(t,1+.7*e))},ym=new V,bm=new V;function xm(e){let t=$.L.neb;Wc.uNebbia.value.lerpColors(ym.set(t[0]),bm.set(t[2]),e),Wc.uNebbiaLuna.value.lerpColors(ym.set(t[1]),bm.set(t[3]),e),$.luci.l.color.set($.L.luce.sole).lerp(bm.set(`#ff9a78`),e*.75),$.resa.u.caldo.value=e*($.L.cielo.mare===void 0?.8:.4)}$.morto=async()=>{let e=$.eroe,t=$.boss;if($.stato=`morto`,$.mira=null,$.suono.suona(`morte`,{vol:1.2,tono:.7}),$.suono.musica(null,{dis:1.5}),$.comandi.scuoti(1,1,500),t&&t===$.babbo&&setTimeout(()=>Tm(`vinci`,`Buon Natale.`),900),$.lento(.3,1.2),await Bp(1.1),$.hud.grande(`SEI MORTO`,`morto`),await Bp(3.6),await wm(1,.8),e.carbone>0){let n={x:e.pos.x,z:e.pos.z};t&&t===$.renna?n={x:0,z:-150.5}:t&&(n={x:0,z:$.mondo.porte.arena.z+2.2}),$.perso={...n,n:e.carbone,dove:$.L.id},e.carbone=0,$.hud.cb=0}_m(),gm(),Cm(),dm(),$.stato=`gioco`,$.suono.musica($.L.musica),await Bp(.35),wm(0,.9)};var Sm=()=>$.perso&&($.perso.dove||`natale`)===$.L.id?$.perso:null;function Cm(){let e=Sm(),t=$.mondo.fuochi,n=e?K(e.x,e.z)+.5:-50;t.sposta($.persoL,e?.x||0,n,e?.z||0),t.sposta($.persoN,e?.x||0,n,e?.z||0),t.forza($.persoL,+!!e),t.forza($.persoN,+!!e)}function wm(e,t){let n=$.resa.u.buio,r=n.value,i=performance.now();return new Promise(a=>{let o=()=>{let s=Lp(1,(performance.now()-i)/1e3/t);n.value=r+(e-r)*s,s<1?requestAnimationFrame(o):a()};o()})}function Tm(e,t){e&&$.suono.voce(e),t&&$.hud.messaggio(`«`+t+`»`,4200)}function Em(e){Pp(`#grande`).className=``;let t=$.eroe;$.ultimo=e.i,$.stato=`falò`,$.comandi.gioco=!1,t.bloccato=!0;let n=q(t.pos,e);_m(),t.yaw=n,t.vel.set(0,0,0),t.gioca(Y.siede,{f:.2}),$.perSiede=e,dm();let r=Q(e.x,e.y+.7,e.z),i=n+2.2;$.camera.regia={f:n=>({da:Q(e.x+Fp(i+n*.03)*3.4+1.2,e.y+1.35,e.z+Ip(i+n*.03)*3.4),a:Q((e.x+t.pos.x)/2-.9,r.y,(e.z+t.pos.z)/2),fov:42})},Om()}var Dm=()=>{let e=$.eroe;$.menu.chiudi(),$.camera.regia=null,$.camera.dietro(),$.stato=`gioco`,$.comandi.gioco=!0,$.perSiede=null,e.bloccato=!1,e.smetti(.4),dm()};function Om(e=0){let t=$.perSiede,n=Dm;$.menu.apri(`<div class="lato"><h2>${$.L.luoghi[t.i]}</h2><div data-voci></div><p data-nota></p></div>`,[{t:`Rialzati`,f:n},{t:`Potenzia`,nota:`Spendi il carbone per diventare più forte.`,f:()=>km()},{t:`Viaggia`,nota:`Verso un altro falò già acceso.`,no:()=>$.mondo.falò.filter(e=>e.acceso).length<2,f:jm},{t:`Calendario`,nota:`Le altre feste. Nessuna sta bene.`,f:()=>nm(()=>Om(3))}],{classe:`falo`,indietro:n,i:e})}function km(e=0){let t=$.eroe,n=()=>Rp(0,r()-t.carbone),r=()=>Df(t.livello),i=e=>()=>{t.carbone-=r(),t.liv[e]++,t.ricalcola(),t.hp=t.maxHp,t.st=t.maxSt,$.suono.suona(`livello`),$.fx.braci(Q(t.pos.x,t.pos.y+.4,t.pos.z),40,.6,[3,1.8,.5]),dm(),km([`vigore`,`tempra`,`forza`].indexOf(e))},a=(e,a,o)=>({t:`${a} ${t.liv[e]}`,d:o,no:()=>t.carbone<r(),nota:()=>n()?`Ti mancano ${n().toLocaleString(`it`)} di carbone.`:Am[e],f:i(e)});$.menu.apri(`<div class="lato"><h2>Livello ${t.livello}</h2><div class="conto"><div><b>${r().toLocaleString(`it`)}</b>per salire</div><div class="${n()?`poco`:``}"><b>${t.carbone.toLocaleString(`it`)}</b>in tasca</div></div><div data-voci></div><p data-nota></p></div>`,[a(`vigore`,`Vigore`,()=>`vita ${t.maxHp} › ${t.maxHp+16}`),a(`tempra`,`Tempra`,()=>`resistenza ${t.maxSt} › ${t.maxSt+9}`),a(`forza`,`Forza`,()=>`danno ${Math.round(t.danno)} › ${Math.round(t.danno/(1+(t.liv.forza-1)*.12)*(1+t.liv.forza*.12))}`),{t:`Indietro`,f:()=>Om(1)}],{classe:`falo`,indietro:()=>Om(1),i:e})}var Am={vigore:`Reggi più colpi.`,tempra:`Attacchi, schivi e pari più a lungo.`,forza:`Fai più male.`};function jm(){let e=$.mondo.falò.filter(e=>e.acceso&&e!==$.perSiede);$.menu.apri(`<div class="lato"><h2>Viaggia</h2><div data-voci></div></div>`,[...e.map(e=>({t:$.L.luoghi[e.i],f:async()=>{$.menu.chiudi(),$.perSiede=null,await wm(1,.5);let t=$.eroe;$.ultimo=e.i,$.camera.regia=null,t.bloccato=!1,t.clip=null,gm(),_m(),$.stato=`gioco`,$.comandi.gioco=!0,dm(),await Bp(.2),wm(0,.6)}})),{t:`Indietro`,f:()=>Om(2)}],{classe:`falo`,indietro:()=>Om(2)})}function Mm(){let e=$.eroe,t=e.pos;if($.boss)return null;let n=$.mondo;for(let r of $.ogg)if(!$.presi.includes(r.id)&&qd(r,t)<1.4)return[`Raccogli`,()=>{$.presi.push(r.id),r.f(e);for(let e of[r.luce,r.nucleo])n.fuochi.forza(e,0);$.suono.suona(`raccolta`),$.fx.braci(Q(r.x,r.y+.4,r.z),24,.3,[1,2,3]),$.hud.avviso(`<b>${r.nome}</b><br>${r.testo}`,3800),dm()}];if(Sm()&&qd($.perso,t)<1.5)return[`Riprendi il carbone`,()=>{e.carbone+=$.perso.n,$.hud.piu($.perso.n),$.suono.suona(`raccolta`),$.fx.braci(Q(t.x,t.y+.6,t.z),40,.6,[.6,2.6,1]),$.perso=null,Cm(),dm()}];for(let r of n.falò)if(qd(r,t)<2.2)return r.acceso?[`Riposa`,()=>{$.nemici.some(e=>e.vivo&&e.sveglio&&qd(e.pos,t)<14)?$.hud.avviso(`Non puoi riposare: ci sono nemici vicini`):Em(r)}]:[`Accendi il falò`,()=>{e.bloccato=!0,e.vel.set(0,0,0),e.yaw=q(t,r),e.inv=Rp(e.inv,2),e.gioca(Y.accende,{f:.15}),setTimeout(()=>{n.accendi(r),$.suono.suona(`accende`),$.fx.braci(Q(r.x,r.y+.3,r.z),60,.5),$.camera.scossa(.15),$.ultimo=r.i,$.hud.grande(`FALÒ ACCESO`,`vinto`),dm()},900),setTimeout(()=>{e.bloccato=!1},1700)}];for(let e of $.nemici)if(e.tipo===`mimo`&&e.vivo&&!e.sveglio&&qd(e.pos,t)<2)return[`Apri il regalo`,()=>e.apri()];if($.renna&&!$.morti.renna&&zp(t.z+152.4)<1.6&&zp(t.x)<3)return[`Attraversa la nebbia`,()=>Nm(`renna`)];{let e=n.porte.arena,r=$.L.boss;if(!$.morti[r]&&zp(t.z-e.z-.8)<1.7&&zp(t.x)<e.w)return[`Attraversa la nebbia`,()=>Nm(r)]}if($.pagina&&!n.blocco&&$.morti[$.L.boss]&&qd($.pagina,t)<1.7)return[`Gira la pagina`,()=>{e.vel.set(0,0,0),$.stato=`falò`,$.comandi.gioco=!1,nm(()=>{$.menu.chiudi(),$.stato=`gioco`,$.comandi.gioco=!0})}];for(let e of $.scritte)if(qd(e,t)<1.3)return[`Leggi`,()=>$.hud.messaggio(e.t,4200)];return null}async function Nm(e){let t=$.eroe,n=$.mondo,r=$[e];$.stato=`regia`,t.bloccato=!0,t.vel.set(0,0,0),$.suono.suona(`nebbia`),$.suono.musica(null,{dis:1}),await wm(1,.45),$.magie.svuota();let i=e===`renna`?-160.4:G.z+G.r-(e===`babbo`?6.3:3.4);for(let e of $.nemici)e.boss||(e.fuori=!0,e.mostra(!1));t.pos.set(0,K(0,i),i),t.yaw=Math.PI,t.clip=null,t.man.reset(),$.camera.dietro(),n.blocco=e===`renna`?Cl:G,document.body.classList.add(`nascosto`);let a=!1,o=()=>{a||(a=!0,$.camera.regia=null,$.salta=null,$.camera.dietro(),document.body.classList.remove(`nascosto`),$.boss=r,r.sveglio=!0,r.pausa=.7,r.smetti(.3),t.bloccato=!1,$.stato=`gioco`,$.mira=r,$.suono.musica(e,{dis:.6}))};if(e===`renna`){r.torna(),r.yaw=Math.PI*.85;let e=r.pos.y;$.luogoT=0,$.camera.regia={f:t=>(t>1.5&&!r.q1&&(r.q1=1,r.yaw=0,r.gioca(bf.ruggisce,{f:.35})),t>2.4&&!r.q2&&(r.q2=1,$.suono.suona(`ruggitoR`,{vol:1.3}),$.camera.scossa(.8),$.comandi.scuoti(.8,.8,600)),t<1.7?{da:Q(-4.2+t*.5,e+.7,-172.2),a:Q(0,e+1.7,-176),fov:44}:{da:Q(.9-.12*t,e+1.5,-170.6-.25*t),a:Q(0,e+2.3,-176),fov:40}),poi:o},r.q1=r.q2=0,Pm(4.4,o),wm(0,.5)}else if(Kp[e]){r.torna();let t=G.y,n=r.pos.z,i=r.alto,a=0;r.yaw=0,$.camera.regia={f:o=>(o>1.5&&a<1&&(a=1,Tm(null,Kp[e].dice)),o>4.4&&a<2&&(a=2,r.gioca(r.urlo,{f:.3})),o>5.35&&a<3&&(a=3,r.grido(),$.camera.scossa(.9),$.resa.u.onda.value=.7,$.comandi.scuoti(1,.8,600)),o<1.5?{da:Q(-3.4+o*.9,t+.7,n+9.4-o*.5),a:Q(0,t+i*.5,n),fov:48}:o<4.3?{da:Q(1.5-.1*o,t+i*.8,n+3.9),a:Q(0,t+i*.83,n),fov:40}:{da:Q(-.8,t+1.1,n+8.2+(o-4.3)*.5),a:Q(0,t+i*.6,n),fov:48}),poi:o},Pm(6.9,o),wm(0,.6)}else{let e=r,t=G.y;e.vivo=!0,e.pos.set(0,t+1.45,-258.7),e.yaw=0,e.libera=!0,e.gioca(X.trono,{f:0}),e.vc=0;let n=0;$.camera.regia={f:r=>{if(r>3.1&&n<1&&(n=1,e.vc=.75),r>4.4&&n<2&&(n=2,Tm(`intro`,`Un altro nome… sulla lista dei cattivi.`)),r>8.2&&n<3&&(n=3,e.gioca(X.ruggito,{f:.3}),e.eventi.sch=!0),r>9.05&&n<4&&(n=4,$.suono.voce(`hohoho`),$.camera.scossa(1),$.resa.u.onda.value=.8,$.comandi.scuoti(1,1,900)),r>11.2&&n<5&&(n=5,e.gioca(X.salto,{f:.25}),e.eventi.sch=!0,e.finto=!0),n>=5){let r=Lp(1,Rp(0,(e.t-.78)/.8));if(e.pos.z=-258.7+20*r,e.pos.y=t+1.45*(1-r)+(r>0&&r<1?Fp(Math.PI*r)*4.2:0),r>=1&&n<6){n=6,e.libera=!1,e.finto=!1,e.pos.y=t;let r=Q(0,t,-234.4);$.suono.suona(`schianto`,{vol:1.3}),$.camera.scossa(1.2),$.fx.neve(r,60,8,.35),$.cerchi.onda(r.x,t,r.z,9,.6),$.comandi.scuoti(1,.6,350)}}return r<4.2?{da:Q(3.6-r*.5,t+1.2+r*.25,-236-r*2.6),a:Q(0,t+4.2,-258),fov:46}:r<8.1?{da:Q(-1.7+r*.12,t+4.4,-252.3),a:Q(0,t+5,-258),fov:38}:r<11.2?{da:Q(0,t+2.4,-248.6+(r-8)*.35),a:Q(0,t+5.3,-258),fov:44}:{da:Q(2.8,t+1.7,-217.5),a:Q(0,t+3,-240),fov:52}},poi:o},Pm(13.4,()=>{e.libera=!1,e.finto=!1,e.pos.set(0,t,-238.7),e.yaw=0,o()}),wm(0,.9)}}function Pm(e,t){let n=$.camera.regia,r=n.f;n.f=t=>{let n=r(t);return t>=e&&(n.fine=!0),n},n.poi=t,$.salta=t}$.fase2=e=>{if($.mondo,$.fase2B=e,Kp[e.tipo]){$.fase2T=0;let t=$.suono.brano?.s;t&&(t.playbackRate.value=1.08),setTimeout(()=>Tm(null,Kp[e.tipo].due),1200)}else $.suono.musica(`babbo2`,{dis:.8}),$.fase2T=0,setTimeout(()=>Tm(`fase2`,`Allora niente carbone. Solo cenere!`),2100)};function Fm(e){if($.fase2T===null||$.fase2T===void 0||!$.fase2B.vivo)return;let t=$.fase2T;$.fase2T+=e;let n=Vp(1.2,4.5,$.fase2T),r=$.mondo;if(t<5&&(r.uCrepe.value=n,r.uCielo.rosso.value=n,xm(n),vm(n)),$.pioggiaT=($.pioggiaT??9)-e,$.fase2T<1&&($.pioggiaT=8),$.pioggiaT<=0&&$.stato===`gioco`){$.pioggiaT=13+Math.random()*4;let e=$.eroe;for(let t=0;t<8;t++)$.magie.fra(t*.42,()=>{let n=Math.random()*6.28,r=t%2?0:2+Math.random()*4.5,i=e.pos.x+Ip(n)*r+(t%2?e.vel.x*.7:0),a=e.pos.z+Fp(n)*r+(t%2?e.vel.z*.7:0),o=Math.hypot(i-G.x,a-G.z),s=G.r-1.8;o>s&&(i=G.x+(i-G.x)*s/o,a=G.z+(a-G.z)*s/o),$.L.piove?$.L.piove($.magie,i,a):$.magie.pallina(i,a)})}}async function Im(e){let t=$.mondo,n=Kp[e.tipo],r=n.dà,i=!$.reliquie.includes(r),a=$.L;$.fase2T=null,i&&$.reliquie.push(r),dm(),setTimeout(()=>Tm(null,n.muore),900),await Bp(3.6),$.hud.grande(n.vinto,`vinto`),$.suono.suona(`campana`);let o=$.tv,s=t.uCielo.rosso.value,c=()=>{if($.mondo!==t)return;let e=s*(1-Lp(1,($.tv-o)/4));t.uCrepe.value=t.uCielo.rosso.value=e,xm(e),vm(e),e>0&&requestAnimationFrame(c)};if(c(),await Bp(5),$.L===a&&$.eroe.vivo){t.blocco=null,t.porte.arena.on=!1;for(let e of $.nemici)e.fuori&&(e.fuori=!1,e.vivo&&e.torna());pm(),i&&($.suono.suona(`livello`),$.hud.avviso(`<b>${Gp[r][0]}</b><br>${Gp[r][1]}`,7e3)),$.stato===`gioco`&&$.suono.musica(a.musica)}}async function Lm(e){let t=$.mondo;if($.morti[e.tipo]=!0,$.eroe.inv=Math.max($.eroe.inv,4),$.lento(.22,1.6),$.suono.musica(null,{dis:2.5}),$.magie.svuota(),$.comandi.scuoti(1,1,700),setTimeout(()=>{$.boss=null},1500),e.tipo===`renna`){dm(),await Bp(2.6),$.hud.grande(`NASO SPENTO`,`vinto`),$.suono.suona(`campana`),t.blocco=null;for(let e of $.nemici)e.fuori&&(e.fuori=!1,e.vivo&&e.torna());t.porte.cortile.on=t.porte.uscita.on=!1,await Bp(5),$.stato===`gioco`&&$.suono.musica(`esplora`);return}if(Kp[e.tipo])return Im(e);$.eroe.inv=99,$.fase2T=null;{let t=e.pos,n=$.eroe,r=q(t,n.pos),i=r+.6;for(let e of[.6,-.6,1.1,-1.1,1.7,-1.7,2.4,-2.4,3.1])if(Math.hypot(t.x+Fp(r+e)*11-G.x,t.z+Ip(r+e)*11-G.z)<19){i=r+e;break}let a=$.camera.c.position.clone();setTimeout(()=>{$.stato===`gioco`&&($.camera.regia={f:e=>{let n=Vp(0,2.2,e),r=9.5+e*.12;return{da:a.clone().lerp(Q(t.x+Fp(i+e*.02)*r,G.y+3.1,t.z+Ip(i+e*.02)*r),n),a:Q(t.x,G.y+1.5+1.9*n,t.z),fov:50}}})},900)}setTimeout(()=>Tm(`muore`,`La slitta… era già carica…`),1500),await Bp(5.4),$.suono.suona(`campana`),$.hud.grande(`BABBO NATALE ABBATTUTO`,`vinto`);let n=$.tv,r=()=>{let e=1-Lp(1,($.tv-n)/5);t.uCrepe.value=e,t.uCielo.rosso.value=e,xm(e),e>0&&requestAnimationFrame(r)};r(),await Bp(5.6),Rm()}async function Rm(){let e=$.eroe,t=$.amico,n=$.mondo,r=n.globo;$.stato=`regia`,$.mira=null,e.bloccato=!0,e.vel.set(0,0,0),document.body.classList.add(`nascosto`),await wm(1,.7),$.suono.musica(`fine`),e.pos.set(-13.5,G.y,-243),e.yaw=q(e.pos,r),e.clip=null,e.man.reset(),t.yaw=q(r,e.pos),t.man.reset(),$.camera.regia={f:e=>({da:Q(-8.4+e*.06,G.y+2.7,-239.4),a:Q(-16.6,G.y+2,-250),fov:41})},await wm(0,.9),await Bp(1.6),n.vetro.visible=!1,$.suono.suona(`vetro`,{vol:1.6,tono:.7}),$.suono.suona(`rottura`),$.camera.scossa(.6);let i=Q(r.x,r.y+2.4,r.z);for(let e=0;e<150;e++){let e=Math.random()*6.28,t=Math.random()*2-1,n=Math.sqrt(1-t*t);$.fx.una({x:i.x+Ip(e)*n*3,y:i.y+t*3,z:i.z+Fp(e)*n*3,vx:Ip(e)*n*3,vy:t*2+1,vz:Fp(e)*n*3,r:.03+Math.random()*.06,v:1.4+Math.random(),c:[.6,.85,1],a:.8,gr:6,at:.6,tipo:1,suolo:G.y})}$.fx.neve(i,60,5,.3),await Bp(1.1);let a=t.pos.clone(),o=Q(-16.2,G.y,-246.6),s=$.tv;t.libera=!0,t.gioca(Y.capriola,{f:.1,v:.9}),await new Promise(e=>{let n=()=>{let r=Lp(1,($.tv-s)/.85);t.pos.lerpVectors(a,o,r),t.pos.y+=Fp(Math.PI*r)*1.2,r<1?requestAnimationFrame(n):e()};n()}),t.smetti(.3),t.yaw=q(t.pos,e.pos),$.suono.suona(`passoG`,{pos:t.pos}),await Bp(2.2),await wm(1,1);let c=-233,l=G.y,u=n.fuochi;u.metti(0,l+.1,c,.62,[1,1,1],1,1.2),u.metti(.18,l+.1,-233.1,.42,[1,1,1],1,1),n.luce(0,l+1.1,c,[1,.45,.14],20,16,1.6);let{g:d}=await Ic(`falo`),f=new lr(d,n.matN);f.position.set(0,l,c),$.scena.add(f),e.pos.set(-1.35,l,-233.55),t.pos.set(1.35,l,-233.55),e.yaw=.55,t.yaw=-.55;for(let n of[e,t])n.libera=!0,n.bloccato=!0,n.gioca(Y.siede,{f:0,da:1.3}),n.man.reset();e.tavola=t.tavola=!0,$.camera.regia={f:e=>({da:Q(Fp(e*.05)*2.2,l+1.25+e*.02,-227.6+e*.05),a:Q(-1.7*Vp(15,18,e),l+1.5+Lp(.4,e*.015),-237),fov:44})},await Bp(.6),await wm(0,1.6),await Bp(1.2),$.hud.messaggio(``),document.body.classList.remove(`nascosto`),Zp(!1);let p=[`La notte più lunga dell’anno finisce qui.`,`I doni tornano a chi li aspettava.`,`Rudolph, a dirla tutta, stava antipatico a tutti.`],m=Pp(`#luogo`);for(let e of p)m.style.fontSize=`1.9em`,$.hud.luogo(e),await Bp(4.7);m.style.fontSize=``,$.stato=`fine`,$.ng++,$.morti={},$.ultimo=0,$.perso=null,$.salv.luoghi={},n.falò.forEach((e,t)=>e.acceso=t===0),dm(),$.menu.apri(`<div class="colonna"><h1>Buon Natale</h1><p style="margin:-1.2em 0 1.2em;font-size:1.4em">Con ${e.nome===`ama`?`Ama e Valerio`:`Valerio e Ama`}</p><div data-voci></div></div>`,[{t:`Nuova partita+`,f:()=>{sessionStorage.setItem(`vai`,`1`),location.reload()}},{t:`Torna al titolo`,f:()=>location.reload()}],{classe:`finale`})}function zm(e){let t=$.comandi,n=$.eroe,r=$.camera;if($.mira&&(!$.mira.vivo||qd($.mira.pos,n.pos)>($.mira.boss?60:24))){let e=$.mira.vivo;$.mira=null,e||($.mira=Bm(null))}t.premuto(`r3`)&&($.mira?$.mira=null:($.mira=Bm(null),$.mira||(r.yaw=n.yaw,r.pitch=.12))),$.cambioT=($.cambioT||0)-e;let i=t.pad?zp(t.levaX)>.7?Math.sign(t.levaX):0:t.premuto(`des`)?1:t.premuto(`sin`)?-1:0;if($.mira&&i&&$.cambioT<=0){let e=Bm(i);e&&($.mira=e,$.cambioT=.4)}}function Bm(e){let t=$.eroe,n=$.camera.yaw,r=$.mira?Kd(q(t.pos,$.mira.pos)-n):0,i=null,a=1e9;for(let o of $.nemici){if(!o.vivo||o.fuori||o===$.mira||o.fantasma||o.boss&&$.boss!==o)continue;let s=qd(o.pos,t.pos),c=Kd(q(t.pos,o.pos)-n);if(!(s>20)){if(e){let t=(r-c)*e;t>0&&t+s*.05<a&&(a=t+s*.05,i=o)}else zp(c)<(s<6?2:1.15)&&s*(1+zp(c))<a&&(a=s*(1+zp(c)),i=o)}}return i}function Vm(e){let t=$.comandi,n=$.eroe;$.tv+=e;let r=e;if($.stop>0?($.stop-=e,r=e*.02):$.lentoT>0&&($.lentoT-=e,r=e*$.lentoK),$.stato===`pausa`&&(r=0),$.t+=r,document.body.classList.toggle(`tocco`,t.tocco),$.menu.aperto&&t.molla(),$.stato===`gioco`){zm(e);let r=Mm();$.hud.invito(`x`,n.vivo&&!n.bloccato&&r?.[0]),r&&t.premuto(`x`)&&n.libero()&&!n.bloccato&&r[1](),t.premuto(`pausa`)&&$.stato===`gioco`&&um();let i=$.L.zn.find(e=>n.pos.z>e[0])[1];i!==$.zona&&($.zona=i,$.boss||$.hud.luogo(i))}else if($.hud.invito(),$.stato===`regia`&&$.salta&&(t.premuto(`x`)||t.premuto(`pausa`))){let e=$.salta;$.salta=null,e()}else $.menu.passo(t);let i=$.stato!==`titolo`&&$.stato!==`scelta`&&$.stato!==`carico`;if(r>0){if(i){n.passo(r);for(let e of $.nemici){if(e.fuori)continue;let t=qd(e.pos,n.pos),i=e.f.mat.userData.u,a=(t<46||e.boss&&t<70)&&!(i.uDissolvi.value>=1)&&(e.vivo||e.mortoT<20);if(e.mostra(a),e.f.maglia.castShadow=e.boss||t<16,e.f.maglia.geometry=t<9||e.boss&&(t<14||$.stato===`regia`)?e.f.intera:e.f.lieve,a||!e.vivo){if(e.finto||e.boss&&!e.sveglio&&e.vivo){e.t+=r*(e.vc??1),e.d=t;let n=e.vc;e.vc=0,e.muoviti(r),e.vc=n}else e.passo(r)}}let e=$.amico,t=$.L.id===`natale`&&n.pos.z<-195;e.f.maglia.visible=e.spada.visible=t,t&&(!e.libera&&!e.clip&&(e.yaw=q(e.pos,n.pos)),e.anima(r,e.base),!e.libera&&$.t%7<r&&!e.clip?(e.gioca(Y.inchino,{f:.3}),setTimeout(()=>e.smetti(.3),3e3)):e.clip&&e.t>e.clip.fine&&!e.bloccato&&e.smetti(.25),e.man.passo(r,Q(0,0,0))),$.magie.passo(r),Fm(r)}else if($.L.id===`natale`)for(let e of[`valerio`,`ama`]){let t=$.eroi[e];t.f.maglia.visible=t.spada.visible=!0,t.clip&&t.t>t.clip.fine&&t.smetti(.4),t.yaw=e===`ama`?-.18:.18,t.anima(r,t.base),t.man.passo(r,Q(.8,0,-.9))}$.cerchi.passo(r),$.fx.passo(r,$.t);for(let e of $.mondo.falò)e.acceso&&Math.random()<.25&&qd(e,n.pos)<30&&$.fx.braci(Q(e.x,e.y+.3,e.z),1,.25)}if(n){let e=$.stato===`gioco`?n.f.lieve:n.f.intera;n.f.maglia.geometry!==e&&(n.f.maglia.geometry=e)}$.velo!==$.menu.aperto&&($.velo=$.menu.aperto,document.body.classList.toggle(`menu`,$.velo)),$.camera.passo(e,e);let a=$.camera.regia?$.camera.c.position.clone().lerp(n.pos,i?.5:0):n.pos;$.mondo.tracce.uEroe.value.copy(a),$.mondo.passo(r,$.t,$.camera.regia&&i&&$.stato===`regia`?$.camera.c.position:n.pos,$.camera.c),$.mondo.tracce.passo($.resa.r,r),xu($.luci,$.stato===`regia`?n.pos.clone().lerp(($.boss||($.renna&&n.pos.z>-190?$.renna:$[$.L.boss])).pos,.4):n.pos);let o=$.resa.u;o.ferita.value=Rp(n.ferito*.8,i&&n.vivo&&n.hp<n.maxHp*.28?.35+.15*Fp($.tv*6):0),o.onda.value*=Math.exp(-e*2.4),o.grigio.value+=(($.stato===`morto`?.85:0)-o.grigio.value)*Lp(1,e*1.5),$.neve.userData.u.uAlt.value=$.resa.h,i&&($.hud.passo(e),$.cuoreT=($.cuoreT||0)-e,n.vivo&&n.hp<n.maxHp*.28&&$.cuoreT<0&&$.stato===`gioco`&&($.cuoreT=.9,$.suono.suona(`cuore`,{vol:.7}))),$.suono.passo()}function Hm(e){requestAnimationFrame(Hm);let t=e-$.ultimoT;if($.ultimoT=e,t<=0||document.hidden||$.cambio)return;t<200&&!$.fisso&&$.resa.adatta(t);let n=Lp(.05,t/1e3);$.manuale||($.comandi.leggi(n),$.comandi.pad&&Object.values($.comandi.giu).some(Boolean)&&$.suono.avvia(),Vm(n),$.resa.disegna($.scena,$.camera.c,$.tv))}$.quota=K,$.avanza=(e,t=1/60,n=!0)=>{for(let n=0;n<e;n++)$.comandi.leggi(t),Vm(t);n&&$.resa.disegna($.scena,$.camera.c,$.tv)},$.mosse={renna:bf,babbo:X,elfo:mf,schiaccianoci:gf,pupazzo:vf,mimo:Cf,testina:mf,spaventa:gf,pulcino:Cf,coniglio:gf,bagnante:gf,granchio:ep,rezucca:np,coniglione:ip,bagnino:op},$.viaggio=rm,$.calendario=nm,$.parti=mm,$.scontro=Nm,$.scelta=am,$.finale=Rm,$.riparti=_m,document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&$.stato===`gioco`&&$.eroe.vivo&&!$.manuale&&um()}),addEventListener(`blur`,()=>{$.stato===`gioco`&&$.eroe.vivo&&!$.manuale&&!$.comandi.finto&&um()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$.stato===`gioco`&&$.eroe.vivo&&!$.manuale&&um()}),addEventListener(`beforeunload`,()=>{$.stato===`gioco`&&dm()}),Jp().catch(e=>{console.error(e),Pp(`#carico p`).textContent=`Il gioco non parte: `+e.message});