import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./preload-helper-DUTjbZNf.js";import{$ as n,B as r,C as i,D as a,E as o,F as s,G as c,H as l,I as u,L as d,M as f,N as p,P as m,Q as h,R as g,S as _,T as v,U as y,W as b,Y as x,Z as S,_ as C,_t as w,a as T,at as E,c as D,ct as O,d as k,dt as A,et as j,f as M,ft as N,g as ee,gt as te,ht as P,i as F,it as I,j as L,k as R,l as ne,lt as re,mt as z,nt as B,o as ie,ot as ae,pt as oe,rt as se,s as ce,st as le,tt as V,u as ue,ut as de,v as fe,vt as H,w as U,x as pe,yt as me,z as he}from"./vendor-pixi-CtFYoNAf.js";var ge=new I({source:new E({resource:new Uint8Array([128,128,255,255]),width:1,height:1,alphaMode:`premultiply-alpha-on-upload`,label:`NORMAL`}),label:`NORMAL`}),_e=new Set([I.WHITE,I.EMPTY,ge]),ve=F.from({faces:{left:I.EMPTY,right:I.EMPTY,top:I.EMPTY,bottom:I.EMPTY,front:I.EMPTY,back:I.EMPTY},label:`pixijs-3d-empty-skybox`}),ye=new I({source:new E({resource:new Uint32Array(4),width:1,height:1,format:`rgba32uint`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`,label:`UINT_EMPTY`}),label:`UINT_EMPTY`}),be=new I({source:new ae({width:1,height:1,format:`depth32float`,scaleMode:`nearest`,viewDimension:`2d-array`,autoGenerateMipmaps:!1,arrayLayerCount:4,compare:`less`,label:`DEPTH_EMPTY`}),label:`DEPTH_EMPTY`}),xe=new I({source:new ae({width:1,height:1,format:`depth24plus-stencil8`,scaleMode:`nearest`,viewDimension:`2d`,autoGenerateMipmaps:!1,label:`DEPTH_2D_EMPTY`}),label:`DEPTH_2D_EMPTY`}),Se=new ie(xe.source,{aspect:`depth-only`});function W(e,t,n){return Math.max(t,Math.min(n,e))}var G=class e{x=0;y=0;z=0;static get shared(){return Ce.x=0,Ce.y=0,Ce.z=0,Ce}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e=0,t=e,n=e){return this.x=e,this.y=t,this.z=n,this}copyFrom(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}copyTo(e){return e.set(this.x,this.y,this.z),e}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}clone(){return new e(this.x,this.y,this.z)}toString(){return`[@pixi/3d/math:Vector3 x=${this.x} y=${this.y} z=${this.z}]`}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}add(e,t=this){return t.x=this.x+e.x,t.y=this.y+e.y,t.z=this.z+e.z,t}subtract(e,t=this){return t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z,t}multiply(e,t=this){return t.x=this.x*e.x,t.y=this.y*e.y,t.z=this.z*e.z,t}multiplyScalar(e,t=this){return t.x=this.x*e,t.y=this.y*e,t.z=this.z*e,t}divide(e,t=this){return t.x=this.x/e.x,t.y=this.y/e.y,t.z=this.z/e.z,t}divideScalar(e,t=this){return this.multiplyScalar(1/e,t)}addScaledVector(e,t,n=this){return n.x=this.x+e.x*t,n.y=this.y+e.y*t,n.z=this.z+e.z*t,n}negate(e=this){return e.x=-this.x,e.y=-this.y,e.z=-this.z,e}min(e,t=this){return t.x=Math.min(this.x,e.x),t.y=Math.min(this.y,e.y),t.z=Math.min(this.z,e.z),t}max(e,t=this){return t.x=Math.max(this.x,e.x),t.y=Math.max(this.y,e.y),t.z=Math.max(this.z,e.z),t}clamp(e,t,n=this){return n.x=W(this.x,e.x,t.x),n.y=W(this.y,e.y,t.y),n.z=W(this.z,e.z,t.z),n}normalize(e=this){let t=1/(Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)||1);return e.x=this.x*t,e.y=this.y*t,e.z=this.z*t,e}setLength(e,t=this){let n=e/(Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)||1);return t.x=this.x*n,t.y=this.y*n,t.z=this.z*n,t}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}magnitudeSquared(){return this.x*this.x+this.y*this.y+this.z*this.z}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}angleTo(e){let t=Math.sqrt(this.magnitudeSquared()*(e.x*e.x+e.y*e.y+e.z*e.z));if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}cross(e,t=this){let n=this.x,r=this.y,i=this.z,a=e.x,o=e.y,s=e.z;return t.x=r*s-i*o,t.y=i*a-n*s,t.z=n*o-r*a,t}applyMatrix3(e,t=this){let n=this.x,r=this.y,i=this.z,a=e.elements;return t.x=a[0]*n+a[3]*r+a[6]*i,t.y=a[1]*n+a[4]*r+a[7]*i,t.z=a[2]*n+a[5]*r+a[8]*i,t}applyMatrix4(e,t=this){let n=this.x,r=this.y,i=this.z,a=e.elements,o=1/(a[3]*n+a[7]*r+a[11]*i+a[15]);return t.x=(a[0]*n+a[4]*r+a[8]*i+a[12])*o,t.y=(a[1]*n+a[5]*r+a[9]*i+a[13])*o,t.z=(a[2]*n+a[6]*r+a[10]*i+a[14])*o,t}applyAffineMatrix4(e,t=this){let n=this.x,r=this.y,i=this.z,a=e.elements;return t.x=a[0]*n+a[4]*r+a[8]*i+a[12],t.y=a[1]*n+a[5]*r+a[9]*i+a[13],t.z=a[2]*n+a[6]*r+a[10]*i+a[14],t}applyQuaternion(e,t=this){let n=this.x,r=this.y,i=this.z,a=e.x,o=e.y,s=e.z,c=e.w,l=c*n+o*i-s*r,u=c*r+s*n-a*i,d=c*i+a*r-o*n,f=-a*n-o*r-s*i;return t.x=l*c-f*a-u*s+d*o,t.y=u*c-f*o-d*a+l*s,t.z=d*c-f*s-l*o+u*a,t}transformDirection(e,t=this){let n=this.x,r=this.y,i=this.z,a=e.elements,o=a[0]*n+a[4]*r+a[8]*i,s=a[1]*n+a[5]*r+a[9]*i,c=a[2]*n+a[6]*r+a[10]*i,l=1/(Math.sqrt(o*o+s*s+c*c)||1);return t.x=o*l,t.y=s*l,t.z=c*l,t}setFromSpherical(e){let t=Math.sin(e.phi)*e.radius;return this.x=t*Math.sin(e.theta),this.y=Math.cos(e.phi)*e.radius,this.z=t*Math.cos(e.theta),this}setFromCylindrical(e){return this.x=e.radius*Math.sin(e.theta),this.y=e.y,this.z=e.radius*Math.cos(e.theta),this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}},Ce=new G,K=class e{elements;elements64;array=null;static multiplyAffineTo3x4(e,t,n,r,i,a){let o=n[r+0],s=n[r+1],c=n[r+2],l=n[r+4],u=n[r+5],d=n[r+6],f=n[r+8],p=n[r+9],m=n[r+10],h=n[r+12],g=n[r+13],_=n[r+14],v=i[a+0],y=i[a+1],b=i[a+2],x=i[a+4],S=i[a+5],C=i[a+6],w=i[a+8],T=i[a+9],E=i[a+10],D=i[a+12],O=i[a+13],k=i[a+14];e[t+0]=o*v+l*y+f*b,e[t+1]=o*x+l*S+f*C,e[t+2]=o*w+l*T+f*E,e[t+3]=o*D+l*O+f*k+h,e[t+4]=s*v+u*y+p*b,e[t+5]=s*x+u*S+p*C,e[t+6]=s*w+u*T+p*E,e[t+7]=s*D+u*O+p*k+g,e[t+8]=c*v+d*y+m*b,e[t+9]=c*x+d*S+m*C,e[t+10]=c*w+d*T+m*E,e[t+11]=c*D+d*O+m*k+_}static multiplyAffine(e,t,n,r,i,a){let o=n[r+0],s=n[r+1],c=n[r+2],l=n[r+4],u=n[r+5],d=n[r+6],f=n[r+8],p=n[r+9],m=n[r+10],h=n[r+12],g=n[r+13],_=n[r+14],v=i[a+0],y=i[a+1],b=i[a+2],x=i[a+4],S=i[a+5],C=i[a+6],w=i[a+8],T=i[a+9],E=i[a+10],D=i[a+12],O=i[a+13],k=i[a+14];e[t+0]=o*v+l*y+f*b,e[t+1]=s*v+u*y+p*b,e[t+2]=c*v+d*y+m*b,e[t+3]=0,e[t+4]=o*x+l*S+f*C,e[t+5]=s*x+u*S+p*C,e[t+6]=c*x+d*S+m*C,e[t+7]=0,e[t+8]=o*w+l*T+f*E,e[t+9]=s*w+u*T+p*E,e[t+10]=c*w+d*T+m*E,e[t+11]=0,e[t+12]=o*D+l*O+f*k+h,e[t+13]=s*D+u*O+p*k+g,e[t+14]=c*D+d*O+m*k+_,e[t+15]=1}static get shared(){return je.identity()}static get IDENTITY(){return Me.identity()}constructor(e){this.elements=e||new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);let t=this.elements;this.elements64=new Float64Array(t.buffer,t.byteOffset,8)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[1]=i,g[2]=c,g[3]=f,g[4]=t,g[5]=a,g[6]=l,g[7]=p,g[8]=n,g[9]=o,g[10]=u,g[11]=m,g[12]=r,g[13]=s,g[14]=d,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}isIdentity(){let e=this.elements;return e[0]===1&&e[1]===0&&e[2]===0&&e[3]===0&&e[4]===0&&e[5]===1&&e[6]===0&&e[7]===0&&e[8]===0&&e[9]===0&&e[10]===1&&e[11]===0&&e[12]===0&&e[13]===0&&e[14]===0&&e[15]===1}copyFrom(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyTo(e){let t=e.elements,n=this.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],e}equals(e){let t=this.elements,n=e.elements;return t[0]===n[0]&&t[1]===n[1]&&t[2]===n[2]&&t[3]===n[3]&&t[4]===n[4]&&t[5]===n[5]&&t[6]===n[6]&&t[7]===n[7]&&t[8]===n[8]&&t[9]===n[9]&&t[10]===n[10]&&t[11]===n[11]&&t[12]===n[12]&&t[13]===n[13]&&t[14]===n[14]&&t[15]===n[15]}clone(){return new e().copyFrom(this)}toString(){let e=this.elements;return`[@pixi/3d/math:Matrix4 [${e[0]}, ${e[4]}, ${e[8]}, ${e[12]} | ${e[1]}, ${e[5]}, ${e[9]}, ${e[13]} | ${e[2]}, ${e[6]}, ${e[10]}, ${e[14]} | ${e[3]}, ${e[7]}, ${e[11]}, ${e[15]}]]`}fromArray(e,t=0){let n=this.elements;return n[0]=e[t],n[1]=e[t+1],n[2]=e[t+2],n[3]=e[t+3],n[4]=e[t+4],n[5]=e[t+5],n[6]=e[t+6],n[7]=e[t+7],n[8]=e[t+8],n[9]=e[t+9],n[10]=e[t+10],n[11]=e[t+11],n[12]=e[t+12],n[13]=e[t+13],n[14]=e[t+14],n[15]=e[t+15],this}toArray(e,t){this.array||=new Float32Array(16);let n=t||this.array,r=this.elements;return e?(n[0]=r[0],n[1]=r[4],n[2]=r[8],n[3]=r[12],n[4]=r[1],n[5]=r[5],n[6]=r[9],n[7]=r[13],n[8]=r[2],n[9]=r[6],n[10]=r[10],n[11]=r[14],n[12]=r[3],n[13]=r[7],n[14]=r[11],n[15]=r[15]):(n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15]),n}multiply(e,t=this){return we(this,e,t),t}premultiply(e,t=this){return we(e,this,t),t}multiplyMatrices(e,t,n=this){return we(e,t,n),n}multiplyScalar(e,t=this){let n=t.elements,r=this.elements;return n[0]=r[0]*e,n[4]=r[4]*e,n[8]=r[8]*e,n[12]=r[12]*e,n[1]=r[1]*e,n[5]=r[5]*e,n[9]=r[9]*e,n[13]=r[13]*e,n[2]=r[2]*e,n[6]=r[6]*e,n[10]=r[10]*e,n[14]=r[14]*e,n[3]=r[3]*e,n[7]=r[7]*e,n[11]=r[11]*e,n[15]=r[15]*e,t}append(e,t=this){return this.multiply(e,t)}prepend(e,t=this){return this.premultiply(e,t)}appendFrom(e,t,n=this){return this.multiplyMatrices(e,t,n)}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(e=this){let t=this.elements,n=e.elements,r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15];return n[0]=r,n[1]=s,n[4]=i,n[2]=d,n[8]=a,n[5]=c,n[6]=f,n[9]=l,n[10]=p,n[3]=h,n[12]=o,n[7]=g,n[13]=u,n[11]=_,n[14]=m,n[15]=v,e}getInverse(e,t,n=this){let r=n.elements,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15],x=m*y*f-v*h*f+v*d*g-u*y*g-m*d*b+u*h*b,S=_*h*f-p*y*f-_*d*g+l*y*g+p*d*b-l*h*b,C=p*v*f-_*m*f+_*u*g-l*v*g-p*u*b+l*m*b,w=_*m*d-p*v*d-_*u*h+l*v*h+p*u*y-l*m*y,T=a*x+o*S+s*C+c*w;if(T===0){let e=`Matrix4: .getInverse() can't invert matrix, determinant is 0`;if(t===!0)throw Error(e);return V(e),n.identity(),n}let E=1/T;return r[0]=x*E,r[1]=(v*h*c-m*y*c-v*s*g+o*y*g+m*s*b-o*h*b)*E,r[2]=(u*y*c-v*d*c+v*s*f-o*y*f-u*s*b+o*d*b)*E,r[3]=(m*d*c-u*h*c-m*s*f+o*h*f+u*s*g-o*d*g)*E,r[4]=S*E,r[5]=(p*y*c-_*h*c+_*s*g-a*y*g-p*s*b+a*h*b)*E,r[6]=(_*d*c-l*y*c-_*s*f+a*y*f+l*s*b-a*d*b)*E,r[7]=(l*h*c-p*d*c+p*s*f-a*h*f-l*s*g+a*d*g)*E,r[8]=C*E,r[9]=(_*m*c-p*v*c-_*o*g+a*v*g+p*o*b-a*m*b)*E,r[10]=(l*v*c-_*u*c+_*o*f-a*v*f-l*o*b+a*u*b)*E,r[11]=(p*u*c-l*m*c-p*o*f+a*m*f+l*o*g-a*u*g)*E,r[12]=w*E,r[13]=(p*v*s-_*m*s+_*o*h-a*v*h-p*o*y+a*m*y)*E,r[14]=(_*u*s-l*v*s-_*o*d+a*v*d+l*o*y-a*u*y)*E,r[15]=(l*m*s-p*u*s+p*o*d-a*m*d-l*o*h+a*u*h)*E,n}compose(e,t,n,r=this){let i=r.elements,a=t.x,o=t.y,s=t.z,c=t.w,l=a+a,u=o+o,d=s+s,f=a*l,p=a*u,m=a*d,h=o*u,g=o*d,_=s*d,v=c*l,y=c*u,b=c*d,x=n.x,S=n.y,C=n.z;return i[0]=(1-(h+_))*x,i[1]=(p+b)*x,i[2]=(m-y)*x,i[3]=0,i[4]=(p-b)*S,i[5]=(1-(f+_))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(m+y)*C,i[9]=(g-v)*C,i[10]=(1-(f+h))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,r}decompose(e,t,n,r=this){r!==this&&r.copyFrom(this);let i=r.elements,a=i[0],o=i[1],s=i[2],c=i[4],l=i[5],u=i[6],d=i[8],f=i[9],p=i[10],m=Math.sqrt(a*a+o*o+s*s),h=Math.sqrt(c*c+l*l+u*u),g=Math.sqrt(d*d+f*f+p*p);a*(l*p-u*f)-c*(o*p-s*f)+d*(o*u-s*l)<0&&(m=-m),e.x=i[12],e.y=i[13],e.z=i[14];let _=1/m,v=1/h,y=1/g,b=Oe.elements;return b[0]=a*_,b[1]=o*_,b[2]=s*_,b[4]=c*v,b[5]=l*v,b[6]=u*v,b[8]=d*y,b[9]=f*y,b[10]=p*y,t.setFromRotationMatrix(Oe),n.x=m,n.y=h,n.z=g,r}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1)}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1)}makeShear(e,t,n){return this.set(1,t,n,0,e,1,n,0,e,t,1,0,0,0,0,1)}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1)}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1)}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1)}makeRotationFromEuler(e){let t=this.elements,n=Math.cos(e.x),r=Math.sin(e.x),i=Math.cos(e.y),a=Math.sin(e.y),o=Math.cos(e.z),s=Math.sin(e.z),c=n*o,l=n*s,u=r*o,d=r*s;return t[0]=i*o,t[4]=-i*s,t[8]=a,t[1]=l+u*a,t[5]=c-d*a,t[9]=-r*i,t[2]=d-c*a,t[6]=u+l*a,t[10]=n*i,t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ke,e,Ae)}makePerspective(e,t,n,r){let i=this.elements,a=1/Math.tan(e/2);if(i[0]=a/t,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=a,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=-1,i[12]=0,i[13]=0,i[15]=0,r!==void 0&&r!==1/0){let e=1/(n-r);i[10]=(r+n)*e,i[14]=2*r*n*e}else i[10]=-1,i[14]=-2*n;return this}makeOrthographic(e,t,n,r,i,a){let o=this.elements,s=1/(e-t),c=1/(r-n),l=1/(i-a);return o[0]=-2*s,o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=-2*c,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[10]=2*l,o[11]=0,o[12]=(e+t)*s,o[13]=(n+r)*c,o[14]=(a+i)*l,o[15]=1,this}lookAt(e,t,n,r=this){r!==this&&r.copyFrom(this);let i=Te,a=Ee,o=De,s=r.elements;return o.x=e.x-t.x,o.y=e.y-t.y,o.z=e.z-t.z,o.magnitudeSquared()===0&&(o.z=1),o.normalize(),i.copyFrom(n).cross(o),i.magnitudeSquared()===0&&(Math.abs(n.z)===1?o.x+=1e-4:o.z+=1e-4,o.normalize(),i.copyFrom(n).cross(o)),i.normalize(),a.copyFrom(o).cross(i),s[0]=i.x,s[4]=a.x,s[8]=o.x,s[1]=i.y,s[5]=a.y,s[9]=o.y,s[2]=i.z,s[6]=a.z,s[10]=o.z,r}setPosition(e,t=this){t!==this&&t.copyFrom(this);let n=t.elements;return n[12]=e.x,n[13]=e.y,n[14]=e.z,t}scale(e,t=this){t!==this&&t.copyFrom(this);let n=t.elements,r=e.x,i=e.y,a=e.z;return n[0]*=r,n[4]*=i,n[8]*=a,n[1]*=r,n[5]*=i,n[9]*=a,n[2]*=r,n[6]*=i,n[10]*=a,n[3]*=r,n[7]*=i,n[11]*=a,t}extractPosition(e){let t=this.elements;return e.set(t[12],t[13],t[14]),e}extractScale(e){let t=this.elements;return e.set(Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]),Math.sqrt(t[4]*t[4]+t[5]*t[5]+t[6]*t[6]),Math.sqrt(t[8]*t[8]+t[9]*t[9]+t[10]*t[10])),e}extractBasis(e,t,n,r=this){return r!==this&&r.copyFrom(this),e.setFromMatrixColumn(r,0),t.setFromMatrixColumn(r,1),n.setFromMatrixColumn(r,2),r}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1)}extractRotation(e,t=this){let n=t.elements,r=e.elements,i=1/Te.setFromMatrixColumn(e,0).magnitude(),a=1/Te.setFromMatrixColumn(e,1).magnitude(),o=1/Te.setFromMatrixColumn(e,2).magnitude();return n[0]=r[0]*i,n[1]=r[1]*i,n[2]=r[2]*i,n[3]=0,n[4]=r[4]*a,n[5]=r[5]*a,n[6]=r[6]*a,n[7]=0,n[8]=r[8]*o,n[9]=r[9]*o,n[10]=r[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,t}extractForward(e){let t=this.elements,n=-t[8],r=-t[9],i=-t[10],a=1/(Math.sqrt(n*n+r*r+i*i)||1);return n*=a,r*=a,i*=a,e.set(n,r,i),e}extractRight(e){let t=this.elements,n=t[0],r=t[1],i=t[2],a=1/(Math.sqrt(n*n+r*r+i*i)||1);return n*=a,r*=a,i*=a,e.set(n,r,i),e}extractUp(e){let t=this.elements,n=t[4],r=t[5],i=t[6],a=1/(Math.sqrt(n*n+r*r+i*i)||1);return n*=a,r*=a,i*=a,e.set(n,r,i),e}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}getMaxSingularValueSq(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[4],a=e[5],o=e[6],s=e[8],c=e[9],l=e[10],u=t*t+n*n+r*r,d=i*i+a*a+o*o,f=s*s+c*c+l*l,p=t*i+n*a+r*o,m=t*s+n*c+r*l,h=i*s+a*c+o*l,g=p*p+m*m+h*h;if(g===0)return Math.max(u,d,f);let _=(u+d+f)/3,v=u-_,y=d-_,b=f-_,x=Math.sqrt((v*v+y*y+b*b+2*g)/6),S=v/x,C=y/x,w=b/x,T=p/x,E=m/x,D=h/x,O=S*(C*w-D*D)-T*(T*w-D*E)+E*(T*D-C*E),k=Math.max(-1,Math.min(1,O/2)),A=_+2*x*Math.cos(Math.acos(k)/3);return Math.max(A,0)}};function we(e,t,n){let r=e.elements,i=t.elements,a=n.elements,o=r[0],s=r[4],c=r[8],l=r[12],u=r[1],d=r[5],f=r[9],p=r[13],m=r[2],h=r[6],g=r[10],_=r[14],v=r[3],y=r[7],b=r[11],x=r[15],S=i[0],C=i[4],w=i[8],T=i[12],E=i[1],D=i[5],O=i[9],k=i[13],A=i[2],j=i[6],M=i[10],N=i[14],ee=i[3],te=i[7],P=i[11],F=i[15];return a[0]=o*S+s*E+c*A+l*ee,a[4]=o*C+s*D+c*j+l*te,a[8]=o*w+s*O+c*M+l*P,a[12]=o*T+s*k+c*N+l*F,a[1]=u*S+d*E+f*A+p*ee,a[5]=u*C+d*D+f*j+p*te,a[9]=u*w+d*O+f*M+p*P,a[13]=u*T+d*k+f*N+p*F,a[2]=m*S+h*E+g*A+_*ee,a[6]=m*C+h*D+g*j+_*te,a[10]=m*w+h*O+g*M+_*P,a[14]=m*T+h*k+g*N+_*F,a[3]=v*S+y*E+b*A+x*ee,a[7]=v*C+y*D+b*j+x*te,a[11]=v*w+y*O+b*M+x*P,a[15]=v*T+y*k+b*N+x*F,n}var Te=new G,Ee=new G,De=new G,Oe=new K,ke=new G(0,0,0),Ae=new G(1,1,1),je=new K,Me=new K,q=class e{min;max;type=`box`;constructor(e,t){this.min=e===void 0?new G(1/0,1/0,1/0):e,this.max=t===void 0?new G(-1/0,-1/0,-1/0):t}static fromCenterSize(t,n){let r=(typeof n==`number`?n:n.x)*.5,i=(typeof n==`number`?n:n.y)*.5,a=(typeof n==`number`?n:n.z)*.5;return new e(new G(t.x-r,t.y-i,t.z-a),new G(t.x+r,t.y+i,t.z+a))}set(e,t){return this.min.copyFrom(e),this.max.copyFrom(t),this}copyFrom(e){return this.min.copyFrom(e.min),this.max.copyFrom(e.max),this}copyTo(e){return e.min.copyFrom(this.min),e.max.copyFrom(this.max),e}clone(){return new e().copyFrom(this)}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}expandByPoint(e,t=this){return t!==this&&t.copyFrom(this),t.min.min(e),t.max.max(e),t}union(e,t=this){return t!==this&&t.copyFrom(this),t.min.min(e.min),t.max.max(e.max),t}getCenter(e){return e||=new G,this.isEmpty()?e.set(0,0,0):(e.x=(this.min.x+this.max.x)*.5,e.y=(this.min.y+this.max.y)*.5,e.z=(this.min.z+this.max.z)*.5,e)}getSize(e){return e||=new G,this.isEmpty()?e.set(0,0,0):(e.x=this.max.x-this.min.x,e.y=this.max.y-this.min.y,e.z=this.max.z-this.min.z,e)}distanceToPoint(e){return Ne.copyFrom(e).clamp(this.min,this.max).distanceTo(e)}clampPoint(e,t){return t||=new G,t.copyFrom(e).clamp(this.min,this.max)}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return e.radius<0?!1:(this.clampPoint(e.center,Ne),Ne.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsRay(e){return e.intersectsBox(this)}applyMatrix4(e,t=this){if(t!==this&&t.copyFrom(this),t.isEmpty())return t;let n=e.elements,r=(t.min.x+t.max.x)*.5,i=(t.min.y+t.max.y)*.5,a=(t.min.z+t.max.z)*.5,o=(t.max.x-t.min.x)*.5,s=(t.max.y-t.min.y)*.5,c=(t.max.z-t.min.z)*.5,l=n[0]*r+n[4]*i+n[8]*a+n[12],u=n[1]*r+n[5]*i+n[9]*a+n[13],d=n[2]*r+n[6]*i+n[10]*a+n[14],f=Math.abs(n[0])*o+Math.abs(n[4])*s+Math.abs(n[8])*c,p=Math.abs(n[1])*o+Math.abs(n[5])*s+Math.abs(n[9])*c,m=Math.abs(n[2])*o+Math.abs(n[6])*s+Math.abs(n[10])*c;return t.min.set(l-f,u-p,d-m),t.max.set(l+f,u+p,d+m),t}getBounds(t){return t||=new e,t.copyFrom(this)}get width(){return this.max.x-this.min.x}get height(){return this.max.y-this.min.y}get depth(){return this.max.z-this.min.z}toString(){return`[@pixi/3d/math:Box min=(${this.min.x}, ${this.min.y}, ${this.min.z}) max=(${this.max.x}, ${this.max.y}, ${this.max.z})]`}},Ne=new G,Pe=.1,Fe=new K,Ie=new K,Le=new Float64Array(4);function Re(e,t,n,r,i){i.length=n;for(let a=1;a<=n;a++){let o=a/n,s=e*(t/e)**+o,c=e+(t-e)*o;i[a-1]=r*s+(1-r)*c}return i}function ze(e,t){Fe.getInverse(e.viewProjection),Ie.multiplyMatrices(t,Fe)}function Be(e,t){let n=Ie.elements,r=1/0,i=-1/0,a=0,o=0;for(let s=0;s<2;s++){let c=s===0?e:t;for(let e=-1;e<=1;e+=2)for(let t=-1;t<=1;t+=2){let s=n[0]*t+n[4]*e+n[8]*c+n[12],l=n[1]*t+n[5]*e+n[9]*c+n[13],u=n[2]*t+n[6]*e+n[10]*c+n[14],d=n[3]*t+n[7]*e+n[11]*c+n[15],f=u/d;a+=s/d,o+=l/d,f<r&&(r=f),f>i&&(i=f)}}Le[0]=r,Le[1]=i,Le[2]=a*.125,Le[3]=o*.125}function Ve(e,t){let n=e.projection.elements;return(n[10]*-t+n[14])/(n[11]*-t+n[15])}function He(e,t,n){let r=e.elements,i=1/(t-n);r[10]=i,r[14]=t*i}function Ue(e,t,n){let r=2*t/n;return Math.floor(e/r)*r}function We(e,t,n,r,i,a=!0){Be(Ve(e,t),Ve(e,n));let o=e.projection.elements,s=e.mode===`orthographic`?1:n,c=s/o[5],l=s/o[0],u=(n-t)*.5,d=Math.sqrt(l*l+c*c+u*u),f=-Le[1]-d*Ke,p=-Le[0],m=Ue(Le[2],d,i),h=Ue(Le[3],d,i);r.makeOrthographic(m-d,m+d,h+d,h-d,f,p),a&&He(r,f,p)}var Ge=new q,Ke=4;function qe(e,t,n,r,i=!0){e.applyMatrix4(t,Ge);let{min:a,max:o}=Ge,s=(o.x-a.x)*.5*1.1,c=(o.y-a.y)*.5*1.1,l=Ue((a.x+o.x)*.5,s,r),u=Ue((a.y+o.y)*.5,c,r),d=-o.z-Math.max(s,c)*Ke,f=-a.z;n.makeOrthographic(l-s,l+s,u+c,u-c,d,f),i&&He(n,d,f)}var Je={low:512,medium:1024,high:2048,ultra:4096};function Ye(e){return!!(e.castShadow&&e._gpuShadowData&&e._worldVisible&&e._shadowDataIndex>=0)}function Xe(e){let t=e.cascades;if(t)for(let e=0;e<t.length;e++)t[e]?.cameraData.destroy();e.cullResults?.release()}function Ze(e,t,n){return!n&&(e===0||e>1&&t%e!==0)}function Qe(e,t){return e===`manual`?0:typeof e==`number`?e:e[t]??1}function $e(e){return e.type!==`directional`||e.shadow.cascades===void 0?1:Math.min(Math.max(e.shadow.cascades,1),4)}function et(e,t){let n=Je[e],r=new ae({width:n,height:n,format:`depth32float`,scaleMode:`linear`,viewDimension:`2d-array`,autoGenerateMipmaps:!1,arrayLayerCount:t,compare:`less`});return new ne({colorTextures:0,depthStencilTexture:r})}function tt(e,t,n,r){t.getInverse(e.worldTransform);let i=e.range||1e3;if(n.makePerspective(e.coneAngle*2*z,1,1,i),r){let e=n.elements;e[10]=i/(1-i),e[14]=+i/(1-i)}}function nt(e,t,n){return new u({uGlobalLightParams:{value:new Float32Array([0,0,0,0]),type:`vec4<f32>`},uTime:{value:0,type:`f32`},uFogColor:{value:new Float32Array([0,0,0]),type:`vec3<f32>`},uDisplayExposure:{value:1,type:`f32`},uFogParams:{value:new Float32Array([0,0,0]),type:`vec3<f32>`},uExposure:{value:1,type:`f32`},uHemisphereSky:{value:new Float32Array([0,0,0]),type:`vec3<f32>`},uHemisphereGround:{value:new Float32Array([0,0,0]),type:`vec3<f32>`},uHemisphereUp:{value:new Float32Array([0,1,0]),type:`vec3<f32>`},...n,uLightData:{value:e,type:`vec4<f32>`,size:128},uShadowData:{value:t,type:`vec4<f32>`,size:96}},{isStatic:!0,ubo:!0})}var rt={transform:`mat4x4<f32>`,bonePitIndex:`u32`,materialIndex:`u32`,geometryDataIndex:`u32`,visibility:`u32`,morphWeightIndex:`u32`},it={boundsCenter:`vec3<f32>`,boundsRadius:`f32`,morphDeltaBase:`u32`,morphTargetCount:`u32`,baseVertex:`u32`,_pad:`u32`},at={id:`u32`},ot={rows:`mat3x4<f32>`},st={position:`vec3<f32>`,kind:`f32`,color:`vec3<f32>`,rangeSq:`f32`,direction:`vec3<f32>`,coneCos:`f32`,innerConeCos:`f32`,shadowDataIndex:`f32`,cascadeCount:`f32`,radiusPow4:`f32`},ct={position:`vec3<f32>`,type:`f32`,color:`vec3<f32>`,rangeSq:`f32`,direction:`vec3<f32>`,coneCos:`f32`,innerConeCos:`f32`,shadowDataIndex:`f32`,radiusPow4:`f32`},lt={lightSpaceMatrix:`mat4x4<f32>`,shadowParams:`vec4<f32>`,cascadeSplits:`vec4<f32>`},ut=class{globalUniformGroup;globalBindGroup;globalTextureBindings;lastMaterialStoreBufferVersion=-1;lastAtlasBufferVersion=-1;lastMorphStoreBufferVersion=-1;lastGeometryStoreBufferVersion=-1;_destroyed=!1;constructor(e,t,n){this.globalUniformGroup=e,this.globalBindGroup=t,this.globalTextureBindings=n}destroy(){this._destroyed||(this._destroyed=!0,this.globalBindGroup.destroy(),this.globalUniformGroup.buffer?.destroy())}},dt={name:`globalGl`,structs:{Light:ct,ShadowData:lt},bindings:{global:{uGlobalLightParams:`vec4<f32>`,uTime:`f32`,uFogColor:`vec3<f32>`,uDisplayExposure:`f32`,uFogParams:`vec3<f32>`,uExposure:`f32`,uHemisphereSky:`vec3<f32>`,uHemisphereGround:`vec3<f32>`,uHemisphereUp:`vec3<f32>`,uEnvironmentMaxMipLevel:`f32`,uLightData:`array<vec4<f32>, 128>`,uShadowData:`array<vec4<f32>, 96>`,uEnvironmentTexture:`texture_cube<f32>`,uBrdfLutTexture:`texture_2d<f32>`,uMaterialStorage:`texture_2d<u32>`,uShadowMap:`texture_depth_2d_array`,uBonePitTexture:`texture_2d<f32>`,uOpaqueDepthTexture:`texture_2d<f32>`,uOpaqueColorTexture:`texture_2d<f32>`,uMorphTexture:`texture_2d<f32>`,uGeometryTexture:`texture_2d<u32>`}},gl:{header:`
const float LIGHT_DIRECTIONAL = 0.0;
const float LIGHT_POINT = 1.0;
const float LIGHT_SPOT = 2.0;
`}};function ft(){return{uEnvironmentMaxMipLevel:{value:0,type:`f32`}}}function pt(e,t){let n=e._gpuData[t.uid];if(!n){let r=nt(e._lightDataList.data,e._shadowDataList.data,ft()),i=new s({global:r,uEnvironmentTexture:ve.source,uBrdfLutTexture:I.EMPTY.source,uMaterialStorage:ye.source,uShadowMap:be.source,uBonePitTexture:I.EMPTY.source,uOpaqueDepthTexture:I.EMPTY.source,uOpaqueColorTexture:I.EMPTY.source,uMorphTexture:I.EMPTY.source,uGeometryTexture:ye.source,uMeshStoreTexture:ye.source,uRenderInstanceTexture:ye.source,batchTransform:t.material3d.batcher.batchTransform,uInstanceStoreTexture:ye.source});n=new ut(r,i,{opaqueColor:{group:i,slot:`uOpaqueColorTexture`},opaqueDepth:{group:i,slot:`uOpaqueDepthTexture`},shadowMap:{group:i,slot:`uShadowMap`}}),e._gpuData[t.uid]=n}return n}var mt=new class{_bitsByName=Object.assign(Object.create(null),{shadow:1,opaque:2,transparent:4,background:8,transmission:16});_nextBit=256;getOrAllocate(e,t){let n=this._bitsByName[e];if(n!==void 0)return t!==void 0&&t!==n&&V(`[@pixi/3d] pass "${e}" already registered with bit ${n}; ignoring explicit bit ${t}.`),n;let r=t??this._nextBit;return t===void 0&&(this._nextBit<<=1),this._bitsByName[e]=r,r}get(e){return this._bitsByName[e]}nameOf(e){return Object.keys(this._bitsByName).find(t=>this._bitsByName[t]===e)}},ht=/^[a-z][A-Za-z0-9]*$/,gt=new Set(`const uniform buffer shared coherent volatile restrict readonly writeonly layout centroid flat smooth patch sample invariant precise break continue do for while switch case default if else in out inout int void bool true false float discard return vec2 vec3 vec4 ivec2 ivec3 ivec4 bvec2 bvec3 bvec4 uint uvec2 uvec3 uvec4 mat2 mat3 mat4 mat2x2 mat2x3 mat2x4 mat3x2 mat3x3 mat3x4 mat4x2 mat4x3 mat4x4 lowp mediump highp precision sampler2D sampler2DShadow sampler2DArray sampler2DArrayShadow isampler2D isampler2DArray usampler2D usampler2DArray sampler2DMS isampler2DMS usampler2DMS sampler2DMSArray isampler2DMSArray usampler2DMSArray sampler3D isampler3D usampler3D samplerCube samplerCubeShadow isamplerCube usamplerCube samplerCubeArray samplerCubeArrayShadow isamplerCubeArray usamplerCubeArray samplerBuffer isamplerBuffer usamplerBuffer image2D iimage2D uimage2D image2DArray iimage2DArray uimage2DArray image3D iimage3D uimage3D imageCube iimageCube uimageCube imageCubeArray iimageCubeArray uimageCubeArray imageBuffer iimageBuffer uimageBuffer struct attribute varying noperspective subroutine common partition active asm class union enum typedef template this resource goto inline noinline public static extern external interface long short half fixed unsigned superp double input output hvec2 hvec3 hvec4 fvec2 fvec3 fvec4 dvec2 dvec3 dvec4 dmat2 dmat3 dmat4 dmat2x2 dmat2x3 dmat2x4 dmat3x2 dmat3x3 dmat3x4 dmat4x2 dmat4x3 dmat4x4 filter sizeof cast namespace using sampler1D sampler1DShadow sampler1DArray sampler1DArrayShadow isampler1D isampler1DArray usampler1D usampler1DArray sampler2DRect sampler2DRectShadow isampler2DRect usampler2DRect sampler3DRect image1D iimage1D uimage1D image1DArray iimage1DArray uimage1DArray image2DRect iimage2DRect uimage2DRect image2DMS iimage2DMS uimage2DMS image2DMSArray iimage2DMSArray uimage2DMSArray alias break case const continue continuing default diagnostic discard else enable false fn for if let loop override requires return struct switch true var while abstract active alignas alignof as asm async attribute auto await become cast catch class coherent common compile concept consteval constexpr constinit crate debugger decltype delete demote do enum explicit export extends extern external fallthrough filter final finally friend from fxgroup get goto groupshared highp impl implements import inline instanceof interface layout lowp macro match mediump meta mod module move mut mutable namespace new nil noexcept noinline nointerpolation noncoherent noperspective null nullptr of operator package packoffset partition pass patch pixelfragment precise precision premerge priv protected pub public readonly ref regardless register require resource restrict self set shared sizeof smooth snorm static std subroutine super target template this throw trait try type typedef typeid typename typeof union unless unorm unsafe unsized use using varying virtual volatile wgsl where with writeonly yield`.split(` `));function _t(e,t){if(!ht.test(e))throw Error(`${t}: '${e}' can't name a fragment output. Start it with a lowercase letter and use only letters and digits, such as "velocity" or "objectId".`);if(gt.has(e))throw Error(`${t}: '${e}' can't name a fragment output, because WGSL or GLSL reserves the word. Pick another name, such as one with a prefix.`)}var vt=Object.freeze([`color`]);function yt(e){let t=Object.create(null),n=Object.create(null);for(let r of e)if(r.outputs)for(let[e,i]of Object.entries(r.outputs)){let a=t[e];if(a===void 0)_t(e,`Bit '${r.name}'`),t[e]=i,n[e]=r.name;else if(a!==i)throw Error(`[collectFragmentOutputs] Output "${e}" is "${a}" in bit "${n[e]}" and "${i}" in bit "${r.name}". Bits that share an output must agree on its type.`)}return t}function bt(e){return e.bindGroups.map(e=>typeof e==`string`?{name:e,ubo:!1}:{name:e.name,ubo:e.ubo??!1})}var xt=new Map;function St(e){return e._contentSnapshot??=JSON.stringify(e,(e,t)=>e.startsWith(`_`)?void 0:t)}function Ct(e){if(e._identityChecked)return;let t=xt.get(e.name);if(t===void 0||t===e)xt.set(e.name,e),e._identityChecked=!0;else if(St(t)===St(e))xt.set(e.name,e),e._identityChecked=!0;else throw Error(`[bitRegistry] Two different shader bits share the name '${e.name}'. Bit names are shader-cache identities, so this would silently serve one bit's compiled shader for the other. Rename one of them — or, if you didn't define a second '${e.name}', two copies of a module/library are loaded.`)}var wt=[{name:`global`,ubo:!0},{name:`camera`,ubo:!1},{name:`batch`,ubo:!1}];function Tt(e){return e.ubo?`\`{ name: '${e.name}', ubo: true }\``:`\`'${e.name}'\``}function Et(e,t){let n=bt(t);for(let t of wt){let{name:r,ubo:i}=t,a=n.find(e=>e.name===r),o=e.find(e=>e.bindings?.[r]);if(o&&!a)throw Error(`The shader bit '${o.name}' declares the '${r}' bind group, but the shader template doesn't list it. Add ${Tt(t)} to the template's \`bindGroups\`.`);if(r===`camera`&&a&&!o)throw Error("The shader template lists a 'camera' bind group but no bit declares it. Leave `includeCamera` on (the default), or list `cameraBit` in the descriptor.");if(a&&a.ubo!==i)throw Error(`The shader template lists the '${r}' bind group ${i?`without`:`with`} \`ubo: true\`. List it as ${Tt(t)} in \`bindGroups\`, because the engine binds '${r}' as ${i?`one uniform block`:`plain uniforms`} on WebGL.`)}}var Dt=0,Ot=new WeakMap,kt=class{bitsGpu;bitsGl;template;overrides;outputLocations;includeGlobal;includeCamera;keyGpu;keyGl;constructor(e){this.bitsGpu=e.bitsGpu??[],this.bitsGl=e.bitsGl??[],this.template=e.template,this.overrides=e.overrides,this.outputLocations=e.outputLocations??vt,this.includeGlobal=e.includeGlobal,this.includeCamera=e.includeCamera,this._updateKeys()}update(e){return this.bitsGpu=e.bitsGpu??[],this.bitsGl=e.bitsGl??[],this.template=e.template,this.overrides=e.overrides,this.outputLocations=e.outputLocations??vt,this.includeGlobal=e.includeGlobal,this.includeCamera=e.includeCamera,this._updateKeys(),this}_updateKeys(){for(let e=0;e<this.bitsGpu.length;e++)Ct(this.bitsGpu[e]);for(let e=0;e<this.bitsGl.length;e++)Ct(this.bitsGl[e]);let e=this.bitsGpu.map(e=>e.name).join(`|`),t=this.bitsGl.map(e=>e.name).join(`|`);if(this.overrides){let n=Object.entries(this.overrides).map(([e,t])=>`${e}=${t}`).join(`,`);e+=`[${n}]`,t+=`[${n}]`}if(this.outputLocations!==vt){let n=Ot.get(this.outputLocations);n===void 0&&(n=`|out:${this.outputLocations.join(`,`)}`,Ot.set(this.outputLocations,n)),e+=n,t+=n}if(this.template){let n=this.template._uid??=Dt++;e+=`|tpl:${n}`,t+=`|tpl:${n}`}this.keyGpu=e,this.keyGl=t}};function At(e){return{shaderDescriptor:e.shaderDescriptor===void 0?void 0:e.shaderDescriptor instanceof kt?e.shaderDescriptor:new kt(e.shaderDescriptor),state:e.state,topology:e.topology}}var jt=class{shader;mergedShader=null;state;topology;batchKey=0;lastGeometryUid=-1;lastMaterialUid=-1;constructor(e,t,n){this.shader=e,this.state=t,this.topology=n}isStaleFor(e){return this.shader._destroyed||this.lastGeometryUid!==e.geometry.uid||this.lastMaterialUid!==e.material.uid}claimBuiltFrom(e){this.lastGeometryUid=e.geometry.uid,this.lastMaterialUid=e.material.uid}};function Mt(e,t){e.blendMode=t.blendMode,e.polygonOffset=t.polygonOffset,e.data=t.data}var Nt=4294967296,Pt=4095,Ft=4096,It=1<<24,Lt=65535,Rt=2**40,zt=255,Bt=2**48,Vt=15,Ht=Bt*16,Ut=8,Wt=new Map,Gt=0;function Kt(e){let t=Wt.get(e);return t===void 0&&(t=Gt++,Wt.set(e,t)),t}var qt=[];function Jt(e,t){let n=Math.floor(e/Nt),r=qt[n];return r||(r=qt[n]=new L,Mt(r,t)),r}function Yt(e,t,n){let r=Kt(n),i=e.geometry,a=i._geometryAtlasAllocation;t.batchKey=r*Nt+i.uid;let o=a?a.atlas.uid<<Ut|i.uid&255:i.uid,s=e.material;e._sortKey=(s.alphaMode===`mask`?Ht:0)+Math.min(s._textures.length,Vt)*Bt+(r&zt)*Rt+(s._textureSetId&Lt)*It+(o&Pt)*Ft+(s.uid&Pt)}var Xt=Object.keys({opaque:!0,transmission:!0,transparent:!0}),Zt=new WeakSet;function Qt(e){if(Zt.has(e))return;let{name:t,bits:n}=e;if(_t(t,`SceneOutput`),t===`color`)throw Error(`SceneOutput: 'color' is the scene colour's own output. Give the output another name.`);for(let r in n){let i=n[r],a=i.outputs?.[t];if(!a)throw Error(`SceneOutput '${t}': bit '${i.name}' for the ${r} pass doesn't declare it. Add \`${t}\` to the bit's \`outputs\`.`);if(r===`transparent`&&a!==`vec4<f32>`&&!e.format.includes(`int`))throw Error(`SceneOutput '${t}': bit '${i.name}' for the transparent pass writes it as ${a}. A blended surface blends what it writes, and WebGPU's blend reads the alpha, so write a float output as vec4<f32>, or give the output an integer format, which never blends.`)}Zt.add(e)}function $t(e,t){if(e===t)return!0;if(e.name!==t.name||e.format!==t.format)return!1;let n=e.clearValue,r=t.clearValue;if(n!==r&&(!n||!r||n[0]!==r[0]||n[1]!==r[1]||n[2]!==r[2]||n[3]!==r[3]))return!1;for(let n=0;n<Xt.length;n++){let r=Xt[n];if(e.bits?.[r]?.name!==t.bits?.[r]?.name)return!1}return!0}function en(e,t=[]){let n=[],r=(e,t)=>{Qt(e);let r=n.find(t=>t.name===e.name);if(!(r&&$t(r,e))){if(r)throw Error(`${t} uses a scene output named '${e.name}', and another pass uses a different one with that name. Share one definition between them, or rename one.`);n.push(e)}};for(let t=0;t<e.length;t++){let n=e[t],i=n.enabled?n.requiredOutputs:void 0;if(i)for(let e=0;e<i.length;e++)r(i[e],n.constructor.name)}for(let e=0;e<t.length;e++)r(t[e],"createDefaultGraph3D's `sceneOutputs`");return n.sort((e,t)=>e.name<t.name?-1:+(e.name>t.name))}function tn(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e[r].bits?.[t];i&&n.push(i)}return n}function nn(e,t,n){if(!t||n)return;let r=t.materialBits;for(let t=0;t<r.length;t++)e.push(r[t]);return t.outputLocations}var J={NONE:0,SHADOW:1,OPAQUE:2,TRANSPARENT:4,BACKGROUND:8,TRANSMISSION:16,BLENDED_REFRACTION:32,MATERIAL_PASS_MASK:54},rn=class{name;description;bit=0;pipe;descriptor;camera;_updatesViewKey=!0;attachedOutputs;materialBits;outputLocations;constructor(e){this.name=e.name,this.description=e.description,this.bit=mt.getOrAllocate(e.name,e.bit),this.descriptor=e.descriptor?At(e.descriptor):void 0,this.camera=e.camera??null,this.attachedOutputs=e.attachedOutputs??[],this.materialBits=tn(this.attachedOutputs,this.name),this.outputLocations=this.attachedOutputs.length>0?[`color`,...this.attachedOutputs.map(e=>e.name)]:vt,this.pipe=e.renderer.renderPipes.view3d}_writeTarget(e){e.writeColor(e.targetColor);for(let t=0;t<this.attachedOutputs.length;t++)e.writeColor(e.getSceneOutput(this.attachedOutputs[t]));e.writeDepth(e.targetDepth)}setup(e){}prepare(e){}render(e){}onRenderableDirty(e,t,n){let r=this.bit,i=t.drawLists[r],a=e.material;n||!this._updatesViewKey?i.drawDirtyId++:(i.move(e),t._editsPending=!0);let o=a._passes[r],s=this.descriptor,c=o&&o.shaderDescriptor||s&&s.shaderDescriptor;if(c){let n=e._passCache[r];if(!n||n.isStaleFor(e)){let i=this.pipe.renderer.material3d.compileShader(c,e,t),l=o&&o.state||s&&s.state||a.state,u=o&&o.topology||s&&s.topology||a.topology||e.geometry.topology;n?(n.shader=i,n.mergedShader=null,n.state=l,n.topology=u,n.claimBuiltFrom(e)):(e._passCache[r]=new jt(i,l,u)).claimBuiltFrom(e)}}let l=e._passCache[r];l&&(Yt(e,l,this.pipe.renderer.material3d.computeBatchKey(e,r)),this._updatesViewKey&&i.view.updateKey(e.uid,e._sortKey))}destroy(){}};function an(e,t){return typeof e==`boolean`?e:e?.[t]??!1}var on=class{items=[];_indexKey;constructor(e){this._indexKey=e}add(e){e[this._indexKey]=this.items.length,this.items.push(e)}remove(e){let t=e[this._indexKey];if(t>-1){let n=this.items.length-1,r=this.items[n];this.items[t]=r,r[this._indexKey]=t,this.items.length=n,e[this._indexKey]=-1}}clear(){for(let e=0;e<this.items.length;e++)this.items[e][this._indexKey]=-1;this.items.length=0}},sn=new Map,cn=0;function ln(e){let t=0x811c9dc5,n=0x9e3779b9;for(let r=0;r<e.length;r++){let i=e[r].source.uid;t=Math.imul(t^i,16777619),n=Math.imul(n+i,0x85ebca6b),n^=n>>>13}let r=(n>>>11)*4294967296+(t>>>0),i=sn.get(r);return i===void 0&&(i=cn++,sn.set(r,i)),i}function un(e){let t=Object.keys(e).map((t,n)=>{let r=T[e[t]];return{name:t,align:r?.align??0,size:r?.size??0,index:n}});t.sort((e,t)=>t.align-e.align||t.size-e.size||e.index-t.index);let n=t.filter(e=>e.align>=8),r=t.filter(e=>e.align>0&&e.align<8),i=t.filter(e=>e.align===0),a={},o=0;for(let t of n)if(a[t.name]=e[t.name],t.align===16&&t.size===12&&o<r.length){let t=r[o++];a[t.name]=e[t.name]}for(let t=o;t<r.length;t++)a[r[t].name]=e[r[t].name];for(let t of i)a[t.name]=e[t.name];return a}function dn(e){return typeof e==`string`?e:e.type}function fn(e){return typeof e==`string`?`both`:e.visibility??`both`}function pn(e){return typeof e==`object`&&typeof e.type!=`string`}function*mn(e,t){for(let[n,r]of Object.entries(e))if(pn(r))for(let[e,t]of Object.entries(r))yield{name:e,spec:t,uniformGroup:n};else yield{name:n,spec:r,uniformGroup:t}}function hn(e){return e.charAt(0).toUpperCase()+e.slice(1)}var gn=new Set(Object.keys({"texture_2d<f32>":!0,"texture_2d<u32>":!0,"texture_2d<i32>":!0,"texture_2d_array<f32>":!0,"texture_3d<f32>":!0,"texture_cube<f32>":!0,"texture_cube_array<f32>":!0,texture_depth_2d:!0,texture_depth_2d_array:!0,texture_depth_cube:!0,texture_depth_cube_array:!0,sampler:!0,sampler_comparison:!0}));function _n(e){return/^storage<.*>$/.test(e)}function vn(e){let t=e.match(/^storage<(\w+(?:<\w+>)?)>$/);return t?t[1]:null}function yn(e){return/^uniform<.*>$/.test(e)}function bn(e){let t=e.match(/^uniform<(\w+)>$/);return t?t[1]:null}var xn=new Set([`f32`,`vec2<f32>`,`vec3<f32>`,`vec4<f32>`,`mat2x2<f32>`,`u32`,`i32`]);function Sn(e){let t={};for(let n of e){let e=n.bindings?.material;if(e)for(let{name:r,spec:i}of mn(e,`material`)){let e=dn(i);if(gn.has(e)||_n(e)||yn(e))continue;if(!xn.has(e))throw Error(`[mergeMaterialStruct] Material field "${r}" in bit "${n.name}" is "${e}". Material fields must be f32, u32, i32, a vec2, vec3 or vec4 of f32, or mat2x2<f32>.`);let a=t[r];a===void 0?t[r]=e:a!==e&&V(`[mergeMaterialStruct] Material field "${r}" redefined by bit "${n.name}" with a different type: "${a}" → "${e}". Keeping original.`)}}return un(t)}function Cn(e){return JSON.stringify(e)}var wn=new Set;j.register({clear:()=>wn.clear()});function Tn(e,...t){wn.has(e)||(wn.add(e),V(...t))}var En=4096,Dn=En*4,On=4095,kn=Math.log2(En);function An(e){return e<=Dn||e%Dn===0?e:e+Dn-e%Dn}function jn(e){let t=e/4,n=Math.min(t,En);return{width:n,height:Math.ceil(t/n)}}function Mn(e){let{width:t,height:n}=jn(e.length);return new E({resource:new Uint32Array(e.buffer),width:t,height:n,format:`rgba32uint`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`})}function Nn(e,t,n){n-t>=4096&&(t&=-4096,n=n+On&-4096),e.update(t,n)}function Pn(e,t,n){Nn(e,Math.floor(t/4),Math.ceil(n/4))}function Fn(e){return`ivec2((${e}) & ${On}, (${e}) >> ${kn})`}function In(e){return`vec2<i32>((${e}) & ${On}, (${e}) >> ${kn})`}function Ln(e){let t=[],n=0;for(var r in e){let i=e[r],a=T[i];a&&(n=Math.ceil(n/a.align)*a.align,t.push({name:r,type:i,offset:n,size:a.size,components:a.size/4}),n+=a.size)}return{elements:t,size:n}}var Rn=new Map,zn=16;function Bn(e,t){let n=Rn.get(t);if(n)return n;let r=Ln(e),i=Math.max(1,Math.ceil(r.size/zn))*zn;class a{_f32;_u32;_material;_views=Object.create(null);constructor(e){this._material=e;let t=new ArrayBuffer(i);this._f32=new Float32Array(t),this._u32=new Uint32Array(t)}}let o=a.prototype;for(let e of r.elements){let t=e.offset/4,{components:n}=e;if(n===1){let n=e.type===`u32`||e.type===`i32`;Object.defineProperty(o,e.name,{enumerable:!0,get(){return(n?this._u32:this._f32)[t]},set(e){let r=n?this._u32:this._f32;r[t]!==(n?e:Math.fround(e))&&(r[t]=e,this._material.update())}})}else{let r=t+n,i=e.name;Object.defineProperty(o,i,{enumerable:!0,get(){return this._views[i]??=this._f32.subarray(t,r)},set(e){(this._views[i]??=this._f32.subarray(t,r)).set(e),this._material.update()}})}}let s=a;return Rn.set(t,s),s}var Vn=new Map;function Hn(e){let t=e.join(`
`),n=Vn.get(t);if(n)return n;class r{_material;constructor(e){this._material=e,Object.seal(this)}}return e.forEach((e,t)=>{Object.defineProperty(r.prototype,e,{get(){return this._material._textures[t]},set(e){this._material._setTextureSlot(t,e)},enumerable:!0,configurable:!1})}),n=r,Vn.set(t,n),n}function Un(e){let t=e,n=t.resources,r=e._resourceKeys;for(let e=0;e<r.length;e++){let i=r[e],a=n[i];if(!a)continue;if(a.destroyed){n[i]=null,t._rekey(i,-1);continue}let o=a._resourceId;t._keyedIds[i]!==o&&t._rekey(i,o)}}function Wn(e){return{structSnapshot:Cn(Sn(e)),textureNames:Kn(e)}}function Gn(e,t){let n=e.structSnapshot;if(n!==t._materialStructSnapshot)throw Error(`[validateMaterialStruct] Compiled Material struct does not match the material's construction-time layout.\n  compiled:     ${n}\n  construction: ${t._materialStructSnapshot}\nMaterial-group struct fields may only come from construction-pinned bits — a per-mesh/per-view bit is declaring \`bindings.material\` fields, or a custom getPrimaryDescriptor diverges from its constructor.`)}function Kn(e){let t=[];for(let n of e)if(n.textures)for(let e of n.textures)t.push(e);return t}function qn(e,t){let n=e.textureNames;for(let e=0;e<n.length;e++)if(t._slotByName[n[e]]!==e)throw Error(`[validateMaterialTextureSlots] Shader texture slots do not match the material's derived layout. Shader order: [${n.join(`, `)}]; material slots: ${JSON.stringify(t._slotByName)}. Every texture-bearing bit must be part of the material's texture derivation.`);if(n.length!==t._textures.length)throw Error(`[validateMaterialTextureSlots] Material allocates ${t._textures.length} texture slot(s) but the shader declares ${n.length} ([${n.join(`, `)}]). Slots and bit declarations must derive together.`)}function Jn(){let e=new L;return e.depthTest=!0,e.blend=!1,e.culling=!0,e}var Yn=0,Xn=new Float32Array([1,0,0,1]),Zn=`unknown`;function Qn(e){if(e.rotate!==0)return!1;if(e.noFrame)return!0;let t=e.frame;return t.x===0&&t.y===0&&t.width===e.source.width&&t.height===e.source.height}function $n(e){return e**2.2}function er(e){return e**(1/2.2)}function tr(e,t,n,r=1){e[t]=$n(n.red)*r,e[t+1]=$n(n.green)*r,e[t+2]=$n(n.blue)*r}function nr(e,t,n,r){e[t]+=$n(n.red)*r,e[t+1]+=$n(n.green)*r,e[t+2]+=$n(n.blue)*r}function rr(e){return typeof e==`object`&&!!e&&Object.getPrototypeOf(e)===Object.prototype}var ir=new Set([`baseColor`,`displayBaseColor`,`alphaCutoff`,`uvTransformRow0`,`uvOffset`]),ar=class e{static _empty=null;static get EMPTY(){return e._empty??=(()=>{let t=new e;return t.destroy=re,t})()}uid=Yn++;state;destroyed=!1;topology;_textures=[];_captureTick=-1;_slotByName=Object.create(null);_bindGroup=null;_mergedBindGroup=null;_textureSetId=0;_baseColorLinear=new Float32Array([1,1,1]);_baseColorTint=0xffffff;_alpha=1;_alphaCutoff=.5;_alphaMode=`opaque`;_passBit=J.OPAQUE;_meshes=new on(`_materialMeshIndex`);_materialIndex=-1;_lastTextureDirtyId=-1;_uniformResource=null;_descriptorDirtyId=0;doubleSided;_skipsToneCurve=!1;colorSpace=`linear`;fog;flatShading;vertexColors=!1;lit=!0;label;_uvTransformRow0;_uvOffset;_uvTransformExplicit;_uvTransform;_initialUvTransform;_materialStructSnapshot=`{}`;data;textures;_uploadQueue=null;_storeQueued=!1;update(){this._uploadQueue?.enqueueDirty(this)}_variantDirty=!0;_passes={};extraBits;_descriptorOptions;_descriptor;constructor(e={}){if(e.baseColor!==void 0&&(this.baseColor=e.baseColor),this._alpha=e.alpha??1,this._alphaCutoff=e.alphaCutoff??.5,this.state=Jn(),this.alphaMode=e.alphaMode??`opaque`,this.doubleSided=e.doubleSided??!1,this.state.culling=!this.doubleSided,this.flatShading=e.flatShading??!1,this.fog=e.fog??!0,this.label=e.label,this.vertexColors=e.vertexColors??!1,this.extraBits=e.extraBits??[],this._uvTransformExplicit=!!e.uvTransform,this._initialUvTransform=e.uvTransform,e.descriptor){let t=this._descriptorOptions=e.descriptor,n=this.extraBits;this._descriptor=new kt(n.length===0?t:{...t,bitsGpu:[...t.bitsGpu??[],...n],bitsGl:[...t.bitsGl??[],...n]}),this._deriveLayoutFromBits(this._descriptor.bitsGpu,{baseColor:e.baseColorTexture,...e.textures});let r=Kn(this._descriptor.bitsGl).join(`|`),i=Kn(this._descriptor.bitsGpu).join(`|`);if(r!==i)throw Error(`[BaseMaterial3D] descriptor.bitsGl declares textures [${r}] but bitsGpu declares [${i}]. Both backends bind from the same derived slots, so the sequences must match.`)}if(e.passes)for(let t in e.passes){let n=e.passes[t];if(!n)continue;let r=mt.getOrAllocate(t);n!==!0&&(this._passes[r]=At(n)),this._passBit|=r}this.topology=e.topology,this.data??=new(Bn({},`{}`))(this)}_getBindGroup(){let e=this._bindGroup,t=this._textures;if(e||(e=this._bindGroup=new s,this._refreshTextureBindingsOf(e)),this._materialStructSnapshot!==`{}`){let n=this._uploadQueue;if(!n)throw Error(`[BaseMaterial3D] _getBindGroup on a material no store has registered; a mesh drawing it registers it first`);let r=t.length*2,i=n.uniformResource(this);e.getResource(r)!==i&&e.setResourceUnwatched(i,r)}return e}_getMergedBindGroup(){let e=this._mergedBindGroup;return e||(e=this._mergedBindGroup=new s,this._refreshTextureBindingsOf(e)),e}_deriveLayoutFromBits(e,t={}){let n=this._textures;n.length=0,this._slotByName=Object.create(null);let r=Sn(e);this._materialStructSnapshot=Cn(r),this.data=new(Bn(r,this._materialStructSnapshot))(this);let i=this.data.baseColor;i&&(i.set(this._baseColorLinear),i[3]=this._alpha);let a=this.data.displayBaseColor;if(a){for(let e=0;e<3;e++)a[e]=er(this._baseColorLinear[e]);a[3]=this._alpha}typeof this.data.alphaCutoff==`number`&&(this.data.alphaCutoff=this._alphaCutoff),this.data.uvTransformRow0!==void 0&&(this._uvTransformRow0=this.data.uvTransformRow0,this._uvOffset=this.data.uvOffset,this._uvTransformRow0.set(Xn),this._initialUvTransform&&=(this.uvTransform=this._initialUvTransform,void 0));let o=[];for(let r of e)if(r.textures)for(let e of r.textures){if(this._slotByName[e]!==void 0)throw Error(`[BaseMaterial3D] Duplicate texture '${e}' — bit "${r.name}" redeclares a name another bit in this material already claimed.`);this._slotByName[e]=n.length,n.push(t[e]??I.WHITE),o.push(e)}this.textures=new(Hn(o))(this),this._textureSetId=ln(n),this._deriveUvFrame()}_setTextureSlot(e,t){let n=this._textures[e];n!==t&&(this._textures[e]=t,n?.source!==t.source&&(this._textureSetId=ln(this._textures),this._releaseBindGroup(),this._markDescriptorDirty()),e===this._slotByName.baseColor?this._deriveUvFrame():this._uvTransformRow0&&!Qn(t)&&!this._frameMatchesTransform(t)&&Tn(`pixijs-3d-uv-frame-secondary`,`[@pixi/3d] A framed texture landed in a non-baseColor slot but the material UV transform (derived from the baseColor slot, or set explicitly) doesn't match its frame. The shared transform cannot serve per-slot frames — pack secondary maps to match the baseColor frame.`))}getPrimaryDescriptor(e){return this._descriptor}enablePass(e){let t=this._passBit;this._passBit|=mt.getOrAllocate(e),this._passBit!==t&&this._markDescriptorDirty()}disablePass(e){let t=mt.get(e);if(t===void 0||(this._passBit&t)===0)return;this._passBit&=~t;let n=this._meshes.items;for(let e=0;e<n.length;e++)n[e]._queueMeshUpdate()}_markDescriptorDirty(){this._descriptorDirtyId++;let e=this._meshes.items;for(let t=0;t<e.length;t++)e[t]._markBatchDirty()}_invalidateDescriptor(){this._variantDirty=!0,this._markDescriptorDirty()}get alphaMode(){return this._alphaMode}set alphaMode(e){if(this._alphaMode===e)return;this._alphaMode=e;let t=e===`blend`;this.state.blend=t,this.state.depthMask=!t;let n=J.OPAQUE|J.TRANSPARENT;this._passBit=this._passBit&~n|(t?J.TRANSPARENT:J.OPAQUE),this.update(),this._invalidateDescriptor()}get baseColor(){return this._baseColorTint}set baseColor(e){let t=B.shared.setValue(e);this._baseColorTint=t.toNumber(),tr(this._baseColorLinear,0,t);let n=this.data?.baseColor;if(n){n.set(this._baseColorLinear);let e=this.data.displayBaseColor;e&&t.toRgbArray(e),this.update()}}get alpha(){return this._alpha}set alpha(e){if(this._alpha===e)return;this._alpha=e;let t=this.data?.baseColor;if(t){t[3]=e;let n=this.data.displayBaseColor;n&&(n[3]=e),this.update()}}get alphaCutoff(){return this._alphaCutoff}set alphaCutoff(e){this._alphaCutoff!==e&&(this._alphaCutoff=e,typeof this.data?.alphaCutoff==`number`&&(this.data.alphaCutoff=e))}get uvTransform(){return this._uvTransform}set uvTransform(e){this._uvTransformRow0?e?(this._uvTransformExplicit=!0,this._uvTransform??=new N,this._uvTransform.copyFrom(e),this._uvTransformRow0[0]=e.a,this._uvTransformRow0[1]=e.b,this._uvTransformRow0[2]=e.c,this._uvTransformRow0[3]=e.d,this._uvOffset[0]=e.tx,this._uvOffset[1]=e.ty,this.update()):(this._uvTransformExplicit=!1,this._uvTransform=void 0,this._uvTransformRow0.set(Xn),this._uvOffset.fill(0),this.update(),this._deriveUvFrame()):e&&V(`BaseMaterial3D: uvTransform is inert — this material's descriptor bits declare no uvTransform fields (include uvTransformBit to enable it).`)}_deriveUvFrame(){let e=this._uvTransformRow0,t=this._uvOffset;if(!e||!t)return;let n=this._slotByName.baseColor,r=n===void 0?void 0:this._textures[n],i=r!==void 0&&!Qn(r);if(this._uvTransformExplicit){i&&Tn(`pixijs-3d-uv-frame-explicit`,`[@pixi/3d] A framed baseColor texture was assigned but the material has an explicit uvTransform, which wins — the frame is not applied. Clear material.uvTransform to derive from the texture frame.`);return}let a=1,o=0,s=0,c=1,l=0,u=0;if(i){r.trim&&Tn(`pixijs-3d-uv-frame-trimmed`,`[@pixi/3d] The baseColor texture is trimmed. Trims describe where a sprite quad shrank and cannot map onto arbitrary mesh UVs — the trim is ignored; only the frame applies. Pack 3D textures without trimming.`);let e=r.uvs;a=Math.fround(e.x1-e.x0),o=Math.fround(e.x3-e.x0),s=Math.fround(e.y1-e.y0),c=Math.fround(e.y3-e.y0),l=Math.fround(e.x0),u=Math.fround(e.y0)}(e[0]!==a||e[1]!==o||e[2]!==s||e[3]!==c||t[0]!==l||t[1]!==u)&&(e[0]=a,e[1]=o,e[2]=s,e[3]=c,t[0]=l,t[1]=u,this.update())}_frameMatchesTransform(e){let t=this._uvTransformRow0,n=this._uvOffset,r=e.uvs;return t[0]===Math.fround(r.x1-r.x0)&&t[1]===Math.fround(r.x3-r.x0)&&t[2]===Math.fround(r.y1-r.y0)&&t[3]===Math.fround(r.y3-r.y0)&&n[0]===Math.fround(r.x0)&&n[1]===Math.fround(r.y0)}clone(t){let n=this._toOptions(),r=O(t??{});for(let[e,t]of Object.entries(r)){let r=n[e];n[e]=e!==`descriptor`&&rr(t)&&rr(r)?{...r,...O(t)}:t}let i=this.extraBits,a=r.extraBits?.filter(e=>!i.some(t=>t.name===e.name))??[];n.extraBits=[...i,...a];let o=new this.constructor(n),s=o.data;if(this._toOptions===e.prototype._toOptions){for(let e of Object.keys(Object.getPrototypeOf(this.data)))!ir.has(e)&&e in s&&(s[e]=this.data[e]);let e=r.textures??{};for(let t in this._slotByName){let n=o._slotByName[t],i=t===`baseColor`?r.baseColorTexture??e.baseColor:e[t];n!==void 0&&i===void 0&&o._setTextureSlot(n,this._textures[this._slotByName[t]])}}else for(let e of i)for(let t in e.bindings?.material)s[t]=this.data[t];let c=o.state,{blend:l,depthMask:u,culling:d,blendMode:f}=c;return Mt(c,this.state),`alphaMode`in r&&(c.blend=l,c.depthMask=u),`doubleSided`in r&&(c.culling=d),`blendMode`in r&&(c.blendMode=f),o.colorSpace=this.colorSpace,o.lit=this.lit,o}_toOptions(){let e={};for(let t=this._passBit&~J.MATERIAL_PASS_MASK;t;t&=t-1){let n=t&-t,r=mt.nameOf(n);r&&(e[r]=this._passes[n]??!0)}let t={};for(let e of Kn(this.extraBits))t[e]=this._textures[this._slotByName[e]];return{label:this.label,descriptor:this._descriptorOptions,baseColor:this.baseColor,alpha:this.alpha,baseColorTexture:this._textures[this._slotByName.baseColor],textures:t,alphaMode:this.alphaMode,alphaCutoff:this.alphaCutoff,doubleSided:this.doubleSided,flatShading:this.flatShading,fog:this.fog,vertexColors:this.vertexColors,topology:this.topology,passes:e,uvTransform:this._uvTransformExplicit?this.uvTransform:void 0}}unload(){if(this.destroyed)return;this._releaseBindGroup(),this._markDescriptorDirty();let e=new Set;for(let t of this._textures){if(!t||_e.has(t))continue;let n=t.source;n&&!e.has(n)&&(e.add(n),n.uploadMethodId!==Zn&&n.unload())}}destroy(e){if(!this.destroyed){if(this.destroyed=!0,this._releaseBindGroup(),an(e,`texture`)){let t=an(e,`textureSource`)?new Set:void 0;for(let e of this._textures)if(e&&!_e.has(e)){if(t){let n=e.source;e.destroy(!1),n&&!t.has(n)&&(t.add(n),n.destroy())}else e.destroy(!1)}}this._uploadQueue?.remove(this),this._uploadQueue=null,this._storeQueued=!1,this._meshes.clear(),this._uniformResource?.destroy(!1),this._uniformResource=null,this.data=null,this.textures=null,this._textures=null,this._slotByName=null,this._descriptor=void 0,this._passes=null,this._uvTransformRow0=void 0,this._uvOffset=void 0,this._descriptorOptions=null}}_refreshTextureBindings(){this._bindGroup&&this._refreshTextureBindingsOf(this._bindGroup),this._mergedBindGroup&&this._refreshTextureBindingsOf(this._mergedBindGroup)}_refreshTextureBindingsOf(e){let t=this._textures;for(let n=0;n<t.length;n++){let r=t[n].source;e.setResourceUnwatched(r,n*2),r.style&&e.setResourceUnwatched(r.style,n*2+1)}Un(e)}_releaseBindGroup(){this._bindGroup=null,this._mergedBindGroup=null}},or={x:0,y:1,z:0},sr=new B,cr=new B;function lr(e,t,n,r){let i=e.intensity??1;tr(t,0,sr.setValue(e.skyColor),i),tr(n,0,cr.setValue(e.groundColor),i);let a=e.up??or,o=a.x*a.x+a.y*a.y+a.z*a.z,s=o>0?1/Math.sqrt(o):0;r[0]=a.x*s,r[1]=a.y*s,r[2]=a.z*s}var ur=class{static extension={type:[H.WebGLSystem],name:`lighting3d`};_renderer;constructor(e){this._renderer=e}update(e,t){let n=e.passByBit[J.SHADOW];n?.beginFrame(e);let r=pt(e,this._renderer).globalUniformGroup.uniforms,i=r.uGlobalLightParams;i[0]=0,i[1]=0,i[2]=0;let a=e.environment;a!==null&&!(a instanceof F)&&lr(a,r.uHemisphereSky,r.uHemisphereGround,r.uHemisphereUp);let o=e._lightDataList;o.reset();for(let r=0;r<t.length;r++){let a=t[r];a._worldVisible&&(a.type===`ambient`?nr(i,0,a.color,a.intensity):o.count>=32||(n?.prepareShadow(a,e),o.add(a)))}i[3]=o.count}};function dr(e){let t=e?` * 2`:``;return{name:e?`morphTargetNormalGl`:`morphTargetGl`,bindings:{global:{uMorphTexture:`texture_2d<f32>`,uGeometryTexture:`texture_2d<u32>`}},gl:{vertex:{header:`
        vec4 fetchMorphTexel(int texel) {
          return texelFetch(uMorphTexture, ${Fn(`texel`)}, 0);
        }

        float fetchMorphWeight(int index) {
          return fetchMorphTexel(index >> 2)[index & 3];
        }

        uvec4 fetchGeometryMorphFacts(int geometryIndex) {
          int texel = geometryIndex * 2 + 1;
          return texelFetch(uGeometryTexture, ${Fn(`texel`)}, 0);
        }
      `,input:`
        if (morphData.x != 0.0) {
          uvec4 morphFacts = fetchGeometryMorphFacts(int(morphData.y));
          int morphTargetCount = int(morphFacts.y);
          int vidLocal = gl_VertexID - int(morphFacts.z);
          int morphDeltaTexel = int(morphFacts.x) / 4 + vidLocal * morphTargetCount${t};
          int morphWeightIndex = int(morphData.x);
          vec3 morphedPosition = position.xyz;${e?`
          vec3 morphedNormal = normal;`:``}
          for (int morphIndex = 0; morphIndex < morphTargetCount; morphIndex++) {
            float morphWeight = fetchMorphWeight(morphWeightIndex + morphIndex);
            if (morphWeight != 0.0) {
              morphedPosition += fetchMorphTexel(morphDeltaTexel + morphIndex${t}).xyz * morphWeight;${e?`
              morphedNormal += fetchMorphTexel(morphDeltaTexel + morphIndex * 2 + 1).xyz * morphWeight;`:``}
            }
          }
          position = vec4(morphedPosition, position.w);${e?`
          normal = normalize(morphedNormal);`:``}
        }
      `}}}}var fr=dr(!1),pr=dr(!0),mr={hard:[[0,0]],pcf:[[-1,-1],[1,-1],[-1,1],[1,1]],"pcf-high":[[-2,-2],[0,-2],[2,-2],[-2,0],[0,0],[2,0],[-2,2],[0,2],[2,2]]};function hr(e){return Number.isInteger(e)?`${e}.0`:`${e}`}function gr(e){let t=e.some(([e,t])=>e!==0||t!==0),n=([e,t])=>e===0&&t===0?`uv`:`uv + vec2(${hr(e)}, ${hr(t)}) * texelSize`,r=[`      float currentDepth = depth - params.x;`];if(t&&r.push(`      float texelSize = 1.0 / params.z;`),r.push(`      float fl = float(layer);`,``),e.length===1)r.push(`      return texture(uShadowMap, vec4(${n(e[0])}, fl, currentDepth));`);else{let t=e.map(e=>`        texture(uShadowMap, vec4(${n(e)}, fl, currentDepth))`).join(` +
`);r.push(`      float shadow =\n${t};`,``,`      return shadow / ${hr(e.length)};`)}return r.join(`
`)}function _r(e){return{name:`shadowGl:${e}`,structs:{ShadowData:lt},bindings:{global:{uShadowMap:`texture_depth_2d_array`,uShadowData:`array<vec4<f32>, 96>`}},gl:{header:`

    ShadowData getShadowData(int index) {
      int offset = index * 6;
      ShadowData sd;
      sd.lightSpaceMatrix = mat4(
        uShadowData[offset + 0],
        uShadowData[offset + 1],
        uShadowData[offset + 2],
        uShadowData[offset + 3]
      );
      sd.shadowParams = uShadowData[offset + 4];
      sd.cascadeSplits = uShadowData[offset + 5];
      return sd;
    }

    float sampleShadowLayer(int layer, mat4 lightSpaceMatrix, vec3 worldPos, vec3 normal, vec3 params, float NdotL) {
      vec3 biasedPos = worldPos + normal * (params.y * (1.0 - NdotL));
      vec4 lightSpacePos = lightSpaceMatrix * vec4(biasedPos, 1.0);
      vec3 projPos = lightSpacePos.xyz / lightSpacePos.w;

      vec2 uv = projPos.xy * 0.5 + 0.5;
      float depth = projPos.z * 0.5 + 0.5;

      vec3 uvd = vec3(uv, depth);
      if (any(notEqual(clamp(uvd, 0.0, 1.0), uvd))) {
        return 1.0;
      }

${gr(mr[e])}
    }

    float calculateShadow(
      Light light,
      vec3 worldPos,
      vec3 normal,
      float NdotL
    ) {
      int baseIndex = int(light.shadowDataIndex);

      if (baseIndex == -1) {
        return 1.0;
      }

      ShadowData base = getShadowData(baseIndex);
      int last = int(base.shadowParams.w) - 1;

      if (last < 1) {
        return sampleShadowLayer(baseIndex, base.lightSpaceMatrix, worldPos, normal, base.shadowParams.xyz, NdotL);
      }

      float viewDepth = -(uViewMatrix * vec4(worldPos, 1.0)).z;
      vec3 splits = base.cascadeSplits.xyz;

      vec3 crossed = step(splits, vec3(viewDepth));
      int cascadeIndex = int(min(dot(crossed, vec3(1.0)), float(last)));

      int idx = baseIndex + cascadeIndex;
      ShadowData sd = getShadowData(idx);
      float shadow = sampleShadowLayer(idx, sd.lightSpaceMatrix, worldPos, normal, sd.shadowParams.xyz, NdotL);

      if (cascadeIndex == last) {
        return shadow;
      }

      vec3 hot = vec3(float(cascadeIndex == 0), float(cascadeIndex == 1), float(cascadeIndex == 2));
      float splitFar = dot(splits, hot);
      float splitNear = dot(splits, vec3(hot.y, hot.z, 0.0));

      float band = max((splitFar - splitNear) * ${hr(Pe)}, 1e-4);
      float blend = clamp((viewDepth - splitFar + band) / band, 0.0, 1.0);

      if (blend <= 0.0) {
        return shadow;
      }

      ShadowData nd = getShadowData(idx + 1);
      float next = sampleShadowLayer(idx + 1, nd.lightSpaceMatrix, worldPos, normal, nd.shadowParams.xyz, NdotL);

      return mix(shadow, next, blend);
    }
  `}}}var vr={hard:_r(`hard`),pcf:_r(`pcf`),"pcf-high":_r(`pcf-high`)},yr={name:`skinningGl`,attributes:{aJoints:`uint8x4`,aWeights:`float32x4`},bindings:{global:{uBonePitTexture:`texture_2d<f32>`}},gl:{vertex:{header:`
        void getBoneRows(uint jointIndex, uint bonePitIndex, out vec4 r0, out vec4 r1, out vec4 r2) {
          int baseTexel = int(bonePitIndex + jointIndex) * 3;

          r0 = texelFetch(uBonePitTexture, ${Fn(`baseTexel`)}, 0);
          r1 = texelFetch(uBonePitTexture, ${Fn(`baseTexel + 1`)}, 0);
          r2 = texelFetch(uBonePitTexture, ${Fn(`baseTexel + 2`)}, 0);
        }
      `,input:`
        vec4 skinRow0, skinRow1, skinRow2;
        vec4 b0, b1, b2;

        getBoneRows(uint(aJoints.x), uint(bonePitIndex), b0, b1, b2);
        skinRow0 = b0 * aWeights.x;
        skinRow1 = b1 * aWeights.x;
        skinRow2 = b2 * aWeights.x;

        getBoneRows(uint(aJoints.y), uint(bonePitIndex), b0, b1, b2);
        skinRow0 += b0 * aWeights.y;
        skinRow1 += b1 * aWeights.y;
        skinRow2 += b2 * aWeights.y;

        getBoneRows(uint(aJoints.z), uint(bonePitIndex), b0, b1, b2);
        skinRow0 += b0 * aWeights.z;
        skinRow1 += b1 * aWeights.z;
        skinRow2 += b2 * aWeights.z;

        getBoneRows(uint(aJoints.w), uint(bonePitIndex), b0, b1, b2);
        skinRow0 += b0 * aWeights.w;
        skinRow1 += b1 * aWeights.w;
        skinRow2 += b2 * aWeights.w;

        position = vec4(dot(skinRow0, position), dot(skinRow1, position), dot(skinRow2, position), position.w);
        normal = vec3(dot(skinRow0.xyz, normal), dot(skinRow1.xyz, normal), dot(skinRow2.xyz, normal));
        tangent = vec3(dot(skinRow0.xyz, tangent), dot(skinRow1.xyz, tangent), dot(skinRow2.xyz, tangent));
      `}}},br={float32:`float`,float32x2:`vec2`,float32x3:`vec3`,float32x4:`vec4`,sint32:`int`,sint32x2:`ivec2`,sint32x3:`ivec3`,sint32x4:`ivec4`,uint32:`uint`,uint32x2:`uvec2`,uint32x3:`uvec3`,uint32x4:`uvec4`,float16x2:`vec2`,float16x4:`vec4`,unorm8x2:`vec2`,unorm8x4:`vec4`,snorm8x2:`vec2`,snorm8x4:`vec4`,uint8x2:`uvec2`,uint8x4:`uvec4`,sint8x2:`ivec2`,sint8x4:`ivec4`,unorm16x2:`vec2`,unorm16x4:`vec4`,snorm16x2:`vec2`,snorm16x4:`vec4`,uint16x2:`uvec2`,uint16x4:`uvec4`,sint16x2:`ivec2`,sint16x4:`ivec4`};function xr(e){return br[e]||(V(`[compileAttributesGlsl] Unknown vertex format: "${e}"`),`vec4`)}function Sr(e,t,n){V(`[compileAttributesGlsl] Attribute "${e}" redefined with different format: "${n}" → "${t}". Keeping original.`)}function Cr(e,t={}){let{useLocations:n=!0}=t,r=new Map;for(let t of e)if(t.attributes)for(let[e,n]of Object.entries(t.attributes))r.has(e)?r.get(e)!==n&&Sr(e,n,r.get(e)):r.set(e,n);let i=[],a=0;for(let[e,t]of r){let r=xr(t);n?i.push(`layout(location = ${a++}) in ${r} ${e};`):i.push(`in ${r} ${e};`)}return i.join(`
`)}var wr={collectData(e){if(e.stage===`vertex`){let t=e.data.glsl??={};t.attributes??=Cr(e.bits,{useLocations:e.glslOptions?.useLocations})}},injectCode(e){return e.stage===`vertex`?{header:e.data.glsl.attributes}:{}}},Tr={f32:`float`,i32:`int`,u32:`uint`,"vec2<f32>":`vec2`,"vec3<f32>":`vec3`,"vec4<f32>":`vec4`,"vec2<i32>":`ivec2`,"vec3<i32>":`ivec3`,"vec4<i32>":`ivec4`,"vec2<u32>":`uvec2`,"vec3<u32>":`uvec3`,"vec4<u32>":`uvec4`},Er={...Tr,bool:`bool`,"mat2x2<f32>":`mat2`,"mat3x3<f32>":`mat3`,"mat4x4<f32>":`mat4`,"mat2x3<f32>":`mat2x3`,"mat2x4<f32>":`mat2x4`,"mat3x2<f32>":`mat3x2`,"mat3x4<f32>":`mat3x4`,"mat4x2<f32>":`mat4x2`,"mat4x3<f32>":`mat4x3`,"texture_2d<f32>":`sampler2D`,"texture_2d<u32>":`usampler2D`,"texture_2d<i32>":`isampler2D`,"texture_2d_array<f32>":`sampler2DArray`,"texture_3d<f32>":`sampler3D`,"texture_cube<f32>":`samplerCube`,texture_depth_2d:`sampler2DShadow`,texture_depth_2d_array:`sampler2DArrayShadow`,texture_depth_cube:`samplerCubeShadow`,texture_depth_cube_array:`samplerCubeArrayShadow`,sampler:``,sampler_comparison:``};function Dr(e){let t=e.match(/^array<(.+),\s*(\d+)>$/);return t?{baseType:t[1],size:t[2]}:null}function Or(e){let t=Dr(e);if(t){let e=Er[t.baseType]??t.baseType;return e?{glslType:e,arraySize:t.size}:null}let n=Er[e];return n===void 0?e:n||null}var kr=new Set([`sampler2D`,`usampler2D`,`isampler2D`,`sampler2DArray`,`sampler3D`,`samplerCube`,`sampler2DShadow`,`sampler2DArrayShadow`,`samplerCubeShadow`,`samplerCubeArrayShadow`]);function Ar(e){return`u${hn(e)}`}function jr(e,t){return`${e}_${t}`}function Mr(e){let t=Dr(e),n=t?t.baseType:e;return/^mat[234]x2</.test(n)?!t&&n===`mat2x2<f32>`:!t||n.startsWith(`vec4`)||n.startsWith(`mat`)}function Nr(e){let t=Er[e];return t===void 0?e:t||e}function Pr(e,t,n){V(`[collectBindingsGlsl] Binding "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function Fr(e,t){let n=bt(t),r=Object.create(null);for(let{name:e}of n)r[e]={uniformGroups:Object.create(null),resources:Object.create(null),uniformBuffers:Object.create(null)};let i=Object.create(null);for(let t of e)if(t.structs)for(let[e,n]of Object.entries(t.structs))e in i||(i[e]=n);for(let t of e)if(t.bindings)for(let[e,n]of Object.entries(t.bindings)){if(!n)continue;let a=hn(e),o=e in r;for(let{name:s,spec:c,uniformGroup:l}of mn(n,e)){let n=dn(c);if(_n(n))continue;if(yn(n)){if(!o)continue;let a=bn(n);if(!a){V(`[collectBindingsGlsl] Bit "${t.name}" binding "${s}" has invalid uniform buffer type: "${n}". Expected format: uniform<StructName>`);continue}let c=r[e].uniformBuffers;s in c?c[s]!==a&&Pr(s,a,c[s]):(c[s]=a,i[a]??={});continue}let u=Or(n);if(!u)continue;let d=typeof u==`object`,f=d?u.glslType:u,p=d?u.arraySize:void 0;if(kr.has(f)){if(o){let t=r[e].resources;s in t?t[s]!==f&&Pr(s,f,t[s]):t[s]=f}}else{let t=o?l:e;if(o){let n=r[e].uniformGroups[t]??=Object.create(null);s in n||(n[s]={glslType:f,arraySize:p})}if(t!==e)continue;a in i||(i[a]={});let c=i[a];c[s]&&c[s]!==n?Pr(s,n,c[s]):c[s]=n}}}return{groups:n,bindGroups:r,structs:i}}function Ir(e,t,n){if(!Mr(n))throw Error(`[emitBindingsGlsl] Field "${t}" of uniform block "${e}" is "${n}", which std140 lays out differently from WGSL. A buffer-backed block takes scalars, vectors, mat2x2<f32>, matrices of vec3 or vec4 columns, and arrays of 16-byte elements.`);if(n===`mat2x2<f32>`)return[`  vec2 ${jr(t,0)};`,`  vec2 ${jr(t,1)};`];let r=Or(n);return[`  ${Lr(t,typeof r==`object`?r:{glslType:r})};`]}function Lr(e,t){return t.arraySize?`${t.glslType} ${e}[${t.arraySize}]`:`${t.glslType} ${e}`}function Rr(e,t){let{groups:n,bindGroups:r}=e;for(let e in r){let{uniformBuffers:n}=r[e];for(let e in n){let r=n[e];if(Object.keys(t[r]??{}).length===0)throw Error(`[emitBindingsGlsl] Binding "${e}" is "uniform<${r}>", but no bit declares fields for a "${r}" struct.`)}}let i=[];for(let e in t){let n=e.charAt(0).toLowerCase()+e.slice(1);if(r[n]?.uniformGroups[n])continue;let a=t[e];i.push(`struct ${e} {`);for(let[e,t]of Object.entries(a))i.push(`  ${Nr(t)} ${e};`);i.push(`};`)}for(let{name:e,ubo:a}of n){let n=r[e],o=n.uniformGroups[e];if(o&&a){i.push(`layout(std140) uniform ${e} {`);for(let e in o)i.push(`  ${Lr(e,o[e])};`);i.push(`};`)}else if(o)for(let e in o)i.push(`uniform ${Lr(e,o[e])};`);for(let e in n.resources)i.push(`uniform ${n.resources[e]} ${e};`);for(let e in n.uniformBuffers){let r=t[n.uniformBuffers[e]];i.push(`layout(std140) uniform ${e} {`);for(let t in r)i.push(...Ir(e,t,r[t]));i.push(`} ${Ar(e)};`)}for(let t in n.uniformGroups){if(t===e)continue;let r=n.uniformGroups[t];for(let e in r)i.push(`uniform ${Lr(e,r[e])};`)}}return i.join(`
`)}var zr={collectData(e){let t=e.data.glsl??={};t.bindingGroups===void 0&&(t.bindingGroups=Fr(e.bits,e.template),e.data.structs=t.bindingGroups.structs)},injectCode(e){let t=e.data.glsl;return t.bindings??=Rr(t.bindingGroups,e.data.structs),{header:t.bindings}}},Br=`{{writeOutputs}}`;function Vr(e){return`frag${e[0].toUpperCase()}${e.slice(1)}`}function Hr(e,t){let n=[`struct Outputs {`];for(let t in e)n.push(`  ${Tr[e[t]]} ${t};`);n.push(`};`,``);for(let r=0;r<t.length;r++)e[t[r]]&&n.push(`layout(location = ${r}) out ${Tr[e[t[r]]]} ${Vr(t[r])};`);return n.join(`
`)}var Ur={collectData(e){e.templateString.includes(Br)&&(e.data.outputs=yt(e.bits))},injectCode(e){let t=e.data.outputs;if(!t)return{};let n=e.outputLocations,r=[],i=[];for(let e in t)r.push(`${Tr[t[e]]}(0)`);for(let e=0;e<n.length;e++)t[n[e]]&&i.push(`${Vr(n[e])} = outputs.${n[e]};`);return{header:Hr(t,n),declareOutputs:`Outputs outputs = Outputs(${r.join(`, `)});`,writeOutputs:i.join(`
`)}}};function Wr(e,t){let n=Object.create(null),r=bt(t);for(let{name:e}of r)n[e]={resources:Object.create(null),storages:Object.create(null),uniformBuffers:Object.create(null),uniformGroups:Object.create(null)};for(let t of e)if(t.bindings)for(let[e,r]of Object.entries(t.bindings)){let t=n[e];if(t)for(let{name:n,spec:i,uniformGroup:a}of mn(r,e)){let e=dn(i);gn.has(e)?t.resources[n]=!0:_n(e)?t.storages[n]=!0:yn(e)?t.uniformBuffers[n]=!0:t.uniformGroups[a]=!0}}let i={};return r.forEach(({name:e},t)=>{let r=n[e],a={},o=0;r.uniformGroups[e]&&(a[o++]=e);for(let e in r.resources)a[o++]=e;for(let e in r.storages)a[o++]=e;for(let e in r.uniformBuffers)a[o++]=e;for(let t in r.uniformGroups)t!==e&&(a[o++]=t);i[t]=a}),i}var Gr={collectData(e){e.data.groupMap||(e.data.groupMap=Wr(e.bits,e.template))}},Kr={collectData(e){e.data.headers||(e.data.headers=e.bits.map(e=>e.gl?.header).filter(e=>!!(e&&/\S/.test(e))))},injectCode(e){return{header:e.data.headers.join(`
`)}}},qr=new Set([`position`,`frontFacing`,`sampleIndex`,`sampleMask`]);function Jr(e){return e===`i32`||e===`u32`||e.includes(`<i32>`)||e.includes(`<u32>`)}function Yr(e){return Tr[e]||(V(`[compileInterStageGlsl] Unknown inter-stage type: "${e}"`),`vec4`)}function Xr(e,t,n){V(`[compileInterStageGlsl] Inter-stage variable "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function Zr(e,t={}){let{useLocations:n=!0}=t,r=new Map;for(let t of e)if(t.interStage)for(let[e,n]of Object.entries(t.interStage))qr.has(e)||(r.has(e)?r.get(e)!==n&&Xr(e,n,r.get(e)):r.set(e,n));let i=[],a=0;for(let[e,t]of r){let r=Yr(t),o=Jr(t)?`flat `:``;n?i.push(`layout(location = ${a++}) ${o}out ${r} ${e};`):i.push(`${o}out ${r} ${e};`)}let o=[];a=0;for(let[e,t]of r){let r=Yr(t),i=Jr(t)?`flat `:``;n?o.push(`layout(location = ${a++}) ${i}in ${r} ${e};`):o.push(`${i}in ${r} ${e};`)}return{vertex:i.join(`
`),fragment:o.join(`
`)}}var Qr={collectData(e){let t=e.data.glsl??={};t.interStage??=Zr(e.bits,{useLocations:e.glslOptions?.useLocations})},injectCode(e){let t=e.data.glsl.interStage;return{header:e.stage===`vertex`?t.vertex:t.fragment}}};function $r(e,t,n){let r=n;if(!r?.type)throw Error(`[ShaderBit:${e}] overrideDefs.${t} missing 'type'.`);let i=Object.prototype.hasOwnProperty.call(r,`default`),a=r.required===!0;if(i&&a)throw Error(`[ShaderBit:${e}] overrideDefs.${t} cannot specify both 'default' and 'required: true'.`);if(!i&&!a)throw Error(`[ShaderBit:${e}] overrideDefs.${t} must specify either 'default' or 'required: true'.`);if(a)return{type:r.type,required:!0};if(typeof r.default!=`number`||!Number.isFinite(r.default))throw Error(`[ShaderBit:${e}] overrideDefs.${t}.default must be a finite number.`);return{type:r.type,default:r.default,required:!1}}function ei(e){let t=Object.create(null);for(let n of e)if(n.overrideDefs)for(let[e,r]of Object.entries(n.overrideDefs)){let i=$r(n.name,e,r),a=t[e];if(a&&(a.type!==i.type||a.required!==i.required||!a.required&&a.default!==i.default))throw Error(`[ShaderBit overrides] Duplicate override '${e}' has conflicting definitions.\nExisting: ${JSON.stringify(a)}\nNew (from '${n.name}'): ${JSON.stringify(i)}`);t[e]=a??i}return t}function ti(e,t){return e===`u32`?`${Math.trunc(t)}u`:e===`i32`?`${Math.trunc(t)}`:Number.isInteger(t)?`${t}.0`:`${t}`}function ni(e){let t=[];for(let n of Object.keys(e).sort()){let r=e[n];if(r.required)t.push(`override ${n}: ${r.type};`);else{let e=ti(r.type,r.default);t.push(`override ${n}: ${r.type} = ${e};`)}}return t.length?t.join(`
`):``}function ri(e,t){return e===`u32`||e===`i32`?`${Math.trunc(t)}`:Number.isInteger(t)?`${t}.0`:`${t}`}function ii(e,t){let n=[];for(let r of Object.keys(e).sort()){let i=e[r],a=t[r],o=a!==void 0;if(i.required&&!o)throw Error(`[glslOverrides] required override '${r}' has no value supplied via descriptor.overrides.`);let s=o?a:i.default;n.push(`#define ${r} ${ri(i.type,s)}`)}return n.length?n.join(`
`):``}var ai={collectData(e){e.data.overrides=ei(e.bits)},injectCode(e){let t=e.glslOptions?.overrides??{};return{header:ii(e.data.overrides,t)}}},oi=`#version 300 es`,si=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
precision highp isampler2D;
precision highp sampler3D;
precision highp samplerCube;
precision highp sampler2DArray;
precision highp sampler2DShadow;
precision highp samplerCubeShadow;
precision highp sampler2DArrayShadow;`,ci={preCompile(e){let{templateString:t}=e;t.includes(oi)?e.templateString=t.replace(oi,`${oi}\n${si}`):V(`[compileShader] ${e.stage===`vertex`?`Vertex`:`Fragment`} template has no '${oi}' line - highp precision will not be declared.`)}};function li(e,t,n){let r={};for(let i of e){let e=i[t]?.[n];if(e)for(let[t,n]of Object.entries(e))n&&(r[t]??=[],r[t].push(n))}return r}var ui=/\{\{(.*?)\}\}/g;function di(e){let t={};return(e.match(ui)?.map(e=>e.replace(/[{()}]/g,``))??[]).forEach(e=>{t[e]=[]}),t}var fi=new Map;function pi(e){let t=fi.get(e);return t||(t=new Set(Object.keys(di(e))),fi.set(e,t)),t}var mi=/\{\{(.*?)\}\}/g;function hi(e){let t=new Set;for(let n of Object.values(e))for(let e of n)if(e)for(let n of e.matchAll(mi))t.add(n[1]);return t}function gi(e,t,n){let r=pi(e),i=hi(t);for(let[e,a]of Object.entries(t))a.some(e=>e&&/\S/.test(e))&&!r.has(e)&&!i.has(e)&&V(`[compileShader] ${n===`vertex`?`Vertex`:`Fragment`} generated code for slot {{${e}}} but template doesn't have it.`)}var _i={injectCode(e){if(!e.stage)return{};let t=li(e.bits,`gl`,e.stage),n={};for(let[e,r]of Object.entries(t))n[e]=r.join(`
`);let r={};for(let[e,t]of Object.entries(n))r[e]=[t];return gi(e.templateString,r,e.stage),n}};function vi(e){return e.includes(`u32`)?`u32`:e.includes(`i32`)?`i32`:`f32`}function yi(e,t){let n=Ln(e),r=new Map;for(let e of n.elements){if(t&&!t.has(e.name))continue;let n=e.offset/4,i=Math.floor(n/4),a=n%4,o=e.components===4?``:`.${`xyzw`.slice(a,a+e.components)}`,s=r.get(i);s||r.set(i,s=[]),s.push({name:e.name,type:e.type,scalar:vi(e.type),swizzle:o})}return r}function bi(e,t){if(e.type===`mat2x2<f32>`)return`mat2(uintBitsToFloat(${t}.xy), uintBitsToFloat(${t}.zw))`;let n=`${t}${e.swizzle}`;return e.scalar===`u32`?n:e.scalar===`i32`?`${e.type===`vec4<i32>`?`ivec4`:`int`}(${n})`:`uintBitsToFloat(${n})`}function xi(e){let t=[];t.push(`${e.struct} ${e.name}(uint index) {`),t.push(`  int base = ${e.base};`),t.push(`  ${e.struct} m;`);for(let[n,r]of yi(e.fields,e.read)){t.push(`  uvec4 t${n} = ${e.load(`base + ${n}`)};`);for(let e of r)t.push(`  m.${e.name} = ${bi(e,`t${n}`)};`)}return t.push(`  return m;`),t.push(`}`),t.join(`
`)}function Si(e){for(let t=0;t<e.length;t++)if(e[t].bindings?.instance)return!0;return!1}function Ci(e){return`vInstance_${e}`}var wi=/\binstance\b(?:\s*\.\s*([A-Za-z]\w*))?/g,Ti=/\/\/[^\n]*|\/\*[\s\S]*?\*\//g;function Ei(e,t,n,r,i){for(let a of e){let e=a[t]?.[n];if(e)for(let t in e){let n=e[t];if(n)for(let e of n.replace(Ti,``).matchAll(wi))if(e[1]===void 0)for(let e in r)i.add(e);else e[1]in r&&i.add(e[1])}}}function Di(e,t,n,r){if(!n){let t=e.find(e=>e.bindings?.instance);throw Error(`[instanceData] Bit "${t?.name}" reads instance data, but the mesh it draws has none. Draw it as a BatchedMesh3D slot and declare the fields in the batch's instanceData option.`)}let i={};for(let t of e){let e=t.bindings?.instance;if(e)for(let{name:r,spec:a}of mn(e,`instance`)){let e=dn(a),o=n.struct[r];if(o!==e)throw Error(`[instanceData] Bit "${t.name}" reads instance.${r} as ${e}, but the batch `+(o?`declares it as ${o}.`:`has no such field. Its instanceData is: ${n.key}.`));i[r]=o}}let a=new Set;Ei(e,t,`fragment`,i,a);let o=new Set(a);Ei(e,t,`vertex`,i,o);let s={layout:n,loaded:o,varyings:[...a]};return Oi(r,t,s),s}function Oi(e,t,n){let r=n.varyings.length>0,i=null;if(t===`gpu`){let t=e.gpu??``;t.includes(`{{vertexStoreAccess}}`)?r&&!t.includes(`{{fragmentStoreAccess}}`)&&(i=`{{fragmentStoreAccess}}`):i=`{{vertexStoreAccess}}`}else e.gl?.vertex.includes(`{{storeAccess}}`)?r&&!e.gl.fragment.includes(`{{storeAccess}}`)&&(i=`{{storeAccess}} in its fragment source`):i=`{{storeAccess}} in its vertex source`;if(i)throw Error(`[instanceData] A bit reads instance data, but the shader template has no ${i}. Add the slot where the draw's store row is in scope, or use the material's own template.`)}function ki(e){let{layout:t,loaded:n,varyings:r}=e,i={},a=[`Instance instance = getInstance(renderInstance.x);`],o=[`Instance instance;`];for(let e of r){let n=t.struct[e],r=Ci(e),s=n===`vec4<f32>`?`floatBitsToUint(instance.${e})`:n===`vec4<i32>`?`uvec4(instance.${e})`:`instance.${e}`,c=n===`vec4<f32>`?`uintBitsToFloat(${r})`:n===`vec4<i32>`?`ivec4(${r})`:r;i[r]=`vec4<u32>`,a.push(`${r} = ${s};`),o.push(`instance.${e} = ${c};`)}return{name:`instanceAccess:${t.key}`,interStage:i,bindings:{global:{uInstanceStoreTexture:`texture_2d<u32>`}},gl:{vertex:{header:xi({name:`getInstance`,struct:`Instance`,fields:t.struct,read:n,base:`int(index) * ${t.stride/4}`,load:e=>`texelFetch(uInstanceStoreTexture, ${Fn(e)}, 0)`}),storeAccess:a.join(`
  `)},fragment:r.length?{storeAccess:o.join(`
  `)}:void 0}}}var Ai={collectData(e){if(!Si(e.bits))return;let t=Di(e.bits,`gl`,e.instanceLayout,e.template);e.bits=[...e.bits,ki(t)]}},ji=/\{\{(.*?)\}\}/g,Mi=8;function Ni(e,t){let n=e;for(let e=0;e<Mi;e++){let e=n.replace(ji,(e,n)=>{let r=t[n];return r?r.join(`
`):``});if(e===n)break;n=e}let r=n.match(ji);if(r){let e=[...new Set(r)].join(`, `);throw Error(`[fillTemplateSlots] Slot markers still present after ${Mi} substitution passes: ${e}. A slot's code reintroduces its own marker (directly or via another slot) — break the cycle.`)}return n}function Pi(e,t){for(let n of t)n.collectData?.(e);for(let n of t)n.preCompile?.(e);let n={};for(let r of t){let t=r.injectCode?.(e);if(t)for(let[e,r]of Object.entries(t))r&&/\S/.test(r)&&(n[e]??=[],n[e].push(r))}return Ni(e.templateString,n)}function Fi(e,t,n){if(n.has(e))return;n.add(e);let r=e.requires;if(r)for(let e=0;e<r.length;e++)Fi(r[e],t,n);t.push(e)}function Ii(e){let t=[],n=new Set;for(let r=0;r<e.length;r++)Fi(e[r],t,n);return t}function Li(e,t,n){t&&/\S/.test(t)&&!e.includes(`{{header}}`)&&V(`[compileShader] ${n===`vertex`?`Vertex`:`Fragment`} template missing {{header}} slot - bindings, attributes, and inter-stage variables will not be injected.`)}function Ri(e){let{bits:t,template:n,extraPlugins:r,instanceLayout:i,outputLocations:a=vt,...o}=e,s=Ii(t),c=[Ai,ci,Gr,ai,zr,Qr,Ur,wr,Kr,_i],l=r?[...r,...c]:c,u={bits:s,template:n,templateString:n.gl.vertex,data:{},stage:`vertex`,glslOptions:o,instanceLayout:i,outputLocations:a},d=Pi(u,l);Li(n.gl.vertex,u.data.headers.join(``),`vertex`);let f={bits:s,template:n,templateString:n.gl.fragment,data:u.data,stage:`fragment`,glslOptions:o,instanceLayout:i,outputLocations:a},p=Pi(f,l);return Li(n.gl.fragment,f.data.headers.join(``),`fragment`),{vertex:d,fragment:p,structs:f.data.structs??{},groupMap:f.data.groupMap,bits:f.bits}}function zi(e){return xi({name:`getMaterial`,struct:`Material`,fields:e,base:`int(index)`,load:e=>`texelFetch(uMaterialStorage, ${Fn(e)}, 0)`})}var Bi={injectCode(e){let t=e.data.structs?.Material;return t?{textureGetters:zi(t),storeAccess:`Material material = getMaterial(vMaterialIndex);`}:{}}},Vi=Ar(`material`);function Hi(e){let t=[`Material getMaterial() {`,`  Material m;`];for(let n in e){let r=e[n]===`mat2x2<f32>`?`mat2(${Vi}.${jr(n,0)}, ${Vi}.${jr(n,1)})`:`${Vi}.${n}`;t.push(`  m.${n} = ${r};`)}return t.push(`  return m;`,`}`),t.join(`
`)}var Ui={injectCode(e){let t=e.data.structs?.Material;return t?{textureGetters:Hi(t),storeAccess:`Material material = getMaterial();`}:{}}},Y=class extends i{constructor(e){super(e),this.autoGarbageCollect=!1}},Wi=8192,Gi=l.android.device?4194304:0,Ki=768,qi=0xffffffff,Ji=class{min=1/0;max=-1/0;spanOnly=!1;runs=new Int32Array(64);runCount=0;runSlots=0;_bits;_slotBytes=0;_hasBits=!1;_collected=!1;constructor(e,t){this._bits=new Uint32Array(e+31>>>5),this._slotBytes=t}get isEmpty(){return this.min>this.max}mark(e){if(e<this.min&&(this.min=e),e>this.max&&(this.max=e),this.spanOnly)return;let t=e>>>5,n=1<<(e&31),r=this._bits[t];(r&n)===0&&(this._bits[t]=r|n,this._hasBits=!0)}markRange(e,t){e<this.min&&(this.min=e),t>this.max&&(this.max=t),this.spanOnly=!0}planRuns(){if(this.spanOnly||this.isEmpty)return;let e=this._bits,t=Math.floor(Ki/this._slotBytes),n=this.max>>>5,r=0,i=0,a=-1,o=-1;for(let s=this.min>>>5;s<=n;s++){let n=e[s];if(n!==0){if(e[s]=0,n===qi){let e=s<<5;o>=0&&e-o<=t||(o>=0&&(i+=o-a,r=this._pushRun(r,a,o)),a=e),o=e+32}else for(;n!==0;){let e=s<<5|31-Math.clz32(n&-n);n&=n-1,o>=0&&e-o<=t||(o>=0&&(i+=o-a,r=this._pushRun(r,a,o)),a=e),o=e+1}}}o>=0&&(i+=o-a,r=this._pushRun(r,a,o)),this.runCount=r,this.runSlots=i,this._collected=!0}runsBeatSpan(e,t=0){if(this.spanOnly||!this._collected)return!1;let n=this._slotBytes,r=(this.max-this.min+1)*n;return r>=t&&this.runCount*e+this.runSlots*n<r}clear(){!this._collected&&this._hasBits&&this._bits.fill(0,this.min>>>5,(this.max>>>5)+1),this.min=1/0,this.max=-1/0,this.spanOnly=!1,this.runCount=0,this.runSlots=0,this._hasBits=!1,this._collected=!1}grow(e){let t=e+31>>>5;if(t<=this._bits.length)return;let n=new Uint32Array(t);n.set(this._bits),this._bits=n}_pushRun(e,t,n){if(e*2+2>this.runs.length){let e=new Int32Array(this.runs.length*2);e.set(this.runs),this.runs=e}return this.runs[e*2]=t,this.runs[e*2+1]=n,e+1}},Yi=class{data;u32Data;fl64Data;_buffer=null;_bufferResource=null;_retiredBuffers=[];_retiredTextures=[];_texture=null;_textureSource=null;_indexKey;_freeList;_freeCount=0;_stride=0;_count=0;_copier;_dirty;bufferVersion=0;constructor(e){this._stride=e.stride,this._indexKey=e.indexKey;let t=e.initialSize||100,n=t*this._stride;n%4!=0&&(n+=4-n%4),n=An(n),this.data=new Float32Array(n),this.u32Data=new Uint32Array(this.data.buffer),this.fl64Data=new Float64Array(this.data.buffer),this._freeList=new Uint32Array(t),this._dirty=new Ji(Math.floor(n/this._stride),this._stride*4),this._copier=e.copier}get buffer(){return this._buffer??=new Y({data:this.data,usage:U.STORAGE|U.COPY_DST|U.COPY_SRC,label:`RenderDataBuffer`})}get bufferResource(){return this._bufferResource??=new ce({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){return this._stride%4!=0&&V(`DataStoreBuffer: Stride (${this._stride}) is not a multiple of 4. This will cause issues when sampling from a texture.`),this._textureSource=Mn(this.data),this._texture=new I({source:this._textureSource}),this._texture}update(){let e=this._dirty;if(e.isEmpty)return;let t=this._buffer,n=this._textureSource;if(t||n){e.planRuns();let r=this._stride,i=e.runs;if(t){if(e.runsBeatSpan(8192,Gi))for(let n=0;n<e.runCount;n++){let e=i[n*2]*r;t.update((i[n*2+1]*r-e)*4,e*4)}else{let n=e.min*r;t.update(((e.max+1)*r-n)*4,n*4)}}if(n){if(e.runsBeatSpan(16384))for(let t=0;t<e.runCount;t++)Pn(n,i[t*2]*r,i[t*2+1]*r);else Pn(n,e.min*r,(e.max+1)*r)}}e.clear()}allocate(e){let t=e,n=t[this._indexKey];return n<0&&(this._freeCount>0?n=this._freeList[--this._freeCount]:((this._count+1)*this._stride>this.data.length&&this._expand(),n=this._count++),t[this._indexKey]=n),n}set(e){if(!this.data)return-1;let t=this.allocate(e),n=this._stride;return this._copier(e,this.data,this.u32Data,this.fl64Data,t*n,n),this._dirty.mark(t),t}remove(e){let t=e,n=t[this._indexKey];if(!(n<0)&&(t[this._indexKey]=-1,this.data)){if(this._freeCount>=this._freeList.length){let e=new Uint32Array(this._freeList.length*2);e.set(this._freeList),this._freeList=e}this._freeList[this._freeCount++]=n}}get stride(){return this._stride}allocateBlock(e,t){let n=e[this._indexKey];if(n>=0)return n;let r=(this._count+t)*this._stride;r>this.data.length&&this._expand(r);let i=this._count;return e[this._indexKey]=i,this._count+=t,this._dirty.markRange(i,i+t-1),i}markDirty(e){this._dirty.mark(e)}markDirtyRange(e,t){this._dirty.markRange(e,t)}_freeRetired(){for(let e=0;e<this._retiredBuffers.length;e++)this._retiredBuffers[e].destroy();this._retiredBuffers.length=0;for(let e=0;e<this._retiredTextures.length;e++)this._retiredTextures[e].destroy(!0);this._retiredTextures.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this.u32Data=null,this.fl64Data=null,this._buffer=null,this._bufferResource=null,this._freeList=null,this._texture=null,this._textureSource=null)}_expand(e){let t=this.data.length*2;e!==void 0&&t<e&&(t=e),t=An(t);let n=new Float32Array(t);n.set(this.data),this.data=n,this.u32Data=new Uint32Array(this.data.buffer),this.fl64Data=new Float64Array(this.data.buffer);let r=t/this._stride;if(this._dirty.grow(Math.floor(r)),r>this._freeList.length){let e=new Uint32Array(r);e.set(this._freeList),this._freeList=e}this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this._texture&&(this._retiredTextures.push(this._texture),this._texture=null,this._textureSource=null),this.bufferVersion++}},Xi=(e,t,n)=>{e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7]},Zi=(e,t,n,r,i)=>{Xi(r,i/2,e.worldTransform.elements64),e.skeleton&&(n[i+16]=e.skeleton._bonePitIndex),n[i+17]=e.material._materialIndex,n[i+18]=e.geometry._geometryDataIndex,n[i+20]=e._morph?e._morph._weightIndex:0};function Qi(e,t,n,r,i,a){let o=i.boundsSphere,s=o.radius;if(i.dynamic||s<0){e[t]=0,e[t+1]=0,e[t+2]=0,e[t+3]=-1;return}let c=o.center,l=c.x,u=c.y,d=c.z,f=n[r],p=n[r+1],m=n[r+2],h=n[r+4],g=n[r+5],_=n[r+6],v=n[r+8],y=n[r+9],b=n[r+10];e[t]=f*l+h*u+v*d+n[r+12],e[t+1]=p*l+g*u+y*d+n[r+13],e[t+2]=m*l+_*u+b*d+n[r+14];let x=f*f+p*p+m*m,S=h*h+g*g+_*_,C=v*v+y*y+b*b;e[t+3]=(s+a)*Math.sqrt(Math.max(x,S,C))}var $i=class extends Yi{boundingSpheres=null;writesSpheres=!1;visible;constructor(e=100){super({stride:24,initialSize:e,indexKey:`_storeIndex`,copier:Zi}),this.visible=new Uint8Array(Math.floor(this.data.length/24))}enableSphereWrites(e){this.writesSpheres=e,e&&this.boundingSpheres===null&&this.data&&(this.boundingSpheres=new Float32Array(Math.floor(this.data.length/24)*4))}set(e){let t=super.set(e);if(t>=0){this._storeVisibility(t,e._worldVisible);let n=e.geometry;this.writeBoundingSphere(t,this.data,t*24,n,e._morph?n._morphBoundsExpansion:0)}return t}writeBoundingSphere(e,t,n,r,i){this.writesSpheres&&Qi(this.boundingSpheres,e*4,t,n,r,i)}writeWorldTransform(e,t){Xi(this.fl64Data,e*12,t),this.markDirty(e)}writeVisibility(e,t){this._storeVisibility(e,t),this.markDirty(e)}writeVisibilityRange(e,t,n){for(let r=e,i=e+t;r<i;r++)this._storeVisibility(r,n)}_storeVisibility(e,t){this.u32Data[e*24+19]=t,this.visible[e]=t}destroy(){super.destroy(),this.visible=null,this.boundingSpheres=null}_expand(e){super._expand(e);let t=new Uint8Array(Math.floor(this.data.length/24));if(t.set(this.visible),this.visible=t,this.boundingSpheres===null)return;let n=new Float32Array(Math.floor(this.data.length/24)*4);n.set(this.boundingSpheres),this.boundingSpheres=n}},ea=1,ta=0xffffffff,na=class{data;_source;_texture;_capacity=0;constructor(e=256){this.ensureCapacity(e)}get texture(){return this._texture}get capacity(){return this._capacity}ensureCapacity(e){if(e<=this._capacity)return;let t=Math.max(256,this._capacity);for(;t<e;)t*=2;this._capacity=t;let n=Math.min(t,En),r=Math.ceil(t/n);this.data=new Uint32Array(n*r*ea).fill(ta),this._source?(this._source.resource=this.data,(this._source.width!==n||this._source.height!==r)&&this._source.resize(n,r)):(this._source=new E({resource:this.data,width:n,height:r,format:`r32uint`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`,label:`InstanceIndex`}),this._texture=new I({source:this._source}))}upload(e,t){e<t&&Nn(this._source,e,t)}unload(){this._source?.unload()}destroy(){this._texture&&(this._texture.destroy(!0),this._texture=null,this._source=null,this.data=null)}};function ra(e,t){return e===`gpu`&&!t?`cpu`:e}var ia={},aa={forward:5e4,shadow:2e4},oa;function sa(e){let t=ia[e];return t===void 0?(oa??=l.apple.device||M(),oa?aa[e]:0):t}var ca=new Float32Array(24);function la(e,t){let n=t[0],r=t[1],i=t[2],a=t[4],o=t[5],s=t[6],c=t[8],l=t[9],u=t[10],d=t[12],f=t[13],p=t[14];if(n===1&&o===1&&u===1&&r===0&&i===0&&a===0&&s===0&&c===0&&l===0&&d===0&&f===0&&p===0)return e;for(let t=0;t<6;t++){let m=t*4,h=e[m],g=e[m+1],_=e[m+2],v=n*h+r*g+i*_,y=a*h+o*g+s*_,b=c*h+l*g+u*_,x=1/Math.sqrt(v*v+y*y+b*b);ca[m]=v*x,ca[m+1]=y*x,ca[m+2]=b*x,ca[m+3]=(d*h+f*g+p*_+e[m+3])*x}return ca}var ua={atlas:null,indexCount:void 0,firstIndex:void 0},da=new Float32Array(24),fa=class{batchTransform=new u({uBatchWorldMatrix:{value:new K,type:`mat4x4<f32>`}},{isStatic:!0,ubo:!1});build(e){let{renderables:t,list:n,globalBindGroup:r,passBit:i,bindsMaterial:a}=e,o=t.count,s=n.commandList;if(o===0)return 0;s.clear(),this._ensureCapacity(n,o);let c=t.indices,l=t.items,u=n.glData,d=u.indexStaging,f=l[c[0]],p=f._passCache[i],m=p.shader,h=p.batchKey,g=f.geometry,_=Jt(h,p.state),v=p.topology,y=f.material,b=g._geometryAtlasAllocation||ua,x=b.atlas?b.atlas.geometry:g,S=b.firstIndex,C=b.indexCount,w=0,T=y;a&&s.captureMaterialTextures(y),d[0]=f._storeIndex;for(let e=1;e<o;e++){f=l[c[e]],p=f._passCache[i],d[e]=f._storeIndex;let t=f.material,o=p.batchKey!==h;if(!o&&(!a||t===y))continue;if(!o&&y._textureSetId===t._textureSetId){y=t;continue}this._recordCommand(s,n.drawData,r,a?T._getMergedBindGroup():void 0,m,_,x,S,C,w,e-w,v,h,a?T._textureSetId:0,a),w=e;let u=t!==y;y=t,o&&(h=p.batchKey,g=f.geometry,m=p.shader,_=Jt(h,p.state),v=p.topology,b=g._geometryAtlasAllocation||ua,x=b.atlas?b.atlas.geometry:g,S=b.firstIndex,C=b.indexCount),T=t,a&&u&&s.captureMaterialTextures(t)}return this._recordCommand(s,n.drawData,r,a?T._getMergedBindGroup():void 0,m,_,x,S,C,w,o-w,v,h,a?T._textureSetId:0,a),s.endBuild(),u.lastVisibilityDirtyId=-1,o}draw(e,t,n,r,i){let a=t.glData.indexTexture;if(!a)return;let o=r!==null&&n.cull!==`off`;(o||t.glData.lastVisibilityDirtyId!==n._visibilityDirtyId)&&this._compact(t,n,o?r:null,a),this.batchTransform.uniforms.uBatchWorldMatrix=n.renderData.worldTransform,this.batchTransform.update();let s=e.gl,c=e.shader,l=e.geometry,u=e.state,d=t.commandList,f=d.count,p=t.drawData.drawCalls;for(let e=0;e<f;e++){let t=e*5;if(p[t+1]===0||p[t]===0)continue;let n=d.commands[e];n.shader.groups[0]=n.globalBindGroup,n.shader.groups[1]=i.bindGroup,n.batchBindGroup&&(n.shader.groups[2]=n.batchBindGroup),c.bind(n.shader),l.bind(n.geometry,c._activeProgram),n.state&&u.set(n.state);let r=c._getProgramData(c._activeProgram).uniformData.uInstanceBase?.location;r!==void 0&&s.uniform1i(r,p[t+4]),l.draw(n.topology,p[t],p[t+2],p[t+1])}}_compact(e,t,n,r){let i=e.glData,a=e.commandList.count,o=e.drawData.drawCalls,s=e.view.count,c=t.storeBuffer.visible;n!==null&&t._ensureSpheres();let l=t.storeBuffer.boundingSpheres,u=i.indexStaging,d=r.data,f=n===null?null:la(n.planesData,t.storeBuffer.data),p=f??da,m=s,h=0;for(let e=0;e<a;e++){let t=o[e*5+4],n=e+1<a?o[(e+1)*5+4]:s,r=t;for(let e=t;e<n;e++){let t=u[e];if(c[t]!==0){if(f!==null){let e=t*4,n=l[e+3];if(n>=0){let t=l[e],r=l[e+1],i=l[e+2];if(p[0]*t+p[1]*r+p[2]*i+p[3]<-n||p[4]*t+p[5]*r+p[6]*i+p[7]<-n||p[8]*t+p[9]*r+p[10]*i+p[11]<-n||p[12]*t+p[13]*r+p[14]*i+p[15]<-n||p[16]*t+p[17]*r+p[18]*i+p[19]<-n||p[20]*t+p[21]*r+p[22]*i+p[23]<-n)continue}}d[r]!==t&&(d[r]=t,r<m&&(m=r),h=r+1),r++}}o[e*5+1]=r-t}r.upload(m,h),e.glData.lastVisibilityDirtyId=t._visibilityDirtyId}_ensureCapacity(e,t){let n=e.glData,r=n.indexTexture??=new na(Math.max(256,t));r.ensureCapacity(t),(!n.indexStaging||n.indexStaging.length<r.data.length)&&(n.indexStaging=new Uint32Array(r.data.length))}_recordCommand(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=e.next();h.geometry=o,h.shader=i,h.globalBindGroup=n,h.batchBindGroup=r,h.state=a,h.topology=d,h.batchKey=f,h.textureSetId=p,h.merged=m,e.captureGeometry(o);let g=(e.count-1)*5,_=t.ensureCapacity(e.count);_[g]=c??(o.indexCount||o.indexBuffer.data.length),_[g+1]=u,_[g+2]=s??0,_[g+3]=0,_[g+4]=l}},pa=256,ma=8,ha=32,ga=256*ha*ma*pa,_a={"point-list":0,"line-list":1,"line-strip":2,"triangle-list":3,"triangle-strip":4},va=new Map,ya=0;function ba(e){let t=va.get(e);return t===void 0&&(t=ya++,va.set(e,t)),t}function xa(e,t,n){let r=((t.data*ha+t._blendModeId)*ma+_a[n])*pa+ba(t.polygonOffset);return e*ga+r}var Sa=new Map;function Ca(e,t){let n=Kn(e).length,r=t===`direct`&&Object.keys(Sn(e)).length>0,i=`${n}|${t}|${r}`,a=Sa.get(i);if(a)return a;let o=Object.fromEntries(Array.from({length:n},(e,t)=>t).flatMap(e=>[[`uMaterialTexture${e}`,`texture_2d<f32>`],[`uMaterialSampler${e}`,`sampler`]]));return r&&(o.material=`uniform<Material>`),a={name:`materialBindings:${n}:${t}${r?`:material`:``}`,bindings:{batch:o}},Sa.set(i,a),a}function wa(e,t,n){let r=[`vec4 ${e}Direct(vec2 uv) {`,`  return textureLod(uMaterialTexture${t}, uv, 0.0);`,`}`];return n&&r.push(`vec4 ${e}(vec2 uv) {`,`  return texture(uMaterialTexture${t}, uv);`,`}`),r}function Ta(e){return{collectData(t){t.bits.some(e=>e.name.startsWith(`materialBindings:`))||t.bits.unshift(Ca(t.bits,e))},injectCode(e){let t=0,n=[],r=e.stage===`fragment`;for(let i of e.bits)if(i.textures)for(let e of i.textures){let i=`sample${e[0].toUpperCase()}${e.slice(1)}`;n.push(...wa(i,t,r)),t++}return{textureGetters:n.join(`
`)}}}}var Ea={name:`derivativeTangentFrame`,gpu:{header:`
fn calculateTBN(surfaceNormal: vec3<f32>, position: vec3<f32>, texCoord: vec2<f32>) -> mat3x3<f32> {
  let dp1 = dpdx(position);
  let dp2 = dpdy(position);
  let duv1 = dpdx(texCoord);
  let duv2 = dpdy(texCoord);

  let dp2perp = cross(dp2, surfaceNormal);
  let dp1perp = cross(surfaceNormal, dp1);
  let tangent = dp2perp * duv1.x + dp1perp * duv2.x;
  let bitangent = -(dp2perp * duv1.y + dp1perp * duv2.y);

  let invmax = inverseSqrt(max(dot(tangent, tangent), dot(bitangent, bitangent)));
  let scale = select(invmax, -invmax, dot(dp1, dp2perp) < 0.0);
  return mat3x3<f32>(tangent * scale, bitangent * scale, surfaceNormal);
}
`},gl:{fragment:{header:`
mat3 calculateTBN(highp vec3 surfaceNormal, highp vec3 position, highp vec2 texCoord) {
  highp vec3 dp1 = dFdx(position);
  highp vec3 dp2 = dFdy(position);
  highp vec2 duv1 = dFdx(texCoord);
  highp vec2 duv2 = dFdy(texCoord);

  highp vec3 dp2perp = cross(dp2, surfaceNormal);
  highp vec3 dp1perp = cross(surfaceNormal, dp1);
  highp vec3 tangent = dp2perp * duv1.x + dp1perp * duv2.x;
  highp vec3 bitangent = -(dp2perp * duv1.y + dp1perp * duv2.y);

  highp float invmax = inversesqrt(max(dot(tangent, tangent), dot(bitangent, bitangent)));
  highp float scale = dot(dp1, dp2perp) < 0.0 ? -invmax : invmax;
  return mat3(tangent * scale, bitangent * scale, surfaceNormal);
}
`}}},Da={name:`mathConstants`,gpu:{header:`
const PI: f32 = 3.14159265359;
const INV_PI: f32 = 0.31830988618;
`},gl:{header:`
const float PI = 3.14159265359;
const float INV_PI = 0.31830988618;
`}};function Oa(e,t){let n=`anisotropy${e?`:texture`:``}${t?`:tangent`:``}`,r=e?`
  let anisoSample = sampleAnisotropy(input.vUV);
  let anisoDirRaw = anisoSample.rg * 2.0 - 1.0;
  let anisoTexStrength = anisoSample.b;
`:`
  let anisoDirRaw = vec2<f32>(1.0, 0.0);
  let anisoTexStrength = 1.0;
`,i=e?`
  vec4 anisoSample = sampleAnisotropy(vUV);
  vec2 anisoDirRaw = anisoSample.rg * 2.0 - 1.0;
  float anisoTexStrength = anisoSample.b;
`:`
  vec2 anisoDirRaw = vec2(1.0, 0.0);
  float anisoTexStrength = 1.0;
`,a=t?`
  let anisoTw = normalize(input.vAnisoTangent);
  let anisoBw = normalize(input.vAnisoBitangent);
  let anisoT = normalize(anisoDir.x * anisoTw + anisoDir.y * anisoBw);
`:`
  let anisoTBN = calculateTBN(anisoGeoN, input.vPosition, input.vUV);
  let anisoT = normalize(anisoTBN * vec3<f32>(anisoDir, 0.0));
`,o=t?`
  vec3 anisoTw = normalize(vAnisoTangent);
  vec3 anisoBw = normalize(vAnisoBitangent);
  vec3 anisoT = normalize(anisoDir.x * anisoTw + anisoDir.y * anisoBw);
`:`
  mat3 anisoTBN = calculateTBN(anisoGeoN, vPosition, vUV);
  vec3 anisoT = normalize(anisoTBN * vec3(anisoDir, 0.0));
`,s={name:n,requires:t?[Da]:[Da,Ea],textures:e?[`anisotropy`]:[],bindings:{material:{anisotropyParams:`vec4<f32>`}},gpu:{fragment:{material:`
${r}
  let anisoRot = material.anisotropyParams.y;
  let anisoC = cos(anisoRot);
  let anisoS = sin(anisoRot);
  let anisoDir = vec2<f32>(
    anisoDirRaw.x * anisoC - anisoDirRaw.y * anisoS,
    anisoDirRaw.x * anisoS + anisoDirRaw.y * anisoC,
  );
  let anisoStrength = clamp(material.anisotropyParams.x * anisoTexStrength, 0.0, 1.0);

  let anisoGeoN = normalize(select(-input.vNormal, input.vNormal, input.frontFacing));
${a}
  let anisoB = normalize(cross(anisoGeoN, anisoT));

  let anisoBentCross = cross(cross(anisoB, viewDir), anisoB);
  let anisoBentLenSq = dot(anisoBentCross, anisoBentCross);
  var anisoBentN = normal;
  if (anisoBentLenSq > 1e-8) {
    anisoBentN = anisoBentCross * inverseSqrt(anisoBentLenSq);
  }
  let anisoBend = 1.0 - anisoStrength * (1.0 - roughness);
  let anisoBend4 = anisoBend * anisoBend * anisoBend * anisoBend;
  specularNormal = normalize(mix(anisoBentN, normal, anisoBend4));
`,lobePreLighting:`
  let anisoAlphaB = a;
  let anisoAlphaT = mix(a, 1.0, anisoStrength * anisoStrength);
  let anisoTdotV = dot(anisoT, viewDir);
  let anisoBdotV = dot(anisoB, viewDir);
`,lobePerLight:`
    {
      let anisoTdotL = dot(anisoT, lightDir);
      let anisoBdotL = dot(anisoB, lightDir);
      let anisoTdotH = dot(anisoT, halfVector);
      let anisoBdotH = dot(anisoB, halfVector);

      let anisoA2 = anisoAlphaT * anisoAlphaB;
      let anisoFv = vec3<f32>(anisoAlphaB * anisoTdotH, anisoAlphaT * anisoBdotH, anisoA2 * nDotH);
      let anisoW2 = anisoA2 / dot(anisoFv, anisoFv);
      let anisoD = anisoA2 * anisoW2 * anisoW2 * INV_PI;

      let anisoGGXV = nDotL * length(vec3<f32>(anisoAlphaT * anisoTdotV, anisoAlphaB * anisoBdotV, nDotV));
      let anisoGGXL = nDotV * length(vec3<f32>(anisoAlphaT * anisoTdotL, anisoAlphaB * anisoBdotL, nDotL));
      let anisoVis = 0.5 / max(anisoGGXV + anisoGGXL, 1e-5);

      let anisoSpec = anisoD * fresnel * anisoVis;
      directLight += (anisoSpec - specular) * radiance * nDotL * shadow;
    }
`}},gl:{fragment:{material:`
${i}
  float anisoRot = material.anisotropyParams.y;
  float anisoC = cos(anisoRot);
  float anisoS = sin(anisoRot);
  vec2 anisoDir = vec2(
    anisoDirRaw.x * anisoC - anisoDirRaw.y * anisoS,
    anisoDirRaw.x * anisoS + anisoDirRaw.y * anisoC
  );
  float anisoStrength = clamp(material.anisotropyParams.x * anisoTexStrength, 0.0, 1.0);

  vec3 anisoGeoN = normalize(gl_FrontFacing ? vNormal : -vNormal);
${o}
  vec3 anisoB = normalize(cross(anisoGeoN, anisoT));

  vec3 anisoBentCross = cross(cross(anisoB, viewDir), anisoB);
  float anisoBentLenSq = dot(anisoBentCross, anisoBentCross);
  vec3 anisoBentN = anisoBentLenSq > 1e-8 ? anisoBentCross * inversesqrt(anisoBentLenSq) : normal;
  float anisoBend = 1.0 - anisoStrength * (1.0 - roughness);
  float anisoBend4 = anisoBend * anisoBend * anisoBend * anisoBend;
  specularNormal = normalize(mix(anisoBentN, normal, anisoBend4));
`,lobePreLighting:`
  float anisoAlphaB = a;
  float anisoAlphaT = mix(a, 1.0, anisoStrength * anisoStrength);
  float anisoTdotV = dot(anisoT, viewDir);
  float anisoBdotV = dot(anisoB, viewDir);
`,lobePerLight:`
    {
      float anisoTdotL = dot(anisoT, lightDir);
      float anisoBdotL = dot(anisoB, lightDir);
      float anisoTdotH = dot(anisoT, halfVector);
      float anisoBdotH = dot(anisoB, halfVector);

      float anisoA2 = anisoAlphaT * anisoAlphaB;
      vec3 anisoFv = vec3(anisoAlphaB * anisoTdotH, anisoAlphaT * anisoBdotH, anisoA2 * nDotH);
      float anisoW2 = anisoA2 / dot(anisoFv, anisoFv);
      float anisoD = anisoA2 * anisoW2 * anisoW2 * INV_PI;

      float anisoGGXV = nDotL * length(vec3(anisoAlphaT * anisoTdotV, anisoAlphaB * anisoBdotV, nDotV));
      float anisoGGXL = nDotV * length(vec3(anisoAlphaT * anisoTdotL, anisoAlphaB * anisoBdotL, nDotL));
      float anisoVis = 0.5 / max(anisoGGXV + anisoGGXL, 1e-5);

      vec3 anisoSpec = anisoD * fresnel * anisoVis;
      directLight += (anisoSpec - specular) * radiance * nDotL * shadow;
    }
`}}};return t&&(s.attributes={aTangent:`float32x4`},s.interStage={vAnisoTangent:`vec3<f32>`,vAnisoBitangent:`vec3<f32>`},s.gpu.vertex={input:`  tangent = input.aTangent.xyz;`,end:`
  let anisoWorldT = normalize(modelMatrix3 * tangent);
  output.vAnisoTangent = anisoWorldT;
  output.vAnisoBitangent = cross(worldNormal, anisoWorldT) * input.aTangent.w;
`},s.gl.vertex={input:`  tangent = aTangent.xyz;`,end:`
  vec3 anisoWorldT = normalize(modelMatrix3 * tangent);
  vAnisoTangent = anisoWorldT;
  vAnisoBitangent = cross(worldNormal, anisoWorldT) * aTangent.w;
`}),s}var ka=Oa(!1,!1),Aa=Oa(!0,!1),ja=Oa(!1,!0),Ma=Oa(!0,!0);function Na(e){return e===ka?ja:e===Aa?Ma:e}var Pa={name:`decodeToLinearSrgb`,gpu:{header:`fn decodeToLinear(c: vec3<f32>) -> vec3<f32> { return pow(c, vec3<f32>(2.2)); }`},gl:{header:`vec3 decodeToLinear(vec3 c) { return pow(c, vec3(2.2)); }`}},Fa={name:`decodeToLinearNone`,gpu:{header:`fn decodeToLinear(c: vec3<f32>) -> vec3<f32> { return c; }`},gl:{header:`vec3 decodeToLinear(vec3 c) { return c; }`}};function Ia(e){return e?Pa:Fa}function La(e){return e.includes(`float`)||e.endsWith(`-srgb`)}var Ra={name:`srgbEncode`,gpu:{fragment:{end:`
  finalColor = pow(finalColor, vec3<f32>(1.0 / 2.2));
`}},gl:{fragment:{end:`
  finalColor = pow(finalColor, vec3(1.0 / 2.2));
`}}},za={name:`alphaOpaque`,gpu:{fragment:{end:`
  alpha = 1.0;
`}},gl:{fragment:{end:`
  alpha = 1.0;
`}}},Ba=new Float32Array(108);function Va(e,t,n,r){for(let i=0;i<n;i++){let a=2*i/(n-1)-1,o=e[t]-a*e[3],s=e[t+4]-a*e[7],c=e[t+8]-a*e[11],l=1/Math.sqrt(o*o+s*s+c*c),u=r+i*4;Ba[u]=o*l,Ba[u+1]=s*l,Ba[u+2]=c*l,Ba[u+3]=(e[t+12]-a*e[15])*l}}function Ha(e,t,n,r,i,a,o){let s=r.elements,c=i.elements,l=Math.hypot(c[2],c[6],c[10]),u=0,d=0,f=1/0,p=-1/0;e.fill(0),Va(s,0,17,0),Va(s,1,10,68);let m=Math.sqrt(s[3]*s[3]+s[7]*s[7]+s[11]*s[11]);for(let r=0;r<n;r++){let n=r*16,i=1<<r,a=Math.sqrt(t[n+7]);if(t[n+3]===0||a<=0||!Number.isFinite(a)){u|=i;continue}let o=t[n],h=t[n+1],g=t[n+2];if(s[3]*o+s[7]*h+s[11]*g+s[15]<=-a*m)continue;let _=0,v=15;for(let e=0;e<=16;e++){let t=e*4,n=Ba[t]*o+Ba[t+1]*h+Ba[t+2]*g+Ba[t+3];n>=a?_=Math.max(_,e):n<=-a&&(v=Math.min(v,e-1))}if(_>v)continue;let y=0,b=8;for(let e=0;e<=9;e++){let t=68+e*4,n=Ba[t]*o+Ba[t+1]*h+Ba[t+2]*g+Ba[t+3];n>=a?y=Math.max(y,e):n<=-a&&(b=Math.min(b,e-1))}if(y>b)continue;d|=i;let x=-(c[2]*o+c[6]*h+c[10]*g+c[14]),S=a*l;f=Math.min(f,x-S),p=Math.max(p,x+S);for(let t=y;t<=b;t++){let n=t*16;for(let t=_;t<=v;t++)e[n+t]|=i}}if(u!==0)for(let t=0;t<144;t++)e[t]|=u;if(a.fill(u),o.fill(0),d===0)return;m>0&&(f=Math.max(f,0));let h=32/Math.max(p-f,1e-6);o[0]=-c[2]*h,o[1]=-c[6]*h,o[2]=-c[10]*h,o[3]=(-c[14]-f)*h;let g=Math.hypot(o[0],o[1],o[2]);for(let e=0;e<n;e++){let n=1<<e;if((d&n)===0)continue;let r=e*16,i=t[r]*o[0],s=t[r+1]*o[1],c=t[r+2]*o[2],l=i+s+c+o[3],u=Math.sqrt(t[r+7])*g,f=(Math.abs(i)+Math.abs(s)+Math.abs(c)+Math.abs(o[3])+u)*1e-6+1e-5,p=Math.max(0,Math.min(31,Math.floor(l-u-f))),m=Math.max(0,Math.min(31,Math.floor(l+u+f)));for(let e=p;e<=m;e++)a[e]|=n}}var Ua=class{masks=new Int32Array(144).fill(-1);depthMasks=new Int32Array(32).fill(-1);depthPlane=new Float32Array(4);tileTransform=new Float32Array(4);_session=null;prepare(e,t,n){if(this._session===e)return!1;this._session=e;let r=e.view3d._lightDataList;return Ha(this.masks,r.data,r.count,t,n,this.depthMasks,this.depthPlane),!0}setViewport(e,t){let n=this.tileTransform,r=Math.fround(16/e.width),i=Math.fround((t?-9:9)/e.height),a=Math.fround(-e.x*r),o=Math.fround((t?9:0)-e.y*i);return n[0]===r&&n[1]===i&&n[2]===a&&n[3]===o?!1:(n[0]=r,n[1]=i,n[2]=a,n[3]=o,!0)}invalidate(){this._session=null}destroy(){this.invalidate()}},Wa={name:`camera`,bindings:{camera:{uCameraPosition:`vec3<f32>`,uViewMatrix:`mat4x4<f32>`,uProjectionMatrix:`mat4x4<f32>`,uViewProjectionMatrix:`mat4x4<f32>`,uPreviousViewProjectionMatrix:`mat4x4<f32>`,uViewportUVScale:`vec2<f32>`,uLightTileTransform:`vec4<f32>`,uLightTiles:`array<vec4<i32>, 36>`,uLightDepthMasks:`array<vec4<i32>, 8>`,uLightDepthPlane:`vec4<f32>`}}};function Ga(e,t,n,r){let i=`
fn decodeColor(c: vec3<f32>) -> vec3<f32> { return ${t.replace(`VEC3`,`vec3<f32>`)}; }
fn inputTint(linearTint: vec4<f32>, displayTint: vec4<f32>) -> vec4<f32> { return ${n}Tint; }
fn inputExposure(linearExposure: f32, displayExposure: f32) -> f32 { return ${n}Exposure; }
fn decodeFrame(c: vec3<f32>) -> vec3<f32> { return ${r.replace(`VEC3`,`vec3<f32>`)}; }
`,a=`
vec3 decodeColor(vec3 c) { return ${t.replace(`VEC3`,`vec3`)}; }
vec4 inputTint(vec4 linearTint, vec4 displayTint) { return ${n}Tint; }
float inputExposure(float linearExposure, float displayExposure) { return ${n}Exposure; }
vec3 decodeFrame(vec3 c) { return ${r.replace(`VEC3`,`vec3`)}; }
`;return{name:e,gpu:{header:i},gl:{header:a}}}var Ka=Ga(`colorSpaceLinear`,`pow(c, VEC3(2.2))`,`linear`,`pow(c, VEC3(2.2))`),qa=Ga(`colorSpaceLinearFrames`,`pow(c, VEC3(2.2))`,`linear`,`c`),Ja=Ga(`colorSpaceDisplay`,`c`,`display`,`c`);function Ya(e,t,n){if(!t)return qa;let r=e._skipsToneCurve||t===Ra;return e.colorSpace===`display`&&!e.lit&&r&&!n?Ja:Ka}var Xa={name:`doubleSidedNormal`,gpu:{fragment:{material:`
  normal = select(-normal, normal, input.frontFacing);
`}},gl:{fragment:{material:`
  if (!gl_FrontFacing) {
    normal = -normal;
  }
`}}},Za={name:`flatShading`,gpu:{fragment:{material:`
  let flatNormal = normalize(cross(dpdx(input.vPosition), dpdy(input.vPosition)));
  normal = select(-flatNormal, flatNormal, dot(flatNormal, normal) >= 0.0);
`}},gl:{fragment:{material:`
  vec3 flatNormal = normalize(cross(dFdx(vPosition), dFdy(vPosition)));
  normal = dot(flatNormal, normal) >= 0.0 ? flatNormal : -flatNormal;
`}}},Qa=6,$a=[`x`,`y`,`z`,`w`],eo=e=>({texel:e>>2,component:$a[e&3]}),to=eo(16),no=eo(18),ro=eo(20),io=eo(17);function ao(e){return{name:e?`instanceFetchMaterial`:`instanceFetch`,bindings:{global:{uMeshStoreTexture:`texture_2d<u32>`,uRenderInstanceTexture:`texture_2d<u32>`,batchTransform:{uBatchWorldMatrix:`mat4x4<f32>`}}},gl:{vertex:{header:`
      uniform int uInstanceBase;

      uvec4 fetchStoreTexel(int texel) {
        return texelFetch(uMeshStoreTexture, ${Fn(`texel`)}, 0);
      }
      `,input:`
      int instanceSlot = uInstanceBase + gl_InstanceID;
      uvec4 renderInstance = texelFetch(uRenderInstanceTexture, ${Fn(`instanceSlot`)}, 0);

      int storeTexel = int(renderInstance.x) * ${Qa};

      modelMatrix = uBatchWorldMatrix * mat4(
        uintBitsToFloat(fetchStoreTexel(storeTexel)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 1)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 2)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 3)));

      uvec4 indexLanes = fetchStoreTexel(storeTexel + ${to.texel});
      float bonePitIndex = float(indexLanes.${to.component});
      vec2 morphData = vec2(
        float(fetchStoreTexel(storeTexel + ${ro.texel}).${ro.component}),
        float(int(indexLanes.${no.component})));
      ${e?`vMaterialIndex = indexLanes.${io.component};`:``}
      `}}}}var oo=ao(!1),so=ao(!0),co=`
  worldNormal = bbRight * normal.x + bbUp * normal.y + bbNormal * normal.z;
`,lo=`
  worldNormal = bbRight * normal.x + bbUp * normal.y + bbNormal * normal.z;
`;function uo(e){return`
  let bbRight = vec3<f32>(camera.uViewMatrix[0][0], camera.uViewMatrix[1][0], camera.uViewMatrix[2][0]);
  let bbUp    = vec3<f32>(camera.uViewMatrix[0][1], camera.uViewMatrix[1][1], camera.uViewMatrix[2][1]);
  let bbNormal = cross(bbRight, bbUp);

  let bbScaleX = length(modelMatrix[0].xyz);
  let bbScaleY = length(modelMatrix[1].xyz);
  let bbScaleZ = length(modelMatrix[2].xyz);

  worldPosition = vec4<f32>(
    modelMatrix[3].xyz
      + bbRight * (position.x * bbScaleX)
      + bbUp * (position.y * bbScaleY)
      + bbNormal * (position.z * bbScaleZ),
    1.0
  );
  clipPosition = camera.uViewProjectionMatrix * worldPosition;
${e?co:``}`}function fo(e){return`
  vec3 bbRight = vec3(uViewMatrix[0][0], uViewMatrix[1][0], uViewMatrix[2][0]);
  vec3 bbUp    = vec3(uViewMatrix[0][1], uViewMatrix[1][1], uViewMatrix[2][1]);
  vec3 bbNormal = cross(bbRight, bbUp);

  float bbScaleX = length(modelMatrix[0].xyz);
  float bbScaleY = length(modelMatrix[1].xyz);
  float bbScaleZ = length(modelMatrix[2].xyz);

  worldPosition = vec4(
    modelMatrix[3].xyz
      + bbRight * (position.x * bbScaleX)
      + bbUp * (position.y * bbScaleY)
      + bbNormal * (position.z * bbScaleZ),
    1.0
  );
  gl_Position = uViewProjectionMatrix * worldPosition;
${e?lo:``}`}function po(e){return`
  let bbColX = modelMatrix[0].xyz;
  let bbColY = modelMatrix[1].xyz;
  let bbScaleX = length(bbColX);
  let bbScaleY = length(bbColY);
  let bbScaleZ = length(modelMatrix[2].xyz);
  let bbCentre = modelMatrix[3].xyz;

  var bbUp = vec3<f32>(0.0, 1.0, 0.0);
  if (bbScaleY > 1e-8) { bbUp = bbColY / bbScaleY; }

  let bbToCam = camera.uCameraPosition - bbCentre;
  let bbFlat = bbToCam - bbUp * dot(bbToCam, bbUp);
  let bbFlatLenSq = dot(bbFlat, bbFlat);

  var bbRight = vec3<f32>(1.0, 0.0, 0.0);
  if (bbFlatLenSq > 1e-8) {
    bbRight = cross(bbUp, bbFlat) * inverseSqrt(bbFlatLenSq);
  } else if (bbScaleX > 1e-8) {
    bbRight = bbColX / bbScaleX;
  }

  let bbNormal = cross(bbRight, bbUp);

  worldPosition = vec4<f32>(
    bbCentre
      + bbRight * (position.x * bbScaleX)
      + bbUp * (position.y * bbScaleY)
      + bbNormal * (position.z * bbScaleZ),
    1.0
  );
  clipPosition = camera.uViewProjectionMatrix * worldPosition;
${e?co:``}`}function mo(e){return`
  vec3 bbColX = modelMatrix[0].xyz;
  vec3 bbColY = modelMatrix[1].xyz;
  float bbScaleX = length(bbColX);
  float bbScaleY = length(bbColY);
  float bbScaleZ = length(modelMatrix[2].xyz);
  vec3 bbCentre = modelMatrix[3].xyz;

  vec3 bbUp = vec3(0.0, 1.0, 0.0);
  if (bbScaleY > 1e-8) { bbUp = bbColY / bbScaleY; }

  vec3 bbToCam = uCameraPosition - bbCentre;
  vec3 bbFlat = bbToCam - bbUp * dot(bbToCam, bbUp);
  float bbFlatLenSq = dot(bbFlat, bbFlat);

  vec3 bbRight = vec3(1.0, 0.0, 0.0);
  if (bbFlatLenSq > 1e-8) {
    bbRight = cross(bbUp, bbFlat) * inversesqrt(bbFlatLenSq);
  } else if (bbScaleX > 1e-8) {
    bbRight = bbColX / bbScaleX;
  }

  vec3 bbNormal = cross(bbRight, bbUp);

  worldPosition = vec4(
    bbCentre
      + bbRight * (position.x * bbScaleX)
      + bbUp * (position.y * bbScaleY)
      + bbNormal * (position.z * bbScaleZ),
    1.0
  );
  gl_Position = uViewProjectionMatrix * worldPosition;
${e?lo:``}`}var ho=Object.create(null);function go(e,t){let n=`${e}:${t}`,r=ho[n];if(r)return r;if(e===`none`)throw Error(`[meshBillboardBits] billboardMode 'none' has no bit — the caller must skip injection.`);let i=e===`spherical`,a={name:`meshBillboard${i?`Spherical`:`Cylindrical`}${t?`Lit`:``}`,gpu:{vertex:{afterTransform:i?uo(t):po(t)}},gl:{vertex:{afterTransform:i?fo(t):mo(t)}}};return ho[n]=a,a}var _o={name:`normal`,attributes:{aNormal:`float32x3`},gpu:{vertex:{input:`normal = input.aNormal;`}},gl:{vertex:{input:`normal = aNormal;`}}},vo={name:`normalMapping`,requires:[Ea],gpu:{fragment:{material:`
  let normalMapSample = sampleNormal(input.vUV).rgb;
  var tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal = vec3<f32>(tangentNormal.xy * material.normalScale, tangentNormal.z);
  let tbnMatrix = calculateTBN(normal, input.vPosition, input.vUV);
  normal = normalize(tbnMatrix * tangentNormal);
`}},gl:{fragment:{material:`
  {
  vec3 normalMapSample = sampleNormal(vUV).rgb;
  vec3 tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal.xy *= material.normalScale;
  mat3 tbnMatrix = calculateTBN(normal, vPosition, vUV);
  normal = normalize(tbnMatrix * tangentNormal);
  }
`}}},yo={name:`no-shadow`,gpu:{header:`
    fn calculateShadow(
      shadowDataIndex: f32,
      cascadeCount: f32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32
    ) -> f32 {
      return 1.0;
    }
    `},gl:{header:`
    float calculateShadow(
      Light light,
      vec3 worldPos,
      vec3 normal,
      float NdotL
    ) {
      return 1.0;
    }
    `}},bo=Object.create(null);function xo(e){let t=bo[e];if(t)return t;if(r(e).size<3)throw Error(`[positionBit] aPosition needs three components, got ${e}`);let n=e===`float32x3`?`aPosition`:`aPosition.xyz`,i={name:`position:${e}`,attributes:{aPosition:e},gpu:{vertex:{input:`position = vec4<f32>(vec3<f32>(input.${n}), 1.0);`}},gl:{vertex:{input:`position = vec4(vec3(${n}), 1.0);`}}};return bo[e]=i,i}var So={name:`tangentNormalMapping`,attributes:{aTangent:`float32x4`},interStage:{vTangent:`vec3<f32>`,vBitangent:`vec3<f32>`},gpu:{vertex:{input:`
    tangent = input.aTangent.xyz;
  `,end:`
  let worldTangent = normalize(modelMatrix3 * tangent);
  let worldBitangent = cross(worldNormal, worldTangent) * input.aTangent.w;
  output.vTangent = worldTangent;
  output.vBitangent = worldBitangent;
`},fragment:{material:`
  let normalMapSample = sampleNormal(input.vUV).rgb;
  var tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal = vec3<f32>(tangentNormal.xy * material.normalScale, tangentNormal.z);
  let tbnMatrix = mat3x3<f32>(
    normalize(input.vTangent),
    normalize(input.vBitangent),
    normal
  );
  normal = normalize(tbnMatrix * tangentNormal);
`}},gl:{vertex:{input:`
    tangent = aTangent.xyz;
  `,end:`
  vec3 worldTangent = normalize(modelMatrix3 * tangent);
  vec3 worldBitangent = cross(worldNormal, worldTangent) * aTangent.w;
  vTangent = worldTangent;
  vBitangent = worldBitangent;
`},fragment:{material:`
  vec3 normalMapSample = sampleNormal(vUV).rgb;
  vec3 tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal.xy *= material.normalScale;
  mat3 tbnMatrix = mat3(
    normalize(vTangent),
    normalize(vBitangent),
    normal
  );
  normal = normalize(tbnMatrix * tangentNormal);
`}}},Co=Object.create(null);function wo(e){let t=Co[e];if(t)return t;let n={name:`uvs:${e}`,overrideDefs:{HAS_UVS:{type:`u32`,required:!0}},attributes:{aUV:e},gpu:{vertex:{input:`uv = vec2<f32>(input.aUV);`}},gl:{vertex:{input:`uv = vec2(aUV);`}}};return Co[e]=n,n}var To={name:`vertexColor`,attributes:{aColor:`float32x4`},interStage:{vColor:`vec4<f32>`},gpu:{vertex:{end:`output.vColor = input.aColor;`},fragment:{material:`albedo *= input.vColor.rgb;
  alpha *= input.vColor.a;`}},gl:{vertex:{end:`vColor = aColor;`},fragment:{material:`albedo *= vColor.rgb;
  alpha *= vColor.a;`}}},Eo={preCompile(e){let t=e.data.structs;t?.Material&&(t.Material=Sn(e.bits))}},Do=new kt({}),Oo={direct:[Eo,Ui,Ta(`direct`)],merged:[Eo,Bi,Ta(`merged`)]},ko=`#version 300 es

{{header}}
{{textureGetters}}

void main() {
  mat4 modelMatrix;

  vec4 position;
  vec3 normal = vec3(0.0, 0.0, 1.0);
  vec3 tangent = vec3(0.0);
  vec2 uv = vec2(0.0);

  {{input}}

  {{storeAccess}}

  {{beforeTransform}}

  vec4 worldPosition = modelMatrix * position;
  mat3 modelMatrix3 = mat3(modelMatrix);

  vec3 normalScale = 1.0 / vec3(
    dot(modelMatrix3[0], modelMatrix3[0]),
    dot(modelMatrix3[1], modelMatrix3[1]),
    dot(modelMatrix3[2], modelMatrix3[2])
  );
  vec3 worldNormal = modelMatrix3 * (normal * normalScale);
  gl_Position = uViewProjectionMatrix * worldPosition;

  {{afterTransform}}

  {{end}}

  vPosition = worldPosition.xyz;
  vNormal   = worldNormal;
  vUV       = uv;
}`,Ao=`#version 300 es

{{header}}

{{textureGetters}}

void main() {
  {{declareOutputs}}
  vec3 normal = normalize(vNormal);
  vec3 albedo = vec3(1.0);
  vec3 finalColor;
  float alpha = 1.0;

  {{storeAccess}}

  {{material}}

  finalColor = albedo;

  {{lighting}}

  finalColor *= inputExposure(uExposure, uDisplayExposure);

  {{end}}

  outputs.color = vec4(finalColor * alpha, alpha);

  {{writeOutputs}}
}`,jo={name:`layout`,overrideDefs:{HAS_UVS:{type:`u32`,required:!0}},outputs:{color:`vec4<f32>`},interStage:{vNormal:`vec3<f32>`,vUV:`vec2<f32>`,vPosition:`vec3<f32>`,vMaterialIndex:`u32`}},Mo={bindGroups:[{name:`global`,ubo:!0},`camera`,`batch`],gl:{vertex:ko,fragment:Ao}},No=class{static extension={type:[H.WebGLSystem],name:`material3d`};batcher=new fa;_destroyed=!1;_renderer;_shaderCache=new Map;constructor(e){this._renderer=e}computeBatchKey(e,t){let n=e._passCache[t];return xa(n.shader.uid,n.state,n.topology)}compilePassShader(e,t){let n=Ri({bits:[dt,Wa,...e],template:t,useLocations:!1});return Et(n.bits,t),f.from({gl:n,groups:{},groupMap:n.groupMap})}compileIsolatedShader(e,t,n){let r=Ri({bits:e,template:t,useLocations:!1});return f.from({gl:r,groups:n,groupMap:r.groupMap})}compileShader(e,t,n,r,i=!1,a={useLocations:!1},o=`direct`){let s=[],c=``;(e.includeGlobal??!0)&&(s.push(dt),c+=`${dt.name}|`),(e.includeCamera??!0)&&(s.push(Wa),c+=`${Wa.name}|`),s.push(...e.bitsGl),c+=e.keyGl;let l=xo(t.geometry.attributes.aPosition.format);Ct(l),s.push(l),c+=`|${l.name}`,t._morph&&(t.geometry.hasMorphNormals?(s.push(pr),c+=`|morphN`):(s.push(fr),c+=`|morph`)),t.skeleton&&(Ct(yr),s.push(yr),c+=`|${yr.name}`),n.instanceStoreBuffer&&Si(s)&&(c+=`|inst:${n.instanceStoreBuffer.layout.key}`),c+=`|${o}`;let u=this._shaderCache.get(c);if(!u){let t=Ri({bits:s,template:e.template,extraPlugins:r,instanceLayout:n.instanceStoreBuffer?.layout,...a,overrides:e.overrides,outputLocations:e.outputLocations});Et(t.bits,e.template),u={shader:f.from({gl:t,groups:{},overrides:e.overrides,groupMap:t.groupMap}),layout:Wn(t.bits)},this._shaderCache.set(c,u)}return i&&(qn(u.layout,t.material),Gn(u.layout,t.material)),u.shader}ensureMaterial(e,t,n){let r=e.material;this._renderer.renderPipes.view3d.materialStoreBuffer.register(r);let i=this.compileShader(this._materialDescriptor(e,n),e,t,Oo.merged,!0,{useLocations:!1},`merged`),a=r._passBit&J.MATERIAL_PASS_MASK,o=r._passes[a],s=o&&o.state||r.state,c=o&&o.topology||r.topology||e.geometry.topology,l=e._passCache[a];return l?(l.shader=i,l.state=s,l.topology=c,l.lastGeometryUid=-1):e._passCache[a]=new jt(i,s,c),i}_materialDescriptor(e,t){let n=e.geometry,r=e.material,i=r.fog?t._fogBit:null,a=t._toneMappingBit,o=!!n.attributes.aColor&&r.vertexColors,s=Ya(r,a,!!i||o),c=r.getPrimaryDescriptor(t),l=[dt,jo,so,s];n.attributes.aNormal&&l.push(_o),n.attributes.aUV&&l.push(wo(n.attributes.aUV.format)),r.doubleSided&&l.push(Xa),r.flatShading&&l.push(Za);let u=r.textures.normal;u&&u!==ge&&n.attributes.aUV&&l.push(n.attributes.aTangent?So:vo),o&&l.push(To);let d=e.material.lit;e.billboardMode!==`none`&&l.push(go(e.billboardMode,d));let f=!!n.attributes.aTangent;for(let e=0;e<c.bitsGl.length;e++){let t=c.bitsGl[e];l.push(f?Na(t):t)}r.alphaMode===`opaque`&&l.push(za),i&&l.push(i),s!==Ja&&a&&l.push(r._skipsToneCurve?Ra:a),d&&l.push(e.receiveShadow&&t._hasShadows?vr[t.shadowFilter]:yo,Ia(a!==null));let p=nn(l,t.passByBit[r._passBit&J.MATERIAL_PASS_MASK],!!c.template);return Do.update({bitsGl:l,template:c.template??Mo,overrides:{HAS_UVS:+!!n.attributes.aUV,...c.overrides},outputLocations:p,includeGlobal:!1})}destroy(){if(!this._destroyed){this._destroyed=!0;for(let{shader:e}of this._shaderCache.values())e.destroy();this._shaderCache=null}}},Po=class e{normal;constant=0;type=`plane`;constructor(e,t=0){this.normal=e===void 0?new G(1,0,0):e,this.constant=t}set(e,t){return this.normal.copyFrom(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copyFrom(e),this.constant=-(t.x*this.normal.x+t.y*this.normal.y+t.z*this.normal.z),this}copyFrom(e){return this.normal.copyFrom(e.normal),this.constant=e.constant,this}copyTo(e){return e.normal.copyFrom(this.normal),e.constant=this.constant,e}clone(){return new e().copyFrom(this)}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}normalize(e=this){e!==this&&e.copyFrom(this);let t=1/e.normal.magnitude();return e.normal.multiplyScalar(t),e.constant*=t,e}distanceToPoint(e){return this.normal.x*e.x+this.normal.y*e.y+this.normal.z*e.z+this.constant}projectPoint(e,t){return t||=new G,t.copyFrom(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}intersectsRay(e){return e.intersectsPlane(this)}applyMatrix4(e,t=this){t!==this&&t.copyFrom(this);let n=e.elements,r=n[0],i=n[1],a=n[2],o=n[4],s=n[5],c=n[6],l=n[8],u=n[9],d=n[10],f=t.normal.x,p=t.normal.y,m=t.normal.z,h=(s*d-c*u)*f+(a*u-i*d)*p+(i*c-a*s)*m,g=(c*l-o*d)*f+(r*d-a*l)*p+(a*o-r*c)*m,_=(o*u-s*l)*f+(i*l-r*u)*p+(r*s-i*o)*m,v=1/(Math.sqrt(h*h+g*g+_*_)||1),y=h*v,b=g*v,x=_*v,S=-t.constant*f,C=-t.constant*p,w=-t.constant*m,T=r*S+o*C+l*w+n[12],E=i*S+s*C+u*w+n[13],D=a*S+c*C+d*w+n[14];return t.normal.set(y,b,x),t.constant=-(T*y+E*b+D*x),t}toString(){return`[@pixi/3d/math:Plane normal=(${this.normal.x}, ${this.normal.y}, ${this.normal.z}) constant=${this.constant}]`}},Fo=class e{_planes;constructor(e,t,n,r,i,a){this._planes=new Float32Array(24);for(let e=0;e<24;e+=4)this._planes[e]=1;e!==void 0&&this._writePlane(0,e),t!==void 0&&this._writePlane(1,t),n!==void 0&&this._writePlane(2,n),r!==void 0&&this._writePlane(3,r),i!==void 0&&this._writePlane(4,i),a!==void 0&&this._writePlane(5,a)}get planesData(){return this._planes}set(e,t,n,r,i,a){return this._writePlane(0,e),this._writePlane(1,t),this._writePlane(2,n),this._writePlane(3,r),this._writePlane(4,i),this._writePlane(5,a),this}setFromProjectionMatrix(e){let t=e.elements,n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=this._planes;return Io(v,0,a-n,l-o,p-u,_-m),Io(v,4,a+n,l+o,p+u,_+m),Io(v,8,a+r,l+s,p+d,_+h),Io(v,12,a-r,l-s,p-d,_-h),Io(v,16,a-i,l-c,p-f,_-g),Io(v,20,a+i,l+c,p+f,_+g),this}copyFrom(e){return this._planes.set(e._planes),this}copyTo(e){return e._planes.set(this._planes),e}clone(){return new e().copyFrom(this)}equals(e){let t=this._planes,n=e._planes;for(let e=0;e<24;e++)if(t[e]!==n[e])return!1;return!0}getPlane(e,t){t||=new Po;let n=e*4;return t.normal.set(this._planes[n],this._planes[n+1],this._planes[n+2]),t.constant=this._planes[n+3],t}containsPoint(e){let t=this._planes,n=e.x,r=e.y,i=e.z;for(let e=0;e<24;e+=4)if(t[e]*n+t[e+1]*r+t[e+2]*i+t[e+3]<0)return!1;return!0}intersectsBox(e){let t=this._planes,n=e.min.x,r=e.min.y,i=e.min.z,a=e.max.x,o=e.max.y,s=e.max.z;for(let e=0;e<24;e+=4){let c=t[e],l=t[e+1],u=t[e+2],d=c>0?a:n,f=l>0?o:r,p=u>0?s:i;if(c*d+l*f+u*p+t[e+3]<0)return!1}return!0}intersectsSphere(e){if(e.radius<0)return!1;let t=this._planes,n=e.center.x,r=e.center.y,i=e.center.z,a=-e.radius;for(let e=0;e<24;e+=4)if(t[e]*n+t[e+1]*r+t[e+2]*i+t[e+3]<a)return!1;return!0}toString(){return`[@pixi/3d/math:Frustum]`}_writePlane(e,t){let n=e*4;this._planes[n]=t.normal.x,this._planes[n+1]=t.normal.y,this._planes[n+2]=t.normal.z,this._planes[n+3]=t.constant}};function Io(e,t,n,r,i,a){let o=1/Math.sqrt(n*n+r*r+i*i);e[t]=n*o,e[t+1]=r*o,e[t+2]=i*o,e[t+3]=a*o}var Lo=new G,Ro=new oe,zo={x:0,y:0};function Bo(e){let t=e.elements;t[1]=-t[1],t[5]=-t[5],t[9]=-t[9],t[13]=-t[13]}function Vo(e,t,n){let r=e.elements;r[0]+=t*r[3],r[4]+=t*r[7],r[8]+=t*r[11],r[12]+=t*r[15],r[1]+=n*r[3],r[5]+=n*r[7],r[9]+=n*r[11],r[13]+=n*r[15]}function Ho(e){let t=e.elements;t[2]=.5*(t[2]+t[3]),t[6]=.5*(t[6]+t[7]),t[10]=.5*(t[10]+t[11]),t[14]=.5*(t[14]+t[15])}function Uo(e,t,n,r){Vo(e,t.x,t.y),n&&Bo(e),r&&Ho(e)}var Wo=class{uniformGroup;bindGroup;position=new G;view=new K;projection=new K;viewProjection=new K;previousViewProjection=new K;viewportUvScale=new oe(1,1);lightTiles=new Ua;frustum;frame=new A;_currentSession=null;_lastViewProjection=new K;_hasHistory=!1;constructor(e=new Fo){this.frustum=e,this.uniformGroup=new u({uCameraPosition:{value:this.position,type:`vec3<f32>`},uViewMatrix:{value:this.view,type:`mat4x4<f32>`},uProjectionMatrix:{value:this.projection,type:`mat4x4<f32>`},uViewProjectionMatrix:{value:this.viewProjection,type:`mat4x4<f32>`},uPreviousViewProjectionMatrix:{value:this.previousViewProjection,type:`mat4x4<f32>`},uViewportUVScale:{value:this.viewportUvScale,type:`vec2<f32>`},uLightTileTransform:{value:this.lightTiles.tileTransform,type:`vec4<f32>`},uLightTiles:{value:this.lightTiles.masks,type:`vec4<i32>`,size:36},uLightDepthMasks:{value:this.lightTiles.depthMasks,type:`vec4<i32>`,size:8},uLightDepthPlane:{value:this.lightTiles.depthPlane,type:`vec4<f32>`}}),this.uniformGroup.isStatic=!0,this.uniformGroup.ubo=!1,this.bindGroup=new s({camera:this.uniformGroup})}set(e,t,n,r=!1,i=!1,a=zo){return this.position.copyFrom(e),this.view.copyFrom(t),this.projection.copyFrom(n),Uo(this.projection,a,r,i),this.viewProjection.multiplyMatrices(this.projection,t),this.lightTiles.invalidate(),this.uniformGroup.update(),this}setViewportUvScale(e,t){return this.viewportUvScale.set(e,t),this.uniformGroup.update(),this}setViewport(e,t=!1){return this.lightTiles.setViewport(e,t)&&this.uniformGroup.update(),this}prepareLightTiles(e){this.lightTiles.prepare(e,this.viewProjection,this.view)&&this.uniformGroup.update()}syncFromCamera(e,t=!1,n=!1,r){e.worldTransform.extractPosition(Lo);let{x:i,y:a}=e.jitter,o=r&&r.width>0&&r.height>0;Ro.set(o?2*i/r.width:0,o?-2*a/r.height:0),this.set(Lo,e.view,e.projection,t,n,Ro);let s=this.previousViewProjection;return s.copyFrom(this._hasHistory?this._lastViewProjection:e.viewProjection),Uo(s,Ro,t,n),this._lastViewProjection.copyFrom(e.viewProjection),this._hasHistory=!0,this}destroy(){this.lightTiles.destroy(),this._currentSession=null,this.bindGroup.destroy(),this.uniformGroup.buffer?.destroy()}};function X(e){return e._cameraData??=new Wo(e.frustum)}function Go(e){let{pipe:t,bit:n,bindsMaterial:r,session:i,alwaysRebuild:a,sortBatch:o}=e,{view3d:s}=i,c=t.renderer.material3d.batcher,l=e.camera??s.camera,u=X(l),d=l.cullFrustum;u.setViewport(i.activeViewport);for(let e of s._meshBatches){if(!e.renderData._worldVisible)continue;let l=e.drawLists[n];if(!l)continue;let f=l.view;if(f.count===0)continue;let p;o?(o(f,e,u.position),p=l.isDrawStale()||l.isOrderStale()):p=l.nextBuild(s._updateTick,a),p&&(l.claimDrawBuilt(),c.build({renderables:f,list:l,globalBindGroup:i.globalBindGroup,passBit:n,bindsMaterial:r})),i.globalBindGroup.setResource(e.storeBuffer.texture.source,`uMeshStoreTexture`),l.glData.indexTexture&&i.globalBindGroup.setResource(l.glData.indexTexture.texture.source,`uRenderInstanceTexture`),i.globalBindGroup.setResource(e.instanceStoreBuffer?.texture.source??ye.source,`uInstanceStoreTexture`),c.draw(t.renderer,l,e,d,u)}}var Ko={name:`shadowGlobalGl`,bindings:{global:{uBonePitTexture:`texture_2d<f32>`,uMorphTexture:`texture_2d<f32>`,uGeometryTexture:`texture_2d<u32>`}}},qo=class e{center;radius=0;type=`sphere`;constructor(e,t=-1){this.center=e===void 0?new G:e,this.radius=t}set(e,t){return this.center.copyFrom(e),this.radius=t,this}setFromBox(e){if(e.isEmpty())return this.makeEmpty();let{min:t,max:n}=e;this.center.set((t.x+n.x)*.5,(t.y+n.y)*.5,(t.z+n.z)*.5);let r=n.x-t.x,i=n.y-t.y,a=n.z-t.z;return this.radius=.5*Math.sqrt(r*r+i*i+a*a),this}copyFrom(e){return this.center.copyFrom(e.center),this.radius=e.radius,this}copyTo(e){return e.center.copyFrom(this.center),e.radius=this.radius,e}clone(){return new e().copyFrom(this)}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}isEmpty(){return this.radius<0}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}distanceToPoint(e){return this.center.distanceTo(e)-this.radius}containsPoint(e){return this.center.distanceToSquared(e)<=this.radius*this.radius}intersectsBox(e){return e.intersectsSphere(this)}intersectsSphere(e){if(this.radius<0||e.radius<0)return!1;let t=this.radius+e.radius;return this.center.distanceToSquared(e.center)<=t*t}intersectsPlane(e){return this.radius<0?!1:Math.abs(e.distanceToPoint(this.center))<=this.radius}intersectsRay(e){return e.intersectsSphere(this)}applyMatrix4(e,t=this){return t!==this&&t.copyFrom(this),t.isEmpty()||(t.center.applyAffineMatrix4(e),t.radius*=e.getMaxScaleOnAxis()),t}getBounds(e){return e||=new q,this.isEmpty()?e.makeEmpty():(e.min.set(this.center.x-this.radius,this.center.y-this.radius,this.center.z-this.radius),e.max.set(this.center.x+this.radius,this.center.y+this.radius,this.center.z+this.radius),e)}toString(){return`[@pixi/3d/math:Sphere center=(${this.center.x}, ${this.center.y}, ${this.center.z}) radius=${this.radius}]`}},Jo=new K,Yo=new G,Xo=new qo,Zo=new q,Qo=new G,$o=.001,es=.15,ts=3,ns=50,rs=.15,is=256,as=`Shadow: shadow.bounds and shadow.cascades are both set — cascades take precedence and the bounds box is ignored. Use bounds for a fixed region or cascades for a camera-following shadow, not both.`,os=`Shadow auto-fit box spans a large scene, so shadows may look soft. Raise view3d.shadowQuality, set light.shadow.bounds to the area that needs shadows, or, for a scene the camera roams across, enable cascades: light.shadow.cascades = 3.`,ss=`Too many shadow maps for the shadow budget of 16: each shadow-casting light takes one, or one per cascade. Lights past the budget render without shadows.`,cs=class extends rn{_renderTarget=null;_layerCount=0;_quality=`medium`;_frameCount=0;_hasCastersValue=!1;_hasCastersFrame=-1;_sceneCasterBounds=new q;_sceneBoundsFrame=-1;_destroyed=!1;targetVersion=0;_view3d=null;shadowMapHandle;constructor(e){super(e),this.shadowMapHandle=e.shadowMapHandle}get renderTarget(){return this._renderTarget===null&&(this._renderTarget=et(this._quality,Math.max(this._layerCount,1))),this._renderTarget}_growAtlas(e){e<=this._layerCount||(this._layerCount=Math.min(e,16),this._releaseTarget())}set quality(e){e!==this._quality&&(this._quality=e,this._releaseTarget())}get quality(){return this._quality}beginFrame(e){this._view3d=e,this.quality=e.shadowQuality,this._frameCount++,e._shadowDataList.reset()}unload(){this._releaseTarget()}_releaseTarget(){let e=this._renderTarget;if(!e)return;this._renderTarget=null,this.targetVersion++,this._view3d&&this._bindShadowSource(this._view3d,be.source);let t=e.depthStencilTexture;e.destroy(),t.destroy()}_bindShadowSource(e,t){let{group:n,slot:r}=e._graph.globalTextureBindings.shadowMap;n.getResource(r)!==t&&(n.setResource(t,r),e._invalidateBundleCaches())}setup(e){e.produce(this.shadowMapHandle)}condition(e){let t=e.lights;for(let n=0;n<t.length;n++)if(t[n].canCastShadow)return this._hasCasters(e.view3d);return!1}_hasCasters(e){if(this._hasCastersFrame===this._frameCount)return this._hasCastersValue;this._hasCastersFrame=this._frameCount;let t=e._meshBatches,n=!1;for(let e=0;e<t.length&&!n;e++)n=(t[e].drawLists[this.bit]?.view.count??0)>0;return this._hasCastersValue=n,n}getShadowGPUData(e){return e._gpuShadowData??={inverseLightMatrix:new K,lightProjectionMatrix:new K,targetVersion:this.targetVersion}}_cascadeSlot(e,t){let n=this.getShadowGPUData(e).cascades??=[];return n[t]??={cameraData:new Wo,bias:0,normalBias:0,mapSize:0,cascadeCount:0,splits:null,needsRender:!0}}_commitCascadeCamera(e,t,n){Jo.getInverse(t),Jo.extractPosition(Yo);let r=e.cameraData;r.set(Yo,t,n),r.frustum.setFromProjectionMatrix(r.viewProjection)}updateLightShadowData(e,t){if(!e.canCastShadow)return;let n=t.camera,r=this.getShadowGPUData(e),{inverseLightMatrix:i,lightProjectionMatrix:a}=r,o=r.targetVersion!==this.targetVersion,s=Je[this._quality],c=e._shadowRefreshRequested,l=e.shadow.update,u=e.shadow.bias??$o;if(e.type===`spot`||e.shadow.cascades===void 0){let n=this._cascadeSlot(e,0),r=Ze(Qe(l,0),this._frameCount,c);if(!r){if(e.type===`spot`)tt(e,i,a,this._applyZRangeFix),this._commitCascadeCamera(n,i,a),n.normalBias=e.shadow.normalBias??es;else{let r=e.shadow.bounds??this._resolveAutoShadowBounds(e,t,s);r!==void 0&&!r.isEmpty()&&(i.getInverse(e.worldTransform),qe(r,i,a,s,this._applyZRangeFix),this._commitCascadeCamera(n,i,a),n.normalBias=this._resolveNormalBias(e,a,s))}}n.bias=u,n.mapSize=s,n.cascadeCount=0,n.splits=null,n.needsRender=o||!r;return}e.shadow.bounds!==void 0&&Tn(`pixijs-3d-shadow-bounds-cascades`,as),i.getInverse(e.worldTransform);let d=$e(e),f=e.shadow.lambda,p=Math.min(e.shadow.maxDistance??ns,n.far),m=this._cascadeSlot(e,0),h=m.splits??=[];Re(n.near,p,d,f,h),ze(n,i);for(let t=0;t<d;t++){let r=t===0?m:this._cascadeSlot(e,t),f=Ze(Qe(l,t),this._frameCount,c);f||(We(n,t===0?n.near:h[t-1],h[t],a,s,this._applyZRangeFix),this._commitCascadeCamera(r,i,a),r.normalBias=this._resolveNormalBias(e,a,s)),r.bias=u,r.mapSize=s,r.cascadeCount=t===0&&d>1?d:0,t>0&&(r.splits=null),r.needsRender=o||!f}}_completeShadowUpdate(e){e._gpuShadowData&&(e._gpuShadowData.targetVersion=this.targetVersion),e._shadowRefreshRequested=!1}_resolveAutoShadowBounds(e,t,n){let r=this._countSceneCasters(t),i=e._autoShadowBounds;if(r>is&&e._autoShadowBoundsFrozen)return i??void 0;let a=this._ensureSceneCasterBounds(t);if(a.isEmpty())return i??void 0;let o=i??(e._autoShadowBounds=new q);return o.copyFrom(a),r<=is?e._autoShadowBoundsFrozen=!1:(e._autoShadowBoundsFrozen=!0,Tn(`pixijs-3d-shadow-autofit-cap`,`Shadow auto-fit: ${r} shadow casters is over the auto-measure cap (${is}), so the shadow box was fitted once and frozen. If casters move or spawn outside it, set shadow.bounds, enable shadow.cascades, or call light.fitShadowBounds() after changes.`)),this._warnIfShadowBoxLarge(o,n),o}_countSceneCasters(e){let t=0,n=e._meshBatches;for(let e=0;e<n.length;e++){let r=n[e];if(!r.renderData._worldVisible)continue;let i=r.drawLists[this.bit];i&&(t+=i.view.count)}return t}_ensureSceneCasterBounds(e){if(this._sceneBoundsFrame===this._frameCount)return this._sceneCasterBounds;this._sceneBoundsFrame=this._frameCount;let t=this._sceneCasterBounds.makeEmpty(),n=e._meshBatches;for(let e=0;e<n.length;e++){let r=n[e];if(!r.renderData._worldVisible)continue;let i=r.drawLists[this.bit];if(!i||i.view.count===0)continue;let a=e===0?null:r.renderData.worldTransform,o=i.view.items,s=i.view.renderableIndices;for(let e=0;e<i.view.count;e++){let n=o[s[e]];if(n._worldVisible===0)continue;let r=n.boundingSphere;if(r.radius<0)continue;let i=a?r.applyMatrix4(a,Xo):r;t.union(i.getBounds(Zo))}}return t}_warnIfShadowBoxLarge(e,t){if(e.isEmpty())return;let n=e.getSize(Qo);Math.max(n.x,n.y,n.z)/t>rs&&Tn(`pixijs-3d-shadow-autofit-large`,os)}_resolveNormalBias(e,t,n){return e.shadow.normalBias===void 0?ts*(2/(t.elements[0]*n)):e.shadow.normalBias}prepareShadow(e,t){let n=t._shadowDataList,r=this._claimShadowSlots(e,t,n.count);if(r===0)return;this._growAtlas(n.count+r),this.updateLightShadowData(e,t);let i=this.getShadowGPUData(e).cascades;for(let e=0;e<r;e++)n.add(i[e])}_claimShadowSlots(e,t,n){let r=e.canCastShadow&&this._hasCasters(t),i=$e(e);return r&&n+i<=16?(e._shadowDataIndex=n,i):(r&&Tn(`pixijs-3d-shadow-budget`,ss),e._shadowDataIndex=-1,0)}destroy(){this._destroyed||(this._destroyed=!0,this._view3d=null,this._releaseTarget(),super.destroy())}},ls={bindGroups:[{name:`global`,ubo:!0},`camera`],gl:{vertex:`#version 300 es

{{header}}

void main() {
  mat4 modelMatrix;

  vec4 position;
  vec3 normal = vec3(0.0);
  vec3 tangent = vec3(0.0);

  {{input}}

  vec4 worldPosition = modelMatrix * position;
  gl_Position = uViewProjectionMatrix * worldPosition;

  {{end}}
}`,fragment:`#version 300 es
out vec4 fragColor;

{{header}}

void main() {
    fragColor = vec4(0.);
}`}},us=class extends cs{constructor(e){let t=Jn();t.depthTest=!0,t.culling=!0,t.clockwiseFrontFace=!0,t.blend=!1,super({renderer:e.renderer,name:`shadow`,description:`Renders shadow-casting scene geometry into each light shadow map.`,bit:J.SHADOW,shadowMapHandle:e.shadowMapHandle,descriptor:{shaderDescriptor:{bitsGl:[Ko,oo],template:ls,includeGlobal:!1},state:t}})}_applyZRangeFix=!1;render(e){let{view3d:t,lights:n}=e;if(!n.find(e=>e.canCastShadow))return;this._bindShadowSource(t,this.renderTarget.depthStencilTexture),this.pipe.renderer.colorMask.setMask(0);let r=this.pipe.renderer.material3d.batcher,i=e.globalBindGroup,a=n.some(e=>e.castShadow&&e._gpuShadowData&&e._shadowDataIndex>=0);for(let e of t._meshBatches){if(!e.renderData._worldVisible)continue;let n=e.drawLists[this.bit];if(!n)continue;let o=n.view;o.count!==0&&a&&n.nextBuild(t._updateTick)&&(n.claimDrawBuilt(),r.build({renderables:o,list:n,globalBindGroup:i,passBit:this.bit,bindsMaterial:!1}))}for(let e of n){if(!Ye(e))continue;let n=$e(e);for(let a=0;a<n;a++){let n=this._cascadeSlot(e,a);if(!n.needsRender)continue;let o=n.cameraData.frustum;this.pipe.renderer.renderTarget.bind({target:this.renderTarget,clear:!0,layer:e._shadowDataIndex+a});for(let e of t._meshBatches){if(!e.renderData._worldVisible)continue;let t=e.drawLists[this.bit];t&&t.view.count!==0&&(i.setResource(e.storeBuffer.texture.source,`uMeshStoreTexture`),t.glData.indexTexture&&i.setResource(t.glData.indexTexture.texture.source,`uRenderInstanceTexture`),r.draw(this.pipe.renderer,t,e,o,n.cameraData))}}this._completeShadowUpdate(e)}this.pipe.renderer.colorMask.setMask(15),e.activeTarget=null}},ds;j.register({clear:()=>{ds?.destroy(!0),ds=void 0}});function fs(){return ds??=new _({attributes:{aPosition:new Float32Array([-1,-1,3,-1,-1,3])}}),ds}var ps={name:`iblSamplingFuncs`,requires:[Da],gpu:{header:`
fn radicalInverseVdC(bits_in: u32) -> f32 {
  var bits = bits_in;
  bits = (bits << 16u) | (bits >> 16u);
  bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
  bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
  bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
  bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
  return f32(bits) * 2.3283064365386963e-10;
}

fn hammersley(i: u32, N: u32) -> vec2<f32> {
  return vec2<f32>(f32(i) / f32(N), radicalInverseVdC(i));
}

fn importanceSampleGGX(Xi: vec2<f32>, N: vec3<f32>, roughness: f32) -> vec3<f32> {
  let a = roughness * roughness;

  let phi = 2.0 * PI * Xi.x;
  let cosTheta = sqrt((1.0 - Xi.y) / (1.0 + (a * a - 1.0) * Xi.y));
  let sinTheta = sqrt(1.0 - cosTheta * cosTheta);

  let H = vec3<f32>(
    cos(phi) * sinTheta,
    sin(phi) * sinTheta,
    cosTheta
  );

  var up: vec3<f32>;
  if abs(N.z) < 0.999 {
    up = vec3<f32>(0.0, 0.0, 1.0);
  } else {
    up = vec3<f32>(1.0, 0.0, 0.0);
  }

  let tangent = normalize(cross(up, N));
  let bitangent = cross(N, tangent);

  let sampleVec = tangent * H.x + bitangent * H.y + N * H.z;
  return normalize(sampleVec);
}
`},gl:{header:`
float radicalInverseVdC(uint bits) {
    bits = (bits << 16u) | (bits >> 16u);
    bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
    bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
    bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
    bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
    return float(bits) * 2.3283064365386963e-10;
}

vec2 hammersley(uint i, uint N) {
    return vec2(float(i) / float(N), radicalInverseVdC(i));
}

vec3 importanceSampleGGX(vec2 Xi, vec3 N, float roughness) {
    float a = roughness * roughness;

    float phi = 2.0 * PI * Xi.x;
    float cosTheta = sqrt((1.0 - Xi.y) / (1.0 + (a * a - 1.0) * Xi.y));
    float sinTheta = sqrt(1.0 - cosTheta * cosTheta);

    vec3 H = vec3(
        cos(phi) * sinTheta,
        sin(phi) * sinTheta,
        cosTheta
    );

    vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(up, N));
    vec3 bitangent = cross(N, tangent);

    vec3 sampleVec = tangent * H.x + bitangent * H.y + N * H.z;
    return normalize(sampleVec);
}
`}};function ms(e,t){if(!(e.type!==m.WEBGL||e.context.extensions.colorBufferFloat))throw Error(`${t}: this WebGL 2 device has no EXT_color_buffer_float, so it cannot draw into a float texture.`)}function hs(e){return e.type===m.WEBGPU?e.gpu.device.features.has(`rg11b10ufloat-renderable`)?`rg11b10ufloat`:`rgba16float`:`rg11b10ufloat`}var gs=64512;function _s(e){return e.autoGenerateMipmaps?Math.floor(Math.log2(Math.max(e.pixelWidth,e.pixelHeight)))+1:e.mipLevelCount}function vs(e){let{renderer:t,sourceTexture:n}=e,r=e.size??Math.min(256,Math.max(128,n.source.pixelWidth)),i=e.sampleCount??1024,a=e.label??`ibl-specular`;ms(t,`View3D environment, for the cube a cubemap environment is prefiltered into`);let o=hs(t),c=e.mipLevelCount??5,l={bindGroups:[`local`],gpu:`
     {{header}}

     fn getDirection(face: i32, pos: vec2<f32>) -> vec3<f32> {
        let u = pos.x;
        let v = -pos.y;
        
        var dir = vec3<f32>(0.0);
        
        switch face {
            case 0: { dir = vec3<f32>(1.0, -v, -u); }
            case 1: { dir = vec3<f32>(-1.0, -v, u); }
            case 2: { dir = vec3<f32>(u, 1.0, v); }
            case 3: { dir = vec3<f32>(u, -1.0, -v); }
            case 4: { dir = vec3<f32>(u, -v, 1.0); }
            default: { dir = vec3<f32>(-u, -v, -1.0); }
        }

        return dir;
     }

     fn sourceLod(NdotH: f32, roughness: f32, solidAnglePerTexel: f32) -> f32 {
        let a2 = roughness * roughness * roughness * roughness;
        let d = NdotH * NdotH * (a2 - 1.0) + 1.0;
        let pdf = a2 / (PI * d * d) * 0.25;
        let solidAnglePerSample = 1.0 / (local.sampleCount * pdf + 1e-4);
        return clamp(0.5 * log2(solidAnglePerSample / solidAnglePerTexel) + 1.0, 0.0, local.sourceMaxMip);
     }

     @vertex
     fn mainVertex(input: VertexInput) -> VertexOutput {
       var output: VertexOutput;
       output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
       output.vDir = getDirection(i32(local.layer + 0.5), input.aPosition);
       return output;
     }

     @fragment
     fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
        let N = normalize(input.vDir);
        let R = N;
        let V = R;
        
        let maxMipLevel = f32(local.mipLevelCount) - 1.0;
        let roughness = local.mipLevel / maxMipLevel;
        
        if roughness < 0.01 {
            let s = textureSampleLevel(uSourceTexture, uSampler, N, 0.0).rgb;
            return vec4<f32>(min(decodeToLinear(s), vec3<f32>(${gs}.0)), 1.0);
        }
        
        var prefilteredColor = vec3<f32>(0.0);
        var totalWeight = 0.0;
        
        let sampleCount = u32(local.sampleCount);
        let solidAnglePerTexel = 4.0 * PI / (6.0 * local.sourceSize * local.sourceSize);
        
        for (var i = 0u; i < sampleCount; i++) {
            let Xi = hammersley(i, sampleCount);
            let H = importanceSampleGGX(Xi, N, roughness);
            let L = normalize(2.0 * dot(V, H) * H - V);
            
            let NdotL = max(dot(N, L), 0.0);
            let lod = sourceLod(dot(N, H), roughness, solidAnglePerTexel);
            let sampleColor = decodeToLinear(textureSampleLevel(uSourceTexture, uSampler, L, lod).rgb);
            
            let weight = NdotL * step(0.0001, NdotL);
            prefilteredColor += sampleColor * weight;
            totalWeight += weight;
        }
        
        prefilteredColor = prefilteredColor / max(totalWeight, 1e-4);
        
        return vec4<f32>(min(prefilteredColor, vec3<f32>(${gs}.0)), 1.0);
     }
  `,gl:{vertex:`#version 300 es
        {{header}}

        vec3 getDirection(int face, vec2 pos) {
            float u = pos.x;
            float v = pos.y;
            
            vec3 dir = vec3(0.0);
            
            switch(face) {
                case 0: dir = vec3(1.0, -v, -u); break;
                case 1: dir = vec3(-1.0, -v, u); break;
                case 2: dir = vec3(u, 1.0, v); break;
                case 3: dir = vec3(u, -1.0, -v); break;
                case 4: dir = vec3(u, -v, 1.0); break;
                default: dir = vec3(-u, -v, -1.0); break;
            }

            return dir;
        }

        void main() {
            gl_Position = vec4(aPosition, 0.0, 1.0);
            vDir = getDirection(int(layer + 0.5), aPosition);
        }
      `,fragment:`#version 300 es
        {{header}}

        out vec4 fragColor;

        float sourceLod(float NdotH, float roughness, float solidAnglePerTexel) {
            float a2 = roughness * roughness * roughness * roughness;
            float d = NdotH * NdotH * (a2 - 1.0) + 1.0;
            float pdf = a2 / (PI * d * d) * 0.25;
            float solidAnglePerSample = 1.0 / (sampleCount * pdf + 1e-4);
            return clamp(0.5 * log2(solidAnglePerSample / solidAnglePerTexel) + 1.0, 0.0, sourceMaxMip);
        }

        void main() {
            vec3 N = normalize(vDir);
            vec3 R = N;
            vec3 V = R;
            
            float maxMipLevel = mipLevelCount - 1.0;
            float roughness = mipLevel / maxMipLevel;
            
            if (roughness < 0.01) {
                vec3 s = textureLod(uSourceTexture, N, 0.0).rgb;
                fragColor = vec4(min(decodeToLinear(s), vec3(${gs}.0)), 1.0);
                return;
            }
            
            vec3 prefilteredColor = vec3(0.0);
            float totalWeight = 0.0;
            
            uint sampleCountUint = uint(sampleCount);
            float solidAnglePerTexel = 4.0 * PI / (6.0 * sourceSize * sourceSize);
            
            for (uint i = 0u; i < sampleCountUint; i++) {
                vec2 Xi = hammersley(i, sampleCountUint);
                vec3 H = importanceSampleGGX(Xi, N, roughness);
                vec3 L = normalize(2.0 * dot(V, H) * H - V);
                
                float NdotL = max(dot(N, L), 0.0);
                float lod = sourceLod(dot(N, H), roughness, solidAnglePerTexel);
                vec3 sampleColor = decodeToLinear(textureLod(uSourceTexture, L, lod).rgb);
                
                float weight = NdotL * step(0.0001, NdotL);
                prefilteredColor += sampleColor * weight;
                totalWeight += weight;
            }
            
            prefilteredColor = prefilteredColor / max(totalWeight, 1e-4);
            fragColor = vec4(min(prefilteredColor, vec3(${gs}.0)), 1.0);
        }
      `}},d={name:`iblPrefilter`,requires:[ps,Ia(!La(n.source.format))],attributes:{aPosition:`float32x2`},interStage:{vDir:`vec3<f32>`},bindings:{local:{uSourceTexture:`texture_cube<f32>`,uSampler:`sampler`,layer:`f32`,mipLevel:`f32`,mipLevelCount:`f32`,sampleCount:`f32`,sourceSize:`f32`,sourceMaxMip:`f32`}}},f=new ae({label:a,width:r,height:r,viewDimension:`cube`,arrayLayerCount:6,mipLevelCount:c,format:o}),p=new u({layer:{value:0,type:`f32`},mipLevel:{value:0,type:`f32`},mipLevelCount:{value:c,type:`f32`},sampleCount:{value:i,type:`f32`},sourceSize:{value:n.source.pixelWidth,type:`f32`},sourceMaxMip:{value:_s(n.source)-1,type:`f32`}}),m=new s({local:p,uSourceTexture:n.source,uSampler:n.source.style}),h=t.material3d.compileIsolatedShader([d],l,{0:m}),g=fs(),_=new ne({colorTextures:[f]}),v=h.resources.local,y=t.renderTarget.renderTarget?t.renderTarget.getBindState():null;for(let e=0;e<6;e++)for(let n=0;n<c;n++){v.uniforms.layer=e,v.uniforms.mipLevel=n;let r=`uniformBatch`in t.renderPipes?t.renderPipes.uniformBatch.getUboResource(v):v;m.setResource(r,`local`),t.renderTarget.bind({target:_,clear:!0,mipLevel:n,layer:e}),t.encoder.draw({geometry:g,shader:h,state:L.default2d})}return y&&t.renderTarget.bind(y),m.destroy(),h.destroy(),_.destroy(),new F({source:f})}var ys=(e,t,n,r,i)=>{let{center:a,radius:o}=e.boundsSphere;if(t[i]=a.x,t[i+1]=a.y,t[i+2]=a.z,t[i+3]=e.dynamic?-1:o+e._morphBoundsExpansion,e.morphTargetCount>0){let t=e._morphDeltaBase>=0;n[i+4]=t?e._morphDeltaBase:0,n[i+5]=t?e.morphTargetCount:0,n[i+6]=t&&e._geometryAtlasAllocation?.baseVertex||0}},bs=class extends Yi{constructor(e=100){super({stride:8,indexKey:`_geometryDataIndex`,copier:ys,initialSize:e})}set(e){let t=e._geometryDataStore;return t!==this&&(t?.remove(e),e._geometryDataStore=this),super.set(e)}},xs=class extends ce{constructor(e){super(e),this.buffer.off(`change`,this.onBufferChange,this)}},Ss=1024,Cs=16;function ws(e,t){let n=e,r=t;for(;r;)[n,r]=[r,n%r];return e/n*t}var Ts=class{data;_retiredTextures=[];texture;_buffer=null;_retiredBuffers=[];_alignment=0;_texelsPerUnit=0;_end=0;_freePlaces=new Map;_dirtyQueue=[];_dirtyCount=0;_ranges=new Uint32Array(64);bufferVersion=0;_bufferCallBytes=0;constructor(e){let{alignment:t,rendererType:n}=e;if(!(t>0))throw Error(`MaterialDataStoreBuffer: renderer.limits.minUniformBufferOffsetAlignment is ${t}; the limits system fills it in after the renderer has a context`);this._alignment=ws(t,Cs),this._texelsPerUnit=this._alignment/Cs,this._bufferCallBytes=n===m.WEBGPU?Wi:1/0,this.data=new Float32Array(An(Ss*4)),this.texture=new I({source:Mn(this.data)})}enqueueDirty(e){this.data&&!e._storeQueued&&(e._storeQueued=!0,this._dirtyQueue[this._dirtyCount++]=e)}register(e){let t=e._uploadQueue;(t!==this||e._materialIndex===-1)&&(t&&t!==this&&t.remove(e),e._uploadQueue=this,e._storeQueued=!1,this._allocate(e),this.enqueueDirty(e))}remove(e){let t=e._materialIndex;if(t<0||(e._materialIndex=-1,!this.data))return;let n=this._units(e),r=this._freePlaces.get(n);r||this._freePlaces.set(n,r=[]),r.push(t)}uniformResource(e){let t=this._buffer??=new Y({data:this.data,usage:U.UNIFORM|U.COPY_DST,label:`MaterialStore`}),n=e._materialIndex*Cs,r=e._uniformResource;return r&&r.buffer===t&&r.offset===n||(r?.destroy(!1),r=e._uniformResource=new xs({buffer:t,offset:n,size:this._units(e)*this._alignment})),r}update(){let e=this._dirtyQueue,t=this._dirtyCount;if(t===0)return;this._dirtyCount=0;let n=this.data,r=0,i=0,a=1/0,o=-1/0;for(let s=0;s<t;s++){let t=e[s];if(e[s]=null,t._uploadQueue!==this)continue;t._storeQueued=!1;let c=t.data._f32,l=t._materialIndex*4,u=l+c.length;if(n.set(c,l),r*2+2>this._ranges.length){let e=new Uint32Array(this._ranges.length*2);e.set(this._ranges),this._ranges=e}this._ranges[r*2]=l,this._ranges[r*2+1]=u,r++,i+=u-l,l<a&&(a=l),u>o&&(o=u)}if(r===0)return;let s=this._ranges,c=(o-a)*4,l=i*4,u=this.texture.source;if(r*16384+l<c)for(let e=0;e<r;e++)Pn(u,s[e*2],s[e*2+1]);else Pn(u,a,o);let d=this._buffer;if(d){if(c>=Gi&&r*this._bufferCallBytes+l<c)for(let e=0;e<r;e++){let t=s[e*2];d.update((s[e*2+1]-t)*4,t*4)}else d.update(c,a*4)}}destroy(){if(this.data){this._buffer?.destroy();for(let e=0;e<this._retiredBuffers.length;e++)this._retiredBuffers[e].destroy();for(let e=0;e<this._retiredTextures.length;e++)this._retiredTextures[e].destroy(!0);this.texture.destroy(!0),this.data=null,this._buffer=null,this._retiredBuffers=null,this._retiredTextures=null,this.texture=null,this._freePlaces=null,this._dirtyQueue=null,this._dirtyCount=0,this._ranges=null}}_units(e){return Math.ceil(e.data._f32.byteLength/this._alignment)}_allocate(e){if(e._materialIndex>=0)return;let t=this._units(e),n=this._freePlaces.get(t)?.pop();if(n===void 0){let e=(this._end+t)*this._alignment;e>this.data.byteLength&&this._expand(e/4),n=this._end*this._texelsPerUnit,this._end+=t}e._materialIndex=n}_expand(e){let t=this.data.length*2;t<e&&(t=e),t=An(t);let n=new Float32Array(t);n.set(this.data),this.data=n,this._retiredTextures.push(this.texture),this.texture=new I({source:Mn(this.data)}),this._buffer&&=(this._retiredBuffers.push(this._buffer),null),this.bufferVersion++}},Es=4,Ds=class{data;_buffer=null;_bufferResource=null;bufferVersion=0;_deltaCursor=0;_deltaCapacity=0;_weightCursor=0;_freeSlots=new Map;_freeDeltaBlocks=new Map;_minDirty=1/0;_maxDirty=-1/0;_retiredBuffers=[];_texture=null;_textureSource=null;constructor(e={}){this._deltaCapacity=e.deltaCapacity??4096;let t=ks(this._deltaCapacity,e.weightCapacity??1024);this.data=new Float32Array(this._deltaCapacity+t)}get buffer(){return this._buffer??=new Y({data:this.data,usage:U.STORAGE|U.COPY_DST|U.COPY_SRC,label:`MorphStoreBuffer`,shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new ce({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}uploadDeltas(e){let t=e._morphStore;if(t===this)return;if(t){t.freeDeltas(e),V(`MorphStoreBuffer: geometry #${e.uid} was packed by another renderer and draws unmorphed here`);return}let n=e._morphTargets;if(!n||n.length===0)return;let r=e.hasMorphNormals,i=r?8:Es,a=n.length,o=n[0].positions.length/3,s=o*a*i,c=this._freeDeltaBlocks.get(s),l;c&&c.length>0?l=c.pop():(l=this._deltaCursor,l+s>this._deltaCapacity&&this._growArena(l+s),this._deltaCursor+=s);let u=new Float64Array(a),d=this.data;for(let e=0;e<o;e++){let t=e*3;for(let o=0;o<a;o++){let s=l+(e*a+o)*i,c=n[o].positions,f=c[t],p=c[t+1],m=c[t+2];d[s]=f,d[s+1]=p,d[s+2]=m,d[s+3]=0;let h=f*f+p*p+m*m;if(h>u[o]&&(u[o]=h),r){let e=n[o].normals;d[s+4]=e[t],d[s+5]=e[t+1],d[s+6]=e[t+2],d[s+7]=0}}}let f=0;for(let e=0;e<a;e++)f+=Math.sqrt(u[e]);e._morphBoundsExpansion=f,e._morphDeltaBase=l,e._morphDeltaFloats=s,e._morphStore=this,e._morphTargets=null,this._markDirty(l,l+s-1)}freeDeltas(e){let t=e._morphDeltaBase;if(t<0)return;let n=e._morphDeltaFloats;e._morphDeltaBase=-1,e._morphDeltaFloats=0,e._morphStore=null,this.data&&Os(this._freeDeltaBlocks,n,t)}sync(e){for(let t=0;t<e.length;t++)this.uploadDeltas(e[t].geometry);let t=this._deltaCapacity;for(let n=0;n<e.length;n++){let r=e[n],i=r._morph;i._store!==this&&(i._store?.freeSlot(i),this.allocSlot(i));let a=t+i._slot;i._weightIndex!==a&&(i._weightIndex=a,r._markStoreDirty()),this.writeWeights(i)}this.update()}allocSlot(e){let t=1;for(;t<e.weights.length;)t<<=1;let n=this._freeSlots.get(t),r;n&&n.length>0?r=n.pop():(r=this._weightCursor,this._deltaCapacity+r+t>this.data.length&&this._growWeights(r+t),this._weightCursor+=t),e._slot=r,e._slotSize=t,e._store=this}freeSlot(e){let t=e._slot;if(t<0)return;let n=e._slotSize;e._slot=-1,e._slotSize=0,e._store=null,this.data&&Os(this._freeSlots,n,t)}writeWeights(e){let t=e.weights,n=this.data,r=this._deltaCapacity+e._slot,i=Math.min(t.length,e._slotSize),a=!1;for(let e=0;e<i;e++){let i=t[e];n[r+e]!==i&&(n[r+e]=i,a=!0)}a&&this._markDirty(r,r+i-1)}update(){this._minDirty>this._maxDirty||(this._buffer?.update((this._maxDirty-this._minDirty+1)*4,this._minDirty*4),this._textureSource&&Pn(this._textureSource,this._minDirty,this._maxDirty+1),this._minDirty=1/0,this._maxDirty=-1/0)}_freeRetired(){for(let e=0;e<this._retiredBuffers.length;e++)this._retiredBuffers[e].destroy();this._retiredBuffers.length=0}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this._texture=null,this._textureSource=null,this.data=null,this._buffer=null,this._bufferResource=null)}_markDirty(e,t){e<this._minDirty&&(this._minDirty=e),t>this._maxDirty&&(this._maxDirty=t)}_growArena(e){let t=this._deltaCapacity;for(;t<e;)t*=2;this._reallocate(t,this.data.length-this._deltaCapacity)}_growWeights(e){let t=this.data.length-this._deltaCapacity;for(;t<e;)t*=2;this._reallocate(this._deltaCapacity,t)}_reallocate(e,t){t=ks(e,t);let n=new Float32Array(e+t);if(n.set(this.data.subarray(0,this._deltaCursor),0),n.set(this.data.subarray(this._deltaCapacity,this._deltaCapacity+this._weightCursor),e),this.data=n,this._deltaCapacity=e,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:e,height:t}=jn(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==e||this._textureSource.height!==t)&&this._textureSource.resize(e,t),this._textureSource.update()}}_initTexture(){let{width:e,height:t}=jn(this.data.length);return this._textureSource=new E({resource:this.data,width:e,height:t,format:`rgba32float`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`}),this._texture=new I({source:this._textureSource}),this._texture}};function Os(e,t,n){let r=e.get(t);r||(r=[],e.set(t,r)),r.push(n)}function ks(e,t){let n=e+t;return t+(An(n)-n)}function As(e,t,n,r,i){let a=!1;return n.lastAtlasBufferVersion!==e.bufferVersion&&(n.lastAtlasBufferVersion=e.bufferVersion,a=!0),n.lastMaterialStoreBufferVersion!==t.bufferVersion&&(n.lastMaterialStoreBufferVersion=t.bufferVersion,a=!0),n.lastMorphStoreBufferVersion!==r.bufferVersion&&(n.lastMorphStoreBufferVersion=r.bufferVersion,a=!0),i&&n.lastGeometryStoreBufferVersion!==i.bufferVersion&&(n.lastGeometryStoreBufferVersion=i.bufferVersion,a=!0),a}var js={bindGroups:[`local`],gpu:{bindGroups:[`local`],gpu:`
{{header}}

fn geometrySchlickGGX(NdotV: f32, roughness: f32) -> f32 {
   let a = roughness;
   let k = (a * a) / 2.0;
   
   return NdotV / (NdotV * (1.0 - k) + k);
}

fn geometrySmith(N: vec3<f32>, V: vec3<f32>, L: vec3<f32>, roughness: f32) -> f32 {
   let NdotV = max(dot(N, V), 0.0);
   let NdotL = max(dot(N, L), 0.0);
   let ggx1 = geometrySchlickGGX(NdotV, roughness);
   let ggx2 = geometrySchlickGGX(NdotL, roughness);
   
   return ggx1 * ggx2;
}

fn integrateBRDF(NdotV: f32, roughness: f32, sampleCount: u32) -> vec2<f32> {
   let V = vec3<f32>(sqrt(1.0 - NdotV * NdotV), 0.0, NdotV);
   let N = vec3<f32>(0.0, 0.0, 1.0);
   
   var A = 0.0;
   var B = 0.0;
   
   for (var i = 0u; i < sampleCount; i++) {
       let Xi = hammersley(i, sampleCount);
       let H = importanceSampleGGX(Xi, N, roughness);
       let L = normalize(2.0 * dot(V, H) * H - V);
       
       let NdotL = max(L.z, 0.0);
       let NdotH = max(H.z, 0.0);
       let VdotH = max(dot(V, H), 0.0);
       
       if NdotL > 0.0 {
           let G = geometrySmith(N, V, L, roughness);
           let G_Vis = (G * VdotH) / (NdotH * NdotV);
           let Fc = pow(1.0 - VdotH, 5.0);
           
           A += (1.0 - Fc) * G_Vis;
           B += Fc * G_Vis;
       }
   }
   
   A = A / f32(sampleCount);
   B = B / f32(sampleCount);
   
   return vec2<f32>(A, B);
}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  output.vUv = vec2<f32>(input.aPosition.x * 0.5 + 0.5, -input.aPosition.y * 0.5 + 0.5);
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
   let NdotV = input.vUv.x;
   let roughness = input.vUv.y;
   
   let clampedNdotV = max(NdotV, 0.001);
   
   let clampedRoughness = max(roughness, 0.01);
   
   let result = integrateBRDF(clampedNdotV, clampedRoughness, u32(local.sampleCount));
   
   return vec4<f32>(result.x, result.y, 0.0, 1.0);
}
`}.gpu,gl:{bindGroups:[`local`],gl:{vertex:`#version 300 es
      {{header}}
      void main() {
          gl_Position = vec4(aPosition, 0.0, 1.0);
          vUv = aPosition * 0.5 + 0.5;
      }
    `,fragment:`#version 300 es
      {{header}}

      float geometrySchlickGGX(float NdotV, float roughness) {
          float a = roughness;
          float k = (a * a) / 2.0;
          return NdotV / (NdotV * (1.0 - k) + k);
      }

      float geometrySmith(vec3 N, vec3 V, vec3 L, float roughness) {
          float NdotV = max(dot(N, V), 0.0);
          float NdotL = max(dot(N, L), 0.0);
          float ggx1 = geometrySchlickGGX(NdotV, roughness);
          float ggx2 = geometrySchlickGGX(NdotL, roughness);
          return ggx1 * ggx2;
      }

      vec2 integrateBRDF(float NdotV, float roughness, uint sampleCount) {
          vec3 V = vec3(sqrt(1.0 - NdotV * NdotV), 0.0, NdotV);
          vec3 N = vec3(0.0, 0.0, 1.0);

          float A = 0.0;
          float B = 0.0;

          for(uint i = 0u; i < sampleCount; i++) {
              vec2 Xi = hammersley(i, sampleCount);
              vec3 H = importanceSampleGGX(Xi, N, roughness);
              vec3 L = normalize(2.0 * dot(V, H) * H - V);

              float NdotL = max(L.z, 0.0);
              float NdotH = max(H.z, 0.0);
              float VdotH = max(dot(V, H), 0.0);

              if(NdotL > 0.0) {
                  float G = geometrySmith(N, V, L, roughness);
                  float G_Vis = (G * VdotH) / (NdotH * NdotV);
                  float Fc = pow(1.0 - VdotH, 5.0);

                  A += (1.0 - Fc) * G_Vis;
                  B += Fc * G_Vis;
              }
          }

          return vec2(A / float(sampleCount), B / float(sampleCount));
      }

      out vec4 fragColor;

      void main() {
          float NdotV = vUv.x;
          float roughness = vUv.y;
          float clampedNdotV = max(NdotV, 0.001);
          float clampedRoughness = max(roughness, 0.01);
          
          vec2 result = integrateBRDF(clampedNdotV, clampedRoughness, uint(sampleCount));
          fragColor = vec4(result.x, result.y, 0.0, 1.0);
      }
    `}}.gl};function Ms(e){let{renderer:t}=e,n=e.size??256,r=e.sampleCount??1024,i={name:`brdfLut`,requires:[ps],attributes:{aPosition:`float32x2`},interStage:{vUv:`vec2<f32>`},bindings:{local:{sampleCount:`f32`}}},a=new s({local:new u({sampleCount:{value:r,type:`f32`}})}),o=t.material3d.compileIsolatedShader([i],js,{0:a}),c=ue.create({width:n,height:n,format:`rg16float`}).source,l=new I({source:c}),d=fs(),f=t.renderTarget.renderTarget?t.renderTarget.getBindState():null;return t.renderTarget.bind({target:c,clear:!0}),t.encoder.draw({geometry:d,shader:o,state:L.default2d}),f&&t.renderTarget.bind(f),a.destroy(),o.destroy(),l}var Ns={aces:{name:`acesToneMapping`,gpu:{header:`
fn acesTonemap(linearColor: vec3<f32>) -> vec3<f32> {
  let inMat = mat3x3<f32>(
    vec3<f32>(0.59719, 0.07600, 0.02840),
    vec3<f32>(0.35458, 0.90834, 0.13383),
    vec3<f32>(0.04823, 0.01566, 0.83777),
  );
  let outMat = mat3x3<f32>(
    vec3<f32>(1.60475, -0.10208, -0.00327),
    vec3<f32>(-0.53108, 1.10813, -0.07276),
    vec3<f32>(-0.07367, -0.00605, 1.07602),
  );

  var color = inMat * (linearColor * (1.0 / 0.6));

  let a = color * (color + vec3<f32>(0.0245786)) - vec3<f32>(0.000090537);
  let b = color * (0.983729 * color + vec3<f32>(0.4329510)) + vec3<f32>(0.238081);
  color = a / b;

  return clamp(outMat * color, vec3<f32>(0.0), vec3<f32>(1.0));
}
`,fragment:{end:`
  finalColor = acesTonemap(finalColor);
  finalColor = pow(finalColor, vec3<f32>(1.0 / 2.2));
`}},gl:{header:`
vec3 acesTonemap(vec3 linearColor) {
  const mat3 inMat = mat3(
    vec3(0.59719, 0.07600, 0.02840),
    vec3(0.35458, 0.90834, 0.13383),
    vec3(0.04823, 0.01566, 0.83777)
  );
  const mat3 outMat = mat3(
    vec3(1.60475, -0.10208, -0.00327),
    vec3(-0.53108, 1.10813, -0.07276),
    vec3(-0.07367, -0.00605, 1.07602)
  );

  vec3 color = inMat * (linearColor * (1.0 / 0.6));

  vec3 a = color * (color + 0.0245786) - 0.000090537;
  vec3 b = color * (0.983729 * color + 0.4329510) + 0.238081;
  color = a / b;

  return clamp(outMat * color, 0.0, 1.0);
}
`,fragment:{end:`
  finalColor = acesTonemap(finalColor);
  finalColor = pow(finalColor, vec3(1.0 / 2.2));
`}}},reinhard:{name:`reinhardToneMapping`,gpu:{fragment:{end:`
  finalColor = finalColor / (finalColor + vec3<f32>(1.0));

  finalColor = pow(finalColor, vec3<f32>(1.0 / 2.2));
`}},gl:{fragment:{end:`
  finalColor = finalColor / (finalColor + vec3(1.0));

  finalColor = pow(finalColor, vec3(1.0 / 2.2));
`}}},uncharted2:{name:`uncharted2ToneMapping`,gpu:{header:`
fn uncharted2Curve(x: vec3<f32>) -> vec3<f32> {
  let A = 0.15;
  let B = 0.50;
  let C = 0.10;
  let D = 0.20;
  let E = 0.02;
  let F = 0.30;
  return ((x * (A * x + C * B) + D * E) / (x * (A * x + B) + D * F)) - E / F;
}

fn uncharted2Tonemap(color: vec3<f32>) -> vec3<f32> {
  let exposureBias = 2.0;
  let W = vec3<f32>(11.2);
  let curr = uncharted2Curve(color * exposureBias);
  let whiteScale = vec3<f32>(1.0) / uncharted2Curve(W);
  return curr * whiteScale;
}
`,fragment:{end:`
  finalColor = uncharted2Tonemap(finalColor);

  finalColor = pow(finalColor, vec3<f32>(1.0 / 2.2));
`}},gl:{header:`
vec3 uncharted2Curve(vec3 x) {
  float A = 0.15;
  float B = 0.50;
  float C = 0.10;
  float D = 0.20;
  float E = 0.02;
  float F = 0.30;
  return ((x * (A * x + C * B) + D * E) / (x * (A * x + B) + D * F)) - E / F;
}

vec3 uncharted2Tonemap(vec3 color) {
  float exposureBias = 2.0;
  vec3 W = vec3(11.2);
  vec3 curr = uncharted2Curve(color * exposureBias);
  vec3 whiteScale = vec3(1.0) / uncharted2Curve(W);
  return curr * whiteScale;
}
`,fragment:{end:`
  finalColor = uncharted2Tonemap(finalColor);

  finalColor = pow(finalColor, vec3(1.0 / 2.2));
`}}},none:Ra,custom:null},Ps={name:`outputStraightColor`,gpu:{fragment:{end:`finalColor = select(finalColor, finalColor / fxColor.a, fxColor.a > 0.0001);`}},gl:{fragment:{end:`finalColor = fxColor.a > 0.0001 ? finalColor / fxColor.a : finalColor;`}}},Fs={name:`outputPremultiplyColor`,gpu:{fragment:{end:`finalColor = select(finalColor, finalColor * fxColor.a, fxColor.a > 0.0001);`}},gl:{fragment:{end:`finalColor = fxColor.a > 0.0001 ? finalColor * fxColor.a : finalColor;`}}},Is={name:`outputDither`,gpu:{fragment:{end:`finalColor += (fract(52.9829189 * fract(dot(input.position.xy, vec2<f32>(0.06711056, 0.00583715)))) - 0.5) / 255.0 * fxColor.a;`}},gl:{fragment:{end:`finalColor += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0 * fxColor.a;`}}};function Ls(e){let t=e?Ns[e]:null;return t?[Ps,t,Fs,Is]:[]}var Rs={target:null,clear:R.NONE},zs=new A,Bs={name:`colorOutputDraw`,attributes:{aPosition:`float32x2`},bindings:{local:{uSource:`texture_2d<f32>`,uOffset:`vec2<f32>`}}},Vs={bindGroups:[`local`],gpu:`
{{header}}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let fxColor = textureLoad(uSource, vec2<i32>(input.position.xy + local.uOffset), 0);
  var finalColor = fxColor.rgb;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, fxColor.a);
}
`,gl:{vertex:`#version 300 es

{{header}}

void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 fxColor = texelFetch(uSource, ivec2(gl_FragCoord.xy + uOffset), 0);
  vec3 finalColor = fxColor.rgb;
  {{end}}
  fragColor = vec4(finalColor, fxColor.a);
}
`}},Hs=class{_renderer;_uniforms=new u({uOffset:{value:new Float32Array(2),type:`vec2<f32>`}});_bindGroup;_shaders=new Map;_state;constructor(e){this._renderer=e,this._bindGroup=new s({local:this._uniforms,uSource:I.WHITE.source});let t=new L;t.blend=!1,t.depthTest=!1,t.depthMask=!1,t.culling=!1,this._state=t}draw(e,t,n,r){let i=this._renderer,{viewport:a}=t,o=n.frame,s=n.source.resolution,c=Math.round(o.x*s),l=Math.round(o.y*s),u=this._uniforms.uniforms.uOffset;u[0]=a.x-c,u[1]=a.y-l,this._uniforms.update();let d=`uniformBatch`in i.renderPipes?i.renderPipes.uniformBatch.getUboResource(this._uniforms):this._uniforms;this._bindGroup.setResource(d,`local`),this._bindGroup.setResource(t.target.colorTexture,`uSource`);let f=this._shaders.get(r);f||(f=i.material3d.compileIsolatedShader([Bs,...Ls(r)],Vs,{0:this._bindGroup}),this._shaders.set(r,f)),Rs.target=n,Rs.clear=n.noFrame?R.COLOR:R.NONE,i.renderTarget.bind(Rs),Rs.target=null,e.setViewport(zs.set(c,l,a.width,a.height)),e.renderGeometry(fs(),f,this._state),this._bindGroup.setResource(I.WHITE.source,`uSource`)}destroy(){for(let e of this._shaders.values())e.destroy();this._shaders=null,this._bindGroup.destroy()}};function Us(e){return(e.cache??(e.sort===`key`?`auto`:`never`))===`auto`}function Ws(e,t,n){let r=n.x,i=n.y,a=n.z,o=e.items,s=e.renderableIndices,c=e.count;for(let e=0;e<c;e++){let n=o[s[e]],c=n._storeIndex*24,l=t[c+12]-r,u=t[c+13]-i,d=t[c+14]-a;n._sortKey=-(l*l+u*u+d*d)}e.sortForced(e=>e._sortKey)}function Gs(e,t){let n=t.x,r=t.y,i=t.z,a=e.items,o=e.renderableIndices,s=e.count;for(let e=0;e<s;e++){let t=a[o[e]],s=t.worldTransform.elements,c=s[12]-n,l=s[13]-r,u=s[14]-i;t._sortKey=-(c*c+l*l+u*u)}e.sortForced(e=>e._sortKey)}function Ks(e,t,n,r){let i=t.x,a=t.y,o=t.z,s=r.elements,c=e.items,l=e.renderableIndices,u=e.count;for(let e=0;e<u;e++){let t=c[l[e]],r=t._storeIndex*24,u=n[r+12],d=n[r+13],f=n[r+14],p=s[0]*u+s[4]*d+s[8]*f+s[12],m=s[1]*u+s[5]*d+s[9]*f+s[13],h=s[2]*u+s[6]*d+s[10]*f+s[14],g=p-i,_=m-a,v=h-o;t._sortKey=-(g*g+_*_+v*v)}e.sortForced(e=>e._sortKey)}var qs=class{_managedViews;constructor(e){this._managedViews=new pe({renderer:e,type:`renderable`,name:`view3d`}),h.on(`evict`,this._releasePooledTextures)}_releasePooledTextures=()=>{let e=this._managedViews.items;for(let t in e){let n=e[t];n&&n._releasePooledTextures()}};track(e){this._managedViews.add(e)}destroy(){h.off(`evict`,this._releasePooledTextures);let e=Object.values(this._managedViews.items);for(let t=0;t<e.length;t++)e[t]?.unload();this._managedViews.destroy()}};function Js(e){if(e)return ArrayBuffer.isView(e)?{data:e}:{data:e.buffer.data,format:e.format}}function Ys(e,t,n,i,a=!1){let o=Js(e);if(!o)return;if(o.format)return{data:o.data,size:r(o.format).size,format:o.format};if(!i&&!(o.data instanceof Float32Array))throw Error(`[Geometry3D] ${t} got ${o.data.constructor.name} data, which could be normalized or raw integers. Pass a Float32Array, or an Attribute whose format says which.`);let s=Zs(o.data,n,i!==`int`,a);return{data:s.data,size:s.size,format:$s(s.data,s.size,s.normalized)}}function Xs(e){let t=e.constructor,n=e.length/3,r=new t(n*4);for(let t=0;t<n;t++){let n=t*3,i=t*4;r[i]=e[n],r[i+1]=e[n+1],r[i+2]=e[n+2]}return r}function Zs(e,t,n,r){if(r&&e instanceof Float32Array){let n=e.length/t,r=t===3?4:t,i=new Int16Array(n*r);for(let a=0;a<n;a++){let n=a*t,o=a*r;for(let r=0;r<t;r++){let t=e[n+r];i[o+r]=(t<-1?-1:t>1?1:t)*32767}}return{data:i,size:r,normalized:!0}}return t===3&&!(e instanceof Float32Array)?{data:Xs(e),size:4,normalized:n}:{data:e,size:t,normalized:n}}function Qs(e){let t=1/0,n=1/0,r=1/0,i=-1/0,a=-1/0,o=-1/0;for(let s=0;s<e.length;s+=3){let c=e[s],l=e[s+1],u=e[s+2];c<t&&(t=c),l<n&&(n=l),u<r&&(r=u),c>i&&(i=c),l>a&&(a=l),u>o&&(o=u)}return new q(new G(t,n,r),new G(i,a,o))}function $s(e,t,n){if(e instanceof Float32Array)return t===1?`float32`:t===2?`float32x2`:t===3?`float32x3`:`float32x4`;let r=t===3?`x4`:`x${t}`;if(n){if(e instanceof Int8Array)return`snorm8${r}`;if(e instanceof Uint8Array)return`unorm8${r}`;if(e instanceof Int16Array)return`snorm16${r}`;if(e instanceof Uint16Array)return`unorm16${r}`}else{if(e instanceof Int8Array)return`sint8${r}`;if(e instanceof Uint8Array)return`uint8${r}`;if(e instanceof Int16Array)return`sint16${r}`;if(e instanceof Uint16Array)return`uint16${r}`;if(e instanceof Int32Array)return`sint32${r}`;if(e instanceof Uint32Array)return`uint32${r}`}return`float32x4`}function ec(e,t){let n=[],r=(e,t,r,i,a)=>{let o=Ys(e,t,r,i,a);o&&n.push({data:o.data,attribute:t,size:o.size,bytesPerElement:o.data.BYTES_PER_ELEMENT,format:o.format})};r(e.positions,`aPosition`,3),r(e.uvs,`aUV`,2),r(e.normals,`aNormal`,3,`norm`,e.quantizeNormals??!0),r(e.tangents,`aTangent`,4,`norm`,e.quantizeTangents??!0),r(e.joints,`aJoints`,4,`int`),r(e.weights,`aWeights`,4,`norm`),r(e.colors,`aColor`,4,`norm`),r(e.colors1,`aColor1`,4,`norm`);let a=0,o=[];for(let e=0;e<n.length;e++){let t=n[e];a=rc(a),o.push(a),a+=t.size*t.bytesPerElement}a=rc(a);let s;for(let e=0;e<n.length;e++)if(n[e].attribute===`aPosition`){s=n[e];break}let c=s.data.length/s.size,l=a*c,u=new ArrayBuffer(l),d={},f=new i({data:new Uint8Array(u),label:`interleaved-mesh-buffer`,shrinkToFit:t,usage:U.VERTEX|U.COPY_DST});for(let e=0;e<n.length;e++){let t=n[e],{data:r,attribute:i,size:s,bytesPerElement:l}=t,p=o[e],m=new r.constructor(u),h=a/l,g=p/l;if(s===2)for(let e=0;e<c;e++){let t=e*h+g,n=e*2;m[t]=r[n],m[t+1]=r[n+1]}else if(s===3)for(let e=0;e<c;e++){let t=e*h+g,n=e*3;m[t]=r[n],m[t+1]=r[n+1],m[t+2]=r[n+2]}else if(s===4)for(let e=0;e<c;e++){let t=e*h+g,n=e*4;m[t]=r[n],m[t+1]=r[n+1],m[t+2]=r[n+2],m[t+3]=r[n+3]}else for(let e=0;e<c;e++){let t=e*h+g,n=e*s;for(let e=0;e<s;e++)m[t+e]=r[n+e]}d[i]={buffer:f,format:t.format,stride:a,offset:p}}return d}function tc(e){for(let t in e){let n=e[t];if(n.instance)continue;let r=n.stride;if(r)return n.buffer.data.byteLength/r}return 0}function nc(e,t,n){if(!e){let n=tc(t);if(n===0)return;e=n>65536?new Uint32Array(n):new Uint16Array(n);for(let t=0;t<n;t++)e[t]=t}return e instanceof Uint16Array&&e.byteLength%4!=0&&(e=new Uint32Array(e)),new i({data:e,label:`index-mesh-buffer`,shrinkToFit:n,usage:U.INDEX|U.COPY_DST})}function rc(e){return e+3&-4}var ic=1024,ac=2048,oc=class{uid=de(`geometryAtlas`);attributeKey;vertexStride=0;_vertexBuffer;_indexBuffer;_retiredBuffers=[];_retiredGeometries=[];_vertexCount=0;_indexCount=0;_deadVertexCount=0;_deadIndexCount=0;_liveAllocations=[];_vertexDirtyMin=1/0;_vertexDirtyMax=-1/0;_indexDirtyMin=1/0;_indexDirtyMax=-1/0;_bufferVersion=0;geometry;_attributeInfo;rebaseIndices;constructor(e){let{referenceGeometry:t,initialVertexCapacity:n=ic,initialIndexCapacity:i=ac,rebaseIndices:a=!1}=e;this.rebaseIndices=a,this.attributeKey=t.attributeKey;let o=t.attributes,s=Object.keys(o).sort();if(!s.some(e=>!o[e].instance))throw Error(`GeometryAtlas: reference geometry has no vertex attributes`);let c=0;this._attributeInfo=[];for(let e of s){let t=o[e];if(t.instance)continue;let n=t.format,i=r(n).stride;c=rc(c);let a=c;c+=i,this._attributeInfo.push({name:e,format:n,offset:a,byteSize:i})}this.vertexStride=rc(c),this._vertexBuffer=new Y({data:new Uint8Array(n*this.vertexStride),usage:U.VERTEX|U.COPY_DST,label:`GeometryAtlas-vertex`,shrinkToFit:!1}),this._indexBuffer=new Y({data:new Uint32Array(i),usage:U.INDEX|U.COPY_DST,label:`GeometryAtlas-index`,shrinkToFit:!1}),this.geometry=this._buildMergedGeometry()}add(e){let t=e._geometryAtlasAllocation;if(t&&t.atlas===this)return t;for(let t in e.attributes)if(e.attributes[t].instance)throw Error(`GeometryAtlas: Cannot add geometry with instance attribute "${t}". The Atlas is for merging vertex data only; instance data would be lost.`);if(e.attributeKey!==this.attributeKey)throw Error(`GeometryAtlas: attribute structure mismatch. Expected "${this.attributeKey}", got "${e.attributeKey}"`);let n=e.vertexCount,r=e.indexBuffer.data,i=r.length,a=this._vertexBuffer.data.byteLength/this.vertexStride,o=this._indexBuffer.data.length,s=this._vertexCount+n>a,c=this._indexCount+i>o;if(s||c){let e=this._vertexCount-this._deadVertexCount,t=this._indexCount-this._deadIndexCount,r=e+n<=a,s=t+i<=o;r&&s?this.defragment():((this._deadVertexCount>0||this._deadIndexCount>0)&&this.defragment(),this._ensureVertexCapacity(this._vertexCount+n),this._ensureIndexCapacity(this._indexCount+i))}let l=this._vertexCount,u=this._indexCount;this._vertexCount+=n,this._indexCount+=i;let d=this._vertexBuffer.data,f=this._indexBuffer.data,p=this.vertexStride,m=l*p,h=n*p;if(this._matchesAtlasLayout(e)){let t=e.attributes[this._attributeInfo[0].name].buffer.data;d.set(new Uint8Array(t.buffer,t.byteOffset,h),m)}else{let t=new Uint32Array(d.buffer);for(let{name:r,offset:i,byteSize:a}of this._attributeInfo){let o=e.attributes[r],s=o.buffer.data,c=o.stride??a,l=o.offset??0;if((s.byteOffset|l|c|a)&3){let e=new Uint8Array(s.buffer,s.byteOffset,s.byteLength),t=l,r=m+i;for(let i=0;i<n;i++){for(let n=0;n<a;n++)d[r+n]=e[t+n];t+=c,r+=p}}else{let e=new Uint32Array(s.buffer,s.byteOffset,s.byteLength>>2),r=c>>2,o=p>>2,u=l>>2,d=m+i>>2;for(let i=0;i<n;i++)t[d]=e[u],a>4&&(t[d+1]=e[u+1]),a>8&&(t[d+2]=e[u+2]),a>12&&(t[d+3]=e[u+3]),u+=r,d+=o}}}if(this._markVertexDirty(m,m+h),this.rebaseIndices)for(let e=0;e<i;e++)f[u+e]=r[e]+l;else f.set(r,u);this._markIndexDirty(u,u+i);let g={atlas:this,baseVertex:l,firstIndex:u,indexCount:i,vertexCount:n};return e._geometryAtlasAllocation=g,e._atlasVacated=!1,this._liveAllocations.push(g),g}remove(e){let t=e._geometryAtlasAllocation;if(!t||(e._geometryAtlasAllocation=null,e._atlasVacated=!0,this._vertexBuffer===null))return;this._deadVertexCount+=t.vertexCount,this._deadIndexCount+=t.indexCount;let n=this._liveAllocations.indexOf(t);n!==-1&&this._liveAllocations.splice(n,1)}update(){if(this._vertexDirtyMin<this._vertexDirtyMax){let e=this._vertexDirtyMax-this._vertexDirtyMin;this._vertexBuffer.update(e,this._vertexDirtyMin),this._vertexDirtyMin=1/0,this._vertexDirtyMax=-1/0}if(this._indexDirtyMin<this._indexDirtyMax){let e=this._indexDirtyMin*4,t=(this._indexDirtyMax-this._indexDirtyMin)*4;this._indexBuffer.update(t,e),this._indexDirtyMin=1/0,this._indexDirtyMax=-1/0}}_matchesAtlasLayout(e){let t=e.attributes,n=t[this._attributeInfo[0].name].buffer;for(let e of this._attributeInfo){let r=t[e.name];if(r.buffer!==n||r.stride!==this.vertexStride||(r.offset??0)!==e.offset)return!1}return!0}_buildMergedGeometry(){let e=new _;for(let{name:t,format:n,offset:r}of this._attributeInfo)e.addAttribute(t,{buffer:this._vertexBuffer,format:n,stride:this.vertexStride,offset:r});return e.addIndex(this._indexBuffer),e}_markVertexDirty(e,t){e<this._vertexDirtyMin&&(this._vertexDirtyMin=e),t>this._vertexDirtyMax&&(this._vertexDirtyMax=t)}_markIndexDirty(e,t){e<this._indexDirtyMin&&(this._indexDirtyMin=e),t>this._indexDirtyMax&&(this._indexDirtyMax=t)}_retireCurrentGeometry(){this.geometry&&(this.geometry.indexBuffer=null,this._retiredGeometries.push(this.geometry))}_ensureVertexCapacity(e){let t=this._vertexBuffer.data,n=t.byteLength/this.vertexStride;if(e<=n)return;for(;n<e;)n*=2;let r=new Uint8Array(n*this.vertexStride);r.set(t),this._retiredBuffers.push(this._vertexBuffer),this._vertexBuffer=new Y({data:r,usage:U.VERTEX|U.COPY_DST,label:`GeometryAtlas-vertex`,shrinkToFit:!1}),this._markVertexDirty(0,this._vertexCount*this.vertexStride),this._retireCurrentGeometry(),this.geometry=this._buildMergedGeometry(),this._bufferVersion++}_ensureIndexCapacity(e){let t=this._indexBuffer.data,n=t.length;if(e<=n)return;for(;n<e;)n*=2;let r=new Uint32Array(n);r.set(t),this._retiredBuffers.push(this._indexBuffer),this._indexBuffer=new Y({data:r,usage:U.INDEX|U.COPY_DST,label:`GeometryAtlas-index`,shrinkToFit:!1}),this._markIndexDirty(0,this._indexCount),this._retireCurrentGeometry(),this.geometry=this._buildMergedGeometry(),this._bufferVersion++}destroy(){if(this._vertexBuffer!==null){this.geometry&&(this.geometry.indexBuffer=null),this.geometry?.destroy(!1),this.geometry=null,this._vertexBuffer.destroy(),this._indexBuffer.destroy();for(let e=0;e<this._retiredGeometries.length;e++)this._retiredGeometries[e].destroy(!1);this._retiredGeometries=null;for(let e=0;e<this._retiredBuffers.length;e++)this._retiredBuffers[e].destroy();this._retiredBuffers=null,this._vertexBuffer=null,this._indexBuffer=null,this._liveAllocations=null}}defragment(){if(this._deadVertexCount===0&&this._deadIndexCount===0)return;let e=this.vertexStride,t=this._vertexBuffer.data,n=this._indexBuffer.data,r=0,i=0,a=this.rebaseIndices;for(let o of this._liveAllocations){let s=o.baseVertex;if(s!==r){let n=s*e,i=r*e,a=o.vertexCount*e;t.copyWithin(i,n,n+a),o.baseVertex=r}if(r+=o.vertexCount,o.firstIndex!==i&&(n.copyWithin(i,o.firstIndex,o.firstIndex+o.indexCount),o.firstIndex=i),a&&s!==o.baseVertex){let e=o.baseVertex-s;for(let t=0;t<o.indexCount;t++)n[o.firstIndex+t]+=e}i+=o.indexCount}this._markVertexDirty(0,r*e),this._markIndexDirty(0,i),this._vertexCount=r,this._indexCount=i,this._deadVertexCount=0,this._deadIndexCount=0,this._bufferVersion++}},sc=Object.create(null),cc=class e{_atlases=Object.create(null);_rebaseIndices;_bufferVersion=0;constructor(e){this._rebaseIndices=e.rebaseIndices}static from(t){let n=t.rebaseIndices?`rebased`:`geometryLocal`,r=sc[n];return r||(r=new e(t),sc[n]=r,j.register(r)),r}get bufferVersion(){return this._bufferVersion}allocate(e){let t=e.attributeKey,n=this._atlases[t],r=e._geometryAtlasAllocation;if(r&&r.atlas===n)return r;n||(n=new oc({referenceGeometry:e,rebaseIndices:this._rebaseIndices}),this._atlases[t]=n);let i=n._bufferVersion,a=n.add(e);return n._bufferVersion!==i&&this._bufferVersion++,a}update(){for(let e in this._atlases)this._atlases[e].update()}clear(){for(let e in this._atlases)this._atlases[e].destroy();this._atlases=Object.create(null)}},lc=new A,uc={x:0,y:0,width:0,height:0};function dc(e){return e+.5|0}function fc(e,t,n,r,i,a,o){let s=dc((e.x-n)*t),c=dc((e.y-r)*t),l=dc(e.width*t),u=dc(e.height*t);return s<0&&(l+=s,s=0),c<0&&(u+=c,c=0),s>i.width-1&&(s=i.width-1),c>i.height-1&&(c=i.height-1),l>i.width-s&&(l=i.width-s),u>i.height-c&&(u=i.height-c),l<1&&(l=1),u<1&&(u=1),a&&(c=i.height-u-c),o.x=i.x+s,o.y=i.y+c,o.width=l,o.height=u,o}function pc(e,t,n,r){let i=t.colorTexture.source;uc.width=i.pixelWidth,uc.height=i.pixelHeight;let a=n.type===m.WEBGL&&t.isRoot;return fc(e,i.resolution,0,0,uc,a,r)}function mc(e,t,n,r){let i=X(e).frame;if(i.width<=0||i.height<=0)return null;let a=e.renderTexture!==null,o=a?1:r,s=X(t.view3d.camera).frame;return fc(i,o,a?0:s.x,a?0:s.y,n,!a&&t.renderer.type===m.WEBGL&&t.defaultTarget.isRoot,lc)}var hc=new K,gc=new K,_c=new K,vc=new A,yc=new A,bc=new oe,xc=new A,Sc=new N,Cc=new se;function wc(e,t,n){let{width:r,height:i}=e,{x:a,y:o}=e.anchor,{x:s,y:c,width:l,height:u}=t.viewport;xc.set((s-a)*r,(c-o)*i,l*r,u*i),Sc.copyFrom(e.worldTransform),Sc.tx-=n.x,Sc.ty-=n.y}function Tc(e,t,n,r){return Cc.clear(),Cc.addFrame(e.x,e.y,e.x+e.width,e.y+e.height,t),r.x=Cc.minX,r.y=Cc.minY,r.width=Cc.maxX-Cc.minX,r.height=Cc.maxY-Cc.minY,r.fit(n)}function Ec(e){let t=e.clippingPlane;if(!t)return;let n=e.projection.elements,{x:r,y:i,z:a}=t.normal,o=t.constant,s=(Math.sign(r)+n[8])/n[0],c=(Math.sign(i)+n[9])/n[5],l=(1+n[10])/n[14],u=2/(r*s+i*c+a*-1+o*l);n[2]=r*u,n[6]=i*u,n[10]=a*u+1,n[14]=o*u}function Dc(e,t,n,r){e.view.getInverse(e.worldTransform),e.computeProjection(t.width/t.height,e.projection);let{x:i,y:a,width:o,height:s}=t,{a:c,b:l,c:u,d,tx:f,ty:p}=n,{x:m,y:h,width:g,height:_}=r;hc.set(o/2,0,0,i+o/2,0,-s/2,0,a+s/2,0,0,1,0,0,0,0,1),gc.set(c,u,0,f,l,d,0,p,0,0,1,0,0,0,0,1),_c.set(2/g,0,0,-(2*m)/g-1,0,-2/_,0,2*h/_+1,0,0,1,0,0,0,0,1),e.projection.premultiply(_c.multiply(gc).multiply(hc)),Ec(e),e.viewProjection.multiplyMatrices(e.projection,e.view),e.frustum.setFromProjectionMatrix(e.viewProjection)}function Oc(e,t,n,r){wc(e,t,r);let i=Tc(xc,Sc,n,X(t).frame);if(!(i.width<=0||i.height<=0))return Dc(t,xc,Sc,i),i}function kc(e,t,n){let{x:r,y:i,width:a,height:o}=e.viewport;xc.set(r*t,i*n,a*t,o*n),Sc.identity(),yc.set(0,0,t,n);let s=Tc(xc,Sc,yc,X(e).frame);if(!(s.width<=0||s.height<=0))return Dc(e,xc,Sc,s),s}function Ac(e,t){let n=X(e);if(n._currentSession===t)return;n._currentSession=t;let{view3d:r,renderer:i}=t;if(e.view3d!==r)throw Error("A render pass camera must live in the View3D it draws from. Add it to the view first, e.g. `view.root.addChild(camera)`.");let a=i.type===m.WEBGPU,o=e.renderTexture;if(o){let{frame:t,source:r}=o,i=Math.round(t.width*r.resolution),a=Math.round(t.height*r.resolution);kc(e,i,a),n.setViewportUvScale(1,1),yc.set(0,0,i,a)}else vc.x=0,vc.y=0,vc.width=t.defaultTarget.width,vc.height=t.defaultTarget.height,Oc(r,e,vc,i.globalUniforms.globalUniformData.offset),e===r.camera&&pc(n.frame,t.defaultTarget,i,t.viewport),r._graph.sceneViewport(t,yc),r._graph.setViewportUvScale(yc.width,yc.height,bc),n.setViewportUvScale(bc.x,bc.y);let s=e===r.camera?yc:mc(e,t,yc,r._graph.resolution);a&&s&&n.setViewport(s,!0);let c=o?i.renderTarget.getRenderTarget(o):t.defaultTarget,l=i.renderTarget.isFrontFaceInverted(c,t.defaultTarget.flipY);n.syncFromCamera(e,l,a,s)}function jc(e,t){let n=X(e);n.prepareLightTiles(t);let{renderer:r}=t;r.type===m.WEBGPU&&r.ubo.updateUniformGroup(n.uniformGroup)}function Mc(e){let{camera:t}=e;if(t._view3d!==e)throw Error(`Camera3D is no longer in the View3D scene graph. Don't remove an assigned camera from its parent without reassigning view3d.camera.`);if(t.renderTexture)throw Error(`The View3D's own camera draws the view, not a texture. Put the render texture on a second camera and draw from it with a pass that names that camera.`);if(!t.visible||t._worldVisible===0)throw Error(`Camera3D is hidden (visible=false or an ancestor is hidden). Cannot render with a hidden camera.`)}var Nc=class e{x=0;y=0;z=0;w=0;static get shared(){return Lc.x=0,Lc.y=0,Lc.z=0,Lc.w=1,Lc}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o,n=o;if(e<.9995){let r=Math.sin(o*Math.acos(e));n=r/Math.sqrt(1-e*e),t=Math.sqrt(1-r*r)-e*n,s=s*t+d*n,c=c*t+f*n,l=l*t+p*n,u=u*t+m*n}else{s=s*t+d*n,c=c*t+f*n,l=l*t+p*n,u=u*t+m*n;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}copyTo(e){return e.x=this.x,e.y=this.y,e.z=this.z,e.w=this.w,e}clone(){return new e(this.x,this.y,this.z,this.w)}identity(){return this.x=0,this.y=0,this.z=0,this.w=1,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}setFromEuler(e,t=this){let n=e.x*.5,r=e.y*.5,i=e.z*.5,a=Math.cos(n),o=Math.cos(r),s=Math.cos(i),c=Math.sin(n),l=Math.sin(r),u=Math.sin(i);return t.x=c*o*s+a*l*u,t.y=a*l*s-c*o*u,t.z=a*o*u+c*l*s,t.w=a*o*s-c*l*u,t}setFromAxisAngle(e,t,n=this){let r=t/2,i=Math.sin(r);return n.x=e.x*i,n.y=e.y*i,n.z=e.z*i,n.w=Math.cos(r),n}setFromRotationMatrix(e,t=this){let n=e.elements;return Pc(t,n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),t}setFromScaledRotationMatrix(e,t=this){let n=e.elements,r=n[0],i=n[1],a=n[2],o=n[4],s=n[5],c=n[6],l=n[8],u=n[9],d=n[10],f=1/Math.sqrt(r*r+i*i+a*a),p=1/Math.sqrt(o*o+s*s+c*c),m=1/Math.sqrt(l*l+u*u+d*d);return r*=f,i*=f,a*=f,o*=p,s*=p,c*=p,l*=m,u*=m,d*=m,Pc(t,r,o,l,i,s,u,a,c,d),t}setFromUnitVectors(e,t,n=this){let r=e.x*t.x+e.y*t.y+e.z*t.z+1;return r<1e-6?(r=0,Math.abs(e.x)>Math.abs(e.z)?(n.x=-e.y,n.y=e.x,n.z=0):(n.x=0,n.y=-e.z,n.z=e.y)):(n.x=e.y*t.z-e.z*t.y,n.y=e.z*t.x-e.x*t.z,n.z=e.x*t.y-e.y*t.x),n.w=r,Ic(n)}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}magnitudeSquared(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}normalize(e=this){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);if(t===0)e.x=0,e.y=0,e.z=0,e.w=1;else{let n=1/t;e.x=this.x*n,e.y=this.y*n,e.z=this.z*n,e.w=this.w*n}return e}inverse(e=this){return this.conjugate(e)}conjugate(e=this){return e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}multiply(e,t=this){return Fc(this,e,t)}premultiply(e,t=this){return Fc(e,this,t)}slerp(e,t,n=this){if(t===0)return n!==this&&(n.x=this.x,n.y=this.y,n.z=this.z,n.w=this.w),n;if(t===1)return n.x=e.x,n.y=e.y,n.z=e.z,n.w=e.w,n;let r=this.x,i=this.y,a=this.z,o=this.w,s=e.x,c=e.y,l=e.z,u=e.w,d=r*s+i*c+a*l+o*u;d<0&&(s=-s,c=-c,l=-l,u=-u,d=-d);let f=1-t,p=t;if(d<.9995){let e=Math.acos(d),m=Math.sin(e);return f=Math.sin(f*e)/m,p=Math.sin(t*e)/m,n.x=r*f+s*p,n.y=i*f+c*p,n.z=a*f+l*p,n.w=o*f+u*p,n}return n.x=r*f+s*p,n.y=i*f+c*p,n.z=a*f+l*p,n.w=o*f+u*p,Ic(n)}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}toString(){return`[@pixi/3d/math:Quaternion x=${this.x} y=${this.y} z=${this.z} w=${this.w}]`}};function Pc(e,t,n,r,i,a,o,s,c,l){let u=t+a+l,d;u>0?(d=.5/Math.sqrt(u+1),e.w=.25/d,e.x=(c-o)*d,e.y=(r-s)*d,e.z=(i-n)*d):t>a&&t>l?(d=2*Math.sqrt(1+t-a-l),e.w=(c-o)/d,e.x=.25*d,e.y=(n+i)/d,e.z=(r+s)/d):a>l?(d=2*Math.sqrt(1+a-t-l),e.w=(r-s)/d,e.x=(n+i)/d,e.y=.25*d,e.z=(o+c)/d):(d=2*Math.sqrt(1+l-t-a),e.w=(i-n)/d,e.x=(r+s)/d,e.y=(o+c)/d,e.z=.25*d)}function Fc(e,t,n){let r=e.x,i=e.y,a=e.z,o=e.w,s=t.x,c=t.y,l=t.z,u=t.w;return n.x=r*u+o*s+i*l-a*c,n.y=i*u+o*c+a*s-r*l,n.z=a*u+o*l+r*c-i*s,n.w=o*u-r*s-i*c-a*l,n}function Ic(e){let t=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z+e.w*e.w);if(t===0)e.x=0,e.y=0,e.z=0,e.w=1;else{let n=1/t;e.x*=n,e.y*=n,e.z*=n,e.w*=n}return e}var Lc=new Nc,Rc=class e{_x=0;_y=0;_z=0;_w=0;_observer;get x(){return this._x}set x(e){this._x!==e&&(this._x=e,this._observer._onUpdate(this))}get y(){return this._y}set y(e){this._y!==e&&(this._y=e,this._observer._onUpdate(this))}get z(){return this._z}set z(e){this._z!==e&&(this._z=e,this._observer._onUpdate(this))}get w(){return this._w}set w(e){this._w!==e&&(this._w=e,this._observer._onUpdate(this))}constructor(e,t=0,n=0,r=0,i=1){this._x=t,this._y=n,this._z=r,this._w=i,this._observer=e}set(e,t,n,r){return(this._x!==e||this._y!==t||this._z!==n||this._w!==r)&&(this._x=e,this._y=t,this._z=n,this._w=r,this._observer._onUpdate(this)),this}copyFrom(e){return(this._x!==e.x||this._y!==e.y||this._z!==e.z||this._w!==e.w)&&(this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._observer._onUpdate(this)),this}copyTo(e){return e.x=this._x,e.y=this._y,e.z=this._z,e.w=this._w,e}clone(t){return new e(t??this._observer,this._x,this._y,this._z,this._w)}identity(){return this.set(0,0,0,1)}equals(e){return e.x===this._x&&e.y===this._y&&e.z===this._z&&e.w===this._w}setFromEuler(e,t=this){return t===this?(Z.setFromEuler(e),this.set(Z.x,Z.y,Z.z,Z.w)):(Z.setFromEuler(e,t),t)}setFromAxisAngle(e,t,n=this){return n===this?(Z.setFromAxisAngle(e,t),this.set(Z.x,Z.y,Z.z,Z.w)):(Z.setFromAxisAngle(e,t,n),n)}setFromRotationMatrix(e,t=this){return t===this?(Z.setFromRotationMatrix(e),this.set(Z.x,Z.y,Z.z,Z.w)):(Z.setFromRotationMatrix(e,t),t)}setFromScaledRotationMatrix(e,t=this){return t===this?(Z.setFromScaledRotationMatrix(e),this.set(Z.x,Z.y,Z.z,Z.w)):(Z.setFromScaledRotationMatrix(e,t),t)}setFromUnitVectors(e,t,n=this){return n===this?(Z.setFromUnitVectors(e,t),this.set(Z.x,Z.y,Z.z,Z.w)):(Z.setFromUnitVectors(e,t,n),n)}dot(e){return this._x*e.x+this._y*e.y+this._z*e.z+this._w*e.w}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}magnitude(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}magnitudeSquared(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}normalize(e=this){let t=Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w),n,r,i,a;if(t===0)n=0,r=0,i=0,a=1;else{let e=1/t;n=this._x*e,r=this._y*e,i=this._z*e,a=this._w*e}return e===this?this.set(n,r,i,a):(e.x=n,e.y=r,e.z=i,e.w=a,e)}inverse(e=this){return this.conjugate(e)}conjugate(e=this){return e===this?this.set(-this._x,-this._y,-this._z,this._w):(e.x=-this._x,e.y=-this._y,e.z=-this._z,e.w=this._w,e)}multiply(e,t=this){return t===this?(Fc(this,e,Z),this.set(Z.x,Z.y,Z.z,Z.w)):(Fc(this,e,t),t)}premultiply(e,t=this){return t===this?(Fc(e,this,Z),this.set(Z.x,Z.y,Z.z,Z.w)):(Fc(e,this,t),t)}slerp(e,t,n=this){return Z.set(this._x,this._y,this._z,this._w).slerp(e,t),n===this?this.set(Z.x,Z.y,Z.z,Z.w):(n.x=Z.x,n.y=Z.y,n.z=Z.z,n.w=Z.w,n)}fromArray(e,t=0){return this.set(e[t],e[t+1],e[t+2],e[t+3])}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}toString(){return`[@pixi/3d/math:ObservableQuaternion x=${this._x} y=${this._y} z=${this._z} w=${this._w}]`}},Z=new Nc,zc=class{_radians;constructor(e){this._radians=e}get x(){return this._radians._x*P}set x(e){this._radians.x=e*z}get y(){return this._radians._y*P}set y(e){this._radians.y=e*z}get z(){return this._radians._z*P}set z(e){this._radians.z=e*z}set(e=0,t=e,n=e){return this._radians.set(e*z,t*z,n*z),this}copyFrom(e){return this.set(e.x,e.y,e.z)}copyTo(e){return e.set(this.x,this.y,this.z)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}},Bc=class e{_x=0;_y=0;_z=0;_observer;get x(){return this._x}set x(e){this._x!==e&&(this._x=e,this._observer._onUpdate(this))}get y(){return this._y}set y(e){this._y!==e&&(this._y=e,this._observer._onUpdate(this))}get z(){return this._z}set z(e){this._z!==e&&(this._z=e,this._observer._onUpdate(this))}constructor(e,t=0,n=0,r=0){this._x=t,this._y=n,this._z=r,this._observer=e}set(e=0,t=e,n=e){return(this._x!==e||this._y!==t||this._z!==n)&&(this._x=e,this._y=t,this._z=n,this._observer._onUpdate(this)),this}copyFrom(e){return(this._x!==e.x||this._y!==e.y||this._z!==e.z)&&(this._x=e.x,this._y=e.y,this._z=e.z,this._observer._onUpdate(this)),this}copyTo(e){return e.set(this._x,this._y,this._z),e}equals(e){return e.x===this._x&&e.y===this._y&&e.z===this._z}clone(t){return new e(t??this._observer,this._x,this._y,this._z)}toString(){return`[@pixi/3d/math:ObservableVector3 x=${this._x} y=${this._y} z=${this._z}]`}fromArray(e,t=0){return this.set(e[t],e[t+1],e[t+2])}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e}add(e,t=this){let n=this._x+e.x,r=this._y+e.y,i=this._z+e.z;return t===this?this.set(n,r,i):(t.x=n,t.y=r,t.z=i,t)}subtract(e,t=this){let n=this._x-e.x,r=this._y-e.y,i=this._z-e.z;return t===this?this.set(n,r,i):(t.x=n,t.y=r,t.z=i,t)}multiply(e,t=this){let n=this._x*e.x,r=this._y*e.y,i=this._z*e.z;return t===this?this.set(n,r,i):(t.x=n,t.y=r,t.z=i,t)}multiplyScalar(e,t=this){let n=this._x*e,r=this._y*e,i=this._z*e;return t===this?this.set(n,r,i):(t.x=n,t.y=r,t.z=i,t)}divide(e,t=this){let n=this._x/e.x,r=this._y/e.y,i=this._z/e.z;return t===this?this.set(n,r,i):(t.x=n,t.y=r,t.z=i,t)}divideScalar(e,t=this){return this.multiplyScalar(1/e,t)}addScaledVector(e,t,n=this){let r=this._x+e.x*t,i=this._y+e.y*t,a=this._z+e.z*t;return n===this?this.set(r,i,a):(n.x=r,n.y=i,n.z=a,n)}negate(e=this){let t=-this._x,n=-this._y,r=-this._z;return e===this?this.set(t,n,r):(e.x=t,e.y=n,e.z=r,e)}min(e,t=this){let n=Math.min(this._x,e.x),r=Math.min(this._y,e.y),i=Math.min(this._z,e.z);return t===this?this.set(n,r,i):(t.x=n,t.y=r,t.z=i,t)}max(e,t=this){let n=Math.max(this._x,e.x),r=Math.max(this._y,e.y),i=Math.max(this._z,e.z);return t===this?this.set(n,r,i):(t.x=n,t.y=r,t.z=i,t)}clamp(e,t,n=this){let r=W(this._x,e.x,t.x),i=W(this._y,e.y,t.y),a=W(this._z,e.z,t.z);return n===this?this.set(r,i,a):(n.x=r,n.y=i,n.z=a,n)}normalize(e=this){let t=1/(Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z)||1),n=this._x*t,r=this._y*t,i=this._z*t;return e===this?this.set(n,r,i):(e.x=n,e.y=r,e.z=i,e)}setLength(e,t=this){let n=e/(Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z)||1),r=this._x*n,i=this._y*n,a=this._z*n;return t===this?this.set(r,i,a):(t.x=r,t.y=i,t.z=a,t)}magnitude(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z)}magnitudeSquared(){return this._x*this._x+this._y*this._y+this._z*this._z}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this._x-e.x,n=this._y-e.y,r=this._z-e.z;return t*t+n*n+r*r}dot(e){return this._x*e.x+this._y*e.y+this._z*e.z}angleTo(e){let t=Math.sqrt(this.magnitudeSquared()*(e.x*e.x+e.y*e.y+e.z*e.z));if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}cross(e,t=this){let n=this._x,r=this._y,i=this._z,a=e.x,o=e.y,s=e.z,c=r*s-i*o,l=i*a-n*s,u=n*o-r*a;return t===this?this.set(c,l,u):(t.x=c,t.y=l,t.z=u,t)}applyMatrix3(e,t=this){let n=this._x,r=this._y,i=this._z,a=e.elements,o=a[0]*n+a[3]*r+a[6]*i,s=a[1]*n+a[4]*r+a[7]*i,c=a[2]*n+a[5]*r+a[8]*i;return t===this?this.set(o,s,c):(t.x=o,t.y=s,t.z=c,t)}applyMatrix4(e,t=this){let n=this._x,r=this._y,i=this._z,a=e.elements,o=1/(a[3]*n+a[7]*r+a[11]*i+a[15]),s=(a[0]*n+a[4]*r+a[8]*i+a[12])*o,c=(a[1]*n+a[5]*r+a[9]*i+a[13])*o,l=(a[2]*n+a[6]*r+a[10]*i+a[14])*o;return t===this?this.set(s,c,l):(t.x=s,t.y=c,t.z=l,t)}applyAffineMatrix4(e,t=this){let n=this._x,r=this._y,i=this._z,a=e.elements,o=a[0]*n+a[4]*r+a[8]*i+a[12],s=a[1]*n+a[5]*r+a[9]*i+a[13],c=a[2]*n+a[6]*r+a[10]*i+a[14];return t===this?this.set(o,s,c):(t.x=o,t.y=s,t.z=c,t)}applyQuaternion(e,t=this){let n=this._x,r=this._y,i=this._z,a=e.x,o=e.y,s=e.z,c=e.w,l=c*n+o*i-s*r,u=c*r+s*n-a*i,d=c*i+a*r-o*n,f=-a*n-o*r-s*i,p=l*c-f*a-u*s+d*o,m=u*c-f*o-d*a+l*s,h=d*c-f*s-l*o+u*a;return t===this?this.set(p,m,h):(t.x=p,t.y=m,t.z=h,t)}transformDirection(e,t=this){let n=this._x,r=this._y,i=this._z,a=e.elements,o=a[0]*n+a[4]*r+a[8]*i,s=a[1]*n+a[5]*r+a[9]*i,c=a[2]*n+a[6]*r+a[10]*i,l=1/(Math.sqrt(o*o+s*s+c*c)||1),u=o*l,d=s*l,f=c*l;return t===this?this.set(u,d,f):(t.x=u,t.y=d,t.z=f,t)}setFromSpherical(e){let t=Math.sin(e.phi)*e.radius;return this.set(t*Math.sin(e.theta),Math.cos(e.phi)*e.radius,t*Math.cos(e.theta))}setFromCylindrical(e){return this.set(e.radius*Math.sin(e.theta),e.y,e.radius*Math.cos(e.theta))}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}},Vc=new q,Hc=[];function Uc(e,t,n=!0){return t.makeEmpty(),Wc(e,t,null,0,n),t.isEmpty()&&(t.min.set(0,0,0),t.max.set(0,0,0)),t}function Wc(e,t,n,r,i){let a=e.boundsVolume;if(a){Gc(a,t,n);return}let o=e.geometry;o&&Gc(o.bounds3D,t,n);let s=e.children;if(s.length===0)return;let c=Hc[r]??=new K;for(let e=0;e<s.length;e++){let a=s[e];(!i||a.visible)&&(a.updateLocalTransform(),n?c.copyFrom(n).multiply(a.localTransform):c.copyFrom(a.localTransform),Wc(a,t,c,r+1,i))}}function Gc(e,t,n){t.union(n?e.applyMatrix4(n,Vc):e)}var Kc=new K,qc=[];function Jc(e,t){let n=0,r=e.parent;for(;r;)qc[n++]=r,r=r.parent;for(let e=n;qc[e];e++)qc[e]=null;if(n===0)return t.identity();let i=qc[n-1];i._localTransformDirty&&=(i.updateLocalTransform(),!1),t.copyFrom(i.localTransform);let a=t,o=Kc;for(let e=n-2;e>=0;e--){let t=qc[e];t._localTransformDirty&&=(t.updateLocalTransform(),!1),K.multiplyAffine(o.elements,0,a.elements,0,t.localTransform.elements,0);let n=a;a=o,o=n}return a!==t&&t.copyFrom(a),t}var Yc=0,Xc=new K,Zc=new G,Qc=new K,$c=new Nc,el=new Nc,tl={x:0,y:1,z:0},nl=new G,rl=new K,il=new G,al=new G,ol=new K,sl=new K,cl=new G,ll=new G,ul=new Nc,dl=new q;function fl(e,t,n){let r=Math.sign(n)||1;return t===0?r:e/t*r}function pl(e,t){return e===null?!1:e===t||t instanceof RegExp&&t.test(e)}var ml={children:!0,hitVolume:!0,parent:!0,width:!0,height:!0,depth:!0},Q=class extends te{uid=Yc++;label=null;rotationDirty=!1;localTransform=new K;worldTransform=new K;_position=new Bc(this,0,0,0);_scale=new Bc(this,1,1,1);_rotation=new Bc(this,0,0,0);_quaternion=new Rc(this,0,0,0,1);_angle=null;_origin=null;children=[];parent=null;_view3d=null;boundsVolume=null;destroyed=!1;didChange=!1;_worldTransformDirty=!0;_worldVisibleDirty=!0;_localTransformDirty=!1;_visible=1;_worldVisible=1;_updateTick=-1;_relativeSceneDepth=0;_storeDirty=!1;_worldTransformId=0;_lookAtForwardIsPositiveZ=!0;constructor(e={}){super(),S(this,e,ml);let{children:t,hitVolume:n,width:r,height:i,depth:a,parent:o}=e;if(t)for(let e=0;e<t.length;e++)this.addChild(t[e]);n!==void 0&&(this.hitVolume=n),r!==void 0&&(this.width=r),i!==void 0&&(this.height=i),a!==void 0&&(this.depth=a),o?.addChild(this)}get position(){return this._position}set position(e){this._position.copyFrom(e)}get scale(){return this._scale}set scale(e){typeof e==`number`?this._scale.set(e):this._scale.copyFrom(e)}get rotation(){return this._rotation}set rotation(e){this._rotation.copyFrom(e),this.rotationDirty||this._onUpdate(this._rotation)}get angle(){return this._angle??=new zc(this._rotation)}set angle(e){this._rotation.set(e.x*z,e.y*z,e.z*z),this.rotationDirty||this._onUpdate(this._rotation)}get quaternion(){return this._quaternion}set quaternion(e){this._quaternion.copyFrom(e),this.rotationDirty&&this._onUpdate(this._quaternion)}get origin(){return this._origin??=new Bc(this,0,0,0)}set origin(e){let t=this.origin;typeof e==`number`?t.set(e):t.copyFrom(e)}get x(){return this._position._x}set x(e){this._position.x=e}get y(){return this._position._y}set y(e){this._position.y=e}get z(){return this._position._z}set z(e){this._position.z=e}addChild(...e){if(e.length>1){for(let t=0;t<e.length;t++)this.addChild(e[t]);return e[0]}let t=e[0];return t.parent===this?(this.children.splice(this.children.indexOf(t),1),this.children.push(t),t):(t.parent&&t.parent.removeChild(t),this.children.push(t),t._worldTransformDirty=!0,t._worldVisibleDirty=!0,t.didChange=!0,t.parent=this,this._view3d&&this._view3d._attach(t),this.emit(`childAdded`,t,this,this.children.length-1),t.emit(`added`,this),t)}removeChild(...e){if(e.length>1){for(let t=0;t<e.length;t++)this.removeChild(e[t]);return e[0]}let t=e[0],n=this.children.indexOf(t);return n>-1&&(this.children.splice(n,1),t._view3d&&t._view3d._detach(t),t.parent=null,this.emit(`childRemoved`,t,this,n),t.emit(`removed`,this)),t}removeChildren(e=0,t){let n=t??this.children.length,r=n-e,i=[];if(r>0&&r<=n){for(let t=n-1;t>=e;t--){let e=this.children[t];e&&(i.push(e),e._view3d&&e._view3d._detach(e),e.parent=null)}this.children.splice(e,r);for(let e=0;e<i.length;e++){let t=i[e];this.emit(`childRemoved`,t,this,e),t.emit(`removed`,this)}return i}if(r===0&&this.children.length===0)return i;throw RangeError(`removeChildren: numeric values are outside the acceptable range.`)}removeChildAt(e){let t=this.getChildAt(e);return this.removeChild(t)}getChildAt(e){if(e<0||e>=this.children.length)throw Error(`getChildAt: Index (${e}) does not exist.`);return this.children[e]}getChildIndex(e){let t=this.children.indexOf(e);if(t===-1)throw Error(`getChildIndex: The supplied Container3D must be a child of the caller.`);return t}setChildIndex(e,t){if(t<0||t>=this.children.length)throw Error(`setChildIndex: The index ${t} supplied is out of bounds ${this.children.length}.`);this.getChildIndex(e),this.addChildAt(e,t)}addChildAt(e,t){let{children:n}=this;if(t<0||t>n.length)throw Error(`addChildAt: The index ${t} supplied is out of bounds ${n.length}.`);let r=e.parent===this;if(e.parent){if(r){let r=n.indexOf(e);if(r===t)return e;n.splice(r,1)}else e.parent.removeChild(e)}return t===n.length?n.push(e):n.splice(t,0,e),r||(e._worldTransformDirty=!0,e._worldVisibleDirty=!0,e.didChange=!0,e.parent=this,this._view3d&&this._view3d._attach(e),this.emit(`childAdded`,e,this,t),e.emit(`added`,this)),e}swapChildren(e,t){if(e===t)return;let n=this.getChildIndex(e),r=this.getChildIndex(t);this.children[n]=t,this.children[r]=e}getChildByLabel(e,t=!1){let n=this.children;for(let t=0;t<n.length;t++)if(pl(n[t].label,e))return n[t];if(t)for(let t=0;t<n.length;t++){let r=n[t].getChildByLabel(e,!0);if(r)return r}return null}getChildrenByLabel(e,t=!1,n=[]){let r=this.children;for(let t=0;t<r.length;t++)pl(r[t].label,e)&&n.push(r[t]);if(t)for(let t=0;t<r.length;t++)r[t].getChildrenByLabel(e,!0,n);return n}traverse(e){let t=this.children,n=t.length;e(this);for(let r=0;r<n&&r<t.length;){let i=t[r],a=t[r+1];i.traverse(e),t[r]===a?n--:r++}}removeFromParent(){this.parent?.removeChild(this)}reparentChild(...e){if(e.length===1)return this.reparentChildAt(e[0],this.children.length);for(let t=0;t<e.length;t++)this.reparentChildAt(e[t],this.children.length);return e[0]}reparentChildAt(e,t){return e.parent===this?(this.setChildIndex(e,t),e):(Jc(e,ol),e._localTransformDirty&&=(e.updateLocalTransform(),!1),ol.multiply(e.localTransform),e.removeFromParent(),this.addChildAt(e,t),Jc(this,sl),this._localTransformDirty&&=(this.updateLocalTransform(),!1),sl.multiply(this.localTransform),sl.getInverse(sl),ol.premultiply(sl),ol.decompose(cl,ul,ll),e.scale.copyFrom(ll),e.quaternion.copyFrom(ul),e._origin!==null&&(e.updateLocalTransform(),cl.subtract(e._getOriginOffset(nl))),e.position.copyFrom(cl),e)}replaceChild(e,t){let n=this.getChildIndex(e);this.addChildAt(t,n),t.scale.copyFrom(e.scale),t.rotation.copyFrom(e.rotation),t.quaternion.copyFrom(e.quaternion),t.rotationDirty=e.rotationDirty;let r=t.position.copyFrom(e.position);e._origin!==null&&(e.updateLocalTransform(),r.add(e._getOriginOffset(nl))),t._origin!==null&&(t.updateLocalTransform(),r.subtract(t._getOriginOffset(nl))),this.removeChild(e)}updateLocalTransform(){let e=this._quaternion;if(this.rotationDirty){this.rotationDirty=!1;let t=this._rotation._x,n=this._rotation._y,r=this._rotation._z,i=Math.cos(t/2),a=Math.cos(n/2),o=Math.cos(r/2),s=Math.sin(t/2),c=Math.sin(n/2),l=Math.sin(r/2);e._x=s*a*o+i*c*l,e._y=i*c*o-s*a*l,e._z=i*a*l+s*c*o,e._w=i*a*o-s*c*l}let t=e._x,n=e._y,r=e._z,i=e._w,a=t+t,o=n+n,s=r+r,c=t*a,l=t*o,u=t*s,d=n*o,f=n*s,p=r*s,m=i*a,h=i*o,g=i*s,_=this.localTransform.elements,v=this._scale._x,y=this._scale._y,b=this._scale._z;_[0]=(1-(d+p))*v,_[1]=(l+g)*v,_[2]=(u-h)*v,_[4]=(l-g)*y,_[5]=(1-(c+p))*y,_[6]=(f+m)*y,_[8]=(u+h)*b,_[9]=(f-m)*b,_[10]=(1-(c+d))*b,_[12]=this._position._x,_[13]=this._position._y,_[14]=this._position._z,this._origin!==null&&this._addOriginOffset()}_addOriginOffset(){let e=this._getOriginOffset(nl),t=this.localTransform.elements;t[12]+=e.x,t[13]+=e.y,t[14]+=e.z}_getOriginOffset(e){let t=this.localTransform.elements,n=this._origin,r=n._x,i=n._y,a=n._z;return e.x=r-(t[0]*r+t[4]*i+t[8]*a),e.y=i-(t[1]*r+t[5]*i+t[9]*a),e.z=a-(t[2]*r+t[6]*i+t[10]*a),e}getLocalBounds(e=new q){return Uc(this,e)}get width(){return Math.abs(this._scale._x*this.getLocalBounds(dl).width)}set width(e){this._scale.x=fl(e,this.getLocalBounds(dl).width,this._scale._x)}get height(){return Math.abs(this._scale._y*this.getLocalBounds(dl).height)}set height(e){this._scale.y=fl(e,this.getLocalBounds(dl).height,this._scale._y)}get depth(){return Math.abs(this._scale._z*this.getLocalBounds(dl).depth)}set depth(e){this._scale.z=fl(e,this.getLocalBounds(dl).depth,this._scale._z)}getSize(e={width:0,height:0,depth:0}){let t=this.getLocalBounds(dl);return e.width=Math.abs(this._scale._x*t.width),e.height=Math.abs(this._scale._y*t.height),e.depth=Math.abs(this._scale._z*t.depth),e}setSize(e,t,n){let r;typeof e==`object`?(r=e.width,t=e.height??r,n=e.depth??r):(r=e,t??=r,n??=r);let i=this.getLocalBounds(dl),a=this._scale;a.set(fl(r,i.width,a._x),fl(t,i.height,a._y),fl(n,i.depth,a._z))}lookAt(e,t=tl){Jc(this,Xc.identity()),Zc.copyFrom(this.position),this._origin!==null&&Zc.add(this._origin),Zc.applyAffineMatrix4(Xc),this._lookAtForwardIsPositiveZ?Qc.lookAt(e,Zc,t):Qc.lookAt(Zc,e,t),$c.setFromRotationMatrix(Qc),this.parent&&(el.setFromScaledRotationMatrix(Xc),el.inverse(),$c.premultiply(el)),this.quaternion.copyFrom($c)}getGlobalTransform(e=new K,t=!1){return t?e.copyFrom(this.worldTransform):(Jc(this,e),this._localTransformDirty&&=(this.updateLocalTransform(),!1),e.multiply(this.localTransform))}toGlobal(e,t,n=!1){return t??=new G,this.getGlobalTransform(rl,n),il.copyFrom(e).applyAffineMatrix4(rl,t),t}toLocal(e,t,n,r=!1){return n??=new G,t&&(e=t.toGlobal(e,al,r)),this.getGlobalTransform(rl,r),rl.getInverse(rl),il.copyFrom(e).applyAffineMatrix4(rl,n),n}getGlobalPosition(e=new G,t=!1){return this.parent?this.parent.toGlobal(this.position,e,t):e.copyFrom(this.position)}logHierarchy(e=0){let t=`  `.repeat(e),n=this.constructor.name,r=this.label?` "${this.label}"`:``;console.log(`${t}${n}${r}`);for(let t of this.children)t.logHierarchy(e+1)}get visible(){return!!this._visible}set visible(e){let t=+!!e;this._visible!==t&&(this._visible=t,this._worldVisibleDirty=!0,this.didChange||(this.didChange=!0,this._view3d?._onChildUpdate(this)),this.emit(`visibleChanged`,e))}get worldVisible(){return this._worldVisible}get view3d(){return this._view3d}_onUpdate(e){e&&(e===this._rotation?this.rotationDirty=!0:e===this._quaternion&&(this.rotationDirty=!1)),this._localTransformDirty=!0,this._worldTransformDirty=!0,this.didChange||(this.didChange=!0,this._view3d&&this._view3d._onChildUpdate(this))}unload(){let e=this.children;for(let t=0;t<e.length;t++)e[t].unload()}_storeWorldTransform(){}_storeWorldVisible(){}destroy(e){if(this.destroyed)return;this.destroyed=!0;let t=an(e,`children`),n=t?this.children.slice():null;if(this.removeChildren(0,this.children.length),this.removeFromParent(),this.emit(`destroyed`,this),this.removeAllListeners(),t&&n)for(let t=0;t<n.length;t++)n[t].destroy(e);this.parent=null,this._view3d=null}},hl=(()=>{let e=new Q;return e._worldVisible=1,e})();function gl(e){let t=e._childrenToUpdate,n=e._updateTick++;for(let r in t){let i=Number(r),a=t[r],o=a.list,s=a.index;for(let t=0;t<s;t++){let r=o[t];r._view3d===e&&r._relativeSceneDepth===i&&_l(r,r.parent??hl,n,!1,!1)}k(o,s),a.index=0}}function _l(e,t,n,r,i){if(n===e._updateTick)return;e._updateTick=n,e.didChange=!1,r||=e._worldTransformDirty,i||=e._worldVisibleDirty,i&&(e._worldVisible=t._worldVisible*e._visible,e._storeWorldVisible()),e._worldVisible&&r&&(e._localTransformDirty&&=(e.updateLocalTransform(),!1),K.multiplyAffine(e.worldTransform.elements,0,t.worldTransform.elements,0,e.localTransform.elements,0),e._worldTransformId++,e._storeWorldTransform()),e._worldVisibleDirty=!1,e._worldTransformDirty=!e._worldVisible&&r;let a=e.children,o=a.length;for(let t=0;t<o;t++)_l(a[t],e,n,r,i)}function vl(e,t,n){gl(e),Mc(e),Ac(e.camera,n);let r=X(e.camera).frame;if(r.width<=0||r.height<=0)return!1;e._syncShadowSampling(),yl(e),t._morphStoreBuffer.sync(e._morphedMeshes.items),bl(e,t),xl(e,t),Sl(e,t),Cl(e);let i=e._meshBatches;for(let e=0;e<i.length;e++)i[e].applyEdits();return!0}function yl(e){e._bonePit.clear();let t=e._skinnedMeshes.items;for(let n=0;n<e._skinnedMeshes.items.length;n++){let r=t[n],i=r.skeleton;i.updateWorld();let a=e._bonePit.add(i);r._lastBonePitIndex!==a&&(r._lastBonePitIndex=a,r._markStoreDirty())}e._bonePit.update()}function bl(e,t){let n=t.geometryDataStoreBuffer,r=e._renderablesToUpdate,i=r.list,a=r.index;for(let r=0;r<a;r++){let a=i[r];if(a.didRenderableUpdate=!1,a._view3d!==e)continue;let o=a.material,s=a.renderPassMask;s!==a._lastRenderPass&&e._sceneBatch.setPassesAt(e._meshSlots.getIndex(a),s);let c=!1;if(a._lastDescriptorDirtyId!==o._descriptorDirtyId&&(c=a._lastDescriptorDirtyId!==-1,a._lastDescriptorDirtyId=o._descriptorDirtyId,a._batchDirty=!0),a._lastRenderPass===0)continue;let l=a.geometry,u=l._geometryAtlasAllocation===null&&!l.dynamic;if(a._batchDirty||u){a._batchDirty=!1,c||=u&&l._atlasVacated,t.renderer.material3d.ensureMaterial(a,e._sceneBatch,e),l.dynamic||(l._geometryAtlasAllocation=t.atlasPool.allocate(l)),n.set(l);let r=a.renderPassMask&e._dirtyHookBits;for(;r;){let t=r&-r;e.passByBit[t].onRenderableDirty(a,e._sceneBatch,c),r^=t}}a._storeDirty&&(a._storeDirty=!1,e._sceneBatch.storeBuffer.set(a))}let o=r.index-a;for(let e=0;e<o;e++)i[e]=i[a+e];k(i,o),r.index=o,e._sceneBatch.storeBuffer.update()}function xl(e,t){let n=t.geometryDataStoreBuffer;for(let r=1;r<e._meshBatches.length;r++){let i=e._meshBatches[r];i.writeBatchWorldMatrix(i.renderData.worldTransform);let a=i._dirtyIndices,o=i._dirtyCount;for(let r=0;r<o;r++){let o=i.items[a[r]];o._batchDirty=!1;let s=o._lastRenderPass;if(s===0)continue;let c=o.material,l=o.geometry._geometryAtlasAllocation===null&&!o.geometry.dynamic&&o.geometry._atlasVacated;o._lastDescriptorDirtyId!==c._descriptorDirtyId&&(l||=o._lastDescriptorDirtyId!==-1,o._lastDescriptorDirtyId=c._descriptorDirtyId),t.renderer.material3d.ensureMaterial(o,i,e),o.geometry.dynamic||(o.geometry._geometryAtlasAllocation=t.atlasPool.allocate(o.geometry)),n.set(o.geometry),i.storeBuffer.u32Data[o._storeIndex*24+17]=c._materialIndex,i.storeBuffer.u32Data[o._storeIndex*24+18]=o.geometry._geometryDataIndex,i.storeBuffer.markDirty(o._storeIndex);let u=s&e._dirtyHookBits;for(;u;){let t=u&-u;e.passByBit[t].onRenderableDirty(o,i,l),u^=t}}i._dirtyCount=0,i.storeBuffer.update(),i.instanceStoreBuffer?.update()}}function Sl(e,t){let n=t.geometryDataStoreBuffer,r=t.atlasPool.bufferVersion;if(e._lastAtlasBufferVersion!==r){e._lastAtlasBufferVersion=r;let t=e._morphedMeshes.items;for(let e=0;e<t.length;e++)n.set(t[e].geometry)}}function Cl(e){for(let t=0;t<e._meshBatches.length;t++){let n=e._meshBatches[t],r=n.storeBuffer.bufferVersion;n._lastStoreBufferVersion!==r&&(n._lastStoreBufferVersion=r,n.invalidateDrawCaches())}let t=e._bonePit.bufferVersion;e._lastBonePitBufferVersion!==t&&(e._lastBonePitBufferVersion=t,e._invalidateDrawCaches())}var wl=0xcccccc,Tl=new B,El=class{static extension={type:[H.WebGLPipes],name:`view3d`};renderer;_brdfLutTexture;_destroyed=!1;_colorOutputDraw=null;_iblEnvironmentMap=new Map;_onEnvironmentDestroy=e=>{this._iblEnvironmentMap.get(e)?.source.unload(),this._iblEnvironmentMap.delete(e)};_viewport=new A;_sortForwardByDistance=(e,t,n)=>{t.isUserBatch?Ks(e,n,t.storeBuffer.data,t.renderData.worldTransform):Gs(e,n)};_forwardOptions={pipe:this,bit:0,bindsMaterial:!1,camera:null,session:null,alwaysRebuild:!0,sortBatch:void 0};materialStoreBuffer;_morphStoreBuffer=new Ds;geometryDataStoreBuffer=new bs;atlasPool=cc.from({rebaseIndices:!0});_managedViews;constructor(e){this.renderer=e,this._managedViews=new qs(e),e.runners.contextChange.add(this)}contextChange(){this.materialStoreBuffer??=new Ts({alignment:this.renderer.limits.minUniformBufferOffsetAlignment,rendererType:this.renderer.type})}createShadowPass(e){return new us({renderer:this.renderer,shadowMapHandle:e.shadowMapHandle})}prepareForward(e,t){}renderForward(e,t){let n=this._forwardOptions;n.bit=e.bit,n.bindsMaterial=e.bindsMaterial,n.camera=e.camera,n.session=t,n.alwaysRebuild=!Us(e),n.sortBatch=e.sort===`distance`?this._sortForwardByDistance:void 0,Go(n),n.camera=null,n.session=null}renderGeometry(e,t,n){this.renderer.encoder.draw({geometry:e,shader:t,state:n})}setViewport(e){this.renderer.gl.viewport(e.x,e.y,e.width,e.height)}_depthClearState=null;clearDepth(e){if(!this._depthClearState){let e=new L;e.depthMask=!0,e.depthTest=!1,e.culling=!1,e.blend=!1,this._depthClearState=e}let t=this.renderer.gl,n=e.activeViewport;this.renderer.state.set(this._depthClearState),t.enable(t.SCISSOR_TEST),t.scissor(n.x,n.y,n.width,n.height),this.renderer.renderTarget.clear(this.renderer.renderTarget.renderTarget,R.DEPTH),t.disable(t.SCISSOR_TEST)}copyColor(e,t,n){let{target:r,viewport:i}=e;if(!r.colorTexture)return;let a=t.frame,o=t.source.resolution;this.renderer.renderTarget.copyToTexture(r,t,{x:i.x,y:i.y},{width:i.width,height:i.height},{x:Math.round(a.x*o),y:Math.round(a.y*o)}),n.activeTarget=null}outputColor(e,t,n,r){let{target:i}=e;if(!i.colorTexture)return;let a=this.renderer.renderTarget;(this._colorOutputDraw??=new Hs(this.renderer)).draw(this,e,t,r),a.finishRenderPass(),n.activeTarget=null}generateMips(e,t){let n=t.view3d._graph.getTexture(e,t).source;this.renderer.renderTarget.bind({target:t.defaultTarget,clear:R.NONE}),t.activeTarget=null,n.updateMipmaps()}resolveColor(){this.renderer.renderTarget.finishRenderPass()}copyDepth(e,t,n){let{target:r,viewport:i}=e;r.depthStencilTexture&&(this.renderer.renderTarget.copyDepthTexture(r,t,{x:i.x,y:i.y},{width:i.width,height:i.height},{x:0,y:0}),n.activeTarget=null)}validateRenderable(){return!1}addRenderable(e,t){this.renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(){}execute(e){if(!e.isRenderable)return;let t=pt(e,this.renderer),n=this.renderer.renderTarget.renderTarget;e._ensureInitialized(this.renderer,t,n.colorTexture.source.resolution),this._managedViews.track(e);let r=e.environment;r&&(this._brdfLutTexture||=Ms({renderer:this.renderer}),t.globalBindGroup.setResource(this._brdfLutTexture.source,`uBrdfLutTexture`));let i=this._prefilteredEnvironment(r);t.globalBindGroup.setResource(i,`uEnvironmentTexture`),t.globalUniformGroup.uniforms.uEnvironmentMaxMipLevel=i.mipLevelCount-1;let a=e.lights;if(e._meshSlots.count===0&&e._meshBatches.length===1)return;let o={view3d:e,lights:a,defaultTarget:n,defaultFrontFaceInverted:!1,activeTarget:null,needsDepthClear:!0,viewport:this._viewport,activeViewport:this._viewport,globalBindGroup:t.globalBindGroup,globalUniformGroup:t.globalUniformGroup,renderer:this.renderer};vl(e,this,o)&&(t.globalBindGroup.setResource(e._bonePit.texture.source,`uBonePitTexture`),t.globalBindGroup.setResource(this._morphStoreBuffer.texture.source,`uMorphTexture`),t.globalBindGroup.setResource(this.geometryDataStoreBuffer.texture.source,`uGeometryTexture`),this.atlasPool.update(),this.materialStoreBuffer.update(),this.geometryDataStoreBuffer.update(),As(this.atlasPool,this.materialStoreBuffer,t,this._morphStoreBuffer)&&e._invalidateDrawCaches(),t.globalBindGroup.setResource(this.materialStoreBuffer.texture.source,`uMaterialStorage`),this.prepareView(o),e._graph.run(o))}destroy(){if(!this._destroyed){this._destroyed=!0,this._managedViews.destroy(),this._colorOutputDraw?.destroy(),this._colorOutputDraw=null,this._brdfLutTexture?.destroy(!0),this._brdfLutTexture=void 0;for(let[e,t]of this._iblEnvironmentMap)e.off(`destroy`,this._onEnvironmentDestroy),t.destroy(!0);this._iblEnvironmentMap=null,this.renderer.runners.contextChange.remove(this),this.materialStoreBuffer.destroy(),this.materialStoreBuffer=null,this._morphStoreBuffer.destroy(),this.geometryDataStoreBuffer.destroy(),this._depthClearState=null}}_prefilteredEnvironment(e){if(!(e instanceof F)||e.source.destroyed)return ve.source;let t=this._iblEnvironmentMap.get(e.source);return t||(t=vs({renderer:this.renderer,sourceTexture:e}),this._iblEnvironmentMap.set(e.source,t),e.source.once(`destroy`,this._onEnvironmentDestroy)),t.source}prepareView(e){let{view3d:t,lights:n}=e;this.renderer.lighting3d.update(t,n),this._updateGlobalUniforms(t)}_updateGlobalUniforms(e){let{fog:t}=e,n=pt(e,this.renderer),r=n.globalUniformGroup.uniforms;if(r.uTime=performance.now()/1e3,r.uExposure=e.exposure,r.uDisplayExposure=e.exposure**(1/2.2),t){Tl.setValue(t.color??wl),tr(r.uFogColor,0,Tl,e.exposure);let n=r.uFogParams;n[0]=t.near||0,n[1]=t.far||99999999,n[2]=t.density||0}n.globalUniformGroup.update()}},Dl=e({GL_STATE_KEY_RANGE:()=>ga,LightingSystemGl:()=>ur,MaterialSystemGl:()=>No,Mesh3DBatcherGl:()=>fa,ShadowRenderPassGl:()=>us,View3DPipeGl:()=>El,WGSL_TO_GLSL_BINDING_TYPE:()=>Er,WGSL_TO_GLSL_TYPE:()=>Tr,compileGlslSource:()=>Ri,createTexturesPluginGl:()=>Ta,generateGlslStructAccessor:()=>xi,getGlobalGlData:()=>pt,globalBitGl:()=>dt,glslAttributesPlugin:()=>wr,glslBindingsPlugin:()=>zr,glslFragmentOutputsPlugin:()=>Ur,glslGroupMapPlugin:()=>Gr,glslHeadersPlugin:()=>Kr,glslInterStagePlugin:()=>Qr,glslOverridesPlugin:()=>ai,glslPrecisionPlugin:()=>ci,glslStageSlotsPlugin:()=>_i,instanceAccessPluginGl:()=>Ai,mat2ColumnMember:()=>jr,materialTextureAccessPluginGl:()=>Bi,materialUniformAccessPluginGl:()=>Ui,morphTargetBitGl:()=>fr,morphTargetNormalBitGl:()=>pr,packGlBatchKey:()=>xa,renderForwardBatchesGl:()=>Go,shadowBitsGl:()=>vr,shadowGlobalBitGl:()=>Ko,skinningBitGl:()=>yr,uniformBlockInstanceName:()=>Ar});me.add(ur,No,El);var Ol=`
struct DrawArgs {
  indexCount: u32,
  instanceCount: atomic<u32>,
  firstIndex: u32,
  baseVertex: u32,
  firstInstance: u32,
};
`,kl=`
${Ol}
@group(0) @binding(0) var<storage, read_write> drawCalls: array<DrawArgs>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let k = gid.x;
  if (k >= arrayLength(&drawCalls)) { return; }
  atomicStore(&drawCalls[k].instanceCount, 0u);
}
`,Al=`
${Ol}
struct Frustum { planes: array<vec4<f32>, 6> };

@group(0) @binding(0) var<storage, read>       srcInstances: array<u32>;
@group(0) @binding(1) var<storage, read_write> dstInstances: array<u32>;
@group(0) @binding(2) var<storage, read_write> drawCalls:    array<DrawArgs>;
@group(0) @binding(3) var<storage, read>       store:        array<u32>;
@group(0) @binding(4) var<storage, read>       geomBounds:   array<vec4<f32>>;
@group(0) @binding(5) var<uniform>             frustum:      Frustum;

const STRIDE: u32 = 24u;
const GEOM_LANE: u32 = 18u;
const VIS_LANE: u32 = 19u;
const NO_BOUNDS: u32 = 0xffffffffu;

fn loadMatrix(base: u32) -> mat4x4<f32> {
  return mat4x4<f32>(
    bitcast<f32>(store[base + 0u]),  bitcast<f32>(store[base + 1u]),  bitcast<f32>(store[base + 2u]),  bitcast<f32>(store[base + 3u]),
    bitcast<f32>(store[base + 4u]),  bitcast<f32>(store[base + 5u]),  bitcast<f32>(store[base + 6u]),  bitcast<f32>(store[base + 7u]),
    bitcast<f32>(store[base + 8u]),  bitcast<f32>(store[base + 9u]),  bitcast<f32>(store[base + 10u]), bitcast<f32>(store[base + 11u]),
    bitcast<f32>(store[base + 12u]), bitcast<f32>(store[base + 13u]), bitcast<f32>(store[base + 14u]), bitcast<f32>(store[base + 15u]),
  );
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  let instanceCount = arrayLength(&srcInstances);
  if (i >= instanceCount) { return; }

  let id = srcInstances[i];
  if (store[id * STRIDE + VIS_LANE] == 0u) { return; }

  var lo = 0u;
  var hi = arrayLength(&drawCalls) - 1u;
  while (lo < hi) {
    let mid = (lo + hi + 1u) >> 1u;
    if (drawCalls[mid].firstInstance <= i) { lo = mid; } else { hi = mid - 1u; }
  }

  let boundsSlot = store[id * STRIDE + GEOM_LANE];
  if (boundsSlot != NO_BOUNDS) {
    let sphere = geomBounds[boundsSlot * 2u];
    if (sphere.w >= 0.0) {
      let local = loadMatrix(id * STRIDE);
      let center = local * vec4<f32>(sphere.xyz, 1.0);
      let sx = dot(local[0].xyz, local[0].xyz);
      let sy = dot(local[1].xyz, local[1].xyz);
      let sz = dot(local[2].xyz, local[2].xyz);
      let radius = sphere.w * sqrt(max(sx, max(sy, sz)));
      for (var p = 0u; p < 6u; p = p + 1u) {
        let plane = frustum.planes[p];
        if (dot(plane.xyz, center.xyz) + plane.w < -radius) { return; }
      }
    }
  }

  let slot = atomicAdd(&drawCalls[lo].instanceCount, 1u);
  dstInstances[drawCalls[lo].firstInstance + slot] = id;
}
`,jl=class{static extension={type:[H.WebGPUSystem],name:`compute3d`};_renderer;_zeroPipeline=null;_compactPipeline=null;_zeroBinds=new WeakMap;_compactBinds=new WeakMap;_jobs=[];_jobCount=0;_destroyed=!1;constructor(e){this._renderer=e}renderStart(){this._jobCount=0}dispatch(e,t,n,r,i,a,o,s){if(o===0||s===0)return;let c=this._jobs[this._jobCount];if(!c){let e=new Float32Array(24);c=this._jobs[this._jobCount]={drawCalls:null,src:null,dst:null,store:null,bounds:null,params:new Y({data:e,usage:U.UNIFORM|U.COPY_DST,label:`mesh3d_cull_frustum`,shrinkToFit:!1}),paramsF32:e,commandCount:0,instanceCount:0}}c.drawCalls=e,c.src=t,c.dst=n,c.store=r,c.bounds=i,c.paramsF32.set(a),c.params.update(),c.commandCount=o,c.instanceCount=s,this._jobCount++}renderEnd(){let e=this._jobCount;if(this._jobCount=0,e===0)return;let t=this._renderer.gpu.device,n=this._renderer.buffer,r=this._zeroPipeline||this._buildPipeline(t,kl,`_zeroPipeline`),i=this._compactPipeline||this._buildPipeline(t,Al,`_compactPipeline`),a=t.createCommandEncoder(),o=this._jobs,s=a.beginComputePass();s.setPipeline(r);for(let i=0;i<e;i++){let e=o[i],a=n.getGPUBuffer(e.drawCalls);s.setBindGroup(0,this._zeroBindGroup(t,r,a,e.commandCount)),s.dispatchWorkgroups(Math.ceil(e.commandCount/64))}s.end();let c=a.beginComputePass();c.setPipeline(i);for(let r=0;r<e;r++){let e=o[r];c.setBindGroup(0,this._compactBindGroup(t,i,e,n)),c.dispatchWorkgroups(Math.ceil(e.instanceCount/64))}c.end(),t.queue.submit([a.finish()]);for(let t=0;t<e;t++)o[t].drawCalls=null,o[t].src=null,o[t].dst=null,o[t].store=null,o[t].bounds=null}_zeroBindGroup(e,t,n,r){let i=this._zeroBinds.get(n);if(i&&i.commandCount===r)return i.bindGroup;let a=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n,offset:0,size:r*20}}]});return this._zeroBinds.set(n,{bindGroup:a,commandCount:r}),a}_compactBindGroup(e,t,n,r){let i=r.getGPUBuffer(n.src),a=r.getGPUBuffer(n.dst),o=r.getGPUBuffer(n.drawCalls),s=r.getGPUBuffer(n.store),c=r.getGPUBuffer(n.bounds),l=r.getGPUBuffer(n.params),u=this._compactBinds.get(o);if(u&&u.src===i&&u.dst===a&&u.drawCalls===o&&u.store===s&&u.bounds===c&&u.params===l&&u.commandCount===n.commandCount&&u.instanceCount===n.instanceCount)return u.bindGroup;let d=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:i,offset:0,size:n.instanceCount*4}},{binding:1,resource:{buffer:a,offset:0,size:n.instanceCount*4}},{binding:2,resource:{buffer:o,offset:0,size:n.commandCount*20}},{binding:3,resource:{buffer:s}},{binding:4,resource:{buffer:c}},{binding:5,resource:{buffer:l}}]});return this._compactBinds.set(o,{bindGroup:d,src:i,dst:a,drawCalls:o,store:s,bounds:c,params:l,commandCount:n.commandCount,instanceCount:n.instanceCount}),d}_buildPipeline(e,t,n){let r=e.createShaderModule({code:t}),i=e.createComputePipeline({layout:`auto`,compute:{module:r,entryPoint:`main`}});return this[n]=i,i}destroy(){if(!this._destroyed){this._destroyed=!0;for(let e of this._jobs)e.params?.destroy();this._jobs=null,this._zeroPipeline=null,this._compactPipeline=null,this._zeroBinds=new WeakMap,this._compactBinds=new WeakMap,this._jobCount=0}}},Ml=new ce({buffer:new Y({data:new Int32Array(1),usage:U.STORAGE|U.COPY_DST|U.COPY_SRC,label:`EmptyBufferResource`,shrinkToFit:!1})}),Nl={name:`global`,structs:{Renderable:rt,RenderableInstance:at,BoneMatrix:ot,GeometryData:it,Light:st},bindings:{global:{uGlobalLightParams:`vec4<f32>`,uTime:`f32`,uFogColor:`vec3<f32>`,uDisplayExposure:`f32`,uFogParams:`vec3<f32>`,uExposure:`f32`,uHemisphereSky:`vec3<f32>`,uHemisphereGround:`vec3<f32>`,uHemisphereUp:`vec3<f32>`,uLightData:`array<vec4<f32>, 128>`,uShadowData:`array<vec4<f32>, 96>`,uSampler:`sampler`,uEnvironmentTexture:`texture_cube<f32>`,uBrdfLutTexture:`texture_2d<f32>`,uBrdfLutSampler:`sampler`,uShadowMap:`texture_depth_2d_array`,uShadowSampler:`sampler_comparison`,uOpaqueDepthTexture:`texture_depth_2d`,uOpaqueColorTexture:`texture_2d<f32>`,uMaterialStorage:`texture_2d<u32>`,uRenderableStorage:{type:`storage<Renderable>`,visibility:`vertex`},uRenderableInstanceStorage:{type:`storage<RenderableInstance>`,visibility:`vertex`},uBonePitStorage:{type:`storage<BoneMatrix>`,visibility:`vertex`},uMorphStorage:{type:`storage<f32>`,visibility:`vertex`},uGeometryStorage:{type:`storage<GeometryData>`,visibility:`vertex`}}},gpu:{header:`
const LIGHT_DIRECTIONAL: f32 = 0.0;
const LIGHT_POINT: f32 = 1.0;
const LIGHT_SPOT: f32 = 2.0;
`}};function Pl(e,t){let n=e._gpuData[t.uid];if(!n){let r=nt(e._lightDataList.data,e._shadowDataList.data);t.ubo.ensureUniformGroup(r),r.buffer.autoGarbageCollect=!1;let i=new le;i.addressMode=`repeat`;let a=new le;a.compare=`less`;let o=new le;o.addressMode=`clamp-to-edge`;let c=new s({global:r,uSampler:i,uEnvironmentTexture:ve.source,uBrdfLutTexture:I.EMPTY.source,uBrdfLutSampler:o,uShadowMap:be.source,uShadowSampler:a,uOpaqueDepthTexture:Se,uOpaqueColorTexture:I.EMPTY.source,uMaterialStorage:ye.source,uRenderableStorage:Ml,uRenderableInstanceStorage:Ml,uBonePitStorage:e._bonePit.bufferResource,uMorphStorage:Ml,uGeometryStorage:Ml,uInstanceStorage:Ml});n=new ut(r,c,{opaqueColor:{group:c,slot:`uOpaqueColorTexture`},opaqueDepth:{group:c,slot:`uOpaqueDepthTexture`},shadowMap:{group:c,slot:`uShadowMap`}}),e._gpuData[t.uid]=n}return n}var Fl=class{static extension={type:[H.WebGPUSystem],name:`lighting3d`};_renderer;constructor(e){this._renderer=e}update(e,t){let n=e.passByBit[J.SHADOW];n?.beginFrame(e);let{_lightDataList:r,environment:i}=e;r.reset();let a=Pl(e,this._renderer).globalUniformGroup.uniforms,o=a.uGlobalLightParams;o[0]=0,o[1]=0,o[2]=0,i!==null&&!(i instanceof F)&&lr(i,a.uHemisphereSky,a.uHemisphereGround,a.uHemisphereUp);for(let i=0;i<t.length;i++){let a=t[i];if(a._worldVisible){if(a.type===`ambient`){let e=a;nr(o,0,e.color,e.intensity)}else r.count>=32||(n?.prepareShadow(a,e),r.add(a))}}o[3]=r.count}},Il=`
  var<private> pos: array<vec2<f32>, 3> = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0), vec2<f32>(-1.0, 3.0), vec2<f32>(3.0, -1.0));

  struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) texCoord: vec2<f32>,
  };

  @vertex
  fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
    var output: VertexOutput;
    output.texCoord = pos[vertexIndex] * vec2<f32>(0.5, -0.5) + vec2<f32>(0.5);
    output.position = vec4<f32>(pos[vertexIndex], 0.0, 1.0);
    return output;
  }

  @group(0) @binding(0) var imgSampler: sampler;
  @group(0) @binding(1) var img: texture_2d<f32>;

  @fragment
  fn fragmentMain(@location(0) texCoord: vec2<f32>) -> @location(0) vec4<f32> {
    return textureSample(img, imgSampler, texCoord);
  }
`,Ll=class{static extension={type:[H.WebGPUSystem],name:`mipChain3d`};_renderer;_shaderModule=null;_sampler=null;_pipelines=Object.create(null);_cache=Object.create(null);constructor(e){this._renderer=e}generate(e){if(e.mipLevelCount<=1)return;let t=this._renderer.gpu.device,n=this._renderer.encoder.commandEncoder,r=this._pipeline(t,e.format),{bindGroups:i,dstViews:a}=this._cache[e.uid]||this._buildCacheEntry(e);for(let e=0;e<a.length;e++){let t=n.beginRenderPass({colorAttachments:[{view:a[e],loadOp:`clear`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:0}}]});t.setPipeline(r),t.setBindGroup(0,i[e]),t.draw(3),t.end()}}_buildCacheEntry(e){let t=this._renderer.gpu.device,n=this._pipeline(t,e.format),r=this._renderer.texture.getGpuSource(e),i=[],a=[],o=n.getBindGroupLayout(0);for(let n=1;n<e.mipLevelCount;n++)a.push(r.createView({baseMipLevel:n,mipLevelCount:1,dimension:`2d`})),i.push(t.createBindGroup({layout:o,entries:[{binding:0,resource:this._sampler},{binding:1,resource:r.createView({baseMipLevel:n-1,mipLevelCount:1,dimension:`2d`})}]}));let s={bindGroups:i,dstViews:a};return this._cache[e.uid]=s,s}_pipeline(e,t){let n=this._pipelines[t];if(n)return n;this._shaderModule||=e.createShaderModule({code:Il}),this._sampler||=e.createSampler({minFilter:`linear`});let r=e.createRenderPipeline({layout:`auto`,vertex:{module:this._shaderModule,entryPoint:`vertexMain`},fragment:{module:this._shaderModule,entryPoint:`fragmentMain`,targets:[{format:t}]}});return this._pipelines[t]=r,r}destroy(){this._shaderModule=null,this._sampler=null,this._pipelines=Object.create(null),this._cache=Object.create(null)}};function Rl(e){let t=e?8:4;return{name:e?`morphTargetNormal`:`morphTarget`,structs:{GeometryData:it},bindings:{global:{uMorphStorage:`storage<f32>`,uGeometryStorage:`storage<GeometryData>`}},gpu:{vertex:{input:`
        if (renderable.morphWeightIndex != 0u) {
          let geometryData = uGeometryStorage[renderable.geometryDataIndex];
          let vidLocal = vid - geometryData.baseVertex;
          let morphDeltaBase = geometryData.morphDeltaBase + vidLocal * geometryData.morphTargetCount * ${t}u;
          var morphedPosition = position.xyz;${e?`
          var morphedNormal = normal;`:``}
          for (var morphIndex = 0u; morphIndex < geometryData.morphTargetCount; morphIndex = morphIndex + 1u) {
            let weight = uMorphStorage[renderable.morphWeightIndex + morphIndex];
            if (weight != 0.0) {
              let deltaOffset = morphDeltaBase + morphIndex * ${t}u;
              morphedPosition += vec3<f32>(
                uMorphStorage[deltaOffset],
                uMorphStorage[deltaOffset + 1u],
                uMorphStorage[deltaOffset + 2u],
              ) * weight;${e?`
              morphedNormal += vec3<f32>(
                uMorphStorage[deltaOffset + 4u],
                uMorphStorage[deltaOffset + 5u],
                uMorphStorage[deltaOffset + 6u],
              ) * weight;`:``}
            }
          }
          position = vec4<f32>(morphedPosition, position.w);${e?`
          normal = normalize(morphedNormal);`:``}
        }
      `}}}}var zl=Rl(!1),Bl=Rl(!0);function Vl(e){return Number.isInteger(e)?`${e}.0`:`${e}`}function Hl(e){let t=e.some(([e,t])=>e!==0||t!==0),n=[];return t&&n.push(`      let texel = 1.0 / sp.z;`),e.forEach(([e,t],r)=>{let i=e===0&&t===0?`uv`:`uv + vec2<f32>(${Vl(e)}, ${Vl(t)}) * texel`;n.push(`      ${r===0?`var s = `:`s += `}textureSampleCompareLevel(uShadowMap, uShadowSampler, ${i}, idx, d);`)}),n.push(e.length===1?`      return s;`:`      return s / ${Vl(e.length)};`),n.join(`
`)}function Ul(e){return{name:`shadow:${e}`,bindings:{global:{uShadowMap:`texture_depth_2d_array`,uShadowSampler:`sampler_comparison`,uShadowData:`array<vec4<f32>, 96>`}},gpu:{header:`
    fn sampleShadowAtIndex(
      idx: i32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32,
    ) -> f32 {
      let slot = idx * 6;
      let lightSpaceMatrix = mat4x4<f32>(
        global.uShadowData[slot],
        global.uShadowData[slot + 1],
        global.uShadowData[slot + 2],
        global.uShadowData[slot + 3],
      );
      let sp = global.uShadowData[slot + 4];

      let biasedPos = worldPos + normal * (sp.y * (1.0 - NdotL));
      let lsp = lightSpaceMatrix * vec4<f32>(biasedPos, 1.0);
      let proj = lsp.xyz / lsp.w;

      let uv = proj.xy * vec2<f32>(0.5, -0.5) + vec2<f32>(0.5);

      if (any(uv < vec2<f32>(0.0)) || any(uv > vec2<f32>(1.0)) || proj.z < 0.0 || proj.z > 1.0) {
        return 1.0;
      }

      let d = proj.z - sp.x;

${Hl(mr[e])}
    }

    fn calculateShadow(
      shadowDataIndex: f32,
      cascadeCount: f32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32
    ) -> f32 {
      let baseIndex = i32(shadowDataIndex);

      if (baseIndex == -1) {
        return 1.0;
      }

      let last = i32(cascadeCount) - 1;

      if (last < 1) {
        return sampleShadowAtIndex(baseIndex, worldPos, normal, NdotL);
      }

      let viewDepth = -(camera.uViewMatrix * vec4<f32>(worldPos, 1.0)).z;
      let splits = global.uShadowData[baseIndex * 6 + 5].xyz;

      let crossed = step(splits, vec3<f32>(viewDepth));
      let cascadeIndex = i32(min(dot(crossed, vec3<f32>(1.0)), f32(last)));

      let shadow = sampleShadowAtIndex(baseIndex + cascadeIndex, worldPos, normal, NdotL);

      if (cascadeIndex == last) {
        return shadow;
      }

      let hot = vec3<f32>(f32(cascadeIndex == 0), f32(cascadeIndex == 1), f32(cascadeIndex == 2));
      let splitFar = dot(splits, hot);
      let splitNear = dot(splits, vec3<f32>(hot.y, hot.z, 0.0));

      let band = max((splitFar - splitNear) * ${Vl(Pe)}, 1e-4);
      let blend = saturate((viewDepth - splitFar + band) / band);

      if (blend <= 0.0) {
        return shadow;
      }

      let next = sampleShadowAtIndex(baseIndex + cascadeIndex + 1, worldPos, normal, NdotL);

      return mix(shadow, next, blend);
    }
  `}}}var Wl={hard:Ul(`hard`),pcf:Ul(`pcf`),"pcf-high":Ul(`pcf-high`)},Gl={name:`skinning`,attributes:{aJoints:`uint8x4`,aWeights:`float32x4`},structs:{BoneMatrix:ot},bindings:{global:{uBonePitStorage:`storage<BoneMatrix>`}},gpu:{vertex:{header:`
        fn getBoneRows(idx: u32, bonePitIndex: u32) -> mat3x4<f32> {
            return uBonePitStorage[(bonePitIndex) + idx].rows;
        }
      `,input:`
        var skinRows =
            getBoneRows(input.aJoints.x, renderable.bonePitIndex) * input.aWeights.x +
            getBoneRows(input.aJoints.y, renderable.bonePitIndex) * input.aWeights.y +
            getBoneRows(input.aJoints.z, renderable.bonePitIndex) * input.aWeights.z +
            getBoneRows(input.aJoints.w, renderable.bonePitIndex) * input.aWeights.w;

        position = vec4<f32>(dot(skinRows[0], position), dot(skinRows[1], position), dot(skinRows[2], position), position.w);
        normal = vec3<f32>(dot(skinRows[0].xyz, normal), dot(skinRows[1].xyz, normal), dot(skinRows[2].xyz, normal));
        tangent = vec3<f32>(dot(skinRows[0].xyz, tangent), dot(skinRows[1].xyz, tangent), dot(skinRows[2].xyz, tangent));
      `}}};function Kl(e,t){if(e.type===`mat2x2<f32>`)return`mat2x2<f32>(bitcast<vec2<f32>>(${t}.xy), bitcast<vec2<f32>>(${t}.zw))`;let n=`${t}${e.swizzle}`;return e.scalar===`u32`?n:`bitcast<${e.type}>(${n})`}function ql(e){let t=[];t.push(`fn ${e.name}(index: u32) -> ${e.struct} {`),t.push(`  let base = ${e.base};`),t.push(`  var m: ${e.struct};`);for(let[n,r]of yi(e.fields,e.read)){t.push(`  let t${n} = ${e.load(`base + ${n}`)};`);for(let e of r)t.push(`  m.${e.name} = ${Kl(e,`t${n}`)};`)}return t.push(`  return m;`),t.push(`}`),t.join(`
`)}function Jl(e){let{layout:t,loaded:n,varyings:r}=e,i={},a=[`let instance = getInstance(inst.id);`],o=[`var instance: Instance;`];for(let e of r){let n=t.struct[e],r=Ci(e),s=n===`vec4<u32>`?`instance.${e}`:`bitcast<vec4<u32>>(instance.${e})`,c=n===`vec4<u32>`?`input.${r}`:`bitcast<${n}>(input.${r})`;i[r]=`vec4<u32>`,a.push(`output.${r} = ${s};`),o.push(`instance.${e} = ${c};`)}return{name:`instanceAccess:${t.key}`,interStage:i,bindings:{global:{uInstanceStorage:{type:`storage<vec4<u32>>`,visibility:`vertex`}}},gpu:{vertex:{header:ql({name:`getInstance`,struct:`Instance`,fields:t.struct,read:n,base:`index * ${t.stride/4}u`,load:e=>`uInstanceStorage[${e}]`}),storeAccess:a.join(`
  `)},fragment:r.length?{storeAccess:o.join(`
  `)}:void 0}}}var Yl={collectData(e){if(!Si(e.bits))return;let t=Di(e.bits,`gpu`,e.instanceLayout,e.template);e.bits=[...e.bits,Jl(t)]}};function Xl(e,t,n){V(`[collectAttributes] Attribute "${e}" redefined with different format: "${n}" → "${t}". Keeping original.`)}function Zl(e){let t=Object.create(null);for(let n of e)if(n.attributes)for(let[e,r]of Object.entries(n.attributes))e in t?t[e]!==r&&Xl(e,r,t[e]):t[e]=r;return t}var Ql={float32:`f32`,float32x2:`vec2<f32>`,float32x3:`vec3<f32>`,float32x4:`vec4<f32>`,sint32:`i32`,sint32x2:`vec2<i32>`,sint32x3:`vec3<i32>`,sint32x4:`vec4<i32>`,uint32:`u32`,uint32x2:`vec2<u32>`,uint32x3:`vec3<u32>`,uint32x4:`vec4<u32>`,float16x2:`vec2<f32>`,float16x4:`vec4<f32>`,unorm8x2:`vec2<f32>`,unorm8x4:`vec4<f32>`,snorm8x2:`vec2<f32>`,snorm8x4:`vec4<f32>`,uint8x2:`vec2<u32>`,uint8x4:`vec4<u32>`,sint8x2:`vec2<i32>`,sint8x4:`vec4<i32>`,unorm16x2:`vec2<f32>`,unorm16x4:`vec4<f32>`,snorm16x2:`vec2<f32>`,snorm16x4:`vec4<f32>`,uint16x2:`vec2<u32>`,uint16x4:`vec4<u32>`,sint16x2:`vec2<i32>`,sint16x4:`vec4<i32>`};function $l(e){return Ql[e]||(V(`[compileAttributesWgsl] Unknown vertex format: "${e}"`),`vec4<f32>`)}function eu(e){let t=Object.keys(e);if(t.length===0)return``;let n=[];n.push(`struct VertexInput {`);let r=0;for(let i of t){let t=$l(e[i]);n.push(`  @location(${r++}) ${i}: ${t},`)}return n.push(`}`),n.join(`
`)}var tu={collectData(e){e.data.attributes=Zl(e.bits)},injectCode(e){return{header:eu(e.data.attributes)}}};function nu(e){return{groupIndex:e,bindingIndex:0,resources:Object.create(null),storages:Object.create(null),uniformBuffers:Object.create(null),uniformGroups:Object.create(null)}}function ru(e,t,n){V(`[collectBindings] Binding "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function iu(e,t,n){V(`[collectBindings] Bit "${e}" binding "${t}" has invalid storage type: "${n}". Expected format: storage<StructName>`)}function au(e,t,n){V(`[collectBindings] Bit "${e}" binding "${t}" has invalid uniform buffer type: "${n}". Expected format: uniform<StructName>`)}function ou(e,t){let n=Object.create(null);bt(t).forEach(({name:e},t)=>{n[e]=nu(t)});let r=Object.create(null);for(let t of e)if(t.structs)for(let[e,n]of Object.entries(t.structs))e in r||(r[e]=n);for(let t of e)if(t.bindings)for(let[e,i]of Object.entries(t.bindings)){if(!i)continue;let a=e in n;for(let{name:o,spec:s,uniformGroup:c}of mn(i,e)){let i=dn(s);if(gn.has(i)){if(a){let t=n[e].resources;o in t?t[o]!==i&&ru(o,i,t[o]):t[o]=i}}else if(_n(i)){if(a){let r=vn(i);if(!r){iu(t.name,o,i);continue}let a=n[e].storages;o in a||(a[o]=r)}}else if(yn(i)){if(a){let a=bn(i);if(!a){au(t.name,o,i);continue}let s=n[e].uniformBuffers;o in s?s[o]!==a&&ru(o,a,s[o]):(s[o]=a,r[a]??={})}}else{let t=a?c:e,s=hn(t);s in r||(r[s]={});let l=r[s];l[o]&&l[o]!==i?ru(o,i,l[o]):l[o]=i,a&&(n[e].uniformGroups[t]=!0)}}}return{structs:r,bindGroups:n}}function su(e){let{bindGroups:t}=e,n=Object.create(null);for(let e in t){let r=t[e],i=[],a=r.bindingIndex;r.uniformGroups[e]&&i.push({name:e,binding:a++,kind:`uniform`,type:hn(e)});for(let e in r.resources)i.push({name:e,binding:a++,kind:`resource`,type:r.resources[e]});for(let e in r.storages)i.push({name:e,binding:a++,kind:`storage`,type:r.storages[e]});for(let e in r.uniformBuffers)i.push({name:e,binding:a++,kind:`uniform`,type:r.uniformBuffers[e]});for(let t in r.uniformGroups)t!==e&&i.push({name:t,binding:a++,kind:`uniform`,type:hn(t)});n[e]={groupIndex:r.groupIndex,entries:i}}return n}function cu(e){let{structs:t,bindGroups:n}=e;for(let e in n){let{uniformBuffers:r}=n[e];for(let e in r){let n=r[e];if(Object.keys(t[n]??{}).length===0)throw Error(`[emitBindingsWgsl] Binding "${e}" is "uniform<${n}>", but no bit declares fields for a "${n}" struct.`)}}let r=[];for(let e in t){let n=t[e];r.push(`struct ${e} {`);for(let[e,t]of Object.entries(n))r.push(`  ${e}: ${t},`);r.push(`}`)}let i=su(e);for(let e in i){let{groupIndex:t,entries:n}=i[e];for(let e of n){let n=`@group(${t}) @binding(${e.binding})`;e.kind===`uniform`?r.push(`${n} var<uniform> ${e.name}: ${e.type};`):e.kind===`resource`?r.push(`${n} var ${e.name}: ${e.type};`):r.push(`${n} var<storage, read> ${e.name}: array<${e.type}>;`)}}return r.join(`
`)}var lu={collectData(e){e.data.bindings=ou(e.bits,e.template),e.data.structs=e.data.bindings.structs},injectCode(e){return{header:cu(e.data.bindings)}}},uu=`{{fragmentWriteOutputs}}`;function du(e,t){let n=[`struct Outputs {`];for(let t in e)n.push(`  ${t}: ${e[t]},`);n.push(`}`,``,`struct FragmentOutput {`);for(let r=0;r<t.length;r++)e[t[r]]&&n.push(`  @location(${r}) ${t[r]}: ${e[t[r]]},`);return n.push(`}`),n.join(`
`)}var fu={collectData(e){e.templateString.includes(uu)&&(e.data.outputs=yt(e.bits))},injectCode(e){let t=e.data.outputs;if(!t)return{};let n=e.outputLocations;return{header:du(t,n),fragmentDeclareOutputs:`var outputs: Outputs;`,fragmentWriteOutputs:`return FragmentOutput(${n.filter(e=>t[e]).map(e=>`outputs.${e}`).join(`, `)});`}}};function pu(e){return e.charAt(0).toUpperCase()+e.slice(1)}function mu(e,t){return`${e}${pu(t)}`}function hu(e){let t=pi(e);for(let e of t)if(!(e===`header`||e===`textureGetters`||e.startsWith(`vertex`)||e.startsWith(`fragment`))){let t=mu(`vertex`,e),n=mu(`fragment`,e);V(`[compileShader] Template slot {{${e}}} is not prefixed with "vertex" or "fragment". Did you mean {{${t}}} or {{${n}}}?`)}}var gu={collectData(e){hu(e.templateString),e.data.headers=e.bits.map(e=>e.gpu?.header).filter(e=>!!e?.trim())},injectCode(e){return{header:e.data.headers.join(`

`)}}},_u=new Set([`position`,`frontFacing`,`sampleIndex`,`sampleMask`]);function vu(e){return e===`i32`||e===`u32`||e.includes(`<i32>`)||e.includes(`<u32>`)}function yu(e,t,n){V(`[compileInterStageWgsl] Inter-stage variable "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function bu(e){let t=Object.create(null);for(let n of e)if(n.interStage)for(let[e,r]of Object.entries(n.interStage))_u.has(e)||(e in t?t[e]!==r&&yu(e,r,t[e]):t[e]=r);return t}function xu(e){let t=[],n=Object.keys(e);t.push(`struct VertexOutput {`),t.push(`  @builtin(position) position: vec4<f32>,`);let r=0;for(let i of n){let n=e[i],a=vu(n)?` @interpolate(flat)`:``;t.push(`  @location(${r++})${a} ${i}: ${n},`)}t.push(`}`),t.push(``),t.push(`struct FragmentInput {`),t.push(`  @builtin(position) position: vec4<f32>,`),t.push(`  @builtin(front_facing) frontFacing: bool,`),r=0;for(let i of n){let n=e[i],a=vu(n)?` @interpolate(flat)`:``;t.push(`  @location(${r++})${a} ${i}: ${n},`)}return t.push(`}`),t.join(`
`)}var Su={collectData(e){e.data.interStage=bu(e.bits)},injectCode(e){return{header:xu(e.data.interStage)}}},Cu={collectData(e){e.data.overrides=ei(e.bits)},injectCode(e){return{header:ni(e.data.overrides)}}},wu=/\{\{(.*?)\}\}/g;function Tu(e){let t=new Set;for(let n of e)if(n)for(let e of n.matchAll(wu))t.add(e[1]);return t}function Eu(e,t){let n=pi(e),r=Tu(Object.values(t));for(let[e,i]of Object.entries(t))i&&/\S/.test(i)&&!n.has(e)&&!r.has(e)&&V(`[compileShader] Generated code for slot {{${e}}} but template doesn't have it. Slot names are prefixed with stage: vertex.input → {{vertexInput}}, fragment.end → {{fragmentEnd}}.`)}var Du={collectData(e){e.data.vertexSlots=li(e.bits,`gpu`,`vertex`),e.data.fragmentSlots=li(e.bits,`gpu`,`fragment`)},injectCode(e){let t={};for(let[n,r]of Object.entries(e.data.vertexSlots))t[mu(`vertex`,n)]=r.join(`
`);for(let[n,r]of Object.entries(e.data.fragmentSlots))t[mu(`fragment`,n)]=r.join(`
`);return Eu(e.templateString,t),t}};function Ou(e,t){let n=he(e),r=d(n),i=Object.create(null);for(let e of t)if(e.bindings){for(let[t,n]of Object.entries(e.bindings))if(n)for(let{name:e,spec:r}of mn(n,t))e in i||(i[e]=fn(r))}for(let e of n.groups){let t=i[e.name];if(!t||t===`both`)continue;let n=r[e.group]?.find(t=>t.binding===e.binding);n&&(n.visibility=t===`vertex`?g.VERTEX:g.FRAGMENT)}return r}var ku=`diagnostic(off, derivative_uniformity);
`;function Au(e){let{bits:t,template:n,extraPlugins:r,instanceLayout:i,outputLocations:a=vt}=e,o=[Yl,Cu,lu,tu,Su,fu,gu,Du],s=r?[...r,...o]:o,c={bits:Ii(t),template:n,templateString:n.gpu,data:{},instanceLayout:i,outputLocations:a},l=`${ku}${Pi(c,s)}`;return{vertex:{source:l,entryPoint:`mainVertex`},fragment:{source:l,entryPoint:`mainFragment`},structs:c.data.structs||{},gpuLayout:Ou(l,c.bits),bits:c.bits}}function ju(e){return ql({name:`getMaterial`,struct:`Material`,fields:e,base:`i32(index)`,load:e=>`textureLoad(uMaterialStorage, ${In(e)}, 0)`})}var Mu={injectCode(e){let t=e.data.structs?.Material;if(!t)return{};let n=`var material = getMaterial(vMaterialIndex);`;return{textureGetters:ju(t),vertexStoreAccess:n,fragmentStoreAccess:n}}};function Nu(e,t){let n=`uMaterialTexture${t}, uMaterialSampler${t}`;return[`fn ${e}Direct(uv: vec2<f32>) -> vec4<f32> {`,`  return textureSampleGrad(${n}, uv, vec2<f32>(0.0), vec2<f32>(0.0));`,`}`,`fn ${e}(uv: vec2<f32>) -> vec4<f32> {`,`  return textureSample(${n}, uv);`,`}`]}function Pu(e){return{collectData(t){t.bits.some(e=>e.name.startsWith(`materialBindings:`))||t.bits.unshift(Ca(t.bits,e))},injectCode(e){let t=0,n=[];for(let r of e.bits)if(r.textures)for(let e of r.textures){let r=`sample${e[0].toUpperCase()}${e.slice(1)}`;n.push(...Nu(r,t)),t++}return{textureGetters:n.join(`
`)}}}}var Fu={atlas:null,indexCount:void 0,firstIndex:void 0,baseVertex:void 0},Iu=class{_materialSystem;constructor(e){this._materialSystem=e}render(e){let{renderables:t,globalBindGroup:n,commandList:r,drawData:i,passBit:a,bindsMaterial:o,batch:s,view3d:c}=e,l=t.count;if(l===0)return;r.clear();let u=t.indices,d=t.items,f=this._materialSystem,p=d[u[0]],m=p._passCache[a],h=p.geometry._geometryAtlasAllocation||Fu,g=m.batchKey,_=h.atlas?h.atlas.geometry:p.geometry,v=m.shader,y=Jt(g,m.state),b=m.topology,x=p.material,S=0,C=0,w=0,T=x,E=!1;o&&r.captureMaterialTextures(x);for(let e=1;e<l;e++){p=d[u[e]],m=p._passCache[a];let t=m.batchKey,l=p.material,D=t!==g;if(!D&&(!o||l===x))continue;let O=!D&&x._textureSetId===l._textureSetId;if(O){if(E){x=l;continue}if(r.count-w+2>16){r.count=w,S=C,E=!0,v=f.ensureMergedShader(d[u[C]],s,c),x=l;continue}}let k=r.next();k.geometry=_,k.shader=v,k.globalBindGroup=n,k.batchBindGroup=o?E?T._getMergedBindGroup():x._getBindGroup():void 0,k.state=y,k.topology=b,k.batchKey=g,k.textureSetId=o?T._textureSetId:0,k.merged=o&&E,r.captureGeometry(_);let A=(r.count-1)*5,j=i.ensureCapacity(r.count);j[A]=h.indexCount??(_.indexCount||_.indexBuffer.data.length),j[A+1]=e-S,j[A+2]=h.firstIndex||0,j[A+3]=h.baseVertex||0,j[A+4]=S,S=e;let M=l!==x;x=l,O||(D&&(h=p.geometry._geometryAtlasAllocation||Fu,g=t,_=h.atlas?h.atlas.geometry:p.geometry,y=Jt(t,m.state),b=m.topology),v=m.shader,C=e,w=r.count,T=l,E=!1),o&&M&&(O?r.refreshMaterialBindings(l):r.captureMaterialTextures(l))}{let e=r.next();e.geometry=_,e.shader=v,e.globalBindGroup=n,e.batchBindGroup=o?E?T._getMergedBindGroup():x._getBindGroup():void 0,e.state=y,e.topology=b,e.batchKey=g,e.textureSetId=o?T._textureSetId:0,e.merged=o&&E,r.captureGeometry(_);let t=(r.count-1)*5,a=i.ensureCapacity(r.count);a[t]=h.indexCount??(_.indexCount||_.indexBuffer.data.length),a[t+1]=l-S,a[t+2]=h.firstIndex||0,a[t+3]=h.baseVertex||0,a[t+4]=S}r.endBuild()}},Lu=new kt({}),Ru=new p({}),zu={direct:[Eo,Pu(`direct`)],merged:[Eo,Mu,Pu(`merged`)]},Bu=`


{{header}}
{{textureGetters}}
{{vertexHeader}}

@vertex
fn mainVertex(input: VertexInput,
  @builtin(instance_index) ii: u32,
  @builtin(vertex_index) vid: u32
) -> VertexOutput {
  var output: VertexOutput;

  var position: vec4<f32>;
  var normal = vec3<f32>(0.0, 0.0, 1.0);
  var tangent = vec3<f32>(0.0);
  var uv = vec2<f32>(0.0);
  
  let inst = uRenderableInstanceStorage[ii];
  let renderable = uRenderableStorage[inst.id];
  let vMaterialIndex = renderable.materialIndex;
  {{vertexStoreAccess}}

  let batchWorldMatrix = uRenderableStorage[0].transform;
  var modelMatrix = batchWorldMatrix * renderable.transform;

  {{vertexInput}}

  {{vertexBeforeTransform}}

  var worldPosition = modelMatrix * position;
  let modelMatrix3 = mat3x3<f32>(modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz);

  let normalScale = 1.0 / vec3<f32>(
    dot(modelMatrix3[0], modelMatrix3[0]),
    dot(modelMatrix3[1], modelMatrix3[1]),
    dot(modelMatrix3[2], modelMatrix3[2])
  );
  var worldNormal = modelMatrix3 * (normal * normalScale);
  var clipPosition = camera.uViewProjectionMatrix * worldPosition;

  {{vertexAfterTransform}}

  {{vertexEnd}}

  output.position       = clipPosition;
  output.vPosition      = worldPosition.xyz;
  output.vNormal        = worldNormal;
  output.vUV            = uv;
  output.vMaterialIndex = renderable.materialIndex;

  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> FragmentOutput {
  {{fragmentDeclareOutputs}}
  var normal = normalize(input.vNormal);
  var albedo: vec3<f32> = vec3<f32>(1.0);
  var finalColor: vec3<f32>;
  var alpha: f32 = 1.0;

  let vMaterialIndex = input.vMaterialIndex;
  {{fragmentStoreAccess}}

  {{fragmentMaterial}}

  finalColor = albedo;

  {{fragmentLighting}}

  finalColor *= inputExposure(global.uExposure, global.uDisplayExposure);

  {{fragmentEnd}}

  outputs.color = vec4<f32>(finalColor * alpha, alpha);

  {{fragmentWriteOutputs}}
}
`,Vu={name:`layout`,overrideDefs:{HAS_UVS:{type:`u32`,required:!0}},outputs:{color:`vec4<f32>`},interStage:{vNormal:`vec3<f32>`,vUV:`vec2<f32>`,vPosition:`vec3<f32>`,vMaterialIndex:`u32`}},Hu={bindGroups:[{name:`global`,ubo:!0},`camera`,`batch`],gpu:Bu},Uu=[[g.VERTEX,`vertex`],[g.FRAGMENT,`fragment`]];function Wu(e,t,n,r,i){let{maxSamplersPerShaderStage:a,maxSampledTexturesPerShaderStage:o}=n;for(let[n,s]of Uu){let c=0,l=0,u=0,d=0;for(let r=0;r<e.length;r++){let i=e[r];if(i)for(let e of i)e.visibility&n&&(e.texture&&(c++,r===t&&u++),e.sampler&&(l++,r===t&&d++))}let f=l>a;if(!f&&c<=o)continue;let p=`${l} samplers`,m=`${a} (maxSamplersPerShaderStage)`,h=`${c} sampled textures`,g=`${o} (maxSampledTexturesPerShaderStage)`,[_,v,y]=f?[p,m,`Sampled textures: ${c} of ${g}`]:[h,g,`Samplers: ${l} of ${m}`],b=Kn(i);throw Error(`[MaterialSystemGpu] ${r.material.constructor.name}'s shader binds ${_} in the ${s} stage, but this device allows ${v}. ${y}. The engine's globals take ${l-d} samplers and ${c-u} sampled textures, and the material's ${b.length} texture slots take ${d} samplers and ${u} sampled textures: ${b.join(`, `)}. Turn off a feature group or remove a texture slot.`)}}var Gu=class{static extension={type:[H.WebGPUSystem],name:`material3d`};batcher=new Iu(this);_destroyed=!1;_renderer;_shaderCache=new Map;constructor(e){this._renderer=e}computeBatchKey(e,t){let n=e._passCache[t];return this._renderer.pipeline.getPipelineKey(e.geometry,n.shader.gpuProgram,n.state,n.topology,n.shader._overrides??Ru)}compilePassShader(e,t){let n=Au({bits:[Nl,Wa,...e],template:t});return Et(n.bits,t),f.from({gpu:n})}compileIsolatedShader(e,t,n){return f.from({gpu:Au({bits:e,template:t}),groups:n})}compileShader(e,t,n,r,i,a=`direct`){let o=[],s=``;(e.includeGlobal??!0)&&(o.push(Nl),s+=`${Nl.name}|`),(e.includeCamera??!0)&&(o.push(Wa),s+=`${Wa.name}|`),o.push(...e.bitsGpu),s+=e.keyGpu;let c=xo(t.geometry.attributes.aPosition.format);Ct(c),o.push(c),s+=`|${c.name}`,t._morph&&(t.geometry.hasMorphNormals?(o.push(Bl),s+=`|morphN`):(o.push(zl),s+=`|morph`)),t.skeleton&&(Ct(Gl),o.push(Gl),s+=`|${Gl.name}`),n.instanceStoreBuffer&&Si(o)&&(s+=`|inst:${n.instanceStoreBuffer.layout.key}`),s+=`|${a}`;let l=this._shaderCache.get(s);if(!l){let i=Au({bits:o,template:e.template,extraPlugins:r,instanceLayout:n.instanceStoreBuffer?.layout,outputLocations:e.outputLocations});Et(i.bits,e.template),Wu(i.gpuLayout,bt(e.template).findIndex(e=>e.name===`batch`),this._renderer.gpu.device.limits,t,i.bits),l={shader:f.from({gpu:i,overrides:e.overrides}),layout:Wn(i.bits)},this._shaderCache.set(s,l)}return i&&(qn(l.layout,t.material),Gn(l.layout,t.material)),l.shader}ensureMaterial(e,t,n){let r=e.material;this._renderer.renderPipes.view3d.materialStoreBuffer.register(r);let i=this.compileShader(this._materialDescriptor(e,n),e,t,zu.direct,!0),a=r._passBit&J.MATERIAL_PASS_MASK,o=r._passes[a],s=o&&o.state||r.state,c=o&&o.topology||r.topology||e.geometry.topology,l=e._passCache[a];return l?(l.shader=i,l.mergedShader=null,l.state=s,l.topology=c,l.lastGeometryUid=-1):e._passCache[a]=new jt(i,s,c),i}ensureMergedShader(e,t,n){let r=e._passCache[e.material._passBit&J.MATERIAL_PASS_MASK];if(r.mergedShader)return r.mergedShader;let i=this._materialDescriptor(e,n);return r.mergedShader=this.compileShader(i,e,t,zu.merged,!0,`merged`),r.mergedShader}_materialDescriptor(e,t){let n=e.geometry,r=e.material,i=r.fog?t._fogBit:null,a=t._toneMappingBit,o=!!n.attributes.aColor&&r.vertexColors,s=Ya(r,a,!!i||o),c=r.getPrimaryDescriptor(t),l=[Nl,Vu,s];n.attributes.aNormal&&l.push(_o),n.attributes.aUV&&l.push(wo(n.attributes.aUV.format)),r.doubleSided&&l.push(Xa),r.flatShading&&l.push(Za);let u=r.textures.normal;u&&u!==ge&&n.attributes.aUV&&l.push(n.attributes.aTangent?So:vo),o&&l.push(To);let d=e.material.lit;e.billboardMode!==`none`&&l.push(go(e.billboardMode,d));let f=!!n.attributes.aTangent;for(let e=0;e<c.bitsGpu.length;e++){let t=c.bitsGpu[e];l.push(f?Na(t):t)}r.alphaMode===`opaque`&&l.push(za),i&&l.push(i),s!==Ja&&a&&l.push(r._skipsToneCurve?Ra:a),d&&l.push(e.receiveShadow&&t._hasShadows?Wl[t.shadowFilter]:yo,Ia(a!==null));let p=nn(l,t.passByBit[r._passBit&J.MATERIAL_PASS_MASK],!!c.template);return Lu.update({bitsGpu:l,template:c.template??Hu,overrides:{HAS_UVS:+!!n.attributes.aUV,...c.overrides},outputLocations:p,includeGlobal:!1})}destroy(){if(!this._destroyed){this._destroyed=!0;for(let{shader:e}of this._shaderCache.values())e.destroy();this._shaderCache=null}}},Ku=new Float32Array(24),qu=4e3;function Ju(e,t,n,r,i){i.lastVisibilityDirtyId!==n._visibilityDirtyId&&(i.lastVisibilityDirtyId=n._visibilityDirtyId,i.direct||t.view.count<4e3?Yu(t,n,null,i):e.dispatch(i.indirectDrawData.drawCallsBuffer,t.gpuData.instanceBuffer.buffer,i.survivors.buffer,n.storeBuffer.buffer,r,Ku,t.commandList.count,t.view.count))}function Yu(e,t,n,r){let i=e.gpuData.instanceBuffer.data,a=r.survivors,o=r.indirectDrawData,s=a.data,c=o.drawCalls,l=e.commandList.count,u=e.view.count,d=t.storeBuffer.visible;n!==null&&t._ensureSpheres();let f=t.storeBuffer.boundingSpheres,p=n!==null,m=p?la(n,t.storeBuffer.data):Ku,h=m[0],g=m[1],_=m[2],v=m[3],y=m[4],b=m[5],x=m[6],S=m[7],C=m[8],w=m[9],T=m[10],E=m[11],D=m[12],O=m[13],k=m[14],A=m[15],j=m[16],M=m[17],N=m[18],ee=m[19],te=m[20],P=m[21],F=m[22],I=m[23],L=!1;for(let e=0;e<l;e++){let t=c[e*5+4],n=e+1<l?c[(e+1)*5+4]:u,r=t;for(let e=t;e<n;e++){let t=i[e];if(d[t]!==0){if(p){let e=t*4,n=f[e+3];if(n>=0){let t=f[e],r=f[e+1],i=f[e+2];if(h*t+g*r+_*i+v<-n||y*t+b*r+x*i+S<-n||C*t+w*r+T*i+E<-n||D*t+O*r+k*i+A<-n||j*t+M*r+N*i+ee<-n||te*t+P*r+F*i+I<-n)continue}}s[r++]=t}}let a=r-t;c[e*5+1]!==a&&(c[e*5+1]=a,L=!0)}L&&r.countsDirtyId++,a.upload(u),r.direct||o.upload(l)}function Xu(e){let{pipe:t,bit:n,bindsMaterial:r,session:i,useBundles:a,sortBatch:o}=e;if(!a)return;let{view3d:s}=i,c=t.renderer.material3d.batcher,l=X(e.camera??s.camera).position;for(let e of s._meshBatches){if(!e.renderData._worldVisible)continue;let t=e.drawLists[n];if(!t)continue;let a=t.view;if(a.count===0||!(o?t.isDrawStale():t.nextBuild(s._updateTick)))continue;o&&o(a,e,l);let u=t.gpuData;u.instanceBuffer.populateIds(a),c.render({renderables:a,globalBindGroup:i.globalBindGroup,commandList:t.commandList,drawData:t.drawData,passBit:n,bindsMaterial:r,batch:e,view3d:s}),u.instanceBuffer.upload(a.count)}}function Zu(e){let{pipe:t,bit:n,cullResults:r,session:i,useBundles:a}=e;if(!a)return;let{view3d:o}=i,s=sa(`forward`),c=t.geometryDataStoreBuffer.buffer,l=(e.camera??o.camera).cullFrustum.planesData;r.removeDetached(o);for(let e of o._meshBatches){if(!e.renderData._worldVisible)continue;let i=e.drawLists[n];if(!i||i.view.count===0)continue;i.claimDrawBuilt();let a=i.view.count<=s,o=r.ensure(e);o.sync(i,a);let u=ra(e.cull,!a);if(u===`off`){Ju(t.renderer.compute3d,i,e,c,o);continue}if(u===`cpu`){Yu(i,e,l,o);continue}let d=la(l,e.storeBuffer.data);t.renderer.compute3d.dispatch(o.indirectDrawData.drawCallsBuffer,i.gpuData.instanceBuffer.buffer,o.survivors.buffer,e.storeBuffer.buffer,c,d,i.commandList.count,i.view.count)}}function Qu(e){let{pipe:t,bit:n,bindsMaterial:r,cullResults:i,session:a,useBundles:o,sortBatch:s}=e,{view3d:c}=a,l=t.renderer.encoder,u=t.renderer.material3d.batcher,d=t.renderer.gc.now,f=e.camera??c.camera,p=X(f),m=f.cullFrustum.planesData,h=t.geometryDataStoreBuffer.buffer,g=sa(`forward`);o||i.removeDetached(c);let _=0;for(let e of c._meshBatches){if(!e.renderData._worldVisible)continue;let f=e.drawLists[n];if(!f)continue;let v=f.view;if(v.count===0){if(f.claimDrawEmpty(),o){let t=i.get(e);t&&(t.bundle=null,t.claimBundleRecorded(f,p.bindGroup))}continue}let y=i.ensure(e);if(o&&y.direct&&e.cull!==`off`)y.bundle=null,$u(a,e,y),f.claimDrawBuilt(),f.commandList.replayDirect(l,y.indirectDrawData,p);else{if(o){let r=y.bundle;r&&!y.isBundleStale(f,p.bindGroup)&&l.isBundleValid(r)||($u(a,e,y),l.beginBundle(`view3d pass ${n} batch ${e.uid}`),y.direct?f.commandList.replayDirect(l,y.indirectDrawData,p):f.commandList.replay(l,t.renderer.buffer,y.indirectDrawData,p,0,f.commandList.bodyCount),y.bundle=l.endBundle(),y.claimBundleRecorded(f,p.bindGroup))}else{let i=!0;s?(s(v,e,p.position),i=f.isDrawStale()||f.isOrderStale()):f.nextBuild(c._updateTick,!0);let o=f.gpuData;i&&(o.instanceBuffer.populateIds(v),u.render({renderables:v,globalBindGroup:a.globalBindGroup,commandList:f.commandList,drawData:f.drawData,passBit:n,bindsMaterial:r,batch:e,view3d:c}),o.instanceBuffer.upload(v.count));let l=v.count<=g;y.sync(f,l),$u(a,e,y);let d=ra(e.cull,!s&&!l);if(d===`gpu`){let n=la(m,e.storeBuffer.data);t.renderer.compute3d.dispatch(y.indirectDrawData.drawCallsBuffer,o.instanceBuffer.buffer,y.survivors.buffer,e.storeBuffer.buffer,h,n,f.commandList.count,f.view.count)}else Yu(f,e,d===`cpu`?m:null,y)}if(f.claimDrawBuilt(),o){let n=f.commandList;n.touch(d),ed[_++]=y.bundle,!y.direct&&n.count>n.bodyCount&&($u(a,e,y),n.replay(l,t.renderer.buffer,y.indirectDrawData,p,n.bodyCount))}else y.direct?f.commandList.replayDirect(l,y.indirectDrawData,p):f.commandList.replay(l,t.renderer.buffer,y.indirectDrawData,p)}}_>0&&(l.executeBundle(ed),ed.length=0)}function $u(e,t,n){e.globalBindGroup.setResource(t.storeBuffer.bufferResource,`uRenderableStorage`),e.globalBindGroup.setResource(n.survivors.bufferResource,`uRenderableInstanceStorage`),e.globalBindGroup.setResource(t.instanceStoreBuffer?.bufferResource??Ml,`uInstanceStorage`)}var ed=[];j.register({clear:()=>{ed.length=0}});var td={name:`shadowGlobal`,structs:{Renderable:rt,RenderableInstance:at,BoneMatrix:ot,GeometryData:it},bindings:{global:{uRenderableStorage:{type:`storage<Renderable>`,visibility:`vertex`},uRenderableInstanceStorage:{type:`storage<RenderableInstance>`,visibility:`vertex`},uBonePitStorage:{type:`storage<BoneMatrix>`,visibility:`vertex`},uMorphStorage:{type:`storage<f32>`,visibility:`vertex`},uGeometryStorage:{type:`storage<GeometryData>`,visibility:`vertex`}}}},nd=class{bufferResource;_buffer;data;constructor(e,t=128){this.data=new Uint32Array(t),this._buffer=new Y({data:this.data,usage:U.STORAGE|U.COPY_DST|U.COPY_SRC,label:e,shrinkToFit:!1}),this.bufferResource=new ce({buffer:this._buffer})}get buffer(){return this._buffer}ensureSize(e){return this.data.length<e&&(this.data=new Uint32Array(Math.ceil(e*1.5)),this._buffer.data=this.data),this.data}populateIds(e){let t=e.count,n=this.ensureSize(t),r=e.indices,i=e.items;for(let e=0;e<t;e++)n[e]=i[r[e]]._storeIndex}upload(e,t=0){this._buffer.update((e-t)*4,t*4)}unload(){this._buffer?.unload()}destroy(){this._buffer&&(this.bufferResource.destroy(!1),this._buffer.destroy(),this._buffer=null,this.bufferResource=null,this.data=null)}},rd=class{drawCalls;constructor(e=128){this.drawCalls=new Uint32Array(e*5)}ensureCapacity(e){let t=e*5;if(this.drawCalls.length<t){let t=new Uint32Array(Math.ceil(e*1.5)*5);t.set(this.drawCalls),this.drawCalls=t}return this.drawCalls}destroy(){this.drawCalls=null}},id=class extends rd{drawCallsBuffer;constructor(e=`DrawCalls`,t=128){super(t),this.drawCallsBuffer=new Y({data:this.drawCalls,usage:U.INDIRECT|U.STORAGE|U.COPY_DST|U.COPY_SRC,label:e,shrinkToFit:!1})}ensureCapacity(e){let t=this.drawCalls,n=super.ensureCapacity(e);return n!==t&&(this.drawCallsBuffer.data=n),n}upload(e){this.drawCallsBuffer.update(e*5*4)}copyCommandsFrom(e,t){this.ensureCapacity(t).set(e.drawCalls.subarray(0,t*5)),this.upload(t)}unload(){this.drawCallsBuffer?.unload()}destroy(){this.drawCallsBuffer&&(this.drawCallsBuffer.destroy(),this.drawCallsBuffer=null,super.destroy())}},ad=class{survivors=new nd(`survivors`);indirectDrawData=new id(`survivorDrawCalls`);bundle=null;direct=!1;countsDirtyId=0;lastBundleCountsDirtyId=-1;lastCommandListDirtyId=-1;lastRangesDirtyId=-1;lastBundleDirtyId=-1;lastCameraBindGroup=null;lastVisibilityDirtyId=-1;sync(e,t){this.direct!==t&&(this.direct=t,this.bundle=null,this.lastVisibilityDirtyId=-1);let n=e.commandList.dirtyId,r=e.rangesDirtyId;if(this.lastCommandListDirtyId===n&&this.lastRangesDirtyId===r)return!1;let i=this.lastCommandListDirtyId===n,a=this.indirectDrawData.drawCalls,o=this.survivors.data;return this.indirectDrawData.copyCommandsFrom(e.drawData,e.commandList.count),this.survivors.ensureSize(e.view.count),(!i||this.direct||a!==this.indirectDrawData.drawCalls||o!==this.survivors.data)&&(this.bundle=null),this.lastCommandListDirtyId=n,this.lastRangesDirtyId=r,this.lastVisibilityDirtyId=-1,!0}isBundleStale(e,t){return this.lastBundleDirtyId!==e.gpuData.bundleDirtyId||this.lastCameraBindGroup!==t||this.direct&&this.lastBundleCountsDirtyId!==this.countsDirtyId}claimBundleRecorded(e,t){this.lastBundleDirtyId=e.gpuData.bundleDirtyId,this.lastCameraBindGroup=t,this.lastBundleCountsDirtyId=this.countsDirtyId}unload(){this.bundle=null,this.lastCommandListDirtyId=-1,this.lastRangesDirtyId=-1,this.lastBundleDirtyId=-1,this.lastCameraBindGroup=null,this.lastBundleCountsDirtyId=-1,this.lastVisibilityDirtyId=-1,this.survivors.unload(),this.indirectDrawData.unload()}reset(){this.unload()}destroy(){this.bundle=null,this.survivors.destroy(),this.indirectDrawData.destroy()}},od=class{_byBatch=Object.create(null);_lastMeshBatchesDirtyId=-1;ensure(e,t=0){let r=this._byBatch[e.uid]??=[];return r[t]??=n.get(ad)}get(e,t=0){return this._byBatch[e.uid]?.[t]}remove(e,t){let r=this._byBatch[e.uid],i=r?.[t];if(r&&i)for(n.return(i),r[t]=void 0;r.length>0&&!r[r.length-1];)r.pop()}removeDetached(e){let t=e._meshBatchesDirtyId;if(this._lastMeshBatchesDirtyId===t)return;this._lastMeshBatchesDirtyId=t;let r=e._meshBatches;for(let e in this._byBatch){let t=+e,i=!1;for(let e=0;e<r.length;e++)if(r[e].uid===t){i=!0;break}if(!i){for(let e of this._byBatch[t])e&&n.return(e);delete this._byBatch[t]}}}unload(){for(let e in this._byBatch)for(let t of this._byBatch[e])t?.unload()}release(){for(let e in this._byBatch){for(let t of this._byBatch[e])t&&n.return(t);delete this._byBatch[e]}this._lastMeshBatchesDirtyId=-1}},sd={bindGroups:[{name:`global`,ubo:!0},`camera`,`local`],gpu:`

{{header}}
{{vertexHeader}}

@vertex
fn mainVertex(
  input: VertexInput,
  @builtin(instance_index) ii: u32,
  @builtin(vertex_index) vid: u32
) -> VertexOutput {
  var output: VertexOutput;

  var position: vec4<f32>;

  let renderable = uRenderableStorage[uRenderableInstanceStorage[ii].id];
  let batchWorldMatrix = uRenderableStorage[0].transform;

  var normal = vec3<f32>(0.0);
  var tangent = vec3<f32>(0.0);

  {{vertexInput}}

  let worldPosition = batchWorldMatrix * renderable.transform * position;
  let clipPosition = camera.uViewProjectionMatrix * worldPosition;

  output.position = clipPosition;

  {{vertexEnd}}

  return output;
}

@fragment
fn mainFragment(input: FragmentInput){
}
`},cd=class extends cs{_bundleRun=[];constructor(e){let t=Jn();t.depthTest=!0,t.depthMask=!0,t.culling=!0,t.clockwiseFrontFace=!1,t.blend=!1,super({renderer:e.renderer,name:`shadow`,description:`Renders shadow-casting scene geometry into each light shadow map.`,bit:J.SHADOW,shadowMapHandle:e.shadowMapHandle,descriptor:{shaderDescriptor:{bitsGpu:[td],template:sd,includeGlobal:!1},state:t}})}_applyZRangeFix=!0;prepare(e){let{view3d:t,lights:n}=e;this._bindShadowSource(t,this.renderTarget.depthStencilTexture);let r=this.pipe.renderer.material3d.batcher,i=this.pipe.renderer.compute3d,a=this.pipe.geometryDataStoreBuffer.buffer;for(let n of t._meshBatches){if(!n.renderData._worldVisible)continue;let i=n.drawLists[this.bit];if(!i)continue;let a=i.gpuData,o=i.view;o.count===0?i.claimDrawEmpty():i.nextBuild(t._updateTick)&&(i.claimDrawBuilt(),a.instanceBuffer.populateIds(o),r.render({renderables:o,globalBindGroup:e.globalBindGroup,commandList:i.commandList,drawData:i.drawData,passBit:this.bit,bindsMaterial:!1,batch:n,view3d:t}),a.instanceBuffer.upload(o.count))}for(let e=0;e<n.length;e++){let r=n[e],o=r._gpuShadowData;if(!o||(o.cullResults?.removeDetached(t),!Ye(r)))continue;let s=$e(r),c=o.cascades,l=o.cullResults??=new od,u=sa(`shadow`);for(let e=0;e<s;e++){let n=c?.[e];if(!n||!n.needsRender)continue;let r=n.cameraData.frustum;for(let n of t._meshBatches){if(!n.renderData._worldVisible)continue;let t=n.drawLists[this.bit];if(!t||t.view.count===0)continue;if(e===0)for(let e=s;e<4;e++)l.remove(n,e);let o=t.view.count<=u,c=l.ensure(n,e);c.sync(t,o);let d=ra(n.cull,!o);if(d===`off`)Ju(i,t,n,a,c);else if(d===`cpu`)Yu(t,n,r.planesData,c);else{let e=la(r.planesData,n.storeBuffer.data);i.dispatch(c.indirectDrawData.drawCallsBuffer,t.gpuData.instanceBuffer.buffer,c.survivors.buffer,n.storeBuffer.buffer,a,e,t.commandList.count,t.view.count)}}}}}render(e){let{view3d:t,lights:n}=e,r=this.pipe.renderer,i=r.encoder,a=r.pipeline;a.setColorMask(0);for(let a of n){if(!Ye(a))continue;let n=this.getShadowGPUData(a).cullResults;if(!n)continue;let o=$e(a);for(let s=0;s<o;s++){let o=this._cascadeSlot(a,s);if(!o.needsRender)continue;let c=a._shadowDataIndex+s,l=o.cameraData.bindGroup;r.renderTarget.bind({target:this.renderTarget,clear:!0,layer:c}),r.ubo.updateUniformGroup(o.cameraData.uniformGroup),o.cameraData.uniformGroup.buffer.autoGarbageCollect=!1;for(let a of t._meshBatches){if(!a.renderData._worldVisible)continue;let t=a.drawLists[this.bit];if(!t||t.view.count===0)continue;let c=n.get(a,s);if(!c)continue;if(c.direct&&a.cull!==`off`){c.bundle=null,e.globalBindGroup.setResource(a.storeBuffer.bufferResource,`uRenderableStorage`),e.globalBindGroup.setResource(c.survivors.bufferResource,`uRenderableInstanceStorage`),t.commandList.replayDirect(i,c.indirectDrawData,o.cameraData);continue}let u=c.bundle;if(!u||c.isBundleStale(t,l)||!i.isBundleValid(u)){let{globalBindGroup:n}=e;n.setResource(a.storeBuffer.bufferResource,`uRenderableStorage`),n.setResource(c.survivors.bufferResource,`uRenderableInstanceStorage`),i.beginBundle(`shadow cascade ${s} batch ${a.uid}`),c.direct?t.commandList.replayDirect(i,c.indirectDrawData,o.cameraData):t.commandList.replay(i,r.buffer,c.indirectDrawData,o.cameraData,0,t.commandList.bodyCount),c.bundle=i.endBundle(),c.claimBundleRecorded(t,l)}let d=t.commandList;d.touch(r.gc.now),this._bundleRun.push(c.bundle),!c.direct&&d.count>d.bodyCount&&(e.globalBindGroup.setResource(a.storeBuffer.bufferResource,`uRenderableStorage`),e.globalBindGroup.setResource(c.survivors.bufferResource,`uRenderableInstanceStorage`),d.replay(i,r.buffer,c.indirectDrawData,o.cameraData,d.bodyCount))}this._bundleRun.length>0&&(i.executeBundle(this._bundleRun),this._bundleRun.length=0)}this._completeShadowUpdate(a)}a.setColorMask(15),e.activeTarget=null}},ld=0xcccccc,ud=new B,dd=new A,fd={x:0,y:0},pd=class{static extension={type:[H.WebGPUPipes],name:`view3d`};renderer;_brdfLutTexture;_iblEnvironmentMap=new Map;_onEnvironmentDestroy=e=>{this._iblEnvironmentMap.get(e)?.source.unload(),this._iblEnvironmentMap.delete(e)};_viewport=new A;_sortForwardByDistance=(e,t,n)=>{Ws(e,t.storeBuffer.data,n)};_forwardOptions={pipe:this,bit:0,bindsMaterial:!1,cullResults:null,camera:null,session:null,useBundles:!1,sortBatch:void 0};materialStoreBuffer;_morphStoreBuffer=new Ds;geometryDataStoreBuffer=new bs;atlasPool=cc.from({rebaseIndices:!1});_managedViews;_destroyed=!1;_colorOutputDraw=null;constructor(e){this.renderer=e,this._managedViews=new qs(this.renderer),this.renderer.runners.contextChange.add(this)}contextChange(e){if(!e.device.features.has(`indirect-first-instance`))throw Error(`@pixi/3d requires the WebGPU 'indirect-first-instance' feature (used by the batched indirect draw path).`);this.materialStoreBuffer??=new Ts({alignment:this.renderer.limits.minUniformBufferOffsetAlignment,rendererType:this.renderer.type})}createShadowPass(e){return new cd({renderer:this.renderer,shadowMapHandle:e.shadowMapHandle})}renderForward(e,t){Qu(this._fillForwardOptions(e,t,e.sort===`distance`)),this._releaseForwardOptions()}prepareForward(e,t){if(!Us(e))return;let n=this._fillForwardOptions(e,t,!1);Xu(n),Zu(n),this._releaseForwardOptions()}_fillForwardOptions(e,t,n){let r=this._forwardOptions;return r.useBundles=Us(e),r.bit=e.bit,r.bindsMaterial=e.bindsMaterial,r.cullResults=e.cullResults,r.camera=e.camera,r.session=t,r.sortBatch=n?this._sortForwardByDistance:void 0,r}_releaseForwardOptions(){this._forwardOptions.cullResults=null,this._forwardOptions.camera=null,this._forwardOptions.session=null}renderGeometry(e,t,n){this.renderer.encoder.draw({geometry:e,shader:t,state:n})}setViewport(e){this.renderer.encoder.setViewport(e)}_depthClearShader=null;_depthClearState=null;clearDepth(e){this._depthClearShader||this._buildDepthClear();let{encoder:t,pipeline:n}=this.renderer;n.setColorMask(0),t.draw({geometry:fs(),shader:this._depthClearShader,state:this._depthClearState}),n.setColorMask(15)}_buildDepthClear(){let e=new L;e.depthTest=!1,e.depthMask=!0,e.culling=!1,e.blend=!1,this._depthClearState=e,this._depthClearShader=f.from({gpu:{vertex:{entryPoint:`mainVertex`,source:`
            struct VertexOutput { @builtin(position) position: vec4<f32> };

            @vertex
            fn mainVertex(@location(0) aPosition: vec2<f32>) -> VertexOutput {
              var output: VertexOutput;
              output.position = vec4<f32>(aPosition, 1.0, 1.0);
              return output;
            }
          `},fragment:{entryPoint:`mainFragment`,source:`
            @fragment
            fn mainFragment() -> @location(0) vec4<f32> {
              return vec4<f32>(0.0, 0.0, 0.0, 1.0);
            }
          `}}})}copyColor(e,t,n){let{target:r,viewport:i}=e;if(!r.colorTexture)return;this.renderer.renderTarget.finishRenderPass();let a=t.frame,o=t.source.resolution;fd.x=Math.round(a.x*o),fd.y=Math.round(a.y*o),this.renderer.renderTarget.copyToTexture(r,t,dd.copyFrom(i),dd,fd),n.activeTarget=null}outputColor(e,t,n,r){e.target.colorTexture&&(this.renderer.renderTarget.finishRenderPass(),(this._colorOutputDraw??=new Hs(this.renderer)).draw(this,e,t,r),n.activeTarget=null)}generateMips(e,t){let n=t.view3d._graph.getTexture(e,t).source;this.renderer.renderTarget.finishRenderPass(),t.activeTarget=null,this.renderer.mipChain3d.generate(n)}resolveColor(){}copyDepth(e,t,n){let{target:r,viewport:i}=e;r.depthStencilTexture&&(this.renderer.renderTarget.finishRenderPass(),fd.x=0,fd.y=0,this.renderer.renderTarget.copyDepthTexture(r,t,dd.copyFrom(i),dd,fd),n.activeTarget=null)}validateRenderable(){return!1}addRenderable(e,t){this.renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(){}execute(e){if(!e.isRenderable)return;let t=Pl(e,this.renderer),n=this.renderer.renderTarget.renderTarget;e._ensureInitialized(this.renderer,t,n.colorTexture.source.resolution),this._managedViews.track(e);let r=e.environment;r&&(this._brdfLutTexture||=Ms({renderer:this.renderer}),t.globalBindGroup.setResource(this._brdfLutTexture.source,`uBrdfLutTexture`));let i=this._prefilteredEnvironment(r);t.globalBindGroup.getResource(`uEnvironmentTexture`)!==i&&(t.globalBindGroup.setResource(i,`uEnvironmentTexture`),e._invalidateBundleCaches());let a=e.lights;if(e._meshSlots.count===0&&e._meshBatches.length===1)return;let o={view3d:e,lights:a,defaultTarget:n,defaultFrontFaceInverted:!1,activeTarget:null,needsDepthClear:!0,viewport:this._viewport,activeViewport:this._viewport,globalBindGroup:t.globalBindGroup,renderer:this.renderer};vl(e,this,o)&&(t.globalBindGroup.setResource(this.materialStoreBuffer.texture.source,`uMaterialStorage`),t.globalBindGroup.setResource(e._bonePit.bufferResource,`uBonePitStorage`),t.globalBindGroup.setResource(this._morphStoreBuffer.bufferResource,`uMorphStorage`),t.globalBindGroup.setResource(this.geometryDataStoreBuffer.bufferResource,`uGeometryStorage`),this.materialStoreBuffer.update(),this.geometryDataStoreBuffer.update(),this.atlasPool.update(),As(this.atlasPool,this.materialStoreBuffer,t,this._morphStoreBuffer,this.geometryDataStoreBuffer)&&e._invalidateDrawCaches(),this.prepareView(o),e._graph.run(o))}destroy(){if(!this._destroyed){this._destroyed=!0,this._managedViews.destroy(),this._colorOutputDraw?.destroy(),this._colorOutputDraw=null,this._brdfLutTexture?.destroy(!0),this._brdfLutTexture=void 0;for(let[e,t]of this._iblEnvironmentMap)e.off(`destroy`,this._onEnvironmentDestroy),t.destroy(!0);this._iblEnvironmentMap=null,this.renderer.runners.contextChange.remove(this),this.materialStoreBuffer.destroy(),this.materialStoreBuffer=null,this._morphStoreBuffer.destroy(),this.geometryDataStoreBuffer.destroy(),this._depthClearShader?.destroy(),this._depthClearShader=null,this._depthClearState=null}}_prefilteredEnvironment(e){if(!(e instanceof F)||e.source.destroyed)return ve.source;let t=this._iblEnvironmentMap.get(e.source);return t||(t=vs({renderer:this.renderer,sourceTexture:e}),this._iblEnvironmentMap.set(e.source,t),e.source.once(`destroy`,this._onEnvironmentDestroy)),t.source}prepareView(e){let{view3d:t,lights:n}=e;this.renderer.lighting3d.update(t,n),this._updateGlobalUniforms(t)}_updateGlobalUniforms(e){let{fog:t}=e,n=Pl(e,this.renderer).globalUniformGroup,r=n.uniforms;if(r.uTime=performance.now()/1e3,r.uExposure=e.exposure,r.uDisplayExposure=e.exposure**(1/2.2),t){ud.setValue(t.color??ld),tr(r.uFogColor,0,ud,e.exposure);let n=r.uFogParams;n[0]=t.near||0,n[1]=t.far||99999999,n[2]=t.density||0}n.update(),this.renderer.ubo.updateUniformGroup(n)}},md=e({ComputeSystemGpu:()=>jl,GPU_VISIBILITY_MIN:()=>qu,LightingSystemGpu:()=>Fl,MaterialSystemGpu:()=>Gu,MipChainSystemGpu:()=>Ll,ShadowRenderPassGpu:()=>cd,View3DPipeGpu:()=>pd,buildWgslBindingMap:()=>su,collectBindings:()=>ou,compileWgslSource:()=>Au,computeForwardBatchesGpu:()=>Zu,createTexturesPluginGpu:()=>Pu,emitBindingsWgsl:()=>cu,generateWgslStructAccessor:()=>ql,getGlobalGpuData:()=>Pl,globalBitGpu:()=>Nl,instanceAccessPlugin:()=>Yl,materialTextureAccessPlugin:()=>Mu,morphTargetBitGpu:()=>zl,morphTargetNormalBitGpu:()=>Bl,prefixSlotName:()=>mu,prepareForwardBatchesGpu:()=>Xu,produceCpuCompaction:()=>Yu,produceVisibilityCompaction:()=>Ju,renderForwardBatchesGpu:()=>Qu,shadowBitsGpu:()=>Wl,shadowGlobalBitGpu:()=>td,skinningBitGpu:()=>Gl,wgslAttributesPlugin:()=>tu,wgslBindingsPlugin:()=>lu,wgslFragmentOutputsPlugin:()=>fu,wgslHeadersPlugin:()=>gu,wgslInterStagePlugin:()=>Su,wgslOverridesPlugin:()=>Cu,wgslStageSlotsPlugin:()=>Du});me.add(jl,Fl,Ll,Gu,pd);var hd=e({MeshoptDecoder:()=>gd}),gd=(function(){var e=`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`,t=`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`,n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var i=WebAssembly.validate(n)?s(t):s(e),a,o=WebAssembly.instantiate(i,{}).then(function(e){a=e.instance,a.exports.__wasm_call_ctors()});function s(e){for(var t=new Uint8Array(e.length),n=0;n<e.length;++n){var i=e.charCodeAt(n);t[n]=i>96?i-97:i>64?i-39:i+4}for(var a=0,n=0;n<e.length;++n)t[a++]=t[n]<60?r[t[n]]:(t[n]-60)*64+t[++n];return t.buffer.slice(0,a)}function c(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var l={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},u={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},d=[],f=0;function p(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function m(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(i)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+g.name+`;`+c.toString()+g.toString(),n=new Blob([t],{type:`text/javascript`}),r=URL.createObjectURL(n),a=d.length;a<e;++a)d[a]=p(r);for(var a=e;a<d.length;++a)d[a].object.postMessage({});d.length=e,URL.revokeObjectURL(r)}function h(e,t,n,r,i){for(var a=d[0],o=1;o<d.length;++o)d[o].pending<a.pending&&(a=d[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++f;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function g(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);c(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:o,supported:!0,useWorkers:function(e){m(e)},decodeVertexBuffer:function(e,t,n,r,i){c(a,a.exports.meshopt_decodeVertexBuffer,e,t,n,r,a.exports[l[i]])},decodeIndexBuffer:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexBuffer,e,t,n,r)},decodeIndexSequence:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexSequence,e,t,n,r)},decodeGltfBuffer:function(e,t,n,r,i,o){c(a,a.exports[u[i]],e,t,n,r,a.exports[l[o]])},decodeGltfBufferAsync:function(e,t,n,r,i){return d.length>0?h(e,t,n,u[r],l[i]):o.then(function(){var o=new Uint8Array(e*t);return c(a,a.exports[u[r]],o,e,t,n,a.exports[l[i]]),o})}}})(),_d=class{label;tracks;duration=0;constructor(e){this.label=e.label,this.tracks=e.tracks||[],this.duration=e.duration??this._getDuration()}_getDuration(){let e=0;for(let t=0;t<this.tracks.length;t++){let n=this.tracks[t],r=n.times[n.times.length-1];r>e&&(e=r)}return e}},vd=class e extends _{static defaultOptions={topology:`triangle-list`,shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return e._empty??=(()=>{let t=new e({attributes:{}});return t.destroy=re,t})()}bounds3D;boundsSphere;get vertexCount(){return tc(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new on(`_geometryMeshIndex`);_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,t=Object.keys(e).sort(),n=``;for(let r=0;r<t.length;r++){let i=t[r],a=e[i];a.instance||(n+=`${i}:${a.format}|`)}return this._attributeKey=n,n}constructor(t){t={...e.defaultOptions,...t};let{positions:n,uvs:r,normals:a,tangents:o,joints:s,weights:c,colors:l,colors1:u}=t,d=t.shrinkBuffersToFit,f={};if(t.attributes)f=t.attributes;else if(t.interleave)f=ec(t,d);else{let e=(e,t,n,r,a)=>{let o=Ys(e,t,n,r,a);if(!o)return;let s=new i({data:o.data,label:`attribute-mesh-${t.toLowerCase().substring(1)}`,shrinkToFit:d,usage:U.VERTEX|U.COPY_DST});f[t]={buffer:s,format:o.format,stride:o.size*o.data.BYTES_PER_ELEMENT,offset:0}};e(n,`aPosition`,3),e(r,`aUV`,2),e(a,`aNormal`,3,`norm`,t.quantizeNormals??!0),e(o,`aTangent`,4,`norm`,t.quantizeTangents??!0),e(s,`aJoints`,4,`int`),e(c,`aWeights`,4,`norm`),e(l,`aColor`,4,`norm`),e(u,`aColor1`,4,`norm`)}if(super({attributes:f,indexBuffer:t.indices instanceof i?t.indices:nc(t.indices,f,d),indexCount:t.indexCount,topology:t.topology}),this._morphTargets=t.morphTargets??null,this.morphTargetCount=t.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&t.morphTargets.every(e=>!!e.normals),this.dynamic=t.dynamic??!1,t.bounds3D)this.bounds3D=t.bounds3D;else if(n){let{data:e,format:t}=Js(n);if(t&&!t.startsWith(`float32`))throw Error(`[Geometry3D] ${t} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=Qs(e)}else this.bounds3D=new q;this.boundsSphere=new qo().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let t=this.buffers;for(let e=0;e<t.length;e++)t[e].unload();if(super.unload(),e===null&&!this.dynamic)return;let n=this._meshes.items;for(let e=0;e<n.length;e++)n[e]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function yd(e){return e.geometry instanceof vd}function bd(e,t){return t===null?null:typeof t==`string`?t===`box`?yd(e)?e.geometry.bounds3D:Uc(e,new q,!1):t===`geometry`?yd(e)?e.geometry:(V(`hitVolume: 'geometry' requires a Mesh3D — plain Container3D has no geometry; ignoring hitVolume`),null):(V(`hitVolume: unsupported string '${String(t)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):t instanceof q?t:t instanceof qo?t.radius<0?(V(`hitVolume: Sphere has a negative radius (empty) — ignoring hitVolume. Did you omit the radius argument?`),null):t:t instanceof vd||typeof t.raycast==`function`&&typeof t.boundingRadiusSq==`number`?t:(V(`hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume`),null)}var xd=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(e){this.weights=e}},Sd=new qo,Cd=class e extends Q{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:`none`};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(t={}){let{geometry:n=vd.EMPTY,material:r=ar.EMPTY,skeleton:i,castShadow:a,receiveShadow:o,billboardMode:s,weights:c,hitVolume:l,width:u,height:d,depth:f,parent:p,...m}={...e.defaultOptions,...O(t)};super({label:`Mesh3D`,...m}),this._geometry=n,this._material=r,this._updatePlaceholderMask(),this.skeleton=i,a&&(this._enabledPassBits=J.SHADOW),this.receiveShadow=o,this._billboardMode=s,n.morphTargetCount>0&&(this._morph=new xd(c??new Float32Array(n.morphTargetCount))),l!==void 0&&(this.hitVolume=l),u!==void 0&&(this.width=u),d!==void 0&&(this.height=d),f!==void 0&&(this.depth=f),p?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput==`string`&&(this._hitVolumeResolved=bd(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let t=this._geometry.morphTargetCount,n=t>0?new xd(new Float32Array(t)):void 0;this._morph=n;let r=this._view3d;r&&(e&&!n?r._morphedMeshes.remove(this):!e&&n&&r._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===vd.EMPTY||this._material===ar.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){!this.didRenderableUpdate&&this._view3d&&(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&J.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(J.SHADOW):this._disablePassBit(J.SHADOW)}enablePass(e){this._enablePassBit(mt.getOrAllocate(e))}disablePass(e){let t=mt.get(e);t!==void 0&&this._disablePassBit(t)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,t=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(J.TRANSPARENT|J.TRANSMISSION)?t&~J.SHADOW:t}get boundingSphere(){let e=this._worldBoundsSphere||=new qo;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let t=this._geometry;t.dynamic?e.makeEmpty():this._morph&&t._morphBoundsExpansion>0?(Sd.copyFrom(t.boundsSphere),Sd.radius+=t._morphBoundsExpansion,Sd.applyMatrix4(this.worldTransform,e)):t.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let t=this._view3d._sceneBatch.storeBuffer,n=this.worldTransform;if(t.writeWorldTransform(e,n.elements64),t.writesSpheres){let r=this._geometry;t.writeBoundingSphere(e,n.elements,0,r,this._morph?r._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,an(e,`geometry`)&&this._destroyGeometry(),an(e,`material`)&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}},wd=class e{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(t,n){this.player=t,this.animation=n,this._trackIndices=new Int32Array(n.tracks.length);for(let t=0;t<n.tracks.length;t++)n.tracks[t].valueSize>e._scratchBuffer.length&&(e._scratchBuffer=new Float32Array(n.tracks[t].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed||(this._playing=!0,this.player._activate(this)),this}stop(){return this._playing&&(this._playing=!1,this.player._deactivate()),this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed||(this.stop(),this.time=e,this._applyPose()),this}_update(t){if(!this._playing)return;let n=this.animation.duration,r=this.time+t*this.animationSpeed;(r>=n||r<0)&&(this.loop?n>0?(r%=n,r<0&&(r+=n),this._looped=!0):r=0:(r=r<0?0:n,this._completed=!0,this.stop())),this.time=r;let i=this.weight;if(i===0)return;let a=e._scratchBuffer,o=this.animation.tracks,s=this._accumulators,c=this._trackIndices;if(s.length!==0)for(let e=0;e<o.length;e++){let t=o[e],n=s[e];if(!n)continue;let r=c[e];if(!n.dirty)c[e]=t.evaluate(this.time,r,n.values),n.weight=i,n.dirty=!0;else{c[e]=t.evaluate(this.time,r,a);let o=n.weight+i;o>0&&t.blendInto(n.values,a,i/o),n.weight=o}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,t=this._accumulators,n=this._trackIndices;for(let r=0;r<e.length;r++){let i=t[r];n[r]=e[r].evaluate(this.time,n[r],i.values),i.binding.apply(i.values)}}},Td=class{},Ed=class extends Td{_target;constructor(e){super(),this._target=e}apply(e){let t=this._target,n=e.length;for(let r=0;r<n;r++)t[r]=e[r]}},Dd=class extends Td{_target;_key;constructor(e,t){super(),this._target=e,this._key=t}apply(e){this._target[this._key]=e[0]}},Od=class extends Td{_target;constructor(e){super(),this._target=e}apply(e){let t=e[0],n=e[1],r=e[2],i=e[3],a=t*t+n*n+r*r+i*i;if(a===0){this._target.set(0,0,0,1);return}let o=1/Math.sqrt(a);this._target.set(t*o,n*o,r*o,i*o)}},kd=class extends Td{_skel;_offset3;constructor(e,t){super(),this._skel=e,this._offset3=t}apply(e){let t=this._offset3,n=this._skel.localPosition;n[t]=e[0],n[t+1]=e[1],n[t+2]=e[2],this._skel.dirty=!0}},Ad=class extends Td{_skel;_offset4;constructor(e,t){super(),this._skel=e,this._offset4=t}apply(e){let t=this._offset4,n=this._skel.localRotation,r=e[0],i=e[1],a=e[2],o=e[3],s=r*r+i*i+a*a+o*o,c=s>0?1/Math.sqrt(s):0;n[t]=r*c,n[t+1]=i*c,n[t+2]=a*c,n[t+3]=c===0?1:o*c,this._skel.dirty=!0}},jd=class extends Td{_skel;_offset3;constructor(e,t){super(),this._skel=e,this._offset3=t}apply(e){let t=this._offset3,n=this._skel.localScale;n[t]=e[0],n[t+1]=e[1],n[t+2]=e[2],this._skel.dirty=!0}},Md=class extends Td{_target;constructor(e){super(),this._target=e}apply(e){this._target.set(e[0],e[1],e[2])}},Nd=class extends Td{apply(){}};function Pd(e){if(e.skeleton&&e.boneIndex!==void 0&&e.boneIndex!==-1){let t=e.boneIndex;switch(e.channel){case`position`:return new kd(e.skeleton,t*3);case`quaternion`:return new Ad(e.skeleton,t*4);case`scale`:return new jd(e.skeleton,t*3)}}let t=e.target;if(!t)return new Nd;let n=e.channel,r=t[n];return r instanceof G||r instanceof Bc?new Md(r):r instanceof Nc||r instanceof Rc?new Od(r):typeof r==`number`?new Dd(t,n):Fd(r)?new Ed(r):new Nd}function Fd(e){return Array.isArray(e)||e instanceof Float32Array||e instanceof Float64Array}var Id=class{binding;values;weight=0;dirty=!1;constructor(e,t){this.binding=e,this.values=new Float32Array(t)}},Ld=class e{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(t){let{target:n,animations:r,nodeMap:i,autoUpdate:a,autoPlay:o}={...e.defaultOptions,...O(t)};this.target=n,this._nodeMap=i,this._autoUpdate=a,r&&this.addAnimations(r);let s=o===!0?this.animationLabels[0]:o;typeof s==`string`&&this.play(s)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(e=>this._animations.set(e.label,e)):Object.entries(e).forEach(([e,t])=>this._animations.set(e,t)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,t=this._updating;this._updating=!0;for(let t=0;t<e.length;t++)e[t].stop();this._updating=t,t||this._removeStopped()}get playing(){let e=this._states;for(let t=0;t<e.length;t++)if(e[t].playing)return!0;return!1}getState(e){if(typeof e==`string`){let t=this._animations.get(e);if(!t)throw Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=t}let t=this._stateCache.get(e);return t||(t=new wd(this,e),this._stateCache.set(e,t)),t}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let t=e.animation.tracks;for(let n=0;n<t.length;n++)e._accumulators[n]=this._getAccumulator(t[n])}_deactivate(){this._updating||this._removeStopped()}update(e){let t=e?e.deltaMS/1e3:1/60,n=this._states,r=n.length;this._updating=!0;for(let e=0;e<r;e++)n[e]._update(t);let i=this._accumulatorList,a=i.length;for(let e=0;e<a;e++){let t=i[e];t.dirty&&(t.binding.apply(t.values),t.dirty=!1,t.weight=0)}for(let e=0;e<r;e++)if(n[e]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,t=0;for(let n=0;n<e.length;n++)e[n].playing&&(e[t++]=e[n]);e.length=t,t===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||=(b.shared.add(this._onTick,void 0,c.HIGH),!0)}_disconnectTicker(){this._isConnectedToTicker&&=(b.shared.remove(this._onTick),!1)}_getAccumulator(e){let t=e.label;if(this._accumulators[t])return this._accumulators[t];let n=t.split(`.`),r=n.pop(),i=n.join(`.`),a,o,s=-1;if(this._nodeMap){let e=parseInt(i,10);if(!isNaN(e)){let t=this._nodeMap[e];t&&(t instanceof Q?a=t:(o=t.skeleton,s=t.boneIndex))}}if(!a&&!o){let e=Rd(this.target,i);a=e?.node,o=e?.skeleton,s=e?.boneIndex??-1}let c=new Id(Pd({target:a,channel:r,skeleton:o,boneIndex:s}),e.valueSize);return this._accumulators[t]=c,this._accumulatorList.push(c),c}};function Rd(e,t){if(e.label===t)return{node:e};if(e instanceof Cd&&e.skeleton)try{return{skeleton:e.skeleton,boneIndex:e.skeleton.indexOf(t)}}catch{}for(let n of e.children){let e=Rd(n,t);if(e)return e}}function zd(e,t,n){let r=0,i=n;for(;i-r>1;){let n=r+i>>1;e[n]<=t?r=n:i=n}return r}var Bd=class{label;times;values;interpolation;valueSize=0;constructor(e){this.label=e.label,this.times=e.times instanceof Float32Array?e.times:new Float32Array(e.times),this.values=e.values instanceof Float32Array?e.values:new Float32Array(e.values),this.interpolation=e.interpolation||`LINEAR`,this.valueSize=e.valueSize??1}blendInto(e,t,n){let r=this.valueSize;for(let i=0;i<r;i++)e[i]+=(t[i]-e[i])*n}evaluate(e,t,n){let r=this.times,i=this.values,a=r.length,o=this.valueSize;if(e<=r[0]){if(this.interpolation===`CUBICSPLINE`){let e=o;for(let t=0;t<o;t++)n[t]=i[e+t]}else for(let e=0;e<o;e++)n[e]=i[e];return 0}if(e>=r[a-1]){if(this.interpolation===`CUBICSPLINE`){let e=(a-1)*3*o+o;for(let t=0;t<o;t++)n[t]=i[e+t]}else{let e=(a-1)*o;for(let t=0;t<o;t++)n[t]=i[e+t]}return a-2}for(r[t]>e&&(t=zd(r,e,t));t<a-1&&r[t+1]<=e;)t++;let s=t+1;if(this.interpolation===`STEP`){let e=t*o;for(let t=0;t<o;t++)n[t]=i[e+t];return t}let c=r[t],l=r[s]-c,u=(e-c)/l;return this.interpolate(t,s,u,l,n),t}interpolate(e,t,n,r,i){let a=this.values,o=this.valueSize;if(this.interpolation===`CUBICSPLINE`){let s=o*3,c=e*s,l=t*s,u=n*n,d=u*n,f=3*u-2*d,p=d-u,m=1-f,h=p-u+n;for(let e=0;e<o;e++){let t=a[c+o+e],n=a[c+o*2+e]*r,s=a[l+e]*r,u=a[l+o+e];i[e]=m*t+h*n+f*u+p*s}}else{let r=e*o,s=t*o;for(let e=0;e<o;e++){let t=a[r+e],o=a[s+e];i[e]=t+(o-t)*n}}}},Vd=class extends Bd{constructor(e){super({...e,valueSize:4})}blendInto(e,t,n){let r=e[0],i=e[1],a=e[2],o=e[3],s=t[0],c=t[1],l=t[2],u=t[3];r*s+i*c+a*l+o*u<0&&(s=-s,c=-c,l=-l,u=-u),e[0]=r+(s-r)*n,e[1]=i+(c-i)*n,e[2]=a+(l-a)*n,e[3]=o+(u-o)*n}interpolate(e,t,n,r,i){if(this.interpolation===`CUBICSPLINE`){super.interpolate(e,t,n,r,i);let a=i[0],o=i[1],s=i[2],c=i[3],l=1/Math.sqrt(a*a+o*o+s*s+c*c);i[0]*=l,i[1]*=l,i[2]*=l,i[3]*=l}else Nc.slerpFlat(i,0,this.values,e*4,this.values,t*4,n)}},Hd=class extends Bd{constructor(e){super({...e,valueSize:3})}blendInto(e,t,n){e[0]+=(t[0]-e[0])*n,e[1]+=(t[1]-e[1])*n,e[2]+=(t[2]-e[2])*n}interpolate(e,t,n,r,i){if(this.interpolation===`CUBICSPLINE`){super.interpolate(e,t,n,r,i);return}let a=this.values,o=e*3,s=t*3,c=a[o],l=a[o+1],u=a[o+2];i[0]=c+(a[s]-c)*n,i[1]=l+(a[s+1]-l)*n,i[2]=u+(a[s+2]-u)*n}},Ud=[`right`,`left`,`top`,`bottom`,`front`,`back`],Wd={extension:{type:H.LoadParser,name:`loadCubemap`},name:`loadCubemap`,id:`cubemap`,test(e){return v(e,`.cubemap`)},async load(e,t,n){let r=await(await fetch(e)).json(),i=e.substring(0,e.lastIndexOf(`/`)+1),a=await Promise.all(Ud.map(async e=>{let t=i+r[e];return[e,await n.load({src:t,parser:`texture`})]})),o=Object.fromEntries(a),s=y.basename(e,`.cubemap`);return F.from({faces:o,label:s})},async unload(e,t,n){let r=e.source.faces,i=Ud.map(e=>r[e]._sourceOrigin);e.destroy(!0),await n.unload(i)}},Gd={POSITION:`positions`,NORMAL:`normals`,TEXCOORD_0:`uvs`,JOINTS_0:`joints`,WEIGHTS_0:`weights`,TANGENT:`tangents`,COLOR_0:`colors`,COLOR_1:`colors1`};function Kd(e,t){if(t!==3)return e;let n=e.constructor,r=e.length/3,i=new n(r*4),a=e instanceof Float32Array?1:e instanceof Uint8Array?255:65535;for(let t=0;t<r;t++){let n=t*3,r=t*4;i[r]=e[n],i[r+1]=e[n+1],i[r+2]=e[n+2],i[r+3]=a}return i}var qd={jsUrl:`https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js`,wasmUrl:`https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm`},Jd="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",Yd;function Xd(){return Yd??=URL.createObjectURL(new Blob([Jd],{type:`text/javascript;charset=utf-8`}))}var Zd,Qd=0,$d={},ef={};function tf(e){for(let t in ef)ef[t](Error(`Draco worker: ${e}`)),delete $d[t],delete ef[t];Zd?.terminate(),Zd=void 0}function nf(){return Zd||(Zd=new Worker(Xd()),Zd.onmessage=e=>{let{id:t,success:n,indices:r,attributes:i,error:a}=e.data;n&&r&&i?$d[t]?.({indices:r,attributes:i}):ef[t]?.(Error(a??`Draco decode failed`)),delete $d[t],delete ef[t]},Zd.onerror=e=>tf(e.message||`uncaught error`),Zd.onmessageerror=()=>tf(`message deserialization failed`),Zd.postMessage({type:`init`,jsUrl:qd.jsUrl,wasmUrl:qd.wasmUrl})),Zd}function rf(e,t){let n=nf(),r=Qd++;return new Promise((i,a)=>{$d[r]=i,ef[r]=a,n.postMessage({type:`decode`,id:r,bufferViewBytes:e,attributeIds:t},[e])})}async function af(e,t,n,r){let i=e.bufferViews[r.bufferView],a=t[i.buffer],o=i.byteOffset??0,s=a.slice(o,o+i.byteLength),c={},l=Object.keys(r.attributes);for(let t=0;t<l.length;t++){let i=l[t],a=n.attributes[i];if(a===void 0)continue;let o=e.accessors[a];c[i]={dracoId:r.attributes[i],componentType:o.componentType}}let u=await rf(s,c),d={indices:u.indices};for(let t=0;t<l.length;t++){let r=l[t];if(!u.attributes[r])continue;let i=Gd[r];if(i){let t=u.attributes[r];d[i]=i===`colors`||i===`colors1`?Kd(t,e.accessors[n.attributes[r]].type===`VEC3`?3:4):t}else Tn(`pixijs-3d-custom-attribute-${r}`,`[@pixi/3d] custom attribute ${r} skipped`)}return d}var of;function sf(){return of||=(async()=>{let{MeshoptDecoder:e}=await t(async()=>{let{MeshoptDecoder:e}=await Promise.resolve().then(()=>hd);return{MeshoptDecoder:e}},void 0,import.meta.url);await e.ready;let n=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return e.useWorkers(n),e})(),of}async function cf(e,t){let n=e.bufferViews;if(!n)return;let r=await sf();await Promise.all(n.map(async e=>{let n=e.extensions?.EXT_meshopt_compression??e.extensions?.KHR_meshopt_compression;if(!n)return;let i=t[n.buffer],a=new Uint8Array(i,n.byteOffset??0,n.byteLength),o=await r.decodeGltfBufferAsync(n.count,n.byteStride,a,n.mode,n.filter??`NONE`),s=t.length;t.push(o.buffer),e.buffer=s,e.byteOffset=0,e.byteLength=n.count*n.byteStride,delete e.extensions?.EXT_meshopt_compression,delete e.extensions?.KHR_meshopt_compression}))}async function lf(e,t){if(!(e.extensionsUsed?.includes(`EXT_meshopt_compression`)||e.extensionsUsed?.includes(`KHR_meshopt_compression`)))return;await cf(e,t);let n=e.bufferViews;if(!n){t.length=0;return}let r=new Map,i=[];for(let e=0;e<n.length;e++){let a=n[e].buffer;r.has(a)||(r.set(a,i.length),i.push(t[a]))}for(let e=0;e<n.length;e++)n[e].buffer=r.get(n[e].buffer);t.length=0;for(let e=0;e<i.length;e++)t.push(i[e])}var uf=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(e){this._descriptor=e,e.scenes&&e.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let e of this.geometries)if(e)for(let t of e)t.destroy(!0);for(let e of this.materials)e?.destroy();for(let e of this.textures)e&&!e.destroyed&&!_e.has(e)&&e.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}},df=5120,ff=5121,pf=5122,mf=5123,hf=5126,gf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},_f={[hf]:{raw:`float32`,normalized:`float32`},[df]:{raw:`sint8`,normalized:`snorm8`},[ff]:{raw:`uint8`,normalized:`unorm8`},[pf]:{raw:`sint16`,normalized:`snorm16`},[mf]:{raw:`uint16`,normalized:`unorm16`}},vf={[df]:1/127,[ff]:1/255,[pf]:1/32767,[mf]:1/65535};function yf(e){let t=gf[e.type];if(!t||t===1)throw Error(`[accessorToVertexFormat] Unsupported accessor type: ${e.type}`);let n=_f[e.componentType];if(!n)throw Error(`[accessorToVertexFormat] Unsupported componentType: ${e.componentType}`);let r=e.componentType===hf,i=t===3?r?`x3`:`x4`:`x${t}`;return`${e.normalized?n.normalized:n.raw}${i}`}var bf={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xf={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},Sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function Cf(e,t,n,r=!1){let i=e.accessors[n];if(i.sparse)return wf(e,t,n);let a=e.bufferViews[i.bufferView],o=t[a.buffer],s=i.componentType,c=bf[s],l=Sf[i.type],u=(a.byteOffset??0)+(i.byteOffset??0),d=xf[s],f=l*d,p=a.byteStride??f,m=i.count;if(p===f){let e=new c(o,u,m*l);return r?e.slice():e}let h=new c(o),g=u/d,_=p/d,v=new c(m*l),y=0;for(let e=0;e<m;e++){let t=g+e*_;for(let e=0;e<l;e++)v[y++]=h[t+e]}return v}function wf(e,t,n){let r=e.accessors[n],i=r.sparse,a=bf[r.componentType],o=Sf[r.type],s=r.count*o,c=new a(s);if(r.bufferView!==void 0){let n=e.bufferViews[r.bufferView],i=(n.byteOffset??0)+(r.byteOffset??0);c.set(new a(t[n.buffer],i,s))}let l=e.bufferViews[i.indices.bufferView],u=new bf[i.indices.componentType](t[l.buffer],(l.byteOffset??0)+(i.indices.byteOffset??0),i.count),d=e.bufferViews[i.values.bufferView],f=new a(t[d.buffer],(d.byteOffset??0)+(i.values.byteOffset??0),i.count*o);if(o===3)for(let e=0;e<i.count;e++){let t=u[e]*3,n=e*3;c[t]=f[n],c[t+1]=f[n+1],c[t+2]=f[n+2]}else for(let e=0;e<i.count;e++){let t=u[e]*o,n=e*o;for(let e=0;e<o;e++)c[t+e]=f[n+e]}return c}var Tf={translation:Hd,rotation:Vd,scale:Hd},Ef={translation:`position`,rotation:`quaternion`,scale:`scale`,weights:`weights`};function Df(e,t,n){e.animations&&e.animations.forEach((r,i)=>{let a=[];r.channels.forEach(n=>{let i=r.samplers[n.sampler],o=kf(n.target,i,e,t);o&&a.push(o)});let o=r.name||`anim_${i}`;n.animations[o]=new _d({label:o,tracks:a})})}function Of(e,t,n){let r=Cf(e,t,n);if(r instanceof Float32Array)return r;let i=e.accessors[n],a=r,o=new Float32Array(a.length);if(i.normalized===!0){let e=vf[i.componentType]??1;if(i.componentType===5120||i.componentType===5122)for(let t=0;t<a.length;t++){let n=a[t]*e;o[t]=n<-1?-1:n}else for(let t=0;t<a.length;t++)o[t]=a[t]*e}else o.set(a);return o}function kf(e,t,n,r){let i=Of(n,r,t.input),a=Of(n,r,t.output),o=`${e.node.toString()}.${Ef[e.path]??e.path}`,s=t.interpolation??`LINEAR`;if(e.path===`weights`){let e=i.length>0?a.length/i.length:1;return new Bd({label:o,times:i,values:a,interpolation:s,valueSize:s===`CUBICSPLINE`?e/3:e})}return new(Tf[e.path]??Hd)({label:o,times:i,values:a,interpolation:s})}function Af(e,t){t.cameras=e.cameras?e.cameras.map(e=>{if(e.type===`perspective`){let t=e.perspective;return{fov:t.yfov*P,near:t.znear,far:t.zfar,mode:0}}let t=e.orthographic;return{orthographicSize:t.xmag,near:t.znear,far:t.zfar,mode:1}}):[]}var jf={name:`alphaMask`,bindings:{material:{alphaCutoff:`f32`}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}},Mf={name:`uvTransform`,bindings:{material:{uvOffset:`vec2<f32>`,uvTransformRow0:`vec4<f32>`}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}},Nf={name:`flatMaterial`,textures:[`baseColor`],bindings:{material:{baseColor:`vec4<f32>`,displayBaseColor:`vec4<f32>`,alphaCutoff:`f32`}},gpu:{fragment:{material:`
  var baseColor = inputTint(material.baseColor, material.displayBaseColor);

  let baseTex = sampleBaseColor(input.vUV);
  baseColor *= vec4<f32>(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;
`}},gl:{fragment:{material:`
  vec4 baseColor = inputTint(material.baseColor, material.displayBaseColor);

  vec4 baseTex = sampleBaseColor(vUV);
  baseColor *= vec4(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;
`}}},Pf=class extends ar{colorSpace=`display`;lit=!1;constructor(e={}){super(e),this._descriptor=new kt({});let t=[Nf,Mf,...this.extraBits];this._deriveLayoutFromBits(t,{baseColor:e.baseColorTexture,...e.textures})}getPrimaryDescriptor(e){if(!this._variantDirty)return this._descriptor;let t=[Nf,Mf];for(let e=0;e<this.extraBits.length;e++)t.push(this.extraBits[e]);return this._alphaMode===`mask`&&t.push(jf),this._descriptor.update({bitsGpu:t,bitsGl:t}),this._variantDirty=!1,this._descriptor}},Ff={name:`emissive`,textures:[`emissive`],bindings:{material:{emissive:`vec3<f32>`,emissiveStrength:`f32`}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function If(e){let t=Object.entries(e),n=t.filter(([,e])=>e.kind===`colour`);class r{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(e){this._material=e,this._data=e.data;for(let[e,t]of n){let n=this._data[t.field].subarray(0,3);this._colours[e]=n,this._tints[e]=B.shared.setValue([er(n[0]),er(n[1]),er(n[2])]).toNumber()}}}for(let[e,n]of t){let t;switch(n.kind){case`lane`:{let{field:e,lane:r}=n;t={get(){return this._data[e][r]},set(t){let n=this._data[e];n[r]!==Math.fround(t)&&(n[r]=t,this._material.update())}};break}case`scalar`:{let{field:e}=n;t={get(){return this._data[e]},set(t){this._data[e]=t}};break}case`colour`:t={get(){return this._tints[e]},set(t){let n=B.shared.setValue(t);this._tints[e]=n.toNumber(),tr(this._colours[e],0,n),this._material.update()}};break;case`texture`:{let{slot:e}=n;t={get(){return this._material.textures[e]}},n.readonly||(t.set=function(t){this._material.textures[e]=t});break}}t.enumerable=!0,t.configurable=!1,Object.defineProperty(r.prototype,e,t)}return r}function Lf(e){let t={};for(let n of Object.keys(Object.getPrototypeOf(e)))t[n]=e[n];return t}var Rf=If({color:{kind:`colour`,field:`emissive`},strength:{kind:`scalar`,field:`emissiveStrength`},texture:{kind:`texture`,slot:`emissive`}}),zf=`normalize(select(-input.vNormal, input.vNormal, input.frontFacing))`,Bf=`normalize(gl_FrontFacing ? vNormal : -vNormal)`;function Vf(e){let t=e?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${zf}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${zf};
`,n=e?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${Bf}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${Bf};
`;return{name:e?`clearcoat:normalMap`:`clearcoat`,requires:e?[Da,Ea]:[Da],textures:e?[`clearcoat`,`clearcoatRoughness`,`clearcoatNormal`]:[`clearcoat`,`clearcoatRoughness`],bindings:{material:{clearcoatParams:`vec4<f32>`}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
`,fragment:{lobePreLighting:`
  let ccFactor = material.clearcoatParams.x * sampleClearcoat(input.vUV).r;
  let ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(input.vUV).g;
  let ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  let ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${t}
  let ccA = ccRoughness * ccRoughness;
  let ccA2 = ccA * ccA;
  let ccA2InvPi = ccA2 * INV_PI;
  let ccOneMinusA = 1.0 - ccA;
  let ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  let ccVisV = ccNDotV * ccOneMinusA + ccA;

  var clearcoatLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let ccHalfVector = normalize(viewDir + lightDir);
      let ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        let ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        let ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        let ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        let ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        let ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        let ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        let ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  let ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  let ccR = reflect(-viewDir, ccNormal);
  let ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  let ccBrdf = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(ccNDotV, ccRoughnessIBL), 0.0).rg;
  let clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  let ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  let ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}},gl:{fragment:{header:`
#define CLEARCOAT_F0 0.04
`,lobePreLighting:`
  float ccFactor = material.clearcoatParams.x * sampleClearcoat(vUV).r;
  float ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(vUV).g;
  float ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  float ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${n}
  float ccA = ccRoughness * ccRoughness;
  float ccA2 = ccA * ccA;
  float ccA2InvPi = ccA2 * INV_PI;
  float ccOneMinusA = 1.0 - ccA;
  float ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  float ccVisV = ccNDotV * ccOneMinusA + ccA;

  vec3 clearcoatLight = vec3(0.0);
`,lobePerLight:`
    {
      vec3 ccHalfVector = normalize(viewDir + lightDir);
      float ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        float ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        float ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        float ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        float ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        float ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        float ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        float ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  float ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  vec3 ccR = reflect(-viewDir, ccNormal);
  vec3 ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  vec2 ccBrdf = texture(uBrdfLutTexture, vec2(ccNDotV, ccRoughnessIBL)).rg;
  vec3 clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  float ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  float ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}}}}var Hf=Vf(!1),Uf=Vf(!0),Wf={name:`ibl`,bindings:{global:{uBrdfLutTexture:`texture_2d<f32>`}},gpu:{fragment:{lighting:`
  {
    let NdotV_ibl = max(dot(normal, viewDir), 0.0);
    let R_ibl = reflect(-viewDir, specularNormal);

    let radiance = sampleEnvironment(R_ibl, roughness);
    let irradiance = sampleEnvironment(normal, 1.0);

    let f_ab = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(NdotV_ibl, roughness), 0.0).rg;

    let Fr = max(vec3<f32>(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    let k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    let FssEss = k_S * f_ab.x + f90 * f_ab.y;

    let Ems = 1.0 - (f_ab.x + f_ab.y);
    let F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    let Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    let FmsEms = Fms * Ems;

    let k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}},gl:{fragment:{lighting:`
  {
    float NdotV_ibl = max(dot(normal, viewDir), 0.0);
    vec3 R_ibl = reflect(-viewDir, specularNormal);

    vec3 radiance = sampleEnvironment(R_ibl, roughness);
    vec3 irradiance = sampleEnvironment(normal, 1.0);

    vec2 f_ab = texture(uBrdfLutTexture, vec2(NdotV_ibl, roughness)).rg;

    vec3 Fr = max(vec3(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    vec3 k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    vec3 FssEss = k_S * f_ab.x + f90 * f_ab.y;

    float Ems = 1.0 - (f_ab.x + f_ab.y);
    vec3 F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    vec3 Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    vec3 FmsEms = Fms * Ems;

    vec3 k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}}},Gf={name:`iridescence`,requires:[Da],textures:[`iridescence`],bindings:{material:{transmissionVolume:`vec4<f32>`,attenuationColorIrid:`vec4<f32>`,iridescenceThickness:`f32`,iridescenceThicknessMinimum:`f32`}},gpu:{header:`
const XYZ_TO_REC709 = mat3x3<f32>(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252,
);

fn evalSensitivity(OPD: f32, shift: vec3<f32>) -> vec3<f32> {
  let phase = 2.0 * PI * OPD * 1e-9;
  let val = vec3<f32>(5.4856e-13, 4.4201e-13, 5.2481e-13);
  let pos = vec3<f32>(1.6810e+06, 1.7953e+06, 2.2084e+06);
  let vr  = vec3<f32>(4.3278e+09, 9.3046e+09, 6.6121e+09);
  var xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  let srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

fn IorToFresnel0(transmittedIor: f32, incidentIor: f32) -> f32 {
  let r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

fn IorToFresnel0v(transmittedIor: vec3<f32>, incidentIor: f32) -> vec3<f32> {
  let r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

fn Fresnel0ToIorV(f0: vec3<f32>) -> vec3<f32> {
  let sqrtF0 = sqrt(clamp(f0, vec3(0.0), vec3(0.9999)));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

fn F_Schlick_scalar(f0: f32, f90: f32, VdotH: f32) -> f32 {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

fn F_Schlick_v(f0: vec3<f32>, f90: f32, VdotH: f32) -> vec3<f32> {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

fn evalIridescence(outsideIor: f32, iridescenceIor: f32, cosTheta: f32,
                    thinFilmThickness: f32, baseF0: vec3<f32>) -> vec3<f32> {
  let iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  let sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                     * (1.0 - cosTheta * cosTheta);
  let cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3<f32>(1.0); }
  let cosTheta2 = sqrt(cosTheta2Sq);

  let R12 = IorToFresnel0(iridIor, outsideIor);
  let R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  let T121 = 1.0 - R12s;
  var phi12: f32 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  let phi21 = PI - phi12;

  let baseIor = Fresnel0ToIorV(baseF0);
  let R23 = IorToFresnel0v(baseIor, iridIor);
  let R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  var phi23 = vec3<f32>(0.0);
  if (baseIor.x < iridIor) { phi23.x = PI; }
  if (baseIor.y < iridIor) { phi23.y = PI; }
  if (baseIor.z < iridIor) { phi23.z = PI; }

  let OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  let phi = vec3<f32>(phi21) + phi23;

  let R123 = clamp(R12s * R23s, vec3(1e-5), vec3(0.9999));
  let r123 = sqrt(R123);
  let Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  var I = vec3<f32>(R12s) + Rs;

  var Cm = Rs - vec3<f32>(T121);
  for (var m: i32 = 1; m <= 2; m = m + 1) {
    Cm *= r123;
    let mf = f32(m);
    let Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I = I + Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    let iridTex = sampleIridescence(input.vUV);
    let iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    let iridescenceIor = material.attenuationColorIrid.w;
    let iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g,
    );
    let iridNdotV = max(dot(normal, viewDir), 0.001);
    let iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}},gl:{header:`
const mat3 XYZ_TO_REC709 = mat3(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252
);

vec3 evalSensitivity(float OPD, vec3 shift) {
  float phase = 2.0 * PI * OPD * 1e-9;
  vec3 val = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
  vec3 pos = vec3(1.6810e+06, 1.7953e+06, 2.2084e+06);
  vec3 vr  = vec3(4.3278e+09, 9.3046e+09, 6.6121e+09);
  vec3 xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  vec3 srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

float IorToFresnel0(float transmittedIor, float incidentIor) {
  float r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

vec3 IorToFresnel0v(vec3 transmittedIor, float incidentIor) {
  vec3 r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

vec3 Fresnel0ToIorV(vec3 f0) {
  vec3 sqrtF0 = sqrt(clamp(f0, 0.0, 0.9999));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

float F_Schlick_scalar(float f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

vec3 F_Schlick_v(vec3 f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

vec3 evalIridescence(float outsideIor, float iridescenceIor, float cosTheta,
                      float thinFilmThickness, vec3 baseF0) {
  float iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  float sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                       * (1.0 - cosTheta * cosTheta);
  float cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3(1.0); }
  float cosTheta2 = sqrt(cosTheta2Sq);

  float R12 = IorToFresnel0(iridIor, outsideIor);
  float R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  float T121 = 1.0 - R12s;
  float phi12 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  float phi21 = PI - phi12;

  vec3 baseIor = Fresnel0ToIorV(baseF0);
  vec3 R23 = IorToFresnel0v(baseIor, iridIor);
  vec3 R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  vec3 phi23 = vec3(0.0);
  if (baseIor.x < iridIor) phi23.x = PI;
  if (baseIor.y < iridIor) phi23.y = PI;
  if (baseIor.z < iridIor) phi23.z = PI;

  float OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  vec3 phi = vec3(phi21) + phi23;

  vec3 R123 = clamp(R12s * R23s, 1e-5, 0.9999);
  vec3 r123 = sqrt(R123);
  vec3 Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  vec3 I = vec3(R12s) + Rs;

  vec3 Cm = Rs - vec3(T121);
  for (int m = 1; m <= 2; m++) {
    Cm *= r123;
    float mf = float(m);
    vec3 Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I += Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    vec4 iridTex = sampleIridescence(vUV);
    float iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    float iridescenceIor = material.attenuationColorIrid.w;
    float iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g
    );

    float iridNdotV = max(dot(normal, viewDir), 0.001);
    vec3 iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}}},Kf=`
#ifndef PIXIJS_3D_GET_LIGHT_DEFINED
#define PIXIJS_3D_GET_LIGHT_DEFINED
Light getLight(int index) {
  int offset = index * 4;
  vec4 d0 = uLightData[offset + 0];
  vec4 d1 = uLightData[offset + 1];
  vec4 d2 = uLightData[offset + 2];
  vec4 d3 = uLightData[offset + 3];

  Light l;
  l.position = d0.xyz;
  l.type = d0.w;
  l.color = d1.xyz;
  l.rangeSq = d1.w;
  l.direction = d2.xyz;
  l.coneCos = d2.w;
  l.innerConeCos = d3.x;
  l.shadowDataIndex = d3.y;
  l.radiusPow4 = d3.w;
  return l;
}
#endif
`;function qf(e){let t=`
{
${e.preLighting?.gpu??``}
{{fragmentLobePreLighting}}

  let lightTile = clamp(
    vec2<i32>(input.position.xy * camera.uLightTileTransform.xy + camera.uLightTileTransform.zw),
    vec2<i32>(0),
    vec2<i32>(15, 8)
  );
  let lightTileIndex = lightTile.y * 16 + lightTile.x;
  let lightDepthIndex = i32(clamp(
    dot(camera.uLightDepthPlane, vec4<f32>(input.vPosition, 1.0)), 0.0, 31.0
  ));
  var lightMask = u32(camera.uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    u32(camera.uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (var n: i32 = 0; n < 32; n++) {
    if (lightMask == 0u) { break; }
    let i = i32(firstTrailingBit(lightMask));
    lightMask &= lightMask - 1u;

    let lightOffset = i * 4;
    let light0 = global.uLightData[lightOffset];
    let light1 = global.uLightData[lightOffset + 1];
    let light2 = global.uLightData[lightOffset + 2];
    let light3 = global.uLightData[lightOffset + 3];
    let light = Light(light0.xyz, light0.w, light1.xyz, light1.w, light2.xyz, light2.w, light3.x, light3.y, light3.z, light3.w);

    var lightDir: vec3<f32>;
    var attenuation: f32 = 1.0;

    if (light.kind == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      let toLight = light.position - input.vPosition;
      let distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) { continue; }

        let distRatio = distanceSq / light.rangeSq;
        let windowFalloff = saturate(1.0 - distRatio * distRatio);
        attenuation = windowFalloff * windowFalloff * inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inverseSqrt(distanceSq);

      if (light.kind == LIGHT_SPOT) {
        let spotCos = dot(-lightDir, light.direction);
        let spotAtten = saturate((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6));
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) { continue; }

    let nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) { continue; }

    let shadow = calculateShadow(light.shadowDataIndex, light.cascadeCount, input.vPosition, normal, nDotL);

${e.perLight.gpu??``}
{{fragmentLobePerLight}}
  }

${e.postLighting?.gpu??``}
{{fragmentLobePostLighting}}
}
`,n=`
{
${e.preLighting?.gl??``}
{{lobePreLighting}}

  ivec2 lightTile = clamp(
    ivec2(gl_FragCoord.xy * uLightTileTransform.xy + uLightTileTransform.zw),
    ivec2(0),
    ivec2(15, 8)
  );
  int lightTileIndex = lightTile.y * 16 + lightTile.x;
  int lightDepthIndex = int(clamp(
    dot(uLightDepthPlane, vec4(vPosition, 1.0)), 0.0, 31.0
  ));
  uint lightMask = uint(uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    uint(uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (int n = 0; n < 32; n++) {
    if (lightMask == 0u) break;
    uint lowestBit = lightMask & (0u - lightMask);
    int i = int(floatBitsToUint(float(lowestBit)) >> 23u) - 127;
    lightMask &= lightMask - 1u;

    Light light = getLight(i);

    vec3 lightDir;
    float attenuation = 1.0;

    if (light.type == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      vec3 toLight = light.position - vPosition;
      float distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) continue;

        float distRatio = distanceSq / light.rangeSq;
        float windowFalloff = clamp(1.0 - distRatio * distRatio, 0.0, 1.0);
        attenuation = windowFalloff * windowFalloff * inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inversesqrt(distanceSq);

      if (light.type == LIGHT_SPOT) {
        float spotCos = dot(-lightDir, light.direction);
        float spotAtten = clamp((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6), 0.0, 1.0);
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) continue;

    float nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) continue;

    float shadow = calculateShadow(light, vPosition, normal, nDotL);

${e.perLight.gl??``}
{{lobePerLight}}
  }

${e.postLighting?.gl??``}
{{lobePostLighting}}
}
`;return{name:e.name,requires:e.requires,structs:e.structs,bindings:e.bindings,textures:e.textures,gpu:{header:e.header?.gpu,fragment:{lighting:t}},gl:{header:`${Kf}\n${e.header?.gl??``}`,fragment:{lighting:n}}}}var Jf=qf({name:`pbrLighting`,requires:[Da],preLighting:{gpu:`
  directLight = vec3<f32>(0.0);

  ambient += global.uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  let nDotV = max(dot(normal, viewDir), 0.0);
  let a = roughness * roughness;
  let a2 = a * a;
  let a2_inv_pi = a2 * INV_PI;
  let oneMinusA = 1.0 - a;
  let visV = nDotV * oneMinusA + a;
  let albedoOverPI = albedo * INV_PI;
`,gl:`
  directLight = vec3(0.0);

  ambient += uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  float nDotV = max(dot(normal, viewDir), 0.0);
  float a = roughness * roughness;
  float a2 = a * a;
  float a2_inv_pi = a2 * INV_PI;
  float oneMinusA = 1.0 - a;
  float visV = nDotV * oneMinusA + a;
  vec3 albedoOverPI = albedo * INV_PI;
`},perLight:{gpu:`
    let halfVector = normalize(viewDir + lightDir);
    let hDotV = max(dot(halfVector, viewDir), 0.0);

    let nDotH = max(dot(normal, halfVector), 0.0);
    let dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    let distribution = a2_inv_pi / (dDenom * dDenom);

    let vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    let fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    let fresnel = fresnelF0 + (vec3<f32>(f90) - fresnelF0) * fc5;

    let specular = distribution * fresnel * vis;
    let diffuseWeight = (vec3<f32>(1.0) - fresnel) * (1.0 - metallic);

    let radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`,gl:`
    vec3 halfVector = normalize(viewDir + lightDir);
    float hDotV = max(dot(halfVector, viewDir), 0.0);

    float nDotH = max(dot(normal, halfVector), 0.0);
    float dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    float distribution = a2_inv_pi / (dDenom * dDenom);

    float vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    float fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    vec3 fresnel = fresnelF0 + (vec3(f90) - fresnelF0) * fc5;

    vec3 specular = distribution * fresnel * vis;
    vec3 diffuseWeight = (vec3(1.0) - fresnel) * (1.0 - metallic);

    vec3 radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`},postLighting:{gpu:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`,gl:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`}}),Yf={name:`pbrMaterial`,textures:[`baseColor`,`metallicRoughness`,`occlusion`,`normal`],bindings:{material:{baseColor:`vec4<f32>`,alphaCutoff:`f32`,pbrParams:`vec4<f32>`,transmissionVolume:`vec4<f32>`,attenuationColorIrid:`vec4<f32>`,normalScale:`f32`}},gpu:{fragment:{material:`
  var viewDir: vec3<f32>;
  var metallic: f32 = 0.0;
  var roughness: f32 = 1.0;
  var fresnelF0: vec3<f32>;
  var f90: f32 = 1.0;
  var emissive: vec3<f32> = vec3<f32>(0.0);
  var occlusion: f32 = 1.0;
  var directLight: vec3<f32> = vec3<f32>(0.0);
  var ambient: vec3<f32> = vec3<f32>(0.0);

  var baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  let ior = material.pbrParams.w;
  let iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3<f32>(iorRatio * iorRatio);

  var baseTex = sampleBaseColor(input.vUV);
  let baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseTex = vec4<f32>(pow(baseTexLinear, vec3<f32>(2.2)), baseTex.a);
  baseColor *= baseTex;

  let mrTex = sampleMetallicRoughness(input.vUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(input.vUV).r;

  let dNdx = abs(dpdx(normal));
  let dNdy = abs(dpdy(normal));
  let dN = max(dNdx, dNdy);
  let geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;

  viewDir = normalize(camera.uCameraPosition.xyz - input.vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  var specularNormal = normal;
`}},gl:{fragment:{material:`
  vec3 viewDir;
  float metallic = 0.0;
  float roughness = 1.0;
  vec3 fresnelF0;
  float f90 = 1.0;
  vec3 emissive = vec3(0.0);
  float occlusion = 1.0;
  vec3 directLight = vec3(0.0);
  vec3 ambient = vec3(0.0);

  vec4 baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  float ior = material.pbrParams.w;
  float iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3(iorRatio * iorRatio);

  vec4 baseTex = sampleBaseColor(vUV);
  vec3 baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseTex.rgb = pow(baseTexLinear, vec3(2.2));
  baseColor *= baseTex;

  vec4 mrTex = sampleMetallicRoughness(vUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(vUV).r;

  vec3 dNdx = abs(dFdx(normal));
  vec3 dNdy = abs(dFdy(normal));
  vec3 dN = max(dNdx, dNdy);
  float geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;

  viewDir = normalize(uCameraPosition.xyz - vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  vec3 specularNormal = normal;
`}}},Xf={name:`sheen`,requires:[Da],textures:[`sheen`],bindings:{material:{sheenParams:`vec4<f32>`}},gpu:{header:`
fn charlieD(charlieScale: f32, invAlphaHalf: f32, NdotH: f32) -> f32 {
  let cos2h = NdotH * NdotH;
  let sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

fn ashikhminV(NdotL: f32, NdotV: f32) -> f32 {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

fn sheenE(NdotV: f32, sheenRoughness: f32) -> f32 {
  let r = sheenRoughness;
  let a = mix(21.5473, 25.3245, r);
  let b = mix(3.82987, 3.32435, r);
  let c = mix(0.19823, 0.16801, r);
  let d = mix(-1.97760, -1.27393, r);
  let e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,fragment:{lobePreLighting:`
  let sheenTex = sampleSheen(input.vUV);
  let sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  let sheenTexColor = pow(sheenTexStraight, vec3<f32>(2.2));
  let sheenColor = material.sheenParams.rgb * sheenTexColor;

  let sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  let sheenRoughness = max(sheenRoughnessIBL, 0.07);
  let sheenAlpha = sheenRoughness * sheenRoughness;
  let sheenInvAlpha = 1.0 / sheenAlpha;
  let sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  let sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  let sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  var sheenLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      let shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  let shR = reflect(-viewDir, normal);
  let shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  let shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  let sheenIBL = sheenColor * shPref * shE;
  let sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}},gl:{fragment:{header:`
float charlieD(float charlieScale, float invAlphaHalf, float NdotH) {
  float cos2h = NdotH * NdotH;
  float sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

float ashikhminV(float NdotL, float NdotV) {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

float sheenE(float NdotV, float sheenRoughness) {
  float r = sheenRoughness;
  float a = mix(21.5473, 25.3245, r);
  float b = mix(3.82987, 3.32435, r);
  float c = mix(0.19823, 0.16801, r);
  float d = mix(-1.97760, -1.27393, r);
  float e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,lobePreLighting:`
  vec4 sheenTex = sampleSheen(vUV);
  vec3 sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  vec3 sheenTexColor = pow(sheenTexStraight, vec3(2.2));
  vec3 sheenColor = material.sheenParams.rgb * sheenTexColor;

  float sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  float sheenRoughness = max(sheenRoughnessIBL, 0.07);
  float sheenAlpha = sheenRoughness * sheenRoughness;
  float sheenInvAlpha = 1.0 / sheenAlpha;
  float sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  float sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  float sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  vec3 sheenLight = vec3(0.0);
`,lobePerLight:`
    {
      float shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      float shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  vec3 shR = reflect(-viewDir, normal);
  vec3 shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  float shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  vec3 sheenIBL = sheenColor * shPref * shE;
  float sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}}},Zf={name:`specular`,textures:[`specular`],bindings:{material:{specularParams:`vec4<f32>`}},gpu:{fragment:{material:`
  {
    let specTex = sampleSpecular(input.vUV);
    let specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    let specTexColor = pow(specTexStraight, vec3<f32>(2.2));
    let specColor = material.specularParams.rgb * specTexColor;
    let specFactor = material.specularParams.w * specTex.a;

    let ior = material.pbrParams.w;
    let iorRatio = (ior - 1.0) / (ior + 1.0);
    let iorF0 = vec3<f32>(iorRatio * iorRatio);
    let dielectricF0 = min(iorF0 * specColor, vec3<f32>(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}},gl:{fragment:{material:`
  {
    vec4 specTex = sampleSpecular(vUV);
    vec3 specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    vec3 specTexColor = pow(specTexStraight, vec3(2.2));
    vec3 specColor = material.specularParams.rgb * specTexColor;
    float specFactor = material.specularParams.w * specTex.a;

    float ior = material.pbrParams.w;
    float iorRatio = (ior - 1.0) / (ior + 1.0);
    vec3 iorF0 = vec3(iorRatio * iorRatio);
    vec3 dielectricF0 = min(iorF0 * specColor, vec3(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}}},Qf={name:`transmission`,requires:[{name:`screenSpaceFuncs`,gpu:{header:`
fn screenUVFromWorld(worldPos: vec3<f32>) -> vec2<f32> {
  let clip = camera.uViewProjectionMatrix * vec4<f32>(worldPos, 1.0);
  let ndc = clip.xy / clip.w;
  let uv = vec2<f32>(ndc.x * 0.5 + 0.5, 1.0 - (ndc.y * 0.5 + 0.5)) * camera.uViewportUVScale;
  return clamp(uv, vec2<f32>(0.0), camera.uViewportUVScale);
}

fn sampleScreenCopy(tex: texture_2d<f32>, samp: sampler, worldPos: vec3<f32>, lod: f32) -> vec4<f32> {
  let texDims = vec2<f32>(textureDimensions(tex));
  let inset = min(exp2(lod) * 0.5 / texDims, camera.uViewportUVScale * 0.5);
  let uv = clamp(screenUVFromWorld(worldPos), inset, camera.uViewportUVScale - inset);
  return textureSampleLevel(tex, samp, uv, lod);
}
`},gl:{header:`
vec2 screenUVFromWorld(vec3 worldPos) {
  vec4 clip = uViewProjectionMatrix * vec4(worldPos, 1.0);
  vec2 uv = (clip.xy / clip.w * 0.5 + 0.5) * uViewportUVScale;
  return clamp(uv, vec2(0.0), uViewportUVScale);
}

vec4 sampleScreenCopy(sampler2D tex, vec3 worldPos, float lod) {
  vec2 texDims = vec2(textureSize(tex, 0));
  vec2 inset = min(exp2(lod) * 0.5 / texDims, uViewportUVScale * 0.5);
  vec2 uv = clamp(screenUVFromWorld(worldPos), inset, uViewportUVScale - inset);
  return textureLod(tex, uv, lod);
}
`}}],textures:[`transmission`,`thickness`],interStage:{vModelScale:`vec3<f32>`},bindings:{material:{pbrParams:`vec4<f32>`,transmissionVolume:`vec4<f32>`,attenuationColorIrid:`vec4<f32>`}},gpu:{vertex:{end:`
  output.vModelScale = vec3<f32>(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    let transmissionFactor = material.transmissionVolume.x;
    let thicknessFactor = material.transmissionVolume.y;
    let ior = material.pbrParams.w;

    let txFactor = transmissionFactor * sampleTransmission(input.vUV).r;
    let thickness = thicknessFactor * sampleThickness(input.vUV).g;

    let colorTexDims = vec2<f32>(textureDimensions(uOpaqueColorTexture));

    let refractedDir = refract(-viewDir, normal, 1.0 / ior);
    let transmissionRay = normalize(refractedDir) * thickness * input.vModelScale;
    let exitPoint = input.vPosition + transmissionRay;

    let txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    let txLod = log2(colorTexDims.x) * txRoughness;

    var transmittedColor = sampleScreenCopy(uOpaqueColorTexture, uBrdfLutSampler, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    let attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      let attenuationColor = material.attenuationColorIrid.rgb;
      let attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    let txIorRatio = (ior - 1.0) / (ior + 1.0);
    let txF0 = txIorRatio * txIorRatio;
    let txNdotV = max(dot(normal, viewDir), 0.0);
    let txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    let txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    let effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}},gl:{vertex:{end:`
  vModelScale = vec3(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    float transmissionFactor = material.transmissionVolume.x;
    float thicknessFactor = material.transmissionVolume.y;
    float ior = material.pbrParams.w;

    float txFactor = transmissionFactor * sampleTransmission(vUV).r;
    float thickness = thicknessFactor * sampleThickness(vUV).g;

    vec2 colorTexDims = vec2(textureSize(uOpaqueColorTexture, 0));

    vec3 refractedDir = refract(-viewDir, normal, 1.0 / ior);
    vec3 transmissionRay = normalize(refractedDir) * thickness * vModelScale;
    vec3 exitPoint = vPosition + transmissionRay;

    float txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    float txLod = log2(colorTexDims.x) * txRoughness;

    vec3 transmittedColor = sampleScreenCopy(uOpaqueColorTexture, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    float attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      vec3 attenuationColor = material.attenuationColorIrid.rgb;
      vec3 attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    float txIorRatio = (ior - 1.0) / (ior + 1.0);
    float txF0 = txIorRatio * txIorRatio;
    float txNdotV = max(dot(normal, viewDir), 0.0);
    float txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    float txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    float effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}}},$f=If({factor:{kind:`lane`,field:`specularParams`,lane:3},color:{kind:`colour`,field:`specularParams`},texture:{kind:`texture`,slot:`specular`}}),ep=If({factor:{kind:`lane`,field:`transmissionVolume`,lane:3},ior:{kind:`lane`,field:`attenuationColorIrid`,lane:3},thicknessMinimum:{kind:`scalar`,field:`iridescenceThicknessMinimum`},thicknessMaximum:{kind:`scalar`,field:`iridescenceThickness`},texture:{kind:`texture`,slot:`iridescence`}}),tp=If({factor:{kind:`lane`,field:`transmissionVolume`,lane:0},thickness:{kind:`lane`,field:`transmissionVolume`,lane:1},attenuationDistance:{kind:`lane`,field:`transmissionVolume`,lane:2},attenuationColor:{kind:`colour`,field:`attenuationColorIrid`},texture:{kind:`texture`,slot:`transmission`},thicknessTexture:{kind:`texture`,slot:`thickness`}}),np=If({factor:{kind:`lane`,field:`clearcoatParams`,lane:0},roughness:{kind:`lane`,field:`clearcoatParams`,lane:1},normalScale:{kind:`lane`,field:`clearcoatParams`,lane:2},texture:{kind:`texture`,slot:`clearcoat`},roughnessTexture:{kind:`texture`,slot:`clearcoatRoughness`},normalTexture:{kind:`texture`,slot:`clearcoatNormal`,readonly:!0}}),rp=If({color:{kind:`colour`,field:`sheenParams`},roughness:{kind:`lane`,field:`sheenParams`,lane:3},texture:{kind:`texture`,slot:`sheen`}}),ip=If({strength:{kind:`lane`,field:`anisotropyParams`,lane:0},rotation:{kind:`lane`,field:`anisotropyParams`,lane:1},texture:{kind:`texture`,slot:`anisotropy`,readonly:!0}}),ap=class extends ar{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(e={}){let{emissive:t,specular:n,iridescence:r,transmission:i,clearcoat:a,sheen:o,anisotropy:s}=e;super({...e,alphaMode:e.alphaMode??`opaque`,doubleSided:e.doubleSided??!1}),i&&(this._passBit=this._passBit&~J.MATERIAL_PASS_MASK|J.TRANSMISSION);let c={baseColor:e.baseColorTexture,metallicRoughness:e.metallicRoughnessTexture,occlusion:e.occlusionTexture,normal:e.normalTexture??ge,...e.textures};t&&(c.emissive=t.texture,this._featureBits.push(Ff)),n&&(c.specular=n.colorTexture??n.texture,this._featureBits.push(Zf)),r&&(c.iridescence=r.texture??r.thicknessTexture,this._featureBits.push(Gf)),i&&(c.transmission=i.texture,c.thickness=i.thicknessTexture,this._featureBits.push(Qf)),a&&(c.clearcoat=a.texture,c.clearcoatRoughness=a.roughnessTexture,a.normalTexture?(c.clearcoatNormal=a.normalTexture,this._featureBits.push(Uf)):this._featureBits.push(Hf)),o&&(c.sheen=o.texture??o.roughnessTexture,this._featureBits.push(Xf)),s&&(s.texture?(c.anisotropy=s.texture,this._featureBits.push(Aa)):this._featureBits.push(ka)),this._deriveLayoutFromBits([Yf,Mf,...this._featureBits,...this.extraBits],c);let l=this.data;l.pbrParams[0]=e.metallic??0,l.pbrParams[1]=e.roughness??1,l.pbrParams[2]=e.occlusionStrength??1,l.pbrParams[3]=e.ior??1.5,l.normalScale=e.normalScale??1,l.transmissionVolume[2]=1e10;let u=l.attenuationColorIrid;if(tr(u,0,B.shared.setValue(0xffffff)),u[3]=1.3,t){let e=this.emissive=new Rf(this);e.color=t.color??0xffffff,e.strength=t.strength??1}if(n){let e=this.specular=new $f(this);e.color=n.color??0xffffff,e.factor=n.factor??1}if(r){let e=this.iridescence=new ep(this);e.factor=r.factor??1,e.ior=r.ior??1.3,e.thicknessMaximum=r.thicknessMaximum??400,e.thicknessMinimum=r.thicknessMinimum??0}if(i){let e=this.transmission=new tp(this);e.factor=i.factor??1,e.thickness=i.thickness??0,e.attenuationDistance=i.attenuationDistance??1e10,e.attenuationColor=i.attenuationColor??0xffffff}if(a){let e=this.clearcoat=new np(this);e.factor=a.factor??1,e.roughness=a.roughness??0,e.normalScale=a.normalScale??1}if(o){let e=this.sheen=new rp(this);e.color=o.color??0xffffff,e.roughness=o.roughness??0}if(s){let e=this.anisotropy=new ip(this);e.strength=s.strength??1,e.rotation=s.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(e){this._variantDirty&&=(this._descriptorByEnvKey=Object.create(null),!1);let t=e._envBit,n=t.name,r=this._descriptorByEnvKey[n];if(r)return r;let i=[Yf,t],a=[Yf,t];return e.environment!==null&&(i.push(Wf),a.push(Wf)),i.push(Jf),a.push(Jf),i.push(Mf),a.push(Mf),i.push(...this._featureBits),a.push(...this._featureBits),i.push(...this.extraBits),a.push(...this.extraBits),this._alphaMode===`mask`&&(i.push(jf),a.push(jf)),r=new kt({}),r.update({bitsGpu:i,bitsGl:a}),this._descriptorByEnvKey[n]=r,r}_toOptions(){let{emissive:e,specular:t,iridescence:n,transmission:r,clearcoat:i,sheen:a,anisotropy:o,textures:s}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:s.normal,metallicRoughnessTexture:s.metallicRoughness,occlusionTexture:s.occlusion,emissive:e&&Lf(e),specular:t&&Lf(t),iridescence:n&&Lf(n),transmission:r&&Lf(r),clearcoat:i&&Lf(i),sheen:a&&Lf(a),anisotropy:o&&Lf(o)}}get metallic(){return this.data.pbrParams[0]}set metallic(e){this.data.pbrParams[0]!==Math.fround(e)&&(this.data.pbrParams[0]=e,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(e){this.data.pbrParams[1]!==Math.fround(e)&&(this.data.pbrParams[1]=e,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(e){this.data.pbrParams[2]!==Math.fround(e)&&(this.data.pbrParams[2]=e,this.update())}get ior(){return this.data.pbrParams[3]}set ior(e){this.data.pbrParams[3]!==Math.fround(e)&&(this.data.pbrParams[3]=e,this.update())}get normalScale(){return this.data.normalScale}set normalScale(e){this.data.normalScale=e}destroy(e){if(this.destroyed)return;super.destroy(e),this._descriptorByEnvKey=null,this._featureBits=null;let t=this;t.emissive=void 0,t.specular=void 0,t.iridescence=void 0,t.transmission=void 0,t.clearcoat=void 0,t.sheen=void 0,t.anisotropy=void 0}};function op(e){let t=e.pbrMetallicRoughness,n=e.extensions,r=[t?.baseColorTexture,t?.metallicRoughnessTexture,e.normalTexture,e.occlusionTexture,e.emissiveTexture,n?.KHR_materials_transmission?.transmissionTexture,n?.KHR_materials_volume?.thicknessTexture,n?.KHR_materials_clearcoat?.clearcoatTexture,n?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,n?.KHR_materials_clearcoat?.clearcoatNormalTexture,n?.KHR_materials_sheen?.sheenColorTexture,n?.KHR_materials_sheen?.sheenRoughnessTexture,n?.KHR_materials_specular?.specularTexture,n?.KHR_materials_specular?.specularColorTexture,n?.KHR_materials_iridescence?.iridescenceTexture,n?.KHR_materials_iridescence?.iridescenceThicknessTexture,n?.KHR_materials_anisotropy?.anisotropyTexture];for(let e of r){let t=e?.extensions?.KHR_texture_transform;if(t)return t}}var sp=new Set;function $(e,t,n){if(!t)return;let r=t.texCoord??0;if(r!==0){let t=`binding:${e}:${r}`;sp.has(t)||(sp.add(t),V(`[@pixi/3d] ${e} on material "${n}" uses texCoord=${r}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let i=t.extensions?.KHR_texture_transform?.texCoord;if(i!==void 0&&i!==r){let t=`transform:${e}:${i}`;sp.has(t)||(sp.add(t),V(`[@pixi/3d] KHR_texture_transform on ${e} (material "${n}") overrides texCoord (binding=${r}, transform=${i}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function cp(e){let t=e.name??`<unnamed>`,n=e.pbrMetallicRoughness;$(`baseColorTexture`,n?.baseColorTexture,t),$(`metallicRoughnessTexture`,n?.metallicRoughnessTexture,t),$(`normalTexture`,e.normalTexture,t),$(`occlusionTexture`,e.occlusionTexture,t),$(`emissiveTexture`,e.emissiveTexture,t),$(`transmissionTexture`,e.extensions?.KHR_materials_transmission?.transmissionTexture,t),$(`thicknessTexture`,e.extensions?.KHR_materials_volume?.thicknessTexture,t),$(`clearcoatTexture`,e.extensions?.KHR_materials_clearcoat?.clearcoatTexture,t),$(`clearcoatRoughnessTexture`,e.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,t),$(`clearcoatNormalTexture`,e.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,t),$(`sheenColorTexture`,e.extensions?.KHR_materials_sheen?.sheenColorTexture,t),$(`sheenRoughnessTexture`,e.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,t),$(`specularTexture`,e.extensions?.KHR_materials_specular?.specularTexture,t),$(`specularColorTexture`,e.extensions?.KHR_materials_specular?.specularColorTexture,t),$(`anisotropyTexture`,e.extensions?.KHR_materials_anisotropy?.anisotropyTexture,t)}function lp(e){let t=e.name??`<unnamed>`;$(`baseColorTexture`,e.pbrMetallicRoughness?.baseColorTexture,t)}function up(e){let[t,n]=e.offset??[0,0],[r,i]=e.scale??[1,1],a=e.rotation??0,o=Math.cos(a),s=Math.sin(a);return new N(r*o,r*s,-i*s,i*o,t,n)}function dp(e){return e.alphaMode===`BLEND`?`blend`:e.alphaMode===`MASK`?`mask`:`opaque`}function fp(e){return[er(e[0]),er(e[1]),er(e[2])]}function pp(e,t){lp(e);let n={alphaMode:dp(e),alphaCutoff:e.alphaCutoff,doubleSided:e.doubleSided??!1,vertexColors:!0},r=e.pbrMetallicRoughness;r?.baseColorFactor!==void 0&&(n.baseColor=fp(r.baseColorFactor),n.alpha=r.baseColorFactor[3]),r?.baseColorTexture!==void 0&&(n.baseColorTexture=t.textures[r.baseColorTexture.index]);let i=r?.baseColorTexture?.extensions?.KHR_texture_transform;return i&&(n.uvTransform=up(i)),new Pf(n)}function mp(e,t){cp(e);let n={alphaMode:dp(e),alphaCutoff:e.alphaCutoff,doubleSided:e.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(e.normalTexture!==void 0&&(n.normalTexture=t.textures[e.normalTexture.index],e.normalTexture.scale!==void 0&&(n.normalScale=e.normalTexture.scale)),e.emissiveFactor||e.emissiveTexture){let r={color:fp(e.emissiveFactor??[0,0,0]),strength:e.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};e.emissiveTexture&&(r.texture=t.textures[e.emissiveTexture.index]),n.emissive=r}if(e.occlusionTexture&&(n.occlusionTexture=t.textures[e.occlusionTexture.index],e.occlusionTexture.strength!==void 0&&(n.occlusionStrength=e.occlusionTexture.strength)),e.pbrMetallicRoughness){let r=e.pbrMetallicRoughness;r.baseColorFactor!==void 0&&(n.baseColor=fp(r.baseColorFactor),n.alpha=r.baseColorFactor[3]),r.metallicFactor!==void 0&&(n.metallic=r.metallicFactor),r.roughnessFactor!==void 0&&(n.roughness=r.roughnessFactor),r.baseColorTexture!==void 0&&(n.baseColorTexture=t.textures[r.baseColorTexture.index]),r.metallicRoughnessTexture!==void 0&&(n.metallicRoughnessTexture=t.textures[r.metallicRoughnessTexture.index])}let r=op(e);r&&(n.uvTransform=up(r));let i=e.extensions?.KHR_materials_transmission;if(i){let r={factor:i.transmissionFactor??0};i.transmissionTexture&&(r.texture=t.textures[i.transmissionTexture.index]);let a=e.extensions?.KHR_materials_volume;a&&(r.thickness=a.thicknessFactor??0,r.attenuationDistance=a.attenuationDistance??1/0,r.attenuationColor=fp(a.attenuationColor??[1,1,1]),a.thicknessTexture&&(r.thicknessTexture=t.textures[a.thicknessTexture.index])),n.transmission=r,((r.factor??0)>0||r.texture!==void 0)&&n.alphaMode!==`opaque`&&(V(`[@pixi/3d] Material "${e.name??`<unnamed>`}" combines KHR_materials_transmission with alphaMode="${e.alphaMode??`OPAQUE`}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),n.alphaMode=`opaque`)}let a=e.extensions?.KHR_materials_ior;a&&(n.ior=a.ior??1.5);let o=e.extensions?.KHR_materials_iridescence;if(o){let r={factor:o.iridescenceFactor??0,ior:o.iridescenceIor??1.3,thicknessMinimum:o.iridescenceThicknessMinimum??100,thicknessMaximum:o.iridescenceThicknessMaximum??400},i=o.iridescenceTexture?.index,a=o.iridescenceThicknessTexture?.index;i!==void 0&&(r.texture=t.textures[i]),a!==void 0&&(r.thicknessTexture=t.textures[a]),n.iridescence=r,i!==void 0&&a!==void 0&&i!==a&&V(`[@pixi/3d] KHR_materials_iridescence on material "${e.name??`<unnamed>`}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let s=e.extensions?.KHR_materials_clearcoat;if(s){let e={factor:s.clearcoatFactor??0,roughness:s.clearcoatRoughnessFactor??0};s.clearcoatTexture&&(e.texture=t.textures[s.clearcoatTexture.index]),s.clearcoatRoughnessTexture&&(e.roughnessTexture=t.textures[s.clearcoatRoughnessTexture.index]),s.clearcoatNormalTexture&&(e.normalTexture=t.textures[s.clearcoatNormalTexture.index],s.clearcoatNormalTexture.scale!==void 0&&(e.normalScale=s.clearcoatNormalTexture.scale)),n.clearcoat=e}let c=e.extensions?.KHR_materials_sheen;if(c){let r={color:fp(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},i=c.sheenColorTexture?.index,a=c.sheenRoughnessTexture?.index;i!==void 0&&(r.texture=t.textures[i]),a!==void 0&&(r.roughnessTexture=t.textures[a]),n.sheen=r,i!==void 0&&a!==void 0&&i!==a&&V(`[@pixi/3d] KHR_materials_sheen on material "${e.name??`<unnamed>`}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let l=e.extensions?.KHR_materials_specular;if(l){let r={factor:l.specularFactor??1,color:fp(l.specularColorFactor??[1,1,1])},i=l.specularColorTexture?.index,a=l.specularTexture?.index;i!==void 0&&(r.colorTexture=t.textures[i]),a!==void 0&&(r.texture=t.textures[a]),n.specular=r,i!==void 0&&a!==void 0&&i!==a&&V(`[@pixi/3d] KHR_materials_specular on material "${e.name??`<unnamed>`}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let u=e.extensions?.KHR_materials_anisotropy;if(u){let e={strength:u.anisotropyStrength??0,rotation:u.anisotropyRotation??0},r=u.anisotropyTexture?.index;r!==void 0&&(e.texture=t.textures[r]),n.anisotropy=e}return new ap(n)}function hp(e,t){return e.extensions?.KHR_materials_unlit?pp(e,t):mp(e,t)}function gp(e,t){let n=e.materials??[];n.forEach((e,n)=>{let r=hp(e,t);r.label=e.name,t.materials[n]=r,e.name&&(t.material[e.name]=r)}),e.meshes?.some(e=>e.primitives.some(e=>e.material===void 0))&&(t.materials[n.length]=new ap({metallic:1,roughness:1}))}var _p={directional:0,point:1,spot:2};function vp(e,t){e.extensions?.KHR_lights_punctual?.lights&&(t.lights=e.extensions.KHR_lights_punctual.lights.map(e=>{let t=e.spot?.outerConeAngle??Math.PI/4,n=e.spot?.innerConeAngle??0;return{name:e.name,color:fp(e.color??[1,1,1]),intensity:e.intensity,type:_p[e.type],range:e.range??0,coneAngle:t*P,penumbra:t>0?Math.max(0,Math.min(1,1-n/t)):0}}))}var yp=5126,bp={0:`point-list`,1:`line-list`,2:`line-strip`,3:`line-strip`,4:`triangle-list`,5:`triangle-strip`,6:`triangle-list`};async function xp(e,t,n){let r={},i=n.extensions?.KHR_draco_mesh_compression;if(i)Object.assign(r,await af(e,t,n,i));else{if(n.indices!==void 0){let i=Cf(e,t,n.indices);r.indices=i instanceof Uint8Array?new Uint16Array(i):i}for(let i in n.attributes){let a=Gd[i];if(a){let o=n.attributes[i],s=Cf(e,t,o),c=e.accessors?.[o];if((a===`colors`||a===`colors1`)&&c){r[a]=Kd(s,c.type===`VEC3`?3:4);continue}r[a]=s}else Tn(`pixijs-3d-custom-attribute-${i}`,`[@pixi/3d] custom attribute ${i} skipped`)}if(n.targets){let i=Cp(e,t,n.targets);i&&(r.morphTargets=i)}}let a=n.attributes.TEXCOORD_0;a!==void 0&&e.accessors&&(r.uvs=Sp(r.uvs,e.accessors[a]));let o=n.attributes.POSITION;if(o!==void 0&&e.accessors){let t=e.accessors[o];r.positions=Sp(r.positions,t);let{min:n,max:i}=t;if(n&&i){let e=t.normalized?vf[t.componentType]:1;r.bounds3D=new q(new G(n[0]*e,n[1]*e,n[2]*e),new G(i[0]*e,i[1]*e,i[2]*e))}else if(t.componentType!==yp)throw Error(`[@pixi/3d] POSITION accessor ${o} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return r.topology=bp[n.mode??4],new vd(r)}function Sp(e,t){return t.componentType===yp||!ArrayBuffer.isView(e)?e:{buffer:new i({data:t.type===`VEC3`?Xs(e):e,usage:U.VERTEX|U.COPY_DST}),format:yf(t)}}function Cp(e,t,n){let r=[],i=0;for(let a=0;a<n.length;a++){let o=n[a].POSITION;if(o===void 0){V(`[@pixi/3d] morph target ${a} has no POSITION deltas; rendering base pose.`);return}let s=e.accessors?.[o];if(s&&s.componentType!==yp){V(`[@pixi/3d] morph target ${a} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:Cf(e,t,o,!0)},l=n[a].NORMAL;if(l!==void 0){let n=e.accessors?.[l];n&&n.componentType!==yp?V(`[@pixi/3d] morph target ${a} has non-float NORMAL deltas; morphing positions only.`):(c.normals=Cf(e,t,l,!0),i++)}r.push(c)}if(i>0&&i<r.length){V(`[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.`);for(let e of r)e.normals=void 0}return r.length>0?r:void 0}async function wp(e,t,n){e.meshes&&await Promise.all(e.meshes.map(async(r,i)=>{let a=await Promise.all(r.primitives.map(n=>xp(e,t,n))),o=a[0]?.morphTargetCount??0;for(let e=1;e<a.length;e++)a[e].morphTargetCount!==o&&V(`[@pixi/3d] mesh ${i} primitive ${e} has ${a[e].morphTargetCount} morph targets, expected ${o} (all primitives of a mesh must match).`);n.geometries[i]=a,r.name&&a.length>0&&(n.geometry[r.name]=a[0])}))}function Tp(e,t){e.nodes&&(t.nodes=e.nodes.map((t,n)=>{let r=t.children??[],i={label:t.name||`node_${n}`,children:r};if(t.matrix&&t.matrix.length===16?(i.position=new Float32Array(3),i.rotation=new Float32Array(4),i.scale=new Float32Array(3),Ep(t.matrix,i.position,i.rotation,i.scale)):(t.translation&&(i.position=new Float32Array(t.translation)),t.scale&&(i.scale=new Float32Array(t.scale)),t.rotation&&(i.rotation=new Float32Array(t.rotation))),t.camera!==void 0&&(i.camera=t.camera),t.mesh!==void 0){i.geometry=t.mesh;let n=e.meshes?.[t.mesh];if(n){let r=e.materials?.length??0;i.materials=n.primitives.map(e=>e.material??r);let a=t.weights??n.weights;a&&(i.weights=a)}}return t.extensions&&(t.extensions.KHR_lights_punctual&&(i.light=t.extensions.KHR_lights_punctual.light),t.extensions.KHR_node_visibility?.visible===!1&&(i.visible=!1)),t.skin!==void 0&&(i.skin=t.skin),i}))}function Ep(e,t,n,r){let i=e,a=Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]),o=Math.sqrt(i[4]*i[4]+i[5]*i[5]+i[6]*i[6]),s=Math.sqrt(i[8]*i[8]+i[9]*i[9]+i[10]*i[10]);i[0]*(i[5]*i[10]-i[9]*i[6])-i[4]*(i[1]*i[10]-i[9]*i[2])+i[8]*(i[1]*i[6]-i[5]*i[2])<0&&(a=-a),t[0]=i[12],t[1]=i[13],t[2]=i[14];let c=1/a,l=1/o,u=1/s,d=i[0]*c,f=i[1]*c,p=i[2]*c,m=i[4]*l,h=i[5]*l,g=i[6]*l,_=i[8]*u,v=i[9]*u,y=i[10]*u,b=d+h+y;if(b>0){let e=.5/Math.sqrt(b+1);n[3]=.25/e,n[0]=(g-v)*e,n[1]=(_-p)*e,n[2]=(f-m)*e}else if(d>h&&d>y){let e=2*Math.sqrt(1+d-h-y);n[3]=(g-v)/e,n[0]=.25*e,n[1]=(m+f)/e,n[2]=(_+p)/e}else if(h>y){let e=2*Math.sqrt(1+h-d-y);n[3]=(_-p)/e,n[0]=(m+f)/e,n[1]=.25*e,n[2]=(v+g)/e}else{let e=2*Math.sqrt(1+y-d-h);n[3]=(f-m)/e,n[0]=(_+p)/e,n[1]=(v+g)/e,n[2]=.25*e}r[0]=a,r[1]=o,r[2]=s}function Dp(e,t){e.scenes&&(t.scenes=e.scenes.map(e=>({children:e.nodes,name:e.name})),e.scene!==void 0&&e.scene<t.scenes.length&&(t.defaultScene=e.scene))}var Op=new K,kp=new K,Ap=new K,jp=new G,Mp=new Nc,Np=new G,Pp=new G(1,1,1),Fp=1e-6;function Ip(e,t,n){if(!e.skins){n.skins=[];return}let r=zp(e.nodes),i=new Map,a=[],o=[],s=e.skins.map(e=>({skinRaw:e,parentNode:Vp(e.joints,r),nodes:[]})),c=t=>{if(t.nodes=Up(t.skinRaw.joints,t.parentNode,r),n.nodes)for(let r of t.nodes){if(Bp(e.nodes,r,i))continue;let t=n.nodes[r];t&&(t.isJoint=!0)}};s.forEach(c);let l=!0;for(;l;){l=!1;for(let t of s){let i=Hp(t.parentNode,r,e.nodes,n.nodes);i!==t.parentNode&&(t.parentNode=i,c(t),l=!0)}}for(let{skinRaw:i,parentNode:c,nodes:l}of s){let s=Cf(e,t,i.inverseBindMatrices),u=i.joints,d=new Map;l.forEach((e,t)=>d.set(e,t));let f=l.length,p=new Int16Array(f),m=new Int32Array(f);for(let e=0;e<f;e++){let t=l[e],n=r[t];m[e]=t;let i=d.get(n);p[e]=i===void 0?-1:i}let h=new Int16Array(u.length);for(let e=0;e<u.length;e++)h[e]=d.get(u[e]);let g=l.map(t=>e.nodes?.[t]?.name||`node_${t}`),_=a.findIndex(e=>Rp(e.skeletonNodes,m)&&Rp(e.inverseBindMatrices,s));_===-1?(o.push(a.length),a.push({name:i.name,inverseBindMatrices:s,skeletonParent:p,skeletonNodes:m,skeletonJoints:h,skeletonLabels:g,parentNode:c,bindShapeMatrix:Lp(u[0],c,r,n.nodes,s)})):o.push(_)}if(n.skins=a,n.nodes)for(let e of n.nodes)e.skin!==void 0&&(e.skin=o[e.skin])}function Lp(e,t,n,r,i){if(e===void 0||!r)return;Op.identity();for(let i=e;i!==-1&&i!==t;i=n[i]){let e=r[i];e&&(e.position?jp.fromArray(e.position):jp.set(0,0,0),e.rotation?Mp.fromArray(e.rotation):Mp.set(0,0,0,1),Op.premultiply(kp.compose(jp,Mp,e.scale?Np.fromArray(e.scale):Pp)))}Op.multiply(Ap.fromArray(i));let a=Op.elements,o=!0;for(let e=0;e<16&&o;e++)o=Math.abs(a[e]-+(e%5==0))<Fp;if(o)return;let s=Op.determinant();if(s!==0&&Number.isFinite(s))return Op.decompose(jp,Mp,Np),Op.compose(jp,Mp,Np),new Float32Array(Op.elements)}function Rp(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function zp(e){let t=new Int32Array(e?.length||0).fill(-1);return e?.forEach((e,n)=>{e.children?.forEach(e=>{t[e]=n})}),t}function Bp(e,t,n){let r=n.get(t);if(r!==void 0)return r;n.set(t,!1);let i=e?.[t],a=i?.mesh!==void 0;if(!a&&i?.children){for(let t of i.children)if(Bp(e,t,n)){a=!0;break}}return n.set(t,a),a}function Vp(e,t){let n=new Set(e),r;for(let i of e){let e=t[i];if(n.has(e))continue;let a=[];for(let n=e;n!==-1;n=t[n])a.push(n);if(r=r?r.filter(e=>a.includes(e)):a,!r.length)return-1}return r?.[0]??-1}function Hp(e,t,n,r){let i=e;for(let a=e;a!==-1;a=t[a]){let e=n?.[a];(e?.mesh!==void 0&&e.skin!==void 0||r?.[a]?.isJoint)&&(i=t[a])}return i}function Up(e,t,n){let r=new Set;for(let i of e){let e=i;for(;e!==-1&&e!==t&&!r.has(e);)r.add(e),e=n[e]}let i=new Map,a=e=>{if(i.has(e))return i.get(e);let t=0,r=e;for(;r!==-1;)t++,r=n[r];return i.set(e,t),t};return Array.from(r).sort((e,t)=>a(e)-a(t))}var Wp={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function Gp(e,t,n){e.textures&&e.textures.forEach((r,i)=>{let a=t[r.source],o={...Wp,...e.samplers?.[r.sampler]},s=a.source.style;s.addressModeU=Kp(o.wrapS),s.addressModeV=Kp(o.wrapT),s.magFilter=qp(o.magFilter),s.minFilter=Jp(o.minFilter),a.source.autoGenerateMipmaps=!(a.source instanceof fe)&&Yp(o.minFilter),n.textures[i]=a,r.name&&(n.texture[r.name]=a)})}function Kp(e){switch(e){case 33071:return`clamp-to-edge`;case 33648:return`mirror-repeat`;default:return`repeat`}}function qp(e){return e===9728?`nearest`:`linear`}function Jp(e){return e===9728||e===9984||e===9986?`nearest`:`linear`}function Yp(e){return e!==9728&&e!==9729}async function Xp(e,t=[],n=[]){let r={};Tp(e,r),Dp(e,r),vp(e,r),Af(e,r);let i=new uf(r);return Df(e,t,i),Ip(e,t,r),Gp(e,n,i),await wp(e,t,i),gp(e,i),i}var Zp=0x4e4f534a,Qp=5130562,$p=0x46546c67,em=12;function tm(e){let t=new DataView(e),n=t.getUint32(0,!0),r=t.getUint32(4,!0),i=t.getUint32(8,!0);if(n!==$p)throw Error(`Invalid GLB magic: ${n.toString(16)}`);if(r<2)throw Error(`Unsupported GLB version: ${r}`);let a,o=[],s=em;for(;s<i;){let n=t.getUint32(s,!0),r=t.getUint32(s+4,!0);if(s+=8,r===Zp){let t=new TextDecoder().decode(new Uint8Array(e,s,n));a=JSON.parse(t)}else if(r===Qp){let t=e.slice(s,s+n);o.push(t)}s+=n}if(!a)throw Error(`GLB file contains no JSON chunk`);return{json:a,buffers:o}}var nm;j.register({clear:()=>{nm=void 0}});async function rm(e,t,n,r){let i=e.images??[],a=[],o=[],s=Array.from(await am(e,r),async([s,c])=>{let l=i[s];if(l.uri){let e=l.uri.startsWith(`data:`)?l.uri:t+l.uri;a.push(e),o[s]=await r.load({src:e,parser:c})}else if(l.bufferView!==void 0){let t=await om(l.bufferView,l.mimeType,e,await n);a.push(t);try{o[s]=await r.load({src:t,parser:c})}finally{URL.revokeObjectURL(t)}}}),c=(await Promise.allSettled([...s,n])).find(e=>e.status===`rejected`);if(c)throw await r.unload(a),c.reason;return{textures:o,urls:a}}var im=[{name:`KHR_texture_basisu`,parser:`ktx2`},{name:`EXT_texture_avif`,parser:`texture`},{name:`EXT_texture_webp`,parser:`texture`}];async function am(e,t){let n=new Map,r=e.textures??[],i={KHR_texture_basisu:t.parsers.some(e=>e.id===`ktx2`),EXT_texture_avif:r.some(e=>e.extensions?.EXT_texture_avif)&&await(nm??=a.test()),EXT_texture_webp:!0};return r.forEach((e,t)=>{let r=e.extensions??{},a=im.find(({name:e})=>i[e]&&r[e]);if(a)e.source=r[a.name].source,n.set(e.source,a.parser);else if(e.source!==void 0)n.set(e.source,`texture`);else if(r.KHR_texture_basisu)throw Error(`[@pixi/3d] glTF texture ${t} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`);else if(r.EXT_texture_avif)throw Error(`[@pixi/3d] glTF texture ${t} has only an EXT_texture_avif image, and this browser can't decode AVIF`);else throw Error(`[@pixi/3d] glTF texture ${t} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),n}async function om(e,t,n,r){let i=n.bufferViews[e],a=r[i.buffer],o=new Blob([new Uint8Array(a,i.byteOffset||0,i.byteLength)],{type:t||`image/png`});return URL.createObjectURL(o)}var sm={extension:{type:H.LoadParser,name:`loadGlb`},name:`loadGlb`,id:`glb`,test(e){return o(e,`model/gltf-binary`)||v(e,`.glb`)},async load(e,t,n){let r=await(await fetch(e)).arrayBuffer(),i=e.substring(0,e.lastIndexOf(`/`)+1),{json:a,buffers:o}=tm(r);cm(a.buffers??[],o),await lf(a,o);let s=await rm(a,i,o,n),c=await Xp(a,o,s.textures);return c._imageUrls.push(...s.urls),c},async unload(e,t,n){for(let t of e.materials)t.destroy();await n.unload(e._imageUrls),e.destroy()}};function cm(e,t){for(let n=t.length;n<e.length;n++)e[n].extensions?.EXT_meshopt_compression?.fallback!==!0&&e[n].extensions?.KHR_meshopt_compression?.fallback!==!0&&V(`[@pixi/3d] GLB buffer ${n} ("${e[n].uri??`no uri`}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),t.push(new ArrayBuffer(0))}var lm={extension:{type:H.LoadParser,name:`loadGltf`},name:`loadGltf`,id:`gltf`,test(e){return o(e,`model/gltf+json`)||v(e,`.gltf`)},async load(e,t,n){let r=await(await fetch(e)).json(),i=e.substring(0,e.lastIndexOf(`/`)+1),a=(r.buffers||[]).map(async e=>{if(e.uri){if(e.uri.startsWith(`data:`))return await(await fetch(e.uri)).arrayBuffer();let t=i+e.uri;return await(await fetch(t)).arrayBuffer()}if(e.extensions?.EXT_meshopt_compression?.fallback===!0||e.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw Error(`GLTF buffer has no URI`)}),o=Promise.all(a).then(async e=>(await lf(r,e),e)),s=await rm(r,i,o,n),c=await Xp(r,await o,s.textures);return c._imageUrls.push(...s.urls),c},async unload(e,t,n){for(let t of e.materials)t.destroy();await n.unload(e._imageUrls),e.destroy()}},um=new Float32Array(1),dm=new Uint32Array(um.buffer);function fm(e,t){if(!(e>0))return 0;um[0]=Math.min(e,gs);let n=dm[0],r=(n>>>23&255)-112;if(r<=0)return 0;let i=23-t;return(r<<t|n>>>i&(1<<t)-1)+(n>>>i-1&1)}function pm(e,t,n,r){switch(e){case 0:r[0]=1,r[1]=-n,r[2]=-t;break;case 1:r[0]=-1,r[1]=-n,r[2]=t;break;case 2:r[0]=t,r[1]=1,r[2]=n;break;case 3:r[0]=t,r[1]=-1,r[2]=-n;break;case 4:r[0]=t,r[1]=-n,r[2]=1;break;default:r[0]=-t,r[1]=-n,r[2]=-1}}function mm(e,t){let n=t>>1;for(let r=0;r<n;r++)for(let i=0;i<n;i++){let a=(r*2*t+i*2)*3,o=a+t*3,s=(r*n+i)*3;for(let t=0;t<3;t++)e[s+t]=.25*(e[a+t]+e[a+3+t]+e[o+t]+e[o+3+t])}}function hm(e,t){let n=new Uint32Array(t);for(let r=0;r<t;r++)n[r]=(fm(e[r*3],6)|fm(e[r*3+1],6)<<11|fm(e[r*3+2],5)<<22)>>>0;return n}function gm(e,t,n){let{width:r,height:i,data:a}=e,o=new Float64Array(3),s=new Float32Array(t*t*3),c=[];for(let e=0;e<6;e++){for(let n=0;n<t;n++){let c=(n+.5)/t*2-1;for(let l=0;l<t;l++){let u=(l+.5)/t*2-1;pm(e,u,c,o);let d=Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2]),f=(Math.atan2(o[2],o[0])/(2*Math.PI)+.5)*r-.5,p=(.5-Math.asin(o[1]/d)/Math.PI)*i-.5,m=Math.floor(f),h=Math.max(0,Math.floor(p)),g=f-m,_=Math.min(1,Math.max(0,p-h)),v=(m%r+r)%r,y=(v+1)%r,b=Math.min(h,i-1)*r,x=Math.min(h+1,i-1)*r,S=(n*t+l)*3;for(let e=0;e<3;e++){let t=a[(b+v)*3+e]*(1-g)+a[(b+y)*3+e]*g,n=a[(x+v)*3+e]*(1-g)+a[(x+y)*3+e]*g;s[S+e]=t*(1-_)+n*_}}}let l=[hm(s,t*t)];for(let e=t;e>1;e>>=1)mm(s,e),l.push(hm(s,(e>>1)**2));c.push(new fe({resource:l,format:`rg11b10ufloat`,width:t,height:t,label:n}))}let[l,u,d,f,p,m]=c;return F.from({faces:{right:l,left:u,top:d,bottom:f,front:p,back:m},label:n,mipLevelCount:l.mipLevelCount})}var _m=new TextDecoder(`latin1`);function vm(e){let t=new Uint8Array(e),n=0,r=()=>{let e=n;for(;n<t.length&&t[n]!==10;)n++;let r=_m.decode(t.subarray(e,n));return n++,r};for(let e=r();e!==``;e=r())if(e.startsWith(`FORMAT=`)&&e!==`FORMAT=32-bit_rle_rgbe`)throw Error(`parseRadianceHdr: unsupported pixel format "${e.slice(7)}"; only 32-bit_rle_rgbe is read.`);let i=/^-Y (\d+) \+X (\d+)$/.exec(r().trim());if(!i)throw Error(`parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.`);let a=Number(i[1]),o=Number(i[2]),s=new Float32Array(o*a*3),c=new Uint8Array(o*4),l=o>=8&&o<32768,u=new Float64Array(256);for(let e=1;e<256;e++)u[e]=2**(e-136);for(let e=0;e<a;e++){if(l&&t[n]===2&&t[n+1]===2&&(t[n+2]<<8|t[n+3])===o){n+=4;for(let e=0;e<4;e++){let r=0;for(;r<o;){if(n>=t.length)throw Error(`parseRadianceHdr: the file ends inside a scanline.`);let i=t[n++];if(i>128){i-=128;let a=t[n++];for(let t=0;t<i;t++)c[r++*4+e]=a}else for(let a=0;a<i;a++)c[r++*4+e]=t[n++]}}}else{if(n+o*4>t.length)throw Error(`parseRadianceHdr: the file ends inside a scanline.`);c.set(t.subarray(n,n+o*4)),n+=o*4}let r=e*o*3;for(let e=0;e<o;e++){let t=u[c[e*4+3]];s[r]=(c[e*4]+.5)*t,s[r+1]=(c[e*4+1]+.5)*t,s[r+2]=(c[e*4+2]+.5)*t,r+=3}}return{width:o,height:a,data:s}}function ym(e){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(e/4))))}var bm={extension:{type:H.LoadParser,name:`loadHdr`},name:`loadHdr`,id:`hdr`,test(e){return v(e,`.hdr`)},async load(e,t){let n=await fetch(e);if(!n.ok)throw Error(`loadHdr: fetching ${e} failed with status ${n.status}.`);let r=vm(await n.arrayBuffer());return gm(r,t?.data?.faceSize??ym(r.width),y.basename(e,`.hdr`))},unload(e){let t=Object.values(e.source.faces);e.destroy(!0);for(let e of t)e.destroy()}},xm=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(e,t,n){let{layout:r}=e;this._store=e,this._baseIndex=t,this._size=n,this.stride=r.stride,this.offset=t*r.stride,this.fields=r.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(e=0,t=this._size-e){let n=this._size;if(!(e>=0&&t>=0&&e+t<=n))throw RangeError(`update: slots ${e} to ${e+t-1} are outside the batch (${n} slots).`);if(t===0)return;let r=this._baseIndex+e;this._store.markDirtyRange(r,r+t-1)}destroy(){this._store=null}},Sm=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(e,t){this._batch=e,this._baseIndex=t,this.offset=t*24}get data(){return this._batch.storeBuffer.data}update(e=0,t=this._batch.items.length-e){let n=this._batch,r=n.items;if(!(e>=0&&t>=0&&e+t<=r.length))throw RangeError(`update: slots ${e} to ${e+t-1} are outside the batch (${r.length} slots).`);if(t===0)return;let i=this._baseIndex+e;if(n.storeBuffer.markDirtyRange(i,i+t-1),n.storeBuffer.writesSpheres)for(let r=e,i=e+t;r<i;r++)n._writeSlotSphere(r)}destroy(){this._batch=null}},Cm=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]},wm=class{resource;generation=0;tailOwners=0;geometries;constructor(e,t,n){this.resource=e,this.generation=t,this.geometries=n?[n]:null}},Tm=0;function Em(e){let t=e._resourceId,n=e.style?e.style._resourceId:-1,r=e._capturedResourceId!==void 0&&(e._capturedResourceId!==t||e._capturedStyleId!==n);return e._capturedResourceId=t,e._capturedStyleId=n,r}var Dm={geometry:null,shader:null,state:null,topology:`triangle-list`,size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},Om=0,km=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++Om;_onCaptureResourceLost=e=>{let t=this._captures.get(e)?.geometries;if(t)for(let e of t)_.prototype.unload.call(e);else Em(e),Tm++;this.onCaptureLost?.()};next(){let e=this.count,t=this.commands[e]??=new Cm;return t.dead=!1,t.leftOut=!1,this.count=e+1,t}captureGeometry(e){let t=e;if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let n=e.buffers;for(let t=0;t<n.length;t++)this._capture(n[t],e)}captureMaterialTextures(e){if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let t=e._textures;for(let e=0;e<t.length;e++)_e.has(t[e])||this._capture(t[e].source,null);this.refreshMaterialBindings(e)}captureTail(e,t,n){let r=e.captures,i=t.buffers;for(let e=0;e<i.length;e++){let n=this._capture(i[e],t,!0);n&&r.push(n)}if(!n)return;let a=n._textures;for(let e=0;e<a.length;e++){if(_e.has(a[e]))continue;let t=this._capture(a[e].source,null,!0);t&&r.push(t)}this.refreshMaterialBindings(n)}releaseTail(e){let t=e.captures,n=e.geometry,r=!1;for(let t=this.bodyCount;t<this.count&&!r;t++){let i=this.commands[t];r=i!==e&&i.geometry===n&&i.captures.length>0}let i=r||n._captureTick===this.captureTick;for(let e=0;e<t.length;e++){let r=t[e];if(--r.tailOwners>0||r.generation===this.captureTick){if(!i&&r.geometries){let e=r.geometries.indexOf(n);e>=0&&r.geometries.splice(e,1)}}else this._unwatch(r),this._captures.delete(r.resource)}t.length=0}refreshMaterialBindings(e){e._lastTextureDirtyId!==Tm&&(e._lastTextureDirtyId=Tm,e._refreshTextureBindings())}_capture(e,t,n=!1){if(e instanceof Y)return;let r=n?-1:this.captureTick,i=this._captures.get(e);return i===void 0?(i=new wm(e,r,t),this._captures.set(e,i),e.on(`change`,this._onCaptureResourceLost),t===null&&this._watchTexture(e)):(!n&&i.generation!==r&&(i.generation=r,i.geometries&&(i.geometries.length=0)),t&&i.geometries&&!i.geometries.includes(t)&&i.geometries.push(t)),n&&i.tailOwners++,i}_watchTexture(e){e.on(`styleChange`,this._onCaptureResourceLost),Em(e)&&Tm++}_unwatch(e){let t=e.resource;t.off(`change`,this._onCaptureResourceLost),e.geometries===null&&t.off(`styleChange`,this._onCaptureResourceLost)}_dropCaptures(){for(let e of this._captures.values())this._unwatch(e);this._captures.clear()}clear(){for(let e=this.bodyCount;e<this.count;e++){let t=this.commands[e].captures;for(let e=0;e<t.length;e++)t[e].tailOwners=0;t.length=0}this.captureTick=++Om,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let e=this.captureTick;for(let t of this._captures.values())t.generation!==e&&(this._unwatch(t),this._captures.delete(t.resource))}touch(e){for(let t of this._captures.keys())t._gcLastUsed=e}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(e,t,n){let r=t.drawCalls,{bindGroup:i}=n,a=Dm;for(let t=0;t<this.count;t++){let n=t*5,o=r[n+1];if(o===0||r[n]===0)continue;let s=this.commands[t];s.shader.groups[0]=s.globalBindGroup,s.shader.groups[1]=i,s.batchBindGroup&&(s.shader.groups[2]=s.batchBindGroup),a.geometry=s.geometry,a.shader=s.shader,a.state=s.state,a.topology=s.topology,a.size=r[n],a.instanceCount=o,a.start=r[n+2],a.baseVertex=r[n+3],a.firstInstance=r[n+4],e.draw(a)}a.geometry=null,a.shader=null,a.state=null}replay(e,t,n,r,i=0,a=this.count){let o=t.getGPUBuffer(n.drawCallsBuffer),{bindGroup:s}=r;for(let t=i;t<a;t++){let n=this.commands[t];n.dead?n.leftOut=!0:(n.shader.groups[0]=n.globalBindGroup,n.shader.groups[1]=s,n.batchBindGroup&&(n.shader.groups[2]=n.batchBindGroup),e.drawIndirect({geometry:n.geometry,shader:n.shader,state:n.state,topology:n.topology,indirectBuffer:o,indirectOffset:t*20}))}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}},Am=/^[A-Za-z][A-Za-z0-9_]*$/,jm=[`vec4<f32>`,`vec4<u32>`,`vec4<i32>`];function Mm(e){let t=Object.keys(e);if(t.length===0)throw Error(`instanceData: no fields declared. Declare at least one, or leave the option out.`);let n={};for(let r of t){let t=e[r];if(!Am.test(r)||r.includes(`__`))throw Error(`instanceData: "${r}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!jm.includes(t.type))throw Error(`instanceData: field "${r}" is "${t.type}". Use ${jm.join(`, `)}.`);if(t.value?.length!==4)throw Error(`instanceData: field "${r}" needs a value of four numbers.`);n[r]=t.type}let r=Ln(n),i=new Uint32Array(r.size/4),a=new Float32Array(i.buffer),o={};for(let t of r.elements){let n=t.offset/4,{type:r,value:s}=e[t.name],c=r===`vec4<f32>`?a:i;o[t.name]=n;for(let e=0;e<4;e++)c[n+e]=s[e]}return{struct:n,offsets:o,stride:i.length,defaults:i,key:t.map(t=>`${t}:${e[t].type}`).join(`,`)}}var Nm=()=>{},Pm=class extends Yi{layout;constructor(e,t,n){let r=Mm(e),i=t+n;super({stride:r.stride,initialSize:i,indexKey:`_instanceStoreIndex`,copier:Nm}),this.layout=r,this.allocateBlock({_instanceStoreIndex:-1},i);let{defaults:a,stride:o}=r,s=this.u32Data;for(let e=t;e<i;e++)s.set(a,e*o)}},Fm=1,Im=2,Lm=32,Rm=64,zm=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array;_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(e,t=32){this.items=e,this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t)}get orderForced(){return this._orderForced}indexOf(e){let t=this._uidToLocal.get(e);return t===void 0?-1:this.renderableIndices[t]}add(e,t,n){let r=this.count++;r>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[r]=t,this._sortKeys[r]=n,this._uidToLocal.set(e,r),this.dirty=!0,this._sortedCount>=0&&this._markPending(e,t)}remove(e){let t=this._uidToLocal.get(e);if(t===void 0)return;let n=this.renderableIndices[t],r=--this.count;if(t!==r){let e=this.renderableIndices[r],n=this._sortKeys[r],i=this._getUidAtLocal(r);this.renderableIndices[t]=e,this._sortKeys[t]=n,this._uidToLocal.set(i,t)}this._uidToLocal.delete(e),this.dirty=!0,this._sortedCount>=0&&(this._setChange(n,Fm),this._changes[n]&=-3)}updateKey(e,t){let n=this._uidToLocal.get(e);if(n!==void 0&&this._sortKeys[n]!==t&&(this._sortKeys[n]=t,this.dirty=!0,this._sortedCount>=0)){let t=this.renderableIndices[n];this._setChange(t,Fm),this._markPending(e,t)}}sort(){let e=this.count;e===0?this._resetOrder(0):this.dirty&&=((this._sortedCount<0||this._orderForced||this._pendingCount>e>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,!1)}sortForced(e){let t=this.count;if(t===0){this._resetOrder(0),this.orderDirtyId++;return}let n=!1;if(this._orderForced&&this._sortedCount===t&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:n=this._insertionSort(e)),!n){let n=this.items,r=this._sortKeys,i=this.renderableIndices;for(let a=0;a<t;a++)r[a]=e(n[i[a]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let e=this.count,t=this._sortKeys,n=this._localIndices,r=this.renderableIndices,i=this.indices,a=this._sortedKeys;for(let t=0;t<e;t++)n[t]=t;n.subarray(0,e).sort((e,n)=>t[e]-t[n]);for(let o=0;o<e;o++){let e=n[o];i[o]=r[e],a[o]=t[e]}this.orderDirtyId++,this._resetOrder(e)}_insertionSort(e){let t=this.count,n=this.items,r=this.indices,i=this._sortedKeys;for(let a=0;a<t;a++)i[a]=e(n[r[a]]);let a=t*Lm,o=0;for(let e=1;e<t;e++){let t=i[e];if(i[e-1]<=t)continue;let n=r[e],s=e-1;do i[s+1]=i[s],r[s+1]=r[s],s--;while(s>=0&&i[s]>t);if(i[s+1]=t,r[s+1]=n,o+=e-1-s,o>a)return this._insertionBackoff=Math.min(Rm,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,o>0&&this.orderDirtyId++,!0}_patchOrder(){let e=this.count,t=this._sortKeys,n=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let r=this._changes,i=this._localIndices,a=0;for(let e=0;e<this._pendingCount;e++){let t=this._uidToLocal.get(this._pending[e]);if(t===void 0)continue;let o=n[t];(r[o]&Im)!==0&&(r[o]&=-3,i[a++]=t)}a>1&&i.subarray(0,a).sort((e,n)=>t[e]-t[n]);let o=this.indices,s=this._sortedKeys,c=this._sortedCount,l=this._mergeIndices,u=this._mergeKeys,d=0,f=0,p=0;for(;;){for(;d<c&&(r[o[d]]&Fm)!==0;)d++;if(d<c&&(f===a||s[d]<=t[i[f]]))l[p]=o[d],u[p++]=s[d++];else if(f<a){let e=i[f++];l[p]=n[e],u[p++]=t[e]}else break}return p===e&&(this.indices=l,this._mergeIndices=o,this._sortedKeys=u,this._mergeKeys=s,this._resetOrder(e),!0)}_markPending(e,t){this._setChange(t,Im)&&(this._pending[this._pendingCount++]=e,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(e,t){e>=this._changes.length&&this._growChanges(e+1);let n=this._changes,r=n[e];return(r&t)===0&&(n[e]=r|t,this._hasChanges=!0,!0)}_growChanges(e){let t=new Uint8Array(Math.max(e,this._changes.length*2,256));t.set(this._changes),this._changes=t}_resetOrder(e){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=e}_getUidAtLocal(e){let t=this.renderableIndices[e];return this.items[t].uid}_grow(e){let t=this.renderableIndices,n=this._sortKeys;this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e),this.renderableIndices.set(t),this._sortKeys.set(n),this._resetOrder(-1)}},Bm=new Uint32Array,Vm=new Uint32Array,Hm=-1,Um=-2,Wm=64,Gm=60;function Km(e,t){let n=Math.imul(e>>>0,0x9e3779b1)^Math.imul(e/4294967296>>>0,0x85ebca6b)^Math.imul(t,0xc2b2ae35);return n^n>>>15}var qm=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new km;drawData=new rd;gpuData;glData;_rowCommand=new Int32Array;_memberCounts=new Uint32Array;_left=new Uint8Array;_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array;_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(e){this.view=new zm(e.items,e.initialCapacity),this.bit=e.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new nd(e.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(e,t=!1){if(this._alwaysRebuilt=t,!t&&!this.isDrawStale()){let t=this.commandList;if(t.count===t.bodyCount||e===this._lastQuietTick||(this._lastQuietTick=e,++this._quietFrames<Gm))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(e,t){let n=this._editable();this.view.add(e.uid,t,e._sortKey),n&&this._queueJoin(t),this._edited=!0}remove(e){this._editable()&&this._dropFromCommand(e._storeIndex),this.view.remove(e.uid),this._edited=!0}move(e){this._editable()&&this._dropFromCommand(e._storeIndex)&&this._queueJoin(this.view.indexOf(e.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,this.lastDrawDirtyId<0||this._editable()&&this._repack()||(this._joiningCount=0,this.drawDirtyId++))}_editable(){let e=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||e.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==e.dirtyId&&this._readBuild(),!0)}_readBuild(){let e=this.commandList,t=e.count,n=this.drawData.drawCalls,r=this.records,i=this.view.count,a=t+Wm;this._memberCounts.length<a&&(this._memberCounts=new Uint32Array(a*2),this._left=new Uint8Array(a*2));let o=this._memberCounts;this._left.fill(0);let s=this._rowCommand.fill(Hm);for(let e=0;e<t;e++){let a=n[e*5+4],c=e+1<t?n[(e+1)*5+4]:i;o[e]=c-a;for(let t=a;t<c;t++){let n=r[t];n>=s.length&&(s=this._growRows(n+1)),s[n]=e}}this._recordCount=i,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=e.dirtyId}_growRows(e){let t=Math.min(this._rowCommand.length*2,this.view.items.length+1),n=new Int32Array(Math.max(e,t,256)).fill(Hm);return n.set(this._rowCommand),this._rowCommand=n}_queueJoin(e){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=e}_dropFromCommand(e){let t=this._rowCommand;if(e<0||e>=t.length)return!1;let n=t[e];if(n<0)return!1;if(t[e]=Hm,this._left[n]=1,n<this._firstEdited&&(this._firstEdited=n),--this._memberCounts[n]>0)return!0;let r=this.commandList;return n>=r.bodyCount?r.releaseTail(r.commands[n]):++this._deadCount*2>r.bodyCount&&this.drawDirtyId++,!0}_repack(){let e=this.view,t=e.items,n=this.bit,r=this._joining,i=this._rowCommand,a=this._firstEdited,o=0;for(let e=0;e<this._joiningCount;e++){let s=t[r[e]];if(!s||(s._lastRenderPass&n)===0)continue;let c=s._storeIndex;if(c>=i.length&&(i=this._growRows(c+1)),i[c]!==Hm)continue;let l=s._passCache[n];if(!l)return!1;let u=this._find(s,l);if(u<0&&(u=this._record(s,l),u<0))return!1;this._memberCounts[u]++===0&&u<this.commandList.bodyCount&&this._deadCount--,i[c]=Um-u,r[o++]=c,u<a&&(a=u)}this._joiningCount=0,this._firstEdited=1/0;let s=this.commandList,c=s.bodyCount,l=this._memberCounts,u=s.count;for(;s.count>c&&l[s.count-1]===0;)s.count--;let d=s.count;if(a===1/0)return!0;a>d&&(a=d);let f=e.count;Bm.length<f&&(Bm=new Uint32Array(Math.ceil(f*1.5))),Vm.length<d&&(Vm=new Uint32Array(d*2));let p=Bm,m=Vm,h=this.records,g=this._recordCount,_=s.commands,v=this.drawData.drawCalls,y=this._left,b=v[a*5+4],x=b,S=!1;for(let e=a;e<d;e++){let t=_[e],n=l[e],r=v[e*5+4],a=e+1<u?v[(e+1)*5+4]:g;if(v[e*5+4]=x,v[e*5+1]=n,y[e]===0)for(let e=r;e<a;e++)p[x++]=h[e];else{y[e]=0;for(let e=r;e<a;e++){let t=h[e];i[t]>=0&&(p[x++]=t)}}m[e]=x,x=v[e*5+4]+n,t.leftOut&&n>0&&e<c&&(S=!0,t.leftOut=!1),t.dead=n===0}if(x!==f)return!1;for(let e=0;e<o;e++){let t=r[e],n=Um-i[t];i[t]=n,p[m[n]++]=t}let C=p.subarray(b,f),w=this.glData;if(w.indexStaging){let e=w.indexTexture;e.ensureCapacity(f),h.length<e.data.length&&(w.indexStaging=new Uint32Array(e.data.length),w.indexStaging.set(h.subarray(0,b))),w.indexStaging.set(C,b),w.lastVisibilityDirtyId=-1}else{if(f>b){let e=this.gpuData.instanceBuffer,t=e.ensureSize(f);t!==h&&t.set(h.subarray(0,b)),t.set(C,b),e.upload(f,t===h?b:0)}S&&this.gpuData.bundleDirtyId++}return this._recordCount=f,this.rangesDirtyId++,!0}_find(e,t){this._kindsUsed<0&&this._indexKinds();let n=this._kinds,r=n.length-1,i=this.commandList.commands[0].batchBindGroup?e.material._textureSetId:0;for(let a=Km(t.batchKey,i)&r;;a=a+1&r){let r=n[a];if(r===0)return-1;if(this._fits(r-1,e,t))return r-1}}_indexKinds(){let e=this.commandList.count,t=256;for(;t<(e+Wm)*2;)t*=2;this._kinds.length===t?this._kinds.fill(0):this._kinds=new Int32Array(t),this._kindsUsed=0;for(let t=0;t<e;t++)this._indexKind(t)}_indexKind(e){let t=this._kinds,n=t.length-1,r=this.commandList.commands[e],i=Km(r.batchKey,r.textureSetId)&n;for(;t[i]!==0;)i=i+1&n;t[i]=e+1,++this._kindsUsed*2>t.length&&(this._kindsUsed=-1)}_fits(e,t,n){let r=this.commandList,i=r.commands[e];if(n.batchKey!==i.batchKey||e>=r.bodyCount&&this._memberCounts[e]===0)return!1;let a=t.geometry._geometryAtlasAllocation;if(i.geometry!==(a?a.atlas.geometry:t.geometry))return!1;if(a){let t=this.drawData.drawCalls;if(t[e*5]!==a.indexCount||t[e*5+2]!==a.firstIndex)return!1}let o=i.batchBindGroup;return o?i.merged?i.textureSetId===t.material._textureSetId:o===t.material._getBindGroup():!0}_record(e,t){let n=this.commandList,r=n.commands,i=n.bodyCount;for(;i<n.count&&this._memberCounts[i]>0;)i++;if(i===n.count){if(i-n.bodyCount===Wm)return-1;n.next(),this._memberCounts[i]=0,this.drawData.ensureCapacity(i+1)[i*5+4]=this._recordCount}let a=this.glData.indexStaging!==null,o=r[0].batchBindGroup!==void 0,s=e.material,c=e.geometry._geometryAtlasAllocation,l=c?c.atlas.geometry:e.geometry,u=r[i];n.captureTail(u,l,o?s:null),u.geometry=l,u.shader=t.shader,u.globalBindGroup=r[0].globalBindGroup,u.batchBindGroup=o?a?s._getMergedBindGroup():s._getBindGroup():void 0,u.state=Jt(t.batchKey,t.state),u.topology=t.topology,u.batchKey=t.batchKey,u.textureSetId=o?s._textureSetId:0,u.merged=o&&a,u.dead=!1,u.leftOut=!1;let d=this.drawData.drawCalls;return d[i*5]=c?c.indexCount:l.indexCount||l.indexBuffer.data.length,d[i*5+2]=c?c.firstIndex:0,d[i*5+3]=c&&!a?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(i),this._quietFrames=0,i}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}},Jm=new Float32Array(4),Ym=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode=`none`;_worldVisible=1;_batch;_boundingSphere=null;constructor(e,t,n){this.uid=e,this._storeIndex=t,this._batch=n}get boundingSphere(){let e=this._boundingSphere||=new qo,t=this._batch.storeBuffer,n=t.boundingSpheres,r=this._storeIndex*4;if(!t.writesSpheres||n===null){let i=this.geometry;if(i===void 0)return e.makeEmpty();n=Jm,r=0,Qi(n,0,t.data,this._storeIndex*24,i,0)}return e.center.set(n[r],n[r+1],n[r+2]),e.radius=n[r+3],e}destroy(){this._batch=null}},Xm=0,Zm=new K,Qm={worldTransform:Zm,_worldVisible:1},$m=class{uid=++Xm;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull=`off`;_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(e){this.renderData=e.renderData??Qm,this.storeBuffer=new $i;let t={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(t,1),e.items!==void 0)this.items=e.items,this._baseIndex=0,this.isUserBatch=!1;else{let t=e.size,n={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(n,t);let r=[],i=new Uint32Array(t);for(let e=0;e<t;e++)r.push(new Ym(e,this._baseIndex+e,this)),i[e]=e;this.storeBuffer.writeVisibilityRange(this._baseIndex,t,1),this.items=r,this._dirtyIndices=i,this._dirtyCount=t,this.isUserBatch=!0,e.instanceData&&(this.instanceStoreBuffer=new Pm(e.instanceData,this._baseIndex,t))}this.writeBatchWorldMatrix(Zm)}writeBatchWorldMatrix(e){let t=this._batchWorldMatrixIndex,n=this.storeBuffer.fl64Data,r=e.elements64,i=t*12;n[i]=r[0],n[i+1]=r[1],n[i+2]=r[2],n[i+3]=r[3],n[i+4]=r[4],n[i+5]=r[5],n[i+6]=r[6],n[i+7]=r[7],this.storeBuffer.markDirty(t)}setMatrixAt(e,t){let n=this._baseIndex+e,r=this.storeBuffer.fl64Data,i=t.elements64,a=n*12;r[a]=i[0],r[a+1]=i[1],r[a+2]=i[2],r[a+3]=i[3],r[a+4]=i[4],r[a+5]=i[5],r[a+6]=i[6],r[a+7]=i[7],this.storeBuffer.markDirty(n),this._writeSlotSphere(e)}_writeSlotSphere(e){let t=this.storeBuffer;if(!t.writesSpheres)return;let n=this.items[e].geometry;if(n===void 0)return;let r=this._baseIndex+e;t.writeBoundingSphere(r,t.data,r*24,n,0)}get matrices(){return this._matrices??=new Sm(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let e=this.instanceStoreBuffer;if(!e)throw Error(`instanceData: this batch has no instance data. Declare the fields in the instanceData option.`);return this._instanceData=new xm(e,this._baseIndex,this.items.length)}setInstanceDataAt(e,t,n,r,i,a){let o=this.instanceStoreBuffer,s=o?.layout.offsets[t];if(!o||s===void 0){let e=o?`It declares: ${Object.keys(o.layout.offsets).join(`, `)}.`:`It declares none.`;throw Error(`setInstanceDataAt: this batch has no instanceData field "${t}". ${e}`)}let{layout:c}=o,l=this._baseIndex+e,u=l*c.stride+s,d=c.struct[t]===`vec4<f32>`?o.data:o.u32Data;d[u]=n,d[u+1]=r,d[u+2]=i,d[u+3]=a,o.markDirty(l)}setGeometryAt(e,t){let n=this.items[e];n.geometry=t,this._writeSlotSphere(e),n._batchDirty||(n._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=e)}setMaterialAt(e,t){let n=this.items[e];if(n.material=t,n._lastDescriptorDirtyId=-1,n._batchDirty||(n._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=e),t._materialIndex!==-1){let n=this._baseIndex+e;this.storeBuffer.u32Data[n*24+17]=t._materialIndex,this.storeBuffer.markDirty(n)}}invalidate(e){let t=this.items[e];t._batchDirty||(t._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=e))}setVisibleAt(e,t){let n=this.items[e],r=+!!t;n._worldVisible!==r&&(n._worldVisible=r,this.storeBuffer.writeVisibility(this._baseIndex+e,r),this._visibilityDirtyId++)}getVisibleAt(e){return this.items[e]._worldVisible===1}setPassesAt(e,t){let n=this.items[e],r=n._lastRenderPass,i=t&~r,a=r&~t,o=a;for(;o;){let e=o&-o,t=this.drawLists[e];t.remove(n),t.view.count===0&&(t.drawDirtyId++,t.commandList.releaseCaptures()),o^=e}for(o=i;o;){let t=o&-o,r=this.drawLists[t];r||=this.drawLists[t]=new qm({items:this.items,label:`pass_${t}`,bit:t}),r.add(n,e),o^=t}n._lastRenderPass=t,i|a&&(this._editsPending=!0),i&&!n._batchDirty&&(n._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=e))}get cull(){return this._cull}set cull(e){e!==this._cull&&(this._cull=e,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let e=this.storeBuffer;e.writesSpheres||(e.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let e=this.storeBuffer,t=e.data,n=this.items;for(let r=0;r<n.length;r++){let i=n[r];if(i===null)continue;let a=i._storeIndex,o=i.geometry;a<0||o===void 0||e.writeBoundingSphere(a,t,a*24,o,i._morph?o._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let e in this.drawLists)this.drawLists[e].applyEdits()}}invalidateDrawCaches(){for(let e in this.drawLists)this.drawLists[e].drawDirtyId++}invalidateBundleCaches(){for(let e in this.drawLists)this.drawLists[e].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let e in this.drawLists)this.drawLists[e].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let e in this.drawLists)this.drawLists[e].destroy();if(this.drawLists=null,this.isUserBatch)for(let e of this.items)e.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}},eh=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(e={}){let t=e.initialBoneCapacity??256;this.data=new Float32Array(An(t*12))}get buffer(){return this._buffer??=new Y({data:this.data,usage:U.STORAGE|U.COPY_DST|U.COPY_SRC,label:`BonePit`,shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new ce({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:e,height:t}=jn(this.data.length);return this._textureSource=new E({resource:this.data,width:e,height:t,format:`rgba32float`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`}),this._texture=new I({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(e){if(e._bonePitTick===this._tick)return e._bonePitIndex;e._bonePitTick=this._tick;let t=this._boneCount,n=this._addCount++;return this._boneCount+=e.jointCount,e._bonePitIndex=t,!this._changed&&this._slotWorldIds[n]===e._worldId||(this._changed=!0,this._slotWorldIds[n]=e._worldId,this._ensureCapacity(this._boneCount),this.data.set(e.worldMatrix,t*12)),t}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let e=this._boneCount*12;this._buffer?.update(e*4,0),this._textureSource&&Pn(this._textureSource,0,e)}_ensureCapacity(e){let t=e*12;if(t<=this.data.length)return;let n=this.data.length;for(;n<t;)n*=2;n=An(n);let r=new Float32Array(n);if(r.set(this.data),this.data=r,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:e,height:t}=jn(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==e||this._textureSource.height!==t)&&this._textureSource.resize(e,t),this._textureSource.update()}}_freeRetired(){for(let e=0;e<this._retiredBuffers.length;e++)this._retiredBuffers[e].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}},th=.01,nh=e=>e>0?e*e:0,rh=e=>{let t=e>th?e:th,n=t*t;return n*n},ih=(e,t,n)=>{let r=-n[8],i=-n[9],a=-n[10],o=1/Math.sqrt(r*r+i*i+a*a);e[t+8]=r*o,e[t+9]=i*o,e[t+10]=a*o},ah=(e,t,n)=>{let r=e.worldTransform.elements;if(t[n]=r[12],t[n+1]=r[13],t[n+2]=r[14],tr(t,n+4,e.color,e.intensity),e.type===`directional`)t[n+3]=0,t[n+7]=0,ih(t,n,r);else if(e.type===`point`){t[n+3]=1;let r=e;t[n+7]=nh(r.range),t[n+15]=rh(r.radius)}else if(e.type===`spot`){t[n+3]=2;let i=e;t[n+7]=nh(i.range),t[n+15]=rh(i.radius),ih(t,n,r);let a=i.coneAngle*z;t[n+11]=Math.cos(a),t[n+12]=Math.cos(a*(1-i.penumbra))}t[n+13]=e._shadowDataIndex,t[n+14]=$e(e)},oh=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(e){ah(e,this.data,this._count*16),this._count++}},sh={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function ch(e,t,n){let r,i=1/0;if(n.type===m.WEBGPU){let e=n.gpu.device.limits;r=e.maxColorAttachments,i=e.maxColorAttachmentBytesPerSample}else{let e=n.gl;r=Math.min(e.getParameter(e.MAX_DRAW_BUFFERS),e.getParameter(e.MAX_COLOR_ATTACHMENTS))}if(t.length>r)throw Error(`RenderGraph: pass "${e}" attaches ${t.length} colour textures, over this GPU's limit of ${r}: ${t.map((e,t)=>e.label??`attachment ${t}`).join(`, `)}. Each scene output adds one to the scene passes, so list fewer.`);let a=0;for(let e=0;e<t.length;e++){let n=sh[t[e].format];n&&(a=Math.ceil(a/n[1])*n[1]+n[0])}if(a>i){let n=t.map((e,t)=>{let{label:n,format:r}=e;return`${n??`attachment ${t}`} (${r}, ${sh[r]?.[0]??`?`} bytes)`});throw Error(`RenderGraph: pass "${e}" needs ${a} bytes per pixel for its colour textures, over WebGPU's limit of ${i}: ${n.join(`, `)}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var lh=class{_graph;_current=null;_targetColor;_targetDepth;constructor(e){this._graph=e}get targetColor(){return this._mustBeInSetup(`targetColor`),this._targetColor}get targetDepth(){return this._mustBeInSetup(`targetDepth`),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(e){return this._graph.getSceneOutput(e)}writeColor(e){return this._mustBeInSetup(`writeColor`).accesses.push({handle:e,mode:`write_attachment`}),e}writeDepth(e){return this._mustBeInSetup(`writeDepth`).accesses.push({handle:e,mode:`write_attachment`}),e}produce(e){return this._mustBeInSetup(`produce`).accesses.push({handle:e,mode:`produce`}),e}readDepthAttachment(e){return this._mustBeInSetup(`readDepthAttachment`).accesses.push({handle:e,mode:`read_attachment`}),e}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(e,t){let n=this._mustBeInSetup(`sample`);if(t.styleSlot!==void 0&&e._kind===`depth`)throw Error(`PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it`);return n.accesses.push({handle:e,mode:`sample`,binding:t}),e}read(e){return this._mustBeInSetup(`read`).accesses.push({handle:e,mode:`read`}),e}sideEffect(){this._mustBeInSetup(`sideEffect`).hasSideEffect=!0}createColor(e={}){return this._mustBeInSetup(`createColor`),this._graph.createColor(e)}createDepth(e={}){return this._mustBeInSetup(`createDepth`),this._graph.createDepth(e)}_beginPass(e,t){if(this._current=e,t?.renderTexture){let e=this._graph._cameraTarget(t);this._targetColor=e.color,this._targetDepth=e.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(e){if(!this._current)throw Error(`PassBuilder.${e}: called outside a pass.setup()`);return this._current}},uh=class{_targets=Object.create(null);_ownedKeys=new Set;get(e){let t=this._renderTargetKey(e);return this._targets[t]||(this._targets[t]=this._createRenderTarget(e),this._ownedKeys.add(t)),this._targets[t]}addToCache(e,t){let n=this._renderTargetKey(e);this._targets[n]=t,this._ownedKeys.delete(n)}reset(){this._releaseOwned();for(let e in this._targets)delete this._targets[e]}destroy(){this.reset()}_releaseOwned(){for(let e of this._ownedKeys)this._targets[e].destroy();this._ownedKeys.clear()}_createRenderTarget(e){let t={colorAttachments:[]};if(e.colors)for(let n=0;n<e.colors.length;n++)t.colorAttachments[n]={texture:e.colors[n].texture,storeOp:`store`};if(t.colorAttachments.length===0&&!e.depth)throw Error(`RenderTargetCache: cannot build a render target with no color or depth attachment`);return e.depth&&(t.depthStencilAttachment={texture:e.depth.texture,depthReadOnly:e.depthReadOnly}),new ne(t)}_renderTargetKey(e){let t=[];if(e.colors)for(let n=0;n<e.colors.length;n++)t.push(e.colors[n].texture.uid);return e.depth&&t.push(`depth${e.depth.texture.uid}${e.depthReadOnly?`_ro`:``}`),t.join(`_`)}},dh=`depth24plus-stencil8`,fh=new A,ph={target:null,flipY:!1,frame:null},mh={},hh=[{texture:I.EMPTY.source}],gh={texture:I.EMPTY.source},_h={target:null,viewport:new A,colorSource:null,depthSource:null};function vh(e,t,n){return n.x=Math.round(e.x*t),n.y=Math.round(e.y*t),n.width=Math.max(1,Math.round(e.width*t)),n.height=Math.max(1,Math.round(e.height*t)),n}var yh=class{_resources=[];_passes=[];_builder;_renderTargetCache=new uh;_defaultCacheKey={colors:[{texture:I.EMPTY.source}],depth:{texture:I.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let e=this._sceneColorOptions?.format;return e!==void 0&&La(e)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array;_lastUseByResId=new Int32Array;_firstWriterByResId=new Int32Array;_lastWriterByResId=new Int32Array;_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array;_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:R.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(e){this.globalTextureBindings=e.globalTextureBindings,this.defaultColor=this.importColor(e.defaultColor),this.defaultDepth=this.importDepth(e.defaultDepth);let t=e.sceneColor;if(this.sceneColor=t?this.createColor(t):this.defaultColor,this.sceneDepth=e.sceneDepth?this.createDepth(e.sceneDepth):this.defaultDepth,this._sceneColorOptions=t??null,this.sceneOutputs=e.sceneOutputs??[],this.sceneOutputs.length>0){if(!t)throw Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let e of this.sceneOutputs){Qt(e);let n=this.createColor({width:t.width,height:t.height,antialias:t.antialias,format:e.format,scaleMode:e.format.includes(`int`)?`nearest`:void 0,label:e.name});this._sceneOutputsByName.set(e.name,{output:e,color:n}),e.clearValue&&(this._clearValueById[n._id]=e.clearValue)}}this._builder=new lh(this)}getSceneOutput(e){let t=this._sceneOutputsByName.get(e.name);if(!t)throw Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${e.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return t.color}hasSceneOutput(e){let t=this._sceneOutputsByName.get(e.name);return t!==void 0&&$t(t.output,e)}importColor(e){return this._importResource(`color`,e)}importDepth(e){return this._importResource(`depth`,e)}createColor(e={}){let t=e.format??this._sceneColorOptions?.format;return this._createTransient(`color`,this._describe(`color`,{...e,format:t}))}createDepth(e={}){return this._createTransient(`depth`,this._describe(`depth`,e))}_cameraTarget(e){if(!e.renderTexture)throw Error(`RenderGraph._cameraTarget: this camera has no renderTexture.`);let t=this._cameraTargets.get(e);if(t)return t;let n={width:0,height:0,format:this._cameraTargetFormat(e),label:`cameraTarget`},r={width:0,height:0,format:dh,label:`cameraTargetDepth`},i=t=>{let{frame:n,source:r}=e.renderTexture;return t.width=Math.max(1,Math.round(n.width*r.resolution)),t.height=Math.max(1,Math.round(n.height*r.resolution)),t};return t={color:this._createTransient(`color`,()=>(n.format=this._cameraTargetFormat(e),n.antialias=e.renderTexture.source.antialias,i(n))),depth:this._createTransient(`depth`,()=>(r.antialias=e.renderTexture.source.antialias,i(r))),texture:this._importResource(`color`,()=>e.renderTexture),draw:null},this._cameraTargetColors.add(t.color._id),this._cameraTargets.set(e,t),t}_cameraTargetFormat(e){return this.sceneIsLinear?this._sceneColorOptions.format:e.renderTexture.source.format}_drawTarget(e,t){let n=e?.renderTexture?this._cameraTarget(e):null,r=this._resources[(n?.color??this.sceneColor)._id],i=this._resources[(n?.depth??this.sceneDepth)._id],a=this._liveSource(r,t),o=this._liveSource(i,t),s=n?n.draw:this._sceneDrawTarget;if(s===null||s.colorSource!==a||s.depthSource!==o){a&&(hh[0].texture=a),o&&(gh.texture=o),mh.colors=a?hh:void 0,mh.depth=o?gh:void 0;let e=this._renderTargetCache.get(mh);hh[0].texture=I.EMPTY.source,gh.texture=I.EMPTY.source,s===null?(s={target:e,viewport:new A,colorSource:a,depthSource:o},n?n.draw=s:this._sceneDrawTarget=s):(s.target=e,s.colorSource=a,s.depthSource=o)}let c=(r.kind===`transient`?r.texture:null)??(i.kind===`transient`?i.texture:null);return c?vh(c.frame,c.source.resolution,s.viewport):s.viewport.copyFrom(t.viewport),s}get passes(){let e=[];for(let t=0;t<this._passes.length;t++)e.push(this._passes[t].pass);return e}setViewportUvScale(e,t,n){let r=h.getOptimalSize(e,t);n.x=e/r.width,n.y=t/r.height}sceneViewport(e,t){let n=this._sceneColorOptions;return n?(t.x=0,t.y=0,this._contentSize(n,this.resolution,e,t)):t.copyFrom(e.viewport)}_contentSize(e,t,n,r){let i=n.defaultTarget.colorTexture.source.resolution,a=e.width??n.viewport.width/i,o=e.height??n.viewport.height/i;return r.width=Math.max(1,Math.round(a*t)),r.height=Math.max(1,Math.round(o*t)),r}_describe(e,t){let n=e===`depth`,r=t.scaleMode??(n?`nearest`:void 0),i={width:0,height:0,format:dh,autoGenerateMipmaps:t.autoGenerateMipmaps??!1,label:t.label??(n?`depthTransient`:`colorTransient`)};return r&&(i.scaleMode=r),t.antialias&&(i.antialias=!0),e=>{let r=typeof t.resolution==`number`?t.resolution:this.resolution;return this._contentSize(t,r,e,i),i.format=t.format??(n?dh:e.defaultTarget.colorTexture.source.format??`bgra8unorm`),i}}addPass(e){let t={accesses:[],hasSideEffect:!1};this._passes.push({pass:e,record:t,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(t,e.camera);try{e.setup(this._builder)}finally{this._builder._endPass()}return e}compile(){this._limitsChecked=!1;for(let e=0;e<this._passes.length;e++){let t=this._passes[e];t.dependsOn.length=0,t.isAnchored=t.record.hasSideEffect,t.attachments=null,t.colorHandles.length=0,t.depthHandle=null,t.sampleAccesses.length=0,t.lastSampleSourceUids.length=0,t.cachedTarget=null}let e=Object.create(null),t=Object.create(null);for(let n=0;n<this._passes.length;n++){let r=this._passes[n],i=r.record.accesses,a=!1,o=!1;for(let n=0;n<i.length;n++){let s=i[n],c=s.handle._id;if(s.mode===`write_attachment`||s.mode===`produce`){let t=e[c]??(e[c]=[]),n=t[t.length-1];n&&n!==r&&!r.dependsOn.includes(n)&&r.dependsOn.push(n),t.push(r),(this._resources[c].kind===`imported`||this._cameraTargetColors.has(c))&&(r.isAnchored=!0)}else{for(let e=0;e<i.length;e++){let t=i[e];if(e!==n&&(t.mode===`write_attachment`||t.mode===`produce`)&&t.handle._id===c)throw Error(`RenderGraph.compile: pass "${r.pass.name}" both writes and reads (mode=${s.mode}) the same resource (id ${c}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let t=e[c];if(t)for(let e=0;e<t.length;e++){let n=t[e];n!==r&&!r.dependsOn.includes(n)&&r.dependsOn.push(n)}s.mode===`sample`&&(r.sampleAccesses.push(s),r.lastSampleSourceUids.push(-1),s.handle._kind===`depth`&&this._resources[c].kind===`transient`&&this._ensureDepthResolve(s.handle))}if(s.mode===`write_attachment`)a=!0,s.handle._kind===`color`?r.colorHandles.push(s.handle):r.depthHandle=s.handle;else if(s.mode===`read_attachment`)a=!0,r.depthHandle=s.handle,o=!0;else continue;this._resources[c].kind===`transient`&&(t[c]??=r)}if(!a)continue;let s={};if(r.colorHandles.length>0){let e=[];for(let t=0;t<r.colorHandles.length;t++)e.push({texture:I.EMPTY.source});s.colors=e}r.depthHandle!==null&&(s.depth={texture:I.EMPTY.source},o&&(s.depthReadOnly=!0)),r.attachments=s}let n=this.globalTextureBindings.opaqueDepth.group;for(let e=0;e<this._passes.length;e++){let r=this._passes[e];for(let e=0;e<r.sampleAccesses.length;e++){let i=r.sampleAccesses[e],a=t[i.handle._id];if(i.binding.group===n&&a)throw Error(`RenderGraph.compile: pass "${r.pass.name}" samples resource ${i.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(e){this.resolve(e),this.prepareCameras(e),this.execute(e)}resolve(e){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(e);let t=++this._resolveTick,n=this._resolveCandidates;n.length=0;for(let r=0;r<this._passes.length;r++){let i=this._passes[r];(i.pass.condition?.(e)??!0)&&(i.candidateTick=t,n.push(i))}if(n.length===0)return;let r=this._resolveStack;r.length=0;for(let e=0;e<n.length;e++){let i=n[e];i.isAnchored&&(i.neededTick=t,r.push(i))}for(;r.length>0;){let e=r.pop().dependsOn;for(let n=0;n<e.length;n++){let i=e[n];i.candidateTick===t&&i.neededTick!==t&&(i.neededTick=t,r.push(i))}}for(let e=0;e<this._passes.length;e++){let n=this._passes[e];n.neededTick===t&&this._activePasses.push(n)}let i=this._activePasses.length;for(;this._acquireAt.length<i;)this._acquireAt.push([]),this._releaseAt.push([]);for(let e=0;e<i;e++)this._acquireAt[e].length=0,this._releaseAt[e].length=0,this._activePasses[e].copyCameras.length=0,this._activePasses[e].finishedColors.length=0,this._activePasses[e].depthResolves.length=0,this._activePasses[e].resolvesColor=!1;let a=this._resources.length;this._firstUseByResId.length<a&&(this._firstUseByResId=new Int32Array(a),this._lastUseByResId=new Int32Array(a),this._firstWriterByResId=new Int32Array(a),this._lastWriterByResId=new Int32Array(a),this._lastWrittenHandleByResId.length=a,this._depthResolvedAtByResId=new Int32Array(a));let o=this._firstUseByResId,s=this._lastUseByResId,c=this._firstWriterByResId,l=this._lastWriterByResId,u=this._lastWrittenHandleByResId,d=this._depthResolvedAtByResId;o.fill(-1,0,a),s.fill(-1,0,a),c.fill(-1,0,a),l.fill(-1,0,a),d.fill(-1,0,a);for(let t=0;t<i;t++){let n=this._activePasses[t].record.accesses;for(let r=0;r<n.length;r++){let i=n[r],a=i.handle._id,f=this._resources[a];if(f.kind===`transient`&&(o[a]===-1&&(o[a]=t),s[a]=t),i.mode===`write_attachment`||i.mode===`produce`)c[a]===-1&&(c[a]=t),l[a]=t,f.type===`color`&&(u[a]=i.handle);else if(i.mode===`sample`&&i.handle._kind===`depth`&&f.kind===`transient`&&l[a]!==-1&&f.describe(e).antialias){let e=l[a],n=this._depthResolveByResId[a]._id;d[a]!==e&&(d[a]=e,this._activePasses[e].depthResolves.push(i.handle),o[n]===-1&&(o[n]=e)),s[n]=t}else i.mode===`sample`&&i.handle._kind===`color`&&f.kind===`transient`&&l[a]!==-1&&!this._activePasses[l[a]].resolvesColor&&f.describe(e).antialias&&(this._activePasses[l[a]].resolvesColor=!0)}}for(let e=0;e<a;e++){let t=o[e];t!==-1&&(this._acquireAt[t].push(e),this._releaseAt[s[e]].push(e));let n=l[e];n!==-1&&this._resources[e].type===`color`&&this._activePasses[n].finishedColors.push(u[e])}let f=this._camerasSeen;f.clear();for(let e=i-1;e>=0;e--){let t=this._activePasses[e],n=t.pass.camera;if(!n?.renderTexture||f.has(n))continue;let r=this._cameraTarget(n);l[r.color._id]===e&&(f.add(n),t.copyCameras.push(n),t.finishedColors.push(r.texture))}}prepareCameras(e){jc(e.view3d.camera,e);for(let t=0;t<this._activePasses.length;t++){let n=this._activePasses[t].pass.camera;n&&(Ac(n,e),jc(n,e))}}execute(e){this._maybeResetRenderTargetCache(e),this._prepareDefaultTarget(e);let t=e.renderer,n=t.renderPipes.view3d,r=this._savedBind=t.renderTarget.getBindState(this._savedBind),i=r.target,a=!!r.flipY,o=this._bindOptions,s=t.renderTarget.isFrontFaceInverted(e.defaultTarget,a),c=s!==(t.type===m.WEBGL);e.defaultFrontFaceInverted=s;for(let t=0;t<this._activePasses.length;t++)this._activePasses[t].pass.prepare?.(e);for(let r=0;r<this._activePasses.length;r++){let s=this._activePasses[r],{pass:l}=s,u=this._acquireAt[r];for(let t=0;t<u.length;t++){let n=this._resources[u[t]],r=n.describe(e),i=h.getOptimalTexture(r);r.label&&(i.source.label=r.label),n.texture=i}let{target:d,flipY:f,frame:p}=this._resolveTarget(s,r,e,c,a);if(d===e.defaultTarget)e.activeTarget!==d&&(o.target=i,o.clear=R.NONE,o.frame=X(e.view3d.camera).frame,o.flipY=a,t.renderTarget.bind(o),e.activeTarget=d,e.activeViewport=e.viewport);else if(d!==null&&d!==e.activeTarget){let n=this._resolveClear(s,r);o.target=d,o.clear=n,o.frame=p??void 0,o.flipY=f,t.renderTarget.bind(o),(n&R.DEPTH)!==0&&s.depthHandle!==null&&s.depthHandle._id===this.sceneDepth._id&&(e.needsDepthClear=!1),e.activeTarget=d,p&&(e.activeViewport=vh(p,(d.colorTexture?.source??d.depthStencilTexture.source).resolution,fh))}let g=s.sampleAccesses,_=s.lastSampleSourceUids;for(let n=0;n<g.length;n++){let r=g[n],i=r.binding,a=r.handle;a._kind===`depth`&&this._depthResolvedAtByResId[a._id]!==-1&&(a=this._depthResolveByResId[a._id]);let o=this._bindResource(a,e);i.group.setResource(o,i.slot),i.styleSlot!==void 0&&i.group.setResource(o.style,i.styleSlot);let s=o,c=s?.source?.uid??s?.uid??-1;if(c!==_[n]&&(_[n]=c,t.type===m.WEBGPU&&l.bit!==void 0)){let t=e.view3d._meshBatches;for(let e=0;e<t.length;e++){let n=t[e].drawLists[l.bit];n&&n.gpuData.bundleDirtyId++}}}let v=d!==null&&l.camera&&l.camera!==e.view3d.camera?l.camera:null,y=v&&mc(v,e,e.activeViewport,this.resolution);if(v===null)l.render(e);else if(y){let t=e.activeViewport;n.setViewport(y),e.activeViewport=y,l.render(e),e.activeViewport=t,n.setViewport(t)}let b=s.depthResolves;for(let t=0;t<b.length;t++)this._resolveDepth(s,b[t],d,n,e);let x=b.length>0;!x&&s.resolvesColor&&(n.resolveColor(),x=!0);let S=s.copyCameras;for(let t=0;t<S.length;t++){let r=S[t],i=r.renderTexture,a=this._drawTarget(r,e),o=i.source.format;this._cameraTargetFormat(r)===o?n.copyColor(a,i,e):(!x&&a.target.colorTexture.source.antialias&&(n.resolveColor(),x=!0),n.outputColor(a,i,e,La(o)?null:e.view3d.toneMapping))}let C=s.finishedColors;for(let t=0;t<C.length;t++){let r=C[t],i=this.getTexture(r,e).source;!x&&i.antialias&&this._resources[r._id].kind===`transient`&&!this._cameraTargetColors.has(r._id)&&(n.resolveColor(),x=!0),i.autoGenerateMipmaps&&n.generateMips(r,e)}let w=this._releaseAt[r];for(let e=0;e<w.length;e++){let t=this._resources[w[e]];h.returnTexture(t.texture),t.texture=null}}t.renderTarget.bind(r),e.activeTarget=null,o.target=null,o.frame=void 0}unload(){if(!this._destroyed)for(let e=0;e<this._passes.length;e++)this._passes[e].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let e=0;e<this._passes.length;e++)this._passes[e].pass.destroy?.();this._renderTargetCache.destroy();for(let e=0;e<this._resources.length;e++){let t=this._resources[e];t.cachedTexture&&=(t.cachedTexture.destroy(!1),null),t.cachedDepthView&&(t.cachedDepthView.destroy(),t.cachedDepthView=null,t.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(e,t){let n=this.getTexture(e,t).source;if(e._kind!==`depth`)return n;let r=this._resources[e._id];return r.cachedDepthViewSource!==n&&(r.cachedDepthView?.destroy(),r.cachedDepthView=new ie(n,{aspect:`depth-only`}),r.cachedDepthViewSource=n),r.cachedDepthView}getTexture(e,t){let n=this._resources[e._id];if(n.kind===`transient`){if(n.texture===null)throw Error(`RenderGraph.getTexture: '${n.describe(t).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return n.texture}let r=n.getter(t);if(r instanceof I)return r;let i=r.source;return n.cachedTexture&&n.cachedTexture.source===i||(n.cachedTexture?.destroy(!1),n.cachedTexture=new I({source:i})),n.cachedTexture}_assertAttachmentLimits(e){let t=e.renderer;for(let n=0;n<this._passes.length;n++){let r=this._passes[n];if(r.colorHandles.length<2)continue;let i=[];for(let t=0;t<r.colorHandles.length;t++){let n=this._resources[r.colorHandles[t]._id];i.push(n.kind===`transient`?n.describe(e):n.getter(e).source)}ch(r.pass.name,i,t)}this._limitsChecked=!0}_attachmentSource(e,t){if(e.kind===`imported`)return e.getter(t).source;if(e.texture===null)throw Error(`RenderGraph._resolveTarget: a transient attachment has not been allocated`);return e.texture.source}_liveSource(e,t){return e.kind===`transient`&&e.texture===null?null:this._attachmentSource(e,t)}_importResource(e,t){let n=this._resources.length;return this._resources.push({kind:`imported`,type:e,getter:t,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:e,_id:n}}_ensureDepthResolve(e){let t=e._id;if(this._depthResolveByResId[t])return;let n=this._resources[t],r={width:0,height:0,format:dh,scaleMode:`nearest`};this._depthResolveByResId[t]=this._createTransient(`depth`,e=>{let t=n.describe(e);return r.width=t.width,r.height=t.height,r.format=t.format,r.label??=`${t.label??`depthTransient`}Resolve`,r})}_resolveDepth(e,t,n,r,i){if(n===null||e.depthHandle===null||e.depthHandle._id!==t._id)throw Error(`RenderGraph: pass "${e.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:a,source:o}=this.getTexture(t,i),s=this.getTexture(this._depthResolveByResId[t._id],i);_h.target=n,vh(a,o.resolution,_h.viewport),r.copyDepth(_h,s,i),_h.target=null}_createTransient(e,t){let n=this._resources.length;return this._resources.push({kind:`transient`,type:e,describe:t,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:e,_id:n}}_resolveTarget(e,t,n,r,i){let a=ph,o=e.attachments;if(o===null)return a.target=null,a.flipY=i,a.frame=null,a;let s=e.colorHandles,c=!1,l=null,u=i;if(o.colors)for(let e=0;e<s.length;e++){let t=s[e]._id,a=this._resources[t],d=this._attachmentSource(a,n);l===null&&a.kind===`transient`&&(l=a.texture.frame,u=this._cameraTargetColors.has(t)?i:r),o.colors[e].texture!==d&&(o.colors[e].texture=d,c=!0)}if(e.depthHandle!==null){let t=this._resources[e.depthHandle._id],i=this._attachmentSource(t,n);l===null&&t.kind===`transient`&&(l=t.texture.frame,u=r),o.depth.texture!==i&&(o.depth.texture=i,c=!0)}return a.flipY=u,(c||e.cachedTarget===null)&&(e.cachedTarget=this._renderTargetCache.get(o)),a.target=e.cachedTarget,o.colors&&a.target!==n.defaultTarget&&this._setColorAttachments(a.target,e,t),a.frame=l,a}_inputClamp(e,t,n){if(this._resources[e._id].kind!==`transient`)throw Error(`RenderGraph._inputClamp: resource ${e._id} is imported, not a transient`);let{frame:r,source:i}=this.getTexture(e,t),a=.5/i.pixelWidth,o=.5/i.pixelHeight;n[0]=a,n[1]=o,n[2]=r.width/i.pixelWidth-a,n[3]=r.height/i.pixelHeight-o}_invalidatePerPassTargets(){for(let e=0;e<this._passes.length;e++)this._passes[e].cachedTarget=null;for(let e of this._cameraTargets.values())e.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(e){e.defaultTarget.ensureDepthStencilTexture();let t=e.defaultTarget.colorTexture.source,n=e.defaultTarget.depthStencilTexture.source,r=this._defaultCacheKey;(r.colors[0].texture!==t||r.depth.texture!==n)&&(r.colors[0].texture=t,r.depth.texture=n,this._renderTargetCache.addToCache(r,e.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,e.defaultTarget))}_setColorAttachments(e,t,n){let r=e.colorAttachments,i=r.length>1;for(let e=0;e<r.length;e++){let a=r[e],o=t.colorHandles[e]._id,s=this._clearValueById[o];if(a.clearValue!==s&&(a.clearValue=s),i){let e=this._effectiveLoadOp(o,n);a.loadOp!==e&&(a.loadOp=e)}}}_resolveClear(e,t){let n=e.record.accesses,r=!1,i=!1;for(let e=0;e<n.length;e++){let a=n[e];a.mode===`write_attachment`&&this._effectiveLoadOp(a.handle._id,t)===`clear`&&(a.handle._kind===`color`?r=!0:a.handle._kind===`depth`&&(i=!0))}return r&&i?R.ALL:r?R.COLOR:i?R.DEPTH:R.NONE}_effectiveLoadOp(e,t){return this._firstWriterByResId[e]===t&&(this._resources[e].kind===`transient`||e===this.defaultDepth._id)?`clear`:`load`}_maybeResetRenderTargetCache(e){let t=e.defaultTarget.colorTexture.source,n=e.defaultTarget.depthStencilTexture?.source,r=t.uid,i=n?n.uid:-1,a=this._lastColorUid!==-1&&r!==this._lastColorUid,o=this._lastDepthUid!==-1&&i!==this._lastDepthUid,s=this._lastWidth!==-1&&(t.pixelWidth!==this._lastWidth||t.pixelHeight!==this._lastHeight);(a||o||s)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=I.EMPTY.source,this._defaultCacheKey.depth.texture=I.EMPTY.source),this._lastColorUid=r,this._lastDepthUid=i,this._lastWidth=t.pixelWidth,this._lastHeight=t.pixelHeight}_releaseTransients(){for(let e=0;e<this._passes.length;e++){let t=this._passes[e].sampleAccesses;for(let e=0;e<t.length;e++){let n=t[e];if(this._resources[n.handle._id].kind!==`transient`)continue;let r=n.binding,i=n.handle._kind===`depth`?Se:I.EMPTY.source;r.group.setResource(i,r.slot),r.styleSlot!==void 0&&r.group.setResource(I.EMPTY.source.style,r.styleSlot)}}}},bh={name:`background`,attributes:{aPosition:`float32x3`},interStage:{vDir:`vec3<f32>`},bindings:{background:{uCube:`texture_cube<f32>`,uCubeSampler:`sampler`}}},xh={name:`backgroundGradient`,attributes:{aPosition:`float32x3`},interStage:{vDir:`vec3<f32>`},bindings:{background:{uSkyColor:`vec3<f32>`,uGroundColor:`vec3<f32>`,uUp:`vec3<f32>`}}},Sh=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,Ch={vertex:Sh,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},wh={vertex:Sh,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function Th(){let e=[],t=t=>{let n=[0,1,2,0,2,3];for(let r=0;r<n.length;r++){let i=t[n[r]];e.push(i[0],i[1],i[2])}};return t([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),t([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),t([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),t([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),t([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),t([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new _({attributes:{aPosition:e}})}function Eh(){let e=new L;return e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=!1,e}var Dh=`
@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;

  output.vDir = input.aPosition;

  var view = camera.uViewMatrix;
  view[3] = vec4<f32>(0.0, 0.0, 0.0, view[3].w);

  let clip = camera.uProjectionMatrix * view * vec4<f32>(input.aPosition, 1.0);
  output.position = vec4<f32>(clip.x, clip.y, clip.w, clip.w);

  return output;
}
`,Oh={bindGroups:[{name:`global`,ubo:!0},`camera`,`background`],gpu:`
{{header}}
${Dh}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:Ch},kh={bindGroups:[{name:`global`,ubo:!0},`camera`,`background`],gpu:`
{{header}}
${Dh}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:wh},Ah=class extends rn{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(e){super({renderer:e.renderer,name:`background`,description:`Draws the View3D cubemap, hemisphere or colour background behind scene geometry.`,bit:J.BACKGROUND,camera:e.camera,attachedOutputs:e.attachedOutputs}),this._geometry=Th(),this._state=Eh(),this._cubeBindGroup=new s({uCube:ve.source,uCubeSampler:ve.source.style}),this._gradientUniforms=new u({uSkyColor:{value:this._skyColor,type:`vec3<f32>`},uGroundColor:{value:this._groundColor,type:`vec3<f32>`},uUp:{value:this._up,type:`vec3<f32>`}}),this._gradientBindGroup=new s({background:this._gradientUniforms})}setup(e){this._writeTarget(e)}condition(e){return e.view3d.background!==null}render(e){let{view3d:t}=e,n=t.background;if(n===null)return;let r,i,a,o=null;n instanceof F?(r=bh,o=Ia(!La(n.source.format)),i=Oh,this._cubeBindGroup.setResource(n.source,`uCube`),this._cubeBindGroup.setResource(n.source.style,`uCubeSampler`),a=this._cubeBindGroup):(r=xh,i=kh,typeof n==`number`?(tr(this._skyColor,0,B.shared.setValue(n)),this._groundColor.set(this._skyColor),this._up.fill(0)):lr(n,this._skyColor,this._groundColor,this._up),a=this._gradientBindGroup);let s=t._toneMappingBit;if(this._shader&&(this._cachedToneBit!==s||this._cachedBackgroundBit!==r||this._cachedDecodeBit!==o)&&(this._shader.destroy(),this._shader=null),!this._shader){let e=[r];o&&e.push(o),s&&e.push(s),this._shader=this.pipe.renderer.material3d.compilePassShader(e,i),this._cachedToneBit=s,this._cachedBackgroundBit=r,this._cachedDecodeBit=o,r===xh&&(this._cubeBindGroup.setResource(ve.source,`uCube`),this._cubeBindGroup.setResource(ve.source.style,`uCubeSampler`))}this._shader.groups[0]=e.globalBindGroup,this._shader.groups[1]=X(this.camera??t.camera).bindGroup,this._shader.groups[2]=a,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}},jh=class extends rn{_forward;cullResults=new od;constructor(e){super(e),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&J.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:e.sort,cache:e.cache},this._updatesViewKey=e.sort===`key`}setup(e){this._writeTarget(e)}condition(e){let t=e.view3d._meshBatches;for(let e=0;e<t.length;e++){let n=t[e].drawLists[this.bit];if(n&&n.view.count>0)return!0}return!1}prepare(e){this.pipe.prepareForward(this._forward,e)}render(e){this.pipe.renderForward(this._forward,e)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}},Mh=class extends jh{opaqueColorHandle;opaqueDepthHandle;constructor(e){super({renderer:e.renderer,name:`blendedRefraction`,description:`Draws distance-sorted refractive materials using opaque color and depth copies.`,bit:J.BLENDED_REFRACTION,sort:`distance`,camera:e.camera}),this.opaqueColorHandle=e.opaqueColorHandle,this.opaqueDepthHandle=e.opaqueDepthHandle}setup(e){e.writeColor(e.targetColor),e.readDepthAttachment(e.targetDepth),e.sample(this.opaqueColorHandle,e.globalTextureBindings.opaqueColor),e.sample(this.opaqueDepthHandle,e.globalTextureBindings.opaqueDepth)}},Nh=class extends rn{opaqueDepthHandle;constructor(e){super({renderer:e.renderer,name:`copyDepth`,description:`Copies opaque depth into a texture for later screen-space sampling.`,bit:J.NONE,camera:e.camera}),this.opaqueDepthHandle=e.opaqueDepthHandle}setup(e){e.read(e.targetDepth),e.produce(this.opaqueDepthHandle)}render(e){let t=e.view3d._graph;this.pipe.copyDepth(t._drawTarget(this.camera,e),t.getTexture(this.opaqueDepthHandle,e),e)}},Ph=class extends rn{opaqueColorHandle;_backBufferWarned=!1;constructor(e){super({renderer:e.renderer,name:`copyOpaque`,description:`Copies opaque color for transmission and refraction passes to sample.`,bit:J.NONE,camera:e.camera}),this.opaqueColorHandle=e.opaqueColorHandle}setup(e){e.read(e.targetColor),e.produce(this.opaqueColorHandle)}render(e){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let e=this.pipe.renderer;e.type===m.WEBGL&&!e.backBuffer.useBackBuffer&&Tn(`pixijs-3d-copy-opaque-backbuffer-${e.uid}`,`[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.`)}let t=e.view3d._graph;this.pipe.copyColor(t._drawTarget(this.camera,e),t.getTexture(this.opaqueColorHandle,e),e)}},Fh=class extends rn{constructor(e){super({renderer:e.renderer,name:`depthClear`,description:`Clears this View3D depth region before scene geometry renders.`,bit:J.NONE,camera:e.camera,attachedOutputs:e.attachedOutputs})}setup(e){this._writeTarget(e)}render(e){if(!this.camera){if(!e.needsDepthClear)return;e.needsDepthClear=!1}this.pipe.clearDepth(e)}},Ih=class extends jh{constructor(e){super({renderer:e.renderer,name:`opaque`,description:`Draws opaque scene geometry into scene color and depth.`,bit:J.OPAQUE,sort:`key`,camera:e.camera,attachedOutputs:e.attachedOutputs})}},Lh=class extends jh{opaqueColorHandle;constructor(e){super({renderer:e.renderer,name:`transmission`,description:`Draws transmissive materials using the opaque scene color behind them.`,bit:J.TRANSMISSION,sort:`key`,camera:e.camera,attachedOutputs:e.attachedOutputs}),this.opaqueColorHandle=e.opaqueColorHandle}setup(e){super.setup(e),e.sample(this.opaqueColorHandle,e.globalTextureBindings.opaqueColor)}},Rh=class extends jh{constructor(e){super({renderer:e.renderer,name:`transparent`,description:`Draws distance-sorted transparent scene geometry after opaque and refractive content.`,bit:J.TRANSPARENT,sort:`distance`,camera:e.camera,attachedOutputs:e.attachedOutputs})}},zh={name:`envSourceCube`,gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}},Bh={name:`envSourceDefault`,gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}},Vh={name:`envSourceHemisphere`,gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}},Hh={name:`exp2Fog`,interStage:{vFogDepth:`f32`},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogD = global.uFogParams.z * input.vFogDepth;
  let fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogD = uFogParams.z * vFogDepth;
  float fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}},Uh={name:`exponentialFog`,interStage:{vFogDepth:`f32`},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}},Wh={name:`linearFog`,interStage:{vFogDepth:`f32`},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}},Gh=24;function Kh(e,t,n){t.set(e.cameraData.viewProjection.elements,n),t[n+16]=e.bias,t[n+17]=e.normalBias,t[n+18]=e.mapSize,t[n+19]=e.cascadeCount;let r=e.splits;t[n+20]=r?.[0]??1e30,t[n+21]=r?.[1]??1e30,t[n+22]=r?.[2]??1e30,t[n+23]=r?.[3]??1e30}var qh=class{data=new Float32Array(16*Gh);_count=0;get count(){return this._count}reset(){this._count=0}add(e){Kh(e,this.data,this._count*Gh),this._count++}},Jh=new Set([`r8unorm`,`rg8unorm`,`rgba8unorm`,`rgba8unorm-srgb`,`bgra8unorm`,`rgb10a2unorm`,`r16float`,`rg16float`,`rgba16float`,`rg11b10ufloat`]);function Yh(e,t){return t===`rgba8unorm`&&e.type===m.WEBGL?!1:Jh.has(t)}var Xh=class e{origin;direction;type=`ray`;constructor(e,t){this.origin=e===void 0?new G:e,this.direction=t===void 0?new G(0,0,-1):t}set(e,t){return this.origin.copyFrom(e),this.direction.copyFrom(t),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new e().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,t){return t||=new G,t.x=this.origin.x+this.direction.x*e,t.y=this.origin.y+this.direction.y*e,t.z=this.origin.z+this.direction.z*e,t}closestPointToPoint(e,t){t||=new G;let n=e.x-this.origin.x,r=e.y-this.origin.y,i=e.z-this.origin.z,a=n*this.direction.x+r*this.direction.y+i*this.direction.z;return a<0?t.copyFrom(this.origin):t.copyFrom(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=e.x-this.origin.x,n=e.y-this.origin.y,r=e.z-this.origin.z,i=t*this.direction.x+n*this.direction.y+r*this.direction.z;if(i<0)return this.origin.distanceToSquared(e);let a=this.origin.x+this.direction.x*i,o=this.origin.y+this.direction.y*i,s=this.origin.z+this.direction.z*i,c=a-e.x,l=o-e.y,u=s-e.z;return c*c+l*l+u*u}intersectSphere(e,t){let n=this.intersectSphereT(e);return n===-1?null:this.at(n,t)}intersectSphereT(e){if(e.radius<0)return-1;let t=e.center.x-this.origin.x,n=e.center.y-this.origin.y,r=e.center.z-this.origin.z,i=t*this.direction.x+n*this.direction.y+r*this.direction.z,a=t*t+n*n+r*r-i*i,o=e.radius*e.radius;if(a>o)return-1;let s=Math.sqrt(o-a),c=i-s,l=i+s;return l<0?-1:c<0?l:c}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,t){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?(t||=new G,t.copyFrom(this.origin)):null;let r=-e.distanceToPoint(this.origin)/n;return r<0?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n=this.intersectBoxT(e);return n===-1?null:this.at(n,t)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,t=this){return t!==this&&t.copyFrom(this),t.origin.applyAffineMatrix4(e),t.direction.transformDirection(e),t}intersectBoxT(e){let t=1/this.direction.x,n=1/this.direction.y,r=1/this.direction.z,i=this.origin,a,o,s,c,l,u;return t>=0?(a=(e.min.x-i.x)*t,o=(e.max.x-i.x)*t):(a=(e.max.x-i.x)*t,o=(e.min.x-i.x)*t),n>=0?(s=(e.min.y-i.y)*n,c=(e.max.y-i.y)*n):(s=(e.max.y-i.y)*n,c=(e.min.y-i.y)*n),a>c||s>o||((s>a||Number.isNaN(a))&&(a=s),(c<o||Number.isNaN(o))&&(o=c),r>=0?(l=(e.min.z-i.z)*r,u=(e.max.z-i.z)*r):(l=(e.max.z-i.z)*r,u=(e.min.z-i.z)*r),a>u||l>o)||((l>a||Number.isNaN(a))&&(a=l),(u<o||Number.isNaN(o))&&(o=u),o<0)?-1:a>=0?a:o}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}},Zh=class e{x=0;y=0;static get shared(){return Qh.x=0,Qh.y=0,Qh}constructor(e=0,t=0){this.x=e,this.y=t}set(e=0,t=e){return this.x=e,this.y=t,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new e(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}add(e,t=this){return t.x=this.x+e.x,t.y=this.y+e.y,t}subtract(e,t=this){return t.x=this.x-e.x,t.y=this.y-e.y,t}multiply(e,t=this){return t.x=this.x*e.x,t.y=this.y*e.y,t}multiplyScalar(e,t=this){return t.x=this.x*e,t.y=this.y*e,t}divide(e,t=this){return t.x=this.x/e.x,t.y=this.y/e.y,t}divideScalar(e,t=this){return this.multiplyScalar(1/e,t)}addScaledVector(e,t,n=this){return n.x=this.x+e.x*t,n.y=this.y+e.y*t,n}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,t=this){return t.x=Math.min(this.x,e.x),t.y=Math.min(this.y,e.y),t}max(e,t=this){return t.x=Math.max(this.x,e.x),t.y=Math.max(this.y,e.y),t}clamp(e,t,n=this){return n.x=W(this.x,e.x,t.x),n.y=W(this.y,e.y,t.y),n}normalize(e=this){let t=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*t,e.y=this.y*t,e}setLength(e,t=this){let n=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return t.x=this.x*n,t.y=this.y*n,t}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let t=this.x-e.x,n=this.y-e.y;return Math.sqrt(t*t+n*n)}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,t=this){let n=this.x,r=this.y,i=e.elements;return t.x=i[0]*n+i[3]*r+i[6],t.y=i[1]*n+i[4]*r+i[7],t}rotate(e,t=this){let n=Math.cos(e),r=Math.sin(e),i=this.x,a=this.y;return t.x=i*n-a*r,t.y=i*r+a*n,t}rotateAround(e,t,n=this){let r=Math.cos(t),i=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return n.x=a*r-o*i+e.x,n.y=a*i+o*r+e.y,n}},Qh=new Zh;function $h(){return{point:new G,normal:new G,uv:new Zh,distance:-1,triangleIndex:-1}}function eg(){return{target:null,point:new G,localPoint:new G,normal:new G,uv:new Zh,distance:-1,triangleIndex:-1}}function tg(e,t){t.target=e.target,t.point.copyFrom(e.point),t.localPoint.copyFrom(e.localPoint),t.normal.copyFrom(e.normal),t.uv.copyFrom(e.uv),t.distance=e.distance,t.triangleIndex=e.triangleIndex}var ng=1e-7;function rg(e,t,n,r=1/0){if(t.topology!==`triangle-list`)return-1;let i=t.bounds3D,a=e.intersectBoxT(i);if(a===-1||a>=r&&!i.containsPoint(e.origin))return-1;let o=t.attributes.aPosition;if(!o)return-1;let s=o.buffer.data;if(!(s instanceof Float32Array))return-1;let c=t.indexBuffer,l=c?c.data:null,u=l?l.length/3:s.length/9,d=e.origin.x,f=e.origin.y,p=e.origin.z,m=e.direction.x,h=e.direction.y,g=e.direction.z,_=r,v=-1,y=0,b=0,x=0,S=0,C=0;for(let e=0;e<u;e++){let t=l?l[e*3]:e*3,n=l?l[e*3+1]:e*3+1,r=l?l[e*3+2]:e*3+2,i=s[t*3],a=s[t*3+1],o=s[t*3+2],c=s[n*3],u=s[n*3+1],w=s[n*3+2],T=s[r*3],E=s[r*3+1],D=s[r*3+2],O=c-i,k=u-a,A=w-o,j=T-i,M=E-a,N=D-o,ee=h*N-g*M,te=g*j-m*N,P=m*M-h*j,F=O*ee+k*te+A*P;if(F>-1e-7&&F<ng)continue;let I=1/F,L=d-i,R=f-a,ne=p-o,re=I*(L*ee+R*te+ne*P);if(re<0||re>1)continue;let z=R*A-ne*k,B=ne*O-L*A,ie=L*k-R*O,ae=I*(m*z+h*B+g*ie);if(ae<0||re+ae>1)continue;let oe=I*(j*z+M*B+N*ie);oe<ng||oe>=_||(_=oe,v=e,y=re,b=ae,x=k*N-A*M,S=A*j-O*N,C=O*M-k*j)}if(v<0)return-1;let w=Math.sqrt(x*x+S*S+C*C);w>0?n.normal.set(x/w,S/w,C/w):n.normal.set(0,0,0),n.point.set(d+m*_,f+h*_,p+g*_),n.distance=_,n.triangleIndex=v;let T=t.attributes.aUV?.buffer.data;if(T instanceof Float32Array&&l){let e=l[v*3],t=l[v*3+1],r=l[v*3+2],i=1-y-b;n.uv.x=T[e*2]*i+T[t*2]*y+T[r*2]*b,n.uv.y=T[e*2+1]*i+T[t*2+1]*y+T[r*2+1]*b}else if(T instanceof Float32Array){let e=v*3,t=v*3+1,r=v*3+2,i=1-y-b;n.uv.x=T[e*2]*i+T[t*2]*y+T[r*2]*b,n.uv.y=T[e*2+1]*i+T[t*2+1]*y+T[r*2+1]*b}else n.uv.x=y,n.uv.y=b;return _}function ig(e){if(e instanceof qo){let t=e.center,n=Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)+Math.max(e.radius,0);return n*n}if(e instanceof q||e instanceof vd){let{min:t,max:n}=e instanceof vd?e.bounds3D:e,r=Math.max(t.x*t.x,n.x*n.x),i=Math.max(t.y*t.y,n.y*n.y),a=Math.max(t.z*t.z,n.z*n.z);return r+i+a}return e.boundingRadiusSq}function ag(e,t,n,r=1/0){if(t instanceof q){let r=e.intersectBoxT(t);return r===-1?-1:(e.at(r,n.point),n.distance=r,n.normal.set(0,0,0),n.uv.x=0,n.uv.y=0,n.triangleIndex=-1,r)}if(t instanceof qo){let r=e.intersectSphereT(t);return r===-1?-1:(e.at(r,n.point),n.distance=r,n.normal.set(0,0,0),n.uv.x=0,n.uv.y=0,n.triangleIndex=-1,r)}return t instanceof vd?rg(e,t,n,r):t.raycast(e,n)}var og={};function sg(e){let t=e,n=t._pick3D;return n===void 0&&(n=t._pick3D={token:og,hit:eg(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(t,cg)),n}var cg={hit3D:{configurable:!0,get(){let e=sg(this);return e.token===this.nativeEvent&&e.hasHit?e.hit:null}},target3D:{configurable:!0,get(){let e=sg(this);return e.token===this.nativeEvent?e.target:null}},currentTarget3D:{configurable:!0,get(){let e=sg(this);return e.token===this.nativeEvent?e.currentTarget:null}}};Object.defineProperties(C.prototype,cg);var lg=[`pointerdown`,`pointerup`,`pointermove`,`pointerupoutside`,`pointerout`,`pointerover`,`pointertap`,`click`,`tap`,`rightclick`,`contextmenu`,`mousedown`,`mouseup`,`mousemove`,`mouseupoutside`,`rightdown`,`rightup`,`rightupoutside`,`touchstart`,`touchmove`,`touchend`,`touchendoutside`],ug=200,dg=6e4,fg=Object.create(null);for(let e of[...lg,`mouseover`,`mouseout`,`wheel`])e.endsWith(`outside`)||(fg[e]={onKey:`on`+e,captureKey:e+`capture`});function pg(e,t,n){let r=e,i=e._events[t];if(i){if(`fn`in i)i.once&&r.removeListener(t,i.fn,void 0,!0),i.fn.call(i.context,n);else for(let e=0,a=i.length;e<a&&!n.propagationImmediatelyStopped;e++)i[e].once&&r.removeListener(t,i[e].fn,void 0,!0),i[e].fn.call(i[e].context,n)}}var mg=0,hg=1,gg=2,_g=3;function vg(e,t){return e[t]}var yg=!1;j.register({clear:()=>{yg=!1}});function bg(e){if(e.length===0)return null;let t=e[0];for(let n=1;n<e.length&&e[n].parent===t;n++)t=e[n];return t}var xg=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(e,t)=>{let n=this._hitAreaShape;return n!==null&&!n.contains(e,t)?(this._currentPick3D=null,!1):this._containsPoint(e,t)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=og;_movePick3D=null;_cursorFallback;_lastHit=eg();_raycastHit=eg();_scratchWorldRay=new Xh;_scratchGlobal=new Zh;_scratchLocalRay=new Xh;_scratchNormalMatrix=new K;_scratchWorldPoint=new G;_scratchCenter=new G;_scratchHit=$h();_scratchClipRay=new Xh;_scratchClipPoint=new G;constructor(e){this._view=e,e.eventMode=`static`;for(let t of lg)e.on(t,e=>this._dispatch3DEvent(t,e));e.on(`wheel`,e=>this._forwardToPick(e,`wheel`,this._currentPick3D)),e.on(`globalpointermove`,e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,t]of this._pointerRecords)this._freePointerRecord(e,t);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let e=this._interactiveList;for(let t=0;t<e.length;t++)e[t]._pickIndex=-1;e.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=og,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(e){this._cursorFallback=e}_containsPoint(e,t){if(!yg&&ee.defaultEventMode!==void 0&&(yg=!0,ee.defaultEventMode!==`passive`&&V(`The renderer eventMode default ('${ee.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(e,t))return this._currentPick3D=null,!1;let n=this._view;return n.worldTransform.apply(this._scratchGlobal.set(e,t),this._scratchGlobal),n.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(e,t){let n=this._view,r=n.width,i=n.height,a=(e+n.anchor.x*r)/r,o=(t+n.anchor.y*i)/i;return a>=0&&a<=1&&o>=0&&o<=1}_raycast(e,t){let n=this._view,r=n.worldTransform.applyInverse(e,this._scratchGlobal);if(!this._inViewRect(r.x,r.y))return null;n.screenToRay(e,this._scratchWorldRay,!0);let i=t??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,i)?(t||(this._raycastHit=eg()),i):null}_addInteractive(e){e._pickIndex===-1&&(e._pickIndex=this._interactiveList.push(e)-1,e._eventMode===`dynamic`&&this._changeDynamicCount(1))}_removeInteractive(e,t=e._eventMode===`dynamic`){let n=e._pickIndex;if(n===-1)return;let r=this._interactiveList,i=r.pop();i!==e&&(r[n]=i,i._pickIndex=n),e._pickIndex=-1,this._clearPickState(e),t&&this._changeDynamicCount(-1)}_changeDynamicCount(e){this._dynamicPickCount+=e;let t=this._dynamicPickCount>0?`dynamic`:`static`,n=this._view.eventMode;(n===`static`||n===`dynamic`)&&n!==t&&(this._view.eventMode=t)}_clearPickState(e){this._currentPick3D===e&&(this._currentPick3D=null),this._movePick3D===e&&(this._movePick3D=null)}_pickWithWorldRay(e,t){let n=this._interactiveList,r=e.origin.x,i=e.origin.y,a=e.origin.z,o=this._clipVolumeCount>0?++mg:0,s=1/0,c=null,l=null,u=!1;for(let d=0;d<n.length;d++){let f=n[d],p=f._hitVolumeResolved??f._getDefaultHitVolume();if(!p||f._worldVisible===0)continue;let m=f.worldTransform.elements;this._scratchCenter.set(m[12],m[13],m[14]);let h=ig(p)*f._getWorldScaleSq();if(e.distanceSqToPoint(this._scratchCenter)>h||o!==0&&!this._passesClipPrefilter(f,e,o))continue;let g=this._toLocalRay(e,f._getInverseWorldTransform());if(ag(this._scratchLocalRay,p,this._scratchHit,s*g)<0)continue;this._scratchHit.point.applyAffineMatrix4(f.worldTransform,this._scratchWorldPoint);let _=this._scratchWorldPoint.x-r,v=this._scratchWorldPoint.y-i,y=this._scratchWorldPoint.z-a,b=Math.sqrt(_*_+v*v+y*y);if(b>=s)continue;let x=this._resolvePickTarget(f,this._scratchWorldPoint);x&&(s=b,c=x,l=f,u=this._scratchHit.triangleIndex!==-1,t.point.copyFrom(this._scratchWorldPoint),t.localPoint.copyFrom(this._scratchHit.point),t.normal.copyFrom(this._scratchHit.normal),t.uv.copyFrom(this._scratchHit.uv),t.triangleIndex=this._scratchHit.triangleIndex)}return c?(u?(l._getInverseWorldTransform().transpose(this._scratchNormalMatrix),t.normal.transformDirection(this._scratchNormalMatrix)):t.normal.set(0,0,0),t.target=c,t.distance=s,!0):!1}_toLocalRay(e,t){let n=this._scratchLocalRay;e.origin.applyAffineMatrix4(t,n.origin);let r=e.direction,i=t.elements,a=i[0]*r.x+i[4]*r.y+i[8]*r.z,o=i[1]*r.x+i[5]*r.y+i[9]*r.z,s=i[2]*r.x+i[6]*r.y+i[10]*r.z,c=Math.sqrt(a*a+o*o+s*s)||1,l=1/c;return n.direction.x=a*l,n.direction.y=o*l,n.direction.z=s*l,c}_resolvePickTarget(e,t=null){let n=t!==null&&this._clipVolumeCount>0,r=e.isInteractive()?e:null,i=e.parent;for(;i;){if(!i._interactiveChildren||i._eventMode===`none`||n&&i._hitVolumeInput!==null&&!this._clipContains(i,t))return null;r===null&&i.isInteractive()&&(r=i),i=i.parent}return r}_passesClipPrefilter(e,t,n){let r=e.parent;for(;r;){let e=r._hitVolumeInput===null?null:r._hitVolumeResolved;if(e!==null){if(r._clipRayStamp!==n){r._clipRayStamp=n;let i=t.applyMatrix4(r._getInverseWorldTransform(),this._scratchClipRay);e instanceof q?r._clipRayHit=i.intersectBoxT(e)!==-1:e instanceof qo?r._clipRayHit=i.intersectSphereT(e)!==-1:e instanceof vd?r._clipRayHit=i.intersectBoxT(e.bounds3D)!==-1:r._clipRayHit=!0}if(!r._clipRayHit)return!1}r=r.parent}return!0}_clipContains(e,t){let n=e._hitVolumeResolved;if(n===null)return!0;let r=t.applyAffineMatrix4(e._getInverseWorldTransform(),this._scratchClipPoint);return n instanceof q||n instanceof qo?n.containsPoint(r):n instanceof vd?n.bounds3D.containsPoint(r):n.containsPoint===void 0||n.containsPoint(r)}_dispatch3DEvent(e,t){switch(e){case`pointerout`:{let e=this._pointerRecords.get(t.pointerId),n=!1;if(e){e.lastEventTime=t.timeStamp;let r=e.overPath?bg(e.overPath):null;if(e.overPath&&=(this._releasePath(e.overPath),null),this._writeFields(t,r,null),r){let e=t.pointerType===`mouse`||t.pointerType===`pen`;n=this._emit3DChain(t,`pointerout`,r),e&&this._emit3DChain(t,`mouseout`,r),this._emitEnterLeaveWalk(t,r,null,!1,e)}e.heldPressCount===0&&this._freePointerRecord(t.pointerId,e)}else this._writeFields(t,null,null);this._currentPick3D=null,n&&this._stopViewPropagation(t);return}case`pointerover`:{let e=this._currentPick3D;if(!e){this._writeFields(t,null,null);return}let n=this._getPointerRecord(t.pointerId,t.timeStamp),r=t.pointerType===`mouse`||t.pointerType===`pen`;this._writeFields(t,e,e);let i=this._emit3DChain(t,`pointerover`,e);r&&this._emit3DChain(t,`mouseover`,e),this._emitEnterLeaveWalk(t,e,null,!0,r),n.overPath&&this._releasePath(n.overPath),n.overPath=this._capturePath(e),i&&this._stopViewPropagation(t);return}case`pointerdown`:{let n=this._currentPick3D,r=this._getPointerRecord(t.pointerId,t.timeStamp),i=t.button??0,a=r.pressPathByButton[i];a?this._releasePath(a):r.heldPressCount++,r.pressPathByButton[i]=n?this._capturePath(n):this._acquirePath(),r.clickToken=og,this._forwardToPick(t,e,n);return}case`pointermove`:{let n=this._currentPick3D;this._movePickToken=t.nativeEvent,this._movePick3D=n;let r=this._pointerRecords.get(t.pointerId);if(!r&&n&&(r=this._getPointerRecord(t.pointerId,t.timeStamp)),r){r.lastEventTime=t.timeStamp;let e=r.overPath?bg(r.overPath):null;if(e!==n){let i=t.pointerType===`mouse`||t.pointerType===`pen`;e&&(this._writeFields(t,e,n),this._emit3DChain(t,`pointerout`,e),i&&this._emit3DChain(t,`mouseout`,e),this._isInChain(e,n)||this._emitEnterLeaveWalk(t,e,n,!1,i)),n&&(this._writeFields(t,n,n),this._emit3DChain(t,`pointerover`,n),i&&this._emit3DChain(t,`mouseover`,n),e&&this._isInChain(n,e)||this._emitEnterLeaveWalk(t,n,e,!0,i)),r.overPath&&this._releasePath(r.overPath),r.overPath=n?this._capturePath(n):null}}this._forwardToPick(t,e,n);return}case`pointerup`:{let n=this._currentPick3D,r=n?this._capturePath(n):null,i=!1;this._writeFields(t,n,n),n&&(i=this._emit3DChain(t,e,n,r)),this._reconcileRelease(t,r,!0),r&&this._releasePath(r),i&&this._stopViewPropagation(t);return}case`pointerupoutside`:this._writeFields(t,null,null),this._reconcileRelease(t,null,!1);return;case`mouseupoutside`:case`rightupoutside`:case`touchendoutside`:return;case`click`:case`rightclick`:case`tap`:case`pointertap`:{let n=this._pointerRecords.get(t.pointerId);if(n&&n.clickToken===t.nativeEvent){let r=n.clickTarget3D;if(this._writeFields(t,r,this._currentPick3D),!r)return;let i=t.detail;t.detail=n.clickDetail;let a;try{a=this._emit3DChain(t,e,r)}finally{t.detail=i}a&&this._stopViewPropagation(t);return}this._forwardToPick(t,e,this._currentPick3D);return}case`mousedown`:case`rightdown`:case`touchstart`:case`mousemove`:case`touchmove`:case`mouseup`:case`rightup`:case`touchend`:case`contextmenu`:this._forwardToPick(t,e,this._currentPick3D);return}}_forwardToPick(e,t,n){this._writeFields(e,n,n),n&&this._emit3DChain(e,t,n)&&this._stopViewPropagation(e)}_reconcileRelease(e,t,n){let r=this._pointerRecords.get(e.pointerId);r&&(r.lastEventTime=e.timeStamp);let i=e.button??0,a=r?r.pressPathByButton[i]:null;if(!r||!a)return;let o=bg(a);r.pressPathByButton[i]=null,r.heldPressCount--,this._releasePath(a);let s=o;o&&(t===null||!t.includes(o))&&(s=this._emitUpOutsideWalk(e,o,t)),n?(r.clickTarget3D=s,r.clickDetail=s?this._countClick(e.pointerId,i,s):0,r.clickToken=e.nativeEvent):r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}_emitUpOutsideWalk(e,t,n){let r=e.pointerType,i=null,a=``;r===`touch`?(i=`touchendoutside`,a=`ontouchendoutside`):(r===`mouse`||r===`pen`)&&(i=e.button===2?`rightupoutside`:`mouseupoutside`,a=e.button===2?`onrightupoutside`:`onmouseupoutside`);let o=sg(e),s=e,c=s.type,l=e.target,u=e.currentTarget,d=o.target,f=o.currentTarget,p=e.path,m=e.eventPhase,h=e.propagationStopped,g=e.propagationImmediatelyStopped;e.propagationStopped=!1,e.propagationImmediatelyStopped=!1,e.eventPhase=_g,e.target=t,o.target=t;let _=t;try{for(;_&&(n===null||!n.includes(_));)_.isInteractive()&&(e.currentTarget=_,o.currentTarget=_,s.type=`pointerupoutside`,vg(_,`onpointerupoutside`)?.call(_,e),pg(_,`pointerupoutside`,e),i&&(s.type=i,vg(_,a)?.call(_,e),pg(_,i,e))),_=_.parent}finally{s.type=c,e.target=l,e.currentTarget=u,o.target=d,o.currentTarget=f,e.path=p,e.eventPhase=m,e.propagationStopped=h,e.propagationImmediatelyStopped=g}return _}_isInChain(e,t){let n=t;for(;n;){if(n===e)return!0;n=n.parent}return!1}_countClick(e,t,n){let r=performance.now(),i=this._clickHistories.get(e);i||(this._sweepClickHistories(r),i=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(e,i)),i.lastClickTime=r;let a=i.byButton[t];return a||=i.byButton[t]={clickCount:0,target:null,timeStamp:0},a.target===n&&r-a.timeStamp<ug?a.clickCount++:a.clickCount=1,a.target=n,a.timeStamp=r,a.clickCount}_sweepClickHistories(e){for(let[t,n]of this._clickHistories)if(e-n.lastClickTime>=ug){let e=n.byButton;for(let t=0;t<e.length;t++){let n=e[t];n&&(n.clickCount=0,n.target=null,n.timeStamp=0)}this._clickHistoryPool.push(n),this._clickHistories.delete(t)}}_stopViewPropagation(e){e.propagationStopped=!0,e.propagationImmediatelyStopped=!0}_getPointerRecord(e,t){let n=this._pointerRecords.get(e);return n||(this._sweepStaleRecords(t),n=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:og},this._pointerRecords.set(e,n)),n.lastEventTime=t,n}_sweepStaleRecords(e){for(let[t,n]of this._pointerRecords)e-n.lastEventTime>=dg&&this._freePointerRecord(t,n)}_freePointerRecord(e,t){this._pointerRecords.delete(e);let n=t.pressPathByButton;for(let e=0;e<n.length;e++){let t=n[e];t&&(this._releasePath(t),n[e]=null)}t.heldPressCount=0,t.overPath&&=(this._releasePath(t.overPath),null),t.clickTarget3D=null,t.clickDetail=0,t.clickToken=og,this._recordPool.push(t)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(e){e.length=0,this._pathPool.push(e)}_capturePath(e){let t=this._acquirePath(),n=e;for(;n;)t.push(n),n=n.parent;return t.reverse(),t}_writeFields(e,t,n){let r=sg(e);n!==null&&tg(this._lastHit,r.hit),r.hasHit=n!==null,r.target=t,r.token=e.nativeEvent}_emit3DChain(e,t,n,r){let i=sg(e),a=e,o=a.type,s=e.target,c=e.currentTarget,l=i.currentTarget,u=e.path,d=e.eventPhase,f=e.propagationStopped,p=e.propagationImmediatelyStopped;e.propagationStopped=!1,e.propagationImmediatelyStopped=!1,a.type=t,e.target=n;let{onKey:m,captureKey:h}=fg[t],g=r==null,_=r??this._capturePath(n);e.path=_;let v=!1;try{e.eventPhase=hg;for(let t=0,n=_.length-1;t<n;t++){let n=_[t];if(n.isInteractive()&&(e.currentTarget=n,i.currentTarget=n,vg(n,m)?.call(n,e),pg(n,h,e),e.propagationStopped||e.propagationImmediatelyStopped)){v=!0;break}}if(!v&&n.isInteractive()&&(e.eventPhase=gg,e.currentTarget=n,i.currentTarget=n,vg(n,m)?.call(n,e),pg(n,h,e),pg(n,t,e),(e.propagationStopped||e.propagationImmediatelyStopped)&&(v=!0)),!v){e.eventPhase=_g;for(let n=_.length-2;n>=0;n--){let r=_[n];if(r.isInteractive()&&(e.currentTarget=r,i.currentTarget=r,vg(r,m)?.call(r,e),pg(r,t,e),e.propagationStopped||e.propagationImmediatelyStopped)){v=!0;break}}}}finally{g&&this._releasePath(_),a.type=o,e.target=s,e.currentTarget=c,i.currentTarget=l,e.path=u,e.eventPhase=d,e.propagationStopped=f,e.propagationImmediatelyStopped=p}return v}_emitEnterLeaveWalk(e,t,n,r,i){let a=r?`pointerenter`:`pointerleave`,o=r?`pointerentercapture`:`pointerleavecapture`,s=r?`onpointerenter`:`onpointerleave`,c=r?`mouseenter`:`mouseleave`,l=r?`mouseentercapture`:`mouseleavecapture`,u=r?`onmouseenter`:`onmouseleave`,d=sg(e),f=e,p=f.type,m=e.target,h=e.currentTarget,g=e.path,_=e.eventPhase,v=e.propagationStopped,y=e.propagationImmediatelyStopped,b=d.target,x=d.currentTarget;e.propagationStopped=!1,e.propagationImmediatelyStopped=!1,e.eventPhase=gg;let S=t;try{for(;S&&(r?S!==n:!this._isInChain(S,n));)S.isInteractive()&&(d.target=S,d.currentTarget=S,e.target=S,e.currentTarget=S,f.type=a,vg(S,s)?.call(S,e),pg(S,o,e),pg(S,a,e),i&&(f.type=c,vg(S,u)?.call(S,e),pg(S,l,e),pg(S,c,e))),S=S.parent}finally{d.target=b,d.currentTarget=x,f.type=p,e.target=m,e.currentTarget=h,e.path=g,e.eventPhase=_,e.propagationStopped=v,e.propagationImmediatelyStopped=y}}_dispatchGlobalMove(e){if(!this.enableGlobalMoveEvents)return;let t=this._interactiveList;if(t.length===0)return;let n=this._movePickToken===e.nativeEvent?this._movePick3D:null;this._writeFields(e,n,n);let r=sg(e),i=e.pointerType,a=null,o=``;i===`touch`?(a=`globaltouchmove`,o=`onglobaltouchmove`):(i===`mouse`||i===`pen`)&&(a=`globalmousemove`,o=`onglobalmousemove`);let s=e,c=s.type,l=e.currentTarget,u=r.currentTarget,d=e.eventPhase,f=e.propagationStopped,p=e.propagationImmediatelyStopped;e.propagationStopped=!1,e.propagationImmediatelyStopped=!1,e.eventPhase=_g;try{for(let n=0;n<t.length;n++){let i=t[n],c=i._events;(c.globalpointermove!==void 0||i.onglobalpointermove||a!==null&&(c[a]!==void 0||vg(i,o)))&&i.isInteractive()&&i._worldVisible!==0&&this._resolvePickTarget(i)&&(e.currentTarget=i,r.currentTarget=i,s.type=`globalpointermove`,vg(i,`onglobalpointermove`)?.call(i,e),pg(i,`globalpointermove`,e),a&&(s.type=a,vg(i,o)?.call(i,e),pg(i,a,e)))}}finally{s.type=c,e.currentTarget=l,r.currentTarget=u,e.eventPhase=d,e.propagationStopped=f,e.propagationImmediatelyStopped=p}}};function Sg(e){let t=!1,n=e.parent;for(;n;){let e=n._eventMode;if(e===`none`||!n._interactiveChildren)return 0;(e===`static`||e===`dynamic`)&&(t=!0),n=n.parent}return t?2:1}function Cg(e,t,n){let r=e.children;for(let e=0;e<r.length;e++){let i=r[e],a=i._eventMode;if(a===`none`)continue;let o=a===`static`||a===`dynamic`;(o||a===`auto`||n&&i._hasPickVolume())&&t._addInteractive(i),i._interactiveChildren&&Cg(i,t,n||o)}}function wg(e,t){let n=e.children;for(let e=0;e<n.length;e++){let r=n[e];r._pickIndex!==-1&&t._removeInteractive(r),r._eventMode!==`none`&&r._interactiveChildren&&wg(r,t)}}function Tg(e,t){let n=e.children;for(let e=0;e<n.length;e++){let r=n[e],i=r._eventMode;i!==`none`&&i!==`static`&&i!==`dynamic`&&(i!==`auto`&&r._hasPickVolume()&&t._addInteractive(r),r._interactiveChildren&&Tg(r,t))}}function Eg(e,t){let n=e.children;for(let e=0;e<n.length;e++){let r=n[e],i=r._eventMode;i!==`none`&&i!==`static`&&i!==`dynamic`&&(i!==`auto`&&r._pickIndex!==-1&&t._removeInteractive(r),r._interactiveChildren&&Eg(r,t))}}var Dg={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??`passive`},set eventMode(e){let t=this._eventMode??`passive`;if(this._eventMode=e,!this._view3d||e===t)return;let n=this._view3d.events,r=t===`dynamic`,i=-1,a=!1;e!==`none`&&(this._isPickCandidate()||this._hasPickVolume())&&(i=Sg(this),i!==0&&(a=this._isPickCandidate()||i===2));let o=this._pickIndex!==-1;a===o?o&&r!==(e===`dynamic`)&&n._changeDynamicCount(e===`dynamic`?1:-1):a?n._addInteractive(this):n._removeInteractive(this,r);let s=t===`static`||t===`dynamic`,c=e===`static`||e===`dynamic`,l=t===`none`||!this._interactiveChildren,u=e===`none`||!this._interactiveChildren;s===c&&l===u||l&&u||this.children.length===0||(i===-1&&(i=Sg(this)),i!==0&&(u?wg(this,n):l?Cg(this,n,c||i===2):i!==2&&(c?Tg(this,n):Eg(this,n))))},get interactive(){return this.isInteractive()},set interactive(e){this.eventMode=e?`static`:`passive`},isInteractive(){return this._eventMode===`static`||this._eventMode===`dynamic`},_isPickCandidate(){return this._eventMode===`static`||this._eventMode===`dynamic`||this._eventMode===`auto`},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(e){let t=this._interactiveChildren;if(this._interactiveChildren=e,!this._view3d||e===t||this.children.length===0||this._eventMode===`none`)return;let n=Sg(this);if(n===0)return;let r=this._view3d.events;e?Cg(this,r,this.isInteractive()||n===2):wg(this,r)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(e){let t=this._hitVolumeInput!==null;this._hitVolumeInput=e,this._hitVolumeResolved=bd(this,e),this._view3d&&(t!==(e!==null)&&(this._view3d.events._clipVolumeCount+=e===null?-1:1),(this._eventMode===void 0||this._eventMode===`passive`)&&(this._hasPickVolume()&&Sg(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new K,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}},Og={containsPoint(e){return this.events._containsPoint(e.x,e.y)},get cursor(){return this.events._cursor},set cursor(e){this.events._cursor=e},get hitArea(){return this.events._hitAreaShape===null?null:this.events._hitAreaProxy},set hitArea(e){e!==this.events._hitAreaProxy&&(this.events._hitAreaShape=e??null)},raycast(e,t){return this.events._raycast(e,t)}},kg={name:`effectFxh`,attributes:{aPosition:`float32x2`},interStage:{vUv:`vec2<f32>`},bindings:{fxh:{uFxClip:`vec4<f32>`,uFxTexel:`vec4<f32>`,uFxInputClamp:`vec4<f32>`,uFxInput2Clamp:`vec4<f32>`}},gpu:{header:`
fn linearDepth(d: f32) -> f32 {
  let n = fxh.uFxClip.x;
  let f = fxh.uFxClip.y;
  let z = d * 2.0 - 1.0;
  return 2.0 * n * f / (f + n - z * (f - n));
}
fn texel() -> vec2<f32> {
  return fxh.uFxTexel.xy;
}
fn viewTexel() -> vec2<f32> {
  return fxh.uFxTexel.xy * fxh.uFxTexel.w;
}
fn fxInputUv(uv: vec2<f32>, clampRect: vec4<f32>) -> vec2<f32> {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`},gl:{header:`
float linearDepth(float d) {
  float n = uFxClip.x;
  float f = uFxClip.y;
  float z = d * 2.0 - 1.0;
  return 2.0 * n * f / (f + n - z * (f - n));
}
vec2 texel() {
  return uFxTexel.xy;
}
vec2 viewTexel() {
  return uFxTexel.xy * uFxTexel.w;
}
vec2 fxInputUv(vec2 uv, vec4 clampRect) {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`}},Ag={name:`effectColorRead`,bindings:{fx:{uTexture:`texture_2d<f32>`,uTextureSampler:`sampler`}},gpu:{header:`
fn sampleColor(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), 0.0);
}
fn sampleColorLod(uv: vec2<f32>, lod: f32) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), lod);
}
fn inputTexel() -> vec2<f32> {
  return 1.0 / (vec2<f32>(textureDimensions(uTexture, 0)) * (fxh.uFxInputClamp.xy + fxh.uFxInputClamp.zw));
}
`},gl:{header:`
vec4 sampleColor(vec2 uv) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), 0.0);
}
vec4 sampleColorLod(vec2 uv, float lod) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), lod);
}
vec2 inputTexel() {
  return 1.0 / (vec2(textureSize(uTexture, 0)) * (uFxInputClamp.xy + uFxInputClamp.zw));
}
`}},jg={name:`effectColor2Read`,bindings:{fx:{uTexture2:`texture_2d<f32>`,uTexture2Sampler:`sampler`}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},Mg={name:`effectDepthRead`,bindings:{fx:{uFxDepthTexture:`texture_depth_2d`}},gpu:{header:`
fn fxDepthContent() -> vec2<f32> {
  return round(camera.uViewportUVScale * vec2<f32>(textureDimensions(uFxDepthTexture, 0)));
}
fn depthTexel() -> vec2<f32> {
  return 1.0 / fxDepthContent();
}
fn sampleDepth(uv: vec2<f32>) -> f32 {
  let content = fxDepthContent();
  let coord = min(vec2<i32>(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)) * content), vec2<i32>(content) - 1);
  return textureLoad(uFxDepthTexture, coord, 0);
}
fn viewPos(uv: vec2<f32>) -> vec3<f32> {
  let lz = linearDepth(sampleDepth(uv));
  let ndc = uv * 2.0 - 1.0;
  return vec3<f32>(ndc.x * lz / fxh.uFxClip.z, ndc.y * lz / fxh.uFxClip.w, -lz);
}
`}},Ng={name:`effectDepthRead`,bindings:{fx:{uFxDepthTexture:`texture_2d<f32>`}},gl:{header:`
vec2 fxDepthContent() {
  return round(uViewportUVScale * vec2(textureSize(uFxDepthTexture, 0)));
}
vec2 depthTexel() {
  return 1.0 / fxDepthContent();
}
float sampleDepth(vec2 uv) {
  vec2 content = fxDepthContent();
  ivec2 coord = min(ivec2(clamp(uv, 0.0, 1.0) * content), ivec2(content) - 1);
  return texelFetch(uFxDepthTexture, coord, 0).r;
}
vec3 viewPos(vec2 uv) {
  float lz = linearDepth(sampleDepth(uv));
  vec2 ndc = uv * 2.0 - 1.0;
  return vec3(ndc.x * lz / uFxClip.z, ndc.y * lz / uFxClip.w, -lz);
}
`}},Pg={bindGroups:[{name:`global`,ubo:!0},`camera`,`fx`,`fxh`],gpu:`
{{header}}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  let uv = input.aPosition * 0.5 + 0.5;
  output.vUv = vec2<f32>(uv.x, mix(uv.y, 1.0 - uv.y, fxh.uFxTexel.z));
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let fxColor = effect(input.vUv);
  var finalColor = fxColor.rgb;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, fxColor.a);
}
`,gl:{vertex:`#version 300 es

{{header}}

void main() {
  vec2 uv = aPosition * 0.5 + 0.5;
  vUv = vec2(uv.x, mix(uv.y, 1.0 - uv.y, uFxTexel.z));
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 fxColor = effect(vUv);
  vec3 finalColor = fxColor.rgb;
  {{end}}
  fragColor = vec4(finalColor, fxColor.a);
}
`}},Fg={gpu:`fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }`,gl:`vec4 effect(vec2 uv) { return sampleColor(uv); }`},Ig=new WeakMap,Lg=0;function Rg(e,t){let n=Ig.get(e);if(n)return n;let r=Object.create(null);if(t)for(let e in t.uniformStructures)r[e]=t.uniformStructures[e].type;return n={name:`effectFragment:${Lg++}`,bindings:{fx:r},gpu:{header:e.gpu},gl:{header:e.gl}},Ig.set(e,n),n}function zg(e,t){let n={};e!==null&&Object.keys(e.uniformStructures).length>0&&(n.fx=e),t.color&&(n.uTexture=I.WHITE.source,n.uTextureSampler=new le({scaleMode:`linear`,addressMode:`clamp-to-edge`})),t.color2&&(n.uTexture2=I.WHITE.source,n.uTexture2Sampler=new le({scaleMode:`linear`,addressMode:`clamp-to-edge`})),t.depth&&(n.uFxDepthTexture=Se);let r=new s(n);return{group:r,color:t.color?{group:r,slot:`uTexture`}:null,color2:t.color2?{group:r,slot:`uTexture2`}:null,depth:t.depth?{group:r,slot:`uFxDepthTexture`}:null}}var Bg=[0,0,1,1],Vg=class extends rn{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(e){super({renderer:e.renderer,name:e.label??`fullscreen`,bit:J.NONE}),this._fragment=e.fragment,this._uniforms=e.uniforms??null,this._reads=e.reads??{},this._writes=e.writes,this._extraBits=e.extraBits??[],this._isWebGL=`gl`in e.renderer;let t=new L;t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=this._writes===null||e.blendMode!==void 0,this._writes!==null&&e.blendMode&&(t.blendMode=e.blendMode),this._state=t;let n=zg(this._uniforms,this._reads);this._fxBindGroup=n.group,this._colorBinding=n.color,this._color2Binding=n.color2,this._depthBinding=n.depth,this._fxhUniforms=new u({uFxClip:{value:new Float32Array(4),type:`vec4<f32>`},uFxTexel:{value:new Float32Array(4),type:`vec4<f32>`},uFxInputClamp:{value:new Float32Array(Bg),type:`vec4<f32>`},uFxInput2Clamp:{value:new Float32Array(Bg),type:`vec4<f32>`}}),this._fxhBindGroup=new s({fxh:this._fxhUniforms})}setup(e){this._reads.color&&e.sample(this._reads.color,this._colorBinding),this._reads.color2&&e.sample(this._reads.color2,this._color2Binding),this._reads.depth&&e.sample(this._reads.depth,this._depthBinding),this._writes?e.writeColor(this._writes):(e.writeColor(e.defaultColor),e.writeDepth(e.defaultDepth))}render(e){this._shader||this._compile(),this._updateHeaderUniforms(e),this._shader.groups[0]=e.globalBindGroup,this._shader.groups[1]=X(e.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(fs(),this._shader,this._state)}_updateHeaderUniforms(e){let t=e.view3d.camera,n=X(t).projection.elements,r=this._fxhUniforms.uniforms.uFxClip;r[0]=t.near,r[1]=t.far,r[2]=n[0],r[3]=this._isWebGL?n[5]:-n[5];let i=this._fxhUniforms.uniforms.uFxTexel;i[0]=1/e.activeViewport.width,i[1]=1/e.activeViewport.height;let a=e.renderer.renderTarget.isFrontFaceInverted();i[2]=+!this._isWebGL^(a===e.defaultFrontFaceInverted?0:1),i[3]=e.activeViewport.width/e.viewport.width;let o=e.view3d._graph;this._reads.color&&o._inputClamp(this._reads.color,e,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&o._inputClamp(this._reads.color2,e,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let e=[kg];this._reads.color&&e.push(Ag),this._reads.color2&&e.push(jg),this._reads.depth&&e.push(this._isWebGL?Ng:Mg),e.push(Rg(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(e,Pg)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}},Hg=class extends Vg{constructor(e){super({renderer:e.renderer,label:`output`,fragment:Fg,reads:{color:e.source},writes:e.writes??null,extraBits:Ls(e.toneMapping)})}},Ug=class{enabled;requiredOutputs;constructor(e={}){this.enabled=e.enabled??!0}destroy(){}},Wg=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,Gg=class extends Ug{stage;inputMips=!1;fragment;uniforms=null;constructor(e={}){super(e),this.stage=e.stage??`beforeToneMapping`}writeLane(e,t,n,r){e.uniforms[t][n]=r,e.update()}build(e,t){let n=this.fragment;if(!n)throw Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let r=Wg.test(n.gpu)||Wg.test(n.gl);e.addPass(new Vg({renderer:t.renderer,label:this.constructor.name,fragment:n,uniforms:this.uniforms,reads:{color:t.input,depth:r?e.sceneDepth:void 0},writes:t.output}))}},Kg=class extends Q{batch;constructor(e){let{size:t,parent:n,cull:r,instanceData:i,...a}=O(e);super({label:`BatchedMesh3D`,...a}),this.batch=new $m({size:t,renderData:this,instanceData:i}),this.batch.cull=r??`off`,n?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(e){this.batch.cull=e}get size(){return this.batch.items.length}setMatrixAt(e,t){this.batch.setMatrixAt(e,t)}get matrices(){return this.batch.matrices}setInstanceDataAt(e,t,n,r,i,a){this.batch.setInstanceDataAt(e,t,n,r,i,a)}get instanceData(){return this.batch.instanceData}setGeometryAt(e,t){this.batch.setGeometryAt(e,t)}setMaterialAt(e,t){this.batch.setMaterialAt(e,t)}setVisibleAt(e,t){this.batch.setVisibleAt(e,t)}getVisibleAt(e){return this.batch.getVisibleAt(e)}setPassesAt(e,t){this.batch.setPassesAt(e,t)}invalidate(e){this.batch.invalidate(e)}unload(){if(this.destroyed)return;super.unload();let e=new Set,t=this.batch.items;for(let n=0;n<t.length;n++){let r=t[n].geometry;r&&(e.has(r)||(e.add(r),r.unload()),this.batch.invalidate(n))}this.batch.unload()}destroy(e){if(this.destroyed)return;super.destroy(e);let t=an(e,`geometry`),n=an(e,`material`);if(t||n){let r=new Set,i=new Set;for(let a of this.batch.items)t&&a.geometry&&!r.has(a.geometry)&&(r.add(a.geometry),a.geometry.destroy(!0)),n&&a.material&&!i.has(a.material)&&(i.add(a.material),a.material.destroy(e))}this.batch.destroy()}},qg=class e extends Q{static defaultOptions={mode:`perspective`,fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new K;view=new K;viewProjection=new K;frustum=new Fo;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new A(0,0,1,1);jitter=new oe;_lookAtForwardIsPositiveZ=!1;constructor(t={}){let{mode:n,fov:r,zoom:i,near:a,far:o,orthographicSize:s,clippingPlane:c,renderTexture:l,...u}={...e.defaultOptions,...O(t)};super({label:`Camera3D`,...u}),this.mode=n,this.fov=r,this.zoom=i,this.near=a,this.far=o,this.orthographicSize=s,this.clippingPlane=c??null,this.renderTexture=l??null}usePerspective(t=e.defaultOptions.fov,n=e.defaultOptions.near,r=e.defaultOptions.far){this.mode=`perspective`,this.fov=t,this.near=n,this.far=r}useOrthographic(t=e.defaultOptions.orthographicSize,n=e.defaultOptions.near,r=e.defaultOptions.far){this.mode=`orthographic`,this.orthographicSize=t,this.near=n,this.far=r}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,t){if(this.mode===`perspective`)t.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let n=this.orthographicSize/this.zoom;t.makeOrthographic(-n,n,n/e,-n/e,this.near,this.far)}return t}_tanHalfFovY(){return Math.tan(this.fov*z/2)/this.zoom}},Jg=class extends Q{get color(){return this._color}set color(e){this._color.setValue(e)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(e){let{color:t,intensity:n,castShadow:r,shadow:i,...a}=e;super(a),this._color=new B(t),this.intensity=n??1,this.castShadow=r??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},i&&(i.bounds!==void 0&&(this.shadow.bounds=i.bounds),i.cascades!==void 0&&(this.shadow.cascades=i.cascades),i.update!==void 0&&(this.shadow.update=i.update),i.maxDistance!==void 0&&(this.shadow.maxDistance=i.maxDistance),i.lambda!==void 0&&(this.shadow.lambda=i.lambda),i.bias!==void 0&&(this.shadow.bias=i.bias),i.normalBias!==void 0&&(this.shadow.normalBias=i.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&=(Xe(this._gpuShadowData),null)}destroy(e){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(e))}},Yg=class e extends Jg{static defaultOptions={color:0xffffff,intensity:1,castShadow:!1};type=`directional`;constructor(t={}){super({label:`DirectionalLight`,...e.defaultOptions,...O(t)})}},Xg=class e extends Jg{static defaultOptions={color:0xffffff,intensity:1,range:0,radius:.1};type=`point`;range=0;radius=.1;constructor(t={}){let{range:n,radius:r,...i}={...e.defaultOptions,...O(t)};super({label:`PointLight`,...i}),this.range=n,this.radius=r,this.castShadow&&V("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}},Zg=class e extends Jg{static defaultOptions={color:0xffffff,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type=`spot`;range=0;radius=.1;coneAngle=0;penumbra=0;constructor(t={}){let{range:n,radius:r,coneAngle:i,penumbra:a,...o}={...e.defaultOptions,...O(t)};super({label:`SpotLight`,...o}),this.range=n,this.radius=r,this.coneAngle=i,this.penumbra=a}},Qg=new K,$g=0,e_=class e{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++$g;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(t){t={...e.defaultOptions,...O(t)};let{parent:n,joints:r,inverseBindMatrices:i,labels:a,bindShapeMatrix:o}=t;this.nodeCount=n.length,this.jointCount=r.length,this.parent=n,this.joints=r,this.inverseBindMatrices=i,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let e=0;e<this.nodeCount;e++){this.localRotation[e*4+3]=1,this.localScale[e*3+0]=1,this.localScale[e*3+1]=1,this.localScale[e*3+2]=1;let t=e*16;this._nodeWorldMatrix[t+0]=1,this._nodeWorldMatrix[t+5]=1,this._nodeWorldMatrix[t+10]=1,this._nodeWorldMatrix[t+15]=1}if(a){this._labelToIndex=Object.create(null);for(let e=0;e<a.length;e++)this._labelToIndex[a[e]]=e}o&&(Qg.fromArray(o).getInverse(Qg,!0),this._bindShapeInverse=new Float32Array(Qg.elements))}indexOf(e){let t=this._labelToIndex[e];if(t===void 0)throw Error(`Unknown bone label: ${e}`);return t}setLocalTRS(e,t,n,r,i,a,o,s,c=1,l=1,u=1){let d=e*3;this.localPosition[d+0]=t,this.localPosition[d+1]=n,this.localPosition[d+2]=r;let f=e*4;this.localRotation[f+0]=i,this.localRotation[f+1]=a,this.localRotation[f+2]=o,this.localRotation[f+3]=s;let p=e*3;this.localScale[p+0]=c,this.localScale[p+1]=l,this.localScale[p+2]=u,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),this.dirty){for(let e=0;e<this.nodeCount;e++){let t=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),t>=0?K.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,t*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&K.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let t=this.joints[e];K.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,t*16,this.inverseBindMatrices,e*16)}this._worldId=++$g,this.dirty=!1}}bindContainerBone(e,t){this._containerBones.push({boneIndex:e,src:t})}_syncContainerBones(){let e=this._containerBones;for(let t=0;t<e.length;t++){let{boneIndex:n,src:r}=e[t];r._localTransformDirty&&=(r.updateLocalTransform(),!1);let i=r.localTransform.elements,a=r.quaternion,o=r.scale,s=n*3,c=n*4,l=this.localPosition,u=this.localRotation,d=this.localScale;(l[s]!==i[12]||l[s+1]!==i[13]||l[s+2]!==i[14]||u[c]!==Math.fround(a.x)||u[c+1]!==Math.fround(a.y)||u[c+2]!==Math.fround(a.z)||u[c+3]!==Math.fround(a.w)||d[s]!==Math.fround(o.x)||d[s+1]!==Math.fround(o.y)||d[s+2]!==Math.fround(o.z))&&(l[s]=i[12],l[s+1]=i[13],l[s+2]=i[14],u[c]=a.x,u[c+1]=a.y,u[c+2]=a.z,u[c+3]=a.w,d[s]=o.x,d[s+1]=o.y,d[s+2]=o.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,t){let n=e*3,r=e*4,i=e*3,a=e*16,o=this.localPosition[n+0],s=this.localPosition[n+1],c=this.localPosition[n+2],l=this.localRotation[r+0],u=this.localRotation[r+1],d=this.localRotation[r+2],f=this.localRotation[r+3],p=this.localScale[i+0],m=this.localScale[i+1],h=this.localScale[i+2],g=l+l,_=u+u,v=d+d,y=l*g,b=l*_,x=l*v,S=u*_,C=u*v,w=d*v,T=f*g,E=f*_,D=f*v;t[a+0]=(1-(S+w))*p,t[a+1]=(b+D)*p,t[a+2]=(x-E)*p,t[a+3]=0,t[a+4]=(b-D)*m,t[a+5]=(1-(y+w))*m,t[a+6]=(C+T)*m,t[a+7]=0,t[a+8]=(x+E)*h,t[a+9]=(C-T)*h,t[a+10]=(1-(y+S))*h,t[a+11]=0,t[a+12]=o,t[a+13]=s,t[a+14]=c,t[a+15]=1}},t_=new K,n_=new G,r_=new Nc,i_=new G;function a_(e,t){if(e instanceof Cd)t.add(e.material);else if(e instanceof Kg){let n=e.batch.items;for(let e=0;e<n.length;e++)n[e].material&&t.add(n[e].material)}let n=e.children;for(let e=0;e<n.length;e++){let r=n[e];r instanceof s_||a_(r,t)}}function o_(e,t){if(typeof t==`function`){let n=new Map;return e.map(e=>{let r=n.get(e);return r||n.set(e,r=t(e)),r})}if(Array.isArray(t))return e.map((e,n)=>t[n]??e);let n=t;return e.map(e=>e.label!==void 0&&n[e.label]||e)}var s_=class e extends Q{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(t){t instanceof uf&&(t={source:t});let{source:n,scene:r,castShadow:i,receiveShadow:a,autoUpdate:o,autoPlay:s,hitVolume:c,width:l,height:u,depth:d,parent:f,materials:p,...m}={...e.defaultOptions,...O(t)};super({label:`Model3D`,...m}),this.source=n,p&&(this._materials=o_(n.materials,p));let h=n._descriptor,g=this.skeletons,_={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:i,receiveShadow:a},{nodeMap:v,detachedSkinnedNodes:y}=_;if(h.skins&&h.skins.forEach(e=>{let t=new e_({parent:e.skeletonParent,joints:e.skeletonJoints,inverseBindMatrices:e.inverseBindMatrices,labels:e.skeletonLabels,bindShapeMatrix:e.bindShapeMatrix});if(g.push(t),e.skeletonNodes)for(let n=0;n<e.skeletonNodes.length;n++){let r=e.skeletonNodes[n],i=h.nodes?.[r];if(i){let e=i.position,r=i.rotation,a=i.scale;t.setLocalTRS(n,e?.[0]??0,e?.[1]??0,e?.[2]??0,r?.[0]??0,r?.[1]??0,r?.[2]??0,r?.[3]??1,a?.[0]??1,a?.[1]??1,a?.[2]??1)}v[r]={skeleton:t,boneIndex:n}}}),h.scenes&&h.scenes.length>0){let e=h.scenes[h.defaultScene??0];r&&(e=n.scene[r]||e),e.children&&e.children.forEach(e=>{let t=this._createNode(e,_);t.length&&this.addChild(...t)})}else if(h.nodes&&h.nodes.length>0){let e=this._createNode(0,_);e.length&&this.addChild(...e)}for(let[e,t]of y){let n=v[t];(n instanceof Q?n:this).addChild(v[e])}if(h.skins)for(let e=0;e<h.skins.length;e++){let t=g[e],n=h.skins[e].skeletonNodes;if(n)for(let e=0;e<n.length;e++){let r=n[e];if(y.has(r))continue;let i=v[r];i instanceof Q&&t.bindContainerBone(e,i)}}Object.keys(n.animations).length&&(this.player=new Ld({target:this,animations:n.animations,nodeMap:v,autoUpdate:o,autoPlay:s})),c!==void 0&&(this.hitVolume=c),l!==void 0&&(this.width=l),u!==void 0&&(this.height=u),d!==void 0&&(this.depth=d),f?.addChild(this)}_createMesh(e,t){let n=this.source.geometries[e.geometry];if(!n)return new Q;let r=e.materials||[],i=e.skin===void 0?void 0:this.skeletons[e.skin],a=n[0]?.morphTargetCount??0,o;a>0&&(o=new Float32Array(a),e.weights&&e.weights.length===a&&o.set(e.weights));let s=(e,n)=>{let a=r[n],s=new Cd({geometry:e,material:this.materials[a],skeleton:i,castShadow:t.castShadow,receiveShadow:t.receiveShadow,weights:o});return this._builtMeshes.push({mesh:s,index:a}),s};if(n.length===1)return s(n[0],0);let c=new Q;return n.forEach((e,t)=>c.addChild(s(e,t))),o&&(c.weights=o),c}_createLight(e){let t=this.source._descriptor.lights?.[e.light];if(!t)return new Q;let{type:n,color:r,intensity:i,range:a,coneAngle:o,penumbra:s}=t;return n===0?new Yg({color:r,intensity:i}):n===1?new Xg({color:r,intensity:i,range:a}):n===2?new Zg({color:r,intensity:i,range:a,coneAngle:o,penumbra:s}):new Q}_createCamera(e){let t=this.source._descriptor.cameras?.[e.camera];if(!t)return new Q;let{mode:n,fov:r,near:i,far:a,orthographicSize:o}=t,s=new qg({mode:n===1?`orthographic`:`perspective`,fov:r,near:i,far:a,orthographicSize:o});return this.cameras.push(s),s}_createNode(e,t){let n=this.source._descriptor,r=n.nodes?.[e];if(!r)return[];let i=r.children?.flatMap(e=>this._createNode(e,t))??[];if(r.isJoint)return i;let a;a=r.geometry===void 0?r.light===void 0?r.camera===void 0?new Q:this._createCamera(r):this._createLight(r):this._createMesh(r,t);let o=r.skin===void 0?void 0:n.skins?.[r.skin],s=o!==void 0&&r.geometry!==void 0;return s?o.bindShapeMatrix&&(t_.fromArray(o.bindShapeMatrix).decompose(n_,r_,i_),a.position.copyFrom(n_),a.quaternion.copyFrom(r_),a.scale.copyFrom(i_)):(r.position&&a.position.fromArray(r.position),r.scale&&a.scale.fromArray(r.scale),r.rotation&&a.quaternion.fromArray(r.rotation)),r.label&&(a.label=r.label),r.visible===!1&&(a.visible=!1),i.length&&a.addChild(...i),t.nodeMap[e]=a,s?(t.detachedSkinnedNodes.set(e,o.parentNode??-1),[]):[a]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&o_(this.source.materials,e);let t=this.materials;for(let{mesh:e,index:n}of this._builtMeshes){let r=e.parent;for(;r&&r!==this;)r=r.parent;r&&(e.material=t[n])}}static from(t,n){return new e({...n,source:t})}unload(){super.unload();let e=new Set;a_(this,e);for(let t of e)t.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let e of this.skeletons)e.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function c_(e,t){let n=t.passes?.filter(e=>e.enabled)??[],r=n.filter(e=>e.stage===`beforeOpaque`),i=n.filter(e=>e.stage===`afterOpaque`),a=n.filter(e=>e.stage===`afterTransparent`),o=n.filter(e=>e.stage===`beforeToneMapping`),s=n.filter(e=>e.stage===`afterToneMapping`);l_(e,o,s);let c=o.length>0,l=t.toneMapping,u=c&&l!==`custom`?l:void 0,d=en(t.passes??[],t.sceneOutputs),f=o.length+s.length,p=(t.composite??!1)||f>0||d.length>0,m=u||p&&f===0?[`outputPass`]:[],h=[...o,...m,...s],g=h[0],_=g instanceof Gg&&g.inputMips,v=e.view.antialias&&d.every(t=>Yh(e,t.format)),y=new yh({globalTextureBindings:t.globalTextureBindings,defaultColor:e=>e.defaultTarget.colorTexture,defaultDepth:e=>e.defaultTarget.depthStencilTexture,sceneColor:p?{antialias:v,autoGenerateMipmaps:_,format:c?`rgba16float`:void 0,label:`sceneColor`}:void 0,sceneDepth:p?{antialias:v,label:`sceneDepth`}:void 0,sceneOutputs:d}),b=y.createColor({autoGenerateMipmaps:!0,label:`opaqueColorCopy`}),x=y.createDepth({label:`opaqueDepthCopy`}),S={renderer:e,opaqueColor:b,opaqueDepth:x},C=u_(y,e);for(let e of r)e.build(y,S);y.addPass(new Fh({renderer:e,attachedOutputs:d})),y.addPass(new Ah({renderer:e,attachedOutputs:d})),y.addPass(new Ih({renderer:e,attachedOutputs:d}));for(let e of i)e.build(y,S);y.addPass(new Nh({renderer:e,opaqueDepthHandle:x})),y.addPass(new Ph({renderer:e,opaqueColorHandle:b})),y.addPass(new Lh({renderer:e,opaqueColorHandle:b,attachedOutputs:d})),y.addPass(new Mh({renderer:e,opaqueColorHandle:b,opaqueDepthHandle:x})),y.addPass(new Rh({renderer:e,attachedOutputs:d}));for(let e of a)e.build(y,S);let w=y.sceneColor;for(let t=0;t<h.length;t++){let n=h[t],r=h[t+1],i=r===void 0?null:y.createColor({autoGenerateMipmaps:r!==`outputPass`&&r.inputMips,format:u&&t>=o.length?`rgba8unorm`:void 0,label:`effectChain`});n===`outputPass`?y.addPass(new Hg({renderer:e,source:w,toneMapping:u,writes:i})):n.build(y,{...S,input:w,output:i}),i&&(w=i)}return y.compile(),{graph:y,handles:{opaqueColor:b,opaqueDepth:x,shadowMap:C}}}function l_(e,t,n){for(let e of[...t,...n])if(!(e instanceof Gg))throw Error(`${e.constructor.name}: the '${e.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);t.length>0&&ms(e,`View3D, for the float scene that ${t[0].constructor.name} reads`)}function u_(e,t){let n,r=e.importDepth(()=>n.renderTarget.depthStencilTexture);return n=t.renderPipes.view3d.createShadowPass({shadowMapHandle:r}),e.addPass(n),r}var d_=new q,f_=new qo;function p_(e,t,n){let{center:r,radius:i}=f_.setFromBox(t.getLocalBounds(d_)),a=i>0?i:1,o=e._tanHalfFovY(),s=Math.atan(o),c=Math.atan(o*n),l=a/Math.sin(Math.min(c,s));e.near=l/100,e.far=l*100,e.position.set(r.x,r.y,r.z+l)}var m_=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(e){let t;t=this._freeCount>0?this._freeList[--this._freeCount]:this.count++,this.items[t]=e,this._uidToIndex.set(e.uid,t)}remove(e){let t=this._uidToIndex.get(e.uid);if(t!==void 0){if(this.items[t]=null,this._uidToIndex.delete(e.uid),this._freeCount>=this._freeList.length){let e=new Uint32Array(this._freeList.length*2);e.set(this._freeList),this._freeList=e}this._freeList[this._freeCount++]=t}}getIndex(e){return this._uidToIndex.get(e.uid)??-1}},h_={linear:Wh,exponential:Uh,exp2:Hh},g_=-1,__=new N,v_=new oe,y_=new K,b_=new K,x_=new G,S_=new Xh,C_=class e extends x{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:`medium`,shadowFilter:`pcf`,toneMapping:`none`,exposure:1,autoResize:!1};allowChildren=!1;renderPipeId=`view3d`;batched=!1;root;events;_camera;_anchor=new w({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter=`pcf`;exposure=1;_background=null;_toneMapping=`none`;_toneMappingBit=Ns.none;_fog=null;_fogBit=null;_environment=null;_envBit=Bh;_meshSlots=new m_;meshes=new on(`_allMeshIndex`);_skinnedMeshes=new on(`_skinnedMeshIndex`);_morphedMeshes=new on(`_morphedMeshIndex`);_sceneBatch=new $m({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new oh;_shadowDataList=new qh;_hasShadows=!1;_bonePit=new eh;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(t={}){super({});let{root:n,camera:r,width:i,height:a,anchor:o,shadowQuality:s,shadowFilter:c,environment:l,background:u,toneMapping:d,exposure:f,fog:p,cull:m,composite:h,resolution:g,graph:_,passes:v,parent:y,autoResize:b,...x}={...e.defaultOptions,...O(t)};this.events=new xg(this),this.shadowQuality=s,this._shadowFilter=c,this.environment=l??null,this.background=u??null,this._toneMapping=d,this.exposure=f,this._composite=h??!1,this.resolution=g??`inherit`,this._buildGraph=_,v&&(this._passes=v.slice()),p&&(this.fog=p),this.anchor=o,this._width=i,this._height=a,this.autoResize=b,this.root=n??new Q,this._attach(this.root),this._sceneBatch.cull=m??`gpu`,this.camera=r??new qg,Object.assign(this,x),y?.addChild(this)}static from(t,n={}){let{scene:r,castShadow:i,receiveShadow:a,autoUpdate:o,autoPlay:s,materials:c,light:l,...u}=n,d=new s_({source:t,scene:r,castShadow:i,receiveShadow:a,autoUpdate:o,autoPlay:s,materials:c}),f=u.camera??d.cameras[0],p=new e({...u,root:d,camera:f});return f||(p.autoResize?p._frameOnResize=!0:p_(p.camera,d,p.width/p.height)),l!==!1&&!p.lights.length&&p.camera.addChild(new Yg),p}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw Error(`Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.`);this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e==`number`?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,t){this.autoResize=!1,typeof e==`object`&&(t=e.height??e.width,e=e.width),this._resize(e,t??e)}_resize(e,t){(e!==this._width||t!==this._height)&&(this._width=e,this._height=t,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,p_(this._camera,this.root,e/t)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,t,n=!1){let r=this._camera;if(r.getGlobalTransform(b_,n),b_.getInverse(b_),x_.copyFrom(e).applyAffineMatrix4(b_),r.mode===`perspective`&&x_.z>=0)return null;let i=this._width,a=this._height,{x:o,y:s,width:c,height:l}=r.viewport,u=c*i,d=l*a;return!(u>0)||!(d>0)?(Tn(`View3D.worldToScreen:degenerate`,`View3D.worldToScreen: view size or camera viewport has zero area.`),null):(r.computeProjection(u/d,y_),x_.applyMatrix4(y_),v_.x=(o-this._anchor.x)*i+(x_.x*.5+.5)*u,v_.y=(s-this._anchor.y)*a+(.5-x_.y*.5)*d,this.getGlobalTransform(__,n).apply(v_,t))}screenToRay(e,t=new Xh,n=!1){let r=this._camera,i=this._width,a=this._height,{x:o,y:s,width:c,height:l}=r.viewport,u=c*i,d=l*a;if(!(u>0)||!(d>0))return Tn(`View3D.screenToRay:degenerate`,`View3D.screenToRay: view size or camera viewport has zero area.`),t.origin.set(0),t.direction.set(0),t;this.getGlobalTransform(__,n).applyInverse(e,v_);let f=(v_.x-(o-this._anchor.x)*i)/u*2-1,p=1-(v_.y-(s-this._anchor.y)*a)/d*2;return r.computeProjection(u/d,y_),y_.getInverse(y_),x_.set(f,p,g_).applyMatrix4(y_),r.getGlobalTransform(b_,n),r.mode===`perspective`?(b_.extractPosition(t.origin),x_.applyAffineMatrix4(b_),t.direction.copyFrom(x_).subtract(t.origin).normalize()):(x_.z=0,x_.applyAffineMatrix4(b_,t.origin),t.direction.set(0,0,-1).transformDirection(b_)),t}screenToWorld(e,t,n,r=!1){let i=this.screenToRay(e,S_,r);return typeof t==`number`?i.at(t,n):i.intersectPlane(t,n)}get toneMapping(){return this._toneMapping}set toneMapping(e){this._toneMapping!==e&&(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear?this._teardownGraph():(this._toneMappingBit=Ns[e],this._invalidateMaterialShaders()))}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let t=e?h_[e.type??`linear`]:null;t!==this._fogBit&&(this._fogBit=t,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let t=0;t<this._passes.length;t++)this._passes[t].enabled&&(e|=1<<(t&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let t=e===null?Bh:e instanceof F?zh:Vh;t!==this._envBit&&(this._envBit=t,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof F||typeof e==`object`&&`skyColor`in e?e:B.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,t=0;for(let n=0;n<e.length;n++){let r=e[n];if(r._worldVisible&&r.type!==`ambient`){if(t>=32)return;if(t++,r.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let t=0;t<e.length;t++)e[t]._markBatchDirty();for(let e=1;e<this._meshBatches.length;e++){let t=this._meshBatches[e],n=t.items;for(let e=0;e<n.length;e++)n[e]._batchDirty=!0;if(t._dirtyIndices){for(let e=0;e<n.length;e++)t._dirtyIndices[e]=e;t._dirtyCount=n.length}}}_onRenderableUpdate(e){let t=this._renderablesToUpdate;t.list[t.index++]=e}updateBounds(){let e=this._bounds,t=this._width,n=this._height,{x:r,y:i}=this._anchor;e.minX=-r*t,e.maxX=e.minX+t,e.minY=-i*n,e.maxY=e.minY+n}_attach(e,t=Sg(e)){e._updateTick=-1,e._view3d=this,e._relativeSceneDepth=e===this.root?0:e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let n=e._eventMode,r=n===`none`||!e._interactiveChildren||t===0?0:n===`static`||n===`dynamic`?2:t,i=e.children;for(let e=0;e<i.length;e++)this._attach(i[e],r);e instanceof Kg?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof Cd?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof Jg&&this.lights.push(e),t!==0&&(e._isPickCandidate()||t===2&&n!==`none`&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let t=e.children;for(let e=0;e<t.length;e++)this._detach(t[e]);if(e instanceof Kg){let t=this._meshBatches.indexOf(e.batch);t>0&&(this._meshBatches.splice(t,1),this._meshBatchesDirtyId++)}else if(e instanceof Cd){let t=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(t,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof Jg){let t=this.lights.indexOf(e);t>-1&&this.lights.splice(t,1),e._releaseShadowState()}e._pickIndex===-1?this.events._clearPickState(e):this.events._removeInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let t=this._childrenToUpdate[e._relativeSceneDepth];t||=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]},t.list[t.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw Error(`View3D.addChild() is not available. Use view.root.addChild() instead.`)}removeChild(...e){throw Error(`View3D.removeChild() is not available. Use view.root.removeChild() instead.`)}removeChildren(e,t){throw Error(`View3D.removeChildren() is not available. Use view.root.removeChildren() instead.`)}removeChildAt(e){throw Error(`View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.`)}getChildAt(e){throw Error(`View3D.getChildAt() is not available. Use view.root.getChildAt() instead.`)}setChildIndex(e,t){throw Error(`View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.`)}getChildIndex(e){throw Error(`View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.`)}addChildAt(e,t){throw Error(`View3D.addChildAt() is not available. Use view.root.addChildAt() instead.`)}swapChildren(e,t){throw Error(`View3D.swapChildren() is not available. Use view.root.swapChildren() instead.`)}reparentChild(...e){throw Error(`View3D.reparentChild() is not available. Use view.root.reparentChild() instead.`)}reparentChildAt(e,t){throw Error(`View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.`)}_ensureInitialized(e,t,n){let r=this.resolution===`inherit`?n:this.resolution,i=this._composite||r!==n;if(this._passesInitialized){let e=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),t=i!==this._compositeRequested&&!(i&&this._graph.sceneColor!==this._graph.defaultColor);(e||t)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==t)throw Error(`View3D: a view renders with one renderer; its render graph was built for another`)}else{this._graphGlobalData=t;let n={composite:i,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:t.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):c_(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:Ns[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=i;for(let e in this.passByBit)delete this.passByBit[e];this._dirtyHookBits=0;for(let e of this._graph.passes){let t=e;if(t.bit===J.NONE)continue;let n=this.passByBit[t.bit];if(t.camera){if(n)continue}else if(n&&!n.camera)throw Error(`Render pass "${t.name}" is used twice in this view; give the second one a camera.`);this.passByBit[t.bit]=t,this._dirtyHookBits|=t.bit}for(let e of this._graph.passes){let t=e;if(t.bit!==J.NONE&&t.descriptor&&this.passByBit[t.bit]!==t)throw Error(`Render pass "${t.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?n:r}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let t=this.lights[e];t._gpuShadowData&&(t._releaseShadowState(),t.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let t=this.root;t instanceof Cd&&!t.destroyed&&(t.geometry._meshes.remove(t),t.material._meshes.remove(t),t.didRenderableUpdate=!1),an(e,`children`)?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let n=this._morphedMeshes.items;for(let e=0;e<n.length;e++){let t=n[e]._morph;t._store?.freeSlot(t)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function w_(){D.push({type:`mat4x4<f32>`,test:e=>e.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),D.push({type:`mat3x3<f32>`,test:e=>e.value.elements?.length===9,uniform:`
        gl.uniformMatrix3fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 4] = v[3];
        data[offset + 5] = v[4];
        data[offset + 6] = v[5];
        data[offset + 8] = v[6];
        data[offset + 9] = v[7];
        data[offset + 10] = v[8];
    `}),D.push({type:`vec3<f32>`,test:e=>e.type===`vec3<f32>`&&e.size===1&&e.value.x!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.x || cv[1] !== v.y || cv[2] !== v.z)
        {
            cv[0] = v.x;
            cv[1] = v.y;
            cv[2] = v.z;
            gl.uniform3f(ud[name].location, v.x, v.y, v.z);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.x;
        data[offset + 1] = v.y;
        data[offset + 2] = v.z;
    `}),D.push({type:`vec3<f32>`,test:e=>e.type===`vec3<f32>`&&e.value.r!==void 0&&e.value.g!==void 0&&e.value.b!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.r || cv[1] !== v.g || cv[2] !== v.b)
        {
            cv[0] = v.r;
            cv[1] = v.g;
            cv[2] = v.b;
            gl.uniform3f(ud[name].location, v.r, v.g, v.b);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.r;
        data[offset + 1] = v.g;
        data[offset + 2] = v.b;
    `})}me.add(lm,sm,Wd,bm),me.mixin(Q,Dg),me.mixin(C_,Og);var T_=[{extension:{type:H.WebGLLoader,name:`pixijs-3d`},load:()=>t(()=>Promise.resolve().then(()=>Dl),void 0,import.meta.url)},{extension:{type:H.WebGPULoader,name:`pixijs-3d`},load:()=>t(()=>Promise.resolve().then(()=>md),void 0,import.meta.url)}];w_(),me.add(...T_);export{G as a,Yg as i,s_ as n,Xg as r,C_ as t};