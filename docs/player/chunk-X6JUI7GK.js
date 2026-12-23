import{a as Vt,b as Fs}from"./chunk-DZ3GM4IW.js";import{a as u,b as cr}from"./chunk-XUSV3KOD.js";var k=1e-6,K=typeof Float32Array<"u"?Float32Array:Array,Ie=Math.random,Os="zyx";function ke(i){return i>=0?Math.round(i):i%.5===0?Math.floor(i):Math.round(i)}u(ke,"round");var $d=Math.PI/180,Qd=180/Math.PI;var Ae={};cr(Ae,{add:()=>ml,adjoint:()=>el,clone:()=>Ja,copy:()=>qa,create:()=>Nn,determinant:()=>tl,equals:()=>_l,exactEquals:()=>gl,frob:()=>fl,fromMat2d:()=>ll,fromMat4:()=>Ya,fromQuat:()=>hl,fromRotation:()=>ol,fromScaling:()=>al,fromTranslation:()=>sl,fromValues:()=>Ka,identity:()=>$a,invert:()=>Za,mul:()=>xl,multiply:()=>ks,multiplyScalar:()=>pl,multiplyScalarAndAdd:()=>vl,normalFromMat4:()=>cl,projection:()=>ul,rotate:()=>il,scale:()=>nl,set:()=>ja,str:()=>dl,sub:()=>wl,subtract:()=>Bs,translate:()=>rl,transpose:()=>Qa});function Nn(){var i=new K(9);return K!=Float32Array&&(i[1]=0,i[2]=0,i[3]=0,i[5]=0,i[6]=0,i[7]=0),i[0]=1,i[4]=1,i[8]=1,i}u(Nn,"create");function Ya(i,e){return i[0]=e[0],i[1]=e[1],i[2]=e[2],i[3]=e[4],i[4]=e[5],i[5]=e[6],i[6]=e[8],i[7]=e[9],i[8]=e[10],i}u(Ya,"fromMat4");function Ja(i){var e=new K(9);return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e}u(Ja,"clone");function qa(i,e){return i[0]=e[0],i[1]=e[1],i[2]=e[2],i[3]=e[3],i[4]=e[4],i[5]=e[5],i[6]=e[6],i[7]=e[7],i[8]=e[8],i}u(qa,"copy");function Ka(i,e,t,r,n,s,o,a,l){var h=new K(9);return h[0]=i,h[1]=e,h[2]=t,h[3]=r,h[4]=n,h[5]=s,h[6]=o,h[7]=a,h[8]=l,h}u(Ka,"fromValues");function ja(i,e,t,r,n,s,o,a,l,h){return i[0]=e,i[1]=t,i[2]=r,i[3]=n,i[4]=s,i[5]=o,i[6]=a,i[7]=l,i[8]=h,i}u(ja,"set");function $a(i){return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=1,i[5]=0,i[6]=0,i[7]=0,i[8]=1,i}u($a,"identity");function Qa(i,e){if(i===e){var t=e[1],r=e[2],n=e[5];i[1]=e[3],i[2]=e[6],i[3]=t,i[5]=e[7],i[6]=r,i[7]=n}else i[0]=e[0],i[1]=e[3],i[2]=e[6],i[3]=e[1],i[4]=e[4],i[5]=e[7],i[6]=e[2],i[7]=e[5],i[8]=e[8];return i}u(Qa,"transpose");function Za(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=c*o-a*h,f=-c*s+a*l,m=h*s-o*l,p=t*d+r*f+n*m;return p?(p=1/p,i[0]=d*p,i[1]=(-c*r+n*h)*p,i[2]=(a*r-n*o)*p,i[3]=f*p,i[4]=(c*t-n*l)*p,i[5]=(-a*t+n*s)*p,i[6]=m*p,i[7]=(-h*t+r*l)*p,i[8]=(o*t-r*s)*p,i):null}u(Za,"invert");function el(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return i[0]=o*c-a*h,i[1]=n*h-r*c,i[2]=r*a-n*o,i[3]=a*l-s*c,i[4]=t*c-n*l,i[5]=n*s-t*a,i[6]=s*h-o*l,i[7]=r*l-t*h,i[8]=t*o-r*s,i}u(el,"adjoint");function tl(i){var e=i[0],t=i[1],r=i[2],n=i[3],s=i[4],o=i[5],a=i[6],l=i[7],h=i[8];return e*(h*s-o*l)+t*(-h*n+o*a)+r*(l*n-s*a)}u(tl,"determinant");function ks(i,e,t){var r=e[0],n=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],f=t[0],m=t[1],p=t[2],v=t[3],g=t[4],_=t[5],T=t[6],w=t[7],b=t[8];return i[0]=f*r+m*o+p*h,i[1]=f*n+m*a+p*c,i[2]=f*s+m*l+p*d,i[3]=v*r+g*o+_*h,i[4]=v*n+g*a+_*c,i[5]=v*s+g*l+_*d,i[6]=T*r+w*o+b*h,i[7]=T*n+w*a+b*c,i[8]=T*s+w*l+b*d,i}u(ks,"multiply");function rl(i,e,t){var r=e[0],n=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],f=t[0],m=t[1];return i[0]=r,i[1]=n,i[2]=s,i[3]=o,i[4]=a,i[5]=l,i[6]=f*r+m*o+h,i[7]=f*n+m*a+c,i[8]=f*s+m*l+d,i}u(rl,"translate");function il(i,e,t){var r=e[0],n=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],f=Math.sin(t),m=Math.cos(t);return i[0]=m*r+f*o,i[1]=m*n+f*a,i[2]=m*s+f*l,i[3]=m*o-f*r,i[4]=m*a-f*n,i[5]=m*l-f*s,i[6]=h,i[7]=c,i[8]=d,i}u(il,"rotate");function nl(i,e,t){var r=t[0],n=t[1];return i[0]=r*e[0],i[1]=r*e[1],i[2]=r*e[2],i[3]=n*e[3],i[4]=n*e[4],i[5]=n*e[5],i[6]=e[6],i[7]=e[7],i[8]=e[8],i}u(nl,"scale");function sl(i,e){return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=1,i[5]=0,i[6]=e[0],i[7]=e[1],i[8]=1,i}u(sl,"fromTranslation");function ol(i,e){var t=Math.sin(e),r=Math.cos(e);return i[0]=r,i[1]=t,i[2]=0,i[3]=-t,i[4]=r,i[5]=0,i[6]=0,i[7]=0,i[8]=1,i}u(ol,"fromRotation");function al(i,e){return i[0]=e[0],i[1]=0,i[2]=0,i[3]=0,i[4]=e[1],i[5]=0,i[6]=0,i[7]=0,i[8]=1,i}u(al,"fromScaling");function ll(i,e){return i[0]=e[0],i[1]=e[1],i[2]=0,i[3]=e[2],i[4]=e[3],i[5]=0,i[6]=e[4],i[7]=e[5],i[8]=1,i}u(ll,"fromMat2d");function hl(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=t+t,a=r+r,l=n+n,h=t*o,c=r*o,d=r*a,f=n*o,m=n*a,p=n*l,v=s*o,g=s*a,_=s*l;return i[0]=1-d-p,i[3]=c-_,i[6]=f+g,i[1]=c+_,i[4]=1-h-p,i[7]=m-v,i[2]=f-g,i[5]=m+v,i[8]=1-h-d,i}u(hl,"fromQuat");function cl(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],f=e[10],m=e[11],p=e[12],v=e[13],g=e[14],_=e[15],T=t*a-r*o,w=t*l-n*o,b=t*h-s*o,E=r*l-n*a,A=r*h-s*a,R=n*h-s*l,I=c*v-d*p,P=c*g-f*p,D=c*_-m*p,F=d*g-f*v,z=d*_-m*v,B=f*_-m*g,U=T*B-w*z+b*F+E*D-A*P+R*I;return U?(U=1/U,i[0]=(a*B-l*z+h*F)*U,i[1]=(l*D-o*B-h*P)*U,i[2]=(o*z-a*D+h*I)*U,i[3]=(n*z-r*B-s*F)*U,i[4]=(t*B-n*D+s*P)*U,i[5]=(r*D-t*z-s*I)*U,i[6]=(v*R-g*A+_*E)*U,i[7]=(g*b-p*R-_*w)*U,i[8]=(p*A-v*b+_*T)*U,i):null}u(cl,"normalFromMat4");function ul(i,e,t){return i[0]=2/e,i[1]=0,i[2]=0,i[3]=0,i[4]=-2/t,i[5]=0,i[6]=-1,i[7]=1,i[8]=1,i}u(ul,"projection");function dl(i){return"mat3("+i[0]+", "+i[1]+", "+i[2]+", "+i[3]+", "+i[4]+", "+i[5]+", "+i[6]+", "+i[7]+", "+i[8]+")"}u(dl,"str");function fl(i){return Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]+i[3]*i[3]+i[4]*i[4]+i[5]*i[5]+i[6]*i[6]+i[7]*i[7]+i[8]*i[8])}u(fl,"frob");function ml(i,e,t){return i[0]=e[0]+t[0],i[1]=e[1]+t[1],i[2]=e[2]+t[2],i[3]=e[3]+t[3],i[4]=e[4]+t[4],i[5]=e[5]+t[5],i[6]=e[6]+t[6],i[7]=e[7]+t[7],i[8]=e[8]+t[8],i}u(ml,"add");function Bs(i,e,t){return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i[2]=e[2]-t[2],i[3]=e[3]-t[3],i[4]=e[4]-t[4],i[5]=e[5]-t[5],i[6]=e[6]-t[6],i[7]=e[7]-t[7],i[8]=e[8]-t[8],i}u(Bs,"subtract");function pl(i,e,t){return i[0]=e[0]*t,i[1]=e[1]*t,i[2]=e[2]*t,i[3]=e[3]*t,i[4]=e[4]*t,i[5]=e[5]*t,i[6]=e[6]*t,i[7]=e[7]*t,i[8]=e[8]*t,i}u(pl,"multiplyScalar");function vl(i,e,t,r){return i[0]=e[0]+t[0]*r,i[1]=e[1]+t[1]*r,i[2]=e[2]+t[2]*r,i[3]=e[3]+t[3]*r,i[4]=e[4]+t[4]*r,i[5]=e[5]+t[5]*r,i[6]=e[6]+t[6]*r,i[7]=e[7]+t[7]*r,i[8]=e[8]+t[8]*r,i}u(vl,"multiplyScalarAndAdd");function gl(i,e){return i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2]&&i[3]===e[3]&&i[4]===e[4]&&i[5]===e[5]&&i[6]===e[6]&&i[7]===e[7]&&i[8]===e[8]}u(gl,"exactEquals");function _l(i,e){var t=i[0],r=i[1],n=i[2],s=i[3],o=i[4],a=i[5],l=i[6],h=i[7],c=i[8],d=e[0],f=e[1],m=e[2],p=e[3],v=e[4],g=e[5],_=e[6],T=e[7],w=e[8];return Math.abs(t-d)<=k*Math.max(1,Math.abs(t),Math.abs(d))&&Math.abs(r-f)<=k*Math.max(1,Math.abs(r),Math.abs(f))&&Math.abs(n-m)<=k*Math.max(1,Math.abs(n),Math.abs(m))&&Math.abs(s-p)<=k*Math.max(1,Math.abs(s),Math.abs(p))&&Math.abs(o-v)<=k*Math.max(1,Math.abs(o),Math.abs(v))&&Math.abs(a-g)<=k*Math.max(1,Math.abs(a),Math.abs(g))&&Math.abs(l-_)<=k*Math.max(1,Math.abs(l),Math.abs(_))&&Math.abs(h-T)<=k*Math.max(1,Math.abs(h),Math.abs(T))&&Math.abs(c-w)<=k*Math.max(1,Math.abs(c),Math.abs(w))}u(_l,"equals");var xl=ks,wl=Bs;var S={};cr(S,{add:()=>sh,adjoint:()=>Rl,clone:()=>Tl,copy:()=>El,create:()=>yl,decompose:()=>Wl,determinant:()=>Il,equals:()=>hh,exactEquals:()=>lh,frob:()=>nh,fromQuat:()=>ql,fromQuat2:()=>Vl,fromRotation:()=>kl,fromRotationTranslation:()=>Vs,fromRotationTranslationScale:()=>Yl,fromRotationTranslationScaleOrigin:()=>Jl,fromScaling:()=>Ol,fromTranslation:()=>Fl,fromValues:()=>bl,fromXRotation:()=>Bl,fromYRotation:()=>zl,fromZRotation:()=>Gl,frustum:()=>Kl,getRotation:()=>Xl,getScaling:()=>Hs,getTranslation:()=>Hl,identity:()=>zs,invert:()=>Ml,lookAt:()=>th,mul:()=>ch,multiply:()=>Gs,multiplyScalar:()=>oh,multiplyScalarAndAdd:()=>ah,ortho:()=>Zl,orthoNO:()=>Ws,orthoZO:()=>eh,perspective:()=>jl,perspectiveFromFieldOfView:()=>Ql,perspectiveNO:()=>Xs,perspectiveZO:()=>$l,rotate:()=>Dl,rotateX:()=>Pl,rotateY:()=>Ul,rotateZ:()=>Nl,scale:()=>Ll,set:()=>Al,str:()=>ih,sub:()=>uh,subtract:()=>Ys,targetTo:()=>rh,translate:()=>Cl,transpose:()=>Sl});function yl(){var i=new K(16);return K!=Float32Array&&(i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0),i[0]=1,i[5]=1,i[10]=1,i[15]=1,i}u(yl,"create");function Tl(i){var e=new K(16);return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],e}u(Tl,"clone");function El(i,e){return i[0]=e[0],i[1]=e[1],i[2]=e[2],i[3]=e[3],i[4]=e[4],i[5]=e[5],i[6]=e[6],i[7]=e[7],i[8]=e[8],i[9]=e[9],i[10]=e[10],i[11]=e[11],i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15],i}u(El,"copy");function bl(i,e,t,r,n,s,o,a,l,h,c,d,f,m,p,v){var g=new K(16);return g[0]=i,g[1]=e,g[2]=t,g[3]=r,g[4]=n,g[5]=s,g[6]=o,g[7]=a,g[8]=l,g[9]=h,g[10]=c,g[11]=d,g[12]=f,g[13]=m,g[14]=p,g[15]=v,g}u(bl,"fromValues");function Al(i,e,t,r,n,s,o,a,l,h,c,d,f,m,p,v,g){return i[0]=e,i[1]=t,i[2]=r,i[3]=n,i[4]=s,i[5]=o,i[6]=a,i[7]=l,i[8]=h,i[9]=c,i[10]=d,i[11]=f,i[12]=m,i[13]=p,i[14]=v,i[15]=g,i}u(Al,"set");function zs(i){return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}u(zs,"identity");function Sl(i,e){if(i===e){var t=e[1],r=e[2],n=e[3],s=e[6],o=e[7],a=e[11];i[1]=e[4],i[2]=e[8],i[3]=e[12],i[4]=t,i[6]=e[9],i[7]=e[13],i[8]=r,i[9]=s,i[11]=e[14],i[12]=n,i[13]=o,i[14]=a}else i[0]=e[0],i[1]=e[4],i[2]=e[8],i[3]=e[12],i[4]=e[1],i[5]=e[5],i[6]=e[9],i[7]=e[13],i[8]=e[2],i[9]=e[6],i[10]=e[10],i[11]=e[14],i[12]=e[3],i[13]=e[7],i[14]=e[11],i[15]=e[15];return i}u(Sl,"transpose");function Ml(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],f=e[10],m=e[11],p=e[12],v=e[13],g=e[14],_=e[15],T=t*a-r*o,w=t*l-n*o,b=t*h-s*o,E=r*l-n*a,A=r*h-s*a,R=n*h-s*l,I=c*v-d*p,P=c*g-f*p,D=c*_-m*p,F=d*g-f*v,z=d*_-m*v,B=f*_-m*g,U=T*B-w*z+b*F+E*D-A*P+R*I;return U?(U=1/U,i[0]=(a*B-l*z+h*F)*U,i[1]=(n*z-r*B-s*F)*U,i[2]=(v*R-g*A+_*E)*U,i[3]=(f*A-d*R-m*E)*U,i[4]=(l*D-o*B-h*P)*U,i[5]=(t*B-n*D+s*P)*U,i[6]=(g*b-p*R-_*w)*U,i[7]=(c*R-f*b+m*w)*U,i[8]=(o*z-a*D+h*I)*U,i[9]=(r*D-t*z-s*I)*U,i[10]=(p*A-v*b+_*T)*U,i[11]=(d*b-c*A-m*T)*U,i[12]=(a*P-o*F-l*I)*U,i[13]=(t*F-r*P+n*I)*U,i[14]=(v*w-p*E-g*T)*U,i[15]=(c*E-d*w+f*T)*U,i):null}u(Ml,"invert");function Rl(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],f=e[10],m=e[11],p=e[12],v=e[13],g=e[14],_=e[15],T=t*a-r*o,w=t*l-n*o,b=t*h-s*o,E=r*l-n*a,A=r*h-s*a,R=n*h-s*l,I=c*v-d*p,P=c*g-f*p,D=c*_-m*p,F=d*g-f*v,z=d*_-m*v,B=f*_-m*g;return i[0]=a*B-l*z+h*F,i[1]=n*z-r*B-s*F,i[2]=v*R-g*A+_*E,i[3]=f*A-d*R-m*E,i[4]=l*D-o*B-h*P,i[5]=t*B-n*D+s*P,i[6]=g*b-p*R-_*w,i[7]=c*R-f*b+m*w,i[8]=o*z-a*D+h*I,i[9]=r*D-t*z-s*I,i[10]=p*A-v*b+_*T,i[11]=d*b-c*A-m*T,i[12]=a*P-o*F-l*I,i[13]=t*F-r*P+n*I,i[14]=v*w-p*E-g*T,i[15]=c*E-d*w+f*T,i}u(Rl,"adjoint");function Il(i){var e=i[0],t=i[1],r=i[2],n=i[3],s=i[4],o=i[5],a=i[6],l=i[7],h=i[8],c=i[9],d=i[10],f=i[11],m=i[12],p=i[13],v=i[14],g=i[15],_=e*o-t*s,T=e*a-r*s,w=t*a-r*o,b=h*p-c*m,E=h*v-d*m,A=c*v-d*p,R=e*A-t*E+r*b,I=s*A-o*E+a*b,P=h*w-c*T+d*_,D=m*w-p*T+v*_;return l*R-n*I+g*P-f*D}u(Il,"determinant");function Gs(i,e,t){var r=e[0],n=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],f=e[9],m=e[10],p=e[11],v=e[12],g=e[13],_=e[14],T=e[15],w=t[0],b=t[1],E=t[2],A=t[3];return i[0]=w*r+b*a+E*d+A*v,i[1]=w*n+b*l+E*f+A*g,i[2]=w*s+b*h+E*m+A*_,i[3]=w*o+b*c+E*p+A*T,w=t[4],b=t[5],E=t[6],A=t[7],i[4]=w*r+b*a+E*d+A*v,i[5]=w*n+b*l+E*f+A*g,i[6]=w*s+b*h+E*m+A*_,i[7]=w*o+b*c+E*p+A*T,w=t[8],b=t[9],E=t[10],A=t[11],i[8]=w*r+b*a+E*d+A*v,i[9]=w*n+b*l+E*f+A*g,i[10]=w*s+b*h+E*m+A*_,i[11]=w*o+b*c+E*p+A*T,w=t[12],b=t[13],E=t[14],A=t[15],i[12]=w*r+b*a+E*d+A*v,i[13]=w*n+b*l+E*f+A*g,i[14]=w*s+b*h+E*m+A*_,i[15]=w*o+b*c+E*p+A*T,i}u(Gs,"multiply");function Cl(i,e,t){var r=t[0],n=t[1],s=t[2],o,a,l,h,c,d,f,m,p,v,g,_;return e===i?(i[12]=e[0]*r+e[4]*n+e[8]*s+e[12],i[13]=e[1]*r+e[5]*n+e[9]*s+e[13],i[14]=e[2]*r+e[6]*n+e[10]*s+e[14],i[15]=e[3]*r+e[7]*n+e[11]*s+e[15]):(o=e[0],a=e[1],l=e[2],h=e[3],c=e[4],d=e[5],f=e[6],m=e[7],p=e[8],v=e[9],g=e[10],_=e[11],i[0]=o,i[1]=a,i[2]=l,i[3]=h,i[4]=c,i[5]=d,i[6]=f,i[7]=m,i[8]=p,i[9]=v,i[10]=g,i[11]=_,i[12]=o*r+c*n+p*s+e[12],i[13]=a*r+d*n+v*s+e[13],i[14]=l*r+f*n+g*s+e[14],i[15]=h*r+m*n+_*s+e[15]),i}u(Cl,"translate");function Ll(i,e,t){var r=t[0],n=t[1],s=t[2];return i[0]=e[0]*r,i[1]=e[1]*r,i[2]=e[2]*r,i[3]=e[3]*r,i[4]=e[4]*n,i[5]=e[5]*n,i[6]=e[6]*n,i[7]=e[7]*n,i[8]=e[8]*s,i[9]=e[9]*s,i[10]=e[10]*s,i[11]=e[11]*s,i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15],i}u(Ll,"scale");function Dl(i,e,t,r){var n=r[0],s=r[1],o=r[2],a=Math.sqrt(n*n+s*s+o*o),l,h,c,d,f,m,p,v,g,_,T,w,b,E,A,R,I,P,D,F,z,B,U,te;return a<k?null:(a=1/a,n*=a,s*=a,o*=a,l=Math.sin(t),h=Math.cos(t),c=1-h,d=e[0],f=e[1],m=e[2],p=e[3],v=e[4],g=e[5],_=e[6],T=e[7],w=e[8],b=e[9],E=e[10],A=e[11],R=n*n*c+h,I=s*n*c+o*l,P=o*n*c-s*l,D=n*s*c-o*l,F=s*s*c+h,z=o*s*c+n*l,B=n*o*c+s*l,U=s*o*c-n*l,te=o*o*c+h,i[0]=d*R+v*I+w*P,i[1]=f*R+g*I+b*P,i[2]=m*R+_*I+E*P,i[3]=p*R+T*I+A*P,i[4]=d*D+v*F+w*z,i[5]=f*D+g*F+b*z,i[6]=m*D+_*F+E*z,i[7]=p*D+T*F+A*z,i[8]=d*B+v*U+w*te,i[9]=f*B+g*U+b*te,i[10]=m*B+_*U+E*te,i[11]=p*B+T*U+A*te,e!==i&&(i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15]),i)}u(Dl,"rotate");function Pl(i,e,t){var r=Math.sin(t),n=Math.cos(t),s=e[4],o=e[5],a=e[6],l=e[7],h=e[8],c=e[9],d=e[10],f=e[11];return e!==i&&(i[0]=e[0],i[1]=e[1],i[2]=e[2],i[3]=e[3],i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15]),i[4]=s*n+h*r,i[5]=o*n+c*r,i[6]=a*n+d*r,i[7]=l*n+f*r,i[8]=h*n-s*r,i[9]=c*n-o*r,i[10]=d*n-a*r,i[11]=f*n-l*r,i}u(Pl,"rotateX");function Ul(i,e,t){var r=Math.sin(t),n=Math.cos(t),s=e[0],o=e[1],a=e[2],l=e[3],h=e[8],c=e[9],d=e[10],f=e[11];return e!==i&&(i[4]=e[4],i[5]=e[5],i[6]=e[6],i[7]=e[7],i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15]),i[0]=s*n-h*r,i[1]=o*n-c*r,i[2]=a*n-d*r,i[3]=l*n-f*r,i[8]=s*r+h*n,i[9]=o*r+c*n,i[10]=a*r+d*n,i[11]=l*r+f*n,i}u(Ul,"rotateY");function Nl(i,e,t){var r=Math.sin(t),n=Math.cos(t),s=e[0],o=e[1],a=e[2],l=e[3],h=e[4],c=e[5],d=e[6],f=e[7];return e!==i&&(i[8]=e[8],i[9]=e[9],i[10]=e[10],i[11]=e[11],i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15]),i[0]=s*n+h*r,i[1]=o*n+c*r,i[2]=a*n+d*r,i[3]=l*n+f*r,i[4]=h*n-s*r,i[5]=c*n-o*r,i[6]=d*n-a*r,i[7]=f*n-l*r,i}u(Nl,"rotateZ");function Fl(i,e){return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=e[0],i[13]=e[1],i[14]=e[2],i[15]=1,i}u(Fl,"fromTranslation");function Ol(i,e){return i[0]=e[0],i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=e[1],i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=e[2],i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}u(Ol,"fromScaling");function kl(i,e,t){var r=t[0],n=t[1],s=t[2],o=Math.sqrt(r*r+n*n+s*s),a,l,h;return o<k?null:(o=1/o,r*=o,n*=o,s*=o,a=Math.sin(e),l=Math.cos(e),h=1-l,i[0]=r*r*h+l,i[1]=n*r*h+s*a,i[2]=s*r*h-n*a,i[3]=0,i[4]=r*n*h-s*a,i[5]=n*n*h+l,i[6]=s*n*h+r*a,i[7]=0,i[8]=r*s*h+n*a,i[9]=n*s*h-r*a,i[10]=s*s*h+l,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i)}u(kl,"fromRotation");function Bl(i,e){var t=Math.sin(e),r=Math.cos(e);return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=r,i[6]=t,i[7]=0,i[8]=0,i[9]=-t,i[10]=r,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}u(Bl,"fromXRotation");function zl(i,e){var t=Math.sin(e),r=Math.cos(e);return i[0]=r,i[1]=0,i[2]=-t,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=t,i[9]=0,i[10]=r,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}u(zl,"fromYRotation");function Gl(i,e){var t=Math.sin(e),r=Math.cos(e);return i[0]=r,i[1]=t,i[2]=0,i[3]=0,i[4]=-t,i[5]=r,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}u(Gl,"fromZRotation");function Vs(i,e,t){var r=e[0],n=e[1],s=e[2],o=e[3],a=r+r,l=n+n,h=s+s,c=r*a,d=r*l,f=r*h,m=n*l,p=n*h,v=s*h,g=o*a,_=o*l,T=o*h;return i[0]=1-(m+v),i[1]=d+T,i[2]=f-_,i[3]=0,i[4]=d-T,i[5]=1-(c+v),i[6]=p+g,i[7]=0,i[8]=f+_,i[9]=p-g,i[10]=1-(c+m),i[11]=0,i[12]=t[0],i[13]=t[1],i[14]=t[2],i[15]=1,i}u(Vs,"fromRotationTranslation");function Vl(i,e){var t=new K(3),r=-e[0],n=-e[1],s=-e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=r*r+n*n+s*s+o*o;return d>0?(t[0]=(a*o+c*r+l*s-h*n)*2/d,t[1]=(l*o+c*n+h*r-a*s)*2/d,t[2]=(h*o+c*s+a*n-l*r)*2/d):(t[0]=(a*o+c*r+l*s-h*n)*2,t[1]=(l*o+c*n+h*r-a*s)*2,t[2]=(h*o+c*s+a*n-l*r)*2),Vs(i,e,t),i}u(Vl,"fromQuat2");function Hl(i,e){return i[0]=e[12],i[1]=e[13],i[2]=e[14],i}u(Hl,"getTranslation");function Hs(i,e){var t=e[0],r=e[1],n=e[2],s=e[4],o=e[5],a=e[6],l=e[8],h=e[9],c=e[10];return i[0]=Math.sqrt(t*t+r*r+n*n),i[1]=Math.sqrt(s*s+o*o+a*a),i[2]=Math.sqrt(l*l+h*h+c*c),i}u(Hs,"getScaling");function Xl(i,e){var t=new K(3);Hs(t,e);var r=1/t[0],n=1/t[1],s=1/t[2],o=e[0]*r,a=e[1]*n,l=e[2]*s,h=e[4]*r,c=e[5]*n,d=e[6]*s,f=e[8]*r,m=e[9]*n,p=e[10]*s,v=o+c+p,g=0;return v>0?(g=Math.sqrt(v+1)*2,i[3]=.25*g,i[0]=(d-m)/g,i[1]=(f-l)/g,i[2]=(a-h)/g):o>c&&o>p?(g=Math.sqrt(1+o-c-p)*2,i[3]=(d-m)/g,i[0]=.25*g,i[1]=(a+h)/g,i[2]=(f+l)/g):c>p?(g=Math.sqrt(1+c-o-p)*2,i[3]=(f-l)/g,i[0]=(a+h)/g,i[1]=.25*g,i[2]=(d+m)/g):(g=Math.sqrt(1+p-o-c)*2,i[3]=(a-h)/g,i[0]=(f+l)/g,i[1]=(d+m)/g,i[2]=.25*g),i}u(Xl,"getRotation");function Wl(i,e,t,r){e[0]=r[12],e[1]=r[13],e[2]=r[14];var n=r[0],s=r[1],o=r[2],a=r[4],l=r[5],h=r[6],c=r[8],d=r[9],f=r[10];t[0]=Math.sqrt(n*n+s*s+o*o),t[1]=Math.sqrt(a*a+l*l+h*h),t[2]=Math.sqrt(c*c+d*d+f*f);var m=1/t[0],p=1/t[1],v=1/t[2],g=n*m,_=s*p,T=o*v,w=a*m,b=l*p,E=h*v,A=c*m,R=d*p,I=f*v,P=g+b+I,D=0;return P>0?(D=Math.sqrt(P+1)*2,i[3]=.25*D,i[0]=(E-R)/D,i[1]=(A-T)/D,i[2]=(_-w)/D):g>b&&g>I?(D=Math.sqrt(1+g-b-I)*2,i[3]=(E-R)/D,i[0]=.25*D,i[1]=(_+w)/D,i[2]=(A+T)/D):b>I?(D=Math.sqrt(1+b-g-I)*2,i[3]=(A-T)/D,i[0]=(_+w)/D,i[1]=.25*D,i[2]=(E+R)/D):(D=Math.sqrt(1+I-g-b)*2,i[3]=(_-w)/D,i[0]=(A+T)/D,i[1]=(E+R)/D,i[2]=.25*D),i}u(Wl,"decompose");function Yl(i,e,t,r){var n=e[0],s=e[1],o=e[2],a=e[3],l=n+n,h=s+s,c=o+o,d=n*l,f=n*h,m=n*c,p=s*h,v=s*c,g=o*c,_=a*l,T=a*h,w=a*c,b=r[0],E=r[1],A=r[2];return i[0]=(1-(p+g))*b,i[1]=(f+w)*b,i[2]=(m-T)*b,i[3]=0,i[4]=(f-w)*E,i[5]=(1-(d+g))*E,i[6]=(v+_)*E,i[7]=0,i[8]=(m+T)*A,i[9]=(v-_)*A,i[10]=(1-(d+p))*A,i[11]=0,i[12]=t[0],i[13]=t[1],i[14]=t[2],i[15]=1,i}u(Yl,"fromRotationTranslationScale");function Jl(i,e,t,r,n){var s=e[0],o=e[1],a=e[2],l=e[3],h=s+s,c=o+o,d=a+a,f=s*h,m=s*c,p=s*d,v=o*c,g=o*d,_=a*d,T=l*h,w=l*c,b=l*d,E=r[0],A=r[1],R=r[2],I=n[0],P=n[1],D=n[2],F=(1-(v+_))*E,z=(m+b)*E,B=(p-w)*E,U=(m-b)*A,te=(1-(f+_))*A,q=(g+T)*A,J=(p+w)*R,be=(g-T)*R,Ue=(1-(f+v))*R;return i[0]=F,i[1]=z,i[2]=B,i[3]=0,i[4]=U,i[5]=te,i[6]=q,i[7]=0,i[8]=J,i[9]=be,i[10]=Ue,i[11]=0,i[12]=t[0]+I-(F*I+U*P+J*D),i[13]=t[1]+P-(z*I+te*P+be*D),i[14]=t[2]+D-(B*I+q*P+Ue*D),i[15]=1,i}u(Jl,"fromRotationTranslationScaleOrigin");function ql(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=t+t,a=r+r,l=n+n,h=t*o,c=r*o,d=r*a,f=n*o,m=n*a,p=n*l,v=s*o,g=s*a,_=s*l;return i[0]=1-d-p,i[1]=c+_,i[2]=f-g,i[3]=0,i[4]=c-_,i[5]=1-h-p,i[6]=m+v,i[7]=0,i[8]=f+g,i[9]=m-v,i[10]=1-h-d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}u(ql,"fromQuat");function Kl(i,e,t,r,n,s,o){var a=1/(t-e),l=1/(n-r),h=1/(s-o);return i[0]=s*2*a,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=s*2*l,i[6]=0,i[7]=0,i[8]=(t+e)*a,i[9]=(n+r)*l,i[10]=(o+s)*h,i[11]=-1,i[12]=0,i[13]=0,i[14]=o*s*2*h,i[15]=0,i}u(Kl,"frustum");function Xs(i,e,t,r,n){var s=1/Math.tan(e/2);if(i[0]=s/t,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=s,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=-1,i[12]=0,i[13]=0,i[15]=0,n!=null&&n!==1/0){var o=1/(r-n);i[10]=(n+r)*o,i[14]=2*n*r*o}else i[10]=-1,i[14]=-2*r;return i}u(Xs,"perspectiveNO");var jl=Xs;function $l(i,e,t,r,n){var s=1/Math.tan(e/2);if(i[0]=s/t,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=s,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=-1,i[12]=0,i[13]=0,i[15]=0,n!=null&&n!==1/0){var o=1/(r-n);i[10]=n*o,i[14]=n*r*o}else i[10]=-1,i[14]=-r;return i}u($l,"perspectiveZO");function Ql(i,e,t,r){var n=Math.tan(e.upDegrees*Math.PI/180),s=Math.tan(e.downDegrees*Math.PI/180),o=Math.tan(e.leftDegrees*Math.PI/180),a=Math.tan(e.rightDegrees*Math.PI/180),l=2/(o+a),h=2/(n+s);return i[0]=l,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=h,i[6]=0,i[7]=0,i[8]=-((o-a)*l*.5),i[9]=(n-s)*h*.5,i[10]=r/(t-r),i[11]=-1,i[12]=0,i[13]=0,i[14]=r*t/(t-r),i[15]=0,i}u(Ql,"perspectiveFromFieldOfView");function Ws(i,e,t,r,n,s,o){var a=1/(e-t),l=1/(r-n),h=1/(s-o);return i[0]=-2*a,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=-2*l,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=2*h,i[11]=0,i[12]=(e+t)*a,i[13]=(n+r)*l,i[14]=(o+s)*h,i[15]=1,i}u(Ws,"orthoNO");var Zl=Ws;function eh(i,e,t,r,n,s,o){var a=1/(e-t),l=1/(r-n),h=1/(s-o);return i[0]=-2*a,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=-2*l,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=h,i[11]=0,i[12]=(e+t)*a,i[13]=(n+r)*l,i[14]=s*h,i[15]=1,i}u(eh,"orthoZO");function th(i,e,t,r){var n,s,o,a,l,h,c,d,f,m,p=e[0],v=e[1],g=e[2],_=r[0],T=r[1],w=r[2],b=t[0],E=t[1],A=t[2];return Math.abs(p-b)<k&&Math.abs(v-E)<k&&Math.abs(g-A)<k?zs(i):(c=p-b,d=v-E,f=g-A,m=1/Math.sqrt(c*c+d*d+f*f),c*=m,d*=m,f*=m,n=T*f-w*d,s=w*c-_*f,o=_*d-T*c,m=Math.sqrt(n*n+s*s+o*o),m?(m=1/m,n*=m,s*=m,o*=m):(n=0,s=0,o=0),a=d*o-f*s,l=f*n-c*o,h=c*s-d*n,m=Math.sqrt(a*a+l*l+h*h),m?(m=1/m,a*=m,l*=m,h*=m):(a=0,l=0,h=0),i[0]=n,i[1]=a,i[2]=c,i[3]=0,i[4]=s,i[5]=l,i[6]=d,i[7]=0,i[8]=o,i[9]=h,i[10]=f,i[11]=0,i[12]=-(n*p+s*v+o*g),i[13]=-(a*p+l*v+h*g),i[14]=-(c*p+d*v+f*g),i[15]=1,i)}u(th,"lookAt");function rh(i,e,t,r){var n=e[0],s=e[1],o=e[2],a=r[0],l=r[1],h=r[2],c=n-t[0],d=s-t[1],f=o-t[2],m=c*c+d*d+f*f;m>0&&(m=1/Math.sqrt(m),c*=m,d*=m,f*=m);var p=l*f-h*d,v=h*c-a*f,g=a*d-l*c;return m=p*p+v*v+g*g,m>0&&(m=1/Math.sqrt(m),p*=m,v*=m,g*=m),i[0]=p,i[1]=v,i[2]=g,i[3]=0,i[4]=d*g-f*v,i[5]=f*p-c*g,i[6]=c*v-d*p,i[7]=0,i[8]=c,i[9]=d,i[10]=f,i[11]=0,i[12]=n,i[13]=s,i[14]=o,i[15]=1,i}u(rh,"targetTo");function ih(i){return"mat4("+i[0]+", "+i[1]+", "+i[2]+", "+i[3]+", "+i[4]+", "+i[5]+", "+i[6]+", "+i[7]+", "+i[8]+", "+i[9]+", "+i[10]+", "+i[11]+", "+i[12]+", "+i[13]+", "+i[14]+", "+i[15]+")"}u(ih,"str");function nh(i){return Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]+i[3]*i[3]+i[4]*i[4]+i[5]*i[5]+i[6]*i[6]+i[7]*i[7]+i[8]*i[8]+i[9]*i[9]+i[10]*i[10]+i[11]*i[11]+i[12]*i[12]+i[13]*i[13]+i[14]*i[14]+i[15]*i[15])}u(nh,"frob");function sh(i,e,t){return i[0]=e[0]+t[0],i[1]=e[1]+t[1],i[2]=e[2]+t[2],i[3]=e[3]+t[3],i[4]=e[4]+t[4],i[5]=e[5]+t[5],i[6]=e[6]+t[6],i[7]=e[7]+t[7],i[8]=e[8]+t[8],i[9]=e[9]+t[9],i[10]=e[10]+t[10],i[11]=e[11]+t[11],i[12]=e[12]+t[12],i[13]=e[13]+t[13],i[14]=e[14]+t[14],i[15]=e[15]+t[15],i}u(sh,"add");function Ys(i,e,t){return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i[2]=e[2]-t[2],i[3]=e[3]-t[3],i[4]=e[4]-t[4],i[5]=e[5]-t[5],i[6]=e[6]-t[6],i[7]=e[7]-t[7],i[8]=e[8]-t[8],i[9]=e[9]-t[9],i[10]=e[10]-t[10],i[11]=e[11]-t[11],i[12]=e[12]-t[12],i[13]=e[13]-t[13],i[14]=e[14]-t[14],i[15]=e[15]-t[15],i}u(Ys,"subtract");function oh(i,e,t){return i[0]=e[0]*t,i[1]=e[1]*t,i[2]=e[2]*t,i[3]=e[3]*t,i[4]=e[4]*t,i[5]=e[5]*t,i[6]=e[6]*t,i[7]=e[7]*t,i[8]=e[8]*t,i[9]=e[9]*t,i[10]=e[10]*t,i[11]=e[11]*t,i[12]=e[12]*t,i[13]=e[13]*t,i[14]=e[14]*t,i[15]=e[15]*t,i}u(oh,"multiplyScalar");function ah(i,e,t,r){return i[0]=e[0]+t[0]*r,i[1]=e[1]+t[1]*r,i[2]=e[2]+t[2]*r,i[3]=e[3]+t[3]*r,i[4]=e[4]+t[4]*r,i[5]=e[5]+t[5]*r,i[6]=e[6]+t[6]*r,i[7]=e[7]+t[7]*r,i[8]=e[8]+t[8]*r,i[9]=e[9]+t[9]*r,i[10]=e[10]+t[10]*r,i[11]=e[11]+t[11]*r,i[12]=e[12]+t[12]*r,i[13]=e[13]+t[13]*r,i[14]=e[14]+t[14]*r,i[15]=e[15]+t[15]*r,i}u(ah,"multiplyScalarAndAdd");function lh(i,e){return i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2]&&i[3]===e[3]&&i[4]===e[4]&&i[5]===e[5]&&i[6]===e[6]&&i[7]===e[7]&&i[8]===e[8]&&i[9]===e[9]&&i[10]===e[10]&&i[11]===e[11]&&i[12]===e[12]&&i[13]===e[13]&&i[14]===e[14]&&i[15]===e[15]}u(lh,"exactEquals");function hh(i,e){var t=i[0],r=i[1],n=i[2],s=i[3],o=i[4],a=i[5],l=i[6],h=i[7],c=i[8],d=i[9],f=i[10],m=i[11],p=i[12],v=i[13],g=i[14],_=i[15],T=e[0],w=e[1],b=e[2],E=e[3],A=e[4],R=e[5],I=e[6],P=e[7],D=e[8],F=e[9],z=e[10],B=e[11],U=e[12],te=e[13],q=e[14],J=e[15];return Math.abs(t-T)<=k*Math.max(1,Math.abs(t),Math.abs(T))&&Math.abs(r-w)<=k*Math.max(1,Math.abs(r),Math.abs(w))&&Math.abs(n-b)<=k*Math.max(1,Math.abs(n),Math.abs(b))&&Math.abs(s-E)<=k*Math.max(1,Math.abs(s),Math.abs(E))&&Math.abs(o-A)<=k*Math.max(1,Math.abs(o),Math.abs(A))&&Math.abs(a-R)<=k*Math.max(1,Math.abs(a),Math.abs(R))&&Math.abs(l-I)<=k*Math.max(1,Math.abs(l),Math.abs(I))&&Math.abs(h-P)<=k*Math.max(1,Math.abs(h),Math.abs(P))&&Math.abs(c-D)<=k*Math.max(1,Math.abs(c),Math.abs(D))&&Math.abs(d-F)<=k*Math.max(1,Math.abs(d),Math.abs(F))&&Math.abs(f-z)<=k*Math.max(1,Math.abs(f),Math.abs(z))&&Math.abs(m-B)<=k*Math.max(1,Math.abs(m),Math.abs(B))&&Math.abs(p-U)<=k*Math.max(1,Math.abs(p),Math.abs(U))&&Math.abs(v-te)<=k*Math.max(1,Math.abs(v),Math.abs(te))&&Math.abs(g-q)<=k*Math.max(1,Math.abs(g),Math.abs(q))&&Math.abs(_-J)<=k*Math.max(1,Math.abs(_),Math.abs(J))}u(hh,"equals");var ch=Gs,uh=Ys;var L={};cr(L,{add:()=>Uc,calculateW:()=>Ec,clone:()=>Cc,conjugate:()=>Mc,copy:()=>Dc,create:()=>Jn,dot:()=>fo,equals:()=>zc,exactEquals:()=>Bc,exp:()=>lo,fromEuler:()=>Rc,fromMat3:()=>co,fromValues:()=>Lc,getAngle:()=>xc,getAxisAngle:()=>_c,identity:()=>gc,invert:()=>Sc,len:()=>Oc,length:()=>mo,lerp:()=>Fc,ln:()=>ho,mul:()=>Nc,multiply:()=>ao,normalize:()=>qn,pow:()=>bc,random:()=>Ac,rotateX:()=>wc,rotateY:()=>yc,rotateZ:()=>Tc,rotationTo:()=>Gc,scale:()=>uo,set:()=>Pc,setAxes:()=>Hc,setAxisAngle:()=>oo,slerp:()=>wi,sqlerp:()=>Vc,sqrLen:()=>kc,squaredLength:()=>po,str:()=>Ic});var x={};cr(x,{add:()=>ph,angle:()=>Fh,bezier:()=>Rh,ceil:()=>vh,clone:()=>dh,copy:()=>fh,create:()=>pi,cross:()=>Fr,dist:()=>Xh,distance:()=>$s,div:()=>Hh,divide:()=>js,dot:()=>Nr,equals:()=>zh,exactEquals:()=>Bh,floor:()=>gh,forEach:()=>Jh,fromValues:()=>vi,hermite:()=>Mh,inverse:()=>bh,len:()=>On,length:()=>Js,lerp:()=>Ah,max:()=>xh,min:()=>_h,mul:()=>Vh,multiply:()=>Ks,negate:()=>Eh,normalize:()=>Fn,random:()=>Ih,rotateX:()=>Ph,rotateY:()=>Uh,rotateZ:()=>Nh,round:()=>wh,scale:()=>yh,scaleAndAdd:()=>Th,set:()=>mh,slerp:()=>Sh,sqrDist:()=>Wh,sqrLen:()=>Yh,squaredDistance:()=>Qs,squaredLength:()=>Zs,str:()=>kh,sub:()=>Gh,subtract:()=>qs,transformMat3:()=>Lh,transformMat4:()=>Ch,transformQuat:()=>Dh,zero:()=>Oh});function pi(){var i=new K(3);return K!=Float32Array&&(i[0]=0,i[1]=0,i[2]=0),i}u(pi,"create");function dh(i){var e=new K(3);return e[0]=i[0],e[1]=i[1],e[2]=i[2],e}u(dh,"clone");function Js(i){var e=i[0],t=i[1],r=i[2];return Math.sqrt(e*e+t*t+r*r)}u(Js,"length");function vi(i,e,t){var r=new K(3);return r[0]=i,r[1]=e,r[2]=t,r}u(vi,"fromValues");function fh(i,e){return i[0]=e[0],i[1]=e[1],i[2]=e[2],i}u(fh,"copy");function mh(i,e,t,r){return i[0]=e,i[1]=t,i[2]=r,i}u(mh,"set");function ph(i,e,t){return i[0]=e[0]+t[0],i[1]=e[1]+t[1],i[2]=e[2]+t[2],i}u(ph,"add");function qs(i,e,t){return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i[2]=e[2]-t[2],i}u(qs,"subtract");function Ks(i,e,t){return i[0]=e[0]*t[0],i[1]=e[1]*t[1],i[2]=e[2]*t[2],i}u(Ks,"multiply");function js(i,e,t){return i[0]=e[0]/t[0],i[1]=e[1]/t[1],i[2]=e[2]/t[2],i}u(js,"divide");function vh(i,e){return i[0]=Math.ceil(e[0]),i[1]=Math.ceil(e[1]),i[2]=Math.ceil(e[2]),i}u(vh,"ceil");function gh(i,e){return i[0]=Math.floor(e[0]),i[1]=Math.floor(e[1]),i[2]=Math.floor(e[2]),i}u(gh,"floor");function _h(i,e,t){return i[0]=Math.min(e[0],t[0]),i[1]=Math.min(e[1],t[1]),i[2]=Math.min(e[2],t[2]),i}u(_h,"min");function xh(i,e,t){return i[0]=Math.max(e[0],t[0]),i[1]=Math.max(e[1],t[1]),i[2]=Math.max(e[2],t[2]),i}u(xh,"max");function wh(i,e){return i[0]=ke(e[0]),i[1]=ke(e[1]),i[2]=ke(e[2]),i}u(wh,"round");function yh(i,e,t){return i[0]=e[0]*t,i[1]=e[1]*t,i[2]=e[2]*t,i}u(yh,"scale");function Th(i,e,t,r){return i[0]=e[0]+t[0]*r,i[1]=e[1]+t[1]*r,i[2]=e[2]+t[2]*r,i}u(Th,"scaleAndAdd");function $s(i,e){var t=e[0]-i[0],r=e[1]-i[1],n=e[2]-i[2];return Math.sqrt(t*t+r*r+n*n)}u($s,"distance");function Qs(i,e){var t=e[0]-i[0],r=e[1]-i[1],n=e[2]-i[2];return t*t+r*r+n*n}u(Qs,"squaredDistance");function Zs(i){var e=i[0],t=i[1],r=i[2];return e*e+t*t+r*r}u(Zs,"squaredLength");function Eh(i,e){return i[0]=-e[0],i[1]=-e[1],i[2]=-e[2],i}u(Eh,"negate");function bh(i,e){return i[0]=1/e[0],i[1]=1/e[1],i[2]=1/e[2],i}u(bh,"inverse");function Fn(i,e){var t=e[0],r=e[1],n=e[2],s=t*t+r*r+n*n;return s>0&&(s=1/Math.sqrt(s)),i[0]=e[0]*s,i[1]=e[1]*s,i[2]=e[2]*s,i}u(Fn,"normalize");function Nr(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}u(Nr,"dot");function Fr(i,e,t){var r=e[0],n=e[1],s=e[2],o=t[0],a=t[1],l=t[2];return i[0]=n*l-s*a,i[1]=s*o-r*l,i[2]=r*a-n*o,i}u(Fr,"cross");function Ah(i,e,t,r){var n=e[0],s=e[1],o=e[2];return i[0]=n+r*(t[0]-n),i[1]=s+r*(t[1]-s),i[2]=o+r*(t[2]-o),i}u(Ah,"lerp");function Sh(i,e,t,r){var n=Math.acos(Math.min(Math.max(Nr(e,t),-1),1)),s=Math.sin(n),o=Math.sin((1-r)*n)/s,a=Math.sin(r*n)/s;return i[0]=o*e[0]+a*t[0],i[1]=o*e[1]+a*t[1],i[2]=o*e[2]+a*t[2],i}u(Sh,"slerp");function Mh(i,e,t,r,n,s){var o=s*s,a=o*(2*s-3)+1,l=o*(s-2)+s,h=o*(s-1),c=o*(3-2*s);return i[0]=e[0]*a+t[0]*l+r[0]*h+n[0]*c,i[1]=e[1]*a+t[1]*l+r[1]*h+n[1]*c,i[2]=e[2]*a+t[2]*l+r[2]*h+n[2]*c,i}u(Mh,"hermite");function Rh(i,e,t,r,n,s){var o=1-s,a=o*o,l=s*s,h=a*o,c=3*s*a,d=3*l*o,f=l*s;return i[0]=e[0]*h+t[0]*c+r[0]*d+n[0]*f,i[1]=e[1]*h+t[1]*c+r[1]*d+n[1]*f,i[2]=e[2]*h+t[2]*c+r[2]*d+n[2]*f,i}u(Rh,"bezier");function Ih(i,e){e=e===void 0?1:e;var t=Ie()*2*Math.PI,r=Ie()*2-1,n=Math.sqrt(1-r*r)*e;return i[0]=Math.cos(t)*n,i[1]=Math.sin(t)*n,i[2]=r*e,i}u(Ih,"random");function Ch(i,e,t){var r=e[0],n=e[1],s=e[2],o=t[3]*r+t[7]*n+t[11]*s+t[15];return o=o||1,i[0]=(t[0]*r+t[4]*n+t[8]*s+t[12])/o,i[1]=(t[1]*r+t[5]*n+t[9]*s+t[13])/o,i[2]=(t[2]*r+t[6]*n+t[10]*s+t[14])/o,i}u(Ch,"transformMat4");function Lh(i,e,t){var r=e[0],n=e[1],s=e[2];return i[0]=r*t[0]+n*t[3]+s*t[6],i[1]=r*t[1]+n*t[4]+s*t[7],i[2]=r*t[2]+n*t[5]+s*t[8],i}u(Lh,"transformMat3");function Dh(i,e,t){var r=t[0],n=t[1],s=t[2],o=t[3],a=e[0],l=e[1],h=e[2],c=n*h-s*l,d=s*a-r*h,f=r*l-n*a;return c=c+c,d=d+d,f=f+f,i[0]=a+o*c+n*f-s*d,i[1]=l+o*d+s*c-r*f,i[2]=h+o*f+r*d-n*c,i}u(Dh,"transformQuat");function Ph(i,e,t,r){var n=[],s=[];return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],s[0]=n[0],s[1]=n[1]*Math.cos(r)-n[2]*Math.sin(r),s[2]=n[1]*Math.sin(r)+n[2]*Math.cos(r),i[0]=s[0]+t[0],i[1]=s[1]+t[1],i[2]=s[2]+t[2],i}u(Ph,"rotateX");function Uh(i,e,t,r){var n=[],s=[];return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],s[0]=n[2]*Math.sin(r)+n[0]*Math.cos(r),s[1]=n[1],s[2]=n[2]*Math.cos(r)-n[0]*Math.sin(r),i[0]=s[0]+t[0],i[1]=s[1]+t[1],i[2]=s[2]+t[2],i}u(Uh,"rotateY");function Nh(i,e,t,r){var n=[],s=[];return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],s[0]=n[0]*Math.cos(r)-n[1]*Math.sin(r),s[1]=n[0]*Math.sin(r)+n[1]*Math.cos(r),s[2]=n[2],i[0]=s[0]+t[0],i[1]=s[1]+t[1],i[2]=s[2]+t[2],i}u(Nh,"rotateZ");function Fh(i,e){var t=i[0],r=i[1],n=i[2],s=e[0],o=e[1],a=e[2],l=Math.sqrt((t*t+r*r+n*n)*(s*s+o*o+a*a)),h=l&&Nr(i,e)/l;return Math.acos(Math.min(Math.max(h,-1),1))}u(Fh,"angle");function Oh(i){return i[0]=0,i[1]=0,i[2]=0,i}u(Oh,"zero");function kh(i){return"vec3("+i[0]+", "+i[1]+", "+i[2]+")"}u(kh,"str");function Bh(i,e){return i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2]}u(Bh,"exactEquals");function zh(i,e){var t=i[0],r=i[1],n=i[2],s=e[0],o=e[1],a=e[2];return Math.abs(t-s)<=k*Math.max(1,Math.abs(t),Math.abs(s))&&Math.abs(r-o)<=k*Math.max(1,Math.abs(r),Math.abs(o))&&Math.abs(n-a)<=k*Math.max(1,Math.abs(n),Math.abs(a))}u(zh,"equals");var Gh=qs,Vh=Ks,Hh=js,Xh=$s,Wh=Qs,On=Js,Yh=Zs,Jh=(function(){var i=pi();return function(e,t,r,n,s,o){var a,l;for(t||(t=3),r||(r=0),n?l=Math.min(n*t+r,e.length):l=e.length,a=r;a<l;a+=t)i[0]=e[a],i[1]=e[a+1],i[2]=e[a+2],s(i,i,o),e[a]=i[0],e[a+1]=i[1],e[a+2]=i[2];return e}})();var oe={};cr(oe,{add:()=>Vn,ceil:()=>qh,clone:()=>kn,copy:()=>zn,create:()=>eo,cross:()=>rc,dist:()=>dc,distance:()=>no,div:()=>uc,divide:()=>io,dot:()=>xi,equals:()=>lc,exactEquals:()=>Yn,floor:()=>Kh,forEach:()=>vc,fromValues:()=>Bn,inverse:()=>tc,len:()=>mc,length:()=>gi,lerp:()=>Wn,max:()=>$h,min:()=>jh,mul:()=>cc,multiply:()=>ro,negate:()=>ec,normalize:()=>Xn,random:()=>ic,round:()=>Qh,scale:()=>Hn,scaleAndAdd:()=>Zh,set:()=>Gn,sqrDist:()=>fc,sqrLen:()=>pc,squaredDistance:()=>so,squaredLength:()=>_i,str:()=>ac,sub:()=>hc,subtract:()=>to,transformMat4:()=>nc,transformQuat:()=>sc,zero:()=>oc});function eo(){var i=new K(4);return K!=Float32Array&&(i[0]=0,i[1]=0,i[2]=0,i[3]=0),i}u(eo,"create");function kn(i){var e=new K(4);return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e}u(kn,"clone");function Bn(i,e,t,r){var n=new K(4);return n[0]=i,n[1]=e,n[2]=t,n[3]=r,n}u(Bn,"fromValues");function zn(i,e){return i[0]=e[0],i[1]=e[1],i[2]=e[2],i[3]=e[3],i}u(zn,"copy");function Gn(i,e,t,r,n){return i[0]=e,i[1]=t,i[2]=r,i[3]=n,i}u(Gn,"set");function Vn(i,e,t){return i[0]=e[0]+t[0],i[1]=e[1]+t[1],i[2]=e[2]+t[2],i[3]=e[3]+t[3],i}u(Vn,"add");function to(i,e,t){return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i[2]=e[2]-t[2],i[3]=e[3]-t[3],i}u(to,"subtract");function ro(i,e,t){return i[0]=e[0]*t[0],i[1]=e[1]*t[1],i[2]=e[2]*t[2],i[3]=e[3]*t[3],i}u(ro,"multiply");function io(i,e,t){return i[0]=e[0]/t[0],i[1]=e[1]/t[1],i[2]=e[2]/t[2],i[3]=e[3]/t[3],i}u(io,"divide");function qh(i,e){return i[0]=Math.ceil(e[0]),i[1]=Math.ceil(e[1]),i[2]=Math.ceil(e[2]),i[3]=Math.ceil(e[3]),i}u(qh,"ceil");function Kh(i,e){return i[0]=Math.floor(e[0]),i[1]=Math.floor(e[1]),i[2]=Math.floor(e[2]),i[3]=Math.floor(e[3]),i}u(Kh,"floor");function jh(i,e,t){return i[0]=Math.min(e[0],t[0]),i[1]=Math.min(e[1],t[1]),i[2]=Math.min(e[2],t[2]),i[3]=Math.min(e[3],t[3]),i}u(jh,"min");function $h(i,e,t){return i[0]=Math.max(e[0],t[0]),i[1]=Math.max(e[1],t[1]),i[2]=Math.max(e[2],t[2]),i[3]=Math.max(e[3],t[3]),i}u($h,"max");function Qh(i,e){return i[0]=ke(e[0]),i[1]=ke(e[1]),i[2]=ke(e[2]),i[3]=ke(e[3]),i}u(Qh,"round");function Hn(i,e,t){return i[0]=e[0]*t,i[1]=e[1]*t,i[2]=e[2]*t,i[3]=e[3]*t,i}u(Hn,"scale");function Zh(i,e,t,r){return i[0]=e[0]+t[0]*r,i[1]=e[1]+t[1]*r,i[2]=e[2]+t[2]*r,i[3]=e[3]+t[3]*r,i}u(Zh,"scaleAndAdd");function no(i,e){var t=e[0]-i[0],r=e[1]-i[1],n=e[2]-i[2],s=e[3]-i[3];return Math.sqrt(t*t+r*r+n*n+s*s)}u(no,"distance");function so(i,e){var t=e[0]-i[0],r=e[1]-i[1],n=e[2]-i[2],s=e[3]-i[3];return t*t+r*r+n*n+s*s}u(so,"squaredDistance");function gi(i){var e=i[0],t=i[1],r=i[2],n=i[3];return Math.sqrt(e*e+t*t+r*r+n*n)}u(gi,"length");function _i(i){var e=i[0],t=i[1],r=i[2],n=i[3];return e*e+t*t+r*r+n*n}u(_i,"squaredLength");function ec(i,e){return i[0]=-e[0],i[1]=-e[1],i[2]=-e[2],i[3]=-e[3],i}u(ec,"negate");function tc(i,e){return i[0]=1/e[0],i[1]=1/e[1],i[2]=1/e[2],i[3]=1/e[3],i}u(tc,"inverse");function Xn(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=t*t+r*r+n*n+s*s;return o>0&&(o=1/Math.sqrt(o)),i[0]=t*o,i[1]=r*o,i[2]=n*o,i[3]=s*o,i}u(Xn,"normalize");function xi(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]+i[3]*e[3]}u(xi,"dot");function rc(i,e,t,r){var n=t[0]*r[1]-t[1]*r[0],s=t[0]*r[2]-t[2]*r[0],o=t[0]*r[3]-t[3]*r[0],a=t[1]*r[2]-t[2]*r[1],l=t[1]*r[3]-t[3]*r[1],h=t[2]*r[3]-t[3]*r[2],c=e[0],d=e[1],f=e[2],m=e[3];return i[0]=d*h-f*l+m*a,i[1]=-(c*h)+f*o-m*s,i[2]=c*l-d*o+m*n,i[3]=-(c*a)+d*s-f*n,i}u(rc,"cross");function Wn(i,e,t,r){var n=e[0],s=e[1],o=e[2],a=e[3];return i[0]=n+r*(t[0]-n),i[1]=s+r*(t[1]-s),i[2]=o+r*(t[2]-o),i[3]=a+r*(t[3]-a),i}u(Wn,"lerp");function ic(i,e){e=e===void 0?1:e;var t,r,n,s,o,a,l;l=Ie(),t=l*2-1,r=(4*Ie()-2)*Math.sqrt(l*-l+l),o=t*t+r*r,l=Ie(),n=l*2-1,s=(4*Ie()-2)*Math.sqrt(l*-l+l),a=n*n+s*s;var h=Math.sqrt((1-o)/a);return i[0]=e*t,i[1]=e*r,i[2]=e*n*h,i[3]=e*s*h,i}u(ic,"random");function nc(i,e,t){var r=e[0],n=e[1],s=e[2],o=e[3];return i[0]=t[0]*r+t[4]*n+t[8]*s+t[12]*o,i[1]=t[1]*r+t[5]*n+t[9]*s+t[13]*o,i[2]=t[2]*r+t[6]*n+t[10]*s+t[14]*o,i[3]=t[3]*r+t[7]*n+t[11]*s+t[15]*o,i}u(nc,"transformMat4");function sc(i,e,t){var r=t[0],n=t[1],s=t[2],o=t[3],a=e[0],l=e[1],h=e[2],c=n*h-s*l,d=s*a-r*h,f=r*l-n*a;return c=c+c,d=d+d,f=f+f,i[0]=a+o*c+n*f-s*d,i[1]=l+o*d+s*c-r*f,i[2]=h+o*f+r*d-n*c,i[3]=e[3],i}u(sc,"transformQuat");function oc(i){return i[0]=0,i[1]=0,i[2]=0,i[3]=0,i}u(oc,"zero");function ac(i){return"vec4("+i[0]+", "+i[1]+", "+i[2]+", "+i[3]+")"}u(ac,"str");function Yn(i,e){return i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2]&&i[3]===e[3]}u(Yn,"exactEquals");function lc(i,e){var t=i[0],r=i[1],n=i[2],s=i[3],o=e[0],a=e[1],l=e[2],h=e[3];return Math.abs(t-o)<=k*Math.max(1,Math.abs(t),Math.abs(o))&&Math.abs(r-a)<=k*Math.max(1,Math.abs(r),Math.abs(a))&&Math.abs(n-l)<=k*Math.max(1,Math.abs(n),Math.abs(l))&&Math.abs(s-h)<=k*Math.max(1,Math.abs(s),Math.abs(h))}u(lc,"equals");var hc=to,cc=ro,uc=io,dc=no,fc=so,mc=gi,pc=_i,vc=(function(){var i=eo();return function(e,t,r,n,s,o){var a,l;for(t||(t=4),r||(r=0),n?l=Math.min(n*t+r,e.length):l=e.length,a=r;a<l;a+=t)i[0]=e[a],i[1]=e[a+1],i[2]=e[a+2],i[3]=e[a+3],s(i,i,o),e[a]=i[0],e[a+1]=i[1],e[a+2]=i[2],e[a+3]=i[3];return e}})();function Jn(){var i=new K(4);return K!=Float32Array&&(i[0]=0,i[1]=0,i[2]=0),i[3]=1,i}u(Jn,"create");function gc(i){return i[0]=0,i[1]=0,i[2]=0,i[3]=1,i}u(gc,"identity");function oo(i,e,t){t=t*.5;var r=Math.sin(t);return i[0]=r*e[0],i[1]=r*e[1],i[2]=r*e[2],i[3]=Math.cos(t),i}u(oo,"setAxisAngle");function _c(i,e){var t=Math.acos(e[3])*2,r=Math.sin(t/2);return r>k?(i[0]=e[0]/r,i[1]=e[1]/r,i[2]=e[2]/r):(i[0]=1,i[1]=0,i[2]=0),t}u(_c,"getAxisAngle");function xc(i,e){var t=fo(i,e);return Math.acos(2*t*t-1)}u(xc,"getAngle");function ao(i,e,t){var r=e[0],n=e[1],s=e[2],o=e[3],a=t[0],l=t[1],h=t[2],c=t[3];return i[0]=r*c+o*a+n*h-s*l,i[1]=n*c+o*l+s*a-r*h,i[2]=s*c+o*h+r*l-n*a,i[3]=o*c-r*a-n*l-s*h,i}u(ao,"multiply");function wc(i,e,t){t*=.5;var r=e[0],n=e[1],s=e[2],o=e[3],a=Math.sin(t),l=Math.cos(t);return i[0]=r*l+o*a,i[1]=n*l+s*a,i[2]=s*l-n*a,i[3]=o*l-r*a,i}u(wc,"rotateX");function yc(i,e,t){t*=.5;var r=e[0],n=e[1],s=e[2],o=e[3],a=Math.sin(t),l=Math.cos(t);return i[0]=r*l-s*a,i[1]=n*l+o*a,i[2]=s*l+r*a,i[3]=o*l-n*a,i}u(yc,"rotateY");function Tc(i,e,t){t*=.5;var r=e[0],n=e[1],s=e[2],o=e[3],a=Math.sin(t),l=Math.cos(t);return i[0]=r*l+n*a,i[1]=n*l-r*a,i[2]=s*l+o*a,i[3]=o*l-s*a,i}u(Tc,"rotateZ");function Ec(i,e){var t=e[0],r=e[1],n=e[2];return i[0]=t,i[1]=r,i[2]=n,i[3]=Math.sqrt(Math.abs(1-t*t-r*r-n*n)),i}u(Ec,"calculateW");function lo(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=Math.sqrt(t*t+r*r+n*n),a=Math.exp(s),l=o>0?a*Math.sin(o)/o:0;return i[0]=t*l,i[1]=r*l,i[2]=n*l,i[3]=a*Math.cos(o),i}u(lo,"exp");function ho(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=Math.sqrt(t*t+r*r+n*n),a=o>0?Math.atan2(o,s)/o:0;return i[0]=t*a,i[1]=r*a,i[2]=n*a,i[3]=.5*Math.log(t*t+r*r+n*n+s*s),i}u(ho,"ln");function bc(i,e,t){return ho(i,e),uo(i,i,t),lo(i,i),i}u(bc,"pow");function wi(i,e,t,r){var n=e[0],s=e[1],o=e[2],a=e[3],l=t[0],h=t[1],c=t[2],d=t[3],f,m,p,v,g;return m=n*l+s*h+o*c+a*d,m<0&&(m=-m,l=-l,h=-h,c=-c,d=-d),1-m>k?(f=Math.acos(m),p=Math.sin(f),v=Math.sin((1-r)*f)/p,g=Math.sin(r*f)/p):(v=1-r,g=r),i[0]=v*n+g*l,i[1]=v*s+g*h,i[2]=v*o+g*c,i[3]=v*a+g*d,i}u(wi,"slerp");function Ac(i){var e=Ie(),t=Ie(),r=Ie(),n=Math.sqrt(1-e),s=Math.sqrt(e);return i[0]=n*Math.sin(2*Math.PI*t),i[1]=n*Math.cos(2*Math.PI*t),i[2]=s*Math.sin(2*Math.PI*r),i[3]=s*Math.cos(2*Math.PI*r),i}u(Ac,"random");function Sc(i,e){var t=e[0],r=e[1],n=e[2],s=e[3],o=t*t+r*r+n*n+s*s,a=o?1/o:0;return i[0]=-t*a,i[1]=-r*a,i[2]=-n*a,i[3]=s*a,i}u(Sc,"invert");function Mc(i,e){return i[0]=-e[0],i[1]=-e[1],i[2]=-e[2],i[3]=e[3],i}u(Mc,"conjugate");function co(i,e){var t=e[0]+e[4]+e[8],r;if(t>0)r=Math.sqrt(t+1),i[3]=.5*r,r=.5/r,i[0]=(e[5]-e[7])*r,i[1]=(e[6]-e[2])*r,i[2]=(e[1]-e[3])*r;else{var n=0;e[4]>e[0]&&(n=1),e[8]>e[n*3+n]&&(n=2);var s=(n+1)%3,o=(n+2)%3;r=Math.sqrt(e[n*3+n]-e[s*3+s]-e[o*3+o]+1),i[n]=.5*r,r=.5/r,i[3]=(e[s*3+o]-e[o*3+s])*r,i[s]=(e[s*3+n]+e[n*3+s])*r,i[o]=(e[o*3+n]+e[n*3+o])*r}return i}u(co,"fromMat3");function Rc(i,e,t,r){var n=arguments.length>4&&arguments[4]!==void 0?arguments[4]:Os,s=Math.PI/360;e*=s,r*=s,t*=s;var o=Math.sin(e),a=Math.cos(e),l=Math.sin(t),h=Math.cos(t),c=Math.sin(r),d=Math.cos(r);switch(n){case"xyz":i[0]=o*h*d+a*l*c,i[1]=a*l*d-o*h*c,i[2]=a*h*c+o*l*d,i[3]=a*h*d-o*l*c;break;case"xzy":i[0]=o*h*d-a*l*c,i[1]=a*l*d-o*h*c,i[2]=a*h*c+o*l*d,i[3]=a*h*d+o*l*c;break;case"yxz":i[0]=o*h*d+a*l*c,i[1]=a*l*d-o*h*c,i[2]=a*h*c-o*l*d,i[3]=a*h*d+o*l*c;break;case"yzx":i[0]=o*h*d+a*l*c,i[1]=a*l*d+o*h*c,i[2]=a*h*c-o*l*d,i[3]=a*h*d-o*l*c;break;case"zxy":i[0]=o*h*d-a*l*c,i[1]=a*l*d+o*h*c,i[2]=a*h*c+o*l*d,i[3]=a*h*d-o*l*c;break;case"zyx":i[0]=o*h*d-a*l*c,i[1]=a*l*d+o*h*c,i[2]=a*h*c-o*l*d,i[3]=a*h*d+o*l*c;break;default:throw new Error("Unknown angle order "+n)}return i}u(Rc,"fromEuler");function Ic(i){return"quat("+i[0]+", "+i[1]+", "+i[2]+", "+i[3]+")"}u(Ic,"str");var Cc=kn,Lc=Bn,Dc=zn,Pc=Gn,Uc=Vn,Nc=ao,uo=Hn,fo=xi,Fc=Wn,mo=gi,Oc=mo,po=_i,kc=po,qn=Xn,Bc=Yn;function zc(i,e){return Math.abs(xi(i,e))>=1-k}u(zc,"equals");var Gc=(function(){var i=pi(),e=vi(1,0,0),t=vi(0,1,0);return function(r,n,s){var o=Nr(n,s);return o<-.999999?(Fr(i,e,n),On(i)<1e-6&&Fr(i,t,n),Fn(i,i),oo(r,i,Math.PI),r):o>.999999?(r[0]=0,r[1]=0,r[2]=0,r[3]=1,r):(Fr(i,n,s),r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=1+o,qn(r,r))}})(),Vc=(function(){var i=Jn(),e=Jn();return function(t,r,n,s,o,a){return wi(i,r,o,a),wi(e,n,s,a),wi(t,i,e,2*a*(1-a)),t}})(),Hc=(function(){var i=Nn();return function(e,t,r,n){return i[0]=r[0],i[3]=r[1],i[6]=r[2],i[1]=n[0],i[4]=n[1],i[7]=n[2],i[2]=-t[0],i[5]=-t[1],i[8]=-t[2],qn(e,co(e,i))}})();var Z={};cr(Z,{add:()=>qc,angle:()=>mu,ceil:()=>Kc,clone:()=>Xc,copy:()=>Yc,create:()=>vo,cross:()=>ou,dist:()=>bu,distance:()=>wo,div:()=>Eu,divide:()=>xo,dot:()=>su,equals:()=>xu,exactEquals:()=>_u,floor:()=>jc,forEach:()=>Mu,fromValues:()=>Wc,inverse:()=>iu,len:()=>wu,length:()=>To,lerp:()=>au,max:()=>Qc,min:()=>$c,mul:()=>Tu,multiply:()=>_o,negate:()=>ru,normalize:()=>nu,random:()=>lu,rotate:()=>fu,round:()=>Zc,scale:()=>eu,scaleAndAdd:()=>tu,set:()=>Jc,signedAngle:()=>pu,sqrDist:()=>Au,sqrLen:()=>Su,squaredDistance:()=>yo,squaredLength:()=>Eo,str:()=>gu,sub:()=>yu,subtract:()=>go,transformMat2:()=>hu,transformMat2d:()=>cu,transformMat3:()=>uu,transformMat4:()=>du,zero:()=>vu});function vo(){var i=new K(2);return K!=Float32Array&&(i[0]=0,i[1]=0),i}u(vo,"create");function Xc(i){var e=new K(2);return e[0]=i[0],e[1]=i[1],e}u(Xc,"clone");function Wc(i,e){var t=new K(2);return t[0]=i,t[1]=e,t}u(Wc,"fromValues");function Yc(i,e){return i[0]=e[0],i[1]=e[1],i}u(Yc,"copy");function Jc(i,e,t){return i[0]=e,i[1]=t,i}u(Jc,"set");function qc(i,e,t){return i[0]=e[0]+t[0],i[1]=e[1]+t[1],i}u(qc,"add");function go(i,e,t){return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i}u(go,"subtract");function _o(i,e,t){return i[0]=e[0]*t[0],i[1]=e[1]*t[1],i}u(_o,"multiply");function xo(i,e,t){return i[0]=e[0]/t[0],i[1]=e[1]/t[1],i}u(xo,"divide");function Kc(i,e){return i[0]=Math.ceil(e[0]),i[1]=Math.ceil(e[1]),i}u(Kc,"ceil");function jc(i,e){return i[0]=Math.floor(e[0]),i[1]=Math.floor(e[1]),i}u(jc,"floor");function $c(i,e,t){return i[0]=Math.min(e[0],t[0]),i[1]=Math.min(e[1],t[1]),i}u($c,"min");function Qc(i,e,t){return i[0]=Math.max(e[0],t[0]),i[1]=Math.max(e[1],t[1]),i}u(Qc,"max");function Zc(i,e){return i[0]=ke(e[0]),i[1]=ke(e[1]),i}u(Zc,"round");function eu(i,e,t){return i[0]=e[0]*t,i[1]=e[1]*t,i}u(eu,"scale");function tu(i,e,t,r){return i[0]=e[0]+t[0]*r,i[1]=e[1]+t[1]*r,i}u(tu,"scaleAndAdd");function wo(i,e){var t=e[0]-i[0],r=e[1]-i[1];return Math.sqrt(t*t+r*r)}u(wo,"distance");function yo(i,e){var t=e[0]-i[0],r=e[1]-i[1];return t*t+r*r}u(yo,"squaredDistance");function To(i){var e=i[0],t=i[1];return Math.sqrt(e*e+t*t)}u(To,"length");function Eo(i){var e=i[0],t=i[1];return e*e+t*t}u(Eo,"squaredLength");function ru(i,e){return i[0]=-e[0],i[1]=-e[1],i}u(ru,"negate");function iu(i,e){return i[0]=1/e[0],i[1]=1/e[1],i}u(iu,"inverse");function nu(i,e){var t=e[0],r=e[1],n=t*t+r*r;return n>0&&(n=1/Math.sqrt(n)),i[0]=e[0]*n,i[1]=e[1]*n,i}u(nu,"normalize");function su(i,e){return i[0]*e[0]+i[1]*e[1]}u(su,"dot");function ou(i,e,t){var r=e[0]*t[1]-e[1]*t[0];return i[0]=i[1]=0,i[2]=r,i}u(ou,"cross");function au(i,e,t,r){var n=e[0],s=e[1];return i[0]=n+r*(t[0]-n),i[1]=s+r*(t[1]-s),i}u(au,"lerp");function lu(i,e){e=e===void 0?1:e;var t=Ie()*2*Math.PI;return i[0]=Math.cos(t)*e,i[1]=Math.sin(t)*e,i}u(lu,"random");function hu(i,e,t){var r=e[0],n=e[1];return i[0]=t[0]*r+t[2]*n,i[1]=t[1]*r+t[3]*n,i}u(hu,"transformMat2");function cu(i,e,t){var r=e[0],n=e[1];return i[0]=t[0]*r+t[2]*n+t[4],i[1]=t[1]*r+t[3]*n+t[5],i}u(cu,"transformMat2d");function uu(i,e,t){var r=e[0],n=e[1];return i[0]=t[0]*r+t[3]*n+t[6],i[1]=t[1]*r+t[4]*n+t[7],i}u(uu,"transformMat3");function du(i,e,t){var r=e[0],n=e[1];return i[0]=t[0]*r+t[4]*n+t[12],i[1]=t[1]*r+t[5]*n+t[13],i}u(du,"transformMat4");function fu(i,e,t,r){var n=e[0]-t[0],s=e[1]-t[1],o=Math.sin(r),a=Math.cos(r);return i[0]=n*a-s*o+t[0],i[1]=n*o+s*a+t[1],i}u(fu,"rotate");function mu(i,e){var t=i[0],r=i[1],n=e[0],s=e[1];return Math.abs(Math.atan2(r*n-t*s,t*n+r*s))}u(mu,"angle");function pu(i,e){var t=i[0],r=i[1],n=e[0],s=e[1];return Math.atan2(t*s-r*n,t*n+r*s)}u(pu,"signedAngle");function vu(i){return i[0]=0,i[1]=0,i}u(vu,"zero");function gu(i){return"vec2("+i[0]+", "+i[1]+")"}u(gu,"str");function _u(i,e){return i[0]===e[0]&&i[1]===e[1]}u(_u,"exactEquals");function xu(i,e){var t=i[0],r=i[1],n=e[0],s=e[1];return Math.abs(t-n)<=k*Math.max(1,Math.abs(t),Math.abs(n))&&Math.abs(r-s)<=k*Math.max(1,Math.abs(r),Math.abs(s))}u(xu,"equals");var wu=To,yu=go,Tu=_o,Eu=xo,bu=wo,Au=yo,Su=Eo,Mu=(function(){var i=vo();return function(e,t,r,n,s,o){var a,l;for(t||(t=2),r||(r=0),n?l=Math.min(n*t+r,e.length):l=e.length,a=r;a<l;a+=t)i[0]=e[a],i[1]=e[a+1],s(i,i,o),e[a]=i[0],e[a+1]=i[1];return e}})();var pe=[];for(let i=0;i<256;++i)pe.push((i+256).toString(16).slice(1));function bo(i,e=0){return(pe[i[e+0]]+pe[i[e+1]]+pe[i[e+2]]+pe[i[e+3]]+"-"+pe[i[e+4]]+pe[i[e+5]]+"-"+pe[i[e+6]]+pe[i[e+7]]+"-"+pe[i[e+8]]+pe[i[e+9]]+"-"+pe[i[e+10]]+pe[i[e+11]]+pe[i[e+12]]+pe[i[e+13]]+pe[i[e+14]]+pe[i[e+15]]).toLowerCase()}u(bo,"unsafeStringify");var Kn,Ru=new Uint8Array(16);function jn(){if(!Kn){if(typeof crypto>"u"||!crypto.getRandomValues)throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");Kn=crypto.getRandomValues.bind(crypto)}return Kn(Ru)}u(jn,"rng");var Iu=typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto),$n={randomUUID:Iu};function Cu(i,e,t){if($n.randomUUID&&!e&&!i)return $n.randomUUID();i=i||{};let r=i.random??i.rng?.()??jn();if(r.length<16)throw new Error("Random bytes length must be >= 16");if(r[6]=r[6]&15|64,r[8]=r[8]&63|128,e){if(t=t||0,t<0||t+16>e.length)throw new RangeError(`UUID byte range ${t}:${t+15} is out of buffer bounds`);for(let n=0;n<16;++n)e[t+n]=r[n];return e}return bo(r)}u(Cu,"v4");var lt=Cu;var Ao="$entity",ht=class i{static{u(this,"EntityRefs")}static isEntity(e){return!!e&&typeof e=="object"&&e.isSceneEntity===!0}static isSaved(e){return!!e&&typeof e=="object"&&typeof e[Ao]=="string"}static save(e){return{[Ao]:e.uuid}}static wait(e,t,r){let n=i.waiting.get(e);n||i.waiting.set(e,n=new Map),n.set(t,r)}static waitingFor(e,t){var r;return(r=i.waiting.get(e))===null||r===void 0?void 0:r.get(t)}static forget(e,t){var r;(r=i.waiting.get(e))===null||r===void 0||r.delete(t)}static resolve(e,t){var r;let n=[];for(let s of e){let o=i.waiting.get(s);if(o)for(let[a,l]of o){let h=t(l);if(!h){n.push(`${(r=s.className)!==null&&r!==void 0?r:"object"}.${a} \u2192 ${l}`);continue}s[a]=h,o.delete(a)}}return n}};ht.waiting=new WeakMap;var V=class{static{u(this,"JsonSerializable")}get className(){return this._className}get uuid(){return this._uuid}constructor(e){if(this.name="",!e)throw new Error("className is required");this._className=e,this.name=this.name,this._uuid=lt(),this._serializationIgnoreKeys=["_serializationIgnoreKeys","scene","parent"]}loopAndSaveProperties(e){let t=typeof e;if(e===null||t==="string"||t==="number"||t==="boolean")return e;if(ht.isEntity(e))return ht.save(e);if(e&&typeof e.toJsonObject=="function")return e.toJsonObject();if(t==="object"&&!Array.isArray(e)&&e?.constructor===Object){let r={};for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=this.loopAndSaveProperties(e[n]));return r}}getBaseJsonInfo(){return{type:this.constructor.name,name:this.name,className:this.className,uuid:this.uuid}}serializeAutomatically(){let e={};for(let t of Object.keys(this)){if(this._serializationIgnoreKeys.includes(t))continue;let r=this[t],n=r==null?ht.waitingFor(this,t):void 0,s=n?{$entity:n}:this.loopAndSaveProperties(r);s!==void 0&&(e[t]=s)}return{...e,type:this.constructor.name,name:this.name,className:this.className,uuid:this.uuid}}populateProperties(e,t){for(let r in t){if(!Object.prototype.hasOwnProperty.call(t,r)||!Object.prototype.hasOwnProperty.call(e,r))continue;let n=t[r],s=e[r];ht.isSaved(n)?(e[r]=null,ht.wait(e,r,n.$entity)):n===null||typeof n!="object"?e[r]=n:s&&typeof s.fromJson=="function"?s.fromJson(n):s&&typeof s=="object"&&!Array.isArray(s)&&s.constructor===Object?this.populateProperties(s,n):e[r]=n}}deserializeAutomatically(e){let t={...e},r=["type","name","className","uuid"];for(let n of[...r,...this._serializationIgnoreKeys])delete t[n];this.populateProperties(this,t)}toJsonObject(){return this.getBaseJsonInfo()}fromJson(e){this.name=e.name,e.uuid&&(this._uuid=e.uuid)}};var y=class i extends V{static{u(this,"Color")}static get className(){return"Color"}static createFromJsonData(e){let t=new i;return t.fromJson(e),t}get r(){return this.vector[0]}set r(e){this.vector[0]=e}get g(){return this.vector[1]}set g(e){this.vector[1]=e}get b(){return this.vector[2]}set b(e){this.vector[2]=e}get a(){return this.vector[3]}set a(e){this.vector[3]=e}constructor(e=1,t=1,r=1,n=1){super("Color"),this.vector=oe.fromValues(e,t,r,n)}toJsonObject(){return{...super.toJsonObject(),r:this.r,g:this.g,b:this.b,a:this.a}}fromJson(e){this.r=e.r,this.g=e.g,this.b=e.b,this.a=e.a}toVec3(){return x.fromValues(this.r,this.g,this.b)}toVec4(){return this.vector}clone(){return new i(...this.vector)}set(e=1,t=1,r=1,n=1){this.vector[0]=e,this.vector[1]=t,this.vector[2]=r,this.vector[3]=n}static lerp(e,t,r){let n=new i;return oe.lerp(n.vector,e.vector,t.vector,r),n}};var yi=class extends V{static{u(this,"BoundingBox")}constructor(e,t,r,n,s,o){super("BoundingBox"),this.min_x=e,this.max_x=t,this.min_y=r,this.max_y=n,this.min_z=s,this.max_z=o}get width(){return this.max_x-this.min_x}get height(){return this.max_y-this.min_y}get depth(){return this.max_z-this.min_z}},Ti=class extends V{static{u(this,"BoundingSphere")}constructor(e,t,r,n){super("BoundingSphere"),this.x=e,this.y=t,this.z=r,this.radius=n}};var X=class i extends V{static{u(this,"MeshData")}static instanciate(e,t=[],r=[],n=[]){return e||(e=[]),new i(e,t,r,n)}constructor(e,t=[],r=[],n=[]){super("MeshData"),this.providedNormals=!1,this.sharesBuffers=!1,this.vertices=e,this.normals=t,this.uvs=r,this.indices=n}get indexCount(){var e,t;return(t=(e=this.indices)===null||e===void 0?void 0:e.length)!==null&&t!==void 0?t:0}calculateNormals(){if(this.vertices.length===0){console.warn("Cannot calculate normals/indices: Mesh data has no vertices.");return}let e=this.vertices.length;this.normals=Array.from({length:e},()=>x.create());let t=Array.from({length:e},()=>x.create()),r=new Array(e).fill(0);for(let n=0;n<this.indices.length;n+=3){let s=this.indices[n],o=this.indices[n+1],a=this.indices[n+2];if(s>=e||o>=e||a>=e){console.warn(`Invalid index found in triangle ${Math.floor(n/3)}: [${s}, ${o}, ${a}]. Skipping triangle.`);continue}let l=this.vertices[s],h=this.vertices[o],c=this.vertices[a],d=x.sub(x.create(),h,l),f=x.sub(x.create(),c,l),m=x.create();x.cross(m,d,f),x.normalize(m,m),x.add(t[s],t[s],m),r[s]++,x.add(t[o],t[o],m),r[o]++,x.add(t[a],t[a],m),r[a]++}for(let n=0;n<e;n++){let s=t[n],o=r[n];o>0?(x.scale(this.normals[n],s,1/o),x.normalize(this.normals[n],this.normals[n])):x.set(this.normals[n],0,0,0)}}static getBoundingBox(e){if(e.length===0)return null;let t=e[0][0],r=e[0][0],n=e[0][1],s=e[0][1],o=e[0][2],a=e[0][2];for(let l of e){let h=l[0],c=l[1],d=l[2];t=Math.min(t,h),r=Math.max(r,h),n=Math.min(n,c),s=Math.max(s,c),o=Math.min(o,d),a=Math.max(a,d)}return new yi(t,r,n,s,o,a)}static getBoundingSphere(e){if(e.length===0)return null;let t=0,r=0,n=0;for(let d of e)t+=d[0],r+=d[1],n+=d[2];let s=e.length,o=t/s,a=r/s,l=n/s,h=0;for(let d of e){let f=d[0]-o,m=d[1]-a,p=d[2]-l,v=f*f+m*m+p*p;h=Math.max(h,v)}let c=Math.sqrt(h);return new Ti(o,a,l,c)}invertNormals(){if(this.normals.length===0){console.warn("No normals to invert: The normals array is empty.");return}for(let e=0;e<this.normals.length;e++)x.negate(this.normals[e],this.normals[e]);console.log("Normals inverted successfully.")}calculateTangentsAndBitangents(){if(!this.indices||this.indices.length===0){console.warn("Cannot calculate tangents/bitangents: Mesh data has no indices.");return}if(!this.uvs||this.uvs.length===0){console.warn("Cannot calculate tangents/bitangents: Mesh data has no UVs.");return}if(!this.normals||this.normals.length===0){console.warn("Cannot calculate tangents/bitangents: Mesh data has no normals.");return}let e=Array.from({length:this.vertices.length},()=>x.create()),t=Array.from({length:this.vertices.length},()=>x.create());for(let r=0;r<this.indices.length;r+=3){let n=this.indices[r],s=this.indices[r+1],o=this.indices[r+2],a=this.vertices[n],l=this.vertices[s],h=this.vertices[o],c=this.uvs[n],d=this.uvs[s],f=this.uvs[o],m=x.sub(x.create(),l,a),p=x.sub(x.create(),h,a),v=Z.sub(Z.create(),d,c),g=Z.sub(Z.create(),f,c),_=v[0]*g[1]-g[0]*v[1],w=Math.abs(_)<1e-6?0:1/_,b=x.create();b[0]=w*(g[1]*m[0]-v[1]*p[0]),b[1]=w*(g[1]*m[1]-v[1]*p[1]),b[2]=w*(g[1]*m[2]-v[1]*p[2]);let E=x.create();E[0]=w*(-g[0]*m[0]+v[0]*p[0]),E[1]=w*(-g[0]*m[1]+v[0]*p[1]),E[2]=w*(-g[0]*m[2]+v[0]*p[2]),x.add(e[n],e[n],b),x.add(e[s],e[s],b),x.add(e[o],e[o],b),x.add(t[n],t[n],E),x.add(t[s],t[s],E),x.add(t[o],t[o],E)}for(let r=0;r<this.vertices.length;++r){let n=this.normals[r],s=e[r];x.scaleAndAdd(s,s,n,-x.dot(n,s)),x.normalize(s,s);let o=t[r];x.cross(o,n,s),x.normalize(o,o)}this.tangents=e,this.bitangents=t}toJsonObject(){return{...super.toJsonObject(),uuid:this.uuid,vertices:this.vertices,normals:this.normals,uvs:this.uvs,indices:this.indices||[],tangents:this.tangents||[],bitangents:this.bitangents||[]}}fromJson(e){super.fromJson(e),this.vertices=e.vertices,this.normals=e.normals,this.uvs=e.uvs,this.indices=e.indices,this.tangents=e.tangents,this.bitangents=e.bitangents}},Se=class extends V{static{u(this,"Mesh")}constructor(){super("Mesh")}toJsonObject(){return{...super.toJsonObject(),meshData:this.meshData.toJsonObject()}}fromJson(e){super.fromJson(e),this.meshData=new X([]),this.meshData.fromJson(e.meshData)}};var So={floats:12,position:0,normal:3,uv:6,extra:8},dr=class i extends X{static{u(this,"PackedMeshData")}constructor(e,t,r=So){super([]),this.packedVertices=e,this.packedIndices=t,this.layout=r,this.providedNormals=!0,this.sharesBuffers=!0,this.localSphere=i.sphereOf(e,r)}static fromInterleaved(e,t,r=So){return new i(e,t,r)}get vertexCount(){return Math.floor(this.packedVertices.length/this.layout.floats)}get indexCount(){return this.packedIndices.length}calculateNormals(){}calculateTangentsAndBitangents(){}static sphereOf(e,t){let r=t.floats,n=t.position,s=Math.floor(e.length/r);if(!s)return{center:new Float32Array(3),radius:0};let o=1/0,a=1/0,l=1/0,h=-1/0,c=-1/0,d=-1/0;for(let _=0;_<s;_++){let T=_*r+n,w=e[T],b=e[T+1],E=e[T+2];w<o&&(o=w),w>h&&(h=w),b<a&&(a=b),b>c&&(c=b),E<l&&(l=E),E>d&&(d=E)}let f=(o+h)/2,m=(a+c)/2,p=(l+d)/2,v=0;for(let _=0;_<s;_++){let T=_*r+n,w=e[T]-f,b=e[T+1]-m,E=e[T+2]-p;v=Math.max(v,w*w+b*b+E*E)}return{center:new Float32Array([f,m,p]),radius:Math.sqrt(v)}}};var Ei=class{static{u(this,"ObjParser")}constructor(){this.tempVertices=[],this.tempNormals=[],this.tempUVs=[],this.tempFaces=[],this.outputVertices=[],this.outputNormals=[],this.outputUVs=[],this.outputIndices=[]}parse(e){this.resetParser();let t=e.split(`
`);for(let r of t){let n=r.trim();if(n.length===0||n.startsWith("#"))continue;let s=n.split(/\s+/);switch(s[0]){case"v":this.parseVertex(s);break;case"vt":this.parseUV(s);break;case"vn":this.parseNormal(s);break;case"f":this.parseFace(s);break;default:break}}return this.consolidateMeshData(),new X(this.outputVertices,this.outputNormals,this.outputUVs,this.outputIndices)}resetParser(){this.tempVertices=[],this.tempNormals=[],this.tempUVs=[],this.tempFaces=[],this.outputVertices=[],this.outputNormals=[],this.outputUVs=[],this.outputIndices=[]}parseVertex(e){this.tempVertices.push(parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3]))}parseUV(e){this.tempUVs.push(parseFloat(e[1]),parseFloat(e[2]))}parseNormal(e){this.tempNormals.push(parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3]))}parseFace(e){let t={positions:[],uvs:[],normals:[]};for(let r=1;r<e.length;r++){let s=e[r].split("/").map(o=>parseInt(o,10));t.positions.push(s[0]-1),s.length>1&&!isNaN(s[1])?t.uvs.push(s[1]-1):t.uvs.push(-1),s.length>2&&!isNaN(s[2])||s.length===2&&isNaN(s[1])?t.normals.push(s[2]-1):t.normals.push(-1)}if(t.positions.length>=3)for(let r=1;r<t.positions.length-1;r++)this.tempFaces.push({positions:[t.positions[0],t.positions[r],t.positions[r+1]],uvs:t.uvs.includes(-1)?[-1,-1,-1]:[t.uvs[0],t.uvs[r],t.uvs[r+1]],normals:t.normals.includes(-1)?[-1,-1,-1]:[t.normals[0],t.normals[r],t.normals[r+1]]})}consolidateMeshData(){let e=new Map,t=0;for(let r of this.tempFaces)for(let n=0;n<3;n++){let s=r.positions[n],o=r.uvs[n],a=r.normals[n],l=`${s}/${o}/${a}`;e.has(l)||(e.set(l,t),this.outputVertices.push(x.fromValues(this.tempVertices[s*3+0],this.tempVertices[s*3+1],this.tempVertices[s*3+2])),o!==-1?this.outputUVs.push(Z.fromValues(this.tempUVs[o*2+0],this.tempUVs[o*2+1])):this.outputUVs.push(Z.fromValues(0,0)),a!==-1?this.outputNormals.push(x.fromValues(this.tempNormals[a*3+0],this.tempNormals[a*3+1],this.tempNormals[a*3+2])):this.outputNormals.push(x.fromValues(0,0,0)),t++),this.outputIndices.push(e.get(l))}}};var ct=class{static{u(this,"CameraUBO")}constructor(e){this.BINDING_POINT=0,this.gl=e,this.ubo=e.createBuffer(),this.data=new Float32Array(32),this.gl.bindBuffer(this.gl.UNIFORM_BUFFER,this.ubo),this.gl.bufferData(this.gl.UNIFORM_BUFFER,this.data.byteLength,this.gl.DYNAMIC_DRAW),this.gl.bindBufferBase(this.gl.UNIFORM_BUFFER,this.BINDING_POINT,this.ubo),this.gl.bindBuffer(this.gl.UNIFORM_BUFFER,null)}update(e,t){this.data.set(e,0),this.data.set(t,16),this.gl.bindBuffer(this.gl.UNIFORM_BUFFER,this.ubo),this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,this.data),this.gl.bindBuffer(this.gl.UNIFORM_BUFFER,null)}bind(){this.gl.bindBufferBase(this.gl.UNIFORM_BUFFER,this.BINDING_POINT,this.ubo),this.gl.bindBuffer(this.gl.UNIFORM_BUFFER,null)}dispose(){this.gl.deleteBuffer(this.ubo)}};var ut=class{static{u(this,"CanvasViewport")}};ut.rendererWidth=0;ut.rendererHeight=0;var fr=class{static{u(this,"Colors")}static get white(){return new y(1,1,1)}static get black(){return new y(0,0,0)}static get red(){return new y(1,0,0)}static get green(){return new y(0,1,0)}static get blue(){return new y(0,0,1)}static get yellow(){return new y(1,1,0)}static get cyan(){return new y(0,1,1)}static get magenta(){return new y(1,0,1)}static get gray(){return new y(.5,.5,.5)}static get grey(){return new y(.5,.5,.5)}static get clear(){return new y(0,0,0,0)}static get transparent(){return new y(0,0,0,0)}static get cornflowerBlue(){return new y(.392,.584,.929,1)}static get aliceBlue(){return new y(.941,.973,1)}static get antiqueWhite(){return new y(.98,.922,.843)}static get aqua(){return new y(0,1,1)}static get aquamarine(){return new y(.498,1,.831)}static get azure(){return new y(.941,1,1)}static get beige(){return new y(.961,.961,.863)}static get bisque(){return new y(1,.894,.769)}static get blanchedAlmond(){return new y(1,.922,.804)}static get blueViolet(){return new y(.541,.169,.886)}static get brown(){return new y(.647,.165,.165)}static get burlyWood(){return new y(.871,.722,.529)}static get cadetBlue(){return new y(.373,.62,.627)}static get chartreuse(){return new y(.498,1,0)}static get chocolate(){return new y(.824,.412,.118)}static get coral(){return new y(1,.498,.314)}static get crimson(){return new y(.863,.078,.235)}static get darkBlue(){return new y(0,0,.545)}static get darkCyan(){return new y(0,.545,.545)}static get darkGoldenrod(){return new y(.722,.525,.043)}static get darkGray(){return new y(.663,.663,.663)}static get darkGreen(){return new y(0,.392,0)}static get darkKhaki(){return new y(.741,.718,.42)}static get darkMagenta(){return new y(.545,0,.545)}static get darkOliveGreen(){return new y(.333,.42,.184)}static get darkOrange(){return new y(1,.549,0)}static get darkOrchid(){return new y(.6,.196,.8)}static get darkRed(){return new y(.545,0,0)}static get darkSalmon(){return new y(.914,.588,.478)}static get darkSeaGreen(){return new y(.557,.737,.557)}static get darkSlateBlue(){return new y(.282,.239,.545)}static get darkSlateGray(){return new y(.184,.31,.31)}static get darkTurquoise(){return new y(0,.808,.82)}static get darkViolet(){return new y(.58,0,.827)}static get deepPink(){return new y(1,.078,.576)}static get deepSkyBlue(){return new y(0,.749,1)}static get dimGray(){return new y(.412,.412,.412)}static get dodgerBlue(){return new y(.118,.565,1)}static get firebrick(){return new y(.698,.133,.133)}static get floralWhite(){return new y(1,.98,.941)}static get forestGreen(){return new y(.133,.545,.133)}static get fuchsia(){return new y(1,0,1)}static get gainsboro(){return new y(.863,.863,.863)}static get ghostWhite(){return new y(.973,.973,1)}static get gold(){return new y(1,.843,0)}static get goldenrod(){return new y(.855,.647,.125)}static get greenYellow(){return new y(.678,1,.184)}static get honeydew(){return new y(.941,1,.941)}static get hotPink(){return new y(1,.412,.706)}static get indianRed(){return new y(.804,.361,.361)}static get indigo(){return new y(.294,0,.51)}static get ivory(){return new y(1,1,.941)}static get khaki(){return new y(.941,.902,.549)}static get lavender(){return new y(.902,.902,.98)}static get lavenderBlush(){return new y(1,.941,.961)}static get lawnGreen(){return new y(.486,.988,0)}static get lemonChiffon(){return new y(1,.98,.804)}static get lightBlue(){return new y(.678,.847,.902)}static get lightCoral(){return new y(.941,.502,.502)}static get lightCyan(){return new y(.878,1,1)}static get lightGoldenrodYellow(){return new y(.98,.98,.824)}static get lightGray(){return new y(.827,.827,.827)}static get lightGreen(){return new y(.565,.933,.565)}static get lightPink(){return new y(1,.714,.757)}static get lightSalmon(){return new y(1,.627,.478)}static get lightSeaGreen(){return new y(.125,.698,.667)}static get lightSkyBlue(){return new y(.529,.808,.98)}static get lightSlateGray(){return new y(.467,.533,.6)}static get lightSteelBlue(){return new y(.69,.769,.871)}static get lightYellow(){return new y(1,1,.878)}static get lime(){return new y(0,1,0)}static get limeGreen(){return new y(.196,.804,.196)}static get linen(){return new y(.98,.941,.902)}static get maroon(){return new y(.5,0,0)}static get mediumAquamarine(){return new y(.4,.804,.667)}static get mediumBlue(){return new y(0,0,.804)}static get mediumOrchid(){return new y(.729,.333,.827)}static get mediumPurple(){return new y(.576,.439,.859)}static get mediumSeaGreen(){return new y(.235,.702,.443)}static get mediumSlateBlue(){return new y(.482,.408,.933)}static get mediumSpringGreen(){return new y(0,.98,.604)}static get mediumTurquoise(){return new y(.282,.82,.8)}static get mediumVioletRed(){return new y(.78,.082,.522)}static get midnightBlue(){return new y(.098,.098,.439)}static get mintCream(){return new y(.961,1,.98)}static get mistyRose(){return new y(1,.894,.882)}static get moccasin(){return new y(1,.894,.71)}static get navajoWhite(){return new y(1,.871,.678)}static get navy(){return new y(0,0,.5)}static get oldLace(){return new y(.992,.961,.902)}static get olive(){return new y(.5,.5,0)}static get oliveDrab(){return new y(.42,.557,.137)}static get orange(){return new y(1,.647,0)}static get orangeRed(){return new y(1,.271,0)}static get orchid(){return new y(.855,.439,.839)}static get paleGoldenrod(){return new y(.933,.91,.667)}static get paleGreen(){return new y(.596,.984,.596)}static get paleTurquoise(){return new y(.686,.933,.933)}static get paleVioletRed(){return new y(.859,.439,.576)}static get papayaWhip(){return new y(1,.937,.835)}static get peachPuff(){return new y(1,.855,.725)}static get peru(){return new y(.804,.522,.247)}static get pink(){return new y(1,.753,.796)}static get plum(){return new y(.867,.627,.867)}static get powderBlue(){return new y(.69,.878,.902)}static get purple(){return new y(.5,0,.5)}static get rosyBrown(){return new y(.737,.561,.561)}static get royalBlue(){return new y(.255,.412,.882)}static get saddleBrown(){return new y(.545,.271,.075)}static get salmon(){return new y(.98,.502,.447)}static get sandyBrown(){return new y(.957,.643,.376)}static get seaGreen(){return new y(.18,.545,.341)}static get seaShell(){return new y(1,.961,.933)}static get sienna(){return new y(.627,.322,.176)}static get silver(){return new y(.753,.753,.753)}static get skyBlue(){return new y(.529,.808,.922)}static get slateBlue(){return new y(.416,.353,.804)}static get slateGray(){return new y(.439,.5,.565)}static get snow(){return new y(1,.98,.98)}static get springGreen(){return new y(0,1,.498)}static get steelBlue(){return new y(.275,.51,.706)}static get tan(){return new y(.824,.706,.549)}static get teal(){return new y(0,.5,.5)}static get thistle(){return new y(.847,.749,.847)}static get tomato(){return new y(1,.388,.278)}static get turquoise(){return new y(.251,.878,.816)}static get violet(){return new y(.933,.51,.933)}static get wheat(){return new y(.961,.871,.702)}static get whiteSmoke(){return new y(.961,.961,.961)}static get yellowGreen(){return new y(.604,.804,.196)}};var Mo=class{static{u(this,"EventEmitter")}constructor(){this.listeners=new Map}on(e,t){var r;this.listeners.has(e)||this.listeners.set(e,[]),(r=this.listeners.get(e))===null||r===void 0||r.push(t)}emit(e,t){var r;this.listeners.has(e)&&((r=this.listeners.get(e))===null||r===void 0||r.forEach(n=>n(t)))}};var Ro=class{static{u(this,"Signal")}constructor(){this._listeners=new Set}on(e){return this._listeners.add(e),()=>this._listeners.delete(e)}once(e){let t=this.on(r=>{t(),e(r)});return t}emit(e){for(let t of[...this._listeners])t(e)}get listeners(){return this._listeners.size}clear(){this._listeners.clear()}};var he=class i{static{u(this,"Smooth")}static step(e,t,r){let n=Math.min(Math.max((r-e)/(t-e),0),1);return n*n*(3-2*n)}static edge(e,t,r){return t<=e?r<e?0:1:i.step(e,t,r)}static band(e,t,r,n){return i.edge(t-n,t+n,e)*(1-i.edge(r-n,r+n,e))}static clamp01(e){return Math.min(Math.max(e,0),1)}static clamp(e,t=0,r=1){return Math.min(Math.max(e,t),r)}static lerp(e,t,r){return e+(t-e)*r}static follow(e,t){return 1-Math.exp(-e*t)}static towards(e,t,r){return e<t?Math.min(t,e+r):Math.max(t,e-r)}};var de=class{static{u(this,"Mouse")}static getMousePosition(){return{...this.mousePosition}}static getMouseMovement(){return{...this.mouseMovement}}static isMouseButtonDown(e){return this.mouseButtonDown[e]===!0}static getMouseWheelDelta(){return{x:this.wheelX,y:this.wheelY}}};de.mouseButtonDown={};de.mouseClickPosition={x:0,y:0};de.mousePosition={x:0,y:0};de.mouseMovement={x:0,y:0};de.wheelX=0;de.wheelY=0;var me=class{static{u(this,"Keybord")}static isKeyDown(e){return this.keyDown[e.toLowerCase()]===!0}static isKeyPressed(e){return this.keyPress[e.toLowerCase()]===!0}static isKeyReleased(e){return this.keyUp[e.toLowerCase()]===!0}};me.router=null;me.keyDown={};me.keyUp={};me.keyPress={};var Qn=class{static{u(this,"GamepadManager")}static get gamepads(){return this._gamepads}static update(){this._gamepads=Array.from(navigator.getGamepads())}};Qn._gamepads=[];var Io=class{static{u(this,"InputFrame")}static clear(){de.mouseMovement.x=0,de.mouseMovement.y=0,de.wheelX=0,de.wheelY=0,me.keyUp={},me.keyPress={}}};var Y=class extends V{static{u(this,"NumberRange")}constructor(e,t=0,r=0,n=0){super("Range"),this._value=e,this._min=t,this._max=r,this._step=n}toJsonObject(){return{...super.toJsonObject(),min:this._min,max:this._max,step:this._step,value:this._value}}fromJson(e){this.min=e.min,this.max=e.max,this.step=e.step,this.value=e.value}get value(){return this._value}set value(e){this._value=Math.max(this._min,Math.min(this._max,e))}get min(){return this._min}set min(e){this._min=e,this._min>this._max&&(this._max=this._min),this.value=this._value}get max(){return this._max}set max(e){this._max=e,this._max<this._min&&(this._min=this._max),this.value=this._value}get step(){return this._step}set step(e){this._step=e}};var Zn;(function(i){i[i.LINEAR=0]="LINEAR",i[i.EXPONENTIAL=1]="EXPONENTIAL",i[i.EXPONEMTIAL_SQUARED=2]="EXPONEMTIAL_SQUARED"})(Zn||(Zn={}));var bi=class extends V{static{u(this,"SceneFog")}constructor(e="Scene Fog"){super("SceneFog"),this.name=e,this.enabled=!0,this.fogType=Zn.LINEAR,this.distance=.01,this.density=.001,this.heightFalloff=0,this.baseHeight=0,this.color=fr.grey,this.colorFromSky=!0}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var mr=class i extends V{static{u(this,"Vector2")}static get className(){return"Vector2"}get vector(){return this._vec}get x(){return this.vector[0]}set x(e){this.vector[0]=e}get y(){return this.vector[1]}set y(e){this.vector[1]=e}constructor(e=0,t=0){super("Vector2"),this._vec=Z.fromValues(e,t)}fromJson(e){super.fromJson(e),this.x=e.x,this.y=e.y}toJsonObject(){return{type:this.constructor.name,className:i.className,x:this.x,y:this.y}}set(e=0,t=0){this.x=e,this.y=t}},ve=class i extends mr{static{u(this,"Vector3")}get vector(){return this._vec}get x(){return this.vector[0]}set x(e){this.vector[0]=e}get y(){return this.vector[1]}set y(e){this.vector[1]=e}get z(){return this.vector[2]}set z(e){this.vector[2]=e}constructor(e=0,t=0,r=0){super(e,t),this._className="Vector3",this._vec=x.fromValues(e,t,r)}fromJson(e){super.fromJson(e),this.z=e.z}toJsonObject(){return{...super.toJsonObject(),className:i.className,z:this.z}}set(e=0,t=0,r=0){super.set(e,t),this.z=r}},Co=class i extends ve{static{u(this,"Vector4")}get vector(){return this._vec}get x(){return this.vector[0]}set x(e){this.vector[0]=e}get y(){return this.vector[1]}set y(e){this.vector[1]=e}get z(){return this.vector[2]}set z(e){this.vector[2]=e}get w(){return this.vector[3]}set w(e){this.vector[3]=e}constructor(e=0,t=0,r=0,n=0){super(e,t,r),this._className="Vector4",this._vec=oe.fromValues(e,t,r,n)}fromJson(e){super.fromJson(e),this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w}toJsonObject(){return{type:this.constructor.name,className:i.className,x:this.x,y:this.y,z:this.z,w:this.w}}set(e=0,t=0,r=0,n=0){super.set(e,t,r),this.w=n}};var dt=class i extends V{static{u(this,"Transform")}static get className(){return"Transform"}constructor(){super("Transform"),this._parent=null,this._children=[],this._dirty=!0,this.parentEntity=null,this._version=0,this._position=x.create(),this._rotation=L.create(),this._rotationInDegrees=x.create(),this._scale=x.fromValues(1,1,1),this._modelMatrix=S.create(),this._localMatrix=S.create(),this._uuid=lt(),this._dirty=!0}get version(){return this._version}get modelMatrix(){return this.current}get current(){return this._dirty&&this.updateMatrices(),this._modelMatrix}get localPosition(){return this._position}get localRotation(){return this._rotationInDegrees}get localRotationQuat(){return this._rotation}get localScale(){return this._scale}get worldPosition(){let e=x.create();return S.getTranslation(e,this.current),e}set worldPosition(e){if(this._parent){let t=S.create();S.invert(t,this._parent.modelMatrix),x.transformMat4(this._position,e,t)}else x.copy(this._position,e);this._dirty=!0}get worldRotationQuat(){return i.rotationOf(L.create(),this.current)}set worldRotationQuat(e){if(this._parent){let t=L.create();L.invert(t,this._parent.worldRotationQuat),L.multiply(this._rotation,t,e)}else L.copy(this._rotation,e);L.normalize(this._rotation,this._rotation),this.updateEulerFromQuat(),this._dirty=!0}get worldRotation(){let e=x.create();return i.toEuler(e,this.worldRotationQuat),x.scale(e,e,180/Math.PI),e}set worldRotation(e){let t=L.create();L.fromEuler(t,e[0],e[1],e[2]),this.worldRotationQuat=t}get worldScale(){let e=x.create();return S.getScaling(e,this.current),e}set worldScale(e){if(this._parent){let t=this._parent.worldScale;this._scale[0]=e[0]/t[0],this._scale[1]=e[1]/t[1],this._scale[2]=e[2]/t[2]}else x.copy(this._scale,e);this._dirty=!0}get parent(){return this._parent}get children(){return this._children}setLocalPosition(e=0,t=0,r=0){x.set(this._position,e,t,r),this._dirty=!0}setLocalRotation(e=0,t=0,r=0){x.set(this._rotationInDegrees,e,t,r),L.fromEuler(this._rotation,e,t,r),this._dirty=!0}setLocalScale(e=1,t=1,r=1){x.set(this._scale,e,t,r),this._dirty=!0}setWorldPosition(e=0,t=0,r=0){this.worldPosition=x.fromValues(e,t,r)}setWorldRotation(e=0,t=0,r=0){this.worldRotation=x.fromValues(e,t,r)}setWorldScale(e=1,t=1,r=1){this.worldScale=x.fromValues(e,t,r)}translate(e=0,t=0,r=0){x.add(this._position,this._position,x.fromValues(e,t,r)),this._dirty=!0}rotate(e=0,t=0,r=0){let n=L.create();L.fromEuler(n,e,t,r),L.multiply(this._rotation,this._rotation,n),L.normalize(this._rotation,this._rotation),this.updateEulerFromQuat(),this._dirty=!0}scale(e=1,t=1,r=1){x.multiply(this._scale,this._scale,x.fromValues(e,t,r)),this._dirty=!0}updateMatrices(){let e=this._dirty;e&&(S.fromRotationTranslationScale(this._localMatrix,this._rotation,this._position,this._scale),this._parent?S.multiply(this._modelMatrix,this._parent.current,this._localMatrix):S.copy(this._modelMatrix,this._localMatrix),this._version++,this._dirty=!1);for(let t of this._children)t.setDirty(e||t._dirty),t.updateMatrices()}setParent(e){if(this._parent){let t=this._parent._children.indexOf(this);t>-1&&this._parent._children.splice(t,1)}this._parent=e,this._parent&&this._parent._children.push(this),this._dirty=!0}get right(){let e=this.current;return x.fromValues(e[0],e[1],e[2])}get left(){return x.negate(x.create(),this.right)}get up(){let e=this.current;return x.fromValues(e[4],e[5],e[6])}get down(){return x.negate(x.create(),this.up)}get forward(){let e=this.current;return x.fromValues(e[8],e[9],e[10])}get back(){return x.negate(x.create(),this.forward)}lookAt(e,t){let r=e instanceof ve?e.vector:e,n=t instanceof ve?t.vector:t||x.fromValues(0,1,0),s=this.worldPosition,o=x.normalize(x.create(),x.sub(x.create(),r,s)),a=x.normalize(x.create(),x.cross(x.create(),n,o)),l=x.cross(x.create(),o,a),h=S.fromValues(a[0],a[1],a[2],0,l[0],l[1],l[2],0,o[0],o[1],o[2],0,s[0],s[1],s[2],1),c=L.create();S.getRotation(c,h),this.worldRotationQuat=c,this._dirty=!0}toJsonObject(){var e;return{...super.toJsonObject(),uuid:this.uuid,parent:(e=this.parent)===null||e===void 0?void 0:e.uuid,position:[this.localPosition[0],this.localPosition[1],this.localPosition[2]],rotation:[this.localRotation[0],this.localRotation[1],this.localRotation[2]],scale:[this.localScale[0],this.localScale[1],this.localScale[2]]}}fromJson(e){super.fromJson(e),this.setLocalPosition(e.position[0],e.position[1],e.position[2]),this.setLocalRotation(e.rotation[0],e.rotation[1],e.rotation[2]),this.setLocalScale(e.scale[0],e.scale[1],e.scale[2]),this._dirty=!0}rotateByQuat(e){L.multiply(this._rotation,e,this._rotation),L.normalize(this._rotation,this._rotation),this.updateEulerFromQuat(),this._dirty=!0}setDirty(e){this._dirty=e}setLocalRotationQuat(e){L.copy(this._rotation,e),L.normalize(this._rotation,this._rotation),this.updateEulerFromQuat(),this._dirty=!0}updateEulerFromQuat(){let e=x.create();i.toEuler(e,this._rotation),x.scale(this._rotationInDegrees,e,180/Math.PI)}getEulerFromQuat(e){let t=x.create();return i.toEuler(t,e),x.scale(t,t,180/Math.PI),t}static rotationOf(e,t){let r=Math.hypot(t[0],t[1],t[2])||1,n=Math.hypot(t[4],t[5],t[6])||1,s=Math.hypot(t[8],t[9],t[10])||1,a=t[0]*(t[5]*t[10]-t[6]*t[9])-t[4]*(t[1]*t[10]-t[2]*t[9])+t[8]*(t[1]*t[6]-t[2]*t[5])<0?-1/r:1/r,l=Ae.fromValues(t[0]*a,t[1]*a,t[2]*a,t[4]/n,t[5]/n,t[6]/n,t[8]/s,t[9]/s,t[10]/s);return L.normalize(e,L.fromMat3(e,l))}static toEuler(e,t){let r=t[0],n=t[1],s=t[2],o=t[3],a=Math.max(-1,Math.min(1,2*(o*n-s*r)));e[0]=Math.atan2(2*(o*r+n*s),1-2*(r*r+n*n)),e[1]=Math.asin(a),e[2]=Math.atan2(2*(o*s+r*n),1-2*(n*n+s*s))}};Object.defineProperty(dt.prototype,"position",{get:u(function(){return this.localPosition},"get")});Object.defineProperty(dt.prototype,"rotation",{get:u(function(){return this.localRotation},"get")});Object.defineProperty(dt.prototype,"rotationQuat",{get:u(function(){return this.localRotationQuat},"get")});var H;(function(i){i[i.STATIC=-1]="STATIC",i[i.LIGHT_AMBIENT=0]="LIGHT_AMBIENT",i[i.LIGHT_DIRECTIONAL=1]="LIGHT_DIRECTIONAL",i[i.LIGHT_POINT=2]="LIGHT_POINT",i[i.LIGHT_SPOT=3]="LIGHT_SPOT",i[i.CAMERA=4]="CAMERA",i[i.SCENE=5]="SCENE"})(H||(H={}));var Lu=32,Ht=class i{static{u(this,"ShadowMatrices")}static directional(e,t,r,n){let s=x.normalize(x.create(),e),o=Math.abs(s[1])>.999?x.fromValues(0,0,1):x.fromValues(0,1,0),a=S.lookAt(S.create(),x.scale(x.create(),s,-r),[0,0,0],o),l=S.ortho(S.create(),-r,r,-r,r,.1,i.directionalDepthRange(r)),h=S.multiply(S.create(),l,a),c=2/n*Math.max(Math.round(n/Lu),1),d=[h[12],h[13],h[14]];for(let f=0;f<3;f++){let m=h[f]*t[0]+h[f+4]*t[1]+h[f+8]*t[2];h[12+f]=d[f]-Math.round(m/c)*c}return h}static directionalDepthRange(e){return e*3}static spotFov(e){return Math.min(170,e.coneAngles.outer*2+2)*(Math.PI/180)}static spot(e){let t=e.transform.worldPosition,r=x.normalize(x.create(),e.toLightDirection),n=Math.abs(r[1])>.999?x.fromValues(0,0,1):x.fromValues(0,1,0),s=x.add(x.create(),t,r),o=S.perspective(S.create(),i.spotFov(e),1,.05,Math.max(.1,e.range));return S.multiply(S.create(),o,S.lookAt(S.create(),t,s,n))}static cubeFaceFor(e){let[t,r,n]=[Math.abs(e[0]),Math.abs(e[1]),Math.abs(e[2])];return t>=r&&t>=n?e[0]>0?0:1:r>=n?e[1]>0?2:3:e[2]>0?4:5}static point(e){let t=e.transform.worldPosition,r=S.perspective(S.create(),es*(Math.PI/180),1,.05,Math.max(.1,e.range));return Or.map(({dir:n,up:s})=>{let o=x.add(x.create(),t,n);return S.multiply(S.create(),r,S.lookAt(S.create(),t,o,s))})}};var Wt=4096,Ve={directional:1,spot:4,point:2},ts=Ve.directional+Ve.spot+Ve.point,Xt=Ve.directional+Ve.spot+6*Ve.point,es=95,Ai={directional:[{x:0,y:0,size:2048}],spot:[0,1,2,3].map(i=>({x:2048+i%2*1024,y:Math.floor(i/2)*1024,size:1024})),point:Array.from({length:12},(i,e)=>({x:e%4*512,y:2048+Math.floor(e/4)*512,size:512}))},pr=class i{static{u(this,"ShadowPlanner")}static plan(e,t,r){var n,s,o,a,l;let h=e.filter(_=>_.castShadows),c=u((_,T)=>h.filter(w=>w.entityType===_).map(w=>({l:w,d:x.distance(w.transform.worldPosition,t)})).sort((w,b)=>w.d-b.d).slice(0,T).sort((w,b)=>e.indexOf(w.l)-e.indexOf(b.l)).map(w=>w.l),"nearest"),d=(n=r.atlasSize)!==null&&n!==void 0?n:Wt,f=Math.min(Ve.spot,Math.max(0,(o=(s=r.budget)===null||s===void 0?void 0:s.spot)!==null&&o!==void 0?o:Ve.spot)),m=Math.min(Ve.point,Math.max(0,(l=(a=r.budget)===null||a===void 0?void 0:a.point)!==null&&l!==void 0?l:Ve.point)),p=u(_=>i.scaledTile(_,d),"tile"),v={atlasSize:d,slots:[],views:[],slotOf:new Map},g=u((_,T,w,b)=>{v.slotOf.set(_,v.slots.length),v.slots.push({light:_,firstView:v.views.length,viewCount:T.length,texelSize:w,perspective:b});for(let E of T)v.views.push({light:_,...E})},"addSlot");return c(H.LIGHT_DIRECTIONAL,Ve.directional).forEach((_,T)=>{let w=p(Ai.directional[T]),b=Ht.directional(_.direction,t,r.directionalDistance,w.size);g(_,[{rect:w,matrix:b}],2*r.directionalDistance/w.size,!1)}),c(H.LIGHT_SPOT,f).forEach((_,T)=>{let w=p(Ai.spot[T]);g(_,[{rect:w,matrix:Ht.spot(_)}],2*Math.tan(Ht.spotFov(_)/2)/w.size,!0)}),c(H.LIGHT_POINT,m).forEach((_,T)=>{let w=p(Ai.point[T*6]).size,b=2*Math.tan(es*Math.PI/360)/w;g(_,Ht.point(_).map((E,A)=>({matrix:E,rect:p(Ai.point[T*6+A])})),b,!0)}),v}static pack(e,t,r,n=we.Softer){var s;let o=(s=e.atlasSize)!==null&&s!==void 0?s:Wt,a=rs,l=r??new Float32Array(a.slots*4);return l.fill(0),e.views.forEach((h,c)=>{l.set(h.matrix,(a.matrices+c*4)*4);let d=1/o;l.set([h.rect.x*d,h.rect.y*d,h.rect.size*d,h.rect.size*d],(a.rects+c)*4)}),e.slots.forEach((h,c)=>{var d;l.set([h.texelSize,h.perspective?1:0,0,h.firstView],(a.params+c)*4);let f=Math.min(1,Math.max(0,(d=h.light.shadowStrength)!==null&&d!==void 0?d:1));l.set([f,Math.max(0,h.light.shadowDepthBias),Math.max(0,h.light.shadowNormalBias),0],(a.extra+c)*4)}),l.set([1/o,n,t?1:0,0],a.atlas*4),l}static scaledTile(e,t){if(t===Wt)return e;let r=t/Wt;return{x:e.x*r,y:e.y*r,size:e.size*r}}},Or=[{dir:[1,0,0],up:[0,-1,0]},{dir:[-1,0,0],up:[0,-1,0]},{dir:[0,1,0],up:[0,0,1]},{dir:[0,-1,0],up:[0,0,-1]},{dir:[0,0,1],up:[0,-1,0]},{dir:[0,0,-1],up:[0,-1,0]}],rs={matrices:0,rects:4*Xt,params:5*Xt,extra:5*Xt+ts,atlas:5*Xt+2*ts,slots:5*Xt+2*ts+1},we;(function(i){i[i.Hard=1]="Hard",i[i.Soft=4]="Soft",i[i.Softer=16]="Softer"})(we||(we={}));var Ne;(function(i){i[i.Small=1024]="Small",i[i.Medium=2048]="Medium",i[i.Large=4096]="Large"})(Ne||(Ne={}));var ye;(function(i){i[i.Sky=0]="Sky",i[i.Probes=1]="Probes",i[i.Screen=2]="Screen",i[i.Fine=3]="Fine"})(ye||(ye={}));var Te;(function(i){i[i.Flat=0]="Flat",i[i.Volume=1]="Volume",i[i.Fine=2]="Fine"})(Te||(Te={}));var Ce;(function(i){i[i.Low=0]="Low",i[i.Medium=1]="Medium",i[i.High=2]="High",i[i.Ultra=3]="Ultra"})(Ce||(Ce={}));var Lo={[Ce.Low]:{pipeline:{renderScale:.5,dynamicResolution:!0,shadowsEnabled:!0,shadowDistance:40,shadowMapSize:Ne.Small,shadowFilter:we.Soft,maxSpotShadows:1,maxPointShadows:0,terrainDetailDistance:60,reflections:ye.Sky,clouds:Te.Flat},terrain:{lodBias:.6,triplanar:!1,grassRadius:35,grassDensity:1.5,treeShadows:!1}},[Ce.Medium]:{pipeline:{renderScale:.75,dynamicResolution:!0,shadowsEnabled:!0,shadowDistance:50,shadowMapSize:Ne.Medium,shadowFilter:we.Soft,maxSpotShadows:2,maxPointShadows:1,terrainDetailDistance:100,reflections:ye.Probes,clouds:Te.Flat},terrain:{lodBias:.8,triplanar:!0,grassRadius:45,grassDensity:2,treeShadows:!0}},[Ce.High]:{pipeline:{renderScale:1,dynamicResolution:!1,shadowsEnabled:!0,shadowDistance:60,shadowMapSize:Ne.Large,shadowFilter:we.Softer,maxSpotShadows:4,maxPointShadows:2,terrainDetailDistance:150,reflections:ye.Screen,clouds:Te.Volume},terrain:{lodBias:1,triplanar:!0,grassRadius:60,grassDensity:2.5,treeShadows:!0}},[Ce.Ultra]:{pipeline:{renderScale:1,dynamicResolution:!1,shadowsEnabled:!0,shadowDistance:120,shadowMapSize:Ne.Large,shadowFilter:we.Softer,maxSpotShadows:4,maxPointShadows:2,terrainDetailDistance:400,reflections:ye.Fine,clouds:Te.Fine},terrain:{lodBias:1.5,triplanar:!0,grassRadius:90,grassDensity:3.5,treeShadows:!0}}},j=class i{static{u(this,"EngineQuality")}static get reflections(){var e,t,r;return(r=(e=i.host.reflections)!==null&&e!==void 0?e:(t=i.current)===null||t===void 0?void 0:t.reflections)!==null&&r!==void 0?r:ye.Screen}static get clouds(){var e,t,r;return(r=(e=i.host.clouds)!==null&&e!==void 0?e:(t=i.current)===null||t===void 0?void 0:t.clouds)!==null&&r!==void 0?r:Te.Volume}static get mirrorSteps(){var e;return(e=[0,0,16,40][i.reflections])!==null&&e!==void 0?e:0}static scale(e,t){let r=i.host[t];return r===void 0?e:e*r}static pick(e,t){let r=i.host[t];return r??e}static get terrainDetailDistance(){var e,t,r;let n=(t=(e=i.current)===null||e===void 0?void 0:e.terrainDetailDistance.value)!==null&&t!==void 0?t:i.DEFAULT_DETAIL_DISTANCE;return(r=i.host.terrainDetailDistance)!==null&&r!==void 0?r:n}static resetHost(){i.host={}}static preset(e){var t;return(t=Lo[e])!==null&&t!==void 0?t:Lo[Ce.High]}};j.host={};j.current=null;j.DEFAULT_DETAIL_DISTANCE=150;var Si;(function(i){i[i.SRC_ALPHA=WebGL2RenderingContext.SRC_ALPHA]="SRC_ALPHA",i[i.ONE=WebGL2RenderingContext.ONE]="ONE"})(Si||(Si={}));var Mi;(function(i){i[i.ONE_MINUS_SRC_ALPHA=WebGL2RenderingContext.ONE_MINUS_SRC_ALPHA]="ONE_MINUS_SRC_ALPHA",i[i.ONE=WebGL2RenderingContext.ONE]="ONE",i[i.ZERO=WebGL2RenderingContext.ZERO]="ZERO"})(Mi||(Mi={}));var Do;(function(i){i[i.Color=WebGL2RenderingContext.COLOR_BUFFER_BIT]="Color",i[i.Depth=WebGL2RenderingContext.DEPTH_BUFFER_BIT]="Depth",i[i.Stencil=WebGL2RenderingContext.STENCIL_BUFFER_BIT]="Stencil",i[i.ColorAndDepth=WebGL2RenderingContext.COLOR_BUFFER_BIT|WebGL2RenderingContext.DEPTH_BUFFER_BIT]="ColorAndDepth"})(Do||(Do={}));var kr;(function(i){i[i.FRONT=WebGL2RenderingContext.FRONT]="FRONT",i[i.BACK=WebGL2RenderingContext.BACK]="BACK",i[i.NONE=WebGL2RenderingContext.NONE]="NONE"})(kr||(kr={}));var Br;(function(i){i[i.Less=WebGL2RenderingContext.LESS]="Less",i[i.LessOrEqual=WebGL2RenderingContext.LEQUAL]="LessOrEqual",i[i.Greater=WebGL2RenderingContext.GREATER]="Greater",i[i.GreaterOrEqual=WebGL2RenderingContext.GEQUAL]="GreaterOrEqual",i[i.Equal=WebGL2RenderingContext.EQUAL]="Equal",i[i.Always=WebGL2RenderingContext.ALWAYS]="Always",i[i.Never=WebGL2RenderingContext.NEVER]="Never"})(Br||(Br={}));var zr;(function(i){i[i.CounterClockwise=WebGL2RenderingContext.CCW]="CounterClockwise",i[i.Clockwise=WebGL2RenderingContext.CW]="Clockwise"})(zr||(zr={}));var Ri;(function(i){i.EntityBehaviour="EntityBehaviour",i.RenderBehaviour="RenderBehaviour",i.RenderPipeline="RenderPipeline",i.Material="Material",i.Shader="Shader",i.Light="Light",i.Entity="Entity",i.Scene="Scene",i.Transform="Transform",i.Mesh="Mesh",i.AudioFilter="AudioFilter"})(Ri||(Ri={}));var Po;(function(i){i[i.RIGHT=0]="RIGHT",i[i.LEFT=1]="LEFT",i[i.TOP=2]="TOP",i[i.BOTTOM=3]="BOTTOM",i[i.FRONT=4]="FRONT",i[i.BACK=5]="BACK"})(Po||(Po={}));var xt;(function(i){i[i.POINTS=0]="POINTS",i[i.LINES=1]="LINES",i[i.LINE_STRIP=2]="LINE_STRIP",i[i.LINE_LOOP=3]="LINE_LOOP",i[i.TRIANGLES=4]="TRIANGLES",i[i.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",i[i.TRIANGLE_FAN=6]="TRIANGLE_FAN"})(xt||(xt={}));var re;(function(i){i[i.PRE_SCENE=1]="PRE_SCENE",i[i.OPAQUE=2]="OPAQUE",i[i.TRANSPARENT=3]="TRANSPARENT",i[i.POST_SCENE=4]="POST_SCENE",i[i.SKYBOX=5]="SKYBOX"})(re||(re={}));var M;(function(i){i.U_TIME="u_time",i.U_SCREEN_RESOLUTION="u_screenResolution",i.U_MVP_MATRIX="u_mvpMatrix",i.U_VIEW_MATRIX="u_viewMatrix",i.U_MODEL_MATRIX="u_modelMatrix",i.U_NORMAL_MATRIX="u_normalMatrix",i.U_WORLD_MATRIX="u_worldMatrix",i.U_WORLD_INVERSE_TRANSPOSE_MATRIX="u_worldInverseTransposeMatrix",i.U_MAT_COLOR="u_matColor",i.U_UV_SCALE="u_uvScale",i.U_UV_OFFSET="u_uvOffset",i.U_SPECULAR_STRENGTH="u_specularStrength",i.U_ROUGHNESS="u_roughness",i.U_MAIN_TEX="u_mainTex",i.U_NORMAL_TEX="u_normalMap",i.U_NORMAL_MAP_STRENGTH="u_normalMapStrength",i.U_CAMERA_POSITION="u_cameraPosition",i.A_POSITION="a_position",i.A_NORMAL="a_normal",i.A_UV="a_uv",i.A_TANGENT="a_tangent",i.A_JOINTS="a_joints",i.A_WEIGHTS="a_weights",i.A_EXTRA="a_extra",i.U_JOINT_TEXTURE="u_jointTexture",i.A_BITANGENT="a_bitangent",i.U_AMBIENT_LIGHT="u_ambientLight",i.U_NUM_DIRECTIONAL_LIGHTS="u_numDirectionalLights",i.U_DIRECTIONAL_LIGHT_DIRECTIONS="u_directionalLightDirections[0]",i.U_DIRECTIONAL_LIGHT_COLORS="u_directionalLightColors[0]",i.U_NUM_POINT_LIGHTS="u_numPointLights",i.U_POINT_LIGHT_POSITIONS="u_pointLightPositions[0]",i.U_POINT_LIGHT_COLORS="u_pointLightColors[0]",i.U_POINT_LIGHT_CONSTANT_ATTS="u_pointLightConstantAtts[0]",i.U_POINT_LIGHT_LINEAR_ATTS="u_pointLightLinearAtts[0]",i.U_POINT_LIGHT_QUADRATIC_ATTS="u_pointLightQuadraticAtts[0]",i.U_NUM_SPOT_LIGHTS="u_numSpotLights",i.U_SPOT_LIGHT_POSITIONS="u_spotLightPositions[0]",i.U_SPOT_LIGHT_DIRECTIONS="u_spotLightDirections[0]",i.U_SPOT_LIGHT_COLORS="u_spotLightColors[0]",i.U_SPOT_LIGHT_INNER_CONE_COS="u_spotLightInnerConeCos[0]",i.U_SPOT_LIGHT_OUTER_CONE_COS="u_spotLightOuterConeCos[0]",i.U_SPOT_LIGHT_CONSTANT_ATTS="u_spotLightConstantAtts[0]",i.U_SPOT_LIGHT_LINEAR_ATTS="u_spotLightLinearAtts[0]",i.U_SPOT_LIGHT_QUADRATIC_ATTS="u_spotLightQuadraticAtts[0]",i.U_LIGHT_MVP_MATRIX="u_lightMVPMatrix",i.U_USE_SHADOWS="u_useShadows",i.U_SHADOW_MAP="u_shadowMap",i.U_SHADOW_MAP_SIZE="u_shadowMapSize",i.U_SHADOW_STRENGTH="u_shadowStrength",i.U_FOG_ENABLED="u_fogEnabled",i.U_FOG_COLOR="u_FogColor",i.U_FOG_DENSITY="u_FogDensity",i.U_FOG_DISTANCE="u_fogDistance",i.U_FOG_TYPE="u_fogType",i.U_FOG_HEIGHT_FALLOFF="u_FogHeightFalloff",i.U_FOG_BASE_HEIGHT="u_FogBaseHeight",i.U_SUN_DIRECTION="u_sunDirection",i.U_SUN_COLOR="u_sunColor",i.U_SUN_SIZE="u_sunSize",i.U_SUN_FALLOFF="u_sunFalloff",i.U_USE_SUN="u_useSun",i.U_SKY_COLOR="u_skyColor",i.U_HORIZON_COLOR="u_horizonColor",i.U_GROUND_COLOR="u_groundColor",i.U_EXPONENT="u_exponent",i.U_MOON_DIRECTION="u_moonDirection",i.U_MOON_COLOR="u_moonColor",i.U_MOON_SIZE="u_moonSize",i.U_MOON_FALLOFF="u_moonFalloff",i.U_MOON_PHASE="u_moonPhase",i.U_USE_MOON="u_useMoon",i.U_CLOUD_SPEED="u_cloudSpeed",i.U_CLOUD_SEED="u_cloudSeed",i.U_USE_CLOUDS="u_useClouds",i.U_WHEATHER_CONDITION="u_weatherCondition",i.U_CLOUD_TILING="u_cloudTiling",i.U_CLOUD_SPARSITY="u_cloudSparsity",i.U_CLOUD_REPETITION="u_cloudRepetition",i.U_STAR_INTENSITY="u_starIntensity",i.U_STAR_SCALE="u_starScale",i.U_STAR_SPARSITY="u_starSparsity",i.U_STAR_SPEED="u_starSpeed",i.U_SKY_NOISE="u_skyNoise",i.U_ATMOSPHERE="u_atmosphere",i.U_AIR_TINT="u_airTint",i.U_NIGHT_COLOR="u_nightColor",i.U_SUN_TINT="u_sunTint",i.U_CLOUD_LIGHT="u_cloudLight",i.U_CLOUD_SHADE="u_cloudShade",i.U_CLOUD_MAP="u_cloudMap",i.U_CLOUD_SUN="u_cloudSun",i.U_CLOUD_SHAPE="u_cloudShape",i.U_CLOUD_MOVE="u_cloudMove",i.U_CLOUD_STEPS="u_cloudSteps",i.U_CLOUD_DOME="u_cloudDome",i.U_CLOUD_DOME_MOVED="u_cloudDomeMoved",i.U_CLOUD_DOME_SHOWN="u_cloudDomeShown",i.U_CIRRUS="u_cirrus",i.U_PANORAMA="u_panorama",i.U_PANORAMA_LOOK="u_panoramaLook",i.U_SUN_RADIUS="u_sunRadius",i.U_STAR_TIME="u_starTime",i.U_STAR_LOOK="u_starLook",i.U_SUN_GLOW="u_sunGlow",i.U_MOON_LIGHT="u_moonLight",i.U_MOON_SPIN="u_moonSpin",i.U_CLOUD_OFFSET="u_cloudOffset",i.U_CLOUD_OCTAVES="u_cloudOctaves",i.U_STAR_ROTATION="u_starRotation",i.U_STAR_FADE="u_starFade",i.U_MOON_EARTHSHINE="u_moonEarthshine",i.U_MOON_TERMINATOR_SOFTNESS="u_moonTerminatorSoftness",i.U_MOON_ENABLE_ROTATION="u_moonEnableRotation",i.U_MOON_ROTATION_SPEED="u_moonRotationSpeed",i.U_USE_STARS="u_useStars"})(M||(M={}));var wt=class i extends V{static{u(this,"SceneEntity")}get isSceneEntity(){return!0}get type(){return this.constructor.name}static get className(){return"SceneEntity"}static instanciate(e="Entity",t){return(!t||!(t instanceof dt))&&(t=new dt),new i(e,t)}constructor(e,t=new dt){super("SceneEntity"),this.destroyed=!1,this.active=!0,this.show=!0,this.tag="Entity",this.updateInEditor=!1,this.transient=!1,this.prefabUri="",this.prefabIds={},this.prefabOverrides=null,this.prefabHash="",this.behaviours=[],this.entityType=H.STATIC,this.name=e,this.transform=t,this.transform.parentEntity=this}initialize(){for(let e of this.behaviours)e.initialize();this.destroyed=!1,this.transform.updateMatrices();for(let e of this.behaviours)e.updatesOutsideGame&&e.update(0)}update(e){if(this.active){this.transform.updateMatrices();for(let t of this.behaviours)t.active&&(t.updatesOutsideGame||t.playPhase==="ready")&&t.update(e)}}updateInEditMode(e){if(!this.active)return;let t=this.behaviours.filter(r=>r.active&&r.updatesInEditor&&r.updatesOutsideGame);if(t.length){this.transform.updateMatrices();for(let r of t)r.update(e)}}draw(){if(this.active)for(let e of this.behaviours.filter(t=>t.active))e.draw()}destroy(){for(let e of this.behaviours)i.stopPlaying(e),e.destroy();this.destroyed=!0}static stopPlaying(e){e.playPhase!=="idle"&&e.stopPlay()}addBehaviour(e){e.parent=this,e.initialize(),this.behaviours.push(e)}removeBehaviour(e){let t=this.behaviours.indexOf(e);if(t>=0){let[r]=this.behaviours.splice(t,1);r&&i.stopPlaying(r),r?.destroy()}}descendants(){let e=[];for(let t of this.transform.children){let r=t.parentEntity;r&&e.push(r,...r.descendants())}return e}tree(){return[this,...this.descendants()]}findChild(e){return this.descendants().find(t=>t.name===e)}setShown(e){this.show=e;for(let t of this.descendants())t.show=e}getBehaviours(e){return this.behaviours.filter(t=>t instanceof e)}getBehaviour(e){return this.behaviours.find(t=>t instanceof e)}fromJson(e){super.fromJson(e);let{prefabIds:t,prefabOverrides:r,...n}=e;this.deserializeAutomatically(n),this.prefabIds=t&&typeof t=="object"?{...t}:{},this.prefabOverrides=r&&typeof r=="object"?JSON.parse(JSON.stringify(r)):null}toJsonObject(){let e=this.serializeAutomatically();return delete e.prefabIds,delete e.prefabOverrides,this.prefabUri&&Object.keys(this.prefabIds).length&&(e.prefabIds={...this.prefabIds},this.prefabOverrides&&(e.prefabOverrides=JSON.parse(JSON.stringify(this.prefabOverrides)))),e.behaviours=this.behaviours.map(t=>t.toJsonObject()),console.debug("Serialized behaviour",e),e}clone(){let e=i.instanciate(this.name,this.transform);return e.fromJson(this.toJsonObject()),e}};var Ke=class i extends wt{static{u(this,"Light")}constructor(e){super(e),this._className="Light",this.entityType=H.LIGHT_AMBIENT,this.castShadows=!1,this.shadowDepthBias=.5,this.shadowNormalBias=1,this.shadowStrength=.75,this.color=new y(.2,.2,.2,1),this.entityType=H.LIGHT_AMBIENT}static instanciate(e,t){return new i(e||"Light")}};var vr=class i extends Ke{static{u(this,"DirectionalLight")}static get className(){return"DirectionalLight"}get direction(){return x.normalize(x.create(),this.invertLightDirection?this.transform.back:this.transform.forward)}constructor(e){super(e),this._className="DirectionalLight",this.entityType=H.LIGHT_DIRECTIONAL,this.invertLightDirection=!1,this.entityType=H.LIGHT_DIRECTIONAL,this.color=new y(1,.98,.95,.7),this.castShadows=!0}static instanciate(e,t){return new i(e||"Directional Light")}};var gr=class extends V{static{u(this,"LightAttenuation")}constructor(){super("LightAttenuation"),this.constant=.2,this.linear=.01,this.quadratic=.001}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var Ii=class extends V{static{u(this,"LightConeAngles")}constructor(){super("LightConeAngles"),this.inner=20,this.outer=30}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var Uo=class i extends Ke{static{u(this,"PointLight")}static get className(){return"PointLight"}constructor(e){super(e),this._className="PointLight",this.entityType=H.LIGHT_POINT,this.range=25,this.entityType=H.LIGHT_POINT,this.color=new y(1,.85,.57,1),this.attenuation=new gr}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}static instanciate(e,t){return new i(e||"Light")}};var No=class i extends Ke{static{u(this,"SpotLight")}get toLightDirection(){return this.transform.forward}constructor(e){super(e),this._className="SpotLight",this.entityType=H.LIGHT_SPOT,this.coneAngles=new Ii,this.attenuation=new gr,this.range=25,this.entityType=H.LIGHT_SPOT,this.color=new y(1,.96,.89,1)}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}static instanciate(e,t){return new i(e||"Light")}};var yt;(function(i){i[i.PERSPECTIVE=0]="PERSPECTIVE",i[i.ORTHOGRAPHIC=1]="ORTHOGRAPHIC"})(yt||(yt={}));var $=class i extends wt{static{u(this,"Camera")}static get mainCamera(){return this._mainCamera}get projectionMatrix(){return this._projectionMatrix}get viewMatrix(){return this._viewMatrix}constructor(){super("Camera"),this._className="Camera",this.cameraType=yt.PERSPECTIVE,this.orthoSize=10,this.fieldOfView=45,this.nearPlane=.01,this.farPlane=2e3,this.aspectRatio=1,this.targetTexture="",this.targetWidth=512,this.targetHeight=512,this.isMain=!1,this.drawSkybox=!0,this.background=null,this.tag="Camera",this.entityType=H.CAMERA,this._projectionMatrix=S.create(),this._viewMatrix=S.create()}static setMainCamera(e){this._mainCamera=e}static findMain(e){var t,r;let n=[];for(let s of e)s instanceof i&&s.active&&n.push(s);return(r=(t=n.find(s=>s.isMain))!==null&&t!==void 0?t:n.find(s=>!s.targetTexture))!==null&&r!==void 0?r:null}initialize(){this.updateProjectionMatrix(),this.updateViewMatrix(),super.initialize()}updateProjectionMatrix(){if(this.cameraType===yt.PERSPECTIVE)S.perspective(this._projectionMatrix,this.fieldOfView*Math.PI/180,this.aspectRatio,this.nearPlane,this.farPlane);else{let e=-this.orthoSize*this.aspectRatio,t=this.orthoSize*this.aspectRatio,r=-this.orthoSize,n=this.orthoSize;S.ortho(this._projectionMatrix,e,t,r,n,-this.farPlane,this.farPlane)}}refreshMatrices(){this.updateProjectionMatrix(),this.updateViewMatrix()}updateViewMatrix(){let e=this.transform.worldPosition,t=x.add(x.create(),e,this.transform.forward),r=this.transform.up;S.lookAt(this._viewMatrix,e,t,r)}update(e){this.updateViewMatrix(),super.update(e)}worldToScreenPosition(e,t,r){let n=S.create();S.multiply(n,this._projectionMatrix,this._viewMatrix);let s=oe.fromValues(e[0],e[1],e[2],1);if(oe.transformMat4(s,s,n),s[3]===0)return Z.fromValues(0,0);let o=x.fromValues(s[0]/s[3],s[1]/s[3],s[2]/s[3]),a=(o[0]*.5+.5)*t,l=(o[1]*-.5+.5)*r;return Z.fromValues(a,l)}screenToWorldRay(e,t,r){let n=2*e[0]/t-1,s=1-2*e[1]/r,o=S.create();S.multiply(o,this._projectionMatrix,this._viewMatrix);let a=S.create();S.invert(a,o);let l=oe.fromValues(n,s,-1,1),h=oe.fromValues(n,s,1,1),c=oe.create();oe.transformMat4(c,l,a);let d=oe.create();if(oe.transformMat4(d,h,a),c[3]===0||d[3]===0)return{origin:x.fromValues(0,0,0),direction:x.fromValues(0,0,0)};let f=x.fromValues(c[0]/c[3],c[1]/c[3],c[2]/c[3]),m=x.fromValues(d[0]/d[3],d[1]/d[3],d[2]/d[3]),p=x.create();return x.subtract(p,m,f),x.normalize(p,p),{origin:f,direction:p}}screenToWorldPosition(e,t,r,n){let{origin:s,direction:o}=this.screenToWorldRay(e,r,n),a=x.create();return x.scaleAndAdd(a,s,o,t),a}worldToClipPosition(e){let t=S.create();S.multiply(t,this._projectionMatrix,this._viewMatrix);let r=oe.fromValues(e[0],e[1],e[2],1);return oe.transformMat4(r,r,t),r}toJsonObject(){return{...super.toJsonObject(),cameraType:this.cameraType,orthoSize:this.orthoSize,fieldOfView:this.fieldOfView,nearPlane:this.nearPlane,farPlane:this.farPlane,aspectRatio:this.aspectRatio,targetTexture:this.targetTexture,targetWidth:this.targetWidth,targetHeight:this.targetHeight,isMain:this.isMain,drawSkybox:this.drawSkybox,background:this.background?[...this.background]:null}}fromJson(e){super.fromJson(e),e.cameraType!==void 0&&(this.cameraType=e.cameraType),typeof e.drawSkybox=="boolean"&&(this.drawSkybox=e.drawSkybox),Array.isArray(e.background)&&e.background.length===4?this.background=e.background.map(Number):e.background===null&&(this.background=null),e.orthoSize!==void 0&&(this.orthoSize=e.orthoSize),e.fieldOfView!==void 0&&(this.fieldOfView=e.fieldOfView),e.nearPlane!==void 0&&(this.nearPlane=e.nearPlane),e.farPlane!==void 0&&(this.farPlane=e.farPlane),e.aspectRatio!==void 0&&(this.aspectRatio=e.aspectRatio),e.targetTexture!==void 0&&(this.targetTexture=e.targetTexture),e.targetWidth!==void 0&&(this.targetWidth=e.targetWidth),e.targetHeight!==void 0&&(this.targetHeight=e.targetHeight),e.isMain!==void 0&&(this.isMain=!!e.isMain)}static instanciate(e,t){let r=new i;return r.name=e||r.name,r.transform=t||r.transform,r}};var G=class i{static{u(this,"Culling")}static sphere(){return{center:x.create(),radius:0}}static frustumPlanes(e,t=new Float32Array(24)){let r=u((n,s)=>e[s*4+n],"row");for(let n=0;n<6;n++){let s=n>>1,o=n&1?-1:1,a=r(3,0)+o*r(s,0),l=r(3,1)+o*r(s,1),h=r(3,2)+o*r(s,2),c=r(3,3)+o*r(s,3),d=Math.hypot(a,l,h)||1;t[n*4]=a/d,t[n*4+1]=l/d,t[n*4+2]=h/d,t[n*4+3]=c/d}return t}static sphereInFrustum(e,t,r){for(let n=0;n<24;n+=4)if(e[n]*t[0]+e[n+1]*t[1]+e[n+2]*t[2]+e[n+3]<-r)return!1;return!0}static localSphere(e){let t=e?.localSphere;if(t)return t.radius>0?t:null;let r=e?.vertices;if(!r?.length)return null;let n=Fo.get(r);if(n)return n;let s=x.fromValues(1/0,1/0,1/0),o=x.fromValues(-1/0,-1/0,-1/0);for(let c of r)x.min(s,s,c),x.max(o,o,c);let a=x.lerp(x.create(),s,o,.5),l=0;for(let c of r)l=Math.max(l,x.squaredDistance(a,c));let h={center:a,radius:Math.sqrt(l)};return Fo.set(r,h),h}static maxScale(e){return Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]))}static transformSphere(e,t,r){return x.transformMat4(e.center,t.center,r),e.radius=t.radius*i.maxScale(r),e}},Fo=new WeakMap;var ee=class i extends V{static{u(this,"EntityBehaviour")}static instanciate(e){return new i}get transform(){var e;return(e=this.parent)===null||e===void 0?void 0:e.transform}constructor(){super("EntityBehaviour"),this.active=!0,this.renderLayer=re.OPAQUE,this._initialized=!1,this._playPhase="idle",this._cleanups=[],this._uuid=lt(),this._serializationIgnoreKeys.push("parent","_initialized","_serializationIgnoreKeys","_playPhase","_cleanups")}get playPhase(){return this._playPhase}onStart(){}onReady(){}onStop(){}own(e){this._cleanups.push(e)}startPlay(){this._playPhase="started",this.onStart()}readyPlay(){this._playPhase="ready",this.onReady()}stopPlay(){this._playPhase="idle";try{this.onStop()}finally{for(let e of this._cleanups.splice(0))e()}}initialize(){return this._initialized=!0}update(e){}get updatesInEditor(){return!1}get updatesOutsideGame(){return!0}updateEditor(e){}draw(){}destroy(){}toJsonObject(){return{...super.toJsonObject(),active:this.active,uuid:this.uuid}}fromJson(e){super.fromJson(e),this.active=e.active,this._uuid=e.uuid}clone(){return null}};function _r(i){return i}u(_r,"defineInspector");var Ci=S.create(),Li=S.create(),Du=Ae.create(),W=class i extends ee{static{u(this,"RendererBehaviour")}static instanciate(e){return new i(e)}get levelHeight(){return null}constructor(e){super(),this._gl=e,this._framebuffer=null,this._depthRenderbuffer=null,this._className="RendererBehaviour",this.drawPrimitiveType=xt.LINES,this._time=0,this._worldMatrixUniformLocation=null,this._worldInverseTransposeMatrixUniformLocation=null,this.enableCullFace=!0,this.enableDephTest=!0,this.enableBlend=!0,this.writeToDephBuffer=!0,this.cullFace=kr.BACK,this.dephMode=Br.Less,this.faceWinding=zr.CounterClockwise,this.blendMode={sourcefactor:Si.SRC_ALPHA,destfactor:Mi.ONE_MINUS_SRC_ALPHA},this.renderLayer=re.OPAQUE,this.castShadows=!0,this.inReflections=!0,this.materialHandle=null,this.statsGroup="objects",this.mesh=new Se}initialize(){return this._initialized||!this._gl?!1:(this.setGlSettings(),this.initializeShader(),super.initialize())}setGlSettings(){this._gl&&(this.enableDephTest?(this._gl.enable(this._gl.DEPTH_TEST),this._gl.depthFunc(this.dephMode)):this._gl.disable(this._gl.DEPTH_TEST),this.enableBlend?(this._gl.enable(this._gl.BLEND),this._gl.blendFunc(this.blendMode.sourcefactor,this.blendMode.destfactor)):this._gl.disable(this._gl.BLEND),this.enableCullFace?(this._gl.enable(this._gl.CULL_FACE),this._gl.cullFace(this.cullFace)):this._gl.disable(this._gl.CULL_FACE),this._gl.depthMask(this.writeToDephBuffer),this._gl.frontFace(this.faceWinding))}useShader(e){this.shader=e,this.materialHandle&&e.material!==this.materialHandle.value&&(this.materialHandle.release(),this.materialHandle=null),this._initialized&&this.initializeShader()}async useMaterialAsset(e,t){var r;let n=await O.for(this._gl).materials.acquire(e);try{let s=await Fs.shaderFor(this._gl,n.value,t);return this.useShader(s),(r=this.materialHandle)===null||r===void 0||r.release(),this.materialHandle=n,s}catch(s){throw n.release(),s}}dropBuffers(e){var t,r;if(!(!e||e===this.shader||!((r=(t=this.mesh)===null||t===void 0?void 0:t.meshData)===null||r===void 0)&&r.sharesBuffers))for(let n of["position","uv","indices"]){let s=e.buffers[n];s&&this._gl.deleteBuffer(s),e.buffers[n]=null}}get materialAssetUri(){var e,t,r;return this.materialHandle&&(r=(t=(e=this.shader)===null||e===void 0?void 0:e.material)===null||t===void 0?void 0:t.assetUri)!==null&&r!==void 0?r:""}destroy(){var e;super.destroy(),(e=this.materialHandle)===null||e===void 0||e.release(),this.materialHandle=null}initializeShader(){var e,t;this.shader&&(this.shader.initialize(),!(!((t=(e=this.mesh)===null||e===void 0?void 0:e.meshData)===null||t===void 0)&&t.sharesBuffers)&&(this.shader.buffers.position=this._gl.createBuffer(),this.shader.buffers.uv=this._gl.createBuffer(),this.shader.buffers.indices=this._gl.createBuffer()))}setCameraMatrices(){if(!this.shader||(this.parent.transform.updateMatrices(),!this.shader.programState.uniform(M.U_MVP_MATRIX)))return;let e=$.mainCamera;S.multiply(Li,e.projectionMatrix,e.viewMatrix),S.multiply(Li,Li,this.parent.transform.modelMatrix),this.shader.setMat4(M.U_MVP_MATRIX,Li)}setModelWorldMatrices(){if(!this.shader||!this._worldMatrixUniformLocation&&!this._worldInverseTransposeMatrixUniformLocation)return;let e=this.parent.transform.modelMatrix;this._worldMatrixUniformLocation&&this.shader.setMat4(M.U_WORLD_MATRIX,e),this._worldInverseTransposeMatrixUniformLocation&&(S.invert(Ci,e),S.transpose(Ci,Ci),this.shader.setMat3(M.U_WORLD_INVERSE_TRANSPOSE_MATRIX,Ae.fromMat4(Du,Ci)))}setShaderVariables(){this.setGlSettings(),this.setCameraMatrices(),this.setModelWorldMatrices(),this.shader&&(this.shader.setFloat(M.U_TIME,this._time),this.shader.setVec2(M.U_SCREEN_RESOLUTION,[ut.rendererWidth,ut.rendererHeight]),this.shader.loadDataIntoShader())}setRenderTarget(e,t,r){if(!this._gl)return;this._framebuffer||(this._framebuffer=this._gl.createFramebuffer()),this._gl.bindFramebuffer(this._gl.FRAMEBUFFER,this._framebuffer),this._gl.framebufferTexture2D(this._gl.FRAMEBUFFER,this._gl.COLOR_ATTACHMENT0,this._gl.TEXTURE_2D,e,0),this._depthRenderbuffer||(this._depthRenderbuffer=this._gl.createRenderbuffer()),this._gl.bindRenderbuffer(this._gl.RENDERBUFFER,this._depthRenderbuffer),this._gl.renderbufferStorage(this._gl.RENDERBUFFER,this._gl.DEPTH_COMPONENT16,t,r),this._gl.framebufferRenderbuffer(this._gl.FRAMEBUFFER,this._gl.DEPTH_ATTACHMENT,this._gl.RENDERBUFFER,this._depthRenderbuffer);let n=this._gl.checkFramebufferStatus(this._gl.FRAMEBUFFER);n!==this._gl.FRAMEBUFFER_COMPLETE&&console.error("Framebuffer not complete!",n),this._gl.viewport(0,0,t,r)}clearRenderTarget(){this._gl&&(this._gl.bindFramebuffer(this._gl.FRAMEBUFFER,null),this._gl.viewport(0,0,ut.rendererWidth,ut.rendererHeight))}startPass(e,t,r,n=[0,0,0,0]){this.setRenderTarget(e,t,r),this._gl.clearColor(n[0],n[1],n[2],n[3]),this._gl.clear(this._gl.COLOR_BUFFER_BIT|this._gl.DEPTH_BUFFER_BIT)}endPass(){this.clearRenderTarget()}toJsonObject(){var e,t;return{...super.toJsonObject(),shader:(e=this.shader)===null||e===void 0?void 0:e.toJsonObject(),mesh:this.serializesMesh&&(!((t=this.mesh)===null||t===void 0)&&t.meshData)?this.mesh.toJsonObject():void 0,...i.drawSettingsOf(this)}}static drawSettingsOf(e){let t={};for(let r of i.DRAW_SETTINGS){let n=e[r];t[r]=typeof n=="object"&&n?{...n}:n}return t}readDrawSettings(e){let t=this;for(let r of i.DRAW_SETTINGS){let n=e[r];n!=null&&(t[r]=typeof n=="object"?{...n}:n)}}fromJson(e){var t;super.fromJson(e);let r=e.shader.material,n=Vt.instanciateObjectFromJsonData(r.className);if(n.fromJson(r),this.shader=Vt.instanciateObjectFromJsonData(e.shader.className,[this._gl,n]),(t=this.shader)===null||t===void 0||t.fromJson(e.shader),n?.assetUri&&this._gl){let s=n.assetUri,o=this.shader;this.useMaterialAsset(s,e.shader).then(()=>this.dropBuffers(o)).catch(a=>console.warn(`Material ${s} could not be loaded; the scene's copy is drawn.`,a))}e.mesh&&this.mesh.fromJson(e.mesh),this.readDrawSettings(e)}drawPoint(e,t=10,r=this.shader){if(!this._gl||!r||!r.buffers.position||!r._shaderProgram){console.warn("Renderer is not fully initialized. Cannot draw point.");return}this.drawPrimitiveType=xt.POINTS,r.use(),this.setShaderVariables(),r.setFloat("u_pointSize",t),this._gl.bindBuffer(this._gl.ARRAY_BUFFER,r.buffers.position),this._gl.bufferData(this._gl.ARRAY_BUFFER,new Float32Array(e.vector),this._gl.STATIC_DRAW);let n=this._gl.getAttribLocation(r._shaderProgram,M.A_POSITION);this._gl.enableVertexAttribArray(n),this._gl.vertexAttribPointer(n,3,this._gl.FLOAT,!1,0,0),this._gl.drawArrays(this._gl.POINTS,0,1),this._gl.disableVertexAttribArray(n),this._gl.bindBuffer(this._gl.ARRAY_BUFFER,null),r.release()}drawLine(e,t){if(!this._gl||!this.shader||!this.shader.buffers.position){console.warn("Renderer is not fully initialized. Cannot draw line.");return}let r=[...e.vector,...t.vector];this.drawPrimitiveType=xt.LINES,this.shader.use(),this.setShaderVariables(),this._gl.bindBuffer(this._gl.ARRAY_BUFFER,this.shader.buffers.position),this._gl.bufferData(this._gl.ARRAY_BUFFER,new Float32Array(r),this._gl.STATIC_DRAW);let n=this._gl.getAttribLocation(this.shader._shaderProgram,M.A_POSITION);this._gl.enableVertexAttribArray(n),this._gl.vertexAttribPointer(n,3,this._gl.FLOAT,!1,0,0),this._gl.drawArrays(this._gl.LINES,0,2),this._gl.disableVertexAttribArray(n),this._gl.bindBuffer(this._gl.ARRAY_BUFFER,null),this.shader.release()}draw(){var e,t,r;!this.mesh||!(!((e=this.shader)===null||e===void 0)&&e._shaderProgram)||(this.shader.use(),this.shader.bindVertexArray((r=(t=this.instancing)===null||t===void 0?void 0:t.buffer)!==null&&r!==void 0?r:null),this.issueDraw(),this.shader.unbindVertexArray(),this.shader.release())}issueDraw(){this.shader&&this._gl.drawElements(this.drawPrimitiveType,this.indexCount,this.shader.indexType,0)}get drawOrder(){return 0}get trianglesDrawn(){var e,t;return this.indexCount/3*((t=(e=this.instancing)===null||e===void 0?void 0:e.count)!==null&&t!==void 0?t:1)}get indexCount(){var e,t,r;return(r=(t=(e=this.mesh)===null||e===void 0?void 0:e.meshData)===null||t===void 0?void 0:t.indexCount)!==null&&r!==void 0?r:0}prepareView(e,t){}prepareShadows(e,t){}get shadowOnly(){return!1}get isEmpty(){return!1}beforeRender(){}worldBounds(e){var t,r,n;let s=G.localSphere((t=this.mesh)===null||t===void 0?void 0:t.meshData);return!s||!this.parent?!1:(G.transformSphere(e,s,this.parent.transform.modelMatrix),e.radius+=(n=(r=this.shader)===null||r===void 0?void 0:r.boundsMargin)!==null&&n!==void 0?n:0,!0)}get deformationVersion(){return 0}get instancing(){return null}get alphaCut(){return null}get alphaCutoutDraw(){return!1}get readsScene(){var e,t;return(t=(e=this.shader)===null||e===void 0?void 0:e.readsScene)!==null&&t!==void 0?t:!1}get reflectsSky(){return!1}get time(){return this._time}get serializesMesh(){return!0}get jointTexture(){return null}update(e){super.update(e),this._time+=e}setGl(e){this._gl=e}};W.inspector={namespace:"renderer",fields:{drawPrimitiveType:{hidden:!0},mesh:{hidden:!0},blendMode:{hidden:!0},statsGroup:{hidden:!0},materialHandle:{hidden:!0},castShadows:{header:"Shadows and reflections",order:0,label:"Casts shadows"},inReflections:{header:"Shadows and reflections",order:2,label:"Shows in reflections"},renderLayer:{header:"Drawing",order:0,enum:re,label:"Order",tooltip:"When it is drawn: transparent objects after the opaque ones"},enableBlend:{header:"Drawing",order:1,label:"Blending",tooltip:"Mixes its colour with what is behind it, by its opacity"},enableCullFace:{header:"Drawing",order:2,label:"Hide faces",tooltip:"Skips the faces turned away, as a closed mesh never shows them"},cullFace:{header:"Drawing",order:3,enum:kr,label:"Hidden faces"},faceWinding:{header:"Drawing",order:4,enum:zr,label:"Front faces",tooltip:"Which order of its corners makes a face the front one"},enableDephTest:{header:"Drawing",order:5,label:"Hidden by what is in front"},dephMode:{header:"Drawing",order:6,enum:Br,label:"Drawn when its depth is"},writeToDephBuffer:{header:"Drawing",order:7,label:"Hides what is behind"}}};W.DRAW_SETTINGS=["renderLayer","castShadows","inReflections","enableBlend","blendMode","enableCullFace","cullFace","faceWinding","enableDephTest","dephMode","writeToDephBuffer"];var He;(function(i){i[i.Outside=0]="Outside",i[i.Partly=1]="Partly",i[i.Inside=2]="Inside"})(He||(He={}));var Tt=class{static{u(this,"Boxes")}static empty(){return[1/0,1/0,1/0,-1/0,-1/0,-1/0]}static include(e,t){for(let r=0;r<3;r++)t[r]<e[r]&&(e[r]=t[r]),t[r+3]>e[r+3]&&(e[r+3]=t[r+3]);return e}static distance(e,t,r,n){let s=Math.max(e[0]-t,0,t-e[3]),o=Math.max(e[1]-r,0,r-e[4]),a=Math.max(e[2]-n,0,n-e[5]);return Math.sqrt(s*s+o*o+a*a)}static reach(e,t,r,n){return Math.hypot(Math.max(t-e[0],e[3]-t),Math.max(r-e[1],e[4]-r),Math.max(n-e[2],e[5]-n))}static contained(e,t){let r=!0;for(let n=0;n<24;n+=4){let s=e[n],o=e[n+1],a=e[n+2],l=e[n+3];if(s*(s>0?t[3]:t[0])+o*(o>0?t[4]:t[1])+a*(a>0?t[5]:t[2])+l<0)return He.Outside;r&&s*(s>0?t[0]:t[3])+o*(o>0?t[1]:t[4])+a*(a>0?t[2]:t[5])+l<0&&(r=!1)}return r?He.Inside:He.Partly}static toModelSpace(e,t,r){for(let n=0;n<24;n+=4){let s=e[n],o=e[n+1],a=e[n+2],l=e[n+3];for(let h=0;h<4;h++)r[n+h]=s*t[h*4]+o*t[h*4+1]+a*t[h*4+2]+l*t[h*4+3]}return r}};var Oo=2,Di=class i{static{u(this,"LooseTree")}constructor(e){this.octree=e,this.root=null}get size(){var e,t;return(t=(e=this.root)===null||e===void 0?void 0:e.count)!==null&&t!==void 0?t:0}place(e){for(this.remove(e);!this.root||!this.holds(this.root,e);)this.grow(e);let t=this.root;for(t.count++;t.half>Oo&&e.radius<=t.half/2;)t=this.child(t,e),t.count++;if(t.items.add(e),e.node=t,!this.octree)for(let r=t;r;r=r.parent)i.stretch(r.box,e)}remove(e){var t;let r=e.node;if(r){for(e.node=null,r.items.delete(e);r;r=r.parent){r.count--;let n=r.parent;!r.count&&n&&(n.children[n.children.indexOf(r)]=null)}!((t=this.root)===null||t===void 0)&&t.count||(this.root=null)}}stays(e){var t;let r=(t=e.node)===null||t===void 0?void 0:t.box,n=e.radius;return!!r&&e.x-n>=r[0]&&e.y-n>=r[1]&&e.z-n>=r[2]&&e.x+n<=r[3]&&e.y+n<=r[4]&&e.z+n<=r[5]}query(e,t){this.root&&e.length&&i.walk(this.root,e,t)}static walk(e,t,r){let n=t;if(t.length){n=[];for(let s of t){let o=Tt.contained(s,e.box);if(o===He.Inside){n=[];break}if(o===He.Partly)n.push(s);else if(s===t[t.length-1]&&!n.length)return}}e.items.forEach(r);for(let s of e.children)s&&i.walk(s,n,r)}grow(e){let t=this.root;if(!t){let o=Oo;for(;o<e.radius*2;)o*=2;this.root=this.node(e.x,e.y,e.z,o,null);return}let r=t.half,n=u((o,a)=>o+(a>=o?r:-r),"towards"),s=this.node(n(t.x,e.x),this.octree?n(t.y,e.y):t.y,n(t.z,e.z),r*2,null);s.count=t.count,s.children[this.quarter(s,t)]=t,this.octree||(s.box[1]=t.box[1],s.box[4]=t.box[4]),t.parent=s,this.root=s}holds(e,t){return Math.abs(t.x-e.x)<=e.half&&Math.abs(t.z-e.z)<=e.half&&(!this.octree||Math.abs(t.y-e.y)<=e.half)&&t.radius<=e.half}child(e,t){var r,n;let s=this.quarter(e,t),o=e.half/2;return(r=(n=e.children)[s])!==null&&r!==void 0?r:n[s]=this.node(e.x+(s&1?o:-o),this.octree?e.y+(s&4?o:-o):e.y,e.z+(s&2?o:-o),o,e)}quarter(e,t){return(t.x>=e.x?1:0)+(t.z>=e.z?2:0)+(this.octree&&t.y>=e.y?4:0)}node(e,t,r,n,s){let o=n*2,a=this.octree?[e-o,t-o,r-o,e+o,t+o,r+o]:[e-o,1/0,r-o,e+o,-1/0,r+o];return{x:e,y:t,z:r,half:n,box:a,parent:s,children:new Array(this.octree?8:4).fill(null),items:new Set,count:0}}static stretch(e,t){e[1]=Math.min(e[1],t.y-t.radius),e[4]=Math.max(e[4],t.y+t.radius)}};var Yt;(function(i){i.None="none",i.Quadtree="quadtree",i.Octree="octree"})(Yt||(Yt={}));var is=G.sphere(),Pi=class{static{u(this,"SceneIndex")}constructor(){this.mode=Yt.None,this.updateInterval=10,this.tree=null,this.entries=[],this.byEntity=new Map,this.always=new Set,this.waiting=new Set,this.frame=0}get enabled(){return this.mode!==Yt.None}sync(e){var t;if(!this.enabled){this.tree&&this.clear();return}let r=this.mode===Yt.Octree;((t=this.tree)===null||t===void 0?void 0:t.octree)!==r&&(this.clear(),this.tree=new Di(r)),this.match(e);for(let n of this.entries)this.check(n);if(!(++this.frame%Math.max(Math.round(this.updateInterval),1))){for(let n of this.waiting)this.tree.place(n);this.waiting.clear()}}query(e){var t;let r=[...this.always];return(t=this.tree)===null||t===void 0||t.query(e,n=>r.push(n)),r.sort((n,s)=>n.order-s.order).map(n=>n.entity)}queryLights(e){return this.query(e.map(t=>{let r=new Float32Array(24);return G.frustumPlanes(t.matrix,r),r}))}toJson(){return{mode:this.mode,updateInterval:this.updateInterval}}fromJson(e){var t;this.mode=(t=Object.values(Yt).find(r=>r===e?.mode))!==null&&t!==void 0?t:Yt.None,this.updateInterval=typeof e?.updateInterval=="number"&&e.updateInterval>=1?e.updateInterval:10}clear(){this.tree=null,this.entries=[],this.byEntity.clear(),this.always.clear(),this.waiting.clear()}match(e){let t=this.entries,r=t.length===e.length;for(let s=0;r&&s<t.length;s++)r=t[s].entity===e[s];if(r)return;let n=new Map;this.entries=e.map((s,o)=>{var a;let l=(a=this.byEntity.get(s))!==null&&a!==void 0?a:{entity:s,order:o,renderer:void 0,behaviours:-1,layer:void 0,meshData:null,vertices:null,moved:-1,loose:!1,x:0,y:0,z:0,radius:0,node:null};return l.order=o,n.set(s,l),l});for(let[s,o]of this.byEntity)n.has(s)||this.drop(o);this.byEntity=n}check(e){var t;let{entity:r}=e,n=e.renderer;(e.behaviours!==r.behaviours.length||n&&(n.parent!==r||!r.behaviours.includes(n)))&&(e.behaviours=r.behaviours.length,e.renderer=r.getBehaviour(W),e.moved=-1);let s=e.renderer;if(!s)return this.drop(e);let o=(t=s.mesh)===null||t===void 0?void 0:t.meshData,a=o?.vertices,l=r.transform;if(e.moved===l.version&&e.meshData===o&&e.vertices===a&&e.layer===s.renderLayer&&!(e.loose&&!e.radius))return;let c=e.meshData!==o||e.vertices!==a;e.moved=l.version,e.meshData=o,e.vertices=a,e.layer=s.renderLayer;let d=s.worldBounds===W.prototype.worldBounds&&e.layer!==re.SKYBOX;if(!d||!s.worldBounds(is)){this.drop(e),e.loose=!0,e.radius=d?0:1,this.always.add(e);return}if([e.x,e.y,e.z]=is.center,e.radius=is.radius,e.loose&&(e.loose=!1,this.always.delete(e)),!c&&this.tree.stays(e)){this.waiting.add(e);return}this.waiting.delete(e),this.tree.place(e)}drop(e){var t;(t=this.tree)===null||t===void 0||t.remove(e),this.always.delete(e),this.waiting.delete(e),e.loose=!1}};var ns=class i extends wt{static{u(this,"Scene")}get shadowmap(){return this._renderPipeline.shadowMap}get renderPipeline(){return this._renderPipeline}get objects(){return this._objects}get lights(){return this._objects.filter(e=>e instanceof Ke)}constructor(){super("Scene"),this._className="Scene",this.spatialIndex=new Pi,this.isRunning=!1,this.inEditMode=!1,this.clearColor=fr.aliceBlue,this.tag="Scene",this.entityType=H.SCENE,this.ellapsedTime=0,this.resourceHandles=[],this._objects=[],this.behaviours=[],this.sceneFog=new bi,this._renderPipeline=new Jt,this._renderPipeline.initialize(this)}applyQuality(e){let t=this._renderPipeline.settings.applyQuality(e);return this.applyTerrainQuality(t),t}applyTerrainQuality(e){for(let t of this.objects)for(let r of t.behaviours){let n=r;typeof n.applyTerrainQuality=="function"&&n.applyTerrainQuality(e)}}initialize(){for(let e of this.objects)e.initialize();super.initialize()}update(e){var t;if(this.destroyed)return;if(this.isRunning&&this.startBehaviours(),$.mainCamera&&$.mainCamera.update(e),this.behaviours.forEach(n=>n.beforeUpdate(e)),!this.isRunning&&this.inEditMode&&(!((t=this.objects)===null||t===void 0)&&t.length)){for(let n of this.objects)n.updateInEditor?n.update(e):n.updateInEditMode(e);this.behaviours.forEach(n=>n.update(e))}if(!this.isRunning)return;let r=Math.min(e,i.MAX_STEP);this.ellapsedTime+=r;for(let n of this.objects.filter(s=>s.active))n.update(r);this.behaviours.forEach(n=>n.afterUpdate())}startBehaviours(){let e=[];for(let t of this.objects)if(t.active)for(let r of t.behaviours)r.active&&r.playPhase==="idle"&&e.push(r);for(let t of e)t.startPlay();for(let t of e)t.playPhase==="started"&&t.readyPlay()}draw(){this.destroyed||!this.gl||!$.mainCamera||this._renderPipeline.draw()}findBehaviour(e){for(let t of this._objects){let r=t.getBehaviour(e);if(r)return r}}findBehaviours(e){return this._objects.flatMap(t=>t.getBehaviours(e))}addEntity(e){this.destroyed||(e.scene=this,this._objects.push(e),e.initialize())}removeEntity(e){if(this.destroyed)return;let t=this._objects.indexOf(e);t!==-1&&(this._objects.splice(t,1),e.destroy())}removeTree(e){for(let t of e.descendants().reverse())this.removeEntity(t);e.transform.setParent(null),this.removeEntity(e)}get glContext(){return this.gl}addBehaviour(e){e.parent=this,this.behaviours.push(e),e.initialize()}setGlRenderingContext(e){this.gl=e,this.behaviours.forEach(t=>{t.setGl&&t.setGl(e)}),this._renderPipeline.setGlRenderingContext(e)}holdResource(e){this.resourceHandles.push(e)}destroy(){for(let e of this.objects)e.destroy();this._objects=[];for(let e of this.resourceHandles)e.release();this.resourceHandles=[],this._renderPipeline.destroy(),super.destroy()}fromJson(e){if(super.fromJson(e),e.renderPipeline){let t=Vt.instanciateObjectFromJsonData(e.renderPipeline.className);this._renderPipeline=t||new Jt,this._renderPipeline.fromJson(e.renderPipeline)}else this._renderPipeline=new Jt;this._renderPipeline.initialize(this),this.sceneFog.fromJson(e),this.spatialIndex.fromJson(e.spatialIndex);for(let t of e.objects)this.addEntity(t)}toJsonObject(){var e,t;let r={},n={},s=this.objects.filter(o=>o.getBehaviours(W)).map(o=>o.getBehaviour(W));Object.assign(n,i.textureMapsOf(s));for(let o of s)!o||!((e=o.parent)===null||e===void 0)&&e.transient||o.serializesMesh&&(!((t=o.mesh)===null||t===void 0)&&t.meshData?r[o.mesh.meshData.uuid]=o.mesh.meshData.toJsonObject():console.debug("No mesh for renderer",o));return{...this.getBaseJsonInfo(),renderPipeline:this._renderPipeline.toJsonObject(),sceneFog:this.sceneFog.toJsonObject(),...this.spatialIndex.enabled?{spatialIndex:this.spatialIndex.toJson()}:{},objects:this.objects.filter(o=>!o.transient).map(o=>o.toJsonObject()),meshMaps:r,textureMaps:n}}getEntitieByName(e){return this.objects.find(t=>t.name===e)}getEntitieClassByName(e){return this.objects.find(t=>t.className===e)}getEntitiesClassByName(e){return this.objects.filter(t=>t.className===e)}getEntitieByUuid(e){return this.objects.find(t=>t.uuid===e)}getEntitiesByTag(e){return this.objects.filter(t=>t.tag===e)}getEntities(e){return this._objects.filter(t=>t instanceof e)}static textureMapsOf(e){var t,r,n;let s={};for(let o of e)if(!(!o||!((t=o.parent)===null||t===void 0)&&t.transient||!(!((r=o.shader)===null||r===void 0)&&r.material)))for(let a of Object.keys(o.shader.material)){let l=o.shader.material[a];l instanceof xr?s[((n=l.textureUris)===null||n===void 0?void 0:n.join("|"))||l.name]=l.toJsonObject():l instanceof Be&&(s[l.textureUri||l.name]=l.toJsonObject())}return s}};ns.MAX_STEP=.1;var C=class{static{u(this,"ShaderSources")}};C.frag={entity_picker:"assets/shaders/editor/entity-picker.frag",handle:"assets/shaders/editor/handle/handle.frag",entity:"assets/shaders/editor/picker/entity.frag",color:"assets/shaders/frag/color.frag",default_lit:"assets/shaders/frag/default-lit.frag",default_unlit:"assets/shaders/frag/default-unlit.frag",sprite:"assets/shaders/sprites/sprite.frag",occluder:"assets/shaders/sprites/occluder.frag",depth_only:"assets/shaders/frag/depth-only.frag",screen_blit:"assets/shaders/frag/screen-blit.frag",skybox:"assets/shaders/frag/skybox.frag",sky_air:"assets/shaders/sky/air.glsl",sky_atmosphere:"assets/shaders/sky/atmosphere.glsl",cloud_map:"assets/shaders/sky/cloud-map.frag",sky_cloud_layers:"assets/shaders/sky/cloud-layers.glsl",sky_clouds:"assets/shaders/sky/clouds.glsl",sky_moon:"assets/shaders/sky/moon.glsl",sky_noise:"assets/shaders/sky/noise.glsl",sun_rays:"assets/shaders/sky/sun-rays.frag",sun_rays_add:"assets/shaders/sky/sun-rays-add.frag",sky_cloud_dome:"assets/shaders/sky/cloud-dome.glsl",sky_cloud_ice:"assets/shaders/sky/cloud-ice.glsl",sky_cloud_volume:"assets/shaders/sky/cloud-volume-sky.glsl",cloud_volume:"assets/shaders/sky/cloud-volume.frag",cloud_noise:"assets/shaders/sky/cloud-noise.frag",sky_cloud_puffs:"assets/shaders/sky/cloud-puffs.glsl",sky_cloud_shadow:"assets/shaders/sky/cloud-shadow.glsl",cloud_shadow_map:"assets/shaders/sky/cloud-shadow-map.frag",sky_panorama:"assets/shaders/sky/panorama.glsl",sky_star_field:"assets/shaders/sky/star-field.glsl",sky_sun_disc:"assets/shaders/sky/sun-disc.glsl",sky_stars:"assets/shaders/sky/stars.glsl",sky_sun:"assets/shaders/sky/sun.glsl",terrain:"assets/shaders/frag/terrain.frag",fog:"assets/shaders/functions/fog.frag",graph_input:"assets/shaders/graph/graph-input.glsl",graph_scene:"assets/shaders/graph/graph-scene.glsl",graph_lighting:"assets/shaders/graph/graph-lighting.glsl",graph_reflection:"assets/shaders/graph/graph-reflection.glsl",graph_lit:"assets/shaders/graph/graph-lit.frag",graph_unlit:"assets/shaders/graph/graph-unlit.frag",functions:"assets/shaders/functions/functions.frag",light:"assets/shaders/functions/light.frag",lights_block:"assets/shaders/functions/lights-block.glsl",reflections:"assets/shaders/functions/reflections.frag",impostor_bake:"assets/shaders/impostor/bake.frag",impostor_resolve:"assets/shaders/impostor/resolve.frag",copy_with_depth:"assets/shaders/post-processing/copy-with-depth.frag",retro:"assets/shaders/post-processing/retro.frag",bitangent:"assets/shaders/tools/bitangent.frag",normal:"assets/shaders/tools/normal.frag",tangent:"assets/shaders/tools/tangent.frag",uv:"assets/shaders/tools/uv.frag",quad:"assets/shaders/quads/quad.frag",water:"assets/shaders/water/water.frag",waves:"assets/shaders/water/waves.glsl",water_noise:"assets/shaders/water/noise.glsl",underwater:"assets/shaders/water/underwater.frag",scene_mirror:"assets/shaders/water/scene-mirror.glsl",cube_filter:"assets/shaders/reflections/cube-filter.frag"};C.vertex={handle:"assets/shaders/editor/handle/handle.vert",entity:"assets/shaders/editor/picker/entity.vert",default:"assets/shaders/vertex/default.vert",impostor_bake:"assets/shaders/impostor/bake.vert",fullscreen:"assets/shaders/vertex/fullscreen.vert",screen_quad:"assets/shaders/vertex/screen-quad.vert",shadow_caster:"assets/shaders/vertex/shadow-caster.vert",occluder:"assets/shaders/sprites/occluder.vert",skybox:"assets/shaders/vertex/skybox.vert",quad:"assets/shaders/quads/quad.vert",water:"assets/shaders/water/water.vert"};var ss=5,Et=20,je=20,Pu=1,ko=(()=>{let i=0,e=u(t=>{let r=i;return i+=t,r},"take");return{ambient:e(1),counts:e(1),dirDirection:e(ss),dirColor:e(ss),pointPosition:e(Et),pointColor:e(Et),pointAtten:e(Et),spotPosition:e(je),spotDirection:e(je),spotColor:e(je),spotCone:e(je),spotAtten:e(je),sky:e(9),slots:i}})(),Uu=[.01,.01,.01,1],Ui=class i{static{u(this,"LightsUBO")}constructor(e){this.gl=e,this.data=new Float32Array(ko.slots*4),this.buffer=e.createBuffer(),e.bindBuffer(e.UNIFORM_BUFFER,this.buffer),e.bufferData(e.UNIFORM_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW),e.bindBuffer(e.UNIFORM_BUFFER,null)}update(e,t,r=null){i.pack(e,t,this.data,r);let n=this.gl;n.bindBuffer(n.UNIFORM_BUFFER,this.buffer),n.bufferSubData(n.UNIFORM_BUFFER,0,this.data),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,Pu,this.buffer)}dispose(){this.gl.deleteBuffer(this.buffer)}static pack(e,t=new Map,r,n=null){let s=ko,o=r??new Float32Array(s.slots*4);o.fill(0);let a=new Int32Array(o.buffer,o.byteOffset,o.length),l=u((_,T,w,b,E)=>o.set([T,w,b,E],_*4),"set"),h=u(_=>[_.color.r*_.color.a,_.color.g*_.color.a,_.color.b*_.color.a],"intensity"),c=u(_=>{var T;return(T=t.get(_))!==null&&T!==void 0?T:-1},"slotOf"),d=e.find(_=>_.entityType===H.LIGHT_AMBIENT);o.set(d?d.color.toVec4():n?[0,0,0,1]:Uu,s.ambient*4),n&&(o.set(n,s.sky*4),o[s.sky*4+3]=1);let f=e.filter(_=>_.entityType===H.LIGHT_DIRECTIONAL).slice(0,ss),m=e.filter(_=>_.entityType===H.LIGHT_POINT).slice(0,Et),p=e.filter(_=>_.entityType===H.LIGHT_SPOT).slice(0,je);a.set([f.length,m.length,p.length,0],s.counts*4);let v=x.create();f.forEach((_,T)=>{x.normalize(v,_.direction),l(s.dirDirection+T,v[0],v[1],v[2],0),l(s.dirColor+T,...h(_),c(_))}),m.forEach((_,T)=>{let w=_.transform.worldPosition;l(s.pointPosition+T,w[0],w[1],w[2],_.range),l(s.pointColor+T,...h(_),c(_)),l(s.pointAtten+T,_.attenuation.constant,_.attenuation.linear,_.attenuation.quadratic,0)});let g=Math.PI/180;return p.forEach((_,T)=>{let w=_.transform.worldPosition;x.normalize(v,_.toLightDirection),l(s.spotPosition+T,w[0],w[1],w[2],_.range),l(s.spotDirection+T,v[0],v[1],v[2],0),l(s.spotColor+T,...h(_),c(_)),l(s.spotCone+T,Math.cos(_.coneAngles.inner*g),Math.cos(_.coneAngles.outer*g),0,0),l(s.spotAtten+T,_.attenuation.constant,_.attenuation.linear,_.attenuation.quadratic,0)}),o}};var Me={"assets/shaders/editor/entity-picker.frag":`#version 300 es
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

#ifdef INSTANCED
in float v_tint;
#endif
#ifdef PROP
// Baked tint (0.5 = as is) and AO.
in vec2 v_prop;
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
#ifdef INSTANCED
    baseColor.rgb *= 0.7 + 0.6 * v_tint;
#endif
#ifdef PROP
    baseColor.rgb *= v_prop.x * 2.0 * v_prop.y;
#endif
#ifdef GRASS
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

in vec2 v_uv;
in vec3 v_position;

out vec4 fragColor;


void main() {
  vec2 uv = v_uv * u_uvScale + u_uvOffset;
  vec4 color = texture(u_mainTex, uv) * u_matColor;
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
uniform vec4 u_layerSlope[MAX_LAYERS];    // min, max, blend (degrees), 0
uniform vec4 u_layerTint[MAX_LAYERS];     // rgb tint, 0
uniform float u_heightBlend;              // depth of the blend by texture height (0 = plain mix)
uniform float u_terrainBaseY;             // world height of the terrain's origin
uniform float u_macroVariation;           // large-scale brightness variation (0 to 1)
uniform vec4 u_brush;                     // the editing brush: world x, z, radius, shown (1/0)
uniform float u_detailDistance;           // beyond it (m) no normal maps, no triplanar, one noise octave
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

// Triplanar fades into the plain top view with \`tri\` (0 to 1).
vec4 sampleLayer(highp sampler2DArray tex, int i, vec3 p, vec3 blend, float tri) {
    float scale = 1.0 / max(u_layerTiling[i].x, 0.01);
    vec4 top = texture(tex, vec3(p.xz * scale, float(i)));
    if (tri <= 0.0) return top;
    vec4 sides = texture(tex, vec3(p.zy * scale, float(i))) * blend.x
               + top * blend.y
               + texture(tex, vec3(p.xy * scale, float(i))) * blend.z;
    return mix(top, sides, tri);
}

void main() {
#ifdef CAVE_CUT
    // Only chunks with caves near them have this: a discard anywhere in a
    // program turns off the GPU's early depth test, so the ground hidden
    // behind other ground would be shaded in full.
    if (u_caveCount > 0 && inCaveAir((v_position - u_caveFrame.xyz) * u_caveFrame.w)) discard;
#endif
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

    // 1. The rules: each layer covers those before it, where the biomes let it.
    vec4 biome = texture(u_biomeMap, (v_uv * (u_biomeMapSize - 1.0) + 0.5) / u_biomeMapSize);
    float w[MAX_LAYERS];
    for (int i = 0; i < MAX_LAYERS; i++) w[i] = 0.0;
    for (int i = 0; i < MAX_LAYERS; i++) {
        float c = ruleCover(i, height, slope, n, biome);
        for (int j = 0; j < i; j++) w[j] *= 1.0 - c;
        w[i] = c;
    }

#ifdef CAVE
    float under = smoothstep(0.5, 2.5, v_uv.x);
    float floorCover = smoothstep(0.5, 0.8, geo.y + n * 0.3);
    for (int i = 0; i < MAX_LAYERS; i++) w[i] *= 1.0 - under;
    w[min(u_caveLayers.x, MAX_LAYERS - 1)] += under * (1.0 - floorCover);
    w[min(u_caveLayers.y, MAX_LAYERS - 1)] += under * floorCover;
#endif

    // 2. The painting on top: its weights sum to how much it covers.
    vec4 s0 = texture(u_splat0, v_uv);
    vec4 s1 = texture(u_splat1, v_uv);
    float cover = clamp(s0.r + s0.g + s0.b + s0.a + s1.r + s1.g + s1.b + s1.a, 0.0, 1.0);

    // 3. Sample the layers that show, blended by their texture heights.
    float tri = 0.0;
#ifdef TRIPLANAR
    tri = geo.y < 0.7 ? near : 0.0;
#endif
#ifdef CAVE
    tri = geo.y < 0.7 ? 1.0 : 0.0;
#endif
    vec3 tb = pow(abs(geo), vec3(4.0));
    tb /= max(tb.x + tb.y + tb.z, 0.0001);

    vec4 albedo[MAX_LAYERS];
    float score[MAX_LAYERS];
    float best = -1.0;
    for (int i = 0; i < MAX_LAYERS; i++) {
        score[i] = -1.0;
        albedo[i] = vec4(0.0);
    }
    float strongest = 0.0;
    for (int i = 0; i < MAX_LAYERS; i++) {
        w[i] = w[i] * (1.0 - cover) + (i < 4 ? s0[i & 3] : s1[i & 3]);
        strongest = max(strongest, w[i]);
    }
    // A texel adds at most u_heightBlend to its layer's score, so a layer this
    // far under the strongest can never reach the blend: it is not sampled.
    float least = u_heightBlend > 0.0 ? strongest - 2.0 * u_heightBlend - 0.12 : 0.0;
    for (int i = 0; i < MAX_LAYERS; i++) {
        if (w[i] < 0.004 || w[i] <= least) continue;
        albedo[i] = sampleLayer(u_layerAlbedo, i, v_position, tb, tri);
        score[i] = w[i] + albedo[i].a * u_heightBlend;
        best = max(best, score[i]);
    }
    // Layers within the blend depth of the strongest show, the higher texels first.
    float floorScore = best - max(u_heightBlend, 0.0001) - 0.12;
    vec3 color = vec3(0.0);
    vec3 detail = vec3(0.0);
    float rough = 0.0;
    float total = 0.0;
    for (int i = 0; i < MAX_LAYERS; i++) {
        if (score[i] < 0.0) continue;
        float b = u_heightBlend > 0.0 ? max(score[i] - floorScore, 0.0) : w[i];
        if (b <= 0.0) continue;
        // Far away, the normal map's smallest mip (one texel, its average: about
        // flat, its mean roughness), which every pixel shares in the cache.
        vec4 nm = textureLod(u_layerNormal, vec3(0.5, 0.5, float(i)), 16.0);
        if (near > 0.0) nm = mix(nm, texture(u_layerNormal, vec3(v_position.xz / max(u_layerTiling[i].x, 0.01), float(i))), near);
        color += pow(albedo[i].rgb + 0.0001, vec3(2.2)) * u_layerTint[i].rgb * b;
        detail += vec3((nm.rg * 2.0 - 1.0) * u_layerTiling[i].y, nm.b * 2.0 - 1.0) * b;
        rough += nm.a * u_layerTiling[i].z * b;
        total += b;
    }
    total = max(total, 0.0001);
    color /= total;
    detail /= total;
    rough /= total;

    // Large patches a little lighter or darker, against visible tiling.
    color *= 1.0 + (noise3D(v_position * 0.012) - 0.5) * u_macroVariation;

    // The normal map is laid flat on the ground (u along x, v along z), so it
    // is turned onto the surface; it fades on steep sides.
    vec3 t = normalize(vec3(1.0, 0.0, 0.0) - geo * geo.x);
    vec3 bt = normalize(cross(t, geo));
    vec3 normal = normalize(mat3(t, bt, geo) * detail);
    normal = normalize(mix(geo, normal, clamp(geo.y * 1.4, 0.0, 1.0)));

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
        // Under the horizon it is the colour just over it, where the ground ends. The sun's glow is in it already.
        vec3 way = fragPos - camPos;
        way.y = max(way.y, 0.001 * length(way.xz) + 1e-4);
        effectiveFogColor = airLight(u_fogSky, normalize(way), u_fogSun.xyz, u_fogAirTint, u_fogNight);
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

#define MAX_SHADOW_VIEWS 17
#define MAX_SHADOW_SLOTS 7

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
uniform int u_receiveShadows;

uniform sampler2D u_normalMap;
uniform sampler2D u_specularMap;
uniform sampler2D u_roughnessMap;
uniform sampler2D u_aoMap;
uniform sampler2D u_emissiveMap;

// Face of a point light's cube for a direction from the light: +X -X +Y -Y +Z -Z
// (same rule as ShadowMatrices.cubeFaceFor in shadow-matrices.ts).
int cubeFace(vec3 v) {
    vec3 a = abs(v);
    if (a.x >= a.y && a.x >= a.z) return v.x > 0.0 ? 0 : 1;
    if (a.y >= a.z) return v.y > 0.0 ? 2 : 3;
    return v.z > 0.0 ? 4 : 5;
}

// PCF inside one atlas tile: 1 tap (hard), 4 taps on a grid, or 16 rotated
// Poisson taps; each tap is a hardware 2x2 comparison. Returns 1 lit, 0 shadowed.
float sampleShadowView(int view, vec3 position, float depthBias) {
    vec4 clip = u_shadowMatrix[view] * vec4(position, 1.0);
    if (clip.w <= 0.0) return 1.0;
    vec3 p = clip.xyz / clip.w * 0.5 + 0.5;
    if (p.z > 1.0 || p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return 1.0;

    vec2 poissonDisk[16] = vec2[](
        vec2(-0.94201624, -0.39906216), vec2(0.94558609, -0.76890725),
        vec2(-0.09418410, -0.92938870), vec2(0.34495938, 0.29387760),
        vec2(-0.91588581, 0.45778432), vec2(-0.81544232, -0.87912464),
        vec2(-0.38277543, 0.27676845), vec2(0.97484398, 0.75648379),
        vec2(0.44323325, -0.97511554), vec2(0.53742981, -0.47373420),
        vec2(-0.26496911, -0.41893023), vec2(0.79197514, 0.19090188),
        vec2(-0.24188840, 0.99706507), vec2(-0.81409555, 0.14304622),
        vec2(0.19984126, 0.78641367), vec2(0.14383161, -0.14100790)
    );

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
    float radius = texel * 2.5;

    float angle = rand(p.xy) * 6.283185;
    float c = cos(angle);
    float s = sin(angle);
    float lit = 0.0;
    for (int i = 0; i < 16; i++) {
        vec2 o = vec2(poissonDisk[i].x * c - poissonDisk[i].y * s, poissonDisk[i].x * s + poissonDisk[i].y * c);
        lit += texture(u_shadowAtlasMap, vec3(clamp(uv + o * radius, lo, hi), ref));
    }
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

vec3 applyDirectionalLight(int index, vec3 baseColor, vec3 viewDir, vec3 normal, float shininess, float specStrength) {
    vec3 lightDir = normalize(-u_dirDirection[index].xyz);
    vec2 intensities = calculateBlinnPhong(lightDir, viewDir, normal, shininess, specStrength);
    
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

vec3 applyPointLight(int index, vec3 baseColor, vec3 viewDir, vec3 normal, float shininess, float specStrength) {
    vec3 lightVec = u_pointPosition[index].xyz - v_position;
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
    s.roughness = texture(u_roughnessMap, uv).r * u_roughness;
    s.specular = texture(u_specularMap, uv).r * u_specularStrength;
    s.ao = texture(u_aoMap, uv).r;
    s.emissive = texture(u_emissiveMap, uv).rgb;
#ifdef REFLECTIONS
    s.reflection = u_reflection;
    s.metallic = u_metallic;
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
`,"assets/shaders/graph/graph-input.glsl":`// What a shader graph reads and writes (src/shader-graph): shared by the lit
// and unlit graph shaders. The editor compiles a graph into GLSL that declares
// its own uniforms and the body of graphSurface.

// What the graph knows of the pixel.
struct GraphInput {
    vec2 uv;          // mesh uv, before any scale or offset
    vec3 position;    // world position
    vec3 normal;      // world normal of the mesh, normalised
    vec3 tangent;     // world tangent (0 when the mesh has none)
    vec3 bitangent;
    vec3 viewDir;     // from the pixel towards the camera, normalised
    float time;       // seconds, wraps every hour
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
`,"assets/shaders/post-processing/copy-with-depth.frag":`#version 300 es
precision highp float;

// Final copy of the scene to the bound framebuffer. The scene is drawn in
// linear colour (HDR targets can hold values above 1): this applies the
// exposure, the tone mapping, the saturation, the sRGB gamma and the contrast, and writes depth through
// gl_FragDepth, so what is drawn afterwards (editor grid, gizmos) is still
// hidden by the scene's objects.
in vec2 v_uv;
uniform sampler2D u_color;
uniform highp sampler2D u_depth;
uniform int u_toneMapping;   // 0 none (clamp), 1 Reinhard, 2 ACES (Narkowicz fit)
uniform float u_exposure;
uniform float u_saturation;  // 1 unchanged, 0 grey
uniform float u_contrast;    // 1 unchanged, around mid grey after gamma
out vec4 fragColor;

vec3 aces(vec3 x) {
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
    vec4 color = texture(u_color, v_uv);
    vec3 rgb = color.rgb * u_exposure;
    if (u_toneMapping == 1) rgb = rgb / (1.0 + rgb);
    else if (u_toneMapping == 2) rgb = aces(rgb);
    rgb = clamp(rgb, 0.0, 1.0);
    float luma = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
    rgb = max(mix(vec3(luma), rgb, u_saturation), 0.0);
    vec3 srgb = pow(clamp(rgb, 0.0, 1.0), vec3(1.0 / 2.2));
    srgb = (srgb - 0.5) * u_contrast + 0.5;
    fragColor = vec4(clamp(srgb, 0.0, 1.0), color.a);
    gl_FragDepth = texture(u_depth, v_uv).r;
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
}`,"assets/shaders/quads/quad.frag":`#version 300 es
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
vec3 airLight(highp sampler2DArray pictures, vec3 viewDir, vec3 sunDir, vec3 tint, vec3 night) {
    const vec2 SIZE = vec2(32.0, 64.0);
    vec2 view = viewDir.xz, sun = sunDir.xz;
    float around = acos(clamp(dot(view, sun) * inversesqrt(max(dot(view, view) * dot(sun, sun), 1e-10)), -1.0, 1.0)) / 3.14159265;
    float height = asin(clamp(viewDir.y, -1.0, 1.0)) / 1.57079633;
    vec2 uv = vec2((around * (SIZE.x - 1.0) + 0.5) / SIZE.x, 0.5 + 0.5 * sign(height) * sqrt(abs(height)));
    // They are in a corner of their texture (AtmosphereTexture).
    uv = clamp(uv * SIZE, vec2(0.5), SIZE - 0.5) / vec2(textureSize(pictures, 0).xy);
    vec3 light = textureLod(pictures, vec3(uv, 0.0), 0.0).rgb;
    light += textureLod(pictures, vec3(uv, 1.0), 0.0).rgb * hazePhase(dot(viewDir, sunDir));
    // At night the air still has a little light of its own, more of it low in the sky.
    float low = 1.0 - abs(viewDir.y);
    return light * tint + night * mix(0.6, 1.6, low * low * low) * (viewDir.y < 0.0 ? exp(viewDir.y * 8.0) : 1.0);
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
    float wisps = textureLod(u_cloudMap, p, max(blur - 1.0, 0.0)).b * mix(0.4, 1.0, textureLod(u_cloudMap, p * 3.1, blur).b);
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

// Their colour, and in alpha how much of the sky behind them they hide.
vec4 cloudsAt(vec3 viewDir) {
    const float HEIGHT = 1.6;

    vec3 at = onLayer(viewDir, HEIGHT), ice = onLayer(viewDir, ICE_HEIGHT);
    // The map's level by the size of a pixel up there: worked out here, as branches have no derivatives.
    vec2 dx = dFdx(at.xy), dy = dFdy(at.xy);
    float blur = 0.25 * log2(max(dot(dx, dx) * dot(dy, dy), 1e-24)) + log2(u_cloudShape.x * 512.0);
    if (viewDir.y <= 0.0) return vec4(0.0);
    blur = max(blur, 0.0);

    float facing = dot(viewDir, u_cloudSun), forward = max(facing, 0.0);
    forward *= forward; forward *= forward;

    vec4 thin = iceAt(ice, blur, forward);
    vec2 place = at.xy + u_cloudMove.xy;
    float thick = puffsAt(place, blur);
    if (thick > 0.0) thick = eaten(thick, place, blur);
    blocked = thin.a * 0.95;
    if (thick <= 0.0) return thin;

    // What the sunlight goes through before it gets here: the clouds on the sun's side.
    float depth = thick * u_cloudShape.z, through = 0.0;
    vec2 way = u_cloudSun.xz / max(u_cloudSun.y, 0.25) * 0.9 / float(u_cloudSteps);
    for (int i = 1; i <= u_cloudSteps; i++) through += puffsAt(place + way * (float(i) - 0.5), blur + 1.0);
    through *= u_cloudShape.z / float(u_cloudSteps);

    // From under them: the thicker, the darker.
    float lumps = textureLod(u_cloudMap, place * u_cloudShape.x * 2.3 + u_cloudMove.zw, blur + 1.2).g - 0.5;
    float under = depth * (1.0 - lumps * 0.9);
    float sun = exp(-through * 2.2) * mix(1.0, 0.45, smoothstep(0.0, 1.4, under)) + 0.1;
    float rim = forward * forward * 2.2 * exp(-depth * 3.5);
    vec3 color = u_cloudLight * (sun + rim) + u_cloudShade * mix(1.05, 0.5, min(under, 1.2) / 1.2);

    // Far ones go into the air.
    float cover = (1.0 - exp(-depth * 6.0)) * exp(-at.z / CLOUDS_SEEN);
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
    uvec2 c = uvec2(((cell % period) + period) % period);
    uint h = c.x * 0x8da6b343u ^ c.y * 0xd8163841u ^ salt * 0xcb1ab31fu;
    h = (h ^ (h >> 15)) * 0x2c1b3c6du;
    h = (h ^ (h >> 12)) * 0x297a2d39u;
    h ^= h >> 15;
    return vec2(h & 0xffffu, h >> 16) / 65535.0;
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
    uvec3 c = uvec3(((cell % period) + period) % period);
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

// How thick the clouds are over a place, from 0 to 1. \`blur\` is the map's level.
float puffsAt(vec2 place, float blur) {
    const mat2 TURN = mat2(0.8, 0.6, -0.6, 0.8);
    vec2 p = place * u_cloudShape.x;
    // Two sizes that move apart: the clouds change as they go, and the map does not show that it repeats.
    float shape = textureLod(u_cloudMap, p, blur).r * 0.7 + textureLod(u_cloudMap, TURN * p * 1.71 + u_cloudMove.zw, blur + 0.8).r * 0.3;
    float many = textureLod(u_cloudMap, TURN * p * 0.23, 0.0).a - 0.5;
    float from = 1.0 - clamp(u_cloudShape.y + many * 0.5 * (1.0 - u_cloudShape.y), 0.0, 1.0);
    // The more they cover the longer they take to get to their thickest, or they would be flat.
    return clamp((shape - from) / (0.4 + 0.45 * u_cloudShape.y), 0.0, 1.0);
}

float eaten(float thick, vec2 place, float blur) {
    vec2 p = place * u_cloudShape.x;
    float fine = textureLod(u_cloudMap, p * 3.7 + u_cloudMove.zw * 2.0, blur + 1.9).g * 0.6 + textureLod(u_cloudMap, p * 11.3 - u_cloudMove.zw * 3.0, blur + 3.5).g * 0.4;
    float gone = (1.0 - fine) * u_cloudShape.w * (1.0 - thick * 0.7);
    return clamp((thick - gone) / (1.0 - gone), 0.0, 1.0);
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
    float cover = smoothstep(from, from + mix(0.35, 0.15, u_weatherCondition), noise) * edgeFade;
    if (cover <= 0.0) return vec4(0.0);

    blocked = cover * 0.95;
    return vec4(mix(u_cloudShade, u_cloudLight, smoothstep(0.2, 0.8, noise)), cover);
}

// How much of what is behind them clouds hide at most.
float cloudOpacity() {
    return mix(0.75, 0.98, u_weatherCondition);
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
// A shader graph's vertex offset in the world: the graph shaders add its body
// after main (graph-source.ts, graphVertexSource).
vec3 graphVertexOffset(vec3 position, vec3 normal, vec2 uv);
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

#ifdef PROP
// Baked props (PackedMeshData): tint (0.5 = as is), wind level (0 still, 1
// the most), wind phase and baked AO per vertex.
in vec4 a_extra;
out vec2 v_prop;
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
  v_tint = a_instanceB.z;
#endif
#ifdef PROP
  v_prop = vec2(a_extra.x, a_extra.w);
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
    float phase = a_instanceB.w;
#else
    float phase = 0.0;
#endif
#ifdef PROP
    phase += a_extra.z;
#endif
    // A gust running along the wind, and a quicker flutter.
    float along = dot(worldPosition.xz, u_wind.xy) * 0.08;
    float sway = sin(u_time * u_wind.w - along + phase) * 0.7 + sin(u_time * u_wind.w * 2.3 + phase * 3.1) * 0.3;
    worldPosition.xz += u_wind.xy * (sway * 0.6 + 0.4) * u_wind.z * bend;
  }
#endif

#ifdef GRAPH_VERTEX
  worldPosition.xyz += graphVertexOffset(worldPosition.xyz, normalize(u_worldInverseTransposeMatrix * localNormal), a_uv);
#endif

  vec4 viewPosition = u_viewMatrix * worldPosition;

  v_position = worldPosition.xyz;
  v_position_view = viewPosition.xyz;
  v_normal = u_worldInverseTransposeMatrix * localNormal;
  v_tangent = u_worldInverseTransposeMatrix * localTangent;
  v_bitangent = u_worldInverseTransposeMatrix * localBitangent;
  v_uv = a_uv;

  // The fog's distance is measured per pixel (fog.frag): measured here and
  // interpolated, it is wrong across large triangles. Only the offset passes.
  v_fogOffset = u_fogDistance;

  // We multiply the matrices in order (Projection * View * Model) directly in the shader
  gl_Position = u_projectionMatrix * viewPosition;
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

#ifdef ALPHA_CUT
// Cut-out texels cast no shadow (depth-only.frag).
in vec2 a_uv;
out vec2 v_uv;
#endif

void main() {
#ifdef ALPHA_CUT
    v_uv = a_uv;
#endif
#if defined(INSTANCED)
    float ic = cos(a_instanceA.w), isn = sin(a_instanceA.w);
    vec3 p = a_position.xyz;
    gl_Position = u_modelMatrix * vec4((p.x * ic - p.z * isn) * a_instanceB.x + a_instanceA.x, p.y * a_instanceB.y + a_instanceA.y, (p.x * isn + p.z * ic) * a_instanceB.x + a_instanceA.z, 1.0);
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
`};var os={"@INCLUDE_FOG_FUNC":C.frag.fog,"@INCLUDE_GRAPH_INPUT":C.frag.graph_input,"@INCLUDE_GRAPH_LIGHTING":C.frag.graph_lighting,"@INCLUDE_GRAPH_REFLECTION":C.frag.graph_reflection,"@INCLUDE_GRAPH_SCENE":C.frag.graph_scene,"@INCLUDE_LIGHT_FUNC":C.frag.light,"@INCLUDE_LIGHTS_BLOCK":C.frag.lights_block,"@INCLUDE_MIRROR_FUNC":C.frag.scene_mirror,"@INCLUDE_NOISE_FUNC":C.frag.water_noise,"@INCLUDE_REFLECTION_FUNC":C.frag.reflections,"@INCLUDE_SKY_ATMOSPHERE_FUNC":C.frag.sky_atmosphere,"@INCLUDE_SKY_AIR_FUNC":C.frag.sky_air,"@INCLUDE_SKY_CLOUD_LAYERS_FUNC":C.frag.sky_cloud_layers,"@INCLUDE_SKY_CLOUD_VOLUME_FUNC":C.frag.sky_cloud_volume,"@INCLUDE_SKY_CLOUD_PUFFS_FUNC":C.frag.sky_cloud_puffs,"@INCLUDE_SKY_CLOUD_ICE_FUNC":C.frag.sky_cloud_ice,"@INCLUDE_SKY_CLOUD_DOME_FUNC":C.frag.sky_cloud_dome,"@INCLUDE_SKY_CLOUD_SHADOW_FUNC":C.frag.sky_cloud_shadow,"@INCLUDE_SKY_CLOUDS_FUNC":C.frag.sky_clouds,"@INCLUDE_SKY_MOON_FUNC":C.frag.sky_moon,"@INCLUDE_SKY_NOISE_FUNC":C.frag.sky_noise,"@INCLUDE_SKY_PANORAMA_FUNC":C.frag.sky_panorama,"@INCLUDE_SKY_STAR_FIELD_FUNC":C.frag.sky_star_field,"@INCLUDE_SKY_SUN_DISC_FUNC":C.frag.sky_sun_disc,"@INCLUDE_SKY_STARS_FUNC":C.frag.sky_stars,"@INCLUDE_SKY_SUN_FUNC":C.frag.sky_sun,"@INCLUDE_UTIL_FUNC":C.frag.functions,"@INCLUDE_WAVES_FUNC":C.frag.waves};function Ni(i){for(let[e,t]of Object.entries(os))i.includes(e)&&(i=i.replaceAll(e,()=>Me[t]));return i}u(Ni,"withIncludes");var fe=class i{static{u(this,"FullscreenProgram")}constructor(e,t,r=C.vertex.fullscreen){this.gl=e,this.locations=new Map;let n=Me[r],s=Me[t];if(!n||!s)throw new Error(`FullscreenProgram: shader not embedded: ${s?r:t}`);this.program=i.link(e,n,Ni(s)),this.vao=e.createVertexArray()}use(){this.gl.useProgram(this.program)}uniform(e){return this.locations.has(e)||this.locations.set(e,this.gl.getUniformLocation(this.program,e)),this.locations.get(e)}bindTexture(e,t,r){let n=this.gl;n.activeTexture(n.TEXTURE0+r),n.bindTexture(n.TEXTURE_2D,t),n.uniform1i(this.uniform(e),r)}draw(){this.gl.bindVertexArray(this.vao),this.gl.drawArrays(this.gl.TRIANGLES,0,3),this.gl.bindVertexArray(null)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao)}static link(e,t,r){let n=u((l,h)=>{let c=e.createShader(l);if(e.shaderSource(c,h),e.compileShader(c),!e.getShaderParameter(c,e.COMPILE_STATUS)){let d=e.getShaderInfoLog(c);throw e.deleteShader(c),new Error(`FullscreenProgram: compile failed: ${d}`)}return c},"compile"),s=e.createProgram(),o=n(e.VERTEX_SHADER,t),a=n(e.FRAGMENT_SHADER,r);if(e.attachShader(s,o),e.attachShader(s,a),e.linkProgram(s),e.deleteShader(o),e.deleteShader(a),!e.getProgramParameter(s,e.LINK_STATUS))throw new Error(`FullscreenProgram: link failed: ${e.getProgramInfoLog(s)}`);return s}};var Bo=new WeakMap,ft=class i{static{u(this,"ProgramState")}constructor(e,t){this.gl=e,this.program=t,this.uniforms=new Map,this.attributes=new Map,this.values=new Map}static of(e,t){let r=Bo.get(t);return r||Bo.set(t,r=new i(e,t)),r}uniform(e){let t=this.uniforms.get(e);return t===void 0&&this.uniforms.set(e,t=this.gl.getUniformLocation(this.program,e)),t}attribute(e){let t=this.attributes.get(e);return t===void 0&&this.attributes.set(e,t=this.gl.getAttribLocation(this.program,e)),t}changes(e,t){let r=this.values.get(e);if(typeof t=="number")return r===t?!1:(this.values.set(e,t),!0);if(r instanceof Float32Array&&r.length===t.length){let n=0;for(;n<r.length&&r[n]===Math.fround(t[n]);)n++;return n===r.length?!1:(r.set(t),!0)}return this.values.set(e,Float32Array.from(t)),!0}};var qt=8,Nu=["a_instanceA","a_instanceB"],mt=class{static{u(this,"Instancing")}static pack(e,t,r,n,s,o=0,a=1,l=1,h=.5,c=0){let d=t*qt;e[d]=r,e[d+1]=n,e[d+2]=s,e[d+3]=o,e[d+4]=a,e[d+5]=l,e[d+6]=h,e[d+7]=c}static bounds(e,t,r,n){if(r<=0)return!1;let s=1/0,o=1/0,a=1/0,l=-1/0,h=-1/0,c=-1/0,d=0,f=Math.hypot(n.center[0],n.center[1],n.center[2])+n.radius;for(let m=0;m<r;m++){let p=m*qt;s=Math.min(s,t[p]),l=Math.max(l,t[p]),o=Math.min(o,t[p+1]),h=Math.max(h,t[p+1]),a=Math.min(a,t[p+2]),c=Math.max(c,t[p+2]),d=Math.max(d,Math.abs(t[p+4]),Math.abs(t[p+5]))}return x.set(e.center,(s+l)/2,(o+h)/2,(a+c)/2),e.radius=Math.hypot(l-s,h-o,c-a)/2+f*d,!0}static bind(e,t,r){return e.bindBuffer(e.ARRAY_BUFFER,r),Nu.map((n,s)=>{let o=ft.of(e,t).attribute(n);return o<0||(e.enableVertexAttribArray(o),e.vertexAttribPointer(o,4,e.FLOAT,!1,qt*4,s*16),e.vertexAttribDivisor(o,1)),o})}static unbind(e,t){for(let r of t)r<0||(e.vertexAttribDivisor(r,0),e.disableVertexAttribArray(r))}};var $e=class{static{u(this,"GlStateGuard")}constructor(e){this.gl=e,this.framebuffer=e.getParameter(e.FRAMEBUFFER_BINDING),this.program=e.getParameter(e.CURRENT_PROGRAM),this.viewport=e.getParameter(e.VIEWPORT),this.clearColor=e.getParameter(e.COLOR_CLEAR_VALUE),this.depthFunc=e.getParameter(e.DEPTH_FUNC),this.depthMask=e.getParameter(e.DEPTH_WRITEMASK),this.capabilities=[e.BLEND,e.CULL_FACE,e.SCISSOR_TEST,e.DEPTH_TEST].map(t=>[t,e.isEnabled(t)]);for(let[t]of this.capabilities)e.disable(t)}restore(){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.useProgram(this.program),this.viewport&&e.viewport(this.viewport[0],this.viewport[1],this.viewport[2],this.viewport[3]),this.clearColor&&e.clearColor(this.clearColor[0],this.clearColor[1],this.clearColor[2],this.clearColor[3]),e.depthFunc(this.depthFunc),e.depthMask(this.depthMask);for(let[t,r]of this.capabilities)r?e.enable(t):e.disable(t);e.bindVertexArray(null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null)}};var bt=Math.sqrt(1282e3),Gr=[.005802,.013558,.0331],zo=.003996,as=.00444,ls=[65e-5,.001881,85e-6],Kt=24,ze=96,Go=32,Vr=8,Fi=24,Vo=10,hs=20,Ho=.02,Oi=8,Hr=class i{static{u(this,"Air")}constructor(e){this.options=e,this.table=new Float32Array(Kt*ze*3),this.again=new Float32Array(Vr*3),this.light=[0,0,0],this.fillTable()}sunlight(e,t,r=[0,0,0]){let n=6360+Math.max(e,0),s=-Math.sqrt(Math.max(1-(6360/n)**2,0)),o=Math.min(Math.max((t-s)/Ho+.5,0),1);this.through(n,Math.max(t,s),r);let a=o*o*(3-2*o);for(let l=0;l<3;l++)r[l]*=a;return r}prepare(e,t){let r=[0,0,0],n=[0,0,0];for(let s=0;s<Vr;s++){let o=6360.05+i.heightOf(s),a=[0,0,0],l=[0,0,0];for(let h=0;h<Fi;h++){let c=1-2*(h+.5)/Fi,d=i.toGround(o,c),f=d>0?d:i.toTop(o,c),m=f/Vo;n.fill(1);for(let p=0;p<Vo;p++){let v=(p+.5)*m,g=Math.sqrt(o*o+v*v+2*o*c*v),_=g-6360;this.sunlight(_,(o*e+v*c*e)/g,r);let T=this.airAt(_),w=this.hazeAt(_),b=this.ozoneAt(_);for(let E=0;E<3;E++){let A=Gr[E]*T+zo*w,R=Gr[E]*T+as*w+ls[E]*b,I=Math.exp(-R*m),P=R>0?n[E]*A*(1-I)/R:0;a[E]+=P*r[E]/(4*Math.PI),l[E]+=P,n[E]*=I}}if(d>0){this.sunlight(0,e,r);for(let p=0;p<3;p++)a[p]+=n[p]*r[p]*t[p]*Math.max(e,0)/Math.PI}}for(let h=0;h<3;h++)this.again[s*3+h]=a[h]/Fi/(1-Math.min(l[h]/Fi,.95))}}path(e,t){let r=6360+Math.max(e,.05),n=i.toGround(r,t),s=n>0?n:i.toTop(r,t),o=hs,a={r,hit:n>0,left:[1,1,1],air:new Float32Array(o*3),haze:new Float32Array(o*3),steps:new Float32Array(o*Oi),rows:new Uint16Array(o)},l=0;for(let h=0;h<o;h++){let c=s*((h+1)/o)**2,d=c-l,f=(l+c)/2;l=c;let m=Math.sqrt(r*r+f*f+2*r*t*f),p=Math.max(m-6360,0),v=this.airAt(p),g=this.hazeAt(p),_=this.ozoneAt(p),T=Math.sqrt(Math.max(m*m-6360*6360,0)),w=Math.min(T/bt,1)*(Kt-1),b=Math.min(Math.floor(w),Kt-2);a.rows[h]=b,a.steps.set([f/m,r/m,m,-Math.sqrt(Math.max(1-(6360/m)**2,0)),Math.max(6460-m,0),T+bt,w-b,Math.min(Math.sqrt(p/100),1)*(Vr-1)],h*Oi);for(let E=0;E<3;E++){let A=Gr[E]*v+as*g+ls[E]*_,R=Math.exp(-A*d),I=A>1e-9?a.left[E]*(1-R)/A:a.left[E]*d;a.air[h*3+E]=I*Gr[E]*v,a.haze[h*3+E]=I*zo*g,a.left[E]*=R}}return a}spread(e,t,r,n){let{again:s}=this;n.fill(0);for(let o=0;o<hs;o++){let a=e.steps[o*Oi+7],l=Math.min(Math.floor(a),Vr-2),h=a-l;for(let c=0;c<3;c++)n[c]+=(e.air[o*3+c]+e.haze[o*3+c])*(s[l*3+c]*(1-h)+s[l*3+3+c]*h)}if(e.hit){this.sunlight(0,t,this.light);for(let o=0;o<3;o++)n[o]+=e.left[o]*r[o]*(this.light[o]*Math.max(t,0)/Math.PI+s[o])}return n}look(e,t,r,n){let{steps:s,rows:o,air:a,haze:l}=e,{table:h}=this,c=ze*3,d=3/(16*Math.PI)*(1+r*r),f=0,m=0,p=0,v=0,g=0,_=0;for(let T=0;T<hs;T++){let w=T*Oi,b=s[w+3],E=s[w+1]*t+s[w]*r,A=(E-b)/Ho+.5;if(A<=0)continue;A=A>=1?1:A*A*(3-2*A);let R=E>b?E:b,I=s[w+2],P=s[w+4],D=s[w+5],F=-I*R+Math.sqrt(Math.max(I*I*(R*R-1)+6460*6460,0)),z=Math.min(Math.max((F-P)/(D-P),0),1)*(ze-1),B=Math.min(z|0,ze-2),U=z-B,te=s[w+6],q=(o[T]*ze+B)*3,J=(1-U)*(1-te)*A,be=U*(1-te)*A,Ue=(1-U)*te*A,Je=U*te*A,qe=h[q]*J+h[q+3]*be+h[q+c]*Ue+h[q+c+3]*Je,Gt=h[q+1]*J+h[q+4]*be+h[q+c+1]*Ue+h[q+c+4]*Je,Ns=h[q+2]*J+h[q+5]*be+h[q+c+2]*Ue+h[q+c+5]*Je,hr=T*3;f+=a[hr]*qe,m+=a[hr+1]*Gt,p+=a[hr+2]*Ns,v+=l[hr]*qe,g+=l[hr+1]*Gt,_+=l[hr+2]*Ns}return n.air[0]=f*d,n.air[1]=m*d,n.air[2]=p*d,n.haze[0]=v,n.haze[1]=g,n.haze[2]=_,n}static hazePhase(e){return 3/(8*Math.PI)*.3599999999999999/2.64*(1+e*e)/Math.pow(1+.8*.8-2*.8*e,1.5)}airAt(e){return this.options.density*Math.exp(-e/8)}hazeAt(e){return this.options.turbidity*Math.exp(-e/1.2)}ozoneAt(e){return this.options.density*Math.max(0,1-Math.abs(e-25)/15)}static heightOf(e){return(e/(Vr-1))**2*99}static toGround(e,t){let r=e*e*(t*t-1)+40449600;return t<0&&r>=0?-e*t-Math.sqrt(r):-1}static toTop(e,t){return Math.max(-e*t+Math.sqrt(Math.max(e*e*(t*t-1)+6460*6460,0)),0)}through(e,t,r){let n=Math.sqrt(Math.max(e*e-40449600,0)),s=Math.max(6460-e,0),o=n+bt,a=Math.min(Math.max((i.toTop(e,t)-s)/(o-s),0),1)*(ze-1),l=Math.min(n/bt,1)*(Kt-1),h=Math.min(Math.floor(a),ze-2),c=Math.min(Math.floor(l),Kt-2),d=a-h,f=l-c,m=(c*ze+h)*3,{table:p}=this,v=ze*3;for(let g=0;g<3;g++)r[g]=(p[m+g]*(1-d)+p[m+3+g]*d)*(1-f)+(p[m+v+g]*(1-d)+p[m+v+3+g]*d)*f}fillTable(){for(let e=0;e<Kt;e++){let t=e/(Kt-1)*bt,r=Math.sqrt(t*t+6360*6360),n=6460-r,s=t+bt;for(let o=0;o<ze;o++){let a=n+o/(ze-1)*(s-n),l=a>0?Math.min(Math.max((bt*bt-t*t-a*a)/(2*r*a),-1),1):1,h=0,c=0,d=0,f=0;for(let m=1;m<=Go;m++){let p=a*(m/Go)**2,v=(f+p)/2,g=Math.sqrt(r*r+v*v+2*r*l*v)-6360;h+=this.airAt(g)*(p-f),c+=this.hazeAt(g)*(p-f),d+=this.ozoneAt(g)*(p-f),f=p}for(let m=0;m<3;m++)this.table[(e*ze+o)*3+m]=Math.exp(-(Gr[m]*h+as*c+ls[m]*d))}}}};var At=32,St=64,Fu=5e-4,Ou=9,ku=5,Xo=4,ki=class i{static{u(this,"Atmosphere")}constructor(){this.texels=new Float32Array(At*St*4*2),this.version=0,this.air=null,this.paths=[],this.madeFor="",this.sunUp=NaN,this.around=[0,0,0],this.altitude=0}update(e,t){let{turbidity:r,density:n,altitude:s,ground:o}=t,a=[r,n].join(),l=this.air&&this.madeFor===`${a},${s},${o.join()}`;l&&Math.abs(e-this.sunUp)<Fu||((!this.air||!this.madeFor.startsWith(`${a},`))&&(this.air=new Hr({turbidity:r,density:n})),this.madeFor=`${a},${s},${o.join()}`,l||(this.altitude=s/1e3,this.paths=Array.from({length:St},(h,c)=>this.air.path(this.altitude,Math.sin(i.heightOf(c))))),this.sunUp=e,this.fill(this.air,o),this.version++)}get horizon(){return this.around}sunlight(e){if(!this.air)return{color:[1,1,1],strength:1};let t=Math.max(this.altitude,.05),r=this.air.sunlight(t,Math.max(e,.002)),n=Math.max(...r,1e-6),s=Math.max(...this.air.sunlight(t,1));return{color:[r[0]/n,r[1]/n,r[2]/n],strength:n/s*he.step(-.03,.04,e)}}cloudLight(e){if(!this.air)return[1,1,1];let t=this.air.sunlight(Xo,e),r=Math.max(...this.air.sunlight(Xo,1)),n=i.adapted(e)/r;return[t[0]*n,t[1]*n,t[2]*n]}static adapted(e){return 1+(ku-1)*he.step(.12,-.12,e)}fill(e,t){let{texels:r}=this,n=Math.min(Math.max(this.sunUp,-1),1),s=Math.sqrt(1-n*n),o=Ou*i.adapted(n),a={air:[0,0,0],haze:[0,0,0]},l=[0,0,0],h=At*St*4;e.prepare(n,t),this.around.fill(0);for(let c=0;c<St;c++){let d=Math.sin(i.heightOf(c)),f=Math.sqrt(1-d*d),m=this.paths[c];e.spread(m,n,t,l);for(let p=0;p<At;p++){let v=d*n+f*s*Math.cos(p/(At-1)*Math.PI),g=(c*At+p)*4;e.look(m,n,v,a);for(let _=0;_<3;_++)r[g+_]=(a.air[_]+l[_])*o,r[h+g+_]=a.haze[_]*o,c===St/2+3&&(this.around[_]+=(r[g+_]+r[h+g+_]*Math.min(Hr.hazePhase(v),.15))/At)}}}static heightOf(e){let t=(e+.5)/St*2-1;return Math.sign(t)*t*t*(Math.PI/2)}};var cs=2,wr=256,Bi=class{static{u(this,"AtmosphereTexture")}constructor(e){this.gl=e,this.texture=null,this.version=-1}bind(e,t=cs){var r;let{gl:n}=this;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D_ARRAY,(r=this.texture)!==null&&r!==void 0?r:this.texture=this.create()),this.version!==e.version&&this.send(e),n.activeTexture(n.TEXTURE0)}get layers(){return this.texture}dispose(){this.texture&&this.gl.deleteTexture(this.texture),this.texture=null,this.version=-1}create(){let{gl:e}=this,t=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,t),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA16F,wr,wr,3);for(let r of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D_ARRAY,r,e.LINEAR);for(let r of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D_ARRAY,r,e.CLAMP_TO_EDGE);return t}send(e){let{gl:t}=this,r=t.getParameter(t.UNPACK_FLIP_Y_WEBGL),n=t.getParameter(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL);t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,At,St,2,t.RGBA,t.FLOAT,e.texels),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,r),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n),this.version=e.version}};var Xr=512,jt=3,Wo=new WeakMap,Mt=class i{static{u(this,"CloudMap")}static bind(e){var t;let r=(t=Wo.get(e))!==null&&t!==void 0?t:i.create(e);e.activeTexture(e.TEXTURE0+jt),e.bindTexture(e.TEXTURE_2D,r),e.activeTexture(e.TEXTURE0)}static create(e){let t=e.createTexture(),r=new $e(e),n=e.createFramebuffer();Wo.set(e,t),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texStorage2D(e.TEXTURE_2D,Math.log2(Xr)+1,e.RGBA8,Xr,Xr),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let o of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,o,e.REPEAT);e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.viewport(0,0,Xr,Xr);let s=new fe(e,C.frag.cloud_map);return s.use(),s.draw(),s.dispose(),e.generateMipmap(e.TEXTURE_2D),e.deleteFramebuffer(n),r.restore(),t}};var Bu=2,zi=8192,zu=1600,Yo=.2,us=new WeakMap,yr=class{static{u(this,"CloudShadows")}static of(e){var t;return(t=us.get(e))!==null&&t!==void 0?t:null}static set(e,t){t?us.set(e,t):us.delete(e)}},Gu=zi/16,Vu=5e-4,Gi=class i{static{u(this,"CloudShadowMap")}constructor(e){this.gl=e,this.program=null,this.target=null,this.works=!0,this.middle=[0,0],this.shape=null,this.change=[0,0]}static strength(e,t){return t*he.step(.03,Yo,e)}static slope(e){let t=Math.max(e[1],Yo);return[e[0]/t,e[2]/t]}update(e,t,r,n,s,o){let a=i.strength(r[1],n);if(a<=0||!this.works)return null;let l=i.slope(r),h=l.map((m,p)=>m*zu+o[p]*1e3),c=l.map((m,p)=>h[p]+t[p*2]-m*t[1]);if(!this.fits(c,s,o)){let m=zi/wr;this.middle=[Math.round(c[0]/m)*m,Math.round(c[1]/m)*m],this.shape=s,this.change=[o[2],o[3]],this.draw(e,s,o)}let[d,f]=this.middle;return this.works?{place:[d-h[0],f-h[1],1/zi,a],sun:[r[0],r[1],r[2]]}:null}fits(e,t,r){return!!this.shape&&this.shape.every((n,s)=>n===t[s])&&this.middle.every((n,s)=>Math.abs(n-e[s])<Gu)&&this.change.every((n,s)=>Math.abs(n-r[s+2])<Vu)}dispose(){var e;(e=this.program)===null||e===void 0||e.dispose(),this.target&&this.gl.deleteFramebuffer(this.target),this.program=this.target=null,this.shape=null}draw(e,t,r){var n;let{gl:s}=this,o=new $e(s);if(this.target?s.bindFramebuffer(s.FRAMEBUFFER,this.target):this.works=this.attach(e),this.works){let a=(n=this.program)!==null&&n!==void 0?n:this.program=new fe(s,C.frag.cloud_shadow_map);s.viewport(0,0,wr,wr),a.use(),Mt.bind(s),s.uniform1i(a.uniform("u_cloudMap"),jt),s.uniform4fv(a.uniform("u_cloudShape"),t),s.uniform4fv(a.uniform("u_cloudMove"),r),s.uniform3f(a.uniform("u_around"),this.middle[0]/1e3,this.middle[1]/1e3,zi/1e3),a.draw()}o.restore()}attach(e){let{gl:t}=this;return t.getExtension("EXT_color_buffer_float"),t.bindFramebuffer(t.FRAMEBUFFER,this.target=t.createFramebuffer()),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,e,0,Bu),t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE}};var $t={common:12,sceneReaders:10},ds=new WeakMap,Rt=class{static{u(this,"FogSkies")}static of(e){var t;return e.colorFromSky&&(t=ds.get(e))!==null&&t!==void 0?t:null}static set(e,t){t?ds.set(e,t):ds.delete(e)}};var pt=class extends X{static{u(this,"SkinnedMeshData")}constructor(){super(...arguments),this.joints=new Uint16Array(0),this.weights=new Float32Array(0)}};var Vi=class{static{u(this,"VertexArray")}constructor(e){this.gl=e,this.vao=null,this.recorded=[]}bind(e,t,r,n){var s,o,a;let l=t,h=[e,l.position,l.normal,l.uv,l.tangent,l.bitangent,l.indices,(s=l.joints)!==null&&s!==void 0?s:null,(o=l.weights)!==null&&o!==void 0?o:null,(a=l.interleaved)!==null&&a!==void 0?a:null,r];if(this.vao&&h.every((c,d)=>c===this.recorded[d])){this.gl.bindVertexArray(this.vao);return}this.destroy(),this.vao=this.gl.createVertexArray(),this.gl.bindVertexArray(this.vao),n(),this.recorded=h}unbind(){this.gl.bindVertexArray(null)}destroy(){this.vao&&this.gl.deleteVertexArray(this.vao),this.vao=null,this.recorded=[]}};var Wr=new WeakMap,Hu={uploads:0},It=class{static{u(this,"SharedMeshes")}static buffers(e,t,r){let n=Wr.get(e);n||Wr.set(e,n=new WeakMap);let s=n.get(t);return s||(s=r(),n.set(t,s),Hu.uploads++),s}static has(e,t){var r;return!!(!((r=Wr.get(e))===null||r===void 0)&&r.has(t))}static release(e,t){var r;let n=(r=Wr.get(e))===null||r===void 0?void 0:r.get(t);if(!n)return;Wr.get(e).delete(t);let s=new Set([n.position,n.normal,n.uv,n.tangent,n.bitangent,n.indices]);for(let o of s)o&&e.deleteBuffer(o)}static uploadPacked(e,t){let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.packedVertices,e.STATIC_DRAW);let n=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.packedIndices,e.STATIC_DRAW);let s=t.layout;return{position:r,normal:r,uv:r,tangent:null,bitangent:null,indices:n,interleaved:{stride:s.floats*4,position:s.position*4,normal:s.normal*4,uv:s.uv*4,extra:s.extra>=0?s.extra*4:-1},indexType:t.packedIndices instanceof Uint32Array?e.UNSIGNED_INT:e.UNSIGNED_SHORT}}};var Fe=class i extends V{static{u(this,"Shader")}static preFetchFunctionsGlsl(){for(let e of Object.values(i.SHADER_FUNCTIONS))O.for().getShader(e)}static instanciate(e,t){return new i(e,t)}get shaderProgram(){return this._shaderProgram}get boundsMargin(){return 0}get readsScene(){return!1}get initialized(){return this._initialized}get buffers(){return this._buffers}constructor(e,t,r=C.frag.color,n=C.vertex.default){super("Shader"),this.gl=e,this.material=t,this.fragUri=r,this.vertexUri=n,this._className="Shader",this._initialized=!1,this._buffers={position:null,normal:null,uv:null,tangent:null,bitangent:null,indices:null},this.fragmentSource=null,this.vertexSource=null,this.defines=[],this.shareProgram=!1,this.usesSharedProgram=!1,this.indexType=5123,this.sharedBuffers=!1,this.vertexArray=null,this._serializationIgnoreKeys.push("vertexArray"),this._uuid=lt()}async initialize(){var e;if(this._initialized)return!0;let t=Object.keys(i.SHADER_FUNCTIONS),r=await O.for().getShader(this.vertexUri),n=await O.for().getShader(this.fragUri);r.trim().startsWith("<")&&console.warn(`[Shader Warning] Vertex source from ${this.vertexUri} starts with '<'. It may be HTML.`),n.trim().startsWith("<")&&console.warn(`[Shader Warning] Fragment source from ${this.fragUri} starts with '<'. It may be HTML.`);for(let l of t)if(n.includes(l)||r.includes(l)){let h=i.SHADER_FUNCTIONS[l],c=await O.for().getShader(h);n=n.replaceAll(l,c),r=r.replaceAll(l,c)}r=this.editSource(r,"vertex"),n=this.editSource(n,"fragment"),r=i.withDefines(r,this.defines),n=i.withDefines(n,this.defines);let s=this.shareProgram?`${r}\0${n}`:"";if(this.shareProgram){let l=(e=i.sharedPrograms.get(this.gl))===null||e===void 0?void 0:e.get(s);if(l)return this._shaderProgram=l,this.usesSharedProgram=!0,this._initialized=!0,!0}let o=this.compileShader(this.gl,this.gl.VERTEX_SHADER,r,this.vertexUri),a=this.compileShader(this.gl,this.gl.FRAGMENT_SHADER,n,this.fragUri);if(!o||!a)return!1;if(this._shaderProgram=this.createProgram(this.gl,o,a),this.shareProgram&&this._shaderProgram){let l=i.sharedPrograms.get(this.gl);l||i.sharedPrograms.set(this.gl,l=new Map),l.set(s,this._shaderProgram),this.usesSharedProgram=!0}return this._initialized=!0,!0}editSource(e,t){return e}static withDefines(e,t){if(!t.length)return e;let r=t.map(s=>`#define ${s}`).join(`
`)+`
`,n=/^\s*#version[^\n]*\n/.exec(e);return n?e.slice(0,n[0].length)+r+e.slice(n[0].length):r+e}initBuffers(e,t){let r=t.sharesBuffers?It.buffers(e,t,()=>t instanceof dr?It.uploadPacked(e,t):this.uploadMesh(e,t)):this.uploadMesh(e,t);this.sharedBuffers=t.sharesBuffers;let{indexType:n,...s}=r;this._buffers=s,this.indexType=n}uploadMesh(e,t){(!t.providedNormals||t.normals.length!==t.vertices.length)&&t.calculateNormals(),t.calculateTangentsAndBitangents();let r={position:null,normal:null,uv:null,tangent:null,bitangent:null,indices:null};r.position=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,r.position);let n=[];for(let l of t.vertices)n.push(l[0],l[1],l[2]);e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),e.STATIC_DRAW),r.normal=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,r.normal);let s=[];for(let l of t.normals)s.push(l[0],l[1],l[2]);e.bufferData(e.ARRAY_BUFFER,new Float32Array(s),e.STATIC_DRAW),r.uv=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,r.uv);let o=[];for(let l of t.uvs)o.push(l[0],l[1]);if(e.bufferData(e.ARRAY_BUFFER,new Float32Array(o),e.STATIC_DRAW),t.tangents&&t.tangents.length>0){r.tangent=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,r.tangent);let l=[];for(let h of t.tangents)l.push(h[0],h[1],h[2]);e.bufferData(e.ARRAY_BUFFER,new Float32Array(l),e.STATIC_DRAW)}if(t.bitangents&&t.bitangents.length>0){r.bitangent=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,r.bitangent);let l=[];for(let h of t.bitangents)l.push(h[0],h[1],h[2]);e.bufferData(e.ARRAY_BUFFER,new Float32Array(l),e.STATIC_DRAW)}t instanceof pt&&t.joints.length&&(r.joints=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,r.joints),e.bufferData(e.ARRAY_BUFFER,t.joints,e.STATIC_DRAW),r.weights=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,r.weights),e.bufferData(e.ARRAY_BUFFER,t.weights,e.STATIC_DRAW));let a=t.vertices.length>65535;return r.indices=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,r.indices),e.bufferData(e.ELEMENT_ARRAY_BUFFER,a?new Uint32Array(t.indices):new Uint16Array(t.indices),e.STATIC_DRAW),{...r,indexType:a?e.UNSIGNED_INT:e.UNSIGNED_SHORT}}bindBuffers(){var e,t,r,n,s,o,a,l;if(!this.gl||!this._shaderProgram)return;let h=this._buffers,c=h.interleaved;this.bindAttribute(M.A_POSITION,h.position,3,(e=c?.stride)!==null&&e!==void 0?e:0,(t=c?.position)!==null&&t!==void 0?t:0),this.bindAttribute(M.A_NORMAL,h.normal,3,(r=c?.stride)!==null&&r!==void 0?r:0,(n=c?.normal)!==null&&n!==void 0?n:0),this.bindAttribute(M.A_UV,h.uv,2,(s=c?.stride)!==null&&s!==void 0?s:0,(o=c?.uv)!==null&&o!==void 0?o:0),this.bindAttribute(M.A_TANGENT,h.tangent,3,0,0),this.bindAttribute(M.A_BITANGENT,h.bitangent,3,0,0),this.bindAttribute(M.A_EXTRA,c&&c.extra>=0?h.position:null,4,(a=c?.stride)!==null&&a!==void 0?a:0,(l=c?.extra)!==null&&l!==void 0?l:0),this.bindSkinAttributes(this._shaderProgram),h.indices&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,h.indices)}bindVertexArray(e=null){var t;!this.gl||!this._shaderProgram||((t=this.vertexArray)!==null&&t!==void 0||(this.vertexArray=new Vi(this.gl)),this.vertexArray.bind(this._shaderProgram,this._buffers,e,()=>{this.bindBuffers(),e&&mt.bind(this.gl,this._shaderProgram,e)}))}unbindVertexArray(){var e;(e=this.vertexArray)===null||e===void 0||e.unbind()}bindAttribute(e,t,r,n,s){let o=this.programState.attribute(e);if(o!==-1){if(!t){this.gl.disableVertexAttribArray(o);return}this.gl.bindBuffer(this.gl.ARRAY_BUFFER,t),this.gl.vertexAttribPointer(o,r,this.gl.FLOAT,!1,n,s),this.gl.enableVertexAttribArray(o)}}bindSkinAttributes(e){let t=this.gl,r=ft.of(t,e),n=r.attribute(M.A_JOINTS),s=r.attribute(M.A_WEIGHTS);n!==-1&&(this._buffers.joints?(t.bindBuffer(t.ARRAY_BUFFER,this._buffers.joints),t.vertexAttribIPointer(n,4,t.UNSIGNED_SHORT,0,0),t.enableVertexAttribArray(n)):t.disableVertexAttribArray(n)),s!==-1&&(this._buffers.weights?(t.bindBuffer(t.ARRAY_BUFFER,this._buffers.weights),t.vertexAttribPointer(s,4,t.FLOAT,!1,0,0),t.enableVertexAttribArray(s)):t.disableVertexAttribArray(s))}use(){!this._shaderProgram||!this._initialized||this.gl.useProgram(this._shaderProgram)}release(){}loadDataIntoShader(){if(!this.material)return;this.use();let e=this.material;e&&this.setVec4(M.U_MAT_COLOR,e.color.toVec4())}setMat4(e,t){this.send(e,t,r=>this.gl.uniformMatrix4fv(r,!1,t))}setMat3(e,t){this.send(e,t,r=>this.gl.uniformMatrix3fv(r,!1,t))}setVec4(e,t){this.send(e,t,r=>this.gl.uniform4fv(r,t))}setVec3(e,t){this.send(e,t,r=>this.gl.uniform3fv(r,t))}setVec2(e,t){this.send(e,t,r=>this.gl.uniform2fv(r,t))}setFloat(e,t){this.send(e,t,r=>this.gl.uniform1f(r,t))}setInt(e,t){this.send(e,t,r=>this.gl.uniform1i(r,t))}setVec4Array(e,t){this.send(e,t,r=>this.gl.uniform4fv(r,t))}send(e,t,r){let n=this.programState,s=n.uniform(e);s===null||!n.changes(e,t)||(this.use(),r(s))}get programState(){return ft.of(this.gl,this._shaderProgram)}setTexture(e,t,r){this.use();let n=this.programState.uniform(e);n&&(this.gl.activeTexture(this.gl.TEXTURE0+r),this.gl.bindTexture(this.gl.TEXTURE_2D,t.glTexture),this.gl.uniform1i(n,r))}setBuffer(e,t){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,e),this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array(t.flat()),this.gl.STATIC_DRAW)}setIndices(e){this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this._buffers.indices);let t=new Uint16Array(e);this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,t,this.gl.STATIC_DRAW)}compileShader(e,t,r,n){let s=e.createShader(t);if(!s)return null;if(e.shaderSource(s,r),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS)){let o=t===e.VERTEX_SHADER?"Vertex":"Fragment",a=e.getShaderInfoLog(s),l=r.split(`
`),h=l.slice(0,15).join(`
`)+(l.length>15?`
...`:"");return console.error(`[Shader Compilation Error] ${o} Shader failed: ${n}`),console.error(`Info Log:
${a}`),console.error(`Source Preview:
${h}`),e.deleteShader(s),null}return s}createProgram(e,t,r){let n=e.createProgram();if(!n)return null;if(this._shaderProgram&&!this.usesSharedProgram&&this.gl.deleteProgram(this._shaderProgram),this.usesSharedProgram=!1,e.attachShader(n,t),e.attachShader(n,r),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))return console.trace("Unable to initialize the shader program:",e.getProgramInfoLog(n)),null;let s=[["CameraBlock",0],["LightsBlock",1],["ShadowsBlock",2]];for(let[o,a]of s){let l=e.getUniformBlockIndex(n,o);l!==e.INVALID_INDEX&&e.uniformBlockBinding(n,l,a)}return n}recompile(){this._initialized=!1,this.initialize()}destroy(){var e;(e=this.vertexArray)===null||e===void 0||e.destroy(),this.sharedBuffers||this.deleteBuffers(),this._shaderProgram&&!this.usesSharedProgram&&this.gl.deleteProgram(this._shaderProgram),this._initialized=!1}deleteBuffers(){this._buffers.position&&this.gl.deleteBuffer(this._buffers.position),this._buffers.normal&&this.gl.deleteBuffer(this._buffers.normal),this._buffers.uv&&this.gl.deleteBuffer(this._buffers.uv),this._buffers.tangent&&this.gl.deleteBuffer(this._buffers.tangent),this._buffers.bitangent&&this.gl.deleteBuffer(this._buffers.bitangent),this._buffers.indices&&this.gl.deleteBuffer(this._buffers.indices),this._buffers.joints&&this.gl.deleteBuffer(this._buffers.joints),this._buffers.weights&&this.gl.deleteBuffer(this._buffers.weights)}toJsonObject(){var e;return{...super.toJsonObject(),uuid:this.uuid,type:this.constructor.name,fragUri:this.fragUri,vertexUri:this.vertexUri,material:(e=this.material)===null||e===void 0?void 0:e.toJsonObject()}}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};Fe.SHADER_FUNCTIONS=os;Fe.sharedPrograms=new WeakMap;var Xu={white:[255,255,255,255],black:[0,0,0,255],normal:[128,128,255,255]},Jo=new WeakMap,Qe=class{static{u(this,"FallbackTextures")}static get(e,t){let r=Jo.get(e);r||Jo.set(e,r={});let n=r[t];return n||(n=r[t]=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(Xu[t])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)),n}};var Hi=class i extends Fe{static{u(this,"UnlitShader")}static instanciate(e,t){return new i(e,t)}constructor(e,t){super(e,t,C.frag.default_unlit,C.vertex.default),this.gl=e,this.material=t,this._className="UnlitShader",this.loading=!1}loadDataIntoShader(){if(!this.material)return;super.loadDataIntoShader(),this.setVec4(M.U_MAT_COLOR,this.material.color.toVec4()),this.setVec2(M.U_UV_SCALE,this.material.uvScale.vector),this.setVec2(M.U_UV_OFFSET,this.material.uvOffset.vector);let e=this.material.mainTex;if(e&&!e.isImageLoaded&&!this.loading&&(this.loading=!0,e.setGL(this.gl),e.load().finally(()=>this.loading=!1)),e?.isImageLoaded)this.setTexture(M.U_MAIN_TEX,e,0);else{let t=this.programState.uniform(M.U_MAIN_TEX);t&&(this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,Qe.get(this.gl,"white")),this.gl.uniform1i(t,0))}}release(){var e;!((e=this.material)===null||e===void 0)&&e.mainTex&&this.material.mainTex.unBind()}};var ae=class i{static{u(this,"Shadows2DState")}static off(){i.on=!1}};ae.on=!1;ae.texture=null;ae.area={x:0,y:0,width:1,height:1};ae.point=new Float32Array(Et);ae.spot=new Float32Array(je);var fs=5;var ge=class i extends Hi{static{u(this,"SpriteShader")}static instanciate(e,t){return new i(e,t)}constructor(e,t){super(e,t),this._className="SpriteShader",this.lit=!1,this.edgeTex=null,this.fragUri=C.frag.sprite,this._serializationIgnoreKeys.push("lit","edgeTex")}loadDataIntoShader(){var e;if(!this.material)return;super.loadDataIntoShader(),this.setInt("u_lit",this.lit?1:0);let t=!((e=this.edgeTex)===null||e===void 0)&&e.isImageLoaded?this.edgeTex:null;this.setInt("u_hasEdge",t?1:0),this.loadShadows2D();let r=this.programState.uniform("u_edgeTex");r&&(this.use(),this.gl.activeTexture(this.gl.TEXTURE1),this.gl.bindTexture(this.gl.TEXTURE_2D,t?t.glTexture:Qe.get(this.gl,"white")),this.gl.uniform1i(r,1))}loadShadows2D(){let e=this.lit&&ae.on&&!!ae.texture;if(this.setInt("u_shadow2DOn",e?1:0),!e)return;let t=this.programState,r=this.gl,n=ae.area,s=t.uniform("u_shadow2D");s&&(r.activeTexture(r.TEXTURE0+fs),r.bindTexture(r.TEXTURE_2D,ae.texture),r.uniform1i(s,fs));let o=t.uniform("u_shadow2DArea");o&&r.uniform4f(o,n.x,n.y,n.width,n.height);let a=t.uniform("u_pointShadow2D");a&&r.uniform1fv(a,ae.point);let l=t.uniform("u_spotShadow2D");l&&r.uniform1fv(l,ae.spot)}};var Qt={sky:14,probe:15};var Wu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP4////fwAJ+wP99djxmgAAAABJRU5ErkJggg==",Yu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNgYGD4DwABBAEAgLvRWwAAAABJRU5ErkJggg==",Ju="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNoaPj/HwAGggL/bOBDIwAAAABJRU5ErkJggg==",qu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP4z/D/PwAG/gL+0yubzgAAAABJRU5ErkJggg==",Ku="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABbElEQVR42u2baw2EMBCEkVAJlYAUJCChEuoACUhBAhIqAQlzvaSXkDueB4XSnUn2F+GxH2XZtrsFgCKyaW+VN+utCzbgV8PouA3n6NjPF+vCpbfGm8NxuXCtMnUAyps5yeklGCbcKxkAKgzZAddpCPdUdwMwFzs+BcLcAUCHYJWKun8D5j/O1ze/9aXRUMcG0CJ9tbEAPMH53RC2Ot/jeerPAtDiuWqPAniy85sgrEX7XFTvBaAT/dUd+UXqPQA65KduKwCDfGXWAKjMhv7Up6CWAFjkLzsHIPe3PzkKpHz7s7FgDMAJAuC+AZSQp3IMoBEIoBkDcAIBuA8ADbnSbwCVYACVlORnNinKdeKzeYJEAELS39m0uIBwEQABEACDIPMA6QDEp8LiJ0Pip8PiF0S4JAYuinJZnBsj4NYYN0e5PQ4WSLBEhkVSYJkcCyVZKgsWS7Ncng0TYMsMm6bYNgc2TrJ1ls3TyLx9/gX+W1e5FJeGaQAAAABJRU5ErkJggg==",ju="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABQUlEQVR42uXSWQqDQBREUZfmzl2aIZCI4tTTG6qq4f03de60rusUePPvwv4wBQ+w/E5ygK/8/82KAyy7ARa1Afb6oRVk0A+tIIt+WAVZ9MMqyKQfUkEm/ZAKsum7V5BN372CjPquFWTUd60gq75bBVn13SrIrO9SQWZ9lwqy65tXkF3fvAIEfdMKEPRNK0DRN6sARd+sAiR9kwqQ9E0qQNMfXgGa/vAKEPWHVoCoP7QCVP1hFaDqD6sAWX9IBcj6QypA1++uAF2/uwIG/a4KGPS7KmDRb66ARb+5Aib9pgqY9JsqYNOvroBNv7oCRv2qChj1qypg1S+ugFW/uAJm/aIKmPWLKmDXf62AXf+1AgX9xwoU9B8rUNG/rUBF/7YCJf3LCpT0LytQ0z9VoKZ/qkBR/1CBov6hAlX9rQJV/a2CD6AXyzoWQ9R4AAAAAElFTkSuQmCC",$u="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAYElEQVR42u3QAQ0AAAwCIPuX1hzfIQLpcxEgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQLuG0bQw7Ko2TvAAAAAAElFTkSuQmCC",le={white:"builtin://white",black:"builtin://black",normal:"builtin://normal",missing:"builtin://missing",spriteSquare:"builtin://sprite-square",spriteCircle:"builtin://sprite-circle",spriteTriangle:"builtin://sprite-triangle"},Qu={[le.white]:Wu,[le.black]:Yu,[le.normal]:Ju,[le.missing]:qu,[le.spriteSquare]:$u,[le.spriteCircle]:Ku,[le.spriteTriangle]:ju},Ct=class{static{u(this,"BuiltinTextureUrls")}static of(e){return Qu[e]}};var Zu=[{key:"mainTex",uniform:M.U_MAIN_TEX,unit:0,builtin:le.white,fallback:"white"},{key:"normalTex",uniform:M.U_NORMAL_TEX,unit:1,builtin:le.normal,fallback:"normal"},{key:"specularTex",uniform:"u_specularMap",unit:3,builtin:le.white,fallback:"white"},{key:"roughnessTex",uniform:"u_roughnessMap",unit:4,builtin:le.white,fallback:"white"},{key:"aoTex",uniform:"u_aoMap",unit:5,builtin:le.white,fallback:"white"},{key:"emissiveTex",uniform:"u_emissiveMap",unit:6,builtin:le.black,fallback:"black"}],Zt=class i extends Fe{static{u(this,"LitShader")}static instanciate(e,t){return new i(e,t)}constructor(e,t){super(e,t,C.frag.default_lit,C.vertex.default),this.gl=e,this.material=t,this._className="LitShader",this.askedDefaults=new Set}loadDataIntoShader(){this.material&&(this.bindMaps(),super.loadDataIntoShader(),this.setVec4(M.U_MAT_COLOR,this.material.color.toVec4()),this.setVec2(M.U_UV_SCALE,this.material.uvScale.vector),this.setVec2(M.U_UV_OFFSET,this.material.uvOffset.vector),this.setFloat(M.U_SPECULAR_STRENGTH,this.material.specularStrength),this.setFloat(M.U_ROUGHNESS,Math.max(this.material.roughness,.01)),this.setFloat(M.U_NORMAL_MAP_STRENGTH,this.material.normalMapStrength),this.setFloat("u_reflection",this.material.reflection),this.setFloat("u_metallic",this.material.metallic),this.setInt("u_skyMap",Qt.sky),this.setInt("u_probeMap",Qt.probe),this.setVec3(M.U_CAMERA_POSITION,$.mainCamera.transform.worldPosition))}bindMaps(){let e=this.gl,t=this.programState;for(let r of Zu){let n=this.mapTexture(r);t.uniform(r.uniform)!==null&&(e.activeTexture(e.TEXTURE0+r.unit),n?.glTexture?e.bindTexture(e.TEXTURE_2D,n.glTexture):n?n.bind():e.bindTexture(e.TEXTURE_2D,Qe.get(e,r.fallback)),this.setInt(r.uniform,r.unit))}e.activeTexture(e.TEXTURE0)}mapTexture(e){let t=this.material[e.key];return t?t.isImageLoaded?t:(t.setGL(this.gl),t.load(),null):(this.askDefault(e),null)}askDefault(e){this.askedDefaults.has(e)||(this.askedDefaults.add(e),Promise.resolve(O.for(this.gl).getTexture(e.builtin)).then(t=>{var r,n,s;(r=(n=this.material)[s=e.key])!==null&&r!==void 0||(n[s]=t)},()=>{}))}release(){super.release(),this.material.mainTex&&this.material.mainTex.unBind(),this.material.normalTex&&this.material.normalTex.unBind(),this.material.specularTex&&this.material.specularTex.unBind(),this.material.roughnessTex&&this.material.roughnessTex.unBind(),this.material.aoTex&&this.material.aoTex.unBind(),this.material.emissiveTex&&this.material.emissiveTex.unBind()}toJsonObject(){var e,t;return{...super.toJsonObject(),mainTex:(e=this.material.mainTex)===null||e===void 0?void 0:e.toJsonObject(),normalTex:(t=this.material.normalTex)===null||t===void 0?void 0:t.toJsonObject()}}static get EXTRA_MAP_DEFAULTS(){return Ze.EXTRA_MAP_DEFAULTS}async fromJson(e){await super.fromJson(e),e.material&&await this.material.fromJson(e.material),await this.material.extraMapsFromJson(e)}destroy(){super.destroy(),this.material.mainTex&&this.material.mainTex.destroy(),this.material.normalTex&&this.material.normalTex.destroy(),this.material.specularTex&&this.material.specularTex.destroy(),this.material.roughnessTex&&this.material.roughnessTex.destroy(),this.material.aoTex&&this.material.aoTex.destroy(),this.material.emissiveTex&&this.material.emissiveTex.destroy()}};var ms=-.1,ed=.09,Yr=u((i,e,t)=>i+(e-i)*t,"mix"),Jr=u(i=>[i(0),i(1),i(2)],"each"),Tr=class{static{u(this,"CloudColoring")}static plain(e,t,r){let n=[.75,.77,.8],s=[.45,.47,.5];return{light:Jr(o=>Yr(Yr(1,t[o],.3),Yr(e[o]*1.5,n[o],.3),r)),shade:Jr(o=>Yr(e[o]*.8,Yr(e[o]*.8,s[o],.3),r))}}static source(e,t,r,n){if(e[1]>ms)return{towards:e,light:t};let s=r?ed*he.step(ms,ms*2,e[1])*he.step(0,.2,r[1]):0;return{towards:r??e,light:Jr(o=>n[o]*s)}}static lit(e,t,r){let n=Math.max(r-.5,0)*2;return{light:Jr(s=>t[s]*.95*(1-.8*n)),shade:Jr(s=>e[s]*.5*(1-.5*n))}}};var Wi=1,qo=new WeakMap,Xi=class i{static{u(this,"SkyNoise")}static texels(){let e=new Uint8Array(131072),t=u((n,s,o)=>i.hash(n%32,s%32,o),"value"),r=0;for(let n=0;n<32;n++)for(let s=0;s<32;s++)for(let o=0;o<32;o++)for(let[a,l]of[[0,0],[1,0],[0,1],[1,1]])e[r++]=Math.floor(t(o+a,s+l,n)*256);return e}static bind(e){var t;e.activeTexture(e.TEXTURE0+1),e.bindTexture(e.TEXTURE_3D,(t=qo.get(e))!==null&&t!==void 0?t:i.create(e)),e.activeTexture(e.TEXTURE0)}static create(e){let t=e.createTexture();qo.set(e,t),e.bindTexture(e.TEXTURE_3D,t),e.texStorage3D(e.TEXTURE_3D,1,e.RGBA8,32,32,32);let r=e.getParameter(e.UNPACK_FLIP_Y_WEBGL),n=e.getParameter(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL);return e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texSubImage3D(e.TEXTURE_3D,0,0,0,0,32,32,32,e.RGBA,e.UNSIGNED_BYTE,i.texels()),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.NEAREST),t}static hash(e,t,r){let n=Math.imul(e+1,2376512323)^Math.imul(t+1,3625334849)^Math.imul(r+1,3407524639);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296}};var er=64,Yi=1,Ko=new WeakMap,Ji=class i{static{u(this,"CloudNoise")}static bind(e){var t;let r=(t=Ko.get(e))!==null&&t!==void 0?t:i.create(e);e.activeTexture(e.TEXTURE0+Yi),e.bindTexture(e.TEXTURE_3D,r),e.activeTexture(e.TEXTURE0)}static create(e){let t=e.createTexture(),r=new $e(e),n=e.createFramebuffer();Ko.set(e,t),e.activeTexture(e.TEXTURE0+Yi),e.bindTexture(e.TEXTURE_3D,t),e.texStorage3D(e.TEXTURE_3D,1,e.RGBA8,er,er,er);for(let o of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_3D,o,e.LINEAR);for(let o of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(e.TEXTURE_3D,o,e.REPEAT);e.bindFramebuffer(e.FRAMEBUFFER,n),e.viewport(0,0,er,er);let s=new fe(e,C.frag.cloud_noise);s.use();for(let o=0;o<er;o++)e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,o),e.uniform1f(s.uniform("u_slice"),(o+.5)/er),s.draw();return s.dispose(),e.deleteFramebuffer(n),r.restore(),t}};var Er=class i{static{u(this,"HdrImage")}static is(e){return e[0]===35&&e[1]===63}static read(e){let{width:t,height:r,at:n}=i.header(e),s=new Uint8Array(t*4),o=new Float32Array(t*r*3),a=n,l=0;for(let h=0;h<r;h++){a=i.row(e,a,s,t);for(let c=0;c<t;c++){let d=s[c*4+3],f=d?2**(d-136):0;for(let m=0;m<3;m++)o[l++]=Math.min(s[c*4+m]*f,64e3)}}return{width:t,height:r,data:o}}static half({width:e,height:t,data:r}){let n=e>>1,s=t>>1,o=new Float32Array(n*s*3),a=e*3;for(let l=0;l<s;l++)for(let h=0;h<n;h++)for(let c=0;c<3;c++){let d=l*2*a+h*6+c;o[(l*n+h)*3+c]=(r[d]+r[d+3]+r[d+a]+r[d+a+3])/4}return{width:n,height:s,data:o}}static header(e){if(!i.is(e))throw new Error("Not a Radiance (.hdr) picture.");let t=0,r=u(()=>{let a=t;for(;t<e.length&&e[t]!==10;)t++;return String.fromCharCode(...e.subarray(a,t++)).trim()},"line");for(let a=r();a;a=r()){if(a.startsWith("FORMAT=")&&a!=="FORMAT=32-bit_rle_rgbe")throw new Error(`Unsupported .hdr format: ${a.slice(7)}`);if(t>=e.length)break}let n=/^-Y (\d+) \+X (\d+)$/.exec(r()),s=Number(n?.[1]),o=Number(n?.[2]);if(!o||!s||o*s>2**28)throw new Error("Unsupported .hdr size or orientation.");return{width:o,height:s,at:t}}static row(e,t,r,n){if(!(n>=8&&n<32768&&e[t]===2&&e[t+1]===2&&e[t+2]<128)){if(t+n*4>e.length)throw new Error("The .hdr file is cut short.");return r.set(e.subarray(t,t+n*4)),t+n*4}t+=4;for(let o=0;o<4;o++)for(let a=0;a<n;){let l=e[t++],h=l>128,c=h?l-128:l;if(!c||a+c>n||t+(h?1:c)>e.length)throw new Error("The .hdr file is cut short or damaged.");for(let d=0;d<c;d++)r[a++*4+o]=e[h?t:t+d];t+=h?1:c}return t}};var qr=4,qi=4096,Ki=class i{static{u(this,"Panorama")}constructor(e){this.gl=e,this.version=0,this.width=0,this.texture=null,this.uri=""}get ready(){return!!this.texture}use(e){if(e!==this.uri){if(this.uri=e,!e)return this.show(null,0);this.load(e).catch(t=>console.error(`The sky's panorama ${e} could not be loaded.`,t))}}bind(){let{gl:e}=this;e.activeTexture(e.TEXTURE0+qr),e.bindTexture(e.TEXTURE_2D,this.texture),e.activeTexture(e.TEXTURE0)}dispose(){this.uri="",this.show(null,0)}async load(e){let t=new Uint8Array(await O.for(this.gl).loadBinary(e)),r=Er.is(t)?i.fit(Er.read(t)):await i.decode(t);this.uri===e&&this.show(this.send(r),r.width),"data"in r||r.close()}show(e,t){this.texture&&this.gl.deleteTexture(this.texture),this.texture=e,this.width=t,this.version++}static fit(e){for(;e.width>qi;)e=Er.half(e);return e}static async decode(e){let t=await createImageBitmap(new Blob([e]),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(t.width<=qi)return t;let r=await createImageBitmap(t,{resizeWidth:qi,resizeHeight:Math.round(t.height*qi/t.width),resizeQuality:"high"});return t.close(),r}send(e){let{gl:t}=this,r=t.createTexture(),n="data"in e,s=!n||!!t.getExtension("EXT_color_buffer_float");t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,r);let o=[t.UNPACK_FLIP_Y_WEBGL,t.UNPACK_PREMULTIPLY_ALPHA_WEBGL].map(a=>[a,t.getParameter(a)]);for(let[a]of o)t.pixelStorei(a,!1);n?t.texImage2D(t.TEXTURE_2D,0,t.R11F_G11F_B10F,e.width,e.height,0,t.RGB,t.FLOAT,e.data):t.texImage2D(t.TEXTURE_2D,0,t.SRGB8_ALPHA8,t.RGBA,t.UNSIGNED_BYTE,e);for(let[a,l]of o)t.pixelStorei(a,l);return s&&t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,s?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null),r}};var ji=qr,td=3,rd=32,id=64,nd=8,sd=1,$i=class i{static{u(this,"CloudDome")}constructor(e){this.gl=e,this.texture=null,this.target=null,this.program=null,this.size=0,this.drawn=[null,null,null],this.shown=[0,0],this.drawing=1,this.now=null,this.done=0,this.hurried=!1,this.turn=0,this.frame=-1}get ready(){return!!this.drawn[this.shown[1]]}step(e,t,r){var n;if(r===this.frame)return;this.frame=r,t!==this.size&&this.create(t);let s=(n=this.now)!==null&&n!==void 0?n:this.drawn[this.shown[1]];s&&i.changed(s,e)&&(this.hurried=!0),this.now||this.begin(e);let o=this.hurried||!this.ready?nd:t>1024?id:rd,a=Math.round(this.done*t);this.done=Math.min(this.done+1/o,1),this.draw(this.now,a,Math.round(this.done*t)-a),this.done>=1&&this.finish(e)}view(e){let[t,r]=this.shown;return{moved:[t,r].flatMap(s=>{let o=this.drawn[s].move;return[e[0]-o[0],e[1]-o[1]]}),shown:[t,r,t===r?1:this.done]}}bind(){let{gl:e}=this;e.activeTexture(e.TEXTURE0+ji),e.bindTexture(e.TEXTURE_2D_ARRAY,this.texture),e.activeTexture(e.TEXTURE0)}dispose(){var e;this.texture&&this.gl.deleteTexture(this.texture),this.target&&this.gl.deleteFramebuffer(this.target),(e=this.program)===null||e===void 0||e.dispose(),this.texture=this.target=this.program=null,this.size=0,this.drawn=[null,null,null],this.now=null}static changed(e,t){return e.height!==t.height||e.shape.some((r,n)=>r!==t.shape[n])||Math.hypot(e.move[0]-t.move[0],e.move[1]-t.move[1])>sd||e.sun[0]*t.sun[0]+e.sun[1]*t.sun[1]+e.sun[2]*t.sun[2]<.999}begin(e){let{shape:t,move:r,height:n,size:s,sun:o}=e;this.now={shape:[...t],move:[...r],height:n,size:s,sun:[o[0],o[1],o[2]]},this.done=0,this.turn=(this.turn+1)%8}finish(e){let t=this.now,r=this.ready?this.shown[1]:this.drawing;this.drawn[this.drawing]=t,this.shown=[r,this.drawing],this.drawing=[0,1,2].find(n=>!this.shown.includes(n)),this.hurried=[r,this.shown[1]].some(n=>i.changed(this.drawn[n],e)),this.begin(e)}create(e){let{gl:t}=this;this.texture&&t.deleteTexture(this.texture),this.size=e,this.drawn=[null,null,null],this.now=null,this.done=0,this.texture=t.createTexture(),this.bind(),t.activeTexture(t.TEXTURE0+ji),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,e,e,td);for(let r of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D_ARRAY,r,t.LINEAR);for(let r of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D_ARRAY,r,t.CLAMP_TO_EDGE);t.activeTexture(t.TEXTURE0)}draw(e,t,r){var n,s;if(r<=0)return;let{gl:o,size:a}=this;Ji.bind(o),Mt.bind(o);let l=new $e(o),h=(n=this.program)!==null&&n!==void 0?n:this.program=new fe(o,C.frag.cloud_volume);o.bindFramebuffer(o.FRAMEBUFFER,(s=this.target)!==null&&s!==void 0?s:this.target=o.createFramebuffer()),o.framebufferTextureLayer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,this.texture,0,this.drawing),o.viewport(0,0,a,a),o.enable(o.SCISSOR_TEST),o.scissor(0,t,a,r),h.use(),o.uniform1i(h.uniform("u_cloudMap"),jt),o.uniform1i(h.uniform("u_cloudNoise"),Yi),o.uniform4fv(h.uniform("u_cloudShape"),e.shape),o.uniform4fv(h.uniform("u_cloudMove"),e.move),o.uniform3f(h.uniform("u_cloudSun"),e.sun[0],e.sun[1],e.sun[2]),o.uniform1f(h.uniform("u_cloudHeight"),e.height),o.uniform1f(h.uniform("u_cloudSize"),e.size),o.uniform1f(h.uniform("u_turn"),this.turn),h.draw(),l.restore()}};var Lt=class i{static{u(this,"SunPath")}static sun(e,t){let r=(e/24-.25)*Math.PI*2,n=Math.sin(r),s=Math.acos(t);return x.fromValues(Math.cos(r),n*Math.cos(s),-n*Math.sin(s))}static moon(e,t,r){return i.sun(e-12-r*24,t)}static moonLight(e,t){return x.scaleAndAdd(x.create(),t,e,-2*x.dot(t,e))}static moonLit(e,t){return(1-x.dot(e,t))/2}};var od=x.normalize(x.create(),[.1961,.8825,.0981]),ad=8,ld=10,ps=[26.249,1.206,21.662],hd=14,jo=.05,Le=class{static{u(this,"SkyMotion")}static starRotation(e,t){return Ae.fromQuat(Ae.create(),L.setAxisAngle(L.create(),od,-e*t))}static starFade(e){return he.step(0,-.15,e)}static sunGlow(e){return he.step(-.25,0,e)}static cloudOffset(e,t,r,n){let s=r*Math.PI/180,o=e*t,a=o*Math.SQRT2,l=n-ld;return x.fromValues(ps[0]+l*1.37-a*Math.cos(s),ps[1]+l*.73+o,ps[2]+l*1.91-a*Math.sin(s))}static cloudShape(e,t,r,n,s){let o=Math.max((.15+.85*t)*(1-r),0);return[e/jo/hd,o,n*(1+t),Math.min(.35+.05*s,.8)]}static cloudSize(e){return Math.min(Math.max(jo/Math.max(e,.001),.15),1.5)}static cloudDrift(e,t,r,n){let s=r*Math.PI/180,o=e*t;return[n*7.31-o*Math.cos(s),n*3.77-o*Math.sin(s),n*.37+o*.012,n*.61-o*.007]}static cloudOctaves(e){return Math.min(3+Math.max(0,Math.round(e)),ad)}static moonLight(e,t){let r=t*Math.PI*2,n=x.normalize(x.create(),x.cross(x.create(),[0,1,1e-4],e)),s=x.scale(x.create(),e,Math.cos(r));return x.normalize(s,x.scaleAndAdd(s,s,n,Math.sin(r)))}};var ce=class i extends Fe{static{u(this,"SkyboxShader")}constructor(){super(...arguments),this._className="SkyboxShader",this.withoutSunDisc=!1,this._time=0,this._atmosphere=new ki,this._atmosphereTexture=null,this._panorama=null,this._cloudShadow=null,this._cloudDome=null,this._followsSunBehaviour=!1,this.sun={useSun:!1,sunDirection:new ve(0,.3,-10),sunColor:new y(1,1,1,1),sunSize:.999,sunFalloff:.01,size:2,rays:0},this.moon={useMoon:!1,moonDirection:new ve(0,-1,0),moonColor:new y(.85,.9,.95,1),moonSize:.998,moonFalloff:.002,moonPhase:0,moonEarthshine:.02,moonTerminatorSoftness:.5,moonEnableRotation:1,moonRotationSpeed:.05,litBySun:!1,size:3},this.clouds={useClouds:!1,cloudSpeed:.01,windDirection:225,cloudRepetition:1,thickness:1,volumetric:!1,height:1.6,cirrus:.4,shadows:.8,cloudTiling:.05,cloudSeed:10,cloudSparsity:.01,wheatherCondition:.4},this.stars={useStars:!1,starIntensity:3,starScale:200,starSparsity:34,starSpeed:4e-4,twinkle:.6,milkyWay:1}}static instanciate(e,t){return new i(e,t)}get time(){return this._time}set time(e){this._time=e}get followsSunBehaviour(){return this._followsSunBehaviour}set followsSunBehaviour(e){this._followsSunBehaviour=e}placeSun(e){this.sun.sunDirection.set(e[0],e[1],e[2]),this.updateAtmosphere(e[1]);let{color:t,strength:r}=this._atmosphere.sunlight(e[1]),n=this.horizon;return this.sun.sunColor=new y(t[0],t[1],t[2],r),{color:this.sun.sunColor.clone(),horizon:new y(n[0],n[1],n[2],1)}}updateAtmosphere(e){let{groundColor:t,turbidity:r,airDensity:n,altitude:s}=this.material;this._atmosphere.update(e,{turbidity:r.value,density:n.value,altitude:s.value,ground:[t.r,t.g,t.b]})}get horizon(){let{material:e}=this;if(!e.atmosphere)return[e.horizonColor.r,e.horizonColor.g,e.horizonColor.b];let[t,r,n]=this._atmosphere.horizon,{airColor:s,nightColor:o}=e,a=e.skyBrightness.value;return[t*s.r*a+o.r*1.6,r*s.g*a+o.g*1.6,n*s.b*a+o.b*1.6]}initialize(){return this.fragUri=C.frag.skybox,this.vertexUri=C.vertex.skybox,this.shareProgram=!0,this.defines=this.features,super.initialize()}get features(){let{sun:e,moon:t,clouds:r,stars:n,material:s}=this;return[["ATMOSPHERE",s?.atmosphere],["PANORAMA",this.showsPanorama],["SUN",e.useSun],["MOON",t.useMoon],["CLOUDS",r.useClouds],["CLOUD_VOLUME",this.showsVolume],["STARS",n.useStars]].filter(([,a])=>a).map(([a])=>a)}get hasVolume(){var e;let{clouds:t}=this;return!!(!((e=this.material)===null||e===void 0)&&e.atmosphere)&&t.useClouds&&t.volumetric&&j.clouds>Te.Flat}get showsVolume(){var e;return this.hasVolume&&!!(!((e=this._cloudDome)===null||e===void 0)&&e.ready)}get showsPanorama(){var e,t;return!(!((e=this.material)===null||e===void 0)&&e.atmosphere)&&!!(!((t=this._panorama)===null||t===void 0)&&t.ready)}get panoramaVersion(){var e,t;return(t=(e=this._panorama)===null||e===void 0?void 0:e.version)!==null&&t!==void 0?t:0}loadPanorama(){let{panorama:e,panoramaRotation:t,panoramaExposure:r}=this.material,n=this._panorama;n.use(e),n.ready&&(n.bind(),this.setInt(M.U_PANORAMA,qr),this.setVec4(M.U_PANORAMA_LOOK,[t.value/360,r.value,n.width,this.withoutSunDisc?20:64e3]))}use(){this._shaderProgram&&this.gl.useProgram(this._shaderProgram)}async loadDataIntoShader(){var e;if(!this.material)return;this.material.panorama&&((e=this._panorama)!==null&&e!==void 0||(this._panorama=new Ki(this.gl))),this._initialized&&this.features.join()!==this.defines.join()&&this.recompile(),this.use(),this.material.mainTex&&(this.material.mainTex.isImageLoaded?(this.setTexture(M.U_MAIN_TEX,this.material.mainTex,0),this.material.mainTex.bind()):(this.material.mainTex.setGL(this.gl),await this.material.mainTex.load())),super.loadDataIntoShader(),this.setInt(M.U_SKY_NOISE,1),Xi.bind(this.gl),this.setVec4(M.U_SKY_COLOR,this.material.skyColor.toVec4()),this.setVec4(M.U_GROUND_COLOR,this.material.groundColor.toVec4()),this.setFloat(M.U_EXPONENT,this.material.exponent);let t=x.normalize(x.create(),this.sun.sunDirection.vector);this.material.atmosphere&&this.loadAtmosphere(t[1]),this._panorama&&this.loadPanorama(),this.setVec4(M.U_HORIZON_COLOR,[...this.horizon,1]),this.loadSun(t),this.loadMoon(t),this.loadClouds(t),this.loadStars(t[1]),this.release()}bindFogSky(){var e;if(!(!((e=this.material)===null||e===void 0)&&e.atmosphere))return null;let t=x.normalize(x.create(),this.sun.sunDirection.vector);this.updateAtmosphere(t[1]);for(let r of Object.values($t))this.atmosphereTexture.bind(this._atmosphere,r);return{sun:t,...this.air}}drawCloudShadow(e){var t,r,n;let s=(t=this._atmosphereTexture)===null||t===void 0?void 0:t.layers,{clouds:o}=this;if(!(!((r=this.material)===null||r===void 0)&&r.atmosphere)||!o.useClouds||!s)return null;let a=x.normalize(x.create(),this.sun.sunDirection.vector);return((n=this._cloudShadow)!==null&&n!==void 0?n:this._cloudShadow=new Gi(this.gl)).update(s,e,a,o.shadows,this.cloudShape,this.cloudDrift)}drawCloudVolume(e,t){var r,n;if(!this.hasVolume){(r=this._cloudDome)===null||r===void 0||r.dispose(),this._cloudDome=null;return}let s=x.normalize(x.create(),this.sun.sunDirection.vector),o=Le.cloudSize(this.clouds.cloudTiling);((n=this._cloudDome)!==null&&n!==void 0?n:this._cloudDome=new $i(this.gl)).step({shape:this.cloudShape,move:this.cloudPlace(e),height:Math.max(this.clouds.height,.2)*o,size:o,sun:this.cloudSource(s).towards},j.clouds===Te.Fine?2048:1024,t)}get sunRays(){var e;let{sun:t}=this;if(!(!((e=this.material)===null||e===void 0)&&e.atmosphere)||!t.useSun||t.rays<=0)return null;let r=x.normalize(x.create(),t.sunDirection.vector);return{towards:r,light:this._atmosphere.cloudLight(r[1]),strength:t.rays}}cloudPlace(e){let[t,r,...n]=this.cloudDrift;return[t+e[0]/1e3,r+e[2]/1e3,...n]}cloudSource(e){let{moon:t}=this,{r,g:n,b:s}=t.moonColor,o=t.useMoon?x.normalize(x.create(),t.moonDirection.vector):null,a=o&&t.litBySun?Lt.moonLit(o,e):.5+.5*Math.cos(t.moonPhase*Math.PI*2);return Tr.source(e,this._atmosphere.cloudLight(e[1]),o,[r*a,n*a,s*a])}get cloudShape(){let{clouds:e}=this;return Le.cloudShape(e.cloudTiling,e.wheatherCondition,e.cloudSparsity,e.thickness,e.cloudRepetition)}get cloudDrift(){let{clouds:e}=this;return Le.cloudDrift(this._time,e.cloudSpeed,e.windDirection,e.cloudSeed)}get atmosphereTexture(){var e;return(e=this._atmosphereTexture)!==null&&e!==void 0?e:this._atmosphereTexture=new Bi(this.gl)}get air(){let{airColor:e,nightColor:t,skyBrightness:r}=this.material,n=r.value;return{tint:[e.r*n,e.g*n,e.b*n],night:[t.r,t.g,t.b]}}loadAtmosphere(e){let{tint:t,night:r}=this.air;this.updateAtmosphere(e),this.atmosphereTexture.bind(this._atmosphere),this.setInt(M.U_ATMOSPHERE,cs),this.setVec3(M.U_AIR_TINT,t),this.setVec3(M.U_NIGHT_COLOR,r)}loadSun(e){let{sun:t}=this,r=t.sunColor;this.setVec4(M.U_SUN_TINT,this.material.atmosphere?[r.r,r.g,r.b,r.a]:[1,1,1,1]),this.setFloat(M.U_SUN_RADIUS,t.size*Math.PI/360),this.setVec3(M.U_SUN_DIRECTION,e),this.setVec4(M.U_SUN_COLOR,t.sunColor.toVec4()),this.setFloat(M.U_SUN_SIZE,t.sunSize),this.setFloat(M.U_SUN_FALLOFF,t.sunFalloff),this.setFloat(M.U_SUN_GLOW,Le.sunGlow(e[1])),this.setInt(M.U_USE_SUN,this.withoutSunDisc?2:1)}loadLitMoon(e,t){let{moon:r}=this,{r:n,g:s,b:o}=r.moonColor,{color:a,strength:l}=this._atmosphere.sunlight(e[1]),h=Math.cos(r.size*Math.PI/360),c=l*(.35+.85*Le.starFade(t[1]));this.setVec4(M.U_MOON_COLOR,[n*a[0]*c,s*a[1]*c,o*a[2]*c,1]),this.setFloat(M.U_MOON_SIZE,h),this.setFloat(M.U_MOON_FALLOFF,(1-h)*.06),this.setVec3(M.U_MOON_LIGHT,r.litBySun?Lt.moonLight(e,t):Le.moonLight(e,r.moonPhase))}loadMoon(e){let{moon:t}=this,r=x.normalize(x.create(),t.moonDirection.vector),n=t.moonEnableRotation?this._time*t.moonRotationSpeed:0;this.setVec3(M.U_MOON_DIRECTION,r);let s=this._followsSunBehaviour?y.lerp(t.moonColor,this.sun.sunColor,.4):t.moonColor;this.setVec4(M.U_MOON_COLOR,s.toVec4()),this.setFloat(M.U_MOON_SIZE,t.moonSize),this.setFloat(M.U_MOON_FALLOFF,t.moonFalloff),this.setFloat(M.U_MOON_PHASE,t.moonPhase),this.setVec3(M.U_MOON_LIGHT,Le.moonLight(r,t.moonPhase)),this.setVec2(M.U_MOON_SPIN,[Math.sin(n),Math.cos(n)]),this.setFloat(M.U_MOON_EARTHSHINE,t.moonEarthshine),this.setFloat(M.U_MOON_TERMINATOR_SOFTNESS,t.moonTerminatorSoftness),this.material.atmosphere&&this.loadLitMoon(r,e)}loadClouds(e){let{clouds:t}=this,{r,g:n,b:s}=this.sun.sunColor,o=t.wheatherCondition;if(this.material.atmosphere)return this.loadCloudLayers(e);let a=Tr.plain(this.horizon,[r,n,s],o);this.setVec3(M.U_CLOUD_LIGHT,a.light),this.setVec3(M.U_CLOUD_SHADE,a.shade),this.setVec3(M.U_CLOUD_OFFSET,Le.cloudOffset(this._time,t.cloudSpeed,t.windDirection,t.cloudSeed)),this.setInt(M.U_CLOUD_OCTAVES,Le.cloudOctaves(t.cloudRepetition)),this.setFloat(M.U_CLOUD_TILING,t.cloudTiling),this.setFloat(M.U_WHEATHER_CONDITION,t.wheatherCondition),this.setFloat(M.U_CLOUD_SPARSITY,t.cloudSparsity)}loadCloudLayers(e){var t,r;let{clouds:n}=this,s=n.wheatherCondition,o=this.cloudSource(e),{light:a,shade:l}=Tr.lit(this.horizon,o.light,s);this.setVec3(M.U_CLOUD_SUN,o.towards),Mt.bind(this.gl),this.setInt(M.U_CLOUD_MAP,jt),this.setVec3(M.U_CLOUD_LIGHT,a),this.setVec3(M.U_CLOUD_SHADE,l),this.setVec4(M.U_CLOUD_SHAPE,this.cloudShape);let h=this.cloudPlace((r=(t=$.mainCamera)===null||t===void 0?void 0:t.transform.worldPosition)!==null&&r!==void 0?r:[0,0,0]);if(this.setVec4(M.U_CLOUD_MOVE,h),this.setFloat(M.U_CIRRUS,n.cirrus),this.defines.includes("CLOUD_VOLUME"))return this.loadCloudDome(h);this.setInt(M.U_CLOUD_STEPS,this.withoutSunDisc?1:4)}loadCloudDome(e){let t=this._cloudDome;if(!t?.ready)return;let{moved:r,shown:n}=t.view(e);t.bind(),this.setInt(M.U_CLOUD_DOME,ji),this.setVec4(M.U_CLOUD_DOME_MOVED,r),this.setVec3(M.U_CLOUD_DOME_SHOWN,n)}loadStars(e){let{stars:t}=this;this.setFloat(M.U_STAR_FADE,Le.starFade(e)),this.setMat3(M.U_STAR_ROTATION,Le.starRotation(this._time,t.starSpeed)),this.setFloat(M.U_STAR_INTENSITY,t.starIntensity),this.setFloat(M.U_STAR_SCALE,t.starScale),this.setFloat(M.U_STAR_SPARSITY,t.starSparsity),this.setFloat(M.U_STAR_TIME,this._time%1e3),this.setVec2(M.U_STAR_LOOK,[t.twinkle,t.milkyWay])}setTexture(e,t,r){let n=this.programState.uniform(e);n&&(this.gl.activeTexture(this.gl.TEXTURE0+r),t.bind(),this.gl.uniform1i(n,r))}destroy(){var e,t,r,n;(e=this._atmosphereTexture)===null||e===void 0||e.dispose(),(t=this._panorama)===null||t===void 0||t.dispose(),(r=this._cloudShadow)===null||r===void 0||r.dispose(),(n=this._cloudDome)===null||n===void 0||n.dispose(),super.destroy()}release(){var e;(e=this.material.mainTex)===null||e===void 0||e.unBind()}};var Dt;(function(i){i[i.Load=0]="Load",i[i.Frames=1]="Frames",i[i.Script=2]="Script"})(Dt||(Dt={}));var $o=["intensity","ambient","blend","range","everyFrames"],br=class i extends ee{static{u(this,"ReflectionProbe")}static instanciate(){return new i}constructor(){super(),this._className="ReflectionProbe",this.intensity=new Y(1,0,4,.05),this.ambient=new Y(0,0,1,.05),this.blend=new Y(1,0,20,.1),this.range=new Y(200,1,2e3,1),this.updateMode=Dt.Load,this.everyFrames=new Y(60,1,3600,1),this.resolution=128,this.cube=null,this.eye=x.create(),this.requested=!1,this._serializationIgnoreKeys.push("cube","eye","requested")}capture(){this.requested=!0}worldToBox(e){return S.invert(e,this.parent.transform.modelMatrix)}size(e){return S.getScaling(e,this.parent.transform.modelMatrix)}contains(e){let t=this.worldToBox(cd);return!!t&&i.inBox(e,t)}static inBox(e,t,r=dd){let n=x.transformMat4(ud,e,t);return Math.abs(n[0])<=.5+r[0]&&Math.abs(n[1])<=.5+r[1]&&Math.abs(n[2])<=.5+r[2]}destroy(){var e;(e=this.cube)===null||e===void 0||e.dispose(),this.cube=null,super.destroy()}toJsonObject(){let e={...super.toJsonObject(),updateMode:this.updateMode,resolution:this.resolution};for(let t of $o)e[t]=this[t].value;return e}fromJson(e){var t,r,n;super.fromJson(e),this.updateMode=(t=e.updateMode)!==null&&t!==void 0?t:this.updateMode,this.resolution=(r=e.resolution)!==null&&r!==void 0?r:this.resolution;for(let s of $o)this[s].value=(n=e[s])!==null&&n!==void 0?n:this[s].value}},cd=S.create(),ud=x.create(),dd=[0,0,0];var Pt=class i{static{u(this,"ActiveProbes")}static use(e){i.list=[];for(let t of e){let r=t.cube?t.worldToBox(S.create()):null;if(!r)continue;let n=t.size(x.create()),s=t.blend.value;i.list.push({probe:t,toBox:r,margin:[s/n[0],s/n[1],s/n[2]],volume:n[0]*n[1]*n[2]})}i.list.sort((t,r)=>t.volume-r.volume)}static get any(){return i.list.length>0}static at(e){var t,r;return(r=(t=i.find(e))===null||t===void 0?void 0:t.probe)!==null&&r!==void 0?r:null}static bind(e,t,r){if(!t.programState.uniform("u_probeOn"))return;let n=r?i.find(r):null;if(t.setInt("u_probeOn",n?1:0),!n)return;let{probe:s,toBox:o,margin:a}=n;t.setMat4("u_probeBox",o),t.setVec3("u_probeEye",s.eye),t.setVec3("u_probeBlend",a),t.setVec2("u_probeLevel",[s.intensity.value,s.ambient.value]),e.activeTexture(e.TEXTURE0+Qt.probe),e.bindTexture(e.TEXTURE_CUBE_MAP,s.cube.texture),e.activeTexture(e.TEXTURE0)}static find(e){var t;return(t=i.list.find(({toBox:r,margin:n})=>br.inBox(e,r,n)))!==null&&t!==void 0?t:null}};Pt.list=[];var et=class{static{u(this,"ModelPartUri")}static parse(e){let t=e.indexOf("#");if(t<0)return null;let r=/^(mesh|skin|anim|image)\/(\d+)$/.exec(e.slice(t+1));return r?{modelUri:e.slice(0,t),kind:r[1],index:Number(r[2])}:null}static of(e,t,r){return`${e}#${t}/${r}`}};var Qo=G.sphere(),_e=class i extends W{static{u(this,"MeshRendererBehaviour")}static instanciate(e){return new i(e)}get fog(){return this.parent.scene.sceneFog}constructor(e){super(e),this._gl=e,this._className="MeshRendererBehaviour",this.receiveShadows=!0,this.meshUri="",this._meshLoading=null,this.drawPrimitiveType=xt.TRIANGLES,this._serializationIgnoreKeys.push("_meshLoading")}get serializesMesh(){return!this.meshUri}whenMeshLoaded(){var e;return(e=this._meshLoading)!==null&&e!==void 0?e:Promise.resolve()}draw(){var e,t,r;if(!(!((e=this.mesh)===null||e===void 0)&&e.meshData)||!(!((t=this.shader)===null||t===void 0)&&t._shaderProgram))return;if(this.shader.use(),this.shader instanceof Zt){this.shader.setInt("u_receiveShadows",this.receiveShadows?1:0),this.shader.setInt("u_shadowAtlasMap",vs);let s=yr.of(this.fog);this.shader.setVec4("u_cloudShadow",(r=s?.place)!==null&&r!==void 0?r:[0,0,0,0]),s&&this.shader.setVec3("u_cloudShadowSun",s.sun),Pt.bind(this._gl,this.shader,Pt.any?this.reflectionPoint():null)}this.getWorldMatrixLocations();let n=$.mainCamera.viewMatrix;if(this.shader.setMat4(M.U_VIEW_MATRIX,n),this.shader.setInt(M.U_FOG_ENABLED,this.fog.enabled?1:0),this.shader.setInt("u_fogSky",this.readsScene?$t.sceneReaders:$t.common),this.fog.enabled){let s=Rt.of(this.fog);this.shader.setVec4("u_fogSun",s?[s.sun[0],s.sun[1],s.sun[2],1]:[0,1,0,0]),s&&(this.shader.setVec3("u_fogAirTint",s.tint),this.shader.setVec3("u_fogNight",s.night)),this.shader.setVec3(M.U_FOG_COLOR,this.fog.color.toVec3()),this.shader.setFloat(M.U_FOG_DENSITY,this.fog.density),this.shader.setFloat(M.U_FOG_DISTANCE,this.fog.distance),this.shader.setInt(M.U_FOG_TYPE,this.fog.fogType),this.shader.setFloat(M.U_FOG_HEIGHT_FALLOFF,this.fog.heightFalloff),this.shader.setFloat(M.U_FOG_BASE_HEIGHT,this.fog.baseHeight)}this.setShaderVariables(),super.draw()}reflectionPoint(){return this.worldBounds(Qo)?Qo.center:this.transform.worldPosition}get reflectsSky(){var e;return this.shader instanceof Zt&&((e=this.shader.material)===null||e===void 0?void 0:e.reflection)>0}initializeShader(){var e;super.initializeShader(),this.shader&&(!((e=this.mesh.meshData)===null||e===void 0)&&e.sharesBuffers||(this.shader.buffers.normal=this._gl.createBuffer(),this.shader.buffers.tangent=this._gl.createBuffer(),this.shader.buffers.bitangent=this._gl.createBuffer()),this.mesh.meshData?this.shader.initBuffers(this._gl,this.mesh.meshData):this.meshUri&&(this._meshLoading=this.loadMesh().catch(t=>console.error(`MeshRenderer: cannot load ${this.meshUri}`,t))))}async useMeshUri(e){var t;this.meshUri=e,(t=this.mesh)!==null&&t!==void 0||(this.mesh=new Se),this._meshLoading=this.loadMesh(),await this._meshLoading}async loadMesh(){let e=et.parse(this.meshUri);if(!e||e.kind!=="mesh")throw new Error(`meshUri "${this.meshUri}" is not <model>#mesh/<n>`);let r=(await O.for(this._gl).getModel(e.modelUri)).meshes[e.index];if(!r)throw new Error(`${this.meshUri}: the model has no mesh ${e.index}`);this.mesh.meshData=r,this.shader&&this._initialized&&this.shader.initBuffers(this._gl,r)}toJsonObject(){let e=super.toJsonObject();return this.meshUri?{...e,meshUri:this.meshUri}:e}fromJson(e){var t;super.fromJson(e),this.meshUri=(t=e.meshUri)!==null&&t!==void 0?t:""}getWorldMatrixLocations(){var e;if(!(!((e=this.shader)===null||e===void 0)&&e._shaderProgram))return;let t=this.shader.programState;this._worldMatrixUniformLocation=t.uniform(M.U_WORLD_MATRIX),this._worldInverseTransposeMatrixUniformLocation=t.uniform(M.U_WORLD_INVERSE_TRANSPOSE_MATRIX)}};_e.inspector={namespace:"renderer",fields:{receiveShadows:{header:"Shadows and reflections",order:1,label:"Receives shadows"},meshUri:{header:"Files",readOnly:!0,label:"Mesh",tooltip:"The model file the mesh comes from"}}};var Kr=class extends _e{static{u(this,"InstancedMeshRendererBehaviour")}constructor(e){super(e),this._className="InstancedMeshRendererBehaviour",this.wind=null,this.tipShade=0,this.tipColor=null,this.prop=!1,this.alphaCutoff=0,this.propNormalMap=!1,this.impostor=!1,this.roundLight=null,this.fade=null,this.drawCount=null,this.data=new Float32Array(0),this.total=0,this.buffer=null,this.uploaded=-1,this.version=0,this.localBounds=G.sphere(),this.hasBounds=!1,this._serializationIgnoreKeys.push("data","buffer","uploaded","localBounds")}setInstances(e,t=Math.floor(e.length/qt),r){var n;if(this.data=e,this.total=Math.min(t,Math.floor(e.length/qt)),this.version++,r){x.copy(this.localBounds.center,r.center),this.localBounds.radius=r.radius,this.hasBounds=this.total>0;return}let s=G.localSphere((n=this.mesh)===null||n===void 0?void 0:n.meshData);this.hasBounds=!!s&&mt.bounds(this.localBounds,e,this.total,s)}get instanceTotal(){return this.total}get instancesDrawn(){var e;return Math.max(0,Math.min((e=this.drawCount)!==null&&e!==void 0?e:this.total,this.total))}get isEmpty(){return this.instancesDrawn===0}instancesWithin(e){return this.instancesDrawn}get deformationVersion(){return this.version}get instancing(){let e=this.upload();return e?{buffer:e,count:this.instancesDrawn}:null}get alphaCut(){var e,t,r;if(this.alphaCutoff<=0)return null;let n=(r=(t=(e=this.shader)===null||e===void 0?void 0:e.material)===null||t===void 0?void 0:t.mainTex)===null||r===void 0?void 0:r.glTexture;return n?{texture:n,cutoff:this.alphaCutoff}:null}get alphaCutoutDraw(){return this.alphaCutoff>0}worldBounds(e){var t,r;return!this.hasBounds||!this.parent?!1:(G.transformSphere(e,this.localBounds,this.parent.transform.modelMatrix),e.radius+=(r=(t=this.shader)===null||t===void 0?void 0:t.boundsMargin)!==null&&r!==void 0?r:0,!0)}initializeShader(){if(this.shader){let e=u(t=>{this.shader.defines.includes(t)||this.shader.defines.push(t)},"add");e("INSTANCED"),this.wind&&e("WIND"),this.tipShade>0&&e("GRASS"),this.prop&&e("PROP"),this.prop&&this.propNormalMap&&e("PROP_NORMAL"),this.alphaCutoff>0&&e("ALPHA_CUT"),this.impostor&&e("IMPOSTOR"),this.fade&&e("FADE"),this.roundLight&&e("ROUND_LIGHT")}super.initializeShader()}issueDraw(){var e;let t=this.shader,r=this.instancesDrawn,n=this.upload(),s=t?._shaderProgram;!t||!r||!n||!s||(this.wind&&t.setVec4("u_wind",this.wind),this.alphaCutoff>0&&t.setFloat("u_alphaCutoff",this.alphaCutoff),this.roundLight&&t.setVec3("u_round",[this.roundLight.center,this.roundLight.radius,this.roundLight.height]),this.fade&&t.setVec3("u_fade",[this.fade.start,this.fade.end,this.fade.into?1:0]),this.tipShade>0&&(t.setFloat("u_tipShade",this.tipShade),t.setVec4("u_tipColor",(e=this.tipColor)!==null&&e!==void 0?e:[0,0,0,0])),this._gl.drawElementsInstanced(this.drawPrimitiveType,this.indexCount,t.indexType,0,r))}destroy(){this.buffer&&this._gl.deleteBuffer(this.buffer),this.buffer=null,super.destroy()}upload(){if(!this.total)return null;let e=this._gl;return this.buffer||(this.buffer=e.createBuffer()),this.uploaded!==this.version&&(e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.bufferData(e.ARRAY_BUFFER,this.data.subarray(0,this.total*qt),e.DYNAMIC_DRAW),this.uploaded=this.version),this.buffer}};Kr.inspector={namespace:"renderer",fields:{tipShade:{header:"Instances",range:{min:0,max:1,step:.01},unit:"%",label:"Darker foot",tooltip:"How much darker the foot of each instance is than its top"},alphaCutoff:{header:"Instances",range:{min:0,max:1,step:.01},unit:"%",readOnly:!0,label:"Alpha cutoff",tooltip:"Texels with less alpha are not drawn: set before it starts"},prop:{header:"Instances",readOnly:!0,label:"Baked prop"},propNormalMap:{header:"Instances",readOnly:!0,label:"Prop relief"},impostor:{header:"Instances",readOnly:!0,label:"Impostor"},drawCount:{header:"Instances",min:0,label:"Instances drawn"},total:{hidden:!0},version:{hidden:!0},hasBounds:{hidden:!0}}};var Zo=class i extends _e{static{u(this,"SkinnedMeshRendererBehaviour")}static instanciate(e){return new i(e)}constructor(e){super(e),this._className="SkinnedMeshRendererBehaviour",this.skinUri="",this.boneIds=[],this.bones=[],this.inverseBindMatrices=[],this._jointTexture=null,this.jointData=new Float32Array(0),this.loaded=!1,this.loading=null,this.scratch=S.create(),this.meshInverse=S.create(),this.jointReach=new Float32Array(0),this._deformationVersion=0,this._serializationIgnoreKeys.push("bones","inverseBindMatrices","_jointTexture","jointData","loaded","loading","scratch","meshInverse","jointReach","_deformationVersion")}get jointTexture(){return this.loaded?this._jointTexture:null}get serializesMesh(){return!1}whenLoaded(){var e;return(e=this.loading)!==null&&e!==void 0?e:Promise.resolve()}initializeShader(){this.shader&&(this.shader.defines.includes("SKINNED")||this.shader.defines.push("SKINNED"),this.shader.initialize(),this.loading=this.load().catch(e=>console.error(`SkinnedMeshRenderer: cannot load ${this.meshUri}`,e)))}async load(){var e;let t=et.parse(this.meshUri);if(!t||t.kind!=="mesh")throw new Error(`meshUri "${this.meshUri}" is not <model>#mesh/<n>`);let r=await O.for(this._gl).getModel(t.modelUri),n=r.meshes[t.index];if(!n)throw new Error(`${this.meshUri}: the model has no mesh ${t.index}`);let s=et.parse(this.skinUri),o=s?.kind==="skin"?r.skins[s.index]:void 0;this.inverseBindMatrices=(e=o?.inverseBindMatrices)!==null&&e!==void 0?e:[],this.mesh.meshData=n,this.shader.initBuffers(this._gl,n),this.createJointTexture(Math.max(1,this.inverseBindMatrices.length)),this.jointReach=i.jointReach(n,this.inverseBindMatrices),this.loaded=!0,this._deformationVersion++}static jointReach(e,t){let r=new Float32Array(t.length).fill(-1),n=t.map(l=>{var h;return S.getTranslation(x.create(),(h=S.invert(S.create(),l))!==null&&h!==void 0?h:S.create())}),{joints:s,weights:o,vertices:a}=e;if(!s?.length||!o?.length)return r;for(let l=0;l<a.length;l++){let h=0;for(let d=1;d<4;d++)o[l*4+d]>o[l*4+h]&&(h=d);let c=s[l*4+h];c===void 0||c>=n.length||(r[c]=Math.max(r[c],x.distance(a[l],n[c])))}return r}worldBounds(e){var t,r,n;if(!this.loaded||!this.parent)return!1;(this.bones.length!==this.boneIds.length||this.bones.some(m=>!m))&&this.resolveBones();let s=G.maxScale(this.parent.transform.modelMatrix),o=1/0,a=1/0,l=1/0,h=-1/0,c=-1/0,d=-1/0,f=e.center;for(let m=0;m<this.bones.length;m++){let p=this.bones[m],v=((t=this.jointReach[m])!==null&&t!==void 0?t:-1)*s;!p||v<0||(S.getTranslation(f,p.modelMatrix),o=Math.min(o,f[0]-v),h=Math.max(h,f[0]+v),a=Math.min(a,f[1]-v),c=Math.max(c,f[1]+v),l=Math.min(l,f[2]-v),d=Math.max(d,f[2]+v))}return o>h?!1:(x.set(e.center,(o+h)/2,(a+c)/2,(l+d)/2),e.radius=Math.hypot(h-o,c-a,d-l)/2+((n=(r=this.shader)===null||r===void 0?void 0:r.boundsMargin)!==null&&n!==void 0?n:0),!0)}get deformationVersion(){return this._deformationVersion}createJointTexture(e){let t=this._gl;this.jointData=new Float32Array(e*16);for(let r=0;r<e;r++)this.jointData.set(S.create(),r*16);this._jointTexture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this._jointTexture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,4,e,0,t.RGBA,t.FLOAT,this.jointData),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}resolveBones(){var e;let t=(e=this.parent)===null||e===void 0?void 0:e.scene;t&&(this.bones=this.boneIds.map(r=>{var n,s;return(s=(n=t.getEntitieByUuid(r))===null||n===void 0?void 0:n.transform)!==null&&s!==void 0?s:null}))}beforeRender(){if(!this.loaded||!this._jointTexture)return;(this.bones.length!==this.boneIds.length||this.bones.some(s=>!s))&&this.resolveBones();let e=this.parent.transform;for(;e.parent;)e=e.parent;e.updateMatrices(),S.invert(this.meshInverse,this.parent.transform.modelMatrix);let t=Math.min(this.inverseBindMatrices.length,this.jointData.length/16),r=!1;for(let s=0;s<t;s++){let o=this.bones[s];if(!o)continue;S.multiply(this.scratch,this.meshInverse,o.modelMatrix),S.multiply(this.scratch,this.scratch,this.inverseBindMatrices[s]);let a=s*16;if(!r){for(let l=0;l<16;l++)if(this.jointData[a+l]!==this.scratch[l]){r=!0;break}}this.jointData.set(this.scratch,a)}if(!r)return;this._deformationVersion++;let n=this._gl;n.bindTexture(n.TEXTURE_2D,this._jointTexture),n.texSubImage2D(n.TEXTURE_2D,0,0,0,4,this.jointData.length/16,n.RGBA,n.FLOAT,this.jointData),n.bindTexture(n.TEXTURE_2D,null)}draw(){var e;if(!this.loaded||!(!((e=this.shader)===null||e===void 0)&&e._shaderProgram))return;let t=this._gl;this.shader.use(),t.activeTexture(t.TEXTURE0+jr),t.bindTexture(t.TEXTURE_2D,this._jointTexture);let r=this.shader.programState.uniform(M.U_JOINT_TEXTURE);t.uniform1i(r,jr),t.activeTexture(t.TEXTURE0),super.draw(),Ar.disableSkinAttributes(t,this.shader._shaderProgram)}destroy(){super.destroy(),this._jointTexture&&this._gl.deleteTexture(this._jointTexture),this._jointTexture=null,this.loaded=!1}toJsonObject(){let{mesh:e,...t}=super.toJsonObject();return{...t,meshUri:this.meshUri,skinUri:this.skinUri,boneIds:[...this.boneIds]}}fromJson(e){var t,r,n;super.fromJson(e),this.meshUri=(t=e.meshUri)!==null&&t!==void 0?t:"",this.skinUri=(r=e.skinUri)!==null&&r!==void 0?r:"",this.boneIds=[...(n=e.boneIds)!==null&&n!==void 0?n:[]]}};var tr=class i extends V{static{u(this,"ColorMaterial")}constructor(){super("ColorMaterial"),this.color=new y,this.assetUri=""}get type(){return this.constructor.name}static instanciate(){return new i}toJsonObject(){return{...super.toJsonObject(),name:this.name,color:this.color.toJsonObject(),...this.assetUri?{assetUri:this.assetUri}:{}}}fromJson(e){var t;super.fromJson(e),this.assetUri=(t=e.assetUri)!==null&&t!==void 0?t:this.assetUri,this.name=e.name,this.color=y.createFromJsonData(e.color)}};tr.inspector={namespace:"material",fields:{color:{header:"Surface",order:0,label:"Colour"},assetUri:{hidden:!0}}};var De=class i extends tr{static{u(this,"UnlitMaterial")}constructor(){super(...arguments),this._className="UnlitMaterial",this.uvScale=new mr(1,1),this.uvOffset=new mr(0,0)}toJsonObject(){var e;return{...super.toJsonObject(),mainTex:(e=this.mainTex)===null||e===void 0?void 0:e.toJsonObject(),uvScale:[...this.uvScale.vector],uvOffset:[...this.uvOffset.vector]}}async fromJson(e){var t;super.fromJson(e),!((t=e.mainTex)===null||t===void 0)&&t.url&&(this.mainTex=await O.for().getTexture(e.mainTex.url)),e.uvScale&&this.uvScale.set(...e.uvScale),e.uvOffset&&this.uvOffset.set(...e.uvOffset)}static instanciate(){return new i}destroy(){this.mainTex&&this.mainTex.destroy()}};De.inspector={namespace:"material",fields:{uvScale:{header:"Texture position",label:"Repetitions",tooltip:"How many times the textures repeat across and down"},uvOffset:{header:"Texture position",label:"Offset"}}};var Qi=class i extends tr{static{u(this,"CubemapMaterial")}constructor(){super(...arguments),this._className="CubemapMaterial"}async fromJson(e){var t;if(super.fromJson(e),!((t=e.mainTex)===null||t===void 0)&&t.uris){let r=e.mainTex.uris;this.mainTex=await O.for().getCubemap({right:r[0],left:r[1],up:r[2],bottom:r[3],front:r[4],back:r[5]})}}toJsonObject(){var e;return{...super.toJsonObject(),mainTex:(e=this.mainTex)===null||e===void 0?void 0:e.toJsonObject()}}static instanciate(){return new i}};var Zi=class extends Qi{static{u(this,"SkyboxMaterial")}constructor(){super(...arguments),this._className="SkyboxMaterial",this.skyColor=new y(.35,.53,.7,1),this.horizonColor=new y(.7,.75,.8,1),this.groundColor=new y(.2,.2,.2,1),this.exponent=.6,this.atmosphere=!1,this.turbidity=new Y(2,0,20,.1),this.airDensity=new Y(1,0,5,.05),this.airColor=new y(1,1,1,1),this.skyBrightness=new Y(1,0,4,.05),this.nightColor=new y(.01,.016,.036,1),this.altitude=new Y(200,0,5e4,100),this.panorama="",this.panoramaRotation=new Y(0,0,360,1),this.panoramaExposure=new Y(1,0,8,.05)}toJsonObject(){return{...super.toJsonObject(),horizonColor:this.horizonColor.toJsonObject(),skyColor:this.skyColor.toJsonObject(),groundColor:this.groundColor.toJsonObject(),exponent:this.exponent,atmosphere:this.atmosphere,turbidity:this.turbidity.toJsonObject(),airDensity:this.airDensity.toJsonObject(),airColor:this.airColor.toJsonObject(),skyBrightness:this.skyBrightness.toJsonObject(),nightColor:this.nightColor.toJsonObject(),altitude:this.altitude.toJsonObject(),panorama:this.panorama,panoramaRotation:this.panoramaRotation.toJsonObject(),panoramaExposure:this.panoramaExposure.toJsonObject()}}async fromJson(e){var t;await super.fromJson(e),this.horizonColor=y.createFromJsonData(e.horizonColor),this.skyColor=y.createFromJsonData(e.skyColor),this.groundColor=y.createFromJsonData(e.groundColor),this.exponent=e.exponent||this.exponent,this.atmosphere=!!e.atmosphere,this.panorama=(t=e.panorama)!==null&&t!==void 0?t:"";for(let r of["turbidity","airDensity","airColor","skyBrightness","nightColor","altitude","panoramaRotation","panoramaExposure"])e[r]&&this[r].fromJson(e[r])}};var Sr=class i extends X{static{u(this,"CubePrimitive")}static instanciate(e,t,r,n){return new i}constructor(e=2){let t=e/2,r=[],n=[],s=[],o=[],a=u((l,h,c,d,f,m,p,v,g,_)=>{r.push(l,h,c,d),n.push(f,f,f,f),s.push(m,p,v,g),o.push(_+0,_+1,_+2,_+0,_+2,_+3)},"addFace");a([-t,-t,t],[t,-t,t],[t,t,t],[-t,t,t],[0,0,1],[0,0],[1,0],[1,1],[0,1],0),a([-t,t,-t],[t,t,-t],[t,-t,-t],[-t,-t,-t],[0,0,-1],[0,1],[0,0],[1,0],[1,1],4),a([-t,t,t],[t,t,t],[t,t,-t],[-t,t,-t],[0,1,0],[0,1],[1,1],[1,0],[0,0],8),a([-t,-t,-t],[t,-t,-t],[t,-t,t],[-t,-t,t],[0,-1,0],[0,1],[1,1],[1,0],[0,0],12),a([t,-t,t],[t,-t,-t],[t,t,-t],[t,t,t],[1,0,0],[0,0],[1,0],[1,1],[0,1],16),a([-t,-t,-t],[-t,-t,t],[-t,t,t],[-t,t,-t],[-1,0,0],[0,0],[1,0],[1,1],[0,1],20),super(r,n,s,o)}};var ea=class extends X{static{u(this,"QuadPrimitive")}constructor(e=2){let t=e/2,r=[],n=[],s=[],o=[];u((l,h,c,d,f,m,p,v,g,_)=>{r.push(l,h,c,d),n.push(f,f,f,f),s.push(m,p,v,g),o.push(_+0,_+1,_+2,_+0,_+2,_+3)},"addFace")([-t,-t,0],[t,-t,0],[t,t,0],[-t,t,0],[0,0,1],[0,0],[1,0],[1,1],[0,1],0),super(r,n,s,o)}};var ta=class i extends Sr{static{u(this,"SkyboxPrimitive")}static instanciate(e,t,r,n){return new i}constructor(e=2){super(e)}};var ra=class extends X{static{u(this,"SpherePrimitive")}constructor(e=1,t=32,r=16){let n=[],s=[],o=[],a=[];for(let l=0;l<=r;++l){let h=l/r,c=h*Math.PI;for(let d=0;d<=t;++d){let f=d/t,m=f*2*Math.PI,p=e*Math.sin(c)*Math.cos(m),v=e*Math.cos(c),g=e*Math.sin(c)*Math.sin(m);n.push([p,v,g]);let _=x.fromValues(p,v,g);x.normalize(_,_),s.push(Array.from(_)),o.push([f,h])}}for(let l=0;l<r;++l)for(let h=0;h<t;++h){let c=l*(t+1)+h,d=c+t+1;a.push(c,c+1,d),a.push(c+1,d+1,d)}super(n,s,o,a)}};var ia=class extends X{static{u(this,"TrianglePrimitive")}constructor(){let e=[[0,1,0],[-1,-1,0],[1,-1,0]],t=[[0,0,1],[0,0,1],[0,0,1]],r=[[.5,1],[0,0],[1,0]],n=[0,1,2];super(e,t,r,n)}};var na=class i extends X{static{u(this,"PlanePrimitive")}static instanciate(e,t,r,n){return new i}constructor(e=1){e=Math.max(1,Math.floor(e));let r=e/2,n=1,s=[],o=[],a=[],l=[];for(let h=0;h<=e;h++)for(let c=0;c<=e;c++){let d=-r+c*n,f=-r+h*n;s.push(x.fromValues(d,0,f)),o.push(x.fromValues(0,1,0)),a.push(Z.fromValues(c/e,h/e))}for(let h=0;h<e;h++)for(let c=0;c<e;c++){let d=h*(e+1)+c;l.push(d,d+(e+1),d+(e+1)+1),l.push(d,d+(e+1)+1,d+1)}super(s,o,a,l)}};var sa=class i extends X{static{u(this,"LathePrimitive")}static instanciate(){return new i([[0,1],[1,0],[0,-1]])}constructor(e,t=24,r=Math.PI*2,n=0){let s=[],o=[],a=[],l=[],h=e.length,c=[0];for(let f=1;f<h;f++)c.push(c[f-1]+Math.hypot(e[f][0]-e[f-1][0],e[f][1]-e[f-1][1]));let d=c[h-1]||1;for(let f=0;f<h;f++){let m=e[Math.max(0,f-1)],p=e[Math.min(h-1,f+1)],v=p[0]-m[0],g=p[1]-m[1],_=Math.hypot(v,g)||1,T=-g/_,w=v/_,[b,E]=[e[f][0],e[f][1]];for(let A=0;A<=t;A++){let R=A/t,I=n+R*r,P=Math.cos(I),D=Math.sin(I);s.push([b*P,E,b*D]),o.push([T*P,w,T*D]),a.push([R,c[f]/d])}}for(let f=0;f<h-1;f++)for(let m=0;m<t;m++){let p=f*(t+1)+m,v=p+t+1;l.push(p,p+1,v),l.push(p+1,v+1,v)}super(s,o,a,l)}};var oa=["sun","moon","clouds","stars"],$r=class i{static{u(this,"SkySettings")}static toJson(e){let t={};for(let r of oa){let n=t[r]={};for(let[s,o]of Object.entries(e[r]))n[s]=i.plain(o)}return t}static read(e,t){for(let r of oa){let n=e[r],s=t?.[r];for(let[o,a]of Object.entries(s??{})){let l=n[o];Array.isArray(a)&&l instanceof y?n[o]=new y(a[0],a[1],a[2],a[3]):Array.isArray(a)&&l instanceof ve?l.set(a[0],a[1],a[2]):typeof a==typeof l&&typeof a!="object"&&(n[o]=a)}}}static plain(e){return e instanceof y?[e.r,e.g,e.b,e.a]:e instanceof ve?[e.x,e.y,e.z]:e}};var tt=class i extends _e{static{u(this,"SkyboxRenderer")}static instanciate(e){return new i(e)}constructor(e){super(e),this.lightsScene=!1,this.lightIntensity=new Y(1,0,4,.05),this._className="SkyboxRenderer",this.createDefaultSkybox()}async createDefaultSkybox(){this.mesh.meshData=new Sr;let e=new Zi;this.shader=new ce(this._gl,e),this.renderLayer=re.SKYBOX,e.mainTex=await O.for(this._gl).getWhiteCubemap()}initialize(){return this.transform&&(this.transform.setLocalPosition(0,0,0),this.transform.setLocalScale(1e3,1e3,1e3)),super.initialize()}get material(){var e;return(e=this.shader)===null||e===void 0?void 0:e.material}setGlSettings(){this._gl.cullFace(this._gl.FRONT),this._gl.depthFunc(this._gl.LEQUAL)}setCameraMatrices(){var e;if(!(!((e=this.shader)===null||e===void 0)&&e._shaderProgram))return;let t=$.mainCamera,r=S.clone(t.viewMatrix);r[12]=0,r[13]=0,r[14]=0;let n=S.create();this.transform.updateMatrices(),S.multiply(n,t.projectionMatrix,r),S.multiply(n,n,this.parent.transform.modelMatrix),this.shader.setMat4(M.U_MVP_MATRIX,n)}draw(){var e,t;!((e=this.shader)===null||e===void 0)&&e._shaderProgram&&(this.setGlSettings(),this.setCameraMatrices(),this.setShaderVariables(),super.draw(),(t=this.shader)===null||t===void 0||t.release())}setShaderVariables(){var e;!((e=this.shader)===null||e===void 0)&&e._shaderProgram&&(this.shader instanceof ce&&(this.shader.time=this._time,this.followLight(this.shader)),super.setShaderVariables(),this.setGlSettings(),this.setCameraMatrices())}bindFogSky(){return this.shader instanceof ce?(this.shader.time=this._time,this.followLight(this.shader),this.shader.bindFogSky()):null}drawCloudShadow(e){return this.shader instanceof ce?this.shader.drawCloudShadow(e):null}drawCloudVolume(e,t){this.shader instanceof ce&&this.shader.drawCloudVolume(e,t)}followLight(e){var t,r,n;if(!(!((t=this.material)===null||t===void 0)&&t.atmosphere)||e.followsSunBehaviour)return;let s=(n=(r=this.parent)===null||r===void 0?void 0:r.scene)===null||n===void 0?void 0:n.lights.find(o=>o instanceof vr&&o.active);s&&(e.sun.useSun=!0,e.placeSun(x.normalize(x.create(),x.negate(x.create(),s.direction))))}toJsonObject(){return{...super.toJsonObject(),lightsScene:this.lightsScene,lightIntensity:this.lightIntensity.value,...this.shader instanceof ce?{sky:$r.toJson(this.shader)}:{}}}fromJson(e){var t,r,n;super.fromJson(e),this.lightsScene=!!e.lightsScene,this.shader instanceof ce&&$r.read(this.shader,e.sky),this.lightIntensity.value=(t=e.lightIntensity)!==null&&t!==void 0?t:this.lightIntensity.value;let{material:s}=this;!((n=(r=e.shader)===null||r===void 0?void 0:r.material)===null||n===void 0)&&n.mainTex||O.for(this._gl).getWhiteCubemap().then(o=>{var a;return(a=s.mainTex)!==null&&a!==void 0?a:s.mainTex=o})}};var aa=class i extends ee{static{u(this,"ScriptBehaviour")}constructor(){var e,t;super(),this._found=new Map;let r=this.constructor;this._className=(t=(e=r.metadata)===null||e===void 0?void 0:e.name)!==null&&t!==void 0?t:r.name}get updatesOutsideGame(){return!1}get scene(){return this.parent.scene}find(e){var t;return(t=this.scene)===null||t===void 0?void 0:t.findBehaviour(e)}findAll(e){var t,r;return(r=(t=this.scene)===null||t===void 0?void 0:t.findBehaviours(e))!==null&&r!==void 0?r:[]}need(e){var t,r;let n=this._found.get(e);if(((t=n?.parent)===null||t===void 0?void 0:t.scene)===this.scene&&n.parent.scene)return n;let s=this.find(e);if(!s)throw new Error(`${this.className} on "${(r=this.parent)===null||r===void 0?void 0:r.name}" needs a ${e.name} in the scene.`);return this._found.set(e,s),s}toJsonObject(){let e={};for(let t of Object.keys(this)){t.startsWith("_")&&!this._serializationIgnoreKeys.includes(t)&&this._serializationIgnoreKeys.push(t);let r=this[t];Array.isArray(r)&&!this._serializationIgnoreKeys.includes(t)&&i.isPlain(r)&&(e[t]=JSON.parse(JSON.stringify(r)))}return{...super.toJsonObject(),...this.serializeAutomatically(),...e}}static isPlain(e){return e===null||["string","number","boolean"].includes(typeof e)?!0:Array.isArray(e)?e.every(t=>i.isPlain(t)):typeof e=="object"&&e.constructor===Object?Object.values(e).every(t=>i.isPlain(t)):!1}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var la=class i extends ee{static{u(this,"CameraFlyBehaviour")}static instanciate(){return new i}constructor(){super(),this.moveSpeed=20,this.rotationSpeed=5,this.rotationDampening=.2,this.moveDampening=.15,this.scrollSpeed=1,this.boostMultiplier=4,this.moveKeys={forward:"w",back:"s",left:"a",right:"d",up:"q",down:"e",boost:"shift"},this.lookMouseButtons={pan:1,look:2},this._acceleration=4,this._forwardVelocity=0,this._strafeVelocity=0,this._upVelocity=0,this._currentYaw=0,this._currentPitch=0,this._className="CameraFlyBehaviour"}initialize(){let e=this.transform.forward,t=180/Math.PI;return this._currentPitch=Math.asin(Math.max(-1,Math.min(1,-e[1])))*t,this._currentYaw=Math.atan2(e[0],e[2])*t,super.initialize()}update(e){this.updateInput(e)}updateMoveVelocity(e){let t=this._acceleration*e,r=me.keyDown[this.moveKeys.boost]?this.moveSpeed*this.boostMultiplier:this.moveSpeed,n=.1;this.updateForwardVelocity(t,r,n),this.updateStrafeVelocity(t,r,n),this.updateUpVelocity(t,r,n)}updateForwardVelocity(e,t,r){me.keyDown[this.moveKeys.forward]?this._forwardVelocity=Math.min(this._forwardVelocity+e,t):me.keyDown[this.moveKeys.back]?this._forwardVelocity=Math.max(this._forwardVelocity-e,-t):(this._forwardVelocity*=1-this.moveDampening,Math.abs(this._forwardVelocity)<r&&(this._forwardVelocity=0))}updateStrafeVelocity(e,t,r){me.keyDown[this.moveKeys.left]?this._strafeVelocity=Math.min(this._strafeVelocity+e,t):me.keyDown[this.moveKeys.right]?this._strafeVelocity=Math.max(this._strafeVelocity-e,-t):(this._strafeVelocity*=1-this.moveDampening,Math.abs(this._strafeVelocity)<r&&(this._strafeVelocity=0))}updateUpVelocity(e,t,r){me.keyDown[this.moveKeys.up]?this._upVelocity=Math.max(this._upVelocity-e,-t):me.keyDown[this.moveKeys.down]?this._upVelocity=Math.min(this._upVelocity+e,t):(this._upVelocity*=1-this.moveDampening,Math.abs(this._upVelocity)<r&&(this._upVelocity=0))}updatePanVelocity(e){de.mouseButtonDown[this.lookMouseButtons.pan]&&(this._upVelocity+=de.mouseMovement.y*this.moveSpeed*e/2,this._strafeVelocity+=de.mouseMovement.x*this.moveSpeed*e/2)}updateScrollVelocity(e){this._forwardVelocity-=de.wheelY*this._acceleration*this.moveDampening*this.scrollSpeed*e}applyMovementVelocity(e,t){let r=x.create();if(this.parent instanceof $&&this.parent.cameraType===yt.ORTHOGRAPHIC){let s=this.parent;Math.abs(this._forwardVelocity)>0&&(s.orthoSize-=this._forwardVelocity*t,s.orthoSize=Math.max(.1,s.orthoSize),s.updateProjectionMatrix());let o=s.orthoSize/10;Math.abs(this._strafeVelocity)>0&&x.scaleAndAdd(r,r,e.right,this._strafeVelocity*o),Math.abs(this._upVelocity)>0&&x.scaleAndAdd(r,r,e.up,this._upVelocity*o)}else Math.abs(this._forwardVelocity)>0&&x.scaleAndAdd(r,r,e.forward,this._forwardVelocity),Math.abs(this._strafeVelocity)>0&&x.scaleAndAdd(r,r,e.right,this._strafeVelocity),Math.abs(this._upVelocity)>0&&x.scaleAndAdd(r,r,e.up,this._upVelocity);e.translate(r[0]*t,r[1]*t,r[2]*t)}applyRotationVelocity(e,t){de.mouseButtonDown[this.lookMouseButtons.look]&&(!1||(this._currentYaw+=-de.mouseMovement.x*this.rotationSpeed*t,this._currentPitch+=de.mouseMovement.y*this.rotationSpeed*t)),this._currentPitch=Math.max(-90,Math.min(90,this._currentPitch));let n=L.create();L.fromEuler(n,0,this._currentYaw,0);let s=L.create();L.fromEuler(s,this._currentPitch,0,0);let o=L.create();L.multiply(o,n,s);let a=L.create();L.slerp(a,e.localRotationQuat,o,this.rotationDampening),e.worldRotationQuat=a}updateInput(e){var t;if(!this._initialized||!(!((t=this.parent)===null||t===void 0)&&t.transform))return;let r=this.parent.transform;this.updateMoveVelocity(e),this.updateScrollVelocity(e),this.updatePanVelocity(e),this.applyMovementVelocity(r,e),this.applyRotationVelocity(r,e)}clone(){let e=new i;return e.fromJson(this.toJsonObject()),e}};var ha=class i extends ee{static{u(this,"SunBehaviour")}static instanciate(){return new i}constructor(){super(),this._className="SunBehaviour",this.dayCycleSettings={speed:new Y(0,0,100,1),timeOfDay:new Y(11,0,24.01,.5)},this.hours={sunrise:6,noon:12,sunset:18.5,night:20},this.lighColor={sunriseColor:new y(255/255,190/255,120/255,1),noonColor:new y(255/255,250/255,245/255,1),sunsetColor:new y(255/255,150/255,80/255,1),nightColor:new y(30/255,40/255,60/255,1)},this.dayPhaseColors={sunriseSkyColor:new y(.43,.47,.57,1),sunriseHorizonColor:new y(.34,.35,.35,1),noonSkyColor:new y(.53,.81,.92,1),noonHorizonColor:new y(.86,.92,.98,1),sunsetSkyColor:new y(.19,.21,.34,1),sunsetHorizonColor:new y(.32,.29,.28,1),nightSkyColor:new y(.04,.06,.12,1),nightHorizonColor:new y(.08,.12,.2,1)},this.sun={colorFromSky:!0,sunHeight:new Y(.725,0,.9,.015)},this.moon={phaseSpeed:5e-4,followsPhase:!0,useDirectionalLight:!1},this.shadows={nightStrength:new Y(.2,0,1,.01),dayStrength:new Y(.75,0,1,.01),fadeDuration:new Y(1.2,0,2,.1)},this._serializationIgnoreKeys.push("_skyboxRenderer","moonLight")}initialize(){var e;return!((e=this.parent)===null||e===void 0)&&e.scene?(this.update(0),super.initialize()):!1}get skyShader(){var e,t,r,n,s;(e=this._skyboxRenderer)!==null&&e!==void 0||(this._skyboxRenderer=(t=this.parent.getBehaviour(tt))!==null&&t!==void 0?t:(n=(r=this.parent.scene)===null||r===void 0?void 0:r.objects.find(a=>a.getBehaviour(tt)))===null||n===void 0?void 0:n.getBehaviour(tt));let o=(s=this._skyboxRenderer)===null||s===void 0?void 0:s.shader;return o instanceof ce?o:void 0}update(e){var t;if(!(!((t=this.parent)===null||t===void 0)&&t.scene))return;super.update(e),this.updateTime(e);let r=this.parent.scene.lights.find(n=>n.entityType===H.LIGHT_DIRECTIONAL);r&&(this.updateOrCreateMoonLinght(),this.updateSunPosition(r,this.moonLight),this.updateLightColor(r,this.moonLight))}creaMoonLight(e){return e=new vr("MoonLight"),e.tag="MoonLight",e.transform.setParent(this.transform),this.parent.scene.addEntity(e),this.moonLight=e,e}updateOrCreateMoonLinght(){if(this.moonLight=this.moonLight||this.parent.scene.lights.find(e=>e.tag==="MoonLight"),this.moon.useDirectionalLight){if(!this.parent.scene.isRunning)return;this.moonLight||(this.moonLight=this.creaMoonLight(this.moonLight)),this.moonLight.active=!0,this.moonLight.color=this.lighColor.nightColor}else this.moonLight&&(this.moonLight.active=!1)}updateTime(e){var t,r,n;if(!((r=(t=this.parent)===null||t===void 0?void 0:t.scene)===null||r===void 0)&&r.isRunning){this.dayCycleSettings.timeOfDay.value+=e*this.dayCycleSettings.speed.value*.01,this.dayCycleSettings.timeOfDay.value>=24&&(this.dayCycleSettings.timeOfDay.value-=24),this.dayCycleSettings.timeOfDay.value<0&&(this.dayCycleSettings.timeOfDay.value+=24);let s=(n=this.skyShader)===null||n===void 0?void 0:n.moon;s&&(s.moonPhase=((s.moonPhase+e*this.moon.phaseSpeed*.01)%1+1)%1)}}updateSunPosition(e,t){if(!e)return;let[r,n,s]=Lt.sun(this.dayCycleSettings.timeOfDay.value,this.sun.sunHeight.value);if(e.transform.setWorldPosition(r,n,s),e.transform.lookAt(new ve(0,0,0)),t){let[o,a,l]=this.moonPlace();t.transform.setWorldPosition(o,a,l),t.transform.lookAt(new ve(0,0,0))}}moonPlace(){var e;let t=this.skyShader,r=this.moon.followsPhase&&(!((e=t?.material)===null||e===void 0)&&e.atmosphere)?t.moon.moonPhase:0;return Lt.moon(this.dayCycleSettings.timeOfDay.value,this.sun.sunHeight.value,r)}getInterpolationData(){let e=this.dayCycleSettings.timeOfDay.value,{sunrise:t,noon:r,sunset:n,night:s}=this.hours,{sunriseColor:o,noonColor:a,sunsetColor:l,nightColor:h}=this.lighColor,{sunriseSkyColor:c,sunriseHorizonColor:d,noonSkyColor:f,noonHorizonColor:m,sunsetSkyColor:p,sunsetHorizonColor:v,nightSkyColor:g,nightHorizonColor:_}=this.dayPhaseColors;if(e>=t&&e<r)return{fromLightColor:o,toLightColor:a,fromSkyColor:c,toSkyColor:f,fromHorizonColor:d,toHorizonColor:m,delta:(e-t)/(r-t)};if(e>=r&&e<n)return{fromLightColor:a,toLightColor:l,fromSkyColor:f,toSkyColor:p,fromHorizonColor:m,toHorizonColor:v,delta:(e-r)/(n-r)};if(e>=n&&e<s)return{fromLightColor:l,toLightColor:h,fromSkyColor:p,toSkyColor:g,fromHorizonColor:v,toHorizonColor:_,delta:(e-n)/(s-n)};{let T=24-s+t,w=e>=s?e-s:24-s+e;return{fromLightColor:h,toLightColor:o,fromSkyColor:g,toSkyColor:c,fromHorizonColor:_,toHorizonColor:d,delta:w/T}}}updateLightColor(e,t){if(!e)return;let r=this.dayCycleSettings.timeOfDay.value,{sunrise:n,sunset:s,night:o}=this.hours,{fromLightColor:a,toLightColor:l,fromSkyColor:h,toSkyColor:c,fromHorizonColor:d,toHorizonColor:f,delta:m}=this.getInterpolationData(),p=Math.max(0,Math.min(1,m));e.color=y.lerp(a,l,p);let v=.5,g=.1,_=1;if(r>=s-v&&r<=s){let w=(r-(s-v))/v;_=1-(1-g)*he.step(0,1,w)}else if(r>=n-v&&r<=n){let w=(r-(n-v))/v;_=g+(1-g)*he.step(0,1,w)}else(r>s||r<n-v)&&(_=g);if(t){t.color=this.lighColor.nightColor.clone();let w=he.step(0,1,p);r>=n&&r<s?(e.color.a=_,t.color.a=.05):r>=s&&r<o?(e.color.a=_,t.color.a=Math.max(.05,w*this.lighColor.nightColor.a)):(e.color.a=_,t.color.a=Math.max(.05,(1-w)*this.lighColor.nightColor.a))}else e.color.a=_;e.shadowStrength=this._calculateShadowStrength(r,this.shadows.dayStrength.value),this.updateSceneColors(e.color),r>this.hours.night-.5&&r<this.hours.night;let T=r<this.hours.sunrise||r>this.hours.sunset;this.updateSkybox(e,h,c,d,f,p,T)}_calculateShadowStrength(e,t){let r=0,n=t,s=this.shadows.nightStrength.value,o=this.shadows.fadeDuration.value,a=this.hours.sunset-o,l=this.hours.sunset+o,h=this.hours.sunrise-o,c=this.hours.sunrise+o;if(e>=c&&e<a)r=n;else if(e>=a&&e<this.hours.sunset){let d=(e-a)/(this.hours.sunset-a);r=(1-he.step(0,1,d))*n}else if(e>=this.hours.sunset&&e<l){let d=(e-this.hours.sunset)/(l-this.hours.sunset);r=he.step(0,1,d)*s}else if(e>=h&&e<this.hours.sunrise){let d=(e-h)/(this.hours.sunrise-h);r=(1-he.step(0,1,d))*s}else if(e>=this.hours.sunrise&&e<c){let d=(e-this.hours.sunrise)/(c-this.hours.sunrise);r=he.step(0,1,d)*n}else r=s;return Math.max(0,r)}updateSceneColors(e){let t=this.parent.scene;t&&(t.clearColor=e,t.sceneFog.color=e)}updateSkybox(e,t,r,n,s,o,a){if(!this.parent.scene||!e)return;let h=this.skyShader;h&&this._updateSkyboxShaderVariables(h,e,t,r,n,s,o,a)}_updateSkyboxShaderVariables(e,t,r,n,s,o,a,l){let{atmosphere:h}=e.material;e.followsSunBehaviour=!0,h||(e.material.color=y.lerp(r,n,a),e.material.horizonColor=y.lerp(s,o,a),this.parent.scene.sceneFog.color=e.material.horizonColor);let c=x.normalize(x.create(),this.transform.worldPosition);if(e.sun.sunDirection.set(c[0],c[1],c[2]),e.sun.sunColor=t.color,h){let{color:p,horizon:v}=e.placeSun(c);this.parent.scene.sceneFog.color=v,this.sun.colorFromSky&&(t.color=p)}let[d,f,m]=this.moonPlace();e.moon.moonDirection.set(d,f,m),e.moon.litBySun=this.moon.followsPhase}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var ca=class i extends ee{static{u(this,"RotateBehaviour")}constructor(){super(...arguments),this._className="RotateBehaviour",this.rotationAngle=new ve(0,1,0),this.speed=.005}static instanciate(){return new i}update(e){let t=this.speed*e;this.transform.rotate(this.rotationAngle.x*t,this.rotationAngle.y*t,this.rotationAngle.z*t)}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}};var ue=class i{static{u(this,"RenderTarget")}constructor(e,t,r,n={}){if(this.gl=e,this._framebuffer=null,this._colorTexture=null,this._depthTexture=null,this._depthRenderbuffer=null,this._width=0,this._height=0,this.color=n.color===void 0?"rgba8":n.color,this.depth=n.depth===void 0?"texture":n.depth,this.color==="rgba16f"&&!i.supportsFloatColor(e))throw new Error("RenderTarget: rgba16f needs EXT_color_buffer_float.");this.resize(t,r)}static supportsFloatColor(e){return!!e.getExtension("EXT_color_buffer_float")}get width(){return this._width}get height(){return this._height}get framebuffer(){return this._framebuffer}get colorTexture(){return this._colorTexture}get depthTexture(){return this._depthTexture}resize(e,t){if(e=Math.max(1,Math.floor(e)),t=Math.max(1,Math.floor(t)),this._framebuffer&&e===this._width&&t===this._height)return;this.dispose();let r=this.gl;if(this._width=e,this._height=t,this._framebuffer=r.createFramebuffer(),r.bindFramebuffer(r.FRAMEBUFFER,this._framebuffer),this.color){let s=this.color==="rgba16f"?r.RGBA16F:r.RGBA8,o=this.color==="rgba16f"?r.HALF_FLOAT:r.UNSIGNED_BYTE;this._colorTexture=this.createTexture(s,r.RGBA,o,r.LINEAR),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,this._colorTexture,0)}else r.drawBuffers([r.NONE]),r.readBuffer(r.NONE);this.depth==="texture"?(this._depthTexture=this.createTexture(r.DEPTH_COMPONENT24,r.DEPTH_COMPONENT,r.UNSIGNED_INT,r.NEAREST),r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,this._depthTexture,0)):this.depth==="renderbuffer"&&(this._depthRenderbuffer=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,this._depthRenderbuffer),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,e,t),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,this._depthRenderbuffer),r.bindRenderbuffer(r.RENDERBUFFER,null));let n=r.checkFramebufferStatus(r.FRAMEBUFFER);if(r.bindFramebuffer(r.FRAMEBUFFER,null),n!==r.FRAMEBUFFER_COMPLETE)throw new Error(`RenderTarget: framebuffer incomplete (0x${n.toString(16)}).`)}bind(){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,this._framebuffer),this.gl.viewport(0,0,this._width,this._height)}clear(e){let t=this.gl,r=0;this.color&&e&&(t.clearColor(e[0],e[1],e[2],e[3]),r|=t.COLOR_BUFFER_BIT),this.depth&&(t.depthMask(!0),r|=t.DEPTH_BUFFER_BIT),r&&t.clear(r)}dispose(){let e=this.gl;this._framebuffer&&e.deleteFramebuffer(this._framebuffer),this._colorTexture&&e.deleteTexture(this._colorTexture),this._depthTexture&&e.deleteTexture(this._depthTexture),this._depthRenderbuffer&&e.deleteRenderbuffer(this._depthRenderbuffer),this._framebuffer=this._colorTexture=this._depthTexture=this._depthRenderbuffer=null}createTexture(e,t,r,n){let s=this.gl,o=s.createTexture();return s.bindTexture(s.TEXTURE_2D,o),s.texImage2D(s.TEXTURE_2D,0,e,this._width,this._height,0,t,r,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,n),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,n),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.bindTexture(s.TEXTURE_2D,null),o}};var fd=2,vs=2,jr=7,Ar=class i{static{u(this,"ShadowAtlasPass")}constructor(e){this.gl=e,this.name="ShadowAtlasPass",this.enabled=!0,this.uboData=new Float32Array(rs.slots*4),this.filter=we.Softer,this.cacheViews=!0,this.stats={views:0,redrawn:0,draws:0,triangles:0},this.cache=[],this.casters=new Map,this.frame=0,this.planes=new Float32Array(24),this.bounds=G.sphere(),this.modelLight=S.create(),this.atlas=this.createAtlas(Wt),this.plain=i.casterProgram(e,[]),this.skinned=i.casterProgram(e,["SKINNED"]),this.instanced=i.casterProgram(e,["INSTANCED"]),this.instancedCut=i.casterProgram(e,["INSTANCED","ALPHA_CUT"]),this.ubo=e.createBuffer(),e.bindBuffer(e.UNIFORM_BUFFER,this.ubo),e.bufferData(e.UNIFORM_BUFFER,this.uboData.byteLength,e.DYNAMIC_DRAW),e.bindBuffer(e.UNIFORM_BUFFER,null)}get atlasTexture(){return this.atlas.depthTexture}get atlasSize(){return this.atlas.width}resetStats(){this.stats.views=this.stats.redrawn=this.stats.draws=this.stats.triangles=0}invalidate(){this.cache=[]}render(e,t){var r;let n=this.gl,s=this.enabled?e.views.slice(0,Xt):[];this.stats.views+=s.length,((r=e.atlasSize)!==null&&r!==void 0?r:Wt)!==this.atlas.width&&(this.atlas.dispose(),this.atlas=this.createAtlas(e.atlasSize),this.invalidate()),(!this.enabled||!this.cacheViews)&&this.invalidate();let o=this.casterChanges(t),a=s.map((l,h)=>this.isDirty(h,l.light,l.matrix,o));if(a.some(l=>l)){let l=n.isEnabled(n.CULL_FACE),h=n.getParameter(n.CULL_FACE_MODE);this.atlas.bind(),n.enable(n.SCISSOR_TEST),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.depthMask(!0),n.enable(n.CULL_FACE),n.cullFace(n.FRONT),s.forEach((c,d)=>{if(!a[d])return;let{x:f,y:m,size:p}=c.rect;n.viewport(f,m,p,p),n.scissor(f,m,p,p),n.clear(n.DEPTH_BUFFER_BIT),G.frustumPlanes(c.matrix,this.planes);for(let v of t){let g=this.casters.get(v);g?.hasBounds&&!G.sphereInFrustum(this.planes,g.bounds.center,g.bounds.radius)||this.drawDepth(v,c.matrix)}this.cache[d]={light:c.light,matrix:Float32Array.from(c.matrix)},this.stats.redrawn++}),this.cache.length=s.length,n.disable(n.SCISSOR_TEST);for(let c of[this.plain,this.skinned,this.instanced])c.position>=0&&n.disableVertexAttribArray(c.position);n.cullFace(h),l||n.disable(n.CULL_FACE),n.bindFramebuffer(n.FRAMEBUFFER,null)}pr.pack({...e,views:s},this.enabled,this.uboData,this.filter),n.bindBuffer(n.UNIFORM_BUFFER,this.ubo),n.bufferSubData(n.UNIFORM_BUFFER,0,this.uboData),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,fd,this.ubo)}bindAtlas(){this.gl.activeTexture(this.gl.TEXTURE0+vs),this.gl.bindTexture(this.gl.TEXTURE_2D,this.atlas.depthTexture),this.gl.activeTexture(this.gl.TEXTURE0)}casterChanges(e){var t,r,n,s;let o=[],a=++this.frame;for(let l of e){let h=l.getBehaviour(W),c=l.transform.modelMatrix,d=(t=h?.deformationVersion)!==null&&t!==void 0?t:0,f=(s=(n=(r=h?.shader)===null||r===void 0?void 0:r.buffers)===null||n===void 0?void 0:n.position)!==null&&s!==void 0?s:null,m=this.casters.get(l),p=!!m&&m.version===d&&m.buffer===f&&i.equal(m.matrix,c);if(m&&p){m.seen=a;continue}m&&o.push(m.hasBounds?{center:Float32Array.from(m.bounds.center),radius:m.bounds.radius}:null),m??(m={matrix:new Float32Array(16),version:d,buffer:f,bounds:G.sphere(),hasBounds:!1,seen:a}),m.matrix.set(c),m.version=d,m.buffer=f,m.seen=a,m.hasBounds=!!h?.worldBounds(m.bounds),o.push(m.hasBounds?{center:Float32Array.from(m.bounds.center),radius:m.bounds.radius}:null),this.casters.set(l,m)}for(let[l,h]of this.casters)h.seen!==a&&(o.push(h.hasBounds?h.bounds:null),this.casters.delete(l));return o}isDirty(e,t,r,n){let s=this.cache[e];return!s||s.light!==t||!i.equal(s.matrix,r)?!0:n.length?(G.frustumPlanes(r,this.planes),n.some(o=>!o||G.sphereInFrustum(this.planes,o.center,o.radius))):!1}createAtlas(e){let t=this.gl,r=new ue(t,e,e,{color:null,depth:"texture"});return t.bindTexture(t.TEXTURE_2D,r.depthTexture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),r}dispose(){this.atlas.dispose(),this.gl.deleteProgram(this.plain.program),this.gl.deleteProgram(this.skinned.program),this.gl.deleteProgram(this.instanced.program),this.gl.deleteProgram(this.instancedCut.program),this.gl.deleteBuffer(this.ubo)}drawDepth(e,t){var r,n,s,o,a,l;let h=this.gl,c=e.getBehaviour(W),d=c?.shader,f=d?.buffers,m=(r=c?.indexCount)!==null&&r!==void 0?r:0;if(!d||!f?.position||!f.indices||!m)return;let p=c.jointTexture,v=c.instancing,g=v&&c instanceof Kr?c.instancesWithin(this.planes):(n=v?.count)!==null&&n!==void 0?n:0;if(v&&!g)return;let _=v?c.alphaCut:null,T=_?this.instancedCut:v?this.instanced:p&&f.joints?this.skinned:this.plain;this.stats.draws++,this.stats.triangles+=m/3*(v?g:1),h.useProgram(T.program),S.multiply(this.modelLight,t,e.transform.modelMatrix),h.uniformMatrix4fv(T.matrix,!1,this.modelLight),h.bindVertexArray(null),h.bindBuffer(h.ARRAY_BUFFER,f.position),h.enableVertexAttribArray(T.position);let w=f.interleaved;if(h.vertexAttribPointer(T.position,3,h.FLOAT,!1,(s=w?.stride)!==null&&s!==void 0?s:0,(o=w?.position)!==null&&o!==void 0?o:0),_&&f.uv&&T.uv>=0&&(h.bindBuffer(h.ARRAY_BUFFER,f.uv),h.enableVertexAttribArray(T.uv),h.vertexAttribPointer(T.uv,2,h.FLOAT,!1,(a=w?.stride)!==null&&a!==void 0?a:0,(l=w?.uv)!==null&&l!==void 0?l:0),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,_.texture),h.uniform1i(T.mainTex,0),h.uniform1f(T.cutoff,_.cutoff)),T===this.skinned&&(h.activeTexture(h.TEXTURE0+jr),h.bindTexture(h.TEXTURE_2D,p),h.uniform1i(T.jointTexture,jr),h.activeTexture(h.TEXTURE0),d.bindSkinAttributes(T.program)),h.bindBuffer(h.ELEMENT_ARRAY_BUFFER,f.indices),v){let b=mt.bind(h,T.program,v.buffer);h.bindBuffer(h.ELEMENT_ARRAY_BUFFER,f.indices),h.drawElementsInstanced(h.TRIANGLES,m,d.indexType,0,g),mt.unbind(h,b),_&&T.uv>=0&&h.disableVertexAttribArray(T.uv);return}h.drawElements(h.TRIANGLES,m,d.indexType,0),T===this.skinned&&i.disableSkinAttributes(h,T.program)}static casterProgram(e,t){let r=i.link(e,Fe.withDefines(Me[C.vertex.shadow_caster],t),Fe.withDefines(Me[C.frag.depth_only],t));return{program:r,position:e.getAttribLocation(r,M.A_POSITION),matrix:e.getUniformLocation(r,M.U_MODEL_MATRIX),jointTexture:e.getUniformLocation(r,M.U_JOINT_TEXTURE),uv:e.getAttribLocation(r,M.A_UV),mainTex:e.getUniformLocation(r,M.U_MAIN_TEX),cutoff:e.getUniformLocation(r,"u_alphaCutoff")}}static disableSkinAttributes(e,t){for(let r of[M.A_JOINTS,M.A_WEIGHTS]){let n=ft.of(e,t).attribute(r);n>=0&&e.disableVertexAttribArray(n)}}static link(e,t,r){let n=u((o,a)=>{let l=e.createShader(o);if(e.shaderSource(l,a),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw new Error(`ShadowAtlasPass: ${e.getShaderInfoLog(l)}`);return l},"compile"),s=e.createProgram();if(e.attachShader(s,n(e.VERTEX_SHADER,t)),e.attachShader(s,n(e.FRAGMENT_SHADER,r)),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))throw new Error(`ShadowAtlasPass: ${e.getProgramInfoLog(s)}`);return s}static equal(e,t){for(let r=0;r<16;r++)if(e[r]!==t[r])return!1;return!0}};var en=class extends V{static{u(this,"GeometryPass")}constructor(e){super("GeometryPass"),this.gl=e,this.ubo=new ct(e)}initialize(){}execute(e,t){var r,n;if(!t)return;let{frame:s}=t;this.ubo.update(s.camera.viewMatrix,s.camera.projectionMatrix);for(let a of s.opaque)a.draw();for(let a of s.skybox)a.draw();let o=!1;for(let a of s.transparent)!o&&(!((r=a.getBehaviour(W))===null||r===void 0)&&r.readsScene)&&((n=t.sceneCopy)===null||n===void 0||n.capture(t.target),o=!0),a.draw()}cleanup(){}resize(e,t){}setGl(e){this.gl=e,this.ubo=new ct(e)}toJsonObject(){return this.getBaseJsonInfo()}fromJson(e){super.fromJson(e)}};var rr=class{static{u(this,"PostEffect")}constructor(){this.enabled=!0,this.program=null}setUniforms(e,t){}render(e){var t;if(!e.source)return;let r=e.gl;(t=this.program)!==null&&t!==void 0||(this.program=new fe(r,this.fragUri)),e.target.bind(),this.program.use(),this.program.bindTexture("u_screenTexture",e.source.colorTexture,0),this.setUniforms(this.program,e),this.program.draw()}dispose(){var e;(e=this.program)===null||e===void 0||e.dispose(),this.program=null}},tn=class extends rr{static{u(this,"RetroEffect")}constructor(){super(...arguments),this.name="Retro",this.fragUri=C.frag.retro,this.distortion=.15,this.aberration=.008}setUniforms(e,t){t.gl.uniform1f(e.uniform("u_time"),t.frame.time),t.gl.uniform1f(e.uniform("u_distortionStrength"),this.distortion),t.gl.uniform1f(e.uniform("u_aberrationSpread"),this.aberration)}};var ir={color:12,depth:13,smallDepth:11},ua=4,rn=class{static{u(this,"SceneCopy")}constructor(e){this.gl=e,this.target=null,this.small=null}capture(e){var t;let r=this.gl,n=this.targetLike(e);r.bindFramebuffer(r.READ_FRAMEBUFFER,e.framebuffer),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,n.framebuffer),r.blitFramebuffer(0,0,e.width,e.height,0,0,n.width,n.height,r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST);let s=(t=this.small)!==null&&t!==void 0?t:this.small=new ue(r,1,1,{color:null,depth:"texture"});s.resize(Math.ceil(e.width/ua),Math.ceil(e.height/ua)),r.bindFramebuffer(r.READ_FRAMEBUFFER,n.framebuffer),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,s.framebuffer),r.blitFramebuffer(0,0,n.width,n.height,0,0,s.width,s.height,r.DEPTH_BUFFER_BIT,r.NEAREST),e.bind(),r.activeTexture(r.TEXTURE0+ir.color),r.bindTexture(r.TEXTURE_2D,n.colorTexture),r.activeTexture(r.TEXTURE0+ir.depth),r.bindTexture(r.TEXTURE_2D,n.depthTexture),r.activeTexture(r.TEXTURE0+ir.smallDepth),r.bindTexture(r.TEXTURE_2D,s.depthTexture),r.activeTexture(r.TEXTURE0)}dispose(){var e,t;(e=this.target)===null||e===void 0||e.dispose(),(t=this.small)===null||t===void 0||t.dispose(),this.target=this.small=null}targetLike(e){var t;return this.target&&this.target.color!==e.color&&this.dispose(),(t=this.target)!==null&&t!==void 0||(this.target=new ue(this.gl,e.width,e.height,{color:e.color,depth:"texture"})),this.target.resize(e.width,e.height),this.target}};var nn=class{static{u(this,"RenderStats")}constructor(){this.counts=new Map}reset(){this.counts=new Map}addEntities(e,t){for(let r of e){let n=r.getBehaviour(W);n&&!n.isEmpty&&this.add(t??n.statsGroup,1,n.trianglesDrawn)}}add(e,t,r){if(!t)return;let n=this.counts.get(e);n?(n.draws+=t,n.triangles+=r):this.counts.set(e,{draws:t,triangles:r})}get groups(){return[...this.counts].map(([e,t])=>({name:e,...t})).sort((e,t)=>t.triangles-e.triangles)}get total(){let e={draws:0,triangles:0};for(let t of this.counts.values())e.draws+=t.draws,e.triangles+=t.triangles;return e}};var gs=G.sphere(),Qr=class{static{u(this,"ShadowCasters")}static among(e){return e.filter(t=>{let r=t.active&&t.show?t.getBehaviour(W):void 0;return!!r&&r.castShadows&&r.renderLayer!==re.SKYBOX})}static reaching(e,t,r){let n=t.map(s=>{let o=new Float32Array(24);return G.frustumPlanes(s.matrix,o),o});return e.filter(s=>{let o=s.getBehaviour(W);return!o||(o.prepareShadows(n,r),o.isEmpty)?!1:!o.worldBounds(gs)||n.some(a=>G.sphereInFrustum(a,gs.center,gs.radius))})}};var Re=class i{static{u(this,"SortingLayers")}static get names(){return i._names}static set(e){let t=[...new Set(e.map(r=>r.trim()).filter(Boolean))];t.includes(i.DEFAULT)||t.unshift(i.DEFAULT),i._names=t}static indexOf(e){let t=i._names.indexOf(e);return t>=0?t:i._names.indexOf(i.DEFAULT)}static drawOrder(e,t){let r=i.SPAN/2,n=Math.max(-r,Math.min(r-1,Math.round(t)));return i.indexOf(e)*i.SPAN+n}};Re.DEFAULT="Default";Re.SPAN=65536;Re._names=[Re.DEFAULT];var Mr=class extends X{static{u(this,"SpriteMesh")}constructor(e=1,t=1,r=[.5,.5]){let n=-r[0]*e,s=n+e,o=-r[1]*t,a=o+t,l=[[n,o,0],[s,o,0],[s,a,0],[n,a,0]],h=[0,0,1],c=[[0,1],[1,1],[1,0],[0,0]];super(l,[h,h,h,h],c,[0,1,2,0,2,3])}};var Xe=class{static{u(this,"SpriteSheet")}static frameCount(e,t){return Math.max(1,Math.floor(e))*Math.max(1,Math.floor(t))}static frameSize(e,t,r,n){return[e/Math.max(1,Math.floor(r)),t/Math.max(1,Math.floor(n))]}static frameUv(e,t,r,n=!1,s=!1,o=0){let a=Math.max(1,Math.floor(e)),l=Math.max(1,Math.floor(t)),h=a*l,c=(Math.floor(r)%h+h)%h,d=c%a,f=Math.floor(c/a),m=1/a,p=1/l,v=m*o,g=p*o,_=m-2*v,T=p-2*g;return{scale:[n?-_:_,s?-T:T],offset:[n?(d+1)*m-v:d*m+v,s?(f+1)*p-g:f*p+g]}}};Xe.EDGE_INSET=.001;var da=["textureUri","pixelsPerUnit","columns","rows","frame","flipX","flipY","pixelArt","lit","castShadows2D","sortingLayer","orderInLayer"],sn=class i extends _e{static{u(this,"SpriteRendererBehaviour")}static instanciate(e){return new i(e)}constructor(e){super(e),this._className="SpriteRendererBehaviour",this.textureUri="",this.pixelsPerUnit=100,this.pivot=[.5,.5],this.columns=1,this.rows=1,this.frame=0,this.flipX=!1,this.flipY=!1,this.pixelArt=!1,this.lit=!1,this.castShadows2D=!1,this.sortingLayer=Re.DEFAULT,this.orderInLayer=0,this.loadedUri=null,this.meshKey="",this.renderLayer=re.TRANSPARENT,this.enableCullFace=!1,this.writeToDephBuffer=!1,this.castShadows=!1,this.receiveShadows=!1,this.inReflections=!1,this.mesh=new Se,this.mesh.meshData=new Mr,this.shader=new ge(e,new De),this._serializationIgnoreKeys.push("loadedUri","meshKey")}get material(){return this.shader.material}get texture(){var e,t;return(t=(e=this.material)===null||e===void 0?void 0:e.mainTex)!==null&&t!==void 0?t:null}get frameCount(){return Xe.frameCount(this.columns,this.rows)}get size(){let e=this.texture;if(!e?.isImageLoaded||!e.width)return[1,1];let[t,r]=Xe.frameSize(e.width,e.height,this.columns,this.rows),n=this.pixelsPerUnit>0?this.pixelsPerUnit:100;return[t/n,r/n]}get drawOrder(){return Re.drawOrder(this.sortingLayer,this.orderInLayer)}get serializesMesh(){return!1}beforeRender(){super.beforeRender(),this.sync()}draw(){this.sync(),super.draw()}sync(){this.shader instanceof ge&&(this.shader.lit=this.lit),this.loadedUri!==this.textureUri&&this.loadTexture();let e=this.texture;e?.isImageLoaded&&this.applyFilter(e);let[t,r]=this.size,n=`${t}|${r}|${this.pivot[0]}|${this.pivot[1]}`;n!==this.meshKey&&this.rebuildMesh(t,r,n);let s=Xe.frameUv(this.columns,this.rows,this.frame,this.flipX,this.flipY,Xe.EDGE_INSET);this.material.uvScale.set(s.scale[0],s.scale[1]),this.material.uvOffset.set(s.offset[0],s.offset[1])}loadTexture(){let e=this.textureUri;if(this.loadedUri=e,!!this._gl){if(!e){this.material.mainTex=void 0;return}O.for(this._gl).getTexture(e).then(t=>{this.textureUri===e&&(this.material.mainTex=t)}).catch(t=>console.error(`SpriteRenderer: cannot load ${e}`,t))}}applyFilter(e){let t=this.pixelArt?ne.NEAREST:ne.LINEAR,r=this.pixelArt?ne.NEAREST:ne.LINEAR_MIPMAP_LINEAR;e.magFilter===t&&e.minFilter===r||(e.minFilter=r,e.magFilter=t,e.setTextureParameters())}rebuildMesh(e,t,r){var n;if(this.meshKey=r,this.mesh.meshData=new Mr(e,t,this.pivot),!this._initialized||!(!((n=this.shader)===null||n===void 0)&&n._shaderProgram))return;let s=this.shader.buffers;for(let o of["position","normal","uv","tangent","bitangent","indices"]){let a=s[o];a&&this._gl.deleteBuffer(a)}this.shader.initBuffers(this._gl,this.mesh.meshData)}toJsonObject(){let e=super.toJsonObject();for(let t of da)e[t]=this[t];return e.pivot=[...this.pivot],e}fromJson(e){var t,r;super.fromJson(e),this.shader instanceof ge||(this.shader=new ge(this._gl,(r=(t=this.shader)===null||t===void 0?void 0:t.material)!==null&&r!==void 0?r:new De));let n=this;for(let s of da)e[s]!==void 0&&e[s]!==null&&(n[s]=e[s]);Array.isArray(e.pivot)&&(this.pivot=[Number(e.pivot[0]),Number(e.pivot[1])]),this.mesh=new Se,this.mesh.meshData=new Mr,this.meshKey="",this.loadedUri=null}};var vt;(function(i){i.Dynamic="dynamic",i.Fixed="fixed",i.Kinematic="kinematic"})(vt||(vt={}));var on=class i extends ee{static{u(this,"RigidBodyBehaviour")}static instanciate(){return new i}constructor(){super(),this._className="RigidBodyBehaviour",this.bodyType=vt.Dynamic,this.mass=0,this.linearDamping=0,this.angularDamping=.05,this.ccd=!1,this.gravityScale=1,this.canSleep=!0,this.freezePosition=[!1,!1,!1],this.freezeRotation=[!1,!1,!1],this.world=null,this._handle=-1,this._position=x.create(),this._rotation=L.create(),this._prevPosition=x.create(),this._prevRotation=L.create(),this._serializationIgnoreKeys.push("world","_handle","_position","_rotation","_prevPosition","_prevRotation")}initialize(){var e,t,r,n;return(e=this.world)!==null&&e!==void 0||(this.world=We.main),!this.world&&(!((r=(t=this.parent)===null||t===void 0?void 0:t.scene)===null||r===void 0)&&r.isRunning)&&console.warn("RigidBodyBehaviour: no PhysicsWorld; create one before adding bodies."),(n=this.world)===null||n===void 0||n._addBody(this),super.initialize()}destroy(){var e;(e=this.world)===null||e===void 0||e._removeBody(this)}get created(){return this._handle>=0}get isSleeping(){return this.backend()?this.backend().isSleeping(this._handle):!1}wakeUp(){var e;(e=this.backend())===null||e===void 0||e.wakeUp(this._handle)}getLinearVelocity(e=x.create()){var t,r;return(r=(t=this.backend())===null||t===void 0?void 0:t.getLinearVelocity(this._handle,e))!==null&&r!==void 0?r:x.zero(e)}setLinearVelocity(e){var t;(t=this.backend())===null||t===void 0||t.setLinearVelocity(this._handle,e)}getAngularVelocity(e=x.create()){var t,r;return(r=(t=this.backend())===null||t===void 0?void 0:t.getAngularVelocity(this._handle,e))!==null&&r!==void 0?r:x.zero(e)}setAngularVelocity(e){var t;(t=this.backend())===null||t===void 0||t.setAngularVelocity(this._handle,e)}freeze(e,t){this.freezePosition=[...e],this.freezeRotation=[...t];let r=this.backend();if(!r)return;let n=u((s,o)=>x.fromValues(o[0]?0:s[0],o[1]?0:s[1],o[2]?0:s[2]),"still");r.setFrozenAxes(this._handle,e,t),this.bodyType===vt.Dynamic&&(r.setLinearVelocity(this._handle,n(this.getLinearVelocity(),e)),r.setAngularVelocity(this._handle,n(this.getAngularVelocity(),t)))}applyImpulse(e,t){var r;(r=this.backend())===null||r===void 0||r.applyImpulse(this._handle,e,t)}applyTorqueImpulse(e){var t;(t=this.backend())===null||t===void 0||t.applyTorqueImpulse(this._handle,e)}addForce(e){var t;(t=this.backend())===null||t===void 0||t.addForce(this._handle,e)}resetForces(){var e;(e=this.backend())===null||e===void 0||e.resetForces(this._handle)}teleport(e,t=this.transform.worldRotationQuat){this.transform.worldPosition=e,this.transform.worldRotationQuat=t;let r=this.backend();r&&(r.setBodyPose(this._handle,e,t),this._resetPose(e,t))}_resetPose(e,t){x.copy(this._position,e),x.copy(this._prevPosition,e),L.copy(this._rotation,t),L.copy(this._prevRotation,t)}backend(){return this.world?(this._handle<0&&this.world.flush(),this._handle>=0?this.world._backendWorld():null):null}toJsonObject(){return{...super.toJsonObject(),...this.serializeAutomatically(),freezePosition:[...this.freezePosition],freezeRotation:[...this.freezeRotation]}}fromJson(e){super.fromJson(e);let{freezePosition:t,freezeRotation:r,...n}=e;this.deserializeAutomatically(n),this.freezePosition=i.readAxes(t),this.freezeRotation=i.readAxes(r)}static readAxes(e){let t=Array.isArray(e)?e:[];return[t[0]===!0,t[1]===!0,t[2]===!0]}};var We=class i extends ee{static{u(this,"PhysicsWorld")}constructor(e,t={}){var r,n,s,o,a;super(),this._className="PhysicsWorld",this.timeScale=1,this.paused=!1,this.accumulator=0,this.bodies=new Set,this.pendingBodies=new Set,this.pendingColliders=new Set,this.colliders=new Map,this.contactListeners=new Set,this.forceListeners=new Set,this.stepListeners=new Set,this.gone=!1,this.backend=e,this._gravity=x.fromValues(...(r=t.gravity)!==null&&r!==void 0?r:[0,-9.81,0]),this.fixedTimeStep=(n=t.fixedTimeStep)!==null&&n!==void 0?n:1/60,this.maxSubSteps=(s=t.maxSubSteps)!==null&&s!==void 0?s:5,this.interpolate=(o=t.interpolate)!==null&&o!==void 0?o:!0,this.world=e.createWorld(this._gravity),(a=i.main)!==null&&a!==void 0||(i.main=this),this._serializationIgnoreKeys.push("backend","world","bodies","pendingBodies","pendingColliders","colliders","contactListeners","forceListeners","stepListeners","accumulator","gone")}get gravity(){return x.clone(this._gravity)}set gravity(e){x.copy(this._gravity,e),this.world.setGravity(this._gravity)}onContact(e){return this.contactListeners.add(e),()=>this.contactListeners.delete(e)}onContactForce(e){return this.forceListeners.add(e),()=>this.forceListeners.delete(e)}onBeforeStep(e){return this.stepListeners.add(e),()=>this.stepListeners.delete(e)}step(e){let t=this.fixedTimeStep;this.accumulator+=Math.max(0,e)*this.timeScale;let r=0;for(;this.accumulator>=t-1e-9&&r<this.maxSubSteps;)this.stepOnce(),this.accumulator=Math.max(0,this.accumulator-t),r++;r===this.maxSubSteps&&(this.accumulator=Math.min(this.accumulator,t)),this.writeTransforms(this.interpolate?this.accumulator/t:1)}stepOnce(){this.flush();for(let e of this.stepListeners)e(this.fixedTimeStep);for(let e of this.bodies)e.bodyType===vt.Kinematic&&e.transform&&this.world.setKinematicTarget(e._handle,e.transform.worldPosition,e.transform.worldRotationQuat);this.world.step(this.fixedTimeStep);for(let e of this.bodies)e.bodyType===vt.Dynamic&&(x.copy(e._prevPosition,e._position),L.copy(e._prevRotation,e._rotation),this.world.getBodyPose(e._handle,e._position,e._rotation));this.dispatchEvents(),this.writeTransforms(1)}flush(){for(let t of this.pendingBodies)this.createBody(t);if(this.pendingBodies.clear(),!this.pendingColliders.size)return;let e=new Map;for(let t of this.pendingColliders){let r=i.findBody(t.parent),n=r&&r._handle>=0?r:null;e.has(n)||e.set(n,[]),e.get(n).push(t)}this.pendingColliders.clear();for(let[t,r]of e)for(let n of r)this.createCollider(n,t,t&&t.mass>0?t.mass/r.length:0)}raycast(e,t,r=1e3,n=!0,s=null){let o=s?[...this.colliders].filter(([,h])=>h.parent===s).map(([h])=>h):void 0,a=this.world.raycast(e,t,r,n,o),l=a&&this.colliders.get(a.collider);return!a||!l?null:{collider:l,entity:l.parent,distance:a.distance,point:a.point,normal:a.normal}}beforeUpdate(e){this.paused||this.step(e)}afterUpdate(){}beforeDraw(){}afterDraw(){}destroy(){if(!this.gone){this.gone=!0;for(let e of this.bodies)e._handle=-1;for(let e of this.colliders.values())e._handle=-1;this.bodies.clear(),this.colliders.clear(),this.pendingBodies.clear(),this.pendingColliders.clear(),this.world.destroy(),i.main===this&&(i.main=null)}}_backendWorld(){return this.world}_addBody(e){e._handle<0&&this.pendingBodies.add(e)}_removeBody(e){if(this.pendingBodies.delete(e),!(e._handle<0)){for(let[t,r]of this.colliders)r._body===e&&(this.colliders.delete(t),r._handle=-1,r._body=null);this.world.removeBody(e._handle),this.bodies.delete(e),e._handle=-1}}_addCollider(e){e._handle<0&&this.pendingColliders.add(e)}_removeCollider(e){this.pendingColliders.delete(e),!(e._handle<0)&&(this.world.removeCollider(e._handle),this.colliders.delete(e._handle),e._handle=-1,e._body=null)}createBody(e){let t=e.transform;if(!t)return;let r=t.worldPosition,n=t.worldRotationQuat;e._handle=this.world.createBody({type:e.bodyType,position:r,rotation:n,linearDamping:e.linearDamping,angularDamping:e.angularDamping,ccd:e.ccd,gravityScale:e.gravityScale,canSleep:e.canSleep,freezePosition:e.freezePosition,freezeRotation:e.freezeRotation}),e._resetPose(r,n),this.bodies.add(e)}createCollider(e,t,r){let n=e.transform;if(!n)return;let s=n.worldScale,o=n.worldRotationQuat,a=x.transformQuat(x.create(),x.mul(x.create(),x.fromValues(e.offset[0],e.offset[1],e.offset[2]),s),o),l=x.add(x.create(),n.worldPosition,a),h=l,c=o;if(t){let f=L.invert(L.create(),t._rotation);h=x.transformQuat(x.create(),x.sub(x.create(),l,t._position),f),c=L.mul(L.create(),f,o)}let d={shape:i.scaleShape(e.shape,s),position:h,rotation:c,friction:e.friction,restitution:e.restitution,density:e.density,mass:e.mass>0?e.mass:r,sensor:e.sensor,contactEvents:e.contactEvents,contactForceThreshold:e.contactForceThreshold};e._handle=this.world.createCollider(d,t?t._handle:null),e._body=t,this.colliders.set(e._handle,e)}writeTransforms(e){let t=x.create(),r=L.create();for(let n of this.bodies)n.bodyType!==vt.Dynamic||!n.transform||(e>=1?(x.copy(t,n._position),L.copy(r,n._rotation)):(x.lerp(t,n._prevPosition,n._position,e),L.slerp(r,n._prevRotation,n._rotation,e)),n.transform.worldPosition=t,n.transform.worldRotationQuat=r)}dispatchEvents(){this.world.drainEvents((e,t,r)=>{var n,s;let o=this.colliders.get(e),a=this.colliders.get(t);if(!o||!a)return;let l={a:o,b:a,started:r};(n=o.onContact)===null||n===void 0||n.call(o,l,a),(s=a.onContact)===null||s===void 0||s.call(a,l,o);for(let h of this.contactListeners)h(l)},(e,t,r)=>{let n=this.colliders.get(e),s=this.colliders.get(t);if(!n||!s)return;let o={a:n,b:s,force:r};for(let a of this.forceListeners)a(o)})}static findBody(e){var t,r;for(let n=e?.transform;n;n=(t=n.parent)!==null&&t!==void 0?t:void 0){let s=(r=n.parentEntity)===null||r===void 0?void 0:r.getBehaviour(on);if(s)return s}return null}static scaleShape(e,t){let r=Math.abs(t[0]),n=Math.abs(t[1]),s=Math.abs(t[2]);switch(e.type){case"sphere":return{type:"sphere",radius:e.radius*Math.max(r,n,s)};case"box":return{type:"box",halfExtents:[e.halfExtents[0]*r,e.halfExtents[1]*n,e.halfExtents[2]*s]};case"capsule":case"cylinder":return{type:e.type,halfHeight:e.halfHeight*n,radius:e.radius*Math.max(r,s)};case"convexHull":return{type:"convexHull",points:e.points.map((o,a)=>o*[r,n,s][a%3])};case"trimesh":return{type:"trimesh",vertices:e.vertices.map((o,a)=>o*[r,n,s][a%3]),indices:e.indices};case"heightfield":return{type:"heightfield",rows:e.rows,cols:e.cols,size:[e.size[0]*r,e.size[1]*s],heights:n===1?e.heights:Array.from(e.heights,o=>o*n)}}}};We.main=null;var Rr=class i extends ee{static{u(this,"ColliderBehaviour")}static instanciate(){return new i}constructor(e){super(),this._className="ColliderBehaviour",this.shape={type:"box",halfExtents:[.5,.5,.5]},this.offset=[0,0,0],this.friction=.5,this.restitution=0,this.density=1,this.mass=0,this.sensor=!1,this.contactEvents=!1,this.contactForceThreshold=-1,this.world=null,this._handle=-1,this._body=null,e&&(this.shape=e),this._serializationIgnoreKeys.push("world","onContact","_handle","_body")}initialize(){var e,t,r,n;return(e=this.world)!==null&&e!==void 0||(this.world=We.main),!this.world&&(!((r=(t=this.parent)===null||t===void 0?void 0:t.scene)===null||r===void 0)&&r.isRunning)&&console.warn("ColliderBehaviour: no PhysicsWorld; create one before adding colliders."),(n=this.world)===null||n===void 0||n._addCollider(this),super.initialize()}destroy(){var e;(e=this.world)===null||e===void 0||e._removeCollider(this)}get body(){return this._body}toJsonObject(){return{...super.toJsonObject(),...this.serializeAutomatically(),shape:i.plainShape(this.shape),offset:[...this.offset]}}fromJson(e){super.fromJson(e);let{shape:t,offset:r,...n}=e;this.deserializeAutomatically(n),t&&typeof t=="object"&&"type"in t&&(this.shape=i.plainShape(t)),Array.isArray(r)&&r.length===3&&(this.offset=[...r])}static plainShape(e){let t={};for(let[r,n]of Object.entries(e))t[r]=ArrayBuffer.isView(n)||Array.isArray(n)?Array.from(n):n;return t}};var Zr=class i{static{u(this,"TileGrid")}constructor(e=16,t=16,r=new Array(e*t).fill(-1)){this.width=e,this.height=t,this.tiles=r,r.length!==e*t&&(this.tiles=i.fit(r,e,t,e,t))}inside(e,t){return e>=0&&t>=0&&e<this.width&&t<this.height}get(e,t){return this.inside(e,t)?this.tiles[t*this.width+e]:-1}set(e,t,r){if(!this.inside(e,t))return!1;let n=t*this.width+e,s=r<0?-1:Math.floor(r);return this.tiles[n]===s?!1:(this.tiles[n]=s,!0)}resize(e,t){let r=Math.max(1,Math.floor(e)),n=Math.max(1,Math.floor(t));this.tiles=i.fit(this.tiles,this.width,this.height,r,n),this.width=r,this.height=n}static fit(e,t,r,n,s){var o;let a=new Array(n*s).fill(-1);for(let l=0;l<Math.min(s,r);l++)for(let h=0;h<Math.min(n,t);h++)a[l*n+h]=(o=e[l*t+h])!==null&&o!==void 0?o:-1;return a}mesh(e,t,r){let n=[],s=[],o=[],a=[],l=[0,0,1];for(let h=0;h<this.height;h++)for(let c=0;c<this.width;c++){let d=this.get(c,h);if(d<0)continue;let{scale:f,offset:m}=Xe.frameUv(t,r,d,!1,!1,Xe.EDGE_INSET),p=m[0],v=m[1],g=p+f[0],_=v+f[1],T=c*e,w=h*e,b=T+e,E=w+e,A=n.length;n.push([T,w,0],[b,w,0],[b,E,0],[T,E,0]),s.push(l,l,l,l),o.push([p,_],[g,_],[g,v],[p,v]),a.push(A,A+1,A+2,A,A+2,A+3)}return new X(n,s,o,a)}solidRects(){let e=new Map,t=[];for(let r=0;r<this.height;r++){let n=[];for(let o=0;o<this.width;o++){if(this.get(o,r)<0)continue;let a=o;for(;o+1<this.width&&this.get(o+1,r)>=0;)o++;n.push({x:a,y:r,width:o-a+1,height:1})}let s=new Map;for(let o of n){let a=`${o.x}:${o.width}`,l=e.get(a);l?(l.height++,e.delete(a),s.set(a,l)):s.set(a,o)}for(let o of e.values())t.push(o);e.clear();for(let[o,a]of s)e.set(o,a)}return t.push(...e.values()),t.sort((r,n)=>r.y-n.y||r.x-n.x)}};var fa=["tilesetUri","columns","rows","tileSize","pixelArt","lit","castShadows2D","solid","sortingLayer","orderInLayer"],an=class i extends _e{static{u(this,"TilemapBehaviour")}static instanciate(e){return new i(e)}constructor(e){super(e),this._className="TilemapBehaviour",this.tilesetUri="",this.columns=8,this.rows=8,this.tileSize=1,this.pixelArt=!0,this.lit=!1,this.castShadows2D=!1,this.solid=!0,this.sortingLayer=Re.DEFAULT,this.orderInLayer=0,this.grid=new Zr,this.loadedUri=null,this.builtKey="",this.version=0,this.colliders=[],this.renderLayer=re.TRANSPARENT,this.enableCullFace=!1,this.writeToDephBuffer=!1,this.castShadows=!1,this.receiveShadows=!1,this.inReflections=!1,this.mesh=new Se,this.mesh.meshData=this.grid.mesh(this.tileSize,this.columns,this.rows),this.shader=new ge(e,new De),this._serializationIgnoreKeys.push("loadedUri","builtKey","version","colliders","grid")}get material(){return this.shader.material}get texture(){var e,t;return(t=(e=this.material)===null||e===void 0?void 0:e.mainTex)!==null&&t!==void 0?t:null}get drawOrder(){return Re.drawOrder(this.sortingLayer,this.orderInLayer)}get serializesMesh(){return!1}setTile(e,t,r){let n=this.grid.set(e,t,r);return n&&this.version++,n}getTile(e,t){return this.grid.get(e,t)}refresh(){this.version++}cellAt(e,t){let r=Math.floor(e/this.tileSize),n=Math.floor(t/this.tileSize);return this.grid.inside(r,n)?[r,n]:null}prepareView(e,t){super.prepareView(e,t),this.sync()}beforeRender(){super.beforeRender(),this.sync()}draw(){this.sync(),super.draw()}update(e){super.update(e),this.solid&&!this.colliders.length&&We.main&&this.grid.tiles.some(t=>t>=0)&&this.buildColliders()}destroy(){this.dropColliders(),super.destroy()}sync(){this.shader instanceof ge&&(this.shader.lit=this.lit),this.loadedUri!==this.tilesetUri&&this.loadTexture();let e=this.texture;e?.isImageLoaded&&this.applyFilter(e);let t=`${this.version}|${this.tileSize}|${this.columns}|${this.rows}|${this.grid.width}|${this.grid.height}`;t!==this.builtKey&&this.rebuildMesh(t)}loadTexture(){let e=this.tilesetUri;this.loadedUri=e,!(!this._gl||!e)&&O.for(this._gl).getTexture(e).then(t=>{this.tilesetUri===e&&(this.material.mainTex=t)}).catch(t=>console.error(`Tilemap: cannot load ${e}`,t))}applyFilter(e){let t=this.pixelArt?ne.NEAREST:ne.LINEAR,r=this.pixelArt?ne.NEAREST:ne.LINEAR_MIPMAP_LINEAR;e.magFilter===t&&e.minFilter===r||(e.minFilter=r,e.magFilter=t,e.setTextureParameters())}rebuildMesh(e){var t;if(this.builtKey=e,this.mesh.meshData=this.grid.mesh(this.tileSize,this.columns,this.rows),!this._initialized||!(!((t=this.shader)===null||t===void 0)&&t._shaderProgram))return;let r=this.shader.buffers;for(let n of["position","normal","uv","tangent","bitangent","indices"]){let s=r[n];s&&this._gl.deleteBuffer(s)}this.shader.initBuffers(this._gl,this.mesh.meshData)}get isEmpty(){var e,t,r;return!(!((r=(t=(e=this.mesh)===null||e===void 0?void 0:e.meshData)===null||t===void 0?void 0:t.indices)===null||r===void 0)&&r.length)}buildColliders(){let e=this.tileSize;for(let t of this.grid.solidRects()){let r=new Rr({type:"box",halfExtents:[t.width*e/2,t.height*e/2,e/2]});r.offset=[(t.x+t.width/2)*e,(t.y+t.height/2)*e,0],r.parent=this.parent,r.initialize(),this.colliders.push(r)}}dropColliders(){for(let e of this.colliders)e.destroy();this.colliders=[]}toJsonObject(){let e=super.toJsonObject();for(let t of fa)e[t]=this[t];return e.grid={width:this.grid.width,height:this.grid.height,tiles:[...this.grid.tiles]},e}fromJson(e){var t,r;super.fromJson(e),this.shader instanceof ge||(this.shader=new ge(this._gl,(r=(t=this.shader)===null||t===void 0?void 0:t.material)!==null&&r!==void 0?r:new De));let n=this;for(let o of fa)e[o]!==void 0&&e[o]!==null&&(n[o]=e[o]);let s=e.grid;s&&typeof s=="object"&&(this.grid=new Zr(Number(s.width)||16,Number(s.height)||16,Array.isArray(s.tiles)?s.tiles.map(Number):void 0)),this.mesh=new Se,this.mesh.meshData=this.grid.mesh(this.tileSize,this.columns,this.rows),this.builtKey="",this.loadedUri=null}};var gt=class i{static{u(this,"ShapePath")}static outline(e,t,r,n=8){let s=i.distinct(e,t);if(!r||s.length<3)return s.map(c=>[c[0],c[1]]);let o=s.length,a=[],l=u(c=>t?s[(c+o)%o]:s[Math.max(0,Math.min(o-1,c))],"at"),h=t?o:o-1;for(let c=0;c<h;c++){let d=l(c-1),f=l(c),m=l(c+1),p=l(c+2);for(let v=0;v<n;v++)a.push(i.catmullRom(d,f,m,p,v/n))}return t||a.push([s[o-1][0],s[o-1][1]]),a}static area(e){let t=0;for(let r=0,n=e.length;r<n;r++){let s=e[r],o=e[(r+1)%n];t+=s[0]*o[1]-o[0]*s[1]}return t}static distinct(e,t){let r=[];for(let n of e){let s=r[r.length-1];(!s||Math.hypot(n[0]-s[0],n[1]-s[1])>1e-6)&&r.push([n[0],n[1]])}return t&&r.length>1&&Math.hypot(r[0][0]-r[r.length-1][0],r[0][1]-r[r.length-1][1])<=1e-6&&r.pop(),r}static catmullRom(e,t,r,n,s){let o=s*s,a=o*s,l=u((h,c,d,f)=>.5*(2*c+(d-h)*s+(2*h-5*c+4*d-f)*o+(3*c-h-3*d+f)*a),"f");return[l(e[0],t[0],r[0],n[0]),l(e[1],t[1],r[1],n[1])]}};var ei=class i{static{u(this,"ShapeFill")}static triangulate(e){let t=e.length;if(t<3)return[];let r=[...Array(t).keys()];gt.area(e)<0&&r.reverse();let n=[],s=0;for(;r.length>3&&s++<t*t;){let o=!1;for(let a=0;a<r.length;a++){let l=r[(a+r.length-1)%r.length],h=r[a],c=r[(a+1)%r.length];if(i.isEar(e,r,l,h,c)){n.push(l,h,c),r.splice(a,1),o=!0;break}}if(!o)break}return r.length===3&&i.cross(e[r[0]],e[r[1]],e[r[2]])>0&&n.push(r[0],r[1],r[2]),n}static isEar(e,t,r,n,s){let o=e[r],a=e[n],l=e[s];if(i.cross(o,a,l)<=1e-12)return!1;for(let h of t)if(!(h===r||h===n||h===s)&&i.inside(e[h],o,a,l))return!1;return!0}static cross(e,t,r){return(t[0]-e[0])*(r[1]-e[1])-(t[1]-e[1])*(r[0]-e[0])}static inside(e,t,r,n){return i.cross(t,r,e)>=0&&i.cross(r,n,e)>=0&&i.cross(n,t,e)>=0}};var md=[0,0,1],ma=[0,0,-1],ti=class i{static{u(this,"SpriteShapeMesh")}static build(e,t){let r=[],n=[],s=[],o=[],a=i.oriented(e,t.closed);if(t.closed&&t.fill&&a.length>=3){let h=t.fillScale>0?t.fillScale:1;for(let c of a)r.push([c[0],c[1],0]),n.push(md),s.push([c[0]/h,-c[1]/h]);o.push(...ei.triangulate(a))}t.edgeWidth>0&&i.strip(a,t.closed,t.edgeWidth,t.edgeLength,r,n,s,o);let l=new X(r,n,s,o);return l.providedNormals=!0,l}static collider(e,t,r){let n=i.oriented(e,t),s=[],o=[];if(t&&n.length>=3){for(let a of n)s.push([a[0],a[1],0]);o.push(...ei.triangulate(n))}else i.strip(n,!1,Math.max(r,.1),1,s,[],[],o);return{vertices:s.flatMap(a=>[a[0],a[1],a[2]]),indices:o}}static oriented(e,t){let r=gt.distinct(e,t);return t&&gt.area(r)<0?r.reverse():r}static strip(e,t,r,n,s,o,a,l){let h=e.length;if(h<2)return;let c=t?h+1:h,d=u(v=>e[v%h],"at"),f=t?-1:1,m=n>0?n:r,p=0;for(let v=0;v<c;v++){let g=d(v);v>0&&(p+=Math.hypot(g[0]-d(v-1)[0],g[1]-d(v-1)[1]));let[_,T]=i.miter(e,v%h,t),w=_*f*r/2,b=T*f*r/2,E=s.length,A=p/m;s.push([g[0]+w,g[1]+b,0],[g[0]-w,g[1]-b,0]),o.push(ma,ma),a.push([A,0],[A,1]),v>0&&l.push(E-2,E,E-1,E-1,E,E+1)}}static miter(e,t,r){let n=e.length,s=t>0?e[t-1]:r?e[n-1]:null,o=t<n-1?e[t+1]:r?e[0]:null,a=e[t],l=u((g,_)=>{let T=_[0]-g[0],w=_[1]-g[1],b=Math.hypot(T,w)||1;return[-w/b,T/b]},"left"),h=s?l(s,a):null,c=o?l(a,o):null;if(!h)return c;if(!c)return h;let d=h[0]+c[0],f=h[1]+c[1],m=Math.hypot(d,f);if(m<1e-6)return c;let p=[d/m,f/m],v=Math.min(2,1/Math.max(.5,p[0]*c[0]+p[1]*c[1]));return[p[0]*v,p[1]*v]}};var pa=["fillUri","edgeUri","closed","fill","smooth","smoothSteps","fillScale","edgeWidth","pixelArt","lit","castShadows2D","solid","sortingLayer","orderInLayer"],ri=class i extends _e{static{u(this,"SpriteShapeBehaviour")}static instanciate(e){return new i(e)}constructor(e){super(e),this._className="SpriteShapeBehaviour",this.points=[[-2,-1],[2,-1],[2,1],[-2,1]],this.closed=!0,this.fill=!0,this.smooth=!1,this.smoothSteps=8,this.fillUri="",this.fillScale=2,this.edgeUri="",this.edgeWidth=.5,this.pixelArt=!1,this.lit=!1,this.castShadows2D=!1,this.solid=!0,this.sortingLayer=Re.DEFAULT,this.orderInLayer=0,this.loadedFill=null,this.loadedEdge=null,this.builtKey="",this.version=0,this.colliders=[],this.renderLayer=re.TRANSPARENT,this.enableCullFace=!1,this.writeToDephBuffer=!1,this.castShadows=!1,this.receiveShadows=!1,this.inReflections=!1,this.mesh=new Se,this.mesh.meshData=this.buildMesh(),this.shader=new ge(e,new De),this._serializationIgnoreKeys.push("loadedFill","loadedEdge","builtKey","version","colliders","points")}get material(){return this.shader.material}get spriteShader(){return this.shader}get outline(){return gt.outline(this.points,this.closed,this.smooth,Math.max(1,Math.round(this.smoothSteps)))}get drawOrder(){return Re.drawOrder(this.sortingLayer,this.orderInLayer)}get serializesMesh(){return!1}get isEmpty(){var e,t,r;return!(!((r=(t=(e=this.mesh)===null||e===void 0?void 0:e.meshData)===null||t===void 0?void 0:t.indices)===null||r===void 0)&&r.length)}refresh(){this.version++}prepareView(e,t){super.prepareView(e,t),this.sync()}beforeRender(){super.beforeRender(),this.sync()}draw(){this.sync(),super.draw()}update(e){super.update(e),this.solid&&!this.colliders.length&&We.main&&this.points.length>=2&&this.buildColliders()}destroy(){this.dropColliders(),super.destroy()}sync(){var e;let t=this.spriteShader;t instanceof ge&&(t.lit=this.lit),this.loadedFill!==this.fillUri&&this.loadFill(),this.loadedEdge!==this.edgeUri&&this.loadEdge();let r=(e=this.material)===null||e===void 0?void 0:e.mainTex,n=t?.edgeTex;r?.isImageLoaded&&this.applyFilter(r),n?.isImageLoaded&&this.applyFilter(n);let s=[this.version,JSON.stringify(this.points),this.closed,this.fill,this.smooth,this.smoothSteps,this.fillScale,this.edgeUri?this.edgeWidth:0,this.edgeLength].join("|");s!==this.builtKey&&this.rebuildMesh(s)}get edgeLength(){var e;let t=(e=this.spriteShader)===null||e===void 0?void 0:e.edgeTex,r=t?.isImageLoaded&&t.height>0?t.width/t.height:1;return this.edgeWidth*r}buildMesh(){return ti.build(this.outline,{closed:this.closed,fill:this.fill,fillScale:this.fillScale,edgeWidth:this.edgeUri?this.edgeWidth:0,edgeLength:this.edgeLength})}loadFill(){let e=this.fillUri;if(this.loadedFill=e,!!this._gl){if(!e){this.material.mainTex=void 0;return}O.for(this._gl).getTexture(e).then(t=>{this.fillUri===e&&(this.material.mainTex=t)}).catch(t=>console.error(`SpriteShape: cannot load ${e}`,t))}}loadEdge(){let e=this.edgeUri;if(this.loadedEdge=e,!!this._gl){if(!e){this.spriteShader.edgeTex=null;return}O.for(this._gl).getTexture(e).then(t=>{this.edgeUri===e&&(this.spriteShader.edgeTex=t)}).catch(t=>console.error(`SpriteShape: cannot load ${e}`,t))}}applyFilter(e){let t=this.pixelArt?ne.NEAREST:ne.LINEAR,r=this.pixelArt?ne.NEAREST:ne.LINEAR_MIPMAP_LINEAR;e.magFilter===t&&e.minFilter===r||(e.minFilter=r,e.magFilter=t,e.setTextureParameters())}rebuildMesh(e){var t;if(this.builtKey=e,this.mesh.meshData=this.buildMesh(),!this._initialized||!(!((t=this.shader)===null||t===void 0)&&t._shaderProgram))return;let r=this.shader.buffers;for(let n of["position","normal","uv","tangent","bitangent","indices"]){let s=r[n];s&&this._gl.deleteBuffer(s)}this.mesh.meshData.indices.length&&this.shader.initBuffers(this._gl,this.mesh.meshData)}buildColliders(){let{vertices:e,indices:t}=ti.collider(this.outline,this.closed&&this.fill,this.edgeUri?this.edgeWidth:0);if(!t.length)return;let r=new Rr({type:"trimesh",vertices:e,indices:t});r.parent=this.parent,r.initialize(),this.colliders.push(r)}dropColliders(){for(let e of this.colliders)e.destroy();this.colliders=[]}toJsonObject(){let e=super.toJsonObject();for(let t of pa)e[t]=this[t];return e.points=this.points.map(t=>[t[0],t[1]]),e}fromJson(e){var t,r;super.fromJson(e),this.shader instanceof ge||(this.shader=new ge(this._gl,(r=(t=this.shader)===null||t===void 0?void 0:t.material)!==null&&r!==void 0?r:new De));let n=this;for(let o of pa)e[o]!==void 0&&e[o]!==null&&(n[o]=e[o]);let s=e.points;Array.isArray(s)&&(this.points=s.filter(Array.isArray).map(o=>[Number(o[0])||0,Number(o[1])||0])),this.mesh=new Se,this.mesh.meshData=this.buildMesh(),this.builtKey="",this.loadedFill=this.loadedEdge=null}};var Ir=class{static{u(this,"Shadows2DArea")}static around(e,t){let r=0;for(let o of t)r=Math.max(r,o.range);let n=Math.min(r,e.width),s=Math.min(r,e.height);return{x:e.x-n,y:e.y-s,width:e.width+2*n,height:e.height+2*s}}static view(e,t,r,n){let s=r*(n>0?n:1);return{x:e-s,y:t-r,width:2*s,height:2*r}}static pixels(e,t){let r=e.width/Math.max(e.height,1e-6);return r>=1?[t,Math.max(1,Math.round(t/r))]:[Math.max(1,Math.round(t*r)),t]}};var ln=class{static{u(this,"Shadows2DLights")}static strengths(e){let t=new Float32Array(Et),r=new Float32Array(je),n=[],s=u((o,a)=>{e.filter(l=>l.entityType===o).slice(0,a.length).forEach((l,h)=>{var c;if(!l.castShadows||l.shadowStrength<=0)return;a[h]=Math.min(1,l.shadowStrength);let d=l.transform.worldPosition;n.push({x:d[0],y:d[1],range:(c=l.range)!==null&&c!==void 0?c:0})})},"fill");return s(H.LIGHT_POINT,t),s(H.LIGHT_SPOT,r),{point:t,spot:r,casting:n}}};var pd=1024,hn=class i{static{u(this,"Shadows2DPass")}constructor(e){this._gl=e,this._target=null,this._program=null,this._area=S.create()}render(e,t,r){ae.off();let n=ln.strengths(t);if(!n.casting.length)return;let s=i.casters(e);if(!s.length)return;let o=r.transform.worldPosition,a=r.cameraType===yt.ORTHOGRAPHIC?r.orthoSize:Math.tan(r.fieldOfView*Math.PI/360)*Math.abs(o[2]),l=Ir.around(Ir.view(o[0],o[1],a,r.aspectRatio),n.casting),[h,c]=Ir.pixels(l,pd),d=this._gl,f=this.target(h,c),m=this.program(),p=d.getParameter(d.FRAMEBUFFER_BINDING),v=d.getParameter(d.VIEWPORT);d.bindFramebuffer(d.FRAMEBUFFER,f.framebuffer),d.viewport(0,0,h,c),d.clearColor(0,0,0,0),d.clear(d.COLOR_BUFFER_BIT),d.disable(d.DEPTH_TEST),d.disable(d.CULL_FACE),d.enable(d.BLEND),d.blendEquation(d.MAX),d.useProgram(m.program),S.ortho(this._area,l.x,l.x+l.width,l.y,l.y+l.height,-1e3,1e3),d.uniformMatrix4fv(m.area,!1,this._area);for(let{entity:g,renderer:_}of s)this.draw(m,g,_);d.blendEquation(d.FUNC_ADD),d.disable(d.BLEND),d.enable(d.DEPTH_TEST),d.bindFramebuffer(d.FRAMEBUFFER,p),d.viewport(v[0],v[1],v[2],v[3]),ae.texture=f.colorTexture,ae.area=l,ae.point=n.point,ae.spot=n.spot,ae.on=!0}destroy(){var e;(e=this._target)===null||e===void 0||e.dispose(),this._target=null,this._program&&this._gl.deleteProgram(this._program.program),this._program=null,ae.off()}static casters(e){let t=[];for(let r of e){if(!r.active||!r.show)continue;let n=r.getBehaviour(W);(n instanceof sn||n instanceof an||n instanceof ri)&&n.active&&n.castShadows2D&&t.push({entity:r,renderer:n})}return t}draw(e,t,r){var n,s;let o=this._gl;r.beforeRender();let a=(n=r.shader)===null||n===void 0?void 0:n.buffers;if(!a?.position||!r.indexCount)return;o.bindBuffer(o.ARRAY_BUFFER,a.position),o.vertexAttribPointer(e.position,3,o.FLOAT,!1,0,0),o.enableVertexAttribArray(e.position);let l=r instanceof ri?null:(s=r.material)===null||s===void 0?void 0:s.mainTex,h=!!l?.glTexture&&!!a.uv&&e.uv>=0;if(h){o.bindBuffer(o.ARRAY_BUFFER,a.uv),o.vertexAttribPointer(e.uv,2,o.FLOAT,!1,0,0),o.enableVertexAttribArray(e.uv),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,l.glTexture),o.uniform1i(e.mainTex,0);let c=r.material;o.uniform2f(e.uvScale,c.uvScale.x,c.uvScale.y),o.uniform2f(e.uvOffset,c.uvOffset.x,c.uvOffset.y)}o.uniform1i(e.textured,h?1:0),o.uniformMatrix4fv(e.world,!1,t.transform.modelMatrix),a.indices&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,a.indices),o.drawElements(o.TRIANGLES,r.indexCount,r.shader.indexType,0),o.disableVertexAttribArray(e.position),h&&o.disableVertexAttribArray(e.uv)}target(e,t){return this._target?(this._target.width!==e||this._target.height!==t)&&this._target.resize(e,t):this._target=new ue(this._gl,e,t,{color:"rgba8",depth:null}),this._target}program(){if(this._program)return this._program;let e=this._gl,t=u((s,o)=>{let a=e.createShader(s);if(e.shaderSource(a,o),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw new Error(`Shadows2DPass: ${e.getShaderInfoLog(a)}`);return a},"compile"),r=e.createProgram();if(e.attachShader(r,t(e.VERTEX_SHADER,Me[C.vertex.occluder])),e.attachShader(r,t(e.FRAGMENT_SHADER,Me[C.frag.occluder])),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(`Shadows2DPass: ${e.getProgramInfoLog(r)}`);let n=u(s=>e.getUniformLocation(r,s),"uniform");return this._program={program:r,position:e.getAttribLocation(r,"a_position"),uv:e.getAttribLocation(r,"a_uv"),area:n("u_area"),world:n("u_worldMatrix"),mainTex:n("u_mainTex"),uvScale:n("u_uvScale"),uvOffset:n("u_uvOffset"),textured:n("u_textured")},this._program}};var va=S.create(),cn=new Float32Array(24),un=G.sphere(),dn=class i{static{u(this,"FrameDataBuilder")}static build(e,t,r,n=!0,s=!1){let o=t.transform.worldPosition;S.multiply(va,t.projectionMatrix,t.viewMatrix),G.frustumPlanes(va,cn);let a=[],l=[],h=new Map,c=[],d=[],f=!1,m=e.spatialIndex;m.sync(e.objects);for(let p of n&&m.enabled?m.query([cn]):e.objects){if(!p.active||!p.show)continue;let v=p.getBehaviour(W);if(!v||s&&!v.inReflections)continue;let g=v.renderLayer;if(g===re.SKYBOX){t.drawSkybox&&c.push(p);continue}if(v.castShadows&&d.push(p),v.shadowOnly||g!==re.OPAQUE&&g!==re.TRANSPARENT||(v.prepareView(cn,o),v.isEmpty))continue;let _=v.worldBounds(un);if(!(n&&_&&!G.sphereInFrustum(cn,un.center,un.radius)))if(f||(f=v.reflectsSky),g===re.TRANSPARENT)l.push({entity:p,late:0,order:v.drawOrder,distance:x.distance(p.transform.worldPosition,o)}),v.levelHeight!==null&&h.set(p,v.levelHeight);else{let T=x.distance(_?un.center:p.transform.worldPosition,o);a.push({entity:p,late:v.alphaCutoutDraw?1:0,distance:T})}}return a.sort((p,v)=>p.late-v.late||p.distance-v.distance),h.size&&i.splitByLevels(l,h,o[1]),l.sort((p,v)=>{var g,_;return p.late-v.late||((g=p.order)!==null&&g!==void 0?g:0)-((_=v.order)!==null&&_!==void 0?_:0)||v.distance-p.distance}),{camera:t,opaque:a.map(p=>p.entity),skybox:c,transparent:l.map(p=>p.entity),lights:e.lights.filter(p=>p.active&&p.show),shadowCasters:d,time:r,reflectsSky:f}}static splitByLevels(e,t,r){let n=[...t.values()];for(let s of e){if(t.has(s.entity)){s.late=1;continue}let o=s.entity.transform.worldPosition[1];s.late=n.some(a=>o<a!=r<a)?0:2}}};var fn=class i{static{u(this,"DistanceField")}static from(e,t,r,n){let s=t*r,o=new Float64Array(s),a=new Float64Array(s);for(let h=0;h<s;h++){let c=e[h]/255;o[h]=c>=1?0:c<=0?1e20:Math.max(0,.5-c)**2,a[h]=c>=1?1e20:c<=0?0:Math.max(0,c-.5)**2}i.transform(o,t,r),i.transform(a,t,r);let l=new Uint8Array(s);for(let h=0;h<s;h++){let c=Math.sqrt(o[h])-Math.sqrt(a[h]);l[h]=Math.max(0,Math.min(255,Math.round(255*(.5-c/(2*n)))))}return l}static transform(e,t,r){let n=Math.max(t,r),s=new Float64Array(n),o=new Float64Array(n+1),a=new Uint16Array(n);for(let l=0;l<t;l++)i.line(e,l,t,r,s,a,o);for(let l=0;l<r;l++)i.line(e,l*t,1,t,s,a,o)}static line(e,t,r,n,s,o,a){for(let l=0;l<n;l++)s[l]=e[t+l*r];o[0]=0,a[0]=-1e20,a[1]=1e20;for(let l=1,h=0;l<n;l++){let c;do{let d=o[h];c=(s[l]-s[d]+l*l-d*d)/(l-d)/2}while(c<=a[h]&&--h>-1);h++,o[h]=l,a[h]=c,a[h+1]=1e20}for(let l=0,h=0;l<n;l++){for(;a[h+1]<l;)h++;let c=o[h];e[t+l*r]=s[c]+(l-c)*(l-c)}}};var A2=1024;var Ut=class{static{u(this,"GlyphAtlas")}constructor(){this.pages=[],this.shelves=[],this.slots=[],this.textures=new WeakMap,this.full=!1}get pageCount(){return this.pages.length}get glyphCount(){return this.slots.length}add(e,t,r){let n=this.shelfFor(t,r);if(!n)return null;let s={page:n.page,x:n.x,y:n.y,width:t,height:r};n.x+=t;let o=this.pages[s.page];for(let a=0;a<r;a++)o.set(e.subarray(a*t,(a+1)*t),(s.y+a)*1024+s.x);return this.slots.push(s),s}texture(e){if(!this.pages.length)return null;let t=this.textures.get(e);if(t||(t={texture:e.createTexture(),pages:0,sent:0},this.textures.set(e,t)),t.sent===this.slots.length)return t.texture;if(e.bindTexture(e.TEXTURE_2D_ARRAY,t.texture),e.pixelStorei(e.UNPACK_ALIGNMENT,1),t.pages!==this.pages.length)this.allocate(e,t);else for(;t.sent<this.slots.length;t.sent++)this.send(e,this.slots[t.sent]);return e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D_ARRAY,null),t.texture}allocate(e,t){e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.R8,1024,1024,this.pages.length,0,e.RED,e.UNSIGNED_BYTE,null);for(let[r,n]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D_ARRAY,r,n);this.pages.forEach((r,n)=>e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,n,1024,1024,1,e.RED,e.UNSIGNED_BYTE,r)),t.pages=this.pages.length,t.sent=this.slots.length}send(e,t){let r=new Uint8Array(t.width*t.height),n=this.pages[t.page];for(let s=0;s<t.height;s++){let o=(t.y+s)*1024+t.x;r.set(n.subarray(o,o+t.width),s*t.width)}e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,t.x,t.y,t.page,t.width,t.height,1,e.RED,e.UNSIGNED_BYTE,r)}shelfFor(e,t){var r;if(e>1024||t>1024)return null;let n=null;for(let s of this.shelves)s.height<t||s.x+e>1024||(!n||s.height<n.height)&&(n=s);return n&&n.height<=t*1.5?n:(r=this.newShelf(t))!==null&&r!==void 0?r:n}newShelf(e){let t=Math.min(1024,Math.ceil(e/8)*8),r=this.pages.length-1,n=r<0?1024:this.shelves.reduce((o,a)=>a.page===r?Math.max(o,a.y+a.height):o,0);if(n+t>1024){if(this.pages.length>=8)return this.full||console.warn(`The glyph atlas is full (${this.slots.length} characters): new ones are not drawn.`),this.full=!0,null;this.pages.push(new Uint8Array(1024*1024)),r++,n=0}let s={page:r,y:n,height:t,x:0};return this.shelves.push(s),s}};Ut.shared=new Ut;var Nt=48,ga=8,mn=class{static{u(this,"CanvasGlyphSource")}constructor(){this.context=null,this.font=""}metrics(e){var t,r;let n=this.use(e).measureText("Mg");return{ascent:(t=n.fontBoundingBoxAscent)!==null&&t!==void 0?t:48*.9,descent:(r=n.fontBoundingBoxDescent)!==null&&r!==void 0?r:48*.25}}advance(e,t){return this.use(e).measureText(t).width}draw(e,t){let r=this.use(e),n=r.measureText(t),s=Math.floor(-n.actualBoundingBoxLeft),o=Math.ceil(n.actualBoundingBoxRight),a=Math.floor(-n.actualBoundingBoxAscent),l=Math.ceil(n.actualBoundingBoxDescent);if(o<=s||l<=a)return null;let h=8,c=o-s+h*2,d=l-a+h*2;(r.canvas.width<c||r.canvas.height<d)&&(r.canvas.width=Math.max(r.canvas.width,c),r.canvas.height=Math.max(r.canvas.height,d),this.font="",this.use(e)),r.clearRect(0,0,c,d),r.fillText(t,h-s,h-a);let f=r.getImageData(0,0,c,d).data,m=new Uint8Array(c*d);for(let p=0;p<m.length;p++)m[p]=f[p*4+3];return{left:s-h,top:a-h,width:c,height:d,coverage:m}}use(e){if(!this.context){let t=document.createElement("canvas");t.width=t.height=96,this.context=t.getContext("2d",{willReadFrequently:!0})}return this.font!==e&&(this.context.font=e,this.context.textBaseline="alphabetic",this.context.fillStyle="#fff",this.font=e),this.context}};var vd=6,gd=0,Ft=class i{static{u(this,"Font")}constructor(e){this.choice=e,this.ready=!1,this.failed=!1,this.ascent=.9,this.descent=.25,this.css="",this.glyphs=new Map,this.kernings=new Map,this.loading=this.load()}static get(e){let t=`${e.font}|${e.weight}|${e.italic}`,r=i.fonts.get(t);return r||i.fonts.set(t,r=new i({font:e.font,weight:e.weight,italic:e.italic})),r}static isFile(e){return/[/:]|\.(ttf|otf|woff2?)$/i.test(e)}static clear(){i.fonts.clear(),i.families.clear()}static beginFrame(){i.spent=0}whenReady(){return this.loading}glyph(e){let t=this.glyphs.get(e);if(t)return t;if(i.spent>vd)return;let r=performance.now(),n=i.source.advance(this.css,e)/48,s=i.source.draw(this.css,e),o={advance:n,left:0,top:0,width:0,height:0,slot:null};if(s){let a=fn.from(s.coverage,s.width,s.height,8);o.slot=Ut.shared.add(a,s.width,s.height);for(let l of["left","top","width","height"])o[l]=s[l]/48}return this.glyphs.set(e,o),i.spent+=performance.now()-r,o}advance(e){var t,r;return(r=(t=this.glyphs.get(e))===null||t===void 0?void 0:t.advance)!==null&&r!==void 0?r:i.source.advance(this.css,e)/48}kerning(e,t){let r=e+"\0"+t,n=this.kernings.get(r);return n===void 0&&(n=i.source.advance(this.css,e+t)/48-this.advance(e)-this.advance(t),this.kernings.set(r,n)),n}async load(){let{font:e,weight:t,italic:r}=this.choice,n=e?`"${e.replace(/"/g,"")}", sans-serif`:"system-ui, sans-serif";if(i.isFile(e))try{n=`"${await i.familyOf(e)}", sans-serif`}catch(o){console.warn(`Font ${e} could not be loaded; using the system's.`,o),this.failed=!0,n="system-ui, sans-serif"}this.css=`${r?"italic ":""}${t} ${48}px ${n}`;let s=i.source.metrics(this.css);this.ascent=s.ascent/48,this.descent=s.descent/48,this.ready=!0}static familyOf(e){let t=i.families.get(e);return t||(t=(async()=>{let r=`omega-font-${++gd}`,n=new FontFace(r,await O.for().loadBinary(e));return await n.load(),document.fonts.add(n),r})(),i.families.set(e,t),t.catch(()=>i.families.delete(e))),t}};Ft.source=new mn;Ft.fonts=new Map;Ft.families=new Map;Ft.spent=0;var Oe=class{static{u(this,"Pointer")}static get overUi(){for(let e of this.active.values())if(e.overUi)return!0;return!1}static get primary(){return this.active.values().next().value}static onDown(e){return this.downListeners.add(e),()=>this.downListeners.delete(e)}static onMove(e){return this.moveListeners.add(e),()=>this.moveListeners.delete(e)}static onUp(e){return this.upListeners.add(e),()=>this.upListeners.delete(e)}static velocity(e,t=100){let r=e.history;if(r.length<2)return{x:0,y:0};let n=r[r.length-1],s=r[r.length-2];for(let a=r.length-2;a>=0&&n.time-r[a].time<=t;a--)s=r[a];let o=(n.time-s.time)/1e3;return o<=0?{x:0,y:0}:{x:(n.x-s.x)/o,y:(n.y-s.y)/o}}static _down(e,t,r,n,s){var o,a;let l={id:e,type:t,x:r,y:n,startX:r,startY:n,startTime:s,history:[{x:r,y:n,time:s}],overUi:!1};this.active.set(e,l),l.overUi=(a=(o=this.router)===null||o===void 0?void 0:o.down(l))!==null&&a!==void 0?a:!1;for(let h of this.downListeners)h(l)}static _move(e,t,r,n){var s;let o=this.active.get(e);if(o){for(o.x=t,o.y=r,o.history.push({x:t,y:r,time:n});o.history.length>2&&n-o.history[0].time>this.historyMs;)o.history.shift();o.overUi&&((s=this.router)===null||s===void 0||s.move(o));for(let a of this.moveListeners)a(o)}}static _up(e,t,r,n,s=!1){var o;let a=this.active.get(e);if(a){this._move(e,t,r,n),a.overUi&&((o=this.router)===null||o===void 0||o.up(a,s)),this.active.delete(e);for(let l of this.upListeners)l(a)}}};Oe.historyMs=250;Oe.active=new Map;Oe.router=null;Oe.downListeners=new Set;Oe.moveListeners=new Set;Oe.upListeners=new Set;var xe=class i{static{u(this,"Affine")}static identity(){return[1,0,0,1,0,0]}static multiply(e,t){let[r,n,s,o,a,l]=e,[h,c,d,f,m,p]=t;return[r*h+s*c,n*h+o*c,r*d+s*f,n*d+o*f,r*m+s*p+a,n*m+o*p+l]}static about(e,t,r,n,s,o,a){let l=-r*Math.PI/180,h=r?Math.cos(l):1,c=r?Math.sin(l):0,d=h*n,f=c*n,m=-c*s,p=h*s;return[d,f,m,p,e-d*o-m*a,t-f*o-p*a]}static apply(e,t,r){return[e[0]*t+e[2]*r+e[4],e[1]*t+e[3]*r+e[5]]}static invert(e){let t=e[0]*e[3]-e[1]*e[2];if(Math.abs(t)<1e-12)return null;let r=e[3]/t,n=-e[1]/t,s=-e[2]/t,o=e[0]/t;return[r,n,s,o,-(r*e[4]+s*e[5]),-(n*e[4]+o*e[5])]}static bounds(e,t,r){let n=[],s=[];for(let[o,a]of[[0,0],[t,0],[0,r],[t,r]]){let l=i.apply(e,o,a);n.push(l[0]),s.push(l[1])}return[Math.min(...n),Math.min(...s),Math.max(...n),Math.max(...s)]}};var ii=class{static{u(this,"SavedFields")}static write(e,t,r){for(let n of t){let s=e[n];typeof s?.toJsonObject=="function"?r[n]=s.toJsonObject():r[n]=s&&typeof s=="object"?JSON.parse(JSON.stringify(s)):s}return r}static read(e,t,r){let n=e;for(let s of t){let o=r[s];if(o==null)continue;let a=n[s];typeof a?.fromJson=="function"?a.fromJson(o):Array.isArray(o)?n[s]=JSON.parse(JSON.stringify(o)):typeof o=="object"?n[s]={...typeof a=="object"?a:{},...o}:n[s]=o}}};var rt=class extends ee{static{u(this,"UiBehaviour")}get enabled(){var e;return this.active&&!!(!((e=this.parent)===null||e===void 0)&&e.active)&&this.parent.show}toJsonObject(){return ii.write(this,this.savedFields,super.toJsonObject())}fromJson(e){super.fromJson(e),ii.read(this,this.savedFields,e)}};var it=class extends rt{static{u(this,"UiElement")}constructor(){super(...arguments),this.blocksPointer=!1}fitSize(e){return null}};var Ot=class extends it{static{u(this,"UiControl")}constructor(){super(...arguments),this.blocksPointer=!0,this.interactable=!0,this.hoverShade=new y(1,1,1,.14),this.pressedShade=new y(0,0,0,.22),this.disabledOpacity=.45,this.hovered=!1,this.pressed=!1,this.focused=!1}get drags(){return!1}get shade(){return this.interactable?this.pressed?this.pressedShade.toVec4():this.hovered?this.hoverShade.toVec4():null:null}pointerDown(e,t,r){}pointerMove(e,t,r){}pointerUp(e,t){}submit(){}arrow(e){return!1}tell(e,t){var r,n;for(let s of(n=(r=this.parent)===null||r===void 0?void 0:r.behaviours)!==null&&n!==void 0?n:[])if(!(s===this||typeof s[e]!="function"))try{s[e](t)}catch(o){console.error(`[ui] ${s.className}.${e} failed`,o)}}paint(e,t){}};Ot.CONTROL_FIELDS=["interactable","hoverShade","pressedShade","disabledOpacity","blocksPointer"];var _d=.4,xd=.13,wd=.55,yd=0,Td=[[12,"up"],[13,"down"],[14,"left"],[15,"right"]],kt=class i{static{u(this,"UiNavigation")}static next(e,t,r){let[n,s]=i.centre(e),o=r==="left"||r==="right",a=r==="left"||r==="up"?-1:1,l=null,h=1/0;for(let c of t){if(c===e)continue;let[d,f]=i.centre(c),m=(o?d-n:f-s)*a,p=Math.abs(o?f-s:d-n);if(m<=.001)continue;let v=m+p*2.5;v<h&&(h=v,l=c)}return l}static update(e,t,r){var n,s,o,a,l;let h=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[],c=null,d=!1;for(let f of h){if(!f?.connected)continue;d||(d=!!(!((n=f.buttons[yd])===null||n===void 0)&&n.pressed)),c??(c=(o=(s=Td.find(([v])=>{var g;return(g=f.buttons[v])===null||g===void 0?void 0:g.pressed}))===null||s===void 0?void 0:s[1])!==null&&o!==void 0?o:null);let m=(a=f.axes[0])!==null&&a!==void 0?a:0,p=(l=f.axes[1])!==null&&l!==void 0?l:0;!c&&Math.max(Math.abs(m),Math.abs(p))>wd&&(c=Math.abs(m)>Math.abs(p)?m<0?"left":"right":p<0?"up":"down")}d&&!i.submitting&&r(),i.submitting=d,c!==i.held?(i.held=c,i.wait=_d,c&&t(c)):c&&(i.wait-=e)<=0&&(i.wait=xd,t(c))}static centre(e){return xe.apply(e.matrix,e.width/2,e.height/2)}};kt.held=null;kt.wait=0;kt.submitting=!1;var Ed=4,Bt=class i extends it{static{u(this,"UiScroll")}constructor(){super(...arguments),this._className="UiScroll",this.blocksPointer=!0,this.vertical=!0,this.horizontal=!1,this.barSize=4,this.barColor=new y(1,1,1,.35),this.offset={x:0,y:0},this.content={x:0,y:0},this.view={x:0,y:0},this._speed={x:0,y:0}}static instanciate(){return new i}get savedFields(){return["vertical","horizontal","barSize","barColor","blocksPointer"]}get limit(){return{x:this.horizontal?Math.max(0,this.content.x-this.view.x):0,y:this.vertical?Math.max(0,this.content.y-this.view.y):0}}scrollBy(e,t){let{x:r,y:n}=this.limit,s=this.offset,o=Math.min(r,Math.max(0,s.x+e)),a=Math.min(n,Math.max(0,s.y+t)),l=o!==s.x||a!==s.y;return s.x=o,s.y=a,l}reveal(e){let t=this.offset,r=this.view,n=u((s,o,a,l)=>s<a?s-a:s+o>a+l?Math.min(s-a,s+o-a-l):0,"need");this.scrollBy(n(e.x,e.width,t.x,r.x),n(e.y,e.height,t.y,r.y))}throw(e,t){this._speed={x:e,y:t}}update(e){let t=this._speed;if(Math.abs(t.x)+Math.abs(t.y)<1)return;this.scrollBy(t.x*e,t.y*e)||this.throw(0,0);let r=Math.exp(-Ed*e);t.x*=r,t.y*=r}paintBars(e,t){let r=this.limit,n=this.barSize,s=2;if(n<=0)return;let o=this.barColor.toVec4(),a=n/2;if(r.y>0){let l=Math.max(n*3,t.height*t.height/this.content.y),h=(t.height-l)*(this.offset.y/r.y);e.box({x:t.width-n-s,y:h,width:n,height:l,color:o,radius:a})}if(r.x>0){let l=Math.max(n*3,t.width*t.width/this.content.x),h=(t.width-l)*(this.offset.x/r.x);e.box({x:h,y:t.height-n-s,width:l,height:n,color:o,radius:a})}}paint(){}};var bd=8,Ad={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"},se=class i{static{u(this,"UiInteraction")}static add(e){i.canvases.includes(e)||i.canvases.push(e),Oe.router=i.router,me.router=i.key}static remove(e){let t=i.canvases.indexOf(e);t>=0&&i.canvases.splice(t,1),i._focused&&e.nodeOf(i._focused.parent)&&i.focus(null),i.hovered&&e.nodeOf(i.hovered.parent)&&i.setHovered(null);for(let[r,n]of i.sessions)n.canvas===e&&i.sessions.delete(r);i.canvases.length||(i.focus(null),i.setHovered(null),Oe.router=null,me.router=null)}static get focused(){return i._focused}static focus(e){i._focused&&(i._focused.focused=!1),i._focused=e,e&&(e.focused=!0,i.reveal(e))}static update(e,t){if(e!==i.answering()[0])return;let r=i._focused;r&&(!r.enabled||!r.interactable)&&i.focus(null),i.mouse&&!i.sessions.size&&i.hover(i.mouse),kt.update(t,n=>i.arrow(n),()=>i.submit())}static get modal(){var e;return(e=i.answering().find(t=>t.modal))!==null&&e!==void 0?e:null}static down(e){var t;i.mouse=e.type==="mouse"?{x:e.x,y:e.y}:null;let r=i.hit(e.x,e.y),n=i.controlOf(r?.node);if(i.editing&&i.editing.parent!==n?.parent&&i.editing.end(),i.focus(null),!r)return!1;let s=(t=r.canvas.pointAt(e.x,e.y))!==null&&t!==void 0?t:{x:0,y:0},o=n?.interactable?n:null,a=i.scrollOf(r.node);return a?.throw(0,0),i.sessions.set(e.id,{canvas:r.canvas,control:o,scroll:o?.drags?null:a,sliding:!1,last:{x:s.x,y:s.y},time:e.startTime,speed:{x:0,y:0}}),o&&(o.pressed=!0,i.send(r.canvas,o,s,(l,h,c)=>o.pointerDown(l,h,c))),!0}static move(e){let t=i.sessions.get(e.id),r=t?.canvas.pointAt(e.x,e.y);if(!(!t||!r)){if(t.scroll&&!t.sliding&&Math.hypot(e.x-e.startX,e.y-e.startY)>bd){let{x:n,y:s}=t.scroll.limit;t.sliding=n>0||s>0,t.sliding&&t.control&&(i.release(t,!1),t.control=null)}if(t.sliding&&t.scroll){let n=t.canvas.nodeOf(t.scroll.parent),s=n&&xe.invert(n.matrix);if(s){let[o,a]=xe.apply(s,t.last.x,t.last.y),[l,h]=xe.apply(s,r.x,r.y);t.scroll.scrollBy(o-l,a-h);let c=e.history[e.history.length-1].time,d=(c-t.time)/1e3;d>0&&(t.speed={x:t.speed.x*.6+(o-l)/d*.4,y:t.speed.y*.6+(a-h)/d*.4}),t.time=c}}else if(t.control){let n=t.control;i.send(t.canvas,n,r,(s,o,a)=>n.pointerMove(s,o,a))}t.last={x:r.x,y:r.y}}}static up(e,t){var r,n;let s=i.sessions.get(e.id);if(!s)return;if(i.sessions.delete(e.id),s.sliding){let a=e.history.length<2||Oe.velocity(e,60).x===0&&Oe.velocity(e,60).y===0;!t&&!a&&((r=s.scroll)===null||r===void 0||r.throw(s.speed.x,s.speed.y));return}let o=!t&&i.controlOf((n=i.hit(e.x,e.y))===null||n===void 0?void 0:n.node)===s.control;i.release(s,o)}static release(e,t){let{control:r,canvas:n}=e;if(!r)return;r.pressed=!1;let s=n.nodeOf(r.parent);s&&r.pointerUp(s,t&&r.enabled)}static hover(e){var t;i.mouse=e&&{...e};let r=e?i.controlOf((t=i.hit(e.x,e.y))===null||t===void 0?void 0:t.node):null;i.setHovered(r?.interactable?r:null)}static setHovered(e){var t,r;let n=i.hovered;if(n===e)return;n&&(n.hovered=!1),e&&(e.hovered=!0),i.hovered=e;let s=(r=(t=i.canvases[0])===null||t===void 0?void 0:t._gl)===null||r===void 0?void 0:r.canvas;s?.style&&!n!=!e&&(s.style.cursor=e?"pointer":"")}static wheel(e,t,r,n){let s=i.hit(e,t);if(!s)return!1;for(let o=s.node;o;o=o.parent){let a=o.entity.getBehaviour(Bt);if(!a?.enabled)continue;let l=a.horizontal&&!a.vertical;if(a.throw(0,0),a.scrollBy(l?r||n:r,l?0:n))return!0}return!0}static submit(){let e=i._focused;e?.enabled&&e.interactable&&e.submit()}static arrow(e){let t=i._focused;if(t?.arrow(e))return!0;let r=i.controls();if(!r.length)return!1;let n=r.find(o=>o.control===t),s=n?kt.next(n.node,r.map(o=>o.node),e):r[0].node;return s&&i.focus(r.find(o=>o.node===s).control),!0}static tab(e){let t=i.controls();if(!t.length)return!1;let r=t.findIndex(s=>s.control===i._focused),n=t.length;return i.focus(t[r<0?e?n-1:0:(r+(e?-1:1)+n)%n].control),!0}static controls(){var e,t;let r=(e=i.modal)!==null&&e!==void 0?e:i.canvasOf(i._focused),n=[];for(let s of(t=r?.nodes)!==null&&t!==void 0?t:[]){let o=s.entity.getBehaviour(Ot);o?.enabled&&o.interactable&&s.opacity>0&&n.push({control:o,node:s})}return n}static reveal(e){var t,r;let n=(t=i.canvasOf(e))===null||t===void 0?void 0:t.nodeOf(e.parent);if(!n)return;let{x:s,y:o}=n;for(let a=n.parent;a;a=a.parent)(r=a.entity.getBehaviour(Bt))===null||r===void 0||r.reveal({x:s,y:o,width:n.width,height:n.height}),s+=a.x,o+=a.y}static answering(){let e=i.canvases.filter(r=>{var n;return r.shown&&((n=r.parent.scene)===null||n===void 0?void 0:n.isRunning)}),t=u(r=>r.mode==="screen"?r.order:-1/0,"rank");return e.reverse().sort((r,n)=>t(n)===t(r)?0:t(n)-t(r))}static hit(e,t){let r=i.answering();for(let s of r){if(s.mode!=="screen")continue;let o=s.pointAt(e,t),a=o&&i.nodeAt(s,o);if(a)return{canvas:s,node:a};if(s.modal)return{canvas:s,node:null}}let n=null;for(let s of r){let o=s.mode==="world"?s.pointAt(e,t):null,a=o&&i.nodeAt(s,o);a&&(!n||o.distance<n.distance)&&(n={canvas:s,node:a,distance:o.distance})}return n}static nodeAt(e,t){for(let r=e.nodes.length-1;r>=0;r--){let n=e.nodes[r],[s,o,a,l]=n.clip;if(n.opacity<=0||t.x<s||t.x>a||t.y<o||t.y>l||!n.entity.behaviours.some(f=>f instanceof it&&f.active&&f.blocksPointer))continue;let h=xe.invert(n.matrix);if(!h)continue;let[c,d]=xe.apply(h,t.x,t.y);if(c>=0&&d>=0&&c<=n.width&&d<=n.height)return n}return null}static controlOf(e){for(let t=e;t;t=t.parent){let r=t.entity.getBehaviour(Ot);if(r?.active)return r}return null}static scrollOf(e){for(let t=e;t;t=t.parent){let r=t.entity.getBehaviour(Bt);if(r?.active)return r}return null}static canvasOf(e){var t;return(t=e&&i.canvases.find(r=>r.nodeOf(e.parent)))!==null&&t!==void 0?t:null}static send(e,t,r,n){let s=e.nodeOf(t.parent),o=s&&xe.invert(s.matrix);o&&n(s,...xe.apply(o,r.x,r.y))}};se.canvases=[];se.editing=null;se.sessions=new Map;se.mouse=null;se.hovered=null;se._focused=null;se.router={down:u(i=>se.down(i),"down"),move:u(i=>se.move(i),"move"),up:u((i,e)=>se.up(i,e),"up"),hover:u(i=>se.hover(i),"hover"),wheel:u((i,e,t,r)=>se.wheel(i,e,t,r),"wheel")};se.key=i=>{if(!se.modal&&!se._focused)return!1;let t=Ad[i.key];return t?se.arrow(t):i.key==="Tab"?se.tab(i.shiftKey):(i.key==="Enter"||i.key===" ")&&se._focused?(i.repeat||se.submit(),!0):!1};var pn=36,ni;(function(i){i[i.Box=0]="Box",i[i.Image=1]="Image",i[i.Glyph=2]="Glyph"})(ni||(ni={}));var _s;(function(i){i[i.None=0]="None",i[i.Vertical=1]="Vertical",i[i.Horizontal=2]="Horizontal"})(_s||(_s={}));var Sd=[1,1,1,1],_a=[0,0,0,0],xa={kind:ni.Box,x:0,y:0,width:0,height:0,color:Sd,uv:[0,0,1,1],color2:_a,gradient:_s.None,borderColor:_a,border:0,radius:0,fillStart:0,fillAmount:1,page:0,outline:0,softness:0},xs=[-1e9,-1e9,1e9,1e9],wa=class i{static{u(this,"QuadBatch")}constructor(){this.data=new Float32Array(2304),this.count=0,this.runs=[],this.version=0}static get quad(){return{...xa}}clear(){this.count=0,this.runs.length=0,this.version++}add(e,t,r=1,n=xs,s=null){let o={...xa,...e};if(r<=0||o.width<=0||o.height<=0)return;(this.count+1)*36>this.data.length&&this.grow();let a=this.data,l=this.count*36,[h,c,d,f,m,p]=t;a[l]=h,a[l+1]=c,a[l+2]=d,a[l+3]=f,a[l+4]=h*o.x+d*o.y+m,a[l+5]=c*o.x+f*o.y+p,a[l+6]=o.width,a[l+7]=o.height,a.set(o.uv,l+8),i.color(a,l+12,o.color,r),i.color(a,l+16,o.color2,r),i.color(a,l+20,o.borderColor,r),a[l+24]=o.radius,a[l+25]=o.border,a[l+26]=o.gradient,a[l+27]=o.kind,o.kind===ni.Glyph?(a[l+28]=o.page,a[l+29]=o.outline,a[l+30]=o.softness,a[l+31]=0):(a[l+28]=o.fillStart,a[l+29]=o.fillAmount,a[l+30]=0,a[l+31]=0),a.set(n,l+32),this.extendRun(o.kind===ni.Image?s:void 0),this.count++}extendRun(e){let t=this.runs[this.runs.length-1];t&&(e===void 0||t.texture===e||t.texture===null)?(e!==void 0&&(t.texture=e),t.count++):this.runs.push({texture:e??null,first:this.count,count:1})}static color(e,t,r,n){e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3]*n}grow(){let e=new Float32Array(this.data.length*2);e.set(this.data),this.data=e}};var ya={linear:u(i=>i,"linear"),easeIn:u(i=>i*i*i,"easeIn"),easeOut:u(i=>1-(1-i)**3,"easeOut"),easeInOut:u(i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,"easeInOut"),back:u(i=>1+2.7*(i-1)**3+1.7*(i-1)**2,"back"),bounce:u(i=>i<.36363636363636365?7.5625*i*i:i<.7272727272727273?7.5625*(i-.5454545454545454)**2+.75:i<.9090909090909091?7.5625*(i-.8181818181818182)**2+.9375:7.5625*(i-.9545454545454546)**2+.984375,"bounce")},vn=class i{static{u(this,"UiTweens")}constructor(){this.running=[]}static ease(e,t){return ya[e](Math.min(1,Math.max(0,t)))}to(e,t,r,n="easeOut",s=0){let o=i.tracks(e,t);return this.drop(a=>o.some(l=>l.object===a.object&&l.field===a.field)),new Promise(a=>this.running.push({tracks:o,time:0,delay:s,duration:Math.max(0,r),ease:ya[n],done:a}))}stop(e){let t=new Set([e,...Object.values(e).filter(r=>r&&typeof r=="object"&&Object.getPrototypeOf(r)===Object.prototype)]);this.drop(r=>t.has(r.object))}update(e){let t=[];for(let r of this.running){let n=r.time;if(r.time+=e,r.time<r.delay)continue;if(n<r.delay)for(let a of r.tracks)a.from=a.object[a.field];let s=r.duration?Math.min(1,(r.time-r.delay)/r.duration):1,o=r.ease(s);for(let a of r.tracks)a.object[a.field]=s===1?a.to:a.from+(a.to-a.from)*o;s===1&&t.push(r)}if(t.length){this.running=this.running.filter(r=>!t.includes(r));for(let r of t)r.done(!0)}}drop(e){let t=[];for(let r of this.running)r.tracks=r.tracks.filter(n=>!e(n)),r.tracks.length||t.push(r);this.running=this.running.filter(r=>!t.includes(r));for(let r of t)r.done(!1)}static tracks(e,t){return Object.entries(t).flatMap(([r,n])=>typeof n=="number"?[{object:e,field:r,from:e[r],to:n}]:i.tracks(e[r],n))}};var gn=class i extends rt{static{u(this,"UiAppear")}constructor(){super(...arguments),this._className="UiAppear",this.duration=.3,this.delay=0,this.ease="easeOut",this.fade=!0,this.offset={x:0,y:24},this.scale=1,this._start=-1,this._seen=-1}static instanciate(){return new i}get savedFields(){return["duration","delay","ease","fade","offset","scale"]}at(e,t){(this._seen<0||t-this._seen>2)&&(this._start=e),this._seen=t;let r=this.duration>0?(e-this._start-this.delay)/this.duration:1;if(r>=1)return null;let n=1-vn.ease(this.ease,r);return{opacity:this.fade?Math.min(1,Math.max(0,r)*1.5):1,x:this.offset.x*n,y:this.offset.y*n,scale:1+(this.scale-1)*n}}};var si=class i extends rt{static{u(this,"UiLayout")}constructor(){super(...arguments),this._className="UiLayout",this.direction="column",this.gap=8,this.padding={left:8,top:8,right:8,bottom:8},this.align="start",this.justify="start",this.columns=0,this.cell={x:64,y:64}}static instanciate(){return new i}get savedFields(){return["direction","gap","padding","align","justify","columns","cell"]}contentSize(e,t){let r=this.padding,n=r.left+r.right,s=r.top+r.bottom;if(this.direction==="grid"){let h=Math.min(this.columnsIn(t),Math.max(1,e.length)),c=Math.ceil(e.length/h);return{x:n+h*this.cell.x+(h-1)*this.gap,y:s+c*this.cell.y+Math.max(0,c-1)*this.gap}}let o=Math.max(0,e.length-1)*this.gap,a=u(h=>e.reduce((c,d)=>c+d[h],0),"sum"),l=u(h=>e.reduce((c,d)=>Math.max(c,d[h]),0),"most");return this.direction==="row"?{x:n+a("width")+o,y:s+l("height")}:{x:n+l("width"),y:s+a("height")+o}}arrange(e,t,r){let n=this.padding;if(this.direction==="grid"){let v=this.columnsIn(t),g=Math.min(v,e.length)*(this.cell.x+this.gap)-this.gap,_=n.left+Math.max(0,t-n.left-n.right-g)*(this.justify==="center"?.5:this.justify==="end"?1:0);return e.map((T,w)=>({x:_+w%v*(this.cell.x+this.gap),y:n.top+Math.floor(w/v)*(this.cell.y+this.gap),width:this.cell.x,height:this.cell.y}))}let s=this.direction==="row",o=s?"width":"height",a=s?"height":"width",l=s?t-n.left-n.right:r-n.top-n.bottom,h=s?r-n.top-n.bottom:t-n.left-n.right,c=l-e.reduce((v,g)=>v+g[o],0)-Math.max(0,e.length-1)*this.gap,d=e.reduce((v,g)=>v+Math.max(0,g.grow),0),f=d?0:c,m=(s?n.left:n.top)+(this.justify==="center"?f/2:this.justify==="end"?f:0),p=this.gap+(this.justify==="between"&&e.length>1?Math.max(0,f)/(e.length-1):0);return e.map(v=>{let g=Math.max(0,v[o]+(d?c*Math.max(0,v.grow)/d:0)),_=this.align==="stretch"?Math.max(0,h):v[a],T=(s?n.top:n.left)+(this.align==="center"?(h-_)/2:this.align==="end"?h-_:0),w=s?{x:m,y:T,width:g,height:_}:{x:T,y:m,width:_,height:g};return m+=g+p,w})}columnsIn(e){return this.columns>0?Math.round(this.columns):Math.max(1,Math.floor((e-this.padding.left-this.padding.right+this.gap+.001)/(this.cell.x+this.gap)))}};var Ta={left:0,right:1},Md={top:0,bottom:1},_n=class i extends rt{static{u(this,"UiRect")}constructor(){super(...arguments),this._className="UiRect",this.anchorMin={x:.5,y:.5},this.anchorMax={x:.5,y:.5},this.pivot={x:.5,y:.5},this.position={x:0,y:0},this.size={x:160,y:48},this.fitWidth=!1,this.fitHeight=!1,this.grow=0,this.ignoreLayout=!1,this.opacity=1}static instanciate(){return new i}get savedFields(){return["anchorMin","anchorMax","pivot","position","size","fitWidth","fitHeight","grow","ignoreLayout","opacity"]}stretches(e){return this.anchorMin[e]!==this.anchorMax[e]}boxIn(e,t,r){let n=this.along("x",e,r?.x),s=this.along("y",t,r?.y);return{x:n.start,y:s.start,width:n.length,height:s.length}}along(e,t,r){let n=this.anchorMin[e]*t,s=(this.anchorMax[e]-this.anchorMin[e])*t,o=Math.max(0,r??s+this.size[e]),a=this.pivot[e];return{start:n+s*a+this.position[e]-o*a,length:o}}moveAnchors(e,t,r){let n=this.boxIn(r.x,r.y);this.anchorMin={...e},this.anchorMax={...t},this.setBox(n,r)}setBox(e,t){let r=u((n,s,o)=>{let a=(this.anchorMax[n]-this.anchorMin[n])*t[n],l=this.pivot[n];this.size[n]=o-a,this.position[n]=s+o*l-this.anchorMin[n]*t[n]-a*l},"place");r("x",e.x,e.width),r("y",e.y,e.height)}anchorTo(e,t=0){var r;let n=typeof t=="number"?{x:t,y:t}:t,s=e.startsWith("stretch"),[o,a]=(s?e.slice(8):e).split("-"),l=(r=Ta[o])!==null&&r!==void 0?r:Ta[a??""],h=Md[o],c=u((d,f)=>{let m=s&&f===void 0,p=f??.5;this.anchorMin[d]=m?0:p,this.anchorMax[d]=m?1:p,this.pivot[d]=p,m&&(this.size[d]=-2*n[d]),this.position[d]=m?0:(.5-p)*2*n[d]},"set");return c("x",l),c("y",h),this}};var oi=class i{static{u(this,"UiSolver")}constructor(e,t){this.time=e,this.running=t,this.nodes=[]}static solve(e,t,r){let n=new i(performance.now()/1e3,r);return n.children(e,{width:t.width,height:t.height,matrix:[1,0,0,1,t.x,t.y],clip:xs,opacity:1,node:null}),n.nodes}static childrenOf(e,t=[]){for(let r of e.children){let n=r.parentEntity;if(!n?.active||!n.show)continue;let s=n.getBehaviour(_n);s?.active?t.push({entity:n,rect:s}):i.childrenOf(r,t)}return t}children(e,t){let r=i.childrenOf(e.transform),n=e.getBehaviour(si),s=e.getBehaviour(Bt),{width:o,height:a}=t,l=new Map,h={x:0,y:0},c=u(m=>{h={x:Math.max(h.x,m.x+m.width),y:Math.max(h.y,m.y+m.height)}},"reach");if(n?.active){let m=r.filter(g=>!g.rect.ignoreLayout),p=m.map(g=>this.item(g,n,o,a));h=n.contentSize(p,o);let v={x:s?.horizontal?Math.max(o,h.x):o,y:s?.vertical?Math.max(a,h.y):a};n.arrange(p,v.x,v.y).forEach((g,_)=>l.set(m[_],g))}for(let m of r){if(l.has(m))continue;let p=m.rect.boxIn(o,a,this.fit(m,o,a));l.set(m,p),m.rect.ignoreLayout||c(p)}let{matrix:d,clip:f}=t;if(s?.active){s.content=h,s.view={x:o,y:a},s.scrollBy(0,0);let m=xe.bounds(d,o,a);f=[Math.max(f[0],m[0]),Math.max(f[1],m[1]),Math.min(f[2],m[2]),Math.min(f[3],m[3])],d=xe.multiply(d,[1,0,0,1,-s.offset.x,-s.offset.y])}for(let m of r)this.node(m,l.get(m),{...t,matrix:d,clip:f},!!n?.active&&!m.rect.ignoreLayout)}node({entity:e,rect:t},r,n,s){var o,a,l,h,c;let d=e.transform,f=d.localScale,{pivot:m}=t,p=this.running?(o=e.getBehaviour(gn))===null||o===void 0?void 0:o.at(this.time,i.frame):null,v=r.width*m.x,g=r.height*m.y,_=(a=p?.scale)!==null&&a!==void 0?a:1,T=xe.about(r.x+v+((l=p?.x)!==null&&l!==void 0?l:0),r.y+g+((h=p?.y)!==null&&h!==void 0?h:0),d.localRotation[2],f[0]*_,f[1]*_,v,g),w=e.getBehaviour(Ot),b=n.opacity*t.opacity*((c=p?.opacity)!==null&&c!==void 0?c:1)*(w&&!w.interactable?w.disabledOpacity:1),E={entity:e,rect:t,parent:n.node,x:r.x,y:r.y,width:r.width,height:r.height,matrix:xe.multiply(n.matrix,T),space:n.matrix,room:{x:n.width,y:n.height},inLayout:s,clip:n.clip,opacity:b};this.nodes.push(E),this.children(e,{width:r.width,height:r.height,matrix:E.matrix,clip:n.clip,opacity:b,node:E})}fit({entity:e,rect:t},r,n){if(!t.fitWidth&&!t.fitHeight)return;let s=t.fitWidth?void 0:t.boxIn(r,n).width,o=this.natural(e,s);return o?{x:t.fitWidth?o.x:void 0,y:t.fitHeight?o.y:void 0}:void 0}natural(e,t){let r=null,n=u(o=>{var a,l;o&&(r={x:Math.max((a=r?.x)!==null&&a!==void 0?a:0,o.x),y:Math.max((l=r?.y)!==null&&l!==void 0?l:0,o.y)})},"atLeast");for(let o of e.behaviours)o instanceof it&&o.active&&n(o.fitSize(t));let s=e.getBehaviour(si);if(s?.active){let o=i.childrenOf(e.transform).filter(l=>!l.rect.ignoreLayout),a=t??1/0;n(s.contentSize(o.map(l=>this.item(l,s,a,0)),a===1/0?1e6:a))}return r}item(e,t,r,n){let{rect:s}=e,o=t.padding,a=t.align==="stretch",l=s.size.x,h=s.size.y;if(a&&t.direction==="column"&&Number.isFinite(r)&&(l=Math.max(0,r-o.left-o.right)),a&&t.direction==="row"&&n&&(h=Math.max(0,n-o.top-o.bottom)),s.fitWidth||s.fitHeight){let c=this.natural(e.entity,s.fitWidth?void 0:l);c&&s.fitWidth&&(l=c.x),c&&s.fitHeight&&(h=c.y)}return{width:Math.max(0,l),height:Math.max(0,h),grow:s.grow}}};oi.frame=0;var xn=class i{static{u(this,"UiPass")}constructor(){this.enabled=!0,this.view=null}static screenCanvases(e){return se.canvases.filter(t=>{var r;return t.mode==="screen"&&((r=t.parent)===null||r===void 0?void 0:r.scene)===e&&t.shown&&e.objects.includes(t.parent)}).sort((t,r)=>t.order-r.order)}render(e,t,r){if(oi.frame++,!this.enabled||!se.canvases.length)return;let n=i.screenCanvases(t);n.length&&this.draw(e,n,r)}draw(e,t,r){var n,s;let o=e.drawingBufferWidth,a=e.drawingBufferHeight,l=(n=e.canvas)===null||n===void 0?void 0:n.clientWidth,h=(s=this.view)!==null&&s!==void 0?s:{width:o,height:a,density:l?o/l:1,x:0,y:0,zoom:1};e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,o,a);for(let c of t){let d=c.drawScreen(h,o,a);r?.add("ui",d,c.trianglesDrawn)}e.enable(e.DEPTH_TEST)}};var Pe=Or.length,Ge=class i{static{u(this,"CubeViews")}static view(e,t=[0,0,0]){let{dir:r,up:n}=Or[e];return S.lookAt(S.create(),t,x.add(x.create(),t,r),n)}static toWorld(e){let t=Ae.fromMat4(Ae.create(),i.view(e));return Ae.transpose(t,t)}static projection(e=.1,t=1e3){return S.perspective(S.create(),Math.PI/2,1,e,t)}};var Cr=class i{static{u(this,"CubeFilter")}constructor(e){this.gl=e,this.program=null}static roughnessOf(e,t){return t>1?e/(t-1):0}draw(e,t,r){var n;let s=this.gl,o=(n=this.program)!==null&&n!==void 0?n:this.program=new fe(s,C.frag.cube_filter);o.use(),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_CUBE_MAP,e.texture),s.uniform1i(o.uniform("u_source"),0),s.uniform1f(o.uniform("u_sourceSize"),e.size),s.uniform1f(o.uniform("u_roughness"),i.roughnessOf(r,t.levels));for(let a=0;a<Pe;a++)t.bindFace(a,r),s.uniformMatrix3fv(o.uniform("u_face"),!1,Ge.toWorld(a)),o.draw();s.bindTexture(s.TEXTURE_CUBE_MAP,null)}dispose(){var e;(e=this.program)===null||e===void 0||e.dispose(),this.program=null}};var nr=class{static{u(this,"CubeTarget")}constructor(e,t,r,n){this.gl=e,this.size=t,this.levels=r,this.hdr=n,this.texture=e.createTexture(),this.framebuffer=e.createFramebuffer(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_CUBE_MAP,this.texture),e.texStorage2D(e.TEXTURE_CUBE_MAP,r,n?e.RGBA16F:e.RGBA8,t,t),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_CUBE_MAP,null)}bindFace(e,t=0){let r=this.gl,n=Math.max(1,this.size>>t);r.bindFramebuffer(r.FRAMEBUFFER,this.framebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+e,this.texture,t),r.viewport(0,0,n,n)}copyFace(e,t){let r=this.gl;this.bindFace(e),r.bindFramebuffer(r.READ_FRAMEBUFFER,t.framebuffer),r.blitFramebuffer(0,0,t.width,t.height,0,0,this.size,this.size,r.COLOR_BUFFER_BIT,r.NEAREST),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)}average(){let e=this.gl;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_CUBE_MAP,this.texture),e.generateMipmap(e.TEXTURE_CUBE_MAP),e.bindTexture(e.TEXTURE_CUBE_MAP,null)}dispose(){this.gl.deleteFramebuffer(this.framebuffer),this.gl.deleteTexture(this.texture)}};var wn=class extends ${static{u(this,"FaceCamera")}constructor(){super(...arguments),this.view=S.create(),this.projection=S.create()}aim(e,t,r){this.transform.setLocalPosition(t[0],t[1],t[2]),this.transform.updateMatrices(),this.fieldOfView=90,this.nearPlane=.05,this.farPlane=r,this.view=Ge.view(e,t),this.projection=Ge.projection(this.nearPlane,r)}get viewMatrix(){var e;return(e=this.view)!==null&&e!==void 0?e:super.viewMatrix}get projectionMatrix(){var e;return(e=this.projection)!==null&&e!==void 0?e:super.projectionMatrix}};var Rd=3e3,Id=3e4,Ea=500,Cd=x.create(),ai=class i{static{u(this,"ProbeSchedule")}constructor(){this.taken=new WeakMap,this.started=null,this.loaded=0,this.looked=-1/0,this.changed=0,this.frames=0}frame(){this.frames++}next(e,t,r,n){var s,o;if(!e.length)return null;this.look(t,r);let a=null,l=1/0;for(let h of e){let c=(o=(s=this.taken.get(h))===null||s===void 0?void 0:s.frame)!==null&&o!==void 0?o:-1;c<l&&this.due(h,r,n)&&([a,l]=[h,c])}return a}begin(e,t){e.requested=!1,this.taken.set(e,{shape:i.shapeOf(e),at:t,frame:this.frames,loaded:this.loaded})}due(e,t,r){if(e.requested)return!0;if(e.updateMode===Dt.Script)return!1;let n=this.taken.get(e);return!n||n.shape!==i.shapeOf(e)||n.loaded!==this.loaded&&t-n.at>=Ea?!0:e.updateMode===Dt.Frames&&this.frames-n.frame>=e.everyFrames.value&&i.inSight(e,r)}static inSight(e,t){let r=x.length(e.size(Cd))/2+e.blend.value;return G.sphereInFrustum(t,e.parent.transform.worldPosition,r)}look(e,t){var r;if((r=this.started)!==null&&r!==void 0||(this.started=this.changed=t),t-this.looked<Ea||t-this.changed>Rd||t-this.started>Id)return;this.looked=t;let n=e.filter(s=>i.isIn(s)).length;n!==this.loaded&&(this.loaded=n,this.changed=t)}static isIn(e){var t,r,n;let s=e.getBehaviour(W);if(!(!((t=s?.shader)===null||t===void 0)&&t._shaderProgram)||!(!((r=s.mesh)===null||r===void 0)&&r.meshData))return!1;let{mainTex:o}=(n=s.shader.material)!==null&&n!==void 0?n:{};return!o||!!o.isImageLoaded}static shapeOf(e){return[...x.clone(e.parent.transform.worldPosition)].map(r=>r.toFixed(3)).join()+`|${e.resolution}|${e.range.value}`}};var ba=6,li=class i{static{u(this,"ProbeRenderer")}constructor(){this.gl=null,this.filter=null,this.sharp=null,this.spare=null,this.schedule=new ai,this.camera=null,this.steps=[]}setGl(e){this.dispose(),this.gl=e}static of(e){let t=[];for(let r of e.objects){let n=r.active&&r.behaviours.length?r.getBehaviour(br):null;n?.active&&t.push(n)}return t}step(e,t,r,n,s){if(!this.gl)return!1;if(this.schedule.frame(),!this.steps.length){let a=this.schedule.next(t,e.objects,r,n);a&&this.begin(this.gl,a,r,s)}let o=this.steps.shift();return o?.(),!!o}dispose(){for(let e of[this.filter,this.sharp,this.spare])e?.dispose();this.filter=this.sharp=this.spare=null,this.steps=[],this.schedule=new ai}begin(e,t,r,n){var s,o;this.schedule.begin(t,r);let a=Math.min(512,Math.max(64,2**Math.round(Math.log2(t.resolution||128)))),l=ue.supportsFloatColor(e),h=x.clone(t.parent.transform.worldPosition),c=t.range.value,d=t.updateMode!==Dt.Frames||!t.cube,f=(s=this.filter)!==null&&s!==void 0?s:this.filter=new Cr(e),m=(o=this.camera)!==null&&o!==void 0?o:this.camera=new wn,p=this.sharp=i.sized(e,this.sharp,a,Math.log2(a)+1,l),v=this.spare=i.sized(e,this.spare,a,ba,l);for(let g=0;g<Pe;g++)this.steps.push(()=>{m.aim(g,h,c);let _=n(m,a,d);p.copyFace(g,_)});this.steps.push(()=>p.average());for(let g=0;g<ba;g++)this.steps.push(()=>this.plain(e,()=>f.draw(p,v,g)));this.steps.push(()=>{t.parent&&(this.spare=t.cube,t.cube=v,x.copy(t.eye,h))})}static sized(e,t,r,n,s){return t&&t.size===r?t:(t?.dispose(),new nr(e,r,n,s))}plain(e,t){let r=[e.BLEND,e.CULL_FACE,e.DEPTH_TEST].filter(n=>e.isEnabled(n));for(let n of r)e.disable(n);t();for(let n of r)e.enable(n)}};var Aa=4,Sa=1.5,yn=class i extends rr{static{u(this,"SunRaysEffect")}constructor(){super(...arguments),this.name="Sun rays",this.fragUri=C.frag.sun_rays_add,this.gather=null,this.small=[],this.rays=null,this.at=[0,0],this.seen=0}find(e,t){if(this.rays=e,!e||e.strength<=0)return!1;let r=i.onScreen(e.towards,t);if(!r)return!1;this.at=[r[0]*.5+.5,r[1]*.5+.5];let n=Math.max(Math.abs(r[0]),Math.abs(r[1])),s=(e.towards[1]+.06)/.1;return this.seen=Math.min(Math.max((Sa-n)/(Sa-1),0),1)*Math.min(Math.max(s,0),1),this.seen>0}static onScreen(e,t){let r=oe.fromValues(e[0],e[1],e[2],0);return oe.transformMat4(r,r,t.viewMatrix),oe.transformMat4(r,r,t.projectionMatrix),r[3]>1e-4?[r[0]/r[3],r[1]/r[3]]:null}render(e){var t,r,n,s;if(!e.source||!this.rays)return;let{gl:o,source:a}=e,l=a.width/Aa,h=a.height/Aa;for(let f of[0,1])((t=(s=this.small)[f])!==null&&t!==void 0?t:s[f]=new ue(o,l,h,{depth:null})).resize(l,h);let c=(r=this.gather)!==null&&r!==void 0?r:this.gather=new fe(o,C.frag.sun_rays),{light:d}=this.rays;c.use(),o.uniform3f(c.uniform("u_sunAt"),this.at[0],this.at[1],a.width/a.height);for(let f of[0,1])this.small[f].bind(),c.bindTexture("u_depth",(n=e.depth)!==null&&n!==void 0?n:null,1),c.bindTexture("u_screenTexture",f?this.small[0].colorTexture:a.colorTexture,0),o.uniform1f(c.uniform("u_bright"),f?0:Math.max(.2126*d[0]+.7152*d[1]+.0722*d[2],.001)),c.draw();super.render(e)}setUniforms(e,t){var r;let{gl:n,frame:{camera:s}}=t,{light:o,strength:a}=this.rays,l=a*this.seen;e.bindTexture("u_depth",(r=t.depth)!==null&&r!==void 0?r:null,1),e.bindTexture("u_sunRays",this.small[1].colorTexture,2),n.uniform3f(e.uniform("u_sunLight"),o[0]*l,o[1]*l,o[2]*l),n.uniform2f(e.uniform("u_range"),s.nearPlane,s.farPlane),n.activeTexture(n.TEXTURE0)}dispose(){var e;super.dispose(),(e=this.gather)===null||e===void 0||e.dispose(),this.gather=null;for(let t of this.small)t.dispose();this.small=[]}};var Tn=36,nt=Math.PI,Ld=[1/(4*nt),2/(4*nt),2/(4*nt),2/(4*nt),15/(16*nt),15/(16*nt),5/(64*nt),15/(16*nt),15/(64*nt)],sr=class i{static{u(this,"AmbientHarmonics")}static terms(e){let[t,r,n]=[e[0],e[1],e[2]];return[1,r,n,t,t*r,r*n,3*n*n-1,t*n,t*t-r*r]}static of(e,t){let r=new Float64Array(Tn),n=x.create(),s=0;for(let o=0;o<Pe;o++){let a=Ge.toWorld(o),l=e[o];for(let h=0;h<t;h++)for(let c=0;c<t;c++){let d=(c+.5)/t*2-1,f=(h+.5)/t*2-1,m=4/(t*t*Math.pow(1+d*d+f*f,1.5));s+=m,x.normalize(n,x.transformMat3(n,x.set(n,d,f,-1),a));let p=i.terms(n),v=(h*t+c)*4;for(let g=0;g<p.length;g++)for(let _=0;_<3;_++)r[g*4+_]+=l[v+_]*p[g]*Ld[g]*m}}return Float32Array.from(r,o=>o*4*nt/s)}static at(e,t){let r=i.terms(t),n=u(s=>Math.max(0,r.reduce((o,a,l)=>o+a*e[l*4+s],0)),"sum");return[n(0),n(1),n(2)]}};var ws=[16,32,64,128,254],Dd=6,Ma=new Map,Lr=class i extends X{static{u(this,"WaterMesh")}constructor(e){super([],[],[],[]),this.divisions=e,this.sharesBuffers=!0,this.providedNormals=!0;let t=e+1;for(let r=0;r<t;r++)for(let n=0;n<t;n++)this.vertices.push(x.fromValues(n/e-.5,0,r/e-.5)),this.normals.push(x.fromValues(0,1,0)),this.uvs.push(Z.fromValues(n/e,r/e));for(let r=0;r<e;r++)for(let n=0;n<e;n++){let s=r*t+n,o=s+t;this.indices.push(s,o,o+1,s,o+1,s+1)}}calculateTangentsAndBitangents(){}static of(e){let t=Ma.get(e);return t||Ma.set(e,t=new i(e)),t}static divisionsFor(e,t){var r;let n=e/Math.max(t,.01)*Dd;return(r=ws.find(s=>s>=n))!==null&&r!==void 0?r:ws[ws.length-1]}};var En=class extends Zt{static{u(this,"WaterShader")}constructor(e,t){super(e,new Ze),this.water=t,this._className="WaterShader",this.vertexUri=C.vertex.water,this.fragUri=C.frag.water,this.shareProgram=!0}loadDataIntoShader(){var e;super.loadDataIntoShader();let t=this.water;this.setInt("u_sceneColor",ir.color),this.setInt("u_sceneDepth",ir.depth),this.setInt("u_smallDepth",ir.smallDepth),this.setInt("u_mirrorSteps",t.reflectionSource==="scene"?j.mirrorSteps:0),this.setInt("u_reflectsSky",t.reflectsSky?1:0);let r=(e=this.programState.uniform("u_waves[0]"))!==null&&e!==void 0?e:this.programState.uniform("u_waves");r&&this.gl.uniform4fv(r,t.waves.packed),this.setFloat("u_waveCrest",t.waves.crest),this.setFloat("u_cell",t.cell),this.setVec3("u_shallowColor",t.shallowColor.toVec3()),this.setVec3("u_deepColor",t.deepColor.toVec3()),this.setVec4("u_body",[t.colorDepth,t.clarity,t.refraction,t.ripples]),this.setVec3("u_reflectionColor",t.reflectionColor.toVec3()),this.setVec2("u_shine",[t.reflection,t.glint]),this.setVec3("u_foamColor",t.foamColor.toVec3()),this.setVec4("u_foam",[t.foam,t.foamDepth,t.foamSize,t.foamSpeed]),this.setVec2("u_crestFoam",[t.crestFoam,t.waveHeight])}};var Hb=4;var Ra=[{length:1,height:.45,turn:0},{length:.62,height:.28,turn:.65},{length:.41,height:.17,turn:-.8},{length:.27,height:.1,turn:1}],zt=class i{static{u(this,"WaterWaves")}constructor(){this.packed=new Float32Array(16),this.crest=1}static shortest(e){return Math.max(e,.1)*Ra[3].length}set(e,t){let r=e.waveDirection*Math.PI/180;this.crest=1+2.5*Math.min(Math.max(e.choppiness,0),1),Ra.forEach((n,s)=>{let o=2*Math.PI/(Math.max(e.waveLength,.1)*n.length),a=r+n.turn*i.SPREAD,l=Math.sqrt(9.81*o)*e.waveSpeed*t%(2*Math.PI);this.packed.set([Math.cos(a)*o,Math.sin(a)*o,e.waveHeight*n.height,l],s*4)})}heightAt(e,t,r=0){let n=this.packed,s=0;for(let o=0;o<n.length;o+=4){let a=1-i.smoothstep(.2,.4,r*Math.hypot(n[o],n[o+1])/(2*Math.PI)),l=Math.max(.5+.5*Math.sin(n[o]*e+n[o+1]*t-n[o+3]),1e-4);s+=n[o+2]*a*(2*Math.pow(l,this.crest)-1)}return s}static smoothstep(e,t,r){let n=Math.min(Math.max((r-e)/(t-e),0),1);return n*n*(3-2*n)}};zt.SPREAD=.9;function bn(i,e,t,r,n){let s=i,o=r-s[12],a=n-s[14],l=s[0]*s[10]-s[8]*s[2];if(!l)return;let h=(o*s[10]-a*s[8])/l,c=(a*s[0]-o*s[2])/l;if(!(Math.abs(h)>.5||Math.abs(c)>.5))return s[13]+e.heightAt(r,n,t)}u(bn,"sheetHeightAt");var Pd=S.create(),ys=x.create(),Ia=["waveHeight","waveLength","waveDirection","waveSpeed","choppiness","ripples","colorDepth","clarity","refraction","reflectionSource","reflection","glint","foam","foamDepth","foamSize","foamSpeed","crestFoam","underwater","underwaterSight","underwaterSway","caustics","sunRays","receiveShadows","playInEditor"],Ca=["shallowColor","deepColor","reflectionColor","foamColor"],An=class i extends _e{static{u(this,"WaterBehaviour")}static instanciate(e){return new i(e)}constructor(e){super(e),this._className="WaterBehaviour",this.statsGroup="water",this.waveHeight=.25,this.waveLength=9,this.waveDirection=30,this.waveSpeed=1,this.choppiness=.4,this.ripples=.6,this.shallowColor=new y(.25,.72,.7),this.deepColor=new y(.03,.2,.35),this.colorDepth=5,this.clarity=6,this.refraction=.5,this.reflectionSource="scene",this.reflectionColor=new y(1,1,1),this.reflection=.8,this.glint=1,this.foamColor=new y(1,1,1),this.foam=.9,this.foamDepth=.6,this.foamSize=.5,this.foamSpeed=1,this.crestFoam=0,this.underwater=1,this.underwaterSight=25,this.underwaterSway=.5,this.caustics=.6,this.sunRays=.5,this.playInEditor=!0,this.waves=new zt,this.renderLayer=re.TRANSPARENT,this.castShadows=!1,this.enableBlend=!1,this.enableCullFace=!1,this.mesh.meshData=Lr.of(16),this.shader=new En(e,this),this._serializationIgnoreKeys.push("waves")}get levelHeight(){return this.parent.transform.worldPosition[1]}get readsScene(){return!0}get reflectsSky(){return this.reflectionSource!=="color"&&this.reflection>0}get serializesMesh(){return!1}get cell(){return this.size/this.mesh.meshData.divisions}get size(){let e=this.parent.transform.modelMatrix;return Math.max(Math.hypot(e[0],e[1],e[2]),Math.hypot(e[8],e[9],e[10]))}initialize(){let e=super.initialize();return this.playInEditor&&this.parent&&(this.parent.updateInEditor=!0),e}draw(){this.fitMesh(),this.waves.set(this,this._time),super.draw()}fitMesh(){var e;let t=Lr.of(Lr.divisionsFor(this.size,zt.shortest(this.waveLength)));t!==this.mesh.meshData&&(this.mesh.meshData=t,(e=this.shader)===null||e===void 0||e.initBuffers(this._gl,t))}worldBounds(e){let t=G.localSphere(this.mesh.meshData);return!t||!this.parent?!1:(G.transformSphere(e,t,this.parent.transform.modelMatrix),e.radius+=Math.abs(this.waveHeight),!0)}reflectionPoint(){let e=this.transform.modelMatrix,t=S.invert(Pd,e);if(!t)return this.transform.worldPosition;let[r,,n]=x.transformMat4(ys,$.mainCamera.transform.worldPosition,t),s=u(o=>Math.min(Math.max(o,-.5),.5),"onSheet");return x.transformMat4(ys,x.set(ys,s(r),0,s(n)),e)}heightAt(e,t){return this.parent.transform.updateMatrices(),this.waves.set(this,this._time),bn(this.parent.transform.modelMatrix,this.waves,this.cell,e,t)}get sheetMatrix(){return this.transform.modelMatrix}isUnder(e){let t=this.heightAt(e[0],e[2]);return t!==void 0&&e[1]<t}toJsonObject(){let e=ee.prototype.toJsonObject.call(this);for(let t of Ia)e[t]=this[t];for(let t of Ca)e[t]=this[t].toJsonObject();return e}fromJson(e){ee.prototype.fromJson.call(this,e),e.reflectionColor&&!e.reflectionSource&&(this.reflectionSource="color");let t=this;for(let r of Ia)e[r]!==void 0&&e[r]!==null&&(t[r]=e[r]);for(let r of Ca)e[r]&&this[r].fromJson(e[r])}};var or=class i{static{u(this,"ShaderGlobals")}static set(e,t){let r=typeof t=="number"?[t]:[...t];if(r.length===0||r.length>4||!r.every(Number.isFinite))throw new Error(`ShaderGlobals.set: ${e} must be 1 to 4 finite numbers.`);i.values.set(e,r)}static get(e){return i.values.get(e)}static delete(e){i.values.delete(e)}static clear(){i.values.clear()}};or.values=new Map;var La=["waveHeight","waveLength","waveDirection","waveSpeed","choppiness","colorDepth","underwater","underwaterSight","underwaterSway","caustics","sunRays","levelGlobal"],Da=["shallowColor","deepColor"],Sn=class i extends ee{static{u(this,"WaterVolumeBehaviour")}static instanciate(){return new i}constructor(){super(),this._className="WaterVolumeBehaviour",this.waveHeight=0,this.waveLength=9,this.waveDirection=30,this.waveSpeed=1,this.choppiness=.4,this.shallowColor=new y(.25,.72,.7),this.deepColor=new y(.03,.2,.35),this.colorDepth=5,this.underwater=1,this.underwaterSight=25,this.underwaterSway=.5,this.caustics=.6,this.sunRays=.5,this.levelGlobal="",this.waves=new zt,this.cell=0,this.time=0,this.published="",this._serializationIgnoreKeys.push("waves","cell","time","published")}get sheetMatrix(){return this.parent.transform.modelMatrix}get levelHeight(){return this.parent.transform.worldPosition[1]}update(e){this.time+=e,this.publish()}updateEditor(e){this.update(e)}destroy(){this.published&&or.delete(this.published),this.published=""}heightAt(e,t){return this.parent.transform.updateMatrices(),this.waves.set(this,this.time),bn(this.parent.transform.modelMatrix,this.waves,0,e,t)}isUnder(e){let t=this.heightAt(e[0],e[2]);return t!==void 0&&e[1]<t}publish(){let e=this.levelGlobal.trim();this.published&&this.published!==e&&or.delete(this.published),this.published=e,e&&this.parent&&or.set(e,this.levelHeight)}toJsonObject(){let e=super.toJsonObject();for(let t of La)e[t]=this[t];for(let t of Da)e[t]=this[t].toJsonObject();return e}fromJson(e){super.fromJson(e);let t=this;for(let r of La)e[r]!==void 0&&e[r]!==null&&(t[r]=e[r]);for(let r of Da)e[r]&&this[r].fromJson(e[r])}};var Ud=[0,1,0],Nd=.2,Mn=class i extends rr{static{u(this,"UnderwaterEffect")}constructor(){super(...arguments),this.name="Underwater",this.fragUri=C.frag.underwater,this.water=null,this.fromClip=S.create(),this.toSheet=S.create()}find(e,t){var r;this.water=null;let n=t.transform.worldPosition;for(let s of e.objects){if(!s.active||!s.show||!s.behaviours.length)continue;let o=(r=s.getBehaviour(An))!==null&&r!==void 0?r:s.getBehaviour(Sn);if(o?.active&&o.underwater>0&&i.reaches(o,n,t.nearPlane))return this.water=o,!0}return!1}static reaches(e,t,r){let n=r*3;return t[1]-n>e.levelHeight+Math.abs(e.waveHeight)?!1:e.isUnder([t[0],t[1]-n,t[2]])}setUniforms(e,t){var r;let n=t.gl,s=this.water,o=t.frame.camera,a=u(d=>e.uniform(d),"at"),l=u((d,f)=>n.uniform3f(a(d),f[0],f[1],f[2]),"color");e.bindTexture("u_depth",(r=t.depth)!==null&&r!==void 0?r:null,1);let h=S.clone(o.viewMatrix);h[12]=h[13]=h[14]=0,S.invert(this.fromClip,S.multiply(this.fromClip,o.projectionMatrix,h)),n.uniformMatrix4fv(a("u_fromClip"),!1,this.fromClip),l("u_eye",o.transform.worldPosition),n.uniform1f(a("u_time"),t.frame.time%3600),S.invert(this.toSheet,s.sheetMatrix),n.uniformMatrix4fv(a("u_toSheet"),!1,this.toSheet),n.uniform1f(a("u_level"),s.levelHeight),n.uniform1f(a("u_cell"),s.cell),n.uniform4fv(a("u_waves[0]"),s.waves.packed),n.uniform1f(a("u_waveCrest"),s.waves.crest),l("u_shallowColor",s.shallowColor.toVec3()),l("u_deepColor",s.deepColor.toVec3());let c=i.light(t.frame.lights,t.skyLight);l("u_skyLight",c.sky),l("u_sunLight",c.sun),l("u_toSun",c.toSun),n.uniform4f(a("u_look"),Math.min(s.underwater,1),s.underwaterSight,s.underwaterSway,s.colorDepth),n.uniform2f(a("u_rays"),s.caustics,s.sunRays)}static light(e,t){var r;let n={sky:t?sr.at(t,Ud):[0,0,0],sun:[0,0,0],toSun:x.fromValues(0,1,0)},s=(r=e.find(a=>a.entityType===H.LIGHT_AMBIENT))===null||r===void 0?void 0:r.color;s?n.sky=[n.sky[0]+s.r,n.sky[1]+s.g,n.sky[2]+s.b]:t||(n.sky=[.2,.2,.2]);let o=0;for(let a of e){if(a.entityType!==H.LIGHT_DIRECTIONAL)continue;let l=x.negate(x.create(),a.direction),h=a.color,c=h.a*Math.min(Math.max(l[1]/Nd,0),1),d=(h.r+h.g+h.b)*c;d<=o||(o=d,n.sun=[h.r*c,h.g*c,h.b*c],n.toSun=l)}return n}};var Rn=class{static{u(this,"SkyCapture")}constructor(e){this.gl=e,this.camera=null}draw(e,t,r,n){var s;let o=this.gl;if(e.bindFace(t),o.clearColor(n[0],n[1],n[2],1),o.clear(o.COLOR_BUFFER_BIT),!r)return;let a=o.getIndexedParameter(o.UNIFORM_BUFFER_BINDING,0);(s=this.camera)!==null&&s!==void 0||(this.camera=new ct(o)),this.camera.bind(),this.camera.update(Ge.view(t),Ge.projection());let l=r.shader instanceof ce?r.shader:null;l&&(l.withoutSunDisc=!0);try{r.draw()}finally{l&&(l.withoutSunDisc=!1),o.bindBufferBase(o.UNIFORM_BUFFER,0,a)}}dispose(){var e;(e=this.camera)===null||e===void 0||e.dispose(),this.camera=null}};var In=class i{static{u(this,"CubeReader")}constructor(e){this.gl=e,this.buffer=null,this.fence=null,this.side=0,this.hdr=!0}now(e,t){let r=this.gl,n=e.size>>t,s=[];for(let o=0;o<Pe;o++){e.bindFace(o,t);let a=i.texels(e.hdr,n);r.readPixels(0,0,n,n,r.RGBA,e.hdr?r.FLOAT:r.UNSIGNED_BYTE,a),s.push(i.linear(a))}return s}ask(e,t){var r;let n=this.gl;this.side=e.size>>t,this.hdr=e.hdr;let s=i.texels(this.hdr,this.side).byteLength;(r=this.buffer)!==null&&r!==void 0||(this.buffer=n.createBuffer()),n.bindBuffer(n.PIXEL_PACK_BUFFER,this.buffer),n.bufferData(n.PIXEL_PACK_BUFFER,s*Pe,n.STREAM_READ);for(let o=0;o<Pe;o++)e.bindFace(o,t),n.readPixels(0,0,this.side,this.side,n.RGBA,this.hdr?n.FLOAT:n.UNSIGNED_BYTE,s*o);n.bindBuffer(n.PIXEL_PACK_BUFFER,null),this.fence&&n.deleteSync(this.fence),this.fence=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush()}take(){let e=this.gl;if(!this.fence||e.getSyncParameter(this.fence,e.SYNC_STATUS)!==e.SIGNALED)return null;e.deleteSync(this.fence),this.fence=null;let t=i.texels(this.hdr,this.side,Pe);e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,t),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let r=i.linear(t),n=this.side*this.side*4;return Array.from({length:Pe},(s,o)=>r.subarray(o*n,(o+1)*n))}dispose(){this.fence&&this.gl.deleteSync(this.fence),this.buffer&&this.gl.deleteBuffer(this.buffer),this.fence=this.buffer=null}static texels(e,t,r=1){let n=t*t*4*r;return e?new Float32Array(n):new Uint8Array(n)}static linear(e){return e instanceof Float32Array?e:Float32Array.from(e,t=>t/255)}};var Ts=8,Fd=.3,Cn=class{static{u(this,"SkyLight")}constructor(e){this.shown=new Float32Array(Tn),this.target=null,this.last=0,this.reader=new In(e)}get current(){return this.target?this.shown:null}capture(e){let t=Math.log2(e.size/Ts);if(this.target)return this.reader.ask(e,t);this.target=sr.of(this.reader.now(e,t),Ts),this.shown.set(this.target)}update(e){let t=this.reader.take();t&&(this.target=sr.of(t,Ts));let r=1-Math.exp(-Math.max(e-this.last,0)/1e3/Fd);if(this.last=e,this.target)for(let n=0;n<Tn;n++)this.shown[n]+=(this.target[n]-this.shown[n])*r}dispose(){this.reader.dispose(),this.target=null}};var Dr=class{static{u(this,"SkyState")}static of(e,t){var r;if(!e)return[t[0],t[1],t[2]];let n=e.shader;if(!(n instanceof ce))return[e,{}];let{material:s,sun:o,moon:a,clouds:l,stars:h}=n,c=[e,(r=s.mainTex)===null||r===void 0?void 0:r.glTexture,n._shaderProgram,s.exponent,s.atmosphere,s.turbidity.value,s.airDensity.value,s.skyBrightness.value,s.altitude.value,n.panoramaVersion,s.panoramaRotation.value,s.panoramaExposure.value];for(let f of[s.color,s.skyColor,s.horizonColor,s.groundColor,o.sunColor,a.moonColor,s.airColor,s.nightColor])c.push(f.r,f.g,f.b);for(let f of[o,a,l,h])for(let m of Object.values(f))typeof m!="object"&&c.push(m);for(let f of[o.sunDirection,a.moonDirection])c.push(f.x,f.y,f.z);return(l.useClouds||h.useStars||a.useMoon&&a.moonEnableRotation)&&c.push(e.time),c}static same(e,t){return!!e&&e.length===t.length&&e.every((r,n)=>r===t[n])}static ready(e){var t,r,n,s;return!(!((t=e?.shader)===null||t===void 0)&&t._shaderProgram)||!(!((r=e.mesh)===null||r===void 0)&&r.meshData)||e.shader instanceof ce&&!(!((s=(n=e.shader.material)===null||n===void 0?void 0:n.mainTex)===null||s===void 0)&&s.isImageLoaded)?null:e}};var Es=128,Pa=6,Od=250,Ln=class{static{u(this,"SkyReflection")}constructor(){this.gl=null,this.capture=null,this.filter=null,this.skyLight=null,this.sharp=null,this.shown=null,this.next=null,this.state=null,this.steps=[],this.started=-1/0}get texture(){var e,t;return(t=(e=this.shown)===null||e===void 0?void 0:e.texture)!==null&&t!==void 0?t:null}get light(){var e,t;return(t=(e=this.skyLight)===null||e===void 0?void 0:e.current)!==null&&t!==void 0?t:null}setGl(e){this.dispose(),this.gl=e}update(e,t,r){var n;let s=this.gl;if(!s)return 0;this.steps.length||this.begin(Dr.ready(e),t,r);let o=this.steps.splice(0,this.shown?1:this.steps.length);return o.length&&this.withPlainState(s,()=>o.forEach(a=>a())),(n=this.skyLight)===null||n===void 0||n.update(r),this.bind(s),o.length}dispose(){for(let e of[this.capture,this.filter,this.skyLight,this.sharp,this.shown,this.next])e?.dispose();this.capture=this.filter=this.skyLight=this.sharp=this.shown=this.next=this.state=null,this.steps=[],this.started=-1/0}begin(e,t,r){if(this.shown&&r-this.started<Od)return;let n=Dr.of(e,t);if(Dr.same(this.state,n))return;this.state=n,this.started=r;let{capture:s,filter:o,sharp:a,next:l}=this.parts(this.gl),h=[t[0],t[1],t[2]];for(let c=0;c<Pe;c++)this.steps.push(()=>s.draw(a,c,e,h));this.steps.push(()=>{a.average(),o.draw(a,l,0)}),e&&this.steps.push(()=>{var c;return((c=this.skyLight)!==null&&c!==void 0?c:this.skyLight=new Cn(this.gl)).capture(a)});for(let c=1;c<Pa;c++)this.steps.push(()=>o.draw(a,l,c));this.steps.push(()=>{this.next=this.shown,this.shown=l})}parts(e){var t,r,n,s;let o=ue.supportsFloatColor(e);return{capture:(t=this.capture)!==null&&t!==void 0?t:this.capture=new Rn(e),filter:(r=this.filter)!==null&&r!==void 0?r:this.filter=new Cr(e),sharp:(n=this.sharp)!==null&&n!==void 0?n:this.sharp=new nr(e,Es,Math.log2(Es)+1,o),next:(s=this.next)!==null&&s!==void 0?s:this.next=new nr(e,Es,Pa,o)}}bind(e){e.activeTexture(e.TEXTURE0+Qt.sky),e.bindTexture(e.TEXTURE_CUBE_MAP,this.texture),e.activeTexture(e.TEXTURE0)}withPlainState(e,t){let r=[e.BLEND,e.CULL_FACE,e.DEPTH_TEST].filter(n=>e.isEnabled(n));for(let n of r)e.disable(n);t();for(let n of r)e.enable(n)}};var bs="",kd=" probe",As;(function(i){i[i.None=0]="None",i[i.Reinhard=1]="Reinhard",i[i.ACES=2]="ACES"})(As||(As={}));var hi=class i extends V{static{u(this,"RenderPipelineSettings")}constructor(){super("RenderPipelineSettings"),this.shadowsEnabled=!0,this.shadowDistance=new Y(60,5,500,1),this.hdr=!0,this.toneMapping=As.None,this.exposure=new Y(1,0,8,.01),this.saturation=new Y(1,0,2,.01),this.contrast=new Y(1,.5,2,.01),this.retroEffect=!1,this.renderScale=new Y(1,.25,2,.05),this.dynamicResolution=!1,this.targetFrameRate=new Y(30,15,120,1),this.shadowMapSize=Ne.Large,this.shadowFilter=we.Softer,this.maxSpotShadows=new Y(4,0,4,1),this.maxPointShadows=new Y(2,0,2,1),this.cacheShadows=!0,this.terrainDetailDistance=new Y(j.DEFAULT_DETAIL_DISTANCE,20,1e3,10),this.reflections=ye.Screen,this.clouds=Te.Volume}applyQuality(e){let t=j.preset(e);return this.applyPipelineQuality(t.pipeline),{...t.terrain}}applyPipelineQuality(e){this.renderScale.value=e.renderScale,this.dynamicResolution=e.dynamicResolution,this.shadowsEnabled=e.shadowsEnabled,this.shadowDistance.value=e.shadowDistance,this.shadowMapSize=e.shadowMapSize,this.shadowFilter=e.shadowFilter,this.maxSpotShadows.value=e.maxSpotShadows,this.maxPointShadows.value=e.maxPointShadows,this.terrainDetailDistance.value=e.terrainDetailDistance,this.reflections=e.reflections,this.clouds=e.clouds,this.cacheShadows=!0}pipelineQuality(){return{renderScale:this.renderScale.value,dynamicResolution:this.dynamicResolution,shadowsEnabled:this.shadowsEnabled,shadowDistance:this.shadowDistance.value,shadowMapSize:this.shadowMapSize,shadowFilter:this.shadowFilter,maxSpotShadows:this.maxSpotShadows.value,maxPointShadows:this.maxPointShadows.value,terrainDetailDistance:this.terrainDetailDistance.value,reflections:this.reflections,clouds:this.clouds}}static suggestedQuality(e){var t;if(typeof navigator>"u")return Ce.High;let r=navigator,n=((t=r.userAgentData)===null||t===void 0?void 0:t.mobile)===!0||/Android|iPhone|iPad|iPod|Mobile/i.test(r.userAgent),s=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches;return n||s||i.isMobileGpu(e)?Ce.Low:Ce.High}static isMobileGpu(e){var t;if(!e)return!1;let r=e.getExtension("WEBGL_debug_renderer_info"),n=String((t=e.getParameter(r?r.UNMASKED_RENDERER_WEBGL:e.RENDERER))!==null&&t!==void 0?t:"");return/Mali|Adreno|PowerVR|Apple GPU|Xclipse|Immortalis|Maleoon|VideoCore/i.test(n)}toJsonObject(){return this.serializeAutomatically()}fromJson(e){super.fromJson(e),this.deserializeAutomatically(e)}},Jt=class i extends V{static{u(this,"RenderPipeline")}static instanciate(){return new i}constructor(e="Render Pipeline"){super("RenderPipeline"),this.name=e,this.stats=new nn,this.ui=new xn,this.settings=new hi,this.lightsUbo=null,this._shadows2D=null,this._views=new Map,this._copy=null,this._sky=new Ln,this._probes=new li,this._reflectionProbes=[],this._passes=[],this._retro=new tn,this._underwater=new Mn,this._sunRays=new yn,this.effects=[this._retro],this._startTime=performance.now(),this._dynamicFactor=1,this._lastFrame=0,this._frameTimes=[],this._lastAdjust=0,this._serializationIgnoreKeys.push("stats","ui","_sky","_probes","_reflectionProbes","_gl","ubo","lightsUbo","scene","_shadowmapPass","_geometryPass","_views","_copy","_passes","_retro","_underwater","_sunRays","effects","_startTime","_dynamicFactor","_lastFrame","_frameTimes","_lastAdjust")}get shadowMap(){return this._shadowmapPass}static get hostScale(){var e;return(e=j.host.renderScale)!==null&&e!==void 0?e:1}static set hostScale(e){j.host.renderScale=e===1?void 0:e}static get hostDynamicResolution(){var e;return(e=j.host.dynamicResolution)!==null&&e!==void 0?e:null}static set hostDynamicResolution(e){j.host.dynamicResolution=e??void 0}get dynamicResolution(){return j.pick(this.settings.dynamicResolution,"dynamicResolution")}get currentRenderScale(){let e=j.scale(this.settings.renderScale.value,"renderScale");return this.dynamicResolution?e*this._dynamicFactor:e}get sceneTarget(){var e,t;return(t=(e=this._views.get(bs))===null||e===void 0?void 0:e.scene)!==null&&t!==void 0?t:null}setGlRenderingContext(e){var t,r,n,s,o;this._gl=e,this.ubo=new ct(e),(t=this.lightsUbo)===null||t===void 0||t.dispose(),this.lightsUbo=new Ui(e),(r=this._shadowmapPass)===null||r===void 0||r.dispose(),this._shadowmapPass=new Ar(e),(n=this._shadows2D)===null||n===void 0||n.destroy(),this._shadows2D=new hn(e),(s=this._geometryPass)!==null&&s!==void 0||(this._geometryPass=new en(e)),this._geometryPass.setGl(e),this.applySettings(),this.disposeTargets(),this._sky.setGl(e),this._probes.setGl(e),(o=this._copy)===null||o===void 0||o.dispose(),this._copy=new fe(e,C.frag.copy_with_depth);for(let a of this._passes)a.initialize(e)}initialize(e){this.scene=e}addPass(e){this._gl&&e.initialize(this._gl),this._passes.push(e)}draw(){let e=this._gl,t=$.mainCamera;if(!this.scene||!e||!t||!this._copy)return;let r=Float32Array.from(e.getParameter(e.COLOR_CLEAR_VALUE)),n=performance.now(),s=(n-this._startTime)/1e3;j.current=this.settings,this.applySettings(),this.adjustResolution(n),this._shadowmapPass.resetStats(),this.stats.reset(),Ft.beginFrame(),this._reflectionProbes=li.of(this.scene);let o=O.for(e);for(let l of this.textureCameras(t)){let h=o.getRenderTexture(l.targetTexture),c=Math.max(1,l.targetWidth|0),d=Math.max(1,l.targetHeight|0);l.aspectRatio=c/d,l.refreshMatrices(),$.setMainCamera(l);try{let f=h.beginWrite(c,d);this.renderView(l,h.textureUri,c,d,r,s,f),h.endWrite()}finally{$.setMainCamera(t)}}let a=this.currentRenderScale;this.renderView(t,bs,e.drawingBufferWidth*a,e.drawingBufferHeight*a,r,s,null),this.updateProbes(t,r,s,n),this.ui.render(e,this.scene,this.stats)}updateProbes(e,t,r,n){if(j.reflections<ye.Probes)return;let s=this._gl,o=new Float32Array(24);G.frustumPlanes(S.multiply(S.create(),e.projectionMatrix,e.viewMatrix),o),this._probes.step(this.scene,this._reflectionProbes,n,o,(l,h,c)=>{let d=this.ensureView(kd,h,h);$.setMainCamera(l);try{this.drawScene(l,d,t,r,{ownShadows:c})}finally{$.setMainCamera(e)}return d.scene})&&(s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,s.drawingBufferWidth,s.drawingBufferHeight))}adjustResolution(e){let t=this._lastFrame?e-this._lastFrame:0;if(this._lastFrame=e,!this.dynamicResolution){this._dynamicFactor=1,this._frameTimes.length=0;return}if(t>0&&t<250&&this._frameTimes.push(t),e-this._lastAdjust<1e3||this._frameTimes.length<10)return;let r=this._frameTimes.reduce((s,o)=>s+o,0)/this._frameTimes.length;this._frameTimes.length=0,this._lastAdjust=e;let n=1e3/Math.max(1,this.settings.targetFrameRate.value);r>n*1.1?this._dynamicFactor=Math.max(.5,this._dynamicFactor-.1):r<n*.8&&(this._dynamicFactor=Math.min(1,this._dynamicFactor+.05))}textureCameras(e){return this.scene.objects.filter(t=>t instanceof $&&t!==e&&t.active&&!!t.targetTexture)}renderView(e,t,r,n,s,o,a){let l=this.ensureView(t,r,n),h=l.scene,c=this.drawScene(e,l,s,o),d=h,f=this.effects.filter(m=>m.enabled);this._underwater.find(this.scene,e)?f.unshift(this._underwater):!a&&this.findSunRays(c.frame,e)&&f.unshift(this._sunRays),f.length&&this.withFullscreenState(()=>{for(let m of f){let p=this.postTarget(l,d===l.post[0]?1:0);m.render({...c,depth:h.depthTexture,source:d,target:p}),d=p}}),this.copyTo(a,d,h)}static clearFor(e,t){let r=e.background;return r?Float32Array.of(Math.pow(r[0],2.2),Math.pow(r[1],2.2),Math.pow(r[2],2.2),r[3]):t}drawScene(e,t,r,n,s=null){var o,a,l;let h=this._gl,c=i.clearFor(e,r),d=t.scene;for(let _ of this.scene.objects)_.transform.parent||_.transform.updateMatrices();let f=dn.build(this.scene,e,n,!0,!!s);Pt.use(s||j.reflections<ye.Probes?[]:this._reflectionProbes);let m={gl:h,frame:f,target:d,sceneCopy:t.copy},p=s&&!s.ownShadows?null:this.drawShadows(f,e);for(let _ of[f.opaque,f.transparent,f.skybox])this.stats.addEntities(_,s?"reflections":void 0);this._shadowmapPass.bindAtlas(),this.updateFog(f,e),s||this.updateClouds(f,n);let v=this.updateSky(f,c);m.skyLight=v,s||(o=this._shadows2D)===null||o===void 0||o.render(this.scene.objects,f.lights,e),this.ubo.update(e.viewMatrix,e.projectionMatrix),p&&this.lightsUbo.update(f.lights,p.slotOf,v),d.bind(),d.clear(c),h.enable(h.DEPTH_TEST),h.depthFunc(h.LESS);let g=s?(l=(a=f.skybox[0])===null||a===void 0?void 0:a.getBehaviour(W))===null||l===void 0?void 0:l.shader:null;g instanceof ce&&(g.withoutSunDisc=!0);try{this._geometryPass.execute(this.scene,m)}finally{g instanceof ce&&(g.withoutSunDisc=!1)}if(!s)for(let _ of this._passes)_.execute(this.scene,m);return m}drawShadows(e,t){var r;let n=pr.plan(e.lights,t.transform.worldPosition,{directionalDistance:j.scale(this.settings.shadowDistance.value,"shadowDistance"),atlasSize:j.pick(this.settings.shadowMapSize,"shadowMapSize"),budget:{spot:j.pick(this.settings.maxSpotShadows.value,"maxSpotShadows"),point:j.pick(this.settings.maxPointShadows.value,"maxPointShadows")}}),s=this._shadowmapPass.enabled?n.views:[],o=this.scene.spatialIndex;o.enabled&&(e.shadowCasters=Qr.among(o.queryLights(s)));let a=Qr.reaching(e.shadowCasters,s,t.transform.worldPosition);for(let c of new Set([...e.opaque,...e.transparent,...a]))(r=c.getBehaviour(W))===null||r===void 0||r.beforeRender();let{draws:l,triangles:h}=this._shadowmapPass.stats;return this._shadowmapPass.render(n,a),this.stats.add("shadows",this._shadowmapPass.stats.draws-l,this._shadowmapPass.stats.triangles-h),n}resize(e,t){var r;let n=this.currentRenderScale;e=Math.max(1,Math.floor(e*n)),t=Math.max(1,Math.floor(t*n));let s=this._views.get(bs);s?.scene.resize(e,t);for(let o of(r=s?.post)!==null&&r!==void 0?r:[])o.resize(e,t);for(let o of this._passes)o.resize(e,t)}destroy(){var e,t,r,n;this.disposeTargets(),this._sky.dispose(),this._probes.dispose(),(e=this._copy)===null||e===void 0||e.dispose(),(t=this.lightsUbo)===null||t===void 0||t.dispose();for(let s of this.effects)s.dispose();this._underwater.dispose(),this._sunRays.dispose(),(r=this._shadowmapPass)===null||r===void 0||r.dispose(),(n=this._shadows2D)===null||n===void 0||n.destroy();for(let s of this._passes)s.cleanup();this._copy=null}copyTo(e,t,r){let n=this._gl;e?e.bind():(n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight)),this.withFullscreenState(()=>{n.enable(n.DEPTH_TEST),n.depthFunc(n.ALWAYS),n.depthMask(!0);let s=this._copy;s.use(),s.bindTexture("u_color",t.colorTexture,0),s.bindTexture("u_depth",r.depthTexture,1),n.uniform1i(s.uniform("u_toneMapping"),this.settings.toneMapping),n.uniform1f(s.uniform("u_exposure"),this.settings.exposure.value),n.uniform1f(s.uniform("u_saturation"),this.settings.saturation.value),n.uniform1f(s.uniform("u_contrast"),this.settings.contrast.value),s.draw(),n.depthFunc(n.LESS)})}withFullscreenState(e){let t=this._gl,r=t.isEnabled(t.BLEND),n=t.isEnabled(t.CULL_FACE),s=t.isEnabled(t.DEPTH_TEST);t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),e(),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),r&&t.enable(t.BLEND),n&&t.enable(t.CULL_FACE),s?t.enable(t.DEPTH_TEST):t.disable(t.DEPTH_TEST)}colorFormat(){return this.settings.hdr&&ue.supportsFloatColor(this._gl)?"rgba16f":"rgba8"}ensureView(e,t,r){let n=this._views.get(e);return n&&n.scene.color!==this.colorFormat()&&(this.disposeView(n),n=void 0),n||(n={scene:new ue(this._gl,t,r,{color:this.colorFormat(),depth:"texture"}),post:[],copy:new rn(this._gl)},this._views.set(e,n)),n.scene.resize(t,r),n}updateFog(e,t){var r,n;let{sceneFog:s}=this.scene,o=(r=e.skybox[0])===null||r===void 0?void 0:r.getBehaviour(W),a=o instanceof tt?o:null,l=(n=a?.bindFogSky())!==null&&n!==void 0?n:null;Rt.set(s,s.enabled&&s.colorFromSky?l:null),yr.set(s,l&&a.drawCloudShadow(t.transform.worldPosition))}findSunRays(e,t){var r,n;let s=(n=(r=e.skybox[0])===null||r===void 0?void 0:r.getBehaviour(W))===null||n===void 0?void 0:n.shader;return this._sunRays.find(s instanceof ce?s.sunRays:null,t)}updateClouds(e,t){var r,n;let s=(r=e.skybox[0])===null||r===void 0?void 0:r.getBehaviour(W),o=(n=$.mainCamera)===null||n===void 0?void 0:n.transform.worldPosition;o&&s instanceof tt&&s.drawCloudVolume(o,t)}updateSky(e,t){var r,n;let s=(n=(r=e.skybox[0])===null||r===void 0?void 0:r.getBehaviour(W))!==null&&n!==void 0?n:void 0,o=s instanceof tt&&s.lightsScene?s:null;if(!o&&!e.reflectsSky)return null;let a=this._sky.update(s,t,performance.now());this.stats.add("reflections",a,a);let l=o&&this._sky.light;return l?l.map(h=>h*o.lightIntensity.value):null}postTarget(e,t){let r=e.scene,n=e.post[t];return(!n||n.color!==r.color)&&(n?.dispose(),n=e.post[t]=new ue(this._gl,r.width,r.height,{color:r.color,depth:null})),n.resize(r.width,r.height),n}disposeView(e){e.scene.dispose(),e.copy.dispose();for(let t of e.post)t.dispose()}disposeTargets(){for(let e of this._views.values())this.disposeView(e);this._views.clear()}applySettings(){this._shadowmapPass&&(this._shadowmapPass.enabled=j.pick(this.settings.shadowsEnabled,"shadows"),this._shadowmapPass.filter=j.pick(this.settings.shadowFilter,"shadowFilter"),this._shadowmapPass.cacheViews=this.settings.cacheShadows,this._retro.enabled=this.settings.retroEffect)}fromJson(e){super.fromJson(e),e.settings&&this.settings.fromJson(e.settings),this.applySettings()}toJsonObject(){return{...this.getBaseJsonInfo(),settings:this.settings.toJsonObject()}}};Vt.addDependency("RenderPipeline",Jt.instanciate,{name:"RenderPipeline",type:Ri.RenderBehaviour,path:"Renderers/RenderPipeline",description:"Forward render pipeline: shadow map, scene into an off-screen target, copy to the canvas."});var Bd={renderScale:[.1,4],shadowDistance:[.1,4],terrainLodBias:[.1,4],grassRadius:[.1,4],grassDensity:[0,4],treeDensity:[0,4],maxSpotShadows:[0,4],maxPointShadows:[0,2],terrainDetailDistance:[20,1e3]},zd={shadowMapSize:[Ne.Small,Ne.Medium,Ne.Large],reflections:[ye.Sky,ye.Probes,ye.Screen,ye.Fine],clouds:[Te.Flat,Te.Volume,Te.Fine],shadowFilter:[we.Hard,we.Soft,we.Softer]},Gd=["dynamicResolution","shadows","triplanar","treeShadows"],ci=class i{static{u(this,"QualityProfiles")}static load(e){i.set=i.read(e),i.active=null}static get names(){return i.set.profiles.map(e=>e.name)}static get current(){return i.active}static use(e){let t=i.set.profiles.find(r=>r.name===e);return e!==null&&!t?!1:(j.host={...t?.overrides},i.active=e,!0)}static suggested(e){return hi.suggestedQuality(e)===Ce.Low?i.set.mobile:i.set.desktop}static read(e){let t=e&&typeof e=="object"?e:{},r=[];for(let s of Array.isArray(t.profiles)?t.profiles:[]){let o=typeof s?.name=="string"?s.name.trim():"";o&&!r.some(a=>a.name===o)&&r.push({name:o,overrides:i.readOverrides(s.overrides)})}let n=u(s=>{var o,a;return(a=(o=r.find(l=>l.name===s))===null||o===void 0?void 0:o.name)!==null&&a!==void 0?a:null},"known");return{profiles:r,desktop:n(t.desktop),mobile:n(t.mobile)}}static readOverrides(e){let t=e&&typeof e=="object"?e:{},r={};for(let[n,s]of Object.entries(t)){let o=Bd[n],a=zd[n];o&&typeof s=="number"&&Number.isFinite(s)?r[n]=Math.min(o[1],Math.max(o[0],s)):(a&&a.includes(s)||Gd.includes(n)&&typeof s=="boolean")&&(r[n]=s)}return r}};ci.set=ci.read(null);ci.active=null;var st=class{static{u(this,"ResourceCache")}constructor(e){this.options=e,this.entries=new Map}async acquire(e){let t=this.entries.get(e);t||(t=this.startLoad(e)),t.refs++;try{let r=await t.promise;return this.createHandle(e,t,r)}catch(r){throw t.refs--,r}}peek(e){let t=this.entries.get(e);return t?.loaded?t.value:void 0}has(e){return this.entries.has(e)}remove(e,t){let r=this.entries.get(e);return!r||t!==void 0&&r.value!==t?!1:(this.entries.delete(e),!0)}trim(){let e=0;for(let[t,r]of this.entries)r.loaded&&r.refs===0&&(this.entries.delete(t),this.disposeValue(r.value),e++);return e}clear(){let e=[...this.entries.values()];this.entries.clear();for(let t of e)t.loaded&&this.disposeValue(t.value)}stats(){let e=0,t=0,r=0;for(let n of this.entries.values())n.loaded?n.refs===0&&t++:e++,r+=n.refs;return{entries:this.entries.size-e,loading:e,unused:t,references:r}}startLoad(e){let t={refs:0,loaded:!1,promise:void 0};return t.promise=this.options.load(e).then(r=>(this.entries.get(e)===t?(t.value=r,t.loaded=!0):this.disposeValue(r),r),r=>{throw this.entries.get(e)===t&&this.entries.delete(e),r}),this.entries.set(e,t),t}createHandle(e,t,r){let n=!1;return{key:e,value:r,release:u(()=>{n||(n=!0,this.entries.get(e)===t&&t.refs>0&&t.refs--)},"release")}}disposeValue(e){var t,r;try{(r=(t=this.options).dispose)===null||r===void 0||r.call(t,e)}catch(n){console.error("[ResourceCache] dispose failed",n)}}};var ar=class{static{u(this,"DefaultResourceLoader")}constructor(e){this.resolve=e}async loadText(e){let t=await fetch(await this.resolve(e));if(!t.ok)throw new Error(`Failed to load ${e} (HTTP ${t.status})`);return t.text()}async loadBinary(e){let t=await fetch(await this.resolve(e));if(!t.ok)throw new Error(`Failed to load ${e} (HTTP ${t.status})`);return t.arrayBuffer()}async loadImage(e){let t=await this.resolve(e);return new Promise((r,n)=>{let s=new Image;s.onload=()=>r(s),s.onerror=()=>n(new Error(`Failed to load image: ${e}`)),s.src=t})}};var Ua=class{static{u(this,"SeededRandom")}static create(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}};var Na=36/4,Fa=144,Ss=class i{static{u(this,"QuadRenderer")}constructor(e){this.gl=e,this.buffer=null,this.vao=null,this.sent=-1,this.capacity=0}draw(e,t,r=null){var n;if(!e.count)return 0;let s=this.gl,o=i.program(s,!!r);this.upload(e),s.useProgram(o.program),s.uniformMatrix4fv(o.uniform("u_matrix"),!1,t),s.uniform1i(o.uniform("u_atlas"),0),s.uniform1i(o.uniform("u_image"),1),r&&i.setWorld(s,o,r),s.disable(s.CULL_FACE),r?(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL)):s.disable(s.DEPTH_TEST),s.depthMask(!1),s.enable(s.BLEND),s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,Ut.shared.texture(s)),s.activeTexture(s.TEXTURE1),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer);for(let a of e.runs){s.bindTexture(s.TEXTURE_2D,(n=a.texture)!==null&&n!==void 0?n:Qe.get(s,"white"));for(let l=0;l<Na;l++)s.vertexAttribPointer(l,4,s.FLOAT,!1,Fa,a.first*Fa+l*16);s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,a.count)}return s.bindVertexArray(null),s.bindBuffer(s.ARRAY_BUFFER,null),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,null),s.depthMask(!0),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),e.runs.length}dispose(){this.gl.deleteBuffer(this.buffer),this.gl.deleteVertexArray(this.vao),this.buffer=this.vao=null,this.sent=-1,this.capacity=0}upload(e){let t=this.gl;if(!this.vao){this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao);for(let r=0;r<Na;r++)t.enableVertexAttribArray(r),t.vertexAttribDivisor(r,1);t.bindVertexArray(null)}this.sent!==e.version&&(this.sent=e.version,t.bindBuffer(t.ARRAY_BUFFER,this.buffer),this.capacity<e.data.byteLength&&(this.capacity=e.data.byteLength,t.bufferData(t.ARRAY_BUFFER,this.capacity,t.DYNAMIC_DRAW)),t.bufferSubData(t.ARRAY_BUFFER,0,e.data,0,e.count*36))}static setWorld(e,t,r){var n,s,o;let{fog:a}=r,l=!!a?.enabled;if(e.uniformMatrix4fv(t.uniform("u_model"),!1,r.model),e.uniform3f(t.uniform("u_eye"),r.eye[0],r.eye[1],r.eye[2]),e.uniform1i(t.uniform("u_fog"),l?1:0),e.uniform1i(t.uniform("u_fogSky"),$t.common),!l)return;let h=Rt.of(a);e.uniform4f(t.uniform("u_fogSun"),(n=h?.sun[0])!==null&&n!==void 0?n:0,(s=h?.sun[1])!==null&&s!==void 0?s:1,(o=h?.sun[2])!==null&&o!==void 0?o:0,h?1:0),h&&(e.uniform3fv(t.uniform("u_fogAirTint"),h.tint),e.uniform3fv(t.uniform("u_fogNight"),h.night)),e.uniform3fv(t.uniform("u_FogColor"),a.color.toVec3()),e.uniform1f(t.uniform("u_FogDensity"),a.density),e.uniform1i(t.uniform("u_fogType"),a.fogType),e.uniform1f(t.uniform("u_FogHeightFalloff"),a.heightFalloff),e.uniform1f(t.uniform("u_FogBaseHeight"),a.baseHeight)}static program(e,t){let r=i.programs.get(e);r||i.programs.set(e,r=new Map);let n=t?"world":"screen",s=r.get(n);if(!s){let o=u(h=>{let c=Ni(Me[h]);return t?c.replace(/^(#version[^\n]*\n)/,`$1#define WORLD
`):c},"source"),a=fe.link(e,o(C.vertex.quad),o(C.frag.quad)),l=new Map;s={program:a,uniform:u(h=>(l.has(h)||l.set(h,e.getUniformLocation(a,h)),l.get(h)),"uniform")},r.set(n,s)}return s}};Ss.programs=new WeakMap;var Vd=12,Oa=class i{static{u(this,"QuadTree")}constructor(e,t=4){this.leafSize=t,this.root=null,e.length&&(this.root=this.build([...e],0))}get box(){var e,t;return(t=(e=this.root)===null||e===void 0?void 0:e.box)!==null&&t!==void 0?t:null}query(e,t){this.root&&e.length&&this.walk(this.root,e,t)}walk(e,t,r){let n=i.partly(e.box,t);if(n===!0)return i.all(e,r);if(n.length){for(let s of e.items){let o=i.partly(s.box,n);(o===!0||o.length)&&r(s)}for(let s of e.children)this.walk(s,n,r)}}static partly(e,t){let r=[];for(let n of t){let s=Tt.contained(n,e);if(s===He.Inside)return!0;s===He.Partly&&r.push(n)}return r}static all(e,t){e.items.forEach(t);for(let r of e.children)i.all(r,t)}build(e,t){let r=Tt.empty();for(let l of e)Tt.include(r,l.box);if(e.length<=this.leafSize||t>=Vd)return{box:r,items:e,children:[]};let n=(r[0]+r[3])/2,s=(r[2]+r[5])/2,o=[[],[],[],[]];for(let l of e){let h=l.box;o[((h[0]+h[3])/2<n?0:1)+((h[2]+h[5])/2<s?0:2)].push(l)}let a=o.filter(l=>l.length);return a.length===1?{box:r,items:e,children:[]}:{box:r,items:[],children:a.map(l=>this.build(l,t+1))}}};var Ms,Rs=Symbol;(Ms=Rs.metadata)!==null&&Ms!==void 0||(Rs.metadata=Symbol.for("Symbol.metadata"));var ka=Rs.metadata,Pr=Symbol.for("omega.inspector"),ui=u((i,e)=>Object.prototype.hasOwnProperty.call(i,e),"own");function Is(i){if(!i)throw new Error("Inspector attributes need decorator metadata: import omega-game-engine before defining the class.");let e=i;return ui(e,Pr)||(e[Pr]={fields:{}}),e[Pr]}u(Is,"inspectorRecord");function Ba(i,e,t){if(typeof e!="string")return;let r=Is(i).fields;r[e]={...r[e],...t}}u(Ba,"writeField");function za(i){if(!ui(i,ka))return;let e=i[ka];return e&&ui(e,Pr)?e[Pr]:void 0}u(za,"ownInspectorRecord");function _t(i,e){if(i.kind!=="field")throw new Error(`Inspector attributes go on fields, not on a ${i.kind}.`);i.static||i.private||Ba(i.metadata,i.name,e)}u(_t,"onField");var di=u(i=>(e,t)=>_t(t,i),"fieldAttribute"),Dn=u(i=>(e,t)=>_t(t,i),"numberAttribute");function NM(i){return di({header:i})}u(NM,"header");function FM(i){return di({space:i??!0})}u(FM,"space");function OM(i){return di({label:i})}u(OM,"label");function kM(i){return di({tooltip:i})}u(kM,"tooltip");function BM(i){return(e,t)=>{t.kind==="class"?Is(t.metadata).description=i:_t(t,{description:i})}}u(BM,"description");function zM(i,e){_t(e,{hidden:!0})}u(zM,"hidden");function GM(i,e){_t(e,{readOnly:!0})}u(GM,"readOnly");function VM(i,e,t){return Dn({range:t===void 0?{min:i,max:e}:{min:i,max:e,step:t}})}u(VM,"range");function HM(i){return Dn({min:i})}u(HM,"min");function XM(i){return Dn({max:i})}u(XM,"max");function WM(i){return Dn({unit:i})}u(WM,"unit");function YM(i){return(e,t)=>_t(t,{enum:i})}u(YM,"enumOf");function JM(i){return di({order:i})}u(JM,"order");function qM(i,e){_t(e,{reference:{kind:"prefab"}})}u(qM,"prefab");function KM(i,e){if(e)return _t(e,{reference:{kind:"entity"}});let t=typeof i=="string"?i:Hd(i);return(r,n)=>_t(n,{reference:{kind:"entity",behaviour:t}})}u(KM,"entity");function Hd(i){var e;return((e=i.metadata)===null||e===void 0?void 0:e.name)||i.name}u(Hd,"classNameOf");function Xd(i){let e=[];for(let t=i;t&&t!==Function.prototype;t=Object.getPrototypeOf(t))e.unshift(t);return e}u(Xd,"lineage");function Ga(i,e){var t;e.namespace!==void 0&&(i.namespace=e.namespace),e.description!==void 0&&(i.description=e.description);for(let[r,n]of Object.entries((t=e.fields)!==null&&t!==void 0?t:{}))n&&(i.fields[r]={...i.fields[r],...n})}u(Ga,"merge");function Wd(i){let e={fields:{}};if(!i)return e;let t=typeof i=="function"?i:i.constructor;if(typeof t!="function")return e;for(let r of Xd(t)){let n=za(r);if(n&&Ga(e,n),ui(r,"inspector")){let s=r.inspector;s&&typeof s=="object"&&Ga(e,s)}}return e}u(Wd,"getInspectorSpec");function ZM(i){let e=Wd(i);return e.description!==void 0||Object.keys(e.fields).length>0}u(ZM,"hasInspectorSpec");var Q;(function(i){i[i.TEXTURE_2D=WebGL2RenderingContext.TEXTURE_2D]="TEXTURE_2D"})(Q||(Q={}));var ne;(function(i){i[i.NEAREST=WebGL2RenderingContext.NEAREST]="NEAREST",i[i.LINEAR=WebGL2RenderingContext.LINEAR]="LINEAR",i[i.NEAREST_MIPMAP_NEAREST=WebGL2RenderingContext.NEAREST_MIPMAP_NEAREST]="NEAREST_MIPMAP_NEAREST",i[i.LINEAR_MIPMAP_NEAREST=WebGL2RenderingContext.LINEAR_MIPMAP_NEAREST]="LINEAR_MIPMAP_NEAREST",i[i.NEAREST_MIPMAP_LINEAR=WebGL2RenderingContext.NEAREST_MIPMAP_LINEAR]="NEAREST_MIPMAP_LINEAR",i[i.LINEAR_MIPMAP_LINEAR=WebGL2RenderingContext.LINEAR_MIPMAP_LINEAR]="LINEAR_MIPMAP_LINEAR"})(ne||(ne={}));var Ye;(function(i){i[i.REPEAT=WebGL2RenderingContext.REPEAT]="REPEAT",i[i.MIRRORED_REPEAT=WebGL2RenderingContext.MIRRORED_REPEAT]="MIRRORED_REPEAT",i[i.CLAMP_TO_EDGE=WebGL2RenderingContext.CLAMP_TO_EDGE]="CLAMP_TO_EDGE"})(Ye||(Ye={}));var Ee;(function(i){i[i.MIN_FILTER=WebGL2RenderingContext.TEXTURE_MIN_FILTER]="MIN_FILTER",i[i.MAG_FILTER=WebGL2RenderingContext.TEXTURE_MAG_FILTER]="MAG_FILTER",i[i.WRAP_S=WebGL2RenderingContext.TEXTURE_WRAP_S]="WRAP_S",i[i.WRAP_T=WebGL2RenderingContext.TEXTURE_WRAP_T]="WRAP_T"})(Ee||(Ee={}));var Be=class i extends V{static{u(this,"Texture")}constructor(e,t){super("Texture"),this.gl=e,this.textureUri=t,this.image=null,this._glTexture=null,this.isLoaded=!1,this.isLoading=!1,this.minFilter=ne.LINEAR_MIPMAP_LINEAR,this.magFilter=ne.LINEAR,this.wrapS=Ye.MIRRORED_REPEAT,this.wrapT=Ye.MIRRORED_REPEAT,this._isBound=!1,this._width=0,this._height=0,this._loadPromise=null}setGL(e){this.gl=e}static createDepthTexture(e,t,r){let n=e.createTexture();if(!n)return console.error("Failed to create WebGL depth texture."),new i(e);e.bindTexture(Q.TEXTURE_2D,n),e.texImage2D(Q.TEXTURE_2D,0,e.DEPTH_COMPONENT32F,t,r,0,e.DEPTH_COMPONENT,e.FLOAT,null),e.texParameteri(Q.TEXTURE_2D,Ee.MIN_FILTER,ne.NEAREST),e.texParameteri(Q.TEXTURE_2D,Ee.MAG_FILTER,ne.NEAREST),e.texParameteri(Q.TEXTURE_2D,Ee.WRAP_S,Ye.CLAMP_TO_EDGE),e.texParameteri(Q.TEXTURE_2D,Ee.WRAP_T,Ye.CLAMP_TO_EDGE),e.bindTexture(Q.TEXTURE_2D,null);let s=new i(e);return s._glTexture=n,s.isLoaded=!0,s._width=t,s._height=r,s}static create(e,t,r,n=null){let s=e.createTexture();if(!s)return console.error("Failed to create WebGL texture."),new i(e);e.bindTexture(Q.TEXTURE_2D,s),n===null?(e.texImage2D(Q.TEXTURE_2D,0,e.RGBA8,t,r,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(Q.TEXTURE_2D,Ee.MIN_FILTER,ne.NEAREST),e.texParameteri(Q.TEXTURE_2D,Ee.MAG_FILTER,ne.NEAREST)):(e.texImage2D(Q.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(Q.TEXTURE_2D,Ee.MIN_FILTER,ne.LINEAR_MIPMAP_LINEAR),e.texParameteri(Q.TEXTURE_2D,Ee.MAG_FILTER,ne.LINEAR),e.generateMipmap(Q.TEXTURE_2D)),e.texParameteri(Q.TEXTURE_2D,Ee.WRAP_S,Ye.CLAMP_TO_EDGE),e.texParameteri(Q.TEXTURE_2D,Ee.WRAP_T,Ye.CLAMP_TO_EDGE),e.bindTexture(Q.TEXTURE_2D,null);let o=new i(e);return o._glTexture=s,o.isLoaded=!0,o._width=t,o._height=r,o}load(){var e;if(this._loadPromise)return this._loadPromise;if(this.isLoaded)return Promise.resolve();if(!this.gl)return Promise.reject(new Error("WebGL context not available."));if(!this.textureUri)return Promise.reject(new Error("Failed to load image. Please provide a texture URL!"));let t=this.textureUri,r=(e=this.loader)!==null&&e!==void 0?e:O.defaultLoader;return this.isLoading=!0,this._loadPromise=r.loadImage(t).then(n=>{if(this.isLoading=!1,!this.gl)throw new Error("WebGL context is null after loading.");this.image=n,this.isLoaded=!0,this._width=n.width,this._height=n.height,this.createGLTexture(this.gl)},n=>{throw this.isLoading=!1,this.isLoaded=!1,this.image=null,this._loadPromise=null,new Error(`Failed to load image: ${t}. Error: ${n}`)}),this._loadPromise}createGLTexture(e){if(!this.isLoaded||!this.image){console.warn("Image not loaded or image data is missing. Cannot create WebGL texture.");return}this._glTexture=e.createTexture(),this.bind(),e.texImage2D(Q.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,this.image),this.setTextureParameters(),this.unBind()}rebuild(){if(!this.gl||!this.isLoaded||!this.image){console.warn("Cannot rebuild texture. Either WebGL context, image, or loading status is invalid.");return}this.bind(),this.gl.texImage2D(Q.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,this.image),this.setTextureParameters(),this.unBind()}setTextureParameters(){this.gl&&(this.bind(),this.gl.texParameteri(Q.TEXTURE_2D,Ee.MIN_FILTER,this.minFilter),this.gl.texParameteri(Q.TEXTURE_2D,Ee.MAG_FILTER,this.magFilter),this.gl.texParameteri(Q.TEXTURE_2D,Ee.WRAP_S,this.wrapS),this.gl.texParameteri(Q.TEXTURE_2D,Ee.WRAP_T,this.wrapT),this.gl.generateMipmap(Q.TEXTURE_2D),this.unBind())}setMinFilter(e){this.minFilter=e,this.setTextureParameters()}setMagFilter(e){this.magFilter=e,this.setTextureParameters()}setWrapS(e){this.wrapS=e,this.setTextureParameters()}setWrapT(e){this.wrapT=e,this.setTextureParameters()}setPixels(e,t,r,n,s){if(!this.gl||!this._glTexture){console.warn("Cannot set pixels. WebGL context or texture is not available.");return}this.bind(),s instanceof HTMLImageElement||s instanceof HTMLCanvasElement||s instanceof HTMLVideoElement?this.gl.texSubImage2D(this.gl.TEXTURE_2D,0,e,t,this.gl.RGBA,this.gl.UNSIGNED_BYTE,s):this.gl.texSubImage2D(this.gl.TEXTURE_2D,0,e,t,r,n,this.gl.RGBA,this.gl.UNSIGNED_BYTE,s),this.unBind()}getPixels(e,t){if(!this.gl||!this._glTexture)return console.warn("Cannot get pixels. WebGL context or texture is not available."),null;let r=this.gl.createFramebuffer();this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,r),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,Q.TEXTURE_2D,this._glTexture,0);let n=new Uint8Array(e*t*4);return this.gl.readPixels(0,0,e,t,this.gl.RGBA,this.gl.UNSIGNED_BYTE,n),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.deleteFramebuffer(r),n}bind(){this.gl&&(this.gl.bindTexture(Q.TEXTURE_2D,this._glTexture),this._isBound=!0)}unBind(){!this.gl||!this._isBound||(this.gl.bindTexture(Q.TEXTURE_2D,null),this._isBound=!1)}get glTexture(){return this._glTexture}get isImageLoaded(){return this.isLoaded}get width(){return this._width}get height(){return this._height}destroy(){if(this.gl&&this._glTexture){let e=this._glTexture;this._glTexture=null,this.gl.deleteTexture(e),O.forgetTexture(this)}this.image=null,this.isLoaded=!1}toJsonObject(){return{...super.toJsonObject(),url:this.textureUri,minFilter:this.minFilter,magFilter:this.magFilter,wrapS:this.wrapS,wrapT:this.wrapT}}fromJson(e){super.fromJson(e),this.textureUri=e.url,e.minFilter&&(this.minFilter=e.minFilter),e.magFilter&&(this.magFilter=e.magFilter),e.wrapS&&(this.wrapS=e.wrapS),e.wrapT&&(this.wrapT=e.wrapT),this.isImageLoaded&&this.setTextureParameters()}};var xr=class i extends Be{static{u(this,"CubemapTexture")}constructor(e,t){super(e),this.gl=e,this.textureUris=t,this._className="CubemapTexture",this.isWhiteCubemap=!1,this.imagesData=[],this.loadedImages=[null,null,null,null,null,null]}static createWhiteCubemap(e){let t=new i(e);return t.isWhiteCubemap=!0,t.generateWhiteCubemap(e),t.isLoaded=!0,t}generateWhiteCubemap(e){if(this._glTexture=e.createTexture(),!this._glTexture){console.error("Failed to create WebGL texture for white cubemap.");return}e.bindTexture(e.TEXTURE_CUBE_MAP,this._glTexture);let t=new Uint8Array([255,255,255,255]),r=[e.TEXTURE_CUBE_MAP_POSITIVE_X,e.TEXTURE_CUBE_MAP_NEGATIVE_X,e.TEXTURE_CUBE_MAP_POSITIVE_Y,e.TEXTURE_CUBE_MAP_NEGATIVE_Y,e.TEXTURE_CUBE_MAP_POSITIVE_Z,e.TEXTURE_CUBE_MAP_NEGATIVE_Z];for(let n of r)e.texImage2D(n,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,t);this.minFilter=e.NEAREST,this.magFilter=e.NEAREST,this.wrapS=e.CLAMP_TO_EDGE,this.wrapT=e.CLAMP_TO_EDGE,e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,this.minFilter),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,this.magFilter),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,this.wrapS),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,this.wrapT),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_R,this.wrapT),e.bindTexture(e.TEXTURE_CUBE_MAP,null),this._width=1,this._height=1}async load(){if(!(this.isLoading||this.isImageLoaded))return this.isLoading=!0,new Promise((e,t)=>{if(this.isWhiteCubemap){this.gl?(this.generateWhiteCubemap(this.gl),this.isLoaded=!0,this.isLoading=!1,e()):t(new Error("GL context missing for white cubemap."));return}if(!this.textureUris||this.textureUris.length!==6){t(new Error("Cubemap requires exactly six texture URIs."));return}for(let r=0;r<this.textureUris.length;r++){this.loadedImages[r]=null;let n=new Image;n.onload=()=>{this.setLoadedImage(r,!0),this.allImagesFetchedAndLoaded()&&e()},n.onerror=s=>{this.setLoadedImage(r,!1),t(new Error(`Failed to load image: ${this.textureUris[r]}. Error: ${s}`))},O.resolveUri(this.textureUris[r]).then(s=>{n.src=s},s=>t(new Error(`Failed to resolve ${this.textureUris[r]}: ${s}`))),this.imagesData[r]=n}})}allImagesFetchedAndLoaded(){var e;return this.loadedImages.filter(t=>t===!0).length===((e=this.textureUris)===null||e===void 0?void 0:e.length)}allImagesFetched(){return this.loadedImages.filter(e=>e==null).length===0}setLoadedImage(e,t){this.loadedImages[e]=t,this.allImagesFetchedAndLoaded()&&!this.isImageLoaded&&this.gl?(this.createGLTexture(this.gl),this.isLoaded=!0,this.isLoading=!1):this.allImagesFetched()&&!this.allImagesFetchedAndLoaded()&&console.error("Was not possible to get all images!")}bind(){this.gl&&this.gl.bindTexture(this.gl.TEXTURE_CUBE_MAP,this._glTexture)}createGLTexture(e){if(this._glTexture=e.createTexture(),!this._glTexture){console.error("Failed to create WebGL texture for cubemap.");return}this.bind(),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,this.minFilter),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,this.magFilter),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,this.wrapS),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,this.wrapT),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_R,this.wrapT);let t=[{target:e.TEXTURE_CUBE_MAP_POSITIVE_X,image:this.imagesData[0]},{target:e.TEXTURE_CUBE_MAP_NEGATIVE_X,image:this.imagesData[1]},{target:e.TEXTURE_CUBE_MAP_POSITIVE_Y,image:this.imagesData[2]},{target:e.TEXTURE_CUBE_MAP_NEGATIVE_Y,image:this.imagesData[3]},{target:e.TEXTURE_CUBE_MAP_POSITIVE_Z,image:this.imagesData[4]},{target:e.TEXTURE_CUBE_MAP_NEGATIVE_Z,image:this.imagesData[5]}],r=0,n=e.RGBA,s=e.RGBA,o=e.UNSIGNED_BYTE;t.forEach(a=>{e.texImage2D(a.target,r,n,s,o,a.image)}),e.generateMipmap(e.TEXTURE_CUBE_MAP),this.unBind()}setTextureUris(e){e?.length!==6&&console.error(`Incorrect number of uris: 6 were expected but ${e.length} were given!`),this.textureUris=e}toJsonObject(){return{...super.toJsonObject(),uris:this.textureUris,isWhiteCubemap:this.isWhiteCubemap}}fromJson(e){var t;super.fromJson(e),this.textureUris=e.uris,this.isWhiteCubemap=(t=e.isWhiteCubemap)!==null&&t!==void 0?t:!1,this.isLoaded=!1,this.isLoading=!1,this.loadedImages=[null,null,null,null,null,null],this.imagesData=[]}};var Cs="rendertexture://",lr=class i extends Be{static{u(this,"RenderTexture")}constructor(e,t){super(e,i.uriOf(t)),this.targets=[null,null],this.readIndex=0,this.written=!1,this.isLoaded=!0,this.name=this.textureName}get textureName(){return this.textureUri.slice(Cs.length)}get glTexture(){var e,t;return this.written&&(t=(e=this.targets[this.readIndex])===null||e===void 0?void 0:e.colorTexture)!==null&&t!==void 0?t:null}beginWrite(e,t){let r=1-this.readIndex,n=this.targets[r];return n||(n=this.targets[r]=new ue(this.gl,e,t,{color:"rgba8",depth:null})),n.resize(e,t),this._width=n.width,this._height=n.height,n}endWrite(){this.readIndex=1-this.readIndex,this.written=!0}load(){return Promise.resolve()}setTextureParameters(){}bind(){var e;(e=this.gl)===null||e===void 0||e.bindTexture(this.gl.TEXTURE_2D,this.glTexture),this._isBound=!0}destroy(){for(let e of this.targets)e?.dispose();this.targets[0]=this.targets[1]=null,this.written=!1}static isUri(e){return!!e&&e.startsWith(Cs)}static uriOf(e){return i.isUri(e)?e:Cs+e}};var Va=class{static{u(this,"TextureArray")}constructor(e,t,r){this.gl=e,this.size=t,this.layers=r,this.glTexture=null;let n=e.createTexture();this.glTexture=n,e.bindTexture(e.TEXTURE_2D_ARRAY,n);let s=Math.floor(Math.log2(t))+1;e.texStorage3D(e.TEXTURE_2D_ARRAY,s,e.RGBA8,t,t,Math.max(1,r)),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.REPEAT),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR);let o=e.getExtension("EXT_texture_filter_anisotropic");if(o){let a=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT);e.texParameterf(e.TEXTURE_2D_ARRAY,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,a))}e.bindTexture(e.TEXTURE_2D_ARRAY,null)}setLayer(e,t){let r=this.gl;r.bindTexture(r.TEXTURE_2D_ARRAY,this.glTexture),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,e,this.size,this.size,1,r.RGBA,r.UNSIGNED_BYTE,t instanceof Uint8ClampedArray?new Uint8Array(t.buffer,t.byteOffset,t.byteLength):t),r.bindTexture(r.TEXTURE_2D_ARRAY,null)}generateMipmaps(){let e=this.gl;e.bindTexture(e.TEXTURE_2D_ARRAY,this.glTexture),e.generateMipmap(e.TEXTURE_2D_ARRAY),e.bindTexture(e.TEXTURE_2D_ARRAY,null)}bind(e){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D_ARRAY,this.glTexture)}destroy(){this.glTexture&&this.gl.deleteTexture(this.glTexture),this.glTexture=null}};var Ha="Kaydara FBX Binary  ",ie=class i{static{u(this,"FbxReader")}static version(e){return e.byteLength<27||new TextDecoder("ascii").decode(new Uint8Array(e,0,Ha.length))!==Ha?null:new DataView(e).getUint32(23,!0)}static isFbx(e){return i.version(e)!==null||i.isAscii(e)}static async read(e){if(i.version(e)===null&&i.isAscii(e))return i.readAscii(new TextDecoder("utf-8").decode(e));let t=i.version(e);if(t===null)throw new Error("Not an FBX file.");if(t<7e3)throw new Error(`FBX ${t/1e3} is not supported: export as FBX 7.x binary (Mixamo: "FBX Binary").`);let r=new Ls(e,t>=7500),n=r.readNodes(27,e.byteLength);return await Promise.all(r.pending.map(i.inflateInto)),{version:t,nodes:n}}static readAscii(e){var t;let r=new Ds(e),n=i.parseAsciiNodes(r,!1),s=n.find(a=>a.name==="FBXHeaderExtension"),o=Number((t=i.value(s,"FBXVersion"))!==null&&t!==void 0?t:7e3);if(o<7e3)throw new Error(`FBX ${o/1e3} is not supported: export as FBX 7.x (Mixamo: "FBX Binary").`);return{version:o,nodes:n}}static child(e,t){return e?.children.find(r=>r.name===t)}static value(e,t){var r;return(r=i.child(e,t))===null||r===void 0?void 0:r.props[0]}static decodeArray(e,t,r){let n=new DataView(t.buffer,t.byteOffset,t.byteLength);switch(e){case"f":{let s=new Float32Array(r);for(let o=0;o<r;o++)s[o]=n.getFloat32(o*4,!0);return s}case"d":{let s=new Float64Array(r);for(let o=0;o<r;o++)s[o]=n.getFloat64(o*8,!0);return s}case"i":{let s=new Int32Array(r);for(let o=0;o<r;o++)s[o]=n.getInt32(o*4,!0);return s}case"l":{let s=new Float64Array(r);for(let o=0;o<r;o++)s[o]=Number(n.getBigInt64(o*8,!0));return s}case"b":{let s=[];for(let o=0;o<r;o++)s.push(t[o]!==0);return s}}throw new Error(`Unknown FBX array type '${e}'.`)}static isAscii(e){let t=new TextDecoder("utf-8").decode(new Uint8Array(e,0,Math.min(e.byteLength,1024)));return/^\s*;\s*FBX\s/.test(t)||t.includes("FBXHeaderExtension:")}static async inflateInto(e){let t=new Blob([e.bytes]).stream().pipeThrough(new DecompressionStream("deflate")),r=new Uint8Array(await new Response(t).arrayBuffer());e.props[e.index]=i.decodeArray(e.type,r,e.length)}static parseAsciiNodes(e,t){let r=[];for(;;){let n=e.peek();if(!n)break;if(n.kind==="}"){t&&e.next();break}e.next(),n.kind==="key"&&r.push(i.parseAsciiNode(n.value,e))}return r}static parseAsciiNode(e,t){let r=[],n=[],s=!0;for(;;){let o=t.peek();if(!o||o.kind==="key"||o.kind==="}")break;if(o.kind===","){t.next(),s=!0;continue}if(o.kind==="{"){t.next(),n=i.parseAsciiNodes(t,!0);break}if(!s)break;if(t.next(),s=!1,o.kind==="count"){r.push(i.parseAsciiArray(e,Number(o.value),t));break}r.push(o.kind==="number"?Number(o.value):o.value)}if(e==="Content"){let o=r.filter(h=>typeof h=="string"&&h.length>0).map(i.decodeBase64),a=new Uint8Array(o.reduce((h,c)=>h+c.length,0)),l=0;for(let h of o)a.set(h,l),l+=h.length;return{name:e,props:a.length?[a]:[],children:n}}return{name:e,props:r,children:n}}static parseAsciiArray(e,t,r){var n;let s=Yd.test(e)?new Int32Array(t):new Float64Array(t);if(((n=r.peek())===null||n===void 0?void 0:n.kind)!=="{")return s;r.next();let o=0;for(;;){let a=r.next();if(!a||a.kind==="}")break;a.kind==="number"&&o<t&&(s[o++]=Number(a.value))}return s}static decodeBase64(e){let t=atob(e.replace(/[^A-Za-z0-9+/=]/g,"")),r=new Uint8Array(t.length);for(let n=0;n<t.length;n++)r[n]=t.charCodeAt(n);return r}},Ls=class{static{u(this,"Reader")}constructor(e,t){this.wide=t,this.text=new TextDecoder("utf-8"),this.pending=[],this.view=new DataView(e),this.bytes=new Uint8Array(e)}readNodes(e,t){let r=[],n=e,s=this.wide?25:13;for(;n+s<=t;){let o=this.wide?Number(this.view.getBigUint64(n,!0)):this.view.getUint32(n,!0),a=this.wide?Number(this.view.getBigUint64(n+8,!0)):this.view.getUint32(n+4,!0),l=this.wide?Number(this.view.getBigUint64(n+16,!0)):this.view.getUint32(n+8,!0),h=this.bytes[n+s-1];if(o===0)break;let c=n+s,d=this.text.decode(this.bytes.subarray(c,c+h)),f=c+h,m=this.readProps(f,a),p=f+l,v=p<o?this.readNodes(p,o):[];r.push({name:d,props:m,children:v}),n=o}return r}readProps(e,t){let r=[],n=this.view,s=e;for(let o=0;o<t;o++){let a=String.fromCharCode(this.bytes[s++]);switch(a){case"Y":r.push(n.getInt16(s,!0)),s+=2;break;case"C":r.push(this.bytes[s]!==0),s+=1;break;case"I":r.push(n.getInt32(s,!0)),s+=4;break;case"F":r.push(n.getFloat32(s,!0)),s+=4;break;case"D":r.push(n.getFloat64(s,!0)),s+=8;break;case"L":r.push(Number(n.getBigInt64(s,!0))),s+=8;break;case"S":case"R":{let l=n.getUint32(s,!0),h=this.bytes.subarray(s+4,s+4+l);r.push(a==="S"?this.text.decode(h):h.slice()),s+=4+l;break}case"f":case"d":case"l":case"i":case"b":{let l=n.getUint32(s,!0),h=n.getUint32(s+4,!0),c=n.getUint32(s+8,!0),d=this.bytes.subarray(s+12,s+12+c);s+=12+c,h===1?(r.push(new Uint8Array(0)),this.pending.push({props:r,index:r.length-1,type:a,length:l,bytes:d.slice()})):r.push(ie.decodeArray(a,d.slice(),l));break}default:throw new Error(`Unknown FBX property type '${a}' at byte ${s-1}.`)}}return r}},Yd=/(Index|Indexes|Indices)$/,Ds=class{static{u(this,"AsciiTokens")}constructor(e){this.s=e,this.i=0,this.peeked=null}peek(){return this.peeked||(this.peeked=this.read()),this.peeked}next(){let e=this.peek();return this.peeked=null,e}read(){let e=this.s;for(;;){for(;this.i<e.length&&e.charCodeAt(this.i)<=32;)this.i++;if(this.i>=e.length)return null;if(e[this.i]!==";")break;for(;this.i<e.length&&e[this.i]!==`
`;)this.i++}let t=e[this.i];if(t==="{"||t==="}"||t===",")return this.i++,{kind:t,value:t};if(t==='"'){let s=e.indexOf('"',this.i+1),o=e.slice(this.i+1,s<0?e.length:s).replace(/&quot;/g,'"');return this.i=s<0?e.length:s+1,{kind:"string",value:o}}if(t==="*"){let s=this.i+1;for(;s<e.length&&/[0-9]/.test(e[s]);)s++;let o=e.slice(this.i+1,s);return this.i=s,{kind:"count",value:o}}let r=this.i;for(;r<e.length&&/[^\s,{}":;]/.test(e[r]);)r++;r===this.i&&r++;let n=e.slice(this.i,r);return this.i=r,e[r]===":"?(this.i++,{kind:"key",value:n}):{kind:/^[-+]?(\d|\.\d)/.test(n)?"number":"word",value:n}}};var Ur=class i{static{u(this,"AnimationClip")}constructor(e,t,r=i.durationOf(t)){this.name=e,this.channels=t,this.duration=r}static durationOf(e){let t=0;for(let r of e)r.times.length&&(t=Math.max(t,r.times[r.times.length-1]));return t}};var Xa=46186158e3,ot=class{static{u(this,"FbxParser")}static async parse(e,t={}){var r;let{nodes:n}=await ie.read(e);return new Ps(n,(r=t.fps)!==null&&r!==void 0?r:30).convert()}static eulerToQuat(e,t){var r;let n=L.create(),s=L.create();for(let o of(r=Jd[t])!==null&&r!==void 0?r:"XYZ"){let a=e["XYZ".indexOf(o)]*(Math.PI/180);L.setAxisAngle(s,qd[o],a),L.multiply(n,s,n)}return n}},Ps=class i{static{u(this,"FbxConverter")}constructor(e,t){this.root=e,this.fps=t,this.objects=new Map,this.connections=[],this.nodeIndexById=new Map,this.model={nodes:[],meshes:[],skins:[],clips:[],materials:[],images:[],unitScale:.01},this.imageIndexById=new Map,this.materialIndexById=new Map}convert(){var e,t,r,n;this.readSettings();for(let s of(t=(e=this.root.find(o=>o.name==="Objects"))===null||e===void 0?void 0:e.children)!==null&&t!==void 0?t:[]){let[o,a,l]=s.props;this.objects.set(o,{id:o,name:i.cleanName(a),kind:s.name,type:l??"",node:s})}for(let s of(n=(r=this.root.find(o=>o.name==="Connections"))===null||r===void 0?void 0:r.children)!==null&&n!==void 0?n:[]){let[o,a,l,h]=s.props;this.connections.push({type:o,child:a,parent:l,property:h})}return this.readNodes(),this.readMeshes(),this.readAnimations(),this.model}readSettings(){var e,t;let r=i.props70(this.root.find(o=>o.name==="GlobalSettings")),n=(e=r.get("UnitScaleFactor"))===null||e===void 0?void 0:e[0];typeof n=="number"&&n>0&&(this.model.unitScale=n/100);let s=(t=r.get("UpAxis"))===null||t===void 0?void 0:t[0];typeof s=="number"&&s!==1&&console.warn(`FBX: up axis ${"XYZ"[s]} is not converted; the model may lie on its side.`)}readNodes(){let e=[...this.objects.values()].filter(s=>s.kind==="Model"),t=new Set(e.map(s=>s.id)),r=new Map;for(let s of this.connections)s.type==="OO"&&t.has(s.child)&&t.has(s.parent)&&r.set(s.child,s.parent);let n=u(s=>{if(this.nodeIndexById.has(s.id))return;let o=r.get(s.id);o!==void 0&&n(this.objects.get(o));let a=o!==void 0?this.nodeIndexById.get(o):-1;this.nodeIndexById.set(s.id,this.model.nodes.length),this.model.nodes.push({name:s.name,parent:a,...i.localTransform(s.node)})},"visit");e.forEach(n)}readMeshes(){var e,t;for(let r of this.objects.values()){if(r.kind!=="Model"||r.type!=="Mesh")continue;let n=this.childrenOf(r.id).find(c=>c.kind==="Geometry");if(!n)continue;let s=this.model.nodes[this.nodeIndexById.get(r.id)],o=this.childrenOf(n.id).find(c=>c.kind==="Deformer"&&c.type==="Skin"),a=o?this.childrenOf(o.id).filter(c=>c.kind==="Deformer"&&c.type==="Cluster"):[],l=i.buildMesh(n.node,a.map(c=>c.node));if(s.mesh=this.model.meshes.length,this.model.meshes.push(l),a.length){let c={joints:[],inverseBindMatrices:[]},d=(e=this.bindPose().get(r.id))!==null&&e!==void 0?e:this.globalMatrix(this.nodeIndexById.get(r.id));for(let f of a){let m=this.childrenOf(f.id).find(g=>g.kind==="Model");c.joints.push(m?this.nodeIndexById.get(m.id):0);let p=i.matrixOf(ie.value(f.node,"TransformLink")),v=(t=S.invert(S.create(),p))!==null&&t!==void 0?t:S.create();c.inverseBindMatrices.push(S.multiply(v,v,d))}s.skin=this.model.skins.length,this.model.skins.push(c)}let h=this.childrenOf(r.id).find(c=>c.kind==="Material");h&&(s.material=this.readMaterial(h))}}readMaterial(e){var t,r,n;let s=this.materialIndexById.get(e.id);if(s!==void 0)return s;let o=i.props70(e.node),a=(r=(t=o.get("DiffuseColor"))!==null&&t!==void 0?t:o.get("Diffuse"))!==null&&r!==void 0?r:[.8,.8,.8],l={name:e.name,color:[a[0],a[1],a[2],1]};for(let h of this.connections){if(h.type!=="OP"||h.parent!==e.id)continue;let c=this.objects.get(h.child);if(c?.kind!=="Texture")continue;let d=this.readTextureImage(c);if(d===void 0)continue;let f=(n=h.property)!==null&&n!==void 0?n:"";/^Diffuse/.test(f)?l.albedo=d:/Normal|Bump/.test(f)?l.normal=d:/^Specular|Reflection/.test(f)?l.specular=d:/^Emissive|Glow/.test(f)&&(l.emissive=d)}return l.albedo!==void 0&&(l.color=[1,1,1,1]),this.materialIndexById.set(e.id,this.model.materials.length),this.model.materials.push(l),this.model.materials.length-1}readTextureImage(e){var t,r,n;let s=this.childrenOf(e.id).find(d=>d.kind==="Video");if(!s)return;let o=this.imageIndexById.get(s.id);if(o!==void 0)return o;let a=ie.value(s.node,"Content");if(!(a instanceof Uint8Array)||a.length===0)return;let l=String((r=(t=ie.value(s.node,"RelativeFilename"))!==null&&t!==void 0?t:ie.value(s.node,"Filename"))!==null&&r!==void 0?r:s.name),h=(n=l.split(/[\\/]/).pop())!==null&&n!==void 0?n:l,c={name:h,mimeType:i.mimeOf(a,h),data:a};return this.imageIndexById.set(s.id,this.model.images.length),this.model.images.push(c),this.model.images.length-1}readAnimations(){for(let e of this.objects.values()){if(e.kind!=="AnimationStack")continue;let t=this.readStack(e);t&&this.model.clips.push(t)}}readStack(e){var t,r,n;let s=new Map,o=1/0,a=-1/0;for(let f of this.childrenOf(e.id).filter(m=>m.kind==="AnimationLayer"))for(let m of this.childrenOf(f.id).filter(p=>p.kind==="AnimationCurveNode")){let p=this.connections.find(E=>{var A;return E.type==="OP"&&E.child===m.id&&((A=this.objects.get(E.parent))===null||A===void 0?void 0:A.kind)==="Model"});if(!p)continue;let v=p.property==="Lcl Translation"?"T":p.property==="Lcl Rotation"?"R":p.property==="Lcl Scaling"?"S":null,g=this.nodeIndexById.get(p.parent);if(!v||g===void 0)continue;let _=i.props70(m.node),T=this.model.nodes[g],w=(t=s.get(g))!==null&&t!==void 0?t:{T:[],R:[],S:[]},b=v==="T"?T.translation:v==="S"?T.scale:null;["X","Y","Z"].forEach((E,A)=>{var R;let I=this.connections.find(F=>F.type==="OP"&&F.parent===m.id&&F.property===`d|${E}`),P=I&&this.objects.get(I.child);if(P?.kind==="AnimationCurve"){let F=ie.value(P.node,"KeyTime"),z=ie.value(P.node,"KeyValueFloat");if(F&&z&&F.length){w[v][A]={times:F,values:z},o=Math.min(o,F[0]),a=Math.max(a,F[F.length-1]);return}}let D=(R=_.get(`d|${E}`))===null||R===void 0?void 0:R[0];w[v][A]=typeof D=="number"?D:b?b[A]:0}),s.set(g,w)}if(!s.size||!isFinite(o))return null;let l=Math.max(1,Math.round((a-o)/Xa*this.fps))+1,h=new Float32Array(l);for(let f=0;f<l;f++)h[f]=f/this.fps;let c=u(f=>o+f/this.fps*Xa,"tick"),d=[];for(let[f,m]of s){let p=this.model.nodes[f],v=this.fbxNodeOf(f);if(m.T.length){let g=new Float32Array(l*3);for(let _=0;_<l;_++)for(let T=0;T<3;T++)g[_*3+T]=i.evaluate(m.T[T],c(_));d.push({target:p.name,property:"translation",times:h,values:g,interpolation:"LINEAR"})}if(m.R.length){let g=i.props70(v),_=Number((n=(r=g.get("RotationOrder"))===null||r===void 0?void 0:r[0])!==null&&n!==void 0?n:0),T=ot.eulerToQuat(i.vec3Of(g.get("PreRotation")),0),w=L.invert(L.create(),ot.eulerToQuat(i.vec3Of(g.get("PostRotation")),0)),b=new Float32Array(l*4),E=L.create();for(let A=0;A<l;A++){let R=x.fromValues(i.evaluate(m.R[0],c(A)),i.evaluate(m.R[1],c(A)),i.evaluate(m.R[2],c(A)));L.multiply(E,T,ot.eulerToQuat(R,_)),L.multiply(E,E,w),L.normalize(E,E),A>0&&E[0]*b[A*4-4]+E[1]*b[A*4-3]+E[2]*b[A*4-2]+E[3]*b[A*4-1]<0&&L.scale(E,E,-1),b.set(E,A*4)}d.push({target:p.name,property:"rotation",times:h,values:b,interpolation:"LINEAR"})}if(m.S.length){let g=new Float32Array(l*3);for(let _=0;_<l;_++)for(let T=0;T<3;T++)g[_*3+T]=i.evaluate(m.S[T],c(_));d.push({target:p.name,property:"scale",times:h,values:g,interpolation:"LINEAR"})}}return new Ur(e.name||`Clip ${this.model.clips.length}`,d)}childrenOf(e){let t=[];for(let r of this.connections){if(r.parent!==e)continue;let n=this.objects.get(r.child);n&&t.push(n)}return t}bindPose(){if(this.bindPoseMatrices)return this.bindPoseMatrices;this.bindPoseMatrices=new Map;for(let e of this.objects.values())if(!(e.kind!=="Pose"||e.type!=="BindPose"))for(let t of e.node.children.filter(r=>r.name==="PoseNode")){let r=ie.value(t,"Node"),n=ie.value(t,"Matrix");typeof r=="number"&&n&&this.bindPoseMatrices.set(r,i.matrixOf(n))}return this.bindPoseMatrices}globalMatrix(e){let t=this.model.nodes[e],r=S.fromRotationTranslationScale(S.create(),t.rotation,t.translation,t.scale);return t.parent>=0?S.multiply(r,this.globalMatrix(t.parent),r):r}fbxNodeOf(e){var t;for(let[r,n]of this.nodeIndexById)if(n===e)return(t=this.objects.get(r))===null||t===void 0?void 0:t.node}static layer(e,t,r){var n,s;let o=ie.value(e,t);if(!e||!o)return null;let a=String((n=ie.value(e,"MappingInformationType"))!==null&&n!==void 0?n:"ByPolygonVertex"),l=String((s=ie.value(e,"ReferenceInformationType"))!==null&&s!==void 0?s:"Direct"),h=ie.value(e,r),c=l!=="Direct"&&h instanceof Int32Array;return{data:o,index(d,f,m){let p=a==="ByPolygonVertex"?d:a==="ByPolygon"?m:a==="AllSame"?0:f;return c?h[p]:p}}}static buildMesh(e,t){var r,n;let s=(r=ie.value(e,"Vertices"))!==null&&r!==void 0?r:new Float64Array(0),o=(n=ie.value(e,"PolygonVertexIndex"))!==null&&n!==void 0?n:new Int32Array(0),a=i.layer(ie.child(e,"LayerElementNormal"),"Normals","NormalsIndex"),l=i.layer(ie.child(e,"LayerElementUV"),"UV","UVIndex"),h=Array.from({length:s.length/3},()=>[]);t.forEach((w,b)=>{var E;let A=ie.value(w,"Indexes"),R=ie.value(w,"Weights");if(!(!A||!R))for(let I=0;I<A.length;I++)(E=h[A[I]])===null||E===void 0||E.push([b,R[I]])});let c=t.length>0,d=c?new pt([]):new X([]);d.providedNormals=!!a;let f=[],m=[],p=new Map,v=0,g=u((w,b,E)=>{var A,R,I,P;let D=a?a.index(w,b,E):-1,F=l?l.index(w,b,E):-1,z=`${b}/${D}/${F}`,B=p.get(z);if(B!==void 0)return B;if(B=d.vertices.length,p.set(z,B),d.vertices.push(x.fromValues(s[b*3],s[b*3+1],s[b*3+2])),a&&d.normals.push(x.fromValues(a.data[D*3],a.data[D*3+1],a.data[D*3+2])),d.uvs.push(l?Z.fromValues(l.data[F*2],1-l.data[F*2+1]):Z.create()),c){let U=h[b].slice().sort((q,J)=>J[1]-q[1]).slice(0,4),te=U.reduce((q,J)=>q+J[1],0);te<=0&&v++;for(let q=0;q<4;q++)f.push((R=(A=U[q])===null||A===void 0?void 0:A[0])!==null&&R!==void 0?R:0),m.push(te>0?((P=(I=U[q])===null||I===void 0?void 0:I[1])!==null&&P!==void 0?P:0)/te:q===0?1:0)}return B},"addVertex"),_=[],T=0;for(let w=0;w<o.length;w++){let b=o[w],E=b<0?~b:b;if(_.push(g(w,E,T)),b<0){for(let A=1;A+1<_.length;A++)d.indices.push(_[0],_[A],_[A+1]);_=[],T++}}return d instanceof pt&&(d.joints=Uint16Array.from(f),d.weights=Float32Array.from(m),v&&console.warn(`FBX: ${v} skinned vertices had no weights; bound to the first bone.`)),d}static localTransform(e){var t,r;let n=i.props70(e),s=Number((r=(t=n.get("RotationOrder"))===null||t===void 0?void 0:t[0])!==null&&r!==void 0?r:0),o=L.multiply(L.create(),ot.eulerToQuat(i.vec3Of(n.get("PreRotation")),0),ot.eulerToQuat(i.vec3Of(n.get("Lcl Rotation")),s)),a=ot.eulerToQuat(i.vec3Of(n.get("PostRotation")),0);L.multiply(o,o,L.invert(a,a)),L.normalize(o,o);let l=n.has("Lcl Scaling")?i.vec3Of(n.get("Lcl Scaling")):x.fromValues(1,1,1);for(let h of["RotationPivot","ScalingPivot","RotationOffset","ScalingOffset"]){let c=n.get(h);if(c&&(c[0]||c[1]||c[2])){console.warn(`FBX: ${h} of "${i.cleanName(String(e.props[1]))}" is ignored.`);break}}return{translation:i.vec3Of(n.get("Lcl Translation")),rotation:o,scale:l}}static matrixOf(e){return e&&e.length===16?S.clone(Array.from(e)):S.create()}static vec3Of(e){return e?x.fromValues(Number(e[0])||0,Number(e[1])||0,Number(e[2])||0):x.create()}static evaluate(e,t){if(typeof e=="number")return e;let{times:r,values:n}=e,s=r.length;if(t<=r[0])return n[0];if(t>=r[s-1])return n[s-1];let o=0,a=s-1;for(;a-o>1;){let h=o+a>>1;r[h]<=t?o=h:a=h}let l=(t-r[o])/(r[a]-r[o]);return n[o]+(n[a]-n[o])*l}static props70(e){var t,r;let n=new Map;for(let s of(r=(t=ie.child(e,"Properties70"))===null||t===void 0?void 0:t.children)!==null&&r!==void 0?r:[])n.set(String(s.props[0]),s.props.slice(4));return n}static cleanName(e){let t=e??"";if(t.includes("\0"))return t.split("\0")[0];let r=t.indexOf("::");return r>=0?t.slice(r+2):t}static mimeOf(e,t){return e[0]===137&&e[1]===80?"image/png":e[0]===255&&e[1]===216||/\.jpe?g$/i.test(t)?"image/jpeg":"image/png"}},Jd=["XYZ","XZY","YZX","YXZ","ZXY","ZYX","XYZ"],qd={X:[1,0,0],Y:[0,1,0],Z:[0,0,1]};var Kd={lt:"<",gt:">",amp:"&",quot:'"',apos:"'"},N=class i{static{u(this,"Xml")}static parse(e){var t,r;let n={tag:"#document",attrs:{},children:[],text:""},s=[n],o=[[]],a=e.length,l=0,h=u(()=>{let c=s.pop();c.text=i.decode(o.pop().join(""))},"closeTop");for(;l<a;){let c=e.indexOf("<",l);if(c<0){o[o.length-1].push(e.slice(l));break}if(c>l&&o[o.length-1].push(e.slice(l,c)),e.startsWith("<!--",c)){let T=e.indexOf("-->",c+4);l=T<0?a:T+3;continue}if(e.startsWith("<![CDATA[",c)){let T=e.indexOf("]]>",c+9);o[o.length-1].push(e.slice(c+9,T<0?a:T)),l=T<0?a:T+3;continue}if(e[c+1]==="?"||e[c+1]==="!"){let T=e.indexOf(">",c);l=T<0?a:T+1;continue}let d=i.findTagEnd(e,c);if(e[c+1]==="/"){let T=e.slice(c+2,d).trim();for(;s.length>1;){let w=s[s.length-1];if(h(),w.tag===T)break}l=d+1;continue}let f=e[d-1]==="/",m=e.slice(c+1,f?d-1:d),p=/^\s*([^\s/>]+)/.exec(m),v={tag:p?p[1]:"",attrs:{},children:[],text:""},g=/([^\s=]+)\s*=\s*("([^"]*)"|'([^']*)')/g,_=m.slice(p?p[0].length:0);for(let T=g.exec(_);T;T=g.exec(_))v.attrs[T[1]]=i.decode((r=(t=T[3])!==null&&t!==void 0?t:T[4])!==null&&r!==void 0?r:"");s[s.length-1].children.push(v),f||(s.push(v),o.push([])),l=d+1}for(;s.length>1;)h();return n}static child(e,t){return e?.children.find(r=>r.tag===t)}static children(e,t){return e?e.children.filter(r=>r.tag===t):[]}static descendants(e,t,r=[]){var n;for(let s of(n=e?.children)!==null&&n!==void 0?n:[])s.tag===t&&r.push(s),i.descendants(s,t,r);return r}static findTagEnd(e,t){let r="";for(let n=t+1;n<e.length;n++){let s=e[n];if(r)s===r&&(r="");else if(s==='"'||s==="'")r=s;else if(s===">")return n}return e.length-1}static decode(e){return e.indexOf("&")<0?e:e.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi,(t,r)=>{var n;return r[0]==="#"?String.fromCodePoint(r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10)):(n=Kd[r])!==null&&n!==void 0?n:t})}};var fi=class{static{u(this,"ColladaParser")}static isCollada(e){return new TextDecoder("utf-8").decode(new Uint8Array(e,0,Math.min(e.byteLength,2048))).includes("<COLLADA")}static parse(e){return new Us(N.parse(e)).convert()}},Us=class i{static{u(this,"ColladaConverter")}constructor(e){var t;this.ids=new Map,this.model={nodes:[],meshes:[],skins:[],clips:[],materials:[],images:[],unitScale:1},this.nodeIndex={byId:new Map,bySid:new Map,byName:new Map},this.imageIndexById=new Map,this.materialIndexById=new Map,this.geometryCache=new Map,this.pendingSkins=[],this.collada=(t=N.child(e,"COLLADA"))!==null&&t!==void 0?t:e;let r=u(n=>{n.attrs.id&&this.ids.set(n.attrs.id,n),n.children.forEach(r)},"index");r(this.collada)}convert(){var e,t,r;let n=N.child(this.collada,"asset"),s=Number((e=N.child(n,"unit"))===null||e===void 0?void 0:e.attrs.meter);s>0&&(this.model.unitScale=s);let o=(t=N.child(n,"up_axis"))===null||t===void 0?void 0:t.text.trim();o&&o!=="Y_UP"&&console.warn(`COLLADA: ${o} is not converted; the model may lie on its side.`);let a=(r=N.child(N.child(this.collada,"scene"),"instance_visual_scene"))===null||r===void 0?void 0:r.attrs.url,l=a&&this.ref(a)||N.descendants(this.collada,"visual_scene")[0];for(let h of N.children(l,"node"))this.readNode(h,-1);for(let h of this.pendingSkins)this.readSkin(h);return this.readAnimations(),this.model}readNode(e,t){var r;let n=this.model.nodes.length,s=this.localMatrix(e),o={name:e.attrs.name||e.attrs.id||e.attrs.sid||`Node ${n}`,parent:t,translation:S.getTranslation(x.create(),s),rotation:L.normalize(L.create(),S.getRotation(L.create(),s)),scale:S.getScaling(x.create(),s)};this.model.nodes.push(o),e.attrs.id&&this.nodeIndex.byId.set(e.attrs.id,n),e.attrs.sid&&this.nodeIndex.bySid.set(e.attrs.sid,n),this.nodeIndex.byName.set(o.name,n);for(let a of N.children(e,"instance_geometry")){let l=this.ref(a.attrs.url);l&&this.attachPrimitives(n,this.readGeometry(l),this.materialBindings(a))}for(let a of N.children(e,"instance_controller")){let l=this.ref(a.attrs.url);if(l){let h=(r=N.child(a,"skeleton"))===null||r===void 0?void 0:r.text.trim();this.pendingSkins.push({node:n,controller:l,skeleton:h,bindings:this.materialBindings(a)})}}for(let a of N.children(e,"node"))this.readNode(a,n)}localMatrix(e){let t=S.create();for(let r of e.children){let n=i.numbers(r.text);r.tag==="matrix"&&n.length>=16?S.multiply(t,t,i.rowMajor(n)):r.tag==="translate"?S.translate(t,t,[n[0],n[1],n[2]]):r.tag==="rotate"?S.rotate(t,t,n[3]*Math.PI/180,[n[0],n[1],n[2]]):r.tag==="scale"&&S.scale(t,t,[n[0],n[1],n[2]])}return t}materialBindings(e){let t=new Map;for(let r of N.descendants(e,"instance_material"))t.set(r.attrs.symbol,r.attrs.target.replace(/^#/,""));return t}attachPrimitives(e,t,r,n){t.forEach((s,o)=>{var a;let l=e;if(o>0){l=this.model.nodes.length;let f=this.model.nodes[e];this.model.nodes.push({name:`${f.name} (${s.material||o})`,parent:e,translation:x.create(),rotation:L.create(),scale:x.fromValues(1,1,1)})}let h=this.model.nodes[l];h.mesh=this.model.meshes.length,this.model.meshes.push(s.mesh),n!==void 0&&(h.skin=n);let c=(a=r.get(s.material))!==null&&a!==void 0?a:s.material,d=c?this.readMaterial(c):void 0;d!==void 0&&(h.material=d)})}readGeometry(e){var t;let r=this.geometryCache.get(e.attrs.id);if(r)return r;let n=N.child(e,"mesh"),s=[];for(let o of(t=n?.children)!==null&&t!==void 0?t:[])["triangles","polylist","polygons"].includes(o.tag)&&s.push(this.readPrimitive(n,o));return this.geometryCache.set(e.attrs.id,s),s}readPrimitive(e,t){var r,n,s,o,a,l;let h=[];for(let E of N.children(t,"input")){let A=Number((r=E.attrs.offset)!==null&&r!==void 0?r:0);if(E.attrs.semantic==="VERTEX"){let R=this.ref(E.attrs.source);for(let I of N.children(R,"input")){let P=this.readSource(this.ref(I.attrs.source));h.push({semantic:I.attrs.semantic,offset:A,...P})}}else(E.attrs.semantic==="NORMAL"||E.attrs.semantic==="TEXCOORD"&&!h.some(R=>R.semantic==="TEXCOORD"))&&h.push({semantic:E.attrs.semantic,offset:A,...this.readSource(this.ref(E.attrs.source))})}let c=Math.max(...N.children(t,"input").map(E=>{var A;return Number((A=E.attrs.offset)!==null&&A!==void 0?A:0)}))+1,d=h.find(E=>E.semantic==="POSITION"),f=h.find(E=>E.semantic==="NORMAL"),m=h.find(E=>E.semantic==="TEXCOORD"),p=N.children(t,"p").map(E=>i.numbers(E.text)),v=[],g=[];if(t.tag==="polylist")v.push(...i.numbers((s=(n=N.child(t,"vcount"))===null||n===void 0?void 0:n.text)!==null&&s!==void 0?s:"")),g=(o=p[0])!==null&&o!==void 0?o:[];else if(t.tag==="triangles"){g=(a=p[0])!==null&&a!==void 0?a:[];for(let E=0;E<g.length/c/3;E++)v.push(3)}else for(let E of p)v.push(E.length/c),g.push(...E);let _=new X([]);_.providedNormals=!!f;let T=[],w=new Map,b=0;for(let E of v){let A=[];for(let R=0;R<E;R++,b++){let I=b*c,P=d?g[I+d.offset]:0,D=f?g[I+f.offset]:-1,F=m?g[I+m.offset]:-1,z=`${P}/${D}/${F}`,B=w.get(z);if(B===void 0){B=_.vertices.length,w.set(z,B),T.push(P);let U=d.data,te=d.stride;_.vertices.push(x.fromValues(U[P*te],U[P*te+1],U[P*te+2])),f&&_.normals.push(x.fromValues(f.data[D*f.stride],f.data[D*f.stride+1],f.data[D*f.stride+2])),_.uvs.push(m?Z.fromValues(m.data[F*m.stride],1-m.data[F*m.stride+1]):Z.create())}A.push(B)}for(let R=1;R+1<A.length;R++)_.indices.push(A[0],A[R],A[R+1])}return{mesh:_,material:(l=t.attrs.material)!==null&&l!==void 0?l:"",positionOf:T}}readSkin(e){var t,r,n,s,o,a,l,h,c,d,f;let m=N.child(e.controller,"skin"),p=m&&this.ref(m.attrs.source);if(!m||!p)return;let v=i.rowMajor(i.numbers((r=(t=N.child(m,"bind_shape_matrix"))===null||t===void 0?void 0:t.text)!==null&&r!==void 0?r:"1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1")),g=N.children(N.child(m,"joints"),"input"),_=this.readNames(this.ref((n=g.find(J=>J.attrs.semantic==="JOINT"))===null||n===void 0?void 0:n.attrs.source)),T=this.readSource(this.ref((s=g.find(J=>J.attrs.semantic==="INV_BIND_MATRIX"))===null||s===void 0?void 0:s.attrs.source)),w={joints:[],inverseBindMatrices:[]};_.forEach((J,be)=>{var Ue,Je;let qe=(Je=(Ue=this.nodeIndex.bySid.get(J))!==null&&Ue!==void 0?Ue:this.nodeIndex.byName.get(J))!==null&&Je!==void 0?Je:this.nodeIndex.byId.get(J);qe===void 0&&console.warn(`COLLADA: joint "${J}" has no node; using the first node.`),w.joints.push(qe??0);let Gt=i.rowMajor(Array.from(T.data.subarray(be*16,be*16+16)));w.inverseBindMatrices.push(S.multiply(Gt,Gt,v))});let b=N.child(m,"vertex_weights"),E=N.children(b,"input"),A=Math.max(...E.map(J=>{var be;return Number((be=J.attrs.offset)!==null&&be!==void 0?be:0)}))+1,R=Number((a=(o=E.find(J=>J.attrs.semantic==="JOINT"))===null||o===void 0?void 0:o.attrs.offset)!==null&&a!==void 0?a:0),I=E.find(J=>J.attrs.semantic==="WEIGHT"),P=Number((l=I?.attrs.offset)!==null&&l!==void 0?l:1),D=this.readSource(this.ref(I?.attrs.source)).data,F=i.numbers((c=(h=N.child(b,"vcount"))===null||h===void 0?void 0:h.text)!==null&&c!==void 0?c:""),z=i.numbers((f=(d=N.child(b,"v"))===null||d===void 0?void 0:d.text)!==null&&f!==void 0?f:""),B=[],U=0;F.forEach((J,be)=>{let Ue=[];for(let Je=0;Je<J;Je++,U++){let qe=z[U*A+R],Gt=D[z[U*A+P]];qe>=0&&Ue.push([qe,Gt])}B[be]=Ue});let te=this.model.skins.length;this.model.skins.push(w);let q=this.readGeometry(p).map(J=>({...J,mesh:i.toSkinned(J,B)}));this.attachPrimitives(e.node,q,e.bindings,te)}readMaterial(e){var t,r,n,s;let o=this.materialIndexById.get(e);if(o!==void 0)return o;let a=this.ids.get(e);if(!a)return;let l=this.ref((t=N.child(a,"instance_effect"))===null||t===void 0?void 0:t.attrs.url),h={name:a.attrs.name||e,color:[.8,.8,.8,1]},c=N.child(l,"profile_COMMON"),d=new Map;for(let b of N.children(c,"newparam"))d.set(b.attrs.sid,b);let f=u(b=>{var E,A,R;let I=d.get(b),P=(E=N.child(N.child(I,"sampler2D"),"source"))===null||E===void 0?void 0:E.text.trim(),D=P?d.get(P):void 0,F=(R=(A=N.child(N.child(D,"surface"),"init_from"))===null||A===void 0?void 0:A.text.trim())!==null&&R!==void 0?R:b;return this.readImage(F)},"imageOfSampler"),m=N.child(c,"technique"),p=m?.children.find(b=>["phong","lambert","blinn","constant"].includes(b.tag)),v=u(b=>N.child(p,b),"slot"),g=u(b=>{let E=N.child(b,"texture");return E?f(E.attrs.texture):void 0},"texture"),_=v("diffuse");h.albedo=g(_);let T=i.numbers((n=(r=N.child(_,"color"))===null||r===void 0?void 0:r.text)!==null&&n!==void 0?n:"");h.albedo!==void 0?h.color=[1,1,1,1]:T.length>=3&&(h.color=[T[0],T[1],T[2],1]),h.emissive=g(v("emission")),h.specular=g(v("specular"));let w=(s=N.descendants(l,"bump")[0])!==null&&s!==void 0?s:N.descendants(l,"displacement")[0];return h.normal=g(w),this.materialIndexById.set(e,this.model.materials.length),this.model.materials.push(h),this.model.materials.length-1}readImage(e){var t,r,n,s;let o=this.imageIndexById.get(e);if(o!==void 0)return o;let a=this.ids.get(e),l=N.child(a,"init_from"),h=((n=(r=(t=N.child(l,"ref"))===null||t===void 0?void 0:t.text)!==null&&r!==void 0?r:l?.text)!==null&&n!==void 0?n:"").trim();if(!a||!h)return;let c=decodeURIComponent((s=h.split(/[\\/]/).pop())!==null&&s!==void 0?s:h);return this.imageIndexById.set(e,this.model.images.length),this.model.images.push({name:c,mimeType:/\.jpe?g$/i.test(c)?"image/jpeg":"image/png",path:h.replace(/^file:\/\/\/?/,"")}),this.model.images.length-1}readAnimations(){var e,t,r;let n=[],s=0;for(let o of N.descendants(N.child(this.collada,"library_animations"),"animation"))for(let a of N.children(o,"channel")){let[l,h]=((e=a.attrs.target)!==null&&e!==void 0?e:"").split("/"),c=this.nodeIndex.byId.get(l),d=this.ref(a.attrs.source);if(c===void 0||!d)continue;let f=N.children(d,"input"),m=this.readSource(this.ref((t=f.find(v=>v.attrs.semantic==="INPUT"))===null||t===void 0?void 0:t.attrs.source)).data,p=this.readSource(this.ref((r=f.find(v=>v.attrs.semantic==="OUTPUT"))===null||r===void 0?void 0:r.attrs.source));if(p.stride!==16||!/^(transform|matrix)/.test(h??"")){s++;continue}n.push(...i.matrixChannels(this.model.nodes[c].name,m,p.data))}s&&console.warn(`COLLADA: ${s} animation channels that are not whole matrices were skipped.`),n.length&&this.model.clips.push(new Ur("Animation",n))}ref(e){return e?this.ids.get(e.replace(/^#/,"")):void 0}readSource(e){var t,r;let n=N.child(e,"float_array"),s=N.child(N.child(e,"technique_common"),"accessor");return{data:Float64Array.from(i.numbers((t=n?.text)!==null&&t!==void 0?t:"")),stride:Number((r=s?.attrs.stride)!==null&&r!==void 0?r:1)}}readNames(e){var t,r;let n=(t=N.child(e,"Name_array"))!==null&&t!==void 0?t:N.child(e,"IDREF_array");return((r=n?.text)!==null&&r!==void 0?r:"").trim().split(/\s+/).filter(Boolean)}static numbers(e){let t=[];for(let r of e.split(/\s+/))r&&t.push(Number(r));return t}static rowMajor(e){let t=S.create();for(let r=0;r<4;r++)for(let n=0;n<4;n++)t[n*4+r]=e[r*4+n];return t}static toSkinned(e,t){let r=e.mesh,n=new pt(r.vertices,r.normals,r.uvs,r.indices);n.providedNormals=r.providedNormals;let s=new Uint16Array(r.vertices.length*4),o=new Float32Array(r.vertices.length*4);return e.positionOf.forEach((a,l)=>{var h,c,d,f,m;let p=((h=t[a])!==null&&h!==void 0?h:[]).slice().sort((g,_)=>_[1]-g[1]).slice(0,4),v=p.reduce((g,_)=>g+_[1],0);for(let g=0;g<4;g++)s[l*4+g]=(d=(c=p[g])===null||c===void 0?void 0:c[0])!==null&&d!==void 0?d:0,o[l*4+g]=v>0?((m=(f=p[g])===null||f===void 0?void 0:f[1])!==null&&m!==void 0?m:0)/v:g===0?1:0}),n.joints=s,n.weights=o,n}static matrixChannels(e,t,r){let n=t.length,s=new Float32Array(n*3),o=new Float32Array(n*4),a=new Float32Array(n*3),l=S.create(),h=L.create(),c=x.create();for(let f=0;f<n;f++)S.copy(l,i.rowMajor(r.subarray(f*16,f*16+16))),s.set(S.getTranslation(c,l),f*3),S.getRotation(h,l),L.normalize(h,h),f>0&&h[0]*o[f*4-4]+h[1]*o[f*4-3]+h[2]*o[f*4-2]+h[3]*o[f*4-1]<0&&L.scale(h,h,-1),o.set(h,f*4),a.set(S.getScaling(c,l),f*3);let d=Float32Array.from(t);return[{target:e,property:"translation",times:d,values:s,interpolation:"LINEAR"},{target:e,property:"rotation",times:d,values:o,interpolation:"LINEAR"},{target:e,property:"scale",times:d,values:a,interpolation:"LINEAR"}]}};var mi=class i{static{u(this,"ObjModelParser")}static isObj(e){let t=new Uint8Array(e,0,Math.min(e.byteLength,4096));if(t.includes(0))return!1;let r=new TextDecoder("utf-8").decode(t);return/^\s*v\s+-?[\d.]/m.test(r)&&!r.includes("<COLLADA")}static parse(e){var t,r;let n=[],s=[],o=[],a=[],l="Object",h="",c=null,d=u((_,T)=>{if(_===void 0||_==="")return-1;let w=parseInt(_,10);return Number.isNaN(w)||w===0?-1:w<0?T+w:w-1},"index"),f=u(()=>(c||(c={name:l,material:h,faces:[]},a.push(c)),c),"current");for(let _ of e.split(/\r?\n/)){let T=_.trim();if(!T||T.startsWith("#"))continue;let w=T.split(/\s+/);switch(w[0]){case"v":n.push(Number(w[1])||0,Number(w[2])||0,Number(w[3])||0);break;case"vt":s.push(Number(w[1])||0,Number(w[2])||0);break;case"vn":o.push(Number(w[1])||0,Number(w[2])||0,Number(w[3])||0);break;case"o":case"g":l=w.slice(1).join(" ")||l,c=null;break;case"usemtl":h=w.slice(1).join(" "),c=null;break;case"f":{let b=w.slice(1).map(E=>{let[A,R,I]=E.split("/");return{position:d(A,n.length/3),uv:d(R,s.length/2),normal:d(I,o.length/3)}});b.length>=3&&b.every(E=>E.position>=0&&E.position<n.length/3)&&f().faces.push(b);break}}}let m={nodes:[],meshes:[],skins:[],clips:[],materials:[],images:[],unitScale:1},p=new Map,v=a.filter(_=>_.faces.length>0);if(!v.length)throw new Error("The OBJ file has no faces.");let g=new Map;for(let _ of v)g.set(_.name,((t=g.get(_.name))!==null&&t!==void 0?t:0)+1);for(let _ of v){let T={name:((r=g.get(_.name))!==null&&r!==void 0?r:0)>1&&_.material?`${_.name} (${_.material})`:_.name,parent:-1,translation:x.create(),rotation:L.create(),scale:x.fromValues(1,1,1),mesh:m.meshes.length,material:i.material(m,p,_.material)};m.nodes.push(T),m.meshes.push(i.mesh(_,n,s,o))}return m}static material(e,t,r){let n=t.get(r);if(n!==void 0)return n;let s={name:r||"Default",color:[1,1,1,1]};return e.materials.push(s),t.set(r,e.materials.length-1),e.materials.length-1}static mesh(e,t,r,n){let s=new X([]),o=e.faces.every(l=>l.every(h=>h.normal>=0&&h.normal<n.length/3));s.providedNormals=o;let a=new Map;for(let l of e.faces){let h=l.map(c=>{let d=c.uv>=0&&c.uv<r.length/2?c.uv:-1,f=o?c.normal:-1,m=`${c.position}/${d}/${f}`,p=a.get(m);return p===void 0&&(p=s.vertices.length,a.set(m,p),s.vertices.push(x.fromValues(t[c.position*3],t[c.position*3+1],t[c.position*3+2])),s.uvs.push(d>=0?Z.fromValues(r[d*2],1-r[d*2+1]):Z.create()),o&&s.normals.push(x.fromValues(n[f*3],n[f*3+1],n[f*3+2]))),p});for(let c=1;c+1<h.length;c++)s.indices.push(h[0],h[c],h[c+1])}return s}};var Pn=class i{static{u(this,"ResourceManager")}constructor(e,t){this.gl=e,this.loader=t,this.objParser=new Ei,this.renderTextures=new Map,this.builtinLoader=new ar(async r=>{var n;return(n=Ct.of(r))!==null&&n!==void 0?n:r}),this.missingLoader=new ar(async()=>Ct.of(le.missing)),this.modelImageLoader={loadText:u(r=>this.loader.loadText(r),"loadText"),loadImage:u(async r=>{let n=et.parse(r),s=(await this.getModel(n.modelUri)).images[n.index];if(!s)throw new Error(`${r}: the model has no image ${n.index}.`);if(s.data)return createImageBitmap(new Blob([s.data],{type:s.mimeType}));if(s.path&&/^(https?:|\/|\.)/.test(n.modelUri))return this.loader.loadImage(new URL(s.path,new URL(n.modelUri,location.href)).href);throw new Error(`${r}: the image "${s.path}" is a separate file; place the model with instantiateModel's resolveImage.`)},"loadImage")},this.textures=new st({load:u(async r=>{if(lr.isUri(r))return this.getRenderTexture(r);let n=new Be(this.requireGl(r),r);n.loader=this.imageLoaderFor(r);try{await n.load()}catch(s){console.warn(`Texture ${r} could not be loaded; using the missing texture.`,s),n.loader=this.missingLoader,await n.load()}return n},"load"),dispose:u(r=>{r instanceof lr||r.destroy()},"dispose")}),this.cubemaps=new st({load:u(async r=>{let n=new xr(this.requireGl(r),r.split("|"));return await n.load(),n},"load"),dispose:u(r=>r.destroy(),"dispose")}),this.meshes=new st({load:u(async r=>this.objParser.parse(await this.loader.loadText(r)),"load")}),this.models=new st({load:u(async r=>{let n=await this.loadBinary(r);if(ie.isFbx(n))return ot.parse(n);if(fi.isCollada(n))return fi.parse(new TextDecoder("utf-8").decode(n));if(mi.isObj(n))return mi.parse(new TextDecoder("utf-8").decode(n));throw new Error(`${r} is not a model format the engine reads (FBX 7.x, COLLADA, OBJ).`)},"load")}),this.props=new st({load:u(async r=>{let{PropSets:n}=await import("./prop-set-JJYCN4P5.js");return n.load(this.requireGl(r),await this.loadBinary(r),r)},"load"),dispose:u(r=>{this.gl&&import("./prop-set-JJYCN4P5.js").then(({PropSets:n})=>n.dispose(this.gl,r))},"dispose")}),this.materials=new st({load:u(async r=>{let{MaterialAssets:n}=await import("./material-assets-H7XAJ46N.js");return n.parse(await this.loader.loadText(r),r)},"load")}),this.shaders=new st({load:u(async r=>{var n;return(n=Me[r])!==null&&n!==void 0?n:this.loader.loadText(r)},"load")})}static cubemapKey(e){let{right:t,left:r,up:n,bottom:s,front:o,back:a}=e;return[t,r,n,s,o,a].join("|")}async getTexture(e){return i.peekValue(await this.textures.acquire(e))}async getCubemap(e){return i.peekValue(await this.cubemaps.acquire(i.cubemapKey(e)))}getRenderTexture(e){let t=lr.uriOf(e),r=this.renderTextures.get(t);return r||(r=new lr(this.requireGl(t),t),this.renderTextures.set(t,r)),r}getWhiteCubemap(){let e=le.white;return this.getCubemap({right:e,left:e,up:e,bottom:e,front:e,back:e})}async getMesh(e){return i.peekValue(await this.meshes.acquire(e))}async getModel(e){return i.peekValue(await this.models.acquire(e.split("#")[0]))}async getProp(e){return i.peekValue(await this.props.acquire(e))}async loadBinary(e){if(this.loader.loadBinary)return this.loader.loadBinary(e);let t=await fetch(e);if(!t.ok)throw new Error(`Failed to load ${e} (HTTP ${t.status})`);return t.arrayBuffer()}async loadImage(e){return this.imageLoaderFor(e).loadImage(e)}imageLoaderFor(e){var t;return Ct.of(e)?this.builtinLoader:((t=et.parse(e))===null||t===void 0?void 0:t.kind)==="image"?this.modelImageLoader:this.loader}async getShader(e){return i.peekValue(await this.shaders.acquire(e))}static peekValue(e){return e.release(),e.value}setLoader(e){this.loader=e}getLoader(){return this.loader}stats(){return{textures:this.textures.stats(),cubemaps:this.cubemaps.stats(),meshes:this.meshes.stats(),shaders:this.shaders.stats(),models:this.models.stats(),props:this.props.stats(),materials:this.materials.stats()}}trim(){return this.textures.trim()+this.cubemaps.trim()+this.meshes.trim()+this.shaders.trim()+this.models.trim()+this.props.trim()+this.materials.trim()}dispose(){this.textures.clear(),this.cubemaps.clear(),this.meshes.clear(),this.shaders.clear(),this.models.clear(),this.props.clear(),this.materials.clear();for(let e of this.renderTextures.values())e.destroy();this.renderTextures.clear()}requireGl(e){if(!this.gl)throw new Error(`Cannot load ${e}: no WebGL context is known yet.`);return this.gl}};var O=class i{static{u(this,"Resources")}static for(e){let t=e??i.currentGl;e&&(i.currentGl=e);let r=i.managers.get(t);return r||(r=new Pn(t,i.loader),i.managers.set(t,r)),r}static setLoader(e){i.customLoader=e;for(let t of i.managers.values())t.setLoader(i.loader)}static setUriResolver(e){i.uriResolver=e}static async resolveUri(e){let t=Ct.of(e);return t||(i.uriResolver?await i.uriResolver(e):e)}static releaseContext(e){let t=i.managers.get(e);t&&(t.dispose(),i.managers.delete(e),i.currentGl===e&&(i.currentGl=null))}static forgetTexture(e){let t=e.textureUri;if(t){for(let r of i.managers.values())if(r.textures.remove(t,e))return}}static trim(){let e=0;for(let t of i.managers.values())e+=t.trim();return e}static stats(){return[...i.managers.values()].map(e=>e.stats())}static clear(){for(let e of i.managers.values())e.dispose();i.managers.clear(),i.currentGl=null}static get loader(){var e;return(e=i.customLoader)!==null&&e!==void 0?e:i.defaultLoader}};O.managers=new Map;O.currentGl=null;O.uriResolver=null;O.customLoader=null;O.defaultLoader=new ar(i=>O.resolveUri(i));var Ze=class i extends De{static{u(this,"LitMaterial")}constructor(){super(),this._className="LitMaterial",this.specularStrength=.5,this.roughness=.01,this.normalMapStrength=.1,this.reflection=0,this.metallic=0}toJsonObject(){var e;return{...super.toJsonObject(),normalTex:(e=this.normalTex)===null||e===void 0?void 0:e.toJsonObject(),...this.extraMapsToJson(),specularStrength:this.specularStrength,roughness:this.roughness,normalMapStrength:this.normalMapStrength,reflection:this.reflection,metallic:this.metallic}}extraMapsToJson(){let e={};for(let t of i.extraMapKeys()){let r=this[t];r&&r.textureUri!==i.EXTRA_MAP_DEFAULTS[t]&&(e[t]=r.toJsonObject())}return e}async extraMapsFromJson(e){for(let t of i.extraMapKeys()){let r=e?.[t];if(!r?.url||r.url===i.EXTRA_MAP_DEFAULTS[t])continue;let n=await O.for().getTexture(r.url);n.fromJson(r),this[t]=n}}static extraMapKeys(){return Object.keys(i.EXTRA_MAP_DEFAULTS)}async fromJson(e){var t,r,n,s,o,a;await super.fromJson(e),!((t=e.normalTex)===null||t===void 0)&&t.url&&(this.normalTex=await O.for().getTexture(e.normalTex.url),this.normalTex.fromJson(e.normalTex)),await this.extraMapsFromJson(e),this.specularStrength=(r=e.specularStrength)!==null&&r!==void 0?r:this.specularStrength,this.roughness=(n=e.roughness)!==null&&n!==void 0?n:this.roughness,this.normalMapStrength=(s=e.normalMapStrength)!==null&&s!==void 0?s:this.normalMapStrength,this.reflection=(o=e.reflection)!==null&&o!==void 0?o:this.reflection,this.metallic=(a=e.metallic)!==null&&a!==void 0?a:this.metallic}static instanciate(){return new i}destroy(){super.destroy(),this.normalTex&&this.normalTex.destroy()}};Ze.inspector={namespace:"material",fields:{roughness:{header:"Surface",order:1,range:{min:0,max:1,step:.01},unit:"%",tooltip:"0%: polished, with small sharp highlights; 100%: matt"},metallic:{header:"Surface",order:2,range:{min:0,max:1,step:.01},unit:"%"},reflection:{header:"Surface",order:3,range:{min:0,max:1,step:.01},unit:"%",tooltip:"How much it mirrors the sky and the reflection probes"},specularStrength:{header:"Surface",order:4,range:{min:0,max:2,step:.01},unit:"%",label:"Shine",tooltip:"How strong the lights' highlights are"},normalMapStrength:{header:"Surface",order:5,range:{min:0,max:3,step:.01},unit:"%",label:"Relief",tooltip:"How deep the relief texture looks"}}};Ze.EXTRA_MAP_DEFAULTS={specularTex:le.white,roughnessTex:le.white,aoTex:le.white,emissiveTex:le.black};var jd="OPRP",eI=1,tI=12,at=class extends Error{static{u(this,"PropBinError")}},Un=class{static{u(this,"PropBinFile")}static read(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.byteOffset%4!==0&&(t=t.slice()),t.byteLength<12)throw new at("Too short for a baked prop.");if(String.fromCharCode(t[0],t[1],t[2],t[3])!==jd)throw new at("Not a baked prop.");let n=new DataView(t.buffer,t.byteOffset,t.byteLength),s=n.getUint32(4,!0);if(s>1)throw new at(`Baked prop version ${s} is newer than this reader.`);let o=n.getUint32(8,!0);if(12+o>t.byteLength)throw new at("The header runs past the end of the file.");let a;try{a=JSON.parse(new TextDecoder().decode(t.subarray(12,12+o)))}catch{throw new at("The header is not valid JSON.")}if(a.vertexFloats!==12)throw new at(`Unknown vertex format (${a.vertexFloats} floats).`);let l=u((m,p)=>{if(m%4!==0||m<12||m+p>t.byteLength)throw new at("A block lies outside the file.")},"block");l(a.vertices.offset,a.vertices.count*4);let h=a.indices.type==="u16"?2:4;l(a.indices.offset,a.indices.count*h);let c=new Float32Array(t.buffer,t.byteOffset+a.vertices.offset,a.vertices.count),d=a.indices.type==="u16"?new Uint16Array(t.buffer,t.byteOffset+a.indices.offset,a.indices.count):new Uint32Array(t.buffer,t.byteOffset+a.indices.offset,a.indices.count),f=a.vertices.count/12;for(let m of a.meshes)if(m.firstVertex+m.vertexCount>f||m.firstIndex+m.indexCount>a.indices.count)throw new at("A mesh lies outside its blocks.");return{header:a,vertices:c,indices:d,mesh(m,p){let v=a.meshes.find(g=>g.variant===m&&g.lod===p);return v?{vertices:c.subarray(v.firstVertex*12,(v.firstVertex+v.vertexCount)*12),indices:d.subarray(v.firstIndex,v.firstIndex+v.indexCount)}:null},texture(m){let p=a.textures[m];return!p||p.offset+p.length>t.byteLength?null:t.subarray(p.offset,p.offset+p.length)}}}};var Wa=class i{static{u(this,"PropSets")}static mesh(e,t,r){if(!e.lods.length)return null;let n=e.lods[(t%e.lods.length+e.lods.length)%e.lods.length];for(let s=Math.min(r,n.length-1);s>=0;s--)if(n[s])return n[s];return null}static lodAt(e,t){let r=0;for(let n=0;n<e.lod.length&&n+1<e.levels;n++)t>=e.lod[n]&&(r=n+1);return r}static fromBin(e,t){let r=e.header,n=[];for(let o=0;o<r.variants;o++){let a=[];for(let l=0;l<r.levels;l++){let h=e.mesh(o,l);h&&(a[l]=dr.fromInterleaved(h.vertices,h.indices))}a.length&&n.push(a)}let s=new Ze;return s.color=new y(1,1,1,1),s.specularStrength=.05,s.roughness=.9,{uri:t,header:r,lods:n,texture:null,normal:null,material:s}}static async loadTexture(e,t,r){await Promise.all([i.binTexture(e,r,t.uri,"albedo").then(n=>{n&&(t.material.mainTex=t.texture=n)}),i.binTexture(e,r,t.uri,"normal").then(n=>{n&&(t.material.normalTex=t.normal=n)})])}static async load(e,t,r){let n=Un.read(t),s=i.fromBin(n,r);try{await i.loadTexture(e,s,n)}catch(o){console.warn(`Prop ${r}: its texture could not be read; drawn untextured.`,o)}return s}static dispose(e,t){var r,n,s,o;for(let a of t.lods)for(let l of a)l&&It.release(e,l);if((r=t.texture)===null||r===void 0||r.destroy(),(n=t.normal)===null||n===void 0||n.destroy(),!!t.impostor){for(let a of t.impostor.meshes)It.release(e,a);(s=t.impostor.material.mainTex)===null||s===void 0||s.destroy(),(o=t.impostor.material.normalTex)===null||o===void 0||o.destroy()}}static async binTexture(e,t,r,n){let s=t.texture(n),o=t.header.textures[n];if(!s||!o)return null;let a=s.slice(),l={loadText:u(()=>Promise.reject(new Error("A prop texture has no text.")),"loadText"),loadImage:u(async()=>await createImageBitmap(new Blob([a],{type:o.mime||"image/png"})),"loadImage")},h=new Be(e,`${r}#${n}`);return h.loader=l,h.wrapS=Ye.CLAMP_TO_EDGE,h.wrapT=Ye.CLAMP_TO_EDGE,await h.load(),h}};export{he as a,S as b,x as c,oe as d,L as e,Z as f,lt as g,Ao as h,ht as i,V as j,yi as k,Ti as l,X as m,Se as n,Ei as o,ct as p,ut as q,y as r,fr as s,Mo as t,Ro as u,de as v,me as w,Qn as x,Io as y,So as z,dr as A,Y as B,Zn as C,bi as D,mr as E,ve as F,Co as G,dt as H,H as I,Ht as J,Wt as K,Ve as L,ts as M,Xt as N,es as O,Ai as P,pr as Q,Or as R,rs as S,we as T,Ne as U,ye as V,Te as W,Ce as X,Lo as Y,j as Z,Si as _,Mi as $,Do as aa,kr as ba,Br as ca,zr as da,Ri as ea,Po as fa,xt as ga,re as ha,M as ia,wt as ja,Ke as ka,vr as la,gr as ma,Ii as na,Uo as oa,No as pa,yt as qa,$ as ra,G as sa,ee as ta,_r as ua,W as va,He as wa,Tt as xa,Di as ya,Yt as za,Pi as Aa,ns as Ba,C as Ca,ss as Da,Et as Ea,je as Fa,Pu as Ga,ko as Ha,Ui as Ia,Me as Ja,fe as Ka,ft as La,qt as Ma,Nu as Na,mt as Oa,$e as Pa,Hr as Qa,At as Ra,St as Sa,ki as Ta,cs as Ua,wr as Va,Bi as Wa,jt as Xa,Mt as Ya,Bu as Za,yr as _a,Gi as $a,$t as ab,Rt as bb,pt as cb,Hu as db,It as eb,Fe as fb,Qe as gb,Hi as hb,ae as ib,fs as jb,ge as kb,Qt as lb,le as mb,Ct as nb,tr as ob,De as pb,Ze as qb,Zt as rb,Tr as sb,Wi as tb,Xi as ub,Yi as vb,Ji as wb,Er as xb,qr as yb,Ki as zb,ji as Ab,$i as Bb,Lt as Cb,Le as Db,ce as Eb,Dt as Fb,br as Gb,Pt as Hb,et as Ib,_e as Jb,Kr as Kb,Zo as Lb,Qi as Mb,Zi as Nb,Sr as Ob,ea as Pb,ta as Qb,ra as Rb,ia as Sb,na as Tb,sa as Ub,$r as Vb,tt as Wb,aa as Xb,la as Yb,ha as Zb,ca as _b,ue as $b,fd as ac,vs as bc,jr as cc,Ar as dc,en as ec,rr as fc,tn as gc,ir as hc,rn as ic,nn as jc,Qr as kc,Re as lc,Mr as mc,Xe as nc,sn as oc,vt as pc,on as qc,We as rc,Rr as sc,Zr as tc,an as uc,gt as vc,ei as wc,ti as xc,ri as yc,Ir as zc,ln as Ac,hn as Bc,dn as Cc,fn as Dc,A2 as Ec,Ut as Fc,Nt as Gc,ga as Hc,mn as Ic,Ft as Jc,Oe as Kc,xe as Lc,ii as Mc,rt as Nc,it as Oc,Ot as Pc,kt as Qc,Bt as Rc,se as Sc,pn as Tc,ni as Uc,_s as Vc,xs as Wc,wa as Xc,vn as Yc,gn as Zc,si as _c,_n as $c,oi as ad,xn as bd,Pe as cd,Ge as dd,Cr as ed,nr as fd,ai as gd,yn as hd,Tn as id,sr as jd,Lr as kd,En as ld,Hb as md,zt as nd,bn as od,An as pd,or as qd,Sn as rd,Mn as sd,Cn as td,Ln as ud,As as vd,hi as wd,Jt as xd,ci as yd,st as zd,ar as Ad,Ua as Bd,Ss as Cd,Oa as Dd,Pr as Ed,NM as Fd,FM as Gd,OM as Hd,kM as Id,BM as Jd,zM as Kd,GM as Ld,VM as Md,HM as Nd,XM as Od,WM as Pd,YM as Qd,JM as Rd,qM as Sd,KM as Td,Wd as Ud,ZM as Vd,Q as Wd,ne as Xd,Ye as Yd,Ee as Zd,Be as _d,xr as $d,Cs as ae,lr as be,Va as ce,ie as de,Ur as ee,ot as fe,N as ge,fi as he,mi as ie,jd as je,eI as ke,tI as le,at as me,Un as ne,Wa as oe,Pn as pe,O as qe};
