import{a as nr,b as Vo}from"./chunk-DZ3GM4IW.js";import{a as u,b as Lr}from"./chunk-XUSV3KOD.js";var z=1e-6,te=typeof Float32Array<"u"?Float32Array:Array,Oe=Math.random,Ho="zyx";function Xe(n){return n>=0?Math.round(n):n%.5===0?Math.floor(n):Math.round(n)}u(Xe,"round");var z0=Math.PI/180,G0=180/Math.PI;var ae={};Lr(ae,{add:()=>Bh,adjoint:()=>Ah,clone:()=>_h,copy:()=>xh,create:()=>Ss,determinant:()=>Sh,equals:()=>Hh,exactEquals:()=>Vh,frob:()=>kh,fromMat2d:()=>Ph,fromMat4:()=>gh,fromQuat:()=>Nh,fromRotation:()=>Ih,fromScaling:()=>Dh,fromTranslation:()=>Lh,fromValues:()=>wh,identity:()=>bh,invert:()=>Eh,mul:()=>Xh,multiply:()=>Xo,multiplyScalar:()=>zh,multiplyScalarAndAdd:()=>Gh,normalFromMat4:()=>Uh,projection:()=>Oh,rotate:()=>Rh,scale:()=>Ch,set:()=>yh,str:()=>Fh,sub:()=>Wh,subtract:()=>Wo,translate:()=>Mh,transpose:()=>Th});function Ss(){var n=new te(9);return te!=Float32Array&&(n[1]=0,n[2]=0,n[3]=0,n[5]=0,n[6]=0,n[7]=0),n[0]=1,n[4]=1,n[8]=1,n}u(Ss,"create");function gh(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[4],n[4]=e[5],n[5]=e[6],n[6]=e[8],n[7]=e[9],n[8]=e[10],n}u(gh,"fromMat4");function _h(n){var e=new te(9);return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e}u(_h,"clone");function xh(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n}u(xh,"copy");function wh(n,e,t,r,i,s,o,a,l){var h=new te(9);return h[0]=n,h[1]=e,h[2]=t,h[3]=r,h[4]=i,h[5]=s,h[6]=o,h[7]=a,h[8]=l,h}u(wh,"fromValues");function yh(n,e,t,r,i,s,o,a,l,h){return n[0]=e,n[1]=t,n[2]=r,n[3]=i,n[4]=s,n[5]=o,n[6]=a,n[7]=l,n[8]=h,n}u(yh,"set");function bh(n){return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=1,n[5]=0,n[6]=0,n[7]=0,n[8]=1,n}u(bh,"identity");function Th(n,e){if(n===e){var t=e[1],r=e[2],i=e[5];n[1]=e[3],n[2]=e[6],n[3]=t,n[5]=e[7],n[6]=r,n[7]=i}else n[0]=e[0],n[1]=e[3],n[2]=e[6],n[3]=e[1],n[4]=e[4],n[5]=e[7],n[6]=e[2],n[7]=e[5],n[8]=e[8];return n}u(Th,"transpose");function Eh(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=c*o-a*h,f=-c*s+a*l,m=h*s-o*l,p=t*d+r*f+i*m;return p?(p=1/p,n[0]=d*p,n[1]=(-c*r+i*h)*p,n[2]=(a*r-i*o)*p,n[3]=f*p,n[4]=(c*t-i*l)*p,n[5]=(-a*t+i*s)*p,n[6]=m*p,n[7]=(-h*t+r*l)*p,n[8]=(o*t-r*s)*p,n):null}u(Eh,"invert");function Ah(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return n[0]=o*c-a*h,n[1]=i*h-r*c,n[2]=r*a-i*o,n[3]=a*l-s*c,n[4]=t*c-i*l,n[5]=i*s-t*a,n[6]=s*h-o*l,n[7]=r*l-t*h,n[8]=t*o-r*s,n}u(Ah,"adjoint");function Sh(n){var e=n[0],t=n[1],r=n[2],i=n[3],s=n[4],o=n[5],a=n[6],l=n[7],h=n[8];return e*(h*s-o*l)+t*(-h*i+o*a)+r*(l*i-s*a)}u(Sh,"determinant");function Xo(n,e,t){var r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],f=t[0],m=t[1],p=t[2],g=t[3],v=t[4],_=t[5],b=t[6],y=t[7],E=t[8];return n[0]=f*r+m*o+p*h,n[1]=f*i+m*a+p*c,n[2]=f*s+m*l+p*d,n[3]=g*r+v*o+_*h,n[4]=g*i+v*a+_*c,n[5]=g*s+v*l+_*d,n[6]=b*r+y*o+E*h,n[7]=b*i+y*a+E*c,n[8]=b*s+y*l+E*d,n}u(Xo,"multiply");function Mh(n,e,t){var r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],f=t[0],m=t[1];return n[0]=r,n[1]=i,n[2]=s,n[3]=o,n[4]=a,n[5]=l,n[6]=f*r+m*o+h,n[7]=f*i+m*a+c,n[8]=f*s+m*l+d,n}u(Mh,"translate");function Rh(n,e,t){var r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],f=Math.sin(t),m=Math.cos(t);return n[0]=m*r+f*o,n[1]=m*i+f*a,n[2]=m*s+f*l,n[3]=m*o-f*r,n[4]=m*a-f*i,n[5]=m*l-f*s,n[6]=h,n[7]=c,n[8]=d,n}u(Rh,"rotate");function Ch(n,e,t){var r=t[0],i=t[1];return n[0]=r*e[0],n[1]=r*e[1],n[2]=r*e[2],n[3]=i*e[3],n[4]=i*e[4],n[5]=i*e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n}u(Ch,"scale");function Lh(n,e){return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=1,n[5]=0,n[6]=e[0],n[7]=e[1],n[8]=1,n}u(Lh,"fromTranslation");function Ih(n,e){var t=Math.sin(e),r=Math.cos(e);return n[0]=r,n[1]=t,n[2]=0,n[3]=-t,n[4]=r,n[5]=0,n[6]=0,n[7]=0,n[8]=1,n}u(Ih,"fromRotation");function Dh(n,e){return n[0]=e[0],n[1]=0,n[2]=0,n[3]=0,n[4]=e[1],n[5]=0,n[6]=0,n[7]=0,n[8]=1,n}u(Dh,"fromScaling");function Ph(n,e){return n[0]=e[0],n[1]=e[1],n[2]=0,n[3]=e[2],n[4]=e[3],n[5]=0,n[6]=e[4],n[7]=e[5],n[8]=1,n}u(Ph,"fromMat2d");function Nh(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=t+t,a=r+r,l=i+i,h=t*o,c=r*o,d=r*a,f=i*o,m=i*a,p=i*l,g=s*o,v=s*a,_=s*l;return n[0]=1-d-p,n[3]=c-_,n[6]=f+v,n[1]=c+_,n[4]=1-h-p,n[7]=m-g,n[2]=f-v,n[5]=m+g,n[8]=1-h-d,n}u(Nh,"fromQuat");function Uh(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],f=e[10],m=e[11],p=e[12],g=e[13],v=e[14],_=e[15],b=t*a-r*o,y=t*l-i*o,E=t*h-s*o,w=r*l-i*a,A=r*h-s*a,R=i*h-s*l,L=c*g-d*p,I=c*v-f*p,P=c*_-m*p,F=d*v-f*g,U=d*_-m*g,O=f*_-m*v,N=b*O-y*U+E*F+w*P-A*I+R*L;return N?(N=1/N,n[0]=(a*O-l*U+h*F)*N,n[1]=(l*P-o*O-h*I)*N,n[2]=(o*U-a*P+h*L)*N,n[3]=(i*U-r*O-s*F)*N,n[4]=(t*O-i*P+s*I)*N,n[5]=(r*P-t*U-s*L)*N,n[6]=(g*R-v*A+_*w)*N,n[7]=(v*E-p*R-_*y)*N,n[8]=(p*A-g*E+_*b)*N,n):null}u(Uh,"normalFromMat4");function Oh(n,e,t){return n[0]=2/e,n[1]=0,n[2]=0,n[3]=0,n[4]=-2/t,n[5]=0,n[6]=-1,n[7]=1,n[8]=1,n}u(Oh,"projection");function Fh(n){return"mat3("+n[0]+", "+n[1]+", "+n[2]+", "+n[3]+", "+n[4]+", "+n[5]+", "+n[6]+", "+n[7]+", "+n[8]+")"}u(Fh,"str");function kh(n){return Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]+n[3]*n[3]+n[4]*n[4]+n[5]*n[5]+n[6]*n[6]+n[7]*n[7]+n[8]*n[8])}u(kh,"frob");function Bh(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n[4]=e[4]+t[4],n[5]=e[5]+t[5],n[6]=e[6]+t[6],n[7]=e[7]+t[7],n[8]=e[8]+t[8],n}u(Bh,"add");function Wo(n,e,t){return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n[3]=e[3]-t[3],n[4]=e[4]-t[4],n[5]=e[5]-t[5],n[6]=e[6]-t[6],n[7]=e[7]-t[7],n[8]=e[8]-t[8],n}u(Wo,"subtract");function zh(n,e,t){return n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n[3]=e[3]*t,n[4]=e[4]*t,n[5]=e[5]*t,n[6]=e[6]*t,n[7]=e[7]*t,n[8]=e[8]*t,n}u(zh,"multiplyScalar");function Gh(n,e,t,r){return n[0]=e[0]+t[0]*r,n[1]=e[1]+t[1]*r,n[2]=e[2]+t[2]*r,n[3]=e[3]+t[3]*r,n[4]=e[4]+t[4]*r,n[5]=e[5]+t[5]*r,n[6]=e[6]+t[6]*r,n[7]=e[7]+t[7]*r,n[8]=e[8]+t[8]*r,n}u(Gh,"multiplyScalarAndAdd");function Vh(n,e){return n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3]&&n[4]===e[4]&&n[5]===e[5]&&n[6]===e[6]&&n[7]===e[7]&&n[8]===e[8]}u(Vh,"exactEquals");function Hh(n,e){var t=n[0],r=n[1],i=n[2],s=n[3],o=n[4],a=n[5],l=n[6],h=n[7],c=n[8],d=e[0],f=e[1],m=e[2],p=e[3],g=e[4],v=e[5],_=e[6],b=e[7],y=e[8];return Math.abs(t-d)<=z*Math.max(1,Math.abs(t),Math.abs(d))&&Math.abs(r-f)<=z*Math.max(1,Math.abs(r),Math.abs(f))&&Math.abs(i-m)<=z*Math.max(1,Math.abs(i),Math.abs(m))&&Math.abs(s-p)<=z*Math.max(1,Math.abs(s),Math.abs(p))&&Math.abs(o-g)<=z*Math.max(1,Math.abs(o),Math.abs(g))&&Math.abs(a-v)<=z*Math.max(1,Math.abs(a),Math.abs(v))&&Math.abs(l-_)<=z*Math.max(1,Math.abs(l),Math.abs(_))&&Math.abs(h-b)<=z*Math.max(1,Math.abs(h),Math.abs(b))&&Math.abs(c-y)<=z*Math.max(1,Math.abs(c),Math.abs(y))}u(Hh,"equals");var Xh=Xo,Wh=Wo;var S={};Lr(S,{add:()=>Lc,adjoint:()=>Zh,clone:()=>Jh,copy:()=>qh,create:()=>Yh,decompose:()=>vc,determinant:()=>ec,equals:()=>Nc,exactEquals:()=>Pc,frob:()=>Cc,fromQuat:()=>xc,fromQuat2:()=>fc,fromRotation:()=>hc,fromRotationTranslation:()=>qo,fromRotationTranslationScale:()=>gc,fromRotationTranslationScaleOrigin:()=>_c,fromScaling:()=>lc,fromTranslation:()=>ac,fromValues:()=>Kh,fromXRotation:()=>cc,fromYRotation:()=>uc,fromZRotation:()=>dc,frustum:()=>wc,getRotation:()=>pc,getScaling:()=>Ko,getTranslation:()=>mc,identity:()=>Yo,invert:()=>Qh,lookAt:()=>Sc,mul:()=>Uc,multiply:()=>Jo,multiplyScalar:()=>Ic,multiplyScalarAndAdd:()=>Dc,ortho:()=>Ec,orthoNO:()=>$o,orthoZO:()=>Ac,perspective:()=>yc,perspectiveFromFieldOfView:()=>Tc,perspectiveNO:()=>jo,perspectiveZO:()=>bc,rotate:()=>nc,rotateX:()=>ic,rotateY:()=>sc,rotateZ:()=>oc,scale:()=>rc,set:()=>jh,str:()=>Rc,sub:()=>Oc,subtract:()=>Qo,targetTo:()=>Mc,translate:()=>tc,transpose:()=>$h});function Yh(){var n=new te(16);return te!=Float32Array&&(n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0),n[0]=1,n[5]=1,n[10]=1,n[15]=1,n}u(Yh,"create");function Jh(n){var e=new te(16);return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],e}u(Jh,"clone");function qh(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n}u(qh,"copy");function Kh(n,e,t,r,i,s,o,a,l,h,c,d,f,m,p,g){var v=new te(16);return v[0]=n,v[1]=e,v[2]=t,v[3]=r,v[4]=i,v[5]=s,v[6]=o,v[7]=a,v[8]=l,v[9]=h,v[10]=c,v[11]=d,v[12]=f,v[13]=m,v[14]=p,v[15]=g,v}u(Kh,"fromValues");function jh(n,e,t,r,i,s,o,a,l,h,c,d,f,m,p,g,v){return n[0]=e,n[1]=t,n[2]=r,n[3]=i,n[4]=s,n[5]=o,n[6]=a,n[7]=l,n[8]=h,n[9]=c,n[10]=d,n[11]=f,n[12]=m,n[13]=p,n[14]=g,n[15]=v,n}u(jh,"set");function Yo(n){return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}u(Yo,"identity");function $h(n,e){if(n===e){var t=e[1],r=e[2],i=e[3],s=e[6],o=e[7],a=e[11];n[1]=e[4],n[2]=e[8],n[3]=e[12],n[4]=t,n[6]=e[9],n[7]=e[13],n[8]=r,n[9]=s,n[11]=e[14],n[12]=i,n[13]=o,n[14]=a}else n[0]=e[0],n[1]=e[4],n[2]=e[8],n[3]=e[12],n[4]=e[1],n[5]=e[5],n[6]=e[9],n[7]=e[13],n[8]=e[2],n[9]=e[6],n[10]=e[10],n[11]=e[14],n[12]=e[3],n[13]=e[7],n[14]=e[11],n[15]=e[15];return n}u($h,"transpose");function Qh(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],f=e[10],m=e[11],p=e[12],g=e[13],v=e[14],_=e[15],b=t*a-r*o,y=t*l-i*o,E=t*h-s*o,w=r*l-i*a,A=r*h-s*a,R=i*h-s*l,L=c*g-d*p,I=c*v-f*p,P=c*_-m*p,F=d*v-f*g,U=d*_-m*g,O=f*_-m*v,N=b*O-y*U+E*F+w*P-A*I+R*L;return N?(N=1/N,n[0]=(a*O-l*U+h*F)*N,n[1]=(i*U-r*O-s*F)*N,n[2]=(g*R-v*A+_*w)*N,n[3]=(f*A-d*R-m*w)*N,n[4]=(l*P-o*O-h*I)*N,n[5]=(t*O-i*P+s*I)*N,n[6]=(v*E-p*R-_*y)*N,n[7]=(c*R-f*E+m*y)*N,n[8]=(o*U-a*P+h*L)*N,n[9]=(r*P-t*U-s*L)*N,n[10]=(p*A-g*E+_*b)*N,n[11]=(d*E-c*A-m*b)*N,n[12]=(a*I-o*F-l*L)*N,n[13]=(t*F-r*I+i*L)*N,n[14]=(g*y-p*w-v*b)*N,n[15]=(c*w-d*y+f*b)*N,n):null}u(Qh,"invert");function Zh(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],f=e[10],m=e[11],p=e[12],g=e[13],v=e[14],_=e[15],b=t*a-r*o,y=t*l-i*o,E=t*h-s*o,w=r*l-i*a,A=r*h-s*a,R=i*h-s*l,L=c*g-d*p,I=c*v-f*p,P=c*_-m*p,F=d*v-f*g,U=d*_-m*g,O=f*_-m*v;return n[0]=a*O-l*U+h*F,n[1]=i*U-r*O-s*F,n[2]=g*R-v*A+_*w,n[3]=f*A-d*R-m*w,n[4]=l*P-o*O-h*I,n[5]=t*O-i*P+s*I,n[6]=v*E-p*R-_*y,n[7]=c*R-f*E+m*y,n[8]=o*U-a*P+h*L,n[9]=r*P-t*U-s*L,n[10]=p*A-g*E+_*b,n[11]=d*E-c*A-m*b,n[12]=a*I-o*F-l*L,n[13]=t*F-r*I+i*L,n[14]=g*y-p*w-v*b,n[15]=c*w-d*y+f*b,n}u(Zh,"adjoint");function ec(n){var e=n[0],t=n[1],r=n[2],i=n[3],s=n[4],o=n[5],a=n[6],l=n[7],h=n[8],c=n[9],d=n[10],f=n[11],m=n[12],p=n[13],g=n[14],v=n[15],_=e*o-t*s,b=e*a-r*s,y=t*a-r*o,E=h*p-c*m,w=h*g-d*m,A=c*g-d*p,R=e*A-t*w+r*E,L=s*A-o*w+a*E,I=h*y-c*b+d*_,P=m*y-p*b+g*_;return l*R-i*L+v*I-f*P}u(ec,"determinant");function Jo(n,e,t){var r=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],f=e[9],m=e[10],p=e[11],g=e[12],v=e[13],_=e[14],b=e[15],y=t[0],E=t[1],w=t[2],A=t[3];return n[0]=y*r+E*a+w*d+A*g,n[1]=y*i+E*l+w*f+A*v,n[2]=y*s+E*h+w*m+A*_,n[3]=y*o+E*c+w*p+A*b,y=t[4],E=t[5],w=t[6],A=t[7],n[4]=y*r+E*a+w*d+A*g,n[5]=y*i+E*l+w*f+A*v,n[6]=y*s+E*h+w*m+A*_,n[7]=y*o+E*c+w*p+A*b,y=t[8],E=t[9],w=t[10],A=t[11],n[8]=y*r+E*a+w*d+A*g,n[9]=y*i+E*l+w*f+A*v,n[10]=y*s+E*h+w*m+A*_,n[11]=y*o+E*c+w*p+A*b,y=t[12],E=t[13],w=t[14],A=t[15],n[12]=y*r+E*a+w*d+A*g,n[13]=y*i+E*l+w*f+A*v,n[14]=y*s+E*h+w*m+A*_,n[15]=y*o+E*c+w*p+A*b,n}u(Jo,"multiply");function tc(n,e,t){var r=t[0],i=t[1],s=t[2],o,a,l,h,c,d,f,m,p,g,v,_;return e===n?(n[12]=e[0]*r+e[4]*i+e[8]*s+e[12],n[13]=e[1]*r+e[5]*i+e[9]*s+e[13],n[14]=e[2]*r+e[6]*i+e[10]*s+e[14],n[15]=e[3]*r+e[7]*i+e[11]*s+e[15]):(o=e[0],a=e[1],l=e[2],h=e[3],c=e[4],d=e[5],f=e[6],m=e[7],p=e[8],g=e[9],v=e[10],_=e[11],n[0]=o,n[1]=a,n[2]=l,n[3]=h,n[4]=c,n[5]=d,n[6]=f,n[7]=m,n[8]=p,n[9]=g,n[10]=v,n[11]=_,n[12]=o*r+c*i+p*s+e[12],n[13]=a*r+d*i+g*s+e[13],n[14]=l*r+f*i+v*s+e[14],n[15]=h*r+m*i+_*s+e[15]),n}u(tc,"translate");function rc(n,e,t){var r=t[0],i=t[1],s=t[2];return n[0]=e[0]*r,n[1]=e[1]*r,n[2]=e[2]*r,n[3]=e[3]*r,n[4]=e[4]*i,n[5]=e[5]*i,n[6]=e[6]*i,n[7]=e[7]*i,n[8]=e[8]*s,n[9]=e[9]*s,n[10]=e[10]*s,n[11]=e[11]*s,n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n}u(rc,"scale");function nc(n,e,t,r){var i=r[0],s=r[1],o=r[2],a=Math.sqrt(i*i+s*s+o*o),l,h,c,d,f,m,p,g,v,_,b,y,E,w,A,R,L,I,P,F,U,O,N,Y;return a<z?null:(a=1/a,i*=a,s*=a,o*=a,l=Math.sin(t),h=Math.cos(t),c=1-h,d=e[0],f=e[1],m=e[2],p=e[3],g=e[4],v=e[5],_=e[6],b=e[7],y=e[8],E=e[9],w=e[10],A=e[11],R=i*i*c+h,L=s*i*c+o*l,I=o*i*c-s*l,P=i*s*c-o*l,F=s*s*c+h,U=o*s*c+i*l,O=i*o*c+s*l,N=s*o*c-i*l,Y=o*o*c+h,n[0]=d*R+g*L+y*I,n[1]=f*R+v*L+E*I,n[2]=m*R+_*L+w*I,n[3]=p*R+b*L+A*I,n[4]=d*P+g*F+y*U,n[5]=f*P+v*F+E*U,n[6]=m*P+_*F+w*U,n[7]=p*P+b*F+A*U,n[8]=d*O+g*N+y*Y,n[9]=f*O+v*N+E*Y,n[10]=m*O+_*N+w*Y,n[11]=p*O+b*N+A*Y,e!==n&&(n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n)}u(nc,"rotate");function ic(n,e,t){var r=Math.sin(t),i=Math.cos(t),s=e[4],o=e[5],a=e[6],l=e[7],h=e[8],c=e[9],d=e[10],f=e[11];return e!==n&&(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[4]=s*i+h*r,n[5]=o*i+c*r,n[6]=a*i+d*r,n[7]=l*i+f*r,n[8]=h*i-s*r,n[9]=c*i-o*r,n[10]=d*i-a*r,n[11]=f*i-l*r,n}u(ic,"rotateX");function sc(n,e,t){var r=Math.sin(t),i=Math.cos(t),s=e[0],o=e[1],a=e[2],l=e[3],h=e[8],c=e[9],d=e[10],f=e[11];return e!==n&&(n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*i-h*r,n[1]=o*i-c*r,n[2]=a*i-d*r,n[3]=l*i-f*r,n[8]=s*r+h*i,n[9]=o*r+c*i,n[10]=a*r+d*i,n[11]=l*r+f*i,n}u(sc,"rotateY");function oc(n,e,t){var r=Math.sin(t),i=Math.cos(t),s=e[0],o=e[1],a=e[2],l=e[3],h=e[4],c=e[5],d=e[6],f=e[7];return e!==n&&(n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*i+h*r,n[1]=o*i+c*r,n[2]=a*i+d*r,n[3]=l*i+f*r,n[4]=h*i-s*r,n[5]=c*i-o*r,n[6]=d*i-a*r,n[7]=f*i-l*r,n}u(oc,"rotateZ");function ac(n,e){return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=e[0],n[13]=e[1],n[14]=e[2],n[15]=1,n}u(ac,"fromTranslation");function lc(n,e){return n[0]=e[0],n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=e[1],n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=e[2],n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}u(lc,"fromScaling");function hc(n,e,t){var r=t[0],i=t[1],s=t[2],o=Math.sqrt(r*r+i*i+s*s),a,l,h;return o<z?null:(o=1/o,r*=o,i*=o,s*=o,a=Math.sin(e),l=Math.cos(e),h=1-l,n[0]=r*r*h+l,n[1]=i*r*h+s*a,n[2]=s*r*h-i*a,n[3]=0,n[4]=r*i*h-s*a,n[5]=i*i*h+l,n[6]=s*i*h+r*a,n[7]=0,n[8]=r*s*h+i*a,n[9]=i*s*h-r*a,n[10]=s*s*h+l,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n)}u(hc,"fromRotation");function cc(n,e){var t=Math.sin(e),r=Math.cos(e);return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=r,n[6]=t,n[7]=0,n[8]=0,n[9]=-t,n[10]=r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}u(cc,"fromXRotation");function uc(n,e){var t=Math.sin(e),r=Math.cos(e);return n[0]=r,n[1]=0,n[2]=-t,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=t,n[9]=0,n[10]=r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}u(uc,"fromYRotation");function dc(n,e){var t=Math.sin(e),r=Math.cos(e);return n[0]=r,n[1]=t,n[2]=0,n[3]=0,n[4]=-t,n[5]=r,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}u(dc,"fromZRotation");function qo(n,e,t){var r=e[0],i=e[1],s=e[2],o=e[3],a=r+r,l=i+i,h=s+s,c=r*a,d=r*l,f=r*h,m=i*l,p=i*h,g=s*h,v=o*a,_=o*l,b=o*h;return n[0]=1-(m+g),n[1]=d+b,n[2]=f-_,n[3]=0,n[4]=d-b,n[5]=1-(c+g),n[6]=p+v,n[7]=0,n[8]=f+_,n[9]=p-v,n[10]=1-(c+m),n[11]=0,n[12]=t[0],n[13]=t[1],n[14]=t[2],n[15]=1,n}u(qo,"fromRotationTranslation");function fc(n,e){var t=new te(3),r=-e[0],i=-e[1],s=-e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=r*r+i*i+s*s+o*o;return d>0?(t[0]=(a*o+c*r+l*s-h*i)*2/d,t[1]=(l*o+c*i+h*r-a*s)*2/d,t[2]=(h*o+c*s+a*i-l*r)*2/d):(t[0]=(a*o+c*r+l*s-h*i)*2,t[1]=(l*o+c*i+h*r-a*s)*2,t[2]=(h*o+c*s+a*i-l*r)*2),qo(n,e,t),n}u(fc,"fromQuat2");function mc(n,e){return n[0]=e[12],n[1]=e[13],n[2]=e[14],n}u(mc,"getTranslation");function Ko(n,e){var t=e[0],r=e[1],i=e[2],s=e[4],o=e[5],a=e[6],l=e[8],h=e[9],c=e[10];return n[0]=Math.sqrt(t*t+r*r+i*i),n[1]=Math.sqrt(s*s+o*o+a*a),n[2]=Math.sqrt(l*l+h*h+c*c),n}u(Ko,"getScaling");function pc(n,e){var t=new te(3);Ko(t,e);var r=1/t[0],i=1/t[1],s=1/t[2],o=e[0]*r,a=e[1]*i,l=e[2]*s,h=e[4]*r,c=e[5]*i,d=e[6]*s,f=e[8]*r,m=e[9]*i,p=e[10]*s,g=o+c+p,v=0;return g>0?(v=Math.sqrt(g+1)*2,n[3]=.25*v,n[0]=(d-m)/v,n[1]=(f-l)/v,n[2]=(a-h)/v):o>c&&o>p?(v=Math.sqrt(1+o-c-p)*2,n[3]=(d-m)/v,n[0]=.25*v,n[1]=(a+h)/v,n[2]=(f+l)/v):c>p?(v=Math.sqrt(1+c-o-p)*2,n[3]=(f-l)/v,n[0]=(a+h)/v,n[1]=.25*v,n[2]=(d+m)/v):(v=Math.sqrt(1+p-o-c)*2,n[3]=(a-h)/v,n[0]=(f+l)/v,n[1]=(d+m)/v,n[2]=.25*v),n}u(pc,"getRotation");function vc(n,e,t,r){e[0]=r[12],e[1]=r[13],e[2]=r[14];var i=r[0],s=r[1],o=r[2],a=r[4],l=r[5],h=r[6],c=r[8],d=r[9],f=r[10];t[0]=Math.sqrt(i*i+s*s+o*o),t[1]=Math.sqrt(a*a+l*l+h*h),t[2]=Math.sqrt(c*c+d*d+f*f);var m=1/t[0],p=1/t[1],g=1/t[2],v=i*m,_=s*p,b=o*g,y=a*m,E=l*p,w=h*g,A=c*m,R=d*p,L=f*g,I=v+E+L,P=0;return I>0?(P=Math.sqrt(I+1)*2,n[3]=.25*P,n[0]=(w-R)/P,n[1]=(A-b)/P,n[2]=(_-y)/P):v>E&&v>L?(P=Math.sqrt(1+v-E-L)*2,n[3]=(w-R)/P,n[0]=.25*P,n[1]=(_+y)/P,n[2]=(A+b)/P):E>L?(P=Math.sqrt(1+E-v-L)*2,n[3]=(A-b)/P,n[0]=(_+y)/P,n[1]=.25*P,n[2]=(w+R)/P):(P=Math.sqrt(1+L-v-E)*2,n[3]=(_-y)/P,n[0]=(A+b)/P,n[1]=(w+R)/P,n[2]=.25*P),n}u(vc,"decompose");function gc(n,e,t,r){var i=e[0],s=e[1],o=e[2],a=e[3],l=i+i,h=s+s,c=o+o,d=i*l,f=i*h,m=i*c,p=s*h,g=s*c,v=o*c,_=a*l,b=a*h,y=a*c,E=r[0],w=r[1],A=r[2];return n[0]=(1-(p+v))*E,n[1]=(f+y)*E,n[2]=(m-b)*E,n[3]=0,n[4]=(f-y)*w,n[5]=(1-(d+v))*w,n[6]=(g+_)*w,n[7]=0,n[8]=(m+b)*A,n[9]=(g-_)*A,n[10]=(1-(d+p))*A,n[11]=0,n[12]=t[0],n[13]=t[1],n[14]=t[2],n[15]=1,n}u(gc,"fromRotationTranslationScale");function _c(n,e,t,r,i){var s=e[0],o=e[1],a=e[2],l=e[3],h=s+s,c=o+o,d=a+a,f=s*h,m=s*c,p=s*d,g=o*c,v=o*d,_=a*d,b=l*h,y=l*c,E=l*d,w=r[0],A=r[1],R=r[2],L=i[0],I=i[1],P=i[2],F=(1-(g+_))*w,U=(m+E)*w,O=(p-y)*w,N=(m-E)*A,Y=(1-(f+_))*A,ee=(v+b)*A,j=(p+y)*R,Ie=(v-b)*R,Ge=(1-(f+g))*R;return n[0]=F,n[1]=U,n[2]=O,n[3]=0,n[4]=N,n[5]=Y,n[6]=ee,n[7]=0,n[8]=j,n[9]=Ie,n[10]=Ge,n[11]=0,n[12]=t[0]+L-(F*L+N*I+j*P),n[13]=t[1]+I-(U*L+Y*I+Ie*P),n[14]=t[2]+P-(O*L+ee*I+Ge*P),n[15]=1,n}u(_c,"fromRotationTranslationScaleOrigin");function xc(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=t+t,a=r+r,l=i+i,h=t*o,c=r*o,d=r*a,f=i*o,m=i*a,p=i*l,g=s*o,v=s*a,_=s*l;return n[0]=1-d-p,n[1]=c+_,n[2]=f-v,n[3]=0,n[4]=c-_,n[5]=1-h-p,n[6]=m+g,n[7]=0,n[8]=f+v,n[9]=m-g,n[10]=1-h-d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}u(xc,"fromQuat");function wc(n,e,t,r,i,s,o){var a=1/(t-e),l=1/(i-r),h=1/(s-o);return n[0]=s*2*a,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=s*2*l,n[6]=0,n[7]=0,n[8]=(t+e)*a,n[9]=(i+r)*l,n[10]=(o+s)*h,n[11]=-1,n[12]=0,n[13]=0,n[14]=o*s*2*h,n[15]=0,n}u(wc,"frustum");function jo(n,e,t,r,i){var s=1/Math.tan(e/2);if(n[0]=s/t,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=s,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[11]=-1,n[12]=0,n[13]=0,n[15]=0,i!=null&&i!==1/0){var o=1/(r-i);n[10]=(i+r)*o,n[14]=2*i*r*o}else n[10]=-1,n[14]=-2*r;return n}u(jo,"perspectiveNO");var yc=jo;function bc(n,e,t,r,i){var s=1/Math.tan(e/2);if(n[0]=s/t,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=s,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[11]=-1,n[12]=0,n[13]=0,n[15]=0,i!=null&&i!==1/0){var o=1/(r-i);n[10]=i*o,n[14]=i*r*o}else n[10]=-1,n[14]=-r;return n}u(bc,"perspectiveZO");function Tc(n,e,t,r){var i=Math.tan(e.upDegrees*Math.PI/180),s=Math.tan(e.downDegrees*Math.PI/180),o=Math.tan(e.leftDegrees*Math.PI/180),a=Math.tan(e.rightDegrees*Math.PI/180),l=2/(o+a),h=2/(i+s);return n[0]=l,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=h,n[6]=0,n[7]=0,n[8]=-((o-a)*l*.5),n[9]=(i-s)*h*.5,n[10]=r/(t-r),n[11]=-1,n[12]=0,n[13]=0,n[14]=r*t/(t-r),n[15]=0,n}u(Tc,"perspectiveFromFieldOfView");function $o(n,e,t,r,i,s,o){var a=1/(e-t),l=1/(r-i),h=1/(s-o);return n[0]=-2*a,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=-2*l,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=2*h,n[11]=0,n[12]=(e+t)*a,n[13]=(i+r)*l,n[14]=(o+s)*h,n[15]=1,n}u($o,"orthoNO");var Ec=$o;function Ac(n,e,t,r,i,s,o){var a=1/(e-t),l=1/(r-i),h=1/(s-o);return n[0]=-2*a,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=-2*l,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=h,n[11]=0,n[12]=(e+t)*a,n[13]=(i+r)*l,n[14]=s*h,n[15]=1,n}u(Ac,"orthoZO");function Sc(n,e,t,r){var i,s,o,a,l,h,c,d,f,m,p=e[0],g=e[1],v=e[2],_=r[0],b=r[1],y=r[2],E=t[0],w=t[1],A=t[2];return Math.abs(p-E)<z&&Math.abs(g-w)<z&&Math.abs(v-A)<z?Yo(n):(c=p-E,d=g-w,f=v-A,m=1/Math.sqrt(c*c+d*d+f*f),c*=m,d*=m,f*=m,i=b*f-y*d,s=y*c-_*f,o=_*d-b*c,m=Math.sqrt(i*i+s*s+o*o),m?(m=1/m,i*=m,s*=m,o*=m):(i=0,s=0,o=0),a=d*o-f*s,l=f*i-c*o,h=c*s-d*i,m=Math.sqrt(a*a+l*l+h*h),m?(m=1/m,a*=m,l*=m,h*=m):(a=0,l=0,h=0),n[0]=i,n[1]=a,n[2]=c,n[3]=0,n[4]=s,n[5]=l,n[6]=d,n[7]=0,n[8]=o,n[9]=h,n[10]=f,n[11]=0,n[12]=-(i*p+s*g+o*v),n[13]=-(a*p+l*g+h*v),n[14]=-(c*p+d*g+f*v),n[15]=1,n)}u(Sc,"lookAt");function Mc(n,e,t,r){var i=e[0],s=e[1],o=e[2],a=r[0],l=r[1],h=r[2],c=i-t[0],d=s-t[1],f=o-t[2],m=c*c+d*d+f*f;m>0&&(m=1/Math.sqrt(m),c*=m,d*=m,f*=m);var p=l*f-h*d,g=h*c-a*f,v=a*d-l*c;return m=p*p+g*g+v*v,m>0&&(m=1/Math.sqrt(m),p*=m,g*=m,v*=m),n[0]=p,n[1]=g,n[2]=v,n[3]=0,n[4]=d*v-f*g,n[5]=f*p-c*v,n[6]=c*g-d*p,n[7]=0,n[8]=c,n[9]=d,n[10]=f,n[11]=0,n[12]=i,n[13]=s,n[14]=o,n[15]=1,n}u(Mc,"targetTo");function Rc(n){return"mat4("+n[0]+", "+n[1]+", "+n[2]+", "+n[3]+", "+n[4]+", "+n[5]+", "+n[6]+", "+n[7]+", "+n[8]+", "+n[9]+", "+n[10]+", "+n[11]+", "+n[12]+", "+n[13]+", "+n[14]+", "+n[15]+")"}u(Rc,"str");function Cc(n){return Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]+n[3]*n[3]+n[4]*n[4]+n[5]*n[5]+n[6]*n[6]+n[7]*n[7]+n[8]*n[8]+n[9]*n[9]+n[10]*n[10]+n[11]*n[11]+n[12]*n[12]+n[13]*n[13]+n[14]*n[14]+n[15]*n[15])}u(Cc,"frob");function Lc(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n[4]=e[4]+t[4],n[5]=e[5]+t[5],n[6]=e[6]+t[6],n[7]=e[7]+t[7],n[8]=e[8]+t[8],n[9]=e[9]+t[9],n[10]=e[10]+t[10],n[11]=e[11]+t[11],n[12]=e[12]+t[12],n[13]=e[13]+t[13],n[14]=e[14]+t[14],n[15]=e[15]+t[15],n}u(Lc,"add");function Qo(n,e,t){return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n[3]=e[3]-t[3],n[4]=e[4]-t[4],n[5]=e[5]-t[5],n[6]=e[6]-t[6],n[7]=e[7]-t[7],n[8]=e[8]-t[8],n[9]=e[9]-t[9],n[10]=e[10]-t[10],n[11]=e[11]-t[11],n[12]=e[12]-t[12],n[13]=e[13]-t[13],n[14]=e[14]-t[14],n[15]=e[15]-t[15],n}u(Qo,"subtract");function Ic(n,e,t){return n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n[3]=e[3]*t,n[4]=e[4]*t,n[5]=e[5]*t,n[6]=e[6]*t,n[7]=e[7]*t,n[8]=e[8]*t,n[9]=e[9]*t,n[10]=e[10]*t,n[11]=e[11]*t,n[12]=e[12]*t,n[13]=e[13]*t,n[14]=e[14]*t,n[15]=e[15]*t,n}u(Ic,"multiplyScalar");function Dc(n,e,t,r){return n[0]=e[0]+t[0]*r,n[1]=e[1]+t[1]*r,n[2]=e[2]+t[2]*r,n[3]=e[3]+t[3]*r,n[4]=e[4]+t[4]*r,n[5]=e[5]+t[5]*r,n[6]=e[6]+t[6]*r,n[7]=e[7]+t[7]*r,n[8]=e[8]+t[8]*r,n[9]=e[9]+t[9]*r,n[10]=e[10]+t[10]*r,n[11]=e[11]+t[11]*r,n[12]=e[12]+t[12]*r,n[13]=e[13]+t[13]*r,n[14]=e[14]+t[14]*r,n[15]=e[15]+t[15]*r,n}u(Dc,"multiplyScalarAndAdd");function Pc(n,e){return n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3]&&n[4]===e[4]&&n[5]===e[5]&&n[6]===e[6]&&n[7]===e[7]&&n[8]===e[8]&&n[9]===e[9]&&n[10]===e[10]&&n[11]===e[11]&&n[12]===e[12]&&n[13]===e[13]&&n[14]===e[14]&&n[15]===e[15]}u(Pc,"exactEquals");function Nc(n,e){var t=n[0],r=n[1],i=n[2],s=n[3],o=n[4],a=n[5],l=n[6],h=n[7],c=n[8],d=n[9],f=n[10],m=n[11],p=n[12],g=n[13],v=n[14],_=n[15],b=e[0],y=e[1],E=e[2],w=e[3],A=e[4],R=e[5],L=e[6],I=e[7],P=e[8],F=e[9],U=e[10],O=e[11],N=e[12],Y=e[13],ee=e[14],j=e[15];return Math.abs(t-b)<=z*Math.max(1,Math.abs(t),Math.abs(b))&&Math.abs(r-y)<=z*Math.max(1,Math.abs(r),Math.abs(y))&&Math.abs(i-E)<=z*Math.max(1,Math.abs(i),Math.abs(E))&&Math.abs(s-w)<=z*Math.max(1,Math.abs(s),Math.abs(w))&&Math.abs(o-A)<=z*Math.max(1,Math.abs(o),Math.abs(A))&&Math.abs(a-R)<=z*Math.max(1,Math.abs(a),Math.abs(R))&&Math.abs(l-L)<=z*Math.max(1,Math.abs(l),Math.abs(L))&&Math.abs(h-I)<=z*Math.max(1,Math.abs(h),Math.abs(I))&&Math.abs(c-P)<=z*Math.max(1,Math.abs(c),Math.abs(P))&&Math.abs(d-F)<=z*Math.max(1,Math.abs(d),Math.abs(F))&&Math.abs(f-U)<=z*Math.max(1,Math.abs(f),Math.abs(U))&&Math.abs(m-O)<=z*Math.max(1,Math.abs(m),Math.abs(O))&&Math.abs(p-N)<=z*Math.max(1,Math.abs(p),Math.abs(N))&&Math.abs(g-Y)<=z*Math.max(1,Math.abs(g),Math.abs(Y))&&Math.abs(v-ee)<=z*Math.max(1,Math.abs(v),Math.abs(ee))&&Math.abs(_-j)<=z*Math.max(1,Math.abs(_),Math.abs(j))}u(Nc,"equals");var Uc=Jo,Oc=Qo;var D={};Lr(D,{add:()=>sd,calculateW:()=>qu,clone:()=>td,conjugate:()=>Qu,copy:()=>nd,create:()=>ks,dot:()=>_a,equals:()=>ud,exactEquals:()=>cd,exp:()=>ma,fromEuler:()=>Zu,fromMat3:()=>va,fromValues:()=>rd,getAngle:()=>Xu,getAxisAngle:()=>Hu,identity:()=>Vu,invert:()=>$u,len:()=>ld,length:()=>xa,lerp:()=>ad,ln:()=>pa,mul:()=>od,multiply:()=>fa,normalize:()=>Bs,pow:()=>Ku,random:()=>ju,rotateX:()=>Wu,rotateY:()=>Yu,rotateZ:()=>Ju,rotationTo:()=>dd,scale:()=>ga,set:()=>id,setAxes:()=>md,setAxisAngle:()=>da,slerp:()=>Kn,sqlerp:()=>fd,sqrLen:()=>hd,squaredLength:()=>wa,str:()=>ed});var x={};Lr(x,{add:()=>zc,angle:()=>au,bezier:()=>Zc,ceil:()=>Gc,clone:()=>Fc,copy:()=>kc,create:()=>Xn,cross:()=>sn,dist:()=>pu,distance:()=>na,div:()=>mu,divide:()=>ra,dot:()=>nn,equals:()=>uu,exactEquals:()=>cu,floor:()=>Vc,forEach:()=>_u,fromValues:()=>Wn,hermite:()=>Qc,inverse:()=>Kc,len:()=>Rs,length:()=>Zo,lerp:()=>jc,max:()=>Xc,min:()=>Hc,mul:()=>fu,multiply:()=>ta,negate:()=>qc,normalize:()=>Ms,random:()=>eu,rotateX:()=>iu,rotateY:()=>su,rotateZ:()=>ou,round:()=>Wc,scale:()=>Yc,scaleAndAdd:()=>Jc,set:()=>Bc,slerp:()=>$c,sqrDist:()=>vu,sqrLen:()=>gu,squaredDistance:()=>ia,squaredLength:()=>sa,str:()=>hu,sub:()=>du,subtract:()=>ea,transformMat3:()=>ru,transformMat4:()=>tu,transformQuat:()=>nu,zero:()=>lu});function Xn(){var n=new te(3);return te!=Float32Array&&(n[0]=0,n[1]=0,n[2]=0),n}u(Xn,"create");function Fc(n){var e=new te(3);return e[0]=n[0],e[1]=n[1],e[2]=n[2],e}u(Fc,"clone");function Zo(n){var e=n[0],t=n[1],r=n[2];return Math.sqrt(e*e+t*t+r*r)}u(Zo,"length");function Wn(n,e,t){var r=new te(3);return r[0]=n,r[1]=e,r[2]=t,r}u(Wn,"fromValues");function kc(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n}u(kc,"copy");function Bc(n,e,t,r){return n[0]=e,n[1]=t,n[2]=r,n}u(Bc,"set");function zc(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n}u(zc,"add");function ea(n,e,t){return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n}u(ea,"subtract");function ta(n,e,t){return n[0]=e[0]*t[0],n[1]=e[1]*t[1],n[2]=e[2]*t[2],n}u(ta,"multiply");function ra(n,e,t){return n[0]=e[0]/t[0],n[1]=e[1]/t[1],n[2]=e[2]/t[2],n}u(ra,"divide");function Gc(n,e){return n[0]=Math.ceil(e[0]),n[1]=Math.ceil(e[1]),n[2]=Math.ceil(e[2]),n}u(Gc,"ceil");function Vc(n,e){return n[0]=Math.floor(e[0]),n[1]=Math.floor(e[1]),n[2]=Math.floor(e[2]),n}u(Vc,"floor");function Hc(n,e,t){return n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n[2]=Math.min(e[2],t[2]),n}u(Hc,"min");function Xc(n,e,t){return n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n[2]=Math.max(e[2],t[2]),n}u(Xc,"max");function Wc(n,e){return n[0]=Xe(e[0]),n[1]=Xe(e[1]),n[2]=Xe(e[2]),n}u(Wc,"round");function Yc(n,e,t){return n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n}u(Yc,"scale");function Jc(n,e,t,r){return n[0]=e[0]+t[0]*r,n[1]=e[1]+t[1]*r,n[2]=e[2]+t[2]*r,n}u(Jc,"scaleAndAdd");function na(n,e){var t=e[0]-n[0],r=e[1]-n[1],i=e[2]-n[2];return Math.sqrt(t*t+r*r+i*i)}u(na,"distance");function ia(n,e){var t=e[0]-n[0],r=e[1]-n[1],i=e[2]-n[2];return t*t+r*r+i*i}u(ia,"squaredDistance");function sa(n){var e=n[0],t=n[1],r=n[2];return e*e+t*t+r*r}u(sa,"squaredLength");function qc(n,e){return n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n}u(qc,"negate");function Kc(n,e){return n[0]=1/e[0],n[1]=1/e[1],n[2]=1/e[2],n}u(Kc,"inverse");function Ms(n,e){var t=e[0],r=e[1],i=e[2],s=t*t+r*r+i*i;return s>0&&(s=1/Math.sqrt(s)),n[0]=e[0]*s,n[1]=e[1]*s,n[2]=e[2]*s,n}u(Ms,"normalize");function nn(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}u(nn,"dot");function sn(n,e,t){var r=e[0],i=e[1],s=e[2],o=t[0],a=t[1],l=t[2];return n[0]=i*l-s*a,n[1]=s*o-r*l,n[2]=r*a-i*o,n}u(sn,"cross");function jc(n,e,t,r){var i=e[0],s=e[1],o=e[2];return n[0]=i+r*(t[0]-i),n[1]=s+r*(t[1]-s),n[2]=o+r*(t[2]-o),n}u(jc,"lerp");function $c(n,e,t,r){var i=Math.acos(Math.min(Math.max(nn(e,t),-1),1)),s=Math.sin(i),o=Math.sin((1-r)*i)/s,a=Math.sin(r*i)/s;return n[0]=o*e[0]+a*t[0],n[1]=o*e[1]+a*t[1],n[2]=o*e[2]+a*t[2],n}u($c,"slerp");function Qc(n,e,t,r,i,s){var o=s*s,a=o*(2*s-3)+1,l=o*(s-2)+s,h=o*(s-1),c=o*(3-2*s);return n[0]=e[0]*a+t[0]*l+r[0]*h+i[0]*c,n[1]=e[1]*a+t[1]*l+r[1]*h+i[1]*c,n[2]=e[2]*a+t[2]*l+r[2]*h+i[2]*c,n}u(Qc,"hermite");function Zc(n,e,t,r,i,s){var o=1-s,a=o*o,l=s*s,h=a*o,c=3*s*a,d=3*l*o,f=l*s;return n[0]=e[0]*h+t[0]*c+r[0]*d+i[0]*f,n[1]=e[1]*h+t[1]*c+r[1]*d+i[1]*f,n[2]=e[2]*h+t[2]*c+r[2]*d+i[2]*f,n}u(Zc,"bezier");function eu(n,e){e=e===void 0?1:e;var t=Oe()*2*Math.PI,r=Oe()*2-1,i=Math.sqrt(1-r*r)*e;return n[0]=Math.cos(t)*i,n[1]=Math.sin(t)*i,n[2]=r*e,n}u(eu,"random");function tu(n,e,t){var r=e[0],i=e[1],s=e[2],o=t[3]*r+t[7]*i+t[11]*s+t[15];return o=o||1,n[0]=(t[0]*r+t[4]*i+t[8]*s+t[12])/o,n[1]=(t[1]*r+t[5]*i+t[9]*s+t[13])/o,n[2]=(t[2]*r+t[6]*i+t[10]*s+t[14])/o,n}u(tu,"transformMat4");function ru(n,e,t){var r=e[0],i=e[1],s=e[2];return n[0]=r*t[0]+i*t[3]+s*t[6],n[1]=r*t[1]+i*t[4]+s*t[7],n[2]=r*t[2]+i*t[5]+s*t[8],n}u(ru,"transformMat3");function nu(n,e,t){var r=t[0],i=t[1],s=t[2],o=t[3],a=e[0],l=e[1],h=e[2],c=i*h-s*l,d=s*a-r*h,f=r*l-i*a;return c=c+c,d=d+d,f=f+f,n[0]=a+o*c+i*f-s*d,n[1]=l+o*d+s*c-r*f,n[2]=h+o*f+r*d-i*c,n}u(nu,"transformQuat");function iu(n,e,t,r){var i=[],s=[];return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i[2]=e[2]-t[2],s[0]=i[0],s[1]=i[1]*Math.cos(r)-i[2]*Math.sin(r),s[2]=i[1]*Math.sin(r)+i[2]*Math.cos(r),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n}u(iu,"rotateX");function su(n,e,t,r){var i=[],s=[];return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i[2]=e[2]-t[2],s[0]=i[2]*Math.sin(r)+i[0]*Math.cos(r),s[1]=i[1],s[2]=i[2]*Math.cos(r)-i[0]*Math.sin(r),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n}u(su,"rotateY");function ou(n,e,t,r){var i=[],s=[];return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i[2]=e[2]-t[2],s[0]=i[0]*Math.cos(r)-i[1]*Math.sin(r),s[1]=i[0]*Math.sin(r)+i[1]*Math.cos(r),s[2]=i[2],n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n}u(ou,"rotateZ");function au(n,e){var t=n[0],r=n[1],i=n[2],s=e[0],o=e[1],a=e[2],l=Math.sqrt((t*t+r*r+i*i)*(s*s+o*o+a*a)),h=l&&nn(n,e)/l;return Math.acos(Math.min(Math.max(h,-1),1))}u(au,"angle");function lu(n){return n[0]=0,n[1]=0,n[2]=0,n}u(lu,"zero");function hu(n){return"vec3("+n[0]+", "+n[1]+", "+n[2]+")"}u(hu,"str");function cu(n,e){return n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]}u(cu,"exactEquals");function uu(n,e){var t=n[0],r=n[1],i=n[2],s=e[0],o=e[1],a=e[2];return Math.abs(t-s)<=z*Math.max(1,Math.abs(t),Math.abs(s))&&Math.abs(r-o)<=z*Math.max(1,Math.abs(r),Math.abs(o))&&Math.abs(i-a)<=z*Math.max(1,Math.abs(i),Math.abs(a))}u(uu,"equals");var du=ea,fu=ta,mu=ra,pu=na,vu=ia,Rs=Zo,gu=sa,_u=(function(){var n=Xn();return function(e,t,r,i,s,o){var a,l;for(t||(t=3),r||(r=0),i?l=Math.min(i*t+r,e.length):l=e.length,a=r;a<l;a+=t)n[0]=e[a],n[1]=e[a+1],n[2]=e[a+2],s(n,n,o),e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2];return e}})();var se={};Lr(se,{add:()=>Ps,ceil:()=>xu,clone:()=>Cs,copy:()=>Is,create:()=>oa,cross:()=>Mu,dist:()=>Fu,distance:()=>ca,div:()=>Ou,divide:()=>ha,dot:()=>qn,equals:()=>Pu,exactEquals:()=>Fs,floor:()=>wu,forEach:()=>Gu,fromValues:()=>Ls,inverse:()=>Su,len:()=>Bu,length:()=>Yn,lerp:()=>Os,max:()=>bu,min:()=>yu,mul:()=>Uu,multiply:()=>la,negate:()=>Au,normalize:()=>Us,random:()=>Ru,round:()=>Tu,scale:()=>Ns,scaleAndAdd:()=>Eu,set:()=>Ds,sqrDist:()=>ku,sqrLen:()=>zu,squaredDistance:()=>ua,squaredLength:()=>Jn,str:()=>Du,sub:()=>Nu,subtract:()=>aa,transformMat4:()=>Cu,transformQuat:()=>Lu,zero:()=>Iu});function oa(){var n=new te(4);return te!=Float32Array&&(n[0]=0,n[1]=0,n[2]=0,n[3]=0),n}u(oa,"create");function Cs(n){var e=new te(4);return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e}u(Cs,"clone");function Ls(n,e,t,r){var i=new te(4);return i[0]=n,i[1]=e,i[2]=t,i[3]=r,i}u(Ls,"fromValues");function Is(n,e){return n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n}u(Is,"copy");function Ds(n,e,t,r,i){return n[0]=e,n[1]=t,n[2]=r,n[3]=i,n}u(Ds,"set");function Ps(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n}u(Ps,"add");function aa(n,e,t){return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n[3]=e[3]-t[3],n}u(aa,"subtract");function la(n,e,t){return n[0]=e[0]*t[0],n[1]=e[1]*t[1],n[2]=e[2]*t[2],n[3]=e[3]*t[3],n}u(la,"multiply");function ha(n,e,t){return n[0]=e[0]/t[0],n[1]=e[1]/t[1],n[2]=e[2]/t[2],n[3]=e[3]/t[3],n}u(ha,"divide");function xu(n,e){return n[0]=Math.ceil(e[0]),n[1]=Math.ceil(e[1]),n[2]=Math.ceil(e[2]),n[3]=Math.ceil(e[3]),n}u(xu,"ceil");function wu(n,e){return n[0]=Math.floor(e[0]),n[1]=Math.floor(e[1]),n[2]=Math.floor(e[2]),n[3]=Math.floor(e[3]),n}u(wu,"floor");function yu(n,e,t){return n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n[2]=Math.min(e[2],t[2]),n[3]=Math.min(e[3],t[3]),n}u(yu,"min");function bu(n,e,t){return n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n[2]=Math.max(e[2],t[2]),n[3]=Math.max(e[3],t[3]),n}u(bu,"max");function Tu(n,e){return n[0]=Xe(e[0]),n[1]=Xe(e[1]),n[2]=Xe(e[2]),n[3]=Xe(e[3]),n}u(Tu,"round");function Ns(n,e,t){return n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n[3]=e[3]*t,n}u(Ns,"scale");function Eu(n,e,t,r){return n[0]=e[0]+t[0]*r,n[1]=e[1]+t[1]*r,n[2]=e[2]+t[2]*r,n[3]=e[3]+t[3]*r,n}u(Eu,"scaleAndAdd");function ca(n,e){var t=e[0]-n[0],r=e[1]-n[1],i=e[2]-n[2],s=e[3]-n[3];return Math.sqrt(t*t+r*r+i*i+s*s)}u(ca,"distance");function ua(n,e){var t=e[0]-n[0],r=e[1]-n[1],i=e[2]-n[2],s=e[3]-n[3];return t*t+r*r+i*i+s*s}u(ua,"squaredDistance");function Yn(n){var e=n[0],t=n[1],r=n[2],i=n[3];return Math.sqrt(e*e+t*t+r*r+i*i)}u(Yn,"length");function Jn(n){var e=n[0],t=n[1],r=n[2],i=n[3];return e*e+t*t+r*r+i*i}u(Jn,"squaredLength");function Au(n,e){return n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n[3]=-e[3],n}u(Au,"negate");function Su(n,e){return n[0]=1/e[0],n[1]=1/e[1],n[2]=1/e[2],n[3]=1/e[3],n}u(Su,"inverse");function Us(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=t*t+r*r+i*i+s*s;return o>0&&(o=1/Math.sqrt(o)),n[0]=t*o,n[1]=r*o,n[2]=i*o,n[3]=s*o,n}u(Us,"normalize");function qn(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3]*e[3]}u(qn,"dot");function Mu(n,e,t,r){var i=t[0]*r[1]-t[1]*r[0],s=t[0]*r[2]-t[2]*r[0],o=t[0]*r[3]-t[3]*r[0],a=t[1]*r[2]-t[2]*r[1],l=t[1]*r[3]-t[3]*r[1],h=t[2]*r[3]-t[3]*r[2],c=e[0],d=e[1],f=e[2],m=e[3];return n[0]=d*h-f*l+m*a,n[1]=-(c*h)+f*o-m*s,n[2]=c*l-d*o+m*i,n[3]=-(c*a)+d*s-f*i,n}u(Mu,"cross");function Os(n,e,t,r){var i=e[0],s=e[1],o=e[2],a=e[3];return n[0]=i+r*(t[0]-i),n[1]=s+r*(t[1]-s),n[2]=o+r*(t[2]-o),n[3]=a+r*(t[3]-a),n}u(Os,"lerp");function Ru(n,e){e=e===void 0?1:e;var t,r,i,s,o,a,l;l=Oe(),t=l*2-1,r=(4*Oe()-2)*Math.sqrt(l*-l+l),o=t*t+r*r,l=Oe(),i=l*2-1,s=(4*Oe()-2)*Math.sqrt(l*-l+l),a=i*i+s*s;var h=Math.sqrt((1-o)/a);return n[0]=e*t,n[1]=e*r,n[2]=e*i*h,n[3]=e*s*h,n}u(Ru,"random");function Cu(n,e,t){var r=e[0],i=e[1],s=e[2],o=e[3];return n[0]=t[0]*r+t[4]*i+t[8]*s+t[12]*o,n[1]=t[1]*r+t[5]*i+t[9]*s+t[13]*o,n[2]=t[2]*r+t[6]*i+t[10]*s+t[14]*o,n[3]=t[3]*r+t[7]*i+t[11]*s+t[15]*o,n}u(Cu,"transformMat4");function Lu(n,e,t){var r=t[0],i=t[1],s=t[2],o=t[3],a=e[0],l=e[1],h=e[2],c=i*h-s*l,d=s*a-r*h,f=r*l-i*a;return c=c+c,d=d+d,f=f+f,n[0]=a+o*c+i*f-s*d,n[1]=l+o*d+s*c-r*f,n[2]=h+o*f+r*d-i*c,n[3]=e[3],n}u(Lu,"transformQuat");function Iu(n){return n[0]=0,n[1]=0,n[2]=0,n[3]=0,n}u(Iu,"zero");function Du(n){return"vec4("+n[0]+", "+n[1]+", "+n[2]+", "+n[3]+")"}u(Du,"str");function Fs(n,e){return n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3]}u(Fs,"exactEquals");function Pu(n,e){var t=n[0],r=n[1],i=n[2],s=n[3],o=e[0],a=e[1],l=e[2],h=e[3];return Math.abs(t-o)<=z*Math.max(1,Math.abs(t),Math.abs(o))&&Math.abs(r-a)<=z*Math.max(1,Math.abs(r),Math.abs(a))&&Math.abs(i-l)<=z*Math.max(1,Math.abs(i),Math.abs(l))&&Math.abs(s-h)<=z*Math.max(1,Math.abs(s),Math.abs(h))}u(Pu,"equals");var Nu=aa,Uu=la,Ou=ha,Fu=ca,ku=ua,Bu=Yn,zu=Jn,Gu=(function(){var n=oa();return function(e,t,r,i,s,o){var a,l;for(t||(t=4),r||(r=0),i?l=Math.min(i*t+r,e.length):l=e.length,a=r;a<l;a+=t)n[0]=e[a],n[1]=e[a+1],n[2]=e[a+2],n[3]=e[a+3],s(n,n,o),e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3];return e}})();function ks(){var n=new te(4);return te!=Float32Array&&(n[0]=0,n[1]=0,n[2]=0),n[3]=1,n}u(ks,"create");function Vu(n){return n[0]=0,n[1]=0,n[2]=0,n[3]=1,n}u(Vu,"identity");function da(n,e,t){t=t*.5;var r=Math.sin(t);return n[0]=r*e[0],n[1]=r*e[1],n[2]=r*e[2],n[3]=Math.cos(t),n}u(da,"setAxisAngle");function Hu(n,e){var t=Math.acos(e[3])*2,r=Math.sin(t/2);return r>z?(n[0]=e[0]/r,n[1]=e[1]/r,n[2]=e[2]/r):(n[0]=1,n[1]=0,n[2]=0),t}u(Hu,"getAxisAngle");function Xu(n,e){var t=_a(n,e);return Math.acos(2*t*t-1)}u(Xu,"getAngle");function fa(n,e,t){var r=e[0],i=e[1],s=e[2],o=e[3],a=t[0],l=t[1],h=t[2],c=t[3];return n[0]=r*c+o*a+i*h-s*l,n[1]=i*c+o*l+s*a-r*h,n[2]=s*c+o*h+r*l-i*a,n[3]=o*c-r*a-i*l-s*h,n}u(fa,"multiply");function Wu(n,e,t){t*=.5;var r=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(t),l=Math.cos(t);return n[0]=r*l+o*a,n[1]=i*l+s*a,n[2]=s*l-i*a,n[3]=o*l-r*a,n}u(Wu,"rotateX");function Yu(n,e,t){t*=.5;var r=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(t),l=Math.cos(t);return n[0]=r*l-s*a,n[1]=i*l+o*a,n[2]=s*l+r*a,n[3]=o*l-i*a,n}u(Yu,"rotateY");function Ju(n,e,t){t*=.5;var r=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(t),l=Math.cos(t);return n[0]=r*l+i*a,n[1]=i*l-r*a,n[2]=s*l+o*a,n[3]=o*l-s*a,n}u(Ju,"rotateZ");function qu(n,e){var t=e[0],r=e[1],i=e[2];return n[0]=t,n[1]=r,n[2]=i,n[3]=Math.sqrt(Math.abs(1-t*t-r*r-i*i)),n}u(qu,"calculateW");function ma(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=Math.sqrt(t*t+r*r+i*i),a=Math.exp(s),l=o>0?a*Math.sin(o)/o:0;return n[0]=t*l,n[1]=r*l,n[2]=i*l,n[3]=a*Math.cos(o),n}u(ma,"exp");function pa(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=Math.sqrt(t*t+r*r+i*i),a=o>0?Math.atan2(o,s)/o:0;return n[0]=t*a,n[1]=r*a,n[2]=i*a,n[3]=.5*Math.log(t*t+r*r+i*i+s*s),n}u(pa,"ln");function Ku(n,e,t){return pa(n,e),ga(n,n,t),ma(n,n),n}u(Ku,"pow");function Kn(n,e,t,r){var i=e[0],s=e[1],o=e[2],a=e[3],l=t[0],h=t[1],c=t[2],d=t[3],f,m,p,g,v;return m=i*l+s*h+o*c+a*d,m<0&&(m=-m,l=-l,h=-h,c=-c,d=-d),1-m>z?(f=Math.acos(m),p=Math.sin(f),g=Math.sin((1-r)*f)/p,v=Math.sin(r*f)/p):(g=1-r,v=r),n[0]=g*i+v*l,n[1]=g*s+v*h,n[2]=g*o+v*c,n[3]=g*a+v*d,n}u(Kn,"slerp");function ju(n){var e=Oe(),t=Oe(),r=Oe(),i=Math.sqrt(1-e),s=Math.sqrt(e);return n[0]=i*Math.sin(2*Math.PI*t),n[1]=i*Math.cos(2*Math.PI*t),n[2]=s*Math.sin(2*Math.PI*r),n[3]=s*Math.cos(2*Math.PI*r),n}u(ju,"random");function $u(n,e){var t=e[0],r=e[1],i=e[2],s=e[3],o=t*t+r*r+i*i+s*s,a=o?1/o:0;return n[0]=-t*a,n[1]=-r*a,n[2]=-i*a,n[3]=s*a,n}u($u,"invert");function Qu(n,e){return n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n[3]=e[3],n}u(Qu,"conjugate");function va(n,e){var t=e[0]+e[4]+e[8],r;if(t>0)r=Math.sqrt(t+1),n[3]=.5*r,r=.5/r,n[0]=(e[5]-e[7])*r,n[1]=(e[6]-e[2])*r,n[2]=(e[1]-e[3])*r;else{var i=0;e[4]>e[0]&&(i=1),e[8]>e[i*3+i]&&(i=2);var s=(i+1)%3,o=(i+2)%3;r=Math.sqrt(e[i*3+i]-e[s*3+s]-e[o*3+o]+1),n[i]=.5*r,r=.5/r,n[3]=(e[s*3+o]-e[o*3+s])*r,n[s]=(e[s*3+i]+e[i*3+s])*r,n[o]=(e[o*3+i]+e[i*3+o])*r}return n}u(va,"fromMat3");function Zu(n,e,t,r){var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:Ho,s=Math.PI/360;e*=s,r*=s,t*=s;var o=Math.sin(e),a=Math.cos(e),l=Math.sin(t),h=Math.cos(t),c=Math.sin(r),d=Math.cos(r);switch(i){case"xyz":n[0]=o*h*d+a*l*c,n[1]=a*l*d-o*h*c,n[2]=a*h*c+o*l*d,n[3]=a*h*d-o*l*c;break;case"xzy":n[0]=o*h*d-a*l*c,n[1]=a*l*d-o*h*c,n[2]=a*h*c+o*l*d,n[3]=a*h*d+o*l*c;break;case"yxz":n[0]=o*h*d+a*l*c,n[1]=a*l*d-o*h*c,n[2]=a*h*c-o*l*d,n[3]=a*h*d+o*l*c;break;case"yzx":n[0]=o*h*d+a*l*c,n[1]=a*l*d+o*h*c,n[2]=a*h*c-o*l*d,n[3]=a*h*d-o*l*c;break;case"zxy":n[0]=o*h*d-a*l*c,n[1]=a*l*d+o*h*c,n[2]=a*h*c+o*l*d,n[3]=a*h*d-o*l*c;break;case"zyx":n[0]=o*h*d-a*l*c,n[1]=a*l*d+o*h*c,n[2]=a*h*c-o*l*d,n[3]=a*h*d+o*l*c;break;default:throw new Error("Unknown angle order "+i)}return n}u(Zu,"fromEuler");function ed(n){return"quat("+n[0]+", "+n[1]+", "+n[2]+", "+n[3]+")"}u(ed,"str");var td=Cs,rd=Ls,nd=Is,id=Ds,sd=Ps,od=fa,ga=Ns,_a=qn,ad=Os,xa=Yn,ld=xa,wa=Jn,hd=wa,Bs=Us,cd=Fs;function ud(n,e){return Math.abs(qn(n,e))>=1-z}u(ud,"equals");var dd=(function(){var n=Xn(),e=Wn(1,0,0),t=Wn(0,1,0);return function(r,i,s){var o=nn(i,s);return o<-.999999?(sn(n,e,i),Rs(n)<1e-6&&sn(n,t,i),Ms(n,n),da(r,n,Math.PI),r):o>.999999?(r[0]=0,r[1]=0,r[2]=0,r[3]=1,r):(sn(n,i,s),r[0]=n[0],r[1]=n[1],r[2]=n[2],r[3]=1+o,Bs(r,r))}})(),fd=(function(){var n=ks(),e=ks();return function(t,r,i,s,o,a){return Kn(n,r,o,a),Kn(e,i,s,a),Kn(t,n,e,2*a*(1-a)),t}})(),md=(function(){var n=Ss();return function(e,t,r,i){return n[0]=r[0],n[3]=r[1],n[6]=r[2],n[1]=i[0],n[4]=i[1],n[7]=i[2],n[2]=-t[0],n[5]=-t[1],n[8]=-t[2],Bs(e,va(e,n))}})();var J={};Lr(J,{add:()=>xd,angle:()=>Bd,ceil:()=>wd,clone:()=>pd,copy:()=>gd,create:()=>ya,cross:()=>Id,dist:()=>Kd,distance:()=>Aa,div:()=>qd,divide:()=>Ea,dot:()=>Ld,equals:()=>Xd,exactEquals:()=>Hd,floor:()=>yd,forEach:()=>Qd,fromValues:()=>vd,inverse:()=>Rd,len:()=>Wd,length:()=>Ma,lerp:()=>Dd,max:()=>Td,min:()=>bd,mul:()=>Jd,multiply:()=>Ta,negate:()=>Md,normalize:()=>Cd,random:()=>Pd,rotate:()=>kd,round:()=>Ed,scale:()=>Ad,scaleAndAdd:()=>Sd,set:()=>_d,signedAngle:()=>zd,sqrDist:()=>jd,sqrLen:()=>$d,squaredDistance:()=>Sa,squaredLength:()=>Ra,str:()=>Vd,sub:()=>Yd,subtract:()=>ba,transformMat2:()=>Nd,transformMat2d:()=>Ud,transformMat3:()=>Od,transformMat4:()=>Fd,zero:()=>Gd});function ya(){var n=new te(2);return te!=Float32Array&&(n[0]=0,n[1]=0),n}u(ya,"create");function pd(n){var e=new te(2);return e[0]=n[0],e[1]=n[1],e}u(pd,"clone");function vd(n,e){var t=new te(2);return t[0]=n,t[1]=e,t}u(vd,"fromValues");function gd(n,e){return n[0]=e[0],n[1]=e[1],n}u(gd,"copy");function _d(n,e,t){return n[0]=e,n[1]=t,n}u(_d,"set");function xd(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n}u(xd,"add");function ba(n,e,t){return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n}u(ba,"subtract");function Ta(n,e,t){return n[0]=e[0]*t[0],n[1]=e[1]*t[1],n}u(Ta,"multiply");function Ea(n,e,t){return n[0]=e[0]/t[0],n[1]=e[1]/t[1],n}u(Ea,"divide");function wd(n,e){return n[0]=Math.ceil(e[0]),n[1]=Math.ceil(e[1]),n}u(wd,"ceil");function yd(n,e){return n[0]=Math.floor(e[0]),n[1]=Math.floor(e[1]),n}u(yd,"floor");function bd(n,e,t){return n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n}u(bd,"min");function Td(n,e,t){return n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n}u(Td,"max");function Ed(n,e){return n[0]=Xe(e[0]),n[1]=Xe(e[1]),n}u(Ed,"round");function Ad(n,e,t){return n[0]=e[0]*t,n[1]=e[1]*t,n}u(Ad,"scale");function Sd(n,e,t,r){return n[0]=e[0]+t[0]*r,n[1]=e[1]+t[1]*r,n}u(Sd,"scaleAndAdd");function Aa(n,e){var t=e[0]-n[0],r=e[1]-n[1];return Math.sqrt(t*t+r*r)}u(Aa,"distance");function Sa(n,e){var t=e[0]-n[0],r=e[1]-n[1];return t*t+r*r}u(Sa,"squaredDistance");function Ma(n){var e=n[0],t=n[1];return Math.sqrt(e*e+t*t)}u(Ma,"length");function Ra(n){var e=n[0],t=n[1];return e*e+t*t}u(Ra,"squaredLength");function Md(n,e){return n[0]=-e[0],n[1]=-e[1],n}u(Md,"negate");function Rd(n,e){return n[0]=1/e[0],n[1]=1/e[1],n}u(Rd,"inverse");function Cd(n,e){var t=e[0],r=e[1],i=t*t+r*r;return i>0&&(i=1/Math.sqrt(i)),n[0]=e[0]*i,n[1]=e[1]*i,n}u(Cd,"normalize");function Ld(n,e){return n[0]*e[0]+n[1]*e[1]}u(Ld,"dot");function Id(n,e,t){var r=e[0]*t[1]-e[1]*t[0];return n[0]=n[1]=0,n[2]=r,n}u(Id,"cross");function Dd(n,e,t,r){var i=e[0],s=e[1];return n[0]=i+r*(t[0]-i),n[1]=s+r*(t[1]-s),n}u(Dd,"lerp");function Pd(n,e){e=e===void 0?1:e;var t=Oe()*2*Math.PI;return n[0]=Math.cos(t)*e,n[1]=Math.sin(t)*e,n}u(Pd,"random");function Nd(n,e,t){var r=e[0],i=e[1];return n[0]=t[0]*r+t[2]*i,n[1]=t[1]*r+t[3]*i,n}u(Nd,"transformMat2");function Ud(n,e,t){var r=e[0],i=e[1];return n[0]=t[0]*r+t[2]*i+t[4],n[1]=t[1]*r+t[3]*i+t[5],n}u(Ud,"transformMat2d");function Od(n,e,t){var r=e[0],i=e[1];return n[0]=t[0]*r+t[3]*i+t[6],n[1]=t[1]*r+t[4]*i+t[7],n}u(Od,"transformMat3");function Fd(n,e,t){var r=e[0],i=e[1];return n[0]=t[0]*r+t[4]*i+t[12],n[1]=t[1]*r+t[5]*i+t[13],n}u(Fd,"transformMat4");function kd(n,e,t,r){var i=e[0]-t[0],s=e[1]-t[1],o=Math.sin(r),a=Math.cos(r);return n[0]=i*a-s*o+t[0],n[1]=i*o+s*a+t[1],n}u(kd,"rotate");function Bd(n,e){var t=n[0],r=n[1],i=e[0],s=e[1];return Math.abs(Math.atan2(r*i-t*s,t*i+r*s))}u(Bd,"angle");function zd(n,e){var t=n[0],r=n[1],i=e[0],s=e[1];return Math.atan2(t*s-r*i,t*i+r*s)}u(zd,"signedAngle");function Gd(n){return n[0]=0,n[1]=0,n}u(Gd,"zero");function Vd(n){return"vec2("+n[0]+", "+n[1]+")"}u(Vd,"str");function Hd(n,e){return n[0]===e[0]&&n[1]===e[1]}u(Hd,"exactEquals");function Xd(n,e){var t=n[0],r=n[1],i=e[0],s=e[1];return Math.abs(t-i)<=z*Math.max(1,Math.abs(t),Math.abs(i))&&Math.abs(r-s)<=z*Math.max(1,Math.abs(r),Math.abs(s))}u(Xd,"equals");var Wd=Ma,Yd=ba,Jd=Ta,qd=Ea,Kd=Aa,jd=Sa,$d=Ra,Qd=(function(){var n=ya();return function(e,t,r,i,s,o){var a,l;for(t||(t=2),r||(r=0),i?l=Math.min(i*t+r,e.length):l=e.length,a=r;a<l;a+=t)n[0]=e[a],n[1]=e[a+1],s(n,n,o),e[a]=n[0],e[a+1]=n[1];return e}})();var we=[];for(let n=0;n<256;++n)we.push((n+256).toString(16).slice(1));function Ca(n,e=0){return(we[n[e+0]]+we[n[e+1]]+we[n[e+2]]+we[n[e+3]]+"-"+we[n[e+4]]+we[n[e+5]]+"-"+we[n[e+6]]+we[n[e+7]]+"-"+we[n[e+8]]+we[n[e+9]]+"-"+we[n[e+10]]+we[n[e+11]]+we[n[e+12]]+we[n[e+13]]+we[n[e+14]]+we[n[e+15]]).toLowerCase()}u(Ca,"unsafeStringify");var zs,Zd=new Uint8Array(16);function Gs(){if(!zs){if(typeof crypto>"u"||!crypto.getRandomValues)throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");zs=crypto.getRandomValues.bind(crypto)}return zs(Zd)}u(Gs,"rng");var ef=typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto),Vs={randomUUID:ef};function tf(n,e,t){if(Vs.randomUUID&&!e&&!n)return Vs.randomUUID();n=n||{};let r=n.random??n.rng?.()??Gs();if(r.length<16)throw new Error("Random bytes length must be >= 16");if(r[6]=r[6]&15|64,r[8]=r[8]&63|128,e){if(t=t||0,t<0||t+16>e.length)throw new RangeError(`UUID byte range ${t}:${t+15} is out of buffer bounds`);for(let i=0;i<16;++i)e[t+i]=r[i];return e}return Ca(r)}u(tf,"v4");var At=tf;var La="$entity",St=class n{static{u(this,"EntityRefs")}static isEntity(e){return!!e&&typeof e=="object"&&e.isSceneEntity===!0}static isSaved(e){return!!e&&typeof e=="object"&&typeof e[La]=="string"}static save(e){return{[La]:e.uuid}}static wait(e,t,r){let i=n.waiting.get(e);i||n.waiting.set(e,i=new Map),i.set(t,r)}static waitingFor(e,t){var r;return(r=n.waiting.get(e))===null||r===void 0?void 0:r.get(t)}static forget(e,t){var r;(r=n.waiting.get(e))===null||r===void 0||r.delete(t)}static resolve(e,t){var r;let i=[];for(let s of e){let o=n.waiting.get(s);if(o)for(let[a,l]of o){let h=t(l);if(!h){i.push(`${(r=s.className)!==null&&r!==void 0?r:"object"}.${a} \u2192 ${l}`);continue}s[a]=h,o.delete(a)}}return i}};St.waiting=new WeakMap;var H=class{static{u(this,"JsonSerializable")}get className(){return this._className}get uuid(){return this._uuid}constructor(e){if(this.name="",!e)throw new Error("className is required");this._className=e,this.name=this.name,this._uuid=At(),this._serializationIgnoreKeys=["_serializationIgnoreKeys","scene","parent"]}loopAndSaveProperties(e){let t=typeof e;if(e===null||t==="string"||t==="number"||t==="boolean")return e;if(St.isEntity(e))return St.save(e);if(e&&typeof e.toJsonObject=="function")return e.toJsonObject();if(t==="object"&&!Array.isArray(e)&&e?.constructor===Object){let r={};for(let i in e)Object.prototype.hasOwnProperty.call(e,i)&&(r[i]=this.loopAndSaveProperties(e[i]));return r}}getBaseJsonInfo(){return{type:this.constructor.name,name:this.name,className:this.className,uuid:this.uuid}}serializeAutomatically(){let e={};for(let t of Object.keys(this)){if(this._serializationIgnoreKeys.includes(t))continue;let r=this[t],i=r==null?St.waitingFor(this,t):void 0,s=i?{$entity:i}:this.loopAndSaveProperties(r);s!==void 0&&(e[t]=s)}return{...e,type:this.constructor.name,name:this.name,className:this.className,uuid:this.uuid}}populateProperties(e,t){for(let r in t){if(!Object.prototype.hasOwnProperty.call(t,r)||!Object.prototype.hasOwnProperty.call(e,r))continue;let i=t[r],s=e[r];St.isSaved(i)?(e[r]=null,St.wait(e,r,i.$entity)):i===null||typeof i!="object"?e[r]=i:s&&typeof s.fromJson=="function"?s.fromJson(i):s&&typeof s=="object"&&!Array.isArray(s)&&s.constructor===Object?this.populateProperties(s,i):e[r]=i}}deserializeAutomatically(e){let t={...e},r=["type","name","className","uuid"];for(let i of[...r,...this._serializationIgnoreKeys])delete t[i];this.populateProperties(this,t)}toJsonObject(){return this.getBaseJsonInfo()}fromJson(e){this.name=e.name,e.uuid&&(this._uuid=e.uuid)}};var T=class n extends H{static{u(this,"Color")}static get className(){return"Color"}static createFromJsonData(e){let t=new n;return t.fromJson(e),t}get r(){return this.vector[0]}set r(e){this.vector[0]=e}get g(){return this.vector[1]}set g(e){this.vector[1]=e}get b(){return this.vector[2]}set b(e){this.vector[2]=e}get a(){return this.vector[3]}set a(e){this.vector[3]=e}constructor(e=1,t=1,r=1,i=1){super("Color"),this.vector=se.fromValues(e,t,r,i)}toJsonObject(){return{...super.toJsonObject(),r:this.r,g:this.g,b:this.b,a:this.a}}fromJson(e){this.r=e.r,this.g=e.g,this.b=e.b,this.a=e.a}toVec3(){return x.fromValues(this.r,this.g,this.b)}toVec4(){return this.vector}clone(){return new n(...this.vector)}set(e=1,t=1,r=1,i=1){this.vector[0]=e,this.vector[1]=t,this.vector[2]=r,this.vector[3]=i}static lerp(e,t,r){let i=new n;return se.lerp(i.vector,e.vector,t.vector,r),i}};var jn=class extends H{static{u(this,"BoundingBox")}constructor(e,t,r,i,s,o){super("BoundingBox"),this.min_x=e,this.max_x=t,this.min_y=r,this.max_y=i,this.min_z=s,this.max_z=o}get width(){return this.max_x-this.min_x}get height(){return this.max_y-this.min_y}get depth(){return this.max_z-this.min_z}},$n=class extends H{static{u(this,"BoundingSphere")}constructor(e,t,r,i){super("BoundingSphere"),this.x=e,this.y=t,this.z=r,this.radius=i}};var X=class n extends H{static{u(this,"MeshData")}static instanciate(e,t=[],r=[],i=[]){return e||(e=[]),new n(e,t,r,i)}constructor(e,t=[],r=[],i=[]){super("MeshData"),this.providedNormals=!1,this.flatShading=!1,this.sharesBuffers=!1,this.vertices=e,this.normals=t,this.uvs=r,this.indices=i}get indexCount(){var e,t;return(t=(e=this.indices)===null||e===void 0?void 0:e.length)!==null&&t!==void 0?t:0}calculateNormals(e=this.flatShading){var t,r;if(this.vertices.length===0){console.warn("Cannot calculate normals/indices: Mesh data has no vertices.");return}let i=this.vertices.length;if(e){let a=this.uvs.length===i,l=[],h=[],c=[],d=[],f=[];for(let m=0;m+2<this.indices.length;m+=3){let p=this.indices[m],g=this.indices[m+1],v=this.indices[m+2];if(p>=i||g>=i||v>=i){console.warn(`Invalid index found in triangle ${Math.floor(m/3)}: [${p}, ${g}, ${v}]. Skipping triangle.`);continue}let _=this.vertices[p],b=this.vertices[g],y=this.vertices[v],E=x.sub(x.create(),b,_),w=x.sub(x.create(),y,_),A=x.cross(x.create(),E,w),R=x.length(A);R>1e-8&&x.scale(A,A,1/R);let L=l.length;l.push(x.clone(_),x.clone(b),x.clone(y)),h.push(x.clone(A),x.clone(A),x.clone(A)),a&&c.push(J.clone(this.uvs[p]),J.clone(this.uvs[g]),J.clone(this.uvs[v])),d.push(L,L+1,L+2),f.push(p,g,v)}this.vertices=l,this.normals=h,a&&(this.uvs=c),((t=this.uvs2)===null||t===void 0?void 0:t.length)===i&&(this.uvs2=f.map(m=>J.clone(this.uvs2[m]))),((r=this.colors)===null||r===void 0?void 0:r.length)===i&&(this.colors=f.map(m=>se.clone(this.colors[m]))),this.indices=d,this.tangents=void 0,this.bitangents=void 0;return}this.normals=Array.from({length:i},()=>x.create());let s=Array.from({length:i},()=>x.create()),o=new Array(i).fill(0);for(let a=0;a+2<this.indices.length;a+=3){let l=this.indices[a],h=this.indices[a+1],c=this.indices[a+2];if(l>=i||h>=i||c>=i){console.warn(`Invalid index found in triangle ${Math.floor(a/3)}: [${l}, ${h}, ${c}]. Skipping triangle.`);continue}let d=this.vertices[l],f=this.vertices[h],m=this.vertices[c],p=x.sub(x.create(),f,d),g=x.sub(x.create(),m,d),v=x.create();x.cross(v,p,g),x.normalize(v,v),x.add(s[l],s[l],v),o[l]++,x.add(s[h],s[h],v),o[h]++,x.add(s[c],s[c],v),o[c]++}for(let a=0;a<i;a++){let l=s[a],h=o[a];h>0?(x.scale(this.normals[a],l,1/h),x.normalize(this.normals[a],this.normals[a])):x.set(this.normals[a],0,0,0)}}static getBoundingBox(e){if(e.length===0)return null;let t=e[0][0],r=e[0][0],i=e[0][1],s=e[0][1],o=e[0][2],a=e[0][2];for(let l of e){let h=l[0],c=l[1],d=l[2];t=Math.min(t,h),r=Math.max(r,h),i=Math.min(i,c),s=Math.max(s,c),o=Math.min(o,d),a=Math.max(a,d)}return new jn(t,r,i,s,o,a)}static getBoundingSphere(e){if(e.length===0)return null;let t=0,r=0,i=0;for(let d of e)t+=d[0],r+=d[1],i+=d[2];let s=e.length,o=t/s,a=r/s,l=i/s,h=0;for(let d of e){let f=d[0]-o,m=d[1]-a,p=d[2]-l,g=f*f+m*m+p*p;h=Math.max(h,g)}let c=Math.sqrt(h);return new $n(o,a,l,c)}invertNormals(){if(this.normals.length===0){console.warn("No normals to invert: The normals array is empty.");return}for(let e=0;e<this.normals.length;e++)x.negate(this.normals[e],this.normals[e]);console.log("Normals inverted successfully.")}calculateTangentsAndBitangents(){if(!this.indices||this.indices.length===0){console.warn("Cannot calculate tangents/bitangents: Mesh data has no indices.");return}if(!this.uvs||this.uvs.length===0){console.warn("Cannot calculate tangents/bitangents: Mesh data has no UVs.");return}if(!this.normals||this.normals.length===0){console.warn("Cannot calculate tangents/bitangents: Mesh data has no normals.");return}let e=Array.from({length:this.vertices.length},()=>x.create()),t=Array.from({length:this.vertices.length},()=>x.create());for(let r=0;r+2<this.indices.length;r+=3){let i=this.indices[r],s=this.indices[r+1],o=this.indices[r+2],a=this.vertices[i],l=this.vertices[s],h=this.vertices[o],c=this.uvs[i],d=this.uvs[s],f=this.uvs[o],m=x.sub(x.create(),l,a),p=x.sub(x.create(),h,a),g=J.sub(J.create(),d,c),v=J.sub(J.create(),f,c),_=g[0]*v[1]-v[0]*g[1],y=Math.abs(_)<1e-6?0:1/_,E=x.create();E[0]=y*(v[1]*m[0]-g[1]*p[0]),E[1]=y*(v[1]*m[1]-g[1]*p[1]),E[2]=y*(v[1]*m[2]-g[1]*p[2]);let w=x.create();w[0]=y*(-v[0]*m[0]+g[0]*p[0]),w[1]=y*(-v[0]*m[1]+g[0]*p[1]),w[2]=y*(-v[0]*m[2]+g[0]*p[2]),x.add(e[i],e[i],E),x.add(e[s],e[s],E),x.add(e[o],e[o],E),x.add(t[i],t[i],w),x.add(t[s],t[s],w),x.add(t[o],t[o],w)}for(let r=0;r<this.vertices.length;++r){let i=this.normals[r],s=e[r];x.scaleAndAdd(s,s,i,-x.dot(i,s)),x.normalize(s,s);let o=t[r];x.cross(o,i,s),x.normalize(o,o)}this.tangents=e,this.bitangents=t}toJsonObject(){var e,t;return{...super.toJsonObject(),uuid:this.uuid,vertices:this.vertices,normals:this.normals,uvs:this.uvs,indices:this.indices||[],tangents:this.tangents||[],bitangents:this.bitangents||[],...!((e=this.uvs2)===null||e===void 0)&&e.length?{uvs2:this.uvs2}:{},...!((t=this.colors)===null||t===void 0)&&t.length?{colors:this.colors}:{}}}fromJson(e){super.fromJson(e),this.vertices=e.vertices,this.normals=e.normals,this.uvs=e.uvs,this.indices=e.indices,this.tangents=e.tangents,this.bitangents=e.bitangents,this.uvs2=e.uvs2,this.colors=e.colors}},Se=class extends H{static{u(this,"Mesh")}constructor(){super("Mesh")}toJsonObject(){return{...super.toJsonObject(),meshData:this.meshData.toJsonObject()}}fromJson(e){super.fromJson(e),this.meshData=new X([]),this.meshData.fromJson(e.meshData)}};var Ia={floats:12,position:0,normal:3,uv:6,extra:8},Dr=class n extends X{static{u(this,"PackedMeshData")}constructor(e,t,r=Ia){super([]),this.packedVertices=e,this.packedIndices=t,this.layout=r,this.providedNormals=!0,this.sharesBuffers=!0,this.localSphere=n.sphereOf(e,r)}static fromInterleaved(e,t,r=Ia){return new n(e,t,r)}get vertexCount(){return Math.floor(this.packedVertices.length/this.layout.floats)}get indexCount(){return this.packedIndices.length}calculateNormals(e){}calculateTangentsAndBitangents(){}static sphereOf(e,t){let r=t.floats,i=t.position,s=Math.floor(e.length/r);if(!s)return{center:new Float32Array(3),radius:0};let o=1/0,a=1/0,l=1/0,h=-1/0,c=-1/0,d=-1/0;for(let _=0;_<s;_++){let b=_*r+i,y=e[b],E=e[b+1],w=e[b+2];y<o&&(o=y),y>h&&(h=y),E<a&&(a=E),E>c&&(c=E),w<l&&(l=w),w>d&&(d=w)}let f=(o+h)/2,m=(a+c)/2,p=(l+d)/2,g=0;for(let _=0;_<s;_++){let b=_*r+i,y=e[b]-f,E=e[b+1]-m,w=e[b+2]-p;g=Math.max(g,y*y+E*E+w*w)}return{center:new Float32Array([f,m,p]),radius:Math.sqrt(g)}}};var Qn=class{static{u(this,"ObjParser")}constructor(){this.tempVertices=[],this.tempNormals=[],this.tempUVs=[],this.tempFaces=[],this.outputVertices=[],this.outputNormals=[],this.outputUVs=[],this.outputIndices=[]}parse(e){this.resetParser();let t=e.split(`
`);for(let r of t){let i=r.trim();if(i.length===0||i.startsWith("#"))continue;let s=i.split(/\s+/);switch(s[0]){case"v":this.parseVertex(s);break;case"vt":this.parseUV(s);break;case"vn":this.parseNormal(s);break;case"f":this.parseFace(s);break;default:break}}return this.consolidateMeshData(),new X(this.outputVertices,this.outputNormals,this.outputUVs,this.outputIndices)}resetParser(){this.tempVertices=[],this.tempNormals=[],this.tempUVs=[],this.tempFaces=[],this.outputVertices=[],this.outputNormals=[],this.outputUVs=[],this.outputIndices=[]}parseVertex(e){this.tempVertices.push(parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3]))}parseUV(e){this.tempUVs.push(parseFloat(e[1]),parseFloat(e[2]))}parseNormal(e){this.tempNormals.push(parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3]))}parseFace(e){let t={positions:[],uvs:[],normals:[]};for(let r=1;r<e.length;r++){let s=e[r].split("/").map(o=>parseInt(o,10));t.positions.push(s[0]-1),s.length>1&&!isNaN(s[1])?t.uvs.push(s[1]-1):t.uvs.push(-1),s.length>2&&!isNaN(s[2])||s.length===2&&isNaN(s[1])?t.normals.push(s[2]-1):t.normals.push(-1)}if(t.positions.length>=3)for(let r=1;r<t.positions.length-1;r++)this.tempFaces.push({positions:[t.positions[0],t.positions[r],t.positions[r+1]],uvs:t.uvs.includes(-1)?[-1,-1,-1]:[t.uvs[0],t.uvs[r],t.uvs[r+1]],normals:t.normals.includes(-1)?[-1,-1,-1]:[t.normals[0],t.normals[r],t.normals[r+1]]})}consolidateMeshData(){let e=new Map,t=0;for(let r of this.tempFaces)for(let i=0;i<3;i++){let s=r.positions[i],o=r.uvs[i],a=r.normals[i],l=`${s}/${o}/${a}`;e.has(l)||(e.set(l,t),this.outputVertices.push(x.fromValues(this.tempVertices[s*3+0],this.tempVertices[s*3+1],this.tempVertices[s*3+2])),o!==-1?this.outputUVs.push(J.fromValues(this.tempUVs[o*2+0],this.tempUVs[o*2+1])):this.outputUVs.push(J.fromValues(0,0)),a!==-1?this.outputNormals.push(x.fromValues(this.tempNormals[a*3+0],this.tempNormals[a*3+1],this.tempNormals[a*3+2])):this.outputNormals.push(x.fromValues(0,0,0)),t++),this.outputIndices.push(e.get(l))}}};var Mt=class{static{u(this,"CameraUBO")}constructor(e){this.BINDING_POINT=0,this.gl=e,this.ubo=e.createBuffer(),this.data=new Float32Array(32),this.gl.bindBuffer(this.gl.UNIFORM_BUFFER,this.ubo),this.gl.bufferData(this.gl.UNIFORM_BUFFER,this.data.byteLength,this.gl.DYNAMIC_DRAW),this.gl.bindBufferBase(this.gl.UNIFORM_BUFFER,this.BINDING_POINT,this.ubo),this.gl.bindBuffer(this.gl.UNIFORM_BUFFER,null)}update(e,t){this.data.set(e,0),this.data.set(t,16),this.gl.bindBuffer(this.gl.UNIFORM_BUFFER,this.ubo),this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,this.data),this.bind()}bind(){this.gl.bindBufferBase(this.gl.UNIFORM_BUFFER,this.BINDING_POINT,this.ubo),this.gl.bindBuffer(this.gl.UNIFORM_BUFFER,null)}dispose(){this.gl.deleteBuffer(this.ubo)}};var lt=class{static{u(this,"CanvasViewport")}};lt.rendererWidth=0;lt.rendererHeight=0;var Pr=class{static{u(this,"Colors")}static get white(){return new T(1,1,1)}static get black(){return new T(0,0,0)}static get red(){return new T(1,0,0)}static get green(){return new T(0,1,0)}static get blue(){return new T(0,0,1)}static get yellow(){return new T(1,1,0)}static get cyan(){return new T(0,1,1)}static get magenta(){return new T(1,0,1)}static get gray(){return new T(.5,.5,.5)}static get grey(){return new T(.5,.5,.5)}static get clear(){return new T(0,0,0,0)}static get transparent(){return new T(0,0,0,0)}static get cornflowerBlue(){return new T(.392,.584,.929,1)}static get aliceBlue(){return new T(.941,.973,1)}static get antiqueWhite(){return new T(.98,.922,.843)}static get aqua(){return new T(0,1,1)}static get aquamarine(){return new T(.498,1,.831)}static get azure(){return new T(.941,1,1)}static get beige(){return new T(.961,.961,.863)}static get bisque(){return new T(1,.894,.769)}static get blanchedAlmond(){return new T(1,.922,.804)}static get blueViolet(){return new T(.541,.169,.886)}static get brown(){return new T(.647,.165,.165)}static get burlyWood(){return new T(.871,.722,.529)}static get cadetBlue(){return new T(.373,.62,.627)}static get chartreuse(){return new T(.498,1,0)}static get chocolate(){return new T(.824,.412,.118)}static get coral(){return new T(1,.498,.314)}static get crimson(){return new T(.863,.078,.235)}static get darkBlue(){return new T(0,0,.545)}static get darkCyan(){return new T(0,.545,.545)}static get darkGoldenrod(){return new T(.722,.525,.043)}static get darkGray(){return new T(.663,.663,.663)}static get darkGreen(){return new T(0,.392,0)}static get darkKhaki(){return new T(.741,.718,.42)}static get darkMagenta(){return new T(.545,0,.545)}static get darkOliveGreen(){return new T(.333,.42,.184)}static get darkOrange(){return new T(1,.549,0)}static get darkOrchid(){return new T(.6,.196,.8)}static get darkRed(){return new T(.545,0,0)}static get darkSalmon(){return new T(.914,.588,.478)}static get darkSeaGreen(){return new T(.557,.737,.557)}static get darkSlateBlue(){return new T(.282,.239,.545)}static get darkSlateGray(){return new T(.184,.31,.31)}static get darkTurquoise(){return new T(0,.808,.82)}static get darkViolet(){return new T(.58,0,.827)}static get deepPink(){return new T(1,.078,.576)}static get deepSkyBlue(){return new T(0,.749,1)}static get dimGray(){return new T(.412,.412,.412)}static get dodgerBlue(){return new T(.118,.565,1)}static get firebrick(){return new T(.698,.133,.133)}static get floralWhite(){return new T(1,.98,.941)}static get forestGreen(){return new T(.133,.545,.133)}static get fuchsia(){return new T(1,0,1)}static get gainsboro(){return new T(.863,.863,.863)}static get ghostWhite(){return new T(.973,.973,1)}static get gold(){return new T(1,.843,0)}static get goldenrod(){return new T(.855,.647,.125)}static get greenYellow(){return new T(.678,1,.184)}static get honeydew(){return new T(.941,1,.941)}static get hotPink(){return new T(1,.412,.706)}static get indianRed(){return new T(.804,.361,.361)}static get indigo(){return new T(.294,0,.51)}static get ivory(){return new T(1,1,.941)}static get khaki(){return new T(.941,.902,.549)}static get lavender(){return new T(.902,.902,.98)}static get lavenderBlush(){return new T(1,.941,.961)}static get lawnGreen(){return new T(.486,.988,0)}static get lemonChiffon(){return new T(1,.98,.804)}static get lightBlue(){return new T(.678,.847,.902)}static get lightCoral(){return new T(.941,.502,.502)}static get lightCyan(){return new T(.878,1,1)}static get lightGoldenrodYellow(){return new T(.98,.98,.824)}static get lightGray(){return new T(.827,.827,.827)}static get lightGreen(){return new T(.565,.933,.565)}static get lightPink(){return new T(1,.714,.757)}static get lightSalmon(){return new T(1,.627,.478)}static get lightSeaGreen(){return new T(.125,.698,.667)}static get lightSkyBlue(){return new T(.529,.808,.98)}static get lightSlateGray(){return new T(.467,.533,.6)}static get lightSteelBlue(){return new T(.69,.769,.871)}static get lightYellow(){return new T(1,1,.878)}static get lime(){return new T(0,1,0)}static get limeGreen(){return new T(.196,.804,.196)}static get linen(){return new T(.98,.941,.902)}static get maroon(){return new T(.5,0,0)}static get mediumAquamarine(){return new T(.4,.804,.667)}static get mediumBlue(){return new T(0,0,.804)}static get mediumOrchid(){return new T(.729,.333,.827)}static get mediumPurple(){return new T(.576,.439,.859)}static get mediumSeaGreen(){return new T(.235,.702,.443)}static get mediumSlateBlue(){return new T(.482,.408,.933)}static get mediumSpringGreen(){return new T(0,.98,.604)}static get mediumTurquoise(){return new T(.282,.82,.8)}static get mediumVioletRed(){return new T(.78,.082,.522)}static get midnightBlue(){return new T(.098,.098,.439)}static get mintCream(){return new T(.961,1,.98)}static get mistyRose(){return new T(1,.894,.882)}static get moccasin(){return new T(1,.894,.71)}static get navajoWhite(){return new T(1,.871,.678)}static get navy(){return new T(0,0,.5)}static get oldLace(){return new T(.992,.961,.902)}static get olive(){return new T(.5,.5,0)}static get oliveDrab(){return new T(.42,.557,.137)}static get orange(){return new T(1,.647,0)}static get orangeRed(){return new T(1,.271,0)}static get orchid(){return new T(.855,.439,.839)}static get paleGoldenrod(){return new T(.933,.91,.667)}static get paleGreen(){return new T(.596,.984,.596)}static get paleTurquoise(){return new T(.686,.933,.933)}static get paleVioletRed(){return new T(.859,.439,.576)}static get papayaWhip(){return new T(1,.937,.835)}static get peachPuff(){return new T(1,.855,.725)}static get peru(){return new T(.804,.522,.247)}static get pink(){return new T(1,.753,.796)}static get plum(){return new T(.867,.627,.867)}static get powderBlue(){return new T(.69,.878,.902)}static get purple(){return new T(.5,0,.5)}static get rosyBrown(){return new T(.737,.561,.561)}static get royalBlue(){return new T(.255,.412,.882)}static get saddleBrown(){return new T(.545,.271,.075)}static get salmon(){return new T(.98,.502,.447)}static get sandyBrown(){return new T(.957,.643,.376)}static get seaGreen(){return new T(.18,.545,.341)}static get seaShell(){return new T(1,.961,.933)}static get sienna(){return new T(.627,.322,.176)}static get silver(){return new T(.753,.753,.753)}static get skyBlue(){return new T(.529,.808,.922)}static get slateBlue(){return new T(.416,.353,.804)}static get slateGray(){return new T(.439,.5,.565)}static get snow(){return new T(1,.98,.98)}static get springGreen(){return new T(0,1,.498)}static get steelBlue(){return new T(.275,.51,.706)}static get tan(){return new T(.824,.706,.549)}static get teal(){return new T(0,.5,.5)}static get thistle(){return new T(.847,.749,.847)}static get tomato(){return new T(1,.388,.278)}static get turquoise(){return new T(.251,.878,.816)}static get violet(){return new T(.933,.51,.933)}static get wheat(){return new T(.961,.871,.702)}static get whiteSmoke(){return new T(.961,.961,.961)}static get yellowGreen(){return new T(.604,.804,.196)}};var Da=class{static{u(this,"EventEmitter")}constructor(){this.listeners=new Map}on(e,t){var r;this.listeners.has(e)||this.listeners.set(e,[]),(r=this.listeners.get(e))===null||r===void 0||r.push(t)}emit(e,t){var r;this.listeners.has(e)&&((r=this.listeners.get(e))===null||r===void 0||r.forEach(i=>i(t)))}};var Pa=class{static{u(this,"Signal")}constructor(){this._listeners=new Set}on(e){return this._listeners.add(e),()=>this._listeners.delete(e)}once(e){let t=this.on(r=>{t(),e(r)});return t}emit(e){for(let t of[...this._listeners])t(e)}get listeners(){return this._listeners.size}clear(){this._listeners.clear()}};var me=class n{static{u(this,"Smooth")}static step(e,t,r){let i=Math.min(Math.max((r-e)/(t-e),0),1);return i*i*(3-2*i)}static edge(e,t,r){return t<=e?r<e?0:1:n.step(e,t,r)}static band(e,t,r,i){return n.edge(t-i,t+i,e)*(1-n.edge(r-i,r+i,e))}static clamp01(e){return Math.min(Math.max(e,0),1)}static clamp(e,t=0,r=1){return Math.min(Math.max(e,t),r)}static lerp(e,t,r){return e+(t-e)*r}static follow(e,t){return 1-Math.exp(-e*t)}static towards(e,t,r){return e<t?Math.min(t,e+r):Math.max(t,e-r)}};var $=class{static{u(this,"Mouse")}static getMousePosition(){return{...this.mousePosition}}static getMouseMovement(){return{...this.mouseMovement}}static isMouseButtonDown(e){return this.mouseButtonDown[e]===!0}static getMouseWheelDelta(){return{x:this.wheelX,y:this.wheelY}}};$.mouseButtonDown={};$.mouseClickPosition={x:0,y:0};$.mousePosition={x:0,y:0};$.mouseMovement={x:0,y:0};$.wheelX=0;$.wheelY=0;var ge=class{static{u(this,"Keybord")}static isKeyDown(e){return this.keyDown[e.toLowerCase()]===!0}static isKeyPressed(e){return this.keyPress[e.toLowerCase()]===!0}static isKeyReleased(e){return this.keyUp[e.toLowerCase()]===!0}};ge.router=null;ge.keyDown={};ge.keyUp={};ge.keyPress={};var Hs=class{static{u(this,"GamepadManager")}static get gamepads(){return this._gamepads}static update(){this._gamepads=Array.from(navigator.getGamepads())}};Hs._gamepads=[];var Na=class{static{u(this,"InputFrame")}static clear(){$.mouseMovement.x=0,$.mouseMovement.y=0,$.wheelX=0,$.wheelY=0,ge.keyUp={},ge.keyPress={}}};var q=class extends H{static{u(this,"NumberRange")}constructor(e,t=0,r=0,i=0){super("Range"),this._value=e,this._min=t,this._max=r,this._step=i}toJsonObject(){return{...super.toJsonObject(),min:this._min,max:this._max,step:this._step,value:this._value}}fromJson(e){this.min=e.min,this.max=e.max,this.step=e.step,this.value=e.value}get value(){return this._value}set value(e){this._value=Math.max(this._min,Math.min(this._max,e))}get min(){return this._min}set min(e){this._min=e,this._min>this._max&&(this._max=this._min),this.value=this._value}get max(){return this._max}set max(e){this._max=e,this._max<this._min&&(this._min=this._max),this.value=this._value}get step(){return this._step}set step(e){this._step=e}};var Xs;(function(n){n[n.LINEAR=0]="LINEAR",n[n.EXPONENTIAL=1]="EXPONENTIAL",n[n.EXPONEMTIAL_SQUARED=2]="EXPONEMTIAL_SQUARED"})(Xs||(Xs={}));var Zn=class extends H{static{u(this,"SceneFog")}constructor(e="Scene Fog"){super("SceneFog"),this.name=e,this.enabled=!0,this.fogType=Xs.LINEAR,this.distance=.01,this.density=.001,this.heightFalloff=0,this.baseHeight=0,this.color=Pr.grey,this.colorFromSky=!0}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var Nr=class n extends H{static{u(this,"Vector2")}static get className(){return"Vector2"}get vector(){return this._vec}get x(){return this.vector[0]}set x(e){this.vector[0]=e}get y(){return this.vector[1]}set y(e){this.vector[1]=e}constructor(e=0,t=0){super("Vector2"),this._vec=J.fromValues(e,t)}fromJson(e){super.fromJson(e),this.x=e.x,this.y=e.y}toJsonObject(){return{type:this.constructor.name,className:n.className,x:this.x,y:this.y}}set(e=0,t=0){this.x=e,this.y=t}},ye=class n extends Nr{static{u(this,"Vector3")}get vector(){return this._vec}get x(){return this.vector[0]}set x(e){this.vector[0]=e}get y(){return this.vector[1]}set y(e){this.vector[1]=e}get z(){return this.vector[2]}set z(e){this.vector[2]=e}constructor(e=0,t=0,r=0){super(e,t),this._className="Vector3",this._vec=x.fromValues(e,t,r)}fromJson(e){super.fromJson(e),this.z=e.z}toJsonObject(){return{...super.toJsonObject(),className:n.className,z:this.z}}set(e=0,t=0,r=0){super.set(e,t),this.z=r}},Ua=class n extends ye{static{u(this,"Vector4")}get vector(){return this._vec}get x(){return this.vector[0]}set x(e){this.vector[0]=e}get y(){return this.vector[1]}set y(e){this.vector[1]=e}get z(){return this.vector[2]}set z(e){this.vector[2]=e}get w(){return this.vector[3]}set w(e){this.vector[3]=e}constructor(e=0,t=0,r=0,i=0){super(e,t,r),this._className="Vector4",this._vec=se.fromValues(e,t,r,i)}fromJson(e){super.fromJson(e),this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w}toJsonObject(){return{type:this.constructor.name,className:n.className,x:this.x,y:this.y,z:this.z,w:this.w}}set(e=0,t=0,r=0,i=0){super.set(e,t,r),this.w=i}};var Qe=class n extends H{static{u(this,"Transform")}static get className(){return"Transform"}constructor(){super("Transform"),this._parent=null,this._children=[],this._dirty=!0,this.parentEntity=null,this._version=0,this._position=x.create(),this._rotation=D.create(),this._rotationInDegrees=x.create(),this._scale=x.fromValues(1,1,1),this._modelMatrix=S.create(),this._localMatrix=S.create(),this._uuid=At(),this._dirty=!0}get version(){return this._version}get modelMatrix(){return this.current}get current(){return this._dirty&&this.updateMatrices(),this._modelMatrix}get localPosition(){return this._position}get localRotation(){return this._rotationInDegrees}get localRotationQuat(){return this._rotation}get localScale(){return this._scale}get worldPosition(){let e=x.create();return S.getTranslation(e,this.current),e}set worldPosition(e){if(this._parent){let t=S.create();S.invert(t,this._parent.modelMatrix),x.transformMat4(this._position,e,t)}else x.copy(this._position,e);this._dirty=!0}get worldRotationQuat(){return n.rotationOf(D.create(),this.current)}set worldRotationQuat(e){if(this._parent){let t=D.create();D.invert(t,this._parent.worldRotationQuat),D.multiply(this._rotation,t,e)}else D.copy(this._rotation,e);D.normalize(this._rotation,this._rotation),this.updateEulerFromQuat(),this._dirty=!0}get worldRotation(){let e=x.create();return n.toEuler(e,this.worldRotationQuat),x.scale(e,e,180/Math.PI),e}set worldRotation(e){let t=D.create();D.fromEuler(t,e[0],e[1],e[2]),this.worldRotationQuat=t}get worldScale(){let e=x.create();return S.getScaling(e,this.current),e}set worldScale(e){if(this._parent){let t=this._parent.worldScale;this._scale[0]=e[0]/t[0],this._scale[1]=e[1]/t[1],this._scale[2]=e[2]/t[2]}else x.copy(this._scale,e);this._dirty=!0}get parent(){return this._parent}get children(){return this._children}setLocalPosition(e=0,t=0,r=0){x.set(this._position,e,t,r),this._dirty=!0}setLocalRotation(e=0,t=0,r=0){x.set(this._rotationInDegrees,e,t,r),D.fromEuler(this._rotation,e,t,r),this._dirty=!0}setLocalScale(e=1,t=1,r=1){x.set(this._scale,e,t,r),this._dirty=!0}setWorldPosition(e=0,t=0,r=0){this.worldPosition=x.fromValues(e,t,r)}setWorldRotation(e=0,t=0,r=0){this.worldRotation=x.fromValues(e,t,r)}setWorldScale(e=1,t=1,r=1){this.worldScale=x.fromValues(e,t,r)}translate(e=0,t=0,r=0){x.add(this._position,this._position,x.fromValues(e,t,r)),this._dirty=!0}rotate(e=0,t=0,r=0){let i=D.create();D.fromEuler(i,e,t,r),D.multiply(this._rotation,this._rotation,i),D.normalize(this._rotation,this._rotation),this.updateEulerFromQuat(),this._dirty=!0}scale(e=1,t=1,r=1){x.multiply(this._scale,this._scale,x.fromValues(e,t,r)),this._dirty=!0}updateMatrices(){let e=this._dirty;e&&(S.fromRotationTranslationScale(this._localMatrix,this._rotation,this._position,this._scale),this._parent?S.multiply(this._modelMatrix,this._parent.current,this._localMatrix):S.copy(this._modelMatrix,this._localMatrix),this._version++,this._dirty=!1);for(let t of this._children)t.setDirty(e||t._dirty),t.updateMatrices()}setParent(e){if(this._parent){let t=this._parent._children.indexOf(this);t>-1&&this._parent._children.splice(t,1)}this._parent=e,this._parent&&this._parent._children.push(this),this._dirty=!0}get right(){let e=this.current;return x.fromValues(e[0],e[1],e[2])}get left(){return x.negate(x.create(),this.right)}get up(){let e=this.current;return x.fromValues(e[4],e[5],e[6])}get down(){return x.negate(x.create(),this.up)}get forward(){let e=this.current;return x.fromValues(e[8],e[9],e[10])}get back(){return x.negate(x.create(),this.forward)}lookAt(e,t){let r=e instanceof ye?e.vector:e,i=t instanceof ye?t.vector:t||x.fromValues(0,1,0),s=this.worldPosition,o=x.normalize(x.create(),x.sub(x.create(),r,s)),a=x.normalize(x.create(),x.cross(x.create(),i,o)),l=x.cross(x.create(),o,a),h=S.fromValues(a[0],a[1],a[2],0,l[0],l[1],l[2],0,o[0],o[1],o[2],0,s[0],s[1],s[2],1),c=D.create();S.getRotation(c,h),this.worldRotationQuat=c,this._dirty=!0}toJsonObject(){var e;return{...super.toJsonObject(),uuid:this.uuid,parent:(e=this.parent)===null||e===void 0?void 0:e.uuid,position:[this.localPosition[0],this.localPosition[1],this.localPosition[2]],rotation:[this.localRotation[0],this.localRotation[1],this.localRotation[2]],scale:[this.localScale[0],this.localScale[1],this.localScale[2]]}}fromJson(e){super.fromJson(e),this.setLocalPosition(e.position[0],e.position[1],e.position[2]),this.setLocalRotation(e.rotation[0],e.rotation[1],e.rotation[2]),this.setLocalScale(e.scale[0],e.scale[1],e.scale[2]),this._dirty=!0}rotateByQuat(e){D.multiply(this._rotation,e,this._rotation),D.normalize(this._rotation,this._rotation),this.updateEulerFromQuat(),this._dirty=!0}setDirty(e){this._dirty=e}setLocalRotationQuat(e){D.copy(this._rotation,e),D.normalize(this._rotation,this._rotation),this.updateEulerFromQuat(),this._dirty=!0}updateEulerFromQuat(){let e=x.create();n.toEuler(e,this._rotation),x.scale(this._rotationInDegrees,e,180/Math.PI)}getEulerFromQuat(e){return n.eulerOf(e)}static eulerOf(e){let t=x.create();return n.toEuler(t,e),x.scale(t,t,180/Math.PI)}static rotationOf(e,t){let r=Math.hypot(t[0],t[1],t[2])||1,i=Math.hypot(t[4],t[5],t[6])||1,s=Math.hypot(t[8],t[9],t[10])||1,a=t[0]*(t[5]*t[10]-t[6]*t[9])-t[4]*(t[1]*t[10]-t[2]*t[9])+t[8]*(t[1]*t[6]-t[2]*t[5])<0?-1/r:1/r,l=ae.fromValues(t[0]*a,t[1]*a,t[2]*a,t[4]/i,t[5]/i,t[6]/i,t[8]/s,t[9]/s,t[10]/s);return D.normalize(e,D.fromMat3(e,l))}static toEuler(e,t){let r=t[0],i=t[1],s=t[2],o=t[3],a=Math.max(-1,Math.min(1,2*(o*i-s*r)));if(Math.abs(a)>.999999){e[0]=2*Math.atan2(r,o),e[1]=Math.asin(a),e[2]=0;return}e[0]=Math.atan2(2*(o*r+i*s),1-2*(r*r+i*i)),e[1]=Math.asin(a),e[2]=Math.atan2(2*(o*s+r*i),1-2*(i*i+s*s))}};Object.defineProperty(Qe.prototype,"position",{get:u(function(){return this.localPosition},"get")});Object.defineProperty(Qe.prototype,"rotation",{get:u(function(){return this.localRotation},"get")});Object.defineProperty(Qe.prototype,"rotationQuat",{get:u(function(){return this.localRotationQuat},"get")});var W;(function(n){n[n.STATIC=-1]="STATIC",n[n.LIGHT_AMBIENT=0]="LIGHT_AMBIENT",n[n.LIGHT_DIRECTIONAL=1]="LIGHT_DIRECTIONAL",n[n.LIGHT_POINT=2]="LIGHT_POINT",n[n.LIGHT_SPOT=3]="LIGHT_SPOT",n[n.CAMERA=4]="CAMERA",n[n.SCENE=5]="SCENE"})(W||(W={}));var rf=32,ir=class n{static{u(this,"ShadowMatrices")}static directional(e,t,r,i){let s=x.normalize(x.create(),e),o=Math.abs(s[1])>.999?x.fromValues(0,0,1):x.fromValues(0,1,0),a=S.lookAt(S.create(),x.scale(x.create(),s,-r),[0,0,0],o),l=S.ortho(S.create(),-r,r,-r,r,.1,n.directionalDepthRange(r)),h=S.multiply(S.create(),l,a),c=2/i*Math.max(Math.round(i/rf),1),d=[h[12],h[13],h[14]];for(let f=0;f<3;f++){let m=h[f]*t[0]+h[f+4]*t[1]+h[f+8]*t[2];h[12+f]=d[f]-Math.round(m/c)*c}return h}static directionalDepthRange(e){return e*3}static spotFov(e){return Math.min(170,e.coneAngles.outer*2+2)*(Math.PI/180)}static spot(e){let t=e.transform.worldPosition,r=x.normalize(x.create(),e.toLightDirection),i=Math.abs(r[1])>.999?x.fromValues(0,0,1):x.fromValues(0,1,0),s=x.add(x.create(),t,r),o=S.perspective(S.create(),n.spotFov(e),1,.05,Math.max(.1,e.range));return S.multiply(S.create(),o,S.lookAt(S.create(),t,s,i))}static cubeFaceFor(e){let[t,r,i]=[Math.abs(e[0]),Math.abs(e[1]),Math.abs(e[2])];return t>=r&&t>=i?e[0]>0?0:1:r>=i?e[1]>0?2:3:e[2]>0?4:5}static point(e){let t=e.transform.worldPosition,r=S.perspective(S.create(),Ws*(Math.PI/180),1,.05,Math.max(.1,e.range));return on.map(({dir:i,up:s})=>{let o=x.add(x.create(),t,i);return S.multiply(S.create(),r,S.lookAt(S.create(),t,o,s))})}};var or=4096,ve={directional:1,spot:10,point:2},Ys=ve.directional+ve.spot+ve.point,sr=ve.directional+ve.spot+6*ve.point,Ws=95,ei={directional:[{x:0,y:0,size:2048}],spot:Array.from({length:ve.spot},(n,e)=>e<8?{x:2048+e%2*1024,y:Math.floor(e/2)*1024,size:1024}:{x:(e-8)*512,y:3584,size:512}),point:Array.from({length:12},(n,e)=>({x:e%4*512,y:2048+Math.floor(e/4)*512,size:512}))},Ur=class n{static{u(this,"ShadowPlanner")}static plan(e,t,r){var i,s,o,a,l;let h=e.filter(_=>_.castShadows),c=u((_,b)=>h.filter(y=>y.entityType===_).map(y=>({l:y,d:x.distance(y.transform.worldPosition,t)})).sort((y,E)=>y.d-E.d).slice(0,b).sort((y,E)=>e.indexOf(y.l)-e.indexOf(E.l)).map(y=>y.l),"nearest"),d=(i=r.atlasSize)!==null&&i!==void 0?i:or,f=Math.min(ve.spot,Math.max(0,(o=(s=r.budget)===null||s===void 0?void 0:s.spot)!==null&&o!==void 0?o:ve.spot)),m=Math.min(ve.point,Math.max(0,(l=(a=r.budget)===null||a===void 0?void 0:a.point)!==null&&l!==void 0?l:ve.point)),p=u(_=>n.scaledTile(_,d),"tile"),g={atlasSize:d,slots:[],views:[],slotOf:new Map},v=u((_,b,y,E)=>{g.slotOf.set(_,g.slots.length),g.slots.push({light:_,firstView:g.views.length,viewCount:b.length,texelSize:y,perspective:E});for(let w of b)g.views.push({light:_,...w})},"addSlot");return c(W.LIGHT_DIRECTIONAL,ve.directional).forEach((_,b)=>{let y=p(ei.directional[b]),E=ir.directional(_.direction,t,r.directionalDistance,y.size);v(_,[{rect:y,matrix:E}],2*r.directionalDistance/y.size,!1)}),c(W.LIGHT_SPOT,f).forEach((_,b)=>{let y=p(ei.spot[b]);v(_,[{rect:y,matrix:ir.spot(_)}],2*Math.tan(ir.spotFov(_)/2)/y.size,!0)}),c(W.LIGHT_POINT,m).forEach((_,b)=>{let y=p(ei.point[b*6]).size,E=2*Math.tan(Ws*Math.PI/360)/y;v(_,ir.point(_).map((w,A)=>({matrix:w,rect:p(ei.point[b*6+A])})),E,!0)}),g}static pack(e,t,r,i=Me.Softer){var s;let o=(s=e.atlasSize)!==null&&s!==void 0?s:or,a=Js,l=r??new Float32Array(a.slots*4);return l.fill(0),e.views.forEach((h,c)=>{l.set(h.matrix,(a.matrices+c*4)*4);let d=1/o;l.set([h.rect.x*d,h.rect.y*d,h.rect.size*d,h.rect.size*d],(a.rects+c)*4)}),e.slots.forEach((h,c)=>{var d;l.set([h.texelSize,h.perspective?1:0,0,h.firstView],(a.params+c)*4);let f=Math.min(1,Math.max(0,(d=h.light.shadowStrength)!==null&&d!==void 0?d:1));l.set([f,Math.max(0,h.light.shadowDepthBias),Math.max(0,h.light.shadowNormalBias),0],(a.extra+c)*4)}),l.set([1/o,i,t?1:0,0],a.atlas*4),l}static scaledTile(e,t){if(t===or)return e;let r=t/or;return{x:e.x*r,y:e.y*r,size:e.size*r}}},on=[{dir:[1,0,0],up:[0,-1,0]},{dir:[-1,0,0],up:[0,-1,0]},{dir:[0,1,0],up:[0,0,1]},{dir:[0,-1,0],up:[0,0,-1]},{dir:[0,0,1],up:[0,-1,0]},{dir:[0,0,-1],up:[0,-1,0]}],Js={matrices:0,rects:4*sr,params:5*sr,extra:5*sr+Ys,atlas:5*sr+2*Ys,slots:5*sr+2*Ys+1},Me;(function(n){n[n.Hard=1]="Hard",n[n.Soft=4]="Soft",n[n.Softer=16]="Softer"})(Me||(Me={}));var Ve;(function(n){n[n.Small=1024]="Small",n[n.Medium=2048]="Medium",n[n.Large=4096]="Large"})(Ve||(Ve={}));var Re;(function(n){n[n.Sky=0]="Sky",n[n.Probes=1]="Probes",n[n.Screen=2]="Screen",n[n.Fine=3]="Fine"})(Re||(Re={}));var Ce;(function(n){n[n.Flat=0]="Flat",n[n.Volume=1]="Volume",n[n.Fine=2]="Fine"})(Ce||(Ce={}));var ce;(function(n){n[n.Off=0]="Off",n[n.Essential=1]="Essential",n[n.Light=2]="Light",n[n.Full=3]="Full"})(ce||(ce={}));var We;(function(n){n[n.None=0]="None",n[n.Fxaa=1]="Fxaa",n[n.Msaa=2]="Msaa"})(We||(We={}));var Fe;(function(n){n[n.Low=0]="Low",n[n.Medium=1]="Medium",n[n.High=2]="High",n[n.Ultra=3]="Ultra"})(Fe||(Fe={}));var Oa={[Fe.Low]:{pipeline:{renderScale:.5,dynamicResolution:!0,shadowsEnabled:!0,shadowDistance:40,shadowMapSize:Ve.Small,shadowFilter:Me.Soft,maxSpotShadows:1,maxPointShadows:0,terrainDetailDistance:60,reflections:Re.Sky,clouds:Ce.Flat,postEffects:ce.Light},terrain:{lodBias:.6,triplanar:!1,parallax:!1,grassRadius:35,grassDensity:4,treeShadows:!1}},[Fe.Medium]:{pipeline:{renderScale:.75,dynamicResolution:!0,shadowsEnabled:!0,shadowDistance:50,shadowMapSize:Ve.Medium,shadowFilter:Me.Soft,maxSpotShadows:2,maxPointShadows:1,terrainDetailDistance:100,reflections:Re.Probes,clouds:Ce.Flat,postEffects:ce.Light},terrain:{lodBias:.8,triplanar:!0,parallax:!1,grassRadius:45,grassDensity:6,treeShadows:!0}},[Fe.High]:{pipeline:{renderScale:1,dynamicResolution:!1,shadowsEnabled:!0,shadowDistance:60,shadowMapSize:Ve.Large,shadowFilter:Me.Softer,maxSpotShadows:4,maxPointShadows:2,terrainDetailDistance:150,reflections:Re.Screen,clouds:Ce.Volume,postEffects:ce.Full},terrain:{lodBias:1,triplanar:!0,parallax:!0,grassRadius:60,grassDensity:8,treeShadows:!0}},[Fe.Ultra]:{pipeline:{renderScale:1,dynamicResolution:!1,shadowsEnabled:!0,shadowDistance:120,shadowMapSize:Ve.Large,shadowFilter:Me.Softer,maxSpotShadows:10,maxPointShadows:2,terrainDetailDistance:400,reflections:Re.Fine,clouds:Ce.Fine,postEffects:ce.Full},terrain:{lodBias:1.5,triplanar:!0,parallax:!0,grassRadius:90,grassDensity:10,treeShadows:!0}}},Q=class n{static{u(this,"EngineQuality")}static get reflections(){var e,t,r;return(r=(e=n.host.reflections)!==null&&e!==void 0?e:(t=n.current)===null||t===void 0?void 0:t.reflections)!==null&&r!==void 0?r:Re.Screen}static get clouds(){var e,t,r;return(r=(e=n.host.clouds)!==null&&e!==void 0?e:(t=n.current)===null||t===void 0?void 0:t.clouds)!==null&&r!==void 0?r:Ce.Volume}static get mirrorSteps(){var e;return(e=[0,0,16,40][n.reflections])!==null&&e!==void 0?e:0}static scale(e,t){let r=n.host[t];return r===void 0?e:e*r}static pick(e,t){let r=n.host[t];return r??e}static get terrainDetailDistance(){var e,t,r;let i=(t=(e=n.current)===null||e===void 0?void 0:e.terrainDetailDistance.value)!==null&&t!==void 0?t:n.DEFAULT_DETAIL_DISTANCE;return(r=n.host.terrainDetailDistance)!==null&&r!==void 0?r:i}static resetHost(){n.host={}}static preset(e){var t;return(t=Oa[e])!==null&&t!==void 0?t:Oa[Fe.High]}};Q.host={};Q.current=null;Q.DEFAULT_DETAIL_DISTANCE=150;var ti;(function(n){n[n.SRC_ALPHA=WebGL2RenderingContext.SRC_ALPHA]="SRC_ALPHA",n[n.ONE=WebGL2RenderingContext.ONE]="ONE"})(ti||(ti={}));var ri;(function(n){n[n.ONE_MINUS_SRC_ALPHA=WebGL2RenderingContext.ONE_MINUS_SRC_ALPHA]="ONE_MINUS_SRC_ALPHA",n[n.ONE=WebGL2RenderingContext.ONE]="ONE",n[n.ZERO=WebGL2RenderingContext.ZERO]="ZERO"})(ri||(ri={}));var Fa;(function(n){n[n.Color=WebGL2RenderingContext.COLOR_BUFFER_BIT]="Color",n[n.Depth=WebGL2RenderingContext.DEPTH_BUFFER_BIT]="Depth",n[n.Stencil=WebGL2RenderingContext.STENCIL_BUFFER_BIT]="Stencil",n[n.ColorAndDepth=WebGL2RenderingContext.COLOR_BUFFER_BIT|WebGL2RenderingContext.DEPTH_BUFFER_BIT]="ColorAndDepth"})(Fa||(Fa={}));var an;(function(n){n[n.FRONT=WebGL2RenderingContext.FRONT]="FRONT",n[n.BACK=WebGL2RenderingContext.BACK]="BACK",n[n.NONE=WebGL2RenderingContext.NONE]="NONE"})(an||(an={}));var ln;(function(n){n[n.Less=WebGL2RenderingContext.LESS]="Less",n[n.LessOrEqual=WebGL2RenderingContext.LEQUAL]="LessOrEqual",n[n.Greater=WebGL2RenderingContext.GREATER]="Greater",n[n.GreaterOrEqual=WebGL2RenderingContext.GEQUAL]="GreaterOrEqual",n[n.Equal=WebGL2RenderingContext.EQUAL]="Equal",n[n.Always=WebGL2RenderingContext.ALWAYS]="Always",n[n.Never=WebGL2RenderingContext.NEVER]="Never"})(ln||(ln={}));var hn;(function(n){n[n.CounterClockwise=WebGL2RenderingContext.CCW]="CounterClockwise",n[n.Clockwise=WebGL2RenderingContext.CW]="Clockwise"})(hn||(hn={}));var ni;(function(n){n.EntityBehaviour="EntityBehaviour",n.RenderBehaviour="RenderBehaviour",n.RenderPipeline="RenderPipeline",n.Material="Material",n.Shader="Shader",n.Light="Light",n.Entity="Entity",n.Scene="Scene",n.Transform="Transform",n.Mesh="Mesh",n.AudioFilter="AudioFilter"})(ni||(ni={}));var ka;(function(n){n[n.RIGHT=0]="RIGHT",n[n.LEFT=1]="LEFT",n[n.TOP=2]="TOP",n[n.BOTTOM=3]="BOTTOM",n[n.FRONT=4]="FRONT",n[n.BACK=5]="BACK"})(ka||(ka={}));var _e;(function(n){n[n.POINTS=0]="POINTS",n[n.LINES=1]="LINES",n[n.LINE_STRIP=2]="LINE_STRIP",n[n.LINE_LOOP=3]="LINE_LOOP",n[n.TRIANGLES=4]="TRIANGLES",n[n.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",n[n.TRIANGLE_FAN=6]="TRIANGLE_FAN"})(_e||(_e={}));var ie;(function(n){n[n.PRE_SCENE=1]="PRE_SCENE",n[n.OPAQUE=2]="OPAQUE",n[n.TRANSPARENT=3]="TRANSPARENT",n[n.POST_SCENE=4]="POST_SCENE",n[n.SKYBOX=5]="SKYBOX"})(ie||(ie={}));var M;(function(n){n.U_TIME="u_time",n.U_SCREEN_RESOLUTION="u_screenResolution",n.U_MVP_MATRIX="u_mvpMatrix",n.U_VIEW_MATRIX="u_viewMatrix",n.U_MODEL_MATRIX="u_modelMatrix",n.U_NORMAL_MATRIX="u_normalMatrix",n.U_WORLD_MATRIX="u_worldMatrix",n.U_WORLD_INVERSE_TRANSPOSE_MATRIX="u_worldInverseTransposeMatrix",n.U_MAT_COLOR="u_matColor",n.U_UV_SCALE="u_uvScale",n.U_UV_OFFSET="u_uvOffset",n.U_SPECULAR_STRENGTH="u_specularStrength",n.U_ROUGHNESS="u_roughness",n.U_MAIN_TEX="u_mainTex",n.U_NORMAL_TEX="u_normalMap",n.U_NORMAL_MAP_STRENGTH="u_normalMapStrength",n.U_CAMERA_POSITION="u_cameraPosition",n.A_POSITION="a_position",n.A_NORMAL="a_normal",n.A_UV="a_uv",n.A_TANGENT="a_tangent",n.A_COLOR="a_color",n.A_UV2="a_uv2",n.A_JOINTS="a_joints",n.A_WEIGHTS="a_weights",n.A_EXTRA="a_extra",n.U_JOINT_TEXTURE="u_jointTexture",n.A_BITANGENT="a_bitangent",n.U_AMBIENT_LIGHT="u_ambientLight",n.U_NUM_DIRECTIONAL_LIGHTS="u_numDirectionalLights",n.U_DIRECTIONAL_LIGHT_DIRECTIONS="u_directionalLightDirections[0]",n.U_DIRECTIONAL_LIGHT_COLORS="u_directionalLightColors[0]",n.U_NUM_POINT_LIGHTS="u_numPointLights",n.U_POINT_LIGHT_POSITIONS="u_pointLightPositions[0]",n.U_POINT_LIGHT_COLORS="u_pointLightColors[0]",n.U_POINT_LIGHT_CONSTANT_ATTS="u_pointLightConstantAtts[0]",n.U_POINT_LIGHT_LINEAR_ATTS="u_pointLightLinearAtts[0]",n.U_POINT_LIGHT_QUADRATIC_ATTS="u_pointLightQuadraticAtts[0]",n.U_NUM_SPOT_LIGHTS="u_numSpotLights",n.U_SPOT_LIGHT_POSITIONS="u_spotLightPositions[0]",n.U_SPOT_LIGHT_DIRECTIONS="u_spotLightDirections[0]",n.U_SPOT_LIGHT_COLORS="u_spotLightColors[0]",n.U_SPOT_LIGHT_INNER_CONE_COS="u_spotLightInnerConeCos[0]",n.U_SPOT_LIGHT_OUTER_CONE_COS="u_spotLightOuterConeCos[0]",n.U_SPOT_LIGHT_CONSTANT_ATTS="u_spotLightConstantAtts[0]",n.U_SPOT_LIGHT_LINEAR_ATTS="u_spotLightLinearAtts[0]",n.U_SPOT_LIGHT_QUADRATIC_ATTS="u_spotLightQuadraticAtts[0]",n.U_LIGHT_MVP_MATRIX="u_lightMVPMatrix",n.U_USE_SHADOWS="u_useShadows",n.U_SHADOW_MAP="u_shadowMap",n.U_SHADOW_MAP_SIZE="u_shadowMapSize",n.U_SHADOW_STRENGTH="u_shadowStrength",n.U_FOG_ENABLED="u_fogEnabled",n.U_FOG_COLOR="u_FogColor",n.U_FOG_DENSITY="u_FogDensity",n.U_FOG_DISTANCE="u_fogDistance",n.U_FOG_TYPE="u_fogType",n.U_FOG_HEIGHT_FALLOFF="u_FogHeightFalloff",n.U_FOG_BASE_HEIGHT="u_FogBaseHeight",n.U_SUN_DIRECTION="u_sunDirection",n.U_SUN_COLOR="u_sunColor",n.U_SUN_SIZE="u_sunSize",n.U_SUN_FALLOFF="u_sunFalloff",n.U_USE_SUN="u_useSun",n.U_SKY_COLOR="u_skyColor",n.U_HORIZON_COLOR="u_horizonColor",n.U_GROUND_COLOR="u_groundColor",n.U_EXPONENT="u_exponent",n.U_MOON_DIRECTION="u_moonDirection",n.U_MOON_COLOR="u_moonColor",n.U_MOON_SIZE="u_moonSize",n.U_MOON_FALLOFF="u_moonFalloff",n.U_MOON_PHASE="u_moonPhase",n.U_USE_MOON="u_useMoon",n.U_CLOUD_SPEED="u_cloudSpeed",n.U_CLOUD_SEED="u_cloudSeed",n.U_USE_CLOUDS="u_useClouds",n.U_WHEATHER_CONDITION="u_weatherCondition",n.U_CLOUD_TILING="u_cloudTiling",n.U_CLOUD_SPARSITY="u_cloudSparsity",n.U_CLOUD_REPETITION="u_cloudRepetition",n.U_STAR_INTENSITY="u_starIntensity",n.U_STAR_SCALE="u_starScale",n.U_STAR_SPARSITY="u_starSparsity",n.U_STAR_SPEED="u_starSpeed",n.U_SKY_NOISE="u_skyNoise",n.U_ATMOSPHERE="u_atmosphere",n.U_AIR_TINT="u_airTint",n.U_NIGHT_COLOR="u_nightColor",n.U_SUN_TINT="u_sunTint",n.U_CLOUD_LIGHT="u_cloudLight",n.U_CLOUD_SHADE="u_cloudShade",n.U_CLOUD_MAP="u_cloudMap",n.U_CLOUD_SUN="u_cloudSun",n.U_CLOUD_SHAPE="u_cloudShape",n.U_CLOUD_MOVE="u_cloudMove",n.U_CLOUD_STEPS="u_cloudSteps",n.U_CLOUD_EDGE_SOFTNESS="u_cloudEdgeSoftness",n.U_CLOUD_DOME="u_cloudDome",n.U_CLOUD_DOME_MOVED="u_cloudDomeMoved",n.U_CLOUD_DOME_SHOWN="u_cloudDomeShown",n.U_CIRRUS="u_cirrus",n.U_PANORAMA="u_panorama",n.U_PANORAMA_LOOK="u_panoramaLook",n.U_SUN_RADIUS="u_sunRadius",n.U_STAR_TIME="u_starTime",n.U_STAR_LOOK="u_starLook",n.U_SUN_GLOW="u_sunGlow",n.U_MOON_LIGHT="u_moonLight",n.U_MOON_SPIN="u_moonSpin",n.U_CLOUD_OFFSET="u_cloudOffset",n.U_CLOUD_OCTAVES="u_cloudOctaves",n.U_STAR_ROTATION="u_starRotation",n.U_STAR_FADE="u_starFade",n.U_MOON_EARTHSHINE="u_moonEarthshine",n.U_MOON_TERMINATOR_SOFTNESS="u_moonTerminatorSoftness",n.U_MOON_ENABLE_ROTATION="u_moonEnableRotation",n.U_MOON_ROTATION_SPEED="u_moonRotationSpeed",n.U_USE_STARS="u_useStars"})(M||(M={}));var qs={enableDephTest:"enableDepthTest",dephMode:"depthMode",writeToDephBuffer:"writeToDepthBuffer"},Ye=class n{static{u(this,"SavedNames")}static current(e){return Object.prototype.hasOwnProperty.call(qs,e)?qs[e]:e}static update(e){return!e||!Object.keys(qs).some(t=>t in e)?e:Object.fromEntries(Object.entries(e).filter(([t])=>n.current(t)===t||!(n.current(t)in e)).map(([t,r])=>[n.current(t),r]))}};var ii=class n{static{u(this,"PrefabOverrides")}static empty(){return{changes:[],added:[],addedBehaviours:[],removed:[],removedBehaviours:[]}}static count(e){return e?e.changes.length+e.added.length+e.addedBehaviours.length+e.removed.length+e.removedBehaviours.length:0}static idOf(e){return typeof e?.uuid=="string"?e.uuid:typeof e?._uuid=="string"?e._uuid:void 0}static compute(e,t,r,i,s={}){var o,a,l,h,c;let d=n.empty(),f=new Map(t.map(p=>[n.idOf(p),p])),m=new Set(e.map(p=>n.idOf(p)));for(let p of e){let g=n.idOf(p),v=(o=r(g))!==null&&o!==void 0?o:g,_=f.get(g);if(!_){d.removed.push(v);continue}let b=[],y={...p},E={..._};g===i&&n.isPlainObject(y.transform)&&n.isPlainObject(E.transform)&&(y.transform={...y.transform,parent:void 0},E.transform={...E.transform,parent:void 0}),!((a=s.ignoreTransformOf)===null||a===void 0)&&a.has(g)&&(delete y.transform,delete E.transform),n.diffObject(y,E,[],nf,b);let w=(l=p.behaviours)!==null&&l!==void 0?l:[],A=(h=_.behaviours)!==null&&h!==void 0?h:[],R=new Map(A.map(I=>[n.idOf(I),I])),L=new Set(w.map(I=>n.idOf(I)));for(let I of w){let P=n.idOf(I),F=(c=r(P))!==null&&c!==void 0?c:P,U=R.get(P);if(!U){d.removedBehaviours.push({target:v,id:F});continue}n.diffObject(Ye.update(I),U,["behaviours",F],Ba,b)}for(let I of A)L.has(n.idOf(I))||d.addedBehaviours.push({target:v,behaviour:JSON.parse(JSON.stringify(I))});for(let I of b)d.changes.push({target:v,...I})}for(let p of t)m.has(n.idOf(p))||d.added.push(JSON.parse(JSON.stringify(p)));return d}static current(e){var t,r,i;let s=u(a=>Array.isArray(a.behaviours)?{...a,behaviours:a.behaviours.map(Ye.update)}:a,"entity"),o=u(a=>a[0]==="behaviours"&&a.length>2?[a[0],a[1],Ye.current(a[2]),...a.slice(3)]:a,"path");return{...e,changes:((t=e.changes)!==null&&t!==void 0?t:[]).map(a=>({...a,path:o(a.path)})),added:((r=e.added)!==null&&r!==void 0?r:[]).map(s),addedBehaviours:((i=e.addedBehaviours)!==null&&i!==void 0?i:[]).map(a=>({...a,behaviour:Ye.update(a.behaviour)}))}}static apply(e,t,r){var i,s;if(!t)return e;t=n.current(t);let o=new Set(t.removed.map(r)),a=e.filter(d=>!o.has(n.idOf(d))).map(d=>JSON.parse(JSON.stringify(d))),l=new Map(a.map(d=>[n.idOf(d),d]));for(let d of a)Array.isArray(d.behaviours)&&(d.behaviours=d.behaviours.map(Ye.update));for(let d of t.removedBehaviours){let f=l.get(r(d.target));f?.behaviours&&(f.behaviours=f.behaviours.filter(m=>n.idOf(m)!==r(d.id)))}for(let d of t.addedBehaviours){let f=l.get(r(d.target));f&&(f.behaviours=[...((i=f.behaviours)!==null&&i!==void 0?i:[]).filter(m=>n.idOf(m)!==n.idOf(d.behaviour)),JSON.parse(JSON.stringify(d.behaviour))])}for(let d of t.changes){let f=l.get(r(d.target));f&&n.setPath(f,d.path,d.value,r)}let h=new Set(a.map(d=>n.idOf(d.transform)).filter(Boolean)),c=n.idOf((s=a[0])===null||s===void 0?void 0:s.transform);for(let d of t.added){let f=JSON.parse(JSON.stringify(d));l.has(n.idOf(f))||(f.transform&&f.transform.parent&&!h.has(f.transform.parent)&&c&&(f.transform.parent=c),a=[...a,f],n.idOf(f.transform)&&h.add(n.idOf(f.transform)))}return a}static contentHash(e){let t=JSON.stringify(e),r=2166136261;for(let i=0;i<t.length;i++)r^=t.charCodeAt(i),r=Math.imul(r,16777619)>>>0;return r.toString(16).padStart(8,"0")}static isPlainObject(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}static equal(e,t){if(e===t)return!0;if(typeof e=="number"&&typeof t=="number")return Math.abs(e-t)<1e-6;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((r,i)=>n.equal(r,t[i]));if(n.isPlainObject(e)&&n.isPlainObject(t)){let r=new Set([...Object.keys(e),...Object.keys(t)]);for(let i of r)if(!n.equal(e[i],t[i]))return!1;return!0}return!1}static diffObject(e,t,r,i,s){let o=new Set([...Object.keys(e),...Object.keys(t)]);for(let a of o){if(i.has(a))continue;let l=e[a],h=t[a];n.isPlainObject(l)&&n.isPlainObject(h)?n.diffObject(l,h,[...r,a],Ba,s):n.equal(l,h)||s.push({path:[...r,a],value:h===void 0?void 0:JSON.parse(JSON.stringify(h))})}}static setPath(e,t,r,i){var s;let o=e;for(let l=0;l<t.length-1;l++){let h=t[l];if(h==="behaviours"&&l===0){let c=i(t[++l]);if(o=((s=o.behaviours)!==null&&s!==void 0?s:[]).find(d=>n.idOf(d)===c),!o||l===t.length-1)return;continue}n.isPlainObject(o[h])||(o[h]={}),o=o[h]}let a=t[t.length-1];r===void 0?delete o[a]:o[a]=JSON.parse(JSON.stringify(r))}},nf=new Set(["uuid","_uuid","behaviours","prefabUri","prefabIds","prefabOverrides","prefabHash"]),Ba=new Set(["uuid","_uuid"]);var Nt=class n extends H{static{u(this,"SceneEntity")}get isSceneEntity(){return!0}get type(){return this.constructor.name}static get className(){return"SceneEntity"}static instanciate(e="Entity",t){return(!t||!(t instanceof Qe))&&(t=new Qe),new n(e,t)}constructor(e,t=new Qe){super("SceneEntity"),this.destroyed=!1,this.active=!0,this.show=!0,this.tag="Entity",this.updateInEditor=!1,this.transient=!1,this.prefabUri="",this.prefabIds={},this.prefabOverrides=null,this.prefabHash="",this.behaviours=[],this.entityType=W.STATIC,this.name=e,this.transform=t,this.transform.parentEntity=this}initialize(){for(let e of this.behaviours)e.initialize();this.destroyed=!1,this.transform.updateMatrices();for(let e of this.behaviours)e.updatesOutsideGame&&e.update(0)}update(e){if(this.active){this.transform.updateMatrices();for(let t of this.behaviours)t.active&&(t.updatesOutsideGame||t.playPhase==="ready")&&t.update(e)}}updateInEditMode(e){if(!this.active)return;let t=this.behaviours.filter(r=>r.active&&r.updatesInEditor&&r.updatesOutsideGame);if(t.length){this.transform.updateMatrices();for(let r of t)r.update(e)}}draw(){if(this.active)for(let e of this.behaviours.filter(t=>t.active))e.draw()}destroy(){for(let e of this.behaviours)n.stopPlaying(e),e.destroy();this.destroyed=!0}static stopPlaying(e){e.playPhase!=="idle"&&e.stopPlay()}addBehaviour(e){e.parent=this,e.initialize(),this.behaviours.push(e)}removeBehaviour(e){let t=this.behaviours.indexOf(e);if(t>=0){let[r]=this.behaviours.splice(t,1);r&&n.stopPlaying(r),r?.destroy()}}descendants(){let e=[];for(let t of this.transform.children){let r=t.parentEntity;r&&e.push(r,...r.descendants())}return e}tree(){return[this,...this.descendants()]}findChild(e){return this.descendants().find(t=>t.name===e)}setShown(e){this.show=e;for(let t of this.descendants())t.show=e}getBehaviours(e){return this.behaviours.filter(t=>t instanceof e)}getBehaviour(e){return this.behaviours.find(t=>t instanceof e)}fromJson(e){super.fromJson(e);let{prefabIds:t,prefabOverrides:r,...i}=e;this.deserializeAutomatically(i),this.prefabIds=t&&typeof t=="object"?{...t}:{},this.prefabOverrides=r&&typeof r=="object"?ii.current(JSON.parse(JSON.stringify(r))):null}toJsonObject(){let e=this.serializeAutomatically();return delete e.prefabIds,delete e.prefabOverrides,this.prefabUri&&Object.keys(this.prefabIds).length&&(e.prefabIds={...this.prefabIds},this.prefabOverrides&&(e.prefabOverrides=JSON.parse(JSON.stringify(this.prefabOverrides)))),e.behaviours=this.behaviours.map(t=>t.toJsonObject()),console.debug("Serialized behaviour",e),e}clone(){let e=n.instanciate(this.name,this.transform);return e.fromJson(this.toJsonObject()),e}};var ht=class n extends Nt{static{u(this,"Light")}constructor(e){super(e),this._className="Light",this.entityType=W.LIGHT_AMBIENT,this.castShadows=!1,this.shadowDepthBias=.5,this.shadowNormalBias=1,this.shadowStrength=.75,this.color=new T(.2,.2,.2,1),this.entityType=W.LIGHT_AMBIENT}static instanciate(e,t){return new n(e||"Light")}};var Or=class n extends ht{static{u(this,"DirectionalLight")}static get className(){return"DirectionalLight"}get direction(){return x.normalize(x.create(),this.invertLightDirection?this.transform.back:this.transform.forward)}constructor(e){super(e),this._className="DirectionalLight",this.entityType=W.LIGHT_DIRECTIONAL,this.invertLightDirection=!1,this.entityType=W.LIGHT_DIRECTIONAL,this.color=new T(1,.98,.95,.7),this.castShadows=!0}static instanciate(e,t){return new n(e||"Directional Light")}};var Fr=class extends H{static{u(this,"LightAttenuation")}constructor(){super("LightAttenuation"),this.constant=.2,this.linear=.01,this.quadratic=.001}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var si=class extends H{static{u(this,"LightConeAngles")}constructor(){super("LightConeAngles"),this.inner=20,this.outer=30}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var za=class n extends ht{static{u(this,"PointLight")}static get className(){return"PointLight"}constructor(e){super(e),this._className="PointLight",this.entityType=W.LIGHT_POINT,this.range=25,this.entityType=W.LIGHT_POINT,this.color=new T(1,.85,.57,1),this.attenuation=new Fr}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}static instanciate(e,t){return new n(e||"Light")}};var Ga=class n extends ht{static{u(this,"SpotLight")}get toLightDirection(){return this.transform.forward}constructor(e){super(e),this._className="SpotLight",this.entityType=W.LIGHT_SPOT,this.coneAngles=new si,this.attenuation=new Fr,this.range=25,this.entityType=W.LIGHT_SPOT,this.color=new T(1,.96,.89,1)}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}static instanciate(e,t){return new n(e||"Light")}};var Ze;(function(n){n[n.PERSPECTIVE=0]="PERSPECTIVE",n[n.ORTHOGRAPHIC=1]="ORTHOGRAPHIC"})(Ze||(Ze={}));var ne=class n extends Nt{static{u(this,"Camera")}static get mainCamera(){return this._mainCamera}get projectionMatrix(){return this._projectionMatrix}get viewMatrix(){return this._viewMatrix}constructor(){super("Camera"),this._className="Camera",this.cameraType=Ze.PERSPECTIVE,this.orthoSize=10,this.fieldOfView=45,this.nearPlane=.01,this.farPlane=2e3,this.aspectRatio=1,this.targetTexture="",this.targetWidth=512,this.targetHeight=512,this.isMain=!1,this.drawSkybox=!0,this.postProcessing=!0,this.background=null,this.tag="Camera",this.entityType=W.CAMERA,this._projectionMatrix=S.create(),this._viewMatrix=S.create()}static setMainCamera(e){this._mainCamera=e}static findMain(e){var t,r;let i=[];for(let s of e)s instanceof n&&s.active&&i.push(s);return(r=(t=i.find(s=>s.isMain))!==null&&t!==void 0?t:i.find(s=>!s.targetTexture))!==null&&r!==void 0?r:null}initialize(){this.updateProjectionMatrix(),this.updateViewMatrix(),super.initialize()}updateProjectionMatrix(){if(this.cameraType===Ze.PERSPECTIVE)S.perspective(this._projectionMatrix,this.fieldOfView*Math.PI/180,this.aspectRatio,this.nearPlane,this.farPlane);else{let e=-this.orthoSize*this.aspectRatio,t=this.orthoSize*this.aspectRatio,r=-this.orthoSize,i=this.orthoSize;S.ortho(this._projectionMatrix,e,t,r,i,-this.farPlane,this.farPlane)}}refreshMatrices(){this.updateProjectionMatrix(),this.updateViewMatrix()}updateViewMatrix(){let e=this.transform.worldPosition,t=x.add(x.create(),e,this.transform.forward),r=this.transform.up;S.lookAt(this._viewMatrix,e,t,r)}update(e){this.updateViewMatrix(),super.update(e)}worldToScreenPosition(e,t,r){let i=S.create();S.multiply(i,this._projectionMatrix,this._viewMatrix);let s=se.fromValues(e[0],e[1],e[2],1);if(se.transformMat4(s,s,i),s[3]===0)return J.fromValues(0,0);let o=x.fromValues(s[0]/s[3],s[1]/s[3],s[2]/s[3]),a=(o[0]*.5+.5)*t,l=(o[1]*-.5+.5)*r;return J.fromValues(a,l)}screenToWorldRay(e,t,r){let i=2*e[0]/t-1,s=1-2*e[1]/r,o=S.create();S.multiply(o,this._projectionMatrix,this._viewMatrix);let a=S.create();S.invert(a,o);let l=se.fromValues(i,s,-1,1),h=se.fromValues(i,s,1,1),c=se.create();se.transformMat4(c,l,a);let d=se.create();if(se.transformMat4(d,h,a),c[3]===0||d[3]===0)return{origin:x.fromValues(0,0,0),direction:x.fromValues(0,0,0)};let f=x.fromValues(c[0]/c[3],c[1]/c[3],c[2]/c[3]),m=x.fromValues(d[0]/d[3],d[1]/d[3],d[2]/d[3]),p=x.create();return x.subtract(p,m,f),x.normalize(p,p),{origin:f,direction:p}}screenToWorldPosition(e,t,r,i){let{origin:s,direction:o}=this.screenToWorldRay(e,r,i),a=x.create();return x.scaleAndAdd(a,s,o,t),a}worldToClipPosition(e){let t=S.create();S.multiply(t,this._projectionMatrix,this._viewMatrix);let r=se.fromValues(e[0],e[1],e[2],1);return se.transformMat4(r,r,t),r}toJsonObject(){return{...super.toJsonObject(),cameraType:this.cameraType,orthoSize:this.orthoSize,fieldOfView:this.fieldOfView,nearPlane:this.nearPlane,farPlane:this.farPlane,aspectRatio:this.aspectRatio,targetTexture:this.targetTexture,targetWidth:this.targetWidth,targetHeight:this.targetHeight,isMain:this.isMain,drawSkybox:this.drawSkybox,postProcessing:this.postProcessing,background:this.background?[...this.background]:null}}fromJson(e){super.fromJson(e),e.cameraType!==void 0&&(this.cameraType=e.cameraType),typeof e.drawSkybox=="boolean"&&(this.drawSkybox=e.drawSkybox),typeof e.postProcessing=="boolean"&&(this.postProcessing=e.postProcessing),Array.isArray(e.background)&&e.background.length===4?this.background=e.background.map(Number):e.background===null&&(this.background=null),e.orthoSize!==void 0&&(this.orthoSize=e.orthoSize),e.fieldOfView!==void 0&&(this.fieldOfView=e.fieldOfView),e.nearPlane!==void 0&&(this.nearPlane=e.nearPlane),e.farPlane!==void 0&&(this.farPlane=e.farPlane),e.aspectRatio!==void 0&&(this.aspectRatio=e.aspectRatio),e.targetTexture!==void 0&&(this.targetTexture=e.targetTexture),e.targetWidth!==void 0&&(this.targetWidth=e.targetWidth),e.targetHeight!==void 0&&(this.targetHeight=e.targetHeight),e.isMain!==void 0&&(this.isMain=!!e.isMain)}static instanciate(e,t){let r=new n;return r.name=e||r.name,r.transform=t||r.transform,r}};var De=class n{static{u(this,"ShaderVariant")}constructor(e){this.defines=e}static of(...e){let t=e.join(`
`),r=n.all.get(t);return r||n.all.set(t,r=new n(e)),r}has(e){return this.defines.includes(e)}with(e){return this.has(e)?this:n.of(...this.defines,e)}without(e){return this.has(e)?n.of(...this.defines.filter(t=>t!==e)):this}};De.all=new Map;De.plain=De.of();var Va=new WeakMap,Pe=class n{static{u(this,"ProgramState")}isUsedBy(e){return this.user===e}constructor(e,t){this.gl=e,this.program=t,this.uniforms=new Map,this.attributes=new Map,this.kinds=new Map,this.common=null,this.user=null}static of(e,t){let r=Va.get(t);return r||Va.set(t,r=new n(e,t)),r}uniform(e){return this.locate(e,this.known(e))}known(e){let t=this.uniforms.get(e);return t||this.uniforms.set(e,t={location:void 0,value:void 0}),t}locate(e,t){return t.location===void 0&&(t.location=this.gl.getUniformLocation(this.program,e)),t.location}attribute(e){let t=this.attributes.get(e);return t===void 0&&this.attributes.set(e,t=this.gl.getAttribLocation(this.program,e)),t}changes(e,t){return n.keep(this.known(e),t)}static keep(e,t){let r=e.value;if(typeof t=="number")return r===t?!1:(e.value=t,!0);if(r instanceof Float32Array&&r.length===t.length){let i=0;for(;i<r.length&&r[i]===Math.fround(t[i]);)i++;return i===r.length?!1:(r.set(t),!0)}return e.value=Float32Array.from(t),!0}send(e,t,r,i){let s=this.known(e),o=this.locate(e,s);o===null||!n.keep(s,r)||(s.common&&(this.common=null),this.kinds.set(e,t),i(),this.upload(o,t,r))}hasCommon(e,t,r){let i=this.common;return e&&i&&i[0]===e&&i[1]===t&&i[2]===r?!0:(this.common=e?[e,t,r]:null,!1)}sendCommon(e,t,r,i){let s=this.known(e),o=this.locate(e,s);o!==null&&(s.common=!0,n.keep(s,r)&&(i(),this.upload(o,t,r)))}upload(e,t,r){let i=this.gl,s=r;switch(t){case"float":return i.uniform1f(e,r);case"int":return i.uniform1i(e,r);case"vec2":return i.uniform2fv(e,s);case"vec3":return i.uniform3fv(e,s);case"vec4":return i.uniform4fv(e,s);case"mat3":return i.uniformMatrix3fv(e,!1,s);case"mat4":return i.uniformMatrix4fv(e,!1,s)}}claim(e,t,r){if(this.user!==e){this.user=e;for(let i of t.missingFrom(this.kinds)){let s=this.known(i).value;this.send(i,this.kinds.get(i),typeof s=="number"?0:new Float32Array(s.length),r)}}}},oi=class{static{u(this,"UniformNames")}constructor(){this.names=new Set,this.missing=[],this.known=-1}add(e){this.names.has(e)||(this.names.add(e),this.known=-1)}missingFrom(e){return this.known!==e.size&&(this.known=e.size,this.missing=[...e.keys()].filter(t=>!this.names.has(t))),this.missing}clear(){this.names.clear(),this.known=-1}};var Ks=8,Ha=["a_instanceA","a_instanceB"],js={floats:Ks,attributes:Ha},Zv={floats:12,attributes:[...Ha,"a_instanceC"]},Xa={floats:16,attributes:["a_instanceA","a_instanceB","a_instanceC","a_instanceD"]},ct=class{static{u(this,"Instancing")}static pack(e,t,r,i,s,o=0,a=1,l=1,h=.5,c=0){let d=t*Ks;e[d]=r,e[d+1]=i,e[d+2]=s,e[d+3]=o,e[d+4]=a,e[d+5]=l,e[d+6]=h,e[d+7]=c}static bounds(e,t,r,i){if(r<=0)return!1;let s=1/0,o=1/0,a=1/0,l=-1/0,h=-1/0,c=-1/0,d=0,f=Math.hypot(i.center[0],i.center[1],i.center[2])+i.radius;for(let m=0;m<r;m++){let p=m*Ks;s=Math.min(s,t[p]),l=Math.max(l,t[p]),o=Math.min(o,t[p+1]),h=Math.max(h,t[p+1]),a=Math.min(a,t[p+2]),c=Math.max(c,t[p+2]),d=Math.max(d,Math.abs(t[p+4]),Math.abs(t[p+5]))}return x.set(e.center,(s+l)/2,(o+h)/2,(a+c)/2),e.radius=Math.hypot(l-s,h-o,c-a)/2+f*d,!0}static bind(e,t,r,i=js){return e.bindBuffer(e.ARRAY_BUFFER,r),i.attributes.map((s,o)=>{let a=Pe.of(e,t).attribute(s);return a<0||(e.enableVertexAttribArray(a),e.vertexAttribPointer(a,4,e.FLOAT,!1,i.floats*4,o*16),e.vertexAttribDivisor(a,1)),a})}static unbind(e,t){for(let r of t)r<0||(e.vertexAttribDivisor(r,0),e.disableVertexAttribArray(r))}};var et=class extends X{static{u(this,"SkinnedMeshData")}constructor(){super(...arguments),this.joints=new Uint16Array(0),this.weights=new Float32Array(0)}};var ar=class{static{u(this,"Primitives")}static areTriangles(e){return e===_e.TRIANGLES||e===_e.TRIANGLE_STRIP||e===_e.TRIANGLE_FAN}static count(e,t){switch(e){case _e.POINTS:return t;case _e.LINES:return t/2;case _e.LINE_STRIP:return Math.max(0,t-1);case _e.LINE_LOOP:return t>1?t:0;case _e.TRIANGLES:return t/3;default:return Math.max(0,t-2)}}};var sf=5123,tt=class n{static{u(this,"MeshUpload")}static none(){return{position:null,normal:null,uv:null,tangent:null,bitangent:null,indices:null,indexType:sf}}static list(e){let t=[e.position,e.normal,e.uv,e.tangent,e.bitangent,e.indices,e.joints,e.weights,e.color,e.uv2];return[...new Set(t)].filter(r=>!!r)}static upload(e,t,r=_e.TRIANGLES){var i,s,o,a;if(t instanceof Dr)return n.packed(e,t);t.vertices.length&&n.complete(t,r);let l=t.vertices.length,h=u((f,m)=>n.buffer(e,e.ARRAY_BUFFER,n.flat(f??[],m)),"vertices"),c={...n.none(),position:h(t.vertices,3),normal:h(t.normals,3),uv:h(t.uvs,2),tangent:!((i=t.tangents)===null||i===void 0)&&i.length?h(t.tangents,3):null,bitangent:!((s=t.bitangents)===null||s===void 0)&&s.length?h(t.bitangents,3):null};t instanceof et&&t.joints.length&&(c.joints=n.buffer(e,e.ARRAY_BUFFER,t.joints),c.weights=n.buffer(e,e.ARRAY_BUFFER,t.weights)),l&&((o=t.colors)===null||o===void 0?void 0:o.length)===l&&(c.color=h(t.colors,4)),l&&((a=t.uvs2)===null||a===void 0?void 0:a.length)===l&&(c.uv2=h(t.uvs2,2));let d=l>65535;return c.indices=n.buffer(e,e.ELEMENT_ARRAY_BUFFER,d?new Uint32Array(t.indices):new Uint16Array(t.indices)),c.indexType=d?e.UNSIGNED_INT:e.UNSIGNED_SHORT,c}static flat(e,t){let r=new Float32Array(e.length*t);for(let i=0;i<e.length;i++)for(let s=0;s<t;s++)r[i*t+s]=e[i][s];return r}static complete(e,t){let r=ar.areTriangles(t);r&&(!e.providedNormals||e.normals.length!==e.vertices.length)?e.calculateNormals():e.normals.length!==e.vertices.length&&(e.normals=e.vertices.map(()=>x.fromValues(0,1,0))),r&&e.calculateTangentsAndBitangents()}static packed(e,t){let r=n.buffer(e,e.ARRAY_BUFFER,t.packedVertices),i=n.buffer(e,e.ELEMENT_ARRAY_BUFFER,t.packedIndices),s=t.layout;return{position:r,normal:r,uv:r,tangent:null,bitangent:null,indices:i,interleaved:{stride:s.floats*4,position:s.position*4,normal:s.normal*4,uv:s.uv*4,extra:s.extra>=0?s.extra*4:-1},indexType:t.packedIndices instanceof Uint32Array?e.UNSIGNED_INT:e.UNSIGNED_SHORT}}static buffer(e,t,r){let i=e.createBuffer();return e.bindBuffer(t,i),e.bufferData(t,r,e.STATIC_DRAW),i}};var cn=new WeakMap,of={uploads:0},lr=class{static{u(this,"SharedMeshes")}static of(e,t){let r=cn.get(e);r||cn.set(e,r=new WeakMap);let i=r.get(t);return i||(i=tt.upload(e,t),r.set(t,i),of.uploads++),i}static has(e,t){var r;return!!(!((r=cn.get(e))===null||r===void 0)&&r.has(t))}static release(e,t){var r;let i=(r=cn.get(e))===null||r===void 0?void 0:r.get(t);if(i){cn.get(e).delete(t);for(let s of tt.list(i))e.deleteBuffer(s)}}};var ai=class{static{u(this,"VertexArray")}constructor(e){this.gl=e,this.vao=null,this.recorded=[]}bind(e,t,r){var i,s,o,a,l;let h=e,c=[h.position,h.normal,h.uv,h.tangent,h.bitangent,h.indices,(i=h.joints)!==null&&i!==void 0?i:null,(s=h.weights)!==null&&s!==void 0?s:null,(o=h.color)!==null&&o!==void 0?o:null,(a=h.uv2)!==null&&a!==void 0?a:null,(l=h.interleaved)!==null&&l!==void 0?l:null,t];if(this.vao&&c.every((d,f)=>d===this.recorded[f])){this.gl.bindVertexArray(this.vao);return}this.destroy(),this.vao=this.gl.createVertexArray(),this.gl.bindVertexArray(this.vao),r(),this.recorded=c}unbind(){this.gl.bindVertexArray(null)}destroy(){this.vao&&this.gl.deleteVertexArray(this.vao),this.vao=null,this.recorded=[]}};var kr=class n{static{u(this,"VertexAttributes")}static bind(e,t,r){var i;let s=r.interleaved,o=(i=s?.stride)!==null&&i!==void 0?i:0,a=u((l,h,c,d=0,f=0)=>n.floats(e,t,l,h,c,d,f),"floats");a(M.A_POSITION,r.position,3,o,s?.position),a(M.A_NORMAL,r.normal,3,o,s?.normal),a(M.A_UV,r.uv,2,o,s?.uv),a(M.A_TANGENT,r.tangent,3),a(M.A_BITANGENT,r.bitangent,3),a(M.A_COLOR,r.color,4),a(M.A_UV2,r.uv2,2),a(M.A_EXTRA,s&&s.extra>=0?r.position:null,4,o,s?.extra),n.bindSkin(e,t,r),r.indices&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,r.indices)}static bindSkin(e,t,r){let i=Pe.of(e,t).attribute(M.A_JOINTS);i!==-1&&(r.joints?(e.bindBuffer(e.ARRAY_BUFFER,r.joints),e.vertexAttribIPointer(i,4,e.UNSIGNED_SHORT,0,0),e.enableVertexAttribArray(i)):e.disableVertexAttribArray(i)),n.floats(e,t,M.A_WEIGHTS,r.weights,4,0,0)}static floats(e,t,r,i,s,o,a){let l=Pe.of(e,t).attribute(r);if(l!==-1){if(!i){e.disableVertexAttribArray(l);return}e.bindBuffer(e.ARRAY_BUFFER,i),e.vertexAttribPointer(l,s,e.FLOAT,!1,o,a),e.enableVertexAttribArray(l)}}};var af=4,hr=class{static{u(this,"GpuMesh")}constructor(e){this.gl=e,this._buffers=tt.none(),this.shared=!1,this._ready=!1,this.arrays=new Map,this.bound=null}get buffers(){return this._buffers}get indexType(){return this._buffers.indexType}get ready(){return this._ready}fill(e,t=_e.TRIANGLES){this.use(e.sharesBuffers?lr.of(this.gl,e):tt.upload(this.gl,e,t),e.sharesBuffers)}use(e,t=!1){this.free(e),this._buffers=e,this.shared=t,this._ready=!0}bind(e,t=null){var r;let i=this.arrayOf(e);this.bound=i,i.bind(this._buffers,(r=t?.buffer)!==null&&r!==void 0?r:null,()=>{kr.bind(this.gl,e,this._buffers),t&&ct.bind(this.gl,e,t.buffer,t.layout)})}unbind(){var e;(e=this.bound)===null||e===void 0||e.unbind(),this.bound=null}static drawBatch(e,t,r,i,s){r.mesh.bind(t,{buffer:r.buffer,layout:i}),e.drawElementsInstanced(s,r.indexCount,r.mesh.indexType,0,r.count),r.mesh.unbind()}destroy(){this.free(null);for(let e of this.arrays.values())e.destroy();this.arrays.clear(),this.bound=null,this._buffers=tt.none(),this.shared=!1,this._ready=!1}free(e){if(this.shared||this._buffers===e)return;let t=new Set(e?tt.list(e):[]);for(let r of tt.list(this._buffers))t.has(r)||this.gl.deleteBuffer(r)}arrayOf(e){let t=this.arrays.get(e);if(t)return t;if(this.arrays.size>=af){let[r,i]=this.arrays.entries().next().value;i.destroy(),this.arrays.delete(r)}return this.arrays.set(e,t=new ai(this.gl)),t}};var V=class n{static{u(this,"Culling")}static sphere(){return{center:x.create(),radius:0}}static frustumPlanes(e,t=new Float32Array(24)){let r=u((i,s)=>e[s*4+i],"row");for(let i=0;i<6;i++){let s=i>>1,o=i&1?-1:1,a=r(3,0)+o*r(s,0),l=r(3,1)+o*r(s,1),h=r(3,2)+o*r(s,2),c=r(3,3)+o*r(s,3),d=Math.hypot(a,l,h)||1;t[i*4]=a/d,t[i*4+1]=l/d,t[i*4+2]=h/d,t[i*4+3]=c/d}return t}static sphereInFrustum(e,t,r){for(let i=0;i<24;i+=4)if(e[i]*t[0]+e[i+1]*t[1]+e[i+2]*t[2]+e[i+3]<-r)return!1;return!0}static localSphere(e){let t=e?.localSphere;if(t)return t.radius>0?t:null;let r=e?.vertices;if(!r?.length)return null;let i=Wa.get(r);if(i)return i;let s=x.fromValues(1/0,1/0,1/0),o=x.fromValues(-1/0,-1/0,-1/0);for(let c of r)x.min(s,s,c),x.max(o,o,c);let a=x.lerp(x.create(),s,o,.5),l=0;for(let c of r)l=Math.max(l,x.squaredDistance(a,c));let h={center:a,radius:Math.sqrt(l)};return Wa.set(r,h),h}static maxScale(e){return Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]))}static transformSphere(e,t,r){return x.transformMat4(e.center,t.center,r),e.radius=t.radius*n.maxScale(r),e}},Wa=new WeakMap;function ut(n){return n}u(ut,"defineInspector");var Z=class n extends H{static{u(this,"EntityBehaviour")}static instanciate(e){return new n}get transform(){var e;return(e=this.parent)===null||e===void 0?void 0:e.transform}constructor(){super("EntityBehaviour"),this.active=!0,this.renderLayer=ie.OPAQUE,this._initialized=!1,this._playPhase="idle",this._cleanups=[],this._uuid=At(),this._serializationIgnoreKeys.push("parent","_initialized","_serializationIgnoreKeys","_playPhase","_cleanups")}get playPhase(){return this._playPhase}onStart(){}onReady(){}onStop(){}own(e){this._cleanups.push(e)}onDrawGizmos(e){}onDrawGizmosSelected(e){}startPlay(){this._playPhase="started",this.onStart()}readyPlay(){this._playPhase="ready",this.onReady()}stopPlay(){this._playPhase="idle";try{this.onStop()}finally{for(let e of this._cleanups.splice(0))e()}}initialize(){return this._initialized=!0}update(e){}get updatesInEditor(){return!1}get updatesOutsideGame(){return!0}prepareToShow(){return!0}updateEditor(e){}draw(){}destroy(){}toJsonObject(){return{...super.toJsonObject(),active:this.active,uuid:this.uuid}}fromJson(e){super.fromJson(e),this.active=e.active,this._uuid=e.uuid}clone(){return null}};var be=class extends Z{static{u(this,"DrawableBehaviour")}constructor(e){super(),this._gl=e,this.statsGroup="objects",this.inReflections=!0}setGl(e){this._gl=e}get drawOrder(){return 0}get trianglesDrawn(){return 0}get isEmpty(){return!1}get hasShadow(){return!1}get shadowOnly(){return!1}get alphaCutoutDraw(){return!1}get hasOverlay(){return!1}drawOverlay(){}get levelHeight(){return null}get readsScene(){return!1}get reflectsSky(){return!1}prepareView(e,t){}beforeRender(){}worldBounds(e){return!1}};be.inspector={namespace:"renderer",fields:{statsGroup:{hidden:!0},inReflections:{header:"Shadows and reflections",order:2,label:"Shows in reflections"}}};var li=S.create(),hi=S.create(),lf=ae.create(),hf=De.of("ALPHA_CUT"),oe=class n extends be{static{u(this,"RendererBehaviour")}static instanciate(e){return new n(e)}constructor(e){super(e),this._gl=e,this._className="RendererBehaviour",this.drawPrimitiveType=_e.LINES,this._time=0,this._worldMatrixUniformLocation=null,this._worldInverseTransposeMatrixUniformLocation=null,this.enableCullFace=!0,this.enableDepthTest=!0,this.enableBlend=!0,this.writeToDepthBuffer=!0,this.writeColor=!0,this.depthOffsetFactor=0,this.depthOffsetUnits=0,this.sortOrder=0,this.cullFace=an.BACK,this.depthMode=ln.Less,this.faceWinding=hn.CounterClockwise,this.blendMode={sourcefactor:ti.SRC_ALPHA,destfactor:ri.ONE_MINUS_SRC_ALPHA},this.renderLayer=ie.OPAQUE,this.castShadows=!0,this.materialHandle=null,this.drawnVariant=null,this.mesh=new Se,this.gpuMesh=new hr(e),this._serializationIgnoreKeys.push("gpuMesh","drawnVariant")}initialize(){return this._initialized||!this._gl?!1:(this.setGlSettings(),this.initializeShader(),super.initialize())}setGlSettings(){this._gl&&(this.enableDepthTest?(this._gl.enable(this._gl.DEPTH_TEST),this._gl.depthFunc(this.depthMode)):this._gl.disable(this._gl.DEPTH_TEST),this.enableBlend?(this._gl.enable(this._gl.BLEND),this._gl.blendFuncSeparate(this.blendMode.sourcefactor,this.blendMode.destfactor,this._gl.ONE,this._gl.ONE_MINUS_SRC_ALPHA)):this._gl.disable(this._gl.BLEND),this.enableCullFace?(this._gl.enable(this._gl.CULL_FACE),this._gl.cullFace(this.cullFace)):this._gl.disable(this._gl.CULL_FACE),this._gl.depthMask(this.writeToDepthBuffer),this._gl.frontFace(this.faceWinding))}useShader(e){this.shader=e,this.materialHandle&&e.material!==this.materialHandle.value&&(this.materialHandle.release(),this.materialHandle=null),this._initialized&&this.initializeShader()}async useMaterialAsset(e,t){var r;let i=await B.for(this._gl).materials.acquire(e);try{let s=await Vo.shaderFor(this._gl,i.value,t);return this.useShader(s),(r=this.materialHandle)===null||r===void 0||r.release(),this.materialHandle=i,s}catch(s){throw i.release(),s}}get materialAssetUri(){var e,t,r;return this.materialHandle&&(r=(t=(e=this.shader)===null||e===void 0?void 0:e.material)===null||t===void 0?void 0:t.assetUri)!==null&&r!==void 0?r:""}destroy(){var e;super.destroy(),(e=this.materialHandle)===null||e===void 0||e.release(),this.materialHandle=null,this.gpuMesh.destroy()}initializeShader(){var e;(e=this.shader)===null||e===void 0||e.initialize(this.variant)}setCameraMatrices(){if(!this.shader||(this.parent.transform.updateMatrices(),!this.shader.programState.uniform(M.U_MVP_MATRIX)))return;let e=ne.mainCamera;S.multiply(hi,e.projectionMatrix,e.viewMatrix),S.multiply(hi,hi,this.drawMatrix),this.shader.setMat4(M.U_MVP_MATRIX,hi)}setModelWorldMatrices(){if(!this.shader||!this._worldMatrixUniformLocation&&!this._worldInverseTransposeMatrixUniformLocation)return;let e=this.drawMatrix;this._worldMatrixUniformLocation&&this.shader.setMat4(M.U_WORLD_MATRIX,e),this._worldInverseTransposeMatrixUniformLocation&&(S.invert(li,e),S.transpose(li,li),this.shader.setMat3(M.U_WORLD_INVERSE_TRANSPOSE_MATRIX,ae.fromMat4(lf,li)))}setShaderVariables(){this.setGlSettings(),this.setCameraMatrices(),this.setModelWorldMatrices(),this.shader&&(this.shader.setFloat(M.U_TIME,this._time),this.shader.setVec2(M.U_SCREEN_RESOLUTION,[lt.rendererWidth,lt.rendererHeight]),this.shader.loadDataIntoShader(),this.shader.describeMesh(this.drawnMesh.buffers),this.alphaThreshold>0&&this.shader.setFloat("u_alphaCutoff",this.alphaThreshold))}toJsonObject(){var e,t;return{...super.toJsonObject(),shader:this.serializesShader?(e=this.shader)===null||e===void 0?void 0:e.toJsonObject():void 0,mesh:this.serializesMesh&&(!((t=this.mesh)===null||t===void 0)&&t.meshData)?this.mesh.toJsonObject():void 0,...n.drawSettingsOf(this)}}static drawSettingsOf(e){let t={};for(let r of n.DRAW_SETTINGS){let i=e[r];t[r]=typeof i=="object"&&i?{...i}:i}return t}readDrawSettings(e){let t=this,r=Ye.update(e);for(let i of n.DRAW_SETTINGS){let s=r[i];s!=null&&(t[i]=typeof s=="object"?{...s}:s)}}fromJson(e){super.fromJson(e),this.serializesShader&&this.readShader(e),e.mesh&&this.mesh.fromJson(e.mesh),this.readDrawSettings(e)}readShader(e){var t;let r=e.shader.material,i=nr.instanciateObjectFromJsonData(r.className);if(i.fromJson(r),this.shader=nr.instanciateObjectFromJsonData(e.shader.className,[this._gl,i]),(t=this.shader)===null||t===void 0||t.fromJson(e.shader),i?.assetUri&&this._gl){let s=i.assetUri;this.useMaterialAsset(s,e.shader).catch(o=>console.warn(`Material ${s} could not be loaded; the scene's copy is drawn.`,o))}}beginDraw(){let e=this.readyShader();return e?(e.use(),this.setShaderVariables(),e):null}draw(){let e=this.drawnMesh,t=this.readyShader();!t||!e.ready||(t.use(),e.bind(t.shaderProgram,this.instancing),this.beginDrawState(),this.issueDraw(),this.endDrawState(),e.unbind(),t.release())}get drawnMesh(){return this.gpuMesh}beginDrawState(){let e=this._gl;this.writeColor||e.colorMask(!1,!1,!1,!1),!(!this.depthOffsetFactor&&!this.depthOffsetUnits)&&(e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(this.depthOffsetFactor,this.depthOffsetUnits))}endDrawState(){let e=this._gl;this.writeColor||e.colorMask(!0,!0,!0,!0),(this.depthOffsetFactor||this.depthOffsetUnits)&&e.disable(e.POLYGON_OFFSET_FILL)}issueDraw(){this._gl.drawElements(this.drawPrimitiveType,this.indexCount,this.drawnMesh.indexType,0)}get drawOrder(){return this.sortOrder}get trianglesDrawn(){var e,t;return ar.count(this.drawPrimitiveType,this.indexCount)*((t=(e=this.instancing)===null||e===void 0?void 0:e.count)!==null&&t!==void 0?t:1)}get hasShadow(){return this.castShadows&&ar.areTriangles(this.drawPrimitiveType)}get indexCount(){var e,t,r;return(r=(t=(e=this.mesh)===null||e===void 0?void 0:e.meshData)===null||t===void 0?void 0:t.indexCount)!==null&&r!==void 0?r:0}prepareShadows(e,t){}get drawMatrix(){return this.parent.transform.modelMatrix}worldBounds(e){var t,r,i;let s=V.localSphere((t=this.mesh)===null||t===void 0?void 0:t.meshData);return!s||!this.parent?!1:(V.transformSphere(e,s,this.parent.transform.modelMatrix),e.radius+=(i=(r=this.shader)===null||r===void 0?void 0:r.boundsMargin)!==null&&i!==void 0?i:0,!0)}get deformationVersion(){return 0}get instancing(){return null}get alphaThreshold(){var e,t,r;return!((e=this.shader)===null||e===void 0)&&e.cutsAlpha&&(r=(t=this.shader.material)===null||t===void 0?void 0:t.alphaCutoff)!==null&&r!==void 0?r:0}get variant(){return this.alphaThreshold>0?hf:De.plain}readyShader(){let{shader:e,variant:t,drawnVariant:r}=this;return e?e.select(t)?(this.drawnVariant=t,e):r&&e.isReady(r)&&e.select(r)?e:null:null}get alphaCut(){var e,t,r;let i=this.alphaThreshold;if(i<=0)return null;let s=(r=(t=(e=this.shader)===null||e===void 0?void 0:e.material)===null||t===void 0?void 0:t.mainTex)===null||r===void 0?void 0:r.glTexture;return s?{texture:s,cutoff:i}:null}get alphaCutoutDraw(){return this.alphaThreshold>0}get readsScene(){var e,t;return(t=(e=this.shader)===null||e===void 0?void 0:e.readsScene)!==null&&t!==void 0?t:!1}get reflectsSky(){var e,t;return(t=(e=this.shader)===null||e===void 0?void 0:e.reflectsSky)!==null&&t!==void 0?t:!1}get time(){return this._time}get serializesMesh(){return!0}get serializesShader(){return!0}get jointTexture(){return null}update(e){super.update(e),this._time+=e}setGl(e){e!==this._gl&&(super.setGl(e),this.gpuMesh=new hr(e))}};oe.inspector={namespace:"renderer",fields:{drawPrimitiveType:{hidden:!0},mesh:{hidden:!0},blendMode:{hidden:!0},materialHandle:{hidden:!0},castShadows:{header:"Shadows and reflections",order:0,label:"Casts shadows"},renderLayer:{header:"Drawing",order:0,enum:ie,label:"Order",tooltip:"When it is drawn: transparent objects after the opaque ones"},enableBlend:{header:"Drawing",order:1,label:"Blending",tooltip:"Mixes its colour with what is behind it, by its opacity"},enableCullFace:{header:"Drawing",order:2,label:"Hide faces",tooltip:"Skips the faces turned away, as a closed mesh never shows them"},cullFace:{header:"Drawing",order:3,enum:an,label:"Hidden faces"},faceWinding:{header:"Drawing",order:4,enum:hn,label:"Front faces",tooltip:"Which order of its corners makes a face the front one"},enableDepthTest:{header:"Drawing",order:5,label:"Hidden by what is in front"},depthMode:{header:"Drawing",order:6,enum:ln,label:"Drawn when its depth is"},writeToDepthBuffer:{header:"Drawing",order:7,label:"Hides what is behind"},writeColor:{header:"Drawing",order:8,label:"Shows its colour",tooltip:"Off, it is not seen but still hides what is behind it"},depthOffsetFactor:{header:"Drawing",order:9,label:"Depth offset by slope",tooltip:"Pushes its faces back (or forward, below 0), more the more they are seen from the side. Keeps faces in the same place from flickering"},depthOffsetUnits:{header:"Drawing",order:10,label:"Depth offset",tooltip:"Pushes its faces back (or forward, below 0) by the same small step everywhere"},sortOrder:{header:"Drawing",order:11,label:"Order among transparent ones",tooltip:"Lower is drawn first; the same number, the farthest first. Opaque objects do not use it"}}};oe.DRAW_SETTINGS=["drawPrimitiveType","renderLayer","castShadows","inReflections","enableBlend","blendMode","enableCullFace","cullFace","faceWinding","enableDepthTest","depthMode","writeToDepthBuffer","writeColor","depthOffsetFactor","depthOffsetUnits","sortOrder"];var rt;(function(n){n[n.Outside=0]="Outside",n[n.Partly=1]="Partly",n[n.Inside=2]="Inside"})(rt||(rt={}));var Ut=class{static{u(this,"Boxes")}static empty(){return[1/0,1/0,1/0,-1/0,-1/0,-1/0]}static include(e,t){for(let r=0;r<3;r++)t[r]<e[r]&&(e[r]=t[r]),t[r+3]>e[r+3]&&(e[r+3]=t[r+3]);return e}static distance(e,t,r,i){let s=Math.max(e[0]-t,0,t-e[3]),o=Math.max(e[1]-r,0,r-e[4]),a=Math.max(e[2]-i,0,i-e[5]);return Math.sqrt(s*s+o*o+a*a)}static reach(e,t,r,i){return Math.hypot(Math.max(t-e[0],e[3]-t),Math.max(r-e[1],e[4]-r),Math.max(i-e[2],e[5]-i))}static contained(e,t){let r=!0;for(let i=0;i<24;i+=4){let s=e[i],o=e[i+1],a=e[i+2],l=e[i+3];if(s*(s>0?t[3]:t[0])+o*(o>0?t[4]:t[1])+a*(a>0?t[5]:t[2])+l<0)return rt.Outside;r&&s*(s>0?t[0]:t[3])+o*(o>0?t[1]:t[4])+a*(a>0?t[2]:t[5])+l<0&&(r=!1)}return r?rt.Inside:rt.Partly}static toModelSpace(e,t,r){for(let i=0;i<24;i+=4){let s=e[i],o=e[i+1],a=e[i+2],l=e[i+3];for(let h=0;h<4;h++)r[i+h]=s*t[h*4]+o*t[h*4+1]+a*t[h*4+2]+l*t[h*4+3]}return r}};var Ya=2,ci=class n{static{u(this,"LooseTree")}constructor(e){this.octree=e,this.root=null}get size(){var e,t;return(t=(e=this.root)===null||e===void 0?void 0:e.count)!==null&&t!==void 0?t:0}place(e){for(this.remove(e);!this.root||!this.holds(this.root,e);)this.grow(e);let t=this.root;for(t.count++;t.half>Ya&&e.radius<=t.half/2;)t=this.child(t,e),t.count++;if(t.items.add(e),e.node=t,!this.octree)for(let r=t;r;r=r.parent)n.stretch(r.box,e)}remove(e){var t;let r=e.node;if(r){for(e.node=null,r.items.delete(e);r;r=r.parent){r.count--;let i=r.parent;!r.count&&i&&(i.children[i.children.indexOf(r)]=null)}!((t=this.root)===null||t===void 0)&&t.count||(this.root=null)}}stays(e){var t;let r=(t=e.node)===null||t===void 0?void 0:t.box,i=e.radius;return!!r&&e.x-i>=r[0]&&e.y-i>=r[1]&&e.z-i>=r[2]&&e.x+i<=r[3]&&e.y+i<=r[4]&&e.z+i<=r[5]}query(e,t){this.root&&e.length&&n.walk(this.root,e,t)}static walk(e,t,r){let i=t;if(t.length){i=[];for(let s of t){let o=Ut.contained(s,e.box);if(o===rt.Inside){i=[];break}if(o===rt.Partly)i.push(s);else if(s===t[t.length-1]&&!i.length)return}}e.items.forEach(r);for(let s of e.children)s&&n.walk(s,i,r)}grow(e){let t=this.root;if(!t){let o=Ya;for(;o<e.radius*2;)o*=2;this.root=this.node(e.x,e.y,e.z,o,null);return}let r=t.half,i=u((o,a)=>o+(a>=o?r:-r),"towards"),s=this.node(i(t.x,e.x),this.octree?i(t.y,e.y):t.y,i(t.z,e.z),r*2,null);s.count=t.count,s.children[this.quarter(s,t)]=t,this.octree||(s.box[1]=t.box[1],s.box[4]=t.box[4]),t.parent=s,this.root=s}holds(e,t){return Math.abs(t.x-e.x)<=e.half&&Math.abs(t.z-e.z)<=e.half&&(!this.octree||Math.abs(t.y-e.y)<=e.half)&&t.radius<=e.half}child(e,t){var r,i;let s=this.quarter(e,t),o=e.half/2;return(r=(i=e.children)[s])!==null&&r!==void 0?r:i[s]=this.node(e.x+(s&1?o:-o),this.octree?e.y+(s&4?o:-o):e.y,e.z+(s&2?o:-o),o,e)}quarter(e,t){return(t.x>=e.x?1:0)+(t.z>=e.z?2:0)+(this.octree&&t.y>=e.y?4:0)}node(e,t,r,i,s){let o=i*2,a=this.octree?[e-o,t-o,r-o,e+o,t+o,r+o]:[e-o,1/0,r-o,e+o,-1/0,r+o];return{x:e,y:t,z:r,half:i,box:a,parent:s,children:new Array(this.octree?8:4).fill(null),items:new Set,count:0}}static stretch(e,t){e[1]=Math.min(e[1],t.y-t.radius),e[4]=Math.max(e[4],t.y+t.radius)}};var cr;(function(n){n.None="none",n.Quadtree="quadtree",n.Octree="octree"})(cr||(cr={}));var $s=V.sphere(),ui=class{static{u(this,"SceneIndex")}constructor(){this.mode=cr.None,this.updateInterval=10,this.tree=null,this.entries=[],this.byEntity=new Map,this.always=new Set,this.waiting=new Set,this.frame=0}get enabled(){return this.mode!==cr.None}sync(e){var t;if(!this.enabled){this.tree&&this.clear();return}let r=this.mode===cr.Octree;((t=this.tree)===null||t===void 0?void 0:t.octree)!==r&&(this.clear(),this.tree=new ci(r)),this.match(e);for(let i of this.entries)this.check(i);if(!(++this.frame%Math.max(Math.round(this.updateInterval),1))){for(let i of this.waiting)this.tree.place(i);this.waiting.clear()}}query(e){var t;let r=[...this.always];return(t=this.tree)===null||t===void 0||t.query(e,i=>r.push(i)),r.sort((i,s)=>i.order-s.order).map(i=>i.entity)}queryLights(e){return this.query(e.map(t=>{let r=new Float32Array(24);return V.frustumPlanes(t.matrix,r),r}))}toJson(){return{mode:this.mode,updateInterval:this.updateInterval}}fromJson(e){var t;this.mode=(t=Object.values(cr).find(r=>r===e?.mode))!==null&&t!==void 0?t:cr.None,this.updateInterval=typeof e?.updateInterval=="number"&&e.updateInterval>=1?e.updateInterval:10}clear(){this.tree=null,this.entries=[],this.byEntity.clear(),this.always.clear(),this.waiting.clear()}match(e){let t=this.entries,r=t.length===e.length;for(let s=0;r&&s<t.length;s++)r=t[s].entity===e[s];if(r)return;let i=new Map;this.entries=e.map((s,o)=>{var a;let l=(a=this.byEntity.get(s))!==null&&a!==void 0?a:{entity:s,order:o,renderer:void 0,behaviours:-1,layer:void 0,meshData:null,vertices:null,moved:-1,loose:!1,x:0,y:0,z:0,radius:0,node:null};return l.order=o,i.set(s,l),l});for(let[s,o]of this.byEntity)i.has(s)||this.drop(o);this.byEntity=i}check(e){var t;let{entity:r}=e,i=e.renderer;(e.behaviours!==r.behaviours.length||i&&(i.parent!==r||!r.behaviours.includes(i)))&&(e.behaviours=r.behaviours.length,e.renderer=r.getBehaviour(be),e.moved=-1);let s=e.renderer;if(!s)return this.drop(e);let o=s instanceof oe?(t=s.mesh)===null||t===void 0?void 0:t.meshData:void 0,a=o?.vertices,l=r.transform;if(e.moved===l.version&&e.meshData===o&&e.vertices===a&&e.layer===s.renderLayer&&!(e.loose&&!e.radius))return;let c=e.meshData!==o||e.vertices!==a;e.moved=l.version,e.meshData=o,e.vertices=a,e.layer=s.renderLayer;let d=s.worldBounds===oe.prototype.worldBounds&&e.layer!==ie.SKYBOX;if(!d||!s.worldBounds($s)){this.drop(e),e.loose=!0,e.radius=d?0:1,this.always.add(e);return}if([e.x,e.y,e.z]=$s.center,e.radius=$s.radius,e.loose&&(e.loose=!1,this.always.delete(e)),!c&&this.tree.stays(e)){this.waiting.add(e);return}this.waiting.delete(e),this.tree.place(e)}drop(e){var t;(t=this.tree)===null||t===void 0||t.remove(e),this.always.delete(e),this.waiting.delete(e),e.loose=!1}};var Br=class n{static{u(this,"ScenePhysicsSettings")}constructor(){this.ownGravity=!1,this.gravity={x:0,y:-9.81,z:0},this.ownSteps=!1,this.stepsPerSecond=60,this.maxStepsPerFrame=5}over(e={}){let t={...e};return this.ownGravity&&(t.gravity=[this.gravity.x,this.gravity.y,this.gravity.z]),this.ownSteps&&(t.fixedTimeStep=1/this.stepsPerSecond,t.maxSubSteps=this.maxStepsPerFrame),t}toJson(){if(!this.ownGravity&&!this.ownSteps)return;let{ownGravity:e,gravity:t,ownSteps:r,stepsPerSecond:i,maxStepsPerFrame:s}=this;return{ownGravity:e,gravity:{...t},ownSteps:r,stepsPerSecond:i,maxStepsPerFrame:s}}fromJson(e){let t=new n,r=u((s,o,[a,l]=[-1/0,1/0])=>typeof s=="number"&&Number.isFinite(s)?Math.min(Math.max(s,a),l):o,"number");this.ownGravity=e?.ownGravity===!0,this.ownSteps=e?.ownSteps===!0;let i=e?.gravity;this.gravity={x:r(i?.x,t.gravity.x),y:r(i?.y,t.gravity.y),z:r(i?.z,t.gravity.z)},this.stepsPerSecond=r(e?.stepsPerSecond,t.stepsPerSecond,n.STEPS_PER_SECOND),this.maxStepsPerFrame=Math.round(r(e?.maxStepsPerFrame,t.maxStepsPerFrame,n.STEPS_PER_FRAME))}};Br.STEPS_PER_SECOND=[20,240];Br.STEPS_PER_FRAME=[1,20];var Qs=class n extends Nt{static{u(this,"Scene")}get shadowmap(){return this._renderPipeline.shadowMap}get renderPipeline(){return this._renderPipeline}get objects(){return this._objects}get lights(){return this._objects.filter(e=>e instanceof ht)}constructor(){super("Scene"),this._className="Scene",this.spatialIndex=new ui,this.physics=new Br,this.isRunning=!1,this.inEditMode=!1,this.clearColor=Pr.aliceBlue,this.tag="Scene",this.entityType=W.SCENE,this.ellapsedTime=0,this.resourceHandles=[],this._objects=[],this.behaviours=[],this._serializationIgnoreKeys.push("physics"),this.sceneFog=new Zn,this._renderPipeline=new ur,this._renderPipeline.initialize(this)}applyQuality(e){let t=this._renderPipeline.settings.applyQuality(e);return this.applyTerrainQuality(t),t}applyTerrainQuality(e){for(let t of this.objects)for(let r of t.behaviours){let i=r;typeof i.applyTerrainQuality=="function"&&i.applyTerrainQuality(e)}}initialize(){for(let e of this.objects)e.initialize();super.initialize()}update(e){var t;if(this.destroyed)return;this.isRunning&&this.startBehaviours();let r=ne.mainCamera;if(this.isRunning&&r&&this.objects.includes(r)?r.refreshMatrices():r?.update(e),this.behaviours.forEach(s=>s.beforeUpdate(e)),!this.isRunning&&this.inEditMode&&(!((t=this.objects)===null||t===void 0)&&t.length)){for(let s of this.objects)s.updateInEditor?s.update(e):s.updateInEditMode(e);this.behaviours.forEach(s=>s.update(e))}if(!this.isRunning)return;let i=Math.min(e,n.MAX_STEP);this.ellapsedTime+=i;for(let s of this.objects.filter(o=>o.active))s.update(i);this.behaviours.forEach(s=>s.afterUpdate())}startBehaviours(){let e=[];for(let t of this.objects)if(t.active)for(let r of t.behaviours)r.active&&r.playPhase==="idle"&&e.push(r);for(let t of e)t.startPlay();for(let t of e)t.playPhase==="started"&&t.readyPlay()}draw(){this.destroyed||!this.gl||!ne.mainCamera||this._renderPipeline.draw()}findBehaviour(e){for(let t of this._objects){let r=t.getBehaviour(e);if(r)return r}}findBehaviours(e){return this._objects.flatMap(t=>t.getBehaviours(e))}addEntity(e){this.destroyed||(e.scene=this,this._objects.push(e),e.initialize())}removeEntity(e){if(this.destroyed)return;let t=this._objects.indexOf(e);t!==-1&&(this._objects.splice(t,1),e.destroy())}removeTree(e){for(let t of e.descendants().reverse())this.removeEntity(t);e.transform.setParent(null),this.removeEntity(e)}get glContext(){return this.gl}addBehaviour(e){e.parent=this,this.behaviours.push(e),e.initialize()}setGlRenderingContext(e){this.gl=e,this.behaviours.forEach(t=>{t.setGl&&t.setGl(e)}),this._renderPipeline.setGlRenderingContext(e)}holdResource(e){this.resourceHandles.push(e)}destroy(){for(let e of this.objects)e.destroy();this._objects=[];for(let e of this.resourceHandles)e.release();this.resourceHandles=[],this._renderPipeline.destroy(),super.destroy()}fromJson(e){super.fromJson(e);let t=this._renderPipeline;if(e.renderPipeline){let r=nr.instanciateObjectFromJsonData(e.renderPipeline.className);this._renderPipeline=r||new ur,this._renderPipeline.fromJson(e.renderPipeline)}else this._renderPipeline=new ur;this._renderPipeline.initialize(this),this.gl&&(t.destroy(),this._renderPipeline.setGlRenderingContext(this.gl)),this.sceneFog.fromJson(e),this.spatialIndex.fromJson(e.spatialIndex),this.physics.fromJson(e.physics);for(let r of e.objects)this.addEntity(r)}toJsonObject(){var e,t;let r={},i={},s=this.objects.filter(a=>a.getBehaviours(oe)).map(a=>a.getBehaviour(oe));Object.assign(i,n.textureMapsOf(s));for(let a of s)!a||!((e=a.parent)===null||e===void 0)&&e.transient||a.serializesMesh&&(!((t=a.mesh)===null||t===void 0)&&t.meshData?r[a.mesh.meshData.uuid]=a.mesh.meshData.toJsonObject():console.debug("No mesh for renderer",a));let o=this.physics.toJson();return{...this.getBaseJsonInfo(),renderPipeline:this._renderPipeline.toJsonObject(),sceneFog:this.sceneFog.toJsonObject(),...this.spatialIndex.enabled?{spatialIndex:this.spatialIndex.toJson()}:{},...o?{physics:o}:{},objects:this.objects.filter(a=>!a.transient).map(a=>a.toJsonObject()),meshMaps:r,textureMaps:i}}getEntitieByName(e){return this.objects.find(t=>t.name===e)}getEntitieClassByName(e){return this.objects.find(t=>t.className===e)}getEntitiesClassByName(e){return this.objects.filter(t=>t.className===e)}getEntitieByUuid(e){return this.objects.find(t=>t.uuid===e)}getEntitiesByTag(e){return this.objects.filter(t=>t.tag===e)}getEntities(e){return this._objects.filter(t=>t instanceof e)}static textureMapsOf(e){var t,r,i;let s={};for(let o of e)if(!(!o||!((t=o.parent)===null||t===void 0)&&t.transient||!o.serializesShader||!(!((r=o.shader)===null||r===void 0)&&r.material)))for(let a of Object.keys(o.shader.material)){let l=o.shader.material[a];l instanceof Ot?s[((i=l.textureUris)===null||i===void 0?void 0:i.join("|"))||l.name]=l.toJsonObject():l instanceof Je&&(s[l.textureUri||l.name]=l.toJsonObject())}return s}};Qs.MAX_STEP=.1;var C=class{static{u(this,"ShaderSources")}};C.frag={entity_picker:"assets/shaders/editor/entity-picker.frag",handle:"assets/shaders/editor/handle/handle.frag",entity:"assets/shaders/editor/picker/entity.frag",color:"assets/shaders/frag/color.frag",default_lit:"assets/shaders/frag/default-lit.frag",default_unlit:"assets/shaders/frag/default-unlit.frag",particle:"assets/shaders/particles/particle.frag",sprite:"assets/shaders/sprites/sprite.frag",occluder:"assets/shaders/sprites/occluder.frag",depth_only:"assets/shaders/frag/depth-only.frag",screen_blit:"assets/shaders/frag/screen-blit.frag",skybox:"assets/shaders/frag/skybox.frag",sky_air:"assets/shaders/sky/air.glsl",sky_atmosphere:"assets/shaders/sky/atmosphere.glsl",cloud_map:"assets/shaders/sky/cloud-map.frag",cube_panorama:"assets/shaders/sky/cube-panorama.frag",sky_cloud_layers:"assets/shaders/sky/cloud-layers.glsl",sky_clouds:"assets/shaders/sky/clouds.glsl",sky_moon:"assets/shaders/sky/moon.glsl",sky_noise:"assets/shaders/sky/noise.glsl",sun_rays:"assets/shaders/sky/sun-rays.frag",sun_rays_add:"assets/shaders/sky/sun-rays-add.frag",sky_cloud_dome:"assets/shaders/sky/cloud-dome.glsl",sky_cloud_ice:"assets/shaders/sky/cloud-ice.glsl",sky_cloud_volume:"assets/shaders/sky/cloud-volume-sky.glsl",cloud_volume:"assets/shaders/sky/cloud-volume.frag",cloud_noise:"assets/shaders/sky/cloud-noise.frag",sky_cloud_puffs:"assets/shaders/sky/cloud-puffs.glsl",sky_cloud_shadow:"assets/shaders/sky/cloud-shadow.glsl",cloud_shadow_map:"assets/shaders/sky/cloud-shadow-map.frag",sky_panorama:"assets/shaders/sky/panorama.glsl",sky_star_field:"assets/shaders/sky/star-field.glsl",sky_sun_disc:"assets/shaders/sky/sun-disc.glsl",sky_stars:"assets/shaders/sky/stars.glsl",sky_sun:"assets/shaders/sky/sun.glsl",terrain:"assets/shaders/frag/terrain.frag",fog:"assets/shaders/functions/fog.frag",graph_input:"assets/shaders/graph/graph-input.glsl",graph_scene:"assets/shaders/graph/graph-scene.glsl",graph_lighting:"assets/shaders/graph/graph-lighting.glsl",graph_reflection:"assets/shaders/graph/graph-reflection.glsl",graph_lit:"assets/shaders/graph/graph-lit.frag",graph_unlit:"assets/shaders/graph/graph-unlit.frag",functions:"assets/shaders/functions/functions.frag",light:"assets/shaders/functions/light.frag",lights_block:"assets/shaders/functions/lights-block.glsl",parallax:"assets/shaders/functions/parallax.glsl",shadows_block:"assets/shaders/functions/shadows-block.glsl",particle_light:"assets/shaders/particles/particle-light.glsl",reflections:"assets/shaders/functions/reflections.frag",impostor_bake:"assets/shaders/impostor/bake.frag",impostor_resolve:"assets/shaders/impostor/resolve.frag",copy_with_depth:"assets/shaders/post-processing/copy-with-depth.frag",composite:"assets/shaders/post-processing/composite.frag",bloom_down:"assets/shaders/post-processing/bloom-down.frag",bloom_up:"assets/shaders/post-processing/bloom-up.frag",occlusion:"assets/shaders/post-processing/occlusion.frag",occlusion_blur:"assets/shaders/post-processing/occlusion-blur.frag",occlusion_grow:"assets/shaders/post-processing/occlusion-grow.frag",half_depth:"assets/shaders/post-processing/half-depth.frag",focus_small:"assets/shaders/post-processing/focus-small.frag",focus_near:"assets/shaders/post-processing/focus-near.frag",focus_blur:"assets/shaders/post-processing/focus-blur.frag",focus_mix:"assets/shaders/post-processing/focus-mix.frag",light_shrink:"assets/shaders/post-processing/light-shrink.frag",light_adapt:"assets/shaders/post-processing/light-adapt.frag",fxaa:"assets/shaders/post-processing/fxaa.frag",tone:"assets/shaders/post-processing/tone.glsl",view_depth:"assets/shaders/post-processing/view-depth.glsl",focus:"assets/shaders/post-processing/focus.glsl",grain:"assets/shaders/post-processing/grain.glsl",retro:"assets/shaders/post-processing/retro.frag",bitangent:"assets/shaders/tools/bitangent.frag",normal:"assets/shaders/tools/normal.frag",tangent:"assets/shaders/tools/tangent.frag",uv:"assets/shaders/tools/uv.frag",quad:"assets/shaders/quads/quad.frag",gizmo:"assets/shaders/gizmos/gizmo.frag",water:"assets/shaders/water/water.frag",waves:"assets/shaders/water/waves.glsl",water_noise:"assets/shaders/water/noise.glsl",underwater:"assets/shaders/water/underwater.frag",scene_mirror:"assets/shaders/water/scene-mirror.glsl",cube_filter:"assets/shaders/reflections/cube-filter.frag"};C.vertex={handle:"assets/shaders/editor/handle/handle.vert",entity:"assets/shaders/editor/picker/entity.vert",default:"assets/shaders/vertex/default.vert",impostor_bake:"assets/shaders/impostor/bake.vert",fullscreen:"assets/shaders/vertex/fullscreen.vert",screen_quad:"assets/shaders/vertex/screen-quad.vert",shadow_caster:"assets/shaders/vertex/shadow-caster.vert",occluder:"assets/shaders/sprites/occluder.vert",particle:"assets/shaders/particles/particle.vert",particle_trail:"assets/shaders/particles/particle-trail.vert",skybox:"assets/shaders/vertex/skybox.vert",quad:"assets/shaders/quads/quad.vert",gizmo:"assets/shaders/gizmos/gizmo.vert",water:"assets/shaders/water/water.vert"};var Zs=5,Ft=20,dt=20,cf=1,Ja=(()=>{let n=0,e=u(t=>{let r=n;return n+=t,r},"take");return{ambient:e(1),counts:e(1),dirDirection:e(Zs),dirColor:e(Zs),pointPosition:e(Ft),pointColor:e(Ft),pointAtten:e(Ft),spotPosition:e(dt),spotDirection:e(dt),spotColor:e(dt),spotCone:e(dt),spotAtten:e(dt),sky:e(9),slots:n}})(),uf=[.01,.01,.01,1],di=class n{static{u(this,"LightsUBO")}constructor(e){this.gl=e,this.data=new Float32Array(Ja.slots*4),this.buffer=e.createBuffer(),e.bindBuffer(e.UNIFORM_BUFFER,this.buffer),e.bufferData(e.UNIFORM_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW),e.bindBuffer(e.UNIFORM_BUFFER,null)}update(e,t,r=null){n.pack(e,t,this.data,r);let i=this.gl;i.bindBuffer(i.UNIFORM_BUFFER,this.buffer),i.bufferSubData(i.UNIFORM_BUFFER,0,this.data),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,cf,this.buffer)}dispose(){this.gl.deleteBuffer(this.buffer)}static pack(e,t=new Map,r,i=null){let s=Ja,o=r??new Float32Array(s.slots*4);o.fill(0);let a=new Int32Array(o.buffer,o.byteOffset,o.length),l=u((_,b,y,E,w)=>o.set([b,y,E,w],_*4),"set"),h=u(_=>[_.color.r*_.color.a,_.color.g*_.color.a,_.color.b*_.color.a],"intensity"),c=u(_=>{var b;return(b=t.get(_))!==null&&b!==void 0?b:-1},"slotOf"),d=e.find(_=>_.entityType===W.LIGHT_AMBIENT);o.set(d?d.color.toVec4():i?[0,0,0,1]:uf,s.ambient*4),i&&(o.set(i,s.sky*4),o[s.sky*4+3]=1);let f=e.filter(_=>_.entityType===W.LIGHT_DIRECTIONAL).slice(0,Zs),m=e.filter(_=>_.entityType===W.LIGHT_POINT).slice(0,Ft),p=e.filter(_=>_.entityType===W.LIGHT_SPOT).slice(0,dt);a.set([f.length,m.length,p.length,0],s.counts*4);let g=x.create();f.forEach((_,b)=>{x.normalize(g,_.direction),l(s.dirDirection+b,g[0],g[1],g[2],0),l(s.dirColor+b,...h(_),c(_))}),m.forEach((_,b)=>{let y=_.transform.worldPosition;l(s.pointPosition+b,y[0],y[1],y[2],_.range),l(s.pointColor+b,...h(_),c(_)),l(s.pointAtten+b,_.attenuation.constant,_.attenuation.linear,_.attenuation.quadratic,0)});let v=Math.PI/180;return p.forEach((_,b)=>{let y=_.transform.worldPosition;x.normalize(g,_.toLightDirection),l(s.spotPosition+b,y[0],y[1],y[2],_.range),l(s.spotDirection+b,g[0],g[1],g[2],0),l(s.spotColor+b,...h(_),c(_)),l(s.spotCone+b,Math.cos(_.coneAngles.inner*v),Math.cos(_.coneAngles.outer*v),0,0),l(s.spotAtten+b,_.attenuation.constant,_.attenuation.linear,_.attenuation.quadratic,0)}),o}};var Ne={"assets/shaders/editor/entity-picker.frag":`#version 300 es
precision highp float;

// The entity's index as a 24-bit number in red (low byte), green and blue:
// scenes with terrains have far more than 255 drawn objects.
uniform float u_entity_id;
// With u_alphaTest (sprites, tiles), the clear pixels of the picture let the
// click through to what is behind; u_uvScale and u_uvOffset place the frame.
uniform int u_alphaTest;
uniform sampler2D u_mainTex;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;

in vec2 v_uv;
out vec4 fragColor;

void main() {
  if (u_alphaTest == 1 && texture(u_mainTex, v_uv * u_uvScale + u_uvOffset).a < 0.1) discard;
  float id = floor(u_entity_id + 0.5);
  float r = mod(id, 256.0);
  float g = mod(floor(id / 256.0), 256.0);
  float b = floor(id / 65536.0);
  fragColor = vec4(r, g, b, 255.0) / 255.0;
}
`,"assets/shaders/editor/handle/handle.frag":`#version 300 es

precision mediump float;
in vec3 v_position;
out vec4 fragColor;

void main() {
  fragColor = vec4(v_position,1.0);
}
`,"assets/shaders/editor/handle/handle.vert":`#version 300 es

in vec3 a_position;
in mat4 aInstanceModelMatrix; // This attribute will advance once per instance

uniform mat4 uProjectionMatrix;
uniform mat4 uViewMatrix;

out vec3 v_position;

void main(void) {
  v_position = a_position;
  gl_Position =      uProjectionMatrix * uViewMatrix * aInstanceModelMatrix * vec4(a_position,0);
}
`,"assets/shaders/editor/picker/entity.frag":`#version 300 es
precision highp float;
uniform float u_id;
out vec4 outColor;
void main() { outColor = vec4(u_id / 255.0, 0.0, 0.0, 1.0); }
`,"assets/shaders/editor/picker/entity.vert":`#version 300 es

layout(std140) uniform CameraBlock {
    mat4 u_viewMatrix;
    mat4 u_projectionMatrix;
};

uniform mat4 u_modelMatrix;

in vec4 a_position;

void main() {
    gl_Position = u_projectionMatrix * u_viewMatrix * u_modelMatrix * a_position;
}`,"assets/shaders/frag/color.frag":`#version 300 es

precision mediump float;
uniform vec4 u_matColor;
uniform float u_id;

in vec2 v_uv;
out vec4 fragColor;

void main() {
  fragColor = u_matColor;
  if (u_id > 0.0) {
    fragColor = vec4(u_id / 255.0, 0.0, 0.0, 1.0);
  }
}
`,"assets/shaders/frag/default-lit.frag":`#version 300 es
precision highp float;

uniform int u_fogEnabled; 

uniform sampler2D u_mainTex;
uniform vec4 u_matColor;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
uniform float u_emmission;
uniform float u_id;
uniform float u_sid;

in vec2 v_uv;
in vec3 v_normal;
in vec3 v_position;
in vec3 v_tangent;
in vec3 v_bitangent;

out vec4 fragColor;

#ifdef INSTANCED_FULL
in vec4 v_instanceColor;
#endif
#ifdef INSTANCED
in float v_tint;
#endif
#ifdef PROP
// Baked tint (0.5 = as is), AO and, on grass, how far up the blade it is.
in vec3 v_prop;
#endif
#ifdef ALPHA_CUT
// Texels with less alpha are not drawn (leaf cards); the rest are opaque.
uniform float u_alphaCutoff;
#endif
#ifdef FADE
flat in float v_fade;
#endif
#ifdef GRASS
// How dark the foot is beside the tip (uv v from 0 at the foot to 1 at the tip).
uniform float u_tipShade;
// A colour the tips turn towards (rgb, how much in a).
uniform vec4 u_tipColor;
#endif
#ifdef GRASS_BLADES
flat in vec3 v_ground;
uniform float u_bladeDry;
#endif

@INCLUDE_UTIL_FUNC
@INCLUDE_REFLECTION_FUNC
@INCLUDE_LIGHT_FUNC
@INCLUDE_FOG_FUNC
void main() {
#if defined(FADE) || defined(IMPOSTOR)
    float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
#endif
#ifdef IMPOSTOR
    // A plane seen from its edge gives way to the others.
    if (smoothstep(0.2, 0.45, abs(dot(normalize(v_position - u_cameraPosition), normalize(v_normal)))) <= dither) discard;
#endif
#ifdef FADE
    {
        // The two looks keep opposite pixels: together they cover it all.
        if (v_fade >= 0.0 ? dither >= v_fade : 1.0 - dither > -v_fade) discard;
    }
#endif
    vec2 uv = (v_uv * u_uvScale) + u_uvOffset;
#ifdef IMPOSTOR
    vec4 sampledTexColor = texture(u_mainTex, uv, IMPOSTOR_SHARPEN);
#else
    vec4 sampledTexColor = texture(u_mainTex, uv);
#endif
#ifdef ALPHA_CUT
    if (sampledTexColor.a < u_alphaCutoff) discard;
    sampledTexColor.a = 1.0;
#endif
    
    // We add a tiny offset (0.0001) to avoid pow(0, ...) undefined behavior in some older drivers
    vec3 linearTexColor = pow(sampledTexColor.rgb + 0.0001, vec3(2.2));
    vec3 linearMatColor = pow(u_matColor.rgb + 0.0001, vec3(2.2)); 
    
    vec4 baseColor = vec4(linearTexColor * linearMatColor, (u_matColor.a * sampledTexColor.a));
#ifdef INSTANCED_FULL
    baseColor *= vec4(pow(v_instanceColor.rgb + 0.0001, vec3(2.2)), v_instanceColor.a);
#endif
#ifdef INSTANCED
    baseColor.rgb *= 0.7 + 0.6 * v_tint;
#endif
#ifdef PROP
    baseColor.rgb *= v_prop.x * 2.0 * v_prop.y;
#endif
#if defined(GRASS_BLADES) && defined(PROP)
    // Its texture has the blades' colours; it comes out of the ground in the ground's.
    baseColor.rgb = mix(v_ground * v_prop.y, baseColor.rgb, smoothstep(0.0, 0.65, v_prop.z));
#elif defined(GRASS_BLADES)
    {
      // v_uv.x is the blade's number and the place across it: no two alike, some of them dry, a vein in the middle.
      float up = v_uv.y, own = rand(vec2(floor(v_uv.x) + 0.5, v_tint * 97.0)), across = abs(fract(v_uv.x) * 2.0 - 1.0);
      vec3 tip = pow(u_tipColor.rgb + 0.0001, vec3(2.2)) * (0.7 + 0.6 * v_tint);
      vec3 blade = mix(baseColor.rgb, tip, up * up * u_tipColor.a);
      blade *= mix(vec3(0.72, 0.8, 0.8), vec3(1.28, 1.16, 1.0), own);
      blade = mix(blade, vec3(0.34, 0.27, 0.1), step(1.0 - u_bladeDry, own) * 0.65);
      blade *= 0.9 + 0.2 * across;
      // It comes out of the ground in the ground's colour, in the shade of the others.
      baseColor.rgb = mix(v_ground, blade, smoothstep(0.0, 0.65, up)) * mix(1.0 - u_tipShade, 1.0, smoothstep(0.0, 0.6, up));
    }
#elif defined(GRASS)
    baseColor.rgb *= mix(1.0 - u_tipShade, 1.0, v_uv.y);
    {
      vec3 tip = pow(u_tipColor.rgb + 0.0001, vec3(2.2));
#ifdef INSTANCED
      tip *= 0.7 + 0.6 * v_tint;
#endif
      baseColor.rgb = mix(baseColor.rgb, tip, v_uv.y * v_uv.y * u_tipColor.a);
    }
#endif

    // Lighting calculation (math is now accurately happening in linear space)
    vec3 totalLitColorRGB = calculateTotalLitColor(baseColor.rgb, uv);

    // Linear and unclamped: lights may go above 1 (HDR); the pipeline's final
    // copy tone maps and gamma-encodes.
    vec4 finalColor = vec4(max(totalLitColorRGB, 0.0), baseColor.a);
    vec3 foggedRGB = finalColor.rgb;

    // Fog application (fog math also blends much better in linear space)
    if (u_fogEnabled == 1) {
        vec3 mainLightDir = u_lightCounts.x > 0 ? u_dirDirection[0].xyz : vec3(0.0);
        vec3 mainLightCol = u_lightCounts.x > 0 ? u_dirColor[0].rgb : vec3(0.0);
        
        foggedRGB = applyFog(
            finalColor.rgb, 
            v_fogOffset, 
            v_position, 
            u_cameraPosition, 
            u_lightCounts.x, 
            mainLightDir, 
            mainLightCol
        );
    }
  
    fragColor = vec4(max(foggedRGB, 0.0), finalColor.a);
}`,"assets/shaders/frag/default-unlit.frag":`#version 300 es

precision mediump float;
uniform vec4 u_matColor;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
uniform sampler2D u_mainTex;
uniform float u_id;
#ifdef ALPHA_CUT
// Texels with less alpha are not drawn; the rest are opaque.
uniform float u_alphaCutoff;
#endif

in vec2 v_uv;
in vec3 v_position;
#ifdef INSTANCED_FULL
in vec4 v_instanceColor;
#endif

out vec4 fragColor;


void main() {
  vec2 uv = v_uv * u_uvScale + u_uvOffset;
  vec4 texel = texture(u_mainTex, uv);
#ifdef ALPHA_CUT
  if (texel.a < u_alphaCutoff) discard;
  texel.a = 1.0;
#endif
  vec4 color = texel * u_matColor;
#ifdef INSTANCED_FULL
  color *= v_instanceColor;
#endif
  // Textures and colours are sRGB; the scene is drawn in linear colour and the
  // pipeline's final copy gamma-encodes it.
  fragColor = vec4(pow(color.rgb, vec3(2.2)), color.a);
}
`,"assets/shaders/frag/depth-only.frag":`#version 300 es
precision highp float;

#ifdef ALPHA_CUT
// Leaf cards: texels with less alpha than the cutoff cast no shadow.
uniform sampler2D u_mainTex;
uniform float u_alphaCutoff;
in vec2 v_uv;
#endif

void main() {
    // Only the depth is written (to the depth texture): no colour output.
#ifdef ALPHA_CUT
    if (texture(u_mainTex, v_uv).a < u_alphaCutoff) discard;
#endif
}
`,"assets/shaders/frag/screen-blit.frag":`#version 300 es
precision mediump float;
in vec2 v_uv;
uniform sampler2D u_screenTexture;
out vec4 fragColor;

void main() {
    // Sample the rendered scene texture
    vec4 texColor = texture(u_screenTexture, v_uv);
    fragColor = vec4(texColor.rgb, 1.0);
}`,"assets/shaders/frag/skybox.frag":`#version 300 es

// highp: the star and cloud hashes need 32-bit floats; mediump is 16-bit on phone GPUs
// and turns the stars into streaks. The hashes themselves avoid sin() (functions.frag).
precision highp float;

// SUN, MOON, CLOUDS and STARS are defined for the parts the sky has, and ATMOSPHERE
// when its colours come from the sun's place and not from the gradient, or PANORAMA when they
// are a picture's. CLOUD_VOLUME: the clouds of an atmosphere are CloudDome's (SkyboxShader).

uniform samplerCube u_mainTex;
uniform vec4 u_matColor;

uniform vec4 u_skyColor;
uniform vec4 u_horizonColor;
uniform vec4 u_groundColor;
uniform float u_exponent;

// Directions are sent with a length of 1.
uniform vec3 u_sunDirection;
uniform vec4 u_sunColor;

in vec3 v_viewDirection;
out vec4 fragColor;

@INCLUDE_UTIL_FUNC

// 0 under the horizon and 1 over it, with a soft line between.
float aboveHorizon(vec3 viewDir) {
    return smoothstep(-0.003, 0.003, viewDir.y);
}

// How much of the sun and the moon the clouds hide.
float blocked = 0.0;

@INCLUDE_SKY_NOISE_FUNC
#ifdef ATMOSPHERE
@INCLUDE_SKY_ATMOSPHERE_FUNC
#endif
#ifdef PANORAMA
@INCLUDE_SKY_PANORAMA_FUNC
#endif
#ifdef STARS
  #ifdef ATMOSPHERE
@INCLUDE_SKY_STAR_FIELD_FUNC
  #else
@INCLUDE_SKY_STARS_FUNC
  #endif
#endif
#ifdef CLOUDS
  #ifdef CLOUD_VOLUME
@INCLUDE_SKY_CLOUD_VOLUME_FUNC
  #elif defined(ATMOSPHERE)
@INCLUDE_SKY_CLOUD_LAYERS_FUNC
  #else
@INCLUDE_SKY_CLOUDS_FUNC
  #endif
#endif
#ifdef SUN
  #ifdef ATMOSPHERE
@INCLUDE_SKY_SUN_DISC_FUNC
  #else
@INCLUDE_SKY_SUN_FUNC
  #endif
#endif
#ifdef MOON
@INCLUDE_SKY_MOON_FUNC
#endif

void main() {
    vec3 viewDir = normalize(v_viewDirection);

#ifdef ATMOSPHERE
    vec3 color = atmosphereAt(viewDir);
#elif defined(PANORAMA)
    vec3 color = panoramaAt(viewDir);
#else
    // The gradient, tinted by the picture and the material's colour (sRGB to linear).
    vec3 picture = pow(texture(u_mainTex, viewDir).rgb + 0.0001, vec3(2.2)) * pow(u_matColor.rgb + 0.0001, vec3(2.2));
    vec3 end = viewDir.y > 0.0 ? u_skyColor.rgb : u_groundColor.rgb;
    vec3 color = mix(u_horizonColor.rgb, end, pow(abs(viewDir.y), u_exponent)) * picture;
#endif

    vec4 clouds = vec4(0.0);
    float hidden = 0.0;
#ifdef CLOUDS
    clouds = cloudsAt(viewDir);
    hidden = clouds.a * cloudOpacity();
#endif

#ifdef STARS
    bool open = max(hidden, blocked) < 0.95;
  #ifdef MOON
    open = open && fromMoon(viewDir) > moonRadius();
  #endif
    if (open) color = drawStars(color, viewDir);
#endif

    color = mix(color, clouds.rgb, hidden);

#ifdef SUN
    color += drawSun(viewDir) * (1.0 - blocked);
#endif
#ifdef MOON
    color = drawMoon(color, viewDir, clouds);
#endif

    // Linear out: the pipeline's final copy tone maps and gamma-encodes.
    fragColor = vec4(max(color, 0.0), 1.0);
}
`,"assets/shaders/frag/terrain.frag":`#version 300 es
precision highp float;
precision highp sampler2DArray;

// The terrain material (terrain/terrain-material.ts): up to 8 layers, each
// placed by rules on height and slope, then by the painted splat on top, and
// blended by the height of their textures. Keep the rules in step with
// TerrainLayers.autoWeights in terrain-rules.ts, which bakes them into the splat.

// The material's number of layers, set by TerrainShader: arrays and loops of
// that size, known when it is compiled, are unrolled and cost only what is used.
#ifndef LAYERS
#define LAYERS 8
#endif
#define MAX_LAYERS LAYERS

uniform int u_fogEnabled;

uniform highp sampler2DArray u_layerAlbedo;   // rgb colour, a height
uniform highp sampler2DArray u_layerNormal;   // rgb normal, a roughness
uniform sampler2D u_splat0;                   // painted weights of layers 0-3
uniform sampler2D u_splat1;                   // layers 4-7
uniform sampler2D u_biomeMap;                 // the biomes' weights over the chunk (corners on its corners)
uniform float u_biomeMapSize;                 // its texels a side
uniform vec4 u_layerBiome[MAX_LAYERS];        // per layer, 1 where each biome lets the rules place it

uniform vec4 u_layerTiling[MAX_LAYERS];   // metres per repeat, normal strength, roughness, auto (1/0)
uniform vec4 u_layerHeight[MAX_LAYERS];   // min, max, blend (m), noise (m)
uniform vec4 u_layerSlope[MAX_LAYERS];    // min, max, blend (degrees), depth of its relief (m)
uniform vec4 u_layerTint[MAX_LAYERS];     // rgb tint, 0
uniform float u_heightBlend;              // depth of the blend by texture height (0 = plain mix)
uniform float u_terrainBaseY;             // world height of the terrain's origin
uniform float u_macroVariation;           // large-scale brightness variation (0 to 1)
uniform vec4 u_brush;                     // the editing brush: world x, z, radius, shown (1/0)
uniform float u_detailDistance;           // beyond it (m) no normal maps, one noise octave
#ifndef CAVE
// The caves near this chunk (terrain/terrain-cave.ts, CaveShape.pack), in the
// terrain's space: the ground on the edge of a hole is cut where it is in their air, so
// a cave's mouth is round, not the cells' steps. Keep in step with
// CaveShape.distance there.
#define MAX_CAVE_SHAPES 16
#define CAVE_BLEND 0.35
uniform int u_caveCount;
uniform vec4 u_caveA[MAX_CAVE_SHAPES];     // one end of a capsule: x, y, z, radius
uniform vec4 u_caveB[MAX_CAVE_SHAPES];     // the other end
uniform float u_caveGroup[MAX_CAVE_SHAPES]; // the cave it belongs to
uniform vec2 u_caveNoise[MAX_CAVE_SHAPES];  // its cave's mouth bumps: how far (m), its seed
uniform vec4 u_caveFrame;                    // world to terrain space: the terrain's position, 1 / its scale
#define CAVE_MOUTH_SCALE 3.6
#define CAVE_SQUASH 1.35

// The same value noise as noise3 in terrain-cave.ts (integer hash, smooth steps).
float caveHash(int i, int j, int k, uint seed) {
    uint n = uint(i) * 374761393u + uint(j) * 668265263u + uint(k) * 1274126177u + seed * 2246822519u;
    n = (n ^ (n >> 13u)) * 1274126177u;
    return float((n ^ (n >> 16u)) & 0xffffu) / 32767.5 - 1.0;
}

float caveNoise(vec3 p, uint seed) {
    vec3 f0 = floor(p);
    ivec3 i = ivec3(f0);
    vec3 f = p - f0;
    vec3 u = f * f * (3.0 - 2.0 * f);
    float a = mix(caveHash(i.x, i.y, i.z, seed), caveHash(i.x + 1, i.y, i.z, seed), u.x);
    float b = mix(caveHash(i.x, i.y + 1, i.z, seed), caveHash(i.x + 1, i.y + 1, i.z, seed), u.x);
    float c = mix(caveHash(i.x, i.y, i.z + 1, seed), caveHash(i.x + 1, i.y, i.z + 1, seed), u.x);
    float e = mix(caveHash(i.x, i.y + 1, i.z + 1, seed), caveHash(i.x + 1, i.y + 1, i.z + 1, seed), u.x);
    return mix(mix(a, b, u.y), mix(c, e, u.y), u.z);
}

#define CAVE_FLOOR 0.6

// A capsule with its floor cut flat (CAVE_FLOOR of its radius below the axis).
float caveCapsule(vec3 p, vec4 a, vec4 b) {
    vec3 d = b.xyz - a.xyz, q = p - a.xyz;
    float len2 = dot(d, d);
    float t = len2 > 0.0 ? clamp(dot(q, d) / len2, 0.0, 1.0) : 0.0;
    float r = mix(a.w, b.w, t);
    vec3 across = q - d * t;
    across.y *= CAVE_SQUASH;
    return max(length(across) - r, a.y + d.y * t - CAVE_FLOOR * r - p.y);
}

float caveSmoothMin(float a, float b, float k) {
    if (k <= 0.0) return min(a, b);
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
}

// A cave's distance with its mouth bumps.
float caveWithBumps(float d, vec3 p, vec2 bumps) {
    if (bumps.x <= 0.0) return d;
    uint seed = uint(bumps.y);
    float n = caveNoise(p / CAVE_MOUTH_SCALE, seed + 13u) * 0.7 + caveNoise(p / (CAVE_MOUTH_SCALE * 0.4), seed + 29u) * 0.3;
    return d + n * bumps.x;
}

bool inCaveAir(vec3 p) {
    float d = 1e9;
    float group = -1.0;
    vec2 bumps = vec2(0.0);
    for (int i = 0; i < MAX_CAVE_SHAPES; i++) {
        if (i >= u_caveCount) break;
        if (u_caveGroup[i] != group) {
            if (caveWithBumps(d, p, bumps) < 0.0) return true;
            d = 1e9;
            group = u_caveGroup[i];
            bumps = u_caveNoise[i];
        }
        d = caveSmoothMin(d, caveCapsule(p, u_caveA[i], u_caveB[i]), min(u_caveA[i].w, u_caveB[i].w) * CAVE_BLEND);
    }
    return caveWithBumps(d, p, bumps) < 0.0;
}
#endif

#ifdef CAVE
// A cave's walls (terrain/terrain-cave.ts): v_uv.x is how far below the
// ground a point is. Near the mouth the rules go on, so it meets the ground;
// deeper the walls and roof are the wall layer and the floor the floor layer,
// darker the deeper they are.
uniform ivec2 u_caveLayers;               // wall layer, floor layer
uniform vec2 u_caveDark;                  // depth (m) at which it is darkest, how dark (0 to 1)
#endif

in vec2 v_uv;
in vec3 v_normal;
in vec3 v_position;
in vec3 v_tangent;
in vec3 v_bitangent;

out vec4 fragColor;

@INCLUDE_UTIL_FUNC
@INCLUDE_LIGHT_FUNC
@INCLUDE_FOG_FUNC
#ifdef PARALLAX
@INCLUDE_PARALLAX_FUNC
#endif

float band(float x, float lo, float hi, float blend) {
    float b = max(blend, 0.0001);
    return smoothstep(lo - b, lo + b, x) * (1.0 - smoothstep(hi - b, hi + b, x));
}

// How much layer i covers by its rules (layer 0 is the base: everywhere).
// The biomes there let it in by their weights (TerrainLayers.autoWeights does the same).
float ruleCover(int i, float height, float slope, float n, vec4 biome) {
    if (i == 0) return 1.0;
    if (u_layerTiling[i].w < 0.5) return 0.0;
    vec4 h = u_layerHeight[i];
    vec4 s = u_layerSlope[i];
    float hh = height + n * h.w;
    float ss = slope + n * h.w * 0.5;
    return band(hh, h.x, h.y, h.z) * band(ss, s.x, s.y, s.z) * min(dot(biome, u_layerBiome[i]), 1.0);
}

// How the place changes across the screen. Neighbouring pixels may have layers of other
// sizes in the same place of the list: what \`texture\` worked out from them would draw lines.
vec3 acrossX, acrossY;

// Where the ground is read, seen from above: the pixel's place, moved by the parallax.
vec2 groundAt;

vec4 layerTexel(highp sampler2DArray tex, int i, vec2 at, vec2 dx, vec2 dy, float scale) {
    return textureGrad(tex, vec3(at * scale, float(i)), dx * scale, dy * scale);
}

// Triplanar fades into the plain top view with \`tri\` (0 to 1).
vec4 sampleLayer(highp sampler2DArray tex, int i, vec3 p, vec3 blend, float tri) {
    float scale = 1.0 / max(u_layerTiling[i].x, 0.01);
    vec4 top = layerTexel(tex, i, groundAt, acrossX.xz, acrossY.xz, scale);
    if (tri <= 0.0) return top;
    vec4 sides = layerTexel(tex, i, p.zy, acrossX.zy, acrossY.zy, scale) * blend.x
               + top * blend.y
               + layerTexel(tex, i, p.xy, acrossX.xy, acrossY.xy, scale) * blend.z;
    return mix(top, sides, tri);
}

// What the layers that show add up to.
struct Ground {
    vec3 color;
    vec3 detail;   // their relief, flat on the ground
    vec3 sides;    // the relief of steep ground, seen from its sides, in the world
    float rough;
};

// Adds a layer, \`share\` (0 to 1) of the ground.
void addLayer(inout Ground ground, int i, vec3 albedo, float share, float near, float flank, vec3 blend) {
    vec4 own = u_layerTiling[i];
    float scale = 1.0 / max(own.x, 0.01);
    // Far away, the normal map's smallest mip (one texel, its average: about
    // flat, its mean roughness), which every pixel shares in the cache.
    vec4 nm = near < 1.0 ? textureLod(u_layerNormal, vec3(0.5, 0.5, float(i)), 16.0) : vec4(0.0);
    if (near > 0.0) nm = mix(nm, layerTexel(u_layerNormal, i, groundAt, acrossX.xz, acrossY.xz, scale), near);
    ground.color += pow(albedo + 0.0001, vec3(2.2)) * u_layerTint[i].rgb * share;
    ground.detail += vec3((nm.rg * 2.0 - 1.0) * own.y, nm.b * 2.0 - 1.0) * share;
    if (flank > 0.0) {
        vec2 a = layerTexel(u_layerNormal, i, v_position.zy, acrossX.zy, acrossY.zy, scale).rg * 2.0 - 1.0;
        vec2 c = layerTexel(u_layerNormal, i, v_position.xy, acrossX.xy, acrossY.xy, scale).rg * 2.0 - 1.0;
        vec2 d = nm.rg * 2.0 - 1.0;
        ground.sides += (vec3(0.0, a.y, a.x) * blend.x + vec3(d.x, 0.0, d.y) * blend.y + vec3(c.x, c.y, 0.0) * blend.z) * own.y * share;
    }
    ground.rough += nm.a * own.z * share;
}

void main() {
#ifdef CAVE_CUT
    // Only chunks with caves near them have this: a discard anywhere in a
    // program turns off the GPU's early depth test, so the ground hidden
    // behind other ground would be shaded in full.
    if (u_caveCount > 0 && inCaveAir((v_position - u_caveFrame.xyz) * u_caveFrame.w)) discard;
#endif
    acrossX = dFdx(v_position);
    acrossY = dFdy(v_position);
    groundAt = v_position.xz;
    vec3 geo = normalize(v_normal);
    float slope = degrees(acos(clamp(geo.y, 0.0, 1.0)));
    float height = v_position.y - u_terrainBaseY;
    // Near the camera the full detail; it fades out towards u_detailDistance,
    // and beyond the ground costs much less (too far for the detail to show).
    float near = 1.0 - smoothstep(u_detailDistance * 0.7, u_detailDistance, distance(v_position, u_cameraPosition));
#ifdef CAVE
    near = 1.0;
#endif
    // One noise for every rule, so the borders of the layers wander a little
    // (the fine octave only near; 0.5 is its mean).
    float fine = near > 0.0 ? mix(0.5, noise3D(v_position * 0.31), near) : 0.5;
    float n = noise3D(v_position * 0.09) * 0.65 + fine * 0.35 - 0.5;

    // 1. The painting: its weights sum to how much of the rules it covers.
    vec4 s0 = texture(u_splat0, v_uv);
    vec4 s1 = texture(u_splat1, v_uv);
    float ruled = 1.0 - clamp(s0.r + s0.g + s0.b + s0.a + s1.r + s1.g + s1.b + s1.a, 0.0, 1.0);

    // 2. The rules: each layer covers those before it, where the biomes let it, so from the
    // last one down each gets what those over it leave. Only the strongest few are kept:
    // the others would hardly show, and every one that is read costs up to seven texels.
    vec4 biome = texture(u_biomeMap, (v_uv * (u_biomeMapSize - 1.0) + 0.5) / u_biomeMapSize);
#ifdef CAVE
    float under = smoothstep(0.5, 2.5, v_uv.x);
    float floorCover = smoothstep(0.5, 0.8, geo.y + n * 0.3);
    ivec2 caveLayers = min(u_caveLayers, ivec2(MAX_LAYERS - 1));
#endif
    ivec3 layer = ivec3(0);   // the strongest first
    vec3 weight = vec3(0.0);
    float left = 1.0;
    for (int i = MAX_LAYERS - 1; i >= 0; i--) {
        float c = ruleCover(i, height, slope, n, biome), w = c * left;
        left *= 1.0 - c;
#ifdef CAVE
        w *= 1.0 - under;
        if (i == caveLayers.x) w += under * (1.0 - floorCover);
        if (i == caveLayers.y) w += under * floorCover;
#endif
        w = w * ruled + (i < 4 ? s0[i & 3] : s1[i & 3]);
        if (w > weight.x) { weight = vec3(w, weight.xy); layer = ivec3(i, layer.xy); }
        else if (w > weight.y) { weight.yz = vec2(w, weight.y); layer.yz = ivec2(i, layer.y); }
        else if (w > weight.z) { weight.z = w; layer.z = i; }
    }

    // 3. Sample the layers that show, blended by their texture heights.
    // Steep ground takes them from its sides, at any distance: from above they are drawn out into streaks.
    float tri = 0.0;
#ifdef TRIPLANAR
    tri = 1.0 - smoothstep(0.66, 0.76, geo.y);
#endif
#ifdef CAVE
    tri = geo.y < 0.7 ? 1.0 : 0.0;
#endif
    float flank = tri * near;   // their relief shows only near
    vec3 tb = pow(abs(geo), vec3(4.0));
    tb /= max(tb.x + tb.y + tb.z, 0.0001);

#ifdef PARALLAX
    {
        // By the heights of the strongest layer; none where another is about as strong, so its edge does not jump.
        vec3 view = v_position - u_cameraPosition;
        float away = length(view), depth = parallaxDepth(u_layerSlope[layer.x].w, away, weight.x - weight.y, smoothstep(0.7, 0.85, geo.y));
        float scale = 1.0 / max(u_layerTiling[layer.x].x, 0.01);
        if (depth > 0.0005) groundAt += parallaxShift(u_layerAlbedo, float(layer.x), v_position.xz, view / away, geo, depth, scale, acrossX.xz, acrossY.xz);
    }
#endif

    // A texel adds at most u_heightBlend to its layer's score, so a layer this
    // far under the strongest can never reach the blend: it is not sampled.
    float least = max(u_heightBlend > 0.0 ? weight.x - 2.0 * u_heightBlend - 0.12 : 0.0, 0.004);
    vec4 albedo0 = sampleLayer(u_layerAlbedo, layer.x, v_position, tb, tri), albedo1 = vec4(0.0), albedo2 = vec4(0.0);
    vec3 score = vec3(weight.x + albedo0.a * u_heightBlend, -1.0, -1.0);
    if (weight.y > least) {
        albedo1 = sampleLayer(u_layerAlbedo, layer.y, v_position, tb, tri);
        score.y = weight.y + albedo1.a * u_heightBlend;
    }
    if (weight.z > least) {
        albedo2 = sampleLayer(u_layerAlbedo, layer.z, v_position, tb, tri);
        score.z = weight.z + albedo2.a * u_heightBlend;
    }
    // Layers within the blend depth of the strongest show, the higher texels first.
    float floorScore = max(score.x, max(score.y, score.z)) - max(u_heightBlend, 0.0001) - 0.12;
    vec3 share = max(u_heightBlend > 0.0 ? score - floorScore : weight, 0.0) * step(0.0, score);
    share /= max(share.x + share.y + share.z, 0.0001);

    Ground ground = Ground(vec3(0.0), vec3(0.0), vec3(0.0), 0.0);
    if (share.x > 0.0) addLayer(ground, layer.x, albedo0.rgb, share.x, near, flank, tb);
    if (share.y > 0.0) addLayer(ground, layer.y, albedo1.rgb, share.y, near, flank, tb);
    if (share.z > 0.0) addLayer(ground, layer.z, albedo2.rgb, share.z, near, flank, tb);
    vec3 color = ground.color, detail = ground.detail;
    float rough = ground.rough;

    // Large patches a little lighter or darker, against visible tiling.
    color *= 1.0 + (noise3D(v_position * 0.012) - 0.5) * u_macroVariation;

    // The normal map is laid flat on the ground (u along x, v along z), so it
    // is turned onto the surface; on steep sides it is seen from them (triplanar).
    vec3 t = normalize(vec3(1.0, 0.0, 0.0) - geo * geo.x);
    vec3 bt = normalize(cross(t, geo));
    vec3 normal = normalize(mat3(t, bt, geo) * detail);
    normal = normalize(mix(geo, normal, clamp(geo.y * 1.4, 0.0, 1.0)));
    if (flank > 0.0) normal = normalize(mix(normal, normalize(geo + ground.sides * 1.3), flank));

    vec3 lit = calculateLitColorWithNormal(color, normal, 0.04 * (1.0 - rough), rough, 1.0, vec3(0.0));
#ifdef CAVE
    // Deeper, less of the sky's light (ambient and sun) reaches; lights
    // carried in (points, spots) light it all the same.
    {
        vec3 caveView = normalize(u_cameraPosition - v_position);
        float caveRough = clamp(rough * rough, 0.001, 0.999);
        float caveShine = 2.0 / caveRough - 2.0;
        vec3 carried = vec3(0.0);
        for (int i = 0; i < u_lightCounts.y; ++i) carried += applyPointLight(i, color, caveView, normal, caveShine, 0.04 * (1.0 - rough));
        for (int i = 0; i < u_lightCounts.z; ++i) carried += applySpotLight(i, color, caveView, normal, caveShine, 0.04 * (1.0 - rough));
        float dark = u_caveDark.y * smoothstep(0.0, max(u_caveDark.x, 0.01), v_uv.x);
        lit = (lit - carried) * (1.0 - dark) + carried;
    }
#endif

    vec3 fogged = lit;
    if (u_fogEnabled == 1) {
        vec3 mainLightDir = u_lightCounts.x > 0 ? u_dirDirection[0].xyz : vec3(0.0);
        vec3 mainLightCol = u_lightCounts.x > 0 ? u_dirColor[0].rgb : vec3(0.0);
        fogged = applyFog(lit, v_fogOffset, v_position, u_cameraPosition, u_lightCounts.x, mainLightDir, mainLightCol);
    }
    // The brush: a ring and a dot where it would act.
    if (u_brush.w > 0.5) {
        float d = distance(v_position.xz, u_brush.xy);
        float width = max(u_brush.z * 0.035, 0.12);
        float ring = 1.0 - smoothstep(width * 0.5, width, abs(d - u_brush.z));
        float centre = 1.0 - smoothstep(width * 0.6, width, d);
        fogged = mix(fogged, vec3(1.0, 0.82, 0.25), max(ring, centre) * 0.9);
        fogged = mix(fogged, fogged * 1.15 + vec3(0.03), step(d, u_brush.z) * 0.35);
    }
    fragColor = vec4(max(fogged, 0.0), 1.0);
}
`,"assets/shaders/functions/fog.frag":`uniform vec3 u_FogColor;
uniform float u_FogDensity;
uniform int u_fogType; 
uniform float u_FogHeightFalloff; 
uniform float u_FogBaseHeight;    
in float v_fogOffset;
// The sky the fog takes its colour from (FogSkies), when u_fogSun.w is 1.
#ifndef SKY_PICTURES
#define SKY_PICTURES
uniform highp sampler2DArray u_fogSky;
#endif
uniform vec4 u_fogSun;
uniform vec3 u_fogAirTint;
uniform vec3 u_fogNight;

@INCLUDE_SKY_AIR_FUNC


float calculateLinearFogFactor(float distance, float fogStart, float fogEnd) {
    float fogFactor = (distance - fogStart) / (fogEnd - fogStart);
    return clamp(fogFactor, 0.0, 1.0);
}

float calculateExponentialFogFactor(float distance, float fogDensity) {
    float fogFactor = 1.0 - exp(-distance * fogDensity);
    return clamp(fogFactor, 0.0, 1.0);
}

float calculateExponentialSquaredFogFactor(float distance, float fogDensity) {
    float fogFactor = 1.0 - exp(-pow(distance * fogDensity, 2.0));
    return clamp(fogFactor, 0.0, 1.0);
}

vec3 applyLinearFog(vec3 originalColor, vec3 fogColor, float distance, float fogStart, float fogEnd) {
    float fogFactor = calculateLinearFogFactor(distance, fogStart, fogEnd);
    return mix(originalColor, fogColor, fogFactor);
}

vec3 applyExponentialFog(vec3 originalColor, vec3 fogColor, float distance, float fogDensity) {
    float fogFactor = calculateExponentialFogFactor(distance, fogDensity);
    return mix(originalColor, fogColor, fogFactor);
}

vec3 applyExponentialSquaredFog(vec3 originalColor, vec3 fogColor, float distance, float fogDensity) {
    float fogFactor = calculateExponentialSquaredFogFactor(distance, fogDensity);
    return mix(originalColor, fogColor, fogFactor);
}

// The fog over a pixel at fragPos (world space) seen from camPos; fogOffset is
// added to its distance from the camera.
vec3 applyFog(vec3 originalColor, float fogOffset, vec3 fragPos, vec3 camPos, int numLights, vec3 lightDir, vec3 lightColor) {
    vec3 effectiveFogColor = u_FogColor;
    float distance = length(fragPos - camPos) + fogOffset;

    if (u_fogSun.w > 0.5) {
        // Under the horizon it is the colour just over it, where the ground ends. The sun's glow is in it already:
        // around the sun, by where one really looks, or it would run down the ground below it as on polished floor.
        vec3 way = fragPos - camPos;
        vec3 look = normalize(way);
        float level = look.y < 0.0 ? length(look.xz) : 1.0;
        way.y = max(way.y, 0.001 * length(way.xz) + 1e-4);
        effectiveFogColor = airLightFacing(u_fogSky, normalize(way), u_fogSun.xyz, dot(look, u_fogSun.xyz), level, u_fogAirTint, u_fogNight);
    } else if (numLights > 0) {
        vec3 viewDir = normalize(fragPos - camPos);
        vec3 lDir = normalize(-lightDir);
        
        float sunInscatter = max(0.0, dot(viewDir, lDir));
        sunInscatter = pow(sunInscatter, 8.0);
        
        effectiveFogColor += lightColor * sunInscatter;
    }

    float heightDelta = max(0.0, fragPos.y - u_FogBaseHeight);
    float heightDensityFactor = exp(-heightDelta * u_FogHeightFalloff);
    float effectiveDensity = u_FogDensity * heightDensityFactor;

    if (u_fogType == 2) {
        return applyExponentialSquaredFog(originalColor, effectiveFogColor, distance, effectiveDensity);
    } else if (u_fogType == 0) {
        return applyLinearFog(originalColor, effectiveFogColor, distance, 1.0 / (effectiveDensity + 0.001), 2.0 / (effectiveDensity + 0.001)); 
    } else {
        return applyExponentialFog(originalColor, effectiveFogColor, distance, effectiveDensity);
    }
}`,"assets/shaders/functions/functions.frag":`
// Hashes without sin() (Dave Hoskins, "Hash without Sine"). The classic
// fract(sin(x) * 43758.5) needs an exact sin() of large arguments: phone GPUs
// (Mali, Adreno) reduce the range with little precision, and the noise turns
// into bands and hard straight lines (the clouds near the horizon, where the
// coordinates are large). These only use fract() and products.
float rand(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float hash3D(vec3 p) {
    vec3 p3 = fract(p * 0.1031);
    p3 += dot(p3, p3.zyx + 31.32);
    return fract((p3.x + p3.y) * p3.z);
}

float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    
    vec3 u = f * f * (3.0 - 2.0 * f);

    return mix(mix(mix(hash3D(i + vec3(0.0, 0.0, 0.0)), hash3D(i + vec3(1.0, 0.0, 0.0)), u.x),
                   mix(hash3D(i + vec3(0.0, 1.0, 0.0)), hash3D(i + vec3(1.0, 1.0, 0.0)), u.x), u.y),
               mix(mix(hash3D(i + vec3(0.0, 0.0, 1.0)), hash3D(i + vec3(1.0, 0.0, 1.0)), u.x),
                   mix(hash3D(i + vec3(0.0, 1.0, 1.0)), hash3D(i + vec3(1.0, 1.0, 1.0)), u.x), u.y), u.z);
}

`,"assets/shaders/functions/light.frag":`@INCLUDE_LIGHTS_BLOCK

uniform float u_specularStrength;
uniform float u_roughness;
uniform vec3 u_cameraPosition;
uniform float u_normalMapStrength;

@INCLUDE_SHADOWS_BLOCK
uniform int u_receiveShadows;

uniform sampler2D u_normalMap;
uniform sampler2D u_specularMap;
uniform sampler2D u_roughnessMap;
uniform int u_metallicRoughnessPacked;
uniform sampler2D u_aoMap;
uniform sampler2D u_emissiveMap;
uniform vec3 u_emissiveColor;      // linear, times its strength
uniform float u_emissiveStrength;   // of the map

// Face of a point light's cube for a direction from the light: +X -X +Y -Y +Z -Z
// (same rule as ShadowMatrices.cubeFaceFor in shadow-matrices.ts).
int cubeFace(vec3 v) {
    vec3 a = abs(v);
    if (a.x >= a.y && a.x >= a.z) return v.x > 0.0 ? 0 : 1;
    if (a.y >= a.z) return v.y > 0.0 ? 2 : 3;
    return v.z > 0.0 ? 4 : 5;
}

// Where the taps of soft shadows are. The first five are one in the middle and four far apart.
const vec2 SHADOW_DISK[16] = vec2[](
    vec2(0.14383161, -0.14100790), vec2(-0.94201624, -0.39906216),
    vec2(0.94558609, -0.76890725), vec2(0.97484398, 0.75648379),
    vec2(-0.24188840, 0.99706507), vec2(-0.09418410, -0.92938870),
    vec2(0.34495938, 0.29387760), vec2(-0.91588581, 0.45778432),
    vec2(-0.81544232, -0.87912464), vec2(-0.38277543, 0.27676845),
    vec2(0.44323325, -0.97511554), vec2(0.53742981, -0.47373420),
    vec2(-0.26496911, -0.41893023), vec2(0.79197514, 0.19090188),
    vec2(-0.81409555, 0.14304622), vec2(0.19984126, 0.78641367)
);

// PCF inside one atlas tile: 1 tap (hard), 4 taps on a grid, or 16 rotated
// Poisson taps, fewer where the first agree; each tap is a hardware 2x2 comparison. Returns 1 lit, 0 shadowed.
float sampleShadowView(int view, vec3 position, float depthBias) {
    vec4 clip = u_shadowMatrix[view] * vec4(position, 1.0);
    if (clip.w <= 0.0) return 1.0;
    vec3 p = clip.xyz / clip.w * 0.5 + 0.5;
    if (p.z > 1.0 || p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return 1.0;

    vec4 rect = u_shadowRect[view];
    float texel = u_shadowAtlas.x;
    // Stay a texel and a half inside the tile so no tap reads the neighbour.
    vec2 lo = rect.xy + vec2(texel * 1.5);
    vec2 hi = rect.xy + rect.zw - vec2(texel * 1.5);
    vec2 uv = rect.xy + p.xy * rect.zw;
    float ref = p.z - depthBias;

    int taps = int(u_shadowAtlas.y + 0.5);
    if (taps <= 1) return texture(u_shadowAtlasMap, vec3(clamp(uv, lo, hi), ref));
    if (taps <= 4) {
        float sum = 0.0;
        sum += texture(u_shadowAtlasMap, vec3(clamp(uv + vec2(-0.5, -0.5) * texel * 2.0, lo, hi), ref));
        sum += texture(u_shadowAtlasMap, vec3(clamp(uv + vec2( 0.5, -0.5) * texel * 2.0, lo, hi), ref));
        sum += texture(u_shadowAtlasMap, vec3(clamp(uv + vec2(-0.5,  0.5) * texel * 2.0, lo, hi), ref));
        sum += texture(u_shadowAtlasMap, vec3(clamp(uv + vec2( 0.5,  0.5) * texel * 2.0, lo, hi), ref));
        return sum * 0.25;
    }
#ifdef GRASS_BLADES
    // A blade is thinner than the blur, and many are drawn over each other: one filtered read.
    return texture(u_shadowAtlasMap, vec3(clamp(uv, lo, hi), ref));
#endif
    float radius = texel * 2.5;

    float angle = rand(p.xy) * 6.283185;
    float c = cos(angle);
    float s = sin(angle);
    mat2 turn = mat2(c, s, -s, c) * radius;
    float lit = 0.0;
    for (int i = 0; i < 5; i++) lit += texture(u_shadowAtlasMap, vec3(clamp(uv + turn * SHADOW_DISK[i], lo, hi), ref));
    // Well in the light or in the shade, as most places are: only the edges need the others.
    if (lit <= 0.0 || lit >= 5.0) return lit / 5.0;
    for (int i = 5; i < 16; i++) lit += texture(u_shadowAtlasMap, vec3(clamp(uv + turn * SHADOW_DISK[i], lo, hi), ref));
    return lit / 16.0;
}

// How much of the sun's shadow is left here: 1 near the camera, 0 at the edges
// of its map. The map follows the camera in steps (ShadowMatrices.directional);
// this goes by the camera itself and ends before the map does on any step, so no
// strip of shadows appears or goes when it moves.
float sunShadowFade(int view) {
    vec3 away = mat3(u_shadowMatrix[view]) * (v_position - u_cameraPosition);
    // The map reaches 1 to each side, 4/3 away from the light and 2/3 towards it.
    float along = away.z > 0.0 ? away.z * 0.75 : away.z * -1.5;
    return 1.0 - smoothstep(0.82, 0.95, max(max(abs(away.x), abs(away.y)), along));
}

// Light reaching a point from shadow slot \`slotF\` (-1: no shadow).
// lightPos (unused for directional lights) gives the distance for a
// perspective view's texel size and picks a point light's cube face.
float shadowFactor(float slotF, vec3 normal, vec3 toLight, vec3 lightPos, bool isPoint) {
    int slot = int(slotF);
    if (slot < 0 || u_receiveShadows == 0 || u_shadowAtlas.z < 0.5) return 1.0;
    vec4 prm = u_shadowParams[slot];
    vec4 extra = u_shadowExtra[slot];
    float strength = extra.x;
    if (prm.y < 0.5) {
        strength *= sunShadowFade(int(prm.w));
        if (strength <= 0.0) return 1.0;
    }
    // World size of a shadow-map texel here: the biases are in texels, so they
    // stay just big enough against acne and the shadow keeps touching its object.
    float texel = prm.y > 0.5 ? prm.x * length(v_position - lightPos) : prm.x;
    float ndotl = clamp(dot(normal, toLight), 0.0, 1.0);
    // The normal offset is for grazing angles, where acne appears first.
    float sinAngle = sqrt(1.0 - ndotl * ndotl);
    vec3 position = v_position + normal * (extra.z * texel * sinAngle) + toLight * (extra.y * texel);
    int view = int(prm.w) + (isPoint ? cubeFace(v_position - lightPos) : 0);
    float lit = sampleShadowView(view, position, 0.0);
    return mix(1.0, lit, strength);
}

#ifdef PROP_NORMAL
// Baked props carry no tangents: the frame comes from how the position and the
// uv change across the screen. Their images are stored first row at v = 0, so
// "up" in the normal map (green) is towards smaller v.
vec3 propNormal(vec3 n, vec2 uv) {
    vec3 m = texture(u_normalMap, uv).rgb * 2.0 - 1.0;
    vec3 dp1 = dFdx(v_position), dp2 = dFdy(v_position);
    vec2 duv1 = dFdx(uv), duv2 = dFdy(uv);
    vec3 p2 = cross(dp2, n), p1 = cross(n, dp1);
    vec3 t = p2 * duv1.x + p1 * duv2.x;
    vec3 b = p2 * duv1.y + p1 * duv2.y;
    float l = max(dot(t, t), dot(b, b));
    if (l <= 0.0) return n;
    // The frame turns round when the normal points away from the camera (backs of leaves).
    float k = inversesqrt(l) * (dot(dp1, p2) < 0.0 ? -1.0 : 1.0);
    return normalize(t * (k * m.x) - b * (k * m.y) + n * m.z);
}
#endif

#ifdef IMPOSTOR
// Mip levels finer than the planes' slant asks for: it would blur the leaves away.
#define IMPOSTOR_SHARPEN -1.0
flat in mat3 v_impostor;

// The normal the photographed prop had there. Where a texel holds leaves turned
// every way it is shorter than 1, and lit less, as they are together. From
// behind, the photograph shows the far side: its normals are mirrored through
// the plane to face the viewer.
vec3 impostorNormal(vec3 plane, vec2 uv) {
    vec3 n = v_impostor * (texture(u_normalMap, uv, IMPOSTOR_SHARPEN).rgb * 2.0 - 1.0);
    return dot(plane, v_position - u_cameraPosition) > 0.0 ? reflect(n, plane) : n;
}
#endif

#ifdef ROUND_LIGHT
in vec3 v_round;

// The normal of a ball around the crown, whatever way its leaves are turned.
// Below the centre it points outwards, not down: the trunk and the underside
// are lit as the rest.
vec3 roundNormal(vec3 plane) {
    vec3 n = vec3(v_round.x, max(v_round.y, 0.0), v_round.z);
#ifdef IMPOSTOR
    // A plane cuts through the ball: what is seen is the ball's near side.
    float bulge = sqrt(max(1.0 - dot(v_round, v_round), 0.0));
    n += plane * (dot(plane, v_position - u_cameraPosition) > 0.0 ? -bulge : bulge);
#endif
    return length(n) > 0.0001 ? normalize(n) : vec3(0.0, 1.0, 0.0);
}
#endif

vec3 getFinalNormal(vec2 uv) {
    vec3 n = normalize(v_normal);
#ifdef ROUND_LIGHT
    return roundNormal(n);
#endif
#ifdef IMPOSTOR
    return impostorNormal(n, uv);
#endif
#ifdef PROP_NORMAL
    return propNormal(n, uv);
#endif
    
    if (u_normalMapStrength > 0.0) {
        if (length(v_tangent) > 0.0001 && length(v_bitangent) > 0.0001) {
            vec3 normalFromMap = texture(u_normalMap, uv).rgb * 2.0 - 1.0;
            mat3 tbnMatrix = mat3(normalize(v_tangent), normalize(v_bitangent), n);
            vec3 perturbedNormal = tbnMatrix * normalFromMap;
            return normalize(mix(n, normalize(perturbedNormal), u_normalMapStrength));
        }
    }
    return n;
}

vec2 calculateBlinnPhong(vec3 lightDir, vec3 viewDir, vec3 normal, float shininess, float specStrength) {
    float diffuseIntensity = max(dot(normal, lightDir), 0.0);
    float specularIntensity = 0.0;
    
    if (diffuseIntensity > 0.0) {
        vec3 halfVecSum = lightDir + viewDir;
        vec3 halfVec = length(halfVecSum) > 0.0001 ? normalize(halfVecSum) : normal;
        specularIntensity = pow(max(0.0, dot(normal, halfVec)), shininess) * specStrength;
    }
    return vec2(diffuseIntensity, specularIntensity);
}

@INCLUDE_SKY_CLOUD_SHADOW_FUNC

// How far up its blade a pixel is.
#if defined(GRASS_BLADES) && defined(PROP)
#define BLADE_UP v_prop.z
#elif defined(GRASS_BLADES)
#define BLADE_UP v_uv.y
#endif

// Leaves let light through: it goes on round to their far side.
#if defined(ALPHA_CUT) && (defined(PROP) || defined(IMPOSTOR))
const float LEAF_WRAP = 0.5;
float leafLight(float facing) {
    return max((facing + LEAF_WRAP) / (1.0 + LEAF_WRAP), 0.0);
}
#endif

vec3 applyDirectionalLight(int index, vec3 baseColor, vec3 viewDir, vec3 normal, float shininess, float specStrength) {
    vec3 lightDir = normalize(-u_dirDirection[index].xyz);
    vec2 intensities = calculateBlinnPhong(lightDir, viewDir, normal, shininess, specStrength);
#if defined(ALPHA_CUT) && (defined(PROP) || defined(IMPOSTOR))
    intensities.x = leafLight(dot(normal, lightDir));
#endif
#ifdef GRASS_BLADES
    // Against the light the blades glow, more towards the tip.
    intensities.x += pow(max(dot(viewDir, -lightDir), 0.0), 4.0) * 0.9 * BLADE_UP;
#endif
    
    if (intensities.x <= 0.0) return vec3(0.0);

    float shadow = shadowFactor(u_dirColor[index].w, normal, lightDir, vec3(0.0), false) * cloudShadowAt(v_position, lightDir);

    vec3 diffuse = baseColor * intensities.x;
    vec3 specular = vec3(1.0) * intensities.y;
    return (diffuse + specular) * u_dirColor[index].rgb * shadow;
}

// Smooth cut-off at the light's range (Frostbite / UE4 windowing): 1 near the
// light, 0 at the range, so a light only colours what is inside its range.
float rangeWindow(float distance, float range) {
    if (range <= 0.0) return 1.0;
    float r = distance / range;
    float w = clamp(1.0 - r * r * r * r, 0.0, 1.0);
    return w * w;
}

// Most lamps are far from most pixels: those cost no more than this.
bool outOfRange(vec3 lightVec, float range) {
    return range > 0.0 && dot(lightVec, lightVec) >= range * range;
}

vec3 applyPointLight(int index, vec3 baseColor, vec3 viewDir, vec3 normal, float shininess, float specStrength) {
    vec3 lightVec = u_pointPosition[index].xyz - v_position;
    if (outOfRange(lightVec, u_pointPosition[index].w)) return vec3(0.0);
    vec3 lightDir = normalize(lightVec);

    vec2 intensities = calculateBlinnPhong(lightDir, viewDir, normal, shininess, specStrength);
    if (intensities.x <= 0.0) return vec3(0.0);

    float distance = length(lightVec);
    float attenuation = 1.0 / (u_pointAtten[index].x +
                               u_pointAtten[index].y * distance +
                               u_pointAtten[index].z * (distance * distance));
    attenuation *= rangeWindow(distance, u_pointPosition[index].w);

    vec3 diffuse = baseColor * intensities.x;
    vec3 specular = vec3(1.0) * intensities.y;
    float shadow = shadowFactor(u_pointColor[index].w, normal, lightDir, u_pointPosition[index].xyz, true);

    return (diffuse + specular) * u_pointColor[index].rgb * attenuation * shadow;
}

vec3 applySpotLight(int index, vec3 baseColor, vec3 viewDir, vec3 normal, float shininess, float specStrength) {
    vec3 lightVec = u_spotPosition[index].xyz - v_position;
    if (outOfRange(lightVec, u_spotPosition[index].w)) return vec3(0.0);
    vec3 lightDir = normalize(lightVec);

    vec2 intensities = calculateBlinnPhong(lightDir, viewDir, normal, shininess, specStrength);
    if (intensities.x <= 0.0) return vec3(0.0);

    float angleCos = dot(lightDir, -u_spotDirection[index].xyz);
    float coneFactor = smoothstep(u_spotCone[index].y, u_spotCone[index].x, angleCos);
    
    if (coneFactor <= 0.0) return vec3(0.0);

    float distance = length(lightVec);
    float attenuation = 1.0 / (u_spotAtten[index].x +
                               u_spotAtten[index].y * distance +
                               u_spotAtten[index].z * (distance * distance));
    attenuation *= rangeWindow(distance, u_spotPosition[index].w);
    
    vec3 diffuse = baseColor * intensities.x;
    vec3 specular = vec3(1.0) * intensities.y;
    float shadow = shadowFactor(u_spotColor[index].w, normal, lightDir, u_spotPosition[index].xyz, false);

    return (diffuse + specular) * u_spotColor[index].rgb * attenuation * coneFactor * shadow;
}

// Light reaching a surface of colour \`baseColor\` with normal \`normal\`, from
// the ambient light and every light of the frame (with their shadows).
vec3 calculateLitColorWithNormal(vec3 baseColor, vec3 finalNormal, float finalSpecularStrength, float finalRoughness, float ao, vec3 emissive) {
    vec3 cameraDelta = u_cameraPosition - v_position;
    vec3 viewDir = length(cameraDelta) > 0.0001 ? normalize(cameraDelta) : vec3(0.0, 0.0, 1.0);

    float clampedRoughness = clamp(finalRoughness * finalRoughness, 0.001, 0.999);
    float shininess = (2.0 / clampedRoughness) - 2.0;

    vec3 ambient = ambientAt(finalNormal);
#ifdef REFLECTIONS
    ambient = probeAmbient(ambient, v_position, finalNormal);
#endif
    vec3 totalLitColorRGB = (ambient * baseColor * ao) + emissive;

    for (int i = 0; i < u_lightCounts.x; ++i) {
        totalLitColorRGB += applyDirectionalLight(i, baseColor, viewDir, finalNormal, shininess, finalSpecularStrength);
    }

    for (int i = 0; i < u_lightCounts.y; ++i) {
        totalLitColorRGB += applyPointLight(i, baseColor, viewDir, finalNormal, shininess, finalSpecularStrength);
    }

    for (int i = 0; i < u_lightCounts.z; ++i) {
        totalLitColorRGB += applySpotLight(i, baseColor, viewDir, finalNormal, shininess, finalSpecularStrength);
    }

    return totalLitColorRGB;
}

// What a surface is at this pixel, before the lights: the lit shader fills it
// from the material's maps (defaultSurface), a shader graph from its nodes.
struct Surface {
    vec3 baseColor;    // linear colour
    float alpha;
    vec3 normal;       // world space, normalised
    float specular;    // specular strength (faded on rough surfaces when lit)
    float roughness;
    float metallic;
    float reflection;  // 0 to 1, used with the REFLECTIONS define
    float ao;
    vec3 emissive;     // linear, added to the light
};

// The material's surface: its maps scaled by its values.
Surface defaultSurface(vec3 baseColor, vec2 uv) {
    Surface s;
    s.baseColor = baseColor;
    s.alpha = 1.0;
    s.normal = getFinalNormal(uv);
    vec3 rmSample = texture(u_roughnessMap, uv).rgb;
    s.roughness = (u_metallicRoughnessPacked == 1 ? rmSample.g : rmSample.r) * u_roughness;
    s.specular = texture(u_specularMap, uv).r * u_specularStrength;
    s.ao = texture(u_aoMap, uv).r;
    s.emissive = texture(u_emissiveMap, uv).rgb * u_emissiveStrength + u_emissiveColor;
    float metallicMask = u_metallicRoughnessPacked == 1 ? rmSample.b : 1.0;
#ifdef REFLECTIONS
    s.reflection = u_reflection;
    s.metallic = u_metallic * metallicMask;
#else
    s.reflection = 0.0;
    s.metallic = 0.0;
#endif
    return s;
}

// Light leaving a surface towards the camera: ambient, every light of the
// frame with its shadows, emission and (with REFLECTIONS) what it reflects.
vec3 shadeSurface(Surface s) {
    vec3 baseColor = s.baseColor;
    vec3 finalNormal = s.normal;
    float finalRoughness = s.roughness;

    // Fade out specular intensity completely on rough surfaces to prevent the milky wash
    float finalSpecularStrength = s.specular * (1.0 - finalRoughness);

    float ao = s.ao;
    vec3 emissive = s.emissive;

#ifdef REFLECTIONS
    if (s.reflection > 0.0) {
        vec3 toEye = normalize(u_cameraPosition - v_position);
        // The back of a plane reflects what is behind it.
        vec3 facing = dot(finalNormal, toEye) < 0.0 ? -finalNormal : finalNormal;
        vec3 share = mirrored(mix(vec3(0.04), baseColor, s.metallic), finalRoughness, dot(facing, toEye));
        vec3 around = environmentAt(v_position, reflect(-toEye, facing), finalRoughness);
        vec3 own = calculateLitColorWithNormal(baseColor * (1.0 - s.metallic * s.reflection), finalNormal, finalSpecularStrength, finalRoughness, ao, emissive);
        return own + around * share * (ao * s.reflection);
    }
#endif
    return calculateLitColorWithNormal(baseColor, finalNormal, finalSpecularStrength, finalRoughness, ao, emissive);
}

vec3 calculateTotalLitColor(vec3 baseColor, vec2 uv) {
    return shadeSurface(defaultSurface(baseColor, uv));
}
`,"assets/shaders/functions/lights-block.glsl":`// The frame's lights as every shader reads them: light.frag, and the unlit
// shader graphs that ask for a light (graph-scene.glsl).
#define MAX_DIRECTIONAL_LIGHTS 5
#define MAX_POINT_LIGHTS 20
#define MAX_SPOT_LIGHTS 20

// All lights of the frame, uploaded once per frame (core/render/lights-ubo.ts:
// keep the order and sizes in sync with LIGHTS_LAYOUT).
layout(std140) uniform LightsBlock {
    vec4 u_lightAmbient;
    ivec4 u_lightCounts;                        // x directional, y point, z spot
    vec4 u_dirDirection[MAX_DIRECTIONAL_LIGHTS];
    vec4 u_dirColor[MAX_DIRECTIONAL_LIGHTS];    // w: shadow slot (-1 none)
    vec4 u_pointPosition[MAX_POINT_LIGHTS];     // w: range
    vec4 u_pointColor[MAX_POINT_LIGHTS];        // w: shadow slot
    vec4 u_pointAtten[MAX_POINT_LIGHTS];        // constant, linear, quadratic
    vec4 u_spotPosition[MAX_SPOT_LIGHTS];       // w: range
    vec4 u_spotDirection[MAX_SPOT_LIGHTS];
    vec4 u_spotColor[MAX_SPOT_LIGHTS];          // w: shadow slot
    vec4 u_spotCone[MAX_SPOT_LIGHTS];           // cos inner, cos outer
    vec4 u_spotAtten[MAX_SPOT_LIGHTS];
    vec4 u_skyLight[9];                         // w of the first: the sky lights the scene
};

// The sky's light on a surface facing \`n\` (reflections/ambient-harmonics.ts).
vec3 skyLightAt(vec3 n) {
    return max(u_skyLight[0].rgb + u_skyLight[1].rgb * n.y + u_skyLight[2].rgb * n.z + u_skyLight[3].rgb * n.x
        + u_skyLight[4].rgb * (n.x * n.y) + u_skyLight[5].rgb * (n.y * n.z) + u_skyLight[6].rgb * (3.0 * n.z * n.z - 1.0)
        + u_skyLight[7].rgb * (n.x * n.z) + u_skyLight[8].rgb * (n.x * n.x - n.y * n.y), 0.0);
}

// The light that comes from all around: the scene's ambient light and the sky's.
vec3 ambientAt(vec3 n) {
    return u_skyLight[0].w > 0.5 ? u_lightAmbient.rgb + skyLightAt(n) : u_lightAmbient.rgb;
}
`,"assets/shaders/functions/parallax.glsl":`// Parallax on a terrain layer (terrain.frag, PARALLAX): the view goes on below the ground
// until it meets the height of the layer's texture, so stones stand out and hide each other.
// The ground's top is where the texture's height is 1; the rest is under it.
#define PARALLAX_REACH 18.0   // metres from the camera where it has faded out
#define PARALLAX_STEPS 20.0   // the most reads, for a view along the ground

/** How deep the relief of a layer is here (m): less further away, on its edges and on steep ground. */
float parallaxDepth(float depth, float away, float lead, float upright) {
    return depth * (1.0 - smoothstep(PARALLAX_REACH * 0.5, PARALLAX_REACH, away)) * smoothstep(0.0, 0.3, lead) * upright;
}

/**
 * How far along x and z the ground that is seen is from where the surface was hit.
 * view: from the camera; geo: the surface's normal; scale: repeats a metre; dx, dy: \`at\` across the screen.
 */
vec2 parallaxShift(highp sampler2DArray tex, float layer, vec2 at, vec3 view, vec3 geo, float depth, float scale, vec2 dx, vec2 dy) {
    // Metres along the ground for each metre down. A view almost along the ground is held back: its texture would swim.
    float down = max(-dot(view, geo), 0.0);
    vec2 slide = view.xz * geo.y / max(down, 0.22) * depth;
    float texels = float(textureSize(tex, 0).x) * scale;
    float lod = max(0.5 * log2(max(abs(dx.x * dy.y - dx.y * dy.x), 1e-12)) + log2(texels), 0.0);
    float steps = floor(mix(PARALLAX_STEPS, 8.0, clamp(down * 1.3, 0.0, 1.0)));
    float each = 1.0 / steps, under = 0.0, gapBefore = 0.0;
    for (float i = 0.0; i <= steps; i++) {
        under = i * each;
        float gap = 1.0 - textureLod(tex, vec3((at + slide * under) * scale, layer), lod).a - under;
        if (gap <= 0.0) {
            // Between the last two reads, where the line crosses the heights.
            under -= each * (i > 0.0 ? gap / min(gap - gapBefore, -1e-4) : 0.0);
            break;
        }
        gapBefore = gap;
    }
    return slide * clamp(under, 0.0, 1.0);
}
`,"assets/shaders/functions/reflections.frag":`// What is around a surface, as it reflects it: the sky, and the place a
// reflection probe photographed. Include it before the light functions.
#define REFLECTIONS

// The last level of those cubemaps: what the roughest surface reflects.
#define ENVIRONMENT_LAST 5.0

uniform samplerCube u_skyMap;
uniform samplerCube u_probeMap;
// 1 when the mesh is in a probe's box.
uniform int u_probeOn;
// The world -> a box of 1 m a side around the origin.
uniform mat4 u_probeBox;
// Where the probe is.
uniform vec3 u_probeEye;
// How far out of each side of the box it fades away (in boxes).
uniform vec3 u_probeBlend;
// Strength, and how much of the light around it gives.
uniform vec2 u_probeLevel;

// How much of the probe holds at a point: all inside its box, less and less around it.
float probeWeight(vec3 position) {
    vec3 past = max(abs((u_probeBox * vec4(position, 1.0)).xyz) - 0.5, 0.0) / max(u_probeBlend, vec3(0.0001));
    return smoothstep(1.0, 0.0, max(past.x, max(past.y, past.z)));
}

// A direction seen from a point, as the probe sees the same thing: what is
// reflected is taken to be on the box's walls.
vec3 probeDirection(vec3 position, vec3 direction) {
    vec3 from = clamp((u_probeBox * vec4(position, 1.0)).xyz, -0.4999, 0.4999), along = mat3(u_probeBox) * direction;
    vec3 walls = (sign(along) * 0.5 - from) / (along + (1.0 - abs(sign(along))) * 1e-6);
    vec3 far = mix(walls, vec3(1e6), vec3(equal(along, vec3(0.0))));
    return position + direction * min(far.x, min(far.y, far.z)) - u_probeEye;
}

// What is in a direction, as a surface of that roughness blurs it.
vec3 environmentAt(vec3 position, vec3 direction, float roughness) {
    float level = roughness * ENVIRONMENT_LAST;
    float probe = u_probeOn == 1 ? probeWeight(position) : 0.0;
    vec3 seen = probe < 1.0 ? textureLod(u_skyMap, direction, level).rgb : vec3(0.0);
    if (probe > 0.0) seen = mix(seen, textureLod(u_probeMap, probeDirection(position, direction), level).rgb * u_probeLevel.x, probe);
    return seen;
}

// The light from all around, with the probe's in place of the scene's where it gives it.
vec3 probeAmbient(vec3 ambient, vec3 position, vec3 normal) {
    if (u_probeOn == 0 || u_probeLevel.y <= 0.0) return ambient;
    return mix(ambient, textureLod(u_probeMap, normal, ENVIRONMENT_LAST).rgb * u_probeLevel.x, probeWeight(position) * u_probeLevel.y);
}

// How much of it a surface gives back: \`head\` of it seen straight on, all of it
// at a low angle, less when it is rough (Karis' fit of the GGX integral).
vec3 mirrored(vec3 head, float roughness, float facing) {
    vec4 r = roughness * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
    float a = min(r.x * r.x, exp2(-9.28 * facing)) * r.x + r.y;
    vec2 ab = vec2(-1.04, 1.04) * a + r.zw;
    return head * ab.x + ab.y;
}

// The material's: how much it reflects, and how much of a metal it is (its
// reflection takes its colour, and it has no colour of its own besides).
uniform float u_reflection;
uniform float u_metallic;
`,"assets/shaders/functions/shadows-block.glsl":`// The frame's shadow maps as every shader reads them: light.frag and the lit particles.
#define MAX_SHADOW_VIEWS 23
#define MAX_SHADOW_SLOTS 13

// Shadow views of the frame, all in one depth atlas (core/render/shadows.ts:
// keep the order and sizes in sync with SHADOWS_LAYOUT).
layout(std140) uniform ShadowsBlock {
    mat4 u_shadowMatrix[MAX_SHADOW_VIEWS];  // world -> light clip space
    vec4 u_shadowRect[MAX_SHADOW_VIEWS];    // atlas uv: x, y, size, size
    vec4 u_shadowParams[MAX_SHADOW_SLOTS];  // texel size, perspective (1/0), 0, first view
    vec4 u_shadowExtra[MAX_SHADOW_SLOTS];   // x: strength (per light)
    vec4 u_shadowAtlas;                     // 1/atlas size, filter taps (1, 4, 16), enabled
};
uniform highp sampler2DShadow u_shadowAtlasMap;
`,"assets/shaders/gizmos/gizmo.frag":`#version 300 es
precision highp float;

flat in vec4 v_color;
uniform float u_opacity;
out vec4 fragColor;
#ifdef SOLID
in vec3 v_world;
#endif

void main() {
  vec3 color = v_color.rgb;
#ifdef SOLID
  // Faces lit from above, so that the shape can be told.
  vec3 normal = normalize(cross(dFdx(v_world), dFdy(v_world)));
  color *= 0.75 + 0.25 * normal.y;
#endif
  fragColor = vec4(color, v_color.a * u_opacity);
}
`,"assets/shaders/gizmos/gizmo.vert":`#version 300 es
precision highp float;

// Gizmos (gizmo-renderer.ts): lines as wide as asked, whatever the graphics
// card allows, or with SOLID triangles.
uniform mat4 u_viewProjection;
flat out vec4 v_color;

#ifdef SOLID
layout(location = 0) in vec3 a_position;
layout(location = 1) in vec4 a_color;
out vec3 v_world;

void main() {
  v_color = a_color;
  v_world = a_position;
  gl_Position = u_viewProjection * vec4(a_position, 1.0);
}
#else
layout(location = 0) in vec3 a_from;      // one instance a line, four corners
layout(location = 1) in vec3 a_to;
layout(location = 2) in vec4 a_color;
uniform vec2 u_viewport;                  // pixels
uniform float u_width;                    // pixels

// Brings an end that is behind the near plane to it, along the line.
vec4 clipNear(vec4 end, vec4 other) {
  float d = end.z + end.w, e = other.z + other.w;
  return d < 0.0 && e > 0.0 ? mix(end, other, (d / (d - e)) * 1.0001) : end;
}

void main() {
  v_color = a_color;
  vec4 a = u_viewProjection * vec4(a_from, 1.0);
  vec4 b = u_viewProjection * vec4(a_to, 1.0);
  if (a.z < -a.w && b.z < -b.w) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  vec4 from = clipNear(a, b), to = clipNear(b, a);
  vec2 along = (to.xy / to.w - from.xy / from.w) * u_viewport;
  float size = length(along);
  along = size > 1e-4 ? along / size : vec2(1.0, 0.0);
  float side = float(gl_VertexID & 1) * 2.0 - 1.0, end = float(gl_VertexID >> 1);
  vec4 place = mix(from, to, end);
  // Half a width further at each end, so that joined lines have no gap.
  vec2 offset = vec2(-along.y, along.x) * side + along * (end * 2.0 - 1.0);
  place.xy += offset * u_width / u_viewport * place.w;
  // A little nearer: a wire over its own surface is not cut by it.
  place.z -= 1e-4 * place.w;
  gl_Position = place;
}
#endif
`,"assets/shaders/graph/graph-input.glsl":`// What a shader graph reads and writes (src/shader-graph): shared by the lit
// and unlit graph shaders. The editor compiles a graph into GLSL that declares
// its own uniforms and the body of graphSurface.

// What it asks of the mesh besides the usual, as defines.
@GRAPH_INPUTS

#ifdef GRAPH_COLOR
in vec4 v_vertexColor;
#endif
#ifdef GRAPH_UV2
in vec2 v_uv2;
#endif
#ifdef GRAPH_OBJECT
in vec3 v_objectPosition;
in vec3 v_objectNormal;
#endif
#ifdef GRAPH_IDS
flat in vec2 v_graphIds;
#endif

// What the graph knows of the pixel (graph-source.ts has the vertex's own).
struct GraphInput {
    vec2 uv;          // mesh uv, before any scale or offset
    vec3 position;    // world position
    vec3 normal;      // world normal of the mesh, normalised
    vec3 tangent;     // world tangent (0 when the mesh has none)
    vec3 bitangent;
    vec3 viewDir;     // from the pixel towards the camera, normalised
    float time;       // seconds, wraps every hour
    vec4 color;       // vertex colour, as the mesh has it (white when it has none)
    vec2 uv2;         // second uv (the first when there is none)
    vec3 objectPosition; // in the object's own space, before the graph moves it
    vec3 objectNormal;
    vec2 ids;         // vertex and instance numbers
};

// What the graph gives back. Colours are sRGB, as picked: the shader turns
// them linear. The fields the graph leaves alone keep the material's values.
struct GraphOutput {
    vec3 baseColor;
    float alpha;
    vec3 normal;      // world space
    vec3 emissive;
    float roughness;
    float specular;
    float metallic;
    float reflection;
    float ao;
    float alphaClip;  // pixels with less alpha are not drawn
    vec3 litColor;    // with GRAPH_LIT_COLOR: the lit colour, in place of the engine's lighting
};

uniform float u_time;

// A normal from a tangent-space normal map texel (0..1), in world space.
vec3 graphTangentNormal(GraphInput i, vec3 texel, float strength) {
    if (length(i.tangent) < 0.0001 || length(i.bitangent) < 0.0001) return i.normal;
    vec3 m = texel * 2.0 - 1.0;
    vec3 n = mat3(normalize(i.tangent), normalize(i.bitangent), i.normal) * m;
    return normalize(mix(i.normal, normalize(n), strength));
}

GraphInput graphInput(vec3 cameraPosition) {
    GraphInput i;
    i.uv = v_uv;
    i.position = v_position;
    i.normal = normalize(v_normal);
    i.tangent = v_tangent;
    i.bitangent = v_bitangent;
    vec3 toCamera = cameraPosition - v_position;
    i.viewDir = length(toCamera) > 0.0001 ? normalize(toCamera) : vec3(0.0, 0.0, 1.0);
    i.time = u_time;
    i.color = vec4(1.0);
    i.uv2 = v_uv;
    i.objectPosition = v_position;
    i.objectNormal = i.normal;
    i.ids = vec2(0.0);
#ifdef GRAPH_COLOR
    i.color = v_vertexColor;
#endif
#ifdef GRAPH_UV2
    i.uv2 = v_uv2;
#endif
#ifdef GRAPH_OBJECT
    i.objectPosition = v_objectPosition;
    i.objectNormal = normalize(v_objectNormal);
#endif
#ifdef GRAPH_IDS
    i.ids = v_graphIds;
#endif
    return i;
}

// The compiled graph: its uniforms and functions.
@GRAPH_DECLARATIONS

void graphSurface(GraphInput i, inout GraphOutput o) {
@GRAPH_BODY
}
`,"assets/shaders/graph/graph-lighting.glsl":`// The light on a surface, for the lighting nodes of a lit shader graph (only
// the lit graph shader has the lights' functions and shadows). After
// light.frag. Colours are given as a graph uses them (sRGB, as picked).
// An editor's preview writes its own version of these functions.

// Light that reaches a surface facing \`n\` from every directional light, with
// shadows, and from every point and spot light: no ambient, no shine.
vec3 graphDirectLight(vec3 n) {
    vec3 normal = normalize(n);
    vec3 light = vec3(0.0);
    for (int k = 0; k < u_lightCounts.x; ++k) light += applyDirectionalLight(k, vec3(1.0), normal, normal, 1.0, 0.0);
    for (int k = 0; k < u_lightCounts.y; ++k) light += applyPointLight(k, vec3(1.0), normal, normal, 1.0, 0.0);
    for (int k = 0; k < u_lightCounts.z; ++k) light += applySpotLight(k, vec3(1.0), normal, normal, 1.0, 0.0);
    return pow(max(light, 0.0), vec3(1.0 / 2.2));
}

// Light that reaches a surface facing \`n\` from the point and spot lights only.
vec3 graphLocalLight(vec3 n) {
    vec3 normal = normalize(n);
    vec3 light = vec3(0.0);
    for (int k = 0; k < u_lightCounts.y; ++k) light += applyPointLight(k, vec3(1.0), normal, normal, 1.0, 0.0);
    for (int k = 0; k < u_lightCounts.z; ++k) light += applySpotLight(k, vec3(1.0), normal, normal, 1.0, 0.0);
    return pow(max(light, 0.0), vec3(1.0 / 2.2));
}

// How much the main (first directional) light is hidden here: 0 in its light,
// 1 in full shadow (of objects or clouds). 0 when there is no such light.
float graphMainShadow(vec3 n) {
    if (u_lightCounts.x == 0) return 0.0;
    vec3 toLight = normalize(-u_dirDirection[0].xyz);
    float lit = shadowFactor(u_dirColor[0].w, normalize(n), toLight, vec3(0.0), false) * cloudShadowAt(v_position, toLight);
    return 1.0 - clamp(lit, 0.0, 1.0);
}

// The sky (or the nearest reflection probe) seen from \`position\` in a
// direction, blurred from 0 (sharp) to 1 (only its colours).
vec3 graphEnvironment(vec3 position, vec3 direction, float blur) {
    return pow(max(environmentAt(position, normalize(direction), clamp(blur, 0.0, 1.0)), 0.0), vec3(1.0 / 2.2));
}

// A colour with the scene's fog over it, as far as \`position\` is from the camera.
vec3 graphFog(vec3 color, vec3 position) {
    if (u_fogEnabled != 1) return color;
    vec3 sunDirection = u_lightCounts.x > 0 ? u_dirDirection[0].xyz : vec3(0.0);
    vec3 sunColor = u_lightCounts.x > 0 ? u_dirColor[0].rgb : vec3(0.0);
    vec3 linear = pow(max(color, 0.0) + 0.0001, vec3(2.2)) - 0.0001;
    linear = applyFog(linear, v_fogOffset, position, u_cameraPosition, u_lightCounts.x, sunDirection, sunColor);
    return pow(max(linear, 0.0), vec3(1.0 / 2.2));
}

// The sharp shine of every directional light above the horizon on a surface
// facing \`n\`, seen from \`toEye\`: the higher \`sharpness\`, the smaller the spot
// (about 800 for sun glints on water). No shadows: multiply by 1 - Shadow.
vec3 graphHighlight(vec3 n, vec3 toEye, float sharpness) {
    vec3 normal = normalize(n);
    vec3 shine = vec3(0.0);
    for (int k = 0; k < u_lightCounts.x; ++k) {
        vec3 toLight = normalize(-u_dirDirection[k].xyz);
        shine += pow(max(dot(normal, normalize(toLight + toEye)), 0.0), max(sharpness, 1.0)) * step(0.0, toLight.y) * u_dirColor[k].rgb;
    }
    return pow(max(shine, 0.0), vec3(1.0 / 2.2));
}
`,"assets/shaders/graph/graph-lit.frag":`#version 300 es
precision highp float;

// A lit surface made by a shader graph (GraphShader): the graph fills the
// surface, the engine lights it as the lit shader does.

uniform int u_fogEnabled;
uniform vec4 u_matColor;
uniform float u_id;
uniform float u_sid;

in vec2 v_uv;
in vec3 v_normal;
in vec3 v_position;
in vec3 v_tangent;
in vec3 v_bitangent;

out vec4 fragColor;

#ifdef INSTANCED_FULL
in vec4 v_instanceColor;
#endif
#ifdef INSTANCED
in float v_tint;
#endif
#ifdef FADE
flat in float v_fade;
#endif

@INCLUDE_UTIL_FUNC
@INCLUDE_REFLECTION_FUNC
@INCLUDE_LIGHT_FUNC
@INCLUDE_FOG_FUNC
@INCLUDE_GRAPH_SCENE
@INCLUDE_MIRROR_FUNC
@INCLUDE_GRAPH_REFLECTION
@INCLUDE_GRAPH_LIGHTING
@INCLUDE_GRAPH_INPUT

void main() {
#ifdef FADE
    {
        float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        // The two looks keep opposite pixels: together they cover it all.
        if (v_fade >= 0.0 ? dither >= v_fade : 1.0 - dither > -v_fade) discard;
    }
#endif
    GraphInput i = graphInput(u_cameraPosition);
    GraphOutput o;
    o.baseColor = u_matColor.rgb;
    o.alpha = u_matColor.a;
    o.normal = i.normal;
    o.emissive = vec3(0.0);
    o.roughness = u_roughness;
    o.specular = u_specularStrength;
    o.metallic = u_metallic;
    o.reflection = u_reflection;
    o.ao = 1.0;
    o.alphaClip = 0.0;
    o.litColor = vec3(0.0);
    graphSurface(i, o);
    if (o.alpha < o.alphaClip) discard;

    Surface s;
    s.baseColor = pow(max(o.baseColor, 0.0) + 0.0001, vec3(2.2));
#ifdef INSTANCED
    s.baseColor *= 0.7 + 0.6 * v_tint;
#endif
    s.alpha = clamp(o.alpha, 0.0, 1.0);
#ifdef INSTANCED_FULL
    s.baseColor *= pow(v_instanceColor.rgb + 0.0001, vec3(2.2));
    s.alpha *= clamp(v_instanceColor.a, 0.0, 1.0);
#endif
    s.normal = length(o.normal) > 0.0001 ? normalize(o.normal) : i.normal;
    s.emissive = pow(max(o.emissive, 0.0) + 0.0001, vec3(2.2)) - 0.0001;
    s.roughness = clamp(o.roughness, 0.01, 1.0);
    s.specular = max(o.specular, 0.0);
    s.metallic = clamp(o.metallic, 0.0, 1.0);
    s.reflection = clamp(o.reflection, 0.0, 1.0);
    s.ao = clamp(o.ao, 0.0, 1.0);

    // Linear and unclamped: the pipeline's final copy tone maps and gamma-encodes.
#ifdef GRAPH_LIT_COLOR
    // The graph lights itself (its lighting nodes): only the emission is added.
    vec3 color = pow(max(o.litColor, 0.0) + 0.0001, vec3(2.2)) - 0.0001 + s.emissive;
#ifdef INSTANCED
    color *= 0.7 + 0.6 * v_tint;
#endif
#else
    vec3 color = max(shadeSurface(s), 0.0);
#endif
#ifndef GRAPH_NO_FOG
    if (u_fogEnabled == 1) {
        vec3 mainLightDir = u_lightCounts.x > 0 ? u_dirDirection[0].xyz : vec3(0.0);
        vec3 mainLightCol = u_lightCounts.x > 0 ? u_dirColor[0].rgb : vec3(0.0);
        color = applyFog(color, v_fogOffset, v_position, u_cameraPosition, u_lightCounts.x, mainLightDir, mainLightCol);
    }
#endif
    fragColor = vec4(max(color, 0.0), s.alpha);
}
`,"assets/shaders/graph/graph-reflection.glsl":`// What the scene reflection node reads: the scene drawn so far, mirrored (a
// ray followed over its copy, scene-mirror.glsl). After graph-scene.glsl and
// scene-mirror.glsl. An editor's preview writes its own version.

// What a ray from \`from\` towards \`direction\` meets on the screen, as a graph's
// colours are (sRGB); in a, how sure it is: 0 where it meets nothing, as when
// the graph's quality draws no mirrors.
vec4 graphSceneReflection(vec3 from, vec3 direction) {
    vec4 seen = sceneMirror(from, direction);
    if (seen.a <= 0.0001) return vec4(0.0);
    return vec4(pow(max(seen.rgb / seen.a, 0.0), vec3(1.0 / 2.2)), seen.a);
}
`,"assets/shaders/graph/graph-scene.glsl":`// What the scene nodes of a shader graph read: the object, the camera and the
// screen, the sun and the light from all around. Before graph-input.glsl, after
// the lights block. Colours are given as a graph uses them (sRGB, as picked).
// An editor's preview writes its own version of these functions.

uniform mat4 u_worldMatrix;

#ifndef CAMERA_BLOCK
#define CAMERA_BLOCK
layout(std140) uniform CameraBlock {
    mat4 u_viewMatrix;
    mat4 u_projectionMatrix;
};
#endif

// From the object's space to the world, and from the world to the camera's
// (the vertex stage has the same two, graph-source.ts).
mat4 graphObjectMatrix() {
    return u_worldMatrix;
}
mat4 graphViewMatrix() {
    return u_viewMatrix;
}

// The object's origin in the world (instanced copies share their group's).
vec3 graphObjectPosition() {
    return u_worldMatrix[3].xyz;
}

// The object's scale along its own axes.
vec3 graphObjectScale() {
    return vec3(length(u_worldMatrix[0].xyz), length(u_worldMatrix[1].xyz), length(u_worldMatrix[2].xyz));
}

// Where a world position is on the screen: 0,0 bottom left, 1,1 top right.
vec2 graphScreenUv(vec3 position) {
    vec4 clip = u_projectionMatrix * u_viewMatrix * vec4(position, 1.0);
    return clip.xy / max(abs(clip.w), 0.00001) * 0.5 + 0.5;
}

// The screen's width over its height.
float graphScreenAspect() {
    return abs(u_projectionMatrix[1][1] / u_projectionMatrix[0][0]);
}

// Where the camera looks, in the world.
vec3 graphCameraForward() {
    return -normalize(vec3(u_viewMatrix[0][2], u_viewMatrix[1][2], u_viewMatrix[2][2]));
}

// From a surface towards the main (first directional) light; up when there is none.
vec3 graphMainLightDirection() {
    return u_lightCounts.x > 0 ? normalize(-u_dirDirection[0].xyz) : vec3(0.0, 1.0, 0.0);
}

// The main light's colour times its strength; black when there is none.
vec3 graphMainLightColor() {
    return u_lightCounts.x > 0 ? pow(max(u_dirColor[0].rgb, 0.0), vec3(1.0 / 2.2)) : vec3(0.0);
}

// The light from all around (the scene's ambient and the sky's) on a surface facing \`n\`.
vec3 graphAmbientLight(vec3 n) {
    return pow(max(ambientAt(normalize(n)), 0.0), vec3(1.0 / 2.2));
}

// What is drawn behind the pixel, for transparent objects (the graph's
// readsScene): a copy of the view's colour and depth, made before them.
uniform sampler2D u_sceneColor;
uniform highp sampler2D u_sceneDepth;

// The pixel's place in the copy of the scene: 0,0 bottom left, 1,1 top right.
vec2 graphSceneUv() {
    return gl_FragCoord.xy / vec2(textureSize(u_sceneColor, 0));
}

// The colour drawn behind, at a place on the screen (as a graph's colours are).
vec3 graphSceneColor(vec2 screenUv) {
    return pow(max(texture(u_sceneColor, clamp(screenUv, 0.0, 1.0)).rgb, 0.0), vec3(1.0 / 2.2));
}

// How far from the camera, along its view, a depth of the copy is (metres).
float graphViewDistanceOf(float depth) {
    float ndc = depth * 2.0 - 1.0;
    return u_projectionMatrix[3][3] < 0.5
        ? u_projectionMatrix[3][2] / (ndc + u_projectionMatrix[2][2])
        : (u_projectionMatrix[3][2] - ndc) / u_projectionMatrix[2][2];
}

// How far from the camera, along its view, what is drawn behind is (metres).
float graphSceneDistance(vec2 screenUv) {
    return graphViewDistanceOf(texture(u_sceneDepth, clamp(screenUv, 0.0, 1.0)).r);
}

// How far from the camera, along its view, a world position is (metres).
float graphPixelDistance(vec3 position) {
    return -(u_viewMatrix * vec4(position, 1.0)).z;
}

// The same as graphViewDistanceOf, by the name scene-mirror.glsl asks for.
float viewDistance(float depth) {
    return graphViewDistanceOf(depth);
}
`,"assets/shaders/graph/graph-unlit.frag":`#version 300 es
precision highp float;

// An unlit surface made by a shader graph (GraphUnlitShader): only the
// colour, the emission and the alpha count; no light, no fog. Its scene nodes
// still read the frame's lights.

uniform vec4 u_matColor;
uniform vec3 u_cameraPosition;
uniform float u_id;

in vec2 v_uv;
in vec3 v_normal;
in vec3 v_position;
in vec3 v_tangent;
in vec3 v_bitangent;

out vec4 fragColor;

#ifdef INSTANCED_FULL
in vec4 v_instanceColor;
#endif
#ifdef INSTANCED
in float v_tint;
#endif

@INCLUDE_LIGHTS_BLOCK
@INCLUDE_GRAPH_SCENE
@INCLUDE_MIRROR_FUNC
@INCLUDE_GRAPH_REFLECTION
@INCLUDE_GRAPH_INPUT

void main() {
    GraphInput i = graphInput(u_cameraPosition);
    GraphOutput o;
    o.baseColor = u_matColor.rgb;
    o.alpha = u_matColor.a;
    o.normal = i.normal;
    o.emissive = vec3(0.0);
    o.roughness = 1.0;
    o.specular = 0.0;
    o.metallic = 0.0;
    o.reflection = 0.0;
    o.ao = 1.0;
    o.alphaClip = 0.0;
    o.litColor = vec3(0.0);
    graphSurface(i, o);
    if (o.alpha < o.alphaClip) discard;

    vec3 color = pow(max(o.baseColor, 0.0) + 0.0001, vec3(2.2)) + pow(max(o.emissive, 0.0) + 0.0001, vec3(2.2)) - 0.0002;
#ifdef INSTANCED
    color *= 0.7 + 0.6 * v_tint;
#endif
    fragColor = vec4(max(color, 0.0), clamp(o.alpha, 0.0, 1.0));
#ifdef INSTANCED_FULL
    fragColor *= vec4(pow(v_instanceColor.rgb + 0.0001, vec3(2.2)), clamp(v_instanceColor.a, 0.0, 1.0));
#endif
}
`,"assets/shaders/impostor/bake.frag":`#version 300 es
precision highp float;

uniform sampler2D u_mainTex;
// 0 when the prop has no texture.
uniform float u_textured;
uniform float u_alphaCutoff;

in vec3 v_normal;
in vec2 v_uv;
in float v_shade;

layout(location = 0) out vec4 o_color;
layout(location = 1) out vec4 o_normal;

void main() {
  vec4 texel = mix(vec4(1.0), texture(u_mainTex, v_uv), u_textured);
  if (texel.a < u_alphaCutoff) discard;
  // Shaded in linear space, as default-lit.frag does, and stored as the atlas is.
  o_color = vec4(pow(pow(texel.rgb, vec3(2.2)) * v_shade, vec3(1.0 / 2.2)), 1.0);
  o_normal = vec4(normalize(v_normal) * 0.5 + 0.5, 1.0);
}
`,"assets/shaders/impostor/bake.vert":`#version 300 es
// Photographs a baked prop for its impostor (impostor-baker.ts).
uniform mat4 u_view;

in vec3 a_position;
in vec3 a_normal;
in vec2 a_uv;
// Tint (0.5 = as is), wind level, wind phase and AO.
in vec4 a_extra;

out vec3 v_normal;
out vec2 v_uv;
out float v_shade;

void main() {
  v_normal = a_normal;
  v_uv = a_uv;
  v_shade = a_extra.x * 2.0 * a_extra.w;
  gl_Position = u_view * vec4(a_position, 1.0);
}
`,"assets/shaders/impostor/resolve.frag":`#version 300 es
precision highp float;

// Shrinks a photograph (its empty texels are transparent black, so its colours
// are premultiplied) and spreads the colours past the outline: the smaller mip
// levels would mix in black there.
uniform sampler2D u_photo;
// The mip level of the photograph as big as the impostor's cell.
uniform float u_level;
uniform float u_lastLevel;

in vec2 v_uv;
out vec4 o_color;

void main() {
  vec4 texel = textureLod(u_photo, v_uv, u_level);
  float alpha = texel.a;
  for (float level = u_level + 1.0; level <= u_lastLevel && texel.a < 0.02; level += 1.0) texel = textureLod(u_photo, v_uv, level);
  o_color = vec4(texel.rgb / max(texel.a, 0.004), alpha);
}
`,"assets/shaders/particles/particle-light.glsl":`// The light on a particle, worked out at its corners: it wraps round, as smoke
// has no surface that could turn away from a lamp.
@INCLUDE_LIGHTS_BLOCK
@INCLUDE_SHADOWS_BLOCK

// 1 lit, 0 in the shadow of a map (one tap: a cloud's shadow has no sharp edge).
float particleShadow(float slotF, vec3 p) {
    int slot = int(slotF);
    if (slot < 0 || u_shadowAtlas.z < 0.5) return 1.0;
    int view = int(u_shadowParams[slot].w);
    vec4 clip = u_shadowMatrix[view] * vec4(p, 1.0);
    if (clip.w <= 0.0) return 1.0;
    vec3 at = clip.xyz / clip.w * 0.5 + 0.5;
    if (at.z > 1.0 || at.x < 0.0 || at.x > 1.0 || at.y < 0.0 || at.y > 1.0) return 1.0;
    vec4 rect = u_shadowRect[view];
    vec2 inset = vec2(u_shadowAtlas.x * 1.5);
    vec2 uv = clamp(rect.xy + at.xy * rect.zw, rect.xy + inset, rect.xy + rect.zw - inset);
    return mix(1.0, textureLod(u_shadowAtlasMap, vec3(uv, at.z), 0.0), u_shadowExtra[slot].x);
}

float particleReach(float away, float range, vec4 fall) {
    float w = 1.0;
    if (range > 0.0) {
        float r = away / range;
        w = clamp(1.0 - r * r * r * r, 0.0, 1.0);
    }
    return w * w / max(fall.x + fall.y * away + fall.z * away * away, 1e-4);
}

vec3 particleLight(vec3 p, vec3 n) {
    vec3 sum = ambientAt(n);
    for (int i = 0; i < u_lightCounts.x; ++i)
        sum += u_dirColor[i].rgb * (0.5 - 0.5 * dot(n, normalize(u_dirDirection[i].xyz))) * particleShadow(u_dirColor[i].w, p);
    for (int i = 0; i < u_lightCounts.y; ++i) {
        vec3 to = u_pointPosition[i].xyz - p;
        float away = max(length(to), 1e-4);
        sum += u_pointColor[i].rgb * (0.5 + 0.5 * dot(n, to / away)) * particleReach(away, u_pointPosition[i].w, u_pointAtten[i]);
    }
    for (int i = 0; i < u_lightCounts.z; ++i) {
        vec3 to = u_spotPosition[i].xyz - p;
        float away = max(length(to), 1e-4);
        float cone = smoothstep(u_spotCone[i].y, u_spotCone[i].x, dot(to / away, -u_spotDirection[i].xyz));
        if (cone <= 0.0) continue;
        sum += u_spotColor[i].rgb * (0.5 + 0.5 * dot(n, to / away)) * cone * particleReach(away, u_spotPosition[i].w, u_spotAtten[i]) * particleShadow(u_spotColor[i].w, p);
    }
    return sum;
}
`,"assets/shaders/particles/particle-trail.vert":`#version 300 es
precision highp float;

// A piece of the ribbon behind a particle, turned to the camera. Drawn with
// particle.frag, once for each two points that follow one another (TRAIL_PIECES).

layout(std140) uniform CameraBlock {
    mat4 u_viewMatrix;
    mat4 u_projectionMatrix;
};

uniform mat4 u_worldMatrix;
uniform int u_fogEnabled;
uniform vec3 u_eye;

in vec3 a_position;

// Both points: place and width (below 0 in the first of a ribbon); its way and how far along it is (0 at the particle); colour.
in vec4 a_fromA;
in vec4 a_fromB;
in vec4 a_fromC;
in vec4 a_toA;
in vec4 a_toB;
in vec4 a_toC;

out vec2 v_uv;
out vec2 v_uvNext;
out float v_nextFrame;
out vec4 v_color;
out vec3 v_light;
out vec3 v_fogKeeps;
out vec3 v_fogAdds;
out float v_ahead;

@INCLUDE_FOG_FUNC

void main() {
  bool far = a_position.x > 0.0;
  vec4 a = far ? a_toA : a_fromA, b = far ? a_toB : a_fromB;
  vec3 middle = (u_worldMatrix * vec4(a.xyz, 1.0)).xyz, way = mat3(u_worldMatrix) * b.xyz;
  mat3 view = transpose(mat3(u_viewMatrix));
  vec3 toEye = u_projectionMatrix[3][3] < 0.5 ? normalize(u_eye - middle) : view[2];
  vec3 side = cross(way, toEye);
  float wide = length(side);
  side = wide > 1e-7 ? side / wide : vec3(0.0);
  vec3 place = middle + side * a_position.y * abs(a.w) * length(u_worldMatrix[0].xyz);
  vec4 seen = u_viewMatrix * vec4(place, 1.0);
  gl_Position = u_projectionMatrix * seen;
  // The last point of a ribbon and the first of the next one: nothing between them.
  if (a_toA.w < 0.0) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
  v_ahead = -seen.z;
  v_uv = v_uvNext = vec2(b.w, a_position.y + 0.5);
  v_nextFrame = 0.0;
  v_color = far ? a_toC : a_fromC;
  v_light = vec3(1.0);
  v_fogKeeps = vec3(1.0);
  v_fogAdds = vec3(0.0);
  if (u_fogEnabled == 1) {
    v_fogAdds = applyFog(vec3(0.0), 0.0, place, u_eye, 0, vec3(0.0), vec3(0.0));
    v_fogKeeps = applyFog(vec3(1.0), 0.0, place, u_eye, 0, vec3(0.0), vec3(0.0)) - v_fogAdds;
  }
}
`,"assets/shaders/particles/particle.frag":`#version 300 es
precision highp float;

layout(std140) uniform CameraBlock {
    mat4 u_viewMatrix;
    mat4 u_projectionMatrix;
};

uniform vec4 u_matColor;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
uniform sampler2D u_mainTex;
uniform highp sampler2D u_sceneDepth;
// 1: no image, a soft round dot. 2: no image, a ribbon with soft edges.
uniform int u_dot;
uniform float u_brightness;
// Metres over which they fade into what is behind them; 0: they are cut by it.
uniform float u_softness;
// 1: they add light, and the fog only takes from it.
uniform int u_adds;

in vec2 v_uv;
in vec2 v_uvNext;
in float v_nextFrame;
in vec4 v_color;
in vec3 v_light;
in vec3 v_fogKeeps;
in vec3 v_fogAdds;
in float v_ahead;

out vec4 fragColor;

// Distance in front of the camera (m) of a depth-buffer value.
float viewDistance(float depth) {
  float ndc = depth * 2.0 - 1.0;
  return u_projectionMatrix[3][3] < 0.5
    ? u_projectionMatrix[3][2] / (ndc + u_projectionMatrix[2][2])
    : (u_projectionMatrix[3][2] - ndc) / u_projectionMatrix[2][2];
}

void main() {
  vec4 color = texture(u_mainTex, v_uv * u_uvScale + u_uvOffset);
  if (v_nextFrame > 0.0) color = mix(color, texture(u_mainTex, v_uvNext * u_uvScale + u_uvOffset), v_nextFrame);
  color *= u_matColor * v_color;
  if (u_dot == 1) {
    float away = min(length(v_uv - 0.5) * 2.0, 1.0);
    float inside = 1.0 - away * away;
    color.a *= inside * inside;
  }
  if (u_dot == 2) {
    float side = v_uv.y * 2.0 - 1.0;
    color.a *= 1.0 - side * side;
  }
  if (u_softness > 0.0) {
    float behind = viewDistance(texelFetch(u_sceneDepth, ivec2(gl_FragCoord.xy), 0).r);
    color.a *= clamp((behind - v_ahead) / u_softness, 0.0, 1.0);
  }
  if (color.a <= 0.0) discard;
  // Colours are sRGB; the scene is drawn in linear colour, without a limit.
  vec3 linear = pow(max(color.rgb, 0.0), vec3(2.2)) * u_brightness * v_light * v_fogKeeps;
  if (u_adds == 0) linear += v_fogAdds;
  fragColor = vec4(linear, min(color.a, 1.0));
}
`,"assets/shaders/particles/particle.vert":`#version 300 es
precision highp float;

layout(std140) uniform CameraBlock {
    mat4 u_viewMatrix;
    mat4 u_projectionMatrix;
};

uniform mat4 u_worldMatrix;
// Which way they face (ParticleFacing): 0 the camera, 1 along their way, 2 up from the ground, 3 the camera but upright.
uniform int u_facing;
// How long (m) they grow for each metre a second.
uniform float u_stretch;
// Columns and rows of the image, and whether a frame turns into the next.
uniform vec3 u_sheet;
uniform int u_fogEnabled;
uniform vec3 u_eye;

in vec3 a_position;
in vec2 a_uv;

// Per particle (FULL_INSTANCES): its place and its frame; its angle and how it moves; its size; its colour.
in vec4 a_instanceA;
in vec4 a_instanceB;
in vec4 a_instanceC;
in vec4 a_instanceD;

out vec2 v_uv;
out vec2 v_uvNext;
out float v_nextFrame;
out vec4 v_color;
// The light on it, and what the fog leaves of its colour and adds to it.
out vec3 v_light;
out vec3 v_fogKeeps;
out vec3 v_fogAdds;
// How far (m) in front of the camera it is.
out float v_ahead;

@INCLUDE_FOG_FUNC
#ifdef PARTICLE_LIT
@INCLUDE_PARTICLE_LIGHT_FUNC
#endif

// The corner of the image (uv, from its top left) in one frame of the sheet, a little inside its edges.
vec2 frameUv(float frame) {
  float count = u_sheet.x * u_sheet.y;
  frame = mod(frame, count);
  float row = floor((frame + 0.5) / u_sheet.x), column = frame - row * u_sheet.x;
  float inset = count > 1.0 ? 0.001 : 0.0;
  return (vec2(column, row) + mix(vec2(inset), vec2(1.0 - inset), a_uv)) / u_sheet.xy;
}

void main() {
  vec3 middle = (u_worldMatrix * vec4(a_instanceA.xyz, 1.0)).xyz;
  float whole = length(u_worldMatrix[0].xyz);
  float c = cos(a_instanceB.x), s = sin(a_instanceB.x);
  vec2 corner = a_position.xy * a_instanceC.xy * whole;

  // The camera's own axes, in the world.
  mat3 view = transpose(mat3(u_viewMatrix));
  vec3 right = view[0], up = view[1];
  vec3 toEye = u_projectionMatrix[3][3] < 0.5 ? normalize(u_eye - middle) : view[2];
  if (u_facing == 1) {
    vec3 way = mat3(u_worldMatrix) * a_instanceB.yzw;
    float speed = length(way);
    vec3 side = cross(way, toEye);
    float wide = length(side);
    // Coming straight at the camera, or still, it is a dot like the others.
    if (wide > 1e-4 * max(speed, 1.0)) {
      right = side / wide;
      up = way / speed;
      float longer = speed * u_stretch;
      // It grows backwards: the front stays where the particle is.
      corner.y += (a_position.y - 0.5) * longer;
    }
  } else if (u_facing == 2) {
    right = vec3(1.0, 0.0, 0.0);
    up = vec3(0.0, 0.0, -1.0);
  } else if (u_facing == 3) {
    vec3 side = cross(vec3(0.0, 1.0, 0.0), toEye);
    if (length(side) > 1e-4) right = normalize(side);
    up = vec3(0.0, 1.0, 0.0);
  }
  if (u_facing != 1) corner = vec2(corner.x * c - corner.y * s, corner.x * s + corner.y * c);
  vec3 place = middle + right * corner.x + up * corner.y;
  vec4 seen = u_viewMatrix * vec4(place, 1.0);
  gl_Position = u_projectionMatrix * seen;
  v_ahead = -seen.z;

  float frame = floor(a_instanceA.w);
  v_uv = frameUv(frame);
  v_uvNext = frameUv(frame + 1.0);
  v_nextFrame = u_sheet.z > 0.5 ? a_instanceA.w - frame : 0.0;
  v_color = a_instanceD;

  v_light = vec3(1.0);
#ifdef PARTICLE_LIT
  // As round as a ball: each side has the light that comes from there.
  vec3 out3 = right * a_position.x + up * a_position.y;
  v_light = particleLight(middle, normalize(toEye * 0.6 + out3));
#endif
  v_fogKeeps = vec3(1.0);
  v_fogAdds = vec3(0.0);
  if (u_fogEnabled == 1) {
    v_fogAdds = applyFog(vec3(0.0), 0.0, place, u_eye, 0, vec3(0.0), vec3(0.0));
    v_fogKeeps = applyFog(vec3(1.0), 0.0, place, u_eye, 0, vec3(0.0), vec3(0.0)) - v_fogAdds;
  }
}
`,"assets/shaders/post-processing/bloom-down.frag":`#version 300 es
precision highp float;

// Halves a picture with 13 samples in five overlapping squares, so that small
// bright things do not flicker as they move. The first time it also keeps
// only what is bright.
in vec2 v_uv;
uniform sampler2D u_screenTexture;
uniform vec2 u_texel;
uniform vec2 u_threshold;   // how bright, and how gently it starts
uniform bool u_first;
out vec4 fragColor;

vec3 at(float x, float y) {
    // Infinite light would spread to the whole picture.
    return clamp(texture(u_screenTexture, v_uv + vec2(x, y) * u_texel).rgb, 0.0, 60000.0);
}

// A square's share: less for a very bright one the first time, or one pixel would be a blob.
vec4 square(vec3 a, vec3 b, vec3 c, vec3 d, float share) {
    vec3 color = (a + b + c + d) * 0.25;
    float weight = u_first ? share / (1.0 + max(color.r, max(color.g, color.b))) : share;
    return vec4(color * weight, weight);
}

void main() {
    vec3 a = at(-2.0, 2.0), b = at(0.0, 2.0), c = at(2.0, 2.0);
    vec3 d = at(-2.0, 0.0), e = at(0.0, 0.0), f = at(2.0, 0.0);
    vec3 g = at(-2.0, -2.0), h = at(0.0, -2.0), i = at(2.0, -2.0);
    vec3 j = at(-1.0, 1.0), k = at(1.0, 1.0), l = at(-1.0, -1.0), m = at(1.0, -1.0);
    vec4 sum = square(j, k, l, m, 0.5) + square(a, b, d, e, 0.125) + square(b, c, e, f, 0.125)
             + square(d, e, g, h, 0.125) + square(e, f, h, i, 0.125);
    vec3 color = sum.rgb / sum.a;
    if (u_first) {
        float light = max(color.r, max(color.g, color.b)), knee = u_threshold.y;
        float gentle = clamp(light - u_threshold.x + knee, 0.0, 2.0 * knee);
        color *= max(light - u_threshold.x, gentle * gentle / (4.0 * knee)) / max(light, 1e-4);
    }
    fragColor = vec4(color, 1.0);
}
`,"assets/shaders/post-processing/bloom-up.frag":`#version 300 es
precision highp float;

// Doubles a picture, smoothed by a 3 x 3 tent, to be mixed over the next size.
in vec2 v_uv;
uniform sampler2D u_screenTexture;
uniform vec2 u_texel;
uniform float u_scatter;    // how much of it shows over the sharper one
out vec4 fragColor;

vec3 at(float x, float y) {
    return texture(u_screenTexture, v_uv + vec2(x, y) * u_texel).rgb;
}

void main() {
    vec3 color = at(0.0, 0.0) * 4.0
               + (at(-1.0, 0.0) + at(1.0, 0.0) + at(0.0, -1.0) + at(0.0, 1.0)) * 2.0
               + at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0);
    fragColor = vec4(color / 16.0, u_scatter);
}
`,"assets/shaders/post-processing/composite.frag":`#version 300 es
precision highp float;

// The final copy (copy-with-depth.frag) with the look of a camera: bloom,
// colours, vignette, aberration and grain, all in one pass.
in vec2 v_uv;
uniform sampler2D u_color;
uniform highp sampler2D u_depth;
uniform sampler2D u_bloom;
uniform vec3 u_bloomLight;    // its colour times its strength
uniform mat3 u_balance;       // temperature and tint
uniform vec3 u_shadows;
uniform vec3 u_midtones;
uniform vec3 u_highlights;
uniform vec4 u_vignette;      // strength, how quickly it darkens, width over height
uniform vec3 u_vignetteColor;
uniform float u_aberration;
uniform sampler2D u_adapted;   // one pixel: how many stops the eye makes up for
uniform float u_adaptation;    // how much of it counts
uniform lowp sampler3D u_tableA;
uniform lowp sampler3D u_tableB;
uniform vec2 u_tables;         // how much each counts
out vec4 fragColor;

@INCLUDE_TONE_FUNC
@INCLUDE_GRAIN_FUNC

vec4 sceneColor(vec2 fromCentre) {
    vec4 color = texture(u_color, v_uv);
    if (u_aberration > 0.0) {
        vec2 apart = fromCentre * dot(fromCentre, fromCentre) * u_aberration;
        color.r = texture(u_color, v_uv - apart).r;
        color.b = texture(u_color, v_uv + apart).b;
    }
    return color;
}

// What a table turns a colour into; its first and last values are at the middle of its pixels.
vec3 inTable(lowp sampler3D table, vec3 srgb) {
    float size = float(textureSize(table, 0).x);
    return texture(table, (srgb * (size - 1.0) + 0.5) / size).rgb;
}

vec3 withTables(vec3 srgb) {
    vec3 color = srgb * (1.0 - u_tables.x - u_tables.y);
    if (u_tables.x > 0.0) color += inTable(u_tableA, srgb) * u_tables.x;
    if (u_tables.y > 0.0) color += inTable(u_tableB, srgb) * u_tables.y;
    return color;
}

void main() {
    vec2 fromCentre = v_uv - 0.5;
    vec4 color = sceneColor(fromCentre);
    vec3 rgb = color.rgb;
    if (u_bloomLight != vec3(0.0)) rgb += texture(u_bloom, v_uv).rgb * u_bloomLight;

    vec2 edge = abs(fromCentre) * u_vignette.x * vec2(u_vignette.z, 1.0);
    rgb *= mix(u_vignetteColor, vec3(1.0), pow(clamp(1.0 - dot(edge, edge), 0.0, 1.0), u_vignette.y));

    float exposure = u_exposure;
    if (u_adaptation > 0.0) exposure *= exp2(texelFetch(u_adapted, ivec2(0), 0).r * u_adaptation);
    rgb = max(u_balance * (rgb * exposure), 0.0);
    float luma = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
    float dark = 1.0 - smoothstep(0.0, 0.3, luma), bright = smoothstep(0.55, 1.0, luma);
    rgb *= u_shadows * dark + u_midtones * (1.0 - dark - bright) + u_highlights * bright;

    rgb = toScreen(rgb);
    if (u_tables != vec2(0.0)) rgb = withTables(rgb);
    fragColor = vec4(withGrain(rgb), color.a);
    gl_FragDepth = texture(u_depth, v_uv).r;
}
`,"assets/shaders/post-processing/copy-with-depth.frag":`#version 300 es
precision highp float;

// Final copy of the scene to the bound framebuffer, without effects. The scene is drawn in
// linear colour (HDR targets can hold values above 1): this applies the
// exposure, the tone mapping, the saturation, the sRGB gamma and the contrast, and writes depth through
// gl_FragDepth, so what is drawn afterwards (editor grid, gizmos) is still
// hidden by the scene's objects.
in vec2 v_uv;
uniform sampler2D u_color;
uniform highp sampler2D u_depth;
out vec4 fragColor;

@INCLUDE_TONE_FUNC

void main() {
    vec4 color = texture(u_color, v_uv);
    fragColor = vec4(toScreen(color.rgb * u_exposure), color.a);
    gl_FragDepth = texture(u_depth, v_uv).r;
}
`,"assets/shaders/post-processing/focus-blur.frag":`#version 300 es
precision highp float;

// Gathers, for each pixel, the points whose own blur reaches it, over a disc.
// In its alpha: how much of the pixel is under something blurred before the focus.
in vec2 v_uv;
uniform sampler2D u_small;
uniform sampler2D u_near;
uniform int u_side;
uniform float u_most;      // the radius of the widest blur (pixels)
uniform int u_points;
out vec4 fragColor;

const float GOLDEN = 2.39996323;

float nearAround() {
    ivec2 square = ivec2(gl_FragCoord.xy) / u_side, last = textureSize(u_near, 0) - 1;
    float most = 0.0;
    for (int y = -1; y <= 1; y++)
        for (int x = -1; x <= 1; x++) most = max(most, texelFetch(u_near, clamp(square + ivec2(x, y), ivec2(0), last), 0).r);
    return most;
}

void main() {
    vec4 centre = texelFetch(u_small, ivec2(gl_FragCoord.xy), 0);
    float own = abs(centre.a) * u_most, reach = max(own, nearAround() * u_most);
    if (reach < 0.5) {
        fragColor = vec4(centre.rgb, 0.0);
        return;
    }
    vec2 texel = 1.0 / vec2(textureSize(u_small, 0));
    float turn = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    vec3 sum = centre.rgb;
    float all = 1.0, over = 0.0;
    for (int i = 0; i < u_points; i++) {
        float away = sqrt((float(i) + 0.5) / float(u_points)) * reach, angle = float(i) * GOLDEN + turn;
        vec4 there = textureLod(u_small, v_uv + vec2(cos(angle), sin(angle)) * away * texel, 0.0);
        float size = abs(there.a) * u_most;
        // What is behind does not spread over what is sharp before it.
        if (there.a > centre.a) size = min(size, own * 2.0);
        float reaches = smoothstep(away - 1.0, away + 1.0, size);
        sum += mix(sum / all, there.rgb, reaches);
        all += 1.0;
        if (there.a < 0.0) over += reaches;
    }
    fragColor = vec4(sum / all, clamp(2.0 * over / float(u_points), 0.0, 1.0));
}
`,"assets/shaders/post-processing/focus-mix.frag":`#version 300 es
precision highp float;

// The picture with its blurred parts in place.
in vec2 v_uv;
@INCLUDE_FOCUS_FUNC
uniform sampler2D u_screenTexture;
uniform sampler2D u_blurred;
uniform float u_most;      // the radius of the widest blur (pixels of the whole picture)
out vec4 fragColor;

void main() {
    ivec2 pixel = ivec2(gl_FragCoord.xy);
    vec4 sharp = texelFetch(u_screenTexture, pixel, 0);
    // A small tent: the points of the blur leave some noise.
    vec2 texel = 0.75 / vec2(textureSize(u_blurred, 0));
    vec4 blurred = 0.25 * (texture(u_blurred, v_uv + texel) + texture(u_blurred, v_uv - texel)
                 + texture(u_blurred, v_uv + vec2(texel.x, -texel.y)) + texture(u_blurred, v_uv + vec2(-texel.x, texel.y)));
    float own = smoothstep(0.5, 2.5, abs(blurAt(pixel)) * u_most);
    fragColor = vec4(mix(sharp.rgb, blurred.rgb, max(own, blurred.a)), sharp.a);
}
`,"assets/shaders/post-processing/focus-near.frag":`#version 300 es
precision highp float;

// The most blurred thing before the focus in each square of the picture: how
// far around it something out of focus can spread.
uniform sampler2D u_small;
uniform int u_side;    // of a square (pixels)
out vec4 fragColor;

void main() {
    ivec2 corner = ivec2(gl_FragCoord.xy) * u_side, last = textureSize(u_small, 0) - 1;
    float most = 0.0;
    for (int y = 0; y < u_side; y += 2)
        for (int x = 0; x < u_side; x += 2) most = max(most, -texelFetch(u_small, min(corner + ivec2(x, y), last), 0).a);
    fragColor = vec4(most, 0.0, 0.0, 1.0);
}
`,"assets/shaders/post-processing/focus-small.frag":`#version 300 es
precision highp float;

// Half the picture, with how blurred each pixel is (focus.glsl) in its alpha.
in vec2 v_uv;
@INCLUDE_FOCUS_FUNC
uniform sampler2D u_screenTexture;
out vec4 fragColor;

void main() {
    ivec2 corner = ivec2(gl_FragCoord.xy) * 2, last = textureSize(u_screenTexture, 0) - 1;
    vec4 parts[4];
    float nearest = 1.0;
    for (int i = 0; i < 4; i++) {
        ivec2 pixel = min(corner + ivec2(i & 1, i >> 1), last);
        // One pixel as bright as the sun would be a blot.
        parts[i] = vec4(clamp(texelFetch(u_screenTexture, pixel, 0).rgb, 0.0, 30.0), blurAt(pixel));
        nearest = min(nearest, parts[i].a);
    }
    // What is before and what is behind an edge do not mix.
    vec3 sum = vec3(0.0);
    float all = 0.0;
    for (int i = 0; i < 4; i++) {
        float weight = max(1.0 - 8.0 * (parts[i].a - nearest), 0.0);
        sum += parts[i].rgb * weight;
        all += weight;
    }
    fragColor = vec4(sum / all, nearest);
}
`,"assets/shaders/post-processing/focus.glsl":`// How blurred a point is through the lens: 0 sharp, up to 1 beyond what is in
// focus, down to -1 before it. It grows as it does in a real camera.
@INCLUDE_VIEW_DEPTH_FUNC
uniform vec2 u_sharp;   // where it starts to be sharp, and where it stops (m)

float blurAt(ivec2 pixel) {
    float away = max(-viewAt(pixel).z, 1e-3);
    return clamp((max(away - u_sharp.y, 0.0) - max(u_sharp.x - away, 0.0)) / away, -1.0, 1.0);
}
`,"assets/shaders/post-processing/fxaa.frag":`#version 300 es
precision highp float;

// Smooths the jagged edges of a finished picture (FXAA): finds each edge from
// the brightness around the pixel, follows it both ways to its ends, and takes
// the colour from a little across it. Writes depth and grain as the last pass.
in vec2 v_uv;
uniform sampler2D u_screenTexture;
uniform highp sampler2D u_depth;
uniform vec2 u_texel;
uniform float u_sharpen;   // 0 to 1: for a picture smaller than the screen it is shown on
out vec4 fragColor;

@INCLUDE_GRAIN_FUNC

// An edge is worth it from this contrast, or this share of the brightest beside it.
const float LEAST = 0.0312;
const float SHARE = 0.125;
// How much single pixels are smoothed.
const float SINGLE = 0.6;
const int STEPS = 10;

float lumaAt(vec2 uv) {
    return dot(textureLod(u_screenTexture, uv, 0.0).rgb, vec3(0.299, 0.587, 0.114));
}
float near(float x, float y) {
    return lumaAt(v_uv + vec2(x, y) * u_texel);
}
// Longer and longer steps along the edge.
float stride(int i) {
    return i < 4 ? 1.0 : i < 8 ? 2.0 : 6.0;
}

vec2 smoothed() {
    float centre = near(0.0, 0.0);
    float up = near(0.0, 1.0), down = near(0.0, -1.0), left = near(-1.0, 0.0), right = near(1.0, 0.0);
    float low = min(centre, min(min(up, down), min(left, right))), high = max(centre, max(max(up, down), max(left, right)));
    float contrast = high - low;
    if (contrast < max(LEAST, high * SHARE)) return v_uv;

    float upLeft = near(-1.0, 1.0), upRight = near(1.0, 1.0), downLeft = near(-1.0, -1.0), downRight = near(1.0, -1.0);
    float across = abs(upLeft + downLeft - 2.0 * left) + 2.0 * abs(up + down - 2.0 * centre) + abs(upRight + downRight - 2.0 * right);
    float upwards = abs(upLeft + upRight - 2.0 * up) + 2.0 * abs(left + right - 2.0 * centre) + abs(downLeft + downRight - 2.0 * down);
    bool level = across >= upwards;

    // The side of the pixel the edge is on.
    float before = level ? down : left, after = level ? up : right;
    float toBefore = abs(before - centre), toAfter = abs(after - centre);
    float side = (toBefore >= toAfter ? -1.0 : 1.0) * (level ? u_texel.y : u_texel.x);
    float edge = 0.5 * ((toBefore >= toAfter ? before : after) + centre);
    float enough = 0.25 * max(toBefore, toAfter);

    // Along it both ways, until its brightness changes.
    vec2 along = level ? vec2(u_texel.x, 0.0) : vec2(0.0, u_texel.y);
    vec2 start = v_uv + (level ? vec2(0.0, side * 0.5) : vec2(side * 0.5, 0.0));
    vec2 back = start - along, front = start + along;
    float backEnd = lumaAt(back) - edge, frontEnd = lumaAt(front) - edge;
    for (int i = 0; i < STEPS; i++) {
        bool backDone = abs(backEnd) >= enough, frontDone = abs(frontEnd) >= enough;
        if (backDone && frontDone) break;
        if (!backDone) { back -= along * stride(i); backEnd = lumaAt(back) - edge; }
        if (!frontDone) { front += along * stride(i); frontEnd = lumaAt(front) - edge; }
    }

    float toBack = level ? v_uv.x - back.x : v_uv.y - back.y, toFront = level ? front.x - v_uv.x : front.y - v_uv.y;
    float nearest = toBack < toFront ? backEnd : frontEnd;
    // Only when the edge ends the other way from this pixel: the other side does it otherwise.
    float shift = (nearest < 0.0) != (centre < edge) ? 0.5 - min(toBack, toFront) / (toBack + toFront) : 0.0;

    float around = (2.0 * (up + down + left + right) + upLeft + upRight + downLeft + downRight) / 12.0;
    float single = smoothstep(0.0, 1.0, clamp(abs(around - centre) / contrast, 0.0, 1.0));
    shift = max(shift, single * single * SINGLE);
    return v_uv + (level ? vec2(0.0, shift * side) : vec2(shift * side, 0.0));
}

// Brings back what stretching a smaller picture over the screen softens. Never past the
// colours around, so nothing gets a halo, and less where the contrast is already high.
vec3 sharpened(vec3 color, vec2 uv) {
    vec3 up = textureLod(u_screenTexture, uv + vec2(0.0, u_texel.y), 0.0).rgb, down = textureLod(u_screenTexture, uv - vec2(0.0, u_texel.y), 0.0).rgb;
    vec3 left = textureLod(u_screenTexture, uv - vec2(u_texel.x, 0.0), 0.0).rgb, right = textureLod(u_screenTexture, uv + vec2(u_texel.x, 0.0), 0.0).rgb;
    vec3 low = min(color, min(min(up, down), min(left, right))), high = max(color, max(max(up, down), max(left, right)));
    vec3 room = sqrt(clamp(min(low, 1.0 - high) / max(high, 1e-3), 0.0, 1.0));
    vec3 share = room * -0.2 * u_sharpen;
    return clamp((color + (up + down + left + right) * share) / (1.0 + 4.0 * share), low, high);
}

void main() {
    vec2 at = smoothed();
    vec4 color = textureLod(u_screenTexture, at, 0.0);
    if (u_sharpen > 0.0) color.rgb = sharpened(color.rgb, at);
    fragColor = vec4(withGrain(color.rgb), color.a);
    gl_FragDepth = texture(u_depth, v_uv).r;
}
`,"assets/shaders/post-processing/grain.glsl":`// The noise of a film, over the finished picture.
uniform vec3 u_grain;  // strength, side of a grain (pixels), which pattern

float grainHash(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
}

vec3 withGrain(vec3 srgb) {
    if (u_grain.x <= 0.0) return srgb;
    float noise = grainHash(vec3(floor(gl_FragCoord.xy / u_grain.y), u_grain.z)) - 0.5;
    // Less of it where it is bright, as on film.
    float luma = dot(srgb, vec3(0.299, 0.587, 0.114));
    return clamp(srgb + noise * u_grain.x * 0.25 * (1.0 - 0.7 * luma), 0.0, 1.0);
}
`,"assets/shaders/post-processing/half-depth.frag":`#version 300 es
precision highp float;

// One pixel in four of a depth, always the same one of them.
uniform highp sampler2D u_depth;
out vec4 fragColor;

void main() {
    fragColor = vec4(0.0);
    gl_FragDepth = texelFetch(u_depth, ivec2(gl_FragCoord.xy) * 2, 0).r;
}
`,"assets/shaders/post-processing/light-adapt.frag":`#version 300 es
precision highp float;

// One pixel: how many stops brighter (or darker, below 0) the view has to be,
// a little nearer each frame to what its light asks for.
uniform sampler2D u_light;    // 4 by 4 pixels: how bright, in stops
uniform sampler2D u_before;
uniform vec2 u_most;          // the most it darkens, and brightens (stops)
uniform float u_part;         // of the way there it goes now
out vec4 fragColor;

const float MID_GREY = -2.474;  // 0.18, in stops

void main() {
    float light = 0.0;
    for (int i = 0; i < 16; i++) light += texelFetch(u_light, ivec2(i & 3, i >> 2), 0).r / 16.0;
    float wanted = clamp(MID_GREY - light, -u_most.x, u_most.y);
    fragColor = vec4(u_part >= 1.0 ? wanted : mix(texelFetch(u_before, ivec2(0), 0).r, wanted, u_part), 0.0, 0.0, 1.0);
}
`,"assets/shaders/post-processing/light-shrink.frag":`#version 300 es
precision highp float;

// A quarter of a picture each way. The first time it goes from its colours to
// how bright they are, in stops: a mean of those is what the eye goes by.
in vec2 v_uv;
uniform sampler2D u_screenTexture;
uniform vec2 u_step;     // from a sample to the next: 4 by 4 of them fill a pixel
uniform bool u_first;
out vec4 fragColor;

void main() {
    float sum = 0.0;
    for (int i = 0; i < 16; i++) {
        vec3 color = textureLod(u_screenTexture, v_uv + (vec2(i & 3, i >> 2) - 1.5) * u_step, 0.0).rgb;
        sum += u_first ? log2(clamp(dot(color, vec3(0.2126, 0.7152, 0.0722)), 0.0005, 1000.0)) : color.r;
    }
    fragColor = vec4(sum / 16.0, 0.0, 0.0, 1.0);
}
`,"assets/shaders/post-processing/occlusion-blur.frag":`#version 300 es
precision highp float;

// Smooths the noise of the shade along one axis, never across an edge: only
// points about as far from the camera count.
uniform highp sampler2D u_shade;   // how open, and how far
uniform ivec2 u_axis;
out vec4 fragColor;

void main() {
    ivec2 pixel = ivec2(gl_FragCoord.xy), last = textureSize(u_shade, 0) - 1;
    vec2 centre = texelFetch(u_shade, pixel, 0).rg;
    float sum = 0.0, all = 0.0;
    for (int i = -3; i <= 3; i++) {
        vec2 there = texelFetch(u_shade, clamp(pixel + u_axis * i, ivec2(0), last), 0).rg;
        float weight = (4.0 - abs(float(i))) * max(1.0 - abs(there.g - centre.g) / (0.03 * centre.g + 0.02), 0.0);
        sum += there.r * weight;
        all += weight;
    }
    fragColor = vec4(sum / all, centre.g, 0.0, 1.0);
}
`,"assets/shaders/post-processing/occlusion-grow.frag":`#version 300 es
precision highp float;

// The shade at the size of the picture, to multiply it by: of the four smaller pixels around each
// one, those as far from the camera as it is.
@INCLUDE_VIEW_DEPTH_FUNC
uniform highp sampler2D u_shade;
out vec4 fragColor;

void main() {
    float away = -viewAt(ivec2(gl_FragCoord.xy)).z;
    ivec2 last = textureSize(u_shade, 0) - 1;
    vec2 at = (gl_FragCoord.xy - 0.5) * 0.5, part = fract(at);
    ivec2 corner = ivec2(floor(at));
    float sum = 0.0, all = 0.0;
    for (int i = 0; i < 4; i++) {
        ivec2 step = ivec2(i & 1, i >> 1);
        vec2 there = texelFetch(u_shade, clamp(corner + step, ivec2(0), last), 0).rg;
        vec2 share = mix(1.0 - part, part, vec2(step));
        float weight = (share.x * share.y + 1e-3) / (abs(there.g - away) / away + 0.005);
        sum += there.r * weight;
        all += weight;
    }
    fragColor = vec4(vec3(sum / all), 1.0);
}
`,"assets/shaders/post-processing/occlusion.frag":`#version 300 es
precision highp float;

// How much of the light around each point the surfaces next to it take away,
// from the depth alone: points along a spiral around the pixel shade it as far
// as they rise over its surface (scalable ambient obscurance). Drawn at half
// the size, from a depth that is; it writes how open the point is, and its depth for the blur.
out vec4 fragColor;

@INCLUDE_VIEW_DEPTH_FUNC
uniform vec2 u_look;       // strength, radius (m)
uniform float u_scale;     // pixels a metre takes, one metre away
uniform bool u_flat;       // an orthographic camera: the same at any distance
uniform float u_step;      // the least two depths differ by, one metre away (it grows with the square)
uniform int u_points;
uniform vec3 u_fog;        // on, its kind, its density: what it hides has no shade

const float TURNS = 7.0;

float fogOver(float away) {
    if (u_fog.x < 0.5) return 0.0;
    float thick = away * u_fog.z;
    if (u_fog.y == 0.0) return clamp(thick - 1.0, 0.0, 1.0);
    return 1.0 - exp(-(u_fog.y == 2.0 ? thick * thick : thick));
}

// Of the two sides, the one on the same surface; at the edge of the screen there is only one.
vec3 slope(vec3 before, vec3 at, vec3 after) {
    vec3 a = at - before, b = after - at;
    if (before == at) return b;
    if (after == at) return a;
    return abs(a.z) < abs(b.z) ? a : b;
}

void main() {
    ivec2 pixel = ivec2(gl_FragCoord.xy);
    vec3 at = viewAt(pixel);
    float away = -at.z, seen = 1.0 - fogOver(length(at));
    // So far that steps of the depth would look like creases.
    seen *= 1.0 - smoothstep(0.08, 0.25, away * u_step * u_scale);
    float reach = u_look.y * u_scale / (u_flat ? 1.0 : max(away, 1e-3));
    // The sky, the fog, and what is so far that the shade would be smaller than a pixel.
    if (texelFetch(u_depth, pixel, 0).r >= 0.999999 || reach < 1.0 || seen < 0.01) {
        fragColor = vec4(1.0, away, 0.0, 1.0);
        return;
    }
    // Very close it would look all over the screen, one point here and another there.
    reach = min(reach, u_grid.y * 0.125);

    vec3 normal = normalize(cross(slope(viewAt(pixel - ivec2(1, 0)), at, viewAt(pixel + ivec2(1, 0))),
                                  slope(viewAt(pixel - ivec2(0, 1)), at, viewAt(pixel + ivec2(0, 1)))));
    float turn = 6.2831853 * fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
    float square = u_look.y * u_look.y, bias = 0.02 * u_look.y + 0.001 * away + 2.0 * u_step * away * away, sum = 0.0;
    for (int i = 0; i < u_points; i++) {
        float t = (float(i) + 0.5) / float(u_points), angle = t * TURNS * 6.2831853 + turn;
        vec3 to = viewAt(pixel + ivec2(vec2(cos(angle), sin(angle)) * max(t * reach, 1.0))) - at;
        float far = dot(to, to), near = max(1.0 - far / square, 0.0);
        sum += near * near * max((dot(to, normal) - bias) / sqrt(far + 1e-4), 0.0);
    }
    float shade = clamp(3.0 * sum / float(u_points), 0.0, 1.0);
    float open = pow(1.0 - shade, max(u_look.x, 0.0) * 1.5);
    fragColor = vec4(mix(1.0, open, seen * clamp((reach - 1.0) / 2.0, 0.0, 1.0)), away, 0.0, 1.0);
}
`,"assets/shaders/post-processing/retro.frag":`#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

uniform sampler2D u_screenTexture;
uniform float u_time;
uniform float u_distortionStrength; // Try 0.15
uniform float u_aberrationSpread;   // Try 0.008

void main() {
    // 1. CRT Barrel Distortion
    // Shift UVs to center (-0.5 to 0.5) to calculate radial distance
    vec2 centeredUv = v_uv - 0.5;
    float distanceSquared = dot(centeredUv, centeredUv);
    
    // Distort UVs based on distance from center
    vec2 distortedUv = v_uv + centeredUv * (distanceSquared * u_distortionStrength);

    // 2. Chromatic Aberration
    // Sample the RGB channels at slightly different horizontal offsets
    float r = texture(u_screenTexture, distortedUv - vec2(u_aberrationSpread, 0.0)).r;
    float g = texture(u_screenTexture, distortedUv).g;
    float b = texture(u_screenTexture, distortedUv + vec2(u_aberrationSpread, 0.0)).b;

    // 3. Scanlines (using sine wave over the Y axis)
    // Multiply by a large number (like 800) to create thin horizontal lines
    float scanline = sin(distortedUv.y * 800.0 + u_time * 5.0) * 0.04;

    // Outside the distorted screen: black, like the bezel of a CRT.
    if (distortedUv.x < 0.0 || distortedUv.x > 1.0 || distortedUv.y < 0.0 || distortedUv.y > 1.0) {
        fragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
    }

    // Combine into final color, darkening slightly with the scanline
    fragColor = vec4(vec3(r, g, b) - scanline, 1.0);
}`,"assets/shaders/post-processing/tone.glsl":`// From the scene's linear light to the screen: shared by the plain copy and
// the one with effects.
uniform int u_toneMapping;   // 0 none (clamp), 1 Reinhard, 2 ACES (Narkowicz fit)
uniform float u_exposure;
uniform float u_saturation;  // 1 unchanged, 0 grey
uniform float u_contrast;    // 1 unchanged, around mid grey after gamma

vec3 aces(vec3 x) {
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// Tone maps light that already has its exposure, and encodes it for the screen.
vec3 toScreen(vec3 rgb) {
    if (u_toneMapping == 1) rgb = rgb / (1.0 + rgb);
    else if (u_toneMapping == 2) rgb = aces(rgb);
    rgb = clamp(rgb, 0.0, 1.0);
    float luma = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
    rgb = max(mix(vec3(luma), rgb, u_saturation), 0.0);
    vec3 srgb = pow(clamp(rgb, 0.0, 1.0), vec3(1.0 / 2.2));
    srgb = (srgb - 0.5) * u_contrast + 0.5;
    return clamp(srgb, 0.0, 1.0);
}
`,"assets/shaders/post-processing/view-depth.glsl":`// Where a pixel of the depth is, seen from the camera (z is negative in front of it).
uniform highp sampler2D u_depth;
uniform vec3 u_grid;       // the size of the whole picture, and how many of its pixels there are from one of the depth's to the next
uniform mat4 u_fromClip;   // the projection, undone

vec3 viewAt(ivec2 pixel) {
    pixel = clamp(pixel, ivec2(0), textureSize(u_depth, 0) - 1);
    vec2 uv = (vec2(pixel) * u_grid.z + 0.5) / u_grid.xy;
    vec3 clip = vec3(uv, texelFetch(u_depth, pixel, 0).r) * 2.0 - 1.0;
    // A camera's projection has nothing but these.
    vec3 at = vec3(clip.x * u_fromClip[0][0], clip.y * u_fromClip[1][1], clip.z * u_fromClip[2][2] + u_fromClip[3][2]);
    return at / (clip.z * u_fromClip[2][3] + u_fromClip[3][3]);
}
`,"assets/shaders/quads/quad.frag":`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;

// Boxes, images and characters of the interface (quad-batch.ts). Every edge is
// softened over one pixel, whatever the size.
#define ATLAS_SIZE 1024.0
#define SPREAD 8.0

in vec2 v_local;
in vec2 v_uv;
in vec2 v_place;
flat in vec2 v_size;
flat in vec4 v_color;
flat in vec4 v_color2;
flat in vec4 v_borderColor;
flat in vec4 v_shape;
flat in vec4 v_extra;
flat in vec4 v_clip;

uniform sampler2DArray u_atlas;
uniform sampler2D u_image;
out vec4 fragColor;

#ifdef WORLD
in vec3 v_world;
uniform vec3 u_eye;
uniform bool u_fog;
@INCLUDE_FOG_FUNC
#endif

// Distance to a box with round corners; negative inside.
float roundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 q = abs(p) - halfSize + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

// What is under, then what is over it (neither has its alpha multiplied in).
vec4 over(vec4 top, vec4 under) {
  float a = top.a + under.a * (1.0 - top.a);
  return a > 0.0 ? vec4((top.rgb * top.a + under.rgb * under.a * (1.0 - top.a)) / a, a) : vec4(0.0);
}

vec4 character() {
  vec2 texel = fwidth(v_uv) * ATLAS_SIZE;
  // Screen pixels in a pixel of the atlas.
  float scale = 1.0 / max(0.5 * (texel.x + texel.y), 1e-4);
  float d = (texture(u_atlas, vec3(v_uv, v_extra.x)).r - 0.5) * 2.0 * SPREAD;
  float soft = max(v_extra.z, 1.0 / scale);
  float body = clamp(d / soft + 0.5, 0.0, 1.0);
  if (v_extra.y <= 0.0) return vec4(v_color.rgb, v_color.a * body);
  float around = clamp((d + v_extra.y) / soft + 0.5, 0.0, 1.0);
  return over(vec4(v_color.rgb, v_color.a * body), vec4(v_color2.rgb, v_color2.a * around));
}

// How much of the pixel a radial fill covers: from the top, clockwise.
float radial(vec2 p) {
  float turn = fract(atan(p.x, -p.y) / 6.28318530718 - v_extra.x);
  float amount = abs(v_extra.y);
  return (v_extra.y < 0.0 ? 1.0 - turn : turn) <= amount ? 1.0 : 0.0;
}

vec4 box() {
  vec2 p = v_local - v_size * 0.5;
  float radius = min(v_shape.x, min(v_size.x, v_size.y) * 0.5);
  float d = roundedBox(p, v_size * 0.5, radius);
  float pixel = max(length(vec2(dFdx(d), dFdy(d))), 1e-6);
  vec4 color = v_color;
  if (v_shape.z > 1.5) color = mix(v_color, v_color2, clamp(v_local.x / v_size.x, 0.0, 1.0));
  else if (v_shape.z > 0.5) color = mix(v_color, v_color2, clamp(v_local.y / v_size.y, 0.0, 1.0));
  if (v_shape.w > 0.5) color *= texture(u_image, v_uv);
  if (v_shape.y > 0.0) {
    float inside = clamp(0.5 - (d + v_shape.y) / pixel, 0.0, 1.0);
    color = over(vec4(v_borderColor.rgb, v_borderColor.a * (1.0 - inside)), color);
  }
  if (abs(v_extra.y) < 1.0) color.a *= radial(p);
  color.a *= clamp(0.5 - d / pixel, 0.0, 1.0);
  return color;
}

void main() {
  // Both are worked out before anything is left out: they use derivatives.
  vec4 color = v_shape.w > 1.5 ? character() : box();
  if (any(lessThan(v_place, v_clip.xy)) || any(greaterThan(v_place, v_clip.zw)) || color.a <= 0.0) discard;
#ifdef WORLD
  // The scene is in linear colour; these were picked as they are seen.
  color.rgb = pow(max(color.rgb, 0.0), vec3(2.2));
  if (u_fog) color.rgb = applyFog(color.rgb, v_fogOffset, v_world, u_eye, 0, vec3(0.0), vec3(0.0));
#endif
  fragColor = color;
}
`,"assets/shaders/quads/quad.vert":`#version 300 es
precision highp float;

// A rectangle of the interface (quad-batch.ts): one instance, four corners.
layout(location = 0) in vec4 a_axes;      // where its x and y axes point
layout(location = 1) in vec4 a_place;     // its corner and its size
layout(location = 2) in vec4 a_uv;
layout(location = 3) in vec4 a_color;
layout(location = 4) in vec4 a_color2;
layout(location = 5) in vec4 a_borderColor;
layout(location = 6) in vec4 a_shape;     // radius, border, gradient, kind
layout(location = 7) in vec4 a_extra;     // radial fill, or page, outline and softness
layout(location = 8) in vec4 a_clip;

uniform mat4 u_matrix;

out vec2 v_local;
out vec2 v_uv;
out vec2 v_place;
flat out vec2 v_size;
flat out vec4 v_color;
flat out vec4 v_color2;
flat out vec4 v_borderColor;
flat out vec4 v_shape;
flat out vec4 v_extra;
flat out vec4 v_clip;
#ifdef WORLD
uniform mat4 u_model;
out vec3 v_world;
out float v_fogOffset;
#endif

void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  v_local = corner * a_place.zw;
  v_place = a_place.xy + a_axes.xy * v_local.x + a_axes.zw * v_local.y;
  v_uv = mix(a_uv.xy, a_uv.zw, corner);
  v_size = a_place.zw;
  v_color = a_color;
  v_color2 = a_color2;
  v_borderColor = a_borderColor;
  v_shape = a_shape;
  v_extra = a_extra;
  v_clip = a_clip;
  gl_Position = u_matrix * vec4(v_place, 0.0, 1.0);
#ifdef WORLD
  v_world = (u_model * vec4(v_place, 0.0, 1.0)).xyz;
  v_fogOffset = 0.0;
#endif
}
`,"assets/shaders/reflections/cube-filter.frag":`#version 300 es
precision highp float;

// One face of one level of an environment cubemap: what a surface of that
// roughness, looked at straight on, reflects of the sharp cubemap (GGX).

uniform samplerCube u_source;
// Turns a direction of the face's view into the world's.
uniform mat3 u_face;
uniform float u_roughness;
// Side of the sharp cubemap (texels).
uniform float u_sourceSize;

in vec2 v_uv;
out vec4 fragColor;

#define SAMPLES 32u
const float PI = 3.14159265;

vec2 hammersley(uint i) {
    uint bits = (i << 16u) | (i >> 16u);
    bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
    bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
    bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
    bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
    return vec2((float(i) + 0.5) / float(SAMPLES), float(bits) * 2.3283064365386963e-10);
}

void main() {
    vec3 n = normalize(u_face * vec3(v_uv * 2.0 - 1.0, -1.0));
    if (u_roughness <= 0.0) {
        fragColor = vec4(textureLod(u_source, n, 0.0).rgb, 1.0);
        return;
    }
    vec3 right = normalize(cross(abs(n.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), n));
    vec3 up = cross(n, right);
    float a = u_roughness * u_roughness, a2 = a * a;
    float texelAngle = 4.0 * PI / (6.0 * u_sourceSize * u_sourceSize);
    vec3 sum = vec3(0.0);
    float weight = 0.0;
    for (uint i = 0u; i < SAMPLES; ++i) {
        vec2 r = hammersley(i);
        float cosine = sqrt((1.0 - r.y) / (1.0 + (a2 - 1.0) * r.y));
        float sine = sqrt(1.0 - cosine * cosine);
        vec3 h = right * (cos(2.0 * PI * r.x) * sine) + up * (sin(2.0 * PI * r.x) * sine) + n * cosine;
        vec3 l = 2.0 * dot(n, h) * h - n;
        float facing = dot(n, l);
        if (facing <= 0.0) continue;
        // The rarer a direction is among the samples, the more of the sky each
        // one stands for: read from a blurrier level.
        float d = cosine * cosine * (a2 - 1.0) + 1.0;
        float chance = a2 / (PI * d * d) * 0.25;
        float level = 0.5 * log2(1.0 / (float(SAMPLES) * chance) / texelAngle) + 1.0;
        sum += textureLod(u_source, l, max(level, 0.0)).rgb * facing;
        weight += facing;
    }
    fragColor = vec4(sum / max(weight, 0.0001), 1.0);
}
`,"assets/shaders/sky/air.glsl":`// The light of an atmosphere in a direction, for the sky and for the fog.
// \`pictures\` are those Atmosphere works out: the air's light and the haze's.

// How the haze spreads the sun's light: a glow around it. The same as Air.hazePhase.
float hazePhase(float facing) {
    const float G = 0.8, K = 0.1193662 * (1.0 - G * G) / (2.0 + G * G);
    float d = 1.0 + G * G - 2.0 * G * facing;
    return K * (1.0 + facing * facing) / (d * sqrt(d));
}

// tint: the air's colour times its brightness; night: the light there is without a sun.
// facing: the cosine between the sun and where one looks, for the glow around it.
// level: 1 looking level, 0 straight down, where every way round has the same light.
vec3 airLightFacing(highp sampler2DArray pictures, vec3 viewDir, vec3 sunDir, float facing, float level, vec3 tint, vec3 night) {
    const vec2 SIZE = vec2(32.0, 64.0);
    vec2 view = viewDir.xz, sun = sunDir.xz;
    float around = acos(clamp(dot(view, sun) * inversesqrt(max(dot(view, view) * dot(sun, sun), 1e-10)), -1.0, 1.0)) / 3.14159265;
    around = mix(0.5, around, level);
    float height = asin(clamp(viewDir.y, -1.0, 1.0)) / 1.57079633;
    vec2 uv = vec2((around * (SIZE.x - 1.0) + 0.5) / SIZE.x, 0.5 + 0.5 * sign(height) * sqrt(abs(height)));
    // They are in a corner of their texture (AtmosphereTexture).
    uv = clamp(uv * SIZE, vec2(0.5), SIZE - 0.5) / vec2(textureSize(pictures, 0).xy);
    vec3 light = textureLod(pictures, vec3(uv, 0.0), 0.0).rgb;
    light += textureLod(pictures, vec3(uv, 1.0), 0.0).rgb * hazePhase(facing);
    // At night the air still has a little light of its own, more of it low in the sky.
    float low = 1.0 - abs(viewDir.y);
    return light * tint + night * mix(0.6, 1.6, low * low * low) * (viewDir.y < 0.0 ? exp(viewDir.y * 8.0) : 1.0);
}

vec3 airLight(highp sampler2DArray pictures, vec3 viewDir, vec3 sunDir, vec3 tint, vec3 night) {
    return airLightFacing(pictures, viewDir, sunDir, dot(viewDir, sunDir), 1.0, tint, night);
}
`,"assets/shaders/sky/atmosphere.glsl":`// The sky's colours, when they come from the sun's place.
uniform highp sampler2DArray u_atmosphere;
uniform vec3 u_airTint;
uniform vec3 u_nightColor;

@INCLUDE_SKY_AIR_FUNC
vec3 atmosphereAt(vec3 viewDir) {
    return airLight(u_atmosphere, viewDir, u_sunDirection, u_airTint, u_nightColor);
}
`,"assets/shaders/sky/cloud-dome.glsl":`// The sky over the horizon laid flat on a square (CloudDome): its corners and sides are the horizon, its middle is up.
vec2 onDome(vec3 way) {
    vec2 p = way.xz / (abs(way.x) + max(way.y, 0.0) + abs(way.z));
    return vec2(p.x + p.y, p.x - p.y) * 0.5 + 0.5;
}

vec3 fromDome(vec2 uv) {
    vec2 q = uv * 2.0 - 1.0, p = vec2(q.x + q.y, q.x - q.y) * 0.5;
    return normalize(vec3(p.x, 1.0 - abs(p.x) - abs(p.y), p.y));
}
`,"assets/shaders/sky/cloud-ice.glsl":`// Where clouds are over a round planet, and the thin ice above them. Distances are in kilometres.
uniform float u_cirrus;
uniform vec3 u_cloudSun;           // towards what lights them: the sun, or the moon at night
uniform vec3 u_cloudLight;         // its light up there (CloudColoring)
uniform vec3 u_cloudShade;         // the light of the sky
const float CLOUDS_SEEN = 45.0;

// Where a direction meets a layer: x and z, and how far it is.
vec3 onLayer(vec3 viewDir, float height) {
    const float PLANET = 6360.0;
    float down = PLANET * max(viewDir.y, 0.0);
    float away = sqrt(down * down + 2.0 * PLANET * height + height * height) - down;
    return vec3(viewDir.xz * away, away);
}

// \`ice\` is onLayer(viewDir, ICE_HEIGHT); \`forward\` how much the light comes from behind them.
const float ICE_HEIGHT = 8.0;
vec4 iceAt(vec3 ice, float blur, float forward) {
    if (u_cirrus <= 0.0) return vec4(0.0);
    vec2 p = (ice.xy + u_cloudMove.xy * 1.6) * 0.022;
    float wisps = textureLod(u_cloudMap, p, max(blur - 1.0, 0.0)).b * mix(0.4, 1.0, textureLod(u_cloudMap, p * 3.1, max(blur, 0.0)).b);
    float patches = textureLod(u_cloudMap, p.yx * 0.37, 0.0).a;
    float cover = smoothstep(0.75 - 0.6 * u_cirrus, 1.15, wisps * (0.4 + patches)) * 0.75 * exp(-ice.z / (CLOUDS_SEEN * 3.0));
    return vec4(u_cloudLight * (0.75 + 0.8 * forward) + u_cloudShade * 0.6, cover);
}

// Clouds (their colour and cover) in front of the ice.
vec4 overIce(vec3 color, float cover, vec4 ice) {
    float all = cover + ice.a * (1.0 - cover);
    return vec4((color * cover + ice.rgb * ice.a * (1.0 - cover)) / max(all, 1e-5), all);
}
`,"assets/shaders/sky/cloud-layers.glsl":`// The clouds of a sky with an atmosphere: a layer of puffs lit by the sun
// through themselves, and thin ice above them. Distances are in kilometres.
@INCLUDE_SKY_CLOUD_PUFFS_FUNC
@INCLUDE_SKY_CLOUD_ICE_FUNC
uniform int u_cloudSteps;          // looks towards the sun
uniform float u_cloudEdgeSoftness; // 0 crisp edges (legacy), 1 soft feathered edges

// Their colour, and in alpha how much of the sky behind them they hide.
vec4 cloudsAt(vec3 viewDir) {
    const float HEIGHT = 1.6;

    vec3 at = onLayer(viewDir, HEIGHT), ice = onLayer(viewDir, ICE_HEIGHT);
    // The map's level by the size of a pixel up there: worked out here, as branches have no derivatives.
    // Keep negative values overhead so higher-frequency lookups keep crisp mip levels without horizon aliasing.
    vec2 dx = dFdx(at.xy), dy = dFdy(at.xy);
    float blur = 0.25 * log2(max(dot(dx, dx) * dot(dy, dy), 1e-24)) + log2(u_cloudShape.x * 512.0);
    if (viewDir.y <= 0.0) return vec4(0.0);

    float facing = dot(viewDir, u_cloudSun), forward = max(facing, 0.0);
    forward *= forward; forward *= forward;

    vec4 thin = iceAt(ice, blur, forward);
    vec2 place = at.xy + u_cloudMove.xy;
    float baseThick = puffsAt(place, blur);
    float soft = clamp(u_cloudEdgeSoftness, 0.0, 1.0);
    float thick = baseThick > 0.0 ? eatenSoft(baseThick, place, blur, soft) : 0.0;
    blocked = thin.a * 0.95;
    // Sub-threshold halo fragments contribute < 0.001 alpha; skip the sun-marching loop on them.
    if (thick <= 0.035 * soft) return thin;

    // What the sunlight goes through before it gets here: the clouds on the sun's side.
    // Faint outer halos (< ~10% opacity) only need a single sun sample, saving 6 fetches per quad.
    float depth = thick * u_cloudShape.z, through = 0.0;
    int steps = (soft > 0.0 && thick < 0.14) ? 1 : u_cloudSteps;
    vec2 way = u_cloudSun.xz / max(u_cloudSun.y, 0.25) * 0.9 / float(steps);
    for (int i = 1; i <= steps; i++) through += puffsAt(place + way * (float(i) - 0.5), blur + 1.0);
    through *= u_cloudShape.z / float(steps);

    // From under them: the thicker, the darker. Reuse the same fetch's \`b\` channel for edge wisps.
    vec2 detail = textureLod(u_cloudMap, place * u_cloudShape.x * 2.3 + u_cloudMove.zw, max(blur + 1.2, 0.0)).gb;
    float lumps = detail.x - 0.5;
    float under = depth * (1.0 - lumps * 0.9);
    float sun = exp(-through * 2.2) * mix(1.0, 0.45, smoothstep(0.0, 1.4, under)) + 0.1;
    float rim = forward * forward * 2.2 * exp(-depth * 3.5);
    vec3 color = u_cloudLight * (sun + rim) + u_cloudShade * mix(1.05, 0.5, min(under, 1.2) / 1.2);

    // Separate opacity from optical depth so thin edges dissolve deeply into the sky while cores stay full.
    float cover = 1.0 - exp(-depth * mix(6.0, 3.0, soft));
    if (soft > 0.0) {
        float blend = smoothstep(0.0, 0.25, soft);
        // Break up the outer rim with fine detail so the fade looks wispy rather than a uniform blur.
        float edgeBreak = mix(1.0, 0.72 + 0.56 * detail.x, (1.0 - smoothstep(0.0, 0.55, thick)) * soft);
        float width = 0.30 + 0.70 * soft;
        float ramp = smoothstep(0.0, width, thick * edgeBreak);
        // Quadratic fade near 0 gives a long, delicate tail into the sky.
        cover *= mix(1.0, ramp * ramp, blend);
        float fringe = smoothstep(0.035 * soft, 0.18 * soft, thick) * smoothstep(0.0, 0.35, baseThick) * (1.0 - smoothstep(0.15, 0.55, thick));
        cover = max(cover, fringe * detail.y * detail.y * 0.28 * soft);
    }

    // Far ones go into the air.
    cover *= exp(-at.z / CLOUDS_SEEN);
    vec4 all = overIce(color, cover, thin);
    blocked = all.a * 0.95;
    return all;
}

float cloudOpacity() {
    return 1.0;
}
`,"assets/shaders/sky/cloud-map.frag":`#version 300 es
precision highp float;

// The picture clouds are read from (CloudMap), drawn once. It repeats. All from 0 to 1:
// r: puffs; g: the fine ones that eat their edges; b: wisps of ice, along x; a: where there are more or fewer.

in vec2 v_uv;
out vec4 fragColor;

// Two numbers for a corner of a grid that repeats every \`period\` cells.
vec2 corner(ivec2 cell, int period, uint salt) {
    // Made positive first: % of a negative number is undefined in GLSL, and wrong on some drivers.
    uvec2 c = uvec2((cell + period * 8) % period);
    uint h = c.x * 0x8da6b343u ^ c.y * 0xd8163841u ^ salt * 0xcb1ab31fu;
    h = (h ^ (h >> 15)) * 0x2c1b3c6du;
    h = (h ^ (h >> 12)) * 0x297a2d39u;
    h ^= h >> 15;
    // Not two halves of 16 bits: NVIDIA's driver reads those wrong, and another way each time.
    return vec2((h >> 1) & 0x7fffu, h >> 17) / 32767.0;
}

// Smooth noise, about -0.7 to 0.7.
float slopes(vec2 p, int period, uint salt) {
    ivec2 cell = ivec2(floor(p));
    vec2 f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float v[4];
    for (int i = 0; i < 4; i++) {
        ivec2 at = ivec2(i & 1, i >> 1);
        float angle = corner(cell + at, period, salt).x * 6.2831853;
        v[i] = dot(vec2(cos(angle), sin(angle)), f - vec2(at));
    }
    return mix(mix(v[0], v[1], u.x), mix(v[2], v[3], u.x), u.y);
}

// Round cells: 1 in their middles, 0 far from any.
float puffs(vec2 p, int period, uint salt) {
    ivec2 cell = ivec2(floor(p));
    vec2 f = fract(p);
    float near = 1.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 to = vec2(x, y) + corner(cell + ivec2(x, y), period, salt) - f;
        near = min(near, dot(to, to));
    }
    return 1.0 - sqrt(near);
}

float layers(vec2 uv, int period, int count, uint salt) {
    float value = 0.0, strength = 0.5;
    for (int i = 0; i < count; i++) {
        value += strength * slopes(uv * float(period), period, salt + uint(i));
        period *= 2;
        strength *= 0.5;
    }
    return value;
}

float puffLayers(vec2 uv, int period, uint salt) {
    return puffs(uv * float(period), period, salt) * 0.625
        + puffs(uv * float(period * 2), period * 2, salt + 1u) * 0.25
        + puffs(uv * float(period * 4), period * 4, salt + 2u) * 0.125;
}

void main() {
    vec2 bend = vec2(layers(v_uv, 4, 3, 40u), layers(v_uv, 4, 3, 50u));
    float soft = layers(v_uv, 4, 6, 1u), round_ = puffLayers(v_uv + bend * 0.04, 7, 10u);
    float shape = soft * 0.9 + (round_ - 0.5) * 0.75;
    float fine = puffLayers(v_uv + bend * 0.02, 12, 20u);
    // Long across the wind's way, and bent.
    vec2 along = v_uv + bend * vec2(0.10, 0.16);
    float wisps = layers(vec2(along.x, along.y * 4.0), 4, 6, 30u) + 0.5 * layers(v_uv, 4, 2, 60u);
    float many = layers(v_uv, 3, 2, 70u);
    fragColor = vec4(smoothstep(-0.42, 0.42, shape), smoothstep(0.25, 0.85, fine), smoothstep(-0.35, 0.45, wisps), smoothstep(-0.35, 0.35, many));
}
`,"assets/shaders/sky/cloud-noise.frag":`#version 300 es
precision highp float;

// A slice of the lumps of clouds with a volume (CloudNoise), drawn once. It
// repeats every way. From 0 to 1: r: large soft lumps; g: small round ones.
in vec2 v_uv;
out vec4 fragColor;
uniform float u_slice;

vec3 corner(ivec3 cell, int period, uint salt) {
    // Made positive first: % of a negative number is undefined in GLSL, and wrong on some drivers.
    uvec3 c = uvec3((cell + period * 8) % period);
    uint h = c.x * 0x8da6b343u ^ c.y * 0xd8163841u ^ c.z * 0xcb1ab31fu ^ salt * 0x165667b1u;
    h = (h ^ (h >> 15)) * 0x2c1b3c6du;
    h = (h ^ (h >> 12)) * 0x297a2d39u;
    h ^= h >> 15;
    return vec3(h & 0x3ffu, (h >> 10) & 0x3ffu, (h >> 20) & 0x3ffu) / 1023.0;
}

// Round cells: 1 in their middles.
float puffs(vec3 uvw, int period, uint salt) {
    vec3 p = uvw * float(period), f = fract(p);
    ivec3 cell = ivec3(floor(p));
    float near = 1.0;
    for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec3 to = vec3(x, y, z) + corner(cell + ivec3(x, y, z), period, salt) - f;
        near = min(near, dot(to, to));
    }
    return 1.0 - sqrt(near);
}

// Smooth noise.
float soft(vec3 uvw, int period, uint salt) {
    vec3 p = uvw * float(period), f = fract(p), u = f * f * (3.0 - 2.0 * f);
    ivec3 cell = ivec3(floor(p));
    float value = 0.0;
    for (int i = 0; i < 8; i++) {
        ivec3 at = ivec3(i & 1, (i >> 1) & 1, i >> 2);
        vec3 w = mix(1.0 - u, u, vec3(at));
        value += corner(cell + at, period, salt).x * w.x * w.y * w.z;
    }
    return value;
}

void main() {
    vec3 at = vec3(v_uv, u_slice);
    float large = soft(at, 4, 1u) * 0.35 + puffs(at, 4, 2u) * 0.4 + puffs(at, 8, 3u) * 0.25;
    float small = puffs(at, 5, 4u) * 0.55 + puffs(at, 10, 5u) * 0.3 + puffs(at, 20, 6u) * 0.15;
    fragColor = vec4(smoothstep(0.2, 0.75, large), smoothstep(0.2, 0.8, small), 0.0, 1.0);
}
`,"assets/shaders/sky/cloud-puffs.glsl":`// How thick the clouds of an atmosphere are, for the sky and for their shadow. Distances are in kilometres.
uniform sampler2D u_cloudMap;      // CloudMap
uniform vec4 u_cloudShape;         // map repeats per km, how much of the sky they cover, thickness, how eaten their edges are
uniform vec4 u_cloudMove;          // where the wind has taken them, and how far their shapes have changed

// How thick the clouds are over a place, from 0 to 1. \`blur\` is the map's level (may be negative overhead).
float puffsAt(vec2 place, float blur) {
    const mat2 TURN = mat2(0.8, 0.6, -0.6, 0.8);
    vec2 p = place * u_cloudShape.x;
    // Two sizes that move apart: the clouds change as they go, and the map does not show that it repeats.
    float shape = textureLod(u_cloudMap, p, max(blur, 0.0)).r * 0.7 + textureLod(u_cloudMap, TURN * p * 1.71 + u_cloudMove.zw, max(blur + 0.8, 0.0)).r * 0.3;
    float many = textureLod(u_cloudMap, TURN * p * 0.23, 0.0).a - 0.5;
    float from = 1.0 - clamp(u_cloudShape.y + many * 0.5 * (1.0 - u_cloudShape.y), 0.0, 1.0);
    // The more they cover the longer they take to get to their thickest, or they would be flat.
    return clamp((shape - from) / (0.4 + 0.45 * u_cloudShape.y), 0.0, 1.0);
}

float eaten(float thick, vec2 place, float blur) {
    vec2 p = place * u_cloudShape.x;
    float fine = textureLod(u_cloudMap, p * 3.7 + u_cloudMove.zw * 2.0, max(blur + 1.9, 0.0)).g * 0.6
        + textureLod(u_cloudMap, p * 11.3 - u_cloudMove.zw * 3.0, max(blur + 3.5, 0.0)).g * 0.4;
    float gone = (1.0 - fine) * u_cloudShape.w * (1.0 - thick * 0.7);
    return clamp((thick - gone) / (1.0 - gone), 0.0, 1.0);
}

// Erodes cloud edges without a hard cut: \`softness\` 0 matches \`eaten()\`, 1 feathers widely across the threshold.
float eatenSoft(float thick, vec2 place, float blur, float softness) {
    vec2 p = place * u_cloudShape.x;
    float fine = textureLod(u_cloudMap, p * 3.7 + u_cloudMove.zw * 2.0, max(blur + 1.9, 0.0)).g * 0.6
        + textureLod(u_cloudMap, p * 11.3 - u_cloudMove.zw * 3.0, max(blur + 3.5, 0.0)).g * 0.4;
    float gone = (1.0 - fine) * u_cloudShape.w * (1.0 - thick * 0.7);
    float hard = clamp((thick - gone) / (1.0 - gone), 0.0, 1.0);
    if (softness <= 0.0) return hard;
    // Wide feather dissolves edges gradually while keeping cloud cores full.
    float softGone = (1.0 - fine) * u_cloudShape.w * (1.0 - thick * 0.85);
    float feather = 0.12 + 0.24 * softness;
    float soft = thick * smoothstep(softGone - feather, softGone + feather, thick);
    return mix(hard, soft, smoothstep(0.0, 0.25, softness));
}
`,"assets/shaders/sky/cloud-shadow-map.frag":`#version 300 es
precision highp float;

// The shadow of the clouds around the camera (CloudShadowMap), from 0 to 1.
in vec2 v_uv;
out vec4 fragColor;

@INCLUDE_SKY_CLOUD_PUFFS_FUNC
uniform vec3 u_around;             // the clouds in the map's middle, and the map's side (km)

float shadowOf(vec2 place, float blur) {
    float thick = puffsAt(place, blur);
    if (thick > 0.0) thick = eaten(thick, place, blur);
    return 1.0 - exp(-thick * u_cloudShape.z * 4.0);
}

// What the clouds shade all together: the mean of places spread over the map they are read from.
float meanShadow() {
    float sum = 0.0;
    for (int i = 0; i < 16; i++) sum += shadowOf((fract(float(i) * vec2(0.7549, 0.5698)) - 0.5) / u_cloudShape.x * 2.0, 3.0);
    return sum / 16.0;
}

void main() {
    vec2 from = v_uv - 0.5, place = u_around.xy + from * u_around.z;
    float blur = max(log2(u_around.z / 256.0 * u_cloudShape.x * 512.0), 0.0);
    // Past the map's sides its last texels go on: they have the mean.
    float edge = smoothstep(0.36, 0.49, max(abs(from.x), abs(from.y)));
    float shadow = edge < 1.0 ? shadowOf(place, blur) : 0.0;
    fragColor = vec4(edge > 0.0 ? mix(shadow, meanShadow(), edge) : shadow, 0.0, 0.0, 1.0);
}
`,"assets/shaders/sky/cloud-shadow.glsl":`// The shadow of the clouds on what the sun lights: CloudShadowMap draws it
// every frame in the last of the sky's pictures.
#ifndef SKY_PICTURES
#define SKY_PICTURES
uniform highp sampler2DArray u_fogSky;
#endif
uniform vec4 u_cloudShadow;        // the map's middle at height 0 (x and z), one over its side (m), how dark it is: 0 for none
uniform vec3 u_cloudShadowSun;     // towards the sun, the only light it is for

// How much of a light gets through the clouds to a place.
float cloudShadowAt(vec3 position, vec3 toLight) {
    if (u_cloudShadow.w <= 0.0 || dot(toLight, u_cloudShadowSun) < 0.999) return 1.0;
    // Down the sun's way to height 0, where the map is.
    vec2 ground = position.xz - u_cloudShadowSun.xz / max(u_cloudShadowSun.y, 0.2) * position.y;
    vec2 uv = (ground - u_cloudShadow.xy) * u_cloudShadow.z + 0.5;
    return 1.0 - u_cloudShadow.w * textureLod(u_fogSky, vec3(uv, 2.0), 0.0).r;
}
`,"assets/shaders/sky/cloud-volume-sky.glsl":`// The clouds of an atmosphere that have a volume: CloudDome draws them a bit
// at a time, and the sky reads its last two pictures, moved to where the wind
// and the camera have them now.
@INCLUDE_SKY_CLOUD_PUFFS_FUNC
@INCLUDE_SKY_CLOUD_ICE_FUNC
@INCLUDE_SKY_CLOUD_DOME_FUNC
uniform highp sampler2DArray u_cloudDome;
uniform vec4 u_cloudDomeMoved;     // how far each picture's clouds are from where they were (km)
uniform vec3 u_cloudDomeShown;     // the two layers, and how much of the second

// r: the light of the sun they send; g: the sky's; a: how much they hide, and b before the air
// takes far ones away. r and g are for what they hide. Four looks: each of them already blends
// texels, which leaves no trace of where the steps through the clouds started.
vec4 domeAt(vec3 place, vec2 moved, float layer) {
    const float SCALE = 2.5;       // glsl/sky/cloud-volume.frag has it too
    vec2 at = onDome(place + vec3(moved.x, 0.0, moved.y)), side = 0.75 / vec2(textureSize(u_cloudDome, 0).xy);
    vec4 sum = vec4(0.0);
    for (int i = 0; i < 4; i++) sum += textureLod(u_cloudDome, vec3(at + side * vec2(i < 2 ? -1.0 : 1.0, (i & 1) == 0 ? -1.0 : 1.0), layer), 0.0);
    return sum * 0.25 * vec4(SCALE, SCALE, 1.0, 1.0);
}

vec4 cloudsAt(vec3 viewDir) {
    const float HEIGHT = 2.0;
    vec3 ice = onLayer(viewDir, ICE_HEIGHT);
    vec2 dx = dFdx(ice.xy), dy = dFdy(ice.xy);
    float blur = 0.25 * log2(max(dot(dx, dx) * dot(dy, dy), 1e-24)) + log2(u_cloudShape.x * 512.0) - 2.0;
    if (viewDir.y <= 0.0) return vec4(0.0);

    float forward = max(dot(viewDir, u_cloudSun), 0.0);
    forward *= forward; forward *= forward;
    vec3 place = viewDir * onLayer(viewDir, HEIGHT).z;
    vec4 lit = mix(domeAt(place, u_cloudDomeMoved.xy, u_cloudDomeShown.x), domeAt(place, u_cloudDomeMoved.zw, u_cloudDomeShown.y), u_cloudDomeShown.z);
    vec3 color = (u_cloudLight * lit.r + u_cloudShade * lit.g) / max(lit.a, 1e-4);
    vec4 thin = iceAt(ice, max(blur, 0.0), forward);
    blocked = max(lit.b, thin.a * 0.95);
    return overIce(color, lit.a, thin);
}

float cloudOpacity() {
    return 1.0;
}
`,"assets/shaders/sky/cloud-volume.frag":`#version 300 es
precision highp float;

// Clouds with a volume, over the whole sky (CloudDome): goes through them from
// the ground and adds up the light they send. Where they are is where the flat
// ones and their shadow are. Distances are in kilometres.
in vec2 v_uv;
out vec4 fragColor;

@INCLUDE_SKY_CLOUD_PUFFS_FUNC
@INCLUDE_SKY_CLOUD_DOME_FUNC
uniform highp sampler3D u_cloudNoise;  // CloudNoise
uniform vec3 u_cloudSun;               // towards what lights them
uniform float u_cloudHeight;           // from their base to their tops
uniform float u_cloudSize;             // how wide they are: 1 with the default settings
uniform float u_turn;                  // another for each picture: where the steps start

const float PLANET = 6360.0, BASE = 1.3, SEEN = 45.0, SCALE = 2.5;
const int STEPS = 96, LIGHT_STEPS = 5;
const float LARGE = 1.0 / 36.0, SMALL = 0.25; // of the way through; of a large step, in clouds

float toHeight(vec3 way, float height) {
    float down = PLANET * way.y;
    return sqrt(down * down + 2.0 * PLANET * height + height * height) - down;
}

// How high a place is in the layer, from 0 to 1.
float heightAt(vec3 at) {
    return (at.y + dot(at.xz, at.xz) / (2.0 * PLANET) - BASE) / u_cloudHeight;
}

// How dense they are, from 0 to 1. \`fine\`: with the small lumps of their edges.
float densityAt(vec3 at, float high, float blur, bool fine) {
    if (high <= 0.0 || high >= 1.0) return 0.0;
    float thick = puffsAt(at.xz + u_cloudMove.xy, blur);
    if (thick <= 0.0) return 0.0;
    vec3 p = vec3(at.x + u_cloudMove.x, high * u_cloudHeight, at.z + u_cloudMove.y) * u_cloudShape.x * 14.0;
    vec4 lumps = textureLod(u_cloudNoise, p * 0.16 + vec3(0.0, u_cloudMove.z, 0.0), 0.0);
    // Flat under, round over: only their thick middles get to the top.
    float base = smoothstep(0.0, 0.16, high - (lumps.g - 0.5) * 0.12);
    float from = 0.6 * pow(high, 1.3) + 0.24 * (1.0 - base) + 0.06;
    float heads = textureLod(u_cloudNoise, p * 0.4 + vec3(0.3, -u_cloudMove.w, 0.7), 0.0).g;
    float density = thick * 1.2 + (lumps.r - 0.5) * 0.4 + (heads - 0.6) * 0.5 - from;
    if (density <= 0.0) return 0.0;
    density = min(density * 2.6, 1.0);
    if (!fine) return density;
    float small = textureLod(u_cloudNoise, p * 0.83 - vec3(0.0, u_cloudMove.w * 2.0, 0.0), 0.0).g * 0.68
        + textureLod(u_cloudNoise, p.zxy * 2.9, 0.0).g * 0.32;
    // Billows over, wisps under.
    float gone = mix(small, 1.0 - small, smoothstep(0.1, 0.4, high)) * u_cloudShape.w * 1.7 * (1.0 - density * 0.5);
    return clamp((density - gone) / max(1.0 - gone, 0.05), 0.0, 1.0);
}

float lobe(float facing, float g) {
    return (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * facing, 1.5);
}

// What of the sun gets to a place and is sent on: light goes on bouncing in
// clouds, which is as if some of it went through them with less in its way.
float sunlightAt(vec3 at, float facing, float absorbs, float blur) {
    float through = 0.0, from = 0.0, to = 0.06 * u_cloudSize;
    for (int i = 0; i < LIGHT_STEPS; i++) {
        vec3 p = at + u_cloudSun * mix(from, to, 0.5);
        through += densityAt(p, heightAt(p), blur + 1.0, false) * (to - from);
        from = to;
        to *= 2.1;
    }
    through *= absorbs;
    float light = 0.0, strength = 1.0, less = 1.0, bend = 1.0;
    for (int i = 0; i < 3; i++) {
        light += strength * exp(-through * less) * mix(lobe(facing, -0.2 * bend), lobe(facing, 0.75 * bend), 0.45);
        strength *= 0.55; less *= 0.3; bend *= 0.5;
    }
    return light * 0.75;
}

void main() {
    vec3 way = fromDome(v_uv);
    float from = toHeight(way, BASE), to = min(toHeight(way, BASE + u_cloudHeight), from + max(14.0 * u_cloudSize, 5.0));
    float large = (to - from) * LARGE, facing = dot(way, u_cloudSun);
    float absorbs = 17.0 * u_cloudShape.z / u_cloudSize; // small ones are as thick to look at
    // The size of a texel up there chooses the map's level.
    float blur = max(log2(from * 0.0016 * u_cloudShape.x * 512.0), 0.0);
    // Where each texel starts, so that steps do not show as rings.
    float start = fract(52.9829189 * fract(dot(gl_FragCoord.xy + u_turn * 5.588238, vec2(0.06711056, 0.00583715))));

    vec2 light = vec2(0.0);
    float left = 1.0, away = 0.0, seen = 0.0, s = from + start * large * SMALL, step_ = large;
    int empty = 0;
    for (int i = 0; i < STEPS && left > 0.02 && s < to; i++) {
        vec3 at = way * s;
        float high = heightAt(at), density = densityAt(at, high, blur, true);
        // Large steps until there is a cloud, then back, and small ones until well out of it.
        if (density <= 0.0) {
            if (step_ < large && ++empty > 6) step_ = large;
            s += step_;
            continue;
        }
        empty = 0;
        if (step_ == large) {
            step_ = large * SMALL;
            s -= large - step_;
            continue;
        }
        float kept = exp(-density * absorbs * step_);
        float sun = sunlightAt(at, facing, absorbs, blur);
        // The edges towards the sun send less of it back: there is little yet to send it.
        sun *= mix(1.0, 1.0 - exp(-density * 4.0), 0.5 * (1.0 - max(facing, 0.0)));
        float sky = mix(0.7, 1.4, high) * mix(1.15, 0.7, density);
        float here = left * (1.0 - kept);
        light += vec2(sun, sky) * here;
        away += s * here;
        seen += here;
        left *= kept;
        s += step_;
    }
    float cover = 1.0 - left;
    cover = cover > 0.97 ? 1.0 : cover;
    // Far ones go into the air.
    float air = exp(-away / max(seen, 1e-4) / SEEN) * smoothstep(0.0, 0.03, way.y);
    fragColor = vec4(light / max(seen, 1e-4) * cover * air / SCALE, cover, cover * air);
}
`,"assets/shaders/sky/clouds.glsl":`uniform float u_cloudTiling;
uniform float u_weatherCondition;  // 0 clear, 1 storm
uniform float u_cloudSparsity;
uniform vec3 u_cloudOffset;        // where the wind and the seed put them
uniform int u_cloudOctaves;
uniform float u_cloudEdgeSoftness;
uniform vec3 u_cloudLight;         // their colours (CloudColoring)
uniform vec3 u_cloudShade;

// Layers of noise, each twice as fine and half as strong. From 0 to 1, whatever their number.
float cloudLayers(vec3 p) {
    float value = 0.0, strength = 0.5, total = 0.0;
    for (int i = 0; i < u_cloudOctaves; i++) {
        value += strength * skyNoise(p);
        total += strength;
        strength *= 0.5;
        p *= 2.05;
    }
    return value / total;
}

// The clouds' colour, and in alpha how much of the sky they cover.
vec4 cloudsAt(vec3 viewDir) {
    // Keeps the cover the sky has always had with its default settings.
    const float COVER = 1.286;

    float edgeFade = smoothstep(0.01, 0.15, viewDir.y);
    if (edgeFade <= 0.0) return vec4(0.0);

    // A flat layer, and around the zenith a dome, where the layer would show its grid.
    vec2 uv = viewDir.xz / (viewDir.y + 0.001) * u_cloudTiling;
    float noise = COVER * cloudLayers(vec3(uv.x, 0.0, uv.y) + u_cloudOffset);
    float zenith = max(0.8 * viewDir.y * viewDir.y * viewDir.y - 0.01, 0.0);
    if (zenith > 0.0) {
        vec3 p = viewDir * (u_cloudTiling * 2.5) + u_cloudOffset;
        noise = mix(noise, (0.5 * skyNoise(p) + 0.25 * skyNoise(p * 2.05)) / 0.75, zenith);
    }

    float base = mix(0.75, 0.15, u_weatherCondition);
    float from = clamp(base + u_cloudSparsity * (1.0 - base), 0.0, 0.98);
    float soft = clamp(u_cloudEdgeSoftness, 0.0, 1.0);
    float spread = mix(0.35, 0.15, u_weatherCondition) * (1.0 + soft * 0.8);
    float cover = smoothstep(from - soft * 0.05, from + spread, noise) * edgeFade;
    if (cover <= 0.0) return vec4(0.0);

    blocked = cover * 0.95;
    return vec4(mix(u_cloudShade, u_cloudLight, smoothstep(0.2, 0.8, noise)), cover);
}

// How much of what is behind them clouds hide at most.
float cloudOpacity() {
    return mix(0.75, 0.98, u_weatherCondition);
}
`,"assets/shaders/sky/cube-panorama.frag":`#version 300 es
precision highp float;

// The six sides of a cubemap as one picture of the whole sky, laid out as
// panorama.glsl reads it: its middle towards -Z, its first row up.
uniform samplerCube u_cube;
uniform vec2 u_size;
out vec4 fragColor;

void main() {
    vec2 at = gl_FragCoord.xy / u_size;
    float turn = (at.x - 0.5) * 6.2831853, down = at.y * 3.14159265;
    vec3 color = textureLod(u_cube, vec3(sin(turn) * sin(down), cos(down), -cos(turn) * sin(down)), 0.0).rgb;
    // To linear: the picture is written as sRGB again.
    fragColor = vec4(mix(color / 12.92, pow((color + 0.055) / 1.055, vec3(2.4)), step(0.04045, color)), 1.0);
}
`,"assets/shaders/sky/moon.glsl":`uniform vec3 u_moonDirection;
uniform vec4 u_moonColor;
uniform float u_moonSize;        // cosine of the disc's radius
uniform float u_moonFalloff;
uniform float u_moonPhase;       // 0 full, 0.5 new
uniform vec3 u_moonLight;        // where its light comes from, by the phase
uniform vec2 u_moonSpin;         // sine and cosine of its turn
uniform float u_moonEarthshine;
uniform float u_moonTerminatorSoftness;

// Squared sine of the angle to the moon's middle, and of its radius.
float fromMoon(vec3 viewDir) {
    float facing = max(0.0, dot(viewDir, u_moonDirection));
    return 1.0 - facing * facing;
}

float moonRadius() {
    return 1.0 - u_moonSize * u_moonSize;
}

vec3 drawMoon(vec3 sky, vec3 viewDir, vec4 clouds) {
    const float HALO = 0.015;

    float away = fromMoon(viewDir), radius = moonRadius();
    if (away >= radius + HALO || viewDir.y < -0.01) return sky;
    float above = aboveHorizon(viewDir);
#ifdef ATMOSPHERE
    vec3 glow = u_moonColor.rgb * 0.05 * above * pow(1.0 - max(away - radius, 0.0) / HALO, 3.0) * smoothstep(-1.0, 1.0, dot(u_moonLight, u_moonDirection)) * (1.0 - clouds.a * 0.7);
    if (away > radius * 1.1) return sky + glow;
    sky += glow * blocked;         // through clouds there is only its glow, also where it is
#else
    if (away > radius) return mix(sky, u_horizonColor.rgb, 0.1 * above * (1.0 - (away - radius) / HALO));
#endif

    float facing = dot(viewDir, u_moonDirection);
    vec3 normal = normalize(viewDir + u_moonDirection * (sqrt(max(0.0, radius - away)) - facing));
    float lit = smoothstep(-u_moonTerminatorSoftness, u_moonTerminatorSoftness, dot(normal, u_moonLight));

    vec3 turned = normal;
    turned.xz = vec2(normal.x * u_moonSpin.y - normal.z * u_moonSpin.x, normal.x * u_moonSpin.x + normal.z * u_moonSpin.y);
    float seas = skyPatches(turned * 3.5);
    float detail = skyPatches((turned + seas * 0.15) * 12.0);
    vec3 ground = u_moonColor.rgb * mix(0.3, 1.1, smoothstep(0.25, 0.55, mix(seas, detail, 0.35)));
    ground += smoothstep(0.68, 0.72, detail) * 0.25;
    ground *= mix(u_moonEarthshine, 1.0, lit);

#ifdef ATMOSPHERE
    // Its light adds to the sky's: by day its dark side is the sky's blue.
    return sky + ground * smoothstep(u_moonSize - u_moonFalloff, u_moonSize + u_moonFalloff, facing) * above * (1.0 - blocked);
#endif

    float low = 1.0 - max(0.0, viewDir.y);
    ground = mix(ground, sky, mix(0.15, 0.65, low * low));

    float edge = smoothstep(u_moonSize - u_moonFalloff, u_moonSize, facing);
    float seen = edge * mix(u_moonEarthshine, 1.0, smoothstep(0.4, 0.6, cos(u_moonPhase * 6.2831853) * 0.5 + 0.5));
    vec3 moon = mix(mix(sky, ground, seen), clouds.rgb, clouds.a * 0.9);
    return mix(sky, moon, above);
}
`,"assets/shaders/sky/noise.glsl":`// The sky's noise, read from a small texture (SkyNoise) instead of worked out:
// a texel holds the values of the four corners of its cell at that height, so
// two reads give all eight, blended here in full precision (the GPU's own
// filtering has 256 steps, which show on clouds this large).
uniform highp sampler3D u_skyNoise;

float skyNoise(vec3 p) {
    ivec3 cell = ivec3(floor(p));
    vec3 f = fract(p), u = f * f * (3.0 - 2.0 * f);
    vec4 low = texelFetch(u_skyNoise, cell & 31, 0);
    vec4 high = texelFetch(u_skyNoise, (cell + ivec3(0, 0, 1)) & 31, 0);
    vec4 corners = mix(low, high, u.z);
    vec2 rows = mix(corners.xz, corners.yw, u.x);
    return mix(rows.x, rows.y, u.y);
}

// Three layers, each finer and fainter. From 0 to 0.875.
float skyPatches(vec3 p) {
    float value = 0.5 * skyNoise(p);
    p *= 2.5;
    value += 0.25 * skyNoise(p);
    p *= 2.5;
    return value + 0.125 * skyNoise(p);
}
`,"assets/shaders/sky/panorama.glsl":`// A picture of the whole sky, twice as wide as high. Its middle is towards -Z.
uniform sampler2D u_panorama;
uniform vec4 u_panoramaLook;    // turn (parts of one), exposure, its width in texels, the brightest it may be

vec3 panoramaAt(vec3 viewDir) {
    vec2 uv = vec2(atan(viewDir.x, -viewDir.z) / 6.2831853 + 0.5 - u_panoramaLook.x, acos(clamp(viewDir.y, -1.0, 1.0)) / 3.14159265);
    // By the angle of a pixel: by \`uv\` there would be a line where it starts again.
    float blur = log2(max(length(fwidth(viewDir)) * 0.7 * u_panoramaLook.z / 6.2831853, 1.0));
    return min(textureLod(u_panorama, uv, blur).rgb, vec3(u_panoramaLook.w)) * u_panoramaLook.y;
}
`,"assets/shaders/sky/star-field.glsl":`// The stars of a sky with an atmosphere: few bright and many faint ones, each
// with its colour, and the Milky Way.
uniform float u_starIntensity;
uniform float u_starScale;
uniform float u_starSparsity;
uniform mat3 u_starRotation;
uniform float u_starFade;       // 0 by day, 1 at night
uniform float u_starTime;
uniform vec2 u_starLook;        // how much they twinkle, and how much of the Milky Way shows

// Four numbers for a cell of a side of the cube the sky is cut into, read from the sky's noise.
vec4 starNumbers(ivec2 cell, int side) {
    ivec2 block = cell >> 5;
    return texelFetch(u_skyNoise, ivec3(cell & 31, (side * 5 + block.x * 7 + block.y * 11) & 31), 0);
}

// One size of stars: \`cells\` along a side, of which \`some\` have one.
vec3 starLayer(vec3 direction, float cells, float some, float pixel, float low) {
    vec3 size = abs(direction);
    int side = size.x > size.y && size.x > size.z ? 0 : size.y > size.z ? 1 : 2;
    vec3 turned = side == 0 ? direction.yzx : side == 1 ? direction.zxy : direction;
    vec2 at = turned.xy / abs(turned.z) * 0.5 * cells;
    ivec2 cell = ivec2(floor(at));
    vec4 star = starNumbers(cell, side * 2 + (turned.z > 0.0 ? 1 : 0) + int(cells));
    if (star.x > some) return vec3(0.0);

    // Away from the cell's edges, or they would be cut.
    vec2 middle = (vec2(cell) + 0.2 + 0.6 * star.yz) / cells * 2.0;
    // Never smaller than a pixel: fainter instead, or they would come and go as the view turns.
    const float SIZE = 0.0011;
    float drawn = max(SIZE, pixel * 0.85);
    vec3 off = turned - normalize(vec3(middle, sign(turned.z)));
    float away = dot(off, off) / (drawn * drawn);
    if (away > 4.0) return vec3(0.0);
    float shine = star.x / some;
    float light = (0.12 + 2.2 * pow(shine, 7.0)) * min(SIZE * SIZE / (drawn * drawn) * 1.6, 1.0) * exp(-away * 2.0);
    light *= 1.0 + u_starLook.x * mix(0.25, 0.8, low) * sin(u_starTime * (3.0 + 6.0 * star.w) + star.y * 40.0);
    vec3 color = star.w < 0.5 ? mix(vec3(1.0, 0.72, 0.5), vec3(1.0, 0.97, 0.92), star.w * 2.0) : mix(vec3(1.0, 0.97, 0.92), vec3(0.66, 0.78, 1.0), star.w * 2.0 - 1.0);
    return color * max(light, 0.0);
}

vec3 milkyWay(vec3 direction) {
    const vec3 POLE = vec3(0.4575, 0.5083, 0.7295), HEART = vec3(0.7433, -0.6689, 0.0);
    float off = dot(direction, POLE), heart = 0.5 + 0.5 * dot(direction, HEART);
    float far = off * off * mix(60.0, 22.0, heart);
    if (far > 4.0) return vec3(0.0);
    float band = exp(-far);
    float patches = 0.55 * skyNoise(direction * 5.0) + 0.3 * skyNoise(direction * 13.0), dust = 0.55 * skyNoise(direction * 8.0 + 11.0) + 0.3 * skyNoise(direction * 21.0);
    float light = band * (0.3 + 1.4 * patches) * (0.45 + 0.9 * heart);
    light *= 1.0 - 0.75 * smoothstep(0.38, 0.6, dust) * exp(-off * off * 130.0);
    return mix(vec3(0.6, 0.72, 1.0), vec3(1.0, 0.86, 0.7), heart * band) * light * 0.07;
}

vec3 drawStars(vec3 sky, vec3 viewDir) {
    float pixel = length(fwidth(viewDir));
    // The air near the horizon hides them.
    float seen = smoothstep(0.0, 0.3, viewDir.y) * u_starFade;
    if (seen <= 0.0) return sky;
    vec3 direction = u_starRotation * viewDir;
    float low = 1.0 - viewDir.y, some = clamp(15.0 / u_starSparsity, 0.0, 1.0);
    vec3 light = starLayer(direction, floor(u_starScale * 0.13), some * 0.5, pixel, low) + starLayer(direction, floor(u_starScale * 0.4), some, pixel, low) * 0.4;
    light *= u_starIntensity / 3.0;
    if (u_starLook.y > 0.0) light += milkyWay(direction) * u_starLook.y;
    return sky + light * seen;
}
`,"assets/shaders/sky/stars.glsl":`uniform float u_starIntensity;
uniform float u_starScale;
uniform float u_starSparsity;
uniform mat3 u_starRotation;
uniform float u_starFade;       // 0 by day, 1 at night

vec3 drawStars(vec3 sky, vec3 viewDir) {
    const float PATCH_SIZE = 2.9;  // of the crowded parts of the sky
    const float PATCH_CUT = 0.35;  // under this the sky is nearly empty

    float horizonFade = smoothstep(0.04, 0.25, viewDir.y);
    if (horizonFade <= 0.0 || u_starFade <= 0.0) return sky;

    vec3 direction = u_starRotation * viewDir;
    vec3 cell = floor(direction * u_starScale);
    float fromCenter = length(fract(direction * u_starScale) - 0.5);
    if (fromCenter >= 0.4) return sky;

    // Only the brightest show in the twilight.
    float night = 1.0 - smoothstep(-0.2, 0.1, u_sunDirection.y);
    float star = pow(hash3D(cell), mix(45.0, u_starSparsity, night)) * (1.0 - smoothstep(0.0, 0.4, fromCenter));
    if (star <= 0.0001) return sky;

    star *= mix(0.1, 1.0, smoothstep(PATCH_CUT, PATCH_CUT + 0.3, skyPatches(direction * PATCH_SIZE)));
    star *= horizonFade * u_starFade * mix(0.5, u_starIntensity, night);

    float kind = hash3D(cell + vec3(12.34, 56.78, 90.12));
    vec3 color = vec3(0.98, 0.98, 1.0);
    if (kind <= 0.35) color = mix(color, vec3(0.75, 0.88, 1.0), 0.5);
    else if (kind >= 0.75) color = mix(color, vec3(1.0, 0.92, 0.78), 0.4);
    return max(sky, color * star);
}
`,"assets/shaders/sky/sun-disc.glsl":`// The sun of a sky with an atmosphere: its disc, darker and redder at the edge.
// The light around it is in the air already.
uniform int u_useSun;       // 2: without the disc
uniform vec4 u_sunTint;     // rgb: what the air leaves of its colour; w: and of its strength
uniform float u_sunRadius;  // radians

vec3 drawSun(vec3 viewDir) {
    if (u_useSun == 2) return vec3(0.0);
    float away = distance(viewDir, u_sunDirection), soft = fwidth(away) + u_sunRadius * 0.02;
    if (away > u_sunRadius + 0.35) return vec3(0.0);
    float above = aboveHorizon(viewDir);

    float from = min(away / u_sunRadius, 1.0), facing = sqrt(1.0 - from * from);
    vec3 disc = pow(vec3(max(facing, 0.02)), vec3(0.35, 0.45, 0.6)) * mix(1.6, 10.0, u_sunTint.w);
    disc *= 1.0 - smoothstep(u_sunRadius - soft, u_sunRadius + soft, away);
    // What eyes and lenses spread.
    float glow = exp(-max(away - u_sunRadius, 0.0) * 16.0) * 0.4 * mix(0.4, 1.0, u_sunTint.w);
    return (disc + glow) * u_sunTint.rgb * above;
}
`,"assets/shaders/sky/sun-rays-add.frag":`#version 300 es
precision highp float;

// The rays of the sun over the picture (SunRaysEffect).
in vec2 v_uv;
out vec4 fragColor;

uniform sampler2D u_screenTexture;
uniform sampler2D u_sunRays;
uniform highp sampler2D u_depth;
uniform vec3 u_sunLight;
uniform vec2 u_range;                  // the camera's near and far planes

void main() {
    vec4 color = texture(u_screenTexture, v_uv);
    // What is near has little lit air before it.
    float depth = texture(u_depth, v_uv).r;
    float far = u_range.x * u_range.y / (u_range.y - depth * (u_range.y - u_range.x));
    float air = 0.3 + 0.7 * (1.0 - exp(-far / 120.0));
    fragColor = vec4(color.rgb + u_sunLight * texture(u_sunRays, v_uv).r * air, color.a);
}
`,"assets/shaders/sky/sun-rays.frag":`#version 300 es
precision highp float;

// How much of the bright sky around the sun each pixel has between it and the
// sun on the screen (SunRaysEffect). Drawn small and twice: first with steps of the
// whole way, then with the small ones between them.
in vec2 v_uv;
out vec4 fragColor;

uniform sampler2D u_screenTexture;     // the scene, then the first picture
uniform highp sampler2D u_depth;
uniform vec3 u_sunAt;                  // where it is (uv), and the picture's width over its height
uniform float u_bright;                // the light of an open sky near the sun; 0: the second time
const int STEPS = 10;

// Only the sky is as far as that.
float openAt(vec2 uv) {
    vec2 away = (uv - u_sunAt.xy) * vec2(u_sunAt.z, 1.0);
    float near = 1.0 - smoothstep(0.0, 0.75, length(away));
    if (near <= 0.0 || textureLod(u_depth, uv, 0.0).r < 0.999999) return 0.0;
    float light = dot(textureLod(u_screenTexture, uv, 0.0).rgb, vec3(0.2126, 0.7152, 0.0722));
    return near * smoothstep(0.55, 1.3, light / u_bright);
}

void main() {
    bool first = u_bright > 0.0;
    vec2 way = (u_sunAt.xy - v_uv) * (first ? 0.95 : 0.95 / float(STEPS));
    float start = first ? 0.5 : fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float sum = 0.0, all = 0.0;
    for (int i = 0; i < STEPS; i++) {
        float t = (float(i) + start) / float(STEPS), weight = first ? 1.0 - 0.6 * t : 1.0;
        vec2 uv = v_uv + way * t;
        all += weight;
        if (uv != clamp(uv, 0.0, 1.0)) continue;
        sum += weight * (first ? openAt(uv) : textureLod(u_screenTexture, uv, 0.0).r);
    }
    fragColor = vec4(sum / all, 0.0, 0.0, 1.0);
}
`,"assets/shaders/sky/sun.glsl":`uniform int u_useSun;       // 2: only the light around it, without the disc
uniform float u_sunSize;    // cosine of the disc's radius
uniform float u_sunFalloff;
uniform vec4 u_sunTint;     // rgb: the disc is multiplied by it; w: how much haze to draw around it
uniform float u_sunGlow;    // the light around it: 1 while it is up, 0 well after it sets

vec3 drawSun(vec3 viewDir) {
    const vec3 CORE = vec3(1.0, 0.98, 0.95), EDGE = vec3(1.0, 0.65, 0.28), HAZE = vec3(0.92, 0.42, 0.3);
    const float REACH = 0.7;             // cosine of how far its light goes
    const float AT_REACH = 0.0138413;    // pow(REACH, 12.0): taken off, or the light would end in a line

    float facing = dot(viewDir, u_sunDirection);
    if (facing < REACH || viewDir.y < -0.15) return vec3(0.0);

    // The light in the air thins out under the horizon; the disc and what is close around it are cut there.
    float wide = (pow(facing, 12.0) - AT_REACH) / (1.0 - AT_REACH) * 0.25;
    vec3 haze = wide * u_sunGlow * smoothstep(-0.15, 0.0, viewDir.y) * HAZE * u_sunColor.rgb * u_sunTint.w;
    if (u_useSun == 2) return haze;

    float above = aboveHorizon(viewDir);
    if (above <= 0.0) return haze;
    float core = smoothstep(u_sunSize - u_sunFalloff, u_sunSize, facing);
    float corona = pow(facing, 180.0) * 0.65 * u_sunGlow;
    vec3 around = cross(viewDir, u_sunDirection);
    float angle = atan(around.y, around.x);
    float rays = max(0.0, sin(angle * 9.0) * sin(angle * 15.0 + 1.2) * cos(angle * 4.0)) * pow(facing, 450.0) * 0.45 * u_sunGlow;
    vec3 coronaColor = mix(HAZE, mix(EDGE, CORE, core), smoothstep(0.0, 0.3, corona + core));
    return (core * CORE + corona * coronaColor + rays * EDGE) * u_sunTint.rgb * above + haze;
}
`,"assets/shaders/sprites/occluder.frag":`#version 300 es
precision highp float;

// How much a 2D shadow caster blocks the light here: the alpha of its picture
// (sprites and tiles, placed by the frame's uv scale and offset), or all of it
// (sprite shapes). Masks are blended with MAX.
uniform sampler2D u_mainTex;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
uniform int u_textured;

in vec2 v_uv;
out vec4 fragColor;

void main() {
    float a = u_textured == 1 ? texture(u_mainTex, v_uv * u_uvScale + u_uvOffset).a : 1.0;
    if (a < 0.05) discard;
    fragColor = vec4(a);
}
`,"assets/shaders/sprites/occluder.vert":`#version 300 es
precision highp float;

// A 2D shadow caster in the occlusion mask (Shadows2DPass): its own matrix,
// then the mask's area as the view.
uniform mat4 u_area;
uniform mat4 u_worldMatrix;

in vec3 a_position;
in vec2 a_uv;

out vec2 v_uv;

void main() {
    v_uv = a_uv;
    gl_Position = u_area * u_worldMatrix * vec4(a_position, 1.0);
}
`,"assets/shaders/sprites/sprite.frag":`#version 300 es
precision highp float;

// Sprites, tilemaps and sprite shapes (SpriteShader). The image is tinted by
// the colour; when lit, the scene's lights light it in the XY plane: their
// distance across the plane counts, not their depth, and the surface faces
// every light, and (2D shadows) what casts shadows between them blocks it. A sprite shape's edge vertices (normal facing -z: the mesh's
// own normals, kept) read the edge texture, the others the main one.

uniform vec4 u_matColor;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
uniform sampler2D u_mainTex;
uniform sampler2D u_edgeTex;
uniform int u_lit;
uniform int u_hasEdge;
uniform float u_id;

in vec2 v_uv;
in vec3 v_position;
in vec3 v_normal;

out vec4 fragColor;

@INCLUDE_LIGHTS_BLOCK

// 2D shadows (Shadows2DPass): a mask of what blocks the light over an area of
// the plane (x, y, width, height), and how much each light is blocked (0: no
// shadows), in the order of the lights block.
uniform sampler2D u_shadow2D;
uniform vec4 u_shadow2DArea;
uniform int u_shadow2DOn;
uniform float u_pointShadow2D[20];
uniform float u_spotShadow2D[20];

float occlusionAt(vec2 p) {
    vec2 uv = (p - u_shadow2DArea.xy) / u_shadow2DArea.zw;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
    return texture(u_shadow2D, uv).r;
}

// The light left at p from a light at \`light\`: walks the mask towards it. The
// caster p stands in does not count (a wall lights its own face), nor what is
// right at the light (a torch on a wall).
float shadow2D(vec2 p, vec2 light, float strength) {
    if (u_shadow2DOn == 0 || strength <= 0.0) return 1.0;
    vec2 d = light - p;
    float len = length(d);
    if (len < 0.0001) return 1.0;
    int steps = int(clamp(len * 8.0, 8.0, 64.0));
    float stop = max(0.0, 1.0 - 0.3 / len);
    bool outside = occlusionAt(p) < 0.5;
    float block = 0.0;
    for (int s = 1; s < 64; s++) {
        if (s >= steps) break;
        float t = float(s) / float(steps);
        if (t > stop) break;
        float o = occlusionAt(p + d * t);
        if (!outside) {
            outside = o < 0.5;
            continue;
        }
        block = max(block, o);
        if (block > 0.99) break;
    }
    return 1.0 - block * strength;
}

// 1 at the light, 0 at its range, smooth on the way (as the 3D lights).
float window2D(float distance, float range) {
    if (range <= 0.0) return 1.0;
    float r = distance / range;
    float w = clamp(1.0 - r * r * r * r, 0.0, 1.0);
    return w * w;
}

float attenuation2D(vec4 atten, float distance, float range) {
    return window2D(distance, range) / max(atten.x + atten.y * distance + atten.z * distance * distance, 0.0001);
}

vec3 light2D(vec2 p) {
    vec3 light = u_lightAmbient.rgb;
    for (int i = 0; i < u_lightCounts.x; i++) light += u_dirColor[i].rgb;
    for (int i = 0; i < u_lightCounts.y; i++) {
        float d = distance(p, u_pointPosition[i].xy);
        float a = attenuation2D(u_pointAtten[i], d, u_pointPosition[i].w);
        if (a > 0.0) light += u_pointColor[i].rgb * a * shadow2D(p, u_pointPosition[i].xy, u_pointShadow2D[i]);
    }
    for (int i = 0; i < u_lightCounts.z; i++) {
        vec2 toPixel = p - u_spotPosition[i].xy;
        float d = length(toPixel);
        float cone = 1.0;
        vec2 aim = u_spotDirection[i].xy;
        // A spot that looks along z (into the picture) lights all around.
        if (length(aim) > 0.001 && d > 0.0001) {
            float c = dot(toPixel / d, normalize(aim));
            cone = smoothstep(u_spotCone[i].y, u_spotCone[i].x, c);
        }
        float a = cone * attenuation2D(u_spotAtten[i], d, u_spotPosition[i].w);
        if (a > 0.0) light += u_spotColor[i].rgb * a * shadow2D(p, u_spotPosition[i].xy, u_spotShadow2D[i]);
    }
    return light;
}

void main() {
    vec2 uv = v_uv * u_uvScale + u_uvOffset;
    vec4 texel = (u_hasEdge == 1 && v_normal.z < 0.0) ? texture(u_edgeTex, v_uv) : texture(u_mainTex, uv);
    vec4 color = texel * u_matColor;
    // Textures and colours are sRGB; the scene is drawn in linear colour.
    vec3 linear = pow(color.rgb, vec3(2.2));
    if (u_lit == 1) linear *= light2D(v_position.xy);
    fragColor = vec4(linear, color.a);
}
`,"assets/shaders/tools/bitangent.frag":`#version 300 es
precision mediump float;

#define MAX_DIRECTIONAL_LIGHTS 5 // Max number of directional lights
#define MAX_POINT_LIGHTS 20       // Max number of point lights
#define MAX_SPOT_LIGHTS 20        // Max number of spot lights

uniform vec4 u_matColor;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
uniform sampler2D u_mainTex;
uniform sampler2D u_normalMap; // New: Uniform for the normal map texture



in vec2 v_uv;
in vec3 v_normal; // Interpolated normal (from vertex shader)
in vec3 v_position; // Crucial for point and spot lights: fragment's world position
// New: Tangent and Bitangent vectors from the vertex shader for TBN matrix
in vec3 v_tangent;
in vec3 v_bitangent;

out vec4 fragColor;

void main() {
  vec2 uv = (v_uv * u_uvScale) + u_uvOffset;
 fragColor = vec4(v_bitangent,1);
}
`,"assets/shaders/tools/normal.frag":`#version 300 es
precision mediump float;

#define MAX_DIRECTIONAL_LIGHTS 5 // Max number of directional lights
#define MAX_POINT_LIGHTS 20       // Max number of point lights
#define MAX_SPOT_LIGHTS 20        // Max number of spot lights

uniform vec4 u_matColor;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
uniform sampler2D u_mainTex;
uniform sampler2D u_normalMap; // New: Uniform for the normal map texture



in vec2 v_uv;
in vec3 v_normal; // Interpolated normal (from vertex shader)
in vec3 v_position; // Crucial for point and spot lights: fragment's world position
// New: Tangent and Bitangent vectors from the vertex shader for TBN matrix
in vec3 v_tangent;
in vec3 v_bitangent;

out vec4 fragColor;

void main() {
  vec2 uv = (v_uv * u_uvScale) + u_uvOffset;

  vec4 sampledTexColor = texture(u_mainTex, uv);
  vec4 baseColor = sampledTexColor * u_matColor;


  // fragColor = vec4(uv,0,1);
  fragColor = vec4(v_normal,1);
  // fragColor = vec4(v_bitangent,1);
  // fragColor = vec4(v_tangent * 0.5 + 0.5, 1.0);
  // fragColor = vec4(v_bitangent * 0.5 + 0.5, 1.0);

}
`,"assets/shaders/tools/tangent.frag":`#version 300 es
precision mediump float;

#define MAX_DIRECTIONAL_LIGHTS 5 // Max number of directional lights
#define MAX_POINT_LIGHTS 20       // Max number of point lights
#define MAX_SPOT_LIGHTS 20        // Max number of spot lights

uniform vec4 u_matColor;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
uniform sampler2D u_mainTex;
uniform sampler2D u_normalMap; // New: Uniform for the normal map texture



in vec2 v_uv;
in vec3 v_normal; // Interpolated normal (from vertex shader)
in vec3 v_position; // Crucial for point and spot lights: fragment's world position
// New: Tangent and Bitangent vectors from the vertex shader for TBN matrix
in vec3 v_tangent;
in vec3 v_bitangent;

out vec4 fragColor;

void main() {
  vec2 uv = (v_uv * u_uvScale) + u_uvOffset;
  fragColor = vec4(v_tangent, 1.0);
}
`,"assets/shaders/tools/uv.frag":`#version 300 es
precision mediump float;

#define MAX_DIRECTIONAL_LIGHTS 5 // Max number of directional lights
#define MAX_POINT_LIGHTS 20       // Max number of point lights
#define MAX_SPOT_LIGHTS 20        // Max number of spot lights

uniform vec4 u_matColor;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
uniform sampler2D u_mainTex;
uniform sampler2D u_normalMap; // New: Uniform for the normal map texture



in vec2 v_uv;
in vec3 v_normal; // Interpolated normal (from vertex shader)
in vec3 v_position; // Crucial for point and spot lights: fragment's world position
// New: Tangent and Bitangent vectors from the vertex shader for TBN matrix
in vec3 v_tangent;
in vec3 v_bitangent;

out vec4 fragColor;

void main() {
  vec2 uv = (v_uv * u_uvScale) + u_uvOffset;

  vec4 sampledTexColor = texture(u_mainTex, uv);
  vec4 baseColor = sampledTexColor * u_matColor;


  fragColor = vec4(uv,0,1);

}
`,"assets/shaders/vertex/default.vert":`#version 300 es

// This replaces individual camera uniforms
layout(std140) uniform CameraBlock {
    mat4 u_viewMatrix;
    mat4 u_projectionMatrix;
};

uniform mat4 u_worldMatrix;
uniform mat3 u_worldInverseTransposeMatrix;

uniform float u_time;
uniform vec2 u_screenResolution;

uniform float u_fogDistance;

#ifdef GRAPH_VERTEX
// A shader graph's vertex stage: moves the vertex in the world and turns its
// normal and tangents. The graph shaders add its body after main
// (graph-source.ts, graphVertexSource).
void graphVertex(inout vec3 position, inout vec3 normal, inout vec3 tangent, inout vec3 bitangent, vec2 uv, vec3 objectPosition, vec3 objectNormal);
#endif

#ifdef GRAPH_SHADOW
// Drawing the depth of a shadow view (GraphShadowShader): the light's matrix.
uniform mat4 u_lightMatrix;
#endif

// What a shader graph's pixels ask of the mesh, besides the usual
// (CompiledShaderGraph.inputs).
#ifdef GRAPH_COLOR
in vec4 a_color;
uniform float u_vertexColors; // 0: the mesh has none
out vec4 v_vertexColor;
#endif
#ifdef GRAPH_UV2
in vec2 a_uv2;
uniform float u_vertexUv2; // 0: the mesh has none
out vec2 v_uv2;
#endif
#ifdef GRAPH_OBJECT
out vec3 v_objectPosition;
out vec3 v_objectNormal;
#endif
#ifdef GRAPH_IDS
flat out vec2 v_graphIds;
#endif

in vec3 a_position;
in vec3 a_normal;
in vec2 a_uv;
in vec3 a_tangent;
in vec3 a_bitangent;

#ifdef SKINNED
// Skinning: 4 joints per vertex; the joint matrices are rows of a float
// texture, 4 texels (columns) per joint, written by SkinnedMeshRendererBehaviour.
in uvec4 a_joints;
in vec4 a_weights;
uniform highp sampler2D u_jointTexture;

mat4 jointMatrix(uint joint) {
  int row = int(joint);
  return mat4(
    texelFetch(u_jointTexture, ivec2(0, row), 0),
    texelFetch(u_jointTexture, ivec2(1, row), 0),
    texelFetch(u_jointTexture, ivec2(2, row), 0),
    texelFetch(u_jointTexture, ivec2(3, row), 0));
}

mat4 skinMatrix() {
  return a_weights.x * jointMatrix(a_joints.x)
       + a_weights.y * jointMatrix(a_joints.y)
       + a_weights.z * jointMatrix(a_joints.z)
       + a_weights.w * jointMatrix(a_joints.w);
}
#endif

#ifdef INSTANCED
// Per instance (InstancedMeshRendererBehaviour): position and turn about y,
// then width and height scales, a tint (0.5 = as is) and a phase.
in vec4 a_instanceA;
in vec4 a_instanceB;
out float v_tint;
#endif

#ifdef INSTANCED_FULL
// Per instance (FULL_INSTANCES): position, quaternion, scale and colour.
in vec4 a_instanceA;
in vec4 a_instanceB;
in vec4 a_instanceC;
in vec4 a_instanceD;
out vec4 v_instanceColor;
vec3 instanceTurn(vec3 v) {
  return v + 2.0 * cross(a_instanceB.xyz, cross(a_instanceB.xyz, v) + a_instanceB.w * v);
}
#endif

#ifdef PROP
// Baked props (PackedMeshData): tint (0.5 = as is), wind level (0 still, 1
// the most), wind phase and baked AO per vertex.
in vec4 a_extra;
// Tint, AO and, on grass, how far up the blade it is (its wind level is the square).
out vec3 v_prop;
#endif

#ifdef IMPOSTOR
// Turns the normals in an impostor's photographs to the instance's.
flat out mat3 v_impostor;
#endif

#ifdef ROUND_LIGHT
// Lit as a ball: the height of its centre, its radius and its height above the
// centre (in the mesh's units).
uniform vec3 u_round;
// From the centre, 1 at the outside.
out vec3 v_round;
#endif

#ifdef GRASS_BLADES
// Blades of grass: drawn between two distances (x, y) and shrinking between two
// others (z, w). a_instanceB.w is the slope of their ground (grass-slope.ts).
uniform vec4 u_bladeRange;
// The ground's colour, and how much it changes over large patches (as terrain.frag does).
in vec4 a_instanceC;
uniform vec3 u_cameraPosition;
flat out vec3 v_ground;
@INCLUDE_UTIL_FUNC
#endif

#ifdef FADE
// One look dissolves into another over a distance: where it starts, where it
// ends, and 1 for the look that takes over (0 for the one that leaves).
uniform vec3 u_fade;
uniform vec3 u_cameraPosition;
// How much of the instance is drawn; negative for the look that takes over.
flat out float v_fade;
#endif

#ifdef WIND
// Direction (x, z), strength (m at the top) and speed; bends by the square of
// the uv's v (0 at the foot), or by a prop's wind level.
uniform vec4 u_wind;
#endif

// Outputs to the fragment shader
out vec2 v_uv;
out vec3 v_normal;
out vec3 v_position;
out vec3 v_position_view;
out vec3 v_tangent;
out vec3 v_bitangent;
out float v_fogOffset;

void main() {
#ifdef GRASS_BLADES
  // First of all: most of what another level of detail draws stops here.
  vec3 foot = (u_worldMatrix * vec4(a_instanceA.xyz, 1.0)).xyz;
  float chance = rand(a_instanceA.xz * 7.3), away = distance(foot, u_cameraPosition), change = away * (0.88 + 0.24 * chance);
  float grown = 1.0 - smoothstep(u_bladeRange.z, u_bladeRange.w, away * (0.9 + 0.1 * chance));
  if (change < u_bladeRange.x || change >= u_bladeRange.y || grown <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
#endif
  vec4 localPosition = vec4(a_position, 1.0);
  vec3 localNormal = a_normal;
  vec3 localTangent = a_tangent;
  vec3 localBitangent = a_bitangent;
#ifdef SKINNED
  // Joint matrices are in mesh space, so the world matrices apply after.
  // mat3(skin) is right for normals while bones have no non-uniform scale.
  mat4 skin = skinMatrix();
  localPosition = skin * localPosition;
  localNormal = mat3(skin) * localNormal;
  localTangent = mat3(skin) * localTangent;
  localBitangent = mat3(skin) * localBitangent;
#endif

  // Before the instance's place: each copy's own space.
#if defined(GRAPH_OBJECT) || defined(GRAPH_VERTEX)
  vec3 objectPosition = localPosition.xyz;
  vec3 objectNormal = localNormal;
#endif
#ifdef GRAPH_OBJECT
  v_objectPosition = objectPosition;
  v_objectNormal = objectNormal;
#endif
#ifdef GRAPH_COLOR
  v_vertexColor = u_vertexColors > 0.5 ? a_color : vec4(1.0);
#endif
#ifdef GRAPH_UV2
  v_uv2 = u_vertexUv2 > 0.5 ? a_uv2 : a_uv;
#endif
#ifdef GRAPH_IDS
  v_graphIds = vec2(float(gl_VertexID), float(gl_InstanceID));
#endif

#ifdef INSTANCED
  float ic = cos(a_instanceA.w), isn = sin(a_instanceA.w);
  vec3 p = localPosition.xyz;
  localPosition = vec4((p.x * ic - p.z * isn) * a_instanceB.x + a_instanceA.x, p.y * a_instanceB.y + a_instanceA.y, (p.x * isn + p.z * ic) * a_instanceB.x + a_instanceA.z, 1.0);
  vec3 sn = vec3(localNormal.x / a_instanceB.x, localNormal.y / a_instanceB.y, localNormal.z / a_instanceB.x);
  localNormal = normalize(vec3(sn.x * ic - sn.z * isn, sn.y, sn.x * isn + sn.z * ic));
  vec3 st = localTangent;
  localTangent = vec3(st.x * ic - st.z * isn, st.y, st.x * isn + st.z * ic);
  vec3 sb = localBitangent;
  localBitangent = vec3(sb.x * ic - sb.z * isn, sb.y, sb.x * isn + sb.z * ic);
  float instancePhase = a_instanceB.w;
#ifdef GRASS_BLADES
  vec2 slope = vec2(floor(a_instanceB.w / 4096.0), mod(a_instanceB.w, 4096.0)) / 1024.0 - 2.0;
  localPosition.y = a_instanceA.y + (localPosition.y - a_instanceA.y) * grown + dot(localPosition.xz - a_instanceA.xz, slope);
  localNormal = normalize(localNormal - vec3(slope.x, 0.0, slope.y) * localNormal.y);
  instancePhase = chance * 6.2831853;
  v_ground = a_instanceC.rgb * (1.0 + (noise3D(foot * 0.012) - 0.5) * a_instanceC.w);
#endif
  v_tint = a_instanceB.z;
#endif
#ifdef INSTANCED_FULL
  localPosition = vec4(instanceTurn(localPosition.xyz * a_instanceC.xyz) + a_instanceA.xyz, 1.0);
  // Never 0: what has shrunk away would have no normal.
  localNormal = normalize(instanceTurn(localNormal / max(abs(a_instanceC.xyz), vec3(1e-5))));
  localTangent = instanceTurn(localTangent);
  localBitangent = instanceTurn(localBitangent);
  v_instanceColor = a_instanceD;
#endif
#ifdef PROP
  v_prop = vec3(a_extra.x, a_extra.w, sqrt(max(a_extra.y, 0.0)));
#endif

  // Standard vertex transformations
  vec4 worldPosition = u_worldMatrix * localPosition;
#ifdef WIND
  {
#ifdef PROP
    // Baked: grass blades carry v squared, trees their branch level.
    float bend = a_extra.y;
#else
    float bend = a_uv.y * a_uv.y;
#endif
#ifdef INSTANCED
    float phase = instancePhase;
#else
    float phase = 0.0;
#endif
#ifdef PROP
    phase += a_extra.z;
#endif
#ifdef GRASS_BLADES
    // Short blades hardly bend.
    bend *= min(a_instanceB.y * 2.0, 1.2) * grown;
#endif
    // A gust running along the wind, and a quicker flutter.
    float along = dot(worldPosition.xz, u_wind.xy) * 0.08;
    float sway = sin(u_time * u_wind.w - along + phase) * 0.7 + sin(u_time * u_wind.w * 2.3 + phase * 3.1) * 0.3;
    worldPosition.xz += u_wind.xy * (sway * 0.6 + 0.4) * u_wind.z * bend;
  }
#endif

  vec3 worldNormal = u_worldInverseTransposeMatrix * localNormal;
  vec3 worldTangent = u_worldInverseTransposeMatrix * localTangent;
  vec3 worldBitangent = u_worldInverseTransposeMatrix * localBitangent;
#ifdef GRAPH_VERTEX
  graphVertex(worldPosition.xyz, worldNormal, worldTangent, worldBitangent, a_uv, objectPosition, objectNormal);
#endif

  vec4 viewPosition = u_viewMatrix * worldPosition;

  v_position = worldPosition.xyz;
  v_position_view = viewPosition.xyz;
  v_normal = worldNormal;
  v_tangent = worldTangent;
  v_bitangent = worldBitangent;
  v_uv = a_uv;

  // The fog's distance is measured per pixel (fog.frag): measured here and
  // interpolated, it is wrong across large triangles. Only the offset passes.
  v_fogOffset = u_fogDistance;

  // We multiply the matrices in order (Projection * View * Model) directly in the shader
#ifdef GRAPH_SHADOW
  gl_Position = u_lightMatrix * worldPosition;
#else
  gl_Position = u_projectionMatrix * viewPosition;
#endif
  gl_PointSize = 10.0;
#ifdef ROUND_LIGHT
  {
    vec3 r = vec3(a_position.x / u_round.y, (a_position.y - u_round.x) / u_round.z, a_position.z / u_round.y);
    v_round = u_worldInverseTransposeMatrix * vec3(r.x * ic - r.z * isn, r.y, r.x * isn + r.z * ic);
  }
#endif
#ifdef IMPOSTOR
  v_impostor = u_worldInverseTransposeMatrix * mat3(ic, 0.0, isn, 0.0, 1.0, 0.0, -isn, 0.0, ic);
#endif
#ifdef FADE
  {
    float away = distance((u_worldMatrix * vec4(a_instanceA.xyz, 1.0)).xyz, u_cameraPosition);
    float taken = clamp((away - u_fade.x) / (u_fade.y - u_fade.x), 0.0, 1.0);
    v_fade = u_fade.z > 0.5 ? -taken : 1.0 - taken;
    // Not drawn at all: every vertex in one place, out of the view.
    if (v_fade == 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  }
#endif
}`,"assets/shaders/vertex/fullscreen.vert":`#version 300 es
out vec2 v_uv;

// Generate a full-screen triangle using the gl_VertexID trick
void main() {
    // Calculate vertices entirely on the GPU
    float x = float((gl_VertexID & 1) << 2) - 1.0;
    float y = float((gl_VertexID & 2) << 1) - 1.0;
    
    // Map the -1.0 to 1.0 NDC space to 0.0 to 1.0 UV space
    v_uv = vec2(x * 0.5 + 0.5, y * 0.5 + 0.5);
    
    gl_Position = vec4(x, y, 0.0, 1.0);
}`,"assets/shaders/vertex/screen-quad.vert":`#version 300 es
out vec2 v_uv;

// Generate a full-screen triangle using the gl_VertexID trick
void main() {
    // Calculate vertices entirely on the GPU
    float x = float((gl_VertexID & 1) << 2) - 1.0;
    float y = float((gl_VertexID & 2) << 1) - 1.0;
    
    // Map the -1.0 to 1.0 NDC space to 0.0 to 1.0 UV space
    v_uv = vec2(x * 0.5 + 0.5, y * 0.5 + 0.5);
    
    gl_Position = vec4(x, y, 0.0, 1.0);
}`,"assets/shaders/vertex/shadow-caster.vert":`#version 300 es
uniform mat4 u_modelMatrix;
in vec4 a_position;

#ifdef SKINNED
// Skinning: 4 joints per vertex; the joint matrices are rows of a float
// texture, 4 texels (columns) per joint, written by SkinnedMeshRendererBehaviour.
in uvec4 a_joints;
in vec4 a_weights;
uniform highp sampler2D u_jointTexture;

mat4 jointMatrix(uint joint) {
  int row = int(joint);
  return mat4(
    texelFetch(u_jointTexture, ivec2(0, row), 0),
    texelFetch(u_jointTexture, ivec2(1, row), 0),
    texelFetch(u_jointTexture, ivec2(2, row), 0),
    texelFetch(u_jointTexture, ivec2(3, row), 0));
}

mat4 skinMatrix() {
  return a_weights.x * jointMatrix(a_joints.x)
       + a_weights.y * jointMatrix(a_joints.y)
       + a_weights.z * jointMatrix(a_joints.z)
       + a_weights.w * jointMatrix(a_joints.w);
}
#endif

#ifdef INSTANCED
in vec4 a_instanceA;
in vec4 a_instanceB;
#endif

#ifdef INSTANCED_FULL
// Position, quaternion and scale (FULL_INSTANCES).
in vec4 a_instanceA;
in vec4 a_instanceB;
in vec4 a_instanceC;
vec3 instanceTurn(vec3 v) {
  return v + 2.0 * cross(a_instanceB.xyz, cross(a_instanceB.xyz, v) + a_instanceB.w * v);
}
#endif

#ifdef ALPHA_CUT
// Cut-out texels cast no shadow (depth-only.frag).
in vec2 a_uv;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
out vec2 v_uv;
#endif

void main() {
#ifdef ALPHA_CUT
    v_uv = a_uv * u_uvScale + u_uvOffset;
#endif
#if defined(INSTANCED)
    float ic = cos(a_instanceA.w), isn = sin(a_instanceA.w);
    vec3 p = a_position.xyz;
    gl_Position = u_modelMatrix * vec4((p.x * ic - p.z * isn) * a_instanceB.x + a_instanceA.x, p.y * a_instanceB.y + a_instanceA.y, (p.x * isn + p.z * ic) * a_instanceB.x + a_instanceA.z, 1.0);
#elif defined(INSTANCED_FULL)
    gl_Position = u_modelMatrix * vec4(instanceTurn(a_position.xyz * a_instanceC.xyz) + a_instanceA.xyz, 1.0);
#elif defined(SKINNED)
    gl_Position = u_modelMatrix * (skinMatrix() * a_position);
#else
    gl_Position = u_modelMatrix * a_position;
#endif
}
`,"assets/shaders/vertex/skybox.vert":`#version 300 es

precision highp float;

// 1. The shared Camera UBO
layout(std140) uniform CameraBlock {
    mat4 u_viewMatrix;
    mat4 u_projectionMatrix;
};

in vec3 a_position;
out vec3 v_viewDirection;

void main() {
  // 2. STRIP THE TRANSLATION
  // We cast the view matrix down to a mat3 to drop the XYZ position data, 
  // then back to a mat4. This forces the skybox to only rotate, never move.
  mat4 viewRotationOnly = mat4(mat3(u_viewMatrix));

  // 3. Calculate the clip-space position
  vec4 pos = u_projectionMatrix * viewRotationOnly * vec4(a_position, 1.0);

  // 4. THE DEPTH TRICK
  // We set Z equal to W (pos.xyww). When WebGL does the perspective divide (W/W), 
  // the depth becomes exactly 1.0 (the maximum possible depth). 
  // This guarantees the skybox renders behind absolutely everything else.
  gl_Position = pos.xyww;

  // The local vertex position serves as the direction vector for the cubemap
  v_viewDirection = a_position;
}`,"assets/shaders/water/noise.glsl":`// Smooth noise and its slopes.
vec3 slopeNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
    float a = rand(i), b = rand(i + vec2(1.0, 0.0)), c = rand(i + vec2(0.0, 1.0)), d = rand(i + vec2(1.0, 1.0));
    float k1 = b - a, k2 = c - a, k4 = a - b - c + d;
    return vec3(a + k1 * u.x + k2 * u.y + k4 * u.x * u.y, du * (vec2(k1, k2) + k4 * u.yx));
}
`,"assets/shaders/water/scene-mirror.glsl":`// The scene on the screen, mirrored: follows a ray over the copy of the scene
// until it goes behind something. Needs u_sceneColor, u_sceneDepth, the camera
// and viewDistance().

// The same depth, smaller: the search goes through it.
uniform highp sampler2D u_smallDepth;

// How many steps a ray takes, 0 for none.
uniform int u_mirrorSteps;

// The furthest a ray looks (m).
#define MIRROR_REACH 400.0

// What a ray from \`from\` towards \`direction\` meets; in a, how sure it is
// (the colour already times that).
vec4 sceneMirror(vec3 from, vec3 direction) {
    if (u_mirrorSteps == 0 || u_projectionMatrix[3][3] > 0.5) return vec4(0.0);
    vec3 start = (u_viewMatrix * vec4(from, 1.0)).xyz, along = mat3(u_viewMatrix) * direction;
    // Coming back at the camera there is nothing on the screen to see.
    float reach = along.z > 0.0 ? min(MIRROR_REACH, 0.9 * -start.z / along.z) : MIRROR_REACH;
    vec4 a = u_projectionMatrix * vec4(start, 1.0), b = u_projectionMatrix * vec4(start + along * reach, 1.0);
    // On the screen the ray is a line, and its depth-buffer value changes evenly
    // along it: the two are compared as they are, with no distance to work out.
    vec3 p = a.xyz / a.w, q = b.xyz / b.w;
    vec2 run = q.xy - p.xy;
    vec2 edge = (sign(run) - p.xy) / (run + vec2(equal(run, vec2(0.0))) * 1e6);
    float end = clamp(min(edge.x > 0.0 ? edge.x : 1.0, edge.y > 0.0 ? edge.y : 1.0), 0.0, 1.0);
    p = p * 0.5 + 0.5;
    vec3 way = (q * 0.5 + 0.5 - p) * end;

    float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float each = 1.0 / float(u_mirrorSteps), before = 0.0;
    for (int i = 0; i < u_mirrorSteps; ++i) {
        // Shorter steps near the surface, where the shore is.
        float s = (float(i) + jitter) * each;
        s *= s;
        vec3 at = p + way * s;
        float seen = textureLod(u_smallDepth, at.xy, 0.0).r;
        if (at.z > seen) {
            float away = viewDistance(at.z), step = away - viewDistance(p.z + way.z * before);
            if (away - viewDistance(seen) < max(abs(step) * 2.0, 0.4)) {
                float lo = before, hi = s;
                for (int k = 0; k < 5; ++k) {
                    float mid = (lo + hi) * 0.5;
                    at = p + way * mid;
                    if (at.z > textureLod(u_sceneDepth, at.xy, 0.0).r) hi = mid; else lo = mid;
                }
                at = p + way * hi;
                // Less sure towards the edges of the screen and the end of the reach.
                vec2 rim = smoothstep(1.0, 0.8, abs(at.xy * 2.0 - 1.0));
                float sure = rim.x * rim.y * smoothstep(1.0, 0.7, away / MIRROR_REACH) * smoothstep(0.7, 0.2, along.z);
                return vec4(textureLod(u_sceneColor, at.xy, 0.0).rgb * sure, sure);
            }
        }
        before = s;
    }
    return vec4(0.0);
}
`,"assets/shaders/water/underwater.frag":`#version 300 es
precision highp float;

// What the camera sees from under water: the water between it and each thing,
// the net of light on what is lit through the waves, shafts of sunlight, and the
// line of the surface across the lens when it is half in. Places are relative
// to the camera, so that they stay precise far from the world's origin.

in vec2 v_uv;
out vec4 fragColor;

uniform sampler2D u_screenTexture;
uniform highp sampler2D u_depth;
uniform mat4 u_fromClip;
uniform vec3 u_eye;
uniform float u_time;
// Into the sheet's 1 x 1 square; the surface's level (m, world), distance between its vertices.
uniform mat4 u_toSheet;
uniform float u_level;
uniform float u_cell;
uniform vec3 u_shallowColor;
uniform vec3 u_deepColor;
// The light on the surface from all around and from the sun, and the way to the sun.
uniform vec3 u_skyLight;
uniform vec3 u_sunLight;
uniform vec3 u_toSun;
// Strength, how far one sees (m), sway, depth of the deep colour (m).
uniform vec4 u_look;
// Strength of the net of light and of the shafts.
uniform vec2 u_rays;

@INCLUDE_UTIL_FUNC
@INCLUDE_WAVES_FUNC
@INCLUDE_NOISE_FUNC

#define SHAFT_STEPS 6

vec3 linear(vec3 c) {
    return pow(c + 0.0001, vec3(2.2));
}

// Where a pixel at a depth is, from the camera.
vec3 placeAt(vec2 uv, float depth) {
    vec4 p = u_fromClip * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
}

// How far under the surface a place is (m).
float under(vec3 place) {
    vec2 world = place.xz + u_eye.xz;
    return u_level + wavesAt(world, u_cell).x - (place.y + u_eye.y);
}

// Thin bright lines that wander, as waves gather light: 0 to 1.
float net(vec2 p) {
    float t = u_time * 0.35;
    p += (slopeNoise(p * 0.5 + t * 0.4).yz) * 0.35;
    float a = 1.0 - abs(2.0 * slopeNoise(p * 0.9 + vec2(t, t * 0.6)).x - 1.0);
    float b = 1.0 - abs(2.0 * slopeNoise(p.yx * 1.1 - vec2(t * 0.7, t)).x - 1.0);
    float line = a * b;
    return line * line * line;
}

// Smooth noise alone: for the shafts, looked up many times.
float soft(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f *= f * (3.0 - 2.0 * f);
    return mix(mix(rand(i), rand(i + vec2(1.0, 0.0)), f.x), mix(rand(i + vec2(0.0, 1.0)), rand(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Where the waves let more light through: 0 to 1.
float gap(vec2 p) {
    float line = 1.0 - abs(2.0 * soft(p * 0.5 + u_time * vec2(0.14, 0.09)) - 1.0);
    return line * line * line * line;
}

// The point of the surface the sun's light comes through to reach a place.
vec2 entry(vec3 place, float depth) {
    return place.xz + u_eye.xz + u_toSun.xz / max(u_toSun.y, 0.25) * depth;
}

void main() {
    vec3 scene = texture(u_screenTexture, v_uv).rgb;
    vec3 lens = placeAt(v_uv, 0.0);
    float dip = under(lens);
    vec2 sheet = (u_toSheet * vec4(lens + u_eye, 1.0)).xz;
    float edge = max(fwidth(dip), 1e-6);
    if (dip < -2.0 * edge || max(abs(sheet.x), abs(sheet.y)) > 0.5) {
        fragColor = vec4(scene, 1.0);
        return;
    }

    // The sway fades towards the screen's borders and the waterline, so that it
    // brings in nothing from outside them.
    vec2 border = min(v_uv, 1.0 - v_uv);
    float steady = smoothstep(0.0, 0.06, min(border.x, border.y)) * smoothstep(0.0, 40.0, dip / edge);
    vec2 sway = vec2(sin(v_uv.y * 11.0 + u_time * 1.3) + sin(v_uv.y * 23.0 - u_time * 0.9) * 0.5,
                     sin(v_uv.x * 9.0 + u_time * 1.1) + sin(v_uv.x * 19.0 - u_time * 1.6) * 0.5);
    vec2 uv = v_uv + sway * 0.004 * u_look.z * u_look.x * steady;
    vec3 seen = texture(u_screenTexture, uv).rgb;
    vec3 place = placeAt(uv, texture(u_depth, uv).r);
    vec3 path = place - lens;
    float away = length(path);
    vec3 ray = path / max(away, 1e-5);

    // The water ends at the surface and at the sheet's sides.
    vec3 slope = mat3(u_toSheet) * ray;
    vec2 sides = (0.5 - sheet * vec2(slope.x < 0.0 ? -1.0 : 1.0, slope.z < 0.0 ? -1.0 : 1.0)) / max(abs(slope.xz), vec2(1e-6));
    float through = min(away, max(min(sides.x, sides.y), 0.0));
    if (ray.y > 0.0) through = min(through, max(dip, 0.0) / max(ray.y, 1e-4) + 0.5);

    float sun = dot(u_sunLight, vec3(0.333));
    float sight = max(u_look.y, 0.1);
    float depth = under(place);
    if (u_rays.x > 0.0 && sun > 0.0 && depth > 0.02 && through >= away * 0.999) {
        // Sharp near the surface and soft farther down.
        float strength = u_rays.x * smoothstep(0.02, 0.4, depth) * exp(-depth / sight) * exp(-away / sight) * min(sun, 1.5);
        seen *= 1.0 + strength * (net(entry(place, depth)) * 7.0 - 0.6);
    }

    // Deeper, the water is darker; towards the surface it is lighter.
    float deep = smoothstep(0.0, 1.0, max(dip, 0.0) / max(u_look.w, 0.01));
    vec3 tint = linear(mix(u_shallowColor, u_deepColor, deep));
    vec3 body = tint * (u_skyLight + u_sunLight) * mix(0.55, 1.35, smoothstep(-0.8, 0.9, ray.y));
    // The colours the water lacks go first.
    vec3 lost = 1.0 + 0.9 * (1.0 - tint / max(max(tint.r, tint.g), max(tint.b, 1e-4)));
    vec3 color = mix(body, seen, exp(-2.3 * lost * through / sight));

    if (u_rays.y > 0.0 && sun > 0.0) {
        float reach = min(through, sight), stride = reach / float(SHAFT_STEPS);
        float at = rand(gl_FragCoord.xy) * stride, shafts = 0.0;
        for (int i = 0; i < SHAFT_STEPS; i++, at += stride) {
            vec3 p = lens + ray * at;
            float d = max(dip - ray.y * at, 0.0);
            shafts += gap(entry(p, d)) * exp(-(d + at) / sight);
        }
        // Brighter looking towards the sun.
        float toward = 0.35 + 1.3 * pow(max(dot(ray, u_toSun), 0.0), 4.0);
        color += (tint + 0.06) * u_sunLight * shafts / float(SHAFT_STEPS) * (1.0 - exp(-2.0 * reach / sight)) * toward * u_rays.y * 4.0;
    }

    color = mix(scene, color, u_look.x);
    // The film of water where the surface crosses the lens.
    float film = 1.0 - smoothstep(0.0, 3.0, abs(dip / edge - 1.0));
    color = mix(color, color * 0.6 + tint * (u_skyLight + u_sunLight) * 0.5, film * 0.6 * u_look.x);
    fragColor = vec4(mix(scene, color, smoothstep(-2.0, 0.0, dip / edge)), 1.0);
}
`,"assets/shaders/water/water.frag":`#version 300 es
precision highp float;

// Water over the scene drawn so far (SceneCopy): what is under it shows
// through, less and less with the depth, and foam gathers where it is shallow.

layout(std140) uniform CameraBlock {
    mat4 u_viewMatrix;
    mat4 u_projectionMatrix;
};

uniform int u_fogEnabled;
uniform float u_time;

uniform sampler2D u_sceneColor;
uniform highp sampler2D u_sceneDepth;

uniform vec3 u_shallowColor;
uniform vec3 u_deepColor;
// Depth (m) at which the colour is all the deep one; how far one sees through
// the water (m); how much it bends what is under it; strength of the ripples.
uniform vec4 u_body;
// Whether it mirrors what is around it, tinted by the colour; else the colour alone.
uniform int u_reflectsSky;
uniform vec3 u_reflectionColor;
// Strength of the reflected colour, strength of the lights' glint.
uniform vec2 u_shine;
uniform vec3 u_foamColor;
// Amount, depth it reaches (m), size of its bubbles (m), speed.
uniform vec4 u_foam;
// Foam on the crests, and the height of the waves (m).
uniform vec2 u_crestFoam;

in vec2 v_uv;
in vec3 v_normal;
in vec3 v_position;
in vec3 v_tangent;
in vec3 v_bitangent;

out vec4 fragColor;

@INCLUDE_UTIL_FUNC
@INCLUDE_REFLECTION_FUNC
@INCLUDE_LIGHT_FUNC
@INCLUDE_FOG_FUNC
@INCLUDE_WAVES_FUNC
@INCLUDE_NOISE_FUNC

vec3 linear(vec3 c) {
    return pow(c + 0.0001, vec3(2.2));
}

// Distance in front of the camera (m) of a depth-buffer value.
float viewDistance(float depth) {
    float ndc = depth * 2.0 - 1.0;
    bool perspective = u_projectionMatrix[3][3] < 0.5;
    return perspective
        ? u_projectionMatrix[3][2] / (ndc + u_projectionMatrix[2][2])
        : (u_projectionMatrix[3][2] - ndc) / u_projectionMatrix[2][2];
}

@INCLUDE_MIRROR_FUNC

// One layer of ripples, turned by an angle (its cosine and sine).
vec2 rippleLayer(vec2 p, vec2 turn, float scale, vec2 drift) {
    mat2 turned = mat2(turn.x, turn.y, -turn.y, turn.x);
    return slopeNoise(turned * p * scale + drift).yz * turned;
}

// Slopes of the small ripples; the finer ones only where they are bigger than a
// pixel. Each layer is turned differently: alone it shows the grid of its noise.
vec2 ripples(vec2 p, float away) {
    if (away > 260.0) return vec2(0.0);
    vec2 drift = vec2(0.31, 0.22) * u_time;
    vec2 slopes = rippleLayer(p, vec2(0.878, 0.479), 0.8, drift) * 0.05 + rippleLayer(p, vec2(0.267, -0.964), 1.5, -drift) * 0.05;
    if (away < 120.0) slopes += rippleLayer(p, vec2(-0.416, 0.909), 2.9, drift * 1.7) * 0.05 * (1.0 - smoothstep(50.0, 120.0, away));
    if (away < 60.0) slopes += rippleLayer(p, vec2(-0.990, -0.141), 6.1, drift * 2.3) * 0.035 * (1.0 - smoothstep(20.0, 60.0, away));
    return slopes * (1.0 - smoothstep(80.0, 260.0, away));
}

// Bubbles: 0 inside them, 1 on the froth between them.
float froth(vec2 p, float phase) {
    vec2 cell = floor(p), f = fract(p);
    float nearest = 8.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 o = vec2(float(x), float(y));
        vec2 r = vec2(rand(cell + o), rand(cell + o + 17.3));
        vec2 d = o + 0.5 + 0.4 * sin(phase + 6.2831853 * r) - f;
        nearest = min(nearest, dot(d, d));
    }
    return sqrt(nearest);
}

// How much foam covers the water: near the shore (\`near\` is 1 at it, 0 where
// the foam ends) and on the crests.
float foamAt(vec2 p, float near, float crest) {
    float most = max(near, crest);
    if (most <= 0.0) return 0.0;
    float phase = u_time * u_foam.w;
    vec2 q = p / max(u_foam.z, 0.01);
    q += (slopeNoise(q * 0.35 + phase * 0.1).x - 0.5) * 1.2;
    float pattern = froth(q, phase) * 0.65 + froth(q * 2.3 + 5.1, phase * 1.4) * 0.35;
    // Patches with more of it and patches with less: an even band would draw the shore's outline.
    near *= 0.45 + 0.75 * (slopeNoise(p * 0.09 + phase * 0.01).x * 0.6 + slopeNoise(p.yx * 0.31 - phase * 0.02).x * 0.4);
    // Lines of foam that run up the shore and fade as they arrive.
    float line = sin((near * 2.2 - phase * 0.25) * 6.2831853 + slopeNoise(p * 0.4).x * 4.0);
    float cover = near + 0.22 * smoothstep(0.3, 1.0, line) * near * (1.0 - near) * 4.0;
    // Never all covered, so that the bubbles still show; thin foam has no outline.
    cover = min(max(cover, crest), 0.85);
    return smoothstep(1.0 - cover, 1.6 - cover, pattern + 0.12) * smoothstep(0.0, 0.35, cover);
}

// What is mirrored in a direction. Far away each pixel holds many waves turned
// every way: together they mirror a blurred sky.
vec3 aroundAt(vec3 direction, float away, float mirror) {
    direction.y = abs(direction.y);
    // Looking down into the water what it mirrors is too faint to look for.
    vec4 scene = mirror > 0.04 ? sceneMirror(v_position, direction) * smoothstep(0.04, 0.07, mirror) : vec4(0.0);
    vec3 around = scene.a < 1.0 ? environmentAt(v_position, direction, mix(0.1, 0.5, smoothstep(20.0, 250.0, away))) : vec3(0.0);
    return around * (1.0 - scene.a) + scene.rgb;
}

void main() {
    vec2 texel = 1.0 / vec2(textureSize(u_sceneDepth, 0));
    vec2 screen = gl_FragCoord.xy * texel;
    bool perspective = u_projectionMatrix[3][3] < 0.5;
    vec3 ahead = -vec3(u_viewMatrix[0][2], u_viewMatrix[1][2], u_viewMatrix[2][2]);
    vec3 toSurface = v_position - u_cameraPosition;
    vec3 ray = perspective ? normalize(toSurface) : ahead;
    float surface = dot(toSurface, ahead);
    float away = length(toSurface);
    bool below = !gl_FrontFacing;

    // For the light, the waves wander: crossing each other straight they would
    // draw a lattice of highlights.
    float turns = length(u_waves[0].xy);
    vec2 wander = (slopeNoise(v_position.xz * turns * 0.31).yz + slopeNoise(v_position.zx * turns * 0.83 + 7.0).yz * 0.6) * 0.8 / turns;
    vec3 wave = wavesAt(v_position.xz + wander, away * 0.004);
    // Far away many waves fall in a pixel: their slopes even out. Patches of
    // rougher and calmer water keep them from looking like a pattern.
    float even = mix(1.0, 0.3, smoothstep(40.0, 350.0, away)) * (0.6 + 0.8 * slopeNoise(v_position.xz * 0.021 + u_time * 0.02).x);
    vec2 slopes = wave.yz * even + ripples(v_position.xz, away) * u_body.w;
    vec3 normal = normalize(vec3(-slopes.x, 1.0, -slopes.y));

    // The water between the surface and what is under this pixel, along the
    // view and straight down.
    float perMetre = 1.0 / max(dot(ray, ahead), 0.05);
    float through = max(viewDistance(texture(u_sceneDepth, screen).r) - surface, 0.0) * perMetre;
    float depth = through * max(-ray.y, 0.0);

    // Bent by the waves, unless that lands on something in front of the water.
    vec2 bend = normal.xz * u_body.z * min(through, 1.5) * u_projectionMatrix[1][1] * 0.35 / (perspective ? max(surface, 1.0) : 1.0);
    vec2 bent = clamp(screen + (mat3(u_viewMatrix) * vec3(bend.x, 0.0, bend.y)).xy, texel, 1.0 - texel);
    float bentThrough = (viewDistance(texture(u_sceneDepth, bent).r) - surface) * perMetre;
    if (bentThrough <= 0.0) { bent = screen; bentThrough = through; }
    vec3 under = texture(u_sceneColor, bent).rgb;

    if (below) {
        // From under it: straight up the scene above shows through a film of
        // water; at a low angle (past 48 degrees) the surface mirrors the water.
        vec3 light = ambientAt(vec3(0.0, 1.0, 0.0));
        for (int i = 0; i < u_lightCounts.x; ++i) light += u_dirColor[i].rgb * clamp(-normalize(u_dirDirection[i].xyz).y * 5.0, 0.0, 1.0);
        float window = smoothstep(0.58, 0.74, dot(ray, normal));
        // As bright as the water beyond it (underwater.frag).
        vec3 mirrored = linear(u_shallowColor) * light * mix(0.95, 1.35, smoothstep(0.0, 0.9, ray.y));
        fragColor = vec4(mix(mirrored, mix(under, linear(u_shallowColor) * light, 0.2), window), 1.0);
        return;
    }

    // Light on it: spread by the water and the foam, and the glint of each light.
    vec3 toEye = -ray;
    vec3 spread = calculateLitColorWithNormal(vec3(1.0), normalize(mix(normal, vec3(0.0, 1.0, 0.0), 0.5)), 0.0, 1.0, 1.0, vec3(0.0));
    vec3 glint = vec3(0.0);
    for (int i = 0; i < u_lightCounts.x; ++i) {
        vec3 toLight = normalize(-u_dirDirection[i].xyz);
        glint += pow(max(dot(normal, normalize(toLight + toEye)), 0.0), 800.0) * step(0.0, toLight.y) * u_dirColor[i].rgb;
    }
    // Where the sun's shadow falls there is no glint: the spread light tells, without the sky's.
    vec3 direct = u_skyLight[0].w > 0.5 ? spread - skyLightAt(vec3(0.0, 1.0, 0.0)) : spread;
    glint *= u_shine.y * 1.2 * smoothstep(0.15, 0.6, dot(direct, vec3(0.333)));

    float bentDepth = bentThrough * max(-ray.y, 0.0);
    vec3 body = mix(linear(u_shallowColor), linear(u_deepColor), smoothstep(0.0, 1.0, bentDepth / max(u_body.x, 0.01)));
    float murk = 1.0 - exp(-2.3 * bentThrough / max(u_body.y, 0.01));

    float facing = max(dot(normal, toEye), 0.0);
    float mirror = (0.02 + 0.98 * pow(1.0 - facing, 5.0)) * u_shine.x;
    vec3 sky = linear(u_reflectionColor);
    sky *= u_reflectsSky == 1 ? aroundAt(reflect(ray, normal), away, mirror) : vec3(clamp(dot(spread, vec3(0.333)), 0.0, 1.2));

    float near = u_foam.y > 0.0 ? 1.0 - clamp(depth / u_foam.y, 0.0, 1.0) : 0.0;
    float crest = u_crestFoam.x * smoothstep(0.35, 0.95, wave.x / max(u_crestFoam.y, 0.001));
    // It thins out into the water's edge, or it would end there in a line.
    float edge = smoothstep(0.0, clamp(u_foam.y * 0.2, 0.05, 0.5), depth);
    float foam = foamAt(v_position.xz, near, crest) * edge * u_foam.x * (1.0 - smoothstep(150.0, 400.0, away) * 0.6);

    vec3 color = mix(body * spread, sky, mirror) + glint * (1.0 - foam);
    float cover = murk + (1.0 - murk) * mirror;
    foam *= 0.92;
    color = mix(color, linear(u_foamColor) * spread, foam);
    cover = max(cover, foam);
    if (u_fogEnabled == 1) {
        vec3 sunDirection = u_lightCounts.x > 0 ? u_dirDirection[0].xyz : vec3(0.0);
        vec3 sunColor = u_lightCounts.x > 0 ? u_dirColor[0].rgb : vec3(0.0);
        color = applyFog(color, v_fogOffset, v_position, u_cameraPosition, u_lightCounts.x, sunDirection, sunColor);
    }
    // A film at the very edge, so the water does not end in a hard line.
    cover *= smoothstep(0.0, 0.15, depth);
    // The glint shows on clear water too.
    fragColor = vec4(max(mix(under, color, clamp(cover + dot(glint, vec3(0.333)) * (1.0 - cover), 0.0, 1.0)), 0.0), 1.0);
}
`,"assets/shaders/water/water.vert":`#version 300 es
precision highp float;

layout(std140) uniform CameraBlock {
    mat4 u_viewMatrix;
    mat4 u_projectionMatrix;
};

uniform mat4 u_worldMatrix;
uniform float u_fogDistance;
// Distance between the mesh's vertices (m).
uniform float u_cell;

in vec3 a_position;

@INCLUDE_WAVES_FUNC

out vec3 v_position;
out float v_fogOffset;
// What the lights' functions name; the water works out its own normal.
out vec2 v_uv;
out vec3 v_normal;
out vec3 v_tangent;
out vec3 v_bitangent;

void main() {
    vec4 world = u_worldMatrix * vec4(a_position, 1.0);
    world.y += wavesAt(world.xz, u_cell).x;
    v_position = world.xyz;
    v_fogOffset = u_fogDistance;
    v_uv = world.xz;
    v_normal = vec3(0.0, 1.0, 0.0);
    v_tangent = vec3(1.0, 0.0, 0.0);
    v_bitangent = vec3(0.0, 0.0, 1.0);
    gl_Position = u_projectionMatrix * u_viewMatrix * world;
}
`,"assets/shaders/water/waves.glsl":`// The water's waves: the same sum as WaterWaves (src/water/water-waves.ts),
// which tells scripts the surface's height. Change both together.
#define WAVES 4

// Per wave: direction times 2 pi / length (x, z), height (m), and its turn now (radians).
uniform vec4 u_waves[WAVES];
// 1: round waves; more: narrow crests and wide troughs.
uniform float u_waveCrest;

// Height of the surface over its level at p (world x, z), and its slopes along
// x and z. \`cell\` is how far apart the points are that will show it: waves too
// short for them are left out (0 for all of them).
vec3 wavesAt(vec2 p, float cell) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < WAVES; i++) {
        vec4 w = u_waves[i];
        float kept = 1.0 - smoothstep(0.2, 0.4, cell * length(w.xy) / 6.2831853);
        float phase = dot(w.xy, p) - w.w;
        float s = max(0.5 + 0.5 * sin(phase), 1e-4);
        float crest = pow(s, u_waveCrest);
        float slope = w.z * kept * u_waveCrest * crest / s * cos(phase);
        sum += vec3(w.z * kept * (2.0 * crest - 1.0), slope * w.xy);
    }
    return sum;
}
`};var eo={"@INCLUDE_FOG_FUNC":C.frag.fog,"@INCLUDE_GRAPH_INPUT":C.frag.graph_input,"@INCLUDE_GRAPH_LIGHTING":C.frag.graph_lighting,"@INCLUDE_GRAPH_REFLECTION":C.frag.graph_reflection,"@INCLUDE_GRAPH_SCENE":C.frag.graph_scene,"@INCLUDE_LIGHT_FUNC":C.frag.light,"@INCLUDE_PARALLAX_FUNC":C.frag.parallax,"@INCLUDE_PARTICLE_LIGHT_FUNC":C.frag.particle_light,"@INCLUDE_SHADOWS_BLOCK":C.frag.shadows_block,"@INCLUDE_LIGHTS_BLOCK":C.frag.lights_block,"@INCLUDE_MIRROR_FUNC":C.frag.scene_mirror,"@INCLUDE_NOISE_FUNC":C.frag.water_noise,"@INCLUDE_REFLECTION_FUNC":C.frag.reflections,"@INCLUDE_SKY_ATMOSPHERE_FUNC":C.frag.sky_atmosphere,"@INCLUDE_SKY_AIR_FUNC":C.frag.sky_air,"@INCLUDE_SKY_CLOUD_LAYERS_FUNC":C.frag.sky_cloud_layers,"@INCLUDE_SKY_CLOUD_VOLUME_FUNC":C.frag.sky_cloud_volume,"@INCLUDE_SKY_CLOUD_PUFFS_FUNC":C.frag.sky_cloud_puffs,"@INCLUDE_SKY_CLOUD_ICE_FUNC":C.frag.sky_cloud_ice,"@INCLUDE_SKY_CLOUD_DOME_FUNC":C.frag.sky_cloud_dome,"@INCLUDE_SKY_CLOUD_SHADOW_FUNC":C.frag.sky_cloud_shadow,"@INCLUDE_SKY_CLOUDS_FUNC":C.frag.sky_clouds,"@INCLUDE_SKY_MOON_FUNC":C.frag.sky_moon,"@INCLUDE_SKY_NOISE_FUNC":C.frag.sky_noise,"@INCLUDE_SKY_PANORAMA_FUNC":C.frag.sky_panorama,"@INCLUDE_SKY_STAR_FIELD_FUNC":C.frag.sky_star_field,"@INCLUDE_SKY_SUN_DISC_FUNC":C.frag.sky_sun_disc,"@INCLUDE_SKY_STARS_FUNC":C.frag.sky_stars,"@INCLUDE_SKY_SUN_FUNC":C.frag.sky_sun,"@INCLUDE_TONE_FUNC":C.frag.tone,"@INCLUDE_FOCUS_FUNC":C.frag.focus,"@INCLUDE_VIEW_DEPTH_FUNC":C.frag.view_depth,"@INCLUDE_GRAIN_FUNC":C.frag.grain,"@INCLUDE_UTIL_FUNC":C.frag.functions,"@INCLUDE_WAVES_FUNC":C.frag.waves};function fi(n){for(let[e,t]of Object.entries(eo))n.includes(e)&&(n=n.replaceAll(e,()=>Ne[t]));return n}u(fi,"withIncludes");var G=class n{static{u(this,"FullscreenProgram")}constructor(e,t,r=C.vertex.fullscreen){this.gl=e,this.locations=new Map;let i=Ne[r],s=Ne[t];if(!i||!s)throw new Error(`FullscreenProgram: shader not embedded: ${s?r:t}`);this.program=n.link(e,i,fi(s)),this.vao=e.createVertexArray()}use(){this.gl.useProgram(this.program)}uniform(e){return this.locations.has(e)||this.locations.set(e,this.gl.getUniformLocation(this.program,e)),this.locations.get(e)}bindTexture(e,t,r,i=this.gl.TEXTURE_2D){let s=this.gl;s.activeTexture(s.TEXTURE0+r),s.bindTexture(i,t),s.uniform1i(this.uniform(e),r)}draw(){this.gl.bindVertexArray(this.vao),this.gl.drawArrays(this.gl.TRIANGLES,0,3),this.gl.bindVertexArray(null)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao)}static link(e,t,r){let i=u((l,h)=>{let c=e.createShader(l);if(e.shaderSource(c,h),e.compileShader(c),!e.getShaderParameter(c,e.COMPILE_STATUS)){let d=e.getShaderInfoLog(c);throw e.deleteShader(c),new Error(`FullscreenProgram: compile failed: ${d}`)}return c},"compile"),s=e.createProgram(),o=i(e.VERTEX_SHADER,t),a=i(e.FRAGMENT_SHADER,r);if(e.attachShader(s,o),e.attachShader(s,a),e.linkProgram(s),e.deleteShader(o),e.deleteShader(a),!e.getProgramParameter(s,e.LINK_STATUS))throw new Error(`FullscreenProgram: link failed: ${e.getProgramInfoLog(s)}`);return s}};var ft=class n{static{u(this,"ShaderCode")}static prefetch(){for(let e of Object.values(n.includes))B.for().getShader(e)}static async read(e,t){let r=B.for(),[i,s]=[await r.getShader(e),await r.getShader(t)];n.warnOfHtml(i,e),n.warnOfHtml(s,t);for(let[o,a]of Object.entries(n.includes)){if(!i.includes(o)&&!s.includes(o))continue;let l=await r.getShader(a);i=i.replaceAll(o,()=>l),s=s.replaceAll(o,()=>l)}return{vertex:i,fragment:s}}static withDefines(e,t){if(!t.length)return e;let r=t.map(s=>`#define ${s}`).join(`
`)+`
`,i=/^\s*#version[^\n]*\n/.exec(e);return i?e.slice(0,i[0].length)+r+e.slice(i[0].length):r+e}static warnOfHtml(e,t){e.trim().startsWith("<")&&console.warn(`[Shader Warning] The source from ${t} starts with '<'. It may be HTML.`)}};ft.includes=eo;var mi=2,zr=7;var kt;(function(n){n[n.Load=0]="Load",n[n.Frames=1]="Frames",n[n.Script=2]="Script"})(kt||(kt={}));var qa=["intensity","ambient","blend","range","everyFrames"],Gr=class n extends Z{static{u(this,"ReflectionProbe")}static instanciate(){return new n}constructor(){super(),this._className="ReflectionProbe",this.intensity=new q(1,0,4,.05),this.ambient=new q(0,0,1,.05),this.blend=new q(1,0,20,.1),this.range=new q(200,1,2e3,1),this.updateMode=kt.Load,this.everyFrames=new q(60,1,3600,1),this.resolution=128,this.cube=null,this.eye=x.create(),this.requested=!1,this._serializationIgnoreKeys.push("cube","eye","requested")}capture(){this.requested=!0}worldToBox(e){return S.invert(e,this.parent.transform.modelMatrix)}size(e){return S.getScaling(e,this.parent.transform.modelMatrix)}contains(e){let t=this.worldToBox(df);return!!t&&n.inBox(e,t)}static inBox(e,t,r=mf){let i=x.transformMat4(ff,e,t);return Math.abs(i[0])<=.5+r[0]&&Math.abs(i[1])<=.5+r[1]&&Math.abs(i[2])<=.5+r[2]}destroy(){var e;(e=this.cube)===null||e===void 0||e.dispose(),this.cube=null,super.destroy()}toJsonObject(){let e={...super.toJsonObject(),updateMode:this.updateMode,resolution:this.resolution};for(let t of qa)e[t]=this[t].value;return e}fromJson(e){var t,r,i;super.fromJson(e),this.updateMode=(t=e.updateMode)!==null&&t!==void 0?t:this.updateMode,this.resolution=(r=e.resolution)!==null&&r!==void 0?r:this.resolution;for(let s of qa)this[s].value=(i=e[s])!==null&&i!==void 0?i:this[s].value}},df=S.create(),ff=x.create(),mf=[0,0,0];var dr={sky:14,probe:15};var Bt=class n{static{u(this,"ActiveProbes")}static use(e){n.list=[];for(let t of e){let r=t.cube?t.worldToBox(S.create()):null;if(!r)continue;let i=t.size(x.create()),s=t.blend.value;n.list.push({probe:t,toBox:r,margin:[s/i[0],s/i[1],s/i[2]],volume:i[0]*i[1]*i[2]})}n.list.sort((t,r)=>t.volume-r.volume)}static get any(){return n.list.length>0}static at(e){var t,r;return(r=(t=n.find(e))===null||t===void 0?void 0:t.probe)!==null&&r!==void 0?r:null}static bind(e,t,r){if(!t.programState.uniform("u_probeOn"))return;let i=r?n.find(r):null;if(t.setInt("u_probeOn",i?1:0),!i)return;let{probe:s,toBox:o,margin:a}=i;t.setMat4("u_probeBox",o),t.setVec3("u_probeEye",s.eye),t.setVec3("u_probeBlend",a),t.setVec2("u_probeLevel",[s.intensity.value,s.ambient.value]),e.activeTexture(e.TEXTURE0+dr.probe),e.bindTexture(e.TEXTURE_CUBE_MAP,s.cube.texture),e.activeTexture(e.TEXTURE0)}static find(e){var t;return(t=n.list.find(({toBox:r,margin:i})=>Gr.inBox(e,r,i)))!==null&&t!==void 0?t:null}};Bt.list=[];var qe=class{static{u(this,"GlStateGuard")}constructor(e,t=!0){this.gl=e,this.framebuffer=e.getParameter(e.FRAMEBUFFER_BINDING),this.program=e.getParameter(e.CURRENT_PROGRAM),this.viewport=e.getParameter(e.VIEWPORT),this.clearing=t?{color:e.getParameter(e.COLOR_CLEAR_VALUE),depthFunc:e.getParameter(e.DEPTH_FUNC),depthMask:e.getParameter(e.DEPTH_WRITEMASK)}:null,this.capabilities=[e.BLEND,e.CULL_FACE,e.SCISSOR_TEST,e.DEPTH_TEST].map(r=>[r,e.isEnabled(r)]);for(let[r]of this.capabilities)e.disable(r)}restore(){let e=this.gl;if(e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.useProgram(this.program),this.viewport&&e.viewport(this.viewport[0],this.viewport[1],this.viewport[2],this.viewport[3]),this.clearing){let{color:t,depthFunc:r,depthMask:i}=this.clearing;t&&e.clearColor(t[0],t[1],t[2],t[3]),e.depthFunc(r),e.depthMask(i)}for(let[t,r]of this.capabilities)r?e.enable(t):e.disable(t);e.bindVertexArray(null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null)}};var zt=Math.sqrt(1282e3),un=[.005802,.013558,.0331],Ka=.003996,to=.00444,ro=[65e-5,.001881,85e-6],fr=24,Ke=96,ja=32,dn=8,pi=24,$a=10,no=20,Qa=.02,vi=8,fn=class n{static{u(this,"Air")}constructor(e){this.options=e,this.table=new Float32Array(fr*Ke*3),this.again=new Float32Array(dn*3),this.light=[0,0,0],this.fillTable()}sunlight(e,t,r=[0,0,0]){let i=6360+Math.max(e,0),s=-Math.sqrt(Math.max(1-(6360/i)**2,0)),o=Math.min(Math.max((t-s)/Qa+.5,0),1);this.through(i,Math.max(t,s),r);let a=o*o*(3-2*o);for(let l=0;l<3;l++)r[l]*=a;return r}prepare(e,t){let r=[0,0,0],i=[0,0,0];for(let s=0;s<dn;s++){let o=6360.05+n.heightOf(s),a=[0,0,0],l=[0,0,0];for(let h=0;h<pi;h++){let c=1-2*(h+.5)/pi,d=n.toGround(o,c),f=d>0?d:n.toTop(o,c),m=f/$a;i.fill(1);for(let p=0;p<$a;p++){let g=(p+.5)*m,v=Math.sqrt(o*o+g*g+2*o*c*g),_=v-6360;this.sunlight(_,(o*e+g*c*e)/v,r);let b=this.airAt(_),y=this.hazeAt(_),E=this.ozoneAt(_);for(let w=0;w<3;w++){let A=un[w]*b+Ka*y,R=un[w]*b+to*y+ro[w]*E,L=Math.exp(-R*m),I=R>0?i[w]*A*(1-L)/R:0;a[w]+=I*r[w]/(4*Math.PI),l[w]+=I,i[w]*=L}}if(d>0){this.sunlight(0,e,r);for(let p=0;p<3;p++)a[p]+=i[p]*r[p]*t[p]*Math.max(e,0)/Math.PI}}for(let h=0;h<3;h++)this.again[s*3+h]=a[h]/pi/(1-Math.min(l[h]/pi,.95))}}path(e,t){let r=6360+Math.max(e,.05),i=n.toGround(r,t),s=i>0?i:n.toTop(r,t),o=no,a={r,hit:i>0,left:[1,1,1],air:new Float32Array(o*3),haze:new Float32Array(o*3),steps:new Float32Array(o*vi),rows:new Uint16Array(o)},l=0;for(let h=0;h<o;h++){let c=s*((h+1)/o)**2,d=c-l,f=(l+c)/2;l=c;let m=Math.sqrt(r*r+f*f+2*r*t*f),p=Math.max(m-6360,0),g=this.airAt(p),v=this.hazeAt(p),_=this.ozoneAt(p),b=Math.sqrt(Math.max(m*m-6360*6360,0)),y=Math.min(b/zt,1)*(fr-1),E=Math.min(Math.floor(y),fr-2);a.rows[h]=E,a.steps.set([f/m,r/m,m,-Math.sqrt(Math.max(1-(6360/m)**2,0)),Math.max(6460-m,0),b+zt,y-E,Math.min(Math.sqrt(p/100),1)*(dn-1)],h*vi);for(let w=0;w<3;w++){let A=un[w]*g+to*v+ro[w]*_,R=Math.exp(-A*d),L=A>1e-9?a.left[w]*(1-R)/A:a.left[w]*d;a.air[h*3+w]=L*un[w]*g,a.haze[h*3+w]=L*Ka*v,a.left[w]*=R}}return a}spread(e,t,r,i){let{again:s}=this;i.fill(0);for(let o=0;o<no;o++){let a=e.steps[o*vi+7],l=Math.min(Math.floor(a),dn-2),h=a-l;for(let c=0;c<3;c++)i[c]+=(e.air[o*3+c]+e.haze[o*3+c])*(s[l*3+c]*(1-h)+s[l*3+3+c]*h)}if(e.hit){this.sunlight(0,t,this.light);for(let o=0;o<3;o++)i[o]+=e.left[o]*r[o]*(this.light[o]*Math.max(t,0)/Math.PI+s[o])}return i}look(e,t,r,i){let{steps:s,rows:o,air:a,haze:l}=e,{table:h}=this,c=Ke*3,d=3/(16*Math.PI)*(1+r*r),f=0,m=0,p=0,g=0,v=0,_=0;for(let b=0;b<no;b++){let y=b*vi,E=s[y+3],w=s[y+1]*t+s[y]*r,A=(w-E)/Qa+.5;if(A<=0)continue;A=A>=1?1:A*A*(3-2*A);let R=w>E?w:E,L=s[y+2],I=s[y+4],P=s[y+5],F=-L*R+Math.sqrt(Math.max(L*L*(R*R-1)+6460*6460,0)),U=Math.min(Math.max((F-I)/(P-I),0),1)*(Ke-1),O=Math.min(U|0,Ke-2),N=U-O,Y=s[y+6],ee=(o[b]*Ke+O)*3,j=(1-N)*(1-Y)*A,Ie=N*(1-Y)*A,Ge=(1-N)*Y*A,ot=N*Y*A,at=h[ee]*j+h[ee+3]*Ie+h[ee+c]*Ge+h[ee+c+3]*ot,rr=h[ee+1]*j+h[ee+4]*Ie+h[ee+c+1]*Ge+h[ee+c+4]*ot,Go=h[ee+2]*j+h[ee+5]*Ie+h[ee+c+2]*Ge+h[ee+c+5]*ot,Cr=b*3;f+=a[Cr]*at,m+=a[Cr+1]*rr,p+=a[Cr+2]*Go,g+=l[Cr]*at,v+=l[Cr+1]*rr,_+=l[Cr+2]*Go}return i.air[0]=f*d,i.air[1]=m*d,i.air[2]=p*d,i.haze[0]=g,i.haze[1]=v,i.haze[2]=_,i}static hazePhase(e){return 3/(8*Math.PI)*.3599999999999999/2.64*(1+e*e)/Math.pow(1+.8*.8-2*.8*e,1.5)}airAt(e){return this.options.density*Math.exp(-e/8)}hazeAt(e){return this.options.turbidity*Math.exp(-e/1.2)}ozoneAt(e){return this.options.density*Math.max(0,1-Math.abs(e-25)/15)}static heightOf(e){return(e/(dn-1))**2*99}static toGround(e,t){let r=e*e*(t*t-1)+40449600;return t<0&&r>=0?-e*t-Math.sqrt(r):-1}static toTop(e,t){return Math.max(-e*t+Math.sqrt(Math.max(e*e*(t*t-1)+6460*6460,0)),0)}through(e,t,r){let i=Math.sqrt(Math.max(e*e-40449600,0)),s=Math.max(6460-e,0),o=i+zt,a=Math.min(Math.max((n.toTop(e,t)-s)/(o-s),0),1)*(Ke-1),l=Math.min(i/zt,1)*(fr-1),h=Math.min(Math.floor(a),Ke-2),c=Math.min(Math.floor(l),fr-2),d=a-h,f=l-c,m=(c*Ke+h)*3,{table:p}=this,g=Ke*3;for(let v=0;v<3;v++)r[v]=(p[m+v]*(1-d)+p[m+3+v]*d)*(1-f)+(p[m+g+v]*(1-d)+p[m+g+3+v]*d)*f}fillTable(){for(let e=0;e<fr;e++){let t=e/(fr-1)*zt,r=Math.sqrt(t*t+6360*6360),i=6460-r,s=t+zt;for(let o=0;o<Ke;o++){let a=i+o/(Ke-1)*(s-i),l=a>0?Math.min(Math.max((zt*zt-t*t-a*a)/(2*r*a),-1),1):1,h=0,c=0,d=0,f=0;for(let m=1;m<=ja;m++){let p=a*(m/ja)**2,g=(f+p)/2,v=Math.sqrt(r*r+g*g+2*r*l*g)-6360;h+=this.airAt(v)*(p-f),c+=this.hazeAt(v)*(p-f),d+=this.ozoneAt(v)*(p-f),f=p}for(let m=0;m<3;m++)this.table[(e*Ke+o)*3+m]=Math.exp(-(un[m]*h+to*c+ro[m]*d))}}}};var Gt=32,Vt=64,pf=5e-4,vf=9,gf=5,Za=4,gi=class n{static{u(this,"Atmosphere")}constructor(){this.texels=new Float32Array(Gt*Vt*4*2),this.version=0,this.air=null,this.paths=[],this.madeFor="",this.sunUp=NaN,this.around=[0,0,0],this.altitude=0}update(e,t){let{turbidity:r,density:i,altitude:s,ground:o}=t,a=[r,i].join(),l=this.air&&this.madeFor===`${a},${s},${o.join()}`;l&&Math.abs(e-this.sunUp)<pf||((!this.air||!this.madeFor.startsWith(`${a},`))&&(this.air=new fn({turbidity:r,density:i})),this.madeFor=`${a},${s},${o.join()}`,l||(this.altitude=s/1e3,this.paths=Array.from({length:Vt},(h,c)=>this.air.path(this.altitude,Math.sin(n.heightOf(c))))),this.sunUp=e,this.fill(this.air,o),this.version++)}get horizon(){return this.around}sunlight(e){if(!this.air)return{color:[1,1,1],strength:1};let t=Math.max(this.altitude,.05),r=this.air.sunlight(t,Math.max(e,.002)),i=Math.max(...r,1e-6),s=Math.max(...this.air.sunlight(t,1));return{color:[r[0]/i,r[1]/i,r[2]/i],strength:i/s*me.step(-.03,.04,e)}}cloudLight(e){if(!this.air)return[1,1,1];let t=this.air.sunlight(Za,e),r=Math.max(...this.air.sunlight(Za,1)),i=n.adapted(e)/r;return[t[0]*i,t[1]*i,t[2]*i]}static adapted(e){return 1+(gf-1)*me.step(.12,-.12,e)}fill(e,t){let{texels:r}=this,i=Math.min(Math.max(this.sunUp,-1),1),s=Math.sqrt(1-i*i),o=vf*n.adapted(i),a={air:[0,0,0],haze:[0,0,0]},l=[0,0,0],h=Gt*Vt*4;e.prepare(i,t),this.around.fill(0);for(let c=0;c<Vt;c++){let d=Math.sin(n.heightOf(c)),f=Math.sqrt(1-d*d),m=this.paths[c];e.spread(m,i,t,l);for(let p=0;p<Gt;p++){let g=d*i+f*s*Math.cos(p/(Gt-1)*Math.PI),v=(c*Gt+p)*4;e.look(m,i,g,a);for(let _=0;_<3;_++)r[v+_]=(a.air[_]+l[_])*o,r[h+v+_]=a.haze[_]*o,c===Vt/2+3&&(this.around[_]+=(r[v+_]+r[h+v+_]*Math.min(fn.hazePhase(g),.15))/Gt)}}}static heightOf(e){let t=(e+.5)/Vt*2-1;return Math.sign(t)*t*t*(Math.PI/2)}};var io=2,Vr=256,_i=class{static{u(this,"AtmosphereTexture")}constructor(e){this.gl=e,this.texture=null,this.version=-1}bind(e,t=io){var r;let{gl:i}=this;i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D_ARRAY,(r=this.texture)!==null&&r!==void 0?r:this.texture=this.create()),this.version!==e.version&&this.send(e),i.activeTexture(i.TEXTURE0)}get layers(){return this.texture}dispose(){this.texture&&this.gl.deleteTexture(this.texture),this.texture=null,this.version=-1}create(){let{gl:e}=this,t=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,t),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA16F,Vr,Vr,3);for(let r of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D_ARRAY,r,e.LINEAR);for(let r of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D_ARRAY,r,e.CLAMP_TO_EDGE);return t}send(e){let{gl:t}=this,r=t.getParameter(t.UNPACK_FLIP_Y_WEBGL),i=t.getParameter(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL);t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Gt,Vt,2,t.RGBA,t.FLOAT,e.texels),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,r),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i),this.version=e.version}};var mn=512,mr=3,el=new WeakMap,Ht=class n{static{u(this,"CloudMap")}static bind(e){var t;let r=(t=el.get(e))!==null&&t!==void 0?t:n.create(e);e.activeTexture(e.TEXTURE0+mr),e.bindTexture(e.TEXTURE_2D,r),e.activeTexture(e.TEXTURE0)}static create(e){let t=e.createTexture(),r=new qe(e),i=e.createFramebuffer();el.set(e,t),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texStorage2D(e.TEXTURE_2D,Math.log2(mn)+1,e.RGBA8,mn,mn),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let o of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,o,e.REPEAT);e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.viewport(0,0,mn,mn);let s=new G(e,C.frag.cloud_map);return s.use(),s.draw(),s.dispose(),e.generateMipmap(e.TEXTURE_2D),e.deleteFramebuffer(i),r.restore(),t}};var _f=2,xi=8192,xf=1600,tl=.2,so=new WeakMap,Hr=class{static{u(this,"CloudShadows")}static of(e){var t;return(t=so.get(e))!==null&&t!==void 0?t:null}static set(e,t){t?so.set(e,t):so.delete(e)}},wf=xi/16,yf=5e-4,wi=class n{static{u(this,"CloudShadowMap")}constructor(e){this.gl=e,this.program=null,this.target=null,this.works=!0,this.middle=[0,0],this.shape=null,this.change=[0,0]}static strength(e,t){return t*me.step(.03,tl,e)}static slope(e){let t=Math.max(e[1],tl);return[e[0]/t,e[2]/t]}update(e,t,r,i,s,o){let a=n.strength(r[1],i);if(a<=0||!this.works)return null;let l=n.slope(r),h=l.map((m,p)=>m*xf+o[p]*1e3),c=l.map((m,p)=>h[p]+t[p*2]-m*t[1]);if(!this.fits(c,s,o)){let m=xi/Vr;this.middle=[Math.round(c[0]/m)*m,Math.round(c[1]/m)*m],this.shape=s,this.change=[o[2],o[3]],this.draw(e,s,o)}let[d,f]=this.middle;return this.works?{place:[d-h[0],f-h[1],1/xi,a],sun:[r[0],r[1],r[2]]}:null}fits(e,t,r){return!!this.shape&&this.shape.every((i,s)=>i===t[s])&&this.middle.every((i,s)=>Math.abs(i-e[s])<wf)&&this.change.every((i,s)=>Math.abs(i-r[s+2])<yf)}dispose(){var e;(e=this.program)===null||e===void 0||e.dispose(),this.target&&this.gl.deleteFramebuffer(this.target),this.program=this.target=null,this.shape=null}draw(e,t,r){var i;let{gl:s}=this,o=new qe(s,!1);if(this.target?s.bindFramebuffer(s.FRAMEBUFFER,this.target):this.works=this.attach(e),this.works){let a=(i=this.program)!==null&&i!==void 0?i:this.program=new G(s,C.frag.cloud_shadow_map);s.viewport(0,0,Vr,Vr),a.use(),Ht.bind(s),s.uniform1i(a.uniform("u_cloudMap"),mr),s.uniform4fv(a.uniform("u_cloudShape"),t),s.uniform4fv(a.uniform("u_cloudMove"),r),s.uniform3f(a.uniform("u_around"),this.middle[0]/1e3,this.middle[1]/1e3,xi/1e3),a.draw()}o.restore()}attach(e){let{gl:t}=this;return t.getExtension("EXT_color_buffer_float"),t.bindFramebuffer(t.FRAMEBUFFER,this.target=t.createFramebuffer()),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,e,0,_f),t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE}};var pr={common:12,sceneReaders:10},oo=new WeakMap,Xt=class{static{u(this,"FogSkies")}static of(e){var t;return e.colorFromSky&&(t=oo.get(e))!==null&&t!==void 0?t:null}static set(e,t){t?oo.set(e,t):oo.delete(e)}};var bf=[0,0,0,0],Tf=[0,1,0,0],Wt=class n{static{u(this,"SceneUniforms")}static during(e){let t=n.view;n.view=++n.views;try{e()}finally{n.view=t}}static send(e,t,r){let i=t.programState,s=!!i.uniform("u_receiveShadows");s&&(t.setInt("u_receiveShadows",r.receiveShadows?1:0),Bt.bind(e,t,Bt.any?r.reflectionPoint():null));let{fog:o,readsScene:a}=r;if(i.hasCommon(n.view,o,a))return;let l=u(()=>t.use(),"use"),h=u((c,d,f)=>i.sendCommon(c,d,f,l),"send");h(M.U_VIEW_MATRIX,"mat4",ne.mainCamera.viewMatrix),s&&n.shade(h,o),n.haze(h,o,a)}static shade(e,t){var r;e("u_shadowAtlasMap","int",2);let i=Hr.of(t);e("u_cloudShadow","vec4",(r=i?.place)!==null&&r!==void 0?r:bf),i&&e("u_cloudShadowSun","vec3",i.sun)}static haze(e,t,r){if(e(M.U_FOG_ENABLED,"int",t.enabled?1:0),e("u_fogSky","int",r?pr.sceneReaders:pr.common),!t.enabled)return;let i=Xt.of(t);e("u_fogSun","vec4",i?[i.sun[0],i.sun[1],i.sun[2],1]:Tf),i&&(e("u_fogAirTint","vec3",i.tint),e("u_fogNight","vec3",i.night)),e(M.U_FOG_COLOR,"vec3",t.color.toVec3()),e(M.U_FOG_DENSITY,"float",t.density),e(M.U_FOG_DISTANCE,"float",t.distance),e(M.U_FOG_TYPE,"int",t.fogType),e(M.U_FOG_HEIGHT_FALLOFF,"float",t.heightFalloff),e(M.U_FOG_BASE_HEIGHT,"float",t.baseHeight)}};Wt.view=0;Wt.views=0;var mt=class{static{u(this,"ModelPartUri")}static parse(e){let t=e.indexOf("#");if(t<0)return null;let r=/^(mesh|skin|anim|image)\/(\d+)$/.exec(e.slice(t+1));return r?{modelUri:e.slice(0,t),kind:r[1],index:Number(r[2])}:null}static of(e,t,r){return`${e}#${t}/${r}`}};var rl=V.sphere(),Te=class n extends oe{static{u(this,"MeshRendererBehaviour")}static instanciate(e){return new n(e)}get fog(){return this.parent.scene.sceneFog}constructor(e){super(e),this._gl=e,this._className="MeshRendererBehaviour",this.receiveShadows=!0,this.meshUri="",this._meshLoading=null,this.drawPrimitiveType=_e.TRIANGLES,this._serializationIgnoreKeys.push("_meshLoading")}get serializesMesh(){return!this.meshUri}whenMeshLoaded(){var e;return(e=this._meshLoading)!==null&&e!==void 0?e:Promise.resolve()}draw(){var e;let t=!((e=this.mesh)===null||e===void 0)&&e.meshData?this.readyShader():null;if(t){t.hold();try{this.getWorldMatrixLocations(),Wt.send(this._gl,t,this),this.setShaderVariables(),super.draw()}finally{t.letGo()}}}reflectionPoint(){return this.worldBounds(rl)?rl.center:this.transform.worldPosition}initializeShader(){super.initializeShader(),this.shader&&(this.mesh.meshData?this.gpuMesh.fill(this.mesh.meshData,this.drawPrimitiveType):this.meshUri&&(this._meshLoading=this.loadMesh().catch(e=>console.error(`MeshRenderer: cannot load ${this.meshUri}`,e))))}async useMeshUri(e){var t;this.meshUri=e,(t=this.mesh)!==null&&t!==void 0||(this.mesh=new Se),this._meshLoading=this.loadMesh(),await this._meshLoading}useMeshData(e){this.meshUri="",this.mesh=new Se,this.mesh.meshData=e,this.shader&&this._initialized&&this.gpuMesh.fill(e,this.drawPrimitiveType)}async loadMesh(){let e=mt.parse(this.meshUri);if(!e||e.kind!=="mesh")throw new Error(`meshUri "${this.meshUri}" is not <model>#mesh/<n>`);let r=(await B.for(this._gl).getModel(e.modelUri)).meshes[e.index];if(!r)throw new Error(`${this.meshUri}: the model has no mesh ${e.index}`);this.mesh.meshData=r,this.shader&&this._initialized&&this.gpuMesh.fill(r,this.drawPrimitiveType)}toJsonObject(){let e=super.toJsonObject();return this.meshUri?{...e,meshUri:this.meshUri}:e}fromJson(e){var t;super.fromJson(e),this.meshUri=(t=e.meshUri)!==null&&t!==void 0?t:""}getWorldMatrixLocations(){var e;if(!(!((e=this.shader)===null||e===void 0)&&e.shaderProgram))return;let t=this.shader.programState;this._worldMatrixUniformLocation=t.uniform(M.U_WORLD_MATRIX),this._worldInverseTransposeMatrixUniformLocation=t.uniform(M.U_WORLD_INVERSE_TRANSPOSE_MATRIX)}};Te.inspector={namespace:"renderer",fields:{receiveShadows:{header:"Shadows and reflections",order:1,label:"Receives shadows"},meshUri:{header:"Files",readOnly:!0,label:"Mesh",tooltip:"The model file the mesh comes from"}}};var Ef=["INSTANCED","WIND","GRASS","PROP","PROP_NORMAL","ALPHA_CUT","IMPOSTOR","FADE","ROUND_LIGHT","GRASS_BLADES"],pn=class extends Te{static{u(this,"InstancedMeshRendererBehaviour")}get layout(){return js}constructor(e){super(e),this._className="InstancedMeshRendererBehaviour",this.wind=null,this.tipShade=0,this.tipColor=null,this.prop=!1,this.alphaCutoff=0,this.propNormalMap=!1,this.impostor=!1,this.roundLight=null,this.fade=null,this.blades=null,this.drawCount=null,this.data=new Float32Array(0),this.total=0,this.buffer=null,this.uploaded=-1,this.version=0,this.localBounds=V.sphere(),this.hasBounds=!1,this.parts=0,this.instancedVariant=De.plain,this._serializationIgnoreKeys.push("data","buffer","uploaded","localBounds","parts","instancedVariant")}setInstances(e,t=Math.floor(e.length/this.layout.floats),r){var i;if(this.data=e,this.total=Math.min(t,Math.floor(e.length/this.layout.floats)),this.version++,r){x.copy(this.localBounds.center,r.center),this.localBounds.radius=r.radius,this.hasBounds=this.total>0;return}let s=V.localSphere((i=this.mesh)===null||i===void 0?void 0:i.meshData);this.hasBounds=!!s&&ct.bounds(this.localBounds,e,this.total,s)}get instanceTotal(){return this.total}get instancesDrawn(){var e;return Math.max(0,Math.min((e=this.drawCount)!==null&&e!==void 0?e:this.total,this.total))}get isEmpty(){return this.instancesDrawn===0}instancesWithin(e){return this.instancesDrawn}get deformationVersion(){return this.version}get instancing(){let e=this.upload();return e?{buffer:e,count:this.instancesDrawn,layout:this.layout}:null}get alphaThreshold(){return this.alphaCutoff>0?this.alphaCutoff:super.alphaThreshold}worldBounds(e){var t,r;return!this.hasBounds||!this.parent?!1:(V.transformSphere(e,this.localBounds,this.parent.transform.modelMatrix),e.radius+=(r=(t=this.shader)===null||t===void 0?void 0:t.boundsMargin)!==null&&r!==void 0?r:0,!0)}get variant(){let e=[!0,!!this.wind,this.tipShade>0,this.prop,this.prop&&this.propNormalMap,this.alphaThreshold>0,this.impostor,!!this.fade,!!this.roundLight,!!this.blades],t=0;for(let r=0;r<e.length;r++)e[r]&&(t|=1<<r);return t!==this.parts&&(this.parts=t,this.instancedVariant=De.of(...Ef.filter((r,i)=>e[i]))),this.instancedVariant}issueDraw(){var e;let t=this.shader,r=this.instancesDrawn,i=this.upload(),s=t?.shaderProgram;!t||!r||!i||!s||(this.wind&&t.setVec4("u_wind",this.wind),this.roundLight&&t.setVec3("u_round",[this.roundLight.center,this.roundLight.radius,this.roundLight.height]),this.fade&&t.setVec3("u_fade",[this.fade.start,this.fade.end,this.fade.into?1:0]),this.blades&&(t.setVec4("u_bladeRange",[...this.blades.range,...this.blades.edge]),t.setFloat("u_bladeDry",this.blades.dry)),this.tipShade>0&&(t.setFloat("u_tipShade",this.tipShade),t.setVec4("u_tipColor",(e=this.tipColor)!==null&&e!==void 0?e:[0,0,0,0])),this._gl.drawElementsInstanced(this.drawPrimitiveType,this.indexCount,this.gpuMesh.indexType,0,r))}destroy(){this.buffer&&this._gl.deleteBuffer(this.buffer),this.buffer=null,super.destroy()}upload(){if(!this.total)return null;let e=this._gl;return this.buffer||(this.buffer=e.createBuffer()),this.uploaded!==this.version&&(e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.bufferData(e.ARRAY_BUFFER,this.data.subarray(0,this.total*this.layout.floats),e.DYNAMIC_DRAW),this.uploaded=this.version),this.buffer}};pn.inspector={namespace:"renderer",fields:{tipShade:{header:"Instances",range:{min:0,max:1,step:.01},unit:"%",label:"Darker foot",tooltip:"How much darker the foot of each instance is than its top"},alphaCutoff:{header:"Instances",range:{min:0,max:1,step:.01},unit:"%",readOnly:!0,label:"Alpha cutoff",tooltip:"Texels with less alpha are not drawn: set before it starts"},prop:{header:"Instances",readOnly:!0,label:"Baked prop"},propNormalMap:{header:"Instances",readOnly:!0,label:"Prop relief"},impostor:{header:"Instances",readOnly:!0,label:"Impostor"},drawCount:{header:"Instances",min:0,label:"Instances drawn"},total:{hidden:!0},version:{hidden:!0},hasBounds:{hidden:!0}}};var il=De.of("SKINNED"),Af=il.with("ALPHA_CUT"),nl=class n extends Te{static{u(this,"SkinnedMeshRendererBehaviour")}static instanciate(e){return new n(e)}constructor(e){super(e),this._className="SkinnedMeshRendererBehaviour",this.skinUri="",this.boneIds=[],this.bones=[],this.inverseBindMatrices=[],this._jointTexture=null,this.jointData=new Float32Array(0),this.loaded=!1,this.loading=null,this.scratch=S.create(),this.meshInverse=S.create(),this.jointReach=new Float32Array(0),this._deformationVersion=0,this._serializationIgnoreKeys.push("bones","inverseBindMatrices","_jointTexture","jointData","loaded","loading","scratch","meshInverse","jointReach","_deformationVersion")}get jointTexture(){return this.loaded?this._jointTexture:null}get inverseBinds(){return this.inverseBindMatrices}get serializesMesh(){return!1}whenLoaded(){var e;return(e=this.loading)!==null&&e!==void 0?e:Promise.resolve()}get variant(){return super.variant.has("ALPHA_CUT")?Af:il}initializeShader(){this.shader&&(this.shader.initialize(this.variant),this.loading=this.load().catch(e=>console.error(`SkinnedMeshRenderer: cannot load ${this.meshUri}`,e)))}async load(){var e;let t=mt.parse(this.meshUri);if(!t||t.kind!=="mesh")throw new Error(`meshUri "${this.meshUri}" is not <model>#mesh/<n>`);let r=await B.for(this._gl).getModel(t.modelUri),i=r.meshes[t.index];if(!i)throw new Error(`${this.meshUri}: the model has no mesh ${t.index}`);let s=mt.parse(this.skinUri),o=s?.kind==="skin"?r.skins[s.index]:void 0;this.inverseBindMatrices=(e=o?.inverseBindMatrices)!==null&&e!==void 0?e:[],this.mesh.meshData=i,this.gpuMesh.fill(i,this.drawPrimitiveType),this.createJointTexture(Math.max(1,this.inverseBindMatrices.length)),this.jointReach=n.jointReach(i,this.inverseBindMatrices),this.loaded=!0,this._deformationVersion++}static jointReach(e,t){let r=new Float32Array(t.length).fill(-1),i=t.map(l=>{var h;return S.getTranslation(x.create(),(h=S.invert(S.create(),l))!==null&&h!==void 0?h:S.create())}),{joints:s,weights:o,vertices:a}=e;if(!s?.length||!o?.length)return r;for(let l=0;l<a.length;l++){let h=0;for(let d=1;d<4;d++)o[l*4+d]>o[l*4+h]&&(h=d);let c=s[l*4+h];c===void 0||c>=i.length||(r[c]=Math.max(r[c],x.distance(a[l],i[c])))}return r}worldBounds(e){var t,r,i;if(!this.loaded||!this.parent)return!1;(this.bones.length!==this.boneIds.length||this.bones.some(m=>!m))&&this.resolveBones();let s=V.maxScale(this.parent.transform.modelMatrix),o=1/0,a=1/0,l=1/0,h=-1/0,c=-1/0,d=-1/0,f=e.center;for(let m=0;m<this.bones.length;m++){let p=this.bones[m],g=((t=this.jointReach[m])!==null&&t!==void 0?t:-1)*s;!p||g<0||(S.getTranslation(f,p.modelMatrix),o=Math.min(o,f[0]-g),h=Math.max(h,f[0]+g),a=Math.min(a,f[1]-g),c=Math.max(c,f[1]+g),l=Math.min(l,f[2]-g),d=Math.max(d,f[2]+g))}return o>h?!1:(x.set(e.center,(o+h)/2,(a+c)/2,(l+d)/2),e.radius=Math.hypot(h-o,c-a,d-l)/2+((i=(r=this.shader)===null||r===void 0?void 0:r.boundsMargin)!==null&&i!==void 0?i:0),!0)}get deformationVersion(){return this._deformationVersion}createJointTexture(e){let t=this._gl;this.jointData=new Float32Array(e*16);for(let r=0;r<e;r++)this.jointData.set(S.create(),r*16);this._jointTexture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this._jointTexture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,4,e,0,t.RGBA,t.FLOAT,this.jointData),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}resolveBones(){var e;let t=(e=this.parent)===null||e===void 0?void 0:e.scene;t&&(this.bones=this.boneIds.map(r=>{var i,s;return(s=(i=t.getEntitieByUuid(r))===null||i===void 0?void 0:i.transform)!==null&&s!==void 0?s:null}))}beforeRender(){if(!this.loaded||!this._jointTexture)return;(this.bones.length!==this.boneIds.length||this.bones.some(s=>!s))&&this.resolveBones();let e=this.parent.transform;for(;e.parent;)e=e.parent;e.updateMatrices(),S.invert(this.meshInverse,this.parent.transform.modelMatrix);let t=Math.min(this.inverseBindMatrices.length,this.jointData.length/16),r=!1;for(let s=0;s<t;s++){let o=this.bones[s];if(!o)continue;S.multiply(this.scratch,this.meshInverse,o.modelMatrix),S.multiply(this.scratch,this.scratch,this.inverseBindMatrices[s]);let a=s*16;if(!r){for(let l=0;l<16;l++)if(this.jointData[a+l]!==this.scratch[l]){r=!0;break}}this.jointData.set(this.scratch,a)}if(!r)return;this._deformationVersion++;let i=this._gl;i.bindTexture(i.TEXTURE_2D,this._jointTexture),i.texSubImage2D(i.TEXTURE_2D,0,0,0,4,this.jointData.length/16,i.RGBA,i.FLOAT,this.jointData),i.bindTexture(i.TEXTURE_2D,null)}draw(){let e=this.loaded?this.readyShader():null;if(!e)return;let t=this._gl;e.use(),t.activeTexture(t.TEXTURE0+7),t.bindTexture(t.TEXTURE_2D,this._jointTexture);let r=e.programState.uniform(M.U_JOINT_TEXTURE);t.uniform1i(r,7),t.activeTexture(t.TEXTURE0),super.draw(),vr.disableSkinAttributes(t,e.shaderProgram)}destroy(){super.destroy(),this._jointTexture&&this._gl.deleteTexture(this._jointTexture),this._jointTexture=null,this.loaded=!1}toJsonObject(){let{mesh:e,...t}=super.toJsonObject();return{...t,meshUri:this.meshUri,skinUri:this.skinUri,boneIds:[...this.boneIds]}}fromJson(e){var t,r,i;super.fromJson(e),this.meshUri=(t=e.meshUri)!==null&&t!==void 0?t:"",this.skinUri=(r=e.skinUri)!==null&&r!==void 0?r:"",this.boneIds=[...(i=e.boneIds)!==null&&i!==void 0?i:[]]}};var gr=class n extends H{static{u(this,"ColorMaterial")}constructor(){super("ColorMaterial"),this.color=new T,this.assetUri=""}get type(){return this.constructor.name}static instanciate(){return new n}toJsonObject(){return{...super.toJsonObject(),name:this.name,color:this.color.toJsonObject(),...this.assetUri?{assetUri:this.assetUri}:{}}}fromJson(e){var t;super.fromJson(e),this.assetUri=(t=e.assetUri)!==null&&t!==void 0?t:this.assetUri,this.name=e.name,this.color=T.createFromJsonData(e.color)}};gr.inspector={namespace:"material",fields:{color:{header:"Surface",order:0,label:"Colour"},assetUri:{hidden:!0}}};var ke=class n extends gr{static{u(this,"UnlitMaterial")}constructor(){super(...arguments),this._className="UnlitMaterial",this.uvScale=new Nr(1,1),this.uvOffset=new Nr(0,0),this.alphaCutoff=0}toJsonObject(){var e;return{...super.toJsonObject(),mainTex:(e=this.mainTex)===null||e===void 0?void 0:e.toJsonObject(),uvScale:[...this.uvScale.vector],uvOffset:[...this.uvOffset.vector],alphaCutoff:this.alphaCutoff}}async fromJson(e){var t,r;super.fromJson(e),this.alphaCutoff=(t=e.alphaCutoff)!==null&&t!==void 0?t:this.alphaCutoff,!((r=e.mainTex)===null||r===void 0)&&r.url&&(this.mainTex=await B.for().getTexture(e.mainTex.url)),e.uvScale&&this.uvScale.set(...e.uvScale),e.uvOffset&&this.uvOffset.set(...e.uvOffset)}static instanciate(){return new n}destroy(){this.mainTex&&this.mainTex.destroy()}};ke.inspector={namespace:"material",fields:{alphaCutoff:{header:"Surface",order:1,range:{min:0,max:1,step:.01},unit:"%",label:"Cut out",tooltip:"Parts of the colour texture with less alpha than this are not drawn, hide nothing and cast no shadow; 0% draws them all"},uvScale:{header:"Texture position",label:"Repetitions",tooltip:"How many times the textures repeat across and down"},uvOffset:{header:"Texture position",label:"Offset"}}};var yi=class n extends gr{static{u(this,"CubemapMaterial")}constructor(){super(...arguments),this._className="CubemapMaterial"}async fromJson(e){var t;if(super.fromJson(e),!((t=e.mainTex)===null||t===void 0)&&t.uris){let r=e.mainTex.uris;this.mainTex=await B.for().getCubemap({right:r[0],left:r[1],up:r[2],bottom:r[3],front:r[4],back:r[5]})}}toJsonObject(){var e;return{...super.toJsonObject(),mainTex:(e=this.mainTex)===null||e===void 0?void 0:e.toJsonObject()}}static instanciate(){return new n}};var bi=class extends yi{static{u(this,"SkyboxMaterial")}constructor(){super(...arguments),this._className="SkyboxMaterial",this.skyColor=new T(.35,.53,.7,1),this.horizonColor=new T(.7,.75,.8,1),this.groundColor=new T(.2,.2,.2,1),this.exponent=.6,this.atmosphere=!1,this.turbidity=new q(2,0,20,.1),this.airDensity=new q(1,0,5,.05),this.airColor=new T(1,1,1,1),this.skyBrightness=new q(1,0,4,.05),this.nightColor=new T(.01,.016,.036,1),this.altitude=new q(200,0,5e4,100),this.panorama="",this.panoramaRotation=new q(0,0,360,1),this.panoramaExposure=new q(1,0,8,.05)}toJsonObject(){return{...super.toJsonObject(),horizonColor:this.horizonColor.toJsonObject(),skyColor:this.skyColor.toJsonObject(),groundColor:this.groundColor.toJsonObject(),exponent:this.exponent,atmosphere:this.atmosphere,turbidity:this.turbidity.toJsonObject(),airDensity:this.airDensity.toJsonObject(),airColor:this.airColor.toJsonObject(),skyBrightness:this.skyBrightness.toJsonObject(),nightColor:this.nightColor.toJsonObject(),altitude:this.altitude.toJsonObject(),panorama:this.panorama,panoramaRotation:this.panoramaRotation.toJsonObject(),panoramaExposure:this.panoramaExposure.toJsonObject()}}async fromJson(e){var t;await super.fromJson(e),this.horizonColor=T.createFromJsonData(e.horizonColor),this.skyColor=T.createFromJsonData(e.skyColor),this.groundColor=T.createFromJsonData(e.groundColor),this.exponent=e.exponent||this.exponent,this.atmosphere=!!e.atmosphere,this.panorama=(t=e.panorama)!==null&&t!==void 0?t:"";for(let r of["turbidity","airDensity","airColor","skyBrightness","nightColor","altitude","panoramaRotation","panoramaExposure"])e[r]&&this[r].fromJson(e[r])}};var Xr=class n extends X{static{u(this,"CubePrimitive")}static instanciate(e,t,r,i){return new n}constructor(e=2){let t=e/2,r=[],i=[],s=[],o=[],a=u((l,h,c,d,f,m,p,g,v,_)=>{r.push(l,h,c,d),i.push(f,f,f,f),s.push(m,p,g,v),o.push(_+0,_+1,_+2,_+0,_+2,_+3)},"addFace");a([-t,-t,t],[t,-t,t],[t,t,t],[-t,t,t],[0,0,1],[0,0],[1,0],[1,1],[0,1],0),a([-t,t,-t],[t,t,-t],[t,-t,-t],[-t,-t,-t],[0,0,-1],[0,1],[0,0],[1,0],[1,1],4),a([-t,t,t],[t,t,t],[t,t,-t],[-t,t,-t],[0,1,0],[0,1],[1,1],[1,0],[0,0],8),a([-t,-t,-t],[t,-t,-t],[t,-t,t],[-t,-t,t],[0,-1,0],[0,1],[1,1],[1,0],[0,0],12),a([t,-t,t],[t,-t,-t],[t,t,-t],[t,t,t],[1,0,0],[0,0],[1,0],[1,1],[0,1],16),a([-t,-t,-t],[-t,-t,t],[-t,t,t],[-t,t,-t],[-1,0,0],[0,0],[1,0],[1,1],[0,1],20),super(r,i,s,o)}};var sl=class extends X{static{u(this,"QuadPrimitive")}constructor(e=2){let t=e/2,r=[],i=[],s=[],o=[];u((l,h,c,d,f,m,p,g,v,_)=>{r.push(l,h,c,d),i.push(f,f,f,f),s.push(m,p,g,v),o.push(_+0,_+1,_+2,_+0,_+2,_+3)},"addFace")([-t,-t,0],[t,-t,0],[t,t,0],[-t,t,0],[0,0,1],[0,0],[1,0],[1,1],[0,1],0),super(r,i,s,o)}};var ol=class n extends Xr{static{u(this,"SkyboxPrimitive")}static instanciate(e,t,r,i){return new n}constructor(e=2){super(e)}};var al=class extends X{static{u(this,"SpherePrimitive")}constructor(e=1,t=32,r=16){let i=[],s=[],o=[],a=[];for(let l=0;l<=r;++l){let h=l/r,c=h*Math.PI;for(let d=0;d<=t;++d){let f=d/t,m=f*2*Math.PI,p=e*Math.sin(c)*Math.cos(m),g=e*Math.cos(c),v=e*Math.sin(c)*Math.sin(m);i.push([p,g,v]);let _=x.fromValues(p,g,v);x.normalize(_,_),s.push(Array.from(_)),o.push([f,h])}}for(let l=0;l<r;++l)for(let h=0;h<t;++h){let c=l*(t+1)+h,d=c+t+1;a.push(c,c+1,d),a.push(c+1,d+1,d)}super(i,s,o,a)}};var ll=class extends X{static{u(this,"TrianglePrimitive")}constructor(){let e=[[0,1,0],[-1,-1,0],[1,-1,0]],t=[[0,0,1],[0,0,1],[0,0,1]],r=[[.5,1],[0,0],[1,0]],i=[0,1,2];super(e,t,r,i)}};var hl=class n extends X{static{u(this,"PlanePrimitive")}static instanciate(e,t,r,i){return new n}constructor(e=1){e=Math.max(1,Math.floor(e));let r=e/2,i=1,s=[],o=[],a=[],l=[];for(let h=0;h<=e;h++)for(let c=0;c<=e;c++){let d=-r+c*i,f=-r+h*i;s.push(x.fromValues(d,0,f)),o.push(x.fromValues(0,1,0)),a.push(J.fromValues(c/e,h/e))}for(let h=0;h<e;h++)for(let c=0;c<e;c++){let d=h*(e+1)+c;l.push(d,d+(e+1),d+(e+1)+1),l.push(d,d+(e+1)+1,d+1)}super(s,o,a,l)}};var cl=class n extends X{static{u(this,"LathePrimitive")}static instanciate(){return new n([[0,1],[1,0],[0,-1]])}constructor(e,t=24,r=Math.PI*2,i=0){let s=[],o=[],a=[],l=[],h=e.length,c=[0];for(let f=1;f<h;f++)c.push(c[f-1]+Math.hypot(e[f][0]-e[f-1][0],e[f][1]-e[f-1][1]));let d=c[h-1]||1;for(let f=0;f<h;f++){let m=e[Math.max(0,f-1)],p=e[Math.min(h-1,f+1)],g=p[0]-m[0],v=p[1]-m[1],_=Math.hypot(g,v)||1,b=-v/_,y=g/_,[E,w]=[e[f][0],e[f][1]];for(let A=0;A<=t;A++){let R=A/t,L=i+R*r,I=Math.cos(L),P=Math.sin(L);s.push([E*I,w,E*P]),o.push([b*I,y,b*P]),a.push([R,c[f]/d])}}for(let f=0;f<h-1;f++)for(let m=0;m<t;m++){let p=f*(t+1)+m,g=p+t+1;l.push(p,p+1,g),l.push(p+1,g+1,g)}super(s,o,a,l)}};var xe=class n{static{u(this,"LoadingWork")}static track(e){n.started++;let t=u(()=>{n.done++},"end");return e.then(t,t),e}static goesOn(){n.steps++}static get unfinished(){return n.steps}static get pending(){return n.started-n.done}static count(){return{started:n.started,done:n.done}}};xe.started=0;xe.done=0;xe.steps=0;function ul(){return new Promise(n=>{let e=!0,t=u(()=>{e&&(e=!1,clearTimeout(r),setTimeout(n,0))},"go"),r=setTimeout(t,250);typeof requestAnimationFrame=="function"?requestAnimationFrame(t):t()})}u(ul,"betweenFrames");var Sf=8,pt=class n{static{u(this,"ProgramQueue")}static get spread(){return n.spreading>0}static begin(){n.spreading++}static end(){if(n.spreading=Math.max(0,n.spreading-1),!n.spread)for(let e of n.waiting.splice(0))e()}static run(e){return new Promise((t,r)=>{let i=u(()=>{try{t(e())}catch(s){r(s)}},"turn");if(!n.spread)return i();n.waiting.push(i),n.work()})}static async work(){if(!n.running){for(n.running=!0;n.waiting.length;){await ul();let e=performance.now();for(;n.waiting.length&&performance.now()-e<Sf;)n.waiting.shift()()}n.running=!1}}};pt.spreading=0;pt.running=!1;pt.waiting=[];var Mf=[["CameraBlock",0],["LightsBlock",1],["ShadowsBlock",2]],vn=class n{static{u(this,"ProgramLinker")}static link(e,t,r){let i=n.compile(e,e.VERTEX_SHADER,t.vertex,r.vertex),s=n.compile(e,e.FRAGMENT_SHADER,t.fragment,r.fragment),o=i&&s?n.join(e,i,s,r):null;return i&&e.deleteShader(i),s&&e.deleteShader(s),o}static join(e,t,r,i){let s=e.createProgram();if(!s)return null;if(e.attachShader(s,t),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))return console.error(`[Shader Link Error] ${i.vertex} with ${i.fragment}:
${e.getProgramInfoLog(s)}`),e.deleteProgram(s),null;for(let[o,a]of Mf){let l=e.getUniformBlockIndex(s,o);l!==e.INVALID_INDEX&&e.uniformBlockBinding(s,l,a)}return s}static compile(e,t,r,i){let s=e.createShader(t);if(!s)return null;if(e.shaderSource(s,r),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS))return s;let o=r.split(`
`);return console.error(`[Shader Compilation Error] ${t===e.VERTEX_SHADER?"Vertex":"Fragment"} Shader failed: ${i}`),console.error(`Info Log:
${e.getShaderInfoLog(s)}`),console.error(`Source Preview:
${o.slice(0,15).join(`
`)}${o.length>15?`
...`:""}`),e.deleteShader(s),null}};var dl=new WeakMap,Ti=class{static{u(this,"ShaderPrograms")}constructor(e,t){this.gl=e,this.maker=t,this.slots=new Map,this._current=null}get current(){return this._current}get currentState(){var e;let t=this._current,r=t?.program;return r?(((e=t.state)===null||e===void 0?void 0:e.program)!==r&&(t.state={program:r,of:Pe.of(this.gl,r)}),t.state.of):null}get ready(){let e=0;for(let t of this.slots.values())t.program&&e++;return e}isReady(e){var t;return!!(!((t=this.slots.get(e))===null||t===void 0)&&t.program)}select(e){let t=this.slots.get(e);return t||this.build(e),t?.program?(this._current=t,!0):!1}build(e){var t;let r=this.slots.get(e);return r?.program&&!r.building?Promise.resolve(!0):(r||this.slots.set(e,r={program:null,shared:!1,uniforms:new oi,building:null,again:!1}),(t=r.building)!==null&&t!==void 0?t:r.building=this.start(e,r))}async rebuild(){let e=[...this.slots].map(([t,r])=>{var i;return r.building&&(r.again=!0),(i=r.building)!==null&&i!==void 0?i:r.building=this.start(t,r)});return(await Promise.all(e)).every(Boolean)}destroy(){for(let e of this.slots.values())this.drop(e);this.slots.clear(),this._current=null}start(e,t){let r=u(async()=>{let i;do t.again=!1,i=await this.make(e,t);while(t.again);return i},"work");return xe.track(r().finally(()=>{t.building=null}))}async make(e,t){let r=await this.maker.compose(e);if(!r)return!1;let i=u(()=>this.link(e,t,r),"link");return pt.spread?pt.run(i):i()}link(e,t,r){var i;if(this.slots.get(e)!==t)return!1;let s=this.maker.shares,o=s?this.sharedProgram(r):vn.link(this.gl,r,this.maker.uris);return o?(o!==t.program&&(this.drop(t),t.program=o,t.uniforms.clear()),t.shared=s,(i=this._current)!==null&&i!==void 0||(this._current=t),!0):!1}sharedProgram(e){var t;let r=dl.get(this.gl);r||dl.set(this.gl,r=new Map);let i=`${e.vertex}\0${e.fragment}`,s=(t=r.get(i))!==null&&t!==void 0?t:vn.link(this.gl,e,this.maker.uris);return s&&r.set(i,s),s}drop(e){e.program&&!e.shared&&this.gl.deleteProgram(e.program),e.program=null}};var Rt=class n extends H{static{u(this,"Shader")}static instanciate(e,t){return new n(e,t)}get shaderProgram(){var e,t;return(t=(e=this.programs.current)===null||e===void 0?void 0:e.program)!==null&&t!==void 0?t:void 0}get boundsMargin(){return 0}get readsScene(){return!1}get reflectsSky(){return!1}get shadowShader(){return null}get initialized(){return!!this.shaderProgram}get isBuiltIn(){return!1}constructor(e,t,r=C.frag.color,i=C.vertex.default){super("Shader"),this.gl=e,this.material=t,this.fragUri=r,this.vertexUri=i,this._className="Shader",this.defines=[],this.shareProgram=!1,this.useOwn=()=>this.use(),this.useOwnProgram=()=>this.gl.useProgram(this.shaderProgram),this._serializationIgnoreKeys.push("programs","useOwn","useOwnProgram");let s=this;this.programs=new Ti(e,{compose:u(o=>s.compose(o),"compose"),get uris(){return{vertex:s.vertexUri,fragment:s.fragUri}},get shares(){return s.shareProgram||s.isBuiltIn}}),this._uuid=At()}initialize(e=De.plain){return this.programs.build(e)}select(e){return this.programs.select(e)}isReady(e){return this.programs.isReady(e)}get programsReady(){return this.programs.ready}async compose(e){if(!await this.prepare(e))return null;let{vertex:t,fragment:r}=await ft.read(this.vertexUri,this.fragUri),i=[...this.defines,...e.defines];return{vertex:ft.withDefines(this.editSource(t,"vertex"),i),fragment:ft.withDefines(this.editSource(r,"fragment"),i)}}prepare(e){return!0}editSource(e,t){return e}describeMesh(e){let t=this.programState;t.uniform("u_vertexColors")&&this.setFloat("u_vertexColors",e.color?1:0),t.uniform("u_vertexUv2")&&this.setFloat("u_vertexUv2",e.uv2?1:0)}hold(){n.held=null,this.use();let e=this.shaderProgram;e&&(n.held={shader:this,program:e})}letGo(){n.held=null}use(){var e;let t=this.shaderProgram;t&&(((e=n.held)===null||e===void 0?void 0:e.shader)===this&&n.held.program===t||(n.held=null,this.gl.useProgram(t),this.isBuiltIn&&this.claimProgram(this.programState)))}release(){}loadDataIntoShader(){if(!this.material)return;this.use();let e=this.material;e&&this.setVec4(M.U_MAT_COLOR,e.color.toVec4())}setMat4(e,t){this.send(e,"mat4",t)}setMat3(e,t){this.send(e,"mat3",t)}setVec4(e,t){this.send(e,"vec4",t)}setVec3(e,t){this.send(e,"vec3",t)}setVec2(e,t){this.send(e,"vec2",t)}setFloat(e,t){this.send(e,"float",t)}setInt(e,t){this.send(e,"int",t)}setVec4Array(e,t){this.send(e,"vec4",t)}send(e,t,r){let i=this.programs.current;if(!i)return;let s=this.programState;this.isBuiltIn&&(s.isUsedBy(this)||this.claimProgram(s),i.uniforms.add(e)),s.send(e,t,r,this.useOwn)}claimProgram(e){e.claim(this,this.programs.current.uniforms,this.useOwnProgram)}get programState(){var e;return(e=this.programs.currentState)!==null&&e!==void 0?e:Pe.of(this.gl,this.shaderProgram)}setTexture(e,t,r){this.use();let i=this.programState.uniform(e);i&&(this.gl.activeTexture(this.gl.TEXTURE0+r),this.gl.bindTexture(this.gl.TEXTURE_2D,t.glTexture),this.gl.uniform1i(i,r))}recompile(){this.programs.rebuild()}rebuildPrograms(){return this.programs.rebuild()}setDefine(e,t){this.defines.includes(e)!==t&&this.useDefines(t?[...this.defines,e]:this.defines.filter(r=>r!==e))}useDefines(e){e.length===this.defines.length&&e.every((t,r)=>t===this.defines[r])||(this.defines=e,this.recompile())}get cutsAlpha(){return!1}destroy(){this.programs.destroy()}toJsonObject(){var e;return{...super.toJsonObject(),uuid:this.uuid,type:this.constructor.name,fragUri:this.fragUri,vertexUri:this.vertexUri,material:(e=this.material)===null||e===void 0?void 0:e.toJsonObject()}}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};Rt.held=null;var fl={white:[255,255,255,255],black:[0,0,0,255],normal:[128,128,255,255]},ml=new WeakMap,pl=new WeakMap,vt=class{static{u(this,"FallbackTextures")}static cube(e){let t=ml.get(e);if(!t){ml.set(e,t=e.createTexture()),e.bindTexture(e.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(fl.black));e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.NEAREST)}return t}static get(e,t){let r=pl.get(e);r||pl.set(e,r={});let i=r[t];return i||(i=r[t]=e.createTexture(),e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(fl[t])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)),i}};var Ei=class n extends Rt{static{u(this,"UnlitShader")}static instanciate(e,t){return new n(e,t)}constructor(e,t){super(e,t,C.frag.default_unlit,C.vertex.default),this.gl=e,this.material=t,this._className="UnlitShader",this.loading=!1}get isBuiltIn(){return this.constructor===n&&this.fragUri===C.frag.default_unlit&&this.vertexUri===C.vertex.default}get cutsAlpha(){return this.fragUri===C.frag.default_unlit}loadDataIntoShader(){if(!this.material)return;super.loadDataIntoShader(),this.setVec4(M.U_MAT_COLOR,this.material.color.toVec4()),this.setVec2(M.U_UV_SCALE,this.material.uvScale.vector),this.setVec2(M.U_UV_OFFSET,this.material.uvOffset.vector);let e=this.material.mainTex;if(e&&!e.isImageLoaded&&!this.loading&&(this.loading=!0,e.setGL(this.gl),e.load().finally(()=>this.loading=!1)),e?.isImageLoaded)this.setTexture(M.U_MAIN_TEX,e,0);else{let t=this.programState.uniform(M.U_MAIN_TEX);t&&(this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,vt.get(this.gl,"white")),this.gl.uniform1i(t,0))}}release(){var e;!((e=this.material)===null||e===void 0)&&e.mainTex&&this.material.mainTex.unBind()}};var fe=class n{static{u(this,"Shadows2DState")}static off(){n.on=!1}};fe.on=!1;fe.texture=null;fe.area={x:0,y:0,width:1,height:1};fe.point=new Float32Array(Ft);fe.spot=new Float32Array(dt);var ao=5;var Ee=class n extends Ei{static{u(this,"SpriteShader")}static instanciate(e,t){return new n(e,t)}constructor(e,t){super(e,t),this._className="SpriteShader",this.lit=!1,this.edgeTex=null,this.fragUri=C.frag.sprite,this._serializationIgnoreKeys.push("lit","edgeTex")}get isBuiltIn(){return this.constructor===n&&this.fragUri===C.frag.sprite&&this.vertexUri===C.vertex.default}loadDataIntoShader(){var e;if(!this.material)return;super.loadDataIntoShader(),this.setInt("u_lit",this.lit?1:0);let t=!((e=this.edgeTex)===null||e===void 0)&&e.isImageLoaded?this.edgeTex:null;this.setInt("u_hasEdge",t?1:0),this.loadShadows2D();let r=this.programState.uniform("u_edgeTex");r&&(this.use(),this.gl.activeTexture(this.gl.TEXTURE1),this.gl.bindTexture(this.gl.TEXTURE_2D,t?t.glTexture:vt.get(this.gl,"white")),this.gl.uniform1i(r,1))}loadShadows2D(){let e=this.lit&&fe.on&&!!fe.texture;if(this.setInt("u_shadow2DOn",e?1:0),!e)return;let t=this.programState,r=this.gl,i=fe.area,s=t.uniform("u_shadow2D");s&&(r.activeTexture(r.TEXTURE0+ao),r.bindTexture(r.TEXTURE_2D,fe.texture),r.uniform1i(s,ao));let o=t.uniform("u_shadow2DArea");o&&r.uniform4f(o,i.x,i.y,i.width,i.height);let a=t.uniform("u_pointShadow2D");a&&r.uniform1fv(a,fe.point);let l=t.uniform("u_spotShadow2D");l&&r.uniform1fv(l,fe.spot)}};var Rf="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP4////fwAJ+wP99djxmgAAAABJRU5ErkJggg==",Cf="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNgYGD4DwABBAEAgLvRWwAAAABJRU5ErkJggg==",Lf="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNoaPj/HwAGggL/bOBDIwAAAABJRU5ErkJggg==",If="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP4z/D/PwAG/gL+0yubzgAAAABJRU5ErkJggg==",Df="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABbElEQVR42u2baw2EMBCEkVAJlYAUJCChEuoACUhBAhIqAQlzvaSXkDueB4XSnUn2F+GxH2XZtrsFgCKyaW+VN+utCzbgV8PouA3n6NjPF+vCpbfGm8NxuXCtMnUAyps5yeklGCbcKxkAKgzZAddpCPdUdwMwFzs+BcLcAUCHYJWKun8D5j/O1ze/9aXRUMcG0CJ9tbEAPMH53RC2Ot/jeerPAtDiuWqPAniy85sgrEX7XFTvBaAT/dUd+UXqPQA65KduKwCDfGXWAKjMhv7Up6CWAFjkLzsHIPe3PzkKpHz7s7FgDMAJAuC+AZSQp3IMoBEIoBkDcAIBuA8ADbnSbwCVYACVlORnNinKdeKzeYJEAELS39m0uIBwEQABEACDIPMA6QDEp8LiJ0Pip8PiF0S4JAYuinJZnBsj4NYYN0e5PQ4WSLBEhkVSYJkcCyVZKgsWS7Ncng0TYMsMm6bYNgc2TrJ1ls3TyLx9/gX+W1e5FJeGaQAAAABJRU5ErkJggg==",Pf="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABQUlEQVR42uXSWQqDQBREUZfmzl2aIZCI4tTTG6qq4f03de60rusUePPvwv4wBQ+w/E5ygK/8/82KAyy7ARa1Afb6oRVk0A+tIIt+WAVZ9MMqyKQfUkEm/ZAKsum7V5BN372CjPquFWTUd60gq75bBVn13SrIrO9SQWZ9lwqy65tXkF3fvAIEfdMKEPRNK0DRN6sARd+sAiR9kwqQ9E0qQNMfXgGa/vAKEPWHVoCoP7QCVP1hFaDqD6sAWX9IBcj6QypA1++uAF2/uwIG/a4KGPS7KmDRb66ARb+5Aib9pgqY9JsqYNOvroBNv7oCRv2qChj1qypg1S+ugFW/uAJm/aIKmPWLKmDXf62AXf+1AgX9xwoU9B8rUNG/rUBF/7YCJf3LCpT0LytQ0z9VoKZ/qkBR/1CBov6hAlX9rQJV/a2CD6AXyzoWQ9R4AAAAAElFTkSuQmCC",Nf="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAYElEQVR42u3QAQ0AAAwCIPuX1hzfIQLpcxEgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQLuG0bQw7Ko2TvAAAAAAElFTkSuQmCC",ue={white:"builtin://white",black:"builtin://black",normal:"builtin://normal",missing:"builtin://missing",spriteSquare:"builtin://sprite-square",spriteCircle:"builtin://sprite-circle",spriteTriangle:"builtin://sprite-triangle"},Uf={[ue.white]:Rf,[ue.black]:Cf,[ue.normal]:Lf,[ue.missing]:If,[ue.spriteSquare]:Nf,[ue.spriteCircle]:Df,[ue.spriteTriangle]:Pf},Yt=class{static{u(this,"BuiltinTextureUrls")}static of(e){return Uf[e]}};var Of=[{key:"mainTex",uniform:M.U_MAIN_TEX,unit:0,builtin:ue.white,fallback:"white"},{key:"normalTex",uniform:M.U_NORMAL_TEX,unit:1,builtin:ue.normal,fallback:"normal"},{key:"specularTex",uniform:"u_specularMap",unit:3,builtin:ue.white,fallback:"white"},{key:"roughnessTex",uniform:"u_roughnessMap",unit:4,builtin:ue.white,fallback:"white"},{key:"aoTex",uniform:"u_aoMap",unit:5,builtin:ue.white,fallback:"white"},{key:"emissiveTex",uniform:"u_emissiveMap",unit:6,builtin:ue.black,fallback:"black"}],Ai=class n extends Rt{static{u(this,"LitShader")}static instanciate(e,t){return new n(e,t)}constructor(e,t){super(e,t,C.frag.default_lit,C.vertex.default),this.gl=e,this.material=t,this._className="LitShader",this.askedDefaults=new Set}get isBuiltIn(){return this.constructor===n&&this.fragUri===C.frag.default_lit&&this.vertexUri===C.vertex.default}get reflectsSky(){var e;return((e=this.material)===null||e===void 0?void 0:e.reflection)>0}get cutsAlpha(){return this.fragUri===C.frag.default_lit}loadDataIntoShader(){if(!this.material)return;this.bindMaps(),super.loadDataIntoShader(),this.setVec4(M.U_MAT_COLOR,this.material.color.toVec4()),this.setVec2(M.U_UV_SCALE,this.material.uvScale.vector),this.setVec2(M.U_UV_OFFSET,this.material.uvOffset.vector),this.setFloat(M.U_SPECULAR_STRENGTH,this.material.specularStrength),this.setFloat(M.U_ROUGHNESS,Math.max(this.material.roughness,.01)),this.setFloat(M.U_NORMAL_MAP_STRENGTH,this.material.normalMapStrength),this.setFloat("u_reflection",this.material.reflection),this.setFloat("u_metallic",this.material.metallic);let{emissiveColor:e,emissiveStrength:t}=this.material;this.setVec3("u_emissiveColor",[e.r**2.2*t,e.g**2.2*t,e.b**2.2*t]),this.setFloat("u_emissiveStrength",t),this.setInt("u_metallicRoughnessPacked",this.hasPackedMetallicRoughness()?1:0),this.setInt("u_skyMap",dr.sky),this.setInt("u_probeMap",dr.probe),this.setVec3(M.U_CAMERA_POSITION,ne.mainCamera.transform.worldPosition)}bindMaps(){let e=this.gl,t=this.programState;for(let r of Of){let i=this.mapTexture(r);t.uniform(r.uniform)!==null&&(e.activeTexture(e.TEXTURE0+r.unit),i?.glTexture?e.bindTexture(e.TEXTURE_2D,i.glTexture):i?i.bind():e.bindTexture(e.TEXTURE_2D,vt.get(e,r.fallback)),this.setInt(r.uniform,r.unit))}e.activeTexture(e.TEXTURE0)}hasPackedMetallicRoughness(){let e=this.material.metallicRoughnessTex;return!!e&&e.textureUri!==ue.white}mapTexture(e){let t=e.key==="roughnessTex"&&this.hasPackedMetallicRoughness()?this.material.metallicRoughnessTex:this.material[e.key];return t?t.isImageLoaded?t:(t.setGL(this.gl),t.load(),null):(this.askDefault(e),null)}askDefault(e){this.askedDefaults.has(e)||(this.askedDefaults.add(e),Promise.resolve(B.for(this.gl).getTexture(e.builtin)).then(t=>{var r,i,s;(r=(i=this.material)[s=e.key])!==null&&r!==void 0||(i[s]=t)},()=>{}))}release(){super.release(),this.material.mainTex&&this.material.mainTex.unBind(),this.material.normalTex&&this.material.normalTex.unBind(),this.material.specularTex&&this.material.specularTex.unBind(),this.material.roughnessTex&&this.material.roughnessTex.unBind(),this.material.metallicRoughnessTex&&this.material.metallicRoughnessTex.unBind(),this.material.aoTex&&this.material.aoTex.unBind(),this.material.emissiveTex&&this.material.emissiveTex.unBind()}toJsonObject(){var e,t;return{...super.toJsonObject(),mainTex:(e=this.material.mainTex)===null||e===void 0?void 0:e.toJsonObject(),normalTex:(t=this.material.normalTex)===null||t===void 0?void 0:t.toJsonObject()}}static get EXTRA_MAP_DEFAULTS(){return gt.EXTRA_MAP_DEFAULTS}async fromJson(e){await super.fromJson(e),e.material&&await this.material.fromJson(e.material),await this.material.extraMapsFromJson(e)}};var lo=-.1,Ff=.09,gn=u((n,e,t)=>n+(e-n)*t,"mix"),_n=u(n=>[n(0),n(1),n(2)],"each"),Wr=class{static{u(this,"CloudColoring")}static plain(e,t,r){let i=[.75,.77,.8],s=[.45,.47,.5];return{light:_n(o=>gn(gn(1,t[o],.3),gn(e[o]*1.5,i[o],.3),r)),shade:_n(o=>gn(e[o]*.8,gn(e[o]*.8,s[o],.3),r))}}static source(e,t,r,i){if(e[1]>lo)return{towards:e,light:t};let s=r?Ff*me.step(lo,lo*2,e[1])*me.step(0,.2,r[1]):0;return{towards:r??e,light:_n(o=>i[o]*s)}}static lit(e,t,r){let i=Math.max(r-.5,0)*2;return{light:_n(s=>t[s]*.95*(1-.8*i)),shade:_n(s=>e[s]*.5*(1-.5*i))}}};var Mi=1,vl=new WeakMap,Si=class n{static{u(this,"SkyNoise")}static texels(){let e=new Uint8Array(131072),t=u((i,s,o)=>n.hash(i%32,s%32,o),"value"),r=0;for(let i=0;i<32;i++)for(let s=0;s<32;s++)for(let o=0;o<32;o++)for(let[a,l]of[[0,0],[1,0],[0,1],[1,1]])e[r++]=Math.floor(t(o+a,s+l,i)*256);return e}static bind(e){var t;e.activeTexture(e.TEXTURE0+1),e.bindTexture(e.TEXTURE_3D,(t=vl.get(e))!==null&&t!==void 0?t:n.create(e)),e.activeTexture(e.TEXTURE0)}static create(e){let t=e.createTexture();vl.set(e,t),e.bindTexture(e.TEXTURE_3D,t),e.texStorage3D(e.TEXTURE_3D,1,e.RGBA8,32,32,32);let r=e.getParameter(e.UNPACK_FLIP_Y_WEBGL),i=e.getParameter(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL);return e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texSubImage3D(e.TEXTURE_3D,0,0,0,0,32,32,32,e.RGBA,e.UNSIGNED_BYTE,n.texels()),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.NEAREST),t}static hash(e,t,r){let i=Math.imul(e+1,2376512323)^Math.imul(t+1,3625334849)^Math.imul(r+1,3407524639);return i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),((i^i>>>15)>>>0)/4294967296}};var _r=64,Ri=1,gl=new WeakMap,Ci=class n{static{u(this,"CloudNoise")}static bind(e){var t;let r=(t=gl.get(e))!==null&&t!==void 0?t:n.create(e);e.activeTexture(e.TEXTURE0+Ri),e.bindTexture(e.TEXTURE_3D,r),e.activeTexture(e.TEXTURE0)}static create(e){let t=e.createTexture(),r=new qe(e),i=e.createFramebuffer();gl.set(e,t),e.activeTexture(e.TEXTURE0+Ri),e.bindTexture(e.TEXTURE_3D,t),e.texStorage3D(e.TEXTURE_3D,1,e.RGBA8,_r,_r,_r);for(let o of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_3D,o,e.LINEAR);for(let o of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(e.TEXTURE_3D,o,e.REPEAT);e.bindFramebuffer(e.FRAMEBUFFER,i),e.viewport(0,0,_r,_r);let s=new G(e,C.frag.cloud_noise);s.use();for(let o=0;o<_r;o++)e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,o),e.uniform1f(s.uniform("u_slice"),(o+.5)/_r),s.draw();return s.dispose(),e.deleteFramebuffer(i),r.restore(),t}};var xn=[{id:"front",axis:"-Z",forward:[0,0,-1],right:[1,0,0],up:[0,1,0],face:5},{id:"right",axis:"+X",forward:[1,0,0],right:[0,0,1],up:[0,1,0],face:0},{id:"back",axis:"+Z",forward:[0,0,1],right:[-1,0,0],up:[0,1,0],face:4},{id:"left",axis:"-X",forward:[-1,0,0],right:[0,0,-1],up:[0,1,0],face:1},{id:"top",axis:"+Y",forward:[0,1,0],right:[1,0,0],up:[0,0,1],face:2},{id:"bottom",axis:"-Y",forward:[0,-1,0],right:[1,0,0],up:[0,0,-1],face:3}],Jt=class n{static{u(this,"CubemapFile")}static write(e){return JSON.stringify({format:n.FORMAT,version:n.VERSION,data:{sides:n.known(e)}},null,2)}static read(e){var t,r;let i=JSON.parse(e);if(i?.format!==n.FORMAT)throw new Error("Not a cubemap file.");if(i.version>n.VERSION)throw new Error(`Cubemap file version ${i.version} is newer than this engine (${n.VERSION}).`);return n.known((r=(t=i.data)===null||t===void 0?void 0:t.sides)!==null&&r!==void 0?r:{})}static is(e){let t=new TextDecoder().decode(e.subarray(0,200));return/^\s*\{/.test(t)&&t.includes(`"${n.FORMAT}"`)}static known(e){let t={};for(let{id:r}of xn)typeof e[r]=="string"&&e[r]&&(t[r]=e[r]);return t}};Jt.FORMAT="omega.cubemap";Jt.VERSION=1;var xr=class n{static{u(this,"CubemapVersions")}static of(e){var t;return(t=n.versions.get(e))!==null&&t!==void 0?t:0}static changed(e){n.versions.set(e,n.of(e)+1)}};xr.versions=new Map;var Li=class{static{u(this,"CubePanorama")}static make(e,t,r){let i=e.createTexture(),s=new qe(e),o=e.createFramebuffer(),a=r/2;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,Math.floor(Math.log2(r))+1,e.SRGB8_ALPHA8,r,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),e.viewport(0,0,r,a),e.bindTexture(e.TEXTURE_CUBE_MAP,t);let l=new G(e,C.frag.cube_panorama);return l.use(),e.uniform1i(l.uniform("u_cube"),0),e.uniform2f(l.uniform("u_size"),r,a),l.draw(),l.dispose(),e.bindTexture(e.TEXTURE_CUBE_MAP,null),e.generateMipmap(e.TEXTURE_2D),e.deleteFramebuffer(o),s.restore(),i}};var Yr=class n{static{u(this,"HdrImage")}static is(e){return e[0]===35&&e[1]===63}static read(e){let{width:t,height:r,at:i}=n.header(e),s=new Uint8Array(t*4),o=new Float32Array(t*r*3),a=i,l=0;for(let h=0;h<r;h++){a=n.row(e,a,s,t);for(let c=0;c<t;c++){let d=s[c*4+3],f=d?2**(d-136):0;for(let m=0;m<3;m++)o[l++]=Math.min(s[c*4+m]*f,64e3)}}return{width:t,height:r,data:o}}static half({width:e,height:t,data:r}){let i=e>>1,s=t>>1,o=new Float32Array(i*s*3),a=e*3;for(let l=0;l<s;l++)for(let h=0;h<i;h++)for(let c=0;c<3;c++){let d=l*2*a+h*6+c;o[(l*i+h)*3+c]=(r[d]+r[d+3]+r[d+a]+r[d+a+3])/4}return{width:i,height:s,data:o}}static header(e){if(!n.is(e))throw new Error("Not a Radiance (.hdr) picture.");let t=0,r=u(()=>{let a=t;for(;t<e.length&&e[t]!==10;)t++;return String.fromCharCode(...e.subarray(a,t++)).trim()},"line");for(let a=r();a;a=r()){if(a.startsWith("FORMAT=")&&a!=="FORMAT=32-bit_rle_rgbe")throw new Error(`Unsupported .hdr format: ${a.slice(7)}`);if(t>=e.length)break}let i=/^-Y (\d+) \+X (\d+)$/.exec(r()),s=Number(i?.[1]),o=Number(i?.[2]);if(!o||!s||o*s>2**28)throw new Error("Unsupported .hdr size or orientation.");return{width:o,height:s,at:t}}static row(e,t,r,i){if(!(i>=8&&i<32768&&e[t]===2&&e[t+1]===2&&e[t+2]<128)){if(t+i*4>e.length)throw new Error("The .hdr file is cut short.");return r.set(e.subarray(t,t+i*4)),t+i*4}t+=4;for(let o=0;o<4;o++)for(let a=0;a<i;){let l=e[t++],h=l>128,c=h?l-128:l;if(!c||a+c>i||t+(h?1:c)>e.length)throw new Error("The .hdr file is cut short or damaged.");for(let d=0;d<c;d++)r[a++*4+o]=e[h?t:t+d];t+=h?1:c}return t}};var yn=4,wn=4096,Ii=class n{static{u(this,"Panorama")}constructor(e){this.gl=e,this.version=0,this.width=0,this.texture=null,this.uri="",this.file=0}get ready(){return!!this.texture}use(e){let t=xr.of(e);if(!(e===this.uri&&t===this.file)){if(this.uri=e,this.file=t,!e)return this.show(null,0);xe.track(this.load(e)).catch(r=>console.error(`The sky's panorama ${e} could not be loaded.`,r))}}bind(){let{gl:e}=this;e.activeTexture(e.TEXTURE0+yn),e.bindTexture(e.TEXTURE_2D,this.texture),e.activeTexture(e.TEXTURE0)}dispose(){this.uri="",this.show(null,0)}async load(e){let t=new Uint8Array(await B.for(this.gl).loadBinary(e));if(Jt.is(t))return this.showCubemap(e);let r=Yr.is(t)?n.fit(Yr.read(t)):await n.decode(t);this.uri===e&&this.show(this.send(r),r.width),"data"in r||r.close()}async showCubemap(e){let t=this.file,r=await B.for(this.gl).cubemaps.acquire(e);try{let i=r.value;if(this.uri!==e||this.file!==t||!i.glTexture)return;let s=Math.min(Math.max(i.size*4,4),wn);this.show(Li.make(this.gl,i.glTexture,s),s)}finally{r.release()}}show(e,t){this.texture&&this.gl.deleteTexture(this.texture),this.texture=e,this.width=t,this.version++}static fit(e){for(;e.width>wn;)e=Yr.half(e);return e}static async decode(e){let t=await createImageBitmap(new Blob([e]),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(t.width<=wn)return t;let r=await createImageBitmap(t,{resizeWidth:wn,resizeHeight:Math.round(t.height*wn/t.width),resizeQuality:"high"});return t.close(),r}send(e){let{gl:t}=this,r=t.createTexture(),i="data"in e,s=!i||!!t.getExtension("EXT_color_buffer_float");t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,r);let o=[t.UNPACK_FLIP_Y_WEBGL,t.UNPACK_PREMULTIPLY_ALPHA_WEBGL].map(a=>[a,t.getParameter(a)]);for(let[a]of o)t.pixelStorei(a,!1);i?t.texImage2D(t.TEXTURE_2D,0,t.R11F_G11F_B10F,e.width,e.height,0,t.RGB,t.FLOAT,e.data):t.texImage2D(t.TEXTURE_2D,0,t.SRGB8_ALPHA8,t.RGBA,t.UNSIGNED_BYTE,e);for(let[a,l]of o)t.pixelStorei(a,l);return s&&t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,s?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null),r}};var Di=yn,kf=3,Bf=64,zf=128,Gf=8,Vf=1,Pi=class n{static{u(this,"CloudDome")}constructor(e){this.gl=e,this.texture=null,this.target=null,this.program=null,this.size=0,this.drawn=[null,null,null],this.shown=[0,0],this.drawing=1,this.now=null,this.done=0,this.hurried=!1,this.turn=0,this.frame=-1}get ready(){return!!this.drawn[this.shown[1]]}step(e,t,r){var i;if(r===this.frame)return;this.frame=r,t!==this.size&&this.create(t);let s=(i=this.now)!==null&&i!==void 0?i:this.drawn[this.shown[1]];s&&n.changed(s,e)&&(this.hurried=!0),this.now||this.begin(e);let o=this.hurried||!this.ready?Gf:t>1024?zf:Bf,a=Math.round(this.done*t);this.done=Math.min(this.done+1/o,1),this.draw(this.now,a,Math.round(this.done*t)-a),this.done>=1&&this.finish(e)}view(e){let[t,r]=this.shown;return{moved:[t,r].flatMap(s=>{let o=this.drawn[s].move;return[e[0]-o[0],e[1]-o[1]]}),shown:[t,r,t===r?1:this.done]}}bind(){let{gl:e}=this;e.activeTexture(e.TEXTURE0+Di),e.bindTexture(e.TEXTURE_2D_ARRAY,this.texture),e.activeTexture(e.TEXTURE0)}dispose(){var e;this.texture&&this.gl.deleteTexture(this.texture),this.target&&this.gl.deleteFramebuffer(this.target),(e=this.program)===null||e===void 0||e.dispose(),this.texture=this.target=this.program=null,this.size=0,this.drawn=[null,null,null],this.now=null}static changed(e,t){return e.height!==t.height||e.shape.some((r,i)=>r!==t.shape[i])||Math.hypot(e.move[0]-t.move[0],e.move[1]-t.move[1])>Vf||e.sun[0]*t.sun[0]+e.sun[1]*t.sun[1]+e.sun[2]*t.sun[2]<.999}begin(e){let{shape:t,move:r,height:i,size:s,sun:o}=e;this.now={shape:[...t],move:[...r],height:i,size:s,sun:[o[0],o[1],o[2]]},this.done=0,this.turn=(this.turn+1)%8}finish(e){let t=this.now,r=this.ready?this.shown[1]:this.drawing;this.drawn[this.drawing]=t,this.shown=[r,this.drawing],this.drawing=[0,1,2].find(i=>!this.shown.includes(i)),this.hurried=[r,this.shown[1]].some(i=>n.changed(this.drawn[i],e)),this.begin(e)}create(e){let{gl:t}=this;this.texture&&t.deleteTexture(this.texture),this.size=e,this.drawn=[null,null,null],this.now=null,this.done=0,this.texture=t.createTexture(),this.bind(),t.activeTexture(t.TEXTURE0+Di),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,e,e,kf);for(let r of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D_ARRAY,r,t.LINEAR);for(let r of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D_ARRAY,r,t.CLAMP_TO_EDGE);t.activeTexture(t.TEXTURE0)}draw(e,t,r){var i,s;if(r<=0)return;let{gl:o,size:a}=this;Ci.bind(o),Ht.bind(o);let l=new qe(o,!1),h=(i=this.program)!==null&&i!==void 0?i:this.program=new G(o,C.frag.cloud_volume);o.bindFramebuffer(o.FRAMEBUFFER,(s=this.target)!==null&&s!==void 0?s:this.target=o.createFramebuffer()),o.framebufferTextureLayer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,this.texture,0,this.drawing),o.viewport(0,0,a,a),o.enable(o.SCISSOR_TEST),o.scissor(0,t,a,r),h.use(),o.uniform1i(h.uniform("u_cloudMap"),mr),o.uniform1i(h.uniform("u_cloudNoise"),Ri),o.uniform4fv(h.uniform("u_cloudShape"),e.shape),o.uniform4fv(h.uniform("u_cloudMove"),e.move),o.uniform3f(h.uniform("u_cloudSun"),e.sun[0],e.sun[1],e.sun[2]),o.uniform1f(h.uniform("u_cloudHeight"),e.height),o.uniform1f(h.uniform("u_cloudSize"),e.size),o.uniform1f(h.uniform("u_turn"),this.turn),h.draw(),l.restore()}};var qt=class n{static{u(this,"SunPath")}static sun(e,t){let r=(e/24-.25)*Math.PI*2,i=Math.sin(r),s=Math.acos(t);return x.fromValues(Math.cos(r),i*Math.cos(s),-i*Math.sin(s))}static moon(e,t,r){return n.sun(e-12-r*24,t)}static moonLight(e,t){return x.scaleAndAdd(x.create(),t,e,-2*x.dot(t,e))}static moonLit(e,t){return(1-x.dot(e,t))/2}};var Hf=x.normalize(x.create(),[.1961,.8825,.0981]),Xf=8,Wf=10,ho=[26.249,1.206,21.662],Yf=14,_l=.05,Be=class{static{u(this,"SkyMotion")}static starRotation(e,t){return ae.fromQuat(ae.create(),D.setAxisAngle(D.create(),Hf,-e*t))}static starFade(e){return me.step(0,-.15,e)}static sunGlow(e){return me.step(-.25,0,e)}static cloudOffset(e,t,r,i){let s=r*Math.PI/180,o=e*t,a=o*Math.SQRT2,l=i-Wf;return x.fromValues(ho[0]+l*1.37-a*Math.cos(s),ho[1]+l*.73+o,ho[2]+l*1.91-a*Math.sin(s))}static cloudShape(e,t,r,i,s){let o=Math.max((.15+.85*t)*(1-r),0);return[e/_l/Yf,o,i*(1+t),Math.min(.35+.05*s,.8)]}static cloudSize(e){return Math.min(Math.max(_l/Math.max(e,.001),.15),1.5)}static cloudDrift(e,t,r,i){let s=r*Math.PI/180,o=e*t;return[i*7.31-o*Math.cos(s),i*3.77-o*Math.sin(s),i*.37+o*.012,i*.61-o*.007]}static cloudOctaves(e){return Math.min(3+Math.max(0,Math.round(e)),Xf)}static moonLight(e,t){let r=t*Math.PI*2,i=x.normalize(x.create(),x.cross(x.create(),[0,1,1e-4],e)),s=x.scale(x.create(),e,Math.cos(r));return x.normalize(s,x.scaleAndAdd(s,s,i,Math.sin(r)))}};var pe=class n extends Rt{static{u(this,"SkyboxShader")}constructor(){super(...arguments),this._className="SkyboxShader",this.withoutSunDisc=!1,this._time=0,this._atmosphere=new gi,this._atmosphereTexture=null,this._panorama=null,this._cloudShadow=null,this._cloudDome=null,this._followsSunBehaviour=!1,this.sun={useSun:!1,sunDirection:new ye(0,.3,-10),sunColor:new T(1,1,1,1),sunSize:.999,sunFalloff:.01,size:2,rays:0},this.moon={useMoon:!1,moonDirection:new ye(0,-1,0),moonColor:new T(.85,.9,.95,1),moonSize:.998,moonFalloff:.002,moonPhase:0,moonEarthshine:.02,moonTerminatorSoftness:.5,moonEnableRotation:1,moonRotationSpeed:.05,litBySun:!1,size:3},this.clouds={useClouds:!1,cloudSpeed:.01,windDirection:225,cloudRepetition:1,thickness:1,volumetric:!1,height:1.6,cirrus:.4,shadows:.8,edgeSoftness:.6,cloudTiling:.05,cloudSeed:10,cloudSparsity:.01,wheatherCondition:.4},this.stars={useStars:!1,starIntensity:3,starScale:200,starSparsity:34,starSpeed:4e-4,twinkle:.6,milkyWay:1}}static instanciate(e,t){return new n(e,t)}get time(){return this._time}set time(e){this._time=e}get followsSunBehaviour(){return this._followsSunBehaviour}set followsSunBehaviour(e){this._followsSunBehaviour=e}placeSun(e){this.sun.sunDirection.set(e[0],e[1],e[2]),this.updateAtmosphere(e[1]);let{color:t,strength:r}=this._atmosphere.sunlight(e[1]),i=this.horizon;return this.sun.sunColor=new T(t[0],t[1],t[2],r),{color:this.sun.sunColor.clone(),horizon:new T(i[0],i[1],i[2],1)}}updateAtmosphere(e){let{groundColor:t,turbidity:r,airDensity:i,altitude:s}=this.material;this._atmosphere.update(e,{turbidity:r.value,density:i.value,altitude:s.value,ground:[t.r,t.g,t.b]})}get horizon(){let{material:e}=this;if(!e.atmosphere)return[e.horizonColor.r,e.horizonColor.g,e.horizonColor.b];let[t,r,i]=this._atmosphere.horizon,{airColor:s,nightColor:o}=e,a=e.skyBrightness.value;return[t*s.r*a+o.r*1.6,r*s.g*a+o.g*1.6,i*s.b*a+o.b*1.6]}prepare(){return this.fragUri=C.frag.skybox,this.vertexUri=C.vertex.skybox,this.shareProgram=!0,this.defines=this.features,!0}get features(){let{sun:e,moon:t,clouds:r,stars:i,material:s}=this;return[["ATMOSPHERE",s?.atmosphere],["PANORAMA",this.showsPanorama],["SUN",e.useSun],["MOON",t.useMoon],["CLOUDS",r.useClouds],["CLOUD_VOLUME",this.showsVolume],["STARS",i.useStars]].filter(([,a])=>a).map(([a])=>a)}get hasVolume(){var e;let{clouds:t}=this;return!!(!((e=this.material)===null||e===void 0)&&e.atmosphere)&&t.useClouds&&t.volumetric&&Q.clouds>Ce.Flat}get showsVolume(){var e;return this.hasVolume&&!!(!((e=this._cloudDome)===null||e===void 0)&&e.ready)}get showsPanorama(){var e,t;return!(!((e=this.material)===null||e===void 0)&&e.atmosphere)&&!!(!((t=this._panorama)===null||t===void 0)&&t.ready)}get panoramaVersion(){var e,t;return(t=(e=this._panorama)===null||e===void 0?void 0:e.version)!==null&&t!==void 0?t:0}loadPanorama(){let{panorama:e,panoramaRotation:t,panoramaExposure:r}=this.material,i=this._panorama;i.use(e),i.ready&&(i.bind(),this.setInt(M.U_PANORAMA,yn),this.setVec4(M.U_PANORAMA_LOOK,[t.value/360,r.value,i.width,this.withoutSunDisc?20:64e3]))}async loadDataIntoShader(){var e;if(!this.material)return;this.material.panorama&&((e=this._panorama)!==null&&e!==void 0||(this._panorama=new Ii(this.gl))),this.useDefines(this.features),this.use(),this.material.mainTex&&(this.material.mainTex.isImageLoaded?(this.setTexture(M.U_MAIN_TEX,this.material.mainTex,0),this.material.mainTex.bind()):(this.material.mainTex.setGL(this.gl),await this.material.mainTex.load())),super.loadDataIntoShader(),this.setInt(M.U_SKY_NOISE,1),Si.bind(this.gl),this.setVec4(M.U_SKY_COLOR,this.material.skyColor.toVec4()),this.setVec4(M.U_GROUND_COLOR,this.material.groundColor.toVec4()),this.setFloat(M.U_EXPONENT,this.material.exponent);let t=x.normalize(x.create(),this.sun.sunDirection.vector);this.material.atmosphere&&this.loadAtmosphere(t[1]),this._panorama&&this.loadPanorama(),this.setVec4(M.U_HORIZON_COLOR,[...this.horizon,1]),this.loadSun(t),this.loadMoon(t),this.loadClouds(t),this.loadStars(t[1]),this.release()}bindFogSky(){var e;if(!(!((e=this.material)===null||e===void 0)&&e.atmosphere))return null;let t=x.normalize(x.create(),this.sun.sunDirection.vector);this.updateAtmosphere(t[1]);for(let r of Object.values(pr))this.atmosphereTexture.bind(this._atmosphere,r);return{sun:t,...this.air}}drawCloudShadow(e){var t,r,i;let s=(t=this._atmosphereTexture)===null||t===void 0?void 0:t.layers,{clouds:o}=this;if(!(!((r=this.material)===null||r===void 0)&&r.atmosphere)||!o.useClouds||!s)return null;let a=x.normalize(x.create(),this.sun.sunDirection.vector);return((i=this._cloudShadow)!==null&&i!==void 0?i:this._cloudShadow=new wi(this.gl)).update(s,e,a,o.shadows,this.cloudShape,this.cloudDrift)}drawCloudVolume(e,t){var r,i;if(!this.hasVolume){(r=this._cloudDome)===null||r===void 0||r.dispose(),this._cloudDome=null;return}let s=x.normalize(x.create(),this.sun.sunDirection.vector),o=Be.cloudSize(this.clouds.cloudTiling);((i=this._cloudDome)!==null&&i!==void 0?i:this._cloudDome=new Pi(this.gl)).step({shape:this.cloudShape,move:this.cloudPlace(e),height:Math.max(this.clouds.height,.2)*o,size:o,sun:this.cloudSource(s).towards},Q.clouds===Ce.Fine?2048:1024,t)}get sunRays(){var e;let{sun:t}=this;if(!(!((e=this.material)===null||e===void 0)&&e.atmosphere)||!t.useSun||t.rays<=0)return null;let r=x.normalize(x.create(),t.sunDirection.vector);return{towards:r,light:this._atmosphere.cloudLight(r[1]),strength:t.rays}}cloudPlace(e){let[t,r,...i]=this.cloudDrift;return[t+e[0]/1e3,r+e[2]/1e3,...i]}cloudSource(e){let{moon:t}=this,{r,g:i,b:s}=t.moonColor,o=t.useMoon?x.normalize(x.create(),t.moonDirection.vector):null,a=o&&t.litBySun?qt.moonLit(o,e):.5+.5*Math.cos(t.moonPhase*Math.PI*2);return Wr.source(e,this._atmosphere.cloudLight(e[1]),o,[r*a,i*a,s*a])}get cloudShape(){let{clouds:e}=this;return Be.cloudShape(e.cloudTiling,e.wheatherCondition,e.cloudSparsity,e.thickness,e.cloudRepetition)}get cloudDrift(){let{clouds:e}=this;return Be.cloudDrift(this._time,e.cloudSpeed,e.windDirection,e.cloudSeed)}get atmosphereTexture(){var e;return(e=this._atmosphereTexture)!==null&&e!==void 0?e:this._atmosphereTexture=new _i(this.gl)}get air(){let{airColor:e,nightColor:t,skyBrightness:r}=this.material,i=r.value;return{tint:[e.r*i,e.g*i,e.b*i],night:[t.r,t.g,t.b]}}loadAtmosphere(e){let{tint:t,night:r}=this.air;this.updateAtmosphere(e),this.atmosphereTexture.bind(this._atmosphere),this.setInt(M.U_ATMOSPHERE,io),this.setVec3(M.U_AIR_TINT,t),this.setVec3(M.U_NIGHT_COLOR,r)}loadSun(e){let{sun:t}=this,r=t.sunColor;this.setVec4(M.U_SUN_TINT,this.material.atmosphere?[r.r,r.g,r.b,r.a]:[1,1,1,1]),this.setFloat(M.U_SUN_RADIUS,t.size*Math.PI/360),this.setVec3(M.U_SUN_DIRECTION,e),this.setVec4(M.U_SUN_COLOR,t.sunColor.toVec4()),this.setFloat(M.U_SUN_SIZE,t.sunSize),this.setFloat(M.U_SUN_FALLOFF,t.sunFalloff),this.setFloat(M.U_SUN_GLOW,Be.sunGlow(e[1])),this.setInt(M.U_USE_SUN,this.withoutSunDisc?2:1)}loadLitMoon(e,t){let{moon:r}=this,{r:i,g:s,b:o}=r.moonColor,{color:a,strength:l}=this._atmosphere.sunlight(e[1]),h=Math.cos(r.size*Math.PI/360),c=l*(.35+.85*Be.starFade(t[1]));this.setVec4(M.U_MOON_COLOR,[i*a[0]*c,s*a[1]*c,o*a[2]*c,1]),this.setFloat(M.U_MOON_SIZE,h),this.setFloat(M.U_MOON_FALLOFF,(1-h)*.06),this.setVec3(M.U_MOON_LIGHT,r.litBySun?qt.moonLight(e,t):Be.moonLight(e,r.moonPhase))}loadMoon(e){let{moon:t}=this,r=x.normalize(x.create(),t.moonDirection.vector),i=t.moonEnableRotation?this._time*t.moonRotationSpeed:0;this.setVec3(M.U_MOON_DIRECTION,r);let s=this._followsSunBehaviour?T.lerp(t.moonColor,this.sun.sunColor,.4):t.moonColor;this.setVec4(M.U_MOON_COLOR,s.toVec4()),this.setFloat(M.U_MOON_SIZE,t.moonSize),this.setFloat(M.U_MOON_FALLOFF,t.moonFalloff),this.setFloat(M.U_MOON_PHASE,t.moonPhase),this.setVec3(M.U_MOON_LIGHT,Be.moonLight(r,t.moonPhase)),this.setVec2(M.U_MOON_SPIN,[Math.sin(i),Math.cos(i)]),this.setFloat(M.U_MOON_EARTHSHINE,t.moonEarthshine),this.setFloat(M.U_MOON_TERMINATOR_SOFTNESS,t.moonTerminatorSoftness),this.material.atmosphere&&this.loadLitMoon(r,e)}loadClouds(e){let{clouds:t}=this,{r,g:i,b:s}=this.sun.sunColor,o=t.wheatherCondition;if(this.material.atmosphere)return this.loadCloudLayers(e);let a=Wr.plain(this.horizon,[r,i,s],o);this.setVec3(M.U_CLOUD_LIGHT,a.light),this.setVec3(M.U_CLOUD_SHADE,a.shade),this.setVec3(M.U_CLOUD_OFFSET,Be.cloudOffset(this._time,t.cloudSpeed,t.windDirection,t.cloudSeed)),this.setInt(M.U_CLOUD_OCTAVES,Be.cloudOctaves(t.cloudRepetition)),this.setFloat(M.U_CLOUD_TILING,t.cloudTiling),this.setFloat(M.U_WHEATHER_CONDITION,t.wheatherCondition),this.setFloat(M.U_CLOUD_SPARSITY,t.cloudSparsity),this.setFloat(M.U_CLOUD_EDGE_SOFTNESS,Math.min(Math.max(t.edgeSoftness,0),1))}loadCloudLayers(e){var t,r;let{clouds:i}=this,s=i.wheatherCondition,o=this.cloudSource(e),{light:a,shade:l}=Wr.lit(this.horizon,o.light,s);this.setVec3(M.U_CLOUD_SUN,o.towards),Ht.bind(this.gl),this.setInt(M.U_CLOUD_MAP,mr),this.setVec3(M.U_CLOUD_LIGHT,a),this.setVec3(M.U_CLOUD_SHADE,l),this.setVec4(M.U_CLOUD_SHAPE,this.cloudShape);let h=this.cloudPlace((r=(t=ne.mainCamera)===null||t===void 0?void 0:t.transform.worldPosition)!==null&&r!==void 0?r:[0,0,0]);if(this.setVec4(M.U_CLOUD_MOVE,h),this.setFloat(M.U_CIRRUS,i.cirrus),this.defines.includes("CLOUD_VOLUME"))return this.loadCloudDome(h);this.setFloat(M.U_CLOUD_EDGE_SOFTNESS,Math.min(Math.max(i.edgeSoftness,0),1)),this.setInt(M.U_CLOUD_STEPS,this.withoutSunDisc?1:4)}loadCloudDome(e){let t=this._cloudDome;if(!t?.ready)return;let{moved:r,shown:i}=t.view(e);t.bind(),this.setInt(M.U_CLOUD_DOME,Di),this.setVec4(M.U_CLOUD_DOME_MOVED,r),this.setVec3(M.U_CLOUD_DOME_SHOWN,i)}loadStars(e){let{stars:t}=this;this.setFloat(M.U_STAR_FADE,Be.starFade(e)),this.setMat3(M.U_STAR_ROTATION,Be.starRotation(this._time,t.starSpeed)),this.setFloat(M.U_STAR_INTENSITY,t.starIntensity),this.setFloat(M.U_STAR_SCALE,t.starScale),this.setFloat(M.U_STAR_SPARSITY,t.starSparsity),this.setFloat(M.U_STAR_TIME,this._time%1e3),this.setVec2(M.U_STAR_LOOK,[t.twinkle,t.milkyWay])}setTexture(e,t,r){let i=this.programState.uniform(e);i&&(this.gl.activeTexture(this.gl.TEXTURE0+r),t.bind(),this.gl.uniform1i(i,r))}destroy(){var e,t,r,i;(e=this._atmosphereTexture)===null||e===void 0||e.dispose(),(t=this._panorama)===null||t===void 0||t.dispose(),(r=this._cloudShadow)===null||r===void 0||r.dispose(),(i=this._cloudDome)===null||i===void 0||i.dispose(),super.destroy()}release(){var e;(e=this.material.mainTex)===null||e===void 0||e.unBind()}};var xl=["sun","moon","clouds","stars"],bn=class n{static{u(this,"SkySettings")}static toJson(e){let t={};for(let r of xl){let i=t[r]={};for(let[s,o]of Object.entries(e[r]))i[s]=n.plain(o)}return t}static read(e,t){for(let r of xl){let i=e[r],s=t?.[r];for(let[o,a]of Object.entries(s??{})){let l=i[o];Array.isArray(a)&&l instanceof T?i[o]=new T(a[0],a[1],a[2],a[3]):Array.isArray(a)&&l instanceof ye?l.set(a[0],a[1],a[2]):typeof a==typeof l&&typeof a!="object"&&(i[o]=a)}}}static plain(e){return e instanceof T?[e.r,e.g,e.b,e.a]:e instanceof ye?[e.x,e.y,e.z]:e}};var _t=class n extends Te{static{u(this,"SkyboxRenderer")}static instanciate(e){return new n(e)}constructor(e){super(e),this.lightsScene=!1,this.lightIntensity=new q(1,0,4,.05),this._className="SkyboxRenderer",this.createDefaultSkybox()}async createDefaultSkybox(){this.mesh.meshData=new Xr;let e=new bi;this.shader=new pe(this._gl,e),this.renderLayer=ie.SKYBOX,e.mainTex=await B.for(this._gl).getWhiteCubemap()}initialize(){return this.transform&&(this.transform.setLocalPosition(0,0,0),this.transform.setLocalScale(1e3,1e3,1e3)),super.initialize()}get material(){var e;return(e=this.shader)===null||e===void 0?void 0:e.material}setGlSettings(){this._gl.cullFace(this._gl.FRONT),this._gl.depthFunc(this._gl.LEQUAL)}setCameraMatrices(){var e;if(!(!((e=this.shader)===null||e===void 0)&&e.shaderProgram))return;let t=ne.mainCamera,r=S.clone(t.viewMatrix);r[12]=0,r[13]=0,r[14]=0;let i=S.create();this.transform.updateMatrices(),S.multiply(i,t.projectionMatrix,r),S.multiply(i,i,this.parent.transform.modelMatrix),this.shader.setMat4(M.U_MVP_MATRIX,i)}draw(){var e;this.readyShader()&&(this.setGlSettings(),this.setCameraMatrices(),this.setShaderVariables(),super.draw(),(e=this.shader)===null||e===void 0||e.release())}setShaderVariables(){var e;!((e=this.shader)===null||e===void 0)&&e.shaderProgram&&(this.shader instanceof pe&&(this.shader.time=this._time,this.followLight(this.shader)),super.setShaderVariables(),this.setGlSettings(),this.setCameraMatrices())}bindFogSky(){return this.shader instanceof pe?(this.shader.time=this._time,this.followLight(this.shader),this.shader.bindFogSky()):null}drawCloudShadow(e){return this.shader instanceof pe?this.shader.drawCloudShadow(e):null}drawCloudVolume(e,t){this.shader instanceof pe&&this.shader.drawCloudVolume(e,t)}followLight(e){var t,r,i;if(!(!((t=this.material)===null||t===void 0)&&t.atmosphere)||e.followsSunBehaviour)return;let s=(i=(r=this.parent)===null||r===void 0?void 0:r.scene)===null||i===void 0?void 0:i.lights.find(o=>o instanceof Or&&o.active);s&&(e.sun.useSun=!0,e.placeSun(x.normalize(x.create(),x.negate(x.create(),s.direction))))}toJsonObject(){return{...super.toJsonObject(),lightsScene:this.lightsScene,lightIntensity:this.lightIntensity.value,...this.shader instanceof pe?{sky:bn.toJson(this.shader)}:{}}}fromJson(e){var t,r,i;super.fromJson(e),this.lightsScene=!!e.lightsScene,this.shader instanceof pe&&bn.read(this.shader,e.sky),this.lightIntensity.value=(t=e.lightIntensity)!==null&&t!==void 0?t:this.lightIntensity.value;let{material:s}=this;!((i=(r=e.shader)===null||r===void 0?void 0:r.material)===null||i===void 0)&&i.mainTex||B.for(this._gl).getWhiteCubemap().then(o=>{var a;return(a=s.mainTex)!==null&&a!==void 0?a:s.mainTex=o})}};var wl=class n extends Z{static{u(this,"ScriptBehaviour")}constructor(){var e,t;super(),this._found=new Map;let r=this.constructor;this._className=(t=(e=r.metadata)===null||e===void 0?void 0:e.name)!==null&&t!==void 0?t:r.name}get updatesOutsideGame(){return!1}get scene(){return this.parent.scene}find(e){var t;return(t=this.scene)===null||t===void 0?void 0:t.findBehaviour(e)}findAll(e){var t,r;return(r=(t=this.scene)===null||t===void 0?void 0:t.findBehaviours(e))!==null&&r!==void 0?r:[]}need(e){var t,r;let i=this._found.get(e);if(((t=i?.parent)===null||t===void 0?void 0:t.scene)===this.scene&&i.parent.scene)return i;let s=this.find(e);if(!s)throw new Error(`${this.className} on "${(r=this.parent)===null||r===void 0?void 0:r.name}" needs a ${e.name} in the scene.`);return this._found.set(e,s),s}toJsonObject(){let e={};for(let t of Object.keys(this)){t.startsWith("_")&&!this._serializationIgnoreKeys.includes(t)&&this._serializationIgnoreKeys.push(t);let r=this[t];Array.isArray(r)&&!this._serializationIgnoreKeys.includes(t)&&n.isPlain(r)&&(e[t]=JSON.parse(JSON.stringify(r)))}return{...super.toJsonObject(),...this.serializeAutomatically(),...e}}static isPlain(e){return e===null||["string","number","boolean"].includes(typeof e)?!0:Array.isArray(e)?e.every(t=>n.isPlain(t)):typeof e=="object"&&e.constructor===Object?Object.values(e).every(t=>n.isPlain(t)):!1}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var yl=class n extends Z{static{u(this,"CameraFlyBehaviour")}static instanciate(){return new n}constructor(){super(),this.moveSpeed=20,this.rotationSpeed=5,this.rotationDampening=.2,this.moveDampening=.15,this.scrollSpeed=1,this.boostMultiplier=4,this.moveKeys={forward:"w",back:"s",left:"a",right:"d",up:"q",down:"e",boost:"shift"},this.lookMouseButtons={pan:1,look:2},this._acceleration=4,this._forwardVelocity=0,this._strafeVelocity=0,this._upVelocity=0,this._currentYaw=0,this._currentPitch=0,this._className="CameraFlyBehaviour"}initialize(){let e=this.transform.forward,t=180/Math.PI;return this._currentPitch=Math.asin(Math.max(-1,Math.min(1,-e[1])))*t,this._currentYaw=Math.atan2(e[0],e[2])*t,super.initialize()}update(e){this.updateInput(e)}updateMoveVelocity(e){let t=this._acceleration*e,r=ge.keyDown[this.moveKeys.boost]?this.moveSpeed*this.boostMultiplier:this.moveSpeed,i=.1;this.updateForwardVelocity(t,r,i),this.updateStrafeVelocity(t,r,i),this.updateUpVelocity(t,r,i)}updateForwardVelocity(e,t,r){ge.keyDown[this.moveKeys.forward]?this._forwardVelocity=Math.min(this._forwardVelocity+e,t):ge.keyDown[this.moveKeys.back]?this._forwardVelocity=Math.max(this._forwardVelocity-e,-t):(this._forwardVelocity*=1-this.moveDampening,Math.abs(this._forwardVelocity)<r&&(this._forwardVelocity=0))}updateStrafeVelocity(e,t,r){ge.keyDown[this.moveKeys.left]?this._strafeVelocity=Math.min(this._strafeVelocity+e,t):ge.keyDown[this.moveKeys.right]?this._strafeVelocity=Math.max(this._strafeVelocity-e,-t):(this._strafeVelocity*=1-this.moveDampening,Math.abs(this._strafeVelocity)<r&&(this._strafeVelocity=0))}updateUpVelocity(e,t,r){ge.keyDown[this.moveKeys.up]?this._upVelocity=Math.max(this._upVelocity-e,-t):ge.keyDown[this.moveKeys.down]?this._upVelocity=Math.min(this._upVelocity+e,t):(this._upVelocity*=1-this.moveDampening,Math.abs(this._upVelocity)<r&&(this._upVelocity=0))}updatePanVelocity(e){$.mouseButtonDown[this.lookMouseButtons.pan]&&(this._upVelocity+=$.mouseMovement.y*this.moveSpeed*e/2,this._strafeVelocity+=$.mouseMovement.x*this.moveSpeed*e/2)}updateScrollVelocity(e){this._forwardVelocity-=$.wheelY*this._acceleration*this.moveDampening*this.scrollSpeed*e}applyMovementVelocity(e,t){let r=x.create();if(this.parent instanceof ne&&this.parent.cameraType===Ze.ORTHOGRAPHIC){let s=this.parent;Math.abs(this._forwardVelocity)>0&&(s.orthoSize-=this._forwardVelocity*t,s.orthoSize=Math.max(.1,s.orthoSize),s.updateProjectionMatrix());let o=s.orthoSize/10;Math.abs(this._strafeVelocity)>0&&x.scaleAndAdd(r,r,e.right,this._strafeVelocity*o),Math.abs(this._upVelocity)>0&&x.scaleAndAdd(r,r,e.up,this._upVelocity*o)}else Math.abs(this._forwardVelocity)>0&&x.scaleAndAdd(r,r,e.forward,this._forwardVelocity),Math.abs(this._strafeVelocity)>0&&x.scaleAndAdd(r,r,e.right,this._strafeVelocity),Math.abs(this._upVelocity)>0&&x.scaleAndAdd(r,r,e.up,this._upVelocity);e.translate(r[0]*t,r[1]*t,r[2]*t)}applyRotationVelocity(e,t){$.mouseButtonDown[this.lookMouseButtons.look]&&(!1||(this._currentYaw+=-$.mouseMovement.x*this.rotationSpeed*t,this._currentPitch+=$.mouseMovement.y*this.rotationSpeed*t)),this._currentPitch=Math.max(-90,Math.min(90,this._currentPitch));let i=D.create();D.fromEuler(i,0,this._currentYaw,0);let s=D.create();D.fromEuler(s,this._currentPitch,0,0);let o=D.create();D.multiply(o,i,s);let a=D.create();D.slerp(a,e.localRotationQuat,o,this.rotationDampening),e.worldRotationQuat=a}updateInput(e){var t;if(!this._initialized||!(!((t=this.parent)===null||t===void 0)&&t.transform))return;let r=this.parent.transform;this.updateMoveVelocity(e),this.updateScrollVelocity(e),this.updatePanVelocity(e),this.applyMovementVelocity(r,e),this.applyRotationVelocity(r,e)}clone(){let e=new n;return e.fromJson(this.toJsonObject()),e}};var bl=Math.PI/2,Tl=class n extends Z{static{u(this,"CameraOrbitBehaviour")}static instanciate(){return new n}constructor(){super(),this.target=x.fromValues(0,0,0),this.distance=4,this.minDistance=.2,this.maxDistance=200,this.yaw=0,this.pitch=.25,this.minPitch=-bl+.05,this.maxPitch=bl-.05,this.orbitSpeed=.008,this.panSpeed=.0018,this.zoomSpeed=.0015,this.damping=.2,this.autoRotateSpeed=0,this.orbitButton=0,this.panButton=2,this._desiredTarget=x.fromValues(0,0,0),this._desiredDistance=4,this._desiredYaw=0,this._desiredPitch=.25,this._className="CameraOrbitBehaviour",this._serializationIgnoreKeys.push("_desiredTarget","_desiredDistance","_desiredYaw","_desiredPitch")}initialize(){return x.copy(this._desiredTarget,this.target),this._desiredDistance=this.clampDistance(this.distance),this._desiredYaw=this.yaw,this._desiredPitch=this.clampPitch(this.pitch),this.distance=this._desiredDistance,this.pitch=this._desiredPitch,this.applyTransform(),super.initialize()}setTarget(e,t,r,i=!1){x.set(this._desiredTarget,e,t,r),i&&(x.set(this.target,e,t,r),this.applyTransform())}setOrbit(e,t,r,i=!1){this._desiredYaw=e,this._desiredPitch=this.clampPitch(t),this._desiredDistance=this.clampDistance(r),i&&(this.yaw=this._desiredYaw,this.pitch=this._desiredPitch,this.distance=this._desiredDistance,this.applyTransform())}frameBounds(e,t,r=45,i=1.35){let s=(e[0]+t[0])*.5,o=(e[1]+t[1])*.5,a=(e[2]+t[2])*.5,l=(t[0]-e[0])*.5,h=(t[1]-e[1])*.5,c=(t[2]-e[2])*.5,d=Math.max(Math.hypot(l,h,c),.05),f=Math.max(r,10)*Math.PI/360,m=d/Math.sin(f)*i;this.minDistance=Math.min(this.minDistance,Math.max(d*.25,.05)),this.maxDistance=Math.max(this.maxDistance,m*8),x.set(this._desiredTarget,s,o,a),x.set(this.target,s,o,a),this._desiredDistance=this.clampDistance(m),this.distance=this._desiredDistance,this.applyTransform()}update(e){let t=!!$.mouseButtonDown[this.orbitButton],r=!!$.mouseButtonDown[this.panButton]||!!$.mouseButtonDown[1];if(t?(this._desiredYaw-=$.mouseMovement.x*this.orbitSpeed,this._desiredPitch=this.clampPitch(this._desiredPitch+$.mouseMovement.y*this.orbitSpeed)):this.autoRotateSpeed!==0&&(this._desiredYaw+=this.autoRotateSpeed*e),r&&($.mouseMovement.x!==0||$.mouseMovement.y!==0)){let s=this.distance*this.panSpeed,o=this.transform.right,a=this.transform.up;x.scaleAndAdd(this._desiredTarget,this._desiredTarget,o,$.mouseMovement.x*s),x.scaleAndAdd(this._desiredTarget,this._desiredTarget,a,$.mouseMovement.y*s)}if($.wheelY!==0){let s=Math.exp($.wheelY*this.zoomSpeed);this._desiredDistance=this.clampDistance(this._desiredDistance*s)}let i=Math.min(1,Math.max(.01,this.damping));this.yaw+=(this._desiredYaw-this.yaw)*i,this.pitch+=(this._desiredPitch-this.pitch)*i,this.distance+=(this._desiredDistance-this.distance)*i,x.lerp(this.target,this.target,this._desiredTarget,i),this.applyTransform()}applyTransform(){if(!this.parent)return;let e=Math.cos(this.pitch),t=this.target[0]+this.distance*e*Math.sin(this.yaw),r=this.target[1]+this.distance*Math.sin(this.pitch),i=this.target[2]+this.distance*e*Math.cos(this.yaw);this.transform.setLocalPosition(t,r,i),this.transform.lookAt(this.target)}clampPitch(e){return Math.max(this.minPitch,Math.min(this.maxPitch,e))}clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}toJsonObject(){return{...super.toJsonObject(),target:[this.target[0],this.target[1],this.target[2]],distance:this.distance,minDistance:this.minDistance,maxDistance:this.maxDistance,yaw:this.yaw,pitch:this.pitch,orbitSpeed:this.orbitSpeed,panSpeed:this.panSpeed,zoomSpeed:this.zoomSpeed,damping:this.damping,autoRotateSpeed:this.autoRotateSpeed,orbitButton:this.orbitButton,panButton:this.panButton}}async fromJson(e){var t,r,i,s,o,a,l,h,c,d,f,m;await super.fromJson(e),Array.isArray(e.target)&&e.target.length===3&&(x.set(this.target,e.target[0],e.target[1],e.target[2]),x.copy(this._desiredTarget,this.target)),this.distance=(t=e.distance)!==null&&t!==void 0?t:this.distance,this.minDistance=(r=e.minDistance)!==null&&r!==void 0?r:this.minDistance,this.maxDistance=(i=e.maxDistance)!==null&&i!==void 0?i:this.maxDistance,this.yaw=(s=e.yaw)!==null&&s!==void 0?s:this.yaw,this.pitch=(o=e.pitch)!==null&&o!==void 0?o:this.pitch,this.orbitSpeed=(a=e.orbitSpeed)!==null&&a!==void 0?a:this.orbitSpeed,this.panSpeed=(l=e.panSpeed)!==null&&l!==void 0?l:this.panSpeed,this.zoomSpeed=(h=e.zoomSpeed)!==null&&h!==void 0?h:this.zoomSpeed,this.damping=(c=e.damping)!==null&&c!==void 0?c:this.damping,this.autoRotateSpeed=(d=e.autoRotateSpeed)!==null&&d!==void 0?d:this.autoRotateSpeed,this.orbitButton=(f=e.orbitButton)!==null&&f!==void 0?f:this.orbitButton,this.panButton=(m=e.panButton)!==null&&m!==void 0?m:this.panButton,this._desiredDistance=this.clampDistance(this.distance),this._desiredYaw=this.yaw,this._desiredPitch=this.clampPitch(this.pitch)}};var El=class n extends Z{static{u(this,"SunBehaviour")}static instanciate(){return new n}constructor(){super(),this._className="SunBehaviour",this.dayCycleSettings={speed:new q(0,0,100,1),timeOfDay:new q(11,0,24.01,.5)},this.hours={sunrise:6,noon:12,sunset:18.5,night:20},this.lighColor={sunriseColor:new T(255/255,190/255,120/255,1),noonColor:new T(255/255,250/255,245/255,1),sunsetColor:new T(255/255,150/255,80/255,1),nightColor:new T(30/255,40/255,60/255,1)},this.dayPhaseColors={sunriseSkyColor:new T(.43,.47,.57,1),sunriseHorizonColor:new T(.34,.35,.35,1),noonSkyColor:new T(.53,.81,.92,1),noonHorizonColor:new T(.86,.92,.98,1),sunsetSkyColor:new T(.19,.21,.34,1),sunsetHorizonColor:new T(.32,.29,.28,1),nightSkyColor:new T(.04,.06,.12,1),nightHorizonColor:new T(.08,.12,.2,1)},this.sun={colorFromSky:!0,sunHeight:new q(.725,0,.9,.015)},this.moon={phaseSpeed:5e-4,followsPhase:!0,useDirectionalLight:!1},this.shadows={nightStrength:new q(.2,0,1,.01),dayStrength:new q(.75,0,1,.01),fadeDuration:new q(1.2,0,2,.1)},this._serializationIgnoreKeys.push("_skyboxRenderer","moonLight")}initialize(){var e;return!((e=this.parent)===null||e===void 0)&&e.scene?(this.update(0),super.initialize()):!1}get skyShader(){var e,t,r,i,s;(e=this._skyboxRenderer)!==null&&e!==void 0||(this._skyboxRenderer=(t=this.parent.getBehaviour(_t))!==null&&t!==void 0?t:(i=(r=this.parent.scene)===null||r===void 0?void 0:r.objects.find(a=>a.getBehaviour(_t)))===null||i===void 0?void 0:i.getBehaviour(_t));let o=(s=this._skyboxRenderer)===null||s===void 0?void 0:s.shader;return o instanceof pe?o:void 0}update(e){var t;if(!(!((t=this.parent)===null||t===void 0)&&t.scene))return;super.update(e),this.updateTime(e);let r=this.parent.scene.lights.find(i=>i.entityType===W.LIGHT_DIRECTIONAL);r&&(this.updateOrCreateMoonLinght(),this.updateSunPosition(r,this.moonLight),this.updateLightColor(r,this.moonLight))}creaMoonLight(e){return e=new Or("MoonLight"),e.tag="MoonLight",e.transform.setParent(this.transform),this.parent.scene.addEntity(e),this.moonLight=e,e}updateOrCreateMoonLinght(){if(this.moonLight=this.moonLight||this.parent.scene.lights.find(e=>e.tag==="MoonLight"),this.moon.useDirectionalLight){if(!this.parent.scene.isRunning)return;this.moonLight||(this.moonLight=this.creaMoonLight(this.moonLight)),this.moonLight.active=!0,this.moonLight.color=this.lighColor.nightColor}else this.moonLight&&(this.moonLight.active=!1)}updateTime(e){var t,r,i;if(!((r=(t=this.parent)===null||t===void 0?void 0:t.scene)===null||r===void 0)&&r.isRunning){this.dayCycleSettings.timeOfDay.value+=e*this.dayCycleSettings.speed.value*.01,this.dayCycleSettings.timeOfDay.value>=24&&(this.dayCycleSettings.timeOfDay.value-=24),this.dayCycleSettings.timeOfDay.value<0&&(this.dayCycleSettings.timeOfDay.value+=24);let s=(i=this.skyShader)===null||i===void 0?void 0:i.moon;s&&(s.moonPhase=((s.moonPhase+e*this.moon.phaseSpeed*.01)%1+1)%1)}}updateSunPosition(e,t){if(!e)return;let[r,i,s]=qt.sun(this.dayCycleSettings.timeOfDay.value,this.sun.sunHeight.value);if(e.transform.setWorldPosition(r,i,s),e.transform.lookAt(new ye(0,0,0)),t){let[o,a,l]=this.moonPlace();t.transform.setWorldPosition(o,a,l),t.transform.lookAt(new ye(0,0,0))}}moonPlace(){var e;let t=this.skyShader,r=this.moon.followsPhase&&(!((e=t?.material)===null||e===void 0)&&e.atmosphere)?t.moon.moonPhase:0;return qt.moon(this.dayCycleSettings.timeOfDay.value,this.sun.sunHeight.value,r)}getInterpolationData(){let e=this.dayCycleSettings.timeOfDay.value,{sunrise:t,noon:r,sunset:i,night:s}=this.hours,{sunriseColor:o,noonColor:a,sunsetColor:l,nightColor:h}=this.lighColor,{sunriseSkyColor:c,sunriseHorizonColor:d,noonSkyColor:f,noonHorizonColor:m,sunsetSkyColor:p,sunsetHorizonColor:g,nightSkyColor:v,nightHorizonColor:_}=this.dayPhaseColors;if(e>=t&&e<r)return{fromLightColor:o,toLightColor:a,fromSkyColor:c,toSkyColor:f,fromHorizonColor:d,toHorizonColor:m,delta:(e-t)/(r-t)};if(e>=r&&e<i)return{fromLightColor:a,toLightColor:l,fromSkyColor:f,toSkyColor:p,fromHorizonColor:m,toHorizonColor:g,delta:(e-r)/(i-r)};if(e>=i&&e<s)return{fromLightColor:l,toLightColor:h,fromSkyColor:p,toSkyColor:v,fromHorizonColor:g,toHorizonColor:_,delta:(e-i)/(s-i)};{let b=24-s+t,y=e>=s?e-s:24-s+e;return{fromLightColor:h,toLightColor:o,fromSkyColor:v,toSkyColor:c,fromHorizonColor:_,toHorizonColor:d,delta:y/b}}}updateLightColor(e,t){if(!e)return;let r=this.dayCycleSettings.timeOfDay.value,{sunrise:i,sunset:s,night:o}=this.hours,{fromLightColor:a,toLightColor:l,fromSkyColor:h,toSkyColor:c,fromHorizonColor:d,toHorizonColor:f,delta:m}=this.getInterpolationData(),p=Math.max(0,Math.min(1,m));e.color=T.lerp(a,l,p);let g=.5,v=.1,_=1;if(r>=s-g&&r<=s){let y=(r-(s-g))/g;_=1-(1-v)*me.step(0,1,y)}else if(r>=i-g&&r<=i){let y=(r-(i-g))/g;_=v+(1-v)*me.step(0,1,y)}else(r>s||r<i-g)&&(_=v);if(t){t.color=this.lighColor.nightColor.clone();let y=me.step(0,1,p);r>=i&&r<s?(e.color.a=_,t.color.a=.05):r>=s&&r<o?(e.color.a=_,t.color.a=Math.max(.05,y*this.lighColor.nightColor.a)):(e.color.a=_,t.color.a=Math.max(.05,(1-y)*this.lighColor.nightColor.a))}else e.color.a=_;e.shadowStrength=this._calculateShadowStrength(r,this.shadows.dayStrength.value),this.updateSceneColors(e.color),r>this.hours.night-.5&&r<this.hours.night;let b=r<this.hours.sunrise||r>this.hours.sunset;this.updateSkybox(e,h,c,d,f,p,b)}_calculateShadowStrength(e,t){let r=0,i=t,s=this.shadows.nightStrength.value,o=this.shadows.fadeDuration.value,a=this.hours.sunset-o,l=this.hours.sunset+o,h=this.hours.sunrise-o,c=this.hours.sunrise+o;if(e>=c&&e<a)r=i;else if(e>=a&&e<this.hours.sunset){let d=(e-a)/(this.hours.sunset-a);r=(1-me.step(0,1,d))*i}else if(e>=this.hours.sunset&&e<l){let d=(e-this.hours.sunset)/(l-this.hours.sunset);r=me.step(0,1,d)*s}else if(e>=h&&e<this.hours.sunrise){let d=(e-h)/(this.hours.sunrise-h);r=(1-me.step(0,1,d))*s}else if(e>=this.hours.sunrise&&e<c){let d=(e-this.hours.sunrise)/(c-this.hours.sunrise);r=me.step(0,1,d)*i}else r=s;return Math.max(0,r)}updateSceneColors(e){let t=this.parent.scene;t&&(t.clearColor=e,t.sceneFog.color=e)}updateSkybox(e,t,r,i,s,o,a){if(!this.parent.scene||!e)return;let h=this.skyShader;h&&this._updateSkyboxShaderVariables(h,e,t,r,i,s,o,a)}_updateSkyboxShaderVariables(e,t,r,i,s,o,a,l){let{atmosphere:h}=e.material;e.followsSunBehaviour=!0,h||(e.material.color=T.lerp(r,i,a),e.material.horizonColor=T.lerp(s,o,a),this.parent.scene.sceneFog.color=e.material.horizonColor);let c=x.normalize(x.create(),this.transform.worldPosition);if(e.sun.sunDirection.set(c[0],c[1],c[2]),e.sun.sunColor=t.color,h){let{color:p,horizon:g}=e.placeSun(c);this.parent.scene.sceneFog.color=g,this.sun.colorFromSky&&(t.color=p)}let[d,f,m]=this.moonPlace();e.moon.moonDirection.set(d,f,m),e.moon.litBySun=this.moon.followsPhase}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var Al=class n extends Z{static{u(this,"RotateBehaviour")}constructor(){super(...arguments),this._className="RotateBehaviour",this.rotationAngle=new ye(0,1,0),this.speed=.005}static instanciate(){return new n}update(e){let t=this.speed*e;this.transform.rotate(this.rotationAngle.x*t,this.rotationAngle.y*t,this.rotationAngle.z*t)}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var K=class n{static{u(this,"RenderTarget")}constructor(e,t,r,i={}){var s;if(this.gl=e,this._framebuffer=null,this._colorTexture=null,this._depthTexture=null,this._depthRenderbuffer=null,this._sampled=null,this._colorOnly=null,this._width=0,this._height=0,this.color=i.color===void 0?"rgba8":i.color,this.depth=i.depth===void 0?"texture":i.depth,this.color==="rgba16f"&&!n.supportsFloatColor(e))throw new Error("RenderTarget: rgba16f needs EXT_color_buffer_float.");this.samples=n.samplesFor(e,this.color,(s=i.samples)!==null&&s!==void 0?s:0),this.resize(t,r)}static supportsFloatColor(e){return!!e.getExtension("EXT_color_buffer_float")}static samplesFor(e,t,r){var i,s;if(r<2||!t)return 0;let o=(s=(i=e.getInternalformatParameter(e.RENDERBUFFER,t==="rgba16f"?e.RGBA16F:e.RGBA8,e.SAMPLES))===null||i===void 0?void 0:i[0])!==null&&s!==void 0?s:0;return o<2?0:Math.min(r,o)}get width(){return this._width}get height(){return this._height}get framebuffer(){return this._framebuffer}get colorTexture(){return this._colorTexture}get depthTexture(){return this._depthTexture}resize(e,t){if(e=Math.max(1,Math.floor(e)),t=Math.max(1,Math.floor(t)),this._framebuffer&&e===this._width&&t===this._height)return;this.dispose();let r=this.gl;if(this._width=e,this._height=t,this._framebuffer=r.createFramebuffer(),r.bindFramebuffer(r.FRAMEBUFFER,this._framebuffer),this.color){let s=this.color==="rgba16f"?r.RGBA16F:r.RGBA8,o=this.color==="rgba16f"?r.HALF_FLOAT:r.UNSIGNED_BYTE;this._colorTexture=this.createTexture(s,r.RGBA,o,r.LINEAR),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,this._colorTexture,0)}else r.drawBuffers([r.NONE]),r.readBuffer(r.NONE);this.depth==="texture"?(this._depthTexture=this.createTexture(r.DEPTH_COMPONENT24,r.DEPTH_COMPONENT,r.UNSIGNED_INT,r.NEAREST),r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,this._depthTexture,0)):this.depth==="renderbuffer"&&(this._depthRenderbuffer=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,this._depthRenderbuffer),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,e,t),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,this._depthRenderbuffer),r.bindRenderbuffer(r.RENDERBUFFER,null));let i=r.checkFramebufferStatus(r.FRAMEBUFFER);if(this.samples&&i===r.FRAMEBUFFER_COMPLETE&&(i=this.createSampled()),r.bindFramebuffer(r.FRAMEBUFFER,null),i!==r.FRAMEBUFFER_COMPLETE)throw new Error(`RenderTarget: framebuffer incomplete (0x${i.toString(16)}).`)}bind(){var e,t;this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,(t=(e=this._sampled)===null||e===void 0?void 0:e.framebuffer)!==null&&t!==void 0?t:this._framebuffer),this.gl.viewport(0,0,this._width,this._height)}bindColor(){if(this._sampled)return this.bind();let e=this.gl;this._colorOnly?e.bindFramebuffer(e.FRAMEBUFFER,this._colorOnly):(this._colorOnly=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this._colorOnly),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this._colorTexture,0)),e.viewport(0,0,this._width,this._height)}resolve(e=!0){if(!this._sampled)return;let t=this.gl,r=this._width,i=this._height;t.bindFramebuffer(t.READ_FRAMEBUFFER,this._sampled.framebuffer),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,this._framebuffer),t.blitFramebuffer(0,0,r,i,0,0,r,i,(e?t.COLOR_BUFFER_BIT:0)|(this.depth?t.DEPTH_BUFFER_BIT:0),t.NEAREST)}clear(e){let t=this.gl,r=0;this.color&&e&&(t.clearColor(e[0],e[1],e[2],e[3]),r|=t.COLOR_BUFFER_BIT),this.depth&&(t.depthMask(!0),r|=t.DEPTH_BUFFER_BIT),r&&t.clear(r)}dispose(){let e=this.gl;if(this._framebuffer&&e.deleteFramebuffer(this._framebuffer),this._colorOnly&&e.deleteFramebuffer(this._colorOnly),this._colorTexture&&e.deleteTexture(this._colorTexture),this._depthTexture&&e.deleteTexture(this._depthTexture),this._depthRenderbuffer&&e.deleteRenderbuffer(this._depthRenderbuffer),this._sampled){e.deleteFramebuffer(this._sampled.framebuffer);for(let t of this._sampled.buffers)e.deleteRenderbuffer(t)}this._sampled=null,this._framebuffer=this._colorOnly=this._colorTexture=this._depthTexture=this._depthRenderbuffer=null}createSampled(){let e=this.gl,t=e.createFramebuffer(),r=[],i=u((s,o)=>{let a=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,a),e.renderbufferStorageMultisample(e.RENDERBUFFER,this.samples,s,this._width,this._height),e.framebufferRenderbuffer(e.FRAMEBUFFER,o,e.RENDERBUFFER,a),r.push(a)},"attach");return e.bindFramebuffer(e.FRAMEBUFFER,t),i(this.color==="rgba16f"?e.RGBA16F:e.RGBA8,e.COLOR_ATTACHMENT0),this.depth&&i(e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT),e.bindRenderbuffer(e.RENDERBUFFER,null),this._sampled={framebuffer:t,buffers:r},e.checkFramebufferStatus(e.FRAMEBUFFER)}createTexture(e,t,r,i){let s=this.gl,o=s.createTexture();return s.bindTexture(s.TEXTURE_2D,o),s.texImage2D(s.TEXTURE_2D,0,e,this._width,this._height,0,t,r,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,i),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,i),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.bindTexture(s.TEXTURE_2D,null),o}};var Jf=2,vr=class n{static{u(this,"ShadowAtlasPass")}constructor(e){this.gl=e,this.name="ShadowAtlasPass",this.enabled=!0,this.uboData=new Float32Array(Js.slots*4),this.filter=Me.Softer,this.cacheViews=!0,this.stats={views:0,redrawn:0,draws:0,triangles:0},this.cache=[],this.casters=new Map,this.frame=0,this.planes=new Float32Array(24),this.bounds=V.sphere(),this.full=[],this.modelLight=S.create(),this.atlas=this.createAtlas(or),this.plain=n.casterProgram(e,[]),this.skinned=n.casterProgram(e,["SKINNED"]),this.instanced=n.casterProgram(e,["INSTANCED"]),this.instancedCut=n.casterProgram(e,["INSTANCED","ALPHA_CUT"]),this.plainCut=n.casterProgram(e,["ALPHA_CUT"]),this.skinnedCut=n.casterProgram(e,["SKINNED","ALPHA_CUT"]),this.ubo=e.createBuffer(),e.bindBuffer(e.UNIFORM_BUFFER,this.ubo),e.bufferData(e.UNIFORM_BUFFER,this.uboData.byteLength,e.DYNAMIC_DRAW),e.bindBuffer(e.UNIFORM_BUFFER,null)}get atlasTexture(){return this.atlas.depthTexture}get atlasSize(){return this.atlas.width}resetStats(){this.stats.views=this.stats.redrawn=this.stats.draws=this.stats.triangles=0}invalidate(){this.cache=[]}render(e,t){var r;let i=this.gl,s=this.enabled?e.views.slice(0,sr):[];this.stats.views+=s.length,((r=e.atlasSize)!==null&&r!==void 0?r:or)!==this.atlas.width&&(this.atlas.dispose(),this.atlas=this.createAtlas(e.atlasSize),this.invalidate()),(!this.enabled||!this.cacheViews)&&this.invalidate();let o=this.casterChanges(t),a=s.map((l,h)=>this.isDirty(h,l.light,l.matrix,o));if(a.some(l=>l)){let l=i.isEnabled(i.CULL_FACE);this.atlas.bind(),i.enable(i.SCISSOR_TEST),i.enable(i.DEPTH_TEST),i.depthFunc(i.LESS),i.depthMask(!0),i.enable(i.CULL_FACE),i.cullFace(i.FRONT),s.forEach((h,c)=>{if(!a[c])return;let{x:d,y:f,size:m}=h.rect;i.viewport(d,f,m,m),i.scissor(d,f,m,m),i.clear(i.DEPTH_BUFFER_BIT),V.frustumPlanes(h.matrix,this.planes);for(let p of t){let g=this.casters.get(p);g?.hasBounds&&!V.sphereInFrustum(this.planes,g.bounds.center,g.bounds.radius)||this.drawDepth(p,h.matrix)}this.cache[c]={light:h.light,matrix:Float32Array.from(h.matrix)},this.stats.redrawn++}),this.cache.length=s.length,i.disable(i.SCISSOR_TEST);for(let h of[this.plain,this.skinned,this.instanced,this.instancedCut,this.plainCut,this.skinnedCut,...this.full])h.position>=0&&i.disableVertexAttribArray(h.position);i.cullFace(i.BACK),l||i.disable(i.CULL_FACE),i.bindFramebuffer(i.FRAMEBUFFER,null)}Ur.pack({...e,views:s},this.enabled,this.uboData,this.filter),i.bindBuffer(i.UNIFORM_BUFFER,this.ubo),i.bufferSubData(i.UNIFORM_BUFFER,0,this.uboData),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,Jf,this.ubo)}bindAtlas(){this.gl.activeTexture(this.gl.TEXTURE0+2),this.gl.bindTexture(this.gl.TEXTURE_2D,this.atlas.depthTexture),this.gl.activeTexture(this.gl.TEXTURE0)}casterChanges(e){var t,r,i,s,o,a,l,h;let c=[],d=++this.frame;for(let f of e){let m=f.getBehaviour(oe),p=f.transform.modelMatrix,g=(t=m?.deformationVersion)!==null&&t!==void 0?t:0,v=(r=m?.gpuMesh.buffers.position)!==null&&r!==void 0?r:null,_=(i=m?.alphaCut)!==null&&i!==void 0?i:null,b=(s=_?.texture)!==null&&s!==void 0?s:null,y=(o=_?.cutoff)!==null&&o!==void 0?o:0,E=(h=(l=(a=m?.shader)===null||a===void 0?void 0:a.shadowShader)===null||l===void 0?void 0:l.version)!==null&&h!==void 0?h:"",w=this.casters.get(f),A=!!w&&w.version===g&&w.buffer===v&&w.cutTexture===b&&w.cutoff===y&&w.shape===E&&n.equal(w.matrix,p);if(w&&A){w.seen=d;continue}w&&c.push(w.hasBounds?{center:Float32Array.from(w.bounds.center),radius:w.bounds.radius}:null),w??(w={matrix:new Float32Array(16),version:g,buffer:v,cutTexture:b,cutoff:y,shape:E,bounds:V.sphere(),hasBounds:!1,seen:d}),w.matrix.set(p),w.version=g,w.buffer=v,w.cutTexture=b,w.cutoff=y,w.shape=E,w.seen=d,w.hasBounds=!!m?.worldBounds(w.bounds),c.push(w.hasBounds?{center:Float32Array.from(w.bounds.center),radius:w.bounds.radius}:null),this.casters.set(f,w)}for(let[f,m]of this.casters)m.seen!==d&&(c.push(m.hasBounds?m.bounds:null),this.casters.delete(f));return c}isDirty(e,t,r,i){let s=this.cache[e];return!s||s.light!==t||!n.equal(s.matrix,r)?!0:i.length?(V.frustumPlanes(r,this.planes),i.some(o=>!o||V.sphereInFrustum(this.planes,o.center,o.radius))):!1}createAtlas(e){let t=this.gl,r=new K(t,e,e,{color:null,depth:"texture"});return t.bindTexture(t.TEXTURE_2D,r.depthTexture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),r}dispose(){this.atlas.dispose(),this.gl.deleteBuffer(this.ubo)}fullCaster(e){return this.full.length||this.full.push(...[[],["ALPHA_CUT"]].map(t=>n.casterProgram(this.gl,["INSTANCED_FULL",...t]))),this.full[e?1:0]}drawDepth(e,t){var r,i,s,o,a,l,h,c,d,f,m,p,g;let v=this.gl,_=e.getBehaviour(oe),b=_?.shader,y=_?.gpuMesh,E=(r=_?.indexCount)!==null&&r!==void 0?r:0;if(!b||!y?.buffers.position||!y.buffers.indices||!E)return;let{buffers:w}=y,A=_.jointTexture,R=_.instancing,L=R&&_ instanceof pn?_.instancesWithin(this.planes):(i=R?.count)!==null&&i!==void 0?i:0;if(R&&!L&&!(!((s=R.others)===null||s===void 0)&&s.length))return;let I=w.uv?_.alphaCut:null,P=!R&&!!A&&!!w.joints,F=(o=b.shadowShader)===null||o===void 0?void 0:o.begin(_.variant,y,_.drawMatrix,t,P?A:null,R??null);if(F){this.drawOwn(F,y,E,R??null,L);return}let U=R?.layout===Xa?this.fullCaster(!!I):R?I?this.instancedCut:this.instanced:P?I?this.skinnedCut:this.skinned:I?this.plainCut:this.plain;this.stats.draws++,this.stats.triangles+=E/3*(R?L:1),v.useProgram(U.program),S.multiply(this.modelLight,t,_.drawMatrix),v.uniformMatrix4fv(U.matrix,!1,this.modelLight),v.bindVertexArray(null),v.bindBuffer(v.ARRAY_BUFFER,w.position),v.enableVertexAttribArray(U.position);let O=w.interleaved;if(v.vertexAttribPointer(U.position,3,v.FLOAT,!1,(a=O?.stride)!==null&&a!==void 0?a:0,(l=O?.position)!==null&&l!==void 0?l:0),I&&w.uv&&U.uv>=0){v.bindBuffer(v.ARRAY_BUFFER,w.uv),v.enableVertexAttribArray(U.uv),v.vertexAttribPointer(U.uv,2,v.FLOAT,!1,(h=O?.stride)!==null&&h!==void 0?h:0,(c=O?.uv)!==null&&c!==void 0?c:0),v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,I.texture),v.uniform1i(U.mainTex,0),v.uniform1f(U.cutoff,I.cutoff);let{uvScale:N,uvOffset:Y}=b.material;v.uniform2f(U.uvScale,(d=N?.x)!==null&&d!==void 0?d:1,(f=N?.y)!==null&&f!==void 0?f:1),v.uniform2f(U.uvOffset,(m=Y?.x)!==null&&m!==void 0?m:0,(p=Y?.y)!==null&&p!==void 0?p:0)}if(P&&(v.activeTexture(v.TEXTURE0+7),v.bindTexture(v.TEXTURE_2D,A),v.uniform1i(U.jointTexture,7),v.activeTexture(v.TEXTURE0),kr.bindSkin(v,U.program,w)),v.bindBuffer(v.ELEMENT_ARRAY_BUFFER,w.indices),R){let N=ct.bind(v,U.program,R.buffer,R.layout);v.bindBuffer(v.ELEMENT_ARRAY_BUFFER,w.indices),L&&v.drawElementsInstanced(v.TRIANGLES,E,y.indexType,0,L);for(let Y of(g=R.others)!==null&&g!==void 0?g:[])this.drawOther(U,Y,R.layout,!!I);ct.unbind(v,N),I&&U.uv>=0&&v.disableVertexAttribArray(U.uv);return}v.drawElements(v.TRIANGLES,E,y.indexType,0),I&&U.uv>=0&&v.disableVertexAttribArray(U.uv),P&&n.disableSkinAttributes(v,U.program)}drawOwn(e,t,r,i,s){var o;let a=this.gl;this.stats.draws++,this.stats.triangles+=r/3*(i?s:1),i?s&&a.drawElementsInstanced(a.TRIANGLES,r,t.indexType,0,s):a.drawElements(a.TRIANGLES,r,t.indexType,0);for(let l of(o=i?.others)!==null&&o!==void 0?o:[])hr.drawBatch(a,e.shaderProgram,l,i.layout,a.TRIANGLES),this.stats.draws++,this.stats.triangles+=l.indexCount/3*l.count;t.unbind()}drawOther(e,{mesh:t,buffer:r,count:i,indexCount:s},o,a){var l,h,c,d;let f=this.gl,{buffers:m}=t,p=m.interleaved;f.bindBuffer(f.ARRAY_BUFFER,m.position),f.vertexAttribPointer(e.position,3,f.FLOAT,!1,(l=p?.stride)!==null&&l!==void 0?l:0,(h=p?.position)!==null&&h!==void 0?h:0),a&&e.uv>=0&&(f.bindBuffer(f.ARRAY_BUFFER,m.uv),f.vertexAttribPointer(e.uv,2,f.FLOAT,!1,(c=p?.stride)!==null&&c!==void 0?c:0,(d=p?.uv)!==null&&d!==void 0?d:0)),ct.bind(f,e.program,r,o),f.bindBuffer(f.ELEMENT_ARRAY_BUFFER,m.indices),f.drawElementsInstanced(f.TRIANGLES,s,t.indexType,0,i),this.stats.draws++,this.stats.triangles+=s/3*i}static casterProgram(e,t){let r=n.casters.get(e);r||n.casters.set(e,r=new Map);let i=t.join(),s=r.get(i);return s||r.set(i,s=n.makeCaster(e,t)),s}static makeCaster(e,t){let r=n.link(e,ft.withDefines(Ne[C.vertex.shadow_caster],t),ft.withDefines(Ne[C.frag.depth_only],t));return{program:r,position:e.getAttribLocation(r,M.A_POSITION),matrix:e.getUniformLocation(r,M.U_MODEL_MATRIX),jointTexture:e.getUniformLocation(r,M.U_JOINT_TEXTURE),uv:e.getAttribLocation(r,M.A_UV),mainTex:e.getUniformLocation(r,M.U_MAIN_TEX),cutoff:e.getUniformLocation(r,"u_alphaCutoff"),uvScale:e.getUniformLocation(r,M.U_UV_SCALE),uvOffset:e.getUniformLocation(r,M.U_UV_OFFSET)}}static disableSkinAttributes(e,t){for(let r of[M.A_JOINTS,M.A_WEIGHTS]){let i=Pe.of(e,t).attribute(r);i>=0&&e.disableVertexAttribArray(i)}}static link(e,t,r){let i=u((o,a)=>{let l=e.createShader(o);if(e.shaderSource(l,a),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw new Error(`ShadowAtlasPass: ${e.getShaderInfoLog(l)}`);return l},"compile"),s=e.createProgram();if(e.attachShader(s,i(e.VERTEX_SHADER,t)),e.attachShader(s,i(e.FRAGMENT_SHADER,r)),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))throw new Error(`ShadowAtlasPass: ${e.getProgramInfoLog(s)}`);return s}static equal(e,t){for(let r=0;r<16;r++)if(e[r]!==t[r])return!1;return!0}};vr.casters=new WeakMap;var Ni=class extends H{static{u(this,"GeometryPass")}constructor(e){super("GeometryPass"),this.gl=e,this.ubo=new Mt(e)}initialize(){}execute(e,t){var r,i;if(!t)return;let{frame:s}=t;this.ubo.update(s.camera.viewMatrix,s.camera.projectionMatrix);for(let a of s.opaque)a.draw();for(let a of s.skybox)a.draw();(r=t.afterSolid)===null||r===void 0||r.call(t);let o=!1;for(let a of s.transparent){let l=a.getBehaviour(be);if(l?.renderLayer===ie.OPAQUE){l.drawOverlay();continue}!o&&l?.readsScene&&((i=t.sceneCopy)===null||i===void 0||i.capture(t.target),o=!0),a.draw()}}cleanup(){}resize(e,t){}setGl(e){this.gl=e,this.ubo=new Mt(e)}toJsonObject(){return this.getBaseJsonInfo()}fromJson(e){super.fromJson(e)}};var wr=class{static{u(this,"PostEffect")}constructor(){this.enabled=!0,this.program=null}setUniforms(e,t){}render(e){var t;if(!e.source)return;let r=e.gl;(t=this.program)!==null&&t!==void 0||(this.program=new G(r,this.fragUri)),e.target.bind(),this.program.use(),this.program.bindTexture("u_screenTexture",e.source.colorTexture,0),this.setUniforms(this.program,e),this.program.draw()}dispose(){var e;(e=this.program)===null||e===void 0||e.dispose(),this.program=null}},Ui=class extends wr{static{u(this,"RetroEffect")}constructor(){super(...arguments),this.name="Retro",this.fragUri=C.frag.retro,this.distortion=.15,this.aberration=.008}setUniforms(e,t){t.gl.uniform1f(e.uniform("u_time"),t.frame.time),t.gl.uniform1f(e.uniform("u_distortionStrength"),this.distortion),t.gl.uniform1f(e.uniform("u_aberrationSpread"),this.aberration)}};var yr={color:12,depth:13,smallDepth:11},Sl=4,Oi=class n{static{u(this,"SceneCopy")}constructor(e){this.gl=e,this.target=null,this.small=null}capture(e){var t;let r=this.gl,i=e.samples?n.resolved(e):this.duplicate(e),s=(t=this.small)!==null&&t!==void 0?t:this.small=new K(r,1,1,{color:null,depth:"texture"});s.resize(Math.ceil(e.width/Sl),Math.ceil(e.height/Sl)),r.bindFramebuffer(r.READ_FRAMEBUFFER,i.framebuffer),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,s.framebuffer),r.blitFramebuffer(0,0,i.width,i.height,0,0,s.width,s.height,r.DEPTH_BUFFER_BIT,r.NEAREST),e.bind(),r.activeTexture(r.TEXTURE0+yr.color),r.bindTexture(r.TEXTURE_2D,i.colorTexture),r.activeTexture(r.TEXTURE0+yr.depth),r.bindTexture(r.TEXTURE_2D,i.depthTexture),r.activeTexture(r.TEXTURE0+yr.smallDepth),r.bindTexture(r.TEXTURE_2D,s.depthTexture),r.activeTexture(r.TEXTURE0)}dispose(){var e,t;(e=this.target)===null||e===void 0||e.dispose(),(t=this.small)===null||t===void 0||t.dispose(),this.target=this.small=null}static resolved(e){return e.resolve(),e}duplicate(e){let t=this.gl,r=this.targetLike(e);return t.bindFramebuffer(t.READ_FRAMEBUFFER,e.framebuffer),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,r.framebuffer),t.blitFramebuffer(0,0,e.width,e.height,0,0,r.width,r.height,t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT,t.NEAREST),r}targetLike(e){var t;return this.target&&this.target.color!==e.color&&this.dispose(),(t=this.target)!==null&&t!==void 0||(this.target=new K(this.gl,e.width,e.height,{color:e.color,depth:"texture"})),this.target.resize(e.width,e.height),this.target}};var Fi=class{static{u(this,"RenderStats")}constructor(){this.counts=new Map}reset(){this.counts=new Map}addEntities(e,t){for(let r of e){let i=r.getBehaviour(be);i&&!i.isEmpty&&this.add(t??i.statsGroup,1,i.trianglesDrawn)}}add(e,t,r){if(!t)return;let i=this.counts.get(e);i?(i.draws+=t,i.triangles+=r):this.counts.set(e,{draws:t,triangles:r})}get groups(){return[...this.counts].map(([e,t])=>({name:e,...t})).sort((e,t)=>t.triangles-e.triangles)}get total(){let e={draws:0,triangles:0};for(let t of this.counts.values())e.draws+=t.draws,e.triangles+=t.triangles;return e}};var co=V.sphere(),Tn=class{static{u(this,"ShadowCasters")}static among(e){return e.filter(t=>{let r=t.active&&t.show?t.getBehaviour(be):void 0;return!!r&&r.hasShadow&&r.renderLayer!==ie.SKYBOX})}static reaching(e,t,r){let i=t.map(s=>{let o=new Float32Array(24);return V.frustumPlanes(s.matrix,o),o});return e.filter(s=>{let o=s.getBehaviour(oe);return!o||(o.prepareShadows(i,r),o.isEmpty)?!1:!o.worldBounds(co)||i.some(a=>V.sphereInFrustum(a,co.center,co.radius))})}};var Ue=class n{static{u(this,"SortingLayers")}static get names(){return n._names}static set(e){let t=[...new Set(e.map(r=>r.trim()).filter(Boolean))];t.includes(n.DEFAULT)||t.unshift(n.DEFAULT),n._names=t}static indexOf(e){let t=n._names.indexOf(e);return t>=0?t:n._names.indexOf(n.DEFAULT)}static drawOrder(e,t){let r=n.SPAN/2,i=Math.max(-r,Math.min(r-1,Math.round(t)));return n.indexOf(e)*n.SPAN+i}};Ue.DEFAULT="Default";Ue.SPAN=65536;Ue._names=[Ue.DEFAULT];var Jr=class extends X{static{u(this,"SpriteMesh")}constructor(e=1,t=1,r=[.5,.5]){let i=-r[0]*e,s=i+e,o=-r[1]*t,a=o+t,l=[[i,o,0],[s,o,0],[s,a,0],[i,a,0]],h=[0,0,1],c=[[0,1],[1,1],[1,0],[0,0]];super(l,[h,h,h,h],c,[0,1,2,0,2,3])}};var nt=class{static{u(this,"SpriteSheet")}static frameCount(e,t){return Math.max(1,Math.floor(e))*Math.max(1,Math.floor(t))}static frameSize(e,t,r,i){return[e/Math.max(1,Math.floor(r)),t/Math.max(1,Math.floor(i))]}static frameUv(e,t,r,i=!1,s=!1,o=0){let a=Math.max(1,Math.floor(e)),l=Math.max(1,Math.floor(t)),h=a*l,c=(Math.floor(r)%h+h)%h,d=c%a,f=Math.floor(c/a),m=1/a,p=1/l,g=m*o,v=p*o,_=m-2*g,b=p-2*v;return{scale:[i?-_:_,s?-b:b],offset:[i?(d+1)*m-g:d*m+g,s?(f+1)*p-v:f*p+v]}}};nt.EDGE_INSET=.001;var Ml=["textureUri","pixelsPerUnit","columns","rows","frame","flipX","flipY","pixelArt","lit","castShadows2D","sortingLayer","orderInLayer"],En=class n extends Te{static{u(this,"SpriteRendererBehaviour")}static instanciate(e){return new n(e)}constructor(e){super(e),this._className="SpriteRendererBehaviour",this.textureUri="",this.pixelsPerUnit=100,this.pivot=[.5,.5],this.columns=1,this.rows=1,this.frame=0,this.flipX=!1,this.flipY=!1,this.pixelArt=!1,this.lit=!1,this.castShadows2D=!1,this.sortingLayer=Ue.DEFAULT,this.orderInLayer=0,this.loadedUri=null,this.meshKey="",this.renderLayer=ie.TRANSPARENT,this.enableCullFace=!1,this.writeToDepthBuffer=!1,this.castShadows=!1,this.receiveShadows=!1,this.inReflections=!1,this.mesh=new Se,this.mesh.meshData=new Jr,this.shader=new Ee(e,new ke),this._serializationIgnoreKeys.push("loadedUri","meshKey")}get material(){return this.shader.material}get texture(){var e,t;return(t=(e=this.material)===null||e===void 0?void 0:e.mainTex)!==null&&t!==void 0?t:null}get frameCount(){return nt.frameCount(this.columns,this.rows)}get size(){let e=this.texture;if(!e?.isImageLoaded||!e.width)return[1,1];let[t,r]=nt.frameSize(e.width,e.height,this.columns,this.rows),i=this.pixelsPerUnit>0?this.pixelsPerUnit:100;return[t/i,r/i]}get drawOrder(){return Ue.drawOrder(this.sortingLayer,this.orderInLayer)}get serializesMesh(){return!1}beforeRender(){super.beforeRender(),this.sync()}draw(){this.sync(),super.draw()}sync(){this.shader instanceof Ee&&(this.shader.lit=this.lit),this.loadedUri!==this.textureUri&&this.loadTexture();let e=this.texture;e?.isImageLoaded&&this.applyFilter(e);let[t,r]=this.size,i=`${t}|${r}|${this.pivot[0]}|${this.pivot[1]}`;i!==this.meshKey&&this.rebuildMesh(t,r,i);let s=nt.frameUv(this.columns,this.rows,this.frame,this.flipX,this.flipY,nt.EDGE_INSET);this.material.uvScale.set(s.scale[0],s.scale[1]),this.material.uvOffset.set(s.offset[0],s.offset[1])}loadTexture(){let e=this.textureUri;if(this.loadedUri=e,!!this._gl){if(!e){this.material.mainTex=void 0;return}B.for(this._gl).getTexture(e).then(t=>{this.textureUri===e&&(this.material.mainTex=t)}).catch(t=>console.error(`SpriteRenderer: cannot load ${e}`,t))}}applyFilter(e){let t=this.pixelArt?he.NEAREST:he.LINEAR,r=this.pixelArt?he.NEAREST:he.LINEAR_MIPMAP_LINEAR;e.magFilter===t&&e.minFilter===r||(e.minFilter=r,e.magFilter=t,e.setTextureParameters())}rebuildMesh(e,t,r){this.meshKey=r,this.mesh.meshData=new Jr(e,t,this.pivot),this._initialized&&this.gpuMesh.fill(this.mesh.meshData)}toJsonObject(){let e=super.toJsonObject();for(let t of Ml)e[t]=this[t];return e.pivot=[...this.pivot],e}fromJson(e){var t,r;super.fromJson(e),this.shader instanceof Ee||(this.shader=new Ee(this._gl,(r=(t=this.shader)===null||t===void 0?void 0:t.material)!==null&&r!==void 0?r:new ke));let i=this;for(let s of Ml)e[s]!==void 0&&e[s]!==null&&(i[s]=e[s]);Array.isArray(e.pivot)&&(this.pivot=[Number(e.pivot[0]),Number(e.pivot[1])]),this.mesh=new Se,this.mesh.meshData=new Jr,this.meshKey="",this.loadedUri=null}};En.inspector={namespace:"renderer",fields:{sortOrder:{hidden:!0}}};var Ct;(function(n){n.Dynamic="dynamic",n.Fixed="fixed",n.Kinematic="kinematic"})(Ct||(Ct={}));var ki=class n extends Z{static{u(this,"RigidBodyBehaviour")}static instanciate(){return new n}constructor(){super(),this._className="RigidBodyBehaviour",this.bodyType=Ct.Dynamic,this.mass=0,this.linearDamping=0,this.angularDamping=.05,this.ccd=!1,this.gravityScale=1,this.canSleep=!0,this.freezePosition=[!1,!1,!1],this.freezeRotation=[!1,!1,!1],this.world=null,this._handle=-1,this._position=x.create(),this._rotation=D.create(),this._prevPosition=x.create(),this._prevRotation=D.create(),this._serializationIgnoreKeys.push("world","_handle","_position","_rotation","_prevPosition","_prevRotation")}initialize(){var e,t,r,i;return(e=this.world)!==null&&e!==void 0||(this.world=it.main),!this.world&&(!((r=(t=this.parent)===null||t===void 0?void 0:t.scene)===null||r===void 0)&&r.isRunning)&&console.warn("RigidBodyBehaviour: no PhysicsWorld; create one before adding bodies."),(i=this.world)===null||i===void 0||i._addBody(this),super.initialize()}destroy(){var e;(e=this.world)===null||e===void 0||e._removeBody(this)}get created(){return this._handle>=0}get isSleeping(){return this.backend()?this.backend().isSleeping(this._handle):!1}wakeUp(){var e;(e=this.backend())===null||e===void 0||e.wakeUp(this._handle)}getLinearVelocity(e=x.create()){var t,r;return(r=(t=this.backend())===null||t===void 0?void 0:t.getLinearVelocity(this._handle,e))!==null&&r!==void 0?r:x.zero(e)}setLinearVelocity(e){var t;(t=this.backend())===null||t===void 0||t.setLinearVelocity(this._handle,e)}getAngularVelocity(e=x.create()){var t,r;return(r=(t=this.backend())===null||t===void 0?void 0:t.getAngularVelocity(this._handle,e))!==null&&r!==void 0?r:x.zero(e)}setAngularVelocity(e){var t;(t=this.backend())===null||t===void 0||t.setAngularVelocity(this._handle,e)}freeze(e,t){this.freezePosition=[...e],this.freezeRotation=[...t];let r=this.backend();if(!r)return;let i=u((s,o)=>x.fromValues(o[0]?0:s[0],o[1]?0:s[1],o[2]?0:s[2]),"still");r.setFrozenAxes(this._handle,e,t),this.bodyType===Ct.Dynamic&&(r.setLinearVelocity(this._handle,i(this.getLinearVelocity(),e)),r.setAngularVelocity(this._handle,i(this.getAngularVelocity(),t)))}applyImpulse(e,t){var r;(r=this.backend())===null||r===void 0||r.applyImpulse(this._handle,e,t)}applyTorqueImpulse(e){var t;(t=this.backend())===null||t===void 0||t.applyTorqueImpulse(this._handle,e)}addForce(e){var t;(t=this.backend())===null||t===void 0||t.addForce(this._handle,e)}resetForces(){var e;(e=this.backend())===null||e===void 0||e.resetForces(this._handle)}teleport(e,t=this.transform.worldRotationQuat){this.transform.worldPosition=e,this.transform.worldRotationQuat=t;let r=this.backend();r&&(r.setBodyPose(this._handle,e,t),this._resetPose(e,t))}_resetPose(e,t){x.copy(this._position,e),x.copy(this._prevPosition,e),D.copy(this._rotation,t),D.copy(this._prevRotation,t)}backend(){return this.world?(this._handle<0&&this.world.flush(),this._handle>=0?this.world._backendWorld():null):null}toJsonObject(){return{...super.toJsonObject(),...this.serializeAutomatically(),freezePosition:[...this.freezePosition],freezeRotation:[...this.freezeRotation]}}fromJson(e){super.fromJson(e);let{freezePosition:t,freezeRotation:r,...i}=e;this.deserializeAutomatically(i),this.freezePosition=n.readAxes(t),this.freezeRotation=n.readAxes(r)}static readAxes(e){let t=Array.isArray(e)?e:[];return[t[0]===!0,t[1]===!0,t[2]===!0]}};var it=class n extends Z{static{u(this,"PhysicsWorld")}constructor(e,t={}){var r,i,s,o,a;super(),this._className="PhysicsWorld",this.timeScale=1,this.paused=!1,this.accumulator=0,this.bodies=new Set,this.pendingBodies=new Set,this.pendingColliders=new Set,this.colliders=new Map,this.contactListeners=new Set,this.forceListeners=new Set,this.stepListeners=new Set,this.gone=!1,this.backend=e,this._gravity=x.fromValues(...(r=t.gravity)!==null&&r!==void 0?r:[0,-9.81,0]),this.fixedTimeStep=(i=t.fixedTimeStep)!==null&&i!==void 0?i:1/60,this.maxSubSteps=(s=t.maxSubSteps)!==null&&s!==void 0?s:5,this.interpolate=(o=t.interpolate)!==null&&o!==void 0?o:!0,this.world=e.createWorld(this._gravity),(a=n.main)!==null&&a!==void 0||(n.main=this),this._serializationIgnoreKeys.push("backend","world","bodies","pendingBodies","pendingColliders","colliders","contactListeners","forceListeners","stepListeners","accumulator","gone")}get gravity(){return x.clone(this._gravity)}set gravity(e){x.copy(this._gravity,e),this.world.setGravity(this._gravity)}onContact(e){return this.contactListeners.add(e),()=>this.contactListeners.delete(e)}onContactForce(e){return this.forceListeners.add(e),()=>this.forceListeners.delete(e)}onBeforeStep(e){return this.stepListeners.add(e),()=>this.stepListeners.delete(e)}step(e){let t=this.fixedTimeStep;this.accumulator+=Math.max(0,e)*this.timeScale;let r=0;for(;this.accumulator>=t-1e-9&&r<this.maxSubSteps;)this.stepOnce(),this.accumulator=Math.max(0,this.accumulator-t),r++;r===this.maxSubSteps&&(this.accumulator=Math.min(this.accumulator,t)),this.writeTransforms(this.interpolate?this.accumulator/t:1)}stepOnce(){this.flush();for(let e of this.stepListeners)e(this.fixedTimeStep);for(let e of this.bodies)e.bodyType===Ct.Kinematic&&e.transform&&this.world.setKinematicTarget(e._handle,e.transform.worldPosition,e.transform.worldRotationQuat);this.world.step(this.fixedTimeStep);for(let e of this.bodies)e.bodyType===Ct.Dynamic&&(x.copy(e._prevPosition,e._position),D.copy(e._prevRotation,e._rotation),this.world.getBodyPose(e._handle,e._position,e._rotation));this.dispatchEvents(),this.writeTransforms(1)}flush(){for(let t of this.pendingBodies)this.createBody(t);if(this.pendingBodies.clear(),!this.pendingColliders.size)return;let e=new Map;for(let t of this.pendingColliders){let r=n.findBody(t.parent),i=r&&r._handle>=0?r:null;e.has(i)||e.set(i,[]),e.get(i).push(t)}this.pendingColliders.clear();for(let[t,r]of e)for(let i of r)this.createCollider(i,t,t&&t.mass>0?t.mass/r.length:0)}raycast(e,t,r=1e3,i=!0,s=null,o=!0){let a=s?[...this.colliders].filter(([,c])=>c.parent===s).map(([c])=>c):void 0,l=this.world.raycast(e,t,r,i,a,o),h=l&&this.colliders.get(l.collider);return!l||!h?null:{collider:h,entity:h.parent,distance:l.distance,point:l.point,normal:l.normal}}beforeUpdate(e){this.paused||this.step(e)}afterUpdate(){}beforeDraw(){}afterDraw(){}destroy(){if(!this.gone){this.gone=!0;for(let e of this.bodies)e._handle=-1;for(let e of this.colliders.values())e._handle=-1;this.bodies.clear(),this.colliders.clear(),this.pendingBodies.clear(),this.pendingColliders.clear(),this.world.destroy(),n.main===this&&(n.main=null)}}_backendWorld(){return this.world}_addBody(e){e._handle<0&&this.pendingBodies.add(e)}_removeBody(e){if(this.pendingBodies.delete(e),!(e._handle<0)){for(let[t,r]of this.colliders)r._body===e&&(this.colliders.delete(t),r._handle=-1,r._body=null);this.world.removeBody(e._handle),this.bodies.delete(e),e._handle=-1}}_addCollider(e){e._handle<0&&this.pendingColliders.add(e)}_removeCollider(e){this.pendingColliders.delete(e),!(e._handle<0)&&(this.world.removeCollider(e._handle),this.colliders.delete(e._handle),e._handle=-1,e._body=null)}createBody(e){let t=e.transform;if(!t)return;let r=t.worldPosition,i=t.worldRotationQuat;e._handle=this.world.createBody({type:e.bodyType,position:r,rotation:i,linearDamping:e.linearDamping,angularDamping:e.angularDamping,ccd:e.ccd,gravityScale:e.gravityScale,canSleep:e.canSleep,freezePosition:e.freezePosition,freezeRotation:e.freezeRotation}),e._resetPose(r,i),this.bodies.add(e)}createCollider(e,t,r){let i=e.transform;if(!i)return;let s=i.worldScale,o=i.worldRotationQuat,a=x.transformQuat(x.create(),x.mul(x.create(),x.fromValues(e.offset[0],e.offset[1],e.offset[2]),s),o),l=x.add(x.create(),i.worldPosition,a),h=l,c=o;if(t){let f=D.invert(D.create(),t._rotation);h=x.transformQuat(x.create(),x.sub(x.create(),l,t._position),f),c=D.mul(D.create(),f,o)}let d={shape:n.scaleShape(e.shape,s),position:h,rotation:c,friction:e.friction,restitution:e.restitution,density:e.density,mass:e.mass>0?e.mass:r,sensor:e.sensor,contactEvents:e.contactEvents,contactForceThreshold:e.contactForceThreshold};e._handle=this.world.createCollider(d,t?t._handle:null),e._body=t,this.colliders.set(e._handle,e)}writeTransforms(e){let t=x.create(),r=D.create();for(let i of this.bodies)i.bodyType!==Ct.Dynamic||!i.transform||(e>=1?(x.copy(t,i._position),D.copy(r,i._rotation)):(x.lerp(t,i._prevPosition,i._position,e),D.slerp(r,i._prevRotation,i._rotation,e)),i.transform.worldPosition=t,i.transform.worldRotationQuat=r)}dispatchEvents(){this.world.drainEvents((e,t,r)=>{var i,s;let o=this.colliders.get(e),a=this.colliders.get(t);if(!o||!a)return;let l={a:o,b:a,started:r};(i=o.onContact)===null||i===void 0||i.call(o,l,a),(s=a.onContact)===null||s===void 0||s.call(a,l,o);for(let h of this.contactListeners)h(l)},(e,t,r)=>{let i=this.colliders.get(e),s=this.colliders.get(t);if(!i||!s)return;let o={a:i,b:s,force:r};for(let a of this.forceListeners)a(o)})}static findBody(e){var t,r;for(let i=e?.transform;i;i=(t=i.parent)!==null&&t!==void 0?t:void 0){let s=(r=i.parentEntity)===null||r===void 0?void 0:r.getBehaviour(ki);if(s)return s}return null}static scaleShape(e,t){let r=Math.abs(t[0]),i=Math.abs(t[1]),s=Math.abs(t[2]);switch(e.type){case"sphere":return{type:"sphere",radius:e.radius*Math.max(r,i,s)};case"box":return{type:"box",halfExtents:[e.halfExtents[0]*r,e.halfExtents[1]*i,e.halfExtents[2]*s]};case"capsule":case"cylinder":return{type:e.type,halfHeight:e.halfHeight*i,radius:e.radius*Math.max(r,s)};case"convexHull":return{type:"convexHull",points:e.points.map((o,a)=>o*[r,i,s][a%3])};case"trimesh":return{type:"trimesh",vertices:e.vertices.map((o,a)=>o*[r,i,s][a%3]),indices:e.indices};case"heightfield":return{type:"heightfield",rows:e.rows,cols:e.cols,size:[e.size[0]*r,e.size[1]*s],heights:i===1?e.heights:Array.from(e.heights,o=>o*i)}}}};it.main=null;var qr=class n extends Z{static{u(this,"ColliderBehaviour")}static instanciate(){return new n}constructor(e){super(),this._className="ColliderBehaviour",this.shape={type:"box",halfExtents:[.5,.5,.5]},this.offset=[0,0,0],this.friction=.5,this.restitution=0,this.density=1,this.mass=0,this.sensor=!1,this.contactEvents=!1,this.contactForceThreshold=-1,this.world=null,this._handle=-1,this._body=null,e&&(this.shape=e),this._serializationIgnoreKeys.push("world","onContact","_handle","_body")}initialize(){var e,t,r,i;return(e=this.world)!==null&&e!==void 0||(this.world=it.main),!this.world&&(!((r=(t=this.parent)===null||t===void 0?void 0:t.scene)===null||r===void 0)&&r.isRunning)&&console.warn("ColliderBehaviour: no PhysicsWorld; create one before adding colliders."),(i=this.world)===null||i===void 0||i._addCollider(this),super.initialize()}destroy(){var e;(e=this.world)===null||e===void 0||e._removeCollider(this)}get body(){return this._body}toJsonObject(){return{...super.toJsonObject(),...this.serializeAutomatically(),shape:n.plainShape(this.shape),offset:[...this.offset]}}fromJson(e){super.fromJson(e);let{shape:t,offset:r,...i}=e;this.deserializeAutomatically(i),t&&typeof t=="object"&&"type"in t&&(this.shape=n.plainShape(t)),Array.isArray(r)&&r.length===3&&(this.offset=[...r])}static plainShape(e){let t={};for(let[r,i]of Object.entries(e))t[r]=ArrayBuffer.isView(i)||Array.isArray(i)?Array.from(i):i;return t}};var An=class n{static{u(this,"TileGrid")}constructor(e=16,t=16,r=new Array(e*t).fill(-1)){this.width=e,this.height=t,this.tiles=r,r.length!==e*t&&(this.tiles=n.fit(r,e,t,e,t))}inside(e,t){return e>=0&&t>=0&&e<this.width&&t<this.height}get(e,t){return this.inside(e,t)?this.tiles[t*this.width+e]:-1}set(e,t,r){if(!this.inside(e,t))return!1;let i=t*this.width+e,s=r<0?-1:Math.floor(r);return this.tiles[i]===s?!1:(this.tiles[i]=s,!0)}resize(e,t){let r=Math.max(1,Math.floor(e)),i=Math.max(1,Math.floor(t));this.tiles=n.fit(this.tiles,this.width,this.height,r,i),this.width=r,this.height=i}static fit(e,t,r,i,s){var o;let a=new Array(i*s).fill(-1);for(let l=0;l<Math.min(s,r);l++)for(let h=0;h<Math.min(i,t);h++)a[l*i+h]=(o=e[l*t+h])!==null&&o!==void 0?o:-1;return a}mesh(e,t,r){let i=[],s=[],o=[],a=[],l=[0,0,1];for(let h=0;h<this.height;h++)for(let c=0;c<this.width;c++){let d=this.get(c,h);if(d<0)continue;let{scale:f,offset:m}=nt.frameUv(t,r,d,!1,!1,nt.EDGE_INSET),p=m[0],g=m[1],v=p+f[0],_=g+f[1],b=c*e,y=h*e,E=b+e,w=y+e,A=i.length;i.push([b,y,0],[E,y,0],[E,w,0],[b,w,0]),s.push(l,l,l,l),o.push([p,_],[v,_],[v,g],[p,g]),a.push(A,A+1,A+2,A,A+2,A+3)}return new X(i,s,o,a)}solidRects(){let e=new Map,t=[];for(let r=0;r<this.height;r++){let i=[];for(let o=0;o<this.width;o++){if(this.get(o,r)<0)continue;let a=o;for(;o+1<this.width&&this.get(o+1,r)>=0;)o++;i.push({x:a,y:r,width:o-a+1,height:1})}let s=new Map;for(let o of i){let a=`${o.x}:${o.width}`,l=e.get(a);l?(l.height++,e.delete(a),s.set(a,l)):s.set(a,o)}for(let o of e.values())t.push(o);e.clear();for(let[o,a]of s)e.set(o,a)}return t.push(...e.values()),t.sort((r,i)=>r.y-i.y||r.x-i.x)}};var Rl=["tilesetUri","columns","rows","tileSize","pixelArt","lit","castShadows2D","solid","sortingLayer","orderInLayer"],Sn=class n extends Te{static{u(this,"TilemapBehaviour")}static instanciate(e){return new n(e)}constructor(e){super(e),this._className="TilemapBehaviour",this.tilesetUri="",this.columns=8,this.rows=8,this.tileSize=1,this.pixelArt=!0,this.lit=!1,this.castShadows2D=!1,this.solid=!0,this.sortingLayer=Ue.DEFAULT,this.orderInLayer=0,this.grid=new An,this.loadedUri=null,this.builtKey="",this.version=0,this.colliders=[],this.renderLayer=ie.TRANSPARENT,this.enableCullFace=!1,this.writeToDepthBuffer=!1,this.castShadows=!1,this.receiveShadows=!1,this.inReflections=!1,this.mesh=new Se,this.mesh.meshData=this.grid.mesh(this.tileSize,this.columns,this.rows),this.shader=new Ee(e,new ke),this._serializationIgnoreKeys.push("loadedUri","builtKey","version","colliders","grid")}get material(){return this.shader.material}get texture(){var e,t;return(t=(e=this.material)===null||e===void 0?void 0:e.mainTex)!==null&&t!==void 0?t:null}get drawOrder(){return Ue.drawOrder(this.sortingLayer,this.orderInLayer)}get serializesMesh(){return!1}setTile(e,t,r){let i=this.grid.set(e,t,r);return i&&this.version++,i}getTile(e,t){return this.grid.get(e,t)}refresh(){this.version++}cellAt(e,t){let r=Math.floor(e/this.tileSize),i=Math.floor(t/this.tileSize);return this.grid.inside(r,i)?[r,i]:null}prepareView(e,t){super.prepareView(e,t),this.sync()}beforeRender(){super.beforeRender(),this.sync()}draw(){this.sync(),super.draw()}update(e){super.update(e),this.solid&&!this.colliders.length&&it.main&&this.grid.tiles.some(t=>t>=0)&&this.buildColliders()}destroy(){this.dropColliders(),super.destroy()}sync(){this.shader instanceof Ee&&(this.shader.lit=this.lit),this.loadedUri!==this.tilesetUri&&this.loadTexture();let e=this.texture;e?.isImageLoaded&&this.applyFilter(e);let t=`${this.version}|${this.tileSize}|${this.columns}|${this.rows}|${this.grid.width}|${this.grid.height}`;t!==this.builtKey&&this.rebuildMesh(t)}loadTexture(){let e=this.tilesetUri;this.loadedUri=e,!(!this._gl||!e)&&B.for(this._gl).getTexture(e).then(t=>{this.tilesetUri===e&&(this.material.mainTex=t)}).catch(t=>console.error(`Tilemap: cannot load ${e}`,t))}applyFilter(e){let t=this.pixelArt?he.NEAREST:he.LINEAR,r=this.pixelArt?he.NEAREST:he.LINEAR_MIPMAP_LINEAR;e.magFilter===t&&e.minFilter===r||(e.minFilter=r,e.magFilter=t,e.setTextureParameters())}rebuildMesh(e){this.builtKey=e,this.mesh.meshData=this.grid.mesh(this.tileSize,this.columns,this.rows),this._initialized&&this.gpuMesh.fill(this.mesh.meshData)}get isEmpty(){var e,t,r;return!(!((r=(t=(e=this.mesh)===null||e===void 0?void 0:e.meshData)===null||t===void 0?void 0:t.indices)===null||r===void 0)&&r.length)}buildColliders(){let e=this.tileSize;for(let t of this.grid.solidRects()){let r=new qr({type:"box",halfExtents:[t.width*e/2,t.height*e/2,e/2]});r.offset=[(t.x+t.width/2)*e,(t.y+t.height/2)*e,0],r.parent=this.parent,r.initialize(),this.colliders.push(r)}}dropColliders(){for(let e of this.colliders)e.destroy();this.colliders=[]}toJsonObject(){let e=super.toJsonObject();for(let t of Rl)e[t]=this[t];return e.grid={width:this.grid.width,height:this.grid.height,tiles:[...this.grid.tiles]},e}fromJson(e){var t,r;super.fromJson(e),this.shader instanceof Ee||(this.shader=new Ee(this._gl,(r=(t=this.shader)===null||t===void 0?void 0:t.material)!==null&&r!==void 0?r:new ke));let i=this;for(let o of Rl)e[o]!==void 0&&e[o]!==null&&(i[o]=e[o]);let s=e.grid;s&&typeof s=="object"&&(this.grid=new An(Number(s.width)||16,Number(s.height)||16,Array.isArray(s.tiles)?s.tiles.map(Number):void 0)),this.mesh=new Se,this.mesh.meshData=this.grid.mesh(this.tileSize,this.columns,this.rows),this.builtKey="",this.loadedUri=null}};Sn.inspector={namespace:"renderer",fields:{sortOrder:{hidden:!0}}};var Lt=class n{static{u(this,"ShapePath")}static outline(e,t,r,i=8){let s=n.distinct(e,t);if(!r||s.length<3)return s.map(c=>[c[0],c[1]]);let o=s.length,a=[],l=u(c=>t?s[(c+o)%o]:s[Math.max(0,Math.min(o-1,c))],"at"),h=t?o:o-1;for(let c=0;c<h;c++){let d=l(c-1),f=l(c),m=l(c+1),p=l(c+2);for(let g=0;g<i;g++)a.push(n.catmullRom(d,f,m,p,g/i))}return t||a.push([s[o-1][0],s[o-1][1]]),a}static area(e){let t=0;for(let r=0,i=e.length;r<i;r++){let s=e[r],o=e[(r+1)%i];t+=s[0]*o[1]-o[0]*s[1]}return t}static distinct(e,t){let r=[];for(let i of e){let s=r[r.length-1];(!s||Math.hypot(i[0]-s[0],i[1]-s[1])>1e-6)&&r.push([i[0],i[1]])}return t&&r.length>1&&Math.hypot(r[0][0]-r[r.length-1][0],r[0][1]-r[r.length-1][1])<=1e-6&&r.pop(),r}static catmullRom(e,t,r,i,s){let o=s*s,a=o*s,l=u((h,c,d,f)=>.5*(2*c+(d-h)*s+(2*h-5*c+4*d-f)*o+(3*c-h-3*d+f)*a),"f");return[l(e[0],t[0],r[0],i[0]),l(e[1],t[1],r[1],i[1])]}};var Mn=class n{static{u(this,"ShapeFill")}static triangulate(e){let t=e.length;if(t<3)return[];let r=[...Array(t).keys()];Lt.area(e)<0&&r.reverse();let i=[],s=0;for(;r.length>3&&s++<t*t;){let o=!1;for(let a=0;a<r.length;a++){let l=r[(a+r.length-1)%r.length],h=r[a],c=r[(a+1)%r.length];if(n.isEar(e,r,l,h,c)){i.push(l,h,c),r.splice(a,1),o=!0;break}}if(!o)break}return r.length===3&&n.cross(e[r[0]],e[r[1]],e[r[2]])>0&&i.push(r[0],r[1],r[2]),i}static isEar(e,t,r,i,s){let o=e[r],a=e[i],l=e[s];if(n.cross(o,a,l)<=1e-12)return!1;for(let h of t)if(!(h===r||h===i||h===s)&&n.inside(e[h],o,a,l))return!1;return!0}static cross(e,t,r){return(t[0]-e[0])*(r[1]-e[1])-(t[1]-e[1])*(r[0]-e[0])}static inside(e,t,r,i){return n.cross(t,r,e)>=0&&n.cross(r,i,e)>=0&&n.cross(i,t,e)>=0}};var qf=[0,0,1],Cl=[0,0,-1],Rn=class n{static{u(this,"SpriteShapeMesh")}static build(e,t){let r=[],i=[],s=[],o=[],a=n.oriented(e,t.closed);if(t.closed&&t.fill&&a.length>=3){let h=t.fillScale>0?t.fillScale:1;for(let c of a)r.push([c[0],c[1],0]),i.push(qf),s.push([c[0]/h,-c[1]/h]);o.push(...Mn.triangulate(a))}t.edgeWidth>0&&n.strip(a,t.closed,t.edgeWidth,t.edgeLength,r,i,s,o);let l=new X(r,i,s,o);return l.providedNormals=!0,l}static collider(e,t,r){let i=n.oriented(e,t),s=[],o=[];if(t&&i.length>=3){for(let a of i)s.push([a[0],a[1],0]);o.push(...Mn.triangulate(i))}else n.strip(i,!1,Math.max(r,.1),1,s,[],[],o);return{vertices:s.flatMap(a=>[a[0],a[1],a[2]]),indices:o}}static oriented(e,t){let r=Lt.distinct(e,t);return t&&Lt.area(r)<0?r.reverse():r}static strip(e,t,r,i,s,o,a,l){let h=e.length;if(h<2)return;let c=t?h+1:h,d=u(g=>e[g%h],"at"),f=t?-1:1,m=i>0?i:r,p=0;for(let g=0;g<c;g++){let v=d(g);g>0&&(p+=Math.hypot(v[0]-d(g-1)[0],v[1]-d(g-1)[1]));let[_,b]=n.miter(e,g%h,t),y=_*f*r/2,E=b*f*r/2,w=s.length,A=p/m;s.push([v[0]+y,v[1]+E,0],[v[0]-y,v[1]-E,0]),o.push(Cl,Cl),a.push([A,0],[A,1]),g>0&&l.push(w-2,w,w-1,w-1,w,w+1)}}static miter(e,t,r){let i=e.length,s=t>0?e[t-1]:r?e[i-1]:null,o=t<i-1?e[t+1]:r?e[0]:null,a=e[t],l=u((v,_)=>{let b=_[0]-v[0],y=_[1]-v[1],E=Math.hypot(b,y)||1;return[-y/E,b/E]},"left"),h=s?l(s,a):null,c=o?l(a,o):null;if(!h)return c;if(!c)return h;let d=h[0]+c[0],f=h[1]+c[1],m=Math.hypot(d,f);if(m<1e-6)return c;let p=[d/m,f/m],g=Math.min(2,1/Math.max(.5,p[0]*c[0]+p[1]*c[1]));return[p[0]*g,p[1]*g]}};var Ll=["fillUri","edgeUri","closed","fill","smooth","smoothSteps","fillScale","edgeWidth","pixelArt","lit","castShadows2D","solid","sortingLayer","orderInLayer"],Kr=class n extends Te{static{u(this,"SpriteShapeBehaviour")}static instanciate(e){return new n(e)}constructor(e){super(e),this._className="SpriteShapeBehaviour",this.points=[[-2,-1],[2,-1],[2,1],[-2,1]],this.closed=!0,this.fill=!0,this.smooth=!1,this.smoothSteps=8,this.fillUri="",this.fillScale=2,this.edgeUri="",this.edgeWidth=.5,this.pixelArt=!1,this.lit=!1,this.castShadows2D=!1,this.solid=!0,this.sortingLayer=Ue.DEFAULT,this.orderInLayer=0,this.loadedFill=null,this.loadedEdge=null,this.builtKey="",this.version=0,this.colliders=[],this.renderLayer=ie.TRANSPARENT,this.enableCullFace=!1,this.writeToDepthBuffer=!1,this.castShadows=!1,this.receiveShadows=!1,this.inReflections=!1,this.mesh=new Se,this.mesh.meshData=this.buildMesh(),this.shader=new Ee(e,new ke),this._serializationIgnoreKeys.push("loadedFill","loadedEdge","builtKey","version","colliders","points")}get material(){return this.shader.material}get spriteShader(){return this.shader}get outline(){return Lt.outline(this.points,this.closed,this.smooth,Math.max(1,Math.round(this.smoothSteps)))}get drawOrder(){return Ue.drawOrder(this.sortingLayer,this.orderInLayer)}get serializesMesh(){return!1}get isEmpty(){var e,t,r;return!(!((r=(t=(e=this.mesh)===null||e===void 0?void 0:e.meshData)===null||t===void 0?void 0:t.indices)===null||r===void 0)&&r.length)}refresh(){this.version++}prepareView(e,t){super.prepareView(e,t),this.sync()}beforeRender(){super.beforeRender(),this.sync()}draw(){this.sync(),super.draw()}update(e){super.update(e),this.solid&&!this.colliders.length&&it.main&&this.points.length>=2&&this.buildColliders()}destroy(){this.dropColliders(),super.destroy()}sync(){var e;let t=this.spriteShader;t instanceof Ee&&(t.lit=this.lit),this.loadedFill!==this.fillUri&&this.loadFill(),this.loadedEdge!==this.edgeUri&&this.loadEdge();let r=(e=this.material)===null||e===void 0?void 0:e.mainTex,i=t?.edgeTex;r?.isImageLoaded&&this.applyFilter(r),i?.isImageLoaded&&this.applyFilter(i);let s=[this.version,JSON.stringify(this.points),this.closed,this.fill,this.smooth,this.smoothSteps,this.fillScale,this.edgeUri?this.edgeWidth:0,this.edgeLength].join("|");s!==this.builtKey&&this.rebuildMesh(s)}get edgeLength(){var e;let t=(e=this.spriteShader)===null||e===void 0?void 0:e.edgeTex,r=t?.isImageLoaded&&t.height>0?t.width/t.height:1;return this.edgeWidth*r}buildMesh(){return Rn.build(this.outline,{closed:this.closed,fill:this.fill,fillScale:this.fillScale,edgeWidth:this.edgeUri?this.edgeWidth:0,edgeLength:this.edgeLength})}loadFill(){let e=this.fillUri;if(this.loadedFill=e,!!this._gl){if(!e){this.material.mainTex=void 0;return}B.for(this._gl).getTexture(e).then(t=>{this.fillUri===e&&(this.material.mainTex=t)}).catch(t=>console.error(`SpriteShape: cannot load ${e}`,t))}}loadEdge(){let e=this.edgeUri;if(this.loadedEdge=e,!!this._gl){if(!e){this.spriteShader.edgeTex=null;return}B.for(this._gl).getTexture(e).then(t=>{this.edgeUri===e&&(this.spriteShader.edgeTex=t)}).catch(t=>console.error(`SpriteShape: cannot load ${e}`,t))}}applyFilter(e){let t=this.pixelArt?he.NEAREST:he.LINEAR,r=this.pixelArt?he.NEAREST:he.LINEAR_MIPMAP_LINEAR;e.magFilter===t&&e.minFilter===r||(e.minFilter=r,e.magFilter=t,e.setTextureParameters())}rebuildMesh(e){this.builtKey=e,this.mesh.meshData=this.buildMesh(),this._initialized&&(this.mesh.meshData.indices.length?this.gpuMesh.fill(this.mesh.meshData):this.gpuMesh.destroy())}buildColliders(){let{vertices:e,indices:t}=Rn.collider(this.outline,this.closed&&this.fill,this.edgeUri?this.edgeWidth:0);if(!t.length)return;let r=new qr({type:"trimesh",vertices:e,indices:t});r.parent=this.parent,r.initialize(),this.colliders.push(r)}dropColliders(){for(let e of this.colliders)e.destroy();this.colliders=[]}toJsonObject(){let e=super.toJsonObject();for(let t of Ll)e[t]=this[t];return e.points=this.points.map(t=>[t[0],t[1]]),e}fromJson(e){var t,r;super.fromJson(e),this.shader instanceof Ee||(this.shader=new Ee(this._gl,(r=(t=this.shader)===null||t===void 0?void 0:t.material)!==null&&r!==void 0?r:new ke));let i=this;for(let o of Ll)e[o]!==void 0&&e[o]!==null&&(i[o]=e[o]);let s=e.points;Array.isArray(s)&&(this.points=s.filter(Array.isArray).map(o=>[Number(o[0])||0,Number(o[1])||0])),this.mesh=new Se,this.mesh.meshData=this.buildMesh(),this.builtKey="",this.loadedFill=this.loadedEdge=null}};Kr.inspector={namespace:"renderer",fields:{sortOrder:{hidden:!0}}};var jr=class{static{u(this,"Shadows2DArea")}static around(e,t){let r=0;for(let o of t)r=Math.max(r,o.range);let i=Math.min(r,e.width),s=Math.min(r,e.height);return{x:e.x-i,y:e.y-s,width:e.width+2*i,height:e.height+2*s}}static view(e,t,r,i){let s=r*(i>0?i:1);return{x:e-s,y:t-r,width:2*s,height:2*r}}static pixels(e,t){let r=e.width/Math.max(e.height,1e-6);return r>=1?[t,Math.max(1,Math.round(t/r))]:[Math.max(1,Math.round(t*r)),t]}};var Bi=class{static{u(this,"Shadows2DLights")}static strengths(e){let t=new Float32Array(Ft),r=new Float32Array(dt),i=[],s=u((o,a)=>{e.filter(l=>l.entityType===o).slice(0,a.length).forEach((l,h)=>{var c;if(!l.castShadows||l.shadowStrength<=0)return;a[h]=Math.min(1,l.shadowStrength);let d=l.transform.worldPosition;i.push({x:d[0],y:d[1],range:(c=l.range)!==null&&c!==void 0?c:0})})},"fill");return s(W.LIGHT_POINT,t),s(W.LIGHT_SPOT,r),{point:t,spot:r,casting:i}}};var Kf=1024,zi=class n{static{u(this,"Shadows2DPass")}constructor(e){this._gl=e,this._target=null,this._program=null,this._area=S.create()}render(e,t,r){fe.off();let i=Bi.strengths(t);if(!i.casting.length)return;let s=n.casters(e);if(!s.length)return;let o=r.transform.worldPosition,a=r.cameraType===Ze.ORTHOGRAPHIC?r.orthoSize:Math.tan(r.fieldOfView*Math.PI/360)*Math.abs(o[2]),l=jr.around(jr.view(o[0],o[1],a,r.aspectRatio),i.casting),[h,c]=jr.pixels(l,Kf),d=this._gl,f=this.target(h,c),m=this.program(),p=d.getParameter(d.FRAMEBUFFER_BINDING),g=d.getParameter(d.VIEWPORT);d.bindFramebuffer(d.FRAMEBUFFER,f.framebuffer),d.viewport(0,0,h,c),d.clearColor(0,0,0,0),d.clear(d.COLOR_BUFFER_BIT),d.disable(d.DEPTH_TEST),d.disable(d.CULL_FACE),d.enable(d.BLEND),d.blendEquation(d.MAX),d.useProgram(m.program),S.ortho(this._area,l.x,l.x+l.width,l.y,l.y+l.height,-1e3,1e3),d.uniformMatrix4fv(m.area,!1,this._area);for(let{entity:v,renderer:_}of s)this.draw(m,v,_);d.blendEquation(d.FUNC_ADD),d.disable(d.BLEND),d.enable(d.DEPTH_TEST),d.bindFramebuffer(d.FRAMEBUFFER,p),d.viewport(g[0],g[1],g[2],g[3]),fe.texture=f.colorTexture,fe.area=l,fe.point=i.point,fe.spot=i.spot,fe.on=!0}destroy(){var e;(e=this._target)===null||e===void 0||e.dispose(),this._target=null,this._program&&this._gl.deleteProgram(this._program.program),this._program=null,fe.off()}static casters(e){let t=[];for(let r of e){if(!r.active||!r.show)continue;let i=r.getBehaviour(oe);(i instanceof En||i instanceof Sn||i instanceof Kr)&&i.active&&i.castShadows2D&&t.push({entity:r,renderer:i})}return t}draw(e,t,r){var i;let s=this._gl;r.beforeRender();let{buffers:o}=r.gpuMesh;if(!o.position||!r.indexCount)return;s.bindBuffer(s.ARRAY_BUFFER,o.position),s.vertexAttribPointer(e.position,3,s.FLOAT,!1,0,0),s.enableVertexAttribArray(e.position);let a=r instanceof Kr?null:(i=r.material)===null||i===void 0?void 0:i.mainTex,l=!!a?.glTexture&&!!o.uv&&e.uv>=0;if(l){s.bindBuffer(s.ARRAY_BUFFER,o.uv),s.vertexAttribPointer(e.uv,2,s.FLOAT,!1,0,0),s.enableVertexAttribArray(e.uv),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,a.glTexture),s.uniform1i(e.mainTex,0);let h=r.material;s.uniform2f(e.uvScale,h.uvScale.x,h.uvScale.y),s.uniform2f(e.uvOffset,h.uvOffset.x,h.uvOffset.y)}s.uniform1i(e.textured,l?1:0),s.uniformMatrix4fv(e.world,!1,t.transform.modelMatrix),o.indices&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,o.indices),s.drawElements(s.TRIANGLES,r.indexCount,o.indexType,0),s.disableVertexAttribArray(e.position),l&&s.disableVertexAttribArray(e.uv)}target(e,t){return this._target?(this._target.width!==e||this._target.height!==t)&&this._target.resize(e,t):this._target=new K(this._gl,e,t,{color:"rgba8",depth:null}),this._target}program(){if(this._program)return this._program;let e=this._gl,t=u((s,o)=>{let a=e.createShader(s);if(e.shaderSource(a,o),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw new Error(`Shadows2DPass: ${e.getShaderInfoLog(a)}`);return a},"compile"),r=e.createProgram();if(e.attachShader(r,t(e.VERTEX_SHADER,Ne[C.vertex.occluder])),e.attachShader(r,t(e.FRAGMENT_SHADER,Ne[C.frag.occluder])),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(`Shadows2DPass: ${e.getProgramInfoLog(r)}`);let i=u(s=>e.getUniformLocation(r,s),"uniform");return this._program={program:r,position:e.getAttribLocation(r,"a_position"),uv:e.getAttribLocation(r,"a_uv"),area:i("u_area"),world:i("u_worldMatrix"),mainTex:i("u_mainTex"),uvScale:i("u_uvScale"),uvOffset:i("u_uvOffset"),textured:i("u_textured")},this._program}};var Il=S.create(),Gi=new Float32Array(24),Vi=V.sphere(),Hi=class n{static{u(this,"FrameDataBuilder")}static build(e,t,r,i=!0,s=!1){let o=t.transform.worldPosition;S.multiply(Il,t.projectionMatrix,t.viewMatrix),V.frustumPlanes(Il,Gi);let a=[],l=[],h=new Map,c=[],d=[],f=!1,m=e.spatialIndex;m.sync(e.objects);for(let p of i&&m.enabled?m.query([Gi]):e.objects){if(!p.active||!p.show)continue;let g=p.getBehaviour(be);if(!g||s&&!g.inReflections)continue;let v=g.renderLayer;if(v===ie.SKYBOX){t.drawSkybox&&c.push(p);continue}if(g.hasShadow&&d.push(p),g.shadowOnly||v!==ie.OPAQUE&&v!==ie.TRANSPARENT||(g.prepareView(Gi,o),g.isEmpty))continue;let _=g.worldBounds(Vi);if(!(i&&_&&!V.sphereInFrustum(Gi,Vi.center,Vi.radius)))if(f||(f=g.reflectsSky),v===ie.TRANSPARENT)l.push({entity:p,late:0,order:g.drawOrder,distance:x.distance(p.transform.worldPosition,o)}),g.levelHeight!==null&&h.set(p,g.levelHeight);else{let b=x.distance(_?Vi.center:p.transform.worldPosition,o);a.push({entity:p,late:g.alphaCutoutDraw?1:0,distance:b}),g.hasOverlay&&l.push({entity:p,late:0,order:g.drawOrder,distance:b})}}return a.sort((p,g)=>p.late-g.late||p.distance-g.distance),h.size&&n.splitByLevels(l,h,o[1]),l.sort((p,g)=>{var v,_;return p.late-g.late||((v=p.order)!==null&&v!==void 0?v:0)-((_=g.order)!==null&&_!==void 0?_:0)||g.distance-p.distance}),{camera:t,opaque:a.map(p=>p.entity),skybox:c,transparent:l.map(p=>p.entity),lights:e.lights.filter(p=>p.active&&p.show),shadowCasters:d,time:r,reflectsSky:f}}static splitByLevels(e,t,r){let i=[...t.values()];for(let s of e){if(t.has(s.entity)){s.late=1;continue}let o=s.entity.transform.worldPosition[1];s.late=i.some(a=>o<a!=r<a)?0:2}}};var Xi=class n{static{u(this,"DistanceField")}static from(e,t,r,i){let s=t*r,o=new Float64Array(s),a=new Float64Array(s);for(let h=0;h<s;h++){let c=e[h]/255;o[h]=c>=1?0:c<=0?1e20:Math.max(0,.5-c)**2,a[h]=c>=1?1e20:c<=0?0:Math.max(0,c-.5)**2}n.transform(o,t,r),n.transform(a,t,r);let l=new Uint8Array(s);for(let h=0;h<s;h++){let c=Math.sqrt(o[h])-Math.sqrt(a[h]);l[h]=Math.max(0,Math.min(255,Math.round(255*(.5-c/(2*i)))))}return l}static transform(e,t,r){let i=Math.max(t,r),s=new Float64Array(i),o=new Float64Array(i+1),a=new Uint16Array(i);for(let l=0;l<t;l++)n.line(e,l,t,r,s,a,o);for(let l=0;l<r;l++)n.line(e,l*t,1,t,s,a,o)}static line(e,t,r,i,s,o,a){for(let l=0;l<i;l++)s[l]=e[t+l*r];o[0]=0,a[0]=-1e20,a[1]=1e20;for(let l=1,h=0;l<i;l++){let c;do{let d=o[h];c=(s[l]-s[d]+l*l-d*d)/(l-d)/2}while(c<=a[h]&&--h>-1);h++,o[h]=l,a[h]=c,a[h+1]=1e20}for(let l=0,h=0;l<i;l++){for(;a[h+1]<l;)h++;let c=o[h];e[t+l*r]=s[c]+(l-c)*(l-c)}}};var tS=1024;var Kt=class{static{u(this,"GlyphAtlas")}constructor(){this.pages=[],this.shelves=[],this.slots=[],this.textures=new WeakMap,this.full=!1}get pageCount(){return this.pages.length}get glyphCount(){return this.slots.length}add(e,t,r){let i=this.shelfFor(t,r);if(!i)return null;let s={page:i.page,x:i.x,y:i.y,width:t,height:r};i.x+=t;let o=this.pages[s.page];for(let a=0;a<r;a++)o.set(e.subarray(a*t,(a+1)*t),(s.y+a)*1024+s.x);return this.slots.push(s),s}texture(e){if(!this.pages.length)return null;let t=this.textures.get(e);if(t||(t={texture:e.createTexture(),pages:0,sent:0},this.textures.set(e,t)),t.sent===this.slots.length)return t.texture;if(e.bindTexture(e.TEXTURE_2D_ARRAY,t.texture),e.pixelStorei(e.UNPACK_ALIGNMENT,1),t.pages!==this.pages.length)this.allocate(e,t);else for(;t.sent<this.slots.length;t.sent++)this.send(e,this.slots[t.sent]);return e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D_ARRAY,null),t.texture}allocate(e,t){e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.R8,1024,1024,this.pages.length,0,e.RED,e.UNSIGNED_BYTE,null);for(let[r,i]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D_ARRAY,r,i);this.pages.forEach((r,i)=>e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,1024,1024,1,e.RED,e.UNSIGNED_BYTE,r)),t.pages=this.pages.length,t.sent=this.slots.length}send(e,t){let r=new Uint8Array(t.width*t.height),i=this.pages[t.page];for(let s=0;s<t.height;s++){let o=(t.y+s)*1024+t.x;r.set(i.subarray(o,o+t.width),s*t.width)}e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,t.x,t.y,t.page,t.width,t.height,1,e.RED,e.UNSIGNED_BYTE,r)}shelfFor(e,t){var r;if(e>1024||t>1024)return null;let i=null;for(let s of this.shelves)s.height<t||s.x+e>1024||(!i||s.height<i.height)&&(i=s);return i&&i.height<=t*1.5?i:(r=this.newShelf(t))!==null&&r!==void 0?r:i}newShelf(e){let t=Math.min(1024,Math.ceil(e/8)*8),r=this.pages.length-1,i=r<0?1024:this.shelves.reduce((o,a)=>a.page===r?Math.max(o,a.y+a.height):o,0);if(i+t>1024){if(this.pages.length>=8)return this.full||console.warn(`The glyph atlas is full (${this.slots.length} characters): new ones are not drawn.`),this.full=!0,null;this.pages.push(new Uint8Array(1024*1024)),r++,i=0}let s={page:r,y:i,height:t,x:0};return this.shelves.push(s),s}};Kt.shared=new Kt;var jt=48,Dl=8,Wi=class{static{u(this,"CanvasGlyphSource")}constructor(){this.context=null,this.font=""}metrics(e){var t,r;let i=this.use(e).measureText("Mg");return{ascent:(t=i.fontBoundingBoxAscent)!==null&&t!==void 0?t:48*.9,descent:(r=i.fontBoundingBoxDescent)!==null&&r!==void 0?r:48*.25}}advance(e,t){return this.use(e).measureText(t).width}draw(e,t){let r=this.use(e),i=r.measureText(t),s=Math.floor(-i.actualBoundingBoxLeft),o=Math.ceil(i.actualBoundingBoxRight),a=Math.floor(-i.actualBoundingBoxAscent),l=Math.ceil(i.actualBoundingBoxDescent);if(o<=s||l<=a)return null;let h=8,c=o-s+h*2,d=l-a+h*2;(r.canvas.width<c||r.canvas.height<d)&&(r.canvas.width=Math.max(r.canvas.width,c),r.canvas.height=Math.max(r.canvas.height,d),this.font="",this.use(e)),r.clearRect(0,0,c,d),r.fillText(t,h-s,h-a);let f=r.getImageData(0,0,c,d).data,m=new Uint8Array(c*d);for(let p=0;p<m.length;p++)m[p]=f[p*4+3];return{left:s-h,top:a-h,width:c,height:d,coverage:m}}use(e){if(!this.context){let t=document.createElement("canvas");t.width=t.height=96,this.context=t.getContext("2d",{willReadFrequently:!0})}return this.font!==e&&(this.context.font=e,this.context.textBaseline="alphabetic",this.context.fillStyle="#fff",this.font=e),this.context}};var jf=6,$f=40,Qf=0,$t=class n{static{u(this,"Font")}constructor(e){this.choice=e,this.ready=!1,this.failed=!1,this.ascent=.9,this.descent=.25,this.css="",this.glyphs=new Map,this.kernings=new Map,this.loading=xe.track(this.load())}static get(e){let t=`${e.font}|${e.weight}|${e.italic}`,r=n.fonts.get(t);return r||n.fonts.set(t,r=new n({font:e.font,weight:e.weight,italic:e.italic})),r}static isFile(e){return/[/:]|\.(ttf|otf|woff2?)$/i.test(e)}static clear(){n.fonts.clear(),n.families.clear()}static beginFrame(){n.spent=0}whenReady(){return this.loading}glyph(e){let t=this.glyphs.get(e);if(t)return t;if(n.spent>(pt.spread?$f:jf)){xe.goesOn();return}let r=performance.now(),i=n.source.advance(this.css,e)/48,s=n.source.draw(this.css,e),o={advance:i,left:0,top:0,width:0,height:0,slot:null};if(s){let a=Xi.from(s.coverage,s.width,s.height,8);o.slot=Kt.shared.add(a,s.width,s.height);for(let l of["left","top","width","height"])o[l]=s[l]/48}return this.glyphs.set(e,o),n.spent+=performance.now()-r,o}advance(e){var t,r;return(r=(t=this.glyphs.get(e))===null||t===void 0?void 0:t.advance)!==null&&r!==void 0?r:n.source.advance(this.css,e)/48}kerning(e,t){let r=e+"\0"+t,i=this.kernings.get(r);return i===void 0&&(i=n.source.advance(this.css,e+t)/48-this.advance(e)-this.advance(t),this.kernings.set(r,i)),i}async load(){let{font:e,weight:t,italic:r}=this.choice,i=e?`"${e.replace(/"/g,"")}", sans-serif`:"system-ui, sans-serif";if(n.isFile(e))try{i=`"${await n.familyOf(e)}", sans-serif`}catch(o){console.warn(`Font ${e} could not be loaded; using the system's.`,o),this.failed=!0,i="system-ui, sans-serif"}this.css=`${r?"italic ":""}${t} ${48}px ${i}`;let s=n.source.metrics(this.css);this.ascent=s.ascent/48,this.descent=s.descent/48,this.ready=!0}static familyOf(e){let t=n.families.get(e);return t||(t=(async()=>{let r=`omega-font-${++Qf}`,i=new FontFace(r,await B.for().loadBinary(e));return await i.load(),document.fonts.add(i),r})(),n.families.set(e,t),t.catch(()=>n.families.delete(e))),t}};$t.source=new Wi;$t.fonts=new Map;$t.families=new Map;$t.spent=0;var He=class{static{u(this,"Pointer")}static get overUi(){for(let e of this.active.values())if(e.overUi)return!0;return!1}static get primary(){return this.active.values().next().value}static onDown(e){return this.downListeners.add(e),()=>this.downListeners.delete(e)}static onMove(e){return this.moveListeners.add(e),()=>this.moveListeners.delete(e)}static onUp(e){return this.upListeners.add(e),()=>this.upListeners.delete(e)}static velocity(e,t=100){let r=e.history;if(r.length<2)return{x:0,y:0};let i=r[r.length-1],s=r[r.length-2];for(let a=r.length-2;a>=0&&i.time-r[a].time<=t;a--)s=r[a];let o=(i.time-s.time)/1e3;return o<=0?{x:0,y:0}:{x:(i.x-s.x)/o,y:(i.y-s.y)/o}}static _down(e,t,r,i,s){var o,a;let l={id:e,type:t,x:r,y:i,startX:r,startY:i,startTime:s,history:[{x:r,y:i,time:s}],overUi:!1};this.active.set(e,l),l.overUi=(a=(o=this.router)===null||o===void 0?void 0:o.down(l))!==null&&a!==void 0?a:!1;for(let h of this.downListeners)h(l)}static _move(e,t,r,i){var s;let o=this.active.get(e);if(o){for(o.x=t,o.y=r,o.history.push({x:t,y:r,time:i});o.history.length>2&&i-o.history[0].time>this.historyMs;)o.history.shift();o.overUi&&((s=this.router)===null||s===void 0||s.move(o));for(let a of this.moveListeners)a(o)}}static _up(e,t,r,i,s=!1){var o;let a=this.active.get(e);if(a){this._move(e,t,r,i),a.overUi&&((o=this.router)===null||o===void 0||o.up(a,s)),this.active.delete(e);for(let l of this.upListeners)l(a)}}};He.historyMs=250;He.active=new Map;He.router=null;He.downListeners=new Set;He.moveListeners=new Set;He.upListeners=new Set;var Ae=class n{static{u(this,"Affine")}static identity(){return[1,0,0,1,0,0]}static multiply(e,t){let[r,i,s,o,a,l]=e,[h,c,d,f,m,p]=t;return[r*h+s*c,i*h+o*c,r*d+s*f,i*d+o*f,r*m+s*p+a,i*m+o*p+l]}static about(e,t,r,i,s,o,a){let l=-r*Math.PI/180,h=r?Math.cos(l):1,c=r?Math.sin(l):0,d=h*i,f=c*i,m=-c*s,p=h*s;return[d,f,m,p,e-d*o-m*a,t-f*o-p*a]}static apply(e,t,r){return[e[0]*t+e[2]*r+e[4],e[1]*t+e[3]*r+e[5]]}static invert(e){let t=e[0]*e[3]-e[1]*e[2];if(Math.abs(t)<1e-12)return null;let r=e[3]/t,i=-e[1]/t,s=-e[2]/t,o=e[0]/t;return[r,i,s,o,-(r*e[4]+s*e[5]),-(i*e[4]+o*e[5])]}static bounds(e,t,r){let i=[],s=[];for(let[o,a]of[[0,0],[t,0],[0,r],[t,r]]){let l=n.apply(e,o,a);i.push(l[0]),s.push(l[1])}return[Math.min(...i),Math.min(...s),Math.max(...i),Math.max(...s)]}};var Cn=class{static{u(this,"SavedFields")}static write(e,t,r){for(let i of t){let s=e[i];typeof s?.toJsonObject=="function"?r[i]=s.toJsonObject():r[i]=s&&typeof s=="object"?JSON.parse(JSON.stringify(s)):s}return r}static read(e,t,r){let i=e;for(let s of t){let o=r[s];if(o==null)continue;let a=i[s];typeof a?.fromJson=="function"?a.fromJson(o):Array.isArray(o)?i[s]=JSON.parse(JSON.stringify(o)):typeof o=="object"?i[s]={...typeof a=="object"?a:{},...o}:i[s]=o}}};var xt=class extends Z{static{u(this,"UiBehaviour")}get enabled(){var e;return this.active&&!!(!((e=this.parent)===null||e===void 0)&&e.active)&&this.parent.show}toJsonObject(){return Cn.write(this,this.savedFields,super.toJsonObject())}fromJson(e){super.fromJson(e),Cn.read(this,this.savedFields,e)}};var wt=class extends xt{static{u(this,"UiElement")}constructor(){super(...arguments),this.blocksPointer=!1}fitSize(e){return null}};var Qt=class extends wt{static{u(this,"UiControl")}constructor(){super(...arguments),this.blocksPointer=!0,this.interactable=!0,this.hoverShade=new T(1,1,1,.14),this.pressedShade=new T(0,0,0,.22),this.disabledOpacity=.45,this.hovered=!1,this.pressed=!1,this.focused=!1}get drags(){return!1}get shade(){return this.interactable?this.pressed?this.pressedShade.toVec4():this.hovered?this.hoverShade.toVec4():null:null}pointerDown(e,t,r){}pointerMove(e,t,r){}pointerUp(e,t){}submit(){}arrow(e){return!1}tell(e,t){var r,i;for(let s of(i=(r=this.parent)===null||r===void 0?void 0:r.behaviours)!==null&&i!==void 0?i:[])if(!(s===this||typeof s[e]!="function"))try{s[e](t)}catch(o){console.error(`[ui] ${s.className}.${e} failed`,o)}}paint(e,t){}};Qt.CONTROL_FIELDS=["interactable","hoverShade","pressedShade","disabledOpacity","blocksPointer"];var Zf=.4,e0=.13,t0=.55,r0=0,n0=[[12,"up"],[13,"down"],[14,"left"],[15,"right"]],Zt=class n{static{u(this,"UiNavigation")}static next(e,t,r){let[i,s]=n.centre(e),o=r==="left"||r==="right",a=r==="left"||r==="up"?-1:1,l=null,h=1/0;for(let c of t){if(c===e)continue;let[d,f]=n.centre(c),m=(o?d-i:f-s)*a,p=Math.abs(o?f-s:d-i);if(m<=.001)continue;let g=m+p*2.5;g<h&&(h=g,l=c)}return l}static update(e,t,r){var i,s,o,a,l;let h=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[],c=null,d=!1;for(let f of h){if(!f?.connected)continue;d||(d=!!(!((i=f.buttons[r0])===null||i===void 0)&&i.pressed)),c??(c=(o=(s=n0.find(([g])=>{var v;return(v=f.buttons[g])===null||v===void 0?void 0:v.pressed}))===null||s===void 0?void 0:s[1])!==null&&o!==void 0?o:null);let m=(a=f.axes[0])!==null&&a!==void 0?a:0,p=(l=f.axes[1])!==null&&l!==void 0?l:0;!c&&Math.max(Math.abs(m),Math.abs(p))>t0&&(c=Math.abs(m)>Math.abs(p)?m<0?"left":"right":p<0?"up":"down")}d&&!n.submitting&&r(),n.submitting=d,c!==n.held?(n.held=c,n.wait=Zf,c&&t(c)):c&&(n.wait-=e)<=0&&(n.wait=e0,t(c))}static centre(e){return Ae.apply(e.matrix,e.width/2,e.height/2)}};Zt.held=null;Zt.wait=0;Zt.submitting=!1;var i0=4,er=class n extends wt{static{u(this,"UiScroll")}constructor(){super(...arguments),this._className="UiScroll",this.blocksPointer=!0,this.vertical=!0,this.horizontal=!1,this.barSize=4,this.barColor=new T(1,1,1,.35),this.offset={x:0,y:0},this.content={x:0,y:0},this.view={x:0,y:0},this._speed={x:0,y:0}}static instanciate(){return new n}get savedFields(){return["vertical","horizontal","barSize","barColor","blocksPointer"]}get limit(){return{x:this.horizontal?Math.max(0,this.content.x-this.view.x):0,y:this.vertical?Math.max(0,this.content.y-this.view.y):0}}scrollBy(e,t){let{x:r,y:i}=this.limit,s=this.offset,o=Math.min(r,Math.max(0,s.x+e)),a=Math.min(i,Math.max(0,s.y+t)),l=o!==s.x||a!==s.y;return s.x=o,s.y=a,l}reveal(e){let t=this.offset,r=this.view,i=u((s,o,a,l)=>s<a?s-a:s+o>a+l?Math.min(s-a,s+o-a-l):0,"need");this.scrollBy(i(e.x,e.width,t.x,r.x),i(e.y,e.height,t.y,r.y))}throw(e,t){this._speed={x:e,y:t}}update(e){let t=this._speed;if(Math.abs(t.x)+Math.abs(t.y)<1)return;this.scrollBy(t.x*e,t.y*e)||this.throw(0,0);let r=Math.exp(-i0*e);t.x*=r,t.y*=r}paintBars(e,t){let r=this.limit,i=this.barSize,s=2;if(i<=0)return;let o=this.barColor.toVec4(),a=i/2;if(r.y>0){let l=Math.max(i*3,t.height*t.height/this.content.y),h=(t.height-l)*(this.offset.y/r.y);e.box({x:t.width-i-s,y:h,width:i,height:l,color:o,radius:a})}if(r.x>0){let l=Math.max(i*3,t.width*t.width/this.content.x),h=(t.width-l)*(this.offset.x/r.x);e.box({x:h,y:t.height-i-s,width:l,height:i,color:o,radius:a})}}paint(){}};var s0=8,o0={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"},de=class n{static{u(this,"UiInteraction")}static add(e){n.canvases.includes(e)||n.canvases.push(e),He.router=n.router,ge.router=n.key}static remove(e){let t=n.canvases.indexOf(e);t>=0&&n.canvases.splice(t,1),n._focused&&e.nodeOf(n._focused.parent)&&n.focus(null),n.hovered&&e.nodeOf(n.hovered.parent)&&n.setHovered(null);for(let[r,i]of n.sessions)i.canvas===e&&n.sessions.delete(r);n.canvases.length||(n.focus(null),n.setHovered(null),He.router=null,ge.router=null)}static get focused(){return n._focused}static focus(e){n._focused&&(n._focused.focused=!1),n._focused=e,e&&(e.focused=!0,n.reveal(e))}static update(e,t){if(e!==n.answering()[0])return;let r=n._focused;r&&(!r.enabled||!r.interactable)&&n.focus(null),n.mouse&&!n.sessions.size&&n.hover(n.mouse),Zt.update(t,i=>n.arrow(i),()=>n.submit())}static get modal(){var e;return(e=n.answering().find(t=>t.modal))!==null&&e!==void 0?e:null}static down(e){var t;n.mouse=e.type==="mouse"?{x:e.x,y:e.y}:null;let r=n.hit(e.x,e.y),i=n.controlOf(r?.node);if(n.editing&&n.editing.parent!==i?.parent&&n.editing.end(),n.focus(null),!r)return!1;let s=(t=r.canvas.pointAt(e.x,e.y))!==null&&t!==void 0?t:{x:0,y:0},o=i?.interactable?i:null,a=n.scrollOf(r.node);return a?.throw(0,0),n.sessions.set(e.id,{canvas:r.canvas,control:o,scroll:o?.drags?null:a,sliding:!1,last:{x:s.x,y:s.y},time:e.startTime,speed:{x:0,y:0}}),o&&(o.pressed=!0,n.send(r.canvas,o,s,(l,h,c)=>o.pointerDown(l,h,c))),!0}static move(e){let t=n.sessions.get(e.id),r=t?.canvas.pointAt(e.x,e.y);if(!(!t||!r)){if(t.scroll&&!t.sliding&&Math.hypot(e.x-e.startX,e.y-e.startY)>s0){let{x:i,y:s}=t.scroll.limit;t.sliding=i>0||s>0,t.sliding&&t.control&&(n.release(t,!1),t.control=null)}if(t.sliding&&t.scroll){let i=t.canvas.nodeOf(t.scroll.parent),s=i&&Ae.invert(i.matrix);if(s){let[o,a]=Ae.apply(s,t.last.x,t.last.y),[l,h]=Ae.apply(s,r.x,r.y);t.scroll.scrollBy(o-l,a-h);let c=e.history[e.history.length-1].time,d=(c-t.time)/1e3;d>0&&(t.speed={x:t.speed.x*.6+(o-l)/d*.4,y:t.speed.y*.6+(a-h)/d*.4}),t.time=c}}else if(t.control){let i=t.control;n.send(t.canvas,i,r,(s,o,a)=>i.pointerMove(s,o,a))}t.last={x:r.x,y:r.y}}}static up(e,t){var r,i;let s=n.sessions.get(e.id);if(!s)return;if(n.sessions.delete(e.id),s.sliding){let a=e.history.length<2||He.velocity(e,60).x===0&&He.velocity(e,60).y===0;!t&&!a&&((r=s.scroll)===null||r===void 0||r.throw(s.speed.x,s.speed.y));return}let o=!t&&n.controlOf((i=n.hit(e.x,e.y))===null||i===void 0?void 0:i.node)===s.control;n.release(s,o)}static release(e,t){let{control:r,canvas:i}=e;if(!r)return;r.pressed=!1;let s=i.nodeOf(r.parent);s&&r.pointerUp(s,t&&r.enabled)}static hover(e){var t;n.mouse=e&&{...e};let r=e?n.controlOf((t=n.hit(e.x,e.y))===null||t===void 0?void 0:t.node):null;n.setHovered(r?.interactable?r:null)}static setHovered(e){var t,r;let i=n.hovered;if(i===e)return;i&&(i.hovered=!1),e&&(e.hovered=!0),n.hovered=e;let s=(r=(t=n.canvases[0])===null||t===void 0?void 0:t._gl)===null||r===void 0?void 0:r.canvas;s?.style&&!i!=!e&&(s.style.cursor=e?"pointer":"")}static wheel(e,t,r,i){let s=n.hit(e,t);if(!s)return!1;for(let o=s.node;o;o=o.parent){let a=o.entity.getBehaviour(er);if(!a?.enabled)continue;let l=a.horizontal&&!a.vertical;if(a.throw(0,0),a.scrollBy(l?r||i:r,l?0:i))return!0}return!0}static submit(){let e=n._focused;e?.enabled&&e.interactable&&e.submit()}static arrow(e){let t=n._focused;if(t?.arrow(e))return!0;let r=n.controls();if(!r.length)return!1;let i=r.find(o=>o.control===t),s=i?Zt.next(i.node,r.map(o=>o.node),e):r[0].node;return s&&n.focus(r.find(o=>o.node===s).control),!0}static tab(e){let t=n.controls();if(!t.length)return!1;let r=t.findIndex(s=>s.control===n._focused),i=t.length;return n.focus(t[r<0?e?i-1:0:(r+(e?-1:1)+i)%i].control),!0}static controls(){var e,t;let r=(e=n.modal)!==null&&e!==void 0?e:n.canvasOf(n._focused),i=[];for(let s of(t=r?.nodes)!==null&&t!==void 0?t:[]){let o=s.entity.getBehaviour(Qt);o?.enabled&&o.interactable&&s.opacity>0&&i.push({control:o,node:s})}return i}static reveal(e){var t,r;let i=(t=n.canvasOf(e))===null||t===void 0?void 0:t.nodeOf(e.parent);if(!i)return;let{x:s,y:o}=i;for(let a=i.parent;a;a=a.parent)(r=a.entity.getBehaviour(er))===null||r===void 0||r.reveal({x:s,y:o,width:i.width,height:i.height}),s+=a.x,o+=a.y}static answering(){let e=n.canvases.filter(r=>{var i;return r.shown&&((i=r.parent.scene)===null||i===void 0?void 0:i.isRunning)}),t=u(r=>r.mode==="screen"?r.order:-1/0,"rank");return e.reverse().sort((r,i)=>t(i)===t(r)?0:t(i)-t(r))}static hit(e,t){let r=n.answering();for(let s of r){if(s.mode!=="screen")continue;let o=s.pointAt(e,t),a=o&&n.nodeAt(s,o);if(a)return{canvas:s,node:a};if(s.modal)return{canvas:s,node:null}}let i=null;for(let s of r){let o=s.mode==="world"?s.pointAt(e,t):null,a=o&&n.nodeAt(s,o);a&&(!i||o.distance<i.distance)&&(i={canvas:s,node:a,distance:o.distance})}return i}static nodeAt(e,t){for(let r=e.nodes.length-1;r>=0;r--){let i=e.nodes[r],[s,o,a,l]=i.clip;if(i.opacity<=0||t.x<s||t.x>a||t.y<o||t.y>l||!i.entity.behaviours.some(f=>f instanceof wt&&f.active&&f.blocksPointer))continue;let h=Ae.invert(i.matrix);if(!h)continue;let[c,d]=Ae.apply(h,t.x,t.y);if(c>=0&&d>=0&&c<=i.width&&d<=i.height)return i}return null}static controlOf(e){for(let t=e;t;t=t.parent){let r=t.entity.getBehaviour(Qt);if(r?.active)return r}return null}static scrollOf(e){for(let t=e;t;t=t.parent){let r=t.entity.getBehaviour(er);if(r?.active)return r}return null}static canvasOf(e){var t;return(t=e&&n.canvases.find(r=>r.nodeOf(e.parent)))!==null&&t!==void 0?t:null}static send(e,t,r,i){let s=e.nodeOf(t.parent),o=s&&Ae.invert(s.matrix);o&&i(s,...Ae.apply(o,r.x,r.y))}};de.canvases=[];de.editing=null;de.sessions=new Map;de.mouse=null;de.hovered=null;de._focused=null;de.router={down:u(n=>de.down(n),"down"),move:u(n=>de.move(n),"move"),up:u((n,e)=>de.up(n,e),"up"),hover:u(n=>de.hover(n),"hover"),wheel:u((n,e,t,r)=>de.wheel(n,e,t,r),"wheel")};de.key=n=>{if(!de.modal&&!de._focused)return!1;let t=o0[n.key];return t?de.arrow(t):n.key==="Tab"?de.tab(n.shiftKey):(n.key==="Enter"||n.key===" ")&&de._focused?(n.repeat||de.submit(),!0):!1};var Yi=36,Ln;(function(n){n[n.Box=0]="Box",n[n.Image=1]="Image",n[n.Glyph=2]="Glyph"})(Ln||(Ln={}));var uo;(function(n){n[n.None=0]="None",n[n.Vertical=1]="Vertical",n[n.Horizontal=2]="Horizontal"})(uo||(uo={}));var a0=[1,1,1,1],Pl=[0,0,0,0],Nl={kind:Ln.Box,x:0,y:0,width:0,height:0,color:a0,uv:[0,0,1,1],color2:Pl,gradient:uo.None,borderColor:Pl,border:0,radius:0,fillStart:0,fillAmount:1,page:0,outline:0,softness:0},fo=[-1e9,-1e9,1e9,1e9],Ul=class n{static{u(this,"QuadBatch")}constructor(){this.data=new Float32Array(2304),this.count=0,this.runs=[],this.version=0}static get quad(){return{...Nl}}clear(){this.count=0,this.runs.length=0,this.version++}add(e,t,r=1,i=fo,s=null){let o={...Nl,...e};if(r<=0||o.width<=0||o.height<=0)return;(this.count+1)*36>this.data.length&&this.grow();let a=this.data,l=this.count*36,[h,c,d,f,m,p]=t;a[l]=h,a[l+1]=c,a[l+2]=d,a[l+3]=f,a[l+4]=h*o.x+d*o.y+m,a[l+5]=c*o.x+f*o.y+p,a[l+6]=o.width,a[l+7]=o.height,a.set(o.uv,l+8),n.color(a,l+12,o.color,r),n.color(a,l+16,o.color2,r),n.color(a,l+20,o.borderColor,r),a[l+24]=o.radius,a[l+25]=o.border,a[l+26]=o.gradient,a[l+27]=o.kind,o.kind===Ln.Glyph?(a[l+28]=o.page,a[l+29]=o.outline,a[l+30]=o.softness,a[l+31]=0):(a[l+28]=o.fillStart,a[l+29]=o.fillAmount,a[l+30]=0,a[l+31]=0),a.set(i,l+32),this.extendRun(o.kind===Ln.Image?s:void 0),this.count++}extendRun(e){let t=this.runs[this.runs.length-1];t&&(e===void 0||t.texture===e||t.texture===null)?(e!==void 0&&(t.texture=e),t.count++):this.runs.push({texture:e??null,first:this.count,count:1})}static color(e,t,r,i){e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3]*i}grow(){let e=new Float32Array(this.data.length*2);e.set(this.data),this.data=e}};var Ol={linear:u(n=>n,"linear"),easeIn:u(n=>n*n*n,"easeIn"),easeOut:u(n=>1-(1-n)**3,"easeOut"),easeInOut:u(n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,"easeInOut"),back:u(n=>1+2.7*(n-1)**3+1.7*(n-1)**2,"back"),bounce:u(n=>n<.36363636363636365?7.5625*n*n:n<.7272727272727273?7.5625*(n-.5454545454545454)**2+.75:n<.9090909090909091?7.5625*(n-.8181818181818182)**2+.9375:7.5625*(n-.9545454545454546)**2+.984375,"bounce")},Ji=class n{static{u(this,"UiTweens")}constructor(){this.running=[]}static ease(e,t){return Ol[e](Math.min(1,Math.max(0,t)))}to(e,t,r,i="easeOut",s=0){let o=n.tracks(e,t);return this.drop(a=>o.some(l=>l.object===a.object&&l.field===a.field)),new Promise(a=>this.running.push({tracks:o,time:0,delay:s,duration:Math.max(0,r),ease:Ol[i],done:a}))}stop(e){let t=new Set([e,...Object.values(e).filter(r=>r&&typeof r=="object"&&Object.getPrototypeOf(r)===Object.prototype)]);this.drop(r=>t.has(r.object))}update(e){let t=[];for(let r of this.running){let i=r.time;if(r.time+=e,r.time<r.delay)continue;if(i<r.delay)for(let a of r.tracks)a.from=a.object[a.field];let s=r.duration?Math.min(1,(r.time-r.delay)/r.duration):1,o=r.ease(s);for(let a of r.tracks)a.object[a.field]=s===1?a.to:a.from+(a.to-a.from)*o;s===1&&t.push(r)}if(t.length){this.running=this.running.filter(r=>!t.includes(r));for(let r of t)r.done(!0)}}drop(e){let t=[];for(let r of this.running)r.tracks=r.tracks.filter(i=>!e(i)),r.tracks.length||t.push(r);this.running=this.running.filter(r=>!t.includes(r));for(let r of t)r.done(!1)}static tracks(e,t){return Object.entries(t).flatMap(([r,i])=>typeof i=="number"?[{object:e,field:r,from:e[r],to:i}]:n.tracks(e[r],i))}};var qi=class n extends xt{static{u(this,"UiAppear")}constructor(){super(...arguments),this._className="UiAppear",this.duration=.3,this.delay=0,this.ease="easeOut",this.fade=!0,this.offset={x:0,y:24},this.scale=1,this._start=-1,this._seen=-1}static instanciate(){return new n}get savedFields(){return["duration","delay","ease","fade","offset","scale"]}at(e,t){(this._seen<0||t-this._seen>2)&&(this._start=e),this._seen=t;let r=this.duration>0?(e-this._start-this.delay)/this.duration:1;if(r>=1)return null;let i=1-Ji.ease(this.ease,r);return{opacity:this.fade?Math.min(1,Math.max(0,r)*1.5):1,x:this.offset.x*i,y:this.offset.y*i,scale:1+(this.scale-1)*i}}};var In=class n extends xt{static{u(this,"UiLayout")}constructor(){super(...arguments),this._className="UiLayout",this.direction="column",this.gap=8,this.padding={left:8,top:8,right:8,bottom:8},this.align="start",this.justify="start",this.columns=0,this.cell={x:64,y:64}}static instanciate(){return new n}get savedFields(){return["direction","gap","padding","align","justify","columns","cell"]}contentSize(e,t){let r=this.padding,i=r.left+r.right,s=r.top+r.bottom;if(this.direction==="grid"){let h=Math.min(this.columnsIn(t),Math.max(1,e.length)),c=Math.ceil(e.length/h);return{x:i+h*this.cell.x+(h-1)*this.gap,y:s+c*this.cell.y+Math.max(0,c-1)*this.gap}}let o=Math.max(0,e.length-1)*this.gap,a=u(h=>e.reduce((c,d)=>c+d[h],0),"sum"),l=u(h=>e.reduce((c,d)=>Math.max(c,d[h]),0),"most");return this.direction==="row"?{x:i+a("width")+o,y:s+l("height")}:{x:i+l("width"),y:s+a("height")+o}}arrange(e,t,r){let i=this.padding;if(this.direction==="grid"){let g=this.columnsIn(t),v=Math.min(g,e.length)*(this.cell.x+this.gap)-this.gap,_=i.left+Math.max(0,t-i.left-i.right-v)*(this.justify==="center"?.5:this.justify==="end"?1:0);return e.map((b,y)=>({x:_+y%g*(this.cell.x+this.gap),y:i.top+Math.floor(y/g)*(this.cell.y+this.gap),width:this.cell.x,height:this.cell.y}))}let s=this.direction==="row",o=s?"width":"height",a=s?"height":"width",l=s?t-i.left-i.right:r-i.top-i.bottom,h=s?r-i.top-i.bottom:t-i.left-i.right,c=l-e.reduce((g,v)=>g+v[o],0)-Math.max(0,e.length-1)*this.gap,d=e.reduce((g,v)=>g+Math.max(0,v.grow),0),f=d?0:c,m=(s?i.left:i.top)+(this.justify==="center"?f/2:this.justify==="end"?f:0),p=this.gap+(this.justify==="between"&&e.length>1?Math.max(0,f)/(e.length-1):0);return e.map(g=>{let v=Math.max(0,g[o]+(d?c*Math.max(0,g.grow)/d:0)),_=this.align==="stretch"?Math.max(0,h):g[a],b=(s?i.top:i.left)+(this.align==="center"?(h-_)/2:this.align==="end"?h-_:0),y=s?{x:m,y:b,width:v,height:_}:{x:b,y:m,width:_,height:v};return m+=v+p,y})}columnsIn(e){return this.columns>0?Math.round(this.columns):Math.max(1,Math.floor((e-this.padding.left-this.padding.right+this.gap+.001)/(this.cell.x+this.gap)))}};var Fl={left:0,right:1},l0={top:0,bottom:1},Ki=class n extends xt{static{u(this,"UiRect")}constructor(){super(...arguments),this._className="UiRect",this.anchorMin={x:.5,y:.5},this.anchorMax={x:.5,y:.5},this.pivot={x:.5,y:.5},this.position={x:0,y:0},this.size={x:160,y:48},this.fitWidth=!1,this.fitHeight=!1,this.grow=0,this.ignoreLayout=!1,this.opacity=1}static instanciate(){return new n}get savedFields(){return["anchorMin","anchorMax","pivot","position","size","fitWidth","fitHeight","grow","ignoreLayout","opacity"]}stretches(e){return this.anchorMin[e]!==this.anchorMax[e]}boxIn(e,t,r){let i=this.along("x",e,r?.x),s=this.along("y",t,r?.y);return{x:i.start,y:s.start,width:i.length,height:s.length}}along(e,t,r){let i=this.anchorMin[e]*t,s=(this.anchorMax[e]-this.anchorMin[e])*t,o=Math.max(0,r??s+this.size[e]),a=this.pivot[e];return{start:i+s*a+this.position[e]-o*a,length:o}}moveAnchors(e,t,r){let i=this.boxIn(r.x,r.y);this.anchorMin={...e},this.anchorMax={...t},this.setBox(i,r)}setBox(e,t){let r=u((i,s,o)=>{let a=(this.anchorMax[i]-this.anchorMin[i])*t[i],l=this.pivot[i];this.size[i]=o-a,this.position[i]=s+o*l-this.anchorMin[i]*t[i]-a*l},"place");r("x",e.x,e.width),r("y",e.y,e.height)}anchorTo(e,t=0){var r;let i=typeof t=="number"?{x:t,y:t}:t,s=e.startsWith("stretch"),[o,a]=(s?e.slice(8):e).split("-"),l=(r=Fl[o])!==null&&r!==void 0?r:Fl[a??""],h=l0[o],c=u((d,f)=>{let m=s&&f===void 0,p=f??.5;this.anchorMin[d]=m?0:p,this.anchorMax[d]=m?1:p,this.pivot[d]=p,m&&(this.size[d]=-2*i[d]),this.position[d]=m?0:(.5-p)*2*i[d]},"set");return c("x",l),c("y",h),this}};var Dn=class n{static{u(this,"UiSolver")}constructor(e,t){this.time=e,this.running=t,this.nodes=[]}static solve(e,t,r){let i=new n(performance.now()/1e3,r);return i.children(e,{width:t.width,height:t.height,matrix:[1,0,0,1,t.x,t.y],clip:fo,opacity:1,node:null}),i.nodes}static childrenOf(e,t=[]){for(let r of e.children){let i=r.parentEntity;if(!i?.active||!i.show)continue;let s=i.getBehaviour(Ki);s?.active?t.push({entity:i,rect:s}):n.childrenOf(r,t)}return t}children(e,t){let r=n.childrenOf(e.transform),i=e.getBehaviour(In),s=e.getBehaviour(er),{width:o,height:a}=t,l=new Map,h={x:0,y:0},c=u(m=>{h={x:Math.max(h.x,m.x+m.width),y:Math.max(h.y,m.y+m.height)}},"reach");if(i?.active){let m=r.filter(v=>!v.rect.ignoreLayout),p=m.map(v=>this.item(v,i,o,a));h=i.contentSize(p,o);let g={x:s?.horizontal?Math.max(o,h.x):o,y:s?.vertical?Math.max(a,h.y):a};i.arrange(p,g.x,g.y).forEach((v,_)=>l.set(m[_],v))}for(let m of r){if(l.has(m))continue;let p=m.rect.boxIn(o,a,this.fit(m,o,a));l.set(m,p),m.rect.ignoreLayout||c(p)}let{matrix:d,clip:f}=t;if(s?.active){s.content=h,s.view={x:o,y:a},s.scrollBy(0,0);let m=Ae.bounds(d,o,a);f=[Math.max(f[0],m[0]),Math.max(f[1],m[1]),Math.min(f[2],m[2]),Math.min(f[3],m[3])],d=Ae.multiply(d,[1,0,0,1,-s.offset.x,-s.offset.y])}for(let m of r)this.node(m,l.get(m),{...t,matrix:d,clip:f},!!i?.active&&!m.rect.ignoreLayout)}node({entity:e,rect:t},r,i,s){var o,a,l,h,c;let d=e.transform,f=d.localScale,{pivot:m}=t,p=this.running?(o=e.getBehaviour(qi))===null||o===void 0?void 0:o.at(this.time,n.frame):null,g=r.width*m.x,v=r.height*m.y,_=(a=p?.scale)!==null&&a!==void 0?a:1,b=Ae.about(r.x+g+((l=p?.x)!==null&&l!==void 0?l:0),r.y+v+((h=p?.y)!==null&&h!==void 0?h:0),d.localRotation[2],f[0]*_,f[1]*_,g,v),y=e.getBehaviour(Qt),E=i.opacity*t.opacity*((c=p?.opacity)!==null&&c!==void 0?c:1)*(y&&!y.interactable?y.disabledOpacity:1),w={entity:e,rect:t,parent:i.node,x:r.x,y:r.y,width:r.width,height:r.height,matrix:Ae.multiply(i.matrix,b),space:i.matrix,room:{x:i.width,y:i.height},inLayout:s,clip:i.clip,opacity:E};this.nodes.push(w),this.children(e,{width:r.width,height:r.height,matrix:w.matrix,clip:i.clip,opacity:E,node:w})}fit({entity:e,rect:t},r,i){if(!t.fitWidth&&!t.fitHeight)return;let s=t.fitWidth?void 0:t.boxIn(r,i).width,o=this.natural(e,s);return o?{x:t.fitWidth?o.x:void 0,y:t.fitHeight?o.y:void 0}:void 0}natural(e,t){let r=null,i=u(o=>{var a,l;o&&(r={x:Math.max((a=r?.x)!==null&&a!==void 0?a:0,o.x),y:Math.max((l=r?.y)!==null&&l!==void 0?l:0,o.y)})},"atLeast");for(let o of e.behaviours)o instanceof wt&&o.active&&i(o.fitSize(t));let s=e.getBehaviour(In);if(s?.active){let o=n.childrenOf(e.transform).filter(l=>!l.rect.ignoreLayout),a=t??1/0;i(s.contentSize(o.map(l=>this.item(l,s,a,0)),a===1/0?1e6:a))}return r}item(e,t,r,i){let{rect:s}=e,o=t.padding,a=t.align==="stretch",l=s.size.x,h=s.size.y;if(a&&t.direction==="column"&&Number.isFinite(r)&&(l=Math.max(0,r-o.left-o.right)),a&&t.direction==="row"&&i&&(h=Math.max(0,i-o.top-o.bottom)),s.fitWidth||s.fitHeight){let c=this.natural(e.entity,s.fitWidth?void 0:l);c&&s.fitWidth&&(l=c.x),c&&s.fitHeight&&(h=c.y)}return{width:Math.max(0,l),height:Math.max(0,h),grow:s.grow}}};Dn.frame=0;var ji=class n{static{u(this,"UiPass")}constructor(){this.enabled=!0,this.view=null}static screenCanvases(e){return de.canvases.filter(t=>{var r;return t.mode==="screen"&&((r=t.parent)===null||r===void 0?void 0:r.scene)===e&&t.shown&&e.objects.includes(t.parent)}).sort((t,r)=>t.order-r.order)}render(e,t,r){if(Dn.frame++,!this.enabled||!de.canvases.length)return;let i=n.screenCanvases(t);i.length&&this.draw(e,i,r)}draw(e,t,r){var i,s;let o=e.drawingBufferWidth,a=e.drawingBufferHeight,l=(i=e.canvas)===null||i===void 0?void 0:i.clientWidth,h=(s=this.view)!==null&&s!==void 0?s:{width:o,height:a,density:l?o/l:1,x:0,y:0,zoom:1};e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,o,a);for(let c of t){let d=c.drawScreen(h,o,a);r?.add("ui",d,c.trianglesDrawn)}e.enable(e.DEPTH_TEST)}};var ze=on.length,je=class n{static{u(this,"CubeViews")}static view(e,t=[0,0,0]){let{dir:r,up:i}=on[e];return S.lookAt(S.create(),t,x.add(x.create(),t,r),i)}static toWorld(e){let t=ae.fromMat4(ae.create(),n.view(e));return ae.transpose(t,t)}static projection(e=.1,t=1e3){return S.perspective(S.create(),Math.PI/2,1,e,t)}};var $r=class n{static{u(this,"CubeFilter")}constructor(e){this.gl=e,this.program=null}static roughnessOf(e,t){return t>1?e/(t-1):0}draw(e,t,r){var i;let s=this.gl,o=(i=this.program)!==null&&i!==void 0?i:this.program=new G(s,C.frag.cube_filter);o.use(),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_CUBE_MAP,e.texture),s.uniform1i(o.uniform("u_source"),0),s.uniform1f(o.uniform("u_sourceSize"),e.size),s.uniform1f(o.uniform("u_roughness"),n.roughnessOf(r,t.levels));for(let a=0;a<ze;a++)t.bindFace(a,r),s.uniformMatrix3fv(o.uniform("u_face"),!1,je.toWorld(a)),o.draw();s.bindTexture(s.TEXTURE_CUBE_MAP,null)}dispose(){var e;(e=this.program)===null||e===void 0||e.dispose(),this.program=null}};var br=class{static{u(this,"CubeTarget")}constructor(e,t,r,i){this.gl=e,this.size=t,this.levels=r,this.hdr=i,this.texture=e.createTexture(),this.framebuffer=e.createFramebuffer(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_CUBE_MAP,this.texture),e.texStorage2D(e.TEXTURE_CUBE_MAP,r,i?e.RGBA16F:e.RGBA8,t,t),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_CUBE_MAP,null)}bindFace(e,t=0){let r=this.gl,i=Math.max(1,this.size>>t);r.bindFramebuffer(r.FRAMEBUFFER,this.framebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+e,this.texture,t),r.viewport(0,0,i,i)}copyFace(e,t){let r=this.gl;this.bindFace(e),r.bindFramebuffer(r.READ_FRAMEBUFFER,t.framebuffer),r.blitFramebuffer(0,0,t.width,t.height,0,0,this.size,this.size,r.COLOR_BUFFER_BIT,r.NEAREST),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)}average(){let e=this.gl;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_CUBE_MAP,this.texture),e.generateMipmap(e.TEXTURE_CUBE_MAP),e.bindTexture(e.TEXTURE_CUBE_MAP,null)}dispose(){this.gl.deleteFramebuffer(this.framebuffer),this.gl.deleteTexture(this.texture)}};var $i=class extends ne{static{u(this,"FaceCamera")}constructor(){super(...arguments),this.view=S.create(),this.projection=S.create()}aim(e,t,r){this.transform.setLocalPosition(t[0],t[1],t[2]),this.transform.updateMatrices(),this.fieldOfView=90,this.nearPlane=.05,this.farPlane=r,this.view=je.view(e,t),this.projection=je.projection(this.nearPlane,r)}get viewMatrix(){var e;return(e=this.view)!==null&&e!==void 0?e:super.viewMatrix}get projectionMatrix(){var e;return(e=this.projection)!==null&&e!==void 0?e:super.projectionMatrix}};var h0=3e3,c0=3e4,kl=500,u0=x.create(),Pn=class n{static{u(this,"ProbeSchedule")}constructor(){this.taken=new WeakMap,this.started=null,this.loaded=0,this.looked=-1/0,this.changed=0,this.frames=0}frame(){this.frames++}next(e,t,r,i){var s,o;if(!e.length)return null;this.look(t,r);let a=null,l=1/0;for(let h of e){let c=(o=(s=this.taken.get(h))===null||s===void 0?void 0:s.frame)!==null&&o!==void 0?o:-1;c<l&&this.due(h,r,i)&&([a,l]=[h,c])}return a}begin(e,t){e.requested=!1,this.taken.set(e,{shape:n.shapeOf(e),at:t,frame:this.frames,loaded:this.loaded})}due(e,t,r){if(e.requested)return!0;if(e.updateMode===kt.Script)return!1;let i=this.taken.get(e);return!i||i.shape!==n.shapeOf(e)||i.loaded!==this.loaded&&t-i.at>=kl?!0:e.updateMode===kt.Frames&&this.frames-i.frame>=e.everyFrames.value&&n.inSight(e,r)}static inSight(e,t){let r=x.length(e.size(u0))/2+e.blend.value;return V.sphereInFrustum(t,e.parent.transform.worldPosition,r)}look(e,t){var r;if((r=this.started)!==null&&r!==void 0||(this.started=this.changed=t),t-this.looked<kl||t-this.changed>h0||t-this.started>c0)return;this.looked=t;let i=e.filter(s=>n.isIn(s)).length;i!==this.loaded&&(this.loaded=i,this.changed=t)}static isIn(e){var t,r,i;let s=e.getBehaviour(oe);if(!(!((t=s?.shader)===null||t===void 0)&&t.shaderProgram)||!(!((r=s.mesh)===null||r===void 0)&&r.meshData))return!1;let{mainTex:o}=(i=s.shader.material)!==null&&i!==void 0?i:{};return!o||!!o.isImageLoaded}static shapeOf(e){return[...x.clone(e.parent.transform.worldPosition)].map(r=>r.toFixed(3)).join()+`|${e.resolution}|${e.range.value}`}};var Bl=6,Nn=class n{static{u(this,"ProbeRenderer")}constructor(){this.gl=null,this.filter=null,this.sharp=null,this.spare=null,this.schedule=new Pn,this.camera=null,this.steps=[]}setGl(e){this.dispose(),this.gl=e}static of(e){let t=[];for(let r of e.objects){let i=r.active&&r.behaviours.length?r.getBehaviour(Gr):null;i?.active&&t.push(i)}return t}step(e,t,r,i,s){if(!this.gl)return!1;if(this.schedule.frame(),!this.steps.length){let a=this.schedule.next(t,e.objects,r,i);a&&this.begin(this.gl,a,r,s)}let o=this.steps.shift();return o?.(),t.some(a=>!a.cube)&&xe.goesOn(),!!o}dispose(){for(let e of[this.filter,this.sharp,this.spare])e?.dispose();this.filter=this.sharp=this.spare=null,this.steps=[],this.schedule=new Pn}begin(e,t,r,i){var s,o;this.schedule.begin(t,r);let a=Math.min(512,Math.max(64,2**Math.round(Math.log2(t.resolution||128)))),l=K.supportsFloatColor(e),h=x.clone(t.parent.transform.worldPosition),c=t.range.value,d=t.updateMode!==kt.Frames||!t.cube,f=(s=this.filter)!==null&&s!==void 0?s:this.filter=new $r(e),m=(o=this.camera)!==null&&o!==void 0?o:this.camera=new $i,p=this.sharp=n.sized(e,this.sharp,a,Math.log2(a)+1,l),g=this.spare=n.sized(e,this.spare,a,Bl,l);for(let v=0;v<ze;v++)this.steps.push(()=>{m.aim(v,h,c);let _=i(m,a,d);p.copyFace(v,_)});this.steps.push(()=>p.average());for(let v=0;v<Bl;v++)this.steps.push(()=>this.plain(e,()=>f.draw(p,g,v)));this.steps.push(()=>{t.parent&&(this.spare=t.cube,t.cube=g,x.copy(t.eye,h))})}static sized(e,t,r,i,s){return t&&t.size===r?t:(t?.dispose(),new br(e,r,i,s))}plain(e,t){let r=[e.BLEND,e.CULL_FACE,e.DEPTH_TEST].filter(i=>e.isEnabled(i));for(let i of r)e.disable(i);t();for(let i of r)e.enable(i)}};var zl=4,Gl=1.5,Qi=class n extends wr{static{u(this,"SunRaysEffect")}constructor(){super(...arguments),this.name="Sun rays",this.fragUri=C.frag.sun_rays_add,this.gather=null,this.small=[],this.rays=null,this.at=[0,0],this.seen=0}find(e,t){if(this.rays=e,!e||e.strength<=0)return!1;let r=n.onScreen(e.towards,t);if(!r)return!1;this.at=[r[0]*.5+.5,r[1]*.5+.5];let i=Math.max(Math.abs(r[0]),Math.abs(r[1])),s=(e.towards[1]+.06)/.1;return this.seen=Math.min(Math.max((Gl-i)/(Gl-1),0),1)*Math.min(Math.max(s,0),1),this.seen>0}static onScreen(e,t){let r=se.fromValues(e[0],e[1],e[2],0);return se.transformMat4(r,r,t.viewMatrix),se.transformMat4(r,r,t.projectionMatrix),r[3]>1e-4?[r[0]/r[3],r[1]/r[3]]:null}render(e){var t,r,i,s;if(!e.source||!this.rays)return;let{gl:o,source:a}=e,l=a.width/zl,h=a.height/zl;for(let f of[0,1])((t=(s=this.small)[f])!==null&&t!==void 0?t:s[f]=new K(o,l,h,{depth:null})).resize(l,h);let c=(r=this.gather)!==null&&r!==void 0?r:this.gather=new G(o,C.frag.sun_rays),{light:d}=this.rays;c.use(),o.uniform3f(c.uniform("u_sunAt"),this.at[0],this.at[1],a.width/a.height);for(let f of[0,1])this.small[f].bind(),c.bindTexture("u_depth",(i=e.depth)!==null&&i!==void 0?i:null,1),c.bindTexture("u_screenTexture",f?this.small[0].colorTexture:a.colorTexture,0),o.uniform1f(c.uniform("u_bright"),f?0:Math.max(.2126*d[0]+.7152*d[1]+.0722*d[2],.001)),c.draw();super.render(e)}setUniforms(e,t){var r;let{gl:i,frame:{camera:s}}=t,{light:o,strength:a}=this.rays,l=a*this.seen;e.bindTexture("u_depth",(r=t.depth)!==null&&r!==void 0?r:null,1),e.bindTexture("u_sunRays",this.small[1].colorTexture,2),i.uniform3f(e.uniform("u_sunLight"),o[0]*l,o[1]*l,o[2]*l),i.uniform2f(e.uniform("u_range"),s.nearPlane,s.farPlane),i.activeTexture(i.TEXTURE0)}dispose(){var e;super.dispose(),(e=this.gather)===null||e===void 0||e.dispose(),this.gather=null;for(let t of this.small)t.dispose();this.small=[]}};var Zi=36,yt=Math.PI,d0=[1/(4*yt),2/(4*yt),2/(4*yt),2/(4*yt),15/(16*yt),15/(16*yt),5/(64*yt),15/(16*yt),15/(64*yt)],Tr=class n{static{u(this,"AmbientHarmonics")}static terms(e){let[t,r,i]=[e[0],e[1],e[2]];return[1,r,i,t,t*r,r*i,3*i*i-1,t*i,t*t-r*r]}static of(e,t){let r=new Float64Array(Zi),i=x.create(),s=0;for(let o=0;o<ze;o++){let a=je.toWorld(o),l=e[o];for(let h=0;h<t;h++)for(let c=0;c<t;c++){let d=(c+.5)/t*2-1,f=(h+.5)/t*2-1,m=4/(t*t*Math.pow(1+d*d+f*f,1.5));s+=m,x.normalize(i,x.transformMat3(i,x.set(i,d,f,-1),a));let p=n.terms(i),g=(h*t+c)*4;for(let v=0;v<p.length;v++)for(let _=0;_<3;_++)r[v*4+_]+=l[g+_]*p[v]*d0[v]*m}}return Float32Array.from(r,o=>o*4*yt/s)}static at(e,t){let r=n.terms(t),i=u(s=>Math.max(0,r.reduce((o,a,l)=>o+a*e[l*4+s],0)),"sum");return[i(0),i(1),i(2)]}};var mo=[16,32,64,128,254],f0=6,Vl=new Map,Qr=class n extends X{static{u(this,"WaterMesh")}constructor(e){super([],[],[],[]),this.divisions=e,this.sharesBuffers=!0,this.providedNormals=!0;let t=e+1;for(let r=0;r<t;r++)for(let i=0;i<t;i++)this.vertices.push(x.fromValues(i/e-.5,0,r/e-.5)),this.normals.push(x.fromValues(0,1,0)),this.uvs.push(J.fromValues(i/e,r/e));for(let r=0;r<e;r++)for(let i=0;i<e;i++){let s=r*t+i,o=s+t;this.indices.push(s,o,o+1,s,o+1,s+1)}}calculateTangentsAndBitangents(){}static of(e){let t=Vl.get(e);return t||Vl.set(e,t=new n(e)),t}static divisionsFor(e,t){var r;let i=e/Math.max(t,.01)*f0;return(r=mo.find(s=>s>=i))!==null&&r!==void 0?r:mo[mo.length-1]}};var es=class extends Ai{static{u(this,"WaterShader")}constructor(e,t){super(e,new gt),this.water=t,this._className="WaterShader",this.vertexUri=C.vertex.water,this.fragUri=C.frag.water,this.shareProgram=!0}loadDataIntoShader(){var e;super.loadDataIntoShader();let t=this.water;this.setInt("u_sceneColor",yr.color),this.setInt("u_sceneDepth",yr.depth),this.setInt("u_smallDepth",yr.smallDepth),this.setInt("u_mirrorSteps",t.reflectionSource==="scene"?Q.mirrorSteps:0),this.setInt("u_reflectsSky",t.reflectsSky?1:0);let r=(e=this.programState.uniform("u_waves[0]"))!==null&&e!==void 0?e:this.programState.uniform("u_waves");r&&this.gl.uniform4fv(r,t.waves.packed),this.setFloat("u_waveCrest",t.waves.crest),this.setFloat("u_cell",t.cell),this.setVec3("u_shallowColor",t.shallowColor.toVec3()),this.setVec3("u_deepColor",t.deepColor.toVec3()),this.setVec4("u_body",[t.colorDepth,t.clarity,t.refraction,t.ripples]),this.setVec3("u_reflectionColor",t.reflectionColor.toVec3()),this.setVec2("u_shine",[t.reflection,t.glint]),this.setVec3("u_foamColor",t.foamColor.toVec3()),this.setVec4("u_foam",[t.foam,t.foamDepth,t.foamSize,t.foamSpeed]),this.setVec2("u_crestFoam",[t.crestFoam,t.waveHeight])}};var b3=4;var Hl=[{length:1,height:.45,turn:0},{length:.62,height:.28,turn:.65},{length:.41,height:.17,turn:-.8},{length:.27,height:.1,turn:1}],tr=class n{static{u(this,"WaterWaves")}constructor(){this.packed=new Float32Array(16),this.crest=1}static shortest(e){return Math.max(e,.1)*Hl[3].length}set(e,t){let r=e.waveDirection*Math.PI/180;this.crest=1+2.5*Math.min(Math.max(e.choppiness,0),1),Hl.forEach((i,s)=>{let o=2*Math.PI/(Math.max(e.waveLength,.1)*i.length),a=r+i.turn*n.SPREAD,l=Math.sqrt(9.81*o)*e.waveSpeed*t%(2*Math.PI);this.packed.set([Math.cos(a)*o,Math.sin(a)*o,e.waveHeight*i.height,l],s*4)})}heightAt(e,t,r=0){let i=this.packed,s=0;for(let o=0;o<i.length;o+=4){let a=1-n.smoothstep(.2,.4,r*Math.hypot(i[o],i[o+1])/(2*Math.PI)),l=Math.max(.5+.5*Math.sin(i[o]*e+i[o+1]*t-i[o+3]),1e-4);s+=i[o+2]*a*(2*Math.pow(l,this.crest)-1)}return s}static smoothstep(e,t,r){let i=Math.min(Math.max((r-e)/(t-e),0),1);return i*i*(3-2*i)}};tr.SPREAD=.9;function ts(n,e,t,r,i){let s=n,o=r-s[12],a=i-s[14],l=s[0]*s[10]-s[8]*s[2];if(!l)return;let h=(o*s[10]-a*s[8])/l,c=(a*s[0]-o*s[2])/l;if(!(Math.abs(h)>.5||Math.abs(c)>.5))return s[13]+e.heightAt(r,i,t)}u(ts,"sheetHeightAt");var m0=S.create(),po=x.create(),Xl=["waveHeight","waveLength","waveDirection","waveSpeed","choppiness","ripples","colorDepth","clarity","refraction","reflectionSource","reflection","glint","foam","foamDepth","foamSize","foamSpeed","crestFoam","underwater","underwaterSight","underwaterSway","caustics","sunRays","receiveShadows","playInEditor"],Wl=["shallowColor","deepColor","reflectionColor","foamColor"],rs=class n extends Te{static{u(this,"WaterBehaviour")}static instanciate(e){return new n(e)}constructor(e){super(e),this._className="WaterBehaviour",this.statsGroup="water",this.waveHeight=.25,this.waveLength=9,this.waveDirection=30,this.waveSpeed=1,this.choppiness=.4,this.ripples=.6,this.shallowColor=new T(.25,.72,.7),this.deepColor=new T(.03,.2,.35),this.colorDepth=5,this.clarity=6,this.refraction=.5,this.reflectionSource="scene",this.reflectionColor=new T(1,1,1),this.reflection=.8,this.glint=1,this.foamColor=new T(1,1,1),this.foam=.9,this.foamDepth=.6,this.foamSize=.5,this.foamSpeed=1,this.crestFoam=0,this.underwater=1,this.underwaterSight=25,this.underwaterSway=.5,this.caustics=.6,this.sunRays=.5,this.playInEditor=!0,this.waves=new tr,this.renderLayer=ie.TRANSPARENT,this.castShadows=!1,this.enableBlend=!1,this.enableCullFace=!1,this.mesh.meshData=Qr.of(16),this.shader=new es(e,this),this._serializationIgnoreKeys.push("waves")}get levelHeight(){return this.parent.transform.worldPosition[1]}get readsScene(){return!0}get reflectsSky(){return this.reflectionSource!=="color"&&this.reflection>0}get serializesMesh(){return!1}get cell(){return this.size/this.mesh.meshData.divisions}get size(){let e=this.parent.transform.modelMatrix;return Math.max(Math.hypot(e[0],e[1],e[2]),Math.hypot(e[8],e[9],e[10]))}initialize(){let e=super.initialize();return this.playInEditor&&this.parent&&(this.parent.updateInEditor=!0),e}draw(){this.fitMesh(),this.waves.set(this,this._time),super.draw()}fitMesh(){let e=Qr.of(Qr.divisionsFor(this.size,tr.shortest(this.waveLength)));e!==this.mesh.meshData&&(this.mesh.meshData=e,this.gpuMesh.fill(e))}worldBounds(e){let t=V.localSphere(this.mesh.meshData);return!t||!this.parent?!1:(V.transformSphere(e,t,this.parent.transform.modelMatrix),e.radius+=Math.abs(this.waveHeight),!0)}reflectionPoint(){let e=this.transform.modelMatrix,t=S.invert(m0,e);if(!t)return this.transform.worldPosition;let[r,,i]=x.transformMat4(po,ne.mainCamera.transform.worldPosition,t),s=u(o=>Math.min(Math.max(o,-.5),.5),"onSheet");return x.transformMat4(po,x.set(po,s(r),0,s(i)),e)}heightAt(e,t){return this.parent.transform.updateMatrices(),this.waves.set(this,this._time),ts(this.parent.transform.modelMatrix,this.waves,this.cell,e,t)}get sheetMatrix(){return this.transform.modelMatrix}isUnder(e){let t=this.heightAt(e[0],e[2]);return t!==void 0&&e[1]<t}toJsonObject(){let e=Z.prototype.toJsonObject.call(this);for(let t of Xl)e[t]=this[t];for(let t of Wl)e[t]=this[t].toJsonObject();return e}fromJson(e){Z.prototype.fromJson.call(this,e),e.reflectionColor&&!e.reflectionSource&&(this.reflectionSource="color");let t=this;for(let r of Xl)e[r]!==void 0&&e[r]!==null&&(t[r]=e[r]);for(let r of Wl)e[r]&&this[r].fromJson(e[r])}};var Er=class n{static{u(this,"ShaderGlobals")}static set(e,t){let r=typeof t=="number"?[t]:[...t];if(r.length===0||r.length>4||!r.every(Number.isFinite))throw new Error(`ShaderGlobals.set: ${e} must be 1 to 4 finite numbers.`);n.values.set(e,r)}static get(e){return n.values.get(e)}static delete(e){n.values.delete(e)}static clear(){n.values.clear()}};Er.values=new Map;var Yl=["waveHeight","waveLength","waveDirection","waveSpeed","choppiness","colorDepth","underwater","underwaterSight","underwaterSway","caustics","sunRays","levelGlobal"],Jl=["shallowColor","deepColor"],ns=class n extends Z{static{u(this,"WaterVolumeBehaviour")}static instanciate(){return new n}constructor(){super(),this._className="WaterVolumeBehaviour",this.waveHeight=0,this.waveLength=9,this.waveDirection=30,this.waveSpeed=1,this.choppiness=.4,this.shallowColor=new T(.25,.72,.7),this.deepColor=new T(.03,.2,.35),this.colorDepth=5,this.underwater=1,this.underwaterSight=25,this.underwaterSway=.5,this.caustics=.6,this.sunRays=.5,this.levelGlobal="",this.waves=new tr,this.cell=0,this.time=0,this.published="",this._serializationIgnoreKeys.push("waves","cell","time","published")}get sheetMatrix(){return this.parent.transform.modelMatrix}get levelHeight(){return this.parent.transform.worldPosition[1]}update(e){this.time+=e,this.publish()}updateEditor(e){this.update(e)}destroy(){this.published&&Er.delete(this.published),this.published=""}heightAt(e,t){return this.parent.transform.updateMatrices(),this.waves.set(this,this.time),ts(this.parent.transform.modelMatrix,this.waves,0,e,t)}isUnder(e){let t=this.heightAt(e[0],e[2]);return t!==void 0&&e[1]<t}publish(){let e=this.levelGlobal.trim();this.published&&this.published!==e&&Er.delete(this.published),this.published=e,e&&this.parent&&Er.set(e,this.levelHeight)}toJsonObject(){let e=super.toJsonObject();for(let t of Yl)e[t]=this[t];for(let t of Jl)e[t]=this[t].toJsonObject();return e}fromJson(e){super.fromJson(e);let t=this;for(let r of Yl)e[r]!==void 0&&e[r]!==null&&(t[r]=e[r]);for(let r of Jl)e[r]&&this[r].fromJson(e[r])}};var p0=[0,1,0],v0=.2,is=class n extends wr{static{u(this,"UnderwaterEffect")}constructor(){super(...arguments),this.name="Underwater",this.fragUri=C.frag.underwater,this.water=null,this.fromClip=S.create(),this.toSheet=S.create()}find(e,t){var r;this.water=null;let i=t.transform.worldPosition;for(let s of e.objects){if(!s.active||!s.show||!s.behaviours.length)continue;let o=(r=s.getBehaviour(rs))!==null&&r!==void 0?r:s.getBehaviour(ns);if(o?.active&&o.underwater>0&&n.reaches(o,i,t.nearPlane))return this.water=o,!0}return!1}static reaches(e,t,r){let i=r*3;return t[1]-i>e.levelHeight+Math.abs(e.waveHeight)?!1:e.isUnder([t[0],t[1]-i,t[2]])}setUniforms(e,t){var r;let i=t.gl,s=this.water,o=t.frame.camera,a=u(d=>e.uniform(d),"at"),l=u((d,f)=>i.uniform3f(a(d),f[0],f[1],f[2]),"color");e.bindTexture("u_depth",(r=t.depth)!==null&&r!==void 0?r:null,1);let h=S.clone(o.viewMatrix);h[12]=h[13]=h[14]=0,S.invert(this.fromClip,S.multiply(this.fromClip,o.projectionMatrix,h)),i.uniformMatrix4fv(a("u_fromClip"),!1,this.fromClip),l("u_eye",o.transform.worldPosition),i.uniform1f(a("u_time"),t.frame.time%3600),S.invert(this.toSheet,s.sheetMatrix),i.uniformMatrix4fv(a("u_toSheet"),!1,this.toSheet),i.uniform1f(a("u_level"),s.levelHeight),i.uniform1f(a("u_cell"),s.cell),i.uniform4fv(a("u_waves[0]"),s.waves.packed),i.uniform1f(a("u_waveCrest"),s.waves.crest),l("u_shallowColor",s.shallowColor.toVec3()),l("u_deepColor",s.deepColor.toVec3());let c=n.light(t.frame.lights,t.skyLight);l("u_skyLight",c.sky),l("u_sunLight",c.sun),l("u_toSun",c.toSun),i.uniform4f(a("u_look"),Math.min(s.underwater,1),s.underwaterSight,s.underwaterSway,s.colorDepth),i.uniform2f(a("u_rays"),s.caustics,s.sunRays)}static light(e,t){var r;let i={sky:t?Tr.at(t,p0):[0,0,0],sun:[0,0,0],toSun:x.fromValues(0,1,0)},s=(r=e.find(a=>a.entityType===W.LIGHT_AMBIENT))===null||r===void 0?void 0:r.color;s?i.sky=[i.sky[0]+s.r,i.sky[1]+s.g,i.sky[2]+s.b]:t||(i.sky=[.2,.2,.2]);let o=0;for(let a of e){if(a.entityType!==W.LIGHT_DIRECTIONAL)continue;let l=x.negate(x.create(),a.direction),h=a.color,c=h.a*Math.min(Math.max(l[1]/v0,0),1),d=(h.r+h.g+h.b)*c;d<=o||(o=d,i.sun=[h.r*c,h.g*c,h.b*c],i.toSun=l)}return i}};var ss=class{static{u(this,"SkyCapture")}constructor(e){this.gl=e,this.camera=null}draw(e,t,r,i){var s;let o=this.gl;if(e.bindFace(t),o.clearColor(i[0],i[1],i[2],1),o.clear(o.COLOR_BUFFER_BIT),!r)return;let a=o.getIndexedParameter(o.UNIFORM_BUFFER_BINDING,0);(s=this.camera)!==null&&s!==void 0||(this.camera=new Mt(o)),this.camera.bind(),this.camera.update(je.view(t),je.projection());let l=r.shader instanceof pe?r.shader:null;l&&(l.withoutSunDisc=!0);try{r.draw()}finally{l&&(l.withoutSunDisc=!1),o.bindBufferBase(o.UNIFORM_BUFFER,0,a)}}dispose(){var e;(e=this.camera)===null||e===void 0||e.dispose(),this.camera=null}};var os=class n{static{u(this,"CubeReader")}constructor(e){this.gl=e,this.buffer=null,this.fence=null,this.side=0,this.hdr=!0}now(e,t){let r=this.gl,i=e.size>>t,s=[];for(let o=0;o<ze;o++){e.bindFace(o,t);let a=n.texels(e.hdr,i);r.readPixels(0,0,i,i,r.RGBA,e.hdr?r.FLOAT:r.UNSIGNED_BYTE,a),s.push(n.linear(a))}return s}ask(e,t){var r;let i=this.gl;this.side=e.size>>t,this.hdr=e.hdr;let s=n.texels(this.hdr,this.side).byteLength;(r=this.buffer)!==null&&r!==void 0||(this.buffer=i.createBuffer()),i.bindBuffer(i.PIXEL_PACK_BUFFER,this.buffer),i.bufferData(i.PIXEL_PACK_BUFFER,s*ze,i.STREAM_READ);for(let o=0;o<ze;o++)e.bindFace(o,t),i.readPixels(0,0,this.side,this.side,i.RGBA,this.hdr?i.FLOAT:i.UNSIGNED_BYTE,s*o);i.bindBuffer(i.PIXEL_PACK_BUFFER,null),this.fence&&i.deleteSync(this.fence),this.fence=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),i.flush()}take(){let e=this.gl;if(!this.fence||e.getSyncParameter(this.fence,e.SYNC_STATUS)!==e.SIGNALED)return null;e.deleteSync(this.fence),this.fence=null;let t=n.texels(this.hdr,this.side,ze);e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,t),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let r=n.linear(t),i=this.side*this.side*4;return Array.from({length:ze},(s,o)=>r.subarray(o*i,(o+1)*i))}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.buffer&&this.gl.deleteBuffer(this.buffer),this.fence=this.buffer=null}static texels(e,t,r=1){let i=t*t*4*r;return e?new Float32Array(i):new Uint8Array(i)}static linear(e){return e instanceof Float32Array?e:Float32Array.from(e,t=>t/255)}};var vo=8,g0=.3,as=class{static{u(this,"SkyLight")}constructor(e){this.shown=new Float32Array(Zi),this.target=null,this.last=0,this.reader=new os(e)}get current(){return this.target?this.shown:null}capture(e){let t=Math.log2(e.size/vo);if(this.target)return this.reader.ask(e,t);this.target=Tr.of(this.reader.now(e,t),vo),this.shown.set(this.target)}update(e){let t=this.reader.take();t&&(this.target=Tr.of(t,vo));let r=1-Math.exp(-Math.max(e-this.last,0)/1e3/g0);if(this.last=e,this.target)for(let i=0;i<Zi;i++)this.shown[i]+=(this.target[i]-this.shown[i])*r}dispose(){this.reader.dispose(),this.target=null}};var Zr=class{static{u(this,"SkyState")}static of(e,t){var r;if(!e)return[t[0],t[1],t[2]];let i=e.shader;if(!(i instanceof pe))return[e,{}];let{material:s,sun:o,moon:a,clouds:l,stars:h}=i,c=[e,(r=s.mainTex)===null||r===void 0?void 0:r.glTexture,i.shaderProgram,s.exponent,s.atmosphere,s.turbidity.value,s.airDensity.value,s.skyBrightness.value,s.altitude.value,i.panoramaVersion,s.panoramaRotation.value,s.panoramaExposure.value];for(let f of[s.color,s.skyColor,s.horizonColor,s.groundColor,o.sunColor,a.moonColor,s.airColor,s.nightColor])c.push(f.r,f.g,f.b);for(let f of[o,a,l,h])for(let m of Object.values(f))typeof m!="object"&&c.push(m);for(let f of[o.sunDirection,a.moonDirection])c.push(f.x,f.y,f.z);return(l.useClouds||h.useStars||a.useMoon&&a.moonEnableRotation)&&c.push(e.time),c}static same(e,t){return!!e&&e.length===t.length&&e.every((r,i)=>r===t[i])}static ready(e){var t,r,i,s;return!(!((t=e?.shader)===null||t===void 0)&&t.shaderProgram)||!(!((r=e.mesh)===null||r===void 0)&&r.meshData)||e.shader instanceof pe&&!(!((s=(i=e.shader.material)===null||i===void 0?void 0:i.mainTex)===null||s===void 0)&&s.isImageLoaded)?null:e}};var go=128,ql=6,_0=250,ls=class{static{u(this,"SkyReflection")}constructor(){this.gl=null,this.capture=null,this.filter=null,this.skyLight=null,this.sharp=null,this.shown=null,this.next=null,this.state=null,this.steps=[],this.started=-1/0}get texture(){var e,t;return(t=(e=this.shown)===null||e===void 0?void 0:e.texture)!==null&&t!==void 0?t:null}get light(){var e,t;return(t=(e=this.skyLight)===null||e===void 0?void 0:e.current)!==null&&t!==void 0?t:null}setGl(e){this.dispose(),this.gl=e}update(e,t,r){var i;let s=this.gl;if(!s)return 0;this.steps.length||this.begin(Zr.ready(e),t,r);let o=this.steps.splice(0,this.shown?1:this.steps.length);return o.length&&this.withPlainState(s,()=>o.forEach(a=>a())),this.steps.length&&xe.goesOn(),(i=this.skyLight)===null||i===void 0||i.update(r),this.bind(s),o.length}dispose(){for(let e of[this.capture,this.filter,this.skyLight,this.sharp,this.shown,this.next])e?.dispose();this.capture=this.filter=this.skyLight=this.sharp=this.shown=this.next=this.state=null,this.steps=[],this.started=-1/0}begin(e,t,r){if(this.shown&&r-this.started<_0)return;let i=Zr.of(e,t);if(Zr.same(this.state,i))return;this.state=i,this.started=r;let{capture:s,filter:o,sharp:a,next:l}=this.parts(this.gl),h=[t[0],t[1],t[2]];for(let c=0;c<ze;c++)this.steps.push(()=>s.draw(a,c,e,h));this.steps.push(()=>{a.average(),o.draw(a,l,0)}),e&&this.steps.push(()=>{var c;return((c=this.skyLight)!==null&&c!==void 0?c:this.skyLight=new as(this.gl)).capture(a)});for(let c=1;c<ql;c++)this.steps.push(()=>o.draw(a,l,c));this.steps.push(()=>{this.next=this.shown,this.shown=l})}parts(e){var t,r,i,s;let o=K.supportsFloatColor(e);return{capture:(t=this.capture)!==null&&t!==void 0?t:this.capture=new ss(e),filter:(r=this.filter)!==null&&r!==void 0?r:this.filter=new $r(e),sharp:(i=this.sharp)!==null&&i!==void 0?i:this.sharp=new br(e,go,Math.log2(go)+1,o),next:(s=this.next)!==null&&s!==void 0?s:this.next=new br(e,go,ql,o)}}bind(e){e.activeTexture(e.TEXTURE0+dr.sky),e.bindTexture(e.TEXTURE_CUBE_MAP,this.texture),e.activeTexture(e.TEXTURE0)}withPlainState(e,t){let r=[e.BLEND,e.CULL_FACE,e.DEPTH_TEST].filter(i=>e.isEnabled(i));for(let i of r)e.disable(i);t();for(let i of r)e.enable(i)}};var x0=[64,16,4],hs=class n{static{u(this,"AutoExposurePass")}constructor(e){this.gl=e,this.shrink=null,this.adapt=null}static part(e,t){return e===null?1:1-Math.exp(-3*Math.max(t,0)*Math.max(e,0))}render(e,t,r,i){var s,o;let{gl:a}=this,l=r.adaptation;if(!K.supportsFloatColor(a))return null;let h=(s=this.shrink)!==null&&s!==void 0?s:this.shrink=new G(a,C.frag.light_shrink);h.use();let c=e;for(let p of x0){let g=r.picture(`light ${p}`,p,p,"rgba16f");g.bind(),h.bindTexture("u_screenTexture",c.colorTexture,0),a.uniform2f(h.uniform("u_step"),.25/p,.25/p),a.uniform1i(h.uniform("u_first"),c===e?1:0),h.draw(),c=g}let d=(o=this.adapt)!==null&&o!==void 0?o:this.adapt=new G(a,C.frag.light_adapt),[f,m]=[l.latest,1-l.latest].map(p=>r.picture(`eye ${p}`,1,1,"rgba16f"));return m.bind(),d.use(),d.bindTexture("u_light",c.colorTexture,0),d.bindTexture("u_before",f.colorTexture,1),a.uniform2f(d.uniform("u_most"),Math.max(t.darken,0),Math.max(t.brighten,0)),a.uniform1f(d.uniform("u_part"),n.part(l.at===null?null:i-l.at,t.speed)),d.draw(),l.latest=1-l.latest,l.at=i,m}dispose(){var e,t;(e=this.shrink)===null||e===void 0||e.dispose(),(t=this.adapt)===null||t===void 0||t.dispose(),this.shrink=this.adapt=null}};var w0=7,cs=class n{static{u(this,"BloomPass")}constructor(e){this.gl=e,this.down=null,this.up=null}static levels(e,t){return Math.min(Math.max(Math.floor(Math.log2(Math.max(Math.min(e,t),1)))-1,1),w0)}render(e,t,r,i){var s,o;let a=this.gl,l=i?4:2,h=e.width/l,c=e.height/l,d=r.pyramid(h,c,n.levels(h,c),K.supportsFloatColor(a)?"rgba16f":"rgba8"),f=(s=this.down)!==null&&s!==void 0?s:this.down=new G(a,C.frag.bloom_down);f.use(),a.uniform2f(f.uniform("u_threshold"),t.threshold,Math.max(t.threshold*t.softness,1e-4));let m=e;d.forEach((g,v)=>{g.bind(),f.bindTexture("u_screenTexture",m.colorTexture,0),a.uniform2f(f.uniform("u_texel"),1/m.width,1/m.height),a.uniform1i(f.uniform("u_first"),v?0:1),f.draw(),m=g});let p=(o=this.up)!==null&&o!==void 0?o:this.up=new G(a,C.frag.bloom_up);p.use(),a.uniform1f(p.uniform("u_scatter"),Math.min(Math.max(t.scatter,0),1)),a.enable(a.BLEND),a.blendFunc(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA);for(let g=d.length-1;g>0;g--)d[g-1].bind(),p.bindTexture("u_screenTexture",d[g].colorTexture,0),a.uniform2f(p.uniform("u_texel"),1/d[g].width,1/d[g].height),p.draw();return a.disable(a.BLEND),d[0]}dispose(){var e,t;(e=this.down)===null||e===void 0||e.dispose(),(t=this.up)===null||t===void 0||t.dispose(),this.down=this.up=null}};var y0=[.390405,.549941,.00892632,.0708416,.963172,.00135775,.0231082,.128021,.936245],_o=[.949237,1.03542,1.08728],Ar=class{static{u(this,"ColorBalance")}static matrix(e,t){if(!e&&!t)return ae.create();let r=e/.65,i=.31271-r*(r<0?.1:.05),s=2.87*i-3*i*i-.27509507+t/.65*.05,o=i/s,a=(1-i-s)/s,l=[.7328*o+.4296-.1624*a,-.7036*o+1.6975+.0061*a,.003*o+.0136+.9834*a],h=ae.transpose(ae.create(),y0),c=ae.invert(ae.create(),h),d=ae.fromValues(_o[0]/l[0],0,0,0,_o[1]/l[1],0,0,0,_o[2]/l[2]);return ae.multiply(c,c,ae.multiply(d,d,h))}static zone(e,t){let r=Math.max((e.r+e.g+e.b)/3,.001),i=(1+t)/r;return e.r+e.g+e.b>0?[e.r*i,e.g*i,e.b*i]:[1+t,1+t,1+t]}};var Un=class n{static{u(this,"ColorTableImage")}static sizeOf(e,t){let r=Math.round(Math.cbrt(e*t));return r>=2&&r**3===e*t&&e%r===0&&t%r===0?r:0}static read(e,t,r){let i=n.sizeOf(t,r);if(!i)return null;let s=t/i,o=new Uint8Array(i**3*4),a=u((f,m,p)=>((Math.floor(p/s)*i+m)*t+p%s*i+f)*4,"at"),l=0,h=0;for(let f=0;f<i;f++)for(let m=0;m<i;m++)l+=e[a(m,0,f)+1],h+=e[a(m,i-1,f)+1];let c=l>h,d=0;for(let f=0;f<i;f++)for(let m=0;m<i;m++)for(let p=0;p<i;p++){let g=a(p,c?i-1-m:m,f);for(let v=0;v<4;v++)o[d++]=e[g+v]}return{size:i,data:o}}};var us=class{static{u(this,"ColorTables")}constructor(e){this.gl=e,this.textures=new Map}get(e){let t=this.textures.get(e);return t===void 0&&this.load(e),t??null}dispose(){for(let e of this.textures.values())e&&this.gl.deleteTexture(e);this.textures.clear()}async load(e){this.textures.set(e,null);try{let t=this.upload(await B.for(this.gl).loadImage(e));this.textures.has(e)?this.textures.set(e,t):this.gl.deleteTexture(t)}catch(t){console.warn(`Colour table ${e} is left out:`,t)}}upload(e){let{gl:t}=this,{width:r,height:i}=e;if(!Un.sizeOf(r,i))throw new Error(`an image of ${r} x ${i} is not a table. Use a strip, such as 1024 x 32 or 256 x 16.`);let s=document.createElement("canvas");s.width=r,s.height=i;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e,0,0);let{size:a,data:l}=Un.read(o.getImageData(0,0,r,i).data,r,i),h=t.createTexture(),c=t.getParameter(t.UNPACK_FLIP_Y_WEBGL),d=t.getParameter(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL);t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.bindTexture(t.TEXTURE_3D,h),t.texImage3D(t.TEXTURE_3D,0,t.RGBA8,a,a,a,0,t.RGBA,t.UNSIGNED_BYTE,l);for(let f of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T,t.TEXTURE_WRAP_R])t.texParameteri(t.TEXTURE_3D,f,t.CLAMP_TO_EDGE);return t.texParameteri(t.TEXTURE_3D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_3D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.bindTexture(t.TEXTURE_3D,null),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,c),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d),h}};var Kl={full:48,light:20},b0=.03,ds=class n{static{u(this,"DepthOfFieldPass")}constructor(e){this.gl=e,this.programs=null,this.fromClip=S.create()}static sharp(e){let t=Math.max(e.range,0)/2,r=Math.max(e.distance,0);return[Math.max(r-t,0),r+t]}render(e,t,r,i,s,o){var a;let{gl:l}=this,h=Math.min(r.intensity,1)*b0*e.height;if(h<1||!e.color||!K.supportsFloatColor(l))return e;let{small:c,near:d,blur:f,mix:m}=(a=this.programs)!==null&&a!==void 0?a:this.programs={small:new G(l,C.frag.focus_small),near:new G(l,C.frag.focus_near),blur:new G(l,C.frag.focus_blur),mix:new G(l,C.frag.focus_mix)};S.invert(this.fromClip,i.projectionMatrix);let p=Math.ceil(e.width/2),g=Math.ceil(e.height/2),v=Math.max(Math.ceil(h/2)+1,4),_=s.picture("focus half",p,g,"rgba16f");this.start(c,_,e,t,r),c.draw();let b=s.picture("focus near",Math.ceil(p/v),Math.ceil(g/v),"rgba16f");b.bind(),d.use(),d.bindTexture("u_small",_.colorTexture,0),l.uniform1i(d.uniform("u_side"),v),d.draw();let y=s.picture("focus blurred",p,g,"rgba16f");y.bind(),f.use(),f.bindTexture("u_small",_.colorTexture,0),f.bindTexture("u_near",b.colorTexture,1),l.uniform1i(f.uniform("u_side"),v),l.uniform1f(f.uniform("u_most"),h/2),l.uniform1i(f.uniform("u_points"),o>=ce.Full?Kl.full:Kl.light),f.draw();let E=s.picture("focus",e.width,e.height,e.color);return this.start(m,E,e,t,r),m.bindTexture("u_blurred",y.colorTexture,2),l.uniform1f(m.uniform("u_most"),h),m.draw(),E}dispose(){var e;for(let t of Object.values((e=this.programs)!==null&&e!==void 0?e:{}))t.dispose();this.programs=null}start(e,t,r,i,s){let o=this.gl;t.bind(),e.use(),e.bindTexture("u_screenTexture",r.colorTexture,0),e.bindTexture("u_depth",i,1),o.uniformMatrix4fv(e.uniform("u_fromClip"),!1,this.fromClip),o.uniform3f(e.uniform("u_grid"),r.width,r.height,1),o.uniform2fv(e.uniform("u_sharp"),n.sharp(s))}};var en=["occlusion","depthOfField","autoExposure","bloom","grading","colorTable","vignette","aberration","grain"],xo="intensity",T0=2,It=class n{static{u(this,"PostLooks")}static neutral(){let{colorTable:e,...t}=n.effects();return{...t,colorTables:[]}}static effects(){return{occlusion:{intensity:0,radius:.5},depthOfField:{intensity:0,distance:10,range:4},autoExposure:{intensity:0,darken:2,brighten:2,speed:1},bloom:{intensity:0,threshold:.9,softness:.5,scatter:.7,tint:new T},grading:{exposure:0,temperature:0,tint:0,saturation:1,contrast:1,shadows:new T,shadowsLevel:0,midtones:new T,midtonesLevel:0,highlights:new T,highlightsLevel:0},vignette:{intensity:0,smoothness:.4,roundness:0,color:new T(0,0,0)},aberration:{intensity:0},grain:{intensity:0,size:1.5},colorTable:{texture:"",intensity:0}}}static mix(e,t,r,i){if(t==="colorTable")return n.mixTable(e.colorTables,r,i);let s=e[t],o=r,a=s[xo]===0,l=o[xo]===0;for(let h of Object.keys(s)){let c=h===xo?i:a?1:l?0:i,d=s[h],f=o[h];d instanceof T&&f instanceof T?s[h]=T.lerp(d,f,c):typeof d=="number"&&typeof f=="number"&&(s[h]=c===1?f:d+(f-d)*c)}}static mixTable(e,t,r){for(let a of e)a.intensity*=1-r;let i=e.find(a=>a.texture===t.texture),s=t.intensity*r;i?i.intensity+=s:t.texture&&e.push({texture:t.texture,intensity:s});let o=e.filter(a=>a.intensity>0).sort((a,l)=>l.intensity-a.intensity).slice(0,T0);e.splice(0,e.length,...o)}};var fs=class n{static{u(this,"FinalPass")}constructor(e){this.gl=e,this.composite=null,this.fxaa=null,this.bloom=new cs(e),this.focus=new ds(e),this.exposure=new hs(e),this.tables=new us(e)}render(e){var t,r;let{gl:i}=this,{targets:s,quality:o}=e,a=(t=e.look)!==null&&t!==void 0?t:It.neutral(),l=o>=ce.Light,h=a.depthOfField.intensity>0&&l?this.focus.render(e.color,e.depth,a.depthOfField,e.camera,s,o):e.color,c={bloom:a.bloom.intensity>0&&l?this.bloom.render(h,a.bloom,s,o<ce.Full):null,exposure:a.autoExposure.intensity>0?this.exposure.render(h,a.autoExposure,s,e.time):null},d=e.antiAliasing===We.Fxaa,f=o>=ce.Full?a.grain:null,m=d?s.picture("finished",h.width,h.height,"rgba8"):null;if(m?m.bind():this.toOutput(e),this.drawComposite({...e,color:h},a,c,m?null:f),m){this.toOutput(e);let p=(r=this.fxaa)!==null&&r!==void 0?r:this.fxaa=new G(i,C.frag.fxaa);p.use(),p.bindTexture("u_screenTexture",m.colorTexture,0),p.bindTexture("u_depth",e.depth,1),i.uniform2f(p.uniform("u_texel"),1/m.width,1/m.height),i.uniform1f(p.uniform("u_sharpen"),n.sharpness(e.stretch)),this.setGrain(p,f,e.time),p.draw()}i.depthFunc(i.LESS);for(let p of[5,4,3,2,1,0])i.activeTexture(i.TEXTURE0+p),i.bindTexture(i.TEXTURE_3D,null),i.bindTexture(i.TEXTURE_2D,null)}static sharpness(e){return Math.min(Math.max((e-1)*2,0),1)}dispose(){var e,t;(e=this.composite)===null||e===void 0||e.dispose(),(t=this.fxaa)===null||t===void 0||t.dispose(),this.composite=this.fxaa=null;for(let r of[this.bloom,this.focus,this.exposure,this.tables])r.dispose()}toOutput(e){let t=this.gl;e.bindOutput(),t.enable(t.DEPTH_TEST),t.depthFunc(t.ALWAYS),t.depthMask(!0)}drawComposite(e,t,{bloom:r,exposure:i},s){var o,a,l;let h=this.gl,{color:c,tone:d}=e,{grading:f,vignette:m}=t,p=(o=this.composite)!==null&&o!==void 0?o:this.composite=new G(h,C.frag.composite),g=u(E=>p.uniform(E),"at");p.use(),p.bindTexture("u_color",c.colorTexture,0),p.bindTexture("u_depth",e.depth,1),p.bindTexture("u_bloom",(a=r?.colorTexture)!==null&&a!==void 0?a:null,2);let{tint:v,intensity:_}=t.bloom,b=r?_:0;h.uniform3f(g("u_bloomLight"),v.r**2.2*b,v.g**2.2*b,v.b**2.2*b),h.uniform1i(g("u_toneMapping"),d.toneMapping),h.uniform1f(g("u_exposure"),d.exposure*2**f.exposure),h.uniform1f(g("u_saturation"),d.saturation*f.saturation),h.uniform1f(g("u_contrast"),d.contrast*f.contrast),h.uniformMatrix3fv(g("u_balance"),!1,Ar.matrix(f.temperature,f.tint)),h.uniform3fv(g("u_shadows"),Ar.zone(f.shadows,f.shadowsLevel)),h.uniform3fv(g("u_midtones"),Ar.zone(f.midtones,f.midtonesLevel)),h.uniform3fv(g("u_highlights"),Ar.zone(f.highlights,f.highlightsLevel));let y=1+(c.width/c.height-1)*m.roundness;h.uniform4f(g("u_vignette"),m.intensity*3,Math.max(m.smoothness,.01)*5,y,0),h.uniform3f(g("u_vignetteColor"),m.color.r**2.2,m.color.g**2.2,m.color.b**2.2),h.uniform1f(g("u_aberration"),e.quality>=ce.Full?t.aberration.intensity*.06:0),this.setGrain(p,s,e.time),p.bindTexture("u_adapted",(l=i?.colorTexture)!==null&&l!==void 0?l:null,3),h.uniform1f(g("u_adaptation"),i?t.autoExposure.intensity:0),this.setTables(p,t),p.draw()}setTables(e,t){let r=this.gl,i=["u_tableA","u_tableB"].map((s,o)=>{let a=t.colorTables[o],l=a?this.tables.get(a.texture):null;return e.bindTexture(s,l,4+o,r.TEXTURE_3D),l?Math.min(a.intensity,1):0});r.uniform2fv(e.uniform("u_tables"),i)}setGrain(e,t,r){var i,s;this.gl.uniform3f(e.uniform("u_grain"),(i=t?.intensity)!==null&&i!==void 0?i:0,Math.max((s=t?.size)!==null&&s!==void 0?s:1,.5),Math.floor(r*24)%1e3)}};var jl={full:16,light:8},ms=class{static{u(this,"OcclusionPass")}constructor(e){this.gl=e,this.programs=null,this.fromClip=S.create()}render(e,t,r,i,s,o){var a,l,h;let{gl:c}=this;if(!K.supportsFloatColor(c))return;let d=(a=this.programs)!==null&&a!==void 0?a:this.programs={half:new G(c,C.frag.half_depth),shade:new G(c,C.frag.occlusion),blur:new G(c,C.frag.occlusion_blur),grow:new G(c,C.frag.occlusion_grow)};e.resolve(!1),S.invert(this.fromClip,r.projectionMatrix);let f=Math.ceil(e.width/2),m=Math.ceil(e.height/2),[p,g]=["shade","shade blur"].map(b=>s.picture(b,f,m,"rgba16f")),v=s.smallDepth(f,m);v.bind(),d.half.use(),d.half.bindTexture("u_depth",e.depthTexture,0),c.enable(c.DEPTH_TEST),c.depthFunc(c.ALWAYS),c.depthMask(!0),d.half.draw(),c.depthFunc(c.LESS),c.disable(c.DEPTH_TEST),p.bind(),this.readDepth(d.shade,v.depthTexture,e,2);let _=u(b=>d.shade.uniform(b),"at");c.uniform2f(_("u_look"),t.intensity,Math.max(t.radius,.01)),c.uniform1f(_("u_scale"),r.projectionMatrix[5]*m*.5),c.uniform1i(_("u_flat"),r.cameraType===Ze.ORTHOGRAPHIC?1:0),c.uniform1f(_("u_step"),r.cameraType===Ze.ORTHOGRAPHIC?0:2**-24/r.nearPlane),c.uniform1i(_("u_points"),o>=ce.Full?jl.full:jl.light),c.uniform3f(_("u_fog"),i?.enabled?1:0,(l=i?.fogType)!==null&&l!==void 0?l:0,(h=i?.density)!==null&&h!==void 0?h:0),d.shade.draw(),d.blur.use();for(let[b,y,E,w]of[[p,g,1,0],[g,p,0,1]])y.bind(),d.blur.bindTexture("u_shade",b.colorTexture,0),c.uniform2i(d.blur.uniform("u_axis"),E,w),d.blur.draw();e.bindColor(),this.readDepth(d.grow,e.depthTexture,e,1),d.grow.bindTexture("u_shade",p.colorTexture,1),c.enable(c.BLEND),c.blendFuncSeparate(c.DST_COLOR,c.ZERO,c.ZERO,c.ONE),d.grow.draw(),c.blendFunc(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA),c.disable(c.BLEND);for(let b of[1,0])c.activeTexture(c.TEXTURE0+b),c.bindTexture(c.TEXTURE_2D,null);e.bind()}dispose(){var e;for(let t of Object.values((e=this.programs)!==null&&e!==void 0?e:{}))t.dispose();this.programs=null}readDepth(e,t,r,i){e.use(),e.bindTexture("u_depth",t,0),this.gl.uniform3f(e.uniform("u_grid"),r.width,r.height,i),this.gl.uniformMatrix4fv(e.uniform("u_fromClip"),!1,this.fromClip)}};var wo=class{static{u(this,"Adaptation")}constructor(){this.latest=0,this.at=null}},ps=class{static{u(this,"PostTargets")}constructor(e){this.gl=e,this.smaller=[],this.depth=null,this.named=new Map,this.adaptation=new wo}pyramid(e,t,r,i){var s,o;this.smaller[0]&&this.smaller[0].color!==i&&this.drop();for(let a of this.smaller.splice(r))a.dispose();for(let a=0;a<r;a++){let l=e/2**a,h=t/2**a;((s=(o=this.smaller)[a])!==null&&s!==void 0?s:o[a]=new K(this.gl,l,h,{color:i,depth:null})).resize(l,h)}return this.smaller}picture(e,t,r,i){let s=this.named.get(e);return s?.color!==i&&(s?.dispose(),this.named.set(e,s=new K(this.gl,t,r,{color:i,depth:null}))),s.resize(t,r),s}smallDepth(e,t){var r;return(r=this.depth)!==null&&r!==void 0||(this.depth=new K(this.gl,e,t,{color:null})),this.depth.resize(e,t),this.depth}dispose(){var e;(e=this.depth)===null||e===void 0||e.dispose(),this.depth=null,this.drop();for(let t of this.named.values())t.dispose();this.named.clear()}drop(){for(let e of this.smaller)e.dispose();this.smaller=[]}};var $l=["isGlobal","priority","weight","blend"],Ql=S.create(),yo=x.create(),vs=x.create(),gs=class n extends Z{static{u(this,"PostProcessVolume")}static instanciate(){return new n}constructor(){super(),this._className="PostProcessVolume",this.isGlobal=!0,this.priority=0,this.weight=1,this.blend=1;let{occlusion:e,depthOfField:t,autoExposure:r,bloom:i,grading:s,vignette:o,aberration:a,grain:l,colorTable:h}=It.effects();this.occlusion={...e,enabled:!1,intensity:1},this.depthOfField={...t,enabled:!1,intensity:.5},this.autoExposure={...r,enabled:!1,intensity:1},this.bloom={...i,enabled:!1,intensity:.6},this.grading={...s,enabled:!1},this.vignette={...o,enabled:!1,intensity:.25},this.aberration={...a,enabled:!1,intensity:.3},this.grain={...l,enabled:!1,intensity:.3},this.colorTable={...h,enabled:!1,intensity:1}}weightAt(e){let t=Math.min(Math.max(this.weight,0),1);if(this.isGlobal||!t)return t;let r=this.parent.transform.modelMatrix;if(!S.invert(Ql,r))return 0;x.transformMat4(yo,e,Ql);for(let s=0;s<3;s++)vs[s]=Math.min(Math.max(yo[s],-.5),.5);if(x.exactEquals(vs,yo))return t;if(this.blend<=0)return 0;let i=x.distance(x.transformMat4(vs,vs,r),e);return t*Math.max(1-i/this.blend,0)}toJsonObject(){let e={...super.toJsonObject()};for(let t of $l)e[t]=this[t];for(let t of en)e[t]=n.write(this[t]);return e}fromJson(e){var t;super.fromJson(e);for(let r of $l)this[r]=(t=e[r])!==null&&t!==void 0?t:this[r];for(let r of en)n.read(this[r],e[r])}setEffect(e,t){n.read(this[e],{enabled:!0,...t})}static write(e){return Object.fromEntries(Object.entries(e).map(([t,r])=>[t,r instanceof T?r.toJsonObject():r]))}static read(e,t){var r;let i=e;for(let[s,o]of Object.entries(t??{})){let a=i[s];a instanceof T?o&&typeof o=="object"&&a.set(o.r,o.g,o.b,(r=o.a)!==null&&r!==void 0?r:1):typeof o==typeof a&&(i[s]=o)}}};var _s=class{static{u(this,"PostVolumes")}static lookFor(e,t){let r=[],i=t.transform.worldPosition;for(let o of e.objects)if(!(!o.active||!o.show||!o.behaviours.length))for(let a of o.behaviours){if(!(a instanceof gs)||!a.active)continue;let l=a.weightAt(i);l>0&&en.some(h=>a[h].enabled)&&r.push({volume:a,weight:l})}if(!r.length)return null;r.sort((o,a)=>o.volume.priority-a.volume.priority);let s=It.neutral();for(let{volume:o,weight:a}of r)for(let l of en)o[l].enabled&&It.mix(s,l,o[l],a);return s}};var E0=4,bo="",A0=" probe",To;(function(n){n[n.None=0]="None",n[n.Reinhard=1]="Reinhard",n[n.ACES=2]="ACES"})(To||(To={}));var On=class n extends H{static{u(this,"RenderPipelineSettings")}constructor(){super("RenderPipelineSettings"),this.shadowsEnabled=!0,this.shadowDistance=new q(60,5,500,1),this.hdr=!0,this.toneMapping=To.None,this.exposure=new q(1,0,8,.01),this.saturation=new q(1,0,2,.01),this.contrast=new q(1,.5,2,.01),this.retroEffect=!1,this.renderScale=new q(1,.25,2,.05),this.dynamicResolution=!1,this.targetFrameRate=new q(30,15,120,1),this.shadowMapSize=Ve.Large,this.shadowFilter=Me.Softer,this.maxSpotShadows=new q(4,0,ve.spot,1),this.maxPointShadows=new q(2,0,ve.point,1),this.cacheShadows=!0,this.terrainDetailDistance=new q(Q.DEFAULT_DETAIL_DISTANCE,20,1e3,10),this.reflections=Re.Screen,this.clouds=Ce.Volume,this.postEffects=ce.Full,this.antiAliasing=We.None}applyQuality(e){let t=Q.preset(e);return this.applyPipelineQuality(t.pipeline),{...t.terrain}}applyPipelineQuality(e){this.renderScale.value=e.renderScale,this.dynamicResolution=e.dynamicResolution,this.shadowsEnabled=e.shadowsEnabled,this.shadowDistance.value=e.shadowDistance,this.shadowMapSize=e.shadowMapSize,this.shadowFilter=e.shadowFilter,this.maxSpotShadows.value=e.maxSpotShadows,this.maxPointShadows.value=e.maxPointShadows,this.terrainDetailDistance.value=e.terrainDetailDistance,this.reflections=e.reflections,this.clouds=e.clouds,this.postEffects=e.postEffects,this.cacheShadows=!0}pipelineQuality(){return{renderScale:this.renderScale.value,dynamicResolution:this.dynamicResolution,shadowsEnabled:this.shadowsEnabled,shadowDistance:this.shadowDistance.value,shadowMapSize:this.shadowMapSize,shadowFilter:this.shadowFilter,maxSpotShadows:this.maxSpotShadows.value,maxPointShadows:this.maxPointShadows.value,terrainDetailDistance:this.terrainDetailDistance.value,reflections:this.reflections,clouds:this.clouds,postEffects:this.postEffects}}static suggestedQuality(e){var t;if(typeof navigator>"u")return Fe.High;let r=navigator,i=((t=r.userAgentData)===null||t===void 0?void 0:t.mobile)===!0||/Android|iPhone|iPad|iPod|Mobile/i.test(r.userAgent),s=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches;return i||s||n.isMobileGpu(e)?Fe.Low:Fe.High}static isMobileGpu(e){var t;if(!e)return!1;let r=e.getExtension("WEBGL_debug_renderer_info"),i=String((t=e.getParameter(r?r.UNMASKED_RENDERER_WEBGL:e.RENDERER))!==null&&t!==void 0?t:"");return/Mali|Adreno|PowerVR|Apple GPU|Xclipse|Immortalis|Maleoon|VideoCore/i.test(i)}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e),this.maxSpotShadows.max=ve.spot,this.maxPointShadows.max=ve.point}},ur=class n extends H{static{u(this,"RenderPipeline")}static instanciate(){return new n}constructor(e="Render Pipeline"){super("RenderPipeline"),this.name=e,this.stats=new Fi,this.ui=new ji,this.settings=new On,this.lightsUbo=null,this._shadows2D=null,this._views=new Map,this._copy=null,this._final=null,this._occlusion=null,this._sky=new ls,this._probes=new Nn,this._reflectionProbes=[],this._passes=[],this._retro=new Ui,this._underwater=new is,this._sunRays=new Qi,this.effects=[this._retro],this.background=null,this._startTime=performance.now(),this._dynamicFactor=1,this._lastFrame=0,this._frameTimes=[],this._lastAdjust=0,this._serializationIgnoreKeys.push("background","stats","ui","_sky","_probes","_reflectionProbes","_gl","ubo","lightsUbo","scene","_shadowmapPass","_geometryPass","_views","_copy","_final","_occlusion","_passes","_retro","_underwater","_sunRays","effects","_startTime","_dynamicFactor","_lastFrame","_frameTimes","_lastAdjust")}get shadowMap(){return this._shadowmapPass}static get hostScale(){var e;return(e=Q.host.renderScale)!==null&&e!==void 0?e:1}static set hostScale(e){Q.host.renderScale=e===1?void 0:e}static get hostDynamicResolution(){var e;return(e=Q.host.dynamicResolution)!==null&&e!==void 0?e:null}static set hostDynamicResolution(e){Q.host.dynamicResolution=e??void 0}get dynamicResolution(){return Q.pick(this.settings.dynamicResolution,"dynamicResolution")}get currentRenderScale(){let e=Q.scale(this.settings.renderScale.value,"renderScale");return this.dynamicResolution?e*this._dynamicFactor:e}get sceneTarget(){var e,t;return(t=(e=this._views.get(bo))===null||e===void 0?void 0:e.scene)!==null&&t!==void 0?t:null}setGlRenderingContext(e){var t,r,i,s,o,a,l,h;this._gl=e,(t=this.ubo)===null||t===void 0||t.dispose(),this.ubo=new Mt(e),(r=this.lightsUbo)===null||r===void 0||r.dispose(),this.lightsUbo=new di(e),(i=this._shadowmapPass)===null||i===void 0||i.dispose(),this._shadowmapPass=new vr(e),(s=this._shadows2D)===null||s===void 0||s.destroy(),this._shadows2D=new zi(e),(o=this._geometryPass)!==null&&o!==void 0||(this._geometryPass=new Ni(e)),this._geometryPass.setGl(e),this.applySettings(),this.disposeTargets(),this._sky.setGl(e),this._probes.setGl(e),(a=this._copy)===null||a===void 0||a.dispose(),this._copy=new G(e,C.frag.copy_with_depth),(l=this._final)===null||l===void 0||l.dispose(),this._final=new fs(e),(h=this._occlusion)===null||h===void 0||h.dispose(),this._occlusion=new ms(e);for(let c of this._passes)c.initialize(e)}initialize(e){this.scene=e}addPass(e){this._gl&&e.initialize(this._gl),this._passes.push(e)}draw(){var e;let t=this._gl,r=ne.mainCamera;if(!this.scene||!t||!r||!this._copy)return;let i=Float32Array.from((e=this.background)!==null&&e!==void 0?e:t.getParameter(t.COLOR_CLEAR_VALUE)),s=performance.now(),o=(s-this._startTime)/1e3;Q.current=this.settings,this.applySettings(),this.adjustResolution(s),this._shadowmapPass.resetStats(),this.stats.reset(),$t.beginFrame(),this._reflectionProbes=Nn.of(this.scene);let a=B.for(t);for(let h of this.textureCameras(r)){let c=a.getRenderTexture(h.targetTexture),d=Math.max(1,h.targetWidth|0),f=Math.max(1,h.targetHeight|0);h.aspectRatio=d/f,h.refreshMatrices(),ne.setMainCamera(h);try{let m=c.beginWrite(d,f);this.renderView(h,c.textureUri,d,f,i,o,m),c.endWrite()}finally{ne.setMainCamera(r)}}let l=this.currentRenderScale;this.renderView(r,bo,t.drawingBufferWidth*l,t.drawingBufferHeight*l,i,o,null),this.updateProbes(r,i,o,s),this.ui.render(t,this.scene,this.stats)}updateProbes(e,t,r,i){if(Q.reflections<Re.Probes)return;let s=this._gl,o=new Float32Array(24);V.frustumPlanes(S.multiply(S.create(),e.projectionMatrix,e.viewMatrix),o),this._probes.step(this.scene,this._reflectionProbes,i,o,(l,h,c)=>{let d=this.ensureView(A0,h,h);ne.setMainCamera(l);try{this.drawScene(l,d,t,r,{ownShadows:c})}finally{ne.setMainCamera(e)}return d.scene})&&(s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,s.drawingBufferWidth,s.drawingBufferHeight))}adjustResolution(e){let t=this._lastFrame?e-this._lastFrame:0;if(this._lastFrame=e,!this.dynamicResolution){this._dynamicFactor=1,this._frameTimes.length=0;return}if(t>0&&t<250&&this._frameTimes.push(t),e-this._lastAdjust<1e3||this._frameTimes.length<10)return;let r=this._frameTimes.reduce((s,o)=>s+o,0)/this._frameTimes.length;this._frameTimes.length=0,this._lastAdjust=e;let i=1e3/Math.max(1,this.settings.targetFrameRate.value);r>i*1.1?this._dynamicFactor=Math.max(.5,this._dynamicFactor-.1):r<i*.8&&(this._dynamicFactor=Math.min(1,this._dynamicFactor+.05))}textureCameras(e){return this.scene.objects.filter(t=>t instanceof ne&&t!==e&&t.active&&!!t.targetTexture)}renderView(e,t,r,i,s,o,a){let l=this.ensureView(t,r,i,this.antiAliasing===We.Msaa?E0:0),h=l.scene;this.updateMatrices();let c=this.postQuality>ce.Off&&e.postProcessing?_s.lookFor(this.scene,e):null,d=this.drawScene(e,l,s,o,null,c),f=h,m=this.effects.filter(p=>p.enabled);this._underwater.find(this.scene,e)?m.unshift(this._underwater):!a&&this.findSunRays(d.frame,e)&&m.unshift(this._sunRays),m.length&&this.withFullscreenState(()=>{for(let p of m){let g=this.postTarget(l,f===l.post[0]?1:0);p.render({...d,depth:h.depthTexture,source:f,target:g}),f=g}}),this.finish(e,c,l,f,a,o)||this.copyTo(a,f,h)}static clearFor(e,t){let r=e.background;return r?Float32Array.of(Math.pow(r[0],2.2),Math.pow(r[1],2.2),Math.pow(r[2],2.2),r[3]):t}drawScene(e,t,r,i,s=null,o=null){var a,l,h;let c=this._gl,d=n.clearFor(e,r),f=t.scene;s&&this.updateMatrices();let m=Hi.build(this.scene,e,i,!0,!!s);Bt.use(s||Q.reflections<Re.Probes?[]:this._reflectionProbes);let p={gl:c,frame:m,target:f,sceneCopy:t.copy};o&&o.occlusion.intensity>0&&this.postQuality>=ce.Light&&(p.afterSolid=()=>this.shadeCorners(o,e,t));let g=s&&!s.ownShadows?null:this.drawShadows(m,e);for(let b of[m.opaque,m.transparent,m.skybox])this.stats.addEntities(b,s?"reflections":void 0);this._shadowmapPass.bindAtlas(),this.updateFog(m,e),s||this.updateClouds(m,i);let v=this.updateSky(m,d);p.skyLight=v,s||(a=this._shadows2D)===null||a===void 0||a.render(this.scene.objects,m.lights,e),this.ubo.update(e.viewMatrix,e.projectionMatrix),g&&this.lightsUbo.update(m.lights,g.slotOf,v),f.bind(),f.clear(d),c.enable(c.DEPTH_TEST),c.depthFunc(c.LESS);let _=s?(h=(l=m.skybox[0])===null||l===void 0?void 0:l.getBehaviour(oe))===null||h===void 0?void 0:h.shader:null;_ instanceof pe&&(_.withoutSunDisc=!0);try{Wt.during(()=>this._geometryPass.execute(this.scene,p))}finally{_ instanceof pe&&(_.withoutSunDisc=!1)}if(!s)for(let b of this._passes)b.execute(this.scene,p);return f.resolve(),p}updateMatrices(){for(let e of this.scene.objects)e.transform.parent||e.transform.updateMatrices()}shadeCorners(e,t,r){this.withFullscreenState(()=>{var i;return(i=this._occlusion)===null||i===void 0?void 0:i.render(r.scene,e.occlusion,t,this.scene.sceneFog,r.effects,this.postQuality)})}get postQuality(){return Q.pick(this.settings.postEffects,"postEffects")}get antiAliasing(){return Q.pick(this.settings.antiAliasing,"antiAliasing")}drawShadows(e,t){var r;let i=Ur.plan(e.lights,t.transform.worldPosition,{directionalDistance:Q.scale(this.settings.shadowDistance.value,"shadowDistance"),atlasSize:Q.pick(this.settings.shadowMapSize,"shadowMapSize"),budget:{spot:Q.pick(this.settings.maxSpotShadows.value,"maxSpotShadows"),point:Q.pick(this.settings.maxPointShadows.value,"maxPointShadows")}}),s=this._shadowmapPass.enabled?i.views:[],o=this.scene.spatialIndex;o.enabled&&(e.shadowCasters=Tn.among(o.queryLights(s)));let a=Tn.reaching(e.shadowCasters,s,t.transform.worldPosition);for(let c of new Set([...e.opaque,...e.transparent,...a]))(r=c.getBehaviour(be))===null||r===void 0||r.beforeRender();let{draws:l,triangles:h}=this._shadowmapPass.stats;return this._shadowmapPass.render(i,a),this.stats.add("shadows",this._shadowmapPass.stats.draws-l,this._shadowmapPass.stats.triangles-h),i}resize(e,t){var r;let i=this.currentRenderScale;e=Math.max(1,Math.floor(e*i)),t=Math.max(1,Math.floor(t*i));let s=this._views.get(bo);s?.scene.resize(e,t);for(let o of(r=s?.post)!==null&&r!==void 0?r:[])o.resize(e,t);for(let o of this._passes)o.resize(e,t)}destroy(){var e,t,r,i,s,o,a;this.disposeTargets(),this._sky.dispose(),this._probes.dispose(),(e=this._copy)===null||e===void 0||e.dispose(),(t=this._final)===null||t===void 0||t.dispose(),(r=this._occlusion)===null||r===void 0||r.dispose(),(i=this.ubo)===null||i===void 0||i.dispose(),(s=this.lightsUbo)===null||s===void 0||s.dispose();for(let l of this.effects)l.dispose();this._underwater.dispose(),this._sunRays.dispose(),(o=this._shadowmapPass)===null||o===void 0||o.dispose(),(a=this._shadows2D)===null||a===void 0||a.destroy();for(let l of this._passes)l.cleanup();this._copy=null}finish(e,t,r,i,s,o){let a=this._gl,l=this.postQuality,h=this.antiAliasing;if(!this._final||!t&&h!==We.Fxaa)return!1;let{toneMapping:c,exposure:d,saturation:f,contrast:m}=this.settings;return this.withFullscreenState(()=>{var p;return this._final.render({color:i,camera:e,depth:r.scene.depthTexture,look:t,quality:l,antiAliasing:h,time:o,targets:r.effects,tone:{toneMapping:c,exposure:d.value,saturation:f.value,contrast:m.value},stretch:((p=s?.width)!==null&&p!==void 0?p:a.drawingBufferWidth)/i.width,bindOutput:u(()=>this.bindOutput(s),"bindOutput")})}),!0}bindOutput(e){let t=this._gl;if(e)return e.bind();t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight)}copyTo(e,t,r){let i=this._gl;this.bindOutput(e),this.withFullscreenState(()=>{i.enable(i.DEPTH_TEST),i.depthFunc(i.ALWAYS),i.depthMask(!0);let s=this._copy;s.use(),s.bindTexture("u_color",t.colorTexture,0),s.bindTexture("u_depth",r.depthTexture,1),i.uniform1i(s.uniform("u_toneMapping"),this.settings.toneMapping),i.uniform1f(s.uniform("u_exposure"),this.settings.exposure.value),i.uniform1f(s.uniform("u_saturation"),this.settings.saturation.value),i.uniform1f(s.uniform("u_contrast"),this.settings.contrast.value),s.draw(),i.depthFunc(i.LESS)})}withFullscreenState(e){let t=this._gl,r=t.isEnabled(t.BLEND),i=t.isEnabled(t.CULL_FACE),s=t.isEnabled(t.DEPTH_TEST);t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),e(),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),r&&t.enable(t.BLEND),i&&t.enable(t.CULL_FACE),s?t.enable(t.DEPTH_TEST):t.disable(t.DEPTH_TEST)}colorFormat(){return this.settings.hdr&&K.supportsFloatColor(this._gl)?"rgba16f":"rgba8"}ensureView(e,t,r,i=0){let s=this._views.get(e),o=this.colorFormat(),a=K.samplesFor(this._gl,o,i);return s&&(s.scene.color!==o||s.scene.samples!==a)&&(this.disposeView(s),s=void 0),s||(s={scene:new K(this._gl,t,r,{color:o,depth:"texture",samples:a}),post:[],copy:new Oi(this._gl),effects:new ps(this._gl)},this._views.set(e,s)),s.scene.resize(t,r),s}updateFog(e,t){var r,i;let{sceneFog:s}=this.scene,o=(r=e.skybox[0])===null||r===void 0?void 0:r.getBehaviour(oe),a=o instanceof _t?o:null,l=(i=a?.bindFogSky())!==null&&i!==void 0?i:null;Xt.set(s,s.enabled&&s.colorFromSky?l:null),Hr.set(s,l&&a.drawCloudShadow(t.transform.worldPosition))}findSunRays(e,t){var r,i;let s=(i=(r=e.skybox[0])===null||r===void 0?void 0:r.getBehaviour(oe))===null||i===void 0?void 0:i.shader;return this._sunRays.find(s instanceof pe?s.sunRays:null,t)}updateClouds(e,t){var r,i;let s=(r=e.skybox[0])===null||r===void 0?void 0:r.getBehaviour(oe),o=(i=ne.mainCamera)===null||i===void 0?void 0:i.transform.worldPosition;o&&s instanceof _t&&s.drawCloudVolume(o,t)}updateSky(e,t){var r,i;let s=(i=(r=e.skybox[0])===null||r===void 0?void 0:r.getBehaviour(oe))!==null&&i!==void 0?i:void 0,o=s instanceof _t&&s.lightsScene?s:null;if(!o&&!e.reflectsSky)return null;let a=this._sky.update(s,t,performance.now());this.stats.add("reflections",a,a);let l=o&&this._sky.light;return l?l.map(h=>h*o.lightIntensity.value):null}postTarget(e,t){let r=e.scene,i=e.post[t];return(!i||i.color!==r.color)&&(i?.dispose(),i=e.post[t]=new K(this._gl,r.width,r.height,{color:r.color,depth:null})),i.resize(r.width,r.height),i}disposeView(e){e.scene.dispose(),e.copy.dispose(),e.effects.dispose();for(let t of e.post)t.dispose()}disposeTargets(){for(let e of this._views.values())this.disposeView(e);this._views.clear()}applySettings(){this._shadowmapPass&&(this._shadowmapPass.enabled=Q.pick(this.settings.shadowsEnabled,"shadows"),this._shadowmapPass.filter=Q.pick(this.settings.shadowFilter,"shadowFilter"),this._shadowmapPass.cacheViews=this.settings.cacheShadows,this._retro.enabled=this.settings.retroEffect)}fromJson(e){super.fromJson(e),e.settings&&this.settings.fromJson(e.settings),this.applySettings()}toJsonObject(){return{...this.getBaseJsonInfo(),settings:this.settings.toJsonObject()}}};nr.addDependency("RenderPipeline",ur.instanciate,{name:"RenderPipeline",type:ni.RenderBehaviour,path:"Renderers/RenderPipeline",description:"Forward render pipeline: shadow map, scene into an off-screen target, copy to the canvas."});var S0={renderScale:[.1,4],shadowDistance:[.1,4],terrainLodBias:[.1,4],grassRadius:[.1,4],grassDensity:[0,4],treeDensity:[0,4],particleDensity:[0,4],maxSpotShadows:[0,ve.spot],maxPointShadows:[0,ve.point],terrainDetailDistance:[20,1e3]},M0={shadowMapSize:[Ve.Small,Ve.Medium,Ve.Large],reflections:[Re.Sky,Re.Probes,Re.Screen,Re.Fine],clouds:[Ce.Flat,Ce.Volume,Ce.Fine],postEffects:[ce.Off,ce.Essential,ce.Light,ce.Full],antiAliasing:[We.None,We.Fxaa,We.Msaa],shadowFilter:[Me.Hard,Me.Soft,Me.Softer]},R0=["dynamicResolution","shadows","triplanar","parallax","treeShadows","softParticles"],Fn=class n{static{u(this,"QualityProfiles")}static load(e){n.set=n.read(e),n.active=null}static get names(){return n.set.profiles.map(e=>e.name)}static get current(){return n.active}static use(e){let t=n.set.profiles.find(r=>r.name===e);return e!==null&&!t?!1:(Q.host={...t?.overrides},n.active=e,!0)}static suggested(e){return On.suggestedQuality(e)===Fe.Low?n.set.mobile:n.set.desktop}static read(e){let t=e&&typeof e=="object"?e:{},r=[];for(let s of Array.isArray(t.profiles)?t.profiles:[]){let o=typeof s?.name=="string"?s.name.trim():"";o&&!r.some(a=>a.name===o)&&r.push({name:o,overrides:n.readOverrides(s.overrides)})}let i=u(s=>{var o,a;return(a=(o=r.find(l=>l.name===s))===null||o===void 0?void 0:o.name)!==null&&a!==void 0?a:null},"known");return{profiles:r,desktop:i(t.desktop),mobile:i(t.mobile)}}static readOverrides(e){let t=e&&typeof e=="object"?e:{},r={};for(let[i,s]of Object.entries(t)){let o=S0[i],a=M0[i];o&&typeof s=="number"&&Number.isFinite(s)?r[i]=Math.min(o[1],Math.max(o[0],s)):(a&&a.includes(s)||R0.includes(i)&&typeof s=="boolean")&&(r[i]=s)}return r}};Fn.set=Fn.read(null);Fn.active=null;var Zl=class{static{u(this,"DrawTools")}constructor(e){this.gl=e,this.buffer=null}point(e,t,r=10){this.draw(e,this.gl.POINTS,[t[0],t[1],t[2]],r)}line(e,t,r){this.draw(e,this.gl.LINES,[t[0],t[1],t[2],r[0],r[1],r[2]])}destroy(){this.buffer&&this.gl.deleteBuffer(this.buffer),this.buffer=null}draw(e,t,r,i){var s;let o=this.gl,a=e.beginDraw();if(!a)return;i!==void 0&&a.setFloat("u_pointSize",i),o.bindVertexArray(null),(s=this.buffer)!==null&&s!==void 0||(this.buffer=o.createBuffer()),o.bindBuffer(o.ARRAY_BUFFER,this.buffer),o.bufferData(o.ARRAY_BUFFER,new Float32Array(r),o.DYNAMIC_DRAW);let l=Pe.of(o,a.shaderProgram).attribute(M.A_POSITION);l>=0&&(o.enableVertexAttribArray(l),o.vertexAttribPointer(l,3,o.FLOAT,!1,0,0),o.drawArrays(t,0,r.length/3),o.disableVertexAttribArray(l)),o.bindBuffer(o.ARRAY_BUFFER,null),a.release()}};var eh=class{static{u(this,"OffscreenPass")}constructor(e){this.gl=e,this.frame=null,this.depth=null,this.size=[0,0]}begin(e,t,r,i=[0,0,0,0]){var s;let o=this.gl;(s=this.frame)!==null&&s!==void 0||(this.frame=o.createFramebuffer()),o.bindFramebuffer(o.FRAMEBUFFER,this.frame),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),this.fitDepth(t,r);let a=o.checkFramebufferStatus(o.FRAMEBUFFER);a!==o.FRAMEBUFFER_COMPLETE&&console.error("Framebuffer not complete!",a),o.viewport(0,0,t,r),o.clearColor(...i),o.depthMask(!0),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT)}end(){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,lt.rendererWidth,lt.rendererHeight)}destroy(){this.frame&&this.gl.deleteFramebuffer(this.frame),this.depth&&this.gl.deleteRenderbuffer(this.depth),this.frame=this.depth=null,this.size=[0,0]}fitDepth(e,t){var r;if(this.depth&&this.size[0]===e&&this.size[1]===t)return;let i=this.gl;(r=this.depth)!==null&&r!==void 0||(this.depth=i.createRenderbuffer()),this.size=[e,t],i.bindRenderbuffer(i.RENDERBUFFER,this.depth),i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_COMPONENT16,e,t),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,this.depth)}};var st=class{static{u(this,"ResourceCache")}constructor(e){this.options=e,this.entries=new Map}async acquire(e){let t=this.entries.get(e);t||(t=this.startLoad(e)),t.refs++;try{let r=await t.promise;return this.createHandle(e,t,r)}catch(r){throw t.refs--,r}}peek(e){let t=this.entries.get(e);return t?.loaded?t.value:void 0}has(e){return this.entries.has(e)}remove(e,t){let r=this.entries.get(e);return!r||t!==void 0&&r.value!==t?!1:(this.entries.delete(e),!0)}trim(){let e=0;for(let[t,r]of this.entries)r.loaded&&r.refs===0&&(this.entries.delete(t),this.disposeValue(r.value),e++);return e}clear(){let e=[...this.entries.values()];this.entries.clear();for(let t of e)t.loaded&&this.disposeValue(t.value)}stats(){let e=0,t=0,r=0;for(let i of this.entries.values())i.loaded?i.refs===0&&t++:e++,r+=i.refs;return{entries:this.entries.size-e,loading:e,unused:t,references:r}}startLoad(e){let t={refs:0,loaded:!1,promise:void 0};return t.promise=xe.track(this.options.load(e)).then(r=>(this.entries.get(e)===t?(t.value=r,t.loaded=!0):this.disposeValue(r),r),r=>{throw this.entries.get(e)===t&&this.entries.delete(e),r}),this.entries.set(e,t),t}createHandle(e,t,r){let i=!1;return{key:e,value:r,release:u(()=>{i||(i=!0,this.entries.get(e)===t&&t.refs>0&&t.refs--)},"release")}}disposeValue(e){var t,r;try{(r=(t=this.options).dispose)===null||r===void 0||r.call(t,e)}catch(i){console.error("[ResourceCache] dispose failed",i)}}};var Sr=class{static{u(this,"DefaultResourceLoader")}constructor(e){this.resolve=e}async loadText(e){let t=await fetch(await this.resolve(e));if(!t.ok)throw new Error(`Failed to load ${e} (HTTP ${t.status})`);return t.text()}async loadBinary(e){let t=await fetch(await this.resolve(e));if(!t.ok)throw new Error(`Failed to load ${e} (HTTP ${t.status})`);return t.arrayBuffer()}async loadImage(e){let t=await this.resolve(e);return new Promise((r,i)=>{let s=new Image;s.onload=()=>r(s),s.onerror=()=>i(new Error(`Failed to load image: ${e}`)),s.src=t})}};var th=class{static{u(this,"SeededRandom")}static create(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}};var rh=36/4,nh=144,Eo=class n{static{u(this,"QuadRenderer")}constructor(e){this.gl=e,this.buffer=null,this.vao=null,this.sent=-1,this.capacity=0}draw(e,t,r=null){var i;if(!e.count)return 0;let s=this.gl,o=n.program(s,!!r);this.upload(e),s.useProgram(o.program),s.uniformMatrix4fv(o.uniform("u_matrix"),!1,t),s.uniform1i(o.uniform("u_atlas"),0),s.uniform1i(o.uniform("u_image"),1),r&&n.setWorld(s,o,r),s.disable(s.CULL_FACE),r?(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL)):s.disable(s.DEPTH_TEST),s.depthMask(!1),s.enable(s.BLEND),s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,Kt.shared.texture(s)),s.activeTexture(s.TEXTURE1),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer);for(let a of e.runs){s.bindTexture(s.TEXTURE_2D,(i=a.texture)!==null&&i!==void 0?i:vt.get(s,"white"));for(let l=0;l<rh;l++)s.vertexAttribPointer(l,4,s.FLOAT,!1,nh,a.first*nh+l*16);s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,a.count)}return s.bindVertexArray(null),s.bindBuffer(s.ARRAY_BUFFER,null),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,null),s.depthMask(!0),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),e.runs.length}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao),this.buffer=this.vao=null,this.sent=-1,this.capacity=0}upload(e){let t=this.gl;if(!this.vao){this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao);for(let r=0;r<rh;r++)t.enableVertexAttribArray(r),t.vertexAttribDivisor(r,1);t.bindVertexArray(null)}this.sent!==e.version&&(this.sent=e.version,t.bindBuffer(t.ARRAY_BUFFER,this.buffer),this.capacity<e.data.byteLength&&(this.capacity=e.data.byteLength,t.bufferData(t.ARRAY_BUFFER,this.capacity,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,e.data,0,e.count*36))}static setWorld(e,t,r){var i,s,o;let{fog:a}=r,l=!!a?.enabled;if(e.uniformMatrix4fv(t.uniform("u_model"),!1,r.model),e.uniform3f(t.uniform("u_eye"),r.eye[0],r.eye[1],r.eye[2]),e.uniform1i(t.uniform("u_fog"),l?1:0),e.uniform1i(t.uniform("u_fogSky"),pr.common),!l)return;let h=Xt.of(a);e.uniform4f(t.uniform("u_fogSun"),(i=h?.sun[0])!==null&&i!==void 0?i:0,(s=h?.sun[1])!==null&&s!==void 0?s:1,(o=h?.sun[2])!==null&&o!==void 0?o:0,h?1:0),h&&(e.uniform3fv(t.uniform("u_fogAirTint"),h.tint),e.uniform3fv(t.uniform("u_fogNight"),h.night)),e.uniform3fv(t.uniform("u_FogColor"),a.color.toVec3()),e.uniform1f(t.uniform("u_FogDensity"),a.density),e.uniform1i(t.uniform("u_fogType"),a.fogType),e.uniform1f(t.uniform("u_FogHeightFalloff"),a.heightFalloff),e.uniform1f(t.uniform("u_FogBaseHeight"),a.baseHeight)}static program(e,t){let r=n.programs.get(e);r||n.programs.set(e,r=new Map);let i=t?"world":"screen",s=r.get(i);if(!s){let o=u(h=>{let c=fi(Ne[h]);return t?c.replace(/^(#version[^\n]*\n)/,`$1#define WORLD
`):c},"source"),a=G.link(e,o(C.vertex.quad),o(C.frag.quad)),l=new Map;s={program:a,uniform:u(h=>(l.has(h)||l.set(h,e.getUniformLocation(a,h)),l.get(h)),"uniform")},r.set(i,s)}return s}};Eo.programs=new WeakMap;var C0=12,ih=class n{static{u(this,"QuadTree")}constructor(e,t=4){this.leafSize=t,this.root=null,e.length&&(this.root=this.build([...e],0))}get box(){var e,t;return(t=(e=this.root)===null||e===void 0?void 0:e.box)!==null&&t!==void 0?t:null}query(e,t){this.root&&e.length&&this.walk(this.root,e,t)}walk(e,t,r){let i=n.partly(e.box,t);if(i===!0)return n.all(e,r);if(i.length){for(let s of e.items){let o=n.partly(s.box,i);(o===!0||o.length)&&r(s)}for(let s of e.children)this.walk(s,i,r)}}static partly(e,t){let r=[];for(let i of t){let s=Ut.contained(i,e);if(s===rt.Inside)return!0;s===rt.Partly&&r.push(i)}return r}static all(e,t){e.items.forEach(t);for(let r of e.children)n.all(r,t)}build(e,t){let r=Ut.empty();for(let l of e)Ut.include(r,l.box);if(e.length<=this.leafSize||t>=C0)return{box:r,items:e,children:[]};let i=(r[0]+r[3])/2,s=(r[2]+r[5])/2,o=[[],[],[],[]];for(let l of e){let h=l.box;o[((h[0]+h[3])/2<i?0:1)+((h[2]+h[5])/2<s?0:2)].push(l)}let a=o.filter(l=>l.length);return a.length===1?{box:r,items:e,children:[]}:{box:r,items:[],children:a.map(l=>this.build(l,t+1))}}};var Ao,So=Symbol;(Ao=So.metadata)!==null&&Ao!==void 0||(So.metadata=Symbol.for("Symbol.metadata"));var sh=So.metadata,tn=Symbol.for("omega.inspector"),kn=u((n,e)=>Object.prototype.hasOwnProperty.call(n,e),"own");function Mo(n){if(!n)throw new Error("Inspector attributes need decorator metadata: import omega-game-engine before defining the class.");let e=n;return kn(e,tn)||(e[tn]={fields:{}}),e[tn]}u(Mo,"inspectorRecord");function oh(n,e,t){if(typeof e!="string")return;let r=Mo(n).fields;r[e]={...r[e],...t}}u(oh,"writeField");function ah(n){if(!kn(n,sh))return;let e=n[sh];return e&&kn(e,tn)?e[tn]:void 0}u(ah,"ownInspectorRecord");function Dt(n,e){if(n.kind!=="field")throw new Error(`Inspector attributes go on fields, not on a ${n.kind}.`);n.static||n.private||oh(n.metadata,n.name,e)}u(Dt,"onField");var Bn=u(n=>(e,t)=>Dt(t,n),"fieldAttribute"),xs=u(n=>(e,t)=>Dt(t,n),"numberAttribute");function JI(n){return Bn({header:n})}u(JI,"header");function qI(n){return Bn({space:n??!0})}u(qI,"space");function KI(n){return Bn({label:n})}u(KI,"label");function jI(n){return Bn({tooltip:n})}u(jI,"tooltip");function $I(n){return(e,t)=>{t.kind==="class"?Mo(t.metadata).description=n:Dt(t,{description:n})}}u($I,"description");function QI(n,e){Dt(e,{hidden:!0})}u(QI,"hidden");function ZI(n,e){Dt(e,{readOnly:!0})}u(ZI,"readOnly");function eD(n,e,t){return xs({range:t===void 0?{min:n,max:e}:{min:n,max:e,step:t}})}u(eD,"range");function tD(n){return xs({min:n})}u(tD,"min");function rD(n){return xs({max:n})}u(rD,"max");function nD(n){return xs({unit:n})}u(nD,"unit");function iD(n){return(e,t)=>Dt(t,{enum:n})}u(iD,"enumOf");function sD(n){return Bn({order:n})}u(sD,"order");function oD(n,e){Dt(e,{reference:{kind:"prefab"}})}u(oD,"prefab");function aD(n,e){if(e)return Dt(e,{reference:{kind:"entity"}});let t=typeof n=="string"?n:L0(n);return(r,i)=>Dt(i,{reference:{kind:"entity",behaviour:t}})}u(aD,"entity");function L0(n){var e;return((e=n.metadata)===null||e===void 0?void 0:e.name)||n.name}u(L0,"classNameOf");function I0(n){let e=[];for(let t=n;t&&t!==Function.prototype;t=Object.getPrototypeOf(t))e.unshift(t);return e}u(I0,"lineage");function lh(n,e){var t;e.namespace!==void 0&&(n.namespace=e.namespace),e.description!==void 0&&(n.description=e.description);for(let[r,i]of Object.entries((t=e.fields)!==null&&t!==void 0?t:{}))i&&(n.fields[r]={...n.fields[r],...i})}u(lh,"merge");function D0(n){let e={fields:{}};if(!n)return e;let t=typeof n=="function"?n:n.constructor;if(typeof t!="function")return e;for(let r of I0(t)){let i=ah(r);if(i&&lh(e,i),kn(r,"inspector")){let s=r.inspector;s&&typeof s=="object"&&lh(e,s)}}return e}u(D0,"getInspectorSpec");function uD(n){let e=D0(n);return e.description!==void 0||Object.keys(e.fields).length>0}u(uD,"hasInspectorSpec");var re;(function(n){n[n.TEXTURE_2D=WebGL2RenderingContext.TEXTURE_2D]="TEXTURE_2D"})(re||(re={}));var he;(function(n){n[n.NEAREST=WebGL2RenderingContext.NEAREST]="NEAREST",n[n.LINEAR=WebGL2RenderingContext.LINEAR]="LINEAR",n[n.NEAREST_MIPMAP_NEAREST=WebGL2RenderingContext.NEAREST_MIPMAP_NEAREST]="NEAREST_MIPMAP_NEAREST",n[n.LINEAR_MIPMAP_NEAREST=WebGL2RenderingContext.LINEAR_MIPMAP_NEAREST]="LINEAR_MIPMAP_NEAREST",n[n.NEAREST_MIPMAP_LINEAR=WebGL2RenderingContext.NEAREST_MIPMAP_LINEAR]="NEAREST_MIPMAP_LINEAR",n[n.LINEAR_MIPMAP_LINEAR=WebGL2RenderingContext.LINEAR_MIPMAP_LINEAR]="LINEAR_MIPMAP_LINEAR"})(he||(he={}));var $e;(function(n){n[n.REPEAT=WebGL2RenderingContext.REPEAT]="REPEAT",n[n.MIRRORED_REPEAT=WebGL2RenderingContext.MIRRORED_REPEAT]="MIRRORED_REPEAT",n[n.CLAMP_TO_EDGE=WebGL2RenderingContext.CLAMP_TO_EDGE]="CLAMP_TO_EDGE"})($e||($e={}));var Le;(function(n){n[n.MIN_FILTER=WebGL2RenderingContext.TEXTURE_MIN_FILTER]="MIN_FILTER",n[n.MAG_FILTER=WebGL2RenderingContext.TEXTURE_MAG_FILTER]="MAG_FILTER",n[n.WRAP_S=WebGL2RenderingContext.TEXTURE_WRAP_S]="WRAP_S",n[n.WRAP_T=WebGL2RenderingContext.TEXTURE_WRAP_T]="WRAP_T"})(Le||(Le={}));var Je=class n extends H{static{u(this,"Texture")}get picture(){return this.image}constructor(e,t){super("Texture"),this.gl=e,this.textureUri=t,this.image=null,this._glTexture=null,this.isLoaded=!1,this.isLoading=!1,this.minFilter=he.LINEAR_MIPMAP_LINEAR,this.magFilter=he.LINEAR,this.wrapS=$e.MIRRORED_REPEAT,this.wrapT=$e.MIRRORED_REPEAT,this._isBound=!1,this._width=0,this._height=0,this._loadPromise=null}setGL(e){this.gl=e}static createDepthTexture(e,t,r){let i=e.createTexture();if(!i)return console.error("Failed to create WebGL depth texture."),new n(e);e.bindTexture(re.TEXTURE_2D,i),e.texImage2D(re.TEXTURE_2D,0,e.DEPTH_COMPONENT32F,t,r,0,e.DEPTH_COMPONENT,e.FLOAT,null),e.texParameteri(re.TEXTURE_2D,Le.MIN_FILTER,he.NEAREST),e.texParameteri(re.TEXTURE_2D,Le.MAG_FILTER,he.NEAREST),e.texParameteri(re.TEXTURE_2D,Le.WRAP_S,$e.CLAMP_TO_EDGE),e.texParameteri(re.TEXTURE_2D,Le.WRAP_T,$e.CLAMP_TO_EDGE),e.bindTexture(re.TEXTURE_2D,null);let s=new n(e);return s._glTexture=i,s.isLoaded=!0,s._width=t,s._height=r,s}static create(e,t,r,i=null){let s=e.createTexture();if(!s)return console.error("Failed to create WebGL texture."),new n(e);e.bindTexture(re.TEXTURE_2D,s),i===null?(e.texImage2D(re.TEXTURE_2D,0,e.RGBA8,t,r,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(re.TEXTURE_2D,Le.MIN_FILTER,he.NEAREST),e.texParameteri(re.TEXTURE_2D,Le.MAG_FILTER,he.NEAREST)):(e.texImage2D(re.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,i),e.texParameteri(re.TEXTURE_2D,Le.MIN_FILTER,he.LINEAR_MIPMAP_LINEAR),e.texParameteri(re.TEXTURE_2D,Le.MAG_FILTER,he.LINEAR),e.generateMipmap(re.TEXTURE_2D)),e.texParameteri(re.TEXTURE_2D,Le.WRAP_S,$e.CLAMP_TO_EDGE),e.texParameteri(re.TEXTURE_2D,Le.WRAP_T,$e.CLAMP_TO_EDGE),e.bindTexture(re.TEXTURE_2D,null);let o=new n(e);return o._glTexture=s,o.isLoaded=!0,o._width=t,o._height=r,o}load(){var e;if(this._loadPromise)return this._loadPromise;if(this.isLoaded)return Promise.resolve();if(!this.gl)return Promise.reject(new Error("WebGL context not available."));if(!this.textureUri)return Promise.reject(new Error("Failed to load image. Please provide a texture URL!"));let t=this.textureUri,r=(e=this.loader)!==null&&e!==void 0?e:B.defaultLoader;return this.isLoading=!0,this._loadPromise=r.loadImage(t).then(i=>{if(this.isLoading=!1,!this.gl)throw new Error("WebGL context is null after loading.");this.image=i,this.isLoaded=!0,this._width=i.width,this._height=i.height,this.createGLTexture(this.gl)},i=>{throw this.isLoading=!1,this.isLoaded=!1,this.image=null,this._loadPromise=null,new Error(`Failed to load image: ${t}. Error: ${i}`)}),this._loadPromise}createGLTexture(e){if(!this.isLoaded||!this.image){console.warn("Image not loaded or image data is missing. Cannot create WebGL texture.");return}this._glTexture=e.createTexture(),this.bind(),e.texImage2D(re.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,this.image),this.setTextureParameters(),this.unBind()}rebuild(){if(!this.gl||!this.isLoaded||!this.image){console.warn("Cannot rebuild texture. Either WebGL context, image, or loading status is invalid.");return}this.bind(),this.gl.texImage2D(re.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,this.image),this.setTextureParameters(),this.unBind()}setTextureParameters(){this.gl&&(this.bind(),this.gl.texParameteri(re.TEXTURE_2D,Le.MIN_FILTER,this.minFilter),this.gl.texParameteri(re.TEXTURE_2D,Le.MAG_FILTER,this.magFilter),this.gl.texParameteri(re.TEXTURE_2D,Le.WRAP_S,this.wrapS),this.gl.texParameteri(re.TEXTURE_2D,Le.WRAP_T,this.wrapT),this.gl.generateMipmap(re.TEXTURE_2D),this.unBind())}setMinFilter(e){this.minFilter=e,this.setTextureParameters()}setMagFilter(e){this.magFilter=e,this.setTextureParameters()}setWrapS(e){this.wrapS=e,this.setTextureParameters()}setWrapT(e){this.wrapT=e,this.setTextureParameters()}setPixels(e,t,r,i,s){if(!this.gl||!this._glTexture){console.warn("Cannot set pixels. WebGL context or texture is not available.");return}this.bind(),s instanceof HTMLImageElement||s instanceof HTMLCanvasElement||s instanceof HTMLVideoElement?this.gl.texSubImage2D(this.gl.TEXTURE_2D,0,e,t,this.gl.RGBA,this.gl.UNSIGNED_BYTE,s):this.gl.texSubImage2D(this.gl.TEXTURE_2D,0,e,t,r,i,this.gl.RGBA,this.gl.UNSIGNED_BYTE,s),this.unBind()}getPixels(e,t){if(!this.gl||!this._glTexture)return console.warn("Cannot get pixels. WebGL context or texture is not available."),null;let r=this.gl.createFramebuffer();this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,r),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,re.TEXTURE_2D,this._glTexture,0);let i=new Uint8Array(e*t*4);return this.gl.readPixels(0,0,e,t,this.gl.RGBA,this.gl.UNSIGNED_BYTE,i),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.deleteFramebuffer(r),i}bind(){this.gl&&(this.gl.bindTexture(re.TEXTURE_2D,this._glTexture),this._isBound=!0)}unBind(){!this.gl||!this._isBound||(this.gl.bindTexture(re.TEXTURE_2D,null),this._isBound=!1)}get glTexture(){return this._glTexture}get isImageLoaded(){return this.isLoaded}get width(){return this._width}get height(){return this._height}destroy(){if(this.gl&&this._glTexture){let e=this._glTexture;this._glTexture=null,this.gl.deleteTexture(e),B.forgetTexture(this)}this.image=null,this.isLoaded=!1}toJsonObject(){return{...super.toJsonObject(),url:this.textureUri,minFilter:this.minFilter,magFilter:this.magFilter,wrapS:this.wrapS,wrapT:this.wrapT}}fromJson(e){super.fromJson(e),this.textureUri=e.url,e.minFilter&&(this.minFilter=e.minFilter),e.magFilter&&(this.magFilter=e.magFilter),e.wrapS&&(this.wrapS=e.wrapS),e.wrapT&&(this.wrapT=e.wrapT),this.isImageLoaded&&this.setTextureParameters()}};var Ot=class n extends Je{static{u(this,"CubemapTexture")}constructor(e,t){super(e),this.gl=e,this.textureUris=t,this._className="CubemapTexture",this.isWhiteCubemap=!1,this.imagesData=[],this.loadedImages=[null,null,null,null,null,null]}static createWhiteCubemap(e){let t=new n(e);return t.isWhiteCubemap=!0,t.generateWhiteCubemap(e),t.isLoaded=!0,t}generateWhiteCubemap(e){if(this._glTexture=e.createTexture(),!this._glTexture){console.error("Failed to create WebGL texture for white cubemap.");return}e.bindTexture(e.TEXTURE_CUBE_MAP,this._glTexture);let t=new Uint8Array([255,255,255,255]),r=[e.TEXTURE_CUBE_MAP_POSITIVE_X,e.TEXTURE_CUBE_MAP_NEGATIVE_X,e.TEXTURE_CUBE_MAP_POSITIVE_Y,e.TEXTURE_CUBE_MAP_NEGATIVE_Y,e.TEXTURE_CUBE_MAP_POSITIVE_Z,e.TEXTURE_CUBE_MAP_NEGATIVE_Z];for(let i of r)e.texImage2D(i,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,t);this.minFilter=e.NEAREST,this.magFilter=e.NEAREST,this.wrapS=e.CLAMP_TO_EDGE,this.wrapT=e.CLAMP_TO_EDGE,e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,this.minFilter),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,this.magFilter),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,this.wrapS),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,this.wrapT),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_R,this.wrapT),e.bindTexture(e.TEXTURE_CUBE_MAP,null),this._width=1,this._height=1}async load(){if(!(this.isLoading||this.isImageLoaded))return this.isLoading=!0,new Promise((e,t)=>{if(this.isWhiteCubemap){this.gl?(this.generateWhiteCubemap(this.gl),this.isLoaded=!0,this.isLoading=!1,e()):t(new Error("GL context missing for white cubemap."));return}if(!this.textureUris||this.textureUris.length!==6){t(new Error("Cubemap requires exactly six texture URIs."));return}for(let r=0;r<this.textureUris.length;r++){this.loadedImages[r]=null;let i=new Image;i.onload=()=>{this.setLoadedImage(r,!0),this.allImagesFetchedAndLoaded()&&e()},i.onerror=s=>{this.setLoadedImage(r,!1),t(new Error(`Failed to load image: ${this.textureUris[r]}. Error: ${s}`))},B.resolveUri(this.textureUris[r]).then(s=>{i.src=s},s=>t(new Error(`Failed to resolve ${this.textureUris[r]}: ${s}`))),this.imagesData[r]=i}})}allImagesFetchedAndLoaded(){var e;return this.loadedImages.filter(t=>t===!0).length===((e=this.textureUris)===null||e===void 0?void 0:e.length)}allImagesFetched(){return this.loadedImages.filter(e=>e==null).length===0}setLoadedImage(e,t){this.loadedImages[e]=t,this.allImagesFetchedAndLoaded()&&!this.isImageLoaded&&this.gl?(this.createGLTexture(this.gl),this.isLoaded=!0,this.isLoading=!1):this.allImagesFetched()&&!this.allImagesFetchedAndLoaded()&&console.error("Was not possible to get all images!")}bind(){this.gl&&this.gl.bindTexture(this.gl.TEXTURE_CUBE_MAP,this._glTexture)}createGLTexture(e){if(this._glTexture=e.createTexture(),!this._glTexture){console.error("Failed to create WebGL texture for cubemap.");return}this.bind(),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,this.minFilter),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,this.magFilter),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,this.wrapS),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,this.wrapT),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_R,this.wrapT);let t=[{target:e.TEXTURE_CUBE_MAP_POSITIVE_X,image:this.imagesData[0]},{target:e.TEXTURE_CUBE_MAP_NEGATIVE_X,image:this.imagesData[1]},{target:e.TEXTURE_CUBE_MAP_POSITIVE_Y,image:this.imagesData[2]},{target:e.TEXTURE_CUBE_MAP_NEGATIVE_Y,image:this.imagesData[3]},{target:e.TEXTURE_CUBE_MAP_POSITIVE_Z,image:this.imagesData[4]},{target:e.TEXTURE_CUBE_MAP_NEGATIVE_Z,image:this.imagesData[5]}],r=0,i=e.RGBA,s=e.RGBA,o=e.UNSIGNED_BYTE;t.forEach(a=>{e.texImage2D(a.target,r,i,s,o,a.image)}),e.generateMipmap(e.TEXTURE_CUBE_MAP),this.unBind()}setTextureUris(e){e?.length!==6&&console.error(`Incorrect number of uris: 6 were expected but ${e.length} were given!`),this.textureUris=e}toJsonObject(){return{...super.toJsonObject(),uris:this.textureUris,isWhiteCubemap:this.isWhiteCubemap}}fromJson(e){var t;super.fromJson(e),this.textureUris=e.uris,this.isWhiteCubemap=(t=e.isWhiteCubemap)!==null&&t!==void 0?t:!1,this.isLoaded=!1,this.isLoading=!1,this.loadedImages=[null,null,null,null,null,null],this.imagesData=[]}};var P0=2048,ws=class n extends Ot{static{u(this,"FileCubemap")}constructor(e,t,r){super(e),this.fileUri=t,this.files=r,this._className="FileCubemap",this.asked=0}get size(){return this._width}async load(){let e=this.gl,t=++this.asked,r=Jt.read(await this.files.loadText(this.fileUri)),i=await Promise.all(xn.map(async a=>{let l=r[a.id];return l?this.files.loadImage(l).catch(h=>(console.error(`[FileCubemap] ${this.fileUri}: the ${a.id} image could not be loaded.`,h),null)):null}));if(t!==this.asked)return;let s=n.sizeFor(i),o=n.send(e,s,xn.map((a,l)=>{var h;return n.turned((h=i[l])!==null&&h!==void 0?h:null,a,s)}));this._glTexture&&e.deleteTexture(this._glTexture),this._glTexture=o,this._width=this._height=s,this.isLoaded=!0}static sizeFor(e){return Math.min(P0,Math.max(1,...e.map(t=>t?Math.max(t.width,t.height):1)))}static turned(e,t,r){let i=document.createElement("canvas");i.width=i.height=r;let s=i.getContext("2d");return e?(t.forward[1]?s.setTransform(1,0,0,-1,0,r):s.setTransform(-1,0,0,1,r,0),s.drawImage(e,0,0,r,r),i):(s.fillRect(0,0,r,r),i)}static send(e,t,r){let i=e.createTexture(),s=[e.UNPACK_FLIP_Y_WEBGL,e.UNPACK_PREMULTIPLY_ALPHA_WEBGL].map(o=>[o,e.getParameter(o)]);for(let[o]of s)e.pixelStorei(o,!1);e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_CUBE_MAP,i),e.texStorage2D(e.TEXTURE_CUBE_MAP,Math.floor(Math.log2(t))+1,e.RGBA8,t,t),r.forEach((o,a)=>{e.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xn[a].face,0,0,0,e.RGBA,e.UNSIGNED_BYTE,o)});for(let[o,a]of s)e.pixelStorei(o,a);e.generateMipmap(e.TEXTURE_CUBE_MAP),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let o of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(e.TEXTURE_CUBE_MAP,o,e.CLAMP_TO_EDGE);return e.bindTexture(e.TEXTURE_CUBE_MAP,null),i}};var Ro="rendertexture://",Mr=class n extends Je{static{u(this,"RenderTexture")}constructor(e,t){super(e,n.uriOf(t)),this.targets=[null,null],this.readIndex=0,this.written=!1,this.isLoaded=!0,this.name=this.textureName}get textureName(){return this.textureUri.slice(Ro.length)}get glTexture(){var e,t;return this.written&&(t=(e=this.targets[this.readIndex])===null||e===void 0?void 0:e.colorTexture)!==null&&t!==void 0?t:null}beginWrite(e,t){let r=1-this.readIndex,i=this.targets[r];return i||(i=this.targets[r]=new K(this.gl,e,t,{color:"rgba8",depth:null})),i.resize(e,t),this._width=i.width,this._height=i.height,i}endWrite(){this.readIndex=1-this.readIndex,this.written=!0}load(){return Promise.resolve()}setTextureParameters(){}bind(){var e;(e=this.gl)===null||e===void 0||e.bindTexture(this.gl.TEXTURE_2D,this.glTexture),this._isBound=!0}destroy(){for(let e of this.targets)e?.dispose();this.targets[0]=this.targets[1]=null,this.written=!1}static isUri(e){return!!e&&e.startsWith(Ro)}static uriOf(e){return n.isUri(e)?e:Ro+e}};var hh=class{static{u(this,"TextureArray")}constructor(e,t,r){this.gl=e,this.size=t,this.layers=r,this.glTexture=null;let i=e.createTexture();this.glTexture=i,e.bindTexture(e.TEXTURE_2D_ARRAY,i);let s=Math.floor(Math.log2(t))+1;e.texStorage3D(e.TEXTURE_2D_ARRAY,s,e.RGBA8,t,t,Math.max(1,r)),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.REPEAT),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR);let o=e.getExtension("EXT_texture_filter_anisotropic");if(o){let a=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT);e.texParameterf(e.TEXTURE_2D_ARRAY,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,a))}e.bindTexture(e.TEXTURE_2D_ARRAY,null)}setLayer(e,t){let r=this.gl;r.bindTexture(r.TEXTURE_2D_ARRAY,this.glTexture),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,e,this.size,this.size,1,r.RGBA,r.UNSIGNED_BYTE,t instanceof Uint8ClampedArray?new Uint8Array(t.buffer,t.byteOffset,t.byteLength):t),r.bindTexture(r.TEXTURE_2D_ARRAY,null)}generateMipmaps(){let e=this.gl;e.bindTexture(e.TEXTURE_2D_ARRAY,this.glTexture),e.generateMipmap(e.TEXTURE_2D_ARRAY),e.bindTexture(e.TEXTURE_2D_ARRAY,null)}bind(e){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D_ARRAY,this.glTexture)}destroy(){this.glTexture&&this.gl.deleteTexture(this.glTexture),this.glTexture=null}};var ys=class n{static{u(this,"AlphaCoverage")}static of(e,t,r=1){let i=t*255/r,s=0;for(let o=3;o<e.length;o+=4)e[o]>=i&&s++;return e.length?s/(e.length/4):0}static keep(e,t,r){if(n.of(e,t)>=r)return 1;let i=1,s=8;for(let o=0;o<12;o++){let a=(i+s)/2;n.of(e,t,a)<r?i=a:s=a}for(let o=3;o<e.length;o+=4)e[o]=Math.min(255,Math.round(e[o]*s));return s}static levels(e,t,r,i){let s=[{rgba:e,width:t,height:r}];for(let a=s[0];a.width>1||a.height>1;a=s[s.length-1])s.push(n.half(a));for(let a=s.length-2;a>=0;a--)n.fill(s[a],s[a+1]);let o=n.of(e,i);for(let a of s.slice(1))n.keep(a.rgba,i,o);return s}static mipmaps(e,t,r,i,s){let o=e.createFramebuffer(),a=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.getParameter(e.TEXTURE_BINDING_2D),h=e.getParameter(e.UNPACK_FLIP_Y_WEBGL),c=e.getParameter(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL);e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let d=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,f=new Uint8Array(r*i*4);d&&e.readPixels(0,0,r,i,e.RGBA,e.UNSIGNED_BYTE,f),e.bindFramebuffer(e.FRAMEBUFFER,a),e.deleteFramebuffer(o),d&&(e.bindTexture(e.TEXTURE_2D,t),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.levels(f,r,i,s).forEach((m,p)=>e.texSubImage2D(e.TEXTURE_2D,p,0,0,m.width,m.height,e.RGBA,e.UNSIGNED_BYTE,m.rgba)),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c),e.bindTexture(e.TEXTURE_2D,l))}static half({rgba:e,width:t,height:r}){let i=Math.max(1,t>>1),s=Math.max(1,r>>1),o=new Uint8Array(i*s*4),a=t>1?4:0,l=r>1?t*4:0;for(let h=0;h<s;h++)for(let c=0;c<i;c++){let d=((r>1?h*2:0)*t+(t>1?c*2:0))*4,f=d+a,m=d+l,p=m+a,g=(h*i+c)*4,v=e[d+3],_=e[f+3],b=e[m+3],y=e[p+3],E=v+_+b+y;if(E){for(let w=0;w<3;w++)o[g+w]=(e[d+w]*v+e[f+w]*_+e[m+w]*b+e[p+w]*y)/E+.5;o[g+3]=Math.max(1,Math.round(E/4))}}return{rgba:o,width:i,height:s}}static fill({rgba:e,width:t,height:r},i){for(let s=0;s<r;s++)for(let o=0;o<t;o++){let a=(s*t+o)*4;if(e[a+3])continue;let l=(Math.min(s>>1,i.height-1)*i.width+Math.min(o>>1,i.width-1))*4;for(let h=0;h<3;h++)e[a+h]=i.rgba[l+h]}}};var _P=.5;var ch=class n{static{u(this,"AlphaCutout")}static hasHoles(e){let t=e.length/4,r=0,i=0;for(let s=3;s<e.length;s+=4)e[s]<26?r++:e[s]>230&&i++;return r>=t*.001&&i>t-r-i}static async cutoffFor(e){try{await e.load();let t=n.pixels(e.picture);return t&&n.hasHoles(t)?.5:0}catch{return 0}}static pixels(e){if(!e?.width||!e.height||typeof document>"u")return null;let t=document.createElement("canvas");t.width=Math.min(e.width,256),t.height=Math.min(e.height,256);let r=t.getContext("2d",{willReadFrequently:!0});return r?(r.drawImage(e,0,0,t.width,t.height),r.getImageData(0,0,t.width,t.height).data):null}};var bt=class n{static{u(this,"AnimationClip")}constructor(e,t,r=n.durationOf(t),i=[],s){this.name=e,this.channels=t,this.duration=r,this.tracks=i,this.loop=s}static durationOf(e){let t=0;for(let r of e)r.times.length&&(t=Math.max(t,r.times[r.times.length-1]));return t}};var uh="Transform",PP="Entity";var dh={step:u(()=>0,"step"),linear:u(n=>n,"linear"),smooth:u(n=>n*n*(3-2*n),"smooth"),easeIn:u(n=>n*n*n,"easeIn"),easeOut:u(n=>1-(1-n)**3,"easeOut")},zn=class n{static{u(this,"TrackSampler")}static keyAt(e,t){let{keys:r}=e,i=0,s=r.length;for(;s-i>1;){let o=i+s>>1;r[o].time<=t?i=o:s=o}return i}static sample(e,t){let{keys:r}=e;if(!r.length)return;let i=n.keyAt(e,t),s=r[i],o=r[i+1];if(!o||t<=s.time)return s.value;let a=(t-s.time)/(o.time-s.time),l=dh[s.ease](a);return n.isShortest(e)?n.turn(s.value,o.value,l):n.mix(s.value,o.value,l)}static mix(e,t,r){return typeof e=="number"&&typeof t=="number"?e+(t-e)*r:Array.isArray(e)&&Array.isArray(t)&&e.length===t.length?e.map((i,s)=>i+(t[s]-i)*r):r>=1?t:e}static blend(e,t,r,i){if(typeof r=="boolean"||typeof r=="string")return r;if(n.isShortest(e))return n.turn(t,r,i);if(n.isRotation(e)&&Array.isArray(t)&&Array.isArray(r)){let s=n.nearestAngles(t,r);return n.mix(s,r,i)}return n.mix(t,r,i)}static isRotation(e){return e.component===uh&&e.property==="rotation"}static turn(e,t,r){if(!Array.isArray(e)||!Array.isArray(t)||r<=0)return e;if(r>=1)return t;let i=D.fromEuler(D.create(),e[0],e[1],e[2]),s=D.fromEuler(D.create(),t[0],t[1],t[2]);return Array.from(Qe.eulerOf(D.slerp(i,i,s,r)))}static isShortest(e){return e.turn==="shortest"&&n.isRotation(e)}static nearestAngles(e,t){let r=u((a,l)=>a+Math.round((t[l]-a)/360)*360,"wrap"),i=e.map(r),s=[e[0]+180,180-e[1],e[2]+180].map(r),o=u(a=>a.reduce((l,h,c)=>l+Math.abs(h-t[c]),0),"far");return o(s)<o(i)-.001?s:i}static sameRotation(e,t){let r=D.fromEuler(D.create(),e[0],e[1],e[2]),i=D.fromEuler(D.create(),t[0],t[1],t[2]);return Math.abs(D.dot(r,i))>1-1e-7}};zn.eases=Object.keys(dh);var Rr=class n{static{u(this,"AnimationClipFile")}static empty(e){return{name:e,duration:1,fps:60,loop:!1,tracks:[]}}static read(e){let t=JSON.parse(e);if(t?.format!==n.FORMAT)throw new Error("Not an animation file.");if(t.version>n.VERSION)throw new Error(`Animation file version ${t.version} is newer than this engine (${n.VERSION}).`);return n.normalize(t.data)}static write(e){return JSON.stringify({format:n.FORMAT,version:n.VERSION,data:e},null,2)}static toClip(e){return new bt(e.name,[],e.duration,e.tracks,e.loop)}static normalize(e){let t=n.empty(typeof e?.name=="string"?e.name:""),r=u((s,o)=>typeof s=="number"&&Number.isFinite(s)&&s>0?s:o,"positive"),i=(Array.isArray(e?.tracks)?e.tracks:[]).map(n.track).filter(s=>!!s);return{...t,duration:r(e?.duration,t.duration),fps:r(e?.fps,t.fps),loop:e?.loop===!0,tracks:i}}static track(e){if(typeof e?.component!="string"||typeof e.property!="string"||!e.property)return null;let t=(Array.isArray(e.keys)?e.keys:[]).filter(s=>Number.isFinite(s?.time)&&s.time>=0&&n.isValue(s.value)).map(s=>({time:s.time,value:s.value,ease:zn.eases.includes(s.ease)?s.ease:"linear"})).sort((s,o)=>s.time-o.time),{component:r}=e,i=Ye.current(e.property);return{path:Array.isArray(e.path)?e.path.map(String):[],component:r,property:i,...e.turn==="shortest"?{turn:"shortest"}:{},keys:t}}static isValue(e){return Array.isArray(e)?e.length>0&&e.every(Number.isFinite):typeof e=="boolean"||typeof e=="string"||Number.isFinite(e)}};Rr.FORMAT="omega.anim";Rr.VERSION=1;var fh="Kaydara FBX Binary  ",le=class n{static{u(this,"FbxReader")}static version(e){return e.byteLength<27||new TextDecoder("ascii").decode(new Uint8Array(e,0,fh.length))!==fh?null:new DataView(e).getUint32(23,!0)}static isFbx(e){return n.version(e)!==null||n.isAscii(e)}static async read(e){if(n.version(e)===null&&n.isAscii(e))return n.readAscii(new TextDecoder("utf-8").decode(e));let t=n.version(e);if(t===null)throw new Error("Not an FBX file.");if(t<7e3)throw new Error(`FBX ${t/1e3} is not supported: export as FBX 7.x binary (Mixamo: "FBX Binary").`);let r=new Co(e,t>=7500),i=r.readNodes(27,e.byteLength);return await Promise.all(r.pending.map(n.inflateInto)),{version:t,nodes:i}}static readAscii(e){var t;let r=new Lo(e),i=n.parseAsciiNodes(r,!1),s=i.find(a=>a.name==="FBXHeaderExtension"),o=Number((t=n.value(s,"FBXVersion"))!==null&&t!==void 0?t:7e3);if(o<7e3)throw new Error(`FBX ${o/1e3} is not supported: export as FBX 7.x (Mixamo: "FBX Binary").`);return{version:o,nodes:i}}static child(e,t){return e?.children.find(r=>r.name===t)}static value(e,t){var r;return(r=n.child(e,t))===null||r===void 0?void 0:r.props[0]}static decodeArray(e,t,r){let i=new DataView(t.buffer,t.byteOffset,t.byteLength);switch(e){case"f":{let s=new Float32Array(r);for(let o=0;o<r;o++)s[o]=i.getFloat32(o*4,!0);return s}case"d":{let s=new Float64Array(r);for(let o=0;o<r;o++)s[o]=i.getFloat64(o*8,!0);return s}case"i":{let s=new Int32Array(r);for(let o=0;o<r;o++)s[o]=i.getInt32(o*4,!0);return s}case"l":{let s=new Float64Array(r);for(let o=0;o<r;o++)s[o]=Number(i.getBigInt64(o*8,!0));return s}case"b":{let s=[];for(let o=0;o<r;o++)s.push(t[o]!==0);return s}}throw new Error(`Unknown FBX array type '${e}'.`)}static isAscii(e){let t=new TextDecoder("utf-8").decode(new Uint8Array(e,0,Math.min(e.byteLength,1024)));return/^\s*;\s*FBX\s/.test(t)||t.includes("FBXHeaderExtension:")}static async inflateInto(e){let t=new Blob([e.bytes]).stream().pipeThrough(new DecompressionStream("deflate")),r=new Uint8Array(await new Response(t).arrayBuffer());e.props[e.index]=n.decodeArray(e.type,r,e.length)}static parseAsciiNodes(e,t){let r=[];for(;;){let i=e.peek();if(!i)break;if(i.kind==="}"){t&&e.next();break}e.next(),i.kind==="key"&&r.push(n.parseAsciiNode(i.value,e))}return r}static parseAsciiNode(e,t){let r=[],i=[],s=!0;for(;;){let o=t.peek();if(!o||o.kind==="key"||o.kind==="}")break;if(o.kind===","){t.next(),s=!0;continue}if(o.kind==="{"){t.next(),i=n.parseAsciiNodes(t,!0);break}if(!s)break;if(t.next(),s=!1,o.kind==="count"){r.push(n.parseAsciiArray(e,Number(o.value),t));break}r.push(o.kind==="number"?Number(o.value):o.value)}if(e==="Content"){let o=r.filter(h=>typeof h=="string"&&h.length>0).map(n.decodeBase64),a=new Uint8Array(o.reduce((h,c)=>h+c.length,0)),l=0;for(let h of o)a.set(h,l),l+=h.length;return{name:e,props:a.length?[a]:[],children:i}}return{name:e,props:r,children:i}}static parseAsciiArray(e,t,r){var i;let s=N0.test(e)?new Int32Array(t):new Float64Array(t);if(((i=r.peek())===null||i===void 0?void 0:i.kind)!=="{")return s;r.next();let o=0;for(;;){let a=r.next();if(!a||a.kind==="}")break;a.kind==="number"&&o<t&&(s[o++]=Number(a.value))}return s}static decodeBase64(e){let t=atob(e.replace(/[^A-Za-z0-9+/=]/g,"")),r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}},Co=class{static{u(this,"Reader")}constructor(e,t){this.wide=t,this.text=new TextDecoder("utf-8"),this.pending=[],this.view=new DataView(e),this.bytes=new Uint8Array(e)}readNodes(e,t){let r=[],i=e,s=this.wide?25:13;for(;i+s<=t;){let o=this.wide?Number(this.view.getBigUint64(i,!0)):this.view.getUint32(i,!0),a=this.wide?Number(this.view.getBigUint64(i+8,!0)):this.view.getUint32(i+4,!0),l=this.wide?Number(this.view.getBigUint64(i+16,!0)):this.view.getUint32(i+8,!0),h=this.bytes[i+s-1];if(o===0)break;let c=i+s,d=this.text.decode(this.bytes.subarray(c,c+h)),f=c+h,m=this.readProps(f,a),p=f+l,g=p<o?this.readNodes(p,o):[];r.push({name:d,props:m,children:g}),i=o}return r}readProps(e,t){let r=[],i=this.view,s=e;for(let o=0;o<t;o++){let a=String.fromCharCode(this.bytes[s++]);switch(a){case"Y":r.push(i.getInt16(s,!0)),s+=2;break;case"C":r.push(this.bytes[s]!==0),s+=1;break;case"I":r.push(i.getInt32(s,!0)),s+=4;break;case"F":r.push(i.getFloat32(s,!0)),s+=4;break;case"D":r.push(i.getFloat64(s,!0)),s+=8;break;case"L":r.push(Number(i.getBigInt64(s,!0))),s+=8;break;case"S":case"R":{let l=i.getUint32(s,!0),h=this.bytes.subarray(s+4,s+4+l);r.push(a==="S"?this.text.decode(h):h.slice()),s+=4+l;break}case"f":case"d":case"l":case"i":case"b":{let l=i.getUint32(s,!0),h=i.getUint32(s+4,!0),c=i.getUint32(s+8,!0),d=this.bytes.subarray(s+12,s+12+c);s+=12+c,h===1?(r.push(new Uint8Array(0)),this.pending.push({props:r,index:r.length-1,type:a,length:l,bytes:d.slice()})):r.push(le.decodeArray(a,d.slice(),l));break}default:throw new Error(`Unknown FBX property type '${a}' at byte ${s-1}.`)}}return r}},N0=/(Index|Indexes|Indices)$/,Lo=class{static{u(this,"AsciiTokens")}constructor(e){this.s=e,this.i=0,this.peeked=null}peek(){return this.peeked||(this.peeked=this.read()),this.peeked}next(){let e=this.peek();return this.peeked=null,e}read(){let e=this.s;for(;;){for(;this.i<e.length&&e.charCodeAt(this.i)<=32;)this.i++;if(this.i>=e.length)return null;if(e[this.i]!==";")break;for(;this.i<e.length&&e[this.i]!==`
`;)this.i++}let t=e[this.i];if(t==="{"||t==="}"||t===",")return this.i++,{kind:t,value:t};if(t==='"'){let s=e.indexOf('"',this.i+1),o=e.slice(this.i+1,s<0?e.length:s).replace(/&quot;/g,'"');return this.i=s<0?e.length:s+1,{kind:"string",value:o}}if(t==="*"){let s=this.i+1;for(;s<e.length&&/[0-9]/.test(e[s]);)s++;let o=e.slice(this.i+1,s);return this.i=s,{kind:"count",value:o}}let r=this.i;for(;r<e.length&&/[^\s,{}":;]/.test(e[r]);)r++;r===this.i&&r++;let i=e.slice(this.i,r);return this.i=r,e[r]===":"?(this.i++,{kind:"key",value:i}):{kind:/^[-+]?(\d|\.\d)/.test(i)?"number":"word",value:i}}};var mh=46186158e3,Tt=class{static{u(this,"FbxParser")}static async parse(e,t={}){var r;let{nodes:i}=await le.read(e);return new Io(i,(r=t.fps)!==null&&r!==void 0?r:30).convert()}static eulerToQuat(e,t){var r;let i=D.create(),s=D.create();for(let o of(r=U0[t])!==null&&r!==void 0?r:"XYZ"){let a=e["XYZ".indexOf(o)]*(Math.PI/180);D.setAxisAngle(s,O0[o],a),D.multiply(i,s,i)}return i}},Io=class n{static{u(this,"FbxConverter")}constructor(e,t){this.root=e,this.fps=t,this.objects=new Map,this.connections=[],this.nodeIndexById=new Map,this.model={nodes:[],meshes:[],skins:[],clips:[],materials:[],images:[],unitScale:.01},this.imageIndexById=new Map,this.materialIndexById=new Map}convert(){var e,t,r,i;this.readSettings();for(let s of(t=(e=this.root.find(o=>o.name==="Objects"))===null||e===void 0?void 0:e.children)!==null&&t!==void 0?t:[]){let[o,a,l]=s.props;this.objects.set(o,{id:o,name:n.cleanName(a),kind:s.name,type:l??"",node:s})}for(let s of(i=(r=this.root.find(o=>o.name==="Connections"))===null||r===void 0?void 0:r.children)!==null&&i!==void 0?i:[]){let[o,a,l,h]=s.props;this.connections.push({type:o,child:a,parent:l,property:h})}return this.readNodes(),this.readMeshes(),this.readAnimations(),this.model}readSettings(){var e,t;let r=n.props70(this.root.find(o=>o.name==="GlobalSettings")),i=(e=r.get("UnitScaleFactor"))===null||e===void 0?void 0:e[0];typeof i=="number"&&i>0&&(this.model.unitScale=i/100);let s=(t=r.get("UpAxis"))===null||t===void 0?void 0:t[0];typeof s=="number"&&s!==1&&console.warn(`FBX: up axis ${"XYZ"[s]} is not converted; the model may lie on its side.`)}readNodes(){let e=[...this.objects.values()].filter(s=>s.kind==="Model"),t=new Set(e.map(s=>s.id)),r=new Map;for(let s of this.connections)s.type==="OO"&&t.has(s.child)&&t.has(s.parent)&&r.set(s.child,s.parent);let i=u(s=>{if(this.nodeIndexById.has(s.id))return;let o=r.get(s.id);o!==void 0&&i(this.objects.get(o));let a=o!==void 0?this.nodeIndexById.get(o):-1;this.nodeIndexById.set(s.id,this.model.nodes.length),this.model.nodes.push({name:s.name,parent:a,...n.localTransform(s.node)})},"visit");e.forEach(i)}readMeshes(){var e,t;for(let r of this.objects.values()){if(r.kind!=="Model"||r.type!=="Mesh")continue;let i=this.childrenOf(r.id).find(c=>c.kind==="Geometry");if(!i)continue;let s=this.model.nodes[this.nodeIndexById.get(r.id)],o=this.childrenOf(i.id).find(c=>c.kind==="Deformer"&&c.type==="Skin"),a=o?this.childrenOf(o.id).filter(c=>c.kind==="Deformer"&&c.type==="Cluster"):[],l=n.buildMesh(i.node,a.map(c=>c.node));if(s.mesh=this.model.meshes.length,this.model.meshes.push(l),a.length){let c={joints:[],inverseBindMatrices:[]},d=(e=this.bindPose().get(r.id))!==null&&e!==void 0?e:this.globalMatrix(this.nodeIndexById.get(r.id));for(let f of a){let m=this.childrenOf(f.id).find(v=>v.kind==="Model");c.joints.push(m?this.nodeIndexById.get(m.id):0);let p=n.matrixOf(le.value(f.node,"TransformLink")),g=(t=S.invert(S.create(),p))!==null&&t!==void 0?t:S.create();c.inverseBindMatrices.push(S.multiply(g,g,d))}s.skin=this.model.skins.length,this.model.skins.push(c)}let h=this.childrenOf(r.id).find(c=>c.kind==="Material");h&&(s.material=this.readMaterial(h))}}readMaterial(e){var t,r,i;let s=this.materialIndexById.get(e.id);if(s!==void 0)return s;let o=n.props70(e.node),a=(r=(t=o.get("DiffuseColor"))!==null&&t!==void 0?t:o.get("Diffuse"))!==null&&r!==void 0?r:[.8,.8,.8],l={name:e.name,color:[a[0],a[1],a[2],1]};for(let h of this.connections){if(h.type!=="OP"||h.parent!==e.id)continue;let c=this.objects.get(h.child);if(c?.kind!=="Texture")continue;let d=this.readTextureImage(c);if(d===void 0)continue;let f=(i=h.property)!==null&&i!==void 0?i:"";/^Diffuse/.test(f)?l.albedo=d:/Normal|Bump/.test(f)?l.normal=d:/^Specular|Reflection/.test(f)?l.specular=d:/^Emissive|Glow/.test(f)&&(l.emissive=d)}return l.albedo!==void 0&&(l.color=[1,1,1,1]),this.materialIndexById.set(e.id,this.model.materials.length),this.model.materials.push(l),this.model.materials.length-1}readTextureImage(e){var t,r,i;let s=this.childrenOf(e.id).find(d=>d.kind==="Video");if(!s)return;let o=this.imageIndexById.get(s.id);if(o!==void 0)return o;let a=le.value(s.node,"Content");if(!(a instanceof Uint8Array)||a.length===0)return;let l=String((r=(t=le.value(s.node,"RelativeFilename"))!==null&&t!==void 0?t:le.value(s.node,"Filename"))!==null&&r!==void 0?r:s.name),h=(i=l.split(/[\\/]/).pop())!==null&&i!==void 0?i:l,c={name:h,mimeType:n.mimeOf(a,h),data:a};return this.imageIndexById.set(s.id,this.model.images.length),this.model.images.push(c),this.model.images.length-1}readAnimations(){for(let e of this.objects.values()){if(e.kind!=="AnimationStack")continue;let t=this.readStack(e);t&&this.model.clips.push(t)}}readStack(e){var t,r,i;let s=new Map,o=1/0,a=-1/0;for(let f of this.childrenOf(e.id).filter(m=>m.kind==="AnimationLayer"))for(let m of this.childrenOf(f.id).filter(p=>p.kind==="AnimationCurveNode")){let p=this.connections.find(w=>{var A;return w.type==="OP"&&w.child===m.id&&((A=this.objects.get(w.parent))===null||A===void 0?void 0:A.kind)==="Model"});if(!p)continue;let g=p.property==="Lcl Translation"?"T":p.property==="Lcl Rotation"?"R":p.property==="Lcl Scaling"?"S":null,v=this.nodeIndexById.get(p.parent);if(!g||v===void 0)continue;let _=n.props70(m.node),b=this.model.nodes[v],y=(t=s.get(v))!==null&&t!==void 0?t:{T:[],R:[],S:[]},E=g==="T"?b.translation:g==="S"?b.scale:null;["X","Y","Z"].forEach((w,A)=>{var R;let L=this.connections.find(F=>F.type==="OP"&&F.parent===m.id&&F.property===`d|${w}`),I=L&&this.objects.get(L.child);if(I?.kind==="AnimationCurve"){let F=le.value(I.node,"KeyTime"),U=le.value(I.node,"KeyValueFloat");if(F&&U&&F.length){y[g][A]={times:F,values:U},o=Math.min(o,F[0]),a=Math.max(a,F[F.length-1]);return}}let P=(R=_.get(`d|${w}`))===null||R===void 0?void 0:R[0];y[g][A]=typeof P=="number"?P:E?E[A]:0}),s.set(v,y)}if(!s.size||!isFinite(o))return null;let l=Math.max(1,Math.round((a-o)/mh*this.fps))+1,h=new Float32Array(l);for(let f=0;f<l;f++)h[f]=f/this.fps;let c=u(f=>o+f/this.fps*mh,"tick"),d=[];for(let[f,m]of s){let p=this.model.nodes[f],g=this.fbxNodeOf(f);if(m.T.length){let v=new Float32Array(l*3);for(let _=0;_<l;_++)for(let b=0;b<3;b++)v[_*3+b]=n.evaluate(m.T[b],c(_));d.push({target:p.name,property:"translation",times:h,values:v,interpolation:"LINEAR"})}if(m.R.length){let v=n.props70(g),_=Number((i=(r=v.get("RotationOrder"))===null||r===void 0?void 0:r[0])!==null&&i!==void 0?i:0),b=Tt.eulerToQuat(n.vec3Of(v.get("PreRotation")),0),y=D.invert(D.create(),Tt.eulerToQuat(n.vec3Of(v.get("PostRotation")),0)),E=new Float32Array(l*4),w=D.create();for(let A=0;A<l;A++){let R=x.fromValues(n.evaluate(m.R[0],c(A)),n.evaluate(m.R[1],c(A)),n.evaluate(m.R[2],c(A)));D.multiply(w,b,Tt.eulerToQuat(R,_)),D.multiply(w,w,y),D.normalize(w,w),A>0&&w[0]*E[A*4-4]+w[1]*E[A*4-3]+w[2]*E[A*4-2]+w[3]*E[A*4-1]<0&&D.scale(w,w,-1),E.set(w,A*4)}d.push({target:p.name,property:"rotation",times:h,values:E,interpolation:"LINEAR"})}if(m.S.length){let v=new Float32Array(l*3);for(let _=0;_<l;_++)for(let b=0;b<3;b++)v[_*3+b]=n.evaluate(m.S[b],c(_));d.push({target:p.name,property:"scale",times:h,values:v,interpolation:"LINEAR"})}}return new bt(e.name||`Clip ${this.model.clips.length}`,d)}childrenOf(e){let t=[];for(let r of this.connections){if(r.parent!==e)continue;let i=this.objects.get(r.child);i&&t.push(i)}return t}bindPose(){if(this.bindPoseMatrices)return this.bindPoseMatrices;this.bindPoseMatrices=new Map;for(let e of this.objects.values())if(!(e.kind!=="Pose"||e.type!=="BindPose"))for(let t of e.node.children.filter(r=>r.name==="PoseNode")){let r=le.value(t,"Node"),i=le.value(t,"Matrix");typeof r=="number"&&i&&this.bindPoseMatrices.set(r,n.matrixOf(i))}return this.bindPoseMatrices}globalMatrix(e){let t=this.model.nodes[e],r=S.fromRotationTranslationScale(S.create(),t.rotation,t.translation,t.scale);return t.parent>=0?S.multiply(r,this.globalMatrix(t.parent),r):r}fbxNodeOf(e){var t;for(let[r,i]of this.nodeIndexById)if(i===e)return(t=this.objects.get(r))===null||t===void 0?void 0:t.node}static layer(e,t,r){var i,s;let o=le.value(e,t);if(!e||!o)return null;let a=String((i=le.value(e,"MappingInformationType"))!==null&&i!==void 0?i:"ByPolygonVertex"),l=String((s=le.value(e,"ReferenceInformationType"))!==null&&s!==void 0?s:"Direct"),h=le.value(e,r),c=l!=="Direct"&&h instanceof Int32Array;return{data:o,index(d,f,m){let p=a==="ByPolygonVertex"?d:a==="ByPolygon"?m:a==="AllSame"?0:f;return c?h[p]:p}}}static buildMesh(e,t){var r,i;let s=(r=le.value(e,"Vertices"))!==null&&r!==void 0?r:new Float64Array(0),o=(i=le.value(e,"PolygonVertexIndex"))!==null&&i!==void 0?i:new Int32Array(0),a=n.layer(le.child(e,"LayerElementNormal"),"Normals","NormalsIndex"),l=n.layer(le.child(e,"LayerElementUV"),"UV","UVIndex"),h=Array.from({length:s.length/3},()=>[]);t.forEach((y,E)=>{var w;let A=le.value(y,"Indexes"),R=le.value(y,"Weights");if(!(!A||!R))for(let L=0;L<A.length;L++)(w=h[A[L]])===null||w===void 0||w.push([E,R[L]])});let c=t.length>0,d=c?new et([]):new X([]);d.providedNormals=!!a;let f=[],m=[],p=new Map,g=0,v=u((y,E,w)=>{var A,R,L,I;let P=a?a.index(y,E,w):-1,F=l?l.index(y,E,w):-1,U=`${E}/${P}/${F}`,O=p.get(U);if(O!==void 0)return O;if(O=d.vertices.length,p.set(U,O),d.vertices.push(x.fromValues(s[E*3],s[E*3+1],s[E*3+2])),a&&d.normals.push(x.fromValues(a.data[P*3],a.data[P*3+1],a.data[P*3+2])),d.uvs.push(l?J.fromValues(l.data[F*2],1-l.data[F*2+1]):J.create()),c){let N=h[E].slice().sort((ee,j)=>j[1]-ee[1]).slice(0,4),Y=N.reduce((ee,j)=>ee+j[1],0);Y<=0&&g++;for(let ee=0;ee<4;ee++)f.push((R=(A=N[ee])===null||A===void 0?void 0:A[0])!==null&&R!==void 0?R:0),m.push(Y>0?((I=(L=N[ee])===null||L===void 0?void 0:L[1])!==null&&I!==void 0?I:0)/Y:ee===0?1:0)}return O},"addVertex"),_=[],b=0;for(let y=0;y<o.length;y++){let E=o[y],w=E<0?~E:E;if(_.push(v(y,w,b)),E<0){for(let A=1;A+1<_.length;A++)d.indices.push(_[0],_[A],_[A+1]);_=[],b++}}return d instanceof et&&(d.joints=Uint16Array.from(f),d.weights=Float32Array.from(m),g&&console.warn(`FBX: ${g} skinned vertices had no weights; bound to the first bone.`)),d}static localTransform(e){var t,r;let i=n.props70(e),s=Number((r=(t=i.get("RotationOrder"))===null||t===void 0?void 0:t[0])!==null&&r!==void 0?r:0),o=D.multiply(D.create(),Tt.eulerToQuat(n.vec3Of(i.get("PreRotation")),0),Tt.eulerToQuat(n.vec3Of(i.get("Lcl Rotation")),s)),a=Tt.eulerToQuat(n.vec3Of(i.get("PostRotation")),0);D.multiply(o,o,D.invert(a,a)),D.normalize(o,o);let l=i.has("Lcl Scaling")?n.vec3Of(i.get("Lcl Scaling")):x.fromValues(1,1,1);for(let h of["RotationPivot","ScalingPivot","RotationOffset","ScalingOffset"]){let c=i.get(h);if(c&&(c[0]||c[1]||c[2])){console.warn(`FBX: ${h} of "${n.cleanName(String(e.props[1]))}" is ignored.`);break}}return{translation:n.vec3Of(i.get("Lcl Translation")),rotation:o,scale:l}}static matrixOf(e){return e&&e.length===16?S.clone(Array.from(e)):S.create()}static vec3Of(e){return e?x.fromValues(Number(e[0])||0,Number(e[1])||0,Number(e[2])||0):x.create()}static evaluate(e,t){if(typeof e=="number")return e;let{times:r,values:i}=e,s=r.length;if(t<=r[0])return i[0];if(t>=r[s-1])return i[s-1];let o=0,a=s-1;for(;a-o>1;){let h=o+a>>1;r[h]<=t?o=h:a=h}let l=(t-r[o])/(r[a]-r[o]);return i[o]+(i[a]-i[o])*l}static props70(e){var t,r;let i=new Map;for(let s of(r=(t=le.child(e,"Properties70"))===null||t===void 0?void 0:t.children)!==null&&r!==void 0?r:[])i.set(String(s.props[0]),s.props.slice(4));return i}static cleanName(e){let t=e??"";if(t.includes("\0"))return t.split("\0")[0];let r=t.indexOf("::");return r>=0?t.slice(r+2):t}static mimeOf(e,t){return e[0]===137&&e[1]===80?"image/png":e[0]===255&&e[1]===216||/\.jpe?g$/i.test(t)?"image/jpeg":"image/png"}},U0=["XYZ","XZY","YZX","YXZ","ZXY","ZYX","XYZ"],O0={X:[1,0,0],Y:[0,1,0],Z:[0,0,1]};var F0={lt:"<",gt:">",amp:"&",quot:'"',apos:"'"},k=class n{static{u(this,"Xml")}static parse(e){var t,r;let i={tag:"#document",attrs:{},children:[],text:""},s=[i],o=[[]],a=e.length,l=0,h=u(()=>{let c=s.pop();c.text=n.decode(o.pop().join(""))},"closeTop");for(;l<a;){let c=e.indexOf("<",l);if(c<0){o[o.length-1].push(e.slice(l));break}if(c>l&&o[o.length-1].push(e.slice(l,c)),e.startsWith("<!--",c)){let b=e.indexOf("-->",c+4);l=b<0?a:b+3;continue}if(e.startsWith("<![CDATA[",c)){let b=e.indexOf("]]>",c+9);o[o.length-1].push(e.slice(c+9,b<0?a:b)),l=b<0?a:b+3;continue}if(e[c+1]==="?"||e[c+1]==="!"){let b=e.indexOf(">",c);l=b<0?a:b+1;continue}let d=n.findTagEnd(e,c);if(e[c+1]==="/"){let b=e.slice(c+2,d).trim();for(;s.length>1;){let y=s[s.length-1];if(h(),y.tag===b)break}l=d+1;continue}let f=e[d-1]==="/",m=e.slice(c+1,f?d-1:d),p=/^\s*([^\s/>]+)/.exec(m),g={tag:p?p[1]:"",attrs:{},children:[],text:""},v=/([^\s=]+)\s*=\s*("([^"]*)"|'([^']*)')/g,_=m.slice(p?p[0].length:0);for(let b=v.exec(_);b;b=v.exec(_))g.attrs[b[1]]=n.decode((r=(t=b[3])!==null&&t!==void 0?t:b[4])!==null&&r!==void 0?r:"");s[s.length-1].children.push(g),f||(s.push(g),o.push([])),l=d+1}for(;s.length>1;)h();return i}static child(e,t){return e?.children.find(r=>r.tag===t)}static children(e,t){return e?e.children.filter(r=>r.tag===t):[]}static descendants(e,t,r=[]){var i;for(let s of(i=e?.children)!==null&&i!==void 0?i:[])s.tag===t&&r.push(s),n.descendants(s,t,r);return r}static findTagEnd(e,t){let r="";for(let i=t+1;i<e.length;i++){let s=e[i];if(r)s===r&&(r="");else if(s==='"'||s==="'")r=s;else if(s===">")return i}return e.length-1}static decode(e){return e.indexOf("&")<0?e:e.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi,(t,r)=>{var i;return r[0]==="#"?String.fromCodePoint(r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10)):(i=F0[r])!==null&&i!==void 0?i:t})}};var Gn=class{static{u(this,"ColladaParser")}static isCollada(e){return new TextDecoder("utf-8").decode(new Uint8Array(e,0,Math.min(e.byteLength,2048))).includes("<COLLADA")}static parse(e){return new Do(k.parse(e)).convert()}},Do=class n{static{u(this,"ColladaConverter")}constructor(e){var t;this.ids=new Map,this.model={nodes:[],meshes:[],skins:[],clips:[],materials:[],images:[],unitScale:1},this.nodeIndex={byId:new Map,bySid:new Map,byName:new Map},this.imageIndexById=new Map,this.materialIndexById=new Map,this.geometryCache=new Map,this.pendingSkins=[],this.collada=(t=k.child(e,"COLLADA"))!==null&&t!==void 0?t:e;let r=u(i=>{i.attrs.id&&this.ids.set(i.attrs.id,i),i.children.forEach(r)},"index");r(this.collada)}convert(){var e,t,r;let i=k.child(this.collada,"asset"),s=Number((e=k.child(i,"unit"))===null||e===void 0?void 0:e.attrs.meter);s>0&&(this.model.unitScale=s);let o=(t=k.child(i,"up_axis"))===null||t===void 0?void 0:t.text.trim();o&&o!=="Y_UP"&&console.warn(`COLLADA: ${o} is not converted; the model may lie on its side.`);let a=(r=k.child(k.child(this.collada,"scene"),"instance_visual_scene"))===null||r===void 0?void 0:r.attrs.url,l=a&&this.ref(a)||k.descendants(this.collada,"visual_scene")[0];for(let h of k.children(l,"node"))this.readNode(h,-1);for(let h of this.pendingSkins)this.readSkin(h);return this.readAnimations(),this.model}readNode(e,t){var r;let i=this.model.nodes.length,s=this.localMatrix(e),o={name:e.attrs.name||e.attrs.id||e.attrs.sid||`Node ${i}`,parent:t,translation:S.getTranslation(x.create(),s),rotation:D.normalize(D.create(),S.getRotation(D.create(),s)),scale:S.getScaling(x.create(),s)};this.model.nodes.push(o),e.attrs.id&&this.nodeIndex.byId.set(e.attrs.id,i),e.attrs.sid&&this.nodeIndex.bySid.set(e.attrs.sid,i),this.nodeIndex.byName.set(o.name,i);for(let a of k.children(e,"instance_geometry")){let l=this.ref(a.attrs.url);l&&this.attachPrimitives(i,this.readGeometry(l),this.materialBindings(a))}for(let a of k.children(e,"instance_controller")){let l=this.ref(a.attrs.url);if(l){let h=(r=k.child(a,"skeleton"))===null||r===void 0?void 0:r.text.trim();this.pendingSkins.push({node:i,controller:l,skeleton:h,bindings:this.materialBindings(a)})}}for(let a of k.children(e,"node"))this.readNode(a,i)}localMatrix(e){let t=S.create();for(let r of e.children){let i=n.numbers(r.text);r.tag==="matrix"&&i.length>=16?S.multiply(t,t,n.rowMajor(i)):r.tag==="translate"?S.translate(t,t,[i[0],i[1],i[2]]):r.tag==="rotate"?S.rotate(t,t,i[3]*Math.PI/180,[i[0],i[1],i[2]]):r.tag==="scale"&&S.scale(t,t,[i[0],i[1],i[2]])}return t}materialBindings(e){let t=new Map;for(let r of k.descendants(e,"instance_material"))t.set(r.attrs.symbol,r.attrs.target.replace(/^#/,""));return t}attachPrimitives(e,t,r,i){t.forEach((s,o)=>{var a;let l=e;if(o>0){l=this.model.nodes.length;let f=this.model.nodes[e];this.model.nodes.push({name:`${f.name} (${s.material||o})`,parent:e,translation:x.create(),rotation:D.create(),scale:x.fromValues(1,1,1)})}let h=this.model.nodes[l];h.mesh=this.model.meshes.length,this.model.meshes.push(s.mesh),i!==void 0&&(h.skin=i);let c=(a=r.get(s.material))!==null&&a!==void 0?a:s.material,d=c?this.readMaterial(c):void 0;d!==void 0&&(h.material=d)})}readGeometry(e){var t;let r=this.geometryCache.get(e.attrs.id);if(r)return r;let i=k.child(e,"mesh"),s=[];for(let o of(t=i?.children)!==null&&t!==void 0?t:[])["triangles","polylist","polygons"].includes(o.tag)&&s.push(this.readPrimitive(i,o));return this.geometryCache.set(e.attrs.id,s),s}readPrimitive(e,t){var r,i,s,o,a,l;let h=[];for(let w of k.children(t,"input")){let A=Number((r=w.attrs.offset)!==null&&r!==void 0?r:0);if(w.attrs.semantic==="VERTEX"){let R=this.ref(w.attrs.source);for(let L of k.children(R,"input")){let I=this.readSource(this.ref(L.attrs.source));h.push({semantic:L.attrs.semantic,offset:A,...I})}}else(w.attrs.semantic==="NORMAL"||w.attrs.semantic==="TEXCOORD"&&!h.some(R=>R.semantic==="TEXCOORD"))&&h.push({semantic:w.attrs.semantic,offset:A,...this.readSource(this.ref(w.attrs.source))})}let c=Math.max(...k.children(t,"input").map(w=>{var A;return Number((A=w.attrs.offset)!==null&&A!==void 0?A:0)}))+1,d=h.find(w=>w.semantic==="POSITION"),f=h.find(w=>w.semantic==="NORMAL"),m=h.find(w=>w.semantic==="TEXCOORD"),p=k.children(t,"p").map(w=>n.numbers(w.text)),g=[],v=[];if(t.tag==="polylist")g.push(...n.numbers((s=(i=k.child(t,"vcount"))===null||i===void 0?void 0:i.text)!==null&&s!==void 0?s:"")),v=(o=p[0])!==null&&o!==void 0?o:[];else if(t.tag==="triangles"){v=(a=p[0])!==null&&a!==void 0?a:[];for(let w=0;w<v.length/c/3;w++)g.push(3)}else for(let w of p)g.push(w.length/c),v.push(...w);let _=new X([]);_.providedNormals=!!f;let b=[],y=new Map,E=0;for(let w of g){let A=[];for(let R=0;R<w;R++,E++){let L=E*c,I=d?v[L+d.offset]:0,P=f?v[L+f.offset]:-1,F=m?v[L+m.offset]:-1,U=`${I}/${P}/${F}`,O=y.get(U);if(O===void 0){O=_.vertices.length,y.set(U,O),b.push(I);let N=d.data,Y=d.stride;_.vertices.push(x.fromValues(N[I*Y],N[I*Y+1],N[I*Y+2])),f&&_.normals.push(x.fromValues(f.data[P*f.stride],f.data[P*f.stride+1],f.data[P*f.stride+2])),_.uvs.push(m?J.fromValues(m.data[F*m.stride],1-m.data[F*m.stride+1]):J.create())}A.push(O)}for(let R=1;R+1<A.length;R++)_.indices.push(A[0],A[R],A[R+1])}return{mesh:_,material:(l=t.attrs.material)!==null&&l!==void 0?l:"",positionOf:b}}readSkin(e){var t,r,i,s,o,a,l,h,c,d,f;let m=k.child(e.controller,"skin"),p=m&&this.ref(m.attrs.source);if(!m||!p)return;let g=n.rowMajor(n.numbers((r=(t=k.child(m,"bind_shape_matrix"))===null||t===void 0?void 0:t.text)!==null&&r!==void 0?r:"1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1")),v=k.children(k.child(m,"joints"),"input"),_=this.readNames(this.ref((i=v.find(j=>j.attrs.semantic==="JOINT"))===null||i===void 0?void 0:i.attrs.source)),b=this.readSource(this.ref((s=v.find(j=>j.attrs.semantic==="INV_BIND_MATRIX"))===null||s===void 0?void 0:s.attrs.source)),y={joints:[],inverseBindMatrices:[]};_.forEach((j,Ie)=>{var Ge,ot;let at=(ot=(Ge=this.nodeIndex.bySid.get(j))!==null&&Ge!==void 0?Ge:this.nodeIndex.byName.get(j))!==null&&ot!==void 0?ot:this.nodeIndex.byId.get(j);at===void 0&&console.warn(`COLLADA: joint "${j}" has no node; using the first node.`),y.joints.push(at??0);let rr=n.rowMajor(Array.from(b.data.subarray(Ie*16,Ie*16+16)));y.inverseBindMatrices.push(S.multiply(rr,rr,g))});let E=k.child(m,"vertex_weights"),w=k.children(E,"input"),A=Math.max(...w.map(j=>{var Ie;return Number((Ie=j.attrs.offset)!==null&&Ie!==void 0?Ie:0)}))+1,R=Number((a=(o=w.find(j=>j.attrs.semantic==="JOINT"))===null||o===void 0?void 0:o.attrs.offset)!==null&&a!==void 0?a:0),L=w.find(j=>j.attrs.semantic==="WEIGHT"),I=Number((l=L?.attrs.offset)!==null&&l!==void 0?l:1),P=this.readSource(this.ref(L?.attrs.source)).data,F=n.numbers((c=(h=k.child(E,"vcount"))===null||h===void 0?void 0:h.text)!==null&&c!==void 0?c:""),U=n.numbers((f=(d=k.child(E,"v"))===null||d===void 0?void 0:d.text)!==null&&f!==void 0?f:""),O=[],N=0;F.forEach((j,Ie)=>{let Ge=[];for(let ot=0;ot<j;ot++,N++){let at=U[N*A+R],rr=P[U[N*A+I]];at>=0&&Ge.push([at,rr])}O[Ie]=Ge});let Y=this.model.skins.length;this.model.skins.push(y);let ee=this.readGeometry(p).map(j=>({...j,mesh:n.toSkinned(j,O)}));this.attachPrimitives(e.node,ee,e.bindings,Y)}readMaterial(e){var t,r,i,s;let o=this.materialIndexById.get(e);if(o!==void 0)return o;let a=this.ids.get(e);if(!a)return;let l=this.ref((t=k.child(a,"instance_effect"))===null||t===void 0?void 0:t.attrs.url),h={name:a.attrs.name||e,color:[.8,.8,.8,1]},c=k.child(l,"profile_COMMON"),d=new Map;for(let E of k.children(c,"newparam"))d.set(E.attrs.sid,E);let f=u(E=>{var w,A,R;let L=d.get(E),I=(w=k.child(k.child(L,"sampler2D"),"source"))===null||w===void 0?void 0:w.text.trim(),P=I?d.get(I):void 0,F=(R=(A=k.child(k.child(P,"surface"),"init_from"))===null||A===void 0?void 0:A.text.trim())!==null&&R!==void 0?R:E;return this.readImage(F)},"imageOfSampler"),m=k.child(c,"technique"),p=m?.children.find(E=>["phong","lambert","blinn","constant"].includes(E.tag)),g=u(E=>k.child(p,E),"slot"),v=u(E=>{let w=k.child(E,"texture");return w?f(w.attrs.texture):void 0},"texture"),_=g("diffuse");h.albedo=v(_);let b=n.numbers((i=(r=k.child(_,"color"))===null||r===void 0?void 0:r.text)!==null&&i!==void 0?i:"");h.albedo!==void 0?h.color=[1,1,1,1]:b.length>=3&&(h.color=[b[0],b[1],b[2],1]),h.emissive=v(g("emission")),h.specular=v(g("specular"));let y=(s=k.descendants(l,"bump")[0])!==null&&s!==void 0?s:k.descendants(l,"displacement")[0];return h.normal=v(y),this.materialIndexById.set(e,this.model.materials.length),this.model.materials.push(h),this.model.materials.length-1}readImage(e){var t,r,i,s;let o=this.imageIndexById.get(e);if(o!==void 0)return o;let a=this.ids.get(e),l=k.child(a,"init_from"),h=((i=(r=(t=k.child(l,"ref"))===null||t===void 0?void 0:t.text)!==null&&r!==void 0?r:l?.text)!==null&&i!==void 0?i:"").trim();if(!a||!h)return;let c=decodeURIComponent((s=h.split(/[\\/]/).pop())!==null&&s!==void 0?s:h);return this.imageIndexById.set(e,this.model.images.length),this.model.images.push({name:c,mimeType:/\.jpe?g$/i.test(c)?"image/jpeg":"image/png",path:h.replace(/^file:\/\/\/?/,"")}),this.model.images.length-1}readAnimations(){var e,t,r;let i=[],s=0;for(let o of k.descendants(k.child(this.collada,"library_animations"),"animation"))for(let a of k.children(o,"channel")){let[l,h]=((e=a.attrs.target)!==null&&e!==void 0?e:"").split("/"),c=this.nodeIndex.byId.get(l),d=this.ref(a.attrs.source);if(c===void 0||!d)continue;let f=k.children(d,"input"),m=this.readSource(this.ref((t=f.find(g=>g.attrs.semantic==="INPUT"))===null||t===void 0?void 0:t.attrs.source)).data,p=this.readSource(this.ref((r=f.find(g=>g.attrs.semantic==="OUTPUT"))===null||r===void 0?void 0:r.attrs.source));if(p.stride!==16||!/^(transform|matrix)/.test(h??"")){s++;continue}i.push(...n.matrixChannels(this.model.nodes[c].name,m,p.data))}s&&console.warn(`COLLADA: ${s} animation channels that are not whole matrices were skipped.`),i.length&&this.model.clips.push(new bt("Animation",i))}ref(e){return e?this.ids.get(e.replace(/^#/,"")):void 0}readSource(e){var t,r;let i=k.child(e,"float_array"),s=k.child(k.child(e,"technique_common"),"accessor");return{data:Float64Array.from(n.numbers((t=i?.text)!==null&&t!==void 0?t:"")),stride:Number((r=s?.attrs.stride)!==null&&r!==void 0?r:1)}}readNames(e){var t,r;let i=(t=k.child(e,"Name_array"))!==null&&t!==void 0?t:k.child(e,"IDREF_array");return((r=i?.text)!==null&&r!==void 0?r:"").trim().split(/\s+/).filter(Boolean)}static numbers(e){let t=[];for(let r of e.split(/\s+/))r&&t.push(Number(r));return t}static rowMajor(e){let t=S.create();for(let r=0;r<4;r++)for(let i=0;i<4;i++)t[i*4+r]=e[r*4+i];return t}static toSkinned(e,t){let r=e.mesh,i=new et(r.vertices,r.normals,r.uvs,r.indices);i.providedNormals=r.providedNormals;let s=new Uint16Array(r.vertices.length*4),o=new Float32Array(r.vertices.length*4);return e.positionOf.forEach((a,l)=>{var h,c,d,f,m;let p=((h=t[a])!==null&&h!==void 0?h:[]).slice().sort((v,_)=>_[1]-v[1]).slice(0,4),g=p.reduce((v,_)=>v+_[1],0);for(let v=0;v<4;v++)s[l*4+v]=(d=(c=p[v])===null||c===void 0?void 0:c[0])!==null&&d!==void 0?d:0,o[l*4+v]=g>0?((m=(f=p[v])===null||f===void 0?void 0:f[1])!==null&&m!==void 0?m:0)/g:v===0?1:0}),i.joints=s,i.weights=o,i}static matrixChannels(e,t,r){let i=t.length,s=new Float32Array(i*3),o=new Float32Array(i*4),a=new Float32Array(i*3),l=S.create(),h=D.create(),c=x.create();for(let f=0;f<i;f++)S.copy(l,n.rowMajor(r.subarray(f*16,f*16+16))),s.set(S.getTranslation(c,l),f*3),S.getRotation(h,l),D.normalize(h,h),f>0&&h[0]*o[f*4-4]+h[1]*o[f*4-3]+h[2]*o[f*4-2]+h[3]*o[f*4-1]<0&&D.scale(h,h,-1),o.set(h,f*4),a.set(S.getScaling(c,l),f*3);let d=Float32Array.from(t);return[{target:e,property:"translation",times:d,values:s,interpolation:"LINEAR"},{target:e,property:"rotation",times:d,values:o,interpolation:"LINEAR"},{target:e,property:"scale",times:d,values:a,interpolation:"LINEAR"}]}};var Vn=class n{static{u(this,"ObjModelParser")}static isObj(e){let t=new Uint8Array(e,0,Math.min(e.byteLength,4096));if(t.includes(0))return!1;let r=new TextDecoder("utf-8").decode(t);return/^\s*v\s+-?[\d.]/m.test(r)&&!r.includes("<COLLADA")}static parse(e){var t,r;let i=[],s=[],o=[],a=[],l="Object",h="",c=null,d=u((_,b)=>{if(_===void 0||_==="")return-1;let y=parseInt(_,10);return Number.isNaN(y)||y===0?-1:y<0?b+y:y-1},"index"),f=u(()=>(c||(c={name:l,material:h,faces:[]},a.push(c)),c),"current");for(let _ of e.split(/\r?\n/)){let b=_.trim();if(!b||b.startsWith("#"))continue;let y=b.split(/\s+/);switch(y[0]){case"v":i.push(Number(y[1])||0,Number(y[2])||0,Number(y[3])||0);break;case"vt":s.push(Number(y[1])||0,Number(y[2])||0);break;case"vn":o.push(Number(y[1])||0,Number(y[2])||0,Number(y[3])||0);break;case"o":case"g":l=y.slice(1).join(" ")||l,c=null;break;case"usemtl":h=y.slice(1).join(" "),c=null;break;case"f":{let E=y.slice(1).map(w=>{let[A,R,L]=w.split("/");return{position:d(A,i.length/3),uv:d(R,s.length/2),normal:d(L,o.length/3)}});E.length>=3&&E.every(w=>w.position>=0&&w.position<i.length/3)&&f().faces.push(E);break}}}let m={nodes:[],meshes:[],skins:[],clips:[],materials:[],images:[],unitScale:1},p=new Map,g=a.filter(_=>_.faces.length>0);if(!g.length)throw new Error("The OBJ file has no faces.");let v=new Map;for(let _ of g)v.set(_.name,((t=v.get(_.name))!==null&&t!==void 0?t:0)+1);for(let _ of g){let b={name:((r=v.get(_.name))!==null&&r!==void 0?r:0)>1&&_.material?`${_.name} (${_.material})`:_.name,parent:-1,translation:x.create(),rotation:D.create(),scale:x.fromValues(1,1,1),mesh:m.meshes.length,material:n.material(m,p,_.material)};m.nodes.push(b),m.meshes.push(n.mesh(_,i,s,o))}return m}static material(e,t,r){let i=t.get(r);if(i!==void 0)return i;let s={name:r||"Default",color:[1,1,1,1]};return e.materials.push(s),t.set(r,e.materials.length-1),e.materials.length-1}static mesh(e,t,r,i){let s=new X([]),o=e.faces.every(l=>l.every(h=>h.normal>=0&&h.normal<i.length/3));s.providedNormals=o;let a=new Map;for(let l of e.faces){let h=l.map(c=>{let d=c.uv>=0&&c.uv<r.length/2?c.uv:-1,f=o?c.normal:-1,m=`${c.position}/${d}/${f}`,p=a.get(m);return p===void 0&&(p=s.vertices.length,a.set(m,p),s.vertices.push(x.fromValues(t[c.position*3],t[c.position*3+1],t[c.position*3+2])),s.uvs.push(d>=0?J.fromValues(r[d*2],1-r[d*2+1]):J.create()),o&&s.normals.push(x.fromValues(i[f*3],i[f*3+1],i[f*3+2]))),p});for(let c=1;c+1<h.length;c++)s.indices.push(h[0],h[c],h[c+1])}return s}};var Po=5120,No=5121,Uo=5122,Oo=5123,Fo=5125,ko=5126,Bo=4;var k0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bs={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},Ts=class n{static{u(this,"GltfAccessorReader")}constructor(e,t){this.doc=e,this.buffers=t}readBufferView(e){var t,r;let i=(t=this.doc.bufferViews)===null||t===void 0?void 0:t[e];if(!i)return;let s=this.buffers[i.buffer];if(!s)return;let o=(r=i.byteOffset)!==null&&r!==void 0?r:0;return s.subarray(o,o+i.byteLength)}readFloat32(e){var t;let r=(t=this.doc.accessors)===null||t===void 0?void 0:t[e];if(!r)return new Float32Array(0);let i=k0[r.type],s=r.count*i,o=new Float32Array(s);return r.bufferView!==void 0&&this.fillFromBufferView(r,i,o),r.sparse&&this.applySparse(r,i,o),o}readIndices(e){var t,r,i,s;let o=(t=this.doc.accessors)===null||t===void 0?void 0:t[e];if(!o||o.bufferView===void 0)return[];let a=(r=this.doc.bufferViews)===null||r===void 0?void 0:r[o.bufferView];if(!a)return[];let l=this.buffers[a.buffer];if(!l)return[];let h=bs[o.componentType];if(!h)return[];let c=a.byteStride&&a.byteStride>0?a.byteStride:h,d=l.byteOffset+((i=a.byteOffset)!==null&&i!==void 0?i:0)+((s=o.byteOffset)!==null&&s!==void 0?s:0),f=new DataView(l.buffer),m=new Array(o.count);for(let p=0;p<o.count;p++)m[p]=n.readComponent(f,d+p*c,o.componentType,!1);return m}readVec2(e){let t=this.readFloat32(e),r=Math.floor(t.length/2),i=new Array(r);for(let s=0;s<r;s++)i[s]=J.fromValues(t[s*2],t[s*2+1]);return i}readVec3(e){let t=this.readFloat32(e),r=Math.floor(t.length/3),i=new Array(r);for(let s=0;s<r;s++)i[s]=x.fromValues(t[s*3],t[s*3+1],t[s*3+2]);return i}readColors(e){var t,r;let i=((r=(t=this.doc.accessors)===null||t===void 0?void 0:t[e])===null||r===void 0?void 0:r.type)==="VEC3"?3:4,s=this.readFloat32(e);return Array.from({length:Math.floor(s.length/i)},(o,a)=>se.fromValues(s[a*i],s[a*i+1],s[a*i+2],i===4?s[a*i+3]:1))}readMat4(e){let t=this.readFloat32(e),r=Math.floor(t.length/16),i=new Array(r);for(let s=0;s<r;s++){let o=S.create(),a=s*16;for(let l=0;l<16;l++)o[l]=t[a+l];i[s]=o}return i}readJoints(e){let t=this.readFloat32(e),r=new Uint16Array(t.length);for(let i=0;i<t.length;i++)r[i]=t[i];return r}fillFromBufferView(e,t,r){var i,s,o;let a=(i=this.doc.bufferViews)===null||i===void 0?void 0:i[e.bufferView];if(!a)return;let l=this.buffers[a.buffer];if(!l)return;let h=bs[e.componentType];if(!h)return;let c=h*t,d=a.byteStride&&a.byteStride>0?a.byteStride:c,f=l.byteOffset+((s=a.byteOffset)!==null&&s!==void 0?s:0)+((o=e.byteOffset)!==null&&o!==void 0?o:0),m=new DataView(l.buffer),p=!!e.normalized;for(let g=0;g<e.count;g++){let v=f+g*d,_=g*t;for(let b=0;b<t;b++)r[_+b]=n.readComponent(m,v+b*h,e.componentType,p)}}applySparse(e,t,r){var i,s,o,a,l,h;let c=e.sparse;if(!c||c.count<=0)return;let d=(i=this.doc.bufferViews)===null||i===void 0?void 0:i[c.indices.bufferView],f=(s=this.doc.bufferViews)===null||s===void 0?void 0:s[c.values.bufferView];if(!d||!f)return;let m=this.buffers[d.buffer],p=this.buffers[f.buffer];if(!m||!p)return;let g=bs[c.indices.componentType],v=bs[e.componentType];if(!g||!v)return;let _=m.byteOffset+((o=d.byteOffset)!==null&&o!==void 0?o:0)+((a=c.indices.byteOffset)!==null&&a!==void 0?a:0),b=p.byteOffset+((l=f.byteOffset)!==null&&l!==void 0?l:0)+((h=c.values.byteOffset)!==null&&h!==void 0?h:0),y=new DataView(m.buffer),E=new DataView(p.buffer),w=!!e.normalized;for(let A=0;A<c.count;A++){let R=n.readComponent(y,_+A*g,c.indices.componentType,!1);if(R<0||R>=e.count)continue;let L=R*t,I=b+A*t*v;for(let P=0;P<t;P++)r[L+P]=n.readComponent(E,I+P*v,e.componentType,w)}}static readComponent(e,t,r,i){switch(r){case 5126:return e.getFloat32(t,!0);case 5121:{let s=e.getUint8(t);return i?s/255:s}case 5120:{let s=e.getInt8(t);return i?Math.max(s/127,-1):s}case 5123:{let s=e.getUint16(t,!0);return i?s/65535:s}case 5122:{let s=e.getInt16(t,!0);return i?Math.max(s/32767,-1):s}case 5125:return e.getUint32(t,!0);default:return 0}}};var Pt=class n{static{u(this,"GltfReader")}static isGlb(e){if(e.byteLength<12)return!1;let t=new DataView(e);return t.getUint32(0,!0)===1179937895&&t.getUint32(4,!0)===2}static isGltf(e){if(e.byteLength<16)return!1;let t=Math.min(e.byteLength,2048),r=new TextDecoder("utf-8").decode(new Uint8Array(e,0,t)).trimStart();return r.startsWith("{")?/"asset"\s*:/.test(r)&&/"version"\s*:\s*"2(\.\d+)?"/.test(r):!1}static isGltfOrGlb(e){return n.isGlb(e)||n.isGltf(e)}static read(e){if(n.isGlb(e))return n.readGlb(e);let t=new TextDecoder("utf-8").decode(e),r=JSON.parse(t);return n.validateVersion(r),{doc:r}}static decodeDataUri(e){if(!e.startsWith("data:"))return null;let t=e.indexOf(",");if(t<0)return null;let r=e.slice(5,t),i=e.slice(t+1),s=r.endsWith(";base64"),o=(s?r.slice(0,-7):r)||"application/octet-stream";if(!s)return{bytes:new TextEncoder().encode(decodeURIComponent(i)),mimeType:o};let a=atob(i),l=new Uint8Array(a.length);for(let h=0;h<a.length;h++)l[h]=a.charCodeAt(h);return{bytes:l,mimeType:o}}static readGlb(e){let t=new DataView(e),r=t.getUint32(4,!0);if(r!==2)throw new Error(`Unsupported GLB version ${r} (expected 2).`);let i=Math.min(t.getUint32(8,!0),e.byteLength),s=12,o,a;for(;s+8<=i;){let l=t.getUint32(s,!0),h=t.getUint32(s+4,!0),c=s+8,d=Math.min(c+l,i);if(h===1313821514&&!o){let f=new Uint8Array(e,c,d-c);o=JSON.parse(new TextDecoder("utf-8").decode(f))}else h===5130562&&!a&&(a=new Uint8Array(e,c,d-c));s=c+l}if(!o)throw new Error("GLB file is missing its JSON chunk.");return n.validateVersion(o),{doc:o,bin:a}}static validateVersion(e){var t;let r=(t=e?.asset)===null||t===void 0?void 0:t.version;if(!r||!r.startsWith("2."))throw new Error(`Unsupported glTF version "${r??"unknown"}" (expected 2.x).`)}};var ph=10497,Hn=class{static{u(this,"GltfParser")}static isGlb(e){return Pt.isGlb(e)}static isGltf(e){return Pt.isGltf(e)}static isGltfOrGlb(e){return Pt.isGltfOrGlb(e)}static parse(e,t={}){let{doc:r,bin:i}=Pt.read(e);return new zo(r,i,t).convert()}},zo=class n{static{u(this,"GltfConverter")}constructor(e,t,r){this.doc=e,this.bin=t,this.options=r,this.model={nodes:[],meshes:[],skins:[],clips:[],materials:[],images:[],unitScale:1},this.meshPrimitives=[],this.nodeMap=new Map,this.buffers=this.resolveBuffers(),this.reader=new Ts(e,this.buffers)}convert(){return this.readImages(),this.readMaterials(),this.readMeshes(),this.readNodes(),this.readSkins(),this.readAnimations(),this.model}resolveBuffers(){var e;return((e=this.doc.buffers)!==null&&e!==void 0?e:[]).map((r,i)=>{if(!r.uri)return i===0?this.bin:void 0;let s=Pt.decodeDataUri(r.uri);return s?s.bytes:void 0})}readImages(){var e,t,r,i,s,o;let a=(e=this.doc.images)!==null&&e!==void 0?e:[];for(let l=0;l<a.length;l++){let h=a[l],c=h.name||`image_${l}`;if(h.bufferView!==void 0){let d=this.reader.readBufferView(h.bufferView),f=d?new Uint8Array(d):void 0;this.model.images.push({name:c,mimeType:h.mimeType||"image/png",data:f})}else if(h.uri){let d=Pt.decodeDataUri(h.uri);d?this.model.images.push({name:c,mimeType:h.mimeType||d.mimeType,data:d.bytes}):this.model.images.push({name:c,mimeType:h.mimeType||n.mimeFromPath(h.uri),path:h.uri})}else this.model.images.push({name:c,mimeType:h.mimeType||"image/png"})}for(let{source:l,sampler:h}of(t=this.doc.textures)!==null&&t!==void 0?t:[]){let c=l===void 0?void 0:this.model.images[l],d=h===void 0||(r=this.doc.samplers)===null||r===void 0?void 0:r[h];c&&((i=c.wrap)!==null&&i!==void 0||(c.wrap=[(s=d?.wrapS)!==null&&s!==void 0?s:ph,(o=d?.wrapT)!==null&&o!==void 0?o:ph]))}}imageIndexOfTexture(e){var t,r;if(e===void 0)return;let i=(r=(t=this.doc.textures)===null||t===void 0?void 0:t[e])===null||r===void 0?void 0:r.source;if(!(i===void 0||i<0||i>=this.model.images.length))return i}readMaterials(){var e,t,r,i,s,o,a,l,h,c,d,f,m;let p=(e=this.doc.materials)!==null&&e!==void 0?e:[];for(let g=0;g<p.length;g++){let v=p[g],_=v.pbrMetallicRoughness,b=(t=_?.baseColorFactor)!==null&&t!==void 0?t:[1,1,1,1],y={name:v.name||`Material_${g}`,color:[b[0],b[1],b[2],b[3]],albedo:this.imageIndexOfTexture((r=_?.baseColorTexture)===null||r===void 0?void 0:r.index),metallicRoughness:this.imageIndexOfTexture((i=_?.metallicRoughnessTexture)===null||i===void 0?void 0:i.index),normal:this.imageIndexOfTexture((s=v.normalTexture)===null||s===void 0?void 0:s.index),ao:this.imageIndexOfTexture((o=v.occlusionTexture)===null||o===void 0?void 0:o.index),emissive:this.imageIndexOfTexture((a=v.emissiveTexture)===null||a===void 0?void 0:a.index),roughness:(l=_?.roughnessFactor)!==null&&l!==void 0?l:1,metallic:(h=_?.metallicFactor)!==null&&h!==void 0?h:_?.metallicRoughnessTexture?1:0,doubleSided:!!v.doubleSided},E=v.emissiveFactor,w=(f=(d=(c=v.extensions)===null||c===void 0?void 0:c.KHR_materials_emissive_strength)===null||d===void 0?void 0:d.emissiveStrength)!==null&&f!==void 0?f:1;E?.some(A=>A>0)&&(y.emissiveFactor=[E[0]*w,E[1]*w,E[2]*w]),v.alphaMode==="MASK"&&(y.alphaCutoff=(m=v.alphaCutoff)!==null&&m!==void 0?m:.5),this.model.materials.push(y)}}readMeshes(){var e,t,r;let i=(e=this.doc.meshes)!==null&&e!==void 0?e:[];for(let s=0;s<i.length;s++){let o=[];for(let a of(t=i[s].primitives)!==null&&t!==void 0?t:[]){let l=(r=a.mode)!==null&&r!==void 0?r:4;if(l!==4){console.warn(`GltfParser: skipping non-triangle primitive mode ${l} in mesh ${s}.`);continue}let h=this.parsePrimitive(a);if(!h)continue;let c=this.model.meshes.length;this.model.meshes.push(h),o.push({meshIndex:c,materialIndex:a.material})}this.meshPrimitives.push(o)}}parsePrimitive(e){let t=e.attributes.POSITION;if(t===void 0)return null;let r=this.reader.readVec3(t);if(!r.length)return null;let i=e.attributes.NORMAL,s=i!==void 0?this.reader.readVec3(i):[],o=e.attributes.TEXCOORD_0,a=o!==void 0?this.reader.readVec2(o):[],l;if(e.indices!==void 0)l=this.reader.readIndices(e.indices);else{l=new Array(r.length);for(let p=0;p<r.length;p++)l[p]=p}let h=e.attributes.JOINTS_0,c=e.attributes.WEIGHTS_0,d;if(h!==void 0&&c!==void 0){let p=new et(r,s,a,l);p.joints=this.reader.readJoints(h),p.weights=this.reader.readFloat32(c),d=p}else d=new X(r,s,a,l);let f=e.attributes.TEXCOORD_1;f!==void 0&&(d.uvs2=this.reader.readVec2(f));let m=e.attributes.COLOR_0;return m!==void 0&&(d.colors=this.reader.readColors(m)),s.length===r.length?d.providedNormals=!0:this.options.flatShading&&(d.flatShading=!0),d}readNodes(){var e,t,r,i,s,o,a,l;let h=(e=this.doc.nodes)!==null&&e!==void 0?e:[];if(!h.length)return;let c=new Int32Array(h.length).fill(-1);for(let v=0;v<h.length;v++)for(let _ of(t=h[v].children)!==null&&t!==void 0?t:[])_>=0&&_<h.length&&(c[_]=v);let d=(r=this.doc.scene)!==null&&r!==void 0?r:0,f=(o=(s=(i=this.doc.scenes)===null||i===void 0?void 0:i[d])===null||s===void 0?void 0:s.nodes)!==null&&o!==void 0?o:[],m=[],p=new Set,g=u(v=>{var _;if(!(p.has(v)||v<0||v>=h.length)){p.add(v),m.push(v);for(let b of(_=h[v].children)!==null&&_!==void 0?_:[])g(b)}},"visit");if(f.length)for(let v of f)g(v);for(let v=0;v<h.length;v++)!p.has(v)&&c[v]===-1&&g(v);for(let v=0;v<h.length;v++)g(v);for(let v of m){let _=h[v],{translation:b,rotation:y,scale:E}=n.decomposeNodeTransform(_),w=c[v]>=0&&(a=this.nodeMap.get(c[v]))!==null&&a!==void 0?a:-1,A=_.mesh!==void 0?(l=this.meshPrimitives[_.mesh])!==null&&l!==void 0?l:[]:[],R=this.model.nodes.length;this.nodeMap.set(v,R);let L={name:_.name||`Node_${v}`,parent:w,translation:b,rotation:y,scale:E};A.length>=1&&(L.mesh=A[0].meshIndex,L.material=A[0].materialIndex,_.skin!==void 0&&(L.skin=_.skin)),this.model.nodes.push(L);for(let I=1;I<A.length;I++){let P={name:`${L.name}_prim_${I}`,parent:R,translation:x.create(),rotation:D.create(),scale:x.fromValues(1,1,1),mesh:A[I].meshIndex,material:A[I].materialIndex,skin:_.skin};this.model.nodes.push(P)}}}readSkins(){var e;let t=(e=this.doc.skins)!==null&&e!==void 0?e:[];for(let r of t){let i=r.joints.map(a=>{var l;return(l=this.nodeMap.get(a))!==null&&l!==void 0?l:0}),s;r.inverseBindMatrices!==void 0?s=this.reader.readMat4(r.inverseBindMatrices):s=i.map(()=>S.create());let o={joints:i,inverseBindMatrices:s};this.model.skins.push(o)}}readAnimations(){var e,t,r,i;let s=(e=this.doc.animations)!==null&&e!==void 0?e:[];for(let o=0;o<s.length;o++){let a=s[o],l=[];for(let h of(t=a.channels)!==null&&t!==void 0?t:[]){let c=h.target.path;if(c!=="translation"&&c!=="rotation"&&c!=="scale"||h.target.node===void 0)continue;let d=this.nodeMap.get(h.target.node);if(d===void 0)continue;let f=(r=a.samplers)===null||r===void 0?void 0:r[h.sampler];if(!f)continue;let m=this.reader.readFloat32(f.input),p=this.reader.readFloat32(f.output),g=(i=f.interpolation)!==null&&i!==void 0?i:"LINEAR";l.push({target:this.model.nodes[d].name,property:c,times:m,values:p,interpolation:g})}l.length&&this.model.clips.push(new bt(a.name||`Animation_${o}`,l))}}static decomposeNodeTransform(e){if(e.matrix&&e.matrix.length===16){let s=S.fromValues(e.matrix[0],e.matrix[1],e.matrix[2],e.matrix[3],e.matrix[4],e.matrix[5],e.matrix[6],e.matrix[7],e.matrix[8],e.matrix[9],e.matrix[10],e.matrix[11],e.matrix[12],e.matrix[13],e.matrix[14],e.matrix[15]),o=S.getTranslation(x.create(),s),a=S.getScaling(x.create(),s),l=a[0]||1,h=a[1]||1,c=a[2]||1,d=ae.fromValues(s[0]/l,s[1]/l,s[2]/l,s[4]/h,s[5]/h,s[6]/h,s[8]/c,s[9]/c,s[10]/c),f=D.normalize(D.create(),D.fromMat3(D.create(),d));return{translation:o,rotation:f,scale:a}}let t=e.translation?x.fromValues(e.translation[0],e.translation[1],e.translation[2]):x.create(),r=e.rotation?D.fromValues(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]):D.create(),i=e.scale?x.fromValues(e.scale[0],e.scale[1],e.scale[2]):x.fromValues(1,1,1);return{translation:t,rotation:r,scale:i}}static mimeFromPath(e){let t=e.toLowerCase();return t.endsWith(".jpg")||t.endsWith(".jpeg")?"image/jpeg":t.endsWith(".webp")?"image/webp":"image/png"}};var Es=class n{static{u(this,"ResourceManager")}constructor(e,t){this.gl=e,this.loader=t,this.objParser=new Qn,this.renderTextures=new Map,this.builtinLoader=new Sr(async r=>{var i;return(i=Yt.of(r))!==null&&i!==void 0?i:r}),this.missingLoader=new Sr(async()=>Yt.of(ue.missing)),this.modelImageLoader={loadText:u(r=>this.loader.loadText(r),"loadText"),loadImage:u(async r=>{let i=mt.parse(r),s=(await this.getModel(i.modelUri)).images[i.index];if(!s)throw new Error(`${r}: the model has no image ${i.index}.`);if(s.data)return createImageBitmap(new Blob([s.data],{type:s.mimeType}));if(s.path&&/^(https?:|\/|\.)/.test(i.modelUri))return this.loader.loadImage(new URL(s.path,new URL(i.modelUri,location.href)).href);throw new Error(`${r}: the image "${s.path}" is a separate file; place the model with instantiateModel's resolveImage.`)},"loadImage")},this.textures=new st({load:u(async r=>{if(Mr.isUri(r))return this.getRenderTexture(r);let i=new Je(this.requireGl(r),r);i.loader=this.imageLoaderFor(r);try{await i.load()}catch(s){console.warn(`Texture ${r} could not be loaded; using the missing texture.`,s),i.loader=this.missingLoader,await i.load()}return i},"load"),dispose:u(r=>{r instanceof Mr||r.destroy()},"dispose")}),this.cubemaps=new st({load:u(async r=>{let i=r.includes("|")?new Ot(this.requireGl(r),r.split("|")):new ws(this.requireGl(r),r,{loadText:u(s=>this.loader.loadText(s),"loadText"),loadImage:u(s=>this.loadImage(s),"loadImage")});return await i.load(),i},"load"),dispose:u(r=>r.destroy(),"dispose")}),this.meshes=new st({load:u(async r=>this.objParser.parse(await this.loader.loadText(r)),"load")}),this.models=new st({load:u(async r=>{let i=await this.loadBinary(r);if(Hn.isGltfOrGlb(i))return Hn.parse(i);if(le.isFbx(i))return Tt.parse(i);if(Gn.isCollada(i))return Gn.parse(new TextDecoder("utf-8").decode(i));if(Vn.isObj(i))return Vn.parse(new TextDecoder("utf-8").decode(i));throw new Error(`${r} is not a model format the engine reads (glTF/GLB, FBX 7.x, COLLADA, OBJ).`)},"load")}),this.props=new st({load:u(async r=>{let{PropSets:i}=await import("./prop-set-EVK4YEZZ.js");return i.load(this.requireGl(r),await this.loadBinary(r),r)},"load"),dispose:u(r=>{this.gl&&import("./prop-set-EVK4YEZZ.js").then(({PropSets:i})=>i.dispose(this.gl,r))},"dispose")}),this.materials=new st({load:u(async r=>{let{MaterialAssets:i}=await import("./material-assets-H7XAJ46N.js");return i.parse(await this.loader.loadText(r),r)},"load")}),this.animations=new st({load:u(async r=>Rr.toClip(Rr.read(await this.loader.loadText(r))),"load")}),this.shaders=new st({load:u(async r=>{var i;return(i=Ne[r])!==null&&i!==void 0?i:this.loader.loadText(r)},"load")})}static cubemapKey(e){let{right:t,left:r,up:i,bottom:s,front:o,back:a}=e;return[t,r,i,s,o,a].join("|")}async getTexture(e){return n.peekValue(await this.textures.acquire(e))}async getCubemap(e){return n.peekValue(await this.cubemaps.acquire(n.cubemapKey(e)))}async getCubemapFile(e){return n.peekValue(await this.cubemaps.acquire(e))}getRenderTexture(e){let t=Mr.uriOf(e),r=this.renderTextures.get(t);return r||(r=new Mr(this.requireGl(t),t),this.renderTextures.set(t,r)),r}getWhiteCubemap(){let e=ue.white;return this.getCubemap({right:e,left:e,up:e,bottom:e,front:e,back:e})}async getMesh(e){return n.peekValue(await this.meshes.acquire(e))}async getModel(e){return n.peekValue(await this.models.acquire(e.split("#")[0]))}async getAnimation(e){return n.peekValue(await this.animations.acquire(e))}async getProp(e){return n.peekValue(await this.props.acquire(e))}async loadBinary(e){if(this.loader.loadBinary)return this.loader.loadBinary(e);let t=await fetch(e);if(!t.ok)throw new Error(`Failed to load ${e} (HTTP ${t.status})`);return t.arrayBuffer()}async loadImage(e){return this.imageLoaderFor(e).loadImage(e)}imageLoaderFor(e){var t;return Yt.of(e)?this.builtinLoader:((t=mt.parse(e))===null||t===void 0?void 0:t.kind)==="image"?this.modelImageLoader:this.loader}async getShader(e){return n.peekValue(await this.shaders.acquire(e))}static peekValue(e){return e.release(),e.value}setLoader(e){this.loader=e}getLoader(){return this.loader}stats(){return{textures:this.textures.stats(),cubemaps:this.cubemaps.stats(),meshes:this.meshes.stats(),shaders:this.shaders.stats(),models:this.models.stats(),props:this.props.stats(),materials:this.materials.stats(),animations:this.animations.stats()}}trim(){return this.textures.trim()+this.cubemaps.trim()+this.meshes.trim()+this.shaders.trim()+this.models.trim()+this.props.trim()+this.materials.trim()+this.animations.trim()}dispose(){this.textures.clear(),this.cubemaps.clear(),this.meshes.clear(),this.shaders.clear(),this.models.clear(),this.props.clear(),this.materials.clear(),this.animations.clear();for(let e of this.renderTextures.values())e.destroy();this.renderTextures.clear()}requireGl(e){if(!this.gl)throw new Error(`Cannot load ${e}: no WebGL context is known yet.`);return this.gl}};var rn=class n{static{u(this,"PropVersions")}static of(e){var t;return(t=n.versions.get(e))!==null&&t!==void 0?t:0}static changed(e){n.versions.set(e,n.of(e)+1),n.total++}};rn.versions=new Map;rn.total=0;var B=class n{static{u(this,"Resources")}static for(e){let t=e??n.currentGl;e&&(n.currentGl=e);let r=n.managers.get(t);return r||(r=new Es(t,n.loader),n.managers.set(t,r)),r}static setLoader(e){n.customLoader=e;for(let t of n.managers.values())t.setLoader(n.loader)}static setUriResolver(e){n.uriResolver=e}static async resolveUri(e){let t=Yt.of(e);return t||(n.uriResolver?await n.uriResolver(e):e)}static releaseContext(e){let t=n.managers.get(e);t&&(t.dispose(),n.managers.delete(e),n.currentGl===e&&(n.currentGl=null))}static forgetTexture(e){let t=e.textureUri;if(t){for(let r of n.managers.values())if(r.textures.remove(t,e))return}}static async reloadCubemap(e){await Promise.all([...n.managers.values()].map(t=>{var r;return(r=t.cubemaps.peek(e))===null||r===void 0?void 0:r.load()})),xr.changed(e)}static reloadProp(e){for(let t of n.managers.values())t.props.remove(e);rn.changed(e)}static trim(){let e=0;for(let t of n.managers.values())e+=t.trim();return e}static stats(){return[...n.managers.values()].map(e=>e.stats())}static clear(){for(let e of n.managers.values())e.dispose();n.managers.clear(),n.currentGl=null}static get loader(){var e;return(e=n.customLoader)!==null&&e!==void 0?e:n.defaultLoader}};B.managers=new Map;B.currentGl=null;B.uriResolver=null;B.customLoader=null;B.defaultLoader=new Sr(n=>B.resolveUri(n));var gt=class n extends ke{static{u(this,"LitMaterial")}constructor(){super(),this._className="LitMaterial",this.specularStrength=.5,this.roughness=.01,this.normalMapStrength=.1,this.reflection=0,this.metallic=0,this.emissiveColor=new T(0,0,0,1),this.emissiveStrength=1}toJsonObject(){var e;return{...super.toJsonObject(),normalTex:(e=this.normalTex)===null||e===void 0?void 0:e.toJsonObject(),...this.extraMapsToJson(),specularStrength:this.specularStrength,roughness:this.roughness,normalMapStrength:this.normalMapStrength,reflection:this.reflection,metallic:this.metallic,emissiveColor:this.emissiveColor.toJsonObject(),emissiveStrength:this.emissiveStrength}}extraMapsToJson(){let e={};for(let t of n.extraMapKeys()){let r=this[t];r&&r.textureUri!==n.EXTRA_MAP_DEFAULTS[t]&&(e[t]=r.toJsonObject())}return e}async extraMapsFromJson(e){for(let t of n.extraMapKeys()){let r=e?.[t];if(!r?.url||r.url===n.EXTRA_MAP_DEFAULTS[t])continue;let i=await B.for().getTexture(r.url);i.fromJson(r),this[t]=i}}static extraMapKeys(){return Object.keys(n.EXTRA_MAP_DEFAULTS)}async fromJson(e){var t,r,i,s,o,a,l;await super.fromJson(e),!((t=e.normalTex)===null||t===void 0)&&t.url&&(this.normalTex=await B.for().getTexture(e.normalTex.url),this.normalTex.fromJson(e.normalTex)),await this.extraMapsFromJson(e),this.specularStrength=(r=e.specularStrength)!==null&&r!==void 0?r:this.specularStrength,this.roughness=(i=e.roughness)!==null&&i!==void 0?i:this.roughness,this.normalMapStrength=(s=e.normalMapStrength)!==null&&s!==void 0?s:this.normalMapStrength,this.reflection=(o=e.reflection)!==null&&o!==void 0?o:this.reflection,this.metallic=(a=e.metallic)!==null&&a!==void 0?a:this.metallic,e.emissiveColor&&this.emissiveColor.fromJson(e.emissiveColor),this.emissiveStrength=(l=e.emissiveStrength)!==null&&l!==void 0?l:this.emissiveStrength}static instanciate(){return new n}destroy(){super.destroy(),this.normalTex&&this.normalTex.destroy()}};gt.inspector={namespace:"material",fields:{roughness:{header:"Surface",order:1,range:{min:0,max:1,step:.01},unit:"%",tooltip:"0%: polished, with small sharp highlights; 100%: matt"},metallic:{header:"Surface",order:2,range:{min:0,max:1,step:.01},unit:"%"},reflection:{header:"Surface",order:3,range:{min:0,max:1,step:.01},unit:"%",tooltip:"How much it mirrors the sky and the reflection probes"},specularStrength:{header:"Surface",order:4,range:{min:0,max:2,step:.01},unit:"%",label:"Shine",tooltip:"How strong the lights' highlights are"},normalMapStrength:{header:"Surface",order:5,range:{min:0,max:3,step:.01},unit:"%",label:"Relief",tooltip:"How deep the relief texture looks"},emissiveColor:{header:"Own light",order:6,label:"Colour",tooltip:"What shines by itself, also in the dark: a flame, a lit window. Black: nothing"},emissiveStrength:{header:"Own light",order:7,range:{min:0,max:20,step:.1},unit:"\xD7",label:"Strength",tooltip:"Of the colour and of the own light texture. Over 1 it glows, with bloom"}}};gt.EXTRA_MAP_DEFAULTS={specularTex:ue.white,roughnessTex:ue.white,metallicRoughnessTex:ue.white,aoTex:ue.white,emissiveTex:ue.black};var B0="OPRP",lU=1,hU=12,Et=class extends Error{static{u(this,"PropBinError")}},As=class{static{u(this,"PropBinFile")}static read(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.byteOffset%4!==0&&(t=t.slice()),t.byteLength<12)throw new Et("Too short for a baked prop.");if(String.fromCharCode(t[0],t[1],t[2],t[3])!==B0)throw new Et("Not a baked prop.");let i=new DataView(t.buffer,t.byteOffset,t.byteLength),s=i.getUint32(4,!0);if(s>1)throw new Et(`Baked prop version ${s} is newer than this reader.`);let o=i.getUint32(8,!0);if(12+o>t.byteLength)throw new Et("The header runs past the end of the file.");let a;try{a=JSON.parse(new TextDecoder().decode(t.subarray(12,12+o)))}catch{throw new Et("The header is not valid JSON.")}if(a.vertexFloats!==12)throw new Et(`Unknown vertex format (${a.vertexFloats} floats).`);let l=u((m,p)=>{if(m%4!==0||m<12||m+p>t.byteLength)throw new Et("A block lies outside the file.")},"block");l(a.vertices.offset,a.vertices.count*4);let h=a.indices.type==="u16"?2:4;l(a.indices.offset,a.indices.count*h);let c=new Float32Array(t.buffer,t.byteOffset+a.vertices.offset,a.vertices.count),d=a.indices.type==="u16"?new Uint16Array(t.buffer,t.byteOffset+a.indices.offset,a.indices.count):new Uint32Array(t.buffer,t.byteOffset+a.indices.offset,a.indices.count),f=a.vertices.count/12;for(let m of a.meshes)if(m.firstVertex+m.vertexCount>f||m.firstIndex+m.indexCount>a.indices.count)throw new Et("A mesh lies outside its blocks.");return{header:a,vertices:c,indices:d,mesh(m,p){let g=a.meshes.find(v=>v.variant===m&&v.lod===p);return g?{vertices:c.subarray(g.firstVertex*12,(g.firstVertex+g.vertexCount)*12),indices:d.subarray(g.firstIndex,g.firstIndex+g.indexCount)}:null},texture(m){let p=a.textures[m];return!p||p.offset+p.length>t.byteLength?null:t.subarray(p.offset,p.offset+p.length)}}}};var vh=class n{static{u(this,"PropSets")}static mesh(e,t,r){if(!e.lods.length)return null;let i=e.lods[(t%e.lods.length+e.lods.length)%e.lods.length];for(let s=Math.min(r,i.length-1);s>=0;s--)if(i[s])return i[s];return null}static lodAt(e,t){let r=0;for(let i=0;i<e.lod.length&&i+1<e.levels;i++)t>=e.lod[i]&&(r=i+1);return r}static fromBin(e,t){let r=e.header,i=[];for(let o=0;o<r.variants;o++){let a=[];for(let l=0;l<r.levels;l++){let h=e.mesh(o,l);h&&(a[l]=Dr.fromInterleaved(h.vertices,h.indices))}a.length&&i.push(a)}let s=new gt;return s.color=new T(1,1,1,1),s.specularStrength=.05,s.roughness=.9,{uri:t,header:r,lods:i,texture:null,normal:null,material:s}}static async loadTexture(e,t,r){await Promise.all([n.binTexture(e,r,t.uri,"albedo").then(i=>{i&&(t.material.mainTex=t.texture=i)}),n.binTexture(e,r,t.uri,"normal").then(i=>{i&&(t.material.normalTex=t.normal=i)})])}static async load(e,t,r){let i=As.read(t),s=n.fromBin(i,r);try{await n.loadTexture(e,s,i)}catch(o){console.warn(`Prop ${r}: its texture could not be read; drawn untextured.`,o)}return s}static dispose(e,t){var r,i,s,o;for(let a of t.lods)for(let l of a)l&&lr.release(e,l);if((r=t.texture)===null||r===void 0||r.destroy(),(i=t.normal)===null||i===void 0||i.destroy(),!!t.impostor){for(let a of t.impostor.meshes)lr.release(e,a);(s=t.impostor.material.mainTex)===null||s===void 0||s.destroy(),(o=t.impostor.material.normalTex)===null||o===void 0||o.destroy()}}static async binTexture(e,t,r,i){var s;let o=t.texture(i),a=t.header.textures[i];if(!o||!a)return null;let l=o.slice(),h={loadText:u(()=>Promise.reject(new Error("A prop texture has no text.")),"loadText"),loadImage:u(async()=>await createImageBitmap(new Blob([l],{type:a.mime||"image/png"})),"loadImage")},c=new Je(e,`${r}#${i}`);c.loader=h,c.wrapS=$e.CLAMP_TO_EDGE,c.wrapT=t.header.repeatsUp?$e.REPEAT:$e.CLAMP_TO_EDGE,await c.load();let d=i==="albedo"&&(s=t.header.alphaCutoff)!==null&&s!==void 0?s:0;return d>0&&c.glTexture&&ys.mipmaps(e,c.glTexture,c.width,c.height,d),c}};export{me as a,ae as b,S as c,x as d,se as e,D as f,J as g,At as h,La as i,St as j,H as k,jn as l,$n as m,X as n,Se as o,Qn as p,Mt as q,lt as r,T as s,Pr as t,Da as u,Pa as v,$ as w,ge as x,Hs as y,Na as z,Ia as A,Dr as B,q as C,Xs as D,Zn as E,Nr as F,ye as G,Ua as H,Qe as I,W as J,ir as K,or as L,ve as M,Ys as N,sr as O,Ws as P,ei as Q,Ur as R,on as S,Js as T,Me as U,Ve as V,Re as W,Ce as X,ce as Y,We as Z,Fe as _,Oa as $,Q as aa,ti as ba,ri as ca,Fa as da,an as ea,ln as fa,hn as ga,ni as ha,ka as ia,_e as ja,ie as ka,M as la,ii as ma,Nt as na,ht as oa,Or as pa,Fr as qa,si as ra,za as sa,Ga as ta,Ze as ua,ne as va,De as wa,Pe as xa,oi as ya,Ks as za,Ha as Aa,js as Ba,Zv as Ca,Xa as Da,ct as Ea,et as Fa,ar as Ga,tt as Ha,of as Ia,lr as Ja,hr as Ka,V as La,ut as Ma,Z as Na,be as Oa,oe as Pa,rt as Qa,Ut as Ra,ci as Sa,cr as Ta,ui as Ua,Br as Va,Qs as Wa,C as Xa,Zs as Ya,Ft as Za,dt as _a,cf as $a,Ja as ab,di as bb,Ne as cb,G as db,ft as eb,mi as fb,zr as gb,kt as hb,Gr as ib,dr as jb,Bt as kb,qe as lb,fn as mb,Gt as nb,Vt as ob,gi as pb,io as qb,Vr as rb,_i as sb,mr as tb,Ht as ub,_f as vb,Hr as wb,wi as xb,pr as yb,Xt as zb,Wt as Ab,mt as Bb,Te as Cb,pn as Db,nl as Eb,gr as Fb,ue as Gb,Yt as Hb,ke as Ib,gt as Jb,yi as Kb,bi as Lb,Xr as Mb,sl as Nb,ol as Ob,al as Pb,ll as Qb,hl as Rb,cl as Sb,xe as Tb,ul as Ub,pt as Vb,Rt as Wb,vt as Xb,Ei as Yb,fe as Zb,ao as _b,Ee as $b,Ai as ac,Wr as bc,Mi as cc,Si as dc,Ri as ec,Ci as fc,xn as gc,Jt as hc,xr as ic,Yr as jc,yn as kc,Ii as lc,Di as mc,Pi as nc,qt as oc,Be as pc,pe as qc,bn as rc,_t as sc,wl as tc,yl as uc,Tl as vc,El as wc,Al as xc,K as yc,Jf as zc,vr as Ac,Ni as Bc,wr as Cc,Ui as Dc,yr as Ec,Oi as Fc,Fi as Gc,Tn as Hc,Ue as Ic,Jr as Jc,nt as Kc,En as Lc,Ct as Mc,ki as Nc,it as Oc,qr as Pc,An as Qc,Sn as Rc,Lt as Sc,Mn as Tc,Rn as Uc,Kr as Vc,jr as Wc,Bi as Xc,zi as Yc,Hi as Zc,Xi as _c,tS as $c,Kt as ad,jt as bd,Dl as cd,Wi as dd,$t as ed,He as fd,Ae as gd,Cn as hd,xt as id,wt as jd,Qt as kd,Zt as ld,er as md,de as nd,Yi as od,Ln as pd,uo as qd,fo as rd,Ul as sd,Ji as td,qi as ud,In as vd,Ki as wd,Dn as xd,ji as yd,ze as zd,je as Ad,$r as Bd,br as Cd,Pn as Dd,Qi as Ed,Zi as Fd,Tr as Gd,Qr as Hd,es as Id,b3 as Jd,tr as Kd,ts as Ld,rs as Md,Er as Nd,ns as Od,is as Pd,as as Qd,ls as Rd,hs as Sd,cs as Td,Ar as Ud,Un as Vd,us as Wd,ds as Xd,en as Yd,It as Zd,fs as _d,ms as $d,wo as ae,ps as be,gs as ce,_s as de,To as ee,On as fe,ur as ge,Fn as he,Zl as ie,eh as je,st as ke,Sr as le,th as me,Eo as ne,ih as oe,tn as pe,JI as qe,qI as re,KI as se,jI as te,$I as ue,QI as ve,ZI as we,eD as xe,tD as ye,rD as ze,nD as Ae,iD as Be,sD as Ce,oD as De,aD as Ee,D0 as Fe,uD as Ge,re as He,he as Ie,$e as Je,Le as Ke,Je as Le,Ot as Me,ws as Ne,Ro as Oe,Mr as Pe,hh as Qe,ys as Re,_P as Se,ch as Te,bt as Ue,uh as Ve,PP as We,zn as Xe,Rr as Ye,le as Ze,Tt as _e,k as $e,Gn as af,Vn as bf,Po as cf,No as df,Uo as ef,Oo as ff,Fo as gf,ko as hf,Bo as if,Ts as jf,Pt as kf,Hn as lf,B0 as mf,lU as nf,hU as of,Et as pf,As as qf,vh as rf,Es as sf,rn as tf,B as uf};
